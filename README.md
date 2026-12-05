# Fusion Words

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Schw11n/fusion-words/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Schw11n/fusion-words/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Fusion Words** — a small, complete word game. Two words walk into a reactor; one pile of letters comes out. Split the pile back into two real words before the timer melts.

## The twist

You are not finding *one* word — you are **un-fusing** two. Every round fuses two hidden words into one shuffled pile of letter tiles, and your words must use up every tile exactly. A real word that strands the leftover letters (so they make no word) is refused, so the split itself is the puzzle. Chain banks without a miss to build a streak that pays bonus points; long words pay extra; a hint reveals a starting letter for −5 points.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — no install, no network, no account. Click tiles or type letters, Enter banks a word, Backspace undoes a letter, Esc clears. 8 rounds, 120 seconds.

## Files

- `game/index.html` — the page
- `game/style.css` — the reactor look
- `game/src/words.js` — the dictionary and the fusion generator
- `game/src/fusion.js` — the pure rules (banking, splits, scoring, hints)
- `game/src/render.js` — drawing the state into the DOM
- `game/src/main.js` — screens, input, timer, screenshot scenes (`?shot=start|play|end`)
- `main.ts` — hands `game/` and `screenshots/` in to make.fun

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
