// One-Line Language Roast — one sentence, zero mercy — entry for
// https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500
//
// Deterministic: writes one fixed line to /output/entry.txt.
// No input, no randomness, no clock, no network — run it twice and
// the bytes are identical.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TypeScript is JavaScript with a lawyer: it bills you for every type you forgot, then lets the bug through at runtime anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
