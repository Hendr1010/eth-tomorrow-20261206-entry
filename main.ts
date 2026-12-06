import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ETH Dec 6 close call: $1,457 = 50% Fibonacci retracement of the
// $1,671 -> $1,243 flush (see README for the market data and arithmetic).
// Revised 6 Dec 18:20 WIB: the original $1,344 call (23.6% retrace) is stale —
// ETH already traded through it today, reclaiming $1,407 (38.2%) and holding
// $1,413, up 6.3% on the day. The next Fibonacci magnet is the 50% level.
const ENTRY =
  "ETH Dec 6 close: $1,457. The $3.76B liquidation flush to $1,243 is spent: ETH reclaimed the 38.2% retracement at $1,407 today, " +
  "up 6.3% and holding $1,413. Sunday's thin book and short-covering carry it to the next Fibonacci level, " +
  "50% of the $1,671 to $1,243 flush = $1,457. Wrong if ETH breaks back below $1,407.";

// Retracement of a swing: low + ratio * (high - low). The call must be the
// 50% retracement of the Dec 3 high ($1,671) to the Dec 5 low ($1,243),
// rounded to the nearest dollar, and the invalidation must be the 38.2%
// level ETH reclaimed today — otherwise the arithmetic in the text is wrong.
function retrace(high: number, low: number, ratio: number): number {
  return Math.round(low + ratio * (high - low));
}

const level = retrace(1670.97, 1243.2, 0.5);
if (level !== 1457) {
  throw new Error(`50% retracement must be $1,457, computed $${level}`);
}
const support = retrace(1670.97, 1243.2, 0.382);
if (support !== 1407) {
  throw new Error(`38.2% retracement must be $1,407, computed $${support}`);
}
if (!ENTRY.includes("$1,457")) {
  throw new Error("entry must name the $1,457 call");
}

const chars = [...ENTRY].length;
if (chars < 1 || chars > 600) {
  throw new Error(`entry must be 1-600 chars, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!ENTRY.includes("$1,407")) {
  throw new Error("entry must name the $1,407 invalidation");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Exact-match read-back: what the grader scores must be byte-identical to ENTRY.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes, retrace $${level} / support $${support} verified)`);
