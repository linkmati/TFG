/* transcripts/stack.js — carga canónica del stack Carbono (Fase 6).
 *
 * Centraliza el orden datos → habilidades → overlay → runtime → fachada y
 * resuelve el caso especial de la Fase 6: `motor_carbon.js` es una fachada y
 * la física vive en `core/motor_runtime.js`. No añade filas a las tablas de
 * firmas: `expandir()` devuelve la lista de evaluación, no la lista pública.
 *
 * UMD: require() / globalThis.SOTS_TRANSCRIPTS_STACK.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TRANSCRIPTS_STACK = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const UTIL = "core/motor_util.js";
  const RUNTIME = "core/motor_runtime.js";
  const FACADE = "motor_carbon.js";
  const PREFIJO_CORE = ["core/rng.js", "core/dice.js", UTIL, "transcripts/sink.js"];

  function expandir(archivos) {
    const salida = [];
    for (const f of archivos || []) {
      if (f === FACADE) {
        salida.push(UTIL, RUNTIME, FACADE);
      } else {
        salida.push(f);
      }
    }
    return salida;
  }

  function archivosMotor(extra) {
    return PREFIJO_CORE.concat(extra || []).concat([FACADE]);
  }

  function cargarEnContexto(deps, archivos) {
    const d = deps || {};
    const vm = d.vm || (typeof require === "function" ? require("vm") : null);
    const fs = d.fs || (typeof require === "function" ? require("fs") : null);
    const path = d.path || (typeof require === "function" ? require("path") : null);
    if (!vm || !fs || !path || !d.ctx) throw new Error("stack: faltan vm/fs/path/ctx");
    for (const f of expandir(archivos)) {
      vm.runInContext(fs.readFileSync(path.join(d.dir || "", f), "utf8"), d.ctx, { filename: f });
    }
    return d.ctx;
  }

  function cargarEnContextoActual(deps, archivos) {
    const d = deps || {};
    const vm = d.vm || (typeof require === "function" ? require("vm") : null);
    const fs = d.fs || (typeof require === "function" ? require("fs") : null);
    const path = d.path || (typeof require === "function" ? require("path") : null);
    if (!vm || !fs || !path) throw new Error("stack: faltan vm/fs/path");
    for (const f of expandir(archivos)) {
      vm.runInThisContext(fs.readFileSync(path.join(d.dir || "", f), "utf8"), { filename: f });
    }
    return true;
  }

  return {
    version: 1,
    UTIL: UTIL,
    RUNTIME: RUNTIME,
    FACADE: FACADE,
    PREFIJO_CORE: PREFIJO_CORE.slice(),
    expandir: expandir,
    archivosMotor: archivosMotor,
    cargarEnContexto: cargarEnContexto,
    cargarEnContextoActual: cargarEnContextoActual,
  };
});
