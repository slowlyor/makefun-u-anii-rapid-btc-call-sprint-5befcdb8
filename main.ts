// Rapid BTC Call Sprint — make.fun entry.
// Writes a single committed price call to /output/entry.txt.
// Deterministic, standard library only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";

// The call: Bitcoin has just dropped below $46,000, down 13% in a day and
// 19% in a week. The read behind it: a crash of that speed leaves forced
// sellers (liquidations, leveraged longs unwinding) meeting thin weekend
// liquidity, and no buyer has yet stepped in to defend $46,000 — so the
// next leg is down, toward the next round-number support at $42,000,
// before the weekend is out.
const CALL =
  "Bitcoin slides to $42,000 by Monday as forced selling meets thin weekend liquidity and no buyer defends $46,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
