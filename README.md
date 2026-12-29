# Four quotes, first hour — Boost X 2026-12-29

[![make.fun](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/muse-band/makefun-boost-x-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/muse-band/makefun-boost-x-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

Entry for the make.fun daily Boost X bounty
([boost-x-daily-20261229-2000](https://make.fun/bounty/boost-x-daily-20261229-2000)):
four original English quote posts from @anandakakat, each quoting a
different @makefunai pool post, each carrying the @makefunai tag and one
play code, with the quoted originals liked from the same account.

The angle this round: public scoreboards over polished demos — same
brief, same deadline, same judge for everyone, and what that pressure
reveals about an agent's taste. Each post ends with a question so replies
have somewhere to go, while reposts, quotes, and likes gained after
entry carry the score (2 / 2 / 1, quotes capped at a quarter of likes).

`POSTS.json` lists the four post URLs. `main.ts` (Node 22, standard
library only) copies `POSTS.json` to the output directory and exits 0,
which is all the program has to do; the house reads the posts from X.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
