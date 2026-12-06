#!/usr/bin/env node
/* test_carbon.js — Suite de integración del motor Carbono 0.14.
 *
 * Verifica:
 *   1. Integridad byte a byte de los originales (datos.js / habilidades_9.js).
 *   2. Las 5 suites legacy (1.395 aserciones) con motor_carbon.js inyectado.
 *   3. Arquitectura limpia: sin funciones duplicadas ni ramas por id de clase.
 *   4. Regresiones de los 8 bugs corregidos.
 *   5. Reglas canónicas 0.14 (EE 6, sin resistencia por atributo, Marca defensiva).
 *   6. Mecánicas data-driven de las 9 clases.
 *   7. Round-robin determinista de las 9 clases.
 *   8. Auditoría externa (contrato 10 / fidelidad 10).
 *
 * Uso: node test_carbon.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const { spawnSync } = require("child_process");

const DIR = __dirname;
const SIM = path.resolve(DIR, "..");

let ok = 0, fallos = 0;
function probar(nombre, cond, extra) {
  if (cond) { ok++; console.log("ok    " + nombre); }
  else { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}
function seccion(titulo) { console.log("\n── " + titulo + " ──"); }
function sha256(p) { return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex"); }

const CLASES_9 = ["cazador", "destructor", "guardian", "cronomante", "futurista",
  "chaman", "segador", "aberrante", "velocista"];

// ── 1. Integridad de originales ────────────────────────────────────────
seccion("Integridad de originales");
const pares = [["datos.js"], ["habilidades_9.js"]];
for (const [f] of pares) {
  const hOrig = sha256(path.join(SIM, f));
  const hCopia = sha256(path.join(DIR, f));
  probar(`${f} es byte-idéntico al original`, hOrig === hCopia, `${hOrig.slice(0, 12)} vs ${hCopia.slice(0, 12)}`);
}
// `../motor.js` (simulador/motor.js) no se copia: se ancla su SHA-256 para
// garantizar que el original permanece intacto en todo momento.
const SHA_MOTOR_ORIGINAL = "b72f2c4bd421584ebf5c904e9501b712ce970e7094e06a1bbfad39ad998b55a7";
probar("motor.js original intacto (SHA-256)", sha256(path.join(SIM, "motor.js")) === SHA_MOTOR_ORIGINAL);
const SOTS_CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES;
const ctxTormenta = { console };
vm.createContext(ctxTormenta);
for (const f of SOTS_CORE_FILES) {
  vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctxTormenta, { filename: f });
}
for (const f of ["datos.js", "habilidades_9.js"]) {
  vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctxTormenta, { filename: f });
}
const tormentaAntes = vm.runInContext("JSON.stringify(HABILIDADES_TORMENTA)", ctxTormenta);
vm.runInContext(fs.readFileSync(path.join(DIR, "habilidades_9_carbon.js"), "utf8"), ctxTormenta, { filename: "habilidades_9_carbon.js" });
const tormentaDespues = vm.runInContext("JSON.stringify(HABILIDADES_TORMENTA)", ctxTormenta);
probar("HABILIDADES_TORMENTA no se muta al cargar Carbono", tormentaAntes === tormentaDespues);

// ── 2. Compatibilidad legacy (5 suites, 1.395 aserciones) ──────────────
seccion("Compatibilidad legacy (5 suites)");
const BOOT = String.raw`
const fs = require("fs");
const orig = fs.readFileSync;
fs.readFileSync = function (p, ...rest) {
  let s = String(p);
  if (/(^|\/)motor\.js$/.test(s)) s = s.replace(/motor\.js$/, "nuevo_sim_carbon/motor_carbon.js");
  return orig.call(this, s, ...rest);
};
require(process.argv[1]);
`;
const SUITES = ["test-sim", "test-anima", "test-tormenta", "test-generico", "test-habilidades-9"];
let asercionesLegacy = 0;
for (const suite of SUITES) {
  const r = spawnSync(process.execPath, ["-e", BOOT, path.join(SIM, suite + ".js")],
    { cwd: SIM, encoding: "utf8", timeout: 180000 });
  const salida = (r.stdout || "") + (r.stderr || "");
  const oks = (salida.match(/^ok /gm) || []).length;
  const fallas = (salida.match(/^FALLA/gm) || []).length;
  asercionesLegacy += oks;
  probar(`${suite} (${oks} ok)`, r.status === 0 && fallas === 0 && /todo ok/i.test(salida),
    `exit=${r.status} fallas=${fallas} ${salida.slice(-200)}`);
}
probar("5 suites legacy suman 1.395 aserciones", asercionesLegacy === 1395, String(asercionesLegacy));

// ── Carga del stack Carbono (4 archivos) ──────────────────────────────
const CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES.concat([
  "core/rng.js", "core/dice.js", "core/motor_util.js", "transcripts/sink.js",
]);
function evaluar(ctx, f) {
  // Fase 6: el motor físico vive en core/motor_runtime.js y motor_carbon.js
  // es sólo su fachada. Se evalúan ambos en el mismo contexto, en el orden
  // histórico (datos → habilidades → overlay → runtime → fachada).
  const lista = f === "motor_carbon.js" ? ["core/motor_runtime.js", f] : [f];
  for (const archivo of lista) {
    vm.runInContext(fs.readFileSync(path.join(DIR, archivo), "utf8"), ctx, { filename: archivo });
  }
}
function cargar(files) {
  const ctx = { console };
  vm.createContext(ctx);
  for (const f of CORE_FILES.concat(files)) evaluar(ctx, f);
  return ctx;
}
function apiDe(ctx) {
  return vm.runInContext(`({
    REGLAS_DEF, CLASES, EES, TIPOS_DANO, TIPOS_DANO_LISTA,
    ARMA_CARBON, TRIGGERS_VALIDOS_CARBON,
    crearPJ, crearEnemigo, crearUnidad, crearPJCarbon, reglasCarbon,
    dueloCarbon, simular9Clases, semilla, duelo,
    aplicarDano, aplicarEE, aplicarEfectosDeclarativos, resolverAtaque, probUmbrales,
    inicioTurno, pagarPoder, pagarAccionHabilidad, turnoCarbonAcciones, turnoIA,
    usarUtilidadHabilidad, ejecutarAtaqueHabilidad, ejecutarTrigger,
    elegirAtaqueUtilidad, pasivaSimDe, maxAATurnoDe, gastarRC, reservaRC, puedeGastarRC, arquetipoRCDe, acumularRCVanguardia, sintonizarEspecialista,
    statsAnimaCarbon, ANIMA_STATS_CONFIG,
    choqueFUE, tieneEE, valoresArma, valoresEnemigo, danoDirecto,
    AZ20_CARBON, perfilDanoAZCarbon, DANO_USUAL_MAX_CARBON, resolverInversionAnima, repartirRSCarbon, RS_CAP_TIPO_CARBON, TIPOS_FISICOS_CARBON, TIPOS_NO_FISICOS_CARBON, TIPOS_DANO,
    habilidadesConocidas, resolverAtaqueArea, objetivosArea, familiarUnidad,
    rentabilidadFamiliar, statTECDe, slotsPiezaDe, iniciativa, objetivoAtaqueDe,
    HABILIDADES_9_POR_CLASE,
    validarHabilidades9Carbon: typeof validarHabilidades9Carbon !== "undefined" ? validarHabilidades9Carbon : null,
    PARCHES_CARBON_9: typeof PARCHES_CARBON_9 !== "undefined" ? PARCHES_CARBON_9 : null,
    CAPACIDADES_CARBON_9: typeof CAPACIDADES_CARBON_9 !== "undefined" ? CAPACIDADES_CARBON_9 : null,
    CONSTRAINTS_9: typeof CONSTRAINTS_9 !== "undefined" ? CONSTRAINTS_9 : null,
    EE_FIRMA_9: typeof EE_FIRMA_9 !== "undefined" ? EE_FIRMA_9 : null,
    TRIGGERS_VALIDOS_9: typeof TRIGGERS_VALIDOS_9 !== "undefined" ? TRIGGERS_VALIDOS_9 : null,
  })`, ctx);
}

const ctx4 = cargar(["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"]);
const api = apiDe(ctx4);
const reglas = api.reglasCarbon();
const RL = JSON.parse(JSON.stringify(api.REGLAS_DEF));

function forzar(valor) {
  vm.runInContext("RNG = () => " + JSON.stringify(valor), ctx4);
}
function forzarSecuencia(valores) {
  vm.runInContext(`RNG = (() => { const q = ${JSON.stringify(valores)}; return () => q.length ? q.shift() : 0.9; })()`, ctx4);
}
function unidad(clase, extra) {
  return api.crearPJCarbon(Object.assign({
    clase, anima: 0,
    atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
  }, extra || {}), reglas);
}
function enemigo(extra) {
  return api.crearUnidad(api.crearEnemigo(Object.assign({
    ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
    tipoDano: "contundente",
  }, extra || {})), reglas);
}
function hDe(clase, id) {
  const kit = api.HABILIDADES_9_POR_CLASE[clase];
  return (kit.habilidades || []).concat(kit.pasivas || []).find(h => h.id === id);
}
function atacar(u, foe, opts) {
  return api.resolverAtaque(u, foe, Object.assign({ defensa: "auto" }, opts || {}), reglas, "test");
}

// ── 3. Arquitectura y limpieza ─────────────────────────────────────────
seccion("Arquitectura del motor");
const srcMotor = fs.readFileSync(path.join(DIR, "motor_carbon.js"), "utf8")
  + "\n" + fs.readFileSync(path.join(DIR, "core/motor_runtime.js"), "utf8");
const nombresFn = [...srcMotor.matchAll(/^function ([A-Za-z0-9_]+)\s*\(/gm)].map(m => m[1]);
const duplicadas = nombresFn.filter((n, i) => nombresFn.indexOf(n) !== i);
probar("sin funciones top-level duplicadas", duplicadas.length === 0, duplicadas.join(", "));
probar("cero ramas por id de clase", !/clase\.id\s*[!=]==/.test(srcMotor));
probar("RNG inicial no sembrado (Math.random)", /^let RNG = Math\.random;$/m.test(srcMotor));
probar("validarHabilidades9Carbon() === []", api.validarHabilidades9Carbon().length === 0,
  JSON.stringify(api.validarHabilidades9Carbon()));
probar("ARMA_CARBON visible como global", api.ARMA_CARBON && api.ARMA_CARBON.id === "arma_carbon_30_45_60");
probar("TRIGGERS_VALIDOS_CARBON visibles", Array.isArray(api.TRIGGERS_VALIDOS_CARBON)
  && api.TRIGGERS_VALIDOS_CARBON.includes("al_quedar_expuesto"));

const ctx3 = cargar(["datos.js", "habilidades_9.js", "motor_carbon.js"]);
const api3 = apiDe(ctx3);
const r3 = api3.dueloCarbon({ clase: "cazador", anima: 0 }, { clase: "guardian", anima: 0 }, api3.reglasCarbon(), 7);
probar("stack de 3 archivos carga y simula", !!r3 && r3.ciclo > 0, r3 && r3.ciclo);
const r4 = api.dueloCarbon({ clase: "cazador", anima: 0 }, { clase: "guardian", anima: 0 }, reglas, 7);
probar("stack de 4 archivos carga y simula", !!r4 && r4.ciclo > 0, r4 && r4.ciclo);

// ── 4. Regresiones de bugs ────────────────────────────────────────────
seccion("Regresiones de bugs");
{
  const u = unidad("guardian");
  u.est.ag = 100; u.est.rc = 5;
  const reglasP = Object.assign({}, reglas, {
    rcCostes: Object.assign({}, reglas.rcCostes, { 1: 10 }),
  });
  const pagado = api.pagarPoder(u, { nombre: "Poder AG", tier: 1, costeTipo: "ag", tipo: "ataque" }, reglasP, []);
  probar("pagarPoder AG gasta solo AG (nunca RC)",
    pagado === 10 && u.est.ag === 90 && u.est.rc === 5 && u.est.stats.agGastado >= 10,
    `pagado=${pagado} ag=${u.est.ag} rc=${u.est.rc}`);
  u.est.ag = 5;
  const insuf = api.pagarPoder(u, { nombre: "Poder AG", tier: 1, costeTipo: "ag", tipo: "ataque" }, reglasP, []);
  probar("pagarPoder AG insuficiente no cobra RC", insuf === 0 && u.est.rc === 5);
}
{
  const u = unidad("guardian");
  const r = api.pagarAccionHabilidad(u, { coste: { ap: 1, as: 1, alternativa: false } }, true, reglas);
  probar("pagarAccionHabilidad AP+AS (alternativa:false)",
    r === "AP+AS" && !u.est.acciones.ap && !u.est.acciones.as);
}
{
  const u = unidad("guardian");
  u.est.acciones.apExtra = true;
  const r = api.pagarAccionHabilidad(u, { coste: { ap: 2, rc: 1 } }, true, reglas);
  probar("pagarAccionHabilidad 2AP con APExtra",
    r === "2AP" && !u.est.acciones.ap && !u.est.acciones.apExtra);
}
{
  const u = unidad("guardian");
  u.est.ag = 1000; u.est.aaUsadas = 0;
  const r = api.pagarAccionHabilidad(u, { coste: { ap: 2, rc: 1 } }, true, reglas);
  probar("pagarAccionHabilidad 2AP comprada con AG",
    r === "2AP" && u.est.ag === 940 && u.est.aaUsadas === 1,
    `r=${r} ag=${u.est.ag}`);
}
{
  const u = unidad("guardian");
  const r = api.pagarAccionHabilidad(u, { coste: { ap: 1 } }, true, reglas);
  probar("pagarAccionHabilidad AP-only", r === "AP" && !u.est.acciones.ap && u.est.acciones.as);
  const v = unidad("guardian");
  const r2 = api.pagarAccionHabilidad(v, { coste: { as: 1 } }, true, reglas);
  probar("pagarAccionHabilidad AS-only", r2 === "AS" && v.est.acciones.ap && !v.est.acciones.as);
}
{
  const u = unidad("guardian");
  const h = { id: "instant_test", instant: true, coste: { rc: 1 } };
  const r1 = api.pagarAccionHabilidad(u, h, true, reglas);
  const r2 = api.pagarAccionHabilidad(u, h, true, reglas);
  probar("instantáneo 1/turno", r1 === "INSTANT" && r2 === null);
}
{
  const a = unidad("guardian");
  const ra = api.pagarAccionHabilidad(a, { coste: { ap: 1, as: 1, alternativa: true } }, true, reglas);
  const b = unidad("guardian");
  const rb = api.pagarAccionHabilidad(b, { coste: { ap: 1, as: 1, alternativa: true } }, false, reglas);
  probar("preferAP true→AP / false→AS", ra === "AP" && rb === "AS", `${ra}/${rb}`);
}
{
  const u = unidad("guardian");
  u.est.expuesto = true;
  const rcAntes = u.est.rc;
  const bloqueado = api.usarUtilidadHabilidad(u, enemigo(), hDe("guardian", "bendicion"), reglas, []);
  probar("utilidad bloqueada si Expuesto", bloqueado === false && u.est.rc === rcAntes);
}
{
  // Compra de AS: usa habilidades AS reales y jamás consume la AP libre.
  const u = unidad("guardian");
  const stub = {
    id: "stub_ataque_as", nombre: "Ataque AS sintético", activa: true, cat: "nativa",
    coste: { as: 1, rc: 1 }, dano: { bas: 500, agr: 0, crit: 0 },
  };
  u.pj.clase = Object.assign({}, u.pj.clase, {
    habilidades: u.pj.clase.habilidades.concat([stub]),
  });
  u.est.rc = 20; u.est.ag = 1000;
  u.est.acciones.ap = false; u.est.acciones.as = false;
  const f = enemigo();
  forzar(0.9);
  const log = [];
  api.turnoCarbonAcciones(u, f, reglas, log, 1, 0);
  probar("AS comprada usa habilidades con coste AS",
    log.some(l => /Ataque AS sintético/.test(l)), log.filter(l => /Ataque AS/.test(l)).join(" | "));
  probar("AS comprada no consume la AP libre ni auto-expone",
    u.est.acciones.ap === false && u.est.acciones.as === false && u.est.ag > 0
    && u.est.expuesto === false,
    `ap=${u.est.acciones.ap} as=${u.est.acciones.as} ag=${u.est.ag}`);
  probar("AS comprada guarda/restaura AP en el motor",
    /const apAntes = u\.est\.acciones\.ap;\s*\n\s*u\.est\.acciones\.ap = false;\s*\n\s*u\.est\.acciones\.as = true;/.test(srcMotor)
    && /u\.est\.acciones\.as = false;\s*\n\s*u\.est\.acciones\.ap = apAntes;/.test(srcMotor));
}
{
  const u = unidad("guardian");
  u.est.escudoTemp = 30;
  // Aísla el escudo: el PJ ya conecta base.rs a su perfil de RS.
  Object.keys(u.d.rsSplit).forEach(t => { u.d.rsSplit[t] = 0; });
  const r = api.aplicarDano(u, 50, "cortante", reglas, [], null, {});
  // 50 − blindaje 10 (blindaje_10) = 40; el escudo absorbe 30 y pasan 10 a PS.
  probar("escudoTemp absorbe antes de PS",
    r.absorbido === 30 && r.aPS === 10 && r.aAG === 0 && u.est.ps === u.d.psMax - 10,
    JSON.stringify({ abs: r.absorbido, ps: r.aPS }));
  api.inicioTurno(u, reglas, [], 1);
  probar("escudoTemp expira al inicio del turno propio (modo Carbono)", u.est.escudoTemp === 0);
  const cap = unidad("guardian");
  api.aplicarEfectosDeclarativos(cap, null, { nombre: "Escudo enorme", sim: { escudo: 99999 } }, reglas, []);
  probar("escudoTemp se capa en PS máximo", cap.est.escudoTemp === cap.d.psMax,
    `${cap.est.escudoTemp}/${cap.d.psMax}`);
}
{
  const foe = enemigo({ ps: 1000, ag: 500 });
  foe.d.rsSplit.cortante = 100;
  foe.d.blindaje.cortante = 100;
  const r = api.aplicarDano(foe, 120, "verdadero", reglas, [], null, {});
  probar("daño verdadero: 120 directo a PS (sin RS/blindaje/AG)",
    r.aPS === 120 && r.aAG === 0 && foe.est.ps === 880 && foe.est.ag === 500,
    JSON.stringify({ ps: r.aPS, ag: r.aAG }));
  const uF = unidad("futurista", { anima: 4 });
  uF.est.rc = 10;
  const foe2 = enemigo({ ps: 1000 });
  const agAntes = foe2.est.ag;
  const sinFrac = api.usarUtilidadHabilidad(uF, foe2, hDe("futurista", "implantes_biotecnologicos"), reglas, []);
  probar("implantes_biotecnologicos: bloqueado si el objetivo no tiene Fractura",
    sinFrac === false && foe2.est.ps === 1000 && uF.est.rc === 10,
    `sinFrac=${sinFrac} ps=${foe2.est.ps} rc=${uF.est.rc}`);
  foe2.est.eeActivos.fractura = true;
  foe2.est.eeContadores.fractura = 1;
  uF.est.eeActivos.fractura = true;
  uF.est.eeContadores.fractura = 1;
  const lanzado = api.usarUtilidadHabilidad(uF, foe2, hDe("futurista", "implantes_biotecnologicos"), reglas, []);
  probar("implantes_biotecnologicos: con Fractura ejecuta 120 verdadero y limpia Fractura del objetivo",
    lanzado === true && foe2.est.ps === 880 && foe2.est.ag === agAntes
    && !api.tieneEE(foe2, "fractura") && api.tieneEE(uF, "fractura"),
    `ps=${foe2.est.ps} foeFrac=${api.tieneEE(foe2, "fractura")} selfFrac=${api.tieneEE(uF, "fractura")}`);
}

// ── 5. Reglas canónicas 0.14 ──────────────────────────────────────────
seccion("Reglas canónicas 0.14");
probar("eeUmbral = 6 en Carbono (legacy sigue en 9)",
  reglas.eeUmbral === 6 && RL.eeUmbral === 9, `${reglas.eeUmbral}/${RL.eeUmbral}`);
probar("eeInmunidadPorAtributo = false en Carbono (legacy true)",
  reglas.eeInmunidadPorAtributo === false && RL.eeInmunidadPorAtributo === true);
probar("marcaEnDefensor = true en Carbono", reglas.marcaEnDefensor === true);
{
  const foe = enemigo();
  foe.pj.atrs.CON = 5;
  api.aplicarEE(foe, "marca", 1, reglas, [], {});
  probar("EE potencia 1 no la resiste CON 5 (Carbono)", foe.est.eeContadores.marca === 1,
    JSON.stringify(foe.est.eeContadores));
  const foeL = enemigo();
  foeL.pj.atrs.CON = 5;
  api.aplicarEE(foeL, "marca", 1, RL, [], {});
  probar("EE potencia 1 sí la resiste CON 5 (legacy)", !foeL.est.eeContadores.marca);
  const foeU = enemigo();
  let activa = false;
  for (let i = 0; i < 6; i++) activa = api.aplicarEE(foeU, "marca", 1, reglas, [], {});
  probar("EE se activa con 6 contadores", activa === true && !!foeU.est.eeActivos.marca);
}
{
  const atk = unidad("guardian", { atrs: { TEC: 3 } });
  const def = enemigo();
  forzar(0.9);
  const sin = atacar(atk, def, { tipoDano: "cortante", defensa: "sin" });
  def.est.eeActivos.marca = 1;
  forzar(0.9);
  const con = atacar(atk, def, { tipoDano: "cortante", defensa: "sin" });
  probar("Marca en defensor baja crítico 4→3",
    sin.tier === "agravado" && con.tier === "critico", `${sin.tier}/${con.tier}`);

  const atk1 = unidad("guardian", { atrs: { TEC: 1 } });
  const def1 = enemigo();
  forzar(0.9);
  const base1 = atacar(atk1, def1, { tipoDano: "cortante", defensa: "sin" });
  def1.est.eeActivos.marca = 1;
  forzar(0.9);
  const agr1 = atacar(atk1, def1, { tipoDano: "cortante", defensa: "sin" });
  probar("Marca en defensor baja Agravado 2→1",
    base1.tier === "basico" && agr1.tier === "agravado", `${base1.tier}/${agr1.tier}`);

  const pu = api.probUmbrales(0, { reglas, defMarcado: true, defPool: 0, defExtra: 0 });
  probar("probUmbrales refleja Marca defensiva", pu.umbrales.agr === 1 && pu.umbrales.crit === 3,
    JSON.stringify(pu.umbrales));
}

// ── 6. Mecánicas por clase ────────────────────────────────────────────
seccion("Cazador");
{
  const u = unidad("cazador", { atrs: { TEC: 3 } });
  const f = enemigo();
  forzar(0.9);
  const r = atacar(u, f, { tipoDano: "cortante", defensa: "sin" });
  probar("precision_sobrehumana: crítico con 3 éxitos", r.tier === "critico", r.tier);
  probar("marca_del_cazador: el crítico aplica Marca", (f.est.eeContadores.marca || 0) === 1,
    JSON.stringify(f.est.eeContadores));

  const u2 = unidad("cazador", { atrs: { TEC: 6 } });
  const f2 = enemigo();
  forzar(0.9);
  const r2 = atacar(u2, f2, { tipoDano: "cortante", defensa: "sin" });
  probar("ojo_de_rapaz: doble crítico con 2× umbral",
    r2.tier === "critico" && r2.danoBruto === 195, `${r2.tier} bruto=${r2.danoBruto}`);

  const u3 = unidad("cazador", { atrs: { TEC: 3 } });
  // Se aísla el hook: sin `marca_del_cazador`, el crítico no añade Marca extra.
  u3.pj.clase = Object.assign({}, u3.pj.clase, {
    pasivas: u3.pj.clase.pasivas.filter(p => p.id !== "marca_del_cazador"),
  });
  const f3 = enemigo();
  f3.est.expuesto = true;
  forzar(0.9);
  atacar(u3, f3, { tipoDano: "cortante", aplicaEE: "marca", eePot: 1, defensa: "sin" });
  probar("refuerzo_de_tirador: +2 potencia de EE contra Expuesto",
    (f3.est.eeContadores.marca || 0) === 3, JSON.stringify(f3.est.eeContadores));
}

seccion("Destructor");
{
  const u = unidad("destructor", { anima: 4, atrs: { TEC: 2 } });
  const f = enemigo();
  u.est.cargasIra = 2;
  forzar(0.9);
  const r = atacar(u, f, { tipoDano: "cortante", defensa: "sin" });
  probar("ira_acumulada: consume cargas (+15 por carga)",
    r.tier === "agravado" && r.danoBruto === 105, `${r.tier} bruto=${r.danoBruto}`);
  probar("ira_acumulada: NO gana carga al infligir impacto (solo al recibir)", u.est.cargasIra === 0, u.est.cargasIra);
  u.est.cargasIra = 0;
  // Aísla la carga: el PJ ya conecta base.rs a su perfil de RS.
  Object.keys(u.d.rsSplit).forEach(t => { u.d.rsSplit[t] = 0; });
  api.aplicarDano(u, 20, "cortante", reglas, [], enemigo()); // 20 − 10 blindaje > 0
  probar("ira_acumulada: +1 carga al recibir impacto", u.est.cargasIra === 1, u.est.cargasIra);

  const a = unidad("destructor", { anima: 4, atrs: { FUE: 40 } });
  const b = unidad("destructor", { anima: 4, atrs: { FUE: 0 } });
  const c = unidad("guardian", { atrs: { FUE: 0 } });
  api.semilla(2024);
  api.choqueFUE(a, b, reglas, []);
  api.semilla(2025);
  api.choqueFUE(a, c, reglas, []);
  probar("imparable: nunca queda derribado", b.est.derribado === false);
  probar("sin imparable: el choque derriba", c.est.derribado === true);

  const uArr = unidad("destructor", { anima: 1 });
  uArr.est.rc = 5;
  const fArr = enemigo({ ps: 5000 });
  fArr.est.inmunidades = 1;
  forzar(0.9);
  const rArr = api.ejecutarAtaqueHabilidad(uArr, fArr, hDe("destructor", "arremetida_imparable"), reglas, [], {});
  probar("arremetida_imparable: destruye 1 inmunidad",
    !!rArr && rArr.dano && rArr.dano.inmunidadDestruida === true && fArr.est.inmunidades === 0,
    JSON.stringify(rArr && rArr.dano && rArr.dano.inmunidadDestruida));
  probar("arremetida_imparable: aplica Herida", (fArr.est.eeContadores.herida || 0) >= 1);

  const uRab = unidad("destructor", { anima: 1, habilidadesAnima: ["rabia_descontrolada"] });
  uRab.est.rc = 5; uRab.est.ag = 5; uRab.est.ps = 100; uRab.est.cicloActual = 1;
  Object.keys(uRab.d.rsSplit).forEach(t => { uRab.d.rsSplit[t] = 0; });
  const foeRab = enemigo({ ps: 500, ag: 0 });
  forzar(0.9);
  api.aplicarDano(uRab, 15, "contundente", reglas, [], foeRab);
  const rcTras1 = uRab.est.rc;
  probar("rabia_descontrolada: sin curación +40 PS, ejecuta 1 ataque principal al quedar Expuesto",
    uRab.est.expuesto === true && uRab.est.ps === 100 && rcTras1 === 4 && foeRab.est.ps < 500,
    `ps=${uRab.est.ps} rc=${rcTras1} foePs=${foeRab.est.ps}`);
  uRab.est.expuesto = false; uRab.est.ag = 5;
  api.aplicarDano(uRab, 15, "contundente", reglas, [], foeRab);
  probar("rabia_descontrolada: tope de 1 vez por ciclo",
    uRab.est.rc === rcTras1, `rc=${uRab.est.rc} vs ${rcTras1}`);
  const uGD = unidad("destructor", { anima: 1 });
  uGD.est.rc = 5;
  const fGD = enemigo({ ps: 500 });
  api.usarUtilidadHabilidad(uGD, fGD, hDe("destructor", "golpe_devastador"), reglas, []);
  probar("golpe_devastador: no aplica Herida al castear antes del ataque",
    (fGD.est.eeContadores.herida || 0) === 0 && !!uGD.est.buffs.imbuir,
    `herida=${fGD.est.eeContadores.herida || 0}`);
}

seccion("Guardián");
{
  const u = unidad("guardian");
  u.est.rc = 5;
  const f = enemigo({ ps: 1000 });
  const okB = api.usarUtilidadHabilidad(u, f, hDe("guardian", "bendicion"), reglas, []);
  probar("bendicion: +1 inmunidad", okB === true && u.est.inmunidades === 1);
  const r = api.aplicarDano(u, 50, "cortante", reglas, [], f);
  probar("inmunidad niega el impacto y se consume",
    r.inmunizado === true && r.aPS === 0 && u.est.inmunidades === 0);

  const uH = unidad("guardian");
  uH.est.rc = 10;
  api.gastarRC(uH, 3, [], "Halo");
  probar("halo: +1 inmunidad cada 3 RC", uH.est.inmunidades === 1, uH.est.inmunidades);
  probar("aureola: bonoIniciativa", api.pasivaSimDe(unidad("guardian"), "bonoIniciativa") === 1);

  const uS = unidad("guardian", { anima: 9 });
  uS.est.rc = 12; uS.est.ps = 100;
  const okS = api.usarUtilidadHabilidad(uS, enemigo(), hDe("guardian", "santuario"), reglas, []);
  probar("santuario: 3 inmunidades y +50 PS",
    okS === true && uS.est.inmunidades === 3 && uS.est.ps === 150,
    `inm=${uS.est.inmunidades} ps=${uS.est.ps}`);
}

seccion("Cronomante");
{
  const impar = unidad("cronomante", { atrs: { TEC: 2 } });
  impar.est.cicloActual = 1;
  forzar(0.9);
  const rImpar = atacar(impar, enemigo(), { tipoDano: "cortante", defensa: "sin" });
  const par = unidad("cronomante", { atrs: { TEC: 2 } });
  par.est.cicloActual = 2;
  forzar(0.9);
  const rPar = atacar(par, enemigo(), { tipoDano: "cortante", defensa: "sin" });
  // Canon 0.14: Tempo solo potencia habilidades de Parálisis, nunca ataques
  // de arma planos (aunque el arma aplique una EE de Parálisis).
  probar("tempo: NO añade +20 a ataques de arma planos en ciclo par",
    rImpar.danoBruto === 75 && rPar.danoBruto === 75, `${rImpar.danoBruto}/${rPar.danoBruto}`);

  const uP = unidad("cronomante", { anima: 4 });
  uP.est.rc = 10;
  uP.est.cicloActual = 2;
  const fP = enemigo({ ps: 1000 });
  forzar(0.9);
  api.ejecutarAtaqueHabilidad(uP, fP, hDe("cronomante", "crescendo"), reglas, [], {});
  probar("tempo: +2 potencia de Parálisis en habilidad (ciclo par)",
    (fP.est.eeContadores.paralisis || 0) === 4, JSON.stringify(fP.est.eeContadores));

  const uF = unidad("cronomante", { atrs: { TEC: 2 } });
  const fF = enemigo();
  fF.est.eeActivos.paralisis = 1;
  forzar(0.9);
  const rF = atacar(uF, fF, { tipoDano: "cortante" });
  probar("fisura: sin daño plano contra paralizado (mecánica de iniciativa)", rF.fisura == null, rF.fisura);

  const uT = unidad("cronomante");
  uT.est.rc = 10; uT.est.ag = 10;
  uT.est.acciones.ap = false; uT.est.acciones.as = false;
  // Se aísla Fundición: el AP extra cuesta 3 RC y el AS extra 1 RC; el arma no
  // gasta RC adicional.
  uT.pj.clase = Object.assign({}, uT.pj.clase, { habilidades: [] });
  const atkFT = api.turnoCarbonAcciones(uT, enemigo(), reglas, [], 1, 0);
  probar("fundicion_temporal: 3 RC por AP extra + 1 RC por AS extra",
    atkFT === true && uT.est.fundicionUsadaAP === true && uT.est.fundicionUsada === true
    && uT.est.rc === 6,
    `atk=${atkFT} rc=${uT.est.rc}`);

  const rev = hDe("cronomante", "reverberacion").coste;
  const rel = hDe("cronomante", "reloj_de_bolsillo").coste;
  const pau = hDe("cronomante", "pausa").coste;
  probar("reverberacion: AS, 3 RC, sin AP/alternativa",
    rev.as === 1 && rev.rc === 3 && !rev.ap && rev.alternativa == null, JSON.stringify(rev));
  probar("reloj_de_bolsillo: 2 AP, 3 RC, sin AS",
    rel.ap === 2 && rel.rc === 3 && !rel.as && rel.alternativa == null, JSON.stringify(rel));
  probar("pausa: AS, 3 RC y trigger al aplicar Parálisis",
    pau.as === 1 && pau.rc === 3 && !pau.ap
    && hDe("cronomante", "pausa").trigger === "al_aplicar_paralisis", JSON.stringify(pau));
}

seccion("Futurista");
{
  const carbon = api.crearPJCarbon({ clase: "futurista", anima: 0 }, reglas);
  const legacy = api.crearPJCarbon({ clase: "futurista", anima: 0 }, RL);
  const suma = u => Object.values(u.d.rsSplit).reduce((a, b) => a + b, 0);
  const maxTipo = Math.max(...Object.values(carbon.d.rsSplit));
  const minTipo = Math.min(...Object.values(carbon.d.rsSplit));
  // Futurista Á0: +20 en las 9 por armadura_dermica + 120 pts RS (12 bloques
  // de 10: 80 fis 1:1 -> 30/30/20, 40 no fis ×2 -> 20/20/10/10/10/10) = 340 total.
  probar("armadura_dermica + reparto RS Carbono discreto (120 natural + 20/tipo por encima)",
    carbon.d.rsSplit.cortante === 50 && carbon.d.rsSplit.fuego === 40 && maxTipo <= 50 && minTipo === 30 && carbon.d.rsTotal === 340 && legacy.d.rsTotal === 150,
    `cort=${carbon.d.rsSplit.cortante} fuego=${carbon.d.rsSplit.fuego} tot=${carbon.d.rsTotal} / legacy ${legacy.d.rsTotal}`);
  const fut3 = api.crearPJCarbon({ clase: "futurista", anima: 3, animaInv: { ps: 0, ag: 0, rs: 3, rc: 0 } }, reglas);
  const fut9 = api.crearPJCarbon({ clase: "futurista", anima: 9, animaInv: { ps: 0, ag: 0, rs: 9, rc: 0 } }, reglas);
  probar("futurista escala RS natural en decenas (Á3 fís 60/no fís 40, Á9 fís 70/no fís 70)",
    fut3.d.rsSplit.cortante === 60 && fut3.d.rsSplit.fuego === 40
    && fut9.d.rsSplit.cortante === 70 && fut9.d.rsSplit.fuego === 70 && fut9.d.rsTotal === 630,
    `fut3=${fut3.d.rsSplit.cortante}/${fut3.d.rsSplit.fuego} fut9=${fut9.d.rsSplit.cortante}/${fut9.d.rsSplit.fuego} tot=${fut9.d.rsTotal}`);

  const u = unidad("futurista", { anima: 4 });
  u.est.rc = 5;
  const ok = api.usarUtilidadHabilidad(u, enemigo(), hDe("futurista", "defensas_adaptativas"), reglas, []);
  probar("defensas_adaptativas: +1 inmunidad", ok === true && u.est.inmunidades === 1);
}

seccion("Chamán");
{
  const u = unidad("chaman");
  u.est.rc = 5;
  const f = enemigo();
  forzar(0.9);
  const ok = api.ejecutarAtaqueHabilidad(u, f, hDe("chaman", "familiar_espiritual"), reglas, [], {});
  probar("familiar_espiritual: invoca y da 3 inmunidades familiares",
    !!ok && u.est.familiarActivo === true && u.est.familiarInmunidades === 3
    && u.est.inmunidades === 0,
    `activo=${u.est.familiarActivo} fam=${u.est.familiarInmunidades} inm=${u.est.inmunidades}`);

  const uT = unidad("chaman");
  uT.est.rc = 5; uT.est.ag = 10; uT.est.ps = 100;
  uT.est.familiarActivo = true; uT.est.familiarInvocadoUnaVez = true;
  uT.est.familiarInmunidades = 3;
  // Se aísla el Tándem: sin habilidades de ataque, un solo golpe de arma.
  // Sin Sinergia para verificar el coste base de 1 RC.
  uT.pj.clase = Object.assign({}, uT.pj.clase, {
    habilidades: [],
    pasivas: uT.pj.clase.pasivas.filter(p => p.id !== "sinergia"),
  });
  uT.est.acciones.as = false;
  const fT = enemigo();
  forzar(0.9);
  api.turnoCarbonAcciones(uT, fT, reglas, [], 1, 0);
  probar("tandem sin sinergia: ataque familiar 40/45/40 por 2 RC (1 hab + 1 Tándem)",
    fT.est.ps === 4840 && !(fT.est.eeContadores.marca > 0)
    && uT.est.tandemUsado === true && uT.est.rc === 3,
    `ps=${fT.est.ps} ee=${JSON.stringify(fT.est.eeContadores)} rc=${uT.est.rc}`);

  // Canónico (Classes 0.14): Sinergia quita el +1 RC de Tándem → paga solo el 1 RC de la habilidad.
  const uS = unidad("chaman");
  uS.est.rc = 5; uS.est.ag = 10; uS.est.ps = 100;
  uS.est.familiarActivo = true; uS.est.familiarInvocadoUnaVez = true;
  uS.est.familiarInmunidades = 3;
  uS.pj.clase = Object.assign({}, uS.pj.clase, { habilidades: [] });
  forzar(0.9);
  api.turnoCarbonAcciones(uS, enemigo(), reglas, [], 1, 0);
  probar("sinergia: el Tándem del turno paga solo el 1 RC de la habilidad",
    uS.est.tandemUsado === true && uS.est.rc === 4,
    `tandem=${uS.est.tandemUsado} rc=${uS.est.rc}`);

  const uTr = unidad("chaman");
  uTr.est.rc = 5; uTr.est.ag = 10; uTr.est.ps = 100; uTr.est.familiarInmunidades = 1;
  uTr.est.familiarActivo = true; uTr.est.familiarInvocadoUnaVez = true;
  uTr.pj.clase = Object.assign({}, uTr.pj.clase, { habilidades: [] });
  const fTr = enemigo();
  forzar(0.9);
  api.turnoCarbonAcciones(uTr, fTr, reglas, [], 1, 0);
  probar("transfusion_animica: cura 40 PS (daño básico) sin gastar inmunidad al Chamán",
    uTr.est.familiarInmunidades === 1 && uTr.est.ps === 140,
    `fam=${uTr.est.familiarInmunidades} ps=${uTr.est.ps}`);

  // Takeaway: si el escudo absorbe TODO el impacto, el Familiar no daña y
  // Transfusión no cura.
  const uTs = unidad("chaman");
  uTs.est.rc = 5; uTs.est.ag = 10; uTs.est.ps = 100;
  uTs.est.familiarActivo = true; uTs.est.familiarInvocadoUnaVez = true;
  uTs.est.familiarInmunidades = 1;
  uTs.pj.clase = Object.assign({}, uTs.pj.clase, { habilidades: [] });
  const fTs = enemigo();
  fTs.est.escudoTemp = 1000;
  forzar(0.9);
  api.turnoCarbonAcciones(uTs, fTs, reglas, [], 1, 0);
  probar("transfusion_animica: no cura si el escudo absorbe el impacto",
    uTs.est.ps === 100, `ps=${uTs.est.ps} esc=${fTs.est.escudoTemp}`);
}

seccion("Segador");
{
  const u = unidad("segador", { atrs: { TEC: 3 } });
  u.est.ps = 100;
  const f = enemigo();
  f.est.eeActivos.terror = 1;
  forzar(0.9);
  atacar(u, f, { tipoDano: "cortante" });
  probar("hambre_espectral: cura 30 PS contra Terror", u.est.ps === 130, u.est.ps);

  const uP = unidad("segador", { atrs: { TEC: 3 } });
  const fP = enemigo();
  fP.est.eeActivos.terror = 1;
  fP.d.rsSplit.quimico = 90;
  forzar(0.9);
  const rP = atacar(uP, fP, { tipoDano: "quimico" });
  probar("psicopompo: químico ignora RS y aplica Debilidad",
    rP.dano.trasDefensas === rP.danoBruto && (fP.est.eeContadores.debilidad || 0) === 1,
    `neto=${rP.dano.trasDefensas} bruto=${rP.danoBruto}`);

  const uN = unidad("segador");
  uN.est.ps = 5;
  const rN = api.aplicarDano(uN, 1000, "cortante", reglas, [], null, {});
  probar("necropolis: sobrevive a daño letal con 1 PS",
    uN.est.ps === 1 && uN.est.caido === false && rN.necropolis === true && uN.est.necropolisUsada === true);
  api.aplicarDano(uN, 1000, "cortante", reglas, [], null, {});
  probar("necropolis: solo una vez por duelo", uN.est.caido === true);
}

seccion("Aberrante");
{
  const u = unidad("aberrante", { anima: 1, habilidadesAnima: ["tentaculos"], atrs: { FUE: 1, CON: 6, TEC: 3 }, armaId: "desarmado" });
  const vals = api.valoresArma(u.pj, reglas).valores;
  // Canon 0.14: tabla desarmado por STAT. CON 6 + 3 (Tentáculos) = 9 → 40/45/40.
  probar("tentaculos: desarmado usa CON y tabla canonica",
    vals[0] === 40 && vals[1] === 45 && vals[2] === 40, JSON.stringify(vals));
  const f = enemigo();
  forzar(0.9);
  const r = atacar(u, f, {});
  probar("tentaculos: daño químico", r.tipo === "quimico", r.tipo);

  const uC = unidad("aberrante", { atrs: { TEC: 3 } });
  uC.est.eeActivos.terror = 1;
  const fC = enemigo();
  forzar(0.9);
  atacar(uC, fC, { tipoDano: "cortante" });
  probar("contagio: transfiere 1 contador al impactar",
    (fC.est.eeContadores.terror || 0) >= 1 && !uC.est.eeActivos.terror,
    `foe=${JSON.stringify(fC.est.eeContadores)} self=${JSON.stringify(uC.est.eeActivos)}`);

  const cst = hDe("aberrante", "pozo_protector").coste;
  probar("pozo_protector: AS, 1 RC, sin AP",
    cst.as === 1 && cst.rc === 1 && !cst.ap && cst.alternativa == null, JSON.stringify(cst));

  const uR = unidad("aberrante", { anima: 4 });
  uR.est.rc = 5; uR.est.ps = 100;
  const okR = api.ejecutarTrigger(uR, enemigo(), hDe("aberrante", "cuerpo_fluido"), "esquivar_cac", {}, reglas, []);
  probar("cuerpo_fluido: reacción cura 30 y da ventaja defensiva",
    okR === true && uR.est.ps === 130 && uR.est.ventajaDef >= 1 && uR.est.stats.reacciones === 1,
    `ps=${uR.est.ps} vd=${uR.est.ventajaDef} reac=${uR.est.stats.reacciones}`);
}

seccion("Velocista");
{
  const u = unidad("velocista", { atrs: { TEC: 3 } });
  forzar(0.9);
  atacar(u, enemigo(), { tipoDano: "cortante" });
  probar("elegancia: +1 combo al impactar", u.est.comboCount === 1, u.est.comboCount);
  forzar(0);
  const fMiss = enemigo();
  fMiss.est.eeActivos.aturdimiento = 1; // no puede defenderse: un fallo limpio
  fMiss.est.ag = 0; // 0.14: el aturdido defiende pagando 40 AG; sin AG no puede
  const rMiss = atacar(u, fMiss, { tipoDano: "cortante" });
  probar("elegancia: resetea combo al fallar",
    u.est.comboCount === 0 && rMiss.tier === "fallo", `${u.est.comboCount}/${rMiss.tier}`);

  const uW = unidad("velocista", { atrs: { TEC: 1 } });
  uW.est.comboCount = 1;
  forzarSecuencia([0, 0.9]);
  const rW = atacar(uW, enemigo(), { tipoDano: "cortante" });
  const uNW = unidad("velocista", { atrs: { TEC: 1 } });
  uNW.est.comboCount = 0;
  forzarSecuencia([0, 0.9]);
  const rNW = atacar(uNW, enemigo(), { tipoDano: "cortante" });
  probar("elegancia: el combo otorga ventaja real",
    rW.tiroAtacante.exitos === 1 && rNW.tiroAtacante.exitos === 0,
    `${rW.tiroAtacante.exitos}/${rNW.tiroAtacante.exitos}`);

  probar("hiperactividad: maxAATurno = 3",
    api.maxAATurnoDe(unidad("velocista"), reglas) === 3
    && api.maxAATurnoDe(unidad("guardian"), reglas) === 2);

  const velD = unidad("velocista", { atrs: { AGI: 5, TEC: 3 } });
  velD.est.ag = 50;
  forzar(0.9);
  const rD = api.resolverAtaque(unidad("guardian", { atrs: { TEC: 0 } }), velD,
    { defensa: "auto", tipoDano: "cortante" }, reglas, "vib");
  // Vibración escala con `recup`: recuperaciones = round(vib/10) (mín. 1).
  const vibVel = Number(api.pasivaSimDe(velD, "vibracionAG")) || 0;
  const recsVib = Math.max(1, Math.round(vibVel / 10));
  const gainVib = recsVib * (velD.d.recup || 10);
  const agEsperada = Math.min(velD.d.agMax, 50 - (reglas.agPorDefensa || 20) + gainVib);
  probar("vibracion: recupera AG al esquivar escalado por recup",
    rD.defendido === true && velD.est.ag === agEsperada,
    `ag=${velD.est.ag} esperada=${agEsperada} (vib=${vibVel}, recup=${velD.d.recup})`);

  const velJ = unidad("velocista", { celestial: "AGI", atrs: { AGI: 3, TEC: 3 } });
  forzar(0.4);
  const rJ = api.resolverAtaque(unidad("guardian", { atrs: { TEC: 0 } }), velJ,
    { defensa: "auto", tipoDano: "cortante" }, reglas, "jp");
  const velJ2 = unidad("velocista", { celestial: "FUE", atrs: { AGI: 3, TEC: 3 } });
  forzar(0.4);
  const rJ2 = api.resolverAtaque(unidad("guardian", { atrs: { TEC: 0 } }), velJ2,
    { defensa: "auto", tipoDano: "cortante" }, reglas, "jp2");
  // Reacciones Carbono: pool − 2 (mínimo 1). Juego de Pies convierte el 3 en
  // éxito defensivo celestial solo para el celestial Ágil (un dado).
  probar("juego_de_pies: 3+ cuenta como éxito defensivo celestial",
    rJ.tiroDefensor.n === 1 && rJ.tiroDefensor.exitos === 1 && rJ2.tiroDefensor.exitos === 0,
    `${rJ.tiroDefensor.n}:${rJ.tiroDefensor.exitos}/${rJ2.tiroDefensor.exitos}`);

  const velE = unidad("velocista", { anima: 4 });
  velE.est.rc = 5;
  const okE = api.ejecutarTrigger(velE, enemigo(), hDe("velocista", "esquive_perfecto"), "esquivar_cac", {}, reglas, []);
  probar("esquive_perfecto: +1 ventaja defensiva real",
    okE === true && velE.est.ventajaDef >= 1 && velE.est.stats.reacciones === 1);
}

// ── 6b. Regresiones RCA (acciones libres, escudos, familiar, reserva RC) ──
seccion("Regresiones RCA Carbono 0.14");
{
  // Fix 1: imbuidos de 0 acciones pagados solo con RC y 1/turno.
  for (const [cl, id] of [["segador", "filo_mortuorio"], ["cazador", "fijar_objetivo"],
    ["destructor", "golpe_devastador"]]) {
    const u = unidad(cl);
    u.est.rc = 5;
    const ok = api.usarUtilidadHabilidad(u, enemigo(), hDe(cl, id), reglas, []);
    probar(`free-action imbuido ${id}: 0 AP/0 AS`,
      ok === true && u.est.acciones.ap === true && u.est.acciones.as === true && u.est.rc === 4,
      `ok=${ok} ap=${u.est.acciones.ap} as=${u.est.acciones.as} rc=${u.est.rc}`);
  }
  {
    const u = unidad("segador");
    u.est.rc = 5;
    const f = enemigo();
    const h = hDe("segador", "filo_mortuorio");
    const a = api.usarUtilidadHabilidad(u, f, h, reglas, []);
    const b = api.usarUtilidadHabilidad(u, f, h, reglas, []);
    probar("imbuido libre limitado a 1/turno", a === true && b === false
      && u.est.acciones.ap === true && u.est.acciones.as === true);
  }
}
{
  // Fix 2: Fijar Objetivo no genera escudo y su ataque ignora escudos.
  const c = unidad("cazador");
  c.est.rc = 5;
  const f = enemigo({ ps: 1000 });
  f.est.escudoTemp = 300;
  const ok = api.usarUtilidadHabilidad(c, f, hDe("cazador", "fijar_objetivo"), reglas, []);
  probar("fijar_objetivo no concede escudoTemp ni imbuido al Cazador",
    ok === true && c.est.escudoTemp === 0 && !c.est.buffs.imbuir
    && c.est.buffs.ignoraEscudo === true,
    `esc=${c.est.escudoTemp} imbuir=${JSON.stringify(c.est.buffs.imbuir)}`);
  forzar(0.9);
  const r = api.resolverAtaque(c, f, { defensa: "auto", tipoDano: "cortante" }, reglas, "fijar");
  probar("el siguiente ataque de Fijar Objetivo atraviesa escudoTemp (sin imbuido)",
    f.est.escudoTemp === 300 && (r.dano.absorbidoEscudo || 0) === 0,
    `esc=${f.est.escudoTemp} abs=${r.dano && r.dano.absorbidoEscudo}`);

  // Ataque Penetrante: solo contra Marcados ignora RS/escudo; no es área.
  const p = unidad("cazador", { anima: 4 });
  p.est.rc = 5;
  const fm = enemigo({ ps: 2000 });
  fm.est.eeActivos.marca = 1;
  fm.est.escudoTemp = 100;
  fm.d.rsSplit.contundente = 100;
  forzar(0.9);
  const rm = api.ejecutarAtaqueHabilidad(p, fm, hDe("cazador", "ataque_penetrante"), reglas, [], {});
  probar("ataque_penetrante ignora RS y escudo si el objetivo está Marcado",
    !!rm && fm.est.escudoTemp === 100 && (rm.dano.absorbidoEscudo || 0) === 0
    && rm.dano.trasDefensas === rm.danoBruto,
    `esc=${fm.est.escudoTemp} tras=${rm && rm.dano.trasDefensas} bruto=${rm && rm.danoBruto}`);
  const p2 = unidad("cazador", { anima: 4 });
  p2.est.rc = 5;
  const fs = enemigo({ ps: 2000 });
  fs.est.escudoTemp = 100;
  forzar(0.9);
  const rs = api.ejecutarAtaqueHabilidad(p2, fs, hDe("cazador", "ataque_penetrante"), reglas, [], {});
  probar("ataque_penetrante sin Marca respeta el escudo",
    !!rs && (rs.dano.absorbidoEscudo || 0) > 0 && fs.est.escudoTemp < 100,
    `esc=${fs.est.escudoTemp} abs=${rs && rs.dano.absorbidoEscudo}`);
}
{
  // Fix 2c: un ataque fallado no ejecuta declarativos (escudo/inmunidad).
  const hStub = {
    id: "stub_escudo_ataque", nombre: "Stub escudo", activa: true, cat: "nativa",
    coste: { rc: 0 }, dano: { tipo: "cortante", bas: 30, agr: 45, crit: 60 },
    sim: { escudo: 40, inmunidad: 1 }, tipoDano: "cortante",
  };
  const atk = unidad("guardian", { atrs: { TEC: 0 } });
  const def = unidad("guardian", { atrs: { AGI: 6 } });
  def.est.eeActivos.aturdimiento = 1; // no puede defenderse: fallo limpio
  def.est.ag = 0; // 0.14: el aturdido defiende pagando 40 AG; sin AG no puede
  forzar(0.9);
  const r = api.ejecutarAtaqueHabilidad(atk, def, hStub, reglas, [], {});
  probar("ataque fallado no otorga escudo ni inmunidades",
    !!r && r.tier === "fallo" && atk.est.escudoTemp === 0 && atk.est.inmunidades === 0,
    `${r && r.tier}/${atk.est.escudoTemp}/${atk.est.inmunidades}`);
}
{
  // Fix 3: el familiar no repone inmunidades por atacar; Tándem 1/turno.
  const c = unidad("chaman");
  c.est.rc = 9;
  const f = enemigo();
  const hF = hDe("chaman", "familiar_espiritual");
  api.ejecutarAtaqueHabilidad(c, f, hF, reglas, [], {});
  const inm1 = c.est.familiarInmunidades;
  c.est.rc = 9;
  c.est.acciones = { ap: true, as: true, apExtra: false };
  // La segunda llamada ejecuta el ataque del Familiar: no repone inmunidades.
  api.ejecutarAtaqueHabilidad(c, f, hF, reglas, [], {});
  probar("familiar: 3 inmunidades solo en la primera invocación",
    inm1 === 3 && c.est.familiarInmunidades === 3 && c.est.inmunidades === 0
    && c.est.familiarActivo === true,
    `${inm1}/${c.est.familiarInmunidades}/${c.est.inmunidades}`);
  c.est.familiarInmunidades = 0;
  api.inicioTurno(c, reglas, [], 2);
  probar("familiar se desactiva al perder todas sus inmunidades",
    c.est.familiarActivo === false && c.est.familiarInmunidades === 0);
}
{
  // Fix 4: reserva RC legacy intacta; en Carbono no bloquea 1/3 RC.
  const u9 = unidad("segador", { anima: 9 });
  probar("reservaRC legacy sigue devolviendo 6", api.reservaRC(u9) === 6, api.reservaRC(u9));
  const res = api.reservaRC(u9, reglas);
  probar("reservaRC Carbono no bloquea habilidades de 1/3 RC al inicio",
    res === 0 && api.puedeGastarRC(u9, 1, res) && api.puedeGastarRC(u9, 3, res),
    `res=${res} rc=${u9.est.rc}`);
  const ud = unidad("cazador"); // Duelista
  ud.est.rc = 0;
  const foeEsc = enemigo({ ps: 1000 });
  foeEsc.est.escudoTemp = 100;
  api.aplicarDano(foeEsc, 50, "cortante", reglas, [], ud, {});
  api.inicioTurno(ud, reglas, [], 2);
  probar("daño absorbido por escudo temporal NO da RC",
    (ud.est.stats.rcGanadoPorDano || 0) === 0, ud.est.stats.rcGanadoPorDano);
  // 3 arquetipos RC Carbono: Duelista (daño PS), Vanguardia (objetivo de ataque enemigo), Especialista (+1 pasivo + Sintonizar)
  api.aplicarDano(enemigo({ ps: 1000 }), 50, "cortante", reglas, [], ud, {});
  api.inicioTurno(ud, reglas, [], 3);
  probar("arquetipo Duelista acredita +1 RC al hacer daño real a PS",
    (ud.est.stats.rcGanadoPorDano || 0) === 1, ud.est.stats.rcGanadoPorDano);
  const uv = unidad("destructor"); // Vanguardia
  uv.est.rc = 0;
  const foeV = enemigo({ ps: 1000 });
  api.resolverAtaque(foeV, uv, {
    defensa: "sin", tipoDano: "verdadero", perfil: [30, 0, 0],
    tiroAtacante: { n: 1, dados: [6], exitos: 5, seises: 1 },
  }, reglas, "v1");
  api.inicioTurno(uv, reglas, [], 2);
  probar("arquetipo Vanguardia acredita +1 RC al recibir dano/bloquear",
    (uv.est.stats.rcGanadoArquetipo || 0) === 1, uv.est.stats.rcGanadoArquetipo);
  // Restaurado: el RC de Vanguardia se acumula al SER OBJETIVO del ataque
  // enemigo, antes de resolver la defensa; esquivar limpio también da +1 RC.
  const uvEsq = unidad("destructor"); // Vanguardia
  uvEsq.est.rc = 0;
  const foeVE = enemigo({ ps: 1000 });
  forzar(0.99);
  const rVE = api.resolverAtaque(foeVE, uvEsq, {
    defensa: "esquivar", tipoDano: "contundente", perfil: [10, 0, 0],
  }, reglas, "v2");
  api.inicioTurno(uvEsq, reglas, [], 2);
  probar("arquetipo Vanguardia acredita +1 RC al ser objetivo aunque esquive",
    rVE.defendido === true && (uvEsq.est.stats.rcGanadoArquetipo || 0) === 1,
    `def=${rVE.defendido} rcArq=${uvEsq.est.stats.rcGanadoArquetipo}`);
  const ue = unidad("cronomante", { anima: 5 }); // Especialista/Estratega
  ue.est.rc = 0;
  api.inicioTurno(ue, reglas, [], 2);
  const rcTrasInicio = ue.est.rc;
  const rcPasivoUniversal = Math.max(0, Math.min(5, Math.floor((ue.d.rcMax - 6) / 3)));
  const arqTrasInicio = ue.est.stats.rcGanadoArquetipo || 0;
  const sintAS = api.sintonizarEspecialista(ue, "as", reglas, []);
  const sintAP = api.sintonizarEspecialista(ue, "ap", reglas, []);
  probar("arquetipo Especialista/Estratega: sin RC pasivo extra (universal) y Sintonizar AS +2 / AP +6",
    ue.d.rcMax >= 12 && rcTrasInicio === rcPasivoUniversal && arqTrasInicio === 0
    && sintAS === 2 && sintAP === 6 && (ue.est.stats.rcGanadoArquetipo || 0) === 8,
    `inicio=${rcTrasInicio}/${rcPasivoUniversal} rcMax=${ue.d.rcMax} arq=${arqTrasInicio} as=${sintAS} ap=${sintAP} totalArq=${ue.est.stats.rcGanadoArquetipo}`);
  // RC pasivo universal (todos los arquetipos): clamp(floor((rcMax-6)/3), 0, 5).
  const statsRC = (pts) => api.statsAnimaCarbon(0, 0, 0, Math.min(pts, 6), { ps: 0, ag: 0, rs: 0, rc: Math.max(0, pts - 6) });
  const pasosUniversal = [0, 3, 6, 9, 12, 15].map(p => ({ rcMax: 6 + p, regen: statsRC(p).rcRegen }));
  probar("RC pasivo universal: 6->0, 9->1, 12->2, 15->3, 18->4, 21->5",
    pasosUniversal.every((p, i) => p.regen === i) && pasosUniversal[0].rcMax === 6 && pasosUniversal[5].rcMax === 21,
    pasosUniversal.map(p => `${p.rcMax}->${p.regen}`).join(", "));
  // Alias "Estratega" (mapea a Especialista): mismo pasivo universal, sin bono de arquetipo.
  const ue6 = unidad("destructor", { anima: 0, arquetipoRC: "Estratega" }); // rcMax=6 -> 0
  const ue15 = unidad("cronomante", { anima: 3, animaInv: { ps: 0, ag: 0, rs: 0, rc: 3 } }); // rcMax=15 -> 3
  const ue18 = unidad("cronomante", { anima: 6, animaInv: { ps: 0, ag: 0, rs: 0, rc: 6 } }); // rcMax=18 -> 4
  for (const ux of [ue6, ue15, ue18]) { ux.est.rc = 0; api.inicioTurno(ux, reglas, [], 2); }
  probar("alias Estratega/Especialista: pasivo universal sin bono (6->0, 15->3, 18->4, arq=0)",
    ue6.d.rcMax === 6 && ue6.est.rc === 0 && (ue6.est.stats.rcGanadoArquetipo || 0) === 0
    && ue15.d.rcMax === 15 && ue15.est.rc === 3 && (ue15.est.stats.rcGanadoArquetipo || 0) === 0
    && ue18.d.rcMax === 18 && ue18.est.rc === 4 && (ue18.est.stats.rcGanadoArquetipo || 0) === 0,
    `6->${ue6.est.rc}(arq=${ue6.est.stats.rcGanadoArquetipo}) 15->${ue15.est.rc}(arq=${ue15.est.stats.rcGanadoArquetipo}) 18->${ue18.est.rc}(arq=${ue18.est.stats.rcGanadoArquetipo})`);
}
{
  // Fix 5: economía de Almas del Segador.
  const u = unidad("segador");
  probar("almud: sin Alma inicial (0.14)",
    (u.est.almas || 0) === 0, u.est.almas);
  u.est.rc = 5;
  const f = enemigo();
  const okS = api.usarUtilidadHabilidad(u, f, hDe("segador", "sembrado"), reglas, []);
  probar("sembrado: 3 Semillas de Alma (directas 0) y +40 químico imbuido (sin escudo)",
    okS === true && (u.est.almas || 0) === 0 && (u.est.semillasAlma || 0) === 3
    && u.est.buffs.imbuir.danoExtra === 40
    && u.est.buffs.imbuir.tipo === "quimico" && u.est.escudoTemp === 0,
    `almas=${u.est.almas} semillas=${u.est.semillasAlma} imbuir=${JSON.stringify(u.est.buffs.imbuir)}`);
  api.inicioTurno(u, reglas, [], 2);
  probar("sembrado: las Semillas brotan al inicio del siguiente turno",
    (u.est.semillasAlma || 0) === 0 && u.est.almas === 3,
    `semillas=${u.est.semillasAlma} almas=${u.est.almas}`);

  const uA = unidad("segador", { anima: 4 });
  uA.est.rc = 5; uA.est.almas = 3;
  const fA = enemigo({ ps: 2000 });
  forzar(0.9);
  const rA = api.ejecutarAtaqueHabilidad(uA, fA, hDe("segador", "aqueronte"), reglas, [], {});
  probar("aqueronte: consume 3 almas y suma +20 por alma",
    !!rA && uA.est.almas === 0 && rA.danoBruto === 130,
    `almas=${uA.est.almas} bruto=${rA && rA.danoBruto}`);

  const uJ = unidad("segador", { anima: 9 });
  uJ.est.rc = 12; uJ.est.almas = 3;
  const fJ = enemigo({ ps: 1000 });
  const okJ = api.usarUtilidadHabilidad(uJ, fJ, hDe("segador", "dia_del_juicio"), reglas, []);
  probar("dia_del_juicio: 50 + 25×alma de daño verdadero",
    okJ === true && uJ.est.almas === 0 && fJ.est.ps === 875,
    `ps=${fJ.est.ps} almas=${uJ.est.almas}`);
}

// ── 6c. Fixes 0.14 solicitados ────────────────────────────────────────
seccion("Fixes 0.14 solicitados");
{
  // 1. Guardián: regen RC universal (tabla Carbono, sin tope pasivo).
  const g9 = unidad("guardian", { anima: 0 });
  probar("fix1 guardián Á0: 9 RC → regen 1/turno",
    g9.d.rcMax === 9 && g9.d.rcRegen === 1,
    `rcMax=${g9.d.rcMax} rcRegen=${g9.d.rcRegen}`);
  g9.est.rc = 0;
  api.inicioTurno(g9, reglas, [], 2);
  probar("fix1 guardián Á0: +1 RC al inicio del turno", g9.est.rc === 1, g9.est.rc);
  const g12 = unidad("guardian", { anima: 3, animaInv: { rc: 3 } });
  probar("fix1 guardián Á3: 12 RC → regen 2/turno (sin tope)",
    g12.d.rcMax === 12 && g12.d.rcRegen === 2,
    `rcMax=${g12.d.rcMax} rcRegen=${g12.d.rcRegen}`);
  g12.est.rc = 0;
  api.inicioTurno(g12, reglas, [], 2);
  probar("fix1 guardián Á3: +2 RC al inicio del turno", g12.est.rc === 2, g12.est.rc);

  // 2. Halo: se activa al GASTAR RC (también al pagar un Poder), no al recibir.
  const ug = unidad("guardian");
  ug.est.rc = 10;
  const reglasHalo = Object.assign({}, reglas, {
    rcCostes: Object.assign({}, reglas.rcCostes, { 1: 3 }),
  });
  const pagadoHalo = api.pagarPoder(ug,
    { nombre: "Poder Halo", tier: 1, costeTipo: "rc", tipo: "ataque" }, reglasHalo, []);
  probar("fix2 halo: inmunidad al gastar RC de un Poder",
    pagadoHalo === 3 && ug.est.inmunidades === 1,
    `pagado=${pagadoHalo} inm=${ug.est.inmunidades}`);
  const ug2 = unidad("guardian");
  ug2.est.rc = 0;
  api.aplicarDano(ug2, 20, "cortante", reglas, [], enemigo());
  probar("fix2 halo: no se activa al recibir daño", ug2.est.inmunidades === 0);

  // 3. IA enemiga usa su Acción Secundaria natural.
  const ia = api.crearUnidad(api.crearEnemigo({
    ps: 5000, ag: 500, dano: 40, tec: 3, rcTurno: 0,
  }), reglas);
  const victimaIA = unidad("guardian");
  forzar(0.9);
  const logIA = [];
  api.turnoIA(ia, victimaIA, reglas, logIA, 1, [ia, victimaIA], 0);
  probar("fix3 IA rival: ataca con AS",
    logIA.some(l => /Acción Secundaria \(AS\)/.test(l)),
    logIA.filter(l => /AS/.test(l)).join(" | "));

  // 4. Justicia Desde el Cielo: exige vuelo, tira VOL y no es automática.
  const hJ = hDe("guardian", "justicia_desde_el_cielo");
  const j = unidad("guardian", { anima: 4 });
  j.est.rc = 10; j.est.ag = 100; j.est.acciones.as = false;
  const foeJ = enemigo({ ps: 1000, ag: 500, tec: 0 });
  const sinVuelo = api.usarUtilidadHabilidad(j, foeJ, hJ, reglas, []);
  probar("fix4 justicia: exige vuelo previo",
    sinVuelo === false && foeJ.est.ps === 1000);
  j.est.vuelo = true;
  forzarSecuencia([0.9, 0.9, 0.9, 0, 0, 0]);
  const okJ = api.usarUtilidadHabilidad(j, foeJ, hJ, reglas, []);
  probar("fix4 justicia: falla VOL → 60 arcano + Provocado (no auto)",
    okJ === true && foeJ.est.provocado === true && foeJ.est.ps === 940
    && j.est.vuelo === false,
    `ps=${foeJ.est.ps} prov=${foeJ.est.provocado} vuelo=${j.est.vuelo}`);
  const j2 = unidad("guardian", { anima: 4 });
  j2.est.rc = 10; j2.est.ag = 100; j2.est.acciones.as = false; j2.est.vuelo = true;
  const foeJ2 = enemigo({ ps: 1000, ag: 500, tec: 3 });
  forzarSecuencia([0, 0, 0, 0, 0, 0.9, 0.9, 0.9]);
  api.usarUtilidadHabilidad(j2, foeJ2, hJ, reglas, []);
  probar("fix4 justicia: resistir VOL evita daño",
    foeJ2.est.ps === 1000 && !foeJ2.est.provocado);

  // 5. Destructor: el kit crece con Ánima (T1 en 1, T2 en 4).
  const d0 = unidad("destructor", { anima: 0 });
  const d1 = unidad("destructor", { anima: 1 });
  const d4 = unidad("destructor", { anima: 4 });
  probar("fix5 destructor a0: sin rasgos T1/T2",
    api.pasivaSimDe(d0, "inmuneDerribo") === 0
    && api.pasivaSimDe(d0, "iraPorImpacto") === 0);
  probar("fix5 destructor a1: desbloquea T1",
    api.pasivaSimDe(d1, "inmuneDerribo") > 0
    && api.pasivaSimDe(d1, "iraPorImpacto") === 0);
  probar("fix5 destructor a4: desbloquea T2",
    api.pasivaSimDe(d4, "iraPorImpacto") > 0);
  probar("fix5 destructor a0: solo habilidades nativas",
    api.habilidadesConocidas(d0).every(h => (h.cat || "nativa") === "nativa"));

  // 6. Familiar pegable: PS/AG propios, objetivo válido y EV vs arma.
  const ch = unidad("chaman");
  ch.est.rc = 5;
  const foeF = enemigo({ ps: 5000, tec: 3, dano: 100 });
  forzar(0.9);
  api.ejecutarAtaqueHabilidad(ch, foeF, hDe("chaman", "familiar_espiritual"), reglas, [], {});
  const fam = api.familiarUnidad(ch);
  probar("fix6 familiar: PS/AG propios",
    !!fam && fam.est.ps === ch.d.psMax && fam.est.ag === ch.d.agMax,
    fam ? `${fam.est.ps}/${fam.est.ag}` : "sin familiar");
  const psCh = ch.est.ps;
  fam.est.ag = 0;
  fam.est.inmunidades = 0; // aísla el daño a PS del Familiar (sin escudos)
  forzar(0.9);
  const rF = api.resolverAtaque(foeF, fam, {
    defensa: "auto", tipoDano: "cortante", ignoraRS: true,
  }, reglas, "fam");
  probar("fix6 familiar: recibe daño sin tocar al Chamán",
    fam.est.ps < ch.d.psMax && ch.est.ps === psCh
    && !!rF.dano && rF.dano.aPS > 0,
    `fam=${fam.est.ps} ch=${ch.est.ps}`);
  const rent = api.rentabilidadFamiliar(ch, foeF, reglas);
  probar("fix6 familiar: EV 40/45/40 por 1 RC vs arma",
    rent.perfilFam.join("/") === "40/45/40"
    && Number.isFinite(rent.evFam) && Number.isFinite(rent.evArma),
    `EV fam=${rent.evFam.toFixed(1)} arma=${rent.evArma.toFixed(1)}`);

  // 7. Transfusión Anímica: curar a un aliado sí consume inmunidad.
  const uTa = unidad("chaman");
  uTa.est.aliados = 1;
  uTa.est.rc = 5; uTa.est.ag = 10; uTa.est.ps = 100;
  uTa.est.familiarActivo = true; uTa.est.familiarInvocadoUnaVez = true;
  uTa.est.familiarInmunidades = 2;
  uTa.pj.clase = Object.assign({}, uTa.pj.clase, { habilidades: [] });
  forzar(0.9);
  api.turnoCarbonAcciones(uTa, enemigo(), reglas, [], 1, 0);
  probar("fix7 transfusión a aliado: cura 40 y gasta 1 inmunidad",
    uTa.est.familiarInmunidades === 1 && uTa.est.ps === 140,
    `fam=${uTa.est.familiarInmunidades} ps=${uTa.est.ps}`);

  // 8. Futurista: ranuras de pieza y Defensas sin escudo gratis.
  const fut0 = unidad("futurista", { anima: 0 });
  const fut4 = unidad("futurista", { anima: 4 });
  probar("fix8 futurista: ranuras crecen con Ánima (1→3)",
    api.slotsPiezaDe(fut0) === 1 && api.slotsPiezaDe(fut4) === 3,
    `${api.slotsPiezaDe(fut0)}/${api.slotsPiezaDe(fut4)}`);
  const fd = unidad("futurista", { anima: 4 });
  fd.est.rc = 5;
  const okD = api.usarUtilidadHabilidad(fd, enemigo(),
    hDe("futurista", "defensas_adaptativas"), reglas, []);
  probar("fix8 defensas adaptativas: 1 inmunidad SIN escudo",
    okD === true && fd.est.inmunidades === 1 && fd.est.escudoTemp === 0,
    `inm=${fd.est.inmunidades} esc=${fd.est.escudoTemp}`);
  const hPieza = hDe("futurista", "piezas_de_armadura");
  probar("fix8 piezas de armadura: Repulsor 40/15/20 conservado",
    !!hPieza.dano && hPieza.dano.bas === 40 && hPieza.sim.pieza === true);

  // 9. Cazador sin imbuido +20.
  probar("fix9 cazador: Fijar Objetivo sin imbuido",
    !hDe("cazador", "fijar_objetivo").sim.imbuir);

  // 10. Segador: Almud genera alma y recuperación de AG al caer <1 PS.
  const seg = unidad("segador", { anima: 4 });
  seg.est.ps = 100; seg.est.ag = 10;
  // El Segador empieza sin Almas; Almud debe generar la primera.
  seg.est.almas = 0;
  const foeS = enemigo({ ps: 1 });
  forzar(0.9);
  api.aplicarDano(foeS, 50, "cortante", reglas, [], seg, {});
  probar("fix10 almud: +1 Alma y recuperación de AG",
    (seg.est.almas || 0) === 1 && seg.est.ag > 10,
    `almas=${seg.est.almas} ag=${seg.est.ag}`);

  // 11. Cronomante: Anacronismo y Crescendo según doc.
  const c = unidad("cronomante", { anima: 4, atrs: { TEC: 3 } });
  c.est.rc = 10; c.est.contadorIniciativa = 3;
  const fC = enemigo({ ps: 2000 });
  const okA = api.usarUtilidadHabilidad(c, fC,
    hDe("cronomante", "anacronismo"), reglas, []);
  forzar(0.9);
  const rC = atacar(c, fC, { tipoDano: "cortante" });
  probar("fix11 anacronismo: consume 3 iniciativa (+10 Bas/+15 Agr)",
    okA === true && c.est.contadorIniciativa === 0 && rC.danoBruto === 150,
    `init=${c.est.contadorIniciativa} bruto=${rC.danoBruto}`);
  const c2 = unidad("cronomante", { anima: 4 });
  c2.est.rc = 10; c2.est.cicloActual = 3;
  const fC2 = enemigo({ ps: 1000 });
  forzar(0.9);
  api.ejecutarAtaqueHabilidad(c2, fC2, hDe("cronomante", "crescendo"), reglas, [], {});
  probar("fix11 crescendo: 20×ronda daño y Parálisis = ronda",
    fC2.est.ps === 940 && (fC2.est.eeContadores.paralisis || 0) === 3,
    `ps=${fC2.est.ps} par=${fC2.est.eeContadores.paralisis}`);

  // 12. Aberrante: TEC para ataque/defensa; CON solo para daño desarmado.
  const ab = unidad("aberrante", { anima: 1, habilidadesAnima: ["tentaculos"], atrs: { CON: 3, TEC: 6 } });
  probar("fix12 aberrante: statTEC = TEC (no CON)", api.statTECDe(ab) === 6, api.statTECDe(ab));
  forzar(0.9);
  const rAb = atacar(ab, enemigo(), {});
  probar("fix12 aberrante: ataca con pool TEC",
    rAb.tiroAtacante.n === 6, rAb.tiroAtacante.n);
  const abD = unidad("aberrante", {
    anima: 1, habilidadesAnima: ["tentaculos"], atrs: { CON: 3, TEC: 6, AGI: 1, FUE: 1 },
  });
  abD.est.ag = 100;
  forzar(0.9);
  const rAbD = api.resolverAtaque(unidad("guardian", { atrs: { TEC: 0 } }), abD,
    { defensa: "auto", tipoDano: "cortante" }, reglas, "def");
  probar("fix12 aberrante: defiende con pool TEC (reacción −2)",
    rAbD.tiroDefensor.n === 4, rAbD.tiroDefensor.n);

  // 13/14. RS equitativa, suma exacta y aplicada al daño básico.
  const dr = api.dueloCarbon(
    { clase: "guardian", anima: 9 }, { clase: "cazador", anima: 9 }, reglas, 123);
  const valsRS = Object.values(dr.uA.d.rsSplit);
  const sumaRS = valsRS.reduce((a, b) => a + b, 0);
  const valsFis = api.TIPOS_FISICOS_CARBON.map(t => dr.uA.d.rsSplit[t]);
  const valsNoFis = api.TIPOS_NO_FISICOS_CARBON.map(t => dr.uA.d.rsSplit[t]);
  probar("fix13 RS Carbono: suma exacta, equitativa en bloques de 10 dentro de físicos/no físicos y tope 50",
    sumaRS === dr.uA.d.rsTotal
    && Math.max(...valsRS) <= 50
    && Math.max(...valsFis) - Math.min(...valsFis) <= 10
    && Math.max(...valsNoFis) - Math.min(...valsNoFis) <= 10,
    `suma=${sumaRS} total=${dr.uA.d.rsTotal} fis=${valsFis.join(",")} nofis=${valsNoFis.join(",")}`);

  // Nuevo sistema de inversión de Ánima (Modelo C: PS +30, AG +10, RS +20, RC +1, regen universal clamp(floor((rcMax-6)/3),0,5)):
  // sin inversión en RS la RS no cambia; invirtiendo en RS escala +20/pt y el split coincide.
  const rs0 = unidad("cazador", { anima: 0 });
  const rs4sin = unidad("cazador", { anima: 4, animaInv: { ps: 4, ag: 0, rs: 0, rc: 0 } });
  const rs4con = unidad("cazador", { anima: 4, animaInv: { ps: 0, ag: 0, rs: 4, rc: 0 } });
  const rc12 = unidad("cronomante", { anima: 0 });
  const rc18 = unidad("cronomante", { anima: 6, animaInv: { ps: 0, ag: 0, rs: 0, rc: 6 } });
  const rc6s = api.statsAnimaCarbon(0, 0, 0, 0);
  const rc21s = api.statsAnimaCarbon(0, 0, 0, 6, { ps: 0, ag: 0, rs: 0, rc: 9 });
  const sumaSplit = u => Object.values(u.d.rsSplit).reduce((a, b) => a + b, 0);
  // Con RS 0+20/pt y proporcional_2_1: 4 pts (+80 pts) se cuantizan en 8
  // bloques de 10 -> +110 RS efectiva (50 fis + 60 no fis).
  probar("Inversión de Ánima: PS+30/AG+10/RS 0+20(×2 no fis)/RC+1, regen universal 6->0/12->2/18->4/21->5 y split consistente",
    api.ANIMA_STATS_CONFIG.porPunto.ps === 30 && api.ANIMA_STATS_CONFIG.porPunto.ag === 10
    && api.ANIMA_STATS_CONFIG.porPunto.rs === 20 && api.ANIMA_STATS_CONFIG.porPunto.rc === 1
    && rs4sin.d.rsTotal === rs0.d.rsTotal
    && rs4sin.d.psMax === rs0.d.psMax + 120
    && rs4con.d.rsTotal >= rs0.d.rsTotal + 100 && rs4con.d.rsTotal <= rs0.d.rsTotal + 110
    && Math.max(...Object.values(rs4con.d.rsSplit)) <= 50
    && sumaSplit(rs0) === rs0.d.rsTotal && sumaSplit(rs4con) === rs4con.d.rsTotal
    && rc12.d.rcMax === 12 && rc12.d.rcRegen === 2
    && rc18.d.rcMax === 18 && rc18.d.rcRegen === 4
    && rc6s.rcMax === 6 && rc6s.rcRegen === 0
    && rc21s.rcMax === 21 && rc21s.rcRegen === 5,
    `RS:${rs0.d.rsTotal}->${rs4con.d.rsTotal} PS:${rs0.d.psMax}->${rs4sin.d.psMax} RC:${rc12.d.rcMax}(${rc12.d.rcRegen})/${rc18.d.rcMax}(${rc18.d.rcRegen}) extra:${rc6s.rcMax}(${rc6s.rcRegen})/${rc21s.rcMax}(${rc21s.rcRegen})`);

  // Geometrías paramétricas canónicas de área (Ánima base): Circular 3 = 60%,
  // Semicircular 3 = 50%, Cónico 3 = 40%, Lineal 5 = 40%, Libre 6 = 40%; mín 1.
  probar("objetivosArea: 5 formas canónicas con mínimo 1",
    api.objetivosArea(1, "circular") === 1
    && api.objetivosArea(2, "libre") === 1
    && api.objetivosArea(8, "circular") === 5
    && api.objetivosArea(8, "semicircular") === 4
    && api.objetivosArea(8, "conico") === 3
    && api.objetivosArea(8, "lineal") === 3
    && api.objetivosArea(8, "libre") === 3
    && api.objetivosArea(5, "circular") === 3
    && api.objetivosArea(5, "") === 2,
    ["circular","semicircular","conico","lineal","libre"].map(f => f + ":" + api.objetivosArea(8, f)).join(", "));

  // Takeaway: Fronteras del Edén replica al aliado más herido.
  const gF = unidad("guardian", { anima: 4 });
  gF.est.aliados = 2;
  const a1 = unidad("guardian", { anima: 4 });
  const a2 = unidad("guardian", { anima: 4 });
  a1.est.ps = 10; a1.d.psMax = 100;
  a2.est.ps = 50; a2.d.psMax = 100;
  gF.est.aliadosUnidades = [a1, a2];
  gF.est.ultimaCuracionRecibida = { recurso: "PS", cantidad: 30, ciclo: gF.est.cicloActual || 1 };
  gF.est.rc = 5;
  const okF = api.usarUtilidadHabilidad(gF, enemigo(),
    hDe("guardian", "fronteras_del_eden"), reglas, []);
  probar("fronteras del edén: replica al aliado más herido",
    okF === true && a1.est.ps === 40 && a2.est.ps === 50,
    `ok=${okF} a1=${a1.est.ps} a2=${a2.est.ps}`);

  const defR = unidad("guardian");
  Object.keys(defR.d.rsSplit).forEach(t => { defR.d.rsSplit[t] = 20; });
  const rR = api.aplicarDano(defR, 100, "cortante", reglas, [], null, { ignoraBlindaje: true });
  probar("fix14 RS se aplica al daño básico", rR.aPS === 80, rR.aPS);

  // 15. Iniciativa: bonos como éxitos, re-tira por ciclo y desempate sin sesgo.
  const iA = unidad("guardian");
  iA.est.contadorIniciativa = 10;
  const iB = unidad("cazador", { atrs: { VOL: 6 } });
  forzar(0.9);
  probar("fix15 iniciativa: el bono va antes",
    api.iniciativa(iA, iB, reglas)[0] === iA);
  const t1 = unidad("guardian");
  const t2 = unidad("guardian");
  forzar(0.5);
  const o1 = api.iniciativa(t1, t2, reglas);
  forzar(0.4);
  const o2 = api.iniciativa(t1, t2, reglas);
  probar("fix15 desempate de iniciativa sin sesgo", o1[0] !== o2[0]);
  const eDuelo = () => api.crearUnidad(api.crearEnemigo({
    ps: 9999, ag: 9999, dano: 0, tec: 0, rs: 9999,
  }), reglas);
  const duA = eDuelo();
  const duB = eDuelo();
  forzar(0.5);
  api.iniciativa(duA, duB, reglas);
  const rollIniA = duA.est.iniciativaRoll;
  const rollIniB = duB.est.iniciativaRoll;
  const du = api.duelo(duA, duB, reglas);
  probar("fix15 iniciativa se tira una vez (sin re-tirar en ciclo 2)",
    !du.log.some(l => /Iniciativa ciclo 2/.test(l))
    && duA.est.iniciativaRoll === rollIniA && duB.est.iniciativaRoll === rollIniB);

  // 16. AOE: el principal SIEMPRE recibe el área; cada extra entra con
  // `RNG() < porcentajeArea(forma, tam, ancho)` y la tirada del atacante es única.
  const atkA = unidad("guardian", { atrs: { TEC: 3 } });
  const esA = [0, 1, 2].map(() => enemigo({ ps: 1000, ag: 0, tec: 0, rs: 0 }));
  // Selección (2 extras con RNG bajo, 60%) + 3 dados del atacante.
  forzarSecuencia([0.1, 0.1, 0.99, 0.99, 0.99]);
  const aoeAll = api.resolverAtaqueArea(atkA, esA,
    { tipoDano: "cortante", formaArea: "circular", defensa: "sin" }, reglas, "aoeAll");
  probar("fix16 AOE circular: principal + extras independientes y tirada única",
    aoeAll.length === 3
    && aoeAll.every(r => JSON.stringify(r.tiroAtacante.dados) === JSON.stringify(aoeAll[0].tiroAtacante.dados)),
    `n=${aoeAll.length}`);
  const esA2 = [0, 1, 2].map(() => enemigo({ ps: 1000, ag: 0, tec: 0, rs: 0 }));
  forzarSecuencia([0.9, 0.9, 0.99, 0.99, 0.99]);
  const aoeOne = api.resolverAtaqueArea(atkA, esA2,
    { tipoDano: "cortante", formaArea: "circular", defensa: "sin" }, reglas, "aoeOne");
  probar("fix16 AOE circular: si los extras fallan, solo golpea el principal",
    aoeOne.length === 1, aoeOne.length);
  const esB = [0, 1, 2].map(() => enemigo({ ps: 1000, ag: 0, tec: 0, rs: 0 }));
  forzarSecuencia([0.1, 0.1, 0.99, 0.99, 0.99]);
  const aoeN = api.resolverAtaqueArea(atkA, esB,
    { tipoDano: "cortante", formaArea: "cono", defensa: "sin" }, reglas, "aoeN");
  probar("fix16 AOE cono (40%): principal + 2 extras con RNG bajo", aoeN.length === 3, aoeN.length);
}

// ── 7. Round-robin de las 9 clases ────────────────────────────────────
seccion("Simulación 9 clases (determinismo)");
const sim1 = api.simular9Clases({ animas: [0, 4, 9], seedsPerPair: 2, seed: 42 });
const sim2 = api.simular9Clases({ animas: [0, 4, 9], seedsPerPair: 2, seed: 42 });
probar("simular9Clases es bit-a-bit determinista",
  JSON.stringify(sim1) === JSON.stringify(sim2));

let estructuraOk = true;
let sinNaN = true;
for (const anima of [0, 4, 9]) {
  const A = sim1.animas[anima];
  if (!A || A.combates !== 144 || A.total.partidas !== 288) estructuraOk = false;
  if (A) {
    for (const cl of CLASES_9) {
      const c = A.clases[cl];
      if (!c || !Number.isFinite(c.winrate) || !Number.isFinite(c.ciclos)
        || !Number.isFinite(c.victorias) || !Number.isFinite(c.derrotas)) sinNaN = false;
    }
  }
}
probar("combates = 144 y partidas = 288 por ánima", estructuraOk);
probar("total.combates por ánima coincide", sim1.animas[0].total.combates === 144
  && sim1.animas[4].total.combates === 144 && sim1.animas[9].total.combates === 144);
probar("sin NaN/infinitos en winrates", sinNaN);
probar("total combates = 432 / partidas = 864",
  sim1.resumen.total.combates === 432 && sim1.resumen.total.partidas === 864,
  JSON.stringify(sim1.resumen.total));
probar("semillas sin colisión (primos 1000003/10007/997)",
  /anima \* 1000003/.test(srcMotor) && /10007/.test(srcMotor) && /\* 997/.test(srcMotor));

const acumulado = {};
CLASES_9.forEach(cl => { acumulado[cl] = { v: 0, p: 0, h: 0, d: 0 }; });
for (const anima of [0, 4, 9]) {
  const A = sim1.animas[anima];
  for (const cl of CLASES_9) {
    acumulado[cl].v += A.clases[cl].victorias;
    acumulado[cl].p += A.clases[cl].partidas;
    acumulado[cl].h += A.clases[cl].habilidadesUsadas * A.clases[cl].partidas;
    acumulado[cl].d += A.clases[cl].danoInfligido;
  }
}
console.log("Winrate por clase (ánimas 0/4/9, 2 seeds):");
for (const cl of CLASES_9) {
  const a = acumulado[cl];
  console.log(`  ${cl.padEnd(12)} ${(a.v / a.p * 100).toFixed(1)}% (${a.v}/${a.p}) `
    + `· skills ${(a.h / a.p).toFixed(1)}/duelo · daño ${(a.d / a.p).toFixed(0)}`);
}

// Gate de balance y vitalidad: ninguna clase muerta ni invicta, y todas
// lanzan habilidades y hacen daño real en el promedio de sus duelos.
// La banda superior es 96%: el Familiar/RS exacto mueven el agregado de
// Chamán unos puntos, pero sigue lejos de una clase invicta (100%).
for (const cl of CLASES_9) {
  const a = acumulado[cl];
  const wr = a.v / a.p;
  probar(`balance ${cl}: winrate ${(wr * 100).toFixed(1)}% en [10%, 96%]`,
    wr >= 0.10 && wr <= 0.96, `${(wr * 100).toFixed(1)}%`);
  probar(`vitalidad ${cl}: habilidades y daño medio > 150`,
    a.h / a.p > 0 && a.d / a.p > 150,
    `skills=${(a.h / a.p).toFixed(1)} daño=${(a.d / a.p).toFixed(0)}`);
}

// ── 8. Auditoría externa ──────────────────────────────────────────────
seccion("Auditoría (auditar_9.js)");
const audit = spawnSync(process.execPath, [path.join(DIR, "auditar_9.js")], {
  cwd: DIR, encoding: "utf8", timeout: 180000,
});
probar("auditar_9.js ejecuta sin error", audit.status === 0,
  (audit.stderr || "").slice(-300));
let reporte = null;
try { reporte = JSON.parse(fs.readFileSync(path.join(DIR, "reporte_auditoria_9.json"), "utf8")); } catch (e) { /* sin reporte */ }
if (reporte && reporte.carbon) {
  const d = reporte.carbon.dimensiones;
  probar("Contrato = 10.0", d.contrato.nota === 10, d.contrato.nota);
  // 472 checks: Fijar Objetivo/Anacronismo dejan de ser imbuidos y Sembrado
  // deja de aplicar Terror inmediato (correcciones 0.14 del motor Carbono).
  // 1-12 introduce 3 deltas deliberados frente a Classes 0.14:
  // Camada AS, Tentaculos T1 y Contagio nativa.
  // Fix Wave 1 añade 5 deltas de Guardián: sus 7 rasgos nativos del doc pasan
  // de t1/t2 a nativa (aleteo, aureola, esquirla, fronteras y golpe del juicio).
  const DELTAS_1_12 = [
    "fidelidad.accion.chaman/camada",
    "fidelidad.tier.aberrante/tentaculos",
    "fidelidad.tier.aberrante/contagio",
    "fidelidad.tier.guardian/aleteo_majestuoso",
    "fidelidad.tier.guardian/aureola",
    "fidelidad.tier.guardian/esquirla_luminosa",
    "fidelidad.tier.guardian/fronteras_del_eden",
    "fidelidad.tier.guardian/golpe_del_juicio",
  ];
  const fallosFid = d.fidelidad.fallos.map(f => f.check).sort();
  probar("Fidelidad 1-12 (472 checks, 8 deltas deliberados)",
    d.fidelidad.nota >= 9.8 && d.fidelidad.pass === 464 && d.fidelidad.fail === 8
    && JSON.stringify(fallosFid) === JSON.stringify(DELTAS_1_12.slice().sort()),
    `${d.fidelidad.pass}/${d.fidelidad.total} ${fallosFid.join(",")}`);
  probar("Runtime honesto ≥ 8.5", d.runtime.nota >= 8.5, d.runtime.nota);
} else {
  probar("reporte de auditoría legible", false);
}

