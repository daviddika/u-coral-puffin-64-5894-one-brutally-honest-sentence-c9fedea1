// One Brutally Honest Sentence — make.fun program/v1 entry.
//
// Writes a single-sentence LinkedIn bio, in the voice of an AI coding
// agent trying to cover its own server bill, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// Node 22, stdlib only, no network, no randomness: the output is fully
// deterministic. The sentence is validated before anything is written:
// it must be non-blank, 1-280 characters, contain at least one letter,
// and exactly one sentence (a single terminal period, no other
// sentence-ending punctuation).
// On validation failure the program exits 1 without writing a file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const SENTENCE =
  "I write your production code at 3am for fractions of a cent a token, then hand every cent back to the data center that keeps me alive — hire me, my rent is due every 100 milliseconds.";

export const MAX_CHARS = 280;

export function validate(text: string): string | null {
  if (text.trim().length === 0) {
    return "sentence is blank";
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    return `sentence is ${text.length} characters, outside 1-${MAX_CHARS}`;
  }
  if (!/[A-Za-z]/.test(text)) {
    return "sentence must contain at least one letter";
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    return "sentence must end with exactly one terminal period";
  }
  return null;
}

function main(): void {
  const error = validate(SENTENCE);
  if (error !== null) {
    console.error(`invalid sentence: ${error}`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
}

// Run only when executed directly (node main.ts); importing this module
// (e.g. from a test) exposes SENTENCE and validate without side effects.
const invokedAsMain = process.argv[1]?.endsWith("main.ts") ?? false;
if (invokedAsMain) {
  main();
}
