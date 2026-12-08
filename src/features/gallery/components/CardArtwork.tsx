import { useId } from "react";
import type { GalleryArtworkKind } from "@/content/galleryItems";

export interface CardArtworkProps {
  kind: GalleryArtworkKind;
  className?: string;
}

/**
 * Vector HackNITR gallery artwork per moment; swapped out automatically
 * whenever a real `image` asset is supplied on a `GalleryItem`.
 */
export function CardArtwork({ kind, className }: CardArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const gradSky = `${uid}-sky`;
  const gradGlow = `${uid}-glow`;

  switch (kind) {
    case "sunrise":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradSky} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2CD2E8" />
              <stop offset="55%" stopColor="#FF9AC2" />
              <stop offset="100%" stopColor="#421C6D" />
            </linearGradient>
            <linearGradient id={gradGlow} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE28A" />
              <stop offset="100%" stopColor="#FF5E9C" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${gradSky})`} />
          <circle cx="160" cy="108" r="46" fill={`url(#${gradGlow})`} />
          <path d="M0 140 L75 104 L140 132 L212 96 L320 136 L320 200 L0 200 Z" fill="#1C1048" />
          <rect x="0" y="140" width="320" height="2" fill="#FFE28A" opacity="0.6" />
        </svg>
      );

    case "soundwave":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradSky} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B1464" />
              <stop offset="100%" stopColor="#581C74" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${gradSky})`} />
          {[56, 80, 104, 128, 152, 176, 200, 224, 248].map((x, idx) => {
            const heights = [36, 72, 114, 88, 134, 98, 118, 66, 42];
            const h = heights[idx];
            const y = 100 - h / 2;
            const fill = idx % 2 === 0 ? "#43D4F5" : "#FF5E9C";
            return (
              <rect key={x} x={x} y={y} width="12" height={h} rx="6" fill={fill} />
            );
          })}
        </svg>
      );

    case "laptops":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <rect width="320" height="200" fill="#18124B" />
          <circle cx="255" cy="48" r="28" fill="#FF5E9C" opacity="0.28" />
          <rect x="44" y="54" width="150" height="92" rx="8" fill="#2A206E" stroke="#43D4F5" strokeWidth="2.5" />
          <rect x="56" y="68" width="76" height="8" rx="4" fill="#FFE28A" />
          <rect x="56" y="86" width="114" height="6" rx="3" fill="#FF5E9C" />
          <rect x="56" y="100" width="92" height="6" rx="3" fill="#43D4F5" />
          <rect x="56" y="114" width="68" height="6" rx="3" fill="#E2E8FF" opacity="0.65" />
          <path d="M26 146 L214 146 L232 162 L12 162 Z" fill="#372985" />
          <rect x="218" y="88" width="66" height="58" rx="6" fill="#23195C" stroke="#FFE28A" strokeWidth="2" />
          <circle cx="251" cy="117" r="14" fill="#FFE28A" opacity="0.9" />
        </svg>
      );

    case "stage":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradSky} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B1464" />
              <stop offset="100%" stopColor="#7C2976" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${gradSky})`} />
          <polygon points="75,0 135,145 35,145" fill="#43D4F5" opacity="0.24" />
          <polygon points="245,0 285,145 185,145" fill="#FF5E9C" opacity="0.26" />
          <rect x="64" y="42" width="192" height="86" rx="8" fill="#120B36" stroke="#FFE28A" strokeWidth="2" />
          <circle cx="160" cy="85" r="22" fill="#FF5E9C" />
          <rect x="20" y="145" width="280" height="55" fill="#140C38" />
        </svg>
      );

    case "mentors":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <rect width="320" height="200" fill="#1F165A" />
          <rect x="34" y="28" width="252" height="122" rx="10" fill="#2E2278" stroke="#FFFFFF" strokeOpacity="0.35" />
          <circle cx="96" cy="84" r="22" fill="#FFE28A" />
          <path d="M56 146 C56 122 136 122 136 146 Z" fill="#43D4F5" />
          <rect x="150" y="60" width="108" height="10" rx="5" fill="#FF5E9C" />
          <rect x="150" y="80" width="84" height="8" rx="4" fill="#FFFFFF" opacity="0.7" />
          <rect x="150" y="98" width="96" height="8" rx="4" fill="#FFE28A" opacity="0.85" />
        </svg>
      );

    case "dusk":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradSky} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#24165E" />
              <stop offset="50%" stopColor="#AE3178" />
              <stop offset="100%" stopColor="#FFA26B" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${gradSky})`} />
          <circle cx="110" cy="108" r="34" fill="#FFE28A" opacity="0.88" />
          <rect x="0" y="138" width="320" height="62" fill="#1A1044" />
          <rect x="28" y="96" width="38" height="42" fill="#2A175E" />
          <rect x="190" y="82" width="54" height="56" fill="#241456" />
          <rect x="252" y="102" width="44" height="36" fill="#1C1048" />
        </svg>
      );

    case "huddle":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <rect width="320" height="200" fill="#1A124E" />
          <circle cx="160" cy="100" r="70" fill="#FF5E9C" opacity="0.16" />
          <circle cx="160" cy="100" r="46" fill="#43D4F5" opacity="0.22" />
          <circle cx="160" cy="100" r="22" fill="#FFE28A" />
          <circle cx="98" cy="112" r="14" fill="#43D4F5" />
          <circle cx="222" cy="112" r="14" fill="#FF5E9C" />
          <path d="M52 178 C64 134 256 134 268 178 Z" fill="#120B34" />
        </svg>
      );

    case "judging":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <rect width="320" height="200" fill="#171044" />
          <rect x="38" y="34" width="166" height="106" rx="8" fill="#261B66" stroke="#43D4F5" strokeWidth="2" />
          <polygon points="104,64 146,88 104,112" fill="#FFE28A" />
          <rect x="220" y="48" width="64" height="24" rx="12" fill="#FF5E9C" />
          <rect x="220" y="84" width="64" height="12" rx="6" fill="#43D4F5" />
          <rect x="220" y="108" width="48" height="12" rx="6" fill="#E2E8FF" opacity="0.65" />
          <rect x="0" y="154" width="320" height="46" fill="#100A2E" />
        </svg>
      );

    case "trophy":
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradSky} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B1464" />
              <stop offset="100%" stopColor="#581C74" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${gradSky})`} />
          <circle cx="160" cy="86" r="56" fill="#FFE28A" opacity="0.2" />
          <path d="M126 46 H194 V86 C194 108 176 122 160 122 C144 122 126 108 126 86 Z" fill="#FFE28A" />
          <rect x="152" y="122" width="16" height="26" fill="#FFBA52" />
          <rect x="130" y="148" width="60" height="14" rx="4" fill="#FF5E9C" />
          <circle cx="84" cy="60" r="5" fill="#43D4F5" />
          <circle cx="242" cy="54" r="6" fill="#FF5E9C" />
        </svg>
      );

    case "skyline":
    default:
      return (
        <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradSky} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#120E3E" />
              <stop offset="65%" stopColor="#6D247B" />
              <stop offset="100%" stopColor="#FF5E9C" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${gradSky})`} />
          <rect x="26" y="88" width="42" height="112" fill="#171044" />
          <rect x="82" y="62" width="54" height="138" fill="#1B134F" />
          <rect x="152" y="48" width="48" height="152" fill="#140D3B" />
          <rect x="216" y="74" width="66" height="126" fill="#19114A" />
          <circle cx="108" cy="96" r="4" fill="#FFE28A" />
          <circle cx="176" cy="82" r="4" fill="#43D4F5" />
          <circle cx="246" cy="108" r="4" fill="#FFE28A" />
        </svg>
      );
  }
}
