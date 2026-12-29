// /seo-audit: one gold frame finds the same part on both views of a real website. Scrolling leads through the nine on wide screens; a name, Previous and Next, a swipe or the arrow keys go there directly
import { FX, $, $$, clamp, loop } from './site.js?v=7040fa34';
// every "Free SEO audit" of this page puts the cursor on the address line
document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#audit"]'); if (a) $('#audit [data-website]').focus({ preventScroll: true }); });
const S = $('[data-scan]');
if (S) {
  const wide = matchMedia('(min-width:1100px) and (min-height:620px) and (min-aspect-ratio:1/1)'), names = $$('.au-n button', S), cap = $$('.au-c article', S), num = $('.au-b__n b', S), n = names.length;
  const views = $$('.dv', S).map((d) => ({ at: JSON.parse(d.dataset.at), pw: +d.dataset.page, win: $('.dv__w', d), page: $('.dv__i', d), fr: $$('.fr', d), now: null })); let k = 0, moving = true;
  // where the page has to stand and where the frame lies then
  const goal = (v) => { const W = v.win.clientWidth, H = seen(v), u = W / v.pw, P = v.page.offsetHeight, m = Math.max(4, W * .012); if (!W) return null; let [x, y, w, h] = v.at[k].map((c) => c * u); const top = clamp(h + 2 * m > H * .92 ? y - H * .06 : y + h / 2 - H * .48, 0, Math.max(0, P - v.win.clientHeight)); x = Math.max(3, x - m); w = Math.min(W - 3 - x, w + 2 * m); return [x, Math.max(3, y - m - top), w, h + 2 * m - Math.max(0, 3 - (y - m - top)), top]; };
  // on a phone the lower part of the device fades out: only what is in sight counts
  const seen = (v) => { const b = $('.au-v', S), r = v.win.getBoundingClientRect(), c = b.getBoundingClientRect(); return Math.max(120, Math.min(r.height, c.top + c.height * (wide.matches ? 9 : .86) - r.top)); };
  const put = (v) => { const [x, y, w, h, t] = v.now; v.page.style.transform = `translate3d(0,${-t.toFixed(2)}px,0)`; const at = `transform:translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0);width:${w.toFixed(2)}px;height:${h.toFixed(2)}px`; for (const f of v.fr) f.style.cssText = at; };
  const jump = () => views.forEach((v) => { const g = goal(v); if (g) { v.now = g; put(v); } });
  let t0 = 0; const step = (t) => { const e = 1 - Math.exp(-Math.min(120, t - t0) * .0072); t0 = t; if (!moving) return; let left = 0; for (const v of views) { const g = goal(v); if (!g) continue; if (!v.now) v.now = g; v.now = v.now.map((c, i) => { const d = g[i] - c; left = Math.max(left, Math.abs(d)); return Math.abs(d) < .2 ? g[i] : c + d * e; }); put(v); } if (left < .2) moving = false; };
  const show = (i) => { i = clamp(i, 0, n - 1); if (i === k) return; k = i; names.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); cap.forEach((c, j) => { c.classList.toggle('on', j === i); c.inert = j !== i; }); num.textContent = i + 1; ends(); moving = true; if (!FX) jump(); };
  const steps = $$('[data-step]', S), ends = () => steps.forEach((b) => b.setAttribute('aria-disabled', b.dataset.step < 0 ? k === 0 : k === n - 1));
  const go = (i) => { i = clamp(i, 0, n - 1); if (FX && wide.matches) { const r = S.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * (i + .5) / n, behavior: 'smooth' }); aim = i; setTimeout(() => (aim = -1), 900); } show(i); }; let aim = -1;
  cap.forEach((c, j) => (c.inert = j > 0)); ends(); jump(); new ResizeObserver(() => { jump(); }).observe($('.au-v', S)); wide.addEventListener('change', jump);
  names.forEach((b, i) => { b.addEventListener('click', () => { go(i); if (!wide.matches) { const t = $('.au-v', S).getBoundingClientRect(); if (t.top < 0) scrollTo({ top: t.top + scrollY - 70, behavior: FX ? 'smooth' : 'auto' }); } }); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d && names[i + d]) { e.preventDefault(); names[i + d].focus({ preventScroll: true }); go(i + d); } }); });
  steps.forEach((b) => b.addEventListener('click', () => go(k + +b.dataset.step)));
  let x0 = null, y0 = 0; for (const el of [$('.au-v', S), $('.au-c', S)]) { el.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true }); el.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) go(k + (dx < 0 ? 1 : -1)); }); }
  if (FX) loop(S, (t) => { if (wide.matches && aim < 0) { const r = S.getBoundingClientRect(), g = clamp(-r.top / Math.max(1, r.height - innerHeight)); show(Math.min(n - 1, Math.floor(g * n))); } step(t); });
}
