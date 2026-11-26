/* core/targeting.js — Ola 4 (targeting 068-092) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TARGETING_OLA4 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 4,
    NOMBRE: "targeting",
    RANGO: [68, 92],
    CONTRATOS: {
      68: "fusionarDist",
      69: "rerollVentaja",
      70: "rerollDesventaja",
      71: "distPool",
      72: "probUmbrales",
      73: "probRCReaccion",
      74: "probAtaqueReal",
      75: "danoMedioEnemigo",
      76: "objetivoAtaqueDe",
      77: "opcionesDefensa",
      78: "elegirDefensa",
      79: "defensaForzada",
      80: "objetivosArea",
      81: "objetivosZonal",
      82: "esAreaHabilidad",
      83: "esZonalHabilidad",
      84: "zonalCarbon",
      85: "ataqueOportunidadCarbon",
      86: "elegirAtaqueUtilidad",
      87: "elegirUtilidadCarbon",
      88: "slotsPiezaDe",
      89: "puedeUsarPieza",
      90: "esInvocacionFamiliar",
      91: "familiarUnidad",
      92: "rentabilidadFamiliar",
    },
  };
});
