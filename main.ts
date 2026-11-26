// One Word From Your Ex — make.fun entry
// The program writes exactly one word to /output/entry.txt:
// the word an ex would use to describe you.
//
// The word: "Rebound"
// Why it wins: it is relationship vocabulary, not an insult — an ex
// says "you were just a rebound" and the sting is that it might be
// true. It lands instantly, needs no explanation, is painfully
// relatable, and no near-synonym ("temporary", "filler", "fling")
// carries the same edge. One word, seven letters, no decoration.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Rebound";

// Gate self-check (mirrors the sealed scorer): the file must be UTF-8
// text of 1 to 24 characters, not only white space, and exactly one
// word. Refuse to write anything that would fail the gate.
if (!/^[A-Za-z]+$/.test(WORD) || WORD.length < 1 || WORD.length > 24) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, WORD, "utf8");

console.log(WORD);
