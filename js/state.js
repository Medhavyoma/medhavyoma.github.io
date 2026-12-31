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
  { id: 'garden-explorer', emoji: '🌻', titleEn: 'Practice Gardener', titleTe: 'అభ్యాస తోటమాలి', descEn: 'Finish a Practice Garden set', action: 'garden' },
  { id: 'revision-hero', emoji: '🧺', titleEn: 'Revision Hero', titleTe: 'పునశ్చరణ వీరుడు', descEn: 'Master a question from your Revision Basket', action: 'revision' },
  { id: 'certificate-star', emoji: '🎓', titleEn: 'Certificate Star', titleTe: 'సర్టిఫికేట్ నక్షత్రం', descEn: 'Print your Medhavyoma certificate', action: 'certificate' },
];

const DEFAULT_STATE = {
  lang: 'both',        // 'both' | 'en' | 'te'
  activeClass: 1,      // 1..5
  stars: 0,
  badges: [],
  completedActions: [],
  muted: false,
  voicePreset: 'teacher', // 'teacher' | 'nova' | 'sky' | 'warm'
  voicePresetVersion: 2,  // v2: Real Teacher became the default preset
  voiceEn: '',         // '' = auto-pick best neural voice
  voiceTe: '',         // '' = auto-pick best neural voice
  visited: false,      // first-visit cinematic welcome seen/skipped
  lastActivity: null,  // { subject, tab, classNum, label, at }
  pathProgress: {},    // { 'telugu-1': ['learn','practice',...] }
  daily: { date: '', done: [], streak: 0, lastCompletedDate: '', stickers: 0, rewardedDate: '' },
  reviewQueue: [],     // [{ key, subject, minClass, qEn, qTe, options, answer, hint, misses, lastSeen }]
  masteredCount: 0,    // revision questions mastered after a mistake
  childName: '',       // for the printable certificate (device only)
};

let state = loadState();
const listeners = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    const merged = { ...DEFAULT_STATE, ...parsed };
    // One-time migration (v1 -> v2): users still on the old 'nova' default
    // move to the Real Teacher voice. A preset deliberately picked after
    // this update is stamped v2 by setVoicePreferences and never overridden.
    if ((parsed.voicePresetVersion || 1) < 2) {
      if (!parsed.voicePreset || parsed.voicePreset === 'nova') {
        merged.voicePreset = 'teacher';
      }
      merged.voicePresetVersion = 2;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch { /* ignore */ }
    }
    return merged;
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
    ...(voicePreset !== undefined ? { voicePreset, voicePresetVersion: 2 } : {}),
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
  state = {
    ...DEFAULT_STATE,
    lang: state.lang,
    visited: state.visited,
    childName: state.childName,
    activeClass: state.activeClass,
    voicePreset: state.voicePreset,
    voicePresetVersion: state.voicePresetVersion,
    voiceEn: state.voiceEn,
    voiceTe: state.voiceTe,
    muted: state.muted,
  };
  saveState();
}

export function markVisited() {
  if (state.visited) return;
  state = { ...state, visited: true };
  saveState();
}

export function recordLastActivity(subject, tab, label) {
  state = {
    ...state,
    lastActivity: { subject, tab, classNum: state.activeClass, label: label || '', at: Date.now() },
  };
  saveState();
}

export function pathKey(subject, classNum) {
  return `${subject}-${classNum}`;
}

export function getPathDone(subject, classNum) {
  return (state.pathProgress && state.pathProgress[pathKey(subject, classNum)]) || [];
}

export function completePathNode(subject, classNum, nodeId) {
  const key = pathKey(subject, classNum);
  const done = getPathDone(subject, classNum);
  if (done.includes(nodeId)) return false;
  state = { ...state, pathProgress: { ...state.pathProgress, [key]: [...done, nodeId] } };
  saveState();
  return true;
}

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getDaily() {
  const today = todayKey();
  const daily = state.daily || { ...DEFAULT_STATE.daily };
  return daily.date === today ? daily : { ...daily, date: today, done: [] };
}

// Marks one daily-mission task done. Returns { allDone, rewarded } where
// rewarded is true only the first time all three tasks finish on a day.
export function completeDailyTask(taskId) {
  const today = todayKey();
  let daily = getDaily();
  if (!daily.done.includes(taskId)) daily = { ...daily, done: [...daily.done, taskId] };
  const allDone = ['telugu', 'english', 'maths'].every((t) => daily.done.includes(t));
  let rewarded = false;
  if (allDone && daily.rewardedDate !== today) {
    const yesterday = todayKey(new Date(Date.now() - 86400000));
    daily = {
      ...daily,
      streak: daily.lastCompletedDate === yesterday ? (daily.streak || 0) + 1 : 1,
      lastCompletedDate: today,
      stickers: (daily.stickers || 0) + 1,
      rewardedDate: today,
    };
    rewarded = true;
  }
  state = { ...state, daily };
  saveState();
  return { allDone, rewarded, daily };
}

// ---------------------------------------------------------------------------
// Revision Basket: gentle spaced practice for questions missed in quizzes.
// A missed question is saved here; answering it correctly in revision
// masters it and removes it from the basket.
// ---------------------------------------------------------------------------
export function getReviewQueue() {
  return Array.isArray(state.reviewQueue) ? state.reviewQueue : [];
}

export function recordMistake(subject, q) {
  if (!q || !q.qEn) return;
  const key = `${subject}:${q.qEn}`;
  const queue = getReviewQueue();
  const existing = queue.find((r) => r.key === key);
  const entry = {
    key, subject, minClass: q.minClass || 1,
    qEn: q.qEn, qTe: q.qTe || '', options: q.options, answer: q.answer,
    hint: q.hint || '', misses: (existing?.misses || 0) + 1, lastSeen: Date.now(),
  };
  state = {
    ...state,
    reviewQueue: existing
      ? queue.map((r) => (r.key === key ? entry : r))
      : [...queue, entry].slice(-60),
  };
  saveState();
}

export function masterReviewQuestion(key) {
  const queue = getReviewQueue();
  if (!queue.some((r) => r.key === key)) return false;
  state = {
    ...state,
    reviewQueue: queue.filter((r) => r.key !== key),
    masteredCount: (state.masteredCount || 0) + 1,
  };
  saveState();
  return true;
}

export function setChildName(name) {
  state = { ...state, childName: String(name || '').slice(0, 40) };
  saveState();
}
