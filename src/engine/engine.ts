// @ts-nocheck — imperative animation core (DOM + GSAP); typed loosely on purpose.
/* ============================================================
   THE WAY OF THE MACHINE — motion engine
   One clock (gsap.ticker) drives Lenis smooth scroll, ScrollTrigger,
   the particle canvas and every rigged character, so nothing drifts
   out of sync. React renders the page; this file only animates it.
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Rig, BackRig, clamp01 } from "../art/rig";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const RM = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const STATIC = RM;

/* ---------- tiny store: which chapter is on screen (React subscribes) ---------- */
const listeners = new Set<() => void>();
export const state = { current: 0, sound: false };
export const store = {
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  get() { return state.current; },
  set(i) { if (state.current !== i) { state.current = i; listeners.forEach((f) => f()); } },
};

/* ---------- rigs ---------- */
export const RIGS = {}, DRIVE = {};
export function mkRig(id, variant, scene, opt = {}) {
  const g = $("#" + id);
  const r = opt.back ? new BackRig(g, variant, opt) : new Rig(g, variant, opt);
  (RIGS[scene] = RIGS[scene] || []).push(r);
  return r;
}
export function linkInset(main, sel, variant, focus, s, opt = {}) {
  const ic = $(sel + " .ic");
  const c = new Rig(ic, variant, Object.assign({ shadow: false }, opt));
  main.links.push(c);
  c.onRender = (r) => { const p = focus(r.J); ic.setAttribute("transform", `translate(${(150 - p[0] * s).toFixed(1)},${(95 - p[1] * s).toFixed(1)}) scale(${s})`); };
  return c;
}
/* poses are targets: rigs ease toward them every frame (liquid motion) */
export const setPose = (r, p) => { r.target = Object.assign({}, p); };
export const snapPose = (r, p) => { r.target = Object.assign({}, p); r.pose = Object.assign({}, p); };
export const ease = (a, b, k = 0.12) => a + (b - a) * k;
export const seg = (p, a, b) => clamp01((p - a) / (b - a));
export const sm = (t) => t * t * (3 - 2 * t);

/* ---------- sound (synthesised in the browser, off by default, never autoplays) ---------- */
export const Sound = (() => {
  let ctx, master, ch = {}, on = false, want = { wind: 0.5, rain: 0, river: 0, drone: 0.3 };
  function noiseBuf() { const b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = (l + 0.02 * w) / 1.02; d[i] = w * 0.5 + l * 3; } return b; }
  function nn(type, f, q) { const s = ctx.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(master); s.start(); return { g, fl }; }
  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    ch.wind = nn("bandpass", 420, 0.8); const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.09; lg.gain.value = 260; lfo.connect(lg).connect(ch.wind.fl.frequency); lfo.start();
    ch.rain = nn("highpass", 2600, 0.3); ch.river = nn("lowpass", 520, 0.5);
    const g = ctx.createGain(); g.gain.value = 0; g.connect(master);
    [55, 82.4, 110.3].forEach((f, i) => { const o = ctx.createOscillator(); o.type = i ? "sine" : "triangle"; o.frequency.value = f; const og = ctx.createGain(); og.gain.value = i ? 0.18 : 0.3; o.connect(og).connect(g); o.start(); });
    ch.drone = { g };
  }
  function apply() { if (!ctx) return; const t = ctx.currentTime; for (const k in ch) ch[k].g.gain.setTargetAtTime(on ? (want[k] || 0) * (k === "drone" ? 0.12 : 0.35) : 0, t, 0.8); master.gain.setTargetAtTime(on ? 0.9 : 0, t, 0.4); }
  function bell() { if (!ctx || !on) return; const t = ctx.currentTime; [392, 784, 1177, 1569].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.12 / (i + 1), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 4 - i * 0.6); o.connect(g).connect(master); o.start(t); o.stop(t + 4.2); }); }
  let lastSw = 0, lastStep = 0;
  function swish() { if (!ctx || !on) return; const now = performance.now(); if (now - lastSw < 350) return; lastSw = now; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noiseBuf(); const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 2; f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(5200, t + 0.25); const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 0.4); }
  function step() { if (!ctx || !on) return; const now = performance.now(); if (now - lastStep < 180) return; lastStep = now; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noiseBuf(); const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 380; const g = ctx.createGain(); g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12); s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 0.15); }
  return {
    toggle() { if (!ctx) { try { init(); } catch (_) { return false; } } on = !on; if (on && ctx.state === "suspended") ctx.resume(); apply(); return on; },
    mix(m) { want = Object.assign({ wind: 0, rain: 0, river: 0, drone: 0 }, m); apply(); }, bell, swish, step,
  };
})();
export const MIX = [{ wind: 0.7, drone: 0.5 }, { wind: 0.1, drone: 0.2 }, { wind: 0.6, river: 0.3, drone: 0.2 }, { wind: 0.5, drone: 0.9 }, { wind: 0.3, drone: 0.3 }, { wind: 0.3, drone: 0.6 }, { wind: 0.3, drone: 0.7 }, { wind: 0.5, drone: 0.4 }, { wind: 0.8, drone: 0.5 }];

