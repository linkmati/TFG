/* systems/sots/index.js — manifiesto y API del sistema SOTS 0.14 (Fase 4).
 *
 * Fuente canónica standalone: no depende de datos.js, habilidades_9.js ni
 * motor_carbon.js. Los archivos legacy permanecen intactos y se comparan por
 * paridad profunda en test_sots_system.js.
 *
 * UMD: require() en Node; globalThis.SOTS_SYSTEM_SOTS en contextos vm.
 * `SOTS_FILES` es el orden topológico para precargar en un contexto vm.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) {
    root.SOTS_SYSTEM_SOTS = api;
    if (!root.SOTS_SIM_DIR && typeof __dirname === "string" && typeof require === "function") {
      try { root.SOTS_SIM_DIR = require("path").resolve(__dirname, "../.."); } catch (e) {}
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYSTEM_SOTS: falta " + nombre);
  }

  var SOTS_FILES = [
    "datos/atributos.js",
    "datos/tipos_dano.js",
    "datos/equipo.js",
    "datos/estados_poderes.js",
    "datos/amenazas.js",
    "datos/reglas.js",
    "datos/index.js",
    "clases/catalogo.js",
    "clases/builders.js",
    "clases/index.js",
    "habilidades/tormenta.js",
    "habilidades/kits/cazador.js",
    "habilidades/kits/destructor.js",
    "habilidades/kits/guardian.js",
    "habilidades/kits/cronomante.js",
    "habilidades/kits/futurista.js",
    "habilidades/kits/chaman.js",
    "habilidades/kits/segador.js",
    "habilidades/kits/aberrante.js",
    "habilidades/kits/velocista.js",
    "habilidades/base_9.js",
    "habilidades/carbon_ops.js",
    "habilidades/kits/carbon_extra.js",
    "habilidades/carbon_overlay.js",
    "habilidades/index.js",
  ];

  // Rutas desde la raíz del simulador (nuevo_sim_carbon/).
  var SOTS_CORE_FILES = SOTS_FILES.map(function (f) { return "systems/sots/" + f; });

  var datos = dep("SOTS_SYS_DATOS", "./datos/index.js");
  var clases = dep("SOTS_SYS_CLASES", "./clases/index.js");
  var habilidades = dep("SOTS_SYS_HABILIDADES", "./habilidades/index.js");

  // Crea un contexto vm aislado sólo con systems/sots (sin datos.js legacy).
  function crearContextoStandalone(opts) {
    opts = opts || {};
    var conCarbon = opts.carbon !== false;
    if (typeof require !== "function") {
      throw new Error("crearContextoStandalone: requiere Node (vm/fs)");
    }
    var vm = require("vm");
    var fs = require("fs");
    var path = require("path");
    var base = (typeof __dirname !== "undefined") ? __dirname : process.cwd();
    var ctx = vm.createContext({ console: console });
    for (var i = 0; i < SOTS_FILES.length; i++) {
      var f = SOTS_FILES[i];
      vm.runInContext(fs.readFileSync(path.join(base, f), "utf8"), ctx, { filename: f });
    }
    if (conCarbon) {
      vm.runInContext(
        "globalThis.CLASES = JSON.parse(JSON.stringify(SOTS_SYS_CLASES_CAT.CLASES_BASE));" +
        "globalThis.SOTS_SYSTEM_SOTS_CARBON_EXPORTS =" +
        " SOTS_SYS_HAB_CARBON.instalarOverlayCarbon(globalThis, SOTS_SYS_HAB_BASE9.KITS);",
        ctx, { filename: "standalone_carbon.js" }
      );
    }
    return ctx;
  }

  return {
    version: 1,
    fuente: "SOTS 0.14 (sistemas canónicos)",
    SOTS_FILES: SOTS_FILES,
    SOTS_CORE_FILES: SOTS_CORE_FILES,
    datos: datos,
    clases: clases,
    habilidades: habilidades,
    // accesos directos usados por motor_carbon.js
    ATRS_CARBON: datos.ATRS_CARBON,
    ARMA_CARBON: datos.ARMA_CARBON,
    TRIGGERS_VALIDOS_CARBON: datos.TRIGGERS_VALIDOS_CARBON,
    TERRENOS_CARBON: datos.TERRENOS_CARBON,
    crearReglasCarbon: datos.crearReglasCarbon,
    CLASES_BASE: clases.CLASES_BASE,
    CLASES_ORDEN: clases.CLASES_ORDEN,
    crearContextoStandalone: crearContextoStandalone,
  };
});
