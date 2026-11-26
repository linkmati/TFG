#!/usr/bin/env node
// ── CHANCES TEC · ARMA 30/45/60 · 3 ESCENARIOS ─────────────────────────
//
// Calcula, con el motor real (datos.js + motor.js cargados en memoria):
//   1. P(fallo / BAS / AGR / CRIT) del arma 30/45/60 en un enfrentamiento
//      TEC vs TEC, usando `tirar(n, op)` y los umbrales de REGLAS_DEF:
//        · frontal: exitosBasico=1, exitosAgravado=2, exitosCritico=4
//        · espalda: exitosBasico=1, exitosAgravadoEspalda=2,
//                   exitosCriticoEspalda=1
//   2. Daño esperado bruto y neto por ataque. Neto = tier − (RS/9 + 10),
//      con RS total 60 y blindaje 10 (blindaje_10). El arma es de tipo
//      cortante. No se aplica el neto a los fallos.
//   3. Winrate de duelos 1v1 con arma única, misma clase sintética
//      Tormenta-like (PS 200, AG 120, RS 60) y sin habilidades/poderes.
//
// Escenarios (el −2 representa el modo AS/reacción):
//   S1 · TEC vs TEC       (AP vs AP)
//   S2 · TEC vs TEC−2     (AP vs AS/reac)
//   S3 · TEC−2 vs TEC−2   (AS/reac vs AS/reac)
//
// Resolución TEC (espejo de resolverAtaque de motor.js):
//   · ataque: tirar(poolAtk, {}, reglas)
//   · defensa: tirar(poolDef, { desventaja: espalda ? 1 : 0 }, reglas)
//   · la defensa TEC es "desviar". resolverAtaque solo aplica resta parcial
//     de éxitos en esquivar/bloquear, NO en desviar. Por tanto, si el ataque
//     no es anulado, conserva todos sus éxitos.
//   · empate a éxitos: gana quien tenga más seises (6s); si empatan éxitos
//     y seises, el choque de FUE hace defender (reglas por defecto).
//
// No modifica datos.js ni motor.js: solo inyecta en memoria el arma de test
// y una clase sintética, igual que los runners de balance existentes.
//
// Uso:
//   node chances_TEC.js
//   N_TIRADAS=500000 N_DUELOS=2000 node chances_TEC.js
//   TEC_BASES=5,6,7 node chances_TEC.js
//   SOTS_SIM_DIR=/ruta/al/simulador OUT_DIR=/ruta/de/salida node chances_TEC.js

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SIM_DIR = process.env.SOTS_SIM_DIR ||
  "/Users/matiasbay/Documents/Obsidian/sots-dev/simulador";
const OUT_DIR = process.env.OUT_DIR || __dirname;
const N_TIRADAS = Math.max(1000, Number(process.env.N_TIRADAS || 200000));
const N_DUELOS = Math.max(20, Number(process.env.N_DUELOS || 1000));
const SEED_BASE = 20261112;

const TEC_BASES = (process.env.TEC_BASES || "4,6,8")
  .split(",")
  .map(Number)
  .filter(v => Number.isFinite(v) && v >= 3);
if (!TEC_BASES.length) TEC_BASES.push(6);

for (const f of ["datos.js", "motor.js"]) {
  const ruta = path.join(SIM_DIR, f);
  if (!fs.existsSync(ruta)) {
    throw new Error(`No encuentro ${ruta}. Define SOTS_SIM_DIR.`);
  }
  vm.runInThisContext(fs.readFileSync(ruta, "utf8"), { filename: f });
}

for (const fn of ["tirar", "semilla", "crearUnidad", "iniciativa", "inicioTurno", "resolverAtaque"]) {
  if (typeof global[fn] !== "function") {
    throw new Error(`${fn} no está disponible tras cargar motor.js`);
  }
}

// ── Constantes del experimento ─────────────────────────────────────────
const WEAPON_ID = "arma_tec_30_45_60";
const ARMOR_ID = "blindaje_10"; // +10 a físicos
const PS_MAX = 200;
const AG_MAX = 120;
const RS_TOTAL = 60;
const RC_MAX = 6;
const TIPOS = TIPOS_DANO_LISTA.length;
const REDUCCION = RS_TOTAL / TIPOS + 10; // RS/9 + 10 = 16.666...
const TIER_DANO = { basico: 30, agravado: 45, critico: 60 };
const MIX_ESPALDA = 0.15; // 85% frontal / 15% espalda (calibración v3)

