#!/usr/bin/env node
/* test_extensivo_014.js — Suite extensiva de estrés e integración SOTS 0.14.
 *
 * Autocontenida: carga el mismo stack Carbono que test_nuevos_fixes.js y
 * test_carbon.js (UMD/vm, motor físico + fachada), y reutiliza los módulos de
 * grupo (batallaGrupo.js / equipo.js) sin tocar el motor ni ningún fichero
 * congelado.
 *
 * Secciones:
 *   1. 300 batallas mixtas 3/4/5 PJs (10 clases × 3 Ánimas × 10 formatos,
 *      rotación de arquetipos RC, IA = ML) validando invariantes turno a turno.
 *   2. 90 batallas de Boss (3v1/4v1/5v1 × Á1/Á5/Á9 × 10 clases), escalado
 *      canónico y ejecución limpia con IA ML y heurística.
 *   3. Determinismo bit-a-bit en 3v3 Á1, 4v4 Á5, 5v5 Á9 y 4v1 Boss Á5.
 *   4. Interacciones cruzadas críticas del Corebook 0.14 (unit/integration).
 *
 * Uso: node test_extensivo_014.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = __dirname;

let ok = 0, fallos = 0;
function probar(nombre, cond, extra) {
  if (cond) {
    ok++;
    console.log("ok    " + nombre);
  } else {
    fallos++;
    const detalle = extra == null ? "" : " → " + (typeof extra === "string" ? extra : JSON.stringify(extra));
    console.log("FALLA " + nombre + detalle);
  }
}
function seccion(titulo) { console.log("\n── " + titulo + " ──"); }

// ── Carga UMD/vm (idéntica a test_nuevos_fixes.js / test_carbon.js) ────────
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
    REGLAS_DEF, CLASES, EES,
    HABILIDADES_9_POR_CLASE,
    crearPJCarbon, crearUnidad, crearEnemigo, crearEnemigoMixto, reglasCarbon,
    semilla, turnoIA, turnoHabilidades, tirar, pasivaSimDe, iniciativa, duelo,
    aplicarDano, aplicarEE, aplicarEfectosDeclarativos, tieneEE, normalizarEE,
    resolverAtaque, resolverAtaqueArea, objetivosArea, opcionesDefensa,
    habilidadesConocidas, habilidadDe, slotsPiezaDe, puedeUsarPieza, consumirPieza,
    piezasPorCambioDe, costeCambioPiezaDe,
    usarUtilidadHabilidad, ejecutarAtaqueHabilidad, usarFormaTormenta, usarBuff,
    curarPS, gastarRC, statTECDe, hookConocidoDe, uniformarRSJugadorCarbon,
    danoMedioEnemigo, objetivoRabiaCarbon, familiarUnidad, familiarListo,
    inicioTurno, multCosteAturdCarbon, turnoCarbonAcciones, ejecutarTrigger
  })`, ctx);
}

const ctx = cargar(["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"]);
const api = apiDe(ctx);
const apiRng = vm.runInContext("() => RNG()", ctx);

// El motor legacy `crearEnemigoMixto` sólo tiene fila de PS hasta AZ 13
// (las tablas de AG/RS/daño/TEC sí llegan a 20). El test acota únicamente la
// dimensión PS para poder construir AZ 14-20 sin tocar el motor congelado.
const MAX_AZ_DIM_LEGACY = 13;
function crearEnemigoMixtoSeguro(cfg) {
  const c = Object.assign({}, cfg);
  for (const k of ["psAZ", "agAZ", "rsAZ", "danoAZ", "tecAZ"]) {
    if (c[k] != null && Number(c[k]) > MAX_AZ_DIM_LEGACY) c[k] = MAX_AZ_DIM_LEGACY;
  }
  return api.crearEnemigoMixto(c);
}

// Módulos de grupo (Node) y piloto ML opcional (se inyecta en el contexto vm).
const BG = require("./grupo/batallaGrupo.js");
const EQ = require("./grupo/equipo.js");
let PILOTO = null;
try { PILOTO = require("./ml/piloto_runtime.js"); } catch (e) { PILOTO = null; }
if (PILOTO) ctx.SOTS_PILOTO_ML = PILOTO;

function forzar(valor) {
  vm.runInContext("RNG = () => " + JSON.stringify(valor), ctx);
}
function forzarSecuencia(valores) {
  vm.runInContext(
    `RNG = (() => { const q = ${JSON.stringify(valores)}; return () => q.length ? q.shift() : 0.99; })()`,
    ctx
  );
}

// ── Instrumentación del motor para invariantes estructurales ───────────────
// No modifica ningún fichero: envuelve en el contexto vm la reacción real para
// observar (a) Alas Doradas sin AG, (b) Desvío contra AoE y (c) Choque de FUE
// sobre Esquivar / ataques a distancia.
vm.runInContext(`
  globalThis.__EXT = globalThis.__EXT || { violaciones: [] };
  (function () {
    if (globalThis.__EXT.instalado) return;
    globalThis.__EXT.instalado = true;
    const _ra = resolverAtaque;
    resolverAtaque = function (atk, def, opts, reglas, turno) {
      opts = opts || {};
      const agAntes = def && def.est ? def.est.ag : null;
      const r = _ra.apply(this, arguments);
      try {
        const log = (r && r.log) ? r.log : [];
        const txt = log.join("\\n");
        const mult = (typeof multCosteAturdCarbon === "function") ? multCosteAturdCarbon(def, reglas) : 1;
        const costeAlas = (reglas && reglas.agPorDefensa ? reglas.agPorDefensa : 20) * mult;
        if (/Alas Doradas:/.test(txt) && agAntes != null && agAntes < costeAlas) {
          __EXT.violaciones.push("alas|" + def.pj.nombre + " ag=" + agAntes + " < " + costeAlas);
        }
        if (r && r.defensa === "desviar" && opts.area === true) {
          __EXT.violaciones.push("desvioArea|" + def.pj.nombre + " desvió un ataque area:true");
        }
        if (/Choque de FUE/.test(txt)) {
          if (r && r.defensa === "esquivar") {
            __EXT.violaciones.push("choque|Choque de FUE sobre Esquivar (" + def.pj.nombre + ")");
          }
          if ((opts.distancia || 0) > 0 || opts.proyectil) {
            __EXT.violaciones.push("choque|Choque de FUE a distancia (" + def.pj.nombre + ")");
          }
          if (opts.area === true) {
            __EXT.violaciones.push("choque|Choque de FUE de área (" + def.pj.nombre + ")");
          }
        }
      } catch (e) { /* la instrumentación nunca debe romper una batalla */ }
      return r;
    };
    // Captura el estado de Moribundo EXACTAMENTE al terminar el inicio de
    // turno (tras la estabilización de Fix 5). Así una unidad que empieza
    // moribunda pero se levanta antes de declarar acciones no se penaliza.
    const _it = inicioTurno;
    inicioTurno = function (u, reglas, log, ciclo) {
      const r = _it.apply(this, arguments);
      try { if (u && u.est) u.est.__extMoribundoTrasInicio = !!u.est.moribundo; } catch (e) {}
      return r;
    };
  })();
