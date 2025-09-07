// Electron main process
// Minimal, secure setup for starting the desktop app.
// - Uses contextIsolation and disables nodeIntegration.
// - Loads ELECTRON_START_URL in development, and ../dist/index.html in production.
// - Includes basic lifecycle handlers and a mock IPC handler for synthesis.

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow = null;

function isDev() {
  return !!process.env.ELECTRON_START_URL;
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    webPreferences: {
      // Security-focused defaults
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  const startUrl = process.env.ELECTRON_START_URL;
  if (startUrl) {
    mainWindow.loadURL(startUrl);
  } else {
    // In production, serve the built index.html from dist
    const indexPath = path.join(__dirname, '../dist/index.html');
    mainWindow.loadFile(indexPath);
  }

  mainWindow.once('ready-to-show', () => {
    if (!mainWindow) return;
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// App lifecycle
app.whenReady().then(() => {
  createMainWindow();

  app.on('activate', () => {
    // On macOS it's common to recreate a window when the dock icon is clicked
    // and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  // On macOS, apps generally stay open until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC handlers
// TODO: move Eleven Labs calls to main process and use env vars — do not store keys in renderer.
ipcMain.handle('synthesize', async (event, payload) => {
  // Mock synthesis result to keep renderer free of secrets and network calls.
  // Replace with real logic in main using environment variables.
  return {
    ok: true,
    // Mock URL or buffer reference; in a real app, you might return a file path or base64 data URL.
    audioUrl: 'mock://audio.wav',
    input: payload || null,
    message: 'Mock synthesis completed (this is a placeholder).',
  };
});
