// scene.js — the artwork: an alchemist's study past midnight, drawn twice with
// seven small things out of place. Plain SVG template strings; no assets, no
// network, no <defs>/ids (the page mounts two copies of the same drawing side
// by side, and duplicate ids would be sloppier than repeating a few paths).
//
// Game space is a 640 x 400 view box. Each DIFFS entry is the click centre
// (x, y) and tolerance radius r, shared by both pictures:
//   moon    full moon in picture A, a waning crescent in B
//   star    one extra sparkle in A's sky, missing from B
//   potion  the flask on the lower shelf: green in A, violet in B
//   flame   the desk candle burns in A, is snuffed with a smoke wisp in B
//   tail    the cat's tail curls up in A, stretches out in B
//   handle  the teacup's handle sits right in A, left in B
//   mark    the book's ribbon ends in a swallowtail in A, straight in B

export const VIEW_W = 640;
export const VIEW_H = 400;

export const DIFFS = [
  { id: 'moon',   x: 128, y:  94, r: 22, label: 'the moon' },
  { id: 'star',   x: 200, y:  80, r: 14, label: 'the evening star' },
  { id: 'potion', x: 356, y: 134, r: 24, label: 'the potion' },
  { id: 'flame',  x: 470, y: 226, r: 24, label: 'the candle flame' },
  { id: 'tail',   x: 160, y: 322, r: 28, label: "the cat's tail" },
  { id: 'handle', x: 264, y: 297, r: 26, label: 'the cup handle' },
  { id: 'mark',   x: 401, y: 314, r: 20, label: 'the book mark' },
];

const ink = {
  wall: '#36414f', wallLine: '#425061', rail: '#3b2d1f', railLite: '#57432c',
  sky: '#121b2b', skyDot: '#d7e0e8', moon: '#e9d59c', moonShade: '#d6bd7e',
  frame: '#221a10', sill: '#33251a',
  shelf: '#5d4630', shelfEdge: '#3a2c1e',
  wood: '#68462c', woodLite: '#93704a', woodTop: '#7a5738', grain: '#523722',
  paper: '#ead9b8', paperLine: '#b39d78', paperEdge: '#a08a68',
  cat: '#1d1a17', catEye: '#d9a54a', catStripe: '#2e2822',
  china: '#ddd6c6', chinaDim: '#b9b1a0',
  red: '#b6472f', wax: '#e7d8b4', brass: '#c99b4c',
  flame: '#f2b94f', flameCore: '#fbe9ad', smoke: '#9aa2a8', glass: '#b9c9c4',
  potionA: '#3f9d6e', potionB: '#8a56c2', sparkA: '#8fe0b4', sparkB: '#cf9ff0',
};

// A four-point sparkle: sky garnish, and the star that vanishes.
function spark(x, y, s, fill) {
  const k = s * 0.32;
  return `<path d="M${x} ${y - s}L${x + k} ${y - k}L${x + s} ${y}L${x + k} ${y + k}L${x} ${y + s}L${x - k} ${y + k}L${x - s} ${y}L${x - k} ${y - k}Z" fill="${fill}"/>`;
}

// Wallpaper: rows of small diamonds, offset every other row.
function room() {
  let rows = '';
  for (let row = 0; row < 7; row++) {
    const y = 30 + row * 30;
    const step = row % 2 ? 21 : 0;
    let rowPath = '';
    for (let col = 0; col < 15; col++) {
      const x = 16 + col * 42 + step;
      rowPath += `M${x} ${y - 5}l5 5-5 5-5-5Z`;
    }
    rows += `<path d="${rowPath}" fill="none" stroke="${ink.wallLine}" stroke-width="1" opacity=".3"/>`;
  }
  return `<g>
    <rect width="640" height="400" fill="${ink.wall}"/>
    ${rows}
    <rect y="246" width="640" height="10" fill="${ink.rail}"/>
    <rect y="246" width="640" height="2" fill="${ink.railLite}"/>
  </g>`;
}

