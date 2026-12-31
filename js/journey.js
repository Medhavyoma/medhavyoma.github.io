// ============================================================================
// Medhavyoma — Journey layer
// Cinematic first-visit welcome, per-subject adventure paths, daily mission,
// and the parent/teacher corner. All progress stays in localStorage.
// ============================================================================

import { CLASSES, SUBJECT_META } from './data/syllabus.js';
import { TELUGU_BY_CLASS, TELUGU_QUIZ } from './data/telugu.js';
import { ENGLISH_BY_CLASS, ENGLISH_QUIZ } from './data/english.js';
import { MATHS_BY_CLASS, MATHS_QUIZ } from './data/maths.js';
import {
  getState, markVisited, getPathDone, completePathNode,
  getDaily, completeDailyTask, awardStars, todayKey, BADGE_DEFS,
} from './state.js';
import { speak, playTap, playSuccess, playGentleWrong, playFanfare } from './audio.js';
import { launchConfetti } from './confetti.js';

export const SUBJECTS = ['telugu', 'english', 'maths'];
const SUBJECT_EMOJI = { telugu: '🪔', english: '📖', maths: '🐸' };

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// ---------------------------------------------------------------------------
// 1. First-visit cinematic welcome
// ---------------------------------------------------------------------------
export function maybeShowWelcome({ onStart } = {}) {
  if (getState().visited) return false;
  const overlay = document.createElement('div');
  overlay.className = 'welcome-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Welcome to Medhavyoma');
  const stars = ['⭐', '✨', '🌟', '✨', '⭐', '🌟']
    .map((s, i) => `<span style="left:${8 + i * 16}%;top:${6 + (i % 3) * 9}%;animation-delay:${i * 0.3}s">${s}</span>`)
    .join('');
  overlay.innerHTML = `
    <div class="welcome-sun" aria-hidden="true"></div>
    <div class="welcome-cloud" style="top:12%;animation-duration:46s" aria-hidden="true"></div>
    <div class="welcome-cloud" style="top:26%;animation-duration:64s;animation-delay:-30s;transform:scale(.7)" aria-hidden="true"></div>
    <div class="welcome-stars" aria-hidden="true">${stars}</div>
    <div class="welcome-scene">
      <div class="welcome-islands" aria-hidden="true">
        <div class="welcome-island telugu"><img src="assets/images/subject-telugu.jpg" alt=""/></div>
        <div class="welcome-island english"><img src="assets/images/subject-english.jpg" alt=""/></div>
        <div class="welcome-island maths"><img src="assets/images/subject-maths.jpg" alt=""/></div>
      </div>
      <img class="welcome-owl" src="assets/images/mascot-owl.jpg" alt="Medhavyoma owl mascot"/>
      <h1 class="welcome-title">మేధావ్యోమకు స్వాగతం!<br/>Welcome to Medhavyoma!</h1>
      <p class="welcome-sub">I am your owl guide. Pick your class, choose a subject, and follow the adventure path — one happy step at a time!</p>
      <div class="welcome-actions">
        <button type="button" class="welcome-start" id="welcome-start">🚀 Start Adventure</button>
        <button type="button" class="welcome-skip" id="welcome-skip">Skip</button>
      </div>
      <div class="welcome-subjects" aria-hidden="true">
        <span>🪔 తెలుగు Telugu</span><span>📖 English</span><span>🐸 గణితం Maths</span>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  function close(started) {
    markVisited();
    overlay.classList.add('leaving');
    document.body.style.overflow = '';
    setTimeout(() => overlay.remove(), 480);
    if (started) {
      playFanfare();
      launchConfetti(70);
      speak('Welcome to Medhavyoma! Pick your class and choose Telugu, English, or Maths.', 'en-IN');
    }
    if (onStart) onStart(started);
  }
  overlay.querySelector('#welcome-start').addEventListener('click', () => close(true));
  overlay.querySelector('#welcome-skip').addEventListener('click', () => close(false));
  overlay.querySelector('#welcome-start').focus();
  return true;
}

// ---------------------------------------------------------------------------
// Continue banner (returning children)
// ---------------------------------------------------------------------------
export function continueBannerHTML() {
  const st = getState();
  const last = st.lastActivity;
  if (!last || !SUBJECT_META[last.subject]) return '';
  const meta = SUBJECT_META[last.subject];
  const label = last.label || meta.titleEn;
  return `
    <div class="container">
      <div class="continue-banner">
        <img src="assets/images/mascot-owl.jpg" alt=""/>
        <div>
          <h2><span class="lang-en">Welcome back!</span> <span class="lang-te te">మళ్లీ స్వాగతం!</span></h2>
          <p>Class ${last.classNum} · ${meta.titleEn} (${meta.titleTe}) · ${esc(label)}</p>
        </div>
        <button type="button" class="btn btn-primary" id="continue-btn">▶ Continue Learning</button>
      </div>
    </div>`;
}

export function bindContinue(root, { openSubject }) {
  const btn = root.querySelector('#continue-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const last = getState().lastActivity;
    playTap();
    if (last) openSubject(last.subject, last.tab);
  });
}

// ---------------------------------------------------------------------------
// 2. Adventure paths
// ---------------------------------------------------------------------------
export function pathNodes(subject, cls) {
  const topics = SUBJECT_META[subject].preview[cls] || [];
  const playTab = {
    telugu: cls === 1 ? 'trace' : 'spinner',
    english: cls === 1 ? 'phonics' : cls <= 3 ? 'prepositions' : 'grammar',
    maths: cls === 1 ? 'numberline' : cls <= 3 ? 'tables' : cls === 4 ? 'fractions' : '3d',
  }[subject];
  const practiceTab = 'garden';
  return [
    { id: 'learn', emoji: '🌱', titleEn: 'Learn', titleTe: 'నేర్చుకో', tab: 'syllabus',
      descEn: `See the ideas first: ${topics.join(' · ')}`, descTe: 'ముందుగా పాఠం చూడండి' },
    { id: 'practice', emoji: '✏️', titleEn: 'Practice', titleTe: 'అభ్యాసం', tab: practiceTab,
      descEn: 'Practice Garden: poems, word play and money maths for your class, with sound.', descTe: 'అభ్యాస తోటలో ఆడుతూ ప్రయత్నించండి' },
    { id: 'play', emoji: '🎮', titleEn: 'Play & Explore', titleTe: 'ఆడుతూ నేర్చుకో', tab: playTab,
      descEn: 'Drag, spin, hop and discover in the animated lab.', descTe: 'యానిమేషన్ ల్యాబ్‌లో ఆడుతూ కనుగొనండి' },
    { id: 'quiz', emoji: '🏆', titleEn: 'Star Quiz', titleTe: 'నక్షత్ర క్విజ్', tab: 'quiz',
      descEn: 'Answer 5 friendly questions and earn stars.', descTe: '5 ప్రశ్నలకు జవాబిచ్చి నక్షత్రాలు గెలవండి' },
    { id: 'star', emoji: '⭐', titleEn: 'Star & Badge', titleTe: 'నక్షత్రం & బ్యాడ్జ్', tab: 'passport',
      descEn: 'Collect your star and see your sticker passport.', descTe: 'మీ నక్షత్రం, స్టిక్కర్ పాస్‌పోర్ట్ చూడండి' },
  ];
}

export function pathProgressPct(subject, cls) {
  const done = getPathDone(subject, cls);
  return Math.round((done.length / pathNodes(subject, cls).length) * 100);
}

export function pathCardsHTML(cls) {
  return `
    <section class="section" id="paths-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2><span class="lang-en">Your Adventure Paths</span>
            <span class="lang-te te">మీ సాహస మార్గాలు</span></h2>
            <p>Follow the stepping stones: Learn → Practice → Play → Quiz → Star. One subject, one happy path.</p>
          </div>
        </div>
        <div class="path-grid">
          ${SUBJECTS.map((id) => {
            const meta = SUBJECT_META[id];
            const pct = pathProgressPct(id, cls);
            const done = getPathDone(id, cls).length;
            return `
              <button type="button" class="path-card" data-open-path="${id}" aria-label="Open ${meta.titleEn} adventure path">
                <img src="${meta.image}" alt="" loading="lazy" decoding="async"/>
                <div class="path-card-body">
                  <h3>${SUBJECT_EMOJI[id]} ${meta.titleEn} <span class="te">${meta.titleTe}</span></h3>
                  <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${meta.titleEn} path progress">
                    <div class="progress-fill ${id}" style="width:${pct}%"></div>
                  </div>
                  <p><strong>${done} of 5</strong> stepping stones done · Class ${cls}</p>
                  <span class="subject-card-cta" style="color:var(--${id}-dark);">${pct === 100 ? 'Path complete! Play again →' : 'Walk this path →'}</span>
                </div>
              </button>`;
          }).join('')}
        </div>
      </div>
    </section>`;
}

export function bindPathCards(root, { openPath }) {
  root.querySelectorAll('[data-open-path]').forEach((btn) => {
    btn.addEventListener('click', () => { playTap(); openPath(btn.dataset.openPath); });
  });
}

export function renderPathView(container, { subject, openSubject, openPassport, goHome, openPath, setClass, openCertificate }) {
  const st = getState();
  const cls = st.activeClass;
  const meta = SUBJECT_META[subject];
  const nodes = pathNodes(subject, cls);
  const done = getPathDone(subject, cls);
  const nextIdx = nodes.findIndex((n) => !done.includes(n.id));

  container.innerHTML = `
    <div class="container">
      <div class="workspace-bar no-print">
        <div class="workspace-breadcrumb">
          <button type="button" class="btn btn-soft btn-sm" id="path-home-btn">← Home</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;" role="group" aria-label="Choose class">
            ${CLASSES.map((c) => `<button type="button" class="btn btn-sm ${c.num === cls ? 'btn-primary' : 'btn-soft'}" data-path-class="${c.num}">C${c.num}</button>`).join('')}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${SUBJECTS.filter((s) => s !== subject).map((s) =>
            `<button type="button" class="btn btn-soft btn-sm" data-path-switch="${s}">${SUBJECT_EMOJI[s]} ${SUBJECT_META[s].titleEn} Path</button>`).join('')}
        </div>
      </div>

      <div class="workspace-banner ${subject}">
        <div>
          <h1>${SUBJECT_EMOJI[subject]} ${meta.titleEn} <span class="te">(${meta.titleTe})</span> Adventure Path — Class ${cls}</h1>
          <p style="color:var(--ink-secondary);max-width:60ch;">
            Walk the stepping stones in order. Finish one stone to unlock the next.
            <span class="te">ఒక్కో అడుగు పూర్తి చేస్తే తదుపరి అడుగు తెరుచుకుంటుంది.</span>
          </p>
          <div class="progress-track" style="margin-top:12px;max-width:420px;" role="progressbar"
               aria-valuenow="${pathProgressPct(subject, cls)}" aria-valuemin="0" aria-valuemax="100" aria-label="Path progress">
            <div class="progress-fill ${subject}" style="width:${pathProgressPct(subject, cls)}%"></div>
          </div>
          <p style="font-weight:800;margin-top:6px;">${done.length} of ${nodes.length} stones done ${done.length === nodes.length ? '🎉 Path complete!' : ''}</p>
          ${done.length === nodes.length && openCertificate ? '<button type="button" class="btn btn-primary" id="path-cert-btn" style="margin-top:10px;min-height:52px;">🎓 Print My Certificate</button>' : ''}
        </div>
        <img src="${meta.image}" alt="" loading="lazy" decoding="async"/>
      </div>

      <div class="adventure-map" aria-label="${meta.titleEn} learning path">
        ${nodes.map((node, i) => {
          const isDone = done.includes(node.id);
          const isNext = i === nextIdx;
          const locked = !isDone && !isNext;
          return `
            <div class="path-node ${isDone ? 'done' : ''} ${isNext ? 'next' : ''} ${locked ? 'locked' : ''}">
              <div class="path-node-dot" aria-hidden="true">${isDone ? '✅' : locked ? '🔒' : node.emoji}</div>
              <div class="path-node-card">
                <h3>Step ${i + 1}: ${node.titleEn} <span class="te">· ${node.titleTe}</span></h3>
                <p><span class="lang-en">${esc(node.descEn)}</span> <span class="lang-te te">${esc(node.descTe)}</span></p>
                <div class="path-node-actions">
                  <button type="button" class="btn btn-${subject} btn-sm" data-node-open="${node.id}" ${locked ? 'disabled aria-disabled="true"' : ''}>
                    ${locked ? 'Finish the step before' : isDone ? 'Play again' : 'Start this step'} →
                  </button>
                  ${!isDone && !locked ? `<button type="button" class="btn btn-soft btn-sm" data-node-done="${node.id}">✔ Mark done</button>` : ''}
                  <button type="button" class="btn btn-soft btn-sm" data-node-listen="${node.id}" aria-label="Listen to step ${i + 1} instructions">🔊 Listen</button>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;

  container.querySelector('#path-home-btn').addEventListener('click', () => { playTap(); goHome(); });
  const pathCertBtn = container.querySelector('#path-cert-btn');
  if (pathCertBtn) pathCertBtn.addEventListener('click', () => { playTap(); openCertificate(); });
  container.querySelectorAll('[data-path-class]').forEach((btn) => {
    btn.addEventListener('click', () => { playTap(); setClass(btn.dataset.pathClass); });
  });
  container.querySelectorAll('[data-path-switch]').forEach((btn) => {
    btn.addEventListener('click', () => { playTap(); openPath(btn.dataset.pathSwitch); });
  });
  container.querySelectorAll('[data-node-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const node = nodes.find((n) => n.id === btn.dataset.nodeOpen);
      playTap();
      if (!node) return;
      if (node.tab === 'passport') {
        if (completePathNode(subject, cls, node.id)) { awardStars(2, `${subject}-path`); launchConfetti(60); }
        openPassport();
        return;
      }
      openSubject(subject, node.tab);
    });
  });
  container.querySelectorAll('[data-node-done]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (completePathNode(subject, cls, btn.dataset.nodeDone)) {
        playSuccess();
        launchConfetti(36);
        awardStars(1, `${subject}-path`);
      }
      renderPathView(container, { subject, openSubject, openPassport, goHome, openPath, setClass, openCertificate });
    });
  });
  container.querySelectorAll('[data-node-listen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const node = nodes.find((n) => n.id === btn.dataset.nodeListen);
      if (node) speak(`${node.titleEn}. ${node.descEn}`, 'en-IN');
    });
  });
}

// ---------------------------------------------------------------------------
// 3. Daily 5-minute mission
// ---------------------------------------------------------------------------
const DAILY_TELUGU = [
  { q: '“అమ్మ” అంటే ఏమిటి? What does అమ్మ mean?', options: ['Mother', 'Father', 'House'], answer: 0, hint: 'అమ్మ = Mother 👩' },
  { q: 'Which letter says “aa” as in ఆవు (cow)?', options: ['అ', 'ఆ', 'ఇ'], answer: 1, hint: 'ఆవు starts with ఆ 🐄' },
  { q: '“ఇల్లు” means…?', options: ['Elephant', 'Water', 'House'], answer: 2, hint: 'ఇల్లు = House 🏠' },
  { q: 'క + ా = ?', options: ['కి', 'కా', 'కు'], answer: 1, hint: 'క + ా = కా 🌀' },
  { q: 'Which word means Sun?', options: ['సూర్యుడు', 'చందమామ', 'నక్షత్రం'], answer: 0, hint: 'సూర్యుడు = Sun ☀️' },
  { q: '“పుస్తకం” means…?', options: ['Pen', 'Book', 'Bag'], answer: 1, hint: 'పుస్తకం = Book 📚' },
  { q: 'ఏనుగు is which animal?', options: ['Horse', 'Elephant', 'Rabbit'], answer: 1, hint: 'ఏనుగు = Elephant 🐘' },
];
const DAILY_ENGLISH = [
  { q: 'C + A + T makes which word?', options: ['CAT', 'CAR', 'CUP'], answer: 0, hint: 'C-A-T = CAT 🐈' },
  { q: 'Which word is an action word?', options: ['Table', 'Jump', 'Happy'], answer: 1, hint: 'Jump is something you do!' },
  { q: 'The cat is ___ the box. (inside)', options: ['on', 'in', 'under'], answer: 1, hint: 'Inside = in 📦' },
  { q: 'Plural of “mango” is…?', options: ['mangos', 'mangoes', 'mango'], answer: 1, hint: 'One mango, many mangoes 🥭' },
  { q: 'Which letter comes after M?', options: ['L', 'N', 'O'], answer: 1, hint: '…L, M, N, O…' },
  { q: '“Yesterday I ___ to school.”', options: ['go', 'went', 'goes'], answer: 1, hint: 'Yesterday = past = went' },
  { q: 'Opposite of “big” is…?', options: ['tall', 'small', 'fast'], answer: 1, hint: 'Big ↔ small' },
];

function dailyTasks(cls) {
  const seed = [...todayKey()].reduce((a, c) => a + c.charCodeAt(0), 0);
  const telugu = DAILY_TELUGU[seed % DAILY_TELUGU.length];
  const english = DAILY_ENGLISH[(seed + 3) % DAILY_ENGLISH.length];
  const a = 2 + ((seed * 7) % (4 + cls * 3));
  const b = 1 + ((seed * 5) % (3 + cls * 2));
  const maths = cls <= 2
    ? { q: `🐸 The frog is at ${a} and hops ${b} steps forward. Where does it land?`,
        options: [String(a + b - 1), String(a + b), String(a + b + 2)], answer: 1,
        hint: `${a} + ${b} = ${a + b}` }
    : { q: `🥭 ${a} rows with ${b} mangoes in each row. How many mangoes?`,
        options: [String(a * b - a), String(a * b), String(a * b + b)], answer: 1,
        hint: `${a} × ${b} = ${a * b}` };
  return [
    { id: 'telugu', ...telugu },
    { id: 'english', ...english },
    { id: 'maths', ...maths },
  ];
}

export function dailyMissionHTML(cls) {
  const daily = getDaily();
  const tasks = dailyTasks(cls);
  const allDone = tasks.every((t) => daily.done.includes(t.id));
  return `
    <section class="section" id="daily-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2><span class="lang-en">🌞 Today's 5-Minute Mission</span>
            <span class="lang-te te">నేటి 5 నిమిషాల మిషన్</span></h2>
            <p>Three tiny tasks — one Telugu, one English, one Maths. Finish all three for a sticker and stars!</p>
          </div>
          <div class="daily-meta" aria-label="Daily mission progress">
            <span>🔥 Streak: ${daily.streak || 0} day${daily.streak === 1 ? '' : 's'}</span>
            <span>🏅 Stickers: ${daily.stickers || 0}</span>
            <span>${daily.done.length}/3 done</span>
          </div>
        </div>
        ${allDone ? `<p style="font-weight:800;font-size:1.1rem;margin-bottom:14px;">🎉 Mission complete for today! Come back tomorrow for a new one. <span class="te">అద్భుతం!</span></p>` : ''}
        <div class="daily-grid">
          ${tasks.map((t) => {
            const meta = SUBJECT_META[t.id];
            const done = daily.done.includes(t.id);
            return `
              <article class="daily-card ${t.id} ${done ? 'done' : ''}" data-daily-card="${t.id}">
                <h3>${SUBJECT_EMOJI[t.id]} ${meta.titleEn} <span class="te">${meta.titleTe}</span>
                  <span aria-label="${done ? 'completed' : 'not completed'}">${done ? '✅' : '⏳'}</span></h3>
                <p class="daily-q">${esc(t.q)}</p>
                <button type="button" class="btn btn-soft btn-sm listen-btn" data-daily-listen="${t.id}" aria-label="Listen to the ${meta.titleEn} question">🔊 Listen</button>
                <div class="daily-opts" role="group" aria-label="${meta.titleEn} answer choices">
                  ${t.options.map((opt, i) => `
                    <button type="button" class="daily-opt ${done && i === t.answer ? 'correct' : ''}"
                      data-daily-opt="${t.id}:${i}" ${done ? 'disabled' : ''}>${esc(opt)}</button>`).join('')}
                </div>
                <p class="daily-feedback" data-daily-feedback="${t.id}" aria-live="polite">${done ? `⭐ ${esc(t.hint)}` : ''}</p>
              </article>`;
          }).join('')}
        </div>
      </div>
    </section>`;
}

export function bindDailyMission(root, { cls, rerender }) {
  const tasks = dailyTasks(cls);
  root.querySelectorAll('[data-daily-listen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = tasks.find((x) => x.id === btn.dataset.dailyListen);
      if (t) speak(t.q.replace(/[“”]/g, ''), t.id === 'telugu' ? 'te-IN' : 'en-IN');
    });
  });
  root.querySelectorAll('[data-daily-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [id, idxRaw] = btn.dataset.dailyOpt.split(':');
      const t = tasks.find((x) => x.id === id);
      const fb = root.querySelector(`[data-daily-feedback="${id}"]`);
      if (!t || !fb) return;
      if (Number(idxRaw) === t.answer) {
        btn.classList.add('correct');
        playSuccess();
        launchConfetti(30);
        const { allDone, rewarded } = completeDailyTask(id);
        fb.textContent = `🎉 Correct! ${t.hint}`;
        if (allDone && rewarded) {
          awardStars(3, 'daily-mission');
          playFanfare();
          launchConfetti(90);
          fb.textContent += ' Mission complete: +3 stars and a sticker! 🏅';
        }
        setTimeout(rerender, 1100);
      } else {
        btn.classList.add('wrong');
        playGentleWrong();
        fb.textContent = 'Good try! Listen again and pick another answer. 💪';
      }
    });
  });
}

// ---------------------------------------------------------------------------
// 4. Parent / teacher corner
// ---------------------------------------------------------------------------
const BY_CLASS = { telugu: TELUGU_BY_CLASS, english: ENGLISH_BY_CLASS, maths: MATHS_BY_CLASS };
const QUIZ_BANK = { telugu: TELUGU_QUIZ, english: ENGLISH_QUIZ, maths: MATHS_QUIZ };

function worksheetHTML(cls, subject) {
  const meta = SUBJECT_META[subject];
  const data = BY_CLASS[subject][cls] || BY_CLASS[subject][1];
  const questions = QUIZ_BANK[subject].filter((q) => q.minClass <= cls).slice(0, 5);
  const trace = subject === 'telugu' ? 'అ ఆ ఇ ఈ ఉ ఊ ఎ ఏ' : subject === 'english' ? 'A B C D E F G' : '1 2 3 4 5 6 7';
  return `
    <div class="worksheet" id="worksheet">
      <h2>🦉 Medhavyoma Worksheet</h2>
      <p class="ws-sub">Class ${cls} · ${meta.titleEn} (${meta.titleTe}) · Name: ____________ · Date: ____________</p>
      <p><strong>Topics:</strong> ${(meta.preview[cls] || []).map(esc).join(' · ')}</p>
      <p style="margin-top:14px;"><strong>1. Trace the letters / numbers:</strong></p>
      <p class="ws-trace" aria-hidden="true">${trace}</p>
      <div class="ws-line"></div><div class="ws-line"></div>
      <p style="margin-top:16px;"><strong>2. Say each pair aloud, then write your favourite:</strong></p>
      <p style="font-size:1.1rem;">${(data.pairs || []).slice(0, 6).map((p) => `${esc(p.left)} — ${esc(p.right)}`).join(' &nbsp;·&nbsp; ')}</p>
      <div class="ws-line"></div>
      <p style="margin-top:16px;"><strong>3. Answer the questions:</strong></p>
      <ol>
        ${questions.map((q) => `<li>${esc(q.qEn)}<br/><span class="te">${esc(q.qTe)}</span>
          <br/>${q.options.map((o, i) => `${'ABCD'[i]}) ${esc(o)}`).join(' &nbsp; ')}
          <div class="ws-line"></div></li>`).join('')}
      </ol>
      <p style="margin-top:16px;">🌟 Finished? Colour a star for every question you tried: ☆ ☆ ☆ ☆ ☆</p>
    </div>`;
}

export function renderParentView(container, { goHome, openPassport, setClass, openCertificate }) {
  const st = getState();
  const daily = getDaily();
  let wsClass = st.activeClass;
  let wsSubject = 'telugu';

  function render() {
    const s = getState();
    container.innerHTML = `
      <div class="container">
        <div class="workspace-bar no-print">
          <button type="button" class="btn btn-soft btn-sm" id="parent-home-btn">← Home</button>
          <button type="button" class="btn btn-soft btn-sm" id="parent-passport-btn">⭐ Sticker Passport</button>
          ${openCertificate ? '<button type="button" class="btn btn-primary btn-sm" id="parent-cert-btn">🎓 Child\'s Certificate</button>' : ''}
        </div>
        <div class="workspace-banner english no-print">
          <div>
            <h1>👨‍👩‍👧 Parent &amp; Teacher Corner</h1>
            <p style="color:var(--ink-secondary);max-width:62ch;">
              See what Medhavyoma covers, how your child is progressing on this device,
              and print a worksheet. No account, no tracking — progress never leaves this browser.
            </p>
          </div>
          <img src="assets/images/mascot-owl.jpg" alt="" loading="lazy" decoding="async"/>
        </div>

        <div class="parent-grid no-print">
          <article class="parent-card">
            <h3>📈 Child's progress (this device)</h3>
            <div class="stat-row"><span>Current class</span><span>Class ${s.activeClass}</span></div>
            <div class="stat-row"><span>Stars collected</span><span>⭐ ${s.stars}</span></div>
            <div class="stat-row"><span>Badges earned</span><span>${s.badges.length} / ${BADGE_DEFS.length}</span></div>
            <div class="stat-row"><span>Daily mission streak</span><span>🔥 ${daily.streak || 0} days</span></div>
            <div class="stat-row"><span>Daily stickers</span><span>🏅 ${daily.stickers || 0}</span></div>
            <div class="stat-row"><span>Revision Basket</span><span>🧺 ${(s.reviewQueue || []).length} to revise · ${s.masteredCount || 0} mastered</span></div>
            ${SUBJECTS.map((id) => `
              <div class="stat-row"><span>${SUBJECT_META[id].titleEn} path (Class ${s.activeClass})</span>
              <span>${getPathDone(id, s.activeClass).length}/5 stones</span></div>`).join('')}
          </article>

          <article class="parent-card">
            <h3>⏰ Screen-time friendly rhythm</h3>
            <ul>
              <li><strong>5 minutes:</strong> today's daily mission.</li>
              <li><strong>10–15 minutes:</strong> one adventure-path stone (Learn or Play).</li>
              <li><strong>Then a break:</strong> stretch, drink water, look far away.</li>
              <li>End with a story read aloud together — screens off after the moral.</li>
              <li>Short daily practice beats one long weekly session.</li>
            </ul>
          </article>

          <article class="parent-card">
            <h3>🔒 Privacy &amp; safety</h3>
            <ul>
              <li>No login, no ads, no chat, no external links for children.</li>
              <li>Stars, badges and progress are stored only in this browser (localStorage).</li>
              <li>Works offline after the first visit (installable PWA).</li>
              <li>Audio uses your device's built-in voices; nothing is recorded.</li>
            </ul>
          </article>
        </div>

        <section class="section no-print">
          <div class="section-head"><div>
            <h2>📚 Syllabus coverage — Classes 1–5</h2>
            <p>Aligned with AP/Telangana SCERT &amp; NCERT primary foundations. Full guide: docs/SYLLABUS.md in the repository.</p>
          </div></div>
          <div class="table-scroll">
            <table class="syllabus-table">
              <thead><tr><th>Class</th><th>🪔 Telugu</th><th>📖 English</th><th>🐸 Maths</th></tr></thead>
              <tbody>
                ${CLASSES.map((c) => `
                  <tr>
                    <th>Class ${c.num}<br/><small>${c.themeEn} · ${c.ageEn}</small></th>
                    ${SUBJECTS.map((id) => `<td>${(SUBJECT_META[id].preview[c.num] || []).map(esc).join('<br/>')}
                      <br/><small>${(BY_CLASS[id][c.num]?.lessons || []).length} guided lessons</small></td>`).join('')}
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="section">
          <div class="section-head no-print"><div>
            <h2>🖨️ Printable worksheet</h2>
            <p>Choose a class and subject, then print or save as PDF.</p>
          </div></div>
          <div class="worksheet-controls no-print">
            <label>Class
              <select id="ws-class" aria-label="Worksheet class">
                ${CLASSES.map((c) => `<option value="${c.num}" ${c.num === wsClass ? 'selected' : ''}>Class ${c.num}</option>`).join('')}
              </select>
            </label>
            <label>Subject
              <select id="ws-subject" aria-label="Worksheet subject">
                ${SUBJECTS.map((id) => `<option value="${id}" ${id === wsSubject ? 'selected' : ''}>${SUBJECT_META[id].titleEn}</option>`).join('')}
              </select>
            </label>
            <button type="button" class="btn btn-primary" id="ws-print">🖨️ Print worksheet</button>
            <button type="button" class="btn btn-soft" id="ws-use-class">Use Class ${wsClass} in the app</button>
          </div>
          <div id="ws-mount">${worksheetHTML(wsClass, wsSubject)}</div>
        </section>
      </div>`;

    container.querySelector('#parent-home-btn').addEventListener('click', () => { playTap(); goHome(); });
    container.querySelector('#parent-passport-btn').addEventListener('click', () => { playTap(); openPassport(); });
    const parentCertBtn = container.querySelector('#parent-cert-btn');
    if (parentCertBtn) parentCertBtn.addEventListener('click', () => { playTap(); openCertificate(); });
    container.querySelector('#ws-class').addEventListener('change', (e) => { wsClass = Number(e.target.value); render(); });
    container.querySelector('#ws-subject').addEventListener('change', (e) => { wsSubject = e.target.value; render(); });
    container.querySelector('#ws-print').addEventListener('click', () => { playTap(); window.print(); });
    container.querySelector('#ws-use-class').addEventListener('click', () => { playTap(); setClass(wsClass); render(); });
  }
  render();
}

export function parentBannerHTML() {
  return `
    <section class="section">
      <div class="container">
        <div class="parent-banner">
          <div>
            <h2>👨‍👩‍👧 Parent &amp; Teacher Corner</h2>
            <p style="color:var(--ink-secondary);font-weight:600;">Syllabus coverage, your child's progress, printable worksheets and screen-time guidance.</p>
          </div>
          <button type="button" class="btn btn-english" id="parent-corner-btn">Open Parent Corner →</button>
        </div>
      </div>
    </section>`;
}

export function bindParentBanner(root, { openParents }) {
  const btn = root.querySelector('#parent-corner-btn');
  if (btn) btn.addEventListener('click', () => { playTap(); openParents(); });
}