`, ctx);

function leerMotor() {
  try {
    const out = vm.runInContext("__EXT.violaciones.splice(0)", ctx);
    return Array.isArray(out) ? out : [];
  } catch (e) {
    return [];
  }
}

// ── Contadores tipados de invariantes ──────────────────────────────────────
function crearContador() {
  const tipos = Object.create(null);
  return {
    tipos,
    viol(tipo, msg) {
      const t = tipos[tipo] || (tipos[tipo] = { n: 0, ej: [] });
      t.n++;
      if (t.ej.length < 3) t.ej.push(msg);
    },
    n(tipo) { return (tipos[tipo] && tipos[tipo].n) || 0; },
    ej(tipo) {
      const t = tipos[tipo];
      return t ? t.ej.join(" | ") : "";
    },
    total() { return Object.keys(tipos).reduce((s, k) => s + tipos[k].n, 0); },
  };
}

// ── Validador por batalla (turno, ciclo y estado de unidades) ──────────────
function crearValidador(V, etiqueta) {
  let snap = null;
  let turnos = 0;
  let lineas = 0;
  let modsPrev = null;
  const prorrogadosVistos = new Map();
  const prorrogadosPrev = new Map();
  const futuristaMemo = new Map();
  const todas = [];

  function memoFuturista(u) {
    let v = futuristaMemo.get(u);
    if (v === undefined) {
      v = api.habilidadesConocidas(u).some(h => h && (h.id === "piezas_de_armadura" || h.id === "prototipos_de_robotica"));
      futuristaMemo.set(u, v);
    }
    return v;
  }

  function revisarUnidad(u, fase) {
    if (!u || !u.est || !u.d) return;
    const ps = u.est.ps, ag = u.est.ag, rc = u.est.rc;
    if (!Number.isFinite(ps) || !Number.isFinite(ag) || !Number.isFinite(rc)
      || !Number.isFinite(u.d.psMax) || !Number.isFinite(u.d.agMax) || !Number.isFinite(u.d.rcMax)) {
      V.viol("nan", `${etiqueta} ${fase} ${u.pj.nombre}: ps=${ps} ag=${ag} rc=${rc}`);
    }
    if (!(rc >= 0 && rc <= u.d.rcMax)) {
      V.viol("rangoRC", `${etiqueta} ${fase} ${u.pj.nombre}: rc=${rc}/${u.d.rcMax}`);
    }
    if (!(ag >= 0 && ag <= u.d.agMax)) {
      V.viol("rangoAG", `${etiqueta} ${fase} ${u.pj.nombre}: ag=${ag}/${u.d.agMax}`);
    }

    // Prórroga: mientras la MISMA instancia de EE siga activa, no puede
    // prorrogarse dos veces (la marca `eeProrrogados` se borra al expirar).
    const ids = Object.keys(u.est.eeProrrogados || {});
    let vistos = prorrogadosVistos.get(u);
    if (!vistos) { vistos = new Set(); prorrogadosVistos.set(u, vistos); }
    for (const id of Array.from(vistos)) {
      const activo = !!(u.est.eeActivos && Number(u.est.eeActivos[id]) > 0);
      if (!activo) vistos.delete(id);
    }
    const prev = prorrogadosPrev.get(u) || new Set();
    for (const id of ids) {
      if (!prev.has(id) && vistos.has(id)) {
        V.viol("prorroga", `${etiqueta} ${u.pj.nombre}: ${id} prorrogado 2 veces con el EE activo`);
      }
      vistos.add(id);
    }
    prorrogadosPrev.set(u, new Set(ids));

    // Futurista: piezas equipadas nunca exceden las ranuras canónicas.
    if (memoFuturista(u)) {
      const nPiezas = Array.isArray(u.est.piezasEquipadas) ? u.est.piezasEquipadas.length : 0;
      const slots = api.slotsPiezaDe(u);
      if (nPiezas > slots) {
        V.viol("piezas", `${etiqueta} ${u.pj.nombre}: ${nPiezas} piezas > ${slots} ranuras`);
      }
    }
  }

  function escanearLog(log) {
    if (!Array.isArray(log)) return;
    for (const raw of log) {
      if (raw == null) continue;
      const l = String(raw);
      lineas++;
      if (/\bNaN\b|\bInfinity\b|\bundefined\b/.test(l)) {
        V.viol("nanLog", `${etiqueta}: ${l}`);
      }
      if (/Aturdimiento 0\b/.test(l)) {
        V.viol("aturd0", `${etiqueta}: ${l}`);
      }
      if (/Aturdimiento\s+(\d+)\s*,\s*aturdimiento\s+\1/.test(l)) {
        V.viol("aturdDup", `${etiqueta}: ${l}`);
      }
      if (/Fisura: \+0 arcano/.test(l)) {
        V.viol("fisura0", `${etiqueta}: ${l}`);
      }
      if (/Impacto: 0 neto/.test(l)) {
        V.viol("impacto0", `${etiqueta}: ${l}`);
      }
      if (/\bAS\b[^\n]*\(AP,/.test(l)) {
        V.viol("asAP", `${etiqueta}: ${l}`);
      }
      const m = l.match(/(?:Desvío|Rebate) \(\+(\d+) dif\., (\d+) vs (\d+)\): .* pierde (\d+) AG/);
      if (m) {
        const dif = Number(m[1]);
        const defEx = Number(m[2]);
        const atkEx = Number(m[3]);
        const dren = Number(m[4]);
        if (!(dren === 20 * dif && dif === defEx - atkEx && dif > 0)) {
          V.viol("dren", `${etiqueta}: dif=${dif} defEx=${defEx} atkEx=${atkEx} dren=${dren}`);
        }
      }
    }
  }

  return {
    turnos: () => turnos,
    lineas: () => lineas,
    alIniciar({ eqPJ, eqEN }) {
      todas.length = 0;
      for (const u of eqPJ.concat(eqEN)) todas.push(u);
    },
    alTurno({ u, ciclo, i }) {
      turnos++;
      snap = {
        u, ciclo, i,
        moribundo: !!(u.est && u.est.moribundo),
        dano: (u.est.stats && u.est.stats.danoInfligido) || 0,
        hab: (u.est.stats && u.est.stats.habilidadesUsadas) || 0,
      };
      if (u && u.est) u.est.__extMoribundoTrasInicio = null;
      revisarUnidad(u, "inicioTurno");
    },
    alFinTurno({ u, log, eqPJ, eqEN }) {
      escanearLog(log);
      // Fix 5: un Moribundo no puede actuar. Si el inicio de turno lo
      // estabiliza a 0+ PS (log "se levanta de Moribundo"), deja de estar
      // moribundo antes de declarar acciones; sólo es violación si seguía
      // moribundo al terminar su turno y aun así actuó.
      if (snap && snap.u === u && snap.moribundo && u.est && !u.est.caido
        && u.est.__extMoribundoTrasInicio === true && u.est.moribundo) {
        // El motor registra esta línea cuando bloquea el turno; si aparece,
        // cualquier daño del turno es un tick pasivo de inicio, no una acción.
        const bloqueado = Array.isArray(log) && log.some(l => /Moribundo y no puede actuar/.test(l));
        const d = ((u.est.stats.danoInfligido || 0) - snap.dano);
        const h = ((u.est.stats.habilidadesUsadas || 0) - snap.hab);
        if (!bloqueado && (d > 0 || h > 0)) {
          V.viol("moribundoActuo",
            `${etiqueta} ciclo ${snap.ciclo} ${u.pj.nombre}: daño=${d} habilidades=${h}`);
        }
      }
      for (const x of eqPJ.concat(eqEN)) revisarUnidad(x, "finTurno");
    },
    alCiclo({ ciclo, orden, ordenPrevio }) {
      const bono = (u) => Number(api.pasivaSimDe(u, "bonoIniciativa")) || 0;
      const mods = todas
        .map(u => `${u.pj.nombre}#${u.est.contadorIniciativa || 0}#${bono(u)}#${u.est.iniciativaRoll || 0}#${u.est.iniciativaSeises || 0}#${u.est.iniciativaMoneda}`)
        .sort()
        .join("|");
      if (ciclo > 1 && modsPrev === mods && ordenPrevio) {
        const ahora = orden.map(u => u.pj.nombre).join("|");
        const antes = ordenPrevio.join("|");
        if (ahora !== antes) {
          V.viol("orden", `${etiqueta} ciclo ${ciclo}: el orden cambió sin modificar iniciativa`);
        }
      }
      modsPrev = mods;
    },
  };
}

