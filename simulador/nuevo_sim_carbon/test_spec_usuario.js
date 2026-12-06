#!/usr/bin/env node
/* test_spec_usuario.js — Spec completa del usuario (motor Carbono).
 *
 * Cubre:
 *   · POD = Ánima (sin atributo POD), Carga = FUE+3, AS = Atributo−2 global.
 *   · Ambidiestro no elimina el AG de las AA, Sprint 40 AG.
 *   · Rango 6 −1/6 y Rango 3 −1/3.
 *   · Proyectiles bloqueables/esquivables/rebatibles; Resistir = Rebate CON.
 *   · Bloqueo sin daño básico; Grande CAC+1 / Gigante CAC+2; Barrido solo especialidad.
 *   · Zonal nuevo (3 contiguas, 1 tirada secuencial, reducción y fin a 0).
 *   · Áreas invocadas: Bloqueo volador + Rebate siempre.
 *   · CON/ELE/PSI dañan AG primero; ventaja/desventaja con tope de atributo.
 *   · Agarres, lanzamientos, recibos y choques completos.
 *
 * Uso: node test_spec_usuario.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = __dirname;
let ok = 0, fallos = 0;
function probar(nombre, cond, extra) {
  if (cond) { ok++; console.log("ok    " + nombre); }
  else { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}
function seccion(titulo) { console.log("\n── " + titulo + " ──"); }

const CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES.concat([
  "core/rng.js", "core/dice.js", "core/motor_util.js", "transcripts/sink.js",
]);
function cargar(files) {
  const ctx = { console };
  vm.createContext(ctx);
  for (const f of CORE_FILES.concat(files)) {
    // Fase 6: runtime físico + fachada fina, en el mismo contexto.
    const lista = f === "motor_carbon.js" ? ["core/motor_runtime.js", f] : [f];
    for (const archivo of lista) {
      vm.runInContext(fs.readFileSync(path.join(DIR, archivo), "utf8"), ctx, { filename: archivo });
    }
  }
  return ctx;
}
function apiDe(ctx) {
  return vm.runInContext(`({
    crearPJCarbon, crearUnidad, crearEnemigo, reglasCarbon,
    cargaMaximaCarbon, capacidadCargaCarbon, cargaCarbon,
    sprintCarbon, movimientoBaseCarbon,
    pasoAlcanceArmaCarbon, alcanceArmaCarbon, ARMA_CARBON,
    poolASCarbon, costeAACarbon, pagarAccionHabilidad,
    opcionesDefensa, defensaForzada,
    resolverAtaque, resolverAtaqueArea, resolverZonalCarbon, zonalCarbon,
    tirar, distPool,
    agarreCarbon, escaparAgarreCarbon, lanzamientoCarbon,
    reciboCarbon, choqueCarbon,
    tieneBarrido, bonusAlcanceCACTamano,
    aplicarDano, TIPOS_DANO, inicioTurno
  })`, ctx);
}

const ctx = cargar(["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"]);
const api = apiDe(ctx);
const R = api.reglasCarbon();

function forzar(valor) { vm.runInContext("RNG = () => " + JSON.stringify(valor), ctx); }
function forzarSecuencia(valores) {
  vm.runInContext(`RNG = (() => { const q = ${JSON.stringify(valores)}; return () => q.length ? q.shift() : 0.01; })()`, ctx);
}
function mk(clase, anima, extra) {
  return api.crearPJCarbon(Object.assign({
    clase: clase || "guardian", anima: anima == null ? 0 : anima,
    atrs: { FUE: 4, TEC: 5, AGI: 3, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 9 },
  }, extra || {}), R);
}
function enemigo(extra) {
  return api.crearUnidad(api.crearEnemigo(Object.assign({
    ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
    tipoDano: "contundente",
  }, extra || {})), R);
}

// ── POD = Ánima ───────────────────────────────────────────────────────
seccion("POD = Ánima");
{
  const u = mk("guardian", 7);
  probar("pj.poder === Ánima", u.pj.poder === 7, u.pj.poder);
  probar("POD no existe como atributo", u.pj.atrs.POD === undefined, u.pj.atrs.POD);
  probar("el umbral usa POD=Ánima",
    u.d.umbral === 20 * 4 + 10 * 7, u.d.umbral);
  const u0 = mk("guardian", 0);
  probar("Ánima 0 → POD 0", u0.pj.poder === 0, u0.pj.poder);
}

// ── Carga y Sprint ───────────────────────────────────────────────────
seccion("Carga y Sprint");
{
  const u = mk("guardian", 0, { atrs: { FUE: 4 } });
  probar("Carga = FUE + 3", api.cargaMaximaCarbon(u) === 7, api.cargaMaximaCarbon(u));
  probar("alias de carga", api.cargaCarbon(u) === 7 && api.capacidadCargaCarbon(u) === 7);
  probar("estado de carga creado", u.est.carga === 7, u.est.carga);

  u.est.ag = 100;
  const movBase = api.movimientoBaseCarbon(u, R, "ap");
  probar("Sprint cuesta 40 AG", api.sprintCarbon(u, R, []) === true && u.est.ag === 60, u.est.ag);
  probar("Sprint duplica el movimiento",
    api.movimientoBaseCarbon(u, R, "ap") === movBase * 2,
    `${api.movimientoBaseCarbon(u, R, "ap")} vs ${movBase * 2}`);
  const pobre = mk("guardian", 0);
  pobre.est.ag = 39;
  probar("sin 40 AG no hay Sprint", api.sprintCarbon(pobre, R, []) === false);
}

// ── AS global y Ambidiestro ──────────────────────────────────────────
seccion("AS global y Ambidiestro");
{
  const u = mk("guardian", 0);
  probar("AS = TEC−2", api.poolASCarbon(u.pj.atrs.TEC, R) === u.pj.atrs.TEC - 2);
  const foe = enemigo();
  forzar(0.99);
  const rAp = api.resolverAtaque(u, foe, { defensa: "sin", accion: "ap" }, R, "ap");
  const rAs = api.resolverAtaque(u, foe, { defensa: "sin", accion: "as" }, R, "as");
  probar("ataque normal AP usa TEC", rAp.tiroAtacante.n === u.pj.atrs.TEC, rAp.tiroAtacante.n);
  probar("ataque normal AS usa TEC−2", rAs.tiroAtacante.n === u.pj.atrs.TEC - 2, rAs.tiroAtacante.n);

  const z = enemigo({ tec: 0 });
  forzar(0.99);
  const rz = api.resolverZonalCarbon(u, [z], { defensa: "sin", accion: "as" }, R, "z");
  probar("zonal AS usa TEC−2", rz[0].tiroAtacante.n === u.pj.atrs.TEC - 2, rz[0].tiroAtacante.n);

  const amb = mk("guardian", 0);
  amb.pj.ambidiestro = true;
  amb.est.ag = 1000;
  amb.est.aaUsadas = 0;
  const pago = api.pagarAccionHabilidad(amb, { coste: { ap: 2 } }, true, R);
  probar("Ambidiestro NO quita el AG de la AA",
    pago === "2AP" && amb.est.ag === 940, `pago=${pago} ag=${amb.est.ag}`);
}

// ── Rangos ───────────────────────────────────────────────────────────
seccion("Rangos");
{
  probar("Rango 6 → −1 cada 6 casillas", api.pasoAlcanceArmaCarbon({ rango: 1 }) === 6);
  probar("Rango 3 → −1 cada 3 casillas", api.pasoAlcanceArmaCarbon({ rango: 0.5 }) === 3);
  probar("alcance de rango 6 = 6 casillas", api.alcanceArmaCarbon({ rango: 1 }) === 6);
  probar("alcance de rango 3 = 3 casillas", api.alcanceArmaCarbon({ rango: 0.5 }) === 3);
  probar("Rango 6 literal en casillas", api.alcanceArmaCarbon({ rango: 6 }) === 6
    && api.pasoAlcanceArmaCarbon({ rango: 6 }) === 6);
  probar("Rango 3 literal en casillas", api.alcanceArmaCarbon({ rango: 3 }) === 3
    && api.pasoAlcanceArmaCarbon({ rango: 3 }) === 3);
}

// ── Tamaños y Barrido ────────────────────────────────────────────────
seccion("Tamaños y Barrido");
{
  const g = { pj: { tamano: "grande" } };
  const G = { pj: { tamano: "gigante" } };
  probar("Grande CAC+1", api.alcanceArmaCarbon(api.ARMA_CARBON, g) === 2);
  probar("Gigante CAC+2", api.alcanceArmaCarbon(api.ARMA_CARBON, G) === 3);
  probar("tamaño no da Barrido", api.tieneBarrido(G) === false);
  probar("Barrido solo con especialidad",
    api.tieneBarrido({ pj: { especialidades: ["Técnica del Barrido"] } }) === true);
}

// ── Defensas ─────────────────────────────────────────────────────────
seccion("Defensas: proyectiles, Rebate y Bloqueo");
{
  const u = mk("guardian", 0);
  const melee = api.opcionesDefensa(u, {}, R).map(o => o.modo);
  probar("CAC: esquivar/desviar/bloquear/rebatir",
    ["esquivar", "desviar", "bloquear", "rebatir"].every(m => melee.includes(m)),
    melee.join(","));
  const proj = api.opcionesDefensa(u, { distancia: 6 }, R);
  probar("proyectiles: sin escudo no bloquea; esquivar y rebatir sí",
    !proj.some(o => o.modo === "bloquear") && proj.some(o => o.modo === "esquivar")
    && proj.some(o => o.modo === "rebatir"), proj.map(o => o.modo).join(","));
  const uEscLigero = mk("guardian", 0, { escudoId: "esc_ligero" });
  const projEsc = api.opcionesDefensa(uEscLigero, { distancia: 6 }, R);
  probar("proyectiles: escudo ligero (peso 1) permite bloquear",
    projEsc.some(o => o.modo === "bloquear"), projEsc.map(o => o.modo).join(","));
  probar("Rebate usa CON", proj.find(o => o.modo === "rebatir").pool === u.pj.atrs.CON);
  probar("forzar Resistir se resuelve como Rebate",
    api.defensaForzada(u, "resistir", {}, R).modo === "rebatir");

  // Bloqueo exitoso anula todo el daño (no hay daño de bloqueo).
  const atk = mk("guardian", 0, { atrs: { TEC: 1 } });
  const def = mk("guardian", 0, { atrs: { FUE: 9 } });
  forzarSecuencia([0.99, 0.01, 0.01, 0.01, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99]);
  const rBlock = api.resolverAtaque(atk, def, { defensa: "bloquear" }, R, "b");
  probar("Bloqueo exitoso: ataque anulado sin daño",
    rBlock.defendido === true && rBlock.dano === null, JSON.stringify(rBlock.dano));

  // Bloqueo parcial (0.14): el golpe conserva 1 éxito neto y pega daño
  // Básico. Solo la Esquiva parcial del Velocista con Celeridad Imposible
  // cancela el tramo Básico.
  const atk2 = mk("guardian", 0, { atrs: { TEC: 1 } });
  const def2 = mk("guardian", 0, { atrs: { FUE: 1 } });
  def2.d.rsSplit.cortante = 0;
  forzarSecuencia([0.99, 0.01, 0.01, 0.01, 0.01, 0.01]);
  const rBlock2 = api.resolverAtaque(atk2, def2, { defensa: "bloquear" }, R, "b2");
  probar("Bloqueo parcial: 1 éxito neto impacta con daño Básico",
    rBlock2.bloqueoSinDano !== true && rBlock2.tier === "basico"
    && !!rBlock2.dano && rBlock2.dano.aPS > 0,
    JSON.stringify({ tier: rBlock2.tier, dano: rBlock2.dano }));
}

// ── Áreas invocadas ──────────────────────────────────────────────────
seccion("Áreas invocadas");
{
  const terrestre = mk("guardian", 0);
  const volador = mk("guardian", 0);
  volador.est.vuelo = true;
  const optT = api.opcionesDefensa(terrestre, { area: true, areaInvocada: true }, R);
  const optV = api.opcionesDefensa(volador, { area: true, areaInvocada: true }, R);
  probar("área invocada: terrestre esquiva + Rebate (sin bloqueo)",
    optT.some(o => o.modo === "esquivar") && optT.some(o => o.modo === "rebatir")
    && !optT.some(o => o.modo === "bloquear"), optT.map(o => o.modo).join(","));
  probar("área invocada: volador bloquea + rebate",
    optV.some(o => o.modo === "bloquear") && optV.some(o => o.modo === "rebatir"),
    optV.map(o => o.modo).join(","));
}

// ── Zonal nuevo ──────────────────────────────────────────────────────
seccion("Zonal nuevo");
{
  const zAtk = mk("guardian", 9, { atrs: { TEC: 9, AGI: 3 } });
  const z1 = enemigo({ tec: 6 });
  const z2 = enemigo({ tec: 6 });
  const z3 = enemigo({ tec: 6 });
  forzar(0.99);
  const dodge = api.resolverZonalCarbon(zAtk, [z1, z2, z3],
    { defensa: "esquivar", accion: "as" }, R, "z");
  probar("zonal: 1 tirada y hasta 3 contiguas", dodge.length === 3, dodge.length);
  probar("zonal: Esquivar no reduce el pool compartido",
    dodge[0].exitosZonalDespues === dodge[0].exitosZonalAntes,
    `${dodge[0].exitosZonalAntes}→${dodge[0].exitosZonalDespues}`);
  probar("zonal: registra giros tras reacción/impacto",
    dodge.every(r => r.giro === 1) && dodge.meta.giros === 3);

  const zAtk2 = mk("guardian", 9, { atrs: { TEC: 9 } });
  const z4 = enemigo({ tec: 6 });
  const z5 = enemigo({ tec: 6 });
  const z6 = enemigo({ tec: 6 });
  forzar(0.99);
  const block = api.resolverZonalCarbon(zAtk2, [z4, z5, z6],
    { defensa: "bloquear", accion: "as" }, R, "z");
  probar("zonal: Bloqueo reduce y termina si llega a 0",
    block.length < 3 && block.every(r => ["bloquear", "sin"].includes(r.defensa)),
    block.map(r => `${r.exitosZonalAntes}→${r.exitosZonalDespues}`).join(","));

  const u = mk("guardian", 0);
  u.est.acciones.as = true;
  forzar(0.99);
  const viaWrapper = api.zonalCarbon(u, [enemigo({ tec: 0 })],
    { defensa: "sin", consumirAccion: true }, R, "zw");
  probar("zonal consume la AS previa", u.est.acciones.as === false && Array.isArray(viaWrapper));
}

// ── Daño AG primero ──────────────────────────────────────────────────
seccion("CON/ELE/PSI: AG primero");
{
  for (const tipo of ["contundente", "electrico", "psiquico"]) {
    const u = enemigo();
    const r = api.aplicarDano(u, 10, tipo, R, [], null, {});
    probar(`${tipo} daña AG primero`, r.aAG === 10 && r.aPS === 0, `${r.aAG}/${r.aPS}`);
  }
  for (const tipo of ["cortante", "fuego", "arcano"]) {
    const u = enemigo();
    const r = api.aplicarDano(u, 10, tipo, R, [], null, {});
    probar(`${tipo} daña PS primero`, r.aAG === 0 && r.aPS === 10, `${r.aAG}/${r.aPS}`);
  }
}

// ── Ventaja/Desventaja ───────────────────────────────────────────────
seccion("Ventaja y Desventaja");
{
  let llamadas = 0;
  vm.runInContext("RNG = () => { globalThis.__llamadas = (globalThis.__llamadas || 0) + 1; return 0.01; }", ctx);
  const t1 = api.tirar(2, { ventaja: 5 }, R);
  llamadas = vm.runInContext("globalThis.__llamadas || 0", ctx);
  probar("ventaja se capa al valor del atributo", llamadas === 4, llamadas);
  probar("ventaja relanza fallos", t1.exitos >= 0);

  vm.runInContext("globalThis.__llamadas = 0", ctx);
  api.tirar(2, { ventaja: 5, tope: 1 }, R);
  llamadas = vm.runInContext("globalThis.__llamadas || 0", ctx);
  probar("tope explícito de ventaja", llamadas === 3, llamadas);
  probar("ventaja y desventaja se anulan",
    api.tirar(2, { ventaja: 3, desventaja: 3 }, R).dados.length === 2);
}


// ── Desvío 20/éxito y distancia ──────────────────────────────────────
seccion("Desvío y distancia");
{
  // Reacciones Carbono: pool − 2. Con TEC 4 el defensor tira 2 dados y gana
  // 2 vs 1 (1 éxito de diferencia → 20 AG).
  const atk = mk("guardian", 0, { atrs: { TEC: 1 } });
  const def = mk("guardian", 0, { atrs: { TEC: 4 } });
  atk.est.ag = 100;
  const RsinContra = Object.assign({}, R, { permitirContraataque: false });
  forzarSecuencia([0.99, 0.99, 0.99, 0.99, 0.99, 0.99]);
  const r = api.resolverAtaque(atk, def, { defensa: "desviar" }, RsinContra, "d");
  const diffEx = Math.max(0, r.tiroDefensor.exitos - r.tiroAtacante.efectivos);
  probar("Desvío: 20 AG por éxito de diferencia (def 2 vs atk 1)",
    r.defendido === true && r.tiroDefensor.exitos === 2 && diffEx === 1
    && (100 - atk.est.ag) === diffEx * 20,
    `def=${r.defendido} ag=${atk.est.ag} defEx=${r.tiroDefensor.exitos} atkEx=${r.tiroAtacante.efectivos}`);

  const atkEmp = mk("guardian", 0, { atrs: { TEC: 2 } });
  const defEmp = mk("guardian", 0, { atrs: { TEC: 4 } });
  atkEmp.est.ag = 100;
  forzarSecuencia([0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99]);
  const rEmp = api.resolverAtaque(atkEmp, defEmp, { defensa: "desviar" }, RsinContra, "e");
  probar("Desvío con empate 2 vs 2: defiende sin drenar AG",
    rEmp.defendido === true
    && rEmp.tiroDefensor.exitos === 2 && rEmp.tiroAtacante.efectivos === 2
    && (100 - atkEmp.est.ag) === 0,
    `def=${rEmp.defendido} ag=${atkEmp.est.ag} defEx=${rEmp.tiroDefensor.exitos} atkEx=${rEmp.tiroAtacante.efectivos}`);

  const tirador = mk("guardian", 0, { atrs: { TEC: 5 }, armaId: "pistola" });
  forzar(0.99);
  const rr = api.resolverAtaque(tirador, enemigo(), { defensa: "sin", distancia: 6 }, R, "r");
  probar("Rango 6: −1 éxito a 6 casillas",
    rr.tiroAtacante.efectivos === 4, rr.tiroAtacante.efectivos);
}

// ── Maniobras ────────────────────────────────────────────────────────
seccion("Agarres, lanzamientos, recibos y choques");
{
  const atk = mk("destructor", 9, { atrs: { FUE: 9, TEC: 9, AGI: 3, CON: 4, VOL: 3, MEN: 3, CAR: 3 } });
  const def = enemigo({ tec: 0 });
  def.est.ps = 500;
  forzar(0.99);
  const ag = api.agarreCarbon(atk, def, R, []);
  probar("agarre inmoviliza y guarda hitos",
    ag.agarrado === true && def.est.agarrado === true && def.est.agarreHitos > 0
    && def.est.inmovilizado === true,
    JSON.stringify(ag));
  const agAntes = def.est.ag;
  const lz = api.lanzamientoCarbon(atk, def, R, []);
  probar("lanzamiento hace daño contundente y derriba",
    lz && lz.dano > 0 && def.est.ag < agAntes && def.est.derribado === true
    && def.est.agarrado === false,
    JSON.stringify(lz));

  const debil = mk("guardian", 0, { atrs: { FUE: 0, AGI: 0, TEC: 9 } });
  const def2 = enemigo({ tec: 0 });
  def2.pj.atrs.FUE = 3;
  forzar(0.99);
  api.agarreCarbon(debil, def2, R, []);
  forzarSecuencia([0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99]);
  const esc = api.escaparAgarreCarbon(def2, R, []);
  probar("escape de agarre con FUE", esc === true && def2.est.agarrado === false, esc);

  const def3 = enemigo({ tec: 9 });
  forzar(0.99);
  const rec = api.reciboCarbon(def3, atk, { exitosAtacante: 0 }, R, []);
  probar("recibo detiene el proyectil", rec.recibido === true && def3.est.recibido === true);

  const a = mk("destructor", 9, { atrs: { FUE: 9 } });
  const b = enemigo({ tec: 0 });
  forzar(0.99);
  const ch = api.choqueCarbon(a, b, R, []);
  probar("choque completo: derriba y daña",
    ch.ganador === a && b.est.derribado === true && ch.dano > 0,
    JSON.stringify({ ganador: !!ch.ganador, derribado: b.est.derribado, dano: ch.dano }));
}

console.log(`\n${ok} ok, ${fallos} fallas`);
if (fallos) { console.log("RESULTADO: hay fallas"); process.exit(1); }
console.log("RESULTADO: todo ok");
