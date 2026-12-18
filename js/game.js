// Golden Passport: screens, progress, quizzes, sound and sharing.

// ---------- gentle sound ----------
const SND = {
  ctx: null, on: true, vol: 0.5,
  init() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; } }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  },
  tone(f, at, dur, type = 'sine', gain = 0.05) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 2400;
    o.type = type; o.frequency.value = f;
    const v = gain * this.vol;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); lp.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  play(name) {
    if (!this.on || !this.ctx) return;
    const T = (f, a, d, ty, g) => this.tone(f, a, d, ty, g);
    switch (name) {
      case 'tap': T(880, 0, 0.07, 'sine', 0.025); break;
      case 'swap': T(660, 0, 0.08, 'sine', 0.03); T(990, 0.05, 0.08, 'sine', 0.02); break;
      case 'turn': T(520, 0, 0.06, 'triangle', 0.03); break;
      case 'lantern': T(740, 0, 0.12, 'sine', 0.03); break;
      case 'link': T(784, 0, 0.12, 'sine', 0.04); T(1175, 0.07, 0.16, 'sine', 0.03); break;
      case 'solve': [523, 659, 784, 1047].forEach((f, i) => T(f, i * 0.09, 0.5, 'sine', 0.05)); break;
      case 'right': T(659, 0, 0.18, 'sine', 0.05); T(988, 0.1, 0.3, 'sine', 0.045); break;
      case 'wrong': T(330, 0, 0.25, 'sine', 0.04); T(262, 0.12, 0.3, 'sine', 0.035); break;
      case 'stamp': T(110, 0, 0.25, 'sine', 0.09); T(784, 0.18, 0.4, 'sine', 0.04); T(1047, 0.28, 0.6, 'sine', 0.04); break;
      case 'magic': [1319, 1568, 1760, 2093].forEach((f, i) => T(f, i * 0.06, 0.35, 'sine', 0.02)); break;
      case 'page': T(1200, 0, 0.04, 'triangle', 0.015); break;
      case 'golden': [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => T(f, i * 0.12, 0.9, 'sine', 0.045)); break;
    }
  },
};

// ---------- save data ----------
const SAVE_KEY = 'golden-passport-save-v1';
function freshState(keep = {}) {
  return {
    v: 1, hints: 3, sound: keep.sound ?? true, vol: keep.vol ?? 0.5, seenHow: keep.seenHow || {},
    c: {}, asked: {}, journeyStart: Date.now(), journeyTime: 0, golden: null,
    daily: keep.daily || {}, history: keep.history || [], quizRight: 0, quizTotal: 0,
  };
}
let S = freshState();
let PREVIEW = false; // Kelsey's preview: everything unlocked, nothing saved
const Store = {
  ok: true,
  load() {
    try { const raw = localStorage.getItem(SAVE_KEY); if (raw) return JSON.parse(raw); } catch (e) { this.ok = false; }
    return null;
  },
  save() {
    if (PREVIEW) return;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { this.ok = false; }
  },
};
const cs = id => (S.c[id] = S.c[id] || { intro: false, done: {}, quiz: [false, false, false], stamp: null });

// ---------- small utilities ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function fmt(ms) {
  if (ms == null) return '';
  const s = Math.round(ms / 1000);
  if (s < 3600) return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  return `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}m`;
}
function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function niceDate(key) { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); }
const CI = id => COUNTRIES.findIndex(c => c.id === id);
const stamps = () => COUNTRIES.filter(c => S.c[c.id] && S.c[c.id].stamp).length;
const unlocked = ci => PREVIEW || ci === 0 || !!(S.c[COUNTRIES[ci - 1].id] && S.c[COUNTRIES[ci - 1].id].stamp);
const solvedCount = id => Object.keys((S.c[id] || { done: {} }).done).length;
const hintWord = (c, plural) => (c && c.magic ? (plural ? 'spells' : 'spell') : (plural ? 'tips' : 'tip'));
function streak() {
  let n = 0; const d = new Date();
  for (;;) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (S.daily[k] != null) { n++; d.setDate(d.getDate() - 1); } else if (n === 0 && k === today()) { d.setDate(d.getDate() - 1); } else break;
  }
  return n;
}

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}

function sceneCanvas(id, cls = 'scene') {
  const c = document.createElement('canvas'); c.className = cls; ART.scene(c, id); return c;
}
function iconCanvas(name, scale = 4, locked = false) {
  const c = document.createElement('canvas'); c.width = 16 * scale; c.height = 16 * scale; c.className = 'icon';
  const g = c.getContext('2d');
  if (locked) ART.iconShadow(g, name, 0, 0, scale, 'rgba(255,255,255,.14)'); else ART.icon(g, name, 0, 0, scale);
  return c;
}

const ICO = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  snd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.6" fill="currentColor"/><circle cx="18" cy="5.5" r="2.6" fill="currentColor"/><circle cx="18" cy="18.5" r="2.6" fill="currentColor"/><path d="M8.3 10.8l7.4-4M8.3 13.2l7.4 4" stroke="currentColor" stroke-width="2"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 7.4H22l-6 4.6 2.3 7.6L12 17l-6.3 4.6L8 14 2 9.4h7.4z" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 018 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9.3 9.4a2.8 2.8 0 015.4 1c0 2-2.7 2.3-2.7 4.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.3" fill="currentColor"/></svg>',
};
const hintPill = c => `<span class="pill" title="${hintWord(c, true)}">${ICO.star}<b>${S.hints}</b></span>`;
const soundBtn = () => `<button class="ib" id="sndBtn" aria-label="${S.sound ? 'Mute sound' : 'Turn sound on'}">${S.sound ? ICO.snd : ICO.mute}</button>`;
function bindSound() {
  const b = $('#sndBtn'); if (!b) return;
  b.onclick = () => { S.sound = !S.sound; SND.on = S.sound; Store.save(); b.innerHTML = S.sound ? ICO.snd : ICO.mute; b.setAttribute('aria-label', S.sound ? 'Mute sound' : 'Turn sound on'); if (S.sound) { SND.init(); SND.play('tap'); } };
}

// ---------- modal ----------
function modal(html, opts = {}) {
  const m = $('#modal');
  m.innerHTML = `<div class="sheet ${opts.cls || ''}" role="dialog" aria-modal="true">${html}</div>`;
  m.classList.remove('hidden');
  m.onclick = e => { if (e.target === m && opts.dismiss) (opts.onDismiss || closeModal)(); };
  return m.firstElementChild;
}
function closeModal() { const m = $('#modal'); m.classList.add('hidden'); m.innerHTML = ''; }

