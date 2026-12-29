// The city page: one search after another in the opening, the valley at night (one light = ten businesses, never one more), six websites, and the city that lights up with the visitor's answers.
import { FX, PHONE, $, $$, clamp, near, progress, auto } from './site.js?v=bb869d2e';

// ---- 1 a search, and the business it finds
{ const f = $('[data-find]'), ps = $$('.lv-f__g>p', f); let k = 0; auto(f, () => { ps[k].classList.remove('on'); k = (k + 1) % ps.length; ps[k].classList.add('on'); }, 4200); }

// ---- 3 the valley at night. The ground is a picture; the lights are drawn, because each one counts: one light for ten businesses, never one more
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', SRC = $('[data-lights]').dataset.lights.split('|').map((d) => Array.from({ length: d.length / 6 }, (_, i) => { const [a, b, c, e, n, l] = [...d.substr(i * 6, 6)].map((x) => AB.indexOf(x)); return [(a * 64 + b) / 4095, (c * 64 + e) / 4095, n / 63, l / 63]; }));
const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
// one soft light, brighter towards its middle the way a lens draws it
const sprite = (stops) => { const o = document.createElement('canvas'); o.width = o.height = 128; const g = o.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([p, c]) => r.addColorStop(p, c)); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return o; };
const HALO = sprite([[0, 'rgba(255,214,140,.95)'], [.12, 'rgba(248,200,122,.5)'], [.34, 'rgba(232,170,98,.16)'], [.68, 'rgba(216,130,80,.04)'], [1, 'rgba(210,120,80,0)']]), POOL = sprite([[0, 'rgba(236,176,104,.5)'], [.3, 'rgba(222,150,96,.24)'], [.65, 'rgba(200,110,90,.06)'], [1, 'rgba(190,100,100,0)']]);
function valley(cv) {
  const c = cv.getContext('2d'), box = cv.parentNode, view = box.parentNode, P = [], mid = [], edge = []; let i = 0, W = 0, H = 0, q = 1, on = false, raf = 0, t0 = -1e9, cur = SRC.length - 1;
  SRC.forEach((d, k) => { const xs = d.map((p) => p[0]); mid[k] = (Math.min(...xs) + Math.max(...xs)) / 2; edge[k] = Math.max(...xs); for (const [x, y, n, l] of d) P.push({ k, x, y, n, l, o: rnd(++i, 5), r: rnd(i), v: 0, a: 0, g: 0, d: 0 }); }); P.sort((a, b) => a.y - b.y);
  const size = () => { const w = box.offsetWidth; if (!w) return; W = w; H = box.offsetHeight; q = Math.min(devicePixelRatio, 2); cv.width = W * q; cv.height = H * q; aim(); go(); };
  // on a narrow screen the view turns to the quarter that is lit
  const aim = () => { const w = view.clientWidth; box.style.setProperty('--pan', (W > w ? clamp(w / 2 - mid[cur] * W, w - W, 0) : 0).toFixed(0) + 'px'); };
  const go = () => { if (!raf && on) raf = requestAnimationFrame(draw); };
  function draw(t) {
    raf = 0; if (!W) return; if (t0 < 0) t0 = t; let busy = false; const e = t - t0, k = clamp(W / 1440, .82, 1.5); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
    for (const p of P) { if (FX) { const u = clamp((e - p.d) / 620); p.v = p.a + (p.g - p.a) * u * u * (3 - 2 * u); if (u < 1) busy = true; } else p.v = p.g; }
    // light that lies on the ground, then the lamps themselves
    for (const p of P) { if (p.v < .01) continue; const r = (26 + 74 * p.n) * k; c.globalAlpha = p.v * (.13 + .12 * p.l); c.drawImage(POOL, p.x * W - r, p.y * H - r * .5, r * 2, r); }
    for (const p of P) { const x = p.x * W, y = p.y * H, s = (.52 + 1.25 * p.n) * k;
      if (p.v < 1) { const r = s * 4.4; c.globalAlpha = (.12 + .16 * p.l) * (1 - p.v); c.drawImage(HALO, x - r, y - r, r * 2, r * 2); c.globalAlpha = (.4 + .4 * p.l) * (1 - p.v); c.fillStyle = '#E0A9A0'; c.beginPath(); c.arc(x, y, s * .84, 0, 7); c.fill(); }
      if (p.v > 0) { const r = s * (6.4 + 3.4 * p.l); c.globalAlpha = p.v * (.5 + .5 * p.l); c.drawImage(HALO, x - r, y - r, r * 2, r * 2); c.globalAlpha = p.v * (.74 + .26 * p.l); c.fillStyle = p.r > .74 ? '#FFF4DC' : p.r > .3 ? '#FFE2A6' : '#F2BE7C'; c.beginPath(); c.arc(x, y, s * (.86 + .4 * p.l), 0, 7); c.fill(); } }
    if (busy) go();
  }
  new ResizeObserver(size).observe(view); size(); near(cv, (v) => { on = v; go(); }, '10% 0px');
  // the light spreads from the middle of the quarter outwards, lamp by lamp
  return { set(fn, k = cur) { cur = k; P.forEach((p) => { p.a = p.v; p.g = fn(p) ? 1 : 0; p.d = p.g ? Math.hypot(p.x - mid[k], (p.y - .5) * .5) * 2300 + p.r * 420 : p.r * 260; }); t0 = -1; aim(); go(); }, at(x) { const u = (x - cv.getBoundingClientRect().left) / W, k = edge.findIndex((b) => u <= b); return k < 0 ? edge.length - 1 : k; } };
}
{ const s = $('#trades'), cv = $('canvas', s), li = $$('.lv-c__t>li', s), C = valley(cv); let k = li.findIndex((l) => l.classList.contains('on')), seen = false;
  const pick = (i) => { k = i; li.forEach((l, j) => { l.classList.toggle('on', j === i); $('button', l).setAttribute('aria-expanded', j === i); }); if (seen) C.set((p) => p.k === i, i); };
  if (!FX) { seen = true; pick(k); } else near(cv, (v) => { if (v && !seen) { seen = true; pick(k); } }, '0px 0px -30% 0px');
  const a = auto(s, () => pick((k + 1) % li.length), 5200); const own = (i) => { a.stop(); pick(i); }; li.forEach((l, i) => $('button', l).addEventListener('click', () => own(i))); cv.addEventListener('click', (e) => own(C.at(e.clientX)));
}