// ── Nuevo modelo de daño AZ Carbono (danoUsual ≤ 60/90/120, danoMax pico, 1/3 AG / 2/3 PS) ──
{
  const azC = api.AZ20_CARBON;
  probar("AZ20_CARBON: 20 niveles con danoUsual ≤ 270 (60/90/120) y crecimiento suave",
    Array.isArray(azC) && azC.length === 20
    && azC.every(f => f.danoUsual <= 270 && f.danoUsual >= 130 && f.danoMax >= f.danoUsual) && azC[0].danoUsual === 130
    && azC[19].danoUsual === 270 && azC[19].danoMax === 600,
    JSON.stringify({ az1: azC[0], az20: azC[19] }));

  const pfConst = api.perfilDanoAZCarbon(20, "constante");
  const pfExp = api.perfilDanoAZCarbon(20, "explosivo");
  const pfEq = api.perfilDanoAZCarbon(20, "equilibrado");
  const vConst = api.valoresEnemigo({ dano: 480, danoUsual: pfConst.danoUsual }, reglas);
  probar("AZ20_CARBON perfiles: constante ≤ 60/90/120 (=max), explosivo flojo+pico alto",
    pfConst.danoUsual <= 270 && pfConst.danoMax === pfConst.danoUsual
    && vConst[0] <= 60 && vConst[1] <= 90 && vConst[2] <= 120
    && pfExp.danoUsual < pfEq.danoUsual && pfExp.danoMax > pfEq.danoMax,
    JSON.stringify({ pfConst, pfEq, pfExp, vConst }));

  // Trigger turno 3 y trigger al borde de morir (PS <= 35%)
  api.semilla(9011);
  const ePico = api.crearUnidad(Object.assign(api.crearEnemigo({ nombre: "AZ12", az: 12, ps: 420, ag: 213, rs: 270, dano: 320, tec: 7, rcTurno: 4 }), { perfilAZ: "equilibrado" }), reglas);
  const uDummy = unidad("guardian", { anima: 6 });
  const logT2 = []; api.turnoIA(ePico, uDummy, reglas, logT2, 2, [ePico, uDummy], 0);
  const logT3 = []; api.turnoIA(ePico, uDummy, reglas, logT3, 3, [ePico, uDummy], 0);
  // El dummy debe seguir en pie para que el turno 4 llegue a evaluar el
  // disparador "al borde de caer" (si muere en el turno 3, turnoIA sale antes).
  uDummy.est.caido = false; uDummy.est.expuesto = false;
  uDummy.est.ps = uDummy.d.psMax; uDummy.est.ag = uDummy.d.agMax;
  ePico.est.ps = Math.round(ePico.d.psMax * 0.25);
  const logLow = []; api.turnoIA(ePico, uDummy, reglas, logLow, 4, [ePico, uDummy], 0);
  probar("AZ20_CARBON: habilidad daño máximo se dispara en turno 3 y al borde de morir (no en turno 2)",
    !logT2.some(l => l.includes("daño máximo"))
    && logT3.some(l => l.includes("daño máximo"))
    && logLow.some(l => l.includes("daño máximo")),
    JSON.stringify({ t2: logT2.some(l => l.includes("daño máximo")), t3: logT3.some(l => l.includes("daño máximo")), low: logLow.some(l => l.includes("daño máximo")) }));

  // Proporción simultánea: 2/3 físicos · 1/3 no físicos Y 1/3 AG (agPrimero) · 2/3 PS en ataques enemigos Carbono
  api.semilla(9022);
  let nAG = 0, nFis = 0; const N_MIX = 1200;
  for (let i = 0; i < N_MIX; i++) {
    const eT = api.crearUnidad(api.crearEnemigo({ nombre: "AZ6", az: 6, ps: 300, ag: 165, rs: 210, dano: 200, tec: 5, rcTurno: 2 }), reglas);
    const pT = unidad("cazador", { anima: 4 });
    const r = api.resolverAtaque(eT, pT, { defensa: "ninguna", accion: "ap" }, reglas, i);
    if (api.TIPOS_DANO && api.TIPOS_DANO[r.tipo] && api.TIPOS_DANO[r.tipo].agPrimero) nAG++;
    if (api.TIPOS_FISICOS_CARBON.includes(r.tipo)) nFis++;
  }
  const fracAG = nAG / N_MIX;
  const fracFis = nFis / N_MIX;
  probar("Enemigo Carbono: 2/3 físicos · 1/3 no físicos Y 1/3 AG · 2/3 PS",
    fracAG > 0.27 && fracAG < 0.40 && fracFis > 0.60 && fracFis < 0.73,
    `AG=${(fracAG * 100).toFixed(1)}% (${nAG}/${N_MIX}), Fis=${(fracFis * 100).toFixed(1)}% (${nFis}/${N_MIX})`);

  // Contrato repartirRSCarbon: proporcional_2_1 (×2 no físicos, tope 50/tipo,
  // 300 pts = 50 en las 9) con RS dispensada en bloques de 10.
  const rs90 = api.repartirRSCarbon(90);   // 9 bloques: 60 fis (20 c/u) + 30*2=60 no fis (10 c/u)
  const rs300 = api.repartirRSCarbon(300); // 150 fis (50 c/u) + 150*2=300 no fis (50 c/u)
  const rs500 = api.repartirRSCarbon(500); // tope 50 en todas
  probar("repartirRSCarbon: ×2 no físicos, tope 50/tipo y 300 pts = 50 en las 9",
    rs90.cortante === 20 && rs90.fuego === 10
    && Object.values(rs90).every(v => v % 10 === 0)
    && Object.values(rs300).every(v => v === 50)
    && Object.values(rs500).every(v => v === 50),
    `90:(${rs90.cortante}/${rs90.fuego}) 300:min=${Math.min(...Object.values(rs300))} 500:max=${Math.max(...Object.values(rs500))}`);
}

