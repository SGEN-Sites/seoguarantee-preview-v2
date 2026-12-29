// The guided start. Everything about your business starts out of focus here, and gets sharper with every answer.
// 1 your website  2 what a customer would type  (your own page comes into focus, with those words on it)  3 what to sharpen first  4 who we reply to.
// The fields are the live form's own: has_website, website, name, email, phone, best_time, message (audit: website, email). The two new answers are optional and are written into message.
// Answers live in this open page and nowhere else. The preview sends nothing: see send() at the end. The rules are in logic.js, the page reader is in reader.js. Why it is built like this: docs/v2/review/ref-conversion.md
import { ROOT, FX, $, $$, lock, loadImg } from './site.js?v=7040fa34';
import { cleanSite, keyWords, look as match, suggest, route, message, caption, PLATFORM } from './logic.js?v=7040fa34';
import { read } from './reader.js?v=7040fa34';
const D = document, H = D.documentElement, A = (f) => ROOT + 'a/' + f, NB = '\u00a0';
const IC = { seo: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><circle cx=\"20\" cy=\"13.2\" r=\"7.4\"/></g><circle cx=\"20\" cy=\"13.2\" r=\"7.4\"/><path d=\"M25.3 18.6l3.4 3.5M3.8 7.6h6.4M3.8 13.2h5.2M3.8 18.8h7M3.8 24.4h13.4\"/><g class=\"ic-s\"><path d=\"M16.6 13.2h6.8\" /></g></svg>", local: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><path d=\"M16 22.4s7.2-6.3 7.2-12a7.2 7.2 0 10-14.4 0c0 5.700 7.200 12 7.200 12z\"/></g><path d=\"M16 22.4s7.200-6.300 7.200-12a7.200 7.200 0 10-14.400 0c0 5.700 7.200 12 7.200 12z\"/><circle cx=\"16\" cy=\"10.400\" r=\"2.500\"/><path d=\"M10 20.600c-3.700.6-6.200 1.900-6.200 3.400 0 2.300 5.500 4.100 12.200 4.100s12.200-1.800 12.200-4.100c0-1.500-2.500-2.800-6.200-3.400\"/></svg>", ai: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><path d=\"M14.600 5.400c.9 6.700 4.300 10.100 11 11-6.700.9-10.100 4.300-11 11-.9-6.700-4.300-10.100-11-11 6.700-.9 10.100-4.300 11-11z\"/></g><path d=\"M14.600 5.400c.9 6.700 4.300 10.100 11 11-6.700.9-10.100 4.300-11 11-.9-6.700-4.300-10.100-11-11 6.700-.9 10.100-4.300 11-11z\"/><path d=\"M25.400 3.600c.3 2.300 1.500 3.500 3.800 3.800-2.300.3-3.500 1.500-3.800 3.800-.3-2.300-1.500-3.500-3.800-3.800 2.300-.3 3.500-1.500 3.800-3.800z\"/></svg>", web: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><rect x=\"3.800\" y=\"6\" width=\"24.400\" height=\"20\" rx=\"2.400\"/></g><rect x=\"3.800\" y=\"6\" width=\"24.400\" height=\"20\" rx=\"2.400\"/><path d=\"M3.800 11.400h24.400M8 21.800v-6.200h7.400v6.200zM19 16h5.200M19 19h5.200M19 22h3\"/><g class=\"ic-s\"><path d=\"M7 8.700h.01M9.800 8.700h.01\"/></g></svg>", content: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><path d=\"M16 3.600l7 11.600-3.800 9.200h-6.400L9 15.200z\"/></g><path d=\"M16 3.600l7 11.600-3.800 9.200h-6.400L9 15.200zM16 3.600v11\"/><circle cx=\"16\" cy=\"16.600\" r=\"2\"/><path d=\"M11.600 28.400h8.800\"/></svg>", cro: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><circle cx=\"20.800\" cy=\"16\" r=\"7.600\"/></g><circle cx=\"20.800\" cy=\"16\" r=\"7.600\"/><path d=\"M3.600 6.600c8.800 0 9.600 9.400 17.200 9.400M3.600 16h17.200M3.600 25.400c8.800 0 9.600-9.400 17.200-9.400\"/><g class=\"ic-s\"><path d=\"M20.800 16h.01\"/></g></svg>", suite: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><ellipse cx=\"16\" cy=\"16\" rx=\"4.400\" ry=\"11.400\"/></g><ellipse cx=\"16\" cy=\"16\" rx=\"4.400\" ry=\"11.400\"/><ellipse cx=\"7.400\" cy=\"16\" rx=\"2.800\" ry=\"8\"/><ellipse cx=\"24.600\" cy=\"16\" rx=\"2.800\" ry=\"8\"/><path d=\"M1.800 16h2.800M10.200 16h1.400M20.400 16h1.400M27.400 16h2.800\"/></svg>", check: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M6.500 16.800l6.200 6.200L25.500 9.500\"/></svg>", morning: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><path d=\"M8.600 21a7.400 7.400 0 0114.800 0z\"/></g><path d=\"M8.600 21a7.400 7.400 0 0114.800 0M3.200 21h25.600M8 25.600h16M16 5.600v4M5.800 11.200l2.600 2.400M26.200 11.200l-2.600 2.400\"/></svg>", afternoon: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><circle cx=\"16\" cy=\"16\" r=\"5.800\"/></g><circle cx=\"16\" cy=\"16\" r=\"5.800\"/><path d=\"M16 3.600v3.600M16 24.800v3.600M3.600 16h3.600M24.800 16h3.600M7.200 7.200l2.600 2.600M22.200 22.200l2.600 2.600M24.800 7.200l-2.600 2.600M9.800 22.200l-2.600 2.600\"/></svg>", evening: "<svg class=\"ic gi\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g class=\"ic-f\"><path d=\"M25.800 19.200A10.800 10.800 0 0112.800 6.200a10.800 10.800 0 1013 13z\"/></g><path d=\"M25.800 19.200A10.800 10.800 0 0112.800 6.200a10.800 10.800 0 1013 13z\"/><path d=\"M22.400 5.400c.2 1.800 1.200 2.800 3 3-1.800.2-2.800 1.200-3 3-.2-1.800-1.200-2.800-3-3 1.800-.2 2.800-1.200 3-3z\"/></svg>" };
const PH = matchMedia('(max-width:999px),(max-height:500px),(max-width:1199px) and (orientation:portrait)'), UP = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)'), FINE = matchMedia('(hover:hover) and (pointer:fine)');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), cut = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '\u2026' : s), tidy = (s) => String(s || '').replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------- what is asked
const NEEDS = [['seo', 'Google\u2019s results', 'SEO', 'The words, pages and links that move you up in Google\u2019s results.'], ['local', 'The map', 'Local SEO', 'Your Business Profile and your place in Google\u2019s map results.'], ['ai', 'AI answers', 'AI search', 'Being named when an AI writes the answer.'], ['web', 'My website', 'Website design', 'A fast, clear website that makes it easy to call, book or buy.'], ['content', 'The words on my pages', 'Content writing', 'Pages that answer what your customers ask.'], ['cro', 'More from my visitors', 'Conversion', 'More customers from the traffic you already get.'], ['suite', 'All of it', 'The Full Suite', 'All six services from one team.']];
const n = (a, b) => `<i><span class="vh">question </span>${a} of ${b}</i>`;
const fld = (id, label, at, no = '') => `<div class="gs__q"><label for="gs-${id}"><span>${label}</span>${no}</label><input id="gs-${id}" ${at}></div>`;
const sec = (s, words, acts) => `<section class="gs__s" data-s="${s}" inert><div class="gs__w">${words}</div>${acts ? `<div class="gs__a">${acts}</div>` : ''}</section>`;
const cta = (t) => `<button class="btn btn--go" type="submit"><span>${t}</span></button>`, alt = (t, at) => `<button class="lnk" type="button" ${at}>${t}</button>`, h2 = (t) => `<h2 tabindex="-1">${t}</h2>`;
const LINES = [[34, 40, 76, 7, .55], [34, 62, 132, 13, .8], [34, 82, 104, 13, .7], [34, 108, 120, 4, .42], [34, 118, 96, 4, .36], [34, 136, 48, 15, .95], [118, 112, 56, 46, .2]];   // the shape of a page nobody can read yet
const html = () => `<div class="gs__bg" aria-hidden="true"></div><div class="gs__far" aria-hidden="true"></div>
<div class="gs__lens" aria-hidden="true"><div class="gs__in"><img class="gs__v gs__base" data-v="light say" alt=""><svg class="gs__v gs__light" data-v="light" viewBox="0 0 200 200">${LINES.map(([x, y, w, h, o]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" opacity="${o}"/>`).join('')}</svg>
<div class="gs__v gs__page" data-v="page"></div><div class="gs__v gs__svc" data-v="svc">${NEEDS.map(([k]) => `<img data-k="${k}" alt="">`).join('')}<img data-k="results" alt=""></div><p class="gs__v gs__say" data-v="say"></p></div>
<img class="gs__glass" alt=""><img class="gs__ring" alt=""><svg class="gs__en" viewBox="0 0 640 640"><path id="gs-arc" d="M 41 320 A 279 279 0 0 0 599 320" fill="none"/><text text-anchor="middle"><textPath href="#gs-arc" startOffset="50%"></textPath></text></svg></div>
<div class="gs__top"><button class="gs__back" type="button">Back</button><button class="gs__x" type="button">Close</button></div>
<form class="gs__f" data-form="start" novalidate>
${sec('site', `${h2('First, your <em>website</em>.')}${fld('website', 'Website address', 'name="website" type="text" autocomplete="url" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="200" placeholder="yourbusiness.com"', '<i class="gs__no"></i>')}<p class="gs__sm"><span class="gs__min">About a minute in all. </span>We open your home page through a public page reader to show it here.</p>`, cta('Continue') + alt('I don\u2019t have a website yet', 'data-no'))}
${sec('words', `${h2(`What would a customer type to <em>find${NB}you</em>?`)}${fld('phrase', 'Their words, not your company name', 'type="text" autocapitalize="none" autocomplete="off" enterkeyhint="next" maxlength="80"', n(2, 4))}<p class="gs__sm gs__st" role="status"></p>`, cta('Continue') + alt('Skip this one', 'data-skip'))}
${sec('look', '<div class="gs__lk"></div>', cta('Continue') + alt('Not your page?', 'data-recheck'))}
${sec('needs', `${h2(`What should we <em>sharpen</em>${NB}first?`)}<fieldset><legend class="gs__lb"><span>Choose all that matter</span>${n(3, 4)}</legend><div class="gs__op">${NEEDS.map(([k, t, s]) => `<label><input type="checkbox" value="${k}">${IC[k]}<b>${t}</b><small>${s}<em></em></small>${IC.check}</label>`).join('')}</div></fieldset><p class="gs__ln" role="status"></p>`, cta('Continue'))}
${sec('you', `${h2('')}<p class="gs__for"></p><p class="gs__who">Who should we reply to?</p><div class="gs__two">${fld('name', 'Your name', 'name="name" type="text" autocomplete="name" autocapitalize="words" enterkeyhint="next"', n(4, 4))}${fld('email', 'Email', 'name="email" type="email" autocomplete="email" inputmode="email" enterkeyhint="next"')}${fld('phone', 'Phone (optional)', 'name="phone" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="done"')}
<fieldset class="gs__tm"><legend class="gs__lb">Best time to contact you</legend><div>${['Morning', 'Afternoon', 'Evening'].map((t) => `<label><input type="radio" name="best_time" value="${t}"><span>${IC[t.toLowerCase()]}${t}</span></label>`).join('')}</div></fieldset></div>
<div class="gs__q gs__note" hidden><label for="gs-note"><span>Anything else we should know?</span></label><textarea id="gs-note" rows="2" placeholder="Your locations or areas, the services you want to grow, or anything else"></textarea></div>
<div class="gs__a">${cta('Send my answers')}${alt('Add a note', 'data-note')}<p class="gs__sm gs__demo">We reply the same business day. Preview form. Nothing is sent to us yet.</p></div>`)}
${sec('mail', `${h2(`Where should we send your${NB}audit?`)}<p class="gs__for gs__ti"></p>${fld('mail', 'Your email', 'type="email" autocomplete="email" inputmode="email" enterkeyhint="send"', n(2, 2))}`, cta('Send me my audit') + '<p class="gs__sm gs__demo">Preview form. Nothing is sent to us yet.</p>')}
${sec('done', `${h2('')}<p class="gs__big"></p><p class="gs__sm gs__pre"></p><dl class="gs__sent" hidden></dl>`, '<div class="gs__end"></div>')}
<input type="hidden" name="has_website" value="yes"><input type="hidden" name="message"></form>`;

// ---------------------------------------------------------------- state: one object, in memory only
const S = { path: 'start', step: '', site: true, addr: null, page: null, pic: null, tried: false, back: false, sent: false, marks: [], note: '' };
let G, from, trail = [], job, others = [], leaving = 0;
const f = (id) => $('#gs-' + id, G), val = (id) => tidy(f(id).value), part = (s) => $(`[data-s=${s}]`, G), words = () => keyWords(val('phrase')), picks = () => $$('.gs__op :checked', G).map((i) => i.value);
const service = () => (H.dataset.service || '').split(',').filter(Boolean), barSays = (t) => { const b = $('.bar .btn--go span'); if (b) b.textContent = t; };

function build() {
  G = D.createElement('div'); G.className = 'gs'; G.setAttribute('role', 'dialog'); G.setAttribute('aria-modal', 'true'); G.setAttribute('aria-label', 'Start here'); G.innerHTML = html(); D.body.append(G);
  const w = PH.matches ? 800 : 1200; $('.gs__ring', G).src = A(`c/ring-a-${w}.webp`); $('.gs__glass', G).src = A(`c/glass-a-${w}.webp`); $('.gs__light', G).classList.add('on'); { const u = A(`n/web-p-${PH.matches ? 720 : 1080}.`), i = $('.gs__base', G); loadImg(u + 'avif').catch(() => loadImg(u + 'webp')).then((n) => (i.src = n.src)).catch(() => {}); }
  { const b = $('.gs__bg', G), u = A(UP.matches ? 'n/room-p-1080.' : 'n/room-l-1920.'); loadImg(u + 'avif').catch(() => loadImg(u + 'webp')).then((i) => { b.style.backgroundImage = `url(${i.src})`; b.classList.add('on'); }).catch(() => {}); }
  f('phrase').placeholder = H.dataset.eg || 'emergency dentist las vegas';
  $('.gs__f', G).addEventListener('submit', (e) => { e.preventDefault(); next(); }); $('.gs__back', G).addEventListener('click', () => history.back()); $('.gs__x', G).addEventListener('click', () => close());
  G.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
  G.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return;
    if (b.matches('[data-no]')) { S.site = false; stop(); f('website').value = ''; ok(f('website')); forward(); }
    else if (b.matches('[data-skip]')) { f('phrase').value = ''; forward(); }
    else if (b.matches('[data-recheck],[data-to=site]')) { jump('site'); const i = f('website'); i.focus({ preventScroll: true }); i.select(); }
    else if (b.dataset.to) jump(b.dataset.to);
    else if (b.matches('[data-note]')) { $('.gs__note', G).hidden = false; b.hidden = true; f('note').focus(); place(); }
    else if (b.matches('[data-facts],[data-see]')) { const d = $(b.matches('[data-see]') ? '.gs__sent' : '.gs__fx', G); d.hidden = !d.hidden; b.setAttribute('aria-expanded', !d.hidden); place(); if (!d.hidden) d.scrollIntoView({ block: 'nearest', behavior: FX ? 'smooth' : 'auto' }); }
    else if (b.matches('[data-more]')) { S.sent = false; S.path = 'start'; G.classList.remove('sent'); f('email').value = val('mail'); go('words'); } });
  f('website').addEventListener('input', () => { S.site = true; engrave(); }); f('note').addEventListener('input', () => (S.note = f('note').value));
  for (const i of $$('.gs__op input', G)) { i.addEventListener('change', () => { if (i.checked) for (const o of $$('.gs__op input', G)) if ((i.value === 'suite') !== (o.value === 'suite')) o.checked = false; line(i.checked ? i.value : picks().pop()); }); const l = i.closest('label'); l.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && line(i.value)); i.addEventListener('focus', () => i.matches(':focus-visible') && line(i.value)); }
  $('.gs__op', G).addEventListener('pointerleave', () => line(picks().pop()));
  for (const r of $$('[name=best_time]', G)) r.addEventListener('change', () => ok(r)); for (const i of $$('.gs__q input', G)) { i.addEventListener('blur', () => box(i).matches('.bad') && check(i)); i.addEventListener('input', () => box(i).matches('.bad') && check(i)); }
  // Enter goes to the next empty field first, and to the next question after the last one
  G.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || /radio|checkbox/.test(e.target.type)) return; const all = $$('.gs__q:not([hidden]) :is(input,textarea)', part(S.step)), k = all.indexOf(e.target); if (k > -1 && k < all.length - 1 && !all[k + 1].value) { e.preventDefault(); all[k + 1].focus(); } });
  // the keyboard of a phone takes half the screen: the questions keep to the half that is left
  const v = window.visualViewport, fit = () => { if (!G.classList.contains('open')) return; const a = D.activeElement, kb = !!v && !FINE.matches && !!a?.closest?.('.gs__q') && v.height < screen.height * .72; if (v && v.scale < 1.05) { G.style.setProperty('--vh', v.height + 'px'); G.style.setProperty('--vt', v.offsetTop + 'px'); } G.classList.toggle('kb', kb); G.classList.toggle('low', kb && v.height < 390); place(); if (kb && S.step === 'you') box(a).scrollIntoView({ block: 'nearest' }); };
  v?.addEventListener('resize', fit); v?.addEventListener('scroll', fit); addEventListener('resize', fit); G.addEventListener('focusout', () => setTimeout(fit, 60)); D.fonts?.ready.then(() => place());
}

// ---------------------------------------------------------------- the glass
const show = (v, blur = 0) => { for (const x of $$('.gs__v', G)) x.classList.toggle('on', x.dataset.v.split(' ').includes(v)); G.style.setProperty('--bl', blur); };
let cutAt = 0;
function engrave() { const s = !S.site && S.step !== 'site' ? 'Your new website' : tidy(f('website').value).replace(/^https?:\/*/i, '').replace(/^www\./i, '').replace(/\/+$/, ''), t = [...(s.length > 34 ? s.slice(0, 33) + '\u2026' : s).toUpperCase()]; $('.gs__en textPath', G).innerHTML = t.map((c, i) => `<tspan${FX && i === t.length - 1 && t.length === cutAt + 1 ? ' class="new"' : ''}>${esc(c)}</tspan>`).join(''); cutAt = t.length; G.style.setProperty('--en', t.length > 27 ? '17px' : t.length > 19 ? '21px' : '27px'); G.classList.toggle('typed', !!cleanSite(s).url); }
function line(k) { const x = NEEDS.find((m) => m[0] === k), four = picks().length > 3; $('.gs__ln', G).textContent = four ? 'Four or more together are the Full Suite.' : x ? x[3] : ''; if (S.step === 'needs') look3(k || service()[0] || S.marks[0]?.[0] || 'seo'); }
// one sharp picture at a time, in the middle of the glass
function look3(kk) { for (const i of $$('.gs__svc img', G)) { const me = i.dataset.k === kk; if (me && !i.src) { const u = A(`n/${kk}-p-${PH.matches ? 720 : 1080}.`); i.dataset.on = 1; loadImg(u + 'avif').catch(() => loadImg(u + 'webp')).then((n) => { i.src = n.src; i.classList.toggle('on', !!i.dataset.on); }).catch(() => {}); } if (me) i.dataset.on = 1; else delete i.dataset.on; i.classList.toggle('on', me && !!i.src); } }
function lens() {   // what the glass shows in this scene, and how sharp: sharpness is what we know, never how good the page is
  const s = S.step; if (s === 'needs') { show('svc'); return line(picks().pop()); }
  if (!S.site && val('phrase') && /look|needs|you|done/.test(s)) { $('.gs__say', G).textContent = val('phrase'); return show('say', 0); }
  if (S.pic && S.page?.ok) return show('page', /site|words/.test(s) ? .3 : s === 'needs' ? .5 : s === 'you' ? .14 : 0);
  show('svc'); look3(s === 'words' ? 'seo' : s === 'done' ? 'results' : s === 'you' ? picks().pop() || service()[0] || 'seo' : 'web');
}
// upright screens: the lens stands whole above the words, as large as the room above them allows; where that is too little, between Back and Close
function place() { if (!G || !S.step) return; if (!PH.matches || innerWidth > innerHeight * 1.2) { for (const k of ['--ly', '--lw', '--wt']) G.style.removeProperty(k); G.classList.remove('nolens'); return; } const free = $('.gs__w', part(S.step)).getBoundingClientRect().top - G.getBoundingClientRect().top, full = Math.min(innerWidth * .74, innerWidth > 599 ? 460 : 300), side = Math.min(full, innerWidth - 150);
  let d = Math.max(Math.min(full, free - 68), Math.min(side, free - 14)), y = d <= free - 68 ? 54 + (free - 58 - d) / 2 : Math.max(5, (free - d) / 2 - 1); const small = d < 104, arc = small && S.step === 'site'; if (arc) { d = side; y = free - d - 4; } // the keyboard is open on a small phone: the engraved arc stays in sight while they type
  G.classList.toggle('nolens', small && !arc); if (!small || arc) { G.style.setProperty('--lw', d + 'px'); G.style.setProperty('--ly', y + 'px'); } G.style.setProperty('--wt', free + 'px'); }

// ---------------------------------------------------------------- the visitor's own page
function stop() { job?.stop(); job = null; S.page = S.pic = S.addr = null; S.tried = false; S.marks = []; $('.gs__page', G).replaceChildren(); $('.gs__far', G).replaceChildren(); G.classList.remove('far'); }
function visit(site) { if (S.addr?.url === site.url) return; stop(); S.addr = site; if (PLATFORM.test(site.host)) return; S.tried = true; const j = (job = read(site, { phone: PH.matches })), mine = () => job === j;
  j.words.then((p) => { if (!mine()) return; S.page = p; status(); if (!p.ok) j.stop(); picture(); if (S.step === 'look') look(); if (S.step === 'mail') title(); });
  j.picture.then((i) => { if (!mine() || !i) return; S.pic = i; picture(); }); }
function picture() { if (!S.pic || !S.page?.ok || S.pic.isConnected) return; $('.gs__page', G).replaceChildren(S.pic); $('.gs__far', G).replaceChildren(S.pic.cloneNode()); G.classList.add('far'); requestAnimationFrame(() => requestAnimationFrame(lens)); }
function status() { const el = $('.gs__st', G), h = S.addr?.host, p = S.page; el.classList.toggle('gs__bad', p?.why === 'missing'); if (!S.site || !S.tried) { el.textContent = ''; return; } if (!p) el.textContent = `Opening ${h}`; else if (p.ok) el.textContent = `${h} is open`; else if (p.why === 'missing') el.innerHTML = `We could not find ${esc(h)}. <button type="button" class="gs__in1" data-recheck>Check the address</button>`; else el.textContent = p.why === 'busy' ? 'We cannot show your page right now. Your answers still count.' : `We could not open ${h} from here. Your answers still count.`; place(); }
const spell = (list) => list.map((x) => (x.is === 'no' ? `<i>${esc(x.w)}</i>` : esc(x.w))).join(' ');
function look() {
  const el = $('.gs__lk', G), p = S.page, h = esc(S.addr?.host || ''), w = words(), r = $('.lnk', part('look')), say = (t, x) => (el.innerHTML = h2(t) + (x ? `<p class="gs__big">${x}</p>` : '')); r.hidden = !S.site || p?.why === 'busy'; r.textContent = p && !p.ok && p.why !== 'busy' ? 'Check the address' : 'Not your page?';
  if (!S.site) say(`You have no page for this search${NB}yet.`, 'That is where we would start.');
  else if (!p) say(`Opening ${h}.`, 'This usually takes a few seconds.');
  else if (p.why === 'busy') say(`We cannot show your page right${NB}now.`, 'The page reader is busy. It says nothing about your website, and your answers still count.');
  else if (!p.ok) p.why === 'missing' ? say(`We could not find ${h}.`, 'Is the address right?') : say(`We could not open ${h} from${NB}here.`, 'Some websites turn away automatic visits. It says nothing about yours, and your answers still count.');
  else {
    const row = (k, v, c = '') => `<div class="gs__r"><small>${k}</small><p>${v}</p>${c ? `<em>${esc(c)}</em>` : ''}</div>`, top = w.length ? match(w, [p.title, ...p.heads].join(' \u00b7 ')) : [], all = w.length ? match(w, [p.title, p.heads.join(' '), p.text].join(' ')) : [];
    el.innerHTML = (w.length ? h2(`Your customer\u2019s words, on your${NB}page.`) + row('Title and main heading', spell(top), caption(top)) + row('Text of the page', spell(all), caption(all)) : h2(`Here is your page${NB}today.`) + row('Title', esc(cut(p.title, 80)) || 'No title found') + row('Main heading', esc(cut(p.heads[0] || '', 80)) || 'No main heading found') + row('Description', esc(cut(p.desc, 110)) || 'No description found'))
      + `<p class="gs__sm"><button type="button" class="gs__in1" data-facts aria-expanded="false">Read today from one page.</button> Not an audit, not a score.</p><dl class="gs__fx" hidden>${facts(p)}<div class="gs__fd"><dt>Read on</dt><dd>${day('long')}, from your home page only. The picture can differ from what you see, for example when a menu or a cookie message is open.</dd></div></dl>`;
  }
  place(); lens();
}
const day = (month) => new Date().toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric' });
/** what stands on a page, as rows: facts only, nothing graded. The audit page shows them too */
export const facts = (p) => [['Title', p.title ? `${esc(cut(p.title, 90))} <i>${p.title.length} characters</i>` : 'None found'], ['Main heading', p.heads.length ? esc(cut(p.heads[0], 90)) + (p.heads.length > 1 ? ` <i>and ${p.heads.length - 1} more</i>` : '') : 'None found'], ['Description', p.desc ? `${esc(cut(p.desc, 130))} <i>${p.desc.length} characters</i>` : 'None found'], ['Set up for phone screens', p.phone ? 'Yes' : 'No setting found'], ['Labels for search engines', p.types.length ? esc(p.types.slice(0, 4).join(', ')) : 'None found'], ['Secure address', p.secure ? 'Yes' : 'No']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
const title = () => { $('.gs__ti', G).textContent = S.page?.ok && S.page.title ? `Your title today: \u201C${cut(S.page.title, 70)}\u201D` : ''; place(); };
const mark = () => (S.marks = suggest({ hasSite: S.site, page: S.page, phrase: val('phrase') }));
function needs() { mark(); for (const l of $$('.gs__op label', G)) { const k = $('input', l).value, m = S.marks.find((x) => x[0] === k); $('em', l).textContent = m ? m[2] : service().includes(k) ? 'You were reading about this' : ''; if (k === 'web') $('b', l).textContent = S.site ? 'My website' : 'My new website'; } }
function you() {
  mark(); const r = route({ hasSite: S.site, chosen: picks(), marks: S.marks }), m = r.head.match(/^(.*? with )(.*)\.$/), b = (to, t) => `<button type="button" data-to="${to}">${esc(t)}</button>`; $('h2', part('you')).innerHTML = m ? `${m[1]}${b('needs', m[2]).replace('>', '><u>').replace('</button>', '</u>.</button>')}` : esc(r.head);
  const bits = [S.site && val('website') ? b('site', cut(S.addr?.host || val('website'), 40)) : '', val('phrase') ? b('words', `\u201C${cut(val('phrase'), 46)}\u201D`) : ''].filter(Boolean); $('.gs__for', part('you')).innerHTML = bits.length ? 'For ' + bits.join(' and ') : '';
}

// ---------------------------------------------------------------- checks, in the words of the live form
const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, box = (i) => i.closest('.gs__q,.gs__tm') || i;
function ok(i) { const b = box(i); b.classList.remove('bad'); $('.err', b)?.remove(); i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); return true; }
function bad(i, t) { const b = box(i); ok(i); b.classList.add('bad'); const p = D.createElement('p'); p.className = 'err'; p.id = (i.id || 'gs-time') + '-e'; p.textContent = t; b.append(p); i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', p.id); place(); return false; }
function check(i) { const k = i.id.slice(3), v = i.value.trim(); if (k === 'website') { const c = cleanSite(v); return c.url ? ok(i) : bad(i, { empty: 'Please enter your website address.', email: 'That looks like an email address. Please enter your website, for example yourbusiness.com.', shape: 'Please enter the full address, for example yourbusiness.com.' }[c.error]); } if (k === 'name') return v ? ok(i) : bad(i, 'Please enter your name.'); if (k === 'email' || k === 'mail') return MAIL.test(v) ? ok(i) : bad(i, 'Please enter a valid email address.'); return true; }

// ---------------------------------------------------------------- from question to question
function go(step, { push = true } = {}) {
  const typing = FINE.matches || !!D.activeElement?.closest?.('.gs__q,.ask'); if (step === 'needs') needs(); if (step === 'you') you(); if (step === 'mail') { S.path = 'audit'; title(); } S.step = step; if (push) { trail.push(step); history.pushState({ gs: trail.length, step }, ''); }
  for (const s of $$('.gs__s', G)) { const on = s.dataset.s === step; s.classList.toggle('on', on); s.inert = !on; } G.dataset.step = step; $('.gs__no', G).innerHTML = '<span class="vh">question </span>1 of ' + (S.path === 'audit' ? 2 : 4); $('.gs__min', G).hidden = S.path === 'audit';
  $('.gs__back', G).hidden = trail.length < 2 || step === 'done'; $('.gs__w', part(step)).scrollTop = 0; if (step === 'words') status(); if (step === 'look') look(); engrave(); place(); lens();
  const i = $('.gs__q input', part(step)); ((i && typing && (step !== 'you' || FINE.matches)) ? i : $('h2', part(step))).focus({ preventScroll: true }); G.dispatchEvent(new CustomEvent('gs:step', { bubbles: true, detail: step }));
}
const jump = (to) => { S.back = S.step === 'you'; go(to); };
function forward() {   // where Continue leads
  const s = S.step; if (S.back && /site|words|needs/.test(s)) { S.back = false; return go('you'); }
  if (s === 'site') { if (S.path === 'audit' && S.site) return go('mail'); S.path = 'start'; return go('words'); }
  if (s === 'words') return go((S.site ? S.tried && (!S.page || S.page.ok) : val('phrase')) ? 'look' : 'needs'); go(s === 'look' ? 'needs' : 'you');
}
function next() {
  const s = S.step; if (s === 'site') { if (!check(f('website'))) return f('website').focus(); S.site = true; visit(cleanSite(f('website').value)); }
  if (s === 'mail') return check(f('mail')) ? send() : f('mail').focus();
  if (s === 'you') { const t = $$('[name=best_time]', G), no = [f('name'), f('email')].filter((i) => !check(i)); if (t.some((r) => r.checked)) ok(t[0]); else { bad(t[0], 'Please choose a time.'); no.push(t[0]); } return no.length ? no[0].focus() : send(); }
  forward();
}

// ---------------------------------------------------------------- open and close. Every question is one step of the browser's Back button; Back on the first one closes
function enter(el) { from = el; others = [...D.body.children].filter((x) => x !== G && !x.inert); lock(true); G.classList.add('open'); trail = []; }
const entered = () => { for (const x of others) x.inert = true; requestAnimationFrame(() => G.classList.add('on')); };
export function open(o = {}, el) {
  if (!G) build(); if (G.classList.contains('open')) return; if (S.sent) reset(); const path = o.path || 'start', first = !S.step, other = path !== S.path; S.path = path; S.back = false; if (first) for (const k of o.pick?.length ? o.pick : service()) { const i = $(`.gs__op [value=${k}]`, G); if (i) i.checked = true; }
  let to = other || first || S.step === 'done' ? 'site' : S.step; if (o.site === false) { S.site = false; stop(); f('website').value = ''; to = 'words'; }
  if (o.website !== undefined && (o.website || !f('website').value)) { f('website').value = o.website; S.site = true; const c = cleanSite(o.website); if (c.url) { visit(c); to = path === 'audit' ? 'mail' : 'words'; } else to = 'site'; } else if (o.website !== undefined) to = 'site';
  enter(el); go(to); entered(); if (o.website && !cleanSite(o.website).url) check(f('website'));
}
function close(by) {
  if (!G?.classList.contains('open')) return; G.classList.remove('on'); for (const x of others) x.inert = false; const k = by === 'pop' ? 0 : trail.length; trail = []; if (k) { leaving = 1; history.go(-k); } from?.focus?.({ preventScroll: true });
  const end = () => { G.classList.remove('open'); lock(false); if (S.sent) reset(); }; barSays(!S.sent && (val('website') || val('phrase') || val('name')) ? 'Continue' : 'Start Here'); FX ? setTimeout(end, 320) : end();
}
addEventListener('popstate', (e) => { if (leaving) { leaving = 0; return; } if (!G?.classList.contains('on')) return; const k = e.state?.gs || 0; if (!k || S.sent) { close('pop'); if (k) { leaving = 1; history.go(-k); } return; } S.back = false; if (k > trail.length) trail.push(e.state.step); else trail.length = k; go(trail[trail.length - 1], { push: false }); });
if (history.state?.gs) history.replaceState(null, '');
function reset() { stop(); Object.assign(S, { sent: false, step: '', site: true, note: '' }); G.classList.remove('sent'); $('.gs__f', G).reset(); $('.gs__note', G).hidden = true; $('[data-note]', G).hidden = false; $('.gs__sent', G).hidden = true; engrave(); }

/** the complete form on the contact page: the same checks, the same last scene */
export function plain(form, el) {
  const g = (k) => form.elements[k], has = g('has_website').value, err = (i, t) => { const b = i.closest('.fld,fieldset'); b.classList.toggle('bad', !!t); $('.err', b)?.remove(); i.removeAttribute('aria-invalid'); if (!t) return null; i.setAttribute('aria-invalid', 'true'); const p = D.createElement('p'); p.className = 'err'; p.textContent = t; b.append(p); return i; };
  const no = [err($('[name=has_website]', form), has ? '' : 'Please choose yes or no.'), err(g('name'), g('name').value.trim() ? '' : 'Please enter your name.'), err(g('email'), MAIL.test(g('email').value.trim()) ? '' : 'Please enter a valid email address.'), err(g('website'), has === 'no' || cleanSite(g('website').value).url ? '' : 'Please enter your website address.'), err(g('best_time'), g('best_time').value ? '' : 'Please choose a time.')].filter(Boolean); if (no.length) return no[0].focus();
  if (!G) build(); if (G.classList.contains('open')) return; if (S.sent) reset(); S.path = 'start'; S.site = has === 'yes'; enter(el); done(Object.fromEntries(['has_website', 'name', 'email', 'phone', 'website', 'best_time', 'message'].map((k) => [k, k === 'website' && has === 'no' ? '' : g(k).value.trim()]))); entered(); form.reset();
}

// ---------------------------------------------------------------- the end. LAUNCH: post these fields to the live endpoint here, and only then show the thank-you. If it fails: "Your answers did not reach us. They are still here. Please try again."
function send() {
  if (S.path === 'audit') return done({ website: val('website'), email: val('mail') });
  const msg = message({ note: S.note, phrase: val('phrase'), hasSite: S.site, chosen: picks(), marks: S.marks, page: S.page, tried: S.tried, date: day('short') });
  $('[name=has_website]', G).value = S.site ? 'yes' : 'no'; $('[name=message]', G).value = msg; done({ has_website: S.site ? 'yes' : 'no', name: val('name'), email: val('email'), phone: val('phone'), website: S.site ? val('website') : '', best_time: $('[name=best_time]:checked', G).value, message: msg });
}
function done(data) {
  const audit = !('name' in data), s = part('done'), b = $('.gs__big', s); S.sent = true; G.classList.add('sent'); $('h2', s).innerHTML = audit ? `Your request is${NB}<em>complete</em>.` : `That is <em>all we${NB}need</em>.`;
  b.hidden = audit; b.textContent = 'We reply the same business day. Then we look at your market, and tell you whether we can offer the first page guarantee.';
  $('.gs__pre', s).textContent = audit ? `This is a preview, so your email was not sent or saved. On the live site, the SEO Guarantee team sends your audit report to ${data.email}.` : 'This is a preview, so your details were not sent or saved. On the live site they go to the SEO Guarantee team.';
  $('.gs__sent', s).innerHTML = Object.entries(data).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v) || '<i>empty</i>'}</dd></div>`).join('');
  $('.gs__end', s).innerHTML = (audit ? '<button class="btn btn--go" type="button" data-more><span>Tell us what you want to rank for</span></button>' : `<a class="btn btn--ln" href="${ROOT}results/"><span>See client results</span></a>`) + alt('See what the team would receive', 'data-see aria-expanded="false"'); go('done');
}
