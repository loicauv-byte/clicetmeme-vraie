/* =====================================================================
   NUMÉRIQUE & VOUS — composant média réutilisable
   Usage HTML : <div class="media-slot" data-media="hero" data-ratio="hero">
                  <div class="media-art">…composition graphique…</div>
                </div>
   - Lit window.NV_MEDIA[slot] (voir media.config.js).
   - Vidéo chargée seulement à l'approche de l'écran, muette, en boucle, inline.
   - Si « réduire les animations » ou « économie de données » : poster seul.
   - Lecture mise en pause hors écran ; bouton pause/lecture accessible.
   ===================================================================== */
(function(){
  'use strict';
  var cfg = window.NV_MEDIA || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var small = window.matchMedia('(max-width: 760px)').matches;

  document.querySelectorAll('.media-slot[data-media]').forEach(function(slot){
    var m = cfg[slot.getAttribute('data-media')];
    if(!m) return;
    var hasVideo = !!(m.mp4 || m.webm);

    if(m.poster && (!hasVideo || reduced || saveData)){
      var img = new Image();
      img.className = 'media-poster'; img.alt = m.label || ''; img.decoding = 'async'; img.loading = 'lazy';
      img.src = m.poster;
      slot.appendChild(img); slot.classList.add('has-poster');
      var art = slot.querySelector('.media-art'); if(art) art.setAttribute('aria-hidden', 'true');
      return;
    }
    if(!hasVideo || reduced || saveData) return;

    var load = function(){
      var v = document.createElement('video');
      v.className = 'media-video';
      v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('preload', 'metadata');
      if(m.poster) v.poster = m.poster;
      if(m.label){ v.setAttribute('aria-label', m.label); } else { v.setAttribute('aria-hidden', 'true'); }
      var src = small && m.mp4Mobile ? m.mp4Mobile : null;
      if(src){ add(v, src, 'video/mp4'); }
      else { if(m.webm) add(v, m.webm, 'video/webm'); if(m.mp4) add(v, m.mp4, 'video/mp4'); }
      v.addEventListener('canplay', function(){ v.classList.add('is-ready'); }, {once:true});
      slot.appendChild(v); slot.classList.add('has-video');

      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'media-toggle'; btn.setAttribute('aria-label', 'Mettre la vidéo en pause');
      btn.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10"/><rect x="8" y="2" width="3" height="10"/></svg>';
      var userPaused = false;
      btn.addEventListener('click', function(){
        userPaused = !v.paused;
        if(v.paused){ v.play(); } else { v.pause(); }
        btn.setAttribute('aria-label', v.paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause');
        btn.innerHTML = v.paused ? '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 2l9 5-9 5z"/></svg>' : '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10"/><rect x="8" y="2" width="3" height="10"/></svg>';
      });
      slot.appendChild(btn);

      new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting && !userPaused){ var p = v.play(); if(p && p.catch) p.catch(function(){}); }
          else if(!e.isIntersecting){ v.pause(); }
        });
      }, {threshold:.15}).observe(slot);
    };
    function add(v, src, type){ var s = document.createElement('source'); s.src = src; s.type = type; v.appendChild(s); }

    if('IntersectionObserver' in window){
      var io = new IntersectionObserver(function(es){
        if(es[0].isIntersecting){ io.disconnect(); load(); }
      }, {rootMargin:'300px 0px'});
      io.observe(slot);
    } else { load(); }
  });
})();
