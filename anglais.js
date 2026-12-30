/* VERSION ANGLAISE. À gauche le texte français exact du site, à droite l'anglais.
   Si tu changes une phrase en français, change-la aussi ici à gauche :
   une phrase absente de cette liste reste affichée en français. */
const ANGLAIS = {
  // Menu et accueil
  "Accueil": "Home", "À propos": "About", "Projets": "Projects", "Parcours": "Background", "Compétences": "Skills", "Centres d'intérêt": "Interests",
  "Systèmes embarqués": "Real-time", "temps réel": "embedded systems",
  "Cartes, capteurs": "Boards, sensors", "et instrumentation": "and instrumentation",
  "Commande, régulation": "Control, regulation", "et mécatronique": "and mechatronics",
  "Logiciel": "Software", "Électronique": "Electronics", "Automatisme": "Automation",
  "Voir mes projets": "View my projects", "Me contacter": "Contact me", "Voir mon CV": "View my CV", "© 2026 Jonathan Ouattara, mentions légales": "© 2026 Jonathan Ouattara, legal notice", "Site personnel édité par Jonathan Ouattara. Contact : l'adresse email ci-dessus.": "Personal website published by Jonathan Ouattara. Contact: the email address above.", "Hébergeur : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.": "Host: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.", "Textes, photos et CV : tous droits réservés, pas de copie sans mon accord. Les logos appartiennent à leurs propriétaires.": "Texts, photos and CV: all rights reserved, no copying without my permission. Logos belong to their owners.", "Ce site ne dépose aucun cookie de suivi. Les visites sont comptées sans cookie et sans vous identifier, avec GoatCounter. Seuls vos choix de langue et de thème sont gardés dans votre navigateur. L'hébergeur peut enregistrer l'adresse IP des visiteurs pour la sécurité.": "This site sets no tracking cookies. Visits are counted without cookies and without identifying you, using GoatCounter. Only your language and theme choices are kept in your browser. The host may log visitors' IP addresses for security.", "Télécharger le PDF": "Download PDF", "Fermer le CV": "Close CV", "Touchez le CV pour l'agrandir": "Tap the CV to enlarge it", "CV de Jonathan Ouattara": "CV of Jonathan Ouattara",
  "Stage de 3 mois": "3-month internship", "dès juin 2027": "from June 2027",
  "Alternance de 2 ans": "2-year work-study", "dès septembre 2027": "from September 2027",
  // À propos
  "Qui suis-je": "Who I am",
  "Je suis Jonathan Ouattara, étudiant en cycle ingénieur Systèmes Embarqués et Automatisation des Capteurs à Polytech Annecy-Chambéry, passionné d'électronique et de systèmes embarqués. Je construis mes propres montages, du câblage aux tests.": "I am Jonathan Ouattara, an engineering student in Embedded Systems and Sensor Automation at Polytech Annecy-Chambéry, passionate about electronics and embedded systems. I build my own setups, from wiring to testing.",
  "Annecy-le-Vieux, mobile dans toute la France": "Annecy-le-Vieux, open to relocating anywhere in France",
  // Projets
  "Mes réalisations": "What I have built", "Tous": "All", "Voir la fiche": "View details", "Afficher moins de projets": "Show fewer projects",
  "Le besoin": "The need", "Ce que j'ai réalisé": "What I did", "Le système": "The system", "Résultat": "Result",
  "Projet Polytech": "Polytech project", "TP Polytech": "Polytech lab work", "Projet personnel": "Personal project", "Projet personnel, maquette": "Personal project, scale model", "Projet personnel, prototype": "Personal project, prototype", "Activité personnelle": "Personal activity", "Essai personnel": "Personal experiment", "Projet d'équipe, en cours": "Team project, in progress",
  "Capteurs": "Sensors", "Tablette": "Tablet", "Boîtier GPS": "GPS unit", "Ultrasons": "Ultrasound", "Moteurs": "Motors", "Capteur de sol": "Soil sensor", "Électrovanne": "Solenoid valve", "Équipements": "Devices", "Bus CAN": "CAN bus", "Électrodes": "Electrodes", "Affichage": "Display",
  "Stage Demp Data, juin à août 2025": "Demp Data internship, June to August 2025",
  "Supervision et régulation thermique": "Thermal monitoring and control",
  "Suivre la température et la consommation d'une salle informatique simulée, et la ventiler automatiquement.": "Monitor the temperature and power use of a simulated server room, and ventilate it automatically.",
  "Prototype sur table : capteurs, ESP32 et ventilateur, avec les mesures affichées dans Grafana": "Bench prototype: sensors, ESP32 and fan, with the readings shown in Grafana",
  "Mesure de la température et de l'humidité (DHT22, DS18B20)": "Temperature and humidity measurement (DHT22, DS18B20)",
  "Mesure du courant (ACS712) et de la tension (pont diviseur), puis calcul de la puissance": "Current (ACS712) and voltage (voltage divider) measurement, then power calculation",
  "Commande d'un ventilateur par relais, avec deux seuils pour éviter les démarrages répétés": "Relay-driven fan with two thresholds to avoid repeated starts",
  "Calibration du capteur de courant au démarrage": "Current sensor calibration at start-up",
  "Tests et débogage à l'oscilloscope et à l'analyseur logique": "Testing and debugging with an oscilloscope and a logic analyser",
  "Prototype testé sur matériel réel : une mesure toutes les 5 secondes, envoyée vers InfluxDB et suivie dans Grafana.": "Prototype tested on real hardware: one reading every 5 seconds, sent to InfluxDB and monitored in Grafana.",
  "Translateur rotatif pneumatique (TRP)": "Pneumatic rotary transfer unit (TRP)", "Grafcet, Unity Pro, pneumatique": "Grafcet, Unity Pro, pneumatics",
  "Transférer des pièces entre deux machines d'une ligne : le translateur prend la pièce, tourne, puis la dépose sur la machine suivante.": "Move parts between two machines on a line: the unit picks up the part, rotates, then places it on the next machine.",
  "Grafcets du cycle de transfert": "Grafcet charts of the transfer cycle", "Programmation sous Unity Pro": "Programming in Unity Pro", "Commande de la prise, de la rotation et de la dépose": "Control of the pick-up, rotation and placement",
  "Programme mis en marche sur la machine réelle.": "Program run on the real machine.",
  "Jeu de balise GPS": "GPS beacon game",
  "Un jeu de piste par GPS. Le maître du jeu choisit la position d'une balise, et le joueur doit la retrouver sur le terrain grâce à une carte.": "A GPS treasure hunt. The game master sets the position of a beacon, and the player has to find it outdoors using a map.",
  "Le maître du jeu déclare la balise depuis sa tablette (latitude et longitude). Sa position est verrouillée dès que la partie commence.": "The game master declares the beacon from a tablet (latitude and longitude). Its position is locked as soon as the game starts.",
  "Le joueur lance la partie et reçoit la position de la balise. Sa propre position s'affiche sur la carte de son écran tactile et suit ses déplacements.": "The player starts the game and receives the beacon's position. Their own position is shown on the touchscreen map and follows their movements.",
  "Le maître du jeu peut demander à suivre le joueur sur sa tablette, et choisit la fréquence de mise à jour.": "The game master can ask to track the player on the tablet, and chooses how often the position is updated.",
  "Quand le joueur trouve la balise, il le signale et la partie se termine. Le partage de position s'arrête.": "When the player finds the beacon, they report it and the game ends. Position sharing then stops.",
  "Boîtier du joueur : Arduino MKR NB 1500 (réseau cellulaire), GPS en UART, écran tactile en SPI et I²C": "Player's unit: Arduino MKR NB 1500 (cellular network), GPS over UART, touchscreen over SPI and I²C",
  "Échanges entre le boîtier et la tablette en MQTT sécurisé (TLS), par ThingSpeak": "Secure MQTT (TLS) exchanges between the unit and the tablet, through ThingSpeak",
  "Application du maître du jeu sur tablette Android, avec MIT App Inventor": "Game master app on an Android tablet, built with MIT App Inventor",
  "Projet en cours : cette fiche décrit le fonctionnement prévu par le cahier des charges.": "Work in progress: this page describes how the system is meant to work, based on the specification.",
  "Le jeu et le système": "The game and the system",
  "Acquisition ECG embarquée": "Embedded ECG acquisition", "Amplifier et afficher un signal cardiaque, très faible à la source.": "Amplify and display a heart signal that is very weak at the source.",
  "Une électrode, le module AD8232 (rouge) et l'ESP32 sur platine d'essai": "An electrode, the AD8232 module (red) and the ESP32 on a breadboard",
  "Conditionnement analogique avec le module AD8232": "Analogue signal conditioning with the AD8232 module", "Acquisition et affichage en temps réel sur ESP32": "Real-time acquisition and display on ESP32", "Tests fonctionnels et documentation": "Functional testing and documentation", "Montage d'apprentissage, sans usage médical.": "Learning setup, not for medical use.",
  "Station météo connectée": "Connected weather station", "Relever la température et l'humidité, et consulter leur évolution.": "Record temperature and humidity, and see how they change over time.",
  "Lecture du capteur DHT22 sur ESP32": "DHT22 sensor reading on ESP32", "Transmission MQTT en Wi-Fi vers un Raspberry Pi": "MQTT transmission over Wi-Fi to a Raspberry Pi", "Stockage InfluxDB et tableaux de bord Grafana": "InfluxDB storage and Grafana dashboards",
  "Asservissement d'un robot LEGO EV3": "Closed-loop control of a LEGO EV3 robot", "Modéliser un robot, puis commander son déplacement à partir de la distance mesurée.": "Model a robot, then control its movement from the measured distance.",
  "Modèle du système sous MATLAB/Simulink": "System model in MATLAB/Simulink", "Asservissement mis en œuvre sur le robot": "Control loop implemented on the robot", "Mesure de distance par capteurs à ultrasons": "Distance measurement with ultrasonic sensors", "Analyse des performances en salle de TP": "Performance analysis in the lab",
  "Robot mobile autonome": "Autonomous mobile robot", "Faire avancer un robot à deux roues sans qu'il heurte les obstacles.": "Drive a two-wheeled robot without hitting obstacles.",
  "Détection d'obstacles par ultrasons": "Ultrasonic obstacle detection", "Arrêt ou changement de direction décidé par le robot": "The robot decides when to stop or change direction", "Tâches séparées sous FreeRTOS": "Separate tasks under FreeRTOS", "Caméra ESP-CAM embarquée": "On-board ESP-CAM camera",
  "Arrosage automatique connecté": "Connected automatic watering", "Arduino Mega, module GSM": "Arduino Mega, GSM module", "Arroser selon la température du sol, et garder la main à distance.": "Water according to soil temperature, while keeping remote control.",
  "Commande automatique d'une électrovanne": "Automatic control of a solenoid valve", "Module GSM piloté par commandes AT": "GSM module driven by AT commands", "Commandes et alertes par SMS": "Commands and alerts by SMS",
  "Maison intelligente": "Smart home", "Commander l'éclairage et la ventilation d'une maquette depuis un smartphone.": "Control the lighting and ventilation of a scale model from a smartphone.",
  "Commande des équipements en Wi-Fi": "Device control over Wi-Fi", "Déclenchement automatique selon les capteurs": "Automatic triggering based on sensors", "Accès par empreinte digitale": "Fingerprint access",
  "PolyBudget, application de budget": "PolyBudget, a budgeting app", "Suivre ses dépenses sur téléphone, même hors ligne.": "Track your spending on your phone, even offline.",
  "Budgets par catégorie et rapport mensuel en PDF": "Budgets by category and a monthly PDF report", "Synchronisation entre téléphone et ordinateur": "Sync between phone and computer", "Données séparées pour chaque compte": "Separate data for each account", "Mise en ligne automatique avec GitHub Actions": "Automatic deployment with GitHub Actions",
  "Développée avec l'aide de l'IA. Les montants de l'image sont fictifs.": "Developed with the help of AI. The amounts in the image are fictitious.", "Voir le code sur GitHub": "View the code on GitHub",
  "Réparation de manettes": "Game controller repair", "Remettre en état des manettes hors service avant de les revendre.": "Repair broken controllers before reselling them.",
  "Diagnostic de la panne": "Fault diagnosis", "Démontage, réparation et remontage": "Disassembly, repair and reassembly", "Tests de fonctionnement": "Functional testing",
  "Bus CAN entre deux ESP32": "CAN bus between two ESP32 boards", "Découvrir le bus CAN, très utilisé dans l'automobile, avec un essai court entre deux cartes.": "Explore the CAN bus, widely used in cars, with a short experiment between two boards.", "Échange de trames entre deux ESP32": "Frame exchange between two ESP32 boards",
  // Parcours
  "Formation et expérience": "Education and experience", "Formation": "Education", "Expérience": "Experience", "Actuellement": "Current", "2026 à 2029": "2026 to 2029", "2024 à 2026": "2024 to 2026", "2023 à 2024": "2023 to 2024",
  "Cycle ingénieur, Systèmes Embarqués et Automatisation des Capteurs (SEA)": "Engineering degree, Embedded Systems and Sensor Automation (SEA)",
  "Logiciel embarqué et temps réel, capteurs et instrumentation, automatisme, tests et validation.": "Embedded and real-time software, sensors and instrumentation, automation, testing and validation.",
  "BTS Assistance Technique d'Ingénieur": "BTS in Engineering Technical Support (two-year higher diploma)",
  "Classé dans le top 3 de ma promotion. Mesures électriques, essais sur moteurs asynchrones, diagnostic de lignes de production, systèmes pneumatiques.": "Ranked in the top 3 of my class. Electrical measurements, induction motor testing, production line diagnosis, pneumatic systems.",
  "Juin à août 2025": "June to August 2025", "Stage technicien en électronique embarquée": "Embedded electronics technician internship",
  "Prototype de supervision d'une salle informatique simulée, sur ESP32 en C/C++ : mesure de la température, du courant et de la tension, commande d'un ventilateur, suivi dans InfluxDB et Grafana.": "Monitoring prototype for a simulated server room, on ESP32 in C/C++: temperature, current and voltage measurement, fan control, tracking in InfluxDB and Grafana.",
  "Voir la fiche du projet": "View the project",
  "Première année de licence en développement d'applications": "First year of a bachelor's degree in application development", "Université Virtuelle de Côte d'Ivoire": "Virtual University of Côte d'Ivoire", "Algorithmique et programmation.": "Algorithms and programming.",
  "Baccalauréat F2, Électronique": "Technical baccalaureate (F2), Electronics", "Lycée technique, Côte d'Ivoire": "Technical high school, Côte d'Ivoire", "Électronique analogique et numérique, électrotechnique, électronique de puissance.": "Analogue and digital electronics, electrical engineering, power electronics.",
  // Compétences et outils
  "Savoir-faire": "What I can do", "Logiciel embarqué": "Embedded software", "Électronique et mesure": "Electronics and measurement", "Automatisme et mécatronique": "Automation and mechatronics",
  "CAN (notions)": "CAN (basics)", "Électronique analogique et numérique": "Analogue and digital electronics", "Capteurs et conditionnement du signal": "Sensors and signal conditioning", "Électronique de puissance": "Power electronics", "Régulation et asservissement": "Regulation and closed-loop control", "Pneumatique": "Pneumatics",
  "OUTILS TECHNIQUES": "TECHNICAL TOOLS", "Touchez un outil pour voir où je l'ai utilisé.": "Tap a tool to see where I used it.",
  "Électronique & instrumentation": "Electronics & instrumentation", "Automatisme & mécatronique": "Automation & mechatronics", "Tests, mesure & validation": "Testing, measurement & validation",
  "notions": "basics", "Aucun outil sélectionné": "No tool selected", "projets du BTS ATI": "BTS projects",
  "Langues :": "Languages:", "français (natif), anglais technique (intermédiaire, TOEIC en préparation)": "French (native), technical English (intermediate, preparing for the TOEIC)",
  // Centres d'intérêt
  "En dehors des cours": "Outside class", "Vie associative & centres d'intérêt": "Clubs & interests", "Club de robotique": "Robotics club",
  "Photographie": "Photography", "Photographe, pôle multimédia de la CMCI, centre de Villejuif": "Photographer, media team of the CMCI, Villejuif centre", "Conception de projets et réparation": "Building projects and repairs", "Tourisme": "Travel",
  // Textes lus par les lecteurs d'écran
  "Menu principal": "Main menu", "Passer au thème sombre": "Switch to dark theme", "Passer au thème clair": "Switch to light theme", "Ouvrir le menu": "Open menu", "Fermer le menu": "Close menu", "Choisir un domaine": "Choose a field", "Portrait de Jonathan Ouattara": "Portrait of Jonathan Ouattara", "Filtrer les projets": "Filter projects", "Schéma du système": "System diagram", "Fermer la fiche": "Close details",
};
// Phrases qui contiennent un nombre ou un nom d'outil
const ANGLAIS_REGLES = [
  [/^Voir les (\d+) projets$/, (m) => `View all ${m[1]} projects`],
  [/^(\d+) projets affichés$/, (m) => `${m[1]} projects shown`],
  [/^Année (\d) sur (\d)$/, (m) => `Year ${m[1]} of ${m[2]}`],
  [/^(\d+) outils$/, (m) => `${m[1]} tools`],
  [/^(.+), utilisé dans :$/, (m) => `${m[1]}, used in:`],
  [/^(.+?) \((\d+)\)$/, (m) => ANGLAIS[m[1]] && `${ANGLAIS[m[1]]} (${m[2]})`],
  [/^(.+?) \((.+)\)$/, (m) => ANGLAIS[m[2]] && `${m[1]} (${ANGLAIS[m[2]]})`],
];

/* Bouton FR / EN : remplace les textes affichés, et ceux qui apparaissent ensuite (fiches, filtres). */
{
  const bouton = document.getElementById('langue'), racine = document.documentElement, titre = document.title;
  const origine = new WeakMap(); // texte français d'origine de chaque élément
  let en = false;
  const versAnglais = (t) => {
    const cle = t.replace(/\s+/g, ' ').trim();
    let r = ANGLAIS[cle];
    for (const [motif, f] of ANGLAIS_REGLES) { if (r) break; const m = cle.match(motif); if (m) r = f(m); }
    return r ? t.match(/^\s*/)[0] + r + t.match(/\s*$/)[0] : t;
  };
  const choisir = (cible, nom, valeur, ecrire) => {
    const o = origine.get(cible) || {}; origine.set(cible, o);
    if (!o[nom] || valeur !== o[nom].en) o[nom] = { fr: valeur, en: versAnglais(valeur) }; // nouveau texte français
    const v = en ? o[nom].en : o[nom].fr;
    if (v !== valeur) ecrire(v);
  };
  const attributs = (e) => ['aria-label', 'alt'].forEach((a) => { const v = e.getAttribute(a); if (v) choisir(e, a, v, (x) => e.setAttribute(a, x)); });
  const traduire = (n) => {
    if (n.nodeType === 3) { if (n.data.trim()) choisir(n, 'texte', n.data, (x) => { n.data = x; }); return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.tagName) || n === bouton) return;
    attributs(n); [...n.childNodes].forEach(traduire);
  };
  const suivi = new MutationObserver((l) => { if (en) l.forEach((m) => m.type === 'attributes' ? attributs(m.target) : m.addedNodes.forEach(traduire)); });
  suivi.observe(document.body, { childList: true, subtree: true, attributeFilter: ['aria-label'] });
  const langue = (x) => {
    en = x; racine.lang = en ? 'en' : 'fr';
    document.title = en ? 'Jonathan Ouattara, embedded systems' : titre;
    bouton.setAttribute('aria-label', en ? 'Passer le site en français' : 'Switch the site to English');
    traduire(document.body);
  };
  bouton.onclick = () => { langue(!en); try { localStorage.setItem('langue', en ? 'en' : 'fr'); } catch {} };
  let choix; try { choix = localStorage.getItem('langue'); } catch {}
  langue(choix === 'en');
}
