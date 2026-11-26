/* core/unidad.js — Ola 2 (unidad 029-064) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_UNIDAD_OLA2 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 2,
    NOMBRE: "unidad",
    RANGO: [29, 64],
    CONTRATOS: {
      29: "cargaCarbon",
      30: "bonusAlcanceCACTamano",
      31: "costeAACarbon",
      32: "armaDePJ",
      33: "crearRejillaCarbon",
      34: "terrenoEnCarbon",
      35: "costeCasillaCarbon",
      36: "esCoberturaCarbon",
      37: "casillaOcupadaCarbon",
      38: "distanciaCasillasCarbon",
      39: "alcanceArmaCarbon",
      40: "pasoAlcanceArmaCarbon",
      41: "movimientoBaseCarbon",
      42: "sprintCarbon",
      43: "sprint",
      44: "accionCargaCarbon",
      45: "orientarHaciaCarbon",
      46: "giroTrasReaccionCarbon",
      47: "zonaDesdePosCarbon",
      48: "zonaAtaqueCarbon",
      49: "moverUnidadCarbon",
      50: "retirarseCarbon",
      51: "elegirAproximacionCarbon",
      52: "faseMovimientoCarbon",
      53: "colocarUnidadesCarbon",
      54: "opcionesAtaqueCarbon",
      55: "hookConocidoDe",
      56: "hookConocidoCfgDe",
      57: "statTECDe",
      58: "esModoAnima",
      59: "gateAnima",
      60: "habilidadDesbloqueada",
      61: "derivadosPorAnima",
      62: "derivados",
      63: "valoresArma",
      64: "valoresEnemigo",
    },
  };
});
