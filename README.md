# Portfolio — Élie AYAHOUÉ

Portfolio personnel d'un étudiant en Licence 3 Cybersécurité & IA (ESATIC, Abidjan).
En ligne : https://ametech25.github.io/ayahoueelie/

## Stack
Next.js 14 (export statique) · Tailwind CSS · Framer Motion · GitHub Pages (via GitHub Actions, push sur `master`).

## Mettre à jour le contenu
Tout le contenu est dans `data/content.js` (FR et EN, même structure ; source unique synchronisée avec le CV).
Règle : rien n'est publié sans preuve (projet, badge, CV). Ce qui est prévu va dans « Prochaines étapes ».

- Projets : `projects.items` (format étude de cas : contexte, rôle, contributions, stack, enseignement)
- Certifications : `credentials.obtained` / `credentials.next`
- Thème clair/sombre : variables CSS dans `styles/globals.css` ; langue et thème : `lib/prefs.js`
- Compétences : `skillLevels` (Pratiqué / Bases / En apprentissage — pas de pourcentages)
- CV : remplacer `public/pdf/CV_AYAHOUE_ELIE_CYBERSECURITE.pdf`

## Direction artistique
Brand book personnel : Azur #007FFF (seul accent), bleu nuit #07152E, azur pâle #E6F1FF,
Unbounded (titres), Michroma (signature), Outfit (texte, en attendant Gilroy), JetBrains Mono (éléments techniques).

## Développement
```bash
npm ci --legacy-peer-deps
npm run dev     # http://localhost:3000
npm run build   # génère ./out pour GitHub Pages
```
