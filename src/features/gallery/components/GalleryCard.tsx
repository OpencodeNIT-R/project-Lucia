"use client";

import Image from "next/image";
import { CardArtwork } from "@/features/gallery/components/CardArtwork";
import type { GalleryItem } from "@/content/galleryItems";
import "@/features/gallery/gallery.css";

export interface GalleryCardProps {
  item: GalleryItem;
  index: number;
  isActive: boolean;
  isReducedMotion: boolean;
  onOpen: (index: number, triggerEl: HTMLButtonElement) => void;
  setCardRef: (index: number, el: HTMLDivElement | null) => void;
}

function formatFrameNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/**
 * Theme-synced frosted glass photo frame positioned inside the 3D Street Cruise corridor
 * (or flat horizontal strip when prefers-reduced-motion is active).
 */
export function GalleryCard({
  item,
  index,
  isActive,
  isReducedMotion,
  onOpen,
  setCardRef,
}: GalleryCardProps) {
  const frameNumber = formatFrameNumber(index);
  const laneSign = index % 2 === 0 ? -1 : 1;
  const verticalStaggerPx = index % 2 === 0 ? -12 : 14;

  return (
    <div
      ref={(el) => setCardRef(index, el)}
      className={isReducedMotion ? "gal-reduced-card-wrap" : "gal-card-wrap"}
      data-lane={laneSign}
      style={
        isReducedMotion
          ? undefined
          : ({
              "--lane-sign": laneSign,
              "--lane-y": `${verticalStaggerPx}px`,
            } as React.CSSProperties)
      }
    >
      <button
        type="button"
        className="gal-card-button"
        data-active={isActive ? "true" : "false"}
        onClick={(event) => onOpen(index, event.currentTarget)}
        aria-label={`Open frame ${frameNumber}: ${item.title}`}
      >
        <span
          className="gal-card-corner gal-card-corner-tl"
          aria-hidden="true"
        />
        <span
          className="gal-card-corner gal-card-corner-tr"
          aria-hidden="true"
        />
        <span
          className="gal-card-corner gal-card-corner-bl"
          aria-hidden="true"
        />
        <span
          className="gal-card-corner gal-card-corner-br"
          aria-hidden="true"
        />

        <div className="gal-card-header">
          <span className="gal-card-camera-label">{item.cameraLabel}</span>
          <span className="gal-card-frame-index">{frameNumber}</span>
        </div>

        <div className="gal-card-aperture" aria-hidden="true">
          {item.image ? (
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(max-width: 640px) 75vw, 380px"
              className="gal-card-artwork-img"
            />
          ) : (
            <CardArtwork kind={item.artwork} className="gal-card-artwork-svg" />
          )}
        </div>

        <div className="gal-card-footer">
          <p className="gal-card-title">{item.title}</p>
          <p className="gal-card-meta">
            <span>{item.location}</span>
            <span className="gal-card-meta-sep" aria-hidden="true">
              ·
            </span>
            <span>{item.timestamp}</span>
          </p>
        </div>
      </button>
    </div>
  );
}
