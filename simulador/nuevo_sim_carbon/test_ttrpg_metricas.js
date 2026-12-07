#!/usr/bin/env node
/* test_ttrpg_metricas.js — suite de la Fase 7 (TTRPG + calibración AZ*).
 *
 * Cubre:
 *   1. systems/_ttrpg_interface.js: tupla universal, contrato y UMD.
 *   2. systems/sots/ttrpg_adapter.js: progresión z1-20 (docs/08), PJ por
 *      nivel, amenazas nativas/paramétricas, duelos, grupo y Sobol.
 *   3. az/metricas_calibracion.js: Brier, ECE, MAE, banda Wilson y freeze.
 *   4. az/generador_az.js: AZ* por bisección con CRN e isotónica PAVA.
 *   5. Integración con el motor real y compatibilidad con _interface.js.
 *
 * Uso: node test_ttrpg_metricas.js
 */
"use strict";

const assert = require("assert");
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
    if (e && e.stack && process.env.DEBUG_TEST) console.log(e.stack);
    process.exitCode = 1;
  }
}

const I = require("./systems/_ttrpg_interface.js");
const A = require("./systems/sots/ttrpg_adapter.js");
const M = require("./az/metricas_calibracion.js");
const G = require("./az/generador_az.js");
const SOTS = require("./systems/sots/index.js");
const AZ20 = require("./systems/sots/datos/amenazas.js").AZ20;
const SYS_INTERFACE = require("./systems/_interface.js");

function cerca(a, b, tol) {
  return Math.abs(a - b) <= (tol == null ? 1e-9 : tol);
}

// ── 1. Interfaz TTRPG ────────────────────────────────────────────────────
check("tupla universal: 9 campos canónicos y congelados", () => {
  assert.deepStrictEqual(I.TUPLA_UNIVERSAL.slice(), [
    "nivel", "ps", "ag", "rs", "rc", "ataque", "defensa", "dano", "iniciativa",
  ]);
  assert.ok(Object.isFrozen(I.TUPLA_UNIVERSAL));
  assert.strictEqual(I.INDICE_TUPLA.dano, 7);
});

check("crearTupla acepta array y objeto con alias, y congela", () => {
  const t = I.crearTupla([3, 200, 140, 90, 6, 4, 4, 30, 3]);
  assert.ok(Array.isArray(t));
  assert.ok(Object.isFrozen(t));
  assert.strictEqual(t.length, 9);
  const o = I.crearTupla({
    nivel: 2, hp: 100, aguante: 80, rsTotal: 40, rcMax: 6,
    atk: 5, def: 5, dmg: 20, ini: 4,
  });
  assert.deepStrictEqual(o.slice(), [2, 100, 80, 40, 6, 5, 5, 20, 4]);
  assert.deepStrictEqual(I.tuplaAObjeto(t).nivel, 3);
  assert.deepStrictEqual(I.objetoATupla({ nivel: 1, ps: 1, ag: 1, rs: 1, rc: 1, ataque: 1, defensa: 1, dano: 1, iniciativa: 1 }), [1, 1, 1, 1, 1, 1, 1, 1, 1]);
});

check("validarTupla rechaza longitud, nivel fuera de rango y negativos", () => {
  assert.strictEqual(I.validarTupla([1, 2, 3]).ok, false);
  assert.strictEqual(I.validarTupla([0, 2, 3, 4, 5, 6, 7, 8, 9]).ok, false);
  assert.strictEqual(I.validarTupla([21, 2, 3, 4, 5, 6, 7, 8, 9]).ok, false);
  assert.strictEqual(I.validarTupla([1, -1, 3, 4, 5, 6, 7, 8, 9]).ok, false);
  assert.strictEqual(I.validarTupla({ nivel: 1 }).ok, false);
  assert.throws(() => I.crearTupla([1, -1, 3, 4, 5, 6, 7, 8, 9]), /tupla inválida/);
});

