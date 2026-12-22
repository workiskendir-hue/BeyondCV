// Progressive enhancement for interactive blocks. Everything stays readable without JavaScript.
{
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ecosystem: one product panel at a time
  for (const eco of document.querySelectorAll('[data-viz=ecosystem]')) {
    const btns = [...eco.querySelectorAll('.eco-btn')];
    const select = b => {
      for (const x of btns) {
        const on = x === b;
        x.setAttribute('aria-pressed', on);
        document.getElementById(x.getAttribute('aria-controls')).classList.toggle('on', on);
      }
    };
    btns.forEach(b => b.addEventListener('click', () => select(b)));
    const start = btns.find(b => b.getAttribute('aria-controls') === 'eco-app') || btns[0];
    select(start);
  }

  // Tabs (heartbeat scales)
  for (const box of document.querySelectorAll('[data-viz=tabs]')) {
    const tabs = [...box.querySelector(':scope > .seg-tabs').querySelectorAll('[role=tab]')];
    const show = t => {
      for (const x of tabs) {
        const on = x === t;
        x.setAttribute('aria-selected', on);
        x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls'));
        p.hidden = !on; p.classList.toggle('on', on);
      }
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        const n = tabs[(i + d + tabs.length) % tabs.length];
        show(n); n.focus(); e.preventDefault();
      });
    });
    show(tabs[0]);
  }

  // Anatomy of a feature
  for (const ft of document.querySelectorAll('[data-viz=feature]')) {
    const text = JSON.parse(ft.querySelector('.ft-data').textContent);
    const steps = [...ft.querySelectorAll('.ft-steps button')];
    const desc = ft.querySelector('.ft-desc');
    let timer = null, cur = null;
    const pick = id => {
      cur = id;
      ft.classList.toggle('focus', !!id);
      for (const b of steps) b.setAttribute('aria-pressed', b.dataset.stage === id);
      for (const b of ft.querySelectorAll('.ft-b')) b.classList.toggle('hit', b.dataset.stage === id);
      if (id) desc.textContent = text[id];
    };
    steps.forEach(b => b.addEventListener('click', () => { stop(); pick(cur === b.dataset.stage ? null : b.dataset.stage); }));
    const playBtn = ft.querySelector('[data-act=play]');
    const label = playBtn.textContent;
    const stop = () => { clearInterval(timer); timer = null; playBtn.textContent = label; };
    playBtn.addEventListener('click', () => {
      if (timer) return stop();
      let i = 0; pick(steps[0].dataset.stage);
      playBtn.textContent = document.documentElement.lang === 'ru' ? 'Стоп' : 'Stop';
      timer = setInterval(() => {
        i++;
        if (i >= steps.length) { stop(); return; }
        pick(steps[i].dataset.stage);
      }, reduce ? 4000 : 2600);
    });
    ft.querySelector('[data-act=concurrent]').addEventListener('change', e => ft.classList.toggle('conc', e.target.checked));
  }

  // Highlight the current chapter in the case table of contents
  const toc = document.querySelector('.toc, .page-index .wrap');
  if (toc && 'IntersectionObserver' in window) {
    const links = new Map([...toc.querySelectorAll('a')].map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) {
        for (const a of links.values()) a.classList.remove('on');
        const a = links.get(en.target.id);
        if (a) { a.classList.add('on'); toc.scrollTo({ left: a.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' }); }
      }
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.chapter, main > section[id]').forEach(s => io.observe(s));
  }
}

// Lab filter
{
  for (const box of document.querySelectorAll('[data-viz=labfilter]')) {
    const chips = [...box.querySelectorAll('.chips button')];
    const items = [...box.querySelectorAll('.lab-list li')];
    const empty = box.querySelector('.empty');
    chips.forEach(c => c.addEventListener('click', () => {
      const f = c.dataset.f; let shown = 0;
      chips.forEach(x => x.setAttribute('aria-pressed', x === c));
      items.forEach(li => { const on = f === 'all' || li.dataset.type === f; li.hidden = !on; shown += on; });
      if (empty) empty.hidden = shown > 0;
    }));
  }
}

// v2: header state, reveal on scroll, card spotlight, count-up
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = document.querySelector('.top');
  addEventListener('scroll', () => top && top.classList.toggle('scrolled', scrollY > 8), { passive: true });
  if (!reduce && 'IntersectionObserver' in window) {
    const els = document.querySelectorAll('.band h2, .sec-head, .band .prose, .figures li, .work-grid li, .principles li, .lab-list li, .pulls figure, .decisions details, .ways li, .press li, .chapter, .case-lede, .rec');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 6) * 60 + 'ms'; io.observe(el); });
  }
  for (const a of document.querySelectorAll('.wg a')) a.addEventListener('pointermove', e => {
    const r = a.getBoundingClientRect(); a.style.setProperty('--mx', (e.clientX - r.left) + 'px'); a.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  if (!reduce) for (const b of document.querySelectorAll('[data-count]')) {
    const raw = b.dataset.count, m = raw.match(/^([^\d]*)([\d.]+)(.*)$/);
    if (!m) continue;
    const target = parseFloat(m[2]); let done = false;
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting || done) return; done = true; o.disconnect();
      const t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1200), v = target * (1 - Math.pow(1 - k, 3));
        b.textContent = m[1] + (Number.isInteger(target) ? Math.round(v) : v.toFixed(1)) + m[3]; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }).observe(b);
  }
}

