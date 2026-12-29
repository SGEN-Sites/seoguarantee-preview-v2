// AI search: the answer that goes in and out of focus with four facts, the beam, the five jobs along one line, the ray
import { FX, $, $$, near, once, tabs, walk, progress } from './site.js?v=bb869d2e';
const Q = [
  { q: 'Who can fix my AC today?', i: 'For AC repair today, these companies look like the best fit:', d: { services: 'repairs AC units nearby,', hours: 'is open until 8 pm,', reviews: 'and recent reviews mention same-\u2060day visits.' }, o: ['repairs AC units and lists its prices.', 'takes calls in the evening.'] },
  { q: 'Best family dentist nearby?', i: 'For a family dentist close by, these practices come up most often:', d: { services: 'sees children and adults,', hours: 'opens on Saturdays,', reviews: 'and recent reviews mention patience with kids.' }, o: ['explains first visits on its website.', 'offers appointments after work.'] },
  { q: 'Which law firm handles business disputes?', i: 'For a business dispute, these firms describe this kind of work:', d: { services: 'handles contract disputes,', hours: 'takes calls until 6 pm,', reviews: 'and recent reviews mention clear answers.' }, o: ['has a page on business litigation.', 'lists its lawyers and their fields.'] }
];
const WHY = { services: 'Your services read differently from place to place, so it cannot be sure what you do.', page: 'There is no page on your site it could quote or link.', hours: 'Your hours disagree, so it leaves them out.', reviews: 'Nothing recent says how the work went.' };
const ALL = 'Everything about you agrees, so you can be the answer.', ONE = 'It knows what you do, but nothing else backs it up yet.';
const box = $('[data-an]');
if (box) {
  const sw = $$('.an__k', box), list = $('.an__l', box), me = $('[data-me]', box), others = $$('[data-o]', box), v = $('[data-v]', box), w = $('.an__w', box); let k = 0, timer = 0, touched = false;
  const on = (x) => sw.find((s) => s.dataset.k === x).getAttribute('aria-checked') === 'true', blur = (e, out) => { e.classList.toggle('out', out); out ? e.setAttribute('aria-hidden', 'true') : e.removeAttribute('aria-hidden'); };
  // your line takes its place in the answer: first with everything, last without. The lines never travel across each other: the list fades out, changes its order unseen, and fades in
  let want = -1, t3 = 0; const order = () => { t3 = 0; if ([...list.children].indexOf(me) !== want) list.insertBefore(me, others[want] || null); list.classList.remove('turn'); };
  const place = (n) => { const first = want < 0; want = n; if (first || !FX) return order(); if (t3) return; if ([...list.children].indexOf(me) !== n) { list.classList.add('turn'); t3 = setTimeout(order, 260); } };
  // every line keeps the room of its longest wording, so nothing below it moves when a word changes
  const settle = () => { const g = $('.an__a', box), c = g.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.inert = true; c.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:${g.offsetWidth}px;height:auto`; const sel = ['.an__s', '[data-i]', '[data-me]', '[data-o]', '[data-v]'], E = (r) => sel.flatMap((q) => $$(q, r)), els = E(c), mx = els.map(() => 0); els.forEach((e) => { e.style.minHeight = 0; e.classList.remove('off'); }); g.after(c);
    const take = () => els.forEach((e, i) => { mx[i] = Math.max(mx[i], e.offsetHeight); }), cO = $$('[data-o]', c); for (const d of Q) { $('[data-q]', c).textContent = d.q; $('[data-i]', c).textContent = d.i; for (const s of $$('[data-d]', c)) s.textContent = d.d[s.dataset.d]; cO.forEach((o, i) => ($('span', o).textContent = d.o[i])); take(); }
    const vb = $('[data-v] b', c), vs = $('[data-v] span', c); for (const [x, y] of [['Named first, and linked.', ALL], ['Named and linked.', WHY.reviews], ['Named and linked.', WHY.hours], ['Named, but not linked.', WHY.page], ['You are left out.', WHY.services], ['You are left out.', ONE]]) { vb.textContent = x; vs.textContent = y; take(); }
    c.remove(); [$('.an__s', box), $('[data-i]', box), me, ...others, v].forEach((e, i) => (e.style.minHeight = mx[i] + 'px')); };
  const state = () => {
    const n = sw.filter((s) => s.getAttribute('aria-checked') === 'true').length, named = on('services') && n >= 2, linked = named && on('page');
    for (const s of $$('[data-d]', me)) blur(s, named && !on(s.dataset.d)); me.classList.toggle('off', !named); me.classList.toggle('lk', linked); named ? me.removeAttribute('aria-hidden') : me.setAttribute('aria-hidden', 'true');
    for (const s of $$('[data-s]', box)) blur(s, !named || !on(s.dataset.s)); place(!named ? 2 : n === 4 ? 0 : n === 3 ? 1 : 2);
    const miss = ['services', 'page', 'reviews', 'hours'].find((x) => !on(x)); v.dataset.on = linked ? 2 : named ? 1 : 0;
    $('b', v).textContent = !named ? 'You are left out.' : linked ? (n === 4 ? 'Named first, and linked.' : 'Named and linked.') : 'Named, but not linked.';
    $('span', v).textContent = n === 4 ? ALL : !named && on('services') ? ONE : WHY[miss];
  };
  const fill = () => { const d = Q[k]; $('[data-q]', box).textContent = d.q; $('[data-i]', box).textContent = d.i; for (const s of $$('[data-d]', me)) s.textContent = d.d[s.dataset.d]; others.forEach((o, i) => ($('span', o).textContent = d.o[i])); };
  let wd = 0; new ResizeObserver(() => { const x = $('.an__a', box).offsetWidth; if (x !== wd) { wd = x; settle(); } }).observe($('.an__a', box)); document.fonts?.ready.then(settle);
  const stop = () => { touched = true; clearTimeout(timer); v.setAttribute('aria-live', 'polite'); };
  sw.forEach((s) => s.addEventListener('click', () => { stop(); s.setAttribute('aria-checked', s.getAttribute('aria-checked') !== 'true'); state(); }));
  const tb = $('[data-tabs]', box); let t2 = 0; tb.addEventListener('tab', (e) => { stop(); k = e.detail; clearTimeout(t2); if (!FX) return fill(); w.classList.add('swap'); t2 = setTimeout(() => { fill(); w.classList.remove('swap'); }, 420); }); tabs(tb);
  // on arrival the facts come true one after another, once, until you touch something
  if (FX) { v.setAttribute('aria-live', 'off'); sw.forEach((s, i) => s.setAttribute('aria-checked', i === 0)); state(); once($('.an__g', box), () => { const run = (i) => { if (touched) return; if (i > 3) return stop(); sw[i].setAttribute('aria-checked', 'true'); state(); timer = setTimeout(run, 1050, i + 1); }; timer = setTimeout(run, 700, 1); }, '-32% 0px'); } else state();
}
for (const [s, m] of [['.bm__s', '-24% 0px'], ['.gb__s', '-26% 0px']]) { const e = $(s); if (e) once(e, () => e.closest('section').classList.add('in'), m); }
// ---- the line through the five jobs lights up as far as you have come
const jb = $('[data-jobs]'); if (jb) { const set = (p) => jb.style.setProperty('--p', p.toFixed(4)); walk(jb, (p) => { if (jb.classList.contains('on')) set(.3 + p * .7); }); const l = $('.walk__t', jb); if (FX) progress(l, () => { if (jb.classList.contains('on')) return; const r = l.getBoundingClientRect(); set(Math.min(1, Math.max(0, (innerHeight * .62 - r.top) / r.height))); }); else set(1); }
