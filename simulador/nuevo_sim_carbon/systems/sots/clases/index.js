/* systems/sots/clases/index.js — agregador puro de clases SOTS 0.14. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_CLASES = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYS_CLASES: falta " + nombre);
  }

  var CAT = dep("SOTS_SYS_CLASES_CAT", "./catalogo.js");
  var BUILD = dep("SOTS_SYS_CLASES_BUILD", "./builders.js");

  var api = {};
  Object.keys(CAT).forEach(function (k) { api[k] = CAT[k]; });
  Object.keys(BUILD).forEach(function (k) { api[k] = BUILD[k]; });
  api.catalogo = CAT;
  api.builders = BUILD;
  return api;
});
