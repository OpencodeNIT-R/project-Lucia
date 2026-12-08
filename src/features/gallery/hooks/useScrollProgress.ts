"use client";

import { useEffect, useRef, type RefObject } from "react";

export interface StreetCruiseFrame {
  smoothP: number;
  signedVel: number;
  absVel: number;
  smoothMX: number;
  smoothMY: number;
  timeSec: number;
  reducedMotion: boolean;
}

export interface UseScrollProgressOptions {
  /** Outer scroll track element whose vertical traversal drives progress (0..1). */
  trackRef: RefObject<HTMLElement | null>;
  /** Sticky viewport element inside the track; used for exact unpinning bounds. */
  stickyRef?: RefObject<HTMLElement | null>;
  /** Scrollable overlay container when embedded inside MainMenu instead of window. */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /** Lerp damping factor toward targetProgress per frame (default 0.08). */
  damping?: number;
  /** Static progress applied when prefers-reduced-motion is active. */
  reducedMotionProgress?: number;
  /** Frame callback invoked every rAF tick without triggering React re-renders. */
  onFrame: (frame: StreetCruiseFrame) => void;
}

const DEFAULT_DAMPING = 0.08;
const PARALLAX_DAMPING = 0.08;
const VELOCITY_DAMPING = 0.22;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * Single continuous 60fps `requestAnimationFrame` loop running for the lifetime of the
 * mounted gallery stage. Never pauses or cancels on idle scroll so ambient scene motion
 * (clouds, birds, water ripples, swaying palms, cruising Metro) runs smoothly at all times.
 */
export function useScrollProgress({
  trackRef,
  stickyRef,
  scrollContainerRef,
  damping = DEFAULT_DAMPING,
  reducedMotionProgress = 0.35,
  onFrame,
}: UseScrollProgressOptions): void {
  const onFrameRef = useRef(onFrame);

  useEffect(() => {
    onFrameRef.current = onFrame;
  }, [onFrame]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const pointerQuery = window.matchMedia(FINE_POINTER_QUERY);

    let rafId: number | null = null;
    let isDisposed = false;

    let targetP = 0;
    let smoothP = 0;
    let smoothedSignedVel = 0;
    let targetMX = 0;
    let targetMY = 0;
    let smoothMX = 0;
    let smoothMY = 0;
    let lastTimeMs = 0;
    let elapsedTime = 0;

    const computeTargetP = (): number => {
      const trackEl = trackRef.current;
      if (!trackEl) return 0;

      const trackRect = trackEl.getBoundingClientRect();
      const containerEl = scrollContainerRef?.current;
      if (containerEl) {
        const containerRect = containerEl.getBoundingClientRect();
        const stickyHeight =
          stickyRef?.current?.getBoundingClientRect().height ??
          containerRect.height;
        const scrollableDistance = Math.max(1, trackRect.height - stickyHeight);
        return clamp01(-(trackRect.top - containerRect.top) / scrollableDistance);
      }

      const stickyHeight =
        stickyRef?.current?.getBoundingClientRect().height ?? window.innerHeight;
      const scrollableDistance = Math.max(1, trackRect.height - stickyHeight);
      return clamp01(-trackRect.top / scrollableDistance);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (nowMs: number) => {
      if (isDisposed || motionQuery.matches) {
        rafId = null;
        return;
      }

      const rawDt = lastTimeMs > 0 ? Math.max(0.001, (nowMs - lastTimeMs) * 0.001) : 1 / 60;
      const dt = Math.min(rawDt, 0.05);
      lastTimeMs = nowMs;
      elapsedTime += dt;

      const frameScale = dt * 60;
      const progressAlpha = 1 - Math.pow(1 - damping, frameScale);
      const mouseAlpha = 1 - Math.pow(1 - PARALLAX_DAMPING, frameScale);
      const velAlpha = 1 - Math.pow(1 - VELOCITY_DAMPING, frameScale);

      targetP = computeTargetP();
      const rawVelocity = targetP - smoothP;
      smoothP += rawVelocity * progressAlpha;
      smoothedSignedVel += (rawVelocity * progressAlpha - smoothedSignedVel) * velAlpha;

      smoothMX += (targetMX - smoothMX) * mouseAlpha;
      smoothMY += (targetMY - smoothMY) * mouseAlpha;

      try {
        onFrameRef.current({
          smoothP: clamp01(smoothP),
          signedVel: smoothedSignedVel,
          absVel: Math.abs(smoothedSignedVel),
          smoothMX,
          smoothMY,
          timeSec: elapsedTime,
          reducedMotion: false,
        });
      } finally {
        if (!isDisposed && !motionQuery.matches) {
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };

    const startLoop = () => {
      if (isDisposed || motionQuery.matches || rafId !== null) {
        return;
      }
      lastTimeMs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerQuery.matches || motionQuery.matches) return;
      targetMX = clamp01(event.clientX / Math.max(1, window.innerWidth)) - 0.5;
      targetMY = clamp01(event.clientY / Math.max(1, window.innerHeight)) - 0.5;
    };

    const handlePointerLeave = () => {
      targetMX = 0;
      targetMY = 0;
    };

    const handleScrollOrResize = () => {
      targetP = computeTargetP();
      if (motionQuery.matches) {
        onFrameRef.current({
          smoothP: reducedMotionProgress,
          signedVel: 0,
          absVel: 0,
          smoothMX: 0,
          smoothMY: 0,
          timeSec: 0,
          reducedMotion: true,
        });
      }
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stopLoop();
        targetMX = 0;
        targetMY = 0;
        smoothMX = 0;
        smoothMY = 0;
        onFrameRef.current({
          smoothP: reducedMotionProgress,
          signedVel: 0,
          absVel: 0,
          smoothMX: 0,
          smoothMY: 0,
          timeSec: 0,
          reducedMotion: true,
        });
      } else {
        targetP = computeTargetP();
        smoothP = targetP;
        startLoop();
      }
    };

    const scrollTarget: EventTarget = scrollContainerRef?.current ?? window;
    scrollTarget.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    motionQuery.addEventListener("change", handleMotionChange);

    if (motionQuery.matches) {
      onFrameRef.current({
        smoothP: reducedMotionProgress,
        signedVel: 0,
        absVel: 0,
        smoothMX: 0,
        smoothMY: 0,
        timeSec: 0,
        reducedMotion: true,
      });
    } else {
      targetP = computeTargetP();
      smoothP = targetP;
      onFrameRef.current({
        smoothP: clamp01(smoothP),
        signedVel: 0,
        absVel: 0,
        smoothMX: 0,
        smoothMY: 0,
        timeSec: 0,
        reducedMotion: false,
      });
      startLoop();
    }

    return () => {
      isDisposed = true;
      stopLoop();
      scrollTarget.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [
    damping,
    reducedMotionProgress,
    scrollContainerRef,
    stickyRef,
    trackRef,
  ]);
}
