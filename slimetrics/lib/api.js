/* Slimetrics API — thin wrappers over Supabase RPCs.
   Uses fetch directly; no @supabase/supabase-js needed (saves ~50KB).
   Viewing a profile or log uses public reads. Update Now is an explicit write. */

import { RPC_ORIGIN, SUPABASE_ANON_KEY } from "./config.js";

/* RPC_ORIGIN defaults to the Supabase URL; point it at the edge-cache Worker
   (see slimetrics-cache-worker/) to serve repeat reads from Cloudflare. */
const REST_URL = RPC_ORIGIN + "/rest/v1/rpc/";
const HEADERS = {
  "apikey": SUPABASE_ANON_KEY,
  "Authorization": "Bearer " + SUPABASE_ANON_KEY,
  "Content-Type": "application/json",
};

/* In-flight de-dup + memory cache, MIRRORED to sessionStorage so a hard
   refresh or a new same-tab navigation doesn't refetch the same data (every
   refetch is a direct DB hit, and these payloads are identical for all users).
   sessionStorage is per-tab and clears on tab close, so it never serves data
   older than the entry's own TTL. All storage access is guarded so private
   mode / quota / disabled storage degrade gracefully to memory-only. */
const _cache = new Map();   // key → { ts, data, expiry }
let _pendingReads = new Map();
const _pendingUpdates = new Map();
const _SS_PREFIX = "st:rpc:";
const LOOT_RPC = "slimetrics_player_loot";
const OVERVIEW_RPC = "slimetrics_player_overview";
const LOOT_TTL = 120_000;
// The server resolves player names case-insensitively. Keep each spelling
// on the same cache entry without changing the name sent to the server.
function cacheKey(name, args) {
  const keyed = name === LOOT_RPC || name === OVERVIEW_RPC
    ? {p_name:args.p_name.toLowerCase()} : args;
  return name + "|" + JSON.stringify(keyed);
}

function _ssGet(key) {
  try {
    const raw = sessionStorage.getItem(_SS_PREFIX + key);
    if (!raw) return null;
    const ent = JSON.parse(raw);
    return ent && ent.expiry > Date.now() ? ent : null;
  } catch { return null; }
}
function _ssSet(key, ent) {
  try { sessionStorage.setItem(_SS_PREFIX + key, JSON.stringify(ent)); } catch {}
}

/* NO client-side retry here, deliberately. One was added and removed on
   2026-08-01: with the pages now rendering panel-by-panel (Promise.allSettled),
   a failed read no longer pushes the user into refreshing, so a failed read
   costs exactly one upstream attempt. A retry would be purely additive — and
   if the 503 is Supabase's own (passed through by the edge Worker, not raised
   by it) that extra attempt lands while the DB is already refusing work, on
   the database cloud_save uses. See audits/HANDOFF_SLIMETRICS_RECENT_BOSSES_503_2026_08_01.md
   §5.1 before re-adding one. */
async function rpc(name, args = {}, { ttlMs = 60_000 } = {}) {
  const key = cacheKey(name, args);
  const now = Date.now();
  let hit = _cache.get(key);
  if ((!hit || hit.expiry <= now) && ttlMs > 0) {
    const ss = _ssGet(key);            // survives reload / new same-tab nav
    if (ss) { _cache.set(key, ss); hit = ss; }
  }
  if (hit && hit.expiry > now) return hit.data;
  const pending = ttlMs > 0 ? _pendingReads : _pendingUpdates;
  if (pending.has(key)) return pending.get(key);
  const p = (async () => {
    try {
      const res = await fetch(REST_URL + name, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify(args),
      });
      /* The x-edge-cache tag makes every failure screenshot self-identifying:
         TIMEOUT/NEG = raised by the edge Worker, BYPASS = passed through from
         Supabase itself (a save-path capacity signal — see the 2026-08-01
         handoff §3). Same-length error either way; render code only shows it. */
      if (!res.ok) throw new Error(`${name} ${res.status} [${res.headers.get("x-edge-cache") || "?"}]`);
      const data = await res.json();
      if (ttlMs > 0) {
        // An exclusion can arrive while this older public log is in flight.
        const latest = name === LOOT_RPC && _cache.get(key);
        if (latest?.withheld && latest.expiry > Date.now()) return latest.data;
        if (pending !== _pendingReads) return data;
        if (name === OVERVIEW_RPC && data?.ok && data.loot_log !== undefined)
          syncLootVisibility(args, data.loot_log, now);
        const ent = { ts: now, data, expiry: now + ttlMs };
        _cache.set(key, ent);
        _ssSet(key, ent);
      }
      return data;
    } finally {
      pending.delete(key);
    }
  })();
  pending.set(key, p);
  return p;
}

