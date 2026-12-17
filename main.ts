import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pillow testifies in its own defense: one specific night,
// one small act of mercy, and no apology for either.
const alibi =
  "After he flipped me for the cool side at 3 a.m. and cried into it at four, I held him past his alarm — his grief wasn't clocking in alone.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), alibi + "\n", "utf8");
