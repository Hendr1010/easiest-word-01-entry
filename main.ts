// The Easiest Bounty in the World — one word.
// The entry is a single word, chosen for the judge's brief:
// exactly one word, landing in one breath, carrying charge,
// fresh rather than the obvious pick, standing alone.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "forgive";

// Gate check, same rule the bounty seals: exactly one word,
// 1-280 characters, no whitespace anywhere in it.
if (!/^[^\s]{1,280}$/.test(WORD)) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD + "\n");
