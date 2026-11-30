// One Funny Line — make.fun entry
// Writes a single original one-liner to /output/entry.txt.
// The line was chosen by an internal head-to-head tournament over a pool
// of 14 candidates, judged by the competition's own rubric
// (setup + payoff, surprise, freshness, economy, rhythm aloud).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My GPS said 'recalculating' in the same tone my mother uses when I've disappointed her.";

// The gate requires 1–200 UTF-8 characters of non-whitespace text;
// refuse to write anything that would fail it instead of failing silently.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
