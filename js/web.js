// /services/web-design
import { FX, $, $$, clamp, near, loop } from './site.js?v=7040fa34';

// ---- the camera moves into the screen while you scroll, until the client's site fills the window
const hero = $('[data-zoom]'), wide = matchMedia('(min-width:1000px) and (min-aspect-ratio:1/1)');
if (hero && FX) {
  const cam = $('[data-cam]', hero), pin = $('.wb-pin', hero), t = $('.wb-hero__t', hero), cap = $('[data-cap]', hero), scr = $('.wb-scr', hero); let g = null, x = 0, last = -1;
  const size = () => { hero.classList.toggle('on', wide.matches); cam.style.transform = ''; t.style.cssText = ''; last = -1; if (!wide.matches) { g = null; return; } const w = cam.offsetWidth, h = cam.offsetHeight, W = pin.clientWidth, HH = pin.clientHeight; g = { s: Math.max(W / (w * .541), HH / (h * .506)) * 1.004, dx: W / 2 - (cam.offsetLeft + w * .5229), dy: HH / 2 - (cam.offsetTop + h * .3526) }; };
  size(); new ResizeObserver(size).observe(pin); wide.addEventListener('change', size);
  loop(hero, () => {
    if (!g) return; const r = hero.getBoundingClientRect(), hd = parseFloat(getComputedStyle(pin).top) || 76, p = clamp((hd - r.top) / Math.max(1, r.height - pin.clientHeight) * 1.18);
    x += (p - x) * .2; if (Math.abs(p - x) < .0004) x = p; if (x === last) return; last = x; const e = x * x * (3 - 2 * x), s = Math.exp(Math.log(g.s) * e), k = g.s > 1 ? (s - 1) / (g.s - 1) : e;
    cam.style.transform = `translate(${g.dx * k}px,${g.dy * k}px) scale(${s})`; t.style.opacity = clamp(1 - x * 3.4); t.style.transform = `translateY(${-x * 130}px)`; t.style.pointerEvents = x > .25 ? 'none' : ''; scr.style.setProperty('--gl', 1 - x); cap.classList.toggle('on', x > .84);
  });
  t.addEventListener('focusin', () => { if (last > .2) scrollTo({ top: 0, behavior: 'instant' }); });
}

// ---- a hundred pages: the dark ones go out in a wave
const hu = $('[data-hundred]'); if (hu) near(hu, (on) => on && hu.classList.add('in'), '0px 0px -28% 0px');

// ---- one page, six layers
const lay = $('[data-layers]');
if (lay) {
  const box = $('.wb-pgs', lay), rng = $('[data-cut]', lay), cut = $('.wb-cut', lay), fr = $('[data-frame]', lay), bs = $$('[data-l]', $('[data-pick]', lay)), side = $$('[data-to]', lay); let used = false, tm = 0;
  const put = (v, glide) => { v = clamp(v, 0, 100); clearTimeout(tm); box.classList.toggle('go', !!glide && FX); if (glide) tm = setTimeout(() => box.classList.remove('go'), 760); box.style.setProperty('--x', v + '%'); rng.value = v; rng.setAttribute('aria-valuetext', `${Math.round(v)}% as your customer sees it, ${100 - Math.round(v)}% as Google reads it`); cut.classList.toggle('end', v < 5 || v > 95); fr.classList.toggle('mid', v > 12); cut.classList.toggle('r', v > 95); side[0].classList.toggle('on', v > 84); side[1].classList.toggle('on', v < 16); };
  rng.addEventListener('input', () => { used = true; put(+rng.value); });
  side.forEach((b) => b.addEventListener('click', () => { used = true; put(+b.dataset.to, true); }));
  const pick = (b) => { bs.forEach((x) => { x.setAttribute('aria-pressed', x === b); x.closest('.wb-l').classList.toggle('on', x === b); }); fr.dataset.l = b.dataset.l; };
  bs.forEach((b, i) => { b.addEventListener('click', () => { used = true; pick(b); if (+rng.value > 14) put(0, true); }); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = bs[(i + d + bs.length) % bs.length]; n.focus(); n.click(); } }); });
  put(FX ? 100 : 46); if (FX) { const o = near(box, (on) => { if (on && !used) { o.disconnect(); setTimeout(() => !used && put(46, true), 350); } }, '0px 0px -40% 0px'); }
}

