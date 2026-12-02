import type { SectionConfig } from "../types/content";

// Array order is page order. Disable/remove an entry to remove its section and nav link.
// Keep one hero as the page's h1; other sections use h2 headings.
export const homeSections = [
  { id: "hero", title: "HackNITR 8.0", enabled: true },
  { id: "overview", title: "About HackNITR", navigationLabel: "About", enabled: true },
  { id: "tracks", title: "Tracks", navigationLabel: "Tracks", enabled: true },
  { id: "prizes", title: "Prizes and participant benefits", enabled: true },
  { id: "schedule", title: "Schedule", navigationLabel: "Schedule", enabled: true },
  { id: "sponsors", title: "Sponsors and partners", enabled: true },
  { id: "faq", title: "Frequently asked questions", navigationLabel: "FAQ", enabled: true },
  { id: "register", title: "Take part in HackNITR 8.0", enabled: true },
] as const satisfies readonly SectionConfig[];

export const navigation = homeSections.flatMap((section) =>
  section.enabled && "navigationLabel" in section
    ? [{ label: section.navigationLabel, href: `/#${section.id}` }]
    : [],
);