// ---- 4 the line that shows 28 percent
if (FX) $$('.lv-m__b').forEach((b) => progress(b, (p) => b.style.setProperty('--p', p.toFixed(3)), { from: .95, to: .55 }));

// ---- 5 six websites: the one you point at stands in the room
{ const s = $('[data-six]'), as = $$('.lv-b__t li a', s), vs = $$('.lv-b__v>div', s), show = (i) => { as.forEach((a, j) => a.classList.toggle('on', j === i)); vs.forEach((v, j) => v.classList.toggle('on', j === i)); }; let k = 0; const go = (i) => { k = i; show(i); }; as.forEach((a, i) => { a.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && go(i)); a.addEventListener('focus', () => go(i)); }); if (!PHONE.matches) auto(s, () => go((k + 1) % as.length), 4600); }

// ---- 8 three answers light the city: your own trade first, then the rest
{ const s = $('[data-ask-city]'), box = $('.lv-a__q', s), qs = $$('[data-q]', box), li = $$('.lv-a__l li', s), say = $('.lv-a__r', s), C = valley($('canvas', s)); let n = 0, tr = 2; box.hidden = false;
  const light = () => C.set((p) => n > 0 && (p.k === tr || p.o < [0, .1, .5, 2][n]), n > 1 ? 2 : tr), step = () => { qs.forEach((x, i) => (x.hidden = i !== n)); li.forEach((l, i) => l.classList.toggle('on', i < n)); light(); };
  qs.slice(0, 3).forEach((x, i) => x.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (!i) tr = +b.dataset.v; say.textContent = b.dataset.r; n = i + 1; step(); $('button,a', qs[n])?.focus({ preventScroll: true }); }));
  $('[data-again]', box).addEventListener('click', () => { n = 0; say.textContent = ''; step(); $('button', qs[0]).focus({ preventScroll: true }); }); C.set(() => false, 2);
}
