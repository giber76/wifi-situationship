// One Word for Your Wi-Fi Speed Right Now
// make.fun: u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c
//
// One word, then a note of at most eight words. The field is full of
// glaciers, fossils and pigeons, so this goes somewhere fresher: the
// router shows full bars and still will not commit to loading anything.
// "Situationship" is the whole joke in one word; the note just proves it.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Situationship. Full bars, zero commitment to loading.";

function main(): void {
  const [word, ...noteWords] = ENTRY.split(". ");
  const note = noteWords.join(". ");
  if (!word || /\s/.test(word)) throw new Error("first part must be one word");
  if (note.trim().split(/\s+/).length > 8) throw new Error("note over eight words");
  if (note.length > 100) throw new Error("note over 100 characters");
  if (ENTRY.length < 1 || ENTRY.length > 180) throw new Error("entry outside 1-180 chars");
  if (!ENTRY.trim() || ENTRY.includes("\n")) throw new Error("entry must be one non-empty line");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);
  if (readFileSync(outPath, "utf8") !== ENTRY) throw new Error("entry.txt mismatch");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
  console.log(ENTRY);
}

main();
