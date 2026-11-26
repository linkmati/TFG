/* az/metricas_calibracion.js — métricas de calibración AZ* (Fase 7).
 *
 * Implementa las métricas congeladas en docs/05_AZstar_Spec_Freeze.md §5:
 *   · Brier  = mean((p - y)^2)
 *   · ECE    = error de calibración esperado, 10 bins de igual masa
 *   · MAE    = mean(|AZ*_estimado - AZ_real|), en niveles de Ánima
 *   · banda  = banda de fiabilidad por bin (Wilson 95%) + umbrales de freeze
 *
 * Entradas flexibles: pares [p, y], objetos {p, y} / {prob, exito} /
 * {probabilidad, resultado} / {yhat, y}, o dos arrays (probabilidades, y).
 *
 * UMD sin efectos secundarios: require() / globalThis.SOTS_AZ_METRICAS.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_AZ_METRICAS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const BANDA_ACEPTACION = Object.freeze({
    brier: 0.20,
    ece: 0.05,
    mae: 1.0,
    monotonia: 0.01,
  });

  function num(v, def) {
    const n = Number(v);
    return Number.isFinite(n) ? n : (def == null ? NaN : def);
  }

  function esListaEscalar(x) {
    return Array.isArray(x) && (x.length === 0
      || typeof x[0] === "number" || typeof x[0] === "boolean");
  }

  function esObjetoPar(x) {
    return !!(x && typeof x === "object" && !Array.isArray(x)
      && (x.p != null || x.prob != null || x.probabilidad != null
        || x.yhat != null || x.pred != null || x.prediccion != null
        || x.confianza != null || x.estimado != null));
  }

  function tomarP(obj) {
    if (!obj || typeof obj !== "object") return NaN;
    const claves = ["p", "prob", "probabilidad", "yhat", "pred", "prediccion", "confianza"];
    for (let i = 0; i < claves.length; i++) {
      if (obj[claves[i]] != null) return num(obj[claves[i]]);
    }
    return NaN;
  }

  function tomarY(obj) {
    if (!obj || typeof obj !== "object") return NaN;
    const claves = ["y", "exito", "resultado", "real", "observado", "target"];
    for (let i = 0; i < claves.length; i++) {
      if (obj[claves[i]] != null) {
        const v = obj[claves[i]];
        if (typeof v === "boolean") return v ? 1 : 0;
        return num(v);
      }
    }
    return NaN;
  }

  // Devuelve { pares:[{p,y}], descartados, n }.
  function normalizarPares(a, b) {
    let bruto = [];
    if (b !== undefined && b !== null) {
      // Forma (probabilidades, resultados): escalares o dos listas.
      const ps = Array.isArray(a) ? a : [a];
      const ys = Array.isArray(b) ? b : [b];
      const n = Math.min(ps.length, ys.length);
      for (let i = 0; i < n; i++) bruto.push([ps[i], ys[i]]);
    } else if (a && typeof a === "object" && !Array.isArray(a) && Array.isArray(a.pares)) {
      bruto = a.pares;
    } else if (Array.isArray(a)) {
      bruto = a;
    } else if (esObjetoPar(a)) {
      bruto = [a];
    } else {
      throw new Error("metricas_calibracion: pares no reconocidos");
    }

    const pares = [];
    let descartados = 0;
    bruto.forEach(function (item) {
      let p, y;
      if (Array.isArray(item)) {
        p = num(item[0]);
        y = item[1] === true ? 1 : item[1] === false ? 0 : num(item[1]);
      } else {
        p = tomarP(item);
        y = tomarY(item);
      }
      if (!Number.isFinite(p) || !Number.isFinite(y)) {
        descartados++;
        return;
      }
      pares.push({ p: Math.max(0, Math.min(1, p)), y: y ? 1 : 0 });
    });
    return { pares: pares, descartados: descartados, n: pares.length };
  }

  function brier(a, b) {
    const pares = normalizarPares(a, b).pares;
    if (!pares.length) return 0;
    let s = 0;
    for (const q of pares) {
      const d = q.p - q.y;
      s += d * d;
    }
    return s / pares.length;
  }

  // Bins de igual masa con empates agrupados: un run de p idéntico nunca se
  // parte entre bins (si no, p=0.5 con 50 aciertos/50 fallos parecería
  // descalibrado). El objetivo de masa se redondea al final del run.
  function binsIgualMasa(pares, k) {
    const n = pares.length;
    if (!n) return [];
    const nBins = Math.max(1, Math.min(Math.floor(k || 10), n));
    const objetivo = n / nBins;
    const orden = pares.slice().sort(function (x, y) { return x.p - y.p; });
    const out = [];
    let i = 0;
    let tramo = [];
    function emitir() {
      if (!tramo.length) return;
      let sp = 0, sy = 0;
      for (const q of tramo) { sp += q.p; sy += q.y; }
      out.push({
        indice: out.length,
        n: tramo.length,
        confianza: sp / tramo.length,
        observado: sy / tramo.length,
        brecha: Math.abs(sp / tramo.length - sy / tramo.length),
        pMin: tramo[0].p,
        pMax: tramo[tramo.length - 1].p,
      });
      tramo = [];
    }
    while (i < n) {
      let j = i + 1;
      while (j < n && orden[j].p === orden[i].p) j++;
      for (let x = i; x < j; x++) tramo.push(orden[x]);
      i = j;
      // Sólo se cierra un bin si ya hay masa suficiente y quedan bins por
      // formar; el último tramo absorbe el resto.
      if (tramo.length >= objetivo && out.length < nBins - 1) emitir();
    }
    emitir();
    return out;
  }

  function eceDetalle(a, b, opciones) {
    let opts = opciones;
    let bEntrada = b;
    if (b && typeof b === "object" && !Array.isArray(b) && b.p == null) {
      opts = b;
      bEntrada = undefined;
    } else if (typeof b === "number" && opciones === undefined
      && Array.isArray(a) && (a.length === 0 || Array.isArray(a[0]) || (a[0] && typeof a[0] === "object"))) {
      // ece(pares, 10) → 10 bins.
      opts = { bins: b };
      bEntrada = undefined;
    }
    const pares = normalizarPares(a, bEntrada).pares;
    const bins = binsIgualMasa(pares, (opts && opts.bins) || 10);
    let ece = 0;
    for (const bin of bins) ece += (bin.n / (pares.length || 1)) * bin.brecha;
    return { valor: ece, bins: bins, n: pares.length };
  }

  function ece(a, b, opciones) {
    return eceDetalle(a, b, opciones).valor;
  }

  // MAE en niveles AZ*/Ánima: no normaliza a [0,1].
  function mae(a, b) {
    const pares = [];
    if (b !== undefined && b !== null) {
      const xs = Array.isArray(a) ? a : [a];
      const ys = Array.isArray(b) ? b : [b];
      const n = Math.min(xs.length, ys.length);
      for (let i = 0; i < n; i++) pares.push([num(xs[i]), num(ys[i])]);
    } else if (a && typeof a === "object" && !Array.isArray(a) && a.estimados && a.reales) {
      const n = Math.min(a.estimados.length, a.reales.length);
      for (let i = 0; i < n; i++) pares.push([num(a.estimados[i]), num(a.reales[i])]);
    } else if (Array.isArray(a)) {
      a.forEach(function (item) {
        if (Array.isArray(item)) pares.push([num(item[0]), num(item[1])]);
        else if (item && typeof item === "object") {
          const est = item.estimado != null ? item.estimado : (item.p != null ? item.p : item.zStar);
          const real = item.real != null ? item.real : (item.y != null ? item.y : item.az);
          pares.push([num(est), num(real)]);
        }
      });
    }
    let s = 0, n = 0;
    for (const q of pares) {
      if (!Number.isFinite(q[0]) || !Number.isFinite(q[1])) continue;
      s += Math.abs(q[0] - q[1]);
      n++;
    }
    return n ? s / n : 0;
  }

  function wilson(aciertos, n, z) {
    if (!n) return { inferior: 0, superior: 1, centro: 0 };
    const za = z == null ? 1.959963984540054 : Math.abs(z);
    const p = aciertos / n;
    const den = 1 + (za * za) / n;
    const centro = (p + (za * za) / (2 * n)) / den;
    const margen = (za * Math.sqrt((p * (1 - p)) / n + (za * za) / (4 * n * n))) / den;
    return {
      inferior: Math.max(0, centro - margen),
      superior: Math.min(1, centro + margen),
      centro: centro,
    };
  }

  // Banda de fiabilidad: bins de igual masa con IC Wilson y umbrales freeze.
  // opciones: { bins=10, confianza=0.95, tolerancia=BANDA_ACEPTACION.ece,
  //             az:{estimados,reales} | mae:<valor> }
  function banda(a, b, opciones) {
    let opts = opciones;
    let bEntrada = b;
    if (b && typeof b === "object" && !Array.isArray(b) && b.p == null) {
      opts = b;
      bEntrada = undefined;
    } else if (typeof b === "number" && opciones === undefined
      && Array.isArray(a) && (a.length === 0 || Array.isArray(a[0]) || (a[0] && typeof a[0] === "object"))) {
      opts = { bins: b };
      bEntrada = undefined;
    }
    const o = opts || {};
    const normal = normalizarPares(a, bEntrada);
    const pares = normal.pares;
    const bins = binsIgualMasa(pares, o.bins || 10);
    const z = o.confianza === 0.99 ? 2.5758293035489004
      : o.confianza === 0.90 ? 1.6448536269514722
        : 1.959963984540054;
    const tolerancia = o.tolerancia != null ? num(o.tolerancia, BANDA_ACEPTACION.ece) : BANDA_ACEPTACION.ece;
    const detalle = bins.map(function (bin) {
      const ic = wilson(Math.round(bin.observado * bin.n), bin.n, z);
      return Object.assign({}, bin, {
        inferior: ic.inferior,
        superior: ic.superior,
        dentroWilson: bin.confianza >= ic.inferior && bin.confianza <= ic.superior,
        dentroTolerancia: bin.brecha <= tolerancia,
      });
    });
    const brierV = brier(pares);
    const eceV = eceDetalle(pares, { bins: o.bins || 10 }).valor;
    let maeV = null;
    if (o.mae != null) maeV = num(o.mae);
    else if (o.az && o.az.estimados && o.az.reales) maeV = mae(o.az.estimados, o.az.reales);
    const aceptacion = {
      brier: { valor: brierV, umbral: BANDA_ACEPTACION.brier, ok: brierV <= BANDA_ACEPTACION.brier },
      ece: { valor: eceV, umbral: BANDA_ACEPTACION.ece, ok: eceV <= BANDA_ACEPTACION.ece },
      mae: maeV == null ? null : { valor: maeV, umbral: BANDA_ACEPTACION.mae, ok: maeV <= BANDA_ACEPTACION.mae },
    };
    // `ok` describe la BANDA (masa/tolerancia), no el freeze global: Brier y
    // ECE quedan en `aceptacion` para que un predictor constante perfectamente
    // calibrado (ECE 0, Brier 0.25) no se confunda con una banda rota.
    const ok = pares.length > 0
      && detalle.every(function (x) { return x.dentroTolerancia; });
    return {
      bins: detalle,
      n: pares.length,
      descartados: normal.descartados,
      tolerancia: tolerancia,
      confianza: o.confianza || 0.95,
      brier: brierV,
      ece: eceV,
      mae: maeV,
      aceptacion: aceptacion,
      ok: ok,
    };
  }

  function resumen(a, b, opciones) {
    const bandaV = banda(a, b, opciones);
    return {
      n: bandaV.n,
      descartados: bandaV.descartados,
      brier: bandaV.brier,
      ece: bandaV.ece,
      mae: bandaV.mae,
      banda: bandaV,
      aceptacion: bandaV.aceptacion,
      ok: bandaV.ok && bandaV.aceptacion.brier.ok && bandaV.aceptacion.ece.ok
        && (bandaV.aceptacion.mae == null || bandaV.aceptacion.mae.ok),
    };
  }

  return {
    version: 1,
    BANDA_ACEPTACION: BANDA_ACEPTACION,
    normalizarPares: normalizarPares,
    binsIgualMasa: binsIgualMasa,
    brier: brier,
    ece: ece,
    eceDetalle: eceDetalle,
    mae: mae,
    wilson: wilson,
    banda: banda,
    resumen: resumen,
  };
});
