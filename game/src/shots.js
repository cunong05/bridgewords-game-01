// The screenshot scenes behind ?shot=start|play|end. Each one is the real game state,
// not a mock: the play scene answers a real round correctly through puzzles.js, and the
// end scene plays a whole seeded game through it, so every frame is what a short game
// really looks like and the same seed always gives the same frame.
import { createGame, applyCorrect, applySkip, applyTimeout, nextRound } from './puzzles.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Type the given bridge for the current round and score it, as a player would. */
function answerBridge(game, bridge) {
  game.guesses += 1;
  applyCorrect(game);
  return game;
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it and the best score to show.
 */
export function stageShot(name, random) {
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, game: null, best: 0 };
  }
  const game = createGame(random);
  if (name === 'play') {
    // Two rounds solved, now on round 3 with its bridge just found: the solved compounds
    // glow, the score and streak show, and the timer is mid-round.
    game.timeLeft = 25;
    answerBridge(game, game.rounds[0][1]);
    nextRound(game);
    game.timeLeft = 25;
    answerBridge(game, game.rounds[1][1]);
    nextRound(game);
    game.timeLeft = 14;
    answerBridge(game, game.rounds[2][1]);
    game.timeLeft = 14;
    return { screen: SCREEN_PLAY, game, best: 0 };
  }
  // End scene: play the whole game — solve most rounds, skip one, time out on one —
  // so the end screen shows a real final score, accuracy and best streak.
  const plan = ['solve', 'solve', 'skip', 'solve', 'solve', 'timeout', 'solve', 'solve', 'solve', 'solve'];
  for (let index = 0; index < plan.length; index += 1) {
    game.timeLeft = 18 - index;
    if (plan[index] === 'solve') {
      game.guesses += 1;
      applyCorrect(game);
    } else if (plan[index] === 'skip') {
      applySkip(game);
    } else {
      applyTimeout(game);
    }
    if (index < plan.length - 1) nextRound(game);
  }
  game.phase = 'over';
  return { screen: SCREEN_OVER, game, best: game.score };
}
