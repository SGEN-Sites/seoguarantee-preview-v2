// /industries/dental: the kind of practice (search typed, page and category arrive), and the before and after switch
import { FX, PHONE, $, $$, near } from './site.js?v=7040fa34';
if (PHONE.matches) $('.de-h .scene')?.removeAttribute('data-depth');   // the phone shows another crop, without a depth map
for (const box of $$('[data-kinds]')) {
  const l = $('.de-k__l', box), B = $$('button', l), P = $$('.de-p', box), hl = $('.de-k__hl', l), Q = P.map((p) => $('[data-q]', p).textContent); let k = 0, t = 0;
  const plate = () => { const b = B[k]; hl.style.cssText = `height:${b.offsetHeight}px;width:${b.offsetWidth}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)`; };
  const say = (el, s) => { clearTimeout(t); if (!FX) { el.textContent = s; return; } let n = 0; const go = () => { el.textContent = s.slice(0, ++n); if (n < s.length) t = setTimeout(go, 26); }; go(); };
  const pick = (i, f) => { say($('[data-q]', P[k]), Q[k]); k = (i + B.length) % B.length; B.forEach((b, j) => b.setAttribute('aria-pressed', j === k)); P.forEach((p, j) => { p.classList.toggle('on', j === k); p.inert = j !== k; }); say($('[data-q]', P[k]), Q[k]); plate(); if (l.scrollWidth > l.clientWidth + 4) l.scrollTo({ left: B[k].offsetLeft - (l.clientWidth - B[k].offsetWidth) / 2, behavior: FX ? 'smooth' : 'auto' }); if (f) B[k].focus({ preventScroll: true }); };
  B.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(i + d, true); } }); });
  P.forEach((p, j) => { p.inert = j !== 0; }); plate(); const ro = new ResizeObserver(plate); [l, ...B].forEach((e) => ro.observe(e));
}
for (const box of $$('[data-checks]')) {
  const seg = $('.seg', box), B = $$('button', seg), hl = document.createElement('span'); let k = 0, own = false; hl.className = 'seg__hl'; hl.setAttribute('aria-hidden', 'true'); seg.prepend(hl);
  const put = () => { hl.style.width = B[k].offsetWidth + 'px'; hl.style.transform = `translateX(${B[k].offsetLeft}px)`; }, pick = (i) => { k = i; B.forEach((b, j) => b.setAttribute('aria-pressed', j === k)); box.classList.toggle('fixed', k === 1); put(); };
  B.forEach((b, i) => { b.addEventListener('click', () => { own = true; pick(i); }); b.addEventListener('keydown', (e) => { if (/Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); own = true; pick(1 - k); B[k].focus(); } }); });
  const ro = new ResizeObserver(put); [seg, ...B].forEach((e) => ro.observe(e)); let t; near($('.de-c__g', box), (v) => { clearTimeout(t); if (v && !own && FX) t = setTimeout(() => own || pick(1), 3200); }, '0px 0px -40% 0px');
}
