// Homepage: the film's own switch, the instrument that comes apart as you scroll, services, the cascade of websites, reviews, the hundred threads.
import { FX, PHONE, $, $$, clamp, near, loop, auto, split, tabs } from './site.js?v=bb869d2e';
import { film, steps } from './seq.js?v=bb869d2e';

// ---- 1 the film can be stopped
{ const v = $('.hm video'), b = $('.hm__p'); if (v && b) { let held = false; const say = () => { b.innerHTML = held ? "<svg class=\"ic\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-s\"><path d=\"M11 6.800v18.400L25.600 16z\"/></g></svg>" : "<svg class=\"ic\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M11.500 7v18M20.500 7v18\"/></svg>"; b.setAttribute('aria-label', held ? 'Play the film' : 'Pause the film'); }; v.addEventListener('playing', () => { b.hidden = false; if (held) v.pause(); }); b.addEventListener('click', () => { held = !held; say(); held ? v.pause() : v.play().catch(() => {}); }); } }

// ---- 2 one search, three places. First the row of three glasses; then the film holds still at each one while the chapter that belongs to it is open; at the end all three stand in one lens
{ const s = $('.pf'), cs = $$('.pf__c', s), bs = $$('.pf__c button', s), H = { l: [0, 13, 31, 49, 63].map((n) => n / 63), p: [0, 11, 26, 40, 51].map((n) => n / 51) }, W = [.04, .16, .36, .48, .64, .76, .9], CUT = [.42, .7]; let k = -1;
  const show = (i) => { if (i === k) return; k = i; cs.forEach((c, j) => { c.classList.toggle('on', j === i); bs[j].toggleAttribute('aria-current', j === i); if (j === i) bs[j].setAttribute('aria-current', 'step'); }); };
  // wide screens: the pinned scene decides. Upright screens: the chapter that comes up from below does
  const L = H.l, wide = steps([[0, W[0], 0, 0], [W[0], W[1], 0, L[1]], [W[1], W[2], L[1], L[1]], [W[2], W[3], L[1], L[2]], [W[3], W[4], L[2], L[2]], [W[4], W[5], L[2], L[3]], [W[5], W[6], L[3], L[3]], [W[6], 1, L[3], 1]]);
  const list = $('.pf__l', s), tall = () => { const edge = $('.pf__v', s).getBoundingClientRect().bottom, from = innerHeight * .92, to = edge + 30, P = H.p; let f = 0; cs.forEach((c, i) => { const t = clamp((from - c.getBoundingClientRect().top) / Math.max(120, from - to)); if (t > 0) f = P[i] + (P[i + 1] - P[i]) * (t * t * (3 - 2 * t)); if (t > .45) show(i); }); const q = list.getBoundingClientRect(), z = q.bottom, cut = edge - 70 - q.top; list.style.clipPath = cut > 0 ? `inset(${cut.toFixed()}px -40px -40px)` : ''; /* what has gone behind the glass must not come out again above it */ const t = clamp((innerHeight * .98 - z) / (innerHeight * .2)); return t > 0 ? P[3] + (1 - P[3]) * (t * t * (3 - 2 * t)) : f; };
  film(s, { name: 'places', l: 64, p: 52, map: (x) => (PHONE.matches ? tall() : wide(x)), on: (x) => { if (PHONE.matches) return; if (list.style.clipPath) list.style.clipPath = ''; const i = x < CUT[0] ? 0 : x < CUT[1] ? 1 : 2; show(i); cs.forEach((c, j) => c.style.setProperty('--p', clamp((x - [W[0], CUT[0], CUT[1]][j]) / [CUT[0] - W[0], CUT[1] - CUT[0], .97 - CUT[1]][j]).toFixed(3))); } });
  bs.forEach((b, i) => b.addEventListener('click', () => { if (!FX || PHONE.matches) return; const r = s.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + [.26, .56, .83][i] * (r.height - innerHeight), behavior: 'smooth' }); }));
}

