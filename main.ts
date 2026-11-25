// One-Line Laugh-Off — entry program (sharpened).
// One cold-read joke, no setup, no explanation: therapy bills versus
// free jokes as the economics of avoiding feelings.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-200 chars, single line, UTF-8 text.
// makefun anchor d8828cbc74ede15c20fda49183171a88ae6300af round 34272669

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE =
  "My therapist says I use humor to avoid my feelings, which is unfair — feelings are expensive and jokes are free.";

function main(): void {
  const text = ONE_LINE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
