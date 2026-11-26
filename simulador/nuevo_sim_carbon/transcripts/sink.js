/* transcripts/sink.js — Utilidades puras de reporte y firma de archivos.
 *
 * Extraído de auditar_9.js y de los generar_transcripts_*.js (Fase 1 del
 * refactor). `firmaArchivo` resuelve `fs`/`crypto` de forma perezosa para
 * que el módulo también pueda cargarse en un contexto `vm` sin `require`.
 *
 * UMD: `require()` en Node, `globalThis.SOTS_SINK` en contextos `vm`.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SOTS_SINK = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function pct(n, d) { return d ? (100 * n / d).toFixed(1) + "%" : "—"; }

  function media(arr) { return arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0; }

  function clonar(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }

  // Fase 6: utilidades de reporte compartidas por los generadores. Son puras
  // y deterministas (no leen relojes, RNG ni estado global).
  function contar(arr, fn) {
    const out = Object.create(null);
    for (const v of arr || []) {
      const k = String(fn ? fn(v) : v);
      out[k] = (out[k] || 0) + 1;
    }
    return out;
  }

  function sumar(arr, fn) {
    return (arr || []).reduce((s, v) => s + (fn ? Number(fn(v)) || 0 : Number(v) || 0), 0);
  }

  function ordenar(arr, fn) {
    return (arr || []).slice().sort(fn || ((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
  }

  function agrupar(arr, fn) {
    const out = Object.create(null);
    for (const v of arr || []) {
      const k = String(fn(v));
      (out[k] || (out[k] = [])).push(v);
    }
    return out;
  }

  function formatearTabla(cabeceras, filas) {
    const H = (cabeceras || []).map(String);
    const F = (filas || []).map(f => (f || []).map(v => String(v)));
    return ["| " + H.join(" | ") + " |",
      "| " + H.map(() => "---").join(" | ") + " |"]
      .concat(F.map(f => "| " + f.join(" | ") + " |"))
      .join("\n");
  }

  // Colector de eventos de reporte: mismo contrato que usan instrumentación
  // y sondas, sin acoplarse a un generador concreto.
  function crearColector() {
    let eventos = [];
    return {
      anotar(tipo, datos) { eventos.push({ tipo, datos: datos === undefined ? null : datos }); return eventos.length; },
      lista() { return eventos.slice(); },
      contar() { return contar(eventos, e => e.tipo); },
      limpiar() { const n = eventos.length; eventos = []; return n; },
      tamano() { return eventos.length; },
      resumen() {
        const porTipo = contar(eventos, e => e.tipo);
        return { total: eventos.length, porTipo: clonar(porTipo) };
      },
    };
  }

  // Firma corta y estable de un archivo: sha256 → 16 hex + "…".
  // `baseDir` permite resolver rutas relativas sin depender del cwd.
  function firmaArchivo(archivo, baseDir) {
    const fs = require("fs");
    const crypto = require("crypto");
    const path = require("path");
    const ruta = baseDir ? path.join(baseDir, archivo) : archivo;
    const h = crypto.createHash("sha256").update(fs.readFileSync(ruta)).digest("hex");
    return h.slice(0, 16) + "…";
  }

  return { pct, media, clonar, firmaArchivo, contar, sumar, ordenar, agrupar, formatearTabla, crearColector };
});
