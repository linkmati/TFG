/* transcripts/grupo_reportes.js — reportes de batalla de grupo (Fase 6).
 *
 * Formatea un resultado de `grupo/batallaGrupo.js` sin acoplarse a un
 * generador concreto. Sólo lee estado; no muta unidades ni reglas.
 *
 * UMD: require() / globalThis.SOTS_TRANSCRIPTS_GRUPO.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TRANSCRIPTS_GRUPO = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta) {
    const g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[nombre]) return g[nombre];
    if (typeof require === "function") {
      try { return require(ruta); } catch (_) { /* siguiente */ }
    }
    return null;
  }

  const SINK = dep("SOTS_SINK", "./sink.js");

  function nombre(u) {
    return u && u.pj ? String(u.pj.nombre || u.pj.clase || "unidad") : "unidad";
  }

  function vivos(eq) {
    return (eq || []).filter(u => u && (!u.est || !u.est.caido));
  }

  function sumaPS(eq) {
    return (eq || []).reduce((s, u) => s + (u && u.est && u.est.ps != null ? Number(u.est.ps) : 0), 0);
  }

  function fichaUnidad(u) {
    const est = u && u.est ? u.est : {};
    return {
      nombre: nombre(u),
      caido: !!est.caido,
      ps: est.ps != null ? Number(est.ps) : null,
      ag: est.ag != null ? Number(est.ag) : null,
      danoInfligido: est.stats && est.stats.danoInfligido != null ? Number(est.stats.danoInfligido) : 0,
      danoRecibido: est.stats && est.stats.danoRecibido != null ? Number(est.stats.danoRecibido) : 0,
    };
  }

  function resumirGrupo(res) {
    if (!res || typeof res !== "object") throw new Error("grupo_reportes: resultado inválido");
    const pj = res.eqPJ || [];
    const en = res.eqEN || [];
    const ganador = res.ganador || (res.ladoRoto === "pj" ? "PJ" : res.ladoRoto === "enemigo" ? "AZ" : null);
    return {
      ciclo: Number(res.ciclo) || 0,
      ladoRoto: res.ladoRoto || null,
      ganador: ganador ? String(ganador).toUpperCase() : null,
      enPiePJ: vivos(pj).length,
      enPieAZ: vivos(en).length,
      psPJ: sumaPS(pj),
      psAZ: sumaPS(en),
      danoInfligido: Number(res.danoInfligido) || 0,
      danoRecibido: Number(res.danoRecibido) || 0,
      habilidades: Number(res.habilidades) || 0,
    };
  }

  function tablaEquipos(res) {
    const cabeceras = ["Bando", "Unidad", "PS", "Caído", "Daño hecho", "Daño recibido"];
    const filas = [];
    (res.eqPJ || []).forEach(u => {
      const f = fichaUnidad(u);
      filas.push(["PJ", f.nombre, f.ps, f.caido ? "sí" : "no", f.danoInfligido, f.danoRecibido]);
    });
    (res.eqEN || []).forEach(u => {
      const f = fichaUnidad(u);
      filas.push(["AZ", f.nombre, f.ps, f.caido ? "sí" : "no", f.danoInfligido, f.danoRecibido]);
    });
    return SINK ? SINK.formatearTabla(cabeceras, filas) : { cabeceras, filas };
  }

  function lineaResultado(res) {
    const r = resumirGrupo(res);
    return `Ciclo ${r.ciclo} · PJ en pie ${r.enPiePJ}/${(res.eqPJ || []).length} · ` +
      `AZ en pie ${r.enPieAZ}/${(res.eqEN || []).length} · PS ${r.psPJ} vs ${r.psAZ}` +
      (r.ladoRoto ? ` · rompe ${r.ladoRoto}` : "");
  }

  return { version: 1, vivos, sumaPS, fichaUnidad, resumirGrupo, tablaEquipos, lineaResultado };
});
