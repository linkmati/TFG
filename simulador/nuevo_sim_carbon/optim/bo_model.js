/* optim/bo_model.js — Wave 7.2 · BO-TPE acotado sobre 12 variables.
 *
 * Modelo compartido por `eval_worker.js` (Node) y las pruebas:
 *   · SPEC: 12 variables congeladas de la ola, con tipo, cotas y default.
 *   · crearReglasBO(params): crea las reglas Carbono vía
 *     `crearReglasCarbon(REGLAS_DEF, over)` y traduce las variables que el
 *     motor consume directamente (parry_drain, sprint_cost, ag_regen_frac,
 *     expuesto_recupera).
 *   · evaluar(params, {K, seeds}): simula 20 niveles AZ con el motor real,
 *     calcula Brier + ECE (az/metricas_calibracion.js) y MAE/19 entre el z50
 *     del surrogate y el z50 empírico. Añade la penalización de cotas
 *     (>75% en AZ1, <35% en AZ20).
 *
 * Nada de este módulo muta datos congelados ni el RNG global: cada duelo fija
 * su semilla en `simularDuelo` y las unidades se clonan desde plantillas
 * prístinas.
 */
"use strict";

const REGLAS = require("../systems/sots/datos/reglas.js");
const ADAPTER = require("../systems/sots/ttrpg_adapter.js");
const METRICAS = require("../az/metricas_calibracion.js");

const VERSION = "7.2.0";

// Las 12 variables, en el orden exacto del Spec Freeze W7.2.
const NOMBRES = Object.freeze([
  "rs_per_point",
  "parry_drain",
  "sprint_cost",
  "ag_regen_frac",
  "tau_std",
  "expuesto_recupera",
  "ag_first_share",
  "relu",
  "des_bonus",
  "pen_t3",
  "rc_surv_weight",
  "boss_hp_mult",
]);

const SPEC = Object.freeze({
  rs_per_point: Object.freeze({ tipo: "float", min: 0.6, max: 1.4, def: 1.0, unidad: "×RS de la amenaza" }),
  parry_drain: Object.freeze({ tipo: "float", min: 0, max: 40, def: 20, unidad: "AG por defensa" }),
  sprint_cost: Object.freeze({ tipo: "float", min: 10, max: 70, def: 40, unidad: "AG por sprint" }),
  ag_regen_frac: Object.freeze({ tipo: "float", min: 0.04, max: 0.2, def: 0.1, unidad: "fracción de AG" }),
  tau_std: Object.freeze({ tipo: "float", min: 0.05, max: 0.5, def: 0.22, unidad: "ancho del surrogate" }),
  expuesto_recupera: Object.freeze({ tipo: "bool", min: 0, max: 1, def: 1, unidad: "0/1" }),
  ag_first_share: Object.freeze({ tipo: "float", min: 0.4, max: 1.0, def: 1.0, unidad: "fracción de AG inicial" }),
  relu: Object.freeze({ tipo: "float", min: 0.2, max: 2.0, def: 1.0, unidad: "ganancia positiva" }),
  des_bonus: Object.freeze({ tipo: "int", min: -2, max: 3, def: 0, unidad: "TEC de defensa AZ" }),
  pen_t3: Object.freeze({ tipo: "float", min: 0, max: 0.4, def: 0, unidad: "fracción de daño AZ" }),
  rc_surv_weight: Object.freeze({ tipo: "float", min: 0.5, max: 1.5, def: 1.0, unidad: "×RC de la amenaza" }),
  boss_hp_mult: Object.freeze({ tipo: "float", min: 0.7, max: 1.4, def: 1.0, unidad: "×PS de la amenaza" }),
});

const LAMBDA_COTAS = 1.0;
const COTA_BAJA = 0.75;  // AZ1 debe superar 75% de victorias
const COTA_ALTA = 0.35;  // AZ20 debe quedar por debajo de 35%

const Z_MIN = 1;
const Z_MAX = 20;
const ZS = Z_MAX - Z_MIN + 1;

