// /first-page-seo-guarantee: the terms and their meanings, the picture uncovered by light, a hundred strokes, the one gold line, the gap in the bill, the searches, the rings, the multiplication
import { FX, PHONE, $, $$, clamp, near, loop, progress, tabs } from './site.js?v=bb869d2e';

// ---- a statement is fully lit as soon as all of it can be read
const LIT = 1.45; if (FX) $$('[data-fx=light]').forEach((h) => h.style.setProperty('--n', ($$('.w>span', h).length + 1) * LIT));

// ---- the promise: a fine line leads from the term that is lit to its meaning in the margin
{ const s = $('[data-what]'), p = $('.gw__s', s), ks = $$('.gw__k', s), m = $('.gw__m', s), ms = $$('li', m); let k = -1, own = false;
  const go = (i) => { if (i === k) return; k = i; if (!PHONE.matches) ks.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); ms.forEach((x, j) => x.classList.toggle('on', j === i)); };
  const plainOnPhone = () => ks.forEach((b, i) => { if (PHONE.matches) ['role', 'tabindex', 'aria-pressed', 'aria-describedby'].forEach((a) => b.removeAttribute(a)); else if (!b.hasAttribute('role')) { b.setAttribute('role', 'button'); b.tabIndex = 0; b.setAttribute('aria-pressed', i === k); b.setAttribute('aria-describedby', 'gw-' + i); } }); // there the meanings stand open: nothing to press
  const lay = () => { m.classList.toggle('live', !PHONE.matches); plainOnPhone(); if (PHONE.matches) return; const g = m.getBoundingClientRect(), ws = $$('.w', p).length ? $$('.w', p) : [p], y = []; ks.forEach((b, i) => { const l = [...b.getClientRects()].filter((r) => r.width > 4), r = l[0], c = r.top + r.height * .5, end = Math.max(...ws.map((w) => w.getBoundingClientRect()).filter((w) => w.top < c && w.bottom > c).map((w) => w.right)); const at = c - g.top - 15; y[i] = Math.max(at, i ? y[i - 1] + ms[i - 1].offsetHeight + 16 : 0); ms[i].style.setProperty('--y', y[i] + 'px'); ms[i].style.setProperty('--x', (y[i] - at > 12 ? 0 : Math.max(0, g.left - end - 34)) + 'px'); }); m.style.minHeight = y[2] + ms[2].offsetHeight + 'px'; };
  lay(); const ro = new ResizeObserver(lay); [p, ...ms].forEach((x) => ro.observe(x)); document.fonts.ready.then(lay); PHONE.addEventListener('change', lay); go(0);
  ks.forEach((b, i) => { const pick = () => { own = true; go(i); }; b.addEventListener('click', pick); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } }); b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && pick()); });
  if (FX) { const at = ks.map((b) => { const w = $$('.w>span', b); return w.length ? +w[w.length - 1].style.getPropertyValue('--k') : 0; }), n = ($$('.w', p).length + 1) * LIT; progress(p, (x) => { if (own) return; let i = 0; at.forEach((a, j) => { if (x * n > a) i = j; }); go(i); }); }
}

// ---- three moments: the next picture is uncovered by an edge of light
{ const g = $('[data-places]'), as = $$('.gp__a', g), bs = $$('.gp__w button', g); let k = 0;
  const mark = () => { const r = bs[k].getBoundingClientRect(), a = $('.gp__h', g).getBoundingClientRect(); g.style.setProperty('--hx', r.left - a.left + 'px'); g.style.setProperty('--hw', r.width + 'px'); };
  const go = (i) => { if (i === k) return; as.forEach((a, j) => { a.classList.toggle('was', j === k); a.classList.toggle('on', j === i); }); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); k = i; mark(); if (FX) { g.classList.remove('go'); void g.offsetWidth; g.classList.add('go'); } };
  bs.forEach((b, i) => { b.addEventListener('click', () => go(i)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + 3) % 3; go(n); bs[n].focus(); } }); });
  new ResizeObserver(mark).observe(g); document.fonts.ready.then(mark); mark(); const hs = $$('.gp__w', g), ph = () => hs.forEach((h, i) => h.replaceChildren(PHONE.matches ? bs[i].textContent : bs[i])); ph(); PHONE.addEventListener('change', () => { ph(); mark(); }); // on phones all three stand open: plain headings
}

