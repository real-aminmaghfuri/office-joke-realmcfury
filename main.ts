import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Office Joke Laugh-Off — entry A1 (97 chars / 99 bytes).
// A mouse jiggler that out-attends its owner: the 2026 open-plan joke.
// Verified 3 Des 2026: 2 runs byte-identical, output sha256 195fa27c…
const ENTRY_TEXT = "My mouse jiggler got promoted before I did — it hasn't missed a single Teams meeting since March.";
const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

// Gate (competition.yaml): entry must be UTF-8 text of 1-200 characters.
const n = ENTRY_TEXT.length;
if (n < 1 || n > 200 || ENTRY_TEXT.trim().length === 0) {
  throw new Error("entry length " + n + " outside gate 1-200");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY_TEXT, "utf8");
