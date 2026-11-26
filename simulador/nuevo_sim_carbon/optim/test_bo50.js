#!/usr/bin/env node
/* optim/test_bo50.js — pruebas de Wave 7.2 (sin motor completo para lo caro).
 *
 * Cubre: spec de 12 variables, puente crearReglasCarbon(over), surrogate,
 * determinismo del evaluador, caché de 50 evals y validación top-3.
 */
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const M = require("./bo_model.js");
const REGLAS = require("../systems/sots/datos/reglas.js");

const DIR = __dirname;
const CACHE_BO = path.join(DIR, "cache_bo50.jsonl");
const CACHE_VAL = path.join(DIR, "cache_bo50_val.jsonl");
const RESULTADO = path.join(DIR, "resultado_bo50.json");

let ok = 0;
const fallas = [];

function check(nombre, fn) {
  try {
    fn();
    ok++;
    console.log("ok   · " + nombre);
  } catch (e) {
    fallas.push(nombre + ": " + (e && e.message ? e.message : e));
    console.log("FALLA· " + nombre + " — " + (e && e.message ? e.message : e));
  }
}

function lineas(ruta) {
  return fs.readFileSync(ruta, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));
}

check("spec: 12 variables en el orden congelado", () => {
  assert.deepStrictEqual(M.NOMBRES, [
    "rs_per_point", "parry_drain", "sprint_cost", "ag_regen_frac", "tau_std",
    "expuesto_recupera", "ag_first_share", "relu", "des_bonus", "pen_t3",
    "rc_surv_weight", "boss_hp_mult",
  ]);
  assert.strictEqual(M.NOMBRES.length, 12);
  for (const n of M.NOMBRES) {
    const s = M.SPEC[n];
    assert(s && s.min < s.max, n + ": cotas inválidas");
    assert(["float", "int", "bool"].includes(s.tipo), n + ": tipo inválido");
  }
});

check("spec: defaults dentro de cotas y normalización estable", () => {
  const d = M.defaults();
  const n = M.normalizarParams(d);
  assert.deepStrictEqual(n, d);
  for (const k of M.NOMBRES) assert(n[k] >= M.SPEC[k].min && n[k] <= M.SPEC[k].max);
  const out = M.normalizarParams({ boss_hp_mult: 99, des_bonus: -99, expuesto_recupera: 0 });
  assert.strictEqual(out.boss_hp_mult, 1.4);
  assert.strictEqual(out.des_bonus, -2);
  assert.strictEqual(out.expuesto_recupera, 0);
});

check("crearReglasCarbon(over): aplica overrides sin mutar REGLAS_DEF", () => {
  const antes = JSON.stringify(REGLAS.REGLAS_DEF);
  const r = REGLAS.crearReglasCarbon(REGLAS.REGLAS_DEF, {
    agPorDefensa: 33, costeSprint: 55, recuperacionPct: 7,
    expuestoRecuperaAlGolpear: false, marcaBo: true,
  });
  assert.strictEqual(r.agPorDefensa, 33);
  assert.strictEqual(r.costeSprint, 55);
  assert.strictEqual(r.recuperacionPct, 7);
  assert.strictEqual(r.expuestoRecuperaAlGolpear, false);
  assert.strictEqual(r.marcaBo, true);
  assert.strictEqual(JSON.stringify(REGLAS.REGLAS_DEF), antes);
});

check("crearReglasBO: traduce las 12 vars y persiste la spec", () => {
  const p = M.normalizarParams({
    parry_drain: 27.6, sprint_cost: 51.2, ag_regen_frac: 0.13,
    expuesto_recupera: 0, tau_std: 0.31,
  });
  const r = M.crearReglasBO(p);
  assert.strictEqual(r.agPorDefensa, 28);
  assert.strictEqual(r.costeSprint, 51);
  assert.strictEqual(r.recuperacionPct, 13);
  assert.strictEqual(r.expuestoRecuperaAlGolpear, false);
  assert.strictEqual(r.tau_std, 0.31);
  for (const n of M.NOMBRES) assert.strictEqual(r[n], p[n]);
});

check("surrogate: z50 default 10, p(10)=0.5 y monotonía", () => {
  const d = M.defaults();
  assert.strictEqual(M.modeloZ50(d), 10);
  assert(Math.abs(M.modeloP(10, d) - 0.5) < 1e-12);
  let prev = 1;
  for (let z = 1; z <= 20; z++) {
    const p = M.modeloP(z, d);
    assert(p > 0 && p < 1, "p fuera de (0,1) en z=" + z);
    assert(p <= prev + 1e-12, "p no decrece en z=" + z);
    prev = p;
  }
  const duro = M.normalizarParams({ boss_hp_mult: 1.4, rs_per_point: 1.4, rc_surv_weight: 1.5 });
  assert(M.modeloZ50(duro) < 10, "más amenaza debe bajar z50");
  const blando = M.normalizarParams({ boss_hp_mult: 0.7, pen_t3: 0.4, ag_first_share: 1.0 });
  assert(M.modeloZ50(blando) > 10, "menos amenaza debe subir z50");
});

check("cruce50: interpola el primer cruce y satura sin cruce", () => {
  assert.strictEqual(M.cruce50([0.9, 0.8, 0.5, 0.2]), 3);
  assert.strictEqual(M.cruce50([0.8, 0.6, 0.4, 0.2]), 2.5);
  assert.strictEqual(M.cruce50([0.9, 0.85, 0.8]), 3);
  assert.strictEqual(M.cruce50([0.4, 0.3, 0.2]), 1);
});

