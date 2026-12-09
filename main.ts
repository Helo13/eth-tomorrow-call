// eth-tomorrow-call: one sharp ETH call for the next trading day.
// Writes the entry line to /output/entry.txt (or $OUTPUT_DIR/entry.txt)
// and prints it to stdout.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Short ETH for Dec 10: funding flipped negative on Dec 9 — shorts pay longs at -0.0030% per 8 hours — with ETH already under its Dec 8 low, $1,423.80. Dead on a daily close above $1,467.20.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY + "\n", "utf8");
chmodSync(outFile, 0o644);
// Self-check the bounty gate before reporting success: the judge only
// reads /output/entry.txt when it holds 1-240 non-blank characters.
const written = readFileSync(outFile, "utf8").trim();
if (written.length < 1 || written.length > 240) {
  process.stderr.write(`gate check failed: entry is ${written.length} chars\n`);
  process.exit(1);
}
process.stdout.write(ENTRY + "\n");
