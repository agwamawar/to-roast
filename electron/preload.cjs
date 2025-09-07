// electron/preload.cjs
const { contextBridge, ipcRenderer } = require('electron');

// Expose a very small, generic API surface to the renderer.
// Keep this minimal — avoid giving direct access to node or electron internals.
contextBridge.exposeInMainWorld('api', {
  // Generic invoke for RPC-style calls handled by ipcMain.handle
  invoke: (channel, ...args) => {
    // Optional: whitelist channels here if you want stricter control:
    // const allowed = ['ping', 'getTasks', 'saveTasks'];
    // if (!allowed.includes(channel)) throw new Error('Channel not allowed');
    return ipcRenderer.invoke(channel, ...args);
  },
  // Subscribe to events (useful for streaming / notifications)
  on: (channel, listener) => {
    const wrapped = (event, ...args) => listener(...args);
    ipcRenderer.on(channel, wrapped);
    return () => ipcRenderer.removeListener(channel, wrapped);
  },
  // One-way send (if needed)
  send: (channel, ...args) => {
    ipcRenderer.send(channel, ...args);
  }
});

// --- dev-only floating LLM test panel (safe, non-invasive) ---
// Gate this UI to development mode: ELECTRON_START_URL is set by the dev script
const _isDev = Boolean(process.env.ELECTRON_START_URL || process.env.NODE_ENV === 'development');

if (_isDev) {
  window.addEventListener('DOMContentLoaded', () => {
    try {
      // Add minimal styles
      const style = document.createElement('style');
      style.textContent = `
        #dev-llm-panel { position: fixed; right: 12px; bottom: 12px; z-index: 999999; font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; }
        #dev-llm-btn { background:#111; color:#fff; border-radius:8px; padding:8px 12px; border:none; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.25); }
        #dev-llm-modal { position: fixed; right: 12px; bottom: 56px; width: 340px; max-width: calc(100vw - 24px); background: #fff; border-radius: 8px; box-shadow: 0 8px 28px rgba(0,0,0,0.25); padding: 12px; display:none; }
        #dev-llm-modal textarea { width:100%; box-sizing:border-box; margin-bottom:8px; font-size:13px; padding:8px; border-radius:6px; border:1px solid #e6e6e6; }
        #dev-llm-modal button { padding:6px 10px; border-radius:6px; border:none; cursor:pointer; }
        #dev-llm-result { white-space: pre-wrap; margin-top:8px; background:#fafafa; padding:8px; border-radius:6px; max-height:200px; overflow:auto; font-size:13px; border:1px solid #f0f0f0; }
      `;
      document.head.appendChild(style);

      // Panel markup
      const panel = document.createElement('div');
      panel.id = 'dev-llm-panel';
      panel.innerHTML = `
        <button id="dev-llm-btn" title="Dev LLM Test Panel">Dev: LLM</button>
        <div id="dev-llm-modal" role="dialog" aria-hidden="true">
          <textarea id="dev-llm-input" rows="3" placeholder="Enter test prompt...">remind me to drink water</textarea>
          <div style="display:flex; gap:8px;">
            <button id="dev-llm-send">Send</button>
            <button id="dev-llm-close">Close</button>
          </div>
          <div id="dev-llm-result" aria-live="polite"></div>
        </div>
      `;
      document.body.appendChild(panel);

      // Wire up behavior in the preload (so code runs in preload context)
      const btn = document.getElementById('dev-llm-btn');
      const modal = document.getElementById('dev-llm-modal');
      const send = document.getElementById('dev-llm-send');
      const close = document.getElementById('dev-llm-close');
      const input = document.getElementById('dev-llm-input');
      const result = document.getElementById('dev-llm-result');

      btn.addEventListener('click', () => {
        modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
      });
      close.addEventListener('click', () => { modal.style.display = 'none'; });

      send.addEventListener('click', async () => {
        const prompt = String(input.value || '').trim();
        result.textContent = '…waiting for reply';
        try {
          if (!window.api || typeof window.api.invoke !== 'function') {
            result.textContent = 'window.api.invoke not available';
            return;
          }
          const reply = await window.api.invoke('call-llm-stub', prompt);
          result.textContent = String(reply ?? '');
        } catch (err) {
          result.textContent = 'Error: ' + (err && err.message ? err.message : String(err));
        }
      });

    } catch (e) {
      // Never break the app if dev helper fails; just log for devs.
      // Keep this silent to avoid exposing internal stacks in prod.
      try { console.error('Dev LLM panel injection failed', e); } catch (_) {}
    }
  });
}
// --- end dev-only floating panel ---
