#!/usr/bin/env node
// ── COMPARATIVA DE BALANCE BASE · 22 CLASES · ÁNIMA 0 ─────────────────
// Test aislado de stats base canónicas (sin habilidades ni rasgos).
//
// Reglas del experimento:
//   · 22 clases de la tabla canónica (Tormenta queda FUERA por OVERRIDE_BALANCE).
//   · Ánima 0: PS/RS/AG/RC-Máx/RC-Pasivo derivados con statsFromPts().
//   · Mismo arma para todos: perfil [3,3,3]. El tier de daño 30/45/60 se
//     aplica con valBasico = tier/3 y valAgravado = valCritico = 0, de modo
//     que cualquier impacto hace exactamente 30, 45 o 60 antes de RS/blindaje.
//   · Misma armadura para todos: `blindaje_10` (+10 a cortante/perforante/
//     contundente). El arma de test es cortante, así que el blindaje efectivo
//     es 10.
//   · Costes AG activos: reacción = 20 AG; Acción Adicional = 20 AG;
//     máximo 2 Acciones Adicionales por turno.
//   · Sin carga (no se paga el coste de carga de 20 AG): se aísla el efecto
//     de reacciones + AA.
//   · Atributos neutrales fijos a 3 para todos (la tabla canónica no define
//     atributos; se evita que una clase tenga ventaja por TEC/AGI/VOL).
//   · Round-robin: cada clase pelea contra las otras 21, N simulaciones por
//     pareja y tier. Winrate = victorias / peleas (incluye victoria por PS al
//     llegar al límite de 40 ciclos). TTK se calcula sobre peleas con KO.
//
// No modifica datos.js ni motor.js: solo los carga con vm.runInThisContext,
// igual que los tests existentes. statsFromPts() se usa como referencia pura.
//
// Uso:
//   node balance_base_22.js
//   SIMS_PER_PAIR=200 node balance_base_22.js
//   SOTS_SIM_DIR=/ruta/al/simulador node balance_base_22.js

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SIM_DIR = process.env.SOTS_SIM_DIR ||
  "/Users/matiasbay/Documents/Obsidian/sots-dev/simulador";
const OUT_DIR = process.env.OUT_DIR || __dirname;
const SIMS_PER_PAIR = Math.max(1, Number(process.env.SIMS_PER_PAIR || 200));
const SEED_BASE = 20261112;
const MAX_AA = 2;
const COSTE_AA = 20;
const COSTE_REACCION = 20;
const MAX_CICLOS = 40;
const ARMA_ID = "arma_base_test";
const ARMADURA_ID = "blindaje_10";
const TIERS = [30, 45, 60];

for (const f of ["datos.js", "motor.js"]) {
  const ruta = path.join(SIM_DIR, f);
  if (!fs.existsSync(ruta)) {
    throw new Error(`No encuentro ${ruta}. Define SOTS_SIM_DIR.`);
  }
  vm.runInThisContext(fs.readFileSync(ruta, "utf8"), { filename: f });
}

if (typeof statsFromPts !== "function") {
  throw new Error("statsFromPts no está disponible en motor.js");
}

// Arma única del test. Se inyecta solo en memoria; datos.js no se toca.
ARMAS.push({
  id: ARMA_ID,
  nombre: "Arma base test (30/45/60)",
  unidades: [3, 3, 3],
  cac: true,
  rango: 0,
  tipo: "cortante",
  peso: 0,
  rasgos: [],
});

const ATRS_FIJOS = {};
ATRS.forEach(a => { ATRS_FIJOS[a] = 3; });

function clasesCanonicas() {
  return CLASES
    .filter(c => c.id !== "tormenta") // Tormenta: OVERRIDE_BALANCE, fuera de tabla.
    .map(c => {
      const s = statsFromPts(c.pts.ps, c.pts.rs, c.pts.ag, c.pts.rc);
      return { ...c, canonical: s };
    });
}

