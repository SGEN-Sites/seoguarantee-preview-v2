// First Page SEO Guarantee, version 2, final look: shared behaviour. Everything here is an addition: without it every page still reads, links and shows its forms.
const D = document, H = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
export const ROOT = H.dataset.root || './', FX = H.classList.contains('fx'), PHONE = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)'), HOVER = matchMedia('(hover:hover) and (pointer:fine)').matches;
export { $, $$ }; window.__ok = 1;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** run fn(on) when an element comes near / leaves the screen */
export function near(el, fn, margin = '60% 0px') { const o = new IntersectionObserver((e) => fn(e[e.length - 1].isIntersecting), { rootMargin: margin }); o.observe(el); return o; }
export function once(el, fn, margin = '120% 0px') { const o = near(el, (on) => { if (on) { o.disconnect(); fn(); } }, margin); }
/** one frame loop per scene: fn(time) runs only while its element is on screen */
export function loop(el, fn) { let on = false, id = 0; const go = (t) => { if (!on) return; fn(t); id = requestAnimationFrame(go); }; near(el, (v) => { if (v && !on) { on = true; id = requestAnimationFrame(go); } else if (!v) { on = false; cancelAnimationFrame(id); } }, '10% 0px'); }
export const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });

// ---- fonts after the first paint (kept for the visit, so they are there from the start on the next page)
if (!H.classList.contains('wf')) requestAnimationFrame(() => setTimeout(() => { Promise.all(["600 40px 'Mona X'", "400 18px 'Mona'", "italic 500 40px 'Accent'"].map((f) => D.fonts.load(f))).then(() => { H.classList.add('wf'); try { sessionStorage.wf = 1; } catch {} lines(); }); }, 20));

// ---- headlines: split into words once; the words are read as one sentence
export function split(h) {
  if (h.dataset.split) return; h.dataset.split = 1; let i = 0; const label = h.textContent.replace(/\s+/g, ' ').trim();
  const walk = (n) => { for (const c of [...n.childNodes]) { if (c.nodeType === 3) { const f = D.createDocumentFragment(); for (const p of c.data.split(/([ \t\r\n]+)/)) { if (!p) continue; if (/^[ \t\r\n]+$/.test(p)) { f.append(' '); continue; } const w = D.createElement('span'), s = D.createElement('span'); w.className = 'w'; s.textContent = p; s.style.setProperty('--i', Math.min(i++, 7)); w.append(s); f.append(w); } c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c); } };
  walk(h); const sp = $$('.w>span', h); sp.forEach((s, k) => { s.style.setProperty('--s', k < sp.length / 2 ? -1 : 1); s.style.setProperty('--k', k); }); h.style.setProperty('--n', sp.length + 1); if (/^H\d$/.test(h.tagName)) h.setAttribute('aria-label', label);
}
if (FX) $$('[data-fx]').forEach(split);
function lines() { if (FX) for (const h of $$('[data-fx=rows]')) { let y = null, l = -1; for (const w of $$('.w', h)) { if (y === null || Math.abs(w.offsetTop - y) > 6) { y = w.offsetTop; l++; } w.firstChild.style.setProperty('--l', l); } } }
lines();
const later = FX ? $$('[data-fx]:not([data-fx=light]),[data-in],.rv,.wipe,.rows>*') : [];
if (FX) {
  $$('.rows').forEach((r) => [...r.children].forEach((c, i) => c.style.setProperty('--d', Math.min(i, 6))));
  const show = (el) => { seen.unobserve(el); const im = el.matches('.rv,.wipe') && $('img', el); if (im && !im.complete) { const go = () => el.classList.add('in'); im.addEventListener('load', go, { once: true }); im.addEventListener('error', go, { once: true }); setTimeout(go, el.matches('.wipe') ? 300 : 700); } else el.classList.add('in'); };
  const seen = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) show(e.target); }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  later.forEach((e) => seen.observe(e)); let t; const sweep = () => { const b = innerHeight; for (const e of later) if (!e.classList.contains('in') && e.getBoundingClientRect().top < b * .96) show(e); };
  addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(sweep, 140); }, { passive: true }); addEventListener('load', sweep); addEventListener('hashchange', () => setTimeout(sweep, 300)); D.addEventListener('focusin', (e) => { const r = e.target.closest('[data-in]'); if (r) show(r); });
}
// pictures are fetched about a screen and a half before they are needed
{ const o = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { const i = e.target; o.unobserve(i); i.decoding = 'sync'; i.loading = 'eager'; if (!i.complete) i.addEventListener('load', () => i.decode?.().catch(() => {}), { once: true }); } }, { rootMargin: '150% 0px' }); addEventListener('load', () => $$('img[loading=lazy]').forEach((i) => o.observe(i))); }

