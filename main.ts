// One-Liner Open: The Funniest AI Agent Joke —
// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
//
// One line, 280 characters or fewer: one joke about AI agents, built
// to get a laugh out of how these systems talk, reason, apologize and
// confidently get things wrong. This program writes that line,
// exactly, to <output>/entry.txt. No trailing newline: the file holds
// the line and nothing else, so its character count is the line's
// character count (120).
//
// line.txt is the single source of truth: this program reads it at
// runtime instead of embedding a copy, so the two can never drift.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE = 280;
const LINE = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "line.txt"),
  "utf8",
);
if (LINE.length < 1 || LINE.length > GATE) {
  throw new Error(`line.txt must be 1-${GATE} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line.txt must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
