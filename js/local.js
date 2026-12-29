// /services/local-seo
import { FX, $, $$, clamp, near, once, tabs } from './site.js?v=7040fa34';

// ---- search from anywhere. Invented weights, shown as an illustration: distance counts most, then the match, then how well known a business is
const box = $('[data-map]');
if (box) {
  const B = [[330, 268, .8, .5, 'Competitor A'], [742, 236, .62, .86, 'Competitor B'], [545, 520, .18, .16, 'Your business']], me = [.92, .9], on = [0, 0];
  const inner = $('.lo-map__i', box), you = $('.lo-you', box), rows = $$('.lo-res__r', box), ln = $$('.lo-ln path', box), why = $('[data-live]', box), num = $('[data-n]', box), bl = $$('.b', box).map((e) => ({ e, x: +e.dataset.x, y: +e.dataset.y }));
  let px = 470, py = 266, t = 0;
  const val = (i, k) => (i === 2 && on[k] ? me[k] : B[i][2 + k]), far = (i, x, y) => Math.hypot(B[i][0] - x, B[i][1] - y), score = (i, x, y) => 1.5 * Math.exp(-far(i, x, y) / 230) + .5 * val(i, 0) + .5 * val(i, 1);
  const order = (x, y) => [0, 1, 2].sort((a, b) => score(b, x, y) - score(a, x, y));
  for (const b of bl) b.e.style.transitionDelay = Math.round(far(2, b.x, b.y) * .9) + 'ms';
  const blocks = () => { let n = 0; for (const b of bl) { const f = order(b.x, b.y)[0] === 2; n += f; b.e.classList.toggle('on', f); for (const r of b.e.children) r.style.transitionDelay = b.e.style.transitionDelay; } num.textContent = `${n} of ${bl.length} blocks.`; };
  const say = (o) => { const w = o[0], c = [0, 1, 2].sort((a, b) => far(a, px, py) - far(b, px, py))[0], n = B[w][4], y = w === 2 ? 'You come' : n + ' comes'; return w === c ? `${y} first here: ${w === 2 ? 'you are' : 'it is'} the closest${val(w, 0) > .7 ? ' and a good match' : ''}.` : `${y} first here, although ${c === 2 ? 'you are' : B[c][4] + ' is'} closer: ${val(w, 1) > .8 && val(w, 0) > .8 ? 'a better match and better known' : val(w, 1) > .8 ? 'better known' : 'a better match for the search'}.`; };
  const put = () => {
    you.style.left = px / 10 + '%'; you.style.top = py / 7 + '%'; const o = order(px, py);
    o.forEach((i, r) => { rows[i].style.setProperty('--y', r); $('b', rows[i]).textContent = r + 1; }); rows.forEach((r, i) => { $('em', r).textContent = (far(i, px, py) / 210).toFixed(1) + ' mi'; ln[i].setAttribute('d', `M${px} ${py}L${B[i][0]} ${B[i][1]}`); ln[i].classList.toggle('w', i === o[0]); });
    clearTimeout(t); t = setTimeout(() => { const s = say(o); if (why.textContent !== s) why.textContent = s; }, 90);
  };
  const lim = () => { const r = inner.getBoundingClientRect(), p = inner.parentElement.getBoundingClientRect(); return [(p.left - r.left) / r.width * 1000, (p.right - r.left) / r.width * 1000, (p.top - r.top) / r.height * 700, (p.bottom - r.top) / r.height * 700, 1000 / r.width]; };
  const move = (x, y) => { const [a, b, c, d, k] = lim(); px = clamp(x, a + 40 * k, b - 40 * k); py = clamp(y, c + 44 * k, d - 40 * k); put(); };
  const at = (e) => { const r = inner.getBoundingClientRect(); move((e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 700); };
  let drag = false, x0 = 0, y0 = 0; const moved = () => box.classList.add('moved');
  you.addEventListener('pointerdown', (e) => { drag = true; you.setPointerCapture(e.pointerId); moved(); }); you.addEventListener('pointermove', (e) => { if (drag) at(e); }); for (const n of ['pointerup', 'pointercancel']) you.addEventListener(n, () => (drag = false));
  inner.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; }); inner.addEventListener('click', (e) => { if (e.target.closest('.lo-you') || Math.hypot(e.clientX - x0, e.clientY - y0) > 10) return; moved(); at(e); });
  you.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-28, 0], ArrowRight: [28, 0], ArrowUp: [0, -28], ArrowDown: [0, 28] }[e.key]; if (d) { e.preventDefault(); moved(); move(px + d[0], py + d[1]); } });
  for (const b of $$('[data-sw]', box)) b.addEventListener('click', () => { const k = +b.dataset.sw; on[k] = on[k] ? 0 : 1; b.setAttribute('aria-checked', !!on[k]); blocks(); put(); });
  inner.style.touchAction = 'pan-y'; put(); blocks();
}

