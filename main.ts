// The Easiest Bounty in the World — one word.
// The entry is a single word, chosen for the judge's brief:
// exactly one word, landing in one breath, carrying charge,
// fresh rather than the obvious pick, standing alone.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "forgive";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD + "\n");
