// Hero animation: six scenes of how the work actually happens, drawn in SVG from a few primitives.
// Pick a role in profile.json → site.animation: product | engineering | design | data | investment.
// Scenes loop every ~2.6 s, pause off-screen, honour reduced motion, and the step bar lets people jump.
(() => {
  const host = document.querySelector('.pflow');
  if (!host) return;
  const lang = document.documentElement.lang;
  const T = v => (v && typeof v === 'object' ? v[lang] || v.en : v);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, a = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); parent && parent.append(e); return e; };
  const txt = (p, x, y, s, cls = 't-sm', anchor = 'start') => { const t = el('text', { x, y, class: cls, 'text-anchor': anchor }, p); t.textContent = T(s); return t; };
  const W = 600, H = 440;

  // ---- animation registry: each scene collects its animations and replays them when shown ----
  let reg = null;
  const A = (node, kf, delay = 0, dur = 450, easing = 'cubic-bezier(.2,.7,.2,1)') => { reg.push({ node, kf, opt: { delay, duration: dur, easing, fill: 'both' } }); return node; };
  const pop = (n, d) => A(n, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], d);
  const fade = (n, d, dur = 400) => A(n, [{ opacity: 0 }, { opacity: 1 }], d, dur);
  const draw = (n, d, dur = 900) => { const len = Math.ceil(n.getTotalLength ? n.getTotalLength() : 600) + 2; n.style.strokeDasharray = len; return A(n, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], d, dur, 'ease-in-out'); };
  const grow = (n, d, w, dur = 700) => A(n, [{ width: 0 }, { width: w }], d, dur);
  const growY = (n, d, dur = 700) => A(n, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], d, dur);
  const lines = (p, x, y, ws, gap = 12) => ws.map((w, i) => el('rect', { x, y: y + i * gap, width: w, height: 5, rx: 2.5, class: 'soft' }, p));
  const pill = (p, x, y, s, cls = 'ink') => { const g = el('g', {}, p); const w = Math.max(54, T(s).length * 7.4 + 22); el('rect', { x, y, width: w, height: 26, rx: 13, class: cls }, g); txt(g, x + w / 2, y + 17.5, s, 't-sm ink-t', 'middle'); return g; };
  const check = (p, x, y) => el('path', { d: `M${x} ${y + 5} l4 4 l8 -9`, fill: 'none', style: 'stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round' }, p);

  // ---- primitives ----
  const P = {
    research(g, d) {
      d.cards.forEach((c, i) => {
        const x = 20 + i * 128, cg = el('g', {}, g);
        el('rect', { x, y: 40, width: 116, height: 132, rx: 12, class: 'box' }, cg);
        el('circle', { cx: x + 24, cy: 66, r: 12, class: 'soft' }, cg);
        txt(cg, x + 44, 70, c, 't-xs');
        lines(cg, x + 14, 92, [88, 72, 80, 54]);
        pop(cg, 150 + i * 180);
      });
      const q = el('g', {}, g);
      el('rect', { x: 20, y: 196, width: 372, height: 64, rx: 12, class: 'soft' }, q);
      txt(q, 38, 222, '“', 't-lg').setAttribute('fill', 'var(--acc)');
      txt(q, 56, 236, d.quote, 't-sm');
      pop(q, 800);
      pop(pill(g, 20, 284, d.pill, 'acc'), 1150);
      const cx = 492, cy = 150;
      [[86, 'faint'], [60, 'faint'], [34, 'line']].forEach(([r, c], i) => draw(el('circle', { cx, cy, r, class: c }, g), 400 + i * 250, 700));
      d.tam.forEach((s, i) => fade(txt(g, cx, cy - 70 + i * 26 + (i === 2 ? 34 : 0), s, i === 2 ? 't-md' : 't-xs', 'middle'), 900 + i * 200));
    },
    board(g, d) {
      const n = d.cols.length, cw = (560 - (n - 1) * 10) / n;
      d.cols.forEach((c, i) => {
        const x = 20 + i * (cw + 10);
        el('rect', { x, y: 30, width: cw, height: 300, rx: 12, class: 'soft' }, g);
        txt(g, x + 14, 54, c, 't-xs');
        for (let k = 0; k < (d.fill?.[i] ?? 2); k++) { const r = el('rect', { x: x + 10, y: 70 + k * 58 + (i === d.to ? 58 : 0), width: cw - 20, height: 48, rx: 8, class: 'box' }, g); lines(g, x + 22, 86 + k * 58 + (i === d.to ? 58 : 0), [cw - 64, cw - 90]); fade(r, 80 * k); }
      });
      const step = cw + 10, card = el('g', {}, g);
      el('rect', { x: 30 + d.from * step, y: 70, width: cw - 20, height: 48, rx: 8, class: 'ink' }, card);
      txt(card, 42 + d.from * step, 92, d.card, 't-sm ink-t');
      if (d.tag) txt(card, 42 + d.from * step, 108, d.tag, 't-xs ink-t').setAttribute('opacity', '.7');
      const kf = [{ transform: 'translate(0,0)' }], dir = Math.sign(d.to - d.from);
      for (let i = d.from + dir; dir && i !== d.to + dir; i += dir) kf.push({ transform: `translate(${(i - d.from) * step}px,0)` });
      A(card, kf.length > 1 ? kf : [{ opacity: 0 }, { opacity: 1 }], 500, 600 * Math.max(1, kf.length - 1), 'cubic-bezier(.6,0,.2,1)');
      if (d.note) fade(txt(g, 20, 360, d.note, 't-xs'), 1600);
    },
    release(g, d) {
      const tg = el('g', {}, g);
      txt(tg, 20, 46, d.flag, 't-xs');
      el('rect', { x: 20, y: 58, width: 64, height: 32, rx: 16, class: 'ink' }, tg);
      A(el('circle', { cx: 68, cy: 74, r: 11, fill: '#fff' }, tg), [{ transform: 'translateX(-32px)' }, { transform: 'none' }], 300, 350);
      txt(g, 20, 136, d.rollout, 't-xs');
      el('rect', { x: 20, y: 148, width: 300, height: 16, rx: 8, class: 'soft' }, g);
      const bar = el('rect', { x: 20, y: 148, width: 300, height: 16, rx: 8, class: 'ink' }, g);
      A(bar, [{ width: 0 }, { width: 30, offset: .25 }, { width: 30, offset: .4 }, { width: 150, offset: .65 }, { width: 150, offset: .78 }, { width: 300 }], 500, 1700, 'linear');
      const pc = txt(g, 334, 161, '100%', 't-sm');
      A(pc, [{ opacity: 0 }, { opacity: 1 }], 2000, 200);
      [10, 50].forEach((v, i) => { const t = txt(g, 334, 161, v + '%', 't-sm'); A(t, [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .9 }, { opacity: 0 }], 600 + i * 600, 600); });
      txt(g, 400, 46, d.ab, 't-xs');
      el('line', { x1: 400, y1: 300, x2: 580, y2: 300, class: 'grid' }, g);
      [['A', 120, 'soft'], ['B', 190, 'ink']].forEach(([l, h, c], i) => {
        const x = 420 + i * 86;
        const r = el('rect', { x, y: 300 - h, width: 58, height: h, rx: 4, class: c, style: `transform-origin:${x}px 300px` }, g);
        growY(r, 700 + i * 250, 900);
        txt(g, x + 29, 322, l, 't-sm', 'middle');
      });
      if (d.note) fade(txt(g, 20, 360, d.note, 't-xs'), 1700);
    },
    metrics(g, d) {
      txt(g, 20, 40, d.chart, 't-xs');
      for (let i = 0; i < 4; i++) el('line', { x1: 20, y1: 70 + i * 50, x2: 340, y2: 70 + i * 50, class: 'grid' }, g);
      const path = d.down ? 'M20 86 C 70 92, 90 110, 130 116 S 190 136, 220 156 S 280 196, 340 216' : 'M20 220 C 70 214, 90 196, 130 190 S 190 170, 220 150 S 280 110, 340 86';
      draw(el('path', { d: path, fill: 'none', style: 'stroke:var(--acc);stroke-width:2.4;stroke-linecap:round' }, g), 200, 1300);
      fade(el('circle', { cx: 340, cy: d.down ? 216 : 86, r: 5, class: 'acc' }, g), 1500);
      txt(g, 390, 40, d.funnelTitle, 't-xs');
      d.funnel.forEach((s, i) => {
        const w = 180 - i * 34, y = 58 + i * 50;
        const r = el('rect', { x: 390, y, width: w, height: 34, rx: 6, class: i === d.funnel.length - 1 ? 'ink' : 'soft' }, g);
        grow(r, 300 + i * 180, w, 600);
        fade(txt(g, 400, y + 22, s, i === d.funnel.length - 1 ? 't-sm ink-t' : 't-sm'), 600 + i * 180);
      });
      if (d.note) fade(txt(g, 20, 300, d.note, 't-xs'), 1600);
    },
    support(g, d) {
      txt(g, 20, 44, d.rating, 't-xs');
      if (d.alert) pop(pill(g, 20, 58, d.alert, 'ink'), 200);
      else for (let i = 0; i < 5; i++) {
        const x = 30 + i * 34, s = el('path', { d: `M${x} 58 l4.6 9.4 10.4 1.5 -7.5 7.3 1.8 10.3 -9.3 -4.9 -9.3 4.9 1.8 -10.3 -7.5 -7.3 10.4 -1.5z`, fill: 'var(--ink)', stroke: 'var(--ink)', 'stroke-width': 1 }, g);
        A(s, [{ fill: '#fff' }, { fill: 'var(--ink)' }], 200 + i * 140, 200);
      }
      const b1 = el('g', {}, g);
      el('rect', { x: 20, y: 128, width: 300, height: 46, rx: 14, class: 'soft' }, b1); txt(b1, 36, 156, d.q, 't-sm'); pop(b1, 700);
      const b2 = el('g', {}, g);
      el('rect', { x: 120, y: 188, width: 320, height: 46, rx: 14, class: 'ink' }, b2); txt(b2, 136, 216, d.a, 't-sm ink-t'); pop(b2, 1200);
      pop(pill(g, 20, 256, d.pill, 'acc'), 1600);
      draw(el('path', { d: 'M470 230 C 560 220, 570 90, 480 70', class: 'line', 'marker-end': 'url(#arr)' }, g), 1500, 600);
      fade(txt(g, 492, 62, d.loop, 't-xs'), 1900);
    },
    doc(g, d) {
      const dg = el('g', {}, g);
      el('rect', { x: 20, y: 26, width: 330, height: 320, rx: 12, class: 'box' }, dg);
      txt(dg, 40, 62, d.title, 't-md');
      lines(dg, 40, 80, [240, 270, 200]).forEach((r, i) => grow(r, 200 + i * 120, +r.getAttribute('width'), 500));
      d.items.forEach((s, i) => {
        const y = 140 + i * 40;
        el('rect', { x: 40, y, width: 20, height: 20, rx: 5, class: 'box' }, dg);
        const c = el('rect', { x: 40, y, width: 20, height: 20, rx: 5, class: 'ink' }, dg); fade(c, 600 + i * 300, 150);
        const k = check(dg, 44, y + 5); draw(k, 650 + i * 300, 200);
        txt(dg, 72, y + 15, s, 't-sm');
      });
      if (d.stamp) {
        const st = el('g', { transform: 'rotate(-8 470 200)' }, g);
        el('rect', { x: 395, y: 170, width: 160, height: 56, rx: 10, fill: 'none', stroke: 'var(--acc)', 'stroke-width': 2.5 }, st);
        txt(st, 475, 205, d.stamp, 't-md', 'middle').setAttribute('fill', 'var(--acc)');
        A(st, [{ opacity: 0, transform: 'rotate(-8deg) scale(1.4)', transformOrigin: '475px 198px' }, { opacity: 1, transform: 'rotate(-8deg) scale(1)', transformOrigin: '475px 198px' }], 1700, 300);
      }
    },
    diff(g, d) {
      el('rect', { x: 20, y: 26, width: 400, height: 250, rx: 12, class: 'box' }, g);
      el('rect', { x: 20, y: 26, width: 400, height: 34, rx: 12, class: 'soft' }, g);
      txt(g, 36, 48, d.file, 't-mono');
      d.lines.forEach(([type, s], i) => {
        const y = 78 + i * 26, row = el('g', {}, g);
        if (type !== ' ') el('rect', { x: 21, y: y - 4, width: 398, height: 24, fill: type === '+' ? 'color-mix(in srgb, var(--acc) 12%, #fff)' : 'var(--paper)' }, row);
        txt(row, 34, y + 13, type, 't-mono').setAttribute('fill', type === '+' ? 'var(--acc)' : 'var(--mute)');
        const t = txt(row, 52, y + 13, s, 't-mono'); if (type === '-') { t.setAttribute('fill', 'var(--mute)'); t.setAttribute('text-decoration', 'line-through'); }
        fade(row, 100 + i * 140, 250);
      });
      const c = el('g', {}, g);
      el('rect', { x: 300, y: 290, width: 280, height: 46, rx: 12, class: 'soft' }, c);
      el('circle', { cx: 322, cy: 313, r: 10, class: 'ink' }, c);
      txt(c, 340, 318, d.comment, 't-sm'); pop(c, 1200);
      pop(pill(g, 440, 60, d.pill, 'acc'), 1700);
    },
    pipeline(g, d) {
      const n = d.steps.length, gap = 560 / n;
      el('line', { x1: 20 + gap / 2, y1: 150, x2: 20 + gap * (n - .5), y2: 150, class: 'grid', 'stroke-width': 2 }, g);
      const prog = el('line', { x1: 20 + gap / 2, y1: 150, x2: 20 + gap * (n - .5), y2: 150, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
      draw(prog, 200, 300 * n);
      d.steps.forEach((s, i) => {
        const cx = 20 + gap * (i + .5);
        el('circle', { cx, cy: 150, r: 22, class: 'box' }, g);
        const f = el('circle', { cx, cy: 150, r: 22, class: i === n - 1 ? 'acc' : 'ink' }, g); fade(f, 250 + i * 300, 150);
        const k = check(g, cx - 6, 145); draw(k, 320 + i * 300, 160);
        txt(g, cx, 196, s, 't-sm', 'middle');
        if (d.times?.[i]) fade(txt(g, cx, 216, d.times[i], 't-xs', 'middle'), 300 + i * 300);
      });
      if (d.status) pop(pill(g, 20, 260, d.status, 'acc'), 300 * n + 300);
      if (d.note) fade(txt(g, 20, 320, d.note, 't-xs'), 300 * n + 500);
    },
    sql(g, d) {
      el('rect', { x: 20, y: 26, width: 560, height: 120, rx: 12, class: 'ink' }, g);
      d.query.forEach((s, i) => { const t = txt(g, 40, 58 + i * 22, s, 't-mono ink-t'); A(t, [{ opacity: 0, transform: 'translateX(-6px)' }, { opacity: 1, transform: 'none' }], 150 + i * 220, 250); });
      const cw = 540 / d.cols.length;
      el('rect', { x: 20, y: 168, width: 560, height: 32, rx: 8, class: 'soft' }, g);
      d.cols.forEach((c, i) => txt(g, 34 + i * cw, 189, c, 't-xs'));
      d.rows.forEach((r, j) => { const row = el('g', {}, g); r.forEach((c, i) => txt(row, 34 + i * cw, 226 + j * 30, c, i === r.length - 1 && j === d.hi ? 't-md' : 't-sm')); el('line', { x1: 20, y1: 236 + j * 30, x2: 580, y2: 236 + j * 30, class: 'grid' }, row); fade(row, 1000 + j * 150, 250); });
    },
    wire(g, d) {
      const hi = d.hifi;
      const frame = el('rect', { x: 150, y: 20, width: 300, height: 340, rx: 26, class: 'box', 'stroke-width': 2 }, g);
      draw(frame, 0, 600);
      const blocks = [[170, 56, 260, 120], [170, 190, 120, 70], [310, 190, 120, 70], [170, 276, 260, 22], [170, 310, 260, 34]];
      blocks.forEach(([x, y, w, h], i) => {
        const r = el('rect', { x, y, width: w, height: h, rx: 8, fill: hi ? (i === 4 ? 'var(--ink)' : i === 0 ? 'color-mix(in srgb, var(--acc) 18%, #fff)' : 'var(--paper)') : 'none', stroke: hi ? 'none' : 'var(--ink)', 'stroke-dasharray': hi ? '' : '5 4' }, g);
        pop(r, 300 + i * 150);
      });
      if (hi) { txt(g, 300, 332, d.button, 't-sm ink-t', 'middle'); el('circle', { cx: 300, cy: 116, r: 26, class: 'acc' }, g); }
      d.notes.forEach((s, i) => { const t = txt(g, i ? 470 : 130, 90 + i * 150, s, 't-xs', i ? 'start' : 'end'); fade(t, 1200 + i * 250); });
    },
    funnel(g, d) {
      const max = d.rows[0][1];
      d.rows.forEach(([s, v], i) => {
        const y = 40 + i * 62, w = Math.max(56, 400 * v / max), x = 20 + (400 - w) / 2;
        const r = el('rect', { x, y, width: w, height: 46, rx: 10, class: i === d.rows.length - 1 ? 'acc' : i ? 'ink' : 'soft' }, g);
        A(r, [{ opacity: 0, transform: 'scaleX(.6)', transformOrigin: `${x + w / 2}px ${y}px` }, { opacity: 1, transform: 'none', transformOrigin: `${x + w / 2}px ${y}px` }], 200 + i * 260, 450);
        fade(txt(g, 220, y + 29, String(v), i ? 't-md ink-t' : 't-md', 'middle'), 350 + i * 260);
        fade(txt(g, 440, y + 29, s, 't-sm'), 350 + i * 260);
      });
    }
  };

  // ---- roles: six scenes each ----
  const ru = (en, r) => ({ en, ru: r });
  const ROLES = {
    product: [
      [ru('Research', 'Исследование'), ru('interviews and market sizing', 'интервью и размер рынка'), 'research', { cards: [ru('User 1', 'Клиент 1'), ru('User 2', 'Клиент 2'), ru('User 3', 'Клиент 3')], quote: ru('How much will I actually pay?', 'Сколько я в итоге переплачу?'), pill: ru('insight', 'инсайт'), tam: ['TAM', 'SAM', 'SOM'] }],
      [ru('Roadmap', 'Роадмап'), ru('the insight moves up to “Now”', 'инсайт поднимается в «Сейчас»'), 'board', { cols: [ru('Now', 'Сейчас'), ru('Next', 'Дальше'), ru('Later', 'Потом')], card: ru('Online application', 'Онлайн-заявка'), from: 2, to: 0, fill: [1, 2, 2], tag: 'RICE 42' }],
      [ru('Sprint', 'Задачи'), ru('the task goes through the sprint', 'задача проходит спринт'), 'board', { cols: ['To do', 'In progress', 'Review', 'Done'], card: 'PRD-142', tag: ru('3 points', '3 пойнта'), from: 0, to: 3, fill: [2, 1, 1, 2] }],
      [ru('Release', 'Релиз'), ru('feature flag, gradual rollout, A/B test', 'feature flag, постепенная выкатка, A/B-тест'), 'release', { flag: 'feature flag', rollout: ru('Rollout to production', 'Выкатка на прод'), ab: ru('A/B test · conversion', 'A/B-тест · конверсия') }],
      [ru('Metrics', 'Метрики'), ru('conversion and funnel', 'конверсия и воронка'), 'metrics', { chart: ru('Conversion, weekly', 'Конверсия по неделям'), funnelTitle: ru('Funnel', 'Воронка'), funnel: [ru('Visit', 'Визит'), ru('Application', 'Заявка'), ru('Approval', 'Одобрение'), ru('Deal', 'Сделка')] }],
      [ru('Support', 'Поддержка'), ru('reviews go back into research', 'отзывы возвращаются в исследование'), 'support', { rating: ru('App rating', 'Оценка в сторе'), q: ru('Card payment is not going through', 'Не проходит оплата картой'), a: ru('Fixed. Please try again', 'Исправили, попробуйте ещё раз'), pill: ru('resolved', 'решено'), loop: ru('to research', 'в исследование') }]
    ],
    engineering: [
      [ru('Design doc', 'Дизайн-док'), ru('trade-offs agreed before code', 'компромиссы согласованы до кода'), 'doc', { title: 'RFC-27 · Payments queue', items: [ru('Failure modes', 'Сценарии отказа'), ru('Load estimate', 'Оценка нагрузки'), ru('Rollback plan', 'План отката')], stamp: ru('Approved', 'Согласовано') }],
      [ru('Sprint', 'Задачи'), ru('the task goes through the sprint', 'задача проходит спринт'), 'board', { cols: ['To do', 'In progress', 'Review', 'Done'], card: 'PAY-311', tag: ru('2 days', '2 дня'), from: 0, to: 2, fill: [2, 1, 1, 2] }],
      [ru('Code review', 'Код-ревью'), ru('small diff, clear comment', 'небольшой дифф, понятный комментарий'), 'diff', { file: 'queue/retry.ts', lines: [[' ', 'export async function retry(job) {'], ['-', '  await sleep(1000)'], ['+', '  await sleep(backoff(job.attempt))'], ['+', '  if (job.attempt > 5) return dlq(job)'], [' ', '  return run(job)'], [' ', '}']], comment: ru('Nice, add a metric for DLQ', 'Отлично, добавь метрику на DLQ'), pill: ru('Approved', 'Одобрено') }],
      [ru('CI/CD', 'CI/CD'), ru('tests, build, canary, production', 'тесты, сборка, канарейка, прод'), 'pipeline', { steps: ['lint', 'test', 'build', 'canary', 'prod'], times: ['12s', '1m 40s', '58s', '10 min', '✓'], status: ru('Deployed', 'Выкачено') }],
      [ru('Monitoring', 'Мониторинг'), ru('latency drops after release', 'задержка падает после релиза'), 'metrics', { chart: ru('Error rate, %', 'Доля ошибок, %'), funnelTitle: 'p95 latency', funnel: ['820 ms', '540 ms', '310 ms', '180 ms'], down: true }],
      [ru('Incident', 'Инцидент'), ru('postmortem feeds the next design doc', 'постмортем идёт в следующий дизайн-док'), 'support', { rating: ru('On-call', 'Дежурство'), alert: 'SEV-2 · checkout', q: ru('Checkout errors spiked at 14:02', 'Ошибки оплаты выросли в 14:02'), a: ru('Rolled back in 4 min, root cause found', 'Откатили за 4 мин, причину нашли'), pill: ru('postmortem', 'постмортем'), loop: ru('to design', 'в дизайн-док') }]
    ],
    design: [
      [ru('Research', 'Исследование'), ru('interviews and jobs to be done', 'интервью и задачи пользователя'), 'research', { cards: [ru('User 1', 'Клиент 1'), ru('User 2', 'Клиент 2'), ru('User 3', 'Клиент 3')], quote: ru('I just want to know when it arrives', 'Хочу просто знать, когда привезут'), pill: ru('insight', 'инсайт'), tam: ['JTBD', ru('pains', 'боли'), ru('job', 'задача')] }],
      [ru('Wireframe', 'Вайрфрейм'), ru('structure before style', 'сначала структура, потом стиль'), 'wire', { hifi: false, notes: [ru('status', 'статус'), ru('one action', 'одно действие')] }],
      [ru('Prototype', 'Прототип'), ru('clickable, close to real', 'кликабельный, близко к настоящему'), 'wire', { hifi: true, button: ru('Track order', 'Отследить заказ'), notes: [ru('map', 'карта'), ru('primary CTA', 'главная кнопка')] }],
      [ru('Usability test', 'Юзабилити-тест'), ru('version B wins on task success', 'вариант B лучше по успешности задачи'), 'release', { flag: ru('prototype v2', 'прототип v2'), rollout: ru('Sessions completed', 'Проведено сессий'), ab: ru('Task success', 'Успешность задачи') }],
      [ru('Handoff', 'Передача'), ru('specs and tokens go to engineering', 'спеки и токены уходят в разработку'), 'board', { cols: [ru('Design', 'Дизайн'), ru('Review', 'Ревью'), ru('Dev', 'Разработка'), 'Done'], card: ru('Order tracking', 'Трекинг заказа'), tag: 'Figma · tokens', from: 0, to: 2, fill: [1, 1, 2, 2] }],
      [ru('Impact', 'Эффект'), ru('fewer support tickets', 'меньше обращений в поддержку'), 'metrics', { chart: ru('Task success, weekly', 'Успешность задачи'), funnelTitle: ru('Support tickets', 'Обращения'), funnel: ['1 240', '930', '610', '380'] }]
    ],
    data: [
      [ru('Question', 'Вопрос'), ru('what decision will the data change?', 'какое решение изменят данные?'), 'research', { cards: ['CEO', 'Product', 'Ops'], quote: ru('Why did repeat orders drop?', 'Почему упали повторные заказы?'), pill: ru('hypothesis', 'гипотеза'), tam: [ru('all users', 'все'), ru('active', 'активные'), ru('churned', 'ушедшие')] }],
      ['SQL', ru('cohorts in one query', 'когорты одним запросом'), 'sql', { query: ['SELECT cohort, week, retained', 'FROM orders_by_user', "WHERE signup >= '2026-01-01'", 'GROUP BY 1, 2;'], cols: [ru('cohort', 'когорта'), ru('week', 'неделя'), 'users', 'retained'], rows: [['Jan', 'W4', '4 210', '31%'], ['Feb', 'W4', '3 980', '27%'], ['Mar', 'W4', '4 450', '19%']], hi: 2 }],
      [ru('Dashboard', 'Дашборд'), ru('the drop is in one cohort', 'падение в одной когорте'), 'metrics', { chart: ru('Retention, week 4', 'Удержание, неделя 4'), down: true, funnelTitle: ru('Repeat order', 'Повторный заказ'), funnel: [ru('Order 1', 'Заказ 1'), ru('Order 2', 'Заказ 2'), ru('Order 3', 'Заказ 3'), ru('Order 4', 'Заказ 4')] }],
      [ru('Experiment', 'Эксперимент'), ru('a controlled test, not a guess', 'контролируемый тест, а не догадка'), 'release', { flag: ru('free delivery', 'бесплатная доставка'), rollout: ru('Traffic in test', 'Трафик в тесте'), ab: ru('Repeat orders', 'Повторные заказы') }],
      [ru('Model', 'Модель'), ru('churn score in production', 'скоринг оттока на проде'), 'pipeline', { steps: [ru('features', 'признаки'), ru('train', 'обучение'), ru('validate', 'валидация'), ru('deploy', 'выкатка')], times: ['', 'AUC 0.81', '', '✓'], status: ru('Live', 'Работает') }],
      [ru('Decision', 'Решение'), ru('a one-page memo with the trade-off', 'записка на страницу с компромиссом'), 'doc', { title: ru('Memo · retention', 'Записка · удержание'), items: [ru('What we saw', 'Что увидели'), ru('What we tested', 'Что проверили'), ru('What we recommend', 'Что рекомендуем')], stamp: ru('Decided', 'Решено') }]
    ],
    investment: [
      [ru('Market', 'Рынок'), ru('thesis and market size', 'тезис и размер рынка'), 'research', { cards: [ru('Founder', 'Фаундер'), ru('Customer', 'Клиент'), ru('Expert', 'Эксперт')], quote: ru('Who pays, and why now?', 'Кто платит и почему сейчас?'), pill: ru('thesis', 'тезис'), tam: ['TAM', 'SAM', 'SOM'] }],
      [ru('Pipeline', 'Воронка'), ru('from inbound to investment committee', 'от входящих до инвесткомитета'), 'funnel', { rows: [[ru('companies screened', 'компаний просмотрено'), 120], [ru('first calls', 'первых встреч'), 34], [ru('due diligence', 'проверок'), 8], [ru('to committee', 'на комитет'), 2]] }],
      [ru('Due diligence', 'Проверка'), ru('product, team, numbers, legal', 'продукт, команда, цифры, юристы'), 'doc', { title: 'DD checklist', items: [ru('Product and tech', 'Продукт и технологии'), ru('Unit economics', 'Юнит-экономика'), ru('Team and references', 'Команда и рекомендации'), ru('Legal and cap table', 'Юристы и кэп-тейбл')] }],
      [ru('Committee', 'Комитет'), ru('memo with risks and terms', 'меморандум с рисками и условиями'), 'doc', { title: ru('Investment memo', 'Инвестмеморандум'), items: [ru('Why this team', 'Почему эта команда'), ru('Key risks', 'Ключевые риски'), ru('Terms', 'Условия')], stamp: ru('Approved', 'Одобрено') }],
      [ru('Deal', 'Сделка'), ru('term sheet to closing', 'от term sheet до закрытия'), 'pipeline', { steps: ['Term sheet', ru('Signing', 'Подписание'), ru('Closing', 'Закрытие'), ru('Funds', 'Деньги')], status: ru('Closed', 'Закрыта') }],
      [ru('Portfolio', 'Портфель'), ru('board work and follow-on', 'работа в совете и следующие раунды'), 'metrics', { chart: ru('Portfolio revenue', 'Выручка портфеля'), funnelTitle: ru('Rounds', 'Раунды'), funnel: ['Pre-seed', 'Seed', 'Series A', 'Series B'] }]
    ]
  };
  const role = ROLES[host.dataset.role] || ROLES.product;
  const CAP = { product: ru('How a product team works', 'Как работает продуктовая команда'), engineering: ru('How an engineering team ships', 'Как инженерная команда выпускает'), design: ru('How a design team works', 'Как работает команда дизайна'), data: ru('How a data team turns questions into decisions', 'Как команда данных превращает вопросы в решения'), investment: ru('How an investment deal happens', 'Как проходит инвестиционная сделка') };

  // ---- build ----
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' });
  const defs = el('defs', {}, svg);
  const mk = el('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M0 0 L10 5 L0 10 z', fill: 'var(--ink)' }, mk);
  host.append(svg);
  const scenes = role.map(([label, caption, kind, data], i) => {
    const g = el('g', { class: 'sc' }, svg);
    const head = el('g', {}, g);
    txt(head, 20, 14, `${String(i + 1).padStart(2, '0')} · ${T(label)}`, 't-md');
    const body = el('g', { transform: 'translate(0,18)' }, g);
    reg = [];
    P[kind](body, data);
    return { g, anims: reg, caption: T(caption), label: T(label) };
  });
  const bar = el('g', {}, svg);
  el('line', { x1: 30, y1: 410, x2: W - 30, y2: 410, class: 'grid' }, bar);
  const steps = scenes.map((s, i) => {
    const x = 30 + i * (W - 60) / (scenes.length - 1);
    const st = el('g', { class: 'step', tabindex: -1 }, bar);
    el('circle', { cx: x, cy: 410, r: 6 }, st);
    txt(st, x, 432, s.label, 't-xs', i === 0 ? 'start' : i === scenes.length - 1 ? 'end' : 'middle').setAttribute('x', i === 0 ? x - 6 : i === scenes.length - 1 ? x + 6 : x);
    st.addEventListener('click', () => { go(i); restart(); });
    return st;
  });
  const cap = document.getElementById('flow-cap');

  let cur = -1, timer = null, visible = true;
  const DUR = 2700;
  function go(i) {
    cur = i;
    scenes.forEach((s, k) => s.g.classList.toggle('on', k === i));
    steps.forEach((s, k) => { s.classList.toggle('cur', k === i); s.classList.toggle('done', k < i); });
    if (cap) cap.textContent = `${T(CAP[host.dataset.role] || CAP.product)}: ${scenes[i].caption}`;
    if (!reduce) for (const a of scenes[i].anims) { a.node.getAnimations().forEach(x => x.cancel()); a.node.animate(a.kf, a.opt); }
  }
  const tick = () => go((cur + 1) % scenes.length);
  const restart = () => { clearInterval(timer); if (!reduce && visible) timer = setInterval(tick, DUR); };
  go(reduce ? 3 : 0);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; restart(); }).observe(host); else restart();
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; restart(); });
})();
