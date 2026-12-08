importScripts("/devkit/core.js");
self.onmessage = function (event) {
  try {
    self.postMessage({ ok: true, result: Devkit.runRegex(event.data || {}) });
  } catch (error) {
    self.postMessage({ ok: false, error: error && error.message ? error.message : String(error) });
  }
};