// Recommendations: clamp long ones with a toggle
{
  for (const grid of document.querySelectorAll('.rec-grid')) {
    for (const f of grid.querySelectorAll('.rec[data-long]')) {
      f.classList.add('clamp');
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'rec-toggle'; b.textContent = grid.dataset.more; b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', () => { const open = f.classList.toggle('clamp') === false; b.textContent = open ? grid.dataset.less : grid.dataset.more; b.setAttribute('aria-expanded', open); });
      f.appendChild(b);
    }
  }
}

// v5 motion: header hide/show, tab indicator, gantt + image reveal
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = document.querySelector('.top');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    lastY = y;
  }, { passive: true });

  for (const tl of document.querySelectorAll('.seg-tabs[data-ind]')) {
    const ind = document.createElement('span'); ind.className = 'ind'; ind.setAttribute('aria-hidden', 'true'); tl.prepend(ind);
    const place = () => { const b = tl.querySelector('[aria-selected=true]'); if (!b) return; ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
    tl.addEventListener('click', () => requestAnimationFrame(place));
    tl.addEventListener('keydown', () => requestAnimationFrame(place));
    addEventListener('resize', place);
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(tl);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(place); place();
  }

  const targets = [...document.querySelectorAll('.gantt, .photo img, .talk img, .about-portrait')];
  targets.forEach(t => { if (t.tagName === 'IMG') t.classList.add('reveal-img'); });
  if (reduce || !('IntersectionObserver' in window)) targets.forEach(t => t.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(t => io.observe(t));
  }
}

// pipeline: idea → feature
for (const el of document.querySelectorAll('[data-viz="pipe"]')) {
  const data = JSON.parse(el.querySelector('.pipe-data').textContent);
  const btns = [...el.querySelectorAll('.pipe-steps button')];
  const ph = el.querySelector('.pipe-phase'), h = el.querySelector('.pipe-desc h4'), t = el.querySelector('.pipe-t');
  const show = i => { btns.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.classList.toggle('past', k < i); }); ph.textContent = document.documentElement.lang === 'en' ? `${data[i].ph} · step ${i + 1} of ${data.length}` : `${data[i].ph} · шаг ${i + 1} из ${data.length}`; h.textContent = data[i].h; t.textContent = data[i].t; };
  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
}

// back to top
(() => {
  const b = document.querySelector('.to-top'); if (!b) return;
  b.hidden = false;
  const on = () => b.classList.toggle('show', scrollY > innerHeight * 1.2);
  addEventListener('scroll', on, { passive: true }); on();
  b.addEventListener('click', e => { e.preventDefault(); const r = matchMedia('(prefers-reduced-motion: reduce)').matches; scrollTo({ top: 0, behavior: r ? 'auto' : 'smooth' }); document.querySelector('.brand')?.focus({ preventScroll: true }); });
})();

// header height for sticky sub-bars
(() => { const t = document.querySelector('.top'); if (!t) return; const set = () => document.documentElement.style.setProperty('--hdr', t.offsetHeight + 'px'); set(); addEventListener('resize', set); if ('ResizeObserver' in window) new ResizeObserver(set).observe(t); })();

