/* Research figures for case pages. Each figure is an inline SVG drawn into a .c-slot that carries data-fig="name".
   Use in home/cases.js with fig('name'). Figures marked "illustrative" or "planned" must be replaced or relabelled
   once real recordings and study results exist. */
(function () {
  var INK = '#111111', MID = 'rgba(17,17,17,.58)', SOFT = 'rgba(17,17,17,.34)', LINE = 'rgba(17,17,17,.2)', BAND = 'rgba(17,17,17,.07)', PAPER = '#FFFFFF', GREEN = '#2E7D5B';
  var FONT = "'Source Sans 3','Inclusive Sans',sans-serif";

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 14) + '" fill="' + (o.c || INK) + '" text-anchor="' + (o.a || 'start') + '" font-weight="' + (o.w || 400) + '"' + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + '>' + esc(s) + '</text>'; }
  function cap(x, y, s, a) { return t(x, y, s.toUpperCase(), { s: 11, c: MID, ls: '.12em', a: a }); }
  function box(x, y, w, h, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r == null ? 4 : o.r) + '" fill="' + (o.f || PAPER) + '" stroke="' + (o.st || LINE) + '" stroke-width="' + (o.sw || 1) + '"' + (o.d ? ' stroke-dasharray="5 5"' : '') + '/>'; }
  function ln(x1, y1, x2, y2, o) { o = o || {}; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (o.c || LINE) + '" stroke-width="' + (o.w || 1) + '"' + (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + (o.m ? ' marker-end="url(#ah)"' : '') + '/>'; }
  function svg(w, h, body, label) {
    return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" font-family="' + FONT + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="' + MID + '"/></marker></defs>' + body + '</svg>';
  }
  function lines(x, y, w, n, gap) { var s = ''; for (var i = 0; i < n; i++) s += '<rect x="' + x + '" y="' + (y + i * gap) + '" width="' + (i === n - 1 ? w * .6 : w) + '" height="5" rx="2.5" fill="' + SOFT + '"/>'; return s; }

  /* ---------- 1. Signal: the index against a personal baseline, and what the screen says ---------- */
  function signal() {
    var x0 = 70, x1 = 760, top = 150, bot = 230, pts = [], seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - .5; }
    for (var x = x0; x <= x1; x += 6) {
      var base = 190, drift = x < 470 ? 0 : Math.min(1, (x - 470) / 110) * 92;
      pts.push(x + ',' + (base + drift + rnd() * 34 + Math.sin(x / 23) * 9).toFixed(1));
    }
    var b = '';
    b += t(x0, 44, 'ENGAGEMENT INDEX', { s: 11, c: MID, ls: '.12em' }) + t(x0 + 150, 44, 'β / (α + θ)', { s: 13, c: MID });
    b += t(x0, 66, 'Read live from the headset and compared with this person, not with an average.', { s: 13, c: MID });
    b += '<rect x="' + x0 + '" y="' + top + '" width="' + (x1 - x0) + '" height="' + (bot - top) + '" fill="' + BAND + '"/>';
    b += t(x0 + 10, top + 18, 'Personal baseline, set in the first 60 seconds', { s: 12, c: MID });
    b += ln(x0, 340, x1, 340) + ln(x0, 100, x0, 340);
    b += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
    b += ln(205, 100, 205, 340, { d: '2 5' }) + t(205, 362, 'baseline set', { s: 12, c: MID, a: 'middle' });
    b += ln(520, 100, 520, 340, { d: '2 5' }) + t(514, 362, 'index leaves the band', { s: 12, c: MID, a: 'end' });
    b += ln(640, 100, 640, 386, { c: INK, d: '2 5' }) + t(634, 382, 'truck request arrives', { s: 12, c: INK, a: 'start' });
    b += t(x1, 362, 'time', { s: 12, c: MID, a: 'end' });
    // playhead
    b += '<g><line x1="0" y1="100" x2="0" y2="340" stroke="' + INK + '" stroke-width="1"/><circle cx="0" cy="100" r="3" fill="' + INK + '"/>' +
      '<animateTransform attributeName="transform" type="translate" values="' + x0 + ' 0;' + x1 + ' 0" dur="14s" repeatCount="indefinite"/></g>';
    // right: what the screen says
    var rx = 820, rw = 330;
    b += cap(rx, 44, 'What the screen says');
    b += '<g>' + box(rx, 70, rw, 132) + t(rx + 18, 96, 'Near baseline', { s: 13, w: 600 }) + t(rx + rw - 18, 96, 'default', { s: 12, c: MID, a: 'end' }) + lines(rx + 18, 114, rw - 36, 5, 15) +
      '<animate attributeName="opacity" values="1;1;.28;.28" keyTimes="0;.64;.66;1" dur="14s" repeatCount="indefinite"/></g>';
    b += '<g opacity=".28">' + box(rx, 222, rw, 118) + t(rx + 18, 248, 'Below baseline', { s: 13, w: 600 }) + t(rx + rw - 18, 248, 'fewer words', { s: 12, c: MID, a: 'end' }) + lines(rx + 18, 266, rw - 130, 2, 15) +
      '<circle cx="' + (rx + rw - 54) + '" cy="296" r="14" fill="none" stroke="' + INK + '" stroke-width="1.2"><animate attributeName="r" values="10;22;10" dur="10s" repeatCount="indefinite"/></circle>' +
      t(rx + 18, 322, 'Breathing cue, 6 per minute', { s: 12, c: MID }) +
      '<animate attributeName="opacity" values=".28;.28;1;1" keyTimes="0;.64;.66;1" dur="14s" repeatCount="indefinite"/></g>';
    b += t(x0, 418, 'Illustrative trace, not a recording. To be replaced with a recorded session.', { s: 12, c: MID });
    return svg(1200, 438, b, 'Engagement index over time against a personal baseline. When the index leaves the baseline band, the same truck request is shown with fewer words and a breathing cue.');
  }

  /* ---------- 2. One request: four tracks ---------- */
  function request() {
    var L = 250, S = 23, b = '';
    function X(s) { return L + s * S; }
    function seg(y, a, z, label, o) { o = o || {}; return box(X(a), y, (z - a) * S - 4, 34, { f: o.f || PAPER, st: o.st || LINE, d: o.d, r: 8 }) + t(X(a) + 12, y + 22, label, { s: 12.5, c: o.c || INK, w: o.w || 400 }); }
    var STY = { f: '#E8FFF2', st: '#93FFD2', c: '#0C6E65' }, HES = { f: '#F1EDFF', st: '#AD9CFF', c: '#4B2FC4' }, PRL = { f: '#F3F4F7', st: '#E3E5EC' };
    function rowl(y, a, bq) { return t(40, y + 16, a, { s: 14, w: 600 }) + t(40, y + 33, bq, { s: 12, c: MID }); }
    b += cap(40, 40, 'One request, from the truck asking to the answer being sent');
    b += ln(X(6), 92, X(32), 92, { c: INK }) + ln(X(6), 86, X(6), 98, { c: INK }) + ln(X(32), 86, X(32), 98, { c: INK });
    b += t(X(19), 82, 'Room: the truck holds safely while the person looks', { s: 13, a: 'middle' });
    b += rowl(118, 'Truck', 'its agent decides when to ask') + seg(118, 0, 6, 'Steady', STY) + seg(118, 6, 32, 'No past case matches: Hesitant, holds and asks one question.', HES) + seg(118, 32, 35, 'Checks', PRL) + seg(118, 35, 40, 'Steady', STY);
    b += rowl(182, 'Screen', 'what the operator sees') + seg(182, 6, 12, 'Edge shifts', HES) + seg(182, 12, 16, 'Ready?', PRL) + seg(182, 16, 26, 'Marks on the road', PRL) + seg(182, 26, 32, 'Options', PRL);
    b += rowl(246, 'Operator', 'decides') + '<circle cx="' + X(15) + '" cy="263" r="6" fill="' + INK + '"/>' + t(X(15), 292, 'OK: I\'m ready', { s: 12, c: MID, a: 'middle' }) +
      '<circle cx="' + X(28.5) + '" cy="263" r="6" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' + t(X(27.6), 292, 'select', { s: 12, c: MID, a: 'end' }) +
      box(X(30), 246, 2 * S, 34, { f: '#C8FF72', st: '#3E7C3A', r: 8 }) + t(X(31), 298, 'hold 2 s', { s: 12, c: '#3E7C3A', a: 'middle', w: 600 });
    b += rowl(320, 'Sent', 'to the truck') + ln(X(0), 337, X(32), 337, { d: '3 5', c: SOFT }) + t(X(16), 329, 'Nothing sent yet', { s: 12, c: MID, a: 'middle' }) +
      '<circle cx="' + X(32) + '" cy="337" r="6" fill="#C8FF72" stroke="#3E7C3A" stroke-width="1.5"/>' + t(X(32) + 14, 342, 'Guidance sent', { s: 13, c: '#3E7C3A', w: 600 });
    b += ln(X(32), 100, X(32), 360, { d: '2 5' });
    b += t(40, 402, 'Letting go before two seconds cancels. Selecting an option sends nothing.', { s: 12, c: MID });
    return svg(1200, 422, b, 'Timeline of one request in four tracks: truck, screen, hand, and what is sent. Nothing is sent until the person holds OK for two seconds.');
  }

  /* ---------- 3. System ---------- */
  function system() {
    var b = '', y = 96, h = 62;
    function node(x, w, a, s, dashed) { return box(x, y, w, h, { d: dashed }) + t(x + w / 2, y + 27, a, { s: 14, w: 600, a: 'middle' }) + t(x + w / 2, y + 46, s, { s: 12, c: MID, a: 'middle' }); }
    b += cap(40, 44, 'Sense, analyse, adapt: one loop, in real time');
    var xs = [[40, 170, 'Muse 2', 'EEG headset'], [250, 170, 'Mind Monitor', 'phone app'], [460, 130, 'OSC', 'network stream'], [630, 250, 'Python loop', 'baseline, index, state model'], [920, 240, 'Browser console', 'screen adapts while in use']];
    xs.forEach(function (n, i) { b += node(n[0], n[1], n[2], n[3]); if (i) b += ln(xs[i - 1][0] + xs[i - 1][1] + 6, y + h / 2, n[0] - 6, y + h / 2, { c: MID, m: 1 }); });
    y = 250;
    b += node(40, 170, 'ESP32', 'microcontroller', true) + ln(216, y + h / 2, 244, y + h / 2, { c: MID, m: 1 }) + node(250, 250, 'Light ring, 14 inputs', 'in the silicone wheel', true);
    b += node(630, 250, 'Force feedback base', 'rim stiffens when the truck refuses', true);
    b += '<path d="M500 ' + (y + h / 2) + ' H580 V205 H700 V164" fill="none" stroke="' + MID + '" stroke-width="1" stroke-dasharray="5 5" marker-end="url(#ah)"/>';
    b += '<path d="M810 164 V244" fill="none" stroke="' + MID + '" stroke-width="1" stroke-dasharray="5 5" marker-end="url(#ah)"/>';
    b += box(40, 356, 26, 14) + t(76, 368, 'running now', { s: 12, c: MID }) + box(190, 356, 26, 14, { d: 1 }) + t(226, 368, 'in progress', { s: 12, c: MID });
    return svg(1200, 392, b, 'System diagram. Muse 2 headset to Mind Monitor to OSC to a Python loop to the browser console, running now. ESP32 light ring and inputs and the force feedback base are in progress.');
  }

  /* ---------- 4. Study design ---------- */
  function study() {
    var b = '', cw = 340, gx = 40, y = 84;
    b += cap(40, 44, 'Planned study: how much information leaves room to decide?');
    [['Reduced', 'the ask and one piece of evidence', 2], ['Default', 'what the console shows today', 5], ['Full', 'everything the truck knows', 9]].forEach(function (c, i) {
      var x = gx + i * (cw + 50);
      b += box(x, y, cw, 176) + t(x + 20, y + 30, c[0], { s: 16, w: 600 }) + t(x + 20, y + 50, c[1], { s: 12.5, c: MID }) + lines(x + 20, y + 70, cw - 40, c[2], 11);
    });
    b += t(40, 296, '6 to 8 participants. The same road event. Each person sees all three amounts, in a different order.', { s: 14 });
    b += cap(40, 336, 'Measured after each');
    var mx = 40;
    ['"I had room to decide"', '"Whose decision was this?"', 'Time to decide', 'NASA-TLX workload', 'Engagement index'].forEach(function (m) {
      var w = m.length * 7.4 + 30; b += box(mx, 350, w, 32, { r: 16 }) + t(mx + w / 2, 371, m, { s: 12.5, a: 'middle' }); mx += w + 10;
    });
    b += t(1160, 44, 'Not yet run', { s: 12, c: MID, a: 'end' });
    return svg(1200, 404, b, 'Planned study design: three amounts of on-screen information, reduced, default and full, shown to 6 to 8 participants in different orders, with five measures after each.');
  }

  /* ---------- 5. Three actors ---------- */
  function actors() {
    var b = '', cw = 350;
    [['The truck', 'feels', 'Light at the screen edge and on the wheel ring', 'ring'], ['The co-pilot', 'speaks', 'A neutral pearl tag beside an option', 'tag'], ['The person', 'decides', 'Green, only while a human decision is in effect', 'green']].forEach(function (c, i) {
      var x = 40 + i * (cw + 35), cx = x + 46;
      b += box(x, 40, cw, 150);
      if (c[3] === 'ring') b += '<circle cx="' + cx + '" cy="92" r="20" fill="none" stroke="' + INK + '" stroke-width="5" opacity=".35"><animate attributeName="opacity" values=".2;.7;.2" dur="4s" repeatCount="indefinite"/></circle>';
      if (c[3] === 'tag') b += '<rect x="' + (cx - 22) + '" y="81" width="44" height="22" rx="11" fill="#FFFFFF" stroke="' + LINE + '"/>';
      if (c[3] === 'green') b += '<rect x="' + (cx - 22) + '" y="89" width="44" height="6" rx="3" fill="' + GREEN + '"/>';
      b += t(x + 92, 86, c[0], { s: 13, c: MID }) + t(x + 92, 112, c[1], { s: 22, w: 600 }) + t(x + 26, 160, c[2], { s: 13, c: MID });
    });
    return svg(1200, 220, b, 'Three actors, each with one surface. The truck feels, shown as light. The co-pilot speaks, shown as a neutral tag. The person decides, shown in green.');
  }

  /* ---------- 6. Six stages ---------- */
  function stages() {
    var b = '', n = [['Audit', 'a dispatch screen'], ['Honest uncertainty', 'Fact, Inference, Forecast, Unknown'], ['A truck with moods', 'state becomes light'], ['One road event', '12 steps, 29 frames'], ['A wheel', 'gestures become touch'], ['Research lenses', 'why each part exists']];
    b += ln(80, 70, 1120, 70, { c: SOFT });
    n.forEach(function (s, i) {
      var x = 80 + i * 208;
      b += '<circle cx="' + x + '" cy="70" r="' + (i === 5 ? 7 : 5) + '" fill="' + INK + '"/>' + t(x, 42, '0' + (i + 1), { s: 11, c: MID, a: 'middle', ls: '.12em' }) + t(x, 104, s[0], { s: 14, w: 600, a: 'middle' }) + t(x, 124, s[1], { s: 11.5, c: MID, a: 'middle' });
    });
    return svg(1200, 150, b, 'Six stages of the project: audit, honest uncertainty, a truck with moods, one road event, a wheel, research lenses.');
  }

  /* ---------- 7. Moods as edge auras (spec: Edge Aura, Return Signal, Nov 24 2026) ----------
     Three tiles; a click lights the edge of the screen with that mood's aura: 12 overlapping radial glows,
     strongest along the bottom, each breathing on its own (auraTick from player.html). */
  var MOODS = {
    steady:   { name: 'Steady',    kind: 'aura', period: 8,   c: ['#118F84', '#93FFD2', '#E8FFF2'] },
    hesitant: { name: 'Hesitant',  kind: 'aura', period: 4,   c: ['#855FFF', '#AD9CFF', '#FFF7ED'] },
    anxious:  { name: 'Anxious',   kind: 'aura', period: 1.8, c: ['#E90075', '#FF5EA8', '#FFD9E8'] },
    nosignal: { name: 'No signal', kind: 'hairline' },                                               /* no glow: a graphite hairline and the last update time */
    holding:  { name: 'Holding',   kind: 'aura', period: 0,   c: ['#CC4E00', '#FFBE74', '#FFF3E2'] }, /* status, no motion */
    person:   { name: 'Person',    kind: 'frame' }                                                    /* the Control frame: a crisp chartreuse inner line */
  };
  var ORDER = ['steady', 'hesitant', 'anxious'];
  function auras() {
    var t = '';
    ORDER.forEach(function (k, i) {
      var c = MOODS[k].c;
      t += '<button type="button" class="au-tile" data-mood="' + k + '" aria-pressed="false" style="--d:' + c[0] + ';--m:' + c[1] + ';--l:' + c[2] + '">' +
        '<svg class="au-ring" aria-hidden="true"><defs><linearGradient id="au-g-' + k + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[0] + '"/></linearGradient></defs>' +
        '<rect x="1" y="1" rx="13" ry="13" style="width:calc(100% - 2px);height:calc(100% - 2px)" fill="none" stroke="url(#au-g-' + k + ')" stroke-width="1.6" stroke-dasharray="1.6 3.2" stroke-linecap="round"/></svg>' +
        '<img class="au-orb" src="home/assets/orbs/' + k + '.png" alt="" draggable="false">' +
        '<span class="au-name">' + MOODS[k].name + '</span></button>';
    });
    return '<div class="au-bar"><button type="button" class="au-preview" aria-pressed="false">' +
      '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 5C6.5 5 2.7 9.2 1.5 12c1.2 2.8 5 7 10.5 7s9.3-4.2 10.5-7C21.3 9.2 17.5 5 12 5zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>' +
      '<span>Preview on screen</span></button></div>' +
      '<div class="auras">' + t + '</div>';
  }
  var AURA_CSS = '.auras{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}' +
    '.au-tile{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:block;aspect-ratio:362/288;border-radius:14px;' +
      'background:radial-gradient(75% 70% at 50% 40%,color-mix(in srgb,var(--m) 34%,#fff) 0%,color-mix(in srgb,var(--m) 14%,#fff) 55%,color-mix(in srgb,var(--m) 7%,#fff) 100%)}' +
    '.au-ring{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s ease;pointer-events:none}' +
    '.au-tile[aria-pressed="true"] .au-ring{opacity:1}' +
    '.au-tile:focus-visible{outline:1px dotted #111;outline-offset:3px}' +
    '.au-orb{position:absolute;left:50%;top:15.6%;width:41.7%;aspect-ratio:1;transform:translateX(-50%);user-select:none;pointer-events:none}' +
    '.au-name{position:absolute;left:5.2%;bottom:13%;font:400 15px/1.2 "Source Sans 3","Inclusive Sans",sans-serif;color:#111}' +
    '.au-bar{display:flex;width:100%;margin:-12px 0 24px;padding-left:308px;box-sizing:border-box}' +
    '.au-preview{all:unset;transition:background .4s ease,color .4s ease,box-shadow .4s ease;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:10px;height:32px;padding:0 14px;gap:8px;border-radius:999px;background:#222326;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);font:400 13px/1 "Source Sans 3","Inclusive Sans",sans-serif}' +
    '.au-preview:focus-visible{outline:1px dotted #111;outline-offset:4px}' +
    '#au-edge{position:fixed;inset:-60px;pointer-events:none;z-index:2147483000;overflow:hidden;filter:blur(10px);opacity:0;transition:opacity .45s ease-in-out}' +
    '#au-edge.on{opacity:1}' +
    /* on a light page the dark stop reads as a grey smudge, so the outer ring uses the mid colour instead */
    '#au-edge b{position:absolute;left:0;top:0;border-radius:50%;will-change:transform,opacity;' +
      'background:radial-gradient(closest-side,color-mix(in srgb,var(--au-l) 95%,transparent) 0%,color-mix(in srgb,var(--au-m) 80%,transparent) 22%,color-mix(in srgb,var(--au-m) 32%,transparent) 55%,transparent 100%)}' +
    '#au-line{position:fixed;inset:0;pointer-events:none;z-index:2147483001;opacity:0;transition:opacity .6s ease}' +
    '#au-line.on{opacity:1}' +
    '#au-line.hair{box-shadow:inset 0 0 0 1px #8A8892}' +
    '#au-line.frame{box-shadow:inset 0 0 0 3px #C8FF72,inset 0 0 0 4px #3E7C3A}' +
    '#au-line span{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);padding:6px 12px;border-radius:999px;background:#fff;box-shadow:0 0 0 1px #DAD9DD;font:400 12px/1 "Source Sans 3",sans-serif;color:#555;display:none}' +
    '#au-line.hair span{display:block}' +
    '@media (max-width:760px){.auras{grid-template-columns:1fr;gap:12px}.au-bar{padding-left:0;margin-top:0}}';
  /* where each glow sits: centre x, y in % of the screen; w in % of its width, h in % of its height; k = strength; d = which way it drifts */
  var GLOWS = [
    { x: 12, y: 100, w: 30, h: 22, k: 1, d: 'x' }, { x: 36, y: 100, w: 30, h: 22, k: 1, d: 'x' }, { x: 56, y: 100, w: 30, h: 22, k: 1, d: 'x' },
    { x: 77, y: 100, w: 30, h: 22, k: 1, d: 'x' }, { x: 92, y: 100, w: 30, h: 22, k: 1, d: 'x' },
    { x: 0, y: 80, w: 16, h: 34, k: 1, d: 'y' }, { x: 100, y: 80, w: 16, h: 34, k: 1, d: 'y' },
    { x: 0, y: 48, w: 12, h: 30, k: .8, d: 'y' }, { x: 100, y: 48, w: 12, h: 30, k: .8, d: 'y' },
    { x: 20, y: 0, w: 28, h: 10, k: .58, d: 'x' }, { x: 50, y: 0, w: 28, h: 10, k: .55, d: 'x' }, { x: 80, y: 0, w: 28, h: 10, k: .6, d: 'x' }
  ];
  var seed = 11; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  GLOWS.forEach(function (g) { g.p = [rnd() * 6.283, rnd() * 6.283, rnd() * 6.283]; g.f = [.85 + rnd() * .3, .85 + rnd() * .3, .85 + rnd() * .3]; });
  var current = '', period = 8, still = false, raf = 0, last = 0, t0 = 0, els = [], phase = 0, rate = 1 / 8, prevT = 0;
  var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function edge() {
    var e = document.getElementById('au-edge');
    if (!e) {
      e = document.createElement('div'); e.id = 'au-edge'; e.setAttribute('aria-hidden', 'true');
      e.innerHTML = GLOWS.map(function () { return '<b></b>'; }).join('');
      document.body.appendChild(e);
      els = Array.prototype.slice.call(e.children);
      var l = document.createElement('div'); l.id = 'au-line'; l.setAttribute('aria-hidden', 'true'); l.innerHTML = '<span>Last update 4 s ago</span>';
      document.body.appendChild(l);
    }
    return e;
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (now - last < 33) return;                       /* about 30 redraws a second, like the console */
    last = now;
    var e = edge(), W = e.clientWidth, H = e.clientHeight, S = Math.min(W, H);
    var dt = Math.min(.1, (now - (prevT || now)) / 1000); prevT = now;
    rate += ((still ? 0 : 1 / period) - rate) * Math.min(1, dt * 2);   /* ease into the new speed */
    stepColour(dt);
    phase += dt * 2 * Math.PI * rate; var t = phase;
    GLOWS.forEach(function (g, i) {
      var n1 = .6 * Math.sin(t * g.f[0] + g.p[0]) + .4 * Math.sin(t * g.f[1] * 1.7 + g.p[1]);
      var n2 = Math.sin(t * g.f[2] * .8 + g.p[2]);
      var w = g.w / 100 * W, h = g.h / 100 * H;
      var sx = 1 + .22 * n2, sy = reduce ? 1 : 1 + .38 * n1;
      var drift = reduce ? 0 : (g.d === 'x' ? 3.5 * Math.sin(t * g.f[1] * .5 + g.p[2]) / 100 * W : 4 * Math.sin(t * g.f[0] * .6 + g.p[1]) / 100 * H);
      var x = g.x / 100 * W + (g.d === 'x' ? drift : 0), y = g.y / 100 * H + (g.d === 'y' ? drift : 0);
      var el = els[i];
      el.style.width = w + 'px'; el.style.height = h + 'px';
      el.style.transform = 'translate(' + (x - w / 2) + 'px,' + (y - h / 2) + 'px) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
      el.style.opacity = reduce ? g.k : (g.k * (.58 + .42 * (n1 + 1) / 2)).toFixed(3);
    });
  }
  /* OKLCH helpers: mood changes glide along the spectrum by the short way round the hue wheel
     (Steady teal → blue → Hesitant violet → magenta → Anxious pink), so no red and no grey appear on the way */
  function hex2rgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  function lin(c) { return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }
  function delin(c) { c = Math.max(0, Math.min(1, c)); return c <= .0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - .055; }
  function toLch(h) {
    var c = hex2rgb(h).map(lin), r = c[0], g = c[1], b = c[2];
    var l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s2 = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    var L = .2104542553 * l + .793617785 * m - .0040720468 * s2, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s2, B = .0259040371 * l + .7827717662 * m - .808675766 * s2;
    return [L, Math.sqrt(A * A + B * B), Math.atan2(B, A)];
  }
  function toRgb(x) {
    var A = x[1] * Math.cos(x[2]), B = x[1] * Math.sin(x[2]), L = x[0];
    var l = Math.pow(L + .3963377774 * A + .2158037573 * B, 3), m = Math.pow(L - .1055613458 * A - .0638541728 * B, 3), s2 = Math.pow(L - .0894841775 * A - 1.291485548 * B, 3);
    var r = 4.0767416621 * l - 3.3077115913 * m + .2309699292 * s2, g = -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s2, b = -.0041960863 * l - .7034186147 * m + 1.707614701 * s2;
    return 'rgb(' + [r, g, b].map(function (v) { return Math.round(delin(v) * 255); }).join(',') + ')';
  }
  function mixLch(a, b, t) { var dh = b[2] - a[2]; if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + dh * t]; }
  var colNow = null, colFrom = null, colTo = null, colT = 1, COL_MS = 1400;
  function lchPair(c) { return [toLch(c[1]), toLch(c[2])]; }
  function paint(c) { colTo = lchPair(c); if (!colNow) { colNow = colTo; colT = 1; } else { colFrom = colNow; colT = 0; } }
  function stepColour(dt) {
    if (!colTo) return;
    if (colT < 1) {
      colT = Math.min(1, colT + dt * 1000 / COL_MS);
      var e = colT < .5 ? 2 * colT * colT : 1 - Math.pow(-2 * colT + 2, 2) / 2;
      colNow = [mixLch(colFrom[0], colTo[0], e), mixLch(colFrom[1], colTo[1], e)];
    }
    var el = edge(); el.style.setProperty('--au-m', toRgb(colNow[0])); el.style.setProperty('--au-l', toRgb(colNow[1]));
  }
  var offT = 0;
  function setMood(k) {
    current = k;
    var e = edge();
    clearTimeout(offT);
    var m = k ? MOODS[k] : null;
    if (m) {
      period = m.period || 8; still = !m.period;
      paint(m.c);
      if (!raf) { prevT = 0; raf = requestAnimationFrame(tick); }
      e.classList.add('on');
    } else {
      e.classList.remove('on');
      offT = setTimeout(function () { if (!current) { cancelAnimationFrame(raf); raf = 0; colNow = null; } }, 1100);
    }
    var tiles = document.querySelectorAll('.au-tile');
    for (var i = 0; i < tiles.length; i++) tiles[i].setAttribute('aria-pressed', k && tiles[i].getAttribute('data-mood') === k ? 'true' : 'false');
    var b = document.querySelector('.au-preview');
    if (b) b.querySelector('span').textContent = k ? 'Stop preview' : 'Preview on screen';
  }
  /* Preview autoplays Steady → Hesitant → Anxious, 6 s each; clicking a card jumps there (and starts the preview if it is off) */
  var playT = 0, DWELL = 6000;
  function play(k) {
    clearTimeout(playT);
    setMood(k);
    playT = setTimeout(function () { if (current) play(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]); }, DWELL);
  }
  function stop() { clearTimeout(playT); setMood(''); }
  function bindAuras(root) {
    if (!document.getElementById('au-css')) { var st = document.createElement('style'); st.id = 'au-css'; st.textContent = AURA_CSS; document.head.appendChild(st); }
    var tiles = root.querySelectorAll('.au-tile'), btn = root.querySelector('.au-preview');
    for (var i = 0; i < tiles.length; i++) tiles[i].addEventListener('click', function () { play(this.getAttribute('data-mood')); });
    btn.addEventListener('click', function () { if (current) stop(); else play('steady'); });
  }
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && current) stop(); });

  /* ---------- Live console prototype (Organize -> Decide), framed from home/console ---------- */
  function console_() {
    return '<div class="cn-frame"><iframe src="home/console/index.html?v=b" loading="lazy" allow="autoplay; fullscreen" title="Return Signal console prototype: a truck stops at roadworks, the operator reviews and holds an option for two seconds to send it"></iframe></div>';
  }


  /* ---------- Research figures, in the editorial card style (light cards, big numbers, grey body, one accent).
     Accent is the Hesitant violet: the colour of the moment a truck asks. ---------- */
  var RCSS = '.rf{font-family:' + FONT + ';color:#111;width:100%}' +
    '.rf-grid{display:grid;gap:var(--g,32px)}.rf-3{grid-template-columns:repeat(3,minmax(0,1fr))}.rf-2{grid-template-columns:repeat(2,minmax(0,1fr))}.rf-4{grid-template-columns:repeat(4,minmax(0,1fr))}' +
    '.rf-card{background:#F9F9F8;padding:clamp(24px,3vw,44px);display:flex;flex-direction:column;gap:14px;min-width:0}' +
    '.rf-big{font:300 clamp(44px,5vw,72px)/1 ' + FONT + ';letter-spacing:-.02em;color:#111}' +
    '.rf-p{margin:0;font:400 clamp(15px,1.25vw,18px)/1.5 ' + FONT + ';color:#6B6B6B}' +
    '.rf-k{font:400 13px/1.3 ' + FONT + ';color:#8A8A8A}' +
    '.rf-t{font:500 clamp(17px,1.5vw,21px)/1.25 ' + FONT + ';color:#111;margin:0}' +
    '.rf-to{font:500 15px/1.45 ' + FONT + ';color:#5B3FD6;margin:0}' +
    '.rf-viz{margin-top:auto;padding-top:18px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}' +
    '.rf-dot{width:12px;height:12px;border-radius:50%;background:#E6E6E3}.rf-dot.on{background:#855FFF}' +
    '.rf-ring{width:40px;height:40px;border-radius:50%;border:1.5px solid #DDD}.rf-ring.on{background:#855FFF;border-color:#855FFF}' +
    '.rf-bar{height:10px;border-radius:5px;background:#E6E6E3;position:relative;width:100%;overflow:hidden}.rf-bar i{position:absolute;inset:0 auto 0 0;background:#855FFF;border-radius:5px}' +
    '.rf-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--g,32px);padding:22px 0;border-top:1px solid rgba(17,17,17,.1)}.rf-row:last-child{border-bottom:1px solid rgba(17,17,17,.1)}' +
    '.rf-pill{align-self:flex-start;font:500 13px/1 ' + FONT + ';padding:7px 12px;border-radius:999px;background:#ECECE9;color:#555}.rf-pill.on{background:#C8FF72;color:#2F5E2B}' +
    '.rf-mini{height:92px;display:flex;align-items:center}.rf-mini svg{height:92px;width:auto;max-width:100%}' +
    '@media (max-width:900px){.rf-3,.rf-4{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:760px){.rf-row{grid-template-columns:1fr;gap:8px}.rf-grid.rf-2,.rf-grid.rf-3,.rf-grid.rf-4{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:80%;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-right:calc(-1 * var(--padx,20px));padding-right:var(--padx,20px);overscroll-behavior-x:contain}.rf-grid.rf-2::-webkit-scrollbar,.rf-grid.rf-3::-webkit-scrollbar,.rf-grid.rf-4::-webkit-scrollbar{display:none}.rf-grid>*{scroll-snap-align:start}.sil-row{grid-template-columns:1fr !important;gap:10px !important}.sil-row .rf-p{font-size:14px}.rf-grid.rf-stack{grid-auto-flow:row;grid-template-columns:1fr;overflow:visible;margin-right:0;padding-right:0}.rf-grid.rf-ph{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-columns:auto;overflow:visible;margin-right:0;padding-right:0;gap:10px}}';
