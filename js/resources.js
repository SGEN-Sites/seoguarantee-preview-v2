// resources.js: one search and nine topics re-sort the 36 pieces; the cards glide to their new places. Without it all 36 are there, in the same layout.
import { FX, PHONE, $, $$, depth } from './site.js?v=7040fa34';
const rs = $('[data-rs]'), form = $('.lb__q'), q = $('#rs-q'), sg = $('#rs-sg'), say = $('.rs-n', rs), nav = $('.rs-t', rs), row = $('ul', nav), words = $$('a', nav), hl = $('.rs-hl', nav), none = $('.rs-e', rs), hd = $('.hd');
const deep = $('[data-deep]'); if (FX && !PHONE.matches && !matchMedia('(max-width:900px),(max-aspect-ratio:1/1)').matches) addEventListener('load', () => setTimeout(() => { deep.dataset.depth = deep.dataset.deep; depth(deep); }, 250));
const RG = ',1,2,3,13,23,33,133,233,333,1333,2333,123123'.split(','), RA = ',1,2,3,4,23,33,34,44,333,433,434,444,3334,3434,4344,4444,34343,34344,34444,44444,343434,343444,344444,3434343'.split(',');
const low = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9$%]+/g, ' ').trim();
const lists = $$('.rs-l', rs).map((el) => ({ el, g: el.dataset.g === '1', all: $$('.rs-i', el).map((li, n) => ({ li, n, t: li.dataset.t, name: low($('h3', li).textContent), topic: low($('.m b', li).textContent), sum: low(li.dataset.s), key: low(li.dataset.k) })) })), every = lists.flatMap((l) => l.all);
let topic = '', query = '';
const starts = (hay, w) => (' ' + hay).includes(' ' + w);
const score = (p, ws) => { let s = 0; for (const w of ws) { const one = w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w, v = starts(p.name, one) ? 8 : starts(p.topic, one) ? 5 : starts(p.key, one) ? 3 : starts(p.sum, one) ? 2 : 0; if (!v) return 0; s += v; } return s; };
const find = (v, l = every) => { const ws = low(v).split(' ').filter(Boolean); return ws.length ? l.map((p) => [p, score(p, ws)]).filter((x) => x[1]).sort((a, b) => b[1] - a[1] || a[0].n - b[0].n).map((x) => x[0]) : []; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, E = 'cubic-bezier(.2,.8,.2,1)';

function place({ el, g, all }) {
  const hit = topic ? all.filter((p) => p.t === topic) : query ? find(query, all) : all, pat = (g ? RG : RA)[hit.length], at = []; let f = 0;
  for (const w of pat) { for (let p = 0; p < +w; p++) at.push([w, f % 2]); f += w === '1'; }
  all.forEach((p) => { p.li.hidden = !hit.includes(p); }); hit.forEach((p, i) => { [p.li.dataset.w, p.li.dataset.f] = at[i]; }); el.append(...hit.map((p) => p.li)); return hit.length;
}
const plate = () => { const a = $('[aria-current]', nav) || words[0], li = a.parentElement; hl.style.width = a.offsetWidth + 'px'; hl.style.transform = `translateX(${li.offsetLeft}px)`; };
const top = () => rs.getBoundingClientRect().top + scrollY - hd.offsetHeight;
function sort({ move = true, go = true } = {}) {
  const H = innerHeight, live = move && FX, seen = (r) => r.width && r.bottom > -H * .4 && r.top < H * 1.4, was = live ? new Map(every.map((p) => [p.li, p.li.getBoundingClientRect()])) : null;
  words.forEach((a) => (a.dataset.topic === topic && !query ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  rs.classList.toggle('on', !!topic); rs.classList.toggle('q', !!query);
  const [g, r] = lists.map(place), n = g + r; rs.classList.toggle('zero', !n); rs.classList.toggle('nog', !g); rs.classList.toggle('no', !r); none.hidden = !!n; $('q', none).textContent = query; plate();
  const w = topic ? words.find((a) => a.dataset.topic === topic) : null, what = [g && plural(g, 'guide'), r && plural(r, 'article')].filter(Boolean).join(' and '); say.textContent = !n ? 'No matches' : w ? `${w.textContent}: ${what}` : query ? `${what} about “${query}”` : `${n} guides and articles`;
  if (w) row.scrollTo({ left: w.parentElement.offsetLeft - row.clientWidth / 2 + w.offsetWidth / 2, behavior: FX ? 'smooth' : 'auto' });
  if (go) scrollTo({ top: top() + 1, behavior: 'instant' }); if (!live) return; let k = 0;
  for (const { li } of every) { if (li.hidden) continue; const b = li.getBoundingClientRect(), a = was.get(li); if (!seen(b)) continue; if (seen(a)) { const s = a.width / b.width; li.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${s})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 520, easing: E }); } else li.animate([{ opacity: 0, transform: 'translateY(50px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 440, delay: Math.min(k++, 6) * 40, easing: E, fill: 'backwards' }); }
}
const known = (h) => (h.startsWith('#topic-') && words.some((a) => a.dataset.topic === h.slice(7)) ? h.slice(7) : '');
const go = (t, o) => { topic = t; query = ''; q.value = ''; sort(o); }, ask = (v) => { topic = ''; query = v.trim(); q.value = query; close(); if (location.hash !== '#library') history.pushState(null, '', '#library'); sort(); };
for (const a of words) a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const t = a.dataset.topic; history.pushState(null, '', t ? '#topic-' + t : '#library'); go(t); });
document.addEventListener('click', (e) => { const b = e.target.closest('[data-try]'); if (b) ask(b.dataset.try); else if (!form.contains(e.target)) close(); });

// ---- the search answers while you type: the five best guides, with arrow keys and Enter
let at = -1; const close = () => { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); at = -1; };
const mark = (i) => { const o = $$('a', sg); if (!o.length) return; at = (i + o.length) % o.length; o.forEach((x, k) => { x.classList.toggle('on', k === at); x.setAttribute('aria-selected', k === at); }); q.setAttribute('aria-activedescendant', o[at].id); };
function hint() {
  const v = q.value.trim(); if (v.length < 2) return close(); const l = find(v).slice(0, innerHeight < 760 || innerWidth < 700 ? 4 : 5), was = !sg.hidden; sg.textContent = ''; at = -1; q.removeAttribute('aria-activedescendant');
  for (const [i, p] of l.entries()) { const a = document.createElement('a'), im = document.createElement('img'), b = document.createElement('b'), s = document.createElement('span'); a.href = $('a', p.li).href; a.id = 'sg' + i; a.setAttribute('role', 'option'); a.tabIndex = -1; im.src = $('img', p.li).src; im.alt = ''; im.style.objectPosition = $('.im', p.li).style.getPropertyValue('--op'); b.textContent = $('h3', p.li).textContent; s.textContent = `${$('.m b', p.li).textContent}, ${$('.m span', p.li).textContent}`; a.append(im, b, s); sg.append(a); }
  if (!l.length) { const p = document.createElement('p'); p.textContent = 'No guide has that word. Try a shorter one.'; sg.append(p); }
  sg.hidden = false; q.setAttribute('aria-expanded', 'true'); if (!was && FX) sg.animate([{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: E });
}
q.addEventListener('input', hint); q.addEventListener('focus', () => q.value && hint());
q.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && !sg.hidden) { e.preventDefault(); mark(at < 0 && d < 0 ? -1 : at + d); } else if (e.key === 'Escape') { e.preventDefault(); if (!sg.hidden) close(); else if (query) go('', { go: false }); else q.value = ''; } });
form.addEventListener('focusout', (e) => { if (e.relatedTarget && !form.contains(e.relatedTarget)) close(); });
form.addEventListener('submit', (e) => { e.preventDefault(); const o = $$('a', sg)[at]; if (o && !sg.hidden) { location.href = o.href; return; } q.blur(); ask(q.value); });

