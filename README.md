# Boost X Daily, 10 December round

[![make.fun](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/rangga-jakti/boost-x-daily-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/rangga-jakti/boost-x-daily-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000): four quote posts on X from @HomuraDahaka, each quoting a different @makefunai post from the bounty pool, each in its own words, carrying make.fun or @makefunai plus the play code, with each target post liked from the same account.

## The posts

`POSTS.json` at the repository root names the four posts, in this order:

1. Farming game bounty, $104.25, quoting @makefunai 2130763620006973748
2. Bounty contributions paying in USDC, quoting @makefunai 2130624765668794682
3. Token Radar, $1,325 prize, quoting @makefunai 2130578809975886163
4. Shelf-Made Tycoon, $49,523 on Steam in two weeks, quoting @makefunai 2130763312912814529

Places go by engagement on those posts: 2 points for each repost and each quote, 1 point for each like, summed across the four, read again at the deadline on 12 December 2026 at 03:00 WIB.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the output directory and exits 0. The posts themselves are the entry; nothing the program writes is scored.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See `LICENSE`.
