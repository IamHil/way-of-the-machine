import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FX, Sound, store, scrollToId } from "../engine/engine";
import { SVG_DEFS } from "../art/defs";
import { DATA as D } from "../content/data";

export const CHAPTERS = [
  { id: "ch0", num: "序", name: "THE FIRST BREATH" },
  { id: "ch1", num: "一", name: "THE BEGINNING" },
  { id: "ch2", num: "二", name: "LEAVING THE FAMILIAR" },
  { id: "ch3", num: "三", name: "THE ENEMIES OF IGNORANCE" },
  { id: "ch4", num: "四", name: "THE TRAINING ARC" },
  { id: "ch5", num: "五", name: "THE PROFESSIONAL DOJO" },
  { id: "ch6", num: "六", name: "BATTLES OF CREATION" },
  { id: "ch7", num: "七", name: "GRATITUDE" },
  { id: "ch8", num: "八", name: "THE NEXT JOURNEY" },
];

const useChapter = () => useSyncExternalStore(store.subscribe, store.get, () => 0);

/* shared SVG patterns / gradients used by every artboard */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: SVG_DEFS }} />
    </svg>
  );
}

/* static paper grain, generated once (no blend modes → cheap to composite) */
export function Grain() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const c = document.createElement("canvas"); c.width = c.height = 220;
    const x = c.getContext("2d")!; const d = x.createImageData(220, 220);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() < 0.5 ? Math.random() * 26 : 0; }
    x.putImageData(d, 0, 0);
    if (ref.current) ref.current.style.backgroundImage = `url(${c.toDataURL()})`;
  }, []);
  return <div id="grain" ref={ref} aria-hidden="true" />;
}

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { if (ref.current) FX.attach(ref.current); }, []);
  return <canvas id="fx" ref={ref} aria-hidden="true" />;
}

/* ink-ring loader: waits for the fonts (max ~1.6s) */
export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let p = 0, target = 0.7, last = performance.now(), raf = 0, fin = false;
    const tick = () => {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      p = Math.min(target, p + dt * 1.6); setPct(p);
      if (p >= 1 && fin) { setDone(true); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 1600))]).then(() => { target = 1; fin = true; });
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div id="loader" className={done ? "done" : ""} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="70" fill="none" stroke="#1d1d1d" strokeWidth="14" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#B5121B" strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pct} transform="rotate(-90 100 100)" />
        <text x="100" y="112" textAnchor="middle" fontFamily="Shippori Mincho B1,serif" fontWeight="800" fontSize="34" fill="#F3F0E8">道</text>
      </svg>
      <p>{Math.round(pct * 100)}%</p>
    </div>
  );
}

export function Hud() {
  const cur = useChapter();
  const [on, setOn] = useState(false);
  const c = CHAPTERS[cur] ?? CHAPTERS[0];
  return (
    <header className="hud">
      <a className="mark" href="#ch0" onClick={(e) => { e.preventDefault(); scrollToId("ch0"); }} aria-label="Back to the beginning">
        <span className="jp">機械の道</span><span>{D.name}</span>
      </a>
      <div className="hud-ch" aria-live="polite"><span id="hudNum">{c.num}</span><span id="hudName">{c.name}</span></div>
      <button className="sound" aria-pressed={on} aria-label="Toggle sound" onClick={() => setOn(Sound.toggle())}>
        <span className="bars"><i /><i /><i /><i /></span><span>{on ? "SOUND ON" : "SOUND OFF"}</span>
      </button>
    </header>
  );
}

/* the katana progress bar on the right; ticks are positioned by the engine */
export function BladeNav() {
  const cur = useChapter();
  return (
    <nav className="blade" aria-label="Chapters">
      <div className="blade-track"><div className="blade-fill" id="bladeFill" /></div>
      <ol id="bladeTicks">
        {CHAPTERS.map((c, i) => (
          <li key={c.id} className={i === cur ? "on" : ""}>
            <a href={`#${c.id}`} aria-label={`Chapter ${i}: ${c.name}`} onClick={(e) => { e.preventDefault(); scrollToId(c.id); }}>
              <span className="lbl">{c.name}</span>{c.num}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ResumeDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="rdT" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dlg-in">
        <h3 id="rdT">THE RESUME SCROLL</h3>
        <p>My latest resume is sent on request — write to <b>{D.email}</b>.</p>
        <div className="dlg-b">
          <button className="cta red" onClick={async () => { try { await navigator.clipboard.writeText(D.email); setCopied(true); } catch { /* ignore */ } }}>{copied ? "COPIED" : "COPY EMAIL"}</button>
          <button className="cta" ref={closeRef} onClick={onClose}>CLOSE</button>
        </div>
      </div>
    </div>
  );
}
