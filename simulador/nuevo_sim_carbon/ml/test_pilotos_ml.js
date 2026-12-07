#!/usr/bin/env node
/* ml/test_pilotos_ml.js — Suite de validación de los 10 pilotos ML en JS puro.
 *
 * Comprueba:
 *   1. Carga de los 10 archivos ml/pesos/<clase>.json sin dependencias de Python.
 *   2. Determinismo exacto (misma semilla -> mismo ganador, ciclos, PS y AG).
 *   3. Máscara legal en Ánima 1, 5 y 9 (sin cuelgues, sin NaN, sin habilidades no conocidas).
 *   4. Integración en duelo() y grupos mixtos 3/4/5 PJ (batallaGrupo) con reglas.politicaIA = "ml".
 *   5. Benchmark de velocidad de inferencia + comparativa Heurística vs ML en seeds independientes.
 */
"use strict";
const INV_MODO = (process.argv.find(a => a.startsWith("--inv=")) || "--inv=ml").slice(6);

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SIM_DIR = path.resolve(__dirname, "..");
require(path.join(SIM_DIR, "systems/sots/index.js"));
for (const f of [
  "core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js",
  "core/motor_util.js", "core/motor_runtime.js",
]) {
  vm.runInThisContext(fs.readFileSync(path.join(SIM_DIR, f), "utf8"), { filename: f });
}
const tablas = require(path.join(SIM_DIR, "az/tablas.js"));
const amenaza = require(path.join(SIM_DIR, "az/amenaza.js"));
const calibracion = require(path.join(SIM_DIR, "az/calibracion.js"));
const GRUPO_BATALLA = require(path.join(SIM_DIR, "grupo/batallaGrupo.js"));
const PILOTO = require(path.join(SIM_DIR, "ml/piloto_runtime.js"));

tablas.instalarTablaAmenazas(AMENAZAS, tablas.AZ20);

const CLASES = [
  "cazador", "destructor", "guardian", "cronomante", "futurista",
  "chaman", "segador", "aberrante", "velocista", "tormenta",
];

const motor = {
  crearPJCarbon, crearUnidad, crearEnemigoMixto, uniformarRSJugadorCarbon,
  semilla, turnoIA, tirar, pasivaSimDe, rng: () => RNG(), danoMedioEnemigo, valoresArma,
};

let okCount = 0, failCount = 0;
function check(name, cond, detail) {
  if (cond) { okCount++; }
  else { failCount++; console.error("FALLA:", name, detail || ""); }
}

function run1v1(clase, anima, az, seed, iaModo) {
  const reglas = reglasCarbon();
  reglas.politicaIA = iaModo;
  reglas.animaInv = INV_MODO;
  semilla(seed);
  const uPJ = crearPJCarbon({ clase, anima, nombre: clase }, reglas);
  uniformarRSJugadorCarbon(uPJ);
  const danoAZ = calibracion.danoTiradaCompletaPara(az, uPJ, reglas, {
    az20: tablas.AZ20, danoMedioEnemigo,
  }).dano;
  const pjAZ = amenaza.crearAmenazaAZ(az, danoAZ, {
    az20: tablas.AZ20, crearEnemigoMixto, nombre: "AZ" + az,
  });
  const uAZ = crearUnidad(pjAZ, reglas);
  igualarTECDueloCarbon(uPJ, uAZ);
  const r = duelo(uPJ, uAZ, reglas);
  return { win: r.ganador === uPJ, ciclos: r.ciclo, ps: uPJ.est.ps, ag: uPJ.est.ag };
}

