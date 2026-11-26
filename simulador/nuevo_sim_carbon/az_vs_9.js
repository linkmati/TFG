#!/usr/bin/env node
/* az_vs_9.js — CLI fino Fase 5: 9 clases Carbono vs AZ1-20 (az/tablas.js). */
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
const N = Math.max(1, Math.floor(Number(arg("n", 100)) || 100));
const SEED = Math.floor(Number(arg("seed", 20261114)) || 20261114);
const MODOS = String(arg("modos", "max,medio"))
  .split(",").map(s => s.trim()).filter(s => s === "max" || s === "medio");
const OUT = path.resolve(DIR, arg("out", "az_vs_9.csv"));
tablas.instalarTablaAmenazas(AMENAZAS, tablas.AZ20);
const reglas = reglasCarbon(), fallos = [];
if (arg("ia", "heuristica") === "ml") { require("./ml/piloto_runtime.js"); reglas.politicaIA = "ml"; }
if (arg("inv", "")) reglas.animaInv = arg("inv", "");
const check = (n, c, x) => { if (!c) fallos.push(n + (x != null ? " → " + x : "")); };
amenaza.validarContratoVs9(check, {
  AMENAZAS, ARMA_CARBON, CONSTRAINTS_9, reglasCarbon, az20: tablas.AZ20,
  crearPJCarbon, crearUnidad, crearEnemigoMixto, valoresArma,
  igualarTECDueloCarbon, uniformarRSJugadorCarbon,
});
const motor = {
  crearPJCarbon, crearUnidad, duelo, semilla, crearEnemigoMixto,
  igualarTECDueloCarbon, uniformarRSJugadorCarbon,
};
const calib = {
  calibrado: (az, u, r) => calibracion.danoCalibradoPara(az, u, r, { az20: tablas.AZ20, danoMedioEnemigo }),
  tirada: (az, u, r) => calibracion.danoTiradaCompletaPara(az, u, r, { az20: tablas.AZ20, danoMedioEnemigo }),
};
const { filas } = tablas.barridoVs9({
  N, SEED_BASE: SEED, MODOS, reglas, az20: tablas.AZ20, check, motor, calib,
  crearAmenaza: az => amenaza.crearAmenazaAZ(az, 0, {
    az20: tablas.AZ20, crearEnemigoMixto, nombre: "AZ" + az + " canónico",
  }),
});
fs.writeFileSync(OUT, tablas.serializarCSV(filas, tablas.COLS_VS9), "utf8");
tablas.imprimirReporteVs9(filas, { MODOS, az20: tablas.AZ20, OUT, N });
if (fallos.length) {
  console.error("\n" + fallos.length + " FALLOS:");
  for (const f of fallos.slice(0, 20)) console.error("  - " + f);
  process.exitCode = 1;
} else {
  console.log("\nValidación: OK (contrato Carbono + TEC Fix 1 + RS Fix 13 + reparto de duelos).");
}
