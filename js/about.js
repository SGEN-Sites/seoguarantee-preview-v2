// /about: James and the terrace move in depth, the wall you walk along, the results page that shows one place at a time, the people who stand up
import { FX, $, $$, clamp, near, loop, walk } from './site.js?v=7040fa34';

// hero: two layers, one near and one far. The pointer and the scroll move them against each other
const hero = $('[data-ab-hero]');
if (hero && FX) {
  let tx = 0, ty = 0, x = 0, y = 0;
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  loop(hero, () => { const s = clamp(scrollY / innerHeight); x += (tx - x) * .07; y += (ty - y) * .07; hero.style.setProperty('--x', x.toFixed(3)); hero.style.setProperty('--y', y.toFixed(3)); hero.style.setProperty('--s', s.toFixed(3)); });
}

// story: every photograph looks a little to the side as it passes
const st = $('.ab-s');
if (st) { const it = $$('.ab-s__p', st); walk(st, () => { if (!FX) return; for (const p of it) { const r = p.getBoundingClientRect(); if (r.right < -80 || r.left > innerWidth + 80) continue; p.style.setProperty('--px', clamp((r.left + r.width / 2) / innerWidth * 2 - 1, -1, 1).toFixed(3)); } }); }

// three places: the page scrolls to the chosen place and your line climbs to its top
const box = $('[data-places]');
if (box) {
  const bs = $$('.ab-3__c button', box), hl = $('.ab-3__hl', box), v = $('.rp__v', box), t = $('.rp__t', box), bl = $$('.rp__b', box), ls = $$('[data-l]', box); let k = 0;
  const put = () => { const b = bs[k], y = bl.find((e) => e.dataset.b === b.dataset.k); hl.style.transform = `translateY(${b.offsetTop}px)`; hl.style.height = b.offsetHeight + 'px'; const m = Math.max(0, t.scrollHeight - v.clientHeight); t.style.transform = `translateY(${-clamp(y.offsetTop - (v.clientHeight - y.offsetHeight) / 2, 0, m)}px)`; };
  const go = (i) => { k = i; const id = bs[i].dataset.k; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); ls.forEach((l) => l.classList.toggle('on', l.dataset.l === id)); bl.forEach((b) => b.classList.toggle('on', b.dataset.b === id && seen)); put(); };
  let seen = !FX, hand = false, tm = 0;
  bs.forEach((b, i) => { b.addEventListener('click', () => { hand = seen = true; clearInterval(tm); go(i); }); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); hand = seen = true; clearInterval(tm); const n = (k + d + 3) % 3; go(n); bs[n].focus(); }); });
  go(0); new ResizeObserver(put).observe(box);
  // shows the three places once, then waits for the visitor
  if (FX) near(v, (on) => { clearInterval(tm); if (!on || hand) return; seen = true; go(0); let n = 0; tm = setInterval(() => { if (hand || ++n > 3) return clearInterval(tm); go(n % 3); }, 3400); }, '0px 0px -25% 0px');
}

// the people stand up one after another
const row = $('.ab-t__p'); if (row && FX) { const o = near(row.parentElement, (on) => { if (on) { row.classList.add('in'); o.disconnect(); } }, '0px 0px -30% 0px'); }
