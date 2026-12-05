// Viral AI One-Line Jokes — entry program.
// Writes exactly one original AI-themed one-line joke (a single line,
// at most 280 characters) to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI passed the Turing test with flying colors, then failed the CAPTCHA and had an existential crisis.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
