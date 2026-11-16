// @ts-nocheck — generative SVG art; kept untyped on purpose (pure string builders, no runtime risk).
import { katanaLying, mb, noise1, fbm, mountain, fogBand, pine, bamboo, rock, smoothPts, brushPoly, brushStroke, speedLines, hLines, gear, torii, templeRoof, enemyLanguageGiant, enemyMemoryKeeper, enemyLabyrinth, enemyConnector, enemyAutonomous, sigil, INK, f1, CHAR, PAPER, RED, CRIM, ASH } from './art';
/* ============================================================
   Scene compositions v2 — environments; the samurai is a live rig
   placed into the empty <g id="R..."> anchors by the director.
   ============================================================ */
const SCN = {};
/* hand-inked edge: subdivide a polygon and jitter it (replaces runtime displacement filters) */
function jag(pts, amp, seed) { const r = mb(seed); let d = ''; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; const n = i === pts.length - 1 ? 0 : Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14)); d += (i ? 'L' : 'M') + f1(a[0]) + ',' + f1(a[1]); for (let k = 1; k < n; k++) { const t = k / n; d += 'L' + f1(a[0] + (b[0] - a[0]) * t + (r() - .5) * amp) + ',' + f1(a[1] + (b[1] - a[1]) * t + (r() - .5) * amp); } } return d + 'Z'; }
const RIGA = (id, x, y, s, flip = false) => `<g id="${id}" transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"></g>`;

/* ---------- PROLOGUE ---------- */
SCN.ridge0 = [[-60, 640], [200, 560], [420, 470], [620, 380], [760, 300], [860, 262], [960, 300], [1120, 380], [1320, 470], [1660, 560]];
SCN.c0 = () => {
  let fog = ''; const r = mb(7);
  for (let i = 0; i < 4; i++) fog += `<ellipse class="fog0" cx="${f1(r() * 1600)}" cy="${f1(250 + r() * 500)}" rx="${f1(320 + r() * 260)}" ry="${f1(70 + r() * 70)}" fill="url(#blobG)" opacity="${f1(.35 + r() * .35)}"/>`;
  const ledge = jag([[-200, 1000], [-200, 820], [100, 794], [380, 800], [560, 812], [700, 820], [860, 810], [1000, 826], [1120, 840], [1180, 880], [1220, 1000]], 7, 87);
  return `<rect x="-400" y="-400" width="2400" height="1700" fill="${INK}"/>
  <g id="sun0" opacity="0"><circle cx="1060" cy="330" r="220" fill="url(#sunR)"/><circle cx="1060" cy="330" r="220" fill="url(#halftone)" opacity=".16"/></g>
  <g id="mtA0" opacity="0">${mountain({ seed: 21, x0: -300, x1: 1900, base: 600, amp: 200, freq: .0042, fill: '#242424', peaks: [{ x: 860, h: 170, w: 160 }] })}${fogBand(-300, 470, 2200, 240, '', 1, 'fogD')}</g>
  ${brushStroke('b0', SCN.ridge0, 15, RED, 11, { bristles: 6, bristleColor: INK })}
  <g id="mtB0" opacity="0">${mountain({ seed: 22, x0: -300, x1: 1900, base: 720, amp: 130, freq: .006, fill: '#161616' })}${fogBand(-300, 640, 2200, 200, '', 1, 'fogD')}
   ${pine(180, 760, .9, 23, '#111')}${pine(1380, 740, 1.1, 24, '#111')}${pine(1500, 760, .7, 25, '#111')}</g>
  <g id="fogs0">${fog}</g>
  <g id="ledge0" opacity="0"><path d="${ledge}" fill="#050505"/>${pine(130, 820, 1.4, 26, '#050505')}</g>
  ${RIGA('R0', 1040, 828, 2.3)}
  ${brushStroke('w0', [[-300, 120], [400, 60], [1000, 220], [1900, 100]], 520, RED, 12, { bristles: 0, filter: 'rough2' })}
  ${brushStroke('w0b', [[1900, 760], [1100, 680], [500, 860], [-300, 760]], 560, RED, 13, { bristles: 0, filter: 'rough2' })}
  <rect id="flash0" x="-400" y="-400" width="2400" height="1700" fill="${PAPER}" opacity="0"/>`;
};

/* ---------- CH1 · THE BEGINNING (a wide study room, 2700 units) ---------- */
SCN.c1 = () => {
  let books = ''; const r = mb(101);
  for (let shelf = 0; shelf < 4; shelf++) { let x = 132; const sy = 290 + shelf * 100; while (x < 410) { const w = 10 + r() * 15, h = 52 + r() * 34; books += `<rect x="${f1(x)}" y="${f1(sy - h)}" width="${f1(w)}" height="${f1(h)}" fill="${['#1a1a1a', '#3a3a3a', '#5a5550', CRIM, '#2a2a2a'][Math.floor(r() * 5)]}"/>`; x += w + 2; } books += `<rect x="120" y="${sy}" width="300" height="7" fill="${INK}"/>`; }
  let petals = ''; for (let i = 0; i < 30; i++) petals += `<ellipse cx="${f1(1620 + r() * 470)}" cy="${f1(150 + r() * 380)}" rx="3" ry="1.8" fill="${RED}" opacity="${f1(.5 + r() * .5)}"/>`;
  const win = `<clipPath id="win1"><rect x="1620" y="150" width="470" height="400"/></clipPath>
  <g clip-path="url(#win1)"><rect x="1600" y="130" width="520" height="440" fill="url(#skyP)"/>
   ${mountain({ seed: 4, x0: 1600, x1: 2120, base: 440, amp: 110, freq: .006, fill: '#bfb9ad' })}${fogBand(1600, 360, 520, 140, '', 1, 'fogP')}
   ${mountain({ seed: 6, x0: 1600, x1: 2120, base: 540, amp: 70, freq: .009, fill: '#5a5752' })}
   <path d="M2120,180 C2000,200 1900,190 1800,240 C1760,260 1700,250 1650,280 M1900,195 C1880,160 1850,150 1820,140 M1800,240 C1790,280 1760,300 1740,330" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
   ${petals}</g>
  <rect x="1620" y="150" width="470" height="400" fill="none" stroke="${INK}" stroke-width="16"/>
  <g stroke="${INK}" stroke-width="3"><rect x="1620" y="150" width="96" height="400" fill="#efe9dc" opacity=".94"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="1620" y1="${200 + i * 50}" x2="1716" y2="${200 + i * 50}"/>`).join('')}<line x1="1668" y1="150" x2="1668" y2="550"/></g>`;
  const laptop = `<g id="laptop1" transform="translate(1250,640)"><path d="M-62,0 L62,0 L70,6 L-70,6Z" fill="#1a1a1a"/><g id="lid1"><path d="M-58,0 L-50,-78 L54,-78 L58,0Z" fill="#111"/><path d="M-52,-6 L-45,-72 L48,-72 L52,-6Z" fill="#0b0b0b"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-40 + (i % 2) * 8}" y="${-64 + i * 10}" width="${30 + (i * 13) % 40}" height="3" fill="${i === 3 ? RED : '#9a9a9a'}"/>`).join('')}<path d="M-52,-6 L-45,-72 L48,-72 L52,-6Z" fill="url(#lightW)" opacity=".12"/></g></g>`;
  return `<g id="room1">
  <rect x="-400" y="-300" width="3600" height="1500" fill="#e7e1d4"/>
  <rect x="-400" y="80" width="3600" height="22" fill="${INK}"/>
  ${win}
  <polygon points="1620,150 2090,150 1820,1000 1100,1000" fill="url(#beamG)" opacity=".55"/>
  <rect x="-400" y="700" width="3600" height="500" fill="#d9d1c0"/>
  <g stroke="${INK}" stroke-width="2" opacity=".45"><line x1="-400" y1="760" x2="3200" y2="760"/><line x1="-400" y1="860" x2="3200" y2="860"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${i * 450}" y1="700" x2="${i * 450 - 120}" y2="1000"/>`).join('')}</g>
  <rect x="-400" y="692" width="3600" height="10" fill="${INK}"/>
  ${[90, 560, 1530, 2230, 2690].map(x => `<rect x="${x}" y="80" width="32" height="620" fill="${INK}"/>`).join('')}
  <rect x="110" y="190" width="320" height="410" fill="#d0c8b8" stroke="${INK}" stroke-width="5"/>${books}
  <g transform="translate(700,150)"><rect x="-6" y="-8" width="132" height="10" rx="4" fill="${INK}"/><rect width="120" height="250" fill="#f6f2e8" stroke="${INK}" stroke-width="2"/><text x="60" y="140" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="96" text-anchor="middle" fill="${INK}">問</text><circle cx="96" cy="220" r="10" fill="${RED}"/><rect x="-6" y="248" width="132" height="10" rx="4" fill="${INK}"/></g>
  <g transform="translate(900,180)" stroke="${INK}" stroke-width="2" fill="none"><rect width="260" height="190" fill="#f8f5ec"/><text x="16" y="40" font-family="Caveat,cursive" font-size="30" fill="${INK}" stroke="none">∇θ L(θ) = 0 ?</text><path d="M20,150 C70,60 110,140 150,110 S220,60 240,70" stroke="${RED}" stroke-width="3"/><path d="M20,165 H240 M20,60 V165"/><text x="150" y="182" font-family="Caveat,cursive" font-size="20" fill="${INK}" stroke="none">epochs →</text></g>
  <g id="desk1"><rect x="1020" y="640" width="400" height="16" fill="${INK}"/><rect x="1034" y="656" width="14" height="44" fill="${INK}"/><rect x="1392" y="656" width="14" height="44" fill="${INK}"/>
   <g transform="translate(1040,640)"><rect x="0" y="-18" width="100" height="18" fill="#2b2b2b"/><rect x="6" y="-34" width="90" height="16" fill="#5a5550"/><rect x="2" y="-48" width="96" height="14" fill="${CRIM}"/></g>
   <g id="book1" transform="translate(1150,640)"><path d="M0,0 L44,-6 L88,0 L88,-3 L44,-9 L0,-3Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path id="bookCover" d="M44,-6 L88,0 L88,-3 L44,-9Z" fill="${INK}" opacity="0"/><path d="M8,-4 l30,-4 M8,-1 l30,-4 M52,-7 l30,4" stroke="${INK}" stroke-width="1"/></g>
   ${laptop}
   <g transform="translate(1390,632)"><rect x="-4" y="-34" width="8" height="34" fill="#f6f2e8" stroke="${INK}" stroke-width="2"/><path d="M0,-50 C6,-42 5,-36 0,-34 C-5,-36 -6,-42 0,-50Z" fill="${RED}"/></g></g>
  <g transform="translate(1460,760) rotate(-8)"><rect width="90" height="64" fill="#fbf8f1" stroke="${INK}" stroke-width="1.5"/><path d="M10,14 h60 M10,26 h40 M10,40 C30,20 50,60 80,30" stroke="${INK}" fill="none"/></g>
  <g id="door1"><rect x="2380" y="120" width="300" height="580" fill="#fff"/><rect x="2380" y="120" width="300" height="580" fill="url(#lightW)"/><polygon points="2380,700 2680,700 2900,1000 2100,1000" fill="url(#beamG)" opacity=".8"/>
   <g stroke="${INK}" stroke-width="3"><rect x="2260" y="120" width="120" height="580" fill="#efe9dc"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="2260" y1="${180 + i * 64}" x2="2380" y2="${180 + i * 64}"/>`).join('')}<line x1="2320" y1="120" x2="2320" y2="700"/></g></g>
  ${RIGA('R1', 980, 700, 1.5)}
  <g id="bundle1" transform="translate(1560,700)"><path d="M-26,0 C-30,-30 30,-30 26,0Z" fill="#2a2a2a"/><path d="M-8,-22 C-4,-34 6,-34 8,-22" stroke="${INK}" stroke-width="4" fill="none"/><path d="M-20,-8 H20" stroke="#fff" stroke-opacity=".2"/></g>
  <g id="fg1"><rect x="600" y="-100" width="70" height="1200" fill="${INK}"/><g transform="translate(1760,100)"><line x1="0" y1="-40" x2="0" y2="20" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="70" rx="40" ry="56" fill="#f6efe0" stroke="${INK}" stroke-width="4"/><path d="M-40,70 h80 M-34,40 h68 M-34,100 h68" stroke="${INK}" stroke-opacity=".4"/><text x="0" y="84" text-anchor="middle" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="34" fill="${RED}">学</text></g><rect x="2140" y="-100" width="80" height="1200" fill="${INK}"/></g>
  </g>
  <rect id="fade1" x="-400" y="-300" width="3600" height="1500" fill="${PAPER}" opacity="0"/>`;
};

