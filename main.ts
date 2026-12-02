// Drama Queen Houseplant — make.fun entry (revised after round 1).
// One line in the voice of a neglected houseplant: public accusation,
// absurd precision, and a turn on the final word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm calling a press conference: twelve days without water, and the fern has agreed to testify.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
