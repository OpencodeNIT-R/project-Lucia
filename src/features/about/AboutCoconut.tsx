"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import art from "@/content/scene-art.json";
import { coconutPuzzles } from "@/content/coconut-puzzles";
import { Envelope } from "@/features/coconut/CoconutPalm";
import { CoconutPuzzle } from "@/features/coconut/CoconutPuzzle";
import "@/features/main-menu/main-menu.css"; // the puzzle card uses the menu's info-scene look, as on the home page
import styles from "./about.module.css";

// About's copy of the home menu's hidden coconut (src/features/coconut/CoconutPalm.tsx), with the same physics and the same puzzle.
// The menu's version measures its palm and auto from the menu backdrop layout, so this one places its own palm and auto in the
// closing scene and works out the same drop from them. Hover: the tree sways. Tap: it shakes, harder each time. Third tap: the
// coconut drops, bounces, rolls to the auto's back bumper, bonks it and cracks open, and a letter floats out. Clicking the letter
// flies it into the shared puzzle (CoconutPuzzle.tsx, questions in src/content/coconut-puzzles.ts).
// Every position is in pixels on the palm image (public/intro/layers/palm-right.webp), so it all scales with the palm.
const [PW, PH] = art["palm-right"];
const [AW, AH] = art.rickshaw;
const NUT = { x: 411, y: 452, w: 38, h: 48 }; // box around the bottom-left coconut of the painted cluster: this one falls
const CX = NUT.x + NUT.w / 2;
const CY = NUT.y + NUT.h / 2;
const GROW = 2.1; // it falls towards us, so it ends up bigger
const R = ((NUT.w + NUT.h) / 4) * GROW; // its rolling radius on the floor
const TAPS = 3;
const BASE = "37.5% 98.6%"; // the trunk's foot, so the tree bends from the ground up

// The auto, parked on the left of the palm (palm-image pixels). Its rear bumper is the image's right edge.
const AUTO_H = 430;
const AUTO_W = (AUTO_H * AW) / AH;
const AUTO_RIGHT = -300;
const AUTO_BOTTOM = 1425;
const FLOOR = AUTO_BOTTOM - AUTO_H * 0.05; // the floor beside its rear wheel
const STOP = AUTO_RIGHT + R + 4;
const REST = FLOOR - R; // coconut centre when it lies on the floor

// Clickable area: a rough outline of the crown and trunk (the image box itself is mostly empty sky). Same outline as the menu's.
const outline = [[10, 250], [130, 75], [590, 0], [799, 290], [740, 630], [560, 700], [480, 560], [470, 700], [430, 1000], [390, 1250], [440, 1400],
  [90, 1420], [290, 1250], [380, 950], [420, 620], [330, 760], [170, 700], [10, 540]];
const hitShape = `polygon(${outline.map(([x, y]) => `${((100 * x) / PW).toFixed(1)}% ${((100 * y) / PH).toFixed(1)}%`).join(",")})`;
const pctX = (x: number) => `${(100 * x) / PW}%`;
const pctY = (y: number) => `${(100 * y) / PH}%`;

// The drop, from simple physics as on the menu: it falls under gravity while drifting left, bounces twice (each lower and shorter,
// losing a little sideways speed at each touch), then rolls on and brakes along the ground up to the auto's back bumper and taps it.
const FALL_MS = 760;
const BOUNCE = 0.3;
const VX = 0.5;
const GRIP = 0.92;
const HIGH = REST - CY;
const B1 = 2 * BOUNCE * FALL_MS;
const B2 = BOUNCE * B1;
const land = CX - VX * FALL_MS;
const hop1 = land - VX * GRIP * B1;
const hop2 = hop1 - VX * GRIP ** 2 * B2;
const ROLL = [0.3, 0.62, 0.6, 0.96] as const;
const ROLL_MS = ((ROLL[1] / ROLL[0]) * (hop2 - STOP)) / (VX * GRIP ** 3);
const TAP_MS = 520;
const t1 = FALL_MS;
const t2 = t1 + B1;
const t3 = t2 + B2;
const t4 = t3 + ROLL_MS;
const DROP_MS = t4 + TAP_MS;
const at = (t: number) => t / DROP_MS;
const AIR_SPIN = 120;
const spin = (x: number) => (x >= land ? (-AIR_SPIN * (CX - x)) / (CX - land) : -AIR_SPIN - ((land - x) / R) * (180 / Math.PI));
const across = (x: number, offset: number, easing = "linear", scale = GROW): Keyframe =>
  ({ offset, easing, transform: `translate(${(100 * (x - CX)) / NUT.w}%,0) rotate(${spin(x)}deg) scale(${scale})` });
