#!/usr/bin/env node
/* test_transcripts.js — suites de reporte, sondas e instrumentación (Fase 6).
 *
 * Cubre:
 *   1. transcripts/sink ampliado (contar/sumar/ordenar/agrupar/tabla/colector).
 *   2. Instrumentación no invasiva (mismos resultados con y sin envolver).
 *   3. Sondas deterministas sobre logs y resultados de duelo.
 *   4. Runner duelo1v1 (fake + motor real).
 *   5. Reportes de grupo sobre un resultado sintético.
 *   6. transcripts/stack: orden físico runtime → fachada y contexto vm real.
 *   7. Goldens versionados intactos (métricas y transcript Carbono).
 *
 * Uso: node test_transcripts.js
 */
"use strict";

const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = __dirname;
let ok = 0;
function check(nombre, fn) {
  try {
    fn();
    ok++;
    console.log("ok    " + nombre);
  } catch (e) {
    console.log("FALLA " + nombre + " → " + (e && e.message));
    process.exitCode = 1;
  }
}
function sha(p) {
  return crypto.createHash("sha256").update(fs.readFileSync(path.join(DIR, p))).digest("hex");
}
// Firma estable del transcript: ignora la marca de generación y las filas de
// hash de los archivos que la Fase 6 cambió a propósito. El cuerpo de combate
// (fichas, turnos, resultados) debe ser idéntico al golden.
function shaNormalizado(p) {
  const lineas = fs.readFileSync(path.join(DIR, p), "utf8").split(/\r?\n/).filter(l =>
    !/^Generado:/.test(l) && !/^\| (transcripts\/sink\.js|motor_carbon\.js) \|/.test(l));
  return crypto.createHash("sha256").update(lineas.join("\n")).digest("hex");
}

const SINK = require("./transcripts/sink.js");
const INST = require("./transcripts/instrumentacion.js");
const SONDAS = require("./transcripts/sondas.js");
const D1 = require("./transcripts/duelo1v1.js");
const GR = require("./transcripts/grupo_reportes.js");
const STACK = require("./transcripts/stack.js");

// Contexto vm canónico: systems/sots + core puro + stack completo.
function cargarApiMotor() {
  const ctx = { console };
  vm.createContext(ctx);
  const sots = require("./systems/sots/index.js").SOTS_CORE_FILES;
  for (const f of sots.concat(STACK.PREFIJO_CORE)) {
    vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
  }
  STACK.cargarEnContexto({ vm, fs, path, dir: DIR, ctx },
    ["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"]);
  return vm.runInContext("({ crearPJCarbon, dueloCarbon, reglasCarbon, semilla, ARMA_CARBON })", ctx);
}

check("sink mantiene las utilidades históricas", () => {
  assert.strictEqual(SINK.pct(1, 4), "25.0%");
  assert.strictEqual(SINK.pct(1, 0), "—");
  assert.strictEqual(SINK.media([2, 4]), 3);
  assert.deepStrictEqual(SINK.clonar({ a: [1] }), { a: [1] });
  assert.strictEqual(typeof SINK.firmaArchivo("transcripts/sink.js", DIR), "string");
  assert.ok(SINK.firmaArchivo("transcripts/sink.js", DIR).endsWith("…"));
});

check("sink ampliado: conteo, suma, orden y agrupación puros", () => {
  const xs = [{ k: "a", v: 2 }, { k: "b", v: 3 }, { k: "a", v: 5 }];
  assert.deepStrictEqual(Object.assign({}, SINK.contar(xs, x => x.k)), { a: 2, b: 1 });
  assert.strictEqual(SINK.sumar(xs, x => x.v), 10);
  assert.deepStrictEqual(SINK.ordenar([3, 1, 2]), [1, 2, 3]);
  assert.deepStrictEqual(SINK.ordenar([3, 1, 2]).length, 3);
  const g = SINK.agrupar(xs, x => x.k);
  assert.strictEqual(g.a.length, 2);
  assert.strictEqual(g.b.length, 1);
  const original = [3, 1, 2];
  SINK.ordenar(original);
  assert.deepStrictEqual(original, [3, 1, 2], "ordenar no muta");
});

