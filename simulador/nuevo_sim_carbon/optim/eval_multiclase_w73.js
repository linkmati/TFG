#!/usr/bin/env node
/* optim/eval_multiclase_w73.js — Wave 7.3: Auditoría de calibración AZ* multi-clase y multi-Ánima.
 *
 * Evalúa sin tocar archivos congelados ni el caché BO-50:
 *   1) Curvas WR(z=1..20) + Brier, ECE, MAE, z50, cotas y dispersión inter-clase
 *      para las 9 clases Carbono (+ tormenta) en Ánima ∈ {0, 4, 10}, comparando:
 *        - reglasCarbon() (defaults W7.2)
 *        - BO-50 best.params (resultado_bo50.json)
 *   2) Calibración directa AZ* (bisección CRN + PAVA) vía az/generador_az.js
 *      para las 10 clases en (z=4, Á4) y (z=10, Á10).
 *
 * Uso: node optim/eval_multiclase_w73.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const ADAPTER = require("../systems/sots/ttrpg_adapter.js");
const MET = require("../az/metricas_calibracion.js");
const GEN = require("../az/generador_az.js");
const BO = require("./bo_model.js");

const BO50 = JSON.parse(fs.readFileSync(path.join(__dirname, "resultado_bo50.json"), "utf8"));
const CLASES_9 = ADAPTER.CLASES_ORDEN.slice();
const CLASES_10 = CLASES_9.concat(["tormenta"]);
const ANIMAS = [0, 4, 10];
const N_POR_Z = 40; // 40 * 20 = 800 duelos por curva (semilla 42)
const SEED = 42;

function clonarUnidad(u) {
  return JSON.parse(JSON.stringify(u));
}

function unidadAZ(z, p, reglas) {
  const fila = ADAPTER.AZ20[z - 1];
  return ADAPTER.crearAmenazaNativa(z, {
    reglas,
    ps: Math.round(fila.ps * p.boss_hp_mult),
    rs: Math.round(fila.rs * p.rs_per_point),
    tec: fila.des + p.des_bonus,
    dano: fila.dano * (1 - p.pen_t3),
    rcTurno: fila.rc * p.rc_surv_weight,
  });
}

function evaluarCurvaClase(clase, anima, params, nPorZ) {
  const p = BO.normalizarParams(params);
  const reglas = BO.crearReglasBO(p);
  const uA = ADAPTER.crearPJNivel(20, { clase, anima, reglas });
  uA.est.ag = Math.max(0, Math.round(uA.d.agMax * p.ag_first_share));
  const pA = clonarUnidad(uA);

  const ws = new Array(20).fill(0);
  const pares = [];
  for (let z = 1; z <= 20; z++) {
    const uB = unidadAZ(z, p, reglas);
    const pB = clonarUnidad(uB);
    const res = ADAPTER.simularDuelo(uA, uB, {
      n: nPorZ,
      semilla: SEED,
      reglas,
      clonar: u => clonarUnidad(u === uA ? pA : pB),
    });
    const wr = res.winrateA;
    ws[z - 1] = wr;
    const pz = BO.modeloP(z, p);
    const v = res.victoriasA;
    for (let i = 0; i < nPorZ; i++) pares.push([pz, i < v ? 1 : 0]);
  }

  const z50Emp = BO.cruce50(ws);
  const z50Mod = BO.modeloZ50(p);
  const brier = MET.brier(pares);
  const ece = MET.ece(pares, 10);
  const mae = Math.abs(z50Emp - z50Mod);
  const maeNorm = mae / 19;
  const penBaja = Math.max(0, BO.COTA_BAJA - ws[0]);
  const penAlta = Math.max(0, ws[19] - BO.COTA_ALTA);
  const loss = (brier + ece + maeNorm) / 3 + BO.LAMBDA_COTAS * (penBaja + penAlta);

  return {
    clase, anima,
    wZ1: +ws[0].toFixed(4),
    wZ5: +ws[4].toFixed(4),
    wZ10: +ws[9].toFixed(4),
    wZ20: +ws[19].toFixed(4),
    z50Emp: +z50Emp.toFixed(3),
    z50Mod: +z50Mod.toFixed(3),
    mae: +mae.toFixed(3),
    brier: +brier.toFixed(4),
    ece: +ece.toFixed(4),
    loss: +loss.toFixed(4),
    cumpleCotas: penBaja === 0 && penAlta === 0,
    ws: ws.map(v => +v.toFixed(4)),
  };
}

function agregar(rows) {
  const n = rows.length;
  const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
  const std = arr => {
    const m = mean(arr);
    return Math.sqrt(mean(arr.map(x => (x - m) * (x - m))));
  };
  const z50s = rows.map(r => r.z50Emp);
  const w5s = rows.map(r => r.wZ5);
  const w10s = rows.map(r => r.wZ10);
  return {
    nClases: n,
    meanZ50: +mean(z50s).toFixed(3),
    stdZ50: +std(z50s).toFixed(3),
    minZ50: +Math.min(...z50s).toFixed(3),
    maxZ50: +Math.max(...z50s).toFixed(3),
    spreadZ50: +(Math.max(...z50s) - Math.min(...z50s)).toFixed(3),
    meanBrier: +mean(rows.map(r => r.brier)).toFixed(4),
    meanECE: +mean(rows.map(r => r.ece)).toFixed(4),
    meanMAE: +mean(rows.map(r => r.mae)).toFixed(3),
    meanLoss: +mean(rows.map(r => r.loss)).toFixed(4),
    cumplenCotas: rows.filter(r => r.cumpleCotas).length,
    wrGapZ5: +(Math.max(...w5s) - Math.min(...w5s)).toFixed(4),
    wrGapZ10: +(Math.max(...w10s) - Math.min(...w10s)).toFixed(4),
  };
}

const t0 = Date.now();
const configs = {
  carbon_default: BO.defaults(),
  bo50_best: BO50.best.params,
};

const out = {
  wave: "7.3",
  generated_at: new Date().toISOString(),
  clases9: CLASES_9,
  clases10: CLASES_10,
  animas: ANIMAS,
  n_por_z: N_POR_Z,
  seed: SEED,
  curvas: {},
  resumen: {},
  azStar: {},
};

for (const [cfgName, params] of Object.entries(configs)) {
  out.curvas[cfgName] = {};
  out.resumen[cfgName] = {};
  for (const an of ANIMAS) {
    const rows = CLASES_10.map(cl => evaluarCurvaClase(cl, an, params, N_POR_Z));
    out.curvas[cfgName]["A" + an] = rows;
    out.resumen[cfgName]["A" + an] = {
      clases9: agregar(rows.filter(r => CLASES_9.includes(r.clase))),
      clases10: agregar(rows),
    };
  }
}

// Calibración directa AZ* vía generador_az.estimarAZStar (bisección CRN) en (z4 A4) y (z10 A10)
function crearAZContinuo(z, reglas) {
  const zc = Math.max(1, Math.min(20, z));
  const lo = Math.floor(zc), hi = Math.min(20, Math.ceil(zc));
  const t = zc - lo;
  const f0 = ADAPTER.AZ20[lo - 1], f1 = ADAPTER.AZ20[hi - 1];
  const lerp = (a, b) => a + (b - a) * t;
  return ADAPTER.crearAmenazaNativa(lo, {
    reglas,
    ps: Math.round(lerp(f0.ps, f1.ps)),
    rs: Math.round(lerp(f0.rs, f1.rs)),
    tec: Math.round(lerp(f0.des, f1.des)),
    dano: lerp(f0.dano, f1.dano),
    rcTurno: lerp(f0.rc, f1.rc),
  });
}
const reglasBase = BO.crearReglasBO(BO.defaults());
for (const tier of [{ tag: "z4_A4", nivel: 4, anima: 4 }, { tag: "z10_A10", nivel: 10, anima: 10 }]) {
  const list = [];
  for (const cl of CLASES_10) {
    const pj = ADAPTER.crearPJNivel(tier.nivel, { clase: cl, anima: tier.anima, reglas: reglasBase });
    const pA = clonarUnidad(pj);
    const est = GEN.estimarAZStar({
      zMin: 1, zMax: 20, iteraciones: 8, n: 60, semilla: SEED,
      simular: (z, ctx) => {
        const az = crearAZContinuo(z, reglasBase);
        const pB = clonarUnidad(az);
        const r = ADAPTER.simularDuelo(pj, az, {
          n: ctx.n, semilla: ctx.semilla, reglas: reglasBase,
          clonar: u => clonarUnidad(u === pj ? pA : pB),
        });
        return 1 - r.winrateA;
      },
    });
    const zStar = est.azStar != null ? est.azStar : est.zStar;
    const pEst = est.p != null ? (1 - est.p) : 0.5;
    list.push({
      clase: cl,
      nivel: tier.nivel,
      anima: tier.anima,
      azStar: +Number(zStar).toFixed(3),
      wrEnAzStar: +Number(pEst).toFixed(4),
      deltaVsNivel: +(Number(zStar) - tier.nivel).toFixed(3),
    });
  }
  out.azStar[tier.tag] = list;
}

out.elapsed_s = +((Date.now() - t0) / 1000).toFixed(2);
const outPath = path.join(__dirname, "resultado_multiclase_w73.json");
fs.writeFileSync(outPath, JSON.stringify(out, null, 2));

console.log(`W7.3 completado en ${out.elapsed_s}s → ${outPath}\n`);
for (const cfgName of Object.keys(configs)) {
  console.log(`=== ${cfgName.toUpperCase()} (Resumen 9 clases Carbono, z=1..20) ===`);
  for (const an of ANIMAS) {
    const agg = out.resumen[cfgName]["A" + an].clases9;
    console.log(
      `  A${String(an).padEnd(2)}: z50=${agg.meanZ50}±${agg.stdZ50} [${agg.minZ50}..${agg.maxZ50}]`
      + ` | Brier=${agg.meanBrier} ECE=${agg.meanECE} MAE=${agg.meanMAE} Loss=${agg.meanLoss}`
      + ` | cotas=${agg.cumplenCotas}/9 | gapZ5=${(agg.wrGapZ5*100).toFixed(1)}pp gapZ10=${(agg.wrGapZ10*100).toFixed(1)}pp`
    );
  }
}

console.log("\n=== DETALLE POR CLASE EN BO50_BEST (Á4 y Á10) ===");
for (const an of [4, 10]) {
  console.log(`  --- Ánima ${an} ---`);
  for (const r of out.curvas.bo50_best["A" + an]) {
    console.log(
      `  ${r.clase.padEnd(11)} w1=${(r.wZ1*100).toFixed(0).padStart(3)}% w5=${(r.wZ5*100).toFixed(0).padStart(3)}%`
      + ` w10=${(r.wZ10*100).toFixed(0).padStart(3)}% w20=${(r.wZ20*100).toFixed(0).padStart(3)}%`
      + ` | z50=${r.z50Emp.toFixed(2).padStart(5)} | Brier=${r.brier.toFixed(3)} ECE=${r.ece.toFixed(3)} Loss=${r.loss.toFixed(3)} ${r.cumpleCotas ? "OK" : "FAIL"}`
    );
  }
}

console.log("\n=== AZ* DIRECTO (estimarAZStar CRN, reglasCarbon) ===");
for (const tag of ["z4_A4", "z10_A10"]) {
  console.log(`  --- ${tag} ---`);
  for (const e of out.azStar[tag]) {
    console.log(`  ${e.clase.padEnd(11)} AZ*=${e.azStar.toFixed(2).padStart(5)} (Δ=${e.deltaVsNivel>=0?"+":""}${e.deltaVsNivel.toFixed(2)}) | WR@AZ*=${(e.wrEnAzStar*100).toFixed(1)}%`);
  }
}
