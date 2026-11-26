/* systems/adapters/transcripts.adapter.stub.js — adaptador transcripts (Fase 6).
 * Contrato `transcripts`: sink, instrumentación, sondas, duelo1v1 y reportes.
 * UMD: require() / globalThis.SOTS_ADAPTER_TRANSCRIPTS_STUB.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_ADAPTER_TRANSCRIPTS_STUB = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var I = (typeof globalThis !== "undefined" && globalThis.SOTS_SYSTEM_INTERFACE)
    || (typeof require === "function" ? require("../_interface.js") : null);
  if (!I) throw new Error("transcripts.adapter.stub: falta systems/_interface.js");
  return I.crearStub("transcripts");
});
