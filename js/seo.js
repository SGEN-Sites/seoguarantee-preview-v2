import { FX, $, $$, clamp, near, loop, walk } from './site.js?v=7040fa34';
// the shop is lit while its business stands at the top of the list
{ const h = $('.so-h'), me = $('.so-top .me'); if (h && me) new MutationObserver(() => h.style.setProperty('--off', (Math.min(1, +me.style.getPropertyValue('--y') / 2.4)).toFixed(2))).observe(me, { attributes: true, attributeFilter: ['style'] }); }
// numbers and bars grow once
const count = (el) => { const v = +el.dataset.n, s = el.textContent; let t0 = 0; const f = (t) => { t0 ||= t; const k = clamp((t - t0) / 1100), e = 1 - (1 - k) ** 3; el.textContent = k < 1 ? (v * e).toFixed(2) + '%' : s; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
if (FX) { const o = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { o.unobserve(e.target); if (e.target.dataset.n) count(e.target); else { e.target.classList.add('go'); $$('[data-n]', e.target).forEach(count); } } }, { rootMargin: '0px 0px -16% 0px' }); $$('[data-grow],.so-two [data-n]').forEach((e) => o.observe(e)); }
// ad budget
{ const b = $('.so-rent__g'); b?.addEventListener('tab', (e) => b.classList.toggle('stop', e.detail === 1)); }
// the plan: one page that improves. Parts up to the chosen one are done, the rest is still the old page
const P = $('[data-plan]');
if (P) {
  const li = $$('.so-li li', P), view = $('.so-ex__v', P), page = $('.so-ex__p', P), parts = $$('[data-p]', P), zones = $$('[data-z]', P), over = $$('[data-o]', P); let k = -1, t = 0, own = true, on = false, wait = 0;
  const move = () => { const z = zones.find((x) => x.dataset.z.split(' ').includes(String(k))), max = Math.max(0, page.offsetHeight - view.offsetHeight); let y = 0; if (z) y = clamp(z.offsetTop - (view.offsetHeight - z.offsetHeight) / 2, 0, max); if (k < 3) y = 0; if (k === 3) y = clamp(z.offsetTop - 12, 0, max); /* the answers start at the top edge */ if (k === 5) y = max; page.style.transform = `translateY(${-y}px)`; view.classList.toggle('mid', y > 4); view.classList.toggle('end', k > 2 || y > max - 4); };
  const pick = (i) => { k = i; li.forEach((l, j) => { l.classList.toggle('on', j === i); $('button', l).setAttribute('aria-expanded', j === i); }); over.forEach((o) => o.classList.remove('up')); parts.forEach((p) => p.classList.toggle('ok', +p.dataset.p < i)); move(); clearTimeout(wait); wait = setTimeout(() => { parts.forEach((p) => p.classList.toggle('ok', +p.dataset.p <= i)); over.forEach((o) => o.classList.toggle('up', +o.dataset.o === i)); }, FX ? 520 : 0); };
  const tick = () => { clearTimeout(t); if (own && on && FX) t = setTimeout(() => { pick((k + 1) % 6); tick(); }, 5200); };
  const stop = () => { own = false; clearTimeout(t); };
  li.forEach((l, i) => { const b = $('button', l); b.addEventListener('click', () => { stop(); pick(i); }); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); stop(); const n = (i + d + 6) % 6; pick(n); $('button', li[n]).focus(); }); });
  P.addEventListener('focusin', stop); P.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') clearTimeout(t); }); P.addEventListener('pointerleave', tick);
  pick(0); near(P, (v) => { on = v; tick(); }, '-20% 0px'); new ResizeObserver(move).observe(view);
}
// the visitor's own phrases
{ const s = $('#so-s'), c = $('#so-c'), ul = $('.so-notes'); if (s && ul) { let t = 0; const run = () => { const a = s.value.trim().toLowerCase() || 'ac repair', b = c.value.trim().toLowerCase(); $$('li', ul).forEach((l) => { l.textContent = l.dataset.t.replace('{s}', a).replace('{c}', b).trim(); }); ul.classList.remove('new'); void ul.offsetWidth; ul.classList.add('new'); }; [s, c].forEach((i) => i.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 220); })); } }
// the video row counts quick clicks: three clicks on Next are three videos
{ const s = $('.so-vids'), tr = $('.so-vr'); if (s && tr) { let to = 0, at = -1e4; s.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (!b) return; e.stopPropagation(); const w = tr.children[1].offsetLeft - tr.children[0].offsetLeft, now = performance.now(); to = clamp((now - at < 900 ? to : tr.scrollLeft) + b.dataset.go * w, 0, tr.scrollWidth - tr.clientWidth); at = now; tr.scrollTo({ left: to, behavior: FX ? 'smooth' : 'auto' }); }, true); } }
// the year: the golden line and the bars follow your walk
$$('.so-year').forEach((e) => walk(e, (p) => e.style.setProperty('--q', p.toFixed(4))));
