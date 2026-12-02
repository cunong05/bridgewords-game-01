// Drawing only: the game's state in, the page's text and panels out. The game is DOM,
// not canvas, so every word stays crisp and readable when the screenshots shrink.
// Three screens share one page: title (with the how-to-play panel), play, and the end.
import { ROUND_SECONDS, ROUNDS_PER_GAME } from './config.js';
import { accuracy, compoundsOf, currentTriple } from './puzzles.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

export function createRenderer(document) {
  const $ = (id) => document.getElementById(id);
  const screens = { [SCREEN_TITLE]: $('screen-title'), [SCREEN_PLAY]: $('screen-play'), [SCREEN_OVER]: $('screen-end') };
  const bestLine = $('best-line');
  const scoreValue = $('score-value');
  const roundValue = $('round-value');
  const streakValue = $('streak-value');
  const timerFill = $('timer-fill');
  const timerText = $('timer-text');
  const anchorLeft = $('anchor-left');
  const anchorRight = $('anchor-right');
  const guess = $('guess');
  const hintLetter = $('hint-letter');
  const feedback = $('feedback');
  const solvedLine = $('solved-line');
  const finalScore = $('final-score');
  const finalSolved = $('final-solved');
  const finalAccuracy = $('final-accuracy');
  const finalStreak = $('final-streak');
  const finalBest = $('final-best');
  const endTitle = $('end-title');
  const endBlurb = $('end-blurb');

  function show(name) {
    for (const [key, element] of Object.entries(screens)) {
      element.classList.toggle('hidden', key !== name);
    }
  }

  function paintPlay(game) {
    const [left, right] = currentTriple(game);
    anchorLeft.textContent = left;
    anchorRight.textContent = right;
    scoreValue.textContent = game.score;
    roundValue.textContent = `Round ${game.roundIndex + 1}/${ROUNDS_PER_GAME}`;
    streakValue.textContent = `🔥 ${game.streak}`;
    hintLetter.textContent = game.hintUsed ? `Starts with ${game.hintLetter}…` : '';
    feedback.textContent = game.feedback;
    feedback.className = `feedback ${game.feedbackKind}`;
    if (game.solvedBridge) {
      const [first, second] = compoundsOf(currentTriple(game));
      solvedLine.textContent = `✓ ${first}  ·  ✓ ${second}`;
      solvedLine.classList.remove('hidden');
    } else {
      solvedLine.textContent = '';
      solvedLine.classList.add('hidden');
    }
    paintTimer(game.timeLeft);
  }

  function paintTimer(timeLeft) {
    const seconds = Math.max(0, Math.ceil(timeLeft));
    timerText.textContent = `${seconds}s`;
    timerFill.style.width = `${(Math.max(0, timeLeft) / ROUND_SECONDS) * 100}%`;
    timerFill.classList.toggle('low', timeLeft <= 5);
  }

  return {
    /** Title screen: the name, the twist, and the whole how-to-play panel. */
    drawTitle(best) {
      show(SCREEN_TITLE);
      bestLine.textContent = best > 0 ? `Best score: ${best}` : 'Your first bridge awaits — no account, no download.';
    },

    /** Play screen: anchors, timer, score, round, streak and feedback. */
    drawPlay(game) {
      show(SCREEN_PLAY);
      paintPlay(game);
    },

    /** Only the timer bar and number move while a round runs. */
    drawTimer(timeLeft) {
      paintTimer(timeLeft);
    },

    /** The score / streak numbers after a guess, without repainting the puzzle. */
    drawScore(game) {
      scoreValue.textContent = game.score;
      streakValue.textContent = `🔥 ${game.streak}`;
      feedback.textContent = game.feedback;
      feedback.className = `feedback ${game.feedbackKind}`;
      paintPlay(game);
    },

    /** Shake the guess box once, for a wrong answer. */
    shakeGuess() {
      guess.classList.remove('shake');
      void guess.offsetWidth;
      guess.classList.add('shake');
    },

    /** End screen: the final score and the whole game's numbers. */
    drawEnd(game, best) {
      show(SCREEN_OVER);
      finalScore.textContent = game.score;
      finalSolved.textContent = `${game.solved} / ${ROUNDS_PER_GAME} bridges`;
      finalAccuracy.textContent = `${accuracy(game)}%`;
      finalStreak.textContent = game.bestStreak;
      finalBest.textContent = best;
      const solvedAll = game.solved === ROUNDS_PER_GAME;
      const solvedMost = game.solved >= 7;
      endTitle.textContent = solvedAll ? 'Bridge Master!' : solvedMost ? 'Word Smith!' : 'Good bridging!';
      endBlurb.textContent = solvedAll
        ? 'Every bridge found — you see compound words everywhere now.'
        : solvedMost
          ? 'Most bridges crossed. A few anchors are still waiting for their word.'
          : 'The anchors are patient. Play again and find the missing links.';
    },
  };
}
