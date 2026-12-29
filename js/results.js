// /results: the walk past six websites, the index with the website beside the line you are on, the light that spreads to three and six miles.
import { FX, PHONE, $, $$, clamp, near, once, loop, pinned, progress } from './site.js?v=f568fe79';

// ---- 1 the walk. x runs from 0 (the still) to 6 (the last website). The scroll chooses the stop, the way between two stops runs by itself in half a second:
// so wherever you hold still, one website and its name stand in front of you. Inside a stop the page keeps coming a little closer with the scroll
{ const s = $('[data-wk]'), h = $('.wk__h', s), cs = $$('.wk__c', s), N = cs.length, parts = cs.map((c) => [$('.wk__p', c), $('.wk__p .u-w .pane', c), $('.wk__w', c)]);
  const G0 = .085, stop = (g) => { if (g < G0) return [0, g / G0]; const f = Math.min(N - 1e-6, (g - G0) / (1 - G0) * N), i = Math.floor(f); return [i + 1, f - i]; };
  const put = (x) => { const w = innerWidth, A = w * .215;
    h.style.setProperty('--ho', clamp(1.16 - x * 3.4)); h.style.setProperty('--hy', -x * 60 + 'px'); h.style.setProperty('--so', clamp(1.05 - x * 1.7)); h.style.setProperty('--ss', 1 + x * .42); h.classList.toggle('off', x > .62);
    cs.forEach((c, i) => { const d = i + 1 - x, [box, p, t] = parts[i], sd = i % 2 ? -1 : 1, hide = d > 3 || d < -1; box.style.visibility = hide ? 'hidden' : 'visible'; const on = Math.abs(d) < .3; if (c.classList.contains('on') !== on) { c.classList.toggle('on', on); t.inert = !on; } if (hide) { t.style.opacity = 0; return; }
      const k = d >= 0 ? 1 / (1 + 2.3 * d) : 1 + -d * 1.5, X = d >= 0 ? sd * A * k ** 1.6 : sd * (A + -d * w * .62), o = d >= 0 ? clamp(2.7 - d) * clamp((x - .1) * 2.8) : clamp(1.45 + d * 2.7), Y = d >= 0 ? (1 - k) * -innerHeight * .035 : -d * innerHeight * .1;
      box.style.transform = `translate(-50%,-50%) translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) scale(${k.toFixed(4)})`; box.style.opacity = o.toFixed(3); box.style.zIndex = 20 - Math.round(d * 3); box.style.setProperty('--pool', clamp(1 - Math.abs(d)).toFixed(2)); p.style.transform = `rotateY(${(-sd * (11 + clamp(-d) * 34 + clamp(d) * 10)).toFixed(2)}deg)`; p.style.setProperty('--in', clamp(1 - d, 0, 1.6).toFixed(3)); p.style.setProperty('--fog', clamp((d - .2) * .5, 0, .84).toFixed(3));
      t.style.opacity = clamp((.5 - Math.abs(d)) * 4.6).toFixed(3); t.style.transform = `translateY(calc(-50% + ${(d * 70).toFixed(1)}px))`; }); };
  let x = -1, v = 0, e = 0, t0 = 0;
  if (FX) pinned(s, (g, t) => { if (PHONE.matches) return; const [i, f] = stop(g), go = i ? i - .06 + f * .08 : f * .05, dt = clamp((t - t0) / 1000, 0, .12); t0 = t; if (x < 0) x = go; e = go; for (let k = 0; k < 10; k++) { v += (92 * (e - x) - 19.2 * v) * dt / 10; x += v * dt / 10; } if (Math.abs(e - x) < .0004 && Math.abs(v) < .002) { x = e; v = 0; } put(x); }, { ease: .4 });
  // all six are here before you set out: no page may arrive empty
  if (FX && !PHONE.matches) addEventListener('load', () => $$('.u-w img', s).forEach((i) => (i.loading = 'eager')));
  // upright screens: each one turns towards you as it comes up
  if (FX) cs.forEach((c) => { const p = $('.wk__p', c); loop(c, () => { if (!PHONE.matches) return; const r = c.getBoundingClientRect(), v = clamp((r.top + r.height * .4 - innerHeight * .46) / (innerHeight * .5)); p.style.setProperty('--far', (v * v).toFixed(3)); }); });
  PHONE.addEventListener('change', () => { cs.forEach((c, i) => { for (const e of parts[i]) e.removeAttribute('style'); parts[i][2].inert = false; }); });
}

