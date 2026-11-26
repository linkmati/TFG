/* systems/_interface.js — contratos de sistema del simulador Carbono (Fase 6).
 *
 * Punto único de verdad para saber qué debe exponer cada subsistema y cómo se
 * valida. No importa ningún subsistema: recibe implementaciones y responde
 * `{ ok, faltan, stub }`. Los adaptadores (systems/sots/adapter.js) y los
 * stubs (systems/adapters/*.adapter.stub.js) se declaran contra estos
 * contratos; test_system_rules.js los verifica.
 *
 * UMD sin efectos secundarios:
 *   require() → module.exports ; vm → globalThis.SOTS_SYSTEM_INTERFACE.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYSTEM_INTERFACE = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const CONTRATOS = Object.freeze({
    motor: Object.freeze({
      descripcion: "Física y reglas del duelo (motor_carbon.js / core/motor_runtime.js).",
      requerido: Object.freeze([
        "crearPJ", "crearUnidad", "resolverAtaque", "aplicarDano",
        "duelo", "semilla", "reglasCarbon",
      ]),
      opcional: Object.freeze(["RT_CARBON", "motorUtil", "simular9Clases"]),
    }),
    sots: Object.freeze({
      descripcion: "Fuente canónica SOTS 0.14 (systems/sots/).",
      requerido: Object.freeze([
        "datos", "clases", "habilidades", "SOTS_FILES", "crearContextoStandalone",
      ]),
      opcional: Object.freeze(["ATRS_CARBON", "ARMA_CARBON", "CLASES_ORDEN"]),
    }),
    transcripts: Object.freeze({
      descripcion: "Reporte, instrumentación y sondas de transcripts/.",
      requerido: Object.freeze([
        "sink", "instrumentacion", "sondas", "duelo1v1", "grupoReportes",
      ]),
      opcional: Object.freeze(["stack"]),
    }),
    grupo: Object.freeze({
      descripcion: "Equipos y batallas de grupo (grupo/).",
      requerido: Object.freeze([
        "crearEquipoPJ", "fichaPJ", "batallaGrupo", "iniciativaGrupo",
      ]),
      opcional: Object.freeze(["agregadoFocus", "tablaAmenazas"]),
    }),
  });

  const NOMBRES = Object.freeze(Object.keys(CONTRATOS));

  function faltantes(nombre, impl) {
    const contrato = CONTRATOS[nombre];
    if (!contrato) return null;
    if (impl == null) return contrato.requerido.slice();
    return contrato.requerido.filter(function (k) {
      return impl[k] == null;
    });
  }

  function validar(nombre, impl) {
    const contrato = CONTRATOS[nombre];
    if (!contrato) {
      return { sistema: nombre, ok: false, stub: false, motivo: "contrato desconocido", faltan: [] };
    }
    if (impl && impl.esStub === true) {
      return {
        sistema: nombre, ok: false, stub: true,
        motivo: String(impl.motivo || "adaptador stub: sin implementación"),
        faltan: [],
      };
    }
    const faltan = faltantes(nombre, impl);
    return {
      sistema: nombre,
      ok: (impl != null) && faltan.length === 0,
      stub: false,
      motivo: impl == null ? "implementación ausente" : (faltan.length ? "faltan claves" : ""),
      faltan: faltan,
    };
  }

  function exigir(nombre, impl) {
    const r = validar(nombre, impl);
    if (!r.ok) {
      throw new Error("SOTS_SYSTEM_INTERFACE: " + nombre + " inválido" +
        (r.motivo ? " (" + r.motivo + ")" : "") +
        (r.faltan.length ? ": " + r.faltan.join(", ") : ""));
    }
    return impl;
  }

  function crearInterface(bindings) {
    const fuentes = bindings || {};
    const resumen = {};
    NOMBRES.forEach(function (n) { resumen[n] = validar(n, fuentes[n]); });
    const api = {
      version: 1,
      nombres: NOMBRES,
      contratos: CONTRATOS,
      obtener: function (n) { return exigir(n, fuentes[n]); },
      validar: function (n, impl) { return validar(n, impl === undefined ? fuentes[n] : impl); },
      resumen: function () { return JSON.parse(JSON.stringify(resumen)); },
      todoValido: function () { return NOMBRES.every(function (n) { return resumen[n].ok; }); },
    };
    return Object.freeze(api);
  }

  // Stub explícito: cumple la forma (métodos que fallan con contexto) y se
  // declara `esStub` para que `validar` nunca lo confunda con implementación.
  function crearStub(nombre, metodos) {
    const contrato = CONTRATOS[nombre];
    if (!contrato) throw new Error("SOTS_SYSTEM_INTERFACE: contrato desconocido: " + nombre);
    const lista = metodos || contrato.requerido;
    const api = {
      sistema: nombre,
      version: 1,
      esStub: true,
      motivo: "adaptador " + nombre + " pendiente de implementación",
      metodos: lista.slice(),
    };
    lista.forEach(function (m) {
      api[m] = function () {
        throw new Error("adaptador " + nombre + " stub: " + m + " no implementado");
      };
    });
    return Object.freeze(api);
  }

  return {
    version: 1,
    CONTRATOS: CONTRATOS,
    NOMBRES: NOMBRES,
    validar: validar,
    exigir: exigir,
    crearInterface: crearInterface,
    crearStub: crearStub,
    faltantes: faltantes,
  };
});
