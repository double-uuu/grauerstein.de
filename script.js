/* Minimales, progressiv verbessertes Skript –
   funktioniert auch ohne JS (Navigation ist dann vollständig sichtbar). */
(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  // Nur auf Mobil initial zuklappen
  function applyMobile() {
    if (window.matchMedia('(max-width: 820px)').matches) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    } else {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  }
  applyMobile();
  window.addEventListener('resize', applyMobile);

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
