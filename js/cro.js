// /services/conversion-rate-optimization
import { FX, $, $$, clamp, loop, once } from './site.js?v=7040fa34';

// ---- a thousand searches shrink to 360 clicks while you scroll
const sc = $('[data-scarce]');
if (sc && FX) { const band = $('.cr-band', sc), n = $('[data-n]', sc), u = $('[data-u]', sc); let l = -1; loop(band, () => { const r = band.getBoundingClientRect(), h = innerHeight, k = clamp((h * .88 - r.top) / (h * .32)), v = Math.round((1000 - 640 * k) / 10) * 10; if (k === l) return; l = k; band.style.setProperty('--k', k); n.textContent = v > 999 ? '1,000' : v; u.textContent = k > .98 ? 'clicks' : k < .02 ? 'searches' : ''; }); }

// ---- same visitors, better page
const fx = $('[data-fix]');
if (fx) {
  const sw = $$('[role=switch]', fx), mk = $('.mk', fx), say = $('[data-say]', fx), all = $('[data-all]', fx), W = ['Nobody is served yet.', 'One visitor stays.', 'Two visitors stay.', 'Three visitors stay.', 'Four visitors stay.', 'All five stay. Nothing changed but the page.'];
  const set = (b, on) => { b.setAttribute('aria-checked', on); mk.classList.toggle('f-' + b.dataset.k, on); $(`[data-w=${b.dataset.k}]`, fx).classList.toggle('on', on); };
  const sum = () => { const n = sw.filter((b) => b.getAttribute('aria-checked') === 'true').length; say.textContent = `${n} of 5 fixed. ${W[n]}`; $('span', all).textContent = n === 5 ? 'Start over' : 'Fix all five'; return n; };
  sw.forEach((b) => b.addEventListener('click', () => { set(b, b.getAttribute('aria-checked') !== 'true'); sum(); }));
  all.addEventListener('click', () => { const on = sum() < 5; sw.forEach((b, i) => setTimeout(() => { set(b, on); sum(); }, FX ? i * 170 : 0)); }); sum();
  // the page repairs its first two problems by itself, the other three are yours
  let hand = false; fx.addEventListener('click', () => { hand = true; }); if (FX) once($('.cr-win', fx), () => ['pic', 'head'].forEach((k, i) => setTimeout(() => { if (!hand) { set(sw.find((b) => b.dataset.k === k), true); sum(); } }, 900 + i * 900)), '0px 0px -34% 0px');
}

