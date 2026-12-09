import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE =
  "I was early in the wrong parking lot and had to emotionally relocate.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });