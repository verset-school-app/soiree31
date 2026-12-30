# La Traversée 2026 → 2027

Jeu de la soirée du 31 décembre. `index.html` : grand écran. `jouer.html` : téléphone d'une table.

- `essai.js` : questions d'essai, publiques. `soir.js` : questions du 31, chiffrées (le code de l'animateur les ouvre).
- `commun.js` : jeux neutres (La majorité, Jeux de salle).
- `animateur.html` : télécommande de l'animateur, reliée par un code secret affiché depuis l'accueil.
- `app.js` : déroulement et points. `jouer.js` : téléphone. `net.js` : liaison en direct (Supabase Realtime, rien n'est enregistré).
- À chaque mise à jour, changer le numéro `?v=` dans les pages et dans `sw.js`.
- Polices Playball et Alegreya Sans, licence OFL (dossier `fonts`).

- `accueil/` : pointage des invités à l'entrée (page séparée). La liste et le code d'accès sont dans Supabase, jamais dans ce dépôt.
