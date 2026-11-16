// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R8, R8b;

export const chapter8 = {
  rigs() {
    R8 = mkRig('R8', 'master', 8, { wind: .6 }); R8b = mkRig('R8b', 'master', 8, { back: true, wind: .7 }); snapPose(R8, withP(POSE.stand, { nod: -4 }));
    staticHooks.push(() => $('#back8').setAttribute('opacity', 0));
  },
  timeline() {
  const s = $('#ch8'), cam = $('#c8cam'), st = { look: 0 };
  DRIVE[8] = () => { setPose(R8, withP(POSE.stand, { nod: -4 - st.look * 4, lean: 1 })); R8b.look = Math.sin(R8b.t * .4) * .3; };
  const tl = sceneTL('ch8');
  camSet(tl, cam, () => fit({ x: 250, y: 200, w: 460, h: 300 }));
  chapCard(tl, s, 0, 1);
  camTo(tl, cam, () => MOB() ? fit({ x: 200, y: 100, w: 700, h: 800 }) : base(800), 1, 2.6, 'power2.inOut');
  draw(tl, '#b8-mp', 2.6, 1.1);
  camTo(tl, cam, () => zoomAt(430, 330, 2.2), 3.8, 1.2, 'power2.in');
  tl.to('#side8', { opacity: 0, duration: .3 }, 4.8).to('#back8', { opacity: 1, duration: .4 }, 4.8);
  camTo(tl, cam, () => MOB() ? base(760) : base(800), 4.9, 1.4, 'power2.out');
  tl.fromTo('#finale span', { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, stagger: .3, duration: .6, ease: 'power3.out' }, 6);
  reveal(tl, '#finaleSub', 6.9, .5, { y: 20 });
  tl.to('#finaleSub', { autoAlpha: 0, duration: .3 }, 8.4);
  tl.to('#finale', { y: () => -innerHeight * (MOB() ? .04 : .12), scale: MOB() ? .78 : .62, transformOrigin: '50% 0%', duration: .7 }, 8.4);
  reveal(tl, '#contact', 8.7, .6, { y: 60 });
  tl.to({}, { duration: 2 }, 9.4);
  },
};
