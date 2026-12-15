// game.js — state, input, sound, and the ?shot staging used for kit screenshots.
// Plain ES modules over the DOM and Web Audio; nothing is fetched, nothing
// external. The URL's ?shot=start|play|win freezes a deterministic still and
// raises window.__shotReady for the screenshot harness.

import { LEVELS } from './levels.js';

const query = new URLSearchParams(window.location.search);
const shotName = query.get('shot');
const staged = ['menu', 'start', 'play', 'greenhouse', 'win'].includes(shotName);

let levelIndex = 0;
const level = () => LEVELS[levelIndex];
const diffs = () => level().diffs;
const NOTES = [392, 440, 523.25, 587.33, 659.25, 783.99, 880]; // one per find
const MISS_LINES = [
  'Nothing there — that spot tells the truth in both pictures.',
  'Not one of the seven. The study keeps its secrets.',
  'Close, but no. Try a smaller thing.',
  'The difference is elsewhere — look again.',
];

const $ = (id) => document.getElementById(id);
const ui = {
  plates: [$('plate-a'), $('plate-b')],
  scenes: [$('scene-a'), $('scene-b')],
  remaining: $('remaining'),
  clock: $('timer'),
  message: $('message'),
  status: $('status'),
  win: $('win'),
  winTime: $('win-time'),
  winTitle: $('win-title'),
  menu: $('menu'),
  title: $('game-title'),
  kicker: $('game-kicker'),
  next: $('next'),
};

const state = {
  found: new Set(),
  elapsed: 0,
  startedAt: 0,
  ticking: false,
  clockId: 0,
  ghosts: [],
  ghostTimer: 0,
  audio: null,
  missLine: 0,
  // ?seed=1 pins the hint pick (the kit's shots.json passes it); otherwise time-based.
  rng: mulberry32(Number(query.get('seed')) || (Date.now() & 0x7fffffff)),
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(name, attrs) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  return node;
}

function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let z = t;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

// --- board ---

function mount() {
  const room = level();
  ui.scenes[0].innerHTML = room.build(0);
  ui.scenes[1].innerHTML = room.build(1);
  ui.title.textContent = room.title;
  ui.kicker.textContent = `${room.subtitle} · ${room.palette}`;
  window.__diffs = room.diffs.map(({ id, x, y, r, label }) => ({ id, x, y, r, label }));
}

function marksLayer(svg) {
  return svg.querySelector('.marks');
}

function stampFound(svg, diff) {
  const halo = el('circle', {
    cx: diff.x, cy: diff.y, r: diff.r + 6,
    fill: 'none', stroke: 'rgba(10,14,20,.8)', 'stroke-width': 5,
  });
  const ring = el('circle', {
    cx: diff.x, cy: diff.y, r: diff.r + 6,
    fill: 'none', stroke: '#e8bd68', 'stroke-width': 2.2,
  });
  const tick = el('path', {
    d: `M${diff.x - 5} ${diff.y + 1}l4 4 7-8`,
    fill: 'none', stroke: '#f4d79a', 'stroke-width': 2.2,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  });
  marksLayer(svg).append(halo, ring, tick);
}

function syncMarks() {
  for (const scene of ui.scenes) {
    const svg = scene.querySelector('svg');
    if (!svg) continue;
    marksLayer(svg).replaceChildren();
    for (const diff of diffs()) {
      if (state.found.has(diff.id)) stampFound(svg, diff);
    }
  }
}

function setCounter() {
  ui.remaining.textContent = String(diffs().length - state.found.size);
}

// --- clock ---

function clockText(seconds = state.elapsed) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function startClock(from = 0) {
  state.elapsed = from;
  state.startedAt = performance.now() - from * 1000;
  ui.clock.textContent = clockText();
  state.ticking = true;
  clearInterval(state.clockId);
  state.clockId = setInterval(() => {
    if (!state.ticking) return;
    state.elapsed = (performance.now() - state.startedAt) / 1000;
    ui.clock.textContent = clockText();
  }, 250);
}

function stopClock() {
  if (state.ticking) state.elapsed = (performance.now() - state.startedAt) / 1000;
  state.ticking = false;
  clearInterval(state.clockId);
  state.clockId = 0;
  ui.clock.textContent = clockText();
}

// --- sound: quiet, best-effort; staged stills stay silent ---

function note(frequency, { dur = 0.1, type = 'sine', gain = 0.03, delay = 0 } = {}) {
  if (staged) return;
  try {
    state.audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const at = state.audio.currentTime + delay;
    const osc = state.audio.createOscillator();
    const vol = state.audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, at);
    vol.gain.setValueAtTime(gain, at);
    vol.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(vol).connect(state.audio.destination);
    osc.start(at);
    osc.stop(at + dur + 0.03);
  } catch {
    // Sound is a garnish; a browser that refuses it leaves the game untouched.
  }
}

// --- words ---

function say(text) {
  ui.message.textContent = text;
}

function announce(text) {
  ui.status.textContent = text;
}

// --- play ---

function onSceneClick(event) {
  if (!ui.win.hidden) return;
  const hot = event.target.closest('.hot');
  if (!hot) {
    registerMiss(event.currentTarget);
    return;
  }
  const diff = diffs().find((d) => d.id === hot.dataset.diff);
  if (!diff) return;
  if (state.found.has(diff.id)) {
    say(`Already circled ${diff.label}.`);
    return;
  }
  state.found.add(diff.id);
  syncMarks();
  setCounter();
  note(NOTES[Math.min(state.found.size - 1, NOTES.length - 1)]);
  const left = diffs().length - state.found.size;
  say(left ? `Found ${diff.label} — ${left} to go.` : `Found ${diff.label}. That's all seven.`);
  announce(`Found ${diff.label}. ${left} differences left.`);
  if (left === 0) finish();
}

