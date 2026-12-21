// Hero: a field of 0s and 1s that assembles, one after another, into the logos of the companies I worked at.
// Drifts when idle, parts around the cursor, pauses when off-screen, static under reduced motion.
{
  const cvs = document.getElementById('bits');
  const dataEl = document.getElementById('bits-data');
  if (cvs && dataEl && new URLSearchParams(location.search).get('viz') === 'bits') {
    const data = JSON.parse(dataEl.textContent);
    const cap = document.getElementById('bits-cap');
    const ctx = cvs.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INK = '10,10,12', ACC = '49,92,255';
    let W = 0, H = 0, dpr = 1, mobile = false, box = null, N = 0, P = [], scene = 0, timer = 0, running = true, raf = 0;
    const mouse = { x: -1e4, y: -1e4 };

    function layout() {
      const r = cvs.parentElement.getBoundingClientRect();
      dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height;
      cvs.width = W * dpr; cvs.height = H * dpr;
      cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mobile = W < 760;
      box = mobile ? { x: W * 0.06, y: H * 0.1, w: W * 0.88, h: H * 0.8 }
                   : { x: W * 0.53, y: H * 0.22, w: W * 0.42, h: H * 0.56 };
      const want = mobile ? 1100 : 2400;
      while (P.length < want) P.push(spawn());
      P.length = want; N = want;
    }
    function spawn() {
      return { x: Math.random() * (W || 1200), y: Math.random() * (H || 700), vx: 0, vy: 0, tx: null, ty: null,
        c: Math.random() < 0.5 ? '0' : '1', w: 0.5, a: Math.random() * 6.28, acc: Math.random() < 0.035, t: Math.random() * 200 };
    }

    // Target sets: draw a logo or a word offscreen, then sample its filled pixels.
    function sample(draw) {
      const oc = document.createElement('canvas'), o = oc.getContext('2d', { willReadFrequently: true });
      const bw = Math.max(1, Math.round(box.w)), bh = Math.max(1, Math.round(box.h));
      oc.width = bw; oc.height = bh; draw(o, bw, bh);
      const img = o.getImageData(0, 0, bw, bh).data;
      let filled = 0;
      for (let k = 3; k < img.length; k += 16) if (img[k] > 110) filled++;
      filled *= 4;
      const step = Math.max(2, Math.sqrt(filled / (N * 0.95)));
      const out = [];
      for (let y = 0; y < bh; y += step) for (let x = 0; x < bw; x += step) {
        const k = (Math.round(y) * bw + Math.round(x)) * 4 + 3;
        if (img[k] > 110) out.push([box.x + x + (Math.random() - .5) * step * .5, box.y + y + (Math.random() - .5) * step * .5, 0.95]);
      }
      for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
      return out.slice(0, N);
    }
    function imageTargets(img) {
      return sample((o, bw, bh) => {
        const r = img.naturalWidth / img.naturalHeight || 3;
        let w = bw * 0.94, h = w / r;
        if (h > bh * 0.62) { h = bh * 0.62; w = h * r; }
        o.drawImage(img, (bw - w) / 2, (bh - h) / 2, w, h);
      });
    }
    function textTargets(txt) {
      return sample((o, bw, bh) => {
        let size = bh * 0.5;
        o.font = `600 ${size}px Geist, system-ui, sans-serif`;
        const mw = o.measureText(txt).width;
        if (mw > bw * 0.94) size *= bw * 0.94 / mw;
        o.font = `600 ${size}px Geist, system-ui, sans-serif`;
        o.textAlign = 'center'; o.textBaseline = 'middle';
        o.fillText(txt, bw / 2, bh / 2);
      });
    }
    function apply(i) {
      const s = data.scenes[i];
      const T = s.type === 'image' ? imageTargets(s.img) : textTargets(s.text);
      const order = P.map((_, k) => k).sort(() => Math.random() - .5);
      order.forEach((k, j) => {
        const p = P[k];
        if (j < T.length) { p.tx = T[j][0]; p.ty = T[j][1]; p.w = T[j][2]; }
        else { p.tx = null; p.ty = null; p.w = 0.12; }
      });
      if (cap) { cap.classList.remove('on'); setTimeout(() => { cap.innerHTML = ''; const a = document.createElement('a'); a.href = s.href || '#'; a.textContent = s.cap + ' →'; cap.appendChild(a); cap.classList.add('on'); }, reduce ? 0 : 260); }
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      const fs = mobile ? 8.5 : 10;
      ctx.font = `500 ${fs}px Geist, ui-monospace, monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const p of P) {
        p.t++;
        if (p.tx !== null) {
          p.vx += (p.tx - p.x) * 0.012; p.vy += (p.ty - p.y) * 0.012;
          p.vx += Math.cos(p.t * 0.03 + p.a) * 0.02; p.vy += Math.sin(p.t * 0.027 + p.a) * 0.02;
        } else {
          p.a += (Math.random() - .5) * 0.08;
          p.vx += Math.cos(p.a) * 0.03; p.vy += Math.sin(p.a) * 0.03 - 0.004;
          if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
        }
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const f = (9000 - d2) / 9000 * 1.6, d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx *= 0.86; p.vy *= 0.86; p.x += p.vx; p.y += p.vy;
        if (p.t % 90 === 0 && Math.random() < 0.3) p.c = p.c === '0' ? '1' : '0';
        const alpha = p.tx !== null ? 0.18 + p.w * 0.72 : 0.13;
        ctx.fillStyle = `rgba(${p.acc && p.tx !== null ? ACC : INK},${alpha.toFixed(2)})`;
        ctx.fillText(p.c, p.x, p.y);
      }
      if (!reduce) {
        timer++;
        if (timer > 300) { timer = 0; scene = (scene + 1) % data.scenes.length; apply(scene); }
        if (running) raf = requestAnimationFrame(frame);
      }
    }

    function start() {
      layout(); apply(scene);
      if (reduce) { for (const p of P) if (p.tx !== null) { p.x = p.tx; p.y = p.ty; } frame(); return; }
      raf = requestAnimationFrame(frame);
    }
    const host = cvs.closest('.hero');
    host.addEventListener('pointermove', e => { const r = cvs.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4; });
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); apply(scene); if (reduce) frame(); }, 200); });
    new IntersectionObserver(([e]) => {
      const vis = e.isIntersecting && !document.hidden;
      if (vis && !running && !reduce) { running = true; raf = requestAnimationFrame(frame); }
      if (!vis) { running = false; cancelAnimationFrame(raf); }
    }).observe(host);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { running = false; cancelAnimationFrame(raf); } else if (!reduce && !running) { running = true; raf = requestAnimationFrame(frame); } });
    const imgs = data.scenes.filter(x => x.type === 'image').map(x => new Promise(res => { x.img = new Image(); x.img.onload = x.img.onerror = res; x.img.src = x.src; }));
    Promise.all([document.fonts ? document.fonts.ready : null, ...imgs]).then(start);
  }
}
