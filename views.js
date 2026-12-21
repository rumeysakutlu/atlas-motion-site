(function () {
  var names = ['work', 'uygur-atlasi', 'about', 'tools', 'contact'];
  function show(v) {
    if (names.indexOf(v) < 0) v = 'home';
    document.body.dataset.view = v;
    document.querySelectorAll('.nav a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  // runs before the old smooth-scroll handler; the address bar stays clean
  window.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (!a) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    var v = a.getAttribute('href').slice(1);
    if (names.indexOf(v) < 0) v = 'home';
    function go() {
      if (v !== document.body.dataset.view) history.pushState({ view: v }, '');
      show(v);
    }
    // home menu: let the word grow for a moment before the section opens
    if (!a.closest('.menu') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
    a.classList.add('press');
    setTimeout(function () { a.classList.remove('press'); go(); }, 220);
  }, true);
  window.addEventListener('popstate', function (ev) {
    if (ev.state && ev.state.sheet) return;
    show(ev.state && ev.state.view);
  });
  show(history.state && history.state.view);
})();
