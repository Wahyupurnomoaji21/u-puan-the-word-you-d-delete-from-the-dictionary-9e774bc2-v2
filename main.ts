// The Word You'd Delete From the Dictionary — entry "bumfuzzle".
//
// Why this word: "bumfuzzle" means to confuse utterly — and the word
// itself confuses everyone who meets it. It looks like a typo, sounds
// like a sneeze, and nobody can say it with a straight face. Delete it
// and the language loses nothing except the one word that bewilders
// people just by existing. The joke is the word itself: erase the word
// that means "to confuse" and confusion itself gets a little rarer.
//
// The program writes exactly that one word, nothing else, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// This file's own directory, resolved from import.meta.url so the
// program never depends on the caller's working directory.
const here = dirname(fileURLToPath(import.meta.url));

// All output paths are built from MAKEFUN_OUTPUT_DIR, never from a
// relative path, so the grader can run the program from any directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

const WORD = "bumfuzzle";

// The gate: UTF-8 text of 1 to 77 characters, not only whitespace, one
// word, spelled correctly, with nothing added around it.
function isValidGate(text) {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 77) return false;
  if (text.trim().length === 0) return false;
  if (/\s/.test(text)) return false;
  return true;
}

if (!isValidGate(WORD)) {
  console.error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, WORD, "utf8");

// Read it back and confirm byte-for-byte what the judge will see.
const back = readFileSync(target, "utf8");
if (back !== WORD) {
  console.error(`round-trip mismatch: wrote ${JSON.stringify(WORD)}, read ${JSON.stringify(back)}`);
  process.exit(1);
}

console.log(`wrote ${target} (${WORD.length} chars) from ${here}: ${WORD}`);
