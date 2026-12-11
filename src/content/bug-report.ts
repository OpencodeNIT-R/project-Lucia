// The bug report the rickshaw's passenger hands over (src/features/rickshaw).
// Tap the parked auto three times quickly: it drives off and comes back with a dev holding a laptop.
// Click the passenger and one of the five lines below is wrong; the reader has to find it.
//
// HOW TO ADD, EDIT OR REMOVE A REPORT
// Copy this template into the list and mark the broken line with bug: true:
//
//   {
//     eyebrow: "NR-08 • BUG REPORT",
//     title: "FOUND THE BUG",
//     intro: "What the passenger says.",
//     lines: [
//       { code: "a line" },
//       { code: "the broken line", bug: true },
//     ],
//     hint: "A nudge after two misses, never the answer.",
//     wrong: "What to say after the first miss.",
//     solvedHeading: "CASE CLOSED",
//     solvedBody: "The payoff once the right line is tapped.",
//   },
//
// - Keep exactly one buggy line per report.
// - Don't put the answer in the intro or hint: the point is to read the code.
// - The reports ship to the browser, so anyone can inspect them. Fine for fun; no prize.
// - Run `npm run check` before opening a pull request.

export interface BugReport {
  /** Small line above the title. */
  eyebrow: string;
  /** The big title. */
  title: string;
  /** What the passenger says before the code. */
  intro: string;
  /** The five-ish lines; exactly one carries `bug: true`. */
  lines: { code: string; bug?: boolean }[];
  /** A nudge after two misses. Never the answer. */
  hint: string;
  /** Shown after the first miss. */
  wrong: string;
  /** The solved card. */
  solvedHeading: string;
  solvedBody: string;
}

export const bugReports: readonly [BugReport, ...BugReport[]] = [
  {
    eyebrow: "NR-08 • BUG REPORT",
    title: "FOUND THE BUG",
    intro: "The passenger flagged a bug in these five lines. One of them lies. Tap the line that breaks.",
    lines: [
      { code: "const bugs = reports.filter((r) => r.open);" },
      { code: "for (let i = 0; i <= bugs.length; i++) {", bug: true },
      { code: "  console.log(bugs[i].title);" },
      { code: "}" },
      { code: "return bugs.length;" },
    ],
    hint: "It only fails on the last lap.",
    wrong: "Not that line. The code is fine until the very last step.",
    solvedHeading: "CASE CLOSED",
    solvedBody: "A loop that takes one step too many reads past the end. The passenger says you have earned the window seat. Bug found, report filed.",
  },
];
