import { useMemo } from "react";
import { Scene, ChapterCard, Narr, Inset } from "../components/Story";
import { SCN } from "../art/scenes";
import { DATA as D } from "../content/data";

const useArt = (k: string) => useMemo<string>(() => (SCN as Record<string, () => string>)[k](), [k]);
const NUMS = ["壱", "弐", "参", "四", "伍", "六", "七"];

/* ============ PROLOGUE — THE FIRST BREATH ============ */
export function Prologue() {
  return (
    <Scene id="ch0" ch={0} num="序" name="THE FIRST BREATH" len={380} zoom={1.5} tone="dark" art={useArt("c0")}
      label="Out of darkness, an ink mountain range appears; a lone samurai stands with his back to us, then walks toward it.">
      <div className="title-block" id="t0">
        <p className="kicker">機械の道 · 序章</p>
        <h1 className="title"><span className="t-line">THE WAY</span><span className="t-line">OF THE <em>MACHINE</em></span></h1>
        <p className="subtitle">A JOURNEY OF DISCIPLINE, INTELLIGENCE &amp; CREATION</p>
        <p className="who">{D.name}</p>
      </div>
      <p className="vert-jp" id="vj0">機械の道</p>
      <div className="scroll-cue" id="cue"><span>SCROLL TO BEGIN</span><i /></div>
    </Scene>
  );
}

/* ============ CH 01 — THE BEGINNING ============ */
export function Beginning() {
  return (
    <Scene id="ch1" ch={1} num="一" name="THE BEGINNING" len={820} zoom={2.2} tone="paper" art={useArt("c1")}
      label="A student studies at a low desk with books and a laptop, then closes his book, stands, gathers his bundle and walks out into the light.">
      <ChapterCard jp="第一章" en="CHAPTER 01" title="THE BEGINNING" kanji="始まり" />
      <Inset id="in1a" /><Inset id="in1b" />
      <Inset id="in1c" bg="#0b0b0b" dark><g id="codeLines" /></Inset>
      <Narr className="nb-l" text="Every journey begins *before the destination is visible.*" />
      <Narr className="nb-r" text="I was once a student trying to understand a world that seemed *impossibly large.*" />
      <Narr className="nb-l" text="At *Parul University,* the first foundations of my journey began to take shape." />
      <div className="name-reveal" id="name1">
        <span className="nr-seal">学</span>
        <p className="nr-kicker">THE STUDENT'S NAME WAS</p>
        <h2 className="nr-name">{D.name}</h2>
        <div className="edu" id="eduList">
          {D.education.map((e) => <div key={e.title}><h3>{e.title}</h3><p>{e.text}</p></div>)}
        </div>
      </div>
    </Scene>
  );
}

