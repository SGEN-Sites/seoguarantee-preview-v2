// /our-team: depth between the room, the word and the two rows; and the fields: the chosen people come forward, the others step back into the dark
import { $, $$, FX, HOVER, PHONE, loop, clamp } from './site.js?v=bb869d2e';
const hero = $('.tm-h');
if (FX && hero) {
  const word = $('.tm-h__w', hero), room = $('.scene picture', hero), ps = $$('.tm-g__p', hero), back = ps.slice(0, 6), front = ps.slice(6); let mx = 0, x = 0, last = '';
  if (HOVER) hero.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; });
  loop(hero, () => {
    x += (mx - x) * .06; const y = Math.max(0, scrollY), ph = PHONE.matches, k = `${x.toFixed(3)} ${y}`; if (k === last) return; last = k;
    room.style.transform = `translate3d(${(-x * 8).toFixed(1)}px,${(y * .1).toFixed(1)}px,0)`; word.style.transform = `translate3d(${(-x * 14).toFixed(1)}px,${ph ? 0 : (y * .16).toFixed(1)}px,0)`;
    for (const b of back) b.style.translate = `${(-x * 22).toFixed(1)}px ${(y * (ph ? .03 : .05)).toFixed(1)}px`; for (const f of front) f.style.translate = `${(-x * 36).toFixed(1)}px 0`;
  });
}
const box = $('[data-who]'), wall = $('.tm-w'), li = $$('li', wall), keys = $$('.seg button', box).map((b) => b.dataset.k);
box.addEventListener('tab', (e) => {
  const k = keys[e.detail], pics = li.map((l) => $('.tm-w__i', l)), was = pics.map((p) => p.getBoundingClientRect()), mine = li.filter((l) => l.dataset.k === k);
  if (k) wall.dataset.on = k; else delete wall.dataset.on;
  for (const l of li) { const on = !k || l.dataset.k === k; l.classList.toggle('off', !on); l.classList.toggle('lead1', !!k && l === mine[mine.length - 1]); }
  if (!FX) return;
  pics.forEach((p, i) => { const a = was[i], b = p.getBoundingClientRect(); p.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.16,1,.3,1)' }); });
  li.forEach((l) => $$('h3,p', l).forEach((t) => t.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1 }], { duration: 620 })));
});
