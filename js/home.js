// homepage, version 2: the flight, one search in three places, the intro film, the services, the wall, the reviews, the towers, the questions, the magazine
import { ROOT, FX, PHONE, $, $$, clamp, near, once, loop, loadImg, progress } from './site.js?v=7040fa34';
const ph = () => PHONE.matches, A = ROOT + 'a/', two = (n) => String(n).padStart(2, '0'), idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 600 }) : setTimeout(f, 60));
const ready = (f) => (document.readyState === 'complete' ? setTimeout(f, 60) : addEventListener('load', () => setTimeout(f, 60)));
const ease = (t) => t * t * (3 - 2 * t);
/** frames arrive coarse to fine, a few at a time, so the first swipe already has something to play */
function frames(n, url, first = [], lanes = 5) {
  const im = new Array(n), order = [...first]; for (const st of [16, 8, 4, 2, 1]) for (let i = 0; i < n; i += st) if (!order.includes(i)) order.push(i); if (!order.includes(n - 1)) order.splice(2, 0, n - 1);
  const o = { im, onadd: null, at(x) { const a = Math.floor(x), b = Math.ceil(x); if (im[a] && im[b]) return [im[a], im[b], x - a]; let best = null, d = 1e9; for (let i = 0; i < n; i++) if (im[i] && Math.abs(i - x) < d) { d = Math.abs(i - x); best = im[i]; } return best ? [best, null, 0] : null; } };
  const next = () => { const i = order.shift(); if (i === undefined) return; loadImg(url(i)).then((m) => { im[i] = m; o.onadd && o.onadd(); }).catch(() => {}).finally(next); }; for (let k = 0; k < lanes; k++) next(); return o;
}
function fit(cv, max = 1.8e6) { const r = cv.getBoundingClientRect(), q = Math.min(devicePixelRatio || 1, 2, Math.sqrt(max / Math.max(1, r.width * r.height))), w = Math.round(r.width * q), h = Math.round(r.height * q); if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; return true; } return false; }
function cover(c, m, px, py, z = 1) { const W = c.canvas.width, H = c.canvas.height, s = Math.max(W / m.naturalWidth, H / m.naturalHeight) * z, w = m.naturalWidth * s, h = m.naturalHeight * s; c.drawImage(m, (W - w) * px, (H - h) * py, w, h); }
const play = (c, f, px, py, z) => { c.globalAlpha = 1; cover(c, f[0], px, py, z); if (f[1] && f[2] > .02) { c.globalAlpha = f[2]; cover(c, f[1], px, py, z); c.globalAlpha = 1; } };

