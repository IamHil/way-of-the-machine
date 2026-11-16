// @ts-nocheck — generative SVG art; kept untyped on purpose (pure string builders, no runtime risk).
/* ============================================================
   THE SAMURAI — a 2D skeletal character rig
   Side view faces +x. Ground at y=0. ~205 units tall standing.
   Angles: limbs measured from straight-down, + rotates toward +x.
   ============================================================ */
const RL = { thigh: 47, shin: 45, ua: 32, fa: 28, torso: 64 };
const D2R = Math.PI / 180;
const V2 = {
  dn: a => [Math.sin(a * D2R), Math.cos(a * D2R)],
  add: (p, d, l = 1) => [p[0] + d[0] * l, p[1] + d[1] * l],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
  len: a => Math.hypot(a[0], a[1]),
  norm: a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; },
  perp: d => [-d[1], d[0]],
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
  rot: (p, deg) => { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; },
  ang: d => Math.atan2(d[0], d[1]) / D2R // inverse of dn
};
const F = n => (Math.round(n * 10) / 10);
const P2 = p => F(p[0]) + ',' + F(p[1]);
const clamp01 = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* two-bone IK: returns [upperAngle, bend] reaching from S toward T. bendSign +1 => elbow/knee bends so lower segment rotates + */
function ik2(S, T, a, b, bendSign = 1) {
  const d = V2.sub(T, S); let L = V2.len(d); L = Math.max(Math.abs(a - b) + .01, Math.min(a + b - .01, L));
  const base = V2.ang(d);
  const cosA = (a * a + L * L - b * b) / (2 * a * L), A = Math.acos(Math.max(-1, Math.min(1, cosA))) / D2R;
  const cosB = (a * a + b * b - L * L) / (2 * a * b), B = Math.acos(Math.max(-1, Math.min(1, cosB))) / D2R;
  return [base - bendSign * A, bendSign * (180 - B)];
}