/* ---------- particles (snow · rain · dust · petals · embers · ash) on one canvas ---------- */
export const FX = (() => {
  let cv, cx, W = 0, H = 0, D2 = 1, mode = "none", parts = [], tone = "light", tt = 0;
  const conf = { snow: 130, rain: 260, dust: 60, petals: 46, embers: 70, ash: 110, none: 0 };
  function size() { if (!cv) return; D2 = Math.min(1.5, devicePixelRatio || 1); W = cv.width = innerWidth * D2; H = cv.height = innerHeight * D2; }
  function spawn(init) {
    const p = { x: Math.random() * W, y: init ? Math.random() * H : -20 * D2, r: 1, vx: 0, vy: 1, a: 1, rot: Math.random() * 6, vr: 0 };
    if (mode === "snow") { p.r = (1 + Math.random() * 2.4) * D2; p.vy = (0.6 + Math.random() * 1.2) * D2; p.vx = (Math.random() - 0.3) * 0.6 * D2; p.a = 0.5 + Math.random() * 0.5; }
    if (mode === "rain") { p.r = (10 + Math.random() * 18) * D2; p.vy = (16 + Math.random() * 10) * D2; p.vx = -3.2 * D2; p.a = 0.2 + Math.random() * 0.35; }
    if (mode === "dust") { p.r = (0.6 + Math.random() * 1.6) * D2; p.vy = (0.05 + Math.random() * 0.25) * D2; p.vx = (Math.random() - 0.5) * 0.3 * D2; p.a = 0.2 + Math.random() * 0.4; }
    if (mode === "petals") { p.r = (3 + Math.random() * 4) * D2; p.vy = (0.5 + Math.random() * 0.9) * D2; p.vx = (0.6 + Math.random() * 1.4) * D2; p.vr = (Math.random() - 0.5) * 0.08; p.a = 0.65 + Math.random() * 0.35; if (!init) p.x = -20 * D2 + Math.random() * W * 0.6; }
    if (mode === "embers") { p.r = (0.8 + Math.random() * 2) * D2; p.vy = -(0.3 + Math.random() * 0.9) * D2; p.vx = (Math.random() - 0.5) * 0.5 * D2; p.a = 0.5 + Math.random() * 0.5; if (!init) p.y = H + 10 * D2; }
    if (mode === "ash") { p.r = (0.7 + Math.random() * 1.8) * D2; p.vy = (0.3 + Math.random() * 0.6) * D2; p.vx = (Math.random() - 0.5) * 0.4 * D2; p.a = 0.25 + Math.random() * 0.45; }
    return p;
  }
  function frame(_t, dtms) {
    if (!cx || document.hidden) return; const k = Math.min(3, (dtms || 16.7) / 16.7); tt += 0.016 * k;
    cx.clearRect(0, 0, W, H); if (mode === "none") return; const light = tone === "light";
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]; p.x += (p.vx + (mode === "snow" || mode === "ash" ? Math.sin(tt + i) * 0.3 * D2 : 0)) * k; p.y += p.vy * k; p.rot += p.vr * k;
      if (p.y > H + 30 * D2 || p.y < -40 * D2 || p.x > W + 30 * D2 || p.x < -40 * D2) { parts[i] = spawn(false); continue; }
      cx.globalAlpha = p.a;
      if (mode === "rain") { cx.strokeStyle = light ? "#ddd" : "#222"; cx.lineWidth = D2; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x + p.vx * 2.2, p.y + p.r); cx.stroke(); }
      else if (mode === "petals") { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = i % 4 ? "#B5121B" : "#760A10"; cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * 0.5, 0, 0, Math.PI * 2); cx.fill(); cx.restore(); }
      else { cx.fillStyle = mode === "embers" ? (i % 3 ? "#d0222b" : "#ff6a3a") : light ? "#e9e5dc" : mode === "snow" ? "#7b776f" : "#3a3a3a"; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2); cx.fill(); }
    }
    cx.globalAlpha = 1;
  }
  return {
    attach(canvas) { cv = canvas; cx = cv.getContext("2d"); size(); addEventListener("resize", size); gsap.ticker.add(frame); parts = []; for (let i = 0; i < conf[mode]; i++) parts.push(spawn(true)); },
    set(m, t = "light") { if (m === mode && t === tone) return; const changed = m !== mode; mode = m; tone = t; if (changed) { parts = []; for (let i = 0; i < conf[m]; i++) parts.push(spawn(true)); } },
  };
})();
export const FXMAP = [["embers", "light"], ["dust", "dark"], ["snow", "dark"], ["ash", "light"], ["none"], ["dust", "light"], ["embers", "light"], ["petals"], ["petals"]];

