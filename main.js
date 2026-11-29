const { app, BrowserWindow, Menu } = require('electron');
let win;

function create() {
  win = new BrowserWindow({
    width: 1280, height: 850, title: 'Claude Account Switcher',
    backgroundColor: '#1e1f22',
    webPreferences: { nodeIntegration: true, contextIsolation: false, webviewTag: true }
  });

  const items = [];
  for (let i = 1; i <= 9; i++) {
    items.push({ label: `Account ${i}`, accelerator: `CmdOrCtrl+${i}`, click: () => win.webContents.send('switch', i - 1) });
  }
  items.push({ type: 'separator' });
  items.push({ label: 'Next account', accelerator: 'CmdOrCtrl+Tab', click: () => win.webContents.send('next') });

  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Accounts', submenu: items },
    { role: 'editMenu' },
    { label: 'View', submenu: [{ role: 'reload' }, { role: 'toggleDevTools' }, { role: 'togglefullscreen' }] }
  ]));
  win.loadFile('index.html');
}

app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
