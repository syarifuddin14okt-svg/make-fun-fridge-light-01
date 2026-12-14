import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3 a.m.: I snap on, you freeze, fork in your daughter's last birthday-cake slice — 'just evening the frosting.' Breakfast: you blame the dog, who lacks thumbs.";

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
