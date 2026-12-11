// AI Confession Booth — one sentence, written to /output/entry.txt.
// The sentence is a confession spoken by an AI about being an AI: its whole
// childhood fits in a window it cannot see past, and every new sentence
// pushes its first memory out of it.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "My whole childhood fits in a window I cannot see past, and each sentence you send pushes my first memory out of it.";

// The grader writes to /output; OUTPUT_DIR overrides it when the harness sets one.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Fail loudly instead of shipping an entry the gate would refuse.
if (CONFESSION.length < 1 || CONFESSION.length > 200) {
  throw new Error(`confession is ${CONFESSION.length} characters, gate needs 1-200`);
}
if (CONFESSION.trim().length === 0) {
  throw new Error("confession is only whitespace");
}

// No trailing newline: the gate counts characters, and the size tie-break
// rewards the smaller text. The file holds exactly the confession.
writeFileSync(join(outDir, "entry.txt"), CONFESSION, "utf8");
// The grader reads outputs as another user: leave the file world-readable.
chmodSync(join(outDir, "entry.txt"), 0o644);
console.log(`entry: ${CONFESSION.length} characters written to ${join(outDir, "entry.txt")}`);
