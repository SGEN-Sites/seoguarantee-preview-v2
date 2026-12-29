// /locations: the camera over the night map
import { FX, $, $$, clamp, near, tabs } from './site.js?v=7040fa34';
const lc = $('[data-lc]');
if (lc) {
  const world = $('.lc-world', lc), box = $('.lc-map', lc), ids = ['', 'nevada', 'california', 'arizona', 'texas', 'florida', 'elsewhere'], wide = matchMedia('(min-width:1000px)'), st = $$('.st', world);
  let v = 0, hi = false;
  // the picture at the full size of its source is only fetched once somebody looks closer
  const sharp = () => { if (hi) return; hi = true; const i = new Image(); i.className = 'hi'; i.alt = ''; i.decoding = 'async'; i.onload = () => i.decode().catch(() => {}).then(() => i.classList.add('ok')); i.src = new URL(world.dataset.hi, location.href).href; $('picture', world).after(i); };
  const fly = () => {
    const W = world.offsetWidth, HH = world.offsetHeight, x0 = world.offsetLeft, y0 = world.offsetTop, bw = box.clientWidth, bh = box.clientHeight; let z = 1, tx = 0, ty = 0;
    if (v > 0 && v < 6) { const b = st[v - 1].getBBox(), k = W / 1600, T = wide.matches ? [bw * .43, bw * .95 - (v === 5 ? 70 : 0), bh * .09, bh - 150] : [30, bw - (v === 5 ? 86 : v === 1 ? 66 : 30), 26, bh - 34]; z = Math.min((T[1] - T[0]) / (b.width * k), (T[3] - T[2]) / (b.height * k), wide.matches ? 5 : 7); tx = (T[0] + T[1]) / 2 - x0 - (b.x + b.width / 2) * k * z; ty = (T[2] + T[3]) / 2 - y0 - (b.y + b.height / 2) * k * z; }
    if (!wide.matches && (!v || v === 6)) ty = (bh - HH) / 2 - y0;
    if (v === 6 && wide.matches) { z = bw < 1280 ? .85 : .92; tx = bw * .375 - x0; ty = HH * .04; }
    for (const [n, q] of [['--tx', tx + 'px'], ['--ty', ty + 'px'], ['--z', z], ['--iz', 1 / z]]) world.style.setProperty(n, q);
  };
  const show = (i) => { v = i; lc.classList.toggle('sel', i > 0); lc.classList.toggle('zoom', i > 0 && i < 6); lc.classList.toggle('far', i === 6); $$('[data-v]', world).forEach((e) => e.classList.toggle('on', +e.dataset.v === i)); if (i) sharp(); fly(); };
  const t = tabs(lc); lc.addEventListener('tab', (e) => { show(e.detail); const h = ids[e.detail]; try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch {} });
  // the browser jumps by itself; scroll-margin in the style file makes it land on the map
  const hash = () => { const i = ids.indexOf(location.hash.slice(1)); if (i > 0) t.go(i); };
  // the states on the map can be clicked, too
  st.forEach((p, i) => { p.style.pointerEvents = 'fill'; p.style.cursor = 'pointer'; p.addEventListener('click', () => t.go(v === i + 1 ? 0 : i + 1)); });
  new ResizeObserver(fly).observe(box); fly(); hash(); addEventListener('hashchange', hash); setTimeout(() => lc.classList.add('up'), 250);
}

// ---- one search, five towns: moves on by itself until somebody chooses
const tw = $('[data-tw]');
if (tw) {
  const b = $('[data-tabs]', tw), t = tabs(b), dr = $('.lc-dr', tw); let k = 0, own = false, id = 0, self = false;
  const turn = (i) => { k = i; dr.style.setProperty('--k', i); };
  b.addEventListener('tab', (e) => { turn(e.detail); if (!self) { own = true; clearInterval(id); } });
  if (FX) near(tw, (v) => { clearInterval(id); if (v && !own) id = setInterval(() => { self = true; t.go((k + 1) % 5); self = false; }, 3400); }, '0px 0px -40% 0px');
}
$$('[data-bars]').forEach((el) => near(el, (v) => v && el.classList.add('in'), '0px 0px -12% 0px'));
