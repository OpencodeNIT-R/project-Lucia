"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLetterOpening } from "@/components/ui/useLetterOpening";
import { coconutCopy, coconutPuzzles } from "@/content/coconut-puzzles";
import "./coconut.css";

// Case, spaces and punctuation don't count: "Key-board!" matches "keyboard".
const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Opened by the menu when the coconut's letter is clicked. Same frame as the menu's info scenes, so ESC and "← MAIN MENU" close it.
export function CoconutPuzzle({ index, from, onClose }: { index: number; from: DOMRect | null; onClose: () => void }) {
  const puzzle = coconutPuzzles[index % coconutPuzzles.length];
  const [answer, setAnswer] = useState(""), [solved, setSolved] = useState(false), [misses, setMisses] = useState(0);
  const card = useRef<HTMLElement>(null), input = useRef<HTMLInputElement>(null);
  // The letter flies in from where it floated on the menu, opens, and its note grows into the puzzle card.
  const { stage, envelope } = useLetterOpening(from, card, () => input.current?.focus({ preventScroll: true }));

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
      {envelope}
    </>
  );
}
