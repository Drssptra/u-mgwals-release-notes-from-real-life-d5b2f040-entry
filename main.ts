import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v2.4.1 - Fixed: snooze capped at 3 taps after telemetry showed 9 taps. Users will now confront Tuesday 40 minutes earlier. Tuesday itself remains unfixed.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