function claseSintetica(c) {
  const s = c.canonical;
  // La tabla canónica solo da RS total. Se reparte uniformemente entre los
  // 9 tipos de daño para no favorecer ningún tipo concreto.
  const resistencias = {};
  TIPOS_DANO_LISTA.forEach(t => {
    resistencias[t] = s.rs / TIPOS_DANO_LISTA.length;
  });
  return {
    id: c.id,
    nombre: c.nombre,
    arquetipo: c.arquetipo,
    celestial: null,
    firma: null,
    base: { ps: s.ps, rs: s.rs, ag: s.ag, rc: s.rcMax },
    resistencias,
    anima: {
      // Ánima 0: sin crecimiento por Ánima; los extras por nivel no aplican.
      porPunto: { ps: 0, ag: 0 },
      rc: {
        maxPorAnima: Array(10).fill(s.rcMax),
        regenPorAnima: Array(10).fill(s.rcPasivo),
        inicialPorAnima: Array(10).fill(Math.floor(s.rcMax / 3)),
        bonoMaxAnima10: {},
      },
    },
    // Sin habilidades ni pasivas: el motor entra por la ruta de ataque básico.
    habilidades: [],
    pasivas: [],
  };
}

function makePJ(c) {
  return {
    nombre: c.nombre,
    claseId: c.id,
    clase: c.synthetic,
    arquetipo: c.arquetipo,
    celestial: null,
    firma: null,
    pts: { ...c.pts },
    atrs: { ...ATRS_FIJOS },
    poder: 1,
    nivel: 1,
    anima: 0,
    habilidadesAnima: [],
    armaId: ARMA_ID,
    escudoId: "sin_escudo",
    armaduraId: ARMADURA_ID,
    rsSplit: null,
    poderes: [],
  };
}

function reglasTier(tier) {
  const r = JSON.parse(JSON.stringify(REGLAS_DEF));
  // Daño plano por impacto = tier. El arma [3,3,3] usa solo el componente
  // básico; agravado/crítico no suman para que cualquier impacto valga tier.
  r.valBasico = tier / 3;
  r.valAgravado = 0;
  r.valCritico = 0;
  // Costes AG explícitos del test.
  r.agPorDefensa = COSTE_REACCION;
  r.costeASextra = COSTE_AA;
  r.asPorTurno = MAX_AA; // documental; el bucle aplica MAX_AA
  r.defensaGratisEnTurnoPropio = false;
  r.permitirContraataque = true;
  r.costeContraataque = 40;
  r.maxCiclosAuto = MAX_CICLOS;
  r.rcPorDanoActivo = true;
  return r;
}

function contarTier(u, r) {
  if (!r || !r.tier) return;
  const k = "tier_" + r.tier;
  u.est.stats[k] = (u.est.stats[k] || 0) + 1;
}

// Turno del test: 1 ataque principal + hasta 2 Acciones Adicionales de 20 AG.
// No se usa cargado para no introducir otro coste AG no pedido.
function turnoBase(u, foe, reglas, log, ciclo, idx) {
  if (u.est.caido || foe.est.caido) return;
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido) return;
  u.est.stats.turnos = (u.est.stats.turnos || 0) + 1;
  if (u.est.expuesto) {
    log.push(`${u.pj.nombre} está expuesto y no puede actuar`);
    return;
  }
  const arma = ARMAS.find(a => a.id === u.pj.armaId) || ARMAS[0];
  const opts = {
    defensa: "auto",
    cargado: false,
    aplicaEE: null,
    tipoDano: arma.tipo,
    distancia: arma.cac ? 0 : Math.round(arma.rango * 6),
  };
  const r = resolverAtaque(u, foe, opts, reglas, `${ciclo}.${idx}.0`);
  contarTier(u, r);
  log.push(...(r.log || []));
  for (let aa = 1; aa <= MAX_AA && !foe.est.caido && !u.est.caido; aa++) {
    if (u.est.ag < COSTE_AA) break;
    u.est.ag -= COSTE_AA;
    u.est.stats.agGastado += COSTE_AA;
    u.est.stats.aa = (u.est.stats.aa || 0) + 1;
    const r2 = resolverAtaque(u, foe, opts, reglas, `${ciclo}.${idx}.aa${aa}`);
    contarTier(u, r2);
    log.push(`→ AA ${aa} (−${COSTE_AA} AG):`);
    log.push(...(r2.log || []));
  }
}

