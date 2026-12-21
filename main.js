// Header gets a solid background once the page is scrolled.
(function () {
  var bar = document.getElementById('bar');
  function onScroll() { bar.classList.toggle('solid', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // In-page links scroll without leaving "#top", "#work" ... in the address bar.
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var id = a.getAttribute('href').slice(1);
    var target = id && id !== 'top' ? document.getElementById(id) : null;
    if (id && id !== 'top' && !target) return;
    ev.preventDefault();
    if (target) {
      target.scrollIntoView();
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
    }
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });

  // Work cards open a detail view. The address stays the same; "back" closes it.
  if (history.state && history.state.sheet) history.replaceState(null, '');
  document.querySelectorAll('[data-open]').forEach(function (card) {
    var sheet = document.getElementById(card.getAttribute('data-open'));
    card.addEventListener('click', function () {
      if (sheet.open || !sheet.showModal) return;
      sheet.showModal();
      sheet.scrollTop = 0;
      // The short clips under the film play like GIFs while they are on screen.
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
        sheet.loops = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            var v = e.target;
            if (e.isIntersecting && sheet.open) { v.muted = true; var p = v.play(); if (p) p.catch(function () {}); }
            else v.pause();
          });
        }, { root: sheet, rootMargin: '120px 0px' });
        sheet.querySelectorAll('.loop').forEach(function (v) { sheet.loops.observe(v); });
      }
      document.documentElement.classList.add('locked');
      history.pushState({ sheet: sheet.id }, '');
    });
  });
  document.querySelectorAll('.sheet').forEach(function (sheet) {
    sheet.querySelector('.close').addEventListener('click', function () { sheet.close(); });
    // A click on the dimmed area around the panel closes it.
    sheet.addEventListener('click', function (ev) { if (ev.target === sheet) sheet.close(); });
    sheet.addEventListener('close', function () {
      if (sheet.loops) sheet.loops.disconnect();
      sheet.querySelectorAll('video').forEach(function (v) { v.pause(); });
      document.documentElement.classList.remove('locked');
      if (history.state && history.state.sheet) history.back();
    });
  });
  window.addEventListener('popstate', function () {
    document.querySelectorAll('.sheet[open]').forEach(function (s) { s.close(); });
  });

  // Footer year.
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Reveal on scroll (skipped when the visitor prefers reduced motion).
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.card, .about-grid, .tool-grid, .channel h2, .channel .lead, .channel .cta, .contact h2, .contact .lead, .contact .cta');
  if (reduce || !('IntersectionObserver' in window)) return;

  targets.forEach(function (el) { el.classList.add('rv'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
