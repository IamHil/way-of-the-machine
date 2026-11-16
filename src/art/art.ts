// @ts-nocheck — generative SVG art; kept untyped on purpose (pure string builders, no runtime risk).
/* ============================================================
   THE WAY OF THE MACHINE — original procedural ink artwork
   Every illustration on the page is generated here as SVG.
   ============================================================ */
const INK = '#080808', CHAR = '#141414', PAPER = '#F3F0E8', RED = '#B5121B', CRIM = '#760A10', ASH = '#888888';

function mb(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function noise1(seed) { const r = mb(seed), v = []; for (let i = 0; i < 1024; i++) v.push(r()); const m = i => ((i % 1024) + 1024) % 1024; return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[m(i)] * (1 - u) + v[m(i + 1)] * u; }; }
function fbm(n, x, o = 6) { let s = 0, a = .5, f = 1, t = 0; for (let i = 0; i < o; i++) { s += a * n(x * f + i * 31.7); t += a; a *= .5; f *= 2.07; } return s / t; }
const f1 = v => Math.round(v * 10) / 10;

/* ---------- landscape ---------- */
function mountain({ seed = 1, x0 = 0, x1 = 1600, base = 600, amp = 300, freq = .004, bottom = 900, step = 6, peaks = [], sharp = 1.5, fill = INK, extra = '' }) {
  const n = noise1(seed); let d = `M${x0},${bottom}`;
  for (let x = x0; x <= x1 + step; x += step) {
    let h = Math.pow(fbm(n, x * freq), sharp) * amp * 1.6;
    for (const p of peaks) h += p.h * Math.exp(-Math.pow((x - p.x) / p.w, 2));
    d += `L${f1(Math.min(x, x1))},${f1(base - h)}`;
  }
  return `<path d="${d}L${x1},${bottom}Z" fill="${fill}" ${extra}/>`;
}
function fogBand(x, y, w, h, color, op = 1, id = 'fogUp') { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})" style="color:${color}" opacity="${op}"/>`; }

function pine(x, y, s = 1, seed = 3, fill = INK) {
  const r = mb(seed); let g = `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}">`;
  const lean = (r() - .5) * 46;
  g += `<path d="M-7,0 C-4,-60 ${f1(lean - 3)},-130 ${f1(lean)},-210 L${f1(lean + 3)},-210 C${f1(lean + 5)},-130 6,-60 8,0Z"/>`;
  const tiers = 4 + Math.floor(r() * 3);
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1), ty = -55 - t * 160, tx = lean * (-ty / 210);
    const side = (i % 2 ? 1 : -1) * (10 + r() * 30), cx = tx + side, w = (1 - t * .6) * (58 + r() * 34);
    g += `<path d="M${f1(tx)},${f1(ty + 10)} Q${f1(tx + side * .5)},${f1(ty + 2)} ${f1(cx)},${f1(ty + 2)}" stroke="${fill}" stroke-width="3" fill="none"/>`;
    let p = `M${f1(cx - w)},${f1(ty + 4)}`; const k = 14;
    for (let j = 0; j <= k; j++) {
      const xx = cx - w + 2 * w * j / k, yy = ty - Math.sin(Math.PI * j / k) * (16 + r() * 9) - r() * 5;
      p += `L${f1(xx)},${f1(yy)}`; if (j < k) p += `L${f1(xx + w / k)},${f1(yy + 3 + r() * 6)}`;
    }
    p += `Q${f1(cx)},${f1(ty + 12)} ${f1(cx - w)},${f1(ty + 4)}Z`; g += `<path d="${p}"/>`;
  }
  return g + '</g>';
}
function bamboo(x, top, bot, w, fill, seed) {
  const r = mb(seed); let g = `<g fill="${fill}"><rect x="${f1(x - w / 2)}" y="${top}" width="${w}" height="${bot - top}"/>`;
  for (let y = bot - 60 - r() * 40; y > top; y -= 70 + r() * 60) {
    g += `<rect x="${f1(x - w / 2 - 1.5)}" y="${f1(y)}" width="${w + 3}" height="${Math.max(2, f1(w * .16))}"/><rect x="${f1(x - w / 2)}" y="${f1(y + 3)}" width="${w}" height="1.2" fill="${PAPER}" opacity=".3"/>`;
    if (r() < .33) {
      const dir = r() < .5 ? -1 : 1;
      for (let k = 0; k < 3; k++) {
        const L = 40 + r() * 55, ex = x + dir * L, ey = y + 8 + k * 12 + r() * 10;
        g += `<path d="M${f1(x)},${f1(y)} Q${f1((x + ex) / 2)},${f1(y - 10 + k * 4)} ${f1(ex)},${f1(ey)} Q${f1((x + ex) / 2)},${f1(y + 6 + k * 5)} ${f1(x)},${f1(y)}Z"/>`;
      }
    }
  }
  return g + '</g>';
}
function rock(x, y, w, h, seed, fill = INK, hatch = true) {
  const r = mb(seed); let d = `M${x - w / 2},${y}`; const k = 9;
  for (let i = 0; i <= k; i++) { const a = Math.PI * i / k; d += `L${f1(x - Math.cos(a) * w / 2 * (0.85 + r() * .2))},${f1(y - Math.sin(a) * h * (0.75 + r() * .35))}`; }
  return `<path d="${d}Z" fill="${fill}"/>` + (hatch ? `<path d="${d}Z" fill="url(#hatchW)" opacity=".25"/>` : '');
}

