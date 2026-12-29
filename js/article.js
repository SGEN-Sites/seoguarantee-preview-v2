// article.js: quick read or full guide, contents that follow the reading, sources that open where they are cited, checklists that remember. Without it everything is there to read.
import { FX, PHONE, $, $$, clamp, near, depth, tabs } from './site.js?v=7040fa34';
const ar = $('.ar'), D = document, key = 'ar:' + ar.dataset.ar, E = 'cubic-bezier(.2,.8,.2,1)';

// ---- the hero photograph moves in depth on large screens
const deep = $('[data-deep]'); if (deep && FX && !matchMedia('(max-width:900px),(max-aspect-ratio:1/1)').matches && !PHONE.matches) addEventListener('load', () => setTimeout(() => { deep.dataset.depth = deep.dataset.deep; depth(deep); }, 250));

// ---- quick read: every chapter keeps its answer and its picture or figures; the text behind it opens on request (and is still found by the browser's own search)
const chs = $$('[data-ch]').map((el) => ({ el, folds: $$('.fold', el), btn: $('[data-more]', el), open: false })), can = 'onbeforematch' in document.body;
const set = (c, on, by) => {
  c.open = on; c.el.classList.toggle('open', on); c.folds.forEach((f, i) => { if (on) f.removeAttribute('hidden'); else f.setAttribute('hidden', can ? 'until-found' : ''); if (on && by && FX) [...f.children].slice(0, 8).forEach((x, k) => x.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 60 * Math.min(k + i, 6), easing: E, fill: 'backwards' })); });
  if (c.btn) { c.btn.setAttribute('aria-expanded', on); c.btn.firstElementChild.textContent = on ? 'Show less' : c.btn.dataset.t; }
};
for (const c of chs) { if (c.btn) { c.btn.dataset.t = c.btn.textContent; c.btn.addEventListener('click', () => { set(c, !c.open, true); size(); }); } c.folds.forEach((f) => f.addEventListener('beforematch', () => set(c, true))); }
const segs = $$('.seg', ar).map((s) => { const b = s.parentElement; let t; b.addEventListener('tab', (e) => mode(e.detail, true)); t = tabs(b); return t; }); let quick = null, sync = false;
function mode(i, keep) {
  if (sync) return; const q = !i; if (q !== quick) { const h = keep && cur >= 0 ? heads[cur] : null, y = h ? h.getBoundingClientRect().top : 0; quick = q; ar.classList.toggle('quick', q); chs.forEach((c) => { set(c, !q); if (c.btn) c.btn.hidden = !q; }); try { sessionStorage.read = i; } catch {} size(); if (h) scrollBy({ top: h.getBoundingClientRect().top - y, behavior: 'instant' }); size(); }
  sync = true; segs.forEach((t) => t.go(i)); sync = false; for (const b of $$('.op [data-mode]')) { const on = +b.dataset.mode === i; b.classList.toggle('btn--go', on); b.classList.toggle('btn--ln', !on); b.toggleAttribute('aria-current', on); if (on) b.setAttribute('aria-current', 'true'); }
}

