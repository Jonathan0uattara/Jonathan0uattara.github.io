// Page de diagnostic : dit pourquoi une visite n'arrive pas jusqu'à GoatCounter.
(async () => {
  const $ = (i) => document.getElementById(i), dire = (t) => { const li = document.createElement('li'); li.textContent = t; $('details').append(li); };
  let coupe = false;
  try { coupe = localStorage.getItem('skipgc') === 't'; } catch {}
  dire(coupe ? 'Comptage désactivé sur cet appareil (lien #toggle-goatcounter ouvert).' : 'Comptage activé sur cet appareil.');
  if (coupe) { $('reactiver').hidden = false; $('reactiver').onclick = () => { localStorage.removeItem('skipgc'); location.reload(); }; }
  if (navigator.webdriver) dire('Navigateur piloté par un programme : la visite est ignorée.');
  let statut = 0;
  try {
    const u = new URLSearchParams({ p: 'test-compteur', t: 'Test du compteur', e: 'true', s: screen.width, b: 0, rnd: Math.random().toString(36).slice(2, 7) });
    statut = (await fetch('https://jonathan-ouattara.goatcounter.com/count?' + u, { cache: 'no-store' })).status;
    dire('Réponse de GoatCounter : ' + statut);
  } catch { dire('Aucune réponse de GoatCounter : la demande a été bloquée avant de partir.'); }
  $('bilan').textContent = statut === 200 ? (coupe ? 'GoatCounter répond, mais tu as désactivé le comptage ici. Appuie sur le bouton.' : 'Tout marche : GoatCounter a reçu le test. Attends 30 secondes puis recharge ton tableau.')
    : statut === 202 ? 'GoatCounter ignore ta connexion : ton adresse IP est dans sa liste à ignorer (Settings).'
    : statut ? 'GoatCounter a refusé la visite (code ' + statut + ').'
    : 'Bloqué : un bloqueur de publicité, un antivirus ou ton réseau empêche l\'envoi.';
})();
