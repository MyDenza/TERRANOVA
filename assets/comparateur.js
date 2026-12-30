// Comparateur d'échelle — dessine une parcelle et des repères familiers à la même échelle.
// Aucune dépendance. Toutes les dimensions sont en mètres.
(function () {
  'use strict';

  // L'offre réelle : on part toujours de l'hectare, puis on descend.
  var LOTS = [
    { id: 'lha',  label: '1 hectare', w: 100, h: 100,
      note: 'Cent mètres sur cent. À peu près un terrain de football — et de quoi découper vingt-cinq lots de 20 × 20.' },
    { id: 'l750', label: '750 m² (30 × 25)', w: 30, h: 25,
      note: 'De quoi bâtir et garder un vrai jardin derrière.' },
    { id: 'l400', label: '400 m² (20 × 20)', w: 20, h: 20,
      note: 'Le format d\u2019une maison de famille, cour comprise.' }
  ];

  var REPERES = [
    { id: 'maison', label: 'Maison 10 × 12 m', w: 10,  h: 12,  couleur: '#C4603A', anchor: 'tl' },
    { id: 'auto',   label: 'Voiture',          w: 4.5, h: 1.8, couleur: '#10211F', anchor: 'bl' },
    { id: 'lot400', label: 'Lot 20 × 20 m',    w: 20,  h: 20,  couleur: '#4F5B56', anchor: 'br' },
    { id: 'lot750', label: 'Lot 30 × 25 m',    w: 30,  h: 25,  couleur: '#7A6A4F', anchor: 'tr' },
    { id: 'foot',   label: 'Terrain de foot',  w: 105, h: 68,  couleur: '#1D5B7A', anchor: 'c'  }
  ];

  function init(root) {
    var scene   = root.querySelector('[data-scene]');
    var pied    = root.querySelector('[data-pied]');
    var btnsLot = root.querySelectorAll('[data-lot]');
    var btnsRep = root.querySelectorAll('[data-repere]');

    var lotCourant = LOTS[0];
    var actifs = { maison: true };

    function dessine() {
      var box = scene.getBoundingClientRect();
      var cote = Math.min(box.width, box.height) || 480;

      // l'échelle doit contenir la parcelle ET les repères affichés
      var maxDim = Math.max(lotCourant.w, lotCourant.h);
      REPERES.forEach(function (r) {
        if (actifs[r.id]) maxDim = Math.max(maxDim, r.w, r.h);
      });
      var marge = 1.08;
      var px = (cote / (maxDim * marge));          // pixels par mètre

      scene.innerHTML = '';

      var cx = box.width / 2, cy = box.height / 2;
      var lw = lotCourant.w * px, lh = lotCourant.h * px;

      var plot = document.createElement('div');
      plot.className = 'comp__plot';
      plot.style.width  = lw + 'px';
      plot.style.height = lh + 'px';
      plot.style.left   = (cx - lw / 2) + 'px';
      plot.style.top    = (cy - lh / 2) + 'px';
      plot.innerHTML = '<span>' + lotCourant.w + ' × ' + lotCourant.h + ' m</span>';
      scene.appendChild(plot);

      var L = cx - lw / 2, T = cy - lh / 2, pad = Math.min(8, lw * 0.04);

      REPERES.forEach(function (r) {
        if (!actifs[r.id]) return;
        var w = r.w * px, h = r.h * px, x, y;
        if (r.anchor === 'tl')      { x = L + pad;          y = T + pad; }
        else if (r.anchor === 'tr') { x = L + lw - w - pad; y = T + pad; }
        else if (r.anchor === 'bl') { x = L + pad;          y = T + lh - h - pad; }
        else if (r.anchor === 'br') { x = L + lw - w - pad; y = T + lh - h - pad; }
        else                        { x = cx - w / 2;       y = cy - h / 2; }

        var el = document.createElement('div');
        el.className = 'comp__ov';
        el.style.width  = w + 'px';
        el.style.height = h + 'px';
        el.style.left   = x + 'px';
        el.style.top    = y + 'px';
        el.style.borderColor = r.couleur;
        el.style.background  = r.anchor === 'c' ? 'transparent' : 'rgba(255,255,255,.55)';
        if (r.anchor === 'c') el.style.borderStyle = 'dashed';
        el.innerHTML = '<b style="background:' + r.couleur + ';color:#fff">' + r.label + '</b>';
        scene.appendChild(el);
      });

      pied.innerHTML = '<strong>' + lotCourant.label + '</strong> — ' + lotCourant.note +
        ' Tous les repères sont dessinés à la même échelle que la parcelle.';
    }

    btnsLot.forEach(function (b) {
      b.addEventListener('click', function () {
        lotCourant = LOTS.filter(function (l) { return l.id === b.dataset.lot; })[0];
        btnsLot.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        dessine();
      });
    });

    btnsRep.forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.repere;
        actifs[id] = !actifs[id];
        b.setAttribute('aria-checked', String(!!actifs[id]));
        dessine();
      });
    });

    window.addEventListener('resize', dessine);
    dessine();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-comparateur]').forEach(init);
  });
})();