check("sink: tabla markdown y colector coinciden con el contrato", () => {
  const t = SINK.formatearTabla(["A", "B"], [[1, 2], [3, 4]]);
  assert.strictEqual(t, "| A | B |\n| --- | --- |\n| 1 | 2 |\n| 3 | 4 |");
  const c = SINK.crearColector();
  c.anotar("turno", 1);
  c.anotar("turno", 2);
  c.anotar("dano");
  assert.strictEqual(c.tamano(), 3);
  assert.strictEqual(c.resumen().porTipo.turno, 2);
  assert.strictEqual(c.limpiar(), 3);
  assert.strictEqual(c.tamano(), 0);
});

check("instrumentación cuenta sin alterar argumentos, this ni retorno", () => {
  const api = {
    base: 10,
    suma(a, b) { return this.base + a + b; },
    falla() { throw new Error("boom"); },
  };
  const ins = INST.crearInstrumentacion();
  const w = ins.envolver(api, ["suma", "falla"]);
  assert.strictEqual(w.base, 10);
  assert.strictEqual(w.suma(2, 3), 15);
  assert.throws(() => w.falla(), /boom/);
  const r = ins.resumen();
  assert.strictEqual(r.llamadas, 2);
  assert.strictEqual(r.errores, 1);
  assert.deepStrictEqual(r.porFuncion, { suma: 1, falla: 1 });
  ins.reiniciar();
  assert.strictEqual(ins.resumen().llamadas, 0);
  ins.desactivar();
  assert.strictEqual(w.suma(1, 1), 12);
  assert.strictEqual(ins.resumen().llamadas, 0);
});

check("sondas: log, resultado y colector deterministas", () => {
  const log = ["Iniciativa: A", "[RESULTADO] golpe", "[FOCO] B", "[ÁREA] 2", "[RESULTADO] otro"];
  const s = SONDAS.sondarLog(log);
  assert.strictEqual(s.lineas, 5);
  assert.strictEqual(s.resultados, 2);
  assert.strictEqual(s.focos, 1);
  assert.strictEqual(s.areas, 1);
  assert.strictEqual(s.reacciones, 0);
  const res = {
    ciclo: 3, empate: false, limite: false,
    ganador: { pj: { nombre: "A" } },
    a: { ps: 12 }, b: { ps: 0 }, log,
  };
  const d = SONDAS.sondarDuelo(res);
  assert.deepStrictEqual({ ciclos: d.ciclos, ganador: d.ganador, psA: d.psA, psB: d.psB },
    { ciclos: 3, ganador: "A", psA: 12, psB: 0 });
  assert.strictEqual(SONDAS.validarSonda(d), true);
  assert.strictEqual(SONDAS.validarSonda({}), false);
  const sonda = SONDAS.crearSonda();
  sonda.medir("dano", 4);
  sonda.medir("dano", 6);
  sonda.evento("turno", 1);
  assert.deepStrictEqual(sonda.resumen().medidas.dano, { n: 2, suma: 10, min: 4, max: 6 });
  assert.strictEqual(sonda.resumen().eventos, 1);
});

check("duelo1v1 orquesta con API inyectada y no muta los cfg", () => {
  const llamadas = [];
  const api = {
    semilla: s => llamadas.push(["semilla", s]),
    reglasCarbon: () => ({ modoCarbon: true }),
    dueloCarbon: (a, b, r, seed) => {
      llamadas.push(["duelo", a.nombre, b.nombre, seed]);
      return { ciclo: 2, empate: false, ganador: { pj: { nombre: a.nombre } }, a: { ps: 5 }, b: { ps: 0 }, log: [] };
    },
  };
  const A = { nombre: "A", atrs: { FUE: 1 } };
  const B = { nombre: "B", atrs: { FUE: 1 } };
  const antes = JSON.stringify([A, B]);
  const r = D1.correr(api, A, B, { seed: 7 });
  assert.strictEqual(JSON.stringify([A, B]), antes);
  assert.deepStrictEqual(llamadas, [["semilla", 7], ["duelo", "A", "B", 7]]);
  assert.strictEqual(D1.resumir(r).ganador, "A");
  assert.strictEqual(D1.resumir(r).ciclos, 2);
  assert.ok(D1.tablaResumen([r]).includes("| 1 | 7 | A |"));
});

