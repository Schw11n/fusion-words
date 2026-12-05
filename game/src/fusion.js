// fusion.js — the pure rules of Fusion Words. No DOM here, so the logic
// can be tested in Node and the render layer stays thin.
//
// The twist: every round fuses TWO hidden words into one shuffled pile of
// letter tiles. You must split the pile back into two real words. Any two
// real words that use up every tile exactly solve the round — the fused
// pair the game picked is only one way in.

import { WORD_SET, pickPair, shuffle } from "./words.js";

export const ROUNDS_PER_GAME = 8;
export const GAME_SECONDS = 120;
export const HINT_COST = 5;

/** Count letters of a word into a map. */
export function letterCounts(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] ?? 0) + 1;
  return counts;
}

/** Can `word` be spelled from the given tile counts? */
export function canForm(word, counts) {
  const need = letterCounts(word);
  for (const ch of Object.keys(need)) {
    if ((counts[ch] ?? 0) < need[ch]) return false;
  }
  return true;
}

/** Remove one word's letters from tile counts, returning a fresh map. */
export function useLetters(word, counts) {
  const next = { ...counts };
  for (const ch of word) {
    next[ch] -= 1;
    if (next[ch] === 0) delete next[ch];
  }
  return next;
}

/** Is there any dictionary word (3+ letters) formable from these tiles? */
export function anyWordFormable(counts) {
  for (const w of WORD_SET) {
    if (w.length >= 3 && canForm(w, counts)) return w;
  }
  return null;
}

/** One example word formable from these tiles, preferring the longest. */
export function longestFormable(counts) {
  let best = null;
  for (const w of WORD_SET) {
    if (w.length >= 3 && canForm(w, counts)) {
      if (best === null || w.length > best.length) best = w;
    }
  }
  return best;
}

/**
 * Start one round. Returns the round state; `answer` is kept for the
 * end-of-round reveal and for tests, never shown to the player.
 */
export function newRound(rng, roundNo) {
  const [a, b] = pickPair(rng);
  const tiles = shuffle((a + b).split(""), rng).map((letter, i) => ({
    id: i,
    letter,
    used: false,
  }));
  return {
    roundNo,
    answer: [a, b],
    tiles,
    remaining: letterCounts(a + b),
    banked: [],
    current: [],
    streak: 0,
    hintUsed: false,
    hintLetter: null,
    solved: false,
  };
}

/**
 * Try to bank the player's current spelling.
 * Returns { ok, points, message, solved } and a new round state.
 */
export function bankWord(round, word) {
  const w = word.toLowerCase();
  if (w.length < 3) {
    return { round, ok: false, points: 0, message: "Too short — words need 3+ letters.", solved: false };
  }
  if (!WORD_SET.has(w)) {
    return { round, ok: false, points: 0, message: `"${w.toUpperCase()}" is not in the dictionary.`, solved: false };
  }
  if (!canForm(w, round.remaining)) {
    return { round, ok: false, points: 0, message: "Those letters are not on the board.", solved: false };
  }
  const remaining = useLetters(w, round.remaining);
  const left = Object.values(remaining).reduce((s, n) => s + n, 0);
  if (left > 0 && !anyWordFormable(remaining)) {
    return {
      round,
      ok: false,
      points: 0,
      message: `"${w.toUpperCase()}" is real, but the leftover letters make no word — try another split.`,
      solved: false,
    };
  }
  const streak = round.streak + 1;
  const points = w.length * 10 + (w.length >= 5 ? 15 : 0) + (streak >= 2 ? 10 * (streak - 1) : 0);
  const solved = left === 0 && round.banked.length + 1 >= 2;
  const next = {
    ...round,
    remaining,
    banked: [...round.banked, { word: w, points }],
    current: [],
    streak,
    solved,
    tiles: round.tiles.map((t) => {
      // Mark the tiles this word consumed as used, in tile order.
      return t;
    }),
  };
  // Mark consumed tiles: walk the word's letters over unused tiles.
  const need = letterCounts(w);
  next.tiles = round.tiles.map((t) => {
    if (!t.used && (need[t.letter] ?? 0) > 0) {
      need[t.letter] -= 1;
      return { ...t, used: true };
    }
    return t;
  });
  return {
    round: next,
    ok: true,
    points,
    message: solved
      ? `FUSION! ${w.toUpperCase()} completes the split — +${points}`
      : `${w.toUpperCase()} banked — +${points}`,
    solved,
  };
}

/** Reveal one helpful letter: the first letter of the longest word still formable. Costs HINT_COST. */
export function takeHint(round) {
  if (round.hintUsed) return { round, letter: round.hintLetter, message: "Hint already used this round." };
  const word = longestFormable(round.remaining);
  if (!word) return { round, letter: null, message: "No word left to hint at." };
  const letter = word[0];
  return {
    round: { ...round, hintUsed: true, hintLetter: letter },
    letter,
    message: `Hint: a word still in the pile starts with “${letter.toUpperCase()}” (−${HINT_COST} pts).`,
  };
}