/* ---------- brush strokes ---------- */
function smoothPts(ctrl, steps = 18) {
  const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(ctrl[ctrl.length - 1]); return out;
}
function brushPoly(pts, width, seed, taper = true) {
  const n = noise1(seed); const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const t = i / (pts.length - 1);
    const env = taper ? Math.pow(Math.sin(Math.PI * (t * .94 + .03)), .45) * (t < .15 ? 1.15 : 1) : 1;
    const w = width * env * (.66 + .5 * n(i * .25) + .22 * n(i * 1.7 + 50));
    L.push([p[0] - dy * w / 2, p[1] + dx * w / 2]); R.push([p[0] + dy * w / 2, p[1] - dx * w / 2]);
  }
  return 'M' + L.map(p => f1(p[0]) + ',' + f1(p[1])).join('L') + 'L' + R.reverse().map(p => f1(p[0]) + ',' + f1(p[1])).join('L') + 'Z';
}
/* A brush stroke that can be "painted on" by animating #id-mp stroke-dashoffset 1 -> 0 */
function brushStroke(id, ctrl, width, color, seed, o = {}) {
  const pts = smoothPts(ctrl, o.steps || 18), d = brushPoly(pts, width, seed, o.taper !== false);
  const c = 'M' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join('L');
  const r = mb(seed + 7); let bristle = '';
  for (let i = 0; i < (o.bristles ?? 5); i++) {
    const off = (r() - .5) * width * .7; const bp = pts.map((p, j) => { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(pts.length - 1, j + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; return [p[0] - dy / l * off, p[1] + dx / l * off]; });
    bristle += `<path d="M${bp.map(p => f1(p[0]) + ',' + f1(p[1])).join('L')}" stroke="${o.bristleColor || PAPER}" stroke-width="${f1(.6 + r() * 1.6)}" fill="none" opacity="${f1(.25 + r() * .4)}" stroke-dasharray="${Math.round(20 + r() * 120)} ${Math.round(6 + r() * 40)}"/>`;
  }
  return `<mask id="${id}-m"><path id="${id}-mp" d="${c}" stroke="#fff" stroke-width="${width * 1.8}" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${o.shown ? 0 : 1}"/></mask>
  <g id="${id}" mask="url(#${id}-m)" ${o.extra || ''}><path d="${d}" fill="${color}"/>${bristle}</g>`;
}
function speedLines(cx, cy, n, rIn, rOut, color, seed, op = 1, cls = '') {
  const r = mb(seed); let d = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, w = .003 + r() * .011, ri = rIn * (0.75 + r() * .6);
    d += `M${f1(cx + Math.cos(a - w) * rOut)},${f1(cy + Math.sin(a - w) * rOut)}L${f1(cx + Math.cos(a) * ri)},${f1(cy + Math.sin(a) * ri)}L${f1(cx + Math.cos(a + w) * rOut)},${f1(cy + Math.sin(a + w) * rOut)}Z`;
  }
  return `<path class="${cls}" d="${d}" fill="${color}" opacity="${op}"/>`;
}
function hLines(x, y, w, h, n, color, seed, op = 1, cls = '') {
  const r = mb(seed); let d = '';
  for (let i = 0; i < n; i++) { const yy = y + r() * h, xx = x + r() * w * .5, ww = w * (.3 + r() * .6), t = .6 + r() * 2.2; d += `M${f1(xx)},${f1(yy)}L${f1(xx + ww)},${f1(yy - t / 2)}L${f1(xx + ww)},${f1(yy + t / 2)}Z`; }
  return `<path class="${cls}" d="${d}" fill="${color}" opacity="${op}"/>`;
}
function gear(cx, cy, r, teeth, fill = INK, hole = PAPER, cls = '') {
  let d = ''; const ri = r * .82;
  for (let i = 0; i < teeth; i++) {
    const a0 = i / teeth * Math.PI * 2, a1 = a0 + Math.PI / teeth * .45, a2 = a0 + Math.PI / teeth, a3 = a0 + Math.PI / teeth * 1.55;
    d += `${i ? 'L' : 'M'}${f1(cx + Math.cos(a0) * ri)},${f1(cy + Math.sin(a0) * ri)}L${f1(cx + Math.cos(a1) * r)},${f1(cy + Math.sin(a1) * r)}L${f1(cx + Math.cos(a2) * r)},${f1(cy + Math.sin(a2) * r)}L${f1(cx + Math.cos(a3) * ri)},${f1(cy + Math.sin(a3) * ri)}`;
  }
  return `<g class="${cls}" data-cx="${cx}" data-cy="${cy}"><path d="${d}Z" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * .3)}" fill="${hole}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * .6)}" fill="none" stroke="${hole}" stroke-opacity=".3" stroke-width="2"/></g>`;
}
function torii(x, y, s = 1, fill = INK, red = false) {
  const c = red ? RED : fill;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-130,-232 Q0,-250 130,-232 L136,-246 Q0,-268 -136,-246Z" fill="${fill}"/><rect x="-112" y="-212" width="224" height="12" fill="${c}"/><rect x="-96" y="-236" width="16" height="236" fill="${c}"/><rect x="80" y="-236" width="16" height="236" fill="${c}"/><rect x="-8" y="-236" width="16" height="30" fill="${c}"/></g>`;
}
function templeRoof(x, y, w, h, fill = INK) {
  return `<path d="M${x - w / 2 - 40},${y} Q${x - w / 4},${y - h * .35} ${x},${y - h} Q${x + w / 4},${y - h * .35} ${x + w / 2 + 40},${y} Q${x + w / 2},${y - 12} ${x},${y - 14} Q${x - w / 2},${y - 12} ${x - w / 2 - 40},${y}Z" fill="${fill}"/>`;
}