/* ============ CH 02 — LEAVING THE FAMILIAR ============ */
export function Leaving() {
  return (
    <Scene id="ch2" ch={2} num="二" name="LEAVING THE FAMILIAR" len={1100} zoom={1} tone="paper" art={useArt("c2")}
      label="The samurai walks past his academy, over snow, along a river, across a bridge, past a temple, runs through a rainy bamboo forest and reaches a foggy valley.">
      <ChapterCard jp="第二章" en="CHAPTER 02" title="LEAVING THE FAMILIAR" kanji="旅立ち" />
      <Inset id="in2a" bg="#e9e4d8" ground /><Inset id="in2b" bg="#e9e4d8" />
      <Narr className="nb-l" text="The familiar world could *teach me only so much.*" />
      <div id="msList">
        {D.internships.map((m, i) => (
          <article className="milestone" id={`ms${i + 1}`} key={m.role}>
            <span className="ms-tag">{m.tag}</span><h3>{m.role}</h3><p className="ms-org">{m.org}</p>
            <ul>{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
      <Narr className="nb-r" text="Beyond it waited unfamiliar problems, difficult questions, and an *endless landscape of knowledge.*" />
    </Scene>
  );
}

/* ============ CH 03 — THE ENEMIES OF IGNORANCE ============ */
export function Enemies() {
  return (
    <Scene id="ch3" ch={3} num="三" name="THE ENEMIES OF IGNORANCE" len={1700} zoom={1.6} tone="dark" art={useArt("c3")}
      label="The samurai faces five symbolic enemies in five places: smoke-filled ruins, a library, a labyrinth, floating islands and a shadow that copies him.">
      <ChapterCard jp="第三章" en="CHAPTER 03" title="THE ENEMIES OF IGNORANCE" kanji="無知の敵" light />
      <Narr className="nb-r dk" text="Every unfamiliar concept *felt like an enemy.*" />
      <div id="dossiers">
        {D.enemies.map((e, i) => (
          <article className="dossier" data-en={i + 1} key={e.n}>
            <p className="d-num">{e.n}</p>
            <h3 className="d-name" dangerouslySetInnerHTML={{ __html: e.name }} />
            <p className="d-concept">{e.concept}</p>
            <p className="d-quote">“{e.quote}”</p>
            <h4>WHERE WE MET</h4>
            <ul>{e.met.map((m) => <li key={m} dangerouslySetInnerHTML={{ __html: m }} />)}</ul>
            <p className="d-status">{e.status}</p>
          </article>
        ))}
      </div>
      <Narr className="nb-c dk" text="But understanding begins when *fear is replaced with curiosity.*" />
    </Scene>
  );
}

/* ============ CH 04 — THE TRAINING ARC ============ */
export function Training() {
  return (
    <Scene id="ch4" ch={4} num="四" name="THE TRAINING ARC" len={1200} zoom={2.4} tone="paper" art={useArt("c4")}
      label="A manga page of six training panels: sword kata, bamboo cut, studying diagrams, coding at night, falling and rising again, and training under a waterfall.">
      <ChapterCard jp="第四章" en="CHAPTER 04" title="THE TRAINING ARC" kanji="修行" />
      <div id="unlocks">
        {D.training.map((u, i) => (
          <div className="unlock" data-un={i + 1} key={u.k}>
            <span className="u-seal">{u.seal}</span>
            <div><p className="u-k">{u.k}</p><h3>{u.h}</h3><p>{u.p}</p></div>
          </div>
        ))}
      </div>
      <Narr className="nb-l" text="Power was never gained *in a single battle.*" />
      <Narr className="nb-r" text="It came from repetition, experimentation, failure, and the *discipline to begin again.*" />
      <section className="arsenal" id="arsenal" aria-label="Skills">
        <h3 className="ar-title"><span>武器庫</span>THE ARSENAL</h3>
        <div className="ar-grid" id="arGrid">
          {D.skills.filter((s) => s.show !== false).map((s) => (
            <div key={s.cat}>
              <h4>{s.cat}</h4>
              <p>{s.items.join(" · ")}{s.learning && <><br /><span className="learning">{s.learning}</span></>}</p>
            </div>
          ))}
        </div>
      </section>
    </Scene>
  );
}

/* ============ CH 05 — THE PROFESSIONAL DOJO ============ */
export function Dojo() {
  const j = D.job;
  return (
    <Scene id="ch5" ch={5} num="五" name="THE PROFESSIONAL DOJO" len={1000} zoom={1.4} tone="dark" art={useArt("c5")}
      label="The samurai, now in refined armor, walks to a fortress where castle and server hall meet; the gates open and he takes his place at a desk.">
      <ChapterCard jp="第五章" en="CHAPTER 05" title="THE PROFESSIONAL DOJO" kanji="道場" light />
      <Narr className="nb-l dk" text="Eventually, *training became responsibility.*" />
      <Narr className="nb-r dk" text="The knowledge I had pursued was now being *tested in the real world.*" />
      <div className="dojo-head" id="dojoHead">
        <p className="dh-k">THE FORTRESS · 城</p>
        <h3>{j.company} <span>{j.alias}</span></h3>
        <p className="dh-role">{j.role} · {j.period} · {j.place}</p>
      </div>
      <div className="scrolls" id="scrolls">
        {j.duties.map((d, i) => (
          <article className="scroll" data-sc={i + 1} key={d.h}><span className="sc-n">{NUMS[i]}</span><h4>{d.h}</h4><p>{d.p}</p></article>
        ))}
      </div>
      <div className="chips" id="chips5">{j.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <Narr className="nb-c" text="Every system, every challenge, and every collaboration became *another opportunity to grow.*" />
    </Scene>
  );
}

/* ============ CH 06 — BATTLES OF CREATION ============ */
export function Battles() {
  return (
    <Scene id="ch6" ch={6} num="六" name="BATTLES OF CREATION" len={1500} zoom={1} tone="dark" art={useArt("c6")}
      label="Six battles, one per project: a cloud fortress, a living library, a sparring duel, a river with locks, bridges between islands and an archive.">
      <ChapterCard jp="第六章" en="CHAPTER 06" title="BATTLES OF CREATION" kanji="創造の戦い" light />
      <div id="missions">
        {D.projects.map((p, i) => (
          <article className="mission-card" data-m={i} key={p.title}>
            <p className="m-n">{p.n}</p>
            <p className="m-meta">{p.metaphor}</p>
            <h3>{p.title}</h3>
            <dl>
              {p.rows.map(([k, v]) => (
                <div key={k} style={{ display: "contents" }}>
                  <dt>{k}</dt>
                  {Array.isArray(v) ? <dd className="flow">{v.map((x) => <span key={x}>{x}</span>)}</dd> : <dd>{v}</dd>}
                </div>
              ))}
            </dl>
            <p className="m-links">
              {p.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}
              {p.note && <span className="priv">{p.note}</span>}
            </p>
          </article>
        ))}
      </div>
    </Scene>
  );
}

/* ============ CH 07 — GRATITUDE ============ */
export function Gratitude() {
  return (
    <Scene id="ch7" ch={7} num="七" name="GRATITUDE" len={780} zoom={1.7} tone="paper" art={useArt("c7")}
      label="At a quiet mountain shrine the samurai sets down his sword, kneels, joins his hands in prayer and bows as a red sun rises.">
      <ChapterCard jp="第七章" en="CHAPTER 07" title="GRATITUDE" kanji="感謝" />
      <Inset id="in7a" /><Inset id="in7b" />
      <Narr className="nb-r" text="Looking back, I realize that the journey was never only about *becoming stronger.*" />
      <Narr className="nb-c big" text="It was about learning to remain curious, respecting the process, and being *grateful for every opportunity to grow.*" />
    </Scene>
  );
}

/* ============ CH 08 — THE NEXT JOURNEY ============ */
export function NextJourney({ onResume }: { onResume: () => void }) {
  return (
    <Scene id="ch8" ch={8} num="八" name="THE NEXT JOURNEY" len={700} zoom={1.8} tone="paper" art={useArt("c8")}
      label="The mature samurai stands on a high cliff, cape in the wind, looking at an enormous landscape; the camera moves behind him.">
      <ChapterCard jp="第八章" en="CHAPTER 08" title="THE NEXT JOURNEY" kanji="次の旅" />
      <h2 className="finale" id="finale"><span>THE JOURNEY</span><span>NEVER ENDS.</span></h2>
      <p className="finale-sub" id="finaleSub">A TRUE ENGINEER NEVER STOPS LEARNING.</p>
      <div className="contact" id="contact">
        <div className="ct-id"><span className="ct-seal">道</span><div><h3>{D.name}</h3><p>{D.role} · {D.location.toUpperCase()}</p></div></div>
        <div className="ct-cols">
          <div><h4>OPEN TO</h4><ul>{D.openTo.map((o) => <li key={o}>{o}</li>)}</ul></div>
          <div>
            <h4>CONTACT</h4>
            <ul className="ct-links">
              <li><a href={`mailto:${D.email}`}>{D.email}</a> <CopyButton value={D.email} /></li>
              {D.phone && <li><a href={`tel:${D.phone.replace(/\s/g, "")}`}>{D.phone}</a></li>}
              <li><a href={D.linkedin.url} target="_blank" rel="noopener noreferrer">{D.linkedin.label} ↗</a></li>
              <li><a href={D.github.url} target="_blank" rel="noopener noreferrer">{D.github.label} ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="ctas">
          <a className="cta red" href={`mailto:${D.email}?subject=Let%27s%20build%20something%20extraordinary`}>LET'S BUILD SOMETHING EXTRAORDINARY</a>
          {D.resumeUrl
            ? <a className="cta" href={D.resumeUrl} target="_blank" rel="noopener noreferrer">RESUME ↗</a>
            : <button className="cta" onClick={onResume}>RESUME</button>}
        </div>
      </div>
    </Scene>
  );
}

export function Coda() {
  return (
    <footer className="coda" id="coda">
      <div className="coda-in">
        <p>THE JOURNEY NEVER ENDS.</p>
        <p className="red">A TRUE ENGINEER NEVER STOPS LEARNING.</p>
        <p className="tbc">TO BE CONTINUED…<span>つづく</span></p>
        <p className="credit">An original manga-inspired portfolio · every character frame and landscape drawn in code · © {new Date().getFullYear()} {D.name}</p>
      </div>
    </footer>
  );
}

/* ---------- small shared bits ---------- */
import { useState } from "react";
export function CopyButton({ value }: { value: string }) {
  const [label, setLabel] = useState("COPY");
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setLabel("COPIED"); } catch { setLabel("SELECT & COPY"); }
    setTimeout(() => setLabel("COPY"), 1600);
  };
  return <button className="copy" onClick={copy}>{label}</button>;
}