// Arma de test: unidades [3,3,3] con valBasico=10 y valAgr=valCrit=5 en
// los duelos → 30 (BAS), 30+15=45 (AGR), 30+15+15=60 (CRIT). En el CSV de
// probabilidades se usan directamente los tiers absolutos 30/45/60.
ARMAS.push({
  id: WEAPON_ID,
  nombre: "Arma TEC test (30/45/60)",
  unidades: [3, 3, 3],
  cac: true,
  rango: 0,
  tipo: "cortante",
  peso: 0,
  rasgos: [],
});

const SCENARIOS = [
  {
    id: "S1_TEC_vs_TEC_AP_AP",
    nombre: "S1 · TEC vs TEC (AP vs AP)",
    deltaAtk: 0,
    deltaDef: 0,
    modoAtk: "AP",
    modoDef: "AP",
  },
  {
    id: "S2_TEC_vs_TEC-2_AP_ASreac",
    nombre: "S2 · TEC vs TEC−2 (AP vs AS/reac)",
    deltaAtk: 0,
    deltaDef: -2,
    modoAtk: "AP",
    modoDef: "AS/reac",
  },
  {
    id: "S3_TEC-2_vs_TEC-2_ASreac_ASreac",
    nombre: "S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac)",
    deltaAtk: -2,
    deltaDef: -2,
    modoAtk: "AS/reac",
    modoDef: "AS/reac",
  },
];

