// The video page: one player for all films. A film chosen on the wall travels to the screen; the wall shows which one is on.
import { FX, $, $$, near } from './site.js?v=7040fa34';
import { player } from './player.js?v=7040fa34';
const box = $('[data-vi]'), stage = $('[data-stage]', box), scr = $('.vi__b', stage), T = $('[data-t]', stage), S = $('[data-s]', stage), films = $$('a[data-video]', box), names = { intro: 'James Compton' };
const P = player(scr, { onfilm: (f) => { T.textContent = f.title; T.style.setProperty('--c', f.title.length); S.innerHTML = `${names[f.group] || f.name}<i>, ${f.len}</i>`; for (const a of films) { const on = a.dataset.video === f.slug; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); } } });
P.load('intro');
/** the still leaves the wall and lands on the screen */
const fly = (a) => {
  const im = $('img', a), r = im.getBoundingClientRect(), t = $('.pl__s', scr).getBoundingClientRect(); if (!FX || !r.width || t.bottom < 0 || t.top > innerHeight) return; const c = new Image(); c.src = im.currentSrc || im.src; c.alt = ''; c.className = 'vi__f'; Object.assign(c.style, { left: t.left + 'px', top: t.top + 'px', width: t.width + 'px', height: t.height + 'px' }); document.body.append(c);
  c.animate([{ transform: `translate(${r.left - t.left}px,${r.top - t.top}px) scale(${r.width / t.width},${r.height / t.height})` }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.7,0,.16,1)', fill: 'both' }).finished.then(() => c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' }).finished).then(() => c.remove(), () => c.remove());
};
for (const a of films) a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); fly(a); P.load(a.dataset.video, { play: true }); });
const order = ['intro', ...films.map((a) => a.dataset.video)];
// what the end of a film offers is the next one on the wall, the same film the button Next brings
const after = () => order[(order.indexOf(P.film.slug) + 1) % order.length], end = $('.pl__e', scr); new MutationObserver(() => { if (!end.hidden && !$('div', end).hidden) { const a = films.find((x) => x.dataset.video === after()); $('[data-n] span', end).textContent = a ? a.dataset.title : 'First Page SEO Guarantee introduction'; } }).observe(end, { attributes: true, attributeFilter: ['hidden'] });
scr.addEventListener('click', (e) => { if (!e.target.closest('[data-n]')) return; e.stopPropagation(); P.load(after(), { play: true }); }, true);
for (const b of $$('[data-step]', stage)) b.addEventListener('click', () => { const i = order.indexOf(P.film.slug); P.load(order[(i + +b.dataset.step + order.length) % order.length], { play: !P.el.paused }); });
near(stage, (on) => { if (!on) P.pause(); }, '0px');
// on phones the screen gets a ground of its own once it stands still
const set = () => stage.classList.toggle('st', stage.getBoundingClientRect().top <= document.querySelector('.hd').offsetHeight + 2); addEventListener('scroll', set, { passive: true }); set();
