// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Main Application Controller
// ============================================================================

import { CLASSES, SUBJECT_META, MORAL_STORIES } from './data/syllabus.js';
import { TELUGU_BY_CLASS, TELUGU_QUIZ } from './data/telugu.js';
import { ENGLISH_BY_CLASS, ENGLISH_QUIZ } from './data/english.js';
import { MATHS_BY_CLASS, MATHS_QUIZ } from './data/maths.js';
import {
  renderTeluguFlashcards,
  renderTeluguTracingLab,
  renderGunintaluSpinner,
} from './labs/telugu-lab.js';
import {
  renderEnglishAlphabetLab,
  renderPhonicsBlender,
  renderPrepositionsLab,
  renderGrammarTimeLab,
} from './labs/english-lab.js';
import {
  renderNumberLineLab,
  renderPlaceValueAndArrays,
  renderFractionPizzaAndGarden,
} from './labs/maths-lab.js';
import { renderMathsTablesAndGames } from './labs/maths-games.js';
import { attachCinematic3D, render3DShapesStudio } from './cinematic-3d.js';
import {
  getState,
  subscribe,
  setLang,
  setActiveClass,
  setMutedState,
  setVoicePreferences,
  awardStars,
  recordAction,
  recordLastActivity,
  completePathNode,
  recordMistake,
  getReviewQueue,
  resetProgress,
  BADGE_DEFS,
} from './state.js';
import {
  maybeShowWelcome, continueBannerHTML, bindContinue,
  pathCardsHTML, bindPathCards, renderPathView,
  dailyMissionHTML, bindDailyMission,
  renderParentView, parentBannerHTML, bindParentBanner,
} from './journey.js';
import {
  renderPracticeGarden, revisionBannerHTML, bindRevisionBanner,
  renderRevisionView, searchHTML, bindSearch, renderCertificateView,
} from './practice.js';
import {
  VOICE_PRESETS,
  setMuted,
  setVoiceConfig,
  getRankedVoices,
  getActiveVoiceName,
  getVoiceQuality,
  onSpeakingChange,
  stopSpeaking,
  playTap,
  playSuccess,
  playGentleWrong,
  playFanfare,
  speak,
} from './audio.js';
import { launchConfetti } from './confetti.js';

let currentView = 'home'; // 'home' | 'telugu' | 'english' | 'maths' | 'path' | 'parents' | 'revision' | 'certificate'
let pathSubject = 'telugu';
let activeTab = 'syllabus';

const appRoot = () => document.getElementById('app-root');
const modalRoot = () => document.getElementById('modal-root');

function init() {
  const st = getState();
  document.body.dataset.lang = st.lang;
  setMuted(st.muted);
  setVoiceConfig({ preset: st.voicePreset, voiceEn: st.voiceEn, voiceTe: st.voiceTe });

  onSpeakingChange((speaking) => {
    const btn = document.getElementById('voice-studio-btn');
    if (btn) btn.classList.toggle('is-speaking', speaking);
  });

  bindHeader();
  subscribe(updateHeaderUI);
  updateHeaderUI(st);
  renderCurrentView();
  maybeShowWelcome({
    onStart: () => {
      const el = document.getElementById('subjects-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
  });
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

function bindHeader() {
  document.getElementById('brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    playTap();
    currentView = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderCurrentView();
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      setLang(btn.dataset.langBtn);
    });
  });

  document.getElementById('voice-studio-btn').addEventListener('click', () => {
    playTap();
    openVoiceStudioModal();
  });

  document.getElementById('sound-toggle').addEventListener('click', () => {
    const next = !getState().muted;
    setMuted(next);
    setMutedState(next);
    if (!next) playTap();
  });

  document.getElementById('passport-btn').addEventListener('click', () => {
    playTap();
    openPassportModal();
  });
}

function updateHeaderUI(st) {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.langBtn === st.lang);
  });
  const starEl = document.getElementById('star-count');
  const prev = Number(starEl.textContent) || 0;
  starEl.textContent = st.stars;
  if (st.stars > prev) {
    const pill = document.getElementById('passport-btn');
    pill.classList.remove('pulse');
    void pill.offsetWidth;
    pill.classList.add('pulse');
  }
  document.getElementById('sound-toggle').textContent = st.muted ? '🔇' : '🔊';
  document.getElementById('sound-toggle').title = st.muted ? 'Unmute sounds' : 'Mute sounds';
}

