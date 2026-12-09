// ============================================================
// "Look up your job" explorer on the thesis page.
//
// It reads network.json, the file made by Step 24 of the notebook,
// which sits in the same folder as the page. That file has:
//   nodes: one entry per occupation (title, scores, position, top skills, escape routes)
//   links: [occupation A, occupation B, link strength]
// ============================================================

(function () {
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var FULL_VIEW = [-30, -30, 1060, 1060];

  // Jobs offered as one-click examples (shown only if they are in the data)
  var EXAMPLE_CODES = ['43-4051.00', '13-2011.00', '29-1141.00', '27-3091.00', '15-1252.00', '47-2111.00'];

  var MEASURE_NAME = { cap: 'capability', use: 'usage' };

  // ---------- page elements ----------
  var svg = document.getElementById('net-svg');
  var gLinksAll = document.getElementById('links-all');
  var gLinksNear = document.getElementById('links-near');
  var gLinksRoute = document.getElementById('links-route');
  var gNodes = document.getElementById('nodes');
  var gLabels = document.getElementById('labels');
  var statusEl = document.getElementById('net-status');
  var panel = document.getElementById('job-panel');
  var input = document.getElementById('job-search');
  var results = document.getElementById('job-results');
  var examplesEl = document.getElementById('examples');
  var resetBtn = document.getElementById('reset-view');
  var measureButtons = document.querySelectorAll('.measure-switch button[data-measure]');
  var defaultPanel = panel.innerHTML;

  // ---------- state ----------
  var nodes = [];
  var neighbours = [];      // neighbours[i] = [{ j: index, w: strength }, ...]
  var byCode = {};
  var circles = [];
  var measure = 'cap';
  var selected = null;
  var currentView = FULL_VIEW.slice();
  var activeOption = -1;
  var shownResults = [];

  // ---------- helpers ----------
  function colour(v) {
    // blue (low) -> light grey (median) -> red (high), like the report figures
    var stops = [[0, [59, 76, 192]], [0.5, [221, 221, 221]], [1, [180, 4, 38]]];
    var a = v <= 0.5 ? stops[0] : stops[1];
    var b = v <= 0.5 ? stops[1] : stops[2];
    var t = (v - a[0]) / (b[0] - a[0]);
    var rgb = [0, 1, 2].map(function (k) { return Math.round(a[1][k] + (b[1][k] - a[1][k]) * t); });
    return 'rgb(' + rgb.join(',') + ')';
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'];
    var v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function percentile(v) { return Math.max(1, Math.min(99, Math.round(v * 100))); }

  function level(v) {
    if (v > 0.75) return { text: 'High: top quarter of all jobs', cls: 'lvl-high' };
    if (v >= 0.5) return { text: 'Above the median', cls: 'lvl-mid' };
    return { text: 'Low: below the median', cls: 'lvl-low' };
  }

  function score(node, m) { return m === 'cap' ? node.cap : node.use; }

  function shorten(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  function el(tag, attrs) {
    var e = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  // shortest path between two jobs (breadth-first search)
  function shortestPath(from, to) {
    var previous = {};
    previous[from] = -1;
    var queue = [from];
    while (queue.length) {
      var cur = queue.shift();
      if (cur === to) break;
      neighbours[cur].forEach(function (n) {
        if (!(n.j in previous)) { previous[n.j] = cur; queue.push(n.j); }
      });
    }
    if (!(to in previous)) return [];
    var path = [];
    for (var at = to; at !== -1; at = previous[at]) path.unshift(at);
    return path;
  }

  // ---------- zooming ----------
  function setView(v) {
    currentView = v;
    svg.setAttribute('viewBox', v.join(' '));
  }

  function animateView(target) {
    var start = currentView.slice();
    var t0 = null;
    var duration = 450;
    function step(ts) {
      if (!t0) t0 = ts;
      var t = Math.min(1, (ts - t0) / duration);
      var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setView(start.map(function (s, k) { return s + (target[k] - s) * e; }));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function viewAround(indices) {
    var xs = indices.map(function (i) { return nodes[i].x; });
    var ys = indices.map(function (i) { return nodes[i].y; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    var size = Math.max(maxX - minX, maxY - minY, 240) * 1.35;
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    return [cx - size / 2, cy - size / 2, size, size];
  }

  // ---------- drawing ----------
  function drawNetwork() {
    // all links as one path, so the page stays fast
    var d = '';
    nodes.forEach(function (n, i) {
      neighbours[i].forEach(function (nb) {
        if (nb.j > i) d += 'M' + n.x + ' ' + n.y + 'L' + nodes[nb.j].x + ' ' + nodes[nb.j].y;
      });
    });
    gLinksAll.appendChild(el('path', { d: d, class: 'link-all' }));

    nodes.forEach(function (n, i) {
      var c = el('circle', { cx: n.x, cy: n.y, r: 6, class: 'net-node', tabindex: '-1' });
      var t = el('title', {});
      t.textContent = n.title;
      c.appendChild(t);
      c.addEventListener('click', function () { select(i, true); });
      gNodes.appendChild(c);
      circles.push(c);
    });
  }

  function paintAll() {
    circles.forEach(function (c, i) {
      c.setAttribute('fill', colour(score(nodes[i], measure)));
      c.setAttribute('r', 6);
      c.setAttribute('class', 'net-node');
    });
    gLinksAll.setAttribute('class', '');
    gLinksNear.innerHTML = '';
    gLinksRoute.innerHTML = '';
    gLabels.innerHTML = '';
  }

  function addLabel(i, size, bold) {
    var n = nodes[i];
    var t = el('text', {
      x: n.x, y: n.y - size * 1.1, 'font-size': size, 'text-anchor': 'middle',
      class: bold ? 'net-label net-label-main' : 'net-label'
    });
    t.textContent = shorten(n.title, bold ? 40 : 28);
    gLabels.appendChild(t);
  }

  // ---------- selecting a job ----------
  function select(i, zoom) {
    selected = i;
    var node = nodes[i];
    var near = neighbours[i].slice().sort(function (a, b) { return b.w - a.w; });
    var route = measure === 'cap' ? node.route_cap : node.route_use;
    var target = byCode[route[0]];
    var path = (target !== undefined && route[1] < 999) ? shortestPath(i, target) : [];

    // colour only the job, its neighbours and the route; grey out the rest
    var shown = {};
    shown[i] = true;
    near.forEach(function (nb) { shown[nb.j] = true; });
    path.forEach(function (p) { shown[p] = true; });

    circles.forEach(function (c, k) {
      if (shown[k]) {
        c.setAttribute('fill', colour(score(nodes[k], measure)));
        c.setAttribute('r', k === i ? 16 : 10);
        c.setAttribute('class', 'net-node' + (k === i ? ' is-selected' : ' is-near'));
      } else {
        c.setAttribute('fill', '#CDD1D8');
        c.setAttribute('r', 5);
        c.setAttribute('class', 'net-node is-dim');
      }
    });
    gNodes.appendChild(circles[i]);    // draw the selected job on top
    gLinksAll.setAttribute('class', 'is-dim');

    var d = '';
    near.forEach(function (nb) { d += 'M' + node.x + ' ' + node.y + 'L' + nodes[nb.j].x + ' ' + nodes[nb.j].y; });
    gLinksNear.innerHTML = '';
    gLinksNear.appendChild(el('path', { d: d, class: 'link-near' }));

    var r = '';
    for (var k = 0; k < path.length - 1; k++) {
      r += 'M' + nodes[path[k]].x + ' ' + nodes[path[k]].y + 'L' + nodes[path[k + 1]].x + ' ' + nodes[path[k + 1]].y;
    }
    gLinksRoute.innerHTML = '';
    if (r) gLinksRoute.appendChild(el('path', { d: r, class: 'link-route' }));

    // zoom in, then label the job and its neighbours
    var view = viewAround(Object.keys(shown).map(Number));
    if (zoom) animateView(view); else setView(view);
    var labelSize = view[2] * 0.022;
    gLabels.innerHTML = '';
    // label the five closest neighbours and the escape route; the rest show their name on hover
    var labelled = {};
    near.slice(0, 5).forEach(function (nb) { labelled[nb.j] = true; });
    path.forEach(function (p) { if (p !== i) labelled[p] = true; });
    Object.keys(labelled).forEach(function (k) { addLabel(Number(k), labelSize, false); });
    addLabel(i, labelSize * 1.25, true);

    resetBtn.hidden = false;
    renderPanel(i, near, route, target);

    try { history.replaceState(null, '', '?job=' + encodeURIComponent(node.code) + '#explore'); } catch (e) {}
  }

  function clearSelection() {
    selected = null;
    paintAll();
    animateView(FULL_VIEW);
    resetBtn.hidden = true;
    panel.innerHTML = defaultPanel;
    input.value = '';
    try { history.replaceState(null, '', location.pathname + '#explore'); } catch (e) {}
  }

  // ---------- the side panel ----------
  function scoreCard(node, m) {
    var v = score(node, m);
    var lv = level(v);
    var raw = m === 'cap'
      ? 'AI could do about ' + Math.round(node.cap_raw * 100) + '% of its tasks much faster.'
      : Math.round(node.use_raw * 100) + '% of its tasks show up in real Claude conversations.';
    return '<div class="score-card' + (m === measure ? ' is-active' : '') + '">' +
      '<p class="eyebrow">' + (m === 'cap' ? 'Capability' : 'Usage') + '</p>' +
      '<p class="score-big">' + ordinal(percentile(v)) + ' <small>percentile</small></p>' +
      '<div class="score-bar"><span style="width:' + Math.round(v * 100) + '%;background:' + colour(v) + '"></span></div>' +
      '<p class="score-level ' + lv.cls + '">' + lv.text + '</p>' +
      '<p class="score-raw">' + raw + '</p></div>';
  }

  function renderPanel(i, near, route, target) {
    var node = nodes[i];
    var mName = MEASURE_NAME[measure];
    var html = '<p class="eyebrow">' + escapeHtml(node.group || 'Occupation') + '</p>' +
      '<h3>' + escapeHtml(node.title) + '</h3>' +
      '<div class="score-cards">' + scoreCard(node, 'cap') + scoreCard(node, 'use') + '</div>';

    // key skills most linked to exposure
    var skillsList = measure === 'cap' ? node.skills_cap : node.skills_use;
    html += '<h4>Key skills most linked to ' + mName + ' exposure</h4><ol class="skill-list">';
    skillsList.forEach(function (s) {
      var width = Math.max(0, Math.round(s[2] * 100));
      html += '<li><span class="skill-name">' + escapeHtml(s[0]) + ' <small>' + escapeHtml(s[1]) + '</small></span>' +
        '<span class="skill-r">r = ' + s[2].toFixed(2) + '</span>' +
        '<span class="skill-bar"><span style="width:' + width + '%"></span></span></li>';
    });
    html += '</ol><p class="panel-note">r: how strongly the importance of the skill goes with ' + mName + ' exposure across all ' + nodes.length + ' jobs.</p>';

    // escape route
    html += '<h4>Nearest lower-' + mName + ' job</h4>';
    if (target === undefined || route[1] >= 999) {
      html += '<p>No job with low ' + mName + ' exposure can be reached in the network.</p>';
    } else if (route[1] === 1) {
      html += '<p class="route route-direct"><button type="button" class="link-button" data-go="' + target + '">' +
        escapeHtml(nodes[target].title) + '</button> is a direct skill neighbour with low ' + mName + ' exposure.</p>';
    } else {
      html += '<p class="route route-far"><strong>No direct escape route:</strong> none of its skill neighbours has low ' + mName +
        ' exposure. The nearest is <button type="button" class="link-button" data-go="' + target + '">' +
        escapeHtml(nodes[target].title) + '</button>, ' + route[1] + ' steps away (green path).</p>';
    }

    // neighbours
    html += '<h4>Skill neighbours (' + near.length + ')</h4><p class="panel-note">Closest skills first.</p><ul class="near-list">';
    near.forEach(function (nb, k) {
      var v = score(nodes[nb.j], measure);
      html += '<li' + (k >= 10 ? ' class="extra" hidden' : '') + '><button type="button" data-go="' + nb.j + '"><span class="dot" style="background:' + colour(v) + '"></span>' +
        '<span class="near-title">' + escapeHtml(nodes[nb.j].title) + '</span>' +
        '<span class="near-score">' + ordinal(percentile(v)) + '</span></button></li>';
    });
    html += '</ul>';
    if (near.length > 10) html += '<button type="button" class="link-button show-all">Show all ' + near.length + ' neighbours</button>';

    panel.innerHTML = html;
    var showAll = panel.querySelector('.show-all');
    if (showAll) {
      showAll.addEventListener('click', function () {
        panel.querySelectorAll('.near-list .extra').forEach(function (li) { li.hidden = false; });
        showAll.remove();
      });
    }
    panel.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        var j = Number(b.getAttribute('data-go'));
        input.value = nodes[j].title;
        select(j, true);
      });
    });
  }

  // ---------- search ----------
  function search(q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var found = [];
    nodes.forEach(function (n, i) {
      var t = n.title.toLowerCase();
      if (words.every(function (w) { return t.indexOf(w) !== -1; })) {
        found.push({ i: i, starts: t.indexOf(words[0]) === 0 ? 0 : 1 });
      }
    });
    found.sort(function (a, b) {
      return a.starts - b.starts || nodes[a.i].title.localeCompare(nodes[b.i].title);
    });
    return found.slice(0, 8).map(function (f) { return f.i; });
  }

  function showResults() {
    shownResults = search(input.value);
    activeOption = shownResults.length ? 0 : -1;
    if (!input.value.trim()) { closeResults(); return; }
    var html = '';
    if (!shownResults.length) {
      html = '<li class="no-result">No occupation matches. Try a shorter or different word.</li>';
    }
    shownResults.forEach(function (i, k) {
      html += '<li role="option" id="opt-' + k + '" data-i="' + i + '"' + (k === activeOption ? ' aria-selected="true"' : '') + '>' +
        '<span class="dot" style="background:' + colour(score(nodes[i], measure)) + '"></span>' + escapeHtml(nodes[i].title) + '</li>';
    });
    results.innerHTML = html;
    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    if (activeOption >= 0) input.setAttribute('aria-activedescendant', 'opt-' + activeOption);
    results.querySelectorAll('li[data-i]').forEach(function (li) {
      li.addEventListener('mousedown', function (e) {
        e.preventDefault();
        choose(Number(li.getAttribute('data-i')));
      });
    });
  }

  function closeResults() {
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }

  function moveActive(step) {
    if (!shownResults.length) return;
    activeOption = (activeOption + step + shownResults.length) % shownResults.length;
    results.querySelectorAll('li[data-i]').forEach(function (li, k) {
      if (k === activeOption) li.setAttribute('aria-selected', 'true'); else li.removeAttribute('aria-selected');
    });
    input.setAttribute('aria-activedescendant', 'opt-' + activeOption);
  }

  function choose(i) {
    input.value = nodes[i].title;
    closeResults();
    select(i, true);
  }

  input.addEventListener('input', showResults);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeOption >= 0 && shownResults[activeOption] !== undefined) choose(shownResults[activeOption]);
    } else if (e.key === 'Escape') { closeResults(); }
  });
  input.addEventListener('blur', function () { setTimeout(closeResults, 100); });
  input.addEventListener('focus', function () { if (input.value.trim() && selected === null) showResults(); });

  // ---------- measure buttons ----------
  measureButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      measure = b.getAttribute('data-measure');
      measureButtons.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      if (selected === null) paintAll(); else select(selected, false);
    });
  });

  resetBtn.addEventListener('click', clearSelection);

  // ---------- citation button ----------
  var copyBtn = document.getElementById('copy-citation');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = document.getElementById('citation-text').textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = 'Copied';
          setTimeout(function () { copyBtn.textContent = 'Copy citation'; }, 1500);
        });
      }
    });
  }

  // ---------- load the data ----------
  fetch('network.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      nodes = data.nodes;
      nodes.forEach(function (n, i) { byCode[n.code] = i; neighbours.push([]); });
      data.links.forEach(function (l) {
        neighbours[l[0]].push({ j: l[1], w: l[2] });
        neighbours[l[1]].push({ j: l[0], w: l[2] });
      });
      drawNetwork();
      paintAll();
      statusEl.hidden = true;
      input.placeholder = 'Search ' + nodes.length + ' occupations, e.g. accountant';
      document.getElementById('job-count').textContent = nodes.length;

      // example buttons
      var any = false;
      EXAMPLE_CODES.forEach(function (code) {
        if (byCode[code] === undefined) return;
        any = true;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = nodes[byCode[code]].title;
        b.addEventListener('click', function () { choose(byCode[code]); });
        examplesEl.appendChild(b);
      });
      examplesEl.hidden = !any;

      // open a job from a shared link, e.g. ?job=43-4051.00
      var code = new URLSearchParams(location.search).get('job');
      if (code && byCode[code] !== undefined) {
        input.value = nodes[byCode[code]].title;
        select(byCode[code], false);
      }
    })
    .catch(function () {
      statusEl.textContent = 'The interactive network could not be loaded. Please try again later.';
    });
})();