// ---- how long is a second?
const ld = $('[data-load]');
if (ld) {
  const rng = $('[data-sec]', ld), clock = $('[data-clock]', ld), say = $('[data-say]', ld), go = $('[data-go-load]', ld), bl = $$('.wb-blank', ld), f = (v) => v.toFixed(1); let id = 0;
  const word = (v) => (v <= 2.5 ? "2.5 seconds or less: good by Google's own threshold." : `${f(v)} seconds: slower than the 2.5 seconds Google rates as good.`);
  const set = () => { cancelAnimationFrame(id); bl.forEach((b) => b.classList.remove('go')); const v = +rng.value; clock.textContent = f(v); rng.style.setProperty('--f', (v - 1) / 7); rng.setAttribute('aria-valuetext', f(v) + ' seconds'); say.textContent = word(v); };
  const run = () => { const v = +rng.value; cancelAnimationFrame(id); bl.forEach((b) => { b.classList.remove('go'); b.style.setProperty('--s', v + 's'); void b.offsetWidth; b.classList.add('go'); }); say.textContent = 'Loading. Your customer is waiting.'; const t0 = performance.now(), step = (t) => { const s = Math.max(0, Math.min(v, (t - t0) / 1000)); clock.textContent = f(s); if (s < v) id = requestAnimationFrame(step); else { bl.forEach((b) => b.classList.remove('go')); say.textContent = word(v); } }; id = requestAnimationFrame(step); const ph = $('.wb-phones', ld).getBoundingClientRect(); if (ph.top > innerHeight * .75) $('.wb-phones', ld).scrollIntoView({ block: 'center', behavior: FX ? 'smooth' : 'auto' }); };
  rng.addEventListener('input', set); go.addEventListener('click', run); set();
}

// ---- one booking, three systems
const au = $('[data-auto]');
if (au) {
  const sl = $$('.wb-slots button', au), out = $$('[data-t]', au); let t = 0;
  const send = () => { clearTimeout(t); const w = sl.find((b) => b.getAttribute('aria-pressed') === 'true').textContent; au.classList.remove('sent'); void au.offsetWidth; t = setTimeout(() => { out.forEach((o) => (o.textContent = w)); au.classList.add('sent'); }, FX ? 60 : 0); };
  const hands = () => { mine = true; }; let mine = false; au.addEventListener('pointerdown', hands); au.addEventListener('keydown', hands);
  if (FX) { const o = near(au, (on) => { if (on) { o.disconnect(); setTimeout(() => !mine && send(), 1100); } }, '0px 0px -38% 0px'); } // it shows itself once
  sl.forEach((b) => b.addEventListener('click', () => { sl.forEach((x) => x.setAttribute('aria-pressed', x === b)); au.classList.remove('sent'); })); $('[data-book]', au).addEventListener('click', send);
}

