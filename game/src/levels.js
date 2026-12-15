// The three rooms and their differences. Scene 1 comes from scene.js; the other
// two are drawn here so the dossier's source outline shows three distinct sets.
import { DIFFS, buildScene } from './scene.js';

export const GREEN_DIFFS = [
  { id: 'flowers', x: 132, y: 228, r: 26, label: 'the night flowers' },
  { id: 'moth', x: 296, y: 122, r: 24, label: 'the moth' },
  { id: 'spout', x: 452, y: 298, r: 26, label: 'the watering spout' },
  { id: 'fireflies', x: 532, y: 228, r: 25, label: 'the fireflies' },
  { id: 'pot', x: 390, y: 286, r: 22, label: 'the small pot' },
  { id: 'pane', x: 214, y: 94, r: 24, label: 'the cracked pane' },
  { id: 'trowel', x: 330, y: 338, r: 24, label: 'the trowel' },
];

export const OBS_DIFFS = [
  { id: 'clock', x: 92, y: 102, r: 26, label: 'the clock hands' },
  { id: 'comet', x: 252, y: 66, r: 24, label: 'the shooting star' },
  { id: 'sphere', x: 204, y: 226, r: 27, label: 'the armillary sphere' },
  { id: 'sand', x: 524, y: 300, r: 25, label: 'the hourglass' },
  { id: 'gear', x: 596, y: 154, r: 24, label: 'the silver gear' },
  { id: 'needle', x: 162, y: 328, r: 24, label: 'the compass needle' },
  { id: 'map', x: 326, y: 142, r: 25, label: 'the curled map' },
];

function hotLayer(diffs) {
  return diffs
    .map((d) => `<circle class="hot" data-diff="${d.id}" cx="${d.x}" cy="${d.y}" r="${d.r + 8}" fill="transparent"/>`)
    .join('');
}

