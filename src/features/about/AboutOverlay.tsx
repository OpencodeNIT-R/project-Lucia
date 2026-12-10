"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { footerRoutes, headerRoutes, routes, type SiteRoute } from "@/config/routes";
import styles from "./about.module.css";

// Same classes as the shared RouteLink (src/components/layout/RouteLink.tsx), so the links look identical.
const linkClassName =
  "rounded px-2 py-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:underline";

/**
 * Frame for the About page when the home menu opens it ("ABOUT HACKNITR"). It draws the same top bar and footer as /about,
 * so the page looks identical both ways; here "Home" goes back to the menu. Like Sponsors, the page scrolls inside this box
 * and the document underneath is locked, so scrolling About never rewinds the home intro.
 */
export function AboutOverlay({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const html = document.documentElement;
    // If the intro is still mid-animation, jump to its end first, as Sponsors does.
    if (document.querySelector(".opening:not(.done)")) {
      window.scrollTo({ top: html.scrollHeight, behavior: "instant" });
    }
    const previous = html.style.overflowY;
    const lockedAt = window.scrollY;
    html.style.setProperty("overflow-y", "hidden");

    return () => {
      html.style.setProperty("overflow-y", previous);
      window.scrollTo({ top: lockedAt, behavior: "instant" });
    };
  }, []);

  const item = (route: SiteRoute) =>
    route.href === routes.home.href ? (
      <button type="button" className={linkClassName} onClick={onClose}>
        {route.label}
      </button>
    ) : (
      <Link className={linkClassName} href={route.href} aria-current={route.href === routes.about.href ? "page" : undefined}>
        {route.label}
      </Link>
    );

  return (
    <div className={styles.overlayScroll} role="region" aria-label="About HACKNITR 8.0">
      <header className={`flex flex-wrap items-center gap-4 border-b px-4 py-4 ${styles.overlayHeader}`}>
        {item(routes.home)}
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-2 gap-y-3">
            {headerRoutes.map((route) => (
              <li key={route.href}>{item(route)}</li>
            ))}
          </ul>
        </nav>
      </header>
      {children}
      <footer className={`border-t px-4 py-4 ${styles.overlayFooter}`}>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-2 gap-y-3">
            {footerRoutes.map((route) => (
              <li key={route.href}>{item(route)}</li>
            ))}
          </ul>
        </nav>
      </footer>
    </div>
  );
}