const down = (y: number, offset: number, easing?: string): Keyframe => ({ offset, easing, translate: `0 ${(100 * (y - CY)) / NUT.h}%` });
const acrossFrames: Keyframe[] = [
  across(CX, 0, "linear", 1),
  across(land, at(t1)),
  across(hop1, at(t2)),
  across(hop2, at(t3), `cubic-bezier(${ROLL.join(",")})`),
  across(STOP, at(t4), "ease-out"),
  across(STOP + 3, at(t4 + 220), "ease-in-out"),
  across(STOP + 1, 1),
];
const rising = "cubic-bezier(.33,.67,.67,1)";
const falling = "cubic-bezier(.33,0,.67,.33)";
const downFrames: Keyframe[] = [
  down(CY, 0, falling),
  down(REST, at(t1), rising),
  down(REST - BOUNCE ** 2 * HIGH, at(t1 + B1 / 2), falling),
  down(REST, at(t2), rising),
  down(REST - BOUNCE ** 4 * HIGH, at(t2 + B2 / 2), falling),
  down(REST, at(t3)),
  down(REST, 1),
];

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// A decaying wobble: rotate a degrees, swing back, settle.
const wobble = (a: number) => [0, a, -0.8 * a, 0.55 * a, -0.3 * a, 0.12 * a, 0].map((d) => ({ transform: `rotate(${d}deg)` }));

type Phase = "hang" | "fall" | "open" | "sent";

const nutBox: CSSProperties = { left: pctX(NUT.x), top: pctY(NUT.y), width: pctX(NUT.w), height: pctY(NUT.h) };
// The coconut is a window onto the palm image itself, so it is exactly the painted one.
const nutArt: CSSProperties = {
  backgroundImage: "url(/intro/layers/palm-right.webp)",
  backgroundSize: `${(100 * PW) / NUT.w}% ${(100 * PH) / NUT.h}%`,
  backgroundPosition: `${(100 * NUT.x) / (PW - NUT.w)}% ${(100 * NUT.y) / (PH - NUT.h)}%`,
};

