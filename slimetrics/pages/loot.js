import { api } from "../lib/api.js";
import { ACCOUNT_TYPES, accountMark } from "../lib/config.js";
import { escapeHtml as esc, filterRow, playerHash } from "../lib/nav.js";
import { nf } from "../lib/format.js";

const PAGE_SIZE = 50;
const VIEWS = [{ id: "all", label: "All" }, { id: "found", label: "Collected" }, { id: "missing", label: "Missing" }];

export function lootLink({ name, source, type, page, view }) {
  const args = [];
  if (name) args.push("name=" + encodeURIComponent(name));
  if (source) args.push("source=" + encodeURIComponent(source));
  if (name && view && view !== "all") args.push("view=" + view);
  if (type && type !== "all") args.push("type=" + type);
  if (page > 1) args.push("page=" + page);
  return "#loot" + (args.length ? "?" + args.join("&") : "");
}

function sourcePicker(sources, selected) {
  return `<label class="st-filter-row loot-picker"><span class="st-filter-label">Source</span>
    <select><option value="">All sources</option>${sources.map(s =>
      `<option value="${esc(s)}"${selected === s ? " selected" : ""}>${esc(s)}</option>`).join("")}</select></label>`;
}

function meter(count, total) {
  return `<span class="loot-meter${count === total ? " is-full" : ""}"><progress aria-label="Collected" value="${count}" max="${total}"></progress><strong>${nf(count)}</strong> / ${nf(total)}</span>`;
}

export async function renderLootLog(host, params = {}) {
  const name = (params.name || "").trim();
  const page = Math.max(1, Math.min(100000, parseInt(params.page, 10) || 1));
  const type = ACCOUNT_TYPES.find(t => t.id === params.type)?.id || "all";
  const view = VIEWS.find(v => v.id === params.view)?.id || "all";
  const state = { name, source: params.source || "", type, page, view };
  // An old request can finish after navigation. Only paint its own route.
  host.innerHTML = '<div class="shell loot-page"><div class="st-loading">Loading Loot Log…</div></div>';
  const root = host.firstElementChild;
  try {
    if (name) {
      const log = await api.playerLoot(name);
      if (!log?.ok) {
        root.innerHTML = '<div class="st-empty">Loot Log unavailable. <a href="#loot">View rankings</a></div>';
        return;
      }
      // Filters must reuse the original lookup. The current display name
      // can resolve to a different tracked player after a rename.
      renderCollection(root, state, log);
    } else {
      const board = await api.lootScores(state.source, type, (page - 1) * PAGE_SIZE, PAGE_SIZE);
      if (state.source && !board.sources.includes(state.source)) {
        if (root.isConnected) location.replace(lootLink({ type }));
        return;
      }
      renderBoard(root, state, board);
    }
    root.querySelector("select").onchange = e => {
      location.hash = lootLink({ ...state, source: e.target.value, page: 1 });
    };
  } catch (err) {
    root.innerHTML = `<div class="st-error">${esc(err.message || err)}</div>`;
  }
}

function renderBoard(root, state, board) {
  const {page, source, type} = state;
  const pages = Math.ceil(board.players / PAGE_SIZE);
  root.innerHTML = `
    <h1 class="st-page-title">Loot Log</h1>
    <p class="loot-toolbar">Ranked by unique items collected${source ? " from " + esc(source) : ""}.</p>
    <div class="st-filters">${sourcePicker(board.sources, source)}
      ${filterRow("Account", ACCOUNT_TYPES, type, "data-type")}</div>
    <div class="loot-board">
    ${board.rows.length ? `<table class="st-table"><thead><tr><th class="rank-col">Rank</th><th>Player</th><th class="num">Collected</th></tr></thead>
      <tbody>${board.rows.map(r => `<tr>
        <td class="rank-cell rank-r${r.rk}">${nf(r.rk)}</td>
        <td>${accountMark(r)}<a href="${lootLink({ ...state, name:r.name })}">${esc(r.name)}</a></td>
        <td class="num">${meter(r.collected,board.total)}</td></tr>`).join("")}</tbody></table>`
      : '<div class="st-empty">No collections on this page.</div>'}
    </div>
    ${pages > 1 || page > 1 ? `<nav class="loot-pager">
      ${page > 1 ? `<a href="${lootLink({...state,page:page-1})}">← Prev</a>` : ""}
      Page ${page}
      ${page < pages ? `<a href="${lootLink({...state,page:page+1})}">Next →</a>` : ""}
    </nav>` : ""}`;
  root.querySelectorAll("[data-type]").forEach(b => b.onclick = () => {
    location.hash = lootLink({ source, type:b.dataset.type });
  });
  root.querySelector("tbody")?.addEventListener("click", e => {
    if (!e.target.closest("a")) e.target.closest("tr")?.querySelector("a")?.click();
  });
}

