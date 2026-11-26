/* habilidades_9_carbon.js — fachada Carbono de los 9 kits 0.14 (Fase 4).
 *
 * El cuerpo real vive en systems/sots/:
 *   habilidades/carbon_ops.js      (OPS, CAT_DOC_RASGOS_9, aplicarOps)
 *   habilidades/carbon_overlay.js  (construirKitsCarbon, instalarOverlayCarbon)
 *
 * Carga:
 *   · Navegador / vm: después de datos.js + habilidades_9.js.
 *   · Node: require("./habilidades_9_carbon.js"); resuelve la base desde
 *     globalThis.HABILIDADES_9_POR_CLASE o require("./habilidades_9.js").
 *
 * Garantías: 97 habilidades + 52 rasgos, 248 parches en orden literal,
 * HABILIDADES_TORMENTA intacta y CLASES parcheada in-place sólo al invocar
 * esta fachada (los módulos de systems/sots no mutan nada al importarse).
 */
(function (root) {
  "use strict";

  function dep(nombre, ruta) {
    if (root && root[nombre]) return root[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("habilidades_9_carbon: falta " + nombre);
  }

  function cargarBase() {
    if (root && root.HABILIDADES_9_POR_CLASE) return root.HABILIDADES_9_POR_CLASE;
    if (typeof require === "function") {
      var candidatos = ["./habilidades_9.js", "../habilidades_9.js"];
      for (var i = 0; i < candidatos.length; i++) {
        try {
          var m = require(candidatos[i]);
          if (m && m.HABILIDADES_9_POR_CLASE) return m.HABILIDADES_9_POR_CLASE;
          if (m && m.KITS) return m.KITS;
        } catch (e) { /* siguiente candidato */ }
      }
    }
    throw new Error("habilidades_9_carbon: no se encontró habilidades_9.js (carga datos.js + habilidades_9.js primero)");
  }

  function clasesLexicas() {
    try {
      if (typeof CLASES !== "undefined" && Array.isArray(CLASES)) return CLASES;
    } catch (e) { /* sin CLASES lexical */ }
    return (root && Array.isArray(root.CLASES)) ? root.CLASES : null;
  }

  var overlay = dep("SOTS_SYS_HAB_CARBON", "./systems/sots/habilidades/carbon_overlay.js");
  var EXPORTS = overlay.instalarOverlayCarbon(root, cargarBase(), clasesLexicas());

  if (typeof module !== "undefined" && module.exports) module.exports = EXPORTS;
})(typeof globalThis !== "undefined" ? globalThis : this);
