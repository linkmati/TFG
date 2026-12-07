#!/usr/bin/env node
/* ml/rl_worker.js — Worker NDJSON de alto rendimiento para entrenar ml/pesos/<clase>.json.
 *
 * Ejecuta lotes enteros de episodios en V8 puro (sin ida y vuelta IPC por paso),
 * usando exactamente `ml/piloto_runtime.js` + `core/motor_runtime.js` (cero skew).
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const readline = require("readline");

const SIM_DIR = path.resolve(__dirname, "..");

// Wave 4: builds canónicos (equipoLibre) para aliados sin override de episodio.
let _animaBuildsCache = null;
function _animaBuildsML() {
  if (_animaBuildsCache !== null) return _animaBuildsCache;
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(SIM_DIR, "ml/anima_builds.json"), "utf8"));
    _animaBuildsCache = raw || {};
  } catch (e) {
    _animaBuildsCache = {};
  }
  return _animaBuildsCache;
}
function _buildDeAnimaBuilds(claseId) {
  const all = _animaBuildsML();
  const b = (all && all.clases && typeof all.clases === "object")
    ? all.clases[claseId]
    : all[claseId];
  return (b && typeof b === "object") ? b : null;
}
function _equipoLibreDeAnimaBuilds(claseId) {
  const b = _buildDeAnimaBuilds(claseId);
  return (b && b.equipoLibre && typeof b.equipoLibre === "object" && !Array.isArray(b.equipoLibre))
    ? b.equipoLibre
    : null;
}
function _atrSecundarioDeAnimaBuilds(claseId) {
  const b = _buildDeAnimaBuilds(claseId);
  const v = b && (b.atrSecundario != null ? b.atrSecundario : b.statSecundaria);
  return (typeof v === "string" && v) ? v : null;
}

// Cargar el stack oficial del simulador (mismo orden que az_vs_9.js / az_grupo.js).
// `systems/sots/index.js` incluye habilidades/kits/carbon_extra.js en SOTS_FILES:
// el overlay hidrata las 15 clases de Wave 3 en globalThis.CLASES (Fénix,
// Arquitecto, Tejedor, Múltiple y Psiónico incluidas).
require(path.join(SIM_DIR, "systems/sots/index.js"));
const ARCHIVOS = [
  "core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "core/motor_util.js", "core/motor_runtime.js",
];
for (const f of ARCHIVOS) {
  vm.runInThisContext(fs.readFileSync(path.join(SIM_DIR, f), "utf8"), { filename: f });
}
const tablas = require(path.join(SIM_DIR, "az/tablas.js"));
const amenaza = require(path.join(SIM_DIR, "az/amenaza.js"));
const calibracion = require(path.join(SIM_DIR, "az/calibracion.js"));
const GRUPO_BATALLA = require(path.join(SIM_DIR, "grupo/batallaGrupo.js"));
const PILOTO = require(path.join(SIM_DIR, "ml/piloto_runtime.js"));

tablas.instalarTablaAmenazas(AMENAZAS, tablas.AZ20);

const motor = {
  crearPJCarbon, crearUnidad, crearEnemigoMixto, uniformarRSJugadorCarbon,
  semilla, turnoIA, tirar, pasivaSimDe,
  // `rng` consulta el RNG VIVO del motor (semilla() lo reemplaza); tablas.js lo
  // usa para variantes/perfiles de enemigo y para crearEquipoBoss.
  get rng() { return RNG; },
  danoMedioEnemigo, valoresArma,
  // Wave A/B: variantes, perfiles RS y descanso corto (3 oleadas).
  aplicarVarianteEnemigoCarbon, aplicarPerfilRSEnemigoCarbon, aplicarDescansoCortoCarbon,
};

// PRNG independiente para muestreo estocástico de la política (no perturba el RNG de dados)
function makePolicyRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function decodeWeights(wObj) {
  const dec = (b64) => {
    const buf = Buffer.from(b64, "base64");
    return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  };
  return {
    obsDim: wObj.obs_dim || PILOTO.OBS_DIM,
    h1: wObj.h1,
    h2: wObj.h2,
    nAct: wObj.n_act,
    w1: dec(wObj.w1), b1: dec(wObj.b1),
    w2: dec(wObj.w2), b2: dec(wObj.b2),
    w3: dec(wObj.w3), b3: dec(wObj.b3),
    z1: new Float32Array(wObj.h1),
    z2: new Float32Array(wObj.h2),
    logits: new Float32Array(wObj.n_act),
    probs: new Float32Array(wObj.n_act),
  };
}

function forwardSample(net, obs, mask, greedy, rng, temp) {
  const { obsDim, h1, h2, nAct, w1, b1, w2, b2, w3, b3, z1, z2, logits, probs } = net;
  for (let i = 0; i < h1; i++) {
    let s = b1[i];
    const off = i * obsDim;
    // Soporta pesos antiguos con obs_dim < OBS_DIM (48/56/66) y actuales (72).
    const lim = Math.min(obsDim, obs.length);
    for (let j = 0; j < lim; j++) s += w1[off + j] * obs[j];
    z1[i] = Math.tanh(s);
  }
  for (let i = 0; i < h2; i++) {
    let s = b2[i];
    const off = i * h1;
    for (let j = 0; j < h1; j++) s += w2[off + j] * z1[j];
    z2[i] = Math.tanh(s);
  }
  let maxL = -1e30, best = 0;
  for (let i = 0; i < nAct; i++) {
    if (!mask[i]) { logits[i] = -1e30; continue; }
    let s = b3[i];
    const off = i * h2;
    for (let j = 0; j < h2; j++) s += w3[off + j] * z2[j];
    if (temp && temp !== 1) s /= temp;
    logits[i] = s;
    if (s > maxL) { maxL = s; best = i; }
  }
  if (greedy) return { act: best, logp: 0 };

  let sumE = 0;
  for (let i = 0; i < nAct; i++) {
    if (!mask[i]) { probs[i] = 0; continue; }
    const e = Math.exp(logits[i] - maxL);
    probs[i] = e;
    sumE += e;
  }
  const u = rng() * sumE;
  let acc = 0, chosen = best;
  for (let i = 0; i < nAct; i++) {
    if (!mask[i]) continue;
    acc += probs[i];
    if (acc >= u) { chosen = i; break; }
  }
  const p = Math.max(1e-8, probs[chosen] / sumE);
  return { act: chosen, logp: Math.log(p) };
}

function teamPsFrac(eq) {
  let ps = 0, max = 0;
  for (let i = 0; i < eq.length; i++) {
    ps += Math.max(0, eq[i].est.ps);
    max += Math.max(1, eq[i].d.psMax);
  }
  return max > 0 ? ps / max : 0;
}

function runEpisode(clase, ep, reglas, policyHook, epBuf) {
  const anima = ep.anima;
  const nA = ep.nA;
  const nB = ep.nB;
  const az = Math.max(0.25, Math.min(20, Number(ep.az) || 1));
  const modo = ep.modo || "medio";
  reglas._pilotoMLHook = policyHook || null;
  reglas.politicaIA = policyHook ? "ml" : "heuristica";
  // Wave 3: acondicionamiento completo de build por episodio.
  //   kitEquipo       → id de kit ("kit1_ps".."kit5_ag") o "ml"
  //   animaInv        → "ml" | "proporcional" | { ps, ag, rs, rc }
  //   habilidadesAnima→ array de ids | "ml" | "random" | null
  const animaInv = ep.animaInv != null ? ep.animaInv : "ml";
  const habsAnima = ep.habilidadesAnima != null ? ep.habilidadesAnima : null;
  const kitEqEp = ep.kitEquipo != null ? ep.kitEquipo : "ml";
  const eqLibreEp = (ep.equipoLibre && typeof ep.equipoLibre === "object" && !Array.isArray(ep.equipoLibre))
    ? ep.equipoLibre
    : null;
  const allyHabs = ep.allyHabs != null ? ep.allyHabs : null;
  reglas.animaInv = animaInv;
  reglas._ordenActual = null;
  // Boss Kit (t.2/t.3 del jefe cada 3 turnos): default ON sólo en episodios boss.
  // Se resetea siempre para no filtrar el flag entre episodios del mismo lote.
  reglas.bossKitCarbon = Boolean(ep.boss) && ep.bossKit !== false;
  semilla(ep.seed);

  if (nA === 1 && nB === 1 && !ep.boss && !ep.mixta && !ep.oleadas3) {
    const uPJ = crearPJCarbon({
      clase, anima, nombre: clase + "_1", arquetipoRC: ep.arq || undefined,
      atrSecundario: ep.atrSecundario || undefined,
      kitEquipo: eqLibreEp ? undefined : kitEqEp,
      equipoLibre: eqLibreEp || undefined,
      animaInv, habilidadesAnima: habsAnima,
    }, reglas);
    uniformarRSJugadorCarbon(uPJ);
    const calDeps = { az20: tablas.AZ20, danoMedioEnemigo };
    const danoAZ = modo === "max"
      ? calibracion.danoTiradaCompletaPara(az, uPJ, reglas, calDeps).dano
      : calibracion.danoCalibradoPara(az, uPJ, reglas, calDeps).dano;
    const pjAZ = amenaza.crearAmenazaAZ(az, danoAZ, {
      az20: tablas.AZ20, crearEnemigoMixto, nombre: "AZ" + az,
    });
    const uAZ = crearUnidad(pjAZ, reglas);
    igualarTECDueloCarbon(uPJ, uAZ);
    const r = duelo(uPJ, uAZ, reglas);
    const win = r.ganador === uPJ;
    const psA = Math.max(0, uPJ.est.ps) / Math.max(1, uPJ.d.psMax);
    const psB = Math.max(0, uAZ.est.ps) / Math.max(1, uAZ.d.psMax);
    return {
      win, win2: false, score: win ? 1.0 : 0.0,
      ciclos: r.ciclo || 1, psA, psB, psA2: 0, psB2: 0,
      c1EndIdx: epBuf ? epBuf.length : 0, chain: false,
    };
  }

  // Todo PJ (target + aliados) se construye con su Kit canónico de
  // `ml/anima_builds.json` (kitEquipo = "ml" salvo override por episodio).
  const crearEqPJ = () => {
    // Los aliados usan siempre Kit/Ánima "ml" (builds canónicos) y habilidades
    // `allyHabs`; si su clase aún no tiene entrada en ml/anima_builds.json, el
    // motor cae con elegancia a "proporcional"/build de clase.
    if (Array.isArray(ep.allies) && ep.allies.length > 0) {
      const clasesEq = [clase].concat(ep.allies.slice(0, Math.max(0, nA - 1)));
      return clasesEq.map((cl, idx) => {
        const esTarget = idx === 0;
        const arq = esTarget ? ep.arq : (Array.isArray(ep.allyArqs) ? ep.allyArqs[idx - 1] : null);
        // Wave 4: aliados cargan su equipoLibre canónico de ml/anima_builds.json.
        const eqLibre = esTarget ? eqLibreEp : _equipoLibreDeAnimaBuilds(cl);
        const u = crearPJCarbon({
          clase: cl, anima, nombre: cl + "_" + (idx + 1),
          arquetipoRC: arq || undefined,
          // Aliados: atrSecundario canonico de ml/anima_builds.json si existe.
          atrSecundario: esTarget ? (ep.atrSecundario || undefined)
            : (_atrSecundarioDeAnimaBuilds(cl) || undefined),
          kitEquipo: eqLibre ? undefined : (esTarget ? kitEqEp : "ml"),
          equipoLibre: eqLibre || undefined,
          animaInv: esTarget ? animaInv : "ml",
          habilidadesAnima: esTarget ? habsAnima : allyHabs,
        }, reglas);
        uniformarRSJugadorCarbon(u);
        return u;
      });
    }
    const eq = [];
    for (let idx = 0; idx < nA; idx++) {
      const esTarget = idx === 0;
      const arq = esTarget ? ep.arq : undefined;
      // Wave 4: aliados espejo usan su equipoLibre canónico si existe.
      const eqLibre = esTarget ? eqLibreEp : _equipoLibreDeAnimaBuilds(clase);
      const u = crearPJCarbon({
        clase, anima, nombre: clase + "_" + (idx + 1),
        arquetipoRC: arq || undefined,
        atrSecundario: esTarget ? (ep.atrSecundario || undefined)
          : (_atrSecundarioDeAnimaBuilds(clase) || undefined),
        kitEquipo: eqLibre ? undefined : (esTarget ? kitEqEp : "ml"),
        equipoLibre: eqLibre || undefined,
        animaInv: esTarget ? animaInv : "ml",
        habilidadesAnima: esTarget ? habsAnima : allyHabs,
      }, reglas);
      uniformarRSJugadorCarbon(u);
      eq.push(u);
    }
    return eq;
  };
  // Presupuesto AZ total del encuentro: explícito (`sumBudget`) o AZ×PJ.
  const sumPresupuesto = Number(ep.sumBudget) || (Math.max(1, Number(anima) || 1) * nA);

  const crearEqAZInicial = (eqPJRef) => {
    // True Boss: un único enemigo jefe con Boss Kit (single-wave).
    if (ep.boss) return tablas.crearEquipoBoss(az, eqPJRef.length, eqPJRef, reglas, motor);
    // 3-Wave Endurance: Oleada 1 con el presupuesto completo.
    if (ep.oleadas3) {
      return tablas.crearEquipoAZPresupuesto(
        Math.max(1, Math.round(sumPresupuesto)), nB, eqPJRef, reglas, motor);
    }
    // Escuadrón mixto (élite + esbirros) con presupuesto AZ total.
    if (ep.mixta) return tablas.crearEquipoMixtoAZ(sumPresupuesto, nB, eqPJRef, reglas, motor);
    if (ep.sumBudget != null) return tablas.crearEquipoAZPresupuesto(Number(ep.sumBudget), nB, eqPJRef, reglas, motor);
    const cal = calibracion.calibracionEnemigo(az, eqPJRef[0], {
      az20: tablas.AZ20, reglas, danoMedioEnemigo,
    });
    return tablas.crearEquipoAZ(az, nB, cal.dano, reglas, motor);
  };
  const combatir = (eqA, eqB) => GRUPO_BATALLA.batallaGrupo(eqA, eqB, {
    reglas,
    turnoIA,
    iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas },
    maxCiclos: 30,
    truncarLog: 1,
  });

  const eqPJ = crearEqPJ();
  const eqAZ = crearEqAZInicial(eqPJ);
  tablas.aplicarContratoGrupo(eqPJ, eqAZ, motor);
  const r1 = combatir(eqPJ, eqAZ);
  const win1 = r1.ganador === "pj";
  const psA1 = teamPsFrac(eqPJ);
  const psB1 = teamPsFrac(eqAZ);
  const ciclos1 = r1.ciclos || r1.ciclo || 1;
  const c1EndIdx = epBuf ? epBuf.length : 0;

  // Frontera entre oleadas: el equipo PJ persiste sin descanso; solo se
  // reconstruye el AZ. Se limpia retaguardia/flanqueo como en el canónico.
  const limpiarParaOleada = () => {
    reglas._ordenActual = null;
    for (const u of eqPJ) {
      if (typeof limpiarRetaguardiaDe === "function") limpiarRetaguardiaDe(u);
      if (u.est) u.est.flanqueadoPor = [];
    }
  };
  const hayVivos = () => eqPJ.some(u => !u.est.caido && !esMoribundo(u) && u.est.ps > 0);

  let win2 = false, psA2 = 0, psB2 = 0, ciclos2 = 0, c2EndIdx = c1EndIdx;
  let win3 = false, psA3 = 0, psB3 = 0, ciclos3 = 0;

  if (ep.chain && !ep.boss && !ep.oleadas3 && win1) {
    // Oleada 2 SIN DESCANSO (canónico: optimizar_anima.js / estudio_pareado.js):
    // se reutilizan los MISMOS objetos PJ — sin recrear ni restaurar PS/AG/RC/
    // buffs/inmunidades. Solo se reconstruye el equipo enemigo con la MITAD
    // del AZ total de la Oleada 1.
    if (hayVivos()) {
      semilla((ep.seed | 0) + 7919);
      limpiarParaOleada();
      const azTotal1 = Math.max(1, nB * az);
      const azTotal2 = Math.max(1, Math.round(azTotal1 / 2));
      const nB2 = nB >= 2 ? Math.max(1, Math.round(nB / 2)) : 1;
      const az2 = Math.max(1, Math.min(20, Math.round(azTotal2 / nB2)));
      let eqAZ2;
      if (ep.mixta) {
        eqAZ2 = tablas.crearEquipoMixtoAZ(
          Math.max(1, Math.round(sumPresupuesto / 2)), nB2, eqPJ, reglas, motor);
      } else if (ep.sumBudget != null) {
        // Presupuesto fraccional: mitad exacta del AZ total, sin clamp a 1.
        eqAZ2 = tablas.crearEquipoAZPresupuesto(
          Math.max(0.25 * nB2, Number(ep.sumBudget) * 0.5), nB2, eqPJ, reglas, motor);
      } else {
        eqAZ2 = tablas.crearEquipoAZ(az2, nB2, tablas.filaAZ(az2).dano, reglas, motor);
      }
      tablas.aplicarContratoGrupo(eqPJ, eqAZ2, motor);
      const r2 = combatir(eqPJ, eqAZ2);
      win2 = r2.ganador === "pj";
      psA2 = teamPsFrac(eqPJ);
      psB2 = teamPsFrac(eqAZ2);
      ciclos2 = r2.ciclos || r2.ciclo || 1;
      c2EndIdx = epBuf ? epBuf.length : 0;
    }
  }

  if (ep.oleadas3 && win1) {
    // ── Oleada 2 (½ presupuesto, sin descanso) ─────────────────────────────
    if (hayVivos()) {
      semilla((ep.seed | 0) + 7919);
      limpiarParaOleada();
      const presupuesto2 = Math.max(1, Math.round(sumPresupuesto * 0.5));
      const nAZ2 = Math.max(1, Math.round(nB / 2));
      const eqAZ2 = tablas.crearEquipoAZPresupuesto(presupuesto2, nAZ2, eqPJ, reglas, motor);
      tablas.aplicarContratoGrupo(eqPJ, eqAZ2, motor);
      const r2 = combatir(eqPJ, eqAZ2);
      win2 = r2.ganador === "pj";
      psA2 = teamPsFrac(eqPJ);
      psB2 = teamPsFrac(eqAZ2);
      ciclos2 = r2.ciclos || r2.ciclo || 1;
      c2EndIdx = epBuf ? epBuf.length : 0;
    }
    // ── Descanso corto entre Oleada 2 y Oleada 3 ───────────────────────────
    if (win2) {
      if (ep.descansoCorto !== false) aplicarDescansoCortoCarbon(eqPJ);
      semilla((ep.seed | 0) + 15887);
      limpiarParaOleada();
      if (hayVivos()) {
        // ── Oleada 3 (½ presupuesto) ──────────────────────────────────────
        const presupuesto3 = Math.max(1, Math.round(sumPresupuesto * 0.5));
        const nAZ3 = Math.max(1, Math.round(nB / 2));
        const eqAZ3 = tablas.crearEquipoAZPresupuesto(presupuesto3, nAZ3, eqPJ, reglas, motor);
        tablas.aplicarContratoGrupo(eqPJ, eqAZ3, motor);
        const r3 = combatir(eqPJ, eqAZ3);
        win3 = r3.ganador === "pj";
        psA3 = teamPsFrac(eqPJ);
        psB3 = teamPsFrac(eqAZ3);
        ciclos3 = r3.ciclos || r3.ciclo || 1;
      }
    }
  }

  // Score canónico:
  //   single / boss → win1
  //   chain (2 ol.) → 0 / 0.5 / 1.0
  //   3 oleadas     → crédito parcial suave 0 / ⅓ / ⅔ / 1.0
  const score = ep.oleadas3
    ? ((win1 ? 1 : 0) + (win2 ? 1 : 0) + (win3 ? 1 : 0)) / 3
    : ep.chain
      ? (win1 ? (win2 ? 1.0 : 0.5) : 0.0)
      : (win1 ? 1.0 : 0.0);
  return {
    win: win1,
    win2: Boolean(win2),
    win3: Boolean(win3),
    score,
    ciclos: ciclos1 + ciclos2 + ciclos3,
    psA: psA1,
    psB: psB1,
    psA2: psA2 || 0,
    psB2: psB2 || 0,
    psA3: psA3 || 0,
    psB3: psB3 || 0,
    c1EndIdx,
    c2EndIdx,
    chain: Boolean(ep.chain && !ep.boss && !ep.oleadas3),
    oleadas3: Boolean(ep.oleadas3),
  };
}

function _heuristicTeacherAction(obs, mask, meta, ctx, reglasBase) {
  if (!ctx || !ctx.u) {
    for (let i = 0; i < mask.length; i++) if (mask[i]) return i;
    return 0;
  }
  const mode = meta && meta.mode;
  const rHeur = Object.assign({}, reglasBase, { politicaIA: "heuristica", _pilotoMLHook: null });

  if (mode === "def") {
    const ch = elegirDefensa(ctx.u, ctx.opts || {}, rHeur);
    if (!ch || ch.modo === "sin") return 0;
    const catD = ctx.cat;
    const iReb = catD && catD.idToIdx ? catD.idToIdx["DEF_REB"] : -1;
    const iRes = catD && catD.idToIdx ? catD.idToIdx["DEF_RES"] : -1;
    if (ch.modo === "esquivar" && mask[4]) return 4;
    if (ch.modo === "rebatir" && iReb >= 0 && mask[iReb]) return iReb;
    if (ch.modo === "resistir" && iRes >= 0 && mask[iRes]) return iRes;
    if ((ch.modo === "desviar" || ch.modo === "rebatir" || ch.modo === "resistir") && mask[5]) return 5;
    if (ch.modo === "bloquear" && mask[6]) return 6;
    return mask[5] ? 5 : (mask[4] ? 4 : (mask[6] ? 6 : 0));
  }
  if (mode === "contra") {
    const u = ctx.u;
    const quiere = u && u.est && u.d && u.est.ag > Math.max(40, u.d.agMax * 0.45);
    const catC = ctx.cat;
    const iContra = catC && catC.idToIdx ? catC.idToIdx["CONTRA_SI"] : -1;
    if (!quiere) return 0;
    if (iContra >= 0 && mask[iContra]) return iContra;
    return mask[4] ? 4 : 0;
  }
  if (mode === "reac") {
    for (let i = 7; i < mask.length; i++) if (mask[i]) return i;
    if (mask[4]) return 4;
    return 0;
  }
  // Wave 7: selección explícita de objetivo (target_en / target_al). El
  // profesor BC demuestra la preferencia canónica de cada bloque.
  if (mode === "target_en" || mode === "target_al") {
    const catT = ctx.cat;
    const orden = mode === "target_en"
      ? ["TGT_EN_LOW_PS", "TGT_EN_HIGH_EFF", "TGT_EN_THREAT", "TGT_EN_EE"]
      : ["TGT_AL_HERIDO", "TGT_AL_LOW_RC", "TGT_AL_CARRY", "TGT_AL_SELF"];
    if (catT && catT.idToIdx) {
      for (const idT of orden) {
        const iT = catT.idToIdx[idT];
        if (iT != null && iT >= 0 && mask[iT]) return iT;
      }
    }
    for (let i = 0; i < mask.length; i++) if (mask[i]) return i;
    return 0;
  }

  // mode === "turn"
  const { u, foe, cat, mapaHab } = ctx;
  const _idxT = (id) => (cat && cat.idToIdx && cat.idToIdx[id] != null) ? cat.idToIdx[id] : -1;
  const target = (typeof objetivoAtaqueDe === "function" ? objetivoAtaqueDe(u, foe, rHeur) : foe) || foe;
  const acc = u.est.acciones || {};
  const agFrac = u.d && u.d.agMax ? u.est.ag / u.d.agMax : 1;

  // 1) Refuerzo de estado o buffs instantáneos/permanentes prioritarios (imbuido_electrico, forma_tormenta, defensas_adaptativas, etc.)
  for (let idx = 7; idx < mask.length; idx++) {
    if (!mask[idx]) continue;
    const h = mapaHab.get(cat.actions[idx]);
    if (!h) continue;
    if (h.sim && h.sim.buff && !h.dano) return idx;
    if (h.sim && h.sim.inmunidadInicioTurno) return idx;
    if (h.sim && h.sim.imbuir && !h.dano) return idx;
    if (h.sim && h.sim.anacronismo && (u.est.contadorIniciativa || 0) >= 2) return idx;
    if (h.sim && h.sim.vuelo && !u.est.vuelo && !h.dano) return idx;
  }

  // 2) Recuperar AG (sobrecarga) solo cuando AG < 40% (y no sabotear forma_tormenta a punto de activarse)
  if (agFrac < 0.40) {
    // Wave 7: SOBRECARGA_n explícita (colapsa el slot RC genérico).
    for (let n = 3; n >= 1; n--) {
      const iSob = _idxT("SOBRECARGA_" + n);
      if (iSob >= 0 && mask[iSob]) return iSob;
    }
    for (let idx = 7; idx < mask.length; idx++) {
      if (!mask[idx]) continue;
      const h = mapaHab.get(cat.actions[idx]);
      if (h && h.sim && h.sim.recuperaAGPorRC) return idx;
    }
  }

  // 3) Utilidades fuertes (curación cuando PS < 72%, equinoccio, deus_ex_machina, en_punto, bucle_de_epoca, refuerzoEstado)
  const psFrac = u.d && u.d.psMax ? u.est.ps / u.d.psMax : 1;
  // Wave 7: REFUERZO_EST_n explícito (Canalización Magnética).
  for (let n = 3; n >= 1; n--) {
    const iRef = _idxT("REFUERZO_EST_" + n);
    if (iRef >= 0 && mask[iRef]) return iRef;
  }
  for (let idx = 7; idx < mask.length; idx++) {
    if (!mask[idx]) continue;
    const h = mapaHab.get(cat.actions[idx]);
    if (!h || h.dano) continue;
    if (h.sim && h.sim.recuperaAGPorRC) continue;
    if (h.sim && h.sim.anulaTurno) return idx;
    if (h.sim && h.sim.curacion && (psFrac < 0.72 || (h.sim.contadorIniciativa && (u.est.contadorIniciativa || 0) < 2))) return idx;
    if (h.sim && h.sim.solsticio) return idx;
    if (h.sim && h.sim.bonoEEPot && !(u.est.buffs && u.est.buffs.bonoEEPot > 0)) return idx;
    if (h.sim && h.sim.bucleEpoca && u.est.rc >= 4 && !acc.ap) return idx;
    if (h.refuerzoEstadoPorRC && !u.est.refuerzoEstado) return idx;
    if (h.danoVerdadero != null) return idx;
    if (h.id === "deus_ex_machina" || h.id === "matriz_de_ejecucion") return idx;
  }

  // 3b) Ataque Zonal CAC: con ≥2 rivales vivos y pago seguro, el profesor BC
  // demuestra ATK_ZONAL para que reciba señal de entrenamiento.
  const zonalIdx = cat && cat.idToIdx ? cat.idToIdx["ATK_ZONAL"] : -1;
  if (zonalIdx != null && zonalIdx >= 0 && mask[zonalIdx]
    && ctx.deps && typeof ctx.deps.puedeAtaqueZonalCarbon === "function") {
    const vivosZ = typeof ctx.deps._enemigosVivosDe === "function"
      ? ctx.deps._enemigosVivosDe(u, foe, rHeur) : [foe];
    if (vivosZ.length >= 2 && ctx.deps.puedeAtaqueZonalCarbon(u, vivosZ, rHeur)) {
      return zonalIdx;
    }
  }

  // 3c) Wave 7: demostraciones tácticas explícitas (Torreta, Tándem, Colmena,
  // Hipercarga, Carga, Aproximación, Kite y Flanqueo asegurado).
  const iTorreta = _idxT("TORRETA_ATK");
  if (iTorreta >= 0 && mask[iTorreta]) return iTorreta;
  const iTandem = _idxT("TANDEM_ATK");
  if (iTandem >= 0 && mask[iTandem]) return iTandem;
  const iColmena = _idxT("COLMENA_ATK");
  if (iColmena >= 0 && mask[iColmena]) return iColmena;
  const iExtraAP = _idxT("ATK_EXTRA_AP");
  if (iExtraAP >= 0 && mask[iExtraAP]) return iExtraAP;
  let posHeur = { alcanza: true };
  try {
    if (ctx.deps && ctx.deps.opcionesAtaqueCarbon && ctx.deps.armaDePJ) {
      posHeur = ctx.deps.opcionesAtaqueCarbon(u, target, rHeur, ctx.deps.armaDePJ(u.pj)) || posHeur;
    }
  } catch (e) { posHeur = { alcanza: true }; }
  const iCarga = _idxT("ATK_CARGA");
  if (iCarga >= 0 && mask[iCarga] && !posHeur.alcanza) return iCarga;
  const iApproach = _idxT("MOVE_APPROACH");
  if (iApproach >= 0 && mask[iApproach] && !posHeur.alcanza) return iApproach;
  const iKite = _idxT("MOVE_KITE");
  if (iKite >= 0 && mask[iKite] && agFrac < 0.35) return iKite;
  const iFlankAP = _idxT("FLANK_AP");
  if (iFlankAP >= 0 && mask[iFlankAP] && acc.ap
    && ctx.deps && typeof ctx.deps.tieneRetaguardiaSobre === "function"
    && !ctx.deps.tieneRetaguardiaSobre(u, target)) return iFlankAP;

  // 4) Mejor ataque (habilidad vs ATK_NORMAL) por valorAtaqueHabilidad / valorAtaqueNormal
  const esAS = !acc.ap && !acc.apExtra;
  const atkOpts = { esAS, accion: esAS ? "as" : "ap", preferAP: !esAS };
  let bestIdx = -1;
  let bestVal = -Infinity;
  if (mask[1]) {
    const rn = typeof valorAtaqueNormal === "function" ? valorAtaqueNormal(u, target, rHeur, atkOpts) : { ev: 20 };
    const vn = rn && typeof rn === "object" ? rn.ev : rn;
    if (Number.isFinite(vn)) { bestIdx = 1; bestVal = vn; }
  }
  for (let idx = 7; idx < mask.length; idx++) {
    if (!mask[idx]) continue;
    const h = mapaHab.get(cat.actions[idx]);
    if (!h || !h.dano) continue;
    const rh = typeof valorAtaqueHabilidad === "function"
      ? valorAtaqueHabilidad(u, target, h, rHeur, atkOpts)
      : { ev: 25 };
    const v = rh && typeof rh === "object" ? rh.ev : rh;
    if (Number.isFinite(v) && v > bestVal) { bestVal = v; bestIdx = idx; }
  }
  if (bestIdx >= 0 && bestVal > 0) return bestIdx;

  // 5) Comprar AA AS si tenemos buena AG o Fundición Temporal
  const aaMaxHeur = (rHeur && rHeur.maxAATurno != null ? rHeur.maxAATurno : 2)
    + (Number(typeof pasivaSimDe === "function" ? pasivaSimDe(u, "extraMaxAA") : 0) || 0)
    + ((u.est && u.est.extraAATurno) || 0);
  if (mask[2] && (agFrac > 0.45 || (pasivaSimDe(u, "fundicionTemporal") > 0 && !u.est.fundicionUsada && u.est.rc >= 1
    && (u.est.aaUsadas || 0) < aaMaxHeur))) {
    return 2;
  }
  // Wave 7: Fundición Temporal RC explícita cuando BUY_AA_* solo gasta AG.
  const iFundAS = _idxT("FUNDICION_AS");
  if (iFundAS >= 0 && mask[iFundAS] && agFrac < 0.45) return iFundAS;
  const iFundAP = _idxT("FUNDICION_AP");
  if (iFundAP >= 0 && mask[iFundAP] && agFrac < 0.25) return iFundAP;
  if (mask[0]) return 0;
  for (let i = 0; i < mask.length; i++) if (mask[i]) return i;
  return 0;
}

function _computeDenseRewards(epBuf, r) {
  const T = epBuf.length;
  const rews = new Array(T).fill(0);
  const dones = new Array(T).fill(0);
  const denseStep = (t) => {
    // obs[41] = teamA meanPs, obs[44] = teamE meanPs, obs[3] = teamE vivos / 8
    const o0 = epBuf[t].obs;
    const o1 = epBuf[t + 1].obs;
    const dPsE = (o0[44] || 0) - (o1[44] || 0); // positivo si enemigo perdió PS
    const dPsA = (o0[41] || 0) - (o1[41] || 0); // positivo si aliado perdió PS
    const dKill = (o0[3] || 0) - (o1[3] || 0);  // positivo si cayó un enemigo
    return 0.45 * (dPsE - dPsA) + 0.15 * dKill;
  };

  // Resistencia de 3 oleadas: hitos por oleada + terminal de Oleada 3.
  // Las fronteras (cambio de equipo enemigo) no puntúan dense step.
  if (r.oleadas3) {
    const b1 = Math.min(T, r.c1EndIdx || T);
    const b2 = Math.min(T, r.c2EndIdx || T);
    for (let t = 0; t < T - 1; t++) {
      if (t === b1 - 1 || t === b2 - 1) { rews[t] = 0; continue; }
      rews[t] = denseStep(t);
    }
    if (!r.win) {
      rews[T - 1] += (-1.0 - 0.25 * r.psB);
      dones[T - 1] = 1;
      return { rews, dones };
    }
    if (b1 > 0 && b1 < T) {
      rews[b1 - 1] += 0.5 + 0.25 * r.psA;
      dones[b1 - 1] = 0;
    }
    if (!r.win2) {
      rews[T - 1] += (-0.75 - 0.20 * r.psB2);
      dones[T - 1] = 1;
      return { rews, dones };
    }
    if (b2 > 0 && b2 < T) {
      rews[b2 - 1] += 0.5 + 0.25 * r.psA2;
      dones[b2 - 1] = 0;
    }
    rews[T - 1] += r.win3 ? (1.25 + 0.30 * r.psA3) : (-0.75 - 0.20 * r.psB3);
    dones[T - 1] = 1;
    return { rews, dones };
  }

  if (!r.chain) {
    // Combate único / boss: lógica original intacta.
    for (let t = 0; t < T - 1; t++) rews[t] = denseStep(t);
    const termR = r.win ? (1.0 + 0.40 * r.psA) : (-1.0 - 0.25 * r.psB);
    rews[T - 1] += termR;
    dones[T - 1] = 1;
    return { rews, dones };
  }

  // Cadena de 2 combates: `split` = primer paso del Combate 2 en epBuf.
  const split = Math.min(T, r.c1EndIdx || T);
  for (let t = 0; t < T - 1; t++) {
    // Frontera Oleada 1 -> Oleada 2: no calcular o0 - o1 cruzando el cambio de
    // enemigos (el equipo PJ persiste sin descanso; solo se reconstruye el AZ).
    if (t === split - 1) { rews[t] = 0; continue; }
    rews[t] = denseStep(t);
  }

  if (!r.win) {
    rews[T - 1] += (-1.0 - 0.25 * r.psB);
    dones[T - 1] = 1;
    return { rews, dones };
  }

  if (split > 0 && split < T) {
    // El PJ objetivo actuó en C1 y en C2: la frontera NO es terminal para que
    // GAE propague el valor del Combate 2 hacia el tramo del Combate 1.
    rews[split - 1] += 0.75 + 0.25 * r.psA;
    dones[split - 1] = 0;
    rews[T - 1] += r.win2 ? (1.25 + 0.30 * r.psA2) : (-0.75 - 0.20 * r.psB2);
    dones[T - 1] = 1;
  } else {
    // El PJ objetivo solo actuó en C1 (p.ej. cayó) mientras el equipo ganó C1
    // y disputó C2 sin él.
    rews[T - 1] += 0.75 + (r.win2 ? 1.00 : -0.75);
    dones[T - 1] = 1;
  }
  return { rews, dones };
}

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3: candidatos de build por clase (15 clases)
//   kits (10) × arquetipos (3) × statSpreads (12–16) × abilityOrders (8–10)
// ─────────────────────────────────────────────────────────────────────────────

function _claseObj(claseId) {
  return (typeof CLASES !== "undefined" && Array.isArray(CLASES))
    ? (CLASES.find(c => c && c.id === claseId) || null) : null;
}
function _catAnima(h) { return (h && (h.catDoc || h.cat)) || "nativa"; }
function _costeAnima(h) { return (h && (h["\u2605"] || h.estrella)) ? 2 : 1; }
function _esRepetible(h) {
  return Boolean(h && (h.repetible || (h.sim && h.sim.repetible)));
}
function _habsComprables(claseObj) {
  const todas = [].concat((claseObj && claseObj.habilidades) || [], (claseObj && claseObj.pasivas) || []);
  const out = [];
  const seen = new Set();
  for (const h of todas) {
    if (!h || !h.id || _catAnima(h) === "nativa") continue;
    if (typeof esHabilidadOcultaCarbon === "function" && esHabilidadOcultaCarbon(h.id)) continue;
    if (seen.has(h.id)) continue;
    seen.add(h.id);
    out.push(h);
  }
  return out;
}

// Espacio de diseno ATOMICO del jugador (cero presets): devuelve las reglas
// crudas para que el entrenador construya cualquier PJ legal como lo haria un
// humano (Carga, 14 armas, grados libres, 9 puntos de Anima, habilidades).
function _designSpace(claseId) {
  const claseObj = _claseObj(claseId);
  if (!claseObj) return null;
  const statCelestial = (typeof statCelestialDeCarbon === "function"
    ? statCelestialDeCarbon(claseId) : null)
    || claseObj.celestial || "FUE";
  const esFuePlus = statCelestial === "FUE";
  const pts = (typeof CLASES_PTS_ANIMA_CARBON !== "undefined" && CLASES_PTS_ANIMA_CARBON[claseId])
    || { ps: 3, ag: 3, rs: 3, rc: 3 };
  const grados = {};
  const tablaGrados = (typeof GRADOS_ARMA_PESO_CARBON !== "undefined")
    ? GRADOS_ARMA_PESO_CARBON
    : { 0: 0, 1: 6, 3: 7, 6: 9, 9: 12 };
  for (const k of Object.keys(tablaGrados)) grados[String(k)] = tablaGrados[k];
  const tiposArma = (typeof TIPOS_ARMA_CARBON !== "undefined")
    ? Object.keys(TIPOS_ARMA_CARBON) : [];
  const habs = _habsComprables(claseObj).map(h => {
    const cat = _catAnima(h);
    return {
      id: h.id,
      cat: cat === "t2" ? 2 : (cat === "t3" ? 3 : 1),
      coste: _costeAnima(h),
      repetible: _esRepetible(h),
      esActiva: h.activa === true,
    };
  });
  return {
    ok: true,
    clase: claseId,
    statCelestial,
    esFuePlus,
    maxCargaA1: esFuePlus ? 13 : 8,
    pesosValidos: [0, 1, 3, 6, 9],
    gradosPorPeso: grados,
    tiposArma,
    tiposDano: ["cortante", "contundente", "perforante"],
    arquetipos: ["Vanguardia", "Duelista", "Estratega"],
    atrsSecundarios: ["FUE", "AGI", "CON", "VOL", "MEN", "CAR"],
    ptsIniciales: pts,
    habilidadesComprables: habs,
  };
}

// Reparte `total` puntos entre ps/ag/rs con D'Hondt ponderado.
function _repartirPts(total, pesos) {
  const keys = ["ps", "ag", "rs"];
  const out = { ps: 0, ag: 0, rs: 0 };
  const w = keys.map(k => Math.max(0, Number(pesos && pesos[k]) || 0));
  for (let paso = 0; paso < total; paso++) {
    let best = 0, bestSc = -1;
    for (let i = 0; i < keys.length; i++) {
      const sc = w[i] / (out[keys[i]] + 1);
      if (sc > bestSc + 1e-12) { bestSc = sc; best = i; }
    }
    out[keys[best]]++;
  }
  return out;
}
// Intercala buckets rc/ps/ag/rs en un orden monótono Á1→Á9 (9 picks exactos).
function _intercalarOrden(cnt) {
  const orden = [];
  const rem = { ps: cnt.ps || 0, ag: cnt.ag || 0, rs: cnt.rs || 0, rc: cnt.rc || 0 };
  const ciclo = ["rc", "ps", "ag", "rs"];
  while (orden.length < 9) {
    let colocado = false;
    for (const k of ciclo) {
      if (rem[k] > 0) { orden.push(k); rem[k]--; colocado = true; }
      if (orden.length >= 9) break;
    }
    if (!colocado) break;
  }
  return orden;
}
// ~12–16 spreads con breakpoints exactos de regeneración de RC:
// rcRegen = floor((rcMax - 6) / 3) ⇒ (ptsIniciales.rc + r) % 3 === 0.
function _generarStatSpreads(claseId) {
  const pts = (typeof CLASES_PTS_ANIMA_CARBON !== "undefined" && CLASES_PTS_ANIMA_CARBON[claseId])
    || { ps: 3, ag: 3, rs: 3, rc: 3 };
  const rcBase = Number(pts.rc) || 0;
  const rcPicks = [];
  for (let r = 0; r <= 9; r++) if ((rcBase + r) % 3 === 0) rcPicks.push(r);
  const pickVals = rcPicks.length <= 4 ? rcPicks : [
    rcPicks[0],
    rcPicks[Math.floor(rcPicks.length / 3)],
    rcPicks[Math.floor((2 * rcPicks.length) / 3)],
    rcPicks[rcPicks.length - 1],
  ];
  const pesos = [
    { ps: pts.ps + 1, ag: 1, rs: 1 },
    { ps: 1, ag: pts.ag + 1, rs: 1 },
    { ps: 1, ag: 1, rs: pts.rs + 1 },
    { ps: pts.ps + 1, ag: pts.ag + 1, rs: pts.rs + 1 },
  ];
  const out = [];
  const vistos = new Set();
  for (const r of pickVals) {
    const m = 9 - r;
    for (const w of pesos) {
      const cnt = m > 0 ? _repartirPts(m, w) : { ps: 0, ag: 0, rs: 0 };
      cnt.rc = r;
      const orden = _intercalarOrden(cnt);
      if (orden.length !== 9) continue;
      const key = orden.join(",");
      if (vistos.has(key)) continue;
      vistos.add(key);
      out.push(orden);
      if (out.length >= 16) return out;
    }
  }
  // Garantiza 12–16: rota órdenes existentes para cubrir progresiones
  // alternativas (mismo reparto final, distinto timing Á1→Á9).
  let rot = 0;
  while (out.length < 12 && out.length > 0 && rot < 64) {
    const base = out[rot % out.length].slice();
    const k = 1 + (rot % 8);
    const rotated = base.slice(k).concat(base.slice(0, k));
    rot++;
    const key = rotated.join(",");
    if (!vistos.has(key)) { vistos.add(key); out.push(rotated); }
  }
  return out.slice(0, 16);
}

// Prefijo legal comprado con presupuesto `anima` (espejo de _comprarHabilidadesAnima).
function _prefijoLegal(habs, orden, anima) {
  const compradas = [];
  const cuenta = {};
  let coste = 0, ptsT1 = 0, ptsT2 = 0;
  for (const id of orden) {
    const h = habs.find(x => x.id === id);
    if (!h) continue;
    const cat = _catAnima(h);
    if (cat === "nativa") continue;
    const prev = cuenta[id] || 0;
    if (prev > 0 && !_esRepetible(h)) continue;
    const c = prev > 0 ? 1 : _costeAnima(h);
    if (coste + c > anima) continue;
    if (cat === "t2" && (anima < 4 || ptsT1 < 3)) continue;
    if (cat === "t3" && !(anima >= 9 && ((ptsT1 + ptsT2) >= 8
      || (ptsT1 >= 3 && coste + c <= anima)))) continue;
    cuenta[id] = prev + 1;
    coste += c;
    if (cat === "t2") ptsT2 += c;
    else if (cat === "t1") ptsT1 += c;
    compradas.push(id);
  }
  return compradas;
}

// Compra voraz de un orden de 9 puntos respetando gates (T1 ≥1, T2 ≥4/3 T1, T3 ≥9).
function _construirOrdenHabilidades(habs, ranking) {
  const compradas = [];
  const cuenta = {};
  let coste = 0, ptsT1 = 0;
  const comprar = (h) => {
    if (!h) return false;
    const cat = _catAnima(h);
    if (cat === "nativa") return false;
    const prev = cuenta[h.id] || 0;
    if (prev > 0 && !_esRepetible(h)) return false;
    const c = prev > 0 ? 1 : _costeAnima(h);
    if (coste + c > 9) return false;
    if (cat === "t2" && ptsT1 < 3) return false;
    if (cat === "t3" && ptsT1 < 3) return false;
    cuenta[h.id] = prev + 1;
    coste += c;
    if (cat === "t1") ptsT1 += c;
    compradas.push(h.id);
    return true;
  };
  for (let pasada = 0; pasada < 6 && coste < 9; pasada++) {
    let progreso = false;
    for (const h of ranking) if (comprar(h)) progreso = true;
    if (!progreso) break;
  }
  for (let pasada = 0; pasada < 6 && coste < 9; pasada++) {
    let progreso = false;
    for (const h of habs) if (comprar(h)) progreso = true;
    if (!progreso) break;
  }
  return compradas;
}

function _scoreHabilidad(h, modo) {
  const cat = _catAnima(h);
  const tier = cat === "t1" ? 0 : (cat === "t2" ? 1 : 2);
  const sim = h.sim || {};
  switch (modo) {
    case "ofensivo":
      return tier * 100 + (h.dano ? 30 : 0) + (h.danoVerdadero != null ? 6 : 0)
        + (sim.imbuir ? 2 : 0) + (_costeAnima(h) === 2 ? 1 : 0);
    case "defensivo":
      return tier * 100 + (sim.curacion ? 9 : 0) + (sim.inmunidadInicioTurno ? 8 : 0)
        + (sim.recuperaAGPorRC ? 7 : 0) + (sim.escudo ? 6 : 0)
        + (h.refuerzoEstadoPorRC ? 5 : 0);
    case "control":
      return tier * 100 + (sim.bonoEEPot ? 9 : 0) + (sim.anulaTurno ? 8 : 0)
        + (sim.retratosImperfectos ? 7 : 0) + (sim.vuelo ? 3 : 0)
        + (/paral|aturd|marca|fractura|control|domin|pose|enred|seda/i.test(h.id) ? 5 : 0);
    case "reaccion":
      return tier * 100 + (h.trigger ? 9 : 0) + (!h.activa && !h.pasiva ? 8 : 0)
        + (h.instant ? 7 : 0) + (sim.recuperaAGPorRC ? 4 : 0)
        + (_esRepetible(h) ? 3 : 0);
    case "estrellas":
      return tier * 100 + (_costeAnima(h) === 2 ? 9 : 0) + (_esRepetible(h) ? 2 : 0);
    default:
      return tier * 100 + (h.dano ? 2 : 0);
  }
}
function _rankingHabs(habs, modo, t3Pref) {
  const arr = habs.slice();
  arr.sort((a, b) => {
    if (modo === "t3op") {
      const ta = _catAnima(a) === "t3" ? 0 : 1;
      const tb = _catAnima(b) === "t3" ? 0 : 1;
      if (ta !== tb) return ta - tb;
      if (ta === 0) {
        const ia = a.id === t3Pref ? -1 : 0;
        const ib = b.id === t3Pref ? -1 : 0;
        if (ia !== ib) return ia - ib;
      }
      return _scoreHabilidad(b, "ofensivo") - _scoreHabilidad(a, "ofensivo");
    }
    const sa = _scoreHabilidad(a, modo), sb = _scoreHabilidad(b, modo);
    if (sb !== sa) return sb - sa;
    return String(a.id).localeCompare(String(b.id));
  });
  return arr;
}
function _rngDesdeSeed(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function _hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function _barajar(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function _generarAbilityOrders(claseId, claseObj, habs) {
  const t3 = habs.filter(h => _catAnima(h) === "t3");
  const modos = ["ofensivo", "defensivo", "control", "reaccion", "estrellas"];
  const rankings = modos.map(m => _rankingHabs(habs, m));
  if (t3.length > 0) rankings.push(_rankingHabs(habs, "t3op", t3[0].id));
  if (t3.length > 1) rankings.push(_rankingHabs(habs, "t3op", t3[t3.length - 1].id));
  const rnd = _rngDesdeSeed(_hashStr(claseId) ^ 0x9E3779B9);
  for (let i = 0; i < 4; i++) rankings.push(_barajar(habs, rnd));
  const out = [];
  const vistos = new Set();
  const aceptar = (orden) => {
    if (!orden || !orden.length) return;
    const key = orden.join(",");
    if (vistos.has(key)) return;
    // Verificación estricta: prefijos legales para TODAS las Ánimas 1..9.
    for (let a = 1; a <= 9; a++) {
      const pref = _prefijoLegal(habs, orden, a);
      const v = validarBuildHabilidadesAnima(claseObj, pref, a);
      if (!v.ok) return;
    }
    vistos.add(key);
    out.push(orden);
  };
  for (const r of rankings) {
    aceptar(_construirOrdenHabilidades(habs, r));
    if (out.length >= 10) break;
  }
  let intentos = 0;
  while (out.length < 8 && intentos < 64) {
    intentos++;
    aceptar(_construirOrdenHabilidades(habs, _barajar(habs, rnd)));
  }
  return out.slice(0, 10);
}

// ─────────────────────────────────────────────────────────────────────────────
// Wave 4 — Equipos libres 100% Carga-legales (Armas.md) por clase.
//   FUE+ (destructor/arquitecto/tejedor) → Carga 13 a Ánima 1.
//   Resto                                  → Carga 8 a Ánima 1.
// `crearPJCarbon` puede auto-ajustar FUE dentro del presupuesto 27+anima hasta
// maxAtr para legalizar el peso, así que todo candidato es legal Á1→Á9.
// ─────────────────────────────────────────────────────────────────────────────
const CLASES_FUE_PLUS = new Set(["destructor", "arquitecto", "tejedor"]);

const _EQUIPOS_LIBRES_BASE = [
  // Light / Mid Melee DPS
  { id: "libre_curva_w6", armaduraPeso: 1, escudoPeso: 0, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "curva", tipoDano: "cortante" } },
  { id: "libre_curva_w3", armaduraPeso: 3, escudoPeso: 1, arma: { peso: 3, grados: [3, 2, 2], tipoArma: "curva", tipoDano: "cortante" } },
  { id: "libre_precisa_w3", armaduraPeso: 3, escudoPeso: 0, arma: { peso: 3, grados: [1, 2, 4], tipoArma: "precisa_cac", tipoDano: "perforante" } },
  { id: "libre_doble_w3", armaduraPeso: 1, escudoPeso: 3, arma: { peso: 3, grados: [3, 2, 2], tipoArma: "doble", tipoDano: "cortante" } },
  { id: "libre_lastre_w6", armaduraPeso: 0, escudoPeso: 1, arma: { peso: 6, grados: [4, 4, 1], tipoArma: "lastre", tipoDano: "contundente" } },
  { id: "libre_marcial_w6", armaduraPeso: 1, escudoPeso: 0, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "marcial", tipoDano: "cortante" } },
  { id: "libre_latigo_w6", armaduraPeso: 1, escudoPeso: 0, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "latigo", tipoDano: "cortante" } },
  { id: "libre_asta_w6", armaduraPeso: 1, escudoPeso: 0, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "asta", tipoDano: "perforante" } },
  // Shield / Tank / Anti-Area
  { id: "libre_guardia_a3e3w1", armaduraPeso: 3, escudoPeso: 3, arma: { peso: 1, grados: [4, 1, 1], tipoArma: "guardia", tipoDano: "contundente" } },
  { id: "libre_guardia_a1e6w1", armaduraPeso: 1, escudoPeso: 6, arma: { peso: 1, grados: [3, 2, 1], tipoArma: "guardia", tipoDano: "contundente" } },
  { id: "libre_duelo_a6e1w1", armaduraPeso: 6, escudoPeso: 1, arma: { peso: 1, grados: [4, 1, 1], tipoArma: "duelo", tipoDano: "perforante" } },
  { id: "libre_duelo_a3e3w1", armaduraPeso: 3, escudoPeso: 3, arma: { peso: 1, grados: [2, 3, 1], tipoArma: "duelo", tipoDano: "perforante" } },
  // Ranged / Sniper / AoE
  { id: "libre_repeticion_w3", armaduraPeso: 3, escudoPeso: 0, arma: { peso: 3, grados: [4, 2, 1], tipoArma: "repeticion", tipoDano: "perforante" } },
  { id: "libre_precision_w6", armaduraPeso: 1, escudoPeso: 1, arma: { peso: 6, grados: [2, 1, 6], tipoArma: "precision_rango", tipoDano: "perforante" } },
  { id: "libre_dispersion_w6", armaduraPeso: 1, escudoPeso: 0, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "dispersion", tipoDano: "contundente" } },
  { id: "libre_detonacion_w3", armaduraPeso: 3, escudoPeso: 1, arma: { peso: 3, grados: [3, 2, 2], tipoArma: "detonacion", tipoDano: "contundente" } },
  { id: "libre_alcance_w6", armaduraPeso: 1, escudoPeso: 1, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "alcance_manual", tipoDano: "perforante" } },
];

const _EQUIPOS_LIBRES_HEAVY = [
  { id: "libre_heavy_curva_w9", armaduraPeso: 3, escudoPeso: 0, arma: { peso: 9, grados: [5, 5, 2], tipoArma: "curva", tipoDano: "cortante" } },
  { id: "libre_heavy_lastre_w9", armaduraPeso: 1, escudoPeso: 3, arma: { peso: 9, grados: [6, 5, 1], tipoArma: "lastre", tipoDano: "contundente" } },
  { id: "libre_heavy_dispersion_w9", armaduraPeso: 3, escudoPeso: 1, arma: { peso: 9, grados: [5, 5, 2], tipoArma: "dispersion", tipoDano: "contundente" } },
  { id: "libre_heavy_guardia_a3e9", armaduraPeso: 3, escudoPeso: 9, arma: { peso: 1, grados: [4, 1, 1], tipoArma: "guardia", tipoDano: "contundente" } },
  { id: "libre_heavy_guardia_a6e6", armaduraPeso: 6, escudoPeso: 6, arma: { peso: 1, grados: [4, 1, 1], tipoArma: "guardia", tipoDano: "contundente" } },
  { id: "libre_heavy_curva_w6", armaduraPeso: 6, escudoPeso: 0, arma: { peso: 6, grados: [4, 3, 2], tipoArma: "curva", tipoDano: "cortante" } },
  { id: "libre_heavy_doble_w6", armaduraPeso: 3, escudoPeso: 3, arma: { peso: 6, grados: [3, 3, 3], tipoArma: "doble", tipoDano: "cortante" } },
  { id: "libre_heavy_detonacion_w9", armaduraPeso: 1, escudoPeso: 3, arma: { peso: 9, grados: [5, 4, 3], tipoArma: "detonacion", tipoDano: "contundente" } },
];

const _FUE_BASE_IDS = new Set([
  "libre_curva_w6", "libre_precisa_w3", "libre_doble_w3",
  "libre_guardia_a3e3w1", "libre_guardia_a1e6w1", "libre_duelo_a6e1w1",
  "libre_repeticion_w3", "libre_precision_w6", "libre_dispersion_w6",
  "libre_detonacion_w3",
]);

function _validarEquipoLibre(eq, cargaBudget) {
  if (!eq || !eq.arma) return false;
  const armadura = Number(eq.armaduraPeso) || 0;
  const escudo = Number(eq.escudoPeso) || 0;
  const peso = Number(eq.arma.peso) || 0;
  // Desarmado: peso 0 y grados null son legales (marcial/contundente).
  if (peso === 0) {
    if (armadura + escudo > cargaBudget) return false;
    try {
      construirArmaLibreCarbon({
        peso: 0, grados: null,
        tipoArma: eq.arma.tipoArma || "marcial",
        tipoDano: eq.arma.tipoDano || "contundente",
      });
    } catch (e) { return false; }
    return true;
  }
  if (!Array.isArray(eq.arma.grados)) return false;
  if (armadura + escudo + peso > cargaBudget) return false;
  const esperado = (typeof GRADOS_ARMA_PESO_CARBON !== "undefined")
    ? GRADOS_ARMA_PESO_CARBON[peso]
    : null;
  let suma = 0;
  for (const g of eq.arma.grados) {
    if (!Number.isInteger(g) || g < 1 || g > 6) return false;
    suma += g;
  }
  if (esperado == null || suma !== esperado) return false;
  try {
    construirArmaLibreCarbon(eq.arma);
  } catch (e) {
    return false;
  }
  if (typeof pesoTotalEquipoLibre === "function" && pesoTotalEquipoLibre(eq) > cargaBudget) return false;
  return true;
}

function _generarEquiposLibres(claseId) {
  const cargaBudget = CLASES_FUE_PLUS.has(claseId) ? 13 : 8;
  const base = CLASES_FUE_PLUS.has(claseId)
    ? _EQUIPOS_LIBRES_BASE.filter(eq => _FUE_BASE_IDS.has(eq.id))
    : _EQUIPOS_LIBRES_BASE.slice();
  const pool = CLASES_FUE_PLUS.has(claseId) ? base.concat(_EQUIPOS_LIBRES_HEAVY) : base;
  const out = [];
  const vistos = new Set();
  for (const eq of pool) {
    if (vistos.has(eq.id)) continue;
    if (!_validarEquipoLibre(eq, cargaBudget)) continue;
    vistos.add(eq.id);
    out.push(JSON.parse(JSON.stringify(eq)));
  }
  return out.slice(0, 18);
}

function handleCommand(msg) {
  const reglasBase = reglasCarbon();
  if (msg.cmd === "info") {
    const cat = PILOTO.obtenerCatalogoClase(msg.clase, {
      crearPJCarbon, habilidadesConocidas,
    }, reglasBase);
    return {
      ok: true,
      clase: msg.clase,
      obs_dim: PILOTO.OBS_DIM,
      n_act: cat.nAct,
      actions: cat.actions,
    };
  }

  if (msg.cmd === "design_space") {
    const ds = _designSpace(msg.clase);
    if (!ds) return { ok: false, error: "clase desconocida: " + msg.clase };
    return ds;
  }

  if (msg.cmd === "class_candidates") {
    const claseId = msg.clase;
    const claseObj = _claseObj(claseId);
    if (!claseObj) return { ok: false, error: "clase desconocida: " + claseId };
    const cat = PILOTO.obtenerCatalogoClase(claseId, {
      crearPJCarbon, habilidadesConocidas,
    }, reglasBase);
    const kits = (typeof KITS_EQUIPO_CARBON !== "undefined" ? KITS_EQUIPO_CARBON : [])
      .map(k => k.id);
    // Wave 4: equipos libres Carga-legales (dimensión 0 del co-training).
    const equipos = _generarEquiposLibres(claseId);
    const habs = _habsComprables(claseObj);
    const statSpreads = _generarStatSpreads(claseId);
    const abilityOrders = _generarAbilityOrders(claseId, claseObj, habs);
    // Wave 5: backward compatibility — el espacio atómico viaja también aquí.
    const ds = _designSpace(claseId) || {};
    return Object.assign({
      ok: true,
      clase: claseId,
      obs_dim: PILOTO.OBS_DIM,
      n_act: cat.nAct,
      actions: cat.actions,
      kits,
      equipos,
      statSpreads,
      abilityOrders,
    }, ds);
  }

  if (msg.cmd === "eval_baseline") {
    const eps = msg.episodes || [];
    let wins = 0, sumCiclos = 0, reacTotal = 0, reacUsed = 0;
    const perKey = {};
    const epScores = [];
    for (let i = 0; i < eps.length; i++) {
      const ep = eps[i];
      const epBuf = [];
      const r = runEpisode(msg.clase, ep, reglasBase, null, epBuf);
      // `score` = Chain Score exacto (0.5*C1 + 0.5*C1yC2) para cadenas.
      const sc = r.score != null ? r.score : (r.win ? 1 : 0);
      epScores.push(sc);
      wins += sc;
      sumCiclos += r.ciclos;
      if (ep.tag) {
        if (!perKey[ep.tag]) perKey[ep.tag] = { w: 0, n: 0 };
        perKey[ep.tag].n++;
        perKey[ep.tag].w += sc;
      }
    }
    return {
      ok: true, wins, n: eps.length, ep_scores: epScores,
      avg_ciclos: sumCiclos / Math.max(1, eps.length), per_tag: perKey,
    };
  }

  if (msg.cmd === "collect_heur") {
    const eps = msg.episodes || [];
    const gamma = msg.gamma != null ? msg.gamma : 0.97;
    let wins = 0;
    const obsList = [];
    const maskList = [];
    const actList = [];
    const retList = [];
    for (let i = 0; i < eps.length; i++) {
      const ep = eps[i];
      const epBuf = [];
      const hook = (claseId, obs, mask, meta, ctx) => {
        if (claseId !== msg.clase) return -1;
        const act = _heuristicTeacherAction(obs, mask, meta, ctx, reglasBase);
        epBuf.push({
          obs: Array.from(obs), mask: Array.from(mask), act,
          mode: meta && meta.mode,
          rcFull: (obs[53] || 0) >= 0.99,
          hadSkillLegal: mask.slice(7).some(Boolean),
        });
        return act;
      };
      const r = runEpisode(msg.clase, ep, reglasBase, hook, epBuf);
      wins += (r.score != null ? r.score : (r.win ? 1 : 0));
      if (epBuf.length > 0) {
        const { rews } = _computeDenseRewards(epBuf, r);
        const T = epBuf.length;
        const rets = new Array(T);
        let G = 0;
        for (let t = T - 1; t >= 0; t--) {
          G = rews[t] + gamma * G;
          rets[t] = G;
        }
        for (let t = 0; t < T; t++) {
          obsList.push(epBuf[t].obs);
          maskList.push(epBuf[t].mask);
          actList.push(epBuf[t].act);
          retList.push(rets[t]);
        }
      }
    }
    return { ok: true, wins, n: eps.length, obs: obsList, masks: maskList, acts: actList, rets: retList };
  }

  if (msg.cmd === "rollout") {
    const net = decodeWeights(msg.weights);
    const eps = msg.episodes || [];
    const greedy = Boolean(msg.greedy);
    const collect = Boolean(msg.collect);
    const gamma = msg.gamma != null ? msg.gamma : 0.97;
    const temp = msg.temp != null ? msg.temp : 1.0;
    const rng = makePolicyRng(msg.rng_seed || 12345);

    let wins = 0, sumCiclos = 0, reacTotal = 0, reacUsed = 0;
    const perKey = {};
    const epScores = [];
    const actCounts = new Array(net.nAct).fill(0);
    const obsList = [];
    const maskList = [];
    const actList = [];
    const logpList = [];
    const retList = [];
    const rewList = [];
    const doneList = [];

    for (let i = 0; i < eps.length; i++) {
      const ep = eps[i];
      const epBuf = collect ? [] : null;
      const hook = (claseId, obs, mask, meta) => {
        if (claseId !== msg.clase) return ep.allyML ? -2 : -1;
        const { act, logp } = forwardSample(net, obs, mask, greedy, rng, temp);
        actCounts[act]++;
        if (meta && meta.mode === "reac") {
          reacTotal++;
          if (act > 0) reacUsed++;
        }
        if (collect) {
          epBuf.push({
            obs: Array.from(obs), mask: Array.from(mask), act, logp,
            mode: meta && meta.mode,
            rcFull: (obs[53] || 0) >= 0.99,
            hadSkillLegal: mask.slice(7).some(Boolean),
          });
        }
        return act;
      };
      const r = runEpisode(msg.clase, ep, reglasBase, hook, epBuf);
      const sc = r.score != null ? r.score : (r.win ? 1 : 0);
      epScores.push(sc);
      wins += sc;
      sumCiclos += r.ciclos;
      if (ep.tag) {
        if (!perKey[ep.tag]) perKey[ep.tag] = { w: 0, n: 0 };
        perKey[ep.tag].n++;
        perKey[ep.tag].w += sc;
      }
      if (collect && epBuf.length > 0) {
        const { rews, dones } = _computeDenseRewards(epBuf, r);
        const T = epBuf.length;
        const rets = new Array(T);
        let G = 0;
        for (let t = T - 1; t >= 0; t--) {
          G = rews[t] + gamma * G;
          rets[t] = G;
        }
        for (let t = 0; t < T; t++) {
          obsList.push(epBuf[t].obs);
          maskList.push(epBuf[t].mask);
          actList.push(epBuf[t].act);
          logpList.push(epBuf[t].logp);
          retList.push(rets[t]);
          rewList.push(rews[t]);
          doneList.push(dones[t]);
        }
      }
    }

    const out = {
      ok: true,
      wins,
      n: eps.length,
      ep_scores: epScores,
      avg_ciclos: sumCiclos / Math.max(1, eps.length),
      per_tag: perKey,
      act_counts: actCounts,
      reac_total: reacTotal,
      reac_used: reacUsed,
    };
    if (collect) {
      out.obs = obsList;
      out.masks = maskList;
      out.acts = actList;
      out.logps = logpList;
      out.rets = retList;
      out.rews = rewList;
      out.dones = doneList;
    }
    return out;
  }

  return { ok: false, error: "unknown cmd: " + msg.cmd };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  if (!line.trim()) return;
  try {
    const res = handleCommand(JSON.parse(line));
    process.stdout.write(JSON.stringify(res) + "\n");
  } catch (err) {
    process.stdout.write(JSON.stringify({ ok: false, error: String(err && err.stack || err) }) + "\n");
  }
});
