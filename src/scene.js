// Night sky and fireworks on a canvas. No DOM text is written here.
export const MAX_PARTICLES = 400;
const COLORS = ["#ffd166", "#ef476f", "#06d6a0", "#118ab2", "#ffffff", "#f78c6b"];

export function burst(x, y, rand = Math.random, count = 60) {
  const color = COLORS[Math.floor(rand() * COLORS.length)];
  const particles = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const speed = 60 + rand() * 120;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.9 + rand() * 0.6,
      age: 0,
      color,
    });
  }
  return particles;
}

export function step(particles, dt, gravity = 90) {
  for (const p of particles) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += gravity * dt;
    p.vx *= 0.99;
  }
  return particles.filter((p) => p.age < p.life);
}

export function createSky(canvas, { reducedMotion = false } = {}) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  let stars = [];
  let width = 0;
  let height = 0;
  let last = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.7,
      r: Math.random() * 1.3 + 0.2,
    }));
  }

  function launch(x = Math.random() * width, y = Math.random() * height * 0.5) {
    if (particles.length >= MAX_PARTICLES) return;
    particles = particles.concat(burst(x, y, Math.random, reducedMotion ? 20 : 60));
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#0b1030";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#ffffff";
    ctx.globalAlpha = 0.5;
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    particles = step(particles, dt);
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
  return { launch };
}
