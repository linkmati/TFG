/* core/dano.js — Ola 6 (daño 118-137) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_DANO_OLA6 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 6,
    NOMBRE: "dano",
    RANGO: [118, 137],
    CONTRATOS: {
      118: "aplicarDano",
      119: "valorAtaquePlano",
      120: "valorAtaqueHabilidad",
      121: "valorAtaqueNormal",
      122: "unidadVuelaCarbon",
      123: "choqueFUE",
      124: "agarreCarbon",
      125: "escaparAgarreCarbon",
      126: "retrocederCarbon",
      127: "lanzamientoCarbon",
      128: "reciboCarbon",
      129: "recibirCargaCarbon",
      130: "agarrarCarbon",
      131: "forcejeoCarbon",
      132: "resistirCarbon",
      133: "rebatirCarbon",
      134: "lanzarCarbon",
      135: "recibirCarbon",
      136: "choqueCarbon",
      137: "ataqueNormalGenerico",
    },
  };
});