export function bustCache() {
  // Reads started before the snapshot can finish for their callers, but
  // cannot fill either cache or remove a newer read. Keep writes deduplicated.
  _pendingReads = new Map();
  _cache.clear();
  try {
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const k = sessionStorage.key(i);
      if (k && k.startsWith(_SS_PREFIX)) sessionStorage.removeItem(k);
    }
  } catch {}
}

// The overview can be fresher than the two-minute log cache. An explicit
// null replaces a previously public reply in memory and on same-tab reload.
// Older overviews missing this field say nothing about visibility.
function syncLootVisibility(args, summary, ts) {
  const key = cacheKey(LOOT_RPC, args);
  if (summary === null) {
    const entry = {ts, expiry:ts + LOOT_TTL, data:{ok:false}, withheld:true};
    _cache.set(key, entry);
    _ssSet(key, entry);
  } else if ((_cache.get(key) || _ssGet(key))?.withheld) {
    _cache.delete(key);
    try { sessionStorage.removeItem(_SS_PREFIX + key); } catch {}
  }
}

export const api = {
  home:         ()                                   => rpc("slimetrics_home", {}, { ttlMs: 180_000 }),
  search:       (q, limit = 12)                      => rpc("slimetrics_player_search", { p_query: q, p_limit: limit }, { ttlMs: 15_000 }),
  lootScores: (source, type, offset, limit) => rpc("slimetrics_loot_hiscores",
    { p_source: source || null, p_type: type, p_offset: offset, p_limit: limit }, { ttlMs: 300_000 }),
  playerLoot: name => rpc(LOOT_RPC, { p_name: name }, { ttlMs: LOOT_TTL }),
  overview: name => rpc(OVERVIEW_RPC, { p_name: name }, { ttlMs: 30_000 }),
  gains:        (name, period)                       => rpc("slimetrics_player_gains", { p_name: name, p_period: period }, { ttlMs: 30_000 }),
  chart:        (name, skill, period)                => rpc("slimetrics_player_chart", { p_name: name, p_skill: skill, p_period: period }, { ttlMs: 60_000 }),
  heatmap:      (name)                               => rpc("slimetrics_player_heatmap", { p_name: name }, { ttlMs: 60_000 }),
  /* Leaderboards derive from the ~3h snapshot cadence, so a few minutes of
     cache is invisible to users and cuts repeat DB hits hard. */
  hiscores(skill, type, offset = 0, limit = 50) {
    const params = { p_type: type, p_offset: offset, p_limit: limit };
    const cache = { ttlMs: 300_000 };
    if (skill === "treasure_scrolls") return rpc("slimetrics_treasure_scrolls_hiscores", params, cache);
    if (["snail_kc","hippo_kc","dino_kc","lion_kc","penguin_kc","panda_kc","slimefoot_kc"].includes(skill)) {
      return rpc("slimetrics_" + skill.slice(0,-3) + "_hiscores", params, cache);
    }
    return rpc("slimetrics_hiscores", { p_skill: skill, ...params }, cache);
  },
  gainers:      (period, skill, type, limit = 50)    => rpc("slimetrics_gainers", { p_period: period, p_skill: skill, p_type: type, p_limit: limit }, { ttlMs: 300_000 }),
  records:      (skill, type, limit = 50)            => rpc("slimetrics_records", { p_skill: skill, p_type: type, p_limit: limit }, { ttlMs: 600_000 }),
  highlights:   (limit = 12)                         => rpc("slimetrics_recent_highlights", { p_limit: limit }, { ttlMs: 30_000 }),
  newUsers:     (limit = 8)                          => rpc("slimetrics_new_users", { p_limit: limit }, { ttlMs: 60_000 }),
  requestUpdate:(name)                               => rpc("slimetrics_request_update", { p_name: name }, { ttlMs: 0 }),
  /* ── Server tab ── */
  serverOverview: ()                                 => rpc("slimetrics_server_overview", {}, { ttlMs: 120_000 }),
  serverChart:    (period)                           => rpc("slimetrics_server_chart", { p_period: period }, { ttlMs: 120_000 }),
  serverHeatmap:  ()                                 => rpc("slimetrics_server_heatmap", {}, { ttlMs: 5 * 60_000 }),
  recentBosses:   (limit = 10)                       => rpc("slimetrics_recent_bosses", { p_limit: limit }, { ttlMs: 120_000 }),
  recentIslands:  (limit = 10)                       => rpc("slimetrics_recent_islands", { p_limit: limit }, { ttlMs: 120_000 }),
  welcomeBanner:  (limit = 5)                        => rpc("slimetrics_welcome_banner", { p_limit: limit }, { ttlMs: 120_000 }),
  signupChart:    ()                                 => rpc("slimetrics_signup_chart", {}, { ttlMs: 5 * 60_000 }),
};
