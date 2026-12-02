// one-liner-noodle-bowl — entry for make.fun's "One Pack, One Seriously
// Upgraded Bowl" bounty. The program writes an upgraded one-pack instant
// noodle recipe to /output/entry.txt. Run with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Boil one pack of instant noodles in 400 ml water for 2 minutes, then drain, keeping a splash of the broth. Whisk the seasoning sachet with a spoonful of peanut butter, a teaspoon of chili crisp and a squeeze of lime until smooth, toss the noodles through it, then top with a soft egg fried in the same pan, sliced spring onion and a pinch of sesame seeds. The peanut butter turns the broth into a creamy sauce, the chili crisp wakes it up, and the egg makes it dinner instead of a snack — five minutes, one pan, zero skill required.";

const MAX_CHARS = 1000;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const length = [...ENTRY].length;
if (length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single paragraph");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${length}/${MAX_CHARS} chars to ${join(outDir, "entry.txt")}`);
