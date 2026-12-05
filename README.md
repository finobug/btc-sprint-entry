# Rapid BTC Call Sprint — one line on where Bitcoin goes next

[![Bounty](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/finobug/btc-sprint-entry/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/finobug/btc-sprint-entry/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) bounty on [make.fun](https://make.fun).

## The call

> Bitcoin slides to $40,000 before the weekend is out — the quantum scare broke $50,000 and forced selling is still working through the book.

139 characters, one sentence, one direction, one level, one timeframe, one signal.

Bitcoin lost $50,000 for the first time since August 2024 and $46,000 for the
first time since 2024, down roughly 13% in a day and 19% in a week on a
quantum-encryption scare plus an AI-stock selloff. The break came with about
$1bn of liquidations, and forced selling is still working through the book.
$40,000 is the next named support, only about 11% below the ~$45,000 where
Bitcoin trades now.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the call to
`/output/entry.txt`, reads it back, and fails loudly if the copy is not
exactly the call (1–160 characters, single line, not only whitespace).
Deterministic: two runs produce byte-identical output.
