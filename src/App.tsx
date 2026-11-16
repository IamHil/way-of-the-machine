import { useCallback, useLayoutEffect, useState } from "react";
import { Grain, Particles, Loader, Hud, BladeNav, ResumeDialog, SvgDefs } from "./components/Chrome";
import { Prologue, Beginning, Leaving, Enemies, Training, Dojo, Battles, Gratitude, NextJourney, Coda } from "./chapters/Chapters";
import { start, primeBrushes, STATIC } from "./engine/engine";
import { chapter0 } from "./chapters/timelines/ch0";
import { chapter1 } from "./chapters/timelines/ch1";
import { chapter2 } from "./chapters/timelines/ch2";
import { chapter3 } from "./chapters/timelines/ch3";
import { chapter4 } from "./chapters/timelines/ch4";
import { chapter5 } from "./chapters/timelines/ch5";
import { chapter6 } from "./chapters/timelines/ch6";
import { chapter7 } from "./chapters/timelines/ch7";
import { chapter8 } from "./chapters/timelines/ch8";

const TIMELINES = [chapter0, chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8];

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // React has painted every chapter → hand the DOM to the motion engine once.
  useLayoutEffect(() => {
    if (!STATIC) primeBrushes();
    start(TIMELINES);
    const t = setTimeout(() => document.querySelectorAll(".scene").forEach((s) => s.classList.add("cv")), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <a className="skip" href="#ch8">Skip to contact</a>
      <SvgDefs />
      <Grain />
      <Particles />
      <Loader />
      <Hud />
      <BladeNav />
      <main id="story">
        <Prologue />
        <Beginning />
        <Leaving />
        <Enemies />
        <Training />
        <Dojo />
        <Battles />
        <Gratitude />
        <NextJourney onResume={openResume} />
        <Coda />
      </main>
      <ResumeDialog open={resumeOpen} onClose={closeResume} />
    </>
  );
}
