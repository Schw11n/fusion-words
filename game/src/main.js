// main.js — boots Fusion Words: screens, input, timer, scoring.
//
// Flow: title (how-to-play) -> 8 rounds of un-fusing two words -> end
// screen with the score. `?shot=start|play|end&seed=N` stages a fixed
// scene for screenshots: the same seed always gives the same frame.

import { WORDS, rngFromSeed } from "./words.js";
import { ROUNDS_PER_GAME, GAME_SECONDS, HINT_COST, newRound, bankWord, takeHint } from "./fusion.js";
import { renderTiles, renderBanked, renderCurrent, showFeedback, formatTime, shakeTiles } from "./render.js";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const seed = Number(params.get("seed") ?? 1) || 1;

const game = {
  rng: rngFromSeed(seed === 1 && !params.has("seed") ? (Date.now() % 2147483647) : seed),
  screen: "title",
  round: null,
  roundNo: 0,
  score: 0,
  solvedRounds: 0,
  wordsBanked: [],
  bestWord: null,
  timeLeft: GAME_SECONDS,
  timer: null,
  over: false,
};

function showScreen(name) {
  game.screen = name;
  $("screen-title").classList.toggle("hidden", name !== "title");
  $("screen-play").classList.toggle("hidden", name !== "play");
  $("screen-end").classList.toggle("hidden", name !== "end");
}

function refreshHud() {
  $("score").textContent = String(game.score);
  $("round").textContent = game.screen === "play" ? `${game.roundNo} / ${ROUNDS_PER_GAME}` : "– / 8";
  const streak = game.round ? game.round.streak : 0;
  $("streak").textContent = `🔥 ${streak}`;
  $("time").textContent = formatTime(game.timeLeft);
  $("timerfill").style.width = `${(game.timeLeft / GAME_SECONDS) * 100}%`;
  $("timerfill").classList.toggle("low", game.timeLeft <= 20);
}

function startRound() {
  game.roundNo += 1;
  game.round = newRound(game.rng, game.roundNo);
  $("round-note").textContent =
    `Round ${game.roundNo} of ${ROUNDS_PER_GAME} — one pile, two hidden words. Split it all!`;
  drawPlay();
  showFeedback($("feedback"), "Spell a word from the tiles, then bank it.");
}

function drawPlay() {
  const round = game.round;
  const currentIds = round.current;
  renderTiles($("tiles"), round.tiles, currentIds, pickTile);
  renderBanked($("banked-words"), round.banked);
  renderCurrent($("current-word"), round.current.map((id) => round.tiles[id].letter));
  $("btn-hint").disabled = round.hintUsed;
  refreshHud();
}

function pickTile(id) {
  const round = game.round;
  if (!round || game.over) return;
  const tile = round.tiles[id];
  if (!tile || tile.used) return;
  const at = round.current.indexOf(id);
  if (at >= 0) round.current.splice(at, 1); // click again to un-pick
  else round.current.push(id);
  drawPlay();
}

function currentWord() {
  return game.round.current.map((id) => game.round.tiles[id].letter).join("");
}

function bank() {
  const round = game.round;
  if (!round || game.over || round.current.length === 0) return;
  const word = currentWord();
  const result = bankWord(round, word);
  game.round = result.round;
  if (!result.ok) {
    showFeedback($("feedback"), result.message, "bad");
    shakeTiles($("tiles"));
    game.round.streak = 0;
    game.round.current = [];
    drawPlay();
    return;
  }
  game.score += result.points;
  game.wordsBanked.push({ word, points: result.points });
  if (!game.bestWord || word.length > game.bestWord.length) game.bestWord = word;
  showFeedback($("feedback"), result.message, "good");
  if (result.solved) {
    game.solvedRounds += 1;
    game.score += 20; // round-clear bonus
    showFeedback($("feedback"), `${result.message}  Round cleared! +20 bonus.`, "good");
    if (game.roundNo >= ROUNDS_PER_GAME) { drawPlay(); return endGame(true); }
    setTimeout(() => { if (!game.over) startRound(); }, 1400);
  }
  drawPlay();
}

function hint() {
  const round = game.round;
  if (!round || game.over || round.hintUsed) return;
  const result = takeHint(round);
  game.round = result.round;
  game.score = Math.max(0, game.score - HINT_COST);
  showFeedback($("feedback"), result.message, "");
  // Highlight every unused tile carrying the hint letter for a moment.
  for (const el of $("tiles").children) {
    if (el.textContent.toLowerCase() === result.letter) el.classList.add("hint");
  }
  setTimeout(() => {
    for (const el of $("tiles").children) el.classList.remove("hint");
  }, 3000);
  drawPlay();
}

