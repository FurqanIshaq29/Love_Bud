/* Canvas particle system: hearts, sparkles, petals, confetti, fireworks. */
const FX = (() => {
  const cv = document.getElementById('fx'), c = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colors = ['#FF6B9D', '#FFE4EC', '#D9A5A0', '#FFD27A'];
  const heart = new Path2D('M0 9C-7 4-11 0-11-5c0-7 8-8 11-2 3-6 11-5 11 2 0 5-4 9-11 14Z');
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = () => colors[Math.random() * colors.length | 0];
  let W, H, parts = [], mode = 'love', last = performance.now(), clock = 0;

  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0);
  }
  function add(type, x, y, o = {}) {
    if (parts.length < (W < 600 ? 260 : 450))
      parts.push({ type, x, y, vx: 0, vy: 0, g: 0, s: 1, a: rand(0, 6), life: 8, color: pick(), ...o });
  }
  function ambient() {
    add('heart', rand(0, W), H + 20, { vy: -rand(25, 60), s: rand(.4, 1.2), life: H / 30 });
    add('star', rand(0, W), rand(0, H), { s: rand(1, 2.6), life: rand(2, 4) });
    if (mode !== 'love') add('petal', rand(0, W), -20, { vy: rand(35, 80), vx: rand(-20, 20), s: rand(.7, 1.4), life: H / 35, color: '#e8457a' });
  }
  function burst(x, y, n = 80, type = 'heart') {
    for (let i = 0; i < (calm ? n / 5 : n); i++) {
      const a = rand(0, 7), v = rand(60, 330);
      add(type, x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 90, s: type === 'star' ? rand(1.5, 3) : rand(.4, 1.3), life: rand(1.4, 3) });
    }
  }
  function firework() {
    burst(rand(W * .1, W * .9), rand(H * .1, H * .5), 45, 'star');
    add('confetti', rand(0, W), -10, { vy: rand(80, 160), s: rand(.7, 1.2), life: 6 });
  }
  function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now; clock += dt;
    if (clock > (calm ? 1.5 : .22)) { clock = 0; ambient(); }
    if (mode === 'finale' && !calm && Math.random() < dt * 1.3) firework();
    c.clearRect(0, 0, W, H);
    parts = parts.filter(p => (p.life -= dt) > 0);
    for (const p of parts) {
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += dt * 2;
      if (p.g) p.vx *= 1 - dt;
      c.save();
      c.translate(p.x, p.y);
      c.globalAlpha = Math.min(p.life, 1) * (p.type === 'star' ? .55 + .45 * Math.sin(p.a * 3) : .8);
      c.fillStyle = p.color;
      if (p.type === 'heart') { c.scale(p.s, p.s); c.fill(heart); }
      else if (p.type === 'star') {
        c.beginPath(); c.arc(0, 0, p.s, 0, 7); c.fill();
        c.globalAlpha *= .2; c.beginPath(); c.arc(0, 0, p.s * 3.5, 0, 7); c.fill();
      } else if (p.type === 'petal') {
        c.rotate(p.a); c.scale(p.s, p.s * Math.abs(Math.sin(p.a)) + .2);
        c.beginPath(); c.ellipse(0, 0, 9, 6, 0, 0, 7); c.fill();
      } else { c.rotate(p.a * 2); c.fillRect(-4 * p.s, -2, 8 * p.s, 5); }
      c.restore();
    }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', resize);
  resize(); requestAnimationFrame(frame);
  return { burst, firework, setMode: m => { mode = m; } };
})();