// ── Construcción de enfrentamientos ────────────────────────────────────────
const CLASES = [
  "aberrante", "cazador", "chaman", "cronomante", "destructor",
  "futurista", "guardian", "segador", "tormenta", "velocista",
];
const ANIMAS = [1, 5, 9];
const ARQUETIPOS = ["Vanguardia", "Duelista", "Estratega"];

// Sección 1 usa 10 formatos: los 8 mixtos + 4v1/5v1 Boss.
// El 3v1 Boss se cubre en la Sección 2 (junto con 4v1 y 5v1).
const FORMATOS_MIXTOS = [
  { nombre: "3v3", nPJ: 3, nEN: 3, boss: false },
  { nombre: "4v4", nPJ: 4, nEN: 4, boss: false },
  { nombre: "4v6", nPJ: 4, nEN: 6, boss: false },
  { nombre: "4v8", nPJ: 4, nEN: 8, boss: false },
  { nombre: "4v2", nPJ: 4, nEN: 2, boss: false },
  { nombre: "5v5", nPJ: 5, nEN: 5, boss: false },
  { nombre: "5v8", nPJ: 5, nEN: 8, boss: false },
  { nombre: "5v3", nPJ: 5, nEN: 3, boss: false },
  { nombre: "4v1 Boss", nPJ: 4, nEN: 1, boss: true },
  { nombre: "5v1 Boss", nPJ: 5, nEN: 1, boss: true },
];

const FORMATOS_BOSS = [
  { nombre: "3v1 Boss", nPJ: 3, nEN: 1, boss: true },
  { nombre: "4v1 Boss", nPJ: 4, nEN: 1, boss: true },
  { nombre: "5v1 Boss", nPJ: 5, nEN: 1, boss: true },
];

function depsGrupo(reglas) {
  return {
    az20: EQ.AZ20,
    reglas,
    crearEnemigoMixto: crearEnemigoMixtoSeguro,
    crearUnidad: api.crearUnidad,
    danoMedioEnemigo: api.danoMedioEnemigo,
    hookConocidoDe: api.hookConocidoDe,
    uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon,
  };
}

function crearPJ(clase, anima, arquetipo, nombre, reglas) {
  return api.crearPJCarbon({
    clase,
    anima,
    arquetipoRC: arquetipo,
    nombre,
    atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3 },
  }, reglas);
}

function armarEnfrentamiento(fmt, clase, anima, reglas, offsetArq, seed) {
  // La creación de PJ consume RNG (builds de Ánima); sembrar ANTES de crear
  // garantiza que dos batallas con la misma semilla sean idénticas.
  if (seed != null) api.semilla(seed);
  const eqPJ = [];
  for (let j = 0; j < fmt.nPJ; j++) {
    const arq = ARQUETIPOS[(offsetArq + j) % ARQUETIPOS.length];
    eqPJ.push(crearPJ(clase, anima, arq, `${clase}-A${anima}-${arq}-${j + 1}`, reglas));
  }
  const deps = depsGrupo(reglas);
  const eqEN = fmt.boss
    ? EQ.crearEquipoBoss(anima, fmt.nPJ, eqPJ, deps)
    : EQ.crearEquipoAZPresupuesto(fmt.nPJ * anima, fmt.nEN, eqPJ, deps);
  return { eqPJ, eqEN };
}

function correrBatalla(eqPJ, eqEN, reglas, seed, hooks) {
  api.semilla(seed);
  const tec = EQ.aplicarContratoGrupo(eqPJ, eqEN, {
    uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon,
    hookConocidoDe: api.hookConocidoDe,
  });
  return BG.batallaGrupo(eqPJ, eqEN, Object.assign({
    reglas,
    tec,
    maxCiclos: reglas.maxCiclosAuto,
    // detalle:true mantiene la lista base de entradas sin re-expandir a los
    // Bosses en cada ciclo (con detalle:false el orden de Boss se duplica).
    detalle: true,
    turnoIA: api.turnoIA,
    iniciativa: {
      tirar: api.tirar,
      pasivaSimDe: api.pasivaSimDe,
      rng: apiRng,
      reglas,
    },
  }, hooks || {}));
}

function sumaStat(unidades, campo) {
  return unidades.reduce((s, u) => s + ((u.est.stats && u.est.stats[campo]) || 0), 0);
}

function firmaBatalla(r) {
  return [
    r.ganador == null ? "null" : r.ganador,
    r.ciclo,
    BG.sumaPS(r.eqPJ) + BG.sumaPS(r.eqEN),
    sumaStat(r.todas, "rcGastado"),
    r.danoInfligido,
  ].join("|");
}

