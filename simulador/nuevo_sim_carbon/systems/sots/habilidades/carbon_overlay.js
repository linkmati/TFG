/* systems/sots/habilidades/carbon_overlay.js — overlay Carbono 0.14.
 *
 * Extraído de habilidades_9_carbon.js:808-1066. Construye una copia parcheada
 * de los kits base (nunca muta el original) y publica el contrato Carbono.
 * UMD sin efectos secundarios: sólo muta globales cuando se invoca
 * `instalarOverlayCarbon(root, baseKits)` de forma explícita.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_HAB_CARBON = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYS_HAB_CARBON: falta " + nombre);
  }

  var OPS = dep("SOTS_SYS_HAB_OPS", "./carbon_ops.js");
  var BUILD = dep("SOTS_SYS_CLASES_BUILD", "../clases/builders.js");
  var CAT = dep("SOTS_SYS_CLASES_CAT", "../clases/catalogo.js");
  var REGLAS = dep("SOTS_SYS_REGLAS", "../datos/reglas.js");
  var ESTADOS = dep("SOTS_SYS_ESTADOS_PODERES", "../datos/estados_poderes.js");

  var CLASES_ORDEN = CAT.CLASES_ORDEN;
  var NOMBRES = CAT.NOMBRES_9;
  var PTS_9 = CAT.PTS_9;
  var CONTEO_ESPERADO_9 = CAT.CONTEO_ESPERADO_9;
  var TRIGGERS_CARBON = REGLAS.TRIGGERS_VALIDOS_CARBON;
  var EE_FIRMA = ESTADOS.EE_FIRMA;
  var EE_ALIAS = ESTADOS.EE_ALIAS;

  var CAPACIDADES_CARBON_9 = {
  "fuente": "habilidades_9_carbon.js (contrato declarativo para motor_carbon)",
  "costes": {
    "ap": true,
    "as": true,
    "alternativa": true,
    "rc": true,
    "requiereAPyAS": true
  },
  "dano": true,
  "danoVerdadero": true,
  "sim": {
    "area": true,
    "escudo": true,
    "curacion": true,
    "imbuir": true,
    "limpiaEEPropia": true,
    "ees": true,
    "invocacion": true,
    "terror": true,
    "reaccion": true,
    "potenciable": true,
    "rango": true,
    "derribo": true,
    "inmoviliza": true,
    "proficiencia": true,
    "critUmbralMenos": true,
    "marcaEnCritico": true,
    "bonoIniciativa": true,
    "inmunidad": true,
    "ventajaDef": true,
    "destruyeInmunidad": true,
    "haloRC": true,
    "iraPorImpacto": true,
    "inmuneDerribo": true,
    "ojoDeRapaz": true,
    "refuerzoTirador": true,
    "tempoPar": true,
    "fisuraParalisis": true,
    "fundicionTemporal": true,
    "bonoRS": true,
    "tandemFamiliar": true,
    "sinergiaFamiliar": true,
    "transfusionAnimica": true,
    "curaPorTerror": true,
    "psicopompo": true,
    "necropolis": true,
    "desarmadoQuimicoCON": true,
    "contagio": true,
    "comboVentaja": true,
    "extraMaxAA": true,
    "descuentoAPExtra": true,
    "vibracionAG": true,
    "ignoraEscudo": true,
    "ignoraEscudoSoloMarca": true,
    "rompeEscudo": true,
    "rompeEscudoPropio": true,
    "almas": true,
    "consumeAlmasBono": true,
    "danoVerdaderoPorAlma": true,
    "regenRCMax": true,
    "usaCONenTEC": true,
    "usaMENenTEC": true,
    "slots": true,
    "pieza": true,
    "piezaCambio": true,
    "inmunidadInicioTurno": true,
    "almasPorMuerte": true,
    "ignoraEscudoProximo": true,
    "volCheck": true,
    "provoca": true,
    "requiereVuelo": true,
    "consumeVuelo": true,
    "danoSiFallaVol": true,
    "curacionSiAP": true,
    "contadorIniciativa": true,
    "iniciativaEnemiga": true,
    "prorrogaEE": true,
    "bucleEpoca": true,
    "reverberacion": true,
    "solsticio": true,
    "anulaTurno": true,
    "accionASExtra": true,
    "bonoEEPot": true,
    "anacronismo": true
  },
  "ee": {
    "aplicaEE": true,
    "ee": true,
    "ees": true,
    "limpiaEEPropia": true
  },
  "triggers": [
    "esquivar_cac",
    "aturdir",
    "aturdir_paralizar_exponer",
    "impacto_electrico_aturdido",
    "instantaneo",
    "esquivar",
    "al_quedar_expuesto",
    "al_aplicar_paralisis"
  ],
  "rasgos": {
    "critUmbralMenos": true,
    "marcaEnCritico": true,
    "bonoIniciativa": true,
    "proficiencia": true,
    "haloRC": true,
    "iraPorImpacto": true,
    "inmuneDerribo": true,
    "ojoDeRapaz": true,
    "refuerzoTirador": true,
    "tempoPar": true,
    "fisuraParalisis": true,
    "fundicionTemporal": true,
    "bonoRS": true,
    "tandemFamiliar": true,
    "sinergiaFamiliar": true,
    "transfusionAnimica": true,
    "curaPorTerror": true,
    "psicopompo": true,
    "necropolis": true,
    "desarmadoQuimicoCON": true,
    "contagio": true,
    "comboVentaja": true,
    "extraMaxAA": true,
    "descuentoAPExtra": true,
    "vibracionAG": true,
    "regenRCMax": true,
    "usaCONenTEC": true,
    "usaMENenTEC": true,
    "slots": true,
    "pieza": true,
    "piezaCambio": true,
    "inmunidadInicioTurno": true,
    "almasPorMuerte": true,
    "ignoraEscudoProximo": true,
    "volCheck": true,
    "provoca": true,
    "requiereVuelo": true,
    "consumeVuelo": true,
    "danoSiFallaVol": true,
    "curacionSiAP": true,
    "contadorIniciativa": true,
    "iniciativaEnemiga": true,
    "prorrogaEE": true,
    "bucleEpoca": true,
    "reverberacion": true,
    "solsticio": true,
    "anulaTurno": true,
    "accionASExtra": true,
    "bonoEEPot": true,
    "anacronismo": true
  }
};

  var ULTIMO = { kits: null, parches: null };

  function construirKitsCarbon(baseKits) {
    var KITS = OPS.clonar(baseKits || {});
    var parches = [];
    OPS.aplicarOps(KITS, OPS.OPS, parches);
    OPS.aplicarOps(KITS, OPS.OPS_CAT_DOC, parches);
    CLASES_ORDEN.forEach(function (id) {
      if (KITS[id]) BUILD.prepararKitCarbon(KITS[id], id);
    });
    return { kits: KITS, parches: parches };
  }

  function validarHabilidades9Carbon(kits) {
    kits = kits || ULTIMO.kits || {};
    var errores = [];
    CLASES_ORDEN.forEach(function (cl) {
      var kit = kits[cl];
      if (!kit) { errores.push("falta kit: " + cl); return; }
      var esp = CONTEO_ESPERADO_9[cl];
      if (!kit.habilidades || kit.habilidades.length !== esp.habilidades) {
        errores.push(cl + ": habilidades " + (kit.habilidades || []).length + " != " + esp.habilidades);
      }
      if (!kit.pasivas || kit.pasivas.length !== esp.pasivas) {
        errores.push(cl + ": pasivas " + (kit.pasivas || []).length + " != " + esp.pasivas);
      }
      if (!kit.base) errores.push(cl + ": sin base");
      if (!kit.anima || !kit.anima.gates) errores.push(cl + ": sin anima/gates");
      else if (kit.anima.gates.t2 !== 4 || kit.anima.gates.t3 !== 9) {
        errores.push(cl + ": gates distintos de 4/9");
      }
      var todas = (kit.habilidades || []).concat(kit.pasivas || []);
      var ids = {}, nombres = {}, t3 = 0;
      todas.forEach(function (h) {
        if (!h.id) errores.push(cl + ": entrada sin id");
        if (ids[h.id]) errores.push(cl + ": id duplicado " + h.id);
        ids[h.id] = true;
        if (!h.nombre) errores.push(cl + "/" + h.id + ": sin nombre");
        if (nombres[h.nombre]) errores.push(cl + ": nombre duplicado " + h.nombre);
        nombres[h.nombre] = true;
        var cat = h.cat || "nativa";
        if (["nativa", "t1", "t2", "t3"].indexOf(cat) < 0) {
          errores.push(cl + "/" + h.id + ": cat inválida " + cat);
        }
        if (cat === "t3") t3++;
        if (h.catDoc != null && ["nativa", "t1", "t2", "t3"].indexOf(h.catDoc) < 0) {
          errores.push(cl + "/" + h.id + ": catDoc inválida " + h.catDoc);
        }
        if (h.activa && h.dano && h.dano.plano == null && h.dano.bas == null) {
          errores.push(cl + "/" + h.id + ": ataque sin perfil");
        }
        if (h.dano) {
          if (h.dano.tipo && EE_FIRMA.indexOf(h.dano.tipo) >= 0) {
            errores.push(cl + "/" + h.id + ": tipo de daño coincide con EE (" + h.dano.tipo + ")");
          }
          ["bas", "agr", "crit", "plano"].forEach(function (k) {
            if (h.dano[k] != null && (typeof h.dano[k] !== "number" || h.dano[k] < 0)) {
              errores.push(cl + "/" + h.id + ": dano." + k + " inválido");
            }
          });
        }
        if (h.trigger && TRIGGERS_CARBON.indexOf(h.trigger) < 0) {
          errores.push(cl + "/" + h.id + ": trigger inválido " + h.trigger);
        }
        if (h.aplicaEE && EE_FIRMA.indexOf(h.aplicaEE) < 0) {
          errores.push(cl + "/" + h.id + ": EE fuera de firma " + h.aplicaEE);
        }
        if (h.ee && EE_FIRMA.indexOf(h.ee.id) < 0) {
          errores.push(cl + "/" + h.id + ": ee.id fuera de firma " + h.ee.id);
        }
        (h.ees || []).forEach(function (e) {
          if (!e || EE_FIRMA.indexOf(e.id) < 0) {
            errores.push(cl + "/" + h.id + ": ees.id fuera de firma " + (e && e.id));
          }
        });
        if (h.coste) {
          if (h.coste.ap != null && typeof h.coste.ap !== "boolean" &&
              (typeof h.coste.ap !== "number" || h.coste.ap < 0 || h.coste.ap > 2)) {
            errores.push(cl + "/" + h.id + ": coste.ap inválido");
          }
          if (h.coste.as != null && typeof h.coste.as !== "boolean" &&
              (typeof h.coste.as !== "number" || h.coste.as < 0 || h.coste.as > 2)) {
            errores.push(cl + "/" + h.id + ": coste.as inválido");
          }
          if (h.coste.alternativa != null && typeof h.coste.alternativa !== "boolean") {
            errores.push(cl + "/" + h.id + ": coste.alternativa inválido");
          }
          var rc = h.coste.rc;
          if (Array.isArray(rc)) {
            if (rc.length !== 2 || rc[0] < 0 || rc[1] > 6 || rc[0] > rc[1]) {
              errores.push(cl + "/" + h.id + ": RC fuera de 0-6");
            }
          } else if (rc != null && (typeof rc !== "number" || rc < 0 || rc > 6)) {
            errores.push(cl + "/" + h.id + ": RC fuera de 0-6");
          }
        }
        if (h.limpiaEEPropia) {
          var le = String(h.limpiaEEPropia);
          if (le !== "todas" && le.indexOf("todas_salvo_") !== 0 && EE_FIRMA.indexOf(le) < 0) {
            errores.push(cl + "/" + h.id + ": limpiaEEPropia inválida " + le);
          }
        }
      });
      if (t3 === 0) errores.push(cl + ": sin habilidades T3");
      var ataques = (kit.habilidades || []).filter(function (h) {
        return h.activa && h.dano && (h.dano.bas != null || h.dano.plano != null);
      });
      if (!ataques.length) errores.push(cl + ": sin ataque activo");
    });
    var totalH = 0, totalP = 0;
    CLASES_ORDEN.forEach(function (cl) {
      totalH += kits[cl].habilidades.length;
      totalP += kits[cl].pasivas.length;
    });
    if (totalH !== 97) errores.push("total habilidades " + totalH + " != 97");
    if (totalP !== 52) errores.push("total pasivas " + totalP + " != 52");
    return errores;
  }

  function resumenCarbon(kits, parches) {
    kits = kits || ULTIMO.kits || {};
    parches = parches || ULTIMO.parches || [];
    var out = {};
    CLASES_ORDEN.forEach(function (cl) {
      var kit = kits[cl];
      if (!kit) return;
      var porTier = { nativa: 0, t1: 0, t2: 0, t3: 0 };
      var porCatDoc = { nativa: 0, t1: 0, t2: 0, t3: 0 };
      kit.habilidades.concat(kit.pasivas).forEach(function (h) {
        porTier[h.cat || "nativa"]++;
        if (h.catDoc) porCatDoc[h.catDoc]++;
      });
      out[cl] = {
        nombre: kit.nombre,
        fuente: kit.fuente,
        habilidades: kit.habilidades.length,
        pasivas: kit.pasivas.length,
        total: kit.habilidades.length + kit.pasivas.length,
        porTier: porTier,
        porCatDoc: porCatDoc,
        parches: parches.filter(function (p) { return p.clase === cl; }).length,
      };
    });
    return out;
  }

  function instalarOverlayCarbon(root, baseKits, clasesRef) {
    root = root || (typeof globalThis !== "undefined" ? globalThis : this);
    var res = construirKitsCarbon(baseKits);
    var KITS = res.kits;
    var PARCHES_CARBON_9 = res.parches;
    ULTIMO.kits = KITS;
    ULTIMO.parches = PARCHES_CARBON_9;

    // CLASES vive como binding léxico en el vm de las suites; en Node sólo
    // existe si el llamador la publicó en `root.CLASES`.
    if (!clasesRef) {
      try {
        if (typeof CLASES !== "undefined" && Array.isArray(CLASES)) clasesRef = CLASES;
      } catch (e) { /* sin CLASES lexical */ }
    }
    if (!clasesRef && Array.isArray(root.CLASES)) clasesRef = root.CLASES;
    if (clasesRef) BUILD.hidratarClasesEnSitio(clasesRef, KITS);

    // Wave 2A: kits Carbono exclusivos (Fenix, Arquitecto-F). Se clonan y se
    // hidratan APARTE de KITS para que SHA_KITS_CARBON siga intacto.
    var KITS_EXTRA = null;
    var EXTRA = (typeof SOTS_SYS_HAB_CARBON_EXTRA !== "undefined")
      ? SOTS_SYS_HAB_CARBON_EXTRA
      : (root ? root.SOTS_SYS_HAB_CARBON_EXTRA : null);
    if (!EXTRA) {
      try {
        if (typeof require === "function") EXTRA = require("./kits/carbon_extra.js");
      } catch (e) { /* modulo opcional */ }
    }
    if (EXTRA && EXTRA.KITS_CARBON_EXTRA) {
      KITS_EXTRA = OPS.clonar(EXTRA.KITS_CARBON_EXTRA);
      var ordenExtra = EXTRA.CLASES_EXTRA_ORDEN || Object.keys(KITS_EXTRA);
      ordenExtra.forEach(function (id) {
        var kit = KITS_EXTRA[id];
        if (!kit) return;
        BUILD.prepararKitCarbon(kit, id);
        if (!clasesRef) return;
        var cl = null;
        for (var i = 0; i < clasesRef.length; i++) {
          if (clasesRef[i] && clasesRef[i].id === id) { cl = clasesRef[i]; break; }
        }
        if (!cl) return;
        cl.habilidades = kit.habilidades;
        cl.pasivas = kit.pasivas;
        cl.base = kit.base;
        cl.anima = kit.anima;
        cl.stats = kit.statsCanonicos;
        cl.habilidades9 = true;
        cl.habilidadesFull = true;
        if (kit.celestial) cl.celestial = kit.celestial;
      });
    }
    root.HABILIDADES_CARBON_EXTRA = KITS_EXTRA;

    root.HABILIDADES_9_POR_CLASE = KITS;
    root.RESUMEN_HABILIDADES_9_CARBON = resumenCarbon;
    root.validarHabilidades9Carbon = validarHabilidades9Carbon;
    root.validarHabilidades9 = validarHabilidades9Carbon;
    root.TRIGGERS_VALIDOS_9 = TRIGGERS_CARBON;
    root.EE_FIRMA_9 = EE_FIRMA;
    root.EE_ALIAS_9 = EE_ALIAS;
    root.CONSTRAINTS_9 = REGLAS.CONSTRAINTS_9;
    root.PARCHES_CARBON_9 = PARCHES_CARBON_9;
    root.CAPACIDADES_CARBON_9 = CAPACIDADES_CARBON_9;
    root.CAT_DOC_RASGOS_9 = OPS.CAT_DOC_RASGOS_9;
    root.DOC_TIERS_9 = OPS.DOC_TIERS_9;

    Object.keys(NOMBRES).forEach(function (clave) {
      var id = NOMBRES[clave];
      var kit = KITS[id];
      if (!kit) return;
      root["HABILIDADES_" + clave] = kit.habilidades;
      root["PASIVAS_" + clave] = kit.pasivas;
    });

    var EXPORTS = {
      HABILIDADES_9_POR_CLASE: KITS,
      HABILIDADES_CARBON_EXTRA: KITS_EXTRA,
      RESUMEN_HABILIDADES_9_CARBON: resumenCarbon,
      validarHabilidades9Carbon: validarHabilidades9Carbon,
      validarHabilidades9: validarHabilidades9Carbon,
      TRIGGERS_VALIDOS_9: TRIGGERS_CARBON,
      TRIGGERS_VALIDOS: TRIGGERS_CARBON,
      EE_FIRMA_9: EE_FIRMA,
      EE_FIRMA: EE_FIRMA,
      EE_ALIAS_9: EE_ALIAS,
      CONSTRAINTS_9: REGLAS.CONSTRAINTS_9,
      CONSTRAINTS: REGLAS.CONSTRAINTS_9,
      PARCHES_CARBON_9: PARCHES_CARBON_9,
      CAPACIDADES_CARBON_9: CAPACIDADES_CARBON_9,
      CAT_DOC_RASGOS_9: OPS.CAT_DOC_RASGOS_9,
      DOC_TIERS_9: OPS.DOC_TIERS_9,
      CONTEO_ESPERADO_9: CONTEO_ESPERADO_9,
    };
    Object.keys(NOMBRES).forEach(function (clave) {
      var id = NOMBRES[clave];
      var kit = KITS[id];
      if (!kit) return;
      EXPORTS["HABILIDADES_" + clave] = kit.habilidades;
      EXPORTS["PASIVAS_" + clave] = kit.pasivas;
    });
    return EXPORTS;
  }

  return {
    CAPACIDADES_CARBON_9: CAPACIDADES_CARBON_9,
    construirKitsCarbon: construirKitsCarbon,
    validarHabilidades9Carbon: validarHabilidades9Carbon,
    resumenCarbon: resumenCarbon,
    instalarOverlayCarbon: instalarOverlayCarbon,
  };
});
