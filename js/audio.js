// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Real Teacher Voice Engine
// Zero API keys needed: ranks the most natural, human-sounding voices the
// child's device offers (Natural/Neural/Enhanced first), speaks at a warm
// teacher's pace with breath pauses, and plays soft Web Audio chimes.
// Note: ultimate realism depends on the voices installed on the device —
// browser speechSynthesis is the engine, so we pick the best available voice
// and shape prosody (pace, pauses, pitch) to sound like a real teacher.
// ============================================================================

export const VOICE_PRESETS = {
  teacher: {
    id: 'teacher',
    label: 'Real Teacher',
    emoji: '🧑‍🏫',
    desc: 'Warm, natural human teacher voice (recommended)',
    enRate: 0.92,
    teRate: 0.88,
    enPitch: 1.0,
    tePitch: 1.0,
    halo: false,
  },
  nova: {
    id: 'nova',
    label: 'Nova AI',
    emoji: '✨',
    desc: 'Crisp, futuristic & smooth sky-guide tone',
    enRate: 0.97,
    teRate: 0.9,
    enPitch: 1.07,
    tePitch: 1.04,
    halo: true,
  },
  sky: {
    id: 'sky',
    label: 'Sky Smooth',
    emoji: '🌤️',
    desc: 'Clean, airy & balanced everyday tutor',
    enRate: 0.93,
    teRate: 0.87,
    enPitch: 1.0,
    tePitch: 1.0,
    halo: false,
  },
  warm: {
    id: 'warm',
    label: 'Story Warm',
    emoji: '📖',
    desc: 'Gentle, calm bedtime storyteller pace',
    enRate: 0.86,
    teRate: 0.82,
    enPitch: 0.95,
    tePitch: 0.96,
    halo: true,
  },
};

let audioCtx = null;
let muted = false;
let currentPreset = 'teacher';
let preferredVoices = { en: '', te: '' };
let cachedVoices = [];
let speechSessionId = 0;
let speakingTimer = null;
const speakingListeners = new Set();

function loadVoices() {
  if (!('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    // Voices often arrive late (especially Chrome/Android): refresh the
    // cache so ranking re-picks the best voice, and let an open Voice
    // Studio re-render with the real list.
    loadVoices();
    try { window.dispatchEvent(new CustomEvent('medhavyoma:voiceschanged')); } catch { /* ignore */ }
  });
}

function getCtx() {
  if (muted) return null;
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setMuted(val) {
  muted = Boolean(val);
  if (muted) stopSpeaking();
}

export function isMuted() {
  return muted;
}

export function setVoiceConfig({ preset, voiceEn, voiceTe } = {}) {
  if (preset && VOICE_PRESETS[preset]) currentPreset = preset;
  if (typeof voiceEn === 'string') preferredVoices.en = voiceEn;
  if (typeof voiceTe === 'string') preferredVoices.te = voiceTe;
}

export function onSpeakingChange(fn) {
  speakingListeners.add(fn);
  return () => speakingListeners.delete(fn);
}

function emitSpeaking(isSpeaking) {
  speakingListeners.forEach((fn) => fn(isSpeaking));
}

// ============================================================================
// Silky Futuristic Web Audio Synth (filtered glass-marimba harmonics)
// ============================================================================
function playGlassTone(freq, duration = 0.22, volume = 0.085, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(freq * 4.5, 4200), now);
  filter.Q.setValueAtTime(1.2, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  // Fundamental + delicate airy fifth-octave shimmer
  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);

  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);
  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.22, now);

  osc1.connect(filter);
  osc2.connect(subGain);
  subGain.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.03);
  osc2.stop(now + duration + 0.03);
}

export function playTap() {
  playGlassTone(587.33, 0.11, 0.06, 0);
}

export function playVoiceHalo() {
  playGlassTone(659.25, 0.18, 0.045, 0);
  playGlassTone(987.77, 0.26, 0.035, 0.06);
}

export function playHop() {
  playGlassTone(392.0, 0.12, 0.07, 0);
  playGlassTone(587.33, 0.16, 0.06, 0.055);
}

export function playSuccess() {
  playGlassTone(523.25, 0.24, 0.075, 0);
  playGlassTone(659.25, 0.24, 0.07, 0.075);
  playGlassTone(783.99, 0.34, 0.075, 0.15);
}

export function playGentleWrong() {
  playGlassTone(329.63, 0.18, 0.06, 0);
  playGlassTone(261.63, 0.26, 0.05, 0.1);
}

export function playFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    playGlassTone(f, 0.36, 0.075, i * 0.085);
  });
}