// ---------- routing (hash keeps Android's back button working) ----------
let board = null, timer = null;
function go(hash) { if (location.hash === '#' + hash) route(); else location.hash = hash; }
function route() {
  if (board) { board.destroy(); board = null; }
  stopTimer();
  closeModal();
  const h = location.hash.slice(1);
  window.scrollTo(0, 0);
  if (!h || h === 'title') return title();
  if (h === 'home') return home();
  if (h === 'suitcase') return suitcase();
  if (h === 'passport') return passport();
  if (h === 'daily') return daily();
  if (h === 'preview') return previewHub();
  if (PREVIEW && /^daily-\d{4}-\d\d-\d\d$/.test(h)) return daily(h.slice(6));
  if (h === 'finale') return S.golden ? finale() : home();
  let m = h.match(/^c-([a-z]+)$/);
  if (m && CI(m[1]) >= 0 && unlocked(CI(m[1]))) return country(CI(m[1]));
  m = h.match(/^p-([a-z]+)-(\d+)$/);
  if (m && CI(m[1]) >= 0) { const ci = CI(m[1]), p = +m[2]; if (unlocked(ci) && p >= 0 && p < 10 && puzzleOpen(ci, p)) return puzzle(ci, p); }
  return home();
}
window.addEventListener('hashchange', route);

// ---------- title ----------
function title() {
  const started = stamps() > 0 || Object.keys(S.c).length > 0;
  app.innerHTML = `<main class="screen title-screen">
    <div class="title-art"></div>
    <h1>${esc(PLAYER)}'s<br><span>Golden Passport</span></h1>
    <p class="lede">Fourteen places. A hundred and forty puzzles. One golden passport.</p>
    <button class="btn gold big" id="startBtn">${started ? 'Continue journey' : 'Start the journey'}</button>
    <p class="fine">Best played with the sound on low. You can mute it any time.</p>
  </main>`;
  $('.title-art').appendChild(sceneCanvas('title'));
  $('#startBtn').onclick = () => {
    SND.init(); SND.play('magic');
    if (!S.seenWelcome) {
      S.seenWelcome = true; Store.save();
      const sh = modal(`<h2>Welcome aboard, ${esc(PLAYER)}!</h2>
        <p>Your passport has 14 empty pages. Solve the 10 puzzles in each place, pass the local quiz, and earn its stamp, plus a souvenir for your suitcase.</p>
        <p>Answer trivia right to earn <b>travel tips</b> ${ICO.star}. Spend a tip when a puzzle has you stuck.</p>
        <p>Collect all 14 stamps for the <b>Golden Passport</b>.</p>
        <button class="btn gold" id="ok">Let's go</button>`);
      $('#ok', sh).onclick = () => { closeModal(); go('home'); };
    } else go('home');
  };
}

