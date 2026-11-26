/* transcripts/sondas.js — sondas deterministas de resultados (Fase 6).
 *
 * Leen un resultado de duelo o un log de líneas y devuelven hechos contables.
 * Nunca modifican el resultado, el log ni el RNG.
 *
 * UMD: require() / globalThis.SOTS_TRANSCRIPTS_SONDAS.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TRANSCRIPTS_SONDAS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const ETIQUETAS = ["[RESULTADO]", "[FOCO]", "[ÁREA]", "[REACCIÓN]", "[CARGA]", "[MUERTE]"];

  function contarEtiquetas(log) {
    const salida = Object.create(null);
    for (const et of ETIQUETAS) salida[et] = 0;
    let lineas = 0;
    for (const linea of log || []) {
      lineas++;
      const s = String(linea);
      for (const et of ETIQUETAS) if (s.includes(et)) salida[et]++;
    }
    salida.lineas = lineas;
    return salida;
  }

  function sondarLog(log) {
    const etiquetas = contarEtiquetas(log);
    return {
      lineas: etiquetas.lineas,
      resultados: etiquetas["[RESULTADO]"],
      focos: etiquetas["[FOCO]"],
      areas: etiquetas["[ÁREA]"],
      reacciones: etiquetas["[REACCIÓN]"],
      cargas: etiquetas["[CARGA]"],
      muertes: etiquetas["[MUERTE]"],
      etiquetas,
    };
  }

  function nombre(u) {
    return u && u.pj ? String(u.pj.nombre || u.pj.clase || "unidad") : null;
  }

  function sondarDuelo(res) {
    if (!res || typeof res !== "object") throw new Error("sondas: resultado de duelo inválido");
    const s = sondarLog(res.log || []);
    return {
      ciclos: Number(res.ciclo != null ? res.ciclo : res.ciclos) || 0,
      ganador: res.ganador ? nombre(res.ganador) : null,
      empate: !!res.empate,
      limite: !!res.limite,
      psA: res.a && res.a.ps != null ? Number(res.a.ps) : null,
      psB: res.b && res.b.ps != null ? Number(res.b.ps) : null,
      log: s,
    };
  }

  function crearSonda(opts) {
    const opciones = opts || {};
    const medidas = Object.create(null);
    const eventos = [];
    return {
      medir(nombreMedida, valor) {
        const k = String(nombreMedida);
        (medidas[k] || (medidas[k] = [])).push(Number(valor) || 0);
        return medidas[k].length;
      },
      evento(tipo, datos) {
        eventos.push({ tipo: String(tipo), datos: datos === undefined ? null : datos });
        return eventos.length;
      },
      valores(nombreMedida) { return (medidas[nombreMedida] || []).slice(); },
      eventos() { return eventos.slice(); },
      resumen() {
        const out = {};
        for (const k of Object.keys(medidas)) {
          const v = medidas[k];
          out[k] = {
            n: v.length,
            suma: v.reduce((s, x) => s + x, 0),
            min: v.length ? Math.min.apply(null, v) : null,
            max: v.length ? Math.max.apply(null, v) : null,
          };
        }
        return {
          maxEventos: opciones.maxEventos || 1000,
          medidas: out,
          eventos: eventos.length,
        };
      },
    };
  }

  function validarSonda(s) {
    return !!s && typeof s === "object" && !!s.log && typeof s.log.lineas === "number";
  }

  return { version: 1, ETIQUETAS, contarEtiquetas, sondarLog, sondarDuelo, crearSonda, validarSonda };
});
