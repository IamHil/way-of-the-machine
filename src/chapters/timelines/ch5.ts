// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R5, R5b;

export const chapter5 = {
  rigs() {
    R5 = mkRig('R5', 'warrior', 5, { wind: .3 }); R5b = mkRig('R5b', 'engineer', 5, { wind: .05 }); snapPose(R5b, POSE.type);
  },
  timeline() {
  const s = $('#ch5'), cam = $('#c5cam'), n = $$('[data-narr]', s), st = { x: 260, up: 0, op: 1 }; let ph = 0, lastX = 260;
  DRIVE[5] = dt => {
    const dx = st.x - lastX; lastX = st.x; ph += dx / 120 * Math.PI * 2;
    const p = Math.abs(dx) > .05 ? gait(ph, 0) : withP(POSE.stand, { nod: -20 * st.up, lean: -3 * st.up });
    setPose(R5, p); placeRig('R5', st.x, 870, 1.4); $('#R5').setAttribute('opacity', st.op.toFixed(2));
    setPose(R5b, withP(POSE.type, { fE: 50 + Math.sin(R5b.t * 13) * 6, bE: 58 + Math.cos(R5b.t * 12) * 6 }));
  };
  const tl = sceneTL('ch5');
  camSet(tl, cam, () => base(MOB() ? 700 : 800));
  chapCard(tl, s, 0, 1);
  narr(tl, n[0], 1.1, 1.5);
  tl.to(st, { x: 600, duration: 2.4 }, 1.2);
  tl.to('.circ5', { attr: { 'stroke-dashoffset': 0 }, stagger: .05, duration: .6 }, 1.6);
  tl.to(st, { up: 1, duration: .6 }, 3.6);
  narr(tl, n[1], 3.8, 1.5);
  tl.to('#doorL', { scaleX: .06, transformOrigin: '0% 50%', duration: 1.8, ease: 'power2.inOut' }, 4.4).to('#doorR', { scaleX: .06, transformOrigin: '100% 50%', duration: 1.8, ease: 'power2.inOut' }, 4.4);
  tl.to(st, { up: 0, duration: .3 }, 5.8).to(st, { x: 800, op: 0, duration: 1.2 }, 6);
  camTo(tl, cam, () => zoomAt(800, 590, 7, MOB() ? 700 : 800), 6.6, 1.4, 'power2.in');
  tl.to('#inside5', { opacity: 1, duration: .3 }, 7.8);
  camTo(tl, cam, () => MOB() ? base(420) : base(800), 8.1, 1.2, 'power2.out');
  reveal(tl, '#dojoHead', 9, .5, { y: 30 });
  const sc = $$('.scroll', s);
  sc.forEach((el, i) => { const t = 9.8 + i * 1.45; tl.fromTo(el, { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)' }, { autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: .55, ease: 'power2.out' }, t); if (i < sc.length - 1) tl.to(el, { autoAlpha: 0, y: -30, duration: .3 }, t + 1.3); });
  const tC = 9.8 + sc.length * 1.45;
  tl.fromTo('#chips5 span', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: .04, duration: .2 }, tC);
  tl.to(['#chips5', sc[sc.length - 1], '#dojoHead'], { autoAlpha: 0, duration: .4 }, tC + 1.2);
  narr(tl, n[2], tC + 1.4, 1.8);
  const w = wipe($('.stage', s), '#080808');
  tl.to(w, { xPercent: 0, duration: .8, ease: 'power2.inOut' }, tC + 3.4).to({}, { duration: .2 }, tC + 4.2);
  },
};
