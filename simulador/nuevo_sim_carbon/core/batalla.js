/* core/batalla.js — Ola 7 (batalla 138-163) · esqueleto Fase 2.
 * Manifiesto declarativo id → nombre de función del motor. Sin lógica.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_BATALLA_OLA7 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return {
    OLA: 7,
    NOMBRE: "batalla",
    RANGO: [138, 163],
    CONTRATOS: {
      138: "crearEstado",
      139: "familiarListo",
      140: "sincronizarFamiliar",
      141: "crearUnidad",
      142: "crearPJ",
      143: "crearEnemigo",
      144: "crearEnemigoMixto",
      145: "inicioTurno",
      146: "turnoCarbonAcciones",
      147: "turnoHabilidades",
      148: "turnoTormenta",
      149: "turnoIA",
      150: "duelo",
      151: "reglasCarbon",
      152: "crearPJCarbon",
      153: "igualarTECDueloCarbon",
      154: "uniformarRSJugadorCarbon",
      155: "dueloCarbon",
      156: "simular9Clases",
      157: "autoBatalla",
      158: "monteCarlo",
      159: "resumenReglas",
      160: "pagarAccionHabilidad",
      161: "esAtaqueArmaCanonico",
      162: "ataqueHabilidadTormenta",
      163: "usarFormaTormenta",
    },
  };
});
