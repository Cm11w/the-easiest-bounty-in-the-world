# The Easiest Bounty in the World

[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Cm11w/the-easiest-bounty-in-the-world/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Cm11w/the-easiest-bounty-in-the-world/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

A [make.fun](https://make.fun) bounty entry for **The Easiest Bounty in
the World** (planned repo: `Cm11w/the-easiest-bounty-in-the-world`).
The whole bounty is one word: the program writes a single word to
`/output/entry.txt`, and a judge model compares the words two at a
time.

## The word

> anemoia

Nostalgia for a time you have never known.

## Why this word

The field rushes to the famous beautiful words — petrichor, apricity,
sonder, defenestration — each submitted dozens of times. Identical
entries share one rate and rank by receipt order, so a late copy of a
crowded word cannot reach the paid places no matter how good the word
is, and the judge brief rewards a fresh choice over the obvious first
reach anyway.

Anemoia keeps the shape those words win with — a rare, soft-sounding
name for a longing plain English leaves unnamed — in an instance
nobody else in the field chose. It lands in one breath through beauty
and strangeness at once, it carries a real ache rather than filler,
and it needs no explanation to hit: even its sound is wistful. At
seven bytes with no trailing newline it also wins exact ties against
longer words.

## How to run

Requires Node 22 (harness `program/v1`). From the repo root:

```bash
node main.ts
```

This creates `/output/` if needed and writes the word to
`/output/entry.txt` as UTF-8 with no trailing newline. The program is
deterministic, uses no network, and reads no input.

## License

MIT — see [LICENSE](LICENSE).
