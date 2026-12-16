// KEDU for Windows: opens the official KEDU link in its own window, with the same account, tabs and data as the web.
// Adds what a desktop app needs: one window, outside links in the default browser, print previews, file save dialogs, offline screen.
const { app, BrowserWindow, shell, Menu, session } = require('electron');
const path = require('path');

// رابط مجمع الخصوص هو الافتراضي. نسخة مدرسة تانية: ملف school.json جنب البرنامج فيه رابط /exec بتاع المدرسة.
const SCHOOL = (() => {
  try {
    const s = JSON.parse(require('fs').readFileSync(path.join(__dirname, 'school.json'), 'utf8'));
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(String(s.url || ''))) throw Error('رابط المدرسة في school.json مش صحيح.');
    return { url: s.url, title: String(s.title || 'KEDU').slice(0, 60) };
  } catch (e) { if (e.code === 'ENOENT') return { url: 'https://script.google.com/macros/s/AKfycbzEf1pow4c1F109Y1fI1pieYa5sN5JFNfG8bqhN-qS2dZJcUS55Y7al0HRiK9_1zd_gVA/exec', title: 'KEDU' }; throw e; }
})();
const APP_URL = SCHOOL.url;
const INSIDE = ['script.google.com', 'googleusercontent.com', 'accounts.google.com', 'www.google.com'];
const inside = u => { try { const x = new URL(u); return x.protocol === 'https:' && INSIDE.some(h => x.hostname === h || x.hostname.endsWith('.' + h)); } catch (e) { return false; } };

let win;
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

function load() { win.loadURL(APP_URL).catch(() => {}); }

function create() {
  // Use a normal Chrome user agent (without the Electron token) so Google serves the app exactly as in Chrome.
  const ua = session.defaultSession.getUserAgent().replace(/\s(Electron|kedu-school-os|KEDU)\/\S+/g, '');
  session.defaultSession.setUserAgent(ua);
  win = new BrowserWindow({
    width: 1366, height: 860, minWidth: 900, minHeight: 600, show: false, backgroundColor: '#0E1E3A', title: SCHOOL.title,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url || url === 'about:blank' || inside(url)) {
      // print previews and reports open in their own window inside the app
      return { action: 'allow', overrideBrowserWindowOptions: { width: 1000, height: 760, autoHideMenuBar: true, icon: path.join(__dirname, 'build', 'icon.png') } };
    }
    shell.openExternal(url); // WhatsApp, mail, other sites
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('kedu://retry')) { e.preventDefault(); load(); return; }
    if (!inside(url)) { e.preventDefault(); shell.openExternal(url); }
  });
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => {
    if (isMain && code !== -3) win.loadFile(path.join(__dirname, 'offline.html'));
  });
  load();
}

Menu.setApplicationMenu(Menu.buildFromTemplate([
  { label: 'KEDU', submenu: [
    { label: 'إعادة تحميل', accelerator: 'F5', click: () => win && load() },
    { label: 'طباعة', accelerator: 'CmdOrCtrl+P', click: () => win && win.webContents.print() },
    { type: 'separator' },
    { label: 'تكبير', role: 'zoomIn' }, { label: 'تصغير', role: 'zoomOut' }, { label: 'الحجم الطبيعي', role: 'resetZoom' },
    { label: 'ملء الشاشة', role: 'togglefullscreen' },
    { type: 'separator' },
    { label: 'خروج', role: 'quit' }
  ] },
  { label: 'تحرير', submenu: [{ label: 'نسخ', role: 'copy' }, { label: 'لصق', role: 'paste' }, { label: 'قص', role: 'cut' }, { label: 'تحديد الكل', role: 'selectAll' }] }
]));

app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