// 1 ---- the flight up the ten results and through the frame of the 1
const fly = $('[data-fly]');
if (fly && FX) {
  const cv = $('.fly__pic canvas', fly), c = cv.getContext('2d', { alpha: false }), txt = $('.fly__x', fly), sh = $('.fly__sh', fly), veil = $('.fly__v', fly), list = $('.fly__c', fly), caps = $$('li', list), num = $('.fly__n b', fly), plate = $('.fly__n', fly), im = $('.fly__pic img', fly); let n = 60;
  const hello = $('.fly__w', fly), hi = $$('span', hello);
  let fr = null, p = -1, q = 0, ff = 0, dirty = true, cap = -2, pos = 0, ox = .5, oy = .5; const where = () => { [ox, oy] = getComputedStyle(im).objectPosition.split(' ').map((v) => parseFloat(v) / 100); }; where();
  const goal = () => { const r = fly.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  const film = () => { const d = ph() ? 'fp' : 'fl'; n = ph() ? 44 : 60; const f = frames(n, (i) => `${A}hero3/${d}/${two(i)}.webp`, [0]); f.onadd = () => { if (f === fr) dirty = true; }; fr = f; where(); dirty = true; }; n = ph() ? 44 : 60; ready(film); PHONE.addEventListener('change', film); // turning a tablet brings the film for that shape
  new ResizeObserver(() => { where(); if (fit(cv, 2.4e6)) dirty = true; }).observe(cv);
  // the haze in the opening of the frame turns into deep violet with a line of golden light on the horizon; [x, y] is its centre in the film
  const OPEN = [[[13, .53, .66, .64, .27], [16, .513, .666, .66, .25], [19, .49, .659, .69, .24], [25, .438, .653, .77, .18], [28, .417, .647, .8, .14], [31, .389, .652, .83, .11], [34, .36, .664, .87, .07], [37, .315, .694, .905, .02], [40, .28, .73, .925, 0], [42, .259, .757, .92, 0], [45, .218, .822, .915, 0], [47, .13, .906, .92, 0], [50, 0, 1, 1.02, 0], [99, 0, 1, 1.02, 0]], [[9, .3, .53, .72, .52], [16, .263, .554, .71, .455], [24, .272, .709, .687, .32], [30, .178, .878, .697, .266], [34, 0, 1, .69, .26], [38, 0, 1, .705, .235], [43, 0, 1, .73, .2], [99, 0, 1, .73, .2]]]; // left, right, lower and upper edge of the opening in the wide and in the tall film, so that the tint never touches the gold
  const horizon = (f) => { const s = clamp((f / (n - 1) - .22) / .2); if (!s) return; const W = cv.width, H = cv.height, m = ph(), iw = m ? 720 : 1440, ih = m ? 1280 : 810, z = ease(clamp((p - .74) / .26)), k = Math.max(W / iw, H / ih) * (1 + z * (m ? .95 : .3)), px = ox + (.52 - ox) * z, py = oy + ((m ? .54 : .6) - oy) * z, cx = (W - iw * k) * px + iw * k * (m ? .575 : .545), cy = (H - ih * k) * py + ih * k * (m ? .59 : .7), q0 = f / (n - 1), g = clamp((q0 - .4) / .4), R = iw * k * (m ? .42 + .5 * g : .2 + .55 * g), M = iw * k * (m ? .95 : .5 + .3 * g); veil.style.setProperty('--hx', `${(cx / W * 100).toFixed(2)}%`); veil.style.setProperty('--hy', `${(cy / H * 100 + (m ? 4.6 : 0)).toFixed(2)}%`); const oval = (r, q, st, mode, a) => { c.save(); c.globalCompositeOperation = mode; c.globalAlpha = a; c.translate(cx, cy); c.scale(1, q); const e = c.createRadialGradient(0, 0, 0, 0, 0, r); st.forEach(([o, v]) => e.addColorStop(o, v)); c.fillStyle = e; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore(); };
    c.save(); { const T = OPEN[m ? 1 : 0], j = Math.max(1, T.findIndex((o) => o[0] > f)), a = T[j - 1], b = T[j], u = clamp((f - a[0]) / (b[0] - a[0])), e = (i) => a[i] + (b[i] - a[i]) * u, x0 = (W - iw * k) * px, y0 = (H - ih * k) * py; c.beginPath(); c.rect(x0 + iw * k * e(1), y0 + ih * k * e(4), iw * k * (e(2) - e(1)), ih * k * (e(3) - e(4))); c.clip(); } oval(M * 1.15, .95, [[0, '#4A2A86'], [.3, '#5E37A2'], [.62, '#8C68CE'], [1, '#FFFFFF']], 'multiply', s); c.restore(); oval(R * .95, .3, [[0, 'rgba(236,160,96,.62)'], [.26, 'rgba(190,92,150,.4)'], [.6, 'rgba(120,52,180,.2)'], [1, 'rgba(90,40,160,0)']], 'screen', s); oval(R * .8, .035, [[0, 'rgba(255,240,206,1)'], [.3, 'rgba(255,214,140,.75)'], [.7, 'rgba(228,176,104,.22)'], [1, 'rgba(228,176,104,0)']], 'screen', s); };
  let t0 = 0;
  loop(fly, (now) => {
    const g = goal(), step = 1 - .84 ** clamp((now - t0) / 16.7, .3, 9); t0 = now; if (p < 0) p = g; const d = g - p, rest = Math.abs(d) < .0004; p += rest ? d : d * step;
    const f = clamp(p / .80) * (n - 1), to = rest ? Math.round(f) : f, df = to - ff; if (p === q && !dirty && !df) return; q = p; ff = Math.abs(df) > 1.2 || Math.abs(df) < .03 ? to : ff + df * (rest ? .2 : .6); // at rest the film stops on one whole frame
    const t = clamp((p - .015) / .10), z = ease(clamp((p - .74) / .26));
    if (fr && p > .002) { const a = fr.at(ff); if (a) { play(c, a, ox + (.52 - ox) * z, oy + ((ph() ? .54 : .6) - oy) * z, 1 + z * (ph() ? .95 : .3)); horizon(ff); fly.classList.add('live'); } } else if (p <= .002) fly.classList.remove('live');
    txt.style.opacity = 1 - t; txt.style.transform = `translate3d(0,${-t * 60}px,0)`; txt.style.pointerEvents = t > .6 ? 'none' : ''; txt.style.visibility = t >= 1 ? 'hidden' : ''; sh.style.opacity = 1 - clamp((p - .02) / .16) * .7;
    const k = p < .12 ? -1 : p < .29 ? 0 : p < .46 ? 1 : p < .63 ? 2 : -1; plate.classList.toggle('on', p > .09 && p < .63); if (k !== cap) { cap = k; caps.forEach((x, i) => x.classList.toggle('on', i === k)); list.classList.toggle('on', k >= 0); }
    const r = 10 - Math.round(clamp((p - .03) / .42) * 9); if (r !== pos) { pos = r; num.textContent = r; }
    veil.style.opacity = ease(clamp((p - (ph() ? .53 : .64)) / .26)); dirty = false;
    const w = clamp((p - .65) / .305), o = ease(clamp(w / .24)); hello.style.opacity = o; hello.style.visibility = o ? 'visible' : 'hidden'; hello.style.transform = `translateY(-50%) scale(${.8 + w * .3})`; hi.forEach((s, i) => (s.style.transform = `translateX(${(i ? 1 : -1) * (1 - o) * 13}%)`)); // through the frame: the two halves of the greeting close up
  });
}

// 2 ---- one search, three places: the search types itself, then the map, the list and the answer follow
const pl = $('[data-pl]');
if (pl && FX) {
  const S = JSON.parse(pl.dataset.s), qs = $$('[data-q]', pl), say = (t) => qs.forEach((x) => (x.textContent = t)), names = $$('[data-n]', pl), ask = $('[data-ask]', pl), ans = $('[data-ans]', pl), me = $('.rs .me', pl), rest = $$('.rs li:not(.me)', pl); let k = 0, on = false, t = 0;
  const wait = (ms) => new Promise((r) => { t = setTimeout(r, ms); }), rank = (p) => { me.style.setProperty('--y', p); rest.forEach((x, i) => x.style.setProperty('--y', i < p ? i : i + 1)); };
  const fill = () => { const [, n, a, w] = S[k]; names.forEach((x) => (x.textContent = n)); ask.textContent = a; ans.innerHTML = ''; const b = document.createElement('b'); b.textContent = n; ans.append(b, ' '); for (const x of w.split(' ')) { const s = document.createElement('span'); s.textContent = x + ' '; ans.append(s); } };
  const run = async () => { while (on) { await wait(4200); if (!on) return; pl.classList.add('wait'); rank(3); let s = S[k][0]; for (let i = s.length; i >= 0 && on; i--) { say(s.slice(0, i) || '\u200b'); await wait(16); } k = (k + 1) % S.length; s = S[k][0]; fill(); for (let i = 1; i <= s.length && on; i++) { say(s.slice(0, i)); await wait(46); } say(s); const sp = $$('span', ans); sp.forEach((x) => (x.style.opacity = 0)); await wait(160); pl.classList.remove('wait'); rank(2); setTimeout(() => rank(1), 420); setTimeout(() => rank(0), 840); sp.forEach((x, i) => setTimeout(() => (x.style.opacity = ''), 160 + i * 70)); } };
  fill(); near($('.plc__g', pl), (v) => { if (v && !on) { on = true; run(); } else if (!v) { on = false; clearTimeout(t); say(S[k][0]); pl.classList.remove('wait'); rank(0); } }, '-8% 0px');
}

// 3 ---- the intro film: a silent loop in the frame, the frame grows as it comes up, the punchline waits a moment
const iv = $('[data-iv]');
if (iv && FX) { const box = $('.iv__v', iv), v = $('video', iv); near($('.iv__h', iv), (o) => { if (o) iv.classList.add('in'); }, '0px 0px -16% 0px'); progress(box, (p) => box.style.setProperty('--p', p.toFixed(3)), { from: 1, to: .38 }); near(box, (o) => { if (!o) return v.pause(); if (!v.src) { v.src = `${A}in2/loop-${ph() ? 'p' : 'l'}.mp4`; v.addEventListener('playing', () => box.classList.add('on'), { once: true }); } v.play().catch(() => {}); }, '10% 0px'); }

// 4 ---- six services: the panel under the pointer or the focus opens
const sv = $('[data-sv]');
if (sv) { const p = $$('.sv__p', sv), on = (x) => p.forEach((y) => y.classList.toggle('on', y === x)); p.forEach((x) => { x.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(x); }); x.addEventListener('focus', () => on(x)); }); if (FX) { let i = 0, hand = false, id = 0; sv.addEventListener('pointerenter', () => { hand = true; }); near(sv, (v) => { clearInterval(id); if (v) id = setInterval(() => { if (!hand && !sv.contains(document.activeElement)) on(p[(i = (i + 1) % p.length)]); }, 3400); }, '-20% 0px'); } }