export function AboutCoconut() {
  const shake = useRef<HTMLDivElement>(null);
  const nut = useRef<HTMLDivElement>(null);
  const swing = useRef<HTMLDivElement>(null);
  const letter = useRef<HTMLDivElement>(null);
  const taps = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [hover, setHover] = useState(false);
  const [phase, setPhase] = useState<Phase>("hang");
  const [round, setRound] = useState(0); // each coconut is a new element, as on the menu
  const [puzzle, setPuzzle] = useState<{ index: number; from: DOMRect } | null>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // Esc closes the puzzle. Inside the home menu, the layer's aria-modal tells the menu's own Esc handler to leave About open.
  useEffect(() => {
    if (!puzzle) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPuzzle(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [puzzle]);

  // Once the puzzle is up, grow a fresh coconut so the egg can be found again, as often as you like.
  const regrow = () =>
    later(1400, () => {
      taps.current = 0;
      setRound((r) => r + 1);
      setPhase("hang");
    });

  const drop = () => {
    setPhase("fall");
    nut.current?.animate(downFrames, { duration: DROP_MS, fill: "forwards" });
    const fall = nut.current?.animate(acrossFrames, { duration: DROP_MS, fill: "forwards" });
    if (fall) fall.onfinish = () => setPhase("open");
  };

  const tap = () => {
    if (phase !== "hang") return;
    const count = ++taps.current;
    if (reduceMotion()) {
      if (count >= TAPS) setPhase("open");
      return;
    }
    shake.current?.animate(wobble(0.9 + 0.8 * count), { duration: 650 + 80 * count, easing: "ease-out" });
    swing.current?.animate(wobble(9 * count), { duration: 700, easing: "ease-out" });
    if (count >= TAPS) later(220, drop); // let go near the top of the last shake
  };

  const send = () => {
    if (phase !== "open" || !letter.current) return;
    setPuzzle({ index: Math.floor(Math.random() * coconutPuzzles.length), from: letter.current.getBoundingClientRect() });
    setPhase("sent");
    regrow();
  };

  const cracked = phase === "open" || phase === "sent";

  return (
    <>
      <div className={`coco-tree${hover ? " hover" : ""} ${styles.eggPalm}`}>
        <span
          className={styles.eggAuto}
          style={{ left: pctX(AUTO_RIGHT - AUTO_W), top: pctY(AUTO_BOTTOM - AUTO_H), width: pctX(AUTO_W), height: pctY(AUTO_H) }}
          aria-hidden="true"
        />
        <div className="coco-shake" ref={shake} style={{ transformOrigin: BASE }}>
          <div className="coco-sway" style={{ transformOrigin: BASE }}>
            <span className={styles.eggPalmArt} aria-hidden="true" />
            <i className="coco-scar" style={nutBox} />
            {!cracked && (
              <div key={round} className={`coco-nut${round ? " regrow" : ""}`} ref={nut} style={nutBox}>
                <div className="coco-swing" ref={swing}>
                  <span className={styles.eggNutArt} style={nutArt} />
                </div>
              </div>
            )}
            <button
              type="button"
              className={`coco-hit ${styles.eggHit}`}
              style={{ clipPath: hitShape }}
              onPointerEnter={() => setHover(true)}
              onPointerLeave={() => setHover(false)}
              onClick={tap}
              aria-label="Palm tree"
            />
          </div>
        </div>
        {phase === "fall" && (
          <>
            <i className="coco-dust" style={{ left: pctX(land), top: pctY(FLOOR), width: pctX(NUT.w * GROW * 2.4), animationDelay: `${t1}ms` }} />
            <i className="coco-bonk" style={{ left: pctX(STOP - R), top: pctY(REST), width: pctX(NUT.w * GROW * 1.2), animationDelay: `${t4}ms` }} />
          </>
        )}
        {cracked && (
          <div className={`coco-halves${phase === "sent" ? " out" : ""}`} style={{ left: pctX(STOP), top: pctY(FLOOR), width: pctX(NUT.w * GROW * 2.4) }}>
            <i className="coco-burst" />
            <Half side="left" />
            <Half side="right" />
          </div>
        )}
        {phase === "open" && (
          <button
            type="button"
            className={`coco-letter ${styles.eggLetter}`}
            style={{ left: pctX(STOP + R), top: pctY(FLOOR - 2 * R - 140), width: pctX(170) }}
            onClick={send}
            aria-label="Open the hidden letter"
          >
            <i className="coco-glow" />
            <div className="coco-letter-pop">
              <div className="coco-letter-float" ref={letter}>
                <Envelope />
              </div>
            </div>
            <span className="coco-sparkle s1" />
            <span className="coco-sparkle s2" />
            <span className="coco-sparkle s3" />
          </button>
        )}
      </div>

      {/* Rendered straight into <body>, so it covers the whole screen even when About is open inside the home menu. */}
      {puzzle &&
        createPortal(
          <div className={`scene-layer ${styles.eggLayer}`} role="dialog" aria-modal="true" aria-label="Hidden puzzle">
            <button type="button" className={`back ${styles.eggBack}`} onClick={() => setPuzzle(null)}>
              ← BACK <kbd>ESC</kbd>
            </button>
            <CoconutPuzzle index={puzzle.index} from={puzzle.from} onClose={() => setPuzzle(null)} />
          </div>,
          document.body,
        )}
    </>
  );
}

// The two halves, drawn like the menu's: mauve-brown shell, deep purple ink line, cream flesh.
const INK = "#1f0743";

function Half({ side }: { side: "left" | "right" }) {
  const id = `about-coco-half-${side}`;
  return (
    <svg viewBox="0 0 100 70" className={`coco-svg coco-half ${side}`}>
      <defs>
        <radialGradient id={id} cx="36%" cy="30%" r="80%">
          <stop offset="0" stopColor="#e0a08e" />
          <stop offset=".45" stopColor="#a8687a" />
          <stop offset="1" stopColor="#5a2660" />
        </radialGradient>
      </defs>
      <path d="M4 26C4 54 26 67 50 67C74 67 96 54 96 26Z" fill={`url(#${id})`} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <g stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".75">
        <path d="M70 56q9-6 12-15" />
        <path d="M24 54q-6-5-8-12" />
      </g>
      <ellipse cx="50" cy="26" rx="46" ry="20" fill="#fff3dc" stroke={INK} strokeWidth="5" />
      <ellipse cx="50" cy="28" rx="32" ry="12" fill="#efd4b6" />
      <ellipse cx="41" cy="25" rx="12" ry="3.4" fill="#fff" opacity=".9" />
    </svg>
  );
}
