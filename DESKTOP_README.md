# Desktop App (Electron) — Quick Start

This project includes an Electron desktop shell for your existing Vite + React app. Below are the minimal steps to run it locally without changing any `src/` code.

## Prerequisites
- Node.js LTS installed
- PowerShell (commands below assume Windows PowerShell)

## Install Dependencies
```powershell
npm install
npm install --save-dev electron
```

## Development (with Vite dev server)
1) Start the Vite dev server (in one terminal):
```powershell
npm run dev
```

2) Launch Electron and point it at the dev server (in another terminal):
```powershell
$env:ELECTRON_START_URL = 'http://localhost:5173'
npx electron .
```
- Electron will load `process.env.ELECTRON_START_URL` during development.

## Production (load built files)
1) Build the web app:
```powershell
npm run build
```

2) Start Electron (no env var needed):
```powershell
npx electron .
```
- In production, Electron loads `dist/index.html` via `electron/main.js`.

## Files
- `electron/main.js`: Electron main process (secure defaults: `contextIsolation: true`, `nodeIntegration: false`).
- `electron/preload.js`: Preload exposing a tiny `window.api` bridge.

Note: If you plan to use `window.api` in the renderer, ensure `preload` is enabled in `BrowserWindow`'s `webPreferences` in `electron/main.js`:
```js
preload: path.join(__dirname, 'preload.js')
```

That’s it. No changes to existing `src/` files are required to run the desktop shell.

## Security & Packaging Reminders
- Keep `contextIsolation: true` and `nodeIntegration: false` in `BrowserWindow`.
- Call Eleven Labs only from the main process and use environment variables; never embed API keys in renderer JavaScript.
- macOS distribution requires code signing and notarization; Windows SmartScreen also requires signing. See docs (links will be cited in the developer README).
