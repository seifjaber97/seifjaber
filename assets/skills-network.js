// ============================================================
// Skill network on the Experience page (hero, right side)
// - Plays my career as a story: each step adds the skills I gained
// - Hover or tap a skill to see where I used it and the proof
// - Drag nodes around; click "Explore all" to see everything
// To change skills or the story, edit SKILLS, LINKS and STORY below.
// ============================================================
(function () {
  const root = document.getElementById('skillNet');
  if (!root) return;

  // ---------- data ----------
  const GROUPS = {
    me:   { color: '#F1F5F9' },
    seo:  { color: '#10B981', label: 'SEO strategy' },
    ai:   { color: '#38BDF8', label: 'AI & automation' },
    data: { color: '#A78BFA', label: 'Data & research' },
    lead: { color: '#FBBF24', label: 'Leadership' }
  };

  // step = the story step where the skill first appears (see STORY)
  const SKILLS = [
    { id: 'me',   label: 'Seif',             group: 'me',   hub: true, step: 0, where: '7+ years in SEO', proof: '250+ clients, from one market to 55.' },
    { id: 'seo',  label: 'SEO strategy', short: 'SEO',     group: 'seo',  hub: true, step: 2, where: 'Coalition → Publicis → Altibbi → EF', proof: 'Market-by-market and global strategies.' },
    { id: 'ai',   label: 'AI & automation', short: 'AI',  group: 'ai',   hub: true, step: 2, where: 'Coalition → Publicis → EF', proof: 'Every job, I automated the busywork.' },
    { id: 'data', label: 'Data & research', short: 'Data',  group: 'data', hub: true, step: 1, where: 'dbSeer → MSc', proof: 'From SQL reports to network science.' },
    { id: 'lead', label: 'Leadership', short: 'Lead',       group: 'lead', hub: true, step: 0, where: 'Jumshat → EF', proof: 'Clients, juniors and change.' },

    { id: 'tech',    label: 'Technical SEO', short: 'Technical',        group: 'seo',  step: 2, where: 'Coalition, Publicis, Altibbi, EF', proof: 'Tech health 40 → 60 across EF markets; up to +12% indexation on a 1.2M-page site.' },
    { id: 'kw',      label: 'Keywords & intent', short: 'Keywords',     group: 'seo',  step: 2, where: 'Every SEO role', proof: 'Keyword plans per market and language, now including the questions people ask AI.' },
    { id: 'audit',   label: 'Sales audits',         group: 'seo',  step: 2, where: 'Coalition', proof: 'Won over $300K a month in new business.' },
    { id: 'analytics', label: 'GSC & GA4',          group: 'seo',  step: 2, where: 'Every SEO role', proof: 'Saved clients\' GA3 history before shutdown; GSC and GA4 for every market in AURA.' },
    { id: 'intl',    label: 'International SEO', short: 'International',    group: 'seo',  step: 3, where: 'Publicis, EF', proof: 'Thailand +44%, MENA +35%, South Africa +15%, India +6% for one skincare brand.' },
    { id: 'content', label: 'Localisation', name: 'Content & localisation', group: 'seo', step: 3, where: 'Publicis, EF', proof: 'One master piece, localised around each market\'s own keyword.' },
    { id: 'geo',     label: 'GEO / AI search', short: 'GEO / AI',      group: 'seo',  step: 4, where: 'Publicis, EF', proof: 'Tracks AI Overviews, AI Mode and brand mentions in LLMs across markets.' },

    { id: 'python',  label: 'Python',               group: 'ai',   step: 2, where: 'Coalition → EF', proof: 'Behind Prophet forecasts, Screaming Cat, NeuraSJ and AURA.' },
    { id: 'forecast', label: 'Forecasting', short: 'Forecasts', name: 'ML forecasting',      group: 'ai',   step: 2, where: 'Coalition, Publicis', proof: 'Prophet time-series forecasts replaced volume × position guesses.' },
    { id: 'tools',   label: 'Audit bots', name: 'Screaming Cat & NeuraSJ', group: 'ai', step: 3, where: 'Publicis', proof: 'Audit automation and 20+ AI agents: more projects with the same team.' },
    { id: 'llm',     label: 'AI agents', name: 'LLMs & AI agents',     group: 'ai',   step: 3, where: 'Publicis, EF', proof: 'Keyword research, briefs, fixes and summaries written by agents I built.' },
    { id: 'aura',    label: 'AURA',                 group: 'ai',   step: 4, big: true, where: 'EF', proof: 'A week of audit work per market became one click.' },

    { id: 'sql',     label: 'SQL',                  group: 'data', step: 1, where: 'dbSeer → Publicis', proof: 'Reporting queries, then a client-data database.' },
    { id: 'dash',    label: 'Dashboards',           group: 'data', step: 1, where: 'dbSeer, Publicis, EF', proof: 'Power BI, Logi Analytics and Looker Studio.' },
    { id: 'netsci',  label: 'Network science', short: 'Networks',      group: 'data', step: 5, where: 'MSc, Corvinus', proof: 'Two network studies published on this site. You\'re looking at a network now.' },
    { id: 'stats',   label: 'Statistics',           group: 'data', step: 5, where: 'MSc, Corvinus', proof: 'Fixed-effects models, bootstraps and permutation tests.' },
    { id: 'research', label: 'AI & jobs', name: 'AI & jobs research',  group: 'data', step: 5, where: 'MSc thesis', proof: 'Replaced or Assisted? Where workers in AI-exposed jobs can go.' },

    { id: 'itil',    label: 'Change mgmt', name: 'Change management (ITIL)',    group: 'lead', step: 0, where: 'Jumshat → Publicis', proof: 'ITIL certified; later guided a client through the shift to AI search.' },
    { id: 'clients', label: 'Clients', name: 'Client strategy',      group: 'lead', step: 2, where: 'Coalition, Publicis', proof: '95% retention across 170 clients; a brand gave us 4 more markets.' },
    { id: 'team',    label: 'Team lead', name: 'Team leadership',      group: 'lead', step: 2, where: 'Coalition, Publicis, EF', proof: 'Led 4 junior analysts; highest team review rating (4.6).' },
    { id: 'xteam',   label: 'Cross-team', name: 'Cross-team adoption',  group: 'lead', step: 4, where: 'EF', proof: 'Teams beyond SEO asked to use AURA.' }
  ];

  const LINKS = [
    ['me', 'seo'], ['me', 'ai'], ['me', 'data'], ['me', 'lead'],
    ['seo', 'tech'], ['seo', 'kw'], ['seo', 'audit'], ['seo', 'analytics'], ['seo', 'intl'], ['seo', 'content'], ['seo', 'geo'],
    ['ai', 'python'], ['ai', 'forecast'], ['ai', 'tools'], ['ai', 'llm'], ['ai', 'aura'],
    ['data', 'sql'], ['data', 'dash'], ['data', 'netsci'], ['data', 'stats'], ['data', 'research'],
    ['lead', 'itil'], ['lead', 'clients'], ['lead', 'team'], ['lead', 'xteam'],
    // the links that tell the story
    ['forecast', 'audit'], ['python', 'forecast'], ['python', 'tools'], ['tools', 'tech'], ['llm', 'kw'],
    ['aura', 'tech'], ['aura', 'geo'], ['aura', 'llm'], ['aura', 'content'], ['aura', 'xteam'],
    ['intl', 'content'], ['sql', 'analytics'], ['dash', 'analytics'], ['stats', 'forecast'],
    ['netsci', 'research'], ['research', 'geo'], ['itil', 'geo'], ['audit', 'clients'], ['team', 'clients']
  ];

  const STORY = [
    { when: '2017 · Jumshat', title: 'Where it started', text: 'IT service work: the only hire out of 10 graduate students, and an ITIL certificate.' },
    { when: '2019 · dbSeer', title: 'Learning to build', text: 'Software engineering: SQL, dashboards and websites.' },
    { when: '2019–2023 · Coalition', title: 'Into SEO', text: '170 clients with 95% kept, sales audits that won $300K+ a month, and my first forecasting models.' },
    { when: '2023–2025 · Publicis', title: 'One brand, many markets', text: 'Market-by-market strategy (up to +44% organic), plus Screaming Cat and NeuraSJ\'s 20+ AI agents.' },
    { when: '2025– · EF', title: 'Global, with AI', text: '55 markets and AURA: a week of audit work became one click. Tech health 40 → 60.' },
    { when: 'Now · MSc', title: 'The research side', text: 'Network science and research on what AI means for jobs.' },
    { when: 'Next', title: 'Head of SEO', text: 'Leading a team through the move to AI search. Hover any skill to see the proof.' }
  ];
  const LAST = STORY.length - 1;

  // ---------- elements ----------
  const svg = root.querySelector('svg');
  const NS = 'http://www.w3.org/2000/svg';
  const gLinks = document.createElementNS(NS, 'g');
  const gNodes = document.createElementNS(NS, 'g');
  svg.appendChild(gLinks); svg.appendChild(gNodes);
  const tip = root.querySelector('[data-net="tip"]');
  const capWhen = root.querySelector('[data-net="when"]');
  const capTitle = root.querySelector('[data-net="title"]');
  const capText = root.querySelector('[data-net="text"]');
  const dotsBox = root.querySelector('[data-net="dots"]');
  const playBtn = root.querySelector('[data-net="play"]');
  const allBtn = root.querySelector('[data-net="all"]');

  const byId = {};
  SKILLS.forEach(n => { byId[n.id] = n; n.x = 0; n.y = 0; n.vx = 0; n.vy = 0; n.shown = 0; n.born = 0; });
  const links = LINKS.map(([a, b]) => ({ a: byId[a], b: byId[b], hub: !!(byId[a].hub && byId[b].hub) || byId[a].hub || byId[b].hub }));
  const nbr = {}; SKILLS.forEach(n => nbr[n.id] = new Set([n.id]));
  links.forEach(l => { nbr[l.a.id].add(l.b.id); nbr[l.b.id].add(l.a.id); });

  // build SVG nodes
  links.forEach(l => {
    l.el = document.createElementNS(NS, 'line');
    l.el.setAttribute('class', 'sn-link');
    gLinks.appendChild(l.el);
  });
  SKILLS.forEach(n => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'sn-node' + (n.hub ? ' sn-hub' : ''));
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', (n.name || n.label) + ': ' + n.proof);
    const ring = document.createElementNS(NS, 'circle'); ring.setAttribute('class', 'sn-ring');
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('class', 'sn-dot');
    const t = document.createElementNS(NS, 'text'); t.setAttribute('class', 'sn-label'); t.textContent = n.label;
    c.setAttribute('fill', n.group === 'me' ? '#0B0D10' : GROUPS[n.group].color);
    c.setAttribute('stroke', GROUPS[n.group].color);
    ring.setAttribute('stroke', GROUPS[n.group].color);
    g.appendChild(ring); g.appendChild(c); g.appendChild(t);
    gNodes.appendChild(g);
    n.g = g; n.c = c; n.t = t; n.ring = ring;
  });
  // Seif's initials inside the centre node
  const meText = document.createElementNS(NS, 'text');
  meText.setAttribute('class', 'sn-me'); meText.textContent = 'SJ';
  byId.me.g.appendChild(meText);

  // ---------- layout ----------
  // Each cluster sits in one corner; its skills fan out towards the edge.
  // Left clusters put their labels on the left, right clusters on the right.
  let W = 400, H = 400, S = 1;
  const SIDE = { seo: -1, lead: -1, ai: 1, data: 1 };
  const TOP = { seo: true, ai: true, lead: false, data: false };
  function radius(n) {
    if (n.id === 'me') return 17 * S;
    if (n.hub) return 9 * S;
    if (n.big) return 7.5 * S;
    return 5 * S;
  }
  function computeTargets() {
    const cx = W / 2, cy = H / 2, pad = 10, small = W < 460;
    SKILLS.forEach(n => { n.t.textContent = small && n.short ? n.short : n.label; });
    byId.me.tx = cx; byId.me.ty = cy;
    ['seo', 'ai', 'data', 'lead'].forEach(gk => {
      const hub = byId[gk], side = SIDE[gk];
      const y0 = TOP[gk] ? pad + 14 : cy + 30 * S, y1 = TOP[gk] ? cy - 30 * S : H - pad - 6;
      hub.tx = cx + side * W * (small ? 0.14 : 0.17);
      hub.ty = (y0 + y1) / 2;
      // keep the skills clear of the cluster's own label
      const half = ((hub.t.getComputedTextLength && hub.t.getComputedTextLength()) || 60) / 2;
      const kids = SKILLS.filter(n => n.group === gk && !n.hub);
      kids.forEach((n, i) => {
        const t = (i + 0.5) / kids.length;
        const lw = (n.t.getComputedTextLength && n.t.getComputedTextLength()) || 60;
        const room = lw + radius(n) + 8 + pad;
        let x = hub.tx + side * (W * 0.1 + Math.sin(Math.PI * t) * W * 0.1);
        if (side < 0) x = Math.max(room, Math.min(x, hub.tx - half - 6));
        else x = Math.min(W - room, Math.max(x, hub.tx + half + 6));
        n.tx = x; n.ty = y0 + t * (y1 - y0);
        n.side = side;
      });
      hub.side = side;
    });
  }
  function resize() {
    const r = svg.getBoundingClientRect();
    W = Math.max(280, r.width); H = Math.max(260, r.height);
    S = Math.max(0.85, Math.min(1.2, Math.min(W, H) / 420));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    root.classList.toggle('sn-small', W < 460);
    computeTargets();
  }
  function place(n) {
    // new skills grow out of their cluster (clusters grow out of Seif)
    const from = n.hub ? byId.me : byId[n.group];
    const base = from && from.shown ? from : { x: n.tx, y: n.ty };
    n.x = base.x + (Math.random() - 0.5) * 6;
    n.y = base.y + (Math.random() - 0.5) * 6;
    n.vx = n.vy = 0;
  }

  // ---------- motion: springs back to its place, so dragging feels elastic ----------
  let drag = null, hover = null, pinned = null;
  function tick() {
    SKILLS.forEach(n => {
      if (!n.shown || n === drag) return;
      n.vx = (n.vx + (n.tx - n.x) * 0.06) * 0.8;
      n.vy = (n.vy + (n.ty - n.y) * 0.06) * 0.8;
      n.x += n.vx; n.y += n.vy;
    });
    // nodes next to a dragged node follow it a little
    if (drag) links.forEach(l => {
      const o = l.a === drag ? l.b : l.b === drag ? l.a : null;
      if (!o || !o.shown || o.id === 'me') return;
      o.x += (drag.x - o.x) * 0.012; o.y += (drag.y - o.y) * 0.012;
    });
  }

  // ---------- render ----------
  let t0 = performance.now();
  function render(now) {
    const t = (now - t0) / 1000;
    const focus = pinned || hover;
    const set = focus ? nbr[focus.id] : null;
    links.forEach(l => {
      const on = l.a.shown && l.b.shown;
      const lit = set && (l.a === focus || l.b === focus);
      l.el.setAttribute('x1', fx(l.a, t)); l.el.setAttribute('y1', fy(l.a, t));
      l.el.setAttribute('x2', fx(l.b, t)); l.el.setAttribute('y2', fy(l.b, t));
      l.el.style.opacity = !on ? 0 : set ? (lit ? 0.9 : 0.06) : (l.hub ? 0.35 : 0.12);
      l.el.style.stroke = lit ? GROUPS[focus.group === 'me' ? l.b.group : focus.group].color : '';
    });
    SKILLS.forEach(n => {
      const x = fx(n, t), y = fy(n, t), r = radius(n);
      const age = (now - n.born) / 1000;
      const grow = n.shown ? Math.min(1, age / 0.5) : 0;
      n.g.style.opacity = !n.shown ? 0 : (set && !set.has(n.id) ? 0.18 : 1);
      n.g.style.pointerEvents = n.shown ? 'auto' : 'none';
      n.c.setAttribute('cx', x); n.c.setAttribute('cy', y); n.c.setAttribute('r', r * (0.3 + 0.7 * grow) * (n === focus ? 1.25 : 1));
      // ring: a pulse when the skill appears, and around the focused skill
      const pulse = n.shown && age < 1.6 ? age / 1.6 : null;
      if (pulse !== null) { n.ring.setAttribute('r', r + 4 + pulse * 18 * S); n.ring.style.opacity = 0.8 * (1 - pulse); }
      else if (n === focus || n.id === 'me') { n.ring.setAttribute('r', r + 5 + Math.sin(t * 2.4) * 1.5); n.ring.style.opacity = n === focus ? 0.7 : 0.35; }
      else n.ring.style.opacity = 0;
      n.ring.setAttribute('cx', x); n.ring.setAttribute('cy', y);
      // label: on the outer side of the node
      if (n.id === 'me') { n.t.setAttribute('x', x); n.t.setAttribute('y', y + r + 15 * S); n.t.setAttribute('text-anchor', 'middle'); }
      else if (n.hub) { n.t.setAttribute('x', x); n.t.setAttribute('y', TOP[n.id] ? y - r - 7 : y + r + 15); n.t.setAttribute('text-anchor', 'middle'); }
      else { n.t.setAttribute('x', n.side < 0 ? x - r - 6 : x + r + 6); n.t.setAttribute('y', y + 3.5); n.t.setAttribute('text-anchor', n.side < 0 ? 'end' : 'start'); }
      n.t.style.opacity = grow;
    });
    meText.setAttribute('x', fx(byId.me, t)); meText.setAttribute('y', fy(byId.me, t) + 4.5 * S);
  }
  // gentle floating so the network feels alive
  function fx(n, t) { return n === drag || reduced ? n.x : n.x + Math.sin(t * 0.7 + n.x * 0.05) * 1.6; }
  function fy(n, t) { return n === drag || reduced ? n.y : n.y + Math.cos(t * 0.6 + n.y * 0.05) * 1.6; }

  let running = true;
  function loop(now) {
    if (running) { tick(); render(now); }
    requestAnimationFrame(loop);
  }

  // ---------- story ----------
  let step = -1, timer = null, playing = false;
  STORY.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sn-step'; b.setAttribute('aria-label', 'Story step ' + (i + 1) + ': ' + s.when);
    b.addEventListener('click', () => { stop(); goTo(i); });
    dotsBox.appendChild(b);
  });
  function goTo(i) {
    step = i;
    const now = performance.now();
    SKILLS.forEach(n => {
      const should = n.step <= i;
      if (should && !n.shown) { place(n); n.shown = 1; n.born = now - (i === LAST && n.step < i ? 2000 : 0); }
      if (!should && n.shown) n.shown = 0;
    });
    const s = STORY[i];
    capWhen.textContent = s.when; capTitle.textContent = s.title; capText.textContent = s.text;
    dotsBox.querySelectorAll('.sn-step').forEach((d, k) => { d.classList.toggle('on', k <= i); d.classList.toggle('now', k === i); });
    root.querySelector('[data-net="cap"]').classList.remove('sn-fade'); void root.offsetWidth;
    root.querySelector('[data-net="cap"]').classList.add('sn-fade');
  }
  function play() {
    playing = true; playBtn.textContent = '❚❚ Pause';
    if (step >= LAST) { SKILLS.forEach(n => n.shown = 0); goTo(0); } else goTo(step + 1);
    clearInterval(timer);
    timer = setInterval(() => { if (step >= LAST) stop(); else goTo(step + 1); }, 3400);
  }
  function stop() { playing = false; clearInterval(timer); playBtn.textContent = step >= LAST ? '↺ Replay story' : '▶ Play story'; }
  playBtn.addEventListener('click', () => playing ? stop() : play());
  allBtn.addEventListener('click', () => { stop(); goTo(LAST); stop(); });

  // ---------- tooltip, hover, drag ----------
  function showTip(n) {
    if (!n) { tip.classList.add('hidden'); return; }
    tip.innerHTML = `<span class="block font-display text-sm font-bold" style="color:${GROUPS[n.group].color}">${n.name || n.label}</span>
      <span class="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-mutedGray">${n.where}</span>
      <span class="mt-1.5 block text-xs leading-relaxed text-offWhite">${n.proof}</span>`;
    tip.classList.remove('hidden');
    const r = svg.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = n.x + 14, y = n.y - th - 10;
    if (x + tw > r.width - 6) x = n.x - tw - 14;
    if (x < 6) x = Math.max(6, Math.min(r.width - tw - 6, n.x - tw / 2));
    if (y < 6) y = n.y + 18;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function pt(e) { const r = svg.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  let downAt = null, moved = false;
  SKILLS.forEach(n => {
    n.g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !drag) { hover = n; showTip(n); } });
    n.g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !drag) { hover = null; if (!pinned) showTip(null); } });
    n.g.addEventListener('pointerdown', e => {
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      drag = n; downAt = pt(e); moved = false;
    });
    n.g.addEventListener('focus', () => { hover = n; showTip(n); });
    n.g.addEventListener('blur', () => { hover = null; if (!pinned) showTip(null); });
    n.g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pinned = pinned === n ? null : n; showTip(pinned); } });
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = pt(e);
    if (Math.abs(p.x - downAt.x) + Math.abs(p.y - downAt.y) > 4) moved = true;
    if (moved) { drag.x = p.x; drag.y = p.y; showTip(null); }
  });
  svg.addEventListener('pointerup', e => {
    if (drag && !moved) { pinned = pinned === drag ? null : drag; hover = null; showTip(pinned); if (playing) stop(); }
    drag = null;
  });
  svg.addEventListener('pointercancel', () => { drag = null; });
  svg.addEventListener('click', e => { if (e.target === svg && pinned) { pinned = null; showTip(null); } });

  // ---------- start ----------
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  new ResizeObserver(() => { resize(); }).observe(svg);
  if (document.fonts) document.fonts.ready.then(() => computeTargets());
  resize();
  requestAnimationFrame(loop);
  // pause the animation when the network is off screen
  new IntersectionObserver(es => { running = es[0].isIntersecting; }).observe(root);

  if (reduced) { goTo(LAST); stop(); }
  else {
    goTo(0);
    let started = false;
    new IntersectionObserver((es, ob) => {
      if (es[0].isIntersecting && !started) { started = true; ob.disconnect(); setTimeout(play, 2600); }
    }, { threshold: 0.4 }).observe(root);
  }
})();
