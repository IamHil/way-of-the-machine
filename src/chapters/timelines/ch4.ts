// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R4;

export const chapter4 = {
  rigs() {
    R4 = ['R4a', 'R4b', 'R4c', 'R4d', 'R4e', 'R4f'].map(id => mkRig(id, 'learner', 4, { wind: id === 'R4f' ? .7 : .2 })); R4.forEach(r => snapPose(r, POSE.ready)); snapPose(R4[2], POSE.study); snapPose(R4[3], POSE.type);
  },
  timeline() {
  const s = $('#ch4'), cam = $('#c4cam'), n = $$('[data-narr]', s), P = SCN.P4, st = { p: [0, 0, 0, 0, 0, 0] };
  DRIVE[4] = dt => {
    const [a, b, c, d, e, f] = st.p, t = R4[0].t;
    // A kata
    R4.forEach((r, i) => { r.skip = !(st.p[i] > 0 && st.p[i] < 1); });
    const kata = [POSE.lowGuard, POSE.overhead, POSE.cut, POSE.spin, POSE.lunge, POSE.lowGuard], kp = Math.min(.999, Math.max(0, (a - .22) / .78)) * (kata.length - 1), ki = Math.floor(kp);
    setPose(R4[0], a < .22 ? mixPose(drawSeq(sm(a / .18)), POSE.lowGuard, sm(seg(a, .18, .22))) : mixPose(kata[ki], kata[ki + 1], sm(sm(kp - ki))));
    // B bamboo cut
    setPose(R4[1], b < .4 ? mixPose(POSE.ready, POSE.raise, sm(seg(b, .1, .4))) : mixPose(POSE.raise, POSE.cut, sm(seg(b, .45, .55))));
    $('#cutTop').setAttribute('transform', b > .55 ? `translate(${(seg(b, .55, .9) * 50).toFixed(1)},${(seg(b, .55, .9) * 80).toFixed(1)}) rotate(${(seg(b, .55, .9) * 28).toFixed(1)} 420 262)` : '');
    // C ancient diagrams
    setPose(R4[2], withP(POSE.study, { fU: 40 + Math.sin(t * 1.2) * 6 + c * 20, nod: 18 + Math.sin(t * .7) * 3 - (c > .5 ? 22 * sm(seg(c, .5, .7)) : 0) }));
    // D late nights at the laptop
    setPose(R4[3], withP(POSE.type, { fE: 50 + Math.sin(t * 14) * 6, bE: 58 + Math.cos(t * 13) * 6, nod: 16 + Math.sin(t * .8) * 2 }));
    // E fall, then rise
    setPose(R4[4], e < .25 ? mixPose(POSE.ready, POSE.overhead, sm(e / .25)) : e < .42 ? mixPose(POSE.overhead, POSE.lowDodge, sm(seg(e, .25, .42))) : e < .62 ? mixPose(POSE.lowDodge, withP(POSE.kneel1, { sw: 1, swA: 60 }), sm(seg(e, .45, .62))) : e < .8 ? mixPose(withP(POSE.kneel1, { sw: 1, swA: 60 }), POSE.ready, sm(seg(e, .62, .8))) : mixPose(POSE.ready, POSE.cut, sm(seg(e, .85, .95))));
    // F under the waterfall
    setPose(R4[5], f < .5 ? mixPose(POSE.ready, POSE.lowGuard, sm(f * 2)) : mixPose(POSE.lowGuard, POSE.overhead, (Math.sin((f - .5) * Math.PI * 4 - Math.PI / 2) + 1) / 2));
  };
  const tl = sceneTL('ch4');
  const page = () => fit({ x: 0, y: 0, w: 1600, h: 1840 }, .94);
  camSet(tl, cam, page);
  chapCard(tl, s, 0, 1);
  const STEP = 2.5;
  P.forEach((p, i) => {
    const t = 1.6 + i * STEP, un = $(`[data-un="${i + 1}"]`, s);
    camTo(tl, cam, () => fit(p, MOB() ? 1.0 : .93), t, .9, 'power2.inOut');
    tl.fromTo(st.p, { [i]: 0 }, { [i]: 1, duration: STEP - .2, ease: 'none' }, t + .5);
    tl.fromTo(un, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: .35, ease: 'power3.out' }, t + .9);
    tl.fromTo($('.u-seal', un), { scale: 2.6, rotation: -40 }, { scale: 1, rotation: 0, duration: .3, ease: 'back.out(3)' }, t + 1.05);
    hide(tl, un, t + 2.2, .25, { y: 40 });
    if (i === 4) { tl.fromTo('#err5', { opacity: 0, scale: 1.6, svgOrigin: '520 170' }, { opacity: 1, scale: 1, duration: .2 }, t + .5 + STEP * .38).to('#err5', { opacity: 0, duration: .2 }, t + .5 + STEP * .62).fromTo('#again5', { opacity: 0 }, { opacity: 1, duration: .3 }, t + .5 + STEP * .66); }
  });
  const tE = 1.6 + 6 * STEP;
  camTo(tl, cam, page, tE, 1.2);
  narr(tl, n[0], tE + .3, 1.3); narr(tl, n[1], tE + 1.7, 1.6);
  reveal(tl, '#arsenal', tE + 3.6, .5, { y: 60 });
  tl.fromTo('#arGrid > div', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: .15, duration: .3 }, tE + 3.9);
  const w = wipe($('.stage', s), '#080808');
  tl.to(w, { xPercent: 0, duration: .9, ease: 'power2.inOut' }, tE + 6).to({}, { duration: .2 }, tE + 6.9);
  },
};
