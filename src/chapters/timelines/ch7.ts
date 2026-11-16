// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R7;

export const chapter7 = {
  rigs() {
    R7 = mkRig('R7', 'engineer', 7, { wind: .3 }); snapPose(R7, POSE.stand);
  },
  timeline() {
  const s = $('#ch7'), cam = $('#c7cam'), n = $$('[data-narr]', s), st = { k: 0, rem: 0, kn: 0 };
  const sword = $('#sword7');
  linkInset(R7, '#in7a', 'engineer', J => V2.lerp(J.WF, J.WB, .5), 4.2); linkInset(R7, '#in7b', 'engineer', J => [J.Hc[0] + 3, J.Hc[1] + 2], 5.2);
  [...$$('#in7a .r-scab, #in7a .r-scabH, #in7a .r-hiltS, #in7a .r-hiltSH, #in7a .r-tsubaS, #in7b .r-scab, #in7b .r-scabH, #in7b .r-hiltS, #in7b .r-hiltSH, #in7b .r-tsubaS')].forEach(x => x.style.visibility = 'hidden');
  DRIVE[7] = dt => {
    const k = st.k, i = Math.floor(k), f = k - i;
    const x = 640 + k * 12, y = 900 - 26 * Math.min(12, i + (f > .5 ? 1 : 0)) - (f > .5 ? 0 : Math.sin(f * Math.PI * 2) * 4);
    let p = k > 0 && k < 11.95 ? gait(k * Math.PI, 0) : POSE.stand;
    if (st.rem > 0) { // reach to the hilt, lift the sword away, lay it down
      const reachHilt = withP(POSE.stand, { lean: 10, nod: 16, fU: 30, fE: 40 });
      p = st.rem < .5 ? mixPose(POSE.stand, reachHilt, sm(st.rem * 2)) : mixPose(reachHilt, withP(POSE.kneel1, { fU: 70, fE: 10 }), sm((st.rem - .5) * 2));
    }
    R7.setSword(st.rem < .35);
    if (st.kn > 0) p = st.kn < .4 ? mixPose(withP(POSE.kneel1, { fU: 70, fE: 10 }), withP(POSE.seiza, { sw: 0 }), sm(st.kn / .4)) : st.kn < .7 ? mixPose(withP(POSE.seiza, { sw: 0 }), POSE.pray, sm((st.kn - .4) / .3)) : mixPose(POSE.pray, withP(POSE.bow, { pray: .7, eyes: 1 }), sm((st.kn - .7) / .3));
    setPose(R7, p); placeRig('R7', st.rem > 0 || st.kn > 0 ? 784 : x, st.rem > 0 || st.kn > 0 ? 588 : y, .95);
    if (st.rem >= .35 && R7.J) { const W = R7.J.WF, wx = 784 + W[0] * .95, wy = 588 + W[1] * .95; const g = sm(seg(st.rem, .55, 1)); sword.setAttribute('opacity', 1); sword.setAttribute('transform', `translate(${lerp(wx, 830, g).toFixed(1)},${lerp(wy, 584, g).toFixed(1)}) rotate(${lerp(-60, 0, g).toFixed(1)}) scale(.9)`); }
    else sword.setAttribute('opacity', 0);
  };
  const tl = sceneTL('ch7');
  camSet(tl, cam, () => zoomAt(800, 600, MOB() ? 1.8 : 1.7));
  chapCard(tl, s, 0, 1);
  tl.fromTo('#sun7', { y: 360 }, { y: -40, duration: 10, ease: 'power1.out' }, .4);
  tl.to(st, { k: 12, duration: 3.6 }, 1);
  narr(tl, n[0], 2.2, 1.8);
  tl.to(st, { rem: 1, duration: 1.6 }, 4.8);
  tl.to(st, { kn: .7, duration: 1.6, ease: 'power1.inOut' }, 6.5).to(st, { kn: 1, duration: 1.2, ease: 'power1.inOut' }, 9.6);
  popInset(tl, '#in7a', 7.9, 9.5, 2); popInset(tl, '#in7b', 8.2, 9.5, -2);
  tl.add(() => Sound.bell(), 7.8);
  camTo(tl, cam, () => base(800), 4.8, 6, 'sine.inOut');
  narr(tl, n[1], 9.7, 2);
  tl.to({}, { duration: .6 }, 11.9);
  },
};