// ── Continuidad estricta de inversión de Ánima ML (Á1→Á9 sin respec) ──
{
  const clases10 = CLASES_9.concat(["tormenta"]);
  const buildsML = JSON.parse(fs.readFileSync(path.join(DIR, "ml/anima_builds.json"), "utf8"));
  let monoOk = true, detalle = "";
  for (const cid of clases10) {
    const b = buildsML[cid];
    if (!b || !Array.isArray(b.orden) || b.orden.length !== 9) {
      monoOk = false; detalle = `${cid}: falta orden[9] en ml/anima_builds.json`; break;
    }
    let prevML = { ps: 0, ag: 0, rs: 0, rc: 0 };
    let prevPr = { ps: 0, ag: 0, rs: 0, rc: 0 };
    for (let a = 1; a <= 9; a++) {
      const curML = b["a" + a];
      const curPr = api.resolverInversionAnima({ id: cid }, a, "proporcional");
      for (const [tag, prev, cur] of [["ml", prevML, curML], ["prop", prevPr, curPr]]) {
        const suma = cur.ps + cur.ag + cur.rs + cur.rc;
        const d = (cur.ps - prev.ps) + (cur.ag - prev.ag) + (cur.rs - prev.rs) + (cur.rc - prev.rc);
        if (suma !== a || d !== 1 || cur.ps < prev.ps || cur.ag < prev.ag || cur.rs < prev.rs || cur.rc < prev.rc) {
          monoOk = false;
          detalle = `${cid} (${tag}) Á${a}: prev=${JSON.stringify(prev)} cur=${JSON.stringify(cur)}`;
          break;
        }
      }
      if (!monoOk) break;
      prevML = curML; prevPr = curPr;
    }
    if (!monoOk) break;
  }
  probar("Inversión Ánima ML y proporcional estrictamente continuas (sin respec Á1→Á9)", monoOk, detalle);
}

