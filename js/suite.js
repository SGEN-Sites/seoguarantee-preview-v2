import { FX, $, $$, near, walk } from './site.js?v=7040fa34';
// the house: the windows light up in turn until somebody reaches for one
{ const h = $('[data-house]'), li = $$('.su-w li', h), say = $$('.su-say span', h); let k = 0, t = 0, own = true, on = false;
  const go = (i) => { k = i; li.forEach((l, j) => l.classList.toggle('on', j === i)); say.forEach((s, j) => s.classList.toggle('on', j === i)); };
  const tick = () => { clearTimeout(t); if (own && on && FX) t = setTimeout(() => { go((k + 1) % 6); tick(); }, 2600); };
  li.forEach((l, i) => { const a = $('a', l); let ready = false; const take = () => { own = false; clearTimeout(t); go(i); };
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') take(); }); a.addEventListener('focus', take);
    a.addEventListener('pointerdown', (e) => { ready = e.pointerType === 'mouse' || (!own && k === i); }); a.addEventListener('click', (e) => { if (e.detail && !ready) { e.preventDefault(); take(); } }); });
  $('.su-w', h).addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { own = true; tick(); } }); near(h, (v) => { on = v; tick(); }, '-20% 0px'); }
// six vendors or one team: the papers fold into one plan. It shows itself once, then it is yours
{ const g = $('.su-one__g'), d = $('.su-desk'); let touched = false; g.addEventListener('tab', (e) => { touched = true; d.classList.toggle('one', e.detail === 1); });
  if (FX) { const o = near(d, (v) => { if (v) { o.disconnect(); setTimeout(() => { if (!touched) $$('.seg button', g)[1].click(); }, 2600); } }, '-30% 0px'); } }
// the wall of services, and which group you are walking past
$$('.su-sv').forEach((e) => { const p = $$('.su-sv__k p', e); walk(e, (x) => p.forEach((q, i) => q.classList.toggle('on', (x > .5 ? 1 : 0) === i))); });
{ const m = $('[data-line]'); if (m) { if (FX) { const o = near(m, (v) => { if (v) { m.classList.add('go'); o.disconnect(); } }, '0px 0px -20% 0px'); } else m.classList.add('go'); } }
// industries: reach for a name, see the room
{ const li = $$('[data-ind] li'), ps = $$('.su-in__p>*'); const go = (i) => { if (li[i].classList.contains('on')) return; ps.forEach((p, j) => { p.classList.toggle('was', p.classList.contains('on')); p.classList.toggle('on', j === i); }); li.forEach((l, j) => l.classList.toggle('on', j === i)); }; li.forEach((l, i) => { l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') go(i); }); l.addEventListener('focusin', () => go(i)); }); }