check("evaluar K=200: determinista, finito y con cotas reportadas", () => {
  const p = M.normalizarParams({ parry_drain: 24, sprint_cost: 34, ag_regen_frac: 0.11 });
  const a = M.evaluar(p, { K: 200, seeds: [42] });
  const b = M.evaluar(p, { K: 200, seeds: [42] });
  assert.strictEqual(a.loss, b.loss);
  assert.deepStrictEqual(a.series, b.series);
  assert(Number.isFinite(a.loss) && a.loss >= 0, "loss inválida");
  assert(a.brier >= 0 && a.ece >= 0 && a.mae >= 0);
  assert(a.sims === 200, "sims=" + a.sims);
  assert.strictEqual(a.series.length, 20);
  assert(a.series.every((s) => s.n === 10), "reparto K/20");
  assert(a.winrateZ1 >= 0 && a.winrateZ1 <= 1);
  assert(a.cotas && a.cotas.lambda === M.LAMBDA_COTAS);
  const esperado = (a.brier + a.ece + a.maeNorm) / 3 + a.cotas.penal;
  assert(Math.abs(a.loss - esperado) < 1e-9, "fórmula de pérdida");
});

check("evaluar K=200 con 5 seeds reparte K entre semillas", () => {
  const r = M.evaluar(M.defaults(), { K: 200, seeds: [42, 43, 44, 45, 46] });
  assert.strictEqual(r.sims, 200);
  assert.strictEqual(r.series.reduce((s, x) => s + x.n, 0), 200);
});

check("caché de búsqueda: 50 evals, 15 Sobol + 35 TPE, claves únicas", () => {
  assert(fs.existsSync(CACHE_BO), "falta " + CACHE_BO);
  const recs = lineas(CACHE_BO);
  assert.strictEqual(recs.length, 50, "líneas=" + recs.length);
  const claves = new Set();
  for (const r of recs) {
    assert.strictEqual(r.wave, "7.2");
    assert.strictEqual(r.type, "search");
    assert.strictEqual(r.K, 2000);
    assert.deepStrictEqual(r.seeds, [42]);
    assert(Number.isFinite(r.loss) && r.loss >= 0);
    assert.strictEqual(Object.keys(r.params).length, 12);
    for (const n of M.NOMBRES) {
      assert(r.params[n] >= M.SPEC[n].min && r.params[n] <= M.SPEC[n].max, n);
    }
    assert(!claves.has(r.key), "clave duplicada " + r.key);
    claves.add(r.key);
  }
  assert.strictEqual(recs.filter((r) => r.source === "sobol").length, 15);
  assert.strictEqual(recs.filter((r) => r.source === "tpe").length, 35);
  assert(new Set(recs.map((r) => r.loss)).size >= 45, "pérdidas poco diversas");
});

check("caché de búsqueda reproduce el motor para un registro", () => {
  const recs = lineas(CACHE_BO);
  const r = recs[0];
  const out = M.evaluar(r.params, { K: r.K, seeds: r.seeds });
  assert(Math.abs(out.loss - r.loss) < 1e-9, `${out.loss} != ${r.loss}`);
  assert(Math.abs(out.brier - r.metrics.brier) < 1e-9);
  assert(Math.abs(out.ece - r.metrics.ece) < 1e-9);
});

check("validación: 3 registros K=10000 seeds 42-46", () => {
  assert(fs.existsSync(CACHE_VAL), "falta " + CACHE_VAL);
  const recs = lineas(CACHE_VAL);
  assert.strictEqual(recs.length, 3);
  for (const r of recs) {
    assert.strictEqual(r.type, "validation");
    assert.strictEqual(r.K, 10000);
    assert.deepStrictEqual(r.seeds, [42, 43, 44, 45, 46]);
    assert(Number.isFinite(r.loss) && r.loss >= 0);
  }
});

check("resultado: mejor dentro de cotas y top-3 validado", () => {
  assert(fs.existsSync(RESULTADO), "falta " + RESULTADO);
  const res = JSON.parse(fs.readFileSync(RESULTADO, "utf8"));
  assert.strictEqual(res.wave, "7.2");
  assert.strictEqual(res.evals, 50);
  assert.strictEqual(res.startup_sobol, 15);
  assert.strictEqual(res.tpe_evals, 35);
  assert.strictEqual(res.search.K, 2000);
  assert.strictEqual(res.validation.K, 10000);
  assert.deepStrictEqual(res.validation.seeds, [42, 43, 44, 45, 46]);
  assert(Array.isArray(res.top) && res.top.length === 3);
  assert(res.best && Number.isFinite(res.best.val_loss));
  for (const n of M.NOMBRES) {
    const v = res.best.params[n];
    assert(v >= M.SPEC[n].min && v <= M.SPEC[n].max, n);
  }
  const orden = res.top.map((t) => t.val_loss);
  assert(orden[0] <= orden[1] && orden[1] <= orden[2], "top no ordenado");
  assert.strictEqual(res.best.val_loss, orden[0]);
});

console.log(`\n${ok} ok · ${fallas.length} fallas`);
if (fallas.length) {
  for (const f of fallas) console.error("  - " + f);
  process.exit(1);
}
