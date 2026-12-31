// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Cinematic 3D Parallax, Atmosphere & Solids Theatre
// Pure hardware-accelerated CSS 3D + pointer physics (zero heavy libraries).
// ============================================================================

import { playTap, playHop, speak } from './audio.js';
import { recordAction } from './state.js';

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Subtle sunlit dust motes drifting across the hero illustration
export function attachHeroAtmosphere(heroFrame) {
  if (!heroFrame || REDUCED_MOTION()) return;
  if (heroFrame.querySelector('.hero-atmosphere')) return;

  const layer = document.createElement('div');
  layer.className = 'hero-atmosphere';
  const motes = [
    { left: '14%', top: '26%', size: 10, dx: '18px', dy: '-26px', dur: '6.8s', delay: '0s' },
    { left: '34%', top: '18%', size: 7, dx: '-14px', dy: '-18px', dur: '8.2s', delay: '1.2s' },
    { left: '62%', top: '24%', size: 11, dx: '16px', dy: '-24px', dur: '7.4s', delay: '0.5s' },
    { left: '80%', top: '34%', size: 8, dx: '-18px', dy: '-22px', dur: '6.5s', delay: '1.8s' },
    { left: '48%', top: '62%', size: 9, dx: '12px', dy: '-28px', dur: '7.9s', delay: '2.1s' },
    { left: '24%', top: '70%', size: 6, dx: '20px', dy: '-16px', dur: '9.1s', delay: '0.9s' },
  ];
  layer.innerHTML = motes
    .map(
      (m) =>
        `<span class="hero-mote" style="left:${m.left};top:${m.top};width:${m.size}px;height:${m.size}px;--dx:${m.dx};--dy:${m.dy};--dur:${m.dur};--delay:${m.delay};"></span>`
    )
    .join('');
  heroFrame.appendChild(layer);
}

// Smooth pointer-driven 3D tilt + sunlight sheen for cards & hero plate
export function attachCinematic3D(root = document) {
  if (REDUCED_MOTION()) return;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const heroFrame = root.querySelector('.hero-art-frame');
  if (heroFrame) {
    attachHeroAtmosphere(heroFrame);
    if (finePointer) bindTilt(heroFrame, 7, 14);
  }

  if (!finePointer) return;
  root.querySelectorAll('.subject-card, .story-card, .lab-shortcut, .portal-3d-banner').forEach((el) => {
    el.classList.add('card-3d');
    bindTilt(el, 6, 10);
  });
}