// 5 ---- the wall of client websites: an endless curved row you drag, swipe or step through
const ws = $('[data-ws]');
if (ws) {
  const tr = $('.ws__t', ws), own = $$('.ws__c', tr), ds = $$('.ws__d', ws), n = own.length, E = 4, twin = (c) => { const d = c.cloneNode(true); d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); return d; };
  tr.prepend(...own.slice(-E).map(twin)); tr.append(...own.slice(0, E).map(twin)); // the last windows also stand before the first ones and the other way round, so no end of the row is empty
  const cs = $$('.ws__c', tr), mid = (c) => c.offsetLeft + c.offsetWidth / 2 - tr.clientWidth / 2; let cur = cs.findIndex((x) => x.classList.contains('on')), goal = cur, x0 = -1, still = 0, hold = false;
  const to = (i, soft = true) => { goal = i; tr.scrollTo({ left: mid(cs[i]), behavior: soft && FX ? 'smooth' : 'instant' }); };
  const lay = () => { const s = tr.scrollLeft, st = cs[1].offsetLeft - cs[0].offsetLeft; let b = 0, bd = 1e9; cs.forEach((c, i) => { const d = (mid(c) - s) / st, a = Math.abs(d); if (a < bd) { bd = a; b = i; } if (a < 5) { c.style.setProperty('--d', clamp(d, -3, 3).toFixed(3)); c.style.setProperty('--a', Math.min(a, 3).toFixed(3)); } }); if (b !== cur) { cur = b; const r = (b - E + n) % n; cs.forEach((c, i) => c.classList.toggle('on', i === b)); ds.forEach((d, i) => { d.classList.toggle('on', i === r); d.inert = i !== r; }); } };
  const hop = (k) => { tr.scrollTo({ left: tr.scrollLeft + k * (cs[n].offsetLeft - cs[0].offsetLeft), behavior: 'instant' }); goal += k * n; x0 = tr.scrollLeft; lay(); }; // a full round further stand the same windows
  const step = (d) => { goal = cur + clamp(goal + d - cur, -3, 3); if (goal < 1) hop(1); else if (goal > cs.length - 2) hop(-1); to(goal); };
  once(ws, () => { to(cur, false); lay(); }, '80% 0px'); addEventListener('resize', () => { to(cur, false); lay(); }); tr.addEventListener('touchstart', () => (hold = true), { passive: true }); for (const t of ['touchend', 'touchcancel']) tr.addEventListener(t, () => (hold = false), { passive: true });
  loop(ws, () => { const s = tr.scrollLeft; if (s !== x0) { x0 = s; still = 0; lay(); } else if (!hold && ++still === 8) { if (cur < E) hop(1); else if (cur >= E + n) hop(-1); goal = cur; } });
  $$('[data-step]', ws).forEach((b) => b.addEventListener('click', () => step(+b.dataset.step))); cs.forEach((c, i) => c.addEventListener('click', () => to(i))); tr.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } });
}

