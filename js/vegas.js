// the city page
import { FX, $, $$, clamp, near, loop, typer } from './site.js?v=7040fa34';

// ---- hero: a search, and the business it finds
const fi = $('[data-find]');
if (fi) { const L = fi.dataset.find.split('~').map((s) => s.split('|')), r = $('.lv-find__r', fi); typer($('[data-q]', fi), L.map((x) => x[0]), { hold: 2600, speed: 46, onword(k, done) { if (!done) { r.classList.add('off'); return; } $('[data-n]', fi).textContent = L[k][1]; $('[data-w]', fi).textContent = L[k][2]; r.classList.remove('off'); } }); }

// ---- one light, ten businesses: blocks of ten lights, 8 across. A trade fills whole blocks, so the areas can be compared
const li = $('[data-lights]');
if (li) {
  const N = li.dataset.lights.split(',').map(Number), cv = $('canvas', li), g = cv.getContext('2d'), rows = $$('.lv-tr li', li), P = [], CO = 8, RO = 13; let on = 0, t0 = 0, idle = false, W = 0, HH = 0, s = 0, sx = 0, sy = 0, shown = !FX;
  let b = 0; N.forEach((n, k) => { for (let i = 0; i < n / 100; i++, b++) for (let j = 0; j < 10; j++) P.push({ k, x: (b % CO) * 6.2 + (j % 5) * 1.06, y: Math.floor(b / CO) * 3.05 + Math.floor(j / 5) * 1.06, v: 0, r: Math.random(), bx: b % CO, by: Math.floor(b / CO) }); });
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); W = r.width; HH = r.height; cv.width = W * d; cv.height = HH * d; g.setTransform(d, 0, 0, d, 0, 0); s = Math.min(W / (CO * 6.2 - 1), HH / (RO * 3.05 - .98)); sx = (W - s * (CO * 6.2 - .96)) / 2; sy = (HH - s * (RO * 3.05 - .98)) / 2; idle = false; };
  const mid = () => { const q = P.filter((p) => p.k === on); return [q.reduce((a, p) => a + p.x, 0) / q.length, q.reduce((a, p) => a + p.y, 0) / q.length]; }; let [mx, my] = mid();
  const draw = (t) => {
    if (idle && !FX) return; let still = true; const e = t - t0, k = s * .86, rr = Math.min(k * .3, 5); g.clearRect(0, 0, W, HH);
    for (const p of P) {
      const go = shown && e > Math.hypot(p.x - mx, p.y - my) * 9, to = shown ? (p.k === on ? 1 : .001) : 0; if (go || to < p.v) p.v += (to - p.v) * .16; if (Math.abs(to - p.v) > .01) still = false;
      const x = sx + p.x * s, y = sy + p.y * s, v = p.v, tw = FX ? .82 + .18 * Math.sin(t / 700 + p.r * 40) : 1;
      if (v > .05) { g.globalAlpha = v * .2 * tw; g.fillStyle = '#D4AF69'; g.beginPath(); g.roundRect(x - k * .28, y - k * .28, k * 1.56, k * 1.56, rr * 2); g.fill(); }
      g.globalAlpha = 1; g.fillStyle = v > .02 ? `rgb(${88 + 167 * v | 0},${52 + (158 + p.r * 30) * v * tw | 0},${150 - (120 - p.r * 70) * v | 0})` : `rgba(125,91,168,${.34 + p.r * .34})`; g.beginPath(); g.roundRect(x, y, k, k, rr); g.fill();
    }
    idle = still && !FX;
  };
  const pick = (i) => { if (i === on && shown && t0) return; on = i; [mx, my] = mid(); t0 = performance.now(); idle = false; rows.forEach((r, j) => { r.classList.toggle('on', j === i); $('button', r).setAttribute('aria-expanded', j === i); }); if (!FX) { P.forEach((p) => (p.v = p.k === i ? 1 : 0)); draw(t0); } };
  const hit = (e) => { const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - sx) / s / 6.2), y = Math.floor((e.clientY - r.top - sy) / s / 3.05), p = P.find((q) => q.bx === clamp(x, 0, CO - 1) && q.by === clamp(y, 0, RO - 1)); return p ? p.k : -1; };
  rows.forEach((r, i) => $('button', r).addEventListener('click', () => pick(i))); cv.addEventListener('click', (e) => { const k = hit(e); if (k >= 0) pick(k); });
  size(); new ResizeObserver(() => { size(); if (!FX) { P.forEach((p) => (p.v = p.k === on ? 1 : 0)); draw(0); } }).observe(cv);
  if (FX) { loop(cv, draw); near(cv, (v) => { if (v && !shown) { shown = true; t0 = performance.now(); } }, '0px 0px -4% 0px'); }
}

// ---- numbers that count up once
for (const el of $$('[data-count]')) { const n = +el.textContent.replace(/\D/g, ''); if (!FX) break; let done = false; near(el, (v) => { if (!v || done) return; done = true; const t = performance.now(), f = (q) => { const p = clamp((q - t) / 700), e = 1 - (1 - p) ** 3; el.textContent = Math.round(n * (.4 + .6 * e)).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }, '0px 0px -10% 0px'); }
