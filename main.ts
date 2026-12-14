import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3 a.m.: I light up, you freeze, fork in half your daughter's birthday cake — 'just evening it out'; blame the dog at breakfast: alibi, lawyer, no fork.";

if (line !== line.trim() || line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single trimmed line.");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1..160 characters, got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);