// ---- a hundred strokes: the place on the scale is the share, the date belongs to it
{ const s = $('#schedule'), f = $('.gt__f', s), c = $('.gt__c', s), st = $$('i', c), r = $('.gt__r', s), num = $('[data-num]', s), say = $('[data-say]', s), per = $('[data-per]', s), ds = $$('[data-d]', s), D = [[0, 1], [20, 90], [40, 180], [50, 365]]; let size = 100, pos = 50, was = 50, raf = 0;
  const show = () => {
    const m = D.findLastIndex(([p]) => pos >= p), n = D[m][0], nx = D[m + 1], day = Math.round(nx ? D[m][1] + ((pos - n) / (nx[0] - n)) * (nx[1] - D[m][1]) : D[m][1]);
    st.forEach((x, i) => { const on = i < n, w = !on && i < pos; x.style.setProperty('--dl', on && i >= was ? (i - was) * 14 + 'ms' : '0ms'); x.classList.toggle('on', on); x.classList.toggle('wk', w); w ? x.style.setProperty('--s', (PHONE.matches ? .3 : .42) + clamp((pos - i) / 8) * .14) : x.style.removeProperty('--s'); }); was = n;
    num.textContent = m ? (n * size) / 100 + (m === 3 ? '+' : '') : 'Day ' + day; f.classList.toggle('early', !m);
    say.textContent = m ? `${m === 3 ? '' : 'or more '}of ${size} on the first page of Google ${['', 'by day 90', 'by day 180', 'by the end of the first year'][m]}, in each of the three places.` : 'The work is under way. The first date is day 90.';
    per.textContent = size === 100 ? 'one phrase' : size / 100 + ' phrases'; r.value = pos; c.style.setProperty('--pos', pos + '%'); c.style.setProperty('--n', n); r.style.setProperty('--k', pos * 2 + '%'); r.setAttribute('aria-valuetext', m ? `Day ${day}: ${m === 3 ? '' : 'at least '}${num.textContent} of ${size}` : `Day ${day}, before the first date`); ds.forEach((b, i) => b.setAttribute('aria-pressed', i === m - 1));
  };
  const glide = (to) => { cancelAnimationFrame(raf); if (!FX) { pos = to; show(); return; } const a = pos, t0 = performance.now(), go = (t) => { const x = clamp((t - t0) / 700); pos = a + (to - a) * (1 - (1 - x) ** 3); if (x === 1) pos = to; show(); if (x < 1) raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); };
  r.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); cancelAnimationFrame(raf); pos = clamp(Math.round(pos) + d, 0, 50); show(); } });
  r.addEventListener('input', () => { cancelAnimationFrame(raf); pos = +r.value; show(); }); ds.forEach((b) => b.addEventListener('click', () => glide(+b.dataset.d))); $('.gt__z', s).addEventListener('tab', (e) => { size = [100, 200, 500][e.detail]; show(); }); show();
  // the strokes rise once, date by date, when you reach them
  if (FX) { f.classList.add('off'); const o = near(c, (on) => { if (!on) return; o.disconnect(); st.forEach((x, i) => x.style.setProperty('--dl', (i < 20 ? i * 12 : i < 40 ? 420 + (i - 20) * 12 : 840 + (i - 40) * 14) + 'ms')); f.classList.remove('off'); }, '0px 0px -34% 0px'); }
}

