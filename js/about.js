// /about: choose one of the three places and it comes into focus; the line rises with the scroll and lights the three words
import { $, $$, FX, HOVER, progress } from './site.js?v=f568fe79';
const box = $('[data-places]'), cs = $$('.ab-p__c', box), bs = $$('h3 button', box);
const go = (i) => { box.dataset.k = i; cs.forEach((c, j) => c.classList.toggle('on', j === i)); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); };
bs.forEach((b, i) => { b.addEventListener('click', () => go(i)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + 3) % 3; go(n); bs[n].focus(); } }); });
// on wide screens all three stand side by side: pointing at a drawing is enough
if (HOVER) cs.forEach((c, i) => $('.ab-p__d', c).addEventListener('pointerenter', () => go(i)));
if (FX) for (const s of $$('.ab-r')) progress(s, (p) => s.style.setProperty('--p', p.toFixed(3)), s.matches('.u-w') ? { from: .86, to: .2 } : { from: .86, to: .5 });
