import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/noto-serif-sc/700.css";
import "./styles/base.css";
import "./styles/tokens.css";
import "./styles/animations.css";

import { useEffect, useRef, useState } from "react";
import { Stage } from "./components/Stage";
import { AutoStartGate } from "./components/AutoStartGate";
import { AutoToggle } from "./components/AutoToggle";
import { ProgressBar } from "./components/ProgressBar";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import { useAutoMode } from "./hooks/useAutoMode";
import { useStepper } from "./hooks/useStepper";
import { CHAPTERS } from "./registry/chapters";
import { Lesson, choices, type Vote } from "./lesson";
import "./styles/lesson.css";

const VOTE_KEY = "knowai-rag-first-vote";
function initialVote(): Vote {
  try {
    return choices.find(v => v === localStorage.getItem(VOTE_KEY)) ?? null;
  } catch { return null; }
}

export default function App() {
  const [vote, setVote] = useState<Vote>(initialVote);
  const { mode, setMode, autoStarted, cycleMode, setAutoStarted } = useAutoMode();
  const auto = mode === "auto";
  const gate = auto && !autoStarted;
  const nav = useStepper(CHAPTERS, { paused: gate });
  const { chapter, step } = nav.cursor;
  const { Component, narrations, id } = CHAPTERS[chapter];
  const text = narrations[step];
  const isLast = nav.globalIndex === nav.totalGlobal - 1;
  const [captions, setCaptions] = useState(false);
  const touch = useRef<[number, number] | null>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.key.toLowerCase() === "c") setCaptions(v => !v);
      if (e.key === "Escape" && auto) setMode("manual");
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [auto, setMode]);

  const choose = (v: Vote) => {
    setVote(v);
    try {
      if (v) localStorage.setItem(VOTE_KEY, v);
      else localStorage.removeItem(VOTE_KEY);
    } catch { /* The current session still retains the answer. */ }
  };
  const restart = () => { choose(null); setMode("manual"); nav.jumpToGlobal(0); };
  const next = () => { if (!isLast) nav.next(); };
  useAudioPlayer({
    src: null, mode, autoStarted, position: nav.globalIndex,
    estimateFallbackMs: Math.max(3000, text.replace(/\s/g, "").length * 250),
    onAutoAdvance: () => isLast ? setMode("manual") : nav.next()
  });

  return <Lesson.Provider value={{ vote, choose, next, prev: nav.prev, restart, isLast, auto }}>
    <main aria-label="轻松理解 RAG" inert={gate}
      onClickCapture={e => {
        if (auto && (e.target as Element).closest(".scene")) setMode("manual");
      }}
      onTouchStart={e => {
        const t = e.touches[0];
        touch.current = e.touches.length === 1 && !(e.target as Element).closest("input,button,a,[data-no-advance]")
          ? [t.clientX, t.clientY] : null;
      }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touch.current[0];
        const dy = t.clientY - touch.current[1];
        touch.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          e.preventDefault(); setMode("manual");
          if (dx < 0) next(); else nav.prev();
        }
      }}>
      <Stage onAdvance={next}>
        <div key={id + step} className="scene">
          <Component step={step} />
        </div>
        {(captions || auto) && <div className="lesson-caption" aria-live="polite">{text}</div>}
      </Stage>
      <ProgressBar chapters={CHAPTERS} cursor={nav.cursor} githubUrl=""
        onJumpChapter={(index, at) => { setMode("manual"); nav.jumpToChapter(index, at); }} />
      <AutoToggle mode={mode} onCycle={cycleMode} />
    </main>
    <AutoStartGate visible={gate} onStart={() => setAutoStarted(true)} />
  </Lesson.Provider>;
}