/* ---------- camera + timeline helpers (artboard 1600×900, "slice" fit) ---------- */
export const V = () => { const k = Math.max(innerWidth / 1600, innerHeight / 900); return { w: innerWidth / k, h: innerHeight / k }; };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const fit = (r, pad = 1) => { const v = V(), s = Math.min(v.w / r.w, v.h / r.h) * pad; return { x: 800 - s * (r.x + r.w / 2), y: 450 - s * (r.y + r.h / 2), scale: s }; };
export const base = (fx) => { const w = V().w, c = clamp(fx, w / 2, 1600 - w / 2); return { x: 800 - c, y: 0, scale: 1 }; };
export const zoomAt = (px, py, s, fx = 800) => { const b = base(fx); return { x: b.x + px * (1 - s), y: py * (1 - s), scale: s }; };
export const MOB = () => innerWidth < 760;
const Pc = (cam) => cam._p || (cam._p = { x: 0, y: 0, s: 1 });
const applyCam = (cam) => { const p = cam._p; cam.setAttribute("transform", `translate(${p.x.toFixed(2)},${p.y.toFixed(2)}) scale(${p.s.toFixed(4)})`); };
const camVals = (g) => ({ x: () => g().x, y: () => g().y, s: () => g().scale });
export function camTo(tl, cam, g, at, dur = 1, ease = "power1.inOut") { tl.to(Pc(cam), { ...camVals(g), duration: dur, ease, onUpdate: () => applyCam(cam) }, at); }
export function camSet(tl, cam, g) { tl.fromTo(Pc(cam), camVals(g), { ...camVals(g), duration: 0.001, immediateRender: true, onUpdate: () => applyCam(cam) }, 0); const v = g(); Object.assign(Pc(cam), { x: v.x, y: v.y, s: v.scale }); applyCam(cam); }
export function sceneTL(id) { return gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#" + id, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } }); }
export function chapCard(tl, scope, at = 0, out = 1) { const el = $("[data-cc]", scope); tl.fromTo(el, { autoAlpha: 0, scale: 0.86, rotation: -2 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.35, ease: "back.out(2)" }, at).to(el, { autoAlpha: 0, scale: 1.08, duration: 0.3, ease: "power2.in" }, at + out); }
export function narr(tl, el, at, hold = 1.3) { tl.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, at).fromTo($$(".w", el), { opacity: 0.08 }, { opacity: 1, stagger: { amount: hold * 0.55 }, duration: 0.04 }, at + 0.1).to(el, { autoAlpha: 0, y: -18, duration: 0.25, ease: "power2.in" }, at + hold); }
export function reveal(tl, el, at, dur = 0.4, from = { y: 40 }) { tl.fromTo(el, { autoAlpha: 0, ...from }, { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: dur, ease: "power2.out" }, at); }
export function hide(tl, el, at, dur = 0.3, to = { y: -30 }) { tl.to(el, { autoAlpha: 0, ...to, duration: dur, ease: "power2.in" }, at); }
/* brush reveal: a mask only exists while a stroke is mid-draw (masks are costly per frame) */
function brushState(mpSel) { if (typeof mpSel !== "string" || !/-mp$/.test(mpSel)) return null; const g = $(mpSel.replace(/-mp$/, "")); return g ? { g, mask: g.getAttribute("mask") } : null; }
function setBrush(b, v) { if (!b) return; b.g.style.visibility = v > 0.999 ? "hidden" : ""; if (v < 0.001) b.g.removeAttribute("mask"); else b.g.setAttribute("mask", b.mask); }
export function draw(tl, mp, at, dur = 0.6, ease = "power2.inOut") { const b = brushState(mp); const el = typeof mp === "string" ? $$(mp) : mp; tl.fromTo(el, { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease, onUpdate() { if (b) setBrush(b, +$(mp).getAttribute("stroke-dashoffset")); } }, at); }
export function popInset(tl, el, at, out, rot = 0) { tl.fromTo(el, { autoAlpha: 0, scale: 0.6, rotation: rot - 8, clipPath: "inset(50% 50% 50% 50%)" }, { autoAlpha: 1, scale: 1, rotation: rot, clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "back.out(1.6)" }, at); if (out) tl.to(el, { autoAlpha: 0, scale: 0.9, duration: 0.25 }, out); }
export function wipe(stage, color) { const d = document.createElement("div"); d.className = "wipe"; d.style.cssText = `position:absolute;inset:0;z-index:20;background:${color};pointer-events:none`; stage.appendChild(d); gsap.set(d, { xPercent: 100 }); return d; }
export const placeRig = (id, x, y, s, flip = false) => $("#" + id).setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(flip ? -s : s).toFixed(3)},${s.toFixed(3)})`);

/* ---------- ambient life (loops independent of scroll) ---------- */
function ambient() {
  gsap.to(".flow2,.flow6", { attr: { "stroke-dashoffset": -140 }, duration: 3, repeat: -1, ease: "none" });
  gsap.to(".fall4", { attr: { "stroke-dashoffset": -300 }, duration: 1.4, repeat: -1, ease: "none" });
  gsap.to(".fog0", { x: () => (Math.random() - 0.5) * 220, duration: () => 6 + Math.random() * 6, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".smoke3", { x: () => (Math.random() - 0.5) * 160, y: () => -20 - Math.random() * 40, scale: 1.15, transformOrigin: "50% 50%", duration: () => 4 + Math.random() * 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".fbook", { y: () => -10 - Math.random() * 20, rotation: () => (Math.random() - 0.5) * 20, transformOrigin: "50% 50%", duration: () => 2 + Math.random() * 2, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".isl", { y: () => -8 - Math.random() * 10, duration: () => 2.5 + Math.random() * 2, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to("#en1 .glyph-ring", { rotation: 360, svgOrigin: "0 -40", duration: 90, repeat: -1, ease: "none" });
  gsap.to(".sway7", { rotation: () => 1.5 + Math.random() * 1.5, transformOrigin: "50% 100%", duration: () => 2 + Math.random(), yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".led5", { opacity: 0.2, duration: () => 0.3 + Math.random() * 0.8, yoyo: true, repeat: -1, stagger: { each: 0.07, from: "random" } });
  gsap.to(".sig6,.stream6", { attr: { "stroke-dashoffset": -60 }, duration: 2, repeat: -1, ease: "none" });
  gsap.to(".page6", { x: 120, opacity: 0, duration: 3, repeat: -1, stagger: { each: 0.2, from: "random" }, ease: "none" });
  gsap.to(".flag6", { skewY: 2, duration: 1, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.2 });
}

/* ---------- smooth scroll ---------- */
export let lenis = null;
export function scrollToId(id) {
  const el = document.getElementById(id); if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
}

/* ---------- HUD helpers ---------- */
function setHud(i) {
  const sc = $$(".scene")[i]; if (!sc) return;
  document.body.classList.toggle("ink-hud", !!sc.querySelector(".stage.paper"));
  store.set(i);
}
export function placeTicks() {
  const total = document.documentElement.scrollHeight - innerHeight;
  const ticks = $$("#bladeTicks li");
  $$(".scene").forEach((s, i) => { if (ticks[i]) ticks[i].style.top = Math.min(1, s.offsetTop / total) * 100 + "%"; });
}

/* ---------- boot ---------- */
let started = false;
export type ChapterSetup = { rigs: () => void; timeline: () => void };

export function start(chapters: ChapterSetup[]) {
  if (started) return; started = true;
  chapters.forEach((c) => c.rigs());
  Object.values(RIGS).flat().forEach((r) => { for (let i = 0; i < 40; i++) r.render(0.016); });

  if (STATIC) { staticMode(); return; }

  /* one clock for everything */
  lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true, syncTouch: false });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  ambient();
  chapters.forEach((c) => c.timeline());

  /* per-frame: drive + render only the rigs that can be seen */
  let frameN = 0;
  gsap.ticker.add((_time, dtms) => {
    const dt = Math.min(0.05, (dtms || 16) / 1000); frameN++;
    const cur = state.current;
    for (let i = cur - 1; i <= cur + 1; i++) {
      if (i !== cur && frameN % 3) continue;
      if (DRIVE[i]) DRIVE[i](dt);
      (RIGS[i] || []).forEach((r) => { r.acc = (r.acc || 0) + dt; if (r.skip && frameN % 6) return; r.render(r.acc); r.acc = 0; });
    }
  });

  /* chapter state → HUD, particles, sound */
  $$(".scene").forEach((sc, i) => ScrollTrigger.create({
    trigger: sc, start: "top 55%", end: "bottom 45%",
    onToggle: (self) => { if (!self.isActive) return; setHud(i); const m = FXMAP[i]; FX.set(m[0], m[1] || "dark"); Sound.mix(MIX[i]); if (sc._enter) sc._enter(); if (i === 4) Sound.bell(); },
  }));
  ScrollTrigger.create({ trigger: "#coda", start: "top 60%", onEnter: () => FX.set("ash", "light"), onLeaveBack: () => FX.set("petals") });
  const fill = $("#bladeFill");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => { if (fill) fill.style.transform = `scaleY(${self.progress.toFixed(4)})`; } });
  ScrollTrigger.addEventListener("refresh", placeTicks);
  setHud(0); FX.set("embers", "light");
  addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
}

/* reduced motion: one still frame per chapter, all text readable */
export const staticHooks: (() => void)[] = [];
function staticMode() {
  document.documentElement.classList.add("static");
  $$('[id$="-mp"]').forEach((e) => { if (!/^(w0|w0b|splash3|slash3)/.test(e.id)) e.setAttribute("stroke-dashoffset", 0); });
  $$('g[mask^="url(#"]').forEach((g) => (g.style.visibility = ""));
  ["#mtA0", "#mtB0", "#sun0", "#ledge0"].forEach((s) => $(s)?.setAttribute("opacity", 1));
  $$(".env3").forEach((e, i) => e.setAttribute("opacity", i === 0 ? 1 : 0));
  ["#slash3", "#splash3", "#w0", "#w0b"].forEach((s) => { const el = $(s); if (el) el.style.display = "none"; });
  staticHooks.forEach((f) => f());
  Object.values(RIGS).flat().forEach((r) => { for (let i = 0; i < 40; i++) r.render(0.016); });
  const total = () => document.documentElement.scrollHeight - innerHeight;
  const fill = $("#bladeFill");
  addEventListener("scroll", () => {
    if (fill) fill.style.transform = `scaleY(${(scrollY / total()).toFixed(4)})`;
    let a = 0; $$(".scene").forEach((s, i) => { if (s.offsetTop < scrollY + innerHeight / 2) a = i; }); setHud(a);
  }, { passive: true });
  placeTicks(); addEventListener("resize", placeTicks); setHud(0);
}

/* hide brush groups that start undrawn */
export function primeBrushes() {
  $$('g[mask^="url(#"]').forEach((g) => { const mp = $("#" + g.id + "-mp"); if (mp && +mp.getAttribute("stroke-dashoffset") >= 1) g.style.visibility = "hidden"; });
}
