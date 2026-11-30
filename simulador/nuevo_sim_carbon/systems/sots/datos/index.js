/* systems/sots/datos/index.js — agregador puro de tablas SOTS 0.14.
 *
 * UMD: require() en Node; globalThis.SOTS_SYS_DATOS en contextos vm.
 * No muta globales de datos ni clases al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_DATOS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYS_DATOS: falta " + nombre);
  }

  var A = dep("SOTS_SYS_ATRS", "./atributos.js");
  var T = dep("SOTS_SYS_TIPOS_DANO", "./tipos_dano.js");
  var E = dep("SOTS_SYS_EQUIPO", "./equipo.js");
  var P = dep("SOTS_SYS_ESTADOS_PODERES", "./estados_poderes.js");
  var M = dep("SOTS_SYS_AMENAZAS", "./amenazas.js");
  var R = dep("SOTS_SYS_REGLAS", "./reglas.js");

  function clonar(v) {
    if (v == null || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map(clonar);
    var o = {};
    Object.keys(v).forEach(function (k) { o[k] = clonar(v[k]); });
    return o;
  }

  function clonarDatosBase() {
    return clonar({
      ATRS: A.ATRS,
      ATRS_NOMBRE: A.ATRS_NOMBRE,
      ATRS_CARBON: A.ATRS_CARBON,
      TIPOS_DANO: T.TIPOS_DANO,
      TIPOS_DANO_LISTA: T.TIPOS_DANO_LISTA,
      ARMAS: E.ARMAS,
      ARMA_CARBON: E.ARMA_CARBON,
      ESCUDOS: E.ESCUDOS,
      ARMADURAS: E.ARMADURAS,
      ETIQUETA_ARMA: E.ETIQUETA_ARMA,
      KITS_EQUIPO_CARBON: E.KITS_EQUIPO_CARBON,
      EES: P.EES,
      PODERES: P.PODERES,
      ANIMA_ECS: P.ANIMA_ECS,
      ANIMA_ECS_MAX: P.ANIMA_ECS_MAX,
      DANO_MEDIO_MODELO: P.DANO_MEDIO_MODELO,
      EE_FIRMA: P.EE_FIRMA,
      EE_ALIAS: P.EE_ALIAS,
      AMENAZAS: M.AMENAZAS,
      AZ20: M.AZ20,
      REGLAS_DEF: R.REGLAS_DEF,
      CONFIG_DEF: R.CONFIG_DEF,
    });
  }

  return {
    // atributos
    ATRS: A.ATRS,
    ATRS_NOMBRE: A.ATRS_NOMBRE,
    ATRS_CARBON: A.ATRS_CARBON,
    aplicarVistaAtributosCarbon: A.aplicarVistaAtributosCarbon,
    // tipos de daño
    TIPOS_DANO: T.TIPOS_DANO,
    TIPOS_DANO_LISTA: T.TIPOS_DANO_LISTA,
    // equipo
    ARMAS: E.ARMAS,
    ARMA_CARBON: E.ARMA_CARBON,
    ESCUDOS: E.ESCUDOS,
    ARMADURAS: E.ARMADURAS,
    ETIQUETA_ARMA: E.ETIQUETA_ARMA,
    KITS_EQUIPO_CARBON: E.KITS_EQUIPO_CARBON,
    // estados y poderes
    EES: P.EES,
    PODERES: P.PODERES,
    ANIMA_ECS: P.ANIMA_ECS,
    ANIMA_ECS_MAX: P.ANIMA_ECS_MAX,
    DANO_MEDIO_MODELO: P.DANO_MEDIO_MODELO,
    EE_FIRMA: P.EE_FIRMA,
    EE_ALIAS: P.EE_ALIAS,
    // amenazas
    AMENAZAS: M.AMENAZAS,
    AZ20: M.AZ20,
    tablaAmenazas: M.tablaAmenazas,
    aFormatoAmenazaMotor: M.aFormatoAmenazaMotor,
    // reglas
    REGLAS_DEF: R.REGLAS_DEF,
    CONFIG_DEF: R.CONFIG_DEF,
    CONSTRAINTS_9: R.CONSTRAINTS_9,
    TRIGGERS_BASE_9: R.TRIGGERS_BASE_9,
    TRIGGERS_VALIDOS_CARBON: R.TRIGGERS_VALIDOS_CARBON,
    TERRENOS_CARBON: R.TERRENOS_CARBON,
    crearReglasCarbon: R.crearReglasCarbon,
    clonarDatosBase: clonarDatosBase,
  };
});
