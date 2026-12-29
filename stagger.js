/* Apparition en cascade au défilement.
   Les éléments d'un même groupe apparaissent l'un après l'autre, une seule fois. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

  // [éléments, écart entre deux éléments (ms), décalage vertical (px), déclencheur commun]
  const GROUPS = [
    ['section:not(#home) .max-w-xl.text-center > *', 90, 20],
    ['#about .reveal > div > p', 120, 20],
    ['#skills .reveal', 100, 28],
    ['#skills .skill-pills li', 25, 8, '.skill-pills'],
    ['#skills .epaper-frame, #skills .langues', 100, 28],
    ['#experience li', 110, 24],
    ['#beyond .reveal', 100, 28],
    ['#contact .text-center > *, #contact .border-t', 90, 16],
  ];

  function start() {
    const waiting = new Map(); // déclencheur -> [{ anim, gap }]
    const io = new IntersectionObserver((entries) => {
      const order = new Map(); // compteur par groupe, pour ce passage
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        const above = e.boundingClientRect.bottom < 0; // déjà dépassé : pas d'attente
        for (const { anim, gap, group } of waiting.get(e.target) || []) {
          const i = order.get(group) || 0;
          order.set(group, i + 1);
          if (above) { anim.cancel(); continue; }
          anim.effect.updateTiming({ delay: Math.min(i * gap, 700) });
          anim.play();
        }
        waiting.delete(e.target);
        io.unobserve(e.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -30px 0px' });

    GROUPS.forEach(([selector, gap, shift, trigger], group) => {
      document.querySelectorAll(selector).forEach((el) => {
        const target = trigger ? el.closest(trigger) : el;
        if (target.getBoundingClientRect().top < innerHeight) return; // déjà visible
        const anim = el.animate(
          [{ opacity: 0, transform: `translateY(${shift}px)` }, { opacity: 1, transform: 'none' }],
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
        );
        anim.pause();
        if (!waiting.has(target)) { waiting.set(target, []); io.observe(target); }
        waiting.get(target).push({ anim, gap, group: trigger ? target : group });
      });
    });

    // Impression : tout afficher
    addEventListener('beforeprint', () => {
      waiting.forEach((list) => list.forEach(({ anim }) => anim.cancel()));
      waiting.clear();
      io.disconnect();
    });
  }

  if (document.readyState === 'complete') start();
  else addEventListener('load', start);
})();
