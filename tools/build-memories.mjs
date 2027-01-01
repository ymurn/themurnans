/* Builds assets/js/memories.js: every trip on the site, indexed by the state
   it happened in, so the map on the home page can hand back a few photographs
   the moment someone clicks a state.

   Nothing here is written by hand. The sources are the same files the rest of
   the site reads:
     assets/js/data.js          the twenty-nine chapters before the wedding
     assets/js/years/20XX.js    every trip since, month by month
     assets/js/years/places.js  where each trip's photographs were taken, from
                                the GPS in the originals

   A memory is filed under a state only when one of its own photographs was
   taken there, so a state never opens on a picture from somewhere else. The
   run ends by listing anything it could not place: read that list.

   Run it after adding a trip or a year:  node tools/build-memories.mjs        */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p, key) => {
  const w = {};
  new Function('window', fs.readFileSync(path.join(ROOT, p), 'utf8'))(w);
  return w[key];
};

const MW = read('assets/js/data.js', 'MW');
const YEARS = read('assets/js/years/index.js', 'MW_YEARS');
const PLACES = read('assets/js/years/places.js', 'MW_PLACES');

/* ── States ────────────────────────────────────────────────────────────────
   The map draws the codes in assets/js/atlas.js, so a memory is filed under
   those: two letters for a state, CA- and two for a province.               */

const NAMES = {
  alabama: 'AL', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO',
  connecticut: 'CT', delaware: 'DE', florida: 'FL', georgia: 'GA', idaho: 'ID',
  illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY',
  louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI',
  minnesota: 'MN', mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE',
  nevada: 'NV', 'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM',
  'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH',
  oklahoma: 'OK', oregon: 'OR', pennsylvania: 'PA', 'rhode island': 'RI',
  'south carolina': 'SC', 'south dakota': 'SD', tennessee: 'TN', texas: 'TX',
  utah: 'UT', vermont: 'VT', virginia: 'VA', washington: 'WA',
  'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY',
  quebec: 'CA-QC', 'québec': 'CA-QC', ontario: 'CA-ON',
};
const CODES = new Set([...Object.values(NAMES), 'DC']);

/* Place names that carry a state without naming it. Everything else is read
   out of the string itself or out of the GPS. */
const KNOWN = {
  'nyc': 'NY', 'new york city': 'NY', 'brooklyn': 'NY', 'queens': 'NY',
  'manhattan': 'NY', 'astoria': 'NY', 'long island': 'NY', 'citi field': 'NY',
  'beacon': 'NY', 'cold spring': 'NY', 'syracuse': 'NY', 'hudson': 'NY',
  'the thousand islands': 'NY', 'corning': 'NY', 'tarrytown': 'NY', 'nyack': 'NY',
  'huntington': 'NY', 'dyker heights': 'NY', 'lake george': 'NY', 'ithaca': 'NY',
  'boston': 'MA', 'salem': 'MA', 'cape cod': 'MA',
  'cincinnati': 'OH', 'cincy': 'OH', 'dayton': 'OH', 'columbus': 'OH', 'cleveland': 'OH',
  'cuyahoga valley': 'OH', 'philadelphia': 'PA', 'philly': 'PA', 'pittsburgh': 'PA',
  'lancaster': 'PA', 'harrisburg': 'PA', 'fallingwater': 'PA', 'hersheypark': 'PA',
  'longwood gardens': 'PA', 'baltimore': 'MD', 'silver spring': 'MD',
  'alexandria': 'VA', 'richmond': 'VA', 'shenandoah': 'VA',
  'charlottesville': 'VA', 'natural bridge': 'VA', 'winchester': 'VA', 'virginia': 'VA',
  'harpers ferry': 'WV', 'new river gorge': 'WV',
  'asheville': 'NC', 'raleigh': 'NC', 'charlotte': 'NC', 'the smokies': 'TN',
  'great smoky mountains': 'TN', 'chattanooga': 'TN', 'nashville': 'TN',
  'atlanta': 'GA', 'canton': 'GA', 'savannah': 'GA', 'providence canyon': 'GA',
  'congaree': 'SC', 'charleston': 'SC',
  'tampa': 'FL', 'st. augustine': 'FL', 'clearwater beach': 'FL', 'the everglades': 'FL',
  'big cypress': 'FL', 'biscayne': 'FL',
  'providence': 'RI', 'mystic': 'CT',
  'portland, maine': 'ME', 'acadia': 'ME', 'mount mansfield': 'VT', 'vermont': 'VT',
  'saint-gaudens': 'NH', 'rehoboth beach': 'DE', 'princeton': 'NJ',
  'chicago': 'IL', 'holiday world': 'IN', 'san diego': 'CA', 'joshua tree': 'CA',
  'anza-borrego': 'CA', 'los angeles': 'CA', 'manhattan beach': 'CA',
  'san fransisco': 'CA', 'san francisco': 'CA', 'oakland': 'CA', 'death valley': 'CA',
  'the grand canyon': 'AZ', 'arizona': 'AZ', 'new mexico': 'NM', 'texas': 'TX',
  'austin': 'TX', 'new braunfels': 'TX', 'san antonio': 'TX', 'colorado': 'CO',
  'seattle': 'WA', 'montreal': 'CA-QC', 'quebec city': 'CA-QC',
  'saratoga springs': 'NY', 'ausable chasm': 'NY', 'the adirondacks': 'NY',
  'the finger lakes': 'NY', 'the four corners': 'CO',
  "utah's mighty five": 'UT', 'utah': 'UT', 'the north fork': 'NY',
  'the desert southwest': 'NM',
  // named in captions rather than in titles
  'stow': 'OH', 'kings island': 'OH', 'cuyahoga': 'OH', 'ferdinand': 'IN',
  'luray': 'VA', 'old town alexandria': 'VA', 'provincetown': 'MA', 'tybee island': 'GA', 'cloudland canyon': 'GA',
  'fall creek falls': 'TN', 'watkins glen': 'NY', 'letchworth': 'NY',
  // 2026
  'key west': 'FL', 'the florida keys': 'FL', 'shark valley': 'FL',
  'humpback rocks': 'VA', 'hocking hills': 'OH', 'mammoth cave': 'KY',
  'ricketts glen': 'PA', 'worlds end': 'PA', 'coronado': 'CA', 'encinitas': 'CA',
  'kings canyon': 'CA', 'sequoia': 'CA', 'yosemite': 'CA', 'muir woods': 'CA',
  'sonoma': 'CA', 'lake tahoe': 'CA', 'napa': 'CA',
  "camel's hump": 'VT', 'mount hunger': 'VT',
};

