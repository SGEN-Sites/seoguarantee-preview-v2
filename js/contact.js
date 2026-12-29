// /contact-us: the lens answers while you type. It shows only the letters you write; nothing is read or fetched before you press the button
import { FX, $, $$ } from './site.js?v=bb869d2e';
import { cleanSite } from './logic.js?v=bb869d2e';
{ const f = $('.ct-h form[data-ask]'), i = $('[data-website]', f), L = $('.ct-l'), W = $('.ct-l__w', L); let last = '';
  const put = () => {
    const s = i.value.trim().replace(/^https?:\/*/i, '').replace(/^www\./i, '').replace(/\/+$/, '').slice(0, 44), ok = !!cleanSite(s).url, dot = s.lastIndexOf('.'), rows = dot > 2 ? [s.slice(0, dot), s.slice(dot)] : [s], n = s.length; let k = 0;
    // each letter gets sharper as the next ones follow; a complete address is sharp from end to end
    W.replaceChildren(...rows.map((r) => { const l = document.createElement('span'); for (const c of r) { const e = document.createElement('i'), far = n - 1 - k; e.textContent = c; e.style.setProperty('--b', ok ? 0 : [1.1, .8, .55, .35, .2][far] ?? .12); if (FX && n === last.length + 1 && far === 0) e.className = 'new'; l.append(e); k++; } return l; }));
    L.style.setProperty('--fs', Math.min(11.5, 118 / Math.max(6, ...rows.map((r) => r.length))) + 'cqw'); L.style.setProperty('--a', (n * 2.4).toFixed(1) + 'deg'); L.classList.toggle('typed', n > 0); L.classList.toggle('sharp', ok); last = s; };
  i.addEventListener('input', put); if (i.value) put(); addEventListener('pageshow', () => i.value && put());
}
// five questions, one answer: on wide screens one of them is always open
{ const wide = matchMedia('(min-width:1000px) and (min-aspect-ratio:1/1)'), ds = $$('.ct-q details'); for (const d of ds) $('summary', d).addEventListener('click', (e) => { if (wide.matches && d.open) e.preventDefault(); }); const one = () => { if (wide.matches && !ds.some((d) => d.open)) ds[0].open = true; }; wide.addEventListener('change', one); }
// the complete form: a message goes as soon as its field is right again. "No, I don't" takes the address question away; an address already typed above is there when the form opens
{ const f = $('.ct-f form'), site = $('[data-site]', f), own = $('[name=website]', f), clean = (b) => { b.classList.remove('bad'); $('.err', b)?.remove(); $$('[aria-invalid]', b).forEach((x) => x.removeAttribute('aria-invalid')); };
  const has = () => { const no = $('[value=no]', f).checked; site.inert = no; if (no) clean(site); };
  f.addEventListener('input', (e) => { const b = e.target.closest('.bad'); if (b) clean(b); }); f.addEventListener('change', (e) => e.target.name === 'has_website' && has()); addEventListener('pageshow', has); f.addEventListener('reset', () => setTimeout(has));
  $('.ct-f').addEventListener('toggle', (e) => { const v = $('.ct-h [data-ask] [data-website]').value.trim(); if (!e.target.open || !v || own.value || $('[name=has_website]:checked', f)) return; own.value = v; $('[value=yes]', f).checked = true; }); }
