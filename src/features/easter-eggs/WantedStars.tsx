"use client";

import "./easter-eggs.css";

/** Five-star GTA-style readout; hidden by the caller when the level is zero. */
export function WantedStars({ stars }: { stars: number }) {
  if (stars <= 0) return null;
  return (
    <div className="eg-wanted" role="status" aria-label={`Wanted level ${stars} of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= stars ? "is-on" : undefined} aria-hidden="true">★</span>
      ))}
    </div>
  );
}
