(function () {
  'use strict';
  var D = window.WINNGER, T = window.I18N, CFG = window.WINNGER_CONFIG;
  var LANGS = ['ka', 'en', 'ru'];
  var L = 0;
  // /ka/ /en/ /ru/ გვერდები ერთი საფეხურით ღრმად დევს და თავისი ენა აქვს
  var ROOT = document.documentElement.getAttribute('data-root') || '';
  var PAGE_LANG = document.documentElement.getAttribute('data-page-lang') || '';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var t = function (key) { return T[key][L]; };
  var p = function (arr) { return esc(arr[L]); };
  var li = function (items) { return items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); };

  document.documentElement.classList.add('js');

  /* ================= ფრთა ================= */
  var wingSvg = $('wing'), wingActive = 0, wingTimer = 0;
  function buildWing() {
    var PX = 560, PY = 540;
    var lengths = [455, 510, 548, 545, 510, 450, 375];
    var angles = [183, 197, 211, 225, 239, 253, 267];
    var html = '';
    // ბოლოდან ვხატავთ, რომ გრძელი ბუმბულები ერთმანეთზე ლამაზად გადაიფაროს
    for (var i = D.wing.length - 1; i >= 0; i--) {
      var len = lengths[i], w = len * 0.095, c = D.wing[i].color;
      var bend = -len * 0.055;
      var midY = function (u) { return 2 * u * (1 - u) * bend; };
      var barbs = '';
      for (var x = len * 0.16; x < len * 0.95; x += 9) {
        var u = x / len, spread = Math.sin(Math.PI * Math.pow(u, 0.8)) * w;
        var y = midY(u), tipX = Math.min(x + spread * 1.25, len);
        barbs += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'q' + (spread * 0.35).toFixed(1) + ' ' + (-spread * 0.75).toFixed(1) + ' ' + (tipX - x).toFixed(1) + ' ' + (-spread).toFixed(1);
        barbs += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'q' + (spread * 0.35).toFixed(1) + ' ' + (spread * 0.5).toFixed(1) + ' ' + (tipX - x).toFixed(1) + ' ' + (spread * 0.66).toFixed(1);
      }
      var vane = 'M' + len * 0.12 + ' ' + midY(0.12) +
        'C' + len * 0.3 + ' ' + (-w * 1.5) + ' ' + len * 0.76 + ' ' + (-w * 1.55) + ' ' + len + ' 0' +
        'C' + len * 0.8 + ' ' + (w * 0.5) + ' ' + len * 0.4 + ' ' + (w * 0.75) + ' ' + len * 0.12 + ' ' + midY(0.12) + 'Z';
      html += '<g class="feather" data-i="' + i + '" tabindex="0" role="button" style="--from:' + (225 - angles[i]) + 'deg;animation-delay:' + (0.15 + i * 0.05) + 's">' +
        '<g class="swing" data-a="' + angles[i] + '" transform="translate(' + PX + ' ' + PY + ') rotate(' + angles[i] + ')">' +
        '<path class="vane" fill="' + c + '" d="' + vane + '"/>' +
        '<path class="barb" stroke="' + c + '" d="' + barbs + '"/>' +
        '<path class="shaft" stroke="' + c + '" d="M0 0Q' + len / 2 + ' ' + bend + ' ' + len + ' 0"/>' +
        '</g></g>';
    }
    html += '<circle cx="' + PX + '" cy="' + PY + '" r="7" fill="#FF6A45"/><circle cx="' + PX + '" cy="' + PY + '" r="17" fill="none" stroke="#FF6A45" stroke-opacity=".4"/>';
    wingSvg.innerHTML = html;

    all('.feather', wingSvg).forEach(function (f) {
      var i = +f.getAttribute('data-i');
      var go = function () { clearInterval(wingTimer); pickFeather(i); };
      f.addEventListener('mouseenter', go);
      f.addEventListener('focus', go);
      f.addEventListener('click', go);
    });
    wingSvg.addEventListener('mouseleave', cycleWing);
    if (!reduce) swayWing(PX, PY);
  }

  /* ბუმბულები კურსორს მიჰყვება: ახლოს მყოფი მეტად იხრება. ანიმაცია ჩერდება, როგორც კი დაწყნარდება. */
  function swayWing(PX, PY) {
    var parts = all('.swing', wingSvg).map(function (g) {
      return { el: g, base: +g.getAttribute('data-a'), now: 0, speed: 0, goal: 0 };
    });
    var frame = 0;
    function step() {
      var moving = false;
      parts.forEach(function (f) {
        f.speed = (f.speed + (f.goal - f.now) * 0.07) * 0.84;
        f.now += f.speed;
        if (Math.abs(f.speed) > 0.01 || Math.abs(f.goal - f.now) > 0.02) moving = true;
        f.el.setAttribute('transform', 'translate(' + PX + ' ' + PY + ') rotate(' + (f.base + f.now).toFixed(2) + ')');
      });
      frame = moving ? requestAnimationFrame(step) : 0;
    }
    function kick() { if (!frame) frame = requestAnimationFrame(step); }
    var box = wingSvg.parentNode;
    box.addEventListener('pointermove', function (e) {
      var m = wingSvg.getScreenCTM();
      if (!m) return;
      var x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d;
      var angle = (Math.atan2(y - PY, x - PX) * 180 / Math.PI + 360) % 360;
      parts.forEach(function (f) {
        var gap = f.base - angle;
        var near = Math.exp(-(gap * gap) / 1100);
        // კურსორის გარშემო ბუმბულები ოდნავ იშლება
        f.goal = Math.max(-1, Math.min(1, gap / 12)) * near * 4.5 + (angle - 225) * 0.025;
      });
      kick();
    });
    box.addEventListener('pointerleave', function () {
      parts.forEach(function (f) { f.goal = 0; });
      kick();
    });
  }
  function pickFeather(i) {
    wingActive = i;
    wingSvg.classList.add('picking');
    all('.feather', wingSvg).forEach(function (f) {
      var on = +f.getAttribute('data-i') === i;
      f.classList.toggle('on', on);
    });
    $('wing-name').textContent = D.wing[i].name[L];
    $('wing-note').textContent = D.wing[i].note[L];
  }
  function cycleWing() {
    clearInterval(wingTimer);
    if (reduce) return;
    wingTimer = setInterval(function () { pickFeather((wingActive + 1) % D.wing.length); }, 2600);
  }

  /* ================= რენდერი ================= */
  function render() {
    document.title = t('meta.title');
    all('meta[name="description"], meta[property="og:description"]').forEach(function (m) { m.content = t('meta.desc'); });
    all('meta[property="og:title"]').forEach(function (m) { m.content = t('meta.title'); });
    all('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    all('[data-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-ph')); });
    all('.feather', wingSvg).forEach(function (f) { f.setAttribute('aria-label', D.wing[+f.getAttribute('data-i')].name[L]); });
    $('dlg-close').setAttribute('aria-label', t('work.close'));
    $('up').setAttribute('aria-label', t('foot.up'));
    $('up').title = t('foot.up');

    // სიტყვები სქროლზე ნათდება
    $('statement').innerHTML = t('statement').split(' ').map(function (w) { return '<span class="w">' + esc(w) + '</span>'; }).join(' ');

    $('cases').innerHTML = D.projects.map(function (c, i) {
      return '<article class="case' + (c.long ? ' case-long' : '') + '" style="--i:' + i + ';--bg:' + c.bg + ';--fg:' + c.fg + '">' +
        '<div class="case-text">' +
        '<p class="case-kind">' + p(c.kind) + '</p>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<p class="case-sum">' + p(c.summary) + '</p>' +
        '<ul class="case-points">' + c.points.slice(0, 3).map(function (x) { return '<li>' + p(x) + '</li>'; }).join('') + '</ul>' +
        '<ul class="case-tags">' + li(c.tags) + '</ul>' +
        '<div class="case-links"><button type="button" class="link" data-case="' + i + '">' + esc(t('work.more')) + ' →</button>' +
        '<a class="link" href="' + c.url + '" target="_blank" rel="noopener">' + esc(t('work.visit')) + '</a></div>' +
        '</div>' +
        caseArt(c, i) +
        '</article>';
    }).join('');

    var openIdx = all('#serv-list details').findIndex(function (d) { return d.open; });
    $('serv-list').innerHTML = D.services.map(function (s, i) {
      return '<li><details name="serv"' + (i === openIdx ? ' open' : '') + '><summary>' + p(s.title) + '</summary>' +
        '<div class="serv-body"><p>' + p(s.text) + '</p><ul>' + s.list.map(function (x) { return '<li>' + p(x) + '</li>'; }).join('') + '</ul></div></details></li>';
    }).join('');

    $('steps').innerHTML = D.steps.map(function (s) { return '<li><h3>' + p(s.title) + '</h3><p>' + p(s.text) + '</p></li>'; }).join('');

    $('layers').innerHTML = D.stack.map(function (s) {
      return '<div class="layer" style="--c:' + s.color + '"><h3>' + p(s.title) + '</h3><ul>' + li(s.items) + '</ul></div>';
    }).join('');

    var onSale = D.systems.filter(function (s) { return s.price && s.buy; });
    $('shelf').innerHTML = onSale.length ? onSale.map(function (s) {
      var art = s.image ? '<img src="' + ROOT + s.image + '" alt="" loading="lazy">' : '';
      var foot = '<span class="price">' + esc(s.price) + '</span><span class="actions">' +
        (s.demo ? '<a class="link" href="' + s.demo + '" target="_blank" rel="noopener">' + esc(t('sys.demo')) + '</a>' : '') +
        '<a class="link" href="' + s.buy + '" target="_blank" rel="noopener">' + esc(t('sys.buy')) + '</a></span>';
      return '<article class="box"><div class="box-art" style="--c:' + s.color + '">' + art + '</div>' +
        '<div class="box-in"><h3>' + p(s.name) + '</h3><p>' + p(s.text) + '</p><div class="box-foot">' + foot + '</div></div></article>';
    }).join('') : bakingPanel();

    renderChips('chips', 'need', D.needs, 'checkbox');
    renderChips('when', 'when', D.when, 'radio');
    pickFeather(wingActive);
    observe();
    litWords();
  }

  /* კლიენტის შეფასება: პროექტს ემატება quote: { who: [ka, en, ru], text: [ka, en, ru] }, მხოლოდ კლიენტის დასტურის შემდეგ */
  function quoteBlock(q) {
    return '<figure class="quote"><blockquote>' + p(q.text) + '</blockquote><figcaption>' + p(q.who) + '</figcaption></figure>';
  }

  function caseArt(c, i) {
    var shot = c.hasFamily ? familyArt() :
      '<button type="button" class="shot" data-case="' + i + '" aria-label="' + esc(c.name + ' — ' + t('work.more')) + '">' + windowShot(c) + '</button>';
    return '<div class="case-art' + (c.quote ? ' has-quote' : '') + '">' + shot + (c.quote ? quoteBlock(c.quote) : '') + '</div>';
  }

  function windowShot(item) {
    return '<span class="win"><span class="win-bar"><i></i><i></i><i></i><b>' + esc(item.site) + '</b></span>' +
      '<img src="' + ROOT + item.image + '" width="1440" height="900" alt="' + esc(item.name) + '" loading="lazy"></span>';
  }

  /* DOMEX-ის ოჯახი: ერთი ბრაუზერის ფანჯარა, ხუთი ტაბი */
  var famTab = 0;
  function familySites() {
    var c = D.projects.filter(function (x) { return x.hasFamily; })[0];
    return [{ tab: c.name, name: c.name, url: c.url, site: c.site, image: c.image, text: T['fam.sub'] }].concat(D.family);
  }
  function familyArt() {
    var sites = familySites(), f = sites[famTab];
    var link = ' href="' + f.url + '" target="_blank" rel="noopener"';
    return '<div class="fam-view">' +
      '<div class="tabs" role="group" aria-label="' + esc(t('fam.title')) + '">' + sites.map(function (x, i) {
        return '<button type="button" data-fam="' + i + '" aria-pressed="' + (i === famTab) + '">' + esc(x.tab) + '</button>';
      }).join('') + '</div>' +
      '<a class="fam-shot"' + link + '>' + windowShot(f) + '</a>' +
      '<p class="fam-note" aria-live="polite"><span>' + p(f.text) + '</span> <a' + link + '>' + esc(t('work.visit')) + '</a></p>' +
      '</div>';
  }
  function pickSite(i) {
    famTab = i;
    var f = familySites()[i], view = document.querySelector('.fam-view');
    all('[data-fam]', view).forEach(function (b, n) { b.setAttribute('aria-pressed', String(n === i)); });
    all('a', view).forEach(function (a) { a.href = f.url; });
    view.querySelector('.win-bar b').textContent = f.site;
    var img = view.querySelector('img');
    img.src = ROOT + f.image; img.alt = f.name;
    view.querySelector('.fam-note span').textContent = f.text[L];
  }

  function renderChips(id, name, list, type) {
    var checked = all('#' + id + ' input').map(function (i) { return i.checked; });
    $(id).innerHTML = list.map(function (x, i) {
      return '<label><input type="' + type + '" name="' + name + '" value="' + i + '"' + (checked[i] ? ' checked' : '') + '><span>' + p(x) + '</span></label>';
    }).join('');
  }

  function bakingPanel() {
    var wisp = function (x) { return '<path d="M' + x + ' 62c-11-10 11-18 0-30s11-18 0-28"/>'; };
    return '<div class="baking"><svg viewBox="0 0 90 66" aria-hidden="true">' + wisp(20) + wisp(45) + wisp(70) + '</svg>' +
      '<strong>' + esc(t('sys.soon')) + '</strong><p>' + esc(t('sys.joke')) + '</p>' +
      '<a class="link" href="#contact" data-notify="' + esc(t('nav.systems')) + '">' + esc(t('sys.notify')) + '</a></div>';
  }

  /* ================= ენა ================= */
  function setLang(code, save) {
    L = Math.max(0, LANGS.indexOf(code));
    document.documentElement.lang = LANGS[L];
    all('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === LANGS[L])); });
    if (save) { try { localStorage.setItem('winnger-lang', LANGS[L]); } catch (e) {} }
    $('form-note').textContent = '';
    render();
    if (sentTexts) sentTexts();
  }
  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) > -1) return q;
    if (LANGS.indexOf(PAGE_LANG) > -1) return PAGE_LANG;
    try { var s = localStorage.getItem('winnger-lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var nav = (navigator.language || '').slice(0, 2);
    if (nav === 'ru' || nav === 'ka') return nav;
    // ქართველს ხშირად ინგლისური ბრაუზერი აქვს, ამიტომ საქართველოს დროის სარტყელსაც ვუყურებთ
    var zone = '';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    return zone === 'Asia/Tbilisi' ? 'ka' : 'en';
  }
  all('[data-lang]').forEach(function (b) { b.addEventListener('click', function () {
    var code = b.getAttribute('data-lang');
    setLang(code, true);
    // ენის გვერდზე მისამართიც ენას მიჰყვება (ფაილიდან გახსნისას ბრაუზერი ამას არ უშვებს)
    if (PAGE_LANG) { try { history.replaceState(null, '', '../' + code + '/' + location.hash); } catch (e) {} }
  }); });

  /* ================= სქროლი ================= */
  var header = $('top'), nav = $('nav'), burger = $('burger'), lastY = 0, ticking = false;
  function litWords() {
    var el = $('statement'), words = el.children;
    var r = el.getBoundingClientRect();
    var progress = (innerHeight * 0.88 - r.top) / (r.height + innerHeight * 0.38);
    var n = Math.round(Math.min(1, Math.max(0, progress)) * words.length);
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('lit', i < n);
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = scrollY;
      header.classList.toggle('solid', y > 30 && !nav.classList.contains('open'));
      // პროექტების ბარათებზე მენიუ იმალება, რომ არ გადაეფაროს
      var w = $('cases').getBoundingClientRect();
      var inCases = innerWidth > 1060 && w.top < -120 && w.bottom > innerHeight * 0.5;
      header.classList.toggle('away', inCases && y >= lastY);
      lastY = y;
      litWords();
      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      $('up').classList.toggle('show', y > innerHeight * 0.8);
      $('up-fill').style.strokeDashoffset = (100 - Math.min(1, y / max) * 100).toFixed(1);
    });
  }
  addEventListener('scroll', onScroll, { passive: true });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 }) : null;
  function observe() {
    if (!io) return;
    all('.head, .serv-list > li, .steps > li, .layer, .box, .baking, .desk').forEach(function (el) {
      if (el.classList.contains('in')) return;
      el.classList.add('rv'); io.observe(el);
    });
  }

  /* ================= მობილური მენიუ ================= */
  function setMenu(open) {
    nav.classList.toggle('open', open);
    header.classList.toggle('menu', open);
    burger.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) header.classList.remove('solid'); else onScroll();
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', function () { if (innerWidth > 1060) setMenu(false); });

  /* ================= პროექტის დეტალები ================= */
  var dlg = $('case-dialog');
  function openCase(i) {
    var c = D.projects[i];
    var metrics = c.metrics ? '<div class="metrics">' + c.metrics.map(function (m) { return '<div><b>' + esc(m[0]) + '</b><span>' + p(m[1]) + '</span></div>'; }).join('') + '</div>' : '';
    $('dlg-body').innerHTML = '<img class="dlg-art" src="' + ROOT + c.image + '" alt="">' +
      '<div class="dlg-in"><p class="case-kind">' + p(c.kind) + '</p><h3 id="dlg-title">' + esc(c.name) + '</h3><p>' + p(c.summary) + '</p>' + (c.quote ? quoteBlock(c.quote) : '') + metrics +
      '<h4>' + esc(t('work.inside')) + '</h4><ul class="dlg-list">' + c.points.map(function (x) { return '<li>' + p(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="actions" style="margin-top:34px"><a class="btn btn-plum" href="' + c.url + '" target="_blank" rel="noopener">' + esc(t('work.visit').replace(' ↗', '')) + '</a></div></div>';
    dlg.showModal();
    dlg.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('dlg-close').addEventListener('click', function () { dlg.close(); });

  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-case]');
    if (c) openCase(+c.getAttribute('data-case'));
    var tab = e.target.closest('[data-fam]');
    if (tab) pickSite(+tab.getAttribute('data-fam'));
    var n = e.target.closest('[data-notify]');
    if (n) {
      var box = all('#chips input')[5]; if (box) box.checked = true;
      var area = $('letter').elements.message;
      if (!area.value) area.value = n.getAttribute('data-notify');
    }
  });

  /* ================= წერილი ================= */
  var form = $('letter'), sent = $('sent'), note = $('form-note'), lastText = '', sentKind = '';
  // გაგზავნის შემდეგი ეკრანი ენის შეცვლისასაც უნდა გადაითარგმნოს
  function sentTexts() {
    if (!sentKind) return;
    $('sent-title').textContent = t('form.' + sentKind + 'Title');
    $('sent-text').textContent = t('form.' + sentKind + 'Text');
    $('copy-msg').textContent = t('form.copy');
    $('again').textContent = t('form.again');
  }
  function compose() {
    var f = form.elements;
    var needs = all('#chips input:checked').map(function (i) { return D.needs[+i.value][L]; }).join(', ');
    var when = all('#when input:checked').map(function (i) { return D.when[+i.value][L]; }).join('');
    return [
      t('form.lName') + ': ' + f.name.value.trim(),
      t('form.lNeed') + ': ' + (needs || '—'),
      t('form.lWhen') + ': ' + (when || '—'),
      t('form.lContact') + ': ' + f.contact.value.trim(),
      '', t('form.lAbout') + ':', f.message.value.trim()
    ].join('\n');
  }
  function finish(kind) {
    var show = function () {
      form.hidden = true; form.classList.remove('fly');
      sentKind = kind;
      $('copy-msg').hidden = kind === 'ok';
      sentTexts();
      sent.hidden = false;
      sent.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    };
    if (reduce) return show();
    form.classList.add('fly');
    setTimeout(show, 700);
  }
  form.addEventListener('input', function (e) { e.target.classList.remove('bad'); note.textContent = ''; });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    if (f.website.value) return; // სპამ-ბოტი
    var missing = [f.name, f.message, f.contact].filter(function (el) { return !el.value.trim(); });
    if (missing.length) {
      missing.forEach(function (el) { el.classList.add('bad'); });
      note.textContent = t('form.missing'); missing[0].focus(); return;
    }
    var c = f.contact.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) && !/^\+?[\d\s()-]{7,}$/.test(c)) {
      f.contact.classList.add('bad'); note.textContent = t('form.badContact'); f.contact.focus(); return;
    }
    lastText = compose();
    var subject = 'winnger — ' + t('form.subject') + ' — ' + f.name.value.trim();

    if (CFG.endpoint) {
      var btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      // FormData და არა JSON: ასე ბრაუზერი წინასწარ შემოწმებას (preflight) აღარ აკეთებს
      var data = new FormData();
      var fields = { access_key: CFG.accessKey, subject: subject, from_name: 'winnger', name: f.name.value.trim(), contact: c, message: lastText };
      if (c.indexOf('@') > -1) fields.email = c;
      Object.keys(fields).forEach(function (k) { data.append(k, fields[k]); });
      fetch(CFG.endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json().then(function (d) {
          if (d && d.success === false) throw new Error(d.message);
          finish('ok');
        });
      }).catch(function () { note.textContent = t('form.failed'); })
        .then(function () { btn.disabled = false; });
    } else if (CFG.email) {
      location.href = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastText);
      finish('mail');
    } else {
      finish('demo');
    }
  });
  $('copy-msg').addEventListener('click', function () {
    var b = this;
    var done = function () { b.textContent = t('form.copied'); };
    var fallback = function () {
      var a = document.createElement('textarea'); a.value = lastText; document.body.appendChild(a);
      a.select(); if (document.execCommand('copy')) done(); a.remove();
    };
    if (navigator.clipboard) navigator.clipboard.writeText(lastText).then(done, fallback); else fallback();
  });
  $('again').addEventListener('click', function () { form.reset(); sent.hidden = true; form.hidden = false; });

  /* ================= სტარტი ================= */
  $('year').textContent = new Date().getFullYear();
  buildWing();
  setLang(initialLang(), false);
  cycleWing();
  onScroll();
})();