function fight(uA, uB, reglas, log) {
  const orden = iniciativa(uA, uB, reglas);
  let ciclo = 0;
  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    for (let i = 0; i < 2; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;
      turnoBase(u, foe, reglas, log, ciclo, i);
    }
  }
  let ganador = null, empate = false;
  if (uA.est.caido && uB.est.caido) empate = true;
  else if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;
  const limite = ciclo >= reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido;
  return { ganador, empate, ciclo, limite };
}

function hashSeed(...parts) {
  const s = parts.join("|");
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mediana(arr) {
  if (!arr.length) return 0;
  const a = arr.slice().sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  const v = a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  return +v.toFixed(2);
}

function pearson(xs, ys) {
  const n = xs.length;
  if (n < 2) return 0;
  const mx = xs.reduce((s, x) => s + x, 0) / n;
  const my = ys.reduce((s, y) => s + y, 0) / n;
  let num = 0, dx = 0, dy = 0;
  for (let i = 0; i < n; i++) {
    const a = xs[i] - mx, b = ys[i] - my;
    num += a * b; dx += a * a; dy += b * b;
  }
  return dx && dy ? num / Math.sqrt(dx * dy) : 0;
}

function runTier(tier, clases, sims) {
  const reglas = reglasTier(tier);
  const rows = [];
  for (const c of clases) {
    const agg = {
      fights: 0, wins: 0, losses: 0, draws: 0, koWins: 0, timeoutWins: 0,
      cycles: 0, decisiveCycles: 0, decisive: 0,
      dano: 0, danoRecibido: 0, impactos: 0, agGastado: 0, aa: 0, turnos: 0,
      defensas: 0, psRestante: 0,
      tier_basico: 0, tier_agravado: 0, tier_critico: 0, tier_fallo: 0,
      cyclesList: [],
    };
    for (const o of clases) {
      if (o.id === c.id) continue;
      for (let s = 0; s < sims; s++) {
        semilla(hashSeed(SEED_BASE, tier, c.id, o.id, s));
        const uA = crearUnidad(makePJ(c), reglas);
        const uB = crearUnidad(makePJ(o), reglas);
        const log = [];
        const r = fight(uA, uB, reglas, log);
        agg.fights++;
        if (r.ganador === uA) {
          agg.wins++;
          if (r.limite) agg.timeoutWins++;
          else agg.koWins++;
        } else if (r.ganador === uB) {
          agg.losses++;
        } else {
          agg.draws++;
        }
        agg.cycles += r.ciclo;
        if (r.ganador && !r.limite) {
          agg.decisive++;
          agg.decisiveCycles += r.ciclo;
          agg.cyclesList.push(r.ciclo);
        }
        agg.psRestante += Math.max(0, uA.est.ps) / uA.d.psMax * 100;
        agg.dano += uA.est.stats.danoInfligido;
        agg.danoRecibido += uA.est.stats.danoRecibido;
        agg.impactos += uA.est.stats.impactos;
        agg.agGastado += uA.est.stats.agGastado;
        agg.aa += uA.est.stats.aa || 0;
        agg.turnos += uA.est.stats.turnos || 0;
        agg.defensas += uA.est.stats.defensasIntentadas;
        agg.tier_basico += uA.est.stats.tier_basico || 0;
        agg.tier_agravado += uA.est.stats.tier_agravado || 0;
        agg.tier_critico += uA.est.stats.tier_critico || 0;
        agg.tier_fallo += uA.est.stats.tier_fallo || 0;
      }
    }
    const fights = agg.fights;
    const ataques = agg.tier_basico + agg.tier_agravado + agg.tier_critico + agg.tier_fallo;
    const winrate = fights ? agg.wins / fights : 0;
    const koWinrate = fights ? agg.koWins / fights : 0;
    rows.push({
      clase_id: c.id,
      clase: c.nombre,
      arquetipo: c.arquetipo,
      ps: c.canonical.ps,
      rs: c.canonical.rs,
      ag: c.canonical.ag,
      rc_max: c.canonical.rcMax,
      rc_anima10: c.canonical.rcAnima10,
      rc_pasivo: c.canonical.rcPasivo,
      extra_ps: c.canonical.extraPs,
      extra_ag: c.canonical.extraAg,
      tier_arma: tier,
      dano_arma: tier,
      fights,
      wins: agg.wins,
      losses: agg.losses,
      draws: agg.draws,
      ko_wins: agg.koWins,
      timeout_wins: agg.timeoutWins,
      winrate: +winrate.toFixed(4),
      winrate_pct: +(winrate * 100).toFixed(2),
      ko_winrate: +koWinrate.toFixed(4),
      dano_medio: +(fights ? agg.dano / fights : 0).toFixed(2),
      dano_medio_golpe: +(agg.impactos ? agg.dano / agg.impactos : 0).toFixed(2),
      dano_recibido_medio: +(fights ? agg.danoRecibido / fights : 0).toFixed(2),
      ttk_medio: +(agg.decisive ? agg.decisiveCycles / agg.decisive : 0).toFixed(2),
      ttk_medio_todos: +(fights ? agg.cycles / fights : 0).toFixed(2),
      ttk_mediano: mediana(agg.cyclesList),
      ps_restante_pct: +(fights ? agg.psRestante / fights : 0).toFixed(2),
      ag_gastado_medio: +(fights ? agg.agGastado / fights : 0).toFixed(2),
      aa_por_turno: +(agg.turnos ? agg.aa / agg.turnos : 0).toFixed(3),
      aa_totales_medio: +(fights ? agg.aa / fights : 0).toFixed(2),
      defensas_medio: +(fights ? agg.defensas / fights : 0).toFixed(2),
      impactos_medio: +(fights ? agg.impactos / fights : 0).toFixed(2),
      pct_basico: +(ataques ? agg.tier_basico / ataques * 100 : 0).toFixed(2),
      pct_agravado: +(ataques ? agg.tier_agravado / ataques * 100 : 0).toFixed(2),
      pct_critico: +(ataques ? agg.tier_critico / ataques * 100 : 0).toFixed(2),
      pct_fallo: +(ataques ? agg.tier_fallo / ataques * 100 : 0).toFixed(2),
      coste_reaccion_ag: COSTE_REACCION,
      coste_aa_ag: COSTE_AA,
      max_aa_turno: MAX_AA,
      armadura_id: ARMADURA_ID,
      modelo_dano: "plano_por_impacto",
      build: "anima0_sin_habilidades",
      n_sims_por_par: sims,
    });
  }
  rows.sort((a, b) =>
    b.winrate - a.winrate ||
    b.dano_medio - a.dano_medio ||
    a.clase.localeCompare(b.clase, "es"));
  rows.forEach((r, i) => { r.rank = i + 1; });
  return rows;
}

const CSV_COLS = [
  "rank", "clase_id", "clase", "arquetipo",
  "ps", "rs", "ag", "rc_max", "rc_anima10", "rc_pasivo", "extra_ps", "extra_ag",
  "tier_arma", "dano_arma", "fights", "wins", "losses", "draws",
  "ko_wins", "timeout_wins", "winrate", "winrate_pct", "ko_winrate",
  "dano_medio", "dano_medio_golpe", "dano_recibido_medio",
  "ttk_medio", "ttk_medio_todos", "ttk_mediano",
  "ps_restante_pct", "ag_gastado_medio", "aa_por_turno", "aa_totales_medio",
  "defensas_medio", "impactos_medio",
  "pct_basico", "pct_agravado", "pct_critico", "pct_fallo",
  "coste_reaccion_ag", "coste_aa_ag", "max_aa_turno",
  "build", "armadura_id", "modelo_dano", "n_sims_por_par",
];

function csvCell(v) {
  if (v == null) return "";
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function writeCSV(rows, file) {
  const lines = [CSV_COLS.join(",")];
  for (const r of rows) {
    lines.push(CSV_COLS.map(c => csvCell(r[c])).join(","));
  }
  fs.writeFileSync(file, lines.join("\n") + "\n", "utf8");
}

function fmtPct(x) { return `${x.toFixed(2)}%`; }
function fmtNum(x, d = 2) { return Number(x).toFixed(d); }

function tablaCanonica(clases) {
  const lines = [
    "| Clase | Arquetipo | PS-pt | RS-pt | AG-pt | RC-pt | PS | RS | AG | RC-Máx | RC-Ánima10 | RC-Pasivo | Extra-PS | Extra-AG |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const c of clases) {
    const s = c.canonical;
    lines.push(`| ${c.nombre} | ${c.arquetipo} | ${c.pts.ps} | ${c.pts.rs} | ${c.pts.ag} | ${c.pts.rc} | ${s.ps} | ${s.rs} | ${s.ag} | ${s.rcMax} | ${s.rcAnima10} | ${s.rcPasivo} | ${s.extraPs} | ${s.extraAg} |`);
  }
  // Fila de medias de referencia del doc 08 (snapshot con pts fraccionarios).
  lines.push("| **MEDIA (doc 08)** | — | 2.86 | 2.68 | 3.31 | 3.13 | 193 | 80 | 123 | 9 | 14 | 1 | 7.72 | 5.31 |");
  const mean = {
    ps: clases.reduce((s, c) => s + c.canonical.ps, 0) / clases.length,
    rs: clases.reduce((s, c) => s + c.canonical.rs, 0) / clases.length,
    ag: clases.reduce((s, c) => s + c.canonical.ag, 0) / clases.length,
  };
  lines.push(`| **MEDIA (22 filas de esta corrida)** | — | — | — | — | — | ${Math.floor(mean.ps)} | ${Math.floor(mean.rs)} | ${Math.floor(mean.ag)} | — | — | — | — | — |`);
  return lines.join("\n");
}

function tablaResultados(rowsByTier) {
  const porClase = new Map();
  for (const tier of TIERS) {
    for (const r of rowsByTier[tier]) {
      if (!porClase.has(r.clase)) porClase.set(r.clase, {});
      porClase.get(r.clase)[tier] = r;
    }
  }
  const lines = [
    "| Clase | WR 30 | WR 45 | WR 60 | Daño 30 | Daño 45 | Daño 60 | TTK 30 | TTK 45 | TTK 60 |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  const nombres = [...porClase.keys()].sort((a, b) => {
    const wa = TIERS.reduce((s, t) => s + porClase.get(a)[t].winrate, 0) / TIERS.length;
    const wb = TIERS.reduce((s, t) => s + porClase.get(b)[t].winrate, 0) / TIERS.length;
    return wb - wa || a.localeCompare(b, "es");
  });
  for (const n of nombres) {
    const r = porClase.get(n);
    lines.push(`| ${n} | ${fmtPct(r[30].winrate * 100)} | ${fmtPct(r[45].winrate * 100)} | ${fmtPct(r[60].winrate * 100)} | ${fmtNum(r[30].dano_medio)} | ${fmtNum(r[45].dano_medio)} | ${fmtNum(r[60].dano_medio)} | ${fmtNum(r[30].ttk_medio)} | ${fmtNum(r[45].ttk_medio)} | ${fmtNum(r[60].ttk_medio)} |`);
  }
  return lines.join("\n");
}

function topBottom(rows, n = 5) {
  const top = rows.slice(0, n).map((r, i) => `${i + 1}. **${r.clase}** — ${fmtPct(r.winrate * 100)} (daño ${fmtNum(r.dano_medio)}, TTK ${fmtNum(r.ttk_medio)})`);
  const bottom = rows.slice(-n).reverse().map((r, i) => `${rows.length - i}. ${r.clase} — ${fmtPct(r.winrate * 100)} (daño ${fmtNum(r.dano_medio)}, TTK ${fmtNum(r.ttk_medio)})`);
  return { top, bottom };
}

function writeMarkdown(rowsByTier, clases, meta, file) {
  const L = [];
  L.push("# Comparativa de balance base — 22 clases (Ánima 0)");
  L.push("");
  L.push(`**Fecha:** ${meta.fecha}  `);
  L.push(`**Simulador:** \`${meta.simDir}\`  `);
  L.push(`**Salida CSV:** \`${meta.csvName}\`  `);
  L.push(`**Semilla base:** ${meta.semilla} · **Simulaciones por pareja:** ${meta.sims} · **Peleas por clase y tier:** ${meta.peleasPorClase}`);
  L.push("");
  L.push("## 1. Alcance y aclaración sobre AZ");
  L.push("");
  L.push("- **AZ se interpreta como Ánima.** Esta corrida compara los **22 builds canónicos a Ánima 0** (stats base, sin habilidades ni rasgos). No se simulan Ánima 1–20.");
  L.push("- **Tormenta queda fuera** de la tabla por ser `OVERRIDE_BALANCE` (200/60/120/12). No se usa en el round-robin.");
  L.push("- Cada clase pelea contra las otras 21 en un round-robin. `winrate` = victorias / peleas; las victorias por PS al llegar al límite de 40 ciclos cuentan como victoria, pero se separan en `ko_wins` y `timeout_wins` en el CSV.");
  L.push("- `TTK` se calcula solo sobre peleas con KO (sin límite). `ttk_medio_todos` incluye los límites como 40 ciclos.");
  L.push("");
  L.push("## 2. Configuración del test");
  L.push("");
  L.push("| Parámetro | Valor |");
  L.push("|---|---|");
  L.push("| Clases | 22 (tabla canónica, sin Tormenta) |");
  L.push("| Build | Ánima 0, sin habilidades ni rasgos |");
  L.push("| Stats | `statsFromPts(PS-pt, RS-pt, AG-pt, RC-pt)` |");
  L.push("| RS total | Repartida uniformemente entre los 9 tipos de daño |");
  L.push("| Atributos | FUE/TEC/AGI/CON/VOL/MEN/CAR/POD = 3 para todos |");
  L.push("| Arma | Perfil único `[3,3,3]`, tipo cortante |");
  L.push("| Tiers de daño | 30 / 45 / 60 por impacto (`valBasico = tier/3`; agravado/crítico = 0) |");
  L.push("| Armadura | `blindaje_10` (+10 a cortante/perforante/contundente) |");
  L.push("| Coste de reacción | 20 AG |");
  L.push("| Coste de Acción Adicional | 20 AG |");
  L.push("| Máx. AA por turno | 2 |");
  L.push("| Carga | Desactivada (no se paga el coste de carga) |");
  L.push("| Límite de combate | 40 ciclos |");
  L.push("| Iniciativa | VOL 3 vs VOL 3, con desempate por seises |");
  L.push("");
  L.push("## 3. Tabla canónica usada");
  L.push("");
  L.push(tablaCanonica(clases));
  L.push("");
  L.push("> La fila **MEDIA (doc 08)** es la referencia del documento canónico (193/80/123/9/14/1, con puntos fraccionarios 2.86/2.68/3.31/3.13). La media de las 22 filas de esta corrida se incluye para transparencia; puede diferir porque el snapshot de puntos de `datos.js` no es idéntico al del doc 08.");
  L.push("");
  L.push("## 4. Resultados por clase y tier");
  L.push("");
  L.push(tablaResultados(rowsByTier));
  L.push("");
  for (const tier of TIERS) {
    const rows = rowsByTier[tier];
    const { top, bottom } = topBottom(rows, 5);
    const wr = rows.map(r => r.winrate * 100);
    const media = wr.reduce((s, x) => s + x, 0) / wr.length;
    const draws = rows.reduce((s, r) => s + r.draws, 0);
    const timeoutWins = rows.reduce((s, r) => s + r.timeout_wins, 0);
    const fights = rows.reduce((s, r) => s + r.fights, 0);
    L.push(`### Tier ${tier}`);
    L.push("");
    L.push(`- Winrate medio del field: **${fmtPct(media)}**; rango ${fmtPct(Math.min(...wr))} – ${fmtPct(Math.max(...wr))}.`);
    L.push(`- Empates: **${fmtPct(draws / fights * 100)}** (${draws}/${fights}); victorias por límite (ventaja de PS): **${fmtPct(timeoutWins / fights * 100)}** (${timeoutWins}/${fights}).`);
    L.push(`- Top 5: ${top.join(" · ")}`);
    L.push(`- Bottom 5: ${bottom.join(" · ")}`);
    L.push("");
  }
  L.push("## 5. Lectura rápida");
  L.push("");
  const wr = tier => rowsByTier[tier].map(r => r.winrate * 100);
  const media = arr => arr.reduce((s, x) => s + x, 0) / arr.length;
  const spread = arr => Math.max(...arr) - Math.min(...arr);
  const top30 = rowsByTier[30][0];
  const top60 = rowsByTier[60][0];
  const bottom30 = rowsByTier[30][rowsByTier[30].length - 1];
  const bottom60 = rowsByTier[60][rowsByTier[60].length - 1];
  const w30 = wr(30), w60 = wr(60);
  L.push(`- En un round-robin el winrate medio es ~50% por construcción; lo informativo es el **rango**. Tier 30: ${fmtPct(Math.min(...w30))} – ${fmtPct(Math.max(...w30))} (spread ${fmtNum(spread(w30))} pp). Tier 60: ${fmtPct(Math.min(...w60))} – ${fmtPct(Math.max(...w60))} (spread ${fmtNum(spread(w60))} pp).`);
  L.push(`- El daño alto **comprime** el campo: el spread cae de ${fmtNum(spread(w30))} pp (30) a ${fmtNum(spread(w60))} pp (60).`);
  L.push(`- Mejor clase: **${top30.clase}** en tier 30 (${fmtPct(top30.winrate * 100)}) y **${top60.clase}** en tier 60 (${fmtPct(top60.winrate * 100)}).`);
  L.push(`- Peor clase: **${bottom30.clase}** en tier 30 (${fmtPct(bottom30.winrate * 100)}) y **${bottom60.clase}** en tier 60 (${fmtPct(bottom60.winrate * 100)}).`);
  const corr = (rows, keyFn) => pearson(rows.map(keyFn), rows.map(r => r.winrate));
  L.push(`- Correlación (PS+RS) ↔ winrate: ${fmtNum(corr(rowsByTier[30], r => r.ps + r.rs), 3)} (30), ${fmtNum(corr(rowsByTier[45], r => r.ps + r.rs), 3)} (45), ${fmtNum(corr(rowsByTier[60], r => r.ps + r.rs), 3)} (60). La Salud/Resistencia es el eje del chasis.`);
  L.push(`- Correlación AG ↔ winrate: ${fmtNum(corr(rowsByTier[30], r => r.ag), 3)} (30), ${fmtNum(corr(rowsByTier[45], r => r.ag), 3)} (45), ${fmtNum(corr(rowsByTier[60], r => r.ag), 3)} (60). El AG extra no compensa por sí solo el coste de 20 AG por reacción/AA en este test.`);
  const inmunes30 = rowsByTier[30].filter(r => r.ps_restante_pct >= 99.9);
  const tw30 = rowsByTier[30].reduce((s, r) => s + r.timeout_wins, 0);
  const f30 = rowsByTier[30].reduce((s, r) => s + r.fights, 0);
  if (inmunes30.length) {
    L.push(`- En tier 30, ${inmunes30.map(r => `**${r.clase}**`).join(", ")} termina con ~100% de PS: la RS canónica + blindaje 10 anula el impacto de 30. Por eso el tier 30 registra ${fmtPct(tw30 / f30 * 100)} de victorias por límite (ventaja de PS); es un suelo de daño, no un empate.`);
  }
  const aaMedio = media(rowsByTier[60].map(r => r.aa_por_turno));
  const agMedio = media(rowsByTier[60].map(r => r.ag_gastado_medio));
  L.push(`- En tier 60 se ejecutan **${fmtNum(aaMedio, 2)} AA por turno** de media y se gastan **${fmtNum(agMedio, 1)} AG por pelea**; el tope de 2 AA rara vez se alcanza porque el AG se reparte entre reacciones y AA.`);
  L.push("- La tabla de daño es **daño total por pelea**; al bajar el tier las peleas duran más y el total puede subir aunque el daño por golpe baje. `dano_medio_golpe` está en el CSV.");
  L.push("- Al no haber habilidades ni rasgos, este test mide **solo el chasis canónico**. Cualquier conclusión de clase completa debe complementarse con el test con habilidades.");
  L.push("");
  L.push("## 6. Caveats");
  L.push("");
  L.push("- Sin habilidades, sin pasivas, sin poderes y sin firma de clase: el motor usa ataque básico + reacciones + AA.");
  L.push("- Atributos fijados a 3: no se testean builds de TEC/AGI/VOL; se aísla el stat block canónico.");
  L.push("- RS total repartida uniformemente: la tabla no define el perfil por tipo. Un perfil de clase concreto puede cambiar el resultado.");
  L.push("- `blindaje_10` solo cubre tipos físicos; el arma es cortante, así que el blindaje efectivo es 10. No hay daño elemental en este test.");
  const totalTimeoutWins = TIERS.reduce((s, t) => s + rowsByTier[t].reduce((a, r) => a + r.timeout_wins, 0), 0);
  const totalDraws = TIERS.reduce((s, t) => s + rowsByTier[t].reduce((a, r) => a + r.draws, 0), 0);
  L.push(`- Los empates cuentan como no-victoria; los timeouts con ventaja de PS se cuentan como victoria y se separan en \`timeout_wins\` (${totalTimeoutWins} en esta corrida). Empates: ${totalDraws}.`);
  L.push("- Los resultados son deterministas para la semilla y el número de simulaciones indicados.");
  L.push("");
  L.push("## 7. Reproducir");
  L.push("");
  L.push("```bash");
  L.push(`SOTS_SIM_DIR="${meta.simDir}" SIMS_PER_PAIR=${meta.sims} node ${meta.scriptName}`);
  L.push("```");
  L.push("");
  fs.writeFileSync(file, L.join("\n") + "\n", "utf8");
}

// ── Ejecución ──────────────────────────────────────────────────────────
const clases = clasesCanonicas().map(c => ({ ...c, synthetic: claseSintetica(c) }));
const rowsByTier = {};
const t0 = Date.now();
for (const tier of TIERS) {
  const inicio = Date.now();
  rowsByTier[tier] = runTier(tier, clases, SIMS_PER_PAIR);
  const seg = ((Date.now() - inicio) / 1000).toFixed(1);
  console.log(`Tier ${tier}: ${rowsByTier[tier].length} clases × ${SIMS_PER_PAIR} sims/pareja en ${seg}s`);
}

const allRows = TIERS.flatMap(t => rowsByTier[t]);
const csvPath = path.join(OUT_DIR, "balance_base_22.csv");
const mdPath = path.join(OUT_DIR, "balance_base_22.md");
writeCSV(allRows, csvPath);

const meta = {
  fecha: new Date().toISOString().slice(0, 10),
  simDir: SIM_DIR,
  csvName: path.basename(csvPath),
  scriptName: path.basename(__filename),
  semilla: SEED_BASE,
  sims: SIMS_PER_PAIR,
  peleasPorClase: (clases.length - 1) * SIMS_PER_PAIR,
};
writeMarkdown(rowsByTier, clases, meta, mdPath);

console.log("");
console.log(`CSV: ${csvPath}`);
console.log(`MD:  ${mdPath}`);
console.log(`Total: ${allRows.length} filas (${clases.length} clases × ${TIERS.length} tiers), ${((Date.now() - t0) / 1000).toFixed(1)}s`);
console.log("");
for (const tier of TIERS) {
  const top = rowsByTier[tier].slice(0, 3).map(r => `${r.clase} ${(r.winrate * 100).toFixed(1)}%`).join(" · ");
  console.log(`Tier ${tier} top3: ${top}`);
}
