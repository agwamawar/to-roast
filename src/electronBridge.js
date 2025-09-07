// Small helper layer around the Electron preload bridge so renderer code
// doesn't need to reference window.api directly everywhere.

const hasBridge = typeof window !== 'undefined' &&
  window.api && typeof window.api.invoke === 'function';

function ensureBridge() {
  if (!hasBridge) {
    throw new Error('Electron bridge is not available. Ensure preload is enabled and window.api is exposed.');
  }
}

// Generic invoke wrapper
export function invoke(channel, data) {
  ensureBridge();
  return window.api.invoke(channel, data);
}

// Specific helper for text-to-speech synthesis
export async function synthesize(payload) {
  // payload can be any object the main process expects
  return invoke('synthesize', payload);
}
