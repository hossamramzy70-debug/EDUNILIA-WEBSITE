/* Information Center Android bridge — runs at document start in every frame of the Information Center app.
   It turns browser-only actions into native ones: printing, saving generated files (Excel/CSV/JSON/PDF),
   and opening popups. It sends only what the user chose to print or save, and only to this app. */
(function () {
  /* Inside the installed Android app the site's «تثبيت التطبيق» button has no job (the app is already installed),
     so it is hidden here only. In a normal browser the website keeps showing it as before. */
  window.__infoCenterAndroidApp = true;
  if (!window.__infoCenterHideInstall) {
    window.__infoCenterHideInstall = true;
    var hide = function () {
      var st = document.createElement('style');
      /* Plus a light 3D touch for the app only: home tiles come in with depth and press down like real buttons.
         Off when the phone asks for reduced motion. */
      st.textContent = '.install-app-btn,#installHelpDialog{display:none!important}@media (prefers-reduced-motion:no-preference){.mobile-grid>button,.mobile-stats>div{transform:perspective(800px) translateZ(0);transition:transform .18s ease,box-shadow .18s ease;box-shadow:0 7px 0 -1px rgba(7,52,111,.22),0 16px 26px rgba(7,52,111,.26)!important;animation:icIn3d .65s cubic-bezier(.2,.8,.2,1) backwards}.mobile-grid>button:nth-child(2),.mobile-stats>div:nth-child(2){animation-delay:.06s}.mobile-grid>button:nth-child(3),.mobile-stats>div:nth-child(3){animation-delay:.12s}.mobile-grid>button:nth-child(4){animation-delay:.18s}.mobile-grid>button:nth-child(n+5){animation-delay:.24s}.mobile-grid>button:active{transform:perspective(800px) translateY(4px) rotateX(10deg) scale(.97);box-shadow:0 3px 0 -1px rgba(7,52,111,.22),0 8px 14px rgba(7,52,111,.22)!important}@keyframes icIn3d{from{opacity:0;transform:perspective(800px) rotateX(-28deg) translateY(22px)}to{opacity:1;transform:perspective(800px) translateZ(0)}}}';
      (document.head || document.documentElement).appendChild(st);
    };
    if (document.documentElement) hide(); else document.addEventListener('DOMContentLoaded', hide);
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
