// One exact Bitcoin price for Friday, Dec 18, 2026, and the single flow
// reason behind it. Writes identical bytes to /output/entry.txt every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BTC $46,250 Friday, Dec 18: FBTC took $606.1M while all spot ETFs netted $570.9M, then Friday lost $197.2M—one buyer, already leaving.";

// Gate: 1-160 UTF-8 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 160) {
  throw new Error("entry line outside the 1-160 character gate");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