/* A drawn katana lying down / held, length L along +x */
function katanaLying(x, y, L = 170, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M0,0 C${L * .4},-3 ${L * .8},-5 ${L},-10" stroke="#000" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0,-2 C${L * .4},-5 ${L * .8},-7 ${L},-12" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/><ellipse cx="-2" cy="0" rx="3" ry="8" fill="#111"/><path d="M-4,0 L-40,2" stroke="#111" stroke-width="5.5" stroke-linecap="round"/><path d="M-8,0 L-38,2" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 3"/><path d="M-16,4 C-20,14 -10,20 -4,16" stroke="${RED}" stroke-width="1.6" fill="none"/></g>`;
}

/* ---------- enemies (original designs) ---------- */
function enemyLanguageGiant() {
  const glyphs = '言語文字意味あいうえお詞話語問答ABΣ∂λ{ }<s>token'.split('');
  const r = mb(41); let ring = '';
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI * 2, rad = 250 + r() * 230, s = 14 + r() * 46, g = glyphs[Math.floor(r() * glyphs.length)];
    ring += `<text x="${f1(Math.cos(a) * rad)}" y="${f1(Math.sin(a) * rad * .62 - 40)}" font-size="${f1(s)}" fill="${r() < .18 ? RED : PAPER}" opacity="${f1(.25 + r() * .6)}" font-family="Shippori Mincho B1,serif" font-weight="800" text-anchor="middle">${g === '<' ? '&lt;' : g === '>' ? '&gt;' : g}</text>`;
  }
  return `<g class="enemy" id="en1" data-face="0,-170">
  <g class="glyph-ring">${ring}</g>
  <path d="M-330,420 C-360,200 -300,40 -200,-40 C-170,-150 -100,-250 0,-262 C100,-250 170,-150 200,-40 C300,40 360,200 330,420Z" fill="#050505"/>
  <path d="M-330,420 C-360,200 -300,40 -200,-40 C-170,-150 -100,-250 0,-262 C100,-250 170,-150 200,-40 C300,40 360,200 330,420Z" fill="url(#hatchW)" opacity=".12"/>
  <path d="M-200,-40 C-260,60 -300,180 -280,300 C-250,240 -230,160 -170,120Z M200,-40 C260,60 300,180 280,300 C250,240 230,160 170,120Z" fill="#141414"/>
  <path d="M-120,-160 C-60,-210 60,-210 120,-160 C90,-120 -90,-120 -120,-160Z" fill="#111"/>
  <ellipse cx="-52" cy="-160" rx="22" ry="7" fill="${RED}"/><ellipse cx="52" cy="-160" rx="22" ry="7" fill="${RED}"/>
  <path d="M-80,-80 L-60,-60 L-40,-82 L-20,-58 L0,-84 L20,-58 L40,-82 L60,-60 L80,-80 L70,-50 L-70,-50Z" fill="${PAPER}" opacity=".85"/>
  <g opacity=".55" font-family="Shippori Mincho B1,serif" font-size="20" fill="${PAPER}">${Array.from({ length: 9 }, (_, i) => `<text x="${-150 + i * 38}" y="${40 + (i % 3) * 60}" opacity="${.3 + (i % 4) * .15}">${'自然言語処理'[i % 6]}</text>`).join('')}</g>
  </g>`;
}
function enemyMemoryKeeper() {
  const r = mb(52); let books = '';
  let y = -120;
  for (let i = 0; i < 16; i++) { const w = 90 + r() * 120, h = 16 + r() * 18, x = -20 + (r() - .5) * 60; books += `<rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" fill="${i % 3 ? '#1a1a1a' : '#0c0c0c'}" stroke="${PAPER}" stroke-opacity=".35" stroke-width="1.2" transform="rotate(${f1((r() - .5) * 10)} ${f1(x)} ${f1(y)})"/><path d="M${f1(x - w / 2 + 8)},${f1(y - h / 2)}h${f1(w - 16)}" stroke="${PAPER}" stroke-opacity=".2"/>`; y -= h + 2; }
  let scrolls = '';
  for (let i = 0; i < 6; i++) { const x = -230 + i * 92, len = 140 + r() * 160; scrolls += `<g><rect x="${x}" y="${-40}" width="34" height="${f1(len)}" fill="${PAPER}" opacity=".85"/><path d="${Array.from({ length: Math.floor(len / 14) }, (_, k) => `M${x + 6},${-26 + k * 14}h${f1(10 + r() * 16)}`).join('')}" stroke="${INK}" stroke-width="2"/><rect x="${x - 4}" y="-46" width="42" height="8" rx="3" fill="#000"/><rect x="${x - 4}" y="${f1(-40 + len)}" width="42" height="8" rx="3" fill="#000"/></g>`; }
  let frags = '';
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * 900, yy = (r() - .5) * 700 - 80; frags += `<rect class="frag" x="${f1(x)}" y="${f1(yy)}" width="${f1(14 + r() * 26)}" height="${f1(10 + r() * 18)}" fill="${r() < .2 ? RED : PAPER}" opacity="${f1(.2 + r() * .5)}" transform="rotate(${f1((r() - .5) * 60)} ${f1(x)} ${f1(yy)})"/>`; }
  return `<g class="enemy" id="en2" data-face="0,-150">${frags}
  <g>${books}</g>
  <path d="M-260,430 L-120,-60 C-90,-140 90,-140 120,-60 L260,430Z" fill="#060606"/>
  <path d="M-260,430 L-120,-60 C-90,-140 90,-140 120,-60 L260,430Z" fill="url(#halftoneW)" opacity=".18"/>
  <path d="M-80,-80 C-80,-210 80,-210 80,-80 C40,-110 -40,-110 -80,-80Z" fill="#000"/>
  <ellipse cx="0" cy="-130" rx="14" ry="20" fill="${RED}"/><ellipse cx="0" cy="-130" rx="4" ry="12" fill="#000"/>
  ${scrolls}
  <g transform="translate(250,40)"><path d="M0,-80 L0,-20" stroke="#000" stroke-width="4"/><rect x="-26" y="-20" width="52" height="74" rx="10" fill="${RED}" opacity=".9"/><path d="M-26,0h52M-26,20h52M-26,40h52" stroke="#000" stroke-opacity=".5"/><text x="0" y="28" font-size="26" text-anchor="middle" fill="#000" font-family="Shippori Mincho B1,serif" font-weight="800">記</text></g>
  </g>`;
}
function enemyLabyrinth() {
  const r = mb(63); let lines = '', nodes = '', red = '';
  function branch(x, y, a, len, depth, onPath) {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    const seg = `M${f1(x)},${f1(y)} L${f1(x2)},${f1(y2)}`;
    if (onPath) red += seg; else lines += seg;
    nodes += `<rect x="${f1(x2 - 5)}" y="${f1(y2 - 5)}" width="10" height="10" fill="${onPath ? RED : PAPER}" transform="rotate(45 ${f1(x2)} ${f1(y2)})" opacity="${onPath ? 1 : .7}"/>`;
    if (depth > 0) { const k = 2 + (r() < .3 ? 1 : 0); const pick = Math.floor(r() * k); for (let i = 0; i < k; i++) branch(x2, y2, a + (i - (k - 1) / 2) * (0.55 + r() * .25), len * (.72 + r() * .12), depth - 1, onPath && i === pick); }
  }
  branch(0, -40, Math.PI / 2, 120, 5, true);
  branch(0, -40, Math.PI / 2 + .9, 110, 4, false); branch(0, -40, Math.PI / 2 - .9, 110, 4, false);
  let gates = '';
  for (let i = 0; i < 7; i++) { const x = (r() - .5) * 760, y = 80 + r() * 300; gates += torii(f1(x), f1(y), .16 + r() * .1, '#2a2a2a'); }
  return `<g class="enemy" id="en3" data-face="0,-170">
  <path d="M-420,-320 L420,-320 M-420,-320 L-420,420 M420,-320 L420,420" stroke="${PAPER}" stroke-opacity=".06" stroke-width="40"/>
  ${gates}
  <path d="${lines}" stroke="${PAPER}" stroke-opacity=".55" stroke-width="2.4" fill="none"/>
  <path class="lab-red" d="${red}" stroke="${RED}" stroke-width="5" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
  ${nodes}
  <path d="M-150,-40 C-140,-180 -80,-250 0,-256 C80,-250 140,-180 150,-40 C80,-10 -80,-10 -150,-40Z" fill="#050505"/>
  <path d="M-120,-230 C-170,-300 -150,-330 -110,-350 C-130,-310 -110,-270 -80,-246Z M120,-230 C170,-300 150,-330 110,-350 C130,-310 110,-270 80,-246Z" fill="#050505"/>
  <path d="M-90,-150 L-30,-130 L-34,-118 L-92,-136Z M90,-150 L30,-130 L34,-118 L92,-136Z" fill="${RED}"/>
  <path d="M-60,-80 Q0,-50 60,-80 L50,-60 Q0,-40 -50,-60Z" fill="${PAPER}" opacity=".8"/>
  <path d="M-150,-40 C-80,-10 80,-10 150,-40" stroke="${PAPER}" stroke-opacity=".4" stroke-width="2" fill="none"/>
  </g>`;
}
function enemyConnector() {
  const r = mb(74); let blocks = '', threads = '', legs = '';
  const pos = [[-380, -240], [360, -260], [-420, 120], [420, 90], [-200, 330], [220, 330], [0, -360]];
  pos.forEach(([x, y], i) => {
    const w = 70 + r() * 60, h = 50 + r() * 50;
    blocks += `<g class="blk"><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${f1(h)}" fill="#0b0b0b" stroke="${PAPER}" stroke-opacity=".6" stroke-width="2"/><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${f1(h)}" fill="url(#hatchW)" opacity=".25"/><path d="M${f1(x - w / 2 + 10)},${f1(y)}h${f1(w - 20)}" stroke="${PAPER}" stroke-opacity=".5"/><circle cx="${f1(x)}" cy="${f1(y - h / 2)}" r="5" fill="${RED}"/></g>`;
    threads += `<path class="thread" d="M0,-40 Q${f1(x * .4 + (r() - .5) * 140)},${f1(y * .4 - 80)} ${f1(x)},${f1(y - h / 2)}" stroke="${RED}" stroke-width="2.6" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`;
  });
  for (let i = 0; i < 8; i++) {
    const side = i < 4 ? -1 : 1, k = i % 4, a = (-.5 + k * .38), x1 = side * (90 + k * 8), y1 = 10 + k * 18, x2 = side * (220 + k * 30), y2 = -60 + k * 70, x3 = side * (260 + k * 40), y3 = 260 + k * 30;
    legs += `<path d="M${x1},${y1} L${x2},${y2} L${x3},${y3}" stroke="#050505" stroke-width="${14 - k * 2}" fill="none" stroke-linejoin="round"/><circle cx="${x2}" cy="${y2}" r="7" fill="${PAPER}" opacity=".7"/>`;
  }
  return `<g class="enemy" id="en4" data-face="0,-40">${threads}${blocks}${legs}
  <circle cx="0" cy="-20" r="120" fill="#050505"/>
  <circle cx="0" cy="-20" r="120" fill="url(#halftoneW)" opacity=".15"/>
  <circle cx="0" cy="-20" r="150" fill="none" stroke="${PAPER}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 10" class="spin"/>
  <circle cx="0" cy="-20" r="182" fill="none" stroke="${RED}" stroke-opacity=".7" stroke-width="1.5" stroke-dasharray="40 20 4 20" class="spin2"/>
  <circle cx="0" cy="-40" r="34" fill="${RED}"/><circle cx="0" cy="-40" r="14" fill="#000"/><circle cx="0" cy="-40" r="5" fill="${PAPER}"/>
  ${gear(-70, 50, 30, 10, '#1d1d1d', '#050505')}${gear(70, 50, 22, 8, '#1d1d1d', '#050505')}
  </g>`;
}
function enemyAutonomous() {
  const tools = [
    `<circle r="22" fill="none" stroke="${PAPER}" stroke-width="5" stroke-dasharray="7 5"/><circle r="8" fill="${PAPER}"/>`,
    `<rect x="-20" y="-14" width="40" height="28" fill="${PAPER}"/><path d="M-20,-14 L0,4 L20,-14" stroke="#000" stroke-width="3" fill="none"/>`,
    `<rect x="-11" y="-22" width="22" height="44" rx="5" fill="${PAPER}"/><rect x="-7" y="-16" width="14" height="26" fill="#000"/>`,
    `<path d="M-22,-16 h44 v24 h-26 l-12,12 v-12 h-6Z" fill="${PAPER}"/><path d="M-12,-6 h24 M-12,2 h16" stroke="#000" stroke-width="3"/>`,
    `<rect x="-20" y="-18" width="40" height="36" fill="${PAPER}"/><path d="M-20,-8 h40 M-8,-8 v26 M6,-8 v26" stroke="#000" stroke-width="2"/><rect x="-6" y="0" width="10" height="8" fill="${RED}"/>`,
    `<path d="M-18,18 L10,-10 M4,-24 a14,14 0 1,0 20,20 l-8,-2 -2,-8Z" stroke="${PAPER}" stroke-width="7" fill="${PAPER}" stroke-linecap="round"/>`
  ];
  let arms = '';
  const ang = [-150, -112, -68, -30, 18, 162];
  ang.forEach((a, i) => {
    const rad = a * Math.PI / 180, sx = Math.cos(rad) * 80, sy = -60 + Math.sin(rad) * 40, ex = Math.cos(rad) * 330, ey = -80 + Math.sin(rad) * 260, mx = Math.cos(rad + (i % 2 ? .4 : -.4)) * 220, my = -60 + Math.sin(rad + (i % 2 ? .4 : -.4)) * 200;
    arms += `<g class="arm"><path d="M${f1(sx)},${f1(sy)} Q${f1(mx)},${f1(my)} ${f1(ex)},${f1(ey)}" stroke="#050505" stroke-width="${22 - i}" fill="none" stroke-linecap="round"/><path d="M${f1(sx)},${f1(sy)} Q${f1(mx)},${f1(my)} ${f1(ex)},${f1(ey)}" stroke="${PAPER}" stroke-opacity=".18" stroke-width="2" fill="none" stroke-dasharray="3 9"/><g transform="translate(${f1(ex)},${f1(ey)})"><circle r="36" fill="#000" stroke="${RED}" stroke-width="2"/>${tools[i]}</g></g>`;
  });
  return `<g class="enemy" id="en5" data-face="0,-140">${arms}
  <path d="M-150,430 C-170,200 -130,0 -90,-60 C-70,-190 70,-190 90,-60 C130,0 170,200 150,430Z" fill="#050505"/>
  <path d="M-150,430 C-170,200 -130,0 -90,-60 C-70,-190 70,-190 90,-60 C130,0 170,200 150,430Z" fill="url(#hatchW)" opacity=".14"/>
  <path d="M-70,-150 C-70,-220 70,-220 70,-150 C70,-100 40,-80 0,-74 C-40,-80 -70,-100 -70,-150Z" fill="${PAPER}" opacity=".92"/>
  <path d="M-52,-150 L-14,-138 L-16,-130 L-54,-140Z M52,-150 L14,-138 L16,-130 L54,-140Z" fill="${RED}"/>
  <path d="M-30,-100 Q0,-92 30,-100" stroke="#000" stroke-width="3" fill="none"/><path d="M-70,-170 Q0,-200 70,-170" stroke="#000" stroke-width="4" fill="none"/>
  <path d="M0,-210 L0,-232" stroke="${RED}" stroke-width="3"/><circle cx="0" cy="-238" r="6" fill="${RED}"/>
  </g>`;
}

/* ---------- red sigil (ensō with eye) ---------- */
function sigil(id = 'sigil') {
  return `<g id="${id}">${brushStroke(id + '-enso', [[60, -100], [100, -20], [70, 80], [-20, 110], [-100, 50], [-100, -50], [-30, -110], [40, -112]], 26, RED, 9, { bristles: 4, filter: 'rough2' })}
  <path d="M-46,0 Q0,-36 46,0 Q0,36 -46,0Z" fill="none" stroke="${RED}" stroke-width="4"/><circle cx="0" cy="0" r="11" fill="${RED}"/></g>`;
}

export { katanaLying, mb, noise1, fbm, mountain, fogBand, pine, bamboo, rock, smoothPts, brushPoly, brushStroke, speedLines, hLines, gear, torii, templeRoof, enemyLanguageGiant, enemyMemoryKeeper, enemyLabyrinth, enemyConnector, enemyAutonomous, sigil, INK, f1, CHAR, PAPER, RED, CRIM, ASH };
