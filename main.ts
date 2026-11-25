// Invent a Word We Need — entry: "slothache"
// A single invented word with a one-line definition, written to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// This entry is 65 characters: "slothache" (the word) + one clear line defining it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "slothache: the strange exhaustion of having done nothing all day.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
