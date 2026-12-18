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

  // Footer year.
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Reveal on scroll (skipped when the visitor prefers reduced motion).
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.project, .about-grid, .tool-grid, .channel h2, .channel .lead, .channel .cta, .contact h2, .contact .lead, .contact .cta, .more');
  if (reduce || !('IntersectionObserver' in window)) return;

  targets.forEach(function (el) { el.classList.add('rv'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