function orbImg(k, sz) { return k === 'nosignal' ? '<i style="display:block;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:radial-gradient(circle at 50% 30%,#DAD9DD,#B4B2B9 55%,#8A8892)"></i>' : '<img src="home/assets/orbs/' + k + '.png" alt="" style="display:block;width:' + sz + 'px;height:' + sz + 'px">'; }
  function rcss() { if (!document.getElementById('rf-css')) { var st = document.createElement('style'); st.id = 'rf-css'; st.textContent = RCSS; document.head.appendChild(st); } }

  /* What we found: three numbers that set the problem. Sources: Waymo remote assistance staffing (as reported), Jonauskaite et al. 2020, Lehrer / Laborde et al. 2021. */
  function findings() {
    rcss();
    var dots = ''; for (var i = 0; i < 43; i++) dots += '<span class="rf-dot' + (i === 0 ? ' on' : '') + '"></span>';
    return '<div class="rf rf-grid rf-3">' +
      '<div class="rf-card" style="background:#F1EDFF"><div class="rf-big">1 in 43</div><p class="rf-p">vehicles has a remote assistant at Waymo: one person watches dozens of trucks.</p><div class="rf-viz">' + dots + '</div></div>' +
      '<div class="rf-card"><div class="rf-big">30</div><p class="rf-p">nations link colour and emotion in largely the same way (r = .88), so a mood can be read without words.</p><div class="rf-viz" style="gap:10px">' + [['steady','Steady'],['hesitant','Hesitant'],['anxious','Anxious']].map(function (m) { return '<span style="display:inline-flex;align-items:center;gap:6px">' + orbImg(m[0], 26) + '<span class="rf-k">' + m[1] + '</span></span>'; }).join('') + '</div></div>' +
      '<div class="rf-card" style="background:#EAF8F2"><div class="rf-big">6 / min</div><p class="rf-p">is the breathing pace that calms the body best, so the check-in light breathes once every 10 seconds.</p><div class="rf-viz">' + [1, 1, 1, 1, 1, 1].map(function () { return '<span class="rf-ring on" style="width:22px;height:22px;background:#93FFD2;border-color:#118F84"></span>'; }).join('') + '</div></div>' +
    '</div>';
  }

  /* What each finding changed: quote cards (exact words only where the wording is the source's own), then what it changed */
  function evidence() {
    rcss();
    var q = [
      ['“The more advanced a control system is, so the more crucial may be the contribution of the human operator.”', 'Lisanne Bainbridge, Ironies of Automation, 1983', 'Ask rarely, and only with one clear question.', '#F1EDFF'],
      ['“Advice, not control.”', 'Waymo, on the role of its remote assistance team', 'Guidance, not remote driving. The truck checks it and can say no.', '#EAF8F2'],
      ['“Calm technology engages both the center and the periphery of our attention.”', 'Mark Weiser and John Seely Brown, 1995', 'Mood lives at the edge; the centre stays for the road.', '#F3F4F7']
    ];
    var f = [
      ['Endsley & Kiris 1995', 'Moving from doing to watching costs situation awareness.', 'The operator looks and chooses. Nothing is pre-selected.'],
      ['Mutzenich et al. 2021', 'Remote operators need longer to rebuild the scene.', 'The truck holds safely first; the road comes before the options.'],
      ['Buçinca et al. 2021', 'Small frictions cut over-reliance on AI, though people like them less.', 'Choosing and sending are separate: hold 2 s to send.']
    ];
    return '<div class="rf rf-grid rf-3" style="margin-bottom:var(--g,32px)">' + q.map(function (x) { return '<div class="rf-card" style="background:' + x[3] + '"><p class="rf-t" style="font-size:clamp(19px,1.7vw,24px);font-weight:400;line-height:1.35">' + x[0] + '</p><div class="rf-k">' + x[1] + '</div><p class="rf-to" style="margin-top:auto;padding-top:10px;color:#111">→ ' + x[2] + '</p></div>'; }).join('') + '</div>' +
      '<div class="rf rf-grid rf-3">' + f.map(function (x) { return '<div class="rf-card"><div class="rf-k">' + x[0] + '</div><p class="rf-p">' + x[1] + '</p><p class="rf-to" style="margin-top:auto;padding-top:10px;color:#111">→ ' + x[2] + '</p></div>'; }).join('') + '</div>';
  }

  /* The first mind map, as groups (Figma · Mind Map page) */
  function mindmap() {
    rcss();
    var g = [
      ['Industry context', 'Plant, yard, carrier, dealer, customer'],
      ['The pain point', 'Empty returns, fragmented visibility, bad timing, storage pressure'],
      ['Agent architecture', 'A brain and world model, memory, a body and workflow, a voice, limits'],
      ['Emotion as atmosphere', 'Weather, traffic and yard signals become an automation posture'],
      ['Value and business', 'Bought by 3PLs, OEMs and carriers; priced as B2B software'],
      ['Open questions', 'The "fill every truck" edge case; training agents on human answers (RAG)']
    ];
    return '<div class="rf rf-grid rf-3">' + g.map(function (x, i) { return '<div class="rf-card"><div class="rf-k">Group 0' + (i + 1) + '</div><p class="rf-t">' + x[0] + '</p><p class="rf-p">' + x[1] + '</p></div>'; }).join('') + '</div>';
  }

  /* Colour: who it belongs to, and how urgent (Figma 25, 27) */
  function palette() {
    rcss();
    var moods = [['Steady', '#118F84', '#93FFD2', '#EAF8F2', 'driving itself', '8 s breath', 'steady'], ['Hesitant', '#855FFF', '#AD9CFF', '#F1EDFF', 'holding, asking', '4 s breath', 'hesitant'], ['Anxious', '#E90075', '#FF5EA8', '#FFEEF5', 'new hazard', 'faster, brighter', 'anxious'], ['No signal', '#8A8892', '#B4B2B9', '#F3F4F7', 'feed is stale', 'still', 'nosignal']];
    var own = [['Pearl', '#F3F4F7', '#15162A', 'Information: tags, the island\'s text, chips'], ['Chartreuse', '#F4FFE6', '#3E7C3A', 'Only a person\'s decision: the hold, the control frame']];
    return '<div class="rf rf-grid rf-4" style="margin-bottom:var(--g,32px)">' + moods.map(function (m) { return '<div class="rf-card" style="background:' + m[3] + '">' + orbImg(m[6], 72) + '<p class="rf-t" style="margin-top:10px">' + m[0] + '</p><p class="rf-p">' + m[4] + '</p><div class="rf-k">' + m[1] + ' · ' + m[2] + ' · ' + m[5] + '</div></div>'; }).join('') + '</div>' +
      '<div class="rf rf-grid rf-2">' + own.map(function (o) { return '<div class="rf-card" style="background:' + o[1] + '"><p class="rf-t" style="color:' + o[2] + '">' + o[0] + '</p><p class="rf-p" style="color:' + o[2] + '">' + o[3] + '</p></div>'; }).join('') + '</div>';
  }
  function grammar() {
    rcss();
    if (!document.getElementById('rf-anim')) { var st = document.createElement('style'); st.id = 'rf-anim'; st.textContent = '@keyframes rfb{0%,100%{transform:scale(.86);opacity:.75}50%{transform:scale(1.04);opacity:1}}.rf-br{animation:rfb var(--p) ease-in-out infinite}@media (prefers-reduced-motion:reduce){.rf-br{animation:none}}'; document.head.appendChild(st); }
    var stage = function (inner, bg) { return '<div style="position:relative;height:132px;border-radius:12px;overflow:hidden;background:' + (bg || '#B9BFB4') + ';display:flex;align-items:center;justify-content:center;gap:18px">' + inner + '</div>'; };
    var tag = '<span style="background:#F4F5F8;border:1px solid #fff;border-radius:8px;padding:5px 9px;font:600 12px/1.2 ' + FONT + ';color:#15162A;box-shadow:0 6px 14px -8px rgba(21,22,42,.5)">Pickup · 60 m</span>';
    var pill = '<span style="display:inline-block;width:92px;height:26px;border-radius:0 13px 13px 0;background:#fff;box-shadow:0 0 12px rgba(255,255,255,.9)"></span>';
    var alert = '<svg viewBox="0 0 30 26" style="width:30px"><path d="M15,1 L29,25 L1,25Z" fill="#E8833A"/></svg>';
    var g = [
      ['Shape says what it is', 'The orb is the truck. A rounded tag is information. A half-pill out of the frame is a choice. One sharp shape is kept for a hard safety alert.',
        stage(orbImg('hesitant', 54) + tag + pill + alert)],
      ['Line says how sure', 'A row of hollow dots is what the truck proposes. It fills and turns solid only after the person holds OK.',
        stage('<svg viewBox="0 0 240 90" style="width:86%"><path d="M20,80 Q60,40 120,36 T220,14" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="1 9" stroke-linecap="round"/><path d="M20,80 Q60,40 110,36" fill="none" stroke="#C8FF72" stroke-width="5" stroke-linecap="round" style="filter:drop-shadow(0 0 6px #C8FF72)"/><circle cx="160" cy="28" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="190" cy="21" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="217" cy="15" r="4" fill="none" stroke="#fff" stroke-width="2"/></svg>')],
      ['Soft is the machine, crisp is the human', 'The truck speaks in soft light at the edge. What a person reads or presses is flat and crisp, so the two never blur together.',
        stage('<div style="position:absolute;inset:0;box-shadow:inset 0 -34px 40px -12px #AD9CFF,inset 0 0 26px #855FFF66"></div>' + tag)],
      ['Rhythm says how urgent', 'Steady breathes every 8 seconds, Hesitant every 4, Anxious faster and brighter. Nothing goes past 1.5 Hz, nothing spins.',
        stage([['steady', '8s'], ['hesitant', '4s'], ['anxious', '1.4s']].map(function (o) { return '<span class="rf-br" style="--p:' + o[1] + ';display:inline-block">' + orbImg(o[0], 52) + '</span>'; }).join(''), '#E9EBEF')]
    ];
    return '<div class="rf rf-grid rf-2">' + g.map(function (x) { return '<div class="rf-card">' + x[2] + '<p class="rf-t" style="margin-top:8px">' + x[0] + '</p><p class="rf-p">' + x[1] + '</p></div>'; }).join('') + '</div>';
  }

  /* The engagement index: what it was made for, and why Return Signal uses it */
  function equation() {
    rcss();
    var bands = [['β', 'beta', 'alert, actively thinking', '#855FFF'], ['α', 'alpha', 'relaxed, eyes resting', '#79E1D2'], ['θ', 'theta', 'drowsy, mind drifting', '#AD9CFF']];
    return '<div class="rf rf-grid rf-2 rf-stack" style="margin-bottom:var(--g,32px)">' +
      '<div class="rf-card" style="background:#F1EDFF;justify-content:center"><div class="rf-k">Engagement index · NASA Langley, Pope, Bogart and Bartolome 1995</div><div style="font:300 clamp(36px,6vw,88px)/1 ' + FONT + ';letter-spacing:-.02em;margin:10px 0;white-space:nowrap">E = <span style="color:#5B3FD6">β</span> / (α + θ)</div><p class="rf-p">Alert activity over relaxed and drowsy activity. When it falls, attention is drifting.</p>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px 24px"><div class="rf-viz" style="gap:12px;flex-direction:column;align-items:stretch;flex:1 1 220px">' + bands.map(function (b) { return '<div style="display:flex;align-items:center;gap:12px"><span style="flex:none;width:30px;height:30px;border-radius:50%;background:' + b[3] + ';color:#fff;display:flex;align-items:center;justify-content:center;font:500 15px ' + FONT + '">' + b[0] + '</span><span class="rf-p" style="color:#111">' + b[1] + '</span><span class="rf-k">' + b[2] + '</span></div>'; }).join('') + '</div>' +
      '<img src="home/assets/muse2.png" alt="Muse 2 EEG headset" loading="lazy" style="display:block;flex:0 0 auto;width:120px;height:auto"></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:var(--g,32px)">' +
      '<div class="rf-card"><div class="rf-k">What it was made for</div><p class="rf-t">Keeping a pilot engaged while automation flies</p><p class="rf-p">NASA researchers were worried about the same thing this project is: people who watch automation for hours stop paying attention. They compared EEG ratios as measures of engagement and used this one in a closed loop. When engagement dropped, the task went back to manual to pull the person in; when it rose, automation took over again.</p></div>' +
      '<div class="rf-card" style="background:#EAF8F2"><div class="rf-k">Why Return Signal uses it</div><p class="rf-t">Same problem, a gentler response</p><p class="rf-p">A remote operator watching many trucks has the same drift. But a truck is never handed over because of a brain reading. The loop only changes how the question is asked: shorter, with a breathing cue. The ratio needs only band power, which a Muse 2 already streams, and it is read against each person\'s own 60 second baseline.</p><p class="rf-k">Consumer EEG is noisy, so the console also checks drowsiness (θ + α) / β and frontal θ, and two signals must agree before anything changes.</p></div>' +
      '</div></div>';
  }

  /* Silicone choice: three target Shore levels, top (soft) to bottom (firm), with what each level gives and the trade-offs of each material */
  function disc(kind, sz) {
    var st = { ecoflex: ['rgba(255,255,255,.55)', 'rgba(236,238,243,.9)', 6, .5], dragon: ['rgba(255,255,255,.45)', 'rgba(226,229,236,.95)', 10, .3], moldstar: ['rgba(255,255,255,.7)', 'rgba(232,236,240,.85)', 4, .65], sorta: ['rgba(255,255,255,.9)', 'rgba(240,244,248,.6)', 1, .9] }[kind];
    return '<span style="flex:none;position:relative;display:inline-block;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:radial-gradient(circle at 35% 28%,' + st[0] + ',' + st[1] + ' 62%,rgba(180,186,196,.55));box-shadow:inset 0 -' + (sz / 10) + 'px ' + (sz / 6) + 'px rgba(140,148,160,.35),inset 0 ' + (sz / 14) + 'px ' + (sz / 10) + 'px rgba(255,255,255,.9),0 ' + (sz / 12) + 'px ' + (sz / 5) + 'px -' + (sz / 10) + 'px rgba(21,22,42,.25);backdrop-filter:blur(' + st[2] + 'px)"><i style="position:absolute;left:22%;top:16%;width:30%;height:18%;border-radius:50%;background:rgba(255,255,255,' + st[3] + ');filter:blur(2px)"></i></span>';
  }
  function silicones() {
    rcss();
    var bands = [
      ['Soft', 'around Shore 00-30', 'Maximum stretch, the softest skin, the easiest release on undercuts. Buttons sink under the thumb.', '#F3F4F7',
        [['Ecoflex 00-30', 'translucent', 'the squeeze is lovely, but a button loses its shape', false, 'ecoflex']]],
      ['Medium soft', 'around Shore 10–20A', 'A balance of snapback, a tactile button you can find, and detail that holds without sagging.', '#F4FFE6',
        [['Dragon Skin 10', 'hazy, frosted, translucent', 'strongest against tearing, but not optically clear', false, 'dragon'], ['Mold Star 20T', 'translucent, a little hazy', 'lower tear strength than Dragon Skin; mixes 1:1 by volume and cures fast', true, 'moldstar']]],
      ['Medium firm', 'around Shore 30A and up', 'High dimensional stability and crisp edges. Less of the calm squeeze.', '#F3F4F7',
        [['Sorta-Clear', 'closest to clear', 'clearest for the light ring, but thicker to pour and slower to cure', false, 'sorta']]]
    ];
    var rail = '<div style="width:14px;border-radius:7px;background:linear-gradient(180deg,#F1EDFF,#AD9CFF 50%,#5B3FD6)"></div>';
    var rows = bands.map(function (b) {
      return '<div class="sil-row" style="display:grid;grid-template-columns:minmax(120px,.8fr) minmax(0,1.3fr) minmax(0,1.6fr);gap:var(--g,32px);background:' + b[3] + ';padding:clamp(18px,2.2vw,30px);align-items:start">' +
        '<div><p class="rf-t">' + b[0] + '</p><div class="rf-k" style="margin-top:4px">' + b[1] + '</div></div>' +
        '<p class="rf-p">' + b[2] + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:12px">' + b[4].map(function (m) { return '<div style="display:flex;gap:14px;align-items:flex-start">' + disc(m[4], 46) + '<div><p class="rf-t" style="font-size:16px">' + m[0] + (m[3] ? ' <span class="rf-pill on" style="margin-left:6px;font-size:11px;padding:4px 8px;vertical-align:2px">chosen</span>' : '') + '</p><div class="rf-k" style="margin-top:3px">' + m[1] + '</div><p class="rf-p" style="font-size:14.5px;margin-top:2px">' + m[2] + '</p></div></div>'; }).join('') + '</div></div>';
    }).join('');
    return '<div class="rf" style="display:grid;grid-template-columns:14px 1fr;gap:16px"><div style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="rf-k" style="writing-mode:vertical-rl;transform:rotate(180deg)">softer</span>' + rail.replace('width:14px', 'width:14px;flex:1') + '<span class="rf-k" style="writing-mode:vertical-rl;transform:rotate(180deg)">firmer</span></div><div style="display:flex;flex-direction:column;gap:8px">' + rows + '</div></div>' +
      '<p class="rf-k" style="margin-top:14px">Trade-offs to weigh at each level: how clearly light shows through, how thick it is to pour, how long it takes to cure, and how well it resists tearing.</p>';
  }

  /* The research question and the four lenses it came from (board: "The research question") */
  function lenses() {
    rcss();
    var L = [
      ['Tangible interfaces, AI as a mediator between people', 'Decisions you can feel', 'A silicone wheel and a button box; a handoff to Priya', '#F4FFE6'],
      ['Emotion, perception and embodiment', 'The truck shows its state; the operator perceives the road from far away', 'Truck moods, edge aura, feed age, marks on the road', '#F1EDFF'],
      ['Mindfulness at the meeting of art and technology', 'The operator is the calm in the system', 'A breath-paced check-in, the headset, slow pulses under 1.5 Hz', '#EAF8F2'],
      ['Productive friction (Fluid Interfaces, Cyborg Psychology)', 'Evidence before options; choosing is not confirming', 'Hold to send; the truck can say no and explains why', '#F3F4F7']
    ];
    return '<div class="rf-card" style="background:#15162A;color:#fff;margin-bottom:var(--g,32px)"><div class="rf-k" style="color:rgba(255,255,255,.6)">The research question</div><p class="rf-t" style="color:#fff;font-weight:400;font-size:clamp(20px,2vw,28px);line-height:1.35">When should a driverless fleet run on AI, and when should it hand a decision to the experienced judgment of a person, without the AI replacing the attention that judgment depends on?</p></div>' +
      '<div class="rf rf-grid rf-4">' + L.map(function (x, i) { return '<div class="rf-card" style="background:' + x[3] + '"><div class="rf-k">Lens 0' + (i + 1) + '</div><p class="rf-p" style="color:#444">' + x[0] + '</p><p class="rf-t">' + x[1] + '</p><p class="rf-to" style="margin-top:auto;padding-top:8px;color:#111">Built: ' + x[2] + '</p></div>'; }).join('') + '</div>';
  }

  /* Precedents and what was borrowed, each with a small drawing of the Return Signal element it became */
  function precedents() {
    rcss();
    var M = {
      aura: '<div style="position:relative;height:96px;border-radius:12px;background:#E9EBEF;overflow:hidden"><div style="position:absolute;inset:0;box-shadow:inset 0 -26px 30px -10px #AD9CFF,inset 0 0 18px #855FFF55"></div></div>',
      island: '<div style="height:96px;display:flex;align-items:center;justify-content:center;background:#E9EBEF;border-radius:12px"><div style="width:72%;border-radius:18px;padding:10px 14px;color:#fff;font:600 12px/1.3 ' + FONT + ';background:radial-gradient(70% 90% at 15% 0%,#AD9CFFcc,transparent 60%),linear-gradient(180deg,#5F43C9,#3B2A86)">Blockage identified<div style="height:3px;margin-top:8px;border-radius:2px;background:linear-gradient(90deg,#fff 45%,rgba(255,255,255,.3) 45%)"></div></div></div>',
      path: '<svg viewBox="0 0 220 96" style="width:100%;height:96px;background:#E9EBEF;border-radius:12px"><path d="M80,96 Q80,60 110,40 L120,14" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M140,96 Q140,60 128,40 L134,14" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M80,96 Q80,74 92,62 L132,62 Q140,74 140,96Z" fill="#C8FF72" fill-opacity=".55" stroke="#C8FF72" stroke-width="2"/></svg>',
      wash: '<div style="position:relative;height:96px;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,#7E8C73,#9AA68D 40%,#6F7C88)"><div style="position:absolute;inset:0;background:rgba(248,249,251,.62);-webkit-mask:radial-gradient(38% 60% at 50% 70%,transparent 60%,#000 100%);mask:radial-gradient(38% 60% at 50% 70%,transparent 60%,#000 100%)"></div></div>',
      marks: '<div style="position:relative;height:96px;border-radius:12px;background:#B9BFB4"><div style="position:absolute;left:44%;top:40px;width:40px;height:40px;border:1.5px solid #fff;border-radius:0 8px 8px 8px"></div><div style="position:absolute;left:44%;top:16px;background:#F4F5F8;border-radius:7px 7px 7px 0;padding:3px 7px;font:600 10px/1.2 ' + FONT + ';color:#15162A">Pickup · 60 m</div></div>',
      tabs: '<div style="height:96px;border-radius:12px;background:#B9BFB4;position:relative;overflow:hidden"><div style="position:absolute;left:0;top:10px;bottom:10px;width:7px;background:#EAECF1;border-radius:0 4px 4px 0"></div><div style="position:absolute;left:0;top:18px;width:62%;height:18px;background:#fff;border-radius:0 9px 9px 0;box-shadow:0 0 12px rgba(255,255,255,.9)"></div><div style="position:absolute;left:0;top:42px;width:48%;height:18px;background:#EAECF1;border-radius:0 9px 9px 0"></div><div style="position:absolute;left:0;top:66px;width:48%;height:18px;background:#EAECF1;border-radius:0 9px 9px 0"></div></div>'
    };
    var r = [
      ['aura', 'Claude in Chrome, Siri', 'A glow at the frame edge says an agent is acting.', 'The edge aura is the truck\'s mood.'],
      ['island', 'Apple Live Activities', 'A calm card that expands in place.', 'The island: headline, one fact, a track.'],
      ['path', 'Copilot ghost text', 'Suggest faintly, commit solidly.', 'A dotted path that fills green when held.'],
      ['wash', 'Waymo rider screen', 'Dim the world, keep its atmosphere.', 'A white wash outside the decision.'],
      ['marks', 'Detection boxes', 'Box everything the machine sees.', 'Mark only what this decision needs.'],
      ['tabs', 'LCARS, original Xbox', 'Controls built into the frame; selection glows.', 'Options grow out of the left edge.']
    ];
    return '<div class="rf rf-grid rf-3">' + r.map(function (x) { return '<div class="rf-card">' + M[x[0]] + '<div class="rf-k" style="margin-top:6px">' + x[1] + '</div><p class="rf-p">' + x[2] + '</p><p class="rf-to" style="margin-top:auto;padding-top:6px">' + x[3] + '</p></div>'; }).join('') + '</div>';
  }

  /* How the options changed */
  function iterations() {
    rcss();
    var G = '#C8FF72', N = '#E3E3E0', W = '#FFFFFF', D = '#111';
    function mini(k) {
      if (k === 0) { var p = ''; for (var i = 0; i < 4; i++) { var a0 = -Math.PI / 2 + i * Math.PI / 2 + .12, a1 = a0 + Math.PI / 2 - .24, R = 40, r0 = 16, c = 46; p += '<path d="M' + (c + r0 * Math.cos(a0)) + ',' + (c + r0 * Math.sin(a0)) + ' L' + (c + R * Math.cos(a0)) + ',' + (c + R * Math.sin(a0)) + ' A' + R + ',' + R + ' 0 0 1 ' + (c + R * Math.cos(a1)) + ',' + (c + R * Math.sin(a1)) + ' L' + (c + r0 * Math.cos(a1)) + ',' + (c + r0 * Math.sin(a1)) + ' A' + r0 + ',' + r0 + ' 0 0 0 ' + (c + r0 * Math.cos(a0)) + ',' + (c + r0 * Math.sin(a0)) + 'Z" fill="' + (i ? N : '#BDBDB8') + '"/>'; } return '<svg viewBox="0 0 92 92">' + p + '</svg>'; }
      if (k === 1) return '<svg viewBox="0 0 180 92"><rect x="30" y="10" width="120" height="18" rx="9" fill="#BDBDB8"/><rect x="44" y="37" width="120" height="18" rx="9" fill="' + N + '"/><rect x="20" y="64" width="120" height="18" rx="9" fill="' + N + '"/></svg>';
      if (k === 2) return '<svg viewBox="0 0 180 92"><rect x="10" y="12" width="150" height="16" rx="3" fill="#BDBDB8"/><rect x="10" y="38" width="150" height="16" rx="3" fill="' + N + '"/><rect x="10" y="64" width="150" height="16" rx="3" fill="' + N + '"/></svg>';
      return '<svg viewBox="0 0 180 92"><rect x="0" y="0" width="8" height="92" rx="2" fill="' + N + '"/><path d="M0,8 h150 a11,11 0 0 1 0,22 h-150z" fill="' + W + '" stroke="' + G + '" stroke-width="2"/><circle cx="146" cy="19" r="3" fill="' + D + '"/><path d="M0,38 h118 a11,11 0 0 1 0,22 h-118z" fill="' + N + '"/><path d="M0,66 h118 a11,11 0 0 1 0,22 h-118z" fill="' + N + '"/></svg>';
    }
    var st = [['Radial wedges', 'Came from an early hand-gesture idea; the controls only go up and down.'], ['Floating pills', 'Looked random, and pretended to belong to the road.'], ['Label rows', 'Read like soft keys, but sat apart from the frame.'], ['Frame tabs', 'Grow out of the edge; the chosen one reaches further and glows.']];
    return '<div class="rf rf-grid rf-4">' + st.map(function (x, i) { return '<div class="rf-card"' + (i === 3 ? ' style="background:#F4FFE6"' : '') + '><div class="rf-mini">' + mini(i) + '</div><p class="rf-t">' + x[0] + '</p><p class="rf-p">' + x[1] + '</p><span class="rf-pill' + (i === 3 ? ' on' : '') + '">' + (i === 3 ? 'Final' : 'Round 0' + (i + 1)) + '</span></div>'; }).join('') + '</div>';
  }

  /* Material: process photos (her own) and supplies */
  function material() {
    rcss();
    var ph = ['3849', '3903', '3908', '3913', '3929', '3938', '3943', '3945'];
    var cap = ['Printed ring, wet sanded', 'Sanded and taped', 'Printed core', 'First primer', 'Filler on the low spots', 'Sanded by hand', 'Primer again', 'Smooth, ready to mould'];
    var sup = [['Core', ['PLA / PETG print', 'M3 heat-set inserts']], ['Finish', ['Sandpaper', 'Filler', 'Spray primer']], ['Skin', ['Mold Star 20T, translucent']], ['Light and input', ['ESP32', 'NeoPixel ring', 'JST 3-pin', 'Perfboard', 'Logitech G920 for now']]];
    return '<div class="rf rf-grid rf-4 rf-ph" style="gap:12px;margin-bottom:var(--g,32px)">' + ph.map(function (n, i) { return '<figure style="margin:0"><img src="home/assets/wheel/w' + n + '.jpg" alt="' + cap[i] + '" loading="lazy" style="display:block;width:100%;aspect-ratio:1;object-fit:cover;background:#EEE"><figcaption class="rf-k" style="margin-top:8px">0' + (i + 1) + '  ' + cap[i] + '</figcaption></figure>'; }).join('') + '</div>' +
      '<div class="rf rf-grid rf-4">' + sup.map(function (x) { return '<div class="rf-card" style="gap:10px"><div class="rf-k">' + x[0] + '</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + x[1].map(function (c) { return '<span class="rf-pill" style="background:#fff">' + c + '</span>'; }).join('') + '</div></div>'; }).join('') + '</div>';
  }

  /* From the cab to the station (Figma · Steering Wheel page) */
  function cab() {
    rcss();
    var st = [
      ['Today\'s truck', '#F3F4F7', ['Steering wheel and thumb pads', 'Turn signals, mirror adjust', 'Engine brake, parking brake, trailer air', 'Cruise control, gear selector']],
      ['Driverless truck', '#F3F4F7', ['Keeps its controls in the cab, but nobody touches them', '12 cameras, 4 lidar, 6 radar', 'Redundant steering and brakes']],
      ['Return Signal station', '#F4FFE6', ['Keep: wheel, turn signals, brake = Pause', 'Adapt: mirrors → camera views, thumb pads → options', 'Add: light ring, hold OK to send, hand off, release to autonomy']]
    ];
    var wheel = '<svg viewBox="0 0 640 300" style="width:100%;height:auto">' +
      '<circle cx="260" cy="150" r="118" fill="none" stroke="#E3E5EC" stroke-width="30"/><circle cx="260" cy="150" r="118" fill="none" stroke="#AD9CFF" stroke-width="5" stroke-opacity=".9"/>' +
      '<rect x="150" y="128" width="220" height="70" rx="35" fill="#F3F4F7"/>' +
      '<g transform="translate(196,163)"><rect x="-9" y="-24" width="18" height="48" rx="5" fill="#fff" stroke="#C9CBD3"/><rect x="-24" y="-9" width="48" height="18" rx="5" fill="#fff" stroke="#C9CBD3"/></g>' +
      '<circle cx="306" cy="150" r="14" fill="#fff" stroke="#15162A" stroke-width="1.5"/><circle cx="334" cy="178" r="11" fill="#fff" stroke="#C9CBD3"/><circle cx="334" cy="140" r="9" fill="#C8FF72" stroke="#3E7C3A"/>' +
      [[260, 32, 430, 30, 'Light ring: who is in control'], [306, 150, 430, 100, 'OK: hold 2 s to send'], [334, 140, 430, 140, 'Push-to-talk'], [334, 178, 430, 180, 'Back'], [196, 175, 430, 260, '4-way pad: options and cameras']].map(function (l) { return '<polyline points="' + l[0] + ',' + l[1] + ' ' + (l[2] - 30) + ',' + l[3] + ' ' + l[2] + ',' + l[3] + '" fill="none" stroke="#8A8B9A" stroke-width="1"/><circle cx="' + l[0] + '" cy="' + l[1] + '" r="2.5" fill="#15162A"/><text x="' + (l[2] + 6) + '" y="' + (l[3] + 4) + '" font-size="13" fill="#15162A" font-family="' + FONT + '">' + l[4] + '</text>'; }).join('') +
      '</svg>';
    var themes = [['Form', 'A Bop It shape: the left hand looks and chooses, the right hand confirms and talks.'], ['Material', 'Milky, glossy objects that feel calm and friendly.'], ['Tactile', 'Rollers, a 4-way pad and buttons found by touch.'], ['Light', 'Labels and rings that glow from under the surface.']];
    return '<div class="rf rf-grid rf-3" style="margin-bottom:var(--g,32px)">' + st.map(function (c, i) { return '<div class="rf-card" style="background:' + c[1] + '"><div class="rf-k">0' + (i + 1) + '</div><p class="rf-t">' + c[0] + '</p>' + c[2].map(function (x) { return '<p class="rf-p" style="color:#333">' + x + '</p>'; }).join('') + '</div>'; }).join('') + '</div>' +
      '<div class="rf rf-grid rf-2" style="margin-bottom:var(--g,32px)"><div class="rf-card"><div class="rf-k">On the wheel</div>' + wheel + '<p class="rf-p">The rim mirrors the truck while it drives itself, steers only after control is confirmed, and stiffens at the autonomy limit.</p></div>' +
      '<div class="rf-card" style="background:#F1EDFF"><div class="rf-k">Moodboard themes</div>' + themes.map(function (x) { return '<div><p class="rf-t" style="font-size:17px">' + x[0] + '</p><p class="rf-p">' + x[1] + '</p></div>'; }).join('') + '</div></div>';
  }

  /* The wheel, planned and rendered (Figma · RESEARCH page renders) */
  function wheelplan() {
    rcss();
    var img = function (n, alt) { return '<img src="home/assets/wheel/' + n + '.jpg" alt="' + alt + '" style="display:block;width:100%;height:auto">'; };
    return '<div class="rf rf-grid rf-2 rf-ph" style="margin-bottom:var(--g,32px)">' +
      '<figure class="rf-card" style="margin:0;padding:0;overflow:hidden;background:#fff">' + img('masterbone', 'Master pattern and bone') + '</figure>' +
      '<figure class="rf-card" style="margin:0;padding:0;overflow:hidden;background:#fff">' + img('mouldbox', 'Silicone mould box setup') + '</figure></div>' +
      '<div class="rf rf-grid rf-2" style="margin-bottom:var(--g,32px)">' +
      '<div class="rf-card"><div class="rf-k">01 · Master and bone</div><p class="rf-p">The master is the outer shape, used only to make the mould. The bone is a printed core carrying the light strip and grip sensors; it is cast inside clear silicone.</p></div>' +
      '<div class="rf-card"><div class="rf-k">02 · Mould box</div><p class="rf-p">The master hangs on eight music wires in an acrylic octagon box, 12 mm clear all round, and silicone is poured to 65 mm.</p></div></div>' +
      '<figure class="rf-card" style="margin:0 0 var(--g,32px);padding:0;overflow:hidden;background:#232327">' + img('exploded', 'Exploded view of the wheel') + '</figure>' +
      '<div class="rf rf-grid rf-3" style="margin-bottom:var(--g,32px)">' +
      '<div class="rf-card"><div class="rf-k">03 · Skin and light</div><p class="rf-p">Clear silicone skin over a white diffuser lid and a side-light NeoPixel strip in a U-channel core, so the line glows from under the surface.</p></div>' +
      '<div class="rf-card"><div class="rf-k">04 · Buttons by touch</div><p class="rf-p">Four printed TPU caps: OK, Back, Menu and a 4-way pad, on low switches. A push-to-talk paddle sits behind.</p></div>' +
      '<div class="rf-card"><div class="rf-k">05 · Sensing</div><p class="rf-p">Two grip pressure sensors at 9 and 3 o\'clock, two vibration motors, an ESP32-S3 inside the back shell.</p></div></div>' +
      '<div class="rf rf-grid rf-2 rf-ph" style="margin-bottom:var(--g,32px)">' +
      '<figure class="rf-card" style="margin:0;padding:0;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center"><img src="home/assets/wheel/render-front.png" alt="Return Signal wheel, front render with the light line on" loading="lazy" style="display:block;width:86%;height:auto"></figure>' +
      '<figure class="rf-card" style="margin:0;padding:0;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center"><video src="home/assets/wheel/lightline.mp4" poster="home/assets/wheel/lightline-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-label="Light line states: idle, breathing, hold OK, handed off" style="display:block;width:90%;height:auto;aspect-ratio:1;mix-blend-mode:multiply"></video></figure></div>' +
      '<div class="rf rf-grid rf-3" style="margin-top:var(--g,32px)">' +
      '<div class="rf-card" style="background:#F3F4F7"><p class="rf-t">Idle, check-in</p><p class="rf-p">Pearl, low and still; the check-in breath rises bottom to top over 5 seconds and falls over 5.</p></div>' +
      '<div class="rf-card" style="background:#F4FFE6"><p class="rf-t">Hold OK, confirmed</p><p class="rf-p">A chartreuse line fills from the bottom over 2 seconds; a full ring means a person\'s decision is in effect.</p></div>' +
      '<div class="rf-card" style="background:#F3F4F7"><p class="rf-t">Handed off, no signal</p><p class="rf-p">Dims to about 10% once Priya accepts; still graphite when the headset is lost.</p></div></div>';
  }

  /* Link to the research proposal */
  function proposal() {
    rcss();
    return '<a href="home/assets/return-signal-research-plan.pdf" target="_blank" rel="noopener" class="rf-card" style="display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:24px;background:#F1EDFF;text-decoration:none;color:#111">' +
      '<div><div class="rf-k">Research plan (PDF) · study planned for December 2026</div><p class="rf-t" style="margin-top:6px">How much information leaves a person room to decide?</p><p class="rf-p">Research questions, tasks, situation-awareness probes, variables and evaluation criteria. Results will be added after the study.</p></div>' +
      '<span style="flex:none;font:400 28px/1 ' + FONT + '">→</span></a>';
  }

  /* Muse 2: the headset used in the study, background removed */
  function muse() {
    rcss();
    return '<div class="rf"><figure class="rf-card" style="margin:0;position:relative;background:#FAFAFB;display:flex;flex-direction:column;align-items:center;gap:clamp(16px,2vw,24px);padding:clamp(24px,4vw,56px) clamp(16px,2.4vw,28px) clamp(14px,2vw,24px)">' +
      '<img src="home/assets/muse2.png" alt="Muse 2 EEG headset" loading="lazy" style="display:block;width:min(560px,82%);height:auto">' +
      '<figcaption style="align-self:stretch;display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span class="rf-k" style="margin-right:6px">Muse 2 · four dry sensors</span>' +
      ['TP9', 'AF7', 'AF8', 'TP10'].map(function (t) { return '<span class="rf-pill" style="background:#fff">' + t + '</span>'; }).join('') + '</figcaption></figure></div>';
  }

  var FIGS = { signal: signal, request: request, system: system, study: study, actors: actors, stages: stages, auras: auras, console: console_, mindmap: mindmap, evidence: evidence, precedents: precedents, iterations: iterations, material: material, findings: findings, cab: cab, palette: palette, grammar: grammar, equation: equation, silicones: silicones, lenses: lenses, wheelplan: wheelplan, proposal: proposal, muse: muse };

  function fill() {
    var els = document.querySelectorAll('.c-slot[data-fig]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], name = el.getAttribute('data-fig');
      if (!name || !FIGS[name] || el.getAttribute('data-filled') === name) continue;
      el.setAttribute('data-filled', name);
      el.innerHTML = FIGS[name]();
      if (name === 'auras') bindAuras(el);
    }
    if (current && !document.querySelector('.c-slot[data-fig="auras"]')) stop();
  }
  function start() { fill(); new MutationObserver(fill).observe(document.body, { childList: true, subtree: true }); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
