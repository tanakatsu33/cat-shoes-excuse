import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the three beats separate without adding output separators.
const setup = "I'm typing this from the floor: my cat sat on my shoes, ";
const surrender = "so I surrendered, sat beside her, and now we're both late";
const punch = " — she just doesn't have a boss.";
const entry = setup + surrender + punch;

if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be one line.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 159) {
  throw new Error("Entry must contain 1–159 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