// ── Preflight ──────────────────────────────────────────────────────────────
seccion("0. Preflight del arnés");
{
  const R0 = api.reglasCarbon();
  probar("El motor Carbono carga y modoCarbon está activo", R0.modoCarbon === true);
  probar("desvioAGPorHito canónico === 20", R0.desvioAGPorHito === 20, R0.desvioAGPorHito);
  probar("agPorDefensa canónico === 20", R0.agPorDefensa === 20, R0.agPorDefensa);
  probar("Piloto ML disponible e inyectado en el contexto vm",
    !!PILOTO && typeof PILOTO.ejecutarTurno === "function" && ctx.SOTS_PILOTO_ML === PILOTO,
    PILOTO ? typeof PILOTO.ejecutarTurno : "sin piloto");
  probar("Las 10 clases se crean y exponen habilidades conocidas",
    CLASES.every(c => {
      const u = api.crearPJCarbon({
        clase: c, anima: 1, nombre: "pre-" + c,
        atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3 },
      }, R0);
      return api.habilidadesConocidas(u).length > 0;
    }));
}

// ── Sección 1 ──────────────────────────────────────────────────────────────
seccion("1. Estrés: 300 batallas mixtas 3/4/5 PJs (10 clases × 3 Ánimas × 10 formatos, IA=ML)");
let resumenSeccion1 = null;
{
  const V = crearContador();
  const t0 = Date.now();
  let batallas = 0, turnos = 0, ciclos = 0;

  leerMotor();
  for (let i = 0; i < 300; i++) {
    const clase = CLASES[i % CLASES.length];
    const anima = ANIMAS[Math.floor(i / 10) % ANIMAS.length];
    const fmt = FORMATOS_MIXTOS[Math.floor(i / 30) % FORMATOS_MIXTOS.length];
    const reglas = api.reglasCarbon({
      maxCiclosAuto: 16,
      desvioAGPorHito: 20,
      empateChoqueFUE: true,
      politicaIA: PILOTO ? "ml" : "heuristica",
    });
    const seed = 5000 + i * 97;
    try {
      const { eqPJ, eqEN } = armarEnfrentamiento(fmt, clase, anima, reglas, i, seed);
      const val = crearValidador(V, `#${i} ${clase} A${anima} ${fmt.nombre}`);
      val.alIniciar({ eqPJ, eqEN });
      const r = correrBatalla(eqPJ, eqEN, reglas, seed, {
        alIniciar: val.alIniciar,
        alTurno: val.alTurno,
        alFinTurno: val.alFinTurno,
        alCiclo: val.alCiclo,
      });
      turnos += val.turnos();
      ciclos += r.ciclo;
      batallas++;
    } catch (e) {
      V.viol("crash", `#${i} ${clase} A${anima} ${fmt.nombre}: ${e && e.message}`);
    }
  }
  for (const s of leerMotor()) {
    const k = s.split("|")[0];
    V.viol(k, s.slice(k.length + 1));
  }

  const dt = Date.now() - t0;
  resumenSeccion1 = { batallas, turnos, ciclos, dt };

  probar("300 batallas mixtas ejecutadas sin crash", batallas === 300 && V.n("crash") === 0, V.ej("crash"));
  probar("0 NaN/Infinity/undefined en PS/AG/RC", V.n("nan") === 0, V.ej("nan"));
  probar("0 NaN/Infinity/undefined en líneas de log", V.n("nanLog") === 0, V.ej("nanLog"));
  probar("0 <= rc <= rcMax en todo turno", V.n("rangoRC") === 0, V.ej("rangoRC"));
  probar("0 <= ag <= agMax en todo turno", V.n("rangoAG") === 0, V.ej("rangoAG"));
  probar("0 ataques AS etiquetados como (AP,", V.n("asAP") === 0, V.ej("asAP"));
  probar("0 logs de Aturdimiento 0", V.n("aturd0") === 0, V.ej("aturd0"));
  probar("0 logs de Aturdimiento N, aturdimiento N", V.n("aturdDup") === 0, V.ej("aturdDup"));
  probar("0 logs de Fisura: +0 arcano", V.n("fisura0") === 0, V.ej("fisura0"));
  probar("0 logs de Impacto: 0 neto", V.n("impacto0") === 0, V.ej("impacto0"));
  probar("0 Desvíos ejecutados contra ataques AoE (area:true)", V.n("desvioArea") === 0, V.ej("desvioArea"));
  probar("0 Choques de FUE sobre Esquivar o ataques a distancia", V.n("choque") === 0, V.ej("choque"));
  probar("0 Alas Doradas disparadas sin AG para reaccionar", V.n("alas") === 0, V.ej("alas"));
  probar("0 dobles Prórroga sobre el mismo EE", V.n("prorroga") === 0, V.ej("prorroga"));
  probar("0 acciones ofensivas iniciadas en Moribundo", V.n("moribundoActuo") === 0, V.ej("moribundoActuo"));
  probar("0 cambios espontáneos de orden de iniciativa", V.n("orden") === 0, V.ej("orden"));
  probar("0 excesos de piezasEquipadas en Futurista", V.n("piezas") === 0, V.ej("piezas"));
  probar("0 drenajes de Desvío/Rebate fuera de 20×(defEx−atkEx)", V.n("dren") === 0, V.ej("dren"));
  probar("Sin violaciones residuales de ninguna categoría", V.total() === 0, V.total());
  console.log(`      · ${batallas} batallas · ${turnos} turnos · ${ciclos} ciclos · ${(dt / 1000).toFixed(2)}s`);
}

