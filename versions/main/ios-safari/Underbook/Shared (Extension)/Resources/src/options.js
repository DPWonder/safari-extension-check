(function () {
  'use strict';
  const OPT_EN = {
    cardLocale: "en",
    dateRange: "$1 to $2",
    nNights_one: "$1 night",
    nNights_other: "$1 nights",
    nAdults_one: "$1 adult",
    nAdults_other: "$1 adults",
    stayLine: "$1 \u00b7 $2 ($3) \u00b7 $4",
    emailsEnglish: "Emails are in English.",
    priceWatchOn: "Price watch on",
    bookingWatchOn: "Booking watch on",
    reviewAskLink: "Rate Underbook",
    gateResume: "Turn Underbook back on",
    gateSiteOn: "Turn it on for $1",
    optTitle: "Underbook settings",
    optPauseHead: "Pause Underbook",
    optStateOn: "Underbook is on.",
    optStatePaused: "Underbook is paused until you turn it back on.",
    optStatePausedUntil: "Underbook is paused until $1.",
    optPauseWhat: "While it is paused, Underbook checks no hotel, shows no card and sends nothing. Your price watches keep running: each of their emails has a link that stops the watch in one click.",
    optPause24: "Pause for 24 hours",
    optPauseOn: "Pause until I turn it back on",
    optSitesHead: "Sites where Underbook is off",
    optSitesWhat: "On these sites Underbook checks no hotel and shows no card. To add one, open the \u22ef menu on Underbook's card on that site.",
    optSitesNone: "None yet. Underbook runs on every site.",
    optSiteOn: "Turn on",
    optWatchesHead: "Your price watches",
    optWatchesWhat: "Price watches set from this browser. Stopping one here works like the one-click link at the bottom of its emails.",
    optWatchesNone: "No price watch has been set from this browser yet.",
    optWatchesOlder: "Not listed here: watches set with an older version of Underbook, in another browser or on underbook.co. To stop one of those, use the one-click link at the bottom of any email about it.",
    optWatchSince: "Set on $1",
    optWatchStop: "Stop this watch",
    optWatchStopLabel: "Stop the price watch for $1",
    optWatchStopping: "Stopping\u2026",
    optWatchStopped: "Stopped. No more email about this stay.",
    optWatchStopFail: "Could not stop it right now. Try again in a minute, or use the link in its emails.",
    optWatchNoStop: "To stop this one, use the one-click link at the bottom of its emails.",
    optLangHead: "Language",
    optLangLabel: "Language of the card and of this page",
    optLangAuto: "Your browser's language ($1)",
    optLangFail: "Could not change the language. Try again.",
    optPrivacy: "These settings stay in this browser and are not sent to Underbook. Only one press sends something: \"Stop this watch\" sends that watch's code, the same one the link in its emails carries.",
  };
  const LANGS = [
    ['cs', '\u010ce\u0161tina'], ['da', 'Dansk'], ['de', 'Deutsch'], ['en', 'English'], ['es', 'Espa\u00f1ol'], ['fr', 'Fran\u00e7ais'],
    ['hr', 'Hrvatski'], ['id', 'Bahasa Indonesia'], ['it', 'Italiano'], ['hu', 'Magyar'], ['ms', 'Bahasa Melayu'],
    ['nl', 'Nederlands'], ['no', 'Norsk'], ['pl', 'Polski'], ['pt_BR', 'Portugu\u00eas (Brasil)'], ['pt_PT', 'Portugu\u00eas (Portugal)'],
    ['ro', 'Rom\u00e2n\u0103'], ['sk', 'Sloven\u010dina'], ['fi', 'Suomi'], ['sv', 'Svenska'], ['tr', 'T\u00fcrk\u00e7e'], ['vi', 'Ti\u1ebfng Vi\u1ec7t'],
    ['el', '\u0395\u03bb\u03bb\u03b7\u03bd\u03b9\u03ba\u03ac'], ['bg', '\u0411\u044a\u043b\u0433\u0430\u0440\u0441\u043a\u0438'], ['ru', '\u0420\u0443\u0441\u0441\u043a\u0438\u0439'], ['uk', '\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430'], ['he', '\u05e2\u05d1\u05e8\u05d9\u05ea'], ['ar', '\u0627\u0644\u0639\u0631\u0628\u064a\u0629'],
    ['th', '\u0e44\u0e17\u0e22'], ['ja', '\u65e5\u672c\u8a9e'], ['ko', '\ud55c\uad6d\uc5b4'], ['zh_CN', '\u7b80\u4f53\u4e2d\u6587'], ['zh_TW', '\u7e41\u9ad4\u4e2d\u6587'],
  ];
  const $ = (s) => document.querySelector(s);
  const S = { pause: null, sites: [], watches: [], lang: '', pack: null, stopped: new Map(), shown: '' };
  const OPEN = '\ue000', CLOSE = '\ue001';
  const TOK = /\ue000([1-9])\ue001/g;
  function version() { try { return String(chrome.runtime.getManifest().version || ''); } catch { return ''; } }
  function packOk() {
    const p = S.pack;
    return !!S.lang && !!p && typeof p === 'object' && p.l === S.lang && !!p.m && (!version() || p.v === version());
  }
  function raw(key, n) {
    let s = '';
    if (packOk() && typeof S.pack.m[key] === 'string' && S.pack.m[key]) {
      s = S.pack.m[key].replace(/\$([1-9])|\$\$/g, (m, d) => (d ? (Number(d) <= n ? `${OPEN}${d}${CLOSE}` : '') : '$'));
    } else {
      try { s = chrome.i18n.getMessage(key, Array.from({ length: n }, (_, i) => `${OPEN}${i + 1}${CLOSE}`)) || ''; } catch { s = ''; }
    }
    if (!s) s = String(OPT_EN[key] == null ? '' : OPT_EN[key]).replace(/\$([1-9])/g, `${OPEN}$1${CLOSE}`);
    return s;
  }
  function lang() {
    if (packOk()) return S.pack.l.replace('_', '-');
    const l = raw('cardLocale', 0);
    return /^[a-z]{2,3}(-[A-Z]{2})?(-u-nu-latn)?$/.test(l) ? l : 'en';
  }
  const rtl = () => /^(he|ar|fa|ur)(-|$)/.test(lang());
  function iso(v) {
    const t = String(v);
    if (/[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u200f]/.test(t)) return `\u2067${t}\u2069`;
    if (/[\p{L}\u200e]/u.test(t)) return `\u2066${t}\u2069`;
    return t;
  }
  function M(key, ...subs) {
    return raw(key, subs.length).replace(TOK, (m, d) => { const v = String(subs[d - 1] == null ? '' : subs[d - 1]); return rtl() && v ? iso(v) : v; });
  }
  function P(base, n) {
    let form = 'other';
    try { form = new Intl.PluralRules(lang()).select(n); } catch { form = 'other'; }
    const key = form !== 'other' && raw(`${base}_${form}`, 0) ? `${base}_${form}` : `${base}_other`;
    return M(key, String(n));
  }
  function dateLocale() {
    const c = lang();
    if (c !== 'en') return c;
    const l = String(navigator.language || 'en-US');
    return /^en(-|$)/i.test(l) ? l : 'en-GB';
  }
  function fmtDay(ymd) {
    try { return new Date(`${ymd}T12:00:00Z`).toLocaleDateString(dateLocale(), { month: 'short', day: 'numeric', timeZone: 'UTC' }); } catch { return ymd; }
  }
  function fmtWhen(t) {
    try { return new Date(t).toLocaleString(dateLocale(), { weekday: 'short', hour: 'numeric', minute: '2-digit' }); } catch { return new Date(t).toISOString(); }
  }
  const pad2 = (x) => String(x).padStart(2, '0');
  const localYmd = (t) => { const d = new Date(t); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
  function pauseActive(p) { return !!p && typeof p === 'object' && (!(Number(p.until) > 0) || Number(p.until) > Date.now()); }
  function siteList(v) { return Array.isArray(v) ? v.filter((h) => typeof h === 'string' && /^[a-z0-9.-]{1,253}$/.test(h)) : []; }
  function watchList(v) {
    const ymd = /^\d{4}-\d{2}-\d{2}$/;
    return Array.isArray(v) ? v.filter((w) => w && typeof w === 'object' && typeof w.h === 'string' && w.h && ymd.test(w.ci || '') && ymd.test(w.co || '')) : [];
  }
  async function load() {
    let o = {};
    try { o = (await chrome.storage.local.get(['ub_pause', 'ub_off_sites', 'ub_watches', 'ub_lang', 'ub_lang_pack'])) || {}; } catch { o = {}; }
    S.pause = o.ub_pause || null;
    S.sites = siteList(o.ub_off_sites);
    S.watches = watchList(o.ub_watches);
    S.lang = typeof o.ub_lang === 'string' ? o.ub_lang : '';
    S.pack = o.ub_lang_pack || null;
  }
  const set = (o) => chrome.storage.local.set(o);
  function words() {
    const de = document.documentElement;
    de.lang = lang();
    de.dir = rtl() ? 'rtl' : 'ltr';
    document.title = M('optTitle');
    document.querySelectorAll('[data-m]').forEach((el) => { el.textContent = M(el.getAttribute('data-m')); });
  }
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function renderPause() {
    const on = pauseActive(S.pause);
    const st = $('#pause-state');
    st.textContent = !on ? M('optStateOn') : Number(S.pause.until) > 0 ? M('optStatePausedUntil', fmtWhen(Number(S.pause.until))) : M('optStatePaused');
    st.classList.toggle('on', !on);
    $('#pause-off').hidden = on;
    $('#pause-onrow').hidden = !on;
  }
  async function setPause(until) {
    S.pause = until == null ? null : { until, at: Date.now() };
    try { await set({ ub_pause: S.pause }); } catch { }
    renderPause();
    (S.pause ? $('#resume') : $('#pause-24')).focus();
  }
  function renderSites() {
    const ul = $('#sites');
    ul.textContent = '';
    for (const h of S.sites) {
      const li = el('li', 'item');
      const name = el('span', 'site', h);
      name.dir = 'ltr';
      const b = el('button', 'btn btn-2', M('optSiteOn'));
      b.type = 'button';
      b.setAttribute('aria-label', M('gateSiteOn', h));
      b.setAttribute('data-site', h);
      b.addEventListener('click', () => removeSite(h));
      li.append(name, b);
      ul.appendChild(li);
    }
    $('#sites-none').hidden = S.sites.length > 0;
  }
  async function removeSite(h) {
    const i = S.sites.indexOf(h);
    S.sites = S.sites.filter((s) => s !== h);
    try { await set({ ub_off_sites: S.sites }); } catch { }
    renderSites();
    const next = $('#sites').querySelectorAll('button')[Math.min(i, S.sites.length - 1)];
    (next || $('#sites-h')).focus();
  }
  function watchesShown() {
    const today = localYmd(Date.now());
    const live = S.watches.filter((w) => w.co >= today && !S.stopped.has(w.id));
    return [...live, ...[...S.stopped.values()].filter((w) => !live.includes(w))];
  }
  const watchesSig = (list) => list.map((w) => `${w.id}|${w.h}|${w.ci}|${w.co}|${w.ad}|${w.b}|${S.stopped.has(w.id)}`).join(';');
  function renderWatches(force = true) {
    const list = watchesShown();
    const sig = watchesSig(list);
    if (!force && sig === S.shown) return;
    S.shown = sig;
    const ul = $('#watches');
    ul.textContent = '';
    for (const w of list) {
      const li = el('li', 'item watch');
      const nights = Math.max(1, Math.round((Date.parse(`${w.co}T00:00:00Z`) - Date.parse(`${w.ci}T00:00:00Z`)) / 86400000));
      const hotel = w.h.length > 80 ? `${w.h.slice(0, 79)}\u2026` : w.h;
      li.appendChild(el('p', 'watch-kind', `${M(w.b ? 'bookingWatchOn' : 'priceWatchOn')} \u00b7 ${M('optWatchSince', fmtDay(localYmd(Number(w.t) || Date.now())))}`));
      li.appendChild(el('p', 'watch-stay', M('stayLine', hotel, M('dateRange', fmtDay(w.ci), fmtDay(w.co)), P('nNights', nights), P('nAdults', Number(w.ad) || 2))));
      const msg = el('p', 'watch-msg');
      msg.setAttribute('role', 'status');
      msg.tabIndex = -1;
      if (S.stopped.has(w.id)) {
        msg.className = 'watch-msg ok';
        msg.textContent = M('optWatchStopped');
      } else if (w.id) {
        const b = el('button', 'btn btn-2', M('optWatchStop'));
        b.type = 'button';
        b.setAttribute('aria-label', M('optWatchStopLabel', hotel));
        b.addEventListener('click', () => stopWatch(w, b, msg));
        li.appendChild(b);
      } else {
        li.appendChild(el('p', 'note', M('optWatchNoStop')));
      }
      li.appendChild(msg);
      ul.appendChild(li);
    }
    $('#watches-none').hidden = list.length > 0;
  }
  async function stopWatch(w, b, msg) {
    b.disabled = true;
    msg.className = 'watch-msg';
    msg.textContent = M('optWatchStopping');
    let r = null;
    try { r = await chrome.runtime.sendMessage({ type: 'UNDERBOOK_UNWATCH', id: w.id }); } catch { r = null; }
    if (r && r.ok) {
      S.stopped.set(w.id, w);
      S.shown = watchesSig(watchesShown());
      msg.className = 'watch-msg ok';
      msg.textContent = M('optWatchStopped');
      b.remove();
      msg.focus();
    } else {
      msg.className = 'watch-msg bad';
      msg.textContent = M('optWatchStopFail');
      b.disabled = false;
    }
  }
  function renderLang() {
    const box = $('#lang-box');
    let shipped = '';
    try { shipped = chrome.i18n.getMessage('cardLocale') || ''; } catch { shipped = ''; }
    if (!shipped) { box.hidden = true; return; }
    const code = shipped.replace(/-u-.*/, '').replace(/^nb$/, 'no');
    const browser = (LANGS.find(([c]) => c.replace('_', '-') === code) || ['en', 'English'])[1];
    const sel = $('#lang');
    sel.textContent = '';
    const auto = el('option', null, M('optLangAuto', browser));
    auto.value = '';
    sel.appendChild(auto);
    for (const [code, name] of LANGS) {
      const o = el('option', null, name);
      o.value = code;
      o.lang = code.replace('_', '-');
      sel.appendChild(o);
    }
    sel.value = S.lang && LANGS.some(([c]) => c === S.lang) ? S.lang : '';
  }
  async function pickLang() {
    const sel = $('#lang'), err = $('#lang-err');
    err.textContent = '';
    let r = null;
    try { r = await chrome.runtime.sendMessage({ type: 'UNDERBOOK_LANG', lang: sel.value }); } catch { r = null; }
    if (!r || !r.ok) { err.textContent = M('optLangFail'); sel.value = S.lang || ''; return; }
    await load();
    renderAll();
    $('#lang').focus();
  }
  const RATE_LINK_TAGS = '?utm_source=extension&utm_medium=settings&utm_campaign=rate_link';
  const RATE_LINK_URLS = {
    cws: 'https://chromewebstore.google.com/detail/bfkhcloifkimjimedcijpenafnkfibid/reviews/my-review' + RATE_LINK_TAGS,
    edge: 'https://microsoftedge.microsoft.com/addons/detail/hdpeoddhbhihjmmhpidnfnochdeekicd',
    amo: 'https://addons.mozilla.org/firefox/addon/underbook/' + RATE_LINK_TAGS,
  };
  function rateStore() {
    let id = '', base = '', upd = '', ua = '';
    try { id = String(chrome.runtime.id || ''); } catch { }
    try { base = String(chrome.runtime.getURL('') || ''); } catch { }
    try { upd = String((chrome.runtime.getManifest() || {}).update_url || '').replace(/^https?:\/\//i, ''); } catch { }
    try { ua = String(navigator.userAgent || ''); } catch { }
    if (/^safari(-web)?-extension:/i.test(base)) return '';
    if (id === 'underbook@underbook.co' || /^moz-extension:/i.test(base)) return 'amo';
    if (id === 'hdpeoddhbhihjmmhpidnfnochdeekicd' || /^([a-z0-9-]+\.)*edge\.microsoft\.com\//i.test(upd)) return 'edge';
    if (id === 'bfkhcloifkimjimedcijpenafnkfibid' || /^([a-z0-9-]+\.)*google\.com\//i.test(upd)) return 'cws';
    if (/^([a-z0-9-]+\.)*opera\.com\//i.test(upd) || /\bOPR\//.test(ua)) return '';
    if (/\bEdg\//.test(ua)) return 'edge';
    if (/\bFirefox\//.test(ua)) return 'amo';
    return 'cws';
  }
  async function rateEvent(ev) {
    try {
      const o = (await chrome.storage.local.get(['ub_install_id', 'ub_install_ts'])) || {};
      const t = parseInt(o.ub_install_ts || '', 10);
      const dsi = t > 0 ? Math.max(0, Math.floor((Date.now() - t) / 86400000)) : 0;
      await chrome.runtime.sendMessage({ type: 'UNDERBOOK_EVENT', payload: { id: o.ub_install_id || '', ev, dsi } });
    } catch { }
  }
  function rateLink() {
    const store = rateStore();
    const a = $('#rate-link');
    if (!store || !a) return;
    a.href = RATE_LINK_URLS[store];
    let sent = false;
    const press = () => { if (sent) return; sent = true; rateEvent('rate_link_click'); rateEvent('rate_link_click:' + store); };
    a.addEventListener('click', press);
    a.addEventListener('auxclick', (e) => { if (e.button === 1) press(); });
    $('#rate-row').hidden = false;
  }
  function renderAll() {
    words();
    renderPause();
    renderSites();
    renderWatches();
    renderLang();
  }
  async function start() {
    await load();
    renderAll();
    $('#pause-24').addEventListener('click', () => setPause(Date.now() + 24 * 3600 * 1000));
    $('#pause-on').addEventListener('click', () => setPause(0));
    $('#resume').addEventListener('click', () => setPause(null));
    $('#lang').addEventListener('change', pickLang);
    rateLink();
    try {
      chrome.storage.onChanged.addListener((ch, area) => {
        if (area !== 'local' || !ch || !(ch.ub_pause || ch.ub_off_sites || ch.ub_watches)) return;
        const keep = document.activeElement && document.activeElement.id;
        load().then(() => {
          if (ch.ub_pause) renderPause();
          if (ch.ub_off_sites) renderSites();
          if (ch.ub_watches) renderWatches(false);
          if (keep && document.getElementById(keep)) document.getElementById(keep).focus();
        });
      });
    } catch { }
    setInterval(() => { if (S.pause && !pauseActive(S.pause)) { S.pause = null; renderPause(); } }, 30000);
  }
  try { window.__underbookOptions = { M, lang, ready: start() }; } catch { }
})();