function bindTilt(el, maxTilt = 6, liftPx = 10) {
  if (el.dataset.tiltBound === '1') return;
  el.dataset.tiltBound = '1';
  let rafId = null;

  el.addEventListener('pointermove', (e) => {
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      el.classList.add('is-tilting');
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -${Math.round(liftPx / 2)}px, ${liftPx}px)`;
    });
  });

  el.addEventListener('pointerleave', () => {
    if (rafId) cancelAnimationFrame(rafId);
    el.classList.remove('is-tilting');
    el.style.transform = '';
  });
}

// ============================================================================
// Interactive 3D Geometric Solids Theatre
// Kids can drag to spin real 3D Cube, Cuboid, Pyramid & Hexagonal Prism!
// ============================================================================
const SOLIDS_DATA = [
  {
    id: 'cube',
    nameEn: 'Cube',
    nameTe: 'ఘనం',
    faces: 6,
    edges: 12,
    vertices: 8,
    realLife: 'Dice 🎲, Rubik’s Cube, Gift Box',
    descEn: 'All 6 faces are equal squares. Spin it to count every face!',
    descTe: '6 ముఖాలు సమాన చతురస్రాలు. తిప్పి ప్రతి ముఖాన్ని లెక్కించండి!',
  },
  {
    id: 'cuboid',
    nameEn: 'Cuboid',
    nameTe: 'దీర్ఘఘనం',
    faces: 6,
    edges: 12,
    vertices: 8,
    realLife: 'Book 📘, Brick 🧱, Pencil Box',
    descEn: 'Like a stretched cube with rectangular faces opposite each other.',
    descTe: 'ఎదురెదురు ముఖాలు సమాన దీర్ఘచతురస్రాలు.',
  },
  {
    id: 'pyramid',
    nameEn: 'Square Pyramid',
    nameTe: 'పిరమిడ్',
    faces: 5,
    edges: 8,
    vertices: 5,
    realLife: 'Egyptian Pyramid, Tent ⛺, Temple Gopuram',
    descEn: '1 square base and 4 triangles meeting smoothly at 1 top apex!',
    descTe: '1 చతురస్ర ఆధారం మరియు పైన కలిసే 4 త్రిభుజ ముఖాలు.',
  },
  {
    id: 'prism',
    nameEn: 'Hexagonal Prism',
    nameTe: 'షడ్భుజాకార పట్టకం',
    faces: 8,
    edges: 18,
    vertices: 12,
    realLife: 'Pencil ✏️, Honeycomb, Nut Bolt',
    descEn: 'Two flat hexagons joined by 6 smooth side rectangles!',
    descTe: 'రెండు షడ్భుజ ముఖాలను కలిపే 6 దీర్ఘచతురస్ర పక్కలు.',
  },
];

function buildSolidMarkup(id) {
  if (id === 'cube') {
    return `
      <div class="solid-face cube-face cube-front">Front</div>
      <div class="solid-face cube-face cube-back">Back</div>
      <div class="solid-face cube-face cube-right">Right</div>
      <div class="solid-face cube-face cube-left">Left</div>
      <div class="solid-face cube-face cube-top">Top</div>
      <div class="solid-face cube-face cube-bottom">Base</div>
    `;
  }
  if (id === 'cuboid') {
    return `
      <div class="solid-face cuboid-fb cuboid-front">Front</div>
      <div class="solid-face cuboid-fb cuboid-back">Back</div>
      <div class="solid-face cuboid-lr cuboid-right">Side</div>
      <div class="solid-face cuboid-lr cuboid-left">Side</div>
      <div class="solid-face cuboid-tb cuboid-top">Top</div>
      <div class="solid-face cuboid-tb cuboid-bottom">Base</div>
    `;
  }
  if (id === 'pyramid') {
    const tri = (fill, label) => `
      <svg viewBox="0 0 140 156" preserveAspectRatio="none">
        <polygon points="70,0 140,156 0,156" fill="${fill}" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
        <text x="70" y="122" text-anchor="middle" fill="#FFFFFF" font-family="Fredoka,sans-serif" font-size="16" font-weight="700">${label}</text>
      </svg>`;
    return `
      <div class="solid-face pyramid-base">Base</div>
      <div class="solid-face pyramid-side pyramid-front">${tri('rgba(5,150,105,0.92)', '1')}</div>
      <div class="solid-face pyramid-side pyramid-right">${tri('rgba(2,132,199,0.92)', '2')}</div>
      <div class="solid-face pyramid-side pyramid-back">${tri('rgba(245,158,11,0.92)', '3')}</div>
      <div class="solid-face pyramid-side pyramid-left">${tri('rgba(15,118,110,0.92)', '4')}</div>
    `;
  }
  // Hexagonal prism (6 sides width=76, apothem=65.8)
  const colors = ['#059669', '#0284C7', '#D97706', '#047857', '#0369A1', '#F59E0B'];
  const sides = colors
    .map(
      (c, i) =>
        `<div class="solid-face prism-side" style="background:${c}E8;transform:rotateY(${i * 60}deg) translateZ(65.8px);">${i + 1}</div>`
    )
    .join('');
  const hexSvg = (fill) => `
    <svg viewBox="0 0 152 132" width="152" height="132">
      <polygon points="38,0 114,0 152,66 114,132 38,132 0,66" fill="${fill}" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    </svg>`;
  return `
    ${sides}
    <div class="solid-face prism-cap" style="transform:translateY(-68px) rotateX(90deg);">${hexSvg('#FBBF24E8')}</div>
    <div class="solid-face prism-cap" style="transform:translateY(68px) rotateX(-90deg);">${hexSvg('#B45309E8')}</div>
  `;
}

export function render3DShapesStudio(container) {
  let activeId = 'cube';
  let rotX = -22;
  let rotY = 32;
  let autoOrbit = !REDUCED_MOTION();
  let glassMode = false;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let rafId = null;

  function render() {
    const solid = SOLIDS_DATA.find((s) => s.id === activeId) || SOLIDS_DATA[0];
    container.innerHTML = `
      <div class="lab-panel anim-fade-up" id="shapes-3d-panel">
        <div class="lab-header">
          <div>
            <h2>
              <span class="lang-en">🧊 Cinematic 3D Shapes Theatre</span>
              <span class="lang-te">3D ఆకారాల వేదిక</span>
            </h2>
            <p>Drag with your finger or mouse to spin real 3D solids and inspect faces, edges &amp; corners!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${autoOrbit ? 'btn-maths' : 'btn-soft'}" id="s3d-orbit-btn">${autoOrbit ? '⏸ Pause Spin' : '▶ Auto-Spin'}</button>
            <button class="btn btn-sm ${glassMode ? 'btn-english' : 'btn-soft'}" id="s3d-glass-btn">💎 ${glassMode ? 'Solid View' : 'X-Ray Glass'}</button>
          </div>
        </div>

        <div class="theatre-3d-shell">
          <div class="stage-3d-viewport" id="s3d-viewport" aria-label="Interactive draggable 3D ${solid.nameEn}">
            <div class="stage-3d-shadow"></div>
            <div class="solid-3d-pivot ${glassMode ? 'is-glass' : ''}" id="s3d-pivot" style="transform:rotateX(${rotX}deg) rotateY(${rotY}deg);">
              ${buildSolidMarkup(activeId)}
            </div>
            <span class="stage-3d-hint">👆 Drag to spin in 3D</span>
          </div>

          <div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <h3 style="font-size:1.55rem;color:var(--maths-dark);">${solid.nameEn} <span class="te" style="color:var(--telugu-dark);">(${solid.nameTe})</span></h3>
              <button class="btn btn-soft btn-sm" id="s3d-speak-btn">🔊 Listen</button>
            </div>
            <p style="color:var(--ink-secondary);margin-top:6px;">
              <span class="lang-en">${solid.descEn}</span>
              <span class="lang-te te">${solid.descTe}</span>
            </p>

            <div class="solid-stats-grid">
              <div class="solid-stat-pill"><strong>${solid.faces}</strong><span>Faces</span></div>
              <div class="solid-stat-pill"><strong>${solid.edges}</strong><span>Edges</span></div>
              <div class="solid-stat-pill"><strong>${solid.vertices}</strong><span>Corners</span></div>
            </div>

            <div class="lesson-example" style="background:#FFFFFF;border:1.5px solid var(--maths-border);margin-bottom:14px;">
              <strong>Seen in real life:</strong> ${solid.realLife}
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
              ${SOLIDS_DATA.map((s) => `
                <button class="btn btn-sm ${s.id === activeId ? 'btn-maths' : 'btn-soft'}" data-solid="${s.id}">${s.nameEn}</button>
              `).join('')}
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-soft btn-sm" data-snap="0,0">Front</button>
              <button class="btn btn-soft btn-sm" data-snap="-88,0">Top</button>
              <button class="btn btn-soft btn-sm" data-snap="-28,45">Corner 3D</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const pivot = container.querySelector('#s3d-pivot');
    const viewport = container.querySelector('#s3d-viewport');

    function applyTransform() {
      if (pivot) pivot.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    }

    function stopLoop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    function startLoop() {
      stopLoop();
      if (!autoOrbit || REDUCED_MOTION()) return;
      const tick = () => {
        if (!document.body.contains(pivot) || !autoOrbit) { stopLoop(); return; }
        if (!dragging) {
          rotY = (rotY + 0.45) % 360;
          applyTransform();
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    viewport.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      pivot.classList.remove('is-snapping');
      viewport.setPointerCapture?.(e.pointerId);
      recordAction('maths-lab');
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.65;
      rotX = Math.max(-89, Math.min(89, rotX - dy * 0.65));
      applyTransform();
    });

    const endDrag = () => { dragging = false; };
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    container.querySelector('#s3d-orbit-btn').addEventListener('click', () => {
      autoOrbit = !autoOrbit;
      playTap();
      render();
    });

    container.querySelector('#s3d-glass-btn').addEventListener('click', () => {
      glassMode = !glassMode;
      playHop();
      pivot.classList.toggle('is-glass', glassMode);
      container.querySelector('#s3d-glass-btn').textContent = `💎 ${glassMode ? 'Solid View' : 'X-Ray Glass'}`;
      container.querySelector('#s3d-glass-btn').classList.toggle('btn-english', glassMode);
      container.querySelector('#s3d-glass-btn').classList.toggle('btn-soft', !glassMode);
    });

    container.querySelector('#s3d-speak-btn').addEventListener('click', () => {
      speak(`${solid.nameEn}. It has ${solid.faces} faces, ${solid.edges} edges, and ${solid.vertices} corners.`, 'en-IN');
    });

    container.querySelectorAll('[data-solid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.solid;
        rotX = -22;
        rotY = 32;
        playTap();
        stopLoop();
        render();
      });
    });

    container.querySelectorAll('[data-snap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [tx, ty] = btn.dataset.snap.split(',').map(Number);
        autoOrbit = false;
        rotX = tx;
        rotY = ty;
        pivot.classList.add('is-snapping');
        applyTransform();
        container.querySelector('#s3d-orbit-btn').textContent = '▶ Auto-Spin';
        container.querySelector('#s3d-orbit-btn').className = 'btn btn-sm btn-soft';
        playTap();
      });
    });

    startLoop();
  }

  render();
}