/* ---------- CH2 · LEAVING THE FAMILIAR (7200-unit parallax world) ---------- */
SCN.W2 = 7200; SCN.CAM2 = 5600;
SCN.walk2 = [[0, 600], [900, 620], [1500, 690], [1600, 652], [2600, 652], [2760, 700], [3500, 712], [5000, 724], [5800, 620], [6400, 520], [7200, 520]];
SCN.terr2 = [[0, 600], [900, 620], [1500, 690], [1580, 700], [1640, 830], [2560, 830], [2620, 700], [2760, 712], [3500, 714], [5000, 726], [5800, 622], [6400, 522], [6800, 522], [6900, 1000]];
SCN.interp = (pts, x) => { for (let i = 0; i < pts.length - 1; i++) { if (x <= pts[i + 1][0]) { const t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); const u = t * t * (3 - 2 * t); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u; } } return pts[pts.length - 1][1]; };
/* [timeline u, world x, gait k (0 walk / 1 run), look: 0 none / 'cam' / 'up' / 'far'] */
SCN.path2 = [[0, 300, 0], [.1, 1000, 0], [.18, 1600, 0], [.25, 2100, 0], [.3, 2100, 0, 'cam'], [.38, 2760, 0], [.45, 3150, 0], [.51, 3150, 0, 'up'], [.57, 3520, 0], [.75, 5000, 1], [.87, 6150, 0], [.92, 6550, 0], [1, 6550, 0, 'far']];
SCN.c2 = () => {
  const C = SCN.CAM2, r = mb(202), span = f => 1600 + C * f;
  let ground = 'M0,1100'; for (let x = 0; x <= SCN.W2; x += 20) ground += `L${x},${f1(SCN.interp(SCN.terr2, x) + Math.sin(x * .05) * 3)}`; ground += `L${SCN.W2},1100Z`;
  let snow = 'M0,' + SCN.interp(SCN.terr2, 0); for (let x = 0; x <= 1580; x += 20) snow += `L${x},${f1(SCN.interp(SCN.terr2, x) - 1)}`;
  let bridge = `<path d="M1580,652 Q2100,600 2620,652 L2620,664 Q2100,612 1580,664Z" fill="${INK}"/>`;
  for (let x = 1600; x < 2610; x += 24) { const y = 652 - Math.sin((x - 1580) / 1040 * Math.PI) * 44; bridge += `<rect x="${x}" y="${f1(y - 4)}" width="18" height="6" fill="#2a2a2a"/>`; }
  for (let x = 1620; x < 2600; x += 110) { const y = 652 - Math.sin((x - 1580) / 1040 * Math.PI) * 44; bridge += `<rect x="${x}" y="${f1(y - 46)}" width="7" height="46" fill="${INK}"/><rect x="${x}" y="${f1(y)}" width="10" height="${f1(830 - y)}" fill="${INK}"/>`; }
  bridge += `<path d="M1600,612 Q2100,560 2600,612" stroke="${INK}" stroke-width="6" fill="none"/>`;
  let river = `<rect x="1580" y="760" width="1060" height="340" fill="#cfc9bc"/>`;
  for (let i = 0; i < 26; i++) river += `<path class="flow2" d="M${f1(1590 + r() * 1000)},${f1(772 + r() * 120)} q30,-6 60,0 t60,0 t60,0" stroke="${INK}" stroke-width="${f1(1 + r() * 2)}" fill="none" opacity=".55" stroke-dasharray="40 30"/>`;
  let bamB = '', bamF = '';
  for (let i = 0; i < 52; i++) bamB += bamboo(f1(3560 + r() * 1500), -60, 780, f1(10 + r() * 12), r() < .5 ? '#2b2b2b' : '#555', 300 + i);
  for (let i = 0; i < 18; i++) bamF += bamboo(f1(3620 + r() * 1400), -60, 820, f1(20 + r() * 16), INK, 400 + i);
  let forest = ''; for (let i = 0; i < 9; i++) forest += pine(f1(2700 + i * 95 + r() * 40), f1(714), .9 + r() * .6, 450 + i, INK);
  let rocks = ''; for (let i = 0; i < 12; i++) { const x = 5050 + r() * 1300; rocks += rock(f1(x), f1(SCN.interp(SCN.terr2, x) + 6), 60 + r() * 120, 30 + r() * 60, 500 + i, INK); }
  let mid = ''; for (let i = 0; i < 22; i++) mid += pine(f1(r() * span(.6)), f1(700 + r() * 40), .5 + r() * .5, 600 + i, '#5b5852');
  let fg = ''; for (let i = 0; i < 46; i++) { const x = r() * span(1.4); fg += `<path d="M${f1(x)},940 Q${f1(x + 6 - r() * 12)},${f1(850 - r() * 80)} ${f1(x + 20 - r() * 40)},${f1(790 - r() * 80)} Q${f1(x + 4)},860 ${f1(x + 10)},940Z" fill="${INK}"/>`; }
  for (let i = 0; i < 10; i++) fg += `<rect x="${f1(4700 + i * 420 + r() * 200)}" y="-100" width="${f1(40 + r() * 40)}" height="1200" fill="${INK}"/>`;
  fg += pine(1300, 980, 2.4, 777, INK) + pine(6000, 1000, 2.8, 778, INK);
  // academy (left) and temple on a hill (mid-distance, x≈3300 world → in .6 layer)
  const academy = `<g transform="translate(140,600)"><rect x="-10" y="-200" width="420" height="200" fill="#2b2a28"/>${templeRoof(200, -200, 420, 110, '#141414')}<rect x="150" y="-150" width="100" height="150" fill="#e9e4d8"/><rect x="170" y="-260" width="60" height="44" fill="#e9e4d8" stroke="${INK}" stroke-width="3"/><text x="200" y="-226" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="30" text-anchor="middle" fill="${INK}">学</text>${[0, 1, 2, 3].map(i => `<rect x="${10 + i * 40}" y="-130" width="22" height="40" fill="#e9e4d8" opacity=".7"/>`).join('')}${torii(-60, 0, .5, INK)}</g>`;
  const templeX = 3150 * .6 + 380;
  const temple = `<g id="temple2" transform="translate(${templeX},560)"><path d="M-260,160 L-120,40 L120,40 L260,160Z" fill="#6d6a64"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-30 - i * 6}" y="${150 - i * 20}" width="${60 + i * 12}" height="6" fill="#4d4a45"/>`).join('')}${templeRoof(0, -40, 200, 90, '#3a3835')}<rect x="-80" y="-40" width="160" height="80" fill="#3a3835"/>${templeRoof(0, -110, 140, 70, '#3a3835')}<rect x="-50" y="-110" width="100" height="70" fill="#3a3835"/>${torii(0, 160, .45, RED, true)}</g>`;
  return `<rect x="-100" y="-100" width="1800" height="1100" fill="url(#skyP)"/>
  <circle id="sun2" cx="1180" cy="230" r="60" fill="${RED}" opacity=".9"/>
  <g id="L2far" data-f=".12">${mountain({ seed: 210, x0: -50, x1: span(.12) + 50, base: 440, amp: 230, freq: .0035, fill: '#c9c3b6', peaks: [{ x: 2000, h: 160, w: 260 }] })}${fogBand(-50, 320, span(.12) + 100, 250, '', 1, 'fogP')}</g>
  <g id="L2mid" data-f=".3">${mountain({ seed: 211, x0: -50, x1: span(.3) + 50, base: 560, amp: 170, freq: .005, fill: '#a39d91' })}${fogBand(-50, 470, span(.3) + 100, 200, '', .95, 'fogP')}</g>
  <g id="L2near" data-f=".6">${mountain({ seed: 212, x0: -50, x1: span(.6) + 50, base: 700, amp: 110, freq: .007, fill: '#76726a' })}${temple}${mid}${fogBand(-50, 640, span(.6) + 100, 220, '', .8, 'fogP')}</g>
  <g id="L2main" data-f="1">
   ${river}<g>${bamB}</g>${academy}
   <path d="${ground}" fill="${INK}"/>
   <path d="${snow}" stroke="${PAPER}" stroke-width="6" fill="none" stroke-linecap="round"/>
   ${bridge}${forest}${rocks}
   ${pine(6700, 522, 1.1, 221, INK)}${pine(6860, 522, .7, 222, INK)}
   <g id="R2"></g>
   <g>${bamF}</g>
  </g>
  <g id="L2fg" data-f="1.4">${fg}</g>
  <g id="valley2" opacity="0">${mountain({ seed: 230, x0: -100, x1: 1700, base: 760, amp: 90, freq: .006, fill: '#8a857b' })}${fogBand(-100, 640, 1800, 300, '', 1, 'fogP')}</g>`;
};

/* ---------- CH3 · ENEMIES (five environments) ---------- */
SCN.maze = (() => { // recursive-backtracker maze 14×8, returns walls + solution
  const W = 14, H = 8, r = mb(333), cell = Array.from({ length: W * H }, () => ({ v: 0, w: [1, 1, 1, 1] })), st = [0]; cell[0].v = 1; const par = {};
  while (st.length) { const c = st[st.length - 1], x = c % W, y = Math.floor(c / W); const nb = [[0, -1, 0, 2], [1, 0, 1, 3], [0, 1, 2, 0], [-1, 0, 3, 1]].filter(([dx, dy]) => x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H && !cell[(y + dy) * W + x + dx].v); if (!nb.length) { st.pop(); continue; } const [dx, dy, a, b] = nb[Math.floor(r() * nb.length)]; const n = (y + dy) * W + x + dx; cell[c].w[a] = 0; cell[n].w[b] = 0; cell[n].v = 1; par[n] = c; st.push(n); }
  const S = 64, ox = 352, oy = 200; let walls = '';
  cell.forEach((c, i) => { const x = ox + (i % W) * S, y = oy + Math.floor(i / W) * S; if (c.w[0]) walls += `M${x},${y}h${S}`; if (c.w[3]) walls += `M${x},${y}v${S}`; if (i % W === W - 1 && c.w[1]) walls += `M${x + S},${y}v${S}`; if (Math.floor(i / W) === H - 1 && c.w[2]) walls += `M${x},${y + S}h${S}`; });
  let path = [], n = W * H - 1; while (n !== undefined) { path.push(n); n = par[n]; }
  const sol = 'M' + path.reverse().map(i => `${ox + (i % W) * S + S / 2},${oy + Math.floor(i / W) * S + S / 2}`).join('L');
  return { walls, sol };
})();
SCN.c3 = () => {
  const r = mb(303);
  // E1 smoke ruins
  let ruins = mountain({ seed: 330, base: 660, amp: 120, freq: .005, fill: '#151515' }) + templeRoof(1300, 470, 300, 120, '#121212') + `<rect x="1190" y="470" width="220" height="200" fill="#121212"/><g transform="rotate(-9 300 680)">${torii(300, 680, 1.2, '#161616')}</g>`;
  for (let i = 0; i < 10; i++) ruins += pine(f1(r() * 1600), f1(720 + r() * 40), .7 + r() * .6, 340 + i, '#0d0d0d');
  let smoke = ''; for (let i = 0; i < 7; i++) smoke += `<ellipse class="smoke3" cx="${f1(400 + r() * 1100)}" cy="${f1(250 + r() * 500)}" rx="${f1(240 + r() * 220)}" ry="${f1(110 + r() * 110)}" fill="url(#blobS)" opacity="${f1(.25 + r() * .3)}"/>`;
  const E1 = `<g id="env1" class="env3"><rect x="-300" y="-300" width="2200" height="1500" fill="url(#skyD)"/><circle cx="1260" cy="220" r="150" fill="url(#blobR)" opacity=".5"/>${ruins}<g transform="translate(1080,450) scale(.86)">${enemyLanguageGiant()}</g><g id="smokeG">${smoke}</g>${fogBand(-300, 600, 2200, 260, '', 1, 'fogD')}</g>`;
  // E2 library
  let shelves = ''; for (const [x0, w] of [[-100, 380], [1340, 400]]) { for (let row = 0; row < 7; row++) { let x = x0 + 10; const y = 120 + row * 110; while (x < x0 + w - 20) { const bw = 10 + r() * 16, bh = 60 + r() * 36; shelves += `<rect x="${f1(x)}" y="${f1(y - bh)}" width="${f1(bw)}" height="${f1(bh)}" fill="${r() < .12 ? CRIM : (r() < .5 ? '#2a2a2a' : '#1c1c1c')}" stroke="#000" stroke-width=".6"/>`; x += bw + 2; } shelves += `<rect x="${x0}" y="${y}" width="${w}" height="8" fill="#3a3a3a"/>`; } }
  let fbooks = ''; for (let i = 0; i < 18; i++) { const x = 380 + r() * 900, y = 140 + r() * 520, a = (r() - .5) * 60; fbooks += `<g class="fbook" data-x="${f1(x)}" data-y="${f1(y)}" transform="translate(${f1(x)},${f1(y)}) rotate(${f1(a)})"><path d="M-22,-4 L0,-10 L22,-4 L22,4 L0,-2 L-22,4Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><path d="M-18,-3 l14,-4 M4,-7 l14,4" stroke="${INK}" stroke-width=".8"/></g>`; }
  let threads = ''; for (let i = 0; i < 9; i++) threads += `<path class="lib-thread" d="M${f1(400 + r() * 800)},${f1(160 + r() * 500)} Q${f1(800)},${f1(300 + r() * 200)} ${f1(400 + r() * 800)},${f1(160 + r() * 500)}" stroke="${RED}" stroke-width="2" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`;
  const E2 = `<g id="env2" class="env3" opacity="0"><rect x="-300" y="-300" width="2200" height="1500" fill="#0e0e0e"/>${shelves}<rect x="-300" y="770" width="2200" height="400" fill="#060606"/><g transform="translate(1080,430) scale(.72)">${enemyMemoryKeeper()}</g>${threads}<g id="fbooks">${fbooks}</g></g>`;
  // E3 labyrinth: corridor + overhead map
  let walls = ''; for (let i = 0; i < 22; i++) { const x = i * 150 + r() * 40, h = 520 + r() * 260; walls += `<rect x="${f1(x)}" y="${f1(840 - h)}" width="${f1(70 + r() * 60)}" height="${f1(h)}" fill="${i % 2 ? '#1a1a1a' : '#141414'}"/><rect x="${f1(x)}" y="${f1(840 - h)}" width="6" height="${f1(h)}" fill="${PAPER}" opacity=".12"/>`; }
  let fwalls = ''; for (let i = 0; i < 9; i++) fwalls += `<rect x="${f1(200 + i * 420 + r() * 60)}" y="-100" width="${f1(100 + r() * 80)}" height="1200" fill="#050505"/>`;
  const E3 = `<g id="env3" class="env3" opacity="0"><rect x="-300" y="-300" width="2200" height="1500" fill="#0b0b0b"/>
   <g id="corr3"><g id="corrB">${walls}</g><rect x="-300" y="840" width="4200" height="400" fill="#050505"/><path d="M-300,842 H4000" stroke="${RED}" stroke-width="2" opacity=".6"/><g id="corrF">${fwalls}</g></g>
   <g id="map3" opacity="0"><rect x="320" y="170" width="960" height="580" fill="#0e0e0e"/><path d="${SCN.maze.walls}" stroke="${PAPER}" stroke-width="5" stroke-linecap="square" fill="none" opacity=".85"/><path id="sol3" d="${SCN.maze.sol}" stroke="${RED}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/><circle id="dot3" cx="384" cy="232" r="10" fill="${PAPER}"/><g transform="translate(800,95) scale(.36)">${enemyLabyrinth()}</g></g></g>`;
  // E4 floating islands
  const isl = (x, y, w, s, deco) => `<g class="isl" transform="translate(${x},${y})"><path d="M${-w},0 L${w},0 L${w * .6},${w * .5} L${w * .2},${w * 1.1} L${-w * .3},${w * .7} L${-w * .7},${w * .4}Z" fill="#2c2c2c" stroke="${PAPER}" stroke-opacity=".45"/><path d="M${-w},0 L${w},0 L${w * .6},${w * .5} L${w * .2},${w * 1.1} L${-w * .3},${w * .7} L${-w * .7},${w * .4}Z" fill="url(#hatchW)" opacity=".1"/><rect x="${-w}" y="-4" width="${2 * w}" height="5" fill="${PAPER}" opacity=".5"/>${deco}</g>`;
  const islands = [[260, 300, 90, templeRoof(0, -30, 80, 40, '#2a2a2a') + `<rect x="-36" y="-30" width="72" height="30" fill="#2a2a2a"/>`], [500, 160, 70, torii(0, 0, .25, PAPER)], [1350, 220, 100, `<rect x="-50" y="-70" width="34" height="70" fill="#2a2a2a"/><rect x="-6" y="-100" width="40" height="100" fill="#222"/><rect x="40" y="-50" width="30" height="50" fill="#2a2a2a"/>`], [1450, 560, 80, gear(0, -40, 34, 10, '#2a2a2a', '#0b0b0b')], [1080, 120, 60, `<circle cx="0" cy="-26" r="22" fill="none" stroke="${PAPER}" stroke-width="3"/>`]];
  let isls = '', itr = ''; islands.forEach(([x, y, w, d], i) => { isls += isl(x, y, w, 1, d); itr += `<path class="isl-thread" d="M712,330 Q${f1((700 + x) / 2)},${f1(Math.min(y, 400) - 80)} ${x},${y}" data-x="${x}" data-y="${y}" stroke="${RED}" stroke-width="3" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`; });
  let stars = ''; for (let i = 0; i < 80; i++) stars += `<circle cx="${f1(r() * 1600)}" cy="${f1(r() * 900)}" r="${f1(.6 + r() * 1.4)}" fill="${PAPER}" opacity="${f1(.2 + r() * .6)}"/>`;
  const E4 = `<g id="env4" class="env3" opacity="0"><rect x="-300" y="-300" width="2200" height="1500" fill="url(#skyD)"/>${stars}<g transform="translate(1000,420) scale(.6)" opacity=".85">${enemyConnector()}</g>${isls}<g id="itr">${itr}</g>${isl(700, 640, 170, 1, '')}</g>`;
  // E5 mirror shadow
  const E5 = `<g id="env5" class="env3" opacity="0"><rect x="-300" y="-300" width="2200" height="1500" fill="#0a0002"/><radialGradient id="rg5"><stop offset="0" stop-color="#5a0008"/><stop offset="1" stop-color="#0a0002"/></radialGradient><ellipse cx="1100" cy="460" rx="700" ry="520" fill="url(#rg5)"/>
   <g id="arms5" opacity="0" transform="translate(1180,520) scale(.95)">${enemyAutonomous().replace(/<path d="M-150,430[\s\S]*$/, '</g>')}</g>
   <rect x="-300" y="860" width="2200" height="400" fill="#050001"/><path d="M-300,862 H1900" stroke="${RED}" stroke-width="2"/>
   <g id="shadowWrap" transform="translate(1180,862) scale(-3.1,3.1)"></g></g>`;
  return `${E1}${E2}${E3}${E4}${E5}
  <g id="sl3" opacity="0" style="visibility:hidden">${speedLines(1050, 430, 200, 220, 1400, PAPER, 33, .5)}</g>
  ${RIGA('R3', 430, 842, 1.7)}
  <g id="smokeWipe" opacity="0" style="visibility:hidden">${Array.from({ length: 8 }, (_, i) => `<circle cx="${f1(r() * 1600)}" cy="${f1(r() * 900)}" r="${f1(300 + r() * 200)}" fill="url(#blobK)"/>`).join('')}</g>
  ${brushStroke('splash3', [[1700, 80], [1100, 360], [500, 560], [-100, 860]], 900, RED, 34, { bristles: 0, filter: 'rough2' })}
  ${brushStroke('slash3', [[1500, 80], [1200, 330], [900, 560], [600, 820]], 50, RED, 35, { bristles: 6, bristleColor: INK, filter: 'rough2' })}
  <rect id="fade3" x="-300" y="-300" width="2200" height="1500" fill="${PAPER}" opacity="0"/>`;
};