function registerMiss(scene) {
  const plate = scene.closest('.plate');
  if (plate) {
    plate.classList.remove('thud');
    void plate.getBoundingClientRect(); // restart the shake
    plate.classList.add('thud');
  }
  note(147, { type: 'triangle', dur: 0.07, gain: 0.02 });
  say(MISS_LINES[state.missLine++ % MISS_LINES.length]);
}

function hint() {
  if (!ui.win.hidden) return;
  const left = diffs().filter((d) => !state.found.has(d.id));
  if (left.length === 0) return;
  clearHints();
  const pick = left[Math.floor(state.rng() * left.length)];
  for (const scene of ui.scenes) {
    const svg = scene.querySelector('svg');
    if (!svg) continue;
    const ghost = el('circle', {
      cx: pick.x, cy: pick.y, r: pick.r + 7, class: 'ghost',
      fill: 'none', stroke: '#e0b25c', 'stroke-width': 2, 'stroke-dasharray': '5 6',
    });
    marksLayer(svg).append(ghost);
    state.ghosts.push(ghost);
  }
  note(660, { dur: 0.07, gain: 0.02 });
  note(880, { dur: 0.09, gain: 0.018, delay: 0.09 });
  say('A gold ring shivers over the same spot in both pictures…');
  announce('A hint ring appeared briefly in both pictures.');
  state.ghostTimer = setTimeout(clearHints, 1700);
}

function clearHints() {
  clearTimeout(state.ghostTimer);
  for (const ghost of state.ghosts) ghost.remove();
  state.ghosts = [];
}

function newGame() {
  clearHints();
  state.found = new Set();
  state.missLine = 0;
  ui.win.hidden = true;
  ui.menu.hidden = true;
  mount();
  syncMarks();
  setCounter();
  say('Click a difference in either picture — seven small things are out of place.');
  announce(`New game: ${level().title}, seven differences between picture A and picture B.`);
  if (!staged) startClock(0);
}

function startLevel(index) {
  levelIndex = index;
  newGame();
}

function nextLevel() {
  if (levelIndex + 1 < LEVELS.length) startLevel(levelIndex + 1);
  else showMenu();
}

function showMenu() {
  stopClock();
  clearHints();
  ui.win.hidden = true;
  ui.menu.hidden = false;
  ui.clock.textContent = '0:00';
  for (let i = 0; i < LEVELS.length; i += 1) {
    const preview = $(`preview-${i}`);
    if (preview) preview.innerHTML = LEVELS[i].build(0);
  }
  say('Choose a room. Each hides seven changed things.');
  announce('Choose one of three rooms.');
}

function finish() {
  stopClock();
  ui.winTime.textContent = `Found in ${clockText()}`;
  ui.winTitle.textContent = level().title;
  ui.next.textContent = levelIndex + 1 < LEVELS.length ? 'Next room' : 'All rooms';
  ui.win.hidden = false;
  say('All seven found — the room settles.');
  announce(`All seven differences found in ${clockText()}.`);
  [523.25, 659.25, 783.99, 1046.5]
    .forEach((f, i) => note(f, { delay: i * 0.11, dur: i === 3 ? 0.3 : 0.12, gain: 0.028 }));
}

// --- ?shot staging: deterministic stills for the kit's screenshots ---

const STAGES = {
  menu: { menu: true },
  start: { level: 0, found: [], clock: 0, note: 'Seven small things are out of place. Click either picture to begin.' },
  play: { level: 0, found: ['moon', 'potion', 'tail'], clock: 37, note: 'Three circled — four still hide in plain sight.', hint: true },
  greenhouse: { level: 1, found: ['flowers', 'moth', 'spout', 'pot', 'pane'], clock: 58, note: 'Five found in the greenhouse — two still hide among the leaves.' },
  win: { level: 2, found: null, clock: 84, note: 'All seven found — the observatory falls quiet.' },
};

function stage(name) {
  const plan = STAGES[name];
  if (!plan) return;
  if (plan.menu) {
    showMenu();
    return;
  }
  levelIndex = plan.level;
  state.found = new Set(plan.found ?? level().diffs.map((d) => d.id));
  state.elapsed = plan.clock;
  ui.clock.textContent = clockText();
  ui.menu.hidden = true;
  mount();
  syncMarks();
  setCounter();
  say(plan.note);
  if (plan.hint) hint();
  if (name === 'win') {
    ui.winTime.textContent = `Found in ${clockText()}`;
    ui.winTitle.textContent = level().title;
    ui.next.textContent = 'All rooms';
    ui.win.hidden = false;
  }
}

function wire() {
  for (const scene of ui.scenes) scene.addEventListener('click', onSceneClick);
  $('hint').addEventListener('click', hint);
  $('restart').addEventListener('click', newGame);
  $('again').addEventListener('click', newGame);
  $('next').addEventListener('click', nextLevel);
  for (const card of document.querySelectorAll('.level-card')) {
    card.addEventListener('click', () => startLevel(Number(card.dataset.level)));
  }
  window.addEventListener('keydown', (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 'h') hint();
    else if (key === 'n') newGame();
    else if (key === 'escape') showMenu();
  });
}

wire();
if (staged) {
  stage(shotName);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.__shotReady = true;
  }));
} else {
  showMenu();
}
