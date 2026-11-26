/* systems/sots/clases/builders.js — preparación de kits y presets de PJ.
 *
 * Fuente: habilidades_9.js:4024-4098 y habilidades_9_carbon.js:186-234.
 * UMD sin efectos secundarios: no parchea CLASES al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_CLASES_BUILD = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    var g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("SOTS_SYS_CLASES_BUILD: falta " + nombre);
  }

  var CAT = dep("SOTS_SYS_CLASES_CAT", "./catalogo.js");
  var PTS_9 = CAT.PTS_9;

  function statsRefBase(psPt, rsPt, agPt, rcPt) {
    if (typeof statsFromPts === "function") return statsFromPts(psPt, rsPt, agPt, rcPt);
    var ps = Math.floor(50 + 50 * psPt);
    var rs = Math.floor(30 * rsPt);
    var ag = Math.floor(90 + 10 * agPt);
    var rcMax = rcPt <= 2 ? 6 : rcPt <= 4 ? 9 : 12;
    return {
      ps: ps, rs: rs, ag: ag, rcMax: rcMax,
      rcAnima10: rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21,
      rcPasivo: Math.floor(rcPt / 2),
      extraPs: 2 * psPt + 2, extraAg: agPt + 2,
    };
  }

  function statsRef(kit, id) {
    var pts = kit.pts || PTS_9[id] || { ps: 1, rs: 1, ag: 1, rc: 1 };
    var doc = kit.statsDoc || {};
    var rcMax = pts.rc <= 2 ? 6 : pts.rc <= 4 ? 9 : 12;
    return {
      ps: doc.ps != null ? doc.ps : Math.floor(50 + 50 * pts.ps),
      rs: doc.rs != null ? doc.rs : Math.floor(30 * pts.rs),
      ag: doc.ag != null ? doc.ag : Math.floor(90 + 10 * pts.ag),
      rcMax: rcMax,
      rcAnima10: rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21,
      rcPasivo: Math.floor(pts.rc / 2),
      extraPs: 2 * pts.ps + 2,
      extraAg: pts.ag + 2,
    };
  }

  function animaDe(rcMax) {
    var baseRc = rcMax >= 12 ? 12 : rcMax >= 9 ? 9 : 6;
    return {
      puntos: 0,
      puntosMax: 9,
      gates: { t2: 4, t3: 9 },
      porPunto: { ps: 8, ag: 5 },
      rc: {
        maxPorAnima: [
          baseRc, baseRc, baseRc,
          Math.max(baseRc, 9), Math.max(baseRc, 9),
          Math.max(baseRc, 12), 12, 12, 12, 12,
        ],
        regenPorAnima: [0, 0, 1, 1, 2, 2, 3, 3, 3, 3],
      },
      costeHabilidad: CAT.ANIMA_COSTE_HABILIDAD,
      costeEstrella: CAT.ANIMA_COSTE_ESTRELLA,
    };
  }

  // Kit base legacy: T1 queda en 0 (no se añade gate).
  function prepararKitBase(kit, id) {
    if (!kit) return null;
    kit.pts = Object.assign({}, kit.pts || PTS_9[id] || {});
    var st = statsRefBase(kit.pts.ps, kit.pts.rs, kit.pts.ag, kit.pts.rc);
    kit.statsCanonicos = kit.statsCanonicos || st;
    kit.statsSheet = kit.statsSheet || Object.assign({}, kit.statsCanonicos);
    kit.base = {
      ps: kit.statsCanonicos.ps,
      rs: kit.statsCanonicos.rs,
      ag: kit.statsCanonicos.ag,
      rc: kit.statsCanonicos.rcMax,
    };
    kit.anima = kit.anima || animaDe(kit.statsCanonicos.rcMax);
    return kit;
  }

  // Kit Carbono: añade el gate T1 (Ánima 1) además de T2/T3.
  function prepararKitCarbon(kit, id) {
    kit.pts = Object.assign({}, PTS_9[id] || {}, kit.pts || {});
    var st = statsRef(kit, id);
    kit.statsCanonicos = kit.statsCanonicos || st;
    kit.statsSheet = kit.statsSheet || Object.assign({}, kit.statsCanonicos);
    kit.base = kit.base || { ps: st.ps, rs: st.rs, ag: st.ag, rc: st.rcMax };
    kit.anima = kit.anima || animaDe(st.rcMax);
    var gates = kit.anima.gates || {};
    kit.anima.gates = {
      t1: gates.t1 != null ? gates.t1 : 1,
      t2: 4,
      t3: 9,
    };
    return kit;
  }

  // Parcheo in-place idéntico al de habilidades_9_carbon.js para CLASES.
  function hidratarClasesEnSitio(clasesArr, kitsPorClase) {
    if (!Array.isArray(clasesArr)) return clasesArr;
    clasesArr.forEach(function (clase) {
      var kit = kitsPorClase && kitsPorClase[clase.id];
      if (!kit) return;
      clase.base = kit.base;
      clase.anima = kit.anima;
      clase.stats = kit.statsCanonicos;
      clase.habilidades = kit.habilidades;
      clase.pasivas = kit.pasivas;
      clase.habilidades9 = true;
      clase.habilidadesFull = true;
    });
    return clasesArr;
  }

  // Preset declarativo de PJ Carbono a partir de la clase (sin motor).
  function presetPJCarbon(spec) {
    var out = Object.assign({}, spec || {});
    var id = out.clase;
    if (id && PTS_9[id]) {
      out.pts = Object.assign({}, PTS_9[id], out.pts || {});
      out.base = statsRefBase(out.pts.ps, out.pts.rs, out.pts.ag, out.pts.rc);
    }
    return out;
  }

  return {
    statsRef: statsRef,
    statsRefBase: statsRefBase,
    animaDe: animaDe,
    prepararKitBase: prepararKitBase,
    prepararKitCarbon: prepararKitCarbon,
    hidratarClasesEnSitio: hidratarClasesEnSitio,
    presetPJCarbon: presetPJCarbon,
  };
});
