// Sell Ice to a Penguin in One Line — make.fun entry for @iniwanz.
//
// The program carries one original pitch: a penguin is the hardest
// possible ice customer, because the free stuff is literally under
// his feet — so the sale is not about cold, it is about pedigree.
// Single-origin glacier ice, aged 10,000 years, hand-chipped by a
// man in a tuxedo: the only cube in Antarctica with a pedigree.
// Node 22, standard library only; the line is written verbatim to
// /output/entry.txt and checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: connoisseur angle, no snow/cold/fish joke.
const PITCH =
  "This isn't the ice you're standing on — it's single-origin glacier ice, aged 10,000 years, hand-chipped by a man in a tuxedo, and it's the only cube in Antarctica with a pedigree.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 199;

// The gate the bounty seals: one line, 1-199 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them, not as UTF-16 units — the em-dash must count as one.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (!line.toLowerCase().includes("ice")) {
    throw new Error(`${where}: line must sell ice`);
  }
  if (!line.includes("Antarctica")) {
    throw new Error(`${where}: line must keep its penguin setting`);
  }
  if (!line.includes("—")) {
    throw new Error(`${where}: line must turn on its em-dash twist`);
  }
}

checkLine(PITCH, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");

const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== PITCH) {
  throw new Error("written entry does not match the reviewed line");
}

console.log(`wrote ${OUTPUT_PATH} (${[...PITCH].length} characters)`);
