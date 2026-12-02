/* Take a Round: India travel passport game */
(function () {
    var svg = document.getElementById('map'); if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    function X(lo) { return +((lo - 67) * 19.5).toFixed(1); }
    function Y(la) { return +((37.5 - la) * 19.5).toFixed(1); }
    var OUT = [[74,37],[77,35.5],[79,34.5],[78.5,32.5],[80,30.5],[81,30],[84,28.5],[88,27.5],[89,26.8],[92,27.8],[95,28.5],[97,28],[96,27],[95,26],[94,24.5],[93,22.5],[92.5,24],[91.5,25],[89.8,25.3],[89,22],[87,21.5],[85,19.5],[82,16.5],[80.3,15],[80,13],[79.8,10.5],[78,8.3],[77.5,8],[76.3,9.5],[75,12.5],[74.5,15],[73.5,17.5],[72.8,20],[72.5,21.5],[70.5,20.8],[69,22.3],[70,23.2],[68.5,23.5],[70.5,24.3],[71,25.5],[70,27.5],[71.5,28],[72.5,31],[74.5,32.5],[74,34]];

    /* name, state, lon, lat, what it is known for, best time, island */
    var RAW = [
        ['Srinagar', 'Jammu & Kashmir', 74.8, 34.1, 'Dal Lake shikaras, Mughal gardens and snow-framed valleys.', 'Apr–Oct'],
        ['Leh', 'Ladakh', 77.6, 34.2, 'A high-altitude desert with monasteries and the bluest lakes.', 'Jun–Sep'],
        ['Amritsar', 'Punjab', 74.9, 31.6, 'The Golden Temple, free langar meals and the Wagah border ceremony.', 'Oct–Mar'],
        ['Shimla', 'Himachal Pradesh', 77.2, 31.1, 'A colonial hill town with a ridge, pine forests and a toy train.', 'Mar–Jun, Dec–Jan'],
        ['Manali', 'Himachal Pradesh', 77.2, 32.2, 'Snow, pine forests and adventure sports in the Himalayas.', 'Mar–Jun, Dec–Feb'],
        ['Rishikesh', 'Uttarakhand', 78.3, 30.1, 'Ganga aarti, river rafting and yoga by the foothills.', 'Sep–Nov, Feb–May'],
        ['Delhi', 'Delhi', 77.2, 28.6, 'Mughal monuments, old-city street food and India Gate.', 'Oct–Mar'],
        ['Agra', 'Uttar Pradesh', 78.0, 27.2, 'Home of the Taj Mahal and Mughal-era forts.', 'Oct–Mar'],
        ['Lucknow', 'Uttar Pradesh', 80.9, 26.8, 'Nawabi food, kebabs, chikankari and grand imambaras.', 'Oct–Mar'],
        ['Jaipur', 'Rajasthan', 75.8, 26.9, 'The Pink City: forts, palaces, bazaars and block-print shops.', 'Oct–Mar'],
        ['Jodhpur', 'Rajasthan', 73.0, 26.3, 'The Blue City, guarded by the mighty Mehrangarh Fort.', 'Oct–Mar'],
        ['Jaisalmer', 'Rajasthan', 70.9, 26.9, 'A golden sandstone fort, desert dunes and camel safaris.', 'Nov–Feb'],
        ['Udaipur', 'Rajasthan', 73.7, 24.6, 'The City of Lakes, with palaces and sunset boat rides.', 'Oct–Mar'],
        ['Varanasi', 'Uttar Pradesh', 83.0, 25.3, 'Ghats on the Ganga and one of the oldest living cities.', 'Oct–Mar'],
        ['Bodh Gaya', 'Bihar', 85.0, 24.7, 'Where the Buddha attained enlightenment under the Bodhi tree.', 'Oct–Mar'],
        ['Khajuraho', 'Madhya Pradesh', 79.9, 24.9, 'Temples covered in detailed sculpture, a UNESCO World Heritage Site.', 'Oct–Mar'],
        ['Kutch', 'Gujarat', 70.0, 23.6, 'The white salt desert of the Rann, glowing under the full moon.', 'Nov–Feb'],
        ['Mumbai', 'Maharashtra', 72.9, 19.1, 'The Gateway of India, Marine Drive and endless street food.', 'Nov–Feb'],
        ['Goa', 'Goa', 74.0, 15.5, 'Beaches, a relaxed mood, seafood and Portuguese-era churches.', 'Nov–Feb'],
        ['Hyderabad', 'Telangana', 78.5, 17.4, 'Charminar, Golconda Fort and the famous dum biryani.', 'Oct–Feb'],
        ['Hampi', 'Karnataka', 76.5, 15.3, 'Boulder-strewn ruins of the Vijayanagara empire.', 'Oct–Feb'],
        ['Chennai', 'Tamil Nadu', 80.3, 13.1, 'Marina Beach, Dravidian temples and filter coffee.', 'Nov–Feb'],
        ['Kerala', 'Kerala', 76.3, 9.9, 'Calm backwaters, houseboats and lush green landscapes.', 'Sep–Mar'],
        ['Puri', 'Odisha', 85.8, 19.8, 'The Jagannath Temple, a long beach and the Rath Yatra.', 'Oct–Feb'],
        ['Kolkata', 'West Bengal', 88.4, 22.6, 'Howrah Bridge, sweets, book streets and Durga Puja.', 'Oct–Mar'],
        ['Gangtok', 'Sikkim', 88.6, 27.3, 'Monasteries and views of Kanchenjunga, the third highest peak.', 'Mar–May, Oct–Nov'],
        ['Guwahati', 'Assam', 91.7, 26.1, 'The Brahmaputra, Kamakhya Temple and Assam tea.', 'Oct–Apr'],
        ['Shillong', 'Meghalaya', 91.9, 25.6, 'Hill capital near living root bridges, waterfalls and some of the wettest places on Earth.', 'Oct–May'],
        ['Tawang', 'Arunachal Pradesh', 91.9, 27.6, 'A huge hilltop monastery and high mountain passes.', 'Mar–Oct'],
        ['Kohima', 'Nagaland', 94.1, 25.7, 'The Hornbill Festival and Naga village traditions.', 'Oct–Dec'],
        ['Port Blair', 'Andaman & Nicobar', 92.7, 11.7, 'Clear water, coral reefs, snorkelling and Cellular Jail.', 'Nov–Apr', 1]
    ];
    var PL = RAW.map(function (r) { return { n: r[0], st: r[1], lo: r[2], la: r[3], k: r[4], b: r[5], isl: !!r[6], x: X(r[2]), y: Y(r[3]) }; });
    var BY = {}; PL.forEach(function (p) { BY[p.n] = p; });

    function el(n, at, p) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); if (p) p.appendChild(e); return e; }
    function km(a, b) {
        var R = 6371, r = Math.PI / 180, dLa = (b.la - a.la) * r, dLo = (b.lo - a.lo) * r;
        var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
        return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    }
    function hrs(h) { return h < 1.5 ? '~' + Math.round(h * 60) + ' min' : '~' + Math.round(h) + ' h'; }
    function num(n) { return Math.round(n / 10) * 10 + ''; }

    /* map */
    el('text', { x: 18, y: 470, class: 'sea' }, svg).textContent = 'Arabian Sea';
    el('text', { x: 360, y: 500, class: 'sea' }, svg).textContent = 'Bay of Bengal';
    el('polygon', { points: OUT.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '), class: 'land' }, svg);
    var trail = el('g', {}, svg), pins = el('g', {}, svg), fx = el('g', {}, svg);

    /* vehicles */
    var veh = el('g', { class: 'veh', 'aria-hidden': 'true' }, svg);
    var plane = el('g', { class: 'pl-g' }, veh);
    el('path', { class: 'pl', d: 'M16 0 L4 -3 L-2 -13 L-6 -13 L-3 -3 L-10 -3 L-12 -7 L-15 -7 L-13 0 L-15 7 L-12 7 L-10 3 L-3 3 L-6 13 L-2 13 L4 3 Z' }, plane);
    var train = el('g', { class: 'tr' }, veh);
    el('rect', { x: -26, y: -4.5, width: 11, height: 9, rx: 2 }, train);
    el('rect', { x: -13, y: -4.5, width: 11, height: 9, rx: 2 }, train);
    el('rect', { x: 0, y: -5, width: 14, height: 10, rx: 3, class: 'eng' }, train);
    el('rect', { x: 8, y: -3, width: 4, height: 3, rx: 1, class: 'win' }, train);

    var cur = BY['Jaipur'], flying = false, mode = 'auto';
    var done = {};
    try { done = JSON.parse(localStorage.getItem('tt_visited2') || '{}') || {}; } catch (e) { done = {}; }
    function save() { try { localStorage.setItem('tt_visited2', JSON.stringify(done)); } catch (e) {} }
    function put(x, y, a, s, type) {
        plane.style.display = type === 'plane' ? '' : 'none';
        train.style.display = type === 'train' ? '' : 'none';
        veh.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + (s || 1) + ')');
    }
    put(cur.x, cur.y, -20, 1, 'plane');

    var fromS = document.getElementById('from'), toS = document.getElementById('to'),
        info = document.getElementById('info'), hint = document.getElementById('hint'),
        cntEl = document.getElementById('cnt'), totEl = document.getElementById('tot'),
        barEl = document.getElementById('bar'), chips = document.getElementById('chips'),
        goBtn = document.getElementById('go');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* pins */
    PL.forEach(function (p) {
        var g = el('g', { class: 'pin', tabindex: 0, role: 'button', 'aria-label': 'Travel to ' + p.n + ', ' + p.st }, pins);
        el('circle', { cx: p.x, cy: p.y, r: 18, class: 'hit' }, g);
        el('circle', { cx: p.x, cy: p.y, r: 13, class: 'pulse' }, g);
        el('circle', { cx: p.x, cy: p.y, r: 6.5, class: 'dot' }, g);
        var left = p.x > 380;
        el('text', { x: p.x + (left ? -11 : 11), y: p.y + 5, 'text-anchor': left ? 'end' : 'start', class: 'lbl' }, g).textContent = p.n;
        g.addEventListener('click', function () { go(cur, p); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(cur, p); } });
        p.node = g;
    });

    /* planner selects */
    var sorted = PL.slice().sort(function (a, b) { return a.n < b.n ? -1 : 1; });
    sorted.forEach(function (p) {
        [fromS, toS].forEach(function (s) { var o = document.createElement('option'); o.value = p.n; o.textContent = p.n + ' (' + p.st + ')'; s.appendChild(o); });
    });
    fromS.value = cur.n; toS.value = 'Goa';
    totEl.textContent = PL.length;

    document.querySelectorAll('.modes button').forEach(function (b) {
        b.addEventListener('click', function () {
            mode = b.getAttribute('data-m');
            document.querySelectorAll('.modes button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        });
    });

    function paint() {
        var n = 0; chips.innerHTML = '';
        PL.forEach(function (p) {
            var ok = !!done[p.n]; if (ok) { n++; var li = document.createElement('li'); li.textContent = p.n; chips.appendChild(li); }
            p.node.classList.toggle('got', ok);
            p.node.classList.toggle('cur', p === cur);
        });
        cntEl.textContent = n; barEl.style.width = (n / PL.length * 100) + '%';
        return n;
    }

    function show(p, trip) {
        var h = '<small>' + p.st + '</small><b class="nm">' + p.n + '</b><p>' + p.k + '</p><p class="best">Best time: ' + p.b + '</p>';
        if (trip) h += '<p class="trip">' + trip + '</p>';
        h += '<p><a href="contact.html?type=join&place=' + encodeURIComponent(p.n) + '" style="color:#FFC857;text-decoration:underline;text-underline-offset:3px">Want to go to ' + p.n + ' together? Message me</a></p>';
        
        info.innerHTML = h;
        info.classList.remove('pop'); void info.offsetWidth; info.classList.add('pop');
        if (window.innerWidth < 980) info.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function ping(p) {
        var c = el('circle', { cx: p.x, cy: p.y, r: 8, class: 'ping' }, fx);
        setTimeout(function () { c.remove(); }, 1100);
    }

    function go(a, b) {
        if (flying) return;
        if (a === b) { cur = b; paint(); show(b); return; }
        var d = km(a, b), by = mode === 'train' ? 'train' : mode === 'fly' ? 'plane' : (d > 600 ? 'plane' : 'train'), note = '';
        if ((a.isl || b.isl) && by === 'train') { by = 'plane'; note = ' (no rail link there, so we fly)'; }
        flying = true; goBtn.disabled = true;
        hint.textContent = (by === 'plane' ? '✈ Flying' : '🚆 Riding') + ' to ' + b.n + '…';
        var dx = b.x - a.x, dy = b.y - a.y, sgn = dx >= 0 ? 1 : -1, k = (by === 'plane' ? -.22 : -.07) * sgn;
        var cx = (a.x + b.x) / 2 + k * (-dy), cy = (a.y + b.y) / 2 + k * dx;
        var m = el('path', { d: 'M' + a.x + ' ' + a.y + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + b.x + ' ' + b.y, fill: 'none', stroke: 'none' }, trail);
        var L = m.getTotalLength();
        var line = el('polyline', { points: '', class: 'trail ' + by }, trail), pts = [];
        var dur = reduce ? 1 : Math.min(3400, 1500 + L * 4), t0 = null, lastAng = 0;
        function step(ts) {
            if (!t0) t0 = ts;
            var t = Math.min(1, (ts - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            var p0 = m.getPointAtLength(Math.max(0, L * e - 1)), p1 = m.getPointAtLength(Math.min(L, L * e + 1)), pt = m.getPointAtLength(L * e);
            if (p1.x !== p0.x || p1.y !== p0.y) lastAng = Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI;
            put(pt.x, pt.y, lastAng, by === 'plane' ? 1 + .5 * Math.sin(Math.PI * e) : 1, by);
            pts.push(pt.x.toFixed(1) + ',' + pt.y.toFixed(1)); line.setAttribute('points', pts.join(' '));
            if (t < 1) requestAnimationFrame(step); else arrive();
        }
        function arrive() {
            cur = b; flying = false; goBtn.disabled = false; done[b.n] = 1; save();
            ping(b); var n = paint();
            fromS.value = b.n;
            hint.textContent = 'You are in ' + b.n + '. Tap another dot to keep going.';
            var dist = Math.round(d / 10) * 10, route = by === 'plane' ? d : d * 1.25;
            var time = by === 'plane' ? d / 700 + 1.2 : route / 55;
            var icon = by === 'plane' ? '✈ By plane' : '🚆 By train';
            var msg = icon + ': ' + a.n + ' → ' + b.n + ' · about ' + (by === 'plane' ? dist : Math.round(route / 10) * 10) + ' km · ' + hrs(time) + note;
            if (n === PL.length) msg += '. 🏆 Poori India ghoom li! All places collected.';
            show(b, msg);
            setTimeout(function () { line.remove(); m.remove(); }, 3000);
        }
        requestAnimationFrame(step);
    }

    goBtn.addEventListener('click', function () {
        if (flying) return;
        var a = BY[fromS.value], b = BY[toS.value];
        if (!a || !b) return;
        if (a === b) { info.innerHTML = '<p class="idle">Pick two different places to start a journey.</p>'; return; }
        if (a !== cur) { cur = a; put(a.x, a.y, -20, 1, 'plane'); paint(); }
        go(a, b);
    });

    document.getElementById('reset').addEventListener('click', function () {
        done = {}; save(); paint();
        info.innerHTML = '<p class="idle">Passport cleared. Tap any dot to start a new round.</p>';
    });

    paint();

    /* round.html?go=Goa: arrive from a destination card, pre-select it and show its details */
    try {
        var want = new URLSearchParams(location.search).get('go');
        if (want && BY[want]) {
            toS.value = want;
            show(BY[want]);
            hint.textContent = 'Pick From and Let\'s go, or tap any dot to fly to ' + want + '.';
        }
    } catch (e) {}
})();