check("contrato ttrpg exige las 6 operaciones de la ola 7.0", () => {
  assert.deepStrictEqual(I.CONTRATOS.ttrpg.requerido.slice().sort(), [
    "Parametrica", "crearAmenazaNativa", "crearPJNivel",
    "factoresSobol", "simularDuelo", "simularGrupo",
  ]);
  assert.strictEqual(I.validar("ttrpg", A).ok, true);
  assert.strictEqual(I.exigir("ttrpg", A), A);
  assert.strictEqual(I.validar("ttrpg", null).ok, false);
  assert.strictEqual(I.validar("inexistente", {}).motivo, "contrato desconocido");
});

check("stub TTRPG declara esStub y falla con el nombre del método", () => {
  const stub = I.crearStub();
  assert.ok(Object.isFrozen(stub));
  assert.strictEqual(stub.esStub, true);
  assert.strictEqual(I.validar("ttrpg", stub).stub, true);
  for (const m of I.CONTRATOS.ttrpg.requerido) {
    assert.throws(() => stub[m](), new RegExp("stub: " + m));
  }
});

check("crearInterface TTRPG agrega bindings sin mutarlos", () => {
  const bindings = { ttrpg: A };
  const antes = Object.keys(bindings).slice();
  const api = I.crearInterface(bindings);
  assert.deepStrictEqual(Object.keys(bindings), antes);
  assert.strictEqual(api.todoValido(), true);
  assert.strictEqual(api.resumen().ttrpg.ok, true);
  assert.ok(Object.isFrozen(api));
  assert.throws(() => I.crearInterface({}).obtener("ttrpg"), /ttrpg inválido/);
});

