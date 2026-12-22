/* Shared progressive enhancement. Articles, tables and links work without JS. */
(() => {
  'use strict';
  const root = document.body.dataset.wikiRoot || '';
  const embedded = new URLSearchParams(location.search).has('embed') || window.self !== window.top;
  function keepEmbed(link) {
    if (!embedded) return;
    const target = new URL(link.href, location.href);
    if (target.origin === location.origin && (target.pathname.endsWith('.html') || target.pathname.endsWith('/')) && link.target !== '_top') { target.searchParams.set('embed', ''); link.href = target.href; }
  }
  const normal = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const input = document.querySelector('#wiki-search');
  const results = document.querySelector('#search-results');
  const resultLinks = results.querySelector('.search-links');
  const status = results.querySelector('.search-status');
  let catalog;
  let pending;
  let timer;
  let serial = 0;
  function closeSearch() {
    clearTimeout(timer);
    serial++;
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  }
  async function search(openFirst = false) {
    clearTimeout(timer);
    const request = ++serial;
    const query = normal(input.value);
    if (!query) { closeSearch(); return; }
    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    try {
      if (!catalog) {
        status.textContent = 'Searching the encyclopedia…';
        pending ||= fetch(`${root}search.json`, { cache: 'no-cache' }).then(response => {
          if (!response.ok) throw new Error('Search index unavailable');
          return response.json();
        }).finally(() => { pending = null; });
        catalog = await pending;
      }
      if (request !== serial) return;
      const terms = query.split(/\s+/);
      const matches = catalog.map(entry => {
        const title = normal(entry.title);
        const aliases = (entry.aliases || []).map(normal);
        const haystack = `${title} ${aliases.join(' ')} ${normal(entry.terms)} ${normal(entry.kind)}`;
        if (!terms.every(term => haystack.includes(term))) return null;
        const score = (title === query || aliases.includes(query) ? 100 : title.startsWith(query) ? 50 : title.includes(query) ? 30 : 0) + (entry.kind === 'Skill' ? 5 : entry.kind === 'Category' ? 3 : 0);
        return { entry, score };
      }).filter(Boolean).sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
      status.textContent = matches.length ? `${matches.length.toLocaleString()} results${matches.length > 16 ? ' · showing the first 16; refine your search for more' : ''}` : 'No matches. Try an item, boss or category name.';
      resultLinks.replaceChildren();
      for (const { entry } of matches.slice(0, 16)) {
        const link = document.createElement('a');
        link.href = root + entry.url;
        keepEmbed(link);
        if (entry.color) link.style.setProperty('--item-color', entry.color);
        const art = document.createElement(entry.icon ? 'img' : 'span');
        if (entry.icon) { art.src = root + entry.icon; art.alt = ''; art.width = 36; art.height = 36; art.className = 'item-icon'; }
        else { art.className = `search-placeholder${entry.symbol ? ' search-skill-symbol' : ''}`; art.textContent = entry.symbol || (entry.kind === 'Category' ? '▦' : '◇'); art.setAttribute('aria-hidden', 'true'); }
        const copy = document.createElement('span');
        const title = document.createElement('span');
        title.className = 'search-title'; title.textContent = entry.title;
        const kind = document.createElement('small'); kind.textContent = entry.kind;
        copy.append(title, kind); link.append(art, copy); resultLinks.append(link);
      }
      if (openFirst && document.activeElement === input) resultLinks.firstElementChild?.click();
    } catch {
      if (request !== serial) return;
      status.textContent = 'Search could not load. Browse the category directory or try again.';
      resultLinks.replaceChildren();
      const link = document.createElement('a'); link.href = `${root}categories/index.html`; link.textContent = 'Browse all categories'; resultLinks.append(link);
    }
  }
  input.addEventListener('input', () => {
    closeSearch();
    resultLinks.replaceChildren();
    if (input.value) timer = setTimeout(search, 100);
  });
  input.addEventListener('focus', () => { if (input.value && results.hidden) search(); });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input,textarea,select,[contenteditable]')) { event.preventDefault(); input.focus(); }
    if (event.key === 'Escape') { if (results.contains(event.target)) input.focus(); closeSearch(); return; }
    if (event.key === 'Enter' && event.target === input && !event.isComposing) {
      event.preventDefault();
      if (results.hidden || !resultLinks.firstElementChild) search(true);
      else resultLinks.firstElementChild.click();
      return;
    }
    if (results.hidden || !(event.target === input || results.contains(event.target))) return;
    const links = [...resultLinks.querySelectorAll('a')];
    if (!links.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const index = links.indexOf(event.target);
      const next = event.key === 'ArrowDown' ? index + 1 : (index < 0 ? -1 : index - 1);
      links[(next + links.length) % links.length].focus();
    }
  });
  document.addEventListener('pointerdown', event => { if (!event.target.closest('.site-search')) closeSearch(); });
  document.querySelector('.menu-toggle').addEventListener('click', event => {
    const expanded = event.currentTarget.getAttribute('aria-expanded') !== 'true';
    event.currentTarget.setAttribute('aria-expanded', String(expanded));
    document.querySelector('#wiki-navigation').classList.toggle('open', expanded);
  });
  document.querySelectorAll('[data-table-section]').forEach(section => {
    const tbody = section.querySelector('tbody');
    const rows = [...tbody.rows];
    const filter = section.querySelector('[data-table-filter]');
    const counter = section.querySelector('[data-row-count]');
    const empty = section.querySelector('.empty-table');
    const searchable = new Map(rows.map(row => [row, normal(row.textContent)]));
    filter?.addEventListener('input', () => {
      const terms = normal(filter.value).split(/\s+/).filter(Boolean);
      let count = 0;
      for (const row of rows) { row.hidden = !terms.every(term => searchable.get(row).includes(term)); if (!row.hidden) count++; }
      counter.textContent = `${count.toLocaleString()} of ${rows.length.toLocaleString()} entries`;
      empty.hidden = count > 0;
    });
    section.querySelectorAll('[data-sort]').forEach(button => button.addEventListener('click', () => {
      const column = Number(button.dataset.sort);
      const heading = button.closest('th');
      const ascending = heading.getAttribute('aria-sort') !== 'ascending';
      section.querySelectorAll('thead th').forEach(th => th.setAttribute('aria-sort', 'none'));
      heading.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
      const value = row => row.cells[column].dataset.sortValue ?? row.cells[column].textContent.trim();
      const number = row => { const raw = value(row); return raw === '' ? null : Number(raw.replace(/[, +%]/g, '')); };
      const sorted = [...rows].sort((a, b) => {
        if (button.hasAttribute('data-numeric')) {
          const x = number(a), y = number(b);
          const missingX = x == null || !Number.isFinite(x), missingY = y == null || !Number.isFinite(y);
          if (missingX || missingY) return Number(missingX) - Number(missingY);
          return (x - y) * (ascending ? 1 : -1);
        }
        return value(a).localeCompare(value(b), undefined, { numeric: true }) * (ascending ? 1 : -1);
      });
      tbody.append(...sorted);
    }));
  });
  document.querySelector('[data-copy-link]').addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try { await navigator.clipboard.writeText(location.href); status.textContent = 'Link copied'; }
    catch { status.textContent = 'Copy the address from your browser.'; }
  });
  // Edit: the page or one section becomes typeable right where it is. The
  // player's version goes to the review list through the game window
  // (guideSubmissions.js). Pages never change here; links are rebuilt by the
  // generator when an edit is applied.
  (() => {
    const article = document.querySelector('#article');
    const bodyEl = article?.querySelector('.article-body');
    const pageButton = document.querySelector('[data-edit-page]');
    if (!article || !bodyEl || !pageButton) return;
    const LIMIT = 20000;
    const MSG = {
      hint: 'Type right on the page. Numbers, links and tables come from the game, so they\'re locked. Your edit goes to the review list.',
      locked: 'That part comes from the game and can\'t be changed.',
      sending: 'Sending…',
      sent: 'Sent. Your edit is on the review list.',
      sentMore: 'You can send {n} more today.',
      openInGame: 'Open the wiki in game to send edits.',
      noReply: 'No answer from the game. Try again in a moment.',
      failed: 'Could not send right now. Try again later.',
      not_authenticated: 'Log in to the game to send edits.',
      too_fast: 'Wait a minute between edits.',
      rate_limited: 'Daily limit reached (5 a day). Try again tomorrow.',
      no_change: 'Change something first.',
      too_long: 'Too long. Edit one section at a time.',
      bad_page: 'This page can\'t take edits.',
      offline: 'No connection. Try again in a moment.',
    };
    // Suggest: one text box for anything the player wants clarified or added.
    const SUGGEST_MSG = {
      sent: 'Sent. Your suggestion is on the review list.',
      openInGame: 'Open the wiki in game to send suggestions.',
      not_authenticated: 'Log in to the game to send suggestions.',
      too_fast: 'Wait a minute between suggestions.',
      too_short: 'Write a bit more.',
      too_long: 'Too long. 1,000 characters max.',
      bad_page: 'This page can\'t take suggestions.',
    };
    const rootPath = new URL(root || './', location.href).pathname;
    let route = decodeURIComponent(location.pathname).slice(rootPath.length) || 'index.html';
    if (route.endsWith('/')) route += 'index.html';
    // Plain text of what the player sees: tables as tab-separated rows, infobox
    // facts as "Name: value", headings as "## Name". Sort arrows and tools skipped.
    const SKIP = '.table-tools,.anchor,.edit-section,[hidden],[aria-hidden="true"],caption,script,style';
    const cellText = el => { const copy = el.cloneNode(true); copy.querySelectorAll(SKIP).forEach(n => n.remove()); copy.querySelectorAll('br').forEach(n => n.replaceWith(' ')); return copy.textContent.replace(/\s+/g, ' ').trim(); };
    const headingName = cellText;
    const blockText = el => {
      if (el.matches(SKIP)) return '';
      if (el.matches('table')) return [...el.rows].map(row => [...row.cells].map(cellText).join('\t')).join('\n');
      if (el.matches('dl')) return [...el.querySelectorAll('dt')].map(dt => { const values = []; for (let n = dt.nextElementSibling; n?.matches('dd'); n = n.nextElementSibling) values.push(cellText(n)); return `${cellText(dt)}: ${values.join(', ')}`; }).join('\n');
      if (el.matches('h2,h3,h4')) return `${el.matches('h2') ? '##' : '###'} ${cellText(el)}`;
      if (!el.querySelector('table,dl,h2,h3,h4,.table-tools,.anchor,.edit-section')) return el.innerText.trim();
      return [...el.children].map(blockText).filter(Boolean).join('\n');
    };
    const textOf = blocks => blocks.map(blockText).filter(Boolean).join('\n\n');
    const sectionBlocks = h2 => {
      const start = h2.closest('.section-heading') || h2, blocks = [];
      for (let el = start.nextElementSibling; el && !el.matches('.section-heading,h2') && !el.querySelector('h2[id]'); el = el.nextElementSibling) blocks.push(el);
      return blocks;
    };

    const bar = document.createElement('div');
    bar.className = 'wiki-edit-bar';
    bar.hidden = true;
    bar.innerHTML = `<div class="wiki-edit-row"><span class="wiki-edit-what"></span><input type="text" maxlength="300" placeholder="What did you change? (optional)" aria-label="What did you change"><textarea maxlength="1000" rows="2" placeholder="Suggest anything you'd like to see clarified or added" aria-label="Your suggestion" hidden></textarea><button type="button" class="wiki-edit-cancel">Cancel</button><button type="button" class="wiki-edit-send">Send edit</button></div><p class="wiki-edit-status" role="status"></p>`;
    document.body.append(bar);
    const [what, reason, note, cancel, send, status] = ['.wiki-edit-what', 'input', 'textarea', '.wiki-edit-cancel', '.wiki-edit-send', '.wiki-edit-status'].map(s => bar.querySelector(s));
    const suggestButton = document.querySelector('[data-suggest-page]');
    const setStatus = (msg, cls = '') => { status.textContent = msg; status.className = `wiki-edit-status ${cls}`; };
    let editing = null, suggesting = false, pending = null, timer = 0, hideTimer = 0;

    // Only wording is typeable. Numbers, links, tables, lists of facts and the
    // side box come from the game, so they stay locked.
    const PROSE = 'p,li,h2,h3,h4,blockquote';
    const DATA = 'table,dl,.infobox,.table-section,nav,figure,.wiki-navbox';
    const NUMBER = /\d[\d,.]*(?:\s?%)?(?:\s?[–-]\s?\d[\d,.]*(?:\s?%)?)?/g;
    const proseIn = root => {
      const found = [root, ...root.querySelectorAll(PROSE)].filter(el => el.matches(PROSE) && !el.closest(DATA));
      return found.filter(el => !found.some(other => other !== el && other.contains(el)));
    };
    const hasProse = blocks => blocks.some(block => proseIn(block).length);
    function lockData(el) {
      el.querySelectorAll('a,img,button,input,select,code,kbd').forEach(n => { n.setAttribute('contenteditable', 'false'); n.classList.add('wiki-locked'); });
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const texts = [];
      for (let n; (n = walker.nextNode());) if (!n.parentElement.closest('.wiki-locked') && /\d/.test(n.data)) texts.push(n);
      for (const node of texts) {
        const parts = node.data.split(new RegExp(`(${NUMBER.source})`));
        if (parts.length < 2) continue;
        node.replaceWith(...parts.filter(Boolean).map((part, i) => {
          if (!new RegExp(`^${NUMBER.source}$`).test(part)) return document.createTextNode(part);
          const span = document.createElement('span');
          span.className = 'wiki-locked'; span.contentEditable = 'false'; span.textContent = part;
          span.title = 'From the game, can\'t be changed';
          return span;
        }));
      }
    }
    const touchesLocked = (area, range) => [...area.querySelectorAll('.wiki-locked')].some(n => range.intersectsNode(n));
    let lockedNoteTimer = 0;
    function lockedNote() {
      setStatus(MSG.locked, 'err');
      clearTimeout(lockedNoteTimer);
      lockedNoteTimer = setTimeout(() => { if (editing && status.textContent === MSG.locked) setStatus(MSG.hint); }, 3000);
    }

    // The originals keep their sort and filter handlers, so the player types on
    // copies that are swapped back when editing ends.
    function start(label, blocks, anchor) {
      if (editing || suggesting || !hasProse(blocks)) return;
      clearTimeout(hideTimer);
      const areas = [];
      const copies = blocks.map(block => {
        const copy = block.cloneNode(true);
        copy.classList.add('wiki-edit-copy');
        for (const el of proseIn(copy)) {
          el.classList.add('wiki-edit-area');
          el.contentEditable = 'plaintext-only';
          if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
          el.spellcheck = true;
          lockData(el);
          areas.push(el);
        }
        block.replaceWith(copy);
        return copy;
      });
      editing = { blocks, copies, current: textOf(blocks), page: anchor ? `${route}#${anchor}` : route };
      document.documentElement.classList.add('wiki-editing');
      document.body.classList.add('wiki-editing');
      pageButton.disabled = true;
      if (suggestButton) suggestButton.disabled = true;
      reason.hidden = false; note.hidden = true; send.textContent = 'Send edit';
      what.textContent = label; reason.value = ''; send.disabled = false;
      bar.classList.remove('done'); bar.hidden = false;
      fitBar();
      setStatus(MSG.hint);
      copies[0].scrollIntoView({ block: 'start', behavior: 'smooth' });
      areas[0].focus({ preventScroll: true });
    }
    function stop() {
      if (!editing) return;
      editing.copies.forEach((copy, i) => copy.replaceWith(editing.blocks[i]));
      editing = null;
      document.documentElement.classList.remove('wiki-editing');
      document.body.classList.remove('wiki-editing');
      pageButton.disabled = false;
      if (suggestButton) suggestButton.disabled = false;
    }
    function startSuggest() {
      if (editing || suggesting) return;
      clearTimeout(hideTimer);
      suggesting = true;
      document.documentElement.classList.add('wiki-suggesting');
      document.body.classList.add('wiki-suggesting');
      pageButton.disabled = suggestButton.disabled = true;
      reason.hidden = true; note.hidden = false; note.value = '';
      what.textContent = 'Suggest'; send.textContent = 'Send'; send.disabled = false;
      bar.classList.remove('done'); bar.hidden = false;
      fitBar();
      setStatus('');
      note.focus();
    }
    function stopSuggest() {
      if (!suggesting) return;
      suggesting = false;
      document.documentElement.classList.remove('wiki-suggesting');
      document.body.classList.remove('wiki-suggesting');
      pageButton.disabled = suggestButton.disabled = false;
    }
    // The bar sits above the site header; the page moves down by its height.
    const fitBar = () => document.documentElement.style.setProperty('--edit-bar', `${bar.hidden ? 0 : bar.offsetHeight}px`);
    if (typeof ResizeObserver === 'function') new ResizeObserver(fitBar).observe(bar);
    const pageTitle = document.querySelector('.page-heading h1')?.textContent.trim() || document.title;
    pageButton.addEventListener('click', () => start(`Editing: ${pageTitle}`, [...article.querySelectorAll('.infobox'), ...bodyEl.children], ''));
    suggestButton?.addEventListener('click', startSuggest);
    bodyEl.querySelectorAll('h2[id]').forEach(h2 => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'edit-section'; button.textContent = 'edit';
      button.setAttribute('aria-label', `Edit ${headingName(h2)}`);
      button.addEventListener('click', () => start(`Editing: ${headingName(h2)}`, sectionBlocks(h2), h2.id));
      // A section that is only a table or a list of facts has nothing to edit.
      if (hasProse(sectionBlocks(h2))) h2.append(button);
    });
    // While editing, links and sort buttons stay put, locked parts can't be
    // deleted or typed over, and pasted text arrives plain.
    document.addEventListener('click', e => {
      if (!editing) return;
      if (e.target.closest?.('.wiki-edit-copy a, .wiki-edit-copy button')) e.preventDefault();
      if (e.target.closest?.('.wiki-edit-copy .wiki-locked, .wiki-edit-copy table, .wiki-edit-copy.infobox')) lockedNote();
    }, true);
    document.addEventListener('beforeinput', e => {
      const area = e.target.closest?.('.wiki-edit-area');
      if (!area) return;
      const ranges = (e.getTargetRanges?.() || []).map(r => {
        const range = document.createRange();
        range.setStart(r.startContainer, r.startOffset); range.setEnd(r.endContainer, r.endOffset);
        return range;
      });
      // Browsers don't always report what a Backspace/Delete will remove next to
      // a locked part, so also measure one step from the caret ourselves.
      const sel = getSelection();
      if (sel.rangeCount) {
        const saved = sel.getRangeAt(0).cloneRange();
        ranges.push(saved);
        if (saved.collapsed && e.inputType.startsWith('delete') && typeof sel.modify === 'function') {
          sel.modify('extend', e.inputType.includes('Backward') ? 'backward' : 'forward', e.inputType.includes('Word') ? 'word' : 'character');
          if (sel.rangeCount) ranges.push(sel.getRangeAt(0).cloneRange());
          sel.removeAllRanges(); sel.addRange(saved);
        }
      }
      if (ranges.some(range => touchesLocked(area, range))) { e.preventDefault(); lockedNote(); }
    }, true);
    const selectionTouchesLocked = area => { const sel = getSelection(); return sel.rangeCount > 0 && touchesLocked(area, sel.getRangeAt(0)); };
    document.addEventListener('paste', e => {
      const area = e.target.closest?.('.wiki-edit-area');
      if (!area) return;
      e.preventDefault();
      if (selectionTouchesLocked(area)) { lockedNote(); return; }
      document.execCommand('insertText', false, e.clipboardData.getData('text/plain').replace(/\s*\n\s*/g, ' '));
    }, true);
    document.addEventListener('cut', e => {
      const area = e.target.closest?.('.wiki-edit-area');
      if (area && selectionTouchesLocked(area)) { e.preventDefault(); lockedNote(); }
    }, true);
    document.addEventListener('drop', e => { if (e.target.closest?.('.wiki-edit-copy')) e.preventDefault(); }, true);
    cancel.addEventListener('click', () => { stop(); stopSuggest(); bar.hidden = true; fitBar(); });

    window.addEventListener('message', e => {
      if (e.origin !== location.origin) return;
      const d = e.data;
      if (!d || (d.type !== 'sv-wiki-edit-result' && d.type !== 'sv-wiki-suggestion-result') || d.id !== pending) return;
      pending = null; clearTimeout(timer); send.disabled = false;
      const msg = suggesting ? { ...MSG, ...SUGGEST_MSG } : MSG;
      if (!d.ok) { setStatus(msg[d.error] || MSG.failed, 'err'); return; }
      stop(); stopSuggest();
      bar.classList.add('done');
      setStatus(msg.sent + (typeof d.remaining === 'number' && d.remaining > 0 ? ` ${MSG.sentMore.replace('{n}', d.remaining)}` : ''), 'ok');
      hideTimer = setTimeout(() => { bar.hidden = true; fitBar(); }, 6000);
    });
    send.addEventListener('click', () => {
      if (suggesting) {
        if (window.self === window.top) { setStatus(SUGGEST_MSG.openInGame, 'err'); return; }
        const body = note.value.trim();
        if (body.length < 5) { setStatus(SUGGEST_MSG.too_short, 'err'); return; }
        if (body.length > 1000) { setStatus(SUGGEST_MSG.too_long, 'err'); return; }
        pending = `s${Math.random().toString(36).slice(2)}`;
        send.disabled = true; setStatus(MSG.sending);
        window.parent.postMessage({ type: 'sv-wiki-suggestion', id: pending, page: route, body }, location.origin);
        timer = setTimeout(() => { if (pending) { pending = null; send.disabled = false; setStatus(MSG.noReply, 'err'); } }, 10000);
        return;
      }
      if (!editing) return;
      if (window.self === window.top) { setStatus(MSG.openInGame, 'err'); return; }
      const proposed = textOf(editing.copies);
      if (proposed.trim() === editing.current.trim()) { setStatus(MSG.no_change, 'err'); return; }
      if (proposed.length > LIMIT || editing.current.length > LIMIT) { setStatus(MSG.too_long, 'err'); return; }
      pending = `w${Math.random().toString(36).slice(2)}`;
      send.disabled = true; setStatus(MSG.sending);
      window.parent.postMessage({ type: 'sv-wiki-edit', id: pending, page: editing.page, current: editing.current, proposed, reason: reason.value.trim() }, location.origin);
      timer = setTimeout(() => { if (pending) { pending = null; send.disabled = false; setStatus(MSG.noReply, 'err'); } }, 10000);
    });
  })();
  // Keep the game iframe presentation when following links between wiki pages.
  if (embedded) {
    document.body.classList.add('embedded');
    document.querySelectorAll('a[href]').forEach(keepEmbed);
  }
})();
