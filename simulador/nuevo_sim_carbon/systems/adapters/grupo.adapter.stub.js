/* systems/adapters/grupo.adapter.stub.js — adaptador grupo pendiente (Fase 6).
 * Contrato `grupo`: equipos, fichas y batalla/iniciativa de grupo.
 * UMD: require() / globalThis.SOTS_ADAPTER_GRUPO_STUB.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_ADAPTER_GRUPO_STUB = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var I = (typeof globalThis !== "undefined" && globalThis.SOTS_SYSTEM_INTERFACE)
    || (typeof require === "function" ? require("../_interface.js") : null);
  if (!I) throw new Error("grupo.adapter.stub: falta systems/_interface.js");
  return I.crearStub("grupo");
});
