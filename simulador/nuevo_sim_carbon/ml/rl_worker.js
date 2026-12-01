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

// Cargar el stack oficial del simulador (mismo orden que az_vs_9.js / az_grupo.js)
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
  semilla, turnoIA, tirar, pasivaSimDe, rng: () => RNG(), danoMedioEnemigo, valoresArma,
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
    obsDim: wObj.obs_dim,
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
    // Soporta pesos antiguos con obs_dim < OBS_DIM (48) y actuales (56).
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
  reglas.animaInv = ep.animaInv != null ? ep.animaInv : "ml";
  reglas._ordenActual = null;
  semilla(ep.seed);

  if (nA === 1 && nB === 1 && !ep.boss) {
    const uPJ = crearPJCarbon({
      clase, anima, nombre: clase + "_1", arquetipoRC: ep.arq || undefined,
      kitEquipo: ep.kitEquipo != null ? ep.kitEquipo : "ml",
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
    const kitEquipo = ep.kitEquipo != null ? ep.kitEquipo : "ml";
    if (Array.isArray(ep.allies) && ep.allies.length > 0) {
      const clasesEq = [clase].concat(ep.allies.slice(0, Math.max(0, nA - 1)));
      return clasesEq.map((cl, idx) => {
        const arq = idx === 0 ? ep.arq : (Array.isArray(ep.allyArqs) ? ep.allyArqs[idx - 1] : null);
        const u = crearPJCarbon({
          clase: cl, anima, nombre: cl + "_" + (idx + 1),
          arquetipoRC: arq || undefined, kitEquipo,
        }, reglas);
        uniformarRSJugadorCarbon(u);
        return u;
      });
    }
    const eq = [];
    for (let idx = 0; idx < nA; idx++) {
      const arq = idx === 0 ? ep.arq : undefined;
      const u = crearPJCarbon({
        clase, anima, nombre: clase + "_" + (idx + 1),
        arquetipoRC: arq || undefined, kitEquipo,
      }, reglas);
      uniformarRSJugadorCarbon(u);
      eq.push(u);
    }
    return eq;
  };
  const crearEqAZ = (eqPJRef) => {
    if (ep.boss) return tablas.crearEquipoBoss(az, eqPJRef.length, eqPJRef, reglas, motor);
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
  const eqAZ = crearEqAZ(eqPJ);
  tablas.aplicarContratoGrupo(eqPJ, eqAZ, motor);
  const r1 = combatir(eqPJ, eqAZ);
  const win1 = r1.ganador === "pj";
  const psA1 = teamPsFrac(eqPJ);
  const psB1 = teamPsFrac(eqAZ);
  const ciclos1 = r1.ciclos || r1.ciclo || 1;
  const c1EndIdx = epBuf ? epBuf.length : 0;

  let win2 = false, psA2 = 0, psB2 = 0, ciclos2 = 0;
  if (ep.chain && win1) {
    // Oleada 2 SIN DESCANSO (canónico: optimizar_anima.js / estudio_pareado.js):
    // se reutilizan los MISMOS objetos PJ — sin recrear ni restaurar PS/AG/RC/
    // buffs/inmunidades. Solo se reconstruye el equipo enemigo con la MITAD
    // del AZ total de la Oleada 1.
    const hayVivos = eqPJ.some(u => !u.est.caido && !esMoribundo(u) && u.est.ps > 0);
    if (hayVivos) {
      semilla((ep.seed | 0) + 7919);
      reglas._ordenActual = null;
      for (const u of eqPJ) {
        if (typeof limpiarRetaguardiaDe === "function") limpiarRetaguardiaDe(u);
        if (u.est) u.est.flanqueadoPor = [];
      }
      const azTotal1 = Math.max(1, nB * az);
      const azTotal2 = Math.max(1, Math.round(azTotal1 / 2));
      const nB2 = nB >= 2 ? Math.max(1, Math.round(nB / 2)) : 1;
      const az2 = Math.max(1, Math.min(20, Math.round(azTotal2 / nB2)));
      const eqAZ2 = ep.sumBudget != null
        ? tablas.crearEquipoAZPresupuesto(Math.max(1, Math.round(Number(ep.sumBudget) / 2)), nB2, eqPJ, reglas, motor)
        : tablas.crearEquipoAZ(az2, nB2, tablas.AZ20[az2 - 1].dano, reglas, motor);
      tablas.aplicarContratoGrupo(eqPJ, eqAZ2, motor);
      const r2 = combatir(eqPJ, eqAZ2);
      win2 = r2.ganador === "pj";
      psA2 = teamPsFrac(eqPJ);
      psB2 = teamPsFrac(eqAZ2);
      ciclos2 = r2.ciclos || r2.ciclo || 1;
    }
  }
  const score = ep.chain ? (win1 ? (win2 ? 1.0 : 0.5) : 0.0) : (win1 ? 1.0 : 0.0);
  return {
    win: win1,
    win2: Boolean(win2),
    score,
    ciclos: ciclos1 + ciclos2,
    psA: psA1,
    psB: psB1,
    psA2: psA2 || 0,
    psB2: psB2 || 0,
    c1EndIdx,
    chain: Boolean(ep.chain),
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
    if (ch.modo === "esquivar" && mask[4]) return 4;
    if ((ch.modo === "desviar" || ch.modo === "rebatir" || ch.modo === "resistir") && mask[5]) return 5;
    if (ch.modo === "bloquear" && mask[6]) return 6;
    return mask[5] ? 5 : (mask[4] ? 4 : (mask[6] ? 6 : 0));
  }
  if (mode === "contra") {
    const u = ctx.u;
    const quiere = u && u.est && u.d && u.est.ag > Math.max(40, u.d.agMax * 0.45);
    return (quiere && mask[4]) ? 4 : 0;
  }
  if (mode === "reac") {
    for (let i = 7; i < mask.length; i++) if (mask[i]) return i;
    if (mask[4]) return 4;
    return 0;
  }

  // mode === "turn"
  const { u, foe, cat, mapaHab } = ctx;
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
    for (let idx = 7; idx < mask.length; idx++) {
      if (!mask[idx]) continue;
      const h = mapaHab.get(cat.actions[idx]);
      if (h && h.sim && h.sim.recuperaAGPorRC) return idx;
    }
  }

  // 3) Utilidades fuertes (curación cuando PS < 72%, equinoccio, deus_ex_machina, en_punto, bucle_de_epoca, refuerzoEstado)
  const psFrac = u.d && u.d.psMax ? u.est.ps / u.d.psMax : 1;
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

  if (msg.cmd === "eval_baseline") {
    const eps = msg.episodes || [];
    let wins = 0, sumCiclos = 0, reacTotal = 0, reacUsed = 0;
    const perKey = {};
    for (let i = 0; i < eps.length; i++) {
      const ep = eps[i];
      const epBuf = [];
      const r = runEpisode(msg.clase, ep, reglasBase, null, epBuf);
      // `score` = Chain Score exacto (0.5*C1 + 0.5*C1yC2) para cadenas.
      const sc = r.score != null ? r.score : (r.win ? 1 : 0);
      wins += sc;
      sumCiclos += r.ciclos;
      if (ep.tag) {
        if (!perKey[ep.tag]) perKey[ep.tag] = { w: 0, n: 0 };
        perKey[ep.tag].n++;
        perKey[ep.tag].w += sc;
      }
    }
    return { ok: true, wins, n: eps.length, avg_ciclos: sumCiclos / Math.max(1, eps.length), per_tag: perKey };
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
