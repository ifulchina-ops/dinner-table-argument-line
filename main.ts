// The Dinner Table Argument Line — make.fun entry.
// The program writes one unpopular food opinion to /output/entry.txt:
// a single sentence of at most 180 characters and at most 25 words,
// sharp enough to start an argument over dinner. The house judge
// compares opinions two at a time on wit, originality, relatability
// and brevity, so the line below is the whole entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Crust is the best part of pizza, and anyone leaving a pile of handles should buy the next pie.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;
const OUTPUT_PATH = "/output/entry.txt";

function countSentences(text: string): number {
  return text
    .split(/[.!?]+/)
    .filter((part) => part.trim().length > 0).length;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((word) => word.length > 0).length;
}

function validateLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `line is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (countSentences(text) !== 1) {
    throw new Error("line must be exactly one sentence");
  }
  if (countWords(text) > MAX_WORDS) {
    throw new Error(
      `line is ${countWords(text)} words, over the ${MAX_WORDS} limit`,
    );
  }
}

validateLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
// Read the file back so a silent or partial write can never slip
// through: the entry that reaches the judge must be byte-identical
// to the line this program validated above.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`line (${LINE.length} chars, ${countWords(LINE)} words): ${LINE}`);
