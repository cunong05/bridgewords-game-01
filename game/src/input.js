// Keyboard and mouse input. The guess box is a real text input (type the bridge, press
// Enter), and every action also has a clickable button, so the game plays with keyboard
// alone, mouse alone, or both. Handlers are plain callbacks the main loop supplies.
export function createInput(elements, handlers) {
  const { guess, start, playAgain, hint, skip, next } = elements;

  function submit() {
    const value = guess.value;
    if (!value.trim()) return;
    handlers.onGuess(value);
    guess.value = '';
  }

  guess.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
    }
    event.stopPropagation();
  });
  // Keep the letters the player types upper-case and letters only.
  guess.addEventListener('input', () => {
    guess.value = guess.value.toUpperCase().replace(/[^A-Z]/g, '');
  });
  start.addEventListener('click', () => handlers.onStart());
  playAgain.addEventListener('click', () => handlers.onStart());
  hint.addEventListener('click', () => handlers.onHint());
  skip.addEventListener('click', () => handlers.onSkip());
  next.addEventListener('click', () => handlers.onNext());

  // Space or Enter on the title / end screens starts the game; on the play screen the
  // guess box owns those keys, so this listener only fires when it is not focused.
  window.addEventListener('keydown', (event) => {
    if (document.activeElement === guess) return;
    if ((event.code === 'Space' || event.code === 'Enter') && !event.repeat) {
      handlers.onConfirm();
      event.preventDefault();
    }
  });

  return {
    /** Put the cursor in the guess box for the next round. */
    focusGuess() {
      guess.focus();
    },
    /** Clear the guess box (after a wrong guess the player retypes from scratch). */
    clearGuess() {
      guess.value = '';
    },
  };
}
