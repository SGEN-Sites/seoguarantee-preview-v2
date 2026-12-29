// sitemap: typing keeps only the pages that match; Enter opens the first one
import { $, $$ } from './site.js?v=f568fe79';
const I = $('#sf');
if (I) {
  const L = $$('[data-find]'), G = $$('.sg,.sr,.sr__k,.sr__t'), n = $('[data-count]'), all = n.textContent, none = $('[data-none]'), syn = { dentist: 'dental', dentists: 'dental', price: 'guarantee works|guarantee terms', prices: 'guarantee works|guarantee terms', cost: 'guarantee works|guarantee terms', map: 'map|local', maps: 'map|local', phone: 'contact', email: 'contact', clients: 'client', reviews: 'review', chatgpt: 'ai|chatgpt', team: 'team|people' };
  const run = () => {
    const w = I.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let k = 0;
    L.forEach((l) => { const t = ' ' + l.dataset.find, ok = w.every((x) => (syn[x] ? syn[x].split('|').concat(x) : [x]).some((y) => (y.length < 3 ? t.includes(' ' + y) : t.includes(y)))); l.hidden = !ok; k += ok; });
    G.forEach((g) => (g.hidden = !$('[data-find]:not([hidden])', g))); none.hidden = k > 0; $('.sq').hidden = w.length > 0; $('.sm').classList.toggle('flt', w.length > 0); n.textContent = w.length ? `${k} page${k === 1 ? '' : 's'} found${k ? '. Press Enter for the first one' : ''}` : all;
  };
  I.addEventListener('input', run); I.addEventListener('keydown', (e) => { if (e.key === 'Enter' && I.value.trim()) { const a = $('[data-find]:not([hidden]) a'); if (a) a.click(); } }); if (I.value) run();
}