// ---- things that switch on once when they come into view
const see = (el, m = '0px 0px -22% 0px') => near(el, (v) => v && el.classList.add('in'), m);
const mi = $('[data-min]'); if (mi) { $$('li', mi).forEach((l, i) => l.style.setProperty('--k', i)); see(mi); }
$$('[data-bars]').forEach((b) => see(b));

// ---- the profile fills in: by scrolling on wide screens, by itself on a phone, by choosing a part anywhere
const pr = $('[data-fill]');
if (pr) {
  const L = $$('.lo-pl li', pr), P = $$('.lo-gbp li', pr), wide = matchMedia('(min-width:1000px) and (min-height:560px)'); let k = -1, auto = 0, touched = false;
  const card = (i) => P.forEach((p, j) => { p.classList.toggle('ok', j <= i); p.classList.toggle('now', j === i); });
  const go = (i) => { if (i === k) return; k = i; L.forEach((l, j) => { l.classList.toggle('on', j === i); $('button', l).setAttribute('aria-expanded', j === i); }); card(i); };
  const pinned = () => FX && wide.matches, top = () => pr.getBoundingClientRect().top + scrollY - 76, room = () => pr.offsetHeight - innerHeight + 76;
  const run = () => { if (pinned()) go(clamp(Math.floor((scrollY - top()) / room() * 7.2), 0, 6)); };
  L.forEach((l, i) => $('button', l).addEventListener('click', () => { touched = true; clearInterval(auto); if (pinned()) scrollTo({ top: top() + room() * (i + .5) / 7.2, behavior: 'smooth' }); else { k === i && !wide.matches ? go(-2) : go(i); if (k < 0) card(6); } }));
  addEventListener('scroll', run, { passive: true }); go(0); run(); if (!FX) card(6);
  if (FX) near($('.lo-gbp', pr), (v) => { clearInterval(auto); if (!v || pinned() || touched) return; let i = 0; card(0); auto = setInterval(() => { card(++i); if (i >= 6) clearInterval(auto); }, 700); }, '0px 0px -30% 0px');
}

// ---- map grid: before and after
const gr = $('[data-gr]');
if (gr) {
  const s = $('.lo-px__s'), T = $$('i', gr), cap = $('[data-cap]'), W = ['Most of the grid outside the top 3. Nine spots were measured.', 'Top 3 across the whole grid, measured at 25 spots.'];
  const put = (t, a) => { const v = a ? t.dataset.b : t.dataset.a; t.textContent = v; t.className = v === '' ? 'no' : +v < 4 ? 'top' : ''; }; let wait = [];
  const show = (a) => { cap.textContent = W[a]; wait.forEach(clearTimeout); wait = []; T.forEach((t, i) => { if (!FX) return put(t, a); const d = ((i % 5) + (i / 5 | 0)) * 45; wait.push(setTimeout(() => t.classList.add('flip'), d), setTimeout(() => put(t, a), d + 260)); }); };
  // with motion the switch, the numbers and the line below start on "Before" together and turn over once
  if (FX) { $$('.seg button', s).forEach((b, i) => b.setAttribute('aria-pressed', !i)); T.forEach((t) => put(t, 0)); }
  const go = tabs(s).go; let au = 0, hand = false; s.addEventListener('tab', (e) => { hand = true; clearTimeout(au); show(e.detail); }); cap.textContent = W[FX ? 0 : 1];
  if (FX) { const o = near(gr, (v) => { if (v) { o.disconnect(); if (!hand) au = setTimeout(() => go(1), 1500); } }, '0px 0px -34% 0px'); }
}
