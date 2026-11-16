// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R2;

export const chapter2 = {
  rigs() {
    R2 = mkRig('R2', 'traveler', 2, { wind: .35 });
    staticHooks.push(() => { snapPose(R2, gait(.9, 0)); $('#R2').setAttribute('transform', `translate(900,${SCN.interp(SCN.walk2, 900)})`); });
  },
  timeline() {
  const s = $('#ch2'), n = $$('[data-narr]', s), layers = $$('#c2cam > g[data-f]').map(g => ({ g, f: +g.dataset.f }));
  linkInset(R2, '#in2a', 'traveler', J => [ (J.AF[0] + J.AB[0]) / 2, -20 ], 3.0);
  linkInset(R2, '#in2b', 'traveler', J => J.Hc, 4.6);
  const st = { u: 0 }; let ph = 0, lastWx = 300, k = 0, mv = 0, look = { yaw: 0, nod: 0 }, lastMode = '';
  const P = SCN.path2;
  function at(u) { for (let i = 0; i < P.length - 1; i++) if (u <= P[i + 1][0]) { const a = P[i], b = P[i + 1], t = (u - a[0]) / (b[0] - a[0]); return { wx: lerp(a[1], b[1], t), k: b[2], look: a[1] === b[1] ? b[3] : 0 }; } const L = P[P.length - 1]; return { wx: L[1], k: L[2], look: L[3] }; }
  DRIVE[2] = dt => {
    const q = at(st.u), wx = q.wx, dx = wx - lastWx; lastWx = wx; k = ease(k, q.k, .08);
    ph += dx / lerp(120, 190, k) * Math.PI * 2; mv = ease(mv, Math.abs(dx) > .05 ? 1 : 0, .15);
    look.yaw = ease(look.yaw, q.look === 'cam' ? 1 : 0, .1); look.nod = ease(look.nod, q.look === 'up' ? -18 : q.look === 'far' ? -4 : 0, .08);
    const p = mixPose(withP(POSE.stand, { nod: look.nod, yaw: look.yaw, lean: look.nod < -5 ? -3 : 2 }), gait(ph, k), mv);
    if (mv > .5) Sound.step();
    setPose(R2, p); R2.speed = Math.min(1, Math.abs(dx) / Math.max(dt, .001) / 400); R2.wind = wx > 3500 && wx < 5000 ? .7 : .35;
    const mob = MOB(), sx = mob ? 800 : 620, camX = clamp(wx - sx, 0, SCN.CAM2);
    layers.forEach(L => L.g.setAttribute('transform', `translate(${(-camX * L.f).toFixed(1)},0)`));
    $('#R2').setAttribute('transform', `translate(${wx.toFixed(1)},${SCN.interp(SCN.walk2, wx).toFixed(1)})`);
    $('#sun2').setAttribute('cx', (1180 - camX * .05).toFixed(1));
    $('#valley2').setAttribute('opacity', clamp01((wx - 6200) / 300).toFixed(2));
    const m = wx < 1600 ? 'snow' : (wx > 3500 && wx < 5100 ? 'rain' : 'dust');
    if (m !== lastMode && state.current === 2) { FX.set(m, 'dark'); Sound.mix(m === 'rain' ? { rain: .7, wind: .3, drone: .2 } : (wx > 1500 && wx < 2700 ? { river: .7, wind: .3, drone: .2 } : MIX[2])); } lastMode = m;
  };
  s._enter = () => { lastMode = ''; };
  const tl = sceneTL('ch2');
  chapCard(tl, s, 0, .9);
  tl.fromTo(st, { u: 0 }, { u: 1, duration: 11, ease: 'none' }, .6);
  narr(tl, n[0], 1.1, 1.4);
  popInset(tl, '#in2a', 1.4, 2.9, -2);
  reveal(tl, '#ms1', 3.0, .4, { x: 60 }); hide(tl, '#ms1', 4.6);
  popInset(tl, '#in2b', 5.3, 6.7, 2);
  reveal(tl, '#ms2', 7.0, .4, { x: -60 }); hide(tl, '#ms2', 8.8);
  narr(tl, n[1], 9.8, 1.6);
  tl.to({}, { duration: .4 }, 11.6);
  },
};
