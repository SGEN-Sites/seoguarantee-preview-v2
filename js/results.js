// /results: the walk down the corridor, the filter on the wall, the 17 stories, the sixty days on the map
import { FX, PHONE, $, $$, clamp, loop, near } from './site.js?v=7040fa34';
const D = document, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;

// ---- the corridor. Distances follow the css: X, P and u; every window fades in out of the light at the far end
const co = $('[data-co]');
if (co && FX) {
  const pin = $('.co__pin', co), cam = $('.co__cam', co), ws = $$('.co__w', co), bars = $$('.co__bar', co), end = $('.co__end', co), txt = $('.co__t', co), line = $('.co__p', co), hd = $('.hd'); let W, S, P, u, X, o0, x = -1, t0 = 0, px = 0, tx = 0;
  const size = () => { W = pin.clientWidth; S = pin.clientHeight; const ph = PHONE.matches; u = ph ? W / 660 : S / 744; P = ph ? W * 2.3 : S * 1.34; X = W * (ph ? .64 : .53); o0 = 50 - (parseFloat(getComputedStyle(co).getPropertyValue('--tb')) / 2 + 32) / S * 100; }; size(); new ResizeObserver(size).observe(pin);
  let go = 0; const rest = () => { if (go) return; go = performance.now(); co.classList.add('go'); $$('.co__w img', co).forEach((i) => { i.decoding = 'sync'; i.loading = 'eager'; }); }, soon = () => setTimeout(rest, 1900); D.readyState === 'complete' ? soon() : addEventListener('load', soon, { once: true }); addEventListener('scroll', rest, { once: true, passive: true });
  if (matchMedia('(hover:hover)').matches) co.addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * 90; }, { passive: true });
  loop(co, (t) => {
    t0 ||= t; const r = co.getBoundingClientRect(), g = clamp((hd.offsetHeight - r.top) / Math.max(1, r.height - S)); if (x < 0) x = g; x += (g - x) * .13; px += (tx - px) * .05;
    const k = clamp((t - t0) / 1500), drift = -900 * u * (1 - k) ** 3 + Math.sin((t - t0) / 5200) * 26 * u * (1 - x), c = x * (.2 * P + 700 * u * 5.72) + drift, f = smooth(.015, .17, x), ph = PHONE.matches;
    co.style.setProperty('--f', f.toFixed(3)); const q = px.toFixed(0) + 'px'; if (co._q !== q) { co._q = q; co.style.setProperty('--px', q); } if (ph) co.style.setProperty('--oy', mix(o0, 45, f).toFixed(2) + '%'); else co.style.removeProperty('--oy');
    cam.style.transform = `translate3d(0,0,${c.toFixed(1)}px)`; const a = mix(ph ? 2 : 1.62, 2.8, f) * P, b = mix(ph ? 3.6 : 2.5, 5, f) * P, a2 = ph ? a : mix(1.62, 1.8, f) * P, b2 = ph ? b : mix(2.5, 2.8, f) * P, out = P * X / (W / 2) * .86;
    for (const w of ws) { const d = 1.2 * P + 700 * u * w.dataset.n - c, o = d + 312 * u < out ? 0 : (ph ? 1 : smooth(.9 * P, 1.18 * P, d)) * (1 - smooth(a2, b2, d)), no = o < .012; if (w._no !== no) { w._no = no; w.style.display = no ? 'none' : ''; } if (!no) w.style.opacity = (w.dataset.n > 2 ? o * (go ? clamp((t - go) / 700) : 0) : o).toFixed(3); }
    bars.forEach((w, i) => { const d = 1.2 * P + 700 * u * i - 350 * u - c, o = d < P * .12 ? 0 : 1 - smooth(a, b, d); w.style.opacity = o.toFixed(3); });
    end.style.opacity = (f * mix(.55, 1, smooth(.15, .6, x))).toFixed(3); const o = 1 - smooth(.008, .1, x); txt.style.opacity = o.toFixed(3); txt.style.transform = `scale(${(1 + x * 1.6).toFixed(4)})`; txt.style.visibility = o < .02 ? 'hidden' : ''; line.style.opacity = (smooth(.12, .2, x) * (1 - smooth(.78, .88, x))).toFixed(3);
  });
}

