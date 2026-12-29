// /industries/dental: ten marks on the arch, the three gaps in the line of a visit.
import { FX, HOVER, $, $$, clamp } from './site.js?v=bb869d2e';

// ---- the arch. Press a mark, use the arrow keys, or draw the light along the gold line. Below 1000 px the marks are a list, one open
{ const s = $('[data-kinds]'), w = $('.pr__w', s), it = $$('.pr__i', s), bs = it.map((x) => $('button', x)), g = $('.pr__g', s), wide = matchMedia('(min-width:1000px) and (min-aspect-ratio:1/1)'); let k = 0, drag = false;
  const put = () => { if (k < 0) return; const r = w.getBoundingClientRect(), c = getComputedStyle(it[k]), a = $('.pr__s', s).getBoundingClientRect(); g.style.transform = `translate(${c.getPropertyValue('--u') * r.width}px,${c.getPropertyValue('--y') * a.height}px)`; g.classList.add('on'); };
  const set = (i) => { k = i; it.forEach((x, j) => x.classList.toggle('on', j === i)); bs.forEach((b, j) => b.setAttribute('aria-expanded', j === i)); if (wide.matches) put(); };
  bs.forEach((b, i) => { b.addEventListener('click', () => { if (wide.matches) return set(i); const y = b.getBoundingClientRect().top; set(i === k ? -1 : i); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); if (k === i && (y > innerHeight * .42 || y < 60)) scrollBy({ top: b.getBoundingClientRect().top - 84, behavior: FX ? 'smooth' : 'instant' }); });
    b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + bs.length) % bs.length; bs[n].focus({ preventScroll: wide.matches }); if (wide.matches) set(n); }); });
  const at = (e) => { const r = w.getBoundingClientRect(); return clamp(Math.floor((e.clientX - r.left) / r.width * it.length), 0, it.length - 1); };
  w.addEventListener('pointerdown', (e) => { if (!wide.matches || e.button || e.pointerType === 'touch') return; const a = $('.pr__s', s).getBoundingClientRect(); if (e.clientY > a.bottom + 70) return; drag = true; }); addEventListener('pointermove', (e) => { if (drag) { const i = at(e); if (i !== k) set(i); } }); addEventListener('pointerup', () => (drag = false)); w.addEventListener('dragstart', (e) => e.preventDefault());
  if (wide.matches) put(); new ResizeObserver(() => wide.matches && put()).observe(w); wide.addEventListener('change', () => { if (wide.matches && k < 0) set(0); });
}

// ---- the visit. The light comes from the phone and runs as far as the first gap that is still open
{ const s = $('[data-gaps]'), it = $$('.gp__i', s);
  it.forEach((x) => { for (const c of ['ln', 'br']) { const l = document.createElement('i'); l.className = c; l.setAttribute('aria-hidden', 'true'); x.append(l); } });
  const flow = () => { let on = true, n = 0; it.forEach((x) => { x.classList.toggle('in', on); on &&= x.classList.contains('ok'); if (on && !x.classList.contains('lit')) $('.ln', x).style.transitionDelay = n++ * .42 + 's'; else $('.ln', x).style.transitionDelay = '0s'; x.classList.toggle('lit', on); }); };
  it.forEach((x) => { const b = $('button', x); b.addEventListener('click', () => { const v = !x.classList.contains('ok'); x.classList.toggle('ok', v); $('span', b).textContent = v ? 'What patients meet' : 'After we fix it'; flow(); }); });
}
