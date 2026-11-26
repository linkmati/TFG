/* core/rng.js — PRNG puro del simulador Carbono (mulberry32).
 *
 * Extraído de motor_carbon.js (Fase 1 del refactor). No mantiene estado:
 * `crearRng(semilla)` devuelve una función `() => [0, 1)`. El motor es
 * dueño de su estado (`let RNG = Math.random;`), lo que preserva el
 * contrato de `semilla(s)` y `d6()` de la fachada.
 *
 * UMD: funciona con `require()` (Node), en contextos `vm` donde el archivo
 * se evalúa como script (expone `globalThis.SOTS_RNG`) y en navegador.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SOTS_RNG = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function crearRng(semilla) { return mulberry32(semilla | 0); }

  return { mulberry32, crearRng };
});