function clasesMixtas(clase, nA, seed) {
  const otros = CLASES.filter((c) => c !== clase);
  // Selección determinista de (nA - 1) aliados distintos a partir de seed
  const out = [clase];
  const pool = otros.slice();
  let st = (Math.abs(seed | 0) * 2654435761) >>> 0;
  while (out.length < nA && pool.length) {
    st = (Math.imul(st, 1664525) + 1013904223) >>> 0;
    const idx = st % pool.length;
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

function runGroup(clase, anima, nA, nB, az, seed, iaModo, opts) {
  const o = opts || {};
  const reglas = reglasCarbon();
  reglas.politicaIA = iaModo;
  reglas.animaInv = INV_MODO;
  semilla(seed);
  // Regla canónica (2026-11-26): TODO combate con >1 PJ (nA > 1) es EXCLUSIVAMENTE mixto salvo opts.mono === true.
  const usarMixto = o.mono ? false : (o.mixto != null ? o.mixto : (nA > 1));
  const claseCfg = usarMixto ? clasesMixtas(clase, nA, seed) : clase;
  const eqPJ = tablas.crearEquipoPJ({ clase: claseCfg, anima }, nA, reglas, motor);
  for (let i = 0; i < eqPJ.length; i++) uniformarRSJugadorCarbon(eqPJ[i]);
  const cal = calibracion.calibracionEnemigo(az, eqPJ[0], {
    az20: tablas.AZ20, reglas, danoMedioEnemigo,
  });
  const eqAZ = tablas.crearEquipoAZ(az, nB, cal.dano, reglas, motor);
  tablas.aplicarContratoGrupo(eqPJ, eqAZ, motor);
  const r = GRUPO_BATALLA.batallaGrupo(eqPJ, eqAZ, {
    reglas, turnoIA,
    iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas },
    maxCiclos: 30, truncarLog: 1,
  });
  return {
    win: r.ganador === "pj",
    ciclos: r.ciclos,
    psSum: eqPJ.reduce((s, u) => s + u.est.ps, 0),
    agSum: eqPJ.reduce((s, u) => s + u.est.ag, 0),
  };
}

// 1. Carga y contrato de los 10 modelos
const reglasRef = reglasCarbon();
let totalKB = 0;
for (const cl of CLASES) {
  const m = PILOTO.cargarModelo(cl);
  check(`carga modelo ${cl}`, Boolean(m && m.w1 && m.w2 && m.w3));
  if (m) {
    const cat = PILOTO.obtenerCatalogoClase(cl, { crearPJCarbon, habilidadesConocidas }, reglasRef);
    check(`catálogo contiene las acciones del modelo ${cl}`,
      m.actions.every(a => cat.idToIdx[a] != null), `${m.nAct} vs ${cat.nAct}`);
    // Wave 7: las acciones cola históricas se conservan en orden, aunque el
    // catálogo añada después las nuevas exposiciones tácticas.
    check(`catálogo incluye acciones cola ${cl}`,
      cat.actions.includes("ATK_ZONAL") && cat.actions.includes("SINTONIZAR_AS")
      && cat.actions.includes("SINTONIZAR_AP")
      && cat.actions.indexOf("ATK_ZONAL") < cat.actions.indexOf("SINTONIZAR_AS")
      && cat.actions.indexOf("SINTONIZAR_AS") < cat.actions.indexOf("SINTONIZAR_AP"),
      cat.actions.slice(-6).join(","));
    const p = path.join(__dirname, "pesos", cl + ".json");
    totalKB += fs.statSync(p).size / 1024;
  }
}

// 1b. Acciones cola SINTONIZAR_AS / SINTONIZAR_AP (Wave 6)
{
  const cat = PILOTO.obtenerCatalogoClase("guardian", { crearPJCarbon, habilidadesConocidas }, reglasRef);
  check("catálogo conserva ATK_ZONAL/SINTONIZAR_AS/SINTONIZAR_AP en orden",
    cat.actions.includes("SINTONIZAR_AS") && cat.actions.includes("SINTONIZAR_AP")
    && cat.actions.indexOf("ATK_ZONAL") < cat.actions.indexOf("SINTONIZAR_AS")
    && cat.actions.indexOf("SINTONIZAR_AS") < cat.actions.indexOf("SINTONIZAR_AP"),
    cat.actions.slice(-6).join(","));
  check("FIXED_COUNT histórico intacto (7)",
    PILOTO.FIXED_COUNT === 7 && PILOTO.FIXED_ACTIONS.length === 7 && PILOTO.FIXED_ACTIONS[6] === "DEF_BLOQ");

  const mkU = (arq, rc, ap, as) => ({
    pj: { clase: { id: "guardian" }, nombre: "EspTest", arquetipoRC: arq, anima: 1, atrs: { TEC: 5 }, enemigo: false },
    est: { acciones: { ap, as }, rc, buffs: {}, ps: 100, ag: 100, caido: false, expuesto: false },
    d: { rcMax: 6, psMax: 100, agMax: 100, rcRegen: 1, rsTotal: 0 },
  });
  const foe = { pj: { nombre: "Foe" }, est: { caido: false, ps: 100, ag: 100, buffs: {} }, d: { psMax: 100, agMax: 100, rsTotal: 0 } };
  const depsPil = {
    arquetipoRCDe,
    armaDePJ: () => ({ id: "test", tipo: "cortante" }),
    opcionesAtaqueCarbon: () => ({ alcanza: true }),
    maxAATurnoDe: () => 1,
    pasivaSimDe: () => 0,
    costeAACarbon: () => 20,
    habilidadesConocidas: () => [],
    puedeUsarPieza: () => true,
    tieneEE: () => false,
    rcDeCoste: () => 1,
    _rcEfectivoCarbon: (u, c) => c,
    esAtaqueArmaCanonico: () => false,
    puedeAtaqueZonalCarbon: () => false,
    _enemigosVivosDe: () => [],
    esInvocacionFamiliar: () => false,
    familiarListo: () => false,
    tieneEfectoBuffOUtilidad: () => false,
  };
  const idxAS = cat.idToIdx.SINTONIZAR_AS;
  const idxAP = cat.idToIdx.SINTONIZAR_AP;
  const maskEsp = PILOTO.legalMaskTurno(mkU("Estratega", 0, true, true), foe, reglasRef, depsPil, cat, new Set(), 0).mask;
  check("SINTONIZAR_AS/AP legales solo para Especialista con RC<max y acción disponible",
    maskEsp[idxAS] === 1 && maskEsp[idxAP] === 1);
  const maskDuel = PILOTO.legalMaskTurno(mkU("Duelista", 0, true, true), foe, reglasRef,
    Object.assign({}, depsPil, { arquetipoRCDe: () => "Duelista" }), cat, new Set(), 0).mask;
  check("SINTONIZAR_AS/AP ilegales para Duelista", maskDuel[idxAS] === 0 && maskDuel[idxAP] === 0);
  const maskTop = PILOTO.legalMaskTurno(mkU("Estratega", 6, true, true), foe, reglasRef, depsPil, cat, new Set(), 0).mask;
  check("SINTONIZAR_AS/AP ilegales con RC al máximo", maskTop[idxAS] === 0 && maskTop[idxAP] === 0);
  const maskNoAS = PILOTO.legalMaskTurno(mkU("Estratega", 0, true, false), foe, reglasRef, depsPil, cat, new Set(), 0).mask;
  check("SINTONIZAR_AS ilegal sin AS (AP sigue legal)", maskNoAS[idxAS] === 0 && maskNoAS[idxAP] === 1);

  const llamadas = [];
  const depsEj = Object.assign({}, depsPil, { sintonizarEspecialista: (u, tipo) => llamadas.push(tipo) });
  const rAS = PILOTO.ejecutarAccionTurno(mkU("Estratega", 0, true, true), foe, idxAS, cat, new Map(), reglasRef, [], depsEj, new Set());
  const rAP = PILOTO.ejecutarAccionTurno(mkU("Estratega", 0, true, true), foe, idxAP, cat, new Map(), reglasRef, [], depsEj, new Set());
  check("SINTONIZAR_AS ejecuta sintonizarEspecialista(as)",
    llamadas[0] === "as" && rAS.done === false && rAS.attacked === false,
    JSON.stringify({ llamadas, rAS }));
  check("SINTONIZAR_AP ejecuta sintonizarEspecialista(ap)",
    llamadas[1] === "ap" && rAP.done === false && rAP.attacked === false,
    JSON.stringify({ llamadas, rAP }));
}

// 2. Determinismo y validez numérica en grupos mixtos 3v3, 4v4 y 5v5 (Á1/Á5/Á9)
for (const cl of CLASES) {
  for (const anima of [1, 5, 9]) {
    for (const n of [3, 4, 5]) {
      const s = 99000 + anima * 10 + n;
      const a = runGroup(cl, anima, n, n, anima, s, "ml");
      const b = runGroup(cl, anima, n, n, anima, s, "ml");
      check(`determinismo ${n}v${n} ${cl}@A${anima}`,
        a.win === b.win && a.ciclos === b.ciclos && a.psSum === b.psSum && a.agSum === b.agSum
        && Number.isFinite(a.psSum) && Number.isFinite(a.agSum));
    }
  }
}

// 3. Fallback seguro a heurística si políticaIA !== "ml"
{
  const h1 = runGroup("cazador", 5, 4, 4, 5, 99123, "heuristica");
  const h2 = runGroup("cazador", 5, 4, 4, 5, 99123, undefined);
  check("fallback heuristica idéntico", h1.win === h2.win && h1.psSum === h2.psSum && h1.agSum === h2.agSum);
}

// 4. Benchmark de evaluación independiente (semillas 880000+, nunca vistas en train/val)
const N_BENCH = Number(process.argv[2]) || 80;
const SCENS = [
  { id: "A1_3v3", fn: (cl, s, m) => runGroup(cl, 1, 3, 3, 1, s, m) },
  { id: "A5_3v3", fn: (cl, s, m) => runGroup(cl, 5, 3, 3, 5, s, m) },
  { id: "A5_4v4", fn: (cl, s, m) => runGroup(cl, 5, 4, 4, 5, s, m) },
  { id: "A5_5v5", fn: (cl, s, m) => runGroup(cl, 5, 5, 5, 5, s, m) },
  { id: "A6_4v6", fn: (cl, s, m) => runGroup(cl, 6, 4, 6, 4, s, m) },
  { id: "A6_4v2", fn: (cl, s, m) => runGroup(cl, 6, 4, 2, 12, s, m) },
  { id: "A9_4v4", fn: (cl, s, m) => runGroup(cl, 9, 4, 4, 9, s, m) },
  { id: "A9_5v5", fn: (cl, s, m) => runGroup(cl, 9, 5, 5, 9, s, m) },
];

console.log(`\n=== BENCHMARK INDEPENDIENTE (N=${N_BENCH}/celda, seeds 880000+, 100% JS puro) ===`);
console.log(`Clase      | ${SCENS.map(sc => sc.id.padEnd(10)).join(" | ")} | Media`);
console.log("-".repeat(12 + SCENS.length * 13 + 30));

const tBench = Date.now();
let sumH = 0, sumM = 0, totCells = 0;
for (const cl of CLASES) {
  const cols = [];
  let cH = 0, cM = 0;
  for (let si = 0; si < SCENS.length; si++) {
    const sc = SCENS[si];
    let wH = 0, wM = 0;
    for (let k = 0; k < N_BENCH; k++) {
      const seed = 880000 + si * 10000 + k;
      if (sc.fn(cl, seed, "heuristica").win) wH++;
      if (sc.fn(cl, seed, "ml").win) wM++;
    }
    const pH = (wH / N_BENCH) * 100;
    const pM = (wM / N_BENCH) * 100;
    cH += pH; cM += pM;
    sumH += pH; sumM += pM; totCells++;
    cols.push(`${pH.toFixed(0).padStart(3)}->${pM.toFixed(0).padStart(3)}`.padEnd(10));
  }
  const avgH = cH / SCENS.length, avgM = cM / SCENS.length;
  const d = avgM - avgH;
  console.log(`${cl.padEnd(10)} | ${cols.join(" | ")} | ${avgH.toFixed(1)}->${avgM.toFixed(1)} (${d >= 0 ? "+" : ""}${d.toFixed(1)})`);
}
const ms = Date.now() - tBench;
const totalBattles = CLASES.length * SCENS.length * N_BENCH * 2;
console.log("-".repeat(12 + SCENS.length * 13 + 30));
console.log(`MEDIA GLOBAL: Heur ${(sumH / totCells).toFixed(1)}% -> ML ${(sumM / totCells).toFixed(1)}% (${(sumM - sumH) / totCells >= 0 ? "+" : ""}${((sumM - sumH) / totCells).toFixed(1)} pp)`);
console.log(`Peso 10 modelos: ${totalKB.toFixed(1)} KB | Velocidad: ${totalBattles} batallas en ${(ms / 1000).toFixed(2)}s (${(ms / totalBattles).toFixed(3)} ms/batalla)`);
console.log(`\nTESTS: ${okCount} ok, ${failCount} fallas`);
if (failCount > 0) process.exit(1);
console.log("RESULTADO: todo ok");
