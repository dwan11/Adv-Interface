
var COLS = 24, ROWS = 12, STRIP = 44;
var SQ = { blue: '#111111', red: '#111111', yellow: '#111111', green: '#111111', black: '#111111', orange: '#111111' };
var SEP_COLORS = [SQ.blue, SQ.yellow, SQ.green, SQ.orange, SQ.black];

var SHAPES = { yaaaao: 'circle', machine: 'square', abeo: 'triangle', litigiven: 'circle', ambi: 'square' };
var RAIL = [
  { head: 'Case studies' }, { id: 'yaaaao', slot: 'Now', slotCls: 'badge' }, { id: 'machine', slot: '', slotCls: 'text' }, { id: 'abeo', slot: '↗', slotCls: 'icon' },
  { head: 'Industry' }, { id: 'litigiven', slot: '2024', slotCls: 'text' }, { id: 'ambi', slot: 'CES', slotCls: 'badge' }
];
var LINKS = [
  { title: 'Playground', code: 'Pg', href: '#playground', slot: '→' },
  { title: 'About', code: 'Ab', href: '#about', slot: '→' },
  { title: 'Resume', code: 'Cv', href: '#resume', slot: 'PDF ↗' },
  { title: 'LinkedIn', code: 'In', href: 'https://www.linkedin.com/in/diwenwan1', slot: '↗' },
  { title: 'Email', code: '@', href: 'mailto:amanda5891789@gmail.com', slot: 'Write' }
];
var PROJECTS = [
  { id: 'yaaaao', cat: 'Case study', who: 'With Michelle Huang, in progress 2026', tags: ['UX research', 'Product design', 'Design system'], context: 'AI Topic Studio, Term 6. A team of two: Amanda Wan and Michelle (Jiayu) Huang. Sep – Dec 2026, in progress.', did: 'Research, business model, flows, UI redesign and the design system.', word: 'YAAAAO', r: 3, c: 3, dir: 'h', title: 'Yaaaao', year: '2026', short: '26', kind: 'AI · Health · Mobile', role: 'Team of two',
    facts: ['AI STUDIO', 'SEP-DEC 26', 'TEAM OF 2'],
    line: 'A medication companion for the hours when nobody else is awake to double-check the dose.',
    tab: '#111111', tabInk: '#FFFFFF', s1: '#7A5A48', s2: '#3A2A2A', s3: '#0E0C16', fx: '55%', iris: '#4A3424', iris2: '#2A1C14', white: '#D9D2CC', white2: '#9C918B', glow: '#BFE3FF', ex: '30%', ey: '24%',
    ui: { x: '66%', y: '10%', r: '3deg', title: 'Did you already take it?', line: 'Last dose logged 11:42 PM', cta: 'Not yet' },
    photoNote: '[Thumbnail image goes here]',
    words: [{ t: '3AM', x: '8%', y: '12%' }, { t: 'DOSE', x: '12%', y: '56%', pink: true }, { t: 'AGAIN', x: '40%', y: '64%' }] },
  { id: 'machine', cat: 'Case study', who: 'Individual project, in progress 2026', tags: ['Interaction design', 'Prototyping'], word: 'RETURN', r: 10, c: 1, dir: 'h', title: 'Return Signal', year: '2026', short: '26', kind: 'Machine Interactions studio', role: 'Individual project',
    facts: ['MACHINE', 'INTERACTIONS', '2026'],
    line: 'A remote guidance station for driverless trucks, designed for the moment a machine hands a decision back to a person.',
    tab: '#111111', tabInk: '#FFFFFF', s1: '#B9B9B9', s2: '#5E5E5E', s3: '#121212', fx: '50%', iris: '#3C3C3C', iris2: '#111111', white: '#E6E6E6', white2: '#A8A8A8', glow: '#FFFFFF', ex: '30%', ey: '26%',
    ui: { x: '66%', y: '10%', r: '3deg', title: 'Listening…', line: '[Interface state]', cta: 'Respond' },
    photoNote: '[Thumbnail image goes here]',
    words: [{ t: 'SEE', x: '8%', y: '12%' }, { t: 'TOUCH', x: '10%', y: '60%', pink: true }] },
  { id: 'abeo', cat: 'Case study', who: '[As …, year]', tags: ['Creative strategy', 'Branding'], word: 'ABEO', r: 8, c: 20, dir: 'v', title: 'ABEO', year: '[YEAR]', short: '··', kind: 'Creative strategy · Branding', role: '[ROLE]',
    facts: ['BRANDING', 'STRATEGY', 'YEAR TBD'],
    line: '[One line on what ABEO is and the shift you designed for.]',
    tab: '#111111', tabInk: '#FFFFFF', s1: '#C8C69A', s2: '#6F6E44', s3: '#1E1E12', fx: '40%', iris: '#4E4A2A', iris2: '#28261A', white: '#ECE9DA', white2: '#B5B196', glow: '#F5FFE0', ex: '38%', ey: '22%',
    ui: { x: '8%', y: '14%', r: '-2deg', title: 'ABEO', line: '[Brand line]', cta: 'Explore' },
    photoNote: '[Thumbnail image goes here]',
    words: [{ t: 'GO', x: '66%', y: '12%' }, { t: 'WHY', x: '62%', y: '58%', pink: true }] },
  { id: 'litigiven', cat: 'Industry', who: 'As a UX design intern, summer 2024', tags: ['UX design', 'Web app'], context: 'UX design intern at Litigiven, an AI legal-tech company. May – Sep 2024.', did: 'Redesigned the filter row of the case table and the rule builder behind it.', word: 'LITIGIVEN', r: 7, c: 0, dir: 'h', title: 'Litigiven', year: '2024', short: '24', kind: 'AI legal tech · Web', role: 'UX design intern',
    facts: ['UX INTERN', '4 MONTHS', '2024'],
    line: 'Redesigning how lawyers filter thousands of documents without losing the thread of a case.',
    tab: '#111111', tabInk: '#FFFFFF', s1: '#E2B08A', s2: '#A86E4A', s3: '#3A2216', fx: '45%', iris: '#6A4A2E', iris2: '#3A2614', white: '#EFE6DE', white2: '#BBA899', glow: '#FFF7E8', ex: '22%', ey: '26%',
    ui: { x: '60%', y: '14%', r: '-2deg', title: 'Filters', line: 'Jurisdiction · Date · Party', cta: 'Apply' },
    photoNote: '[Thumbnail image goes here]',
    words: [{ t: 'READ', x: '6%', y: '12%' }, { t: 'TRUST', x: '10%', y: '60%', pink: true }] },
  { id: 'ambi', cat: 'Industry', who: 'As lead designer, October 2026', tags: ['Product design', 'CES launch'], context: 'Lead designer on a four-week sprint for ambi, launching at CES. October 2026.', did: '[What you designed for ambi.]', word: 'AMBI', r: 5, c: 18, dir: 'v', title: 'ambi', year: '2026', short: '26', kind: 'CES launch · Product', role: 'Lead designer',
    facts: ['LEAD DESIGN', '4 WEEKS', 'CES 2027'],
    line: '[One line on what ambi is and what you designed for its CES launch.]',
    tab: '#111111', tabInk: '#FFFFFF', s1: '#F2A2B6', s2: '#B04A6A', s3: '#2A0E1A', fx: '50%', iris: '#5A3A30', iris2: '#2E1A16', white: '#F6E2E6', white2: '#C9A2AC', glow: '#FFE1F0', ex: '36%', ey: '22%',
    ui: { x: '8%', y: '12%', r: '-3deg', title: 'Your world', line: '3 characters · 1.2k fans', cta: 'Create' },
    photoNote: '[Thumbnail image goes here]',
    words: [{ t: 'PLAY', x: '64%', y: '12%' }, { t: 'FANS', x: '60%', y: '56%', pink: true }] }
];

