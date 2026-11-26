/* motor_carbon.js — Fachada fina del motor Carbono (Fase 6, <100 L).
 *
 * Toda la física vive en `core/motor_runtime.js`. Esta fachada sólo resuelve
 * el entorno de carga y conserva el contrato histórico:
 *
 *   1. Node/require  → reexporta el runtime tal cual (`module.exports`).
 *   2. `vm.runInThisContext` (suites legacy 0.x) → evalúa el runtime en el
 *      mismo contexto global, sin `module`, para que sus funciones queden
 *      visibles como globales igual que antes.
 *   3. Contexto vm sin require/process (datos+diseño) → asume que el runtime
 *      ya fue precargado por el orquestador (CORE_FILES / loader de stack).
 *
 * No contiene reglas, tablas ni física. Los congelados no se tocan.
 */
"use strict";
(function (root) {
  var RUTA = "core/motor_runtime.js";

  function basesDeCarga(path) {
    var bases = [];
    if (typeof __dirname !== "undefined") bases.push(__dirname);
    if (typeof process !== "undefined" && process.cwd) {
      bases.push(process.cwd(), path.join(process.cwd(), "nuevo_sim_carbon"));
    }
    if (typeof process !== "undefined" && process.argv && process.argv[1]) {
      var d = path.dirname(process.argv[1]);
      bases.push(d, path.join(d, "nuevo_sim_carbon"));
    }
    return bases;
  }

  function cargarRuntime() {
    if (typeof module === "object" && module && module.exports
      && typeof require === "function") {
      try { return require("./" + RUTA); } catch (e) { /* fallback por ruta */ }
    }
    if (typeof process !== "undefined" && typeof process.getBuiltinModule === "function") {
      var fs = process.getBuiltinModule("fs");
      var path = process.getBuiltinModule("path");
      var vm = process.getBuiltinModule("vm");
      var bases = basesDeCarga(path);
      for (var i = 0; i < bases.length; i++) {
        var ruta = path.join(bases[i], RUTA);
        try {
          if (!fs.existsSync(ruta)) continue;
          vm.runInThisContext(fs.readFileSync(ruta, "utf8"), { filename: RUTA });
          return null;
        } catch (e) { /* siguiente base */ }
      }
    }
    return null;
  }

  var exportado = cargarRuntime();
  if (exportado && typeof module === "object" && module) module.exports = exportado;
  if (root) {
    root.SOTS_MOTOR_FACHADA = {
      version: 1,
      runtime: RUTA,
      cargado: typeof root.crearPJ === "function",
      exportado: !!exportado,
    };
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
