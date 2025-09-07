// Electron main process
// Minimal, secure setup for starting the desktop app.
// - Uses contextIsolation and disables nodeIntegration.
// - Loads ELECTRON_START_URL in development, and ../dist/index.html in production.
// - Includes basic lifecycle handlers and a mock IPC handler for synthesis.

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const createLLMAdapter = require('./llm-adapter.cjs');
const llmAdapter = createLLMAdapter({ concurrency: 2 });

if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}

app.whenReady().then(() => {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs')
    }
  });
  const startUrl = process.env.ELECTRON_START_URL || `file://${path.join(__dirname, '../dist/index.html')}`;
  mainWindow.loadURL(startUrl);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC handlers
// Dev/test IPC handler — harmless
ipcMain.handle('ping', async () => {
  return 'pong';
});

// Main-process LLM adapter handler with queue and concurrency
ipcMain.handle('call-llm', async (event, prompt) => {
  try {
    const est = llmAdapter.estimateTokens(prompt);
    console.log(`[Main] queueing call-llm (estTokens=${est}) prompt="${String(prompt).slice(0,120)}"`);
    const reply = await llmAdapter.call(prompt);
    console.log(`[Main] reply ready for prompt="${String(prompt).slice(0,80)}"`);
    return reply;
  } catch (err) {
    console.error('[Main] LLM adapter error', err);
    throw err;
  }
});

// Stubbed LLM handler for end-to-end IPC testing
ipcMain.handle('call-llm-stub', async (event, prompt) => {
  // Simulate delay like a real API call
  await new Promise(res => setTimeout(res, 300));
  return `Stubbed AI reply to: "${prompt}"`;
});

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
