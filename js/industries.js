// /industries: the lamp in the room of the chosen trade, the website of the name you point at, one light for each office, a light that runs down the ledger.
import { FX, HOVER, $, $$, near, once, clamp } from './site.js?v=f568fe79';

// ---- the index. Wide screens: point, press or tab. Upright screens: a list, one trade open. The first tap opens, the links inside lead on
{ const s = $('[data-ix]'), it = $$('.ix__i', s), bs = it.map((x) => $('h2 button', x)), list = matchMedia('(max-width:760px),(max-aspect-ratio:1/1),(max-height:559px)'); let k = 0, t = 0;
  const set = (i) => { k = i; it.forEach((x, j) => x.classList.toggle('on', j === i)); bs.forEach((b, j) => b.setAttribute('aria-expanded', j === i)); };
  // in the list the tapped row stays under the finger; if it stands too low for its picture to be seen, the page carries it up
  const open = (i) => { if (!list.matches) return set(i); const b = bs[i], y = b.getBoundingClientRect().top; set(i === k ? -1 : i); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); if (k === i && (y > innerHeight * .3 || y < 60)) scrollBy({ top: b.getBoundingClientRect().top - 14, behavior: FX ? 'smooth' : 'instant' }); };
  bs.forEach((b, i) => { b.addEventListener('click', () => open(i)); b.addEventListener('focus', () => { if (!list.matches && b.matches(':focus-visible')) set(i); });
    if (HOVER) { b.addEventListener('pointerenter', () => { if (list.matches) return; clearTimeout(t); t = setTimeout(() => set(i), 70); }); b.addEventListener('pointerleave', () => clearTimeout(t)); } });
  list.addEventListener('change', () => { if (k < 0 && !list.matches) set(0); });
  // an address such as #law-firms opens its trade
  const from = (go) => { const i = it.findIndex((x) => '#' + x.id === location.hash); if (i < 0) return; set(i); if (go) requestAnimationFrame(() => (list.matches ? it[i].scrollIntoView({ behavior: 'instant', block: 'start' }) : scrollTo({ top: s.getBoundingClientRect().top + scrollY + 10, behavior: 'instant' }))); };
  from(true); addEventListener('load', () => from(true)); addEventListener('hashchange', () => from(true));
}

// ---- seventeen names: the website changes with the name you point at
{ const s = $('[data-cn]'), as = $$('[data-s]', s), vs = $$('.cn__s>*', s), w = $('.cn__w', s); let vis = false, k = 'fast-affordable-air';
  const run = () => vs.forEach((v) => $('.pane', v).classList.toggle('run', FX && vis && v.dataset.k === k));
  const show = (a) => { const c = a.dataset.s; if (!vs.some((v) => v.dataset.k === c)) return; k = c; vs.forEach((v) => v.classList.toggle('on', v.dataset.k === c)); as.forEach((x) => x.classList.toggle('on', x === a)); w.textContent = a.textContent; run(); };
  let t = 0; as.forEach((a) => { a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(() => show(a), 60); }); a.addEventListener('pointerleave', () => clearTimeout(t)); a.addEventListener('focus', () => show(a)); });
  if (HOVER && matchMedia('(min-width:1000px)').matches) as[0].classList.add('on'); near(s, (v) => { vis = v; run(); }, '0px 0px -10% 0px');
}