// 6 ---- reviews: glass boxes on the stage, three side by side on a desktop, a deck on a phone
const rv = $('[data-rv]');
if (rv) {
  const d = $('.rv__d', rv), cs = $$('.rv__c', d), n = cs.length; let top = 0, s = null, fin = null; near(rv, (v) => { if (v) rv.classList.add('in'); }, '-22% 0px');
  const wide = () => parseInt(getComputedStyle(d).getPropertyValue('--n')) || 1, lay = () => { const m = wide(); cs.forEach((c, i) => { const k = (i - top + n) % n; c.style.setProperty('--k', k); c.inert = k >= m; }); }; addEventListener('resize', lay);
  const step = (dir) => { if (fin) fin(); if (dir < 0) { top = (top - 1 + n) % n; const c = cs[top]; if (FX) { c.classList.add('drag', 'fly-l'); c.offsetWidth; c.classList.remove('drag'); } lay(); c.offsetWidth; c.classList.remove('fly-l'); return; } const c = cs[top]; c.style.transform = ''; c.classList.remove('drag'); c.classList.add(dir === 2 ? 'fly-r' : 'fly-l'); const id = setTimeout(() => fin(), FX ? 260 : 0); fin = () => { clearTimeout(id); fin = null; top = (top + 1) % n; lay(); c.classList.add('drag'); c.classList.remove('fly-l', 'fly-r'); c.offsetWidth; c.classList.remove('drag'); }; }; // every click counts, also quick ones
  $$('[data-step]', rv).forEach((b) => b.addEventListener('click', () => step(+b.dataset.step)));
  d.addEventListener('pointerdown', (e) => { if (fin) fin(); s = e.clientX; d.setPointerCapture(e.pointerId); }); d.addEventListener('pointermove', (e) => { if (s === null) return; const x = e.clientX - s; cs[top].classList.add('drag'); cs[top].style.transform = `translateX(${x}px) rotate(${x * .035}deg)`; }); const end = (e) => { if (s === null) return; const x = e.clientX - s; s = null; cs[top].classList.remove('drag'); const c = cs[top]; if (x < -70) step(1); else { c.style.transform = ''; if (x > 70) step(-1); } }; d.addEventListener('pointerup', end); d.addEventListener('pointercancel', end); lay();
}

