import { mkdirSync, writeFileSync } from "node:fs";

// One original viral AI one-line joke, written as plain text to /output/entry.txt.
const joke =
  "My AI apologized for its mistake, then repeated it confidently in fourteen languages, proving it can be wrong at scale.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
