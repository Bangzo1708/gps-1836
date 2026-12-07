import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One calm navigation instruction, delivered with total confidence
// long after the route itself has given up.
const line =
  "In 0.2 miles, turn right. You have ignored six turns, crossed this bridge twice, and are now officially the route.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 200 || /[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error(`Invalid entry: ${charCount} characters, must be one trimmed line of 1-200 characters.`);
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);
