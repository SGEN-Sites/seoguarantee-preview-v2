// A film that moves with your scroll: numbered pictures on one canvas. All pictures are fetched small and compressed, coarse ones first,
// and only the few around the moment you are looking at are held unpacked, so a phone never carries the whole film in memory.
import { ROOT, FX, PHONE, $, clamp, near, once, pinned } from './site.js?v=7040fa34';
const pad = (n) => String(n).padStart(4, '0');
/**
 * film(section, {name:'places', l:64, p:52, map:(x)=>frame 0..1, on:(x, frame)=>{}})
 * The section is tall; inside it one sticky box holds .seq (canvas goes in here) over its still picture. Without motion, data or scripts the still stays.
 */
export function film(el, { name, l, p, map = (x) => x, on = () => {}, ease = .14, ahead = '140% 0px' } = {}) {
  const box = $('.seq', el); if (!FX || navigator.connection?.saveData) { return null; }
  const cv = document.createElement('canvas'), c = cv.getContext('2d', { alpha: false }); cv.setAttribute('aria-hidden', 'true');
  let set = null, live = false, last = -1, alive = true;
  const open = () => {
    const k = PHONE.matches ? 'p' : 'l', n = k === 'p' ? p : l, S = { k, n, blob: new Array(n), bit: new Map(), busy: new Set(), at: 0, dead: false }; set = S; last = -1;
    // coarse to fine: every 8th picture first, so there is something true to show at once
    const order = []; for (const st of [8, 4, 2, 1]) for (let i = 0; i < n; i += st) if (!order.includes(i)) order.push(i); if (!order.includes(n - 1)) order.splice(1, 0, n - 1);
    let q = 0; const pull = async () => { while (q < order.length && !S.dead) { const i = order[q++]; try { const r = await fetch(`${ROOT}a/seq/${name}-${k}/${pad(i)}.webp`); if (!r.ok) throw 0; S.blob[i] = await r.blob(); need(S); } catch { /* a missing picture is skipped, its neighbour stands in */ } } };
    for (let i = 0; i < (k === 'p' ? 4 : 6); i++) pull();
  };
  const REACH = () => (set.k === 'p' ? 4 : 7);
  const need = (S) => { if (S.dead) return; const r = REACH(); for (const [i, b] of S.bit) if (Math.abs(i - S.at) > r + 3) { b.close?.(); S.bit.delete(i); } for (let d = 0; d <= r; d++) for (const i of d ? [Math.round(S.at) + d, Math.round(S.at) - d] : [Math.round(S.at)]) { if (i < 0 || i >= S.n || S.bit.has(i) || S.busy.has(i) || !S.blob[i] || S.busy.size > 3) continue; S.busy.add(i); createImageBitmap(S.blob[i]).then((b) => { S.busy.delete(i); if (S.dead) return b.close?.(); S.bit.set(i, b); last = -1; need(S); }).catch(() => S.busy.delete(i)); } };
  const size = () => { const r = box.getBoundingClientRect(); if (!r.width) return; const q = Math.min(devicePixelRatio, set?.k === 'p' ? 2 : 1.5); cv.width = Math.round(r.width * q); cv.height = Math.round(r.height * q); last = -1; };
  const put = (b, a) => { const s = getComputedStyle(box), at = (n) => { const v = parseFloat(s.getPropertyValue(n)); return (Number.isFinite(v) ? v : 50) / 100; }, ox = at('--ox'), oy = at('--oy'), k = Math.max(cv.width / b.width, cv.height / b.height), w = b.width * k, h = b.height * k; c.globalAlpha = a; c.drawImage(b, (cv.width - w) * ox, (cv.height - h) * oy, w, h); };
  const close = (S, i) => { let m = -1, d = 1e9; for (const j of S.bit.keys()) if (Math.abs(j - i) < d) { d = Math.abs(j - i); m = j; } return m; };
  const draw = (f) => {
    const S = set; if (!S) return; S.at = f * (S.n - 1); need(S); if (Math.abs(S.at - last) < .004) return; const a = Math.floor(S.at), r = S.at - a, A = S.bit.get(a), B = S.bit.get(Math.min(S.n - 1, a + 1));
    if (A) { put(A, 1); if (r > .02 && B) put(B, r); last = B || r <= .02 ? S.at : -1; } else { const m = close(S, S.at); if (m < 0) return; put(S.bit.get(m), 1); last = -1; } c.globalAlpha = 1; if (!live) { live = true; box.append(cv); box.classList.add('live'); }
  };
  once(el, () => { open(); size(); new ResizeObserver(size).observe(box); }, ahead);
  PHONE.addEventListener('change', () => { if (!set || !alive) return; set.dead = true; for (const b of set.bit.values()) b.close?.(); open(); size(); });
  // far away, everything unpacked is given back
  near(el, (v) => { if (!v && set) { for (const b of set.bit.values()) b.close?.(); set.bit.clear(); last = -1; } }, '220% 0px');
  let fx = -1; pinned(el, (x) => { const f = clamp(map(x)); fx = f; draw(f); on(x, f); }, { ease });
  return { get frame() { return fx; } };
}
/** holds: steps([[0,.1,0,0],[.1,.3,0,.33],...]) = between scroll a and b the film runs from f to g, softly */
export const steps = (list) => (x) => { for (const [a, b, f, g] of list) if (x <= b) { const t = clamp((x - a) / Math.max(1e-6, b - a)); return f + (g - f) * (t * t * (3 - 2 * t)); } return list[list.length - 1][3]; };
