// /services/content-writing: the gold line. It leaves the pen, runs to the sheet, strikes six old lines, and draws the plan. Everything it does is also there without it.
import { FX, PHONE, $, $$, clamp, near, loop, tabs, pinned } from './site.js?v=f568fe79';

/** a path that is drawn as far as you say: ink(path)(d) sets its shape, .to(0..1) its length */
const ink = (p) => { let L = 1; return { set(d) { p.setAttribute('d', d); L = Math.max(1, p.getTotalLength()); p.style.strokeDasharray = L; }, to(k) { p.style.strokeDashoffset = L * (1 - clamp(k)); } }; };
const seen = (el, fn, m = '0px 0px -22% 0px') => { const o = near(el, (v) => { if (v) { o.disconnect(); fn(); } }, m); };

// ---- 1 the pen: the line runs on under the question and leaves the scene at the left margin. The three questions are written once
const h = $('.co-h'), stage = $('.co-w__pin'), mx = () => Math.max(13, $('.co-w .wrap').getBoundingClientRect().left * (PHONE.matches ? .5 : .42));
{ const q = $('.co-h__q', h), ls = $$('li', q), line = ink($('.co-h__s path', h)); let ready = 0;
  const shape = () => { const r = h.getBoundingClientRect(), b = q.getBoundingClientRect(), x = mx(), H = r.height, ph = PHONE.matches; const x0 = ph ? r.width * .137 : b.right + 14, y0 = ph ? H - parseFloat(getComputedStyle(h).getPropertyValue('--ob')) * r.width / 100 - r.width * 14 / 9 * .188 : b.bottom - r.top - 14, w = b.width;
    line.set(ph ? `M${x0} ${y0}C${x0 - r.width * .05} ${y0 + 5} ${x} ${y0 + 8} ${x * .8} ${y0 + 44}S${x * .7} ${H - 60} ${x * .8} ${H + 44}` : `M${x0} ${y0}C${x0 - 46} ${y0 + 20} ${x0 - w * .5} ${y0 + 13} ${x0 - w * .8} ${y0 + 20}S${x + 40} ${y0 + 12} ${x + 8} ${y0 + 54}S${x} ${H - 20} ${x} ${H + 2}`); };
  shape(); new ResizeObserver(shape).observe(h); addEventListener('load', shape);
  if (FX) { let t0 = 0; loop(h, (t) => { t0 ||= t; const s = clamp(-h.getBoundingClientRect().top / (innerHeight * .32)), k = clamp((t - t0 - 700) / 1500), e = k * k * (3 - 2 * k); line.to(.62 * e + s * .5); });
    let i = 0; const next = () => { if (++i > 3) return; ls.forEach((l, j) => l.classList.toggle('on', j === i % 3)); setTimeout(next, 3600); }; setTimeout(next, 4200); }
}

// ---- 2 the sheet. Wide screens: scrolling edits it line by line while it stands still. Phones: each line is edited as you reach it. A tap or the two words take over
const ed = $('[data-ed]');
{ const rows = $$('.co-r', ed), tb = $('.co-w__b', ed), bs = $$('.seg button', tb), box = $('.co-w__l', ed), line = ink($('.co-w__s path', ed)), wide = matchMedia('(min-width:1101px) and (min-height:690px)'); let hand = false, mute = false;
  const on = (r) => r.classList.contains('on'), put = (r, v) => { if (on(r) === v) return; r.classList.toggle('on', v); r.setAttribute('aria-pressed', v); };
  const sw = tabs(tb), seg = () => { const k = rows.some(on) ? 1 : 0; if (bs[k].getAttribute('aria-pressed') !== 'true') { mute = true; sw.go(k); mute = false; } };
  tb.addEventListener('tab', (e) => { if (mute) return; hand = true; rows.forEach((r, i) => setTimeout(() => put(r, !!e.detail), FX ? i * 130 : 0)); });
  rows.forEach((r) => r.addEventListener('click', () => { hand = true; put(r, !on(r)); seg(); }));
  const shape = () => { const s = stage.getBoundingClientRect(), p = $('.co-w__p', ed).getBoundingClientRect(), f = rows[0].getBoundingClientRect(), g = $('.co-w__h', ed).getBoundingClientRect(), x = mx(), H = s.height, L = p.left - s.left, y1 = f.top - s.top + f.height * .3, by = Math.min(H - 70, Math.max(g.bottom - s.top + 90, H * .8)), m = (x + L) / 2, u = L - 22;
    line.set(`M${x} -2V${by - 130}C${x} ${by - 20} ${x + 46} ${by + 16} ${m - 34} ${by}C${m + 40} ${by - 22} ${m + 46} ${by - 96} ${m + 6} ${by - 92}C${m - 34} ${by - 86} ${m - 20} ${by + 6} ${m + 50} ${by}C${u - 30} ${by - 8} ${u} ${by - 90} ${u} ${by - 170}V${y1 + 60}C${u} ${y1 + 14} ${u + 8} ${y1} ${L + 34} ${y1}`); };
  shape(); new ResizeObserver(shape).observe(stage); addEventListener('load', shape);
  if (FX) {
    rows.forEach((r) => put(r, false)); seg();
    pinned(ed, (x) => { if (!wide.matches) return; const r = ed.getBoundingClientRect(), a = clamp(1 - r.top / (innerHeight * .55)); line.to(a * .5 + clamp(x / .1) * .5); if (hand) return; const n = Math.floor(clamp((x - .06) / .72) * 6.02); rows.forEach((o, i) => put(o, i < n)); seg(); });
    loop(box, () => { if (wide.matches || hand) return; let c = 0; rows.forEach((r) => { if (!on(r) && r.getBoundingClientRect().top < innerHeight * .6) { put(r, true); c = 1; } }); if (c) seg(); });
  }
}

// ---- 3, 5, 6, 9 strikes, underlines and ties are drawn when you get there
$$('[data-ink]').forEach((e) => (FX ? seen(e, () => e.classList.add('in')) : e.classList.add('in')));

// ---- 4 the plan: the gold line goes as far as you have scrolled
{ const s = $('[data-draw]'), box = $('.co-m__g', s), ps = $$('path.g', s).map((p) => { const L = p.getTotalLength(); return [p, L, p.closest('.co-m__v') ? 1 : 0]; });
  if (FX) loop(box, () => { const r = box.getBoundingClientRect(), H = innerHeight, k = PHONE.matches || innerWidth < 901 ? clamp((H * .62 - r.top) / r.height) : clamp((H * .9 - r.top) / (H * .72)); for (const [p, L] of ps) { p.style.strokeDasharray = `${L} ${L}`; p.style.strokeDashoffset = L * (1 - (.12 + k * .88)); } }); }
