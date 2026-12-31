// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Telugu Interactive Labs
// Includes: Flip Flashcards, Slate Tracing Canvas, Gunintalu Spinner, Ottulu
// ============================================================================

import {
  TELUGU_VOWELS,
  TELUGU_CONSONANTS,
  GUNINTALU_BASES,
  GUNINTALU_MATRAS,
  OTTULU_EXAMPLES,
} from '../data/telugu.js';
import { playTap, playSuccess, speak } from '../audio.js';
import { recordAction } from '../state.js';

export function renderTeluguFlashcards(container, setType = 'vowels') {
  const items = setType === 'vowels' ? TELUGU_VOWELS : TELUGU_CONSONANTS;
  container.innerHTML = `
    <div class="lab-panel anim-fade-up">
      <div class="lab-header">
        <div>
          <h2>
            <span class="lang-te">${setType === 'vowels' ? 'అచ్చులు (Vowels) కార్డులు' : 'హల్లులు (Consonants) కార్డులు'}</span>
            <span class="lang-en">${setType === 'vowels' ? 'Telugu Vowel Flashcards' : 'Telugu Consonant Flashcards'}</span>
          </h2>
          <p>
            <span class="lang-en">Tap any card to flip it and see a picture word. Press 🔊 to hear the sound!</span>
            <span class="lang-te">కార్డును తాకి తిప్పండి — బొమ్మ మరియు పదం చూడండి!</span>
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm ${setType === 'vowels' ? 'btn-telugu' : 'btn-soft'}" data-fc-set="vowels">అచ్చులు (15)</button>
          <button class="btn btn-sm ${setType === 'consonants' ? 'btn-telugu' : 'btn-soft'}" data-fc-set="consonants">హల్లులు (27)</button>
        </div>
      </div>
      <div class="flashcard-grid">
        ${items.map((item) => `
          <div class="flip-card" role="button" tabindex="0" aria-label="${item.char} ${item.word} ${item.meaning}">
            <div class="flip-card-inner">
              <div class="flip-face flip-front telugu">
                <button class="flip-speak-btn" data-speak="${item.char}, ${item.word}" title="Hear pronunciation" aria-label="Speak ${item.word}">🔊</button>
                <span class="flip-glyph te">${item.char}</span>
                <span class="flip-sub">${item.roman}</span>
              </div>
              <div class="flip-face flip-back">
                <span class="flip-emoji">${item.emoji}</span>
                <span class="flip-word-te">${item.word}</span>
                <span class="flip-word-en">${item.meaning}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-fc-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      renderTeluguFlashcards(container, btn.dataset.fcSet);
    });
  });

  container.querySelectorAll('.flip-speak-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      speak(btn.dataset.speak, 'te-IN');
      playTap();
    });
  });

  container.querySelectorAll('.flip-card').forEach((card) => {
    const toggle = () => {
      card.classList.toggle('flipped');
      playTap();
      recordAction('telugu-lab');
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}

export function renderTeluguTracingLab(container) {
  const traceLetters = ['అ', 'ఆ', 'ఇ', 'ఈ', 'ఉ', 'ఊ', 'ఎ', 'ఏ', 'క', 'గ', 'చ', 'త', 'న', 'ప', 'మ', 'ర', 'ల', 'స'];
  const chalkColors = ['#FFFBEB', '#FDE047', '#F9A8D4', '#7DD3FC', '#86EFAC'];
  let activeLetter = 'అ';
  let activeColor = chalkColors[0];

  container.innerHTML = `
    <div class="lab-panel anim-fade-up">
      <div class="lab-header">
        <div>
          <h2>
            <span class="lang-te">పలకపై అక్షరాల దిద్దుబాటు (Digital Slate)</span>
            <span class="lang-en">Telugu Letter Tracing Slate</span>
          </h2>
          <p>
            <span class="lang-en">Choose a letter and trace smoothly over the faint guide with your finger or mouse!</span>
            <span class="lang-te">ఒక అక్షరాన్ని ఎంచుకుని, పలకపై వేలితో లేదా మౌస్‌తో దిద్దండి!</span>
          </p>
        </div>
        <button class="btn btn-telugu btn-sm" id="trace-speak-btn">🔊 Speak "${activeLetter}"</button>
      </div>
      <div class="tracing-layout">
        <div>
          <div class="canvas-slate">
            <canvas id="telugu-slate" width="320" height="320"></canvas>
          </div>
          <div class="chalk-palette">
            ${chalkColors.map((c, idx) => `
              <button class="chalk-dot ${idx === 0 ? 'active' : ''}" data-color="${c}" style="background:${c};" aria-label="Chalk color ${idx + 1}"></button>
            `).join('')}
            <button class="btn btn-soft btn-sm" id="trace-clear-btn" style="margin-left:auto;">🧽 Clear</button>
            <button class="btn btn-maths btn-sm" id="trace-done-btn">✓ Done!</button>
          </div>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">
            <span class="lang-en">Pick a letter to practice</span>
            <span class="lang-te">అక్షరం ఎంచుకోండి</span>
          </h4>
          <div class="letter-picker">
            ${traceLetters.map((ch) => `
              <button class="letter-pill ${ch === activeLetter ? 'active' : ''}" data-trace-char="${ch}">${ch}</button>
            `).join('')}
          </div>
          <div class="lesson-example" style="margin-top:18px;border:1.5px solid var(--telugu-border);background:var(--telugu-tint);">
            <strong>💡 Tip for kids / సూచన:</strong>
            Telugu letters are wonderfully round like little bangles and lotus petals! Take slow smooth loops — and press <strong>✓ Done!</strong> to earn a star.
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#telugu-slate');
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let lastX = 0;
  let lastY = 0;

  function drawGuide() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Faint chalkboard guideline lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(20, 160); ctx.lineTo(300, 160);
    ctx.moveTo(160, 20); ctx.lineTo(160, 300);
    ctx.stroke();
    ctx.setLineDash([]);
    // Faint Telugu letter guide
    ctx.fillStyle = 'rgba(255, 251, 235, 0.22)';
    ctx.font = '700 205px "Noto Sans Telugu", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(activeLetter, 160, 174);
    ctx.restore();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const pt = e.touches ? e.touches[0] : e;
    return {
      x: (pt.clientX - rect.left) * scaleX,
      y: (pt.clientY - rect.top) * scaleY,
    };
  }

  function startDraw(e) {
    e.preventDefault();
    drawing = true;
    const p = getPos(e);
    lastX = p.x;
    lastY = p.y;
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    ctx.save();
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = activeColor;
    ctx.shadowBlur = 4;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.restore();
    lastX = p.x;
    lastY = p.y;
  }

  function endDraw() { drawing = false; }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  container.querySelectorAll('[data-trace-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLetter = btn.dataset.traceChar;
      container.querySelectorAll('[data-trace-char]').forEach((b) => b.classList.toggle('active', b === btn));
      container.querySelector('#trace-speak-btn').textContent = `🔊 Speak "${activeLetter}"`;
      drawGuide();
      playTap();
      speak(activeLetter, 'te-IN');
    });
  });

  container.querySelectorAll('[data-color]').forEach((dot) => {
    dot.addEventListener('click', () => {
      activeColor = dot.dataset.color;
      container.querySelectorAll('[data-color]').forEach((d) => d.classList.toggle('active', d === dot));
      playTap();
    });
  });

  container.querySelector('#trace-clear-btn').addEventListener('click', () => {
    drawGuide();
    playTap();
  });

  container.querySelector('#trace-speak-btn').addEventListener('click', () => {
    speak(activeLetter, 'te-IN');
  });

  container.querySelector('#trace-done-btn').addEventListener('click', () => {
    playSuccess();
    recordAction('telugu-lab');
    const doneBtn = container.querySelector('#trace-done-btn');
    doneBtn.textContent = '⭐ Great writing!';
    setTimeout(() => { doneBtn.textContent = '✓ Done!'; }, 1800);
  });

  drawGuide();
}

export function renderGunintaluSpinner(container) {
  let baseIdx = 0;
  let matraIdx = 1;

  function render() {
    const base = GUNINTALU_BASES[baseIdx];
    const matra = GUNINTALU_MATRAS[matraIdx];
    const combined = `${base.char}${matra.sign}`;
    const sample = matra.example[base.char] || `${combined} — practice saying "${base.roman}${matra.sound}"!`;

    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-te">గుణింతాల మాయా చక్రం</span>
              <span class="lang-en">Gunintalu Magic Spinner</span>
            </h2>
            <p>
              <span class="lang-en">Pick any consonant and vowel sign (matra) to watch them merge into one syllable!</span>
              <span class="lang-te">ఒక హల్లు + ఒక గుణింతపు గుర్తు కలిస్తే వచ్చే కొత్త అక్షరాన్ని చూడండి!</span>
            </p>
          </div>
          <button class="btn btn-telugu btn-sm" id="gun-speak-btn">🔊 Listen: ${combined}</button>
        </div>

        <div class="spinner-stage">
          <div class="spinner-box">
            <div style="font-size:0.78rem;color:var(--ink-muted);font-weight:700;">హల్లు (Consonant)</div>
            <div class="glyph">${base.char}</div>
            <div style="font-weight:700;color:var(--ink-secondary);">${base.roman}a</div>
          </div>
          <div class="spinner-op">+</div>
          <div class="spinner-box">
            <div style="font-size:0.78rem;color:var(--ink-muted);font-weight:700;">${matra.name}</div>
            <div class="glyph">${matra.sign || '✓'}</div>
            <div style="font-weight:700;color:var(--ink-secondary);">${matra.vowel} (${matra.sound})</div>
          </div>
          <div class="spinner-op">=</div>
          <div class="spinner-box spinner-result anim-merge">
            <div style="font-size:0.78rem;opacity:0.9;font-weight:700;">కొత్త అక్షరం!</div>
            <div class="glyph">${combined}</div>
            <div style="font-weight:700;">${base.roman}${matra.sound} • ${sample}</div>
          </div>
        </div>

        <h4 style="margin-bottom:6px;">1. Pick a Consonant (హల్లు):</h4>
        <div class="matra-row">
          ${GUNINTALU_BASES.map((b, i) => `
            <button class="letter-pill ${i === baseIdx ? 'active' : ''}" data-base="${i}">${b.char}</button>
          `).join('')}
        </div>

        <h4 style="margin:16px 0 6px;">2. Pick a Vowel Sign (గుణింతపు గుర్తు):</h4>
        <div class="matra-row">
          ${GUNINTALU_MATRAS.map((m, i) => `
            <button class="btn btn-sm ${i === matraIdx ? 'btn-telugu' : 'btn-soft'}" data-matra="${i}">
              <span class="te" style="font-size:1.05rem;">${m.sign ? `${base.char}${m.sign}` : base.char}</span>
              <span>${m.name}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-te">ఒత్తు పదాలు (Ottulu Word Builder)</span>
              <span class="lang-en">Double Consonant Words</span>
            </h2>
            <p>Tap any card to hear the crisp double sound!</p>
          </div>
        </div>
        <div class="flashcard-grid">
          ${OTTULU_EXAMPLES.map((o) => `
            <button class="pair-card" style="flex-direction:column;text-align:center;padding:16px;border-color:var(--telugu-border);background:var(--telugu-tint);" data-ottu-word="${o.word}">
              <span style="font-size:2rem;">${o.emoji}</span>
              <span class="te" style="font-size:1.45rem;color:var(--telugu-dark);">${o.word}</span>
              <span style="font-size:0.8rem;color:var(--ink-secondary);">${o.base} → <strong>${o.ottu}</strong> • ${o.meaning}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-base]').forEach((btn) => {
      btn.addEventListener('click', () => {
        baseIdx = Number(btn.dataset.base);
        playTap();
        recordAction('telugu-lab');
        render();
        speak(`${GUNINTALU_BASES[baseIdx].char}${GUNINTALU_MATRAS[matraIdx].sign}`, 'te-IN');
      });
    });

    container.querySelectorAll('[data-matra]').forEach((btn) => {
      btn.addEventListener('click', () => {
        matraIdx = Number(btn.dataset.matra);
        playTap();
        recordAction('telugu-lab');
        render();
        speak(`${GUNINTALU_BASES[baseIdx].char}${GUNINTALU_MATRAS[matraIdx].sign}`, 'te-IN');
      });
    });

    container.querySelector('#gun-speak-btn').addEventListener('click', () => {
      speak(combined, 'te-IN');
    });

    container.querySelectorAll('[data-ottu-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTap();
        speak(btn.dataset.ottuWord, 'te-IN');
      });
    });
  }

  render();
}
