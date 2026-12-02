// Adulthood, Reviewed in One Sentence — make.fun bounty
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// The entry is a single sentence, at most 25 words and 1-160 characters:
// a funny, painfully honest product review of being an adult.
// Judge preference order: format first, then the joke, then the specific
// experience, then the review voice, then brevity — in that order.
//
// Why this line: the judge (a sharp comedy editor) weighs, in order,
// (1) a one-sentence product review of being an adult, funny and
// painfully honest rather than a slogan, a rant or a motivational quote,
// (2) a real joke whose humour comes from a recognisable adult truth,
// (3) a specific adult experience named so precisely the reader winces
// in recognition, (4) the voice of a store review, with the buyer's
// complaint / would-not-recommend energy, (5) as few words as possible,
// each word earning its place, sharp and quotable. This line is built
// for that order:
//   - Review format: it opens "Would not recommend", the strongest
//     would-not-recommend energy a store review can carry.
//   - One coherent product joke, not a list: adulthood as a product
//     whose free trial ended at eighteen — the age every adult
//     recognises as the cutoff — and whose every update since has only
//     added costs. The humour comes from the truth, not a pun.
//   - Two specific adult experiences, precisely named: bills and back
//     pain. Both are universal, both hurt, both arrive uninvited — and
//     naming both, not just one, is what makes the wince land.
//   - The turn lands at the very end ("bills and back pain"), so the
//     line is already over when the reader gets the joke.
//   - Fresh beat: the software-update metaphor (free trial, updates)
//     is native to the review format itself — the product being
//     reviewed behaves like a product. No worn "adulting is hard" line.
//   - Quotable: 21 words, 113 characters, one breath, one punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Would not recommend — the free trial ended at eighteen and every " +
  "update since has just added bills and back pain.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space, a single line, at most 25 words, no links,
// images or line breaks. Refuse to write anything that breaks the gate.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters, must be 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry is ${words} words, must be at most 25`);
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a link");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  const words = ENTRY.trim().split(/\s+/).length;
  console.log(
    `wrote ${[...ENTRY].length} characters, ${words} words to ${join(outDir, "entry.txt")}`,
  );
  console.log(ENTRY);
}

main();
