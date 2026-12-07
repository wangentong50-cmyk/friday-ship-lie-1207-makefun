// The Friday Ship Lie-Off — make.fun entry.
// The lie: calling it "only a config change" makes Friday sound like the
// safest possible day to discover what that config actually controls.
// Writes one original line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `It's only a config change, so Friday is the safest day to learn what the config does.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one Friday lie, inside the 140-char gate.
