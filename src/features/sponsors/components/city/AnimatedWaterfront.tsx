import React from "react";
import Image from "next/image";

/**
 * Subtle animated waterfront shimmer, horizontal sunset reflection flicker,
 * and SVG displacement ripple across the bottom waterfront band.
 */
export const AnimatedWaterfront: React.FC = () => {
  return (
    <div className="vc-waterfront-layer" aria-hidden="true">
      {/* Lightweight SVG turbulence filter for gentle water ripple */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id="vc-water-ripple" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.08"
              numOctaves="2"
              seed="4"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="10s"
                values="0.015 0.08;0.022 0.11;0.015 0.08"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Clipped bottom reflection copy with gentle ripple distortion */}
      <div className="vc-water-ripple-band">
        <Image
          src="/assets/vice-city-plate.jpg"
          alt=""
          width={1024}
          height={576}
          className="vc-water-plate-slice"
        />
      </div>

      {/* Horizontal sunset reflection shimmer bands */}
      <div className="vc-water-shimmer-bands">
        <span className="vc-shimmer-streak vc-shimmer-streak--gold" />
        <span className="vc-shimmer-streak vc-shimmer-streak--pink" />
        <span className="vc-shimmer-streak vc-shimmer-streak--peach" />
      </div>
    </div>
  );
};