// ---------- home / route map ----------
function home() {
  const n = stamps(), dk = today(), dDone = S.daily[dk] != null;
  app.innerHTML = `<main class="screen home">
    <header class="top"><div class="brand">Golden Passport</div>${hintPill()}${soundBtn()}<button class="ib" id="setBtn" aria-label="Settings">${ICO.gear}</button></header>
    <section class="hero">
      <div class="hero-art"></div>
      <div class="hero-bar"><div><b>${n}</b> of 14 stamps</div><div class="meter"><i style="width:${(n / 14) * 100}%"></i></div></div>
    </section>
    ${S.golden ? `<button class="golden-banner" id="goldBtn"><span>Golden Passport holder</span><small>Every puzzle and the daily challenge stay open. Tap to admire it.</small></button>` : ''}
    <nav class="actions">
      <button class="act daily ${dDone ? 'done' : ''}" id="dailyBtn"><small>Daily challenge · ${esc(niceDate(dk))}</small><b>${dDone ? 'Solved in ' + fmt(S.daily[dk]) : 'New puzzle today'}</b>${streak() > 1 ? `<em>${streak()} day streak</em>` : ''}</button>
      <button class="act" id="suitBtn"><small>Suitcase</small><b>${n} souvenir${n === 1 ? '' : 's'}</b></button>
      <button class="act" id="passBtn"><small>Passport</small><b>View stamps</b></button>
      <button class="act" id="shareBtn"><small>Share</small><b>My progress</b></button>
    </nav>
    <h2 class="sec">The route</h2>
    <ol class="route"></ol>
  </main>`;
  $('.hero-art').appendChild(sceneCanvas(S.golden ? 'finale' : 'title'));
  const ol = $('.route');
  COUNTRIES.forEach((c, ci) => {
    const st = S.c[c.id], open = unlocked(ci), solved = solvedCount(c.id), done = st && st.stamp;
    const li = document.createElement('li');
    li.className = `card ${open ? '' : 'locked'} ${done ? 'stamped' : ''}`;
    li.style.setProperty('--a', c.a);
    li.innerHTML = `<button ${open ? '' : 'disabled'} aria-label="${esc(c.name)}">
      <span class="thumb"></span>
      <span class="info"><b>${esc(c.name)}</b><small>${esc(c.sub)}</small>
        ${open ? `<span class="meter sm"><i style="width:${solved * 10}%"></i></span><small class="prog">${done ? 'Stamp collected' : solved + ' of 10 puzzles'}</small>` : `<small class="prog">${ICO.lock} Earn the ${esc(COUNTRIES[ci - 1].name)} stamp to unlock</small>`}
      </span>
      <span class="badge">${done ? '' : `<i>${ci + 1}</i>`}</span>
    </button>`;
    const th = sceneCanvas(c.id, 'scene'); $('.thumb', li).appendChild(th);
    if (done) {
      const sc = document.createElement('canvas'); sc.width = 120; sc.height = 120; ART.stamp(sc.getContext('2d'), 60, 60, 52, c, {});
      $('.badge', li).appendChild(sc);
    }
    if (open) $('button', li).onclick = () => { SND.play('page'); go('c-' + c.id); };
    ol.appendChild(li);
  });
  bindSound();
  $('#setBtn').onclick = settings;
  $('#dailyBtn').onclick = () => go('daily');
  $('#suitBtn').onclick = () => go('suitcase');
  $('#passBtn').onclick = () => go('passport');
  $('#shareBtn').onclick = () => shareImage(S.golden ? 'golden' : 'progress');
  if ($('#goldBtn')) $('#goldBtn').onclick = () => go('finale');
  // scroll the next destination into view
  const next = COUNTRIES.findIndex((c, ci) => unlocked(ci) && !(S.c[c.id] && S.c[c.id].stamp));
  if (next > 1) setTimeout(() => { const el = ol.children[next]; if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 250);
}

// ---------- country ----------
function puzzleOpen(ci, p) { if (PREVIEW) return true; const st = S.c[COUNTRIES[ci].id]; return p === 0 || !!(st && st.done[p - 1] != null); }
const CHECKPOINT = { 3: 0, 6: 1, 9: 2 };

function country(ci) {
  const c = COUNTRIES[ci], st = cs(c.id);
  app.innerHTML = `<main class="screen country" style="--a:${c.a};--b:${c.b}">
    <header class="top"><button class="ib" id="backBtn" aria-label="Back to the route">${ICO.back}</button><div class="brand">${esc(c.name)}<small>${esc(c.sub)}</small></div>${hintPill(c)}${soundBtn()}</header>
    <section class="stage"><div class="stage-art"></div><div class="talk" id="talk" hidden></div></section>
    <div class="row-btns"><button class="btn ghost sm" id="storyBtn">Replay story</button>${st.stamp ? `<button class="btn ghost sm" id="stampShare">${ICO.share} Share stamp</button>` : ''}</div>
    <h2 class="sec">Puzzles <small>${solvedCount(c.id)} of 10</small></h2>
    <div class="levels"></div>
    ${st.stamp ? `<div class="souvenir"><span class="sv-ic"></span><div><small>Souvenir</small><b>${esc(c.prize.name)}</b><p>${esc(c.prize.desc)}</p></div></div>` : `<p class="note">Local quizzes come after puzzles 3, 6 and 9. Puzzle 10 leads to passport control.</p>`}
  </main>`;
  $('.stage-art').appendChild(sceneCanvas(c.id));
  if (c.magic) $('.stage').classList.add('magic');
  const lv = $('.levels');
  for (let p = 0; p < 10; p++) {
    const sp = PZ.specFor(ci, p), done = st.done[p] != null, open = puzzleOpen(ci, p);
    const b = document.createElement('button');
    b.className = `lvl ${done ? 'done' : ''} ${open ? '' : 'locked'} ${p === 9 ? 'boss' : ''}`;
    b.disabled = !open;
    b.innerHTML = `<b>${p === 9 ? 'Stamp' : p + 1}</b><small>${open ? esc(pzName(c, sp.type)) : ''}</small>${done ? `<em>${fmt(st.done[p])}</em>` : ''}${!open ? ICO.lock : ''}${!PREVIEW && CHECKPOINT[p] != null && !st.quiz[CHECKPOINT[p]] && open ? '<i class="q">Quiz</i>' : ''}`;
    b.onclick = () => openPuzzle(ci, p);
    lv.appendChild(b);
  }
  if (st.stamp) $('.sv-ic').appendChild(iconCanvas(c.prize.icon, 4));
  bindSound();
  $('#backBtn').onclick = () => go('home');
  $('#storyBtn').onclick = () => story(c, c.intro);
  if ($('#stampShare')) $('#stampShare').onclick = () => shareImage('stamp', ci);
  if (!st.intro) { st.intro = true; Store.save(); story(c, c.intro); }
  else idleTalk(c);
}
function idleTalk(c) {
  const st = cs(c.id), t = $('#talk'); if (!t) return;
  const who = { germany: 'kelsey', london: 'kelsey', amsterdam: 'gran', jordan: 'dad', egypt: 'mom' }[c.id] || 'jordan';
  let line;
  if (st.stamp) line = c.stamp[1];
  else if (solvedCount(c.id) === 0) line = 'Tap puzzle 1 to get started!';
  else line = `${10 - solvedCount(c.id)} puzzle${10 - solvedCount(c.id) === 1 ? '' : 's'} to go until passport control.`;
  showLine(c, st.stamp ? c.stamp[0] : who, line, null);
}
function showLine(c, who, text, onNext, last) {
  const t = $('#talk'); if (!t) return;
  t.hidden = false;
  t.innerHTML = `<span class="face"></span><div><b>${esc(ART.NAMES[who] || who)}</b><p>${esc(text)}</p></div>${onNext ? `<button class="next" aria-label="${last ? 'Done' : 'Next'}">${last ? 'OK' : 'Next'}</button>` : ''}`;
  const pc = document.createElement('canvas'); ART.portrait(pc, who); $('.face', t).appendChild(pc);
  if (onNext) { t.onclick = () => { SND.play('page'); onNext(); }; t.classList.add('live'); } else { t.onclick = null; t.classList.remove('live'); }
}
function story(c, lines, done) {
  let i = 0;
  const step = () => {
    if (i >= lines.length) { if (done) done(); else idleTalk(c); return; }
    const [who, text] = lines[i++];
    if (who === 'owl') SND.play('magic');
    showLine(c, who, text, step, i === lines.length);
  };
  step();
}

function openPuzzle(ci, p) {
  const c = COUNTRIES[ci], st = cs(c.id);
  const cp = CHECKPOINT[p];
  if (!PREVIEW && cp != null && !st.quiz[cp]) {
    quiz(ci, 'local', () => { st.quiz[cp] = true; Store.save(); go(`p-${c.id}-${p}`); });
    return;
  }
  go(`p-${c.id}-${p}`);
}

// ---------- puzzle screen (also used for the daily challenge) ----------
function startTimer() { timer = { start: performance.now(), acc: 0, running: true }; }
function pauseTimer() { if (timer && timer.running) { timer.acc += performance.now() - timer.start; timer.running = false; } }
function resumeTimer() { if (timer && !timer.running) { timer.start = performance.now(); timer.running = true; } }
function elapsed() { if (!timer) return 0; return timer.acc + (timer.running ? performance.now() - timer.start : 0); }
function stopTimer() { const e = elapsed(); timer = null; return e; }
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseTimer(); else resumeTimer(); });

function puzzleScreen({ c, spec, heading, sub, onSolved, back }) {
  const info = PUZZLE_INFO[spec.type], local = (c.pz && c.pz[spec.type]) || {}, name = pzName(c, spec.type);
  const k3 = spec.type === 'lights' && PZ.genLights(spec).k === 3;
  app.innerHTML = `<main class="screen play" style="--a:${c.a};--b:${c.b}">
    <header class="top"><button class="ib" id="backBtn" aria-label="Back">${ICO.back}</button><div class="brand">${esc(heading)}<small>${esc(sub)}</small></div><button class="ib" id="howBtn" aria-label="How to play">${ICO.help}</button>${soundBtn()}</header>
    <div class="board-wrap ${c.magic ? 'magic' : ''}"><div class="board-host" id="host"></div></div>
    <p class="status" id="status">${esc(local.say || info.how)}</p>
    <div class="tools">
      <button class="btn ghost" id="resetBtn">Start over</button>
      <button class="btn gold" id="hintBtn">${ICO.star} Use a ${hintWord(c)} <b>${S.hints}</b></button>
    </div>
    ${PREVIEW ? '<button class="btn ghost sm reveal" id="revealBtn">Preview: show the solution</button>' : ''}
    <div class="win" id="win" hidden></div>
  </main>`;
  bindSound();
  $('#backBtn').onclick = back;
  const how = () => {
    const sh = modal(`<small class="kicker">${esc(c.name)}</small><h2>${esc(name)}</h2>${local.say ? `<p class="say">${esc(local.say)}</p>` : ''}<p><b>How to play:</b> ${esc(info.how)}</p>${k3 ? '<p>Here each tap moves a tile one step: dark, then warming up, then glowing.</p>' : ''}${spec.type === 'hue' ? '<p>Tip: work outward from the tiles with dots, one row at a time.</p>' : ''}<button class="btn gold" id="ok">Got it</button>`, { dismiss: true });
    $('#ok', sh).onclick = () => { closeModal(); resumeTimer(); };
    pauseTimer();
  };
  $('#howBtn').onclick = how;
  const status = $('#status');
  board = PZ.make($('#host'), spec, c, () => {
    const ms = stopTimer();
    SND.play(c.magic ? 'magic' : 'solve');
    setTimeout(() => SND.play('solve'), c.magic ? 250 : 0);
    $('.board-wrap').classList.add('solved');
    $('.tools').hidden = true; status.hidden = true;
    onSolved(ms, $('#win'));
  }, (moves, msg) => { if (msg) { status.textContent = msg; status.classList.add('warn'); } else { status.classList.remove('warn'); status.textContent = `Moves: ${moves}`; } });
  if ($('#revealBtn')) $('#revealBtn').onclick = () => board.reveal();
  $('#resetBtn').onclick = () => { board.reset(); status.textContent = 'Fresh start.'; status.classList.remove('warn'); };
  $('#hintBtn').onclick = () => {
    if (S.hints <= 0) { toast(`No ${hintWord(c, true)} left. Answer quiz questions or solve the daily challenge to earn more.`); return; }
    if (board.hint()) {
      S.hints--; Store.save();
      $('#hintBtn b').textContent = S.hints;
      SND.play(c.magic ? 'magic' : 'link');
      if (c.magic) { const w = $('.board-wrap'); w.classList.remove('spell'); void w.offsetWidth; w.classList.add('spell'); }
      if (spec.type === 'lights') status.textContent = 'Try tapping the tile with the dashed outline.';
    }
  };
  startTimer();
  const seenKey = c.id + '-' + spec.type;
  if (!S.seenHow[seenKey]) { S.seenHow[seenKey] = true; S.seenHow[spec.type] = true; Store.save(); how(); }
}