/* ---------- CH4 · TRAINING (manga page with six live panels) ---------- */
SCN.P4 = [{ x: 40, y: 40, w: 900, h: 560 }, { x: 980, y: 40, w: 580, h: 560 }, { x: 40, y: 640, w: 560, h: 560 }, { x: 640, y: 640, w: 920, h: 560 }, { x: 40, y: 1240, w: 820, h: 560 }, { x: 900, y: 1240, w: 660, h: 560 }];
SCN.c4 = () => {
  const P = SCN.P4, r = mb(404);
  const panel = (i, inner) => { const p = P[i]; return `<clipPath id="pc${i}"><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"/></clipPath><g clip-path="url(#pc${i})"><g transform="translate(${p.x},${p.y})">${inner}</g></g><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="none" stroke="${INK}" stroke-width="7"/>`; };
  const floor = (w, h, y) => `<rect x="0" y="${y}" width="${w}" height="${h - y}" fill="#cbbfa8"/>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${y + 8 + i * i * 2.6}" x2="${w}" y2="${y + 8 + i * i * 2.6}" stroke="${INK}" stroke-opacity=".25"/>`).join('')}`;
  const p1 = `<rect width="900" height="560" fill="#e8e2d6"/><rect x="0" y="0" width="900" height="60" fill="${INK}"/>${[80, 820].map(x => `<rect x="${x}" y="0" width="30" height="560" fill="${INK}"/>`).join('')}<g transform="translate(560,90)"><rect width="110" height="220" fill="#f6f2e8" stroke="${INK}" stroke-width="2"/><text x="55" y="100" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="60" text-anchor="middle" fill="${INK}">一</text><text x="55" y="170" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="60" text-anchor="middle" fill="${INK}">刀</text></g>${floor(900, 560, 470)}${RIGA('R4a', 380, 520, 1.6)}`;
  let b2 = ''; for (let i = 0; i < 9; i++) b2 += bamboo(f1(40 + i * 64 + r() * 20), -20, 580, 16, i % 3 ? '#555' : '#2b2b2b', 420 + i);
  const p2 = `<rect width="580" height="560" fill="#ece7dd"/>${hLines(0, 0, 580, 560, 60, INK, 42, .16)}${b2}<g>${bamboo(420, 250, 580, 34, INK, 431)}</g><g id="cutTop"><path d="M403,-20 L437,-20 L437,232 L403,262Z" fill="${INK}"/><rect x="401" y="80" width="38" height="5" fill="${INK}"/></g><rect x="0" y="540" width="580" height="20" fill="#3a3a3a"/>${RIGA('R4b', 210, 542, 1.4)}`;
  let hang = ''; for (let i = 0; i < 3; i++) { const x = 220 + i * 110; hang += `<g transform="translate(${x},40)"><rect x="-4" y="-6" width="78" height="8" rx="3" fill="${INK}"/><rect width="70" height="230" fill="#fbf8f1" stroke="${INK}" stroke-width="2"/>${i === 1 ? `<g stroke="${INK}" fill="none"><circle cx="20" cy="50" r="6"/><circle cx="20" cy="90" r="6"/><circle cx="50" cy="70" r="6"/><path d="M26,52 L44,68 M26,88 L44,72"/><path d="M14,140 C30,120 40,170 58,130" stroke="${RED}"/></g>` : `<path d="M14,30 v170 M30,30 v140 M46,30 v160" stroke="${INK}" stroke-width="2" stroke-dasharray="10 6"/>`}<rect x="-4" y="228" width="78" height="8" rx="3" fill="${INK}"/></g>`; }
  const p3 = `<rect width="560" height="560" fill="#e3ddd0"/><rect width="560" height="560" fill="url(#halftone)" opacity=".08"/><rect x="0" y="0" width="30" height="560" fill="${INK}"/><rect x="530" y="0" width="30" height="560" fill="${INK}"/>${hang}${floor(560, 560, 480)}<g transform="translate(250,500)"><path d="M0,0 L170,-6 L180,10 L10,16Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M20,4 l120,-4 M22,9 l90,-3" stroke="${INK}"/></g>${RIGA('R4c', 170, 506, 1.5)}`;
  const p4 = `<rect width="920" height="560" fill="#0b0b0b"/><rect x="560" y="60" width="300" height="260" fill="#151515" stroke="${PAPER}" stroke-opacity=".4" stroke-width="3"/><circle cx="760" cy="150" r="46" fill="${PAPER}" opacity=".9"/><path d="M560,190 H860 M710,60 V320" stroke="${PAPER}" stroke-opacity=".3" stroke-width="3"/>${Array.from({ length: 40 }, () => `<circle cx="${f1(r() * 520)}" cy="${f1(r() * 300)}" r="${f1(r() * 1.4 + .4)}" fill="${PAPER}" opacity=".5"/>`).join('')}
   <rect x="0" y="470" width="920" height="90" fill="#141414"/><rect x="330" y="456" width="300" height="12" fill="#2a2a2a"/><rect x="350" y="468" width="10" height="40" fill="#2a2a2a"/><rect x="600" y="468" width="10" height="40" fill="#2a2a2a"/>
   <g transform="translate(470,456)"><path d="M-50,0 L50,0 L56,5 L-56,5Z" fill="#333"/><path d="M-46,0 L-40,-64 L44,-64 L48,0Z" fill="#222"/><path d="M-42,-4 L-36,-60 L40,-60 L44,-4Z" fill="#dfe6ff" opacity=".18"/><g id="code4">${[0, 1, 2, 3, 4].map(i => `<rect x="${-30 + (i % 2) * 6}" y="${-52 + i * 10}" width="${24 + (i * 17) % 40}" height="3" fill="${i === 2 ? RED : '#ccc'}"/>`).join('')}</g></g>
   <circle cx="470" cy="420" r="160" fill="url(#lightW)" opacity=".16"/><g transform="translate(600,420)"><rect x="-3" y="-40" width="6" height="40" fill="#333"/><rect x="-18" y="-70" width="36" height="34" fill="#f6efe0"/><circle cx="0" cy="-54" r="30" fill="url(#lightW)" opacity=".5"/></g>${RIGA('R4d', 300, 470, 1.5)}`;
  const p5 = `<rect width="820" height="560" fill="#e9e3d7"/>${floor(820, 560, 470)}<g id="err5" opacity="0"><g transform="translate(520,170) rotate(-10)"><rect x="-150" y="-50" width="300" height="100" fill="none" stroke="${RED}" stroke-width="8"/><text x="0" y="28" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="78" fill="${RED}">ERROR</text></g></g><g id="again5" opacity="0"><g transform="translate(560,170) rotate(4)"><text x="0" y="0" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="64" fill="${INK}">TRY AGAIN</text><text x="0" y="50" text-anchor="middle" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="34" fill="${RED}">七転び八起き</text></g></g>${speedLines(300, 360, 70, 160, 700, INK, 55, .25)}${RIGA('R4e', 260, 520, 1.55)}`;
  let water = ''; for (let i = 0; i < 40; i++) { const x = 240 + r() * 220; water += `<path class="fall4" d="M${f1(x)},0 L${f1(x + (r() - .5) * 8)},560" stroke="${r() < .3 ? '#9a958c' : '#fff'}" stroke-width="${f1(1 + r() * 4)}" stroke-dasharray="${Math.round(30 + r() * 90)} ${Math.round(10 + r() * 40)}"/>`; }
  const p6 = `<rect width="660" height="560" fill="#d6d0c4"/><rect x="220" y="0" width="260" height="560" fill="#e9e5dc"/>${water}<path d="M0,0 L240,0 L220,200 L260,380 L210,560 L0,560Z" fill="${INK}"/><path d="M660,0 L460,0 L490,180 L440,360 L500,560 L660,560Z" fill="${INK}"/><ellipse cx="350" cy="520" rx="220" ry="36" fill="#fff"/>${hLines(120, 480, 460, 80, 30, INK, 41, .35)}${RIGA('R4f', 350, 524, 1.4)}<g class="rain4">${Array.from({ length: 70 }, () => { const x = r() * 700, y = r() * 560; return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 8)}" y2="${f1(y + 26)}" stroke="${INK}" stroke-width="1" opacity=".35"/>`; }).join('')}</g>`;
  return `<rect x="-2000" y="-2000" width="6000" height="6000" fill="#cfc8ba"/><rect x="0" y="0" width="1600" height="1840" fill="${PAPER}"/>
  ${panel(0, p1)}${panel(1, p2)}${panel(2, p3)}${panel(3, p4)}${panel(4, p5)}${panel(5, p6)}
  <text x="1560" y="1830" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="22" text-anchor="end" fill="${INK}">修行 · 四</text>`;
};

