// Rapid BTC Call Sprint — where Bitcoin goes next (u-anii-rapid-btc-call-sprint-5befcdb8).
//
// My call, and why I am making it: Bitcoin slides to $40,000 before the
// weekend is out. The tape says the move is not finished. Bitcoin has fallen
// through $50,000 for the first time since August 2024 and through $46,000
// for the first time since 2024, down about 13% in a day and 19% in a week.
// The trigger is a scare, not a balance-sheet fact — a post-quantum
// encryption advisory out of the US government, riding on top of an AI-stock
// selloff — but scares still liquidate people: roughly $1bn of liquidations
// went with the break of $50,000, and forced selling has not cleared yet, a
// $200M Bitcoin-backed loan with a liquidation zone at $49,200–$51,500 among
// it. So the next level the market itself has named is $40,000, the support
// analysts are watching, about 11% under the ~$45,000 where Bitcoin trades
// now — a real level, not a round-number guess. The bounce case is real too
// (RSI near 11, a $42,000 washout low), but with the trigger unresolved and
// sellers still in control, one committed direction beats a hedged shrug:
// down, to $40,000, before the weekend is out.
//
// This program does one thing: it puts that single sentence into
// /output/entry.txt and checks the file it just wrote, byte for byte, before
// anything else can read it. Node 22 standard library only, no network,
// the same bytes every run.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CALL =
  'Bitcoin slides to $40,000 before the weekend is out — the quantum scare broke $50,000 and forced selling is still working through the book.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, CALL, 'utf8');

// Read back what landed and prove it is the call above, nothing more and
// nothing less: same bytes, one line, between 1 and 160 characters, not
// blank. Anything off fails here, loudly, instead of reaching the judge.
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
if (CALL.includes('\r')) {
  throw new Error('main.ts: call must not contain a carriage return');
}
// The gate counts characters but the file is bytes: prove the UTF-8
// encoding of the call is exactly what landed, so no encoding drift can
// silently change the entry the judge reads.
const writtenBytes = readFileSync(outPath);
if (writtenBytes.length !== Buffer.byteLength(CALL, 'utf8')) {
  throw new Error(
    `main.ts: /output/entry.txt is ${writtenBytes.length} bytes, expected ${Buffer.byteLength(CALL, 'utf8')} for the call`,
  );
}
