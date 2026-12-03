#!/usr/bin/env node
/* ml/optimizar_anima.js — Optimizador MONÓTONO (continuo Á1→Á9) en EQUIPOS DE CLASES RANDOM
 * con los 10 formatos mixtos 3/4/5 PJ (3v3, 3v6, 3v2, 4v4, 4v6, 4v8, 4v2, 5v5, 5v8, 5v3) y
 * el modelo canónico de encuentros SINGULAR + 2 OLEADAS SIN DESCANSO.
 *
 * Reglas de evaluación:
 *   - Equipos de clases aleatorias ordenados vanguardia→retaguardia por dureza base natural.
 *   - 10 formatos mixtos 3/4/5 PJ: 3v3, 3v6, 3v2, 4v4, 4v6, 4v8, 4v2, 5v5, 5v8, 5v3 con nivel AZ escalado por ratio pj/az.
 *   - 50% de réplicas = Combate SINGULAR (1 oleada de fmt.az enemigos a azLvl).
 *   - 50% de réplicas = 2 OLEADAS SEGUIDAS SIN DESCANSO: si se gana la 1ª, la 2ª usa los
 *     MISMOS objetos eq1 (sin recrear ni restaurar PS/AG/RC/buffs/EE/escudo) y la MITAD del
 *     AZ total de la 1ª (nAZ2 y lvl2 recalculados con oleada2Spec).
 *   - Score = media(s) + 0.015 · fracción de PS final, con s = 1 si se supera el encuentro.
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
// Wave 3: `--clases15` optimiza las 15 clases; `--habs=ml` activa el
// desbloqueo progresivo de habilidades de Ánima (se reenvía a los workers).
const CLASES15 = args.includes("--clases15");
const HABS = flag("habs");

// ── Presupuesto de Ánima por punto (opt-in; sin flag = comportamiento default) ──
// `--porPunto=30,15,10,1` → { ps: 30, rs: 15, ag: 10, rc: 1 } (orden ps,rs,ag,rc).
function parsePorPunto(raw) {
  if (!raw) return null;
  const nums = String(raw).split(/[,\s:/]+/).filter(Boolean).map(Number);
  if (nums.length < 4 || nums.some(n => !Number.isFinite(n))) return null;
  return { ps: nums[0], rs: nums[1], ag: nums[2], rc: nums[3] };
}
const POR_PUNTO = parsePorPunto(flag("porPunto"));

// ── Kits de equipo (opt-in): `--kit=<id>` global o `--kits=<json>` por clase ──
const KIT_GLOBAL = flag("kit");
const KITS_FILE = flag("kits");

function cargarKitsPorClase(ruta) {
  const abs = path.resolve(process.cwd(), ruta);
  const raw = JSON.parse(fs.readFileSync(abs, "utf8"));
  const fuente = raw && raw.clases && typeof raw.clases === "object" ? raw.clases : raw;
  const mapa = {};
  for (const cl of Object.keys(fuente || {})) {
    const v = fuente[cl];
    if (typeof v === "string") mapa[cl] = v;
    else if (v && typeof v === "object" && v.kitEquipo) mapa[cl] = v.kitEquipo;
  }
  return mapa;
}
const KITS_POR_CLASE = KITS_FILE ? cargarKitsPorClase(KITS_FILE) : null;

function kitDeClase(claseId) {
  if (KITS_POR_CLASE) return KITS_POR_CLASE[claseId] || null;
  return KIT_GLOBAL || null;
}

// `--out=<path>`: destino del JSON de builds (default ml/anima_builds.json).
const OUT_PATH = path.resolve(process.cwd(), flag("out") || path.join(SIM, "ml/anima_builds.json"));

function prepararReglas(r) {
  if (POR_PUNTO) r.animaPorPunto = Object.assign({}, POR_PUNTO);
  return r;
}

function argsHeredables() {
  const extra = [];
  if (POR_PUNTO) extra.push(`--porPunto=${POR_PUNTO.ps},${POR_PUNTO.rs},${POR_PUNTO.ag},${POR_PUNTO.rc}`);
  if (KIT_GLOBAL) extra.push(`--kit=${KIT_GLOBAL}`);
  if (KITS_FILE) extra.push(`--kits=${KITS_FILE}`);
  if (flag("out")) extra.push(`--out=${OUT_PATH}`);
  if (CLASES15) extra.push("--clases15");
  if (HABS) extra.push(`--habs=${HABS}`);
  return extra;
}

const CLASES_10 = [
  "cazador", "destructor", "guardian", "cronomante", "futurista",
  "chaman", "segador", "aberrante", "velocista", "tormenta",
];
const CLASES_15 = CLASES_10.concat([
  "fenix", "arquitecto", "tejedor", "multiple", "psionico",
]);
const CLASES_SEL = CLASES15 ? CLASES_15 : CLASES_10;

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

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Presupuesto de la 2ª oleada: HALF del AZ total de la 1ª, a nivel más bajo.
function oleada2Spec(fmtAz, azLvl) {
  const azTotal2 = Math.max(1, Math.round((fmtAz * azLvl) / 2));
  const nAZ2 = fmtAz >= 2 ? Math.max(1, Math.round(fmtAz / 2)) : 1;
  const lvl2 = clamp(Math.round(azTotal2 / nAZ2), 1, 20);
  return { nAZ2, lvl2 };
}

// Modo maestro paralelo: lanza 1 worker por clase hasta WORKERS en paralelo
if (!CLASE_SINGLE && WORKERS > 1) {
  const t0 = Date.now();
  console.log(`=== OPTIMIZADOR MONÓTONO Á1→Á9 · 10 FORMATOS MIXTOS 3/4/5 PJ (3v3,3v6,3v2,4v4,4v6,4v8,4v2,5v5,5v8,5v3) · SINGULAR + 2 OLEADAS SIN DESCANSO (½ AZ) ===`);
  console.log(`Config: beam=${BEAM}, N=${N} pares × 10 formatos = ${N * 10} cadenas (1-2 combates)/cand, IA=${IA}, workers=${WORKERS}`);
  const results = {};
  let nextIdx = 0;
  let active = 0;
  let failed = false;

  const runNext = () => {
    while (!failed && active < WORKERS && nextIdx < CLASES_SEL.length) {
      const cl = CLASES_SEL[nextIdx++];
      active++;
      const child = spawn(process.execPath, [
        __filename, String(N), IA, String(BEAM), `--clase=${cl}`, "--workers=1", "--hijo=1",
        ...argsHeredables(),
      ], {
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
        if (nextIdx >= CLASES_SEL.length && active === 0) {
          const ordered = {};
          const tot = { ps: 0, ag: 0, rs: 0, rc: 0 };
          for (const c of CLASES_SEL) {
            ordered[c] = results[c];
            for (const k of ["ps", "ag", "rs", "rc"]) tot[k] += results[c].a9[k];
          }
          const outPath = OUT_PATH;
          fs.mkdirSync(path.dirname(outPath), { recursive: true });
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

// Fallback seguro para las 5 clases nuevas sin entrada en ml/anima_builds.json.
let _buildsMLCache = null;
function buildsML() {
  if (_buildsMLCache !== null) return _buildsMLCache;
  const fn = (typeof globalThis._cargarAnimaBuildsML === "function")
    ? globalThis._cargarAnimaBuildsML
    : (typeof _cargarAnimaBuildsML === "function" ? _cargarAnimaBuildsML : null);
  _buildsMLCache = (typeof fn === "function" ? (fn() || {}) : {});
  return _buildsMLCache;
}
function tieneBuildML(cl) {
  const b = buildsML()[cl];
  if (!b || typeof b !== "object" || Object.keys(b).length === 0) return false;
  if (Array.isArray(b.orden) && b.orden.length === 0) return false;
  return true;
}
function invDeClase(cl, animaInvDefault) {
  if (animaInvDefault !== "ml") return animaInvDefault;
  return tieneBuildML(cl) ? "ml" : "proporcional";
}
function habsDeClase(cl) {
  if (!HABS) return undefined;
  if (HABS !== "ml") return HABS;
  return tieneBuildML(cl) ? "ml" : "random";
}

const STATS = ["ps", "ag", "rs", "rc"];

function durezaBaseClase(cl) {
  const p = CLASES_PTS_ANIMA_CARBON[cl] || { ps: 3, ag: 3, rs: 3, rc: 3 };
  return p.ps * 1.4 + p.rs * 1.0 + (cl === "futurista" ? 3.5 : 0);
}

function sortearEquipoClases(claseTarget, nPJ, seed) {
  let s = (seed >>> 0) || 1;
  const rnd = () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
  const pool = CLASES_SEL.filter(c => c !== claseTarget);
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

// Evalúa n encuentros CANÓNICOS (Singular + 2 Oleadas sin descanso) en un formato dado:
//   rep par   → combate SINGULAR: 1 oleada (fmt.az enemigos a azLvl).
//   rep impar → 2 OLEADAS SEGUIDAS SIN DESCANSO: si se gana la 1ª se lanza la 2ª
//               con los MISMOS objetos de eq1 (PS/AG/RC/buffs/EE/escudo persisten)
//               y con la MITAD del AZ total de la 1ª.
function evalFormatoCadena(claseTarget, anima, fmt, azLvl, invTarget, n, seedBase) {
  let winsSing = 0, nSing = 0;
  let winsOl = 0, nOl = 0;
  let psFracSum = 0;

  for (let i = 0; i < n; i++) {
    const esOleada = (i % 2) === 1;
    const miembros = sortearEquipoClases(claseTarget, fmt.pj, seedBase + i * 7919);
    // Rotación determinista del arquetipo del target entre réplicas
    const arqTarget = ARQS_3[i % 3];

    // ── Oleada 1 (siempre) ──
    const r1 = prepararReglas(reglasCarbon()); r1.politicaIA = IA; r1.animaInv = "ml";
    semilla(seedBase + i * 2);
    const eq1 = miembros.map((m, idx) => {
      const u = crearPJCarbon({
        clase: m.clase, anima,
        animaInv: m.esTarget ? invTarget : invDeClase(m.clase, "ml"),
        habilidadesAnima: habsDeClase(m.clase),
        arquetipoRC: m.esTarget ? arqTarget : m.arqAliado,
        kitEquipo: kitDeClase(m.clase) || undefined,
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
    const win1 = res1.ganador === "pj" ? 1 : 0;

    if (!esOleada) {
      nSing++;
      winsSing += win1;
      psFracSum += (res1.psPJ || 0) / 100;
      continue;
    }

    nOl++;
    if (!win1) {
      psFracSum += (res1.psPJ || 0) / 100;
      continue;
    }

    // ── Oleada 2 SIN descanso: mismos objetos eq1, sin recrear ni restaurar nada ──
    const r2 = prepararReglas(reglasCarbon()); r2.politicaIA = IA; r2.animaInv = "ml";
    semilla(seedBase + i * 2 + 1);
    for (const u of eq1) {
      if (typeof limpiarRetaguardiaDe === "function") limpiarRetaguardiaDe(u);
      u.est.flanqueadoPor = [];
    }
    const spec2 = oleada2Spec(fmt.az, azLvl);
    const en2 = tablas.crearEquipoAZ(spec2.lvl2, spec2.nAZ2, tablas.AZ20[spec2.lvl2 - 1].dano, r2, motor);
    tablas.aplicarContratoGrupo(eq1, en2, motor);
    const res2 = GB.batallaGrupo(eq1, en2, {
      reglas: r2, turnoIA,
      iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas: r2 },
      maxCiclos: 30, truncarLog: 1,
    });
    winsOl += res2.ganador === "pj" ? 1 : 0;
    psFracSum += (res2.psPJ || 0) / 100;
  }

  const nTotal = Math.max(1, n);
  // Winrate exacto sobre la mezcla Singular (50%) + 2-Oleadas (50%) + 1.5% desempate de PS final.
  return {
    score: (winsSing + winsOl) / nTotal + 0.015 * clamp(psFracSum / nTotal, 0, 1),
    sing: nSing ? winsSing / nSing : 0,
    ol: nOl ? winsOl / nOl : 0,
  };
}

function scoreNivel(claseId, A, inv, n, seedBase) {
  const azBase = Math.max(1, Math.min(20, A));
  let sc = 0, sing = 0, ol = 0;
  for (let f = 0; f < FORMATOS.length; f++) {
    const fmt = FORMATOS[f];
    const r = evalFormatoCadena(claseId, A, fmt, fmt.lvl(azBase), inv, n, seedBase + f * 20000);
    sc += r.score;
    sing += r.sing;
    ol += r.ol;
  }
  const k = FORMATOS.length;
  return { score: sc / k, sing: sing / k, ol: ol / k };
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

  let baseAcum = 0, baseSing = 0, baseOl = 0;
  for (let A = 1; A <= 9; A++) {
    const pInv = resolverInversionAnima({ id: cl, pts }, A, "proporcional");
    const r = evalCached(A, pInv);
    baseAcum += r.score;
    baseSing += r.sing;
    baseOl += r.ol;
  }

  let haz = [{ inv: { ps: 0, ag: 0, rs: 0, rc: 0 }, orden: [], acum: 0, sing: 0, ol: 0 }];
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
            sing: nodo.sing + rA.sing,
            ol: nodo.ol + rA.ol,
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
    + `Sing:${(baseSing/9*100).toFixed(1)}→${(best.sing/9*100).toFixed(1)}% `
    + `2Ol:${(baseOl/9*100).toFixed(1)}→${(best.ol/9*100).toFixed(1)}%`;
  return { entry, line };
}

if (CLASE_SINGLE) {
  const res = optimizarClase(CLASE_SINGLE);
  // En ejecución aislada, --out escribe el JSON de esa clase (los workers del
  // maestro llevan --hijo=1 y no escriben para evitar carreras).
  if (flag("out") && !flag("hijo")) {
    fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
    fs.writeFileSync(OUT_PATH, JSON.stringify({ [CLASE_SINGLE]: res.entry }, null, 2) + "\n", "utf8");
  }
  console.log("__JSON__" + JSON.stringify(res));
} else {
  const t0 = Date.now();
  const out = {};
  for (const cl of CLASES_SEL) {
    const res = optimizarClase(cl);
    out[cl] = res.entry;
    console.log(res.line);
  }
  const outPath = OUT_PATH;
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log(`\nGuardado ${outPath} en ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
