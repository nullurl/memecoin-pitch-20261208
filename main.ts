// One-Line Memecoin Pitch — GroupChat ($GC)
//
// Invented memecoin, pitched with a completely straight face:
// a coin whose entire governance is a group chat that can never
// decide anything, so the price never moves. Stability through
// indecision.
//
// This program writes the entry (name + one-sentence pitch) to
// /output/entry.txt. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "GroupChat ($GC): the only coin governed by a group chat that can never decide anything, so the price never moves — stability through indecision.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// The gate refuses entries outside 1–160 characters, so fail loudly
// here instead of ever writing an invalid entry file.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry must be 1–160 non-blank characters, got ${ENTRY.length}.`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
