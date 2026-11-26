/* transcripts/instrumentacion.js — instrumentación no invasiva (Fase 6).
 *
 * Envuelve funciones del motor para contar llamadas y errores sin alterar
 * argumentos, `this` ni valores de retorno. No mide tiempos ni usa RNG: el
 * resumen es determinista y no debe cambiar ningún transcript.
 *
 * UMD: require() / globalThis.SOTS_TRANSCRIPTS_INSTRUMENTACION.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TRANSCRIPTS_INSTRUMENTACION = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function crearInstrumentacion(opts) {
    const opciones = opts || {};
    let activa = opciones.activa !== false;
    let llamadas = 0;
    let errores = 0;
    const porFuncion = Object.create(null);
    const eventos = [];

    function registrar(nombre, tipo, extra) {
      if (!activa) return;
      const e = { nombre, tipo };
      if (extra !== undefined) e.detalle = String(extra);
      eventos.push(e);
      if (eventos.length > (opciones.maxEventos || 5000)) eventos.shift();
    }

    function envolver(api, nombres) {
      if (!api || typeof api !== "object") throw new Error("instrumentacion: api inválida");
      const lista = nombres || Object.keys(api).filter(k => typeof api[k] === "function");
      const salida = Object.assign({}, api);
      for (const nombre of lista) {
        const fn = api[nombre];
        if (typeof fn !== "function") continue;
        salida[nombre] = function () {
          if (!activa) return fn.apply(this, arguments);
          llamadas++;
          porFuncion[nombre] = (porFuncion[nombre] || 0) + 1;
          try {
            return fn.apply(this, arguments);
          } catch (e) {
            errores++;
            registrar(nombre, "error", e && e.message);
            throw e;
          }
        };
      }
      return salida;
    }

    return {
      envolver,
      activar() { activa = true; },
      desactivar() { activa = false; },
      estaActiva() { return activa; },
      eventos() { return eventos.slice(); },
      resumen() {
        return {
          activa,
          llamadas,
          errores,
          funciones: Object.keys(porFuncion).length,
          porFuncion: JSON.parse(JSON.stringify(porFuncion)),
        };
      },
      reiniciar() {
        llamadas = 0;
        errores = 0;
        for (const k of Object.keys(porFuncion)) delete porFuncion[k];
        eventos.length = 0;
        return true;
      },
    };
  }

  return { version: 1, crearInstrumentacion };
});
