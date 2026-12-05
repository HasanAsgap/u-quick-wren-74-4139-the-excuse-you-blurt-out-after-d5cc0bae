// The Excuse You Blurt Out After Wiping Production
// Writes one single-line developer excuse (1-140 characters, UTF-8)
// to /output/entry.txt. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Don't panic, I have a backup. It's on the same server. Which I just wiped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
