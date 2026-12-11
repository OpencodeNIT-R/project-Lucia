"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ABOUT_BOARD_PINS, type BoardPin } from "@/content/about-board";
import "./about-board.css";

const FALLBACKS = ["/about/scenery-1.jpg", "/about/builder-1.jpg", "/about/organizer-1.jpg"];
const TILTS = [-5, 4, -3, 6, -4, 3];

function resolvePin(pin: BoardPin, index: number, total: number) {
  let autoX = 50, autoY = 48;
  if (total > 1 && total <= 6) {
    autoX = 18 + (index / (total - 1)) * 64;
    autoY = index % 2 === 0 ? 29 : 65;
  } else if (total > 6) {
    const rows = total > 8 ? 3 : 2, cols = Math.ceil(total / rows);
    const row = index % rows, col = Math.floor(index / rows);
    autoX = cols === 1 ? 50 : 18 + (col / (cols - 1)) * 64;
    autoY = rows === 2 ? (row === 0 ? 29 : 66) : [24, 50, 74][row];
  }
  return {
    ...pin,
    x: pin.x ?? Number(autoX.toFixed(1)),
    y: pin.y ?? autoY,
    rotate: pin.rotate ?? TILTS[index % TILTS.length],
    code: pin.code ?? `File ${String(index + 1).padStart(2, "0")}`,
    stamp: pin.stamp ?? "Mission Passed · Respect +",
    description: pin.caption ?? pin.note ?? "",
  };
}

const subNarrow = (cb: () => void) => {
  const mq = window.matchMedia("(max-width: 760px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getNarrow = () => typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches;

export function AboutBoard({ onClose }: { onClose?: () => void }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<string, true>>({});
  const isNarrow = useSyncExternalStore(subNarrow, getNarrow, () => false);
  const pins = useMemo(() => ABOUT_BOARD_PINS.map((p, i) => resolvePin(p, i, ABOUT_BOARD_PINS.length)), []);
  const n = pins.length;
  const pin = activeIndex !== null ? pins[activeIndex] ?? null : null;
  const step = (dir: 1 | -1) => setActiveIndex((i) => (i === null || n === 0 ? 0 : (i + dir + n) % n));
  const markFailed = (src: string) => setFailed((prev) => (prev[src] ? prev : { ...prev, [src]: true }));

  const zoom = pin ? (isNarrow ? 1.85 : 2.4) : 1;
  const tx = pin ? 50 - pin.x * zoom : 0;
  const ty = pin ? 50 - pin.y * zoom : 0;
  const worldStyle = { "--tx": `${tx}%`, "--ty": `${ty}%`, "--zoom": zoom } as CSSProperties;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); setActiveIndex(null); }
      else if (e.key === "ArrowRight") { e.preventDefault(); setActiveIndex((i) => (i === null || n === 0 ? 0 : (i + 1) % n)); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); setActiveIndex((i) => (i === null || n === 0 ? 0 : (i - 1 + n) % n)); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [activeIndex, n]);

  return (
    <section className="ab-board" aria-label="About HackNITR planning board">
      <header className="ab-bar">
        <div>
          <p className="ab-kicker">OPENCODE // NIT ROURKELA</p>
          <h2 className="ab-heading">HEIST PLANNING BOARD</h2>
        </div>
        <div className="ab-bar-right">
          <span className="ab-hint">{pin ? `${pin.code} · ${pin.title}` : "Select any evidence pin"}</span>
          {onClose && <button type="button" className="ab-close-menu" onClick={onClose}>← MENU</button>}
        </div>
      </header>

      <div className={`about-board__stage${pin ? " is-zoomed" : ""}`}>
        {pin && <button type="button" className="ab-zoom-bg" aria-label="Zoom out to board" onClick={() => setActiveIndex(null)} />}

        <div className="about-board__world" style={worldStyle}>
          <svg className="ab-strings" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {pins.slice(0, -1).map((p, i) => (
              <line key={p.id} x1={p.x} y1={p.y} x2={pins[i + 1].x} y2={pins[i + 1].y} />
            ))}
          </svg>

          <div className="ab-prop is-gh" aria-hidden="true">
            <span className="ab-tack" />
            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>
            <span>GITHUB // REPO</span>
          </div>
          <div className="ab-prop is-git" aria-hidden="true">
            <span className="ab-tack" />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="8" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M6 8.5v7M18 10.5c0 3-3 4.5-12 4.5" /></svg>
            <span>GIT // MAIN</span>
          </div>

          <div className="ab-pins">
            {pins.map((p, i) => {
              const isSel = activeIndex === i, fb = FALLBACKS[i % FALLBACKS.length], src = failed[p.src] ? fb : p.src;
              const hidden = Boolean(failed[p.src] && failed[fb]);
              return (
                <button key={p.id} type="button" className={`ab-pin${isSel ? " is-active" : ""}`}
                  style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--rot": `${p.rotate}deg` } as CSSProperties}
                  onClick={() => setActiveIndex(isSel ? null : i)} aria-expanded={isSel}
                  aria-label={isSel ? `Zoom out from ${p.title}` : `Zoom into ${p.code} ${p.title}`}>
                  <span className="ab-tack" aria-hidden="true" />
                  <span className="ab-photo">
                    {!hidden && <Image src={src} alt={p.title} fill sizes="(max-width: 760px) 48vw, 480px" unoptimized className="ab-img" onError={() => markFailed(src)} />}
                    <span className="ab-stamp">{p.stamp}</span>
                  </span>
                  <span className="ab-caption"><b>{p.code}</b><span>{p.title}</span></span>
                </button>
              );
            })}
          </div>
        </div>

        {pin && (
          <div className="ab-hud">
            <button type="button" className="ab-back-pill" onClick={() => setActiveIndex(null)}>← BACK [ESC]</button>
            <div className="ab-debrief" role="region" aria-live="polite" aria-label={`${pin.title} details`}>
              <div className="ab-debrief-copy">
                <span className="ab-debrief-code">{pin.code}</span>
                <h3>{pin.title}</h3>
                {pin.description && <p>{pin.description}</p>}
              </div>
              <div className="ab-debrief-arrows">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo">◀</button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo">▶</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
