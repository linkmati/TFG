/* core/contratos.js — Ola 1 (contratos 001-028) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_CONTRATOS_OLA1 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 1,
    NOMBRE: "contratos",
    RANGO: [1, 28],
    CONTRATOS: {
      1: "clamp",
      2: "escalon",
      3: "podDeAnima",
      4: "cargaMaximaCarbon",
      5: "capacidadCargaCarbon",
      6: "cargaMaxCarbon",
      7: "cargaMaxima",
      8: "capacidadCarga",
      9: "poolASCarbon",
      10: "poolAS",
      11: "esAccionASCarbon",
      12: "tieneBarrido",
      13: "statsFromPts",
      14: "ecsDe",
      15: "repartirUniforme",
      16: "tirar",
      17: "sumarRS",
      18: "azEfectivo",
      19: "blindajePorAZ",
      20: "normalizarEE",
      21: "nombreEE",
      22: "tieneEE",
      23: "aplicarEE",
      24: "normalizarTipoDanoCarbon",
      25: "firmaAplicable",
      26: "claseEEde",
      27: "tipoDePoder",
      28: "potEEPara",
    },
  };
});
