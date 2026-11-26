/* systems/adapters/motor.adapter.stub.js — adaptador motor pendiente (Fase 6).
 * Declara la forma del contrato `motor` y falla con contexto si se invoca.
 * UMD: require() / globalThis.SOTS_ADAPTER_MOTOR_STUB.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_ADAPTER_MOTOR_STUB = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var I = (typeof globalThis !== "undefined" && globalThis.SOTS_SYSTEM_INTERFACE)
    || (typeof require === "function" ? require("../_interface.js") : null);
  if (!I) throw new Error("motor.adapter.stub: falta systems/_interface.js");
  return I.crearStub("motor");
});
