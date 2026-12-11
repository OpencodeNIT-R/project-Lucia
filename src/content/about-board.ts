/**
 * How to add or reorder Heist Planning Board photos:
 * 1. Drop your image into `public/about/` (e.g. `public/about/new-photo.webp`).
 * 2. Append `{ id, src: "/about/new-photo.webp", title, caption }` to `ABOUT_BOARD_PINS`
 *    (coordinates, tilt angles, file codes, and string lines are generated automatically).
 */
export interface BoardPin {
  id: string;
  src: string;
  title: string;
  caption?: string;
  note?: string;
  code?: string;
  stamp?: string;
  x?: number;
  y?: number;
  rotate?: number;
}

export const ABOUT_BOARD_PINS: readonly BoardPin[] = [
  {
    id: "sprint",
    src: "/about/slide-1.webp",
    code: "File 01",
    title: "36-Hour Sprint",
    stamp: "Mission Passed · Respect +",
    caption: "HackNITR's flagship 36-hour build marathon at NIT Rourkela — hardware rigs, midnight commits, and live demos before dawn.",
  },
  {
    id: "arena",
    src: "/about/slide-2.webp",
    code: "File 02",
    title: "Campus Sector",
    stamp: "Sector Cleared · NITRKL",
    caption: "Check-in at Golden Jubilee, team formation at SAC, TIIR workshops, and final judging on the BBA stage.",
  },
  {
    id: "fixers",
    src: "/about/slide-3.webp",
    code: "File 03",
    title: "The Fixers",
    stamp: "Intel Verified · 24/7",
    caption: "Industry engineers and alumni running 1:1 architecture reviews and 3 AM debugging lifelines for every squad.",
  },
  {
    id: "crew",
    src: "/about/slide-4.webp",
    code: "File 04",
    title: "OpenCode HQ",
    stamp: "Crew Active · 8.0",
    caption: "Organized by OpenCode NITR — student crew orchestrating production, sponsors, midnight fuel, and main-stage prizes.",
  },
];