function openSubject(subjectId, tabId = null) {
  playTap();
  currentView = subjectId;
  activeTab = tabId || defaultTabFor(subjectId, getState().activeClass);
  const tab = getTabsForSubject(subjectId).find((t) => t.id === activeTab);
  recordLastActivity(subjectId, activeTab, tab ? tab.label.replace(/^\S+\s/, '') : '');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function openPath(subjectId) {
  pathSubject = subjectId;
  currentView = 'path';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function openRevision() {
  currentView = 'revision';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function openCertificate() {
  currentView = 'certificate';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function openParents() {
  currentView = 'parents';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function goHome() {
  document.body.classList.remove('focus-mode');
  currentView = 'home';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function defaultTabFor(subjectId, cls) {
  if (subjectId === 'telugu') return cls === 1 ? 'cards' : 'spinner';
  if (subjectId === 'english') {
    if (cls === 1) return 'phonics';
    if (cls === 2 || cls === 3) return 'prepositions';
    return 'grammar';
  }
  if (subjectId === 'maths') {
    if (cls === 1) return 'numberline';
    if (cls === 2 || cls === 3) return 'tables';
    return '3d';
  }
  return 'syllabus';
}

function renderCurrentView() {
  if (currentView === 'home') renderHome();
  else if (currentView === 'path') {
    renderPathView(appRoot(), {
      subject: pathSubject,
      openSubject,
      openPassport: openPassportModal,
      goHome,
      openPath,
      openCertificate,
      setClass: (cls) => { setActiveClass(cls); renderCurrentView(); },
    });
    document.body.classList.remove('focus-mode');
  } else if (currentView === 'parents') {
    renderParentView(appRoot(), {
      goHome,
      openPassport: openPassportModal,
      openCertificate,
      setClass: (cls) => setActiveClass(cls),
    });
    document.body.classList.remove('focus-mode');
  } else if (currentView === 'revision') {
    renderRevisionView(appRoot(), { goHome });
    document.body.classList.remove('focus-mode');
  } else if (currentView === 'certificate') {
    renderCertificateView(appRoot(), { goHome });
    document.body.classList.remove('focus-mode');
  } else renderSubjectWorkspace(currentView);
}

// ============================================================================
// HOME VIEW
// ============================================================================
function renderHome() {
  const st = getState();
  const clsInfo = CLASSES.find((c) => c.num === st.activeClass) || CLASSES[0];

  appRoot().innerHTML = `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy anim-fade-up">
          <span class="hero-telugu-name">మేధావ్యోమ • Sky of Bright Minds</span>
          <h1>
            <span class="lang-en">See, Play &amp; Grasp Classes 1 to 5.</span>
            <span class="lang-te">1 నుండి 5వ తరగతి వరకు చూస్తూ, ఆడుతూ నేర్చుకోండి.</span>
          </h1>
          <p class="hero-desc">
            <span class="lang-en">A joyful bilingual learning world for Telugu, English &amp; Maths — packed with storybook illustrations, live animations, letter tracing, audio pronunciation &amp; star badges.</span>
            <span class="lang-te">తెలుగు, ఇంగ్లీష్ మరియు గణితం కోసం చిత్రాలు, యానిమేషన్లు, పలకపై అక్షరాల దిద్దుబాటు, ఉచ్చారణ మరియు నక్షత్ర బహుమతులతో కూడిన ఆహ్లాదకరమైన వేదిక.</span>
          </p>
          <div class="hero-cta-row">
            <button class="btn btn-primary" id="hero-start-btn">🚀 Start ${clsInfo.labelEn}</button>
            <button class="btn btn-soft" id="hero-lab-btn">✨ Explore Magic Labs</button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <strong>1–5</strong>
              <span>Classes • తరగతులు</span>
            </div>
            <div class="hero-stat">
              <strong>3</strong>
              <span>Core Subjects</span>
            </div>
            <div class="hero-stat">
              <strong>10+</strong>
              <span>Interactive Labs</span>
            </div>
            <div class="hero-stat">
              <strong>100%</strong>
              <span>Free &amp; No Login</span>
            </div>
          </div>
        </div>
        <div class="hero-art-frame anim-pop">
          <img src="assets/images/hero-sky-world.jpg" alt="Medhavyoma magical floating storybook sky library with happy Indian school children"/>
          <div class="hero-float-note anim-float">
            <img src="assets/images/mascot-owl.jpg" alt="Medhavyoma baby owl mascot"/>
            <span>“Hi! Pick your class below!”</span>
          </div>
        </div>
      </div>
    </section>

    ${continueBannerHTML()}

    ${dailyMissionHTML(st.activeClass)}

    ${revisionBannerHTML()}

    ${searchHTML()}

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>
              <span class="lang-en">1. Choose Your Class</span>
              <span class="lang-te">1. మీ తరగతిని ఎంచుకోండి</span>
            </h2>
            <p>${clsInfo.labelEn} (${clsInfo.labelTe}) — <strong>${clsInfo.themeEn}</strong> · ${clsInfo.themeTe}</p>
          </div>
        </div>
        <div class="class-bar" role="tablist" aria-label="Select class 1 to 5">
          ${CLASSES.map((c) => `
            <button class="class-stone ${c.num === st.activeClass ? 'active' : ''}" data-class="${c.num}" role="tab" aria-selected="${c.num === st.activeClass}">
              <span class="class-num">${c.num}</span>
              <span class="class-label">${c.labelEn}</span>
              <span class="class-age">${c.ageEn}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="subjects-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>
              <span class="lang-en">2. Pick a Subject for ${clsInfo.labelEn}</span>
              <span class="lang-te">2. ${clsInfo.labelTe} సబ్జెక్ట్ ఎంచుకోండి</span>
            </h2>
            <p>Each subject opens illustrated lessons, hands-on animations &amp; a star quiz.</p>
          </div>
        </div>
        <div class="subject-grid">
          ${['telugu', 'english', 'maths'].map((id) => {
            const sub = SUBJECT_META[id];
            const chips = sub.preview[st.activeClass] || [];
            return `
              <button class="subject-card ${id}" data-open-subject="${id}">
                <div class="subject-card-media">
                  <img src="${sub.image}" alt="${sub.titleEn} storybook illustration" loading="lazy" decoding="async"/>
                </div>
                <div class="subject-card-body">
                  <div class="subject-card-title">
                    <h3>${sub.titleEn}</h3>
                    <span class="subject-script">${sub.titleTe}</span>
                  </div>
                  <p>
                    <span class="lang-en">${sub.descEn}</span>
                    <span class="lang-te">${sub.descTe}</span>
                  </p>
                  <div class="subject-topics-preview">
                    ${chips.map((ch) => `<span class="topic-chip">${ch}</span>`).join('')}
                  </div>
                  <span class="subject-card-cta" style="color:var(--${id}-dark);">Open ${sub.titleEn} →</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    ${pathCardsHTML(st.activeClass)}

    <section class="section" id="magic-labs-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>
              <span class="lang-en">Jump Straight into Animated Labs</span>
              <span class="lang-te">నేరుగా యానిమేషన్ ల్యాబ్‌లోకి వెళ్ళండి</span>
            </h2>
            <p>Kids understand faster when they can drag, spin, hop &amp; slice!</p>
          </div>
        </div>
        <div class="playground-strip">
          <button class="lab-shortcut" data-jump="telugu:spinner">
            <span class="lab-shortcut-emoji">🌀</span>
            <h4>Gunintalu Spinner</h4>
            <span>క + ా = కా • Telugu syllable magic</span>
          </button>
          <button class="lab-shortcut" data-jump="telugu:trace">
            <span class="lab-shortcut-emoji">🪨</span>
            <h4>Digital Slate (పలక)</h4>
            <span>Trace Telugu vowels with chalk</span>
          </button>
          <button class="lab-shortcut" data-jump="english:prepositions">
            <span class="lab-shortcut-emoji">🐈</span>
            <h4>Cat &amp; Box Scene</h4>
            <span>Animated ON / IN / UNDER / BEHIND</span>
          </button>
          <button class="lab-shortcut" data-jump="telugu:garden">
            <span class="lab-shortcut-emoji">🌻</span>
            <h4>Practice Garden</h4>
            <span>Poems, word play &amp; money maths for your class</span>
          </button>
          <button class="lab-shortcut" data-jump="maths:tables">
            <span class="lab-shortcut-emoji">🎈</span>
            <h4>Tables &amp; Maths Arcade</h4>
            <span>Animated 1–12 tables &amp; 3 kids games</span>
          </button>
        </div>
        <button class="portal-3d-banner" id="home-3d-portal" type="button">
          <div style="display:flex;align-items:center;gap:18px;text-align:left;">
            <div class="mini-cube-scene" aria-hidden="true">
              <div class="mini-cube">
                <span class="mc-f"></span><span class="mc-b"></span>
                <span class="mc-r"></span><span class="mc-l"></span>
                <span class="mc-t"></span><span class="mc-d"></span>
              </div>
            </div>
            <div>
              <h3 style="font-size:1.3rem;color:var(--maths-dark);margin-bottom:4px;">Cinematic 3D Shapes Theatre &amp; Focus Mode</h3>
              <p style="color:var(--ink-secondary);font-size:0.92rem;">Spin a real 3D Cube, Cuboid, Pyramid &amp; Prism with X-Ray glass view — or turn on 🎯 Focus Mode inside any subject!</p>
            </div>
          </div>
          <span class="btn btn-maths btn-sm">Launch 3D →</span>
        </button>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>
              <span class="lang-en">Illustrated Bilingual Story Shelf</span>
              <span class="lang-te">బొమ్మలతో కూడిన నీతి కథలు</span>
            </h2>
            <p>Tap any story to read aloud in English &amp; Telugu with moral lessons.</p>
          </div>
        </div>
        <div class="story-grid">
          ${MORAL_STORIES.map((story) => `
            <button class="story-card" data-story-id="${story.id}">
              <img src="${story.image}" alt="${story.titleEn} illustration" loading="lazy" decoding="async"/>
              <div class="story-card-info">
                <h3>${story.titleEn}</h3>
                <span class="te" style="color:var(--telugu-dark);font-weight:700;font-size:0.95rem;">${story.titleTe}</span>
                <p>${story.classes} · ${story.moralEn}</p>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    ${parentBannerHTML()}

    <section class="section">
      <div class="container">
        <div class="workspace-banner telugu" style="margin-bottom:0;">
          <div>
            <h2 style="margin-bottom:8px;">
              <span class="lang-te">మన ఊరు – మన ప్రకృతి (Visual Culture Corner)</span>
              <span class="lang-en">Learn Through Everyday Indian Life</span>
            </h2>
            <p style="color:var(--ink-secondary);max-width:58ch;">
              Every illustration in Medhavyoma celebrates familiar scenes — village bullock carts, blooming lotus ponds, neem trees, marigolds, rooftop gardens, and rupee notes — so young learners connect school concepts directly with their own world.
            </p>
          </div>
          <img src="assets/images/telugu-village-nature.jpg" alt="Peaceful Andhra and Telangana morning village scene" loading="lazy" decoding="async"/>
        </div>
      </div>
    </section>
  `;

  appRoot().querySelectorAll('[data-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      setActiveClass(btn.dataset.class);
      renderHome();
    });
  });

  appRoot().querySelectorAll('[data-open-subject]').forEach((card) => {
    card.addEventListener('click', () => openSubject(card.dataset.openSubject));
  });

  bindContinue(appRoot(), { openSubject });
  bindPathCards(appRoot(), { openPath });
  bindDailyMission(appRoot(), { cls: st.activeClass, rerender: renderHome });
  bindParentBanner(appRoot(), { openParents });
  bindRevisionBanner(appRoot(), { openRevision });
  bindSearch(appRoot(), {
    openSubject,
    setClass: (cls) => setActiveClass(cls),
    openStory: openStoryModal,
  });

  appRoot().querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [sub, tab] = btn.dataset.jump.split(':');
      openSubject(sub, tab);
    });
  });

  appRoot().querySelectorAll('[data-story-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      openStoryModal(btn.dataset.storyId);
    });
  });

  appRoot().querySelector('#hero-start-btn').addEventListener('click', () => {
    playTap();
    document.getElementById('subjects-section').scrollIntoView({ behavior: 'smooth' });
  });

  appRoot().querySelector('#hero-lab-btn').addEventListener('click', () => {
    playTap();
    document.getElementById('magic-labs-section').scrollIntoView({ behavior: 'smooth' });
  });

  appRoot().querySelector('#home-3d-portal').addEventListener('click', () => {
    openSubject('maths', '3d');
  });

  document.body.classList.remove('focus-mode');
  attachCinematic3D(appRoot());
}

// ============================================================================
// SUBJECT WORKSPACE
// ============================================================================
function getTabsForSubject(subjectId) {
  if (subjectId === 'telugu') {
    return [
      { id: 'syllabus', label: '📚 Syllabus' },
      { id: 'cards', label: '🔤 Vowels & Consonants' },
      { id: 'trace', label: '🪨 Trace Slate' },
      { id: 'spinner', label: '🌀 Gunintalu & Ottulu' },
      { id: 'garden', label: '🌻 Practice Garden' },
      { id: 'quiz', label: '⭐ Quiz' },
    ];
  }
  if (subjectId === 'english') {
    return [
      { id: 'syllabus', label: '📚 Syllabus' },
      { id: 'alphabet', label: '🔤 A–Z Cards' },
      { id: 'phonics', label: '✨ Phonics Blender' },
      { id: 'prepositions', label: '🐈 Cat & Box' },
      { id: 'grammar', label: '⏪ Tenses & Voice' },
      { id: 'garden', label: '🌻 Practice Garden' },
      { id: 'quiz', label: '⭐ Quiz' },
    ];
  }
  return [
    { id: 'syllabus', label: '📚 Syllabus' },
    { id: 'tables', label: '✖️ Tables & Games' },
    { id: 'numberline', label: '🐸 Number Line' },
    { id: 'blocks', label: '🧱 Blocks & Arrays' },
    { id: 'fractions', label: '🍕 Pizza & Garden' },
    { id: '3d', label: '🧊 3D Theatre' },
    { id: 'garden', label: '🌻 Practice Garden' },
      { id: 'quiz', label: '⭐ Quiz' },
  ];
}

function renderSubjectWorkspace(subjectId) {
  const st = getState();
  const meta = SUBJECT_META[subjectId];
  const clsInfo = CLASSES.find((c) => c.num === st.activeClass) || CLASSES[0];
  const tabs = getTabsForSubject(subjectId);
  const inFocus = document.body.classList.contains('focus-mode');

  appRoot().innerHTML = `
    <div class="container">
      <div class="workspace-bar">
        <div class="workspace-breadcrumb">
          <button class="btn btn-soft btn-sm" id="back-home-btn">← Home</button>
          <button class="btn btn-soft btn-sm" id="back-path-btn">🗺️ ${meta.titleEn} Path</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${CLASSES.map((c) => `
              <button class="btn btn-sm ${c.num === st.activeClass ? 'btn-primary' : 'btn-soft'}" data-ws-class="${c.num}">C${c.num}</button>
            `).join('')}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-soft btn-sm focus-toggle-btn ${inFocus ? 'active' : ''}" id="focus-mode-btn">${inFocus ? '🎯 Exit Focus' : '🎯 Focus Mode'}</button>
          ${['telugu', 'english', 'maths'].filter((s) => s !== subjectId).map((s) => `
            <button class="btn btn-soft btn-sm" data-switch-sub="${s}">Switch to ${SUBJECT_META[s].titleEn}</button>
          `).join('')}
        </div>
      </div>

      <div class="workspace-banner ${subjectId}">
        <div>
          <h1>${meta.titleEn} <span class="te" style="font-weight:700;">(${meta.titleTe})</span> — ${clsInfo.labelEn}</h1>
          <p style="color:var(--ink-secondary);max-width:60ch;">
            <span class="lang-en">${meta.descEn}</span>
            <span class="lang-te">${meta.descTe}</span>
          </p>
        </div>
        <img src="${meta.image}" alt="${meta.titleEn} illustration"/>
      </div>

      <div class="tab-bar" role="tablist">
        ${tabs.map((t) => `
          <button class="tab-btn ${subjectId} ${t.id === activeTab ? 'active' : ''}" data-tab="${t.id}" role="tab" aria-selected="${t.id === activeTab}">${t.label}</button>
        `).join('')}
      </div>

      <div id="lab-mount"></div>
    </div>
  `;

  appRoot().querySelector('#back-home-btn').addEventListener('click', () => {
    playTap();
    document.body.classList.remove('focus-mode');
    currentView = 'home';
    renderCurrentView();
  });

  appRoot().querySelector('#back-path-btn').addEventListener('click', () => {
    playTap();
    document.body.classList.remove('focus-mode');
    openPath(subjectId);
  });

  appRoot().querySelector('#focus-mode-btn').addEventListener('click', () => {
    const next = !document.body.classList.contains('focus-mode');
    document.body.classList.toggle('focus-mode', next);
    const btn = appRoot().querySelector('#focus-mode-btn');
    btn.classList.toggle('active', next);
    btn.textContent = next ? '🎯 Exit Focus' : '🎯 Focus Mode';
    playTap();
  });

  appRoot().querySelectorAll('[data-ws-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      setActiveClass(btn.dataset.wsClass);
      renderSubjectWorkspace(subjectId);
    });
  });

  appRoot().querySelectorAll('[data-switch-sub]').forEach((btn) => {
    btn.addEventListener('click', () => openSubject(btn.dataset.switchSub));
  });

  appRoot().querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      activeTab = btn.dataset.tab;
      const tab = tabs.find((t) => t.id === activeTab);
      recordLastActivity(subjectId, activeTab, tab ? tab.label.replace(/^\S+\s/, '') : '');
      renderSubjectWorkspace(subjectId);
    });
  });

  const mount = document.getElementById('lab-mount');
  if (activeTab === 'syllabus') renderSyllabusTab(mount, subjectId, st.activeClass);
  else if (activeTab === 'garden') renderPracticeGarden(mount, subjectId);
  else if (activeTab === 'quiz') renderQuizTab(mount, subjectId, st.activeClass);
  else if (subjectId === 'telugu') {
    if (activeTab === 'cards') renderTeluguFlashcards(mount, 'vowels');
    else if (activeTab === 'trace') renderTeluguTracingLab(mount);
    else if (activeTab === 'spinner') renderGunintaluSpinner(mount);
  } else if (subjectId === 'english') {
    if (activeTab === 'alphabet') renderEnglishAlphabetLab(mount);
    else if (activeTab === 'phonics') renderPhonicsBlender(mount);
    else if (activeTab === 'prepositions') renderPrepositionsLab(mount);
    else if (activeTab === 'grammar') renderGrammarTimeLab(mount);
  } else if (subjectId === 'maths') {
    if (activeTab === 'tables') renderMathsTablesAndGames(mount);
    else if (activeTab === 'numberline') renderNumberLineLab(mount);
    else if (activeTab === 'blocks') renderPlaceValueAndArrays(mount);
    else if (activeTab === 'fractions') renderFractionPizzaAndGarden(mount);
    else if (activeTab === '3d') render3DShapesStudio(mount);
  }
}

function renderSyllabusTab(container, subjectId, cls) {
  const map = subjectId === 'telugu' ? TELUGU_BY_CLASS : subjectId === 'english' ? ENGLISH_BY_CLASS : MATHS_BY_CLASS;
  const data = map[cls] || map[1];
  const colorVar = `--${subjectId}-tint`;
  const borderVar = `--${subjectId}-border`;

  container.innerHTML = `
    <div class="lab-panel anim-fade-up">
      <div class="lab-header">
        <div>
          <h2>Class ${cls} Key Topics &amp; Visual Guide</h2>
          <p>Tap the interactive tabs above to practice these concepts with animations!</p>
        </div>
      </div>
      <div class="lesson-list">
        ${data.lessons.map((l) => `
          <div class="lesson-card" style="background:var(${colorVar});border-color:var(${borderVar});">
            <h4>
              <span class="lang-en">${l.titleEn}</span>
              <span class="lang-te te">${l.titleTe}</span>
            </h4>
            <p>
              <span class="lang-en">${l.descEn || ''}</span>
              <span class="lang-te te">${l.descTe || ''}</span>
            </p>
            <div class="lesson-example" style="background:#FFFFFF;">${l.example}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="lab-panel anim-fade-up">
      <div class="lab-header">
        <div>
          <h2>Quick Visual Reference Pairs</h2>
          <p>Click any card to hear it read aloud.</p>
        </div>
      </div>
      <div class="pair-grid">
        ${data.pairs.map((p) => `
          <button class="pair-card" data-pair-speak="${p.left}">
            <span>${p.left}</span>
            <span style="color:var(--${subjectId}-dark);">${p.right}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-pair-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTap();
      speak(btn.dataset.pairSpeak, subjectId === 'telugu' ? 'te-IN' : 'en-IN');
    });
  });
}

// ============================================================================
// QUIZ ARENA
// ============================================================================
function renderQuizTab(container, subjectId, cls) {
  const bank = subjectId === 'telugu' ? TELUGU_QUIZ : subjectId === 'english' ? ENGLISH_QUIZ : MATHS_QUIZ;
  // Shuffled 5-question round: class-level questions first, then earlier
  // classes for revision, so every round feels fresh.
  const shuffled = [...bank].sort(() => Math.random() - 0.5);
  const atLevel = shuffled.filter((q) => q.minClass === cls);
  const earlier = shuffled.filter((q) => q.minClass < cls);
  const later = shuffled.filter((q) => q.minClass > cls);
  const pool = [...atLevel, ...earlier, ...later].slice(0, 5);
  let qIdx = 0;
  let score = 0;
  let answered = false;

  function render() {
    if (qIdx >= pool.length) {
      playFanfare();
      launchConfetti(85);
      awardStars(Math.max(2, score), 'quiz');
      completePathNode(subjectId, cls, 'quiz');
      container.innerHTML = `
        <div class="lab-panel anim-pop" style="text-align:center;">
          <div style="font-size:3.5rem;margin-bottom:8px;">🏆</div>
          <h2 style="font-size:1.9rem;margin-bottom:8px;">Awesome Job! / అద్భుతం!</h2>
          <p style="font-size:1.1rem;color:var(--ink-secondary);margin-bottom:16px;">
            You scored <strong>${score} / ${pool.length}</strong> and earned <strong>+${Math.max(2, score)} Stars ⭐</strong>!
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-${subjectId}" id="quiz-retry-btn">🔄 Play Another Round</button>
            ${getReviewQueue().length ? `<button class="btn btn-primary" id="quiz-revision-btn">🧺 Revise My Mistakes (${getReviewQueue().length})</button>` : ''}
            <button class="btn btn-soft" id="quiz-cert-btn">🎓 My Certificate</button>
          </div>
        </div>
      `;
      container.querySelector('#quiz-retry-btn').addEventListener('click', () => {
        playTap();
        renderQuizTab(container, subjectId, cls);
      });
      const revBtn = container.querySelector('#quiz-revision-btn');
      if (revBtn) revBtn.addEventListener('click', () => { playTap(); openRevision(); });
      container.querySelector('#quiz-cert-btn').addEventListener('click', () => { playTap(); openCertificate(); });
      return;
    }

    const q = pool[qIdx];
    const pct = Math.round((qIdx / pool.length) * 100);

    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="quiz-box">
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.88rem;color:var(--ink-secondary);margin-bottom:8px;">
            <span>Question ${qIdx + 1} of ${pool.length}</span>
            <span id="quiz-live-score">Score: ${score} ⭐</span>
          </div>
          <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%;"></div></div>
          <div class="quiz-question">
            <div class="lang-en">${q.qEn}</div>
            <div class="lang-te te" style="font-size:1.2rem;color:var(--telugu-dark);margin-top:4px;">${q.qTe}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-soft btn-sm" id="quiz-listen-en" style="min-height:48px;">🔊 Listen English</button>
            <button type="button" class="btn btn-soft btn-sm" id="quiz-listen-te" style="min-height:48px;">🔊 తెలుగులో వినండి</button>
          </div>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <button class="quiz-opt" data-opt="${i}">${opt}</button>
            `).join('')}
          </div>
          <div id="quiz-feedback" style="margin-top:16px;min-height:28px;font-weight:700;"></div>
        </div>
      </div>
    `;

    container.querySelector('#quiz-listen-en').addEventListener('click', () => speak(q.qEn, 'en-IN'));
    container.querySelector('#quiz-listen-te').addEventListener('click', () => speak(q.qTe, 'te-IN'));
    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const choice = Number(btn.dataset.opt);
        const fb = container.querySelector('#quiz-feedback');
        container.querySelectorAll('[data-opt]').forEach((b) => { b.disabled = true; });
        if (choice === q.answer) {
          score++;
          const scoreEl = container.querySelector('#quiz-live-score');
          if (scoreEl) scoreEl.textContent = `Score: ${score} ⭐`;
          btn.classList.add('correct');
          playSuccess();
          launchConfetti(28);
          fb.innerHTML = `<span style="color:var(--maths-dark);">🎉 Correct! ${q.hint}</span> <button class="btn btn-maths btn-sm" id="quiz-next-btn" style="margin-left:10px;">Next →</button>`;
        } else {
          btn.classList.add('wrong');
          container.querySelector(`[data-opt="${q.answer}"]`).classList.add('correct');
          playGentleWrong();
          recordMistake(subjectId, q);
          fb.innerHTML = `<span style="color:#9F1239;">Good try! Hint: ${q.hint} 🧺 Saved to your Revision Basket.</span> <button class="btn btn-primary btn-sm" id="quiz-next-btn" style="margin-left:10px;">Next →</button>`;
        }
        container.querySelector('#quiz-next-btn').addEventListener('click', () => {
          qIdx++;
          answered = false;
          playTap();
          render();
        });
      });
    });
  }

  render();
}

// ============================================================================
// MODALS: STORY READER & STICKER PASSPORT
// ============================================================================
function openStoryModal(storyId) {
  const story = MORAL_STORIES.find((s) => s.id === storyId);
  if (!story) return;
  recordAction('story');

  modalRoot().innerHTML = `
    <div class="modal-backdrop" id="modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${story.titleEn}">
        <div class="modal-header">
          <div>
            <h2>${story.titleEn}</h2>
            <div class="te" style="color:var(--telugu-dark);font-weight:700;">${story.titleTe}</div>
          </div>
          <button class="btn-icon" id="modal-close" aria-label="Close story">✕</button>
        </div>
        <img class="story-modal-img" src="${story.image}" alt="${story.titleEn}"/>
        ${story.lines.map((l) => `
          <div class="story-line">
            <div class="lang-en" style="font-weight:600;">${l.en}</div>
            <div class="lang-te te" style="color:var(--telugu-dark);margin-top:4px;">${l.te}</div>
          </div>
        `).join('')}
        <div class="story-moral">
          <div>🌟 Moral: ${story.moralEn}</div>
          <div class="te" style="color:var(--telugu-dark);margin-top:3px;">నీతి: ${story.moralTe}</div>
        </div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap;">
          <button class="btn btn-soft btn-sm" id="story-stop-btn">⏹ Stop</button>
          <button class="btn btn-english btn-sm" id="story-read-en">🔊 Read English</button>
          <button class="btn btn-telugu btn-sm" id="story-read-te">🔊 తెలుగులో వినండి</button>
        </div>
      </div>
    </div>
  `;

  modalRoot().querySelector('#modal-close').addEventListener('click', closeModal);
  modalRoot().querySelector('#modal-bg').addEventListener('click', (e) => {
    if (e.target.id === 'modal-bg') closeModal();
  });
  modalRoot().querySelector('#story-stop-btn').addEventListener('click', () => {
    stopSpeaking();
    playTap();
  });
  modalRoot().querySelector('#story-read-en').addEventListener('click', () => {
    speak(story.lines.map((l) => l.en).join(' ') + ' Moral: ' + story.moralEn, 'en-IN');
  });
  modalRoot().querySelector('#story-read-te').addEventListener('click', () => {
    speak(story.lines.map((l) => l.te).join(' ') + ' నీతి: ' + story.moralTe, 'te-IN');
  });
}

function openVoiceStudioModal() {
  const st = getState();
  const enVoices = getRankedVoices('en-IN');
  const teVoices = getRankedVoices('te-IN');
  const presetList = Object.values(VOICE_PRESETS);
  const enQuality = getVoiceQuality('en-IN');
  const teQuality = getVoiceQuality('te-IN');
  const qualityLabel = (q) => q.level === 'excellent' ? '🌟 Very natural'
    : q.level === 'good' ? '😊 Natural'
    : q.level === 'basic' ? '🙂 Basic device voice'
    : 'No voice found on this device';
  const needsBetterVoice = enQuality.level === 'basic' || enQuality.level === 'none'
    || teQuality.level === 'basic' || teQuality.level === 'none';

  modalRoot().innerHTML = `
    <div class="modal-backdrop" id="modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Voice Studio">
        <div class="modal-header">
          <div>
            <h2>🎙️ Voice Studio</h2>
            <p style="color:var(--ink-secondary);font-size:0.9rem;">Pick how your teacher sounds. <strong>Real Teacher</strong> is the warm, natural human voice. Medhavyoma auto-selects the most natural voice on your device.</p>
          </div>
          <button class="btn-icon" id="modal-close" aria-label="Close Voice Studio">✕</button>
        </div>

        <div class="voice-preset-grid">
          ${presetList.map((p) => `
            <button type="button" class="voice-preset-card ${st.voicePreset === p.id ? 'active' : ''}" data-preset="${p.id}">
              <span style="font-size:1.5rem;line-height:1;">${p.emoji}</span>
              <h4>${p.label}</h4>
              <p>${p.desc}</p>
            </button>
          `).join('')}
        </div>

        <div class="voice-select-row">
          <div class="voice-field">
            <label for="voice-en-select">English Voice (${enVoices.length} found)</label>
            <select id="voice-en-select">
              <option value="">🧑‍🏫 Auto Most Natural (${getActiveVoiceName('en-IN')})</option>
              ${enVoices.map((v) => `
                <option value="${v.voiceURI}" ${st.voiceEn === v.voiceURI ? 'selected' : ''}>${v.name} (${v.lang})</option>
              `).join('')}
            </select>
          </div>
          <div class="voice-field">
            <label for="voice-te-select">Telugu Voice (${teVoices.length} found)</label>
            <select id="voice-te-select">
              <option value="">🧑‍🏫 Auto Most Natural (${teVoices.length ? getActiveVoiceName('te-IN') : 'Browser Default'})</option>
              ${teVoices.map((v) => `
                <option value="${v.voiceURI}" ${st.voiceTe === v.voiceURI ? 'selected' : ''}>${v.name} (${v.lang})</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="voice-tip">
          🎧 <strong>Now speaking with:</strong> English — <strong>${getActiveVoiceName('en-IN')}</strong> (${qualityLabel(enQuality)}) · Telugu — <strong>${teVoices.length ? getActiveVoiceName('te-IN') : 'Browser Default'}</strong> (${qualityLabel(teQuality)}).
          ${needsBetterVoice ? `<br/>💡 <strong>For an even more real human voice,</strong> download an <em>enhanced / natural</em> voice in your device settings (iPhone/iPad: Settings → Accessibility → Spoken Content → Voices; Android: Settings → Accessibility → Text-to-speech; Windows: Settings → Time &amp; language → Speech), or open Medhavyoma in Microsoft <strong>Edge</strong> or <strong>Chrome</strong>, which include natural voices like <strong>Neerja, Prabhat, Shruti</strong> and <em>Google తెలుగు</em>. Medhavyoma will pick the best one automatically.` : `<br/>💡 Your device already has a natural voice — Medhavyoma is using the best one automatically.`}
        </div>

        <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
          <button class="btn btn-soft" id="voice-stop-btn" style="min-height:52px;">⏹ Stop</button>
          <button class="btn btn-english" id="voice-preview-en" style="min-height:52px;">🔊 Hear English Teacher</button>
          <button class="btn btn-telugu" id="voice-preview-te" style="min-height:52px;">🔊 తెలుగు టీచర్ వినండి</button>
        </div>
      </div>
    </div>
  `;

  modalRoot().querySelector('#modal-close').addEventListener('click', closeModal);
  modalRoot().querySelector('#modal-bg').addEventListener('click', (e) => {
    if (e.target.id === 'modal-bg') closeModal();
  });

  modalRoot().querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      setVoicePreferences({ voicePreset: preset });
      setVoiceConfig({ preset });
      modalRoot().querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('active', b === btn));
      playTap();
      speak(`Hello, my dear student! I am your ${VOICE_PRESETS[preset].label}. Shall we learn something new today?`, 'en-IN');
    });
  });

  modalRoot().querySelector('#voice-en-select').addEventListener('change', (e) => {
    const voiceEn = e.target.value;
    setVoicePreferences({ voiceEn });
    setVoiceConfig({ voiceEn });
    speak('Welcome to Medhavyoma! Come, let us explore and learn together, step by step.', 'en-IN');
  });

  modalRoot().querySelector('#voice-te-select').addEventListener('change', (e) => {
    const voiceTe = e.target.value;
    setVoicePreferences({ voiceTe });
    setVoiceConfig({ voiceTe });
    speak('మేధావ్యోమకు స్వాగతం! రండి, మనం కలిసి ఆడుతూ, అడుగు అడుగుగా నేర్చుకుందాం.', 'te-IN');
  });

  modalRoot().querySelector('#voice-preview-en').addEventListener('click', () => {
    speak('Hello, my dear student! Welcome to Medhavyoma. Today we will learn Telugu, English, and Maths together. Are you ready? Wonderful, let us begin!', 'en-IN');
  });

  modalRoot().querySelector('#voice-preview-te').addEventListener('click', () => {
    speak('నమస్కారం, నా చిన్నారి విద్యార్థి! మేధావ్యోమకు స్వాగతం. ఈరోజు మనం తెలుగు, ఇంగ్లీష్, గణితం కలిసి నేర్చుకుందాం. సిద్ధమా? చాలా బాగుంది, మొదలుపెడదాం!', 'te-IN');
  });

  modalRoot().querySelector('#voice-stop-btn').addEventListener('click', () => {
    stopSpeaking();
    playTap();
  });

  const onVoicesChanged = () => {
    window.removeEventListener('medhavyoma:voiceschanged', onVoicesChanged);
    if (modalRoot().querySelector('#voice-en-select')) openVoiceStudioModal();
  };
  window.addEventListener('medhavyoma:voiceschanged', onVoicesChanged);
}

function openPassportModal() {
  const st = getState();
  modalRoot().innerHTML = `
    <div class="modal-backdrop" id="modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Sticker Passport">
        <div class="modal-header">
          <div>
            <h2>⭐ Sticker Passport</h2>
            <p style="color:var(--ink-secondary);font-size:0.9rem;">You have collected <strong>${st.stars} stars</strong> and <strong>${st.badges.length}/${BADGE_DEFS.length} badges</strong>!</p>
          </div>
          <button class="btn-icon" id="modal-close" aria-label="Close passport">✕</button>
        </div>
        <div class="badge-grid">
          ${BADGE_DEFS.map((b) => {
            const earned = st.badges.includes(b.id);
            return `
              <div class="badge-card ${earned ? 'earned' : ''}">
                <span class="badge-emoji">${b.emoji}</span>
                <h4>${b.titleEn}</h4>
                <div class="te" style="font-size:0.78rem;color:var(--telugu-dark);font-weight:700;">${b.titleTe}</div>
                <p>${earned ? 'Unlocked!' : b.descEn}</p>
              </div>
            `;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;flex-wrap:wrap;gap:10px;">
          <small style="color:var(--ink-muted);">Progress is saved privately in your browser.</small>
          <span style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="passport-cert-btn">🎓 My Certificate</button>
            <button class="btn btn-soft btn-sm" id="reset-progress-btn">Reset Stars</button>
          </span>
        </div>
      </div>
    </div>
  `;

  modalRoot().querySelector('#modal-close').addEventListener('click', closeModal);
  modalRoot().querySelector('#modal-bg').addEventListener('click', (e) => {
    if (e.target.id === 'modal-bg') closeModal();
  });
  modalRoot().querySelector('#passport-cert-btn').addEventListener('click', () => {
    closeModal();
    openCertificate();
  });
  modalRoot().querySelector('#reset-progress-btn').addEventListener('click', () => {
    resetProgress();
    playTap();
    openPassportModal();
  });
}

function closeModal() {
  stopSpeaking();
  modalRoot().innerHTML = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

init();
