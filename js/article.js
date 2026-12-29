// The guides: quick read or full guide, sources that open where they are cited, lists that remember what is ticked. Without it everything is there to read.
import { FX, $, $$, clamp } from './site.js?v=bb869d2e';
import { sync } from './terms.js?v=bb869d2e';
const ar = $('.ar'), D = document, key = 'ar:' + ar.dataset.ar, E = 'cubic-bezier(.16,1,.3,1)', R = $('[data-read]');

// ---- quick read: every chapter keeps its answer and one figure, table or list; the text behind it opens in place (and is still found by the browser's own search)
const chs = $$('[data-ch]').map((el) => ({ el, folds: $$('.fold', el), btn: $('[data-more]', el), open: true })), can = 'onbeforematch' in D.body; let quick = null;
const set = (c, on, by) => {
  c.open = on; c.folds.forEach((f) => { if (on) f.removeAttribute('hidden'); else f.setAttribute('hidden', can ? 'until-found' : ''); if (on && by && FX) f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: 'ease-out' }); });
  if (c.btn) { c.btn.setAttribute('aria-expanded', on); c.btn.textContent = on ? 'Show less' : c.btn.dataset.t; }
};
for (const c of chs) { if (c.btn) { c.btn.dataset.t = c.btn.textContent; c.btn.addEventListener('click', () => { const b = c.btn.getBoundingClientRect().top; set(c, !c.open, true); if (!c.open) { const h = c.el.getBoundingClientRect().top; if (h < 0) scrollBy({ top: Math.max(h - 150, c.btn.getBoundingClientRect().top - b), behavior: 'instant' }); } sync(); }); } c.folds.forEach((f) => f.addEventListener('beforematch', () => set(c, true))); }
function mode(i, keep) {
  const q = !i; if (q !== quick) { const a = keep && $('.toc a[aria-current]', R), h = a && D.getElementById(a.dataset.to), y = h ? h.getBoundingClientRect().top : 0; quick = q; ar.classList.toggle('quick', q); chs.forEach((c) => { set(c, !q); if (c.btn) c.btn.hidden = !q; }); try { sessionStorage.read = i; } catch {} if (h) scrollBy({ top: h.getBoundingClientRect().top - y, behavior: 'instant' }); }
  for (const b of $$('[data-mode]')) { const on = +b.dataset.mode === i; if (b.tagName === 'A') on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); else b.setAttribute('aria-pressed', on); } sync();
}
for (const b of $$('[data-mode]')) b.addEventListener('click', () => mode(+b.dataset.mode, b.tagName !== 'A'));
let first = 0; try { first = +sessionStorage.read || 0; } catch {} mode(first);
// an address inside a folded part opens it
const reveal = (t) => { const c = t && chs.find((x) => !x.open && x.folds.some((f) => f.contains(t))); if (c) set(c, true); return t; };
R.addEventListener('reveal', (e) => reveal(e.detail));
const jump = () => { const id = decodeURIComponent(location.hash.slice(1)), t = id && id !== 'start' && reveal(D.getElementById(id)); if (!t) return; if (/^source/.test(id)) goTo(id); else requestAnimationFrame(() => t.scrollIntoView({ behavior: 'instant' })); };

// ---- [4] shows its source right there; the complete list stands at the end
const src = $('[data-srcs]'), rows = $$('li', src);
function goTo(id) { const t = D.getElementById(id); if (!t) return; src.open = true; rows.forEach((r) => r.classList.toggle('on', r === t)); requestAnimationFrame(() => t.scrollIntoView({ block: id === 'sources' ? 'start' : 'center', behavior: 'instant' })); }
D.addEventListener('click', (e) => { const a = e.target.closest('a[href="#sources"]'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); $('[data-line]').open = false; history.pushState(null, '', '#sources'); goTo('sources'); $('summary', src).focus({ preventScroll: true }); });
let po, from; const shut = (back) => { if (!po) return; po.remove(); po = null; from.removeAttribute('aria-expanded'); if (back) from.focus({ preventScroll: true }); };
D.addEventListener('click', (e) => {
  const c = e.target.closest('.c'); if (!c) { if (po && !po.contains(e.target)) shut(); return; } if (e.ctrlKey || e.metaKey) return; e.preventDefault(); const again = from === c && po; shut(); if (again) return;
  const id = c.hash.slice(1), li = D.getElementById(id), a = $('a', li); from = c; c.setAttribute('aria-expanded', 'true');
  po = D.createElement('div'); po.className = 'po'; po.setAttribute('role', 'dialog'); po.setAttribute('aria-label', c.getAttribute('aria-label')); const p = D.createElement('p'); p.textContent = $('span', li).textContent; po.append(p);
  if (a) { const o = a.cloneNode(); o.textContent = 'Open the source'; po.append(o); } const g = D.createElement('a'); g.href = '#' + id; g.textContent = 'See it in the list'; g.addEventListener('click', (x) => { x.preventDefault(); x.stopPropagation(); shut(); goTo(id); }); po.append(g);
  const b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Close'); b.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.addEventListener('click', () => shut(true)); po.append(b); c.after(po); D.body.append(po);
  const r = c.getBoundingClientRect(), w = po.offsetWidth, h = po.offsetHeight, up = r.bottom + h + 100 > innerHeight && r.top - h > 140; po.style.left = clamp(r.left + r.width / 2 - w / 2, 20, D.documentElement.clientWidth - w - 20) + 'px'; po.style.top = scrollY + (up ? r.top - h - 10 : r.bottom + 10) + 'px';
  if (FX) po.animate([{ opacity: 0, transform: `translateY(${up ? 8 : -8}px)` }, { opacity: 1, transform: 'none' }], { duration: 220, easing: E }); (a ? po.children[1] : g).focus({ preventScroll: true });
});
D.addEventListener('keydown', (e) => { if (e.key === 'Escape' && po) shut(true); });
addEventListener('hashchange', jump); if (location.hash) { jump(); addEventListener('load', () => setTimeout(jump, 60)); }

// ---- checklists count, and remember on this device
let done = {}; try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch {}
for (const k of $$('[data-ck]')) {
  const box = $$('input', k), n = $('[data-say]', k), say = () => { const d = box.filter((b) => b.checked).length; k.style.setProperty('--done', d / box.length); n.hidden = false; n.textContent = d === box.length ? `All ${d} done` : `${d} of ${box.length} done. Your ticks stay on this device.`; };
  box.forEach((b) => { b.checked = !!done[b.id]; b.addEventListener('change', () => { b.checked ? (done[b.id] = 1) : delete done[b.id]; try { localStorage.setItem(key, JSON.stringify(done)); } catch {} say(); }); }); say();
}
