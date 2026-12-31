// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Progress, Stars & Sticker Passport State
// Stored privately in localStorage (no account or login required).
// ============================================================================

const STORAGE_KEY = 'medhavyoma_state_v1';

export const BADGE_DEFS = [
  { id: 'first-star', emoji: '🌟', titleEn: 'First Spark', titleTe: 'తొలి మెరుపు', descEn: 'Earn your very first star!', stars: 1 },
  { id: 'telugu-explorer', emoji: '🪔', titleEn: 'Telugu Explorer', titleTe: 'తెలుగు అన్వేషి', descEn: 'Try Telugu tracing or gunintalu', action: 'telugu-lab' },
  { id: 'english-reader', emoji: '📖', titleEn: 'Word Wizard', titleTe: 'పదాల మాంత్రికుడు', descEn: 'Blend phonics or play prepositions', action: 'english-lab' },
  { id: 'maths-hopper', emoji: '🐸', titleEn: 'Frog Jumper', titleTe: 'కప్ప గెంతు', descEn: 'Explore any Maths animated lab', action: 'maths-lab' },
  { id: 'story-lover', emoji: '🦚', titleEn: 'Story Listener', titleTe: 'కథల మిత్రుడు', descEn: 'Read an illustrated moral story', action: 'story' },
  { id: 'quiz-champ', emoji: '🏆', titleEn: 'Quiz Champion', titleTe: 'క్విజ్ విజేత', descEn: 'Complete a quiz round', action: 'quiz' },
  { id: 'ten-stars', emoji: '🪁', titleEn: 'Sky Kite', titleTe: 'ఆకాశ గాలిపటం', descEn: 'Collect 10 glowing stars', stars: 10 },
  { id: 'twenty-five-stars', emoji: '🦉', titleEn: 'Wise Owl', titleTe: 'మేధావి గుడ్లగూబ', descEn: 'Collect 25 glowing stars', stars: 25 },
];

const DEFAULT_STATE = {
  lang: 'both',        // 'both' | 'en' | 'te'
  activeClass: 1,      // 1..5
  stars: 0,
  badges: [],
  completedActions: [],
  muted: false,
  voicePreset: 'nova', // 'nova' | 'sky' | 'warm'
  voiceEn: '',         // '' = auto-pick best neural voice
  voiceTe: '',         // '' = auto-pick best neural voice
};

let state = loadState();
const listeners = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((fn) => fn(state));
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setLang(lang) {
  state = { ...state, lang };
  document.body.dataset.lang = lang;
  saveState();
}

export function setActiveClass(cls) {
  state = { ...state, activeClass: Math.min(5, Math.max(1, Number(cls) || 1)) };
  saveState();
}

export function setMutedState(muted) {
  state = { ...state, muted: Boolean(muted) };
  saveState();
}

export function setVoicePreferences({ voicePreset, voiceEn, voiceTe }) {
  state = {
    ...state,
    ...(voicePreset !== undefined ? { voicePreset } : {}),
    ...(voiceEn !== undefined ? { voiceEn } : {}),
    ...(voiceTe !== undefined ? { voiceTe } : {}),
  };
  saveState();
}

export function awardStars(amount = 1, actionTag = '') {
  const newStars = state.stars + amount;
  const completedActions = actionTag && !state.completedActions.includes(actionTag)
    ? [...state.completedActions, actionTag]
    : state.completedActions;

  const unlocked = [...state.badges];
  BADGE_DEFS.forEach((b) => {
    if (unlocked.includes(b.id)) return;
    if (b.stars && newStars >= b.stars) unlocked.push(b.id);
    if (b.action && completedActions.includes(b.action)) unlocked.push(b.id);
  });

  state = { ...state, stars: newStars, completedActions, badges: unlocked };
  saveState();
  return newStars;
}

export function recordAction(actionTag) {
  if (!actionTag || state.completedActions.includes(actionTag)) return;
  awardStars(1, actionTag);
}

export function resetProgress() {
  state = { ...DEFAULT_STATE, lang: state.lang };
  saveState();
}