// ============================================================================
// Realistic Human Voice Ranking
// Strongly prefer Natural/Neural/Enhanced/Premium and known high-quality
// named voices; heavily penalize compact/legacy/robotic ones.
// ============================================================================
const PREFERRED_KEYWORDS = [
  { re: /natural/i, score: 150 },
  { re: /neural/i, score: 150 },
  { re: /premium|enhanced/i, score: 120 },
  { re: /siri/i, score: 110 },
  { re: /online/i, score: 90 },
  { re: /google/i, score: 85 },
  { re: /studio|multilingual|\bhd\b/i, score: 60 },
  { re: /microsoft/i, score: 35 },
  { re: /cloud/i, score: 25 },
];

// Known warm, human-sounding named voices per language.
const NAMED_VOICES = {
  en: [
    { re: /\bneerja\b|\bprabhat\b/i, score: 95 },        // Microsoft Natural en-IN
    { re: /\bveena\b|\brishi\b/i, score: 85 },           // Apple en-IN
    { re: /\baria\b|\bjenny\b|\bsonia\b|\bava\b/i, score: 75 }, // Microsoft/Apple natural
    { re: /\bsamantha\b|\bkaren\b|\bserena\b|\ballison\b|\bsusan\b/i, score: 65 },
    { re: /\bheera\b|\bravi\b|\bpriya\b/i, score: 30 }, // older en-IN, still locale-true
  ],
  te: [
    { re: /\bshruti\b|\bmohan\b/i, score: 95 },          // Microsoft te-IN natural family
    { re: /తెలుగు|telugu/i, score: 70 },                    // e.g. Google తెలుగు
    { re: /\bvani\b|\bpriya\b/i, score: 55 },
  ],
};

const LEGACY_PENALTIES = [
  { re: /espeak|festival|flite/i, score: -260 },
  { re: /compact|eloquence/i, score: -190 },
  { re: /robot|synthetic/i, score: -160 },
  { re: /legacy/i, score: -130 },
  { re: /\bdavid\b|\bmark\b|\bzira\b|\bfred\b|\bralph\b|\balbert\b|\bbahh\b|\bbells\b|\bboing\b|\bbubbles\b|\bcellos\b|\bderanged\b|\bhysterical\b|\bjunior\b|\bkathy\b|\borgan\b|\bprincess\b|\btrinoids\b|\bwhisper\b|\bzarvox\b/i, score: -80 },
  { re: /microsoft.*desktop|desktop.*microsoft/i, score: -60 },
];

export function scoreVoice(voice, targetLang = 'en-IN') {
  const vLang = (voice.lang || '').toLowerCase().replace('_', '-');
  const tLang = targetLang.toLowerCase();
  const tPrefix = tLang.slice(0, 2);
  let score = 0;

  if (vLang === tLang) score += 130;
  else if (vLang.startsWith(tPrefix + '-')) score += 75;
  else if (vLang === tPrefix) score += 65;
  else return -999;

  // Cloud/remote voices are usually the high-fidelity natural ones.
  if (voice.localService === false) score += 35;
  if (voice.default) score += 5;

  const meta = `${voice.name} ${voice.voiceURI}`;
  for (const k of PREFERRED_KEYWORDS) if (k.re.test(meta)) score += k.score;
  for (const k of (NAMED_VOICES[tPrefix] || [])) if (k.re.test(meta)) score += k.score;
  for (const p of LEGACY_PENALTIES) if (p.re.test(meta)) score += p.score;
  return score;
}

export function getRankedVoices(targetLang = 'en-IN') {
  const list = loadVoices();
  const prefix = targetLang.slice(0, 2).toLowerCase();
  return list
    .filter((v) => (v.lang || '').toLowerCase().startsWith(prefix))
    .map((voice) => ({ voice, score: scoreVoice(voice, targetLang) }))
    .filter((x) => x.score > -999)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.voice);
}

export function pickBestVoice(targetLang = 'en-IN') {
  const prefix = targetLang.slice(0, 2).toLowerCase();
  const preferredURI = prefix === 'te' ? preferredVoices.te : preferredVoices.en;
  const list = loadVoices();

  if (preferredURI) {
    const manual = list.find((v) => v.voiceURI === preferredURI || v.name === preferredURI);
    if (manual) return manual;
  }

  const ranked = getRankedVoices(targetLang);
  return ranked[0] || null;
}

export function getActiveVoiceName(targetLang = 'en-IN') {
  const v = pickBestVoice(targetLang);
  return v ? v.name : 'System Default';
}