// 7 ---- the towers: 100 windows each, lit on the render's own windows; pick a date, a tower and your own number of key phrases
const tw = $('[data-tw]');
if (tw) {
  const G = { l: [[5.05, 19.19, 26.52, 21.95, 26.52, 69.85, 5.05, 70.48], [38.95, 18.4, 61.05, 18.4, 61.05, 70.65, 38.95, 70.65], [73.48, 21.95, 94.95, 19.19, 94.95, 70.48, 73.48, 69.85]], p: [[7.54, 36.12, 30.9, 36.77, 30.9, 69.49, 7.54, 69.7], [38.11, 35.68, 61.89, 35.68, 61.89, 69.85, 38.11, 69.85], [69.1, 36.77, 92.46, 36.12, 92.46, 69.7, 69.1, 69.49]] };
  const quad = (q) => { const [x0, y0, x1, y1, x2, y2, x3, y3] = q, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, h = (dx1 * sy - sx * dy1) / D; return (u, v) => { const w = g * u + h * v + 1; return [((x1 - x0 + g * x1) * u + (x3 - x0 + h * x3) * v + x0) / w, ((y1 - y0 + g * y1) * u + (y3 - y0 + h * y3) * v + y0) / w]; }; };
  const cv = $('.tw__w canvas', tw), c = cv.getContext('2d'), bs = $$('.tw__m button', tw), ps = $$('.tw__n button', tw), pc = $('[data-pc]', tw), tx = $('[data-tx]', tw), rg = $('#twn'), hl = $('.seg__hl', tw), W = .0706, HH = .0686, gx = (1 - 10 * W) / 9, gy = (1 - 10 * HH) / 9;
  const win = []; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let t = 0; t < 3; t++) { const o = [...Array(100).keys()]; for (let i = 99; i; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } o.forEach((k, r) => win.push({ t, r: r % 100, k, a: 0, d: 0 })); }
  let lit = null, goalN = 0, t0 = 0, busy = false, pick = -1;
  const WHERE = [["In the map results we measure your Google Business Profile.", 'in the map results'], ["In the organic results we measure the pages of your website.", 'in the organic results'], ['In AI answers we measure whether the answer names your business.', 'in AI answers']], WHEN = { 20: 'by day 90', 40: 'by day 180', 50: 'by the end of the first year' };
  const say = () => { const n = goalN || 50; pc.textContent = (n === 50 ? '50%+' : n + '%'); tx.textContent = pick < 0 ? `of the key phrases you could rank for, on page one ${WHEN[n]}. Measured separately in all three places.` : `of the key phrases you could rank for, on page one ${WHEN[n]}. ${WHERE[pick][0]}`; ps.forEach((b, i) => b.setAttribute('aria-pressed', i === pick)); const v = +rg.value; $('[data-nn]', tw).textContent = v; $('[data-nr]', tw).textContent = Math.round(v * n / 100) + (n === 50 ? '+' : ''); rg.style.setProperty('--f', (v - 10) / 290 * 100 + '%'); const on = bs.find((b) => +b.dataset.n === n); hl.style.width = on.offsetWidth + 'px'; hl.style.transform = `translateX(${on.offsetLeft}px)`; };
  const path = (w, P) => { const x = (w.k % 10) * (W + gx), y = Math.floor(w.k / 10) * (HH + gy), e = .004; for (const [i, [a, b]] of [[x - e, y - e], [x + W + e, y - e], [x + W + e, y + HH + e], [x - e, y + HH + e]].entries()) { const [px, py] = P[w.t](a, b); c[i ? 'lineTo' : 'moveTo'](px / 100 * cv.width, py / 100 * cv.height); } c.closePath(); };
  const draw = (now) => { const P = G[ph() ? 'p' : 'l'].map(quad); let more = false; c.clearRect(0, 0, cv.width, cv.height); const full = [], part = []; let sum = 0; for (const w of win) { const g = w.r < goalN ? 1 : 0, k = clamp((now - t0 - w.d) / 260); const dimmed = pick < 0 || pick === w.t ? 1 : .22; w.a = (FX ? w.from + (g - w.from) * k : g); w.s = (w.s ?? 1) + (dimmed - (w.s ?? 1)) * (FX ? .14 : 1); if (Math.abs(dimmed - w.s) > .01) more = true; if (FX && k < 1) more = true; sum += w.a; if (w.a * w.s > .99) full.push(w); else if (w.a * w.s > .01) part.push(w); }
    const go = (l, a) => { if (!l.length) return; c.save(); c.globalAlpha = a; c.beginPath(); l.forEach((w) => path(w, P)); c.clip(); c.drawImage(lit, 0, 0, cv.width, cv.height); c.restore(); }; go(full, 1); const by = new Map(); part.forEach((w) => { const k = Math.round(w.a * w.s * 20) / 20; by.has(k) ? by.get(k).push(w) : by.set(k, [w]); }); by.forEach((l, a) => go(l, a)); const y = ph() ? .775 : .825; c.save(); c.globalAlpha = Math.min(1, sum / 300 * 1.25); c.beginPath(); c.rect(0, cv.height * y, cv.width, cv.height * (1 - y)); c.clip(); c.drawImage(lit, 0, 0, cv.width, cv.height); c.restore(); if (more) requestAnimationFrame(draw); else busy = false; };
  const paint = () => { if (!lit || busy) return; busy = true; requestAnimationFrame(draw); };
  const set = (n) => { bs.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.n === n)); for (const w of win) { w.from = w.a; w.d = (w.r % 25) * 22 + w.t * 60; } goalN = n; t0 = performance.now(); say(); paint(); };
  win.forEach((w) => (w.from = 0)); let seq = []; bs.forEach((b) => b.addEventListener('click', () => { seq.forEach(clearTimeout); set(+b.dataset.n); })); ps.forEach((b, i) => b.addEventListener('click', () => { pick = pick === i ? -1 : i; say(); t0 = t0 || performance.now(); paint(); })); rg.addEventListener('input', say); new ResizeObserver(() => { say(); if (fit(cv, 2.2e6)) paint(); }).observe(cv);
  const bring = async () => { const o = $('.tw__w img', tw); o.loading = 'eager'; const u = ph() ? 'tower3/p1' : 'tower3/l1', w = o.offsetWidth * Math.min(devicePixelRatio, 1.5); const src = (ph() ? [720, 1080] : [1280, 1920, 2400]).find((x) => x >= w * .85) || (ph() ? 1080 : 2400); lit = await loadImg(`${A}${u}-${src}.avif`).catch(() => loadImg(`${A}${u}-${ph() ? 720 : 1280}.webp`)); fit(cv, 2.2e6); }; once(tw, async () => { await bring(); PHONE.addEventListener('change', async () => { await bring(); say(); paint(); }); if (!FX) { set(50); return; } let done = false; near($('.tw__b', tw), (v) => { if (!v || done) return; done = true; set(20); seq = [setTimeout(() => set(40), 1300), setTimeout(() => set(50), 2600)]; }, '-24% 0px'); }, '90% 0px');
}


