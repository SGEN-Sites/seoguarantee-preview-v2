// /services/conversion-rate-optimization: light. It runs into the lens, falls like a curtain, leaks from a page until you fix it, and stays where you look.
import { FX, PHONE, $, $$, clamp, near, loop, once, walk } from './site.js?v=bb869d2e';
const ease = (k) => k * k * (3 - 2 * k), DPR = () => Math.min(devicePixelRatio || 1, 2);
/** a canvas as large as its box: fit(canvas, draw) calls draw(ctx, w, h) whenever the size changes */
const fit = (cv, fn) => { const c = cv.getContext('2d'); let w = 0, h = 0; const s = () => { const r = cv.getBoundingClientRect(), q = DPR(); if (!r.width) return; w = r.width; h = r.height; cv.width = Math.round(w * q); cv.height = Math.round(h * q); c.setTransform(q, 0, 0, q, 0, 0); fn(c, w, h); }; new ResizeObserver(s).observe(cv); addEventListener('load', s); return () => w && fn(c, w, h); };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---- 1 the light in the opening picture begins at the left edge of the screen. One pass of brighter light on arrival, and with every bit you scroll
{ const h = $('.cr-h'), cv = $('.cr-h__c', h), sc = $('.scene', h), N = 30, L = Array.from({ length: N }, (_, i) => ({ k: (i + rnd() * .8) / N, a: .3 + rnd() * .7, w: .7 + rnd() * .8, s: rnd(), v: .8 + rnd() * .5 })); let t = 0;
  const draw = (c, w, H) => { c.clearRect(0, 0, w, H); if (PHONE.matches) return; const r = sc.getBoundingClientRect(), b = cv.getBoundingClientRect(), x1 = r.left - b.left + r.width * .555, y0 = r.top - b.top + r.height * .283, y1 = r.top - b.top + r.height * .667; const g = c.createLinearGradient(0, 0, x1, 0); [[0, .1], [.18, .62], [.8, .8], [1, 0]].forEach(([p, a]) => g.addColorStop(p, `rgba(240,212,150,${a})`));
    for (const l of L) { const y = y0 + (y1 - y0) * l.k, m = (y0 + y1) / 2, ya = m + (y - m) * .8; c.globalAlpha = l.a * .62; c.strokeStyle = g; c.lineWidth = l.w; c.beginPath(); c.moveTo(-2, ya); c.lineTo(x1, y); c.stroke();
      const p = (t * l.v + l.s * .9) - .9; if (p > 0 && p < 1.25) { const X = p * x1, W = x1 * .2, gg = c.createLinearGradient(X - W, 0, X, 0); gg.addColorStop(0, 'rgba(255,244,214,0)'); gg.addColorStop(1, 'rgba(255,246,220,1)'); c.globalAlpha = l.a * clamp((1.05 - p) * 6); c.strokeStyle = gg; c.lineWidth = l.w + .9; c.beginPath(); c.moveTo(X - W, ya + (y - ya) * (X - W) / x1); c.lineTo(X, ya + (y - ya) * p); c.stroke(); } }
    c.globalAlpha = 1; };
  const go = fit(cv, draw); if (FX) { let t0 = 0, l = -1; loop(h, (n) => { t0 ||= n; const k = clamp((n - t0) / 5200) * 2.05 + clamp(-h.getBoundingClientRect().top / innerHeight) * 1.6; if (Math.abs(k - l) < .0005) return; l = t = k; go(); }); } }

// ---- 2 the curtain: a thousand lines, to scale. The first 360 reach the floor, the others go out on the way
{ const s = $('.cr-t__s'), cv = $('canvas', s), R = Array.from({ length: 1000 }, () => [rnd(), rnd()]); let k = FX ? 0 : 1;
  const draw = (c, w, h) => { c.clearRect(0, 0, w, h); const p = w / 1000; for (let i = 0; i < 1000; i++) { const [a, b] = R[i], stay = i < 360, x = (i + .5) * p, len = stay ? h * clamp(k * 1.6 - a * .5) : h * (.12 + b * b * .3) * clamp(k * 2.2 - a * .6), g = c.createLinearGradient(0, 0, 0, Math.max(2, len)); if (len < 2) continue;
      if (stay) { g.addColorStop(0, `rgba(228,198,127,${.12 + a * .3})`); g.addColorStop(.7, `rgba(241,221,166,${.35 + a * .6})`); g.addColorStop(1, k < 1 ? 'rgba(255,248,226,1)' : `rgba(241,221,166,${.4 + a * .5})`); } else { g.addColorStop(0, `rgba(228,198,127,${.1 + a * .26})`); g.addColorStop(1, 'rgba(190,150,205,0)'); }
      c.fillStyle = g; c.fillRect(x - p * .32, 0, Math.max(.55, p * .5), len); } };
  const go = fit(cv, draw); if (FX) loop(s, () => { const r = s.getBoundingClientRect(), n = clamp((innerHeight * .92 - r.top) / (innerHeight * .62)); if (n > k + .001) { k = n; go(); } }); }

