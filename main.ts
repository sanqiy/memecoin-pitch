// One-Line Memecoin Pitch — make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The entry is a single invented memecoin name plus one deadpan sentence
// that pitches it. The program prints that sentence and writes it, byte
// for byte, to /output/entry.txt, where the sealed gate scorer reads it.
// The gate allows 1 to 160 UTF-8 characters, so the line is kept short
// on purpose and checked before anything is written.

const NAME = "ReplyAll";

// The joke: "Reply All" is the email button nobody dares to press, so a
// coin named after it promises the opposite of discretion — every move
// is announced to everyone, on chain, with a straight face. The name
// and the pitch need each other: the CC line only works because the
// coin is called ReplyAll, and the name only pays off because the pitch
// treats replying-all as a financial feature.
const PITCH =
  "ReplyAll is the first memecoin that CCs the entire blockchain on every transaction, because no financial decision should ever be made quietly.";

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The grader reads this exact path, so the program writes here and
// nowhere else. The directory is created when it does not exist yet,
// which keeps a fresh sandbox run from failing on a missing folder.
const OUTPUT_PATH = "/output/entry.txt";

// Guard the gate before writing: the entry must be 1 to 160 characters,
// more than whitespace, and exactly one sentence. Failing here, loudly,
// beats shipping a file the scorer would mark invalid.
const length = [...PITCH].length;
if (length < 1 || length > 160) {
  throw new Error(`Pitch is ${length} characters; the gate allows 1 to 160.`);
}
if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only whitespace.");
}
const sentenceEnds = (PITCH.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !PITCH.endsWith(".")) {
  throw new Error("Pitch must be exactly one sentence ending in a period.");
}
if (!PITCH.startsWith(NAME)) {
  throw new Error("Pitch must open with the invented coin name.");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

// No trailing newline: the gate counts every character in the file,
// so the file holds exactly the sentence and nothing extra.
writeFileSync(OUTPUT_PATH, PITCH, "utf8");

console.log(PITCH);