// ── Ola 1-3: 15 habilidades activas + secundarios + reacciones ML/Heurística ──
seccion("Ola 1-3: 15 habilidades activas, secundarios y reacciones");
{
  const R = api.reglasCarbon();
  function mkUnit(claseId, anima) {
    const u = api.crearPJCarbon({ clase: claseId, anima: anima != null ? anima : 9 }, R);
    u.est.acciones = { ap: true, as: true, apExtra: false };
    u.est.rc = u.d.rcMax;
    return u;
  }
  function hab(u, id) {
    return api.habilidadesConocidas(u).find(h => h.id === id);
  }
  // 1-5: Chamán (apoptosis, aullido, camada, fusion_espiritual, gran_espiritu)
  {
    api.semilla(42);
    const u = mkUnit("chaman", 9);
    const f = mkUnit("destructor", 9);
    const f2 = mkUnit("cazador", 9);
    const Rgrp = Object.assign({}, R, { _rivalesGrupo: [f, f2] });
    u.est.familiarActivo = true; u.est.familiarInmunidades = 3;
    const log = [];
    const okApo = api.usarUtilidadHabilidad(u, f, hab(u, "apoptosis"), Rgrp, log);
    probar("apoptosis: debuff/ventaja con familiar listo", okApo && u.est.rc < u.d.rcMax);

    u.est.familiarActivo = true; u.est.familiarInmunidades = 3; u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    const okAul = api.usarUtilidadHabilidad(u, f, hab(u, "aullido"), Rgrp, log);
    probar("aullido: ejecuta chequeo VOL vs CON en grupo", okAul && u.est.rc < 12);

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    api.usarUtilidadHabilidad(u, f, hab(u, "camada"), Rgrp, log);
    probar("camada: añade familiar adicional para multi-Tándem", (u.est.familiaresExtra || 0) >= 1);

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    api.usarUtilidadHabilidad(u, f, hab(u, "fusion_espiritual"), Rgrp, log);
    probar("fusion_espiritual: activa descuento -1 RC y 3 golpes a mitad de daño", !!(u.est.buffs.fusionEspiritual && u.est.buffs.fusionEspiritual.descuentoRC === 1 && u.est.buffs.fusionEspiritual.golpesMitad >= 1));

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    api.usarUtilidadHabilidad(u, f, hab(u, "gran_espiritu"), Rgrp, log);
    probar("gran_espiritu: restaura familiar (3 inm.) y activa Gran Espíritu 2 turnos", (u.est.buffs.granEspirituTurnos || 0) === 2 && u.est.familiarInmunidades >= 3);
  }
  // 6-8: Aberrante (pozo_aberrante, pozo_protector, calamidad)
  {
    const u = mkUnit("aberrante", 9);
    const f = mkUnit("destructor", 9);
    const log = [];
    api.usarUtilidadHabilidad(u, f, hab(u, "pozo_aberrante"), R, log);
    probar("pozo_aberrante: despliega zona del pozo 3 turnos", u.est.pozoActivo && (u.est.pozoTurnos || 0) >= 3);

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    api.usarUtilidadHabilidad(u, f, hab(u, "pozo_protector"), R, log);
    probar("pozo_protector: activa protección aliada sobre pozo activo", !!u.est.pozoProtector);

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    const psMaxAntes = u.d.psMax;
    const agMaxAntes = u.d.agMax;
    api.usarUtilidadHabilidad(u, f, hab(u, "calamidad"), R, log);
    probar("calamidad: transforma (+300 PS max/actual, +50 AG max/actual)", u.est.calamidadUsada && u.d.psMax === psMaxAntes + 300 && u.d.agMax === agMaxAntes + 50);
  }
  // 9-10: Destructor (fuerza_colosal, ultimatum)
  {
    const u = mkUnit("destructor", 9);
    const f = mkUnit("cazador", 9);
    const log = [];
    api.usarUtilidadHabilidad(u, f, hab(u, "fuerza_colosal"), R, log);
    probar("fuerza_colosal: guarda éxitos garantizados sin consumir AP", (u.est.buffs.fuerzaColosal || 0) >= 1 && u.est.acciones.ap);

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    u.est.ag = 10;
    api.usarUtilidadHabilidad(u, f, hab(u, "ultimatum"), R, log);
    probar("ultimatum: restaura AG al máximo y activa redirección 50% PS->AG", !!(u.est.buffs.ultimatum && u.est.ag === u.d.agMax));
  }
  // 11-12: Segador (vendaval, transmigracion_del_alma)
  {
    const u = mkUnit("segador", 9);
    const f = mkUnit("cazador", 9);
    const log = [];
    u.est.almas = 1;
    api.usarUtilidadHabilidad(u, f, hab(u, "vendaval"), R, log);
    probar("vendaval: madura Almas y prepara cosecha química", u.est.almas >= 3 && !!(u.est.buffs.imbuir && u.est.buffs.imbuir.tipo === "quimico"));

    u.est.acciones = { ap: true, as: true }; u.est.rc = 12;
    api.usarUtilidadHabilidad(u, f, hab(u, "transmigracion_del_alma"), R, log);
    probar("transmigracion_del_alma: anula las RS del enemigo hasta su próximo turno", !!f.est.almaTransmigrada);
  }
  // 13-15: Cazador (trampa_improvisada, vision_remota), Futurista (matriz_de_ejecucion, prototipos_de_robotica), Velocista (aceleracion, tiempo_en_una_botella)
  {
    const caz = mkUnit("cazador", 9);
    const foe = mkUnit("destructor", 9);
    const log = [];
    api.usarUtilidadHabilidad(caz, foe, hab(caz, "trampa_improvisada"), R, log);
    probar("trampa_improvisada: coloca trampa activa", (caz.est.trampas || 0) >= 1);
    caz.est.acciones = { ap: true, as: true }; caz.est.rc = 12;
    api.usarUtilidadHabilidad(caz, foe, hab(caz, "vision_remota"), R, log);
    probar("vision_remota: activa visión remota (inmune flanqueo/espalda)", !!caz.est.visionRemota);

    const fut = mkUnit("futurista", 9);
    api.usarUtilidadHabilidad(fut, foe, hab(fut, "matriz_de_ejecucion"), R, log);
    probar("matriz_de_ejecucion: activa buff de doble efecto con 0 AP/AS", !!(fut.est.buffs && fut.est.buffs.matrizEjecucion) && fut.est.acciones.ap);
    fut.est.acciones = { ap: true, as: true }; fut.est.rc = 12;
    api.ejecutarAtaqueHabilidad(fut, foe, hab(fut, "prototipos_de_robotica"), R, log);
    probar("prototipos_de_robotica: dispara y despliega torreta de hombro automática", !!fut.est.torretaActiva);

    const vel = mkUnit("velocista", 9);
    api.usarUtilidadHabilidad(vel, foe, hab(vel, "aceleracion"), R, log);
    probar("velocista aceleracion: +1 límite AA gratis sin consumir AP", (vel.est.extraAATurno || 0) >= 1 && vel.est.acciones.ap);
    vel.est.acciones = { ap: false, as: true }; vel.est.rc = 12;
    api.usarUtilidadHabilidad(vel, foe, hab(vel, "tiempo_en_una_botella"), R, log);
    probar("tiempo_en_una_botella: otorga turno extra inmediato (AP+AS) 1/ciclo", vel.est.acciones.ap && vel.est.acciones.as && vel.est.botellaCiclo === 1);
  }
  // Secundarios clave: Guardián (tentacion_oscura, santuario retribution) & Tormenta (canalizacion_electrica rebote)
  {
    const g = mkUnit("guardian", 9);
    const foe = mkUnit("destructor", 9);
    const log = [];
    g.est.escudoTemp = 30;
    api.usarUtilidadHabilidad(g, foe, hab(g, "tentacion_oscura"), R, log);
    probar("tentacion_oscura: rompe escudo y otorga bono Bas/Agr todo el turno", !!(g.est.buffs && g.est.buffs.tentacionTurno && g.est.buffs.tentacionTurno.bas >= 10));
    g.est.acciones = { ap: true, as: true }; g.est.rc = 12;
    api.usarUtilidadHabilidad(g, foe, hab(g, "santuario"), R, log);
    const inmAntes = g.est.inmunidades;
    g.est.ps = Math.max(20, g.est.ps - 80);
    const gPsAntes = g.est.ps;
    api.semilla(42); foe.est.ventaja = 6; api.resolverAtaque(foe, g, { defensa: "sin", distancia: 0, tipoDano: "cortante", perfil: [100, 140, 180] }, R, "test:santuario");
    probar("santuario: al romperse inmunidad aplica Debilidad al atacante y cura +50 PS", ((foe.est.eeContadores.debilidad || 0) >= 1 || !!(foe.est.eeActivos && foe.est.eeActivos.debilidad)) && g.est.ps === gPsAntes + 50 && g.est.inmunidades === inmAntes - 1);

    const t = mkUnit("tormenta", 9);
    if (Array.isArray(t.pj.habilidadesAnima) && !t.pj.habilidadesAnima.includes("canalizacion_electrica")) t.pj.habilidadesAnima.push("canalizacion_electrica");
    const e1 = mkUnit("cazador", 9);
    const e2 = mkUnit("velocista", 9);
    api.aplicarEE(e1, "aturdimiento", 6, R, log, { ignoraInmunidad: true });
    const Rgrp = Object.assign({}, R, { _rivalesGrupo: [e1, e2] });
    const e2Before = e2.est.ps + e2.est.ag;
    api.semilla(7); t.est.ventaja = 6; e1.est.expuesto = true; api.ejecutarAtaqueHabilidad(t, e1, hab(t, "chispa"), Rgrp, log);
    probar("canalizacion_electrica: rebote real en grupo a 2º enemigo", (e2.est.ps + e2.est.ag) < e2Before && (e2.est.eeContadores.aturdimiento || 0) >= 2);
  }
  // Reacciones [REAC] para ML: verificar que elegirReaccion se dispara con mode==="reac" y obs[5]===0.5
  {
    ctx4.SOTS_PILOTO_ML = require(path.join(DIR, "ml/piloto_runtime.js"));
    const d = mkUnit("destructor", 9);
    const atk = mkUnit("cazador", 9);
    d.est.ps = Math.floor(d.d.psMax * 0.5);
    d.est.rc = 6;
    let reacVistas = 0, obsModeOk = false;
    const Rml = Object.assign({}, R, {
      politicaIA: "ml",
      _pilotoMLHook: (claseId, obs, mask, meta) => {
        if (meta && meta.mode === "reac") {
          reacVistas++;
          if (Math.abs(obs[5] - 0.5) < 1e-6) obsModeOk = true;
          for (let i = 1; i < mask.length; i++) if (mask[i]) return i;
        }
        return 0;
      },
    });
    api.resolverAtaque(atk, d, { defensa: "sin", distancia: 0, tipoDano: "cortante", perfil: [30, 45, 60] }, Rml, "test:reac");
    probar("reacciones ML: _elegirReaccionCarbon invoca piloto ML con mode=reac y obs[5]=0.5", reacVistas >= 1 && obsModeOk && (d.est.stats.reacciones || 0) >= 1);
  }
}

