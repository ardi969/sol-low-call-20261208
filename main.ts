// SOL 24h-low call, built 8 Dec 2026 ~14:35 UTC.
//
// Market read at build time (Binance SOL/USDT via Finnhub, 8 Dec
// 14:29 UTC): SOL $59.87, day range $58.68-$62.23, down ~17% on the
// week. The bounce off Dec 6's $56.49 low already failed at $62.23,
// below Dec 7's $62.97 high: lower highs into the Dec 8-9 FOMC, whose
// decision lands Dec 9. Pre-FOMC de-risking cracking today's $58.68
// low triggers the stops stacked under it, and the sweep runs toward
// Dec 5's $53.02 capitulation low without quite retesting it: the
// call is that low plus a $1.85 cushion where the first real bids
// from the Dec 5-6 flush defended price.
//
// The call is baked in from the build-time price: the grading
// sandbox has no network and re-runs this after the deadline, so
// fetching then would price the wrong 24 hours.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const referencePrice = 59.87; // 8 Dec 14:29 UTC, Binance SOL/USDT
const todayLow = 58.68; // 8 Dec intraday low, the level that cracks
const failedBounceHigh = 62.23; // 8 Dec high, below Dec 7's 62.97
const capitulationLow = 53.02; // Dec 5 flush low, the sweep's magnet
const bidCushion = 1.85; // bids defend above a full retest

const callLow = capitulationLow + bidCushion; // 54.87

const line =
  `$${callLow.toFixed(2)}: pre-FOMC de-risking cracks ` +
  `$${todayLow.toFixed(2)} after SOL's failed ` +
  `$${failedBounceHigh.toFixed(2)} bounce; stops sweep toward ` +
  `Dec 5's $${capitulationLow.toFixed(2)} capitulation low.`;

// Sanity: a bold call, but not a fantasy — between the capitulation
// low and today's low, roughly 8% under the reference price.
if (!(capitulationLow < callLow && callLow < todayLow)) {
  throw new Error(`call ${callLow} outside the swept range`);
}
console.log(
  `reference $${referencePrice}, call $${callLow.toFixed(2)} ` +
    `(${(((callLow - referencePrice) / referencePrice) * 100).toFixed(1)}%)`,
);

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry line is ${line.length} chars, gate is 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
