import React, { useEffect, useEffectEvent, useRef } from 'react';
import { startHeliCrash } from '../../lib/heliCrash';

/**
 * Vice City sunset helicopter flying smoothly across the skyline,
 * with independently rotating main & tail rotor blades and subtle vertical bobbing.
 * Two taps is the wanted-level easter egg: the second one sends it down on the
 * scripted crash in lib/heliCrash.ts, shaped by where and when it was hit.
 */
export const AnimatedHelicopter: React.FC<{
  onHit?: () => void;
  onSettle?: (wreck: DOMRect) => void;
  hits?: number;
  crashed?: boolean;
  gone?: boolean;
}> = ({ onHit, onSettle, hits = 0, crashed = false, gone = false }) => {
  const flightRef = useRef<HTMLDivElement>(null);
  const bobRef = useRef<HTMLDivElement>(null);
  const hitPoint = useRef<{ x: number; y: number } | null>(null);
  const settle = useEffectEvent((wreck: DOMRect) => onSettle?.(wreck));

  useEffect(() => {
    if (!crashed || !flightRef.current || !bobRef.current) return;
    return startHeliCrash(flightRef.current, bobRef.current, { hit: hitPoint.current, onSettle: settle });
  }, [crashed]);

  return (
    <div
      ref={flightRef}
      className={`vc-heli-flight${hits > 0 ? " is-damaged" : ""}${crashed ? " is-crashing" : ""}${gone ? " is-gone" : ""}`}
    >
      <div ref={bobRef} className="vc-heli-bob" aria-hidden="true">
        <svg viewBox="0 0 180 72" className="vc-heli-svg" fill="none">
          {/* Landing skids */}
          <path
            d="M52 55H106M64 46L61 55M92 46L95 55M48 52L52 55M106 55L111 52"
            stroke="#3d1e4f"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Tail boom & stabilizer */}
          <path
            d="M95 31L152 25L158 18L162 18L158 29L150 32L96 38Z"
            fill="#4d245d"
          />

          {/* Fuselage body */}
          <path
            d="M44 37C46 27 59 22 76 22C90 22 99 27 102 35C101 44 90 48 72 48C55 48 43 44 44 37Z"
            fill="#472056"
          />

          {/* Warm sunset highlight & tinted cockpit windshield */}
          <path
            d="M46 36C49 28 60 25 71 25L74 36C62 38 50 38 46 36Z"
            fill="#ff9ec4"
            opacity="0.72"
          />
          <path
            d="M72 24C84 24 94 27 98 33"
            stroke="#ffd48a"
            strokeWidth="1.6"
            opacity="0.65"
          />

          {/* Rotor mast */}
          <rect x="74" y="14" width="4" height="9" fill="#3b1b49" />

          {/* Independently spinning main rotor blades */}
          <g className="vc-heli-main-rotor">
            <ellipse cx="76" cy="14" rx="68" ry="3.2" fill="#ffd9a6" opacity="0.28" />
            <line x1="8" y1="14" x2="144" y2="14" stroke="#472056" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="28" y1="12.5" x2="124" y2="15.5" stroke="#ff9bc9" strokeWidth="1.2" opacity="0.7" />
          </g>

          {/* Independently spinning tail rotor */}
          <g className="vc-heli-tail-rotor">
            <circle cx="157" cy="24" r="7.5" stroke="#ffd9a6" strokeWidth="1" opacity="0.32" />
            <line x1="157" y1="16" x2="157" y2="32" stroke="#472056" strokeWidth="2" strokeLinecap="round" />
            <line x1="149" y1="24" x2="165" y2="24" stroke="#472056" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Anti-collision navigation light */}
          <circle cx="101" cy="40" r="2.2" fill="#ff74b8" className="vc-heli-strobe" />
        </svg>
      </div>
      {!crashed && onHit && (
        <button
          type="button"
          className="vc-heli-hit"
          onClick={(event) => {
            // detail 0 means keyboard activation, which has no real pointer position.
            hitPoint.current = event.detail > 0 ? { x: event.clientX, y: event.clientY } : null;
            onHit();
          }}
          aria-label="Shake the skyline helicopter"
        />
      )}
    </div>
  );
};
