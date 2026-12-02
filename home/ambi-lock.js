/* ambi lock: a passcode layer for the ambi case study on amandawan.com.
   - opens when the visitor picks ambi (hooked from Home.pick) and closes on Back to home
   - stippled sphere of emoji (or letters & numbers), lit by one flashlight beam, searchable along its rim
   - code boxes move like bencho's one-time-code: caret stretch, check dip, staggered spring reject, goo merge on accept */
(function () {
  'use strict';
  var PASS = { dots: ['k:beijing', 'k:la', 'k:london', 'k:heart'], emoji: '🎂💙💚🎂', letters: '1111' };
  var GLY = {"beijing":["........................","........................","........................",".....##############.....","....################....","...##################...","########################","........................",".....##############.....",".....##############.....","....################....","...##################...","....##..#......#..##....","....##..#......#..##....","....##..#......#..##....","....##..#......#..##....","....##..#......#..##....","....##..#......#..##....","..#########..#########..","..########....########..","..########....########..","..########....########..","........................","........................"],"la":["........................","........................","........................","................###..##.","..................######","......#######.....###...",".....#########...#####..","....###########.#..##.#.","...#############....#...","....................#...","..###############...#...","...................##...",".#################.##...","...................##...",".######################.","........................","........................","....################....","........................","........................",".......##########.......","........................","........................","........................"],"london":["........................","...........##...........","...........##...........","..........####..........","..........####..........",".........######.........",".........######.........",".........##..##.........",".........#.##.#.........",".........#.#.##.........",".........#.##.#.........",".........##..##.........",".........######.........",".........######.........",".........##..##.........",".........######.........",".........######.........",".........##..##.........",".........######.........",".........######.........",".........##..##.........",".........######.........",".......##########.......","........########........"],"pill":["........................","........................","........................","..............####......",".............######.....","............##....##....","...........##......#....","..........###......#....","..........##......##....","..........#......###....","........#........##.....",".......###......##......","......######..###.......",".....########.##........",".....#########..........","....###########.........","....##########..........","....#########...........","....########............","....#######.............","......####..............","........................","........................","........................"],"wheel":["........................","...........###..........",".......##########.......","......############......",".....####......####.....","....###..........###....","...###............###...","..###..............###..","..###..............###..","..##.......##.......##..","..##......####......###.",".######################.",".######################.",".###......####......###.","..##.......##.......##..","..###......##......###..","..###......##......###..","...###.....##.....###...","....###....##....###....",".....####..##..#####....","......############......",".......##########.......","..........####..........","........................"],"law":["........................","...........##...........","...........###..........","...........##...........","...##################...","...##################...","....##.....##.....##....","....###....##.....###...","...#..#....##....#..#...","...#..#....##....#..#...","..#....#...##...#....#..","..#....#...##...#....#..",".########..##..########.",".########..##..########.","..######...##...######..","....##.....##.....##....","...........##...........","...........##...........","...........##...........","...........##...........",".......##########.......",".......##########.......","........................","........................"],"car":["........................","........................","........................","........................","........................","........................","........#########.......",".......##..##..##.......","......##...##...##......","......##...##....##.....",".....##############.....","..####################..",".######################.",".######################.",".####...#########...###.",".##.####.######.####.##.","..#.####.######.####.##.","....#####.......#####...","....####........####....",".....##..........##.....","........................","........................","........................","........................"],"moon":["........................","........................","........##..............","......###...............",".....####...............","....####................","...#####................","...#####................","..######................","..######................","..######................","..######................","..######................","..#######...............","..########..............","...########.............","...#########............","....###############.....",".....#############......","......###########.......","........#######.........","........................","........................","........................"],"shirt":["........................","........................",".......##......##.......",".....####......####.....","....######.....######...","..#########..#########..","..####################..","...##################...","...##################...","....################....","......############......","......############......","......############......","......############......","......############......","......############......","......############......","......############......","......############......","......############......","......############......","......############......","........................","........................"],"water":["........................","............#...........","...........##...........","..........####..........","..........####..........",".........######.........",".........######.........","........########........","........########........",".......##########.......","......############......","......#############.....",".....##############.....",".....##############.....","....################....","....################....","....################....",".....###.##########.....",".....####.#########.....","......####.########.....","......############......",".......##########.......",".........######.........","........................"],"bread":["........................","........................","....#####......#####....","...#######....#######...","..#####..#######..####..","..###.....####.....###..","..###..............###..","..###...............##..","..###..............###..","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##..............##...","...##################...","....################....","........................","........................"],"heart":["........................","........................","........................",".....#####.....#####....","...########..########...","..####################..","..####################..",".######################.",".######################.",".######################.","..####################..","..####################..","...##################...","....################....",".....##############.....","......############......",".......##########.......","........########........",".........######.........","..........####..........","...........###..........","...........##...........","........................","........................"],"eye":["........................","........................","........................","........................","........########........","......############......",".....##############.....","....################....","...####..######..####...","..###....######....###..","..##....###..###....##..","........###..###........",".........######.........","..##......####......##..","..###..............###..","...###............###...","....################....",".....##############.....","......############......","........########........","........................","........................","........................","........................"],"together":["........................",".....##..........##.....","....####........####....","....####.######.####....","....####.######.####....",".....##...####...###....","...........##...........","....#####.......#####...","...######......######...","...##################...","...##################...","...######......######...","...######......######...","...######......######...","...######......######...","....####........####....","....####........####....","....####........####....","....####........####....","....####........####....","....####........####....","....####........####....","........................","........................"]};
  var GCOL = { heart: '#e0443e', together: '#1fb08a', water: '#7fb6ff', la: '#f39a4b' };
  var GREL = { beijing: 'china home gate', la: 'los angeles sunset home', london: 'big ben uk clock', pill: 'medicine yaaaao', wheel: 'steering drive ambi', law: 'justice scales litigiven', car: 'drive ambi', moon: 'night 3am sleep', shirt: 'clothes aolab', water: 'drop', bread: 'food', heart: 'love feel', eye: 'look see', together: 'hands people love' };
  var BP = 2.6, BL = 4.4; /* braille: 2x4 dots per cell, cell pitch */
  var GB = {};
  function gbox(name) { if (GB[name]) return GB[name]; var x0 = 99, y0 = 99, x1 = -1, y1 = -1; GLY[name].forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row[x] === '#') { var px = (x >> 1) * BP + (x & 1), py = (y >> 2) * BL + (y & 3); if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } }); return (GB[name] = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }); }
  function bdots(name, fn) { GLY[name].forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row[x] === '#') fn((x >> 1) * BP + (x & 1), (y >> 2) * BL + (y & 3)); }); }
  function gsvg(name, color, px, r) { var b = gbox(name), s = '<svg width="' + px + '" height="' + px + '" viewBox="' + (b.cx - 15.6).toFixed(2) + ' ' + (b.cy - 15.6).toFixed(2) + ' 31.2 31.2" aria-hidden="true">'; bdots(name, function (x, y) { s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r || .5) + '" fill="' + color + '"/>'; }); return s + '</svg>'; }
  function keyHtml(ch, onLight) { if (ch.indexOf('k:') !== 0) return esc(ch); var n = ch.slice(2); return gsvg(n, onLight ? (GCOL[n] || '#231f20') : (GCOL[n] || '#fff'), onLight ? 30 : 22, onLight ? .4 : .62); }
  function keyName(ch) { return ch.indexOf('k:') === 0 ? ch.slice(2) : ch; }
  var EMO = '😂 joy laugh tears;❤️ red heart love;🤣 rofl laugh;👍 thumbs up yes;😭 cry sob;🙏 pray thanks please;😘 kiss;🥰 love hearts;😍 heart eyes love;😊 blush smile;🎉 party tada celebrate;😁 grin;💕 hearts love;🥺 pleading;😅 sweat smile;🔥 fire hot lit;🤦 facepalm;🤷 shrug;🙄 eye roll;😆 laugh;🤗 hug;😉 wink;🎂 birthday cake|dessert sweet party;🍰 shortcake cake slice|dessert sweet;🧁 cupcake cake|dessert sweet;🤔 think;👏 clap;🙂 slight smile;😳 flushed;🥳 party face;😎 cool sunglasses;👌 ok;💜 purple heart;😔 pensive sad;💪 muscle strong;✨ sparkles;💖 sparkle heart;👀 eyes look;😋 yum tasty;😏 smirk;😢 cry tear;👉 point right;😩 weary;💯 hundred;🌹 rose flower;💞 hearts;🎈 balloon;💙 blue heart;😃 smile;😡 angry mad;💐 bouquet flowers;😜 wink tongue;🙈 see no evil monkey;🤞 fingers crossed luck;😄 smile;🤤 drool;🙌 raise hands;🤪 zany crazy;😀 grin;💋 kiss lips;💀 skull dead;👇 point down;💔 broken heart;😌 relieved;🤩 star struck;🙃 upside down;😬 grimace;😱 scream;😴 sleep zzz|night moon;🤭 giggle;😐 neutral;🌞 sun face;😒 unamused;😇 angel halo;🌸 cherry blossom flower;😈 devil;🎶 music notes;✌️ peace victory;🎊 confetti party;🥵 hot;😞 disappointed;💚 green heart;☀️ sun sunny;🖤 black heart;💰 money bag;😚 kiss;👑 crown king queen;🎁 gift present;💥 boom;🙋 raise hand;😑 expressionless;🥴 woozy;👈 point left;✅ check done yes;👋 wave hi bye;🤢 nausea sick;🌟 star glow|night;😥 sad relieved;🌈 rainbow;💛 yellow heart;😝 tongue;😫 tired;😲 astonished;🌻 sunflower flower;🤯 mind blown;💃 dance;👊 fist bump;🏃 run;😕 confused;⚡ zap lightning;☕ coffee;🍀 clover luck;💦 sweat drops water;⭐ star|night;🦋 butterfly;🤨 raised eyebrow;🌺 hibiscus flower;😹 cat laugh;🤘 rock;🌷 tulip flower;💝 heart gift;🤝 handshake deal;🐰 bunny rabbit;😓 sweat;💘 cupid heart;🍻 beers cheers;😟 worried;🧐 monocle;🤠 cowboy;😻 cat heart eyes;🌙 crescent moon|night sleep dark star;🌕 full moon|night;🌑 new moon|night dark;🌛 quarter moon face|night;🌝 full moon face|night;🙊 speak no evil monkey;🧡 orange heart;🤡 clown;🤫 shush quiet secret;🌼 blossom flower;🥂 champagne cheers;😷 mask;🤓 nerd;🥶 cold freeze;😶 no mouth;🎵 music note;🤑 money mouth;🍪 cookie biscuit|dessert sweet snack;🥠 fortune cookie|dessert luck;🔑 key|lock unlock secret password;🐳 spouting whale|ocean sea;🐋 whale|ocean sea;🐬 dolphin|ocean sea whale;🍳 cooking egg pan;🧑‍🍳 cook chef;👩‍🍳 cook chef woman;👨‍🍳 cook chef man;🥘 paella cooking;🍲 stew pot cooking;🔒 lock locked|key secure;🔓 unlock open|key;🗝️ old key antique|lock secret;🔐 locked with key|lock secure secret;🐶 dog puppy;🐱 cat kitten;🦊 fox;🐼 panda;🐸 frog;🦄 unicorn;🍕 pizza;🍓 strawberry;🍑 peach;🍉 watermelon;🍜 noodles ramen;🍣 sushi;🌊 wave ocean water|sea;🌍 globe earth world;🚀 rocket launch;✏️ pencil design;🎨 art palette design;📷 camera photo;💻 laptop computer;📱 phone mobile;🎧 headphones music;🎮 game controller;🏆 trophy win;💎 gem diamond;🧩 puzzle;🪐 planet saturn space;☁️ cloud;❄️ snowflake snow cold;🍵 tea matcha;🧋 boba bubble tea;🥟 dumpling;🐉 dragon;🏮 lantern;🌱 seedling plant;🍄 mushroom;🐝 bee;🐙 octopus|ocean sea;🦀 crab|ocean sea;🍋 lemon;🥑 avocado;🍩 donut|dessert sweet;🍦 ice cream|dessert sweet;🎹 piano keys;🎸 guitar;🎬 film clapper movie;📚 books read;💡 idea bulb;🧠 brain;🫶 heart hands;🪄 magic wand';
  var KEY = 'amw-ambi-unlocked';

  var isOpenNow = false;
  function unlocked() { return isOpenNow; }
  function remember() { isOpenNow = true; }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var seg = function (s) { try { return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s || ''), function (x) { return x.segment; }); } catch (e) { return Array.from(s || ''); } };
  var norm = function (s) { return s.replace(/️/g, '').toUpperCase(); };

  /* ---------- markup ---------- */
  var MAN = ['......###......', '......###......', '...............', '.....#####.....', '....#######....', '....#.###.#....', '....#.###.#....', '......###......', '......#.#......', '......#.#......', '......#.#......', '......#.#......', '...............'];
  var PAIR = ['.....##.##.....', '.....#####.....', '......###......', '.......#.......', '..##.......##..', '..##.......##..', '...............', '.####.....####.', '.#############.', '.####.....####.', '.####.....####.', '.#..#.....#..#.', '#....#...#....#'];
  var pix = function (rows) { return rows.map(function (r) { return r.split('').map(function (c) { return c === '#' ? '<i class="on" style="transition-delay:' + Math.round(Math.random() * 320) + 'ms"></i>' : '<i></i>'; }).join(''); }).join(''); };
  var lockSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path class="al-shackle" d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  var root = document.createElement('div');
  root.className = 'al';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'ambi is private');
  root.innerHTML =
    '<div class="al-bg"></div><div class="al-grain"></div>' +
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="al-goo" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="4"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -12"/></filter></svg>' +
    '<button class="al-back" data-a="back">← Back to home</button><h2 class="al-name">ambi</h2>' +
    '<div class="al-col">' +
      '<div class="al-sph" data-r="sph"><canvas width="640" height="640" aria-label="Sphere of keys. Drag to spin, click a key to place it."></canvas>' +
        '<svg class="al-arc" viewBox="0 0 320 320" aria-hidden="true"><path data-r="arcBand" class="band"/><path data-r="arcIn"/><path data-r="arcOut"/></svg>' +
        '<div class="al-gl" data-r="gl" aria-hidden="true"></div>' +
        '<input class="al-q" data-r="q" aria-label="Search the sphere" autocomplete="off" spellcheck="false">' +
        '<button class="al-sbtn" data-r="sbtn" data-a="sopen" aria-label="Search keys"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg><span class="al-slab">Search keys</span></button>' +
        '<button class="al-sx hidden" data-r="sx" data-a="sx" tabindex="-1" aria-label="Clear search"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 8.5 7 7m0-7-7 7" stroke="#2a2a2a" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        '<div class="al-res hidden" data-r="res"><div class="al-hl" data-r="hl"><button class="al-kc" data-a="use" tabindex="-1" aria-label="Add to the next box (Return)"><span>Add</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="m9 11-4 4 4 4"/></svg></button></div><ul data-r="resl" role="listbox" aria-label="Matches"></ul></div>' +
        '<p class="al-cap" data-r="cap" aria-live="polite"></p>' +
      '</div>' +
      '<div class="al-key">' +
        '<div class="al-row" data-r="row">' +
          '<div class="al-swrap"><button class="al-sw" data-a="sw" aria-haspopup="true" aria-expanded="false" data-r="sw">🙂</button>' +
          '<div class="al-menu" data-r="menu" role="menu"><i class="al-mhl" data-r="mhl"></i><button role="menuitemradio" data-cs="dots"><span class="al-mi">' + gsvg('heart', 'currentColor', 16, .55) + '</span><span class="al-mt">Icons</span></button><button role="menuitemradio" data-cs="emoji"><span class="al-mi">🙂</span><span class="al-mt">Emoji</span></button><button role="menuitemradio" data-cs="letters"><span class="al-mi">Aa</span><span class="al-mt">Letters &amp; numbers</span></button></div></div>' +
          '<button class="al-cx" data-r="cx" data-a="cx" tabindex="-1" aria-label="Clear passcode"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 8.5 7 7m0-7-7 7" stroke="#2a2a2a" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
          '<div class="al-fig" role="img" data-r="sig" aria-label="Locked"><div class="al-lamp red lit" data-r="lr">' + pix(MAN) + '</div><div class="al-lamp green" data-r="lg">' + pix(PAIR) + '</div></div>' +
          '<div class="al-goo" data-r="goo"></div><div data-r="slots"></div><i class="al-caret" data-r="caret"></i>' +
          '<input class="al-code" data-r="code" aria-label="Passcode" autocomplete="one-time-code" spellcheck="false">' +
          '<form class="al-req" data-r="mail" novalidate aria-label="Ask Amanda for a key">' +
            '<div class="al-req-mail" data-r="mailf"><label class="al-lab" for="al-email">Your email</label><div class="al-fld"><div class="al-ghost" data-r="ghost" aria-hidden="true"></div><input type="email" id="al-email" data-r="email" autocomplete="email"><button type="button" class="al-ex" data-r="ex" data-a="ex" tabindex="-1" aria-label="Clear email"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 8.5 7 7m0-7-7 7" stroke="#f5f5f3" stroke-width="1.8" stroke-linecap="round"/></svg></button></div></div>' +
            '<div class="al-doms" data-r="sug" role="listbox" aria-label="Email suggestions"></div>' +
            '<textarea data-r="note" rows="1" placeholder="Add a note (optional)" aria-label="Note to Amanda"></textarea>' +
            '<div class="al-from hidden" data-r="from" aria-label="Who this is from"></div>' +
            '<div class="al-linkin hidden" data-r="linkin"><input data-r="link" placeholder="Your LinkedIn or website" aria-label="Your LinkedIn or website" inputmode="url" autocomplete="url"><button type="button" class="al-lok" data-a="linkok" aria-label="Add link"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></button></div>' +
            '<div class="al-req-bar">' +
            '<div class="al-addw"><button type="button" class="al-add" data-r="add" aria-expanded="false" aria-label="Add who you are"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>' +
            '<div class="al-opts" data-r="opts" role="menu"><button type="button" role="menuitem" class="al-opt" data-a="optlink" tabindex="-1"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>Link</button><button type="button" role="menuitem" class="al-opt" data-a="optimg" tabindex="-1"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>Photo</button></div>' +
            '<input type="file" accept="image/*" data-r="file" hidden></div>' +
            '<span class="al-req-count" data-r="count"></span><button class="al-send off" data-r="send" aria-label="Send" aria-disabled="true"><svg class="ar" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></button></div>' +
          '</form>' +
          '<div class="al-done" data-r="done"><svg class="dck" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span data-r="donet">Unlocked</span></div>' +
        '</div>' +
        '<div class="al-foot" data-r="foot"><p class="al-hint" data-r="hint" aria-live="polite">Enter the key Amanda gave you</p>' +
        '<button class="al-ask" data-a="ask" data-r="ask">No key? Ask Amanda →</button></div>' +
      '</div>' +
    '</div>' +
    '<div class="al-sum"><p class="al-line">ambi is private for now.</p><div class="al-motif"></div><p class="al-who">As lead designer, October 2026</p><ul class="al-tags"><li>Product design</li><li>CES launch</li></ul></div>' +
    '<p class="al-demo" data-r="demo"></p>';
  var R = {}; root.querySelectorAll('[data-r]').forEach(function (el) { R[el.getAttribute('data-r')] = el; });
  var canvas = root.querySelector('canvas'), g = canvas.getContext('2d');

  /* ---------- state ---------- */
  var st = { open: false, cs: 'dots', code: [], focused: false, phase: 'idle', mode: 'code', query: '', idx: 0, sFocus: false, hoverI: -1, menu: false };
  var pass = function () { return st.cs === 'dots' ? PASS.dots.slice() : seg(PASS[st.cs]); };

  /* ---------- items + search ---------- */
  var sets = {};
  function items() {
    if (sets[st.cs]) return sets[st.cs];
    var list;
    if (st.cs === 'dots') { list = []; for (var rp = 0; rp < 3; rp++) Object.keys(GLY).forEach(function (n) { list.push({ ch: 'k:' + n, name: n, rel: GREL[n] || '' }); }); }
    else if (st.cs === 'letters') { var w = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']; list = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (c) { return { ch: c, name: c.toLowerCase(), rel: '' }; }).concat(w.map(function (n, i) { return { ch: String(i), name: n + ' ' + i, rel: '' }; })); }
    else list = EMO.split(';').map(function (s) { var t = s.trim(), k = t.indexOf(' '), p = t.slice(k + 1).split('|'); return { ch: t.slice(0, k), name: p[0], rel: p[1] || '' }; });
    var N = list.length, out = [];
    var pts = []; for (var i = 0; i < N; i++) { var y = 1 - (i + .5) * 2 / N; pts.push({ y: y, th: i * 2.39996 }); }
    pts.sort(function (a, b) { return Math.abs(a.y) - Math.abs(b.y); });
    pts.forEach(function (p, i) { var r = Math.sqrt(1 - p.y * p.y); var it = list[i]; out.push({ ch: it.ch, name: it.name, rel: it.rel, x: r * Math.cos(p.th), y: p.y, z: r * Math.sin(p.th) }); });
    return (sets[st.cs] = out);
  }
  function search(q) {
    var terms = (q || '').trim().toLowerCase().split(/\s+/).filter(Boolean), ex = [], rl = [];
    if (!terms.length) return { exact: ex, related: rl, all: [] };
    var seen = {};
    items().forEach(function (it, i) {
      if (seen[it.ch]) return;
      var hit = function (ws) { return terms.every(function (t) { return ws.some(function (x) { return x.indexOf(t) === 0; }); }); };
      if (hit(it.name.split(' ')) || it.ch.toLowerCase() === terms.join(' ')) { ex.push(i); seen[it.ch] = 1; }
      else if (it.rel && hit(it.rel.split(' '))) { rl.push(i); seen[it.ch] = 1; }
    });
    return { exact: ex, related: rl, all: ex.concat(rl) };
  }

  /* ---------- stippled sphere ---------- */
  var DOTS = []; (function () { var N = 5200; for (var i = 0; i < N; i++) { var y = 1 - (i + .5) * 2 / N, r = Math.sqrt(1 - y * y), th = i * 2.39996 + Math.sin(i * 12.9898) * .2; DOTS.push({ x: r * Math.cos(th), y: y, z: r * Math.sin(th), k: (Math.sin(i * 78.233) * 43758.5) % 1 }); } })();
  var spin = { px: 0, py: 0, vx: 0, vy: 0, auto: 1 };
  var rot = { x: -.28, y: 0 }, target = null, drag = null, dragMoved = false, over = false, lightT = null, L = { x: 160, y: 160 }, proj = [], RS = 132, C = 160;
  function project(p, cx, sx, cy, sy) {
    var x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy;
    var y2 = p.y * cx - z1 * sx, z2 = p.y * sx + z1 * cx;
    var f = 1 / (1 - z2 * .22);
    return { x: C + x1 * RS * f, y: C - y2 * RS * f, z: z2, f: f };
  }
  function draw(now) {
    var cx = Math.cos(rot.x), sx = Math.sin(rot.x), cy = Math.cos(rot.y), sy = Math.sin(rot.y);
    g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 320, 320);
    var t = now / 1000;
    var bgG = g.createRadialGradient(C, C, RS * .2, C, C, RS * 1.12); bgG.addColorStop(0, 'rgba(8,8,8,.62)'); bgG.addColorStop(.86, 'rgba(8,8,8,.5)'); bgG.addColorStop(1, 'rgba(8,8,8,0)');
    g.globalAlpha = 1; g.fillStyle = bgG; g.beginPath(); g.arc(C, C, RS * 1.12, 0, 6.283); g.fill();
    g.fillStyle = '#fff';
    for (var i = 0; i < DOTS.length; i++) {
      var d = DOTS[i], p = project(d, cx, sx, cy, sy);
      if (p.z < -.02) continue;
      var ddx = p.x - L.x, ddy = p.y - L.y, beam = Math.exp(-(ddx * ddx + ddy * ddy) / 5408);
      var nx = (p.x - C) / RS, ny = (p.y - C) / RS, lam = Math.max(0, -.45 * nx - .55 * ny + .7 * p.z);
      var rim = Math.pow(1 - p.z, 2.2);
      if (d.ph === undefined) d.ph = Math.acos(Math.max(-1, Math.min(1, d.y))) * 16;
      var ring = .7 + .3 * Math.sin(d.ph - t * .5);
      // light lives where the beam / selection is; the rim falls off into the dark instead of drawing an outline
      var a = (.2 + .45 * lam * ring + .8 * beam) * (d.k > .35 ? 1 : .45) * (.18 + .82 * Math.min(1, p.z / .4));
      if (d.k > .5 + .45 * lam + .5 * beam) continue;
      g.globalAlpha = Math.min(1, a);
      var s = .75 + .6 * beam;
      g.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    var its = items(), sr = lq() ? search(lq()) : null, cur = sr && sr.all[st.idx];
    var ex = {}, rl = {}; if (sr) { sr.exact.forEach(function (i) { ex[i] = 1; }); sr.related.forEach(function (i) { rl[i] = 1; }); }
    proj = [];
    g.textAlign = 'center'; g.textBaseline = 'middle';
    var lit = [];
    for (var j = 0; j < its.length; j++) {
      var q = project(its[j], cx, sx, cy, sy); proj.push(q);
      var qd = Math.hypot(q.x - C, q.y - C); q.edge = Math.max(0, Math.min(1, (RS - 12 - qd) / 12));
      if (q.z < .05 || q.edge <= 0) { if (q.z > .05 && !(sr && !(ex[j] || rl[j]))) { g.globalAlpha = .12 * Math.min(1, q.z / .4); g.beginPath(); g.arc(q.x, q.y, .9, 0, 6.283); g.fill(); } continue; }
      var dl2 = Math.hypot(q.x - L.x, q.y - L.y), b = Math.exp(-dl2 * dl2 / (2 * 40 * 40));
      var isCur = j === cur, isHov = j === st.hoverI, isMatch = ex[j] || rl[j];
      if (sr && !isMatch) { g.globalAlpha = .18; g.fillRect(q.x - .9, q.y - .9, 1.8, 1.8); continue; }
      if (st.cs === 'dots' || b > .5 || isCur || isHov || (sr && isMatch)) lit.push({ j: j, q: q, b: b, cur: isCur, hov: isHov, rel: !!rl[j] });
      else { g.globalAlpha = .55 + .4 * q.z; g.beginPath(); g.arc(q.x, q.y, 1.5, 0, 6.283); g.fill(); }
    }
    lit.sort(function (a, b) { return a.q.z - b.q.z; });
    lit.forEach(function (o) {
      var size = (st.cs === 'emoji' ? 17 : 17) * o.q.f * (o.cur ? 1.55 : o.hov ? 1.7 : 1);
      g.globalAlpha = (o.cur || o.hov ? 1 : 0) + (o.cur || o.hov ? 0 : o.q.edge) * (st.cs === 'dots' && !sr ? Math.min(1, .28 + .45 * o.q.z + 1.1 * o.b) : Math.max(.35, Math.min(1, (o.b - .3) * 1.8)) * (o.rel ? .6 : 1));
      g.font = (st.cs === 'emoji' ? '400 ' : '500 ') + size.toFixed(1) + 'px "Source Sans 3", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
      g.fillStyle = '#fff';
      var chh = its[o.j].ch;
      if (chh.indexOf('k:') === 0) { var gn = chh.slice(2), gb = gbox(gn), sc = size * 1.45 / 31, x0 = o.q.x - gb.cx * sc, y0 = o.q.y - gb.cy * sc, lit2 = o.cur || o.hov || o.b > .65; g.fillStyle = lit2 ? (GCOL[gn] || '#fffef7') : '#fff'; bdots(gn, function (x, y) { g.fillRect(x0 + x * sc - sc * .4, y0 + y * sc - sc * .4, sc * .8, sc * .8); }); g.fillStyle = '#fff'; }
      else g.fillText(chh, o.q.x, o.q.y + (st.cs === 'emoji' ? 1 : 0));
      if (o.cur) { g.globalAlpha = .85; g.strokeStyle = '#fff'; g.lineWidth = 1; g.setLineDash([1.2, 3.2]); g.beginPath(); g.arc(o.q.x, o.q.y, size * (chh.indexOf('k:') === 0 ? 1.02 : .9) + 6, 0, 6.283); g.stroke(); g.setLineDash([]); }
    });
    g.globalAlpha = 1;
  }
  function focusItem(i) { var p = items()[i]; if (!p) return; var ty = Math.atan2(-p.x, p.z), tx = Math.asin(Math.max(-1, Math.min(1, p.y))); ty = ty + 2 * Math.PI * Math.round((rot.y - ty) / (2 * Math.PI)); target = { x: Math.max(-1.2, Math.min(1.2, tx)), y: ty }; spin.vx = spin.vy = spin.px = spin.py = 0; }
  function canvasXY(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 320, y: (e.clientY - r.top) / r.height * 320 }; }
  function nearest(pt) { var best = -1, bd = 16; proj.forEach(function (q, i) { if (q.z < .1) return; var d = Math.hypot(q.x - pt.x, q.y - pt.y); if (d < bd) { bd = d; best = i; } }); return best; }
  canvas.addEventListener('pointerdown', function (e) {
    if (st.query) return;
    drag = { x: e.clientX, y: e.clientY }; dragMoved = false; target = null;
    try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
    spin.vx = spin.vy = 0; spin.px = spin.py = 0; spin.auto = 0;
    var mv = function (ev) { var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true; drag = { x: ev.clientX, y: ev.clientY }; spin.py += dx * .008; spin.px += dy * .008; };
    var up = function () { drag = null; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); setTimeout(function () { dragMoved = false; }, 0); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  });
  canvas.addEventListener('wheel', function (e) { if (st.query) return; e.preventDefault(); target = null; spin.auto = 0; spin.py += e.deltaX * .004; spin.px += e.deltaY * .004; }, { passive: false });
  canvas.addEventListener('mouseenter', function () { over = true; });
  canvas.addEventListener('mousemove', function (e) { var p = canvasXY(e); lightT = p; var n = nearest(p); if (n !== st.hoverI) { st.hoverI = n; caption(); } canvas.style.cursor = st.query ? 'default' : (n >= 0 ? 'pointer' : 'grab'); });
  canvas.addEventListener('mouseleave', function () { over = false; lightT = null; st.hoverI = -1; caption(); });
  canvas.addEventListener('click', function (e) { if (dragMoved) return; var n = nearest(canvasXY(e)); if (n >= 0) insert(items()[n].ch); });
  function caption() {
    var its = items(), sr = lq() ? search(lq()) : null, i = st.hoverI >= 0 ? st.hoverI : (sr && sr.all[st.idx] != null ? sr.all[st.idx] : -1);
    R.cap.textContent = i >= 0 ? (its[i].ch.indexOf('k:') === 0 ? its[i].name : its[i].ch + '  ' + its[i].name) : ''; R.cap.style.opacity = i >= 0 ? 1 : 0;
  }

  /* ---------- search along the rim ---------- */
  var mctx = document.createElement('canvas').getContext('2d');
  var meas = function (t) { mctx.font = '400 11px "Source Sans 3", sans-serif'; return mctx.measureText(t).width; };
  var sb = { len: 0, t: 0, from: 0, t0: 0, raf: 0, ready: false };
  function sbStep(now) {
    var k = Math.min(1, (now - sb.t0) / 520), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    sb.len = sb.from + (sb.t - sb.from) * e; sb.raf = 0; paintSearch();
    if (k < 1) sb.raf = requestAnimationFrame(sbStep);
  }
  function paintSearch() {
    var sr = search(lq()), m = sr.all;
    var LEN = 210, ra = 158, A = Math.PI * 0.98, BW = 15;
    var want = sb.ready ? LEN : 0;
    if (sb.t !== want) { sb.from = sb.len; sb.t = want; sb.t0 = performance.now(); if (!sb.raf) sb.raf = requestAnimationFrame(sbStep); }
    var len = sb.len, open = len > 1;
    var INK = '#fff', MUTE = 'rgba(255,255,255,.55)';
    var icon = { html: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" style="display:block"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>', at: 0, fs: 12, c: INK };
    var cnt = st.query ? seg((m.length ? (st.idx + 1) + ' / ' + m.length : 'no match')).map(function (c) { return { ch: c, w: meas(c) * .95 + 1.5, fs: 10.5, c: 'rgba(255,255,255,.6)' }; }) : [];
    var txt = seg(st.query || '').map(function (c) { return { ch: c, w: meas(c) * 1.16 + 1.1, fs: 13, c: INK }; });
    var ph = (!st.query && !st.sFocus) ? seg('Search keys').map(function (c) { return { ch: c, w: meas(c) * 1.16 + 1.1, fs: 13, c: MUTE }; }) : [];
    var car = st.sFocus ? [{ ch: '|', w: 5, fs: 14, c: INK, cls: 'al-blink' }] : [];
    var wOf = function (a) { return a.reduce(function (n, r) { return n + r.w; }, 0); };
    var T0 = 15, endPad = st.query ? 15 + 8 + 10 : 15;
    var room = LEN - T0 - endPad - wOf(car) - wOf(cnt) - (cnt.length ? 10 : 0);
    if (st.query && wOf(txt) > room) { var ell = { ch: '…', w: meas('…') + 4, fs: 13, c: INK }; while (txt.length && wOf(txt) + ell.w > room) txt.shift(); txt.unshift(ell); }
    var t1 = A, t2 = A + Math.max(len, .01) / ra;
    var P = function (t, r) { r = r || ra; return [C + r * Math.cos(t), C + r * Math.sin(t)]; };
    var f = function (v) { return v.toFixed(2); };
    var a1 = P(t1), a2 = P(t2);
    R.arcBand.setAttribute('d', 'M' + f(a1[0]) + ' ' + f(a1[1]) + 'A' + ra + ' ' + ra + ' 0 0 1 ' + f(a2[0]) + ' ' + f(a2[1]));
    var ro = ra + BW - 3.5, ri = ra - BW + 3.5, cr = BW - 3.5, o1 = P(t1, ro), o2 = P(t2, ro), i1 = P(t1, ri), i2 = P(t2, ri);
    R.arcOut.setAttribute('d', 'M' + f(o1[0]) + ' ' + f(o1[1]) + 'A' + ro + ' ' + ro + ' 0 0 1 ' + f(o2[0]) + ' ' + f(o2[1]) + 'A' + cr + ' ' + cr + ' 0 0 1 ' + f(i2[0]) + ' ' + f(i2[1]) + 'A' + ri + ' ' + ri + ' 0 0 0 ' + f(i1[0]) + ' ' + f(i1[1]) + 'A' + cr + ' ' + cr + ' 0 0 1 ' + f(o1[0]) + ' ' + f(o1[1]) + 'Z');
    R.arcIn.setAttribute('d', '');
    R.arcOut.classList.toggle('on', len > LEN * .6); R.arcOut.classList.toggle('foc', st.sFocus);
    var runs = [], acc = T0;
    txt.concat(car, ph).forEach(function (r) { r.at = acc + r.w / 2; acc += r.w; runs.push(r); });
    var full = len > LEN - 2, cs = LEN - endPad - wOf(cnt);
    cnt.forEach(function (r) { r.at = cs + r.w / 2; cs += r.w; });
    var show = (sb.ready ? [icon] : []).concat(runs.filter(function (r) { return r.at + 4 < len - 6; }), full ? cnt : []);
    R.gl.innerHTML = show.map(function (r) { var th = t1 + r.at / ra, p = P(th); return '<span class="' + (r.cls || '') + '" style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px;transform:translate(-50%,-50%) rotate(' + (th * 180 / Math.PI + 90).toFixed(1) + 'deg);font-size:' + r.fs + 'px;color:' + r.c + '">' + (r.html || esc(r.ch)) + '</span>'; }).join('');
    var SX = !!st.query && full;
    if (SX) { var tx = t2, px = P(tx); R.sx.style.left = px[0].toFixed(1) + 'px'; R.sx.style.top = px[1].toFixed(1) + 'px'; R.sx.style.transform = 'translate(-50%,-50%) rotate(' + (tx * 180 / Math.PI + 90).toFixed(1) + 'deg)'; }
    R.sx.classList.toggle('hidden', !SX);
    var sp0 = P(A); R.sbtn.style.left = sp0[0].toFixed(1) + 'px'; R.sbtn.style.top = sp0[1].toFixed(1) + 'px';
    R.sbtn.classList.toggle('gone', open || st.sFocus);
    var tm = A + LEN / 2 / ra, mid = P(tm); R.q.style.left = (mid[0] - LEN / 2) + 'px'; R.q.style.top = (mid[1] - 15) + 'px'; R.q.style.width = LEN + 'px'; R.q.style.transform = 'rotate(' + (tm * 180 / Math.PI + 90).toFixed(1) + 'deg)';
    R.q.style.pointerEvents = sb.ready ? '' : 'none';
    R.q.disabled = st.mode !== 'code' || st.phase === 'ok';
    if (!m.length) { R.res.classList.add('hidden'); R.resl.innerHTML = ''; R.resl.removeAttribute('data-q'); } else {
      var its = items();
      var row = function (i, n) { var on = n === st.idx; return '<li class="r' + (on ? ' on' : '') + '" role="option" id="al-o' + n + '" aria-selected="' + on + '" data-n="' + n + '"><span class="e">' + keyHtml(its[i].ch, false) + '</span><span class="nm">' + esc(its[i].name) + '</span></li>'; };
      var html = (sr.exact.length ? '<li class="h" role="presentation">' + sr.exact.length + (sr.exact.length === 1 ? ' match' : ' matches') + '</li>' + sr.exact.map(function (i, n) { return row(i, n); }).join('') : '') +
        (sr.related.length ? '<li class="h" role="presentation">' + sr.related.length + ' related</li>' + sr.related.map(function (i, n) { return row(i, sr.exact.length + n); }).join('') : '');
      var wasHidden = R.res.classList.contains('hidden'), sameList = R.resl.getAttribute('data-q') === lq();
      if (!sameList) { R.resl.innerHTML = html; R.resl.setAttribute('data-q', lq()); }
      else R.resl.querySelectorAll('.r').forEach(function (li) { var on = +li.getAttribute('data-n') === st.idx; li.classList.toggle('on', on); li.setAttribute('aria-selected', on); });
      R.res.classList.remove('hidden'); R.q.setAttribute('aria-activedescendant', 'al-o' + st.idx);
      var onEl = R.resl.querySelector('.on');
      if (onEl) { R.hl.style.transition = (wasHidden || !sameList) ? 'none' : ''; R.hl.style.transform = 'translateY(' + onEl.offsetTop + 'px)'; void R.hl.offsetWidth; R.hl.style.transition = ''; onEl.scrollIntoView({ block: 'nearest' }); }
    }
    R.sph.classList.toggle('still', !!st.query);
    caption();
  }
  function lq() { return st.query || st.keep || ''; }
  function selectMatch(n) { var m = search(lq()).all; if (m[n] == null) return; st.idx = n; focusItem(m[n]); paintSearch(); }
  R.res.addEventListener('mousedown', function (e) { e.preventDefault(); });
  R.res.addEventListener('click', function (e) {
    var m = search(lq()).all, its = items();
    var r = e.target.closest('.r'); if (!r) return; var n = +r.getAttribute('data-n');
    if (n !== st.idx) selectMatch(n);
  });
  R.q.addEventListener('input', function () { st.query = R.q.value; st.keep = ''; st.idx = 0; var m = search(st.query).all; if (m.length) focusItem(m[0]); paintSearch(); });
  R.q.addEventListener('focus', function () { st.sFocus = true; closeMenu(); paintSearch(); });
  R.q.addEventListener('blur', function () { st.sFocus = false; paintSearch(); });
  R.q.addEventListener('keydown', function (e) {
    var m = search(lq()).all;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (m.length) selectMatch((st.idx + (e.key === 'ArrowDown' ? 1 : -1) + m.length) % m.length); }
    else if (e.key === 'Enter') { e.preventDefault(); if (m[st.idx] != null) pick(items()[m[st.idx]].ch); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (!st.query) { if (st.keep) { st.keep = ''; st.idx = 0; paintSearch(); return; } R.q.blur(); return; } R.q.value = ''; st.query = ''; st.idx = 0; paintSearch(); }
  });

  /* ---------- code boxes (bencho one-time-code motion) ---------- */
  var CW = 44, GAP = 8, H = 52;
  var cells = [], slots = [], caret = { x: sp(22), sx: 1 }, lastCaretX = 22;
  function sp(v) { return { x: v, v: 0, t: v, k: 420, d: 30 }; }
  function step(s, dt) { for (var n = 0; n < 4; n++) { var h = dt / 4, a = s.k * (s.t - s.x) - s.d * s.v; s.v += a * h; s.x += s.v * h; } }
  function rowW() { return pass().length * (CW + GAP) - GAP; }
  function buildCells() {
    var n = pass().length;
    R.goo.innerHTML = ''; R.slots.innerHTML = ''; cells = []; slots = [];
    for (var i = 0; i < n; i++) {
      var c = document.createElement('span'); c.className = 'al-cell'; R.goo.appendChild(c);
      cells.push({ el: c, x: sp(i * (CW + GAP)), w: sp(CW), h: sp(H), s: sp(1), r: sp(8) });
      var sl = document.createElement('span'); sl.className = 'al-slot'; R.slots.appendChild(sl); slots.push(sl);
    }
    R.row.style.width = rowW() + 'px';
    R.code.style.width = rowW() + 'px';
    layout();
  }
  var RW = 340;
  function reqH() { return Math.max(H, R.mail.offsetHeight || H); }
  function layout() {
    var n = cells.length, W = rowW(), mid = W / 2;
    R.goo.classList.toggle('flat', st.mode === 'mail');
    cells.forEach(function (c, i) {
      c.s.t = 1; c.h.t = H; [c.x, c.w, c.r, c.h].forEach(function (s) { s.k = 420; s.d = 30; });
      if (st.mode === 'mail') { c.x.t = mid - RW / 2; c.w.t = RW; c.h.t = st.mstage === 'open' ? reqH() : H; c.r.t = st.mstage === 'open' ? 24 : 26; [c.x, c.w, c.r].forEach(function (s) { s.k = 260; s.d = 32.2; }); c.h.k = 230; c.h.d = 30.3; }
      else if (st.phase === 'ok') { c.x.t = 0; c.w.t = W; c.r.t = 26; [c.x, c.w, c.r].forEach(function (s) { s.k = 160; s.d = 25.3; }); }
      else if (st.phase === 'sent') { c.x.t = mid - RW / 2; c.w.t = RW; c.h.t = H; c.r.t = 26; }
      else { c.x.t = i * (CW + GAP); c.w.t = CW; c.r.t = 8; }
    });
  }
  function paintSlots() {
    var L = pass().length;
    slots.forEach(function (sl, i) {
      var ch = st.code[i] || '', cur = sl.getAttribute('data-ch') || '';
      if (ch !== cur) { sl.setAttribute('data-ch', ch); sl.innerHTML = ch ? '<span>' + keyHtml(ch, false) + '</span>' : ''; }
      sl.classList.toggle('no', st.phase === 'no');
      sl.style.opacity = (st.mode === 'mail' || st.phase === 'ok' || st.phase === 'sent' || st.phase === 'merge') ? 0 : 1;
    });
    var act = st.mode === 'code' && st.focused && st.phase === 'idle' && st.code.length < L;
    cells.forEach(function (c, i) { c.el.classList.toggle('act', act && i === st.code.length); });
    R.caret.style.opacity = act ? 1 : 0; R.caret.classList.toggle('on', act);
    caret.x.t = Math.min(st.code.length, L - 1) * (CW + GAP) + CW / 2 - 1;
  }
  function tick(now) {
    var dt = Math.min(.05, (now - (tick.last || now)) / 1000); if (st.phase === 'idle' || st.phase === 'no' || st.phase === 'check') tick.drawn = false; tick.last = now;
    if (st.open) {
      cells.forEach(function (c, i) {
        step(c.x, dt); step(c.w, dt); step(c.h, dt); step(c.s, dt); step(c.r, dt);
        c.el.style.width = c.w.x.toFixed(2) + 'px'; c.el.style.height = c.h.x.toFixed(2) + 'px'; if (i === 0) R.foot.style.transform = 'translateY(' + Math.max(0, c.h.x - H).toFixed(1) + 'px)'; c.el.style.borderRadius = Math.max(0, c.r.x).toFixed(2) + 'px';
        c.el.style.transform = 'translateX(' + c.x.x.toFixed(2) + 'px) scale(' + c.s.x.toFixed(3) + ')';
        if (slots[i]) slots[i].style.transform = 'translateX(' + (c.x.x + (c.w.x - CW) / 2).toFixed(2) + 'px) scale(' + c.s.x.toFixed(3) + ')';
      });
      step(caret.x, dt);
      var vel = Math.abs(caret.x.v); caret.sx += (Math.min(6, 1 + vel / 60) - caret.sx) * .35;
      R.caret.style.transform = 'translateX(' + caret.x.x.toFixed(2) + 'px) scaleX(' + caret.sx.toFixed(2) + ')';
      if (target) { rot.x += (target.x - rot.x) * .12; rot.y += (target.y - rot.y) * .12; if (Math.abs(target.x - rot.x) < .001 && Math.abs(target.y - rot.y) < .001) target = null; }
      else {
        // pending drag distance is eased in over a few frames; what's left on release keeps rolling and slows down
        var k = 1 - Math.exp(-dt * 22), ax = spin.px * k, ay = spin.py * k; spin.px -= ax; spin.py -= ay;
        if (drag) { spin.vx = spin.vx * .7 + (ax / Math.max(dt, .001)) * .3; spin.vy = spin.vy * .7 + (ay / Math.max(dt, .001)) * .3; }
        else { var fr = Math.exp(-dt * 3.2); spin.vx *= fr; spin.vy *= fr; ax += spin.vx * dt; ay += spin.vy * dt; }
        var idle = !drag && !over && !st.query && Math.abs(spin.vy) < .25 && Math.abs(spin.vx) < .25;
        spin.auto += ((idle ? 1 : 0) - spin.auto) * (1 - Math.exp(-dt * (idle ? 1.2 : 6)));
        rot.y += ay + .072 * dt * spin.auto;
        rot.x += ax; if (rot.x > 1.2 || rot.x < -1.2) { rot.x = Math.max(-1.2, Math.min(1.2, rot.x)); spin.vx = 0; spin.px = 0; }
      }
      var tx, ty; if (st.query && search(st.query).all.length) { tx = C; ty = C; } else if (lightT) { tx = lightT.x; ty = lightT.y; } else { tx = C + Math.sin(now * .00045) * 60; ty = C - 10 + Math.cos(now * .00061) * 46; }
      L.x += (tx - L.x) * .14; L.y += (ty - L.y) * .14;
      if (!/^(hold|merge|ok|sent)$/.test(st.phase) || !tick.drawn) { draw(now); tick.drawn = /^(hold|merge|ok|sent)$/.test(st.phase); } else if (st.phase === 'idle') tick.drawn = false;
    }
    requestAnimationFrame(tick);
  }

  var vt = [];
  function later(fn, ms) { vt.push(setTimeout(fn, ms)); }
  var footT = 0; function hideFoot(ms) { var f = root.querySelector('.al-foot'); f.classList.add('fh'); clearTimeout(footT); footT = setTimeout(function () { f.classList.remove('fh'); }, ms); }
  function clearLater() { vt.forEach(clearTimeout); vt = []; }
  // a key chosen from search goes into the next cell, then the search clears so the next key can be typed straight away
  function pick(ch) {
    insert(ch);
    var full = st.code.length >= pass().length || st.phase !== 'idle';
    st.keep = full ? '' : lq(); st.query = ''; R.q.value = ''; if (full) st.idx = 0;
    if (full) R.q.blur(); else R.q.focus({ preventScroll: true });
    paintSearch(); paint();
  }
  function insert(ch) { if (st.mode !== 'code' || st.phase !== 'idle') return; var L = pass().length; if (st.code.length >= L) return; setCode(st.code.concat([ch])); if (document.activeElement !== R.q) R.code.focus({ preventScroll: true }); }
  document.addEventListener('keydown', function (e) {
    if (!st.open || st.mode !== 'code' || e.key !== 'Backspace') return;
    var a = document.activeElement; if (a && (a === R.code || /^(INPUT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable)) return;
    if (st.phase === 'idle' && st.code.length) { e.preventDefault(); setCode(st.code.slice(0, -1)); }
  });
  function setCode(c) { st.code = c; R.code.value = c.join(''); paint(); if (c.length === pass().length) check(c); }
  function check(c) {
    st.phase = 'check'; paint();
    var n = cells.length; if (cells[n - 1]) cells[n - 1].s.t = .936; if (cells[n - 2]) cells[n - 2].s.t = .972;
    later(function () {
      cells.forEach(function (x) { x.s.t = 1; });
      if (norm(c.join('')) === norm(pass().join(''))) accept(); else reject();
    }, 380);
  }
  function reject() {
    st.phase = 'no'; paint(); flash();
    cells.forEach(function (c, i) { later(function () { c.x.d = 11; c.x.k = 520; c.x.v += 150; }, i * 40); });
    later(function () { cells.forEach(function (c) { c.x.d = 30; c.x.k = 420; }); st.phase = 'idle'; st.code = []; R.code.value = ''; paint(); R.code.focus(); }, 620);
  }
  function accept() {
    st.phase = 'hold'; R.code.blur(); paint();
    cells.forEach(function (c, i) { later(function () { c.s.t = 1.1; later(function () { c.s.t = 1; }, 150); }, i * 110); });
    later(function () { st.phase = 'ok'; layout(); paint(); }, 4 * 110 + 260);
    later(function () { remember(); hide(true); }, 4 * 110 + 260 + 1250);
  }
  function flash() { var lr = R.lr; lr.classList.remove('flash'); void lr.offsetWidth; lr.classList.add('flash'); }
  R.code.addEventListener('input', function () { if (st.phase !== 'idle') return; if (st.cs === 'dots') { R.code.value = st.code.join(''); return; } var v = R.code.value; if (st.cs === 'letters') v = v.toUpperCase(); setCode(seg(v).slice(0, pass().length)); });
  R.code.addEventListener('keydown', function (e) { if (st.cs !== 'letters' && e.key.length === 1 && !e.metaKey && !e.ctrlKey && /[a-z0-9 ]/i.test(e.key)) { e.preventDefault(); R.q.focus(); R.q.value += e.key; R.q.dispatchEvent(new Event('input')); return; } if (e.key === 'Backspace') { e.preventDefault(); if (st.phase === 'idle' && st.code.length) setCode(st.code.slice(0, -1)); } });
  R.code.addEventListener('focus', function () { st.focused = true; closeMenu(); paint(); });
  R.code.addEventListener('blur', function () { st.focused = false; paint(); });
  R.code.addEventListener('pointerdown', function () { cells.forEach(function (c) { c.s.t = .97; }); });
  R.code.addEventListener('pointerup', function () { cells.forEach(function (c) { c.s.t = 1; }); });
  var delI = -1;
  function cellAt(x) { var r = R.row.getBoundingClientRect(), lx = x - r.left; for (var i = 0; i < cells.length; i++) { var c = cells[i]; if (lx >= c.x.x - GAP / 2 && lx <= c.x.x + c.w.x + GAP / 2) return i; } return -1; }
  function setDel(i) { if (i === delI) return; delI = i; slots.forEach(function (s, k) { s.classList.toggle('del', k === i); }); R.code.style.cursor = i >= 0 ? 'pointer' : ''; }
  R.code.addEventListener('mousemove', function (e) { var i = cellAt(e.clientX); setDel(st.mode === 'code' && st.phase === 'idle' && i >= 0 && i < st.code.length ? i : -1); });
  R.code.addEventListener('click', function () { if (delI >= 0 && st.phase === 'idle') { var c = st.code.slice(); c.splice(delI, 1); var i = delI; setDel(-1); setCode(c); } });
  R.code.addEventListener('mouseenter', function () { R.row.classList.add('hov'); });
  R.code.addEventListener('mouseleave', function () { R.row.classList.remove('hov'); setDel(-1); });
  R.code.addEventListener('mouseleave', function () { cells.forEach(function (c) { if (st.phase === 'idle') c.s.t = 1; }); });

  /* ---------- key type, ask Amanda ---------- */
  function placeMhl(animate) { var on = R.menu.querySelector('[data-cs="' + st.cs + '"]'); if (!on) return; R.mhl.style.transition = animate ? '' : 'none'; R.mhl.style.transform = 'translateY(' + (on.offsetTop - 6) + 'px)'; void R.mhl.offsetWidth; R.mhl.style.transition = ''; }
  function closeMenu() { st.menu = false; R.menu.classList.remove('open'); R.sw.setAttribute('aria-expanded', 'false'); }
  root.addEventListener('click', function (e) {
    var a = e.target.closest('[data-a]'), cs = e.target.closest('[data-cs]');
    if (cs) { var next = cs.getAttribute('data-cs'); if (next === st.cs) { closeMenu(); return; } st.cs = next; root.querySelectorAll('[data-cs]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cs') === st.cs); b.setAttribute('aria-checked', b.getAttribute('data-cs') === st.cs); }); placeMhl(true); later(function () { closeMenu(); st.code = []; R.code.value = ''; st.query = ''; R.q.value = ''; st.idx = 0; buildCells(); paint(); paintSearch(); }, 260); return; }
    if (!a) { if (st.menu && !e.target.closest('.al-menu')) closeMenu(); return; }
    var act = a.getAttribute('data-a');
    if (act === 'use') { var mm = search(lq()).all; if (mm[st.idx] != null) pick(items()[mm[st.idx]].ch); return; }
    if (act === 'back') { var b = document.querySelector('.topback'); if (b) b.click(); else hide(false); }
    if (act === 'sw') { closeAdd(); st.menu = !st.menu; if (st.menu) placeMhl(false); R.menu.classList.toggle('open', st.menu); R.sw.setAttribute('aria-expanded', String(st.menu)); }
    if (act === 'sopen') { R.q.disabled = false; R.q.focus(); return; }
    if (act === 'optlink') { setAdd(false); R.linkin.classList.remove('hidden'); R.link.value = ''; setTimeout(function () { R.link.focus(); }, 30); return; }
    if (act === 'optimg') { setAdd(false); R.file.click(); return; }
    if (act === 'linkok') { addLink(); return; }
    if (act === 'fromx') { from = {}; paintFrom(); R.note.focus(); return; }
    if (act === 'cx') { if (st.phase === 'idle') setCode([]); R.code.focus({ preventScroll: true }); return; }
    if (act === 'sx') { R.q.value = ''; st.query = ''; st.keep = ''; st.idx = 0; paintSearch(); R.q.focus(); return; }
    if (act === 'ex') { R.email.value = ''; st.bad = false; sug.i = 0; updateSug(); syncMailUI(); syncSend(); paint(); R.email.focus(); return; }
    if (act === 'ask') {
      clearLater(); closeAdd(); closeMenu(); hideFoot(st.mode === 'code' ? 900 : 920);
      if (st.mode === 'code') { R.mail.classList.remove('fold'); st.mode = 'mail'; st.mstage = 'pill'; st.phase = 'idle'; st.code = []; R.code.value = ''; layout(); paint(); syncSend(); later(function () { st.mstage = 'open'; layout(); paint(); later(function () { R.email.focus(); }, 180); later(function () { st.hsnap = true; }, 650); }, 300); }
      else { st.hsnap = false; R.mail.classList.add('fold'); later(function () { st.mstage = 'pill'; layout(); paint(); }, 160); later(function () { st.mode = 'code'; layout(); paint(); R.code.focus(); }, 480); }
    }
  });
  R.mail.addEventListener('submit', function (e) {
    e.preventDefault(); if (!emailOk()) { R.email.focus(); return; } var v = R.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { st.bad = true; paint(); cells.forEach(function (c, i) { later(function () { c.x.d = 11; c.x.k = 520; c.x.v += 150; }, i * 40); }); later(function () { cells.forEach(function (c) { c.x.d = 30; c.x.k = 420; }); }, 600); return; }
    st.bad = false; closeAdd(); st.sentTo = v; R.send.setAttribute('aria-disabled', 'true'); document.activeElement && document.activeElement.blur();
    hideFoot(920); st.hsnap = false; R.mail.classList.add('fold');
    later(function () { st.mstage = 'pill'; layout(); paint(); }, 160);
    later(function () { st.mode = 'code'; st.phase = 'sent'; layout(); paint(); }, 460);
  });
  var DOMAINS = ['gmail.com', 'icloud.com', 'outlook.com', 'yahoo.com', '163.com', 'qq.com', 'hotmail.com', 'artcenter.edu'], sug = { list: [], i: 0 };
  var emeas = function (t) { mctx.font = '400 16px "Source Sans 3", sans-serif'; return mctx.measureText(t).width; };
  function updateSug() {
    var v = R.email.value, at = v.indexOf('@'), focused = document.activeElement === R.email;
    var tail = at > 0 ? v.slice(at + 1).toLowerCase() : null;
    sug.list = (at > 0 && v.indexOf('@', at + 1) < 0 && focused) ? DOMAINS.filter(function (d) { return d.indexOf(tail) === 0 && d !== tail; }).slice(0, 3) : [];
    if (sug.i >= sug.list.length) sug.i = 0;
    var had = R.sug.classList.contains('has');
    if (!sug.list.length) { R.ghost.innerHTML = ''; R.sug.innerHTML = ''; R.sug.classList.remove('has'); if (had) relayout(); return; }
    var cur = sug.list[sug.i];
    R.ghost.innerHTML = '<span class="ty">' + esc(v) + '</span><span class="gh">' + esc(cur.slice(tail.length)) + '</span>';
    R.sug.innerHTML = sug.list.map(function (d, i) { return '<button type="button" tabindex="-1" role="option" class="al-dom' + (i === sug.i ? ' on' : '') + '" aria-selected="' + (i === sug.i) + '" data-d="' + esc(d) + '">@' + esc(d) + '</button>'; }).join('');
    R.sug.classList.add('has');
    var on = R.sug.querySelector('.on'); if (on) { var l = on.offsetLeft, r2 = l + on.offsetWidth; if (l < R.sug.scrollLeft + 8) R.sug.scrollTo({ left: Math.max(0, l - 8), behavior: 'smooth' }); else if (r2 > R.sug.scrollLeft + R.sug.clientWidth - 24) R.sug.scrollTo({ left: r2 - R.sug.clientWidth + 24, behavior: 'smooth' }); }
    if (!had) relayout();
  }
  function takeSug(d) { var v = R.email.value; R.email.value = v.slice(0, v.indexOf('@') + 1) + d; sug.i = 0; updateSug(); R.email.focus(); syncSend(); }
  R.email.addEventListener('input', function () { sug.i = 0; updateSug(); if (st.bad) { st.bad = false; paint(); } });
  R.email.addEventListener('focus', updateSug);
  R.email.addEventListener('keydown', function (e) {
    if (!sug.list.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sug.i = (sug.i + (e.key === 'ArrowDown' ? 1 : -1) + sug.list.length) % sug.list.length; updateSug(); }
    else if (e.key === 'Enter' || e.key === 'Tab' || (e.key === 'ArrowRight' && R.email.selectionStart === R.email.value.length)) { e.preventDefault(); takeSug(sug.list[sug.i]); }
    else if (e.key === 'Escape') { e.preventDefault(); sug.list = []; R.ghost.innerHTML = ''; R.sug.innerHTML = ''; R.sug.classList.remove('has'); relayout(); }
  });
  R.email.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== R.email) updateSug(); }, 150); });
  R.sug.addEventListener('mousedown', function (e) { e.preventDefault(); var b = e.target.closest('[data-d]'); if (b) takeSug(b.getAttribute('data-d')); });
  var from = {};
  function setAdd(on) { R.add.classList.toggle('on', on); R.add.setAttribute('aria-expanded', on ? 'true' : 'false'); R.opts.classList.toggle('open', on); [].forEach.call(R.opts.children, function (b) { b.tabIndex = on ? 0 : -1; }); }
  function closeAdd() { setAdd(false); if (!R.linkin.classList.contains('hidden')) { R.linkin.classList.add('hidden'); R.link.classList.remove('bad'); } }
  function titleCase(s) { return s.split(/[-_.]+/).filter(function (w) { return w && !/^[0-9a-f]{5,}$/i.test(w) && !/^\d+$/.test(w); }).slice(0, 3).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); }
  function paintFrom() {
    var has = from.url || from.img;
    R.from.classList.toggle('hidden', !has); if (!has) { R.from.innerHTML = ''; return; }
    var nm = from.name || 'Add your link', ini = from.name ? from.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2) : '';
    R.from.innerHTML = '<span class="av">' + (from.img ? '<img alt="" src="' + from.img + '">' : esc(ini)) + '</span>' +
      '<span class="tx"><span class="nm' + (from.name ? '' : ' muted') + '">' + esc(nm) + '</span><span class="sb">' + esc(from.sub || 'Photo added') + '</span></span>' +
      '<button type="button" class="al-fx" data-a="fromx" aria-label="Remove"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 8.5 7 7m0-7-7 7" stroke="#F4F4F2" stroke-width="1.8" stroke-linecap="round"/></svg></button>';
  }
  function paintChips() { paintFrom(); }
  function addLink() {
    var v = R.link.value.trim(); if (!v) return; var u;
    try { u = new URL(/^https?:/i.test(v) ? v : 'https://' + v); if (u.hostname.indexOf('.') < 0) throw 0; } catch (er) { R.link.classList.add('bad'); return; }
    var host = u.hostname.replace(/^www\./, ''), m = u.pathname.match(/\/in\/([^\/]+)/);
    from.url = u.href; from.sub = (host + (u.pathname.length > 1 ? u.pathname.replace(/\/$/, '') : '')).slice(0, 34);
    from.name = m ? titleCase(decodeURIComponent(m[1])) : host.split('.')[0].replace(/^./, function (c) { return c.toUpperCase(); });
    closeAdd(); paintFrom(); R.note.focus();
  }
  R.add.addEventListener('click', function (e) { e.stopPropagation(); var on = !R.add.classList.contains('on'); if (on) { closeMenu(); R.linkin.classList.add('hidden'); } setAdd(on); });
  R.file.addEventListener('change', function () { var f = R.file.files && R.file.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { from.img = rd.result; paintFrom(); }; rd.readAsDataURL(f); R.file.value = ''; });
  R.link.addEventListener('input', function () { R.link.classList.remove('bad'); });
  R.link.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addLink(); } else if (e.key === 'Escape') { e.preventDefault(); closeAdd(); R.note.focus(); } });
  document.addEventListener('pointerdown', function (e) { if (R.add.classList.contains('on') && !e.target.closest('.al-addw')) setAdd(false); });
  function growNote() { R.note.style.height = '21px'; R.note.style.height = Math.min(84, R.note.scrollHeight) + 'px'; R.note.style.overflowY = R.note.scrollHeight > 84 ? 'auto' : 'hidden'; }
  R.note.addEventListener('input', growNote);
  var atts = [];
  function relayout() { layout(); }
  function emailOk() { return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(R.email.value.trim()); }
  function syncMailUI() {
    var f = document.activeElement === R.email, v = R.email.value;
    var was = R.mailf.classList.contains('up');
    R.mailf.classList.toggle('up', !!v); R.mailf.classList.toggle('filled', !!v); R.mailf.classList.toggle('bad', !!st.bad);
    R.mail.classList.toggle('foc', R.mail.contains(document.activeElement));
    if (was !== R.mailf.classList.contains('up')) relayout();
  }
  R.mail.addEventListener('focusin', function () { syncMailUI(); });
  if (window.ResizeObserver) new ResizeObserver(function () { if (st.mode !== 'mail' || st.mstage !== 'open') return; if (st.hsnap) { var h = reqH(); cells.forEach(function (c) { c.h.t = c.h.x = h; c.h.v = 0; c.el.style.height = h + 'px'; }); R.foot.style.transform = 'translateY(' + Math.max(0, h - H) + 'px)'; } else layout(); }).observe(R.mail);
  R.mail.addEventListener('focusout', function () { setTimeout(function () {
    var v = R.email.value.trim();
    if (st.mode === 'mail' && document.activeElement !== R.email && v && !emailOk() && !st.bad) { st.bad = true; paint(); }
    syncMailUI(); }, 160); });
  R.email.addEventListener('input', syncMailUI);
  function syncSend() { var ok = emailOk(); R.send.classList.toggle('off', !ok); R.send.setAttribute('aria-disabled', String(!ok)); }
  R.email.addEventListener('input', syncSend);

  function paint() {
    R.cx.classList.toggle('on', st.mode === 'code' && st.phase === 'idle' && st.code.length > 0);
    var deco = st.mode !== 'code' || st.phase === 'sent' || st.phase === 'ok';
    if (deco && (st.query || st.keep || st.sFocus)) { st.keep = ''; st.query = ''; R.q.value = ''; st.idx = 0; if (document.activeElement === R.q) R.q.blur(); st.sFocus = false; paintSearch(); }
    root.classList.toggle('al-deco', deco);
    var walk = st.phase === 'hold' || st.phase === 'merge' || st.phase === 'ok', mail = st.mode === 'mail', sent = st.phase === 'sent';
    R.lr.classList.toggle('lit', !walk); R.lg.classList.toggle('lit', walk); R.sig.setAttribute('aria-label', walk ? 'Unlocked' : 'Locked');
    R.sig.classList.toggle('walk', walk);  R.sig.classList.toggle('gone', mail || sent);
    R.sw.style.visibility = (mail || sent) ? 'hidden' : ''; R.caret.style.display = mail ? 'none' : ''; R.sw.style.opacity = walk ? 0 : 1;
    R.sw.innerHTML = st.cs === 'dots' ? gsvg('heart', 'currentColor', 22, .55) : (st.cs === 'emoji' ? '🙂' : 'Aa'); R.sw.style.fontSize = st.cs === 'emoji' ? '18px' : '14px';
    R.sw.setAttribute('aria-label', 'Key type: ' + (st.cs === 'dots' ? 'Icons' : st.cs === 'emoji' ? 'Emoji' : 'Letters and numbers'));
    root.querySelectorAll('[data-cs]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cs') === st.cs); });
    R.code.classList.toggle('hidden', mail || st.phase !== 'idle' && st.phase !== 'check' && st.phase !== 'no');
    var W = rowW();
    R.mail.style.left = (W / 2 - RW / 2) + 'px'; R.mail.style.width = RW + 'px'; R.mail.classList.toggle('on', mail && st.mstage === 'open');
    R.done.style.left = (sent ? W / 2 - RW / 2 : 0) + 'px'; R.done.style.width = (sent ? RW : W) + 'px';
    R.done.classList.toggle('on', st.phase === 'ok' || sent);
    R.donet.textContent = sent ? 'Sent' : 'Unlocked';
    var hint = 'Enter the key Amanda gave you', col = '';
    if (mail) hint = 'Amanda will send a key to your email';
    else if (sent) hint = 'Amanda will email ' + st.sentTo + ' soon';
    else if (st.phase === 'no') { hint = 'Not that one'; col = '#ff8a85'; }
    else if (walk) hint = '';
    else if (st.focused) hint = st.cs === 'letters' ? 'Type, or pick from the sphere' : 'Type a word to search, or spin and pick';
    if (st.bad) { col = '#ff8a85'; if (mail) hint = 'Check your email, like name@gmail.com'; }
    R.hint.textContent = hint; R.hint.style.color = col;
    R.ask.textContent = mail ? '← I have a key' : 'No key? Ask Amanda →'; R.ask.classList.toggle('hidden', walk || sent);
    R.demo.textContent = 'Demo key · ' + pass().map(keyName).join(' · ');
    paintSlots(); paintSearch();
  }

  /* ---------- open / close ---------- */
  function show() { if (st.open) return; st.open = true; clearLater(); sb.ready = false; sb.len = 0; sb.t = 0; setTimeout(function () { if (st.open) { sb.ready = true; paintSearch(); } }, 820); st.mode = 'code'; st.phase = 'idle'; st.code = []; R.code.value = ''; R.email.value = ''; st.mstage = 'pill'; st.hsnap = false; st.keep = ''; st.bad = false; R.mail.classList.remove('fold'); R.send.classList.remove('go'); R.mailf.classList.remove('up', 'filled', 'bad'); R.mail.classList.remove('foc'); R.note.value = ''; R.note.style.height = ''; from = {}; closeAdd(); atts = []; paintChips(); root.classList.remove('leaving'); buildCells(); paint(); root.classList.add('on'); document.documentElement.classList.add('ambi-locked'); later(function () { R.code.focus({ preventScroll: true }); }, 900); }
  function hide(fromUnlock) { if (!st.open) return; clearLater(); if (fromUnlock) { root.classList.add('leaving'); } root.classList.remove('on'); st.open = false; document.documentElement.classList.remove('ambi-locked'); }

  window.AmbiLock = { sync: function (id) { if (id === 'ambi' && !unlocked()) show(); else hide(false); } };
  addEventListener('keydown', function (e) { if (st.open && e.key === 'Escape' && document.activeElement !== R.q) { if (st.menu) closeMenu(); } });

  function mount() { document.body.appendChild(root); buildCells(); paint(); requestAnimationFrame(tick); }
  if (document.body) mount(); else addEventListener('DOMContentLoaded', mount);
})();
