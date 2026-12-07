import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The world ends on April 1st, 2031, when the universe finally admits it was all a prank — and forgets to shout 'just kidding.'";

// The gate only accepts 1–200 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
