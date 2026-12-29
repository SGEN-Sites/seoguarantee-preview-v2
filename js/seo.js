// /services/seo: the beam that loses its strength, six parts on one rail, the visitor's own phrases, five lines that light up. The ad budget is a plain switch (site.js) and CSS.
import { FX, $, $$, clamp, near, loop, progress, auto } from './site.js?v=f568fe79';

// ---- 2 the beam runs through the three panes with your scroll
{ const b = $('[data-beam]'); if (b && FX) { let best = 0; progress(b, (p) => { if (p > best) { best = p; b.style.setProperty('--p', p.toFixed(3)); } }, { from: .9, to: .5 }); } }

// ---- 4 the ring moves from part to part. Wide screens: it goes along the rail once by itself, or where you send it. Upright ones: it travels down with you
{ const s = $('[data-rail]'), st = $('.so4__s', s), ls = $$('.so4__s li', s), bs = $$('h3 button', s), wide = matchMedia('(min-width:1180px) and (min-aspect-ratio:1/1)'); let k = 0;
  const go = (i) => { k = i; st.style.setProperty('--k', i); ls.forEach((l, j) => { l.classList.toggle('on', j === i); bs[j].setAttribute('aria-pressed', j === i); }); };
  go(0); const a = auto(st, () => { if (!wide.matches) return; if (k >= 5) a.stop(); else go(k + 1); }, 3000);
  bs.forEach((b, i) => { b.addEventListener('click', () => { a.stop?.(); go(i); if (!wide.matches) scrollTo({ top: scrollY + ls[i].getBoundingClientRect().top - innerHeight * .3, behavior: FX ? 'smooth' : 'auto' }); }); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); a.stop?.(); const n = (i + d + 6) % 6; go(n); bs[n].focus(); }); });
  if (FX) { const rl = $('.so4__r', s); let q = -1; loop(st, () => { if (wide.matches) return; const r = rl.getBoundingClientRect(), y = innerHeight * .4, v = clamp((y - r.top) / r.height); if (Math.abs(v - q) > .0008) { q = q < 0 ? v : q + (v - q) * .25; rl.style.setProperty('--q', q.toFixed(4)); } let i = 0; ls.forEach((l, j) => { if (l.getBoundingClientRect().top < y + 30) i = j; }); if (i !== k) go(i); }); } }

// ---- 5 the visitor's own phrases
{ const s = $('#so-s'), c = $('#so-c'), ul = $('.so5__l'); let t = 0; const run = () => { const a = s.value.trim().toLowerCase() || 'ac repair', b = c.value.trim().toLowerCase(); $$('li', ul).forEach((l) => (l.textContent = l.dataset.t.replace('{s}', a).replace('{c}', b).trim())); ul.classList.remove('new'); void ul.offsetWidth; ul.classList.add('new'); }; [s, c].forEach((i) => i.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 180); })); }

// ---- 7 each line lights up as you reach it
if (FX) $$('[data-near]').forEach((r) => { const o = near(r, (v) => { if (v) { r.classList.add('lit'); o.disconnect(); } }, '0px 0px -30% 0px'); });

// ---- 9 one screen for nine films: the title you point at or reach with the keyboard puts its picture on the screen, and it stays there
{ const r = $('.so9__r'), ls = $$('li', r), go = (l) => ls.forEach((x) => x.classList.toggle('on', x === l)); r.classList.add('js9'); go(ls[0]); ls.forEach((l) => { l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') go(l); }); l.addEventListener('focusin', () => go(l)); }); }