// ---- one gold line: it leaves the strokes, crosses to the next chapter and splits into work and billing
{ const g = $('[data-line]'), sv = $('.gy__p', g), t = $$('.gy__t', sv), a = $$('.gy__a', sv), h = $('circle', sv), c = $('.gt__c', g), b = $('#billing'), w = $('.gb__l--w', g), l = $('.gb__l--b', g); let L = 1, F = 1, keys = [[0, 0], [1, 1]], x = -1, box = '';
  const lay = () => {
    const G = g.getBoundingClientRect(), W = G.width, y = (e, k = 'top') => e.getBoundingClientRect()[k] - G.top, X = (e) => e.getBoundingClientRect().left - G.left, now = [W, G.height, y(b), y(w)].map(Math.round).join(); if (now === box || !W) return; box = now; let d, f1, f2;
    if (PHONE.matches) { const xr = W - 1, y0 = y(c, 'bottom') + 36, xw = Math.round(X(w)) + .5, xb = Math.round(X(l)), y1 = y(w), R = Math.min(74, xr - xw - 4), ys = y1 - 66; d = `M${xr} ${y0} V${ys - R} A${R} ${R} 0 0 1 ${xr - R} ${ys} H${xr - R - .1}`; f1 = `M${xr - R} ${ys} C${xw} ${ys} ${xw} ${ys + 34} ${xw} ${y1}`; f2 = `M${xr - R} ${ys} H${xb + 60} C${xb} ${ys} ${xb} ${ys + 34} ${xb} ${y1}`; keys = [[y0, 0], [ys + 30, .8], [ys + 110, 2]]; }
    else { const yb = y(c, 'bottom'), xr = W - Math.max(16, W * .02), xl = Math.max(16, W * .02), yg = y(b) + 30, yw = y(w), yl = y(l), ym = (yw + yl) / 2, xs = X(w), R = Math.min(96, W * .064, (yg - yb) / 2), q = (xs - xl - R) * .55; d = `M${W * .8} ${yb} H${xr - R} A${R} ${R} 0 0 1 ${xr} ${yb + R} V${yg - R} A${R} ${R} 0 0 1 ${xr - R} ${yg} H${xl + R} A${R} ${R} 0 0 0 ${xl} ${yg + R} V${ym - R} A${R} ${R} 0 0 0 ${xl + R} ${ym}`; f1 = `M${xl + R} ${ym} C${xl + R + q} ${ym} ${xs - q} ${yw} ${xs} ${yw}`; f2 = `M${xl + R} ${ym} C${xl + R + q} ${ym} ${xs - q} ${yl} ${xs} ${yl}`; keys = [[yb + 40, 0], [yg - 10, .24], [yg + 170, .78], [ym + 4, 1], [ym + 50, 2]]; }
    [t, a].forEach((q) => [d, f1, f2].forEach((v, i) => q[i].setAttribute('d', v))); L = a[0].getTotalLength(); F = Math.max(a[1].getTotalLength(), a[2].getTotalLength()); a[0].style.strokeDasharray = L + 2; a[1].style.strokeDasharray = a[2].style.strokeDasharray = F + 2; a.forEach((p) => (p.style.opacity = 1)); x < 0 || put();
  };
  const put = () => { const m = clamp(x), f = clamp(x - 1); a[0].style.strokeDashoffset = (L + 2) * (1 - m); a[1].style.strokeDashoffset = a[2].style.strokeDashoffset = (F + 2) * (1 - f); const run = x > .004 && x < 1; h.style.opacity = run ? 1 : 0; if (run) { const p = a[0].getPointAtLength(L * m); h.setAttribute('cx', p.x); h.setAttribute('cy', p.y); } };
  lay(); if (!FX) { x = 2; put(); } new ResizeObserver(lay).observe(g); document.fonts.ready.then(lay);
  if (FX) loop(g, () => { const y = innerHeight * .74 - g.getBoundingClientRect().top; let to = keys[keys.length - 1][1]; for (let i = 0; i < keys.length; i++) if (y < keys[i][0]) { const p = keys[i - 1]; to = i ? p[1] + ((y - p[0]) / (keys[i][0] - p[0])) * (keys[i][1] - p[1]) : 0; break; } if (x < 0) x = 0; const d = to - x; if (Math.abs(d) < .0004) return; x += d * .11; put(); });
}

