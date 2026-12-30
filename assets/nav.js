// Menu mobile — ouverture / fermeture. Aucune dépendance.
document.addEventListener('DOMContentLoaded', function () {
  var bouton = document.querySelector('[data-burger]');
  var menu = document.querySelector('[data-nav-mobile]');
  if (!bouton || !menu) return;

  bouton.addEventListener('click', function () {
    var ouvert = menu.getAttribute('data-ouvert') === 'true';
    menu.setAttribute('data-ouvert', String(!ouvert));
    bouton.setAttribute('aria-expanded', String(!ouvert));
  });

  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      menu.setAttribute('data-ouvert', 'false');
      bouton.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.getAttribute('data-ouvert') === 'true') {
      menu.setAttribute('data-ouvert', 'false');
      bouton.setAttribute('aria-expanded', 'false');
      bouton.focus();
    }
  });
});
