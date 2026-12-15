# Numérique & Vous — contexte pour Claude

## Qui / quoi
- Loïc Auvray, 19 ans, entrepreneur individuel à Ollioules (Var), SIRET 939 882 957 00029. Aussi alternant BTS MCO (Castorama La Garde) et fondateur de Clic & Mémé (aide numérique seniors).
- Numérique & Vous : agence digitale indépendante. Cœur = création et refonte de sites ; Google Ads = expertise complémentaire ; IA = outil de méthode, pas une offre vendue. Cible : entrepreneurs, commerçants, artisans, professions libérales, TPE-PME (Var). Signature : « Du premier regard au premier client. »
- AUCUN PRIX affiché : tout est « sur devis » (le formulaire de contact propose seulement des tranches de budget à partir de « moins de 1 500 € »). Prix réels des sites (info interne) : plus de 1 000 € depuis nov. 2026 ; les anciens 499 € / 199 € sont obsolètes.
- Offre « 30 jours de Google Ads offerts » et mentions « audit gratuit » : RETIRÉES du site depuis la refonte de déc. 2026 (ne pas les remettre sans demande de Loïc). Règles internes Google Ads inchangées : pub achetée au nom du client via contrat de mandat (loi Sapin), refacturée au centime sans marge, gestion et pub sur 2 lignes, facturées d'avance ; sans accord écrit, pub en pause.
- Contact : 06 67 06 21 85, numeriquevous@gmail.com. Formulaire Formspree `mrevwaed` → redirection `/merci`. Google Ads `AW-18206550386` chargé seulement après consentement ; conversion d'appel `conversion_appel`.

## Préférences de travail de Loïc
- Réponses directes, sans flatterie ni remplissage. Challenger ses hypothèses quand c'est justifié. Terminer par des actions concrètes.
- Jamais de faux avis, faux chiffres ou faux clients sur le site. Pas d'avis Google ni de témoignages pour l'instant.
- Ton du site : voix d'agence, « nous » / « vous », jamais « je ». Pas de « notre équipe » (Loïc est seul).
- Aucune photo ni identité personnelle de Loïc dans les contenus.
- Ne pas déployer (push sur `main`) sans son accord explicite.

## Site (ce dépôt)
- Statique HTML/CSS/JS sans framework. Les `.html` de la racine sont GÉNÉRÉS : ne pas les éditer à la main.
  - Sources : `src/pages/*.html` (en-tête `<!--meta {...} -->` : title, description, path, nav, crumb…) et `src/partials/` (layout, header, footer, cta-final, works = réalisations).
  - `node tools/build.mjs` régénère les pages + `sitemap.xml`. Après une modif CSS/JS, incrémenter `VERSION` dans `tools/build.mjs` (cache 1 an).
  - `node tools/serve.mjs` = prévisualisation rapide (localhost:8080) ; `npx wrangler dev` = rendu fidèle Cloudflare (404, `.assetsignore`, `_headers`).
- `css/tokens.css` = tous les paramètres de marque (couleurs, typos, espacements, boutons, durées). `css/main.css` = composants. `js/site.js` = interactions ; `js/consent.js` = cookies / Consent Mode v2 ; `js/contact.js` = formulaire ; `js/media.config.js` = seul fichier à modifier pour ajouter les vidéos Google Flow (fichiers dans `/media/`).
- Pages : `/`, `/creation-site-internet`, `/refonte-site-internet`, `/google-ads`, `/realisations`, `/a-propos`, `/contact`, `/merci` (noindex), `/mentions-legales`, `404.html`. URLs sans `.html`.
- Déploiement : Cloudflare Workers static assets (`wrangler.jsonc`, `not_found_handling: 404-page`), relié au dépôt GitHub `loicauv-byte/clicetmeme-vraie` : tout push sur `main` part en production. Wrangler n'est pas connecté sur le PC de Loïc → déployer par push, pas par `wrangler deploy`.
- `.assetsignore` : ne doit jamais publier `CLAUDE.md`, `analyse/`, `src/`, `tools/`, `docs/`, `README.md`, le zip et le PDF de la racine. Vérifier après tout ajout de fichier interne.
- `google268aba6612602241.html` = vérification Google Search Console : ne pas supprimer.
- Retour arrière : tag `avant-refonte` = site en ligne avant la refonte de déc. 2026.
- Docs internes : `docs/REFONTE.md` (stratégie, tests, points à valider), `docs/BRIEFS-GOOGLE-FLOW.md`.

## Maquette de démonstration (dépannage auto)
- Seule réalisation montrée, présentée comme « Concept de démonstration » pour une entreprise fictive (bloc dans `src/partials/works.html`, bouton « Voir la maquette en ligne »).
- En ligne sur `/demo-depannage/` (noindex via `_headers`). C'est une copie ANONYMISÉE et générée de la maquette Next.js exportée dans `Desktop\site-demo` (qui, elle, porte le vrai nom du garage). Ne pas éditer `demo-depannage/` à la main : modifier `site-demo` puis relancer l'anonymisation (remplacement du nom, logo, téléphones, adresse, SIREN, e-mail, GPS, gérant, avis ; photos floutées ; chemins préfixés `/demo-depannage`). Les payloads RSC (`index.txt`, `self.__next_f`) ont des longueurs en octets à recalculer après remplacement.
- Ne jamais publier le vrai nom du garage, ses numéros, ses photos non floutées ni ses vrais avis clients. La version Netlify `auto-lagoubran-maquette.netlify.app` porte encore le vrai nom : à dépublier.

## Règles de design (refonte déc. 2026)
- Palette (`css/tokens.css`) : encre `#16112e`, nuit `#100c26` (sections sombres), papier ivoire `#f5f2ec` / `#ece7dd`, un seul accent « signal » `#6b3ff2` (sur clair) / `#b7a4ff` (sur sombre). Pas de dégradés violet-bleu. Contrastes WCAG AA.
- Polices auto-hébergées dans `/fonts` : Archivo (titres, serré), Inter (texte), Instrument Serif Italic pour l'esperluette et les mots « humains ».
- Signature : l'esperluette italique tracée (hero, CTA final, fonds de pages, wordmark).
- Filets fins plutôt que cartes, compositions asymétriques sur grille 12 colonnes, alternance clair / sombre, sections numérotées éditoriales.
- Interdits (aspect « généré par IA ») : grilles de cartes blanches arrondies, bordure colorée à gauche des cartes, emojis comme icônes, gros blocs à dégradé, murs de logos, chiffres ou témoignages inventés.
- Animations sobres, désactivées si « réduire les animations ».
- Favicon NV conservé.
