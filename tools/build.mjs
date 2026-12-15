#!/usr/bin/env node
/* =====================================================================
   NUMÉRIQUE & VOUS — générateur de pages (zéro dépendance, Node ≥ 18)
   ---------------------------------------------------------------------
   Sources : src/pages/*.html  (contenu de chaque page)
             src/partials/*.html (layout, header, footer, blocs réutilisables)
   Sortie  : fichiers .html à la racine du projet (servis tels quels par
             Cloudflare) + sitemap.xml.
   Usage   : node tools/build.mjs
   ---------------------------------------------------------------------
   En-tête obligatoire de chaque page source (1re ligne) :
   <!--meta {"title":"…","description":"…","path":"/contact","nav":"contact",
             "crumb":"Contact","headerDark":false,"noindex":false,
             "priority":0.8,"scripts":["/js/contact.js"]} -->
   Inclusion d'un bloc : <!--@include cta-final {"ctaTitle":"…"} -->
   ===================================================================== */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.numeriquevous.fr';
const VERSION = '20261215'; // à incrémenter pour forcer le rechargement CSS/JS après modification
const TODAY = new Date().toISOString().slice(0, 10);

const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const partial = (name) => read(`src/partials/${name}.html`);

// Tracé vectoriel de l'esperluette signature (Instrument Serif Italic, licence OFL)
const AMP = 'M223 -9Q162 -9 116.0 17.0Q70 43 44.5 89.0Q19 135 19 196Q19 255 42.5 306.0Q66 357 106.5 394.0Q147 431 198 447Q168 486 168 545Q168 597 191.5 639.0Q215 681 255.5 705.5Q296 730 346 730Q378 730 407.5 719.5Q437 709 456 691Q470 678 466 658L438 512Q435 497 424 497Q412 497 411 514L410 535Q406 618 387.0 652.5Q368 687 325 687Q289 687 260.5 668.0Q232 649 215.0 616.0Q198 583 198 541Q198 482 230 454Q245 456 260 456Q313 456 313 430Q313 406 275 406Q244 406 218 426Q91 387 91 218Q91 126 131.0 74.5Q171 23 241 23Q291 23 331.5 48.0Q372 73 396.0 114.5Q420 156 420 207Q420 285 346 285Q317 285 300.5 273.5Q284 262 284 245Q284 230 294.0 225.0Q304 220 317.0 217.0Q330 214 340.0 206.5Q350 199 350 179Q350 161 337.0 150.5Q324 140 303 140Q276 140 260.0 160.0Q244 180 244 213Q244 250 266.0 277.0Q288 304 325.5 316.0Q363 328 408 320L439 315Q504 305 504 331Q504 343 493.0 348.0Q482 353 468.0 357.5Q454 362 443.0 370.5Q432 379 432 397Q432 414 444.0 425.0Q456 436 478 436Q507 436 523.0 415.5Q539 395 539 361Q539 318 512.0 292.0Q485 266 443 269Q450 246 450 214Q450 150 420.5 99.5Q391 49 340.0 20.0Q289 -9 223 -9Z';

const CTA_DEFAULTS = {
  ctaTitle: 'Parlons de votre <span class="serif">projet.</span>',
  ctaText: 'Quelques minutes pour comprendre votre activité et vos objectifs. Ensuite, une proposition claire et chiffrée — sans engagement, sans relance insistante.',
  ctaButton: 'Présentez-nous votre projet',
  ctaQuery: ''
};

const esc = (s) => String(s).replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;').replace(/"/g, '&quot;');
const fill = (tpl, vars) => tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));

function includes(html) {
  return html.replace(/<!--@include ([\w-]+)(?: (\{[\s\S]*?\}))? -->/g, (m, name, json) => {
    const vars = { ...(name === 'cta-final' ? CTA_DEFAULTS : {}), ...(json ? JSON.parse(json) : {}) };
    return includes(fill(partial(name), vars));
  });
}

const ORG_ID = `${SITE}/#organisation`;
function breadcrumb(meta) {
  if (meta.path === '/') return null;
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: meta.crumb || meta.title, item: SITE + meta.path }
    ]
  };
}

const pages = readdirSync(join(ROOT, 'src/pages')).filter((f) => f.endsWith('.html')).sort();
const sitemap = [];
for (const file of pages) {
  let src = read(`src/pages/${file}`);
  const m = src.match(/^<!--meta (\{[\s\S]*?\}) -->\n?/);
  if (!m) throw new Error(`En-tête meta manquant : ${file}`);
  const meta = JSON.parse(m[1]);
  src = src.slice(m[0].length);

  // Données structurées : celles écrites dans la page + fil d'Ariane automatique
  const schemas = [];
  src = src.replace(/<!--@schema ([\s\S]*?) -->/g, (mm, json) => { schemas.push(JSON.parse(json)); return ''; });
  const bc = meta.noindex ? null : breadcrumb(meta); if (bc) schemas.push(bc);
  const schemaHtml = schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');

  let header = partial('header').replace('{{headerClass}}', meta.headerDark ? ' header-dark' : '');
  if (meta.nav) header = header.replaceAll(`data-nav="${meta.nav}"`, `data-nav="${meta.nav}" aria-current="page"`);

  const url = SITE + (meta.path === '/' ? '/' : meta.path);
  const slug = meta.path === '/' ? 'accueil' : meta.path.slice(1);
  const scripts = (meta.scripts || []).map((s) => `<script src="${s}?v=${VERSION}" defer></script>`).join('\n');

  let html = fill(partial('layout'), {
    title: esc(meta.title), description: esc(meta.description), ogTitle: esc(meta.ogTitle || meta.title),
    url, slug, v: VERSION, robots: meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    schema: schemaHtml, header, footer: partial('footer'), scripts, content: includes(src)
  });
  html = html.replaceAll('{{AMP}}', AMP);
  const left = html.match(/\{\{\w+\}\}/g); if (left) throw new Error(`Variables non remplacées dans ${file} : ${left.join(', ')}`);

  const out = meta.output || (meta.path === '/' ? 'index.html' : `${meta.path.slice(1)}.html`);
  writeFileSync(join(ROOT, out), html);
  if (!meta.noindex && !meta.nositemap) sitemap.push({ loc: url, priority: meta.priority ?? 0.7 });
  console.log(`✓ ${out}`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.sort((a, b) => b.priority - a.priority).map((u) => `  <url><loc>${u.loc}</loc><lastmod>${TODAY}</lastmod><priority>${u.priority.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ROOT, 'sitemap.xml'), xml);
console.log(`✓ sitemap.xml (${sitemap.length} URL)`);
