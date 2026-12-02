// The puzzle logic: the seeded round order, the bridge answers and the scoring.
// Nothing here touches the screen; render.js paints whatever this reports.
import {
  BASE_POINTS, HINT_COST, ROUNDS_PER_GAME, ROUND_SECONDS, STREAK_BONUS_PER_STEP,
  TIME_BONUS_PER_SECOND, TRIPLES, WRONG_GUESS_TIME_PENALTY,
} from './config.js';

/** The two real compound words a solved round makes, e.g. FIREWORK and WORKHOUSE. */
export function compoundsOf(triple) {
  return [triple[0] + triple[1], triple[1] + triple[2]];
}

/** Points for a correct bridge with `timeLeft` seconds on the clock and a streak of `streak`. */
export function pointsFor(timeLeft, streak) {
  const base = BASE_POINTS + Math.max(0, Math.ceil(timeLeft)) * TIME_BONUS_PER_SECOND;
  const multiplier = 1 + STREAK_BONUS_PER_STEP * Math.max(0, streak - 1);
  return Math.round(base * multiplier);
}

/**
 * A fresh game: the triples are shuffled with the seeded random function and the first
 * ROUNDS_PER_GAME become the rounds, so ?seed=N always deals the same game.
 */
export function createGame(random) {
  const order = TRIPLES.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  const rounds = order.slice(0, ROUNDS_PER_GAME).map((index) => TRIPLES[index]);
  return {
    rounds,
    roundIndex: 0,
    score: 0,
    solved: 0,
    streak: 0,
    bestStreak: 0,
    guesses: 0,
    correctGuesses: 0,
    timeLeft: ROUND_SECONDS,
    hintUsed: false,
    hintLetter: '',
    phase: 'playing',
    feedback: '',
    feedbackKind: '',
    lastPoints: 0,
    solvedBridge: '',
  };
}

export function currentTriple(game) {
  return game.rounds[game.roundIndex];
}

export function currentBridge(game) {
  return currentTriple(game)[1];
}

/** The one correct bridge for this round, upper-cased. */
export function isCorrect(game, guess) {
  return guess.trim().toUpperCase() === currentBridge(game);
}

/**
 * Score a correct guess: the streak grows first, then the points are the base plus a
 * speed bonus, multiplied by the streak. Returns the points earned.
 */
export function applyCorrect(game) {
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.solved += 1;
  game.correctGuesses += 1;
  const points = pointsFor(game.timeLeft, game.streak);
  game.score = Math.max(0, game.score + points);
  game.lastPoints = points;
  game.solvedBridge = currentBridge(game);
  const [left, right] = compoundsOf(currentTriple(game));
  game.feedback = `Correct! ${left} + ${right} — +${points} pts`;
  game.feedbackKind = 'good';
  return points;
}

/** A wrong guess costs seconds and shakes the input; the streak survives. */
export function applyWrong(game, guess) {
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_GUESS_TIME_PENALTY);
  game.feedback = `"${guess.trim().toUpperCase()}" does not bridge them — try again (−${WRONG_GUESS_TIME_PENALTY}s)`;
  game.feedbackKind = 'bad';
}

/** A hint reveals the bridge's first letter and costs points; once per round. */
export function applyHint(game) {
  if (game.hintUsed || game.phase !== 'playing') return false;
  game.hintUsed = true;
  game.hintLetter = currentBridge(game)[0];
  game.score = Math.max(0, game.score - HINT_COST);
  game.feedback = `Hint: the bridge starts with "${game.hintLetter}" (−${HINT_COST} pts)`;
  game.feedbackKind = 'hint';
  return true;
}

/** Skipping ends the round unsolved and breaks the streak. */
export function applySkip(game) {
  game.streak = 0;
  const [left, right] = compoundsOf(currentTriple(game));
  game.feedback = `Skipped — the bridge was ${currentBridge(game)}: ${left} · ${right}`;
  game.feedbackKind = 'skip';
}

/** Running out of time ends the round unsolved and breaks the streak. */
export function applyTimeout(game) {
  game.streak = 0;
  const [left, right] = compoundsOf(currentTriple(game));
  game.feedback = `Time up! The bridge was ${currentBridge(game)}: ${left} · ${right}`;
  game.feedbackKind = 'skip';
}

/** Move to the next round; returns false when the game is over. */
export function nextRound(game) {
  game.roundIndex += 1;
  game.timeLeft = ROUND_SECONDS;
  game.hintUsed = false;
  game.hintLetter = '';
  game.feedback = '';
  game.feedbackKind = '';
  game.lastPoints = 0;
  game.solvedBridge = '';
  if (game.roundIndex >= ROUNDS_PER_GAME) {
    game.phase = 'over';
    return false;
  }
  game.phase = 'playing';
  return true;
}

/** Whole-number accuracy: solved rounds out of rounds played. */
export function accuracy(game) {
  const played = Math.min(game.roundIndex + 1, ROUNDS_PER_GAME);
  return played === 0 ? 0 : Math.round((game.solved / played) * 100);
}