function puzzle(ci, p) {
  const c = COUNTRIES[ci], st = cs(c.id), spec = PZ.specFor(ci, p);
  puzzleScreen({
    c, spec,
    heading: p === 9 ? `${c.name} · Stamp puzzle` : `${c.name} · ${p + 1} of 10`,
    sub: pzName(c, spec.type),
    back: () => go('c-' + c.id),
    onSolved(ms, win) {
      const first = st.done[p] == null;
      const best = first || ms < st.done[p];
      if (first) S.journeyTime += ms;
      if (best) st.done[p] = Math.round(ms);
      Store.save();
      const nextLabel = p === 9 ? (st.stamp ? 'Back to ' + c.name : 'Go to passport control') : 'Next puzzle';
      win.hidden = false;
      win.innerHTML = `<h2>${p === 9 ? 'Stamp puzzle solved!' : 'Solved!'}</h2><p>${fmt(ms)}${!first && best ? ' · new best time' : (!first ? ' · best ' + fmt(st.done[p]) : '')}</p>
        <div class="row-btns"><button class="btn ghost" id="toC">${esc(c.name)}</button><button class="btn gold" id="nextBtn">${nextLabel}</button></div>`;
      $('#toC').onclick = () => go('c-' + c.id);
      $('#nextBtn').onclick = () => {
        if (p === 9) { if (st.stamp) go('c-' + c.id); else passportControl(ci); }
        else openPuzzle(ci, p + 1);
      };
      setTimeout(() => win.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 100);
    },
  });
}

