(function () {
  var names = ['work', 'uygur-atlasi', 'about', 'tools', 'contact'];
  function show(v) {
    if (names.indexOf(v) < 0) v = 'home';
    document.body.dataset.view = v;
    document.querySelectorAll('.nav a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (v === 'home') document.querySelectorAll('.bento video').forEach(function (c) { c.muted = true; var p = c.play(); if (p) p.catch(function () {}); });
  }
  // runs before the old smooth-scroll handler; the address bar stays clean
  window.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (!a) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    var v = a.getAttribute('href').slice(1);
    if (names.indexOf(v) < 0) v = 'home';
    if (v !== document.body.dataset.view) history.pushState({ view: v }, '');
    show(v);
  }, true);
  window.addEventListener('popstate', function (ev) {
    if (ev.state && ev.state.sheet) return;
    show(ev.state && ev.state.view);
  });
  show(history.state && history.state.view);
})();
