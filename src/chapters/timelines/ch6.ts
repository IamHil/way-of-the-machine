// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R6;

export const chapter6 = {
  rigs() {
    R6 = ['R6a', 'R6b', 'R6c', 'R6c2', 'R6d', 'R6e', 'R6f'].map((id, i) => mkRig(id, i === 3 ? 'traveler' : 'engineer', 6, { wind: .3, v: i === 3 ? { pack: false, coat: '#4a4a4a', hak: '#3a3a3a', hakB: '#5a5a5a', sleeve: '#555' } : {} })); R6.forEach(r => snapPose(r, POSE.ready)); snapPose(R6[6], POSE.study); snapPose(R6[5], POSE.kneel1);
  },
  timeline() {
  const s = $('#ch6'), cam = $('#c6cam'), st = { q: [0, 0, 0, 0, 0, 0] }; let ph = 0;
  const camFor = i => () => { const w = V().w, fx = MOB() ? 520 : 800, c = clamp(fx, w / 2, 1600 - w / 2); return { x: 800 - c - i * 1600, y: 0, scale: 1 }; };
  DRIVE[6] = dt => {
    const [a, b, c, d, e, f] = st.q, t = R6[0].t; const act = [a, b, c, c, d, e, f]; R6.forEach((r, i) => { r.skip = !(act[i] > 0 && act[i] < 1); });
    setPose(R6[0], a < .35 ? withP(POSE.look, { nod: -12 }) : drawSeq(sm(seg(a, .35, .7))));
    setPose(R6[1], a > -1 ? mixPose(POSE.look, POSE.reach, sm(seg(b, .3, .6))) : POSE.stand);
    const ex = c * 3 % 1, side = Math.floor(c * 3) % 2;
    setPose(R6[2], side ? mixPose(POSE.lowGuard, POSE.lowDodge, Math.sin(ex * Math.PI) * .8) : mixPose(POSE.ready, POSE.lunge, Math.sin(ex * Math.PI)));
    setPose(R6[3], side ? mixPose(POSE.ready, POSE.overhead, Math.sin(ex * Math.PI)) : mixPose(POSE.lowGuard, POSE.spin, Math.sin(ex * Math.PI) * .7));
    ph += .0 + (d > 0 && d < 1 ? dt * 6 : 0); setPose(R6[4], d > 0 && d < .95 ? gait(ph, 0) : withP(POSE.stand, { nod: -6 })); placeRig('R6d', 4800 + 250 + sm(d) * 500, 762, 1.5);
    setPose(R6[5], withP(POSE.kneel1, { fU: 80 + Math.sin(t * 8) * 30 * (e > 0 && e < 1 ? 1 : 0), fE: 30 }));
    setPose(R6[6], withP(POSE.study, { nod: 20 + Math.sin(t * .8) * 3 }));
  };
  const tl = sceneTL('ch6');
  camSet(tl, cam, camFor(0));
  gsap.set('.w6s', { opacity: .3 });
  chapCard(tl, s, 0, 1);
  const L = 3.2;
  D.projects.forEach((p, i) => {
    const t = 1.2 + i * L, card = $(`[data-m="${i}"]`, s), env = $('#w6s' + i);
    if (i) camTo(tl, cam, camFor(i), t - .6, .8, 'power2.inOut');
    tl.fromTo(env, { opacity: .3 }, { opacity: 1, duration: .6 }, t);
    const bp = $('.bp', env); if (bp) tl.fromTo(bp, { opacity: 0 }, { opacity: 1, duration: .3 }, t - .2).to(bp, { opacity: 0, duration: .5 }, t + .5);
    tl.fromTo(st.q, { [i]: 0 }, { [i]: 1, duration: L - .4, ease: 'none' }, t);
    reveal(tl, card, t + .4, .45, { x: 60 }); hide(tl, card, t + L - .5, .3, { x: 40 });
  });
  const w = wipe($('.stage', s), '#F3F0E8');
  tl.to(w, { xPercent: 0, duration: .9, ease: 'power2.inOut' }, 1.2 + 6 * L).to({}, { duration: .2 }, 1.2 + 6 * L + .9);
  },
};