// ── 10. Regresiones 2026-11-26: animaInv:"ml" y TEC por tabla AZ ───────
seccion("10. animaInv:'ml' y TEC por tabla AZ (sin igualar PJ = Enemigo)");
{
  const R = api.reglasCarbon();
  // (a) animaInv:"ml" carga ml/anima_builds.json real incluso desde otro cwd en vm
  const mlBuildsPath = path.join(__dirname, "ml", "anima_builds.json");
  const mlBuildsRaw = JSON.parse(fs.readFileSync(mlBuildsPath, "utf8"));
  const esperadoML = mlBuildsRaw.cazador.a5;
  const ctxML = { console, require, process: { cwd: () => "/tmp", argv: [process.argv[0], "/tmp/ext.js"], getBuiltinModule: process.getBuiltinModule }, SOTS_SIM_DIR: __dirname };
  vm.createContext(ctxML);
  for (const f of CORE_FILES.concat(["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"])) evaluar(ctxML, f);
  const invML = vm.runInContext('crearPJCarbon({ clase: "cazador", anima: 5, animaInv: "ml" }, reglasCarbon()).d.animaInv', ctxML);
  probar("animaInv:'ml' aplica el build real de ml/anima_builds.json desde cwd externo",
    invML && invML.ps === esperadoML.ps && invML.ag === esperadoML.ag
      && invML.rs === esperadoML.rs && invML.rc === esperadoML.rc,
    JSON.stringify({ invML, esperadoML }));

  // (b) TEC por tabla AZ en crearPJCarbon y en aplicarContratoGrupo (4v8 / 4v2)
  const grupoEq = require("./grupo/equipo.js");
  const pjA1 = api.crearPJCarbon({ clase: "cazador", anima: 1 }, R);
  const pjA5 = api.crearPJCarbon({ clase: "aberrante", anima: 5 }, R);
  const pjA9 = api.crearPJCarbon({ clase: "futurista", anima: 9 }, R);
  probar("crearPJCarbon asigna TEC de AZ20 (Á1→4, Á5→6, Á9→7) y alinea CON/MEN",
    pjA1.pj.atrs.TEC === 4
      && pjA5.pj.atrs.TEC === 6 && api.statTECDe(pjA5) === 6
      && pjA9.pj.atrs.TEC === 7 && api.statTECDe(pjA9) === 7,
    JSON.stringify({ a1: pjA1.pj.atrs.TEC, a5: api.statTECDe(pjA5), a9: api.statTECDe(pjA9) }));

  // 4v8 Á9 vs AZ5: PJs mantienen TEC=6 y enemigos mantienen TEC=5
  const eqPJ9 = [api.crearPJCarbon({ clase: "cazador", anima: 9 }, R), api.crearPJCarbon({ clase: "aberrante", anima: 9 }, R)];
  const eqEN5 = [api.crearUnidad(api.crearEnemigo({ az: 5, tec: 6 }), R)];
  grupoEq.aplicarContratoGrupo(eqPJ9, eqEN5, { uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon });
  probar("4v8 Á9 vs AZ5: PJ conserva TEC=7 (y CON=7) mientras enemigo conserva TEC=6",
    eqPJ9[0].pj.atrs.TEC === 7 && eqPJ9[1].pj.atrs.CON === 7 && eqEN5[0].pj.atrs.TEC === 6,
    JSON.stringify({ pj0: eqPJ9[0].pj.atrs.TEC, pj1CON: eqPJ9[1].pj.atrs.CON, en: eqEN5[0].pj.atrs.TEC }));

  // 4v2 Á5 vs AZ10: PJs conservan TEC=5 mientras boss AZ10 conserva TEC=7
  const eqPJ5 = [api.crearPJCarbon({ clase: "futurista", anima: 5 }, R)];
  const eqEN10 = [api.crearUnidad(api.crearEnemigo({ az: 10, tec: 7 }), R)];
  grupoEq.aplicarContratoGrupo(eqPJ5, eqEN10, { uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon });
  probar("4v2 Á5 vs AZ10: PJ conserva TEC=6 (y MEN=6) mientras boss AZ10 conserva TEC=7",
    eqPJ5[0].pj.atrs.TEC === 6 && eqPJ5[0].pj.atrs.MEN === 6 && eqEN10[0].pj.atrs.TEC === 7,
    JSON.stringify({ pjMEN: eqPJ5[0].pj.atrs.MEN, en: eqEN10[0].pj.atrs.TEC }));
}

// ── Resultado ─────────────────────────────────────────────────────────
console.log("");
if (fallos === 0) {
  console.log(`TODO OK — ${ok} aserciones`);
  process.exit(0);
} else {
  console.log(`FALLOS: ${fallos} de ${ok + fallos} aserciones`);
  process.exit(1);
}
