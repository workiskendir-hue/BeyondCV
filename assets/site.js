// Progressive enhancement. Every page stays readable without JavaScript.
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Header border once the page scrolls, back-to-top button.
  const top = document.querySelector('.top'), up = document.querySelector('.to-top');
  const onScroll = () => {
    const y = scrollY;
    top && top.classList.toggle('scrolled', y > 8);
    if (up) { up.hidden = false; up.classList.toggle('show', y > innerHeight * 1.2); }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  up && up.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  if (top) document.documentElement.style.setProperty('--hdr', top.offsetHeight + 'px');

  // Industry words: hover, focus or tap shows the company logo.
  const data = document.getElementById('ind-data');
  if (data) {
    const info = JSON.parse(data.textContent);
    const pop = document.createElement('div'); pop.className = 'ind-pop'; pop.setAttribute('role', 'tooltip'); document.body.append(pop);
    let cur = null, openedAt = 0;
    const place = el => { const r = el.getBoundingClientRect(), p = pop.getBoundingClientRect(); pop.style.left = Math.max(8, Math.min(innerWidth - p.width - 8, r.left + r.width / 2 - p.width / 2)) + scrollX + 'px'; pop.style.top = r.top + scrollY - p.height - 10 + 'px'; };
    const open = el => {
      const d = info[el.dataset.ind]; if (!d) return;
      if (cur && cur !== el) close();
      cur = el; openedAt = Date.now();
      pop.innerHTML = (d.logo ? `<img src="${d.logo}" alt="">` : '') + `<b></b>` + (d.note ? '<span></span>' : '');
      pop.querySelector('b').textContent = d.name; if (d.note) pop.querySelector('span').textContent = d.note;
      el.classList.add('on'); el.setAttribute('aria-expanded', 'true');
      place(el); pop.classList.add('show');
      const img = pop.querySelector('img'); if (img && !img.complete) img.onload = () => place(el);
    };
    const close = () => { if (!cur) return; cur.classList.remove('on'); cur.setAttribute('aria-expanded', 'false'); cur = null; pop.classList.remove('show'); };
    for (const el of $$('.ind')) {
      el.addEventListener('mouseenter', () => open(el));
      el.addEventListener('mouseleave', close);
      el.addEventListener('focus', () => open(el));
      el.addEventListener('blur', close);
      el.addEventListener('click', () => { if (cur === el && Date.now() - openedAt > 350) close(); else open(el); });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cur === el ? close() : open(el); } if (e.key === 'Escape') close(); });
    }
    document.addEventListener('pointerdown', e => { if (cur && !e.target.closest('.ind')) close(); });
    addEventListener('resize', () => cur && place(cur));
    addEventListener('keydown', e => e.key === 'Escape' && close());
  }

  // Recommendations: read more, original / translation.
  for (const r of $$('.rec')) {
    const more = r.querySelector('.rec-more'), sw = r.querySelector('.rec-sw');
    const texts = $$('.rec-text', r);
    const visible = () => texts.find(x => !x.hidden);
    const check = () => { const v = visible(); more.hidden = v.scrollHeight <= v.clientHeight + 2 && !v.classList.contains('open'); };
    more.addEventListener('click', () => {
      const openNow = !visible().classList.contains('open');
      texts.forEach(x => x.classList.toggle('open', openNow));
      more.setAttribute('aria-expanded', openNow); more.textContent = openNow ? more.dataset.less : more.dataset.more;
    });
    if (sw) sw.addEventListener('click', () => {
      const showOrig = sw.getAttribute('aria-pressed') !== 'true';
      texts[0].hidden = showOrig; texts[1].hidden = !showOrig;
      sw.setAttribute('aria-pressed', showOrig); sw.textContent = showOrig ? sw.dataset.b : sw.dataset.a;
      more.setAttribute('aria-controls', visible().id || ''); check();
    });
    requestAnimationFrame(check);
  }

  // Case table of contents follows the reading position.
  const toc = document.querySelector('.toc');
  if (toc && 'IntersectionObserver' in window) {
    const links = new Map($$('a', toc).map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); links.get(e.target.id)?.classList.add('on'); } }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
  }
})();
