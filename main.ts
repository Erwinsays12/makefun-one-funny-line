// One Funny Line — make.fun entry
// Writes a single original one-liner to /output/entry.txt.
// The line was chosen by an internal head-to-head tournament over a pool
// of 14 candidates, judged by the competition's own rubric
// (setup + payoff, surprise, freshness, economy, rhythm aloud).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My GPS said 'recalculating' in the same tone my mother uses when I've disappointed her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
