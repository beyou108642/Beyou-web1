export function initParticles(canvas) {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const particles = [];
  const count = 48;
  let w = 0;
  let h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function makeParticle() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.6 + 0.2
    };
  }

  function seed() {
    particles.length = 0;
    for (let i = 0; i < count; i += 1) particles.push(makeParticle());
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -8 || p.x > w + 8) p.vx *= -1;
      if (p.y < -8 || p.y > h + 8) p.vy *= -1;

      ctx.beginPath();
      ctx.fillStyle = `rgba(100, 175, 255, ${p.alpha})`;
      ctx.shadowColor = "rgba(97, 176, 255, 0.8)";
      ctx.shadowBlur = 10;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  seed();
  draw();
  window.addEventListener("resize", resize);
}