// v13: рекомендации — оригинал/перевод, «Читать полностью», «Показать ещё»
for (const m of document.querySelectorAll('.rcm')) {
  m.addEventListener('click', e => {
    const sw = e.target.closest('.rc-sw');
    if (sw) { const f = sw.closest('.rc'); const on = sw.getAttribute('aria-pressed') !== 'true'; sw.setAttribute('aria-pressed', on); sw.textContent = on ? sw.dataset.b : sw.dataset.a; f.querySelector('.rc-tr').hidden = on; f.querySelector('.rc-or').hidden = !on; f.querySelector('.rc-note').textContent = on ? 'Оригинал на английском' : 'Перевод с английского'; return; }
    const mo = e.target.closest('.rc-more');
    if (mo) { const f = mo.closest('.rc'); const open = f.classList.toggle('open'); mo.setAttribute('aria-expanded', open); mo.textContent = open ? mo.dataset.b : mo.dataset.a; return; }
    const all = e.target.closest('.rc-all');
    if (all) { m.classList.add('open'); all.setAttribute('aria-expanded', 'true'); const first = m.querySelector('[data-more-row] .rec-name'); if (first) first.focus({ preventScroll: true }); }
  });
}
// v13: «Подход» — четыре направления, одна панель, прямые ссылки #discovery …
for (const box of document.querySelectorAll('[data-viz=dirs]')) {
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const show = (t, push) => {
    for (const x of tabs) { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }
    if (push) history.replaceState(null, '', '#' + t.getAttribute('aria-controls'));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t, true));
    t.addEventListener('keydown', e => {
      const k = e.key; const d = k === 'ArrowRight' || k === 'ArrowDown' ? 1 : k === 'ArrowLeft' || k === 'ArrowUp' ? -1 : 0;
      let n = d ? tabs[(i + d + tabs.length) % tabs.length] : k === 'Home' ? tabs[0] : k === 'End' ? tabs.at(-1) : null;
      if (!n) return; e.preventDefault(); show(n, true); n.focus();
    });
  });
  const fromHash = () => tabs.find(t => '#' + t.getAttribute('aria-controls') === location.hash);
  box.classList.add('ready');
  show(fromHash() || tabs[0], false);
  addEventListener('hashchange', () => { const t = fromHash(); if (t) { show(t, false); box.scrollIntoView({ block: 'start' }); } });
  if (fromHash()) requestAnimationFrame(() => box.scrollIntoView({ block: 'start' }));
}

