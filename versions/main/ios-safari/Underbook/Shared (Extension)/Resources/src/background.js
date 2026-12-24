const API = 'http://127.0.0.1:47391';
const UB_DEBUG = false;
const ulog = (...a) => { if (UB_DEBUG) { try { console.log(...a); } catch {} } };
const UB_EVENTS_NO_ID = true;
const UB_USAGE_NOTICE = false;
chrome.runtime.onInstalled.addListener((details) => {
  try {
    if (details && details.reason === 'install') {
      ubSafariOnce('ub_welcomed', () => chrome.tabs.create({ url: 'https://underbook.co/welcome?src=dev&mark=1&utm_source=fleet-check' }));
      quiet(seedInstallId().then(() => injectOpenTabs()));
    }
    if (details && details.reason === 'update') quiet(refreshLangPack());
  } catch { }
});
function isDevBuild() {
  try { const m = chrome.runtime.getManifest(); return !!m && false; } catch { return false; }
}
async function seedInstallId() {
  try {
    const have = (await chrome.storage.local.get(['ub_install_id', 'ub_install_ts'])) || {};
    const set = {};
    if (!have.ub_install_id) set.ub_install_id = crypto.randomUUID();
    if (!have.ub_install_ts) set.ub_install_ts = String(Date.now());
    if (Object.keys(set).length) await chrome.storage.local.set(set);
  } catch { }
}
const INJECT_MAX_TABS = 50;
const NO_INJECT_PAGE = /^https?:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore|microsoftedge\.microsoft\.com\/addons|addons\.mozilla\.org)([/?#]|$)/i;
function contentScriptFiles() {
  try {
    const m = chrome.runtime.getManifest() || {};
    const cs = (m.content_scripts || [])[0] || null;
    if (!cs) return null;
    const hosts = new Set(m.host_permissions || []);
    const matches = Array.isArray(cs.matches) ? cs.matches : [];
    const js = Array.isArray(cs.js) ? cs.js : [];
    const css = Array.isArray(cs.css) ? cs.css : [];
    if (!js.length || !matches.length || !matches.every((p) => hosts.has(p))) return null;
    return { js, css };
  } catch { return null; }
}
function canInjectOpenTabs() {
  return !!contentScriptFiles() && !!chrome.scripting && typeof chrome.scripting.executeScript === 'function';
}
async function injectOpenTabs() {
  const files = canInjectOpenTabs() ? contentScriptFiles() : null;
  if (!files) return 0;
  let tabs = [];
  try { tabs = await chrome.tabs.query({}); } catch { return 0; }
  let n = 0;
  for (const t of tabs || []) {
    if (n >= INJECT_MAX_TABS) break;
    const u = String((t && t.url) || '');
    if (!t || !Number.isInteger(t.id) || t.discarded || !/^https?:/i.test(u) || NO_INJECT_PAGE.test(u)) continue;
    n++;
    try {
      const [probe] = await chrome.scripting.executeScript({ target: { tabId: t.id }, func: () => !!window.__underbookInjected });
      if (probe && probe.result) continue;
      if (files.css.length) await chrome.scripting.insertCSS({ target: { tabId: t.id }, files: files.css });
      await chrome.scripting.executeScript({ target: { tabId: t.id }, files: files.js });
    } catch (e) {
      ulog('[Underbook] open tab skipped:', e && e.message ? e.message : e);
    }
  }
  return n;
}
async function compare(query, opts = {}) {
  const p = new URLSearchParams({
    hotel: query.hotelName,
    checkIn: query.checkIn,
    checkOut: query.checkOut,
    adults: String(query.adults || 2),
  });
  if (query.gl) p.set('gl', String(query.gl));
  if (query.currency) p.set('currency', String(query.currency));
  if (query.curOff) p.set('cf', '1');
  p.set('xv', '143');
  p.set('rm', '2');
  p.set('nr', '1');
  p.set('rs', '1');
  p.set('lb', '1');
  p.set('sn', '1');
  p.set('pp', '1');
  p.set('ow', '1');
  p.set('cl', '1');
  if (query.loc) p.set('loc', String(query.loc).slice(0, 60));
  if (query.alt) p.set('alt', String(query.alt).slice(0, 120));
  if (isDevBuild()) p.set('dev', '1');
  if (opts && opts.background) p.delete('xv');
  ulog('[Underbook] /compare', query);
  let r;
  try {
    r = await fetch(`${API}/compare?${p.toString()}`, { cache: 'no-store' });
  } catch (e) {
    return { ok: false, error: `network: ${String(e && e.message ? e.message : e)}` };
  }
  if (!r.ok) {
    const t = await r.text().catch(() => '');
    return { ok: false, error: `backend ${r.status}: ${t.slice(0, 120)}` };
  }
  const a = await r.json().catch(() => null);
  if (!a) return { ok: false, error: 'bad response' };
  if (a.error) return { ok: false, error: a.error };
  if (a.none && a.reason === 'other_country' && Array.isArray(a.otherCountry) && a.otherCountry.length) {
    const { currency, sourceCount, feesUnverified, pointOfSale, otherCountry, pricedFor, fcData, checkedAt, ageMin } = a;
    return { ok: false, error: 'no prices', reason: a.reason, labelled: { currency, sourceCount, feesUnverified, pointOfSale, otherCountry, pricedFor, fcData, checkedAt, ageMin } };
  }
  if (a.none) return { ok: false, error: 'no prices', reason: a.reason || null, ...(/^\d{4}-\d{2}-\d{2}$/.test(String(a.opens || '')) ? { opens: a.opens } : {}) };
  if (a.consensus == null && !a.cheapest) return { ok: false, error: 'no prices' };
  ulog('[Underbook] verdict', a.verdict, 'consensus', a.consensus, 'cheapest', a.cheapest && a.cheapest.allIn);
  return { ok: true, ...a };
}
async function watch(body) {
  let r;
  try {
    r = await fetch(`${API}/watch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (e) {
    return { ok: false, error: `network: ${String(e && e.message ? e.message : e)}` };
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok || a.error) {
    const out = { ok: false, error: a.error || `backend ${r.status}` };
    if (typeof a.error === 'string' && a.error.trim() && r.status < 500) out.werr = a.error.trim().slice(0, 200);
    return out;
  }
  await noteWatch(body, a);
  return { ok: true, ...a };
}
const YMD = /^\d{4}-\d{2}-\d{2}$/;
const WATCH_ID = /^[A-Za-z0-9-]{8,64}$/;
const WATCH_KEEP = 30;
function watchList(raw) {
  return Array.isArray(raw) ? raw.filter((w) => w && typeof w === 'object' && typeof w.h === 'string' && w.h && YMD.test(w.ci || '') && YMD.test(w.co || '')) : [];
}
async function noteWatch(body, res) {
  try {
    if (!body || !res) return;
    const h = String(body.hotel || '').trim().slice(0, 200), ci = String(body.checkIn || ''), co = String(body.checkOut || '');
    if (!h || !YMD.test(ci) || !YMD.test(co)) return;
    const ad = Math.min(10, Math.max(1, Math.round(Number(body.adults) || 2)));
    const id = typeof res.id === 'string' && WATCH_ID.test(res.id) ? res.id : null;
    const st = (await chrome.storage.local.get(['ub_watches'])) || {};
    const today = localDay(Date.now());
    const list = watchList(st.ub_watches).filter((w) => w.co >= today);
    const sameStay = (w) => w.h.toLowerCase() === h.toLowerCase() && w.ci === ci && w.co === co && Number(w.ad) === ad;
    const booked = body.booked === true;
    let out;
    if (id) out = [{ id, h, ci, co, ad, b: booked, t: Date.now() }, ...list.filter((w) => w.id !== id)];
    else if (list.some(sameStay)) out = list.map((w) => (sameStay(w) && booked ? { ...w, b: true } : w));
    else out = [{ id: null, h, ci, co, ad, b: booked, t: Date.now() }, ...list];
    await chrome.storage.local.set({ ub_watches: out.slice(0, WATCH_KEEP) });
  } catch { }
}
async function unwatch(id) {
  if (typeof id !== 'string' || !WATCH_ID.test(id)) return { ok: false, error: 'bad id' };
  let r;
  try {
    r = await fetch(`${API}/unwatch?id=${encodeURIComponent(id)}`, { method: 'POST', cache: 'no-store' });
  } catch (e) {
    return { ok: false, error: `network: ${String(e && e.message ? e.message : e)}` };
  }
  const t = await r.text().catch(() => '');
  if (!r.ok || !/<title>Watch stopped\b/.test(t)) return { ok: false, error: `backend ${r.status}` };
  try {
    const st = (await chrome.storage.local.get(['ub_watches'])) || {};
    await chrome.storage.local.set({ ub_watches: watchList(st.ub_watches).filter((w) => w.id !== id) });
  } catch { }
  return { ok: true };
}
const UI_LANGS = ['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'ms', 'nl', 'no',
  'pl', 'pt_BR', 'pt_PT', 'ro', 'ru', 'sk', 'sv', 'th', 'tr', 'uk', 'vi', 'zh_CN', 'zh_TW'];
function manifestVersion() { try { return String(chrome.runtime.getManifest().version || ''); } catch { return ''; } }
function positional(m) {
  const ph = {};
  for (const [k, v] of Object.entries((m && m.placeholders) || {})) ph[k.toLowerCase()] = String(v && v.content);
  return String(m.message).replace(/\$([A-Za-z0-9_@]+)\$/g, (x, n) => (ph[n.toLowerCase()] != null ? ph[n.toLowerCase()] : x));
}
async function readLocale(l) {
  const r = await fetch(chrome.runtime.getURL(`_locales/${l}/messages.json`));
  if (!r.ok) throw new Error(`locale ${l}: ${r.status}`);
  return r.json();
}
async function buildLangPack(l) {
  const m = {};
  for (const loc of l === 'en' ? ['en'] : ['en', l]) {
    for (const [k, v] of Object.entries(await readLocale(loc))) if (v && typeof v.message === 'string') m[k] = positional(v);
  }
  return { v: manifestVersion(), l, m };
}
async function setLang(l) {
  if (!l) { await chrome.storage.local.remove(['ub_lang', 'ub_lang_pack']); return { ok: true }; }
  if (!UI_LANGS.includes(l)) return { ok: false, error: 'unknown language' };
  const pack = await buildLangPack(l);
  await chrome.storage.local.set({ ub_lang: l, ub_lang_pack: pack });
  return { ok: true };
}
async function refreshLangPack() {
  try {
    const st = (await chrome.storage.local.get(['ub_lang'])) || {};
    if (st.ub_lang) await setLang(UI_LANGS.includes(st.ub_lang) ? st.ub_lang : '');
  } catch { try { await chrome.storage.local.remove(['ub_lang', 'ub_lang_pack']); } catch { } }
}
const BG_EN = {
  tbPaused: 'Underbook is paused. Click to turn it back on.',
  tbPausedUntil: 'Underbook is paused until $1. Click to turn it back on.',
};
let langPack = null;
function bgMsg(key, subs = []) {
  const sub = (s) => String(s).replace(/\uE000([1-9])\uE001|\$(\d)|\$\$/g, (x, k, d) => (k || d ? String(subs[(k || d) - 1] == null ? '' : subs[(k || d) - 1]) : '$'));
  const pack = langPack && langPack.m && langPack.v === manifestVersion() ? langPack.m : null;
  if (pack && typeof pack[key] === 'string' && pack[key]) return sub(pack[key]);
  try { const s = chrome.i18n.getMessage(key, subs.map(String)); if (s) return sub(s); } catch { }
  return BG_EN[key] ? sub(BG_EN[key]) : '';
}
function bgLang() {
  if (langPack && langPack.l && langPack.v === manifestVersion()) return String(langPack.l).replace('_', '-');
  try { return chrome.i18n.getUILanguage() || 'en'; } catch { return 'en'; }
}
function pauseWhen(t) {
  for (const l of [bgLang(), 'en']) {
    try { return new Date(t).toLocaleString(l, { weekday: 'short', hour: 'numeric', minute: '2-digit' }); } catch { }
  }
  return new Date(t).toISOString();
}
function pauseActive(p, now = Date.now()) {
  return !!p && typeof p === 'object' && (!(Number(p.until) > 0) || Number(p.until) > now);
}
let pauseNow = null;
let pauseTimer = null;
async function applyPause(wasPaused = false) {
  let st = {};
  try { st = (await chrome.storage.local.get(['ub_pause', 'ub_lang_pack'])) || {}; } catch { return 'nostore'; }
  langPack = st.ub_lang_pack || null;
  if (langPack && langPack.v !== manifestVersion()) quiet(refreshLangPack());
  const p = st.ub_pause, now = Date.now();
  try { clearTimeout(pauseTimer); } catch { }
  if (pauseActive(p, now)) {
    pauseNow = p;
    try {
      const a = chrome.action;
      quiet(a.setBadgeText({ text: TOOLBAR.paused.text }));
      quiet(a.setBadgeBackgroundColor({ color: TOOLBAR.paused.color }));
      if (typeof a.setBadgeTextColor === 'function') quiet(a.setBadgeTextColor({ color: '#ffffff' }));
      quiet(a.setTitle({ title: pauseTitle(p) }));
    } catch (e) { ulog('[Underbook] paused icon failed:', e && e.message ? e.message : e); }
    try {
      if (Number(p.until) > 0) pauseTimer = setTimeout(() => { quiet(applyPause()); }, Math.min(2147483647, Math.max(1000, Number(p.until) - now + 500)));
    } catch { }
    return 'paused';
  }
  const was = pauseNow || wasPaused;
  pauseNow = null;
  if (p) { try { await chrome.storage.local.remove('ub_pause'); } catch { } }
  if (!was && !p) return 'on';
  try { const a = chrome.action; quiet(a.setBadgeText({ text: '' })); quiet(a.setTitle({ title: defaultTitle() })); } catch { }
  try { await restoreMark(); } catch { }
  return 'resumed';
}
function pauseTitle(p) {
  return (Number(p && p.until) > 0 ? bgMsg('tbPausedUntil', [pauseWhen(Number(p.until))]) : bgMsg('tbPaused')).slice(0, 300);
}
function fromOwnPage(sender) {
  try {
    const base = chrome.runtime.getURL('');
    return !!sender && typeof sender.url === 'string' && !!base && sender.url.startsWith(base);
  } catch { return false; }
}
function openSettings() {
  try {
    if (chrome.runtime && typeof chrome.runtime.openOptionsPage === 'function') { quiet(chrome.runtime.openOptionsPage()); return true; }
  } catch (e) { ulog('[Underbook] settings page failed:', e && e.message ? e.message : e); }
  return false;
}
try {
  chrome.runtime.setUninstallURL(
    `http://127.0.0.1:47391/uninstall?v=${encodeURIComponent(chrome.runtime.getManifest().version)}`
  );
} catch (e) {
  ulog('[Underbook] setUninstallURL unavailable', e);
}
const TOOLBAR = {
  site: { text: 'ON', color: '#44403c' },
  checking: { text: '\u2026', color: '#44403c' },
  lower: { text: '\u2193', color: '#b45309' },
  best: { text: '\u2713', color: '#047857' },
  checked: { text: '\u2713', color: '#57534e' },
  off: { text: '', color: null },
  paused: { text: 'OFF', color: '#57534e' },
  siteoff: { text: 'OFF', color: '#57534e' },
};
function quiet(p) { try { if (p && typeof p.catch === 'function') p.catch(() => {}); } catch { } }
function drawToolbar(tabId, state, title) {
  const s = Object.prototype.hasOwnProperty.call(TOOLBAR, state) ? TOOLBAR[state] : null;
  if (!s || !Number.isInteger(tabId) || tabId < 0) return false;
  if (pauseNow && state !== 'paused') {
    quiet(applyPause().then((r) => { if (r !== 'paused' && !pauseNow) drawToolbar(tabId, state, title); }));
    return false;
  }
  try {
    const a = chrome.action;
    quiet(a.setBadgeText({ tabId, text: s.text }));
    if (s.color) {
      quiet(a.setBadgeBackgroundColor({ tabId, color: s.color }));
      if (typeof a.setBadgeTextColor === 'function') quiet(a.setBadgeTextColor({ tabId, color: '#ffffff' }));
    }
    let def = 'Underbook';
    try { def = (chrome.runtime.getManifest().action || {}).default_title || def; } catch { }
    const t = typeof title === 'string' ? title.slice(0, 300) : '';
    quiet(a.setTitle({ tabId, title: state === 'off' || !t ? def : t }));
    return true;
  } catch (e) {
    ulog('[Underbook] toolbar state failed:', e && e.message ? e.message : e);
    return false;
  }
}
function postEvent(body) {
  if (UB_USAGE_NOTICE) { quiet(usageOff().then((off) => { if (!off) sendEvent(body); })); return; }
  sendEvent(body);
}
function sendEvent(body) {
  try {
    fetch(`${API}/event`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
  } catch { }
}
async function usageOff() {
  try { const o = await chrome.storage.local.get('ub_usage_off'); return !o || o.ub_usage_off === '1'; } catch { return true; }
}
const SENT_ONCE = new Set();
function sentBefore(o) {
  let key = null;
  if (o.ev === 'ping' || o.ev === 'ping_pinned') key = `${o.ev}|${o.id}|${new Date().toISOString().slice(0, 10)}`;
  else if (o.ev === 'onb_shown' || o.ev === 'onb_skip_try') key = `onb|${o.id}`;
  if (!key) return false;
  if (SENT_ONCE.has(key)) return true;
  SENT_ONCE.add(key);
  return false;
}
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === 'UNDERBOOK_TOOLBAR') {
    if (sender && sender.tab && (sender.frameId == null || sender.frameId === 0)) drawToolbar(sender.tab.id, msg.state, msg.title);
    return false;
  }
  if (msg && msg.type === 'UNDERBOOK_PINNED') {
    try {
      if (!chrome.action || typeof chrome.action.getUserSettings !== 'function') { sendResponse({ pinned: null }); return false; }
      Promise.resolve(chrome.action.getUserSettings())
        .then((s) => sendResponse({ pinned: !!(s && s.isOnToolbar) }))
        .catch(() => sendResponse({ pinned: null }));
      return true;
    } catch {
      sendResponse({ pinned: null });
      return false;
    }
  }
  if (msg && msg.type === 'UNDERBOOK_COMPARE' && msg.query) {
    compare(msg.query)
      .then(sendResponse)
      .catch((e) => sendResponse({ ok: false, error: String(e && e.message ? e.message : e) }));
    return true;
  }
  if (msg && msg.type === 'UNDERBOOK_WATCH' && msg.watch) {
    watch(msg.watch)
      .then(sendResponse)
      .catch((e) => sendResponse({ ok: false, error: String(e && e.message ? e.message : e) }));
    return true;
  }
  if (msg && msg.type === 'UNDERBOOK_OPTIONS') { openSettings(); return false; }
  if (msg && (msg.type === 'UNDERBOOK_UNWATCH' || msg.type === 'UNDERBOOK_LANG') && !fromOwnPage(sender)) { sendResponse({ ok: false, error: 'not allowed' }); return false; }
  if (msg && msg.type === 'UNDERBOOK_UNWATCH') {
    unwatch(msg.id).then(sendResponse).catch((e) => sendResponse({ ok: false, error: String(e && e.message ? e.message : e) }));
    return true;
  }
  if (msg && msg.type === 'UNDERBOOK_LANG') {
    setLang(typeof msg.lang === 'string' ? msg.lang : '').then(sendResponse).catch((e) => sendResponse({ ok: false, error: String(e && e.message ? e.message : e) }));
    return true;
  }
  if (msg && msg.type === 'UNDERBOOK_EVENT' && msg.payload) {
    try {
      const { id, ev, verdict, dsi, dev, dc } = msg.payload;
      const o = { id, ev, dsi };
      if (ev === 'ping' && Number.isInteger(dc)) o.dc = dc;
      if (verdict != null) o.verdict = verdict;
      if (dev === true) o.dev = true;
      if (ev === 'ping') quiet(dropCheck());
      if (sentBefore(o)) return false;
      if (UB_EVENTS_NO_ID) delete o.id;
      postEvent(JSON.stringify(o));
    } catch { }
    return false;
  }
  if (msg && msg.type === 'UNDERBOOK_WORDS') {
    const body = wordsBody(msg.text);
    if (!body) { sendResponse({ ok: false }); return false; }
    sendWords(body).then((ok) => sendResponse({ ok })).catch(() => sendResponse({ ok: false }));
    return true;
  }
  return false;
});
const WORDS_URL = 'http://127.0.0.1:47391/words';
function wordsBody(text) {
  const t = typeof text === 'string' ? text.replace(/\s+/g, ' ').trim().slice(0, 300) : '';
  if (t.length < 2) return null;
  let lang = '';
  try { lang = String(navigator.language || '').slice(0, 12); } catch { lang = ''; }
  return JSON.stringify({ fields: {
    text: { stringValue: t },
    page: { stringValue: (isDevBuild() ? 'test:' : '') + 'ext-lower' },
    lang: { stringValue: lang },
    createdAt: { timestampValue: new Date().toISOString() },
  } });
}
async function sendWords(body) {
  try {
    const r = await fetch(WORDS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    return !!(r && r.ok);
  } catch { return false; }
}
const DROP = {
  pct: 0.05, runs: 2, minAgeMs: 12 * 3600 * 1000, windowMs: 14 * 86400000, markMs: 3 * 86400000, gapMs: 7 * 86400000,
  text: '\u2193', color: '#1d4ed8',
};
const pad2 = (x) => String(x).padStart(2, '0');
const localDay = (t) => { const d = new Date(t); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
function handheld() {
  try { return /Android|iPhone|iPad|iPod|Mobile/i.test(typeof navigator !== 'undefined' ? String(navigator.userAgent || '') : ''); } catch { return false; }
}
function defaultTitle() {
  try { return (chrome.runtime.getManifest().action || {}).default_title || 'Underbook'; } catch { return 'Underbook'; }
}
function seenList(raw) {
  try { const m = typeof raw === 'string' ? JSON.parse(raw) : raw; return m && typeof m === 'object' ? m : {}; } catch { return {}; }
}
function stayOf(k, e) {
  const [, ci, co, ad, cur] = String(k).split('|');
  if (!e || typeof e !== 'object' || !/^\d{4}-\d{2}-\d{2}$/.test(ci || '') || !/^\d{4}-\d{2}-\d{2}$/.test(co || '')) return null;
  if (e.o !== true || typeof e.n !== 'string' || !e.n.trim() || typeof e.u !== 'string' || !/^https:\/\//i.test(e.u)) return null;
  if (!(Number(e.g) > 0) || typeof e.a !== 'boolean' || !(Number(e.t) > 0)) return null;
  return { k, n: e.n.trim(), ci, co, ad: Number(ad) || 2, cur: cur || 'USD', gl: e.gl || null, l: e.l || null, ...(typeof e.al === 'string' && e.al.trim() ? { al: e.al.trim() } : {}), u: e.u, g: Number(e.g), a: e.a, t: Number(e.t) };
}
function pickDropStay(seen, state, now) {
  const today = localDay(now);
  const out = [];
  for (const [k, e] of Object.entries(seen)) {
    const s = stayOf(k, e);
    if (!s || state.done[k] || s.ci <= today) continue;
    if (now - s.t < DROP.minAgeMs || now - s.t > DROP.windowMs) continue;
    const r = state.s[k] && state.s[k].t0 === s.t ? state.s[k] : null;
    out.push({ s, pending: !!(r && r.n > 0), last: (r && r.last) || 0 });
  }
  out.sort((x, y) => (y.pending - x.pending) || (x.last - y.last) || (y.s.t - x.s.t));
  return out.length ? out[0].s : null;
}
function dropReading(res, s) {
  if (!res || !res.ok || res.consensus == null) return null;
  if ((res.currency || 'USD') !== s.cur) return null;
  if ((res.consensusAllIn != null) !== s.a) return null;
  const v = Number(s.a ? res.consensusAllIn : res.consensus);
  return v > 0 ? v : null;
}
function markMoney(n, cur) {
  try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.round(n)); } catch { return `${Math.round(n)} ${cur}`; }
}
function markDay(ymdOrT) {
  try {
    const d = typeof ymdOrT === 'number' ? new Date(ymdOrT) : new Date(`${ymdOrT}T12:00:00Z`);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(typeof ymdOrT === 'number' ? {} : { timeZone: 'UTC' }) });
  } catch { return String(ymdOrT); }
}
function markTitle(m) {
  const name = m.n.length > 70 ? `${m.n.slice(0, 69)}\u2026` : m.n;
  const basis = m.a ? 'all-in' : 'before taxes';
  const t = `Underbook: the going rate fell for a stay you checked. ${name}, ${markDay(m.ci)} to ${markDay(m.co)}, ${m.ad} adult${m.ad === 1 ? '' : 's'}: `
    + `about ${markMoney(m.g1, m.cur)} a night ${basis}, down from about ${markMoney(m.g0, m.cur)} when you checked it on ${markDay(m.t0)}. `
    + 'Click to open that stay.';
  return t.slice(0, 300);
}
function drawMark(m) {
  try {
    const a = chrome.action;
    quiet(a.setBadgeText({ text: DROP.text }));
    quiet(a.setBadgeBackgroundColor({ color: DROP.color }));
    if (typeof a.setBadgeTextColor === 'function') quiet(a.setBadgeTextColor({ color: '#ffffff' }));
    quiet(a.setTitle({ title: markTitle(m) }));
  } catch (e) { ulog('[Underbook] drop mark failed:', e && e.message ? e.message : e); }
}
async function clearMark() {
  try { await chrome.storage.local.remove('ub_drop_mark'); } catch { }
  try { const a = chrome.action; quiet(a.setBadgeText({ text: '' })); quiet(a.setTitle({ title: defaultTitle() })); } catch { }
}
function markStands(m, now, off) {
  return !!m && typeof m === 'object' && !off && typeof m.u === 'string' && now - (Number(m.at) || 0) < DROP.markMs && String(m.ci || '') > localDay(now);
}
async function restoreMark() {
  const st = await chrome.storage.local.get(['ub_drop_mark', 'ub_drop_optin', 'ub_pause']);
  if (!st.ub_drop_mark) return false;
  if (pauseActive(st.ub_pause)) return false;
  if (markStands(st.ub_drop_mark, Date.now(), !st.ub_drop_optin)) { drawMark(st.ub_drop_mark); return true; }
  await clearMark();
  return false;
}
async function bgTele(ev) {
  try {
    const o = await chrome.storage.local.get(['ub_install_id', 'ub_install_ts']);
    if (!o || !o.ub_install_id) return;
    const now = Date.now(), ts = parseInt(o.ub_install_ts, 10);
    const p = { id: o.ub_install_id, ev, dsi: ts && ts <= now ? Math.floor((now - ts) / 86400000) : 0 };
    if (UB_EVENTS_NO_ID) delete p.id;
    if (isDevBuild()) p.dev = true;
    postEvent(JSON.stringify(p));
  } catch { }
}
async function dropPinned() {
  try {
    const a = chrome.action;
    if (!a || typeof a.getUserSettings !== 'function') return null;
    const s = await a.getUserSettings();
    return s && typeof s.isOnToolbar === 'boolean' ? s.isOnToolbar : null;
  } catch { return null; }
}
let dropBusy = false;
async function dropCheck() {
  if (dropBusy) return 'busy';
  dropBusy = true;
  try {
    const st = await chrome.storage.local.get(['ub_seen', 'ub_drop', 'ub_drop_mark', 'ub_drop_optin', 'ub_pause']);
    if (!st.ub_drop_optin) { if (st.ub_drop_mark) await clearMark(); return 'off'; }
    if (pauseActive(st.ub_pause)) return 'paused';
    if (handheld()) return 'handheld';
    if ((await dropPinned()) === false) return 'unpinned';
    const now = Date.now(), day = new Date(now).toISOString().slice(0, 10);
    const state = st.ub_drop && typeof st.ub_drop === 'object' ? st.ub_drop : {};
    if (state.day === day) return 'today';
    state.day = day;
    const seen = seenList(st.ub_seen);
    const keep = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k]) => Object.prototype.hasOwnProperty.call(seen, k)));
    state.s = keep(state.s);
    state.done = keep(state.done);
    const save = () => chrome.storage.local.set({ ub_drop: state });
    if (st.ub_drop_mark) {
      if (markStands(st.ub_drop_mark, now, false)) { await save(); return 'marked'; }
      await clearMark();
    }
    if (state.lastMark && now - state.lastMark < DROP.gapMs) { await save(); return 'gap'; }
    const s = pickDropStay(seen, state, now);
    if (!s) { await save(); return 'none'; }
    await save();
    const res = await compare({ hotelName: s.n, checkIn: s.ci, checkOut: s.co, adults: s.ad, gl: s.gl, currency: s.cur, loc: s.l, ...(s.al ? { alt: s.al } : {}) }, { background: true });
    quiet(bgTele('drop_recheck'));
    const v = dropReading(res, s);
    const r = state.s[s.k] && state.s[s.k].t0 === s.t ? state.s[s.k] : { t0: s.t, n: 0 };
    r.last = now;
    let out;
    if (v == null) { r.n = 0; out = 'noread'; }
    else if (v > s.g * (1 - DROP.pct)) { r.n = 0; out = 'above'; }
    else { r.n += 1; r.v = Math.round(v); out = 'below'; }
    state.s[s.k] = r;
    if (r.n >= DROP.runs) {
      const m = { k: s.k, n: s.n, ci: s.ci, co: s.co, ad: s.ad, cur: s.cur, a: s.a, u: s.u, g0: s.g, g1: Math.round(v), t0: s.t, at: now };
      state.done[s.k] = now;
      state.lastMark = now;
      delete state.s[s.k];
      await chrome.storage.local.set({ ub_drop: state, ub_drop_mark: m });
      drawMark(m);
      quiet(bgTele('drop_mark'));
      return 'mark';
    }
    await save();
    return out;
  } catch (e) {
    ulog('[Underbook] drop check failed:', e && e.message ? e.message : e);
    return 'error';
  } finally {
    dropBusy = false;
  }
}
async function markShowsOn(tabId) {
  const a = chrome.action;
  if (!a || typeof a.getBadgeText !== 'function') return false;
  if ((await a.getBadgeText({ tabId })) !== DROP.text) return false;
  if (typeof a.getBadgeBackgroundColor !== 'function') return true;
  const c = await a.getBadgeBackgroundColor({ tabId });
  const hex = Array.isArray(c) ? '#' + c.slice(0, 3).map((x) => Number(x).toString(16).padStart(2, '0')).join('') : String(c || '').toLowerCase();
  return hex === DROP.color;
}
async function openDropMark(tab) {
  try {
    const st = await chrome.storage.local.get(['ub_drop_mark']);
    const m = st && st.ub_drop_mark;
    if (!m || typeof m.u !== 'string') return false;
    if (!(await markShowsOn(tab.id))) return false;
    await clearMark();
    if (String(m.ci || '') <= localDay(Date.now())) return false;
    await chrome.storage.local.set({ ub_drop_open: JSON.stringify({ k: m.k, t: Date.now() }) });
    const o = { url: m.u };
    if (Number.isInteger(tab.index)) o.index = tab.index + 1;
    quiet(chrome.tabs.create(o));
    quiet(bgTele('drop_click'));
    return true;
  } catch (e) {
    ulog('[Underbook] drop mark click failed:', e && e.message ? e.message : e);
    return false;
  }
}
try {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes) return;
    if (changes.ub_pause || changes.ub_lang_pack) quiet(applyPause(!!(changes.ub_pause && changes.ub_pause.oldValue)));
    if (changes.ub_drop_optin && !changes.ub_drop_optin.newValue) { quiet(clearMark()); return; }
    if (!changes.ub_seen) return;
    quiet(chrome.storage.local.get(['ub_drop_mark']).then((st) => {
      const m = st && st.ub_drop_mark;
      const e = m ? seenList(changes.ub_seen.newValue)[m.k] : null;
      if (m && e && Number(e.t) > Number(m.t0)) return clearMark();
      return null;
    }));
  });
} catch { }
quiet((async () => { try { await restoreMark(); } catch { } })());
quiet((async () => { try { await applyPause(); } catch { } })());
const HELP_URL = 'http://127.0.0.1:47391/how-underbook-works';
function openHelp(tab) {
  try {
    const u = String((tab && tab.url) || '');
    if (tab && tab.id != null && (!u || /^(chrome|edge|about):\/?\/?(newtab|home)\b/i.test(u) || /^about:(newtab|home|blank)$/i.test(u))) {
      quiet(chrome.tabs.update(tab.id, { url: HELP_URL }));
    } else {
      const o = { url: HELP_URL };
      if (tab && Number.isInteger(tab.index)) o.index = tab.index + 1;
      quiet(chrome.tabs.create(o));
    }
  } catch (e) { ulog('[Underbook] help page failed:', e && e.message ? e.message : e); }
}
chrome.action.onClicked.addListener(async (tab) => {
  if (!tab || tab.id == null) return;
  let paused = false;
  try { paused = (await applyPause()) === 'paused'; } catch { paused = false; }
  if (!paused && await openDropMark(tab)) return;
  if (!/^https?:/i.test(tab.url || '')) { if (!(paused && openSettings())) openHelp(tab); return; }
  try {
    await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['src/banner.css'] });
    const [probe] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => { if (window.__underbookRun) { window.__underbookRun(); return 'ran'; } window.__underbookForce = true; return 'inject'; },
    });
    if (probe && probe.result === 'inject') {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['src/content-ota.js'] });
    }
  } catch (e) {
    const m = String(e && e.message ? e.message : e);
    ulog('[Underbook] toolbar trigger failed:', m);
    if (/cannot be scripted|cannot access|must request permission|extensions gallery|chrome-extension:|blocked/i.test(m)) openHelp(tab);
  }
});
