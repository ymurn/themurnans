/* ==========================================================================
   THE MURNANS · the New Year's hero, the part that plays
   Temporary, with assets/css/newyear.css, which has the why.

   The card and the headline bake themselves in CSS. This makes it snow, makes
   the letters hop, and runs the year: the film's twelve photos in the card's
   frame, each arriving the way its month does in the film, then back to the
   cookies for a breath, and round again. It waits while the film is open.

   Does nothing once the hero above is back to The Bear & the Tiger.
   ========================================================================== */

(() => {
  'use strict';
  const ny = document.querySelector('.ny');
  if (!ny) return;
  const $ = (s, r = ny) => r.querySelector(s), $$ = (s, r = ny) => [...r.querySelectorAll(s)];
  const film = $('.ny__film'), poster = $('.tube__poster', film), pause = $('.ny__pause');

  /* A picture that does not arrive is asked for once more. If a letter still
     will not come, the headline goes back to being type, with no hole in it. */
  $$('.ny__title img, .ny__cookie img').forEach(img => {
    const src = img.getAttribute('src');
    const again = () => {
      if (!img.dataset.again) { img.dataset.again = '1'; setTimeout(() => { img.src = `${src}?again`; }, 400); return; }
      const title = img.closest('.ny__title');
      if (title) { title.className = 'ny__title ny__title--type'; title.textContent = title.getAttribute('aria-label'); }
      else img.style.visibility = 'hidden';
    };
    img.addEventListener('error', again);
    if (img.complete && !img.naturalWidth) again();
  });

  /* ── The film ────────────────────────────────────────────────────────── */
  /* It opens over the page, in the same sky and the same frame as the card, with
     David and Yinja looking over the top of it, and the year to read after. Opened off the disk, where YouTube will not embed, the
     press goes through to site.js, which opens the film in a new tab. */
  const cinema = document.createElement('dialog');
  cinema.className = 'ny-cinema';
  cinema.setAttribute('aria-label', film.dataset.title);
  cinema.innerHTML = `
    <div class="ny-cinema__show">
      <img class="ny-cinema__who" src="assets/art/newyear/c-david.webp" alt="" width="516" height="678">
      <img class="ny-cinema__who ny-cinema__who--y" src="assets/art/newyear/c-yinja.webp" alt="" width="524" height="695">
      <div class="ny-cinema__screen"></div>
      <div class="ny-cinema__foot"><p class="ny-cinema__name"></p></div>
    </div>
    <button class="ny-cinema__x" type="button" autofocus aria-label="Close the film">Close<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="M2 2l12 12M14 2 2 14"/></svg></button>`;
  $('.ny-cinema__name', cinema).textContent = film.dataset.title;
  const onward = $('.ny__foot .btn--ghost').cloneNode(true);
  onward.classList.remove('btn--ghost');
  $('.ny-cinema__foot', cinema).append(onward);
  ny.append(cinema);                         // in the section, for its buttons and its sky
  let watching = () => {};                   // the reel and the snow wait while it is open
  const watch = () => {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${film.dataset.video}?autoplay=1&rel=0&playsinline=1`;
    frame.title = film.dataset.title;
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    // the board stays up until the player has something to show, not its black
    const screen = $('.ny-cinema__screen', cinema), ready = () => { if (frame.isConnected) screen.classList.add('is-in'); };
    screen.classList.remove('is-in');
    frame.addEventListener('load', () => setTimeout(ready, 600));
    setTimeout(ready, 3500);
    screen.replaceChildren(frame);
    cinema.showModal();
    document.documentElement.classList.add('is-at-cinema');
    watching(true);
  };
  cinema.addEventListener('close', () => {
    $('.ny-cinema__screen', cinema).textContent = '';      // which stops it
    document.documentElement.classList.remove('is-at-cinema');
    watching(false);
  });
  // the X, or anywhere that is not the film or the way on to the year
  cinema.addEventListener('click', e => { if (!e.target.closest('a')) cinema.close(); });
  film.addEventListener('click', e => {
    if (location.protocol === 'file:' || !e.target.closest('.tube__poster')) return;
    e.stopPropagation();
    watch();
  }, true);
  $('.ny__play').addEventListener('click', () => poster.click());

  const ART = 'assets/art/newyear/';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]motion=off\b/.test(location.search);

  /* ── The snow ────────────────────────────────────────────────────────── */
  /* Sugar at three depths, soft the way snow is in a photograph: fine and slow at
     the back, a few big blurred ones close by. Among it, a handful of iced
     snowflake cookies, rocking down rather than spinning. Held still when motion
     is off. */
  const snow = (() => {
    const cv = document.createElement('canvas'), x = cv.getContext('2d');
    cv.className = 'ny__snow';
    cv.setAttribute('aria-hidden', 'true');
    ny.prepend(cv);
    const art = [1, 2, 3].map(n => Object.assign(new Image(), { src: `${ART}f-${n}.webp`, onload: () => calm && draw() }));
    const R = (a, b) => a + Math.random() * (b - a);

    // plain white, and only the edge changes: crisp at the back, out of focus up close
    const ball = edge => {
      const c = document.createElement('canvas'), g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      c.width = c.height = 64;
      q.addColorStop(0, '#fff'); q.addColorStop(edge, '#fff'); q.addColorStop(1, 'rgba(255, 255, 255, 0)');
      g.fillStyle = q; g.fillRect(0, 0, 64, 64);
      return c;
    };
    const balls = [ball(.6), ball(.45), ball(.1)];
    //        share, radius,     fall,     alpha
    const DEPTH = [[.66, [.9, 1.7], [16, 24], .8], [.29, [2, 3.2], [30, 42], .95], [.05, [6, 11], [56, 74], .5]];

    // the cookies keep to lanes that miss the words
    const LANES = { wide: [.035, .2, .375, .47, .972], tall: [.05, .7, .96], short: [.02, .5, .98] };

    let W = 0, H = 0, flakes = [], last = 0, raf = 0, wind = 0, px = null;
    const size = () => {
      const w = ny.clientWidth, h = ny.clientHeight, d = Math.min(2, devicePixelRatio || 1), fresh = !flakes.length || Math.abs(w - W) > 80;
      if (w === W && h === H) return;
      cv.width = w * d; cv.height = h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
      x.imageSmoothingQuality = 'high';
      W = w; H = h;
      if (fresh) {
        const sugar = Math.min(260, Math.round(w * h / 3600)), lanes = w / h <= 1.25 ? LANES.tall : h < 520 ? LANES.short : LANES.wide;
        flakes = [];
        DEPTH.forEach(([share, r, v, a], k) => { for (let i = 0; i < sugar * share; i++) flakes.push({ k, x: R(0, w), y: R(-.05, 1) * h, r: R(...r), v: R(...v), a, sway: R(4, 14) * (k + 1) * .6, t: R(0, 7), w: R(.4, .9), push: 0 }); });
        lanes.forEach((at, i) => flakes.push({ k: 3, art: i % 3, x: at * w, y: ((i * .618 + .2) % 1) * h, r: w < 640 ? 15 + i % 2 * 4 : 22 + i * 7 % 3 * 5, v: 22 + i * 7 % 3 * 4, a: 1, sway: w < 640 ? 6 : 14, t: R(0, 7), w: R(.45, .7), push: 0, turn: R(0, 1) }));
      }
      if (calm) draw();
    };
    const draw = () => {
      x.clearRect(0, 0, W, H);
      flakes.forEach(f => {
        const at = f.x + Math.sin(f.t) * f.sway + f.push;
        if (f.k < 3) { x.globalAlpha = f.a; x.drawImage(balls[f.k], at - f.r * 1.3, f.y - f.r * 1.3, f.r * 2.6, f.r * 2.6); return; }
        const im = art[f.art];
        if (!im.naturalWidth) return;
        x.globalAlpha = Math.max(0, Math.min(1, (f.y - 56) / 64));   // none over the menu
        x.save();
        x.translate(at, f.y);
        x.rotate(f.turn + Math.cos(f.t) * .28);              // leans into each swing
        x.drawImage(im, -f.r, -f.r, f.r * 2, f.r * 2);
        x.restore();
      });
      x.globalAlpha = 1;
    };
    const step = now => {
      raf = requestAnimationFrame(step);
      const d = Math.min(.05, (now - last) / 1000);
      last = now;
      wind *= 1 - 1.6 * d;
      flakes.forEach(f => {
        f.t += d * f.w;
        f.y += f.v * d * (1 + .18 * Math.cos(f.t * 2));      // quicker through the middle of a swing
        f.push += wind * (f.k + 1) * .3 * d;
        if (f.y > H + 40) { f.y = -40; f.push = 0; if (f.k < 3) f.x = R(0, W); }
      });
      draw();
    };
    // a mouse going by stirs the air, a little
    if (!calm) ny.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (px !== null) wind = Math.max(-60, Math.min(60, wind + (e.clientX - px) * .12)); px = e.clientX; });
    new ResizeObserver(size).observe(ny);
    size();
    return { run: on => { cancelAnimationFrame(raf); if (on && !calm) { last = performance.now(); raf = requestAnimationFrame(step); } } };
  })();

  const title = $('.ny__title');
  if (calm) { pause.hidden = true; title.removeAttribute('data-bite'); return; }

  /* ── The letters ─────────────────────────────────────────────────────── */
  const letters = $$('.ny__ltr'), six = $('.ny__six'), seven = $('.ny__seven'), bang = $('.ny__bang'), crumbs = $('.ny__crumbs'), dot = $('.ny__crumbs--stop');
  const hop = (l, delay = 0, up = .16) => l.animate([
    { translate: '0 0', scale: '1 1', rotate: '0deg', easing: 'cubic-bezier(.2, .7, .4, 1)' },
    { offset: .4, translate: `0 ${-up}em`, scale: '.97 1.04', rotate: `${(letters.indexOf(l) % 2 ? 1 : -1) * up * 30}deg`, easing: 'cubic-bezier(.6, 0, .9, .5)' },
    { offset: .7, translate: '0 0', scale: '1.06 .93', rotate: '0deg', easing: 'ease-out' },
    { translate: '0 0', scale: '1 1', rotate: '0deg' }], { duration: 560, delay });
  const wave = () => letters.forEach((l, i) => hop(l, i * 38, .1));

  /* From the right: the full stop in one, the 6 in three, and the last piece goes
     in a puff of crumbs as the 7 starts to drop, so the two are never there
     together. The ! lands on its heels. What shows is switched here; the
     animations only shake it. */
  const BITE = 330, DROPS = 4 * BITE, HEELS = 150;
  const JOLT = [{ translate: '0 0', rotate: '0deg' }, { offset: .2, translate: '-.05em .02em', rotate: '-7deg' }, { offset: .55, translate: '.015em 0', rotate: '2deg' }, { translate: '0 0', rotate: '0deg' }];
  const BURST = [{ opacity: 0, scale: .4, translate: '0 0' }, { offset: .15, opacity: 1, scale: .55, translate: '0 0' }, { opacity: 0, scale: 1.15, translate: '.1em .25em' }];
  const FALL = [
    { opacity: 0, translate: '0 -26%', scale: '1.55 1.55', easing: 'cubic-bezier(.55, 0, .9, .55)' },
    { offset: .18, opacity: 1 },
    { offset: .44, translate: '0 0', scale: '1 1', easing: 'ease-out' },
    { offset: .6, scale: '1.035 .965' },
    { opacity: 1, translate: '0 0', scale: '1 1' }];
  let eating = false;
  const eat = (after = 0) => {
    if (eating) return;
    eating = true;
    const at = (ms, what) => setTimeout(what, after + ms);
    title.dataset.bite = 0;
    at(0, () => { title.dataset.bite = 1; dot.animate(BURST, BITE); });
    [2, 3, 4].forEach(k => at((k - 1) * BITE, () => { title.dataset.bite = k; six.animate(JOLT, BITE); crumbs.animate(BURST, BITE); }));
    at(DROPS, () => { title.removeAttribute('data-bite'); bang.style.visibility = 'hidden'; seven.animate(FALL, 700); crumbs.animate(BURST, BITE); });
    at(DROPS + HEELS, () => { bang.style.visibility = ''; bang.animate(FALL, 700); });
    at(DROPS + HEELS + 700, () => { eating = false; begin(); });
  };
  letters.forEach(l => {
    l.addEventListener('click', () => { if (l === seven && begun) eat(260); else hop(l); });
    l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && begun && l !== seven) hop(l, 0, .1); });
  });

  /* ── The year ────────────────────────────────────────────────────────── */
  const HOLD = 620, REST = 3600;             // a photo once it is in, and the cookies between rounds
  const reel = $('.ny__reel'), shots = $$('picture', reel);

  /* The clock moves nothing: it is an animation so that it can be paused. It
     stops for the button, and while the card is off the screen. */
  const clock = film.animate([], HOLD);
  clock.pause();

  const loaded = [];
  const load = i => loaded[i] || (loaded[i] = new Promise(done => {
    const img = $('img', shots[i]), square = $('source', shots[i]);
    square.srcset = square.dataset.srcset;   // phones
    img.srcset = img.dataset.srcset;
    img.src = img.dataset.src;
    img.decode().then(() => done(true), () => done(false));
  }));

  /* ── How each month comes in ─────────────────────────────────────────── */
  /* One gesture each, out of the film and in its order, and nearly all to one
     beat: a little over half a second, one curve. June and August take
     a little longer, for the 30 and the mist. A move is handed the photo arriving and the
     one leaving (nothing, when that is the cookies) and returns how long it
     takes. Every animation is dropped after, which leaves the photo filling the
     frame. */
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const page = reel.appendChild(Object.assign(document.createElement('span'), { className: 'ny__page' }));
  const fx = reel.appendChild(Object.assign(document.createElement('span'), { className: 'ny__fx' }));
  const tag = $('.ny__tag', reel);
  const GLIDE = 'cubic-bezier(.65, 0, .15, 1)', LAND = 'cubic-bezier(.16, 1, .3, 1)', DROP = 'cubic-bezier(.5, 0, .9, .5)';
  let live = [];
  const go = (el, from, to, duration, easing = GLIDE, delay = 0) => {
    if (!el) return;
    const a = el.animate([from, to], { duration, easing, delay, fill: 'both' });
    live.push(a);
    return a;
  };
  const add = (css, src, cls = '') => { const el = document.createElement(src ? 'img' : 'span'); if (src) { el.src = ART + src; el.alt = ''; } el.className = cls; el.style.cssText = css; return fx.appendChild(el); };
  const on = colour => { page.style.cssText = `visibility:inherit;background:${colour}`; };
  const clear = () => { live.forEach(a => a.cancel()); live = []; fx.textContent = ''; fx.style.cssText = page.style.cssText = ''; shots.forEach(s => { s.style.cssText = ''; }); };
  const box = () => [reel.offsetWidth, reel.offsetHeight];
  const X = n => ({ transform: `translateX(${n}%)` });

  /* a cookie crosses, and the next photo opens along its edge */
  const cross = (next, src, dir, ms, hops) => {
    const [w, h] = box(), s = Math.min(h * .6, w * .48), r = w * 1.15, N = 24, a = dir > 0 ? 1.28 : -.28, clip = [], roll = [];
    for (let i = 0; i <= N; i++) {
      const q = i / N, c = (a + (1 - 2 * a) * q) * w, up = hops ? Math.abs(Math.sin(q * Math.PI * hops)) * h * .06 : 0;
      clip.push({ clipPath: `circle(${r}px at ${c + dir * r}px 50%)` });
      roll.push({ transform: `translate(${c - s / 2}px, ${h * .52 - s / 2 - up}px) rotate(${hops ? Math.sin(q * Math.PI * hops * 2) * 7 : -dir * 400 * q}deg)` });
    }
    const how = { duration: ms, easing: 'cubic-bezier(.4, .05, .5, .95)', fill: 'both' };
    live.push(next.animate(clip, how), add(`left:0;top:0;width:${s}px`, src).animate(roll, how));
    return ms;
  };
  // the two slide together, edge to edge
  const slide = (next, prev, ms) => { go(prev, X(0), X(-100), ms); go(next, X(100), X(0), ms); return ms; };
  const card = (el, w) => { el.style.boxShadow = `0 0 0 ${w}px #FBF7EC, 0 ${w}px ${w * 3}px ${w}px rgba(20, 10, 5, .4)`; };

  const moves = [
    // January: David rolls by
    next => cross(next, 'c-david.webp', 1, 720),
    // February: a fresh print comes up, still developing
    next => {
      card(next, 12);
      go(next, { transform: 'translateY(112%) rotate(-9deg) scale(.82)' }, { transform: 'none' }, 680, LAND);
      go($('img', next), { filter: 'sepia(.45) contrast(.5) brightness(1.3)' }, { filter: 'none' }, 680, 'ease-in-out');
      return 680;
    },
    // March: the next slide
    (next, prev) => slide(next, prev, 560),
    // April: eyes in the dark, and a lantern
    next => {
      const [w] = box(), dark = '#0B0908';
      go(next, { opacity: 0 }, { opacity: 1 }, 1, 'linear', 160);
      go(add(`inset:0;background:${dark}`), { opacity: 1 }, { opacity: 0 }, 160, 'linear', 380);
      go(add(`left:50%;top:50%;width:${w * 4}px;height:${w * 4}px;margin:${-w * 2}px;background:radial-gradient(closest-side, transparent 7%, ${dark} 11%)`), { transform: 'scale(.3)' }, { transform: 'scale(13)' }, 560, 'cubic-bezier(.7, 0, .6, 1)', 380);
      go(fx, { opacity: 0 }, { opacity: 1 }, 160, 'linear');
      [['30%', '34%', 130], ['58%', '44%', 190]].forEach(([x, y, d]) => { const e = add(`left:${x};top:${y}`, '', 'ny__eyes'); go(e, { transform: 'scaleY(0)' }, { transform: 'none' }, 150, LAND, d); live.push(e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, delay: 470, fill: 'forwards' })); });
      return 940;
    },
    // May: a line of icing is piped up the frame, where the film has the water
    next => {
      const [w, h] = box(), t = Math.round(h * .17);
      go(next, { clipPath: 'inset(108% 0 0 0)' }, { clipPath: 'inset(-12% 0 0 0)' }, 640);
      go(add(`left:-50%;width:200%;height:${t}px;top:${-t / 2}px;background:url(${ART}icing.svg) 0 0 / auto 100% repeat-x`), { transform: `translate(0, ${h * 1.08}px)` }, { transform: `translate(${w * .25}px, ${-h * .12}px)` }, 640);
      return 640;
    },
    // June: an iced 30 lands, the photo opens out from behind it, and it settles
    // in the corner, where the one in the page (.ny__thirty) takes over
    next => {
      const [w, h] = box(), rest = $('.ny__thirty', next), c = rest.cloneNode(), x = w / 2 - rest.offsetLeft - rest.offsetWidth / 2, y = h / 2 - rest.offsetTop - rest.offsetHeight / 2;
      go(rest, { opacity: 0 }, { opacity: 0 }, 1);
      fx.append(c);
      live.push(c.animate([
        { opacity: 0, transform: `translate(${x}px, ${y * 1.5}px) scale(3) rotate(-12deg)`, easing: 'cubic-bezier(.5, 0, .8, .5)' },
        { opacity: 1, offset: .12 },
        { transform: `translate(${x}px, ${y}px) scale(2.1) rotate(-3deg)`, offset: .24, easing: 'ease-out' },
        { transform: `translate(${x}px, ${y}px) scale(2.17, 2.03) rotate(-3deg)`, offset: .32, easing: 'ease-in-out' },
        { transform: `translate(${x}px, ${y}px) scale(2.1) rotate(-3deg)`, offset: .38, easing: GLIDE },
        { opacity: 1, transform: 'rotate(6deg)' }], { duration: 960, fill: 'both' }));
      go(next, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(76% at 50% 50%)' }, 600, GLIDE, 300);
      return 960;
    },
    // July: Yinja rolls back the other way
    next => cross(next, 'c-yinja.webp', -1, 720),
    // August: mist gathers on the faces, the next ones are in it, and it clears
    // outward from there
    next => {
      const [w, h] = box(), cx = w * .5, cy = h * .56, soft = 'radial-gradient(closest-side, #000 62%, transparent)', T = 1000;
      // the opening, as a soft-edged oval with the faces at its middle
      next.style.cssText = `-webkit-mask:${soft} 50% 56% / 0 0 no-repeat;mask:${soft} 50% 56% / 0 0 no-repeat`;
      const at = (a, b) => ({ maskSize: `${w * a}px ${h * b}px`, webkitMaskSize: `${w * a}px ${h * b}px`, maskPosition: `${cx - w * a / 2}px ${cy - h * b / 2}px`, webkitMaskPosition: `${cx - w * a / 2}px ${cy - h * b / 2}px` });
      go(next, at(0, 0), at(3.4, 3.4), T - 260, 'cubic-bezier(.5, 0, .5, 1)', 260);
      // and the mist: one bank over the faces first, then a ring of it riding the edge
      const puff = (s, frames, more) => live.push(add(`left:${cx - s / 2}px;top:${cy - s / 2}px;width:${s}px;height:${s}px;background:radial-gradient(closest-side, rgba(255, 255, 255, .95), rgba(255, 255, 255, .6) 45%, transparent)`).animate(frames, { fill: 'both', ...more }));
      [-.2, .02, .22].forEach((dx, i) => puff(w * .5, [{ opacity: 0, transform: `translate(${dx * w}px, 0) scale(.6)` }, { opacity: 1, offset: .42 }, { opacity: 0, transform: `translate(${dx * w * 1.5}px, 0) scale(1.2)` }], { duration: 620, delay: i * 30, easing: 'ease-in-out' }));
      for (let i = 0; i < 10; i++) {
        const t = i / 10 * 6.283 + .3, a = Math.cos(t), b = Math.sin(t), s = w * (.42 + i * 7 % 4 * .06);
        puff(s, [{ opacity: 0, transform: `translate(${a * w * .16}px, ${b * h * .1}px) scale(.5)`, easing: 'ease-out' }, { opacity: .85, transform: `translate(${a * w * .3}px, ${b * h * .24}px) scale(.9)`, offset: .38, easing: 'ease-in' }, { opacity: 0, transform: `translate(${a * w * .8}px, ${b * h * .8}px) scale(1.5)` }], { duration: T - 120, delay: 120 });
      }
      return T;
    },
    // September: the bison walks through
    next => cross(next, 'c-bison.webp', -1, 900, 3),
    // October: a gust of leaves, and the photo in its wake
    next => {
      const [w, h] = box(), how = { duration: 860, easing: 'cubic-bezier(.45, .05, .5, .95)', fill: 'both' }, a = 1.34, b = -.34;
      live.push(next.animate([{ clipPath: `inset(0 0 0 ${a * 100}%)` }, { clipPath: `inset(0 0 0 ${b * 100}%)` }], how));
      // a thick band down the edge, so the edge is never seen, and stragglers either side
      for (let i = 0; i < 34; i++) {
        const near = i < 20, r = n => ((i + 1) * n) % 1, s = w * (near ? .25 + r(.37) * .1 : .1 + r(.37) * .09), dx = near ? (r(.618) - .5) * w * .15 : (r(.618) - .5) * w * .62;
        const y = (near ? (i + .5) / 20 : r(.271)) * h * 1.1 - h * .05 - s * .37, drift = (r(.713) - .5) * h * .3, turn = r(.457) * 360;
        live.push(add(`left:0;top:${y}px;width:${s}px`, `leaf-${i % 4 + 1}.webp`).animate([
          { transform: `translate(${a * w + dx - s / 2}px, ${-drift}px) rotate(${turn}deg)` },
          { transform: `translate(${b * w + dx * (near ? 1 : 1.5) - s / 2}px, ${drift}px) rotate(${turn - 170 - r(.53) * 160}deg)` }], how));
      }
      return 860;
    },
    // November: straight across
    (next, prev) => slide(next, prev, 560),
    // December: the print drops in on its string
    next => {
      card(next, 12);
      next.style.transformOrigin = '50% 0';
      go(next, { transform: 'translateY(-118%) rotate(7deg) scale(.82)' }, { transform: 'none' }, 720, LAND);
      return 720;
    }
  ];

  let now = -1, begun = false, over = false, held = false, away = false, gone = false;
  const run = () => {
    if (begun && !over && !held && !away) clock.play(); else clock.pause();
    live.forEach(a => { if (held || away || over) a.pause(); else if (a.playState === 'paused') a.play(); });
    snow.run(!held && !gone && !over);
  };
  const wait = ms => { clock.effect.updateTiming({ duration: ms }); clock.currentTime = 0; run(); };

  async function show(i) {
    if (i >= shots.length) {                 // the year is done: it falls, and there are the cookies
      clear();
      go(tag, { opacity: 1 }, { opacity: 0 }, 160, 'linear');
      const last = go(shots[now], { transform: 'none' }, { transform: 'translate(-5%, 130%) rotate(13deg)' }, 480, DROP);
      if (last) last.onfinish = () => { clear(); reel.classList.remove('is-up'); shots[now]?.classList.remove('is-on'); now = -1; wave(); };
      return wait(REST);
    }
    if (!await load(i)) return show(i + 1);  // step over one that failed
    clear();
    shots.forEach((s, k) => { s.classList.toggle('is-off', k === now); s.classList.toggle('is-on', k === i); });
    reel.classList.add('is-up');
    const takes = moves[i](shots[i], shots[now]);
    const named = () => { [tag.children[0].textContent, tag.children[1].textContent] = [MONTHS[i], shots[i].dataset.place]; };
    if (now >= 0) live.push(tag.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' }));
    setTimeout(named, 130);
    live.push(tag.animate([{ opacity: 0, transform: 'translateY(50%)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: Math.max(140, takes - 220), easing: LAND, fill: now < 0 ? 'both' : 'forwards' }));
    now = i;
    const mine = live;
    Promise.all(mine.map(a => a.finished)).then(() => {
      if (live !== mine) return;
      shots.forEach(s => s.classList.remove('is-off'));
      clear();
    }, () => {});
    wait(takes + HOLD);
    if (i + 1 < shots.length) load(i + 1);
  }
  clock.onfinish = () => show(now + 1);
  new IntersectionObserver(es => { gone = !es[es.length - 1].isIntersecting; run(); }).observe(ny);

  pause.addEventListener('click', () => {
    held = !held;
    film.classList.toggle('is-held', held);
    pause.setAttribute('aria-label', held ? 'Play the photos and the snow' : 'Pause the photos and the snow');
    run();
  });
  new IntersectionObserver(es => { away = !es[es.length - 1].isIntersecting; run(); }, { threshold: .25 }).observe(film);
  watching = yes => { over = yes; run(); };

  /* The 7 is the last thing in. A moment to look at the card, then the year. */
  load(0);
  ['icing.svg', 'leaf-1.webp', 'leaf-2.webp', 'leaf-3.webp', 'leaf-4.webp'].forEach((f, i) => setTimeout(() => { new Image().src = ART + f; }, 2500 + i * 200));
  const begin = () => {
    if (begun) return;
    begun = true;
    wave();
    wait(1900);
  };
  // the 6 lands, sits a moment, and somebody gets to it. Not behind the curtain,
  // and not in a tab nobody is looking at.
  const root = document.documentElement;
  const up = () => root.classList.contains('curtain-seen') || (!root.classList.contains('is-curtained') && !document.querySelector('.curtain:not(.is-up)'));
  const landed = () => { if (!begun && up() && !document.hidden && !six.getAnimations().length) eat(1300); };
  six.addEventListener('animationend', landed);
  document.addEventListener('visibilitychange', landed);
  landed();                                  // it may have been in before this file was
  const late = () => { if (begun) return; landed(); setTimeout(late, 12000); };
  setTimeout(late, 12000);
})();