// ---------- quiz ----------
function pickQuestion(c) {
  const asked = S.asked[c.id] = S.asked[c.id] || [];
  let pool = c.quiz.map((q, i) => i).filter(i => !asked.includes(i));
  if (!pool.length) { asked.length = 0; pool = c.quiz.map((q, i) => i); }
  const i = pool[Math.floor(Math.random() * pool.length)];
  asked.push(i); Store.save();
  return c.quiz[i];
}
function quiz(ci, kind, onDone) {
  const c = COUNTRIES[ci], q = pickQuestion(c);
  const opts = q.a.map((t, i) => ({ t, right: i === 0 }));
  for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
  const passport = kind === 'passport';
  const sh = modal(`<div class="quiz" style="--a:${c.a}">
    <small class="kicker">${passport ? 'Passport control' : 'Local quiz'} · ${esc(c.name)}</small>
    <h2>${esc(q.q)}</h2>
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>
    ${q.lang ? `<button class="btn ghost sm" id="askK">Ask Kelsey for help</button>` : ''}
    <div class="after" hidden></div>
  </div>`, { cls: 'quiz-sheet' });
  if (q.lang) {
    $('#askK', sh).onclick = e => {
      const wrong = $$('.opt', sh).filter(b => !opts[+b.dataset.i].right && !b.disabled);
      wrong.slice(0, 2).forEach(b => { b.disabled = true; b.classList.add('gone'); });
      e.target.outerHTML = `<p class="kelsey">Kelsey whispers: "Psst, it's one of these two!"</p>`;
      SND.play('tap');
    };
  }
  $$('.opt', sh).forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i].right;
    $$('.opt', sh).forEach(x => { x.disabled = true; if (opts[+x.dataset.i].right) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    if ($('#askK', sh)) $('#askK', sh).remove();
    S.quizTotal++; if (ok) { S.quizRight++; S.hints++; }
    Store.save();
    SND.play(ok ? 'right' : 'wrong');
    const after = $('.after', sh); after.hidden = false;
    const reward = ok ? `<p class="reward">${ICO.star} +1 ${hintWord(c)}! You have ${S.hints}.</p>` : '';
    let msg;
    if (passport) msg = ok ? 'The officer smiles and reaches for the stamp...' : 'The officer smiles: "Not quite. Let\'s try another one."';
    else msg = ok ? 'Correct!' : 'Not this time. On to the next puzzle!';
    after.innerHTML = `<p class="verdict ${ok ? 'yes' : 'no'}">${esc(msg)}</p><p class="fact">${esc(q.f)}</p>${reward}<button class="btn gold" id="qNext">${passport ? (ok ? 'Get my stamp' : 'Another question') : 'Continue'}</button>`;
    $('#qNext', sh).onclick = () => {
      closeModal();
      if (passport && !ok) quiz(ci, kind, onDone);
      else onDone(ok);
    };
    after.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
}
function passportControl(ci) {
  quiz(ci, 'passport', () => awardStamp(ci));
}

// ---------- stamp ceremony ----------
function awardStamp(ci) {
  const c = COUNTRIES[ci], st = cs(c.id);
  st.stamp = today(); Store.save();
  ceremony(ci, true);
}
function ceremony(ci, animate) {
  const c = COUNTRIES[ci], st = cs(c.id);
  const n = stamps();
  const sh = modal(`<div class="ceremony" style="--a:${c.a}">
    <small class="kicker">Stamp ${n} of 14</small>
    <canvas id="stampCv" width="520" height="520"></canvas>
    <h2>${esc(c.name)} stamp collected!</h2>
    <div class="prize"><span class="pz-ic"></span><div><small>Packed in your suitcase</small><b>${esc(c.prize.name)}</b><p>${esc(c.prize.desc)}</p></div></div>
    <p class="said"><b>${esc(ART.NAMES[c.stamp[0]])}:</b> ${esc(c.stamp[1])}</p>
    <div class="row-btns"><button class="btn ghost" id="shareSt">${ICO.share} Share</button><button class="btn gold" id="cont">${n === 14 ? 'Open the Golden Passport' : 'Continue'}</button></div>
  </div>`, { cls: 'ceremony-sheet' });
  $('.pz-ic', sh).appendChild(iconCanvas(c.prize.icon, 4));
  const cv = $('#stampCv', sh), g = cv.getContext('2d');
  const t0 = performance.now();
  const anim = now => {
    const t = animate ? Math.min(1, (now - t0) / 520) : 1;
    g.clearRect(0, 0, 520, 520);
    const ease = t < 1 ? 1 + (1 - t) * 1.4 : 1;
    g.save(); g.translate(260, 260); g.scale(ease, ease); g.translate(-260, -260);
    ART.stamp(g, 260, 260, 210, c, { date: niceDate(st.stamp), alpha: Math.min(0.95, t * 1.4) });
    g.restore();
    if (t < 1) requestAnimationFrame(anim); else if (animate) SND.play('stamp');
  };
  document.fonts.ready.then(() => requestAnimationFrame(anim));
  $('#shareSt', sh).onclick = () => shareImage('stamp', ci, () => ceremony(ci, false));
  $('#cont', sh).onclick = () => {
    closeModal();
    if (PREVIEW) { go('preview'); return; }
    if (n === 14 && !S.golden) { S.golden = { at: Date.now(), time: S.journeyTime }; Store.save(); go('finale'); }
    else go('home');
  };
}

// ---------- daily challenge ----------
function daily(dk = today()) {
  const spec = PZ.dailySpec(dk);
  const ci = PZ.hash(dk) % COUNTRIES.length, c = COUNTRIES[ci];
  puzzleScreen({
    c, spec,
    heading: `Daily challenge · ${niceDate(dk)}`,
    sub: `${pzName(c, spec.type)} · ${c.name}`,
    back: () => go('home'),
    onSolved(ms, win) {
      const first = S.daily[dk] == null;
      if (first || ms < S.daily[dk]) S.daily[dk] = Math.round(ms);
      if (first) S.hints++;
      Store.save();
      win.hidden = false;
      if (PREVIEW) { win.hidden = false; win.innerHTML = `<h2>Daily challenge solved!</h2><p>${fmt(ms)}</p><div class="row-btns"><button class="btn gold" id="homeBtn">Back to the preview list</button></div>`; $('#homeBtn').onclick = () => go('preview'); return; }
      win.innerHTML = `<h2>Daily challenge solved!</h2><p>${fmt(ms)}${first ? ` · +1 travel tip ${ICO.star}` : ' · best ' + fmt(S.daily[dk])}</p><p class="fine">${streak()} day streak. A new puzzle arrives tomorrow.</p>
        <div class="row-btns"><button class="btn ghost" id="shareD">${ICO.share} Share</button><button class="btn gold" id="homeBtn">Back to the route</button></div>`;
      $('#homeBtn').onclick = () => go('home');
      $('#shareD').onclick = () => shareImage('daily');
    },
  });
}

// ---------- suitcase ----------
function suitcase() {
  app.innerHTML = `<main class="screen suitcase">
    <header class="top"><button class="ib" id="backBtn" aria-label="Back">${ICO.back}</button><div class="brand">Suitcase<small>${stamps()} of 14 souvenirs</small></div>${soundBtn()}</header>
    <div class="case"><div class="handle"></div><div class="items"></div></div>
    <p class="note">Every stamp packs a souvenir. Collect them all!</p>
  </main>`;
  const box = $('.items');
  COUNTRIES.forEach(c => {
    const have = S.c[c.id] && S.c[c.id].stamp;
    const d = document.createElement('div'); d.className = 'item' + (have ? '' : ' empty');
    d.appendChild(iconCanvas(c.prize.icon, 4, !have));
    const t = document.createElement('div'); t.innerHTML = have ? `<b>${esc(c.prize.name)}</b><small>${esc(c.name)}</small>` : `<b>?</b><small>${esc(c.name)}</small>`;
    d.appendChild(t);
    if (have) d.onclick = () => { const sh = modal(`<div class="prize big"><span class="pz-ic"></span><div><small>${esc(c.name)} · ${esc(niceDate(S.c[c.id].stamp))}</small><b>${esc(c.prize.name)}</b><p>${esc(c.prize.desc)}</p></div></div><button class="btn gold" id="ok">Close</button>`, { dismiss: true }); $('.pz-ic', sh).appendChild(iconCanvas(c.prize.icon, 6)); $('#ok', sh).onclick = closeModal; };
    box.appendChild(d);
  });
  bindSound();
  $('#backBtn').onclick = () => go('home');
}

// ---------- passport ----------
function passport() {
  app.innerHTML = `<main class="screen passport">
    <header class="top"><button class="ib" id="backBtn" aria-label="Back">${ICO.back}</button><div class="brand">Passport<small>${stamps()} of 14 stamps</small></div><button class="ib" id="shareP" aria-label="Share">${ICO.share}</button></header>
    <div class="cover-wrap"><canvas id="cover" width="300" height="420"></canvas><p>${S.golden ? `Golden Passport awarded ${esc(new Date(S.golden.at).toLocaleDateString())}` : `Holder: ${esc(PLAYER)} · Solo traveller`}</p></div>
    <div class="pages"></div>
  </main>`;
  const g = $('#cover').getContext('2d');
  const drawCover = () => {
    g.clearRect(0, 0, 300, 420);
    if (S.golden) ART.passportCover(g, 10, 10, 280, 400);
    else {
      g.fillStyle = '#233a7a'; ART.roundRect(g, 10, 10, 280, 400, 22); g.fill();
      g.strokeStyle = '#c9d4ff'; g.lineWidth = 4; g.beginPath(); g.arc(150, 170, 62, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.ellipse(150, 170, 28, 62, 0, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(88, 170); g.lineTo(212, 170); g.stroke();
      g.fillStyle = '#c9d4ff'; g.textAlign = 'center'; g.font = '700 30px "Pixelify Sans", sans-serif'; g.fillText('PASSPORT', 150, 300);
      g.font = '600 18px "Pixelify Sans", sans-serif'; g.fillText(`${stamps()} / 14 STAMPS`, 150, 334);
    }
  };
  document.fonts.ready.then(drawCover); drawCover();
  const pages = $('.pages');
  COUNTRIES.forEach((c, i) => {
    const have = S.c[c.id] && S.c[c.id].stamp;
    const cv = document.createElement('canvas'); cv.width = 240; cv.height = 240; cv.className = 'pstamp';
    const draw = () => {
      const pg = cv.getContext('2d'); pg.clearRect(0, 0, 240, 240);
      if (have) ART.stamp(pg, 120, 120, 100, c, { date: niceDate(have), rot: ((i * 37) % 30 - 15) / 100 });
      else { pg.strokeStyle = 'rgba(60,50,90,.25)'; pg.setLineDash([8, 8]); pg.lineWidth = 3; pg.beginPath(); pg.arc(120, 120, 96, 0, Math.PI * 2); pg.stroke(); pg.setLineDash([]); pg.fillStyle = 'rgba(60,50,90,.45)'; pg.font = '700 24px "Pixelify Sans", sans-serif'; pg.textAlign = 'center'; pg.fillText(c.name, 120, 128); }
    };
    document.fonts.ready.then(draw); draw();
    pages.appendChild(cv);
  });
  $('#backBtn').onclick = () => go('home');
  $('#shareP').onclick = () => shareImage(S.golden ? 'golden' : 'progress');
}

// ---------- finale ----------
function finale() {
  SND.play('golden');
  app.innerHTML = `<main class="screen finale">
    <div class="fin-art"></div>
    <canvas id="gp" width="300" height="420"></canvas>
    <h1>Congratulations, ${esc(PLAYER)}!</h1>
    <p class="lede">You are now the ultimate traveler and have been awarded a Golden Passport! Have fun on your next adventure!</p>
    <div class="stats"><div><b>14</b><small>stamps</small></div><div><b>140</b><small>puzzles</small></div><div><b>${fmt(S.golden.time)}</b><small>journey time</small></div></div>
    <div class="row-btns"><button class="btn gold" id="shareG">${ICO.share} Share my Golden Passport</button></div>
    <div class="row-btns"><button class="btn ghost" id="suitB">Suitcase</button><button class="btn ghost" id="homeB">Back to the route</button></div>
    <p class="fine">Retired traveler mode: every puzzle and the daily challenge stay open. Want to race your time? Start a new journey from Settings.</p>
  </main>`;
  $('.fin-art').appendChild(sceneCanvas('finale'));
  const g = $('#gp').getContext('2d');
  document.fonts.ready.then(() => { g.clearRect(0, 0, 300, 420); ART.passportCover(g, 10, 10, 280, 400); });
  ART.passportCover(g, 10, 10, 280, 400);
  confetti();
  $('#shareG').onclick = () => shareImage('golden');
  $('#suitB').onclick = () => go('suitcase');
  $('#homeB').onclick = () => go('home');
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'); cv.className = 'confetti'; document.body.appendChild(cv);
  const W = cv.width = innerWidth, H = cv.height = innerHeight, g = cv.getContext('2d');
  const cols = ['#e63946', '#ffd23f', '#4fe0b0', '#2f7fd6', '#ff8fb8', '#9b5de5', '#f2c14e'];
  const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * W, y: -Math.random() * H, v: 1.5 + Math.random() * 2.5, w: 4 + Math.random() * 5, c: cols[(Math.random() * cols.length) | 0], s: Math.random() * 6 }));
  const t0 = performance.now();
  const f = now => {
    g.clearRect(0, 0, W, H);
    ps.forEach(p => { p.y += p.v; p.x += Math.sin((now / 400) + p.s); g.fillStyle = p.c; g.fillRect(p.x, p.y, p.w, p.w * 0.6); });
    if (now - t0 < 6000) requestAnimationFrame(f); else cv.remove();
  };
  requestAnimationFrame(f);
}

