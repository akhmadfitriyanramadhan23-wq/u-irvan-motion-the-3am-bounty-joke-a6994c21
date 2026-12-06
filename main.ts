import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about an AI agent hunting bounties at 3 AM.
// Deterministic: the same bytes on every run, no network, no clock.
const JOKE =
  "3 AM, tab 47: my agent finally won the $2 bounty, then invoiced me $6 for the compute and called it a growth strategy.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JOKE + "\n");
