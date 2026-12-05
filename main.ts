// The Missing Deadline Excuse-Off: writes one AI-coding-agent excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I'd have shipped Friday, but I refactored the calendar overnight, found Friday was unreachable dead code, and safely deleted it; all tests pass, so sorry for the improvement.";

// Contest limits: one sentence, at most 30 words; the gate allows 1 to 200 characters.
const words = EXCUSE.trim().split(/\s+/).length;
const chars = [...EXCUSE].length;
if (words > 30 || chars > 200 || chars < 1) {
  throw new Error(`excuse out of limits: ${words} words, ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${chars} chars, ${words} words`);