// v13 demo: 5x5 balance (same model as 5x5.kz)
for (const el of document.querySelectorAll('[data-viz=x5n]')) {
  const ru = el.dataset.lang === 'ru';
  const D = JSON.parse(el.querySelector('.x5-data').textContent);
  const P = D.players.map((p, i) => ({ ...p, i, name: (ru ? 'Игрок ' : 'Player ') + String.fromCharCode(65 + i), s: 0.5 * p.c + 0.5 * p.f }));
  const splits = [];
  (function rec(start, cur) { if (cur.length === 5) { if (!cur.includes(0)) return; const A = cur.slice(), B = P.map(p => p.i).filter(i => !A.includes(i)); splits.push({ A, B }); return; } for (let i = start; i < 10; i++) rec(i + 1, [...cur, i]); })(0, []);
  const avg = T => T.reduce((x, i) => x + P[i].s, 0) / T.length;
  splits.forEach(v => { v.diff = Math.abs(avg(v.A) - avg(v.B)); }); splits.sort((x, y) => x.diff - y.diff);
  let cur = { A: [...splits[0].A], B: [...splits[0].B] }, vi = 0, pick = null;
  const teams = el.querySelector('.x5n-teams'), sum = el.querySelector('.x5n-sum'), barA = el.querySelector('.x5n-bar .a'), barB = el.querySelector('.x5n-bar .b');
  const spark = l5 => { const w = 54, h = 18, mx = 2.2; return `<svg class="sp" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="${l5.map((v, k) => `${(k * (w - 4) / 4 + 2).toFixed(1)},${(h - 2 - Math.min(v, mx) / mx * (h - 4)).toFixed(1)}`).join(' ')}"/></svg>`; };
  const rank = () => { const d = Math.abs(avg(cur.A) - avg(cur.B)); return splits.filter(v => v.diff < d - 1e-9).length + 1; };
  const draw = () => {
    const a = avg(cur.A), b = avg(cur.B), pA = 1 / (1 + Math.exp(-10 * (a - b)));
    teams.innerHTML = [['A', cur.A, a], ['B', cur.B, b]].map(([t, T, s]) => `<div class="x5n-team"><h4><span>${ru ? 'Команда' : 'Team'} ${t}</span><span>${ru ? 'сила' : 'strength'} ${s.toFixed(2)}</span></h4><ul>${T.slice().sort((x, y) => P[y].s - P[x].s).map(i => { const p = P[i]; return `<li><button type="button" data-i="${i}" aria-pressed="${pick === i}"><span class="nm">${p.name}</span><span class="gm">${p.n} ${ru ? 'карт' : 'maps'}</span>${spark(p.l5)}<span class="st">${p.s.toFixed(2)}</span></button></li>`; }).join('')}</ul></div>`).join('');
    const pa = Math.round(pA * 100); barA.style.width = pa + '%'; barB.style.width = (100 - pa) + '%'; barA.textContent = 'A ' + pa + '%'; barB.textContent = 'B ' + (100 - pa) + '%';
    const r = rank();
    sum.textContent = ru ? `Разница силы ${Math.abs(a - b).toFixed(3)} · ${r === 1 ? 'лучший из 126 вариантов' : r + '-й из 126 вариантов по ровности'}` : `Strength gap ${Math.abs(a - b).toFixed(3)} · ${r === 1 ? 'the best of 126 splits' : 'number ' + r + ' of 126 by evenness'}`;
  };
  teams.addEventListener('click', e => {
    const btn = e.target.closest('button[data-i]'); if (!btn) return; const i = +btn.dataset.i;
    if (pick === null || pick === i) { pick = pick === i ? null : i; draw(); teams.querySelector(`[data-i="${i}"]`)?.focus(); return; }
    const inA = x => cur.A.includes(x);
    if (inA(pick) === inA(i)) { pick = i; draw(); teams.querySelector(`[data-i="${i}"]`)?.focus(); return; }
    const [x, y] = inA(pick) ? [pick, i] : [i, pick];
    cur.A = cur.A.map(k => k === x ? y : k); cur.B = cur.B.map(k => k === y ? x : k); pick = null; draw();
    teams.querySelector(`[data-i="${i}"]`)?.focus();
  });
  el.querySelector('.x5n-best').addEventListener('click', () => { vi = 0; cur = { A: [...splits[0].A], B: [...splits[0].B] }; pick = null; draw(); });
  el.querySelector('.x5n-next').addEventListener('click', () => { vi = (vi + 1) % 5; cur = { A: [...splits[vi].A], B: [...splits[vi].B] }; pick = null; draw(); });
  draw();
}

// v13 demo: akyn.kz
for (const el of document.querySelectorAll('[data-viz=akn]')) {
  const gate = el.querySelector('.akn-gate'), site = el.querySelector('.akn-site');
  el.querySelector('.akn-enter').addEventListener('click', () => { gate.hidden = true; site.hidden = false; site.querySelector('[role=tab]').focus(); });
  const tabs = [...el.querySelectorAll('.akn-tabs [role=tab]')];
  tabs.forEach(t => t.addEventListener('click', () => { tabs.forEach(x => x.setAttribute('aria-selected', x === t)); el.querySelectorAll('.akn-p').forEach(p => p.hidden = p.dataset.p !== t.dataset.p); }));
  el.querySelector('.akn-ch').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const x of el.querySelectorAll('.akn-ch button')) { const on = x === b && x.getAttribute('aria-expanded') !== 'true'; x.setAttribute('aria-expanded', on); x.nextElementSibling.hidden = !on; } });
  for (const lb of el.querySelectorAll('.akn-lang button')) lb.addEventListener('click', () => { const kk = lb.dataset.l === 'kk'; el.querySelectorAll('.akn-lang button').forEach(x => x.setAttribute('aria-pressed', x === lb)); el.querySelectorAll('.akn-ch button').forEach(b => { const t = b.querySelector('.t'); t.textContent = kk ? b.dataset.kk : b.dataset.loc; t.lang = kk ? 'kk' : ''; }); });
  const ld = el.querySelector('.akn-load');
  ld.addEventListener('click', () => { const f = document.createElement('iframe'); f.title = 'SoundCloud'; f.loading = 'lazy'; f.allow = 'encrypted-media'; f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(ld.dataset.src) + '&auto_play=false&visual=false&show_comments=false'; el.querySelector('.akn-frame').replaceChildren(f); ld.hidden = true; });
}

