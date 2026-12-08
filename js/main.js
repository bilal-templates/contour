/* ==========================================================================
   CONTOUR — main script. Builds the page from js/config.js and runs the
   scroll animations (GSAP + ScrollTrigger + Lenis). No need to edit.
   ========================================================================== */
(function () {
  'use strict';

  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var plain = function (h) { return String(h || '').replace(/<[^>]+>/g, ''); };
  var html = function (id, v) { var el = document.getElementById(id); if (el) el.innerHTML = v == null ? '' : v; return el; };
  var L = C.labels || {};
  var V = C.vehicles || [];
  var mobile = window.matchMedia('(max-width:760px)').matches;
  var motion = !!(window.gsap && window.ScrollTrigger) && !window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!motion) document.documentElement.classList.add('no-motion');

  /* ---- Theme ------------------------------------------------------------ */
  var THEMES = {
    gallery:  { bg: '#f4f3ef', wall: '#ecebe6', paper: '#ffffff', ink: '#111111', muted: '#77746d', line: '#d9d6cf', accent: '#8b1a1a', dark: '#1a1918', darkInk: '#f1efe9' },
    noir:     { bg: '#0f0f10', wall: '#18181a', paper: '#141416', ink: '#f2f0ea', muted: '#8f8b84', line: '#2c2b29', accent: '#c9a45c', dark: '#050505', darkInk: '#f2f0ea', light: .3 },
    sand:     { bg: '#efe8dc', wall: '#e6ddcd', paper: '#faf6ef', ink: '#221a12', muted: '#7f7262', line: '#d6cab6', accent: '#7a4a22', dark: '#211912', darkInk: '#f3ebdd' },
    graphite: { bg: '#e9eaec', wall: '#dfe1e4', paper: '#f7f8f9', ink: '#15171a', muted: '#6c7179', line: '#cdd0d5', accent: '#1f4e8c', dark: '#16181b', darkInk: '#eef0f3' }
  };
  var T = typeof C.theme === 'object' ? Object.assign({}, THEMES.gallery, C.theme) : (THEMES[C.theme] || THEMES.gallery);
  var root = document.documentElement.style;
  [['bg', 'bg'], ['wall', 'wall'], ['paper', 'paper'], ['ink', 'ink'], ['muted', 'muted'], ['line', 'line'], ['accent', 'accent'], ['dark', 'dark'], ['dark-ink', 'darkInk'], ['light', 'light']]
    .forEach(function (p) { if (T[p[1]]) root.setProperty('--' + p[0], T[p[1]]); });
  var meta = $('meta[name="theme-color"]'); if (meta) meta.content = T.bg;

  /* ---- Fonts ------------------------------------------------------------ */
  var F = C.fonts || {};
  var fams = [F.heading, F.body].filter(function (f, i, a) { return f && a.indexOf(f) === i; });
  if (fams.length) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + fams.map(function (f) { return 'family=' + f.replace(/ /g, '+') + ':wght@200;300;400;500;600;800'; }).join('&') + '&display=swap';
    document.head.appendChild(link);
    if (F.heading) root.setProperty('--font-heading', '"' + F.heading + '",system-ui,sans-serif');
    if (F.body) root.setProperty('--font-body', '"' + F.body + '",system-ui,sans-serif');
  }

  /* ---- Car outline (loader + hero) --------------------------------------- */
  var CAR = '<path class="ground" d="M0 262 H1000"/>' +
    '<path d="M78 234 C64 232 60 214 66 200 C70 188 84 182 104 180 C190 172 300 162 380 146 C410 118 440 98 476 90 C520 82 570 84 610 96 C700 120 820 146 890 168 C922 178 936 190 936 206 C936 220 930 232 916 234 L814 234 A54 54 0 0 0 706 234 L304 234 A54 54 0 0 0 196 234 L78 234"/>' +
    '<path d="M404 146 C432 116 456 103 482 98 C532 91 580 94 612 103 C660 117 696 130 716 140 L404 148 Z"/>' +
    '<path d="M560 98 L556 200 M118 204 C320 198 640 198 920 204"/>' +
    '<circle cx="250" cy="232" r="44"/><circle cx="250" cy="232" r="22"/>' +
    '<circle cx="760" cy="232" r="44"/><circle cx="760" cy="232" r="22"/>' +
    '<path d="M96 182 C102 172 120 169 132 175"/>';
  html('loader-car', CAR);
  html('hero-car', CAR);

  /* ---- Media helpers ------------------------------------------------------ */
  function imgSrc(m) { return mobile && m.imageMobile ? m.imageMobile : m.image; }
  function videoSrc(m) { return m.video ? (mobile && m.video.mobile ? m.video.mobile : m.video.desktop) : ''; }
  function statusTag(v) {
    var s = v.status || 'available';
    return '<span class="status status--' + s + '">' + (L[s] || s) + '</span>';
  }

  /* ---- Header, hero, rail ------------------------------------------------- */
  var B = C.brand || {};
  html('logo', B.logo ? '<img src="' + B.logo + '" alt="' + plain(B.name) + '">' : (B.name || ''));
  html('nav', (C.nav || []).map(function (n) {
    return '<a href="' + n.target + '"' + (n.cta ? ' class="is-cta"' : '') + '>' + n.label + '</a>';
  }).join(''));
  html('loader-text', C.loadingText || plain(B.name));
  var H = C.hero || {};
  html('hero-eyebrow', H.eyebrow); html('hero-title', H.title); html('hero-quote', H.quote); html('scroll-hint', H.scrollHint);

  /* ---- Vehicle bays & detail room ----------------------------------------- */
  function bayHTML(v, i) {
    var media = v.video
      ? '<video data-src="' + videoSrc(v) + '" muted loop playsinline preload="none" poster="' + imgSrc(v) + '"></video>'
      : '<img src="' + imgSrc(v) + '" alt="' + plain(v.name) + '" loading="lazy">';
    var spec = function (k) { return v[k] ? '<div>' + (L[k] || k) + '<b>' + v[k] + '</b></div>' : ''; };
    return '<section class="bay" id="car-' + (i + 1) + '" data-i="' + i + '"><div class="bay__sticky">' +
      '<div class="bay__big" aria-hidden="true">' + (v.bigText || v.year || '') + '&nbsp;&nbsp;' + (v.bigText || v.year || '') + '</div>' +
      '<div class="bay__floor"></div><div class="bay__light"></div><div class="bay__track"><i></i><i></i><i></i></div>' +
      '<svg class="bay__rope" viewBox="0 0 860 80" aria-hidden="true"><path class="post" d="M10 20 V78 M430 20 V78 M850 20 V78"/><circle cx="10" cy="18" r="6"/><circle cx="430" cy="18" r="6"/><circle cx="850" cy="18" r="6"/><path d="M10 22 Q220 62 430 22 Q640 62 850 22"/></svg>' +
      '<div class="bay__frame"><div class="bay__media" style="background-image:url(\'' + imgSrc(v) + '\')">' + media + '</div></div>' +
      '<div class="bay__plaque">' + (v.bay || '') + '<b>' + plain(v.name) + '</b><span>' + (v.price || '') + '</span></div>' +
      '<div class="bay__shade"></div>' +
      '<div class="bay__card"><div class="bay__label">' + (v.bay || '') + (v.badge ? ' — ' + v.badge : '') + ' ' + statusTag(v) + '</div>' +
        '<h2>' + v.name + '</h2>' +
        '<div class="bay__price">' + (v.price || '') + '<small>' + [v.year, v.mileage].filter(Boolean).join(' · ') + '</small></div>' +
        (v.text ? '<p>' + v.text + '</p>' : '') +
        '<div class="specs">' + spec('year') + spec('mileage') + spec('power') + spec('gearbox') + '</div>' +
        (v.status === 'sold' ? '' : '<a class="bay__cta" href="#visit" data-car="' + i + '">' + (L.viewing || 'Book a viewing') + ' <i>→</i></a>') +
      '</div><div class="bay__fade"></div></div></section>';
  }
  var D = C.details;
  function detailsHTML() {
    return '<section class="details" id="details"><div class="details__sticky"><div class="details__strip">' +
      '<div class="details__intro"><div class="block__kicker">' + (D.kicker || '') + '</div><h2 class="details__title">' + (D.title || '') + '</h2><p class="details__text">' + (D.text || '') + '</p></div>' +
      (D.items || []).map(function (d) {
        return '<figure class="detail' + (d.tall ? ' detail--tall' : '') + '"><div class="detail__frame"><div><img src="' + d.image + '" alt="' + plain(d.title) + '" loading="lazy"></div></div>' +
          '<figcaption>' + (d.label || '') + '<b>' + (d.title || '') + '</b>' + (d.text || '') + '</figcaption></figure>';
      }).join('') +
      '</div><div class="details__progress"><i></i></div></div></section>';
  }
  html('bays', V.map(function (v, i) { return (D && i === D.after ? detailsHTML() : '') + bayHTML(v, i); }).join('') +
    (D && D.after >= V.length ? detailsHTML() : ''));
  html('rail', V.map(function (v, i) { return '<a href="#car-' + (i + 1) + '" data-car="' + i + '">' + (v.bigText || v.year || i + 1) + '</a>'; }).join(''));

  /* ---- Collection ------------------------------------------------------------ */
  var CO = C.collection || {};
  html('collection-kicker', CO.kicker); html('collection-title', CO.title); html('collection-intro', CO.intro);
  html('grid', V.map(function (v, i) {
    return '<article class="car reveal' + (v.status === 'sold' ? ' is-sold' : '') + '" data-i="' + i + '" data-type="' + (v.type || '') + '" tabindex="0">' +
      '<div class="car__media">' + (v.badge ? '<span class="car__badge">' + v.badge + '</span>' : '') +
      '<img src="' + imgSrc(v) + '" alt="' + plain(v.name) + '" loading="lazy">' +
      (v.video ? '<video data-src="' + videoSrc(v) + '" muted loop playsinline preload="none"></video>' : '') + '</div>' +
      '<div class="car__row"><b>' + plain(v.name) + '</b><span>' + (v.price || '') + '</span></div>' +
      '<div class="car__meta">' + [v.year, v.mileage, v.power].filter(Boolean).join(' · ') + ' ' + statusTag(v) + '</div></article>';
  }).join(''));
  var types = V.map(function (v) { return v.type; }).filter(function (t, i, a) { return t && a.indexOf(t) === i; });
  if (types.length > 1) {
    html('filters', ['*'].concat(types).map(function (t, i) {
      return '<button class="chip' + (i ? '' : ' is-selected') + '" data-type="' + t + '">' + (t === '*' ? (L.all || 'All') : t) + '</button>';
    }).join(''));
    $('#filters').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      $$('#filters .chip').forEach(function (c) { c.classList.toggle('is-selected', c === b); });
      $$('.car').forEach(function (c) { c.classList.toggle('is-filtered', b.dataset.type !== '*' && c.dataset.type !== b.dataset.type); });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  } else { $('#filters').remove(); }
  html('stats', (CO.stats || []).map(function (s) { return '<div class="reveal"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join(''));

  /* ---- Compare ---------------------------------------------------------------- */
  var CP = C.compare;
  if (CP && V.length > 1) {
    html('compare-kicker', CP.kicker); html('compare-title', CP.title); html('compare-intro', CP.intro);
    html('compare-left', CP.left); html('compare-right', CP.right); html('compare-note', CP.note);
    var sel = (CP.selected || [0, 1]).slice(0, 2);
    var maxOf = {};
    (CP.rows || []).forEach(function (r) { if (r[2]) maxOf[r[2]] = Math.max.apply(null, V.map(function (v) { return +v[r[2]] || 0; })); });
    var drawTable = function () {
      var a = V[sel[0]], b = V[sel[1]];
      var row = function (name, x, y, cls) {
        return '<div class="row ' + (cls || '') + '"><div class="row__val row__val--left">' + x + '</div><div class="row__name">' + name + '</div><div class="row__val row__val--right">' + y + '</div></div>';
      };
      var cell = function (v, r) {
        var val = v[r[1]] == null ? '—' : v[r[1]];
        if (r[2] && maxOf[r[2]]) val += '<div class="bar"><i style="width:' + ((+v[r[2]] || 0) / maxOf[r[2]] * 100) + '%"></i></div>';
        return val;
      };
      html('table', row('', plain(a.name), plain(b.name), 'row--head') +
        (CP.rows || []).map(function (r) { return row(r[0], cell(a, r), cell(b, r)); }).join(''));
      $$('[data-side]').forEach(function (side) {
        $$('.chip', side).forEach(function (c, i) { c.classList.toggle('is-selected', i === sel[side.dataset.side]); });
      });
    };
    $$('[data-side]').forEach(function (side) {
      side.innerHTML = V.map(function (v, i) { return '<button class="chip" data-i="' + i + '">' + plain(v.name) + '</button>'; }).join('');
      side.addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return;
        sel[side.dataset.side] = +c.dataset.i; drawTable();
      });
    });
    drawTable();
  } else { $('#compare').remove(); }

  /* ---- Floor plan ------------------------------------------------------------- */
  var FP = C.floorPlan;
  var plan = $('#plan');
  if (FP && plan) {
    html('plan-kicker', FP.kicker); html('plan-title', FP.title); html('plan-intro', FP.intro);
    var setLayout = function () {
      var m = window.matchMedia('(max-width:860px)').matches;
      var rows = m && FP.mobileLayout ? FP.mobileLayout : FP.layout;
      plan.style.gridTemplateAreas = rows.map(function (r) { return '"' + r + '"'; }).join(' ');
      plan.style.gridTemplateColumns = m ? '1fr 1fr' : (FP.columns || 'repeat(' + rows[0].split(/\s+/).length + ',1fr)');
      plan.style.gridAutoRows = m ? '100px' : '';
    };
    setLayout(); window.addEventListener('resize', setLayout);
    plan.innerHTML = (FP.rooms || []).map(function (r) {
      var name = r.name || (r.car != null && V[r.car] ? plain(V[r.car].name) : '');
      var cls = 'room' + (r.service ? ' room--service' : '') + (r.entrance ? ' room--entrance' : '');
      return '<div class="' + cls + '" style="grid-area:' + r.area + '"' + (r.entrance ? ' data-entrance="' + (FP.entranceLabel || '') + '"' : '') +
        (r.car != null ? ' data-car="' + r.car + '"' : '') + (r.link ? ' data-link="' + r.link + '"' : '') +
        (r.service ? '' : ' tabindex="0" role="button"') + '><span>' + (r.number || '') + '</span><b>' + name + '</b></div>';
    }).join('');
    html('plan-notes', (FP.notes || []).map(function (n) { return '<span>' + n + '</span>'; }).join(''));
  } else if ($('#floorplan')) { $('#floorplan').remove(); }

  /* ---- Visit / booking ------------------------------------------------------------ */
  var VI = C.visit || {};
  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1.1-.5-2-1.4-2.6-2.6l.8-1-1-2z"/></svg>',
    message: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
  };
  html('visit-kicker', VI.kicker); html('visit-title', VI.title); html('visit-intro', VI.intro);
  html('info', (VI.details || []).map(function (d) { return '<div class="reveal"><b>' + d[0] + '</b>' + d[1] + '</div>'; }).join(''));
  if (VI.image) html('visit-photo', '<img src="' + VI.image + '" alt="' + plain(VI.imageCaption) + '" loading="lazy"><span>' + (VI.imageCaption || '') + '</span>');
  else $('#visit-photo').remove();
  if (VI.mapEmbed) html('map', '<iframe class="map" src="' + VI.mapEmbed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe>');
  var btn = $('#visit-btn');
  btn.innerHTML = (ICONS[VI.icon] || '') + '<span>' + (VI.buttonText || '') + '</span><i>→</i>';
  var chosen = null;
  var setLink = function () {
    var car = chosen == null ? '' : plain(V[chosen].name);
    if (VI.whatsapp) {
      var msg = car && VI.whatsappMessageCar ? VI.whatsappMessageCar.replace('{car}', car) : (VI.whatsappMessage || '');
      btn.href = 'https://wa.me/' + String(VI.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
    } else if (VI.buttonLink) {
      btn.href = VI.buttonLink;
      if (/^(tel|mailto):/.test(VI.buttonLink)) btn.removeAttribute('target');
    } else { btn.href = '#visit'; btn.removeAttribute('target'); }
    var s = $('#selected');
    s.classList.toggle('is-shown', !!car);
    s.innerHTML = car ? (VI.selectedText || '') + ' <b>' + car + '</b><button type="button">' + (VI.clearText || '×') + '</button>' : '';
  };
  setLink();
  $('#selected').addEventListener('click', function (e) { if (e.target.closest('button')) { chosen = null; setLink(); } });
  btn.addEventListener('click', function (e) {
    if (!VI.whatsapp && !VI.buttonLink) { e.preventDefault(); alert(VI.demoAlert || ''); }
  });

  var F2 = C.footer || [];
  html('footer-left', F2[0]); html('footer-right', F2[1]);

  /* ---- Navigation helpers --------------------------------------------------------- */
  var lenis = null;
  function scrollToEl(el, offset) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: offset || 0, duration: 2.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset + (offset || 0), behavior: 'smooth' });
  }
  // Jump into a bay at the point where the car fills the screen and its card is shown
  function goToCar(i) {
    var bay = document.getElementById('car-' + (i + 1));
    if (!bay) return;
    scrollToEl(bay, motion ? (bay.offsetHeight - window.innerHeight) * 0.66 : 0);
  }
  document.addEventListener('click', function (e) {
    var cta = e.target.closest('[data-car].bay__cta');
    if (cta) { e.preventDefault(); chosen = +cta.dataset.car; setLink(); scrollToEl($('#visit')); return; }
    var car = e.target.closest('.car, .room[data-car], .rail a');
    if (car) { e.preventDefault(); goToCar(+(car.dataset.i || car.dataset.car)); return; }
    var room = e.target.closest('.room[data-link]');
    if (room) { scrollToEl(document.getElementById(room.dataset.link)); return; }
    var a = e.target.closest('a[href^="#"]');
    if (a && a !== btn) {
      var t = a.getAttribute('href');
      e.preventDefault();
      scrollToEl(t === '#top' ? document.body : $(t));
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target.closest('.car, .room[data-car], .room[data-link]');
    if (t) t.click();
  });

  // Collection: hover plays the car's video (desktop)
  $$('.car').forEach(function (c) {
    var v = $('video', c); if (!v) return;
    c.addEventListener('mouseenter', function () { if (!v.src) v.src = v.dataset.src; v.play().catch(function () {}); });
    c.addEventListener('mouseleave', function () { v.pause(); });
  });

  /* ---- Without GSAP: load videos and stop here -------------------------------------- */
  if (!motion) {
    $$('.bay video').forEach(function (v) { v.src = v.dataset.src; v.autoplay = true; });
    return;
  }

  /* ---- Smooth scroll ---------------------------------------------------------------- */
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---- Loader: outline draws, counter fills, curtain opens --------------------------- */
  var loader = $('#loader');
  var drawPrep = function (els) { els.forEach(function (p) { var l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; }); };
  var lPaths = $$('path, circle', loader); drawPrep(lPaths);
  var count = { v: 0 }, countEl = $('#loader-count');
  var loaded = false;
  window.addEventListener('load', function () { loaded = true; });
  setTimeout(function () { loaded = true; }, 3500);
  var intro = gsap.timeline();
  intro.to(lPaths, { strokeDashoffset: 0, duration: 1.6, stagger: .06, ease: 'power2.inOut' }, 0)
    .to(count, { v: 100, duration: 2, ease: 'power1.inOut', onUpdate: function () { countEl.textContent = Math.round(count.v); } }, 0)
    .add(function () {
      if (!loaded) { intro.pause(); var w = setInterval(function () { if (loaded) { clearInterval(w); intro.resume(); } }, 100); }
    })
    .add(function () { loader.classList.add('is-open'); if (lenis) lenis.start(); }, '+=.15')
    .from('.hero__title', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out' }, '<.35')
    .from('.hero__eyebrow, .scroll-hint', { opacity: 0, duration: 1 }, '<.3')
    .add(function () { loader.classList.add('is-done'); }, '+=.6');

  /* ---- Hero: the outline draws as you scroll ---------------------------------------- */
  var hPaths = $$('#hero-car path, #hero-car circle'); drawPrep(hPaths);
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } })
    .to('.scroll-hint', { opacity: 0, duration: .05 }, 0)
    .to('.hero__title', { y: '-22vh', scale: .55, opacity: .12, duration: .4, ease: 'power2.inOut' }, 0)
    .to('.hero__eyebrow', { opacity: 0, duration: .15 }, 0)
    .to(hPaths, { strokeDashoffset: 0, duration: .45, stagger: .03, ease: 'none' }, .1)
    .to('.hero__quote', { opacity: 1, duration: .12 }, .6)
    .to('.hero__car, .hero__quote, .hero__title', { opacity: 0, y: -40, duration: .15 }, .88);

  /* ---- Vehicle bays ------------------------------------------------------------------- */
  var rail = $('#rail'), railLinks = $$('a', rail);
  $$('.bay').forEach(function (bay, i) {
    var frame = $('.bay__frame', bay), media = $('.bay__media img, .bay__media video', bay), video = $('video', bay), card = $('.bay__card', bay);
    if (video) {
      ScrollTrigger.create({ trigger: bay, start: 'top bottom+=120%', once: true, onEnter: function () { video.src = video.dataset.src; video.load(); } });
      ScrollTrigger.create({ trigger: bay, start: 'top bottom', end: 'bottom top', onToggle: function (e) { if (e.isActive) video.play().catch(function () {}); else video.pause(); } });
    }
    ScrollTrigger.create({ trigger: bay, start: 'top center', end: 'bottom center', onToggle: function (e) {
      if (e.isActive) railLinks.forEach(function (a, j) { a.classList.toggle('is-active', j === i); });
    } });
    var scenery = $$('.bay__floor, .bay__light, .bay__track, .bay__rope', bay);
    gsap.timeline({ scrollTrigger: { trigger: bay, start: 'top top', end: 'bottom bottom', scrub: 1 } })
      .fromTo($('.bay__big', bay), { xPercent: 5 }, { xPercent: -45, ease: 'none', duration: 1 }, 0)
      .from(frame, { opacity: 0, y: 80, duration: .12 }, 0)
      .from($('.bay__rope', bay), { opacity: 0, y: 30, duration: .1 }, .03)
      .from($('.bay__plaque', bay), { opacity: 0, x: 30, duration: .1 }, .05)
      .to([$('.bay__plaque', bay)].concat(scenery), { opacity: 0, duration: .08 }, .22)
      .to(frame, { width: '100vw', height: '100vh', padding: 0, ease: 'power3.inOut', duration: .36 }, .22)
      .to(media, { scale: 1, ease: 'power3.inOut', duration: .36 }, .22)
      .to($('.bay__shade', bay), { opacity: 1, duration: .14 }, .5)
      .fromTo(card, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .14 }, .52)
      .to(media, { scale: 1.1, duration: .3, ease: 'none' }, .62)
      .to($('.bay__fade', bay), { opacity: 1, duration: .07 }, .95);
  });
  ScrollTrigger.create({ trigger: '#bays', start: 'top center', end: 'bottom center', toggleClass: { targets: rail, className: 'is-visible' } });

  /* ---- Detail room: vertical scroll becomes horizontal ---------------------------------- */
  var det = $('#details');
  if (det) {
    var strip = $('.details__strip', det);
    gsap.timeline({ scrollTrigger: { trigger: det, start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } })
      .to(strip, { x: function () { return -(strip.scrollWidth - window.innerWidth); }, ease: 'none', duration: 1 }, 0)
      .to($('.details__progress i', det), { scaleX: 1, ease: 'none', duration: 1 }, 0)
      .to($$('.detail img', det), { scale: 1, ease: 'none', duration: 1 }, 0);
    ScrollTrigger.create({ trigger: det, start: 'top center', end: 'bottom center', onToggle: function (e) { rail.classList.toggle('is-hidden', e.isActive); } });
  }

  /* ---- Visit photo parallax + reveals --------------------------------------------------- */
  if ($('.visit__photo img')) gsap.fromTo('.visit__photo img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.visit__photo', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.reveal').forEach(function (el) {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
