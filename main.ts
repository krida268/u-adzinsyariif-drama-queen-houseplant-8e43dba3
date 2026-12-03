// Drama Queen Houseplant — make.fun entry (revised after round 2).
// One line in the voice of a neglected houseplant: faked its own death
// on Tuesday to test whether anyone would water the corpse. Betrayal,
// absurd precision, and a deadpan turn on the final words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I faked my own death on Tuesday, just to see if you'd water the corpse. You didn't.";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
