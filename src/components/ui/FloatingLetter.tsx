"use client";

import { useRef, type CSSProperties } from "react";
import "./letter-opening.css";

const INK = "#1f0743";

/**
 * The small letter that springs up out of something (a cracked coconut, a crashed helicopter), then hovers, glowing and twinkling,
 * until it is clicked. `style` places its centre (left/top) and sets its width. `onOpen` gets the envelope's box, which
 * useLetterOpening flies from.
 */
export function FloatingLetter({ style, onOpen }: { style: CSSProperties; onOpen: (from: DOMRect) => void }) {
  const float = useRef<HTMLDivElement>(null);
  return (
    <button
      type="button"
      className="letter-pickup"
      style={style}
      title="Open the letter"
      aria-label="Open the letter"
      onClick={() => float.current && onOpen(float.current.getBoundingClientRect())}
    >
      <i className="letter-glow" />
      <span className="letter-pop"><span className="letter-float" ref={float}><Envelope /></span></span>
      <span className="letter-sparkle s1" /><span className="letter-sparkle s2" /><span className="letter-sparkle s3" />
    </button>
  );
}

// A cream envelope in the scene's ink line, sealed with a pink "?" wax seal.
function Envelope() {
  return (
    <svg viewBox="0 0 120 84" className="letter-svg" aria-hidden="true">
      <rect x="4" y="4" width="112" height="76" rx="6" fill="#fff3dc" stroke={INK} strokeWidth="5" />
      <path d="M6 76L50 44M114 76L70 44" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity=".55" />
      <path d="M6 8L60 50L114 8" fill="#f6dcc0" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="60" cy="50" r="13" fill="var(--pink)" stroke={INK} strokeWidth="4" />
      <text x="60" y="57" textAnchor="middle" fontSize="19" fill="var(--yellow)" style={{ fontFamily: "var(--font-anton)" }}>?</text>
    </svg>
  );
}
