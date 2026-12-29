// /first-page-seo-guarantee: the sheet, the hundred lights, the two lanes, the page counter
import { FX, $, $$, clamp, near, loop, tabs } from './site.js?v=7040fa34';

// ---- the sheet: three terms light up one after another, and each opens its meaning
const W = $('[data-what]');
if (W) {
  const K = $$('.gw__k', W), M = $$('.gw__m>div', W), wide = matchMedia('(min-width:1000px) and (min-height:560px) and (min-aspect-ratio:1/1)'); let k = -1, hand = false, t = 0;
  const go = (i) => { if (i === k) return; k = i; K.forEach((b, j) => { b.classList.toggle('on', j <= i && !hand || j === i); b.classList.toggle('now', j === i); b.setAttribute('aria-pressed', j === i); }); M.forEach((m, j) => { m.classList.toggle('on', j === i); m.inert = FX && j !== i; }); };
  const pin = () => { W.classList.toggle('pin', FX && wide.matches); }; pin(); wide.addEventListener('change', pin); W.classList.toggle('live', FX); go(0);
  K.forEach((b) => b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }));
  K.forEach((b, i) => b.addEventListener('click', () => { if (W.classList.contains('pin')) { const r = W.getBoundingClientRect(), run = r.height - innerHeight; scrollTo({ top: scrollY + r.top + run * (.12 + i * .36), behavior: 'smooth' }); } else { hand = true; clearTimeout(t); } go(i); }));
  if (FX) {
    loop(W, () => { if (!W.classList.contains('pin')) return; const r = W.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - innerHeight)); go(p < .3 ? 0 : p < .66 ? 1 : 2); });
    const o = near($('.gw__s', W), (on) => { if (!on || W.classList.contains('pin')) return; o.disconnect(); const n = (i) => { if (hand) return; go(i); if (i < 2) t = setTimeout(n, 2600, i + 1); }; n(0); }, '0px 0px -40% 0px');
  }
}

// ---- the three places: the photograph and its live part follow the switch
const P = $('#places');
if (P) { const a = [$$('.gp__p', P), $$('.gp__o', P)]; P.addEventListener('tab', (e) => a.forEach((l) => l.forEach((x, i) => { x.classList.toggle('was', x.classList.contains('on') && i !== e.detail); x.classList.toggle('on', i === e.detail); }))); near($('.gp__u', P), (v) => P.classList.toggle('go', v), '0px 0px -12% 0px'); }

// ---- a hundred lights: gold is promised by that date, violet is being worked on
const F = $('[data-tiles]');
if (F) {
  const I = $$('.gt__f i', F), inp = $('input', F), num = $('[data-num]', F), say = $('[data-say]', F), per = $('[data-per]', F), D = $$('[data-d]', F), S = [[0, 0], [90, 20], [180, 40], [365, 50]]; let day = 365, size = 100, raf = 0, touched = false, was = 50;
  const show = () => {
    const m = S.findLastIndex(([d]) => day >= d), n = S[m][1], next = S[m + 1], w = next ? (day - S[m][0]) / (next[0] - S[m][0]) : 0;
    I.forEach((x, i) => { const on = i < n; x.style.setProperty('--dl', on ? Math.max(0, i - was) * 14 + 'ms' : '0ms'); x.classList.toggle('on', on); const f = !on && next && i < next[1] ? clamp(w * 1.3 - (i - n) / (next[1] - n) * .3) : 0; x.style.setProperty('--w', f.toFixed(2)); }); was = n;
    num.textContent = m ? (n * size / 100) + (m === 3 ? '+' : '') : 'Day ' + day;
    say.textContent = m ? `${m === 3 ? '' : 'or more '}of ${size} on the first page of Google ${['', 'by day 90', 'by day 180', 'by the end of the first year'][m]}, in each of the three places.` : 'The work is under way. The first date is day 90.';
    per.textContent = size === 100 ? 'one phrase' : size / 100 + ' phrases'; inp.value = day; inp.style.setProperty('--k', (day - 1) / 364); inp.setAttribute('aria-valuetext', m ? `Day ${day}: ${m === 3 ? '' : 'at least '}${num.textContent} of ${size}` : `Day ${day}, before the first date`);
    D.forEach((b, i) => b.setAttribute('aria-pressed', i === m - 1));
  };
  const glide = (to, ms, then) => { cancelAnimationFrame(raf); if (!FX) { day = to; show(); return; } const a = day, t0 = performance.now(), f = (t) => { const x = clamp((t - t0) / ms); day = Math.round(a + (to - a) * (1 - (1 - x) ** 2)); show(); if (x < 1) raf = requestAnimationFrame(f); else then?.(); }; raf = requestAnimationFrame(f); }, take = () => { touched = true; cancelAnimationFrame(raf); };
  inp.addEventListener('input', () => { take(); day = +inp.value; show(); }); inp.addEventListener('pointerdown', take); D.forEach((b) => b.addEventListener('click', () => { take(); glide(+b.dataset.d, 800); }));
  $('.gt__z', F).addEventListener('tab', (e) => { size = [100, 200, 500][e.detail]; show(); }); show();
  if (FX) { const o = near($('.gt__f', F), (on) => { if (!on || touched) return; o.disconnect(); day = 90; show(); const go = (d, ms, n) => glide(d, ms, () => setTimeout(() => !touched && n?.(), 900)); setTimeout(() => !touched && go(180, 1100, () => go(365, 1300)), 350); }, '-30% 0px'); }
}

