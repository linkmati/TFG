/* systems/sots/habilidades/index.js — agregador puro de habilidades 0.14. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_HABILIDADES = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYS_HABILIDADES: falta " + nombre);
  }

  var T = dep("SOTS_SYS_HAB_TORMENTA", "./tormenta.js");
  var B = dep("SOTS_SYS_HAB_BASE9", "./base_9.js");
  var O = dep("SOTS_SYS_HAB_OPS", "./carbon_ops.js");
  var C = dep("SOTS_SYS_HAB_CARBON", "./carbon_overlay.js");

  return {
    tormenta: T,
    base_9: B,
    carbon_ops: O,
    carbon_overlay: C,
    HABILIDADES_TORMENTA: T.HABILIDADES_TORMENTA,
    PASIVAS_TORMENTA: T.PASIVAS_TORMENTA,
    clonarTormenta: T.clonarTormenta,
    HABILIDADES_9_POR_CLASE: B.KITS,
    clonarKitsBase9: B.clonarKitsBase9,
    validarHabilidades9: B.validarHabilidades9,
    resumenBase9: B.resumenBase9,
    construirKitsCarbon: C.construirKitsCarbon,
    instalarOverlayCarbon: C.instalarOverlayCarbon,
    validarHabilidades9Carbon: C.validarHabilidades9Carbon,
    CAPACIDADES_CARBON_9: C.CAPACIDADES_CARBON_9,
    OPS: O.OPS,
    OPS_CAT_DOC: O.OPS_CAT_DOC,
  };
});