// How human is the best voice this device offers for a language?
// level: 'excellent' | 'good' | 'basic' | 'none'
export function getVoiceQuality(targetLang = 'en-IN') {
  const voice = pickBestVoice(targetLang);
  if (!voice) return { voice: null, score: 0, level: 'none' };
  const score = scoreVoice(voice, targetLang);
  const level = score >= 260 ? 'excellent' : score >= 180 ? 'good' : 'basic';
  return { voice, score, level };
}

// ============================================================================
// Human Teacher Prosody
// Normalize symbols into spoken words, split into natural breath chunks with
// varied pauses, and shape pitch/rate like a real teacher: gentle rise for
// questions, bright lift for exclamations, slower for letters/words taught.
// ============================================================================
const FRACTION_WORDS = { 2: 'half', 3: 'third', 4: 'quarter', 5: 'fifth', 6: 'sixth', 8: 'eighth', 10: 'tenth' };
const FRACTION_CHARS = { '½': 'one half', '⅓': 'one third', '¼': 'one quarter', '¾': 'three quarters', '⅔': 'two thirds', '⅕': 'one fifth', '⅛': 'one eighth' };

export function normalizeForSpeech(text, lang = 'en-IN') {
  const isTe = lang.toLowerCase().startsWith('te');
  let t = String(text || '');

  // Strip emoji / pictographs / decorative symbols a teacher would not read.
  t = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, ' ');
  t = t.replace(/[★☆⭐✨•·|_~^#@\\]/g, ' ');

  // Fractions before slash handling.
  for (const [ch, words] of Object.entries(FRACTION_CHARS)) t = t.split(ch).join(` ${words} `);
  t = t.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (m, n, d) => {
    const denom = FRACTION_WORDS[Number(d)];
    if (denom && Number(n) <= 12) return ` ${n} ${denom}${Number(n) > 1 ? 's' : ''} `;
    return ` ${n} by ${d} `;
  });

  // Maths and money symbols -> spoken words (Telugu words in Telugu mode).
  const W = isTe
    ? { plus: ' ప్లస్ ', minus: ' మైనస్ ', times: ' గుణించగా ', divide: ' భాగించగా ', equals: ' సమానం ', rupees: ' రూపాయలు ', percent: ' శాతం ', then: ', తరువాత ', and: ' మరియు ' }
    : { plus: ' plus ', minus: ' minus ', times: ' times ', divide: ' divided by ', equals: ' equals ', rupees: ' rupees ', percent: ' percent ', then: ', then ', and: ' and ' };
  t = t.replace(/₹\s*([\d,]+(?:\.\d+)?)/g, `$1${W.rupees}`);
  t = t.replace(/([\d])\s*%/g, `$1${W.percent}`);
  t = t.replace(/\s*[×xX]\s*(?=\d)/g, W.times).replace(/(\d)\s*[×]\s*/g, `$1${W.times}`);
  t = t.replace(/\s*÷\s*/g, W.divide);
  t = t.replace(/(\d)\s*\+\s*/g, `$1${W.plus}`).replace(/\s\+\s/g, W.plus);
  t = t.replace(/(\d)\s*[−–-]\s*(?=\d)/g, `$1${W.minus}`);
  t = t.replace(/\s*=\s*/g, W.equals);
  t = t.replace(/\s*(?:→|->|➜|⇒)\s*/g, W.then);
  t = t.replace(/\s*↔\s*/g, W.and);
  t = t.replace(/\s*[<>]\s*/g, isTe ? ' కంటే ' : ' compared to ');
  t = t.replace(/\s*\/\s*/g, isTe ? ' లేదా ' : ' or ');

  // Abbreviations a teacher would expand.
  t = t.replace(/\be\.g\./gi, 'for example,').replace(/\bi\.e\./gi, 'that is,')
       .replace(/\betc\./gi, 'and so on.').replace(/\bMr\./g, 'Mister')
       .replace(/\bMrs\./g, 'Missus').replace(/\bDr\./g, 'Doctor')
       .replace(/\bSt\./g, 'Saint').replace(/\bapprox\./gi, 'about');

  // Tidy punctuation and spacing; keep sentence punctuation for intonation.
  t = t.replace(/\s*([,;:!?।.])\s*/g, '$1 ')
       .replace(/([.!?।])\1+/g, '$1')
       .replace(/\s+/g, ' ')
       .trim();
  return t;
}