// ---- 4 services
{ const s = $('[data-sv]'), as = $$('.sv__r a', s), vs = $$('.sv__v>*', s), bs = $$('.sv__n button', s), tr = $('.sv__r', s), nav = $('.sv__n', s), hl = document.createElement('i'); hl.className = 'sv__hl'; nav.append(hl); let k = 0;
  const show = (i) => { if (i === k) return; k = i; as.forEach((a, j) => a.classList.toggle('on', j === i)); vs.forEach((v, j) => v.classList.toggle('on', j === i)); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); nav.style.setProperty('--k', i); };
  as.forEach((a, i) => { a.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(i)); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { show(i); if (PHONE.matches) tr.scrollTo({ left: i * tr.clientWidth, behavior: 'instant' }); } }); });
  bs.forEach((b, i) => b.addEventListener('click', () => { tr.scrollTo({ left: i * tr.clientWidth, behavior: FX ? 'smooth' : 'auto' }); show(i); }));
  let hold = 0; tr.addEventListener('scroll', () => { if (!PHONE.matches) return; const i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)); clearTimeout(hold); hold = setTimeout(() => show(clamp(i, 0, as.length - 1)), 40); }, { passive: true });
  // wide screens: the picture also follows what you scroll past, until you point at something yourself
  if (FX && !PHONE.matches) { let own = false; s.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && e.target.closest('.sv__r')) own = true; }, { passive: true }); const a = auto(s, () => { if (!own) show((k + 1) % as.length); }, 3600); s.addEventListener('pointerleave', () => (own = false)); }
}

// ---- 5 the cascade: twelve websites one behind the other. They come forward by themselves; drag, keys and the two words do it too
{ const s = $('.cw'), st = $('[data-cw]', s), cs = $$('.cw__c', st), ds = $$('.cw__i', s), num = $('.cw__t b', s), n = cs.length; let x = 0, to = 0, k = 0, drag = null, dirty = true, vis = false;
  const mod = (a) => ((a % n) + n) % n;
  const place = () => { for (let i = 0; i < n; i++) { let d = mod(i - x + 2) - 2; const c = cs[i], back = d >= 0; const o = d < -1 ? 0 : d < 0 ? 1 + d : d > 7 ? 0 : clamp(7.6 - d); c.style.visibility = o <= .01 ? 'hidden' : ''; if (o <= .01) continue; const dd = back ? d : d * 3.1; c.style.setProperty('--d', dd.toFixed(4)); c.style.setProperty('--o', o.toFixed(3)); c.style.setProperty('--s', back ? clamp(d * .16, 0, .78).toFixed(3) : 0); c.style.zIndex = Math.round(100 - d * 10); } };
  const show = (i) => { i = mod(i); if (i === k && ds[i].classList.contains('on')) return; k = i; cs.forEach((c, j) => { c.classList.toggle('on', j === i); }); ds.forEach((d, j) => { d.classList.toggle('on', j === i); d.inert = j !== i; }); num.textContent = i + 1; run(); };
  const run = () => cs.forEach((c, j) => $$('.pane', c).forEach((p) => p.classList.toggle('run', FX && vis && j === k)));
  const go = (d) => { to = Math.round(to) + d; show(to); dirty = true; if (!FX) { x = to; place(); } };
  place(); ds.forEach((d, j) => (d.inert = j !== 0)); near(st, (v) => { vis = v; run(); }, '0px 0px -10% 0px');
  loop(st, () => { const d = to - x; if (!dirty && !drag && Math.abs(d) < .0006) return; x += d * (drag ? .3 : .085); if (Math.abs(to - x) < .0006) { x = to; dirty = false; } place(); });
  const a = auto(st, () => go(1), 4800); $$('[data-step]', s).forEach((b) => b.addEventListener('click', () => { go(+b.dataset.step); a.reset?.(); }));
  st.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(d); } });
  st.addEventListener('pointerdown', (e) => { if (e.button) return; drag = { x: e.clientX, y: e.clientY, s: to, t: performance.now(), m: 0, id: e.pointerId }; });
  addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; drag.m = Math.max(drag.m, Math.abs(dx)); if (drag.m > 8) { if (!st.hasPointerCapture?.(drag.id)) try { st.setPointerCapture(drag.id); } catch {} to = drag.s - dx / (innerWidth * (PHONE.matches ? .42 : .22)); show(Math.round(to)); dirty = true; } });
  const up = (e) => { if (!drag) return; const { m, s: s0, x: x0, t } = drag, dx = (e.clientX ?? x0) - x0, fast = Math.abs(dx) > 24 && performance.now() - t < 320; drag = null; if (m <= 8) { const c = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY)?.closest('.cw__c'); if (c) { const d = mod(cs.indexOf(c) - Math.round(to) + 2) - 2; if (d) go(d); } return; } to = fast ? s0 - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / (innerWidth * .42))) : Math.round(to); show(to); dirty = true; a.reset?.(); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); st.addEventListener('dragstart', (e) => e.preventDefault());
}

