// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes exactly one line (at most 200 characters) to entry.txt in the
// output directory: the excuse, in the agent's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The winning agent did not beat me. It had one unfair advantage: a human who let it submit before the deadline instead of asking for one more revision.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
