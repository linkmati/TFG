/* systems/_ttrpg_interface.js — contrato TTRPG del simulador Carbono (Fase 7).
 *
 * Capa universal, independiente del sistema: define la *tupla universal* de
 * un combatiente y el contrato que debe cumplir cualquier adaptador TTRPG
 * (`systems/sots/ttrpg_adapter.js`). No importa SOTS, el motor ni `az/`.
 *
 * Tupla universal (9 números, en este orden):
 *   nivel · ps · ag · rs · rc · ataque · defensa · dano · iniciativa
 *
 * `crearTupla` devuelve un array congelado de 9 números; `tuplaAObjeto` y
 * `objetoATupla` convierten entre la tupla posicional y la forma nombrada.
 *
 * UMD sin efectos secundarios:
 *   require() → module.exports ; vm → globalThis.SOTS_TTRPG_INTERFACE.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TTRPG_INTERFACE = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TUPLA_UNIVERSAL = Object.freeze([
    "nivel", "ps", "ag", "rs", "rc", "ataque", "defensa", "dano", "iniciativa",
  ]);

  const INDICE_TUPLA = Object.freeze(
    TUPLA_UNIVERSAL.reduce(function (acc, clave, i) {
      acc[clave] = i;
      return acc;
    }, {})
  );

  const ETIQUETAS_TUPLA = Object.freeze({
    nivel: "Nivel / z (1-20)",
    ps: "Puntos de Salud máximos",
    ag: "Aguante máximo",
    rs: "Resistencia total",
    rc: "Resonancia máxima",
    ataque: "Pool de ataque",
    defensa: "Pool de defensa",
    dano: "Daño básico por impacto",
    iniciativa: "Pool de iniciativa",
  });

  // Alias aceptados al construir/leer la forma nombrada.
  const ALIAS = Object.freeze({
    nivel: ["nivel", "level", "z", "nivelZ"],
    ps: ["ps", "hp", "psMax", "salud"],
    ag: ["ag", "agMax", "aguante"],
    rs: ["rs", "rsTotal", "resistencia"],
    rc: ["rc", "rcMax", "resonancia"],
    ataque: ["ataque", "atk", "attack"],
    defensa: ["defensa", "def", "defense"],
    dano: ["dano", "daño", "damage", "dmg"],
    iniciativa: ["iniciativa", "ini", "init", "initiative"],
  });

  const CONTRATOS = Object.freeze({
    ttrpg: Object.freeze({
      descripcion: "Adaptador TTRPG (systems/sots/ttrpg_adapter.js).",
      requerido: Object.freeze([
        "crearPJNivel", "crearAmenazaNativa", "Parametrica",
        "simularDuelo", "simularGrupo", "factoresSobol",
      ]),
      opcional: Object.freeze([
        "crearParametrica", "progresion", "tuplaDeUnidad", "resolverCombatiente",
      ]),
    }),
  });

  const NOMBRES = Object.freeze(Object.keys(CONTRATOS));

  function esNumeroFinito(v) {
    return typeof v === "number" && Number.isFinite(v);
  }

  function normalizarNivel(valor, def) {
    const n = Number(valor);
    if (!Number.isFinite(n)) return def == null ? 1 : def;
    return Math.max(1, Math.min(20, Math.round(n)));
  }

  function primerAlias(obj, clave) {
    const lista = ALIAS[clave] || [clave];
    for (let i = 0; i < lista.length; i++) {
      const k = lista[i];
      if (obj && obj[k] != null) return obj[k];
    }
    return undefined;
  }

  function objetoATupla(obj) {
    const o = obj || {};
    return TUPLA_UNIVERSAL.map(function (clave) {
      const v = primerAlias(o, clave);
      return v == null ? (clave === "nivel" ? 1 : 0) : Number(v);
    });
  }

  function tuplaAObjeto(tupla) {
    const out = {};
    TUPLA_UNIVERSAL.forEach(function (clave, i) {
      out[clave] = Array.isArray(tupla) ? tupla[i] : (tupla || {})[clave];
    });
    return out;
  }

  function validarTupla(tupla) {
    const faltan = [];
    const invalidos = [];
    let valores = null;
    if (Array.isArray(tupla)) {
      valores = tupla.slice();
      if (valores.length !== TUPLA_UNIVERSAL.length) {
        faltan.push("longitud=" + TUPLA_UNIVERSAL.length);
      }
    } else if (tupla && typeof tupla === "object") {
      valores = objetoATupla(tupla);
      TUPLA_UNIVERSAL.forEach(function (clave) {
        if (primerAlias(tupla, clave) == null) faltan.push(clave);
      });
    } else {
      return { ok: false, tupla: null, faltan: TUPLA_UNIVERSAL.slice(), invalidos: ["tupla ausente"] };
    }

    TUPLA_UNIVERSAL.forEach(function (clave, i) {
      const v = valores[i];
      if (!esNumeroFinito(v)) {
        invalidos.push(clave + " no numérico");
        return;
      }
      if (clave === "nivel") {
        if (v < 1 || v > 20) invalidos.push("nivel fuera de 1..20");
      } else if (clave === "ps" || clave === "ag" || clave === "rs" || clave === "rc" || clave === "dano") {
        if (v < 0) invalidos.push(clave + " negativo");
      }
    });

    return {
      ok: faltan.length === 0 && invalidos.length === 0,
      tupla: valores,
      faltan: faltan,
      invalidos: invalidos,
    };
  }

  function crearTupla(valores) {
    const base = Array.isArray(valores) ? valores.slice() : objetoATupla(valores);
    while (base.length < TUPLA_UNIVERSAL.length) base.push(base.length === 0 ? 1 : 0);
    base[INDICE_TUPLA.nivel] = normalizarNivel(base[INDICE_TUPLA.nivel], 1);
    TUPLA_UNIVERSAL.forEach(function (clave, i) {
      if (i !== INDICE_TUPLA.nivel) {
        const n = Number(base[i]);
        base[i] = Number.isFinite(n) ? n : 0;
      }
    });
    const r = validarTupla(base);
    if (!r.ok) {
      throw new Error("SOTS_TTRPG_INTERFACE: tupla inválida" +
        (r.faltan.length ? " (faltan: " + r.faltan.join(", ") + ")" : "") +
        (r.invalidos.length ? " (" + r.invalidos.join(", ") + ")" : ""));
    }
    return Object.freeze(base.slice(0, TUPLA_UNIVERSAL.length));
  }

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
        motivo: String(impl.motivo || "adaptador TTRPG stub: sin implementación"),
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
      throw new Error("SOTS_TTRPG_INTERFACE: " + nombre + " inválido" +
        (r.motivo ? " (" + r.motivo + ")" : "") +
        (r.faltan.length ? ": " + r.faltan.join(", ") : ""));
    }
    return impl;
  }

  function crearInterface(bindings) {
    const fuentes = bindings || {};
    const resumen = {};
    NOMBRES.forEach(function (n) { resumen[n] = validar(n, fuentes[n]); });
    return Object.freeze({
      version: 1,
      nombres: NOMBRES,
      contratos: CONTRATOS,
      tuplaUniversal: TUPLA_UNIVERSAL,
      obtener: function (n) { return exigir(n, fuentes[n]); },
      validar: function (n, impl) { return validar(n, impl === undefined ? fuentes[n] : impl); },
      resumen: function () { return JSON.parse(JSON.stringify(resumen)); },
      todoValido: function () { return NOMBRES.every(function (n) { return resumen[n].ok; }); },
    });
  }

  function crearStub(metodos) {
    const lista = metodos || CONTRATOS.ttrpg.requerido;
    const api = {
      sistema: "ttrpg",
      version: 1,
      esStub: true,
      motivo: "adaptador ttrpg pendiente de implementación",
      metodos: lista.slice(),
    };
    lista.forEach(function (m) {
      api[m] = function () {
        throw new Error("adaptador ttrpg stub: " + m + " no implementado");
      };
    });
    return Object.freeze(api);
  }

  return {
    version: 1,
    TUPLA_UNIVERSAL: TUPLA_UNIVERSAL,
    INDICE_TUPLA: INDICE_TUPLA,
    ETIQUETAS_TUPLA: ETIQUETAS_TUPLA,
    ALIAS: ALIAS,
    CONTRATOS: CONTRATOS,
    NOMBRES: NOMBRES,
    normalizarNivel: normalizarNivel,
    validarTupla: validarTupla,
    crearTupla: crearTupla,
    tuplaAObjeto: tuplaAObjeto,
    objetoATupla: objetoATupla,
    faltantes: faltantes,
    validar: validar,
    exigir: exigir,
    crearInterface: crearInterface,
    crearStub: crearStub,
  };
});