// The arched window: night sky, fixed stars, and the two sky differences.
function windowBay(v) {
  const moon = v === 0
    ? `<circle cx="128" cy="94" r="21" fill="${ink.moon}"/>` +
      `<circle cx="121" cy="88" r="4.5" fill="${ink.moonShade}"/>` +
      `<circle cx="134" cy="99" r="3" fill="${ink.moonShade}"/>`
    : `<path d="M135 73a22 22 0 1 0 0 42 23 23 0 0 1 0-42Z" fill="${ink.moon}"/>`;
  const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink.skyDot}"/>`;
  const dots =
    dot(94, 74, 1.2) + dot(104, 148, 1) + dot(108, 104, 1.4) + dot(188, 150, 1.2) +
    dot(206, 110, 1) + dot(214, 178, 1.3) + dot(86, 196, 1) + dot(150, 52, 1.1);
  const star = v === 0
    ? `<circle cx="200" cy="80" r="13" fill="${ink.skyDot}" opacity=".14"/>${spark(200, 80, 9, '#f4ead0')}`
    : '';
  return `<g>
    <path d="M62 234V122a88 88 0 0 1 176 0v112Z" fill="${ink.frame}"/>
    <path d="M70 230V124a80 80 0 0 1 160 0v106Z" fill="${ink.sky}"/>
    <g opacity=".9">${dots}</g>
    ${moon}${star}
    ${spark(120, 176, 5, '#cfd9e2')}${spark(186, 108, 4.5, '#cfd9e2')}
    <path d="M150 44v186M70 138h160" stroke="${ink.frame}" stroke-width="7"/>
    <path d="M56 234h188v10H56Z" fill="${ink.wood}"/>
    <path d="M48 244h204v8H48Z" fill="${ink.sill}"/>
  </g>`;
}

// Two wall shelves: books, ink pot and quill, jar, hanging herbs, and the
// potion flask whose colour is the third difference.
function shelf(v) {
  const potion = v === 0 ? ink.potionA : ink.potionB;
  const bright = v === 0 ? ink.sparkA : ink.sparkB;
  return `<g>
    <rect x="306" y="90" width="298" height="9" fill="${ink.shelf}"/>
    <rect x="306" y="97" width="298" height="3" fill="${ink.shelfEdge}"/>
    <rect x="306" y="156" width="298" height="9" fill="${ink.shelf}"/>
    <rect x="306" y="163" width="298" height="3" fill="${ink.shelfEdge}"/>
    <path d="M318 99v14l12-14ZM592 99v14l-12-14ZM318 165v14l12-14ZM592 165v14l-12-14Z" fill="${ink.shelfEdge}"/>
    <rect x="322" y="46" width="15" height="44" fill="#7a4a35"/>
    <rect x="324" y="54" width="11" height="3" fill="${ink.brass}" opacity=".8"/>
    <rect x="339" y="52" width="13" height="38" fill="#3e5f66"/>
    <rect x="341" y="60" width="9" height="3" fill="${ink.brass}" opacity=".8"/>
    <path d="M356 90l13-40 8 2-12 40Z" fill="#8a7040"/>
    <rect x="388" y="74" width="16" height="16" rx="2" fill="#2f3a44"/>
    <rect x="386" y="72" width="20" height="4" rx="2" fill="#43525e"/>
    <path d="M394 72q4-18 22-28" fill="none" stroke="#d8d3c2" stroke-width="2"/>
    <path d="M404 56q7-7 13-12l-3 10q-5 3-10 2Z" fill="#d8d3c2" opacity=".85"/>
    <rect x="424" y="60" width="24" height="30" rx="3" fill="${ink.glass}" opacity=".4"/>
    <rect x="428" y="54" width="16" height="7" rx="2" fill="#8a6134"/>
    <circle cx="431" cy="80" r="2" fill="#6f8f7a"/><circle cx="439" cy="84" r="2.5" fill="#8a6134"/><circle cx="436" cy="74" r="1.8" fill="#a5504a"/>
    <path d="M470 99v8" stroke="#6d5a3a" stroke-width="2"/>
    <path d="M470 107c-7 3-9 10-6 16m6-16c7 3 9 10 6 16m-12 4c3 3 9 3 12 0" fill="none" stroke="#5c7a58" stroke-width="2.4"/>
    <rect x="402" y="122" width="14" height="34" fill="#7a4a35"/>
    <rect x="406" y="113" width="6" height="9" fill="#7a4a35"/>
    <rect x="404" y="132" width="10" height="9" fill="${ink.paper}"/>
    <rect x="448" y="148" width="46" height="8" fill="#4a3a52"/>
    <rect x="452" y="140" width="38" height="8" fill="#8a3c30"/>
    <rect x="450" y="150" width="42" height="2" fill="${ink.paper}" opacity=".6"/>
    <rect x="510" y="146" width="46" height="10" rx="5" fill="${ink.paper}"/>
    <path d="M516 151h34" stroke="${ink.paperLine}" stroke-width="1.4"/>
    <path d="M528 146v10" stroke="#8a3c30" stroke-width="2.4"/>
    <path d="M570 156h22l-3-18h-16Z" fill="#8a5a3c"/>
    <path d="M582 138c0-10 4-17 11-21-3 9-6 15-7 21Z" fill="#4f7b5c"/>
    <path d="M580 138c-1-9-5-15-11-18 3 8 6 13 8 18Z" fill="#5c8a68"/>
    <g>
      <rect x="350" y="102" width="12" height="18" fill="${ink.glass}" opacity=".55"/>
      <rect x="351" y="95" width="10" height="8" rx="2" fill="#8a6134"/>
      <circle cx="356" cy="136" r="20" fill="${ink.glass}" opacity=".4"/>
      <path d="M336 136a20 20 0 0 0 40 0Z" fill="${potion}"/>
      <ellipse cx="356" cy="136" rx="20" ry="3.5" fill="${bright}" opacity=".8"/>
      <circle cx="350" cy="144" r="1.6" fill="${bright}"/><circle cx="360" cy="149" r="1.2" fill="${bright}"/>
      <path d="M343 124a17 17 0 0 1 9-7" fill="none" stroke="#ffffff" stroke-width="2" opacity=".3"/>
    </g>
  </g>`;
}

