// @ts-nocheck — GSAP timeline choreography (imperative); see engine.ts for the helpers.
import { gsap, $, $$, mkRig, linkInset, setPose, snapPose, ease, seg, sm, Sound, FX, MIX, V, fit, base, zoomAt, MOB, clamp, camTo, camSet, sceneTL, chapCard, narr, reveal, hide, draw, popInset, wipe, placeRig, DRIVE, state, staticHooks } from '../../engine/engine';
import { POSE, withP, mixPose, gait, drawSeq, lerp, clamp01, V2 } from '../../art/rig';
import { SCN } from '../../art/scenes';
import { DATA as D } from '../../content/data';

let R1;

export const chapter1 = {
  rigs() {
    R1 = mkRig('R1', 'student', 1, { wind: .04 }); snapPose(R1, POSE.study);
  },
  timeline() {
  const s = $('#ch1'), cam = $('#c1cam'), n = $$('[data-narr]', s);
  linkInset(R1, '#in1a', 'student', J => [J.Hc[0] + 3, J.Hc[1] + 4], 4.4); linkInset(R1, '#in1b', 'student', J => J.WF, 3.2);
  const st = { write: 0, lap: 0, look: 0, up: 0, reach: 0, x: 980, walk: 0, lid: 0 }; let ph = 0, lastX = 980, carry = false;
  const reachDown = withP(POSE.stand, { lean: 38, nod: 14, fT: 34, fK: 52, bT: 4, bK: 30, fU: 60, fE: 4, bU: 20, bE: 20 });
  DRIVE[1] = dt => {
    let p;
    if (st.up < .001) { p = withP(POSE.study, {}); const w = st.write; p.fE = POSE.study.fE + Math.sin(R1.t * 9) * 8 * w; p.fU = POSE.study.fU + Math.sin(R1.t * 4.5) * 4 * w; p.nod = lerp(20, 8, st.lap) + lerp(0, -30, st.look); p.lean = lerp(14, 10, st.lap) - st.look * 10; }
    else if (st.up < .5) p = mixPose(POSE.study, POSE.kneel1, sm(st.up * 2)); else p = mixPose(POSE.kneel1, POSE.stand, sm((st.up - .5) * 2));
    if (st.reach > 0) p = mixPose(p, reachDown, Math.sin(st.reach * Math.PI));
    const dx = st.x - lastX; lastX = st.x;
    if (Math.abs(dx) > .05) { ph += dx / 120 * Math.PI * 2; p = mixPose(p, gait(ph, 0), Math.min(1, st.walk + .9)); Sound.step(); }
    setPose(R1, p); placeRig('R1', st.x, 700, 1.5);
    if (st.reach > .5 && !carry) carry = true; if (st.reach < .5 && st.x < 1400) carry = false;
    const b = $('#bundle1'); if (carry && R1.J) { const W = R1.J.WF; b.setAttribute('transform', `translate(${(st.x + W[0] * 1.5).toFixed(1)},${(700 + W[1] * 1.5 + 36).toFixed(1)})`); } else b.setAttribute('transform', 'translate(1560,700)');
    $('#lid1').setAttribute('transform', `scale(1,${(1 - st.lid * .95).toFixed(3)})`);
  };
  // typing code lines in the laptop inset
  const code = ['def answer(question):', '    context = learn(question)', '    while not understood:', '        context += curiosity', '    return build(context)'];
  $('#codeLines').innerHTML = code.map((c, i) => `<text x="16" y="${34 + i * 30}" font-family="ui-monospace,Menlo,monospace" font-size="15" fill="${i === 3 ? '#ff4a52' : '#dcdcdc'}" class="cl">${c}</text>`).join('');
  const tl = sceneTL('ch1');
  camSet(tl, cam, () => fit({ x: 0, y: 70, w: 1150, h: 830 }));
  chapCard(tl, s, 0, 1);
  tl.fromTo('#fg1', { x: 380 }, { x: -620, duration: 6 }, .3);
  camTo(tl, cam, () => fit({ x: 520, y: 70, w: 1150, h: 830 }), .8, 3, 'sine.inOut');
  narr(tl, n[0], 1.2, 1.6);
  tl.to(st, { write: 1, duration: .6 }, 3.4);
  camTo(tl, cam, () => fit({ x: 800, y: 380, w: 680, h: 360 }), 3.8, 1.6, 'power2.inOut');
  popInset(tl, '#in1a', 5, 8.7, 2); popInset(tl, '#in1b', 5.3, 8.7, -2);
  narr(tl, n[1], 5.2, 1.6);
  tl.to(st, { lap: 1, write: .3, duration: .5 }, 6.6); popInset(tl, '#in1c', 6.8, 8.7, -1.5);
  tl.fromTo('#codeLines .cl', { opacity: 0 }, { opacity: 1, stagger: .2, duration: .05 }, 6.9);
  narr(tl, n[2], 7.2, 1.6);
  tl.to(st, { lap: 0, look: 1, write: 0, duration: .6 }, 8.4);
  tl.to('#fade1', { opacity: .94, duration: .7 }, 9);
  reveal(tl, '#name1', 9.3, .6, { x: -60 });
  tl.fromTo('#name1 .nr-name', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .7, ease: 'power3.out' }, 9.5);
  tl.fromTo('#name1 .nr-seal', { scale: 2.4, autoAlpha: 0, rotation: -30 }, { scale: 1, autoAlpha: 1, rotation: 6, duration: .3, ease: 'back.out(3)' }, 10.1);
  tl.fromTo('#name1 .edu > div', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: .15, duration: .3 }, 10.2);
  hide(tl, '#name1', 12.2, .4, { x: 60 }); tl.to('#fade1', { opacity: 0, duration: .6 }, 12.2);
  tl.to('#bookCover', { opacity: 1, duration: .3 }, 12.8).to(st, { lid: 1, look: 0, duration: .5 }, 12.8);
  tl.to(st, { up: 1, duration: 1.3, ease: 'power1.inOut' }, 13.3);
  camTo(tl, cam, () => fit({ x: 900, y: 300, w: 900, h: 540 }), 13.3, 1.3);
  tl.to(st, { x: 1500, duration: 1.2 }, 14.7);
  tl.to(st, { reach: 1, duration: .9 }, 15.9);
  camTo(tl, cam, () => fit({ x: 1900, y: 250, w: 900, h: 540 }), 16.8, 2.8);
  tl.to(st, { x: 2520, duration: 2.8 }, 16.8);
  tl.to('#fade1', { attr: { fill: '#ffffff' }, opacity: 1, duration: .7 }, 19.3).to({}, { duration: .3 }, 20);
  },
};
