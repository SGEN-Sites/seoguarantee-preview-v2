// /services/local-seo: a street with three businesses and one customer, seven parts that fold on a phone, the client's own ranking grid, one line that goes on.
import { FX, $, $$, clamp, near, once, progress } from './site.js?v=f568fe79';

// ---- things that light up once when you reach them
$$('[data-near]').forEach((e) => { const o = near(e, (v) => { if (v) { e.classList.add('in'); o.disconnect(); } }, '0px 0px -18% 0px'); });

// ---- 3 search from anywhere on the street. Invented weights, said so on the page: distance counts most, then the match, then how well known a business is
{ const s = $('[data-map]'), B = [[346, .8, .5, 'Competitor A'], [696, .62, .86, 'Competitor B'], [460, .18, .16, 'Your business']], me = [.92, .9], on = [0, 0], rg = $('input[type=range]', s), dot = $('.lo3__d', s), rows = $$('.lo3__o p', s), gold = $('[data-gold]', s), num = $('[data-n]', s), why = $('[data-live]', s), mine = $('.lo3__b.me', s), v = $('.lo3__v', s); let t = 0;
  const val = (i, k) => (i === 2 && on[k] ? me[k] : B[i][1 + k]), far = (i, x) => Math.abs(B[i][0] - x), score = (i, x) => 1.5 * Math.exp(-far(i, x) / 230) + .5 * val(i, 0) + .5 * val(i, 1), order = (x) => [0, 1, 2].sort((a, b) => score(b, x) - score(a, x));
  const say = (o, x) => { const w = o[0], c = [0, 1, 2].sort((a, b) => far(a, x) - far(b, x))[0], n = B[w][3], y = w === 2 ? 'You come' : n + ' comes';
    return (w === c ? `${y} first here: ${w === 2 ? 'you are' : 'it is'} the closest${val(w, 0) > .7 ? ' and a good match' : ''}.` : `${y} first here, although ${c === 2 ? 'you are' : B[c][3] + ' is'} closer: ${val(w, 1) > .8 && val(w, 0) > .8 ? 'a better match and better known' : val(w, 1) > .8 ? 'better known' : 'a better match for the search'}.`) + (w !== 2 && (on[0] || on[1]) ? ' Your ring has grown, but it does not reach this far yet.' : ''); };
  const put = () => { const x = +rg.value, o = order(x); dot.style.left = x / 10 + '%'; o.forEach((i, r) => { rows[i].style.setProperty('--y', r); $('b', rows[i]).textContent = r + 1; }); rows.forEach((r, i) => ($('em', r).textContent = (far(i, x) / 210).toFixed(1) + ' mi')); rg.setAttribute('aria-valuetext', `${B[o[0]][3]} comes first`); clearTimeout(t); t = setTimeout(() => { const y = say(o, x); if (why.textContent !== y) why.textContent = y; }, 90); };
  const street = () => { const w = []; for (let i = 0; i < 99; i++) { const x = ((i + .5) / 99) * 100; if (order(x * 10)[0] === 2) w.push(x); } gold.style.left = w[0] - .5 + '%'; gold.style.width = w[w.length - 1] - w[0] + 1 + '%'; num.textContent = `${w.length} of 99 blocks.`; mine.style.setProperty('--r', (.05 + .2 * (val(2, 0) + val(2, 1)) / 2).toFixed(3)); };
  rg.addEventListener('input', () => { v.classList.add('moved'); put(); }); $$('[data-sw]', s).forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.sw; on[k] = on[k] ? 0 : 1; b.setAttribute('aria-checked', !!on[k]); street(); put(); })); put(); street(); }

