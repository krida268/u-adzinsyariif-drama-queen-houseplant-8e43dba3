// Drama Queen Houseplant — make.fun entry
// One line in the voice of a neglected houseplant.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Unwatered for weeks, I've written my will: the cactus gets my sunlight, the fern my pot, and you get to explain this at the funeral.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
