"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Plays each About section's entrance once, as it scrolls into view. */
export function AboutMotion({ children, className }: { children: ReactNode; className: string }) {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      !field.current ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = field.current.querySelectorAll<HTMLElement>("[data-about-motion]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          target.dataset.motionState = "entered";
          observer.unobserve(target);
        }
      },
      { threshold: 0.18 },
    );

    for (const target of targets) {
      // Anything already on screen at load stays put instead of flashing in.
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.dataset.motionState = "waiting";
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={field} className={className}>
      {children}
    </div>
  );
}
