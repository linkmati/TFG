/* transcripts/duelo1v1.js — runner 1v1 reutilizable (Fase 6).
 *
 * Orquesta un duelo Carbono sin duplicar reglas ni formato. No toca el motor:
 * recibe la API inyectada (dueloCarbon, reglasCarbon, semilla) y devuelve el
 * resultado original junto a una sonda determinista.
 *
 * UMD: require() / globalThis.SOTS_TRANSCRIPTS_DUELO1V1.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TRANSCRIPTS_DUELO1V1 = api;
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

  const SONDAS = dep("SOTS_TRANSCRIPTS_SONDAS", "./sondas.js");
  const SINK = dep("SOTS_SINK", "./sink.js");

  function clonar(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }

  function correr(api, cfgA, cfgB, opts) {
    if (!api || typeof api.dueloCarbon !== "function") {
      throw new Error("duelo1v1: falta api.dueloCarbon");
    }
    const o = opts || {};
    const reglas = o.reglas || (typeof api.reglasCarbon === "function" ? api.reglasCarbon() : null);
    const seed = o.seed != null ? o.seed : 1;
    if (typeof api.semilla === "function") api.semilla(seed);
    const resultado = api.dueloCarbon(clonar(cfgA), clonar(cfgB), reglas, seed);
    return {
      seed,
      reglas,
      resultado,
      sonda: SONDAS ? SONDAS.sondarDuelo(resultado) : null,
    };
  }

  function resumir(r) {
    if (!r) return null;
    const s = r.sonda || (SONDAS ? SONDAS.sondarDuelo(r.resultado) : null);
    return {
      seed: r.seed,
      ganador: s ? s.ganador : null,
      empate: s ? s.empate : false,
      ciclos: s ? s.ciclos : 0,
      psA: s ? s.psA : null,
      psB: s ? s.psB : null,
      lineasLog: s ? s.log.lineas : 0,
      resultados: s ? s.log.resultados : 0,
    };
  }

  function barrido(api, pares, opts) {
    const o = opts || {};
    const base = o.seed != null ? Number(o.seed) : 1;
    const salida = [];
    (pares || []).forEach((par, i) => {
      salida.push(correr(api, par[0], par[1], {
        reglas: o.reglas,
        seed: base + i * (o.paso != null ? Number(o.paso) : 1),
      }));
    });
    return salida;
  }

  function tablaResumen(runs) {
    const cabeceras = ["#", "Seed", "Ganador", "Ciclos", "PS A", "PS B", "Líneas"];
    const filas = (runs || []).map((r, i) => {
      const s = resumir(r) || {};
      return [i + 1, s.seed, s.empate ? "empate" : s.ganador, s.ciclos, s.psA, s.psB, s.lineasLog];
    });
    return SINK ? SINK.formatearTabla(cabeceras, filas) : { cabeceras, filas };
  }

  return { version: 1, correr, resumir, barrido, tablaResumen, clonar };
});
