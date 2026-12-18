// Pixel art: characters, prize icons, scenes and stamps. Everything is drawn in code.

const ART = (() => {
  const OUT = '#2a1d18';
  const CH = {
    jordan: { hair: '#5b3a22', style: 'short', skin: '#f6d3b8', glasses: 'rect', shirt: 'stripe', s1: '#2f5fbf', s2: '#f4f7ff', pants: '#3e5f95', shoes: '#141414', pack: '#e0703a' },
    kelsey: { hair: '#5b3a22', style: 'long', skin: '#f6d3b8', glasses: 'sun', shirt: 'jacket', jacket: '#1d1d22', s1: '#9aa6b5', pants: '#3e5f95', shoes: '#3a2618', boots: true },
    mom:    { hair: '#a8805a', style: 'medium', skin: '#f3cfb3', glasses: 'rect', shirt: 'jacket', jacket: '#ec7fb0', s1: '#ffffff', pants: '#3e5f95', shoes: '#6b4a2f', hat: '#e6cf8f' },
    dad:    { tall: true, hair: '#6b5848', style: 'short', skin: '#f1c9a8', glasses: 'rect', shirt: 'solid', s1: '#6a8fbd', pants: '#2f4a75', shoes: '#3a2618', hat: '#d2b874' },
    gran:   { hair: '#dcd6cf', style: 'medium', skin: '#f3d2bd', glasses: 'square', shirt: 'solid', s1: '#d6333a', pants: '#3e5f95', shoes: '#6b4a2f' },
  };
  const NAMES = { jordan: PLAYER, kelsey: 'Kelsey', mom: 'Mom', dad: 'Dad', gran: 'Gran Gran', owl: 'Owl post' };

  // Draws a character with its top-left at (x, y). Size 14 x 25 (dad 14 x 28). Chibi proportions.
  function char(g, id, x, y, o = {}) {
    const c = CH[id];
    if (!c) return;
    g.save();
    if (o.clip) { g.beginPath(); g.rect(x - 4, y - 6, 24, o.clip + 6); g.clip(); }
    const P = (px, py, w, h, col) => { g.fillStyle = col; g.fillRect(x + px, y + py, w, h); };
    const t = c.tall ? 1 : 0, L = c.tall ? 2 : 0;
    // backpack (behind)
    if (c.pack) { P(10, 11, 4, 8, OUT); P(11, 12, 3, 6, c.pack); P(11, 14, 3, 1, '#b85526'); }
    // long / medium hair falls behind the shoulders
    if (c.style === 'long') { P(0, 3, 14, 13, OUT); P(1, 3, 12, 12, c.hair); }
    if (c.style === 'medium') { P(0, 3, 14, 10, OUT); P(1, 3, 12, 9, c.hair); }
    // torso + arms
    const ty = 11, th = 7 + t;
    P(2, ty, 10, th, OUT); P(0, ty + 1, 2, 6, OUT); P(12, ty + 1, 2, 6, OUT);
    if (c.shirt === 'stripe') {
      for (let i = 0; i < th - 1; i++) { const col = i % 2 ? c.s2 : c.s1; P(3, ty + i, 8, 1, col); }
      for (let i = 0; i < 5; i++) { const col = i % 2 ? c.s2 : c.s1; P(1, ty + 1 + i, 1, 1, col); P(12, ty + 1 + i, 1, 1, col); }
    } else if (c.shirt === 'jacket') {
      P(3, ty, 8, th - 1, c.jacket); P(6, ty, 2, th - 2, c.s1);
      P(1, ty + 1, 1, 5, c.jacket); P(12, ty + 1, 1, 5, c.jacket);
      if (id === 'kelsey') { P(5, ty, 1, th - 1, '#40404c'); P(8, ty, 1, th - 1, '#40404c'); P(9, ty + 3, 1, 1, '#c8c8c8'); }
    } else {
      P(3, ty, 8, th - 1, c.s1); P(1, ty + 1, 1, 5, c.s1); P(12, ty + 1, 1, 5, c.s1);
      if (id === 'dad') { P(7, ty, 1, th - 1, '#4b6f99'); P(4, ty + 2, 2, 1, '#4b6f99'); P(8, ty + 2, 2, 1, '#4b6f99'); }
    }
    if (c.pack) P(9, ty, 1, th - 1, '#b85526');
    P(1, ty + 6, 1, 1, c.skin); P(12, ty + 6, 1, 1, c.skin);
    // legs + shoes
    const ly = ty + th, lh = 5 + L;
    P(3, ly - 1, 8, lh + 1, OUT); P(4, ly - 1, 2, lh, c.pants); P(8, ly - 1, 2, lh, c.pants); P(6, ly - 1, 2, 2, c.pants);
    const sy = ly + lh - 1;
    if (c.boots) { P(4, sy - 2, 2, 2, c.shoes); P(8, sy - 2, 2, 2, c.shoes); }
    P(2, sy, 5, 2, OUT); P(7, sy, 5, 2, OUT); P(3, sy, 3, 1, c.shoes); P(8, sy, 3, 1, c.shoes);
    // head: outline 12 x 11, face 10 x 9
    P(1, 0, 12, 11, OUT); P(2, 1, 10, 9, c.skin);
    // hair
    P(2, 1, 10, 2, c.hair);
    if (c.style === 'short') { P(2, 3, 4, 1, c.hair); P(7, 3, 5, 1, c.hair); P(2, 4, 1, 2, c.hair); P(11, 4, 1, 1, c.hair); }
    else { P(2, 3, 3, 1, c.hair); P(6, 3, 6, 1, c.hair); P(2, 4, 1, 5, c.hair); P(11, 4, 1, 5, c.hair); }
    // eyes + glasses
    const eye = '#2a1d18';
    if (c.glasses === 'sun') {
      P(3, 5, 4, 2, '#111'); P(7, 5, 4, 2, '#111'); P(3, 5, 1, 1, '#6a7a8a'); P(7, 5, 1, 1, '#6a7a8a');
    } else if (c.glasses) {
      const f = c.glasses === 'square' ? '#8a5a32' : '#2b2b33';
      const big = c.glasses === 'square' ? 1 : 0;
      [[2, 3], [8, 9]].forEach(([fx, ex]) => {
        P(fx, 4 - big, 4, 1, f); P(fx, 7, 4, 1, f); P(fx, 5 - big, 1, 2 + big, f); P(fx + 3, 5 - big, 1, 2 + big, f);
        P(fx + 1, 5 - big, 2, 2 + big, '#e4f1fb');
      });
      P(6, 5, 2, 1, f);
      P(4, 5, 1, 2, eye); P(9, 5, 1, 2, eye);
    } else { P(4, 5, 1, 2, eye); P(9, 5, 1, 2, eye); }
    P(3, 8, 1, 1, '#f2a8a0'); P(10, 8, 1, 1, '#f2a8a0');
    P(6, 8, 2, 1, '#c9786a');
    // hat
    if (c.hat) { P(-1, -1, 16, 2, OUT); P(0, -1, 14, 1, c.hat); P(3, -4, 8, 3, OUT); P(4, -3, 6, 3, c.hat); P(4, -2, 6, 1, '#8a5a3a'); }
    g.restore();
  }
  const charH = id => (CH[id] && CH[id].tall ? 28 : 25);

  // ---------- prize icons (16x16) ----------
  const ICONS = {
    pretzel: { p: { k: '#4a2a10', P: '#b8692a', d: '#e39a52', w: '#ffffff' }, r: [
      '................',
      '...kkkk..kkkk...',
      '..kPPdPkkPdPPk..',
      '.kPdkkPPPPkkdPk.',
      '.kPk..kPPk..kPk.',
      '.kwk.kPkkPk.kPk.',
      '.kPdkPk..kPkdwk.',
      '..kPPk....kPPk..',
      '..kPPk....kPPk..',
      '.kPPkPk..kPkPPk.',
      '.kPk.kPkkPk.kwk.',
      '.kwdk.kPPk.kdPk.',
      '..kPPkkPPkkPPk..',
      '...kkkk..kkkk...',
      '................',
      '................'] },
    bus: { p: { k: '#2a1a1a', R: '#d93a3a', W: '#bfe3ff', y: '#f4d35e', g: '#333333' }, r: [
      '................',
      '.kkkkkkkkkkkkkk.',
      '.kRRRRRRRRRRRRk.',
      '.kRWWkWWkWWkWWk.',
      '.kRWWkWWkWWkWWk.',
      '.kRRRRRRRRRRRRk.',
      '.kyyyyyyyyyyyyk.',
      '.kRRRRRRRRRRRRk.',
      '.kWWkRWWkWWkWWk.',
      '.kWWkRWWkWWkWWk.',
      '.kWWkRRRRRRRRRk.',
      '.kRRRRRRRRRRRRk.',
      '.kkkggkkkkggkkk.',
      '....gg....gg....',
      '................',
      '................'] },
    sweater: { p: { k: '#2f3542', c: '#8e97a6', b: '#f4efe2', u: '#4a5568' }, r: [
      '................',
      '....kkkkkkkk....',
      '..kkbbbuubbbkk..',
      '.kcbubbbbbbubck.',
      'kccbbbbbbbbbbcck',
      'kcbubububububcbk',
      'kcckcccccccckcck',
      'kcckcccccccckcck',
      'kcckcccccccckcck',
      'kcckcccccccckcck',
      'kbbkcccccccckbbk',
      'kkkkcccccccckkkk',
      '...kcccccccck...',
      '...kbbbbbbbbk...',
      '...kkkkkkkkkk...',
      '................'] },
    olives: { p: { k: '#26301a', d: '#7a5230', L: '#8fb35a', o: '#556b2f', h: '#a5c06a', K: '#2f3d17' }, r: [
      '................',
      '..............k.',
      '.............kd.',
      '...LL.......kd..',
      '..LLLL.....kd...',
      '...LLkL...kd....',
      '......kkLkd.....',
      '....kkoohkkLL...',
      '...kooooohkLLL..',
      '...koooook.LL...',
      '....kooKk.kk....',
      '.....kkk.koohk..',
      '........kooooohk',
      '........koooook.',
      '.........kooKk..',
      '..........kkk...'] },
    pyramid: { p: { k: '#5a3a12', Y: '#f2c46d', y: '#c98f3c' }, r: [
      '................',
      '................',
      '.......kk.......',
      '......kYyk......',
      '......kYyk......',
      '.....kYYyyk.....',
      '.....kYYyyk.....',
      '....kYYYyyyk....',
      '....kYYYyyyk....',
      '...kYYYYyyyyk...',
      '...kYYYYyyyyk...',
      '..kYYYYYyyyyyk..',
      '..kYYYYYyyyyyk..',
      '.kYYYYYYyyyyyyk.',
      'kkkkkkkkkkkkkkkk',
      '................'] },
    kangaroo: { p: { k: '#3d2412', B: '#c07a45', b: '#efc497', E: '#111111' }, r: [
      '................',
      '....kk..........',
      '...kBk..........',
      '..kBBkk.........',
      '.kBBBBBk........',
      'kEBBBBBk........',
      '.kkBBBBk........',
      '...kBBBBk.......',
      '...kBbBBBk......',
      '..kBkbbBBBk.....',
      '...kkbbBBBBk....',
      '.....kbBBBBk....',
      '.....kbBBBBk....',
      '....kBBkkBBBkkk.',
      '...kkkk.kkBBBBBk',
      '..........kkkkk.'] },
    kiwi: { p: { k: '#2e1f12', B: '#8a6340', b: '#a77d55', E: '#111111', A: '#e3c58e' }, r: [
      '................',
      '................',
      '......kkkkkk....',
      '....kkBBBBBBkk..',
      '...kBBbBBBbBBBk.',
      '..kEBBBBBBBBbBk.',
      '..kBBBBbBBBBBBk.',
      '.kkkBBBBBBBbBBk.',
      'kAAkBBbBBBBBBBk.',
      'kAk.kBBBBBBBBk..',
      'kAk..kkBBBBkk...',
      'kAk....kAkAk....',
      '.k.....kAkAk....',
      '......kAAkAAk...',
      '......kkk.kkk...',
      '................'] },
    pasta: { p: { k: '#3a2a1a', Y: '#f3d27a', y: '#d9b25a', R: '#d6402e', r: '#4f9a3f', W: '#f4f4f4', w: '#cfd6dd' }, r: [
      '................',
      '................',
      '................',
      '.....kkkkkk.....',
      '...kkYYyYYykk...',
      '..kYYyRRRRyYYk..',
      '.kYyRRrRRRRyYyk.',
      '.kYYyRRRRrRyYYk.',
      'kWkYYyyRRyyYYkWk',
      'kWWkkYYyYYYkkWWk',
      '.kWWWkkkkkkWWWk.',
      '.kwWWWWWWWWWWwk.',
      '..kkwwWWWWwwkk..',
      '....kkkkkkkk....',
      '................',
      '................'] },
    cross: { p: { k: '#3b2410', W: '#c8925a', w: '#9a6635' }, r: [
      '................',
      '......kkkk......',
      '......kWwk......',
      '......kWwk......',
      '......kWwk......',
      '..kkkkkWwkkkkk..',
      '..kWWWWWwwWWWk..',
      '..kwwwwwwwwwwk..',
      '..kkkkkWwkkkkk..',
      '......kWwk......',
      '......kWwk......',
      '......kWwk......',
      '......kWwk......',
      '......kWwk......',
      '......kkkk......',
      '................'] },
    postcard: { p: { k: '#4a2f2a', W: '#fbf6ea', p: '#c9665a', P: '#e79a86', d: '#7a3530', S: '#3a7bd5', l: '#b0aaa0' }, r: [
      '................',
      '................',
      'kkkkkkkkkkkkkkkk',
      'kWWWWWWWWWWWWWWk',
      'kWpppppppWWWSSWk',
      'kWpPPPPPpWWWSSWk',
      'kWpPdPdPpWWWWWWk',
      'kWpPdPdPpWlllllk',
      'kWpPPPPPpWWWWWWk',
      'kWpPdddPpWlllllk',
      'kWpPddkPpWWWWWWk',
      'kWpppppppWlllllk',
      'kWWWWWWWWWWWWWWk',
      'kkkkkkkkkkkkkkkk',
      '................',
      '................'] },
    lei: { p: { k: '#5a1f35', F: '#f06292', f: '#ffb3cf', w: '#fff3e0', Y: '#ffd54f' }, r: [
      '................',
      '....kkkkkkkk....',
      '..kkFfwFFwfFkk..',
      '.kFFkkkkkkkkFFk.',
      '.kwk........kwk.',
      'kFfk........kfFk',
      'kFk..........kFk',
      'kwk..........kwk',
      'kFk..........kFk',
      'kfFk........kFfk',
      '.kwk........kwk.',
      '.kFFkk....kkFFk.',
      '..kkFwFkkFwFkk..',
      '....kkFYYFkk....',
      '......kFFk......',
      '.......kk.......'] },
    alpaca: { p: { k: '#4a3a2a', W: '#f5ead6', w: '#d9c7a8', E: '#111111', N: '#d88a8a', R: '#d6453d', G: '#2a9d8f', Y: '#f4c542' }, r: [
      '..........k.k...',
      '.........kWkWk..',
      '.........kWWWWk.',
      '.........kWEWWNk',
      '.........kWWWWk.',
      '..........kWWk..',
      '..........kWWk..',
      '..........kWWk..',
      '..kkkkkkkkkWWk..',
      '.kWWRGYRGYRWWk..',
      'kwWWRGYRGYRWWk..',
      'kWWWWWWWWWWWWk..',
      '.kWWWwWWWWwWk...',
      '..kWk.kWk.kWk...',
      '..kWk.kWk.kWk...',
      '..kkk.kkk.kkk...'] },
    pierogi: { p: { k: '#5a4020', D: '#f4dca3', d: '#e3c07a', c: '#caa05c', g: '#6aa84f', W: '#f4f4f4', w: '#cfd6dd' }, r: [
      '................',
      '................',
      '................',
      '..kkkkk.........',
      '.kDDDDDkk.kkkk..',
      'kDdDDDDDDkDDDDk.',
      'kDDDDDdDDkDdDDDk',
      'kcDcDcDcDkDDDdDk',
      '.kckckckkcDcDcDk',
      '...g...kkckckck.',
      '..ggg...........',
      '.kkkkkkkkkkkkkk.',
      'kWWWWWWWWWWWWWWk',
      '.kwwWWWWWWWWwwk.',
      '..kkkkkkkkkkkk..',
      '................'] },
    tulips: { p: { k: '#2a2030', R: '#e63946', P: '#ff8fb8', Y: '#ffd23f', G: '#3f9a46', B: '#8fd0e8', b: '#ffffff' }, r: [
      '......k.k.......',
      '.k.k.kPkPk.k.k..',
      'kRkRkkPPPkkYkYk.',
      'kRRRkkPPPkkYYYk.',
      'kRRRk.kPk.kYYYk.',
      '.kRk...G...kYk..',
      '..G....G....G...',
      '...G...G...G....',
      '....G..G..G.....',
      '.....G.G.G......',
      '......GGG.......',
      '.....kBBBk......',
      '....kBBbBBk.....',
      '....kBbBBBk.....',
      '.....kBBBk......',
      '......kkk.......'] },
  };

  function icon(g, name, x, y, s = 1) {
    const ic = ICONS[name]; if (!ic) return;
    ic.r.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const col = ic.p[row[i]];
        if (col) { g.fillStyle = col; g.fillRect(x + i * s, y + j * s, s, s); }
      }
    });
  }
  // silhouette for locked prizes
  function iconShadow(g, name, x, y, s, col) {
    const ic = ICONS[name]; if (!ic) return;
    g.fillStyle = col;
    ic.r.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') g.fillRect(x + i * s, y + j * s, s, s); });
  }


  // ---------- light-up objects for the Lanterns puzzles ----------
  // a = glow colour, b = bright core (both dim when off), other keys are fixed colours
  const LIGHTS = {
    star: { k: {}, r: [
      '.....a.....',
      '....aba....',
      '..a.aba.a..',
      '...abbba...',
      '.aabbbbbaa.',
      'aabbbbbbbaa',
      '.aabbbbbaa.',
      '...abbba...',
      '..a.aba.a..',
      '....aba....',
      '.....a.....'] },
    lamp: { k: { o: '#8a90b8' }, r: [
      '....oooo....',
      '...oaaaao...',
      '...abbbba...',
      '...abbbba...',
      '...abbbba...',
      '...oaaaao...',
      '....oooo....',
      '.....oo.....',
      '.....oo.....',
      '.....oo.....',
      '....oooo....',
      '...oooooo...'] },
    tulip: { k: { g: '#46b35a' }, r: [
      '...a.aa.a...',
      '...aaaaaa...',
      '...abaaaa...',
      '...abaaaa...',
      '...aaaaaa...',
      '....aaaa....',
      '.....gg.....',
      '..g..gg..g..',
      '..gg.gg.gg..',
      '...ggggggg..',
      '.....gg.....',
      '.....gg.....'] },
    chandelier: { k: { o: '#9aa0c8' }, r: [
      '.....oo.....',
      '.....oo.....',
      '.oooooooooo.',
      '.o...oo...o.',
      '.o...oo...o.',
      'aba.abba.aba',
      'aba.abba.aba',
      '.a..abba..a.',
      '.....aa.....'] },
    lantern: { k: { o: '#8a90b8' }, r: [
      '.....oo.....',
      '....oooo....',
      '..aaaaaaaa..',
      '.abbbbbbbba.',
      '.abbbbbbbba.',
      '.aaaaaaaaaa.',
      '.abbbbbbbba.',
      '.abbbbbbbba.',
      '..aaaaaaaa..',
      '....oooo....',
      '.....oo.....'] },
    lighthouse: { k: { o: '#6a7098', c: '#e8e8f0', r: '#d6453d' }, r: [
      'a...aaaa...a',
      '.a.abbbba.a.',
      '....oooo....',
      '....cccc....',
      '....rrrr....',
      '....cccc....',
      '...rrrrrr...',
      '...cccccc...',
      '...rrrrrr...',
      '..cccccccc..',
      '.oooooooooo.'] },
    aurora: { k: { o: '#5a6290', w: '#e8f0ff' }, r: [
      'a.....aa....',
      'ba...abba..a',
      'bba.abbbba.b',
      '.bbabbb.bbab',
      '..bbbb...bbb',
      '...bb.....b.',
      '............',
      '...w....w...',
      '..ooo..ooo..',
      '.ooooooooooo',
      'oooooooooooo'] },
    oillamp: { k: { c: '#b5703a', d: '#8a4f22' }, r: [
      '........b...',
      '.......bab..',
      '.......bab..',
      '........a...',
      '...cccccdd..',
      '.ccccccccdd.',
      'ccccccccccc.',
      '.ccccccccc..',
      '...ccccc....'] },
    candle: { k: { o: '#8a90b8', c: '#f4ead2' }, r: [
      '.....b......',
      '....bab.....',
      '....bab.....',
      '.....a......',
      '.....o......',
      '....cccc....',
      '....cccc....',
      '....cccc....',
      '....cccc....',
      '....cccc....',
      '...oooooo...'] },
    torch: { k: { o: '#8a90b8', c: '#8a5a32' }, r: [
      '....b.b.....',
      '...babab....',
      '...baaab....',
      '....aaa.....',
      '...oooooo...',
      '....cccc....',
      '.....cc.....',
      '.....cc.....',
      '.....cc.....',
      '.....cc.....',
      '.....cc.....'] },
    glowworm: { k: { o: '#5a6290', c: '#9aa8c8' }, r: [
      'oooooooooooo',
      'o.oo.ooo.o.o',
      'c..c..c...c.',
      'c..c..a...c.',
      'a..c.....ca.',
      '...a..c...b.',
      '...b..c.....',
      '......a.....',
      '......b.....'] },
    sun: { k: {}, r: [
      '.....a.....',
      '..a..a..a..',
      '...abbba...',
      '..abbbbba..',
      'aabbabbbbaa',
      '..abbbbba..',
      '...abbba...',
      '..a..a..a..',
      '.....a.....'] },
  };
  // state: 0 = glowing, 1 = dark, 2 = warming up
  function lightObj(g, name, x, y, size, glow, state) {
    const ob = LIGHTS[name] || LIGHTS.lantern;
    const h = ob.r.length, w = Math.max(...ob.r.map(r => r.length)), px = size / Math.max(w, h);
    const ox = x + (size - w * px) / 2, oy = y + (size - h * px) / 2;
    const off = '#2f3560', offB = '#3a4170';
    const a = state === 0 ? glow : state === 2 ? mix(glow, off, 0.55) : off;
    const b = state === 0 ? '#fffbe8' : state === 2 ? mix('#fffbe8', offB, 0.6) : offB;
    if (state === 0) { g.shadowColor = glow; g.shadowBlur = size * 0.35; }
    ob.r.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const ch = row[i]; if (ch === '.') continue;
        g.fillStyle = ch === 'a' ? a : ch === 'b' ? b : (state === 0 ? (ob.k[ch] || '#888') : mix(ob.k[ch] || '#888888', '#171c3e', state === 1 ? 0.62 : 0.35));
        if (ch !== 'a' && ch !== 'b') g.shadowBlur = 0; else if (state === 0) g.shadowBlur = size * 0.35;
        g.fillRect(ox + i * px, oy + j * px, px + 0.5, px + 0.5);
      }
    });
    g.shadowBlur = 0;
  }

  // ---------- scene helpers ----------
  const W = 160, H = 96;
  function mix(a, b, t) {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const r = Math.round(((pa >> 16) & 255) * (1 - t) + ((pb >> 16) & 255) * t);
    const gg = Math.round(((pa >> 8) & 255) * (1 - t) + ((pb >> 8) & 255) * t);
    const bl = Math.round((pa & 255) * (1 - t) + (pb & 255) * t);
    return '#' + ((1 << 24) | (r << 16) | (gg << 8) | bl).toString(16).slice(1);
  }
  function mk(g) {
    const f = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    return {
      f,
      // banded, dithered vertical gradient
      sky(top, bot, y0 = 0, y1 = H, bands = 7) {
        const hgt = y1 - y0;
        for (let y = y0; y < y1; y++) {
          const t = (y - y0) / hgt * (bands - 1);
          const b = Math.floor(t), fr = t - b;
          const c1 = mix(top, bot, b / (bands - 1)), c2 = mix(top, bot, Math.min(1, (b + 1) / (bands - 1)));
          f(0, y, W, 1, c1);
          if (fr > 0.66) for (let x = (y % 2); x < W; x += 2) f(x, y, 1, 1, c2);
        }
      },
      circ(cx, cy, r, c) { for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); f(cx - w, cy + y, w * 2 + 1, 1, c); } },
      tri(cx, y, h, w, c) { for (let i = 0; i < h; i++) { const hw = Math.round((i + 1) / h * w / 2); f(cx - hw, y + i, hw * 2, 1, c); } },
      cloud(x, y, c = '#ffffff') { f(x + 3, y, 10, 3, c); f(x, y + 2, 18, 4, c); f(x + 6, y - 2, 6, 3, c); },
      stars(n, seed, maxY, c = '#ffffff') { let s = seed; for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; const x = s % W; s = (s * 9301 + 49297) % 233280; const y = s % maxY; f(x, y, 1, 1, c); } },
      win(x, y, w = 2, h = 3, c = '#fff6cf') { f(x, y, w, h, c); },
    };
  }

  function camel(S, x, y) {
    const C = '#c8955a', D = '#9a6a3a';
    S.f(x + 4, y - 13, 2, 13, D); S.f(x + 9, y - 13, 2, 13, C); S.f(x + 19, y - 13, 2, 13, D); S.f(x + 24, y - 13, 2, 13, C);
    S.f(x + 2, y - 21, 26, 9, C); S.f(x + 7, y - 26, 14, 6, C); S.f(x + 10, y - 28, 8, 3, C);
    S.f(x + 26, y - 25, 4, 8, C); S.f(x + 28, y - 31, 4, 8, C);
    S.f(x + 28, y - 34, 9, 4, C); S.f(x + 35, y - 32, 2, 2, D); S.f(x + 31, y - 33, 1, 1, '#222');
    S.f(x, y - 20, 2, 6, D);
    S.f(x + 6, y - 23, 15, 3, '#d6453d'); S.f(x + 6, y - 20, 15, 1, '#f4d35e');
  }

  function helicopter(S, g, x, y, pilot) {
    const R = '#e2483d', r = '#a8302a';
    S.f(x - 14, y - 4, 50, 1, '#3a3a3a'); S.f(x + 10, y - 3, 2, 3, '#3a3a3a');
    S.f(x, y, 24, 12, r); S.f(x + 1, y + 1, 22, 10, R);
    S.f(x + 24, y + 3, 22, 3, R); S.f(x + 44, y - 1, 3, 9, r);
    S.f(x + 3, y + 2, 9, 6, '#bfe6ff');
    if (pilot) char(g, 'jordan', x + 1, y + 1, { clip: 9 });
    S.f(x + 3, y + 2, 9, 1, '#e8f6ff');
    S.f(x + 2, y + 14, 22, 1, '#3a3a3a'); S.f(x + 6, y + 12, 1, 2, '#3a3a3a'); S.f(x + 18, y + 12, 1, 2, '#3a3a3a');
  }

  function owl(S, x, y) {
    S.f(x, y + 2, 9, 8, '#8a6a4a'); S.f(x + 1, y, 2, 2, '#8a6a4a'); S.f(x + 6, y, 2, 2, '#8a6a4a');
    S.f(x + 1, y + 3, 3, 3, '#fff'); S.f(x + 5, y + 3, 3, 3, '#fff'); S.f(x + 2, y + 4, 1, 1, '#111'); S.f(x + 6, y + 4, 1, 1, '#111');
    S.f(x + 4, y + 6, 1, 1, '#f2b632'); S.f(x - 5, y + 3, 5, 3, '#6e5238'); S.f(x + 9, y + 3, 5, 3, '#6e5238');
    S.f(x + 2, y + 10, 6, 4, '#fbf3dd'); S.f(x + 4, y + 11, 2, 1, '#c0392b');
  }

  function sparkles(S, seed, n, c = '#fff3a8') {
    let s = seed;
    for (let i = 0; i < n; i++) {
      s = (s * 9301 + 49297) % 233280; const x = s % W; s = (s * 9301 + 49297) % 233280; const y = s % 70;
      S.f(x, y, 1, 1, c); if (i % 3 === 0) { S.f(x - 1, y, 3, 1, c); S.f(x, y - 1, 1, 3, c); }
    }
  }

  function tulip(S, x, y, c) { S.f(x, y, 1, 4, '#3f9a46'); S.f(x - 1, y - 2, 3, 2, c); S.f(x - 1, y - 3, 1, 1, c); S.f(x + 1, y - 3, 1, 1, c); }

  const SCENES = {
    title(S, g) {
      S.sky('#1b2a6b', '#f39a6b', 0, 80);
      S.stars(40, 7, 40);
      S.circ(128, 22, 9, '#fff1c1'); S.circ(131, 20, 8, mix('#1b2a6b', '#f39a6b', .2));
      S.cloud(14, 30, '#f6c6b0'); S.cloud(100, 48, '#f6c6b0');
      // plane
      S.f(40, 16, 26, 4, '#f4f7ff'); S.f(62, 15, 6, 5, '#f4f7ff'); S.f(48, 12, 8, 4, '#dfe6f5'); S.f(48, 20, 8, 4, '#dfe6f5'); S.f(40, 13, 3, 3, '#d93a3a');
      for (let i = 0; i < 6; i++) S.f(44 + i * 3, 17, 1, 1, '#2f5fbf');
      S.f(0, 80, W, 16, '#2b2550'); S.f(0, 80, W, 1, '#4a3f7a');
      // suitcase
      S.f(88, 70, 18, 14, '#2a1d18'); S.f(89, 71, 16, 12, '#d6453d'); S.f(94, 67, 6, 4, '#2a1d18'); S.f(95, 68, 4, 2, '#d6453d');
      S.f(89, 76, 16, 1, '#f2b632'); S.f(92, 72, 3, 3, '#4fe0b0'); S.f(99, 78, 4, 3, '#f2c14e');
      char(g, 'jordan', 68, 58);
    },
    germany(S, g) {
      S.sky('#5aa8f0', '#d4ecff', 0, 82);
      S.cloud(10, 14); S.cloud(118, 22);
      const s = '#dcc58e', d = '#b9a06a';
      S.f(36, 24, 88, 10, s); S.f(36, 33, 88, 2, d); S.f(34, 35, 92, 4, s);
      for (let i = 0; i < 6; i++) { S.f(40 + i * 16, 39, 6, 37, s); S.f(44 + i * 16, 39, 2, 37, d); }
      S.f(30, 76, 100, 4, d);
      S.f(72, 14, 16, 10, '#3f7d63'); S.f(70, 18, 4, 6, '#3f7d63'); S.f(86, 18, 4, 6, '#3f7d63'); S.f(78, 10, 3, 4, '#3f7d63');
      S.f(0, 80, W, 16, '#b3a48c');
      for (let y = 82; y < 96; y += 3) for (let x = (y % 2) * 3; x < W; x += 6) S.f(x, y, 5, 2, '#a39279');
      S.f(4, 40, 1, 40, '#666'); S.f(5, 40, 12, 3, '#111'); S.f(5, 43, 12, 3, '#d6453d'); S.f(5, 46, 12, 3, '#f2b632');
      char(g, 'kelsey', 58, 66); char(g, 'jordan', 86, 66);
    },
    london(S, g) {
      S.sky('#26346e', '#f0a878', 0, 82);
      sparkles(S, 11, 26);
      S.f(0, 58, 104, 24, '#c9a76a'); for (let x = 2; x < 104; x += 6) { S.f(x, 54, 2, 4, '#c9a76a'); S.f(x, 62, 2, 5, '#8a6c3e'); S.f(x, 70, 2, 5, '#8a6c3e'); }
      const tw = 116;
      S.f(tw, 18, 16, 64, '#c9a76a'); S.f(tw + 2, 18, 2, 64, '#a98848');
      S.f(tw - 1, 16, 18, 3, '#a98848'); S.circ(tw + 8, 28, 6, '#2a1d18'); S.circ(tw + 8, 28, 5, '#fbf3dd');
      S.f(tw + 8, 24, 1, 5, '#222'); S.f(tw + 8, 28, 3, 1, '#222');
      S.tri(tw + 8, 2, 14, 14, '#4a5a7a'); S.f(tw + 7, 0, 2, 3, '#f2b632');
      for (let y = 40; y < 80; y += 6) { S.f(tw + 4, y, 2, 3, '#8a6c3e'); S.f(tw + 10, y, 2, 3, '#8a6c3e'); }
      S.f(0, 82, W, 14, '#59606e'); S.f(0, 82, W, 1, '#7a8291');
      // bus
      S.f(4, 58, 40, 30, '#2a1a1a'); S.f(5, 59, 38, 28, '#d93a3a');
      for (let i = 0; i < 5; i++) { S.f(7 + i * 7, 61, 5, 5, '#bfe3ff'); S.f(7 + i * 7, 73, 5, 5, '#bfe3ff'); }
      S.f(5, 69, 38, 2, '#f4d35e'); S.f(9, 86, 6, 6, '#222'); S.f(33, 86, 6, 6, '#222'); S.f(11, 88, 2, 2, '#888'); S.f(35, 88, 2, 2, '#888');
      owl(S, 70, 8);
      char(g, 'kelsey', 64, 66); char(g, 'jordan', 84, 66);
      S.f(98, 72, 6, 1, '#7a4b2a'); S.f(104, 71, 1, 1, '#fff3a8'); S.f(105, 70, 1, 1, '#fff3a8'); S.f(106, 71, 1, 1, '#fff3a8');
    },
    amsterdam(S, g) {
      S.sky('#7fc4f2', '#e3f3ff', 0, 70);
      S.cloud(60, 8);
      const cols = ['#7a3b2e', '#2f4f6f', '#c9763a', '#3d6b4f', '#9b2f3a', '#5a4a3a', '#2f4f6f', '#c08a3a', '#7a3b2e', '#4a6b8a'];
      let x = 0, i = 0;
      while (x < W) {
        const w = 14 + (i * 7) % 6, h = 34 + (i * 13) % 14, c = cols[i % cols.length], top = 68 - h;
        S.f(x, top, w, h, c);
        // step gable
        S.f(x + 2, top - 3, w - 4, 3, c); S.f(x + 4, top - 6, w - 8, 3, c); S.f(x + w / 2 - 1, top - 8, 2, 2, '#e8e0d0');
        for (let r = top + 3; r < 62; r += 8) for (let q = x + 3; q < x + w - 3; q += 5) S.f(q, r, 3, 5, '#f4efe2');
        S.f(x + w / 2 - 2, 60, 4, 8, '#3a2a20');
        x += w; i++;
      }
      S.f(0, 68, W, 12, '#9a8f84'); S.f(0, 68, W, 1, '#c5bbb0');
      S.f(0, 80, W, 16, '#3d7fb0'); for (let y = 83; y < 96; y += 4) for (let q = (y % 8); q < W; q += 12) S.f(q, y, 6, 1, '#6fb0d8');
      // bike
      S.circ(130, 76, 3, '#222'); S.circ(144, 76, 3, '#222'); S.circ(130, 76, 2, '#9a8f84'); S.circ(144, 76, 2, '#9a8f84');
      S.f(130, 72, 14, 1, '#2a6fb5'); S.f(137, 70, 1, 6, '#2a6fb5'); S.f(142, 69, 3, 1, '#222');
      // tulip stall
      S.f(4, 70, 36, 8, '#6b4a2f');
      const tc = ['#e63946', '#ffd23f', '#ff8fb8', '#f28c28', '#9b5de5', '#ffffff'];
      for (let k = 0; k < 12; k++) tulip(S, 6 + k * 3, 67, tc[k % tc.length]);
      char(g, 'gran', 70, 54); char(g, 'jordan', 92, 54);
      S.f(83, 64, 1, 5, '#3f9a46'); S.f(82, 62, 3, 2, '#e63946');
    },
    poland(S, g) {
      S.sky('#6aa7e6', '#eaf4ff', 0, 76);
      S.cloud(20, 10);
      // St Mary's two towers
      const b = '#9c3b2c';
      S.f(96, 22, 14, 56, b); S.f(116, 30, 12, 48, b); S.f(108, 40, 10, 38, b);
      S.tri(103, 4, 18, 12, '#3f7d63'); S.f(102, 0, 2, 5, '#f2b632'); S.f(99, 20, 9, 2, '#3f7d63');
      S.tri(122, 18, 12, 10, '#3f7d63');
      for (let y = 30; y < 70; y += 9) { S.f(100, y, 2, 5, '#f4e3c0'); S.f(104, y, 2, 5, '#f4e3c0'); S.f(120, y + 4, 2, 5, '#f4e3c0'); }
      S.f(110, 48, 6, 10, '#f4e3c0');
      const cols = ['#f2c14e', '#e07a5f', '#8fbfa0', '#f4e3c0', '#d98d8d'];
      for (let k = 0; k < 4; k++) {
        const x = k * 23, h = 38 - (k % 2) * 6, top = 78 - h;
        S.f(x, top, 23, h, cols[k]); S.f(x, top - 3, 23, 3, mix(cols[k], '#000000', .2));
        for (let q = 0; q < 4; q++) S.f(x + 2 + q * 5, top - 5, 2, 2, mix(cols[k], '#000000', .2));
        for (let r = top + 4; r < 72; r += 9) for (let q = x + 3; q < x + 20; q += 6) S.f(q, r, 3, 5, '#3d5a7a');
      }
      S.f(132, 50, 28, 28, '#f4e3c0'); for (let r = 54; r < 72; r += 9) for (let q = 135; q < 158; q += 6) S.f(q, r, 3, 5, '#3d5a7a');
      S.f(0, 78, W, 18, '#c9b8a0'); for (let y = 80; y < 96; y += 4) for (let q = (y % 8); q < W; q += 8) S.f(q, y, 6, 1, '#b5a389');
      [[30, 88], [44, 90], [138, 86]].forEach(([px, py]) => { S.f(px, py, 4, 3, '#8a8f9a'); S.f(px + 3, py - 1, 2, 2, '#8a8f9a'); S.f(px + 5, py - 1, 1, 1, '#f2b632'); });
      char(g, 'jordan', 72, 64);
    },
    italy(S, g) {
      S.sky('#5fa8e8', '#ffe2b8', 0, 80);
      const t = '#dcb98a', d = '#b8925e', sh = '#7a5a3a';
      S.f(16, 26, 128, 52, t);
      S.f(120, 14, 24, 12, t); S.f(16, 20, 104, 6, t);
      for (let row = 0; row < 3; row++) {
        const y = 32 + row * 15;
        S.f(16, y - 3, 128, 2, d);
        for (let x = 20; x < 140; x += 10) { S.f(x, y, 6, 9, sh); S.f(x + 1, y - 1, 4, 1, sh); }
      }
      for (let x = 124; x < 144; x += 6) S.f(x, 17, 3, 5, sh);
      S.f(16, 76, 128, 4, d);
      // cypress
      [[4, 52], [150, 54]].forEach(([x, y]) => { S.f(x + 2, y + 24, 2, 4, '#5a3a1a'); for (let i = 0; i < 24; i++) { const w = Math.max(1, Math.round(Math.sin(i / 24 * Math.PI) * 4)); S.f(x + 3 - w, y + i, w * 2, 1, '#2f6b3a'); } });
      S.f(0, 80, W, 16, '#c9a77a'); for (let y = 82; y < 96; y += 4) for (let x = (y % 8); x < W; x += 8) S.f(x, y, 6, 1, '#b8946a');
      char(g, 'jordan', 72, 66);
    },
    greece(S, g) {
      S.sky('#3d8ee6', '#cfe8ff', 0, 60);
      S.circ(140, 14, 7, '#fff1a8');
      S.f(0, 52, W, 44, '#1f6fc4'); for (let y = 56; y < 96; y += 5) for (let x = (y % 10); x < W; x += 14) S.f(x, y, 5, 1, '#5ea6ee');
      // acropolis hill
      for (let i = 0; i < 28; i++) S.f(70 - i * 2.2, 26 + i, 30 + i * 4.4, 1, i % 6 === 0 ? '#9c7a55' : '#b38f63');
      const m = '#f1e6cf';
      S.f(58, 14, 54, 4, m); S.tri(85, 7, 7, 56, m); S.f(56, 26, 58, 3, m);
      for (let x = 60; x < 112; x += 6) S.f(x, 18, 3, 8, m);
      // white houses
      const hx = [6, 22, 36, 120, 136];
      hx.forEach((x, k) => { const h = 18 + (k % 2) * 6; S.f(x, 84 - h, 14, h, '#ffffff'); S.f(x + 4, 84 - h + 6, 4, 6, '#2f7fd6'); S.f(x + 9, 84 - h + 4, 3, 3, '#2f7fd6'); });
      S.circ(29, 62, 6, '#2f7fd6'); S.f(23, 62, 13, 7, '#ffffff'); S.f(28, 54, 2, 3, '#ffffff');
      S.f(0, 84, W, 12, '#efe7da'); S.f(0, 84, W, 1, '#d8cbb7');
      S.f(64, 84, 40, 1, '#d8cbb7');
      char(g, 'jordan', 74, 70);
    },
    iceland(S, g) {
      S.sky('#070b26', '#1b2d5c', 0, 70);
      S.stars(60, 3, 60);
      for (let x = 0; x < W; x++) {
        const y1 = 18 + Math.sin(x / 13) * 7 + Math.sin(x / 5) * 2, y2 = 30 + Math.sin(x / 17 + 1) * 8;
        for (let y = Math.round(y1); y < y1 + 14; y++) if ((x + y) % 3) S.f(x, y, 1, 1, mix('#4fe0b0', '#1b2d5c', (y - y1) / 16));
        for (let y = Math.round(y2); y < y2 + 10; y++) if ((x * 7 + y) % 4) S.f(x, y, 1, 1, mix('#8a6cf0', '#1b2d5c', (y - y2) / 12));
      }
      [[0, 60, 50], [36, 46, 60], [90, 52, 70], [130, 56, 40]].forEach(([x, y, w]) => {
        for (let i = 0; i < 80 - y; i++) { const hw = Math.min(w / 2, i * 1.3); S.f(x + w / 2 - hw, y + i, hw * 2, 1, i < 5 ? '#e8f0ff' : '#28304f'); }
      });
      // church
      S.f(108, 54, 6, 22, '#d8dee8'); S.f(105, 62, 12, 14, '#c9d0dc'); S.f(102, 68, 18, 8, '#bcc4d2'); S.tri(111, 47, 7, 6, '#d8dee8');
      S.f(0, 76, W, 20, '#e8f0ff'); S.f(0, 76, W, 1, '#ffffff'); for (let x = 3; x < W; x += 11) S.f(x, 84, 4, 1, '#cdd9ee');
      char(g, 'jordan', 70, 62);
    },
    israel(S, g) {
      S.sky('#4f9be6', '#e6f2ff', 0, 74);
      S.cloud(110, 10);
      const s = '#e9cf98', d = '#c9a96a';
      S.f(0, 40, W, 40, s);
      for (let x = 0; x < W; x += 6) S.f(x, 36, 4, 4, s);
      for (let y = 46; y < 80; y += 6) for (let x = (y % 12); x < W; x += 12) S.f(x, y, 8, 1, d);
      // tower of David
      S.f(108, 14, 22, 26, s); S.f(112, 4, 14, 10, s); S.f(116, 0, 6, 4, s); S.circ(119, 3, 3, '#c8b27a');
      for (let x = 108; x < 130; x += 5) S.f(x, 11, 3, 3, s);
      S.f(116, 20, 3, 6, '#7a5a3a'); S.f(122, 26, 3, 6, '#7a5a3a');
      // gate arch
      S.f(30, 52, 18, 28, d); S.circ(39, 54, 7, '#5a4030'); S.f(32, 54, 15, 26, '#5a4030');
      S.f(0, 80, W, 16, '#d8c8a8'); for (let y = 82; y < 96; y += 4) for (let x = (y % 8); x < W; x += 8) S.f(x, y, 6, 1, '#c4b28e');
      // olive tree
      [[140, 64], [6, 62]].forEach(([x, y]) => { S.f(x + 5, y + 8, 3, 12, '#6b4a2f'); S.circ(x + 6, y + 4, 7, '#7d9a5a'); S.circ(x + 3, y + 7, 4, '#8fb36a'); S.circ(x + 10, y + 6, 4, '#6b8a4a'); });
      char(g, 'jordan', 74, 66);
    },
    jordan(S, g) {
      S.sky('#9fd4f0', '#fbe7cf', 0, 50);
      S.circ(30, 16, 8, '#fff6cf');
      for (let i = 0; i < 18; i++) S.f(0, 32 + i, W, 1, mix('#d9a58c', '#c48a74', i / 18));
      for (let x = 0; x < W; x += 1) { const h = 6 + Math.round(Math.sin(x / 9) * 3 + Math.sin(x / 4)); S.f(x, 32 - h, 1, h, '#d9a58c'); }
      S.f(0, 50, W, 46, '#3fb8c9');
      for (let y = 52; y < 96; y += 4) for (let x = (y % 9); x < W; x += 14) S.f(x, y, 6, 1, '#7fd8e2');
      S.f(0, 50, W, 2, '#f4f1e8'); for (let x = 2; x < W; x += 9) S.f(x, 52, 4, 1, '#f4f1e8');
      // floaters: rotate characters to lie on their backs
      const lie = (id, cx, cy) => { g.save(); g.translate(cx, cy); g.rotate(-Math.PI / 2); char(g, id, -7, -13); g.restore(); };
      lie('dad', 40, 66); lie('jordan', 96, 72);
      g.globalAlpha = 0.55; S.f(0, 72, W, 24, '#3fb8c9'); g.globalAlpha = 1;
      for (let x = 12; x < 150; x += 10) S.f(x, 72, 5, 1, '#bfeff5');
      // float ring + umbrella on shore
      S.f(130, 36, 1, 14, '#5a4030'); S.tri(130, 30, 6, 20, '#e07a5f');
    },
    egypt(S, g) {
      S.sky('#7cc0f0', '#ffe0a3', 0, 70);
      S.circ(26, 16, 9, '#fff4c4');
      const py = (cx, base, h, c1, c2) => { for (let i = 0; i < h; i++) { const hw = i + 1; S.f(cx - hw, base - h + i, hw, 1, c1); S.f(cx, base - h + i, hw, 1, c2); } };
      py(118, 66, 44, '#f2c46d', '#c98f3c'); py(70, 66, 30, '#f2c46d', '#c98f3c'); py(150, 66, 22, '#f2c46d', '#c98f3c');
      S.f(114, 56, 8, 10, '#3a2a1a');
      S.f(0, 66, W, 30, '#e9c27a'); for (let y = 70; y < 96; y += 5) for (let x = (y % 10); x < W; x += 16) S.f(x, y, 7, 1, '#d8ab5e');
      camel(S, 2, 92); camel(S, 50, 92); camel(S, 100, 92);
      char(g, 'mom', 9, 50, { clip: 17 }); char(g, 'dad', 57, 47, { clip: 18 }); char(g, 'jordan', 107, 50, { clip: 17 });
      S.f(4, 75, 26, 3, '#c8955a'); S.f(52, 75, 26, 3, '#c8955a'); S.f(102, 75, 26, 3, '#c8955a');
    },
    fiji(S, g) {
      S.sky('#ff9a5a', '#ffd9a0', 0, 52);
      S.circ(120, 46, 11, '#fff1b0');
      S.f(0, 50, W, 30, '#18c7b5'); for (let y = 52; y < 80; y += 4) for (let x = (y % 9); x < W; x += 13) S.f(x, y, 6, 1, '#7fe8dc');
      S.f(96, 46, 40, 6, '#3f9a5e'); S.f(104, 42, 22, 4, '#3f9a5e');
      // palms
      const palm = (x, y, h) => {
        for (let i = 0; i < h; i++) S.f(x + Math.round(Math.sin(i / h * 1.4) * 4), y - i, 2, 1, '#8a5a32');
        const tx = x + Math.round(Math.sin(1.4) * 4), ty = y - h;
        [[-8, 2], [8, 2], [-6, -3], [6, -3], [0, -5]].forEach(([dx, dy]) => { for (let k = 0; k <= 8; k++) S.f(tx + Math.round(dx * k / 8), ty + Math.round(dy * k / 8 + (k * k) / 24), 2, 2, '#2f8a4a'); });
        S.f(tx, ty + 1, 2, 2, '#6b4a2f');
      };
      palm(16, 84, 30); palm(140, 86, 26);
      S.f(0, 80, W, 16, '#f3dca8'); S.f(0, 80, W, 1, '#ffffff'); for (let x = 5; x < W; x += 17) S.f(x, 88, 2, 1, '#e0c48a');
      S.f(40, 88, 3, 2, '#ffb3cf'); S.f(120, 90, 3, 2, '#fff3e0');
      char(g, 'jordan', 72, 66);
      const lei = ['#f06292', '#fff3e0', '#ffd54f'];
      for (let i = 0; i < 6; i++) S.f(74 + i * 2, 76 + (i === 0 || i === 5 ? 0 : 1), 2, 1, lei[i % 3]);
    },
    australia(S, g) {
      S.sky('#4aa3f0', '#d6f0ff', 0, 62);
      // bridge arch
      for (let x = 0; x <= 70; x++) { const y = 30 + Math.pow((x - 35) / 35, 2) * 22; S.f(84 + x, y, 1, 2, '#6a7480'); if (x % 7 === 0) S.f(84 + x, y, 1, 54 - y, '#8a929c'); }
      S.f(80, 52, 80, 3, '#5a636e'); S.f(80, 40, 6, 16, '#c9b89a'); S.f(152, 40, 6, 16, '#c9b89a');
      S.f(0, 56, W, 26, '#2b8fd6'); for (let y = 58; y < 82; y += 4) for (let x = (y % 9); x < W; x += 13) S.f(x, y, 6, 1, '#6fc0f0');
      // opera house sails
      S.f(6, 54, 80, 6, '#d8b890');
      const sail = (x, w, h) => { for (let i = 0; i < h; i++) { const sw = Math.round(w * (1 - Math.pow(i / h, 1.6))); S.f(x, 54 - i, sw, 1, i % 4 === 0 ? '#e5e8ee' : '#ffffff'); } };
      sail(12, 22, 26); sail(30, 24, 32); sail(50, 20, 24); sail(66, 16, 18);
      S.f(0, 82, W, 14, '#c9b39a'); S.f(0, 82, W, 1, '#e8d8c2');
      char(g, 'jordan', 100, 68);
    },
    newzealand(S, g) {
      S.sky('#5fb0f0', '#e0f4ff', 0, 60);
      S.cloud(14, 8); S.cloud(126, 30);
      [[-10, 30, 70], [40, 22, 80], [96, 34, 74]].forEach(([x, y, w]) => {
        for (let i = 0; i < 70 - y; i++) { const hw = Math.min(w / 2, i * 1.4); S.f(x + w / 2 - hw, y + i, hw * 2, 1, i < 7 ? '#ffffff' : (i < 9 ? '#cfe0f0' : '#4f7a8c')); }
      });
      S.f(0, 62, W, 14, '#3a9fd6'); for (let y = 64; y < 76; y += 4) for (let x = (y % 9); x < W; x += 13) S.f(x, y, 6, 1, '#8fd0f0');
      S.f(0, 70, W, 26, '#46a85e'); for (let i = 0; i < 26; i++) S.f(0, 70 + i, W, 1, mix('#5cc06e', '#2f7a44', i / 26));
      for (let x = 4; x < W; x += 14) { S.tri(x, 74 + (x % 3) * 3, 12, 8, '#22603a'); }
      helicopter(S, g, 50, 30, true);
    },
    peru(S, g) {
      S.sky('#7fb8e8', '#f2f6f0', 0, 60);
      // Huayna Picchu
      for (let i = 0; i < 52; i++) { const hw = Math.min(26, 2 + i * 0.7); S.f(112 - hw, 10 + i, hw * 2, 1, mix('#3f8a4a', '#2a6a3a', i / 52)); }
      for (let i = 0; i < 30; i++) { const hw = Math.min(30, i * 1.6); S.f(30 - hw, 34 + i, hw * 2, 1, '#5a8a5a'); }
      S.cloud(56, 24, '#ffffff'); S.cloud(4, 30, '#eef4f8');
      // terraces
      for (let k = 0; k < 6; k++) { S.f(0, 58 + k * 6, W, 6, k % 2 ? '#5bb85d' : '#4fa852'); S.f(0, 58 + k * 6, W, 1, '#8a8a7a'); }
      // stone ruins
      const st = '#a8a49a', sd = '#7f7b72';
      [[40, 50, 16, 10], [60, 46, 22, 14], [88, 50, 14, 10], [132, 52, 20, 8]].forEach(([x, y, w, h]) => {
        S.f(x, y, w, h, st); for (let r = y + 2; r < y + h; r += 3) S.f(x, r, w, 1, sd); S.f(x + w / 2 - 2, y + h - 6, 4, 6, '#4a463e');
      });
      S.tri(71, 38, 8, 24, '#8a6a3a');
      // alpaca
      S.f(130, 74, 14, 8, '#f5ead6'); S.f(141, 64, 4, 11, '#f5ead6'); S.f(141, 62, 6, 3, '#f5ead6'); S.f(142, 60, 1, 2, '#f5ead6'); S.f(144, 60, 1, 2, '#f5ead6');
      S.f(131, 82, 2, 6, '#d9c7a8'); S.f(141, 82, 2, 6, '#d9c7a8'); S.f(133, 74, 8, 3, '#d6453d'); S.f(144, 63, 1, 1, '#111');
      char(g, 'jordan', 74, 62);
    },
    finale(S, g) {
      S.sky('#2a1f6b', '#f7b267', 0, 80);
      sparkles(S, 5, 40, '#ffe9a8');
      S.f(0, 80, W, 16, '#3a2f6e'); S.f(0, 80, W, 1, '#6a5aa8');
      // golden passport
      S.f(64, 8, 32, 40, '#7a5a12'); S.f(65, 9, 30, 38, '#f2c14e'); S.f(67, 11, 26, 34, '#e0a92c');
      S.circ(80, 24, 7, '#f7d774'); S.circ(80, 24, 5, '#e0a92c'); S.f(73, 24, 15, 1, '#f7d774'); S.f(80, 17, 1, 15, '#f7d774');
      S.f(70, 36, 20, 2, '#f7d774'); S.f(72, 40, 16, 1, '#f7d774');
      char(g, 'gran', 10, 54); char(g, 'mom', 32, 54); char(g, 'jordan', 73, 54); char(g, 'dad', 114, 51); char(g, 'kelsey', 136, 54);
      const conf = ['#e63946', '#ffd23f', '#4fe0b0', '#2f7fd6', '#ff8fb8', '#9b5de5'];
      for (let i = 0; i < 50; i++) S.f((i * 37) % W, (i * 23) % 70, 2, 1, conf[i % conf.length]);
    },
  };

  function scene(canvas, id) {
    canvas.width = W; canvas.height = H;
    const g = canvas.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, W, H);
    const S = mk(g);
    (SCENES[id] || SCENES.title)(S, g);
  }

  // portrait for the dialogue box: head and shoulders
  function portrait(canvas, id) {
    canvas.width = 20; canvas.height = 20;
    const g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, 20, 20);
    if (id === 'owl') { owl(mk(g), 6, 3); return; }
    char(g, id, 3, CH[id] && CH[id].hat ? 5 : 3);
  }

  // ---------- rubber stamps ----------
  function stamp(g, cx, cy, r, country, opts = {}) {
    g.save();
    g.translate(cx, cy);
    g.rotate(opts.rot ?? -0.12);
    g.globalAlpha = opts.alpha ?? 0.92;
    const col = opts.color || country.a;
    g.strokeStyle = col; g.fillStyle = col;
    g.lineWidth = Math.max(2, r * 0.07);
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke();
    g.lineWidth = Math.max(1, r * 0.035);
    g.beginPath(); g.arc(0, 0, r * 0.78, 0, Math.PI * 2); g.stroke();
    // text around the ring
    const txt = country.name.toUpperCase();
    g.font = `700 ${Math.round(r * 0.19)}px "Pixelify Sans", system-ui, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const span = Math.min(Math.PI * 1.3, txt.length * 0.21);
    for (let i = 0; i < txt.length; i++) {
      const a = -Math.PI / 2 - span / 2 + span * (i + 0.5) / txt.length;
      g.save(); g.rotate(a + Math.PI / 2); g.fillText(txt[i], 0, -r * 0.89); g.restore();
    }
    // bottom: date
    if (opts.date) {
      g.font = `600 ${Math.round(r * 0.14)}px "Pixelify Sans", system-ui, sans-serif`;
      g.fillText(opts.date, 0, r * 0.6);
    }
    g.globalAlpha = 1;
    // icon in centre
    const s = Math.max(1, Math.floor(r * 0.07));
    icon(g, country.prize.icon, -8 * s, -8 * s - (opts.date ? r * 0.08 : 0), s);
    g.restore();
  }

  // the golden passport cover, for icons and share images
  function passportCover(g, x, y, w, h) {
    const rr = w * 0.08;
    g.save();
    g.fillStyle = '#7a5a12'; roundRect(g, x, y, w, h, rr); g.fill();
    const grd = g.createLinearGradient(x, y, x + w, y + h);
    grd.addColorStop(0, '#ffe08a'); grd.addColorStop(0.5, '#f2c14e'); grd.addColorStop(1, '#d4951f');
    g.fillStyle = grd; roundRect(g, x + w * 0.03, y + w * 0.03, w * 0.94, h - w * 0.06, rr * 0.8); g.fill();
    g.strokeStyle = '#fff3c4'; g.lineWidth = Math.max(2, w * 0.02);
    const cx = x + w / 2, cy = y + h * 0.42, R = w * 0.24;
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(cx, cy, R * 0.45, R, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(cx - R, cy); g.lineTo(cx + R, cy); g.stroke();
    g.beginPath(); g.moveTo(cx - R * 0.87, cy - R * 0.5); g.lineTo(cx + R * 0.87, cy - R * 0.5); g.moveTo(cx - R * 0.87, cy + R * 0.5); g.lineTo(cx + R * 0.87, cy + R * 0.5); g.stroke();
    g.fillStyle = '#fff3c4'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 ${Math.round(w * 0.11)}px "Pixelify Sans", system-ui, sans-serif`;
    g.fillText('GOLDEN', cx, y + h * 0.75);
    g.fillText('PASSPORT', cx, y + h * 0.86);
    g.restore();
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  return { lightObj, LIGHTS, char, charH, icon, iconShadow, scene, portrait, stamp, passportCover, roundRect, NAMES, CH, ICONS, mix };
})();
