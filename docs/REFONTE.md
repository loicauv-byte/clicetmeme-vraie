# Refonte Numérique & Vous — synthèse

## 1. Audit de l'existant (site en ligne au 15/12/2026)
- **Technique** : HTML statique sur Cloudflare (Workers Static Assets, `wrangler.jsonc`), polices auto-hébergées, Formspree (`mrevwaed`), Google Ads `AW-18206550386` chargé après consentement, conversion formulaire sur `/merci`. **Conservé** : hébergement, formulaire, consentement, conversion, URL.
- **Faiblesses** : positionnement limité aux artisans, offre « 30 jours de Google Ads offerts » au centre du discours, ton promotionnel (« audit gratuit » partout), emojis comme direction artistique (page À propos), cartes répétitives, image de partage = ancien logo vert, une seule réalisation.
- **Supprimé** : toute mention de l'offre 30 jours / mois offert / budget pris en charge / audit gratuit / 499 €, barre promotionnelle, ancien logo vert, fichiers obsolètes. Vérifié par recherche globale (code, FAQ, métadonnées, données structurées).

## 2. Références analysées
- **Web'up** : forces = titres orientés bénéfice, prix et méthode explicités, outils et IA mis en scène, numérotation des sections. Faiblesses = densité d'informations, grilles de logos d'outils décoratives, promesses « cité par ChatGPT ».
- **Afalence** : forces = hiérarchie nette, contraste fort, formulaire dès le hero, réalisations visuelles. Faiblesses = mur de logos clients et témoignages (inaccessibles à une agence qui se relance), structure de template Webflow assez classique.
- **Retenu** : bénéfice avant technique, méthode visible, transparence prix, sections numérotées éditoriales. **Écarté** : murs de logos, chiffres et témoignages (non disponibles, donc non inventés).

## 3. Positionnement
Agence digitale indépendante : création et refonte de sites = cœur ; Google Ads = expertise complémentaire ; IA = outil de méthode, pas une offre vendue. Cible élargie (entrepreneurs, commerçants, professions libérales, TPE-PME). Différenciation : interlocuteur unique, transparence, honnêteté (concepts identifiés, aucune promesse invérifiable). Signature : « Du premier regard au premier client. »

## 4. Direction artistique
- Palette : encre `#16112e` (héritée du bleu nuit NV), papier ivoire `#f5f2ec`, un seul accent « signal » `#6b3ff2` / `#b7a4ff` sur sombre. Pas de dégradés violet-bleu.
- Typographie : Archivo (titres, serré), Inter (texte), **Instrument Serif Italic** pour l'esperluette et les mots « humains ».
- Signature : l'esperluette italique, tracée (hero, CTA final, fond de pages, wordmark, bandeau défilant).
- Filets fins plutôt que cartes, compositions asymétriques sur grille 12 colonnes, alternance clair / immersif.
- Aucune photo ni identité personnelle dans les contenus (demande explicite) : remplacées par une composition typographique.

## 5. Arborescence
`/` · `/creation-site-internet` · `/refonte-site-internet` (nouvelle) · `/google-ads` · `/realisations` (nouvelle) · `/a-propos` · `/contact` · `/merci` (noindex) · `/mentions-legales` · `404.html`.
URL historiques conservées → aucune redirection nécessaire. Ancre `/#realisation` conservée.
Futurs services (e-commerce, SEO local, landing pages, maintenance, IA/automatisation, ressources) : **non publiés** tant que l'offre n'est pas réelle ; ajout = copier une page de `src/pages/`.

## 6. Tests effectués (local, `tools/serve.mjs`)
| Page | Mobile perf / a11y / BP / SEO | Ordinateur |
|---|---|---|
| Accueil | 97 / 91 / 100 / 100 | 100 / 96 / 100 / 100 |
| Création | 98 / 90 / 100 / 100 | 100 / 96 / 100 / 100 |
| Refonte | 98 / 94 / 100 / 100 | 100 / 100 / 100 / 100 |
| Contact | 98 / 95 / 100 / 100 | 100 / 100 / 100 / 100 |

Lighthouse 12, mesures **avant** deux corrections d'accessibilité (nom du bouton menu sur mobile, contraste en-tête sombre) — non remesurées depuis. CLS = 0 partout. Écart d'accessibilité restant volontaire : les mots du manifeste sont atténués tant qu'on ne les a pas lus (désactivé si « réduire les animations »). Serveur local sans compression : les performances réelles sur Cloudflare devraient être égales ou meilleures (non mesuré).

Formulaire : succès simulé → redirection `/merci` ; erreur 422 et coupure réseau → message d'erreur, saisie conservée ; champs requis signalés ; `/merci` visité directement n'affiche pas de faux message de confirmation. **Aucun envoi réel effectué** (endpoint Formspree vérifié actif : 405 en GET).
Pages, liens internes et ressources : 0 lien cassé, 0 erreur console, aucun débordement horizontal (390 px et 1440 px).

## 7. Mise en production (Cloudflare)
1. Copier le contenu de ce dossier dans votre projet local (garder votre `wrangler.jsonc`, non fourni ici).
2. Dans `wrangler.jsonc`, section `assets`, ajouter `"not_found_handling": "404-page"` pour servir la page 404.
3. Prévisualiser : `npx wrangler dev`, tester toutes les pages.
4. Envoyer **un vrai message test** depuis `/contact` et vérifier sa réception dans `numeriquevous@gmail.com`.
5. Déployer : `npx wrangler deploy`.
6. Après déploiement : soumettre `sitemap.xml` dans Google Search Console ; contrôler l'aperçu de partage (og-image) ; dans Google Ads, vérifier que la conversion « formulaire » remonte toujours.
7. Retour arrière : `git checkout avant-refonte` (état exact du site avant refonte).

## 8. Limites et points à valider par vous
- **FAQ** : réponses « modifications après livraison », « page d'atterrissage », hébergement — formulées prudemment, à confirmer selon ce que vous livrez réellement.
- **Concept dépannage** : anonymisé sur numeriquevous.fr (nom, logo, numéros remplacés, photos floutées, lien retiré). La maquette en ligne `auto-lagoubran-maquette.netlify.app` porte toujours le vrai nom : à anonymiser ou dépublier de votre côté.
- **Mentions légales** : nom, adresse et SIRET de l'éditeur restent obligatoires (LCEN). Pour ne pas exposer votre adresse personnelle : domiciliation d'entreprise.
- **robots.txt Cloudflare** : le bloc géré par Cloudflare bloque les robots d'entraînement IA (choix défendable). Les robots de recherche IA (ex. OAI-SearchBot, PerplexityBot) ne sont pas bloqués. `llms.txt` fourni ; aucune garantie de citation par les IA.
- Pas de Content-Security-Policy (risque de casser le suivi Google Ads) : en-têtes de sécurité de base dans `_headers`.
- Favicon NV conservé.