// The desk: a curved top edge over a planked front, skirting at the floor.
function desk() {
  return `<g>
    <path d="M0 256q160-9 320-8t320 4v22H0Z" fill="${ink.woodTop}"/>
    <path d="M0 256q160-9 320-8t320 4v7q-160-11-320-10t-320 11Z" fill="${ink.woodLite}"/>
    <rect y="278" width="640" height="114" fill="${ink.wood}"/>
    <path d="M0 306h640M0 334h640M0 364h640" stroke="${ink.grain}" stroke-width="1.2" opacity=".45"/>
    <ellipse cx="330" cy="320" rx="7" ry="3" fill="none" stroke="${ink.grain}" opacity=".5"/>
    <ellipse cx="86" cy="374" rx="6" ry="2.6" fill="none" stroke="${ink.grain}" opacity=".5"/>
    <path d="M0 392h640v8H0Z" fill="#3a2a1c"/>
  </g>`;
}

// A rolled scroll, tucked behind the cup.
function scrolls() {
  return `<g>
    <rect x="186" y="316" width="50" height="13" rx="6.5" fill="${ink.paper}" stroke="${ink.paperEdge}" stroke-width="1"/>
    <path d="M194 322.5h34" stroke="${ink.paperLine}" stroke-width="1.2"/>
    <path d="M203 316v13" stroke="#8a3c30" stroke-width="2.4"/>
    <ellipse cx="200" cy="338" rx="26" ry="3.5" fill="#1a130c" opacity=".3"/>
  </g>`;
}

// The study's cat, asleep on the desk; the tail pose is the fifth difference.
function cat(v) {
  const tail = v === 0
    ? `<path d="M130 346c20 4 33-4 33-18 0-9-7-14-14-10" fill="none" stroke="${ink.cat}" stroke-width="9" stroke-linecap="round"/>`
    : `<path d="M130 348c26 10 46 2 54-14 4-9-2-17-10-13" fill="none" stroke="${ink.cat}" stroke-width="9" stroke-linecap="round"/>`;
  return `<g>
    <ellipse cx="96" cy="356" rx="42" ry="5" fill="#1a130c" opacity=".45"/>
    <ellipse cx="96" cy="340" rx="46" ry="21" fill="${ink.cat}"/>
    <path d="M74 328q6 5 12 0M96 332q6 5 12 0M118 328q6 5 12 0" fill="none" stroke="${ink.catStripe}" stroke-width="2.4"/>
    <circle cx="62" cy="315" r="19" fill="${ink.cat}"/>
    <path d="M48 303l-3-15 14 8ZM74 300l10-14 5 16Z" fill="${ink.cat}"/>
    <path d="M52 316h4M68 316h4" stroke="${ink.catEye}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M57 324q3.5 3 7 0" fill="none" stroke="${ink.catEye}" stroke-width="1.3"/>
    <path d="M46 318l-10-2M46 322l-10 2M78 318l10-2M78 322l10 2" stroke="#5f574b" stroke-width="1" opacity=".8"/>
    ${tail}
  </g>`;
}

// Tea, still steaming; the handle moves from right (A) to left (B).
function cup(v) {
  const handle = v === 0
    ? `<path d="M286 291c13-6 19 3 15 11-2 6-9 7-15 4" fill="none" stroke="${ink.china}" stroke-width="5"/>`
    : `<path d="M242 291c-13-6-19 3-15 11 2 6 9 7 15 4" fill="none" stroke="${ink.china}" stroke-width="5"/>`;
  return `<g>
    <ellipse cx="264" cy="318" rx="34" ry="5" fill="#1a130c" opacity=".35"/>
    <ellipse cx="264" cy="314" rx="30" ry="6" fill="${ink.chinaDim}"/>
    <path d="M242 289h44l-5 19a10 10 0 0 1-9 7h-16a10 10 0 0 1-9-7Z" fill="${ink.china}"/>
    <path d="M242 289h44l-2 5h-40Z" fill="${ink.chinaDim}"/>
    <path d="M256 282c-3-7 5-9 2-16M272 282c-3-8 5-10 2-18" fill="none" stroke="#cfc8b8" stroke-width="2" opacity=".5"/>
    ${handle}
  </g>`;
}