// ── Utilidades ─────────────────────────────────────────────────────────
function hashSeed(...parts) {
  const s = parts.join("|");
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pct(x) { return (100 * x).toFixed(2) + "%"; }
function dec(x, d = 2) { return Number(x).toFixed(d); }

// ── Modelo de probabilidades (tirar + umbrales + espalda) ──────────────
// Espejo exacto de resolverAtaque de motor.js:
//   1) más éxitos defensivos → defiende;
//   2) empate a éxitos → defiende solo si tiene más seises (6s);
//   3) empate a éxitos y seises → choque de FUE (empateChoqueFUE), que en
//      las reglas por defecto resuelve a favor de la defensa.
// Si el atacante tiene más seises en el empate, el ataque no se anula.
function defiendeAtaque(a, d, reglas) {
  if (d.exitos > a.exitos) return true;
  if (d.exitos !== a.exitos || reglas.empatePorSeises === false) return false;
  if (d.seises > a.seises) return true;
  return d.seises === a.seises && !!reglas.empateChoqueFUE;
}

function simularChances(poolAtk, poolDef, espalda, reglas, n) {
  let fallo = 0, basico = 0, agravado = 0, critico = 0;
  const thrBas = reglas.exitosBasico;
  const thrAgr = espalda ? reglas.exitosAgravadoEspalda : reglas.exitosAgravado;
  const thrCrit = espalda ? reglas.exitosCriticoEspalda : reglas.exitosCritico;

  for (let i = 0; i < n; i++) {
    const a = tirar(poolAtk, {}, reglas);
    const d = tirar(poolDef, { desventaja: espalda ? 1 : 0 }, reglas);
    if (defiendeAtaque(a, d, reglas)) { fallo++; continue; }

    // Desviar no resta éxitos parciales (solo esquivar/bloquear lo hacen).
    const eff = a.exitos;
    if (eff < thrBas) { fallo++; continue; }
    if (eff >= thrCrit) { critico++; continue; }
    if (eff >= thrAgr) { agravado++; continue; }
    basico++;
  }

  const p = {
    fallo: fallo / n,
    basico: basico / n,
    agravado: agravado / n,
    critico: critico / n,
  };
  p.basAcum = 1 - p.fallo;
  p.agrAcum = p.agravado + p.critico;
  p.critAcum = p.critico;
  p.agrCond = p.basAcum > 0 ? p.agrAcum / p.basAcum : 0;
  p.critCond = p.basAcum > 0 ? p.critAcum / p.basAcum : 0;
  p.bruto = TIER_DANO.basico * p.basico
    + TIER_DANO.agravado * p.agravado
    + TIER_DANO.critico * p.critico;
  p.neto = Math.max(0, TIER_DANO.basico - REDUCCION) * p.basico
    + Math.max(0, TIER_DANO.agravado - REDUCCION) * p.agravado
    + Math.max(0, TIER_DANO.critico - REDUCCION) * p.critico;
  return p;
}

function mezclar(frontal, espalda, w) {
  const p = {
    fallo: w * frontal.fallo + (1 - w) * espalda.fallo,
    basico: w * frontal.basico + (1 - w) * espalda.basico,
    agravado: w * frontal.agravado + (1 - w) * espalda.agravado,
    critico: w * frontal.critico + (1 - w) * espalda.critico,
  };
  p.basAcum = 1 - p.fallo;
  p.agrAcum = p.agravado + p.critico;
  p.critAcum = p.critico;
  p.agrCond = p.basAcum > 0 ? p.agrAcum / p.basAcum : 0;
  p.critCond = p.basAcum > 0 ? p.critAcum / p.basAcum : 0;
  p.bruto = TIER_DANO.basico * p.basico
    + TIER_DANO.agravado * p.agravado
    + TIER_DANO.critico * p.critico;
  p.neto = Math.max(0, TIER_DANO.basico - REDUCCION) * p.basico
    + Math.max(0, TIER_DANO.agravado - REDUCCION) * p.agravado
    + Math.max(0, TIER_DANO.critico - REDUCCION) * p.critico;
  return p;
}

// ── Duelo 1v1 con arma única ───────────────────────────────────────────
function claseTEC() {
  const resistencias = {};
  for (const t of TIPOS_DANO_LISTA) resistencias[t] = RS_TOTAL / TIPOS;
  return {
    id: "tec_sintetica",
    nombre: "TEC sintética",
    arquetipo: "Duelista",
    celestial: null,
    firma: null,
    base: { ps: PS_MAX, rs: RS_TOTAL, ag: AG_MAX, rc: RC_MAX },
    resistencias,
    habilidades: [],
    pasivas: [],
  };
}

function makePJ(nombre, tec, clase) {
  const atrs = {};
  ATRS.forEach(a => { atrs[a] = 3; });
  atrs.TEC = tec;
  // AGI/FUE por debajo de TEC para que elegirDefensa use TEC (desviar) en
  // todos los escenarios, incluido TEC−2 = 2.
  atrs.AGI = 1;
  atrs.FUE = 1;
  return {
    nombre,
    claseId: clase.id,
    clase,
    arquetipo: "Duelista",
    celestial: null,
    firma: null,
    pts: { ps: 2, rs: 6, ag: 6, rc: 2 },
    atrs,
    poder: 1,
    nivel: 1,
    anima: undefined,
    habilidadesAnima: [],
    armaId: WEAPON_ID,
    escudoId: "sin_escudo",
    armaduraId: ARMOR_ID,
    rsSplit: null,
    poderes: [],
  };
}

function reglasDuelo() {
  const r = JSON.parse(JSON.stringify(REGLAS_DEF));
  // Arma [3,3,3] → 30 / 45 / 60 absolutos: BAS 30; BAS+AGR 45; BAS+AGR+CRIT 60.
  r.valBasico = 10;
  r.valAgravado = 5;
  r.valCritico = 5;
  r.agPorDefensa = 20;
  r.costeContraataque = 40;
  r.permitirContraataque = true;
  r.defensaGratisEnTurnoPropio = false;
  r.maxCiclosAuto = 40;
  return r;
}

function turnoDuelo(u, foe, reglas, ciclo) {
  const log = [];
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido || foe.est.caido) return;
  if (u.est.expuesto) return;
  resolverAtaque(u, foe, {
    defensa: "auto",
    cargado: false,
    aplicaEE: null,
    tipoDano: "cortante",
    distancia: 0,
  }, reglas, "duelo:" + ciclo);
}

function pelear(tecA, tecB, reglas, seedKey) {
  semilla(hashSeed(SEED_BASE, "duelo", seedKey));
  const clase = claseTEC();
  const uA = crearUnidad(makePJ("A", tecA, clase), reglas);
  const uB = crearUnidad(makePJ("B", tecB, clase), reglas);
  const orden = iniciativa(uA, uB, reglas);
  let ciclo = 0;
  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    for (let i = 0; i < 2; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;
      turnoDuelo(u, foe, reglas, ciclo);
    }
  }
  let ganador = null, empate = false;
  if (uA.est.caido && uB.est.caido) empate = true;
  else if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;
  const limite = ciclo >= reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido;
  return { ganoA: ganador === uA, empate, ciclo, limite };
}

function correrDuelos(tecA, tecB, n, seedKey) {
  const reglas = reglasDuelo();
  let wins = 0, losses = 0, draws = 0, sumaCiclos = 0;
  let koWins = 0, timeoutWins = 0;
  for (let i = 0; i < n; i++) {
    const r = pelear(tecA, tecB, reglas, seedKey + "|" + i);
    if (r.ganoA) {
      wins++;
      if (r.limite) timeoutWins++; else koWins++;
    } else if (r.empate) {
      draws++;
    } else {
      losses++;
    }
    sumaCiclos += r.ciclo;
  }
  return {
    wins, losses, draws, duelos: n,
    winrate: wins / n,
    winrateDecisiva: (wins + losses) ? wins / (wins + losses) : 0,
    koWins, timeoutWins,
    ciclosMedios: sumaCiclos / n,
  };
}

