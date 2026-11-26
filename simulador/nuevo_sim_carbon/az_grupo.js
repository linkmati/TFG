#!/usr/bin/env node
/* az_grupo.js — CLI fino Fase 5: grupo Carbono 2v2/4v4/4v2/4v8 vs AZ1-20. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const DIR = __dirname;
require("./systems/sots/index.js"); // Fase 4: publica SOTS_SYS_* en globalThis
const ARCHIVOS = ["core/rng.js", "core/dice.js", "transcripts/sink.js", "datos.js",
  "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"];
for (const f of ARCHIVOS) vm.runInThisContext(fs.readFileSync(path.join(DIR, f), "utf8"), { filename: f });
const tablas = require("./az/tablas.js"), amenaza = require("./az/amenaza.js"),
  calibracion = require("./az/calibracion.js");
const argv = process.argv.slice(2);
const arg = (n, d) => {
  const p = "--" + n + "=", hit = argv.find(a => a.startsWith(p));
  return hit ? hit.slice(p.length) : d;
};
const N = Math.max(1, Math.floor(Number(arg("n", 10)) || 10));
const SEED = Math.floor(Number(arg("seed", 20261115)) || 20261115);
const OUT = path.resolve(DIR, arg("out", "az_grupo.csv"));
const CLASES = tablas.parseLista(arg("clases", ""), tablas.CLASES_9,
  s => (tablas.CLASES_9.indexOf(s) >= 0 ? s : null));
const ANIMAS_RUN = tablas.parseLista(arg("animas", ""), tablas.ANIMAS, s => {
  const v = Number(s);
  return tablas.ANIMAS.indexOf(v) >= 0 ? v : null;
});
const AZS = tablas.parseAZs(arg("azs", ""), tablas.AZ20);
const ESC_IDS = tablas.parseLista(arg("escenarios", ""), tablas.ESCENARIOS.map(e => e.id),
  s => (tablas.ESCENARIOS.some(e => e.id === s) ? s : null));
const ESCS = tablas.resolverEscenarios(ESC_IDS, AZS, tablas.ESCENARIOS);
const IA_MODO = arg("ia", "heuristica") === "ml" ? "ml" : "heuristica";
if (IA_MODO === "ml") require("./ml/piloto_runtime.js");

tablas.instalarTablaAmenazas(AMENAZAS, tablas.AZ20);
const reglas = reglasCarbon(), fallos = [];
if (IA_MODO === "ml") reglas.politicaIA = "ml";
if (arg("inv", "")) reglas.animaInv = arg("inv", "");
const check = (n, c, x) => { if (!c) fallos.push(n + (x != null ? " → " + x : "")); };
const motor = {
  crearPJCarbon, crearUnidad, crearEnemigoMixto, uniformarRSJugadorCarbon,
  semilla, turnoIA, tirar, pasivaSimDe, rng: () => RNG(), danoMedioEnemigo, valoresArma,
};
const grupo = {
  crearEquipoPJ: (cfg, n, r) => tablas.crearEquipoPJ(cfg, n, r, motor),
  crearEquipoAZ: (nivel, n, dano, r) => tablas.crearEquipoAZ(nivel, n, dano, r, motor),
  aplicarContratoGrupo: (a, b) => tablas.aplicarContratoGrupo(a, b, motor),
  iniciativaGrupo: (u, r) => tablas.iniciativaGrupo(u, r, motor),
};
amenaza.validarContratoGrupo(check, Object.assign({
  AMENAZAS, ARMA_CARBON, CONSTRAINTS_9, ESCS, reglas, reglasCarbon, az20: tablas.AZ20,
  crearPJCarbon, crearEnemigoMixto, valoresArma, uniformarRSJugadorCarbon,
}, grupo));
const { filas } = tablas.barridoGrupo({
  N, SEED_BASE: SEED, CLASES, ANIMAS_RUN, AZS, ESCS, reglas, az20: tablas.AZ20,
  check, motor, calibracion,
});
fs.writeFileSync(OUT, tablas.serializarCSV(filas, tablas.COLS_GRUPO), "utf8");
tablas.imprimirReporteGrupo(filas, { ESCS, CLASES, ANIMAS_RUN, AZS, OUT, N });
if (fallos.length) {
  console.error(`\n${fallos.length} FALLOS:`);
  for (const f of fallos.slice(0, 20)) console.error("  - " + f);
  process.exitCode = 1;
} else {
  console.log("\nValidación: OK (contrato Carbono + TEC Fix 1 + RS Fix 13 + aliados Fix 3a + iniciativa Fix 15).");
}