// 8 ---- questions: the open question brings up James's film about it
const qa = $('[data-qa]');
if (qa) { const f = $$('.qa__f', qa), a = $('.qa__v>a', qa); $$('details', qa).forEach((x, i) => x.addEventListener('toggle', () => { if (!x.open) return; const s = f[i]; f.forEach((y) => y.classList.toggle('on', y === s)); a.href = a.href.replace(/[^/]+\.mp4$/, s.dataset.s + '.mp4'); a.dataset.video = s.dataset.s; a.dataset.title = $('[data-qt]', qa).textContent = s.dataset.t; $('[data-ql]', qa).textContent = s.dataset.l + ' with James'; })); }

// 9 ---- the magazine: turn it with the mouse or a finger; the light runs over the cover as it moves
const mz = $('[data-mz]');
if (mz) { let x = -20, y = 0, gx = -20, gy = 0, dr = null, hand = 0; const box = mz.closest('.fo__m'), put = () => { mz.style.setProperty('--rx', x.toFixed(2)); mz.style.setProperty('--ry', y.toFixed(2)); mz.style.setProperty('--sh', (50 + x * 1.9).toFixed(1) + '%'); }; put();
  if (FX) { box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); if (dr) { gx = clamp(dr[1] + (e.clientX - dr[0]) * .22, -52, 40); } else if (e.pointerType === 'mouse') { gx = ((e.clientX - r.left) / r.width - .5) * 56; gy = -((e.clientY - r.top) / r.height - .5) * 14; } else return; hand = performance.now(); }); mz.addEventListener('pointerdown', (e) => { dr = [e.clientX, gx]; mz.setPointerCapture(e.pointerId); }); for (const t of ['pointerup', 'pointercancel']) mz.addEventListener(t, () => (dr = null)); loop(mz, (t) => { if (!dr && t - hand > 2600) { gx = -8 + Math.sin(t / 1500) * 21; gy = Math.sin(t / 2100) * 2.4; } x += (gx - x) * .07; y += (gy - y) * .07; put(); }); } }

// 10 --- your field: the trades take turns
const wy = $('[data-wy]'); if (wy && FX) { const s = [...wy.children]; let i = 0, id = 0; near(wy, (v) => { clearInterval(id); if (v) id = setInterval(() => { s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on'); }, 2600); }); }
