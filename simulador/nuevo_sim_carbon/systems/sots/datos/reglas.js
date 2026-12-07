/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_REGLAS` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_REGLAS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var REGLAS_DEF = {
  "umbralExito": 4,
  "exitosBasico": 1,
  "exitosAgravado": 2,
  "exitosCritico": 4,
  "exitosAgravadoEspalda": 2,
  "exitosCriticoEspalda": 1,
  "permiteStatPlus": false,
  "defensaStatPlusTormentaAGL": true,
  "ventajaRerolls": 1,
  "desventajaRerolls": 1,
  "valBasico": 10,
  "valAgravado": 15,
  "valCritico": 20,
  "distanciaTilesPorExito": 6,
  "cargadoCosteAG": 20,
  "cargadoAseguraAgravado": true,
  "atrasAutoCritico": true,
  "expuestoAutoCritico": true,
  "expuestoRecuperaAlGolpear": true,
  "expuestoNoDefiende": true,
  "celestialDesarmado": true,
  "recuperacionPct": 10,
  "recuperacionPisoAG": 0,
  "recuperacionPisoUnidades": 1,
  "agPorDefensa": 20,
  "defensaGratisEnTurnoPropio": false,
  "defensaParcialResta": true,
  "desvioAGPorHito": 20,
  "resistirAnulaTodo": true,
  "empatePorSeises": true,
  "empateChoqueFUE": true,
  "permitirContraataque": true,
  "costeContraataque": 40,
  "escudoBloqueaProyectilesPeso": 1,
  "escudoBloqueaAreasPeso": 3,
  "marcaExtraExitos": 1,
  "terrorUmbralMas": 1,
  "costeAPextra": 60,
  "costeASextra": 20,
  "costeSprint": 40,
  "apPorTurno": 1,
  "asPorTurno": 1,
  "puntosInmutables": 12,
  "puntosAtributo": 27,
  "atributoMin": 1,
  "capAtributoPorNivel": 4,
  "rcModo": "propuesta",
  "rcMaxBase": 6,
  "rcMaxPorPt": 1,
  "rcRentaBase": 1,
  "rcRentaPorEscalon": true,
  "rcPorDano": 1,
  "rcPorDanoModo": "por_instancia",
  "rcPorDanoCapExtra": null,
  "rcPorDanoActivo": true,
  "rcCostes": {
    "0": 0,
    "1": 1,
    "2": 3,
    "3": 6
  },
  "catalizacion": false,
  "catalizacionPorTurno": 1,
  "catalizacionTope": 3,
  "rcInicialPoder": false,
  "sostenidosReservanMax": true,
  "esMaxFijo6": false,
  "regenTabla": [
    0,
    0,
    1,
    1,
    2,
    2
  ],
  "racimoArquetipo": true,
  "vanguardiaRCAlSerGolpeado": 1,
  "duelistaRCAlGolpear": 1,
  "especialistaRCPasivo": 1,
  "eeUmbral": 9,
  "eePorGolpe": 1,
  "eePorTier": {
    "basico": 1,
    "agravado": 2,
    "critico": 3
  },
  "eeInmunidadPorAtributo": true,
  "eePotenciaDefecto": 3,
  "eeDuracionCiclos": 1,
  "eeDecaePorTurno": true,
  "eeRearplicaExtiende": 1,
  "umbralVidaPorCON": 20,
  "umbralVidaPorPoder": 10,
  "moribundoRecupPct": 10,
  "umbralKOMult": 1,
  "umbralMuerteMult": 2,
  "danoSplitBas": 2,
  "danoSplitAgr": 3,
  "danoSplitCrit": 4,
  "blindajeAZBase": 40,
  "blindajeAZMax": 85,
  "blindajeAZTope": 180,
  "benchmarkVictoria": 65,
  "ventajaIniciativa": true,
  "maxCiclosAuto": 40
};
  var CONFIG_DEF = {
  "semilla": 20260930,
  "nSims": 500
};
  var CONSTRAINTS_9 = { arma: { bas: 30, agr: 45, crit: 60 }, blindaje: 10, acciones: { ap: 60, as: 20, max: 2 }, iniciativa: "seises" };
  var TRIGGERS_BASE_9 = ["esquivar_cac","aturdir","aturdir_paralizar_exponer","impacto_electrico_aturdido","instantaneo"];
  var TRIGGERS_VALIDOS_CARBON = ["esquivar_cac","esquivar","aturdir","aturdir_paralizar_exponer","impacto_electrico_aturdido","instantaneo","al_quedar_expuesto","al_aplicar_paralisis"];
  var TERRENOS_CARBON = {
    normal: { coste: 1, cobertura: false },
    dificil: { coste: 2, cobertura: false },
    cobertura: { coste: 1, cobertura: true },
    bloqueado: { coste: Infinity, cobertura: false },
  };
  // `over` es opcional y se aplica al final (Wave 7.2 BO): permite inyectar
  // las 12 variables de la spec sin mutar REGLAS_DEF ni las reglas base.
  function crearReglasCarbon(baseReglas, over) {
    var r = Object.assign({}, baseReglas || REGLAS_DEF);
    r.modoCarbon = true;
    r.penalizacionAS = 2;
    r.movimientoCarbon = true;
    r.rejillaCarbon = { ancho: 12, alto: 12, distanciaInicial: 2, terreno: [] };
    r.costeAPextra = 60;
    r.costeASextra = 20;
    r.maxAATurno = 2;
    r.agPorDefensa = 20;
    r.costeContraataque = 40;
    r.permitirContraataque = true;
    r.empatePorSeises = true;
    r.maxCiclosAuto = 40;
    r.rcPorDanoActivo = true;
    r.arquetiposRCCarbon = true;
    r.eeUmbral = 6;
    r.eeInmunidadPorAtributo = false;
    r.marcaEnDefensor = true;
    if (over && typeof over === "object") Object.assign(r, over);
    return r;
  }
  return {
    REGLAS_DEF: REGLAS_DEF,
    CONFIG_DEF: CONFIG_DEF,
    CONSTRAINTS_9: CONSTRAINTS_9,
    TRIGGERS_BASE_9: TRIGGERS_BASE_9,
    TRIGGERS_VALIDOS_CARBON: TRIGGERS_VALIDOS_CARBON,
    TERRENOS_CARBON: TERRENOS_CARBON,
    crearReglasCarbon: crearReglasCarbon,
  };
});
