// ============================================================================
// Medhavyoma — Practice layer
// Practice Garden (class-aware mini-lessons filling syllabus gaps: Telugu
// poems & word play, English word building, Maths money/sharing/measures),
// Revision Basket (spaced practice for missed quiz questions), topic search,
// and a printable certificate. All progress stays in localStorage.
// ============================================================================

import { CLASSES, SUBJECT_META, MORAL_STORIES } from './data/syllabus.js';
import { TELUGU_BY_CLASS } from './data/telugu.js';
import { ENGLISH_BY_CLASS } from './data/english.js';
import { MATHS_BY_CLASS } from './data/maths.js';
import {
  getState, getReviewQueue, masterReviewQuestion, setChildName,
  awardStars, getPathDone,
} from './state.js';
import { speak, playTap, playSuccess, playGentleWrong, playFanfare } from './audio.js';
import { launchConfetti } from './confetti.js';

const SUBJECT_EMOJI = { telugu: '🪔', english: '📖', maths: '🐸' };
const BY_CLASS = { telugu: TELUGU_BY_CLASS, english: ENGLISH_BY_CLASS, maths: MATHS_BY_CLASS };

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------------------
// 1. Practice Garden content — one set per subject per class.
// Each item: prompt (bilingual), optional visual, options, answer, why.
// ---------------------------------------------------------------------------
const GARDEN = {
  telugu: {
    titleEn: 'Telugu Word & Poem Garden', titleTe: 'తెలుగు పదాలు & పద్యాల తోట',
    sets: {
      1: [
        { visual: '🐄', qEn: 'Which word means Cow?', qTe: 'ఆవు అంటే ఏ పదం?', options: ['ఆవు', 'ఇల్లు', 'ఏనుగు'], answer: 0, why: 'ఆ – ఆవు 🐄', speakTe: 'ఆవు' },
        { visual: '🌙', qEn: 'చందమామ means…?', qTe: 'చందమామ అంటే?', options: ['Sun', 'Moon', 'Star'], answer: 1, why: 'చందమామ = Moon 🌙', speakTe: 'చందమామ' },
        { visual: '🏠', qEn: 'Which letter starts ఇల్లు (House)?', qTe: 'ఇల్లు ఏ అచ్చుతో మొదలవుతుంది?', options: ['అ', 'ఇ', 'ఉ'], answer: 1, why: 'ఇ – ఇల్లు 🏠', speakTe: 'ఇల్లు' },
      ],
      2: [
        { visual: '🌀', qEn: 'క + ి = ?', qTe: 'క + ి కలిస్తే?', options: ['కా', 'కి', 'కు'], answer: 1, why: 'క + ి = కి', speakTe: 'కి' },
        { visual: '⛵', qEn: 'పడవ means…?', qTe: 'పడవ అంటే?', options: ['Boat', 'Slate', 'Room'], answer: 0, why: 'పడవ = Boat ⛵', speakTe: 'పడవ' },
        { visual: '✍️', qEn: 'Which is a simple sentence?', qTe: 'సరళ వాక్యం ఏది?', options: ['రవి పాట పాడాడు.', 'పాట రవి.', 'పాడాడు రవి పాట పాట.'], answer: 0, why: 'రవి పాట పాడాడు = Ravi sang a song.', speakTe: 'రవి పాట పాడాడు' },
      ],
      3: [
        { visual: '📚', qEn: 'Plural of పుస్తకం is…?', qTe: 'పుస్తకం బహువచనం?', options: ['పుస్తకాలు', 'పుస్తకము', 'పుస్తకి'], answer: 0, why: 'పుస్తకం → పుస్తకాలు', speakTe: 'పుస్తకాలు' },
        { visual: '🐈', qEn: 'Which ottu is in పిల్లి?', qTe: 'పిల్లిలో ఒత్తు ఏది?', options: ['ల్ల', 'మ్మ', 'క్క'], answer: 0, why: 'ల కింద ల = ల్ల', speakTe: 'పిల్లి' },
        { visual: '🌳', qEn: 'చెట్టు → many trees is…?', qTe: 'చెట్టు బహువచనం?', options: ['చెట్టులు', 'చెట్లు', 'చెట్టు'], answer: 1, why: 'చెట్టు → చెట్లు 🌳', speakTe: 'చెట్లు' },
      ],
      4: [
        { visual: '📜', poem: 'అప్పిచ్చువాడు వైద్యుడు, నెప్పుడు నెడతెగక పారు నేరును, ద్విజుడున్ జొప్పడిన యూర నుండుము, చొప్పడకున్నట్టి యూరు చొరకుము సుమతీ!',
          qEn: 'This Sumati verse teaches us to live in a village that has…?', qTe: 'ఈ సుమతి పద్యం ఏ ఊరిలో ఉండమని చెబుతుంది?',
          options: ['A lender, a doctor and flowing water', 'Only big houses', 'No people at all'], answer: 0,
          why: 'అప్పిచ్చువాడు (lender), వైద్యుడు (doctor), పారు నేరు (flowing water) ఉన్న ఊరు మంచిది.',
          speakTe: 'అప్పిచ్చువాడు వైద్యుడు నెప్పుడు నెడతెగక పారు నేరును ద్విజుడున్ జొప్పడిన యూర నుండుము చొప్పడకున్నట్టి యూరు చొరకుము సుమతీ' },
        { visual: '🌙', qEn: 'Opposite of పగలు (day) is…?', qTe: 'పగలు వ్యతిరేక పదం?', options: ['రాత్రి', 'వెలుగు', 'సూర్యుడు'], answer: 0, why: 'పగలు × రాత్రి', speakTe: 'రాత్రి' },
        { visual: '☀️', qEn: 'A synonym for సూర్యుడు (Sun) is…?', qTe: 'సూర్యుడు సమానార్థకం?', options: ['చంద్రుడు', 'రవి', 'జలం'], answer: 1, why: 'సూర్యుడు = రవి ☀️', speakTe: 'రవి' },
      ],
      5: [
        { visual: '📜', poem: 'ఉప్పు కప్పురంబు నొక్కపోలిక నుండు, చూడ చూడ రుచుల జాడ వేరు; పురుషులందు పుణ్యపురుషులు వేరయా, విశ్వదాభిరామ వినుర వేమ!',
          qEn: 'Vemana compares salt and camphor to teach that…?', qTe: 'ఉప్పు, కప్పురం పోలికతో వేమన ఏమి చెప్పాడు?',
          options: ['People may look alike, but good people are different inside', 'Salt is sweet', 'Camphor is food'], answer: 0,
          why: 'ఉప్పు, కప్పురం చూడటానికి ఒకేలా ఉన్నా రుచి వేరు; మనుషుల్లో మంచివారు వేరు.',
          speakTe: 'ఉప్పు కప్పురంబు నొక్కపోలిక నుండు చూడ చూడ రుచుల జాడ వేరు పురుషులందు పుణ్యపురుషులు వేరయా విశ్వదాభిరామ వినుర వేమ' },
        { visual: '📜', poem: 'అల్పుడెపుడు బలుకు నాడంబరముగాను, సజ్జనుండు బలుకు చల్లగాను; కంచు మోగునట్లు కనకంబు మోగునా, విశ్వదాభిరామ వినుర వేమ!',
          qEn: 'In this Vemana verse, a good person speaks…?', qTe: 'ఈ వేమన పద్యంలో సజ్జనుడు ఎలా మాట్లాడతాడు?',
          options: ['Loudly with show-off', 'Gently and calmly', 'Never at all'], answer: 1,
          why: 'సజ్జనుండు బలుకు చల్లగాను — a good person speaks gently.',
          speakTe: 'అల్పుడెపుడు బలుకు నాడంబరముగాను సజ్జనుండు బలుకు చల్లగాను కంచు మోగునట్లు కనకంబు మోగునా విశ్వదాభిరామ వినుర వేమ' },
        { visual: '✍️', qEn: '“నేను రేపు వస్తాను” is which tense?', qTe: '“నేను రేపు వస్తాను” ఏ కాలం?', options: ['భూతకాలం (Past)', 'వర్తమానం (Present)', 'భవిష్యత్తు (Future)'], answer: 2, why: 'రేపు + వస్తాను = Future', speakTe: 'నేను రేపు వస్తాను' },
      ],
    },
  },
  english: {
    titleEn: 'English Word Garden', titleTe: 'ఇంగ్లీష్ పదాల తోట',
    sets: {
      1: [
        { visual: '🙏', qEn: '“___ morning!” (greeting)', qTe: 'శుభోదయం అనడానికి?', options: ['Good', 'Bad', 'Big'], answer: 0, why: 'Good morning! 🙏', speakEn: 'Good morning!' },
        { visual: '🥭', qEn: 'M is for…?', qTe: 'M అంటే?', options: ['Apple', 'Mango', 'Kite'], answer: 1, why: 'M is for Mango 🥭', speakEn: 'M is for Mango' },
        { visual: '😊', qEn: 'When someone helps you, say…?', qTe: 'సహాయం చేస్తే ఏమి చెబుతాం?', options: ['Sorry', 'Thank you', 'Goodbye'], answer: 1, why: 'Thank you = ధన్యవాదాలు', speakEn: 'Thank you' },
      ],
      2: [
        { visual: '🦘', qEn: 'Which is an action word (verb)?', qTe: 'క్రియ ఏది?', options: ['Table', 'Jump', 'Blue'], answer: 1, why: 'Jump is something you DO!', speakEn: 'Jump' },
        { visual: '📦', qEn: 'One box, many…?', qTe: 'Box బహువచనం?', options: ['Boxs', 'Boxes', 'Box'], answer: 1, why: 'Box → Boxes', speakEn: 'Boxes' },
        { visual: '🏫', qEn: 'Which is a naming word (noun)?', qTe: 'నామవాచకం ఏది?', options: ['School', 'Run', 'Fast'], answer: 0, why: 'School names a place.', speakEn: 'School' },
      ],
      3: [
        { visual: '☂️', qEn: '“___ umbrella” — choose a / an / the', qTe: 'సరైన ఆర్టికల్ ఎంచుకోండి', options: ['a', 'an', 'the'], answer: 1, why: 'an umbrella (vowel sound)', speakEn: 'an umbrella' },
        { visual: '🥭', qEn: 'In “the sweet mango”, the describing word is…?', qTe: 'విశేషణం ఏది?', options: ['the', 'sweet', 'mango'], answer: 1, why: 'Sweet describes the mango.', speakEn: 'the sweet mango' },
        { visual: '🐈', qEn: 'The cat is ___ the box. (inside)', qTe: 'పిల్లి పెట్టె లోపల ఉంది', options: ['on', 'in', 'under'], answer: 1, why: 'Inside = in 📦', speakEn: 'The cat is in the box.' },
      ],
      4: [
        { visual: '🔗', qEn: '“It rained, ___ I stayed home.”', qTe: 'సరైన కలుపు పదం?', options: ['and', 'so', 'but'], answer: 1, why: 'Rain is the reason → so', speakEn: 'It rained, so I stayed home.' },
        { visual: '😊', qEn: 'A synonym for “happy” is…?', qTe: 'Happy సమానార్థకం?', options: ['Sad', 'Joyful', 'Angry'], answer: 1, why: 'Happy = Joyful 😊', speakEn: 'Joyful' },
        { visual: '⏩', qEn: '“Tomorrow I ___ visit grandma.”', qTe: 'రేపు అంటే భవిష్యత్తు', options: ['visited', 'will visit', 'visits'], answer: 1, why: 'Tomorrow → will visit', speakEn: 'Tomorrow I will visit grandma.' },
      ],
      5: [
        { visual: '🍰', qEn: '“A piece of cake” means…?', qTe: 'ఈ జాతీయం అర్థం?', options: ['Very hard', 'Very easy', 'Very sweet'], answer: 1, why: 'A piece of cake = very easy 🍰', speakEn: 'A piece of cake means very easy.' },
        { visual: '🦊', qEn: 'In “The fox ran quickly”, “quickly” is a…?', qTe: 'Quickly ఏ భాషా భాగం?', options: ['Noun', 'Adverb', 'Pronoun'], answer: 1, why: 'Quickly tells HOW it ran.', speakEn: 'The fox ran quickly.' },
        { visual: '🔄', qEn: 'Passive voice of “Raju reads a book” is…?', qTe: 'Passive voice ఏది?', options: ['A book is read by Raju.', 'Raju is reading.', 'A book reads Raju.'], answer: 0, why: 'Object moves to the front.', speakEn: 'A book is read by Raju.' },
      ],
    },
  },
  maths: {
    titleEn: 'Maths Money & Measures Garden', titleTe: 'గణితం డబ్బు & కొలతల తోట',
    sets: {
      1: [
        { visual: '🍎🍎🍎🍎🍎', qEn: 'Count the apples. How many?', qTe: 'ఆపిల్స్ లెక్కించండి', options: ['4', '5', '6'], answer: 1, why: '1, 2, 3, 4, 5 apples 🍎', speakEn: 'Count the apples. How many?' },
        { visual: '🐸 3 → +4', qEn: 'The frog hops from 3, forward 4. It lands on…?', qTe: 'కప్ప 3 నుండి 4 గెంతులు', options: ['6', '7', '8'], answer: 1, why: '3 + 4 = 7 🐸', speakEn: 'Three plus four equals seven.' },
        { visual: '🔺', qEn: 'A triangle has how many sides?', qTe: 'త్రిభుజానికి భుజాలు?', options: ['2', '3', '4'], answer: 1, why: 'Tri means 3!', speakEn: 'A triangle has three sides.' },
      ],
      2: [
        { visual: '₹10 + ₹5 + ₹2', qEn: 'How much money is this in total?', qTe: 'మొత్తం ఎంత డబ్బు?', options: ['₹15', '₹17', '₹20'], answer: 1, why: '10 + 5 + 2 = 17 rupees', speakEn: 'Ten plus five plus two equals seventeen rupees.' },
        { visual: '5, 10, 15, ?', qEn: 'Skip counting by 5s, next is…?', qTe: '5 చొప్పున తదుపరి సంఖ్య?', options: ['16', '20', '25'], answer: 1, why: '15 + 5 = 20', speakEn: 'Five, ten, fifteen, twenty.' },
        { visual: '🪙 ₹5 + ₹5', qEn: 'Two ₹5 coins make…?', qTe: 'రెండు ₹5 నాణేలు కలిస్తే?', options: ['₹10', '₹7', '₹25'], answer: 0, why: '5 + 5 = 10 rupees', speakEn: 'Five plus five equals ten rupees.' },
      ],
      3: [
        { visual: '🥭 12 ÷ 3', qEn: 'Share 12 mangoes equally among 3 friends. Each gets…?', qTe: '12 మామిడిపండ్లు 3 మందికి పంచితే?', options: ['3', '4', '6'], answer: 1, why: '12 ÷ 3 = 4 each', speakEn: 'Twelve divided by three equals four.' },
        { visual: '🕒 3:30', qEn: 'We read 3:30 as…?', qTe: '3:30 ఎలా చెబుతాం?', options: ['Three o’clock', 'Half past three', 'Four o’clock'], answer: 1, why: '30 minutes = half past', speakEn: 'Half past three.' },
        { visual: '4 rows × 6', qEn: '4 rows with 6 mangoes each. Total?', qTe: '4 వరుసలు, ప్రతి వరుసకు 6', options: ['20', '24', '28'], answer: 1, why: '4 × 6 = 24', speakEn: 'Four times six equals twenty-four.' },
      ],
      4: [
        { visual: '🍕 1/2 = ?/4', qEn: 'Which fraction equals one half?', qTe: '1/2 కు సమాన భిన్నం?', options: ['1/4', '2/4', '3/4'], answer: 1, why: '2 of 4 slices = half 🍕', speakEn: 'Two fourths equals one half.' },
        { visual: '🌱 4 m × 3 m', qEn: 'Area of a 4 m by 3 m garden bed?', qTe: 'తోట వైశాల్యం?', options: ['7 sq m', '12 sq m', '14 sq m'], answer: 1, why: 'Area = 4 × 3 = 12', speakEn: 'Four times three equals twelve square metres.' },
        { visual: '📐 90°', qEn: 'A 90 degree angle is called…?', qTe: '90° కోణం పేరు?', options: ['Acute', 'Right', 'Obtuse'], answer: 1, why: 'Like a book corner 📐', speakEn: 'A right angle.' },
      ],
      5: [
        { visual: '1/4 = ?%', qEn: 'One quarter as a percentage is…?', qTe: '1/4 శాతంలో?', options: ['14%', '25%', '50%'], answer: 1, why: '1/4 = 0.25 = 25%', speakEn: 'One quarter equals twenty-five percent.' },
        { visual: '🧊 Cube', qEn: 'A cube has how many faces?', qTe: 'ఘనానికి ముఖాలు?', options: ['4', '6', '8'], answer: 1, why: 'Cube: 6 faces, 12 edges, 8 vertices', speakEn: 'A cube has six faces.' },
        { visual: '🐸 LCM(3, 4)', qEn: 'Two frogs jump by 3 and by 4. First common landing?', qTe: '3, 4 క.సా.గు?', options: ['7', '12', '24'], answer: 1, why: 'LCM of 3 and 4 is 12', speakEn: 'The LCM of three and four is twelve.' },
      ],
    },
  },
};