function tick() {
  if (game.over) return;
  game.timeLeft -= 1;
  refreshHud();
  if (game.timeLeft <= 0) endGame(false);
}

function startGame() {
  game.score = 0;
  game.solvedRounds = 0;
  game.wordsBanked = [];
  game.bestWord = null;
  game.roundNo = 0;
  game.timeLeft = GAME_SECONDS;
  game.over = false;
  clearInterval(game.timer);
  game.timer = setInterval(tick, 1000);
  showScreen("play");
  startRound();
}

function endGame(finishedAll) {
  game.over = true;
  clearInterval(game.timer);
  $("end-title").textContent = finishedAll ? "ALL ROUNDS FUSED!" : "TIME'S UP!";
  $("end-sub").textContent = finishedAll
    ? "You split every pile. The reactor is yours."
    : "The reactor cools. Here is how you did.";
  $("final-score").textContent = String(game.score);
  $("final-rounds").textContent = `${game.solvedRounds} / ${ROUNDS_PER_GAME}`;
  $("final-words").textContent = String(game.wordsBanked.length);
  $("final-best").textContent = game.bestWord ? game.bestWord.toUpperCase() : "—";
  const list = game.wordsBanked.map((b) => `${b.word.toUpperCase()} (+${b.points})`).join(" · ");
  $("end-words").textContent = list ? `Banked: ${list}` : "No words banked this time — the pile wins this round.";
  showScreen("end");
  refreshHud();
}

// ---- input: mouse + keyboard ----
$("btn-start").addEventListener("click", startGame);
$("btn-again").addEventListener("click", startGame);
$("btn-bank").addEventListener("click", bank);
$("btn-clear").addEventListener("click", () => {
  if (game.round) { game.round.current = []; drawPlay(); }
});
$("btn-hint").addEventListener("click", hint);
$("btn-quit").addEventListener("click", () => endGame(false));

document.addEventListener("keydown", (event) => {
  if (game.screen !== "play" || game.over) {
    if (event.key === "Enter" && game.screen === "title") startGame();
    if (event.key === "Enter" && game.screen === "end") startGame();
    return;
  }
  const key = event.key.toLowerCase();
  if (key === "enter") { bank(); return; }
  if (key === "escape") {
    game.round.current = [];
    drawPlay();
    return;
  }
  if (key === "backspace") {
    game.round.current.pop();
    drawPlay();
    return;
  }
  if (/^[a-z]$/.test(key)) {
    // Pick the first unused tile carrying that letter.
    const tile = game.round.tiles.find(
      (t) => !t.used && !game.round.current.includes(t.id) && t.letter === key,
    );
    if (tile) pickTile(tile.id);
  }
});

// ---- screenshot scenes: ?shot=start|play|end (same seed, same frame) ----
if (shot === "play" || shot === "end") {
  startGame();
  clearInterval(game.timer); // staged scenes do not run the clock
  game.timeLeft = shot === "play" ? 87 : 0;
  if (shot === "play") {
    // Bank the round's first answer word so the frame shows a real mid-game.
    const answer = game.round.answer[0];
    const ids = [];
    const used = new Set();
    for (const ch of answer) {
      const tile = game.round.tiles.find((t) => !t.used && !used.has(t.id) && t.letter === ch);
      if (tile) { used.add(tile.id); ids.push(tile.id); }
    }
    game.round.current = ids;
    bank();
    // Leave a second word half-spelled for the picture.
    const second = game.round.answer[1];
    if (second) {
      const left = game.round.tiles.filter((t) => !t.used && t.letter === second[0]);
      if (left.length > 0) game.round.current = [left[0].id];
    }
    drawPlay();
  } else {
    game.score = 480;
    game.solvedRounds = 6;
    game.wordsBanked = [
      { word: "cold", points: 40 }, { word: "warm", points: 40 },
      { word: "fish", points: 55 }, { word: "bird", points: 40 },
      { word: "star", points: 55 }, { word: "moon", points: 40 },
      { word: "fire", points: 55 }, { word: "wind", points: 40 },
      { word: "gold", points: 55 }, { word: "leaf", points: 40 },
    ];
    game.bestWord = "fish";
    endGame(false);
  }
  refreshHud();
} else {
  showScreen("title");
  refreshHud();
}

// Keep the word list honest in the console for curious players.
console.log(`Fusion Words — ${WORDS.length} words in the dictionary.`);
