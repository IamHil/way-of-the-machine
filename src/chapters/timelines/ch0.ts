// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R0;

export const chapter0 = {
  rigs() {
    R0 = mkRig('R0', 'traveler', 0, { back: true, wind: .55 });
  },
  timeline() {
  const s = $('#ch0'), cam = $('#c0cam'), st = { w: 0 };
  gsap.set('.title .t-line', { yPercent: 105, autoAlpha: 0 }); gsap.set(['.subtitle', '.who', '#vj0', '#cue', '.kicker'], { autoAlpha: 0 }); gsap.set('#R0', { opacity: 0 });
  gsap.timeline({ delay: 1.1 })
    .to('#b0-mp', { attr: { 'stroke-dashoffset': 0 }, duration: 2.4, ease: 'power2.inOut', onStart: () => { $('#b0').style.visibility = ''; }, onComplete: () => $('#b0').removeAttribute('mask') })
    .to('#mtA0', { opacity: 1, duration: 1.6 }, '-=1.2').to('#sun0', { opacity: 1, duration: 2 }, '-=1').to('#mtB0', { opacity: 1, duration: 1.4 }, '-=1.6')
    .to('#ledge0', { opacity: 1, duration: 1 }, '-=1').to('#R0', { opacity: 1, duration: 1.2 }, '-=.8')
    .to('.kicker', { autoAlpha: 1, duration: .6 }, '-=.8').to('.title .t-line', { yPercent: 0, autoAlpha: 1, duration: 1, stagger: .14, ease: 'power3.out' }, '<')
    .to(['.subtitle', '.who', '#vj0'], { autoAlpha: 1, duration: .8, stagger: .12 }, '-=.5').to('#cue', { autoAlpha: 1, duration: .6 }, '-=.2');
  DRIVE[0] = () => { const p = st.w; R0.walk = p > .002 && p < .998 ? 1 : 0; R0.phase = p * 30; placeRig('R0', lerp(1040, 1060, sm(p)), lerp(828, 590, sm(p)), lerp(2.3, .42, sm(p))); R0.wind = .55; };
  const tl = sceneTL('ch0');
  camSet(tl, cam, () => base(MOB() ? 1000 : 800));
  tl.to('#t0', { autoAlpha: 0, y: -80, duration: 1.2 }, 0).to(['#vj0', '#cue'], { autoAlpha: 0, duration: .8 }, 0);
  camTo(tl, cam, () => zoomAt(1040, 560, 1.45, MOB() ? 1000 : 800), .2, 2.6, 'power1.inOut');
  tl.to(st, { w: 1, duration: 4.6, ease: 'none' }, 2.6);
  camTo(tl, cam, () => zoomAt(1060, 500, 1.15, MOB() ? 1000 : 800), 2.8, 4.4, 'power1.inOut');
  draw(tl, '#w0-mp', 6.6, .7, 'power2.in'); draw(tl, '#w0b-mp', 6.9, .7, 'power2.in'); tl.to('#flash0', { attr: { fill: '#B5121B' }, opacity: 1, duration: .4 }, 7.4).to('#flash0', { attr: { fill: '#F3F0E8' }, duration: .6 }, 7.9);
  tl.to({}, { duration: .4 }, 8.5);
  },
};
