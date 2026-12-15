/* =====================================================================
   NUMÉRIQUE & VOUS — formulaire de contact
   Envoi réel vers Formspree (endpoint existant du site). Aucune réussite
   n'est affichée tant que Formspree n'a pas confirmé la réception (HTTP 2xx).
   Sans JavaScript, le formulaire s'envoie normalement (POST classique).
   ===================================================================== */
(function(){
  'use strict';
  var form = document.getElementById('contact-form');
  if(!form) return;
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('button[type=submit]');
  var btnLabel = btn.querySelector('.lbl');
  var initialLabel = btnLabel.textContent;

  // Pré-sélection du type de projet via l'URL : /contact?projet=refonte
  var pre = new URLSearchParams(location.search).get('projet');
  if(pre){ var r = form.querySelector('input[name="type_projet"][data-key="' + pre + '"]'); if(r) r.checked = true; }

  var messages = {
    valueMissing: 'Ce champ est nécessaire pour vous répondre.',
    radio: 'Choisissez le type de projet le plus proche.',
    typeMismatch: 'Le format ne semble pas correct.',
    patternMismatch: 'Le format ne semble pas correct.',
    tooShort: 'Quelques mots de plus nous aideront à comprendre votre besoin.'
  };
  function check(el){
    var field = el.closest('.field'); if(!field) return true;
    var err = field.querySelector('.err');
    var ok = el.checkValidity();
    field.classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    if(!ok && err){
      var k = Object.keys(messages).filter(function(key){ return el.validity[key]; })[0];
      err.textContent = el.type === 'radio' ? messages.radio : (messages[k] || 'Merci de vérifier ce champ.');
    }
    return ok;
  }
  form.querySelectorAll('input:not([type=radio]):not([name=_gotcha]),select,textarea').forEach(function(el){
    el.addEventListener('blur', function(){ if(el.value) check(el); });
    el.addEventListener('input', function(){ if(el.closest('.field.has-error')) check(el); });
  });

  form.querySelectorAll('input[type=radio]').forEach(function(r){
    r.addEventListener('change', function(){ var f = r.closest('.field'); if(f) f.classList.remove('has-error'); });
  });

  function setStatus(type, text){
    status.className = 'form-status' + (type ? ' is-' + type : '');
    status.textContent = text || '';
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var invalid = [];
    form.querySelectorAll('input[required],select[required],textarea[required]').forEach(function(el){ if(!check(el)) invalid.push(el); });
    if(invalid.length){ invalid[0].focus(); setStatus('error', 'Il manque une ou plusieurs informations, signalées en rouge.'); return; }

    btn.disabled = true; btnLabel.textContent = 'Envoi en cours…';
    setStatus('sending', 'Envoi de votre demande…');

    fetch(form.action, { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} })
      .then(function(res){
        if(res.ok){
          try{ sessionStorage.setItem('nv_sent', '1'); }catch(err){}
          window.location.href = '/merci';
          return;
        }
        return res.json().catch(function(){ return {}; }).then(function(data){
          var detail = data && data.errors && data.errors.map(function(x){ return x.message; }).join(' ');
          throw new Error(detail || 'Erreur ' + res.status);
        });
      })
      .catch(function(err){
        btn.disabled = false; btnLabel.textContent = initialLabel;
        var why = /fetch|network|load/i.test(err.message) ? 'connexion interrompue' : err.message;
        setStatus('error', "Votre message n'a pas pu être envoyé (" + why + "). Réessayez, ou écrivez directement à numeriquevous@gmail.com — rien n'a été perdu de votre côté : vos réponses sont toujours dans le formulaire.");
      });
  });
})();
