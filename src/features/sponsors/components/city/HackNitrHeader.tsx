"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { headerRoutes, routes } from "@/config/routes";
import { HACKNITR_NAV } from "../../data/sponsors";

interface HackNitrHeaderProps {
  onClose?: () => void;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Minimal HackNITR 8.0 navigation bar matching the reference design:
 * HACKNITR 8.0 on left, thin white rule, ABOUT | TRACKS | PRIZES | FAQ | REGISTER → on right,
 * wired to Next.js App Router routes and supporting MainMenu overlay close when provided.
 */
export const HackNitrHeader: React.FC<HackNitrHeaderProps> = ({
  onClose,
  scrollContainerRef,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    const onScroll = () => {
      const top = container ? container.scrollTop : window.scrollY;
      setScrolled(top > 40);
    };

    onScroll();
    const target: HTMLElement | Window = container ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [scrollContainerRef]);

  const navLinks = headerRoutes.filter((r) => r.href !== routes.register.href);

  return (
    <header className={`vc-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="vc-header-inner">
        <div className="vc-header-left">
          {onClose && (
            <button type="button" className="back" onClick={onClose}>
              ← MAIN MENU <kbd>ESC</kbd>
            </button>
          )}
          <Link href={routes.home.href} className="vc-brand" aria-label="HackNITR 8.0 Home">
            <span className="vc-brand-main">{HACKNITR_NAV.brandMain}</span>
            <span className="vc-brand-ver">{HACKNITR_NAV.brandVersion}</span>
          </Link>
        </div>

        <div className="vc-header-rule" aria-hidden="true" />

        <nav className="vc-nav" aria-label="Primary Navigation">
          {navLinks.map((route, idx) => (
            <React.Fragment key={route.href}>
              {idx > 0 && (
                <span className="vc-nav-pipe" aria-hidden="true">
                  |
                </span>
              )}
              <Link href={route.href} className="vc-nav-item">
                {route.label.toUpperCase()}
              </Link>
            </React.Fragment>
          ))}

          <Link href={routes.register.href} className="vc-register-pill">
            <span>{routes.register.label.toUpperCase()}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};
