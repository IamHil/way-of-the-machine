// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R3, RS;

export const chapter3 = {
  rigs() {
    R3 = mkRig('R3', 'traveler', 3, { wind: .3, v: { pack: false } }); RS = mkRig('shadowWrap', 'shadow', 3, { wind: .3, shadow: false }); snapPose(R3, POSE.stand); snapPose(RS, POSE.stand);
  },
  timeline() {
  const s = $('#ch3'), cam = $('#c3cam'), n = $$('[data-narr]', s);
  const st = { e: [0, 0, 0, 0, 0], env: 0 }; let ph = 0, lastX = 0, shadowFree = 0;
  const envs = $$('.env3'), threads = $$('.isl-thread');
  DRIVE[3] = dt => {
    let i = st.env; const q = st.e[i]; let p = withP(POSE.stand, {}), x = 430, y = 842, sc = 1.7, flipWalk = 0, opa = 1;
    if (i === 0) { // giant in smoke: walk in, observe, recoil, draw
      x = lerp(220, 430, sm(seg(q, 0, .2))); flipWalk = seg(q, 0, .2) < 1 && q > 0;
      const dodge = withP(POSE.lowDodge, { sw: 0, fU: 40, fE: 30 });
      if (q < .2) p = gait(ph, 0); else if (q < .33) p = withP(POSE.look, {}); else if (q < .5) p = mixPose(POSE.look, dodge, Math.sin(seg(q, .33, .5) * Math.PI)); else if (q < .66) p = drawSeq(sm(seg(q, .5, .66))); else if (q < .8) p = mixPose(POSE.ready, POSE.overhead, sm(seg(q, .66, .8))); else p = mixPose(POSE.overhead, POSE.cut, sm(seg(q, .8, .88)));
    } else if (i === 1) { // memory keeper: walk in, look around, reach for a floating book
      x = lerp(240, 560, sm(seg(q, 0, .25))); flipWalk = q < .25 && q > 0; sc = 1.6;
      if (q < .25) p = gait(ph, 0); else if (q < .55) p = withP(POSE.look, { nod: -14 + Math.sin(q * 30) * 6 }); else p = mixPose(POSE.look, POSE.reach, Math.sin(seg(q, .55, 1) * Math.PI * .5 + (q > .8 ? 0 : 0)));
    } else if (i === 2) { // labyrinth corridor walk, then overhead
      x = 560; flipWalk = q < .55; p = q < .55 ? gait(ph, 0) : withP(POSE.look, {}); opa = 1 - seg(q, .58, .66);
      $('#corrB').setAttribute('transform', `translate(${(-sm(seg(q, 0, .58)) * 1500).toFixed(1)},0)`); $('#corrF').setAttribute('transform', `translate(${(-sm(seg(q, 0, .58)) * 2600).toFixed(1)},0)`);
    } else if (i === 3) { // connector: draw sword, raise it, threads bind the islands
      x = 700; y = 640; sc = 1.15;
      p = q < .3 ? withP(POSE.look, { nod: -10 + Math.sin(q * 20) * 8 }) : (q < .52 ? drawSeq(sm(seg(q, .3, .52))) : q < .66 ? mixPose(POSE.ready, POSE.lunge, Math.sin(seg(q, .52, .66) * Math.PI)) : mixPose(POSE.ready, POSE.raise, sm(seg(q, .66, .78))));
    } else if (i === 4) { // the shadow mirrors, then decides for itself
      x = lerp(380, 520, sm(seg(q, .1, .3))); sc = 1.6; y = 862; flipWalk = q > .1 && q < .3;
      p = q < .1 ? POSE.stand : (q < .3 ? gait(ph, 0) : (q < .5 ? drawSeq(sm(seg(q, .3, .5))) : (q < .66 ? mixPose(POSE.ready, POSE.lowGuard, sm(seg(q, .5, .6))) : (q < .78 ? mixPose(POSE.lowGuard, POSE.spin, Math.sin(seg(q, .66, .78) * Math.PI)) : mixPose(POSE.lowGuard, POSE.lunge, sm(seg(q, .78, .86)))))));
      shadowFree = seg(q, .5, .6);
      const own = q < .7 ? mixPose(POSE.overhead, POSE.slashHigh, (Math.sin(R3.t * 2) + 1) / 2) : mixPose(POSE.overhead, POSE.lowDodge, sm(seg(q, .78, .86)));
      setPose(RS, shadowFree < .01 ? p : mixPose(p, own, shadowFree));
    }
    const dx = x - lastX; lastX = x; if (flipWalk) ph += Math.max(.6, Math.abs(dx)) / 120 * Math.PI * 2;
    setPose(R3, p); placeRig('R3', x, y, sc); $('#R3').setAttribute('opacity', opa.toFixed(2));
  };
  const tl = sceneTL('ch3');
  camSet(tl, cam, () => MOB() ? base(560) : base(800));
  gsap.set(envs.slice(1), { autoAlpha: 0 });
  chapCard(tl, s, 0, 1); narr(tl, n[0], 1.1, 1.3);
  const T0 = 2.6, L = 4.6;
  const switchEnv = (k, at, kind) => {
    if (kind === 'smoke') tl.fromTo('#smokeWipe', { autoAlpha: 0, scale: .3, svgOrigin: '800 450' }, { autoAlpha: 1, scale: 1.4, duration: .45, ease: 'power2.in' }, at - .45).to('#smokeWipe', { autoAlpha: 0, duration: .5 }, at + .05);
    else { draw(tl, '#splash3-mp', at - .5, .45, 'power3.in'); tl.fromTo('#splash3', { opacity: 1 }, { opacity: 0, duration: .5, immediateRender: false }, at + .05); }
    tl.set(envs, { autoAlpha: 0 }, at).set(envs[k], { autoAlpha: 1 }, at).set(st, { env: k }, at);
  };
  D.enemies.forEach((en, i) => {
    const t = T0 + i * L, dos = $(`[data-en="${i + 1}"]`, s), q = { v: 0 };
    if (i > 0) switchEnv(i, t, i % 2 ? 'smoke' : 'splash');
    tl.fromTo(st.e, { [i]: 0 }, { [i]: 1, duration: L - .3, ease: 'none' }, t);
    const enemyG = $(`#en${i + 1}`);
    if (i === 0) { tl.fromTo('#en1', { opacity: 0, scale: .6, y: 120, transformOrigin: '50% 80%' }, { opacity: 1, scale: 1, y: 0, duration: 1.3, ease: 'power3.out' }, t + .5); tl.to('#en1', { scale: 1.12, y: 40, duration: .3, yoyo: true, repeat: 1, ease: 'power2.in' }, t + 1.65); tl.fromTo('#sl3', { autoAlpha: 0 }, { autoAlpha: .7, duration: .2 }, t + 1.6).to('#sl3', { autoAlpha: 0, duration: .4 }, t + 1.9); }
    if (i === 1) { tl.fromTo('#en2', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1 }, t + .3); tl.fromTo('.lib-thread', { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, stagger: .08, duration: .5 }, t + 2.8); }
    if (i === 2) { tl.to('#corr3', { opacity: 0, duration: .5 }, t + 2.6).fromTo('#map3', { opacity: 0, scale: 2.4, svgOrigin: '800 460' }, { opacity: 1, scale: 1, duration: .9, ease: 'power2.out' }, t + 2.6); draw(tl, '#sol3', t + 3.2, 1.1); const pth = $('#sol3'), dot = $('#dot3'); const dp = { k: 0 }; tl.fromTo(dp, { k: 0 }, { k: 1, duration: 1.1, onUpdate: () => { const P2 = pth.getPointAtLength(dp.k * pth.getTotalLength()); dot.setAttribute('cx', P2.x); dot.setAttribute('cy', P2.y); } }, t + 3.2); }
    if (i === 3) { tl.fromTo('#en4', { opacity: 0, scale: .7, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 1 }, t + .3); threads.forEach(th => th.setAttribute('d', th.getAttribute('d').replace('__X__', 712).replace('__Y__', 330))); tl.fromTo(threads, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, stagger: .12, duration: .5 }, t + 3.3); }
    if (i === 4) { tl.fromTo('#arms5', { opacity: 0, scale: .6, svgOrigin: '0 0' }, { opacity: 1, scale: .95, duration: .6 }, t + 2.4); tl.to(['#shadowWrap', '#arms5'], { opacity: .4, duration: .4 }, t + 2.0).to(['#shadowWrap', '#arms5'], { opacity: 1, duration: .4 }, t + L - .7); }
    reveal(tl, dos, t + 2.0, .5, { x: 70 });
    tl.fromTo($('.d-name', dos), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .5, ease: 'power3.out' }, t + 2.1);
    tl.fromTo($('.d-status', dos), { scale: 2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .25, ease: 'back.out(3)' }, t + 3.2);
    if (enemyG && i !== 2 && i !== 4) tl.to(enemyG, { opacity: .6, x: -240, duration: .5 }, t + 2.0);
    hide(tl, dos, t + L - .7, .4, { x: 50 });
    draw(tl, '#slash3-mp', t + L - 1.1, .3, 'power3.in'); tl.fromTo('#slash3', { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, t + L - .75).set('#slash3-mp', { attr: { 'stroke-dashoffset': 1 } }, t + L - .4).set('#slash3', { visibility: 'hidden', opacity: 1 }, t + L - .4);
  });
  const tE = T0 + 5 * L;
  narr(tl, n[1], tE - .2, 1.5);
  tl.to('#fade3', { opacity: 1, duration: .7 }, tE + 1.4).to({}, { duration: .3 }, tE + 2.1);
  },
};