// ---- the field of light follows the chapter you are in: data-lit="x,y,strength[,gold x,gold y,gold strength]" on any section (percent of the screen)
{ const g = $$('.lf i'), secs = $$('[data-lit]'), base = '78,4,.9,62,74,.16'; if (FX && g.length && secs.length) { const on = new Set(), put = () => { const s = secs.filter((x) => on.has(x)).pop(), v = (s ? s.dataset.lit : base).split(',').map(Number), b = base.split(',').map(Number); for (const [el, k] of [[g[0], 0], [g[2], 3]]) { el.style.setProperty('--x', v[k] ?? b[k]); el.style.setProperty('--y', v[k + 1] ?? b[k + 1]); el.style.setProperty('--o', v[k + 2] ?? b[k + 2]); } }; const o = new IntersectionObserver((es) => { for (const e of es) e.isIntersecting ? on.add(e.target) : on.delete(e.target); put(); }, { rootMargin: '-48% 0px -48% 0px' }); secs.forEach((s) => o.observe(s)); } }
// ---- slow drift between near and far things: data-par="40" moves by 40 px while the element crosses the screen
if (FX) for (const el of $$('[data-par]')) { const a = +el.dataset.par * (PHONE.matches ? .5 : 1); let y = 0; loop(el, () => { const r = el.getBoundingClientRect(), p = (r.top - y + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2), n = clamp(p, -1, 1) * a; if (Math.abs(n - y) > .1) { y = n; el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`; } }); }

// ---- glass that leans to the pointer: data-tilt (degrees, default 4)
if (FX && HOVER) for (const el of $$('[data-tilt]')) { const a = +el.dataset.tilt || 4; el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.setProperty('--ry', ((x - .5) * a * 2).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * a * 2).toFixed(2) + 'deg'); el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%'); }, { passive: true }); el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); }); }
// ---- gold dust in the light: <canvas class="dust" data-dust="40" aria-hidden="true">
if (FX) for (const c of $$('canvas[data-dust]')) { const n = Math.round((+c.dataset.dust || 36) * (PHONE.matches ? .55 : 1)), g = c.getContext('2d'); let W = 0, h = 0; const P = Array.from({ length: n }, (_, i) => ({ x: (i * .618) % 1, y: (i * .377) % 1, z: .3 + ((i * .271) % 1) * .7, s: (i * 1.7) % 6.28 })); const dot = D.createElement('canvas'); dot.width = dot.height = 32; { const q = dot.getContext('2d'), r = q.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,240,205,1)'); r.addColorStop(.25, 'rgba(236,206,150,.55)'); r.addColorStop(1, 'rgba(228,198,127,0)'); q.fillStyle = r; q.fillRect(0, 0, 32, 32); }
  const size = () => { const r = c.getBoundingClientRect(); W = c.width = Math.round(r.width); h = c.height = Math.round(r.height); }; new ResizeObserver(size).observe(c); loop(c, (t) => { if (!W) return; g.clearRect(0, 0, W, h); for (const p of P) { const x = ((p.x + Math.sin(t * .00006 + p.s) * .03) % 1 + 1) % 1 * W, y = (((p.y - t * .0000085 * p.z) % 1) + 1) % 1 * h, d = 3 + p.z * 9; g.globalAlpha = (.16 + .5 * (.5 + .5 * Math.sin(t * .0009 + p.s * 3))) * p.z; g.drawImage(dot, x - d / 2, y - d / 2, d, d); } }); }

// ---- scroll lock that does not move the page
let locks = 0; export function lock(on) { locks = Math.max(0, locks + (on ? 1 : -1)); const b = locks > 0; if (b && !H.style.overflow) { const w = innerWidth - H.clientWidth; if (w > 0) { D.body.style.paddingRight = w + 'px'; $('.hd').style.right = w + 'px'; } } if (!b) { D.body.style.paddingRight = ''; $('.hd').style.right = ''; } H.style.overflow = b ? 'hidden' : ''; }

// ---- header, menus, phone menu, phone bar
const hd = $('.hd'), scrim = $('.scrim'), mm = $('.mm'), mb = $('.hd__mb'), bar = $('.bar'); let openM = null, tmr = 0;
const btnOf = (m) => $(`[aria-controls="${m.id}"]`), src = (r) => $$('img[data-src]', r).forEach((i) => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
function pick(m, a) { const l = $$('.mg', m), k = l.indexOf(a), v = $$('.mega__v>*', m); l.forEach((x) => x.classList.toggle('on', x === a)); v.forEach((x, i) => x.classList.toggle('on', i === k)); }
for (const m of $$('[data-mega]')) for (const a of $$('.mg', m)) { a.addEventListener('pointerenter', () => pick(m, a)); a.addEventListener('focus', () => pick(m, a)); }
function menu(m, on) { if (openM && openM !== m) { openM.classList.remove('on'); btnOf(openM).setAttribute('aria-expanded', 'false'); } if (!m) return; m.classList.toggle('on', on); btnOf(m).setAttribute('aria-expanded', on); openM = on ? m : null; scrim.classList.toggle('on', !!openM); hd.classList.toggle('menu', !!openM); if (on) { src(m); pick(m, $('.mg[aria-current]', m) || $('.mg', m)); } }
for (const b of $$('.hd__nav button')) {
  const m = D.getElementById(b.getAttribute('aria-controls')); let by = '';
  b.addEventListener('click', () => { const on = b.getAttribute('aria-expanded') === 'true'; if (on && by === 'hover') { by = 'click'; return; } menu(m, !on); by = 'click'; });
  if (HOVER) { const enter = () => { clearTimeout(tmr); if (!m.classList.contains('on')) tmr = setTimeout(() => { by = 'hover'; menu(m, true); }, openM ? 60 : 120); }, out = () => { clearTimeout(tmr); tmr = setTimeout(() => m.classList.contains('on') && menu(m, false), 260); }; b.addEventListener('pointerenter', enter); b.addEventListener('pointerleave', out); m.addEventListener('pointerenter', () => clearTimeout(tmr)); m.addEventListener('pointerleave', out); }
  m.addEventListener('focusout', (e) => { if (e.relatedTarget && !m.contains(e.relatedTarget) && e.relatedTarget !== b) menu(m, false); });
}
function phoneMenu(on, back = true) { if (mm.classList.contains('on') === on) return; mm.classList.toggle('on', on); hd.classList.toggle('menu', on); mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); lock(on); $('main').inert = on; $('.ft').inert = on; if (on) { src(mm); $('.mm__s').scrollTop = 0; } if (!on && back) mb.focus({ preventScroll: true }); }
mb.addEventListener('click', () => phoneMenu(!mm.classList.contains('on'))); mm.addEventListener('click', (e) => { if (e.target.closest('a')) phoneMenu(false, false); });
scrim.addEventListener('click', () => openM && menu(openM, false));
D.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (openM) { const b = btnOf(openM); menu(openM, false); b.focus(); } else if (mm.classList.contains('on')) phoneMenu(false); });
matchMedia('(min-width:1180px)').addEventListener('change', (e) => { if (e.matches && mm.classList.contains('on')) phoneMenu(false); if (!e.matches && openM) menu(openM, false); });
{ let y0 = scrollY, raf = 0; const onS = () => { raf = 0; const y = Math.max(0, scrollY); y0 = y; hd.style.setProperty('--p', y); }; addEventListener('scroll', () => { raf ||= requestAnimationFrame(onS); }, { passive: true }); onS(); }
// the bar steps aside only while you write
if (bar) { const wr = (e) => e.target.matches?.('input:not([type=radio],[type=checkbox],[type=range]),textarea,select'); D.addEventListener('focusin', (e) => wr(e) && matchMedia('(max-width:1179px)').matches && bar.classList.add('off')); D.addEventListener('focusout', (e) => wr(e) && bar.classList.remove('off')); }
// on phones the footer groups are folded
if (matchMedia('(max-width:760px)').matches) $$('.ft__k details').forEach((d) => (d.open = false)); matchMedia('(max-width:760px)').addEventListener('change', (e) => $$('.ft__k details').forEach((d) => (d.open = !e.matches)));

// ---- words that type themselves
export function typer(el, list, { hold = 1900, speed = 62, onword } = {}) { if (!FX) return; let k = 0, n = list[0].length, dir = -1, t = 0, on = false; const step = () => { if (!on) return; n += dir; el.textContent = list[k].slice(0, n) || '​'; let w = dir > 0 ? speed + (n % 3) * 18 : 24; if (dir < 0 && n <= 0) { k = (k + 1) % list.length; dir = 1; onword?.(k); w = 260; } else if (dir > 0 && n >= list[k].length) { dir = -1; w = hold; onword?.(k, true); } t = setTimeout(step, w); }; near(el, (v) => { if (v && !on) { on = true; t = setTimeout(step, hold); } else if (!v) { on = false; clearTimeout(t); } }, '0px'); }
$$('[data-type]').forEach((el) => typer(el, el.dataset.type.split('|')));
// ---- client websites scroll by themselves while they are on screen
if (FX) $$('.win[data-win]').forEach((w) => { if (!w.closest('[data-mega]')) near(w, (v) => w.classList.toggle('run', v), '0px 0px -8% 0px'); });
// ---- results lists where one line climbs to the top: <ol data-climb><li class="me" style="--y:0">…
export function climb(ol, { every = 5200 } = {}) { const li = $$('li', ol).filter((x) => x.offsetParent), me = $('.me', ol), rest = li.filter((x) => x !== me); if (!me || !FX) return; const put = (p) => { me.style.setProperty('--y', p); $('b', me) && ($('b', me).textContent = p + 1); rest.forEach((x, i) => { const y = i < p ? i : i + 1; x.style.setProperty('--y', y); $('b', x) && ($('b', x).textContent = y + 1); }); }; let p = rest.length, t = 0, on = false; const step = () => { if (!on) return; if (p > 0) { p--; put(p); t = setTimeout(step, p ? 820 : every); } else { p = rest.length; put(p); t = setTimeout(step, 1100); } }; near(ol, (v) => { if (v && !on) { on = true; put(p = rest.length); t = setTimeout(step, 700); } else if (!v && on) { on = false; clearTimeout(t); put(0); } }, '0px 0px -18% 0px'); }
$$('[data-climb]').forEach((o) => climb(o));
$$('[data-fin]').forEach((f) => near(f, (v) => f.classList.toggle('in', v), '0px'));
// ---- a client's website as a pane of glass
if (FX) $$('[data-pane]').forEach((w) => near(w, (v) => w.classList.toggle('run', v), '0px 0px -8% 0px'));
/** progress of an element through the screen, 0 to 1, written to --p while it is visible. data-prog="in" ends when its top reaches the upper third */
export function progress(el, fn, { from = .92, to = .3 } = {}) { const run = () => { const r = el.getBoundingClientRect(), h = innerHeight, a = h * from, b = h * to; fn(clamp((a - r.top) / (a - b + Math.min(r.height * .5, h * .4)))); }; loop(el, run); run(); }
if (FX) { $$('[data-fx=light],[data-fx=fill]').forEach((h) => progress(h, (p) => h.style.setProperty('--p', p.toFixed(3)))); $$('[data-prog]').forEach((h) => progress(h, (p) => h.style.setProperty('--p', p.toFixed(3)))); }
/** how far a pinned scene has been scrolled, 0 to 1, smoothed. <section data-pin style="height:300svh"><div style="position:sticky;top:0"> */
export function pinned(el, fn, { ease = .16 } = {}) { let x = -1, t0 = 0; loop(el, (t) => { const r = el.getBoundingClientRect(), g = clamp(-r.top / Math.max(1, r.height - innerHeight)), k = 1 - (1 - ease) ** clamp((t - t0) / 16.7, .3, 9); t0 = t; if (x < 0) x = g; const d = g - x; x += d * k; if (Math.abs(d) < .0004) x = g; fn(x, t, d); }); }

/** a row you can drag, swipe, wheel or step through: <div data-drag> with buttons [data-go="-1|1"] in the same section */
for (const tr of $$('[data-drag]')) { const box = tr.closest('section') || tr.parentElement, step = () => { const c = tr.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : tr.clientWidth * .8; }; let to = 0, at = -1e4; $$('[data-go]', box).forEach((b) => b.addEventListener('click', () => { const now = performance.now(); to = clamp((now - at < 900 ? to : tr.scrollLeft) + b.dataset.go * step(), 0, tr.scrollWidth - tr.clientWidth); at = now; tr.scrollTo({ left: to, behavior: FX ? 'smooth' : 'auto' }); }));
  const gos = $$('[data-go]', box), ends = () => gos.forEach((b) => { const v = String(b.dataset.go < 0 ? tr.scrollLeft < 4 : tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 4); if (b.getAttribute('aria-disabled') !== v) b.setAttribute('aria-disabled', v); }); if (gos.length) { tr.addEventListener('scroll', ends, { passive: true }); new ResizeObserver(ends).observe(tr); }
  if (matchMedia('(pointer:fine)').matches) { let d = 0, x0 = 0, s0 = 0, mv = 0; tr.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('button,input')) return; d = 1; mv = 0; x0 = e.clientX; s0 = tr.scrollLeft; }); addEventListener('pointermove', (e) => { if (!d) return; mv = Math.max(mv, Math.abs(e.clientX - x0)); if (mv > 4) { tr.classList.add('drag'); tr.scrollLeft = s0 - (e.clientX - x0); } }); addEventListener('pointerup', () => { if (d) { d = 0; setTimeout(() => tr.classList.remove('drag'), 30); } }); tr.addEventListener('click', (e) => { if (mv > 6) { e.preventDefault(); e.stopPropagation(); mv = 0; } }, true); tr.addEventListener('dragstart', (e) => e.preventDefault()); } }
// a strip that scrolls sideways and holds nothing to press: the keyboard can reach it and move it too
{ const keys = () => $$('[data-drag],.walk__t,.lv-wins,.tm-h__l').forEach((e) => { if (e.hasAttribute('tabindex') && !e.dataset.keys) return; const need = e.scrollWidth > e.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(e).overflowX) && ![...e.querySelectorAll('a[href],button,summary')].some((x) => x.offsetParent); if (need) { e.tabIndex = 0; e.dataset.keys = 1; } else if (e.dataset.keys) { e.removeAttribute('tabindex'); delete e.dataset.keys; } }); let t = 0; keys(); addEventListener('load', keys); addEventListener('resize', () => { clearTimeout(t); t = setTimeout(keys, 250); }); }

// ---- a wall you walk along: <section data-walk class="walk"><div class="walk__pin">[head]<div class="walk__t">pieces</div></div></section>. fn(p) = where you are, 0 to 1
export function walk(el, fn) {
  const tr = $('.walk__t', el), wide = matchMedia('(min-width:1000px) and (min-aspect-ratio:1/1) and (min-height:560px)'); let W = 0, x = -1;
  const size = () => { const on = FX && wide.matches; el.classList.toggle('on', on); if (!on) { tr.style.transform = ''; return; } W = Math.max(0, tr.scrollWidth - innerWidth); el.style.setProperty('--w', W + 'px'); x = -1; };
  size(); new ResizeObserver(size).observe(tr); wide.addEventListener('change', size); addEventListener('load', size);
  loop(el, () => { if (!el.classList.contains('on')) { const m = tr.scrollWidth - tr.clientWidth; fn?.(m > 0 ? tr.scrollLeft / m : 0); return; } const r = el.getBoundingClientRect(), g = clamp((hd.offsetHeight - r.top) / Math.max(1, r.height - innerHeight + hd.offsetHeight)); if (x < 0) x = g; x += (g - x) * .16; if (Math.abs(g - x) < .00005) x = g; tr.style.transform = `translate3d(${-x * W}px,0,0)`; fn?.(x); });
  el.addEventListener('focusin', (e) => { if (!el.classList.contains('on') || !e.target.matches(':focus-visible')) return; const b = e.target.getBoundingClientRect(); if (b.left >= 40 && b.right <= innerWidth - 40) return; const r = el.getBoundingClientRect(), h = hd.offsetHeight, k = clamp((b.left - tr.getBoundingClientRect().left + (b.width - innerWidth) / 2) / Math.max(1, W)); scrollTo({ top: r.top + scrollY - h + k * (r.height - innerHeight + h), behavior: 'instant' }); });
}
$$('[data-walk]').forEach((e) => { if (e.dataset.walk !== 'own') walk(e); });
// ---- switches: <div data-tabs><div class="seg" role="group" aria-label="..."><button type="button" aria-pressed="true">..</button>..</div><div class="tabs__p"><div class="on">..</div><div>..</div></div></div>. Fires "tab" with detail = index
export function tabs(box) {
  const bs = $$('.seg button', box), ps = $$('.tabs__p>*', box), seg = $('.seg', box); let hl = $('.seg__hl', seg); if (!hl) { hl = D.createElement('span'); hl.className = 'seg__hl'; hl.setAttribute('aria-hidden', 'true'); seg.prepend(hl); }
  let k = Math.max(0, bs.findIndex((b) => b.getAttribute('aria-pressed') === 'true')); const put = () => { hl.style.width = bs[k].offsetWidth + 'px'; hl.style.transform = `translateX(${bs[k].offsetLeft}px)`; };
  const go = (i, by) => { k = i; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); ps.forEach((p, j) => { p.classList.toggle('on', j === i); p.inert = j !== i; }); box.style.setProperty('--k', i); put(); if (by) box.dispatchEvent(new CustomEvent('tab', { detail: i })); };
  bs.forEach((b, i) => { b.addEventListener('click', () => go(i, true)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + bs.length) % bs.length; go(n, true); bs[n].focus(); } }); });
  go(k); const ro = new ResizeObserver(put); ro.observe(seg); bs.forEach((b) => ro.observe(b)); return { go: (i) => go(i, true) };
}
$$('[data-tabs]').forEach((b) => { if (b.dataset.tabs !== 'own') tabs(b); });
/** something that moves on by itself: fn(step). It rests under the pointer, while it has the keyboard, off screen and in a hidden tab */
export function auto(el, fn, ms = 5200) { if (!FX) return { stop() {} }; let t = 0, on = false, rest = false, dead = false; const set = () => { clearInterval(t); if (on && !rest && !dead) t = setInterval(() => !D.hidden && fn(1), ms); }; near(el, (v) => { on = v; set(); }, '0px 0px -20% 0px'); el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { rest = true; set(); } }); el.addEventListener('pointerleave', () => { rest = false; set(); }); el.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { rest = true; set(); } }); el.addEventListener('focusout', () => { rest = false; set(); }); return { stop() { dead = true; set(); }, reset: set }; }

// ---- questions whose picture or film follows the open question: <div data-vfaq> holds .faq and .vf (one child per question)
for (const b of $$('[data-vfaq]')) { const ds = $$('.faq__i', b), vs = $$('.vf>*', b); ds.forEach((d, i) => d.addEventListener('toggle', () => { if (d.open) { vs.forEach((v, j) => { v.classList.toggle('on', j === i); v.inert = j !== i; }); b.dispatchEvent(new CustomEvent('ask', { detail: i })); } })); }

// ---- the guided start. Every "Start Here" opens it; it is fetched quietly after the first sign of life.
// Once it is there it opens inside the very tap, because an iPhone only brings up its keyboard for a field that gets the cursor within the tap
{ const s = $('script[data-start]'); let mod, ready; const get = () => (mod ||= (() => { const l = D.createElement('link'); l.rel = 'stylesheet'; l.href = s.dataset.startcss; const css = new Promise((ok) => { l.onload = l.onerror = ok; }); D.head.append(l); return Promise.all([import(new URL(s.dataset.start, location.href).href), css]).then(([m]) => (ready = m)); })());
  if (s) {
    const own = () => (H.dataset.service || '').split(',').filter(Boolean), open = (o, from) => { if (mm.classList.contains('on')) phoneMenu(false, false); if (openM) menu(openM, false); ready ? ready.open(o, from) : get().then((m) => m.open(o, from)); }; let warm = 0; for (const e of ['pointerdown', 'pointermove', 'scroll', 'keydown', 'touchstart']) addEventListener(e, () => { if (warm++) return; (window.requestIdleCallback || setTimeout)(() => get(), { timeout: 2500 }); }, { once: true, passive: true });
    D.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; const a = e.target.closest('a[href$="#start"],[data-nosite],[data-start-pick]'); if (!a || a.closest('[role=dialog]')) return; e.preventDefault(); open({ path: 'start', site: a.hasAttribute('data-nosite') ? false : undefined, pick: a.dataset.startPick ? a.dataset.startPick.split(',') : own() }, a); });
    D.addEventListener('focusin', (e) => { if (e.target.closest('form[data-ask]')) get(); });
    D.addEventListener('submit', (e) => { const f = e.target.closest('form[data-ask]'); if (!f) return; e.preventDefault(); open({ path: f.dataset.ask, website: $('[data-website]', f).value.trim(), pick: own() }, $('.btn', f)); });
    // the complete form on the contact page, for everyone who prefers one plain form
    D.addEventListener('submit', (e) => { const f = e.target.closest('form.sform'); if (!f) return; e.preventDefault(); get().then((m) => m.plain(f, e.submitter)); });
    if (location.hash === '#start' && !$('#start [data-website]')) addEventListener('load', () => setTimeout(() => open({ path: 'start' }), 400));
  } }

// ---- films: one window for all of them. <a data-video="slug" data-title="..." href="file.mp4">
D.addEventListener('click', (e) => { const a = e.target.closest('[data-video]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); import('./player.js?v=7040fa34').then((m) => m.play(a)); });
// ---- quiet films behind scenes: <video data-loop data-src="a/x" (x-l.mp4 / x-p.mp4)> start when seen, rest when not
for (const v of $$('video[data-loop]')) { if (!FX || navigator.connection?.saveData) continue; let set = false; near(v, (on) => { if (on) { if (!set) { set = true; const k = PHONE.matches ? 'p' : 'l'; for (const [ext, ty] of [['av1.mp4', 'video/mp4; codecs="av01.0.08M.10"'], ['hevc.mp4', 'video/mp4; codecs="hvc1.2.4.L120.B0"'], ['mp4', 'video/mp4']]) { if (ext !== 'mp4' && (!(v.dataset.codecs || '').includes(ext.split('.')[0]) || !v.canPlayType(ty))) continue; const o = D.createElement('source'); o.src = `${ROOT}${v.dataset.loop}-${k}.${ext}`; o.type = ty; v.append(o); } v.load(); v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } v.play().catch(() => {}); } else v.pause(); }, '20% 0px'); }

// ---- scenes with depth: the still is shifted through its own depth map, so near things move against far things
const bits = (u) => fetch(u).then((r) => r.blob()).then((b) => createImageBitmap(b)).catch(() => loadImg(u));
export function depth(el) {
  const im = $('img', el), v = PHONE.matches ? 'p' : 'l'; let gl, cv, u, tx = 0, ty = 0, x = 0, y = 0, dirty = true;
  const run = async () => {
    if (!im.complete || !im.naturalWidth) await new Promise((r) => im.addEventListener('load', r, { once: true })); const [dm, pic] = await Promise.all([ROOT + el.dataset.depth.replace(/^.*?a\//, 'a/') + `-${v}-d.webp`, im.currentSrc].map(bits));
    cv = D.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: true }); if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, P = gl.createProgram();
    gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D t,d;uniform vec2 o,k,c;uniform float f;void main(){vec2 p=(vec2(v.x,1.-v.y)-.5)*k*.965+c;float h=1.,z=0.,pz=0.,ph=1.;vec2 q=p;for(int i=0;i<30;i++){h=1.-float(i)/29.;q=p+o*(h-f);z=texture2D(d,q).r;if(z>=h)break;ph=h;pz=z;}float a=z-h,b=ph-pz;float w=clamp(b/max(a+b,.0001),0.,1.);h=mix(ph,h,w);q=clamp(p+o*(h-f),.001,.999);gl_FragColor=vec4(texture2D(t,q).rgb,1.);}`));
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    [pic, dm].forEach((m, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m); for (const [p, q] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, p, q); });
    u = Object.fromEntries(['t', 'd', 'o', 'k', 'c', 'f'].map((n) => [n, gl.getUniformLocation(P, n)])); gl.uniform1i(u.t, 0); gl.uniform1i(u.d, 1); gl.uniform1f(u.f, parseFloat(getComputedStyle(el).getPropertyValue('--df')) || .5);
    const size = () => { const r = el.getBoundingClientRect(); if (!r.width) return; const q = Math.min(devicePixelRatio, 1.6, Math.sqrt(2.6e6 / (r.width * r.height))); cv.width = r.width * q; cv.height = r.height * q; gl.viewport(0, 0, cv.width, cv.height); const ca = r.width / r.height, ia = im.naturalWidth / im.naturalHeight, kx = ca < ia ? ca / ia : 1, ky = ca > ia ? ia / ca : 1, s = getComputedStyle(im).objectPosition.split(' ').map((n) => parseFloat(n) / 100); gl.uniform2f(u.k, kx, ky); gl.uniform2f(u.c, kx / 2 + (1 - kx) * s[0], ky / 2 + (1 - ky) * s[1]); dirty = true; if (shown) draw(); };
    // the picture under it stays the truth: if the graphics card gives up, or draws nothing, the still comes back
    let shown = false; const draw = () => { gl.uniform2f(u.o, x * amp, y * amp); gl.drawArrays(gl.TRIANGLES, 0, 3); }, still = () => { el.classList.remove('live'); cv.remove(); shown = null; }; cv.addEventListener('webglcontextlost', still);
    const drawn = () => { if (gl.isContextLost()) return false; const p = new Uint8Array(4); let n = 0; for (const [a, b] of [[.5, .5], [.2, .6], [.8, .4], [.1, .9]]) { gl.readPixels(cv.width * a | 0, cv.height * b | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); n += p[0] + p[1] + p[2]; } return n > 0; };
    const amp = (v === 'p' ? .030 : .022) * (+el.dataset.amp || 1); size(); new ResizeObserver(size).observe(el); el.append(cv);
    if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * -2; ty = (e.clientY / innerHeight - .5) * -1.2; }, { passive: true });
    loop(el, (t) => { if (shown === null) return; const r = el.getBoundingClientRect(), s = clamp(-r.top / r.height, -.4, 1), idle = Math.sin(t * .00042) * .55, gx = (v === 'p' ? Math.sin(s * 3.4) : tx) + idle, gy = (v === 'p' ? 0 : ty * .6) + s * 1.25; const dx = gx - x, dy = gy - y; if (!dirty && Math.abs(dx) + Math.abs(dy) < .002) return; x += dx * .07; y += dy * .1; dirty = false; draw(); if (!shown) { if (!drawn()) { still(); return; } shown = true; el.classList.add('live'); } });
  };
  run().catch(() => {});
}
if (FX) addEventListener('load', () => setTimeout(() => $$('[data-depth]').forEach((e) => once(e, () => depth(e), '30% 0px')), 250));