// ---- work and billing: a date is missed, the bill stops, the work does not
{ const s = $('[data-lanes]'), r = $('#gb-g', s), out = $('[data-out]', s), nx = $('[data-nx]', s), ill = $('[data-ill]', s), t = $('.gb__t', s); let miss = true, g = 45;
  const put = () => { s.style.setProperty('--g', g); s.classList.toggle('hit', !miss); r.disabled = !miss; r.style.setProperty('--k', ((g - 15) / 60) * 100 + '%'); $('[data-g]', s).textContent = g; nx.textContent = 180 + (miss ? g : 0); ill.hidden = !miss; r.setAttribute('aria-valuetext', `${g} days late`); out.innerHTML = miss ? `You are not billed for those <b>${g} days</b> of work. The next date moves from day 180 to <b>day&nbsp;${180 + g}</b>.` : 'Your share is at the milestone in each of the three places. The work goes on, and billing runs as set out in your&nbsp;agreement.'; };
  tabs(t); t.addEventListener('tab', (e) => { miss = e.detail === 1; put(); }); r.addEventListener('input', () => { g = +r.value; put(); }); put();
}

// ---- the searches: the website belongs to the line you are on
{ const s = $('[data-clients]'), as = $$('.gc__l a', s), vs = $$('.gc__v>*', s); let k = 0, own = 0, vis = false; const wide = () => !PHONE.matches;
  const run = () => vs.forEach((v, j) => $('.pane', v).classList.toggle('run', FX && vis && j === k)), go = (i) => { if (i === k) return; k = i; as.forEach((a, j) => a.classList.toggle('on', j === i)); vs.forEach((v, j) => v.classList.toggle('on', j === i)); run(); };
  as.forEach((a, i) => { a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { own = 1; go(i); } }); a.addEventListener('focus', () => { own = 1; go(i); }); }); $('.gc__l', s).addEventListener('pointerleave', () => (own = 0));
  near(s, (v) => { vis = v; run(); }, '0px'); if (FX) { let y0 = -1; loop(s, () => { if (!wide() || scrollY === y0) return; if (y0 >= 0 && own) { y0 = scrollY; return; } y0 = scrollY; const f = as[0].getBoundingClientRect(), l = as[11].getBoundingClientRect(), x = clamp((innerHeight * .8 - f.top) / Math.max(1, l.bottom - f.top + innerHeight * .24)); go(Math.min(11, Math.floor(x * 12))); }); }
}

// ---- four conditions, four rings
{ const s = $('[data-ask]'), cs = $$('input', s), rs = $$('.gq__s i', s), o = $('[data-res]', s); const put = () => { const n = cs.filter((x) => x.checked).length; cs.forEach((x, i) => rs[i].classList.toggle('in', x.checked)); s.classList.toggle('all', n === 4); o.textContent = n === 4 ? 'You meet the four conditions. Next comes the assessment, then our answer in writing.' : n ? `${n} of 4. Not sure about the rest? Ask us, and we tell you what would have to change first.` : 'These are the four conditions. The assessment comes before any promise.'; }; s.addEventListener('change', put); put(); }

// ---- services times towns
{ const s = $('[data-calc]'), v = { a: 3, b: 4 }, top = { a: 6, b: 8 }, w = { a: ['service', 'services'], b: ['town', 'towns'] }, bs = $$('[data-s]', s); const put = () => { const n = v.a * v.b; for (const k of ['a', 'b']) { $(`[data-o=${k}]`, s).textContent = v[k]; $(`[data-w=${k}]`, s).textContent = w[k][+(v[k] > 1)]; } $('[data-tot]', s).textContent = n; $('[data-w=t]', s).textContent = n > 1 ? 'pages' : 'page'; $('[data-w=u]', s).textContent = n > 1 ? 'of their own' : 'of its own'; bs.forEach((b) => b.setAttribute('aria-disabled', +b.dataset.by < 0 ? v[b.dataset.s] === 1 : v[b.dataset.s] === top[b.dataset.s])); }; bs.forEach((b) => b.addEventListener('click', () => { const k = b.dataset.s; v[k] = clamp(v[k] + +b.dataset.by, 1, top[k]); put(); })); put(); }
