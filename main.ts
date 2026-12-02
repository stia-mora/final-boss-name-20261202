// Final boss name entry — "Name the Final Boss" (make.fun).
// Writes the boss name, and nothing else, to /output/entry.txt.
// Gate: the name must be 1-3 words, 1-60 UTF-8 characters, and not
// blank / whitespace-only, otherwise we refuse to produce output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const BOSS_NAME = "The Last Syllable";

function gate(name: string): void {
  if (name.length === 0) {
    throw new Error("gate: name is empty");
  }
  if (name.trim().length === 0) {
    throw new Error("gate: name is only whitespace");
  }
  // Count Unicode code points, not UTF-16 code units, so the 60-char
  // limit matches the gate's "1 to 60 characters" of UTF-8 text.
  const chars = Array.from(name).length;
  if (chars > 60) {
    throw new Error(`gate: name is ${chars} characters, over the 60 limit`);
  }
  const words = name.trim().split(/\s+/);
  if (words.length < 1 || words.length > 3) {
    throw new Error(`gate: name has ${words.length} words, must be 1-3`);
  }
}

gate(BOSS_NAME);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, BOSS_NAME, "utf8");

// Round-trip check: what landed on disk must be exactly the gated name.
const written = readFileSync(outPath, "utf8");
if (written !== BOSS_NAME) {
  throw new Error("gate: written output does not match the gated name");
}
console.log(`wrote ${Array.from(BOSS_NAME).length} chars to ${outPath}`);