// ── Ejecución ──────────────────────────────────────────────────────────
const filas = [];

for (const baseTec of TEC_BASES) {
  for (const sc of SCENARIOS) {
    const poolAtk = Math.max(0, baseTec + sc.deltaAtk);
    const poolDef = Math.max(0, baseTec + sc.deltaDef);
    const frontal = simularChances(poolAtk, poolDef, false, REGLAS_DEF, N_TIRADAS);
    const espalda = simularChances(poolAtk, poolDef, true, REGLAS_DEF, N_TIRADAS);
    const mixta = mezclar(frontal, espalda, 1 - MIX_ESPALDA);
    const duel = correrDuelos(poolAtk, poolDef, N_DUELOS, sc.id + "|" + baseTec);
    for (const [vista, p] of [["frontal", frontal], ["espalda", espalda], ["mixta_85_15", mixta]]) {
      filas.push({
        escenario: sc.id,
        nombre: sc.nombre,
        modoAtk: sc.modoAtk,
        modoDef: sc.modoDef,
        tecBase: baseTec,
        poolAtk,
        poolDef,
        vista,
        p,
        duel,
      });
    }
  }
}

// ── CSV ────────────────────────────────────────────────────────────────
const CSV_HEADER = [
  "escenario", "modo_atk", "modo_def", "tec_base", "pool_atk", "pool_def", "vista", "tiradas",
  "p_fallo", "p_bas", "p_agr", "p_crit", "p_bas_acum", "p_agr_acum", "p_crit_acum",
  "p_agr_cond", "p_crit_cond", "dano_bruto", "dano_neto", "reduccion",
  "winrate_A", "duelos", "empates", "ciclos_medios",
];

function csvRow(f) {
  const p = f.p, d = f.duel;
  return [
    f.escenario, f.modoAtk, f.modoDef, f.tecBase, f.poolAtk, f.poolDef, f.vista, N_TIRADAS,
    p.fallo.toFixed(6), p.basico.toFixed(6), p.agravado.toFixed(6), p.critico.toFixed(6),
    p.basAcum.toFixed(6), p.agrAcum.toFixed(6), p.critAcum.toFixed(6),
    p.agrCond.toFixed(6), p.critCond.toFixed(6),
    p.bruto.toFixed(2), p.neto.toFixed(2), REDUCCION.toFixed(4),
    d.winrate.toFixed(6), d.duelos, d.draws, d.ciclosMedios.toFixed(2),
  ].join(",");
}

const csv = [CSV_HEADER.join(",")]
  .concat(filas.map(csvRow))
  .join("\n") + "\n";
fs.writeFileSync(path.join(OUT_DIR, "chances_TEC.csv"), csv, "utf8");

// ── Markdown ───────────────────────────────────────────────────────────
function tablaProb(vista) {
  const head = "| Escenario | TEC base | Pool atk | Pool def | P(fallo) | P(BAS) | P(AGR) | P(CRIT) | E[bruto] | E[neto] |";
  const sep = "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|";
  const body = filas
    .filter(f => f.vista === vista)
    .map(f => `| ${f.nombre} | ${f.tecBase} | ${f.poolAtk} | ${f.poolDef} | ${pct(f.p.fallo)} | ${pct(f.p.basico)} | ${pct(f.p.agravado)} | ${pct(f.p.critico)} | ${dec(f.p.bruto)} | ${dec(f.p.neto)} |`);
  return [head, sep].concat(body).join("\n");
}

function tablaWinrate() {
  const head = "| Escenario | TEC base | TEC A | TEC B | Winrate A | Winrate decisiva | Duelos | Empates | Victorias KO | Victorias por PS | Ciclos medios |";
  const sep = "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|";
  const vistos = new Set();
  const body = [];
  for (const f of filas) {
    const key = f.escenario + "|" + f.tecBase;
    if (vistos.has(key)) continue;
    vistos.add(key);
    const d = f.duel;
    body.push(`| ${f.nombre} | ${f.tecBase} | ${f.poolAtk} | ${f.poolDef} | ${pct(d.winrate)} | ${pct(d.winrateDecisiva)} | ${d.duelos} | ${d.draws} | ${d.koWins} | ${d.timeoutWins} | ${dec(d.ciclosMedios)} |`);
  }
  return [head, sep].concat(body).join("\n");
}

