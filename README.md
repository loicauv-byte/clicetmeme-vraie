# Numérique & Vous — site (refonte déc. 2026)

Site statique (HTML/CSS/JS sans framework) servi par Cloudflare. Aucune étape de build côté Cloudflare : les `.html` à la racine sont générés localement.

## Structure
- `src/pages/*.html` : contenu de chaque page (en-tête `<!--meta {...} -->` = title, description, URL…)
- `src/partials/` : layout, header, footer, bloc CTA final, réalisations
- `css/tokens.css` : **tous les paramètres de marque** (couleurs, typos, espacements, boutons, durées d'animation)
- `css/main.css` : composants · `js/site.js` : interactions · `js/consent.js` : cookies · `js/contact.js` : formulaire
- `js/media.config.js` : **seul fichier à modifier pour ajouter les vidéos Google Flow** (déposer les fichiers dans `/media/`)
- `docs/` : stratégie, briefs vidéo (non publiés, exclus via `.assetsignore`)

## Modifier le site
```bash
node tools/build.mjs        # régénère les pages + sitemap.xml
node tools/serve.mjs        # prévisualisation sur http://localhost:8080
```
Après une modification CSS/JS : incrémenter `VERSION` dans `tools/build.mjs` (cache navigateur d'1 an).

## Ajouter une page / un service
Copier une page de `src/pages/`, adapter l'en-tête meta (`path`, `nav`, `crumb`), relancer le build : sitemap et fil d'Ariane suivent. Ajouter le lien dans `src/partials/header.html` et `footer.html`.

## Ajouter une réalisation
Éditer `src/partials/works.html` (bloc `<article class="work">`), images WebP dans `images/realisations/`.

## Déploiement
Voir `docs/REFONTE.md` § Mise en production.
