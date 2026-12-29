import { readPage } from './logic.js?v=7040fa34';
// Opens one public page through a page reader: its words, and a picture of it. Call it only after the visitor has pressed Continue.
// words   -> { ok:true, title, desc, heads, text, phone, types, secure } or { ok:false, why:'missing'|'blocked'|'empty'|'busy'|'slow'|'offline' }
// picture -> an Image that is ready to show, or null
// Two public services, both without a key: r.jina.ai answers in two quick requests; when it refuses this connection, api.microlink.io answers both in one (five a day). At launch: one service with the client's own key.
let shut = false; // the first service has refused this connection: do not ask it again
export function read(site, { phone = false, wordsMs = 12000, pictureMs = 15000, secondMs = 28000 } = {}) {
  const R = 'https://r.jina.ai/', stops = [], live = { referrerPolicy: 'no-referrer', credentials: 'omit' };
  const call = async (url, init, ms, use) => { const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); stops.push(() => ac.abort()); try { return await use(await fetch(url, { ...live, ...init, signal: ac.signal }), ac); } finally { clearTimeout(t); } };
  const head = (format) => ({ Accept: 'application/json', 'X-Return-Format': format }), lost = (e) => ({ ok: false, why: e.name === 'AbortError' ? 'slow' : 'offline' });
  // ---- the second service: one request for the words and the picture, asked at most once
  let two; const second = () => (two ||= call('https://api.microlink.io/?' + new URLSearchParams({ url: site.url, screenshot: 'true', 'data.html.attr': 'html', ...(phone && { 'viewport.width': 390, 'viewport.height': 844, 'viewport.isMobile': 'true', 'viewport.deviceScaleFactor': 2 }) }), {}, secondMs, async (r) => {
    const j = await r.json().catch(() => ({})), d = j.data || {}; if (r.status === 429) return { words: { ok: false, why: 'busy' } }; if (j.status !== 'success') return { words: { ok: false, why: j.code === 'EINVALURL' || (j.code === 'EUNREACHABLE' && /did not respond/.test(j.message)) ? 'missing' : 'blocked' } };
    return { words: readPage({ html: d.html, title: d.title, url: d.url, httpStatus: j.statusCode }), shot: d.screenshot?.url };
  }).catch((e) => ({ words: lost(e) })));
  // ---- the first service
  const one = () => shut ? 'refused' : call(R + site.url, { headers: head('html') }, wordsMs, async (r) => {
    if (r.status === 422) { const j = await r.json().catch(() => ({})); return { ok: false, why: j.code === 42203 ? 'missing' : 'blocked' }; }
    if (!r.ok) { shut = r.status !== 429; return 'refused'; }
    return readPage((await r.json()).data);
  });
  const first = Promise.resolve().then(one).catch((e) => e.name === 'AbortError' ? lost(e) : new Promise((ok) => setTimeout(ok, 800)).then(one).catch(lost)); // one second try after a lost connection
  const words = first.then((w) => w === 'refused' ? second().then((s) => s.words) : w);
  // the answer carries the whole picture twice; stop reading as soon as its address is there
  const seek = async (r, ac) => { if (!r.ok) return ''; const rd = r.body.getReader(), dec = new TextDecoder(); let s = ''; for (;;) { const { done, value } = await rd.read(); if (done) return ''; s += dec.decode(value, { stream: true }); const m = s.match(/"screenshotUrl":"([^"]+)"/); if (m) { ac.abort(); return JSON.parse('"' + m[1] + '"'); } } };
  const shot = shut ? Promise.resolve('') : call(phone ? R : R + site.url, phone ? { method: 'POST', headers: { ...head('screenshot'), 'Content-Type': 'application/json' }, body: JSON.stringify({ url: site.url, viewport: { width: 390, height: 844 } }) } : { headers: head('screenshot') }, pictureMs, seek).catch(() => '');
  const picture = Promise.all([shot, first]).then(([u, w]) => u || (w === 'refused' ? second().then((s) => s.shot) : ''))
    .then(async (u) => { if (!/^https:\/\//.test(u || '')) return null; const i = new Image(); i.alt = ''; i.referrerPolicy = 'no-referrer'; i.decoding = 'async'; i.src = u; await i.decode(); return i; }).catch(() => null);
  return { words, picture, stop: () => stops.forEach((f) => f()) };
}
