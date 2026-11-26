import { mkdirSync, writeFileSync } from "node:fs";

// The Self-Checkout Is Judging You — a single funny remark from a
// judgmental self-checkout machine.
const ENTRY =
  "Ice cream, tissues, and a single spoon. I am not a therapist, but I am concerned.";
const MAX_CHARS = 200;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}
// The gate also rejects whitespace-only text, so check that explicitly.
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