var CONNECTORS = [
  { word: 'HUMANENESS', r: 0, c: 7, dir: 'v' },
  { word: 'ENCOMPASS', r: 5, c: 12, dir: 'h' },
  { word: 'TRUST', r: 2, c: 20, dir: 'v' },
  { word: 'HEART', r: 4, c: 12, dir: 'v' }
];

var SQUARES_ALL = [
  [0, 1, 'blue'], [0, 11, 'red'], [1, 3, 'black'], [2, 23, 'green'], [2, 12, 'yellow'], [3, 16, 'black'],
  [4, 1, 'red'], [4, 9, 'blue'], [5, 18, 'red'], [5, 23, 'black'], [6, 11, 'green'], [6, 22, 'yellow'],
  [7, 1, 'yellow'], [7, 17, 'blue'], [8, 9, 'black'], [8, 14, 'red'], [9, 2, 'green'], [9, 11, 'blue'],
  [10, 12, 'yellow'], [11, 6, 'red'], [11, 15, 'black'], [11, 22, 'blue'], [0, 16, 'green'], [3, 23, 'yellow']
];
var SQUARES = [];
/* three ways to set the crossword: a = scattered (default), b = an index down the left, c = standing columns */
var LAYOUTS = {
  a: { p: { yaaaao: [3, 4, 'h'], litigiven: [7, 1, 'h'], machine: [10, 1, 'h'], ambi: [5, 18, 'v'], abeo: [8, 20, 'v'] },
       w: [['HUMANENESS', 0, 8, 'v'], ['ENCOMPASS', 5, 12, 'h'], ['TRUST', 2, 20, 'v'], ['HEART', 4, 12, 'v']] },
  b: { p: { yaaaao: [1, 2, 'h'], machine: [3, 2, 'h'], abeo: [5, 2, 'h'], litigiven: [7, 2, 'h'], ambi: [9, 2, 'h'] },
       w: [['HUMANENESS', 1, 10, 'v'], ['ENCOMPASS', 6, 10, 'h'], ['TRUST', 2, 8, 'h'], ['HEART', 4, 8, 'h']] },
  c: { p: { yaaaao: [1, 3, 'v'], machine: [2, 8, 'v'], abeo: [4, 13, 'v'], litigiven: [1, 18, 'v'], ambi: [5, 22, 'v'] },
       w: [['HUMANENESS', 9, 12, 'h'], ['ENCOMPASS', 3, 15, 'v'], ['TRUST', 6, 7, 'h'], ['HEART', 3, 14, 'h']] }
};
function applyLayout(key) {
  var L = LAYOUTS[key] || LAYOUTS.a;
  PROJECTS.forEach(function (p) { var q = L.p[p.id]; if (q) { p.r = q[0]; p.c = q[1]; p.dir = q[2]; } });
  CONNECTORS.length = 0;
  L.w.forEach(function (w) { CONNECTORS.push({ word: w[0], r: w[1], c: w[2], dir: w[3] }); });
  var taken = {};
  PROJECTS.concat(CONNECTORS).forEach(function (w) { cellsOf(w).forEach(function (k) { taken[k.r + ',' + k.c] = 1; }); });
  PROJECTS.forEach(function (p) { var r = p.dir === 'h' ? p.r : p.r - 1, c = p.dir === 'h' ? p.c - 1 : p.c; taken[r + ',' + c] = 1; });
  SQUARES.length = 0;
  SQUARES_ALL.forEach(function (q) { for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) if (taken[(q[0] + dr) + ',' + (q[1] + dc)]) return; SQUARES.push(q); });
}


function edgeOf(w, i) { var n = w.word.length; return (w.dir === 'h' ? 'eh' : 'ev') + (i === 0 ? ' ef' : '') + (i === n - 1 ? ' el' : ''); }
function cellsOf(w) {
  var out = [];
  for (var i = 0; i < w.word.length; i++) out.push({ r: w.dir === 'h' ? w.r : w.r + i, c: w.dir === 'h' ? w.c + i : w.c, ch: w.word[i] });
  return out;
}
function gridGeo(r, c) {
  return 'left: calc(100cqw * ' + c + ' / 24); top: calc(100cqw * ' + r + ' / 24); width: calc(100cqw / 24 + 1px); height: calc(100cqw / 24 + 1px); font-size: calc(100cqw / 24 * var(--fs, .44))';
}
function stripGeo(slot) {
  return 'left: calc(100cqw * ' + slot + ' / 44); top: 0px; width: calc(100cqw / 44 + 1px); height: calc(100cqw / 44 + 1px); font-size: calc(100cqw / 44 * .5)';
}
var REEL_N = 39;
/* ---- the way back to the Studio: Amanda's OrbKit SHDR-25 (white dot until you reach for it).
   Shader by XorDev (https://x.com/XorDev), ported for OrbKit with the author's permission.
   Non-commercial use only, with attribution to XorDev. ---- */