// ---------- settings ----------
function settings() {
  const solved = COUNTRIES.reduce((a, c) => a + solvedCount(c.id), 0);
  const best = S.history.filter(h => h.time).reduce((m, h) => (m == null || h.time < m ? h.time : m), null);
  const sh = modal(`<h2>Settings</h2>
    <label class="tog"><span>Sound effects</span><input type="checkbox" id="sOn" ${S.sound ? 'checked' : ''}></label>
    <label class="vol"><span>Volume</span><input type="range" id="sVol" min="0.05" max="1" step="0.05" value="${S.vol}"></label>
    <h3>Journey so far</h3>
    <div class="stats"><div><b>${stamps()}</b><small>stamps</small></div><div><b>${solved}</b><small>puzzles</small></div><div><b>${fmt(S.journeyTime) || '0:00'}</b><small>puzzle time</small></div><div><b>${S.quizTotal ? Math.round(S.quizRight / S.quizTotal * 100) + '%' : '–'}</b><small>quiz right</small></div></div>
    ${best ? `<p class="fine">Best finished journey: ${fmt(best)}</p>` : ''}
    ${Store.ok ? '' : '<p class="warnbox">This browser isn\'t letting the game save. Progress may be lost when the page closes.</p>'}
    <h3>Start a new journey</h3>
    <p class="fine">Clears your stamps, souvenirs and times so you can play again and race your best time. Your finished journeys and daily streak are kept.</p>
    <button class="btn ghost danger" id="resetAll">Start a new journey</button>
    <p class="fine credit">Made with love by Kelsey · Christmas 2026</p>
    <button class="btn gold" id="ok">Done</button>`, { dismiss: true });
  $('#sOn', sh).onchange = e => { S.sound = e.target.checked; SND.on = S.sound; Store.save(); if (S.sound) { SND.init(); SND.play('tap'); } };
  $('#sVol', sh).oninput = e => { S.vol = +e.target.value; SND.vol = S.vol; Store.save(); };
  $('#sVol', sh).onchange = () => SND.play('link');
  $('#ok', sh).onclick = () => { closeModal(); home(); };
  $('#resetAll', sh).onclick = confirmReset;
}
function confirmReset() {
  const sh = modal(`<h2>Start a new journey?</h2><p>All 14 stamps, souvenirs and puzzle times will be cleared. ${S.golden ? 'Your Golden Passport time is kept as your record to beat.' : ''}</p>
    <div class="row-btns"><button class="btn ghost" id="no">Keep my progress</button><button class="btn gold danger" id="yes">Yes, start over</button></div>`);
  $('#no', sh).onclick = () => { closeModal(); settings(); };
  $('#yes', sh).onclick = () => {
    const rec = { start: S.journeyStart, end: Date.now(), time: S.golden ? S.golden.time : null, stamps: stamps() };
    const hist = (S.history || []).concat([rec]);
    S = freshState({ sound: S.sound, vol: S.vol, seenHow: S.seenHow, daily: S.daily, history: hist });
    S.seenWelcome = true; S.resets = hist.length;
    Store.save();
    tellKelsey(rec);
  };
}
function tellKelsey(rec) {
  const msg = `Hey Kelsey! I just started a brand new Golden Passport journey${rec.time ? ` to beat my time of ${fmt(rec.time)}` : ''}. (Journey #${S.history.length + 1})`;
  const sms = `sms:${KELSEY_PHONE}?body=${encodeURIComponent(msg)}`;
  const sh = modal(`<h2>New journey, here we go!</h2><p>Kelsey asked to hear about it when you start over. She might even add new puzzles for you.</p>
    <p class="quote">${esc(msg)}</p>
    <div class="row-btns"><a class="btn gold" id="smsBtn" href="${esc(sms)}">Text Kelsey</a>${navigator.share ? '<button class="btn ghost" id="shBtn">Share another way</button>' : '<button class="btn ghost" id="cpBtn">Copy message</button>'}</div>
    <button class="btn ghost sm" id="later">Maybe later</button>`);
  if ($('#shBtn', sh)) $('#shBtn', sh).onclick = () => navigator.share({ text: msg }).catch(() => {});
  if ($('#cpBtn', sh)) $('#cpBtn', sh).onclick = () => navigator.clipboard.writeText(msg).then(() => toast('Copied. Paste it in a text to Kelsey.'), () => toast('Couldn\'t copy here.'));
  $('#later', sh).onclick = () => { closeModal(); go('home'); };
  $('#smsBtn', sh).addEventListener('click', () => setTimeout(() => { closeModal(); go('home'); }, 400));
}

