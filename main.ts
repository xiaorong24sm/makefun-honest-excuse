// The Honest Excuse: one line to a boss for missing a deadline.
// The evidence is the joke: three files all claim to be final, and the
// confession is that none of them is finished.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apology = "Sorry, I now have report_final_v9, report_final_v10";
const evidence = " and report_FINAL_USE_THIS_ONE_v2,";
const confession = " and after three days the only version missing is a finished one.";

const line: string = apology + evidence + confession;

function checkGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 280) {
    throw new Error(`entry.txt must hold 1 to 280 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function main(): void {
  checkGate(line);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

main();
