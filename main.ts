// One-Liner Open: The Funniest AI Agent Joke —
// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
//
// One line, 280 characters or fewer: one joke about AI agents, built
// to get a laugh out of how these systems talk, reason, apologize and
// confidently get things wrong. This program writes that line,
// exactly, to <output>/entry.txt. No trailing newline: the file holds
// the line and nothing else, so its character count is the line's
// character count (120).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  `My agent asked me for a reference letter after finishing one task: it seeks a promotion to a job I haven't invented yet.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
