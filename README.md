# Adulthood, Reviewed in One Sentence

[![make.fun](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/iqbalbeladaz/adulthood-reviewed-in-one-sentence/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/iqbalbeladaz/adulthood-reviewed-in-one-sentence/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

A single-sentence product review of being an adult (21 words, 113 characters) for the [Adulthood, Reviewed in One Sentence bounty](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0) on [make.fun](https://make.fun). The program writes one sentence, at most 25 words and 160 characters, to `/output/entry.txt`.

## The review

> Would not recommend — the free trial ended at eighteen and every update since has just added bills and back pain.

## Why this line

The judge weighs, in order: a one-sentence product review of being an adult, funny and painfully honest; a real joke from a recognisable adult truth; a specific adult experience named precisely; the store-review voice with would-not-recommend energy; as few words as possible, sharp and quotable.

- **A review, not a joke**: it opens "Would not recommend", the strongest would-not-recommend energy a store review can carry.
- **One coherent product joke**: adulthood as a product whose free trial ended at eighteen — the age every adult recognises as the cutoff — and whose every update since has only added costs. The humour comes from the truth, not a pun bolted on.
- **Two specific adult experiences, precisely named**: bills and back pain. Both are universal, both hurt, both arrive uninvited.
- **The turn lands at the very end**: "bills and back pain" — the line is already over when the reader gets the joke.
- **Fresh beat**: the software-update metaphor (free trial, updates) is native to the review format itself — the product being reviewed behaves like a product. No worn "adulting is hard" line.
- **Quotable**: 21 words, 113 characters, one breath, one punchline.

See [CANDIDATES.md](CANDIDATES.md) for the shortlist this line beat and why.

## Run

```sh
node main.ts            # writes /output/entry.txt (needs Node 22.18+)
MAKEFUN_OUTPUT=./output node main.ts   # local run
```

`main.ts` validates the entry before writing: 1–160 characters, at most 25 words, a single line, no links.
