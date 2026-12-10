"use client";

import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { coconutCopy, coconutPuzzles } from "@/content/coconut-puzzles";
import "./coconut.css";

// Case, spaces and punctuation don't count: "Key-board!" matches "keyboard".
const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const INK = "#1f0743";

// The opening, in stages: the letter flies from where it floated on the menu (from) to the middle and grows; its flap opens and the note
// rises out; the envelope drops away while the note grows into the puzzle card; then the page is plain and interactive.
type Stage = "fly" | "open" | "read" | "done";
const OPEN_MS = 1000, READ_MS = 900;

// Opened by the menu when the coconut's letter is clicked. Same frame as the menu's info scenes, so ESC and "← MAIN MENU" close it.
export function CoconutPuzzle({ index, from, onClose }: { index: number; from: DOMRect | null; onClose: () => void }) {
  const puzzle = coconutPuzzles[index % coconutPuzzles.length];
  const [answer, setAnswer] = useState(""), [solved, setSolved] = useState(false), [misses, setMisses] = useState(0);
  const [stage, setStage] = useState<Stage>(() => (from && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "fly" : "done"));
  const env = useRef<HTMLDivElement>(null), paper = useRef<HTMLDivElement>(null), card = useRef<HTMLElement>(null), input = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (stage === "fly" && env.current && from) {
      // From the small letter's box to the envelope's own, in an arc, with a little overshoot.
      const e = env.current.getBoundingClientRect();
      const dx = from.left + from.width / 2 - (e.left + e.width / 2), dy = from.top + from.height / 2 - (e.top + e.height / 2);
      const fly = env.current.animate([
        { transform: `translate(${dx}px,${dy}px) scale(${from.width / e.width}) rotate(-10deg)`, easing: "cubic-bezier(.4,0,.6,1)" },
        { offset: 0.45, transform: `translate(${dx * 0.4}px,${dy * 0.4 - 90}px) scale(.55) rotate(-16deg)`, easing: "cubic-bezier(.3,0,.2,1)" },
        { offset: 0.82, transform: "translate(0,-10px) scale(1.05) rotate(3deg)", easing: "ease-in-out" },
        { transform: "none" },
      ], { duration: 850 });
      fly.onfinish = () => setStage("open");
      return () => fly.cancel();
    }
    if (stage === "open") timer = setTimeout(() => setStage("read"), OPEN_MS);
    if (stage === "read") {
      // The note in the envelope becomes the card: start the card on the note's box and let it settle into its own.
      const p = paper.current?.getBoundingClientRect(), c = card.current?.getBoundingClientRect();
      if (p && c && c.width && c.height) {
        card.current!.animate([
          { transformOrigin: "0 0", transform: `translate(${p.left - c.left}px,${p.top - c.top}px) scale(${p.width / c.width},${p.height / c.height})` },
          { transformOrigin: "0 0", transform: "none" },
        ], { duration: 700, easing: "cubic-bezier(.2,.9,.25,1)" });
      }
      timer = setTimeout(() => { setStage("done"); input.current?.focus({ preventScroll: true }); }, READ_MS);
    }
    return () => clearTimeout(timer);
  }, [stage, from]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!normal(answer)) return;
    if (puzzle.answers.some((a) => normal(a) === normal(answer))) setSolved(true);
    else setMisses((m) => m + 1);
  };

  return (
    <>
      <section className="scene info-scene coco-scene" data-stage={stage} aria-labelledby="coco-title">
        <button className="back" onClick={onClose}>← MAIN MENU <kbd>ESC</kbd></button>
        <p className="eyebrow">{solved ? "PUZZLE SOLVED" : coconutCopy.eyebrow}</p>
        <h2 id="coco-title">{coconutCopy.title}</h2>
        {solved ? (
          <article className="info-card coco-solved" role="status">
            <h3>{coconutCopy.solvedHeading}</h3>
            <p>{coconutCopy.solvedBody}</p>
          </article>
        ) : (
          // keyed on misses so the card replays its shake on every wrong answer
          <article className={`info-card${misses ? " coco-nope" : ""}`} key={misses} ref={card}>
            <p className="coco-question">{puzzle.question}</p>
            {puzzle.clue && <p><code className="coco-clue">{puzzle.clue}</code></p>}
            <form className="coco-form" onSubmit={submit}>
              <label className="eyebrow" htmlFor="coco-answer">YOUR ANSWER</label>
              <div className="coco-row">
                <input id="coco-answer" className="coco-input" ref={input} value={answer} onChange={(e) => setAnswer(e.target.value)} autoFocus={stage === "done"}
                  autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="Type it here" />
                <button className="coco-submit" type="submit">CRACK IT <span>↗</span></button>
              </div>
              {misses > 0 && <p className="coco-wrong" role="status">{coconutCopy.wrong}</p>}
            </form>
          </article>
        )}
      </section>
      {stage !== "done" && (
        <div className={`coco-intro ${stage}`} aria-hidden="true">
          <div className="coco-env" ref={env}>
            <div className="coco-env-back" />
            <div className="coco-env-paper" ref={paper}><i /><i /><i /></div>
            <svg className="coco-env-front" viewBox="0 0 120 84" preserveAspectRatio="none">
              <path d="M3 20L60 54L117 20V77Q117 81 113 81H7Q3 81 3 77Z" fill="#fff3dc" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <path d="M5 79L50 47M115 79L70 47" stroke={INK} strokeWidth="2.5" strokeLinecap="round" opacity=".45" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="coco-env-flap">
              <svg viewBox="0 0 120 50" preserveAspectRatio="none">
                <path d="M3 3L60 47L117 3Z" fill="#f6dcc0" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="coco-env-seal">?</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