function num(v, def) {
  const n = Number(v);
  return Number.isFinite(n) ? n : def;
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function redondear(v, d) {
  const f = Math.pow(10, d == null ? 10 : d);
  return Math.round(v * f) / f;
}

function defaults() {
  const out = {};
  for (const n of NOMBRES) out[n] = SPEC[n].def;
  return out;
}

// Acepta formas parciales y devuelve siempre las 12 variables normalizadas.
function normalizarParams(entrada) {
  const src = entrada || {};
  const out = {};
  for (const n of NOMBRES) {
    const s = SPEC[n];
    let v = num(src[n], s.def);
    v = clamp(v, s.min, s.max);
    if (s.tipo === "int") v = Math.round(v);
    else if (s.tipo === "bool") v = v >= 0.5 ? 1 : 0;
    out[n] = v;
  }
  return out;
}

// Parámetros normalizados [0,1]^12 → valores de la spec (Sobol/TPE).
function desdeUnit(vector) {
  const out = {};
  for (let i = 0; i < NOMBRES.length; i++) {
    const n = NOMBRES[i], s = SPEC[n];
    const u = clamp(num(vector && vector[i], 0), 0, 1);
    let v = s.min + u * (s.max - s.min);
    if (s.tipo === "int") v = Math.round(v);
    else if (s.tipo === "bool") v = u >= 0.5 ? 1 : 0;
    out[n] = clamp(v, s.min, s.max);
  }
  return out;
}

function aUnit(params) {
  const p = normalizarParams(params);
  return NOMBRES.map(function (n) {
    const s = SPEC[n];
    return s.max === s.min ? 0 : clamp((p[n] - s.min) / (s.max - s.min), 0, 1);
  });
}

// Traduce las variables al contrato de `crearReglasCarbon(REGLAS_DEF, over)`.
// Las 12 quedan persistidas en las reglas para trazabilidad del worker.
function overridesMotor(params) {
  const p = normalizarParams(params);
  const over = {};
  for (const n of NOMBRES) over[n] = p[n];
  over.agPorDefensa = Math.round(p.parry_drain);
  over.costeSprint = Math.round(p.sprint_cost);
  over.recuperacionPct = Math.max(1, Math.round(p.ag_regen_frac * 100));
  over.expuestoRecuperaAlGolpear = p.expuesto_recupera === 1;
  return over;
}

function crearReglasBO(params) {
  // Cambio W7.2: crearReglasCarbon acepta un segundo argumento `over`.
  return REGLAS.crearReglasCarbon(REGLAS.REGLAS_DEF, overridesMotor(params));
}

// Surrogate de AZ*: nivel donde el modelo cruza p=0.5. Los signos reflejan la
// física (más PS/RS/RC/defensa AZ ⇒ z50 baja; más AG/regeneración PJ ⇒ sube).
function modeloZ50(params) {
  const p = normalizarParams(params);
  const z = 10
    - 6.0 * (p.boss_hp_mult - 1.0)
    - 5.0 * (p.rs_per_point - 1.0)
    - 3.0 * (p.rc_surv_weight - 1.0)
    - 1.5 * p.des_bonus
    + 4.0 * p.pen_t3
    + 4.0 * (p.ag_first_share - 1.0)
    + 10.0 * (p.ag_regen_frac - 0.10)
    - 1.0 * (p.parry_drain - 20) / 20
    - 0.8 * (p.sprint_cost - 40) / 30;
  return clamp(z, Z_MIN, Z_MAX);
}

// Enlace asimétrico: ReLU sobre la diferencia de dificultad. `relu` acelera
// la caída cuando la amenaza es más dura; `tau_std` controla la temperatura.
function modeloP(z, params) {
  const p = normalizarParams(params);
  const d = modeloZ50(p) - z;
  const latent = (d >= 0 ? p.relu * d : d) / (19 * p.tau_std);
  return 1 / (1 + Math.exp(-clamp(latent, -40, 40)));
}

// Cruce empírico de 0.5 por interpolación lineal; 1/20 si no cruza.
function cruce50(ws) {
  const n = ws.length;
  if (!n) return 10;
  for (let i = 0; i < n - 1; i++) {
    const a = ws[i], b = ws[i + 1];
    if (a !== b && (a - 0.5) * (b - 0.5) <= 0) {
      return (i + 1) + (0.5 - a) / (b - a);
    }
  }
  return ws[0] > 0.5 ? n : 1;
}

function clonarUnidad(u) {
  return JSON.parse(JSON.stringify(u));
}

function plantillaPJ(p, reglas) {
  const u = ADAPTER.crearPJNivel(20, { clase: "cazador", reglas: reglas });
  u.est.ag = Math.max(0, Math.round(u.d.agMax * p.ag_first_share));
  return u;
}

function unidadAZ(z, p, reglas) {
  const fila = ADAPTER.AZ20[z - 1];
  return ADAPTER.crearAmenazaNativa(z, {
    reglas: reglas,
    ps: Math.round(fila.ps * p.boss_hp_mult),
    rs: Math.round(fila.rs * p.rs_per_point),
    tec: fila.des + p.des_bonus,
    dano: fila.dano * (1 - p.pen_t3),
    rcTurno: fila.rc * p.rc_surv_weight,
  });
}

function partirK(K) {
  const total = Math.max(ZS, Math.floor(num(K, 2000)));
  const base = Math.floor(total / ZS);
  const resto = total - base * ZS;
  const out = [];
  for (let z = Z_MIN; z <= Z_MAX; z++) {
    out.push({ z: z, n: base + (z - Z_MIN < resto ? 1 : 0) });
  }
  return out;
}

/**
 * Evalúa un candidato con el motor real.
 * @param {object} params 12 variables (parciales admitidas).
 * @param {object} [opciones] {K, seeds}
 * @returns {object} métricas + pérdida W7.2.
 */
function evaluar(params, opciones) {
  const o = opciones || {};
  const p = normalizarParams(params);
  const seeds = (Array.isArray(o.seeds) && o.seeds.length ? o.seeds : [42])
    .map(function (s) { return Math.floor(num(s, 42)); });
  const K = Math.max(ZS, Math.floor(num(o.K, 2000)));
  // K es el total; se reparte entre semillas y luego entre los 20 niveles.
  const porSemilla = Math.max(ZS, Math.floor(K / seeds.length));
  const plan = partirK(porSemilla);
  const reglas = crearReglasBO(p);

  const ws = new Array(ZS).fill(0);
  const ns = new Array(ZS).fill(0);
  const pares = [];
  let sims = 0;

  for (const seed of seeds) {
    for (const tramo of plan) {
      const z = tramo.z;
      const uA = plantillaPJ(p, reglas);
      const uB = unidadAZ(z, p, reglas);
      const pA = clonarUnidad(uA), pB = clonarUnidad(uB);
      const res = ADAPTER.simularDuelo(uA, uB, {
        n: tramo.n,
        semilla: seed,
        reglas: reglas,
        clonar: function (u) {
          return clonarUnidad(u === uA ? pA : pB);
        },
      });
      const n = res.n;
      const victorias = res.victoriasA;
      ws[z - Z_MIN] += victorias;
      ns[z - Z_MIN] += n;
      sims += n;
      const pz = modeloP(z, p);
      for (let i = 0; i < victorias; i++) pares.push([pz, 1]);
      for (let i = victorias; i < n; i++) pares.push([pz, 0]);
    }
  }

  const series = ws.map(function (v, i) {
    const n = ns[i];
    return { z: i + Z_MIN, n: n, victorias: v, winrate: n ? v / n : 0 };
  });
  const w1 = series[0].winrate;
  const w20 = series[ZS - 1].winrate;
  const brier = METRICAS.brier(pares);
  const ece = METRICAS.ece(pares);
  const z50Modelo = modeloZ50(p);
  const z50Empirico = cruce50(series.map(function (s) { return s.winrate; }));
  const mae = Math.abs(z50Modelo - z50Empirico);
  const maeNorm = mae / 19;
  const penalBaja = Math.max(0, COTA_BAJA - w1);
  const penalAlta = Math.max(0, w20 - COTA_ALTA);
  const penalCotas = penalBaja + penalAlta;
  const loss = (brier + ece + maeNorm) / 3 + LAMBDA_COTAS * penalCotas;

  return {
    version: VERSION,
    params: p,
    K: K,
    seeds: seeds,
    sims: sims,
    plan: plan.map(function (t) { return { z: t.z, n: t.n }; }),
    brier: redondear(brier),
    ece: redondear(ece),
    mae: redondear(mae),
    maeNorm: redondear(maeNorm),
    z50Modelo: redondear(z50Modelo, 6),
    z50Empirico: redondear(z50Empirico, 6),
    winrateZ1: redondear(w1),
    winrateZ10: redondear(series[9].winrate),
    winrateZ20: redondear(w20),
    cotas: {
      baja: COTA_BAJA,
      alta: COTA_ALTA,
      lambda: LAMBDA_COTAS,
      penalBaja: redondear(penalBaja),
      penalAlta: redondear(penalAlta),
      penal: redondear(penalCotas),
      cumple: penalCotas === 0,
    },
    loss: redondear(loss),
    series: series.map(function (s) {
      return { z: s.z, n: s.n, winrate: redondear(s.winrate) };
    }),
  };
}

module.exports = Object.freeze({
  VERSION: VERSION,
  NOMBRES: NOMBRES,
  SPEC: SPEC,
  LAMBDA_COTAS: LAMBDA_COTAS,
  COTA_BAJA: COTA_BAJA,
  COTA_ALTA: COTA_ALTA,
  Z_MIN: Z_MIN,
  Z_MAX: Z_MAX,
  defaults: defaults,
  normalizarParams: normalizarParams,
  desdeUnit: desdeUnit,
  aUnit: aUnit,
  overridesMotor: overridesMotor,
  crearReglasBO: crearReglasBO,
  modeloZ50: modeloZ50,
  modeloP: modeloP,
  cruce50: cruce50,
  evaluar: evaluar,
});
