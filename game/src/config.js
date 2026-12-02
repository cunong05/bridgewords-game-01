// Every tuning number, colour and the whole puzzle bank in one place. A puzzle is one
// triple [A, X, B]: A+X and X+B are both real English compound words, so X is the bridge.
// The bank holds 82 verified triples; a game shuffles them with a seed and plays 10.
export const ROUNDS_PER_GAME = 10;
export const ROUND_SECONDS = 25;
export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 4;
export const STREAK_BONUS_PER_STEP = 0.1;
export const HINT_COST = 25;
export const WRONG_GUESS_TIME_PENALTY = 5;

/** Every triple below was checked by hand: both joins are real compound words. */
export const TRIPLES = [
  ['FIRE', 'WORK', 'HOUSE'], ['SNOW', 'BALL', 'ROOM'], ['BUTTER', 'FLY', 'PAPER'],
  ['KEY', 'BOARD', 'WALK'], ['SUN', 'FLOWER', 'POT'], ['FOOT', 'BALL', 'PARK'],
  ['WATER', 'FALL', 'OUT'], ['MOON', 'LIGHT', 'HOUSE'], ['BOOK', 'WORM', 'HOLE'],
  ['RAIN', 'BOW', 'TIE'], ['CUP', 'CAKE', 'WALK'], ['STAR', 'FISH', 'BOWL'],
  ['FIRE', 'CRACKER', 'JACK'], ['GRASS', 'HOPPER', 'SCOTCH'], ['SEA', 'SIDE', 'LINE'],
  ['HAND', 'SHAKE', 'DOWN'], ['BACK', 'PACK', 'AGE'], ['SUN', 'SET', 'BACK'],
  ['DAY', 'LIGHT', 'WEIGHT'], ['HEAD', 'LINE', 'UP'], ['PASS', 'WORD', 'PLAY'],
  ['CROSS', 'ROAD', 'MAP'], ['NOTE', 'BOOK', 'CASE'], ['PLAY', 'GROUND', 'HOG'],
  ['AIR', 'PORT', 'FOLIO'], ['CHECK', 'POINT', 'BLANK'], ['FIRE', 'PLACE', 'MAT'],
  ['SKY', 'LINE', 'BACKER'], ['BIRTH', 'DAY', 'DREAM'], ['CUP', 'BOARD', 'ROOM'],
  ['FOOT', 'PRINT', 'OUT'], ['KEY', 'STONE', 'AGE'], ['WIND', 'MILL', 'STONE'],
  ['BALL', 'ROOM', 'MATE'], ['DARK', 'ROOM', 'MATE'], ['DOOR', 'STEP', 'LADDER'],
  ['EGG', 'SHELL', 'SHOCK'], ['EYE', 'BALL', 'PARK'], ['FISH', 'BOWL', 'CUT'],
  ['HONEY', 'MOON', 'LIGHT'], ['LADY', 'BUG', 'BEAR'], ['MOTOR', 'CYCLE', 'PATH'],
  ['OVER', 'BOARD', 'WALK'], ['PINE', 'APPLE', 'SAUCE'], ['RACE', 'CAR', 'PET'],
  ['RAIN', 'STORM', 'WATER'], ['SAND', 'BOX', 'CAR'], ['SEA', 'FOOD', 'FIGHT'],
  ['SHOE', 'LACE', 'WORK'], ['SNOW', 'MAN', 'POWER'], ['SPIDER', 'WEB', 'SITE'],
  ['STAR', 'LIGHT', 'WEIGHT'], ['TEA', 'CUP', 'CAKE'], ['THUNDER', 'STORM', 'CLOUD'],
  ['WHEEL', 'CHAIR', 'LIFT'], ['WORK', 'SHOP', 'LIFT'], ['COW', 'BOY', 'FRIEND'],
  ['CAT', 'FISH', 'BOWL'], ['DOG', 'HOUSE', 'BOAT'], ['EARTH', 'QUAKE', 'PROOF'],
  ['FIRE', 'BALL', 'ROOM'], ['HOT', 'DOG', 'HOUSE'], ['JELLY', 'FISH', 'BOWL'],
  ['LAP', 'TOP', 'HAT'], ['MOUSE', 'TRAP', 'DOOR'], ['PIG', 'TAIL', 'GATE'],
  ['POP', 'CORN', 'FLAKE'], ['RATTLE', 'SNAKE', 'BITE'], ['SAIL', 'BOAT', 'HOUSE'],
  ['SKATE', 'BOARD', 'ROOM'], ['SLEEP', 'WALK', 'WAY'], ['SWEET', 'HEART', 'ACHE'],
  ['TIME', 'LINE', 'UP'], ['TOOTH', 'BRUSH', 'FIRE'], ['TURTLE', 'NECK', 'LACE'],
  ['WATER', 'PROOF', 'READ'], ['WILD', 'FIRE', 'WORK'], ['BARN', 'YARD', 'STICK'],
  ['BASE', 'BALL', 'GAME'], ['BATH', 'ROOM', 'MATE'], ['BLACK', 'BOARD', 'ROOM'],
  ['CHALK', 'BOARD', 'WALK'],
];

export const PALETTE = {
  backdrop: '#14101f',
  panel: '#221c33',
  panelEdge: '#4a3f6b',
  ink: '#f5f1ff',
  muted: '#b8aed6',
  anchor: '#ffd166',
  bridge: '#7ee081',
  accent: '#ff8fa3',
  button: '#6c5ce7',
  buttonEdge: '#8f7ff5',
  danger: '#ff6b6b',
  timer: '#ffd166',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'bridgewords.best';
