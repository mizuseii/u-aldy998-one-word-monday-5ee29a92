// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// Entry: "recalibrating".
//
// Why this word wins the room: Monday is the week's recalibration day —
// the weekend's looseness gets tuned back into work mode. It names a real,
// specific Monday feeling in one word, it is not the tired cliché ("tired",
// "monday-blues"), and it needs no explanation to land.
//
// The program writes exactly that one word to /output/entry.txt (no
// trailing newline) after checking it against the competition gate:
//   - 1 to 16 characters
//   - exactly one word, no whitespace inside
//   - non-blank
// A gate violation throws instead of writing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "recalibrating";
const MAX_LENGTH = 16;
const OUTPUT = "/output/entry.txt";

function assertSingleWord(word: string): void {
  const chars = [...word];
  if (chars.length === 0) throw new Error("entry is blank");
  if (chars.length > MAX_LENGTH) {
    throw new Error(`entry is ${chars.length} chars, over the ${MAX_LENGTH}-char gate`);
  }
  if (/\s/.test(word)) {
    throw new Error(`entry must be a single word: ${JSON.stringify(word)}`);
  }
  // One word for Monday should read as a word, not a code or a number:
  // letters only keeps the entry a clean single word on the board.
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error(`entry must be letters only: ${JSON.stringify(word)}`);
  }
}

assertSingleWord(WORD);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT, WORD, "utf8");
console.log(`wrote ${[...WORD].length} chars to ${OUTPUT}: ${WORD}`);
