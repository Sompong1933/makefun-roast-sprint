// Entry for make.fun's "15-Minute Roast Sprint" bounty.
// The roast itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1 to 180 characters, not only whitespace) and
// copies it to /output/entry.txt, where the judge reads it.
//
// The line (128 chars): a "Day 1,847 of the grind" humble-brag gets
// punctured by where it was actually posted from — the parents' couch at
// 2pm — and the only thing compounding is screen time, not wealth. The
// sting works because it names a concrete, checkable scene (couch, 2pm)
// instead of a generic "you're not grinding" jab, and it turns the
// hustle-culture word "compounding" back on the poster.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 180) {
  throw new Error(`entry must be at most 180 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
