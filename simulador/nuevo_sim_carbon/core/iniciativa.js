/* core/iniciativa.js — Ola 3 (iniciativa 065-067) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_INICIATIVA_OLA3 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 3,
    NOMBRE: "iniciativa",
    RANGO: [65, 67],
    CONTRATOS: {
      65: "iniciativa",
      66: "pagarPoder",
      67: "maxAATurnoDe",
    },
  };
});