/* Newport is Newport, Rhode Island: the two of them live in New York and
   David is from Cincinnati, so it is the one they mean. The one exception
   is the honeymoon's morning on the Oregon coast, and that line says OR
   ("Newport to Depoe Bay, OR"), so a line naming Oregon keeps it there.

   Things a place name says that are not where it happened: Cincinnati Night
   was a night out in New York. */
const NOT_THERE = [/cincinnati night/gi];

/* Pull every state a place name gives up: a trailing code ("Beacon, NY"), a
   state written out ("Cincinnati, Ohio"), or a town on the list above.

   The town list is read longest name first, and a name is only taken from a
   stretch of the line no longer name has already claimed. Otherwise
   Providence Canyon, which is in Georgia, is also Providence, Rhode Island,
   and Charlottesville is also Charlotte.                                    */
const KEYS = Object.keys(KNOWN).sort((a, b) => b.length - a.length);
const esc_re = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function statesFromPlace(place) {
  // "Washington, DC" is the district, not the state, so it is taken out of
  // the line before the state names are read off it.
  const DC_RE = /washington,?\s*d\.?\s*c\.?(?![a-z])/g;
  place = NOT_THERE.reduce((t, re) => t.replace(re, ' · '), String(place));
  const s = place.toLowerCase().replace(DC_RE, ' · ');
  const out = new Set();
  (place.match(/\b([A-Z]{2})\b/g) || []).forEach(c => { if (CODES.has(c)) out.add(c); });
  if (DC_RE.test(place.toLowerCase())) out.add('DC');
  if (/\bqc\b/i.test(place)) out.add('CA-QC');
  // "West Virginia" is read first and taken out, or it is Virginia as well
  const longest = Object.entries(NAMES).sort((a, b) => b[0].length - a[0].length);
  let rest = s;
  for (const [name, code] of longest) {
    const re = new RegExp(`(^|[^a-z])${name}(?=[^a-z]|$)`, 'g');
    if (re.test(rest)) { out.add(code); rest = rest.replace(re, '$1 · '); }
  }
  const took = [];
  const free = (a, b) => !took.some(([x, y]) => a < y && b > x);
  for (const name of KEYS) {
    const re = new RegExp(`(^|[^a-z])(${esc_re(name)})([^a-z]|$)`, 'g');
    let m;
    while ((m = re.exec(rest))) {
      const a = m.index + m[1].length;
      if (free(a, a + name.length)) { took.push([a, a + name.length]); out.add(KNOWN[name]); }
      re.lastIndex = a + 1;
    }
  }
  // Newport, unless the line puts it in Oregon
  if (/(^|[^a-z])newport([^a-z]|$)/.test(rest) && !out.has('OR')) out.add('RI');
  return [...out];
}

/* The GPS answer: which folder a photograph sits in, and what places.js says
   was photographed there. A folder is a whole trip, though, so this names the
   places a trip stopped at, not where any one photograph was taken. */
