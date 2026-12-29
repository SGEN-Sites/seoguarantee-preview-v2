// The index of the 36 guides: one cover follows the line you are on; the search line and the topics set which lines are there. Without scripts all 36 stand in order.
import { ROOT, FX, $, $$, lock } from './site.js?v=f568fe79';
const lb = $('[data-lb]'), bar = $('[data-bar]', lb), form = $('.lq__f', bar), q = $('#rs-q'), tb = $('[data-topics]', bar), tp = $('.lq__p', bar), nav = $('.lt', lb), ix = $('[data-ix]', lb), say = $('.ix__q', ix), none = $('.ix__e', ix), wide = matchMedia('(min-width:1001px) and (min-aspect-ratio:1/1)'), hover = matchMedia('(hover:hover)').matches;
const low = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9$%]+/g, ' ').trim(), text = (e) => e.textContent.replace(/\s+/g, ' ').trim();
const lists = $$('.ix__g', ix).map((g) => ({ g, ol: $('ol', g), word: g.dataset.g, all: $$('.ix__r', g).map((li, n) => ({ li, n, t: li.dataset.t, c: li.dataset.c, sum: text($('.ix__s', li)), top: text($('.ix__m b', li)), min: text($('.ix__m span', li)) })) })), every = lists.flatMap((l) => l.all);
for (const p of every) Object.assign(p, { name: low(text($('h3', p.li))), topic: low(p.top), low: low(p.li.dataset.s), key: low(p.li.dataset.k) });

// ---- the cover: out of focus, and in focus again on the next line
const cover = $('.lb__c', lb), x = $('.lb__x', lb), sum = $('[data-sum]', x), top = $('[data-top]', x), min = $('[data-min]', x); let now = every[0], turn = 0, tm = 0;
now.li.classList.add('on');
function show(p) {
  if (!p || p === now) return; now.li.classList.remove('on'); now = p; p.li.classList.add('on'); if (!wide.matches) return; const t = ++turn; x.classList.add('off'); clearTimeout(tm); tm = setTimeout(() => { sum.textContent = p.sum; top.textContent = p.top; min.textContent = p.min; x.classList.remove('off'); }, FX ? 200 : 0);
  const im = new Image(); im.alt = ''; im.srcset = [640, 1280].map((w) => `${ROOT}a/g/${p.c}-${w}.webp ${w}w`).join(','); im.sizes = 'max(52vw,126vh)'; im.src = `${ROOT}a/g/${p.c}-1280.webp`; im.className = 'new';
  const put = () => { if (t !== turn) return; const old = $$('img', cover); cover.append(im); im.getBoundingClientRect(); im.classList.remove('new'); old.forEach((o) => { o.classList.add('old'); setTimeout(() => (o.closest('picture') || o).remove(), FX ? 520 : 0); }); }; im.decode().then(put, () => {});
}
// the line you are on: the one under the pointer; while the page moves, the one at reading height
let py = -1, px = 0, raf = 0; const live = () => every.filter((p) => !p.li.hidden);
const at = () => { raf = 0; if (!wide.matches) return; const L = live(); if (!L.length) return; const y = py > 0 && px < innerWidth * .6 ? py : innerHeight * .5; if (L[0].li.getBoundingClientRect().top > y) return show(L[0]); let hit = L[0]; for (const p of L) { if (p.li.getBoundingClientRect().top <= y) hit = p; else break; } show(hit); };
addEventListener('scroll', () => { raf ||= requestAnimationFrame(at); }, { passive: true }); if (hover) ix.addEventListener('pointermove', (e) => { py = e.clientY; px = e.clientX; const li = e.target.closest('.ix__r'); if (li) show(every.find((p) => p.li === li)); }); lb.addEventListener('pointerleave', () => { py = -1; });
ix.addEventListener('focusin', (e) => { const li = e.target.closest('.ix__r'); if (li) show(every.find((p) => p.li === li)); });