// The open book, and its ribbon bookmark — swallowtail in A, plain with
// stitches in B.
function book(v) {
  const ribbon = v === 0
    ? `<path d="M395 299v28l7-6.5 7 6.5v-28q-7-3.5-14 0Z" fill="${ink.red}"/>`
    : `<path d="M395 299v28h14v-28q-7-3.5-14 0Z" fill="${ink.red}"/>
       <path d="M398.5 306h7M398.5 312h7M398.5 318h7" stroke="#7e2f1e" stroke-width="1.3"/>`;
  return `<g>
    <ellipse cx="398" cy="342" rx="54" ry="4.5" fill="#1a130c" opacity=".35"/>
    <path d="M348 302q25-10 48-3v37q-23-8-48 3Z" fill="${ink.paper}" stroke="${ink.paperEdge}" stroke-width="1.4"/>
    <path d="M448 302q-25-10-48-3v37q23-8 48 3Z" fill="${ink.paper}" stroke="${ink.paperEdge}" stroke-width="1.4"/>
    <path d="M396 299v39" stroke="${ink.paperLine}" stroke-width="1.6"/>
    <path d="M358 306q16-5 32-2M358 315q16-5 32-2M358 324q16-5 32-2" fill="none" stroke="${ink.paperLine}" stroke-width="1" opacity=".75"/>
    <path d="M406 304q16-3 32 2M406 313q16-3 32 2M406 322q16-3 32 2" fill="none" stroke="${ink.paperLine}" stroke-width="1" opacity=".75"/>
    ${ribbon}
  </g>`;
}

// The desk candle: burning in A, snuffed with a fading smoke wisp in B.
function candle(v) {
  const fire = v === 0
    ? `<circle cx="470" cy="218" r="24" fill="${ink.flame}" opacity=".13"/>
       <path d="M470 200c-9 13-9 24 0 32 9-8 9-19 0-32Z" fill="${ink.flame}"/>
       <path d="M470 210c-4 7-4 13 0 17 4-4 4-10 0-17Z" fill="${ink.flameCore}"/>`
    : `<path d="M470 234c-6-8 7-12-1-21 9 4 7 13 4 16" fill="none" stroke="${ink.smoke}" stroke-width="2" opacity=".5" stroke-linecap="round"/>
       <path d="M473 206c7-3 3-9 8-13" fill="none" stroke="${ink.smoke}" stroke-width="2" opacity=".3" stroke-linecap="round"/>`;
  return `<g>
    <ellipse cx="470" cy="294" rx="30" ry="5" fill="#1a130c" opacity=".4"/>
    <ellipse cx="470" cy="289" rx="26" ry="5.5" fill="#a87f3a"/>
    <path d="M458 282h24l-3 7h-18Z" fill="#8f6a2f"/>
    <rect x="462" y="242" width="16" height="41" rx="3" fill="${ink.wax}"/>
    <path d="M464 250q4 5 8 0" fill="none" stroke="#cdbd97" stroke-width="1.6"/>
    <path d="M470 232v10" stroke="#4e3d28" stroke-width="2"/>
    ${fire}
  </g>`;
}

// A brass key dropped by the drawer that isn't there.
function key() {
  return `<g>
    <circle cx="556" cy="302" r="7" fill="none" stroke="${ink.brass}" stroke-width="2.4"/>
    <path d="M563 302h18M577 302v7M571 302v5" stroke="${ink.brass}" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}

// A potted plant at the desk's far end.
function plant() {
  return `<g>
    <path d="M588 270h30l-4 26h-22Z" fill="#8a5a3c"/>
    <path d="M586 266h34v6h-34Z" fill="#a06c48"/>
    <path d="M602 266c0-16 6-27 17-33-5 14-9 23-11 33Z" fill="#4f7b5c"/>
    <path d="M600 266c-2-14-9-23-19-27 6 12 12 20 15 27Z" fill="#5c8a68"/>
  </g>`;
}

// Invisible click targets, one per difference, identical in both pictures —
// a click in either picture is judged by the same coordinates.
function hotspots() {
  return DIFFS
    .map((d) => `<circle class="hot" data-diff="${d.id}" cx="${d.x}" cy="${d.y}" r="${d.r + 8}" fill="transparent"/>`)
    .join('');
}

export function buildScene(variant) {
  const side = variant === 0 ? 'A' : 'B';
  return `<svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The alchemist's study past midnight, picture ${side}">
    ${room()}
    ${windowBay(variant)}
    ${shelf(variant)}
    ${desk()}
    ${scrolls()}
    ${cat(variant)}
    ${cup(variant)}
    ${book(variant)}
    ${candle(variant)}
    ${key()}
    ${plant()}
    <g class="hot-layer">${hotspots()}</g>
    <g class="marks"></g>
  </svg>`;
}