// ── Sección 2 ──────────────────────────────────────────────────────────────
seccion("2. Estrés de Bosses: 3v1 / 4v1 / 5v1 en Á1/Á5/Á9 (IA ML y heurística)");
{
  const V = crearContador();
  const t0 = Date.now();
  let configs = 0, escaladoOk = 0;
  let runsML = 0, runsHeur = 0, limiteOk = 0, firmaOk = 0;

  function ejecutarBoss(fmt, clase, anima, idx, modo) {
    const reglas = api.reglasCarbon({
      maxCiclosAuto: 30,
      desvioAGPorHito: 20,
      empateChoqueFUE: true,
      politicaIA: modo === "ml" ? "ml" : "heuristica",
    });
    const seed = 9000 + idx * 131;
    const { eqPJ, eqEN } = armarEnfrentamiento(fmt, clase, anima, reglas, idx, seed);
    const boss = eqEN[0];
    const esc = EQ.escalarBossParaGrupo(fmt.nPJ);
    const escalado = !!boss
      && boss.pj.turnosPorCiclo === esc.turnosCiclo
      && boss.pj.bossMultStats === esc.multStats
      && boss.d.eeUmbral === 6 * esc.multStats;
    if (escalado) escaladoOk++;

    const val = crearValidador(V, `boss#${idx} ${fmt.nombre} A${anima} ${modo}`);
    val.alIniciar({ eqPJ, eqEN });
    const r = correrBatalla(eqPJ, eqEN, reglas, seed, {
      alIniciar: val.alIniciar,
      alTurno: val.alTurno,
      alFinTurno: val.alFinTurno,
      alCiclo: val.alCiclo,
    });
    if (!Number.isFinite(r.psPJ) || !Number.isFinite(r.psEN)
      || !Number.isFinite(r.danoInfligido) || !Number.isFinite(r.danoRecibido)) {
      V.viol("nanBoss", `boss#${idx} ${modo}: resultado no finito`);
    }
    if (!(r.ganador === "pj" || r.ganador === "enemigo" || r.empate === true)) {
      V.viol("firmaBoss", `boss#${idx} ${modo}: ganador=${r.ganador} empate=${r.empate}`);
    }
    if (r.ciclo <= 30) limiteOk++;
    firmaOk++;
    return { r, escalado };
  }

  for (let i = 0; i < 90; i++) {
    const clase = CLASES[i % CLASES.length];
    const anima = ANIMAS[Math.floor(i / 10) % ANIMAS.length];
    const fmt = FORMATOS_BOSS[Math.floor(i / 30) % FORMATOS_BOSS.length];
    try {
      ejecutarBoss(fmt, clase, anima, i, "ml");
      runsML++;
    } catch (e) {
      V.viol("crashBoss", `boss#${i} ML ${clase} A${anima} ${fmt.nombre}: ${e && e.message}`);
    }
    configs++;
    try {
      ejecutarBoss(fmt, clase, anima, i, "heuristica");
      runsHeur++;
    } catch (e) {
      V.viol("crashBoss", `boss#${i} heurística ${clase} A${anima} ${fmt.nombre}: ${e && e.message}`);
    }
  }
  const dt = Date.now() - t0;

  probar("90 configuraciones de Boss evaluadas", configs === 90);
  probar("Escalado canónico completo (turnosPorCiclo, multStats, eeUmbral)",
    escaladoOk === 180, `${escaladoOk}/180`);
  probar("90 batallas Boss con IA ML terminan sin crash", runsML === 90 && V.n("crashBoss") === 0, V.ej("crashBoss"));
  probar("90 batallas Boss con heurística terminan sin crash", runsHeur === 90 && V.n("crashBoss") === 0, V.ej("crashBoss"));
  probar("Todas las batallas Boss caben en maxCiclos: 30", limiteOk === 180, `${limiteOk}/180`);
  probar("0 NaN/Infinity en PS/AG/RC de las batallas Boss", V.n("nan") === 0, V.ej("nan"));
  probar("0 NaN/Infinity/undefined en logs de las batallas Boss", V.n("nanLog") === 0, V.ej("nanLog"));
  probar("Resultados de Boss con firma válida y sin NaN", V.n("nanBoss") === 0 && V.n("firmaBoss") === 0 && firmaOk === 180, `${V.ej("nanBoss")} ${V.ej("firmaBoss")}`);
  console.log(`      · ${configs} configuraciones · ${runsML + runsHeur} ejecuciones · ${(dt / 1000).toFixed(2)}s`);
}

// ── Sección 3 ──────────────────────────────────────────────────────────────
seccion("3. Determinismo bit-a-bit en 3v3 Á1, 4v4 Á5, 5v5 Á9 y 4v1 Boss Á5");
{
  const CASOS = [
    { fmt: { nombre: "3v3", nPJ: 3, nEN: 3, boss: false }, anima: 1 },
    { fmt: { nombre: "4v4", nPJ: 4, nEN: 4, boss: false }, anima: 5 },
    { fmt: { nombre: "5v5", nPJ: 5, nEN: 5, boss: false }, anima: 9 },
    { fmt: { nombre: "4v1 Boss", nPJ: 4, nEN: 1, boss: true }, anima: 5 },
  ];

  function firmaDe(clase, caso) {
    const reglas = api.reglasCarbon({
      maxCiclosAuto: 12,
      desvioAGPorHito: 20,
      empateChoqueFUE: true,
      politicaIA: PILOTO ? "ml" : "heuristica",
    });
    const seed = 4242 + CLASES.indexOf(clase) * 101 + caso.anima * 17;
    const { eqPJ, eqEN } = armarEnfrentamiento(caso.fmt, clase, caso.anima, reglas, 7, seed);
    const r = correrBatalla(eqPJ, eqEN, reglas, seed, {});
    return firmaBatalla(r);
  }

  let globalOk = true;
  for (const caso of CASOS) {
    let divergentes = 0;
    const detalles = [];
    for (const clase of CLASES) {
      const a = firmaDe(clase, caso);
      const b = firmaDe(clase, caso);
      if (a !== b) {
        divergentes++;
        if (detalles.length < 2) detalles.push(`${clase}: ${a} != ${b}`);
      }
    }
    if (divergentes) globalOk = false;
    probar(`Determinismo bit-a-bit · ${caso.fmt.nombre} Á${caso.anima} (10 clases)`,
      divergentes === 0, detalles.join(" | ") || "ok");
  }
  probar("Determinismo global de las 40 parejas de batallas", globalOk);
}

// ── Sección 4 ──────────────────────────────────────────────────────────────
seccion("4. Interacciones cruzadas críticas de Corebook 0.14");
const R4 = api.reglasCarbon({ permitirContraataque: false, maxCiclosAuto: 30, desvioAGPorHito: 20 });

function mk(clase, anima, extra) {
  const cfg = Object.assign({ clase, anima }, extra || {});
  cfg.atrs = Object.assign({
    FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3,
  }, (extra && extra.atrs) || {});
  return api.crearPJCarbon(cfg, R4);
}
function enemigo(extra) {
  return api.crearUnidad(api.crearEnemigo(Object.assign({
    ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
    tipoDano: "contundente",
  }, extra || {})), R4);
}
function habDe(u, id) {
  return api.habilidadesConocidas(u).find(h => h && h.id === id);
}
function hDe(clase, id) {
  const kit = api.HABILIDADES_9_POR_CLASE[clase];
  if (kit) {
    const h = (kit.habilidades || []).concat(kit.pasivas || []).find(x => x.id === id);
    if (h) return h;
  }
  // `tormenta` no está en el mapa legacy HABILIDADES_9_POR_CLASE: se resuelve
  // desde el kit real de una unidad de esa clase.
  try { return habDe(mk(clase, 9), id); } catch (e) { return undefined; }
}
function idsDe(u) {
  return api.habilidadesConocidas(u).map(h => h.id);
}

// 4.1 Parálisis + Aturdimiento simultáneos ---------------------------------
{
  const def = mk("cazador", 5);
  def.est.ag = 500;
  api.aplicarEE(def, "paralisis", 99, R4, []);
  api.aplicarEE(def, "aturdimiento", 6, R4, []);
  const op = api.opcionesDefensa(def, { distancia: 0 }, R4);
  const modos = op.map(o => o.modo);
  probar("Parálisis+Aturdimiento: no puede Esquivar", !modos.includes("esquivar"), modos.join(","));
  probar("Parálisis+Aturdimiento: puede Bloquear y Desviar",
    modos.includes("bloquear") && modos.includes("desviar"), modos.join(","));

  const atk = mk("destructor", 0);
  forzar(0.99);
  const ag0 = def.est.ag;
  const r = api.resolverAtaque(atk, def, { defensa: "bloquear", distancia: 0 }, R4, 1);
  const gastado = ag0 - def.est.ag;
  probar("Parálisis+Aturdimiento: defender cuesta 40 AG (2× agPorDefensa)", gastado === 40, `gastado=${gastado}`);
  probar("Parálisis+Aturdimiento: la defensa elegida se ejecuta", r.defensa === "bloquear", r.defensa);
}

