// The Full Suite: six glasses come into line with your scroll, the drawing lights once, six voices fall into one line, three websites pass, a room behind every field.
import { FX, PHONE, HOVER, $, $$, clamp, near, once, loop } from './site.js?v=f568fe79';
import { film, steps } from './seq.js?v=f568fe79';

// ---- 1 the film rests three times: at the first pair, at the second, and when light passes through all six
{ const s = $('.su-h'), a = $('.su-h__a', s), st = $('.su-h__s', s), ls = $$('.su-h__l>span', s), n = $('.su-h__n', s); let k = -1, off = null;
  const lit = (p) => { const i = p < .1 ? 0 : p < .42 ? 1 : p < .7 ? 2 : p < .86 ? 3 : 4; if (i === k) return; k = i; ls.forEach((l, j) => l.classList.toggle('on', j < i)); n.classList.toggle('on', i > 3); };
  const run = steps([[0, .06, 0, 0], [.06, .3, 0, .27], [.3, .4, .27, .32], [.4, .6, .32, .56], [.6, .68, .56, .6], [.68, .9, .6, .92], [.9, 1, .92, 1]]);
  const tall = () => { const r = s.getBoundingClientRect(), y = r.top + a.offsetHeight, room = r.height - a.offsetHeight - st.offsetHeight, H = innerHeight, T = parseFloat(getComputedStyle(st).top) || 0; return clamp((H * .4 - y) / (H * .4 - T + room * .94)); };
  // when the page stands still the film stands on a whole picture, never between two
  let q = 0, q0 = -1, g = 0; const rest = (x) => { const f = run(x), n = PHONE.matches ? 47 : 59; g = Math.abs(x - q0) < 2e-4 ? g + (Math.round(f * n) / n - g) * .22 : f; q0 = x; return g; };
  film(s, { name: 'suite', l: 60, p: 48, map: (x) => rest(q = PHONE.matches ? tall() : x), on: (x) => { lit(PHONE.matches ? q : clamp((x - .1) / .86)); if (PHONE.matches) { if (off !== false) { off = false; a.classList.remove('off'); } return; }
    a.style.setProperty('--a', (1 - clamp((x - .03) / .1)).toFixed(3)); $('.su-h__b', s).style.setProperty('--b', clamp((x - .12) / .09).toFixed(3)); const o = x > .14; if (o !== off) { off = o; a.classList.toggle('off', o); $('.su-h__b', s).inert = !o; } } });
  // without the film (data saver) everything simply stands there
  if (FX && navigator.connection?.saveData) { ls.forEach((l) => l.classList.add('on')); n.hidden = true; }
}

// ---- 2 the drawing lights once, from the glasses to the last date
if (FX) { const g = $('.su-d__g'); g.classList.add('dark'); near(g, (v) => v && g.classList.remove('dark'), '0px 0px -46% 0px'); }

// ---- 3 the six voices stand anywhere; as they pass the middle of the screen they fall into one line
if (FX) { const v = $('.su-t__v'); let x = -1; loop(v, () => { const r = v.getBoundingClientRect(), g = clamp((innerHeight * .52 - r.top) / (innerHeight * .42)); x = x < 0 ? g : x + (g - x) * .14; v.style.setProperty('--p', (x * x * (3 - 2 * x)).toFixed(4)); }); }

// ---- 4 the three websites move with your scroll, each at its own pace
if (FX) { const w = $('.su-c__w'), ps = $$('li', w).map((l) => $$('.pane', l)); let x = -1; loop(w, () => { const r = w.getBoundingClientRect(), g = clamp((innerHeight * .3 - r.top) / (innerHeight * .3 + r.height * .8)); x = x < 0 ? g : x + (g - x) * .12; ps.forEach((l, i) => l.forEach((p) => p.style.setProperty('--y', (x * [.4, .55, .34][i]).toFixed(4)))); }); }

// ---- 5 the room behind the field you point at
{ const s = $('[data-ind]'), ls = $$('.su-i__l li', s), vs = $$('.su-i__v>*', s), on = (i) => { ls.forEach((l, j) => l.classList.toggle('on', j === i)); vs.forEach((v, j) => v.classList.toggle('on', j === i)); }; ls.forEach((l, i) => { l.addEventListener('pointerenter', () => HOVER && on(i)); l.addEventListener('focusin', () => on(i)); });
  // on touch screens the scroll points: under the room the names pass one by one, beside it the name in the middle of the screen counts
  if (FX) { const v = $('.su-i__v', s), ul = $('.su-i__l', s); let at = 0, H0 = 0; loop(s, () => { const under = getComputedStyle(s).display === 'flex', side = getComputedStyle(s).display === 'grid' && getComputedStyle(v).position === 'sticky'; if (!under && !side) return;
    if (under) { const h = ls[ls.length - 1].offsetHeight; if (h !== H0) { H0 = h; s.style.setProperty('--last', h + 'px'); } }
    const e = v.getBoundingClientRect().bottom, R = ls.map((l) => l.getBoundingClientRect().top), m = innerHeight * .46; let i = under ? R.findIndex((t) => t > e - 30) : R.filter((t) => t < m).length - 1; if (i < 0) i = under ? ls.length - 1 : 0;
    ls.forEach((l, k) => { l.style.opacity = under && k < ls.length - 1 ? clamp((R[k] - e + 44) / 34).toFixed(2) : ''; }); if (i !== at) { at = i; on(i); } }); } }
