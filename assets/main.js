/* Velora Software — shared site script (loaded on every page) */
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lite = document.documentElement.classList.contains('lite');

  /* ---------- mobile menu ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    var closeMenu = function () {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    };
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* ---------- scroll reveal ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var t = e.target;
        t.classList.add('in'); io.unobserve(t);
        /* drop the stagger delay once revealed so hover effects respond instantly */
        if (t.style.transitionDelay) { setTimeout(function () { t.style.transitionDelay = ''; }, 1000); }
      }
    });
  }, { threshold: .12 });

  /* stagger: each child of a [data-stagger] container reveals on its own, in sequence */
  document.querySelectorAll('[data-stagger]').forEach(function (container) {
    Array.prototype.forEach.call(container.children, function (child, i) {
      child.classList.add('reveal');
      if (!reduce) { child.style.transitionDelay = (Math.min(i, 6) * 70) + 'ms'; }
      io.observe(child);
    });
  });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* auto-reveal: animate content blocks that weren't marked up by hand (skips the first, above-the-fold section) */
  var firstSection = document.querySelector('main > section');
  var inFirst = function (el) { return firstSection && firstSection.contains(el); };
  document.querySelectorAll('.feature-matrix, .focus-grid, .software-list, .service-faq, .proof-strip, .case-facts, .business-links').forEach(function (c) {
    if (inFirst(c) || c.hasAttribute('data-stagger') || c.closest('[data-stagger]')) { return; }
    Array.prototype.forEach.call(c.children, function (child, i) {
      if (child.classList.contains('reveal')) { return; }
      child.classList.add('reveal');
      if (!reduce) { child.style.transitionDelay = (Math.min(i, 6) * 60) + 'ms'; }
      io.observe(child);
    });
  });
  document.querySelectorAll('main .sec-head, main .cta-band').forEach(function (el) {
    if (inFirst(el) || el.classList.contains('reveal') || el.closest('.reveal')) { return; }
    el.classList.add('reveal');
    io.observe(el);
  });

  /* scroll progress bar */
  if (!reduce && !lite) {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    var setP = function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(setP); } }, { passive: true });
    setP();
  }

  /* ---------- home hero 3D tilt (desktop pointer only) ---------- */
  var tilt = document.querySelector('.hero-3d');
  var hero = tilt && tilt.closest('.hero');
  if (tilt && hero && !reduce && !lite && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 941px)').matches) {
    var raf = 0, px = 0, py = 0;
    var apply = function () {
      raf = 0;
      tilt.style.setProperty('--ry', (-10 + px * 14).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', (5 - py * 10).toFixed(2) + 'deg');
    };
    hero.addEventListener('pointermove', function (e) {
      var r = tilt.getBoundingClientRect();
      px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width)));
      py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height)));
      tilt.classList.add('tracking');
      if (!raf) { raf = requestAnimationFrame(apply); }
    });
    hero.addEventListener('pointerleave', function () {
      tilt.classList.remove('tracking');
      tilt.style.removeProperty('--ry');
      tilt.style.removeProperty('--rx');
    });
  }

  /* ---------- contact form (Web3Forms) — only present on contact.html ----------
     Get a free access key at https://web3forms.com (just needs your email)
     and paste it below — submissions get emailed straight to that inbox.
     Leave it empty and the form falls back to opening the email app. */
  var sendBtn = document.getElementById('send');
  if (!sendBtn) { return; }

  var WEB3FORMS_ACCESS_KEY = '21dffafe-1061-4831-b7e4-c0cfdf95bb91';
  var EMAIL = 'velorasoftware4@gmail.com';

  sendBtn.addEventListener('click', async function () {
    var btn = this;
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var note = document.getElementById('note');

    if (!v('name') || !v('reply')) {
      note.style.color = '#E0857A';
      note.textContent = 'Add your name and a way to reach you.';
      return;
    }

    var payload = {
      name: v('name'),
      business: v('business'),
      contact: v('reply'),
      needs: document.getElementById('kind').value,
      details: v('msg')
    };

    if (!WEB3FORMS_ACCESS_KEY) {
      var body = 'Name: ' + payload.name + '\nBusiness: ' + payload.business +
                 '\nContact: ' + payload.contact + '\nNeeds: ' + payload.needs +
                 '\n\n' + payload.details;
      note.style.color = '';
      note.textContent = 'Opening your email app…';
      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent('Website request — ' + (payload.business || payload.name)) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    btn.disabled = true;
    var label = btn.textContent;
    btn.textContent = 'Sending…';
    note.style.color = '';
    note.textContent = '';

    try {
      var res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Velora',
          subject: 'Website request — ' + (payload.business || payload.name),
          name: payload.name,
          business: payload.business,
          contact: payload.contact,
          needs: payload.needs,
          message: payload.details,
          botcheck: document.getElementById('botcheck').checked
        })
      });
      var data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'bad status ' + res.status);

      document.querySelector('.form').innerHTML =
        '<div style="border:1px solid var(--gold-dim);border-radius:4px;padding:1.6rem">' +
        '<div class="label">Message sent</div>' +
        '<p style="margin:.7rem 0 0;color:var(--text)">Thanks — we\'ll reply to <strong>' +
        payload.contact.replace(/[<>&]/g, '') + '</strong> with a price and a timeline, usually the same day.</p></div>';
    } catch (err) {
      btn.disabled = false;
      btn.textContent = label;
      note.style.color = '#E0857A';
      note.innerHTML = 'That didn\'t send. Email <a href="mailto:' + EMAIL +
        '" style="color:var(--gold)">' + EMAIL + '</a> or message us on WhatsApp.';
    }
  });
})();