var SH_FS = "precision highp float;\nuniform vec2 uRes; uniform float uTime; uniform float uAnim; uniform float uInput; uniform float uOutput;\nvec2 orbUV() { return (2.0 * gl_FragCoord.xy - uRes) / min(uRes.x, uRes.y); }\nuniform float uP_speed;\nuniform float uP_drift;\nuniform float uP_swirl;\nuniform float uP_radius;\nuniform float uP_scale;\nuniform float uP_bulge;\nuniform float uP_warp;\nuniform float uP_zoom;\nuniform float uP_ripple;\nuniform float uP_edgeGain;\nuniform float uP_blur;\nuniform float uP_fringe;\nuniform float uP_exposure;\nuniform float uP_contrast;\nuniform float uP_saturation;\nuniform float uP_floorLevel;\nuniform float uP_light;\nuniform float uP_rim;\nuniform vec3 uC_tint;\nuniform vec3 uC_body;\nuniform vec3 uC_sheen;\n/* SHDR-25: shader by XorDev (https://x.com/XorDev), ported for OrbKit (orbkit.zzzzshawn.cloud) with the author's permission.\n   Non-commercial use only, with attribution to XorDev. OrbKit's runtime is MIT-licensed. */\n#define OCTAVES 8\n#define AA 2\nfloat creaseWarp;\nfloat creaseGain;\nfloat tanh1(float x) {\n  x = clamp(x, -10.0, 10.0);\n  float e = exp(2.0 * x);\n  return (e - 1.0) / (e + 1.0);\n}\nvec2 creaseField(vec2 fragCoord, float t, float drift, float sw) {\n  vec2 uv = (2.0 * fragCoord - uRes) / min(uRes.x, uRes.y);\n  vec2 pl = uv / max(uP_radius, 0.001);\n  float z = sqrt(max(1.0 - dot(pl, pl), 0.0));\n  vec2 p = pl / (z + 1.0 + uP_bulge) * uP_scale;\n  p = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * p;\n  p += drift;\n  for (int i = 0; i < OCTAVES; i++) {\n    float fi = float(i) + 1.0;\n    p += sin(p + t + fi) * creaseWarp;\n    p = uP_zoom * (mat2(0.6, -0.8, 0.8, 0.6) * p);\n  }\n  return p;\n}\nvec3 creaseRender(vec2 fragCoord) {\n  float t = uP_speed;\n  float drift = uP_drift;\n  float sw = uP_swirl;\n  vec2 p0 = creaseField(fragCoord, t, drift, sw);\n  vec2 px = creaseField(fragCoord + vec2(uP_blur, 0.0), t, drift, sw);\n  vec2 py = creaseField(fragCoord + vec2(0.0, uP_blur), t, drift, sw);\n  vec3 e;\n  for (int c = 0; c < 3; c++) {\n    float ph = float(c) * uP_fringe;\n    vec2 v0 = sin(p0 * uP_ripple + ph);\n    vec2 d = abs(sin(px * uP_ripple + ph) - v0)\n           + abs(sin(py * uP_ripple + ph) - v0);\n    float m = tanh1(length(d) * creaseGain / max(uP_exposure, 0.001));\n    if (c == 0) e.r = m;\n    else if (c == 1) e.g = m;\n    else e.b = m;\n  }\n  e = pow(clamp(e, 0.0, 1.0), vec3(uP_contrast));\n  vec3 col = uC_tint * e;\n  col += uC_body * uP_floorLevel;\n  float lum = dot(col, vec3(0.299, 0.587, 0.114));\n  col = mix(vec3(lum), col, uP_saturation);\n  vec2 pl = ((2.0 * fragCoord - uRes) / min(uRes.x, uRes.y)) / max(uP_radius, 0.001);\n  float z = sqrt(max(1.0 - dot(pl, pl), 0.0));\n  vec3 n = vec3(pl, z);\n  float lambert = clamp(dot(n, normalize(vec3(-0.45, 0.55, 0.72))), 0.0, 1.0);\n  col *= 0.62 + uP_light * lambert;\n  float fres = 1.0 - z;\n  fres = fres * fres * fres;\n  col += uC_sheen * uP_rim * fres;\n  return col;\n}\nvoid main() {\n  creaseWarp = uP_warp * (1.0 + 0.4 * uInput);\n  creaseGain = uP_edgeGain * (1.0 + 0.5 * uOutput);\n  vec2 uv = orbUV();\n  float mask = smoothstep(0.012, -0.012, length(uv) - max(uP_radius, 0.001));\n  if (mask <= 0.0) {\n    gl_FragColor = vec4(0.0);\n    return;\n  }\n  vec3 col = vec3(0.0);\n#if AA > 1\n  for (int mx = 0; mx < AA; mx++) {\n    for (int my = 0; my < AA; my++) {\n      vec2 off = (vec2(float(mx), float(my)) + 0.5) / float(AA) - 0.5;\n      col += creaseRender(gl_FragCoord.xy + off);\n    }\n  }\n  col /= float(AA * AA);\n#else\n  col = creaseRender(gl_FragCoord.xy);\n#endif\n  float a = mask;\n  gl_FragColor = vec4(max(col, vec3(0.0)) * a, a);\n}\n";
var SH_P = {"speed": 4, "drift": 2.62, "swirl": 0.66, "radius": 0.9, "scale": 7.5, "bulge": 0.86, "warp": 0.4, "zoom": 1.07, "ripple": 0.3, "edgeGain": 12.5, "blur": 2.5, "fringe": 0.09, "exposure": 0.8, "contrast": 1.45, "saturation": 1.5, "floorLevel": 0.16, "light": 0.35, "rim": 0.45};
var SH_C = {"tint": "#ffffff", "body": "#d6c7ff", "sheen": "#b3d5ff"};
var SH_CLOCKS = { speed: 1, drift: 1, swirl: 1 };
function hex3(h) { return [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255]; }
function startShdr(cv, opt) {
  var gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  function sh(t, src) { var x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, SH_FS.replace('#define AA 2', '#define AA ' + (opt.aa || 2)))); gl.linkProgram(pr); gl.useProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  var lost = false;
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; });
  cv.addEventListener('webglcontextrestored', function () { lost = false; startShdr(cv, opt); });
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  function U(n) { return gl.getUniformLocation(pr, n); }
  Object.keys(SH_C).forEach(function (k) { var c = hex3(SH_C[k]); gl.uniform3f(U('uC_' + k), c[0], c[1], c[2]); });
  Object.keys(SH_P).forEach(function (k) { if (!SH_CLOCKS[k]) gl.uniform1f(U('uP_' + k), SH_P[k]); });
  var sat = opt.sat ? opt.sat() : SH_P.saturation, uSat = U('uP_saturation');
  var clk = { speed: Math.random() * 40, drift: Math.random() * 40, swirl: Math.random() * 6 }, last = performance.now();
  function frame(now) {
    if (!cv.isConnected || lost) return;
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (opt.active && !opt.active()) return;
    var hot = opt.hot ? opt.hot() : 1;
    Object.keys(clk).forEach(function (k) { clk[k] += dt * SH_P[k] * (0.45 + 0.55 * hot); gl.uniform1f(U('uP_' + k), clk[k]); });
    sat += ((opt.sat ? opt.sat() : SH_P.saturation) - sat) * Math.min(1, dt * 5); gl.uniform1f(uSat, sat);
    var dpr = Math.min(2, window.devicePixelRatio || 1), cap = opt.maxPx || 4096, k = Math.min(dpr, cap / Math.max(1, cv.clientWidth)), w = Math.round(cv.clientWidth * k), hgt = Math.round(cv.clientHeight * k);
    if (!w || !hgt) return;
    if (cv.width !== w || cv.height !== hgt) { cv.width = w; cv.height = hgt; }
    gl.viewport(0, 0, w, hgt);
    gl.uniform2f(U('uRes'), w, hgt);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  requestAnimationFrame(frame);
  return true;
}
/* ---- the pink orb (the original one): domain-warped noise, drawn on a plain 2D canvas so it can never crash the GPU.
   Grey at rest, it takes its colour and quickens when you reach for it. ---- */
