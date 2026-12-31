// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Animated Multiplication Tables & Basic Maths Games
// Includes: Animated Times Tables (1–12), Balloon Pop Math, Hungry Monkey
// Compare (< = >), and Number Pattern Train.
// ============================================================================

import { playTap, playHop, playSuccess, playGentleWrong, speak } from '../audio.js';
import { awardStars, recordAction } from '../state.js';
import { launchConfetti } from '../confetti.js';

export function renderMathsTablesAndGames(container) {
  let activeMode = 'tables'; // 'tables' | 'balloon' | 'compare' | 'train'

  function render() {
    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">✖️ Tables &amp; Maths Arcade</span>
              <span class="lang-te">ఎక్కాలు &amp; గణిత ఆటలు</span>
            </h2>
            <p>Play with animated tables (1–12) and cheerful games built for Classes 1–5!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${activeMode === 'tables' ? 'btn-maths' : 'btn-soft'}" data-mg-mode="tables">✖️ Animated Tables</button>
            <button class="btn btn-sm ${activeMode === 'balloon' ? 'btn-english' : 'btn-soft'}" data-mg-mode="balloon">🎈 Balloon Pop</button>
            <button class="btn btn-sm ${activeMode === 'compare' ? 'btn-telugu' : 'btn-soft'}" data-mg-mode="compare">🐵 Compare &lt;=&gt;</button>
            <button class="btn btn-sm ${activeMode === 'train' ? 'btn-primary' : 'btn-soft'}" data-mg-mode="train">🚂 Pattern Train</button>
          </div>
        </div>
        <div id="mg-stage"></div>
      </div>
    `;

    container.querySelectorAll('[data-mg-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.mgMode;
        playTap();
        render();
      });
    });

    const stage = container.querySelector('#mg-stage');
    if (activeMode === 'tables') mountAnimatedTables(stage);
    else if (activeMode === 'balloon') mountBalloonPopGame(stage);
    else if (activeMode === 'compare') mountCompareGame(stage);
    else mountPatternTrainGame(stage);
  }

  render();
}

// ============================================================================
// 1. ANIMATED MULTIPLICATION TABLES (1–12)
// ============================================================================
function mountAnimatedTables(stage) {
  let tableNum = 3;
  let activeRow = 1;
  let playing = false;
  let playTimer = null;

  function stopAuto() {
    playing = false;
    if (playTimer) {
      clearTimeout(playTimer);
      playTimer = null;
    }
  }

  function render() {
    const product = tableNum * activeRow;
    const repeated = Array.from({ length: activeRow }, () => tableNum).join(' + ');

    stage.innerHTML = `
      <div class="maths-stage">
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:14px;">
          ${Array.from({ length: 12 }, (_, i) => i + 1).map((n) => `
            <button class="letter-pill ${n === tableNum ? 'active' : ''}" style="min-width:44px;height:44px;font-family:var(--font-display);border-color:var(--maths-border);color:${n === tableNum ? '#fff' : 'var(--maths-dark)'};background:${n === tableNum ? 'var(--maths-main)' : '#fff'};" data-tbl="${n}">${n}</button>
          `).join('')}
        </div>

        <div class="tables-layout">
          <div class="table-rows-card">
            ${Array.from({ length: 10 }, (_, i) => i + 1).map((r) => `
              <button class="table-row-btn ${r === activeRow ? 'active' : ''}" data-row="${r}">
                <span>${tableNum} × ${r}</span>
                <span>=</span>
                <strong>${tableNum * r}</strong>
              </button>
            `).join('')}
          </div>

          <div class="table-visual-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
              <div>
                <div style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">Live Visual Meaning</div>
                <div style="font-family:var(--font-display);font-size:2rem;color:var(--maths-dark);line-height:1.15;">
                  ${tableNum} × ${activeRow} = ${product}
                </div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-maths btn-sm" id="tbl-play-btn">${playing ? '⏸ Pause' : '▶ Play Table'}</button>
                <button class="btn btn-soft btn-sm" id="tbl-speak-btn">🔊 Say</button>
              </div>
            </div>

            <div class="lesson-example" style="background:var(--maths-tint);border:1.5px solid var(--maths-border);margin-bottom:12px;">
              <strong>${activeRow} group${activeRow > 1 ? 's' : ''} of ${tableNum}:</strong> ${repeated} = <strong>${product}</strong>
              <span class="te" style="display:block;color:var(--telugu-dark);margin-top:2px;">${tableNum} ఎక్కం: ${activeRow} సార్లు ${tableNum} = ${product}</span>
            </div>

            <div class="dot-groups-wrap">
              ${Array.from({ length: activeRow }, (_, g) => `
                <div class="dot-group-box" style="animation-delay:${g * 55}ms;">
                  ${Array.from({ length: Math.min(tableNum, 12) }, () => `<span class="dot-bead"></span>`).join('')}
                  <small>${(g + 1) * tableNum}</small>
                </div>
              `).join('')}
            </div>

            <div class="table-jump-bar">
              <span>+${tableNum} jump each step →</span>
              <div class="jump-pills">
                ${Array.from({ length: 10 }, (_, i) => (i + 1) * tableNum).map((val, idx) => `
                  <span class="jump-pill ${idx + 1 === activeRow ? 'current' : idx + 1 < activeRow ? 'done' : ''}">${val}</span>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    stage.querySelectorAll('[data-tbl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAuto();
        tableNum = Number(btn.dataset.tbl);
        activeRow = 1;
        playTap();
        recordAction('maths-lab');
        render();
      });
    });

    stage.querySelectorAll('[data-row]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAuto();
        activeRow = Number(btn.dataset.row);
        playHop();
        render();
        speak(`${tableNum} times ${activeRow} is ${tableNum * activeRow}`, 'en-IN');
      });
    });

    stage.querySelector('#tbl-speak-btn').addEventListener('click', () => {
      speak(`${tableNum} times ${activeRow} equals ${product}`, 'en-IN');
    });

    stage.querySelector('#tbl-play-btn').addEventListener('click', () => {
      if (playing) {
        stopAuto();
        render();
        return;
      }
      playing = true;
      recordAction('maths-lab');
      const step = () => {
        if (!playing || !document.body.contains(stage)) { stopAuto(); return; }
        render();
        playHop();
        speak(`${tableNum} times ${activeRow} is ${tableNum * activeRow}`, 'en-IN');
        if (activeRow >= 10) {
          stopAuto();
          playSuccess();
          setTimeout(() => { if (document.body.contains(stage)) render(); }, 950);
          return;
        }
        playTimer = setTimeout(() => {
          activeRow++;
          step();
        }, 1250);
      };
      step();
    });
  }

  render();
}

// ============================================================================
// 2. BALLOON POP MATH GAME (+, −, ×)
// ============================================================================
function mountBalloonPopGame(stage) {
  let mode = 'addsub'; // 'addsub' | 'mul'
  let score = 0;
  let streak = 0;
  let problem = makeProblem();

  function makeProblem() {
    let a, b, op, ans;
    if (mode === 'mul') {
      a = 2 + Math.floor(Math.random() * 8);
      b = 1 + Math.floor(Math.random() * 9);
      op = '×';
      ans = a * b;
    } else if (Math.random() < 0.55) {
      a = 1 + Math.floor(Math.random() * 12);
      b = 1 + Math.floor(Math.random() * 10);
      op = '+';
      ans = a + b;
    } else {
      a = 5 + Math.floor(Math.random() * 15);
      b = 1 + Math.floor(Math.random() * (a - 1));
      op = '−';
      ans = a - b;
    }
    const choices = new Set([ans]);
    while (choices.size < 4) {
      const delta = Math.floor(Math.random() * 7) - 3;
      const cand = ans + (delta === 0 ? 4 : delta);
      if (cand >= 0 && cand !== ans) choices.add(cand);
    }
    const shuffled = [...choices].sort(() => Math.random() - 0.5);
    return { a, b, op, ans, options: shuffled };
  }

  function render(feedback = '') {
    const colors = ['#F59E0B', '#0284C7', '#059669', '#E11D48'];
    stage.innerHTML = `
      <div class="maths-stage arcade-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${mode === 'addsub' ? 'btn-english' : 'btn-soft'}" data-bm="addsub">+ / − Easy</button>
            <button class="btn btn-sm ${mode === 'mul' ? 'btn-maths' : 'btn-soft'}" data-bm="mul">× Tables</button>
          </div>
          <div style="display:flex;gap:10px;font-weight:700;">
            <span class="topic-chip" style="background:var(--accent-gold-soft);color:#92400E;">Score: ${score} ⭐</span>
            <span class="topic-chip" style="background:var(--maths-soft);color:var(--maths-dark);">Streak: ${streak} 🔥</span>
          </div>
        </div>

        <div class="arcade-prompt">
          Pop the balloon for: <strong>${problem.a} ${problem.op} ${problem.b} = ?</strong>
        </div>

        <div class="balloon-sky">
          ${problem.options.map((val, i) => `
            <button class="balloon-btn" data-bval="${val}" style="--bcolor:${colors[i % colors.length]};--delay:${i * 0.45}s;" aria-label="Balloon ${val}">
              <span class="balloon-body">${val}</span>
              <span class="balloon-string"></span>
            </button>
          `).join('')}
        </div>

        <div class="arcade-feedback">${feedback}</div>
      </div>
    `;

    stage.querySelectorAll('[data-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.bm;
        problem = makeProblem();
        playTap();
        render();
      });
    });

    stage.querySelectorAll('[data-bval]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.bval);
        if (picked === problem.ans) {
          score++;
          streak++;
          btn.classList.add('popped');
          playSuccess();
          launchConfetti(32);
          awardStars(1, 'maths-lab');
          const msg = `🎉 POP! ${problem.a} ${problem.op} ${problem.b} = ${problem.ans}!`;
          setTimeout(() => {
            problem = makeProblem();
            if (document.body.contains(stage)) render(msg);
          }, 420);
        } else {
          streak = 0;
          btn.classList.add('wrong-wobble');
          playGentleWrong();
          const fb = stage.querySelector('.arcade-feedback');
          if (fb) fb.textContent = `Try again! ${picked} is not ${problem.a} ${problem.op} ${problem.b}.`;
        }
      });
    });
  }

  render();
}

// ============================================================================
// 3. HUNGRY MONKEY COMPARE (<, =, >)
// ============================================================================
function mountCompareGame(stage) {
  let score = 0;
  let round = makeRound();

  function makeRound() {
    const a = 1 + Math.floor(Math.random() * 12);
    const same = Math.random() < 0.25;
    const b = same ? a : 1 + Math.floor(Math.random() * 12);
    const ans = a > b ? '>' : a < b ? '<' : '=';
    const items = ['🥭', '🍎', '🍌', '🍊'];
    const fruit = items[Math.floor(Math.random() * items.length)];
    return { a, b, ans, fruit };
  }

  function render(feedback = '') {
    stage.innerHTML = `
      <div class="maths-stage arcade-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <strong style="color:var(--telugu-dark);">🐵 Hungry monkey eats the BIGGER basket!</strong>
          <span class="topic-chip" style="background:var(--accent-gold-soft);color:#92400E;">Score: ${score} ⭐</span>
        </div>

        <div class="compare-arena">
          <div class="basket-box">
            <div class="basket-fruits">${Array.from({ length: round.a }, () => `<span>${round.fruit}</span>`).join('')}</div>
            <div class="basket-num">${round.a}</div>
          </div>

          <div class="compare-slot">?</div>

          <div class="basket-box">
            <div class="basket-fruits">${Array.from({ length: round.b }, () => `<span>${round.fruit}</span>`).join('')}</div>
            <div class="basket-num">${round.b}</div>
          </div>
        </div>

        <div style="display:flex;gap:12px;justify-content:center;margin:16px 0 10px;flex-wrap:wrap;">
          <button class="btn btn-telugu" style="font-size:1.3rem;min-width:86px;" data-cmp="<">&lt;</button>
          <button class="btn btn-maths" style="font-size:1.3rem;min-width:86px;" data-cmp="=">=</button>
          <button class="btn btn-english" style="font-size:1.3rem;min-width:86px;" data-cmp=">">&gt;</button>
        </div>

        <div class="arcade-feedback">${feedback}</div>
      </div>
    `;

    stage.querySelectorAll('[data-cmp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.cmp;
        const slot = stage.querySelector('.compare-slot');
        if (picked === round.ans) {
          score++;
          slot.textContent = picked;
          slot.classList.add('matched');
          playSuccess();
          launchConfetti(28);
          awardStars(1, 'maths-lab');
          const msg = `🎉 Yummy! ${round.a} ${round.ans} ${round.b}`;
          setTimeout(() => {
            round = makeRound();
            if (document.body.contains(stage)) render(msg);
          }, 520);
        } else {
          playGentleWrong();
          const fb = stage.querySelector('.arcade-feedback');
          if (fb) fb.textContent = `Oops! Count carefully: ${round.a} vs ${round.b}.`;
        }
      });
    });
  }

  render();
}

// ============================================================================
// 4. NUMBER PATTERN TRAIN
// ============================================================================
function mountPatternTrainGame(stage) {
  let score = 0;
  let puzzle = makePuzzle();

  function makePuzzle() {
    const step = [2, 3, 4, 5, 10][Math.floor(Math.random() * 5)];
    const start = step * (1 + Math.floor(Math.random() * 3));
    const seq = Array.from({ length: 5 }, (_, i) => start + i * step);
    const hole = 1 + Math.floor(Math.random() * 3);
    const ans = seq[hole];
    const choices = new Set([ans]);
    while (choices.size < 4) {
      const cand = ans + (Math.floor(Math.random() * 3) + 1) * (Math.random() < 0.5 ? step : -1);
      if (cand > 0 && cand !== ans) choices.add(cand);
    }
    return { step, seq, hole, ans, options: [...choices].sort((a, b) => a - b) };
  }

  function render(feedback = '') {
    stage.innerHTML = `
      <div class="maths-stage arcade-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <strong>🚂 Fill the missing train car! (Skip counting by +${puzzle.step})</strong>
          <span class="topic-chip" style="background:var(--accent-gold-soft);color:#92400E;">Score: ${score} ⭐</span>
        </div>

        <div class="pattern-train">
          <div class="train-engine">🚂</div>
          ${puzzle.seq.map((val, i) => `
            <div class="train-car ${i === puzzle.hole ? 'missing' : ''}">
              ${i === puzzle.hole ? '?' : val}
            </div>
          `).join('')}
        </div>

        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:16px 0 10px;">
          ${puzzle.options.map((opt) => `
            <button class="btn btn-primary" style="min-width:74px;font-size:1.15rem;" data-topt="${opt}">${opt}</button>
          `).join('')}
        </div>

        <div class="arcade-feedback">${feedback}</div>
      </div>
    `;

    stage.querySelectorAll('[data-topt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.topt);
        if (picked === puzzle.ans) {
          score++;
          const missing = stage.querySelector('.train-car.missing');
          if (missing) {
            missing.textContent = puzzle.ans;
            missing.classList.remove('missing');
            missing.classList.add('filled');
          }
          playSuccess();
          launchConfetti(30);
          awardStars(1, 'maths-lab');
          const msg = `🎉 Choo-choo! The pattern jumps by +${puzzle.step} → ${puzzle.ans}!`;
          setTimeout(() => {
            puzzle = makePuzzle();
            if (document.body.contains(stage)) render(msg);
          }, 620);
        } else {
          playGentleWrong();
          const fb = stage.querySelector('.arcade-feedback');
          if (fb) fb.textContent = `Not quite! Try adding +${puzzle.step} to the car before “?”.`;
        }
      });
    });
  }

  render();
}
