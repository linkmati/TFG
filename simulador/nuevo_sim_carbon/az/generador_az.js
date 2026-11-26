/* az/generador_az.js — estimador AZ* y generador de tabla isotónica (Fase 7).
 *
 * Implementa la especificación congelada docs/05_AZstar_Spec_Freeze.md §1:
 *   · AZ*(x) es el z continuo con P(Victoria_PJ | x, z) = p_target;
 *   · bisección de 30 iteraciones sobre [1, 20], parada anticipada 1e-4;
 *   · números aleatorios comunes: la MISMA semilla/base se usa para todos los z,
 *     de modo que el ruido Monte Carlo no rompa la monotonía.
 *
 * `generarTablaAZ` convierte una lista de estimaciones en una tabla AZ1-20
 * monótona mediante regresión isotónica (PAVA, pool adjacent violators).
 *
 * No custodia el motor: recibe `simular(z, contexto)` o `estimar(az, contexto)`
 * inyectados. UMD: require() / globalThis.SOTS_AZ_GENERADOR.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_AZ_GENERADOR = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const P_TARGET_DEF = 0.50;
  const Z_MIN_DEF = 1;
  const Z_MAX_DEF = 20;
  const ITERACIONES_DEF = 30;
  const TOLERANCIA_DEF = 1e-4;

  function num(v, def) {
    const n = Number(v);
    return Number.isFinite(n) ? n : (def == null ? 0 : def);
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // Acepta número, {winrate|p|prob|probabilidad}, {victorias,partidas},
  // {victoria:bool} o una lista de resultados.
  function tasaVictoria(valor) {
    if (typeof valor === "number") return valor;
    if (typeof valor === "boolean") return valor ? 1 : 0;
    if (Array.isArray(valor)) {
      if (!valor.length) return NaN;
      let s = 0;
      for (const v of valor) {
        const x = tasaVictoria(v);
        if (!Number.isFinite(x)) return NaN;
        s += x;
      }
      return s / valor.length;
    }
    if (valor && typeof valor === "object") {
      const directas = ["winrate", "p", "prob", "probabilidad", "tasa"];
      for (const k of directas) {
        if (valor[k] != null) {
          const v = num(valor[k], NaN);
          if (Number.isFinite(v)) return v;
        }
      }
      if (valor.victorias != null || valor.victoria != null) {
        const victorias = num(valor.victorias != null ? valor.victorias : valor.victoria);
        const partidas = num(valor.partidas != null ? valor.partidas
          : (valor.n != null ? valor.n : (valor.total != null ? valor.total : 1)), 1);
        return partidas > 0 ? victorias / partidas : NaN;
      }
      if (Array.isArray(valor.resultados)) return tasaVictoria(valor.resultados);
    }
    return NaN;
  }

  function prepararSemillas(o) {
    const n = Math.max(1, Math.floor(num(o.n != null ? o.n : o.partidas, 1)));
    const base = Math.floor(num(o.semilla != null ? o.semilla : o.seed, 42));
    const semillas = [];
    for (let i = 0; i < n; i++) semillas.push(base + i);
    return { base: base, n: n, semillas: semillas };
  }

  // ── Estimador AZ* ──────────────────────────────────────────────────────
  function estimarAZStar(opciones) {
    const o = opciones || {};
    const simular = o.simular || o.probabilidad || o.evaluar;
    if (typeof simular !== "function") {
      throw new Error("estimarAZStar: falta opciones.simular(z, contexto)");
    }
    const pTarget = clamp(num(o.pTarget != null ? o.pTarget : o.objetivo, P_TARGET_DEF), 0, 1);
    const zMin = num(o.zMin, Z_MIN_DEF);
    const zMax = num(o.zMax, Z_MAX_DEF);
    if (!(zMax > zMin)) throw new Error("estimarAZStar: zMax debe ser > zMin");
    const iteracionesMax = Math.max(1, Math.floor(num(o.iteraciones, ITERACIONES_DEF)));
    const tolerancia = Math.max(0, num(o.tolerancia, TOLERANCIA_DEF));
    const crn = prepararSemillas(o);
    const historial = [];
    const cache = new Map();

    function contexto(z) {
      return {
        z: z,
        pTarget: pTarget,
        semilla: crn.base,
        semillas: crn.semillas,
        n: crn.n,
        crn: true,
      };
    }

    function g(z) {
      const clave = z.toFixed(12);
      if (cache.has(clave)) return cache.get(clave);
      const p = tasaVictoria(simular(z, contexto(z)));
      if (!Number.isFinite(p)) {
        throw new Error("estimarAZStar: simular devolvió una tasa no numérica en z=" + z);
      }
      const valor = clamp(p, 0, 1) - pTarget;
      cache.set(clave, valor);
      historial.push({ z: z, p: clamp(p, 0, 1), g: valor });
      return valor;
    }

    function resultado(zStar, motivo, iteraciones) {
      const orden = historial.slice().sort(function (a, b) { return a.z - b.z; });
      let violaciones = 0;
      for (let i = 1; i < orden.length; i++) {
        if (orden[i].p < orden[i - 1].p - 1e-12) violaciones++;
      }
      // Reutiliza la evaluación cacheada: no consume una simulación extra.
      const gStar = g(zStar);
      const p = clamp(gStar + pTarget, 0, 1);
      return {
        zStar: zStar,
        pTarget: pTarget,
        p: p,
        g: gStar,
        motivo: motivo,
        iteraciones: iteraciones,
        iteracionesMax: iteracionesMax,
        evaluaciones: cache.size,
        zMin: zMin,
        zMax: zMax,
        tolerancia: tolerancia,
        historial: historial.slice(),
        monotona: violaciones === 0,
        violacionesMonotonia: violaciones,
        crn: { semilla: crn.base, n: crn.n, semillas: crn.semillas.slice() },
      };
    }

    const gMin = g(zMin);
    if (gMin >= 0) return resultado(zMin, "trivial", 0);
    const gMax = g(zMax);
    if (gMax <= 0) return resultado(zMax, "fuera_de_escala", 0);

    let a = zMin;
    let b = zMax;
    let it = 0;
    while (it < iteracionesMax && (b - a) > tolerancia) {
      const m = (a + b) / 2;
      it++;
      if (g(m) < 0) a = m;
      else b = m;
    }
    return resultado((a + b) / 2, "biseccion", it);
  }

  // ── Regresión isotónica (PAVA) ─────────────────────────────────────────
  // Devuelve valores no decrecientes que minimizan la suma ponderada de
  // cuadrados. `pesos` puede ser número, array o función (i) => peso.
  function isotonica(valores, pesos) {
    const y = (valores || []).map(function (v) { return num(v); });
    const n = y.length;
    if (!n) return { valores: [], bloques: [], violaciones: 0, corregidas: 0 };
    const w = y.map(function (_, i) {
      if (typeof pesos === "function") return Math.max(0, num(pesos(i), 1));
      if (Array.isArray(pesos)) return Math.max(0, num(pesos[i], 1));
      return Math.max(0, num(pesos, 1));
    });
    let violaciones = 0;
    for (let i = 1; i < n; i++) if (y[i] < y[i - 1] - 1e-12) violaciones++;

    const bloques = [];
    for (let i = 0; i < n; i++) {
      bloques.push({ inicio: i, fin: i, sumaW: w[i] || 1e-12, sumaY: y[i] * (w[i] || 1e-12) });
      while (bloques.length > 1) {
        const b = bloques[bloques.length - 1];
        const a = bloques[bloques.length - 2];
        const va = a.sumaY / a.sumaW;
        const vb = b.sumaY / b.sumaW;
        if (va <= vb) break;
        bloques.pop();
        bloques.pop();
        bloques.push({
          inicio: a.inicio, fin: b.fin,
          sumaW: a.sumaW + b.sumaW,
          sumaY: a.sumaY + b.sumaY,
        });
      }
    }
    const salida = new Array(n);
    const resumenBloques = bloques.map(function (b) {
      const valor = b.sumaY / b.sumaW;
      for (let i = b.inicio; i <= b.fin; i++) salida[i] = valor;
      return {
        inicio: b.inicio, fin: b.fin,
        n: b.fin - b.inicio + 1,
        peso: b.sumaW,
        valor: valor,
      };
    });
    let corregidas = 0;
    for (let i = 0; i < n; i++) if (Math.abs(salida[i] - y[i]) > 1e-12) corregidas++;
    return {
      valores: salida,
      bloques: resumenBloques,
      violaciones: violaciones,
      corregidas: corregidas,
    };
  }

  // ── Tabla AZ1-20 ───────────────────────────────────────────────────────
  function normalizarNiveles(o) {
    if (Array.isArray(o.niveles) && o.niveles.length) {
      return o.niveles.map(function (v) { return Math.floor(num(v)); })
        .filter(function (v) { return v >= 1 && v <= 20; });
    }
    const out = [];
    for (let z = 1; z <= 20; z++) out.push(z);
    return out;
  }

  function normalizarEstimaciones(estimaciones, niveles) {
    if (Array.isArray(estimaciones)) {
      return estimaciones.map(function (e, i) {
        if (typeof e === "number") return { az: niveles[i] != null ? niveles[i] : i + 1, zStar: e };
        const o = e || {};
        return {
          az: num(o.az != null ? o.az : (niveles[i] != null ? niveles[i] : i + 1)),
          zStar: num(o.zStar != null ? o.zStar : (o.z != null ? o.z : o.valor)),
          pTarget: o.pTarget != null ? num(o.pTarget) : null,
          estimacion: o,
        };
      });
    }
    if (estimaciones && typeof estimaciones === "object") {
      return Object.keys(estimaciones).map(function (k) {
        const e = estimaciones[k];
        return {
          az: num(k),
          zStar: typeof e === "number" ? e : num(e && (e.zStar != null ? e.zStar : e.z)),
          pTarget: e && e.pTarget != null ? num(e.pTarget) : null,
          estimacion: typeof e === "number" ? { zStar: e } : e,
        };
      });
    }
    return [];
  }

  function generarTablaAZ(opciones) {
    const o = opciones || {};
    const niveles = normalizarNiveles(o);
    let entradas = normalizarEstimaciones(o.estimaciones, niveles);

    if (!entradas.length) {
      if (typeof o.estimar === "function") {
        entradas = niveles.map(function (az, i) {
          const r = o.estimar(az, { az: az, indice: i, pTarget: o.pTarget });
          if (typeof r === "number") return { az: az, zStar: r, estimacion: { zStar: r } };
          const z = r && (r.zStar != null ? r.zStar : r.z);
          return { az: az, zStar: num(z, NaN), estimacion: r };
        });
      } else if (typeof o.simular === "function") {
        entradas = niveles.map(function (az) {
          const est = estimarAZStar(Object.assign({}, o, {
            simular: function (z, ctx) { return o.simular(az, z, ctx); },
          }));
          return { az: az, zStar: est.zStar, pTarget: est.pTarget, estimacion: est };
        });
      } else {
        throw new Error("generarTablaAZ: falta estimaciones, estimar o simular");
      }
    }

    entradas = entradas
      .filter(function (e) { return Number.isFinite(e.zStar) && e.az >= 1 && e.az <= 20; })
      .sort(function (a, b) { return a.az - b.az; });

    const crudos = entradas.map(function (e) { return e.zStar; });
    const pesos = entradas.map(function (e, i) {
      if (typeof o.pesos === "function") return o.pesos(e, i);
      if (Array.isArray(o.pesos)) return o.pesos[i];
      if (e.estimacion && e.estimacion.peso != null) return e.estimacion.peso;
      return 1;
    });
    const iso = o.isotonica === false
      ? { valores: crudos.slice(), bloques: [], violaciones: 0, corregidas: 0 }
      : isotonica(crudos, pesos);

    const entero = o.redondear === true || o.redondear === "entero";
    const decimales = o.redondear != null && o.redondear !== "entero" && o.redondear !== true
      ? Math.max(0, Math.floor(num(o.redondear, 2)))
      : null;

    let violacionesDespues = 0;
    for (let i = 1; i < iso.valores.length; i++) {
      if (iso.valores[i] < iso.valores[i - 1] - 1e-12) violacionesDespues++;
    }

    const filas = entradas.map(function (e, i) {
      let final = clamp(iso.valores[i], 1, 20);
      if (entero) final = clamp(Math.round(final), 1, 20);
      else if (decimales != null) {
        const f = Math.pow(10, decimales);
        final = clamp(Math.round(final * f) / f, 1, 20);
      }
      return {
        az: e.az,
        zStar: e.zStar,
        zStarIsotonico: iso.valores[i],
        zStarFinal: final,
        peso: pesos[i],
        pTarget: e.pTarget != null ? e.pTarget : (o.pTarget != null ? num(o.pTarget) : P_TARGET_DEF),
        estimacion: e.estimacion,
      };
    });

    const pTargets = filas.map(function (f) { return f.pTarget; });
    const pTargetUnico = pTargets.every(function (p) { return Math.abs(p - pTargets[0]) < 1e-12; })
      ? pTargets[0] : null;

    return {
      filas: filas,
      bloques: iso.bloques,
      violaciones: iso.violaciones,
      violacionesDespues: violacionesDespues,
      corregidas: iso.corregidas,
      monotona: violacionesDespues === 0,
      n: filas.length,
      niveles: filas.map(function (f) { return f.az; }),
      pTarget: pTargetUnico,
      isotonica: o.isotonica !== false,
      redondeo: entero ? "entero" : decimales,
    };
  }

  return {
    version: 1,
    P_TARGET_DEF: P_TARGET_DEF,
    ITERACIONES_DEF: ITERACIONES_DEF,
    TOLERANCIA_DEF: TOLERANCIA_DEF,
    tasaVictoria: tasaVictoria,
    estimarAZStar: estimarAZStar,
    isotonica: isotonica,
    generarTablaAZ: generarTablaAZ,
  };
});
