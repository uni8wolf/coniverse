// Desktop app entry point: serves the same local site over loopback (127.0.0.1) and shows it in a
// Chromium window. No Node APIs are exposed to the page and nothing leaves the computer.
import { app, BrowserWindow, dialog, session, shell } from 'electron';
import { createConiverseServer } from '../server.mjs';

app.setName('Coniverse');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  let server = null, win = null, base = '';

  function startServer() {
    return new Promise((resolve, reject) => {
      const s = createConiverseServer(app.getAppPath());
      s.once('error', reject);
      s.listen(0, '127.0.0.1', () => {
        server = s;
        resolve(`http://127.0.0.1:${s.address().port}/`);
      });
    });
  }

  function createWindow() {
    win = new BrowserWindow({
      width: 1280, height: 800, minWidth: 900, minHeight: 600,
      backgroundColor: '#04060e', show: false, title: 'Coniverse · 宇宙之旅',
      autoHideMenuBar: process.platform !== 'darwin',
      webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
    });
    win.once('ready-to-show', () => win.show());
    win.on('closed', () => { win = null; });
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.webContents.on('will-navigate', (e, url) => {
      if (url.startsWith(base)) return;
      e.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    });
    win.loadURL(base);
  }

  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(async () => {
    session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
    base = await startServer();
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  }).catch((e) => {
    dialog.showErrorBox('Coniverse could not start', 'The local server could not start: ' + (e && e.message ? e.message : e));
    app.quit();
  });

  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
  app.on('before-quit', () => { if (server) { try { server.close(); } catch (_) {} } });
}
