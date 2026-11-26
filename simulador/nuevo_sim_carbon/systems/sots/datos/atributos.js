/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_ATRS` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_ATRS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var ATRS = [
  "FUE",
  "TEC",
  "AGI",
  "CON",
  "VOL",
  "MEN",
  "CAR",
  "POD"
];
  var ATRS_NOMBRE = {
  "FUE": "Fuerza",
  "TEC": "Técnica",
  "AGI": "Agilidad",
  "CON": "Constitución",
  "VOL": "Voluntad",
  "MEN": "Mente",
  "CAR": "Carisma",
  "POD": "Poder"
};
  var ATRS_CARBON = ATRS.filter(function (a) { return a !== "POD"; });
  // Vista Carbono: retira POD de un contenedor { ATRS, ATRS_NOMBRE } de forma idempotente.
  function aplicarVistaAtributosCarbon(root) {
    if (!root) return root;
    if (Array.isArray(root.ATRS)) {
      var i = root.ATRS.indexOf("POD");
      if (i >= 0) root.ATRS.splice(i, 1);
    }
    if (root.ATRS_NOMBRE) delete root.ATRS_NOMBRE.POD;
    return root;
  }
  return {
    ATRS: ATRS,
    ATRS_NOMBRE: ATRS_NOMBRE,
    ATRS_CARBON: ATRS_CARBON,
    aplicarVistaAtributosCarbon: aplicarVistaAtributosCarbon,
  };
});