// ---- work and billing: on a miss the bill stops, the work goes on, and the next date moves by the same days
const L = $('[data-lanes]');
if (L) {
  const box = $('.gb__p', L), out = $('[data-out]', L), rng = $('#gb-g', L), nx = $('[data-nx]', L), T = $('.gb__t', L); let miss = true, g = 45;
  const put = () => { L.style.setProperty('--g', miss ? g : 0); rng.style.setProperty('--k', (g - 15) / 60); $('[data-g]', L).textContent = g; nx.textContent = 180 + (miss ? g : 0); box.classList.toggle('miss', miss); L.classList.toggle('hit', !miss); out.innerHTML = miss ? `You are not billed for those <b>${g} days</b> of work. The next date moves from day 180 to <b>day ${180 + g}</b>.` : 'Your share is at the milestone in each of the three places. The work goes on, and billing runs as set out in your agreement.'; };
  const play = () => { if (!FX) return; box.classList.remove('run'); void box.offsetWidth; box.classList.add('run'); };
  const s = tabs(T); T.addEventListener('tab', (e) => { miss = e.detail === 1; rng.disabled = !miss; put(); play(); }); rng.addEventListener('input', () => { g = +rng.value; box.classList.remove('run'); put(); }); put();
  if (FX) { const o = near(box, (on) => { if (on) { o.disconnect(); play(); } }, '0px 0px -30% 0px'); near(box, (on) => box.classList.toggle('mv', on), '0px'); }
}

// ---- would you qualify: four conditions, one answer
const A = $('[data-ask]');
if (A) { const c = $$('input', A), r = $('[data-res]', A); A.addEventListener('change', () => { const n = c.filter((x) => x.checked).length; r.textContent = n === 4 ? 'You meet the four conditions. Next comes the assessment, then our answer in writing.' : n ? `${n} of 4. Not sure about the rest? Ask us, and we tell you what would have to change first.` : 'These are the four conditions. The assessment comes before any promise.'; A.classList.toggle('all', n === 4); }); }

// ---- services times towns: every tile is a page of its own
const C = $('[data-calc]');
if (C) { const v = { a: 3, b: 4 }, top = { a: 6, b: 8 }, I = $$('.gc__f i', C), put = () => { I.forEach((x, i) => x.classList.toggle('on', i % 8 < v.b && Math.floor(i / 8) < v.a)); const n = v.a * v.b; $('[data-tot]', C).textContent = n; $('.gc__o span', C).textContent = n === 1 ? 'page of its own' : 'pages of their own'; for (const k of ['a', 'b']) { $(`[data-o=${k}]`, C).textContent = v[k]; $$(`[data-s=${k}]`, C).forEach((b) => b.setAttribute('aria-disabled', +b.dataset.by < 0 ? v[k] === 1 : v[k] === top[k])); } }; $$('[data-s]', C).forEach((b) => b.addEventListener('click', () => { const k = b.dataset.s; v[k] = clamp(v[k] + +b.dataset.by, 1, top[k]); put(); })); put(); if (FX) { C.classList.add('off'); near($('.gc__f', C), (on) => on && C.classList.remove('off'), '0px 0px -20% 0px'); } }

// ---- where to read on: the picture follows the line you reach for
const N = $('[data-next]');
if (N) { const a = $$('nav a', N), im = $$('.gn__v img', N), go = (i) => [a, im].forEach((l) => l.forEach((x, j) => x.classList.toggle('on', j === i))); a.forEach((x, i) => { x.addEventListener('pointerenter', () => go(i)); x.addEventListener('focus', () => go(i)); }); }