check("UMD: doble evaluación en vm publica el global y no depende de require", () => {
  const src = fs.readFileSync(path.join(DIR, "systems/_ttrpg_interface.js"), "utf8");
  const ctx = { console };
  vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: "systems/_ttrpg_interface.js" });
  vm.runInContext(src, ctx, { filename: "systems/_ttrpg_interface.js" });
  assert.strictEqual(ctx.SOTS_TTRPG_INTERFACE.TUPLA_UNIVERSAL.length, 9);
  assert.ok(!/require\s*\(\s*["']/.test(src));
  assert.ok(!/crearPJCarbon/.test(src));
});

// ── 2. Progresión z1-20 (docs/08) ───────────────────────────────────────
check("progresión cazador: nivel 1 canónico y extras por nivel", () => {
  const t = A.progresion("cazador");
  assert.strictEqual(t.length, 20);
  assert.deepStrictEqual([t[0].ps, t[0].ag, t[0].rs, t[0].rc], [200, 140, 90, 6]);
  assert.strictEqual(t[0].extraPs, 8);
  assert.strictEqual(t[0].extraAg, 7);
  assert.strictEqual(t[19].ps, 200 + 8 * 19);
  assert.strictEqual(t[19].ag, 140 + 7 * 19);
  assert.strictEqual(t[19].rs, 90);
  assert.strictEqual(t[19].nivel, 20);
  assert.strictEqual(t[0].tupla.length, 9);
  assert.strictEqual(t[0].stats.dano, 30);
});

check("progresión z1-20 es monótona en PS/AG para las 9 clases", () => {
  for (const id of SOTS.CLASES_ORDEN) {
    const t = A.progresion(id);
    for (let i = 1; i < t.length; i++) {
      assert.ok(t[i].ps >= t[i - 1].ps, id + " PS z" + (i + 1));
      assert.ok(t[i].ag >= t[i - 1].ag, id + " AG z" + (i + 1));
      assert.strictEqual(t[i].rs, t[0].rs, id + " RS fija");
      assert.strictEqual(t[i].rc, t[0].rc, id + " RC fijo");
    }
  }
});

check("Tormenta conserva su OVERRIDE_BALANCE en nivel 1", () => {
  const t = A.progresion("tormenta");
  assert.deepStrictEqual([t[0].ps, t[0].ag, t[0].rs, t[0].rc], [200, 120, 60, 12]);
  assert.strictEqual(t[0].override, true);
  // El kit declara porNivel propio (8 PS / 5 AG) sobre su stat block
  // observado; si no lo declarara se usarían los extras canónicos.
  assert.strictEqual(t[0].extraPs, 8);
  assert.strictEqual(t[0].extraAg, 5);
  assert.strictEqual(t[19].ps, 200 + t[0].extraPs * 19);
  assert.strictEqual(t[19].ag, 120 + t[0].extraAg * 19);
});

check("progresión es pura, repetible y cae a cazador si el id no existe", () => {
  const a = A.progresion("guardian");
  const b = A.progresion("guardian");
  assert.deepStrictEqual(a.map((f) => f.stats), b.map((f) => f.stats));
  assert.deepStrictEqual(A.progresion("no-existe").length, 20);
  assert.strictEqual(A.progresion("no-existe")[0].clase, "cazador");
});

// ── 3. PJ por nivel ─────────────────────────────────────────────────────
check("crearPJNivel z1 y z20 aplican PS/AG canónicos", () => {
  const u1 = A.crearPJNivel(1, { clase: "cazador" });
  const u20 = A.crearPJNivel(20, { clase: "cazador" });
  assert.strictEqual(u1.d.psMax, 200);
  assert.strictEqual(u1.d.agMax, 140);
  assert.strictEqual(u20.d.psMax, 352);
  assert.strictEqual(u20.d.agMax, 273);
  assert.strictEqual(u20.est.ps, 352);
  assert.strictEqual(u20.est.ag, 273);
  assert.strictEqual(u20.pj.nivel, 20);
  assert.strictEqual(u20.ttrpg.nivel, 20);
  assert.strictEqual(u20.ttrpg.tupla.length, 9);
  assert.strictEqual(u20.ttrpg.tupla[0], 20);
  assert.strictEqual(u20.ttrpg.tupla[1], 352);
});

check("crearPJNivel acepta objeto y recorta el nivel a 1..20", () => {
  const u = A.crearPJNivel({ clase: "guardian", nivel: 7 });
  assert.strictEqual(u.pj.nivel, 7);
  assert.strictEqual(A.crearPJNivel(0, { clase: "guardian" }).pj.nivel, 1);
  assert.strictEqual(A.crearPJNivel(99, { clase: "guardian" }).pj.nivel, 20);
  const alt1 = A.crearPJNivel("guardian", 9);
  const alt2 = A.crearPJNivel(9, "guardian");
  assert.strictEqual(alt1.pj.nivel, 9);
  assert.strictEqual(alt1.pj.claseId, "guardian");
  assert.strictEqual(alt2.pj.claseId, "guardian");
});

check("tuplaDeUnidad coincide con la ficha creada", () => {
  const u = A.crearPJNivel(5, { clase: "destructor" });
  const t = A.tuplaDeUnidad(u);
  assert.strictEqual(t[I.INDICE_TUPLA.nivel], 5);
  assert.strictEqual(t[I.INDICE_TUPLA.ps], u.d.psMax);
  assert.strictEqual(t[I.INDICE_TUPLA.ag], u.d.agMax);
  assert.strictEqual(t[I.INDICE_TUPLA.rs], u.d.rsTotal);
  assert.strictEqual(t[I.INDICE_TUPLA.ataque], u.pj.atrs.TEC);
  assert.strictEqual(t[I.INDICE_TUPLA.dano], 30);
});

// ── 4. Amenazas nativas y paramétricas ──────────────────────────────────
check("crearAmenazaNativa AZ1/AZ20 usan la tabla canónica", () => {
  const a1 = A.crearAmenazaNativa(1);
  const a20 = A.crearAmenazaNativa(20);
  assert.deepStrictEqual([a1.d.psMax, a1.d.agMax, a1.d.rsTotal], [260, 145, 220]);
  assert.strictEqual(a1.pj.dano, 270);
  assert.deepStrictEqual([a20.d.psMax, a20.d.agMax, a20.d.rsTotal], [640, 335, 410]);
  assert.strictEqual(a20.pj.dano, 555);
  assert.strictEqual(a20.ttrpg.nivel, 20);
  assert.strictEqual(a20.ttrpg.az, 20);
  assert.strictEqual(a20.ttrpg.tupla[0], 20);
  assert.strictEqual(a1.ttrpg.tupla[7], 60);
});

check("crearAmenazaNativa acepta {az}, overrides y no muta AZ20", () => {
  const antes = JSON.stringify(AZ20);
  const u = A.crearAmenazaNativa({ az: 7, dano: 999, nombre: "Jefe" });
  assert.strictEqual(u.pj.dano, 999);
  assert.strictEqual(u.pj.nombre, "Jefe");
  assert.strictEqual(u.ttrpg.nivel, 7);
  assert.strictEqual(JSON.stringify(AZ20), antes);
});

check("Parametrica(numero) deriva de la fila AZ y es inmutable", () => {
  const p = A.Parametrica(5);
  assert.ok(Object.isFrozen(p));
  assert.strictEqual(p.nivel, 5);
  assert.strictEqual(p.esParametrica, true);
  assert.strictEqual(p.tupla[0], 5);
  assert.strictEqual(p.tupla[1], AZ20[4].ps);
  assert.strictEqual(p.tupla[2], AZ20[4].ag);
  assert.strictEqual(p.tupla[7], Math.round(AZ20[4].dano * 2 / 9));
  assert.strictEqual(p.aEnemigo().az, 5);
});

check("Parametrica acepta overrides, tupla y conNivel/conTupla", () => {
  const p = A.Parametrica({ nivel: 3, ps: 1000, dano: 50, ataque: 9 });
  assert.strictEqual(p.tupla[1], 1000);
  assert.strictEqual(p.tupla[7], 50);
  assert.strictEqual(p.tupla[5], 9);
  const p7 = p.conNivel(7);
  assert.strictEqual(p7.nivel, 7);
  assert.strictEqual(p7.tupla[1], 1000);
  const q = A.crearParametrica([4, 10, 20, 30, 4, 2, 2, 5, 3]);
  assert.deepStrictEqual(q.tupla.slice(), [4, 10, 20, 30, 4, 2, 2, 5, 3]);
  assert.strictEqual(q.conTupla([5, 10, 20, 30, 4, 2, 2, 5, 3]).nivel, 5);
});

check("Parametrica.crearUnidad usa el motor real y conserva la tupla", () => {
  const p = A.Parametrica({ nivel: 6, ps: 300, ag: 200, rs: 120, rc: 4, ataque: 6, defensa: 6, dano: 45, iniciativa: 6 });
  const u = p.crearUnidad();
  assert.strictEqual(u.d.psMax, 300);
  assert.strictEqual(u.d.agMax, 200);
  assert.strictEqual(u.d.rsTotal, 120);
  assert.strictEqual(u.ttrpg.nivel, 6);
  assert.strictEqual(u.ttrpg.tupla[7], 45);
});

// ── 5. Duelos y grupo ───────────────────────────────────────────────────
check("simularDuelo agrega N combates y es determinista", () => {
  const opts = {
    a: { clase: "cazador", nivel: 20 },
    b: { az: 1 },
    n: 3,
    semilla: 777,
    reglas: { maxCiclosAuto: 20 },
  };
  const r1 = A.simularDuelo(opts);
  const r2 = A.simularDuelo(opts);
  assert.strictEqual(r1.n, 3);
  assert.strictEqual(r1.victoriasA + r1.victoriasB + r1.empates, 3);
  assert.strictEqual(r1.resultados.length, 3);
  assert.deepStrictEqual(r1.resultados, r2.resultados);
  assert.ok(cerca(r1.winrateA, r1.victoriasA / 3));
  assert.ok(cerca(r1.winrateB, r1.victoriasB / 3));
});

check("simularDuelo admite unidades con n=1 y rechaza n>1 sin clonar", () => {
  const u = A.crearPJNivel(10, { clase: "guardian" });
  const e = A.crearAmenazaNativa(1);
  const r = A.simularDuelo({ a: u, b: e, n: 1, reglas: { maxCiclosAuto: 5 } });
  assert.strictEqual(r.n, 1);
  assert.throws(() => A.simularDuelo({ a: u, b: e, n: 2 }), /clonar/);
});

check("simularGrupo agrega equipos y es determinista", () => {
  const opts = {
    a: { clase: "guardian", nivel: 20, n: 2 },
    b: { az: 1, n: 2 },
    n: 1,
    semilla: 321,
    reglas: { maxCiclosAuto: 8 },
  };
  const r1 = A.simularGrupo(opts);
  const r2 = A.simularGrupo(opts);
  assert.strictEqual(r1.n, 1);
  assert.strictEqual(r1.victoriasA + r1.victoriasB + r1.empates, 1);
  assert.deepStrictEqual(r1.resultados, r2.resultados);
  assert.ok(r1.pjVivosMedio >= 0 && r1.enVivosMedio >= 0);
});

// ── 6. Sobol ────────────────────────────────────────────────────────────
check("factoresSobol recupera índices de un modelo aditivo", () => {
  const r = A.factoresSobol({
    factores: [
      { nombre: "x1", min: 0, max: 1 },
      { nombre: "x2", min: 0, max: 1 },
      { nombre: "x3", min: 0, max: 1 },
    ],
    evaluar: (o) => 2 * o.x1 + 0.5 * o.x3,
    n: 4096,
    semilla: 42,
  });
  // V = (4 + 0.25)/12 → S1 = 16/17, S2 = 0, S3 = 1/17.
  assert.ok(cerca(r.primero.x1, 16 / 17, 0.04), String(r.primero.x1));
  assert.ok(Math.abs(r.primero.x2) < 0.03, String(r.primero.x2));
  assert.ok(cerca(r.primero.x3, 1 / 17, 0.03), String(r.primero.x3));
  assert.ok(cerca(r.sumaTotal, 1, 0.05), String(r.sumaTotal));
  assert.ok(r.total.x1 > 0.85);
});

check("factoresSobol: varianza cero, determinismo y bordes enteros", () => {
  const cero = A.factoresSobol({
    factores: [{ nombre: "x", min: 0, max: 1 }],
    evaluar: () => 7,
  });
  assert.strictEqual(cero.varianza, 0);
  assert.strictEqual(cero.primero.x, 0);
  const uno = A.factoresSobol({
    factores: [{ nombre: "x", min: 0, max: 1 }],
    evaluar: (o) => o.x,
    n: 512,
  });
  assert.ok(cerca(uno.primero.x, 1, 1e-9));
  const a = A.factoresSobol({ factores: [{ nombre: "x", min: 0, max: 1 }], evaluar: (o) => o.x * o.x, n: 512, semilla: 9 });
  const b = A.factoresSobol({ factores: [{ nombre: "x", min: 0, max: 1 }], evaluar: (o) => o.x * o.x, n: 512, semilla: 9 });
  assert.deepStrictEqual(a, b);
  let enteros = true;
  A.factoresSobol({
    factores: [{ nombre: "k", min: 1, max: 5, entero: true }],
    evaluar: (o) => { if (o.k !== Math.round(o.k)) enteros = false; return o.k; },
    n: 64,
  });
  assert.strictEqual(enteros, true);
  assert.throws(() => A.factoresSobol({ factores: [] }), /evaluar/);
});

// ── 7. Métricas de calibración ──────────────────────────────────────────
check("brier: pares, dos arrays y detalle", () => {
  assert.strictEqual(M.brier([[1, 1], [0, 0]]), 0);
  assert.strictEqual(M.brier([[0.5, 1], [0.5, 0]]), 0.25);
  assert.ok(cerca(M.brier([0.9, 0.1], [1, 0]), 0.01, 1e-12));
  assert.ok(cerca(M.brier([{ p: 0.8, y: 1 }, { prob: 0.2, exito: 0 }]), 0.04, 1e-12));
});

check("ECE: bins de igual masa y calibración perfecta", () => {
  assert.strictEqual(M.ece([[0, 0], [0, 0], [1, 1], [1, 1]]), 0);
  const malo = M.ece([[0.9, 0], [0.9, 0], [0.1, 1], [0.1, 1]], { bins: 2 });
  assert.ok(cerca(malo, 0.9, 1e-9));
  const det = M.eceDetalle([[0.2, 0], [0.4, 0], [0.6, 1], [0.8, 1]], { bins: 2 });
  assert.strictEqual(det.bins.length, 2);
  assert.strictEqual(det.bins[0].n, 2);
  assert.strictEqual(det.n, 4);
});

check("MAE en niveles AZ/Ánima (sin normalizar a [0,1])", () => {
  assert.strictEqual(M.mae([2, 4], [3, 1]), 2);
  assert.strictEqual(M.mae([[2, 3], [4, 1]]), 2);
  assert.strictEqual(M.mae({ estimados: [2, 4], reales: [3, 1] }), 2);
  assert.strictEqual(M.mae([{ estimado: 10, real: 11 }, { zStar: 3, az: 1 }]), 1.5);
});

check("banda Wilson: calibración buena dentro de tolerancia", () => {
  const pares = [];
  for (let p10 = 1; p10 <= 9; p10++) {
    const p = p10 / 10;
    const aciertos = Math.round(p * 10);
    for (let i = 0; i < 10; i++) pares.push([p, i < aciertos ? 1 : 0]);
  }
  const b = M.banda(pares, { bins: 10, tolerancia: 0.05 });
  assert.strictEqual(b.n, 90);
  assert.ok(b.bins.length >= 1);
  assert.ok(b.bins.every((x) => x.inferior <= x.observado + 1e-12 && x.superior >= x.observado - 1e-12));
  assert.strictEqual(b.ok, true);
  assert.ok(b.ece < 1e-12);
  assert.strictEqual(b.aceptacion.brier.ok, true);
  assert.strictEqual(b.aceptacion.ece.ok, true);
});

check("banda: detecta descalibración y exige n>0", () => {
  const malo = M.banda([[0.9, 0], [0.9, 0], [0.1, 1], [0.1, 1]], { bins: 2, tolerancia: 0.05 });
  assert.strictEqual(malo.ok, false);
  assert.ok(malo.bins.every((x) => x.dentroTolerancia === false));
  const vacio = M.banda([], {});
  assert.strictEqual(vacio.n, 0);
  assert.strictEqual(vacio.ok, false);
  const ic = M.wilson(50, 100);
  assert.ok(ic.inferior < 0.5 && ic.superior > 0.5);
  assert.ok(M.resumen([[0.5, 1], [0.5, 0]]).mae == null);
});

// ── 8. AZ* e isotónica ──────────────────────────────────────────────────
check("estimarAZStar recupera z* de una curva monótona (bisección 30)", () => {
  const r = G.estimarAZStar({ simular: (z) => 0.2 + 0.03 * (z - 1) });
  assert.ok(cerca(r.zStar, 11, 1e-3), String(r.zStar));
  assert.strictEqual(r.motivo, "biseccion");
  assert.ok(r.iteraciones <= 30);
  assert.ok(r.iteraciones >= 10);
  assert.ok(r.pTarget === 0.5);
  assert.ok(r.monotona);
});

check("estimarAZStar usa pTarget alternativo y atajos trivial/fuera de escala", () => {
  const r65 = G.estimarAZStar({ simular: (z) => 0.2 + 0.03 * (z - 1), pTarget: 0.65 });
  assert.ok(cerca(r65.zStar, 16, 1e-3), String(r65.zStar));
  const triv = G.estimarAZStar({ simular: () => 0.9 });
  assert.strictEqual(triv.zStar, 1);
  assert.strictEqual(triv.motivo, "trivial");
  const fuera = G.estimarAZStar({ simular: () => 0.1 });
  assert.strictEqual(fuera.zStar, 20);
  assert.strictEqual(fuera.motivo, "fuera_de_escala");
});

check("estimarAZStar aplica CRN: misma semilla/semillas para todo z", () => {
  const vistos = [];
  G.estimarAZStar({
    simular: (z, ctx) => {
      vistos.push({ z, semilla: ctx.semilla, semillas: ctx.semillas.slice(), n: ctx.n });
      return 0.2 + 0.03 * (z - 1);
    },
    n: 4,
    semilla: 123,
  });
  assert.ok(vistos.length > 4);
  const base = vistos[0];
  assert.strictEqual(base.semilla, 123);
  assert.deepStrictEqual(base.semillas, [123, 124, 125, 126]);
  for (const v of vistos) {
    assert.strictEqual(v.semilla, base.semilla);
    assert.deepStrictEqual(v.semillas, base.semillas);
    assert.strictEqual(v.n, 4);
  }
});

check("estimarAZStar valida simular y respeta el tope de iteraciones", () => {
  assert.throws(() => G.estimarAZStar({}), /simular/);
  assert.throws(() => G.estimarAZStar({ simular: () => NaN }), /no numérica/);
  const r = G.estimarAZStar({
    simular: (z) => 0.5 + Math.log(z) * 0.01,
    iteraciones: 30,
    tolerancia: 0,
  });
  assert.ok(r.iteraciones <= 30);
  assert.ok(r.evaluaciones <= 32);
});

check("isotonica PAVA corrige secuencias decrecientes y pondera", () => {
  const r = G.isotonica([1, 3, 2, 4]);
  assert.deepStrictEqual(r.valores, [1, 2.5, 2.5, 4]);
  assert.strictEqual(r.violaciones, 1);
  assert.strictEqual(r.corregidas, 2);
  assert.strictEqual(r.bloques.length, 3);
  const p = G.isotonica([1, 3, 2, 4], [1, 1, 3, 1]);
  assert.deepStrictEqual(p.valores, [1, 2.25, 2.25, 4]);
});

check("generarTablaAZ isotónica sobre 4 filas y sobre z1-20", () => {
  const r = G.generarTablaAZ({ estimaciones: [1, 3, 2, 4] });
  assert.deepStrictEqual(r.filas.map((f) => f.zStarFinal), [1, 2.5, 2.5, 4]);
  assert.strictEqual(r.violaciones, 1);
  assert.strictEqual(r.violacionesDespues, 0);
  assert.strictEqual(r.monotona, true);
  const r20 = G.generarTablaAZ({ estimaciones: Array.from({ length: 20 }, (_, i) => 20 - i) });
  assert.strictEqual(r20.n, 20);
  assert.strictEqual(r20.monotona, true);
  assert.ok(r20.filas.every((f) => f.zStarFinal >= 1 && f.zStarFinal <= 20));
  const noIso = G.generarTablaAZ({ estimaciones: [3, 1, 2], isotonica: false });
  assert.strictEqual(noIso.monotona, false);
  assert.deepStrictEqual(noIso.filas.map((f) => f.zStarFinal), [3, 1, 2]);
});

check("generarTablaAZ acepta estimar, simular y redondeo entero", () => {
  const r = G.generarTablaAZ({
    niveles: [1, 2, 3],
    estimar: (az) => az + 0.4,
    redondear: "entero",
  });
  assert.deepStrictEqual(r.filas.map((f) => f.zStarFinal), [1, 2, 3]);
  const s = G.generarTablaAZ({
    niveles: [1, 5, 10],
    simular: (az, z) => 0.5 + 0.02 * (z - az),
    pTarget: 0.5,
    tolerancia: 1e-6,
    semilla: 9,
    n: 1,
  });
  assert.strictEqual(s.n, 3);
  assert.ok(s.filas.every((f) => Math.abs(f.zStarFinal - f.az) < 0.01));
  assert.strictEqual(s.monotona, true);
});

// ── 9. Integración métricas ↔ AZ* ───────────────────────────────────────
check("métricas + AZ*: MAE y banda de una tabla calibrada", () => {
  const pares = [];
  for (let az = 1; az <= 20; az++) {
    for (let s = 0; s < 20; s++) {
      const z = az + (s % 3 === 0 ? 0.5 : 0);
      const p = 1 / (1 + Math.exp(-(z - az) * 1.5));
      pares.push([p, z >= az ? 1 : 0]);
    }
  }
  const b = M.banda(pares, { bins: 10, tolerancia: 0.10 });
  assert.strictEqual(b.n, 400);
  assert.ok(b.brier >= 0 && b.brier <= 0.25);
  assert.ok(b.ece >= 0 && b.ece <= 1);
  assert.ok(b.aceptacion.brier.valor === b.brier);
  const m = M.mae([1, 5, 10], [1, 4, 12]);
  assert.ok(cerca(m, 1, 1e-9));
});

// ── 10. Invariantes de la fase ──────────────────────────────────────────
check("systems/_interface.js sigue intacto y con sus 4 contratos", () => {
  assert.deepStrictEqual(SYS_INTERFACE.NOMBRES.slice().sort(), ["grupo", "motor", "sots", "transcripts"]);
  assert.strictEqual(require("./systems/sots/adapter.js").esStub, false);
});

check("el adaptador TTRPG no referencia _interface.js ni muta SOTS", () => {
  const src = fs.readFileSync(path.join(DIR, "systems/sots/ttrpg_adapter.js"), "utf8");
  assert.ok(!/require\([^)]*_interface\.js/.test(src));
  assert.ok(!/splice\(|\[\s*["']CLASES["']\s*\]\s*=/.test(src));
  assert.strictEqual(A.AZ20[0].ps, AZ20[0].ps);
  assert.strictEqual(A.CLASES_ORDEN.length, 9);
  assert.strictEqual(A.modulo, SOTS);
  assert.strictEqual(A.datos, SOTS.datos);
  assert.strictEqual(SYS_INTERFACE.validar("sots", A).ok, true);
});

check("UMD del adaptador carga en vm sólo con SOTS + interfaz + AZ20", () => {
  const ctx = {
    console,
    SOTS_SYSTEM_SOTS: SOTS,
    SOTS_TTRPG_INTERFACE: I,
    SOTS_SYS_AMENAZAS: require("./systems/sots/datos/amenazas.js"),
  };
  vm.createContext(ctx);
  const src = fs.readFileSync(path.join(DIR, "systems/sots/ttrpg_adapter.js"), "utf8");
  vm.runInContext(src, ctx, { filename: "systems/sots/ttrpg_adapter.js" });
  assert.strictEqual(typeof ctx.SOTS_TTRPG_ADAPTER.crearPJNivel, "function");
  assert.strictEqual(ctx.SOTS_TTRPG_ADAPTER.TUPLA_UNIVERSAL.length, 9);
  assert.strictEqual(I.validar("ttrpg", ctx.SOTS_TTRPG_ADAPTER).ok, true);
});

console.log("\n" + ok + " ok · " + (process.exitCode ? "con fallas" : "0 fallas"));
console.log(process.exitCode ? "RESULTADO: fallas" : "RESULTADO: todo ok");