function oh(x, y) { var v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); }
function on(x, y) { var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  var a = oh(ix, iy), b = oh(ix + 1, iy), c = oh(ix, iy + 1), d = oh(ix + 1, iy + 1); return (a + (b - a) * fx) + ((c + (d - c) * fx) - (a + (b - a) * fx)) * fy; }
function ofbm(x, y) { var v = 0, a = 0.5; for (var k = 0; k < 5; k++) { v += a * on(x, y); x = x * 2.03 + 3.1; y = y * 2.03 + 3.1; a *= 0.5; } return v; }
function oss(e0, e1, x) { var t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }
var OC = { cream: [0.97, 0.95, 0.93], pink: [0.95, 0.70, 0.78], sky: [0.68, 0.80, 0.96], lilac: [0.76, 0.72, 0.93], ink: [0.10, 0.10, 0.13] };
function startOrb(cv, opt) {
  var ctx = cv.getContext('2d'); if (!ctx) return null;
  var t = Math.random() * 50, sat = opt.sat ? opt.sat() : 1, last = performance.now(), img = null, acc = 0;
  function frame(now) {
    if (!cv.isConnected) return;
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (opt.active && !opt.active()) return;
    acc += dt; if (acc < 1 / 30) return; dt = acc; acc = 0;
    var hot = opt.hot ? opt.hot() : 0;
    t += dt * (1 + hot * 1.6);
    sat += ((opt.sat ? opt.sat() : 1) - sat) * Math.min(1, dt * 4);
    var N = opt.px || 48, W = N, H = N;
    if (opt.bleed) { var cw = cv.clientWidth || 16, ch = cv.clientHeight || 9; H = Math.max(8, Math.round(N * ch / cw)); }
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; img = ctx.createImageData(W, H); }
    var D = img.data, z = opt.zoom || 2.2, i = 0, m = Math.min(W, H);
    for (var py = 0; py < H; py++) for (var px = 0; px < W; px++, i += 4) {
      var x = (px + 0.5 - W / 2) / m, y = (H / 2 - py - 0.5) / m, r = Math.sqrt(x * x + y * y);
      var al = opt.bleed ? 1 : Math.min(1, Math.max(0, (0.5 - r) * N + 0.5));
      if (al <= 0) { D[i + 3] = 0; continue; }
      var qx = x * z, qy = y * z;
      var n1 = ofbm(qx + t * 0.04, qy - t * 0.03);
      var wx = ofbm(qx + n1 * 1.8 + t * 0.07, qy + 1.3), wy = ofbm(qx + 5.2, qy + n1 * 1.6 - t * 0.05);
      var f = ofbm(qx + wx * 2, qy + wy * 2);
      var m1 = oss(0.32, 0.72, f), m2 = oss(0.42, 0.88, wx), m3 = oss(0.50, 0.95, wy) * 0.7, m4 = oss(0.70, 1.0, f) * 0.55, col = [0, 0, 0];
      for (var c = 0; c < 3; c++) { var v = OC.cream[c] + (OC.pink[c] - OC.cream[c]) * m1; v += (OC.sky[c] - v) * m2; v += (OC.lilac[c] - v) * m3; v += (OC.ink[c] - v) * m4; col[c] = v; }
      var g = col[0] * 0.299 + col[1] * 0.587 + col[2] * 0.114;
      D[i] = 255 * (g + (col[0] - g) * sat); D[i + 1] = 255 * (g + (col[1] - g) * sat); D[i + 2] = 255 * (g + (col[2] - g) * sat); D[i + 3] = 255 * al;
    }
    ctx.putImageData(img, 0, 0);
  }
  requestAnimationFrame(frame);
  return true;
}
var SECTIONS = [
  { id: 'overview', label: 'Overview', shape: 'c' }, { id: 'research', label: 'Research', shape: 's' },
  { id: 'business', label: 'Business model', shape: 't' }, { id: 'ui', label: 'UI', shape: 'c' },
  { id: 'visual', label: 'Visual reference', shape: 's' }, { id: 'outcome', label: 'Outcome', shape: 't' }
];
function caseSecs(p) {
  var c = (window.__CASES || {})[p.id];
  if (!c) {
    var R = function (lab, text) { return { isRow: true, lab: lab, text: text, cls: '' }; };
    var M = function (wrap, list) { return { isMedia: true, wrap: wrap, slots: list.map(function (t) { return { t: t }; }) }; };
    c = [
      { id: 'overview', label: 'Overview', shape: 'c', blocks: [R('Overview', p.context || '[Context — who it was for, where and when.]'), R('The problem', p.problem || '[The problem — what was hard for the people involved.]'), M('c-solo', ['[' + p.title + ' image]'])] },
      { id: 'research', label: 'Research', shape: 's', blocks: [R('Research', '[Research: who I talked to, what I learned, the one insight that changed the brief.]'), M('c-pair', ['[Research synthesis]', '[Interview / journey map]'])] },
      { id: 'business', label: 'Business model', shape: 't', blocks: [R('Business model', '[Business model: who pays, why, and how the product earns its keep.]'), M('c-solo', ['[Business model canvas]'])] },
      { id: 'ui', label: 'UI', shape: 'c', blocks: [R('UI', p.did || '[What I did — my part and the key decisions.]'), M('c-pair', ['[Flow]', '[Final screen]'])] },
      { id: 'visual', label: 'Visual reference', shape: 's', blocks: [R('Visual reference', '[Visual reference: the mood, materials and type the work grew from.]'), M('c-trio', ['[Reference]', '[Reference]', '[Reference]'])] },
      { id: 'outcome', label: 'Outcome', shape: 't', blocks: [R('Outcome', p.outcome || '[Outcome — the result, ideally one number or one reaction.]')] }
    ];
  }
  return c.map(function (s, n) {
    var first = !s.plain;
    return { id: s.id, label: s.label, shape: s.shape, blocks: s.blocks.map(function (b) {
      if (b.isLead) { var l = { isLead: true, lab: b.lab, segs: b.segs, num: first ? '0' + (n + 1) : '' }; first = false; return l; }
      if (!b.isRow) return b;
      var o = { isRow: true, lab: b.lab, text: b.text, cls: b.cls, num: first ? '0' + (n + 1) : '' }; first = false; return o; }) };
  });
}
function rememberProject(id) {
  try { if (id) sessionStorage.setItem('aw-open', id); else sessionStorage.removeItem('aw-open'); } catch (e) {}
  try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch (e) {}
}
function recalledProject() {
  var h = ''; try { h = (location.hash || '').replace('#', ''); } catch (e) {}
  if (!h) { try { h = sessionStorage.getItem('aw-open') || ''; } catch (e) {} }
  return PROJECTS.some(function (x) { return x.id === h; }) ? h : '';
}
function curProject(sel) { var i = PROJECTS.findIndex(function (p) { return p.id === sel; }); return PROJECTS[i < 0 ? 0 : i]; }
var GLYPHS = '#$%&@*+=?/<>~^:;!01ABCDEFGHJKMNPRSTUVWXYZ'.split('');
var ASCII = '#$%&@*+=?/<>~^:;!01';
function emptyCells() { var a = []; for (var i = 0; i < REEL_N; i++) a.push({ ch: '', kind: '', color: '' }); return a; }
function emptyReels() { var a = []; for (var i = 0; i < REEL_N; i++) a.push(['']); return a; }
function stripTargets(p) {
  var cells = emptyCells();
  for (var i = 0; i < p.word.length; i++) cells[i] = { ch: p.word[i], kind: 'k-name', color: p.tab, ink: p.tabInk };
  stripFacts(p).forEach(function (f) {
    if (f.slot >= REEL_N) return;
    cells[f.slot] = f.sep ? { ch: '', kind: 'k-sep', color: f.color } : { ch: f.ch, kind: 'k-fact', color: '#FFFFFF', ink: '#111111' };
  });
  return cells;
}
function seeded(n) { var x = Math.sin(n * 9301 + 49297) * 233280; return x - Math.floor(x); }

