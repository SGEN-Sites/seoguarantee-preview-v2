// AI search: the answer that builds itself from what is switched on, and the question that fans out
import { FX, $, $$, near, once, tabs } from './site.js?v=7040fa34';
const Q = [
  { q: 'Who can fix my AC today?', i: 'For AC repair today, these companies look like the best fit:', d: { services: 'repairs AC units nearby,', hours: 'is open until 8 pm,', reviews: 'and recent reviews mention same-day visits.' }, o: ['repairs AC units and lists its prices.', 'takes calls in the evening.'] },
  { q: 'Best family dentist nearby?', i: 'For a family dentist close by, these practices come up most often:', d: { services: 'sees children and adults,', hours: 'opens on Saturdays,', reviews: 'and recent reviews mention patience with kids.' }, o: ['explains first visits on its website.', 'offers appointments after work.'] },
  { q: 'Which law firm handles business disputes?', i: 'For a business dispute, these firms describe this kind of work:', d: { services: 'handles contract disputes,', hours: 'takes calls until 6 pm,', reviews: 'and recent reviews mention clear answers.' }, o: ['has a page on business litigation.', 'lists its lawyers and their fields.'] }
];
const WHY = { services: 'Your services read differently from place to place, so it cannot be sure what you do.', page: 'There is no page on your site it could quote or link.', hours: 'Your hours disagree, so it leaves them out.', reviews: 'Nothing recent says how the work went.' };
const box = $('[data-ask]');
if (box) {
  const sw = $$('.ai-s', box), me = $('.ai-l .me', box), none = $('.ai-l .none', box), others = $$('.ai-l li:not(.me,.none)', box), v = $('[data-v]', box), qEl = $('[data-q]', box), iEl = $('[data-i]', box); let k = 0, timer = 0, auto = 0, touched = false;
  const on = (x) => sw.find((s) => s.dataset.k === x).getAttribute('aria-checked') === 'true';
  const state = () => {
    const n = sw.filter((s) => s.getAttribute('aria-checked') === 'true').length, named = on('services') && n >= 2, linked = named && on('page'), pos = !named ? 2 : n === 4 ? 0 : n === 3 ? 1 : 2, d = Q[k];
    me.classList.toggle('gone', !named); none.classList.toggle('gone', named); me.classList.toggle('link', linked); me.style.setProperty('--y', pos); $('b', me).textContent = pos + 1;
    others.forEach((o, j) => { const y = named && j >= pos ? j + 1 : j; o.style.setProperty('--y', y); $('b', o).textContent = y + 1; $('[data-o]', o).textContent = d.o[j]; });
    for (const s of $$('[data-d]', me)) { s.textContent = d.d[s.dataset.d]; s.hidden = !on(s.dataset.d); }
    const vis = $$('[data-d]', me).filter((s) => !s.hidden); vis.forEach((s, j) => { let t = d.d[s.dataset.d].replace(/^and /, ''); if (vis.length > 1 && j === vis.length - 1) t = 'and ' + t; s.textContent = t.replace(/[,.]$/, '') + (j === vis.length - 1 ? '.' : vis.length > 2 ? ',' : ''); });
    for (const s of $$('[data-s]', box)) s.classList.toggle('off', !named || !on(s.dataset.s));
    const miss = ['services', 'page', 'reviews', 'hours'].find((x) => !on(x)); v.dataset.on = linked ? 2 : named ? 1 : 0;
    $('b', v).textContent = !named ? 'You are left out.' : linked ? (n === 4 ? 'Named first, and linked.' : 'Named and linked.') : 'Named, but not linked.';
    $('span', v).textContent = n === 4 ? 'Everything about you agrees, so you can be the answer.' : !named && on('services') ? 'It knows what you do, but nothing else backs it up yet.' : WHY[miss];
  };
  const write = (el, text, done) => { clearTimeout(timer); if (!FX) { el.textContent = text; return done?.(); } let i = 0; el.classList.add('type-on'); const step = () => { el.textContent = text.slice(0, ++i) || '​'; if (i < text.length) timer = setTimeout(step, 24); else { el.classList.remove('type-on'); done?.(); } }; step(); };
  const askIt = (first) => { const l = [me, ...others]; if (FX && !first) [...l, none].forEach((x) => x.classList.add('gone')); write(qEl, Q[k].q, () => { iEl.textContent = Q[k].i; state(); if (FX && !first) { const was = me.classList.contains('gone'); [...l, none].forEach((x) => x.classList.add('gone')); const seq = [...others, was ? none : me].sort((a, b) => a.style.getPropertyValue('--y') - b.style.getPropertyValue('--y')); seq.forEach((x, j) => setTimeout(() => x.classList.remove('gone'), 120 + j * 200)); } }); };
  const flip = (s, to) => { s.setAttribute('aria-checked', to ?? s.getAttribute('aria-checked') !== 'true'); state(); };
  sw.forEach((s) => s.addEventListener('click', () => { touched = true; clearTimeout(auto); flip(s); }));
  const tb = $('[data-tabs]', box); tb.addEventListener('tab', (e) => { touched = true; clearTimeout(auto); k = e.detail; askIt(); }); tabs(tb);
  if (FX) { sw.forEach((s, i) => s.setAttribute('aria-checked', i === 0)); state(); once($('.ai-b', box), () => { askIt(true); const run = (i) => { if (touched || i > 3) return; flip(sw[i], true); auto = setTimeout(run, 1500, i + 1); }; auto = setTimeout(run, 3000, 1); }, '-30% 0px'); } else state();
}
const fan = $('[data-fan]'); if (fan) once(fan, () => fan.classList.add('go'), '-6% 0px');
