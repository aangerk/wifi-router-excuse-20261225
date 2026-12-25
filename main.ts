// Entry: one-line excuse a Wi-Fi router gives for dropping your call.
// Gate: /output/entry.txt must be UTF-8, 1-160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "After 47 minutes, 14 'circle backs' and zero decisions, I dropped your call to reboot myself — one of us had to come back with a new idea.";

// Self-check the gate before writing.
const chars = [...entry].length;
if (chars < 1 || chars > 160) throw new Error(`entry length ${chars} outside 1-160`);
if (entry.trim().length === 0) throw new Error("entry is only whitespace");
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
