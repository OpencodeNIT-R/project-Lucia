import type { Metadata } from "next";
import { routes } from "@/config/routes";
import { AboutBoard } from "@/features/about-board/AboutBoard";
import { AboutEditorial } from "@/features/about-board/AboutEditorial";

const { label } = routes.about;

export const metadata: Metadata = { title: label };

export default function AboutPage() {
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--yellow)] uppercase">
            OpenCode Presents • NIT Rourkela
          </p>
          <h1
            className="mt-1.5 text-4xl leading-none font-normal tracking-wide text-white uppercase sm:text-5xl"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            About HackNITR <span className="text-[var(--pink)]">8.0</span>
          </h1>
        </div>
        <p className="max-w-md text-sm font-normal leading-relaxed text-white/80">
          Thirty-six hours of builders, mentors, and OpenCode organizers turning NIT Rourkela into a launchpad.
        </p>
      </header>
      <AboutBoard />
      <AboutEditorial />
    </main>
  );
}