// ---- 2 the index
{ const s = $('[data-ix]'), ul = $('.ix__l', s), li = $$('.ix__l>li[data-k]', s), st = $('[data-stage]', s), tp = new Map($$('template[data-k]', s).map((t) => [t.dataset.k, t])), WIDE = matchMedia('(min-width:1000px)'), made = new Map(), nEl = $('[data-n]', s), ofEl = $('[data-of]', s), qEl = $('.ix__k [data-q]', s), cap = $('[data-cap]', s); let cur = null, own = false;
  const ds = li.map((l) => $('details', l)), list = () => li.filter((l) => !l.hidden);
  const make = (k) => { if (made.has(k)) return made.get(k); const n = tp.get(k).content.firstElementChild.cloneNode(true); $$('img', n).forEach((i) => (i.loading = 'eager')); $$('li', n).forEach((x, i) => x.style.setProperty('--k', i)); st.append(n); made.set(k, n); return n; };
  // a picture may only come forward once it is decoded. Until then the one before it stays, with its own caption
  const ready = new Map(), load = (k) => { if (!ready.has(k)) { const n = make(k), im = $$('img', n); im.forEach((i) => (i.decoding = 'sync')); const p = Promise.all(im.map((i) => i.decode())).then(() => { p.ok = true; return true; }, () => { ready.delete(k); return false; }); p.ok = !im.length; ready.set(k, p); } return ready.get(k); };
  let up = null, z = 1;
  // words and pictures change places along one edge that runs down the pane: nothing lies on top of the words, and the pane is never bare
  const bring = (l, n = make(l.dataset.k)) => { const a = list(); nEl.textContent = a.indexOf(l) + 1; ofEl.textContent = a.length; qEl.textContent = $('.ix__m [data-q],.ix__m .ix__q span', l).textContent; cap.hidden = n.classList.contains('ix__w'); qEl.parentElement.style.visibility = cap.hidden ? 'hidden' : '';
    if (up === n) return; const first = !up; up = n; n.style.zIndex = ++z; if (first) n.style.transition = 'none'; void n.offsetWidth; n.classList.remove('go'); n.classList.add('on'); if (first) { void n.offsetWidth; n.style.transition = ''; } for (const o of st.children) if (o !== n && (cap.hidden || o.classList.contains('ix__w'))) o.classList.add('go'); clearTimeout(bring.t); const rest = () => { for (const o of st.children) if (o !== n) o.classList.remove('on', 'go'); }; if (FX) bring.t = setTimeout(rest, 780); else rest(); };
  // the neighbours load one after another, so the line you are on always goes first
  const ahead = async (l) => { const a = list(), i = a.indexOf(l); for (const d of [1, -1, 2, 3, -2]) { if (cur !== l) return; if (a[i + d]) await load(a[i + d].dataset.k); } };
  // the very first picture has nothing before it: until it is here, the search phrase of that client stands in its place
  const phrase = (l) => { const n = document.createElement('div'), p = document.createElement('p'), u = document.createElement('ul'), i = document.createElement('li'); n.className = 'ix__w'; p.className = 'ix__wt'; p.textContent = 'What their customers search for'; i.textContent = $('.ix__m .ix__q span', l).textContent; u.append(i); n.append(p, u); st.append(n); return n; };
  const show = (l) => { if (!l || l === cur || !WIDE.matches) return; cur?.classList.remove('on'); cur = l; l.classList.add('on'); const p = load(l.dataset.k); if (p.ok) { bring(l); ahead(l); return; } if (!up) bring(l, phrase(l)); p.then((ok) => { if (cur !== l) return; if (ok) bring(l); ahead(l); }); };
  // the line in the middle of the screen, until the pointer says otherwise
  let my = -1; ul.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || !WIDE.matches) return; my = e.clientY; own = true; ul.classList.add('has'); const l = e.target.closest('li[data-k]'); if (l) show(l); }); ul.addEventListener('pointerleave', () => { own = false; ul.classList.remove('has'); });
  ul.addEventListener('focusin', (e) => { const l = e.target.closest('li[data-k]'); if (l && e.target.matches(':focus-visible')) { own = true; show(l); } }); ul.addEventListener('focusout', () => (own = false));
  const mid = () => { if (!WIDE.matches) return; if (own && my >= 0) { const l = document.elementFromPoint(ul.getBoundingClientRect().left + 20, clamp(my, 90, innerHeight - 10))?.closest('li[data-k]'); if (l) show(l); return; } const m = innerHeight * .46; let b = null, d = 1e9; for (const l of list()) { const r = l.getBoundingClientRect(), e = r.top > m ? r.top - m : r.bottom < m ? m - r.bottom : 0; if (e < d) { d = e; b = l; } } show(b); };
  let raf = 0; addEventListener('scroll', () => { raf ||= requestAnimationFrame(() => { raf = 0; const r = s.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) mid(); }); }, { passive: true }); near(s, (v) => v && mid(), '40% 0px'); once(s, async () => { if (WIDE.matches) for (const l of list().slice(0, 4)) await load(l.dataset.k); }, '160% 0px'); WIDE.addEventListener('change', () => { cur = null; mid(); });
  // one story open at a time. The line you pressed stays where it is
  const open = (d, on = true, top = false) => { const sm = $('summary', d), y = sm.getBoundingClientRect().top; if (on) ds.forEach((x) => x !== d && (x.open = false)); d.open = on; const dy = sm.getBoundingClientRect().top - y; if (dy) scrollBy({ top: dy, behavior: 'instant' }); if (top) scrollTo({ top: sm.getBoundingClientRect().top + scrollY - 76, behavior: FX ? 'smooth' : 'auto' }); if (on) show(d.parentElement); };
  ds.forEach((d) => { d.removeAttribute('name'); $('summary', d).addEventListener('click', (e) => { e.preventDefault(); const on = !d.open; open(d, on, on && !WIDE.matches); });
    $$('[data-step]', d).forEach((b) => b.addEventListener('click', () => { const a = list(), n = a[(a.indexOf(d.parentElement) + +b.dataset.step + a.length) % a.length], t = $('details', n); open(t, true, true); $('summary', t).focus({ preventScroll: true }); })); });
  if (WIDE.matches && !location.hash) ds[0].open = false;
  // an address such as /results#raich-law opens that story
  const byHash = (how = 'smooth') => { const d = ds.find((x) => '#' + x.id === location.hash); if (!d) return; if (d.parentElement.hidden) filter('all'); ds.forEach((x) => (x.open = x === d)); requestAnimationFrame(() => { scrollTo({ top: $('summary', d).getBoundingClientRect().top + scrollY - 100, behavior: FX ? how : 'auto' }); show(d.parentElement); }); };
  addEventListener('hashchange', () => byHash()); if (location.hash) { byHash('instant'); addEventListener('load', () => setTimeout(() => byHash('instant'), 60)); }
  document.addEventListener('click', (e) => { const a = e.target.closest('main a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey) return; const d = ds.find((x) => '#' + x.id === a.getAttribute('href')); if (!d) return; e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); byHash(); $('summary', d).focus({ preventScroll: true }); });
  // by trade
  const fs = $$('[data-f]', s), say = $('[data-count]', s); function filter(f, tell) { li.forEach((l) => { l.hidden = f !== 'all' && l.dataset.g !== f; if (l.hidden) $('details', l).open = false; }); const a = list(); a.forEach((l, i) => { $('.ix__n', l).innerHTML = `<b>${i + 1}</b> of ${a.length}`; }); if (tell) say.textContent = `${a.length} clients shown`; cur?.classList.remove('on'); cur = null; if (!WIDE.matches && tell) ds[li.indexOf(a[0])].open = true; mid(); }
  $('.ix__f', s).addEventListener('tab', (e) => filter(fs[e.detail].dataset.f, true));
}

// ---- 3 the light spreads: first to three miles, then to six
{ const v = $('.sx__v'); if (FX) { v.style.setProperty('--r', 0); progress(v, (p) => v.style.setProperty('--r', (p * p * (3 - 2 * p)).toFixed(3)), { from: .7, to: .1 }); } }
