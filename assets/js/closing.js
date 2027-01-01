/* ==========================================================================
   THE MURNANS · the band every long page ends on
   Every year's Christmas card, in one row that plays by itself. The card at
   the front is big and lines up with the heading; the rest wait beside it
   and run off the right edge. After the last year it goes round to the
   first. Under it a line for each year, the front one filling up until the
   next card is due, and a button to stop it. Last, the two things we would
   rather someone did next, as quiet text links.

   Which card is in front to begin with: the one after this page's own year,
   going round, so the newest year's page starts again from 2022 and the card
   of the page you are on is always the last to come up. A trip page starts
   on the first year.

   It waits while a mouse is over the cards, while the keyboard is on them,
   while the band is off the screen, and while the tab is in the background.
   Swiping, or picking a card or a year, stops it for good, so a card someone
   chose is never taken away; the button starts it again. With reduced motion
   on it never plays, and the cards change without sliding.

   How it moves: one number, "at", says which card is in front, and can be
   between two. Every card gets its distance from the front as --d, and
   year.css works out its place and size from that. So playing, swiping and
   picking a year are all the same movement, and nothing here measures the
   page except a swipe, once, as it begins.

   Used by the year pages (assets/js/year.js) and by the trip pages
   (assets/js/trip.js). It reads assets/js/years/index.js for the years, so
   a year added there turns up here on every page by itself.

     host   the .band to fill, usually #closing
     here   the year whose page this is, or null
     k      the line above the heading
     title  the heading
     text   a line under it, if any
   Styles: the .yclose and .ycar rules in assets/css/year.css, where --dwell
   is how long each card stays.
   ========================================================================== */

