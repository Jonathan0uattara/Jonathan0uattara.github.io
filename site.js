/* Comportement du site : thème, menu, accueil, projets et fiches. */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const racine = document.documentElement;

  // --- Thème clair / Nothing
  const theme = $('#theme');
  const nomTheme = () => {
    const n = racine.classList.contains('nothing');
    theme.setAttribute('aria-label', n ? 'Passer au thème clair' : 'Passer au thème sombre');
    $('.lune', theme).toggleAttribute('hidden', !n); $('.soleil', theme).toggleAttribute('hidden', n); // l'icône montre le thème affiché
  };
  theme.onclick = () => {
    const n = racine.classList.toggle('nothing');
    try { localStorage.setItem('theme', n ? 'nothing' : 'light'); } catch {}
    nomTheme();
  };
  nomTheme();

  // --- Menu mobile
  const bouton = $('#ouvre-menu'), menu = $('#mobile-menu');
  const ouvrir = (oui) => {
    menu.hidden = !oui; bouton.setAttribute('aria-expanded', oui);
    bouton.setAttribute('aria-label', oui ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  bouton.onclick = () => ouvrir(menu.hidden);
  menu.onclick = (e) => e.target.closest('a') && ouvrir(false);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { ouvrir(false); bouton.focus(); } });
  matchMedia('(min-width: 1024px)').addEventListener('change', () => ouvrir(false));

  // --- Barre de progression
  const barre = $('#barre');
  const avance = () => { const h = racine.scrollHeight - racine.clientHeight; barre.style.transform = `scaleX(${h > 0 ? racine.scrollTop / h : 0})`; };
  addEventListener('scroll', avance, { passive: true }); addEventListener('resize', avance); avance();

  // --- Accueil : les trois domaines défilent une fois, puis s'arrêtent
  const titres = $$('.titres > p'), choix = $$('.domaines button');
  let actif = 0, minuteur;
  const domaine = (n) => {
    actif = n;
    titres.forEach((t, i) => { t.classList.toggle('actif', i === n); t.setAttribute('aria-hidden', i !== n); });
    choix.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    $('.domaines').dataset.pos = n;
  };
  choix.forEach((b, i) => { b.onclick = () => { clearInterval(minuteur); domaine(i); }; });
  domaine(0);
  if (!calme) minuteur = setInterval(() => { domaine((actif + 1) % 3); if (!actif) clearInterval(minuteur); }, 4000);

  // --- Parcours : étape en cours, calculée avec la date du jour
  $$('#experience [data-debut]').forEach((li) => {
    const d = new Date(), a = +li.dataset.debut, b = +li.dataset.fin;
    if (d < new Date(a, 8, 1) || d >= new Date(b, 8, 1)) return;
    const an = d.getFullYear() - a + (d.getMonth() >= 8 ? 1 : 0);
    $('.date', li).insertAdjacentHTML('beforeend', '<span class="now-badge">Actuellement</span>');
    li.insertAdjacentHTML('beforeend', `<div class="now-progress">${Array.from({ length: b - a }, (_, i) => `<i class="${i < an ? 'done' : ''}"></i>`).join('')}<span>Année ${an} sur ${b - a}</span></div>`);
  });

  // --- Projets
  const grille = $('.projets'), filtres = $$('.filtres button'), plus = $('#tout-voir');
  const schema = (p) => `<ol class="schema" aria-label="Schéma du système">${p.schema.map((b) => `<li>${b}</li>`).join('')}</ol>`;
  const visuel = (p) => p.photo ? `<img src="${p.photo}" alt="${p.legende || p.titre}" loading="lazy" style="object-position:${p.cadre || 'center'}">` : schema(p);
  grille.innerHTML = PROJETS.map((p) => `
    <article class="carte" style="--fond:${p.fond};--encre:${p.texte}" data-id="${p.id}">
      <button type="button" aria-haspopup="dialog">
        <span class="visuel">${visuel(p)}</span>
        <span class="corps">
          <span class="contexte">${p.contexte}</span>
          <strong role="heading" aria-level="3">${p.titre}</strong>
          <span class="besoin">${p.besoin}</span>
          <span class="techno">${p.techno}</span>
          <span class="voir">Voir la fiche</span>
        </span>
      </button>
    </article>`).join('');
  const cartes = $$('.carte', grille);
  let filtre = 'Tous', tout = false;
  const trier = () => {
    let n = 0;
    cartes.forEach((c, i) => {
      const p = PROJETS[i];
      c.hidden = filtre === 'Tous' ? !(tout || p.vedette) : !p.domaines.includes(filtre);
      n += !c.hidden;
    });
    filtres.forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === filtre));
    plus.hidden = filtre !== 'Tous';
    plus.textContent = tout ? 'Afficher moins de projets' : `Voir les ${PROJETS.length} projets`;
    plus.setAttribute('aria-expanded', tout);
    $('#nombre').textContent = `${n} projets affichés`;
  };
  filtres.forEach((b) => { b.onclick = () => { filtre = b.dataset.f; trier(); }; });
  plus.onclick = () => { tout = !tout; trier(); if (!tout) $('#work').scrollIntoView(); };
  trier();

  // --- Fiche détaillée (fenêtre native : Échap et focus gérés par le navigateur)
  const fiche = $('#fiche');
  const partie = (titre, html) => html ? `<h4>${titre}</h4>${html}` : '';
  const montrer = (id) => {
    const p = PROJETS.find((x) => x.id === id);
    fiche.style.setProperty('--fond', p.fond); fiche.style.setProperty('--encre', p.texte);
    fiche.setAttribute('aria-label', p.titre);
    $('.contenu', fiche).innerHTML = `
      <p class="contexte">${p.contexte}</p>
      <h3>${p.titre}</h3>
      <p class="techno">${p.techno}</p>
      ${p.photo ? [[p.photo, p.legende || p.titre], ...(p.autres || [])].map(([src, t]) => `<figure><img src="${src}" alt="${t}">${p.legende ? `<figcaption>${t}</figcaption>` : ''}</figure>`).join('') : ''}
      ${p.schema ? `<div class="visuel">${schema(p)}</div>` : ''}
      ${partie('Le besoin', `<p>${p.besoin}</p>`)}
      ${partie(p.titreRealise || "Ce que j'ai réalisé", `<ul>${p.realise.map((r) => `<li>${r}</li>`).join('')}</ul>`)}
      ${partie('Résultat', p.resultat && `<p>${p.resultat}</p>`)}
      ${p.note ? `<p class="note">${p.note}</p>` : ''}
      ${(p.liens || []).map(([t, u]) => `<a class="lien" href="${u}" target="_blank" rel="noreferrer">${t}</a>`).join('')}`;
    fiche.showModal(); fiche.scrollTop = 0; document.body.style.overflow = 'hidden';
  };
  grille.onclick = (e) => { const c = e.target.closest('.carte'); if (c) montrer(c.dataset.id); };
  $$('[data-projet]').forEach((b) => { b.onclick = () => montrer(b.dataset.projet); });
  $('.fermer', fiche).onclick = () => fiche.close();
  fiche.onclick = (e) => { if (e.target === fiche) fiche.close(); };
  fiche.addEventListener('close', () => { document.body.style.overflow = ''; });

  // --- Écran e-paper : outils, filtres, et projets où l'outil a servi
  // Pour compléter : ajoute l'outil et l'id du projet (voir projets.js).
  const USAGES = {
    'Arduino IDE': ['ecg'], 'Git': ['polybudget'], 'GitHub': ['polybudget'],
    'Raspberry Pi': ['station-meteo'], 'MQTT': ['balise-gps', 'station-meteo'],
    'MATLAB / Simulink': ['robot-ev3'], 'Unity Pro': ['trp'],
    'InfluxDB': ['demp-data', 'station-meteo'], 'Grafana': ['demp-data', 'station-meteo'],
    'Oscilloscope': ['demp-data'],
    // Un texte simple convient aussi, sans lien vers une fiche :
    'QElectroTech': 'projets du BTS ATI', 'DIALux EVO': 'projets du BTS ATI', 'TIA Portal': 'projets du BTS ATI',
  };
  const liseuse = $('#liseuse'), outils = $$('li', liseuse), cat = $$('button[aria-pressed]', liseuse);
  const nomOutil = (li) => $('span:not(.masque)', li).firstChild.textContent.trim();
  const groupes = cat.slice(1).map((b) => b.textContent.replace(/\s*\(.*/, ''));
  const tailles = cat.slice(1).map((b) => +b.textContent.match(/\((\d+)\)/)[1]);
  outils.forEach((li, i) => { let g = 0, r = i; while (r >= tailles[g]) r -= tailles[g++]; li.dataset.g = groupes[g]; });
  const bas = $('.choisi', liseuse), total = bas.nextElementSibling;
  cat.forEach((b, i) => { b.onclick = () => {
    cat.forEach((x) => x.setAttribute('aria-pressed', x === b));
    outils.forEach((li) => { li.hidden = i > 0 && li.dataset.g !== groupes[i - 1]; });
    total.textContent = `${i ? tailles[i - 1] : outils.length} outils`;
  }; });
  outils.forEach((li) => { $('button', li).onclick = () => {
    outils.forEach((x) => x.classList.toggle('choix', x === li));
    const ids = USAGES[nomOutil(li)] || [];
    bas.textContent = nomOutil(li) + (ids.length ? ', utilisé dans\u00a0: ' : ` (${li.dataset.g})`);
    if (typeof ids === 'string') { bas.append(ids); return; }
    ids.forEach((id) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = PROJETS.find((p) => p.id === id).titre; b.onclick = () => montrer(id);
      bas.append(b);
    });
  }; });

  // --- CV : la version suit la langue du site. Le PDF n'est proposé que hors de claude.ai, qui bloque les téléchargements.
  const cv = $('#cv');
  $$('[data-cv]').forEach((b) => { b.onclick = () => {
    const en = racine.lang === 'en', img = $('img', cv), pdf = $('.telecharger', cv);
    img.src = en ? './cv/cv-en.webp' : './cv/cv.webp';
    img.alt = en ? 'Jonathan Ouattara\'s CV, one page' : 'CV de Jonathan Ouattara, une page';
    pdf.href = en ? './cv/CV-Jonathan-Ouattara-EN.pdf' : './cv/CV-Jonathan-Ouattara.pdf';
    pdf.hidden = /claude/.test(location.hostname);
    img.classList.remove('grand'); cv.showModal(); cv.scrollTop = 0; document.body.style.overflow = 'hidden';
  }; });
  $('img', cv).onclick = (e) => e.target.classList.toggle('grand');
  $('button', cv).onclick = () => cv.close();
  cv.onclick = (e) => { if (e.target === cv) cv.close(); };
  cv.addEventListener('close', () => { document.body.style.overflow = ''; });

  // --- Bas de page : si on continue à descendre à la molette, la page s'étire puis revient.
  // Les téléphones et les Mac le font déjà d'eux-mêmes.
  if (!matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches && !/Mac/.test(navigator.platform)) {
    let tension = 0, dernier = 0, image = 0, etirees = [];
    const etirer = (t) => {
      const ordre = t - dernier > 90;                                  // plus de molette : on relâche
      if (ordre) tension *= 0.86;
      const fini = tension < 0.004;
      etirees.forEach(([el, y]) => { el.style.transformOrigin = `50% ${y}px`; el.style.transform = fini ? '' : `scaleY(${1 + tension * 0.09})`; });
      dispatchEvent(new Event('etire'));
      if (fini) { tension = 0; etirees = []; image = 0; } else image = requestAnimationFrame(etirer);
    };
    addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.deltaY <= 0 || document.querySelector('dialog[open]')) return;
      if (racine.scrollTop + racine.clientHeight < racine.scrollHeight - 2) return;
      if (!etirees.length) etirees = [...$$('#skills, #beyond'), $('#contact')].map((el) => [el, racine.clientHeight - el.getBoundingClientRect().top]);
      tension += (1 - tension) * Math.min(0.3, e.deltaY * (e.deltaMode ? 30 : 1) / 450);
      dernier = performance.now();
      if (!image) image = requestAnimationFrame(etirer);
    }, { passive: true });
  }
}
