// Rapid BTC Call Sprint — entry program.
// Writes one committed BTC price call (<=160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "After the $46k flush, BTC reclaims $49,500 within 48 hours as forced sellers exhaust; the weekly downtrend still caps it below $52k.";

function main(): void {
  // Gate self-check: 1..160 UTF-8 characters, not only white space.
  const chars = [...CALL].length;
  if (chars < 1 || chars > 160 || CALL.trim().length === 0) {
    throw new Error(`call violates the 160-char gate (${chars} chars)`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

main();