// ---- addresses, the sticky row and the first look
// the topic row fades out on the side where it goes on
const ends = () => { row.classList.toggle('fl', row.scrollLeft > 6); row.classList.toggle('fr', row.scrollLeft < row.scrollWidth - row.clientWidth - 6); }; row.addEventListener('scroll', ends, { passive: true }); new ResizeObserver(ends).observe(row); document.fonts?.ready.then(ends);
for (const ev of ['popstate', 'hashchange']) addEventListener(ev, () => { const t = known(location.hash); if (t === topic && !query) return; go(t); if (t) for (const ms of [0, 60]) setTimeout(() => scrollTo({ top: top() + 1, behavior: 'instant' }), ms); });
addEventListener('scroll', () => nav.classList.toggle('st', nav.getBoundingClientRect().top <= hd.offsetHeight + 1), { passive: true });
plate(); new ResizeObserver(plate).observe(row);
if (known(location.hash)) { go(known(location.hash), { move: false, go: false }); const n = performance.getEntriesByType('navigation')[0]; if (!n || n.type === 'navigate') { const d = () => { if (words.includes(document.activeElement)) document.activeElement.blur(); scrollTo({ top: top() + 1, behavior: 'instant' }); }; d(); addEventListener('load', () => setTimeout(d), { once: true }); } }
