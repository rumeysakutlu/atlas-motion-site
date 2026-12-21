// Sends the contact form without leaving the page.
(function () {
  var form = document.getElementById('contact-form');
  if (!form || !window.fetch) return;
  var button = form.querySelector('button'), status = form.querySelector('.status');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.success) throw new Error(r.message);
        form.reset();
        status.textContent = 'Thank you, your message has been sent.';
      })
      .catch(function () { status.textContent = 'Your message could not be sent. Please try again in a moment.'; })
      .then(function () { button.disabled = false; });
  });
})();
