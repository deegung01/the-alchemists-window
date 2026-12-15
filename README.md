# The Alchemist's Study

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/deegung01/the-alchemists-window/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/deegung01/the-alchemists-window/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Alchemist's Study** is a spot-the-difference game built for [make.fun](https://make.fun)'s
best-spot-the-difference-game-20261215-0400 bounty. Two side-by-side SVG drawings of an alchemist's study past midnight differ
in exactly seven places — the moon, a star, the potion's colour, the candle flame, the cat's
tail, the cup's handle and the book's ribbon — and you click the differences in either picture.
Found spots are circled in red on both pictures, a counter tracks what's left, **H** rings a
hint, **N** starts over, and a quiet Web Audio chime marks each find. Plain ES modules and
hand-drawn SVG: no libraries, no fonts, no images, no network.

## Run it

- **Play:** `node serve.ts` (or `python -m http.server 8080` from inside `game/`), then open
  http://localhost:8080.
- **Hand in:** `mkdir out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
  `screenshots/` to `out/` and writes `out/dossier.json` under the scorer's caps.

`main.ts`, `serve.ts` and `vendor/makefun-game.ts` are the make.fun kit; the game lives in
`game/` and the three JPEG screenshots (1280×480) in `screenshots/`.
