// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Maths Interactive Visual Labs
// Includes: Frog Number Line, Place Value Blocks, Multiplication Arrays,
//           Fraction Pizza, Clock Reader, Perimeter & Area Garden, Angles
// ============================================================================

import { NUMBERS_1_TO_20, SHAPES_2D, SHAPES_3D } from '../data/maths.js';
import { playTap, playHop, playSuccess, speak } from '../audio.js';
import { recordAction } from '../state.js';

export function renderNumberLineLab(container) {
  let start = 3;
  let hops = 4;
  let op = '+';
  let frogPos = 3;
  let hopping = false;

  function drawSvg() {
    const min = 0;
    const max = 14;
    const padX = 36;
    const width = 680;
    const step = (width - padX * 2) / (max - min);
    const xOf = (n) => padX + n * step;
    const endPos = op === '+' ? Math.min(max, start + hops) : Math.max(min, start - hops);

    // Draw subtle hop arcs from start to current frogPos
    let arcs = '';
    if (frogPos !== start) {
      const dir = op === '+' ? 1 : -1;
      for (let i = 0; i < Math.abs(frogPos - start); i++) {
        const a = xOf(start + i * dir);
        const b = xOf(start + (i + 1) * dir);
        const mid = (a + b) / 2;
        arcs += `<path d="M ${a} 112 Q ${mid} 52 ${b} 112" fill="none" stroke="${op === '+' ? '#059669' : '#E11D48'}" stroke-width="3" stroke-dasharray="5 4" opacity="0.8"/>`;
      }
    }

    let ticks = '';
    for (let n = min; n <= max; n++) {
      const x = xOf(n);
      const isHighlight = n === start || n === endPos;
      ticks += `
        <g>
          <ellipse cx="${x}" cy="126" rx="16" ry="7" fill="${n === frogPos ? '#10B981' : '#86EFAC'}" opacity="0.75"/>
          <line x1="${x}" y1="112" x2="${x}" y2="124" stroke="#065F46" stroke-width="2.5"/>
          <circle cx="${x}" cy="112" r="${isHighlight ? 6 : 3.5}" fill="${n === endPos ? '#F59E0B' : '#059669'}"/>
          <text x="${x}" y="150" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="${isHighlight ? '#064E3B' : '#475569'}">${n}</text>
        </g>
      `;
    }

    return `
      <svg class="number-line-svg" viewBox="0 0 ${width} 170" role="img" aria-label="Animated frog number line">
        <rect x="0" y="114" width="${width}" height="56" rx="18" fill="#CFFAFE" opacity="0.6"/>
        <line x1="${padX - 10}" y1="112" x2="${width - padX + 10}" y2="112" stroke="#047857" stroke-width="4" stroke-linecap="round"/>
        ${arcs}
        ${ticks}
        <g transform="translate(${xOf(frogPos)}, 92)" style="transition: transform 0.32s cubic-bezier(0.34,1.56,0.64,1);">
          <text x="0" y="8" text-anchor="middle" font-size="34">🐸</text>
        </g>
      </svg>
    `;
  }

  function render() {
    const result = op === '+' ? Math.min(14, start + hops) : Math.max(0, start - hops);
    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Frog Number Line Hopper</span>
              <span class="lang-te">సంఖ్యారేఖపై కప్ప గెంతు</span>
            </h2>
            <p>Addition (+) hops forward → · Subtraction (−) hops backward ←</p>
          </div>
          <div style="font-family:var(--font-display);font-size:1.55rem;color:var(--maths-dark);background:var(--maths-soft);padding:6px 16px;border-radius:var(--radius-pill);">
            ${start} ${op} ${hops} = <strong>${result}</strong>
          </div>
        </div>

        <div class="maths-stage">
          <div id="frog-svg-wrap">${drawSvg()}</div>
          <div class="control-row">
            <div class="control-group">
              <span>Start: <strong>${start}</strong></span>
              <input type="range" id="nl-start" min="0" max="10" value="${start}"/>
            </div>
            <div class="control-group">
              <button class="btn btn-sm ${op === '+' ? 'btn-maths' : 'btn-soft'}" data-nl-op="+">+ Add</button>
              <button class="btn btn-sm ${op === '−' ? 'btn-telugu' : 'btn-soft'}" data-nl-op="−">− Subtract</button>
            </div>
            <div class="control-group">
              <span>Hops: <strong>${hops}</strong></span>
              <input type="range" id="nl-hops" min="1" max="8" value="${hops}"/>
            </div>
            <button class="btn btn-maths" id="nl-hop-btn">🐸 Make Frog Hop!</button>
          </div>
        </div>

        <h4 style="margin:16px 0 8px;">Counting 1–10 in English & Telugu (తెలుగు అంకెలు)</h4>
        <div class="counting-grid">
          ${NUMBERS_1_TO_20.map((num) => `
            <button class="pair-card" style="flex-direction:column;gap:2px;padding:11px;text-align:center;" data-num-speak="${num.n} - ${num.te}">
              <span style="font-size:1.25rem;">${num.icon}</span>
              <strong style="font-family:var(--font-display);font-size:1.25rem;color:var(--maths-dark);">${num.n} <span class="te" style="opacity:0.65;">(${num.teDigit})</span></strong>
              <span style="font-size:0.78rem;color:var(--ink-secondary);">${num.en} • <span class="te">${num.te}</span></span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelector('#nl-start').addEventListener('input', (e) => {
      start = Number(e.target.value);
      frogPos = start;
      render();
    });
    container.querySelector('#nl-hops').addEventListener('input', (e) => {
      hops = Number(e.target.value);
      render();
    });
    container.querySelectorAll('[data-nl-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        op = btn.dataset.nlOp;
        frogPos = start;
        playTap();
        render();
      });
    });
    container.querySelector('#nl-hop-btn').addEventListener('click', () => {
      if (hopping) return;
      hopping = true;
      frogPos = start;
      const target = op === '+' ? Math.min(14, start + hops) : Math.max(0, start - hops);
      const dir = op === '+' ? 1 : -1;
      recordAction('maths-lab');
      const wrap = container.querySelector('#frog-svg-wrap');
      wrap.innerHTML = drawSvg();

      let stepCount = 0;
      const total = Math.abs(target - start);
      const iv = setInterval(() => {
        if (stepCount >= total) {
          clearInterval(iv);
          hopping = false;
          playSuccess();
          speak(`${start} ${op === '+' ? 'plus' : 'minus'} ${hops} equals ${target}`, 'en-IN');
          return;
        }
        stepCount++;
        frogPos += dir;
        playHop();
        wrap.innerHTML = drawSvg();
      }, 360);
    });

    container.querySelectorAll('[data-num-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTap();
        speak(btn.dataset.numSpeak.split(' - ')[0], 'en-IN');
      });
    });
  }

  render();
}

export function renderPlaceValueAndArrays(container) {
  let num = 234;
  let rows = 3;
  let cols = 5;

  function render() {
    const h = Math.floor(num / 100);
    const t = Math.floor((num % 100) / 10);
    const o = num % 10;

    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Place Value Blocks (H · T · O)</span>
              <span class="lang-te">స్థాన విలువల దిమ్మలు</span>
            </h2>
            <p>Slide the number to watch Hundreds flats, Tens rods & Ones cubes build it live!</p>
          </div>
          <div style="font-family:var(--font-display);font-size:1.65rem;color:var(--maths-dark);">${num} = ${h * 100} + ${t * 10} + ${o}</div>
        </div>
        <div class="maths-stage">
          <div class="control-group" style="width:fit-content;">
            <span>Number: <strong>${num}</strong></span>
            <input type="range" id="pv-range" min="1" max="399" value="${num}" style="width:210px;"/>
          </div>
          <div class="pv-columns">
            <div class="pv-col">
              <h4>Hundreds (వందలు) — ${h}</h4>
              <div class="pv-blocks">${Array.from({ length: h }, () => '<div class="pv-hundred"></div>').join('')}</div>
              <strong>${h * 100}</strong>
            </div>
            <div class="pv-col">
              <h4>Tens (పదులు) — ${t}</h4>
              <div class="pv-blocks">${Array.from({ length: t }, () => '<div class="pv-ten"></div>').join('')}</div>
              <strong>${t * 10}</strong>
            </div>
            <div class="pv-col">
              <h4>Ones (ఒకట్లు) — ${o}</h4>
              <div class="pv-blocks">${Array.from({ length: o }, () => '<div class="pv-one"></div>').join('')}</div>
              <strong>${o}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Multiplication Arrays Visualizer</span>
              <span class="lang-te">గుణకార చుక్కల అమరిక</span>
            </h2>
            <p>See multiplication as neat rows × columns of emerald dots!</p>
          </div>
          <div style="font-family:var(--font-display);font-size:1.55rem;color:var(--maths-dark);">${rows} × ${cols} = ${rows * cols}</div>
        </div>
        <div class="maths-stage" style="text-align:center;">
          <div class="control-row" style="justify-content:center;margin-top:0;margin-bottom:14px;">
            <div class="control-group">
              <span>Rows: <strong>${rows}</strong></span>
              <input type="range" id="arr-rows" min="1" max="8" value="${rows}"/>
            </div>
            <div class="control-group">
              <span>Columns: <strong>${cols}</strong></span>
              <input type="range" id="arr-cols" min="1" max="10" value="${cols}"/>
            </div>
          </div>
          <div class="array-grid" style="grid-template-columns:repeat(${cols}, 24px);">
            ${Array.from({ length: rows * cols }, (_, i) => `<div class="array-dot" style="animation-delay:${Math.min(i * 12, 240)}ms;"></div>`).join('')}
          </div>
          <div style="margin-top:10px;font-weight:700;color:var(--ink-secondary);">
            ${rows} rows of ${cols} = ${Array.from({ length: rows }, () => cols).join(' + ')} = <strong>${rows * cols}</strong>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#pv-range').addEventListener('input', (e) => {
      num = Number(e.target.value);
      recordAction('maths-lab');
      render();
    });
    container.querySelector('#arr-rows').addEventListener('input', (e) => {
      rows = Number(e.target.value);
      recordAction('maths-lab');
      render();
    });
    container.querySelector('#arr-cols').addEventListener('input', (e) => {
      cols = Number(e.target.value);
      recordAction('maths-lab');
      render();
    });
  }

  render();
}

export function renderFractionPizzaAndGarden(container) {
  let numerator = 3;
  let denominator = 8;
  let length = 5;
  let width = 3;
  let hour = 3;
  let minute = 30;
  let angle = 90;

  function drawPizzaSvg(n, d) {
    const cx = 130;
    const cy = 130;
    const r = 108;
    let slices = '';
    for (let i = 0; i < d; i++) {
      const a0 = (i * 2 * Math.PI) / d - Math.PI / 2;
      const a1 = ((i + 1) * 2 * Math.PI) / d - Math.PI / 2;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const largeArc = (a1 - a0) > Math.PI ? 1 : 0;
      const filled = i < n;
      const dPath = d === 1
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${largeArc} 1 ${x1} ${y1} Z`;
      slices += `<path d="${dPath}" fill="${filled ? '#F59E0B' : '#FEF3C7'}" stroke="#92400E" stroke-width="2.5" style="transition:fill 0.25s;"/>`;
    }
    return `
      <svg class="pizza-svg" viewBox="0 0 260 260" role="img" aria-label="Fraction pizza showing ${n} out of ${d}">
        <circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="#D97706" stroke="#92400E" stroke-width="3"/>
        ${slices}
        <circle cx="${cx}" cy="${cy}" r="6" fill="#92400E"/>
      </svg>
    `;
  }

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

  function renderClockSvg(h, m) {
    const mAngle = m * 6;
    const hAngle = ((h % 12) + m / 60) * 30;
    let marks = '';
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * (Math.PI / 180);
      const x = 90 + 66 * Math.cos(a);
      const y = 90 + 66 * Math.sin(a) + 5;
      marks += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="700" fill="#1E293B">${i}</text>`;
    }
    return `
      <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Clock showing ${h}:${String(m).padStart(2, '0')}">
        <circle cx="90" cy="90" r="82" fill="#FFFFFF" stroke="#059669" stroke-width="6"/>
        ${marks}
        <line x1="90" y1="90" x2="${90 + 42 * Math.sin(hAngle * Math.PI / 180)}" y2="${90 - 42 * Math.cos(hAngle * Math.PI / 180)}" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="90" y1="90" x2="${90 + 58 * Math.sin(mAngle * Math.PI / 180)}" y2="${90 - 58 * Math.cos(mAngle * Math.PI / 180)}" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="90" cy="90" r="6" fill="#D97706"/>
      </svg>
    `;
  }

  function angleType(deg) {
    if (deg === 90) return { en: 'Right Angle', te: 'లంబకోణం' };
    if (deg < 90) return { en: 'Acute Angle (< 90°)', te: 'అల్పకోణం' };
    if (deg < 180) return { en: 'Obtuse Angle (> 90°)', te: 'అధికకోణం' };
    return { en: 'Straight Angle (180°)', te: 'సరళకోణం' };
  }

  function render() {
    if (numerator > denominator) numerator = denominator;
    const g = gcd(numerator, denominator);
    const pct = Math.round((numerator / denominator) * 100);
    const dec = (numerator / denominator).toFixed(2);
    const area = length * width;
    const peri = 2 * (length + width);
    const aInfo = angleType(angle);
    const rad = (-angle * Math.PI) / 180;

    container.innerHTML = `
      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Fraction Pizza, Decimal & % Lab</span>
              <span class="lang-te">భిన్నాల పిజ్జా, దశాంశాలు & శాతం</span>
            </h2>
            <p>Slice the pizza into equal wedges to grasp Fractions, Decimals & Percentages together!</p>
          </div>
        </div>
        <div class="maths-stage">
          <div class="fraction-layout">
            ${drawPizzaSvg(numerator, denominator)}
            <div>
              <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:16px;">
                <div class="fraction-readout">
                  <span>${numerator}</span>
                  <div class="fraction-bar"></div>
                  <span>${denominator}</span>
                </div>
                <div>
                  <div style="font-size:1.1rem;font-weight:700;color:var(--maths-dark);">= ${numerator / g}/${denominator / g} (simplified)</div>
                  <div style="font-size:1.05rem;font-weight:700;color:var(--english-dark);">Decimal: ${dec}</div>
                  <div style="font-size:1.05rem;font-weight:700;color:var(--telugu-dark);">Percent: ${pct}%</div>
                </div>
              </div>
              <div class="control-row">
                <div class="control-group">
                  <span>Slices Taken: <strong>${numerator}</strong></span>
                  <input type="range" id="fr-num" min="0" max="${denominator}" value="${numerator}"/>
                </div>
                <div class="control-group">
                  <span>Total Slices: <strong>${denominator}</strong></span>
                  <input type="range" id="fr-den" min="2" max="12" value="${denominator}"/>
                </div>
              </div>
              <div style="height:14px;border-radius:99px;background:#E2E8F0;overflow:hidden;margin-top:14px;max-width:340px;">
                <div style="height:100%;width:${pct}%;background:var(--maths-main);transition:width 0.3s;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="lab-panel anim-fade-up">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">Rooftop Garden: Area & Perimeter</span>
              <span class="lang-te">కొలతల తోట: వైశాల్యం & చుట్టుకొలత</span>
            </h2>
            <p>Green tiles inside = Area · Orange fence around = Perimeter</p>
          </div>
        </div>
        <div class="maths-stage garden-split" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;">
          <div>
            <img src="assets/images/maths-shapes-garden.jpg" alt="Kids measuring a rooftop garden" style="border-radius:18px;border:2px solid var(--maths-border);margin-bottom:12px;aspect-ratio:4/3;object-fit:cover;max-height:190px;width:100%;"/>
            <div class="control-row">
              <div class="control-group"><span>Length: <strong>${length}m</strong></span><input type="range" id="g-len" min="2" max="8" value="${length}"/></div>
              <div class="control-group"><span>Width: <strong>${width}m</strong></span><input type="range" id="g-wid" min="2" max="6" value="${width}"/></div>
            </div>
          </div>
          <div style="text-align:center;">
            <div class="fence-grid" style="grid-template-columns:repeat(${length}, 30px);">
              ${Array.from({ length: area }, () => '<div class="fence-cell"></div>').join('')}
            </div>
            <div style="display:flex;justify-content:center;gap:14px;margin-top:14px;flex-wrap:wrap;font-weight:700;">
              <span class="topic-chip" style="background:var(--maths-soft);color:var(--maths-dark);">Area = ${length}×${width} = ${area} sq.m</span>
              <span class="topic-chip" style="background:var(--telugu-soft);color:var(--telugu-dark);">Perimeter = 2×(${length}+${width}) = ${peri} m</span>
            </div>
          </div>
        </div>
      </div>

      <div class="lab-panel anim-fade-up tools-split" style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
        <div>
          <h3 style="margin-bottom:8px;">🕒 Clock Reader (గడియారం)</h3>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
            ${renderClockSvg(hour, minute)}
            <div>
              <div style="font-family:var(--font-display);font-size:1.6rem;color:var(--maths-dark);">${hour}:${String(minute).padStart(2, '0')}</div>
              <div class="control-group" style="margin:8px 0;"><span>Hr: ${hour}</span><input type="range" id="clk-h" min="1" max="12" value="${hour}" style="width:90px;"/></div>
              <div class="control-group"><span>Min: ${minute}</span><input type="range" id="clk-m" min="0" max="55" step="5" value="${minute}" style="width:90px;"/></div>
            </div>
          </div>
        </div>
        <div>
          <h3 style="margin-bottom:8px;">📐 Angle Explorer (కోణాల ఆట)</h3>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
            <svg width="180" height="120" viewBox="0 0 180 120" style="background:var(--maths-tint);border-radius:16px;border:2px solid var(--maths-border);">
              <line x1="90" y1="98" x2="164" y2="98" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
              <line x1="90" y1="98" x2="${90 + 74 * Math.cos(rad)}" y2="${98 + 74 * Math.sin(rad)}" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
              <circle cx="90" cy="98" r="5" fill="#D97706"/>
              <text x="90" y="24" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="16" font-weight="700" fill="#047857">${angle}°</text>
            </svg>
            <div>
              <div style="font-family:var(--font-display);font-size:1.2rem;color:var(--maths-dark);">${aInfo.en}</div>
              <div class="te" style="color:var(--ink-secondary);font-weight:600;margin-bottom:8px;">${aInfo.te}</div>
              <div class="control-group"><input type="range" id="ang-r" min="15" max="180" step="15" value="${angle}" style="width:120px;"/></div>
            </div>
          </div>
        </div>
      </div>

      <div class="lab-panel anim-fade-up">
        <h3 style="margin-bottom:12px;">🔷 2D & 3D Shapes Reference (ఆకారాలు)</h3>
        <div class="lesson-list">
          ${SHAPES_2D.map((s) => `
            <div class="lesson-card" style="border-color:var(--maths-border);background:var(--maths-tint);">
              <h4>${s.emoji} ${s.nameEn} <span class="te">(${s.nameTe})</span></h4>
              <p>${s.sides}</p>
              <div class="lesson-example" style="background:#fff;">Seen in: ${s.example}</div>
            </div>
          `).join('')}
          ${SHAPES_3D.map((s) => `
            <div class="lesson-card">
              <h4>🧊 ${s.nameEn} <span class="te">(${s.nameTe})</span></h4>
              <p>${s.props}</p>
              <div class="lesson-example">Seen in: ${s.example}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelector('#fr-num').addEventListener('input', (e) => { numerator = Number(e.target.value); recordAction('maths-lab'); render(); });
    container.querySelector('#fr-den').addEventListener('input', (e) => { denominator = Number(e.target.value); recordAction('maths-lab'); render(); });
    container.querySelector('#g-len').addEventListener('input', (e) => { length = Number(e.target.value); recordAction('maths-lab'); render(); });
    container.querySelector('#g-wid').addEventListener('input', (e) => { width = Number(e.target.value); recordAction('maths-lab'); render(); });
    container.querySelector('#clk-h').addEventListener('input', (e) => { hour = Number(e.target.value); playTap(); render(); });
    container.querySelector('#clk-m').addEventListener('input', (e) => { minute = Number(e.target.value); playTap(); render(); });
    container.querySelector('#ang-r').addEventListener('input', (e) => { angle = Number(e.target.value); playTap(); render(); });
  }

  render();
}
