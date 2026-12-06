/* ==========================================================================
   PORTAIL DE PRÉSENTATION — BASCULE DES MODÈLES & FORMATS D'ÉCRAN
   ========================================================================== */

(function () {
  'use strict';

  var models = {
    m1: {
      url: 'modele-1-patrimoine.html',
      title: 'Modèle 1 — Chronique Patrimoniale',
      desc: 'Éditorial classique et solennel : Hero institutionnel encadré, 3 cartes verticales sobres, galerie accessible et lettre parchemin.'
    },
    m2: {
      url: 'modele-2-diplomatique.html',
      title: 'Modèle 2 — Salon Diplomatique',
      desc: 'Split-screen architectural 50/50, sphère de méridiens WebGL discrète, explorateur des 3 vocations par onglets (<= 5 couleurs par vue).'
    },
    m3: {
      url: 'modele-3-galerie.html',
      title: 'Modèle 3 — Domaine & Art de Vivre',
      desc: 'Hero panoramique avec en-tête translucide, chapitres illustrés estampillés des sceaux de cire, WebGL doux et vitrine interactive du Comptoir.'
    },
    m4: {
      url: 'modele-4-club-prive.html',
      title: 'Modèle 4 — Club Privé d\'Exception (Inspirations Clubs)',
      desc: 'Synthèse Lansdowne Club, Royal Automobile Club & Phyllis Court : menu latéral translucide persistant, titres cinétiques opposés au scroll, cadres inversibles au survol, texte vertical 90°, accordéon d\'images et FAQ sobre.'
    }
  };

  var iframe = document.getElementById('pres-preview-iframe');
  var shell = document.getElementById('pres-viewport-shell');
  var titleEl = document.getElementById('pres-active-title');
  var descEl = document.getElementById('pres-active-desc');
  var openLink = document.getElementById('pres-open-direct');

  var modelBtns = document.querySelectorAll('[data-select-model]');
  var vpBtns = document.querySelectorAll('[data-select-viewport]');

  var selectModel = function (key) {
    var cfg = models[key];
    if (!cfg || !iframe) return;

    iframe.src = cfg.url;
    iframe.title = 'Aperçu interactif : ' + cfg.title;
    if (titleEl) titleEl.textContent = cfg.title;
    if (descEl) descEl.textContent = cfg.desc;
    if (openLink) openLink.href = cfg.url;

    modelBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-select-model') === key));
    });
  };

  var selectViewport = function (vp) {
    if (!shell) return;
    shell.classList.remove('is-desktop', 'is-tablet', 'is-mobile');
    shell.classList.add('is-' + vp);

    vpBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-select-viewport') === vp));
    });
  };

  modelBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectModel(btn.getAttribute('data-select-model'));
      var stage = document.getElementById('apercu-interactif');
      if (stage && btn.hasAttribute('data-scroll-stage')) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  vpBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectViewport(btn.getAttribute('data-select-viewport'));
    });
  });
})();
