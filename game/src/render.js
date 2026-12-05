// render.js — draws the game state into the DOM. Pure presentation:
// it never decides rules, it only shows what fusion.js decided.

/** Render the tile row. `onPick` is called with a tile id when clicked. */
export function renderTiles(tilesEl, tiles, currentIds, onPick) {
  tilesEl.innerHTML = "";
  for (const tile of tiles) {
    const el = document.createElement("button");
    el.className = "tile" + (tile.used ? " used" : "") + (currentIds.includes(tile.id) ? " picked" : "");
    el.textContent = tile.letter.toUpperCase();
    el.disabled = tile.used;
    el.setAttribute("aria-label", `Letter ${tile.letter.toUpperCase()}`);
    el.addEventListener("click", () => onPick(tile.id));
    tilesEl.appendChild(el);
  }
}

/** Render the banked words of the current round. */
export function renderBanked(el, banked) {
  el.innerHTML = "";
  if (banked.length === 0) {
    el.textContent = "—";
    return;
  }
  for (const b of banked) {
    const chip = document.createElement("span");
    chip.className = "banked-word";
    chip.textContent = `${b.word.toUpperCase()} +${b.points}`;
    el.appendChild(chip);
  }
}

/** Render the word the player is spelling right now. */
export function renderCurrent(el, letters) {
  el.textContent = letters.length === 0 ? "_" : letters.join("").toUpperCase();
}

/** Show a feedback line. kind: "", "good" or "bad". */
export function showFeedback(el, message, kind = "") {
  el.textContent = message;
  el.className = "feedback" + (kind ? ` ${kind}` : "");
}

/** Format seconds as M:SS. */
export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Shake the tile row once (invalid word). */
export function shakeTiles(tilesEl) {
  for (const el of tilesEl.children) el.classList.add("shake");
  setTimeout(() => {
    for (const el of tilesEl.children) el.classList.remove("shake");
  }, 400);
}