// ---- 6 reviews: the words light up as you would read them
{ const s = $('[data-rw]'), qs = $$('blockquote', s), bs = $$('.rw__w button', s); let k = 0; if (FX) qs.forEach((q) => split($('p', q)));
  const go = (i) => { k = (i + qs.length) % qs.length; qs.forEach((q, j) => { q.classList.toggle('on', j === k); q.inert = j !== k; }); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === k)); }; qs.forEach((q, j) => (q.inert = j !== 0));
  const a = auto(s, () => go(k + 1), 7600); bs.forEach((b, i) => b.addEventListener('click', () => { go(i); a.reset?.(); })); $$('[data-step]', s).forEach((b) => b.addEventListener('click', () => { go(k + +b.dataset.step); a.reset?.(); }));
  let x0 = null; const q = $('.rw__q', s); q.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true }); q.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - (x0 ?? 0); if (x0 !== null && Math.abs(d) > 46) { go(k + (d < 0 ? 1 : -1)); a.reset?.(); } x0 = null; });
}

// ---- 7 a hundred threads: each is one key phrase. The gold ones pass through the ring, onto page one; the others drift by behind it
{ const s = $('[data-gt]'), cv = $('canvas', s), c = cv.getContext('2d'), ring = $('.gt__r', s), bs = $$('.gt__d button', s), pc = $('[data-pc]', s), tx = $('[data-tx]', s), rg = $('#twn'), nn = $('[data-nn]', s), nr = $('[data-nr]', s);
  const N = 100, T = { 20: ['20%', 'of the key phrases you could rank for, on page one by day 90. Measured separately in all three places.'], 40: ['40%', 'of the key phrases you could rank for, on page one by day 180. Measured separately in all three places.'], 50: ['50%+', 'of the key phrases you could rank for, on page one by the end of the first year. Measured separately in all three places.'] };
  let lit = 50, W = 0, HH = 0, q = 1, t0 = 0, R = { x: 0, y: 0, r: 0 }, seen = false; const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  // which thread turns gold when: spread over the whole bundle, the earlier dates stay lit in the later ones
  const rank = [...Array(N).keys()].sort((a, b) => rnd(a, 9) - rnd(b, 9)), th = [...Array(N).keys()].map((i) => ({ i, o: rank.indexOf(i), v: 0, a: rnd(i, 1), b: rnd(i, 2), c: rnd(i, 3), sp: .08 + rnd(i, 4) * .1 }));
  const calc = () => { const n = +rg.value; nn.textContent = n; nr.textContent = Math.round((n * lit) / 100); rg.style.setProperty('--p', ((n - rg.min) / (rg.max - rg.min)) * 100 + '%'); rg.setAttribute('aria-valuetext', `${n} key phrases, ${nr.textContent} of them on page one`); };
  const set = (v) => { lit = v; [pc.textContent, tx.textContent] = T[v]; calc(); if (!FX) paint(0, true); };
  $$('button', s).filter((b) => b.dataset.n).forEach((b) => b.addEventListener('click', () => { set(+b.dataset.n); bs.forEach((x) => x.setAttribute('aria-pressed', x === b)); s.dispatchEvent(new CustomEvent('date')); })); rg.addEventListener('input', calc); calc();
  const size = () => { const r = cv.getBoundingClientRect(), g = ring.getBoundingClientRect(); if (!r.width) return; q = Math.min(devicePixelRatio, 1.6); W = r.width; HH = r.height; cv.width = W * q; cv.height = HH * q; R = { x: g.left - r.left + g.width / 2, y: g.top - r.top + g.height / 2, r: Math.min(g.width, g.height) / 2 }; if (!FX) paint(0, true); };
  const paint = (t, now) => { c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, HH); c.lineCap = 'round'; const tall = PHONE.matches, end = tall ? -40 : W * .53, dt = clamp((t - t0) / 16.7, .2, 5); t0 = t; const fx = tall ? R.x - R.r * 1.9 : Math.max(R.x - R.r * 2.1, W * .565), fy = R.y + R.r * .1;
    for (const pass of [0, 1]) for (const p of th) { const goal = seen && p.o < lit ? 1 : 0; if (!pass) p.v = now ? goal : p.v + clamp(goal - p.v, -.016 * dt, .013 * dt); const e = p.v * p.v * (3 - 2 * p.v), u = (p.i + .5) / N; if ((pass === 1) !== (e > .02)) continue; const w = Math.sin(t * .00035 * (1 + p.a) + p.b * 7) * 7;
      const x0 = W + 30, y0 = R.y + (u - .5) * HH * 1.5 + w, m = Math.pow(Math.abs(u - .5) * 2, .8) * Math.sign(u - .5), hx = R.x, hy = R.y + m * R.r * .72, ox = R.x - R.r * .4, oy = R.y + (u - .5) * HH * 1.16 + (u < .5 ? -1 : 1) * R.r * .5 + w;
      const mx = ox + (hx - ox) * e, my = oy + (hy - oy) * e, ex = end + (fx - end) * e, ey = R.y + (u - .5) * HH * 1.3 * (1 - e) + (fy - R.y) * e;
      c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(W * .5 + mx * .5, y0 + (my - y0) * .3, mx + R.r * .9, my - (my - y0) * .08, mx, my); c.bezierCurveTo(mx - R.r * .7, my + (ey - my) * .2, ex + (mx - ex) * .3, ey + (my - ey) * .1 * (1 - e), ex, ey);
      if (e > .02) { const g = c.createLinearGradient(x0, 0, ex, 0); g.addColorStop(0, `rgba(228,186,110,${.10 * e})`); g.addColorStop(.42, `rgba(240,206,134,${.62 * e})`); g.addColorStop(.86, `rgba(248,224,170,${.76 * e})`); g.addColorStop(1, `rgba(255,240,206,${.92 * e ** 5})`); c.globalCompositeOperation = 'lighter'; c.strokeStyle = g; c.lineWidth = .7 + p.c * .8; c.stroke(); if (FX && e > .9 && p.c > .5) { const L = W * 1.9; c.setLineDash([R.r * .3, L]); c.lineDashOffset = -((t * (.07 + p.sp * .5) + p.a * L * 2) % (L + R.r * .3)); c.strokeStyle = 'rgba(255,246,222,.85)'; c.lineWidth = 1 + p.c * .6; c.stroke(); c.setLineDash([]); } }
      else { const g = c.createLinearGradient(x0, 0, end, 0); g.addColorStop(0, 'rgba(186,146,226,.30)'); g.addColorStop(.55, 'rgba(170,126,214,.22)'); g.addColorStop(1, 'rgba(160,116,206,0)'); c.globalCompositeOperation = 'source-over'; c.strokeStyle = g; c.lineWidth = .8; c.stroke(); } }
    // where they meet
    const sum = th.reduce((a, p) => a + p.v, 0) / N; if (sum > .02) { c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(fx, fy, 0, fx, fy, R.r * .5); g.addColorStop(0, `rgba(255,238,200,${.7 * Math.min(1, sum * 2.2)})`); g.addColorStop(.16, `rgba(240,204,130,${.28 * Math.min(1, sum * 2.2)})`); g.addColorStop(1, 'rgba(240,204,130,0)'); c.fillStyle = g; c.fillRect(fx - R.r, fy - R.r, R.r * 2, R.r * 2); } };
  size(); new ResizeObserver(size).observe(cv); ring.addEventListener('load', size); near(s, (v) => { if (v) seen = true; if (!FX) paint(0, true); }, '0px 0px -28% 0px'); if (FX) loop(cv, (t) => paint(t)); else { seen = true; paint(0, true); }
  const seg = $('.gt__d', s), w = document.createElement('div'); seg.before(w); w.append(seg); tabs(w);
}
