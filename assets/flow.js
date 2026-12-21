// Hero: путь продукта за ~15 секунд — исследование → роадмап → задачи → релиз и A/B → метрики → отзывы и поддержка → снова исследование.
// Чёрное на белом, SVG. Пауза вне экрана, статичный кадр при prefers-reduced-motion. Старая анимация из нулей и единиц — по ?viz=bits.
(() => {
  const host = document.querySelector('.pflow');
  if (!host || new URLSearchParams(location.search).get('viz') === 'bits') { if (host) host.remove(); return; }
  const ru = (document.documentElement.lang || 'ru') === 'ru';
  const S = (r, e) => ru ? r : e;
  const cap = document.getElementById('bits-cap');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const t = (x, y, s, cls = '', a = '') => `<text x="${x}" y="${y}" class="${cls}" ${a}>${esc(s)}</text>`;
  const lines = (x, y, w, n, gap = 12) => Array.from({ length: n }, (_, i) => `<line x1="${x}" y1="${y + i * gap}" x2="${x + (i === n - 1 ? w * .6 : w)}" y2="${y + i * gap}" class="ln"/>`).join('');
  const d = v => `style="--d:${v}s"`;

  const scenes = [
    { k: S('Исследование', 'Research'), svg: `
      <g class="pop" ${d(0)}><rect x="20" y="70" width="128" height="84" rx="6" class="card"/>${t(32, 92, S('Интервью 1', 'Interview 1'), 'sm')}${lines(32, 108, 100, 3)}</g>
      <g class="pop" ${d(.15)}><rect x="162" y="96" width="128" height="84" rx="6" class="card hl"/>${t(174, 118, S('Интервью 2', 'Interview 2'), 'sm')}${lines(174, 134, 100, 3)}</g>
      <g class="pop" ${d(.3)}><rect x="304" y="70" width="128" height="84" rx="6" class="card"/>${t(316, 92, S('Интервью 3', 'Interview 3'), 'sm')}${lines(316, 108, 100, 3)}</g>
      <g class="pop" ${d(.75)}><rect x="20" y="214" width="300" height="46" rx="23" class="bubble"/>${t(40, 243, S('«Сколько я в итоге переплачу?»', '“How much will I overpay in the end?”'), 'md')}</g>
      <g class="pop" ${d(1.25)}><rect x="186" y="72" width="80" height="22" rx="11" class="pill"/>${t(226, 87, S('инсайт', 'insight'), 'xs inv', 'text-anchor="middle"')}</g>
      <g transform="translate(500 205)"><circle r="78" class="draw ring" ${d(.5)}/><circle r="50" class="draw ring" ${d(.8)}/><circle r="22" class="pop solid" ${d(1.1)}/>
      ${t(0, -56, 'TAM', 'xs mute', 'text-anchor="middle"')}${t(0, -28, 'SAM', 'xs mute', 'text-anchor="middle"')}${t(0, 4, 'SOM', 'xs inv', 'text-anchor="middle"')}</g>
      ${t(440, 316, S('Размер рынка', 'Market size'), 'sm mute')}` },
    { k: S('Роадмап', 'Roadmap'), svg: `
      ${[[S('Сейчас', 'Now'), 20], [S('Дальше', 'Next'), 216], [S('Потом', 'Later'), 412]].map(([h, x], i) => `<g class="pop" ${d(i * .12)}>${t(x, 84, h, 'md b')}<line x1="${x}" y1="96" x2="${x + 176}" y2="96" class="ln dk"/></g>`).join('')}
      <g class="pop" ${d(.35)}><rect x="20" y="168" width="176" height="34" rx="6" class="card"/>${t(32, 190, S('Скоринг', 'Scoring'), 'sm')}</g>
      <g class="pop" ${d(.45)}><rect x="216" y="168" width="176" height="34" rx="6" class="card"/>${t(228, 190, S('Кабинет дилера', 'Dealer portal'), 'sm')}</g>
      <g class="pop" ${d(.55)}><rect x="412" y="116" width="176" height="34" rx="6" class="card"/>${t(424, 138, S('Подписка', 'Subscription'), 'sm')}</g>
      <g class="pop" ${d(.65)}><rect x="412" y="168" width="176" height="34" rx="6" class="card"/>${t(424, 190, S('API партнёров', 'Partner API'), 'sm')}</g>
      <g class="mv-left"><g class="pop" ${d(.4)}><rect x="216" y="116" width="176" height="34" rx="6" class="card solid"/>${t(228, 138, S('Онлайн-заявка', 'Online application'), 'sm inv')}</g></g>
      <g class="pop" ${d(1.7)}>${t(20, 250, S('Приоритет пересмотрен: заявка онлайн — в этом квартале', 'Priority changed: online application moves to this quarter'), 'sm mute')}</g>` },
    { k: S('Задачи в спринте', 'Sprint tasks'), svg: `
      ${t(20, 62, S('Спринт 14', 'Sprint 14'), 'sm mute')}
      ${['To Do', 'In progress', 'Review', 'Done'].map((h, i) => `<g class="pop" ${d(i * .08)}><rect x="${20 + i * 146}" y="76" width="136" height="232" rx="8" class="col"/>${t(32 + i * 146, 98, h, 'sm b')}</g>`).join('')}
      <g class="pop" ${d(.3)}><rect x="28" y="150" width="120" height="44" rx="6" class="card"/>${t(38, 168, 'PRD-147', 'xs mute')}${lines(38, 182, 96, 1)}</g>
      <g class="pop" ${d(.35)}><rect x="174" y="112" width="120" height="44" rx="6" class="card"/>${t(184, 130, 'PRD-139', 'xs mute')}${lines(184, 144, 96, 1)}</g>
      <g class="pop" ${d(.4)}><rect x="466" y="112" width="120" height="44" rx="6" class="card"/>${t(476, 130, 'PRD-131', 'xs mute')}${lines(476, 144, 96, 1)}</g>
      <g class="pop" ${d(.45)}><rect x="466" y="162" width="120" height="44" rx="6" class="card"/>${t(476, 180, 'PRD-128', 'xs mute')}${lines(476, 194, 96, 1)}</g>
      <g class="jira"><g class="pop" ${d(.2)}><rect x="28" y="104" width="120" height="44" rx="6" class="card solid"/>${t(38, 122, 'PRD-142 · 5 sp', 'xs inv')}${t(38, 139, S('Онлайн-заявка', 'Online application'), 'xs inv')}</g></g>
      <g class="pop" ${d(2.3)}><circle cx="572" cy="64" r="10" class="solid"/><path d="M567 64l3.5 3.5 6-7" class="tick"/></g>` },
    { k: S('Релиз и A/B-тест', 'Release and A/B test'), svg: `
      <g class="pop" ${d(0)}>${t(20, 84, 'feature flag', 'sm mute')}<rect x="20" y="96" width="64" height="32" rx="16" class="col"/><circle cx="36" cy="112" r="11" class="solid knob"/></g>
      <g class="pop" ${d(.3)}>${t(20, 178, S('Выкатка на прод', 'Production rollout'), 'sm mute')}<rect x="20" y="190" width="300" height="20" rx="10" class="col"/><rect x="20" y="190" width="300" height="20" rx="10" class="solid roll"/>
        <g class="pct">${t(330, 205, '10%', 'sm b p1')}${t(330, 205, '50%', 'sm b p2')}${t(330, 205, '100%', 'sm b p3')}</g></g>
      ${t(420, 84, S('A/B-тест · конверсия', 'A/B test · conversion'), 'sm mute')}
      <line x1="420" y1="300" x2="588" y2="300" class="ln dk"/>
      <rect x="440" y="180" width="48" height="120" class="grow col-f" ${d(.5)}/>${t(464, 322, 'A', 'sm b', 'text-anchor="middle"')}
      <rect x="520" y="130" width="48" height="170" class="grow solid" ${d(.7)}/>${t(544, 322, 'B', 'sm b', 'text-anchor="middle"')}
      <g class="pop" ${d(1.6)}><circle cx="544" cy="110" r="12" class="solid"/><path d="M538 110l4 4 7-8" class="tick"/></g>` },
    { k: S('Метрики', 'Metrics'), svg: `
      ${t(20, 66, S('Конверсия в заявку, по неделям', 'Application conversion, weekly'), 'sm mute')}
      <line x1="20" y1="300" x2="320" y2="300" class="ln dk"/><line x1="20" y1="90" x2="20" y2="300" class="ln dk"/>
      ${[0, 1, 2, 3].map(i => `<line x1="20" y1="${130 + i * 42}" x2="320" y2="${130 + i * 42}" class="ln grid"/>`).join('')}
      <path d="M20 270 L62 262 L104 266 L146 240 L188 236 L230 200 L272 182 L314 150" class="draw line" ${d(.2)}/>
      <circle cx="314" cy="150" r="6" class="pop solid" ${d(1.3)}/>
      ${t(360, 66, S('Воронка', 'Funnel'), 'sm mute')}
      ${[[S('Визит', 'Visit'), 220], [S('Заявка', 'Application'), 150], [S('Одобрение', 'Approval'), 96], [S('Сделка', 'Deal'), 60]].map(([l, w], i) => `<rect x="360" y="${86 + i * 52}" width="${w}" height="30" rx="4" class="growx ${i === 3 ? 'solid' : 'col-f'}" ${d(.3 + i * .18)}/>${t(360, 132 + i * 52, l, 'xs mute')}`).join('')}` },
    { k: S('Отзывы и поддержка', 'Reviews and support'), svg: `
      ${t(20, 72, S('Оценки в сторе', 'App store reviews'), 'sm mute')}
      ${[0, 1, 2, 3, 4].map(i => `<path d="${star(44 + i * 46, 116, 17)}" class="star" ${d(.15 + i * .14)}/>`).join('')}
      <g class="pop" ${d(.7)}><rect x="20" y="170" width="250" height="42" rx="21" class="bubble"/>${t(40, 196, S('Не проходит оплата картой', 'Card payment fails'), 'sm')}</g>
      <g class="pop" ${d(1.3)}><rect x="160" y="226" width="250" height="42" rx="21" class="solid"/>${t(180, 252, S('Исправили, попробуйте ещё раз', 'Fixed — please try again'), 'sm inv')}</g>
      <g class="pop" ${d(1.8)}><rect x="430" y="232" width="110" height="30" rx="15" class="pill"/>${t(485, 252, S('решено', 'resolved'), 'xs inv', 'text-anchor="middle"')}</g>
      <path d="M560 290 C 590 200, 590 110, 520 90" class="draw arrow" ${d(1.5)}/>
      <g class="pop" ${d(1.8)}>${t(420, 78, S('→ в исследование', '→ back to research'), 'sm b')}</g>` },
  ];
  function star(cx, cy, r) { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + (cx + R * Math.cos(a)).toFixed(1) + ' ' + (cy + R * Math.sin(a)).toFixed(1); } return p + 'Z'; }

  const SHORT = ru ? ['Исследование', 'Роадмап', 'Задачи', 'Релиз', 'Метрики', 'Поддержка'] : ['Research', 'Roadmap', 'Tasks', 'Release', 'Metrics', 'Support'];
  const steps = scenes.map((s, i) => `<g class="step" data-i="${i}"><circle cx="${20 + i * 113}" cy="384" r="5"/>${t(20 + i * 113, 408, SHORT[i], 'xs', `text-anchor="${i === 0 ? 'start' : i === 5 ? 'end' : 'middle'}"`)}</g>`).join('');
  host.innerHTML = `<svg viewBox="0 0 600 420" role="img" aria-label="${S('Путь продукта: исследование, роадмап, задачи, релиз и A/B-тест, метрики, отзывы и поддержка', 'A product’s path: research, roadmap, tasks, release and A/B test, metrics, reviews and support')}">
<line x1="20" y1="384" x2="585" y2="384" class="ln grid"/>${steps}
${scenes.map((s, i) => `<g class="sc" data-i="${i}">${t(20, 30, String(i + 1).padStart(2, '0') + ' · ' + s.k, 'hd')}${s.svg}</g>`).join('')}
</svg>`;
  const sc = [...host.querySelectorAll('.sc')], st = [...host.querySelectorAll('.step')];
  for (const el of host.querySelectorAll('.draw')) { const L = Math.ceil(el.getTotalLength()) + 2; el.style.setProperty('--len', L); }
  const DUR = 2500;
  let i = -1, timer = 0, visible = true;
  const show = n => {
    i = n; sc.forEach((g, k) => g.classList.toggle('on', k === n)); st.forEach((g, k) => { g.classList.toggle('on', k === n); g.classList.toggle('done', k < n); });
    if (cap) { cap.textContent = S('Как работает продуктовая команда: ', 'How a product team works: ') + scenes[n].k.toLowerCase(); cap.classList.add('on'); }
  };
  const tick = () => { show((i + 1) % scenes.length); timer = setTimeout(loop, DUR); };
  const loop = () => { if (visible && !document.hidden) tick(); else timer = setTimeout(loop, 400); };
  if (reduce) { show(2); return; }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);
  tick();
  host.addEventListener('click', e => { const s = e.target.closest('.step'); if (!s) return; clearTimeout(timer); show(+s.dataset.i); timer = setTimeout(loop, DUR * 1.6); });
})();
