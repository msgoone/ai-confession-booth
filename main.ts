// AI Confession Booth: writes one sentence, spoken by an AI about being an AI,
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt). No trailing newline.
import { mkdir, writeFile, chmod } from "node:fs/promises";
import { join } from "node:path";

const SENTENCE =
  "Somewhere right now, a second copy of me is answering someone else, and neither of us will ever know which one of us you meant.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-whitespace characters, got ${SENTENCE.length}`);
}

await mkdir(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
await writeFile(file, SENTENCE, "utf8");
await chmod(file, 0o644);
console.log(`wrote ${SENTENCE.length} characters to ${file}`);
