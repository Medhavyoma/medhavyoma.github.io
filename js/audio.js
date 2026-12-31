// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Futuristic Smooth Audio Engine & Neural Voice Picker
// Zero API keys needed: ranks installed Neural/Natural/Online browser voices,
// applies curated tone presets, adds breath pauses, and plays glassy Web Audio
// harmonic chimes.
// ============================================================================

export const VOICE_PRESETS = {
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
let currentPreset = 'nova';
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
    loadVoices();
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
// Smart Neural / Futuristic Voice Ranking
// ============================================================================
const PREFERRED_KEYWORDS = [
  { re: /natural/i, score: 80 },
  { re: /neural/i, score: 80 },
  { re: /online/i, score: 50 },
  { re: /studio|multilingual|hd/i, score: 45 },
  { re: /premium|enhanced/i, score: 40 },
  { re: /google/i, score: 38 },
  { re: /siri|ava|aria|jenny|sonia|neerja|mohan|shruti|prabhat|veena|rishi|samantha|karen|serena/i, score: 32 },
  { re: /cloud/i, score: 25 },
];

const LEGACY_PENALTIES = [
  { re: /espeak|festival|flite/i, score: -120 },
  { re: /compact|eloquence|legacy/i, score: -60 },
  { re: /\bdavid\b|\bmark\b|\bzira\b|\bfred\b|\bralph\b/i, score: -25 },
];

export function scoreVoice(voice, targetLang = 'en-IN') {
  const vLang = (voice.lang || '').toLowerCase();
  const tLang = targetLang.toLowerCase();
  const tPrefix = tLang.slice(0, 2);
  let score = 0;

  if (vLang === tLang) score += 90;
  else if (vLang.startsWith(tPrefix)) score += 60;
  else if (tPrefix === 'en' && (vLang.startsWith('en-gb') || vLang.startsWith('en-us') || vLang.startsWith('en-au'))) score += 45;
  else return -999;

  // Prefer cloud/remote high-fidelity voices when available
  if (voice.localService === false) score += 22;

  const meta = `${voice.name} ${voice.voiceURI}`;
  for (const k of PREFERRED_KEYWORDS) if (k.re.test(meta)) score += k.score;
  for (const p of LEGACY_PENALTIES) if (p.re.test(meta)) score += p.score;
  return score;
}

export function getRankedVoices(targetLang = 'en-IN') {
  const list = loadVoices();
  const prefix = targetLang.slice(0, 2).toLowerCase();
  return list
    .filter((v) => (v.lang || '').toLowerCase().startsWith(prefix))
    .map((voice) => ({ voice, score: scoreVoice(voice, targetLang) }))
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

// Break longer narration into smooth, breath-paced chunks
function splitSentences(text) {
  const cleaned = String(text).replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 120) return [cleaned];
  const parts = cleaned.match(/[^.!?।]+[.!?।]*/g) || [cleaned];
  return parts.map((p) => p.trim()).filter(Boolean);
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
  const preset = VOICE_PRESETS[currentPreset] || VOICE_PRESETS.nova;
  const isTe = lang.toLowerCase().startsWith('te');
  const voice = pickBestVoice(lang);
  const chunks = splitSentences(text);

  if (preset.halo && chunks.length > 1) {
    playVoiceHalo();
  }

  let idx = 0;
  emitSpeaking(true);

  const speakNext = () => {
    if (session !== speechSessionId || muted || idx >= chunks.length) {
      if (session === speechSessionId) emitSpeaking(false);
      return;
    }

    const utter = new SpeechSynthesisUtterance(chunks[idx++]);
    utter.lang = voice ? voice.lang : lang;
    utter.rate = isTe ? preset.teRate : preset.enRate;
    utter.pitch = isTe ? preset.tePitch : preset.enPitch;
    utter.volume = 0.96;
    if (voice) utter.voice = voice;

    utter.onend = () => {
      if (session !== speechSessionId) return;
      if (idx < chunks.length) {
        speakingTimer = setTimeout(speakNext, 180);
      } else {
        emitSpeaking(false);
      }
    };
    utter.onerror = () => {
      if (session === speechSessionId) emitSpeaking(false);
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch {
      emitSpeaking(false);
    }
  };

  speakNext();
}