function itemRow({item, qty}) {
  // Same static icons as the wiki. Keep the original key for saved items.
  const slug = item.toLowerCase().replace(/'/g,"").replace(/[^a-z0-9]+/g,"-");
  const label = item === "Stowaway Hat" ? "Crabby" : item.replace(/(^|_)([a-z])/g, (_,s,c) => (s ? " " : "") + c.toUpperCase());
  return `<li class="${qty ? "has-loot" : "no-loot"}">
    <img src="../wiki/icons/${slug}.png" width="42" height="42" loading="lazy" alt="">
    <span>${esc(label)}</span><small>${qty ? "×" + nf(qty) : "Missing"}</small></li>`;
}

function renderCollection(root, state, log) {
  const groups = new Map();
  for (const row of log.items) {
    if (!groups.has(row.source)) groups.set(row.source, []);
    groups.get(row.source).push(row);
  }
  const source = groups.has(state.source) ? state.source : "";
  root.innerHTML = `
    <div class="loot-links">
      <a class="loot-back" href="${lootLink({ ...state, name:"", source })}">← Loot Log rankings</a>
      <button type="button" class="st-cell loot-copy" aria-live="polite">Copy link</button>
    </div>
    <input class="loot-link-text" aria-label="Loot Log link" readonly hidden>
    <h1 class="st-page-title"><a href="${playerHash(state.name)}">${esc(log.name)}</a> · Loot Log</h1>
    <div class="loot-toolbar">Overall ${meter(log.collected,log.total)}</div>
    <div class="st-filters">${sourcePicker([...groups.keys()],source)}
      ${filterRow("Items", VIEWS, state.view, "data-view", {row:true})}</div>
    <div class="loot-groups"></div>`;
  const copy = root.querySelector(".loot-copy");
  let resetCopy;
  copy.onclick = async () => {
    clearTimeout(resetCopy);
    copy.textContent = "Copy link";
    const url = new URL(lootLink({ ...state, source }), location.href);
    url.search = ""; // Share only the public route, never unrelated page parameters.
    const text = root.querySelector(".loot-link-text");
    try {
      await navigator.clipboard.writeText(url.href);
      text.hidden = true;
      copy.textContent = "Copied";
      resetCopy = setTimeout(() => { copy.textContent = "Copy link"; }, 2000);
    } catch {
      if (!root.isConnected) return;
      text.value = url.href;
      text.hidden = false;
      text.focus();
      text.select();
    }
  };
  const { view } = state;
  root.querySelectorAll("[data-view]").forEach(b => {
    b.setAttribute("aria-pressed", String(b.dataset.view === view));
    b.onclick = () => {
      if (b.dataset.view !== view) location.hash = lootLink({ ...state, source, view:b.dataset.view });
    };
  });
  let html = "";
  for (const [title, items] of groups) {
    if (source && source !== title) continue;
    const found = items.filter(r => r.qty > 0);
    const visible = view === "all" ? items : view === "found" ? found : items.filter(r => !r.qty);
    if (!visible.length) continue;
    html += `<section><h2><a href="${lootLink({source:title,type:state.type})}">${esc(title)}</a>
      ${meter(found.length,items.length)}</h2><ul>${visible.map(itemRow).join("")}</ul></section>`;
  }
  root.querySelector(".loot-groups").innerHTML = html || `<p class="st-empty">${view === "missing" ? "Nothing missing!" : "Nothing collected yet."}</p>`;
}
