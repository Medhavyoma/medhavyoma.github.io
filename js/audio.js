// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Sound Chimes & Bilingual Speech Helper
// ============================================================================

let audioCtx = null;
let muted = false;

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
}

export function isMuted() {
  return muted;
}

function playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTap() {
  playTone(520, 0.08, 'triangle', 0.08);
}

export function playHop() {
  playTone(380, 0.07, 'sine', 0.1);
  playTone(620, 0.09, 'sine', 0.09, 0.055);
}

export function playSuccess() {
  playTone(523.25, 0.14, 'triangle', 0.12, 0);
  playTone(659.25, 0.14, 'triangle', 0.12, 0.09);
  playTone(783.99, 0.22, 'triangle', 0.14, 0.18);
}

export function playGentleWrong() {
  playTone(290, 0.14, 'sine', 0.09, 0);
  playTone(240, 0.18, 'sine', 0.08, 0.11);
}

export function playFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    playTone(f, 0.22, 'triangle', 0.12, i * 0.09);
  });
}

export function speak(text, lang = 'en-IN') {
  if (muted || !text) return;
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(String(text));
    utter.lang = lang;
    utter.rate = lang.startsWith('te') ? 0.85 : 0.92;
    utter.pitch = 1.05;
    // Try matching best voice if installed
    const voices = window.speechSynthesis.getVoices();
    const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (exact) utter.voice = exact;
    else if (prefix) utter.voice = prefix;
    window.speechSynthesis.speak(utter);
  } catch {
    // Graceful fallback when speech synthesis is unavailable
  }
}