// v13 demo: VOKO — order, edit with one phrase, barista view
for (const el of document.querySelectorAll('[data-viz=vkn]')) {
  const ru = el.dataset.lang === 'ru';
  const M = JSON.parse(el.querySelector('.vkn-menu').textContent);
  const SZ = { S: 250, M: 350, L: 450 }, SZP = { S: -200, M: 0, L: 300 }, MILK = { oat: [ru ? 'овсяное' : 'oat', 300], alm: [ru ? 'миндальное' : 'almond', 300], coc: [ru ? 'кокосовое' : 'coconut', 300], reg: [ru ? 'обычное' : 'regular', 0] };
  let cart = [], log = [], no = 100 + Math.floor(Math.random() * 800);
  const $ = s => el.querySelector(s);
  const name = it => (ru ? it.m.ru : it.m.en);
  const price = it => (it.m.p + (it.m.food ? 0 : SZP[it.size]) + (it.milk ? MILK[it.milk][1] : 0)) * it.q;
  const desc = it => [it.m.food ? '' : SZ[it.size] + (ru ? ' мл' : ' ml'), it.milk ? MILK[it.milk][0] + (ru ? ' молоко' : ' milk') : '', it.noSugar ? (ru ? 'без сахара' : 'no sugar') : ''].filter(Boolean).join(' · ');
  const findItem = t => M.find(m => m.k.some(k => t.includes(k)));
  const sizeOf = t => /\b450\b|больш|large|big/.test(t) ? 'L' : /\b250\b|маленьк|small/.test(t) ? 'S' : /\b350\b|средн|medium/.test(t) ? 'M' : null;
  const milkOf = t => /овсян|\boat/.test(t) ? 'oat' : /миндал|almond/.test(t) ? 'alm' : /кокос|coconut/.test(t) ? 'coc' : /обычн|regular|коровь/.test(t) ? 'reg' : null;
  const qtyOf = t => /\bдва\b|\bдве\b|\btwo\b|\b2\b(?!\d)/.test(t) ? 2 : /\bтри\b|\bthree\b|\b3\b(?!\d)/.test(t) ? 3 : 1;
  const apply = raw => {
    const t = ' ' + raw.toLowerCase().replace(/ё/g, 'е') + ' ';
    const last = cart.at(-1), sz = sizeOf(t), mk = milkOf(t), ns = /без сахара|no sugar/.test(t);
    let msg;
    if (/убер|удали|не надо|remove|without the|cancel/.test(t)) {
      const m = findItem(t); const k = m ? cart.map(x => x.m.id).lastIndexOf(m.id) : cart.length - 1;
      if (k >= 0) { const it = cart.splice(k, 1)[0]; msg = (ru ? 'Убрано: ' : 'Removed: ') + name(it); } else msg = ru ? 'Нечего убирать' : 'Nothing to remove';
    } else if (/вместо|instead of/.test(t)) {
      const [a, b] = t.split(/вместо|instead of/); const ma = findItem(a), mb = findItem(b);
      const k = mb ? cart.map(x => x.m.id).lastIndexOf(mb.id) : -1;
      if (ma && k >= 0) { const old = name(cart[k]); cart[k] = { ...cart[k], m: ma, milk: ma.milk ? cart[k].milk : null, size: ma.food ? null : cart[k].size }; msg = old + ' → ' + name(cart[k]); } else msg = ru ? 'Не нашёл, что заменить' : 'Couldn’t find what to replace';
    } else if (findItem(t)) {
      const m = findItem(t); const it = { m, q: qtyOf(t), size: m.food ? null : (sz || 'M'), milk: m.milk ? mk : null, noSugar: ns };
      cart.push(it); msg = (ru ? 'Добавлено: ' : 'Added: ') + it.q + '× ' + name(it) + (desc(it) ? ' · ' + desc(it) : '');
    } else if (last && (sz || mk || ns)) {
      const ch = [];
      if (sz && !last.m.food) { last.size = sz; ch.push((ru ? 'размер ' : 'size ') + SZ[sz]); }
      if (mk && last.m.milk) { last.milk = mk; ch.push(MILK[mk][0] + (ru ? ' молоко' : ' milk')); }
      if (ns) { last.noSugar = true; ch.push(ru ? 'без сахара' : 'no sugar'); }
      msg = ch.length ? name(last) + ': ' + ch.join(', ') : (ru ? 'Это нельзя изменить у последней позиции' : 'That can’t be changed on the last item');
    } else msg = ru ? 'Не понял. Попробуйте одну из готовых фраз.' : 'I didn’t get that. Try one of the ready phrases.';
    log.unshift(msg); log = log.slice(0, 4); draw(raw);
  };
  const draw = said => {
    $('.vkn-said').textContent = said ? '«' + said + '»' : (ru ? 'Скажите или напишите заказ — или нажмите готовую фразу.' : 'Say or type an order — or press a ready phrase.');
    $('.vkn-cart').innerHTML = cart.length ? cart.map(it => `<li><span><b>${it.q}× ${name(it)}</b><small>${desc(it)}</small></span><span>${price(it).toLocaleString('ru-RU')} ₸</span></li>`).join('') : `<li class="empty">${ru ? 'Корзина пуста' : 'The cart is empty'}</li>`;
    $('.vkn-total').textContent = cart.length ? (ru ? 'Итого: ' : 'Total: ') + cart.reduce((s, it) => s + price(it), 0).toLocaleString('ru-RU') + ' ₸' : '';
    $('.vkn-no').textContent = (ru ? 'Заказ №' : 'Order #') + no;
    $('.vkn-ticket').innerHTML = cart.length ? cart.map(it => `<li><b>${it.q}× ${name(it)}</b>${desc(it) ? `<span>${desc(it)}</span>` : ''}</li>`).join('') : `<li class="empty">${ru ? 'Ждём заказ' : 'Waiting for an order'}</li>`;
    $('.vkn-log').innerHTML = log.map(l => `<li>${l}</li>`).join('');
  };
  const inp = $('.vkn-in');
  $('.vkn-form').addEventListener('submit', e => { e.preventDefault(); if (inp.value.trim()) { apply(inp.value.trim()); inp.value = ''; } });
  el.querySelector('.vkn-chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) apply(b.textContent); });
  $('.vkn-reset').addEventListener('click', () => { cart = []; log = []; no++; draw(); });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('.vkn-mic');
  if (SR) {
    mic.hidden = false;
    mic.addEventListener('click', () => {
      const r = new SR(); r.lang = ru ? 'ru-RU' : 'en-US'; r.interimResults = false; mic.classList.add('on');
      r.onresult = ev => { const t = ev.results[0][0].transcript; apply(t); };
      r.onend = () => mic.classList.remove('on'); r.onerror = () => mic.classList.remove('on');
      try { r.start(); } catch (_) { mic.classList.remove('on'); }
    });
  }
  draw();
}

// v14: отрасли первого экрана — знак компании над словом (наведение, фокус, касание, Escape)
(() => {
  const data = document.getElementById('ind-data'), pop = document.querySelector('.ind-pop'); if (!data || !pop) return;
  const items = Object.fromEntries(JSON.parse(data.textContent).map(i => [i.slug, i]));
  Object.values(items).forEach(i => { const im = new Image(); im.src = i.src; });
  document.body.appendChild(pop);
  const img = pop.querySelector('img'), cap = pop.querySelector('.ind-cap');
  let cur = null, lastX = null, t, openedAt = 0;
  const place = (b, x) => {
    const rs = [...b.getClientRects()]; const r = (x != null && rs.find(q => x >= q.left - 2 && x <= q.right + 2)) || rs[0];
    pop.hidden = false; const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let left = r.left + r.width / 2 - pw / 2; left = Math.max(8, Math.min(left, innerWidth - pw - 8));
    let top = r.top - ph - 8; if (top < 8) top = r.bottom + 8;
    pop.style.left = left + scrollX + 'px'; pop.style.top = top + scrollY + 'px';
  };
  const close = now => { clearTimeout(t); if (cur) { cur.classList.remove('on'); cur.setAttribute('aria-expanded', 'false'); } cur = null; pop.classList.remove('show'); if (now) pop.hidden = true; else t = setTimeout(() => { if (!cur) pop.hidden = true; }, 200); };
  const open = (b, x) => {
    clearTimeout(t); if (cur && cur !== b) { cur.classList.remove('on'); cur.setAttribute('aria-expanded', 'false'); }
    const it = items[b.dataset.co]; if (!it) return;
    img.src = it.src; cap.textContent = it.note ? it.name + ' · ' + it.note : it.name;
    cur = b; lastX = x; openedAt = performance.now(); b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); place(b, x);
    requestAnimationFrame(() => pop.classList.add('show'));
  };
  for (const b of document.querySelectorAll('.ind')) {
    b.addEventListener('mouseenter', e => open(b, e.clientX));
    b.addEventListener('mouseleave', () => { t = setTimeout(() => { if (!pop.matches(':hover')) close(); }, 140); });
    b.addEventListener('focus', () => open(b));
    b.addEventListener('blur', () => close());
    b.addEventListener('click', e => { if (cur === b && performance.now() - openedAt > 350 && e.pointerType !== 'mouse') close(); else if (cur !== b) open(b, e.clientX || null); });
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cur === b ? close() : open(b); } });
  }
  pop.addEventListener('mouseleave', () => close());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close(true); });
  document.addEventListener('pointerdown', e => { if (cur && !e.target.closest('.ind,.ind-pop')) close(); });
  addEventListener('scroll', () => { if (cur) place(cur, lastX); }, { passive: true });
  addEventListener('resize', () => { if (cur) place(cur, lastX); });
})();