const slugOf = src => {
  const m = String(src).match(/continued_trips\/([^/]+)\//);
  return m ? m[1] : null;
};
const stopsOf = pics => {
  const out = [];
  const seen = new Set();
  // a photograph pinned to a named place in PIC_ST is a stop of its own
  const pinned = p => { const pin = pinOf(p.src); return pin && pin[1] ? [{ n: pin[1], st: pin[0] }] : []; };
  pics.forEach(p => [...(PLACES[slugOf(p.src) || ''] || []), ...pinned(p)].forEach(s => {
    const key = `${s.n}|${s.st}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ n: s.n, st: s.st === 'QC' ? 'CA-QC' : s.st, p: s.p || 0 });
  }));
  return out;
};

/* ── One memory, one state at a time ──────────────────────────────────────
   A trip that crossed a line is filed under both states, and a card filed
   under Indiana that says Cincinnati and shows the Cincinnati photographs is
   the memory answering a question nobody asked. So each memory also carries
   the name of what it visited in each of its states, and each photograph
   carries the state it was taken in, and the panel picks by the state.     */

/* The place line broken into the places it names, each with the states its
   own words give up. Split on the joins first ("&", "and", "to"), then on
   the commas inside those, dropping the bare state that trails so many of
   them: "Cincinnati, OH & Clearwater Beach, FL" is Cincinnati in Ohio and
   Clearwater Beach in Florida. */
const JOIN = /\s*(?:&|,\s+and\s+|\s+and\s+|\s+to\s+|\/)\s*/;
const bareState = t => {
  const s = t.toLowerCase().replace(/[.?!]+$/, '').trim();
  return CODES.has(s.toUpperCase()) || NAMES[s] !== undefined || s === 'qc';
};
function namedPlaces(place) {
  const out = [];
  String(place).split(JOIN).forEach(part => {
    part.split(',').map(t => t.trim().replace(/[?!]+$/, '')).forEach(name => {
      // "with Yao", "the long way home": a note on the trip, not a place
      if (!name || /^(with|the long way|day \d)/i.test(name)) return;
      // A state standing on its own is the last thing to call a card, but on
      // a line like "Portland, Acadia & Vermont" it is all there is.
      out.push({ name, st: statesFromPlace(name), bare: bareState(name) });
    });
  });
  return out;
}

/* What to call a memory when a given state is the one someone picked.

   Only when the title it already has belongs somewhere else: "Cincinnati"
   over a card filed under Indiana is the thing worth fixing, and every other
   title on the site was written by hand and is better than anything worked
   out here. The replacement is what the place line calls the places in that
   state, or failing that what the GPS called them, two at most.            */
function titlesByState(place, short, all, stops) {
  const said = namedPlaces(place);
  const owns = statesFromPlace(short);
  const out = {};
  all.forEach(c => {
    const mine = said.filter(n => n.st.includes(c));
    const names = [...new Set(mine.filter(n => !n.bare).map(n => n.name))];
    // The title fits when it names this state. It is also left alone when it
    // names no state at all and is not simply one of the places on the line:
    // "Portland, Day 1" and "Olympic National Park, Day 2" are headings, not
    // the first place in a list, and nothing here writes better ones. A
    // memory with one state cannot have the title of another.
    const fits = owns.length ? owns.includes(c)
      : all.length === 1 || !(mine.length && said.some(n => n.name === short));
    if (fits) return;
    const gps = stops.filter(s => s.st === c).sort((a, b) => b.p - a.p).map(s => s.n);
    const bare = mine.filter(n => n.bare).map(n => n.name);
    const pickFrom = names.length ? names : gps.length ? gps : bare;
    const title = pickFrom.slice(0, 2).join(' & ');
    if (title && title !== short) out[c] = title;
  });
  return out;
}

/* Which state a photograph was taken in.

   What its caption says comes first, because a folder holds a whole trip:
   "Luray Caverns" is in Virginia even when every GPS stop in its folder is
   in Georgia. A caption is only believed about a state the trip could have
   been in, one its title names or its folder has a stop in, so that "The
   Washington Monument at night" stays in the district. Then the folder, but
   only when every stop in it is in the one state. A photograph neither of
   those settles is left unmarked, and shows under any of its memory's states
   rather than under the wrong one.

   PIC_ST is for the few a caption cannot place ("The snowstorm"). Each was
   read off the GPS in the original, by hand, and "" means on a state line.
   A pair also names the place, for the memory's title when that state is
   picked: a Cincinnati trip filed under Kentucky is called Covington there.
   The Mammoth Cave pair are volume one photographs, whose originals have no
   GPS, so they were placed by their capture date and what they show; the
   Clifty Falls one is read off the GPS in Wedding/Wedding Assets/Our Story
   Photos Original/211225-Cincinnati/IMG_6379.JPG, and the two waterfalls
   and the Granville Pub off their originals in the Photos library. */
const PIC_ST = {
  '2022-12-cincy-07.jpg': 'OH',              // The snowstorm: Harrison, Ohio
  '2023-09-family-trip-06.jpg': 'TN',        // The waterfall hike: above Gatlinburg
  '2023-09-family-trip-10.jpg': 'NC',        // The highest point on the Parkway
  '2025-02-rhode-island-03.jpg': 'RI',       // The White Horse Tavern: Newport
  '2023-08-cincy-08.jpg': ['KY', 'Covington'],  // Anniversary dinner at Wunderbar: MainStrasse, Covington
  '2024-11-richmond-atlanta-charlottesville-03.jpg': 'GA', // Dinner with the cousins: Canton, Georgia
  '2024-11-richmond-atlanta-charlottesville-06.jpg': 'GA', // Chasing waterfalls: the North Georgia mountains
  '202205cincy02.jpg': ['KY', 'Mammoth Cave'],  // The selfie in the cave: May 30, 2022
  '202205cincy03.jpg': ['KY', 'Mammoth Cave'],  // Inside the cave: May 30, 2022
  '21122504.jpg': ['IN', 'Clifty Falls'],       // The selfie by the creek: Clifty Falls State Park, Christmas Day 2021
  'cliftyfalls01.jpg': ['IN', 'Clifty Falls'],  // A waterfall in the park: the same afternoon
  'cliftyfalls02.jpg': ['IN', 'Clifty Falls'],  // The stepped falls: the same afternoon
  'granvillepub01.jpg': ['KY', 'Louisville'],   // Dinner at the Granville Pub, Old Louisville: that evening
};
// [state, place or undefined], or undefined for a photograph not in PIC_ST
const pinOf = src => {
  const pin = PIC_ST[path.basename(src)];
  return pin === undefined ? undefined : [].concat(pin);
};
const hay = s => String(s).toLowerCase();
function stateOfPic(pic, said) {
  const pin = pinOf(pic.src);
  if (pin) return pin[0];
  // volume one: a photograph with no pin is from the chapter's own place
  if (pic.home) return pic.home;
  const stops = (PLACES[slugOf(pic.src) || ''] || [])
    .map(s => ({ n: s.n, st: s.st === 'QC' ? 'CA-QC' : s.st }));
  if (pic.cap) {
    const hit = stops.find(s => s.st && hay(pic.cap).includes(hay(s.n)));
    if (hit) return hit.st;
    const could = new Set([...said, ...stops.map(s => s.st)]);
    const c = statesFromPlace(pic.cap).filter(x => could.has(x));
    if (c.length === 1) return c[0];
    // "The Tennessee and North Carolina line" is in both and neither
    if (c.length > 1) return '';
  }
  const sts = new Set(stops.map(s => s.st));
  return sts.size === 1 && !sts.has('') ? [...sts][0] : '';
}

/* ── Photographs ──────────────────────────────────────────────────────────
   A month's photographs are split between that month's trips. A caption that
   names something only one trip's own writing mentions goes to that trip
   first: "Holding up the Ledges" to the day at Cuyahoga Valley, and "The
   falls at Cloudland Canyon" to the Thanksgiving trip that hiked it, not to
   the one called Providence Canyon. Then each trip takes the ones whose
   caption names one of its places, then photographs from a folder named
   after it, and a trip that matches nothing takes what is left. Anything
   still unclaimed goes with its neighbour from the same folder, and what
   that leaves is listed at the end of the run.                             */

const ALIAS = { cincinnati: 'cincy', philadelphia: 'philly', washington: 'dc' };
const SKIP = new Set(['with', 'from', 'home', 'long', 'this', 'that', 'trip']);
const words = place => (String(place).toLowerCase().match(/[a-z]{4,}/g) || [])
  .filter(w => !SKIP.has(w))
  .flatMap(w => (ALIAS[w] ? [w, ALIAS[w]] : [w]));

// The names in a caption: capitalised words of four letters up. The first
// word is capitalised whatever it is, so it has to be six ("Thanksgiving",
// "Winterfest") to count, which keeps "With" and "The" out.
const proper = cap => {
  const [first, ...rest] = String(cap).split(/\s+/);
  return [...(/^[A-Z][a-z]{5,}$/.test(first) ? [first] : []),
    ...(rest.join(' ').match(/[A-Z][a-z]{3,}/g) || [])];
};
const unclaimed = [];   // a photograph no trip in its month took

function splitPhotos(month) {
  const shots = (month.photos || []).filter(p => p.src).map(p => ({
    src: p.src, cap: p.cap || '', pos: p.pos,
    hay: `${p.cap || ''}`.toLowerCase(), path: p.src.toLowerCase(),
  }));
  const trips = month.trips || [];
  if (!shots.length || !trips.length) return trips.map(() => []);
  if (trips.length === 1) return [shots];

  const claims = trips.map(() => []);
  const free = () => { const taken = new Set(claims.flat()); return shots.filter(s => !taken.has(s)); };
  const only = hits => (hits.filter(Boolean).length === 1 ? hits.indexOf(true) : -1);

  // what only one trip's writing mentions: a name both mention says nothing
  const told = trips.map(t => [].concat(t.text).join(' '));
  shots.forEach(s => {
    const votes = new Set(proper(s.cap).map(n => only(told.map(text => text.includes(n)))).filter(k => k >= 0));
    if (votes.size === 1) claims[[...votes][0]].push(s);
  });

  // a caption that names one of a trip's places
  const open = free();
  trips.forEach((t, k) => claims[k].push(
    ...open.filter(s => words(t.place).some(x => s.hay.includes(x)))));

  // a folder named after a trip
  const unnamed = free();
  trips.forEach((t, k) => claims[k].push(
    ...unnamed.filter(s => words(t.place).some(x => s.path.includes(x)))));

  // When every trip has something, a photograph nothing placed goes with the
  // nearest placed one from its own folder, the one before it first: "Dinner
  // with family in Georgia" follows "Thanksgiving in Georgia". One from a
  // folder no trip took anything from stays out, and is listed.
  if (claims.every(c => c.length)) {
    free().forEach(s => {
      const i = shots.indexOf(s);
      const dir = slugOf(s.src);
      const near = dir && [...shots.slice(0, i).reverse(), ...shots.slice(i + 1)]
        .find(o => slugOf(o.src) === dir && claims.some(c => c.includes(o)));
      if (near) claims.find(c => c.includes(near)).push(s);
    });
    // one listed in photo-places.json goes by place, whatever is said here
    unclaimed.push(...free().filter(s => !PHOTO_PLACE[s.src.replace('continued_trips/', '')]));
  }
  const left = free();
  // in the order the month shows them
  return claims.map(c => (c.length ? c : left.length ? left : shots))
    .map(c => shots.filter(s => c.includes(s)));
}

/* ── The line on the card ─────────────────────────────────────────────────
   David's words, cut to the first sentence or two and never reworded. The cut
   lands on a full stop so a memory never trails off mid-clause.            */

function blurb(text, max = 165) {
  const first = [].concat(text)[0] || '';
  if (first.length <= max) return first.trim();
  const cut = first.slice(0, max + 1);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (stop > 60) return first.slice(0, stop + 1).trim();
  return `${first.slice(0, first.lastIndexOf(' ', max)).trim()}…`;
}

/* A trip's dates with its year on. One that starts in December and ends in
   January ends in the next year, so it carries both. */
const dated = (dates, year) => {
  if (/\d{4}/.test(dates)) return dates;
  const over = String(dates).match(/^(December \d+) to (January \d+)$/);
  return over ? `${over[1]}, ${year} to ${over[2]}, ${Number(year) + 1}` : `${dates}, ${year}`;
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

const items = [];
const unfiled = [];   // a place a trip names, with no photograph taken there
const unsure = [];    // a photograph nothing could place, on a trip of several states

/* Where a memory is filed is worked out here rather than at each push, so
   every memory gets it the same way: the states its photographs were taken
   in. A state the title names is one the trip went to, but with no picture
   from there it would open on a picture from somewhere else, so it is left
   off and listed at the end of the run instead. */
const push = m => {
  if (!m.pics.length) return;
  const said = statesFromPlace(m.place);
  m.pics.forEach(p => { p.st = stateOfPic(p, said); });
  const shot = [...new Set(m.pics.map(p => p.st).filter(Boolean))];
  const all = [...new Set([...shot, ...said])];
  // a trip that never left one state: every photograph of it was taken there
  if (all.length === 1) m.pics.forEach(p => { p.st = all[0]; });
  // an unplaced photograph could be from any of them, so it keeps them all
  const loose = m.pics.filter(p => !p.st);
  m.st = all.filter(c => loose.length || m.pics.some(p => p.st === c));
  if (all.length > 1) {
    loose.filter(p => pinOf(p.src) === undefined && statesFromPlace(p.cap || '').length < 2)
      .forEach(p => unsure.push({ m, p }));
  }
  all.filter(c => !m.st.includes(c)).forEach(c => {
    const names = [...new Set(namedPlaces(m.place)
      .filter(n => n.st.includes(c) && !n.bare).map(n => n.name))];
    unfiled.push({ c, m, n: names.slice(0, 2).join(' & ') || m.short });
  });
  if (!m.st.length) return;
  m.t = titlesByState(m.place, m.short, m.st, stopsOf(m.pics));
  // A trip that crossed a line opens, under each state, on what David wrote
  // about that state's half, when he wrote something: the Christmas trip,
  // under Florida, on the drive down to Clearwater Beach rather than on
  // Christmas in Cincinnati. Word for word, as ever.
  if (m.st.length > 1 && m.full) {
    const said = [].concat(m.full).join(' ').split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean);
    m.x = {};
    m.st.forEach(c => {
      const names = String(m.t[c] || m.short).split(/\s*&\s*/).map(n => n.toLowerCase());
      const hit = said.filter(x => names.some(n => x.toLowerCase().includes(n)));
      const text = hit.length ? blurb(hit.join(' ')) : '';
      if (text && text !== m.text) m.x[c] = text;
    });
  }
  delete m.full;
  items.push(m);
};

/* Volume one: the chapters before the wedding. Their photographs sit loose in
   assets/photos/, with no folder or GPS stop to go by, so each is taken to be
   from the chapter's own place, when that names one state, unless PIC_ST
   pins it somewhere else: the May 2022 Cincinnati chapter's Mammoth Cave
   photographs are in Kentucky.                                              */
MW.timeline.forEach((c, i) => {
  const own = statesFromPlace(c.place);
  const home = own.length === 1 ? own[0] : '';
  push({
    place: c.place,
    short: c.short || String(c.place).split(/[,&]/)[0].trim(),
    date: c.date,
    year: c.year,
    text: blurb(c.text),
    href: `story.html#chap-${i + 1}`,
    full: c.text,
    pics: (c.photos || []).map(p => ({ src: `photos/${p}`, home })),
  });
});

/* ── A trip, a place at a time ────────────────────────────────────────────
   Yinja's rule: every memory on the home page's map is one destination, even
   when the year page tells the whole trip as one piece. So a new trip with
   more than one stop needs its photographs listed in photo-places.json.
   A trip through several parks was one card under three states, so a pick of
   Arizona opened on Texas, and most of what it saw never showed at all. The
   trips listed in tools/photo-places.json come apart instead: one memory per
   place, with that place's photographs from the pool, the year page's own
   picks (and their captions) first. The list gives each photograph its place,
   its day and its trip, read by hand off the GPS in its original (so no
   coordinates are kept). PLACE gives each place its full name and state, and
   the words that find what David wrote about it, word for word as ever.
   Where he wrote nothing about a place it carries the trip's own opening,
   marked "tr" with the trip's name, so the panel can say it is about the
   whole trip and not about this place. */
const PHOTO_PLACE = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/photo-places.json'), 'utf8'));
const PLACE = {
  'Las Vegas': ['Las Vegas, NV', 'NV'],
  'Death Valley': ['Death Valley National Park, CA', 'CA', /death valley|furnace creek/i],
  'Grand Canyon': ['Grand Canyon National Park, AZ', 'AZ', /grand canyon|el tovar/i],
  'Zion': ['Zion National Park, UT', 'UT', /zion|narrows/i],
  'Bryce Canyon': ['Bryce Canyon National Park, UT', 'UT', /bryce/i],
  'Capitol Reef': ['Capitol Reef National Park, UT', 'UT', /capitol reef/i],
  'Canyonlands': ['Canyonlands National Park, UT', 'UT', /canyonlands/i],
  'Arches': ['Arches National Park, UT', 'UT', /arches|delicate arch/i],
  'Valley of Fire': ['Valley of Fire State Park, NV', 'NV', /valley of fire/i],
  'Red Rock Canyon': ['Red Rock Canyon, NV', 'NV', /red rock/i],
  'White Sands': ['White Sands National Park, NM', 'NM', /white sands/i],
  'Carlsbad Caverns': ['Carlsbad Caverns National Park, NM', 'NM', /carlsbad/i],
  'Guadalupe Peak': ['Guadalupe Peak, Guadalupe Mountains National Park, TX', 'TX', /guadalupe/i],
  'Marfa': ['Marfa, TX', 'TX', /marfa/i],
  'Fort Davis': ['Fort Davis, TX', 'TX', /fort davis|mcdonald/i],
  'Big Bend': ['Big Bend National Park, TX', 'TX', /big bend|hot spring/i],
  'El Paso': ['El Paso, TX', 'TX', /el paso/i],
  'Saguaro': ['Saguaro National Park, AZ', 'AZ', /saguaro/i],
  'Chiricahua': ['Chiricahua National Park, AZ', 'AZ', /chiricahua/i],
  'Organ Pipe': ['Organ Pipe Cactus National Monument, AZ', 'AZ', /organ pipe/i],
  'Austin': ['Austin, TX', 'TX', /austin|franklin/i],
  'New Braunfels': ['New Braunfels, TX', 'TX', /new braunfels|schlitterbahn/i],
  'San Antonio': ['San Antonio, TX', 'TX', /san antonio|mission/i],
  'Denver': ['Denver, CO', 'CO', /denver/i],
  'Rocky Mountain': ['Rocky Mountain National Park, CO', 'CO', /rocky mountain/i],
  'Black Canyon': ['Black Canyon of the Gunnison National Park, CO', 'CO', /black canyon|gunnison/i],
  'Petrified Forest': ['Petrified Forest National Park, AZ', 'AZ', /petrified/i],
  'Mesa Verde': ['Mesa Verde National Park, CO', 'CO', /mesa verde|cliff palace/i],
  'Great Sand Dunes': ['Great Sand Dunes National Park, CO', 'CO', /sand dunes/i],
  'Joshua Tree': ['Joshua Tree National Park, CA', 'CA', /joshua tree|cholla/i],
  'Anza-Borrego': ['Anza-Borrego Desert State Park, CA', 'CA', /anza|borrego/i],
  'San Diego': ['San Diego, CA', 'CA', /san diego|la jolla/i],
  'Raleigh': ['Raleigh, NC', 'NC', /raleigh/i],
  'Great Smoky Mountains': ['Great Smoky Mountains National Park, TN', 'TN', /smok/i],
  'Blue Ridge Parkway': ['Blue Ridge Parkway, NC', 'NC', /blue ridge/i],
  'Cuyahoga Valley': ['Cuyahoga Valley National Park, OH', 'OH', /cuyahoga|brandywine|ledges/i],
  'Cleveland': ['Cleveland, OH', 'OH', /cleveland/i],
  'Shenandoah': ['Shenandoah National Park, VA', 'VA', /shenandoah|skyline drive|hawksbill/i],
  'Great Falls': ['Great Falls, VA', 'VA', /great falls/i],
  'Acadia': ['Acadia National Park & Bar Harbor, ME', 'ME', /acadia|cadillac|bar harbor/i],
  'Portland': ['Portland, ME', 'ME', /portland/i],
  'Boothbay Harbor': ['Boothbay Harbor, ME', 'ME', /boothbay/i],
  'Western Maine': ['Western Maine', 'ME', /western maine/i],
  'Stowe': ['Stowe, VT', 'VT', /stowe|vermont/i],
  'New River Gorge': ['New River Gorge National Park, WV', 'WV', /new river|gorge|bridge/i],
  'Congaree': ['Congaree National Park, SC', 'SC', /congaree/i],
  'Charleston': ['Charleston, SC', 'SC', /charleston/i],
  'Savannah & Tybee Island': ['Savannah & Tybee Island, GA', 'GA', /savannah|tybee/i],
  'Winchester': ['Winchester, VA', 'VA', /winchester/i],
  'Rehoboth Beach & Fenwick Island': ['Rehoboth Beach & Fenwick Island, DE', 'DE', /rehoboth|fenwick|dogfish/i],
  'Providence Canyon': ['Providence Canyon State Park, GA', 'GA', /providence canyon/i],
  'Northern Virginia': ['Northern Virginia', 'VA', /virginia/i],
  'The Everglades': ['Everglades National Park, FL', 'FL', /everglades|flamingo/i],
  'Tampa & Clearwater': ['Tampa & Clearwater, FL', 'FL', /de soto|skyline|lakewood|clearwater/i],
  'St. Augustine': ['St. Augustine, FL', 'FL', /st\. augustine|flagler/i],
  'Big Cypress': ['Big Cypress National Preserve, FL', 'FL', /big cypress/i],
  // 2026
  'Theodore Roosevelt': ['Theodore Roosevelt National Park, ND', 'ND', /prairie dog metropolis|buffalo/i],
  'Spearfish Canyon': ['Bear Butte & Spearfish Canyon, SD', 'SD', /bear butte|spearfish/i],
  'Devils Tower': ['Devils Tower National Monument, WY', 'WY', /tower/i],
  'Mount Rushmore': ['Mount Rushmore & Crazy Horse, SD', 'SD', /rushmore|crazy horse/i],
  'The Needles': ['The Needles Highway, Custer State Park, SD', 'SD', /iron mountain|needles|cathedral/i],
  'Jewel Cave': ['Jewel Cave National Monument, SD', 'SD', /jewel|gypsum/i],
  'Black Elk Peak': ['Black Elk Peak & Sylvan Lake, SD', 'SD', /black elk wilderness/i],
  'Wind Cave': ['Wind Cave National Park, SD', 'SD', /wind cave/i],
  'Badlands': ['Badlands National Park, SD', 'SD', /badlands/i],
  'Scotts Bluff': ['Scotts Bluff & Agate Fossil Beds, NE', 'NE', /scotts bluff/i],
  'Fort Laramie': ['Fort Laramie, WY', 'WY', /fort laramie/i],
  'Atlanta': ['Atlanta, GA', 'GA', /day in atlanta/i],
  'The Blue Ridge': ['The Blue Ridge, VA', 'VA', /blue ridge/i],
  '2026-12/Cincinnati': ['Columbus & Cincinnati, OH', 'OH', /cincinnati/i],
  'Pensacola Beach': ['Pensacola Beach & Destin, FL', 'FL', /gulf coast/i],
  'Little River Canyon': ['Little River Canyon, AL', 'AL', /little river/i],
  'Cathedral Caverns': ['Cathedral Caverns, AL', 'AL', /cathedral caverns/i],
  'Tupelo': ['Tupelo, MS', 'MS', /headed south/i],
  'Honey Island Swamp': ['Honey Island Swamp, LA', 'LA', /swamp/i],
  'New Orleans': ['New Orleans, LA', 'LA', /new orleans/i],
  'Lake Martin': ['Lake Martin & Avery Island, LA', 'LA', /swamp|avery/i],
  // the shorter trips, a destination at a time
  'Cincinnati': ['Cincinnati, OH', 'OH', /cincinnati/i],
  'Columbus': ['Columbus, OH', 'OH', /columbus/i],
  'Dayton': ['Dayton, OH', 'OH', /dayton/i],
  'Stow': ['Stow, OH', 'OH', /stow/i],
  'Hocking Hills': ['Hocking Hills, OH', 'OH', /hocking|cantwell/i],
  'Covington': ['Covington, KY', 'KY', /wunderbar/i],
  'Mammoth Cave': ['Mammoth Cave National Park, KY', 'KY', /mammoth|river styx/i],
  'Holiday World': ['Holiday World, Santa Claus, IN', 'IN', /holiday world/i],
  'Ferdinand': ['Ferdinand, IN', 'IN'],
  'Chattanooga': ['Chattanooga, TN', 'TN', /chattanooga/i],
  'Fall Creek Falls': ['Fall Creek Falls State Park, TN', 'TN'],
  'Silver Spring': ['Silver Spring, MD', 'MD'],
  'Washington, DC': ['Washington, DC', 'DC', /\bDC\b/],
  'Alexandria': ['Alexandria, VA', 'VA', /aslin/i],
  '2023-02/Shenandoah': ['Shenandoah National Park, VA', 'VA', /overall run/i],
  'Luray Caverns': ['Luray Caverns, VA', 'VA', /luray/i],
  'Richmond': ['Richmond, VA', 'VA'],
  'Humpback Rocks': ['Humpback Rocks, VA', 'VA', /humpback/i],
  'Blowing Rock': ['Blowing Rock, NC', 'NC', /blowing rock/i],
  'Harpers Ferry': ['Harpers Ferry, WV', 'WV', /harpers ferry/i],
  'Asheville': ['Asheville, NC', 'NC'],
  'Rainbow Falls': ['Rainbow Falls, NC', 'NC', /north carolina/i],
  'Canton': ['Canton, GA', 'GA', /georgia|cousins/i],
  'North Georgia': ['The North Georgia Mountains', 'GA', /state parks|a third was/i],
  'Cloudland Canyon': ['Cloudland Canyon State Park, GA', 'GA', /cloudland/i],
  'Key West': ['Key West, FL', 'FL', /key west/i],
  'Clearwater Beach': ['Clearwater Beach, FL', 'FL', /cabana/i],
  'Lancaster': ['Lancaster, PA', 'PA', /lancaster/i],
  'Harrisburg': ['Harrisburg, PA', 'PA', /harrisburg/i],
  'Fallingwater': ['Fallingwater, PA', 'PA', /fallingwater|masterpiece/i],
  'Pittsburgh': ['Pittsburgh, PA', 'PA', /our hotel in pittsburgh|gluhwein/i],
  'Longwood Gardens': ['Longwood Gardens, PA', 'PA', /longwood/i],
  'Ricketts Glen': ['Ricketts Glen State Park, PA', 'PA', /ricketts glen/i],
  'Worlds End': ['Worlds End State Park, PA', 'PA', /worlds end/i],
  'Hersheypark': ['Hersheypark, PA', 'PA', /hersheypark/i],
  'Ithaca': ['Ithaca, NY', 'NY', /ithaca/i],
  'The Finger Lakes': ['Ithaca & the Finger Lakes, NY', 'NY', /taughannock/i],
  'Watkins Glen': ['Watkins Glen State Park, NY', 'NY', /watkins/i],
  'Letchworth': ['Letchworth State Park, NY', 'NY', /letchworth/i],
  'Niagara Falls': ['Niagara Falls, NY', 'NY', /niagara/i],
  'The Thousand Islands': ['The Thousand Islands, NY', 'NY', /thousand islands/i],
  'Saratoga Springs': ['Saratoga Springs, NY', 'NY', /saratoga/i],
  'The Adirondacks': ['The Adirondacks, NY', 'NY', /fall colors/i],
  'Troy & Cohoes': ['Troy & Cohoes, NY', 'NY'],
  'Lake George': ['Lake George, NY', 'NY', /lake george/i],
  'Ausable Chasm': ['Ausable Chasm, NY', 'NY', /ausable/i],
  'Thacher Park': ['Thacher State Park, NY', 'NY', /thatcher/i],
  'Newport': ['Newport, RI', 'RI', /newport/i],
  'Mystic': ['Mystic, CT', 'CT', /mystic|sea lion/i],
  'Cape Cod': ['Cape Cod, MA', 'MA'],
  'Saint-Gaudens': ['Saint-Gaudens National Historical Park, NH', 'NH', /saint-gaudens/i],
  '2025-07/Stowe': ['Near Stowe, VT', 'VT'],
  'Mount Mansfield': ['Mount Mansfield, VT', 'VT', /mansfield|strenuous/i],
  'Woodstock': ['Woodstock, VT', 'VT', /marsh billings/i],
  'Mount Hunger': ['Mount Hunger, VT', 'VT', /we hiked mt hunger/i],
  "Camel's Hump": ["Camel's Hump, VT", 'VT', /camels hump/i],
  'Quebec City': ['Quebec City, QC', 'CA-QC', /quebec city/i],
  'Montreal': ['Montreal, QC', 'CA-QC'],
  'Coronado': ['Coronado, CA', 'CA', /coronado|walked the beach/i],
  'Encinitas': ['Encinitas, CA', 'CA', /encinitas|meditation/i],
  'Kings Canyon': ['Kings Canyon National Park, CA', 'CA', /kings canyon/i],
  'Sequoia': ['Sequoia National Park, CA', 'CA', /sequoia/i],
  'Yosemite': ['Yosemite National Park, CA', 'CA', /yosemite/i],
  'Muir Woods': ['Muir Woods National Monument, CA', 'CA', /muir woods/i],
  'Russian River Valley': ['Russian River Valley, CA', 'CA', /russian river/i],
  'Lake Tahoe': ['Lake Tahoe, CA', 'CA', /tahoe|incline/i],
  'Napa Valley': ['Napa Valley, CA', 'CA'],
  // the honeymoon
  'Sacramento': ['Sacramento, CA', 'CA', /landing in sacramento/i],
  'Lassen Volcanic': ['Lassen Volcanic National Park, CA', 'CA', /lassen|bumpass/i],
  'The Redwoods': ['Redwood National & State Parks, CA', 'CA', /redwood/i],
  'Eureka': ['Eureka, CA', 'CA', /eureka/i],
  'Crater Lake': ['Crater Lake National Park, OR', 'OR', /crater lake|chipmunks/i],
  'Multnomah Falls': ['Multnomah Falls, OR', 'OR', /multnomah|few more falls/i],
  'Hood River': ['Hood River, OR', 'OR', /hood river/i],
  'Mount Hood': ['Mount Hood, OR', 'OR', /drive to mount hood/i],
  'Mount St. Helens': ['Mount St. Helens, WA', 'WA', /saint helens is|blown away|coldwater/i],
  'Mount Rainier': ['Mount Rainier National Park, WA', 'WA', /rainier/i],
  'North Cascades': ['North Cascades National Park, WA', 'WA', /visitor center|north cascades/i],
  'Hoquiam': ['Hoquiam, WA', 'WA', /hoquiam/i],
  'The Olympic Beaches': ['The Olympic Beaches, WA', 'WA', /beaches/i],
  'Lake Crescent': ['Lake Crescent, WA', 'WA'],
  'Port Angeles': ['Port Angeles, WA', 'WA', /did we also mention our hotel/i],
  'Hurricane Ridge': ['Hurricane Ridge, WA', 'WA', /klahhane|hurricane ridge/i],
  'Hoh Rain Forest': ['Hoh Rain Forest, WA', 'WA', /\bhoh\b|ferns/i],
  'Rialto Beach': ['Rialto Beach, WA', 'WA', /rialto/i],
  'Strait of Juan de Fuca': ['Strait of Juan de Fuca, WA', 'WA', /juan de fuca/i],
  'Bainbridge Island': ['Bainbridge Island, WA', 'WA', /bainbridge|explored the island/i],
  'Seattle': ['Seattle, WA', 'WA', /fremont/i],
};
const sentences = text => [].concat(text).join(' ').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
// "March 8, 2024", "March 8 to 9, 2024", "December 31, 2024 to January 1, 2025"
function daysSpan(days) {
  const d = [...new Set(days)].sort().map(s => s.split('-').map(Number));
  const [a, b] = [d[0], d[d.length - 1]];
  const on = x => `${MONTHS[x[1] - 1]} ${x[2]}`;
  if (a.join() === b.join()) return `${on(a)}, ${a[0]}`;
  if (a[0] !== b[0]) return `${on(a)}, ${a[0]} to ${on(b)}, ${b[0]}`;
  if (a[1] !== b[1]) return `${on(a)} to ${on(b)}, ${a[0]}`;
  return `${on(a)} to ${b[2]}, ${a[0]}`;
}
function byPlace(t, m, year, picks, hidden, href) {
  const key = `${year}-${String(m.month).padStart(2, '0')}|${t.place}`;
  const mine = Object.entries(PHOTO_PLACE).filter(([, v]) => v[2] === key);
  if (!mine.length) return false;
  // one name can mean something else on one trip: "2026-12/Cincinnati"
  const full = name => PLACE[`${key.slice(0, 7)}/${name}`] || PLACE[name];
  const groups = new Map();
  mine.forEach(([web, [name, day]]) => {
    if (!full(name)) throw new Error(`no full name for ${name} in PLACE`);
    if (!groups.has(name)) groups.set(name, { name, webs: [], days: [] });
    const g = groups.get(name);
    g.webs.push(`continued_trips/${web}`);
    g.days.push(day);
  });
  // the year page's own photographs for this trip, with their captions and crops
  const own = new Map((m.photos || []).filter(p => p.src).map(p => [p.src, p]));
  const said = sentences(t.text);
  groups.forEach(g => {
    const [place, st, words] = full(g.name);
    const firstOwn = g.webs.filter(w => own.has(w));
    const rest = g.webs.filter(w => !own.has(w)).sort();
    const pics = [...firstOwn, ...rest].slice(0, 6).map(src => {
      const p = own.get(src) || {};
      return { src, cap: p.cap, pos: p.pos, home: st };
    });
    // a road trip told in one short piece keeps a line for each stop in "map"
    const line = t.map && t.map[g.name];
    const about = line ? sentences(line) : words ? said.filter(s => words.test(s)) : [];
    push({
      place,
      short: g.name,
      // no day on record for a photograph: the trip's own dates
      date: g.days.every(Boolean) ? daysSpan(g.days) : dated(t.dates, year),
      year,
      text: about.length ? blurb(about.join(' ')) : blurb(t.text),
      tr: about.length ? undefined : t.place,
      href: href || (hidden ? (t.highlight || '') : `${year}.html#${MONTHS[m.month - 1].toLowerCase()}`),
      go: hidden && t.highlight ? 'Read the highlight' : '',
      pics,
    });
  });
  return true;
}

/* Volume two: the year pages. The honeymoon runs a day at a time, the rest of
   the year a trip at a time.

   A year marked "hidden" in years/index.js is still being written: its trips
   go on the map, but nothing links to its page. A trip of that year that has
   a highlight page of its own (the trip's "highlight") links there instead,
   and the rest have no link until the year is on show. */
YEARS.forEach(({ year, hidden }) => {
  const Y = read(`assets/js/years/${year}.js`, 'MW_YEAR');

  const H = Y.honeymoon;
  if (H) {
    (H.days || []).forEach(d => {
      const pics = (d.photos || []).filter(p => p.src);
      // the same id year.js gives the day: two halves of one day are -1 and -2
      const href = `${year}.html#day-${d.day}${d.part ? `-${String(d.part).replace(/\D/g, '')}` : ''}`;
      // a day of several stops comes apart like any other trip
      const month = MONTHS.findIndex(n => d.date.includes(n)) + 1;
      if (byPlace({ place: d.where, text: d.text, dates: d.date }, { month, photos: d.photos }, year, pics, false, href)) return;
      push({
        place: d.where || d.title,
        short: d.title,
        date: `${d.date}, ${year}`,
        year,
        text: blurb(d.text),
        href,
        full: d.text,
        pics: pics.map(p => ({ src: p.src, cap: p.cap, pos: p.pos })),
      });
    });
  }

  (Y.months || []).forEach(m => {
    const split = splitPhotos(m);
    (m.trips || []).forEach((t, k) => {
      const pics = split[k] || [];
      if (byPlace(t, m, year, pics, hidden)) return;
      push({
        place: t.place,
        short: String(t.place).split(/[,:&]| to /)[0].trim(),
        date: t.dates ? dated(t.dates, year) : `${MONTHS[m.month - 1]} ${year}`,
        year,
        text: blurb(t.text),
        href: hidden ? (t.highlight || '') : `${year}.html#${MONTHS[m.month - 1].toLowerCase()}`,
        go: hidden && t.highlight ? 'Read the highlight' : '',
        full: t.text,
        pics: pics.map(p => ({ src: p.src, cap: p.cap, pos: p.pos })),
      });
    });
  });
});

/* ── Write it out ─────────────────────────────────────────────────────────
   "by" is state code to the places in it, so a click on the map is a lookup
   and nothing more. A place they went back to is one card, not one a visit:
   "n" is its name and "v" the memories made there, newest first. "c" is how
   many trips those were, when it is fewer: three days in Seattle on the
   honeymoon are three memories of one visit.                                */

const when = m => {
  const [, mon, day] = m.date.match(/([A-Z][a-z]+) (\d+)/g)?.map(x => x.split(' '))
    .filter(x => MONTHS.includes(x[0])).map(x => [0, MONTHS.indexOf(x[0]) + 1, +x[1]])[0] || [0, 0, 0];
  return Number((m.date.match(/\d{4}/) || [m.year])[0]) * 10000 + mon * 100 + day;
};
// the same place under the names different chapters gave it
const placeName = (m, s) => String((m.t && m.t[s]) || m.short)
  .replace(/,? Day \d+$/, '').replace(/ \(yet again\)$/, '')
  .replace(/^Shenandoah National Park$/, 'Shenandoah');
const by = {};
items.forEach((m, i) => m.st.forEach(s => {
  const n = placeName(m, s);
  const list = (by[s] ||= []);
  const at = list.find(p => p.n === n);
  if (at) at.v.push(i); else list.push({ n, v: [i] });
}));
Object.values(by).forEach(list => {
  list.forEach(p => {
    p.v.sort((a, b) => when(items[b]) - when(items[a]));
    const trips = new Set(p.v.map(i => (/#day-/.test(items[i].href) ? 'honeymoon' : i))).size;
    if (trips < p.v.length) p.c = trips;
  });
  list.sort((a, b) => when(items[b.v[0]]) - when(items[a.v[0]]));
});

/* A state with nothing filed under it, but a trip that names it: the panel
   says which trip and links to it, instead of calling it a drive through. */
const bare = {};
// a trip with no page to link to yet cannot be the answer, so it is left out
unfiled.filter(u => !by[u.c] && u.m.href).forEach(u => (bare[u.c] ||= []).push({ n: u.n, y: u.m.year, h: u.m.href }));

const url = src => (src.includes('/') ? `assets/${src}` : `assets/photos/${src}`);
const j = v => JSON.stringify(v);
const body = items.map(m => {
  // "s" is the state a photograph was taken in, "t" what to call the memory
  // when a given state is the one someone picked. Both are left out when
  // there is nothing to say.
  const pics = m.pics.map(p => `{"u":${j(url(p.src))}${p.cap ? `,"c":${j(p.cap)}` : ''}${p.pos ? `,"p":${j(p.pos)}` : ''}${p.st ? `,"s":${j(p.st)}` : ''}}`);
  const t = Object.keys(m.t).length ? `"t":${j(m.t)},` : '';
  const go = m.go ? `"go":${j(m.go)},` : '';
  const tr = (m.tr ? `"tr":${j(m.tr)},` : '') + (m.x && Object.keys(m.x).length ? `"x":${j(m.x)},` : '');
  return `  {"st":${j(m.st)},"place":${j(m.place)},"short":${j(m.short)},"date":${j(m.date)},"year":${j(m.year)},"href":${j(m.href)},${go}${t}\n   ${tr}"text":${j(m.text)},\n   "pics":[${pics.join(',')}]}`;
}).join(',\n');

const out = `/* Every trip on the site, filed under the state it happened in, so the map on
   the home page can hand back photographs the moment someone clicks a state.
   Generated by tools/build-memories.mjs from data.js, years/20XX.js and
   years/places.js: run that again after adding a trip, do not edit this.
   "by" is a state code to the places in it: "n" the place, "v" the memories
   made there, newest first, "c" how many trips, if fewer. On a memory,
   "t" is what to call it when a given state is picked, and a photograph's
   "s" is the state it was taken in, so a trip that crossed a line shows the
   right half of itself under either one. "bare" is a state with nothing
   filed under it, and the trips that name it all the same. A memory from a
   year that is not on show yet has an empty "href", or a highlight page and
   the "go" to print on the link to it. */
window.MW_MEMORIES = {
 "items": [
${body}
 ],
 "by": ${JSON.stringify(by)},
 "bare": ${JSON.stringify(bare)}
};
`;

fs.writeFileSync(path.join(ROOT, 'assets/js/memories.js'), out);

console.log(`${items.length} memories, ${Object.values(by).flat().length} places, ${Object.keys(by).length} states`);
console.log(Object.entries(by).sort((a, b) => b[1].length - a[1].length)
  .map(([s, l]) => `${s}:${l.length}`).join('  '));
if (unfiled.length) {
  console.log('\nNamed by a trip, but no photograph from there, so not on the map under it:');
  unfiled.forEach(u => console.log(`  ${u.c}  ${u.n}, ${u.m.year}  (${u.m.place})${by[u.c] ? '' : '  <- the state has nothing else'}`));
}
if (unclaimed.length) {
  console.log('\nOn a month page, but in no memory, because nothing says which of the month\'s trips they are from:');
  unclaimed.forEach(p => console.log(`  ${path.basename(p.src)}  ${p.cap || '(no caption)'}`));
}
if (unsure.length) {
  console.log('\nNothing says which state these were taken in. Name the place in the caption, or add them to PIC_ST:');
  unsure.forEach(({ m, p }) => console.log(`  ${path.basename(p.src)}  ${p.cap || '(no caption)'}  (${m.place})`));
}
