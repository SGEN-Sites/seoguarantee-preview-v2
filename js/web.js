// Web design: a hundred pages, six panes that close into one page, a wait in real seconds, one booking, two tracks, four films, the answers
import { FX, HOVER, $, $$, clamp, near, once, loop } from './site.js?v=bb869d2e';
const H = document.documentElement, S = (x) => x * x * (3 - 2 * x);

// ---- ninety-seven pages go dark
const hp = $('[data-hp]'); if (hp) once($('.hp__v', hp), () => hp.classList.add('in'), '-26% 0px');

// ---- six panes. Scrolling closes them one after another; choosing a name opens the page again and brings that pane to the front
const wl = $('[data-wl]');
if (wl) {
  const st = $('.wl__s', wl), ps = $$('.wp', wl), its = $$('.wl__i', wl), bs = $$('[data-l]', wl), to = $$('[data-to]', wl), wide = matchMedia('(min-width:1000px) and (min-aspect-ratio:1/1) and (min-height:600px)');
  const N = ps.length, cur = ps.map(() => ({ z: 0, o: 0, a: 0, m: 1, q: 1 })), cam = { rx: 0, ry: 0, sc: 1, tx: 0 }, NEW = -1, SHUT = -2; let pick = NEW, at = 0, act = -1, last = 0, t0 = 0, moving = true;
  const prog = () => { if (!wide.matches) return t0 ? clamp((performance.now() - t0) / 2300) : 0; const r = wl.getBoundingClientRect(); return clamp((-r.top + innerHeight * .1) / (innerHeight * 1.75)); };
  const show = (i) => { if (i === act) return; act = i; its.forEach((e, j) => e.classList.toggle('on', j === i)); bs.forEach((b, j) => b.setAttribute('aria-expanded', j === i)); };
  let shut = null; const open = (s = pick < 0) => { if (s === shut) return; shut = s; to[0].setAttribute('aria-pressed', s); to[1].setAttribute('aria-pressed', !s); };
  const aim = () => {
    const gap = wide.matches ? 17 : 15; let c;
    if (pick >= 0) { let k = 0; return { cam: wide.matches ? { rx: 8, ry: -25, sc: .9, tx: 1 } : { rx: 7, ry: -20, sc: .82, tx: 0 }, p: ps.map((_, i) => (i === pick ? { z: gap * 1.1, o: 1, a: 1, m: 1, q: 1 } : { z: -gap * .62 * ++k + gap * .4, o: .8, a: 0, m: .5, q: .3 })) }; }
    c = pick === SHUT ? 9 : prog() * 7.4 - .5; const o = ps.map((_, i) => 1 - S(clamp(c - i))), O = o.reduce((a, b) => a + b) / N, up = o.map((_, i) => o.slice(1, i + 1).reduce((a, b) => a + b, 0)), t = S(O), k = clamp(c, 0, N - 1);
    // one pane at a time is read; while it is, what stands on the others steps back so that no word lies over another
    const a = ps.map((_, i) => (wide.matches && c > .1 && Math.round(k - .25) === i ? S(clamp((.57 - Math.abs(c - i - .25)) * 7)) : 0)), lit = Math.max(...a);
    return { cam: { rx: 13 * t, ry: -38 * t, sc: 1 - .31 * t, tx: (wide.matches ? 5 : 1) * t }, p: ps.map((_, i) => ({ z: (up[i] - .5 * up[N - 1]) * gap, o: o[i], a: a[i], m: a[i] ? 1 : 1 - .3 * lit, q: a[i] ? 1 : 1 - .88 * lit })), c };
  };
  const put = () => { ps.forEach((p, i) => { const c = cur[i]; for (const k in c) p.style.setProperty('--' + k, c[k].toFixed(3)); }); for (const k in cam) st.style.setProperty('--' + k, cam[k].toFixed(3)); };
  const step = (e) => { const g = aim(); let d = 0; g.p.forEach((q, i) => { for (const k in q) { const v = (q[k] - cur[i][k]) * e; cur[i][k] += v; d = Math.max(d, Math.abs(v) * (k === 'z' ? 1 : 10)); } }); for (const k in g.cam) { const v = (g.cam[k] - cam[k]) * e; cam[k] += v; d = Math.max(d, Math.abs(v)); } if (d > .004 || moving) put(); moving = d > .004; return g; };
  const choose = (i) => { pick = i; at = prog(); if (i >= 0) { last = i; show(i); } open(); if (!FX) { step(1); put(); } else moving = true; };
  bs.forEach((b, i) => { b.addEventListener('click', () => choose(pick === i ? SHUT : i)); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + N) % N; bs[n].focus(); choose(n); } }); });
  to[0].addEventListener('click', () => choose(SHUT)); to[1].addEventListener('click', () => choose(Math.max(0, last)));
  if (FX) {
    const o = near($('.wl__v', wl), (v) => { if (v && !wide.matches && !t0) { t0 = performance.now(); o.disconnect(); } }, '-30% 0px');
    let first = true; loop(wl, () => { if (pick !== NEW && wide.matches && Math.abs(prog() - at) > .1) { pick = NEW; open(); } const g = step(first ? 1 : .13); first = false; if (pick < 0) open(g.c >= N - .4); if (pick === NEW && wide.matches) { const i = clamp(Math.floor(g.c + .25), 0, N - 1); show(i); last = i; } else if (pick === NEW && act < 0) { show(0); } });
  } else { show(0); step(1); pick = SHUT; step(1); put(); }
}