// ---- the walk past six websites. The scroll chooses the stop, the way between two stops runs by itself: wherever you hold still, one website and its words stand in front of you
const wkS = $('[data-wk]');
if (wkS && FX) {
  const pin = $('.wk__pin', wkS), head = $('.wk__h', wkS), cs = $$('.wk__c', wkS), N = cs.length, box = cs.map((c) => $('.wk__p', c)), wd = cs.map((c) => $('.wk__w', c)), sl = cs.map((c) => $('.wk__s', c)), tick = $$('.wk__b i', wkS), wide = matchMedia('(min-width:1000px) and (min-aspect-ratio:1/1) and (min-height:560px)'), low = matchMedia('(max-height:559px)');
  let mode = '', x = -1, v = 0, t0 = 0, W = 0, S = 0, top = 0, bh = 0, px = 0, tx = 0;
  const size = () => { const m = wide.matches ? 'w' : low.matches ? '' : 'p'; if (m !== mode) { mode = m; wkS.classList.toggle('on', !!m); wkS.classList.toggle('wk--p', m === 'p'); if (!m) [...box, ...wd, ...sl].forEach((e, i) => { e.removeAttribute('style'); e.inert = false; }); } wkS.style.setProperty('--hh', (m === 'p' ? head.offsetHeight : 0) + 'px'); W = innerWidth; S = $('.wk__l', wkS).clientHeight - (m === 'w' ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0 : 0); top = parseFloat(getComputedStyle(pin).top) || 0; bh = box[0].offsetHeight; x = -1; };
  size(); new ResizeObserver(size).observe(head); addEventListener('resize', size); addEventListener('load', size);
  if (matchMedia('(hover:hover)').matches) wkS.addEventListener('pointermove', (e) => { tx = e.clientX / innerWidth - .5; }, { passive: true });
  const put = () => { const p = mode === 'p', vp = W * (p ? .3 : .37), x0 = W * (p ? .53 : .735), hd = p ? 0 : hdr0.offsetHeight, y0 = p ? 26 + bh / 2 : hd + (S - hd - 70) / 2, vy = p ? y0 - bh * .12 : y0 - bh * .06;
    cs.forEach((c, i) => { const d = i - x, b = box[i], w = wd[i], off = d > 5.2 || d < -.72; b.style.visibility = off ? 'hidden' : 'visible'; const cur = Math.abs(d) < .5; if (c.classList.contains('cur') !== cur) { c.classList.toggle('cur', cur); w.inert = !cur; }
      const o = clamp((.34 - Math.abs(d)) * 6); w.style.opacity = o.toFixed(3); w.style.visibility = o ? 'visible' : 'hidden'; w.style.transform = `translate3d(0,${(d * 36).toFixed(1)}px,0)`; tick[i].style.setProperty('--g', clamp(x - i + 1).toFixed(3)); if (off) return;
      const k = d >= 0 ? 1 / (1 + d * .48) : 1 - d * .8; b.style.transform = `translate3d(${(vp + (x0 - vp) * k - Math.min(0, d) * W * (p ? .9 : .5)).toFixed(1)}px,${(vy + (y0 - vy) * k).toFixed(1)}px,0) translate(-50%,-50%) scale(${k.toFixed(4)})`; b.style.zIndex = 20 - i; b.style.opacity = (d < 0 ? clamp(2.4 + d * 3.4) : clamp(5.4 - d)).toFixed(3); sl[i].style.transform = `rotateY(${(-13 - clamp(d, 0, 3) * 5 + clamp(-d) * -14 + px * 7).toFixed(2)}deg)`; b.style.setProperty('--fog', clamp(d * .2, 0, .72).toFixed(3)); }); };
  const hdr0 = $('.hd');
  loop(wkS, (t) => { if (!mode) return; const r = wkS.getBoundingClientRect(), g = clamp((top - r.top) / Math.max(1, r.height - pin.offsetHeight)) * N, i = Math.min(N - 1, Math.floor(g)), e = i + (i < N - 1 ? clamp(g - i) * .1 : 0), dt = clamp((t - t0) / 1000, 0, .1); t0 = t; px += (tx - px) * .06; if (x < 0) x = e; for (let k = 0; k < 8; k++) { v += (74 * (e - x) - 17.2 * v) * dt / 8; x += v * dt / 8; } if (x < 0) x = 0; put(); });
  // no website may arrive empty
  const early = near(wkS, (on) => { if (on) { early.disconnect(); $$('img', wkS).forEach((i) => { if (i.closest('.pane').offsetParent) { i.decoding = 'sync'; i.loading = 'eager'; } }); } }, '180% 0px');
}

