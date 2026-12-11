"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./easter-eggs.css";

// Long enough for the stars to tick in and the chase to sink in.
const AUTO_CLOSE_MS = 4_000;

/** Text-free five-star wanted animation, pinned to the upper-right corner. */
export function WantedPopup({ onDone }: { onDone: () => void }) {
  const done = useRef(onDone);

  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const timer = window.setTimeout(() => done.current(), AUTO_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="eg-wantedpop" role="status" aria-label="Wanted level five of five">
      <span className="eg-wantedpop-glow" aria-hidden="true" />
      {[0, 1, 2, 3, 4].map((index) => (
        <span
          key={index}
          className="eg-wantedpop-star"
          style={{ "--i": index } as CSSProperties}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}
