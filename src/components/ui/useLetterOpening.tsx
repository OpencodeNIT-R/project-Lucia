"use client";

import { useEffectEvent, useLayoutEffect, useRef, useState, type RefObject } from "react";
import "./letter-opening.css";

// The opening, in stages: the letter flies from where it was (from) to the middle and grows; its flap opens and the note
// rises out; the envelope drops away while the note grows into the target element; then the page is plain and interactive.
// Shared by the coconut puzzle (main menu) and the Vice City Herald crash report (sponsors).
export type LetterStage = "fly" | "open" | "read" | "done";
const OPEN_MS = 1000, READ_MS = 900;
const INK = "#1f0743";

/**
 * Plays the envelope opening and morphs its note into `target`.
 * Render `envelope` once, inside a positioned container that covers the screen, below the target in the stacking order.
 */
export function useLetterOpening(from: DOMRect | null, target: RefObject<HTMLElement | null>, onDone?: () => void) {
  const [stage, setStage] = useState<LetterStage>(() => (from && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "fly" : "done"));
  const env = useRef<HTMLDivElement>(null), paper = useRef<HTMLDivElement>(null);
  const finish = useEffectEvent(() => onDone?.());

  useLayoutEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (stage === "fly" && env.current && from) {
      // From the source box to the envelope's own, in an arc, with a little overshoot.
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
      // The note in the envelope becomes the target: start it on the note's box and let it settle into its own.
      const p = paper.current?.getBoundingClientRect(), c = target.current?.getBoundingClientRect();
      if (p && c && c.width && c.height) {
        target.current!.animate([
          { transformOrigin: "0 0", transform: `translate(${p.left - c.left}px,${p.top - c.top}px) scale(${p.width / c.width},${p.height / c.height})` },
          { transformOrigin: "0 0", transform: "none" },
        ], { duration: 700, easing: "cubic-bezier(.2,.9,.25,1)" });
      }
      timer = setTimeout(() => { setStage("done"); finish(); }, READ_MS);
    }
    return () => clearTimeout(timer);
  }, [stage, from, target]);

  const envelope = stage === "done" ? null : (
    <div className={`letter-intro ${stage}`} aria-hidden="true">
      <div className="letter-env" ref={env}>
        <div className="letter-env-back" />
        <div className="letter-env-paper" ref={paper}><i /><i /><i /></div>
        <svg className="letter-env-front" viewBox="0 0 120 84" preserveAspectRatio="none">
          <path d="M3 20L60 54L117 20V77Q117 81 113 81H7Q3 81 3 77Z" fill="#fff3dc" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d="M5 79L50 47M115 79L70 47" stroke={INK} strokeWidth="2.5" strokeLinecap="round" opacity=".45" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="letter-env-flap">
          <svg viewBox="0 0 120 50" preserveAspectRatio="none">
            <path d="M3 3L60 47L117 3Z" fill="#f6dcc0" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="letter-env-seal">?</span>
        </div>
      </div>
    </div>
  );

  return { stage, envelope };
}