// ---- where am I: the golden plate in the contents, the bar on small screens
const side = $('.tc__l'), hl = $('.tc__hl'), bar = $('[data-mbar]'), bb = $('.mb__b', bar), bl = $('.mb__l', bar), now = $('[data-now]'), links = [side, bl].map((n) => $$('li a', n)), heads = links[0].map((a) => D.getElementById(a.hash.slice(1))), lis = links[0].map((a) => a.parentElement), tc = $('.tc'), rail = $('.tc__s'), outs = $$('.out', ar), hd = $('.hd');
let cur = -1, tick = 0, tops = [], a0 = 0, a1 = 1, seen = '';
function size() { const y = scrollY; tops = heads.map((h) => (h.closest('.ch,.fq,.cl') || h).getBoundingClientRect().top + y); const r = $('.rdg').getBoundingClientRect(); a0 = r.top + y; a1 = a0 + r.height - innerHeight; seen = ''; plate(); fit(); }
const lt = (k) => lis[k].offsetTop - lis[0].offsetTop + 4;
function plate() { const k = Math.max(cur, 0); hl.style.height = lis[k].offsetHeight + 'px'; hl.style.transform = `translateY(${lt(k)}px)`; }
// the contents use the free height beside the text: above or below a band that crosses the whole screen, gone when neither is enough. Always whole lines, the current one among them
function fit() {
  const box = tc.getBoundingClientRect(); if (!box.width) return; const H = hd.offsetHeight, T = Math.max(H + 22, box.top); let t = T, b = Math.min(T + innerHeight - H - 44, box.bottom);
  for (const o of outs) { const r = o.getBoundingClientRect(); if (!r.height || r.bottom < t || r.top > b) continue; if (r.top - t > b - r.bottom) b = r.top - 22; else t = r.bottom + 22; }
  const room = b - t - rail.offsetHeight + side.offsetHeight, n = lis.length - 1, c = Math.max(cur, 0), y = lt, end = (k) => y(k) + lis[k].offsetHeight; let f = 0, z = n;
  if (end(n) + 4 > room) { while (f < c && y(c) - y(f) > room * .4) f++; while (f && end(n) - y(f - 1) + 8 <= room) f--; for (z = f; z < n && end(z + 1) - y(f) + 8 <= room;) z++; }
  const off = z < f + 2, key = [f, z, y(f), end(z)].join(), at = t > T ? `translateY(${Math.round(t - T)}px)` : '', calm = !seen || rail.classList.contains('off') || rail.style.transform !== at; rail.classList.toggle('off', off); if (off) return; rail.style.transform = at; if (seen === key) return; const was = side.scrollTop; seen = key; side.style.height = end(z) - y(f) + 8 + 'px'; side.scrollTop = y(f) - 4; const d = side.scrollTop - was; if (FX && d && !calm) for (const x of side.children) x.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], { duration: 380, easing: E }); side.classList.toggle('a', f > 0); side.classList.toggle('z', z < n);
}
const read = () => {
  tick = 0; const y = scrollY + innerHeight * .5, i = tops.reduce((a, t, k) => (t <= y ? k : a), 0); bar.style.setProperty('--rp', clamp((scrollY - a0) / Math.max(1, a1 - a0)).toFixed(3)); bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= hd.offsetHeight + 1); if (i === cur) return fit(); cur = i;
  for (const l of links) l.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  now.textContent = links[0][i].textContent; plate(); fit();
};
addEventListener('scroll', () => { tick ||= requestAnimationFrame(read); }, { passive: true });
side.addEventListener('scroll', () => { const t = side.scrollTop; side.classList.toggle('a', t > 6); side.classList.toggle('z', t < side.scrollHeight - side.clientHeight - 6); }, { passive: true });
const list = (on) => { bl.hidden = !on; bb.setAttribute('aria-expanded', on); if (on) $('[aria-current]', bl)?.scrollIntoView({ block: 'nearest' }); };
bb.addEventListener('click', () => list(bl.hidden)); let y0 = 0; bb.addEventListener('click', () => (y0 = scrollY)); addEventListener('scroll', () => { if (!bl.hidden && Math.abs(scrollY - y0) > 90) list(false); }, { passive: true }); bl.addEventListener('click', (e) => e.target.closest('a') && list(false)); D.addEventListener('click', (e) => { if (bl.hidden || bar.contains(e.target)) return; list(false); if (ar.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }, true);

// ---- an address inside a folded part opens it
const reveal = (id) => { const t = id && D.getElementById(id), c = t && chs.find((x) => !x.open && x.folds.some((f) => f.contains(t))); if (c) { set(c, true); size(); } return t; };
const jump = () => { const t = reveal(decodeURIComponent(location.hash.slice(1))); if (t && !/^source-/.test(t.id)) requestAnimationFrame(() => t.scrollIntoView({ behavior: 'instant' })); };
for (const b of $$('[data-mode]')) b.addEventListener('click', () => mode(+b.dataset.mode));
let first = 0; try { first = +sessionStorage.read || 0; } catch {} mode(first); ar.classList.add('rdy'); size(); read(); if (location.hash) jump(); addEventListener('hashchange', jump); addEventListener('load', () => { size(); read(); }); new ResizeObserver(size).observe($('.pl'));

// ---- lists where you pick one line: the plate slides to it
for (const pk of $$('[data-pk]')) {
  const it = $$('.pk__i', pk), wide = matchMedia('(min-width:901px)'), p = D.createElement('span'); p.className = 'pk__hl'; p.setAttribute('aria-hidden', 'true'); pk.prepend(p);
  const put = () => { const h = $('.on h3', pk); if (!h || !wide.matches) return; p.style.width = h.offsetWidth + 'px'; p.style.height = h.offsetHeight + 'px'; p.style.transform = `translate(${h.offsetLeft}px,${h.offsetTop}px)`; };
  const go = (i, by) => { it.forEach((x, k) => { const on = k === i; x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on); }); put(); if (by && FX && i >= 0) $('.pk__x>p', it[i]).animate([{ opacity: 0, transform: 'translateX(26px)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: E }); };
  it.forEach((x, i) => { const b = $('button', x); b.addEventListener('click', () => go(!wide.matches && x.classList.contains('on') ? -1 : i, true)); b.addEventListener('keydown', (e) => { const s = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (s) { e.preventDefault(); const n = (i + s + it.length) % it.length; go(n, true); $('button', it[n]).focus(); } }); });
  wide.addEventListener('change', () => { if (!$('.on', pk)) go(0); put(); }); new ResizeObserver(put).observe(pk); put();
}

// ---- figures count up once
if (FX) for (const n of $$('[data-n]')) { const t = n.textContent, m = t.match(/^(\$?)([\d,]+(?:\.\d+)?)(%|\+| million| billion|%\+)?$/); if (!m) continue; const v = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length; if (!(v > 0)) continue; const o = near(n, (on) => { if (!on) return; o.disconnect(); const t0 = performance.now(), step = (x) => { const p = clamp((x - t0) / 1100), e = 1 - (1 - p) ** 3; n.textContent = p < 1 ? m[1] + (v * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (m[3] || '') : t; if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, '0px 0px -12% 0px'); }

// ---- [4] shows its source right there
const src = $('[data-srcs]'), rows = $$('li', src);
function goTo(id) { const li = D.getElementById(id); if (!li) return; src.open = true; rows.forEach((r) => r.classList.toggle('on', r === li)); li.scrollIntoView({ block: 'center', behavior: FX ? 'smooth' : 'auto' }); }
if (/^#source-\d+$/.test(location.hash)) requestAnimationFrame(() => goTo(location.hash.slice(1)));
for (const a of $$('a[href="#sources"]')) a.addEventListener('click', () => { src.open = true; });
let po, from; const shut = (back) => { if (!po) return; po.remove(); po = null; from.removeAttribute('aria-expanded'); if (back) from.focus({ preventScroll: true }); };
D.addEventListener('click', (e) => {
  const c = e.target.closest('.c'); if (!c) { if (po && !po.contains(e.target)) shut(); return; } if (e.ctrlKey || e.metaKey) return; e.preventDefault(); const again = from === c && po; shut(); if (again) return;
  const id = c.hash.slice(1), li = D.getElementById(id), a = $('a', li); from = c; c.setAttribute('aria-expanded', 'true');
  po = D.createElement('div'); po.className = 'po'; po.setAttribute('role', 'dialog'); po.setAttribute('aria-label', c.getAttribute('aria-label')); const p = D.createElement('p'); p.textContent = $('span', li).textContent; po.append(p);
  if (a) { const o = a.cloneNode(); o.textContent = 'Open the source'; po.append(o); } const g = D.createElement('a'); g.href = '#' + id; g.textContent = 'See it in the list'; g.addEventListener('click', (x) => { x.preventDefault(); shut(); goTo(id); }); po.append(g);
  const b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Close'); b.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.addEventListener('click', () => shut(true)); po.append(b); D.body.append(po);
  const r = c.getBoundingClientRect(), w = po.offsetWidth, h = po.offsetHeight, up = r.bottom + h + 90 > innerHeight && r.top - h > 130; po.style.left = clamp(r.left + r.width / 2 - w / 2, 16, D.documentElement.clientWidth - w - 16) + 'px'; po.style.top = scrollY + (up ? r.top - h - 12 : r.bottom + 12) + 'px';
  if (FX) po.animate([{ opacity: 0, transform: `translateY(${up ? 10 : -10}px)` }, { opacity: 1, transform: 'none' }], { duration: 200, easing: E }); (a ? po.children[1] : g).focus({ preventScroll: true });
});
D.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (po) shut(true); else if (!bl.hidden) { list(false); bb.focus(); } });

// ---- checklists count, and remember on this device
let done = {}; try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch {}
for (const k of $$('[data-ck]')) {
  const box = $$('input', k), n = $('.ck__n', k), say = () => { const d = box.filter((b) => b.checked).length; n.hidden = false; n.textContent = d === box.length ? `All ${d} done` : `${d} of ${box.length} done. Your ticks stay on this device.`; };
  box.forEach((b) => { b.checked = !!done[b.id]; b.addEventListener('change', () => { b.checked ? (done[b.id] = 1) : delete done[b.id]; try { localStorage.setItem(key, JSON.stringify(done)); } catch {} say(); }); }); say();
}
