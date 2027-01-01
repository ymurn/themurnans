/* ==========================================================================
   THE MURNANS · the New Year's letter, in its envelope
   The first time someone scrolls down to the letter it is still sealed. The
   flap lifts, the folded sheet slides out, and it opens out fold by fold into
   the letter while the envelope drops away. About three seconds, once.

   For a year whose letter says "envelope": true (assets/js/years/YYYY.js).
   After it has been opened this browser remembers, and the letter is simply
   there on later visits. Add ?envelope to the address to see it sealed again.

   Skipped, leaving the letter as on any other year page, for anyone who has
   asked for less motion, with ?motion=off, and when the page opens further
   down than the letter. Press the envelope to have the letter straight away.
   Turning the phone or resizing the window finishes it on the spot.

   The real letter is in the page the whole time, holding its own space, so
   nothing below it moves and a screen reader can read it at any point. What
   unfolds is a set of copies, one a fold, each showing its own slice. They
   are measured from the real letter and land exactly on it, and then it takes
   their place.

   Styles: the .env rules in assets/css/year.css. Loads after year.js, which
   draws the letter, and before site.js, which would start its usual reveal.
   ========================================================================== */

(() => {
  'use strict';

  const Y = window.MW_YEAR;
  const letter = document.querySelector('.yletter .letter');
  if (!Y || !Y.letter || !Y.letter.envelope || !letter || !letter.animate) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (/[?&]motion=off\b/.test(location.search)) return;

  const KEY = `mw-letter-${Y.year}`;
  const again = /[?&]envelope\b/.test(location.search);
  try { if (!again && localStorage.getItem(KEY)) return; } catch (e) { /* no storage: it just plays */ }

  /* ── The envelope, sealed ───────────────────────────────────────────── */

  const stage = document.createElement('div');
  stage.className = 'env-stage';
  letter.before(stage);
  stage.append(letter);
  letter.removeAttribute('data-reveal');
  letter.classList.add('is-sealed');

  const env = document.createElement('div');
  env.className = 'env';
  env.setAttribute('aria-hidden', 'true');
  stage.append(env);

  // width, height, depth of the flap, how far the pocket is cut down in the
  // middle, and the space above for the flap to open into
  let E, B, F, CUT, TOP;

  const NS = 'viewBox="0 0 %w %h" width="%w" height="%h" fill="none"';
  const svg = (w, h, inner) => `<svg ${NS.replace(/%w/g, w).replace(/%h/g, h)}>${inner}</svg>`;

  function build() {
    const W = stage.clientWidth;
    E = Math.round(Math.max(240, Math.min(W - 8, 480, (innerHeight - 170) / 1.06)));
    B = Math.round(E * .64);
    F = Math.round(B * .6);
    TOP = F + 24;
    CUT = Math.round(F * .52);
    const r = 13, k = 3, m = E / 2;
    // the flap comes to a soft point, well past the cut in the pocket behind it
    const point = `L${m + 18} ${F - 18 * F / m}Q${m} ${F + 2} ${m - 18} ${F - 18 * F / m}`;
    const flap = `M1 ${k}Q1 1 ${k} 1H${E - k}Q${E - 1} 1 ${E - 1} ${k}${point}Z`;
    // open, it has no line along the hinge: the envelope's own top edge is there
    const open = `M${E - 1} 0${point}L1 0`;
    const pocket = `M1 ${k}L${m} ${CUT}L${E - 1} ${k}V${B - 1 - r}Q${E - 1} ${B - 1} ${E - 1 - r} ${B - 1}H${1 + r}Q1 ${B - 1} 1 ${B - 1 - r}Z`;
    const seam = `M5 ${B - 5}L${m - 20} ${CUT + 16}Q${m} ${CUT + 1} ${m + 20} ${CUT + 16}L${E - 5} ${B - 5}`;
    const inset = 11;
    const liner = `M${inset * 2.1} ${inset}H${E - inset * 2.1}L${m + 15} ${F - 15 * F / m - inset * .9}Q${m} ${F - inset * .9} ${m - 15} ${F - 15 * F / m - inset * .9}Z`;

    env.style.setProperty('--e', `${E}px`);
    env.style.setProperty('--h', `${B}px`);
    env.style.setProperty('--f', `${F}px`);
    env.style.setProperty('--top', `${TOP}px`);
    env.innerHTML = `
      <div class="env__back"></div>
      <div class="env__sheet"></div>
      <div class="env__pocket">${svg(E, B, `
        <path class="env__paper" d="${pocket}"/>
        <path class="env__fold" d="${seam}"/>`)}</div>
      <div class="env__flap"><div class="env__hinge">
        <div class="env__in">${svg(E, F + 4, `<g transform="matrix(1 0 0 -1 0 ${F})"><path class="env__paper" d="${open}"/><path class="env__liner" d="${liner}"/></g>`)}</div>
        <div class="env__out">${svg(E, F + 4, `<path class="env__paper" d="${flap}"/>`)}
          <img class="env__seal" src="assets/art/bear-tiger-logo-round.png" alt="" width="340" height="340"></div>
      </div></div>`;
  }

  /* ── The sheet, folded ──────────────────────────────────────────────── */

  let folds = [];

  function fold() {
    const sheet = env.querySelector('.env__sheet');
    const box = getComputedStyle(letter);
    const w = parseFloat(box.width);
    const h = parseFloat(box.height);
    const s = (E - 28) / w;                          // it goes in a little narrower than the envelope
    const n = Math.max(2, Math.min(6, Math.ceil(h * s / (B - 22))));
    const each = h / n;

    sheet.textContent = '';
    sheet.style.width = `${w}px`;
    sheet.style.height = `${each}px`;
    sheet.style.marginLeft = `${-w / 2}px`;
    folds = Array.from({ length: n }, (_, i) => {
      const el = document.createElement('div');
      el.className = 'env__leaf';
      // a pixel longer than its share, under the next one, so no gap can show
      el.style.height = `${each + (i < n - 1 ? 1 : 0)}px`;
      const copy = letter.cloneNode(true);
      copy.classList.remove('is-sealed');
      copy.style.top = `${-i * each}px`;
      copy.style.width = `${w}px`;
      copy.style.height = `${h}px`;
      copy.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
      const shade = document.createElement('i');
      shade.className = 'env__shade';
      const edge = document.createElement('i');
      edge.className = 'env__edge';
      el.append(copy, shade);
      if (i < n - 1) el.append(edge);
      sheet.append(el);
      return { el, shade, edge };
    });
    return { sheet, s, each };
  }

  /* ── Opening ────────────────────────────────────────────────────────── */

  const IN_OUT = 'cubic-bezier(.62, 0, .2, 1)';
  const OUT = 'cubic-bezier(.16, 1, .3, 1)';
  const FLAP = 600, RISE = 1250, DROP = 2000;  // when each part sets off
  const CLEAR = 330;                           // the envelope is off the sheet this long after DROP
  const LEAF = 760, STEP = 120;                // one fold opening, and the wait before the next
  // the same curve CSS would draw, for working out the folds: x in, y out
  const curve = (x1, y1, x2, y2) => x => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const b = (p, q, u) => 3 * (1 - u) ** 2 * u * p + 3 * (1 - u) * u * u * q + u ** 3;
    let lo = 0, hi = 1;
    for (let i = 0; i < 24; i++) { const u = (lo + hi) / 2; if (b(x1, x2, u) < x) lo = u; else hi = u; }
    return b(y1, y2, lo);
  };
  const EYE = 1800;                            // how far off the folds are seen from, in px
  const SWING = curve(.35, 0, .15, 1);
  let state = 'sealed';
  let anims = [];

  function open() {
    if (state !== 'sealed') return;
    state = 'opening';
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* fine */ }

    const { sheet, s, each } = fold();
    const $ = q => env.querySelector(q);
    const run = (el, frames, duration, delay, easing) =>
      anims.push(el.animate(frames, { duration, delay, easing, fill: 'both' }));

    // the flap goes up and over, and from halfway it is behind the sheet
    run($('.env__hinge'), [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], 850, FLAP, IN_OUT);
    run($('.env__flap'), [{ zIndex: 4 }, { zIndex: 4, offset: .5 }, { zIndex: 1, offset: .5 }, { zIndex: 1 }], 850, FLAP, 'linear');

    // the sheet, still folded, slides up until only its foot is in the pocket
    const inside = TOP + 11;
    const risen = Math.max(0, TOP + CUT + 14 - each * s);
    const at = (y, k) => ({ transform: `translateY(${y}px) scale(${k})` });
    run(sheet, [at(inside, s), at(risen, s)], 850, RISE, IN_OUT);

    // the envelope drops off it, and only fades once it is clear of the words;
    // the sheet, now in front, comes to its place at full size
    ['.env__back', '.env__pocket', '.env__flap'].forEach(q => {
      run($(q), [{ translate: '0 0' }, { translate: `0 ${Math.round(B * 1.1)}px` }], 800, DROP, 'cubic-bezier(.45, 0, .7, .6)');
      run($(q), [{ opacity: 1 }, { opacity: 0 }], 260, DROP + CLEAR, 'linear');
    });
    run(sheet, [{ zIndex: 2 }, { zIndex: 5 }], 1, DROP + CLEAR, 'linear');
    anims.push(sheet.animate([at(risen, s), at(0, 1)],
      { duration: 1150, delay: DROP + 120, easing: IN_OUT, fill: 'forwards' }));

    // The folds open like a map, leaning away from you and toward you by turns,
    // each from the foot of the one above. A fold is not there at all until it
    // starts to open: packed behind the front one it would show at the corners.
    // Where each one is depends on all those above it, so the whole movement
    // is worked out beforehand, a step every 20ms.
    const from = DROP + CLEAR - 60;
    const total = LEAF + (folds.length - 2) * STEP;
    const steps = Math.ceil(total / 20);
    const moves = folds.map(() => ({ el: [], shade: [] }));
    for (let k = 0; k <= steps; k++) {
      let y = each, z = 0;
      for (let i = 1; i < folds.length; i++) {
        const way = i % 2 ? -1 : 1;
        // one leaning away starts exactly edge on to the eye, which is level
        // with the top of the sheet; any further and its back would show
        const shut = way < 0 ? Math.min(90, Math.atan2(EYE - z, y) * 180 / Math.PI) : 90;
        const a = (1 - SWING((k / steps * total - (i - 1) * STEP) / LEAF)) * shut;
        const rad = a * Math.PI / 180;
        moves[i].el.push({ transform: `perspective(${EYE}px) translate3d(0, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${(way * a).toFixed(3)}deg)` });
        moves[i].shade.push({ opacity: +(Math.sin(rad) * (way < 0 ? .3 : .12)).toFixed(3) });
        y += each * Math.cos(rad);
        z += way * each * Math.sin(rad);
      }
    }
    folds.forEach(({ el, shade, edge }, i) => {
      const starts = from + (i - 1) * STEP;
      if (i) {
        run(el, moves[i].el, total, from, 'linear');
        run(shade, moves[i].shade, total, from, 'linear');
        run(el, [{ opacity: 0 }, { opacity: 1 }], 1, starts, 'linear');
      }
      // the line along the foot belongs to whichever fold is last for now
      if (i < folds.length - 1) run(edge, [{ opacity: 1 }, { opacity: 0 }], 90, starts + STEP + 20, 'linear');
    });

    Promise.all(anims.map(a => a.finished)).then(land, () => {});
  }

  // the copies come off and the letter itself is there; its tilt and its
  // printed color arrive last, as they do all over the site
  function land() {
    if (state === 'open') return;
    const played = state === 'opening';
    state = 'open';
    [near, past, gone].forEach(o => o.disconnect());
    removeEventListener('resize', finish);
    letter.classList.remove('is-sealed');
    anims.forEach(a => a.cancel());
    env.remove();
    if (!played) return;
    const box = getComputedStyle(letter);
    letter.animate([
      { rotate: '0deg', boxShadow: '0 0 0 transparent' },
      { rotate: box.rotate, boxShadow: box.boxShadow },
    ], { duration: 600, easing: OUT });
  }

  // a phone's own bars sliding away is not a new size, so only the width counts
  let width = innerWidth;
  function finish() {
    if (innerWidth === width) return;
    width = innerWidth;
    if (state === 'sealed') build(); else land();
  }

  build();
  addEventListener('resize', finish);
  env.addEventListener('click', () => { if (state === 'sealed') open(); else land(); });

  // opens once most of it is in view
  const near = new IntersectionObserver(es => {
    const e = es[es.length - 1];
    if (e.intersectionRatio > .15) env.classList.add('is-here');
    if (e.intersectionRatio >= .8) open();
  }, { threshold: [0, .2, .8, 1] });
  near.observe(env);

  // Gone past before it could open, by a fast scroll, a jump to the end of the
  // page or a link further down: no show, just the letter, so that coming back
  // up never meets an empty space. It hasn't been seen, so it keeps for next
  // time. The margin reaches far above the screen, because an observer says
  // nothing about something that goes from below the screen to above it.
  const past = new IntersectionObserver(es => {
    if (state === 'sealed' && es[es.length - 1].boundingClientRect.bottom < 0) land();
  }, { rootMargin: '99999px 0px 0px 0px', threshold: [0, 1] });
  past.observe(env);
  const gone = new IntersectionObserver(es => {
    const e = es[es.length - 1];
    if (state === 'sealed' && !e.isIntersecting && e.boundingClientRect.bottom < 0) land();
  });
  gone.observe(env);
})();