function greenhouse(v) {
  const flowers = v === 0
    ? `<circle cx="116" cy="218" r="9" fill="#f0b4cf"/><circle cx="136" cy="208" r="8" fill="#f5c9dc"/><circle cx="146" cy="226" r="7" fill="#e59fbd"/>`
    : `<circle cx="116" cy="218" r="9" fill="#f0b4cf"/><circle cx="136" cy="208" r="8" fill="#f5c9dc"/>`;
  const moth = v === 0
    ? `<g transform="translate(296 122)"><path d="M0 0c-11-9-18 1-9 8 5 4 8 3 9-1 1 4 4 5 9 1 9-7 2-17-9-8Z" fill="#d9c7a0"/><path d="M0 0v7" stroke="#79694f" stroke-width="1"/></g>`
    : '';
  const spout = v === 0
    ? `<path d="M430 292l-34-8 5-13 34 11Z" fill="#b07a46"/>`
    : `<path d="M474 292l34-8-5-13-34 11Z" fill="#b07a46"/>`;
  const flies = v === 0
    ? `<circle cx="522" cy="220" r="2" fill="#f5d878"/><circle cx="540" cy="230" r="2" fill="#f5d878"/><circle cx="530" cy="242" r="1.5" fill="#f5d878"/>`
    : `<circle cx="522" cy="220" r="2" fill="#f5d878"/><circle cx="540" cy="230" r="2" fill="#f5d878"/><circle cx="530" cy="242" r="1.5" fill="#f5d878"/><circle cx="546" cy="216" r="1.5" fill="#f5d878"/><circle cx="516" cy="234" r="1.5" fill="#f5d878"/>`;
  const pot = v === 0 ? '#a96643' : '#3f7c8b';
  const crack = v === 0
    ? `<path d="M210 72l6 12-4 10 8 10" stroke="#a9d8d2" stroke-width="1.5" fill="none" opacity=".8"/>`
    : '';
  const trowel = v === 0
    ? `<g transform="translate(330 338)"><path d="M0 0l-7-18 5-9 8 4 2 15Z" fill="#9aa7a3"/><path d="M0 0l2 12" stroke="#6e4b32" stroke-width="3"/></g>`
    : '';
  return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A moonlit greenhouse, picture ${v === 0 ? 'A' : 'B'}">
    <defs>
      <linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1d24"/><stop offset="1" stop-color="#15363a"/></linearGradient>
      <radialGradient id="gh-moon"><stop offset="0" stop-color="#e8ddae"/><stop offset="1" stop-color="#e8ddae" stop-opacity="0"/></radialGradient>
      <radialGradient id="gh-lamp"><stop offset="0" stop-color="#ffd98a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="640" height="400" fill="url(#gh-sky)"/>
    <path d="M32 400V206a288 250 0 0 1 576 0v194" fill="none" stroke="#4d6c68" stroke-width="8"/>
    <path d="M48 400V206a272 234 0 0 1 544 0v194" fill="none" stroke="#7fa9a0" stroke-width="2" opacity=".55"/>
    <path d="M320 0v258M92 110l228 148M548 110L320 258M150 56l170 202M490 56L320 258" stroke="#5c837d" stroke-width="2" opacity=".6"/>
    <circle cx="500" cy="64" r="42" fill="url(#gh-moon)" opacity=".6"/>
    <circle cx="500" cy="64" r="19" fill="#e8ddae"/>
    <g fill="#dcece7" opacity=".8"><circle cx="220" cy="54" r="1.3"/><circle cx="268" cy="86" r="1"/><circle cx="566" cy="110" r="1.2"/><circle cx="74" cy="138" r="1"/><circle cx="390" cy="42" r="1"/></g>
    ${crack}
    <path d="M0 300c170-12 380-16 640-5v105H0Z" fill="#3d2f22"/>
    <path d="M0 300c170-12 380-16 640-5v9c-220-8-430-3-640 7Z" fill="#6b5138"/>
    <path d="M0 322c200-8 430-10 640-2" stroke="#2b2119" stroke-width="1" opacity=".6"/>
    <g>
      <path d="M92 268h80l-10 74H102Z" fill="#7d5138"/>
      <path d="M92 268h80l-3 8H95Z" fill="#9a6847"/>
      <path d="M130 268c-4-26 8-40 24-48-6 18-15 29-18 48Z" fill="#4e8c68"/>
      <path d="M128 268c-9-20-22-28-36-30 11 15 22 23 30 30Z" fill="#5e9d76"/>
      ${flowers}
    </g>
    <g transform="translate(452 298)">
      <path d="M-24-14h38v28h-38Z" fill="#a97847"/>
      <path d="M-18-9h26v18h-26Z" fill="#7d5838"/>
      ${spout}
      <path d="M14-19h8v8h-8Z" fill="#8d6a43"/>
      <path d="M-28-18h10v36h-10Z" fill="#c29a5c"/>
    </g>
    <g transform="translate(532 228)">
      <path d="M-14-22h28v40h-28Z" fill="#d8b466" opacity=".8"/>
      <path d="M-18-26h36v6h-36ZM-18 18h36v6h-36Z" fill="#6d542e"/>
      <rect x="-10" y="-18" width="20" height="32" fill="url(#gh-lamp)"/>
      ${flies}
    </g>
    <g transform="translate(390 286)">
      <path d="M-16 0h32l-4 24h-24Z" fill="${pot}"/>
      <path d="M-16 0h32l-2 6h-28Z" fill="#d8c9a8" opacity=".45"/>
      <path d="M0 0c-3-16 4-24 12-28-3 11-7 18-9 28Z" fill="#6aa37c"/>
    </g>
    ${moth}
    ${trowel}
    <g class="hot-layer">${hotLayer(GREEN_DIFFS)}</g><g class="marks"></g>
  </svg>`;
}

function observatory(v) {
  const hands = v === 0
    ? `<path d="M92 102V84M92 102l-12 8" stroke="#e7d6ae" stroke-width="2.4" stroke-linecap="round"/>`
    : `<path d="M92 102V84M92 102l8 12" stroke="#e7d6ae" stroke-width="2.4" stroke-linecap="round"/>`;
  const comet = v === 0
    ? `<path d="M250 58c18-8 30-9 44-5M250 58l-18 8" stroke="#cfe6ff" stroke-width="2" fill="none" opacity=".9"/>`
    : '';
  const sphere = v === 0
    ? `<g transform="translate(204 226) rotate(-18)"><ellipse rx="34" ry="16" fill="none" stroke="#d6a64f" stroke-width="2.4"/><ellipse rx="16" ry="34" fill="none" stroke="#d6a64f" stroke-width="2.4"/><path d="M-34 0h68M0-34v68" stroke="#8f7440" stroke-width="1.2"/></g>`
    : `<g transform="translate(204 226) rotate(18)"><ellipse rx="34" ry="16" fill="none" stroke="#d6a64f" stroke-width="2.4"/><ellipse rx="16" ry="34" fill="none" stroke="#d6a64f" stroke-width="2.4"/><path d="M-34 0h68M0-34v68" stroke="#8f7440" stroke-width="1.2"/></g>`;
  const sand = v === 0
    ? `<path d="M-12 12h24l-10 12h-4Z" fill="#d8b56b"/>`
    : `<path d="M-12 12h24l-10 12h-4Z" fill="#d8b56b"/><path d="M-8 6h16l-7 7h-2Z" fill="#d8b56b" opacity=".9"/>`;
  const gear = v === 0
    ? `<circle cx="596" cy="154" r="19" fill="#b98a3e"/><circle cx="596" cy="154" r="8" fill="#101826"/><path d="M596 127v10M596 171v10M569 154h10M613 154h10M577 135l7 7M608 166l7 7M615 135l-7 7M584 166l-7 7" stroke="#b98a3e" stroke-width="4"/>`
    : `<circle cx="596" cy="154" r="19" fill="#aeb8bd"/><circle cx="596" cy="154" r="8" fill="#101826"/><path d="M596 127v10M596 171v10M569 154h10M613 154h10M577 135l7 7M608 166l7 7M615 135l-7 7M584 166l-7 7" stroke="#aeb8bd" stroke-width="4"/>`;
  const needle = v === 0
    ? `<path d="M162 312v32M162 312l5 8h-10Z" fill="#a9442e" stroke="#e8dcc2" stroke-width="1"/>`
    : `<path d="M162 312v32M162 312l8 5v-10Z" fill="#a9442e" stroke="#e8dcc2" stroke-width="1"/>`;
  const map = v === 0
    ? `<path d="M302 128h48v34h-48Z" fill="#d7c59d"/><path d="M350 128c10 3 8 12 2 14" fill="#9d8864"/>`
    : `<path d="M302 128h48v34h-48Z" fill="#d7c59d"/>`;
  return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A clockwork observatory under the galaxy, picture ${v === 0 ? 'A' : 'B'}">
    <defs>
      <linearGradient id="ob-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080e20"/><stop offset="1" stop-color="#18213a"/></linearGradient>
      <radialGradient id="ob-milky"><stop offset="0" stop-color="#b9c8ef" stop-opacity=".25"/><stop offset="1" stop-color="#b9c8ef" stop-opacity="0"/></radialGradient>
      <radialGradient id="ob-lamp"><stop offset="0" stop-color="#ffd08a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="640" height="400" fill="url(#ob-sky)"/>
    <path d="M20 400V230a300 250 0 0 1 600 0v170" fill="none" stroke="#3d4d65" stroke-width="10"/>
    <path d="M34 400V230a286 236 0 0 1 572 0v170" fill="none" stroke="#7587a0" stroke-width="2" opacity=".45"/>
    <ellipse cx="330" cy="120" rx="270" ry="100" fill="url(#ob-milky)"/>
    <g fill="#e6edff" opacity=".9"><circle cx="90" cy="50" r="1.2"/><circle cx="180" cy="38" r="1"/><circle cx="300" cy="52" r="1.3"/><circle cx="430" cy="34" r="1"/><circle cx="520" cy="72" r="1.2"/><circle cx="580" cy="40" r="1"/><circle cx="360" cy="88" r="1"/></g>
    ${comet}
    <path d="M0 300c180-13 400-14 640-4v104H0Z" fill="#382b20"/>
    <path d="M0 300c180-13 400-14 640-4v8c-220-7-440-4-640 6Z" fill="#75553a"/>
    <g transform="translate(420 232)">
      <path d="M-96 32l72-66 32 32-68 72Z" fill="#8e6b3e"/>
      <path d="M-28-38l-22 22M-8-18l-22 22" stroke="#d4a858" stroke-width="5"/>
      <circle cx="10" cy="20" r="13" fill="#b58a45"/>
      <path d="M-110 40l22 10M22 4l18 12" stroke="#6f522f" stroke-width="4"/>
    </g>
    <g transform="translate(92 102)">
      <circle r="30" fill="#c9a45c"/><circle r="24" fill="#1b2434"/><circle r="20" fill="none" stroke="#8a6d3b" stroke-width="1"/>
      ${hands}
    </g>
    <g transform="translate(524 300)">
      <path d="M-16-24h32l-5 24h-22Z" fill="#d7c59d" opacity=".7"/><path d="M-16 24h32l-5-24h-22Z" fill="#d7c59d" opacity=".7"/>
      <path d="M-12 0h24" stroke="#8f7440" stroke-width="2"/>
      ${sand}
    </g>
    ${gear}
    <g transform="translate(204 226)">${sphere}</g>
    <g transform="translate(326 142)">
      <path d="M-34-12h68v30h-68Z" fill="#253247"/><path d="M-26-6l12 7-5 8M2-6l12 7M-18 8l10-4" stroke="#d4c39d" stroke-width="1"/>
      ${map}
    </g>
    <g transform="translate(162 328)">
      <circle r="23" fill="#c9a45c"/><circle r="18" fill="#1b2434"/>
      <path d="M-12 0h24M0-12v24" stroke="#8a6d3b" stroke-width="1"/>
      ${needle}
    </g>
    <circle cx="524" cy="300" r="55" fill="url(#ob-lamp)" opacity=".5"/>
    <g class="hot-layer">${hotLayer(OBS_DIFFS)}</g><g class="marks"></g>
  </svg>`;
}

export const LEVELS = [
  {
    id: 'study',
    title: "The Alchemist's Study",
    subtitle: 'A quiet room, past midnight',
    difficulty: 'Easy',
    palette: 'indigo & candlelight',
    diffs: DIFFS,
    build: buildScene,
  },
  {
    id: 'greenhouse',
    title: 'The Moonlit Greenhouse',
    subtitle: 'Glass, vines and night bloom',
    difficulty: 'Medium',
    palette: 'emerald & silver',
    diffs: GREEN_DIFFS,
    build: greenhouse,
  },
  {
    id: 'observatory',
    title: 'The Clockwork Observatory',
    subtitle: 'Brass, gears and a spilled galaxy',
    difficulty: 'Hard',
    palette: 'brass & midnight',
    diffs: OBS_DIFFS,
    build: observatory,
  },
];
