// The Funniest 'Did You Run the Tests?' Excuse — Akun 3
// Writes one single-line reply to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Gate: UTF-8 text, 1-140 chars,
// not only whitespace, exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I ran the tests in my head — they all passed, because the assertions graded their own homework and shipped themselves.";

const MAX_CHARS = 140;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
