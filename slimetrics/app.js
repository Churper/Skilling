/* ── Slimetrics router ────────────────────────────────────────────────
   Hash-based routing so URLs work from any path level (no trailing-slash
   trap, no `.html` in URLs). Single page shell, page modules each export
   a `render(host, params)` function.

   URL format:
     #home
     #player?name=Burga5
     #loot?name=Burga5&source=Snake%20Boss&view=missing
     #hiscores?skill=fishing&type=sapling&page=2
     #gainers?period=1w&skill=mining&type=all
     #records?skill=overall&type=all
     #players
     #faq                                                                  */

import { mountHeader, mountFooter, escapeHtml } from "./lib/nav.js";
import { renderHome }       from "./pages/home.js";
import { renderPlayer }     from "./pages/player.js";
import { renderLootLog }    from "./pages/loot.js";
import { renderHiscores }   from "./pages/hiscores.js";
import { renderGainers }    from "./pages/gainers.js";
import { renderRecords }    from "./pages/records.js";
import { renderPlayers }    from "./pages/players.js";
import { renderFAQ }        from "./pages/faq.js";
import { renderServer }     from "./pages/server.js";

const ROUTES = {
  home:     renderHome,
  server:   renderServer,
  player:   renderPlayer,
  hiscores: renderHiscores,
  loot:     renderLootLog,
  gainers:  renderGainers,
  records:  renderRecords,
  players:  renderPlayers,
  faq:      renderFAQ,
};

const $host = document.getElementById("page-content");

function parseHash() {
  const raw = (location.hash || "#home").slice(1);
  const split = raw.indexOf("?");
  const route = split < 0 ? raw : raw.slice(0, split);
  const query = split < 0 ? "" : raw.slice(split + 1);
  return { route: route || "home", params: Object.fromEntries(new URLSearchParams(query)) };
}

function route() {
  const { route: name, params } = parseHash();
  mountHeader(name);
  mountFooter();
  const fn = ROUTES[name] || renderHome;
  // Every navigation gets a separate render target. An older, slower
  // request can only replace the contents of its detached page.
  const page = document.createElement("div");
  page.innerHTML = `<div class="st-loading">Loading…</div>`;
  $host.replaceChildren(page);
  Promise.resolve().then(() => fn(page, params)).catch(err => {
    console.warn("[slimetrics] route failed:", err);
    page.innerHTML = `<div class="st-error">Failed to render: ${escapeHtml(err?.message || err)}</div>`;
  });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();

/* Helper for code that wants to navigate programmatically. */
window.goPlayer = function (name) {
  if (!name) return;
  location.hash = `#player?name=${encodeURIComponent(name)}`;
};
