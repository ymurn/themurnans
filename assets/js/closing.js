/* ==========================================================================
   THE MURNANS · the band every long page ends on
   The way on from here: one year's Christmas card, big, opening that year's
   page. Under it every year as a plain row of links, and last the two
   things we would rather someone did next, as quiet text links: read the
   highlights, or follow along on Instagram.

   Which year the big card is:
     a year page    the year after it
     the newest     the year before it, since nothing comes after yet
     a trip page    the first year (the honeymoon goes on into 2022)

   On a phone it reads top to bottom: the words, the card, the years, the
   links. From 1100px, and on a phone held sideways, the card takes the
   right-hand side and the years and links sit at the foot of the left,
   level with the card's caption.

   Used by the year pages (assets/js/year.js) and by the trip pages
   (assets/js/trip.js). It reads assets/js/years/index.js for the years, so
   a year added there turns up here on every page by itself.

     host   the .band to fill, usually #closing
     here   the year whose page this is, or null
     k      the line above the heading
     title  the heading
     text   a line under it, if any
   Styles: the .yclose and .ynext rules in assets/css/year.css.
   ========================================================================== */

window.MW_CLOSING = function closing(host, opts) {
  'use strict';

  const o = opts || {};
  const YEARS = window.MW_YEARS || [];
  if (!host || !YEARS.length) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const OFF = { gold: '--gold', sage: '--sage-500', rose: '--rose', coral: '--coral', blue: '--blue', khaki: '--khaki' };
  const ARROW = '<svg width="15" height="9" viewBox="0 0 15 9" fill="none" aria-hidden="true"><path d="M0 4.5h13M10 1l3.5 3.5L10 8" stroke="currentColor" stroke-width="1.2"/></svg>';
  const GO = '<svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>';

  const at = YEARS.findIndex(y => y.year === o.here);
  const [feat, label] =
    at === -1 ? [YEARS[0], 'Next'] :
    at < YEARS.length - 1 ? [YEARS[at + 1], 'Next'] :
    [YEARS[at - 1], 'The year before'];

  const pic = y => {
    if (!y.card) {
      return `<span class="ycard-blank" aria-hidden="true"><span class="ycard-blank__year">${esc(y.year)}</span><span class="ycard-blank__note">Card to come</span></span>`;
    }
    const base = `assets/art/cards/${y.card}`;
    return `<img src="${base}-sm.jpg" srcset="${base}-sm.jpg 560w, ${base}.jpg 1400w" sizes="(max-width: 900px) 92vw, 600px" width="1400" height="1000" alt="" loading="lazy" decoding="async">`;
  };

  const next = feat ? `
        <a class="ynext" href="${esc(feat.year)}.html" style="--off:var(${OFF[feat.off] || '--blue'});--d:120ms" data-reveal="up" aria-label="${esc(label)}: ${esc(feat.year)}, ${esc(feat.title)}">
          <span class="ynext__pic">${pic(feat)}</span>
          <span class="ynext__cap">
            <span class="ynext__k">${esc(label)}</span>
            <span class="ynext__year">${esc(feat.year)}</span>
            <span class="ynext__title">${esc(feat.title)}</span>
            <span class="ynext__go">${GO}</span>
          </span>
        </a>` : '';

  host.innerHTML = `
    <div class="shell">
      <div class="yclose">
        <div class="stack gap-m yclose__text">
          <span class="eyebrow eyebrow--brass" data-reveal="fade">${esc(o.k || 'After the Wedding')}</span>
          <h2 class="t-xl" data-split>${esc(o.title || 'Keep reading.')}</h2>
          ${o.text ? `<p class="lede" data-reveal="up" style="--d:120ms">${esc(o.text)}</p>` : ''}
        </div>${next}
        <nav class="yclose__years" aria-label="Every year since the wedding" data-reveal="up" style="--d:160ms">
          <span class="yclose__label">Every year</span>
          <ol>${YEARS.map(y => y.year === o.here
            ? `<li><span class="yclose__year is-here" aria-current="page">${esc(y.year)}</span></li>`
            : `<li><a class="yclose__year" href="${esc(y.year)}.html" title="${esc(y.title)}">${esc(y.year)}</a></li>`).join('')}
          </ol>
        </nav>
        <div class="yclose__links" data-reveal="up" style="--d:200ms">
          <a class="yclose__link" href="highlights.html">View highlights ${ARROW}</a>
          <a class="yclose__link" href="https://www.instagram.com/themurnans/" target="_blank" rel="noopener">Follow @themurnans ${ARROW}</a>
        </div>
      </div>
    </div>`;
};
