// The End Is Nigh: Funniest Doomsday Prediction — entry program.
//
// Writes a single line: the day the world will end, followed by a
// short funny reason, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is
// deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. It commits to a specific day — March 14, 2031 — and a
// reason that fits the day: every smart fridge on Earth updates at
// once, locks its owners out, and unionizes. The joke lands on the
// fit between the day and the reason (a software update as an
// extinction event), and the punchline is the image of humanity
// starving in front of a full fridge. Under 200 characters.
const LINE =
  "March 14, 2031: every smart fridge on Earth updates at once, locks its owners out, and unionizes. Humanity starves in front of a full fridge.";

// The gate allows 1 to 200 characters; refuse to write anything
// outside it so a bad line can never reach the judge. The line is 141
// characters, inside the cap, so the punch is never trimmed.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