window.MW_CLOSING = function closing(host, opts) {
  'use strict';

  const o = opts || {};
  // a year marked "hidden" in years/index.js gets a card on its own page only
  const YEARS = (window.MW_YEARS || []).filter(y => !y.hidden || y.year === o.here);
  if (!host || !YEARS.length) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const OFF = { gold: '--gold', sage: '--sage-500', rose: '--rose', coral: '--coral', blue: '--blue', khaki: '--khaki' };
  const ARROW = '<svg width="15" height="9" viewBox="0 0 15 9" fill="none" aria-hidden="true"><path d="M0 4.5h13M10 1l3.5 3.5L10 8" stroke="currentColor" stroke-width="1.2"/></svg>';
  const GO = '<svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>';
  const PAUSE = '<svg class="ycar__pause" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3" height="10" rx=".5"/><rect x="7" y="1" width="3" height="10" rx=".5"/></svg>';
  const PLAY = '<svg class="ycar__play" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.2v9.6a.4.4 0 0 0 .6.35l7.6-4.8a.4.4 0 0 0 0-.7L3.6.85A.4.4 0 0 0 3 1.2z"/></svg>';

  const n = YEARS.length;
  const here = YEARS.findIndex(y => y.year === o.here);
  const first = here === -1 ? 0 : (here + 1) % n;
  const mod = (a, b) => ((a % b) + b) % b;
  const tag = i => i === here ? 'You’re here'
    : i !== first ? ''
    : here === n - 1 ? 'From the start' : 'Next';

  const pic = y => {
    if (!y.card) {
      return `<span class="ycard-blank" aria-hidden="true"><span class="ycard-blank__year">${esc(y.year)}</span><span class="ycard-blank__note">Card to come</span></span>`;
    }
    const base = `assets/art/cards/${y.card}`;
    return `<img src="${base}-sm.jpg" srcset="${base}-sm.jpg 560w, ${base}.jpg 1400w" sizes="(max-width: 700px) 80vw, 560px" width="1400" height="1000" alt="" loading="lazy" decoding="async" draggable="false">`;
  };

  const card = (y, i) => {
    const t = tag(i);
    // the page you are on is not a link to itself
    const link = i === here ? 'aria-current="page"' : `href="${esc(y.year)}.html"`;
    return `
          <li class="ycar__item" style="--off:var(${OFF[y.off] || '--blue'});--d:${mod(i - first + 1, n) - 1}">
            <a class="ycar__card" ${link} draggable="false" aria-label="${esc(y.year)}: ${esc(y.title)}${t ? ` (${esc(t)})` : ''}">
              <span class="ycar__pic">${pic(y)}</span>
              <span class="ycar__cap">
                <span class="ycar__words">
                  <span class="ycar__year">${esc(y.year)}${t ? `<span class="ycar__tag">${esc(t)}</span>` : ''}</span>
                  <span class="ycar__title">${esc(y.title)}</span>
                </span>
                ${i === here ? '' : `<span class="ycar__go">${GO}</span>`}
              </span>
            </a>
          </li>`;
  };

  host.classList.add('has-ycar');
  host.innerHTML = `
    <div class="shell">
      <div class="yclose" style="--n:${n}">
        <div class="stack gap-m yclose__text">
          <span class="eyebrow eyebrow--brass" data-reveal="fade">${esc(o.k || 'After the Wedding')}</span>
          <h2 class="t-xl" data-split>${esc(o.title || 'Keep reading.')}</h2>
          ${o.text ? `<p class="lede" data-reveal="up" style="--d:120ms">${esc(o.text)}</p>` : ''}
        </div>
        <div class="ycar" role="group" aria-roledescription="carousel" aria-label="Every year's Christmas card">
          <div class="ycar__stage" data-reveal="up">
            <ul class="ycar__row">${YEARS.map(card).join('')}
            </ul>
          </div>
          <div class="ycar__bar">
            <div class="ycar__segs" role="group" aria-label="Pick a year">${YEARS.map(y => `
              <button class="ycar__seg" type="button" aria-label="Show the ${esc(y.year)} card"><span class="ycar__line"></span>${esc(y.year)}</button>`).join('')}
            </div>
            <button class="ycar__toggle" type="button">${PAUSE}${PLAY}</button>
          </div>
        </div>
        <div class="yclose__links">
          <a class="yclose__link" href="highlights.html">View highlights ${ARROW}</a>
          <a class="yclose__link" href="https://www.instagram.com/themurnans/" target="_blank" rel="noopener">Follow @themurnans ${ARROW}</a>
        </div>
      </div>
    </div>`;

  const car = host.querySelector('.ycar');
  const row = car.querySelector('.ycar__row');
  const items = [...row.children];
  const segs = [...car.querySelectorAll('.ycar__seg')];
  const toggle = car.querySelector('.ycar__toggle');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    || /[?&]motion=off\b/.test(location.search);

  let at = first;       // where the row is, in cards
  let to = first;       // where it is going, always a whole card
  let v = 0;            // cards a second
  let pull = 0;         // how firmly it is pulled there
  let ramp = 0;         // seconds taken to reach that pull, so playing starts gently
  let since = 0;
  let last = 0;
  let frame = 0;

  function draw() {
    items.forEach((el, i) => el.style.setProperty('--d', (mod(i - at + 1, n) - 1).toFixed(4)));
  }

  function light() {
    const on = mod(to, n);
    items.forEach((el, i) => el.classList.toggle('is-on', i === on));
    segs.forEach((el, i) => {
      el.classList.toggle('is-on', i === on);
      el.setAttribute('aria-pressed', String(i === on));
    });
  }

  // a spring with no bounce in it
  function tick(now) {
    let dt = Math.min(.05, (now - last) / 1000);
    last = now;
    while (dt > 0) {
      const h = Math.min(dt, .008);
      since += h;
      const k = pull * (ramp ? Math.min(1, since / ramp) : 1);
      v += (k * (to - at) - 2 * Math.sqrt(k) * v) * h;
      at += v * h;
      dt -= h;
    }
    if (Math.abs(to - at) < .0008 && Math.abs(v) < .008) {
      at = to = mod(to, n);
      v = 0;
      frame = 0;
      draw();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function go(target, byHand) {
    to = target;
    light();
    if (still) { at = to = mod(to, n); draw(); return; }
    pull = byHand ? 130 : 48;
    ramp = byHand ? 0 : .35;
    since = 0;
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }

  /* ── Playing. The line filling up under the front year is the clock: when
     its CSS animation ends the next card comes up, so the two can't drift. */

  let playing = !still;
  const waits = new Set();
  const wait = (why, on) => {
    waits[on ? 'add' : 'delete'](why);
    car.classList.toggle('is-waiting', waits.size > 0);
  };
  const play = on => {
    playing = on;
    car.classList.toggle('is-playing', on);
    toggle.setAttribute('aria-label', on ? 'Stop the cards moving' : 'Play the cards');
  };
  const stop = () => { if (playing) play(false); };

  if (still) toggle.hidden = true;
  toggle.addEventListener('click', () => play(!playing));
  car.addEventListener('animationend', e => {
    if (e.animationName === 'ycar-fill' && playing) go(to + 1, false);
  });

  wait('away', true);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => wait('away', !es[es.length - 1].isIntersecting), { threshold: .6 }).observe(row);
    // the back-to-top button would sit on the links (see year.css)
    new IntersectionObserver(es => document.body.classList.toggle('at-closing', es[es.length - 1].isIntersecting), { threshold: .7 })
      .observe(host.querySelector('.yclose'));
    // the cards waiting off the right edge are fetched before they are needed
    const near = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      near.disconnect();
      row.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    }, { rootMargin: '800px 0px' });
    near.observe(row);
  } else wait('away', false);
  document.addEventListener('visibilitychange', () => wait('hidden', document.hidden));
  row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') wait('mouse', true); });
  row.addEventListener('pointerleave', () => wait('mouse', false));

  /* ── By hand ─────────────────────────────────────────────────────────── */

  segs.forEach((el, i) => el.addEventListener('click', () => {
    stop();
    // the short way round
    const by = mod(i - to, n);
    go(to + (by > n / 2 ? by - n : by), true);
  }));

  // tabbing to a card brings it to the front, so Enter opens what you see
  row.addEventListener('focusin', e => {
    if (!e.target.matches(':focus-visible')) return;
    wait('keys', true);
    const i = items.indexOf(e.target.closest('.ycar__item'));
    if (i > -1 && i !== mod(to, n)) go(to + mod(i - to, n), true);
  });
  row.addEventListener('focusout', () => wait('keys', false));

  let grab = null;      // a press on the row: where it began and how fast it is going
  let pressed = -1;     // which card was in front when it began
  let slid = false;     // whether it turned into a swipe

  row.addEventListener('pointerdown', e => {
    if (e.button || !e.isPrimary) return;
    pressed = mod(to, n);
    slid = false;
    grab = { id: e.pointerId, x: e.clientX, at, from: to, px: 0, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  });

  row.addEventListener('pointermove', e => {
    if (!grab || e.pointerId !== grab.id) return;
    const dx = e.clientX - grab.x;
    if (!slid) {
      if (Math.abs(dx) < 8) return;
      slid = true;
      stop();
      cancelAnimationFrame(frame);
      frame = 0;
      grab.at = at;
      grab.px = items[0].offsetWidth + 16;
      row.setPointerCapture(e.pointerId);
      row.classList.add('is-held');
    }
    const dt = Math.max(1, e.timeStamp - grab.lastT);
    grab.v = .6 * grab.v + .4 * (-(e.clientX - grab.lastX) / grab.px / dt * 1000);
    grab.lastX = e.clientX;
    grab.lastT = e.timeStamp;
    at = grab.at - dx / grab.px;
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); });
  });

  const release = e => {
    if (!grab || e.pointerId !== grab.id) return;
    const g = grab;
    grab = null;
    row.classList.remove('is-held');
    if (!slid) return;
    cancelAnimationFrame(frame);
    frame = 0;
    const flick = e.timeStamp - g.lastT < 90 ? g.v : 0;
    v = still ? 0 : flick;
    // one card a swipe, whichever way it was thrown
    const aim = Math.round(at + flick * .2);
    go(Math.max(g.from - 1, Math.min(g.from + 1, aim)), true);
  };
  row.addEventListener('pointerup', release);
  row.addEventListener('pointercancel', release);

  // the end of a swipe is not a click, and a card at the side comes to the
  // front before it opens anything
  row.addEventListener('click', e => {
    if (slid) { slid = false; e.preventDefault(); return; }
    const i = items.indexOf(e.target.closest('.ycar__item'));
    if (i === -1 || !e.detail || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (i === pressed) return;
    e.preventDefault();
    stop();
    go(to + mod(i - to, n), true);
  });

  light();
  play(playing);
};
