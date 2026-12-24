(function () {
  'use strict';
  var g = typeof globalThis !== 'undefined' ? globalThis : self;
  try {
    if (typeof g.chrome === 'undefined' && typeof g.browser !== 'undefined') g.chrome = g.browser;
  } catch (e) { }
  var c;
  try { c = g.chrome; } catch (e) { c = null; }
  if (!c) return;
  g.ubSafariOnce = function (key, fn) {
    try {
      c.storage.local.get(key, function (o) {
        if (o && o[key]) return;
        var set = {}; set[key] = '1';
        try { c.storage.local.set(set); } catch (e) { }
        fn();
      });
    } catch (e) { fn(); }
  };
  try {
    c.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
      if (msg && msg.type === 'UNDERBOOK_EVENT' && typeof g.sentBefore === 'function') {
        try { sendResponse({ ok: true }); } catch (e) { }
      }
      return false;
    });
  } catch (e) { }
  try {
    c.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
      if (!msg || msg.type !== 'UNDERBOOK_ALLOWED') return false;
      var said = false;
      var say = function (yes) { if (!said) { said = true; try { sendResponse({ everywhere: yes === true }); } catch (e) { } } };
      try {
        var p = c.permissions.contains({ origins: c.runtime.getManifest().content_scripts[0].matches }, say);
        if (p && typeof p.then === 'function') p.then(say, function () { say(false); });
      } catch (e) { say(false); }
      return true;
    });
  } catch (e) { }
  var action = null;
  try {
    action = c.action || c.browserAction || null;
    if (!c.action && action) c.action = action;
  } catch (e) { action = null; }
  if (!action) return;
  function settle(v) {
    try { if (v && typeof v.then === 'function') return v.then(function () {}, function () {}); } catch (e) { }
    return Promise.resolve();
  }
  ['setBadgeText', 'setBadgeBackgroundColor', 'setTitle'].forEach(function (name) {
    try {
      var orig = action[name];
      var safe = typeof orig === 'function'
        ? function () { try { return settle(orig.apply(action, arguments)); } catch (e) { return Promise.resolve(); } }
        : function () { return Promise.resolve(); };
      action[name] = safe;
    } catch (e) { }
  });
})();
