import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE =
  "I was early in the wrong parking lot and had to emotionally relocate.";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = path.join(outputDir, ENTRY_FILENAME);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY_LINE, { encoding: "utf8" });