// Lab demo: Danamic — captions keep their distance from the face
for (const el of document.querySelectorAll('[data-viz=dnm]')) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = el.querySelector('.dnm-stage'), scene = el.querySelector('.dnm-scene'), face = el.querySelector('.dnm-face'), cap = el.querySelector('.dnm-cap'), warn = el.querySelector('.dnm-warn');
  const words = [...cap.querySelectorAll('span')];
  let y = 0.40, mode = 'dnm', timer = 0;
  const clamp = v => Math.max(0.14, Math.min(0.78, v));
  // Person is drawn with the head at 31% of the svg height; scene height = 62% of stage.
  const render = () => {
    const H = stage.clientHeight, W = stage.clientWidth;
    const zoom = mode === 'dnm' ? 1.14 : 1;
    // In Danamic mode the camera eases the face toward the upper third.
    const target = mode === 'dnm' ? (y * 0.45 + 0.36 * 0.55) : y;
    const headY = target * H, headR = W * 0.2 * zoom;
    scene.style.transform = `translate(-50%, ${headY - 0.154 * scene.offsetHeight}px) scale(${zoom})`;
    face.style.top = (headY - headR * 1.2) + 'px'; face.style.height = (headR * 2.4) + 'px'; face.style.width = (headR * 2) + 'px';
    face.setAttribute('aria-valuenow', Math.round(y * 100));
    let top;
    if (mode === 'plain') top = H * 0.62;
    else { const below = headY + headR * 1.25 + 16; top = below + cap.offsetHeight < H - 12 ? below : headY - headR * 1.25 - 16 - cap.offsetHeight; }
    cap.style.top = Math.max(10, top) + 'px';
    const fTop = headY - headR * 1.2, fBot = headY + headR * 1.2, cTop = Math.max(10, top), cBot = cTop + cap.offsetHeight;
    const hit = cBot > fTop && cTop < fBot;
    warn.classList.toggle('on', hit); cap.classList.toggle('hit', hit);
  };
  const setMode = m => { mode = m; el.querySelectorAll('.dnm-mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); el.classList.toggle('plain', m === 'plain'); render(); };
  el.querySelectorAll('.dnm-mode button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
  el.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () => { y = clamp(y + 0.12 * +b.dataset.move); render(); }));
  face.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); y = clamp(y + (e.key === 'ArrowUp' ? -0.04 : 0.04)); render(); } });
  let drag = false;
  const move = e => { if (!drag) return; const r = stage.getBoundingClientRect(); y = clamp((e.clientY - r.top) / r.height); render(); };
  face.addEventListener('pointerdown', e => { drag = true; face.setPointerCapture(e.pointerId); move(e); });
  face.addEventListener('pointermove', move);
  face.addEventListener('pointerup', () => { drag = false; });
  const play = () => {
    clearInterval(timer); let i = 0;
    words.forEach(w => w.classList.remove('on', 'said'));
    if (reduce) { words.forEach(w => w.classList.add('said')); return; }
    timer = setInterval(() => { words.forEach((w, k) => { w.classList.toggle('on', k === i); w.classList.toggle('said', k < i); }); if (++i > words.length) { clearInterval(timer); words.forEach(w => w.classList.add('said')); } }, 380);
  };
  el.querySelector('.dnm-play').addEventListener('click', play);
  addEventListener('resize', render);
  words.forEach(w => w.classList.add('said'));
  requestAnimationFrame(render);
  if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { play(); o.disconnect(); } }, { threshold: 0.5 }).observe(el);
}