// ---- the wall: the filter
const wall = $('.rh'), row = $('.walk__t', wall), items = $$('.rw[data-k]', wall), fb = $$('.seg button', wall), hdr = $('.hd');
$('[data-tabs]', wall).addEventListener('tab', (e) => {
  const g = fb[e.detail].dataset.f; let n = 0; for (const li of items) { li.hidden = g !== 'all' && li.dataset.g !== g; if (!li.hidden) n++; }
  const sg = $('.seg', wall), b = fb[e.detail]; sg.scrollTo({ left: b.offsetLeft - (sg.clientWidth - b.offsetWidth) / 2, behavior: FX ? 'smooth' : 'auto' });
  $('[data-count]', wall).textContent = `${n} clients shown`; const top = wall.getBoundingClientRect().top + scrollY - hdr.offsetHeight; if (scrollY > top) scrollTo({ top, behavior: 'instant' }); row.scrollLeft = 0;
  if (FX) items.filter((l) => !l.hidden).slice(0, 7).forEach((l, i) => l.animate([{ opacity: 0, transform: 'translateX(120px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: i * 55, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
});

// keyboard: this wall moves faster than the page scrolls, so the place of the chosen card is worked out here
wall.addEventListener('focusin', (e) => {
  const li = e.target.closest('.rw'), b = li?.getBoundingClientRect(); if (!li || !wall.classList.contains('on') || !e.target.matches(':focus-visible') || (b.left >= 40 && b.right <= innerWidth - 40)) return;
  const r = wall.getBoundingClientRect(), h = hdr.offsetHeight, k = clamp((b.left - row.getBoundingClientRect().left + (b.width - innerWidth) / 2) / (row.scrollWidth - innerWidth)); scrollTo({ top: r.top + scrollY - h + k * (r.height - innerHeight + h), behavior: 'instant' });
});

// ---- the stories: the article itself moves into the window and back
const home = $('.stories>.wrap'), order = items.map((li) => li.dataset.k).filter((k) => D.getElementById(k)), linkOf = (k) => $(`.rw[data-k="${k}"] .rw__a`), nameOf = (k) => $('h3', D.getElementById(k)).textContent; let dlg, now = null, from = null;
$('[data-wk]')?.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); from = a; open(a.getAttribute('href').slice(1), true); });
function make() {
  dlg = D.createElement('dialog'); dlg.className = 'sd'; dlg.innerHTML = '<button class="sd__x" type="button" aria-label="Close this story">Close</button><div class="sd__n"><button type="button" data-p><span>Previous</span><b></b></button><button type="button" data-n><span>Next</span><b></b></button></div>'; $('main').append(dlg);
  $('.sd__x', dlg).onclick = () => dlg.close(); $('[data-p]', dlg).onclick = () => step(-1); $('[data-n]', dlg).onclick = () => step(1);
  addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && dlg.open) step(d); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) return dlg.close(); const a = e.target.closest('a[href="#start"]'); if (a) { e.preventDefault(); now = null; dlg.close(); const s = D.getElementById('start'); s.scrollIntoView({ behavior: FX ? 'smooth' : 'auto' }); $('input', s).focus({ preventScroll: true }); } });
  dlg.addEventListener('close', () => { const k = now; put(null); D.documentElement.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); if (k) (from?.isConnected && !from.closest('[inert]') ? from : linkOf(k))?.focus({ preventScroll: true }); from = null; });
}
function put(k) {
  const old = $('.st', dlg); if (old) home.append(old); now = k; if (!k) return; const a = D.getElementById(k); $$('img', a).forEach((i) => (i.loading = 'eager')); dlg.prepend(a); a.scrollTop = 0; $('.st__b', a).scrollTop = 0; dlg.setAttribute('aria-labelledby', 'h-' + k);
  const i = order.indexOf(k), n = order.length; for (const [s, d, w] of [['[data-p]', -1, 'Previous'], ['[data-n]', 1, 'Next']]) { const b = $(s, dlg), t = nameOf(order[(i + d + n) % n]); $('b', b).textContent = t; b.setAttribute('aria-label', `${w} client: ${t}`); }
}
function step(d) { const k = order[(order.indexOf(now) + d + order.length) % order.length]; put(k); if (FX) $('.st', dlg).animate([{ opacity: 0, transform: `translateX(${d * 90}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); history.replaceState(null, '', '#' + k); $('h3', dlg).focus({ preventScroll: true }); }
function open(k, push) { if (!order.includes(k)) return; if (!dlg) make(); put(k); if (push) history.pushState(null, '', '#' + k); D.documentElement.style.overflow = 'hidden'; if (!dlg.open) dlg.showModal(); $('h3', dlg).focus({ preventScroll: true }); }
row.addEventListener('click', (e) => {
  const a = e.target.closest('.rw__a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; const k = a.parentElement.dataset.k; if (!order.includes(k)) return; e.preventDefault();
  // the window on the wall grows into the large one
  if (!FX || !D.startViewTransition) return open(k, true); const w = $('.win', a); w.style.viewTransitionName = 'site'; const v = D.startViewTransition(() => { w.style.viewTransitionName = ''; open(k, true); const b = $('.win', dlg); b.style.viewTransitionName = 'site'; dlg.style.animation = 'none'; });
  v.finished.finally(() => { $$('.sd .win,.stories .win').forEach((b) => (b.style.viewTransitionName = '')); setTimeout(() => (dlg.style.animation = ''), 500); });
});
const byHash = () => { const k = decodeURIComponent(location.hash.slice(1)); if (order.includes(k)) open(k); else if (dlg?.open) dlg.close(); };
addEventListener('popstate', byHash); addEventListener('hashchange', byHash); byHash();
// a story opened by its address keeps the focus: the browser would hand it back to the page after loading
addEventListener('load', () => setTimeout(() => { if (dlg?.open && !dlg.contains(D.activeElement)) $('h3', dlg).focus({ preventScroll: true }); }, 80));

// ---- sixty days: a drawn town, a ring of three or six miles, and the points inside it that light up from the middle
const sx = $('[data-sx]');
if (sx) {
  const box = $('.sx__m', sx), cv = $('canvas', box), g = cv.getContext('2d'), bs = $$('.sx__l button', sx), tag = $('.sx__r', box), sb = $$('.sx__s button', box), word = { 3: 'three', 6: 'six' }; let cur = 0, on = 1, W = 0, S = 0, v = 0, raf = 0, base = null;
  const rnd = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const geo = () => { const m = +bs[cur].dataset.m, lo = 84, hi = S - $('.sx__c', box).offsetHeight - 34, R = Math.min(W * .43, (hi - lo) / 2 - 6); return { m, R, k: R / m, x: W / 2, y: (lo + hi) / 2 }; };
  function town() {   // streets, water and parks: a different one for every client
    base = D.createElement('canvas'); base.width = cv.width; base.height = cv.height; const c = base.getContext('2d'), q = cv.width / W, { k, x, y, m } = geo(), r = rnd(977 + cur * 7919), L = Math.hypot(W, S), a = (r() - .5) * .5, st = m > 3 ? .5 : .28;
    c.scale(q, q); const G = c.createRadialGradient(x, y, 0, x, y, L * .6); G.addColorStop(0, '#281045'); G.addColorStop(1, '#120325'); c.fillStyle = G; c.fillRect(0, 0, W, S); c.save(); c.translate(x, y); c.rotate(a); c.lineCap = 'round';
    for (let i = 0; i < 7; i++) { c.fillStyle = i % 3 ? 'rgba(211,194,228,.13)' : 'rgba(162,145,187,.13)'; const w = (.5 + r() * .9) * k * m / 3.4, h = (.4 + r() * .7) * k * m / 3.4; c.beginPath(); c.roundRect((r() - .5) * W * 1.1, (r() - .5) * S * 1.1, w, h, 16); c.fill(); }
    const n = Math.ceil(L / 2 / (st * k)); for (let i = -n; i <= n; i++) { const big = ((i % 4) + 4) % 4 === 0, o = i * st * k + (r() - .5) * st * k * .35; c.strokeStyle = big ? 'rgba(168,150,194,.34)' : 'rgba(168,150,194,.13)'; c.lineWidth = big ? 3.5 : 1.5; for (const v of [0, 1]) { if (!big && r() < .16) continue; const s = big ? L : L * (.35 + r() * .5), e = big ? 0 : (r() - .5) * L * .4; c.beginPath(); v ? (c.moveTo(o, -s + e), c.lineTo(o, s + e)) : (c.moveTo(-s + e, o), c.lineTo(s + e, o)); c.stroke(); } }
    c.strokeStyle = 'rgba(234,216,251,.42)'; c.lineWidth = 7; const h = (r() - .5) * S * .8; c.beginPath(); c.moveTo(-L, h - L * .3 * (r() - .3)); c.bezierCurveTo(-L * .3, h, L * .1, h + 90 * (r() - .5) * 4, L, h + L * .4 * (r() - .5)); c.stroke(); c.restore();
  }
  function draw() {
    const { m, R, k, x, y } = geo(), q = cv.width / W, s = m > 3 ? 1.12 : .66; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0); g.scale(q, q);
    g.fillStyle = `rgba(224,187,117,${.13 * v})`; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.setLineDash([2, 11]); g.lineCap = 'round'; g.lineWidth = 4; g.strokeStyle = v > .5 ? '#EAC581' : '#A796C2'; g.stroke(); g.setLineDash([]);
    for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const a = (i + (j & 1) / 2) * s * k, b = j * s * .866 * k, d = Math.hypot(a, b) / R; if (d > .93 || d < .08) continue; const l = clamp((v * 1.5 - d) / .3), z = Math.min(11, R * .042); if (l < 1) { g.globalAlpha = 1 - l; g.fillStyle = '#72608A'; g.beginPath(); g.arc(x + a, y + b, z * .52, 0, 7); g.fill(); } if (l > 0) { g.globalAlpha = l; const p = z * (1 + .7 * Math.sin(l * Math.PI)); g.fillStyle = 'rgba(224,187,117,.26)'; g.beginPath(); g.arc(x + a, y + b, p * 1.9, 0, 7); g.fill(); g.fillStyle = '#E0BB75'; g.beginPath(); g.arc(x + a, y + b, p, 0, 7); g.fill(); } g.globalAlpha = 1; }
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, y + 6); g.bezierCurveTo(x - 9, y - 9, x - 21, y - 16, x - 21, y - 30); g.arc(x, y - 30, 21, Math.PI, 0); g.bezierCurveTo(x + 21, y - 16, x + 9, y - 9, x, y + 6); g.fill(); g.fillStyle = v > .5 ? '#694296' : '#564A68'; g.beginPath(); g.arc(x, y - 30, 9.5, 0, 7); g.fill();
  }
  const go = () => { cancelAnimationFrame(raf); const a = v, b = on, t0 = performance.now(); if (!FX) { v = b; return draw(); } const f = (t) => { const k = clamp((t - t0) / (b ? 1700 : 700)); v = mix(a, b, 1 - (1 - k) ** 2); draw(); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
  const say = () => { const d = bs[cur].dataset, n = word[d.m]; $('[data-a]', sx).textContent = on ? `Top 3 in every neighborhood within ${n} miles` : `Not ranking anywhere within ${n} miles`; $('[data-b]', sx).textContent = `${d.n}, for “${$('b', bs[cur]).textContent}”, ${on ? 'after 60 days' : 'when we started'}`; $('[data-mi]', sx).textContent = `${d.m} miles`; };
  const size = () => { W = box.clientWidth; S = box.clientHeight; const q = Math.min(devicePixelRatio, 2); cv.width = W * q; cv.height = S * q; town(); const { R, x, y } = geo(); tag.hidden = false; tag.style.transform = `translate(${(x + R * .71 - 6).toFixed()}px,${(y - R * .71 - 30).toFixed()}px)`; draw(); };
  const pick = (i) => { cur = i; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (bs[i].parentElement.scrollWidth > bs[i].parentElement.clientWidth + 4) bs[i].parentElement.scrollTo({ left: bs[i].offsetLeft - 20, behavior: FX ? 'smooth' : 'auto' }); v = 0; size(); if (!on) { say(); draw(); sb[1].click(); } else { say(); go(); } };
  bs.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + bs.length) % bs.length; pick(n); bs[n].focus({ preventScroll: true }); }); });
  $('.sx__s', sx).addEventListener('tab', (e) => { on = e.detail; say(); go(); });
  if (!FX) v = 1; new ResizeObserver(() => { if (box.clientWidth !== W || box.clientHeight !== S) size(); }).observe(box); const o = near(box, (s) => { if (s) { o.disconnect(); v = 0; go(); } }, '0px 0px -30% 0px');
}
// ---- reached against promised
const tn = $('[data-tn]'); $$('.tn__l li:not(.tn__f)', tn).forEach((l, i) => l.style.setProperty('--i', i)); $('[data-tabs]', tn).addEventListener('tab', (e) => tn.classList.toggle('b', e.detail === 1));
