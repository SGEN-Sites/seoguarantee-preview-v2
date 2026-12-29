// The three case studies: ten phrases pass the one (The Blez), three planes that move against each other (Katy Dental Experts).
import { FX, PHONE, HOVER, $, $$, clamp, loop } from './site.js?v=bb869d2e';

// ---- The Blez: the phrase level with the numeral is lit, those that have passed it stay bright
{ const s = $('[data-bz]'); if (s) { const li = $$('.bz__l li', s), one = $('.bz__1', s); let k = -1;
  const set = () => { const r = one.getBoundingClientRect(), y = r.top + r.height / 2; let b = 0, d = 1e9; li.forEach((l, i) => { const q = l.getBoundingClientRect(), e = Math.abs(q.top + q.height / 2 - y); if (e < d) { d = e; b = i; } }); if (b === k) return; k = b; li.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('up', i < k); }); };
  if (FX) loop(s, set); } }

// ---- Katy Dental Experts: far things move little, near things more
{ const s = $('[data-kt]'); if (s && FX) { let tx = 0, x = 0, y = -1; if (HOVER) addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * -2; }, { passive: true });
  loop(s, () => { const r = s.getBoundingClientRect(), g = PHONE.matches ? clamp((innerHeight * .5 - (r.bottom - innerWidth * .6)) / innerHeight, -1, 1) * .5 : clamp(-r.top / r.height); x += (tx - x) * .06; if (Math.abs(tx - x) > .001) s.style.setProperty('--mx', x.toFixed(3)); if (Math.abs(g - y) > .001) { y = g; s.style.setProperty('--sy', y.toFixed(3)); } }); } }
