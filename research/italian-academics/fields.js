// Field network explorer for /research/italian-academics/
// Data: data/index.json (list of fields) and data/<field>.json
// Node format: [x, y, hindex, coauthors, rank (R/A/F), h percentile, co-author percentile]
(function () {
  const RANKS = { R: 'Researcher', A: 'Associate professor', F: 'Full professor' };
  const NAMED = { '05/I': 'Genetics & microbiology' };

  const canvas = document.getElementById('fx-canvas');
  const wrap = document.getElementById('fx-wrap');
  const ctx = canvas.getContext('2d');
  const select = document.getElementById('fx-field');
  const tip = document.getElementById('fx-tip');
  const statusEl = document.getElementById('fx-status');

  let data = null, colourBy = 'h', rankFilter = 'all';
  let neighbours = [];
  let selected = -1, hover = -1;
  let view = { k: 1, x: 0, y: 0 };
  let W = 0, H = 0, DPR = 1;

  // Colour ramp: low (deep blue) → cyan → pale yellow (high)
  const STOPS = [[30, 58, 95], [56, 189, 248], [253, 230, 138]];
  function ramp(t) {
    t = Math.max(0, Math.min(1, t));
    const i = t < 0.5 ? 0 : 1, f = t < 0.5 ? t / 0.5 : (t - 0.5) / 0.5;
    const a = STOPS[i], b = STOPS[i + 1];
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)},${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)})`;
  }

  function fieldLabel(f) {
    return f.field + ' · ' + (NAMED[f.field] || f.area_name);
  }

  // ---------- layout & drawing ----------
  function resize() {
    DPR = window.devicePixelRatio || 1;
    W = wrap.clientWidth; H = wrap.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    draw();
  }
  function fit() {
    const pad = 28, s = Math.min((W - 2 * pad) / 1000, (H - 2 * pad) / 1000);
    view = { k: s, x: (W - 1000 * s) / 2, y: (H - 1000 * s) / 2 };
  }
  const sx = n => n[0] * view.k + view.x;
  const sy = n => n[1] * view.k + view.y;
  function radius(n) {
    const base = data.nodes.length > 800 ? 1.6 : data.nodes.length > 300 ? 2.2 : 3;
    return (base + Math.sqrt(n[3]) * 0.35) * Math.min(2.2, Math.max(1, Math.sqrt(view.k * 1000 / Math.min(W, H))));
  }
  function visible(n) { return rankFilter === 'all' || n[4] === rankFilter; }

  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!data) return;
    const nodes = data.nodes, focus = selected >= 0 ? new Set(neighbours[selected]) : null;

    // links
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = data.links.length > 8000 ? 'rgba(148,163,184,0.06)' : 'rgba(148,163,184,0.14)';
    ctx.beginPath();
    for (const [a, b] of data.links) {
      if (focus && (a === selected || b === selected)) continue;
      ctx.moveTo(sx(nodes[a]), sy(nodes[a])); ctx.lineTo(sx(nodes[b]), sy(nodes[b]));
    }
    ctx.stroke();
    if (focus) {
      ctx.strokeStyle = 'rgba(241,245,249,0.55)'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (const j of focus) { ctx.moveTo(sx(nodes[selected]), sy(nodes[selected])); ctx.lineTo(sx(nodes[j]), sy(nodes[j])); }
      ctx.stroke();
    }
    // nodes: low percentiles first so high ones sit on top
    const order = nodes.map((n, i) => i).sort((a, b) => val(nodes[a]) - val(nodes[b]));
    for (const i of order) {
      const n = nodes[i], on = visible(n) && (!focus || i === selected || focus.has(i));
      ctx.globalAlpha = on ? 1 : 0.12;
      ctx.fillStyle = ramp(val(n));
      ctx.beginPath(); ctx.arc(sx(n), sy(n), radius(n), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const i of [selected, hover]) {
      if (i < 0) continue;
      const n = nodes[i];
      ctx.strokeStyle = '#F1F5F9'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx(n), sy(n), radius(n) + 3, 0, Math.PI * 2); ctx.stroke();
    }
  }
  const val = n => colourBy === 'h' ? n[5] : n[6];

  // ---------- stats ----------
  function median(a) { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function showStats() {
    const f = data.info, nodes = data.nodes;
    document.getElementById('fx-title').textContent = fieldLabel(f);
    document.getElementById('fx-n').textContent = f.n_piece.toLocaleString('en');
    document.getElementById('fx-nfield').textContent = f.n_field.toLocaleString('en');
    document.getElementById('fx-links').textContent = f.links.toLocaleString('en');
    document.getElementById('fx-medh').textContent = f.median_h;
    document.getElementById('fx-medc').textContent = f.median_coauthors;
    document.getElementById('fx-rho').textContent = f.rho.toFixed(2);
    // top vs bottom quarter of co-authors (within this piece)
    const byC = nodes.slice().sort((a, b) => a[3] - b[3]), q = Math.max(1, Math.floor(byC.length / 4));
    const low = median(byC.slice(0, q).map(n => n[2])), high = median(byC.slice(-q).map(n => n[2]));
    document.getElementById('fx-low').textContent = low;
    document.getElementById('fx-high').textContent = high;
    const full = nodes.filter(n => n[4] === 'F').length;
    document.getElementById('fx-full').textContent = Math.round(full / nodes.length * 100) + '%';
  }

  function showNode(i) {
    const box = document.getElementById('fx-node');
    if (i < 0) { box.innerHTML = '<p class="text-xs text-mutedGray">Tap or click a researcher to see their position and highlight their co-authors in this field.</p>'; return; }
    const n = data.nodes[i];
    box.innerHTML = `
      <div class="flex items-center justify-between"><span class="font-mono text-[10px] uppercase tracking-wider text-cyanNode">Selected researcher</span>
      <button type="button" id="fx-clear" class="font-mono text-[11px] text-mutedGray hover:text-offWhite">Clear ✕</button></div>
      <p class="mt-1 font-display text-base font-bold text-offWhite">${RANKS[n[4]]}</p>
      <div class="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
        <div class="rounded-md border border-hairline bg-obsidian p-2"><span class="block text-[10px] text-mutedGray">h-index</span><span class="text-offWhite">${n[2]}</span> <span class="text-mutedGray">· top ${Math.max(1, Math.round((1 - n[5]) * 100))}%</span></div>
        <div class="rounded-md border border-hairline bg-obsidian p-2"><span class="block text-[10px] text-mutedGray">Co-authors (all fields)</span><span class="text-offWhite">${n[3]}</span> <span class="text-mutedGray">· top ${Math.max(1, Math.round((1 - n[6]) * 100))}%</span></div>
      </div>
      <p class="mt-2 text-xs text-mutedGray">${neighbours[i].length} co-author${neighbours[i].length === 1 ? '' : 's'} in this field are highlighted.</p>`;
    document.getElementById('fx-clear').onclick = () => { selected = -1; showNode(-1); draw(); };
  }

  // ---------- loading ----------
  function load(field) {
    statusEl.textContent = 'Loading ' + field + '…'; statusEl.classList.remove('hidden');
    fetch('data/' + field.replace('/', '-') + '.json')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => {
        data = d; selected = -1; hover = -1;
        neighbours = d.nodes.map(() => []);
        for (const [a, b] of d.links) { neighbours[a].push(b); neighbours[b].push(a); }
        statusEl.classList.add('hidden');
        fit(); showStats(); showNode(-1); draw();
        const url = new URL(window.location); url.searchParams.set('field', field); history.replaceState(null, '', url);
      })
      .catch(() => { statusEl.textContent = 'Could not load this field.'; });
  }

  fetch('data/index.json').then(r => r.json()).then(list => {
    const groups = {};
    list.forEach(f => { (groups[f.area] = groups[f.area] || { name: f.area_name, items: [] }).items.push(f); });
    select.innerHTML = Object.keys(groups).sort().map(a =>
      `<optgroup label="${a} · ${groups[a].name}">` +
      groups[a].items.map(f => `<option value="${f.field}">${f.field}${NAMED[f.field] ? ' · ' + NAMED[f.field] : ''} (${f.n_piece})</option>`).join('') +
      '</optgroup>').join('');
    const want = new URLSearchParams(location.search).get('field');
    const start = list.some(f => f.field === want) ? want : '05/I';
    select.value = start; load(start);
  }).catch(() => { statusEl.textContent = 'Could not load the field list.'; });

  select.addEventListener('change', () => load(select.value));

  document.querySelectorAll('[data-colour]').forEach(b => b.addEventListener('click', () => {
    colourBy = b.dataset.colour;
    document.querySelectorAll('[data-colour]').forEach(x => x.classList.toggle('is-on', x === b));
    document.getElementById('fx-legend-label').textContent = colourBy === 'h' ? 'h-index percentile within the field' : 'Co-author percentile within the field';
    draw();
  }));
  document.querySelectorAll('[data-rank]').forEach(b => b.addEventListener('click', () => {
    rankFilter = b.dataset.rank;
    document.querySelectorAll('[data-rank]').forEach(x => x.classList.toggle('is-on', x === b));
    draw();
  }));

  // ---------- zoom, pan, hover, tap ----------
  function zoomAt(px, py, f) {
    const k = Math.max(0.05, Math.min(view.k * f, 20));
    view.x = px - (px - view.x) * (k / view.k); view.y = py - (py - view.y) * (k / view.k); view.k = k; draw();
  }
  document.getElementById('fx-in').onclick = () => zoomAt(W / 2, H / 2, 1.4);
  document.getElementById('fx-out').onclick = () => zoomAt(W / 2, H / 2, 1 / 1.4);
  document.getElementById('fx-reset').onclick = () => { fit(); draw(); };
  canvas.addEventListener('wheel', e => { e.preventDefault(); const r = canvas.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });

  function nearest(px, py) {
    if (!data) return -1;
    let best = -1, bd = 1e9;
    data.nodes.forEach((n, i) => {
      if (!visible(n)) return;
      const dx = sx(n) - px, dy = sy(n) - py, d = dx * dx + dy * dy, r = radius(n) + 6;
      if (d < r * r && d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function showTip(i, px, py) {
    if (i < 0) { tip.classList.add('hidden'); return; }
    const n = data.nodes[i];
    tip.innerHTML = `<span class="text-offWhite">${RANKS[n[4]]}</span><br>h-index ${n[2]} · ${n[3]} co-authors`;
    tip.classList.remove('hidden');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.left = Math.min(W - tw - 6, Math.max(6, px + 12)) + 'px';
    tip.style.top = Math.max(6, py - th - 10) + 'px';
  }

  const pointers = new Map();
  let drag = null, moved = false, pinch = 0;
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = false;
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
  });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, d / pinch);
      pinch = d; moved = true; return;
    }
    if (drag && pointers.size === 1) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (moved) { view.x = drag.vx + dx; view.y = drag.vy + dy; tip.classList.add('hidden'); draw(); return; }
    }
    if (e.pointerType === 'mouse') {
      const i = nearest(px, py);
      if (i !== hover) { hover = i; draw(); }
      showTip(i, px, py);
      canvas.style.cursor = i >= 0 ? 'pointer' : 'grab';
    }
  });
  function end(e) {
    const r = canvas.getBoundingClientRect();
    if (pointers.size === 1 && !moved) {
      const px = e.clientX - r.left, py = e.clientY - r.top, i = nearest(px, py);
      selected = i; showNode(i); draw();
      if (e.pointerType !== 'mouse') showTip(i, px, py);
    }
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = 0;
    if (pointers.size === 0) drag = null;
  }
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', e => { pointers.delete(e.pointerId); drag = null; });
  canvas.addEventListener('pointerleave', () => { if (hover >= 0) { hover = -1; draw(); } tip.classList.add('hidden'); });

  // Refit whenever the box changes size (also covers styles that load late)
  let lastW = 0, lastH = 0;
  new ResizeObserver(() => {
    if (wrap.clientWidth === lastW && wrap.clientHeight === lastH) return;
    lastW = wrap.clientWidth; lastH = wrap.clientHeight;
    resize(); if (data) { fit(); draw(); }
  }).observe(wrap);
  resize();
})();
