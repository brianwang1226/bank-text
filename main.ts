// 2 A.M. Bank Text: One Liner (make.fun entry, verified 104 chars)
// Gate 1-179 characters, one line, in the bank account's own voice. Checked.
// Setup: the account introduces itself. Turn: the impulse buy was
// only the third "emergency" this week, and the account needs help.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Hi, it's your balance. The $47.99 LED strip was our third 'emergency' this week. I need a support group.";

const n = [...line].length;
if (n < 1 || n > 179 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-179 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
