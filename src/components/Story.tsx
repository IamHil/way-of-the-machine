import { memo, type CSSProperties, type ReactNode } from "react";

/* ---------- Scene: a pinned, full-screen stage with one SVG artboard ---------- */
type SceneProps = {
  id: string;
  ch: number;
  num: string;
  name: string;
  len: number; // scroll length in vh
  zoom?: number;
  tone: "dark" | "paper";
  art: string; // SVG markup produced by the art engine
  label: string; // accessible description of the artwork
  children?: ReactNode;
};

const Art = memo(function Art({ cam, art, label }: { cam: string; art: string; label: string }) {
  return (
    <svg className="art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <g id={cam} dangerouslySetInnerHTML={{ __html: art }} />
    </svg>
  );
});

export function Scene({ id, ch, num, name, len, zoom = 1.5, tone, art, label, children }: SceneProps) {
  return (
    <section
      className="scene"
      id={id}
      data-ch={ch}
      data-num={num}
      data-name={name}
      data-zoom={zoom}
      style={{ "--len": `${len}vh` } as CSSProperties}
    >
      <div className={`stage ${tone}`}>
        <Art cam={`c${ch}cam`} art={art} label={label} />
        <div className="ov">{children}</div>
      </div>
    </section>
  );
}

/* ---------- Chapter title card ---------- */
export function ChapterCard({ jp, en, title, kanji, light }: { jp: string; en: string; title: string; kanji: string; light?: boolean }) {
  return (
    <div className={`chap-card${light ? " light" : ""}`} data-cc>
      <span className="cc-num">{jp}</span>
      <span className="cc-en">{en}</span>
      <h2>{title}</h2>
      <span className="cc-jp">{kanji}</span>
    </div>
  );
}

/* ---------- Narration caption: words fade in one by one; *text* = red keyword ---------- */
export function Narr({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  let key = 0;
  const words = (s: string) =>
    s.split(/(\s+)/).map((w) => (/^\s+$/.test(w) ? " " : w ? <span className="w" key={key++}>{w}</span> : null));
  return (
    <div className={`narr ${className}`} data-narr>
      {parts.map((p) => (p.startsWith("*") ? <em key={key++}>{words(p.slice(1, -1))}</em> : words(p)))}
    </div>
  );
}

/* ---------- Santioni-style close-up inset panel (a linked rig is drawn inside .ic) ---------- */
export function Inset({ id, bg = "#efe9dd", dark, ground, children }: { id: string; bg?: string; dark?: boolean; ground?: boolean; children?: ReactNode }) {
  return (
    <figure className={`inset${dark ? " dark" : ""}`} id={id} aria-hidden="true">
      <svg viewBox="0 0 300 190">
        <rect width="300" height="190" fill={bg} />
        {ground && (
          <>
            <path d="M0,150 H300 V190 H0Z" fill="#080808" />
            <path d="M0,150 H300" stroke="#F3F0E8" strokeWidth="5" />
          </>
        )}
        {children ?? <g className="ic" />}
      </svg>
    </figure>
  );
}