// ---------- share images ----------
function bgStars(g, W, H, top, bot) {
  const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, top); grd.addColorStop(1, bot);
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.5)';
  for (let i = 0; i < 90; i++) g.fillRect((i * 397) % W, (i * 233) % H, 3, 3);
}
function drawScene(g, id, x, y, w) {
  const c = document.createElement('canvas'); ART.scene(c, id);
  g.imageSmoothingEnabled = false; g.drawImage(c, x, y, w, w * 0.6); g.imageSmoothingEnabled = true;
}
function txt(g, s, x, y, size, color = '#fff', weight = 700, align = 'center', font = 'Pixelify Sans') {
  g.font = `${weight} ${size}px "${font}", system-ui, sans-serif`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, x, y);
}
function wrap(g, s, x, y, maxW, lh, size, color, font = 'Nunito', weight = 700) {
  g.font = `${weight} ${size}px "${font}", system-ui, sans-serif`;
  const words = s.split(' '); let line = '', yy = y;
  words.forEach(w => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { txt(g, line, x, yy, size, color, weight, 'center', font); line = w; yy += lh; } else line = t; });
  if (line) txt(g, line, x, yy, size, color, weight, 'center', font);
  return yy;
}
function stampRow(g, y, size) {
  const n = COUNTRIES.length, gap = (1080 - 120) / n;
  COUNTRIES.forEach((c, i) => {
    const x = 60 + gap * i + gap / 2, have = S.c[c.id] && S.c[c.id].stamp;
    g.beginPath(); g.arc(x, y, size, 0, Math.PI * 2);
    if (have) { g.fillStyle = c.a; g.fill(); } else { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.stroke(); }
  });
}
function buildShare(kind, ci) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'); const n = stamps();
  bgStars(g, W, H, '#151a3d', '#2a2160');
  if (kind === 'stamp') {
    const c = COUNTRIES[ci];
    drawScene(g, c.id, 0, 0, W);
    g.fillStyle = '#151a3d'; g.fillRect(0, 648, W, H - 648);
    ART.stamp(g, 300, 700, 210, c, { date: niceDate(S.c[c.id].stamp), alpha: 1 });
    txt(g, `STAMP ${n} OF 14`, 560, 650 + 60, 40, c.a, 700, 'left');
    txt(g, c.name, 560, 650 + 130, 76, '#ffffff', 700, 'left');
    txt(g, c.sub, 560, 650 + 180, 36, '#b9bde6', 600, 'left', 'Nunito');
    g.fillStyle = 'rgba(255,255,255,.07)'; ART.roundRect(g, 80, 990, 920, 170, 28); g.fill();
    ART.icon(g, c.prize.icon, 110, 1011, 8);
    txt(g, 'SOUVENIR PACKED', 270, 1050, 30, '#b9bde6', 700, 'left');
    txt(g, c.prize.name, 270, 1110, 56, '#ffffff', 700, 'left');
    stampRow(g, 1225, 22);
  } else if (kind === 'golden') {
    drawScene(g, 'finale', 0, 0, W);
    g.fillStyle = 'rgba(21,26,61,.9)'; g.fillRect(0, 560, W, H - 560);
    ART.passportCover(g, 390, 470, 300, 420);
    txt(g, 'GOLDEN PASSPORT AWARDED', W / 2, 960, 48, '#f2c14e');
    wrap(g, `${PLAYER} visited all 14 places, solved 140 puzzles and became the ultimate traveler!`, W / 2, 1030, 860, 50, 38, '#ffffff');
    if (S.golden) txt(g, `Journey time ${fmt(S.golden.time)}`, W / 2, 1170, 36, '#b9bde6', 600, 'center', 'Nunito');
    stampRow(g, 1250, 22);
  } else if (kind === 'daily') {
    const dk = today(), sp = PZ.dailySpec(dk), cc = COUNTRIES[PZ.hash(dk) % COUNTRIES.length];
    drawScene(g, cc.id, 0, 0, W);
    g.fillStyle = '#151a3d'; g.fillRect(0, 648, W, H - 648);
    txt(g, 'DAILY CHALLENGE', W / 2, 760, 44, '#f2c14e');
    txt(g, niceDate(dk), W / 2, 850, 72);
    txt(g, `${pzName(cc, sp.type)} solved in ${fmt(S.daily[dk])}`, W / 2, 940, 44, '#ffffff', 700, 'center', 'Nunito');
    txt(g, `${streak()} day streak`, W / 2, 1010, 38, '#b9bde6', 700, 'center', 'Nunito');
    stampRow(g, 1180, 22);
  } else {
    txt(g, `${PLAYER.toUpperCase()}'S`, W / 2, 120, 48, '#b9bde6');
    txt(g, 'GOLDEN PASSPORT', W / 2, 200, 84, '#f2c14e');
    txt(g, `${n} of 14 stamps · ${COUNTRIES.reduce((a, c) => a + solvedCount(c.id), 0)} puzzles solved`, W / 2, 270, 38, '#ffffff', 700, 'center', 'Nunito');
    COUNTRIES.forEach((c, i) => {
      const col = i % 4, row = (i / 4) | 0, x = 150 + col * 260, y = 420 + row * 230;
      const have = S.c[c.id] && S.c[c.id].stamp;
      if (have) ART.stamp(g, x, y, 98, c, { rot: ((i * 37) % 30 - 15) / 100, alpha: 1 });
      else { g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([10, 10]); g.lineWidth = 4; g.beginPath(); g.arc(x, y, 92, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); txt(g, c.name, x, y + 10, 26, 'rgba(255,255,255,.45)'); }
    });
    txt(g, 'Souvenirs', W / 2, 1270, 30, '#b9bde6', 700, 'center', 'Nunito');
    const owned = COUNTRIES.filter(c => S.c[c.id] && S.c[c.id].stamp);
    owned.forEach((c, i) => ART.icon(g, c.prize.icon, W / 2 - owned.length * 34 + i * 68 + 2, 1180, 4));
  }
  txt(g, 'Golden Passport · a puzzle journey', W / 2, H - 30, 26, 'rgba(255,255,255,.55)', 600, 'center', 'Nunito');
  return cv;
}
async function shareImage(kind, ci, back) {
  await document.fonts.ready;
  const cv = buildShare(kind, ci);
  const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
  if (!blob) { toast('Couldn\'t make the picture.'); return; }
  const url = URL.createObjectURL(blob);
  const file = new File([blob], 'golden-passport.png', { type: 'image/png' });
  const canFile = !!(navigator.canShare && navigator.canShare({ files: [file] }));
  const textMsg = kind === 'golden' ? `I earned the Golden Passport!` : kind === 'stamp' ? `New passport stamp: ${COUNTRIES[ci].name}!` : kind === 'daily' ? 'Daily challenge solved!' : `${stamps()} of 14 passport stamps so far!`;
  const sh = modal(`<h2>Share</h2><img class="share-img" src="${url}" alt="Share picture">
    <div class="row-btns">${canFile ? `<button class="btn gold" id="doShare">${ICO.share} Share picture</button>` : ''}<a class="btn ${canFile ? 'ghost' : 'gold'}" id="dl" href="${url}" download="golden-passport.png">Save picture</a></div>
    <p class="fine">${canFile ? 'Share it straight into a text, or save it to your photos.' : 'If saving doesn\'t work here, press and hold the picture to save or share it.'}</p>
    <button class="btn ghost sm" id="closeS">Close</button>`, { dismiss: true, cls: 'share-sheet', onDismiss: back });
  if (canFile) $('#doShare', sh).onclick = () => navigator.share({ files: [file], text: textMsg }).catch(() => {});
  $('#closeS', sh).onclick = back || closeModal;
}


