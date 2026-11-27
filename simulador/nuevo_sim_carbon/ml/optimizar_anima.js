#!/usr/bin/env node
/* ml/optimizar_anima.js — Optimizador MONÓTONO (continuo Á1→Á9) en EQUIPOS DE CLASES RANDOM
 * con los 10 formatos mixtos 3/4/5 PJ (3v3, 3v6, 3v2, 4v4, 4v6, 4v8, 4v2, 5v5, 5v8, 5v3) y 1–2 combates seguidos.
 *
 * Reglas de evaluación:
 *   - Equipos de clases aleatorias ordenados vanguardia→retaguardia por dureza base natural.
 *   - 10 formatos mixtos 3/4/5 PJ: 3v3, 3v6, 3v2, 4v4, 4v6, 4v8, 4v2, 5v5, 5v8, 5v3 con nivel AZ escalado por ratio pj/az.
 *   - 1–2 combates seguidos: al acabar el combate 1, se restablece TODO (AG, RC inicial,
 *     EE, estados, posturas, escudos, usos) MENOS la vida (PS; caídos siguen caídos).
 *   - Score = media en los 10 formatos de (0.5 · WR_1combate + 0.5 · WR_2combates + desempate PS).
 *   - Continuidad estricta Á1→Á9 (sin respec) mediante beam search, paralelizado en 8 núcleos.
 *
 * Uso: node ml/optimizar_anima.js [N=80] [ia=ml] [beam=4] [--workers=8] [--clase=<id>]
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawn } = require("child_process");

const SIM = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const pos = args.filter(a => !a.startsWith("--"));
const flag = name => {
  const f = args.find(a => a.startsWith(`--${name}=`));
  return f ? f.slice(name.length + 3) : null;
};

const N = Math.max(12, Number(pos[0]) || 80);
const IA = pos[1] || "ml";
const BEAM = Math.max(2, Number(pos[2]) || 4);
const CLASE_SINGLE = flag("clase");
const WORKERS = Math.max(1, Math.min(12, Number(flag("workers")) || Math.min(12, os.cpus().length)));

const CLASES_10 = [
  "cazador", "destructor", "guardian", "cronomante", "futurista",
  "chaman", "segador", "aberrante", "velocista", "tormenta",
];

// Arquetipos RC del entorno 0.14 (Estratega limitado a 1/3 del equipo)
const ARQS_3 = ["Vanguardia", "Duelista", "Estratega"];

const FORMATOS = [
  { id: "3v3", pj: 3, az: 3, lvl: b => Math.max(1, Math.min(20, b)) },
  { id: "3v6", pj: 3, az: 6, lvl: b => Math.max(1, Math.min(20, Math.ceil(b / 2))) },
  { id: "3v2", pj: 3, az: 2, lvl: b => Math.max(1, Math.min(20, Math.round(b * 3 / 2))) },
  { id: "4v4", pj: 4, az: 4, lvl: b => Math.max(1, Math.min(20, b)) },
  { id: "4v6", pj: 4, az: 6, lvl: b => Math.max(1, Math.min(20, Math.round(b * 4 / 6))) },
  { id: "4v8", pj: 4, az: 8, lvl: b => Math.max(1, Math.min(20, Math.ceil(b / 2))) },
  { id: "4v2", pj: 4, az: 2, lvl: b => Math.max(1, Math.min(20, b * 2)) },
  { id: "5v5", pj: 5, az: 5, lvl: b => Math.max(1, Math.min(20, b)) },
  { id: "5v8", pj: 5, az: 8, lvl: b => Math.max(1, Math.min(20, Math.round(b * 5 / 8))) },
  { id: "5v3", pj: 5, az: 3, lvl: b => Math.max(1, Math.min(20, Math.round(b * 5 / 3))) },
];

// Modo maestro paralelo: lanza 1 worker por clase hasta WORKERS en paralelo
if (!CLASE_SINGLE && WORKERS > 1) {
  const t0 = Date.now();
  console.log(`=== OPTIMIZADOR MONÓTONO Á1→Á9 · 10 FORMATOS MIXTOS 3/4/5 PJ (3v3,3v6,3v2,4v4,4v6,4v8,4v2,5v5,5v8,5v3) · 1-2 COMBATES SEGUIDOS (solo PS persiste) ===`);
  console.log(`Config: beam=${BEAM}, N=${N} pares × 10 formatos = ${N * 10} cadenas (1-2 combates)/cand, IA=${IA}, workers=${WORKERS}`);
  const results = {};
  let nextIdx = 0;
  let active = 0;
  let failed = false;

  const runNext = () => {
    while (!failed && active < WORKERS && nextIdx < CLASES_10.length) {
      const cl = CLASES_10[nextIdx++];
      active++;
      const child = spawn(process.execPath, [__filename, String(N), IA, String(BEAM), `--clase=${cl}`, "--workers=1"], {
        stdio: ["ignore", "pipe", "pipe"],
      });
      let outBuf = "", errBuf = "";
      child.stdout.on("data", d => { outBuf += d.toString(); });
      child.stderr.on("data", d => { errBuf += d.toString(); });
      child.on("close", code => {
        active--;
        if (code !== 0) {
          failed = true;
          console.error(`Error optimizando ${cl} (exit ${code}):\n${errBuf || outBuf}`);
          process.exit(1);
        }
        const m = outBuf.match(/__JSON__(.+)/);
        if (!m) {
          failed = true;
          console.error(`Salida inesperada para ${cl}:\n${outBuf}`);
          process.exit(1);
        }
        const parsed = JSON.parse(m[1]);
        results[cl] = parsed.entry;
        console.log(parsed.line);
        if (nextIdx >= CLASES_10.length && active === 0) {
          const ordered = {};
          const tot = { ps: 0, ag: 0, rs: 0, rc: 0 };
          for (const c of CLASES_10) {
            ordered[c] = results[c];
            for (const k of ["ps", "ag", "rs", "rc"]) tot[k] += results[c].a9[k];
          }
          const outPath = path.join(SIM, "ml/anima_builds.json");
          fs.writeFileSync(outPath, JSON.stringify(ordered, null, 2) + "\n", "utf8");
          const sum = tot.ps + tot.ag + tot.rs + tot.rc;
          console.log(`\nReparto global (${sum} pts): PS ${tot.ps} (${(tot.ps/sum*100).toFixed(1)}%) · AG ${tot.ag} (${(tot.ag/sum*100).toFixed(1)}%) · RS ${tot.rs} (${(tot.rs/sum*100).toFixed(1)}%) · RC ${tot.rc} (${(tot.rc/sum*100).toFixed(1)}%)`);
          console.log(`Guardado ${outPath} en ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        } else {
          runNext();
        }
      });
    }
  };
  runNext();
  return;
}

require(path.join(SIM, "systems/sots/index.js"));
const CORE = [
  "core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js",
  "core/motor_util.js", "core/motor_runtime.js",
];
for (const f of CORE) {
  vm.runInThisContext(fs.readFileSync(path.join(SIM, f), "utf8"), { filename: f });
}
const tablas = require(path.join(SIM, "az/tablas.js"));
const GE = require(path.join(SIM, "grupo/equipo.js"));
const GB = require(path.join(SIM, "grupo/batallaGrupo.js"));
require(path.join(SIM, "ml/piloto_runtime.js"));

tablas.instalarTablaAmenazas(AMENAZAS, tablas.AZ20);

const motor = {
  crearPJCarbon, crearEnemigo, crearEnemigoMixto, crearUnidad,
  uniformarRSJugadorCarbon, igualarTECDueloCarbon,
  pasivaSimDe, tirar, turnoIA,
  grupoEquipo: GE, grupoBatalla: GB,
};

const STATS = ["ps", "ag", "rs", "rc"];

function durezaBaseClase(cl) {
  const p = CLASES_PTS_ANIMA_CARBON[cl] || { ps: 3, ag: 3, rs: 3, rc: 3 };
  return p.ps * 1.4 + p.rs * 1.0 + (cl === "futurista" ? 3.5 : 0);
}

function sortearEquipoClases(claseTarget, nPJ, seed) {
  let s = (seed >>> 0) || 1;
  const rnd = () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
  const pool = CLASES_10.filter(c => c !== claseTarget);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  const miembros = [{ clase: claseTarget, esTarget: true, tie: rnd() }];
  for (let i = 0; i < nPJ - 1; i++) {
    miembros.push({
      clase: pool[i],
      esTarget: false,
      tie: rnd(),
      arqAliado: ARQS_3[Math.floor(rnd() * 3)],
    });
  }
  miembros.sort((a, b) => (durezaBaseClase(b.clase) - durezaBaseClase(a.clase)) || (a.tie - b.tie));
  return miembros;
}

// Evalúa N cadenas de 1–2 combates seguidos en un formato dado.
// Entre combate 1 y combate 2 se restablece todo (AG, RC, EE, posturas, escudos, usos) excepto PS.
function evalFormatoCadena(claseTarget, anima, fmt, azLvl, invTarget, n, seedBase) {
  let wins1 = 0;
  let wins2 = 0;
  let psSum = 0;
  for (let i = 0; i < n; i++) {
    const miembros = sortearEquipoClases(claseTarget, fmt.pj, seedBase + i * 7919);
    // Rotación determinista del arquetipo del target entre réplicas
    const arqTarget = ARQS_3[i % 3];

    // ── Combate 1 ──
    const r1 = reglasCarbon(); r1.politicaIA = IA; r1.animaInv = "ml";
    semilla(seedBase + i * 2);
    const eq1 = miembros.map((m, idx) => {
      const u = crearPJCarbon({
        clase: m.clase, anima, animaInv: m.esTarget ? invTarget : "ml",
        arquetipoRC: m.esTarget ? arqTarget : m.arqAliado,
        nombre: `${m.clase}#${idx + 1}`,
      }, r1);
      uniformarRSJugadorCarbon(u);
      return u;
    });
    const en1 = tablas.crearEquipoAZ(azLvl, fmt.az, tablas.AZ20[azLvl - 1].dano, r1, motor);
    tablas.aplicarContratoGrupo(eq1, en1, motor);
    const res1 = GB.batallaGrupo(eq1, en1, {
      reglas: r1, turnoIA,
      iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas: r1 },
      maxCiclos: 30, truncarLog: 1,
    });

    if (res1.ganador === "pj") {
      wins1++;
      psSum += (res1.psPJ || 0) / 100;

      // ── Combate 2 (todo restablecido salvo la vida) ──
      const r2 = reglasCarbon(); r2.politicaIA = IA; r2.animaInv = "ml";
      semilla(seedBase + i * 2 + 1);
      const eq2 = miembros.map((m, idx) => {
        const u = crearPJCarbon({
          clase: m.clase, anima, animaInv: m.esTarget ? invTarget : "ml",
          arquetipoRC: m.esTarget ? arqTarget : m.arqAliado,
          nombre: `${m.clase}#${idx + 1}`,
        }, r2);
        uniformarRSJugadorCarbon(u);
        const prev = eq1[idx];
        if (prev.est.caido || prev.est.ps <= 0) {
          u.est.ps = 0;
          u.est.caido = true;
        } else {
          u.est.ps = Math.max(1, Math.min(u.d.psMax, prev.est.ps));
        }
        return u;
      });
      const en2 = tablas.crearEquipoAZ(azLvl, fmt.az, tablas.AZ20[azLvl - 1].dano, r2, motor);
      tablas.aplicarContratoGrupo(eq2, en2, motor);
      const vivos2 = eq2.filter(u => !u.est.caido).length;
      for (const u of eq2) u.est.aliados = Math.max(0, vivos2 - 1);

      const res2 = GB.batallaGrupo(eq2, en2, {
        reglas: r2, turnoIA,
        iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas: r2 },
        maxCiclos: 30, truncarLog: 1,
      });
      if (res2.ganador === "pj") {
        wins2++;
        psSum += (res2.psPJ || 0) / 100;
      }
    }
  }
  const wr1 = wins1 / n;
  const wr2 = wins2 / n;
  // Peso 50/50 entre ganar 1 combate y superar la cadena de 2 combates + 1.5% desempate de PS restante
  return {
    score: 0.5 * wr1 + 0.5 * wr2 + 0.015 * (psSum / (2 * n)),
    wr1,
    wr2,
  };
}

function scoreNivel(claseId, A, inv, n, seedBase) {
  const azBase = Math.max(2, Math.min(20, A));
  let sc = 0, w1 = 0, w2 = 0;
  for (let f = 0; f < FORMATOS.length; f++) {
    const fmt = FORMATOS[f];
    const r = evalFormatoCadena(claseId, A, fmt, fmt.lvl(azBase), inv, n, seedBase + f * 20000);
    sc += r.score;
    w1 += r.wr1;
    w2 += r.wr2;
  }
  const k = FORMATOS.length;
  return { score: sc / k, wr1: w1 / k, wr2: w2 / k };
}

function keyDe(inv) { return `${inv.ps},${inv.ag},${inv.rs},${inv.rc}`; }

function optimizarClase(cl) {
  const pts = CLASES_PTS_ANIMA_CARBON[cl];
  const cache = new Map();
  const evalCached = (A, inv) => {
    const k = `${A}|${keyDe(inv)}`;
    if (!cache.has(k)) cache.set(k, scoreNivel(cl, A, inv, N, 900000 + A * 200000));
    return cache.get(k);
  };

  let baseAcum = 0, baseW1 = 0, baseW2 = 0;
  for (let A = 1; A <= 9; A++) {
    const pInv = resolverInversionAnima({ id: cl, pts }, A, "proporcional");
    const r = evalCached(A, pInv);
    baseAcum += r.score;
    baseW1 += r.wr1;
    baseW2 += r.wr2;
  }

  let haz = [{ inv: { ps: 0, ag: 0, rs: 0, rc: 0 }, orden: [], acum: 0, w1: 0, w2: 0 }];
  for (let A = 1; A <= 9; A++) {
    const porEstado = new Map();
    for (const nodo of haz) {
      for (const st of STATS) {
        if (nodo.inv[st] >= 9) continue;
        const nextInv = Object.assign({}, nodo.inv);
        nextInv[st] += 1;
        const rA = evalCached(A, nextInv);
        const acum = nodo.acum + rA.score;
        const k = keyDe(nextInv);
        const prev = porEstado.get(k);
        if (!prev || acum > prev.acum + 1e-9) {
          porEstado.set(k, {
            inv: nextInv,
            orden: nodo.orden.concat(st),
            acum,
            w1: nodo.w1 + rA.wr1,
            w2: nodo.w2 + rA.wr2,
          });
        }
      }
    }
    haz = Array.from(porEstado.values())
      .sort((a, b) => b.acum - a.acum)
      .slice(0, BEAM);
  }

  const best = haz[0];
  const entry = { ptsIniciales: pts, orden: best.orden };
  const pref = { ps: 0, ag: 0, rs: 0, rc: 0 };
  for (let A = 1; A <= 9; A++) {
    pref[best.orden[A - 1]]++;
    entry["a" + A] = Object.assign({}, pref);
  }
  entry.pesos = Object.assign({}, entry.a9);

  const a4 = entry.a4, a6 = entry.a6, a9 = entry.a9;
  const line = `${cl.padEnd(10)} | Á1→9: ${best.orden.map(s => s.toUpperCase()).join(",")} | `
    + `Á4:[${a4.ps},${a4.ag},${a4.rs},${a4.rc}] Á9:[${a9.ps},${a9.ag},${a9.rs},${a9.rc}] | `
    + `C1:${(baseW1/9*100).toFixed(1)}→${(best.w1/9*100).toFixed(1)}% `
    + `C1+2:${(baseW2/9*100).toFixed(1)}→${(best.w2/9*100).toFixed(1)}%`;
  return { entry, line };
}

if (CLASE_SINGLE) {
  const res = optimizarClase(CLASE_SINGLE);
  console.log("__JSON__" + JSON.stringify(res));
} else {
  const t0 = Date.now();
  const out = {};
  for (const cl of CLASES_10) {
    const res = optimizarClase(cl);
    out[cl] = res.entry;
    console.log(res.line);
  }
  const outPath = path.join(SIM, "ml/anima_builds.json");
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log(`\nGuardado ${outPath} en ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
