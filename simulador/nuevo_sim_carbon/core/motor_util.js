/* core/motor_util.js — utilidades puras del motor Carbono (Fase 6).
 *
 * Extraídas de motor_carbon.js sin cambiar su semántica: matemática de
 * escalas, POD derivado del Ánima, capacidad de carga, pools de AS y
 * modificadores de alcance por tamaño.
 *
 * UMD sin efectos secundarios: `require()` en Node, `globalThis.SOTS_MOTOR_UTIL`
 * en contextos vm. No depende de datos.js ni de habilidades_9.js.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_MOTOR_UTIL = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function escalon(poder) { return clamp(Math.ceil(poder / 2), 1, 5); }

  // Spec usuario: POD deja de ser atributo comprable; se deriva del Ánima.
  function podDeAnima(pj) {
    if (!pj) return 1;
    if (pj.anima != null) return clamp(Math.floor(Number(pj.anima) || 0), 0, 10);
    return clamp(Math.floor(Number(pj.poder) || 1), 1, 10);
  }

  // Carga de equipamiento: FUE + 3 (mínimo 4 con FUE 1).
  function cargaMaximaCarbon(u) {
    const pj = u && u.pj ? u.pj : u;
    const fue = Math.max(0, Number(pj && pj.atrs && pj.atrs.FUE) || 0);
    const esFuePlus = !!(pj && !pj.enemigo && pj.statCelestial === "FUE");
    return 3 + (esFuePlus ? fue * 2 : fue);
  }
  function capacidadCargaCarbon(u) { return cargaMaximaCarbon(u); }
  function cargaMaxCarbon(u) { return cargaMaximaCarbon(u); }
  function cargaMaxima(u) { return cargaMaximaCarbon(u); }
  function capacidadCarga(u) { return cargaMaximaCarbon(u); }

  // AS global: Atributo−2, nunca por debajo de 0.
  function poolASCarbon(atributo, reglas) {
    const penal = Math.max(0, Number(reglas && reglas.penalizacionAS != null
      ? reglas.penalizacionAS : 2));
    return Math.max(0, Math.floor(Number(atributo) || 0) - penal);
  }
  function poolAS(atributo, reglas) { return poolASCarbon(atributo, reglas); }

  function esAccionASCarbon(opts) {
    if (!opts) return false;
    const accion = String(opts.accion || "").toLowerCase();
    return accion === "as" || !!opts.esAS || !!opts.accionSecundaria;
  }

  // Grande +1 / Gigante +2 al alcance CAC. El Barrido no se deriva del tamaño.
  function bonusAlcanceCACTamano(u) {
    const pj = u && u.pj ? u.pj : u;
    const t = String((pj && (pj.tamano || pj.tamaño)) || "mediano").toLowerCase();
    if (t === "gigante" || t === "3") return 2;
    if (t === "grande" || t === "2") return 1;
    return 0;
  }

  return {
    version: 1,
    clamp: clamp,
    escalon: escalon,
    podDeAnima: podDeAnima,
    cargaMaximaCarbon: cargaMaximaCarbon,
    capacidadCargaCarbon: capacidadCargaCarbon,
    cargaMaxCarbon: cargaMaxCarbon,
    cargaMaxima: cargaMaxima,
    capacidadCarga: capacidadCarga,
    poolASCarbon: poolASCarbon,
    poolAS: poolAS,
    esAccionASCarbon: esAccionASCarbon,
    bonusAlcanceCACTamano: bonusAlcanceCACTamano,
  };
});