// ---------- Kelsey's preview mode (open the game with #preview at the end of the link) ----------
function enterPreview() {
  if (PREVIEW) return;
  PREVIEW = true;
  const keep = { sound: S.sound, vol: S.vol };
  S = freshState(keep); S.hints = 99; S.seenWelcome = true;
  let bar = $('#pvbar');
  if (!bar) { bar = document.createElement('div'); bar.id = 'pvbar'; document.body.prepend(bar); }
  bar.innerHTML = `<span>Preview mode · nothing is saved</span><button id="pvList">All levels</button><button id="pvExit">Exit</button>`;
  $('#pvList').onclick = () => go('preview');
  $('#pvExit').onclick = exitPreview;
  document.body.classList.add('previewing');
}
function exitPreview() {
  PREVIEW = false;
  const saved = Store.load();
  S = saved && saved.v === 1 ? Object.assign(freshState(), saved) : freshState();
  const bar = $('#pvbar'); if (bar) bar.remove();
  document.body.classList.remove('previewing');
  go('title');
}
function previewHub() {
  enterPreview();
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });
  app.innerHTML = `<main class="screen preview">
    <header class="top"><div class="brand">Preview all levels<small>For Kelsey</small></div>${soundBtn()}</header>
    <p class="lede">Every level is unlocked, tips are unlimited, and each puzzle has a "show the solution" button. Nothing here is saved, so Jordan's game is never affected.</p>
    <h2 class="sec">Special screens</h2>
    <div class="pv-row"><button class="btn ghost sm" id="pvTitle">Title screen</button><button class="btn ghost sm" id="pvRoute">The route (all unlocked)</button><button class="btn gold sm" id="pvFinale">Golden Passport ending</button></div>
    <h2 class="sec">Daily challenges <small>next 7 days</small></h2>
    <div class="pv-row">${days.map(dk => { const sp = PZ.dailySpec(dk), cc = COUNTRIES[PZ.hash(dk) % COUNTRIES.length]; return `<button class="btn ghost sm" data-day="${dk}">${esc(niceDate(dk))}<small>${esc(pzName(cc, sp.type))}</small></button>`; }).join('')}</div>
    <h2 class="sec">Places</h2>
    <div class="pv-list"></div>
  </main>`;
  const list = $('.pv-list');
  COUNTRIES.forEach((c, ci) => {
    const d = document.createElement('section'); d.className = 'pv-c'; d.style.setProperty('--a', c.a);
    d.innerHTML = `<div class="pv-head"><span class="thumb"></span><div><b>${ci + 1}. ${esc(c.name)}</b><small>${esc(c.sub)} · souvenir: ${esc(c.prize.name)}</small></div></div>
      <div class="pv-row"><button class="btn ghost sm" data-act="story">Story &amp; puzzle list</button><button class="btn ghost sm" data-act="quiz">Quiz questions (${c.quiz.length})</button><button class="btn ghost sm" data-act="stamp">Stamp ceremony</button></div>
      <div class="pv-lv">${[...Array(10)].map((_, p) => { const sp = PZ.specFor(ci, p); return `<button data-p="${p}"><b>${p === 9 ? 'Stamp' : p + 1}</b><small>${esc(pzName(c, sp.type))}</small></button>`; }).join('')}</div>`;
    $('.thumb', d).appendChild(sceneCanvas(c.id));
    $$('[data-p]', d).forEach(b => b.onclick = () => go(`p-${c.id}-${b.dataset.p}`));
    $('[data-act=story]', d).onclick = () => { cs(c.id).intro = false; go('c-' + c.id); };
    $('[data-act=quiz]', d).onclick = () => previewQuiz(c);
    $('[data-act=stamp]', d).onclick = () => { COUNTRIES.forEach((cc, i) => { cs(cc.id).stamp = i <= ci ? today() : null; }); ceremony(ci, true); };
    list.appendChild(d);
  });
  bindSound();
  $('#pvTitle').onclick = () => go('title');
  $('#pvRoute').onclick = () => go('home');
  $('#pvFinale').onclick = () => {
    COUNTRIES.forEach(cc => { const st = cs(cc.id); st.stamp = today(); for (let p = 0; p < 10; p++) st.done[p] = 90000; });
    S.journeyTime = 5.5 * 3600e3; S.golden = { at: Date.now(), time: S.journeyTime }; go('finale');
  };
  $$('[data-day]').forEach(b => b.onclick = () => go('daily-' + b.dataset.day));
}
function previewQuiz(c) {
  const sh = modal(`<small class="kicker">${esc(c.name)}</small><h2>Quiz questions</h2>
    <p class="fine">Jordan gets these in a random order: one after puzzles 3, 6 and 9, and at passport control. The first answer below is the right one; the game shuffles them.${c.id === 'germany' ? ' Language challenges have the "Ask Kelsey" button.' : ''}</p>
    <ol class="pv-q">${c.quiz.map(q => `<li><b>${esc(q.q)}</b><span class="ok">${esc(q.a[0])}</span><span>${q.a.slice(1).map(esc).join(' · ')}</span><em>${esc(q.f)}</em></li>`).join('')}</ol>
    <button class="btn gold" id="ok">Close</button>`, { dismiss: true });
  $('#ok', sh).onclick = closeModal;
}

// ---------- boot ----------
function boot(hotData) {
  const saved = Store.load() || (hotData && hotData.v ? hotData : null);
  if (saved && saved.v === 1) S = Object.assign(freshState(), saved);
  SND.on = S.sound; SND.vol = S.vol;
  try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => S); } catch (e) {}
  document.addEventListener('pointerdown', () => SND.init(), { once: true });
  route();
}
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(boot); else boot(window.claude && window.claude.hot && window.claude.hot.data);

if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude\.ai|claudeusercontent/.test(location.host)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
