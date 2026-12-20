/* Information Center Android bridge — runs at document start in every frame of the Information Center app.
   It turns browser-only actions into native ones: printing, saving generated files (Excel/CSV/JSON/PDF),
   and opening popups. It sends only what the user chose to print or save, and only to this app. */
(function () {
  /* Inside the installed Android app the site's «تثبيت التطبيق» button has no job (the app is already installed),
     so it is hidden here only. In a normal browser the website keeps showing it as before. */
  window.__infoCenterAndroidApp = true;
  if (!window.__infoCenterHideInstall) {
    window.__infoCenterHideInstall = true;
    /* App-only look: the site's «تثبيت التطبيق» button is hidden (the app is already installed), and the home
       tiles, stats and top buttons get a raised 3D look. The browser version of the site is not touched. */
    var CSS = 'html.ic-app .install-app-btn,html.ic-app #installHelpDialog{display:none!important}html.ic-app .mobile-grid>button{background:linear-gradient(180deg,#ffffff 0%,#eef6fc 100%)!important;border:1px solid #ffffff!important;box-shadow:0 1px 0 #dbe8f3,0 2px 0 #d0e0ee,0 3px 0 #c5d7e8,0 4px 0 #bacfe2,0 5px 0 #afc6dc,0 6px 0 #a4bed6,0 16px 24px rgba(0,30,70,.38),inset 0 2px 0 #ffffff!important;transform:perspective(700px) rotateX(5deg)!important;transform-origin:50% 100%;transition:transform .15s ease,box-shadow .15s ease!important}html.ic-app .mobile-grid>button:active{transform:perspective(700px) rotateX(0deg) translateY(5px)!important;box-shadow:0 1px 0 #c5d7e8,0 2px 0 #afc6dc,0 6px 10px rgba(0,30,70,.3),inset 0 2px 0 #ffffff!important}html.ic-app .mobile-grid>button>span{text-shadow:0 1px 0 #fff,0 2px 3px rgba(7,52,111,.25)}html.ic-app .mobile-stats>div{background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.08))!important;box-shadow:0 4px 0 rgba(4,40,90,.35),0 12px 20px rgba(0,25,60,.35),inset 0 1px 0 rgba(255,255,255,.5)!important;transform:perspective(700px) rotateX(6deg)!important;transform-origin:50% 100%}html.ic-app .mobile-stats strong{text-shadow:0 2px 0 rgba(4,40,90,.45),0 4px 10px rgba(0,0,0,.25)}html.ic-app .account-bar button{box-shadow:0 3px 0 rgba(0,0,0,.28),0 6px 12px rgba(0,30,70,.25),inset 0 1px 0 rgba(255,255,255,.35)!important;transition:transform .12s ease,box-shadow .12s ease}html.ic-app .account-bar button:active{transform:translateY(3px);box-shadow:0 0 0 rgba(0,0,0,.28),0 2px 5px rgba(0,30,70,.25)!important}@media (prefers-reduced-motion:no-preference){html.ic-app .mobile-grid>button,html.ic-app .mobile-stats>div{animation:icIn3d .7s cubic-bezier(.2,.8,.2,1) backwards!important}html.ic-app .mobile-grid>button:nth-child(2),html.ic-app .mobile-stats>div:nth-child(2){animation-delay:.07s!important}html.ic-app .mobile-grid>button:nth-child(3),html.ic-app .mobile-stats>div:nth-child(3){animation-delay:.14s!important}html.ic-app .mobile-grid>button:nth-child(4){animation-delay:.21s!important}html.ic-app .mobile-grid>button:nth-child(n+5){animation-delay:.28s!important}@keyframes icIn3d{from{opacity:0;transform:perspective(700px) rotateX(-35deg) translateY(30px)}to{opacity:1;transform:perspective(700px) rotateX(5deg)}}}';
    var mark = function () { if (document.documentElement) document.documentElement.classList.add('ic-app'); };
    var add = function (id) {
      if (document.getElementById(id)) return;
      var st = document.createElement('style');
      st.id = id; st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    };
    mark(); if (document.documentElement) add('ic-app-style-early');
    /* add it again at the end of <head> once the page's own styles are in, so the app layer always wins */
    document.addEventListener('DOMContentLoaded', function () { mark(); add('ic-app-style'); });
  }
  if (window.__infoCenterBridge || typeof InfoCenterNative === 'undefined') return;
  window.__infoCenterBridge = true;
  var send = function (o) { try { InfoCenterNative.postMessage(JSON.stringify(o)); } catch (e) {} };

  /* keep a reference to blobs so a download still works after the page revokes its object URL */
  var blobs = {};
  var origCreate = URL.createObjectURL, origRevoke = URL.revokeObjectURL;
  URL.createObjectURL = function (b) { var u = origCreate.call(URL, b); if (b instanceof Blob) blobs[u] = b; return u; };
  URL.revokeObjectURL = function (u) { setTimeout(function () { delete blobs[u]; }, 60000); return origRevoke.call(URL, u); };

  function saveBlob(blob, name) {
    var r = new FileReader();
    r.onload = function () { var s = String(r.result), i = s.indexOf(','); send({ t: 'save', name: name || 'InfoCenter-file', mime: blob.type || 'application/octet-stream', data: s.slice(i + 1) }); };
    r.readAsDataURL(blob);
  }
  function handleAnchor(a) {
    var href = a.href || '';
    if (!a.hasAttribute('download') && href.indexOf('blob:') !== 0) return false;
    var name = a.getAttribute('download') || '';
    if (href.indexOf('blob:') === 0) {
      var b = blobs[href];
      if (b) { saveBlob(b, name); return true; }
      fetch(href).then(function (x) { return x.blob(); }).then(function (b2) { saveBlob(b2, name); }).catch(function () {});
      return true;
    }
    if (href.indexOf('data:') === 0) { fetch(href).then(function (x) { return x.blob(); }).then(function (b3) { saveBlob(b3, name); }); return true; }
    send({ t: 'download', url: href, name: name });
    return true;
  }
  var origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (handleAnchor(this)) return; return origClick.call(this); };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[download],a[href^="blob:"]');
    if (a && handleAnchor(a)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  /* printing: Android WebView ignores window.print(), so ask the app to open the system print / Save as PDF screen */
  window.print = function () { send({ t: 'print', title: document.title || 'InfoCenter' }); };

  /* Notifications (phase 2): when the app asks, get a notifications-only device token from the server with the
     sign-in this page already has, and hand it to the app. It works only for «what's new», never as a sign-in. */
  if (window.top === window) {
    var notifyTries = 0, notifyTimer = null;
    window.__icRegisterNotify = function () {
      if (notifyTimer) { clearTimeout(notifyTimer); notifyTimer = null; }
      fetch('/api/mobile/v1/notify-token', { method: 'POST', credentials: 'include', cache: 'no-store',
        headers: { 'x-infocenter-app': 'android', 'content-type': 'application/json' }, body: '{}' })
        .then(function (r) {
          if (r.status === 404) { send({ t: 'notify-unsupported' }); return null; }
          if (r.status === 401 || r.status === 403) { if (++notifyTries < 40) notifyTimer = setTimeout(window.__icRegisterNotify, 45000); return null; }
          return r.ok ? r.json() : null;
        })
        .then(function (j) { if (j && j.token) send({ t: 'notify-token', token: j.token, account: j.account || '', expiresAt: j.expiresAt || '' }); })
        .catch(function () { if (++notifyTries < 40) notifyTimer = setTimeout(window.__icRegisterNotify, 45000); });
    };
  }

  /* popups opened with window.open('') for print previews keep working, and their print goes to the popup */
  var origOpen = window.open;
  window.open = function (url, target, features) {
    var w = origOpen.call(window, url, target, features);
    if (w && (!url || url === 'about:blank')) {
      try { w.print = function () { send({ t: 'print-popup', title: (w.document && w.document.title) || 'InfoCenter' }); }; } catch (e) {}
    }
    return w;
  };
})();
