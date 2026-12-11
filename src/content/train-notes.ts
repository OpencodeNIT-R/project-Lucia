// Notes found in the briefcase dropped by the metro on the opening scene (src/features/train).
// Tap the passing train: it stops, a commuter steps out and drops this briefcase on the platform.
// Click the briefcase for one of the notes below, picked at random.
//
// Every note is a real puzzle, not a tip. "fill" notes give the reader loose words to drag (or tap)
// back into blanks in a code snippet. "text" notes take a typed answer. Nothing prints the solution.
//
// HOW TO ADD, EDIT OR REMOVE A NOTE
// Anyone can change this list; no other file needs to change. Two shapes:
//
//   {
//     heading: "A SHORT TITLE",
//     body: "What the note says.",
//     kind: "fill",
//     lines: ["{{0}} function f() {", "  return {{1}};", "}"], // {{n}} marks blank n (reuse n to fill all copies)
//     blanks: [["async"], ["true"]],                          // the words blank n accepts (case-insensitive)
//     words: ["ASYNC", "TRUE", "FALSE"],                      // the loose chips; add decoys if you like
//     solvedHeading: "STAMPED",
//     solvedBody: "Why the answer is right.",
//   }
//
//   {
//     heading: "A RIDDLE",
//     body: "I have keys but no locks...",
//     kind: "text",
//     placeholder: "TYPE YOUR ANSWER",
//     answers: ["keyboard"],            // accepted answers (case-insensitive)
//     solvedHeading: "STAMPED",
//     solvedBody: "Why the answer is right.",
//   }
//
// - Keep the mix: code fills, lost words, ciphers, riddles, conductor jokes.
// - Never put the solution in the body or the heading.
// - The notes ship to the browser, so anyone who reads the page source can find the answers.
//   Fine for fun; don't attach a prize.
// - Run `npm run check` before opening a pull request.

interface BaseNote {
  /** The note's short title. */
  heading: string;
  /** What the note says. */
  body: string;
  /** Shown once the reader solves it. */
  solvedHeading: string;
  /** Why the answer was right (revealed only after solving). */
  solvedBody: string;
}

/** Words to drag into blanks in a code snippet. */
export interface FillNote extends BaseNote {
  kind: "fill";
  /** Code lines; {{0}}, {{1}}... mark blanks. Reuse the same n to fill every copy at once. */
  lines: string[];
  /** blanks[n] holds the accepted answers for blank n. */
  blanks: string[][];
  /** The loose words shown as chips. May include decoys. */
  words: string[];
}

/** A typed answer to a riddle or cipher. */
export interface TextNote extends BaseNote {
  kind: "text";
  /** The answer box's placeholder. */
  placeholder: string;
  /** Accepted answers, compared case-insensitively. */
  answers: string[];
}

export type TrainNote = FillNote | TextNote;

export const trainNotes: readonly [TrainNote, ...TrainNote[]] = [
  {
    heading: "LOST: THREE WORDS",
    body: "A commuter dropped these three words, and the code they belong to lost its place. Drag each word into the blank that will take it.",
    kind: "fill",
    lines: [
      "{{0}} function fetchBug() {",
      "  try {",
      '    return {{1}} fetch("/api/bugs");',
      "  } {{2}} (error) {",
      "    return null;",
      "  }",
      "}",
    ],
    blanks: [["async"], ["await"], ["catch"]],
    words: ["ASYNC", "AWAIT", "CATCH", "DEFER"],
    solvedHeading: "STAMPED: ASYNC/AWAIT",
    solvedBody: "async marks the function, await waits for the fetch, and catch takes the failure. Run it and the bugs come back to you.",
  },
  {
    heading: "THE CONDUCTOR'S RIDDLE",
    body: "I have keys but no locks, a space but no room, and you can enter but never go inside. What am I?",
    kind: "text",
    placeholder: "TYPE YOUR ANSWER",
    answers: ["keyboard", "a keyboard", "key board"],
    solvedHeading: "STAMPED: KEYBOARD",
    solvedBody: "Keys, a space bar, and an Enter key. You have been sitting at the answer since you got here.",
  },
  {
    heading: "THE 8:08 CIPHER",
    body: "A word fell out of the timetable and landed in base ten: 66 85 71. Decode it before the next stop.",
    kind: "text",
    placeholder: "DECODED WORD",
    answers: ["bug"],
    solvedHeading: "STAMPED: BUG",
    solvedBody: "66, 85, 71 are the ASCII codes for B, U and G. The 8:08 is carrying one, as usual.",
  },
  {
    heading: "LOST PROPERTY, CAR 8",
    body: "Three git commands lost their order. Line them up the way work actually leaves your machine and becomes everyone else's problem.",
    kind: "fill",
    lines: ["{{0}} → {{1}} → {{2}}"],
    blanks: [["git add"], ["git commit"], ["git push"]],
    words: ["git push", "git add", "git commit", "git pull"],
    solvedHeading: "STAMPED: ADD → COMMIT → PUSH",
    solvedBody: "Stage what changed, commit it with a message, then push. Only the last step makes it everyone else's problem.",
  },
  {
    heading: "A RIDDLE FROM THE PLATFORM",
    body: "I end statements but start arguments. I am one character wide, blamed for everything, and never invited. What am I?",
    kind: "text",
    placeholder: "TYPE THE CHARACTER",
    answers: [";", "semicolon", "semi-colon", "semi colon"],
    solvedHeading: "STAMPED: ;",
    solvedBody: "The semicolon. Optional in JavaScript, mandatory in arguments about JavaScript.",
  },
  {
    heading: "THE MISSING VARIABLE",
    body: "One name is missing from this function. It holds the running total. Put any sensible name in, as long as the same name goes everywhere the blanks are.",
    kind: "fill",
    lines: [
      "function total(cart) {",
      "  let {{0}} = 0;",
      "  for (const item of cart) {",
      "    {{0}} += item.price;",
      "  }",
      "  return {{0}};",
      "}",
    ],
    blanks: [["sum", "total", "result", "acc", "value", "count", "answer", "running"]],
    words: ["sum", "total", "result", "buffer"],
    solvedHeading: "STAMPED: ONE NAME, THREE USES",
    solvedBody: "Declare it once, then use the same name to add and to return. A variable is only as good as its name.",
  },
];

export const trainCopy = {
  eyebrow: "THE 8:08 TO VICE CITY",
  title: "LOST & FOUND",
  footer: "Keep this note. It is stamp one of many.",
};
