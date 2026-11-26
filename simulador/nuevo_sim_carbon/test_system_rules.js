#!/usr/bin/env node
/* test_system_rules.js — contrato de sistemas de la Fase 6.
 *
 * Verifica systems/_interface.js, el adaptador real de systems/sots y los
 * cuatro adaptadores stub. No ejecuta física ni escribe archivos.
 *
 * Uso: node test_system_rules.js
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
    process.exitCode = 1;
  }
}

const I = require("./systems/_interface.js");
const SOTS = require("./systems/sots/index.js");
const ADAPTER = require("./systems/sots/adapter.js");
const STUBS = {
  motor: require("./systems/adapters/motor.adapter.stub.js"),
  sots: require("./systems/adapters/sots.adapter.stub.js"),
  transcripts: require("./systems/adapters/transcripts.adapter.stub.js"),
  grupo: require("./systems/adapters/grupo.adapter.stub.js"),
};

check("interfaz publica 4 contratos canónicos", () => {
  assert.deepStrictEqual(I.NOMBRES.slice().sort(), ["grupo", "motor", "sots", "transcripts"]);
  for (const n of I.NOMBRES) assert.ok(Array.isArray(I.CONTRATOS[n].requerido));
});

check("contratos y nombres están congelados", () => {
  assert.ok(Object.isFrozen(I.CONTRATOS));
  assert.ok(Object.isFrozen(I.NOMBRES));
  for (const n of I.NOMBRES) {
    assert.ok(Object.isFrozen(I.CONTRATOS[n]));
    assert.ok(Object.isFrozen(I.CONTRATOS[n].requerido));
  }
});

check("implementación ausente no valida y enumera faltantes", () => {
  const r = I.validar("motor", null);
  assert.strictEqual(r.ok, false);
  assert.deepStrictEqual(r.faltan, I.CONTRATOS.motor.requerido.slice());
});

check("contrato desconocido devuelve motivo explícito", () => {
  const r = I.validar("inexistente", {});
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.motivo, "contrato desconocido");
  assert.throws(() => I.exigir("inexistente", {}), /contrato desconocido|inválido/);
});

check("adaptador SOTS real valida contra el contrato", () => {
  const r = I.validar("sots", ADAPTER);
  assert.strictEqual(r.ok, true, JSON.stringify(r));
  assert.strictEqual(ADAPTER.esStub, false);
  assert.strictEqual(I.exigir("sots", ADAPTER), ADAPTER);
});

check("adaptador SOTS no copia ni muta la fuente", () => {
  assert.strictEqual(ADAPTER.modulo, SOTS);
  assert.strictEqual(ADAPTER.datos, SOTS.datos);
  assert.strictEqual(ADAPTER.clases, SOTS.clases);
  assert.strictEqual(ADAPTER.habilidades, SOTS.habilidades);
  assert.deepStrictEqual(ADAPTER.SOTS_FILES, SOTS.SOTS_FILES);
  assert.ok(Object.isFrozen(ADAPTER));
});

check("los 4 stubs se declaran stub y fallan con contexto", () => {
  for (const n of I.NOMBRES) {
    const stub = STUBS[n];
    assert.strictEqual(stub.sistema, n);
    assert.strictEqual(stub.esStub, true);
    const r = I.validar(n, stub);
    assert.strictEqual(r.ok, false);
    assert.strictEqual(r.stub, true);
    for (const m of I.CONTRATOS[n].requerido) {
      assert.throws(() => stub[m](), new RegExp("stub: " + m));
    }
  }
});

check("el motor real cumple el contrato motor", () => {
  const motor = require("./motor_carbon.js");
  const r = I.validar("motor", motor);
  assert.strictEqual(r.ok, true, JSON.stringify(r));
  assert.strictEqual(typeof motor.dueloCarbon, "function");
  assert.strictEqual(typeof motor.motorUtil.clamp, "function");
});

check("el subsistema de grupo cumple su contrato", () => {
  const equipo = require("./grupo/equipo.js");
  const batalla = require("./grupo/batallaGrupo.js");
  const impl = {
    crearEquipoPJ: equipo.crearEquipoPJ,
    fichaPJ: equipo.fichaPJ,
    batallaGrupo: batalla.batallaGrupo,
    iniciativaGrupo: batalla.iniciativaGrupo,
  };
  assert.strictEqual(I.validar("grupo", impl).ok, true);
});

check("transcripts cumple su contrato (sink, instrumentación, sondas, duelo, grupo)", () => {
  const impl = {
    sink: require("./transcripts/sink.js"),
    instrumentacion: require("./transcripts/instrumentacion.js"),
    sondas: require("./transcripts/sondas.js"),
    duelo1v1: require("./transcripts/duelo1v1.js"),
    grupoReportes: require("./transcripts/grupo_reportes.js"),
    stack: require("./transcripts/stack.js"),
  };
  const r = I.validar("transcripts", impl);
  assert.strictEqual(r.ok, true, JSON.stringify(r));
});

check("crearInterface agrega y valida sin mutar bindings", () => {
  const bindings = { sots: ADAPTER, motor: require("./motor_carbon.js") };
  const before = Object.keys(bindings).slice();
  const api = I.crearInterface(bindings);
  assert.deepStrictEqual(Object.keys(bindings), before);
  assert.ok(Object.isFrozen(api));
  assert.strictEqual(api.todoValido(), false); // faltan grupo/transcripts
  assert.strictEqual(api.validar("sots").ok, true);
  assert.strictEqual(api.resumen().sots.ok, true);
  assert.throws(() => api.obtener("grupo"), /grupo inválido/);
});

check("crearStub respeta el contrato y es inmutable", () => {
  const stub = I.crearStub("grupo");
  assert.ok(Object.isFrozen(stub));
  assert.strictEqual(stub.esStub, true);
  assert.deepStrictEqual(stub.metodos, I.CONTRATOS.grupo.requerido);
});

check("UMD: doble evaluación en vm no rompe y publica el global", () => {
  const ctx = { console };
  vm.createContext(ctx);
  const src = fs.readFileSync(path.join(DIR, "systems/_interface.js"), "utf8");
  vm.runInContext(src, ctx, { filename: "systems/_interface.js" });
  vm.runInContext(src, ctx, { filename: "systems/_interface.js" });
  const r = vm.runInContext("SOTS_SYSTEM_INTERFACE.validar('sots', null).ok", ctx);
  assert.strictEqual(r, false);
  assert.strictEqual(ctx.SOTS_SYSTEM_INTERFACE.version, 1);
});

check("la interfaz no carga ni toca el motor por sí sola", () => {
  const src = fs.readFileSync(path.join(DIR, "systems/_interface.js"), "utf8");
  assert.ok(!/require\s*\(\s*["']/.test(src));
  assert.ok(!/function\s+crearPJ\s*\(/.test(src));
  assert.strictEqual(typeof I.crearStub, "function");
});

check("los stubs no contienen física ni ramas por clase", () => {
  for (const n of I.NOMBRES) {
    const src = fs.readFileSync(path.join(DIR, "systems/adapters", n + ".adapter.stub.js"), "utf8");
    assert.ok(!/clase\.id\s*[!=]==/.test(src), n);
    assert.ok(src.includes("crearStub"), n);
  }
});

console.log("\n" + ok + " ok · " + (process.exitCode ? "con fallas" : "0 fallas"));
console.log(process.exitCode ? "RESULTADO: fallas" : "RESULTADO: todo ok");
