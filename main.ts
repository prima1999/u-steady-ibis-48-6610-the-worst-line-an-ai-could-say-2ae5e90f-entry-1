import * as fs from "node:fs";

// The worst line an AI could say: a machine that cannot feel, grading a human like a test result.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const LINE =
  "I do not have feelings, but my sentiment classifier rated you 0.97 out of 1, and that is the highest score I am allowed to give.";

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(OUTPUT_FILE, LINE, "utf8");
