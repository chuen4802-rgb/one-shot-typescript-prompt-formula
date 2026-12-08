// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt.
// Node 22, built-ins only: no network, no env vars, no eval, no dynamic import.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

const FORMULA =
  "You are a senior staff engineer shipping production TypeScript. " +
  "Build [APP]: [GOAL]. Stack: [STACK]. Hard rules, no exceptions: " +
  "1) strict mode on; type every value; ban any, as any, @ts-ignore, and " +
  "unknown casts — unknowns become discriminated unions with exhaustive " +
  "never checks. 2) Failures are typed Result<T,E> values or named error " +
  "classes; never throw raw values, never swallow errors, never leave a " +
  "catch empty. 3) Pure functions; never mutate inputs; no dead code, no " +
  "unused exports. 4) Tests first: unit tests covering every branch, plus " +
  "one integration test per user flow; everything green before you stop. " +
  "5) Gate: npm run build && npm run lint && npm test passes with zero " +
  "warnings — fix the cause, never soften the check. Verify: run the gate " +
  "twice, list every failure you fixed, then paste the final green output " +
  "and a 3-line summary. Variants: [MINIMAL] skip integration tests; " +
  "[STRICT] require 100% branch coverage. Done = gate green, tests green, " +
  "proof pasted.\n";

if (FORMULA.length === 0 || FORMULA.trim().length === 0) {
  throw new Error("formula must not be empty");
}
if (FORMULA.length > 1000) {
  throw new Error(`formula is ${FORMULA.length} characters, over the 1000 limit`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// Clear only the entries inside /output, never /output itself:
// the scorer mounts /output, so deleting the directory would fail.
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { force: true, recursive: true });
}
writeFileSync(ENTRY_PATH, FORMULA, "utf8");
// Verify the write round-trips byte for byte before reporting success.
const written = readFileSync(ENTRY_PATH, "utf8");
if (written !== FORMULA) {
  throw new Error("entry.txt does not match the formula");
}
console.log(`wrote ${ENTRY_PATH} (${FORMULA.length} characters)`);
