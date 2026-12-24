(function () {
  'use strict';
  var c = null;
  try { c = (typeof chrome !== 'undefined' && chrome) || (typeof browser !== 'undefined' && browser) || null; } catch (e) { c = null; }
  if (!c || !c.runtime || typeof c.runtime.sendMessage !== 'function' || c.runtime.__ubSafariRetry) return;
  var rt = c.runtime;
  var orig = rt.sendMessage;
  var TRIES = 5;
  var WAIT_MS = 700;
  var RETRY_TYPES = { UNDERBOOK_COMPARE: true, UNDERBOOK_ALLOWED: true };
  var RETRY_EVENTS = { ping: true, ping_pinned: true, onb_shown: true, onb_skip_try: true };
  function onceEvent(msg) {
    return !!msg && msg.type === 'UNDERBOOK_EVENT' && !!msg.payload && RETRY_EVENTS[msg.payload.ev] === true;
  }
  function send(msg, cb) {
    if (typeof cb !== 'function' && onceEvent(msg)) {
      var done;
      var p = new Promise(function (r) { done = r; });
      send(msg, function (res) { done(res); });
      return p;
    }
    if (typeof cb !== 'function' || !msg || !(RETRY_TYPES[msg.type] === true || onceEvent(msg))) return orig.apply(rt, arguments);
    var n = 0;
    function attempt() {
      n++;
      return orig.call(rt, msg, function (res) {
        var failed = res == null;
        try { failed = failed || !!rt.lastError; } catch (e) { }
        if (failed && n < TRIES) { setTimeout(function () { try { attempt(); } catch (e) { cb(undefined); } }, WAIT_MS); return; }
        cb(res);
      });
    }
    return attempt();
  }
  try {
    rt.sendMessage = send;
    rt.__ubSafariRetry = true;
  } catch (e) { }
})();
(function () {
  'use strict';
  try {
    if (!/^(www\.)?underbook\.co$/.test(location.hostname) || !/^\/welcome(\.html|\/)?$/.test(location.pathname)) return;
    var rt = (typeof chrome !== 'undefined' && chrome.runtime) || browser.runtime;
    rt.sendMessage({ type: 'UNDERBOOK_ALLOWED' }, function (res) {
      if (res && res.everywhere === true) document.documentElement.setAttribute('data-underbook', String(rt.getManifest().version));
    });
  } catch (e) { }
})();