// ---- finding: title first, then topic, then keywords, then the summary
const starts = (h, w) => (' ' + h).includes(' ' + w), one = (w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
const score = (p, ws) => { let s = 0; for (const w of ws) { const v = starts(p.name, w) ? 8 : starts(p.topic, w) ? 5 : starts(p.key, w) ? 3 : starts(p.low, w) ? 2 : 0; if (!v) return 0; s += v; } return s; };
let topic = '', query = ''; const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, words = () => $$('[data-topic]', lb);
/** where the first line stands right under the search line */
const natural = () => Math.max(0, ix.getBoundingClientRect().top + scrollY - bar.offsetHeight - (wide.matches ? $('.hd').offsetHeight + 26 : 14));
function set({ go = true, smooth = true } = {}) {
  const ws = low(query).split(' ').filter(Boolean).map(one), res = lists.map(({ g, ol, all }) => { const hit = ws.length ? all.map((p) => [p, score(p, ws)]).filter((r) => r[1]).sort((a, b) => b[1] - a[1] || a[0].n - b[0].n).map((r) => r[0]) : all.filter((p) => !topic || p.t === topic); all.forEach((p) => { p.li.hidden = !hit.includes(p); }); ol.append(...hit.map((p, i) => (p.li.style.setProperty('--i', i), p.li))); g.hidden = !hit.length; return hit.length; }), n = res[0] + res[1], cur = topic && !query ? words().find((a) => a.dataset.topic === topic) : null;
  for (const a of words()) a.dataset.topic === topic && !query ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  const what = lists.map((l, i) => res[i] && plural(res[i], l.word)).filter(Boolean).join(' and '), name = cur ? cur.firstChild.textContent.trim() : ''; say.textContent = !n ? 'No matches' : cur ? `${name}: ${what}` : query ? `${what} about “${query}”` : `${n} guides and articles`; none.hidden = !!n; $('q', none).textContent = query;
  lb.classList.toggle('f', !!(topic || query)); $('span', tb).textContent = cur ? name : 'Topics'; ix.classList.remove('go'); void ix.offsetWidth; ix.classList.add('go');
  if (go) { const y = natural(); if (Math.abs(scrollY - y) > 6) scrollTo({ top: y, behavior: smooth && FX ? 'smooth' : 'instant' }); } const f = live()[0]; if (f) show(f);
}
const hash = (h) => { if (location.hash !== h) history.pushState(null, '', h); };
const pick = (t, o) => { topic = t; query = ''; q.value = ''; set(o); }, ask = (v) => { query = v.trim(); topic = ''; set(); };
let wait = 0; q.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => ask(q.value), 90); }); q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; ask(''); } });
form.addEventListener('submit', (e) => { e.preventDefault(); clearTimeout(wait); ask(q.value); q.blur(); });
document.addEventListener('click', (e) => { const b = e.target.closest('[data-try]'); if (b) { q.value = b.dataset.try; ask(q.value); } });

// ---- every topic at once
tp.innerHTML = $('ul', nav).outerHTML.replace(/ id="[^"]*"/g, ''); tb.hidden = false; const sheet = (on) => { if (tp.hidden === !on) return; tp.hidden = !on; tb.setAttribute('aria-expanded', on); if (!wide.matches) lock(on); if (on && FX) tp.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); };
tb.addEventListener('click', () => { const on = tp.hidden; if (on && !wide.matches) scrollTo({ top: natural(), behavior: 'instant' }); sheet(on); }); document.addEventListener('click', (e) => { if (!bar.contains(e.target)) sheet(false); }); bar.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !tp.hidden) { sheet(false); tb.focus(); } }); bar.addEventListener('focusout', (e) => { if (e.relatedTarget && !bar.contains(e.relatedTarget)) sheet(false); });
lb.addEventListener('click', (e) => { const a = e.target.closest('[data-topic]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); sheet(false); const t = a.dataset.topic; hash(t ? '#topic-' + t : '#library'); pick(t); });
const known = () => { const t = location.hash.replace('#topic-', ''); return location.hash.startsWith('#topic-') && words().some((a) => a.dataset.topic === t) ? t : ''; };
for (const ev of ['popstate', 'hashchange']) addEventListener(ev, () => { const t = known(); if (t !== topic || query) pick(t, { smooth: false }); });
const stuck = () => bar.classList.toggle('st', bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1 && scrollY > 40); addEventListener('scroll', stuck, { passive: true }); stuck();
if (known()) { pick(known(), { go: false }); const d = () => scrollTo({ top: natural(), behavior: 'instant' }); d(); addEventListener('load', () => setTimeout(d, 60), { once: true }); }

// ---- three films: the picture shows the one you point at
{ const s = $('.lf2'), a = $$('.lf2__l a', s), v = $$('.tabs__p>div', s), on = (i) => { a.forEach((e, j) => e.classList.toggle('on', j === i)); v.forEach((e, j) => e.classList.toggle('on', j === i)); }; a.forEach((e, i) => { e.addEventListener('pointerenter', () => on(i)); e.addEventListener('focus', () => on(i)); }); on(0); $('.lf2__v', s).addEventListener('click', () => (a.find((e) => e.classList.contains('on')) || a[0]).click()); }
