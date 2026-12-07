#!/usr/bin/env node
/* ml/estudio_pareado.js — Estudio PAREADO con Variables Comunes (CRN) de 10 clases ×
 * 10 formatos mixtos 3/4/5 PJ (3v3, 3v6, 3v2, 4v4, 4v6, 4v8, 4v2, 5v5, 5v8, 5v3) × Ánima {1,5,9} × N réplicas × 3 arquetipos RC (Vanguardia, Duelista,
 * Estratega). Cada triple comparte clases, posiciones, arquetipos de aliados y las
 * MISMAS semillas de combate; solo cambia el arquetipo RC del PJ objetivo.
 *
 * Modelo canónico de encuentro (por réplica):
 *   - rep par   → Combate SINGULAR: 1 oleada de fmt.az enemigos a azLvl.
 *   - rep impar → 2 OLEADAS SIN DESCANSO: la 2ª oleada reutiliza los MISMOS objetos eq1
 *     (PS/AG/RC/buffs/EE/escudo persisten; caídos y moribundos siguen así) y usa la
 *     MITAD del AZ total de la 1ª.
 *
 * Baseline canónico (N=36):
 *   10 clases × 10 formatos × 3 ánimas × 36 réplicas = 10.800 triples = 32.400 encuentros.
 *   animaInv = "ml" (builds reales de ml/anima_builds.json)
 *   TEC = TEC_AZ (vía tablas.aplicarContratoGrupo, igual que optimizar_anima.js)
 *   1–3 arquetipos: Vanguardia / Duelista / Estratega (Estratega = 1/3 del estudio).
 *
 * Uso:
 *   node ml/estudio_pareado.js [N=36] [ia=ml] [--inv=ml] [--workers=10] [--clase=<id>] [--out=<jsonPath>]
 *
 * El maestro lanza hasta WORKERS procesos hijo (uno por clase) y agrega los
 * resultados crudos por triple para calcular estadística pareada exacta.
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

const N_RAW = Number(pos[0]);
const N = Number.isFinite(N_RAW) && N_RAW > 0 ? Math.floor(N_RAW) : 36;
const IA = pos[1] || "ml";
const INV = flag("inv") || "ml";
const CLASE_SINGLE = flag("clase");
const OUT_PATH = flag("out");
const WORKERS_RAW = Number(flag("workers"));
const WORKERS = Math.max(1, Math.min(16, Number.isFinite(WORKERS_RAW) && WORKERS_RAW > 0 ? Math.floor(WORKERS_RAW) : 10));
// Wave 3: `--clases15` corre las 15 clases (10 base + 5 nuevas); sin flag
// se conserva el estudio canónico de 10 clases. `--habs=ml` activa el
// desbloqueo progresivo de habilidades de Ánima en crearPJCarbon.
const CLASES15 = args.includes("--clases15");
const HABS = flag("habs");
// Wave B: por defecto se corren los 15 formatos (10 legacy + 5 nuevos).
// `--formatos=base` o `--base10` restauran el estudio canónico de 10 formatos.
const FORMATOS_MODE = args.includes("--base10")
  ? "base"
  : (flag("formatos") === "base" ? "base" : "all");

// ── Flags opt-in (sin flags el comportamiento es idéntico al baseline) ────────
// `--porPunto=30,15,10,1` → { ps: 30, rs: 15, ag: 10, rc: 1 } (orden ps,rs,ag,rc).
function parsePorPunto(raw) {
  if (!raw) return null;
  const nums = String(raw).split(/[,\s:/]+/).filter(Boolean).map(Number);
  if (nums.length < 4 || nums.some(n => !Number.isFinite(n))) return null;
  return { ps: nums[0], rs: nums[1], ag: nums[2], rc: nums[3] };
}
const POR_PUNTO = parsePorPunto(flag("porPunto"));

// `--kit=<id>` global o `--kits=<json>` { claseId: kitId }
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

// Wave 4: equipo libre Carga-legal aprendido en ml/anima_builds.json cuando
// el kit seleccionado para la clase es "ml" (co-training con equipo real).
function equipoLibreDeClase(clase) {
  let kit = null;
  try { kit = kitDeClase(clase); } catch (_) { kit = null; }
  if (kit !== "ml") return null;
  try {
    const b = buildsML()[clase];
    return (b && b.equipoLibre && typeof b.equipoLibre === "object")
      ? b.equipoLibre
      : null;
  } catch (_) {
    return null;
  }
}

// Atributo secundario canonico del build ML (Wave 5): se reenvia a
// crearPJCarbon para reproducir exactamente el PJ entrenado.
function atrSecundarioDeClase(clase) {
  try {
    const b = buildsML()[clase];
    const v = b && (b.atrSecundario != null ? b.atrSecundario : b.statSecundaria);
    return (typeof v === "string" && v) ? v : undefined;
  } catch (_) {
    return undefined;
  }
}

// `--builds=<json>`: builds de Ánima alternativos para `animaInv="ml"` sin
// sobrescribir ml/anima_builds.json (A/B de builds).
const BUILDS_FILE = flag("builds");
if (BUILDS_FILE) {
  const absBuilds = path.resolve(process.cwd(), BUILDS_FILE);
  globalThis.SOTS_ANIMA_BUILDS = JSON.parse(fs.readFileSync(absBuilds, "utf8"));
}

function prepararReglas(r) {
  if (POR_PUNTO) r.animaPorPunto = Object.assign({}, POR_PUNTO);
  return r;
}

function argsHeredables() {
  const extra = [];
  if (POR_PUNTO) extra.push(`--porPunto=${POR_PUNTO.ps},${POR_PUNTO.rs},${POR_PUNTO.ag},${POR_PUNTO.rc}`);
  if (KIT_GLOBAL) extra.push(`--kit=${KIT_GLOBAL}`);
  if (KITS_FILE) extra.push(`--kits=${KITS_FILE}`);
  if (BUILDS_FILE) extra.push(`--builds=${path.resolve(process.cwd(), BUILDS_FILE)}`);
  if (CLASES15) extra.push("--clases15");
  if (HABS) extra.push(`--habs=${HABS}`);
  if (args.includes("--base10")) extra.push("--base10");
  else if (flag("formatos")) extra.push(`--formatos=${FORMATOS_MODE}`);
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

const ANIMAS = [1, 5, 9];
const ARQUETIPOS = ["Vanguardia", "Duelista", "Estratega"];
const ARQ_KEY = { Vanguardia: "V", Duelista: "D", Estratega: "E" };
const ARQ_KEYS = ARQUETIPOS.map(a => ARQ_KEY[a]);

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const FORMATOS_BASE = [
  { id: "3v3", pj: 3, az: 3, lvl: b => clamp(b, 1, 20) },
  { id: "3v6", pj: 3, az: 6, horda: true, lvl: b => clamp(Math.round((b * 3 / 6) * 4) / 4, 0.25, 20) },
  { id: "3v2", pj: 3, az: 2, lvl: b => clamp(Math.round(b * 3 / 2), 1, 20) },
  { id: "4v4", pj: 4, az: 4, lvl: b => clamp(b, 1, 20) },
  { id: "4v6", pj: 4, az: 6, horda: true, lvl: b => clamp(Math.round((b * 4 / 6) * 4) / 4, 0.25, 20) },
  { id: "4v8", pj: 4, az: 8, horda: true, lvl: b => clamp(Math.round((b * 4 / 8) * 4) / 4, 0.25, 20) },
  { id: "4v2", pj: 4, az: 2, lvl: b => clamp(b * 2, 1, 20) },
  { id: "5v5", pj: 5, az: 5, lvl: b => clamp(b, 1, 20) },
  { id: "5v8", pj: 5, az: 8, horda: true, lvl: b => clamp(Math.round((b * 5 / 8) * 4) / 4, 0.25, 20) },
  { id: "5v3", pj: 5, az: 3, lvl: b => clamp(Math.round(b * 5 / 3), 1, 20) },
];

// Wave B — formatos canónicos nuevos (boss single-wave, escuadrón mixto y
// resistencia de 3 oleadas con descanso corto).
const FORMATOS_EXTRA = [
  { id: "3v1_boss", pj: 3, az: 1, boss: true, lvl: b => clamp(b, 1, 20) },
  { id: "4v1_boss", pj: 4, az: 1, boss: true, lvl: b => clamp(b, 1, 20) },
  { id: "5v1_boss", pj: 5, az: 1, boss: true, lvl: b => clamp(b, 1, 20) },
  { id: "4v4_mixta", pj: 4, az: 4, mixta: true, lvl: b => clamp(b, 1, 20) },
  { id: "4v4_3ol", pj: 4, az: 4, oleadas3: true, lvl: b => clamp(b, 1, 20) },
];

const FORMATOS = FORMATOS_MODE === "base"
  ? FORMATOS_BASE
  : FORMATOS_BASE.concat(FORMATOS_EXTRA);

const T_INICIO = Date.now();
const TRIPLES_POR_CLASE = FORMATOS.length * ANIMAS.length * N;
const TOTAL_TRIPLES = CLASES_SEL.length * TRIPLES_POR_CLASE;

// ─────────────────────────────────────────────────────────────────────────────
// Utilidades estadísticas puras (no dependen del runtime del simulador)
// ─────────────────────────────────────────────────────────────────────────────

function media(xs) {
  if (!xs.length) return 0;
  let s = 0;
  for (const x of xs) s += x;
  return s / xs.length;
}

function desv(xs, m) {
  if (xs.length < 2) return 0;
  const mu = m != null ? m : media(xs);
  let s = 0;
  for (const x of xs) {
    const d = x - mu;
    s += d * d;
  }
  return Math.sqrt(s / (xs.length - 1));
}

function ic95(xs) {
  if (xs.length < 2) return 0;
  return 1.96 * desv(xs) / Math.sqrt(xs.length);
}

// erf (Abramowitz & Stegun 7.1.26) para el p-valor normal de dos colas.
function erf(x) {
  const signo = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return signo * y;
}

function normalCdf(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

function pDosColas(z) {
  if (!Number.isFinite(z)) return 0;
  return 2 * (1 - normalCdf(Math.abs(z)));
}

function fmtP(p) {
  if (!Number.isFinite(p)) return "0";
  if (p < 0.0001) return "<0.0001";
  return p.toFixed(4);
}

const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const pct1 = x => (x * 100).toFixed(1);
const f2 = x => x.toFixed(2);

function perCycle(arm, campo) {
  const denom = arm.tt > 0 ? arm.tt : arm.n;
  return denom > 0 ? (arm[campo] || 0) / denom : 0;
}

function aggArmList(arms) {
  if (!arms.length) {
    return {
      n: 0, sc: 0, scCI: 0, c1: 0, c12: 0, nSing: 0, nOl: 0, ra: 0, rg: 0, rcMax: 0, rcSeco: 0,
      habs: 0, reac: 0, vivo: 0, dano: 0,
    };
  }
  const scs = arms.map(a => a.s);
  const mSc = media(scs);
  const singArms = arms.filter(a => !a.ole);
  const olArms = arms.filter(a => a.ole);
  const w2s = olArms.map(a => a.w2).filter(x => x != null);
  return {
    n: arms.length,
    sc: mSc,
    scCI: arms.length > 1 ? 1.96 * desv(scs, mSc) / Math.sqrt(arms.length) : 0,
    // c1 = winrate en encuentros SINGULARES (fallback: ganar la oleada 1).
    c1: singArms.length ? media(singArms.map(a => a.s)) : media(arms.map(a => a.w1)),
    // c12 = winrate en encuentros de 2 OLEADAS sin descanso (fallback: ganar la oleada 2).
    c12: olArms.length ? media(olArms.map(a => a.s)) : (w2s.length ? media(w2s) : 0),
    nSing: singArms.length,
    nOl: olArms.length,
    ra: media(arms.map(a => perCycle(a, "ra"))),
    rg: media(arms.map(a => perCycle(a, "rg"))),
    rcMax: media(arms.map(a => a.tt > 0 ? a.tm / a.tt : 0)),
    rcSeco: media(arms.map(a => a.tt > 0 ? a.ts / a.tt : 0)),
    habs: media(arms.map(a => perCycle(a, "hu"))),
    reac: media(arms.map(a => perCycle(a, "re"))),
    vivo: media(arms.map(a => a.v)),
    dano: media(arms.map(a => perCycle(a, "di"))),
  };
}

function aggArms(triples, key) {
  return aggArmList(triples.map(t => t[key]));
}

function aggAllArms(triples) {
  const arms = [];
  for (const t of triples) {
    arms.push(t.V, t.D, t.E);
  }
  return aggArmList(arms);
}

function calcularPareado(triples) {
  const defs = [
    ["V", "D", "Vang − Duel"],
    ["V", "E", "Vang − Estr"],
    ["D", "E", "Duel − Estr"],
  ];
  const pares = defs.map(([a, b, etiqueta]) => {
    const ds = triples.map(t => t[a].s - t[b].s);
    const m = media(ds);
    const sd = desv(ds, m);
    const se = ds.length > 1 ? sd / Math.sqrt(ds.length) : 0;
    const z = se > 0 ? m / se : (m === 0 ? 0 : (m > 0 ? Infinity : -Infinity));
    const p = se > 0 ? pDosColas(z) : (m === 0 ? 1 : 0);
    return {
      etiqueta,
      deltaPP: m * 100,
      ciPP: se * 1.96 * 100,
      z,
      p,
      cambiaPct: ds.filter(d => Math.abs(d) > 1e-12).length / ds.length,
      n: ds.length,
    };
  });
  const cambioGlobal = triples.filter(t => !(t.V.s === t.D.s && t.D.s === t.E.s)).length / triples.length;
  return { pares, cambioGlobal };
}

function calcularTablas(triples) {
  const arquetipos = ARQUETIPOS.map((nombre, idx) => Object.assign(
    { arquetipo: nombre },
    aggArms(triples, ARQ_KEYS[idx])
  ));

  const pareado = calcularPareado(triples);

  const formatos = FORMATOS.map((fmt, fIdx) => {
    const sub = triples.filter(t => t.f === fIdx);
    return {
      id: fmt.id,
      global: aggAllArms(sub),
      porAnima: ANIMAS.map((anima, aIdx) => Object.assign(
        { anima },
        aggAllArms(sub.filter(t => t.a === aIdx))
      )),
      porArq: ARQUETIPOS.map((nombre, idx) => Object.assign(
        { arquetipo: nombre },
        aggArms(sub, ARQ_KEYS[idx])
      )),
    };
  });

  const clases = CLASES_SEL.map(clase => {
    const sub = triples.filter(t => t.clase === clase);
    const global = aggAllArms(sub);
    const porAnima = ANIMAS.map((anima, aIdx) => Object.assign(
      { anima },
      aggAllArms(sub.filter(t => t.a === aIdx))
    ));
    const porArq = ARQUETIPOS.map((nombre, idx) => Object.assign(
      { arquetipo: nombre },
      aggArms(sub, ARQ_KEYS[idx])
    ));
    let mejor = porArq[0];
    for (const p of porArq) if (p.sc > mejor.sc + 1e-12) mejor = p;
    return Object.assign({ clase }, global, { porAnima, porArq, mejorArq: mejor.arquetipo, mejorSc: mejor.sc });
  }).sort((a, b) => b.sc - a.sc);

  return { arquetipos, pareado, formatos, clases };
}

// ─────────────────────────────────────────────────────────────────────────────
// Impresión de las 4 tablas + guardado JSON (maestro o modo secuencial)
// ─────────────────────────────────────────────────────────────────────────────

function imprimirTablas(tablas, triples) {
  const nTriples = triples.length;
  const nCadenas = nTriples * 3;

  console.log("");
  console.log("╔══════════════════════════════════════════════════════════════════════════════════════════════════╗");
  console.log("║  ESTUDIO PAREADO (CRN) — animaInv=\"" + INV + "\" real · TEC=TEC_AZ · 3 arquetipos RC             ║");
  console.log("╚══════════════════════════════════════════════════════════════════════════════════════════════════╝");
  console.log(`  ${miles(nTriples)} triples pareados = ${miles(nCadenas)} encuentros (Singular · 2 Oleadas sin descanso · Boss · Mixta · 3 Oleadas) · N=${N} por celda · IA=${IA}`);

  // ── A) Arquetipos RC globales ──────────────────────────────────────────
  console.log("");
  console.log(`=== A) ARQUETIPOS RC — ${miles(nTriples)} encuentros por arquetipo (${miles(nCadenas)} totales) ===`);
  console.log("Arquetipo      Sc (%) ± IC95      Sing (%)   2-Ol (%)   +RC arq/c   RC gast/c   %RC=max   %RC≤1   habs/c   reac/c");
  for (const a of tablas.arquetipos) {
    console.log(
      `${a.arquetipo.padEnd(14)}` +
      `${pct1(a.sc).padStart(7)} ± ${(a.scCI * 100).toFixed(2).padStart(5)}   ` +
      `${pct1(a.c1).padStart(7)}   ` +
      `${pct1(a.c12).padStart(7)}   ` +
      `${f2(a.ra).padStart(9)}   ` +
      `${f2(a.rg).padStart(9)}   ` +
      `${pct1(a.rcMax).padStart(7)}   ` +
      `${pct1(a.rcSeco).padStart(6)}   ` +
      `${f2(a.habs).padStart(6)}   ` +
      `${f2(a.reac).padStart(6)}`
    );
  }
  console.log("  Sing = victoria en encuentro singular (1 oleada) · 2-Ol = superar 2 oleadas sin descanso (½ AZ) · métricas /c = por ciclo del objetivo.");

  // ── B) Diferencias pareadas ────────────────────────────────────────────
  console.log("");
  console.log(`=== B) DIFERENCIAS PAREADAS — ${miles(nTriples)} triples (mismas semillas en los 3 brazos) ===`);
  console.log("Par                 Δpp ± IC95            z           p        % triples que cambia");
  for (const p of tablas.pareado.pares) {
    const d = (p.deltaPP >= 0 ? "+" : "") + p.deltaPP.toFixed(2);
    const zStr = Number.isFinite(p.z) ? p.z.toFixed(2) : (p.z > 0 ? "∞" : "-∞");
    console.log(
      `${p.etiqueta.padEnd(20)}` +
      `${d.padStart(8)} ± ${p.ciPP.toFixed(2).padStart(5)}   ` +
      `${zStr.padStart(8)}   ` +
      `${fmtP(p.p).padStart(8)}   ` +
      `${pct1(p.cambiaPct).padStart(7)}%`
    );
  }
  console.log(`  Cambio de score entre arquetipos en el ${pct1(tablas.pareado.cambioGlobal)}% de los ${miles(nTriples)} triples.`);

  // ── C) Formatos × Ánima × Arquetipo ────────────────────────────────────
  console.log("");
  console.log("=== C) FORMATOS × ÁNIMA — Sc/Sing/2-Ol globales · Sing/2-Ol (Sc) por Ánima · Sc por arquetipo ===");
  console.log("Fmt    Sc (%)   Sing (%)   2-Ol (%)   Á1 Sing/2-Ol (Sc)        Á5 Sing/2-Ol (Sc)        Á9 Sing/2-Ol (Sc)        Vang   Duel   Estr");
  for (const f of tablas.formatos) {
    const an = f.porAnima.map(x =>
      `${pct1(x.c1)}/${pct1(x.c12)} (${pct1(x.sc)})`.padEnd(20)
    ).join(" ");
    console.log(
      `${f.id.padEnd(6)}` +
      `${pct1(f.global.sc).padStart(6)}   ` +
      `${pct1(f.global.c1).padStart(7)}   ` +
      `${pct1(f.global.c12).padStart(7)}   ` +
      `${an}  ` +
      `${f.porArq.map(x => pct1(x.sc).padStart(5)).join("  ")}`
    );
  }
  console.log(`  2-Ol = 2 oleadas sin descanso (½ AZ total de la 1ª) · 3-Ol = 3 oleadas con descanso corto · cada celda de formato agrega ${CLASES_SEL.length} clases × N réplicas × 3 arquetipos.`);

  // ── D) Clases ──────────────────────────────────────────────────────────
  console.log("");
  console.log(`=== D) CLASES — ${miles(nTriples / CLASES_SEL.length)} triples / ${miles(nCadenas / CLASES_SEL.length)} encuentros por clase · orden por Sc ===`);
  console.log("Clase         Sc (%) ± IC95      Sing (%)   2-Ol (%)    Á1     Á5     Á9     Vang   Duel   Estr   Mejor        Vivo1 (%)   daño/c   habs/c   reac/c   +RC arq/c   RC gast/c");
  for (const c of tablas.clases) {
    console.log(
      `${c.clase.padEnd(13)}` +
      `${pct1(c.sc).padStart(7)} ± ${(c.scCI * 100).toFixed(2).padStart(5)}   ` +
      `${pct1(c.c1).padStart(7)}    ` +
      `${pct1(c.c12).padStart(7)}   ` +
      `${c.porAnima.map(x => pct1(x.sc).padStart(5)).join("  ")}  ` +
      `${c.porArq.map(x => pct1(x.sc).padStart(5)).join("  ")}  ` +
      `${c.mejorArq.padEnd(13)}` +
      `${pct1(c.vivo).padStart(9)}   ` +
      `${f2(c.dano).padStart(7)}   ` +
      `${f2(c.habs).padStart(7)}   ` +
      `${f2(c.reac).padStart(7)}   ` +
      `${f2(c.ra).padStart(9)}   ` +
      `${f2(c.rg).padStart(9)}`
    );
  }
}

function guardarJSON(triples, tablas) {
  if (!OUT_PATH) return;
  const outAbs = path.resolve(OUT_PATH);
  const dir = path.dirname(outAbs);
  fs.mkdirSync(dir, { recursive: true });
  const payload = {
    meta: {
      titulo: `Estudio pareado CRN · ${CLASES_SEL.length} clases × ${FORMATOS.length} formatos mixtos 3/4/5 PJ × Ánima {1,5,9} × 3 arquetipos`,
      fecha: new Date().toISOString(),
      N,
      IA,
      INV,
      habs: HABS,
      workers: WORKERS,
      clases: CLASES_SEL,
      formatos: FORMATOS.map(f => f.id),
      animas: ANIMAS,
      arquetipos: ARQUETIPOS,
      triplesPorClase: TRIPLES_POR_CLASE,
      triples: triples.length,
      cadenas: triples.length * 3,
      seedBaseFormula: "500000 + claseIdx*100000 + aIdx*30000 + fmtIdx*4000 + rep*97",
      duracionSegundos: (Date.now() - T_INICIO) / 1000,
    },
    resumen: tablas,
    triples,
  };
  fs.writeFileSync(outAbs, JSON.stringify(payload), "utf8");
  const mb = fs.statSync(outAbs).size / (1024 * 1024);
  console.log(`\nJSON guardado en ${outAbs} (${mb.toFixed(2)} MB)`);
}

function imprimirYGuardar(triples, tablas) {
  imprimirTablas(tablas, triples);
  guardarJSON(triples, tablas);
  console.log(`\nTiempo total: ${((Date.now() - T_INICIO) / 1000).toFixed(1)}s · ${miles(triples.length)} triples · ${miles(triples.length * 3)} encuentros`);
}

// ─────────────────────────────────────────────────────────────────────────────
// Maestro paralelo: 1 worker por clase, agregación de resultados crudos
// ─────────────────────────────────────────────────────────────────────────────

if (!CLASE_SINGLE && WORKERS > 1) {
  console.log("=== ESTUDIO PAREADO (CRN) · maestro paralelo ===");
  console.log(`Config: N=${N}, IA=${IA}, inv=${INV}, habs=${HABS || "default"}, workers=${WORKERS} · ${CLASES_SEL.length} clases · ${miles(TOTAL_TRIPLES)} triples · ${miles(TOTAL_TRIPLES * 3)} encuentros`);

  const resultados = {};
  let nextIdx = 0;
  let active = 0;
  let failed = false;

  const terminar = () => {
    const todos = [];
    for (const cl of CLASES_SEL) {
      if (!resultados[cl]) {
        console.error(`Faltan resultados para ${cl}`);
        process.exit(1);
      }
      for (const t of resultados[cl]) todos.push(Object.assign({ clase: cl }, t));
    }
    const ordenClase = new Map(CLASES_SEL.map((c, i) => [c, i]));
    todos.sort((a, b) =>
      (ordenClase.get(a.clase) - ordenClase.get(b.clase))
      || (a.f - b.f) || (a.a - b.a) || (a.r - b.r)
    );
    const tablas = calcularTablas(todos);
    imprimirYGuardar(todos, tablas);
  };

  const runNext = () => {
    while (!failed && active < WORKERS && nextIdx < CLASES_SEL.length) {
      const cl = CLASES_SEL[nextIdx++];
      active++;
      const child = spawn(process.execPath, [
        __filename, String(N), IA,
        `--clase=${cl}`, "--workers=1", `--inv=${INV}`,
        ...argsHeredables(),
      ], {
        stdio: ["ignore", "pipe", "pipe"],
      });
      let outBuf = "";
      let errBuf = "";
      child.stdout.on("data", d => { outBuf += d.toString(); });
      child.stderr.on("data", d => { errBuf += d.toString(); });
      child.on("close", code => {
        active--;
        if (failed) return;
        if (code !== 0) {
          failed = true;
          console.error(`Error estudiando ${cl} (exit ${code}):\n${errBuf || outBuf}`);
          process.exit(1);
        }
        const m = outBuf.match(/__JSON__([^\n]+)/);
        if (!m) {
          failed = true;
          console.error(`Salida inesperada para ${cl}:\n${outBuf.slice(0, 2000)}`);
          process.exit(1);
        }
        let parsed;
        try {
          parsed = JSON.parse(m[1]);
        } catch (e) {
          failed = true;
          console.error(`JSON inválido para ${cl}: ${e.message}`);
          process.exit(1);
        }
        if (!parsed || !Array.isArray(parsed.triples) || parsed.triples.length !== TRIPLES_POR_CLASE) {
          failed = true;
          console.error(`Resultado incompleto para ${cl}: ${parsed && parsed.triples ? parsed.triples.length : 0}/${TRIPLES_POR_CLASE}`);
          process.exit(1);
        }
        resultados[cl] = parsed.triples;
        const scMedia = media(parsed.triples.map(t => (t.V.s + t.D.s + t.E.s) / 3));
        console.log(`  ${cl.padEnd(11)} ${String(parsed.triples.length).padStart(3)} triples · Sc media ${pct1(scMedia)}% · ${((Date.now() - T_INICIO) / 1000).toFixed(1)}s`);

        if (nextIdx >= CLASES_SEL.length && active === 0) {
          terminar();
        } else {
          runNext();
        }
      });
    }
  };

  runNext();
  return;
}

// ─────────────────────────────────────────────────────────────────────────────
// Runtime del simulador (mismo patrón de carga que ml/optimizar_anima.js)
// ─────────────────────────────────────────────────────────────────────────────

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
  // RNG VIVO (semilla() lo reemplaza) y variantes/perfiles/boss-kit de Wave A/B.
  get rng() { return RNG; },
  danoMedioEnemigo,
  aplicarVarianteEnemigoCarbon, aplicarPerfilRSEnemigoCarbon, aplicarDescansoCortoCarbon,
  grupoEquipo: GE, grupoBatalla: GB,
};

// ── Builds ML disponibles (cache) y fallbacks por clase ────────────────────
let _buildsMLCache = null;
function buildsML() {
  if (_buildsMLCache !== null) return _buildsMLCache;
  const fn = (typeof globalThis._cargarAnimaBuildsML === "function")
    ? globalThis._cargarAnimaBuildsML
    : (typeof _cargarAnimaBuildsML === "function" ? _cargarAnimaBuildsML : null);
  if (typeof fn !== "function") {
    throw new Error('estudio_pareado: animaInv="ml" pero _cargarAnimaBuildsML() no está disponible en el runtime');
  }
  _buildsMLCache = fn() || {};
  return _buildsMLCache;
}

function tieneBuildML(cl) {
  const b = buildsML()[cl];
  if (!b || typeof b !== "object" || Object.keys(b).length === 0) return false;
  if (Array.isArray(b.orden) && b.orden.length === 0) return false;
  return true;
}

// Fallback seguro: las 5 clases nuevas pueden no tener aún entrada en
// ml/anima_builds.json → inversión "proporcional" y habilidades "random".
function invDeClase(cl) {
  if (INV !== "ml") return INV;
  return tieneBuildML(cl) ? "ml" : "proporcional";
}
function habsDeClase(cl) {
  if (!HABS) return undefined;
  if (HABS !== "ml") return HABS;
  return tieneBuildML(cl) ? "ml" : "random";
}

// Sanity check: animaInv "ml" exige builds reales para las clases base (10).
function verificarBuildsAnimaML() {
  if (INV !== "ml") return;
  const builds = buildsML();
  const faltan = [];
  for (const cl of CLASES_SEL) {
    if (!tieneBuildML(cl)) faltan.push(cl);
  }
  if (faltan.length) {
    const base = faltan.filter(cl => CLASES_10.indexOf(cl) >= 0);
    const nuevas = faltan.filter(cl => CLASES_10.indexOf(cl) < 0);
    if (nuevas.length) {
      console.warn(`estudio_pareado: sin build ML para ${nuevas.join(", ")}; se usa "proporcional"/"random".`);
    }
    if (base.length) {
      throw new Error(
        `estudio_pareado: animaInv="ml" sin builds no vacíos para ${base.length} clase(s): `
        + `${base.join(", ")}. Revisa ${path.join(SIM, "ml/anima_builds.json")}`
      );
    }
  }
}

verificarBuildsAnimaML();

// ─────────────────────────────────────────────────────────────────────────────
// Sorteo de equipos (idéntico a optimizar_anima.js + arquetipo de aliados fijo)
// ─────────────────────────────────────────────────────────────────────────────

function durezaBaseClase(cl) {
  const p = CLASES_PTS_ANIMA_CARBON[cl] || { ps: 3, ag: 3, rs: 3, rc: 3 };
  return p.ps * 1.4 + p.rs * 1.0 + (cl === "futurista" ? 3.5 : 0);
}

function sortearEquipoClases(claseTarget, nPJ, seed) {
  let s = (seed >>> 0) || 1;
  const rnd = () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const pool = CLASES_SEL.filter(c => c !== claseTarget);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  const miembros = [{ clase: claseTarget, esTarget: true, tie: rnd() }];
  for (let i = 0; i < nPJ - 1; i++) {
    const arqAliado = ARQUETIPOS[Math.floor(rnd() * ARQUETIPOS.length)];
    miembros.push({ clase: pool[i], esTarget: false, tie: rnd(), arqAliado });
  }
  miembros.sort((a, b) => (durezaBaseClase(b.clase) - durezaBaseClase(a.clase)) || (a.tie - b.tie));
  return miembros;
}

function crearAlineacion(miembros, arqTarget, anima, reglas) {
  return miembros.map((m, idx) => {
    const eqLibre = equipoLibreDeClase(m.clase);
    const u = crearPJCarbon({
      clase: m.clase,
      anima,
      animaInv: invDeClase(m.clase),
      habilidadesAnima: habsDeClase(m.clase),
      arquetipoRC: m.esTarget ? arqTarget : m.arqAliado,
      atrSecundario: atrSecundarioDeClase(m.clase),
      kitEquipo: eqLibre ? undefined : (kitDeClase(m.clase) || undefined),
      equipoLibre: eqLibre || undefined,
      nombre: `${m.clase}#${idx + 1}`,
    }, reglas);
    uniformarRSJugadorCarbon(u);
    return u;
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Ejecución de un encuentro canónico (Singular o 2 Oleadas sin descanso)
// ─────────────────────────────────────────────────────────────────────────────

// Presupuesto de la 2ª oleada: HALF del AZ total de la 1ª.
function oleada2Spec(fmtAz, azLvl) {
  const azTotal2 = Math.max(1, Math.round((fmtAz * azLvl) / 2));
  const nAZ2 = fmtAz >= 2 ? Math.max(1, Math.round(fmtAz / 2)) : 1;
  const lvl2 = clamp(Math.round(azTotal2 / nAZ2), 1, 20);
  return { nAZ2, lvl2 };
}

function ejecutarCadena(miembros, targetIdx, arqTarget, anima, fmt, azLvl, seedC1, seedC2, esOleada) {
  const esBoss = Boolean(fmt.boss);
  const esMixta = Boolean(fmt.mixta);
  const es3Oleadas = Boolean(fmt.oleadas3);
  // Bosses y 3 oleadas tienen su propio modelo de encuentro (no 2-Ol).
  const oleadaEfectiva = esOleada && !esBoss && !es3Oleadas;
  // Presupuesto AZ total para escuadrón mixto y resistencia de 3 oleadas.
  const sumBudget = Math.max(1, Number(anima) || 1) * fmt.pj;

  // ── Oleada 1 (siempre) ──────────────────────────────────────────────────
  const r1 = prepararReglas(reglasCarbon());
  r1.politicaIA = IA;
  r1.animaInv = INV;
  // Boss Kit: el jefe lanza su kit (t.2/t.3) cada 3 turnos.
  if (esBoss) r1.bossKitCarbon = true;
  semilla(seedC1);

  const eq1 = crearAlineacion(miembros, arqTarget, anima, r1);
  let en1;
  if (esBoss) {
    // Bosses: single-wave SIEMPRE (aunque la réplica sea de 2 oleadas).
    en1 = tablas.crearEquipoBoss(azLvl, eq1.length, eq1, r1, motor);
  } else if (esMixta) {
    // Escuadrón mixto: 1 élite/líder + esbirros, presupuesto AZ total.
    en1 = tablas.crearEquipoMixtoAZ(sumBudget, fmt.az, eq1, r1, motor);
  } else if (es3Oleadas) {
    // Resistencia: Oleada 1 con presupuesto completo.
    en1 = tablas.crearEquipoAZPresupuesto(sumBudget, fmt.az, eq1, r1, motor);
  } else if (fmt.horda) {
    // Horda con AZ fraccional a Ánima baja: presupuesto SUM(PJ) = SUM(AZ).
    en1 = tablas.crearEquipoAZPresupuesto(sumBudget, fmt.az, eq1, r1, motor);
  } else {
    en1 = tablas.crearEquipoAZ(azLvl, fmt.az, tablas.filaAZ(azLvl).dano, r1, motor);
  }
  tablas.aplicarContratoGrupo(eq1, en1, motor);
  const target1 = eq1[targetIdx];

  let turnos1 = 0, tope1 = 0, seco1 = 0;
  const res1 = GB.batallaGrupo(eq1, en1, {
    reglas: r1, turnoIA,
    iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas: r1 },
    maxCiclos: 30, truncarLog: 1,
    alFinTurno: ({ u }) => {
      if (u !== target1) return;
      turnos1++;
      if (u.est.rc >= u.d.rcMax) tope1++;
      if (u.est.rc <= 1) seco1++;
    },
  });

  const win1 = res1.ganador === "pj" ? 1 : 0;
  const vivoC1 = (!target1.est.caido && target1.est.ps > 0) ? 1 : 0;
  const s1 = target1.est.stats || {};

  let win2 = null;
  let win3 = null;
  let ciclos2Target = 0;
  let ciclos3Target = 0;
  let turnos2 = 0, tope2 = 0, seco2 = 0;
  let turnos3 = 0, tope3 = 0, seco3 = 0;
  let ra = s1.rcGanadoArquetipo || 0;
  let rg = s1.rcGastado || 0;
  let di = s1.danoInfligido || 0;
  let hu = s1.habilidadesUsadas || 0;
  let re = s1.reacciones || 0;

  // Oleada posterior SIN recrear PJ: mismos objetos eq1 (PS/AG/RC/buffs
  // persisten); solo se reconstruye el equipo enemigo.
  const correrOleada = (seed, construirEnemigos) => {
    const r = prepararReglas(reglasCarbon());
    r.politicaIA = IA;
    r.animaInv = INV;
    semilla(seed);
    for (const u of eq1) {
      if (typeof limpiarRetaguardiaDe === "function") limpiarRetaguardiaDe(u);
      u.est.flanqueadoPor = [];
    }
    const en = construirEnemigos(r);
    tablas.aplicarContratoGrupo(eq1, en, motor);
    const target = eq1[targetIdx];
    const targetVivoInicio = !target.est.caido;
    let turnos = 0, tope = 0, seco = 0;
    const res = GB.batallaGrupo(eq1, en, {
      reglas: r, turnoIA,
      iniciativa: { tirar, pasivaSimDe, rng: () => RNG(), reglas: r },
      maxCiclos: 30, truncarLog: 1,
      alFinTurno: ({ u }) => {
        if (u !== target) return;
        turnos++;
        if (u.est.rc >= u.d.rcMax) tope++;
        if (u.est.rc <= 1) seco++;
      },
    });
    return { res, target, targetVivoInicio, turnos, tope, seco };
  };

  const acumularStats = (target) => {
    const st = target.est.stats || {};
    ra += st.rcGanadoArquetipo || 0;
    rg += st.rcGastado || 0;
    di += st.danoInfligido || 0;
    hu += st.habilidadesUsadas || 0;
    re += st.reacciones || 0;
  };

  if (es3Oleadas && win1 === 1) {
    // ── Oleada 2 SIN DESCANSO: ½ presupuesto y mitad de enemigos ───────────
    const nAZ2 = Math.max(1, Math.round(fmt.az / 2));
    const presupuesto2 = Math.max(1, Math.round(sumBudget * 0.5));
    const o2 = correrOleada(seedC2, (r2) =>
      tablas.crearEquipoAZPresupuesto(presupuesto2, nAZ2, eq1, r2, motor));
    win2 = o2.res.ganador === "pj" ? 1 : 0;
    turnos2 = o2.turnos; tope2 = o2.tope; seco2 = o2.seco;
    if (o2.targetVivoInicio) {
      ciclos2Target = o2.res.ciclo || 1;
      acumularStats(o2.target);
    }
    win3 = 0;
    if (win2 === 1) {
      // ── Descanso corto canónico entre Oleada 2 y Oleada 3 ────────────────
      aplicarDescansoCortoCarbon(eq1);
      const nAZ3 = Math.max(1, Math.round(fmt.az / 2));
      const presupuesto3 = Math.max(1, Math.round(sumBudget * 0.5));
      const o3 = correrOleada(seedC2 * 2 + 1, (r3) =>
        tablas.crearEquipoAZPresupuesto(presupuesto3, nAZ3, eq1, r3, motor));
      win3 = o3.res.ganador === "pj" ? 1 : 0;
      turnos3 = o3.turnos; tope3 = o3.tope; seco3 = o3.seco;
      if (o3.targetVivoInicio) {
        ciclos3Target = o3.res.ciclo || 1;
        acumularStats(o3.target);
      }
    }
  } else if (oleadaEfectiva) {
    win2 = 0;
    // ── Oleada 2 SIN DESCANSO: mismos objetos eq1, sin restaurar nada ──────
    if (win1 === 1) {
      const spec2 = oleada2Spec(fmt.az, azLvl);
      const o2 = correrOleada(seedC2, (r2) => {
        if (fmt.horda) {
          return tablas.crearEquipoAZPresupuesto(
            Math.max(0.25 * spec2.nAZ2, sumBudget * 0.5), spec2.nAZ2, eq1, r2, motor);
        }
        if (esMixta) {
          return tablas.crearEquipoMixtoAZ(
            Math.max(1, Math.round(sumBudget * 0.5)), spec2.nAZ2, eq1, r2, motor);
        }
        return tablas.crearEquipoAZ(spec2.lvl2, spec2.nAZ2, tablas.filaAZ(spec2.lvl2).dano, r2, motor);
      });
      win2 = o2.res.ganador === "pj" ? 1 : 0;
      turnos2 = o2.turnos; tope2 = o2.tope; seco2 = o2.seco;
      if (o2.targetVivoInicio) {
        ciclos2Target = o2.res.ciclo || 1;
        acumularStats(o2.target);
      }
    }
  }

  let s, w2;
  if (es3Oleadas) {
    // Endurance: 2-Ol/3-Ol = clear completo de las 3 oleadas.
    s = win3 === 1 ? 1 : 0;
    w2 = win3 === 1 ? 1 : 0;
  } else if (esBoss) {
    // Bosses siempre single-wave: el jefe no se duplica en una 2ª oleada.
    s = win1 ? 1 : 0;
    w2 = null;
  } else if (oleadaEfectiva) {
    s = win2 ? 1 : 0;
    w2 = win2;
  } else {
    s = win1 ? 1 : 0;
    w2 = null;
  }
  const ole = (es3Oleadas || oleadaEfectiva) ? 1 : 0;
  const ciclosTarget = (res1.ciclo || 1) + ciclos2Target + ciclos3Target;

  return {
    s,
    w1: win1,
    w2,
    ole,
    v: vivoC1,
    n: ciclosTarget,
    ra, rg, di, hu, re,
    tt: turnos1 + turnos2 + turnos3,
    tm: tope1 + tope2 + tope3,
    ts: seco1 + seco2 + seco3,
  };
}

function ejecutarTriple(clase, claseIdx, fmt, fmtIdx, anima, aIdx, rep) {
  const seedBase = 500000 + claseIdx * 100000 + aIdx * 30000 + fmtIdx * 4000 + rep * 97;
  const miembros = sortearEquipoClases(clase, fmt.pj, seedBase * 7919 + 17);
  const targetIdx = miembros.findIndex(m => m.esTarget);
  const azBase = Math.max(1, Math.min(20, anima));
  const azLvl = fmt.lvl(azBase);
  const seedC1 = seedBase * 2 + 1;
  const seedC2 = seedBase * 2 + 2;
  const esOleada = (rep % 2) === 1;

  const triple = { f: fmtIdx, a: aIdx, r: rep };
  for (const arq of ARQUETIPOS) {
    triple[ARQ_KEY[arq]] = ejecutarCadena(miembros, targetIdx, arq, anima, fmt, azLvl, seedC1, seedC2, esOleada);
  }
  return triple;
}

function ejecutarClase(clase) {
  const claseIdx = CLASES_SEL.indexOf(clase);
  if (claseIdx < 0) throw new Error(`Clase desconocida: ${clase}`);
  const triples = [];
  for (let fIdx = 0; fIdx < FORMATOS.length; fIdx++) {
    const fmt = FORMATOS[fIdx];
    for (let aIdx = 0; aIdx < ANIMAS.length; aIdx++) {
      const anima = ANIMAS[aIdx];
      for (let rep = 0; rep < N; rep++) {
        triples.push(ejecutarTriple(clase, claseIdx, fmt, fIdx, anima, aIdx, rep));
      }
    }
  }
  return triples;
}

// ─────────────────────────────────────────────────────────────────────────────
// Modo worker / secuencial
// ─────────────────────────────────────────────────────────────────────────────

if (CLASE_SINGLE) {
  const triples = ejecutarClase(CLASE_SINGLE);
  // Tablas legibles de la clase aislada (el maestro consume igualmente la línea __JSON__).
  imprimirTablas(calcularTablas(triples.map(t => Object.assign({ clase: CLASE_SINGLE }, t))), triples);
  console.log("__JSON__" + JSON.stringify({ clase: CLASE_SINGLE, triples }));
} else {
  console.log("=== ESTUDIO PAREADO (CRN) · modo secuencial ===");
  console.log(`Config: N=${N}, IA=${IA}, inv=${INV} · ${miles(TOTAL_TRIPLES)} triples · ${miles(TOTAL_TRIPLES * 3)} encuentros`);
  const todos = [];
  for (const cl of CLASES_SEL) {
    const t0cl = Date.now();
    const triples = ejecutarClase(cl);
    for (const t of triples) todos.push(Object.assign({ clase: cl }, t));
    const scMedia = media(triples.map(t => (t.V.s + t.D.s + t.E.s) / 3));
    console.log(`  ${cl.padEnd(11)} ${String(triples.length).padStart(3)} triples · Sc media ${pct1(scMedia)}% · ${((Date.now() - t0cl) / 1000).toFixed(1)}s`);
  }
  const ordenClase = new Map(CLASES_SEL.map((c, i) => [c, i]));
  todos.sort((a, b) =>
    (ordenClase.get(a.clase) - ordenClase.get(b.clase))
    || (a.f - b.f) || (a.a - b.a) || (a.r - b.r)
  );
  const tablasFinal = calcularTablas(todos);
  imprimirYGuardar(todos, tablasFinal);
}
