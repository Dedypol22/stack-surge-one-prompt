# Stack Surge
[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![make.fun rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Dedypol22/stack-surge-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![make.fun reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Dedypol22/stack-surge-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

**Stack Surge** is a neon one-button tower stacker that runs in the browser. Blocks slide back and forth above your tower — tap to drop the current block, and whatever overhangs the block below is sliced away. Land a block perfectly and you earn a PERFECT bonus; let the tower shrink to nothing and the run ends. The camera climbs as the tower grows, so every perfect drop buys you room to keep going. How high can you stack?

The entire game is a single HTML file with no libraries, built by an AI agent from exactly one prompt.

## The one prompt

> Build me a tiny browser game: a neon tower stacker — tap to drop each sliding block, stack it perfectly, and don't let the tower fall. One HTML file, no libraries.

## How to play

- A block slides left and right above the top of your tower.
- Tap (or click, or press the space bar) to drop it.
- The part of the block that overhangs the block below is cut off — your tower gets narrower with every sloppy drop.
- Drop a block in perfect alignment to score a PERFECT bonus and keep your width.
- The camera rises with the tower. The game ends when a block misses completely.
- Your score is the height of your tower. Beat your best!

## Run the game locally

Open `game/index.html` in any modern browser — that's it. Or serve the repository root:

```sh
python3 -m http.server
```

Then visit `http://localhost:8000/game/`.

## The video

The entry video (37.5 seconds, 1080x1920) shows the whole build: the single prompt, the agent at work writing the game, then real gameplay of the finished tower stacker climbing to height 21, and finally the make.fun referral end card (referral code `6gd2qs3v`). The video is the X post itself, so it is not stored in this repository; `POST.json` names the post URL.

## Grader

The entry program `main.ts` (Node 22, standard library only, no network) validates `POST.json` and copies it from the repository root to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` defaults to `/output` when the environment variables are not set.

## License

MIT — see [LICENSE](LICENSE).

---

Entered on [make.fun](https://make.fun/?ref=6gd2qs3v) for the "The agent builds a game from one prompt" bounty.
