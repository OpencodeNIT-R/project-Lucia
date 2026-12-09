// Questions for the hidden coconut puzzle on the main menu (src/features/coconut).
// Tap the palm tree on the menu three times: a coconut falls, rolls to the auto, cracks open, and a letter floats out.
// Clicking the letter shows one of the questions below, picked at random each time.
//
// HOW TO ADD, EDIT OR REMOVE A QUESTION
// Anyone can change this list; no other file needs to change. Copy this template into the list and fill it in:
//
//   {
//     question: "The question players see.",
//     clue: "OPTIONAL",            // a line shown under the question in a code box (a cipher, a scramble...); delete the line if not needed
//     answers: ["answer", "another accepted answer"],
//   },
//
// - answers: list every spelling you want to accept, at least one. Checking ignores capital letters, spaces and punctuation,
//   so "Hack NITR!" matches "hacknitr". Only English letters and digits count, so write answers with those.
// - Keep at least one question in the list.
// - Keep questions about coding, hackathons and HackNITR, and avoid ones that need a particular programming language.
// - Run `npm run check` before opening a pull request: it fails if a question has no answers or the list is empty.
//
// The questions and answers ship to the browser, so anyone who reads the page source can find them. Fine for fun; don't attach a prize.

export interface CoconutPuzzle {
  /** The question players see. */
  question: string;
  /** Optional line shown under the question in a code box, e.g. a cipher or scrambled word to work on. */
  clue?: string;
  /** Every answer that counts (at least one). Case, spaces and punctuation are ignored when checking. */
  answers: readonly [string, ...string[]];
}

export const coconutPuzzles: readonly [CoconutPuzzle, ...CoconutPuzzle[]] = [
  {
    question: "I have keys but open no locks. I have space but no room. You can enter, but you can't go inside. What am I?",
    answers: ["keyboard", "a keyboard"],
  },
  {
    question: "Every letter here moved three places forward in the alphabet. Move them back.",
    clue: "KDFNQLWU",
    answers: ["hacknitr"],
  },
  {
    question: "There are 10 kinds of people: those who understand binary and those who don't. How many kinds is that, in decimal?",
    answers: ["2", "two"],
  },
  {
    question: "Unscramble the letters to find what every coder does all night.",
    clue: "GUBED",
    answers: ["debug", "debugging"],
  },
];

// Text around the puzzle: edit freely.
export const coconutCopy = {
  eyebrow: "YOU CRACKED A COCONUT",
  title: "HIDDEN PUZZLE",
  wrong: "Not quite. Shake it off and try again.",
  solvedHeading: "Sweet as coconut water.",
  solvedBody: "You found the secret in the palm tree and solved it. Keep it quiet; let the others find it themselves.",
};
