/* systems/sots/habilidades/base_9.js — ensambla los 9 kits base 0.14.
 *
 * Extraído de habilidades_9.js:4101-4170. 97 habilidades + 52 pasivas = 149.
 * UMD sin efectos secundarios: no parchea CLASES al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_HAB_BASE9 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYS_HAB_BASE9: falta " + nombre);
  }

  var CLASES = ["cazador", "destructor", "guardian", "cronomante", "futurista",
    "chaman", "segador", "aberrante", "velocista"];

  var KITS = {};
  KITS.cazador = dep("SOTS_SYS_KIT_CAZADOR", "./kits/cazador.js").KIT;
  KITS.destructor = dep("SOTS_SYS_KIT_DESTRUCTOR", "./kits/destructor.js").KIT;
  KITS.guardian = dep("SOTS_SYS_KIT_GUARDIAN", "./kits/guardian.js").KIT;
  KITS.cronomante = dep("SOTS_SYS_KIT_CRONOMANTE", "./kits/cronomante.js").KIT;
  KITS.futurista = dep("SOTS_SYS_KIT_FUTURISTA", "./kits/futurista.js").KIT;
  KITS.chaman = dep("SOTS_SYS_KIT_CHAMAN", "./kits/chaman.js").KIT;
  KITS.segador = dep("SOTS_SYS_KIT_SEGADOR", "./kits/segador.js").KIT;
  KITS.aberrante = dep("SOTS_SYS_KIT_ABERRANTE", "./kits/aberrante.js").KIT;
  KITS.velocista = dep("SOTS_SYS_KIT_VELOCISTA", "./kits/velocista.js").KIT;

  var REGLAS = dep("SOTS_SYS_REGLAS", "../datos/reglas.js");
  var ESTADOS = dep("SOTS_SYS_ESTADOS_PODERES", "../datos/estados_poderes.js");
  var TRIGGERS_VALIDOS = REGLAS.TRIGGERS_BASE_9;
  var EE_FIRMA = ESTADOS.EE_FIRMA;

  function clonar(v) {
    if (v == null || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map(clonar);
    var o = {};
    Object.keys(v).forEach(function (k) { o[k] = clonar(v[k]); });
    return o;
  }

  function clonarKitsBase9() { return clonar(KITS); }

  function validarHabilidades9(kits) {
    kits = kits || KITS;
    var errores = [];
    var ids = Object.keys(kits);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var kit = kits[id];
      if (!kit) { errores.push("falta kit: " + id); continue; }
      if (!kit.base) errores.push(id + ": sin base");
      if (!kit.anima || !kit.anima.gates) errores.push(id + ": sin anima/gates");
      else if (kit.anima.gates.t2 !== 4 || kit.anima.gates.t3 !== 9) {
        errores.push(id + ": gates distintos de 4/9");
      }
      if (!kit.habilidades || !kit.habilidades.length) errores.push(id + ": sin habilidades");
      if (!kit.pasivas || !kit.pasivas.length) errores.push(id + ": sin pasivas");
      var todas = (kit.habilidades || []).concat(kit.pasivas || []);
      var vistos = {};
      for (var j = 0; j < todas.length; j++) {
        var h = todas[j];
        if (!h.id) errores.push(id + ": habilidad sin id");
        if (vistos[h.id]) errores.push(id + ": id duplicado " + h.id);
        vistos[h.id] = true;
        if (!h.nombre) errores.push(id + "/" + h.id + ": sin nombre");
        var cat = h.cat || "nativa";
        if (["nativa", "t1", "t2", "t3"].indexOf(cat) < 0) {
          errores.push(id + "/" + h.id + ": cat inválida " + cat);
        }
        var rc = h.coste && h.coste.rc;
        var rcN = Array.isArray(rc) ? rc[0] : rc;
        if (rcN != null && (rcN < 0 || rcN > 6)) {
          errores.push(id + "/" + h.id + ": RC fuera de 0-6");
        }
        if (h.trigger && TRIGGERS_VALIDOS.indexOf(h.trigger) < 0) {
          errores.push(id + "/" + h.id + ": trigger inválido " + h.trigger);
        }
        if (h.aplicaEE && EE_FIRMA.indexOf(h.aplicaEE) < 0) {
          errores.push(id + "/" + h.id + ": EE fuera de firma " + h.aplicaEE);
        }
        if (h.activa && h.dano && h.dano.plano == null && h.dano.bas == null) {
          errores.push(id + "/" + h.id + ": ataque sin perfil");
        }
      }
      var ataques = (kit.habilidades || []).filter(function (h) {
        return h.activa && h.dano && (h.dano.bas != null || h.dano.plano != null);
      });
      if (!ataques.length) errores.push(id + ": sin ataque activo");
    }
    return errores;
  }

  function resumenBase9(kits) {
    kits = kits || KITS;
    var out = {};
    Object.keys(kits).forEach(function (id) {
      var kit = kits[id];
      var porTier = { nativa: 0, t1: 0, t2: 0, t3: 0 };
      kit.habilidades.concat(kit.pasivas).forEach(function (h) {
        porTier[h.cat || "nativa"]++;
      });
      out[id] = {
        nombre: kit.nombre,
        fuente: kit.fuente,
        habilidades: kit.habilidades.length,
        pasivas: kit.pasivas.length,
        porTier: porTier,
        statsDoc: kit.statsDoc,
        statsCanonicos: kit.statsCanonicos || null,
      };
    });
    return out;
  }

  return {
    KITS: KITS,
    HABILIDADES_9_POR_CLASE: KITS,
    CLASES: CLASES.slice(),
    clonar: clonar,
    clonarKitsBase9: clonarKitsBase9,
    validarHabilidades9: validarHabilidades9,
    resumenBase9: resumenBase9,
  };
});
