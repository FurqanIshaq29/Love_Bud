/* The runaway NO button. */
const Runaway = (() => {
  const teases = ['Nice try 😄', 'Catch me! 🙈', 'Try YES 💕', 'NO 🙈'];
  const hit = (a, b, m) => a.left < b.right + m && a.right > b.left - m && a.top < b.bottom + m && a.bottom > b.top - m;
  const box = (x, y, w, h) => ({ left: x, top: y, right: x + w, bottom: y + h });

  function setup(btn) {
    const yes = btn.parentElement.querySelector('.yes');
    let count = 0, last = 0, spacer;

    function flee(px, py) {
      if (performance.now() - last < 160 || btn.closest('.scene:not(.on)')) return;
      last = performance.now();
      const from = btn.getBoundingClientRect();
      if (!spacer) { // hold its place so YES never shifts, then move to <body>
        spacer = document.createElement('span');
        spacer.style.cssText = `display:inline-block;width:${from.width}px;height:${from.height}px`;
        btn.before(spacer);
        btn.classList.add('run');
        btn.style.left = from.left + 'px'; btn.style.top = from.top + 'px';
        document.body.append(btn);
        btn.offsetWidth; // apply start position before animating
      }
      btn.textContent = teases[count++ % teases.length];
      const w = btn.offsetWidth, h = btn.offsetHeight, m = 16;
      const maxX = document.documentElement.clientWidth - w - m;
      const maxY = (window.visualViewport?.height || innerHeight) - h - m;
      const y0 = yes.getBoundingClientRect();
      let x = m, y = m;
      for (let i = 0; i < 80; i++) {
        const tx = m + Math.random() * Math.max(0, maxX - m);
        const ty = m + Math.random() * Math.max(0, maxY - m);
        const to = box(tx, ty, w, h);
        if (hit(to, y0, 24)) continue;
        if (i < 60 && [...yes.closest('.inner').querySelectorAll('h1,h2,p')].some(e => hit(to, e.getBoundingClientRect(), 4))) { x = tx; y = ty; continue; }
        x = tx; y = ty;
        const near = px != null && hit(to, box(px, py, 0, 0), 60);
        const crosses = [.25, .5, .75].some(t =>
          hit(box(from.left + (tx - from.left) * t, from.top + (ty - from.top) * t, w, h), y0, 0));
        if (!near && !crosses) break;
      }
      btn.style.left = x + 'px'; btn.style.top = y + 'px';
    }

    const near = e => {
      const r = btn.getBoundingClientRect();
      if (hit(r, box(e.clientX, e.clientY, 0, 0), e.pointerType === 'mouse' ? 30 : 18)) flee(e.clientX, e.clientY);
    };
    addEventListener('pointermove', near);
    addEventListener('pointerdown', near);
    btn.addEventListener('pointerenter', e => flee(e.clientX, e.clientY));
    btn.addEventListener('click', e => { e.preventDefault(); flee(e.clientX, e.clientY); });
    addEventListener('resize', () => { if (spacer) { last = 0; flee(); } });

    return { hide: () => { btn.style.display = 'none'; } };
  }
  return { setup };
})();
