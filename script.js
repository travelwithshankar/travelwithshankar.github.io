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

    /* contact form */
    var form = document.getElementById('form');
    if (!form) return;
    var note = document.getElementById('note');

    /* contact.html?type=join pre-selects what the visitor wants (ask, join, invite, idea, hello) */
    try {
        var TYPES = { ask: 'Ask about your next trip', join: 'Join one of your trips', invite: 'Invite you on my trip', idea: 'Share a trip idea', hello: 'Just say hello' };
        var tp = new URLSearchParams(location.search).get('type');
        if (tp && TYPES[tp] && form.intent) form.intent.value = TYPES[tp];
    } catch (e) {}

    /* contact.html?place=Goa pre-selects the place. Places that are not in the list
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