// ---- 3 five leaks. Each line has a way out (it falls at its fault) and a way through (it ends in the ring); switching carries it from one to the other
{ const f = $('[data-fix]'), st = $('.cr-f__s', f), cv = $('canvas', st), pg = $('.cr-pg', st), bands = $$('.cr-pg__b', pg), ring = $('.cr-f__o', st), sw = $$('[role=switch]', f), num = $('[data-n]', f), say = $('[data-say]', f), all = $('[data-all]', f), N = 90, W = ['Nobody is served yet.', 'One visitor stays.', 'Two visitors stay.', 'Three visitors stay.', 'Four visitors stay.', 'All five stay. Nothing changed but the page.'];
  const L = sw.map(() => ({ on: false, k: 0, p: 9, out: [], thru: [] })); let ctx, cw = 0, ch = 0, dirty = true, fault = [];
  const even = (raw) => { const d = [0]; for (let i = 1; i < raw.length; i++) d.push(d[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1])); const T = d[d.length - 1], o = []; let j = 0; for (let i = 0; i <= N; i++) { const t = T * i / N; while (j < raw.length - 2 && d[j + 1] < t) j++; const q = (t - d[j]) / Math.max(1e-6, d[j + 1] - d[j]); o.push([raw[j][0] + (raw[j + 1][0] - raw[j][0]) * q, raw[j][1] + (raw[j + 1][1] - raw[j][1]) * q]); } return o; };
  const bez = (a, b, c, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]); });
  const plan = () => { const o = cv.getBoundingClientRect(), p = pg.getBoundingClientRect(), r = ring.getBoundingClientRect(), R = [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top], x0 = p.left - o.left, x1 = p.right - o.left, big = innerWidth > 1000, floor = p.bottom - o.top + (big ? 46 : 3);
    bands.forEach((b, i) => { const y = Math.min(b.getBoundingClientRect().bottom - o.top - (i === 4 ? 5 : 0), p.bottom - o.top - 3), fx = x0 + p.width * (big ? .8 - i * .06 : .89 - i * .06), dr = big ? 90 : 34; fault[i] = (fx + 20) / 1;
      L[i].thru = even([[big ? -4 : -4, y], [x1, y], ...bez([x1, y], [x1 + (R[0] - x1) * [.5, .5, .5, .36, .2][i], y], [x1 + (R[0] - x1) * [.55, .55, .55, .42, .28][i], R[1]], R)]); L[i].out = even([[-4, y], [fx, y], ...bez([fx, y], [fx + dr * .5, y], [fx + dr * .72, y + 24], [fx + dr * .8, Math.max(floor, y + (big ? 70 : 9))])]); }); };
  const draw = () => { const c = ctx; if (!c) return; c.clearRect(0, 0, cw, ch); c.lineCap = 'round'; c.globalCompositeOperation = 'lighter';
    L.forEach((l, i) => { const e = ease(l.k), P = l.out.map((a, j) => [a[0] + (l.thru[j][0] - a[0]) * e, a[1] + (l.thru[j][1] - a[1]) * e]); if (!P.length) return; const fx = fault[i];
      const al = (j) => { const x = l.out[j], fall = x[0] > fx - 24 ? clamp(1 - (j - l.fj) / (N - l.fj)) * .8 : 1; return fall + (1 - fall) * e; }; l.fj = l.out.findIndex((q) => q[0] > fx - 24);
      for (const [w, a] of [[5, .1], [1.500, .9]]) { c.lineWidth = w; for (let j = 0; j < N; j++) { const A = al(j) * a * (j < 6 ? (j + 1) / 7 : 1); if (A < .01) continue; c.strokeStyle = `rgba(240,212,150,${A.toFixed(3)})`; c.beginPath(); c.moveTo(...P[j]); c.lineTo(...P[j + 1]); c.stroke(); } }
      if (l.p < 1.1) { const m = l.p * N; for (let j = Math.max(0, Math.floor(m - 12)); j < Math.min(N, m); j++) { const A = (1 - (m - j) / 12) * al(j); c.strokeStyle = `rgba(255,246,222,${Math.max(0, A).toFixed(3)})`; c.lineWidth = 3; c.beginPath(); c.moveTo(...P[j]); c.lineTo(...P[j + 1]); c.stroke(); } const q = P[Math.min(N, Math.floor(m))], A = al(Math.min(N - 1, Math.floor(m))) * clamp((1.1 - l.p) * 8), g = c.createRadialGradient(...q, 0, ...q, 20); g.addColorStop(0, `rgba(255,248,228,${A})`); g.addColorStop(1, 'rgba(240,212,150,0)'); c.fillStyle = g; c.fillRect(q[0] - 20, q[1] - 20, 40, 40); }
    });
    const n = L.reduce((s, l) => s + ease(l.k), 0) / 5; if (n > .01 && L[0].thru.length) { const q = L[0].thru[N], r = ring.getBoundingClientRect().width * .42, g = c.createRadialGradient(...q, 0, ...q, r); g.addColorStop(0, `rgba(255,246,222,${(.25 + .75 * n).toFixed(3)})`); g.addColorStop(.12, `rgba(241,221,166,${(.7 * n).toFixed(3)})`); g.addColorStop(1, 'rgba(228,198,127,0)'); c.fillStyle = g; c.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); }
    c.globalCompositeOperation = 'source-over'; };
  fit(cv, (c, w, h) => { ctx = c; cw = w; ch = h; plan(); draw(); });
  const set = (i, on) => { L[i].on = on; sw[i].setAttribute('aria-checked', on); bands[i].classList.toggle('on', on); if (FX) L[i].p = 0; else L[i].k = on ? 1 : 0; dirty = true; };
  const sum = () => { const n = L.filter((l) => l.on).length; num.textContent = `${n} of 5 fixed.`; say.textContent = W[n]; $('span', all).textContent = n === 5 ? 'Start over' : 'Fix all five'; if (!FX) draw(); return n; };
  sw.forEach((b, i) => { set(i, false); L[i].p = 9; b.addEventListener('click', () => { set(i, !L[i].on); sum(); }); });
  all.addEventListener('click', () => { const on = sum() < 5; L.forEach((l, i) => { if (l.on !== on) setTimeout(() => { set(i, on); sum(); }, FX ? i * 200 : 0); }); }); sum();
  if (FX) { let last = 0; loop(st, (t) => { const d = Math.min(50, t - (last || t)); last = t; let live = dirty; dirty = false; L.forEach((l) => { const g = l.on ? 1 : 0; if (l.k !== g) { l.k = clamp(l.k + Math.sign(g - l.k) * d / 620); live = true; } if (l.p < 1.1) { l.p += d / 1500; live = true; } }); if (live) draw(); }); once(pg, () => L.forEach((l, i) => setTimeout(() => { l.p = 0; }, i * 160)), '-30% 0px'); } }

