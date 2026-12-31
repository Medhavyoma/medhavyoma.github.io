// ============================================================================
// Medhavyoma (మేధావ్యోమ) — English Interactive Labs
// Includes: A-Z Flip Cards, Phonics Blender, Cat & Box Prepositions,
//           Tenses Time Machine & Active/Passive Voice Swapper
// ============================================================================

import {
  ENGLISH_ALPHABET,
  PHONICS_WORDS,
  PREPOSITIONS_SCENE,
  TENSES_TIMELINE,
  VOICE_EXAMPLES,
} from '../data/english.js';
import { playTap, playHop, playSuccess, speak } from '../audio.js';
import { recordAction } from '../state.js';

export function renderEnglishAlphabetLab(container) {
  container.innerHTML = `
    <div class="lab-panel anim-fade-up">
      <div class="lab-header">
        <div>
          <h2>
            <span class="lang-en">A–Z Picture & Sound Cards</span>
            <span class="lang-te">A–Z బొమ్మలు & శబ్దాలు</span>
          </h2>
          <p>Tap any card to flip and see the matching picture word + Telugu meaning!</p>
        </div>
      </div>
      <div class="flashcard-grid">
        ${ENGLISH_ALPHABET.map((item) => `
          <div class="flip-card" role="button" tabindex="0" aria-label="${item.letter} for ${item.word}">
            <div class="flip-card-inner">
              <div class="flip-face flip-front english">
                <button class="flip-speak-btn" data-speak="${item.letter} for ${item.word}" aria-label="Speak ${item.word}">🔊</button>
                <span class="flip-glyph" style="color:var(--english-dark);">${item.letter}${item.letter.toLowerCase()}</span>
                <span class="flip-sub">/${item.sound}/</span>
              </div>
              <div class="flip-face flip-back">
                <span class="flip-emoji">${item.emoji}</span>
                <strong style="font-size:1.1rem;">${item.word}</strong>
                <span class="flip-word-te" style="font-size:0.96rem;">${item.wordTe}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('.flip-speak-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      speak(btn.dataset.speak, 'en-IN');
      playTap();
    });
  });

  container.querySelectorAll('.flip-card').forEach((card) => {
    const toggle = () => {
      card.classList.toggle('flipped');
      playTap();
      recordAction('english-lab');
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}

export function renderPhonicsBlender(container) {
  let idx = 0;

  function render(animate = false) {
    const item = PHONICS_WORDS[idx];
    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Phonics Sound Blender</span>
              <span class="lang-te">ఫోనిక్స్ శబ్దాల కలయిక</span>
            </h2>
            <p>Tap “Blend Sounds!” to watch each letter bounce and snap into a whole word!</p>
          </div>
          <span class="topic-chip" style="background:var(--english-soft);color:var(--english-dark);">Family: ${item.family}</span>
        </div>

        <div class="blender-stage">
          <div class="phonics-tiles">
            ${item.letters.map((ch, i) => `
              <div class="letter-tile ${animate ? 'bouncing' : ''}" style="animation-delay:${i * 180}ms;">${ch}</div>
              ${i < item.letters.length - 1 ? '<span style="font-size:1.7rem;font-weight:700;color:var(--english-dark);">+</span>' : ''}
            `).join('')}
          </div>

          <div style="margin:12px 0 18px;">
            <button class="btn btn-english" id="blend-now-btn">✨ Blend Sounds & Hear It!</button>
          </div>

          <div class="blended-word-card ${animate ? 'anim-merge' : ''}">
            <span class="big-emoji">${item.emoji}</span>
            <div style="text-align:left;">
              <div class="big-word">${item.word}</div>
              <div class="te" style="color:var(--ink-secondary);font-weight:600;">${item.te}</div>
            </div>
          </div>
        </div>

        <h4 style="margin:18px 0 8px;">Try another word:</h4>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${PHONICS_WORDS.map((w, i) => `
            <button class="btn btn-sm ${i === idx ? 'btn-english' : 'btn-soft'}" data-pw="${i}">${w.emoji} ${w.word}</button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        idx = Number(btn.dataset.pw);
        playTap();
        render(true);
      });
    });

    container.querySelector('#blend-now-btn').addEventListener('click', () => {
      playSuccess();
      recordAction('english-lab');
      render(true);
      speak(`${item.letters.join(' ')}. ${item.word}!`, 'en-IN');
    });
  }

  render(false);
}

export function renderPrepositionsLab(container) {
  let activeId = 'on';

  function render() {
    const pos = PREPOSITIONS_SCENE.find((p) => p.id === activeId) || PREPOSITIONS_SCENE[0];
    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Where is the Cat? (Prepositions Lab)</span>
              <span class="lang-te">పిల్లి ఎక్కడ ఉంది? (ప్రిపోజిషన్స్ ఆట)</span>
            </h2>
            <p>Click a preposition word below and watch the ginger cat jump into place!</p>
          </div>
          <button class="btn btn-english btn-sm" id="prep-speak-btn">🔊 Hear Sentence</button>
        </div>

        <div class="prep-stage">
          <div class="prep-scene-box">
            <!-- Ground shadow -->
            <div style="position:absolute;left:95px;top:185px;width:130px;height:16px;border-radius:50%;background:rgba(15,23,42,0.12);"></div>
            <!-- Cat -->
            <div class="prep-cat" style="left:${pos.x}px;top:${pos.y}px;z-index:${pos.z};" aria-label="Animated ginger cat">🐈</div>
            <!-- Cardboard Box SVG -->
            <svg class="prep-box-svg" viewBox="0 0 110 92" style="z-index:2;opacity:${pos.id === 'in' ? 0.88 : 1};" aria-hidden="true">
              <polygon points="10,24 55,8 100,24 55,40" fill="#FDE68A" stroke="#92400E" stroke-width="2.5"/>
              <polygon points="10,24 55,40 55,86 10,70" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
              <polygon points="100,24 55,40 55,86 100,70" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
              <line x1="10" y1="24" x2="55" y2="40" stroke="#FEF3C7" stroke-width="2"/>
            </svg>
          </div>
        </div>

        <div style="text-align:center;margin-bottom:14px;">
          <div style="font-family:var(--font-display);font-size:1.45rem;color:var(--ink-primary);">
            ${pos.sentence.replace(pos.label, `<span style="color:var(--english-dark);text-decoration:underline;">${pos.label}</span>`)}
          </div>
          <div class="te" style="color:var(--ink-secondary);font-weight:600;font-size:1.05rem;">${pos.teSentence}</div>
        </div>

        <div class="prep-controls">
          ${PREPOSITIONS_SCENE.map((p) => `
            <button class="btn ${p.id === activeId ? 'btn-english' : 'btn-soft'}" data-prep="${p.id}">
              ${p.label} <span class="te" style="font-weight:600;opacity:0.88;">(${p.te})</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-prep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.prep;
        playHop();
        recordAction('english-lab');
        const nextPos = PREPOSITIONS_SCENE.find((p) => p.id === activeId);
        render();
        speak(nextPos.sentence, 'en-IN');
      });
    });

    container.querySelector('#prep-speak-btn').addEventListener('click', () => {
      speak(pos.sentence, 'en-IN');
    });
  }

  render();
}