// ---- the heat map: your pointer leaves warmth. Kept in this tab only
const ht = $('[data-heat]');
if (ht) once(ht, () => {
  const pg = $('[data-page]', ht), cv = $('canvas', pg), g = cv.getContext('2d'), dot = $('.cr-dot', pg), msg = $('[data-msg]', ht), A = document.createElement('canvas'), a = A.getContext('2d', { willReadFrequently: true }); let W = 180, Hh = 144, mine = false, dirty = true;
  const pal = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 1; const x = c.getContext('2d'), q = x.createLinearGradient(0, 0, 256, 0); [[0, 'rgba(48,11,86,0)'], [.12, 'rgba(66,33,108,.75)'], [.34, 'rgba(142,70,196,.95)'], [.56, 'rgb(222,92,126)'], [.8, 'rgb(240,184,96)'], [1, 'rgb(255,246,220)']].forEach(([p, k]) => q.addColorStop(p, k)); x.fillStyle = q; x.fillRect(0, 0, 256, 1); return x.getImageData(0, 0, 256, 1).data; })();
  const size = () => { const r = pg.getBoundingClientRect(); if (!r.width) return; W = 180; Hh = Math.round(180 * r.height / r.width); A.width = cv.width = W; A.height = cv.height = Hh; dirty = true; }; size(); addEventListener('resize', () => { if (Math.abs(Hh - 180 * pg.clientHeight / pg.clientWidth) > 2) size(); });
  const warm = (x, y, s = .1, r = 17) => { x *= W; y *= Hh; const q = a.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${s})`); q.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = q; a.fillRect(x - r, y - r, r * 2, r * 2); dirty = true; };
  const paint = () => { if (!dirty) return; dirty = false; const d = a.getImageData(0, 0, W, Hh), p = d.data; for (let i = 0; i < p.length; i += 4) { const k = p[i + 3] * 4; p[i] = pal[k]; p[i + 1] = pal[k + 1]; p[i + 2] = pal[k + 2]; p[i + 3] = pal[k + 3]; } g.putImageData(d, 0, 0); };
  const wipe = () => { a.clearRect(0, 0, W, Hh); dirty = true; paint(); };
  // a simulated visitor: logo, menu, headline, small print, and then the gold button again and again. Both numbers are parts of the picture's width
  const P = [[.08, .05], [.42, .05], [.6, .05], [.88, .05], [.5, .2], [.13, .26], [.42, .27], [.16, .35], [.42, .42], [.18, .48], [.36, .48], [.24, .56], [.19, .475], [.17, .48]];
  const at = (t) => { const k = Math.min(P.length - 1.001, t), i = Math.floor(k), f = k - i, e = f * f * (3 - 2 * f); return [P[i][0] + (P[i + 1][0] - P[i][0]) * e, (P[i][1] + (P[i + 1][1] - P[i][1]) * e) * W / Hh]; };
  let t0 = 0, last = 0;
  if (FX) loop(pg, (t) => { if (!mine) { if (!t0) { t0 = t - 5 * 430; for (let k = 0; k < 5; k += .06) warm(...at(k), .085); } else if (t - last > 600) t0 = t - (last - t0); last = t; const k = (t - t0) / 430; if (k < P.length + 2) { const [x, y] = at(k); warm(x, y, k > P.length - 3 ? .11 : .085); dot.classList.add('on'); dot.style.transform = `translate(${x * pg.clientWidth}px,${y * pg.clientHeight}px)`; } else dot.classList.remove('on'); } paint(); });
  else { for (let k = 0; k < P.length; k += .05) warm(...at(k), .045); paint(); }
  const own = () => { if (mine) return; mine = true; wipe(); dot.classList.remove('on'); msg.textContent = 'This is your own heat map. Where did you look first?'; };
  const xy = (e) => { const r = pg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  pg.addEventListener('pointermove', (e) => { own(); warm(...xy(e), .1); if (!FX) paint(); }); pg.addEventListener('pointerdown', (e) => { own(); warm(...xy(e), .5, 20); if (!FX) paint(); });
  $('[data-clear]', ht).addEventListener('click', () => { mine = true; dot.classList.remove('on'); wipe(); msg.textContent = 'Clean page. Move or tap to draw your own.'; });
});

// ---- six parts: the one in the middle of the screen is lit
const rd = $('[data-read]');
if (rd) { const li = $$('li', rd); if (FX) loop(rd, () => { const m = innerHeight * .52; let b = 0, d = 1e9; li.forEach((x, i) => { const r = x.getBoundingClientRect(), q = Math.abs(r.top + r.height / 2 - m); if (q < d) { d = q; b = i; } }); li.forEach((x, i) => x.classList.toggle('on', i === b)); }); else li[0].classList.add('on'); }

// ---- A and B: traffic splits evenly, the visitor's own choice is one opinion
const ab = $('[data-ab]');
if (ab) {
  const bs = $$('[data-v]', ab), say = $('[data-say]', ab);
  bs.forEach((b) => b.addEventListener('click', () => { bs.forEach((x) => x.setAttribute('aria-pressed', x === b)); say.textContent = `You chose ${b.dataset.v}. That is one opinion. A test shows both to your real visitors, side by side, and lets them decide.`; }));
  if (FX) for (const s of $$('.cr-road', ab)) { const P = $$('path', s), L = P.map((p) => p.getTotalLength()), G = $('g', s), k = s.classList.contains('rp') ? .8 : 1, N = 14, c = Array.from({ length: N }, () => ['h', ''].map((q) => { const o = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); o.setAttribute('class', q); G.append(o); return o; })), J = P.map((p, i) => Array.from({ length: 121 }, (_, j) => { const z = p.getPointAtLength(L[i] * j / 120); return [z.x, z.y]; }));
    const put = (t) => c.forEach(([h, o], i) => { const j = J[i % 2], v = (t / 11000 + i / N) % 1, z = v * 120, f = Math.floor(z), A = j[f], B = j[Math.min(120, f + 1)], x = A[0] + (B[0] - A[0]) * (z - f), y = A[1] + (B[1] - A[1]) * (z - f), r = (6.2 - 4.4 * v) * k, al = Math.min(1, v * 9, (1 - v) * 7); for (const [q, m] of [[h, 2.6], [o, 1]]) { q.setAttribute('cx', x); q.setAttribute('cy', y); q.setAttribute('r', r * m); q.setAttribute('opacity', al); } }); loop(s, put); }
}

// the flip board: it arrives with the old promises and turns itself over once
const board = $('.cr-swap [data-tabs]');
if (board && FX) { const bs = $$('.seg button', board); let own = false; ['pointerdown', 'keydown'].forEach((e) => board.addEventListener(e, () => { own = true; })); bs[0].click(); new IntersectionObserver((es, io) => { if (!es[0].isIntersecting) return; io.disconnect(); setTimeout(() => { if (!own) bs[1].click(); }, 650); }, { threshold: .55 }).observe($('.tabs__p', board)); }