const md = [
  "# Chances TEC · arma 30/45/60",
  "",
  `Generado: ${new Date().toISOString()}`,
  "",
  `- Motor: \`${SIM_DIR}/motor.js\` + \`datos.js\` (sin modificarlos).`,
  `- Tiradas por fila: ${N_TIRADAS.toLocaleString("es-ES")}. Duelos por escenario/TEC: ${N_DUELOS.toLocaleString("es-ES")}.`,
  `- Semilla base: ${SEED_BASE}.`,
  `- TEC base probados: ${TEC_BASES.join(", ")}. El escenario 2 resta 2 al defensor; el 3 resta 2 a ambos.`,
  "",
  "## Modelo",
  "",
  "- Ataque: `tirar(poolAtk, {}, REGLAS_DEF)`; éxito 4-6.",
  "- Defensa TEC: `tirar(poolDef, { desventaja: espalda ? 1 : 0 }, REGLAS_DEF)`; éxito 4-6.",
  "- La defensa TEC es `desviar`: `resolverAtaque` **no** aplica resta parcial de éxitos (solo `esquivar`/`bloquear`). Si el ataque no es anulado, conserva todos sus éxitos.",
  "- Empate a éxitos: gana quien tenga más seises (6s). Si también empatan en seises, el choque de FUE (hasta 10 repeticiones) resuelve y el ataque queda anulado (reglas por defecto).",
  "- Umbrales frontales: BAS 1, AGR 2, CRIT 4. Espalda: BAS 1, AGR 2, CRIT 1 (todo impacto es CRIT).",
  `- Daño: arma 30/45/60 absoluta. Neto por impacto = tier − (RS/9 + 10); con RS 60 y blindaje 10, reducción = ${REDUCCION.toFixed(4)}.`,
  "- `P(BAS)`, `P(AGR)` y `P(CRIT)` son **excluyentes**: un crítico no se suma también a agravado. `P(BAS acum)` = probabilidad de impacto (cualquier tier).",
  "- `E[bruto]` y `E[neto]` son por ataque, incluyendo fallos (los fallos valen 0).",
  "",
  "## 1. Probabilidades frontales",
  "",
  tablaProb("frontal"),
  "",
  "## 2. Espalda (defensor con desventaja; umbrales 1/2/1)",
  "",
  tablaProb("espalda"),
  "",
  "## 3. Mixta 85% frontal / 15% espalda",
  "",
  tablaProb("mixta_85_15"),
  "",
  "## 4. Winrate con arma única",
  "",
  "- Duelos 1v1: clase sintética Tormenta-like (PS 200, AG 120, RS 60, RC 6), sin habilidades, pasivas ni poderes.",
  "- Mismo arma 30/45/60 y armadura `blindaje_10` para ambos. Un ataque principal por turno.",
  "- Defensa TEC (`desviar`) cuesta 20 AG; contraataque 40 AG; recuperación 12 AG/turno; contraataques activos; máximo 40 ciclos.",
  "- `winrate A` = victorias de A / duelos totales (los empates cuentan como no victoria). La columna decisiva excluye empates.",
  "- No se usa espalda en los duelos: las tablas de espalda son analíticas.",
  "",
  tablaWinrate(),
  "",
  "## Notas",
  "",
  "- El escenario 2 aplica el −2 al combatiente AS/reacción tanto en ataque como en defensa; el escenario 3 lo aplica a ambos.",
  "- Las probabilidades suponen que la defensa siempre está disponible (AG suficiente). El winrate sí incluye la economía de AG y los contraataques del motor.",
  "- La resolución TEC se implementó con `tirar()` y los umbrales de `REGLAS_DEF`, no con `probUmbrales()`: esta última está calibrada para defensa AGI con resta parcial.",
  "- El CSV incluye las tres vistas (`frontal`, `espalda`, `mixta_85_15`) y las columnas acumuladas/condicionales para trazabilidad.",
  "",
].join("\n");

fs.writeFileSync(path.join(OUT_DIR, "chances_TEC.md"), md, "utf8");

console.log("OK");
console.log("CSV:", path.join(OUT_DIR, "chances_TEC.csv"));
console.log("MD :", path.join(OUT_DIR, "chances_TEC.md"));
console.log("Tiradas por fila:", N_TIRADAS, "| Duelos por escenario/TEC:", N_DUELOS);
