// Content writing: the edit, the kinds of writing, the outline that grows into a page
import { FX, PHONE, $, $$, clamp, near, once, loop, tabs, progress } from './site.js?v=7040fa34';
// upright screens show the wide picture too, and its depth map does not fit that crop: there it only drifts
if (PHONE.matches) $('.co-h .scene')?.removeAttribute('data-depth');
const ed = $('[data-ed]');
if (ed) {
  const rows = $$('.co-r', ed), tb = $('[data-tabs]', ed), bs = $$('.seg button', tb); let t = 0, hand = false;
  const put = (r, on, now) => { r.setAttribute('aria-pressed', on); rows.forEach((x) => x.classList.toggle('now', !!now && x === r)); };
  const t2 = tabs(tb), seg = () => { const k = rows.filter((r) => r.getAttribute('aria-pressed') === 'true').length > 3 ? 1 : 0; if (bs[k].getAttribute('aria-pressed') !== 'true') { mute = true; t2.go(k); mute = false; } }; let mute = false;
  const run = (i, ms = 1100) => { clearTimeout(t); if (i >= rows.length) return; put(rows[i], true, true); if (ms > 999) seg(); t = setTimeout(run, ms, i + 1, ms); };
  tb.addEventListener('tab', (e) => { if (mute) return; hand = true; clearTimeout(t); if (e.detail) { if (FX) run(rows.findIndex((r) => r.getAttribute('aria-pressed') === 'false'), 260); else rows.forEach((r) => put(r, true)); } else rows.forEach((r) => put(r, false)); });
  rows.forEach((r) => r.addEventListener('click', () => { hand = true; clearTimeout(t); const on = r.getAttribute('aria-pressed') !== 'true'; put(r, on, on); seg(); }));
  if (FX) { rows.forEach((r) => put(r, false)); seg(); once($('.co-pp', ed), () => { t = setTimeout(() => { if (!hand) run(0); }, 700); }, '-30% 0px'); }
}
const wall = $('[data-wall]'); if (wall && FX) near(wall, (v) => wall.classList.toggle('run', v), '0px');
const kinds = $('[data-kinds]');
if (kinds) {
  const bs = $$('.co-kl button', kinds), ps = $$('.co-ki', kinds), hl = $('.co-kh', kinds), go = (k) => { bs.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); ps.forEach((p, i) => { p.classList.toggle('on', i === k); p.inert = i !== k; }); hl.style.transform = `translateY(${k * 100}%)`; };
  bs.forEach((b, i) => { b.addEventListener('click', () => go(i)); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + bs.length) % bs.length; go(n); bs[n].focus(); } }); }); go(0);
}
const out = $('[data-out]');
if (out && FX) {
  const bl = $$('.co-b', out), li = $$('.co-ol li', out), page = $('.co-op', out), hd = $('.hd'), wide = matchMedia('(min-width:1001px) and (min-height:740px)'); let last = -1;
  const set = (n) => { if (n === last) return; last = n; bl.forEach((b, i) => b.classList.toggle('off', i >= n)); li.forEach((x, i) => x.classList.toggle('on', i < n)); };
  loop(out, () => { if (wide.matches) { const r = out.getBoundingClientRect(), p = clamp((hd.offsetHeight - r.top) / (r.height - innerHeight + hd.offsetHeight)); set(Math.min(4, Math.floor(p * 5.2))); } else { const r = page.getBoundingClientRect(); set(Math.round(clamp((innerHeight * .74 - r.top) / (r.height * .8)) * 4)); } });
  set(0);
}
