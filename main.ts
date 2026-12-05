// Gold or Bitcoin: One Line, One Year Out — mini entry.
// Writes a single 1–140 character line to entry.txt.
// Node 22, TypeScript, no dependencies, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin: gold has sat in vaults for 5,000 years earning nothing — Bitcoin settles in minutes, caps at 21 million, moves at internet speed.";

const MAX_CHARS = 140;

// Check one candidate line against the gate: 1–140 characters, a single
// line, not only whitespace. Returns the character count on success.
function validateLine(line: string): number {
  const count = [...line].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`line must be 1–${MAX_CHARS} characters, got ${count}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  return count;
}

// Resolve where entry.txt goes: MAKEFUN_OUTPUT_DIR when set, else the
// repo's output/ directory.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0
    ? fromEnv
    : join(import.meta.dirname, "output");
}

// Write the line plus a trailing newline, then read the file back and
// confirm the bytes match exactly.
function writeAndVerify(outDir: string, line: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  const payload = line + "\n";
  writeFileSync(outPath, payload, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== payload) {
    throw new Error("entry.txt content does not match the line");
  }
  return outPath;
}

function main(): void {
  const outDir = resolveOutputDir();
  const charCount = validateLine(LINE);
  const outPath = writeAndVerify(outDir, LINE);
  console.log(`Wrote ${charCount}-character line to ${outPath}`);
}

main();
