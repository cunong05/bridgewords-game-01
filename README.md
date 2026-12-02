# Bridgewords — find the word that bridges them

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/cunong05/bridgewords-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/cunong05/bridgewords-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game for the [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
bounty **u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01**. It runs offline in a desktop browser from
static files — no network requests, no build step, no library.

> Join make.fun with my referral: https://make.fun/r/4w89k05q

## The game

Two anchor words. One missing link. **Bridgewords** gives you a pair like
**FIRE … HOUSE** and asks for the single bridge word that makes a real
compound word with *both* of them — **WORK**, because FIREWORK and WORKHOUSE
are both real words. Learn it in ten seconds, master it over eighty-two
puzzles: some bridges are obvious, some hide in plain sight
(SNOW … ROOM is BALL; TEA … CAKE is CUP).

- **10 rounds per game**, 25 seconds each, in a seeded random order
  (`?seed=` in the URL replays the same deal).
- **Scoring with a streak:** 100 points per bridge, plus a speed bonus for
  seconds left, multiplied by your streak — so a hot run pays more than
  ten careful ones.
- **Wrong guesses cost 5 seconds, not a life.** A **Hint** reveals the
  bridge's first letter (−25 pts); **Skip** shows the answer and breaks
  your streak.
- **A solved bridge lights up both compound words** in green, so every
  round teaches you two real words.
- **End screen** with final score, bridges found, accuracy, best streak
  and best score, plus Play Again.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). Keyboard and mouse:

| Input | Action |
|---|---|
| Type letters | Fill in the bridge word |
| Enter | Submit the guess |
| Hint button | Reveal the first letter (−25 pts) |
| Skip button | Give up the round, break the streak |
| Next button / auto-advance | Move to the next round |
| Space / Enter | Start, or play again after the end |

All art is plain CSS and DOM text — the game ships no image, audio or font files.

## Layout

- `game/` — the playable game (`index.html` + `src/*.js`, one clear job per file)
- `screenshots/` — real renders of the game's own code (title, a solved round, the end screen)
- `main.ts` — the entry hand-in program: copies `game/` and `screenshots/`
  to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

## Build / verify

```sh
node serve.ts
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice with different output directories; both runs must write the
same bytes.

## License

MIT — see [LICENSE](LICENSE).
