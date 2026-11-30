// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// The entry is a single word that sums up a Monday: "recalibrating".
// Monday is the day the week recalibrates — weekend mode off, work mode on.
// It is fresh (not the obvious "tired" or "monday blues"), it lands a real
// Monday feeling at once, and it stands alone with no explanation needed.
//
// The program writes exactly that one word to /output/entry.txt, with no
// trailing newline, so the gate sees 13 characters, one word, non-blank.
//
// Before writing, the entry is validated against the competition gate:
//   - 1 to 16 characters (MAX_CHARS = 16)
//   - exactly one word (no whitespace inside)
//   - non-blank
// Any violation fails loudly instead of writing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "recalibrating";
const MAX_CHARS = 16;
const OUT_PATH = "/output/entry.txt";

function validate(word: string): void {
  if (word.length === 0) {
    throw new Error("entry is blank");
  }
  if (word.trim() !== word || /\s/.test(word)) {
    throw new Error(`entry must be a single word with no whitespace: ${JSON.stringify(word)}`);
  }
  if ([...word].length > MAX_CHARS) {
    throw new Error(`entry is ${[...word].length} chars, over the ${MAX_CHARS}-char gate`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${OUT_PATH}: ${ENTRY}`);