// Lab demo: bilmo — how the prototype parsed a model, a link or a seller's text
for (const el of document.querySelectorAll('[data-viz=blm]')) {
  const ru = el.dataset.lang === 'ru';
  const inp = el.querySelector('.blm-in'), out = el.querySelector('.blm-out');
  const MODELS = [['toyota', 'camry', 'Toyota Camry'], ['bmw', '5', 'BMW 5'], ['zeekr', '7x', 'Zeekr 7X'], ['changan', 'uni-v', 'Changan UNI-V'], ['byd', 'song', 'BYD Song'], ['hyundai', 'tucson', 'Hyundai Tucson'], ['kia', 'sportage', 'Kia Sportage'], ['lixiang', 'l7', 'Li Auto L7']];
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = (r, e) => ru ? r : e;
  const parse = raw => {
    const t = raw.trim(); if (!t) return;
    const low = t.toLowerCase().replace(/[-_/]+/g, ' ');
    let kind, src;
    if (/^https?:\/\//i.test(t)) { kind = T('Ссылка на объявление', 'A listing link'); try { src = new URL(t).hostname; } catch { src = t; } }
    else if (t.split(/\s+/).length > 4) { kind = T('Текст продавца', 'A seller’s text'); }
    else kind = T('Название модели', 'A model name');
    const m = MODELS.find(([b, mo]) => low.includes(b) && (` ${low} `).includes(` ${mo.replace('-', ' ')}`)) || MODELS.find(([b]) => low.includes(b));
    const car = m ? m[2] : null;
    const year = (t.match(/\b(20[12]\d)\b/) || [])[1];
    const km = /\b0\s?(км|km)\b|нов(ый|ая)|\bnew\b/i.test(t);
    const steps = [
      [T('Что прислали', 'What came in'), kind + (src ? ` · ${src}` : '')],
      [T('Какая машина', 'Which car'), car ? car + (year ? ` · ${year}` : '') + (km ? T(' · новая', ' · new') : '') : T('Не узнал модель — прототип попросил бы уточнить', 'Model not recognised — the prototype would ask to clarify')],
    ];
    if (car) steps.push(
      [T('Где искать цены', 'Where to look for prices'), T('официальный дилер, серые дилеры в Казахстане, Китай, Корея, США', 'official dealer, grey dealers in Kazakhstan, China, Korea, the US')],
      [T('Что сравнивать', 'What to compare'), T('только ту же комплектацию, один в один. Другая комплектация — не сравниваем', 'only the exact same trim. A different trim is not compared')],
      [T('Итог в карточке', 'The total on the card'), T('авто + ОГПО + постановка на учёт, а для ввоза ещё доставка и растаможка', 'car + insurance + registration, plus shipping and customs for an import')]);
    out.innerHTML = steps.map(([h, v], i) => `<li style="--i:${i}"><span>${esc(h)}</span><b>${esc(v)}</b></li>`).join('');
  };
  el.querySelector('.blm-form').addEventListener('submit', e => { e.preventDefault(); parse(inp.value); });
  el.querySelectorAll('.blm-chips button').forEach(b => b.addEventListener('click', () => { inp.value = b.dataset.v; parse(b.dataset.v); }));
  inp.value = 'Toyota Camry'; parse(inp.value);
}
