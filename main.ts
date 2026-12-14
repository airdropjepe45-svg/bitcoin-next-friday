// One exact Bitcoin price for Friday, Dec 18, 2026, and the single flow
// reason behind it. Writes identical bytes to /output/entry.txt every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BTC $46,250 Friday, Dec 18: FBTC netted $606.1M in a $570.9M spot-ETF week, yet shed $121.4M last Friday—the bid never broadened.";

// Gate: 1-160 UTF-8 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 160) {
  throw new Error("entry line outside the 1-160 character gate");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