export function renderGrammarTimeLab(container) {
  let tenseIdx = 1;
  let voiceIdx = 0;
  let passiveMode = false;

  function render() {
    const tense = TENSES_TIMELINE[tenseIdx];
    const voice = VOICE_EXAMPLES[voiceIdx];
    const shown = passiveMode ? voice.passive : voice.active;

    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Tenses Time Machine</span>
              <span class="lang-te">కాలాల టైమ్ మెషిన్</span>
            </h2>
            <p>Travel between Yesterday, Now, and Tomorrow to watch the verb change!</p>
          </div>
        </div>

        <div class="blender-stage" style="text-align:left;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${TENSES_TIMELINE.map((t, i) => `
              <button class="btn btn-sm ${i === tenseIdx ? 'btn-english' : 'btn-soft'}" data-tense="${i}">
                ${t.emoji} ${t.label}
              </button>
            `).join('')}
          </div>
          <div style="background:var(--bg-surface);border:2px solid var(--english-border);border-radius:var(--radius-lg);padding:20px;">
            <div style="font-size:0.86rem;font-weight:700;color:var(--english-dark);margin-bottom:6px;">${tense.marker}</div>
            <div style="font-family:var(--font-display);font-size:1.55rem;">
              ${tense.sentence.replace(tense.verb, `<mark style="background:var(--accent-gold-soft);padding:2px 8px;border-radius:8px;color:#92400E;">${tense.verb}</mark>`)}
            </div>
            <div class="te" style="margin-top:6px;color:var(--ink-secondary);font-weight:600;">${tense.te}</div>
          </div>
        </div>
      </div>

      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Active ↔ Passive Voice Swapper</span>
              <span class="lang-te">కర్తరి ↔ కర్మణి వాక్య మార్పు</span>
            </h2>
            <p>Press Swap to watch Subject and Object trade places!</p>
          </div>
          <button class="btn btn-english btn-sm" id="voice-swap-btn">🔄 Swap to ${passiveMode ? 'Active' : 'Passive'}</button>
        </div>

        <div class="spinner-stage" style="background:var(--english-tint);border-color:var(--english-border);grid-template-columns:1fr 1fr 1fr;">
          <div class="spinner-box anim-merge" style="border-color:var(--english-border);">
            <div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);">${passiveMode ? 'OBJECT (Now Front!)' : 'SUBJECT (Doer)'}</div>
            <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--english-dark);margin-top:6px;">${shown.s}</div>
          </div>
          <div class="spinner-box" style="background:var(--accent-gold-soft);border-color:#F3D17A;">
            <div style="font-size:0.75rem;font-weight:700;color:#92400E;">VERB (Action)</div>
            <div style="font-family:var(--font-display);font-size:1.35rem;color:#92400E;margin-top:6px;">${shown.v}</div>
          </div>
          <div class="spinner-box anim-merge" style="border-color:var(--maths-border);">
            <div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);">${passiveMode ? 'BY + DOER' : 'OBJECT'}</div>
            <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--maths-dark);margin-top:6px;">${shown.o}</div>
          </div>
        </div>
        <div class="te" style="text-align:center;color:var(--ink-secondary);font-weight:600;margin-bottom:12px;">${voice.te}</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${VOICE_EXAMPLES.map((_, i) => `
            <button class="btn btn-sm ${i === voiceIdx ? 'btn-primary' : 'btn-soft'}" data-vidx="${i}">Sentence ${i + 1}</button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-tense]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tenseIdx = Number(btn.dataset.tense);
        playTap();
        recordAction('english-lab');
        render();
        speak(TENSES_TIMELINE[tenseIdx].sentence, 'en-IN');
      });
    });

    container.querySelector('#voice-swap-btn').addEventListener('click', () => {
      passiveMode = !passiveMode;
      playHop();
      recordAction('english-lab');
      render();
    });

    container.querySelectorAll('[data-vidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        voiceIdx = Number(btn.dataset.vidx);
        passiveMode = false;
        playTap();
        render();
      });
    });
  }

  render();
}