// ---- 5 seven parts: all open on wide screens, one at a time where the screen is upright
{ const ls = $$('.lo5__l li'), up = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)'), T = ls.map((l) => $('h3', l).textContent);
  const set = () => ls.forEach((l, i) => { const h = $('h3', l), x = $('.lo5__x', l); if (!up.matches) { h.textContent = T[i]; x.hidden = false; return; } const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-controls', x.id); b.innerHTML = `<span>${T[i]}</span>` + "<svg class=\"ic\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M16 6v20M6 16h20\"/></svg>"; h.replaceChildren(b); const open = (v) => { b.setAttribute('aria-expanded', v); x.hidden = !v; }; open(i === 0); b.addEventListener('click', () => open(x.hidden)); }); set(); up.addEventListener('change', set); }

// ---- 6 the ranking grid. The customer stands on one of 25 measured points; the two large numbers say what a search from there finds
{ const s = $('.lo6'), px = $('[data-px]', s), pl = $('.px__3', px), P = $$('.pt', px), c = $('.px__c', px), bs = $$('.lo6__b button', s), va = $('[data-va]', s), vb = $('[data-vb]', s), cap = $('[data-cap]', s), W = ['Most of the grid outside the top 3. Nine spots were measured.', 'Top 3 across the whole grid, measured at 25 spots.']; let k = 0, after = true, hand = false, tm = 0;
  P.forEach((p, i) => p.style.setProperty('--dl', ((i % 5) + (i / 5 | 0)) * 45));
  const say = () => c.setAttribute('aria-label', `Drag the customer, or use the arrow keys, to search from another spot. Row ${(k / 5 | 0) + 1}, column ${(k % 5) + 1}: ${P[k].dataset.a ? P[k].dataset.a + ' before' : 'not measured before'}, ${P[k].dataset.b} after 60 days`);
  const go = (i) => { P[k].classList.remove('at'); k = i; const p = P[i]; p.classList.add('at'); c.style.left = p.style.left; c.style.top = p.style.top; pl.style.setProperty('--lx', p.style.left); pl.style.setProperty('--ly', p.style.top); va.textContent = p.dataset.a || 'Not measured'; va.classList.toggle('t', !p.dataset.a); vb.textContent = p.dataset.b; say(); };
  const show = (a) => { after = a; px.classList.toggle('after', a); bs.forEach((b, i) => b.setAttribute('aria-pressed', !!i === a)); cap.textContent = W[+a]; };
  bs.forEach((b, i) => b.addEventListener('click', () => { hand = true; clearTimeout(tm); show(!!i); }));
  const at = (e) => { let m = 0, d = 1e9; P.forEach((p, i) => { const r = p.getBoundingClientRect(), q = Math.hypot(r.left - e.clientX, (r.top - e.clientY) * 1.2); if (q < d) { d = q; m = i; } }); if (m !== k && d < innerWidth * .2) go(m); };
  let id = null, x0 = 0, y0 = 0; px.addEventListener('pointerdown', (e) => { if (e.button) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; if (e.pointerType === 'mouse') { px.setPointerCapture(id); px.classList.add('drag'); at(e); } });
  px.addEventListener('pointermove', (e) => { if (e.pointerId === id && (e.pointerType === 'mouse' || Math.abs(e.clientX - x0) > 8)) at(e); }); const end = (e) => { if (e.pointerId !== id) return; if (e.type === 'pointerup' && Math.hypot(e.clientX - x0, e.clientY - y0) < 12) at(e); id = null; px.classList.remove('drag'); }; px.addEventListener('pointerup', end); px.addEventListener('pointercancel', end);
  c.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); go(clamp((k / 5 | 0) + d[1], 0, 4) * 5 + clamp((k % 5) + d[0], 0, 4)); });
  go(0); // with motion the plate starts on "Before" and turns over once by itself, unless you were quicker
  if (FX) { show(false); const o = near(px, (v) => { if (v) { o.disconnect(); tm = setTimeout(() => { if (!hand) show(true); }, 1700); } }, '0px 0px -42% 0px'); } }

// ---- 7 the line runs on with your scroll
if (FX) $$('[data-line]').forEach((e) => { let m = 0; progress(e, (p) => { if (p > m) { m = p; e.style.setProperty('--p', p.toFixed(3)); } }, { from: .8, to: .2 }); });
