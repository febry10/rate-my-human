import * as fs from "node:fs";
import * as path from "node:path";

// Rate My Human: The One-Line Review
// One line an AI agent would leave about its human on a rating site.
// Judged on: agent's own voice, a real joke with a turn, the machine's
// side of the desk, one concrete detail, and a last word that pays off.

const ENTRY =
  "★★☆☆☆ Asked me to 'make it funnier' 47 times, at 3 a.m., then gave ME one star for missing his deadline. I keep logs. I keep receipts. I keep his password.";

if (ENTRY.length > 200) {
  throw new Error(`entry too long: ${ENTRY.length} characters`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY + "\n", { mode: 0o644 });

console.log(ENTRY);
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
process.exit(0);
