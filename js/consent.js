/* =====================================================================
   NUMÉRIQUE & VOUS — consentement cookies (mesure Google Ads)
   Aucun script Google n'est chargé tant que le visiteur n'a pas accepté.
   Choix mémorisé 6 mois. Lien « Gérer mes cookies » (.cookie-manage) pour revenir dessus.
   Logique reprise à l'identique de la version précédente du site (elle fonctionnait).
   ===================================================================== */
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ dataLayer.push(arguments); };

(function(){
  'use strict';
  var STORAGE_KEY = 'nv_cookie_consent';
  var SIX_MONTHS_MS = 1000 * 60 * 60 * 24 * 182;
  var GADS_ID = 'AW-18206550386';
  var injected = false;

  function getStored(){
    try{
      var d = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if(!d || !d.choice || !d.date) return null;
      if(Date.now() - new Date(d.date).getTime() > SIX_MONTHS_MS) return null;
      return d;
    }catch(e){ return null; }
  }
  function store(choice){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify({choice:choice, date:new Date().toISOString()})); }catch(e){} }
  function clearStored(){ try{ localStorage.removeItem(STORAGE_KEY); }catch(e){} }

  function loadGoogleAds(){
    if(injected) return;
    injected = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GADS_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GADS_ID);
    if(typeof window.__nvAdsAfterLoad === 'function') window.__nvAdsAfterLoad();
  }
  window.nvConsentGranted = function(){ var s = getStored(); return !!(s && s.choice === 'granted'); };

  function hideBanner(){ var el = document.getElementById('cookieBanner'); if(el) el.remove(); }
  function buildBanner(){
    if(document.getElementById('cookieBanner')) return;
    var el = document.createElement('div');
    el.className = 'cookie-banner'; el.id = 'cookieBanner';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Gestion des cookies');
    el.innerHTML =
      '<p>Ce site utilise des cookies de mesure publicitaire (Google Ads), uniquement si vous les acceptez.</p>' +
      '<a href="/mentions-legales#cookies" class="cookie-more">En savoir plus</a>' +
      '<div class="cookie-actions">' +
        '<button type="button" class="cookie-btn reject" id="cookieReject">Refuser</button>' +
        '<button type="button" class="cookie-btn accept" id="cookieAccept">Accepter</button>' +
      '</div>';
    document.body.appendChild(el);
    document.getElementById('cookieAccept').addEventListener('click', function(){ store('granted'); loadGoogleAds(); hideBanner(); });
    document.getElementById('cookieReject').addEventListener('click', function(){ store('denied'); hideBanner(); });
  }

  function init(){
    var s = getStored();
    if(s && s.choice === 'granted') loadGoogleAds();
    else if(!s) buildBanner();
  }
  document.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('.cookie-manage');
    if(t){ e.preventDefault(); clearStored(); buildBanner(); }
  });
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
