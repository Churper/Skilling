// Render only the selected window and one page of XP thresholds.
(() => {
  'use strict';
  const el = id => document.getElementById('xp-' + id);
  const data = JSON.parse(el('data').textContent);
  const cap = data.general.length - 1;
  const number = new Intl.NumberFormat('en-US');
  const fmt = n => number.format(n);
  const compact = new Intl.NumberFormat('en-US', {notation: 'compact', maximumFractionDigits: 2});
  const skill = el('skill'), start = el('start'), xp = el('current'), target = el('target');
  const range = el('range'), plot = el('plot'), marker = el('marker');
  const other = {general: 'combat', combat: 'general'};
  const names = {general: 'General', combat: 'Combat'};
  const pageSize = 20;
  let group, curve, current, level, goal, page, chart, source = 'fresh', perLevel = false;
  const selected = () => skill.selectedOptions[0].dataset;
  const valueAt = (levels, n) => perLevel ? levels[n] - levels[n - 1] : levels[n];
  const pageFor = n => Math.floor((n - 1) / pageSize) * pageSize + 1;

  function levelAt(total) {
    let low = 1, high = cap;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (curve[mid] <= total) low = mid;
      else high = mid - 1;
    }
    return low;
  }

  function parse(text, min, max) {
    if (!text || !/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text.trim())) return null;
    const n = Number(text.replaceAll(',', ''));
    return Number.isSafeInteger(n) && n >= min && n <= max ? n : null;
  }

  function setSkill() {
    group = selected().curve;
    curve = data[group];
    const link = document.createElement('a');
    link.href = selected().guide;
    link.textContent = selected().name + ' guide';
    el('description').replaceChildren(selected().name + ' uses the ' + group + ' curve. ', link);
  }

  function showTable() {
    const first = page, last = Math.min(first + pageSize - 1, cap);
    const rows = [];
    for (let n = first; n <= last; n++) {
      rows.push(`<tr${n === goal ? ' aria-current="true"' : ''}>
        <th scope="row"><button type="button" data-level="${n}" aria-label="Set target to level ${n}">${fmt(n)}</button></th>
        <td>${fmt(curve[n])}</td><td>${n === 1 ? '0' : fmt(curve[n] - curve[n - 1])}</td>
        <td>${n === cap ? 'Max' : fmt(curve[n + 1] - curve[n])}</td></tr>`);
    }
    el('rows').innerHTML = rows.join('');
    el('showing').textContent = fmt(first) + '–' + fmt(last) + ' of ' + fmt(cap);
    el('prev').disabled = first === 1;
    el('next').disabled = last === cap;
    el('jump').value = fmt(goal >= first && goal <= last ? goal : first);
  }

  function limits() {
    if (range.value === 'goal' && goal !== level) return [Math.min(level, goal), Math.max(level, goal)];
    if (range.value === 'near' || range.value === 'goal') {
      const low = Math.max(1, Math.min(goal - 50, cap - 100));
      return [low, low + 100];
    }
    return [1, range.value === 'full' ? cap : Number(range.value)];
  }

  function inspect(n) {
    const {x, y, first, last, compare} = chart;
    const amount = valueAt(curve, n);
    const unit = perLevel ? ' XP to reach this level' : ' total XP';
    el('at').textContent = 'Level ' + fmt(n);
    el('primary').textContent = selected().name + ' · ' + fmt(amount) + ' XP';
    el('other').hidden = !compare;
    if (compare) el('other').textContent = names[other[group]] + ' · ' + fmt(valueAt(data[other[group]], n)) + ' XP';
    marker.style.display = n >= first && n <= last ? '' : 'none';
    marker.setAttribute('transform', 'translate(' + x(n) + ',0)');
    marker.lastElementChild.setAttribute('cy', y(amount));
    plot.setAttribute('aria-valuenow', goal);
    plot.setAttribute('aria-valuetext', 'Level ' + fmt(goal) + ', ' + fmt(valueAt(curve, goal)) + unit);
  }

  function draw() {
    const width = plot.clientWidth, height = plot.clientHeight;
    if (!width || !height) return;
    const [first, last] = limits();
    const compare = el('compare').checked;
    const alternate = data[other[group]];
    const left = 58, top = 14, bottom = height - 31, right = width - 23;
    let min = Infinity, max = 0;
    for (let n = first; n <= last; n++) {
      const a = valueAt(curve, n), b = compare ? valueAt(alternate, n) : a;
      min = Math.min(min, a, b);
      max = Math.max(max, a, b);
    }
    // For a narrow window show changes within the range, even at high levels.
    const base = first === 1 || min === max ? 0 : min;
    const x = n => left + (right - left) * (n - first) / (last - first);
    const y = v => bottom - (bottom - top) * (v - base) / (max - base || 1);
    chart = {x, y, first, last, left, right, compare};
    const shapes = [];
    const tick = v => {
      const text = compact.format(v);
      // Close totals can round to the same abbreviated label. Show offsets when zoomed in.
      if (base && (max - base) < max * .01) return '+' + compact.format(v - base);
      return text;
    };
    for (let i = 0; i <= 4; i++) {
      const yPos = bottom + (top - bottom) * i / 4;
      const amount = base + (max - base) * i / 4;
      shapes.push(`<line x1="${left}" x2="${right}" y1="${yPos}" y2="${yPos}"/>
        <text x="${left - 8}" y="${yPos + 4}" text-anchor="end">${tick(amount)}</text>`);
    }
    const count = Math.min(last - first, width < 370 ? 2 : width < 510 ? 4 : 5);
    for (let i = 0; i <= count; i++) {
      const n = i === 0 ? first : Math.round(first === 1 ? last * i / count : first + (last - first) * i / count);
      shapes.push(`<text x="${x(n)}" y="${height - 8}" text-anchor="middle">${fmt(n)}</text>`);
    }
    const path = series => {
      const points = [];
      for (let n = first; n <= last; n++) points.push(x(n).toFixed(2) + ',' + y(valueAt(series, n)).toFixed(2));
      return points.join(' ');
    };
    const points = path(curve);
    shapes.push(`<polygon points="${left},${bottom} ${points} ${right},${bottom}"/>`);
    if (compare) shapes.push(`<polyline class="xp-dashed" points="${path(alternate)}"/>`);
    shapes.push(`<polyline points="${points}"/>`);
    el('lines').innerHTML = shapes.join('');
    marker.firstElementChild.setAttribute('y1', top);
    marker.firstElementChild.setAttribute('y2', bottom);
    el('help').textContent = base && (max - base) < max * .01
      ? 'Vertical scale starts at ' + fmt(base) + ' XP.'
      : 'Tap the graph or use the arrow keys to set a target.';
    inspect(Math.min(last, Math.max(first, goal)));
  }

  function refresh() {
    start.value = fmt(level);
    target.value = fmt(goal);
    xp.value = fmt(current);
    el('remaining').textContent = fmt(Math.max(0, curve[goal] - current));
    el('total-title').textContent = 'Total XP at level ' + fmt(goal);
    el('total').textContent = fmt(curve[goal]);
    el('step-title').textContent = goal === 1 ? 'Starting XP' : 'XP from ' + fmt(goal - 1) + ' to ' + fmt(goal);
    el('step').textContent = fmt(curve[goal] - curve[goal - 1]);
    page = pageFor(goal);
    showTable();
    draw();
    const url = new URL(location.href);
    url.searchParams.set('skill', skill.value);
    url.searchParams.delete('xp');
    url.searchParams.delete('start');
    if (source === 'xp') url.searchParams.set('xp', current);
    if (source === 'level') url.searchParams.set('start', level);
    url.searchParams.set('target', goal);
    if (location.protocol.startsWith('http')) history.replaceState(history.state, '', url);
  }

  function choose(n) {
    goal = Math.max(1, Math.min(cap, n));
    if (['100', '1000'].includes(range.value) && goal > Number(range.value)) range.value = 'full';
    refresh();
  }

  // Update while typing, without reformatting the active input or moving its caret.
  function field(input, fn, isXp = false) {
    let lastValid;
    input.addEventListener('focus', () => { lastValid = input.value; input.select(); });
    input.addEventListener('input', () => {
      const n = parse(input.value, isXp ? 0 : 1, isXp ? Number.MAX_SAFE_INTEGER : cap);
      if (n === null) {
        el('error').textContent = isXp ? 'Enter a whole XP amount of 0 or more.' : 'Enter a level from 1 to ' + fmt(cap) + '.';
        el('error').hidden = !input.value;
        return;
      }
      el('error').hidden = true;
      const text = input.value, caret = input.selectionStart;
      fn(n);
      lastValid = fmt(n);
      input.value = text;
      input.setSelectionRange(caret, caret);
    });
    input.addEventListener('blur', () => { input.value = lastValid; el('error').hidden = true; });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
    });
  }

  field(start, n => {source = 'level'; level = n; current = curve[n]; refresh();});
  field(xp, n => {source = 'xp'; current = n; level = levelAt(n); refresh();}, true);
  field(target, choose);
  field(el('jump'), choose);
  skill.addEventListener('change', () => {
    setSkill();
    if (source === 'fresh') level = Number(selected().start);
    if (source === 'xp') level = levelAt(current);
    else current = curve[level];
    refresh();
  });
  el('rows').addEventListener('click', e => {
    const button = e.target.closest('button[data-level]');
    if (!button) return;
    choose(Number(button.dataset.level));
    el('rows').querySelector('[aria-current] button').focus({preventScroll:true});
  });
  for (const [id, step] of [['prev', -1], ['next', 1]]) {
    el(id).addEventListener('click', () => {page += step * pageSize; showTable();});
  }
  for (const id of ['sum', 'cost']) el(id).addEventListener('click', () => {
    perLevel = id === 'cost';
    el('sum').setAttribute('aria-pressed', !perLevel);
    el('cost').setAttribute('aria-pressed', perLevel);
    draw();
  });
  range.addEventListener('change', draw);
  el('compare').addEventListener('change', draw);
  plot.addEventListener('keydown', e => {
    const steps = {ArrowLeft:-1, ArrowDown:-1, ArrowRight:1, ArrowUp:1, PageDown:-100, PageUp:100, Home:1-goal, End:cap-goal};
    if (!Object.hasOwn(steps, e.key)) return;
    e.preventDefault();
    choose(goal + steps[e.key]);
  });
  function pointerLevel(e) {
    const {left, right, first, last} = chart;
    const ratio = (e.clientX - plot.getBoundingClientRect().left - left) / (right - left);
    return first + Math.round(Math.max(0, Math.min(1, ratio)) * (last - first));
  }
  plot.addEventListener('pointermove', e => inspect(pointerLevel(e)));
  plot.addEventListener('pointerleave', () => inspect(Math.min(chart.last, Math.max(chart.first, goal))));
  plot.addEventListener('click', e => { if (e.detail) choose(pointerLevel(e)); });

  const params = new URLSearchParams(location.search);
  if ([...skill.options].some(o => o.value === params.get('skill'))) skill.value = params.get('skill');
  setSkill();
  const enteredXp = parse(params.get('xp'), 0, Number.MAX_SAFE_INTEGER);
  const enteredLevel = parse(params.get('start'), 1, cap);
  source = enteredXp !== null ? 'xp' : enteredLevel !== null ? 'level' : 'fresh';
  current = enteredXp ?? curve[enteredLevel ?? selected().start];
  level = levelAt(current);
  goal = parse(params.get('target'), 1, cap) ?? Math.min(3000, cap);
  el('tool').hidden = false;
  refresh();
  new ResizeObserver(draw).observe(plot);
})();
