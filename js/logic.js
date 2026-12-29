// The rules of the guided start: reading a page, the word check, suggestions, the last heading, the text for the "message" field.
// Plain functions, no dependencies, no network. Tested with logic-test.mjs and route-test.mjs in this folder. Every text here is site copy: see docs/v2/review/ref-conversion.md, part 3.
const SMALL = new Set('a an and are at best by for from get i in is it me my near nearby need now of on open or our the to top what where which who with you your close closest around here how do does can find good de del la el los en para con y mi cerca abierto ahora'.split(' '));
const flat = (s) => (s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2019']/g, '').replace(/\b([a-z])\/([a-z])\b/g, '$1$2');
const split = (s) => flat(s).match(/[\p{L}\p{N}]+/gu) || [];
const one = (w) => w.length < 4 ? w : /(x|z|ch|sh|ss)es$/.test(w) ? w.slice(0, -2) : /ies$/.test(w) ? w.slice(0, -3) + 'y' : /[^sui]s$/.test(w) ? w.slice(0, -1) : w;
// words that only look like a trade ending: never matched on their stem
const WHOLE = new Set('shower flower plaster general generic counter letter poster center central corner summer dinner copper silver leather lumber timber chamber number master matter charter tower power hospital hotel festival capital medal metal crystal'.split(' '));
const base = (w) => { if (WHOLE.has(one(w))) return one(w); const m = one(w).match(/^(.{4,}?)(istry|ist|ing|er|or|al|ic|ed)$/); return m ? m[1] : one(w); };
// the words worth checking; a place name we know ("las vegas") stays in one piece
export function keyWords(phrase) {
  if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u.test(phrase || '')) return [];
  let p = ' ' + split(phrase).join(' ') + ' '; const kept = [];
  for (const c of PLACES) if (c.includes(' ') && p.includes(' ' + c + ' ')) { p = p.replace(' ' + c + ' ', ' ' + c.replace(/ /g, '_') + ' '); }
  for (const w of p.trim().split(' ')) if (w && !SMALL.has(w)) kept.push(w.replace(/_/g, ' '));
  return [...new Set(kept)];
}
// for each word: 'yes' when the word or its plural is there, a close form is named, 'no' otherwise
export function look(words, text) {
  const list = split(text), line = ' ' + list.join(' ') + ' ', exact = new Set(list.map(one)), close = new Map();
  for (const w of list) if (!close.has(base(w))) close.set(base(w), w);
  return words.map((w, i) => (w.includes(' ') ? line.includes(' ' + w + ' ') : exact.has(one(w))) ? { w, is: 'yes' }
    : (words[i + 1] && exact.has(one(w + words[i + 1]))) || (i && exact.has(one(words[i - 1] + w))) ? { w, is: 'yes' }
    : close.has(base(w)) ? { w, is: 'close', as: close.get(base(w)) } : { w, is: 'no' });
}
export function cleanSite(v) {
  let s = (v || '').trim().replace(/\s+/g, '').replace(/^(https?:)?\/*/i, '').replace(/[.,;]+$/, '');
  if (!s) return { error: 'empty' }; if (/^[^/]*@/.test(s)) return { error: 'email' };
  let u; try { u = new URL('https://' + s); } catch { return { error: 'shape' }; }
  if (!/^([^\s.]+\.)+[^\s.\d][^\s.]+$/.test(u.hostname) || u.username) return { error: 'shape' };
  return { url: u.href.replace(/[?#].*$/, ''), host: u.hostname.replace(/^www\./, ''), value: s };
}
const WALL = /^(just a moment|attention required|access denied|403|forbidden|are you a robot|robot or human|security check|one moment|pardon our interruption|verify(ing)? you|please wait|checking your browser|client challenge|human verification|bot verification|ddos-guard)/i;
export function readPage(data) {
  if (!data) return { ok: false, why: 'none' };
  if (data.httpStatus >= 400) return { ok: false, why: data.httpStatus === 404 || data.httpStatus === 410 ? 'missing' : 'blocked', status: data.httpStatus };
  if (WALL.test((data.title || '').trim())) return { ok: false, why: 'blocked' };
  const doc = new DOMParser().parseFromString(data.html || '', 'text/html');
  const types = []; const walk = (o) => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { [].concat(o['@type'] || []).forEach((t) => types.push(String(t).replace(/^.*[/#]/, ''))); Object.values(o).forEach(walk); } };
  doc.querySelectorAll('script[type="application/ld+json" i]').forEach((s) => { try { walk(JSON.parse(s.textContent)); } catch {} });
  // read text with and without gaps between elements, so neither <li>Dental</li><li>Implants</li> nor letter-by-letter titles are misread
  const gaps = (n) => { const w = doc.createTreeWalker(n, 4), o = []; while (w.nextNode()) o.push(w.currentNode.data); return o.join(' '); };
  const heads = [...doc.querySelectorAll('h1')].map((h) => h.textContent.trim() || [...h.querySelectorAll('img[alt]')].map((i) => i.alt).join(' ').trim()).map((t) => t.replace(/\s+/g, ' ')).filter(Boolean);
  const view = doc.querySelector('meta[name="viewport" i]')?.content || '', desc = doc.querySelector('meta[name="description" i]')?.content?.trim() || '';
  const title = (doc.querySelector('title')?.textContent || data.title || '').replace(/\s+/g, ' ').trim();
  doc.querySelectorAll('script,style,noscript,template,svg,iframe').forEach((n) => n.remove());
  const text = (doc.body ? gaps(doc.body) + ' ' + doc.body.textContent : '').replace(/\s+/g, ' ').trim();
  return { ok: text.length > 200 || heads.length > 0, why: text.length > 200 || heads.length ? '' : 'empty', title, desc, heads, text, phone: /width\s*=\s*device-width/i.test(view), types: [...new Set(types)], secure: /^https:/i.test(data.finalUrl || data.url || ''), url: data.finalUrl || data.url };
}
const NEAR = /\b(near me|nearby|near by|close by|closest|open now|open today|near you|around me|cerca de mi|abierto ahora)\b/i;
const STATES = 'alabama alaska arizona arkansas california colorado connecticut delaware florida georgia hawaii idaho illinois indiana iowa kansas kentucky louisiana maine maryland massachusetts michigan minnesota mississippi missouri montana nebraska nevada|new hampshire|new jersey|new mexico|new york|north carolina|north dakota|ohio oklahoma oregon pennsylvania|rhode island|south carolina|south dakota|tennessee texas utah vermont virginia washington|west virginia|wisconsin wyoming';
const CITIES = 'las vegas,north las vegas,henderson,reno,phoenix,scottsdale,tempe,mesa,chandler,glendale,tucson,anaheim,irvine,santa ana,orange county,los angeles,long beach,san diego,san jose,san francisco,oakland,sacramento,fresno,bakersfield,riverside,miami,fort lauderdale,orlando,tampa,jacksonville,houston,dallas,fort worth,austin,san antonio,el paso,arlington,chicago,philadelphia,boston,seattle,portland,denver,colorado springs,aurora,atlanta,charlotte,raleigh,nashville,memphis,louisville,columbus,cleveland,cincinnati,indianapolis,detroit,milwaukee,minneapolis,st louis,kansas city,omaha,oklahoma city,tulsa,new orleans,albuquerque,salt lake city,boise,pittsburgh,baltimore,washington dc,virginia beach,honolulu,brooklyn,queens,manhattan,clark county,maricopa county,harris county'.split(',').sort((a, b) => b.length - a.length);
const PLACES = [...CITIES, ...STATES.split('|').flatMap((x) => /^(new|north|south|west|rhode) /.test(x) ? [x] : x.split(' '))];
export function nearby(phrase) { const p = ' ' + split(phrase).join(' ') + ' '; const m = p.match(NEAR); if (m) return { near: m[1] }; const c = PLACES.find((x) => p.includes(' ' + x + ' ')); return c ? { place: c } : null; }
// the plain rules: service -> reason
export function suggest({ hasSite, page, phrase }) {
  const out = [], words = keyWords(phrase), place = nearby(phrase || '');
  if (!hasSite) out.push(['web', 'You do not have a website yet.', 'You do not have one yet']);
  if (place) { const t = place.near ? `Your customers add \u201C${place.near}\u201D` : 'Your customers name a place'; out.push(['local', t + '.', t]); }
  if (page?.ok && !page.phone) out.push(['web', 'Your page has no setting for phone screens.', 'No phone setting found']);
  if (page?.ok && words.length) {
    const top = look(words, page.title + ' \u00b7 ' + page.heads.join(' \u00b7 ')), all = look(words, [page.title, page.heads.join(' '), page.text].join(' '));
    const say = (l) => l.slice(0, 3).map((w) => `\u201C${w}\u201D`).join(', ').replace(/, ([^,]*)$/, ' and $1');
    const low = words.filter((w, i) => top[i].is === 'no' && all[i].is !== 'no'), gone = words.filter((w, i) => all[i].is === 'no');
    if (gone.length) out.push(['content', `Your home page does not say ${say(gone)}.`, `Not on your page: ${say(gone.slice(0, 1))}`]);
    if (low.length) out.push(['seo', `${say(low)} ${low.length > 1 ? 'are' : 'is'} on your page, but not in its title or main heading.`, `Not in your title: ${say(low.slice(0, 1))}`]);
  }
  if (!hasSite && words.length) out.push(['content', 'A new page needs the words your customers type.', 'New pages need words']);
  return out;
}
// the last scene's heading, the one extra hint, and the text that goes into the "message" field
const NAME = { seo: 'SEO', local: 'Local SEO', ai: 'AI search', web: 'website design', content: 'content writing', cro: 'conversion optimization', suite: 'the Full Suite' };
const ORDER = ['seo', 'local', 'ai', 'web', 'content', 'cro', 'suite'];
const join = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
export function route({ hasSite, chosen = [], marks = [] }) {
  const all = chosen.includes('suite') || chosen.length > 3, picked = ORDER.filter((k) => chosen.includes(k)), hinted = [...new Set(marks.map((m) => m[0]))];
  const first = all ? ['suite'] : picked.length ? picked : hinted.slice(0, 2);
  const also = all || !picked.length ? null : marks.find((m) => !picked.includes(m[0])) || null;
  const said = first.map((k) => k === 'web' && !hasSite ? 'your new website' : NAME[k]);
  return { head: `Let\u2019s start with ${said.length ? join(said) : 'an assessment'}.`, also: also ? `Also worth a look: ${NAME[also[0]]}. ${also[1]}` : '', first };
}
export function message({ note, phrase, hasSite, chosen = [], marks = [], page, tried, date }) {
  const cap = (s) => s.replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()), cut = (s, n = 90) => s.length > n ? s.slice(0, n - 1).trim() + '\u2026' : s, L = [];
  if (note?.trim()) L.push(note.trim(), '');
  if (phrase?.trim()) L.push('Customers search for: ' + phrase.trim());
  L.push('Wants: ' + (chosen.length ? ORDER.filter((k) => chosen.includes(k)).map((k) => cap(NAME[k])).join(', ') : 'not sure yet'));
  if (marks.length) L.push('Noticed: ' + marks.map((m) => `${cap(NAME[m[0]])}: ${m[1]}`).join(' '));
  if (page?.ok) L.push(`Home page, read ${date}: title \u201C${cut(page.title || 'none')}\u201D; main heading \u201C${cut(page.heads[0] || 'none')}\u201D; description ${page.desc ? 'yes' : 'none'}; phone setting ${page.phone ? 'yes' : 'none'}; structured data ${page.types.slice(0, 4).join(', ') || 'none'}.`);
  else if (hasSite && tried) L.push('Home page: could not be opened automatically. Please look by hand.');
  return L.join('\n');
}
// scene 3: the line beside each row. list comes from look()
export function caption(list) {
  const few = (a) => a.length > 4 ? a.slice(0, 3).join(', ') + ` and ${a.length - 3} more` : a.join(', ');
  const no = list.filter((x) => x.is === 'no').map((x) => x.w), near = list.filter((x) => x.is === 'close').map((x) => `${x.w} (your page says ${x.as})`);
  if (!no.length && !near.length) return 'Every word is here';
  if (no.length === list.length) return 'None of these words';
  return [no.length ? 'Not here: ' + few(no) : '', near.length ? 'Close: ' + near.join(', ') : ''].filter(Boolean).join('. ');
}
// addresses the page reader is not asked to open: they belong to a platform, not to the visitor
export const PLATFORM = /(^|\.)(facebook|instagram|linkedin|tiktok|youtube|yelp|google|x|twitter|pinterest)\.com$/i;
