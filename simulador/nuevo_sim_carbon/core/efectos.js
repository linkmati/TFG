/* core/efectos.js — Ola 5 (efectos 093-117) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_EFECTOS_OLA5 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 5,
    NOMBRE: "efectos",
    RANGO: [93, 117],
    CONTRATOS: {
      93: "danoDirecto",
      94: "reaccionDescarga",
      95: "reaccionPararrayos",
      96: "reaccionesEstado",
      97: "reaccionRebote",
      98: "triggerTieneEfecto",
      99: "ejecutarTrigger",
      100: "dispararTrigger",
      101: "gastarRC",
      102: "ganarCarga",
      103: "acumularRCPorDano",
      104: "cobrarRCPorDano",
      105: "reservaRC",
      106: "puedeGastarRC",
      107: "defensaStatPlusDe",
      108: "perfilDeHabilidad",
      109: "perfilHabilidadEfectivo",
      110: "habilidadesConocidas",
      111: "habilidadesPorTrigger",
      112: "statDeTrigger",
      113: "valorPerfilNeto",
      114: "tieneEfectoBuffOUtilidad",
      115: "registrarCuracionRecibida",
      116: "curarPS",
      117: "curarAG",
    },
  };
});
