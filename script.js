(function () {
    /* ===== CONTACT FORM SETUP (pick ONE) =====
       A) FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx'          (free account at formspree.io)
          FORM_ENDPOINT = 'https://formsubmit.co/ajax/YOUR_EMAIL'   (no signup, confirm once by email)
       B) FALLBACK_EMAIL = 'you@example.com'  -> opens the visitor's email app with the message filled in.
       Leave both empty and the form honestly says it is not connected. */
    var FORM_ENDPOINT = 'https://formspree.io/f/meagbbjj';
    var FALLBACK_EMAIL = '';

    var header = document.querySelector('.header');
    var burger = document.querySelector('.burger');
    var menu = document.getElementById('menu');
    var inner = document.body.classList.contains('inner');

    function onScroll() { header.classList.toggle('solid', inner || window.scrollY > 40); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    function setMenu(open) {
        menu.classList.toggle('open', open);
        header.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', open);
        burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.style.overflow = open ? 'hidden' : '';
        onScroll();
    }
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

    /* reveal on scroll */
    var els = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (en) {
            en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
        }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
        els.forEach(function (el) { io.observe(el); });
    } else { els.forEach(function (el) { el.classList.add('in'); }); }


    /* ===== v7 motion (all optional, skipped for reduced-motion) ===== */
    var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    var bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    var up = document.createElement('button'); up.className = 'totop'; up.type = 'button'; up.setAttribute('aria-label', 'Back to top'); up.innerHTML = '&uarr;'; document.body.appendChild(up);
    up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }); });
    function onProgress() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
        up.classList.toggle('show', window.scrollY > 600);
    }
    window.addEventListener('scroll', onProgress, { passive: true }); onProgress();
    if (!rm) {
        /* stagger siblings that reveal together */
        var seen = new Map();
        els.forEach(function (el) {
            var p = el.parentNode, n = seen.get(p) || 0; seen.set(p, n + 1);
            if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', Math.min(n, 5) * 0.09 + 's');
        });
    }
    if (fine && !rm) {
        /* buttons lean slightly toward the pointer */
        document.querySelectorAll('.btn').forEach(function (b) {
            b.addEventListener('mousemove', function (e) {
                var r = b.getBoundingClientRect();
                b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px');
                b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + 'px');
            });
            b.addEventListener('mouseleave', function () { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
        });
        /* cards tilt a little */
        document.querySelectorAll('.ex, .way, .trip').forEach(function (c) {
            c.classList.add('tilt');
            c.addEventListener('mousemove', function (e) {
                var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
                c.classList.add('moving');
                c.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
                c.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
                c.style.setProperty('--lift', '-6px');
            });
            c.addEventListener('mouseleave', function () {
                c.classList.remove('moving');
                c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--lift', '0px');
            });
        });
    }

    /* contact form */
    var form = document.getElementById('form');
    if (!form) return;
    var note = document.getElementById('note');

    /* contact?type=join pre-selects what the visitor wants (ask, join, invite, idea, hello) */
    try {
        var TYPES = { ask: 'Ask about your next trip', join: 'Join one of your trips', invite: 'Invite you on my trip', idea: 'Share a trip idea', hello: 'Just say hello' };
        var tp = new URLSearchParams(location.search).get('type');
        if (tp && TYPES[tp] && form.intent) form.intent.value = TYPES[tp];
    } catch (e) {}

    /* contact?place=Goa pre-selects the place. Places that are not in the list
       (the map game has more places than the form) go into the message instead. */
    try {
        var q = new URLSearchParams(location.search).get('place');
        if (q) {
            var opts = Array.prototype.map.call(form.destination.options, function (o) { return o.text; });
            if (opts.indexOf(q) > -1) {
                form.destination.value = q;
            } else {
                if (opts.indexOf('Somewhere else') > -1) form.destination.value = 'Somewhere else';
                if (!form.message.value) form.message.value = 'I would love to talk about ' + q + '. ';
            }
        }
    } catch (e) {}

    function say(cls, msg) { note.className = 'form-note ' + cls; note.textContent = msg; }
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.name.value.trim() || !form.email.validity.valid || !form.message.value.trim()) {
            say('err', 'Please fill in your name, a valid email and your message.'); return;
        }
        if (form._gotcha.value) return;
        if (!FORM_ENDPOINT) {
            if (FALLBACK_EMAIL) {
                var body = 'Name: ' + form.name.value + '\nEmail: ' + form.email.value +
                    '\nPlace: ' + (form.destination.value || '-') + '\nTravel month: ' + (form.date.value || '-') + '\n\n' + form.message.value;
                location.href = 'mailto:' + FALLBACK_EMAIL + '?subject=' + encodeURIComponent('Travel Time: message from ' + form.name.value) + '&body=' + encodeURIComponent(body);
                say('ok', 'Opening your email app with your message ready. Just press Send there.');
                return;
            }
            say('err', 'This form is not connected to an inbox yet, so your message was not sent. Please use the portfolio contact page instead.');
            return;
        }
        var btn = form.querySelector('button'); btn.disabled = true;
        fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
            .then(function (r) { if (!r.ok) throw 0; form.reset(); say('ok', 'Thank you! Your message is on its way. I will reply soon.'); })
            .catch(function () { say('err', 'Something went wrong. Please try again in a moment.'); })
            .then(function () { btn.disabled = false; });
    });
})();
