import React from "react";
import Image from "next/image";
import type { LogoGlyph, SponsorEntry } from "../../data/sponsors";

function PlaceholderGlyph({ glyph }: { glyph: LogoGlyph }) {
  switch (glyph) {
    case 'crown':
      return (
        <svg viewBox="0 0 48 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <path
            d="M4 28L9 10L18 18L24 5L30 18L39 10L44 28H4Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <rect x="6" y="30" width="36" height="3.2" fill="currentColor" />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <path
            d="M21 3L7 20H17L15 33L29 16H19L21 3Z"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <polygon points="18,4 32,30 4,30" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="18" y1="4" x2="18" y2="30" stroke="currentColor" strokeWidth="1.8" opacity="0.7" />
        </svg>
      );
    case 'chip':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <rect x="10" y="10" width="16" height="16" stroke="currentColor" strokeWidth="2.5" />
          <rect x="14.5" y="14.5" width="7" height="7" fill="currentColor" opacity="0.8" />
          <path d="M14 5V10M22 5V10M14 26V31M22 26V31M5 14H10M5 22H10M26 14H31M26 22H31" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 42 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <path d="M4 14C10 8 15 20 21 14C27 8 32 20 38 14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M4 23C10 17 15 29 21 23C27 17 32 29 38 23" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <path d="M18 3L22 14L33 18L22 22L18 33L14 22L3 18L14 14L18 3Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <rect x="6" y="6" width="10" height="10" stroke="currentColor" strokeWidth="2.4" />
          <rect x="20" y="6" width="10" height="10" fill="currentColor" opacity="0.75" />
          <rect x="6" y="20" width="10" height="10" fill="currentColor" opacity="0.75" />
          <rect x="20" y="20" width="10" height="10" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    case 'diamond':
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className="vc-glyph-svg" aria-hidden="true">
          <polygon points="18,4 32,18 18,32 4,18" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="18,11 25,18 18,25 11,18" fill="currentColor" opacity="0.6" />
        </svg>
      );
  }
}

export const SponsorArtwork: React.FC<{ sponsor: SponsorEntry; variant?: 'skyline' | 'showcase' }> = ({
  sponsor,
  variant = 'skyline',
}) => {
  if (sponsor.logoUrl) {
    return (
      <Image
        src={sponsor.logoUrl}
        alt={sponsor.name}
        width={240}
        height={120}
        unoptimized
        className={`vc-billboard-logo-img vc-billboard-logo-img--${variant}`}
      />
    );
  }

  return (
    <div className={`vc-billboard-placeholder vc-billboard-placeholder--${variant}`}>
      <span className="vc-placeholder-glyph" aria-hidden="true">
        <PlaceholderGlyph glyph={sponsor.glyph} />
      </span>
      <span className="vc-placeholder-text">{sponsor.placeholderLabel}</span>
    </div>
  );
};

interface CityBillboardProps {
  sponsor: SponsorEntry;
  flickerDelay?: string;
}

/**
 * Interactive sponsor billboard mounted directly onto a building facade in the
 * Vice City sunset skyline. Preserves the pale yellow/pink palm billboard glow,
 * illuminates on hover with a neon outline + tooltip, and opens sponsor URL on click.
 */
export const CityBillboard: React.FC<CityBillboardProps> = ({
  sponsor,
  flickerDelay = '0s',
}) => {
  const { placement } = sponsor;
  const hasUrl = Boolean(sponsor.websiteUrl);

  const Tag = hasUrl ? 'a' : 'div';
  const linkProps = hasUrl
    ? {
        href: sponsor.websiteUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : {};

  return (
    <Tag
      {...linkProps}
      className={`vc-city-billboard vc-tier--${sponsor.tier} vc-orient--${placement.orientation}`}
      style={{
        left: placement.left,
        top: placement.top,
        width: placement.width,
        height: placement.height,
        transform: placement.transform,
        animationDelay: flickerDelay,
      }}
      aria-label={`${sponsor.name} — ${sponsor.tier} sponsor`}
      tabIndex={hasUrl ? undefined : 0}
    >
      <div className="vc-billboard-surface">
        <div className="vc-billboard-logo-stage">
          <SponsorArtwork sponsor={sponsor} variant="skyline" />
        </div>
      </div>

      {/* Tasteful hover tooltip */}
      <div className="vc-billboard-tooltip" role="tooltip">
        <span className="vc-tooltip-tier">{sponsor.tier.toUpperCase()}</span>
        <strong className="vc-tooltip-name">{sponsor.name}</strong>
        <span className="vc-tooltip-tag">{sponsor.tagline}</span>
      </div>
    </Tag>
  );
};
