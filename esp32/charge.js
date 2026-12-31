/* Petite carte ESP32 en 3D : elle vit dans les marges et change de côté entre deux sections.
   Rien ne s'affiche sans WebGL, avec une connexion très lente ou si les animations sont réduites. */
(() => {
  const base = document.currentScript.src.replace(/charge\.js.*$/, '');
  const net = navigator.connection || {};
  const mobile = matchMedia('(pointer: coarse)').matches;
  const low = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || /3g/.test(net.effectiveType || '');
  if (net.saveData || /2g/.test(net.effectiveType || '') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Une étape par section : côté, contenu à ne pas couvrir, et allure de la carte
  const UP = 1.32, FLAT = 0.12;
  const base0 = { rx: -0.5, ry: 0.35, rz: UP, lift: 0, comp: 0, io: 0, led: 0, ok: 0 };
  const STOPS = [
    { at: '#home', side: 0, clear: null, pose: {} },                                                              // posée au-dessus de « À propos »
    { at: '#about', side: -1, clear: '#about .reveal', pose: { rx: 2.75, ry: -0.3, rz: UP - 0.1, led: 1 } },      // dos gravé
    { at: '#work', side: 1, clear: '#work .projets', pose: { rx: -0.6, ry: 0.75, io: 1, led: 1 } },               // broches allumées
    { at: '#experience', side: -1, clear: '#experience ol', pose: { rx: -0.45, ry: -0.5, led: 1 } },
    { at: '#skills', side: 1, clear: '#skills .grid', pose: { rx: -0.75, ry: -0.35, lift: 1, comp: 1, led: 1 } }, // vue éclatée
    { at: '#beyond', side: -1, clear: '#beyond .grid', pose: { rx: -0.6, ry: 0.4, led: 1 } },
    { at: '#contact', side: 0, clear: null, pose: { rx: -0.35, ry: 0, rz: 0, ok: 1 } },                           // prête : LED verte
  ].map((s) => ({ ...s, pose: { ...base0, ...s.pose } }));
  const clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

  function start() {
    const host = document.createElement('div'); host.className = 'esp-voyage'; host.setAttribute('aria-hidden', 'true');
    let board, raf = 0, last = 0, moved = 0, cur = null, flash = 0, mx = 0, my = 0, lx = 0, ly = 0, sy = scrollY, images = 0, duree = 0, qualite = 1, lent = false, tour = 0;

    function measure() {
      const vw = document.documentElement.clientWidth;
      for (const s of STOPS) {
        s.el = document.querySelector(s.at);
        const c = s.clear && document.querySelector(s.clear);
        if (!c) { s.x = vw / 2; s.size = mobile || vw < 1100 ? 120 : 150; s.rest = 1; continue; }
        const r = c.getBoundingClientRect(), gap = s.at === '#experience' && s.side < 0 ? 40 : 0;
        const margin = Math.max(0, (s.side < 0 ? r.left : vw - r.right) - gap);
        s.rest = margin >= 84 ? 1 : 0;                       // pas de place : invisible, sauf entre deux sections
        s.size = s.rest ? Math.min(230, (margin - 14) / 0.5) : 130;
        s.x = s.rest ? (s.side < 0 ? margin / 2 : vw - margin / 2) : (s.side < 0 ? 40 : vw - 40);
      }
    }
    function goal() {
      const vh = innerHeight; let i = 0, t = 1, yb = 0;
      for (let k = 1; k < STOPS.length; k++) {
        const top = STOPS[k].el.getBoundingClientRect().top, end = k === STOPS.length - 1;
        const v = end ? (vh * 1.02 - top) / (vh * 0.3) : (vh * 0.74 - top) / (vh * 0.48);
        if (v <= 0) break;
        i = k; t = clamp(v); yb = end ? top - 14 : top;
      }
      const b = STOPS[i], a = STOPS[Math.max(0, i - 1)], e = ease(t), last = i === STOPS.length - 1;
      if (!i) yb = STOPS[1].el.getBoundingClientRect().top;
      const cross = !i ? 1 : (i === 1 ? 1 : ease(t / 0.22)) * (last ? 1 : 1 - ease((t - 0.78) / 0.22)); // 1 = dans l'espace vide entre les sections
      const g = { cross, x: mix(a.x, b.x, e), y: mix(vh * 0.54, yb, cross), size: mix(a.size, b.size, e), op: Math.max(mix(a.rest, b.rest, e) >= 0.999 ? 1 : 0, cross) };
      if (!a.rest || !b.rest) g.op = Math.max(cross, t >= 1 ? b.rest : t <= 0 ? a.rest : 0);
      for (const k in base0) g[k] = mix(i ? a.pose[k] : b.pose[k], b.pose[k], e);
      g.rz = mix(g.rz, FLAT, last ? 0 : cross); g.size = mix(g.size, Math.min(g.size, 150), cross);
      return g;
    }
    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      // Appareil ou navigateur lent : on baisse la finesse de la carte plutôt que la fluidité.
      if (dt > 0 && dt < 0.1) { images++; duree += dt; }
      if (images === 30) { if (duree / images > 0.024 && qualite > 0.4) { qualite *= 0.7; board.ratio(qualite); } else if (duree / images > 0.04) lent = true; images = duree = 0; }
      const g = goal(), f = 1 - Math.exp(-dt * 7);
      if (!cur) cur = { ...g, op: 0 };
      const d = scrollY - sy; sy += d; cur.y -= d * cur.cross;                   // posée entre deux sections, elle défile avec la page
      let still = true;
      for (const k in g) { if (Math.abs(g[k] - cur[k]) > (k === 'x' || k === 'y' || k === 'size' ? 0.4 : 0.004)) still = false; cur[k] += (g[k] - cur[k]) * f; }
      if (!still) moved = now;
      flash *= Math.exp(-dt * 4); lx += (mx - lx) * f; ly += (my - ly) * f;
      const calm = 1 - ease((now - moved - 2500) / 1500);                        // le flottement s'éteint au repos
      if (!lent || tour++ % 3 === 0) board.draw({ ...cur, rx: cur.rx + ly * 0.12, ry: cur.ry + lx * 0.14, flash }, now / 1000, calm);
      const posee = cur.cross > 0.5;                                             // le navigateur la fait défiler lui-même : pas de tremblement
      host.style.position = posee ? 'absolute' : 'fixed';
      host.style.transform = `translate3d(${cur.x - SIZE / 2}px, ${cur.y - SIZE / 2 + (posee ? sy : 0)}px, 0) scale(${cur.size / SIZE})`;
      host.style.opacity = cur.op;
      raf = document.hidden || now - moved > 4200 ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => { moved = performance.now(); if (!raf && board && !document.hidden) { last = moved; raf = requestAnimationFrame(frame); } };
    const SIZE = 230;

    const s = document.createElement('script'); s.src = base + 'esp32.js?v=2'; document.head.append(s);
    s.onload = () => {
      document.body.append(host);
      try { board = window.ESP32.mount(host, { low, mobile }); } catch { host.remove(); return; }
      board.resize(SIZE); window.__esp = board;
      const tint = () => { board.colors(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(), document.documentElement.classList.contains('nothing')); wake(); };
      tint(); new MutationObserver(tint).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      board.canvas.addEventListener('webglcontextlost', () => { board = null; host.remove(); });
      measure(); new ResizeObserver(() => { measure(); wake(); }).observe(document.body);
      addEventListener('scroll', wake, { passive: true }); addEventListener('etire', wake); document.addEventListener('visibilitychange', wake);
      if (!mobile) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; wake(); }, { passive: true });
      document.querySelector('#contact')?.addEventListener('click', (e) => { if (e.target.closest('a')) { flash = 1; wake(); } });
      wake();
    };
  }
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 400));
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