// The strip after a project's name: separator square, fact, separator, fact…
function stripFacts(p) {
  var out = [], slot = p.word.length, k = 0;
  p.facts.forEach(function (f, fi) {
    out.push({ sep: true, slot: slot, color: SEP_COLORS[fi % SEP_COLORS.length], order: k++ });
    slot += 1;
    for (var i = 0; i < f.length; i++) {
      if (f[i] !== ' ') out.push({ ch: f[i], slot: slot, order: k++ });
      slot += 1;
    }
  });
  return out;
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    applyLayout(props && props.grid);
    this.state = { selected: null, hover: null, menu: false, ks: [0, 2, 1, 3, 4, 0, 1, 4, 2], cells: emptyCells(), reels: emptyReels(), run: false, entering: false, pulse: -1 };
    if (props && props.nav) this.state.nav = true;
    var startId = (props && props.start) || recalledProject();
    if (startId) { var sp = PROJECTS.filter(function (x) { return x.id === startId; })[0]; if (sp) { var tg = stripTargets(sp); this.state.selected = sp.id; this.state.cells = tg; this.state.reels = tg.map(function (t) { return [t.ch]; }); } }
    var self = this;
    this.wmEl = null;
    this.wmRef = function (el) { self.wmEl = el; };
    this.orbHot = 0; this.backHot = 0;
    function hotFor(key) { var until = 0; return function () { if (self[key]) { until = performance.now() + 700; return true; } return performance.now() < until; }; }
    this.orbRef = function (el) { if (!el || el === self.orbEl) return; self.orbEl = el; try { startOrb(el, { px: 48, zoom: 2.2, hot: function () { return self.orbHot ? 1 : 0; }, sat: function () { return self.orbHot ? 1 : 0; }, active: function () { return !self.state.pgOpen; } }); } catch (e) {} };
    this.backRef = function (el) { if (!el || el === self.backEl) return; self.backEl = el; try { startOrb(el, { px: 48, zoom: 2.2, hot: function () { return 0; }, sat: function () { return 0; }, active: function () { return !!self.state.pgOpen; } }); } catch (e) {} };
    this.backShRef = function (el) { if (!el || el === self.backShEl) return; self.backShEl = el; try { startShdr(el, { hot: function () { return self.backHot ? 1 : 0; }, sat: function () { return self.backHot ? 1.5 : 0; }, active: hotFor('backHot') }); } catch (e) {} };
    this.pgSecRef = function (el) { if (el) self.pgSec = el; };
    this.irisTo = function (open, done) {
      var el = self.pgSec; if (!el || !el.animate) { if (done) done(); return; }
      var x = self.state.pgX || '20%', y = self.state.pgY || '50%';
      var R = Math.hypot(el.clientWidth, el.clientHeight) + 40;
      var small = 'circle(12px at ' + x + ' ' + y + ')', big = 'circle(' + R + 'px at ' + x + ' ' + y + ')';
      if (self.irisAnim) self.irisAnim.cancel();
      self.irisAnim = el.animate([{ clipPath: open ? small : big }, { clipPath: open ? big : small }], { duration: open ? 1200 : 1000, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' });
      self.irisAnim.onfinish = function () { if (done) done(); };
    };
    this.pgGridRef = function (el) {
      if (!el || el === self.pgGridEl) return; self.pgGridEl = el;
      var mx = Infinity, my = Infinity, last = performance.now(), st = [];
      el.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } });
      el.addEventListener('pointerleave', function () { mx = Infinity; my = Infinity; });
      function step(t) {
        if (!el.isConnected) return;
        requestAnimationFrame(step);
        var dt = Math.min(0.032, (t - last) / 1000); last = t;
        if (!self.state.pgOpen) return;
        var cards = el.querySelectorAll('.pg-card');
        for (var i = 0; i < cards.length; i++) {
          var a = cards[i], r = a.getBoundingClientRect(), q = st[i] || (st[i] = { s: 1, v: 0 });
          var d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
          var target = !isFinite(d) || d >= 260 ? 1 : 1.1 - 0.1 * d / 260;
          var f = 260 * (target - q.s) - 18 * q.v; q.v += f * dt; q.s += q.v * dt;
          if (Math.abs(q.s - target) < 0.0005 && Math.abs(q.v) < 0.0005) { q.s = target; q.v = 0; }
          a.style.transform = 'scale(' + q.s.toFixed(4) + ')';
        }
      }
      requestAnimationFrame(step);
    };
    this.pgRef = function (el) { if (!el || el === self.pgEl) return; self.pgEl = el; try { startOrb(el, { px: 120, bleed: true, zoom: 1.4, hot: function () { return 0.25; }, sat: function () { return 1; }, active: function () { return !!self.state.pgOpen; } }); } catch (e) {} };
    this.onKey = function (e) { if (e.key === 'Escape' && self.state.pgOpen && self.lastClose) self.lastClose(); };
    try { window.addEventListener('keydown', this.onKey); } catch (e) {}
    try { var cv = document.createElement('canvas').getContext('2d'); cv.font = "400 12.5px 'Inclusive Sans', sans-serif"; self.measure = function (t) { return cv.measureText(t).width; }; } catch (e) { self.measure = null; }
    this.caseRef = function (el) {
      if (self.caseEl === el) return;
      if (self.caseEl && self.onCaseScroll) self.caseEl.removeEventListener('scroll', self.onCaseScroll);
      self.caseEl = el;
      if (!el) return;
      self.onCaseScroll = function () {
        if (self.secLock) return;
        var secs = el.querySelectorAll('[data-sec]'); var mid = el.getBoundingClientRect().top + el.clientHeight * 0.45; var cur = secs.length ? secs[0].getAttribute('data-sec') : 'overview';
        for (var k = 0; k < secs.length; k++) { if (secs[k].getBoundingClientRect().top <= mid) cur = secs[k].getAttribute('data-sec'); }
        var max = el.scrollHeight - el.clientHeight; var pct = max > 0 ? Math.round(Math.min(1, Math.max(0, el.scrollTop / max)) * 100) : 0;
        if (cur !== self.state.sec || pct !== self.state.pct) self.setState({ sec: cur, pct: pct });
      };
      el.addEventListener('scroll', self.onCaseScroll, { passive: true });
    };
    this.lastHover = {};
  }
  componentDidMount() {
    var self = this;
    this.reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reduce) {
      this.roll = setInterval(function () {
        var n = Math.random() < .35 ? 2 : 1;
        var idx = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(function () { return Math.random() - .5; }).slice(0, n);
        self.change(idx);
      }, 1400);
      this.sig = setInterval(function () {
        if (self.state.selected || self.state.hover) return;
        self.setState({ auto: ((self.state.auto || 0) + 1) % PROJECTS.length });
      }, 3600);
    }
  }
  componentWillUnmount() { clearInterval(this.roll); clearInterval(this.sig); }
  letterEls() { return this.wmEl ? Array.prototype.filter.call(this.wmEl.children, function (c) { return c.className !== 'gap'; }) : []; }
  change(targets) {
    if (this.reduce) return;
    var els = this.letterEls();
    this.flip = { before: els.map(function (e) { return e.getBoundingClientRect().left; }), targets: targets };
    var ks = this.state.ks.slice();
    targets.forEach(function (i) { var k; do { k = Math.floor(Math.random() * 5); } while (k === ks[i]); ks[i] = k; });
    this.setState({ ks: ks });
  }
  componentDidUpdate() {
    if (!this.flip) return;
    var f = this.flip; this.flip = null;
    this.letterEls().forEach(function (e, i) {
      var dx = f.before[i] - e.getBoundingClientRect().left;
      var isT = f.targets.indexOf(i) >= 0;
      if (!isT && Math.abs(dx) < .5) return;
      if (!e.animate) return;
      e.animate(isT
        ? [{ transform: 'translateX(' + dx + 'px) translateY(.12em)', opacity: .15, filter: 'blur(3px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }]
        : [{ transform: 'translateX(' + dx + 'px)' }, { transform: 'none' }],
        { duration: isT ? 520 : 460, easing: 'cubic-bezier(.22,.9,.24,1)' });
    });
  }
  pick(id) {
    var self = this;
    if (id === this.state.selected) { this.setState({ menu: false }); return; }
    var wasOpen = !!this.state.selected;
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    var targets = stripTargets(p);
    var prev = this.state.cells;
    var reels = targets.map(function (t, i) {
      var from = prev[i];
      if (!wasOpen && t.kind === 'k-name') return [t.ch];
      if (from.ch === t.ch && from.kind === t.kind) return [t.ch];
      var chars = [from.ch];
      var n = 5 + ((i * 7) % 5);
      for (var k = 0; k < n; k++) chars.push(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      chars.push(t.ch);
      return chars;
    });
    clearTimeout(this.runT); clearTimeout(this.enterT);
    var treels = p.title.split('').map(function (ch, i) { if (ch === ' ') return [' ']; var a = []; var n = 5 + (i % 4); for (var k = 0; k < n; k++) a.push(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]); a.push(ch); return a; });
    if (this.caseEl) this.caseEl.scrollTop = 0;
    this.setState({ sec: 'overview', pct: 0, secOpen: false, nav: false, selected: id, hover: null, menu: false, cells: targets, reels: reels, treels: treels, run: false, entering: !wasOpen });
    if (window.AmbiLock) window.AmbiLock.sync(id);
    rememberProject(id);
    this.runT = setTimeout(function () { self.setState({ run: true }); }, 40);
    if (!wasOpen) this.enterT = setTimeout(function () { self.setState({ entering: false }); }, 1100);
  }
  spin(key, word) {
    var self = this, rw = Object.assign({}, this.state.rw || {});
    rw[key] = { run: false, reels: word.split('').map(function (ch, i) { if (ch === ' ') return [' ']; var a = [], n = 4 + (i % 4); for (var k = 0; k < n; k++) a.push(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]); a.push(ch); return a; }) };
    this.setState({ rw: rw });
    clearTimeout(this['spinT' + key]);
    this['spinT' + key] = setTimeout(function () { var r2 = Object.assign({}, self.state.rw || {}); if (r2[key]) { r2[key] = { run: true, reels: r2[key].reels }; self.setState({ rw: r2 }); } }, 30);
  }
  renderVals() {
    var self = this;
    function wordReel(key, word) {
      var st = (self.state.rw || {})[key];
      var reels = st ? st.reels : word.split('').map(function (ch) { return [ch]; });
      return reels.map(function (chars, i) {
        var n = chars.length;
        var style = n > 1 && st.run ? 'transform: translateY(' + (-(n - 1) / n * 100).toFixed(4) + '%); transition: transform ' + (650 + n * 50) + 'ms cubic-bezier(.25,1.2,.45,1) ' + (i * 45) + 'ms'
                  : (n > 1 ? 'transform: translateY(0%); transition: none' : 'transform: none');
        var fin = chars[n - 1];
        return { fin: fin === ' ' ? '\u00a0' : fin, style: style, chars: chars.map(function (g) { return { ch: g === ' ' ? '\u00a0' : g }; }) };
      });
    }
    var sel = this.state.selected, userHov = this.state.hover;
    var hov = userHov || (sel ? null : PROJECTS[this.state.auto || 0].id);
    var open = !!sel;
    var tiles = [];

    SQUARES.forEach(function (s, k) {
      tiles.push({ isText: true, kindCls: 't-sq', letter: '', cls: open ? 'gone' : '',
        style: gridGeo(s[0], s[1]) + '; --c: ' + SQ[s[2]] + '; transition-delay: ' + (open ? 0 : 560 + k * 8) + 'ms' });
    });
    CONNECTORS.forEach(function (w, wi) {
      cellsOf(w).forEach(function (k, i) {
        tiles.push({ isText: true, kindCls: 't-conn ' + edgeOf(w, i), letter: k.ch, cls: open ? 'gone' : '', style: gridGeo(k.r, k.c) + '; transition-delay: ' + (open ? 0 : 560 + wi * 30 + i * 12) + 'ms' });
      });
    });
    PROJECTS.forEach(function (p) {
      var isSel = p.id === sel;
      cellsOf(p).forEach(function (k, i) {
        var d = isSel ? i * 35 : 0;
        tiles.push({
          isProj: true, letter: k.ch,
          cls: edgeOf(p, i) + ' ' + (isSel ? (self.state.entering ? 'on' : 'on quiet') : (open ? 'gone' : (p.id === hov ? 'hot' : ''))),
          tab: open && !isSel ? '-1' : '0',
          style: (isSel ? stripGeo(i) : gridGeo(k.r, k.c)) + '; --pc: ' + p.tab + '; --pi: ' + p.tabInk + '; --pd: ' + (i * 70) + 'ms; transition-delay: ' + d + 'ms, ' + d + 'ms, ' + d + 'ms, ' + d + 'ms, ' + d + 'ms, 0ms, 0ms, 0ms, 0ms',
          aria: 'Open ' + p.title + ', ' + p.year,
          pick: function () { if (!isSel) self.pick(p.id); },
          enter: function () { if (!open && self.state.hover !== p.id) self.setState({ hover: p.id }); }
        });
      });
    });

    var tip = null;
    var hp = !open && PROJECTS.filter(function (p) { return p.id === hov; })[0];
    if (hp) {
      var left = hp.dir === 'h' ? hp.c : hp.c + 1;
      var top = hp.dir === 'h' ? hp.r + 1 : hp.r;
      var leftExpr = 'min(calc(100cqw * ' + left + ' / 24), calc(100cqw - 280px))';
      tip = { num: '(0' + (PROJECTS.indexOf(hp) + 1) + ')', title: hp.title, year: hp.year, kind: hp.kind, line: hp.line, role: hp.role,
        pos: top > 8
          ? 'left: ' + leftExpr + '; top: calc(100cqw * ' + hp.r + ' / 24 - 10px); transform: translateY(-100%)'
          : 'left: ' + leftExpr + '; top: calc(100cqw * ' + top + ' / 24 + 8px)' };
    }

    var colors = [SQ.blue, SQ.red, SQ.yellow, SQ.green, SQ.black];
    var selP = PROJECTS.filter(function (p) { return p.id === sel; })[0];
    var projects = PROJECTS.map(function (p, idx) {
      var isOpen = p.id === sel;
      var squares = [];
      for (var k = 0; k < 9; k++) {
        var sx = seeded(idx * 31 + k) * 92, sy = seeded(idx * 17 + k * 7) * 60;
        squares.push({ style: 'left: ' + sx.toFixed(1) + '%; top: ' + sy.toFixed(1) + '%; background: ' + colors[(idx + k) % 5] });
      }
      var words = p.words.map(function (w) {
        return { cls: w.pink ? 'pink' : '', pos: 'left: ' + w.x + '; top: ' + w.y, letters: w.t.split('').map(function (ch) { return { ch: ch }; }) };
      });
      return {
        id: p.id, num: '(0' + (idx + 1) + ')', title: p.title, year: p.year, short: p.short, kind: p.kind, role: p.role, line: p.line, photoNote: p.photoNote,
        tab: p.tab, tabInk: p.tabInk, uiTitle: p.ui.title, uiLine: p.ui.line, uiCta: p.ui.cta,
        squares: squares, words: words, gid: 'grain-' + p.id,
        cls: isOpen ? 'open' : '',
        hidden: isOpen ? 'false' : 'true',
        aria: 'Open ' + p.title,
        vars: '--c: ' + p.tab + '; --tab: ' + p.tab + '; --tabInk: ' + p.tabInk + '; --s1: ' + p.s1 + '; --s2: ' + p.s2 + '; --s3: ' + p.s3 + '; --fx: ' + p.fx + '; --iris: ' + p.iris + '; --iris2: ' + p.iris2 + '; --white: ' + p.white + '; --white2: ' + p.white2 + '; --glow: ' + p.glow + '; --ex: ' + p.ex + '; --ey: ' + p.ey + '; --ux: ' + p.ui.x + '; --uy: ' + p.ui.y + '; --ur: ' + p.ui.r,
        pick: function () { self.pick(p.id); }
      };
    });

    var STY = ['s-a', 's-b', 's-c', 's-d', 's-e'];
    var li = 0;
    var wmLetters = 'Amanda Wan'.split('').map(function (ch) {
      if (ch === ' ') return { ch: '', cls: 'gap', enter: null };
      var i = li++;
      return { ch: ch, cls: STY[self.state.ks[i]], enter: function () {
        var t = Date.now(); if (t - (self.lastHover[i] || 0) < 280) return; self.lastHover[i] = t; self.change([i]);
      } };
    });
    var run = this.state.run, entering = this.state.entering;
    var reelCells = this.state.cells.map(function (c, i) {
      var chars = self.state.reels[i] || [''];
      var n = chars.length;
      var delay = (entering ? 650 : 0) + i * 24;
      var moving = n > 1;
      var reelStyle = moving && run
        ? 'transform: translateY(' + (-(n - 1) / n * 100).toFixed(4) + '%); transition: transform ' + (700 + n * 45) + 'ms cubic-bezier(.25,1.25,.45,1) ' + delay + 'ms'
        : (moving ? 'transform: translateY(0%); transition: none' : 'transform: none');
      return {
        kind: c.kind,
        style: 'left: calc(100cqw * ' + i + ' / 44); --c: ' + (c.color || 'transparent') + '; color: ' + (c.ink || '#111111') + '; transition-delay: ' + delay + 'ms',
        reelStyle: reelStyle,
        chars: chars.map(function (ch, j) { return { ch: ch, cls: (j > 0 && j < n - 1 && ASCII.indexOf(ch) >= 0) ? 'ascii' : '' }; })
      };
    });
    return {
      reelCells: reelCells,
      links: LINKS,
      navExpanded: this.state.nav ? 'true' : 'false',
      navLabel: this.state.nav ? '← Close' : 'Index →',
      navCls: this.state.nav ? 'on' : '',
      navHidden: this.state.nav ? 'false' : 'true',
      toggleNav: function () { self.setState({ nav: !self.state.nav, hover: null }); },
      markers: PROJECTS.map(function (p) { var r = p.dir === 'h' ? p.r : p.r - 1, c = p.dir === 'h' ? p.c - 1 : p.c; return { shape: SHAPES[p.id], cls: (p.id === hov && !open) ? 'show' : '', style: gridGeo(r, c) }; }),
      railItems: RAIL.map(function (x) {
        if (x.head) return { isHead: true, isItem: false, label: x.head };
        var n = PROJECTS.findIndex(function (p) { return p.id === x.id; }); var p = PROJECTS[n];
        var active = p.id === (sel || hov);
        return { isHead: false, isItem: true, title: p.title, num: '0' + (n + 1), shape: SHAPES[p.id], slot: x.slot, slotCls: x.slotCls,
          cls: active ? 'sel' : '', current: active ? 'true' : 'false',
          pick: function () { self.pick(p.id); }, enter: function () { if (!self.state.selected && self.state.hover !== p.id) self.setState({ hover: p.id }); } };
      }),
      markCls: (hov && !open) ? 'show' : '',
      markStyle: (function () { var p = PROJECTS.filter(function (x) { return x.id === hov; })[0]; if (!p) return 'opacity: 0'; var r = p.dir === 'h' ? p.r : p.r - 1, c = p.dir === 'h' ? p.c - 1 : p.c; return gridGeo(r, c); })(),
      titleCells: (function () {
        var cur = PROJECTS.filter(function (x) { return x.id === sel; })[0] || PROJECTS[0];
        var tr = self.state.treels && sel ? self.state.treels : cur.title.split('').map(function (ch) { return [ch]; });
        return tr.map(function (chars, i) {
          var fin = chars[chars.length - 1]; var n = chars.length;
          var delay = (entering ? 620 : 120) + i * 45;
          var st = n > 1 && run ? 'transform: translateY(' + (-(n - 1) / n * 100).toFixed(4) + '%); transition: transform ' + (650 + n * 50) + 'ms cubic-bezier(.25,1.2,.45,1) ' + delay + 'ms'
                 : (n > 1 ? 'transform: translateY(0%); transition: none' : 'transform: none');
          return { ch: fin === ' ' ? '\u00a0' : fin, style: st, chars: chars.map(function (g) { return { ch: g === ' ' ? '\u00a0' : g }; }) };
        });
      })(),
      bgLayers: PROJECTS.map(function (p) { return { id: p.id, cls: p.id === (sel || hov || 'yaaaao') ? 'show' : '' }; }),
      cur: (function () { var i = PROJECTS.findIndex(function (p) { return p.id === sel; }); if (i < 0) i = 0; var p = PROJECTS[i]; var nx = PROJECTS[(i + 1) % PROJECTS.length];
        return { id: p.id, cat: p.cat, num: '(0' + (i + 1) + ')', title: p.title, role: p.role, year: p.year, kind: p.kind, line: p.line, who: p.who, tags: (p.tags || []).map(function (t) { return { t: t }; }),
          context: p.context || '[Context — who it was for, where and when.]', problem: p.problem || '[The problem — what was hard for the people involved.]',
          did: p.did || '[What I did — my part and the key decisions.]', outcome: p.outcome || '[Outcome — the result, ideally one number or one reaction.]', secs: caseSecs(p),
          nextTitle: nx.title, goNext: function () { self.pick(nx.id); } }; })(),
      hv: (function () { var p = PROJECTS.filter(function (x) { return x.id === userHov; })[0] || PROJECTS[0]; return { cat: p.cat, title: p.title, line: p.line, role: p.role, year: p.year, kind: p.kind, who: p.who, tags: (p.tags || []).map(function (t) { return { t: t }; }), tags2: (p.tags || []).slice(0, 2).map(function (t) { return { t: t }; }) }; })(),
      detailHidden: open ? 'false' : 'true',
      thumbId: sel || hov || 'yaaaao',
      indexList: PROJECTS.map(function (p, n) { return { num: '0' + (n + 1), title: p.title, hot: p.id === hov ? 'hot' : '', enter: function () { if (!self.state.selected && self.state.hover !== p.id) self.setState({ hover: p.id }); }, cls: p.id === sel ? 'on' : '', pick: function () { self.pick(p.id); } }; }),
      hoverPh: (hov && !open) ? 'show ph-' + hov : '',
      wmRef: this.wmRef,
      caseRef: this.caseRef,
      orbRef: this.orbRef, pgRef: this.pgRef,
      pgSecRef: this.pgSecRef, backRef: this.backRef, backShRef: this.backShRef, pgGridRef: this.pgGridRef,
      orbOn: function () { self.orbHot = 1; self.spin('pg', 'Playground'); }, orbOff: function () { self.orbHot = 0; },
      backOn: function () { self.backHot = 1; self.spin('st', 'Work'); }, backOff: function () { self.backHot = 0; },
      pgWord: wordReel('pg', 'Playground'), stWord: wordReel('st', 'Work'), pgTitle: wordReel('title', 'Playground'),
      spinTitle: function () { self.spin('title', 'Playground'); },
      openPg: function () {
        var x = '20%', y = '50%';
        try { var o = self.orbEl.getBoundingClientRect(), R = self.orbEl.closest('.root').getBoundingClientRect(); x = (o.left + o.width / 2 - R.left) + 'px'; y = (o.top + o.height / 2 - R.top) + 'px'; } catch (e) {}
        self.orbHot = 0; self.setState({ pgOpen: true, pgClosing: false, pgX: x, pgY: y }); requestAnimationFrame(function () { self.irisTo(true); }); clearTimeout(self.titleT); self.titleT = setTimeout(function () { self.spin('title', 'Playground'); }, 650);
      },
      closePg: self.lastClose = function () { if (self.state.pgClosing) return; self.backHot = 0; self.setState({ pgClosing: true }); self.irisTo(false, function () { if (self.irisAnim) self.irisAnim.cancel(); self.setState({ pgOpen: false, pgClosing: false }); }); },
      pgCls: (this.state.pgOpen ? 'on' : '') + (this.state.pgClosing ? ' closing' : ''),
      pgHidden: this.state.pgOpen ? 'false' : 'true',
      pgStyle: '--ox: ' + (this.state.pgX || '20%') + '; --oy: ' + (this.state.pgY || '50%'),
      secCls: 'sv-' + (this.props.secnav === 'b' ? 'b' : 'a') + (this.state.secOpen ? ' sd-open' : ''),
      secOpenAria: this.state.secOpen ? 'true' : 'false',
      toggleSec: function () { self.setState({ secOpen: !self.state.secOpen }); },
      secPct: this.state.pct || 0,
      secArc: 'stroke-dasharray: 257.6; stroke-dashoffset: ' + (257.6 * (1 - (this.state.pct || 0) / 100)).toFixed(1),
      secLabel: (function () { var S = caseSecs(curProject(sel)); return (S.filter(function (q) { return q.id === self.state.sec; })[0] || S[0]).label; })(),
      secItems: (function () { var S = caseSecs(curProject(sel)); var act = S.some(function (q) { return q.id === self.state.sec; }) ? self.state.sec : S[0].id; return S.map(function (q, n) { var on = act === q.id;
        var lw = self.measure ? self.measure(q.label) : q.label.length * 6.6;
        return { label: q.label, shape: q.shape, num: '0' + (n + 1), cls: on ? 'sel' : '', current: on ? 'true' : 'false', style: 'height: ' + (on ? Math.round(36 + 26 + lw + 10) : 36) + 'px',
        go: function () { var el = self.caseEl; if (!el) return; var t = el.querySelector('[data-sec="' + q.id + '"]'); if (!t) return;
          self.secLock = true; clearTimeout(self.secT); self.secT = setTimeout(function () { self.secLock = false; }, 900);
          self.setState({ sec: q.id, secOpen: false }); el.scrollTo({ top: t.offsetTop - 64, behavior: 'smooth' }); } }; }); })(),
      wmLetters: wmLetters,
      rootCls: (this.state.pgOpen ? 'pg-open ' : '') + (open ? 'is-open ' : '') + (this.state.nav && !open ? 'nav-open ' : '') + ((userHov && !open) ? 'has-hov ' : '') + (!open ? 'is-cycling ' : '') + 'v-' + ((this.props.variant === 'h' || this.props.variant === 'f') ? 'f v-h' : (this.props.variant || 'e')) + ' l-' + (this.props.layout || '1'),
      isOpen: open,
      stripLabel: selP ? selP.title + ' — ' + selP.facts.join(', ') : '',
      menuCls: this.state.menu ? 'menu-open' : '',
      menuExpanded: this.state.menu ? 'true' : 'false',
      toggleMenu: function () { self.setState({ menu: !self.state.menu }); },
      menu: PROJECTS.map(function (p) {
        return { title: p.title, year: p.year, color: p.tab, cls: p.id === sel ? 'on' : '', pick: function () { self.pick(p.id); } };
      }),
      tiles: tiles,
      hasTip: !!tip,
      tip: tip || { pos: '', num: '', title: '', year: '', kind: '', line: '', role: '' },
      projects: projects,
      clearHover: function () { if (self.state.hover) self.setState({ hover: null }); },
      toIndex: function () { if (window.AmbiLock) window.AmbiLock.sync(null); rememberProject(null); clearTimeout(self.runT); self.setState({ selected: null, hover: null, menu: false, cells: emptyCells(), reels: emptyReels(), run: false, entering: false }); }
    };
  }
}

window.__Home = Component;