// ---- 4 the map: your pointer leaves warmth. Kept in this tab only
{ const ht = $('[data-heat]'); once(ht, () => {
  const pg = $('[data-page]', ht), cv = $('canvas', pg), g = cv.getContext('2d'), dot = $('i', pg), msg = $('[data-msg]', ht), A = document.createElement('canvas'), a = A.getContext('2d', { willReadFrequently: true }); let W = 200, Hh = 100, mine = false, dirty = true;
  const pal = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 1; const x = c.getContext('2d'), q = x.createLinearGradient(0, 0, 256, 0); [[0, 'rgba(120,60,170,0)'], [.12, 'rgba(128,66,184,.62)'], [.4, 'rgba(170,96,150,.86)'], [.64, 'rgba(206,150,78,.95)'], [.86, 'rgb(240,212,150)'], [1, 'rgb(255,250,232)']].forEach(([p, k]) => q.addColorStop(p, k)); x.fillStyle = q; x.fillRect(0, 0, 256, 1); return x.getImageData(0, 0, 256, 1).data; })();
  const size = () => { const r = pg.getBoundingClientRect(); if (!r.width) return; W = r.width > 700 ? 220 : 96; Hh = Math.round(W * r.height / r.width); A.width = cv.width = W; A.height = cv.height = Hh; dirty = true; }; size(); let wd = pg.clientWidth; addEventListener('resize', () => { if (pg.clientWidth !== wd) { wd = pg.clientWidth; size(); } });
  const warm = (x, y, s = .1, r = 15) => { x *= W; y *= Hh; const q = a.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${s})`); q.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = q; a.fillRect(x - r, y - r, r * 2, r * 2); dirty = true; };
  const paint = () => { if (!dirty) return; dirty = false; const d = a.getImageData(0, 0, W, Hh), p = d.data; for (let i = 0; i < p.length; i += 4) { const k = p[i + 3] * 4; p[i] = pal[k]; p[i + 1] = pal[k + 1]; p[i + 2] = pal[k + 2]; p[i + 3] = pal[k + 3]; } g.putImageData(d, 0, 0); };
  const wipe = () => { a.clearRect(0, 0, W, Hh); dirty = true; paint(); };
  // a simulated visitor, once: logo, menu, headline, the attorney, and then the gold button again and again. Both numbers are parts of the picture's width
  const small = W < 200, P = small ? [[.2, .2], [.88, .13], [.3, .48], [.7, .5], [.3, .66], [.75, .84], [.3, 1.02], [.7, 1.2], [.4, 1.36], [.3, 1.6], [.7, 1.86], [.4, 1.89], [.55, 1.88], [.45, 1.87]] : [[.08, .05], [.4, .05], [.6, .05], [.92, .05], [.74, .23], [.3, .25], [.15, .25], [.42, .3], [.2, .35], [.4, .4], [.18, .48], [.37, .48], [.2, .475], [.17, .48]];
  const at = (t) => { const k = Math.min(P.length - 1.001, t), i = Math.floor(k), e = ease(k - i); return [P[i][0] + (P[i + 1][0] - P[i][0]) * e, (P[i][1] + (P[i + 1][1] - P[i][1]) * e) * W / Hh]; };
  let t0 = 0, last = 0;
  if (FX) loop(pg, (t) => { if (!mine) { if (!t0 || t - last > 600) t0 = t - (last - t0 || 0); last = t; const k = (t - t0) / 440; if (k < P.length + 2) { const [x, y] = at(k); warm(x, y, k > P.length - 3 ? .07 : .044, small ? 11 : 15); dot.classList.add('on'); dot.style.transform = `translate(${x * pg.clientWidth}px,${y * pg.clientHeight}px)`; } else dot.classList.remove('on'); } paint(); });
  else { for (let k = 0; k < P.length; k += .05) warm(...at(k), .045); paint(); }
  const own = () => { if (mine) return; mine = true; wipe(); dot.classList.remove('on'); msg.textContent = 'This is your own heat map. Where did you look first?'; };
  const xy = (e) => { const r = pg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  pg.addEventListener('pointermove', (e) => { own(); warm(...xy(e), .1, small ? 11 : 15); if (!FX) paint(); }); pg.addEventListener('pointerdown', (e) => { own(); warm(...xy(e), .5, small ? 13 : 18); if (!FX) paint(); });
  $('[data-clear]', ht).addEventListener('click', () => { mine = true; dot.classList.remove('on'); wipe(); msg.textContent = 'Clean page. Move or tap to draw your own.'; });
}); }

// ---- 5 six parts along one line of light: it is as bright as you have come
{ const s = $('.cr-p'); walk(s, (p) => s.style.setProperty('--p', p.toFixed(4))); }

// ---- 6 A or B: the chosen road grows brighter
{ const ab = $('[data-ab]'), bs = $$('[data-v]', ab), say = $('[data-say]', ab); bs.forEach((b) => b.addEventListener('click', () => { bs.forEach((x) => x.setAttribute('aria-pressed', x === b)); ab.dataset.pick = b.dataset.v; say.textContent = `You chose ${b.dataset.v}. That is one opinion. A test shows both to your real visitors, side by side, and lets them decide.`; })); }

// ---- 7 when a pair arrives, its old side goes dark
$$('[data-turn]').forEach((e) => { if (!FX) return e.classList.add('in'); const o = near(e, (v) => { if (v) { o.disconnect(); e.classList.add('in'); } }, '0px 0px -26% 0px'); });