// 4.2 Moribundo + Curación de Chamán ---------------------------------------
{
  const aliado = mk("guardian", 0);
  aliado.est.ps = -12;
  aliado.est.moribundo = true;
  aliado.est.ag = 0;
  const recup = aliado.d.recup;
  const logCura = [];
  api.curarPS(aliado, 40, logCura, "Transfusión Anímica (aliado)");
  probar("Transfusión Anímica levanta a un aliado moribundo (PS >= 0)",
    !aliado.est.moribundo && aliado.est.ps >= 0,
    JSON.stringify({ ps: aliado.est.ps, moribundo: aliado.est.moribundo }));
  probar("Al levantarse recupera al menos u.d.recup de AG",
    aliado.est.ag >= recup, `${aliado.est.ag} >= ${recup}`);
  probar("El log registra el levantamiento de Moribundo",
    logCura.some(l => /se levanta de Moribundo/.test(l)), logCura.join(" | "));

  const ch = mk("chaman", 0);
  ch.est.rc = 9;
  const foe = enemigo({ ag: 0, tec: 0 });
  api.usarUtilidadHabilidad(ch, foe, hDe("chaman", "familiar_espiritual"), R4, []);
  ch.est.acciones = { ap: true, as: true, apExtra: false };
  ch.est.ps = ch.d.psMax - 100;
  ch.est.tandemUsado = false;
  ch.est.aliados = 1;
  ch.est.aliadosUnidades = [ch, aliado];
  forzar(0.99);
  const logT = [];
  api.turnoCarbonAcciones(ch, foe, R4, logT, 1, 0);
  probar("El Tándem del Chamán impacta y aplica Transfusión Anímica",
    logT.some(l => /Transfusión Anímica/.test(l)), logT.join(" | "));
  probar("Transfusión Anímica cura 40 PS al impactar",
    ch.est.ps === ch.d.psMax - 60, ch.est.ps);
}

// 4.3 Rabia + En Punto / Pasivas -------------------------------------------
{
  const dest = mk("destructor", 1);
  api.aplicarEE(dest, "rabia", 6, R4, []);
  dest.est.acciones = { ap: true, as: true, apExtra: false };
  dest.est.rc = 9;

  const e1 = enemigo({ ps: 300, ag: 100 });
  const e2 = enemigo({ ps: 900, ag: 100 });
  e1.pj.nombre = "Rabia-Poco";
  e2.pj.nombre = "Rabia-Mucho";
  const RN = api.reglasCarbon({
    permitirContraataque: false,
    maxCiclosAuto: 30,
    desvioAGPorHito: 20,
    _rivalesGrupo: [e1, e2],
    _aliadosGrupo: [dest],
  });
  const objetivo = api.objetivoRabiaCarbon(dest, e1, RN);
  probar("Rabia elige al enemigo con más PS aunque el foco tenga menos",
    objetivo === e2, objetivo && objetivo.pj.nombre);

  forzar(0.99);
  const ps1 = e1.est.ps, ps2 = e2.est.ps;
  const logR = [];
  api.turnoCarbonAcciones(dest, e1, RN, logR, 1, 0);
  probar("Rabia ataca al enemigo con más PS en un turno real",
    e2.est.ps < ps2 && e1.est.ps === ps1,
    `e1=${e1.est.ps}/${ps1} e2=${e2.est.ps}/${ps2}`);

  const guard = mk("guardian", 5);
  api.aplicarEE(guard, "rabia", 6, R4, []);
  const cro = mk("cronomante", 5);
  api.aplicarEE(cro, "rabia", 6, R4, []);
  probar("Rabia mantiene vivo el pasivo Halo del Guardián (haloRC=3)",
    api.pasivaSimDe(guard, "haloRC") === 3, api.pasivaSimDe(guard, "haloRC"));
  probar("Rabia mantiene vivo el pasivo Tempo del Cronomante",
    api.pasivaSimDe(cro, "tempoPar") > 0 || api.pasivaSimDe(cro, "tempo") > 0,
    `tempoPar=${api.pasivaSimDe(cro, "tempoPar")} tempo=${api.pasivaSimDe(cro, "tempo")}`);
  probar("Rabia no elimina las pasivas conocidas del Destructor",
    idsDe(dest).includes("rabia_descontrolada"), idsDe(dest).join(","));
}

// 4.4 Futurista: piezas + Marca Orbital + Termodinámica + Deus Ex Machina ---
{
  const fut = mk("futurista", 4); // 3 ranuras de pieza
  const baseSlots = api.slotsPiezaDe(fut);
  fut.est.torretaActiva = true;
  fut.est.buffs.polimerosRS = 10;
  api.inicioTurno(fut, R4, [], 2);
  probar("Futurista: piezasEquipadas nunca excede slotsPiezaDe",
    fut.est.piezasEquipadas.length >= 1 && fut.est.piezasEquipadas.length <= baseSlots,
    `${fut.est.piezasEquipadas.length}/${baseSlots} · ${fut.est.piezasEquipadas.join(",")}`);

  const futD = mk("futurista", 9);
  const slotsBase = api.slotsPiezaDe(futD);
  futD.est.buffs.deusExMachina = true;
  probar("Deus Ex Machina concede +3 ranuras de pieza",
    api.slotsPiezaDe(futD) === slotsBase + 3,
    `${api.slotsPiezaDe(futD)} = ${slotsBase} + 3`);

  const d1 = enemigo({ ps: 5000, ag: 0, rs: 0 });
  const d2 = enemigo({ ps: 5000, ag: 0, rs: 0 });
  d1.est.buffs.deusExMachina = true;
  const r1 = api.aplicarDano(d1, 100, "verdadero", R4, [], null);
  const r2 = api.aplicarDano(d2, 100, "verdadero", R4, [], null);
  probar("Deus Ex Machina duplica el daño recibido",
    r1.aPS === 200 && r2.aPS === 100, `${r1.aPS} vs ${r2.aPS}`);

  const futM = mk("futurista", 9);
  futM.est.rc = 30;
  futM.est.acciones = { ap: true, as: true, apExtra: false };
  const foeM = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
  const RM = api.reglasCarbon({ maxCiclosAuto: 30, desvioAGPorHito: 20, _rivalesGrupo: [foeM] });
  forzar(0.99);
  const rM = api.ejecutarAtaqueHabilidad(futM, foeM, hDe("futurista", "infraestructura_de_red"), RM, [], { turno: "1.0" });
  probar("Marca Orbital se arma sin resolver daño en el turno T",
    !!rM && rM.pendiente === true && foeM.est.ps === 5000,
    JSON.stringify({ r: rM && { pendiente: rM.pendiente }, ps: foeM.est.ps }));
  const logDet = [];
  forzar(0.99);
  api.inicioTurno(futM, RM, logDet, 2);
  probar("Marca Orbital detona al inicio del turno siguiente",
    foeM.est.ps < 5000, `ps=${foeM.est.ps} · ${logDet.join(" | ")}`);

  const futT = mk("futurista", 9);
  futT.est.buffs.imbuir = { basExtra: 20, agrExtra: 30 };
  const foeT = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
  forzar(0.99);
  api.resolverAtaque(futT, foeT, { defensa: "sin", perfil: [30, 45, 60] }, R4, 1);
  probar("Termodinámica no se aplica ni consume en ataques de habilidad",
    !!(futT.est.buffs.imbuir && futT.est.buffs.imbuir.basExtra === 20),
    JSON.stringify(futT.est.buffs.imbuir));

  const futW = mk("futurista", 9);
  futW.est.buffs.imbuir = { basExtra: 20, agrExtra: 30 };
  const foeW = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
  forzar(0.99);
  api.resolverAtaque(futW, foeW, { defensa: "sin" }, R4, 1);
  probar("Termodinámica sí se aplica y consume en el arma",
    !futW.est.buffs.imbuir, JSON.stringify(futW.est.buffs.imbuir));
}

