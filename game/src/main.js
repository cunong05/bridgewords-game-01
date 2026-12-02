// Boot and the one loop: the round timer ticks every tenth of a second while a round is
// live, guesses flow in through input.js, puzzles.js scores them, and render.js paints.
// The game moves between three screens: title, play and game over.
//
// ?seed=N fixes the round order. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, ROUND_SECONDS } from './config.js';
import { createRandom } from './random.js';
import { applyCorrect, applyHint, applySkip, applyTimeout, applyWrong, createGame, currentBridge, isCorrect, nextRound } from './puzzles.js';
import { createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** Seconds a solved round stays on screen before the next round deals itself. */
const RESOLVE_PAUSE_SECONDS = 2.4;
const TICK_MS = 100;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const renderer = createRenderer(document);
const status = document.getElementById('status');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, createRandom(seed));
  const best = scene.best;
  function paint() {
    if (scene.screen === SCREEN_TITLE) renderer.drawTitle(best);
    else if (scene.screen === SCREEN_PLAY) renderer.drawPlay(scene.game);
    else renderer.drawEnd(scene.game, best);
  }
  let painted = 0;
  function frame() {
    paint();
    painted += 1;
    if (painted < 2) requestAnimationFrame(frame);
    else window.__shotReady = true;
  }
  requestAnimationFrame(frame);
}

function runGame() {
  const input = createInput(
    {
      guess: document.getElementById('guess'),
      start: document.getElementById('start-button'),
      playAgain: document.getElementById('play-again'),
      hint: document.getElementById('hint-button'),
      skip: document.getElementById('skip-button'),
      next: document.getElementById('next-button'),
    },
    {
      onStart: () => startGame(),
      onConfirm: () => confirm(),
      onGuess: (value) => guess(value),
      onHint: () => hint(),
      onSkip: () => skip(),
      onNext: () => advance(),
    },
  );
  let screen = SCREEN_TITLE;
  let best = readBest();
  let game = createGame(createRandom(seed));
  let resolved = false;
  let timerId = null;
  let advanceId = null;

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function clearAdvance() {
    if (advanceId !== null) {
      window.clearTimeout(advanceId);
      advanceId = null;
    }
  }

  function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
      if (screen !== SCREEN_PLAY || resolved) return;
      game.timeLeft = Math.max(0, game.timeLeft - TICK_MS / 1000);
      renderer.drawTimer(game.timeLeft);
      if (game.timeLeft <= 0) {
        applyTimeout(game);
        resolveRound(`Time up! The bridge was ${currentBridge(game)}.`);
      }
    }, TICK_MS);
  }

  function startGame() {
    clearAdvance();
    stopTimer();
    game = createGame(createRandom(Math.floor(Math.random() * 4294967296)));
    resolved = false;
    screen = SCREEN_PLAY;
    renderer.drawPlay(game);
    input.focusGuess();
    startTimer();
    announce('Playing. Find the bridge word.');
  }

  /** A round is settled (solved, skipped or timed out): show it, then deal the next. */
  function resolveRound(message) {
    resolved = true;
    stopTimer();
    renderer.drawScore(game);
    document.getElementById('next-button').classList.remove('hidden');
    announce(message);
    clearAdvance();
    advanceId = window.setTimeout(() => advance(), RESOLVE_PAUSE_SECONDS * 1000);
  }

  function advance() {
    clearAdvance();
    document.getElementById('next-button').classList.add('hidden');
    if (!nextRound(game)) {
      endGame();
      return;
    }
    resolved = false;
    renderer.drawPlay(game);
    input.focusGuess();
    startTimer();
  }

  function endGame() {
    stopTimer();
    screen = SCREEN_OVER;
    if (game.score > best) {
      best = game.score;
      saveBest(best);
    }
    renderer.drawEnd(game, best);
    announce(`Game over. Score ${game.score}. Best ${best}.`);
  }

  function guess(value) {
    if (screen !== SCREEN_PLAY || resolved) return;
    game.guesses += 1;
    if (isCorrect(game, value)) {
      applyCorrect(game);
      resolveRound(`Correct! ${game.feedback}`);
    } else {
      applyWrong(game, value);
      renderer.drawScore(game);
      renderer.shakeGuess();
      input.clearGuess();
      if (game.timeLeft <= 0) {
        applyTimeout(game);
        resolveRound(`Time up! The bridge was ${currentBridge(game)}.`);
      }
    }
  }

  function hint() {
    if (screen !== SCREEN_PLAY || resolved) return;
    if (applyHint(game)) {
      renderer.drawScore(game);
      input.focusGuess();
    }
  }

  function skip() {
    if (screen !== SCREEN_PLAY || resolved) return;
    applySkip(game);
    resolveRound(`Skipped. The bridge was ${currentBridge(game)}.`);
  }

  function confirm() {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
    else if (screen === SCREEN_PLAY && resolved) advance();
  }

  // Leaving the tab pauses the clock rather than letting a round run out unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else if (screen === SCREEN_PLAY && !resolved) startTimer();
  });

  renderer.drawTitle(best);
  announce('Bridgewords. Press Space or click Start to play.');
  // Test hook (read-only): the play-test reads the current bridge through this.
  window.__bridgewords = {
    bridge: () => currentBridge(game),
    score: () => game.score,
    screen: () => screen,
  };
}

if (shot) runShot(shot);
else runGame();
