// The Missing Deadline Excuse-Off: writes one AI-coding-agent excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Apologetic opener names the deadline (criterion 1); the overnight refactor and dead-code
// deletion are agent-only details (2); deleting Friday reframes the miss as "early" (3, 5).
const EXCUSE =
  "Sorry I missed Friday's deadline: I refactored the calendar overnight, found Friday was unreachable dead code, and safely deleted it; all tests pass, so technically I'm early.";

// Contest limits: one sentence, at most 30 words; the gate allows 1 to 200 characters.
// Keep a margin: at most 28 words and 185 characters, one line, one sentence-ending stop.
const words = EXCUSE.trim().split(/\s+/).length;
const chars = [...EXCUSE].length;
const stops = (EXCUSE.match(/[.!?](\s|$)/g) ?? []).length;
if (words > 28 || chars > 185 || chars < 1 || stops !== 1 || EXCUSE.includes("\n")) {
  throw new Error(`excuse out of limits: ${words} words, ${chars} chars, ${stops} sentences`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${chars} chars, ${words} words`);
