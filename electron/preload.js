// Preload script
// Exposes a minimal, safe API to the renderer using contextBridge.
// Does NOT expose Node.js or filesystem access.

const { contextBridge, ipcRenderer } = require('electron');

const api = {
  // window.api.invoke(channel, data) -> ipcRenderer.invoke(channel, data)
  invoke: (channel, data) => {
    if (typeof channel !== 'string') {
      throw new Error('ipc.invoke: channel must be a string');
    }
    return ipcRenderer.invoke(channel, data);
  },

  // window.api.on(channel, cb) -> listen to async messages from main
  // Returns an unsubscribe function to remove the listener.
  on: (channel, cb) => {
    if (typeof channel !== 'string') {
      throw new Error('ipc.on: channel must be a string');
    }
    if (typeof cb !== 'function') {
      throw new Error('ipc.on: callback must be a function');
    }

    const listener = (_event, ...args) => {
      // Do not expose the event object to keep the surface minimal.
      cb(...args);
    };

    ipcRenderer.on(channel, listener);
    return () => ipcRenderer.removeListener(channel, listener);
  },
};

// Freeze the API object to prevent tampering.
contextBridge.exposeInMainWorld('api', Object.freeze(api));