export function renderPracticeGarden(container, subject) {
  const cls = getState().activeClass;
  const garden = GARDEN[subject];
  const items = garden.sets[cls] || garden.sets[1];
  let idx = 0;
  let score = 0;
  let answered = false;

  function render() {
    if (idx >= items.length) {
      playFanfare();
      launchConfetti(80);
      awardStars(Math.max(1, score), 'garden');
      container.innerHTML = `
        <div class="lab-panel anim-pop" style="text-align:center;">
          <div style="font-size:3.5rem;margin-bottom:8px;">🌻</div>
          <h2 style="font-size:1.9rem;margin-bottom:8px;">Garden Complete! / తోట పూర్తయింది!</h2>
          <p style="font-size:1.1rem;color:var(--ink-secondary);margin-bottom:16px;">
            Class ${cls} · ${esc(garden.titleEn)} — you scored <strong>${score} / ${items.length}</strong>
            and earned <strong>+${Math.max(1, score)} Stars ⭐</strong>!
          </p>
          <button type="button" class="btn btn-${subject}" id="garden-retry">🔄 Play Again</button>
        </div>`;
      container.querySelector('#garden-retry').addEventListener('click', () => {
        idx = 0; score = 0; answered = false; playTap(); render();
      });
      return;
    }
    const item = items[idx];
    const pct = Math.round((idx / items.length) * 100);
    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>🌻 ${esc(garden.titleEn)} <span class="te">· ${esc(garden.titleTe)}</span></h2>
            <p>Class ${cls} practice — listen, think, and tap your answer. Mistakes are welcome here!</p>
          </div>
        </div>
        <div class="quiz-box">
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.88rem;color:var(--ink-secondary);margin-bottom:8px;">
            <span>Question ${idx + 1} of ${items.length}</span>
            <span id="garden-score">Score: ${score} ⭐</span>
          </div>
          <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%;"></div></div>
          ${item.visual ? `<div class="garden-visual" aria-hidden="true">${esc(item.visual)}</div>` : ''}
          ${item.poem ? `<blockquote class="garden-poem te">${esc(item.poem)}</blockquote>` : ''}
          <div class="quiz-question">
            <div class="lang-en">${esc(item.qEn)}</div>
            <div class="lang-te te" style="font-size:1.2rem;color:var(--telugu-dark);margin-top:4px;">${esc(item.qTe)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-soft btn-sm" id="garden-listen-en" style="min-height:48px;">🔊 Listen English</button>
            <button type="button" class="btn btn-soft btn-sm" id="garden-listen-te" style="min-height:48px;">🔊 తెలుగులో వినండి</button>
          </div>
          <div class="quiz-options">
            ${item.options.map((opt, i) => `<button type="button" class="quiz-opt" data-garden-opt="${i}">${esc(opt)}</button>`).join('')}
          </div>
          <div id="garden-feedback" style="margin-top:16px;min-height:28px;font-weight:700;" aria-live="polite"></div>
        </div>
      </div>`;

    container.querySelector('#garden-listen-en').addEventListener('click', () => {
      speak(item.speakEn || item.qEn, 'en-IN');
    });
    container.querySelector('#garden-listen-te').addEventListener('click', () => {
      speak(item.speakTe || item.qTe, 'te-IN');
    });
    container.querySelectorAll('[data-garden-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const choice = Number(btn.dataset.gardenOpt);
        const fb = container.querySelector('#garden-feedback');
        container.querySelectorAll('[data-garden-opt]').forEach((b) => { b.disabled = true; });
        if (choice === item.answer) {
          score++;
          const scoreEl = container.querySelector('#garden-score');
          if (scoreEl) scoreEl.textContent = `Score: ${score} ⭐`;
          btn.classList.add('correct');
          playSuccess();
          launchConfetti(24);
          fb.innerHTML = `<span style="color:var(--maths-dark);">🎉 Correct! ${esc(item.why)}</span>
            <button type="button" class="btn btn-${subject} btn-sm" id="garden-next" style="margin-left:10px;">Next →</button>`;
        } else {
          btn.classList.add('wrong');
          container.querySelector(`[data-garden-opt="${item.answer}"]`).classList.add('correct');
          playGentleWrong();
          fb.innerHTML = `<span style="color:#9F1239;">Good try! ${esc(item.why)}</span>
            <button type="button" class="btn btn-primary btn-sm" id="garden-next" style="margin-left:10px;">Next →</button>`;
        }
        container.querySelector('#garden-next').addEventListener('click', () => {
          idx++; answered = false; playTap(); render();
        });
      });
    });
  }
  render();
}

// ---------------------------------------------------------------------------
// 2. Revision Basket — spaced practice for missed quiz questions
// ---------------------------------------------------------------------------
export function revisionBannerHTML() {
  const queue = getReviewQueue();
  const mastered = getState().masteredCount || 0;
  if (!queue.length && !mastered) return '';
  return `
    <section class="section" id="revision-section">
      <div class="container">
        <div class="revision-banner">
          <div>
            <h2>🧺 Revision Basket <span class="te">· పునశ్చరణ బుట్ట</span></h2>
            <p style="color:var(--ink-secondary);font-weight:600;">
              ${queue.length
                ? `${queue.length} question${queue.length === 1 ? '' : 's'} waiting for a second try — answer correctly to master ${queue.length === 1 ? 'it' : 'them'}!`
                : 'Basket empty — every missed question has been mastered. Wonderful!'}
              ${mastered ? ` · 🏅 ${mastered} mastered so far` : ''}
            </p>
          </div>
          ${queue.length ? '<button type="button" class="btn btn-primary" id="revision-open-btn">Revise Now →</button>' : ''}
        </div>
      </div>
    </section>`;
}

export function bindRevisionBanner(root, { openRevision }) {
  const btn = root.querySelector('#revision-open-btn');
  if (btn) btn.addEventListener('click', () => { playTap(); openRevision(); });
}

export function renderRevisionView(container, { goHome }) {
  let queue = shuffle(getReviewQueue());
  let idx = 0;
  let masteredNow = 0;
  let answered = false;

  function render() {
    if (!queue.length || idx >= queue.length) {
      const remaining = getReviewQueue().length;
      if (masteredNow) { playFanfare(); launchConfetti(70); }
      container.innerHTML = `
        <div class="container">
          <div class="lab-panel anim-pop" style="text-align:center;margin-top:24px;">
            <div style="font-size:3.5rem;margin-bottom:8px;">🧺</div>
            <h2 style="font-size:1.9rem;margin-bottom:8px;">Revision Done! / పునశ్చరణ పూర్తయింది!</h2>
            <p style="font-size:1.1rem;color:var(--ink-secondary);margin-bottom:16px;">
              You mastered <strong>${masteredNow}</strong> question${masteredNow === 1 ? '' : 's'} this time.
              ${remaining ? `${remaining} still in the basket for another day — that is how memory grows!` : 'Your basket is empty. Excellent memory!'}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              ${remaining ? '<button type="button" class="btn btn-primary" id="revision-again">🔄 Revise Again</button>' : ''}
              <button type="button" class="btn btn-soft" id="revision-home">← Home</button>
            </div>
          </div>
        </div>`;
      const again = container.querySelector('#revision-again');
      if (again) again.addEventListener('click', () => {
        queue = shuffle(getReviewQueue()); idx = 0; masteredNow = 0; answered = false; playTap(); render();
      });
      container.querySelector('#revision-home').addEventListener('click', () => { playTap(); goHome(); });
      return;
    }
    const item = queue[idx];
    const meta = SUBJECT_META[item.subject] || SUBJECT_META.english;
    container.innerHTML = `
      <div class="container">
        <div class="workspace-bar no-print">
          <button type="button" class="btn btn-soft btn-sm" id="revision-home-btn">← Home</button>
          <span style="font-weight:800;">🧺 Revision Basket · ${idx + 1} of ${queue.length}</span>
        </div>
        <div class="lab-panel anim-fade-up">
          <div class="quiz-box">
            <p style="font-weight:800;color:var(--ink-secondary);margin-bottom:8px;">
              ${SUBJECT_EMOJI[item.subject] || '⭐'} ${esc(meta.titleEn)} · Class ${item.minClass} · missed ${item.misses} time${item.misses === 1 ? '' : 's'} — you can do it now!
            </p>
            <div class="quiz-question">
              <div class="lang-en">${esc(item.qEn)}</div>
              <div class="lang-te te" style="font-size:1.2rem;color:var(--telugu-dark);margin-top:4px;">${esc(item.qTe)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
              <button type="button" class="btn btn-soft btn-sm" id="revision-listen-en" style="min-height:48px;">🔊 Listen English</button>
              <button type="button" class="btn btn-soft btn-sm" id="revision-listen-te" style="min-height:48px;">🔊 తెలుగులో వినండి</button>
            </div>
            <div class="quiz-options">
              ${item.options.map((opt, i) => `<button type="button" class="quiz-opt" data-revision-opt="${i}">${esc(opt)}</button>`).join('')}
            </div>
            <div id="revision-feedback" style="margin-top:16px;min-height:28px;font-weight:700;" aria-live="polite"></div>
          </div>
        </div>
      </div>`;

    container.querySelector('#revision-home-btn').addEventListener('click', () => { playTap(); goHome(); });
    container.querySelector('#revision-listen-en').addEventListener('click', () => speak(item.qEn, 'en-IN'));
    container.querySelector('#revision-listen-te').addEventListener('click', () => speak(item.qTe || item.qEn, 'te-IN'));
    container.querySelectorAll('[data-revision-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const choice = Number(btn.dataset.revisionOpt);
        const fb = container.querySelector('#revision-feedback');
        container.querySelectorAll('[data-revision-opt]').forEach((b) => { b.disabled = true; });
        if (choice === item.answer) {
          btn.classList.add('correct');
          playSuccess();
          launchConfetti(36);
          if (masterReviewQuestion(item.key)) {
            masteredNow++;
            awardStars(1, 'revision');
          }
          fb.innerHTML = `<span style="color:var(--maths-dark);">🎉 Mastered! ${esc(item.hint)}</span>
            <button type="button" class="btn btn-primary btn-sm" id="revision-next" style="margin-left:10px;">Next →</button>`;
        } else {
          btn.classList.add('wrong');
          container.querySelector(`[data-revision-opt="${item.answer}"]`).classList.add('correct');
          playGentleWrong();
          fb.innerHTML = `<span style="color:#9F1239;">Good try — it stays in your basket for tomorrow. Hint: ${esc(item.hint)}</span>
            <button type="button" class="btn btn-primary btn-sm" id="revision-next" style="margin-left:10px;">Next →</button>`;
        }
        container.querySelector('#revision-next').addEventListener('click', () => {
          idx++; answered = false; playTap(); render();
        });
      });
    });
  }
  render();
}

// ---------------------------------------------------------------------------
// 3. Topic search — find any lesson, lab or story by keyword (EN or Telugu)
// ---------------------------------------------------------------------------
const LAB_INDEX = [
  { subject: 'telugu', tab: 'cards', cls: 1, titleEn: 'Telugu Vowels & Consonants Flashcards', titleTe: 'అచ్చులు & హల్లులు', keywords: 'letters alphabet achulu hallulu అక్షరాలు' },
  { subject: 'telugu', tab: 'trace', cls: 1, titleEn: 'Digital Slate Tracing (పలక)', titleTe: 'పలకపై దిద్దడం', keywords: 'trace write slate chalk handwriting రాయడం' },
  { subject: 'telugu', tab: 'spinner', cls: 2, titleEn: 'Gunintalu Spinner & Ottulu Builder', titleTe: 'గుణింతాలు & ఒత్తులు', keywords: 'gunintalu ottulu syllable conjunct' },
  { subject: 'telugu', tab: 'garden', cls: 4, titleEn: 'Telugu Poems — Sumati & Vemana', titleTe: 'సుమతి & వేమన పద్యాలు', keywords: 'poem padyam sumati vemana verse పద్యం' },
  { subject: 'english', tab: 'alphabet', cls: 1, titleEn: 'A–Z Picture Cards', titleTe: 'A–Z చిత్ర కార్డులు', keywords: 'alphabet letters abc' },
  { subject: 'english', tab: 'phonics', cls: 1, titleEn: 'Phonics Sound Blender', titleTe: 'ఫోనిక్స్ శబ్దాలు', keywords: 'phonics blend cvc sounds reading' },
  { subject: 'english', tab: 'prepositions', cls: 3, titleEn: 'Cat & Box Prepositions', titleTe: 'ప్రిపోజిషన్స్ ఆట', keywords: 'prepositions on in under behind cat box' },
  { subject: 'english', tab: 'grammar', cls: 4, titleEn: 'Tenses & Active–Passive Voice', titleTe: 'కాలాలు & వాక్యాలు', keywords: 'tenses grammar past present future passive voice' },
  { subject: 'english', tab: 'garden', cls: 2, titleEn: 'English Word Garden', titleTe: 'ఇంగ్లీష్ పదాల తోట', keywords: 'nouns verbs plurals articles adjectives conjunctions idioms sight words' },
  { subject: 'maths', tab: 'tables', cls: 3, titleEn: 'Tables & Maths Arcade', titleTe: 'ఎక్కాలు & గణిత ఆటలు', keywords: 'tables multiplication ekkalu games' },
  { subject: 'maths', tab: 'numberline', cls: 1, titleEn: 'Frog Number Line (+ / −)', titleTe: 'కప్ప సంఖ్యారేఖ', keywords: 'addition subtraction counting frog plus minus' },
  { subject: 'maths', tab: 'blocks', cls: 2, titleEn: 'Place Value Blocks & Arrays', titleTe: 'స్థాన విలువ దిమ్మలు', keywords: 'place value hundreds tens ones arrays' },
  { subject: 'maths', tab: 'fractions', cls: 4, titleEn: 'Fraction Pizza, Garden, Clock & Angles', titleTe: 'భిన్నాలు, గడియారం, కోణాలు', keywords: 'fractions pizza area perimeter clock time angles decimals percent' },
  { subject: 'maths', tab: '3d', cls: 5, titleEn: '3D Shapes Theatre', titleTe: '3D ఆకారాలు', keywords: '3d shapes cube cuboid faces edges vertices' },
  { subject: 'maths', tab: 'garden', cls: 2, titleEn: 'Maths Money & Sharing Garden', titleTe: 'డబ్బు & పంచడం తోట', keywords: 'money coins rupees division sharing skip counting lcm percent' },
];

export function buildSearchIndex() {
  const entries = LAB_INDEX.map((e) => ({ ...e, kind: 'lab' }));
  for (const subject of Object.keys(BY_CLASS)) {
    for (const cls of [1, 2, 3, 4, 5]) {
      for (const lesson of BY_CLASS[subject][cls]?.lessons || []) {
        entries.push({
          kind: 'lesson', subject, tab: 'syllabus', cls,
          titleEn: lesson.titleEn, titleTe: lesson.titleTe,
          keywords: `${lesson.descEn || ''} ${lesson.example || ''}`,
        });
      }
    }
    entries.push({
      kind: 'quiz', subject, tab: 'quiz', cls: getState().activeClass,
      titleEn: `${SUBJECT_META[subject].titleEn} Star Quiz`, titleTe: 'నక్షత్ర క్విజ్',
      keywords: 'quiz test questions stars',
    });
  }
  for (const story of MORAL_STORIES) {
    entries.push({
      kind: 'story', subject: 'english', tab: 'story', cls: 1, storyId: story.id,
      titleEn: `Story: ${story.titleEn}`, titleTe: story.titleTe,
      keywords: `story moral ${story.moralEn} కథ`,
    });
  }
  return entries;
}

export function searchTopics(query, limit = 8) {
  const q = String(query || '').trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = q.split(/\s+/);
  return buildSearchIndex()
    .map((e) => {
      const hay = `${e.titleEn} ${e.titleTe} ${e.keywords} ${SUBJECT_META[e.subject].titleEn} class ${e.cls}`.toLowerCase();
      const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? (e.titleEn.toLowerCase().includes(t) ? 3 : 1) : 0), 0);
      return { e, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}

export function searchHTML() {
  return `
    <section class="section" id="search-section">
      <div class="container">
        <div class="search-card">
          <h2>🔎 Find a Lesson <span class="te">· పాఠం వెతకండి</span></h2>
          <p style="color:var(--ink-secondary);font-weight:600;">Type a topic — try “fractions”, “poem”, “clock”, “పద్యం” or “money”.</p>
          <label class="search-field">
            <span aria-hidden="true">🔎</span>
            <input type="search" id="topic-search" placeholder="Search Telugu, English, Maths topics…"
              aria-label="Search lessons and labs" autocomplete="off" />
          </label>
          <div id="search-results" aria-live="polite"></div>
        </div>
      </div>
    </section>`;
}

export function bindSearch(root, { openSubject, setClass, openStory }) {
  const input = root.querySelector('#topic-search');
  const results = root.querySelector('#search-results');
  if (!input || !results) return;
  input.addEventListener('input', () => {
    const found = searchTopics(input.value);
    if (!input.value.trim()) { results.innerHTML = ''; return; }
    if (!found.length) {
      results.innerHTML = '<p class="search-empty">No lesson found yet — try “poem”, “tables”, “story” or “voice”. 🦉</p>';
      return;
    }
    results.innerHTML = found.map((e, i) => `
      <button type="button" class="search-result" data-search-result="${i}">
        <span class="search-result-emoji" aria-hidden="true">${e.kind === 'story' ? '📖' : SUBJECT_EMOJI[e.subject]}</span>
        <span>
          <strong>${esc(e.titleEn)}</strong> <span class="te">${esc(e.titleTe)}</span>
          <small>Class ${e.cls} · ${esc(SUBJECT_META[e.subject].titleEn)} · ${e.kind === 'story' ? 'Story' : e.kind === 'quiz' ? 'Quiz' : e.kind === 'lab' ? 'Interactive lab' : 'Guided lesson'}</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>`).join('');
    results.querySelectorAll('[data-search-result]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = found[Number(btn.dataset.searchResult)];
        playTap();
        if (entry.kind === 'story') { openStory(entry.storyId); return; }
        setClass(entry.cls);
        openSubject(entry.subject, entry.tab);
      });
    });
  });
}

// ---------------------------------------------------------------------------
// 4. Printable certificate
// ---------------------------------------------------------------------------
export function renderCertificateView(container, { goHome }) {
  const st = getState();
  let subject = 'telugu';
  let cls = st.activeClass;

  function render() {
    const s = getState();
    const meta = SUBJECT_META[subject];
    const stones = getPathDone(subject, cls).length;
    const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    container.innerHTML = `
      <div class="container">
        <div class="workspace-bar no-print">
          <button type="button" class="btn btn-soft btn-sm" id="cert-home-btn">← Home</button>
          <span style="font-weight:800;">🎓 My Certificate</span>
        </div>
        <div class="worksheet-controls no-print">
          <label>Child's name
            <input type="text" id="cert-name" value="${esc(s.childName || '')}" placeholder="e.g. Ananya"
              aria-label="Child's name for the certificate" maxlength="40"
              style="min-height:48px;border-radius:12px;border:2px solid var(--border-soft);padding:8px 12px;font-weight:700;background:#fff;" />
          </label>
          <label>Subject
            <select id="cert-subject" aria-label="Certificate subject">
              ${Object.keys(SUBJECT_META).map((id) => `<option value="${id}" ${id === subject ? 'selected' : ''}>${SUBJECT_META[id].titleEn}</option>`).join('')}
            </select>
          </label>
          <label>Class
            <select id="cert-class" aria-label="Certificate class">
              ${CLASSES.map((c) => `<option value="${c.num}" ${c.num === cls ? 'selected' : ''}>Class ${c.num}</option>`).join('')}
            </select>
          </label>
          <button type="button" class="btn btn-primary" id="cert-print">🖨️ Print Certificate</button>
          <button type="button" class="btn btn-soft" id="cert-listen">🔊 Hear it read aloud</button>
        </div>
        <div class="certificate" id="certificate">
          <img src="assets/images/mascot-owl.jpg" alt="" class="cert-owl"/>
          <p class="cert-brand">🦉 Medhavyoma · మేధావ్యోమ — Sky of Bright Minds</p>
          <h2>Certificate of Achievement</h2>
          <p class="cert-line">This certificate is proudly presented to</p>
          <p class="cert-name">${esc(s.childName || 'Our Bright Star')}</p>
          <p class="cert-line">
            for joyful learning in <strong>${esc(meta.titleEn)} (${esc(meta.titleTe)})</strong>, Class ${cls} —
            completing <strong>${stones} of 5</strong> adventure-path stepping stones
            and collecting <strong>⭐ ${s.stars} stars</strong> and <strong>${s.badges.length} badges</strong>.
          </p>
          <p class="cert-motto">“See, Play &amp; Grasp — చూస్తూ, ఆడుతూ నేర్చుకోండి!”</p>
          <div class="cert-foot">
            <span>Date: ${today}</span>
            <span>🦉 Owl Guide, Medhavyoma</span>
          </div>
        </div>
        <p class="no-print" style="color:var(--ink-secondary);font-weight:600;margin-top:12px;">
          Tip: finish all 5 stepping stones on a subject path, then print this certificate to celebrate! 🎉
        </p>
      </div>`;

    container.querySelector('#cert-home-btn').addEventListener('click', () => { playTap(); goHome(); });
    const nameInput = container.querySelector('#cert-name');
    nameInput.addEventListener('change', () => { setChildName(nameInput.value.trim()); render(); });
    container.querySelector('#cert-subject').addEventListener('change', (e) => { subject = e.target.value; render(); });
    container.querySelector('#cert-class').addEventListener('change', (e) => { cls = Number(e.target.value); render(); });
    container.querySelector('#cert-print').addEventListener('click', () => {
      playFanfare();
      launchConfetti(60);
      awardStars(1, 'certificate');
      window.print();
    });
    container.querySelector('#cert-listen').addEventListener('click', () => {
      const name = getState().childName || 'our bright star';
      speak(`Certificate of Achievement! This certificate is proudly presented to ${name}, for joyful learning in ${meta.titleEn}, Class ${cls}. Wonderful work!`, 'en-IN');
    });
  }
  render();
}
