// case studies: before and after (the six phrases, the ten cards), the dividers on the reports, the patient's search
import { FX, $, $$, clamp, near, tabs } from './site.js?v=7040fa34';
const D = document, mix = (a, b, t) => a + (b - a) * t;

// ---- key phrases: "Before" is shown when you arrive, then the phrases move by themselves once; after that the switch is yours
for (const s of $$('[data-bf]')) {
  const box = $('[data-tabs]', s), t = tabs(box); let own = false; box.addEventListener('tab', (e) => s.classList.toggle('aft', e.detail === 1)); $('.seg', s).addEventListener('pointerdown', () => (own = true)); $('.seg', s).addEventListener('keydown', () => (own = true));
  if (FX) { t.go(0); const o = near(s, (on) => { if (!on) return; o.disconnect(); setTimeout(() => own || t.go(1), s.classList.contains('bd') ? 260 : 480); }, s.classList.contains('bd') ? '0px 0px -30% 0px' : '0px 0px -38% 0px'); }
}

// ---- the divider follows the range input: mouse, touch and arrow keys
for (const f of $$('[data-ba]')) {
  const v = $('.ba__v', f), r = $('input', f), end = +r.value; let own = false; const set = (x) => v.style.setProperty('--x', x); r.addEventListener('input', () => { own = true; set(r.value); });
  if (FX) { set(94); const o = new IntersectionObserver((es) => { if (!es.some((e) => e.isIntersecting) || f.closest('[inert]')) return; o.disconnect(); let t0; const go = (t) => { t0 ||= t; const k = clamp((t - t0 - 250) / 1100); if (own) return; set(mix(94, end, 1 - (1 - k) ** 3).toFixed(2)); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }, { threshold: .45 }); o.observe(v); f.closest('[data-tabs]')?.addEventListener('tab', () => { o.unobserve(v); if (!own) o.observe(v); }); }
  $('[data-zoom]', f).addEventListener('click', (e) => zoom(f, e.currentTarget));
}
let dz; function zoom(f, from) {
  if (!dz) { dz = D.createElement('dialog'); dz.className = 'cz'; dz.innerHTML = '<div class="cz__b"><h2 id="cz-t"></h2><button type="button">Close</button></div><div class="cz__g"></div>'; dz.setAttribute('aria-labelledby', 'cz-t'); D.body.append(dz); $('button', dz).onclick = () => dz.close(); dz.addEventListener('click', (e) => e.target === dz && dz.close()); dz.addEventListener('close', () => { D.documentElement.style.overflow = ''; dz._f.focus({ preventScroll: true }); }); }
  dz._f = from; $('h2', dz).textContent = f.dataset.t; $('.cz__g', dz).replaceChildren(...['b', 'a'].map((k) => { const fig = D.createElement('figure'), p = D.createElement('p'), pic = $(`.ba__${k} picture`, f).cloneNode(true); p.textContent = k === 'b' ? 'Before' : 'After'; $$('source', pic).forEach((s) => (s.sizes = '1172px')); $('img', pic).loading = 'eager'; fig.append(p, pic); return fig; })); D.documentElement.style.overflow = 'hidden'; dz.showModal(); dz.scrollTo(0, 0);
}

// ---- a patient's search: the words are typed, then the three places light up one after another
const sp = $('[data-sp]');
if (sp) {
  const bs = $$('.sp__l button', sp), q = $('[data-q]', sp), bl = $$('.sp__b', sp); let T = [];
  const run = (i) => { const w = $('b', bs[i]) || bs[i], t = w.textContent; T.forEach(clearTimeout); T = []; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (!FX) { q.textContent = t; return; } bl.forEach((b) => b.classList.remove('on')); for (let n = 0; n <= t.length; n++) T.push(setTimeout(() => (q.textContent = t.slice(0, n) || '\u200b'), n * 38)); bl.forEach((b, j) => T.push(setTimeout(() => b.classList.add('on'), t.length * 38 + 260 + j * 420))); };
  bs.forEach((b, i) => { b.addEventListener('click', () => run(i)); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + bs.length) % bs.length; run(n); bs[n].focus({ preventScroll: true }); }); });
  if (FX) { const o = near(sp, (on) => { if (on) { o.disconnect(); run(0); } }, '0px 0px -40% 0px'); }
}