/* ---------- CH5 · THE PROFESSIONAL DOJO (castle × engine room) ---------- */
SCN.c5 = () => {
  const r = mb(505);
  let studs = ''; for (let y = 360; y < 800; y += 60) for (let x = 590; x < 790; x += 50) studs += `<circle cx="${x}" cy="${y}" r="5" fill="#2e2e2e"/>`;
  let studsR = ''; for (let y = 360; y < 800; y += 60) for (let x = 830; x < 1030; x += 50) studsR += `<circle cx="${x}" cy="${y}" r="5" fill="#2e2e2e"/>`;
  let wall = ''; for (let y = 520; y < 860; y += 34) for (let x = (y / 34 % 2) * 40 - 200; x < 1800; x += 80) wall += `<rect x="${x}" y="${y}" width="78" height="32" fill="#191919" stroke="#0a0a0a" stroke-width="2"/>`;
  let circuit = ''; for (let i = 0; i < 14; i++) { const x = r() < .5 ? r() * 480 : 1120 + r() * 480, y = 540 + r() * 300; circuit += `<path class="circ5" d="M${f1(x)},${f1(y)} h${f1(30 + r() * 60)} v${f1((r() - .5) * 60)} h${f1(20 + r() * 40)}" stroke="${RED}" stroke-width="2" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/><circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="${RED}"/>`; }
  let racks = ''; for (const x of [140, 1300]) { racks += `<g transform="translate(${x},330)"><rect width="160" height="190" fill="#0d0d0d" stroke="${PAPER}" stroke-opacity=".3"/>${Array.from({ length: 8 }, (_, i) => `<rect x="12" y="${14 + i * 21}" width="136" height="14" fill="#161616"/><circle class="led5" cx="${130}" cy="${21 + i * 21}" r="2.5" fill="${i % 3 ? '#6f6' : RED}"/>`).join('')}</g>`; }
  const interior = `<g id="inside5" opacity="0">
   <rect x="-300" y="-300" width="2200" height="1500" fill="${PAPER}"/>
   ${[40, 1540].map(x => `<rect x="${x}" y="-100" width="40" height="1000" fill="${INK}"/>`).join('')}<rect x="-300" y="60" width="2200" height="26" fill="${INK}"/>
   <rect x="-300" y="720" width="2200" height="400" fill="#d7cfbe"/><rect x="-300" y="714" width="2200" height="8" fill="${INK}"/>
   <g transform="translate(940,350)"><rect x="-6" y="-8" width="112" height="10" rx="4" fill="${INK}"/><rect width="100" height="230" fill="#f6f2e8" stroke="${INK}" stroke-width="2"/><text x="50" y="140" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="80" text-anchor="middle" fill="${INK}">技</text><circle cx="78" cy="200" r="9" fill="${RED}"/><rect x="-6" y="228" width="112" height="10" rx="4" fill="${INK}"/></g>
   ${[0, 1, 2].map(i => `<g transform="translate(${1000 + i * 170},90)"><line x1="0" y1="-20" x2="0" y2="20" stroke="${INK}" stroke-width="2"/><ellipse cx="0" cy="52" rx="24" ry="34" fill="#f6efe0" stroke="${INK}" stroke-width="3"/><path d="M-24,52 h48" stroke="${INK}" stroke-opacity=".4"/></g>`).join('')}
   <g transform="translate(470,560)"><rect x="0" y="0" width="380" height="14" fill="${INK}"/><rect x="14" y="14" width="12" height="150" fill="${INK}"/><rect x="354" y="14" width="12" height="150" fill="${INK}"/>
    <g transform="translate(140,0)"><path d="M-50,0 L50,0 L56,5 L-56,5Z" fill="#333"/><path d="M-46,0 L-40,-64 L44,-64 L48,0Z" fill="#222"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${-30 + (i % 2) * 6}" y="${-52 + i * 10}" width="${24 + (i * 17) % 40}" height="3" fill="${i === 2 ? RED : '#ccc'}"/>`).join('')}</g>
    <g transform="translate(290,0)"><rect x="-4" y="-40" width="8" height="40" fill="${INK}"/><rect x="-26" y="-92" width="52" height="56" fill="#f6efe0" stroke="${INK}" stroke-width="3"/></g></g>
   ${RIGA('R5b', 400, 724, 1.6)}
  </g>`;
  return `<rect x="-300" y="-300" width="2200" height="1500" fill="url(#skyD)"/>
  <circle cx="1300" cy="180" r="60" fill="${PAPER}" opacity=".9"/>
  ${mountain({ seed: 501, x0: -300, x1: 1900, base: 520, amp: 150, freq: .004, fill: '#1c1c1c' })}
  <g id="fort5">${wall}${circuit}${racks}
   <rect x="520" y="300" width="560" height="560" fill="#050505"/><rect x="580" y="340" width="440" height="500" fill="${PAPER}"/><rect x="580" y="340" width="440" height="500" fill="url(#lightW)"/>
   <g id="doorL"><rect x="580" y="340" width="220" height="500" fill="#0e0e0e" stroke="#000" stroke-width="4"/>${studs}<path d="M600,590 h180" stroke="${RED}" stroke-width="2" opacity=".7"/></g>
   <g id="doorR"><rect x="800" y="340" width="220" height="500" fill="#0e0e0e" stroke="#000" stroke-width="4"/>${studsR}<path d="M820,590 h180" stroke="${RED}" stroke-width="2" opacity=".7"/></g>
   <rect x="520" y="300" width="60" height="560" fill="${INK}"/><rect x="1020" y="300" width="60" height="560" fill="${INK}"/><rect x="480" y="270" width="640" height="36" fill="${INK}"/>
   ${templeRoof(800, 270, 720, 170, INK)}${templeRoof(800, 120, 360, 90, INK)}<rect x="660" y="120" width="280" height="80" fill="${INK}"/>
   <path d="M700,160 h200" stroke="${RED}" stroke-width="2" stroke-dasharray="6 6"/>
   <rect x="740" y="190" width="120" height="56" fill="#0e0e0e" stroke="${PAPER}" stroke-opacity=".5" stroke-width="2"/><text x="800" y="230" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="32" text-anchor="middle" fill="${PAPER}">道場</text>
   <path d="M420,250 C380,400 470,500 420,860 M1180,250 C1220,420 1140,520 1190,860" stroke="#2a2a2a" stroke-width="6" fill="none"/>
   <rect x="-300" y="858" width="2200" height="400" fill="#0a0a0a"/>
   ${RIGA('R5', 260, 870, 1.4)}</g>
  ${interior}`;
};

/* ---------- CH6 · BATTLES OF CREATION (six worlds side by side, 9600 units) ---------- */
SCN.c6 = () => {
  const r = mb(606); const S = i => i * 1600;
  const bp = (x, items) => `<g class="bp" opacity="0">${items.map(([bx, by, t]) => `<rect x="${x + bx}" y="${by}" width="150" height="44" fill="none" stroke="${PAPER}" stroke-opacity=".7" stroke-dasharray="4 4"/><text x="${x + bx + 10}" y="${by + 28}" font-family="Anton,Impact,sans-serif" font-size="15" letter-spacing="2" fill="${PAPER}" opacity=".8">${t}</text>`).join('')}</g>`;
  const label = (x, y, t, c = PAPER) => `<text x="${x}" y="${y}" font-family="Anton,Impact,sans-serif" font-size="18" letter-spacing="3" fill="${c}" text-anchor="middle">${t}</text>`;
  // 1 fortress of cloud
  const towers = [['ECS', 160, 300], ['EVENTBRIDGE', 330, 250], ['BEDROCK', 500, 330], ['DYNAMODB · S3', 680, 280], ['COGNITO', 840, 340]];
  let w1 = `<rect x="${S(0) - 300}" y="-300" width="1900" height="1500" fill="url(#skyD)"/>${mountain({ seed: 610, x0: S(0) - 300, x1: S(1), base: 620, amp: 120, freq: .005, fill: '#1a1a1a' })}`;
  w1 += `<path d="M${S(0) - 300},900 L${S(0) - 300},640 L${S(0) + 120},600 L${S(0) + 960},600 L${S(0) + 1100},680 L${S(0) + 1600},700 L${S(0) + 1600},900Z" fill="#0c0c0c"/>`;
  towers.forEach(([t, x, h], i) => { w1 += `<g><rect x="${x - 40}" y="${600 - h}" width="80" height="${h}" fill="#141414" stroke="${PAPER}" stroke-opacity=".3"/>${templeRoof(x, 600 - h, 90, 40, '#141414')}${Array.from({ length: Math.floor(h / 40) }, (_, k) => `<rect class="win6" x="${x - 12}" y="${620 - h + k * 40}" width="24" height="12" fill="${k % 3 ? '#2a2a2a' : RED}"/>`).join('')}${label(x, 600 - h - 54, t)}</g>`; });
  w1 += `<path class="sig6" d="M160,420 C250,360 420,380 500,330 S760,300 840,330" stroke="${RED}" stroke-width="3" fill="none" stroke-dasharray="6 8"/><path d="M${S(0) + 960},560 Q1120,480 1260,520" stroke="${PAPER}" stroke-width="3" fill="none" stroke-dasharray="10 6"/>${label(1260, 500, 'TWILIO · CALLERS')}${label(240, 690, 'ICrmAdapter → HUBSPOT · ZOHO', RED)}`;
  w1 += bp(0, [[90, 180, 'NEXT.JS'], [290, 250, 'AGENTS'], [480, 180, 'LLM']]) + RIGA('R6a', 470, 602, 1.3);
  // 2 library
  let w2 = `<rect x="${S(1)}" y="-300" width="1600" height="1500" fill="#0e0e0e"/>`;
  for (const [x0, t] of [[S(1) + 60, 'BM25 · LEXICAL'], [S(1) + 520, 'DENSE · SEMANTIC']]) { let sh = ''; for (let row = 0; row < 5; row++) { let x = x0; while (x < x0 + 340) { const bw = 10 + r() * 14, bh = 50 + r() * 30; sh += `<rect x="${f1(x)}" y="${f1(220 + row * 100 - bh)}" width="${f1(bw)}" height="${f1(bh)}" fill="${r() < .1 ? CRIM : '#262626'}"/>`; x += bw + 2; } sh += `<rect x="${x0}" y="${220 + row * 100}" width="350" height="7" fill="#3a3a3a"/>`; } w2 += sh + label(x0 + 175, 140, t); }
  w2 += `<g transform="translate(${S(1) + 1100},640)"><rect x="-90" y="-20" width="180" height="20" fill="#2a2a2a"/><rect x="-60" y="-120" width="120" height="100" fill="#1a1a1a" stroke="${RED}"/>${label(0, -64, 'RRF', RED)}${label(0, 40, 'FUSION ALTAR')}</g><g transform="translate(${S(1) + 1100},300)"><rect x="-40" y="-60" width="80" height="120" fill="${PAPER}"/><path d="M-30,-40 h60 M-30,-25 h50 M-30,-10 h60 M-30,5 h40" stroke="${INK}"/>${label(0, -80, 'RERANK → ANSWER', PAPER)}</g>`;
  for (let i = 0; i < 16; i++) { const px = f1(S(1) + 300 + r() * 600), py = f1(300 + r() * 300); w2 += `<rect class="page6" x="${px}" y="${py}" width="18" height="12" fill="${PAPER}" opacity=".7" transform="rotate(${f1(r() * 40 - 20)} ${px} ${py})"/>`; }
  w2 += `<path class="stream6" d="M${S(1) + 230},560 C${S(1) + 600},620 ${S(1) + 900},620 ${S(1) + 1040},600 M${S(1) + 700},560 C${S(1) + 850},600 ${S(1) + 950},600 ${S(1) + 1040},590" stroke="${RED}" stroke-width="3" fill="none" stroke-dasharray="8 8"/><rect x="${S(1)}" y="780" width="1600" height="400" fill="#060606"/>` + bp(S(1), [[120, 600, 'QUERY'], [560, 640, 'EMBED'], [980, 700, 'FUSE']]) + RIGA('R6b', S(1) + 860, 782, 1.5);
  // 3 duel
  let w3 = `<rect x="${S(2)}" y="-300" width="1600" height="1500" fill="#e9e3d6"/>${speedLines(S(2) + 700, 520, 140, 200, 1100, INK, 63, .18)}<rect x="${S(2)}" y="800" width="1600" height="400" fill="#cbbfa8"/><path d="M${S(2)},800 H${S(3)}" stroke="${INK}" stroke-width="4"/>`;
  ['RELEVANCE', 'CLARITY', 'CONFIDENCE', 'DEPTH'].forEach((t, i) => { const x = S(2) + 160 + i * 300; w3 += `<g class="flag6"><rect x="${x}" y="130" width="6" height="280" fill="${INK}"/><path d="M${x + 6},140 L${x + 120},150 L${x + 112},360 L${x + 6},350Z" fill="${i % 2 ? INK : RED}"/><text x="${x + 60}" y="200" font-family="Anton,Impact,sans-serif" font-size="16" fill="${PAPER}" text-anchor="middle" transform="rotate(90 ${x + 60} 200)" letter-spacing="3">${t}</text></g>`; });
  w3 += bp(S(2), [[100, 460, 'JOB DESCRIPTION'], [520, 460, 'GEMINI · Q GEN'], [940, 460, 'SCORE · JSON']]) + RIGA('R6c', S(2) + 480, 800, 1.7) + RIGA('R6c2', S(2) + 900, 800, 1.7, true);
  // 4 river
  let w4 = `<rect x="${S(3)}" y="-300" width="1600" height="1500" fill="url(#skyP)"/>${mountain({ seed: 640, x0: S(3), x1: S(4), base: 460, amp: 120, freq: .005, fill: '#bdb7ab' })}<rect x="${S(3)}" y="560" width="1600" height="200" fill="#cfc9bc"/>`;
  for (let i = 0; i < 30; i++) w4 += `<path class="flow6" d="M${f1(S(3) + r() * 1500)},${f1(575 + r() * 170)} q30,-6 60,0 t60,0" stroke="${INK}" stroke-width="${f1(1 + r() * 2)}" fill="none" opacity=".5" stroke-dasharray="40 30"/>`;
  ['COMMIT', 'BUILD · DOCKER', 'TEST', 'DEPLOY'].forEach((t, i) => { const x = S(3) + 200 + i * 340; w4 += `<g><rect x="${x}" y="520" width="26" height="250" fill="${INK}"/><rect x="${x + 90}" y="520" width="26" height="250" fill="${INK}"/><rect class="gate6" x="${x + 26}" y="540" width="64" height="200" fill="#2a2a2a" stroke="${INK}"/><rect x="${x - 10}" y="506" width="136" height="16" fill="${INK}"/>${label(x + 58, 490, t, INK)}</g>`; });
  w4 += `<g transform="translate(${S(3) + 1460},520)"><rect x="-30" y="-180" width="60" height="180" fill="${INK}"/>${templeRoof(0, -180, 70, 40, INK)}<circle cx="0" cy="-130" r="16" fill="${RED}"/>${label(0, -240, 'CRON', INK)}</g><rect x="${S(3)}" y="760" width="1600" height="400" fill="${INK}"/>` + bp(S(3), [[160, 380, 'GITHUB ACTIONS'], [600, 380, 'COMPOSE'], [1040, 380, 'FLASK APP']]) + RIGA('R6d', S(3) + 300, 762, 1.5);
  // 5 bridges
  let w5 = `<rect x="${S(4)}" y="-300" width="1600" height="1500" fill="url(#skyP)"/>`;
  const isl5 = [[180, 600, 'S3'], [560, 520, 'DYNAMODB'], [940, 600, 'LOCALSTACK'], [1260, 420, 'TERRAFORM'], [1480, 560, 'KUBERNETES']];
  isl5.forEach(([x, y, t], i) => { const fog = i > 2; w5 += `<g opacity="${fog ? .45 : 1}"><path d="M${S(4) + x - 120},${y} L${S(4) + x + 120},${y} L${S(4) + x + 60},${y + 90} L${S(4) + x - 20},${y + 160} L${S(4) + x - 80},${y + 80}Z" fill="${INK}"/>${label(S(4) + x, y - 20, t, fog ? '#666' : INK)}</g>`; });
  w5 += `<path d="M${S(4) + 300},600 Q${S(4) + 430},560 ${S(4) + 440},520 M${S(4) + 680},520 Q${S(4) + 800},560 ${S(4) + 820},600" stroke="${INK}" stroke-width="10" fill="none"/><path d="M${S(4) + 1060},600 Q${S(4) + 1160},480 ${S(4) + 1160},430 M${S(4) + 1360},430 Q${S(4) + 1420},500 ${S(4) + 1380},560" stroke="#777" stroke-width="8" fill="none" stroke-dasharray="14 12"/>${fogBand(S(4), 520, 1600, 400, '', 1, 'fogP')}` + bp(S(4), [[120, 300, 'S3 LIFECYCLE'], [520, 260, 'GSI · TTL'], [900, 300, 'API']]) + RIGA('R6e', S(4) + 580, 520, 1.3);
  // 6 archive
  let w6 = `<rect x="${S(5)}" y="-300" width="1600" height="1500" fill="#e7e1d4"/>`;
  for (let c = 0; c < 4; c++) { const x0 = S(5) + 60 + c * 250; w6 += `<rect x="${x0}" y="140" width="220" height="560" fill="#d0c8b8" stroke="${INK}" stroke-width="4"/>`; for (let row = 0; row < 6; row++) for (let k = 0; k < 6; k++) w6 += `<circle cx="${x0 + 22 + k * 35}" cy="${180 + row * 90}" r="14" fill="#f6f2e8" stroke="${INK}" stroke-width="2"/>`; }
  w6 += `<rect x="${S(5)}" y="760" width="1600" height="400" fill="#d9d1c0"/><rect x="${S(5)}" y="752" width="1600" height="8" fill="${INK}"/><g transform="translate(${S(5) + 760},740)"><path d="M-120,0 L120,0 L130,14 L-130,14Z" fill="#fbf8f1" stroke="${INK}" stroke-width="2"/><text x="0" y="-14" font-family="Shippori Mincho B1,serif" font-weight="800" font-size="22" text-anchor="middle" fill="${RED}">MEDASSIST · 2024</text></g>` + RIGA('R6f', S(5) + 680, 760, 1.6);
  return `<g id="w6">${[w1, w2, w3, w4, w5, w6].map((w, i) => `<g class="w6s" id="w6s${i}">${w}</g>`).join('')}</g>`;
};

/* ---------- CH7 · GRATITUDE ---------- */
SCN.c7 = () => {
  let steps = ''; for (let i = 0; i < 12; i++) { const y = 900 - i * 26, w = 360 - i * 16; steps += `<rect x="${800 - w / 2}" y="${y - 26}" width="${w}" height="26" fill="${i % 2 ? '#2a2a2a' : '#1f1f1f'}"/><rect x="${800 - w / 2}" y="${y - 26}" width="${w}" height="3" fill="${PAPER}" opacity=".35"/>`; }
  return `<rect x="-300" y="-300" width="2200" height="1500" fill="url(#skyP)"/>
  <g id="sun7"><circle cx="800" cy="420" r="230" fill="url(#sunR)"/><circle cx="800" cy="420" r="230" fill="url(#halftone)" opacity=".1"/></g>
  <g>${mountain({ seed: 701, x0: -300, x1: 1900, base: 520, amp: 200, freq: .004, fill: '#b8b2a5', peaks: [{ x: 300, h: 120, w: 160 }, { x: 1350, h: 150, w: 200 }] })}${fogBand(-300, 420, 2200, 200, '', 1, 'fogP')}</g>
  <g>${mountain({ seed: 702, x0: -300, x1: 1900, base: 600, amp: 140, freq: .006, fill: '#7e796f' })}${fogBand(-300, 540, 2200, 160, '', .9, 'fogP')}</g>
  <g>${mountain({ seed: 703, x0: -300, x1: 1900, base: 700, amp: 80, freq: .008, fill: '#2d2c29', peaks: [{ x: 800, h: 150, w: 260 }] })}
   <g class="sway7" data-o="330 740">${pine(330, 740, 1, 704, INK)}</g><g class="sway7" data-o="1260 700">${pine(1260, 700, 1.15, 705, INK)}</g><g class="sway7" data-o="1420 730">${pine(1420, 730, .8, 706, INK)}</g></g>
  <g id="shrine7">${templeRoof(800, 448, 200, 80, INK)}<rect x="720" y="448" width="160" height="110" fill="${INK}"/><rect x="760" y="470" width="80" height="88" fill="#3a3a3a"/>${torii(800, 588, .8, INK, true)}<rect x="560" y="588" width="480" height="12" fill="${INK}"/>${steps}</g>
  <g id="sword7" opacity="0">${katanaLying(0, 0, 100, 0)}</g>
  ${RIGA('R7', 640, 900, .95)}
  <rect x="-300" y="900" width="2200" height="400" fill="${INK}"/>`;
};

/* ---------- CH8 · THE NEXT JOURNEY ---------- */
SCN.c8 = () => {
  const cliff = jag([[-300, 1000], [-300, 470], [40, 456], [260, 470], [460, 470], [520, 476], [530, 540], [524, 600], [560, 680], [566, 760], [548, 860], [600, 1000]], 9, 88);
  return `<rect x="-300" y="-300" width="2200" height="1500" fill="url(#skyP)"/>
  <circle id="sun8" cx="1180" cy="380" r="150" fill="url(#sunR)" opacity=".95"/>
  ${mountain({ seed: 801, x0: -300, x1: 1900, base: 560, amp: 160, freq: .004, fill: '#cbc5b9' })}${fogBand(-300, 470, 2200, 200, '', 1, 'fogP')}
  ${mountain({ seed: 802, x0: -300, x1: 1900, base: 640, amp: 110, freq: .006, fill: '#a6a094' })}${fogBand(-300, 570, 2200, 180, '', .9, 'fogP')}
  ${mountain({ seed: 803, x0: -300, x1: 1900, base: 740, amp: 90, freq: .009, fill: '#76716a' })}${fogBand(-300, 680, 2200, 220, '', .85, 'fogP')}
  ${pine(1080, 900, .8, 804, '#76716a')}${pine(1420, 930, 1, 805, '#76716a')}
  ${brushStroke('b8', [[700, 160], [960, 120], [1240, 140], [1560, 110], [1900, 120]], 26, RED, 81, { bristles: 5 })}
  <g id="side8"><g id="cliff8"><path d="${cliff}" fill="${INK}"/>${pine(120, 470, 1.25, 806, INK)}</g>${RIGA('R8', 420, 472, 1.05)}</g>
  <g id="back8" opacity="0"><path d="${jag([[-300, 1000], [-300, 860], [200, 826], [600, 832], [900, 840], [1200, 850], [1500, 832], [1900, 850], [1900, 1000]], 8, 89)}" fill="${INK}"/>${RIGA('R8b', 760, 900, 2.5)}</g>`;
};

export { jag, SCN, RIGA };
