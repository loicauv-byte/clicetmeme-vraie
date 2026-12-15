/* =====================================================================
   NUMÉRIQUE & VOUS — comportements partagés (toutes les pages)
   Vanilla JS, sans dépendance. Chaque module se désactive seul
   si son élément n'existe pas sur la page.
   ===================================================================== */
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ dataLayer.push(arguments); };

(function(){
  'use strict';
  var doc = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  doc.classList.add('js');

  /* ---------- Header : état au défilement, masqué en descente ---------- */
  var header = document.querySelector('.site-header');
  var mobileBar = document.querySelector('.mobile-bar');
  var heroEnd = document.querySelector('[data-hero-end]');
  var ctaFinal = document.querySelector('.cta-final');
  var lastY = window.scrollY, ticking = false;
  function onScroll(){
    var y = window.scrollY;
    if(header){
      header.classList.toggle('is-scrolled', y > 24);
      var hide = y > lastY && y > 320 && !document.body.classList.contains('menu-open');
      header.classList.toggle('is-hidden', hide);
    }
    if(mobileBar){
      var limit = heroEnd ? heroEnd.getBoundingClientRect().bottom < 0 : y > 480;
      var nearEnd = ctaFinal ? ctaFinal.getBoundingClientRect().top < window.innerHeight * .8 : false;
      mobileBar.classList.toggle('is-visible', limit && !nearEnd);
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function(){ if(!ticking){ requestAnimationFrame(onScroll); ticking = true; } }, {passive:true});
  onScroll();

  /* ---------- Menu mobile (Échap pour fermer, focus conservé) ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if(toggle && menu){
    var setMenu = function(open){
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.txt').textContent = open ? 'Fermer' : 'Menu';
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if(open){ var first = menu.querySelector('a'); if(first) setTimeout(function(){ first.focus(); }, 300); }
    };
    toggle.addEventListener('click', function(){ setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function(e){ if(e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && menu.classList.contains('is-open')){ setMenu(false); toggle.focus(); }
    });
  }

  /* ---------- Titres découpés en mots (animation d'apparition) ---------- */
  if(!reduced){
    document.querySelectorAll('[data-split]').forEach(function(el){
      var i = 0;
      (function walk(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(n){
          if(n.nodeType === 3){
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function(part){
              if(!part) return;
              if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(part)); return; }
              var w = document.createElement('span'); w.className = 'wl';
              var s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = part;
              w.appendChild(s); frag.appendChild(w);
            });
            n.parentNode.replaceChild(frag, n);
          } else if(n.nodeType === 1 && n.tagName !== 'BR'){ walk(n); }
        });
      })(el);
      if(!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'fade');
    });
  }

  /* ---------- Révélations au défilement ---------- */
  var revealEls = document.querySelectorAll('[data-reveal], [data-inview]');
  if('IntersectionObserver' in window && !reduced){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, {rootMargin:'0px 0px -12% 0px', threshold:.08});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-in'); });
  }

  /* ---------- Expertises : les visuels se « construisent » à l'écran ---------- */
  var xps = document.querySelectorAll('.xp');
  if(xps.length){
    if('IntersectionObserver' in window && !reduced){
      var xio = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting){ setTimeout(function(){ e.target.classList.add('is-built'); }, 450); xio.unobserve(e.target); }
        });
      }, {threshold:.45});
      xps.forEach(function(x){ xio.observe(x); });
    } else { xps.forEach(function(x){ x.classList.add('is-built'); }); }
  }

  /* ---------- Manifeste : les mots s'éclairent avec la lecture ---------- */
  var mani = document.querySelector('[data-words]');
  if(mani && !reduced){
    (function wrap(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType === 3){
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(part){
            if(!part) return;
            if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(part)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if(n.nodeType === 1){ wrap(n); }
      });
    })(mani);
    var words = mani.querySelectorAll('.w');
    var lit = -1;
    var paint = function(){
      var r = mani.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * .82 - r.top) / (r.height + vh * .35);
      var n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
      if(n !== lit){ for(var k = 0; k < words.length; k++) words[k].classList.toggle('on', k < n); lit = n; }
    };
    window.addEventListener('scroll', function(){ requestAnimationFrame(paint); }, {passive:true});
    paint();
  }

  /* ---------- Méthode : ligne de progression et étape active ---------- */
  var steps = document.querySelector('.steps');
  if(steps){
    var bar = steps.querySelector('.progress');
    var items = steps.querySelectorAll('.step');
    var upd = function(){
      var r = steps.getBoundingClientRect(), mid = window.innerHeight * .55;
      var p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      if(bar) bar.style.setProperty('--p', p.toFixed(3));
      items.forEach(function(it){ it.classList.toggle('is-active', it.getBoundingClientRect().top < mid); });
    };
    if(reduced){ if(bar) bar.style.setProperty('--p', 1); items.forEach(function(it){ it.classList.add('is-active'); }); }
    else { window.addEventListener('scroll', function(){ requestAnimationFrame(upd); }, {passive:true}); upd(); }
  }

  /* ---------- Avant / après (input range accessible au clavier) ---------- */
  document.querySelectorAll('.v-compare').forEach(function(c){
    var range = c.querySelector('input[type=range]');
    if(!range) return;
    var set = function(){ c.style.setProperty('--pos', range.value + '%'); };
    range.addEventListener('input', set); set();
  });

  /* ---------- Hero : profondeur au mouvement du curseur (ordinateur uniquement) ---------- */
  var art = document.querySelector('[data-parallax]');
  if(art && finePointer && !reduced){
    var frags = art.querySelectorAll('.frag-inner');
    art.closest('.hero').addEventListener('pointermove', function(e){
      var r = art.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      frags.forEach(function(f, idx){
        var depth = (idx % 3 + 1) * 8;
        f.style.setProperty('--px', (dx * depth).toFixed(1) + 'px');
        f.style.setProperty('--py', (dy * depth).toFixed(1) + 'px');
      });
    });
  }

  /* ---------- Auto-diagnostic (page Refonte) ---------- */
  var diag = document.querySelector('[data-diag]');
  if(diag){
    var boxes = diag.querySelectorAll('input[type=checkbox]');
    var out = document.querySelector('[data-diag-result]');
    var verdicts = JSON.parse(out.getAttribute('data-verdicts'));
    var calc = function(){
      var n = 0; boxes.forEach(function(b){ if(b.checked) n++; });
      out.querySelector('.score b').textContent = n;
      out.querySelector('.meter i').style.setProperty('--w', (n / boxes.length * 100) + '%');
      var v = n === 0 ? verdicts[0] : n <= 2 ? verdicts[1] : n <= 4 ? verdicts[2] : verdicts[3];
      out.querySelector('h3').textContent = v[0];
      out.querySelector('p').textContent = v[1];
    };
    boxes.forEach(function(b){ b.addEventListener('change', calc); });
    calc();
  }

  /* ---------- Suivi des clics « appel » (envoyé à Google Ads uniquement après consentement) ---------- */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if(a) gtag('event', 'conversion_appel', {event_category:'contact'});
  });

  /* ---------- Année du footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
