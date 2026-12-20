/* ============================================================
   Wedding invitation — content + behaviour
   ------------------------------------------------------------
   PART 1  CONFIG  ← the ONLY block you normally need to edit
   PART 2  Behaviour (no edits needed)
   ============================================================ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  PART 1 — EDITABLE DATA                                  ║
   ╚══════════════════════════════════════════════════════════╝ */
const CONFIG = {

  /* ---- the couple ---- */
  brideName:   "Isabella",
  groomName:   "Julian",
  coupleOrder: "bride-first",      // "bride-first" -> Isabella & Julian | "groom-first"
  joinWord:    "&",                // word shown between the two names ("and", "&" …)
  monogram:    "I | J",

  /* ---- families (exactly as printed on the card) ---- */
  brideParents: "Mr. & Mrs. Laurent",
  groomParents: "Mr. & Mrs. Whitfield",
  togetherWith: "together with",
  requestLine:  "request the pleasure of your presence",
  childrenLine: "to celebrate the marriage of their children",

  /* ---- date & time ----
     ISO date-time WITH the venue's UTC offset (drives countdown + calendar).
     Day name, month and "12th" suffix are derived automatically.
     Examples: Sri Lanka "+05:30", UK summer "+01:00", New York summer "-04:00". */
  dateTimeISO:   "2027-06-12T16:30:00+05:30",
  durationHours: 6,                               // length of the event (for calendar entries)
  timeText:      "From 4:00 P.M. onwards",        // shown on the card
  ceremonyText:  "Ceremony at 4:30 p.m.",         // small caps line under the time

  /* ---- venue ---- */
  venueName:   "The Grand Ballroom",
  venueDetail: "Rosewood Garden Hotel",
  venueCity:   "Colombo",
  venueLat:    6.9271,                            // coordinates used for the map + directions
  venueLng:    79.8612,
  mapZoom:     15,
  /* Optional overrides — leave "" to build from the coordinates above */
  mapEmbedURL: "",
  mapLinkURL:  "",

  /* ---- R.S.V.P. ---- */
  rsvpBy: "Kindly respond by 15th May 2027",
  phones: "Isabella  +94 77 000 0001\nJulian  +94 77 000 0002",   // one name per line
  /* The form has no server. It opens a pre-filled message to one (or both) of: */
  rsvpWhatsApp: "94770000001",                    // digits only, country code first. "" to disable
  rsvpEmail:    "rsvp@your-domain.example",       // "" to disable

  /* ---- gate / blessing wording (Sinhala by default; replace with any language) ---- */
  si: {
    welcomeLine:  "අපේ මගුල් ගෙදර ඇවිත් යන්න...",
    welcomeSmall: "ආරාධනාවයි",
    enterButton:  "සම්පූර්ණ ආරාධනාව බලන්න",
    blessing:     "සුබ මංගල දිනයක් වේවා"
  },
  /* English alternative:
  si: { welcomeLine: "Come celebrate with us…", welcomeSmall: "YOU ARE INVITED",
        enterButton: "Open Invitation", blessing: "With love & blessings" }, */

  /* ---- media ---- */
  coupleImage:     "assets/images/couple-placeholder.svg",  // transparent PNG/WebP/SVG works best
  heroVideo:       "",                                       // optional MP4 (e.g. "assets/video/couple.mp4"); "" = use image
  coupleAnimation: "sway",                                   // "sway" | "float" | "spin" | "none"
  musicFile:       "assets/audio/ambient-loop.wav",          // "" hides the music button
  musicVolume:     0.42                                      // 0–1
};


/* ╔══════════════════════════════════════════════════════════╗
   ║  PART 2 — BEHAVIOUR (no edits needed below)              ║
   ╚══════════════════════════════════════════════════════════╝ */
