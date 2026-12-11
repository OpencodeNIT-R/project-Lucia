import type { ReactNode } from "react";
import { RouteLink } from "@/components/layout/RouteLink";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

const col1 = [routes.about, routes.tracks, routes.prizes, routes.schedule] as const;
const col2 = [routes.sponsors, routes.team, routes.faq, routes.register] as const;

const socials: readonly { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "X (Twitter)",
    href: "https://x.com/hacknitr",
    icon: <path fill="currentColor" stroke="none" d="M18.2 3h3l-6.6 7.5L22.3 21h-6l-4.7-6.2L6.2 21h-3l7-8L2.8 3h6.1l4.3 5.7L18.2 3zm-1 16.2h1.7L8 4.7H6.2l11 14.5z" />,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/hacknitr",
    icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  },
  {
    label: "Discord",
    href: "https://discord.gg/hacknitr",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/hacknitr",
    icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 11v5M8 8v.01M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3" /></>,
  },
];

const dirClass =
  "[&_a]:inline-block [&_a]:px-0 [&_a]:py-0.5 [&_a]:text-sm [&_a]:font-medium [&_a]:tracking-[0.1em] [&_a]:text-[#e9d5ff] [&_a]:uppercase hover:[&_a]:text-white";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[#e9d5ff]/25 bg-[#31107a] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-2">
          <p className="text-3xl leading-none font-normal tracking-wide text-white uppercase" style={{ fontFamily: "var(--font-anton)" }}>
            HACKNITR <span className="text-[var(--yellow)]">8.0</span>
          </p>
          <p className="text-xs font-medium tracking-[0.18em] text-[#e9d5ff] uppercase">
            BUILD • HACK • LEVEL UP
          </p>
          <p className="max-w-xs pt-1 text-xs leading-relaxed font-normal tracking-[0.06em] text-[#e9d5ff]/90 uppercase">
            AN INITIATIVE BY NIT ROURKELA. LET&apos;S BUILD A BETTER TOMORROW.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-6">
          <ul className={`space-y-1.5 ${dirClass}`}>
            {col1.map((route) => (
              <li key={route.href}><RouteLink route={route} /></li>
            ))}
          </ul>
          <ul className={`space-y-1.5 ${dirClass}`}>
            {col2.map((route) => (
              <li key={route.href}><RouteLink route={route} /></li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2.5">
          <p className="text-xs font-medium tracking-[0.16em] text-[var(--yellow)] uppercase">
            GET IN TOUCH
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-block text-sm font-medium tracking-wide text-white hover:text-[#e9d5ff] hover:underline"
          >
            {siteConfig.email}
          </a>
          <p className="text-xs font-normal tracking-[0.1em] text-[#e9d5ff] uppercase">
            FOLLOW FOR UPDATES &amp; MORE
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center border border-[#e9d5ff]/30 bg-black/20 text-[#ffffff] transition-colors hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#e9d5ff]/20 bg-black/20">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs font-normal tracking-[0.1em] text-[#e9d5ff] uppercase sm:px-6">
          <span>© 2026 HACKNITR 8.0. ALL RIGHTS RESERVED.</span>
          <span>
            CODE OF CONDUCT | MADE WITH <span className="text-[var(--pink)]" aria-label="love">♥</span> AT NIT ROURKELA
          </span>
        </div>
      </div>
    </footer>
  );
}