// ---- the open pile: it closes up while it is far away, opens when you arrive, then every stop sends the front sheet past you and brings the next one forward
const dp = $('[data-deep]');
if (dp && FX) {
  const pin = $('.wb-deep__pin', dp), head = $('.wb-deep__h', dp), st = $('.wb-deep__s', dp), ps = $$('.wb-deep__p', dp), fs = $$('.wb-deep__f', dp), li = $$('.wb-deep__l li', dp), hdr = $('.hd'), N = ps.length, low = matchMedia('(max-height:559px)');
  let mode = '', x = -1, v = 0, t0 = 0, W = 0, S = 0, top = 0, h = 0, o = 0, mx = 0, my = 0, tx = 0, ty = 0, pick = -1, act = 0;
  const size = () => { const m = low.matches ? '' : wide.matches ? 'w' : 'p'; if (m !== mode) { mode = m; dp.classList.toggle('on', !!m); dp.classList.toggle('wb-deep--p', m === 'p'); if (!m) { ps.forEach((e, i) => { e.style.cssText = `z-index:${20 - i}`; }); fs.forEach((e) => e.removeAttribute('style')); } } dp.style.setProperty('--hh', (m === 'p' ? head.offsetHeight : 0) + 'px'); W = innerWidth; S = st.clientHeight - (m === 'w' ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0 : 0); top = parseFloat(getComputedStyle(pin).top) || 0; h = ps[0].offsetHeight; x = -1; };
  size(); new ResizeObserver(size).observe(head); addEventListener('resize', size); addEventListener('load', size);
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) { dp.addEventListener('pointermove', (e) => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true }); li.forEach((l, i) => { l.addEventListener('pointerenter', () => { if (mode === 'w') pick = i; }); l.addEventListener('pointerleave', () => { pick = -1; }); }); }
  li.forEach((l, i) => { l.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) pick = i; }); l.addEventListener('focusout', () => { pick = -1; }); });
  const put = () => { const p = mode === 'p', gap = h * (p ? .125 : .15) * (.1 + .9 * o), hd = p ? 0 : hdr.offsetHeight, total = h + gap * 3.05, y0 = (p ? 16 : hd + Math.max(14, (S - hd - total) * .5)) + gap * 3.05, X = W * (p ? .5 : .672);
    ps.forEach((b, i) => { const d = i - x, off = d < -.8; b.style.visibility = off ? 'hidden' : 'visible'; const c = Math.abs(d) < .5; b.classList.toggle('cur', c); if (off) return; let k, y, cx, rx = 5 - my * 6, ry = -15 * (.45 + .55 * o) + mx * 11, a = 1;
      if (d >= 0) { let up = 0; for (let j = 1; j <= Math.ceil(d); j++) up += Math.min(1, d - j + 1) * (1 - .11 * j); k = 1 / (1 + d * .15 * (.3 + .7 * o)); y = y0 - gap * up + h * k / 2; cx = X + d * W * (p ? .012 : .021) * o + mx * d * -9; a = clamp(5 - d); }
      else { k = 1 - d * .85; y = y0 + h / 2 - d * h * 1.25; cx = X - d * W * (p ? .5 : .42); rx += d * 18; ry += d * 12; a = clamp(2.7 + d * 3.6); }
      b.style.transform = `translate3d(${cx.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) scale(${k.toFixed(4)})`; b.style.opacity = a.toFixed(3); fs[i].style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`; b.style.setProperty('--fog', clamp(d * .17, 0, .62).toFixed(3)); });
    const n = Math.max(0, Math.min(N - 1, Math.round(x))); if (n !== act) { act = n; li.forEach((l, i) => l.classList.toggle('cur', i === n)); } };
  loop(dp, (t) => { if (!mode) return; const r = dp.getBoundingClientRect(), g = clamp((top - r.top) / Math.max(1, r.height - pin.offsetHeight)) * N, i = Math.min(N - 1, Math.floor(g)), e = pick >= 0 ? pick : i + (i < N - 1 ? clamp(g - i) * .1 : 0), dt = clamp((t - t0) / 1000, 0, .1), O = clamp(1 - (r.top - top) / (innerHeight * .62)); t0 = t; mx += (tx - mx) * .06; my += (ty - my) * .06; o += (O * O * (3 - 2 * O) - o) * .12; if (x < 0) x = e; for (let q = 0; q < 8; q++) { v += (62 * (e - x) - 15.8 * v) * dt / 8; x += v * dt / 8; } if (x < 0) x = 0; put(); });
  const early = near(dp, (on) => { if (on) { early.disconnect(); $$('img', st).forEach((i) => { i.decoding = 'sync'; i.loading = 'eager'; }); } }, '180% 0px');
}