(function () {
  'use strict';

  const C = CONFIG;
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const pad2   = n => String(n).padStart(2, '0');
  const ordinal = n => {
    const v = n % 100;
    if (v >= 11 && v <= 13) return 'th';
    return ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th';
  };

  /* Parse the calendar date straight from the ISO string, so the card shows the
     venue's date regardless of where the guest's device is. */
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(C.dateTimeISO) || [];
  const Y = +m[1], M = +m[2], D = +m[3];
  const dow = DAYS[new Date(Date.UTC(Y, M - 1, D)).getUTCDay()];
  const target = new Date(C.dateTimeISO);                       // absolute moment (drives countdown/calendar)
  const coupleText = (C.coupleOrder === 'groom-first')
    ? `${C.groomName} ${C.joinWord} ${C.brideName}`
    : `${C.brideName} ${C.joinWord} ${C.groomName}`;
  const longDate = `${dow}, ${D}${ordinal(D)} ${MONTHS[M - 1]} ${Y}`;
  const locationText = [C.venueName, C.venueDetail, C.venueCity].filter(Boolean).join(', ');

  const mapQuery = `${C.venueLat},${C.venueLng}`;
  const mapEmbed = C.mapEmbedURL || `https://www.google.com/maps?q=${mapQuery}&z=${C.mapZoom || 15}&output=embed`;
  const mapLink  = C.mapLinkURL  || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  /* ---------------------------------------------------------
     0. FILL THE PAGE FROM CONFIG
     --------------------------------------------------------- */
  const text = (sel, value) => $$(sel).forEach(el => { el.textContent = value || ''; });

  document.title = `${coupleText} — Wedding Invitation`;
  $$('meta[property="og:title"], meta[name="twitter:title"]').forEach(el => { el.content = document.title; });

  text('[data-couple]',        coupleText);
  text('[data-bride-parents]', C.brideParents);
  text('[data-groom-parents]', C.groomParents);
  text('[data-together]',      C.togetherWith);
  text('[data-request]',       C.requestLine);
  text('[data-children]',      C.childrenLine);
  text('[data-year]',          String(Y));
  text('[data-month]',         MONTHS[M - 1].slice(0, 3).toUpperCase() + '.');
  text('[data-dow]',           dow.toUpperCase());
  text('[data-time]',          C.timeText);
  text('[data-ceremony]',      C.ceremonyText);
  text('[data-venue-name]',    C.venueName);
  text('[data-venue-detail]',  C.venueDetail);
  text('[data-venue-city]',    C.venueCity);
  text('[data-rsvp-by]',       C.rsvpBy);
  text('[data-phones]',        C.phones);
  text('[data-monogram]',      C.monogram);
  text('[data-long-date]',     `${longDate} · ${(C.timeText || '').replace(/^From\s*/i, '')}`);
  $$('[data-day]').forEach(el => { el.innerHTML = `${D}<sup>${ordinal(D)}</sup>`; });
  $$('[data-si]').forEach(el => { el.textContent = (C.si || {})[el.dataset.si] || ''; });

  $$('[data-map]').forEach(el => { el.src = mapEmbed; });
  $$('[data-map-link]').forEach(el => { el.href = mapLink; });

  $$('[data-couple-img]').forEach(img => {
    img.src = C.coupleImage;
    img.classList.add('anim-' + (C.coupleAnimation || 'sway'));
  });

  /* ---------------------------------------------------------
     1. WELCOME GATE → ENTER
     --------------------------------------------------------- */
  const welcome  = $('#welcome');
  const main     = $('#main');
  const enterBtn = $('#enter-btn');
  const navDots  = $('#nav-dots');
  const audio    = $('#bg-audio');
  const musicBtn = $('#music-btn');

  document.body.classList.add('locked');
  enterBtn.focus({ preventScroll: true });

  enterBtn.addEventListener('click', () => {
    welcome.classList.add('gone');
    main.hidden = false;
    document.body.classList.remove('locked');
    navDots.classList.add('show');
    window.scrollTo(0, 0);
    setTimeout(() => { welcome.style.display = 'none'; observeReveals(); }, reduceMotion ? 0 : 900);
    observeReveals();

    /* this click is the one moment browsers allow audio to start */
    if (C.musicFile) {
      audio.src = C.musicFile;
      audio.volume = typeof C.musicVolume === 'number' ? C.musicVolume : 0.45;
      musicBtn.hidden = false;
      audio.play().catch(() => { /* blocked: the toggle still works */ });
    }
  });

  /* ---------------------------------------------------------
     2. MUSIC TOGGLE
     --------------------------------------------------------- */
  let wasPlaying = false;
  const syncMusicUI = () => {
    const playing = !audio.paused;
    musicBtn.classList.toggle('playing', playing);
    musicBtn.setAttribute('aria-pressed', String(playing));
  };
  audio.addEventListener('play', syncMusicUI);
  audio.addEventListener('pause', syncMusicUI);
  musicBtn.addEventListener('click', () => {
    if (audio.paused) { if (!audio.src) audio.src = C.musicFile; audio.play().catch(() => {}); }
    else audio.pause();
  });
  /* be polite: silence when the tab is hidden, resume if it was playing */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { wasPlaying = !audio.paused; audio.pause(); }
    else if (wasPlaying) { audio.play().catch(() => {}); }
  });

  /* ---------------------------------------------------------
     3. AMBIENT: rotating light rays (generated DOM)
     --------------------------------------------------------- */
  (function rays() {
    if (reduceMotion) return;
    const wrap = $('#ray-wrap');
    const box = document.createElement('div');
    box.className = 'rays';
    const count = window.innerWidth < 600 ? 18 : 28;      // lighter on phones
    for (let i = 0; i < count; i++) {
      const r = document.createElement('span');
      r.className = 'ray';
      r.style.transform = `rotate(${i * (360 / count)}deg)`;
      r.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      box.appendChild(r);
    }
    wrap.appendChild(box);
  })();

  /* ---------------------------------------------------------
     4. AMBIENT: falling flowers & petals (single canvas)
     --------------------------------------------------------- */
  (function petals() {
    if (reduceMotion) return;
    const cv = $('#petal-canvas');
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const TINTS = [[195,169,224],[217,201,236],[237,228,247],[183,158,214],[200,174,125],[255,255,255]];
    const rnd = (a, b) => a + Math.random() * (b - a);
    let W, H, items = [], last = performance.now(), running = true;

    const make = spread => {
      const k = Math.random();
      return {
        kind: k < 0.42 ? 'flower' : (k < 0.82 ? 'petal' : 'speck'),
        x: Math.random() * W, y: spread ? Math.random() * H : -40 * dpr,
        r: rnd(3.5, 13) * dpr, vy: rnd(0.18, 0.62) * dpr, drift: rnd(0.4, 1.5) * dpr,
        phase: Math.random() * Math.PI * 2, sway: rnd(0.006, 0.016),
        rot: Math.random() * Math.PI * 2, spin: rnd(-0.012, 0.012),
        a: rnd(0.22, 0.58), tint: TINTS[(Math.random() * TINTS.length) | 0],
        petals: Math.random() < 0.5 ? 5 : 6
      };
    };

    const resize = () => {
      W = cv.width  = innerWidth  * dpr;
      H = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + 'px';
      cv.style.height = innerHeight + 'px';
      const n = Math.min(44, Math.round(innerWidth / 24));
      items = Array.from({ length: n }, () => make(true));
    };

    const fill = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

    function drawFlower(p, alpha) {
      ctx.fillStyle = fill(p.tint, alpha);
      for (let k = 0; k < p.petals; k++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 / p.petals) * k);
        ctx.beginPath();
        ctx.ellipse(0, -p.r * 0.72, p.r * 0.40, p.r * 0.78, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = `rgba(200,174,125,${(alpha * 0.9).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(0, 0, p.r * 0.30, 0, Math.PI * 2); ctx.fill();
    }

    function frame(now) {
      if (!running) return;
      const dt = Math.min((now - last) / 16.667, 3);   // normalise to 60fps so 120Hz screens don't run fast
      last = now;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < items.length; i++) {
        const p = items[i];
        p.phase += p.sway * dt;
        p.y += p.vy * dt;
        p.x += Math.sin(p.phase) * p.drift * dt;
        p.rot += p.spin * dt;
        if (p.y > H + 50 * dpr) { items[i] = make(false); continue; }

        const alpha = p.a * (0.72 + 0.28 * Math.sin(p.phase * 1.7));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === 'flower') drawFlower(p, alpha);
        else if (p.kind === 'petal') {
          ctx.fillStyle = fill(p.tint, alpha);
          ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.85, p.r * 0.42, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = fill(p.tint, alpha);
          ctx.beginPath(); ctx.arc(0, 0, p.r * 0.22, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }

    resize();
    let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(resize, 150); });
    /* don't burn battery in background tabs */
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
    requestAnimationFrame(frame);
  })();

  /* ---------------------------------------------------------
     5. COUNTDOWN
     --------------------------------------------------------- */
  (function countdown() {
    const d = $('#cd-days'), h = $('#cd-hours'), mi = $('#cd-mins'), s = $('#cd-secs'), done = $('#cd-done');
    if (!d || isNaN(target.getTime())) return;

    function tick() {
      const gap = target - Date.now();
      if (gap <= 0) {
        d.textContent = h.textContent = mi.textContent = s.textContent = '00';
        done.hidden = false;
        return false;
      }
      const sec = Math.floor(gap / 1000);
      d.textContent  = pad2(Math.floor(sec / 86400));
      h.textContent  = pad2(Math.floor(sec % 86400 / 3600));
      mi.textContent = pad2(Math.floor(sec % 3600 / 60));
      s.textContent  = pad2(sec % 60);
      return true;
    }
    if (tick()) {
      const id = setInterval(() => { if (!tick()) clearInterval(id); }, 1000);
    }
  })();

  /* ---------------------------------------------------------
     6. ADD TO CALENDAR (Google link + downloadable .ics)
     --------------------------------------------------------- */
  (function calendar() {
    if (isNaN(target.getTime())) return;
    const end = new Date(target.getTime() + (C.durationHours || 4) * 3600 * 1000);
    const stamp = dt => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const title = `Wedding of ${coupleText}`;
    const details = `${C.requestLine || ''} ${C.childrenLine || ''}`.trim();

    const g = $('[data-cal-google]');
    if (g) {
      g.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
        + `&text=${encodeURIComponent(title)}`
        + `&dates=${stamp(target)}/${stamp(end)}`
        + `&details=${encodeURIComponent(details)}`
        + `&location=${encodeURIComponent(locationText)}`;
    }

    const esc = s => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${stamp(target)}-wedding@invitation`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(target)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${esc(title)}`,
      `DESCRIPTION:${esc(details)}`,
      `LOCATION:${esc(locationText)}`,
      `GEO:${C.venueLat};${C.venueLng}`,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');

    const btn = $('[data-cal-ics]');
    if (btn) btn.addEventListener('click', () => {
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: 'wedding-invitation.ics' });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  })();

  /* ---------------------------------------------------------
     7. SCROLL REVEAL (IntersectionObserver)
     --------------------------------------------------------- */
  function observeReveals() {
    const els = $$('.reveal:not(.in)');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    if (!observeReveals.io) {
      observeReveals.io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in'); observeReveals.io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    }
    els.forEach(el => observeReveals.io.observe(el));
  }

  /* ---------------------------------------------------------
     8. NAV-DOT SCROLLSPY (IntersectionObserver on a thin band)
     --------------------------------------------------------- */
  (function scrollspy() {
    const links = $$('#nav-dots a');
    const byId = Object.fromEntries(links.map(a => [a.dataset.target, a]));
    const setActive = id => links.forEach(a => a.classList.toggle('active', a === byId[id]));
    setActive(links[0] && links[0].dataset.target);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    links.forEach(a => { const s = document.getElementById(a.dataset.target); if (s) io.observe(s); });
  })();

  /* ---------------------------------------------------------
     9. OPTIONAL HERO VIDEO (fetched only once visible)
     --------------------------------------------------------- */
  (function heroVideo() {
    if (!C.heroVideo) return;
    const banner = $('.card-banner');
    const img = $('img', banner);
    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
    v.setAttribute('playsinline', ''); v.setAttribute('aria-label', 'The bride and groom');
    v.poster = C.coupleImage;
    const load = () => { v.src = C.heroVideo; v.play().catch(() => {}); };
    img.replaceWith(v);
    if (reduceMotion) return;                              // keep the still poster
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: '300px' });
      io.observe(v);
    } else load();
  })();

  /* ---------------------------------------------------------
     10. RSVP — opens WhatsApp / email with a pre-filled message
     --------------------------------------------------------- */
  (function rsvp() {
    const form = $('#rsvp-form');
    if (!form) return;
    const status = $('[data-rsvp-status]', form);
    const submit = $('[data-rsvp-submit]', form);
    const mailBtn = $('[data-rsvp-email]', form);
    const wa = (C.rsvpWhatsApp || '').replace(/\D/g, '');
    const email = (C.rsvpEmail || '').trim();

    if (!wa && !email) { submit.disabled = true; status.textContent = 'RSVP contact details have not been set up yet.'; return; }
    if (!wa) submit.textContent = 'Send R.S.V.P. by Email';
    if (wa && email) mailBtn.hidden = false;

    function collect() {
      const f = new FormData(form);
      const name = (f.get('name') || '').toString().trim();
      const nameInput = form.elements.name;
      nameInput.classList.toggle('invalid', !name);
      if (!name) { nameInput.focus(); status.textContent = 'Please enter your name.'; return null; }
      if (f.get('bot-field')) return null;                  // honeypot
      const attending = f.get('attend') === 'Yes';
      const lines = [
        `R.S.V.P. — ${coupleText}`,
        `Name: ${name}`,
        f.get('phone') ? `Phone: ${f.get('phone')}` : '',
        `Attending: ${attending ? 'Yes, with pleasure' : 'Sadly, no'}`,
        attending ? `Guests: ${f.get('guests') || 1}` : '',
        f.get('message') ? `Message: ${f.get('message')}` : ''
      ].filter(Boolean);
      return lines.join('\n');
    }
    const done = msg => { status.textContent = msg; };

    form.addEventListener('submit', e => {
      e.preventDefault();
      const body = collect(); if (!body) return;
      if (wa) {
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
        done('Thank you! Your message is ready in WhatsApp — just press send. 💜');
      } else {
        location.href = `mailto:${email}?subject=${encodeURIComponent('R.S.V.P. — ' + coupleText)}&body=${encodeURIComponent(body)}`;
        done('Thank you! Your email app should open — just press send. 💜');
      }
    });
    mailBtn.addEventListener('click', () => {
      const body = collect(); if (!body) return;
      location.href = `mailto:${email}?subject=${encodeURIComponent('R.S.V.P. — ' + coupleText)}&body=${encodeURIComponent(body)}`;
      done('Thank you! Your email app should open — just press send. 💜');
    });
    form.addEventListener('input', e => { if (e.target.classList) e.target.classList.remove('invalid'); status.textContent = ''; });
  })();
})();