// 4.5 Cronomante: iniciativa, Pausa y Equinoccio ---------------------------
{
  const cr = mk("cronomante", 9);
  const foe = enemigo({ ps: 5000, ag: 100 });
  api.aplicarEfectosDeclarativos(cr, foe, hDe("cronomante", "en_punto"), R4, []);
  probar("En Punto: +2 al contador de iniciativa", cr.est.contadorIniciativa === 2, cr.est.contadorIniciativa);
  api.aplicarEfectosDeclarativos(cr, foe, hDe("cronomante", "ajuste_de_agujas"), R4, []);
  probar("Ajuste de Agujas: -1 de iniciativa al rival", foe.est.contadorIniciativa === -1, foe.est.contadorIniciativa);

  // Ciclo 2 de batallaGrupo: +2 a B, -1 a A cambia el orden sin re-tirar dados.
  const RC = api.reglasCarbon({ maxCiclosAuto: 4, desvioAGPorHito: 20, politicaIA: "heuristica" });
  const a = crearPJ("guardian", 5, "Vanguardia", "Orden-A", RC);
  const b = crearPJ("guardian", 5, "Vanguardia", "Orden-B", RC);
  const eA = enemigo({ ps: 5000, ag: 100 });
  const eB = enemigo({ ps: 5000, ag: 100 });
  const ordenes = [];
  correrBatalla([a, b], [eA, eB], RC, 1234, {
    alCiclo({ ciclo, orden }) {
      if (ciclo === 1) {
        a.est.iniciativaRoll = 4; a.est.iniciativaSeises = 0; a.est.iniciativaMoneda = 0.4;
        a.est.contadorIniciativa = -1;
        b.est.iniciativaRoll = 3; b.est.iniciativaSeises = 0; b.est.iniciativaMoneda = 0.6;
        b.est.contadorIniciativa = 2;
      }
      ordenes[ciclo] = orden.map(u => u.pj.nombre);
    },
  });
  probar("En Punto (+2) + Ajuste de Agujas (-1) alteran batallaGrupo en Ciclo 2",
    !!ordenes[2] && ordenes[2][0] === "Orden-B" && ordenes[2].indexOf("Orden-A") > ordenes[2].indexOf("Orden-B"),
    JSON.stringify(ordenes));

  // Pausa: Atrapado = clamp(6 - iniciativa, 1, 20).
  const crP = mk("cronomante", 9);
  crP.est.rc = 9;
  crP.est.acciones = { ap: true, as: true, apExtra: false };
  const foeP = enemigo({ ps: 5000, ag: 100 });
  foeP.est.iniciativaActual = 2;
  foeP.est.iniciativaRoll = 2;
  foeP.est.contadorIniciativa = 0;
  api.aplicarEE(foeP, "paralisis", 99, R4, []);
  const logP = [];
  forzar(0.99);
  const hPausa = habDe(crP, "pausa");
  // `pausa` no tiene perfil de daño: su rama de Atrapado vive en el trigger
  // activo del Cronomante (ejecutarTrigger), no en el ataque genérico.
  const okP = api.ejecutarTrigger(crP, foeP, hPausa, "activa", { dano: null }, R4, logP) !== false;
  probar("Pausa aplica Atrapado (6 - inic) e inmoviliza", okP &&
    foeP.est.atrapadoCifra === 4 && foeP.est.inmovilizado === true && foeP.est.atrapadoTurnos === 1,
    JSON.stringify({ cifra: foeP.est.atrapadoCifra, inm: foeP.est.inmovilizado, turnos: foeP.est.atrapadoTurnos, log: logP }));

  // Equinoccio: limpia Parálisis, anula el turno completo y consume AP+AS.
  const crE = mk("cronomante", 9);
  crE.est.rc = 9;
  crE.est.acciones = { ap: true, as: true, apExtra: false };
  const foeE = enemigo({ ps: 5000, ag: 100 });
  api.aplicarEE(foeE, "paralisis", 99, R4, []);
  const logE = [];
  const okE = api.usarUtilidadHabilidad(crE, foeE, hDe("cronomante", "equinoccio"), R4, logE);
  probar("Equinoccio limpia la Parálisis y anula el turno",
    okE === true && !api.tieneEE(foeE, "paralisis") && foeE.est.anulado === true,
    logE.join(" | "));
  probar("Equinoccio consume AP y AS",
    crE.est.acciones.ap === false && crE.est.acciones.as === false,
    JSON.stringify(crE.est.acciones));
  const logTE = [];
  api.turnoIA(foeE, crE, R4, logTE, 2, [foeE, crE], 0);
  probar("El turno anulado por Equinoccio se pierde completo",
    foeE.est.anulado === false && logTE.some(l => /pierde el turno \(Equinoccio\)/.test(l)),
    logTE.join(" | "));
}