// ---- every light is an office. The number of lights is the number counted; near ones stand apart, far ones run together
function field(cv) {
  const r = cv.getBoundingClientRect(); if (!r.width) return; const q = Math.min(2, Math.max(1.25, devicePixelRatio)), W = Math.round(r.width * q), HH = Math.round(r.height * q), n = +cv.dataset.n, a = new Float32Array(W * HH), w = r.width, h = r.height; cv.width = W; cv.height = HH;
  let s = +cv.dataset.seed * 7919; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647), Z = 4.6, sd = +cv.dataset.seed * 13.7, TAU = 6.2832;
  // the plan of the town: avenues that run away from us, cross streets, one road that winds through, and quarters that are denser than others
  const ave = [], cross = [], put = (l, from, to, step) => { for (let x = from; x < to; x += step * (.55 + rnd() * .9)) l.push([x, .25 + rnd() * rnd() * 1.2]); }; put(ave, 0, w, 19); put(cross, 1, Z, .055);
  const dense = (x, z) => { const u = x / 210, v = z * 1.25; const e = Math.min(x, w - x) / Math.min(110, w * .3), far = (Z - z) / 1.1; return clamp(e + .35 * Math.sin(z * 5.3 + sd) + .2 * Math.sin(z * 11 + sd * 3)) * clamp(far + .3 * Math.sin(u * 3 + sd)) * clamp(.5 + .3 * Math.sin(u * 1.7 + sd + 1.3 * Math.sin(v * 1.1 + sd)) + .3 * Math.sin(v * 2.3 - u * .9 + sd * 2) + .2 * Math.sin(u * 5.1 + v * 4.7) + .16 * Math.sin(u * 11.3 - v * 9.1 + sd) + .12 * Math.sin(x * .19 + sd) * Math.sin(z * 27)); };
  const near1 = (l, x) => { let m = l[0], d = 1e9; for (const e of l) { const k = Math.abs(e[0] - x); if (k < d) { d = k; m = e; } } return m; };
  for (let i = 0, g = 0; i < n && g < n * 9; g++) {
    let z = 1 + rnd() * (Z - 1), x = rnd() * w; const d = dense(x, z), k = rnd(); let lum = .35 + .65 * rnd();
    if (k < .13) { const e = near1(ave, x); x = e[0] + (rnd() - .5) * 1.5; lum *= .25 + e[1] * .62; if (rnd() > d * 1.3) continue; } else if (k < .23) { const e = near1(cross, z); z = e[0] + (rnd() - .5) * .008; lum *= .25 + e[1] * .62; if (rnd() > d * 1.3) continue; }
    else if (k < .27) { const m = i % 3; x = w * (.5 + (m - 1) * .29 + (.07 + .035 * m) * Math.sin(z * 1.15 + sd + m * .5)) + (rnd() - .5) * 4; if (rnd() > .12 + d) continue; lum *= 1.1; } else { if (rnd() > d * d * 1.35) continue; lum *= .8; }
    if (z < 1 || x < 0 || x > w) { continue; } i++;
    // seen from the air: far rows lie close together, the avenues draw towards the middle
    const y = (1 / z - 1 / Z) / (1 - 1 / Z), sx = w / 2 + (x - w / 2) * (.7 + .3 * y), px = (sx * q) | 0, py = Math.min(HH - 2, ((.02 + y * .98) * HH) | 0); if (px < 0 || px > W - 2) continue; const o = py * W + px, l = lum * (.2 + 1.15 * y); a[o] += l; if (y > .12) { const m = Math.min(.8, y * 1.2); a[o + 1] += l * m; a[o + W] += l * m; a[o + W + 1] += l * m * .7; }
  }
  // a smaller picture holds the same number of lights, so each one is dimmer there
  const ex = .95 * clamp(w * h / n / 1.9, .26, 1), c = cv.getContext('2d'), im = c.createImageData(W, HH), D = im.data, ed = W * .05; for (let i = 0; i < a.length; i++) { if (!a[i]) continue; const v = 1 - Math.exp(-a[i] * ex), x = i % W, y = (i / W) | 0, f = Math.min(1, x / ed, (W - x) / ed) * clamp((HH - y) / (HH * .2)); D[i * 4] = 255; D[i * 4 + 1] = 168 + 74 * v; D[i * 4 + 2] = 84 + 128 * v * v; D[i * 4 + 3] = 255 * v * f; }
  c.putImageData(im, 0, 0);
  // the haze of light above a town: the same picture, very small, laid over itself
  const m = document.createElement('canvas'); m.width = Math.max(8, W >> 5); m.height = Math.max(4, HH >> 5); const mc = m.getContext('2d'); mc.imageSmoothingQuality = 'high'; mc.drawImage(cv, 0, 0, m.width, m.height); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .85; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(m, 0, 0, W, HH); 
  // a dark spot around your practice, so its light and its name can be read
  const you = cv.parentNode.querySelector('.cr__y'); if (you) { const x = (you.offsetLeft + 58) * q, y = (you.offsetTop - 34) * q, R = 104 * q, G = c.createRadialGradient(0, 0, 0, 0, 0, R); G.addColorStop(0, 'rgba(0,0,0,.86)'); G.addColorStop(.55, 'rgba(0,0,0,.7)'); G.addColorStop(1, 'rgba(0,0,0,0)'); c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 1; c.translate(x, y); c.scale(1.15, .8); c.fillStyle = G; c.fillRect(-R, -R, R * 2, R * 2); c.setTransform(1, 0, 0, 1, 0, 0); }
  cv.classList.add('in');
}
once($('[data-crowd]'), () => { const cs = $$('[data-crowd] canvas'); let w = 0, t = 0; const go = () => { if (innerWidth === w) return; w = innerWidth; cs.forEach((c, i) => setTimeout(() => field(c), i * 60)); }; go(); addEventListener('resize', () => { clearTimeout(t); t = setTimeout(go, 200); }); }, '40% 0px');

// ---- the ledger
{ const l = $('.el__l'); const o = near(l, (on) => { if (on) { l.classList.add('go'); o.disconnect(); } }, '0px 0px -30% 0px'); }
