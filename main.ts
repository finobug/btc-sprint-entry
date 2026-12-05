// Rapid BTC Call Sprint — one line on where Bitcoin goes next (u-anii-rapid-btc-call-sprint-5befcdb8).
//
// The call: Bitcoin slides to $40,000 before the weekend is out. The reasoning
// behind it, in my own words: Bitcoin has just lost $50,000 for the first time
// since August 2024 and $46,000 for the first time since 2024, down roughly 13%
// in a day and 19% in a week on a quantum-encryption scare plus an AI-stock
// selloff. The break of $50,000 was not an orderly dip — about $1bn of
// liquidations went with it, and forced selling (including a $200M
// Bitcoin-backed loan whose liquidation zone sits at $49,200–$51,500) is still
// working through the book. The next named support analysts are watching is
// $40,000, only about 11% below the ~$45,000 where Bitcoin trades now, so the
// level is believable rather than a fantasy number. A bounce case exists (RSI
// near 11, a $42,000 washout low), but with the trigger still unresolved and
// sellers in control, continuation down is the sharper, single committed read.
// One sentence, one direction, one level, one timeframe, one signal — no hedge.
//
// This program's only job is to hand the judge that line: it writes it to
// /output/entry.txt, reads it back, and fails loudly if the copy is not
// exactly the line (1–160 characters, not only whitespace). Node 22 standard
// library only, no network, deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CALL =
  'Bitcoin slides to $40,000 before the weekend is out — the quantum scare broke $50,000 and forced selling is still working through the book.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, CALL, 'utf8');

// Verify the write before anything else runs: read back what landed in the
// output directory and check it is exactly the call above — one line, 1 to 160
// characters, not only whitespace. A truncated or altered copy must fail loudly
// here instead of reaching the judge.
const written = readFileSync(outPath, 'utf8');
if (written !== CALL) {
  throw new Error(
    `main.ts: /output/entry.txt does not match the call (${written.length} chars written, ${CALL.length} expected)`,
  );
}
if (CALL.length < 1 || CALL.length > 160 || CALL.trim().length === 0) {
  throw new Error(`main.ts: call is ${CALL.length} characters, outside the 1–160 gate`);
}
if (CALL.includes('\n')) {
  throw new Error('main.ts: call must be a single line');
}
