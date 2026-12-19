/* HijyenLab · Müşteri panelleri. Sayfanın sonunda bir kez yükleyin. */
(() => {
  const box = document.getElementById('musteri-panelleri');
  if (!box) return;
  document.documentElement.classList.add('mp-js');
  const panels = [...box.querySelectorAll('.mp-panel')];
  const bigs = panels.map((p) => p.querySelector('.mp-big'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // panel ekranı doldurunca gelişini bir kez oynatır
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('on'); }), { threshold: 0.6 });
    panels.forEach((p) => io.observe(p));
  } else panels.forEach((p) => p.classList.add('on'));

  // dev isimler kenardan kenara; telefonda dikey
  const fit = () => bigs.forEach((el) => {
    el.style.fontSize = '100px';
    const vert = innerWidth < 700;
    el.toggleAttribute('data-v', vert);
    el.style.fontSize = vert
      ? `${Math.min(innerHeight * .72 / el.scrollWidth * 100, innerWidth * 1.15)}px`
      : `${Math.min(innerWidth * .96 / el.scrollWidth * 100, innerHeight * .42)}px`;
  });
  addEventListener('resize', fit); document.fonts?.ready.then(fit); fit();

  // Sayfalama: panellerin içinde her hareket tam bir panel, hep aynı 0,75 sn'lik geçiş.
  // Panellerin üstü ve altı normal kaydırılır.
  const top = () => box.offsetTop, end = () => box.offsetTop + box.offsetHeight;
  const stops = () => [...panels.map((p) => p.offsetTop), end()];
  // yaklaşırken (yarım ekran kala) yakalar, ilk paneli tam yerine oturtur
  const inPaged = (dir) => dir > 0
    ? scrollY > top() - innerHeight * .5 && scrollY < Math.min(end(), document.documentElement.scrollHeight - innerHeight) - 2
    : scrollY > top() + 2 && scrollY < end() + innerHeight * .5;
  let busy = false;
  function go(dir) {
    const st = stops(), y = scrollY;
    const target = dir > 0 ? st.find((v) => v > y + 2) : st.slice(0, -1).reverse().find((v) => v < y - 2);
    if (target === undefined || busy) return;
    busy = true;
    const from = y, t0 = performance.now(), D = reduced ? 1 : 750;
    const step = (n) => {
      const k = Math.min(1, (n - t0) / D);
      const e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      scrollTo(0, from + (target - from) * e);
      if (k < 1) requestAnimationFrame(step); else setTimeout(() => { busy = false; }, 80);
    };
    requestAnimationFrame(step);
  }
  let lastWheel = 0;
  addEventListener('wheel', (e) => {
    const dir = Math.sign(e.deltaY);
    if (!dir || !inPaged(dir)) return;
    e.preventDefault();
    const now = performance.now(), fresh = now - lastWheel > 260;
    lastWheel = now;
    if (fresh && !busy) go(dir);
  }, { passive: false });
  let y0 = null;
  addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (y0 === null) return;
    const dir = Math.sign(y0 - e.touches[0].clientY);
    if (dir && inPaged(dir)) e.preventDefault();
  }, { passive: false });
  addEventListener('touchend', (e) => {
    if (y0 === null) return;
    const dy = y0 - e.changedTouches[0].clientY; y0 = null;
    if (Math.abs(dy) > 24 && inPaged(Math.sign(dy))) go(Math.sign(dy));
  });
  addEventListener('keydown', (e) => {
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!dir || !inPaged(dir) || e.target.closest('input,textarea,select')) return;
    e.preventDefault(); go(dir);
  });
})();