// ---- how long is a second?
const ld = $('[data-load]');
if (ld) {
  const rng = $('[data-sec]', ld), clock = $('[data-clock]', ld), say = $('[data-say]', ld), go = $('[data-go-load]', ld), f = (v) => v.toFixed(1); let id = 0;
  const word = (v) => (v <= 2.5 ? "2.5 seconds or less: good by Google's own threshold." : `${f(v)} seconds: slower than the 2.5 seconds Google rates as good.`);
  const set = () => { cancelAnimationFrame(id); ld.classList.remove('busy'); const v = +rng.value; clock.textContent = f(v); rng.style.setProperty('--f', (v - 1) / 7); rng.setAttribute('aria-valuetext', f(v) + ' seconds'); say.textContent = word(v); };
  const run = () => { const v = +rng.value; cancelAnimationFrame(id); ld.classList.remove('busy'); ld.style.setProperty('--s', v + 's'); void ld.offsetWidth; ld.classList.add('busy'); say.textContent = 'Loading. Your customer is waiting.'; const t0 = performance.now(), step = (t) => { const s = clamp((t - t0) / 1000, 0, v); clock.textContent = f(s); if (s < v) id = requestAnimationFrame(step); else { ld.classList.remove('busy'); say.textContent = word(v); } }; id = requestAnimationFrame(step); };
  rng.addEventListener('input', set); go.addEventListener('click', run); set();
}

// ---- one booking, three places
const au = $('[data-auto]');
if (au) {
  const sl = $$('.bk__w button', au), out = $$('[data-t]', au); let t = 0;
  sl.forEach((b) => b.addEventListener('click', () => { sl.forEach((x) => x.setAttribute('aria-pressed', x === b)); au.classList.remove('sent'); }));
  $('[data-book]', au).addEventListener('click', () => { clearTimeout(t); const w = sl.find((b) => b.getAttribute('aria-pressed') === 'true').textContent; au.classList.remove('sent'); void au.offsetWidth; t = setTimeout(() => { out.forEach((o) => (o.textContent = w)); au.classList.add('sent'); }, FX ? 60 : 0); });
}

// ---- two tracks
const tw = $('[data-tw]'); if (tw) { const b = $$('.tw__c button', tw); b.forEach((x, i) => x.addEventListener('click', () => { tw.dataset.k = i; b.forEach((y) => y.setAttribute('aria-pressed', y === x)); })); }

// ---- the strip of films opens where you point
for (const g of $$('.fs__g')) { const l = $$('a', g), on = (a) => l.forEach((x) => x.classList.toggle('on', x === a)); l.forEach((a) => { if (HOVER) a.addEventListener('pointerenter', () => on(a)); a.addEventListener('focus', () => on(a)); }); }

// ---- where the answer has its own place, one question always stays open
const qq = $('[data-qq]'), side = matchMedia('(min-width:1000px)'); if (qq) $$('summary', qq).forEach((s) => s.addEventListener('click', (e) => { if (side.matches && s.parentElement.open) e.preventDefault(); }));