// Split into breath-sized chunks. Each chunk: { text, pauseAfter (ms), kind }
export function chunkForSpeech(text, lang = 'en-IN') {
  const cleaned = normalizeForSpeech(text, lang);
  if (!cleaned) return [];
  const sentences = cleaned.match(/[^.!?।…]+(?:\.\.\.|[.!?।…])*/g) || [cleaned];
  const chunks = [];

  const pushChunk = (raw, pauseAfter) => {
    const piece = raw.trim();
    if (!piece) return;
    const kind = piece.endsWith('?') ? 'question'
      : piece.endsWith('!') ? 'exclaim'
      : 'statement';
    chunks.push({ text: piece, pauseAfter, kind });
  };

  for (const sentence of sentences) {
    const s = sentence.trim();
    if (!s) continue;
    const endPause = s.endsWith('?') || s.endsWith('!') ? 380 : 320;
    if (s.length <= 95) { pushChunk(s, endPause); continue; }
    // Long sentence: breathe at commas/semicolons/colons, cap ~95 chars so
    // Chrome never hits its long-utterance cutoff.
    const clauses = s.split(/(?<=[,;:])\s+/);
    let buf = '';
    for (const clause of clauses) {
      if (buf && (buf.length + clause.length + 1) > 95) {
        pushChunk(buf, /[,;]$/.test(buf.trim()) ? 150 : 220);
        buf = clause;
      } else {
        buf = buf ? `${buf} ${clause}` : clause;
      }
      while (buf.length > 110) { // very long clause: split at a word boundary
        const cut = buf.lastIndexOf(' ', 100);
        if (cut <= 0) break;
        pushChunk(buf.slice(0, cut), 150);
        buf = buf.slice(cut + 1);
      }
    }
    if (buf.trim()) pushChunk(buf, endPause);
  }
  if (chunks.length) chunks[chunks.length - 1].pauseAfter = 0;
  return chunks;
}

export function stopSpeaking() {
  speechSessionId++;
  if (speakingTimer) {
    clearTimeout(speakingTimer);
    speakingTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
  emitSpeaking(false);
}

export function speak(text, lang = 'en-IN') {
  if (muted || !text) return;
  if (!('speechSynthesis' in window)) return;

  stopSpeaking();
  const session = speechSessionId;
  const preset = VOICE_PRESETS[currentPreset] || VOICE_PRESETS.teacher;
  const isTe = lang.toLowerCase().startsWith('te');
  const voice = pickBestVoice(lang);
  const chunks = chunkForSpeech(text, lang);
  if (!chunks.length) return;

  // No futuristic halo for the Real Teacher preset (halo:false); other
  // presets keep their soft chime only for longer narration.
  if (preset.halo && chunks.length > 1) {
    playVoiceHalo();
  }

  const baseRate = isTe ? preset.teRate : preset.enRate;
  const basePitch = isTe ? preset.tePitch : preset.enPitch;
  let idx = 0;
  emitSpeaking(true);

  const speakNext = () => {
    if (session !== speechSessionId || muted || idx >= chunks.length) {
      if (session === speechSessionId) emitSpeaking(false);
      return;
    }

    const chunk = chunks[idx++];
    const utter = new SpeechSynthesisUtterance(chunk.text);
    utter.lang = voice ? voice.lang : lang;

    // Teacher prosody: intonation by sentence kind, slower for the single
    // letter/word/equation being taught, gentle settling across a passage.
    let rate = baseRate;
    let pitch = basePitch;
    const wordCount = chunk.text.split(/\s+/).filter(Boolean).length;
    if (chunk.kind === 'question') { pitch += 0.05; rate *= 0.98; }
    if (chunk.kind === 'exclaim') { pitch += 0.03; rate *= 1.02; }
    if (wordCount <= 2 && chunk.text.length <= 14) rate *= 0.78; // letter/word drill
    if (/\d/.test(chunk.text) && /(plus|minus|times|equals|ప్లస్|మైనస్|సమానం)/.test(chunk.text)) rate *= 0.9;
    if (idx > 2 && chunk.kind === 'statement') pitch -= 0.01;

    utter.rate = Math.min(1.15, Math.max(0.6, rate));
    utter.pitch = Math.min(1.3, Math.max(0.8, pitch));
    utter.volume = 0.96;
    if (voice) utter.voice = voice;

    utter.onend = () => {
      if (session !== speechSessionId) return;
      if (idx < chunks.length) {
        speakingTimer = setTimeout(speakNext, chunk.pauseAfter);
      } else {
        emitSpeaking(false);
      }
    };
    utter.onerror = (e) => {
      if (session !== speechSessionId) return;
      // 'interrupted'/'canceled' happen on stopSpeaking; anything else,
      // try to continue with the next breath chunk rather than dying.
      if (e && (e.error === 'interrupted' || e.error === 'canceled')) { emitSpeaking(false); return; }
      if (idx < chunks.length) speakingTimer = setTimeout(speakNext, 120);
      else emitSpeaking(false);
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch {
      emitSpeaking(false);
    }
  };

  speakNext();
}
