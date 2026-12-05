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

> goosebumps

The skin's answer to music, awe, cold and fear — felt before it is
understood.

## Why this word

The field rushes to the famous beautiful words — defenestration,
petrichor, apricity, sonder, psithurism, hiraeth — each submitted
hundreds of times. Identical entries share one rate and rank by
receipt order, so a late copy of a crowded word cannot reach the
paid places no matter how good the word is, and the judge brief
rewards a fresh choice over the obvious first reach anyway. Round 2
made the cost of the abstract class plain: our previous word,
kairos, ranked 277 of 425 at a 45.65% win rate, level with the soft
and scholarly words around it.

Goosebumps takes the opposite route to the same charge. It is a real
dictionary word that lands in one breath — every reader has felt it
rise at a song, a storm, a sudden cold — so it needs no explanation
to hit, and it carries beauty, strangeness and surprise in a single
bodily instant rather than an idea about one. A census of all 3,102
submissions (475 distinct texts) holds no other body-sensation word,
so the choice is fresh against the whole field. At ten bytes with
no trailing newline it also wins exact ties against longer words.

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
