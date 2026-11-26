/* systems/sots/adapter.js — adaptador real del sistema SOTS (Fase 6).
 *
 * Envuelve `systems/sots/index.js` contra el contrato `sots` de
 * systems/_interface.js sin copiar ni mutar datos, clases ni habilidades.
 * UMD: require() / globalThis.SOTS_ADAPTER_SOTS.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_ADAPTER_SOTS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var S = (typeof globalThis !== "undefined" && globalThis.SOTS_SYSTEM_SOTS)
    || (typeof require === "function" ? require("./index.js") : null);
  if (!S) throw new Error("sots/adapter.js: falta SOTS_SYSTEM_SOTS (systems/sots/index.js)");

  function adaptar(mod) {
    if (!mod) throw new Error("sots/adapter.js: módulo SOTS ausente");
    var api = {
      sistema: "sots",
      version: 1,
      esStub: false,
      fuente: "systems/sots/index.js",
      modulo: mod,
      datos: mod.datos,
      clases: mod.clases,
      habilidades: mod.habilidades,
      SOTS_FILES: mod.SOTS_FILES,
      SOTS_CORE_FILES: mod.SOTS_CORE_FILES,
      ATRS_CARBON: mod.ATRS_CARBON,
      ARMA_CARBON: mod.ARMA_CARBON,
      TRIGGERS_VALIDOS_CARBON: mod.TRIGGERS_VALIDOS_CARBON,
      TERRENOS_CARBON: mod.TERRENOS_CARBON,
      crearReglasCarbon: mod.crearReglasCarbon,
      crearContextoStandalone: mod.crearContextoStandalone,
      // Diagnóstico puro: no valida contra _interface para evitar ciclos.
      tiene: function (clave) { return mod[clave] != null; },
      claves: function () { return Object.keys(mod).slice(); },
      adaptar: adaptar,
    };
    return Object.freeze(api);
  }

  return adaptar(S);
});
