// ============================================================================
// Medhavyoma (మేధావ్యోమ) — Celebratory Confetti Canvas
// ============================================================================

let canvas = null;
let ctx = null;
let particles = [];
let rafId = null;

const COLORS = ['#F59E0B', '#059669', '#0284C7', '#E11D48', '#FBBF24', '#34D399', '#38BDF8'];

function ensureCanvas() {
  if (!canvas) {
    canvas = document.getElementById('confetti-canvas');
    if (!canvas) return false;
    ctx = canvas.getContext('2d');
  }
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  return true;
}

export function launchConfetti(count = 65) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!ensureCanvas()) return;

  const cx = window.innerWidth * 0.5;
  const cy = window.innerHeight * 0.35;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 8;
    particles.push({
      x: cx + (Math.random() - 0.5) * 140,
      y: cy + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4.5,
      size: 6 + Math.random() * 7,
      color: COLORS[i % COLORS.length],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      life: 1,
    });
  }

  if (!rafId) animate();
}

function animate() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.life > 0.02);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.24;
    p.vx *= 0.99;
    p.rotation += p.vRot;
    p.life -= 0.015;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
    ctx.restore();
  });

  if (particles.length > 0) {
    rafId = requestAnimationFrame(animate);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    rafId = null;
  }
}