check("duelo1v1 con motor real: seed determinista y misma física instrumentada", () => {
  const motor = cargarApiMotor();
  const reglas = motor.reglasCarbon();
  const cfgA = { clase: "cazador", anima: 0, atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3 } };
  const cfgB = { clase: "guardian", anima: 0, atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3 } };
  const r1 = D1.correr(motor, cfgA, cfgB, { seed: 123, reglas });
  const r2 = D1.correr(motor, cfgA, cfgB, { seed: 123, reglas });
  const firma = r => JSON.stringify({ c: r.resultado.ciclo, e: r.resultado.empate, a: r.resultado.a.ps, b: r.resultado.b.ps, log: r.resultado.log });
  assert.strictEqual(firma(r1), firma(r2));
  const ins = INST.crearInstrumentacion();
  const w = ins.envolver(motor, ["crearPJCarbon", "crearUnidad", "dueloCarbon"]);
  const r3 = D1.correr(w, cfgA, cfgB, { seed: 123, reglas: w.reglasCarbon() });
  assert.strictEqual(firma(r1), firma(r3));
  assert.ok(ins.resumen().porFuncion.dueloCarbon >= 1);
});

check("grupo_reportes resume y tabula sin mutar unidades", () => {
  const u = (n, ps, caido) => ({ pj: { nombre: n }, est: { ps, ag: 2, caido, stats: { danoInfligido: 3, danoRecibido: 1 } } });
  const res = {
    ciclo: 4, ladoRoto: "pj", eqPJ: [u("A", 10, false), u("B", 0, true)],
    eqEN: [u("X", 0, true), u("Y", 0, true)],
    danoInfligido: 30, danoRecibido: 11, habilidades: 6,
  };
  const antes = JSON.stringify(res);
  const r = GR.resumirGrupo(res);
  assert.strictEqual(r.ciclo, 4);
  assert.strictEqual(r.enPiePJ, 1);
  assert.strictEqual(r.enPieAZ, 0);
  assert.strictEqual(r.psPJ, 10);
  assert.ok(GR.lineaResultado(res).includes("rompe pj"));
  assert.ok(GR.tablaEquipos(res).includes("| PJ | A | 10 | no |"));
  assert.strictEqual(JSON.stringify(res), antes);
});

check("stack expande runtime y fachada sin duplicar filas públicas", () => {
  const entrada = ["datos.js", "motor_carbon.js"];
  assert.deepStrictEqual(STACK.expandir(entrada),
    ["datos.js", STACK.UTIL, STACK.RUNTIME, STACK.FACADE]);
  assert.deepStrictEqual(STACK.archivosMotor(["datos.js"]),
    STACK.PREFIJO_CORE.concat(["datos.js", STACK.FACADE]));
  assert.strictEqual(STACK.expandir(entrada).filter(f => f === STACK.RUNTIME).length, 1);
  assert.deepStrictEqual(entrada, ["datos.js", "motor_carbon.js"]);
});

check("stack carga un contexto vm real con runtime + fachada", () => {
  const ctx = { console };
  vm.createContext(ctx);
  const sots = require("./systems/sots/index.js").SOTS_CORE_FILES;
  for (const f of sots.concat(STACK.PREFIJO_CORE)) {
    vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
  }
  STACK.cargarEnContexto({ vm, fs, path, dir: DIR, ctx },
    ["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"]);
  const api = vm.runInContext("({ crearPJCarbon, dueloCarbon, reglasCarbon, semilla, ARMA_CARBON })", ctx);
  assert.strictEqual(typeof api.crearPJCarbon, "function");
  assert.strictEqual(api.ARMA_CARBON.id, "arma_carbon_30_45_60");
  const r = D1.correr(api, { clase: "cazador", anima: 0 }, { clase: "guardian", anima: 0 },
    { seed: 5, reglas: api.reglasCarbon() });
  assert.ok(r.resultado.ciclo >= 1);
  assert.ok(r.resultado.log.length > 0);
});

check("goldens versionados intactos (métricas exactas · transcript normalizado)", () => {
  assert.strictEqual(sha("metricas_1v1_9.json"),
    "9842a5e6e0bfec3dcc56a7c091e68c083fafb9c2bacc5cc1d5b521e0f172e8aa");
  // Cuerpo del transcript Carbono: 1.227 líneas sin timestamp ni firmas volátiles.
  assert.strictEqual(shaNormalizado("transcripts_carbon.md"),
    "a81940932fb03292a91b17697d56621a94ab7a72ccb0b96c6a1a8cc919086955");
});

console.log("\n" + ok + " ok · " + (process.exitCode ? "con fallas" : "0 fallas"));
console.log(process.exitCode ? "RESULTADO: fallas" : "RESULTADO: todo ok");