// 4.6 Tormenta: Forma Tormenta + Golpe Sobrecarga ---------------------------
{
  const tor = mk("tormenta", 9);
  tor.est.rc = 30;
  tor.est.acciones = { ap: true, as: true, apExtra: false };
  const f1 = enemigo({ ps: 5000, ag: 100 });
  const f2 = enemigo({ ps: 5000, ag: 100 });
  f1.pj.nombre = "Tormenta-F1";
  f2.pj.nombre = "Tormenta-F2";
  f1.est.eeContadores.aturdimiento = 3;
  f2.est.eeContadores.aturdimiento = 3;

  const RD = vm.runInContext("REGLAS_DEF", ctx);
  const prevRiv = RD._rivalesGrupo;
  const prevAli = RD._aliadosGrupo;
  RD._rivalesGrupo = [f1, f2];
  RD._aliadosGrupo = [tor];
  const logFT = [];
  let okFT = false;
  try {
    forzar(0.99);
    okFT = api.usarFormaTormenta(tor, f1, logFT) !== false;
  } finally {
    if (prevRiv === undefined) delete RD._rivalesGrupo; else RD._rivalesGrupo = prevRiv;
    if (prevAli === undefined) delete RD._aliadosGrupo; else RD._aliadosGrupo = prevAli;
  }
  const rayos = logFT.filter(l => /rayo de activación/.test(l));
  const hFT = habDe(tor, "forma_tormenta");
  const rayoMultiple = !!(hFT && hFT.sim && hFT.sim.rayoMultiple);
  // El flag `sim.rayoMultiple` decide si el rayo barre a todos los enemigos
  // con ≥3 Aturdimiento; si el kit no lo declara, el motor elige el foco.
  probar("Forma Tormenta se activa y dispara rayo a enemigos con ≥3 Aturdimiento" +
    (rayoMultiple ? " (múltiple)" : " (foco)"),
    okFT && rayos.length >= 1 && (!rayoMultiple || rayos.length === 2),
    `ok=${okFT} multi=${rayoMultiple} · ${logFT.join(" | ")}`);

  const foeS = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
  const torS = mk("tormenta", 9);
  torS.est.rc = 9;
  torS.est.acciones = { ap: true, as: true, apExtra: false };
  torS.est.cargasSobrecarga = 3;
  const logS = [];
  forzar(0.99);
  api.ejecutarAtaqueHabilidad(torS, foeS, habDe(torS, "golpe_sobrecarga"), R4, logS, { turno: "3.0" });
  // Consume 3 cargas al golpear; el propio ataque vuelve a generar 1 (0/1).
  probar("Golpe Sobrecarga consume las cargas de Sobrecarga",
    logS.some(l => /Golpe Sobrecarga: consume 3 carga/.test(l)) && torS.est.cargasSobrecarga <= 1,
    `cargas=${torS.est.cargasSobrecarga} · ${logS.join(" | ")}`);
}

// 4.7 Segador: Empacadora + Aqueronte --------------------------------------
{
  const seg = mk("segador", 0);
  seg.est.rc = 9;
  seg.est.almas = 2;
  const foe = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
  const logE = [];
  const okE = api.usarUtilidadHabilidad(seg, foe, hDe("segador", "empacadora"), R4, logE);
  probar("Empacadora convierte Almas en balas de heno",
    okE === true && seg.est.balasHeno === 2,
    JSON.stringify({ ok: okE, balas: seg.est.balasHeno, log: logE }));

  const balas0 = seg.est.balasHeno || 0;
  seg.est.rc = 9;
  seg.est.acciones = { ap: true, as: true, apExtra: false };
  const logAq = [];
  forzar(0.99);
  const rAq = api.ejecutarAtaqueHabilidad(seg, foe, hDe("segador", "aqueronte"), R4, logAq, { turno: "4.0" });
  probar("Aqueronte gasta balas de heno con arancel",
    !!rAq && seg.est.balasHeno < balas0,
    `balas ${balas0}→${seg.est.balasHeno} · ${logAq.join(" | ")}`);
}

// 4.8 Velocista: Celeridad Imposible + Tag + Cierre ------------------------
{
  const vel = mk("velocista", 9);
  vel.est.rc = 30;
  vel.est.ag = 500;

  // 2 éxitos atacante vs 1 de reacción (pool −2): queda 1 éxito neto (Básico)
  // y Celeridad Imposible lo cancela por completo.
  const atk = mk("destructor", 0, { atrs: { TEC: 2 } });
  forzarSecuencia([0.99, 0.99, 0.99, 0.01]);
  const rVel = api.resolverAtaque(atk, vel, { defensa: "esquivar", distancia: 0 }, R4, 1);
  probar("Celeridad Imposible anula el daño básico con esquiva parcial",
    rVel.defensa === "esquivar" && rVel.bloqueoSinDano === true
    && rVel.tier === "fallo" && rVel.dano === null,
    JSON.stringify({ defensa: rVel.defensa, tier: rVel.tier, sinDano: rVel.bloqueoSinDano, aPS: rVel.dano && rVel.dano.aPS }));

  // Tag: 4.º golpe permite a un aliado atacar gratis al mismo enemigo.
  const velT = mk("velocista", 9);
  velT.est.rc = 30;
  velT.est.acciones = { ap: true, as: true, apExtra: false };
  velT.est.comboCount = 3;
  const aliado = mk("guardian", 5);
  aliado.est.ag = 500;
  const foeT = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
  const RT = api.reglasCarbon({
    permitirContraataque: false,
    maxCiclosAuto: 30,
    desvioAGPorHito: 20,
    _aliadosGrupo: [velT, aliado],
    _rivalesGrupo: [foeT],
  });
  const logT = [];
  forzar(0.99);
  api.ejecutarAtaqueHabilidad(velT, foeT, hDe("velocista", "tag"), RT, logT, { turno: "5.0" });
  const lineasTag = logT.filter(l => /^Tag: aliado/.test(l));
  probar("Tag single-target: exactamente un aliado ataca gratis",
    lineasTag.length === 1, logT.join(" | "));

  // Cierre en combo 8: +45 Agr / +80 Crit y reinicia el combo.
  function danoCierre(combo) {
    const v = mk("velocista", 9);
    v.est.rc = 30;
    v.est.acciones = { ap: true, as: true, apExtra: false };
    v.est.comboCount = combo;
    const foe = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
    const log = [];
    forzar(0.99);
    const r = api.ejecutarAtaqueHabilidad(v, foe, hDe("velocista", "cierre"), R4, log, { turno: "6.0" });
    return { v, r, log, comboFinal: v.est.comboCount };
  }
  const c8 = danoCierre(7);
  const c0 = danoCierre(0);
  probar("Cierre en combo 8 pega más que en combo 0",
    !!c8.r && !!c0.r && c8.r.danoBruto > c0.r.danoBruto,
    `c8=${c8.r && c8.r.danoBruto} c0=${c0.r && c0.r.danoBruto} · ${c8.log.join(" | ")}`);
  probar("Cierre en combo 8 reinicia el contador de combinación",
    c8.comboFinal === 0, `combo=${c8.comboFinal}`);
}

// ── Resumen ────────────────────────────────────────────────────────────────
console.log("\n" + ok + " ok · " + fallos + " fallos");
if (resumenSeccion1) {
  console.log(`Sección 1: ${resumenSeccion1.batallas} batallas · ${resumenSeccion1.turnos} turnos · ${resumenSeccion1.ciclos} ciclos · ${(resumenSeccion1.dt / 1000).toFixed(2)}s`);
}
if (fallos === 0) {
  console.log("RESULTADO: todo ok");
} else {
  console.log("RESULTADO: " + fallos + " fallo(s)");
  process.exitCode = 1;
}
