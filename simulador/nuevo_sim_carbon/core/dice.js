/* core/dice.js — Tiradas puras sobre un PRNG inyectado.
 *
 * Extraído de motor_carbon.js (Fase 1 del refactor). Ninguna función
 * guarda estado ni conoce reglas: reciben `rng` (`() => [0, 1)`).
 *
 * UMD: `require()` en Node, `globalThis.SOTS_DICE` en contextos `vm`.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SOTS_DICE = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function d6(rng) { return 1 + Math.floor(rng() * 6); }

  function dN(rng, caras) { return 1 + Math.floor(rng() * caras); }

  function tirarDados(rng, n, caras) {
    const out = [];
    for (let i = 0; i < n; i++) out.push(dN(rng, caras));
    return out;
  }

  function sumaDados(rng, n, caras) {
    return tirarDados(rng, n, caras).reduce((s, v) => s + v, 0);
  }

  return { d6, dN, tirarDados, sumaDados };
});