/* ---------- pose library ---------- */
const POSE = {
  stand: { lean: 2, nod: 0, yaw: 0, fU: 6, fE: 18, bU: -4, bE: 14, fT: 4, fK: 4, bT: -4, bK: 4, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  ready: { lean: 4, nod: 2, yaw: 0, fU: 26, fE: 40, bU: 10, bE: 50, fT: 16, fK: 14, bT: -14, bK: 10, sw: 1, swA: 40, draw: 0, two: 1, lift: 0 },
  seiza: { lean: 1, nod: 6, yaw: 0, fU: 14, fE: 50, bU: 6, bE: 56, fT: 88, fK: 172, bT: 84, bK: 170, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  kneel1: { lean: 6, nod: 8, yaw: 0, fU: 30, fE: 44, bU: -2, bE: 20, fT: 80, fK: 86, bT: 2, bK: 92, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  bow: { lean: 26, nod: 24, yaw: 0, fU: 50, fE: 30, bU: 44, bE: 34, fT: 88, fK: 172, bT: 84, bK: 170, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  study: { lean: 14, nod: 20, yaw: 0, fU: 42, fE: 58, bU: 30, bE: 66, fT: 88, fK: 172, bT: 84, bK: 170, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  look: { lean: -2, nod: -18, yaw: 0, fU: 4, fE: 14, bU: -6, bE: 12, fT: 4, fK: 4, bT: -4, bK: 4, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  recoil: { lean: -16, nod: -10, yaw: 0, fU: 70, fE: 70, bU: -30, bE: 30, fT: 24, fK: 30, bT: -30, bK: 20, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  raise: { lean: 0, nod: -8, yaw: 0, fU: 150, fE: 20, bU: 140, bE: 30, fT: 10, fK: 6, bT: -12, bK: 6, sw: 1, swA: 6, draw: 0, two: 1, lift: 0 },
  cut: { lean: 16, nod: 6, yaw: 0, fU: 70, fE: 6, bU: 62, bE: 14, fT: 34, fK: 30, bT: -30, bK: 8, sw: 1, swA: 128, draw: 0, two: 1, lift: 0 },
  slashHigh: { lean: 10, nod: 0, yaw: 0, fU: 120, fE: 10, bU: 30, bE: 40, fT: 26, fK: 22, bT: -28, bK: 10, sw: 1, swA: 60, draw: 0, two: 0, lift: 0 },
  fall: { lean: 30, nod: 26, yaw: 0, fU: 62, fE: 10, bU: 50, bE: 20, fT: 70, fK: 100, bT: 20, bK: 120, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  type: { lean: 12, nod: 16, yaw: 0, fU: 50, fE: 50, bU: 40, bE: 58, fT: 88, fK: 172, bT: 84, bK: 170, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  climb: { lean: 24, nod: -6, yaw: 0, fU: 30, fE: 30, bU: -20, bE: 20, fT: 46, fK: 58, bT: -16, bK: 20, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 },
  reach: { lean: 6, nod: -10, yaw: 0, fU: 120, fE: 10, bU: -4, bE: 14, fT: 4, fK: 4, bT: -4, bK: 4, sw: 0, swA: 60, draw: 0, two: 0, lift: 0 }
};
const POSE_DEF = { pray: 0, eyes: 0, bHw: 0, bHx: 60 };
Object.assign(POSE, {
  overhead: { lean: -4, nod: -6, yaw: 0, fU: 168, fE: 8, bU: 160, bE: 16, fT: 34, fK: 26, bT: -38, bK: 4, sw: 1, swA: -30, draw: 0, two: 1, lift: 0 },
  lowDodge: { lean: 58, nod: -34, yaw: 0, fU: -50, fE: 20, bU: 40, bE: 0, bHw: 1, bHx: 70, fT: 80, fK: 122, bT: -62, bK: 8, sw: 1, swA: 236, draw: 0, two: 0, lift: 0 },
  lunge: { lean: 20, nod: -14, yaw: 0, fU: 86, fE: 2, bU: -40, bE: 20, fT: 62, fK: 74, bT: -52, bK: 2, sw: 1, swA: 92, draw: 0, two: 0, lift: 0 },
  spin: { lean: -8, nod: -10, yaw: 0, fU: 112, fE: 82, bU: 62, bE: 70, fT: -6, fK: 30, bT: 24, bK: 24, sw: 1, swA: 266, draw: 0, two: 1, lift: 0 },
  lowGuard: { lean: 8, nod: 4, yaw: 0, fU: 28, fE: 8, bU: 18, bE: 26, fT: 24, fK: 30, bT: -24, bK: 16, sw: 1, swA: 132, draw: 0, two: 1, lift: 0 }
});
for (const k in POSE) POSE[k] = Object.assign({}, POSE_DEF, POSE[k]);
POSE.pray = Object.assign({}, POSE.seiza, { pray: 1, eyes: 1, nod: 18, lean: 2, sw: 0 });

function mixPose(a, b, t) { const o = {}; for (const k in a) o[k] = (k === 'sw' || k === 'two') ? (t < .5 ? a[k] : b[k]) : lerp(a[k], b[k] ?? a[k], t); return o; }
function withP(base, over) { return Object.assign({}, base, over); }
/* walk (k=0) → run (k=1) cycle, phase in radians */
function gait(ph, k = 0, base = POSE.stand) {
  const s = Math.sin(ph), c = Math.cos(ph), s2 = Math.sin(ph + Math.PI);
  const tA = lerp(24, 42, k), kA = lerp(36, 85, k);
  const knee = p => Math.max(0, Math.sin(p - .9)) * kA + lerp(6, 18, k);
  return withP(base, {
    lean: lerp(4, 16, k) + Math.abs(c) * k * 3, nod: lerp(1, -4, k),
    fT: tA * s, fK: knee(ph), bT: tA * s2, bK: knee(ph + Math.PI),
    fU: -lerp(16, 34, k) * s + lerp(4, 30, k), fE: lerp(18, 90, k), bU: lerp(16, 34, k) * s + lerp(-2, 20, k), bE: lerp(16, 90, k),
    lift: k * Math.max(0, Math.sin(ph * 2)) * 6
  });
}
/* sword-draw sequence, t in 0..1  → pose (sliding blade then raised two-hand guard) */
function drawSeq(t, base = POSE.stand) {
  if (t <= 0) return withP(base, { sw: 0 });
  if (t < .25) return withP(mixPose(base, POSE.ready, t / .25 * .3), { sw: 2, draw: 0, lean: lerp(base.lean, 8, t / .25) });
  if (t < .62) { const u = (t - .25) / .37; return withP(mixPose(base, POSE.ready, .3 + u * .3), { sw: 2, draw: u, lean: 8 - u * 4, fT: 10 + u * 6, bT: -10 - u * 4 }); }
  const u = (t - .62) / .38; return withP(mixPose(POSE.ready, POSE.ready, 1), { sw: 1, swA: lerp(66, 40, u), two: u > .35 ? 1 : 0 });
}

/* ---------- variant palette (character evolution) ---------- */
const VAR = {
  student: { coat: '#3b3b3b', hak: '#2b2b2b', hakB: '#4a4a4a', sleeve: '#444', hem: 46, sword: false, pack: false, ribbon: false, tasuki: false, armor: false, mon: false, cape: false, wild: 1 },
  traveler: { coat: '#0c0c0c', hak: '#121212', hakB: '#262626', sleeve: '#151515', hem: 34, sword: true, pack: true, ribbon: false, tasuki: false, armor: false, mon: false, cape: false, wild: .8 },
  learner: { coat: '#0c0c0c', hak: '#121212', hakB: '#262626', sleeve: '#151515', hem: 30, sword: true, pack: false, ribbon: true, tasuki: true, armor: false, mon: false, cape: false, wild: .6, short: true },
  warrior: { coat: '#090909', hak: '#101010', hakB: '#242424', sleeve: '#131313', hem: 32, sword: true, pack: false, ribbon: true, tasuki: false, armor: true, mon: false, cape: false, wild: .5 },
  engineer: { coat: '#090909', hak: '#101010', hakB: '#242424', sleeve: '#131313', hem: 36, sword: true, pack: false, ribbon: true, tasuki: false, armor: true, mon: true, cape: false, wild: .5 },
  master: { coat: '#070707', hak: '#0e0e0e', hakB: '#222', sleeve: '#111', hem: 38, sword: true, pack: false, ribbon: true, tasuki: false, armor: true, mon: true, cape: true, wild: .4 },
  shadow: { coat: '#000', hak: '#000', hakB: '#1a0003', sleeve: '#050505', hem: 34, sword: true, pack: false, ribbon: true, tasuki: false, armor: true, mon: false, cape: true, wild: .4, shadow: true }
};
const SKIN = '#F3F0E8', INKC = '#080808', REDC = '#B5121B';

/* ---------- head art (local coords, centre 0,0, faces +x) ---------- */
function headArt(v) {
  const sk = v.shadow ? '#120002' : SKIN, ln = v.shadow ? REDC : INKC;
  const prof = `<g class="h-prof">
   <path d="M-3,-1 C-4,-9 1,-13 7,-12.5 C11,-12 12.5,-8.5 12,-5.5 L12.6,-2.4 L15.8,2.4 L12.6,3.4 L13.2,5.6 L12.2,6.8 L12.6,9.2 C10,12.8 5.5,12.8 1.6,10.4 L-2,6Z" fill="${sk}" stroke="${ln}" stroke-width="1.15" stroke-linejoin="round"/>
   <path d="M4.8,-3.4 L10.9,-2.2" stroke="${ln}" stroke-width="2.1" stroke-linecap="round"/>
   <g class="h-eyeO"><path d="M6.4,-.5 Q8.6,-1.7 10.6,-.5 Q8.6,.4 6.4,-.5Z" fill="${ln}"/><circle cx="9.3" cy="-.7" r=".55" fill="${sk}"/></g>
   <path class="h-eyeC" d="M6.2,-.2 Q8.5,1.2 10.6,-.2" stroke="${ln}" stroke-width="1.1" fill="none" opacity="0"/>
   <path d="M11.4,7.5 L13.1,7.2" stroke="${ln}" stroke-width=".9"/><path d="M4.6,9.6 Q8,11 10.4,9.2 M9,3 L11.4,5" stroke="${ln}" stroke-width=".6" fill="none" opacity=".5"/>
   <path d="M-.5,2.5 Q2,1 2.3,4.6 Q1.8,6.4 -.2,6" fill="${sk}" stroke="${ln}" stroke-width=".9"/>
   <path d="M-12.5,4 L-16,1.5 L-14,-1.6 L-18.6,-5 L-14.2,-7.4 L-17.4,-13 L-11.6,-13.4 L-12.8,-19.4 L-6.4,-16.2 L-4.2,-21.6 L-.4,-16.8 L4,-20.6 L5.6,-15.6 L10.4,-17.4 L10.4,-13.2 L15.6,-12.2 L12.6,-9.2 L15,-6.4 L11,-7.4 L11.6,-3.6 L8.4,-7 L7.2,-3.2 L5,-7.6 L3,-4.2 L2.6,-6.8 C.4,-4.4 -1.2,-1.5 -1.6,2 L-3.4,8.2 C-6.4,10 -10.5,8.6 -12.5,4Z" fill="${INKC}"/>
   <path d="M-12,-8 L-4,-14 M-8,-3 L2,-12 M-2,-15 L7,-15.4 M-14,-2 L-7,-10" stroke="#fff" stroke-opacity=".28" stroke-width=".9" fill="none"/>
   ${v.ribbon ? `<path d="M-13,-6.4 L1.6,-10.6 L12.6,-10 L12.4,-8.2 L1.6,-8.6 L-12.6,-3.8Z" fill="${REDC}"/>` : ''}
   <ellipse cx="-9.6" cy="-17" rx="4.4" ry="3.6" fill="${INKC}"/><path d="M-11.6,-15.4 L-7,-18.6" stroke="${v.ribbon ? REDC : '#fff'}" stroke-width="1.4" stroke-opacity="${v.ribbon ? 1 : .4}"/>
  </g>`;
  const front = `<g class="h-front" opacity="0">
   <path d="M-9,-6 C-9,-13 9,-13 9,-6 L8.6,4 C7,10 3,12.4 0,12.6 C-3,12.4 -7,10 -8.6,4Z" fill="${sk}" stroke="${ln}" stroke-width="1.15"/>
   <path d="M-7,-2.6 Q-4.4,-4 -2,-2.8 M2,-2.8 Q4.4,-4 7,-2.6" stroke="${ln}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <path class="h-eyeO" d="M-6.4,-.4 Q-4.4,-1.6 -2.4,-.4 Q-4.4,.6 -6.4,-.4Z M2.4,-.4 Q4.4,-1.6 6.4,-.4 Q4.4,.6 2.4,-.4Z" fill="${ln}"/><path class="h-eyeC" d="M-6.4,0 Q-4.4,1 -2.4,0 M2.4,0 Q4.4,1 6.4,0" stroke="${ln}" stroke-width="1" fill="none" opacity="0"/>
   <path d="M0,0 L-.8,4.6 L.8,4.8" stroke="${ln}" stroke-width=".8" fill="none"/><path d="M-2.4,7.8 Q0,8.6 2.4,7.8" stroke="${ln}" stroke-width=".9" fill="none"/>
   <path d="M-11,4 L-14,-2 L-12,-6 L-16,-11 L-10,-13 L-11,-19 L-5,-16 L-2,-22 L1,-16.6 L5,-21 L6.4,-15.6 L11.6,-18 L10.6,-12.6 L15.6,-10 L12,-7 L14,-1.6 L11,4 L9.4,-4 L6.4,-9 L3,-5.6 L1.4,-10 L-1.6,-5.2 L-4,-9.4 L-6.6,-4.4 L-9.4,-4Z" fill="${INKC}"/><path d="M-8,-13 L-2,-6 M3,-15 L6,-8 M-12,-7 L-8,-3" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/>
   ${v.ribbon ? `<path d="M-11,-7.4 Q0,-9.6 11,-7.4 L11,-5 Q0,-7 -11,-5Z" fill="${REDC}"/>` : ''}
  </g>`;
  return prof + front;
}
const HAND = (sk, ln) => `<circle r="4.6" fill="${sk}" stroke="${ln}" stroke-width="1.1"/><path d="M-1,-2.4 Q2.8,-2 3,1" stroke="${ln}" stroke-width=".8" fill="none"/>`;
const PALMS = (sk, ln) => `<path d="M-3.6,9 L-3.8,-6 Q-3.4,-13 -.2,-15 L.2,-15 Q3.4,-13 3.8,-6 L3.6,9Z" fill="${sk}" stroke="${ln}" stroke-width="1.1"/><path d="M0,-14 L0,8 M-2.2,-9 L-2.2,-3 M2.2,-9 L2.2,-3" stroke="${ln}" stroke-width=".7"/><path d="M-3.6,6 Q-6,4 -5.4,0" stroke="${ln}" stroke-width=".8" fill="none"/>`;
const FOOT = (sk, ln) => `<path d="M-4,-5 L-4,0 L13,0 Q15,-1.6 12.6,-3.2 L3,-5.2Z" fill="${sk}" stroke="${ln}" stroke-width="1"/><path d="M-5,.4 L14,.4" stroke="${ln}" stroke-width="2.2"/><path d="M4,-4.8 L7,0" stroke="${ln}" stroke-width=".8"/>`;

/* ---------- the rig ---------- */
class Rig {
  constructor(parent, variant = 'traveler', opt = {}) {
    this.v = Object.assign({}, VAR[variant], opt.v || {}); this.vn = variant; this.parent = parent;
    this.pose = Object.assign({}, POSE.stand); this.wind = opt.wind ?? .35; this.speed = 0; this.t = Math.random() * 10;
    this.trail = []; this.prevTip = null; this.chains = {}; this.shadowOn = opt.shadow !== false;
    const v = this.v, ns = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'rig rig-' + variant); parent.appendChild(g); this.g = g;
    const sk = v.shadow ? '#120002' : SKIN, ln = v.shadow ? REDC : INKC;
    const mk = (cls, attrs = '') => { g.insertAdjacentHTML('beforeend', `<path class="${cls}" ${attrs}/>`); return g.lastElementChild; };
    const mkg = (cls, inner) => { g.insertAdjacentHTML('beforeend', `<g class="${cls}">${inner}</g>`); return g.lastElementChild; };
    const e = this.e = {};
    e.shadow = mkg('r-sh', `<ellipse rx="34" ry="5" fill="#000" opacity=".22"/>`);
    e.capeB = mk('r-cape', `fill="${v.coat}"`);
    e.tail = mk('r-tail', `fill="${INKC}"`); e.tail2 = mk('r-tail', `fill="${INKC}"`); e.tail3 = mk('r-tail', `fill="${INKC}"`);
    e.ribT = mk('r-rib', `fill="${REDC}"`);
    e.armB = mk('r-armB', `fill="${v.sleeve}" stroke="#000" stroke-width=".6"`); e.foreB = mk('r-foreB', `fill="#1c1c1c"`);
    e.handB = mkg('r-handB', HAND(sk, ln));
    e.legB = mk('r-legB', `fill="${v.hakB}"`); e.legBO = mk('r-ink', `fill="none" stroke="${INKC}" stroke-width="1.3" opacity=".55" transform="translate(.8,.6)"`); e.footB = mkg('r-footB', FOOT(sk, ln));
    e.pack = v.pack ? mkg('r-pack', `<rect x="-17" y="-26" width="30" height="50" rx="6" fill="#262626" stroke="#000"/><path d="M-15,-14 h26 M-15,-2 h26 M-15,10 h26" stroke="#fff" stroke-opacity=".18"/><ellipse cx="-2" cy="-29" rx="19" ry="6.5" fill="#151515"/><path d="M-18,-29 h32" stroke="#fff" stroke-opacity=".2"/>`) : null;
    e.legF = mk('r-legF', `fill="${v.hak}"`); e.legFO = mk('r-ink', `fill="none" stroke="${v.shadow ? REDC : '#3a3a3a'}" stroke-width="1.2" opacity=".6" transform="translate(-.7,.5)"`); e.legFh = mk('r-legFh', `fill="url(#hatchW)" opacity=".1"`); e.pleat = mk('r-pleat', `stroke="#fff" stroke-opacity=".16" stroke-width="1.2" fill="none"`);
    e.footF = mkg('r-footF', FOOT(sk, ln));
    e.coat = mk('r-coat', `fill="${v.coat}"`); e.coatO = mk('r-ink', `fill="none" stroke="${v.shadow ? REDC : '#444'}" stroke-width="1.2" opacity=".55" transform="translate(.9,-.6)"`); e.coatH = mk('r-coatH', `fill="url(#hatchW)" opacity="${v.shadow ? .06 : .13}"`);
    e.fold = mk('r-fold', `stroke="#fff" stroke-opacity=".2" stroke-width="1.1" fill="none"`);
    e.collar = mk('r-collar', `stroke="${v.shadow ? REDC : SKIN}" stroke-width="2.6" fill="none" stroke-linejoin="round"`);
    e.obi = mk('r-obi', `fill="#262626" stroke="#000" stroke-width=".6"`);
    e.armor = v.armor ? mk('r-armor', `stroke="#fff" stroke-opacity=".34" stroke-width="1.1" fill="none"`) : null;
    e.armorR = v.armor ? mk('r-armorR', `stroke="${REDC}" stroke-width="1.6" fill="none" stroke-dasharray="2 3"`) : null;
    e.tasuki = v.tasuki ? mk('r-tas', `stroke="${REDC}" stroke-width="2.6" fill="none"`) : null;
    e.mon = v.mon ? mkg('r-mon', `<circle r="5.4" fill="none" stroke="${REDC}" stroke-width="1.6"/><path d="M-3,0 h6 M0,-3 v6" stroke="${REDC}" stroke-width="1.3"/>`) : null;
    e.scab = mk('r-scab', `stroke="#000" stroke-width="6" stroke-linecap="round" fill="none"`); e.scabH = mk('r-scabH', `stroke="#fff" stroke-opacity=".3" stroke-width="1" fill="none"`);
    e.hiltS = mk('r-hiltS', `stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"`); e.hiltSH = mk('r-hiltSH', `stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 3" fill="none"`);
    e.tsubaS = mk('r-tsubaS', `fill="#111"`);
    e.neck = mk('r-neck', `fill="${sk}" stroke="${ln}" stroke-width="1"`);
    e.head = mkg('r-head', headArt(v)); e.hProf = e.head.querySelector('.h-prof'); e.hFront = e.head.querySelector('.h-front');
    e.ribF = mk('r-ribF', `fill="${REDC}"`);
    e.armF = mk('r-armF', `fill="${v.sleeve}" stroke="#000" stroke-width=".6"`); e.armFO = mk('r-ink', `fill="none" stroke="${v.shadow ? REDC : '#4a4a4a'}" stroke-width="1.1" opacity=".6" transform="translate(.8,.7)"`); e.armFh = mk('r-armFh', `fill="url(#hatchW)" opacity=".1"`);
    e.sode = v.armor ? mk('r-sode', `fill="#0b0b0b" stroke="#fff" stroke-opacity=".45" stroke-width="1"`) : null;
    e.foreF = mk('r-foreF', `fill="#1c1c1c"`);
    e.trail = mk('r-trail', `fill="${REDC}" opacity=".0"`);
    e.blade = mk('r-blade', `fill="${v.shadow ? '#300' : '#f6f4ee'}" stroke="${v.shadow ? REDC : INKC}" stroke-width="1.1" stroke-linejoin="round"`);
    e.hiltH = mk('r-hiltH', `stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"`); e.hiltHH = mk('r-hiltHH', `stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 3" fill="none"`);
    e.tsubaH = mk('r-tsubaH', `fill="#111"`);
    e.handF = mkg('r-handF', HAND(sk, ln)); e.palms = mkg('r-palms', PALMS(sk, ln)); e.palms.style.display = 'none';
    e.eyeO = [...g.querySelectorAll('.h-eyeO')]; e.eyeC = [...g.querySelectorAll('.h-eyeC')];
    if (!v.sword) ['scab', 'scabH', 'hiltS', 'hiltSH', 'tsubaS', 'blade', 'hiltH', 'hiltHH', 'tsubaH', 'trail'].forEach(k => e[k].style.display = 'none');
    if (!v.cape) e.capeB.style.display = 'none';
    if (!v.ribbon) { e.ribT.style.display = 'none'; e.ribF.style.display = 'none'; }
    if (!this.shadowOn) e.shadow.style.display = 'none';
    this.links = [];
    this.render(0);
  }
  set(p) { this.target = Object.assign({}, this.target || this.pose, p); }
  /* chain helper for hair/ribbon/cape: smooth lagging angles */
  chain(key, n, target) {
    let c = this.chains[key]; if (!c) c = this.chains[key] = Array.from({ length: n }, (_, i) => target(i));
    for (let i = 0; i < n; i++) { const tg = target(i); c[i] += (tg - c[i]) * .2; }
    return c;
  }
  strand(anchor, angs, seg, w0, w1) {
    const pts = [anchor]; let p = anchor;
    angs.forEach(a => { p = [p[0] + Math.cos(a * D2R) * seg, p[1] + Math.sin(a * D2R) * seg]; pts.push(p); });
    const L = [], R = [];
    pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; const n = V2.perp(V2.norm(V2.sub(b, a))); const w = lerp(w0, w1, i / (pts.length - 1)) / 2; L.push(V2.add(p, n, w)); R.push(V2.add(p, n, -w)); });
    return 'M' + L.map(P2).join('L') + 'L' + R.reverse().map(P2).join('L') + 'Z';
  }
  render(dt = .016) {
    if (this.target) { const a = 1 - Math.exp(-Math.max(dt, .001) * (this.stiff || 16)); for (const k in this.target) { const v = this.target[k]; if (k === 'sw' || k === 'two' || this.pose[k] === undefined) this.pose[k] = v; else this.pose[k] += (v - this.pose[k]) * a; } }
    this.t += dt; const p = this.pose, v = this.v, e = this.e, W = this.wind, t = this.t;
    const up = [Math.sin(p.lean * D2R), -Math.cos(p.lean * D2R)], fw = [Math.cos(p.lean * D2R), Math.sin(p.lean * D2R)];
    let H = [0, 0];
    // legs
    const kF = V2.add(H, V2.dn(p.fT), RL.thigh), aF = V2.add(kF, V2.dn(p.fT - p.fK), RL.shin);
    const kB = V2.add(H, V2.dn(p.bT), RL.thigh), aB = V2.add(kB, V2.dn(p.bT - p.bK), RL.shin);
    const low = Math.max(aF[1] + 5, aB[1] + 5, kF[1] + 6, kB[1] + 6);
    const oy = -low - p.lift; const T = q => [q[0], q[1] + oy];
    H = T(H); const KF = T(kF), AF = T(aF), KB = T(kB), AB = T(aB);
    const N = V2.add(H, up, RL.torso);
    // shoulders
    const SF = V2.add(V2.add(N, up, -7), fw, 2), SB = V2.add(V2.add(N, up, -7), fw, -3);
    // scabbard frame
    const sdir = V2.norm(V2.add(V2.rot(fw, 180), up, -.34)); const M = V2.add(V2.add(H, up, 14), fw, 13);
    const sTip = V2.add(M, sdir, 92), hdir = [-sdir[0], -sdir[1]];
    // arms
    let fU = p.fU, fE = p.fE, bU = p.bU, bE = p.bE; let grip = null, bladeDir = null;
    if (v.sword && p.sw === 2) { const ts = V2.add(M, hdir, p.draw * 92); grip = V2.add(ts, hdir, 11); [fU, fE] = ik2(SF, grip, RL.ua, RL.fa, 1); bladeDir = hdir; }
    let EF = V2.add(SF, V2.dn(fU), RL.ua), WF = V2.add(EF, V2.dn(fU + fE), RL.fa);
    if (v.sword && p.sw === 1) { bladeDir = [Math.sin(p.swA * D2R), -Math.cos(p.swA * D2R)]; grip = WF; if (p.two) { const t2 = V2.add(WF, bladeDir, -9); [bU, bE] = ik2(SB, t2, RL.ua, RL.fa, 1); } }
    if (p.pray > 0) { const T = V2.add(V2.add(N, fw, 19), up, -16); const a1 = ik2(SF, V2.add(T, fw, 1), RL.ua, RL.fa, 1), a2 = ik2(SB, V2.add(T, fw, -1), RL.ua, RL.fa, 1); fU = lerp(fU, a1[0], p.pray); fE = lerp(fE, a1[1], p.pray); bU = lerp(bU, a2[0], p.pray); bE = lerp(bE, a2[1], p.pray); EF = V2.add(SF, V2.dn(fU), RL.ua); WF = V2.add(EF, V2.dn(fU + fE), RL.fa); }
    if (p.bHw > 0) { const a2 = ik2(SB, [p.bHx, -3], RL.ua, RL.fa, 1); bU = lerp(bU, a2[0], p.bHw); bE = lerp(bE, a2[1], p.bHw); }
    const EB = V2.add(SB, V2.dn(bU), RL.ua), WB = V2.add(EB, V2.dn(bU + bE), RL.fa);
    // ---- ground shadow
    e.shadow.setAttribute('transform', `translate(${F((AF[0] + AB[0]) / 2)},0) scale(${F(1 - Math.min(.6, p.lift / 60))},1)`);
    // ---- legs (hakama)
    const leg = (Hp, K, A, wh, wk, wa, flare) => {
      const d1 = V2.norm(V2.sub(K, Hp)), d2 = V2.norm(V2.sub(A, K)); const n1 = V2.perp(d1), n2 = V2.perp(d2), nk = V2.norm(V2.add(n1, n2));
      const hem = V2.add(A, d2, -3);
      const sway = Math.sin(t * 3.1 + Hp[0]) * W * 3;
      const a = V2.add(Hp, n1, wh), b = V2.add(K, nk, wk), c = V2.add(V2.add(hem, n2, wa + flare), [sway, 0]), d = V2.add(V2.add(hem, n2, -wa * .8), [sway * .5, 0]), e2 = V2.add(K, nk, -wk * .85), f = V2.add(Hp, n1, -wh);
      return { d: `M${P2(a)}Q${P2(V2.add(b, n1, 1))} ${P2(c)}L${P2(d)}Q${P2(e2)} ${P2(f)}Z`, pleat: `M${P2(V2.lerp(Hp, K, .2))}L${P2(V2.add(hem, n2, 4))}M${P2(V2.add(V2.lerp(Hp, K, .2), n1, -6))}L${P2(V2.add(hem, n2, -6))}` };
    };
    const hw = this.vn === 'student' ? .8 : 1;
    const LB = leg(H, KB, AB, 12, 12 * hw, 16 * hw, 3); e.legB.setAttribute('d', LB.d); e.legBO.setAttribute('d', LB.d);
    const LF = leg(V2.add(H, fw, 4), KF, AF, 12, 12 * hw, 17 * hw, 4); e.legF.setAttribute('d', LF.d); e.legFO.setAttribute('d', LF.d); e.legFh.setAttribute('d', LF.d); e.pleat.setAttribute('d', LF.pleat);
    const footA = (K, A) => { const d = V2.sub(A, K); if (Math.abs(d[1]) < Math.abs(d[0]) * .6) return Math.atan2(d[1], d[0]) / D2R; return A[1] > -6 ? 0 : Math.max(-45, Math.min(45, V2.ang(d) * .5 + 18)); };
    e.footF.setAttribute('transform', `translate(${P2(AF)}) rotate(${F(footA(KF, AF))})`);
    e.footB.setAttribute('transform', `translate(${P2(AB)}) rotate(${F(footA(KB, AB))})`);
    // ---- coat
    const thF = clamp01((p.fT - 30) / 50); const thighD = V2.norm(V2.sub(KF, H));
    const hemD = V2.norm(V2.lerp([Math.sin(-W * .25 + Math.sin(t * 2) * W * .1), 1], thighD, thF));
    const HF = V2.add(V2.add(H, fw, 14), up, 2), HB = V2.add(H, fw, -15), C1 = V2.add(N, fw, 12), C0 = V2.add(N, fw, -13);
    const HFm = V2.add(HF, hemD, v.hem), HBm = V2.add(V2.add(HB, hemD, v.hem - 3), [-W * 6 - Math.sin(t * 2.6) * W * 3, 0]);
    const coat = `M${P2(C0)}Q${P2(V2.add(N, up, 4))} ${P2(C1)}L${P2(V2.add(HF, up, 8))}L${P2(HFm)}Q${P2(V2.add(V2.lerp(HFm, HBm, .5), hemD, 4))} ${P2(HBm)}L${P2(HB)}Q${P2(V2.add(V2.lerp(HB, C0, .5), fw, -3))} ${P2(C0)}Z`;
    e.coat.setAttribute('d', coat); e.coatH.setAttribute('d', coat); e.coatO.setAttribute('d', coat);
    e.fold.setAttribute('d', `M${P2(V2.add(C0, fw, 6))}Q${P2(V2.add(V2.lerp(C0, HB, .5), fw, 4))} ${P2(V2.add(HBm, fw, 8))}M${P2(V2.add(V2.lerp(C0, C1, .5), up, -10))}L${P2(V2.add(V2.lerp(HF, HB, .4), hemD, v.hem * .8))}`);
    const cV = V2.add(V2.add(N, up, -20), fw, 9);
    e.collar.setAttribute('d', `M${P2(V2.add(N, fw, 2))}L${P2(cV)}L${P2(V2.add(V2.add(N, fw, 9), up, -1))}`);
    const ob = (a, b) => `M${P2(V2.add(V2.add(H, up, a), fw, -16))}L${P2(V2.add(V2.add(H, up, a), fw, 15))}L${P2(V2.add(V2.add(H, up, b), fw, 15))}L${P2(V2.add(V2.add(H, up, b), fw, -16))}Z`;
    e.obi.setAttribute('d', ob(6, 14));
    if (e.armor) { let d = ''; for (let i = 0; i < 4; i++) { const y = 24 + i * 8; d += `M${P2(V2.add(V2.add(H, up, y), fw, -15))}L${P2(V2.add(V2.add(H, up, y), fw, 14))}`; } e.armor.setAttribute('d', d); e.armorR.setAttribute('d', `M${P2(V2.add(V2.add(H, up, 22), fw, 2))}L${P2(V2.add(V2.add(H, up, 50), fw, 2))}`); }
    if (e.tasuki) e.tasuki.setAttribute('d', `M${P2(V2.add(C0, fw, 3))}L${P2(V2.add(V2.add(H, up, 18), fw, 13))}M${P2(V2.add(C1, fw, -3))}L${P2(V2.add(V2.add(H, up, 18), fw, -14))}`);
    if (e.mon) e.mon.setAttribute('transform', `translate(${P2(V2.add(V2.add(N, up, -16), fw, -8))})`);
    if (e.pack) e.pack.setAttribute('transform', `translate(${P2(V2.add(V2.add(N, up, -24), fw, -26))}) rotate(${F(p.lean)})`);
    // ---- cape (behind)
    const sp = clamp01(W + this.speed * .6);
    if (v.cape) {
      const ang = this.chain('cape', 6, i => lerp(118, 172, sp) + i * 3 + Math.sin(t * 2.6 - i * .7) * (5 + W * 12));
      const ang2 = this.chain('cape2', 6, i => lerp(100, 160, sp) + i * 4 + Math.sin(t * 2.4 - i * .6) * (5 + W * 10));
      let a = C0, b = V2.add(HB, up, -2); const A = [a], B = [b];
      for (let i = 0; i < 6; i++) { a = [a[0] + Math.cos(ang[i] * D2R) * (18 + W * 8), a[1] + Math.sin(ang[i] * D2R) * (18 + W * 8)]; A.push(a); b = [b[0] + Math.cos(ang2[i] * D2R) * 14, b[1] + Math.sin(ang2[i] * D2R) * 14]; B.push(b); }
      e.capeB.setAttribute('d', 'M' + A.map(P2).join('L') + 'L' + B.reverse().map(P2).join('L') + 'Z');
    }
    // ---- head
    const Hc = V2.add(N, up, 18); const hr = p.lean * .45 + p.nod;
    e.neck.setAttribute('d', `M${P2(V2.add(N, fw, -3))}L${P2(V2.add(V2.add(N, up, 10), fw, -3))}L${P2(V2.add(V2.add(N, up, 10), fw, 6))}L${P2(V2.add(N, fw, 7))}Z`);
    e.head.setAttribute('transform', `translate(${P2(Hc)}) rotate(${F(hr)})`);
    const yaw = clamp01(p.yaw); e.hProf.setAttribute('opacity', F(1 - yaw)); e.hFront.setAttribute('opacity', F(yaw));
    // hair tail physics
    const tie = V2.add(Hc, V2.rot([-11, -17], hr));
    const tA = this.chain('tail', 6, i => lerp(112, 178, sp) + i * 5 * (1 - sp) + Math.sin(t * 5 - i * .9) * (4 + W * 12) * (i / 5 + .2) - hr * .3);
    e.tail.setAttribute('d', this.strand(tie, tA, 6.5 + v.wild, 6.5, .6));
    const tB = this.chain('tailB', 5, i => lerp(98, 168, sp) - 14 + Math.sin(t * 5.6 - i * .8) * (5 + W * 14) * (i / 4 + .3) - hr * .3);
    e.tail2.setAttribute('d', this.strand(V2.add(tie, [1, -1]), tB, 5.5, 4, .4));
    const tC = this.chain('tailC', 4, i => lerp(70, 150, sp) - 30 + Math.sin(t * 6.4 - i) * (6 + W * 16) * (i / 3 + .3) - hr * .3);
    e.tail3.setAttribute('d', this.strand(V2.add(tie, [2, -2]), tC, 5, 3, .3));
    if (v.ribbon) {
      const rA = this.chain('rib', 7, i => lerp(130, 186, sp) + Math.sin(t * 7 - i * 1.1) * (6 + W * 16) * (i / 6 + .3));
      const r0 = V2.add(Hc, V2.rot([-12, -3], hr)); e.ribT.setAttribute('d', this.strand(r0, rA, 6, 3, 1));
      const rB = this.chain('rib2', 6, i => lerp(122, 170, sp) + 10 + Math.sin(t * 6.4 - i) * (6 + W * 14) * (i / 5 + .3));
      e.ribF.setAttribute('d', this.strand(V2.add(r0, [0, 1]), rB, 5.5, 2.4, .8));
    }
    // ---- arms
    const arm = (S, E, Wr, u, el, short) => {
      const d = V2.norm(V2.sub(E, S)), n = V2.perp(d);
      const Mid = V2.lerp(S, E, .55); const drop = short ? 8 : 26;
      const pocket = V2.add(V2.add(V2.add(Mid, n, 9), [0, drop]), [-W * 6 + Math.sin(t * 2.8 + u) * W * 3, 0]);
      const sleeve = `M${P2(V2.add(S, n, -9))}L${P2(V2.add(V2.add(E, d, 3), n, -8))}L${P2(V2.add(V2.add(E, d, 4), n, 9))}Q${P2(V2.add(pocket, d, 6))} ${P2(pocket)}Q${P2(V2.add(V2.add(S, n, 12), [0, drop * .6]))} ${P2(V2.add(S, n, 8))}Z`;
      const d2 = V2.norm(V2.sub(Wr, E)), n2 = V2.perp(d2);
      const fore = `M${P2(V2.add(E, n2, 3.6))}L${P2(V2.add(Wr, n2, 2.6))}L${P2(V2.add(Wr, n2, -2.6))}L${P2(V2.add(E, n2, -3.6))}Z`;
      return { sleeve, fore };
    };
    const AB_ = arm(SB, EB, WB, 1, bE, v.short), AF_ = arm(SF, EF, WF, 2, fE, v.short);
    e.armB.setAttribute('d', AB_.sleeve); e.foreB.setAttribute('d', AB_.fore); e.handB.setAttribute('transform', `translate(${P2(WB)})`);
    e.armF.setAttribute('d', AF_.sleeve); e.armFh.setAttribute('d', AF_.sleeve); e.armFO.setAttribute('d', AF_.sleeve); e.foreF.setAttribute('d', AF_.fore); e.handF.setAttribute('transform', `translate(${P2(WF)})`);
    const prayOn = p.pray > .6; e.palms.style.display = prayOn ? '' : 'none'; e.handF.style.display = prayOn ? 'none' : ''; e.handB.style.display = prayOn ? 'none' : '';
    if (prayOn) e.palms.setAttribute('transform', `translate(${P2(V2.lerp(WF, WB, .5))}) rotate(${F(p.lean * .6 + 8)})`);
    const ey = clamp01(p.eyes); e.eyeO.forEach(x => x.setAttribute('opacity', F(1 - ey))); e.eyeC.forEach(x => x.setAttribute('opacity', F(ey)));
    if (e.sode) { const d = V2.norm(V2.sub(EF, SF)), n = V2.perp(d); let s = ''; for (let i = 0; i < 3; i++) { const a = V2.add(SF, d, 2 + i * 7); s += `M${P2(V2.add(a, n, -10))}L${P2(V2.add(V2.add(a, d, 9), n, -10))}L${P2(V2.add(V2.add(a, d, 9), n, 11))}L${P2(V2.add(a, n, 11))}Z`; } e.sode.setAttribute('d', s); }
    // ---- sword
    if (v.sword) {
      e.scab.setAttribute('d', `M${P2(M)}L${P2(sTip)}`); e.scabH.setAttribute('d', `M${P2(V2.add(M, V2.perp(sdir), -2))}L${P2(V2.add(sTip, V2.perp(sdir), -2))}`);
      const sheathed = !(p.sw >= 1);
      const hEnd = V2.add(M, hdir, 26);
      if (p.sw === 0) { e.hiltS.setAttribute('d', `M${P2(V2.add(M, hdir, 2))}L${P2(hEnd)}`); e.hiltSH.setAttribute('d', `M${P2(V2.add(M, hdir, 4))}L${P2(V2.add(M, hdir, 24))}`); e.tsubaS.setAttribute('d', this.tsuba(M, hdir)); }
      [e.hiltS, e.hiltSH, e.tsubaS].forEach(x => x.style.display = p.sw === 0 ? '' : 'none');
      [e.blade, e.hiltH, e.hiltHH, e.tsubaH].forEach(x => x.style.display = p.sw === 0 ? 'none' : '');
      if (p.sw >= 1) {
        let ts, tip, hb;
        if (p.sw === 2) { ts = V2.add(M, hdir, p.draw * 92); tip = M; const L = V2.len(V2.sub(ts, M)); tip = V2.add(ts, sdir, L); hb = V2.add(ts, hdir, 25); }
        else { ts = V2.add(grip, bladeDir, 9); tip = V2.add(ts, bladeDir, 92); hb = V2.add(grip, bladeDir, -15); }
        const bd = V2.norm(V2.sub(tip, ts)), bn = V2.perp(bd), Lb = V2.len(V2.sub(tip, ts));
        if (Lb > 2) e.blade.setAttribute('d', `M${P2(V2.add(ts, bn, 2))}Q${P2(V2.add(V2.add(ts, bd, Lb * .55), bn, 3.6))} ${P2(tip)}Q${P2(V2.add(V2.add(ts, bd, Lb * .6), bn, -.6))} ${P2(V2.add(ts, bn, -1.6))}Z`); else e.blade.setAttribute('d', '');
        e.hiltH.setAttribute('d', `M${P2(ts)}L${P2(hb)}`); e.hiltHH.setAttribute('d', `M${P2(V2.add(ts, bd, -2))}L${P2(V2.add(hb, bd, 2))}`); e.tsubaH.setAttribute('d', this.tsuba(ts, bd));
        // motion trail
        if (p.sw === 1) { if (this.prevTip) { const mv = V2.len(V2.sub(tip, this.prevTip)); if (mv > 4) this.trail.push({ a: this.prevTip, b: tip, h: ts, life: 1 }); } this.prevTip = tip; } else this.prevTip = null;
      } else this.prevTip = null;
      this.trail = this.trail.filter(s => (s.life -= dt * 3.2) > 0).slice(-10);
      if (this.trail.length) { e.trail.setAttribute('d', this.trail.map(s => `M${P2(s.h)}L${P2(s.a)}L${P2(s.b)}Z`).join('')); e.trail.setAttribute('opacity', F(Math.max(...this.trail.map(s => s.life)) * .55)); }
      else e.trail.setAttribute('opacity', 0);
    }
    this.J = { H, N, Hc, SF, EF, WF, SB, WB, KF, AF, KB, AB, M, hr };
    this.links.forEach(r => { r.pose = Object.assign({}, this.pose); r.wind = this.wind; r.speed = this.speed; r.render(dt); });
    if (this.onRender) this.onRender(this);
  }
  setSword(on) { ['scab', 'scabH', 'hiltS', 'hiltSH', 'tsubaS', 'blade', 'hiltH', 'hiltHH', 'tsubaH', 'trail'].forEach(k => { if (this.e[k]) this.e[k].style.visibility = on ? '' : 'hidden'; }); }
  tsuba(c, d) { const n = V2.perp(d); return `M${P2(V2.add(V2.add(c, n, 7), d, -1.5))}L${P2(V2.add(V2.add(c, n, 7), d, 1.5))}L${P2(V2.add(V2.add(c, n, -7), d, 1.5))}L${P2(V2.add(V2.add(c, n, -7), d, -1.5))}Z`; }
}

/* ---------- rear view (walks away, faces horizon) ---------- */
class BackRig {
  constructor(parent, variant = 'traveler', opt = {}) {
    const v = this.v = VAR[variant]; this.t = Math.random() * 9; this.wind = opt.wind ?? .5; this.phase = 0; this.walk = 0; this.chains = {}; this.look = 0;
    const ns = 'http://www.w3.org/2000/svg'; const g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'rig-back'); parent.appendChild(g); this.g = g;
    g.innerHTML = `<ellipse class="b-sh" rx="40" ry="6" fill="#000" opacity=".25"/>
     <path class="b-cape" fill="${v.coat}"/>
     <path class="b-legL" fill="${v.hakB}"/><path class="b-legR" fill="${v.hak}"/>
     <path class="b-armL" fill="${v.sleeve}"/><path class="b-armR" fill="${v.sleeve}"/>
     <path class="b-body" fill="${v.coat}"/><path class="b-bodyH" fill="url(#hatchW)" opacity=".12"/>
     ${v.mon ? `<g class="b-mon"><circle r="9" fill="none" stroke="${REDC}" stroke-width="2.2"/><path d="M-5,0 h10 M0,-5 v10" stroke="${REDC}" stroke-width="2"/></g>` : ''}
     ${v.tasuki ? `<path class="b-tas" stroke="${REDC}" stroke-width="3" fill="none"/>` : ''}
     <path class="b-fold" stroke="#fff" stroke-opacity=".18" stroke-width="1.4" fill="none"/>${v.armor ? `<path class="b-sode" fill="#0b0b0b" stroke="#fff" stroke-opacity=".45"/>` : ''}
     <path class="b-obi" fill="#262626"/>
     ${v.sword ? `<path class="b-scab" stroke="#000" stroke-width="6" stroke-linecap="round"/><path class="b-hilt" stroke="#111" stroke-width="5" stroke-linecap="round"/>` : ''}
     ${v.pack ? `<g class="b-pack"><rect x="-18" y="-24" width="36" height="46" rx="6" fill="#262626" stroke="#000"/><ellipse cy="-26" rx="22" ry="7" fill="#151515"/></g>` : ''}
     <g class="b-head"><path d="M-12,6 L-15,0 L-13,-4 L-17,-9 L-11,-11 L-12,-17 L-5,-14 L-2,-20 L1,-14 L6,-19 L6,-13 L12,-15 L11,-9 L16,-6 L12,-2 L15,3 L12,6 C10,10 -10,10 -12,6Z" fill="${INKC}"/><path d="M-8,-10 L-3,-2 M4,-12 L6,-4 M-12,-3 L-7,2" stroke="#fff" stroke-opacity=".25"/><ellipse cx="0" cy="-17" rx="5" ry="4" fill="${INKC}"/>${v.ribbon ? `<path d="M-12.6,-9 Q0,-6.5 12.6,-9 L12.6,-6.4 Q0,-4 -12.6,-6.4Z" fill="${REDC}"/><circle cx="0" cy="-7" r="2.4" fill="${REDC}"/>` : ''}<path d="M-12,1 C-14,-2 -15,4 -12,6Z M12,1 C14,-2 15,4 12,6Z" fill="${SKIN}" stroke="${INKC}" stroke-width=".8"/></g>
     <path class="b-tail" fill="${INKC}"/>${v.ribbon ? `<path class="b-rib" fill="${REDC}"/><path class="b-rib2" fill="${REDC}"/>` : ''}`;
    this.q = s => g.querySelector(s); this.render(0);
  }
  render(dt = .016) {
    this.t += dt; const t = this.t, W = this.wind, v = this.v, q = this.q, ph = this.phase, wk = this.walk;
    const bob = Math.abs(Math.sin(ph)) * 3 * wk, sw = Math.sin(ph) * 3 * wk;
    const hipY = -96 + bob, shY = -164 + bob;
    const lift = s => Math.max(0, s) * 10 * wk;
    const legL = `M-16,${hipY} L1,${hipY} L4,${-6 - lift(Math.sin(ph))} L-24,${-4 - lift(Math.sin(ph))}Z`;
    const legR = `M-1,${hipY} L16,${hipY} L24,${-4 - lift(-Math.sin(ph))} L-4,${-6 - lift(-Math.sin(ph))}Z`;
    q('.b-legL').setAttribute('d', legL); q('.b-legR').setAttribute('d', legR);
    const hemW = Math.sin(t * 2.4) * W * 6 + sw;
    const body = `M${-20 + sw * .3},${shY} Q0,${shY - 6} ${20 + sw * .3},${shY} L${23},${hipY + 6} L${25 + hemW},${hipY + v.hem} Q0,${hipY + v.hem + 4} ${-25 + hemW},${hipY + v.hem} L-23,${hipY + 6}Z`;
    q('.b-body').setAttribute('d', body); q('.b-bodyH').setAttribute('d', body);
    q('.b-fold').setAttribute('d', `M${-8 + sw * .3},${shY + 10} Q${-10 + hemW * .5},${hipY - 20} ${-14 + hemW},${hipY + v.hem - 4} M${8 + sw * .3},${shY + 10} Q${10 + hemW * .5},${hipY - 20} ${12 + hemW},${hipY + v.hem - 4} M0,${shY + 4} L0,${hipY - 4}`);
    if (v.armor) { let d = ''; for (const sg of [-1, 1]) for (let k = 0; k < 3; k++) { const y = shY + 2 + k * 9; d += `M${sg * 16 + sw * .3},${y} L${sg * 33 + sw * .3},${y + 4} L${sg * 34 + sw * .3},${y + 12} L${sg * 17 + sw * .3},${y + 9}Z`; } q('.b-sode').setAttribute('d', d); }
    q('.b-obi').setAttribute('d', `M-23,${hipY - 2} L23,${hipY - 2} L23,${hipY + 7} L-23,${hipY + 7}Z`);
    const arm = (s, sg) => `M${sg * 18 + sw * .3},${shY + 2} L${sg * 30 + s * 4},${shY + 40} Q${sg * 34 + s * 6 - W * 6},${shY + 70} ${sg * 22 + s * 3},${shY + 64} L${sg * 12},${shY + 22}Z`;
    q('.b-armL').setAttribute('d', arm(-Math.sin(ph) * wk, -1)); q('.b-armR').setAttribute('d', arm(Math.sin(ph) * wk, 1));
    if (v.mon) q('.b-mon').setAttribute('transform', `translate(${sw * .3},${shY + 20})`);
    if (v.tasuki) q('.b-tas').setAttribute('d', `M-18,${shY + 4} L20,${hipY - 4} M18,${shY + 4} L-20,${hipY - 4}`);
    if (v.sword) { q('.b-scab').setAttribute('d', `M-24,${hipY + 2} L-62,${hipY + 54}`); q('.b-hilt').setAttribute('d', `M-22,${hipY} L-8,${hipY - 18}`); }
    if (v.pack) q('.b-pack').setAttribute('transform', `translate(${sw * .4},${shY + 30})`);
    const hx = sw * .4 + this.look * 3, hy = shY - 18;
    q('.b-head').setAttribute('transform', `translate(${F(hx)},${F(hy)}) rotate(${F(this.look * 8)})`);
    // tail hangs centre, swings with wind
    const tA = this.chain('t', 7, i => 90 - W * 40 + Math.sin(t * 3.4 - i * .8) * (10 + W * 18) * (i / 6 + .2));
    q('.b-tail').setAttribute('d', Rig.prototype.strand.call(this, [hx, hy - 18], tA, 7, 6.5, .6));
    if (v.ribbon) {
      const r1 = this.chain('r', 7, i => 100 - W * 70 + Math.sin(t * 6 - i) * (10 + W * 20) * (i / 6 + .3));
      const r2 = this.chain('r2', 7, i => 80 - W * 50 + Math.sin(t * 5.4 - i * 1.2) * (10 + W * 20) * (i / 6 + .3));
      q('.b-rib').setAttribute('d', Rig.prototype.strand.call(this, [hx + 1, hy - 7], r1, 6.5, 3, 1)); q('.b-rib2').setAttribute('d', Rig.prototype.strand.call(this, [hx - 1, hy - 7], r2, 6, 2.6, .8));
    }
    if (v.cape) {
      const A = this.chain('c', 6, i => 90 - W * 70 + Math.sin(t * 2.4 - i * .7) * (8 + W * 16));
      let L = [-22, shY + 2], R = [22, shY + 2]; const Lp = [L], Rp = [R];
      for (let i = 0; i < 6; i++) { const a = A[i] * D2R; L = [L[0] + Math.cos(a) * 20 - 4, L[1] + Math.sin(a) * 20]; R = [R[0] + Math.cos(a) * 20 + 3, R[1] + Math.sin(a) * 20]; Lp.push(L); Rp.push(R); }
      q('.b-cape').setAttribute('d', 'M' + Lp.map(P2).join('L') + 'L' + Rp.reverse().map(P2).join('L') + 'Z');
    }
    q('.b-sh').setAttribute('transform', `translate(0,0)`);
  }
}
BackRig.prototype.chain = Rig.prototype.chain;

/* ---------- front view (reference sheet) ---------- */
function frontFigure(variant) {
  const v = VAR[variant];
  return `<g>
   <ellipse rx="40" ry="6" fill="#000" opacity=".2"/>
   <path d="M-16,-96 L1,-96 L-4,-6 L-26,-4Z" fill="${v.hakB}"/><path d="M-1,-96 L16,-96 L26,-4 L4,-6Z" fill="${v.hak}"/>
   <path d="M-14,-4 l-14,0 l0,5 l14,0Z M14,-4 l14,0 l0,5 l-14,0Z" fill="${SKIN}" stroke="${INKC}"/>
   <path d="M-18,-164 L-31,-124 Q-36,-96 -24,-98 L-12,-142Z M18,-164 L31,-124 Q36,-96 24,-98 L12,-142Z" fill="${v.sleeve}"/>
   <circle cx="-26" cy="-96" r="4.6" fill="${SKIN}" stroke="${INKC}"/><circle cx="26" cy="-96" r="4.6" fill="${SKIN}" stroke="${INKC}"/>
   <path d="M-20,-164 Q0,-170 20,-164 L23,-90 L26,${-96 + v.hem} L-26,${-96 + v.hem} L-23,-90Z" fill="${v.coat}"/>
   <path d="M-20,-164 Q0,-170 20,-164 L23,-90 L26,${-96 + v.hem} L-26,${-96 + v.hem} L-23,-90Z" fill="url(#hatchW)" opacity=".12"/>
   <path d="M-8,-165 L0,-140 L8,-165" stroke="${SKIN}" stroke-width="3" fill="none"/><path d="M0,-140 L0,-100" stroke="#fff" stroke-opacity=".2"/>
   ${v.armor ? `<path d="M-18,-150 H18 M-19,-142 H19 M-20,-134 H20 M-21,-126 H21" stroke="#fff" stroke-opacity=".32"/><path d="M-30,-166 L-14,-162 L-16,-142 L-34,-146Z M30,-166 L14,-162 L16,-142 L34,-146Z" fill="#0b0b0b" stroke="#fff" stroke-opacity=".45"/>` : ''}
   ${v.tasuki ? `<path d="M-18,-160 L20,-104 M18,-160 L-20,-104" stroke="${REDC}" stroke-width="3"/>` : ''}
   <path d="M-23,-104 H23 V-95 H-23Z" fill="#262626"/>
   ${v.sword ? `<path d="M-14,-102 L-40,-60" stroke="#000" stroke-width="6" stroke-linecap="round"/><path d="M-12,-104 L4,-126" stroke="#111" stroke-width="5" stroke-linecap="round"/>` : ''}
   <rect x="-4.5" y="-176" width="9" height="12" fill="${SKIN}" stroke="${INKC}"/>
   <g transform="translate(0,-186)">${headArt(v).replace('class="h-prof"', 'class="h-prof" opacity="0"').replace('class="h-front" opacity="0"', 'class="h-front"')}</g>
  </g>`;
}

export { ik2, mixPose, withP, gait, drawSeq, headArt, Rig, BackRig, frontFigure, RL, D2R, V2, F, P2, clamp01, lerp, POSE, POSE_DEF, VAR, SKIN, HAND, PALMS, FOOT, INKC, REDC };
