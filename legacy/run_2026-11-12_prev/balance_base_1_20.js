#!/usr/bin/env node
// ── COMPARATIVA DE BALANCE BASE · 23 CLASES · ÁNIMA 1–20 ──────────────
// Extiende balance_base_22.js a la dimensión Ánima 1–20, añadiendo
// Tormenta como clase 23 (OVERRIDE_BALANCE).
//
// Reglas del experimento:
//   · 22 clases de la tabla canónica + Tormenta = 23.
//   · Tormenta usa su stat block override 200/60/120/12 y su progresión
//     declarada +8 PS / +5 AG / +2 RC por Ánima.
//   · Clases canónicas: PS/AG crecen con Extra-PS / Extra-AG del doc 08
//     (§3, extras por nivel). RS queda constante. RC-Máx usa RC-Ánima10
//     a partir de Ánima 10 (doc 08 §2.2); el RC no interviene en el ataque
//     básico, pero se conserva en el CSV para trazabilidad.
//   · Mismo arma para todos: perfil [3,3,3], tipo cortante. El tier de daño
//     30/45/60 se aplica con valBasico = tier/3 y valAgravado = valCritico = 0,
//     de modo que cualquier impacto hace exactamente 30, 45 o 60 antes de RS.
//   · Misma armadura para todos: `blindaje_10` (+10 a físicos). El arma de
//     test es cortante, así que el blindaje efectivo es 10.
//   · Costes AG activos: reacción = 20 AG; Acción Adicional = 20 AG;
//     máximo 2 Acciones Adicionales por turno.
//   · Sin carga, sin habilidades, sin pasivas, sin rasgos y sin poderes.
//     Atributos neutrales fijos a 3 para todas las clases.
//   · RS total repartida uniformemente entre los 9 tipos de daño. Esto se
//     aplica también a Tormenta para que las 23 clases sean comparables.
//   · Round-robin: cada clase pelea contra las otras 22, N simulaciones por
//     pareja, Ánima y tier. Winrate = victorias / peleas (incluye victoria
//     por PS al llegar al límite de 40 ciclos). TTK se calcula sobre peleas
//     con KO.
//
// No modifica datos.js ni motor.js: solo los carga con vm.runInThisContext,
// igual que los tests existentes. Las stats por Ánima se materializan en
// `clase.base` de una clase sintética y se entra por la ruta legacy del
// motor (nivel 1), evitando el tope interno de Ánima 0–10 del modo ánima.
//
// Uso:
//   node balance_base_1_20.js
//   SIMS_PER_PAIR=100 node balance_base_1_20.js
//   ANIMA_MIN=1 ANIMA_MAX=20 node balance_base_1_20.js
//   ANIMA_MIN=0 ANIMA_MAX=0 OUT_PREFIX=balance_base_22 node balance_base_1_20.js
//   SOTS_SIM_DIR=/ruta/al/simulador node balance_base_1_20.js

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SIM_DIR = process.env.SOTS_SIM_DIR ||
  "/Users/matiasbay/Documents/Obsidian/sots-dev/simulador";
const OUT_DIR = process.env.OUT_DIR || __dirname;
const SIMS_PER_PAIR = Math.max(1, Number(process.env.SIMS_PER_PAIR || 100));
const SEED_BASE = 20261112;
const MAX_AA = 2;
const COSTE_AA = 20;
const COSTE_REACCION = 20;
const MAX_CICLOS = 40;
const ARMA_ID = "arma_base_test";
const ARMADURA_ID = "blindaje_10";
const TIERS = [30, 45, 60];

function clampInt(v, min, max) {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

const ANIMA_MIN = clampInt(process.env.ANIMA_MIN != null ? process.env.ANIMA_MIN : 1, 0, 20);
const ANIMA_MAX = clampInt(process.env.ANIMA_MAX != null ? process.env.ANIMA_MAX : 20, 0, 20);
const ANIMAS = [];
for (let a = Math.min(ANIMA_MIN, ANIMA_MAX); a <= Math.max(ANIMA_MIN, ANIMA_MAX); a++) {
  ANIMAS.push(a);
}
const OUT_PREFIX = process.env.OUT_PREFIX ||
  (ANIMAS.length === 1 && ANIMAS[0] === 0 ? "balance_base_22" : "balance_base_1_20");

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
  const canon = CLASES
    .filter(c => c.id !== "tormenta")
    .map(c => {
      const s = statsFromPts(c.pts.ps, c.pts.rs, c.pts.ag, c.pts.rc);
      return { ...c, canonical: s, override: false };
    });

  // Tormenta: stat block explícito OVERRIDE_BALANCE. Se lee de datos.js
  // (clase.base) y se contrasta con el valor canónico esperado del doc 08.
  // Canónico con pts 2/6/6/4: 150/180/150/9; override: 200/60/120/12.
  const t = CLASES.find(c => c.id === "tormenta");
  if (!t || !t.base) {
    throw new Error("No encuentro la clase Tormenta con base override en datos.js");
  }
  const growth = {
    ps: (t.anima && t.anima.porPunto && t.anima.porPunto.ps != null) ? t.anima.porPunto.ps : 8,
    ag: (t.anima && t.anima.porPunto && t.anima.porPunto.ag != null) ? t.anima.porPunto.ag : 5,
    rc: (t.porNivel && t.porNivel.rc != null) ? t.porNivel.rc : 2,
  };
  canon.push({
    ...t,
    override: true,
    growth,
    canonical: {
      ps: t.base.ps,
      rs: t.base.rs,
      ag: t.base.ag,
      rcMax: t.base.rc,
      rcAnima10: t.base.rc,
      rcPasivo: 0,
      extraPs: growth.ps,
      extraAg: growth.ag,
      extraRc: growth.rc,
    },
  });
  return canon;
}

// Stats materiales para una clase en un nivel de Ánima concreto.
// Canónicas: doc 08 §3 (Extra-PS / Extra-AG) y §2.2 (RC-Ánima10).
// Tormenta: base override + su progresión +8/+5/+2.
function statsAtAnima(c, a) {
  if (c.override) {
    const s = c.canonical;
    const g = c.growth;
    return {
      ps: s.ps + g.ps * a,
      rs: s.rs,
      ag: s.ag + g.ag * a,
      rcMax: s.rcMax + g.rc * a,
      rcAnima10: s.rcAnima10 + g.rc * a,
      rcPasivo: s.rcPasivo,
      extraPs: g.ps,
      extraAg: g.ag,
    };
  }
  const s = c.canonical;
  return {
    ps: s.ps + s.extraPs * a,
    rs: s.rs,
    ag: s.ag + s.extraAg * a,
    // La tabla canónica solo define el salto de RC al llegar a Ánima 10.
    // Para 1–9 se conserva RC-Máx; de 10 en adelante, RC-Ánima10.
    rcMax: a >= 10 ? s.rcAnima10 : s.rcMax,
    rcAnima10: s.rcAnima10,
    rcPasivo: s.rcPasivo,
    extraPs: s.extraPs,
    extraAg: s.extraAg,
  };
}

function claseSintetica(c, st) {
  // La tabla canónica solo da RS total. Se reparte uniformemente entre los
  // 9 tipos de daño para no favorecer ningún tipo concreto. Tormenta recibe
  // el mismo trato para que las 23 clases sean comparables.
  const resistencias = {};
  TIPOS_DANO_LISTA.forEach(t => {
    resistencias[t] = st.rs / TIPOS_DANO_LISTA.length;
  });
  return {
    id: c.id,
    nombre: c.nombre,
    arquetipo: c.arquetipo,
    celestial: null,
    firma: null,
    // Las stats del Ánima ya están materializadas aquí. Sin `anima`, el motor
    // entra por la ruta legacy y no aplica su tope 0–10 ni vuelve a crecer.
    base: { ps: st.ps, rs: st.rs, ag: st.ag, rc: st.rcMax },
    resistencias,
    habilidades: [],
    pasivas: [],
  };
}

function makePJ(c, st, a, synthetic) {
  return {
    nombre: c.nombre,
    claseId: c.id,
    clase: synthetic,
    arquetipo: c.arquetipo,
    celestial: null,
    firma: null,
    pts: { ...c.pts },
    atrs: { ...ATRS_FIJOS },
    poder: 1,
    nivel: 1,
    // Sin modo ánima: las stats por Ánima ya están en `synthetic.base`.
    anima: undefined,
    animaNivel: a,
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

function runTier(tier, clases, sims, animas) {
  const reglas = reglasTier(tier);
  const rowsByAnima = {};
  for (const a of animas) {
    const porClase = new Map();
    for (const c of clases) {
      const st = statsAtAnima(c, a);
      porClase.set(c.id, {
        st,
        synthetic: claseSintetica(c, st),
      });
    }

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
      const ac = porClase.get(c.id);
      for (const o of clases) {
        if (o.id === c.id) continue;
        const ao = porClase.get(o.id);
        for (let s = 0; s < sims; s++) {
          semilla(hashSeed(SEED_BASE, tier, a, c.id, o.id, s));
          const uA = crearUnidad(makePJ(c, ac.st, a, ac.synthetic), reglas);
          const uB = crearUnidad(makePJ(o, ao.st, a, ao.synthetic), reglas);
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
      const st = ac.st;
      rows.push({
        anima: a,
        clase_id: c.id,
        clase: c.nombre,
        arquetipo: c.arquetipo,
        override: c.override ? "OVERRIDE_BALANCE" : "",
        ps: st.ps,
        rs: st.rs,
        ag: st.ag,
        rc_max: st.rcMax,
        rc_anima10: st.rcAnima10,
        rc_pasivo: st.rcPasivo,
        extra_ps: st.extraPs,
        extra_ag: st.extraAg,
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
        build: `anima${a}_sin_habilidades`,
        n_sims_por_par: sims,
      });
    }
    rows.sort((x, y) =>
      y.winrate - x.winrate ||
      y.dano_medio - x.dano_medio ||
      x.clase.localeCompare(y.clase, "es"));
    rows.forEach((r, i) => { r.rank = i + 1; });
    rowsByAnima[a] = rows;
  }
  return rowsByAnima;
}

const CSV_COLS = [
  "anima", "rank", "clase_id", "clase", "arquetipo", "override",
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

function fmtPct(x) { return `${Number(x).toFixed(2)}%`; }
function fmtNum(x, d = 2) { return Number(x).toFixed(d); }
function media(arr) { return arr.reduce((s, x) => s + x, 0) / arr.length; }
function spread(arr) { return Math.max(...arr) - Math.min(...arr); }

function tablaProgresion(clases) {
  const lines = [
    "| Clase | Arq. | PS base | RS | AG base | RC base | +PS/Án | +AG/Án | +RC/Án | PS @1 | PS @10 | PS @20 | AG @20 |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const c of clases) {
    const s0 = statsAtAnima(c, 0);
    const s1 = statsAtAnima(c, 1);
    const s10 = statsAtAnima(c, 10);
    const s20 = statsAtAnima(c, 20);
    lines.push(`| ${c.nombre}${c.override ? " ⚠" : ""} | ${c.arquetipo} | ${s0.ps} | ${s0.rs} | ${s0.ag} | ${s0.rcMax} | ${s0.extraPs} | ${s0.extraAg} | ${c.override ? c.growth.rc : "—"} | ${s1.ps} | ${s10.ps} | ${s20.ps} | ${s20.ag} |`);
  }
  return lines.join("\n");
}

function tablaResumenAnima(rowsByAnima, animas) {
  const wr = { 30: [], 45: [], 60: [] };
  const sp = { 30: [], 45: [], 60: [] };
  const ttk = { 30: [], 45: [], 60: [] };
  const dmg = { 30: [], 45: [], 60: [] };
  const timeout = { 30: [], 45: [], 60: [] };
  for (const a of animas) {
    const rows = rowsByAnima[a];
    for (const tier of TIERS) {
      const rs = rows.filter(r => r.tier_arma === tier);
      const w = rs.map(r => r.winrate * 100);
      wr[tier].push(media(w));
      sp[tier].push(spread(w));
      ttk[tier].push(media(rs.map(r => r.ttk_medio)));
      dmg[tier].push(media(rs.map(r => r.dano_medio)));
      const f = rs.reduce((s, r) => s + r.fights, 0);
      const tw = rs.reduce((s, r) => s + r.timeout_wins, 0);
      timeout[tier].push(f ? tw / f * 100 : 0);
    }
  }
  const lines = [
    "### 4.1 Winrate medio del field y dispersión",
    "",
    "| Ánima | WR medio 30 | WR medio 45 | WR medio 60 | Spread 30 (pp) | Spread 45 (pp) | Spread 60 (pp) |",
    "|---:|---:|---:|---:|---:|---:|---:|",
  ];
  animas.forEach((a, i) => {
    lines.push(`| ${a} | ${fmtPct(wr[30][i])} | ${fmtPct(wr[45][i])} | ${fmtPct(wr[60][i])} | ${fmtNum(sp[30][i])} | ${fmtNum(sp[45][i])} | ${fmtNum(sp[60][i])} |`);
  });
  lines.push("");
  lines.push("### 4.2 TTK medio, daño medio y victorias por límite");
  lines.push("");
  lines.push("| Ánima | TTK 30 | TTK 45 | TTK 60 | Daño 30 | Daño 45 | Daño 60 | Timeout 30 | Timeout 45 | Timeout 60 |");
  lines.push("|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|");
  animas.forEach((a, i) => {
    lines.push(`| ${a} | ${fmtNum(ttk[30][i])} | ${fmtNum(ttk[45][i])} | ${fmtNum(ttk[60][i])} | ${fmtNum(dmg[30][i])} | ${fmtNum(dmg[45][i])} | ${fmtNum(dmg[60][i])} | ${fmtPct(timeout[30][i])} | ${fmtPct(timeout[45][i])} | ${fmtPct(timeout[60][i])} |`);
  });
  return lines.join("\n");
}

function filaClase(rows, a, tier) {
  return rows.filter(r => r.anima === a && r.tier_arma === tier);
}

function topBottomLine(rows, tier, n = 3, a) {
  const rs = filaClase(rows, a, tier);
  const top = rs.slice(0, n).map((r, i) => `${i + 1}. ${r.clase} ${fmtPct(r.winrate * 100)}`).join(" · ");
  const bottom = rs.slice(-n).reverse().map((r, i) => `${rs.length - i}. ${r.clase} ${fmtPct(r.winrate * 100)}`).join(" · ");
  return `Tier ${tier}: ↑ ${top} | ↓ ${bottom}`;
}

function tablaTormenta(rowsByAnima, animas) {
  const lines = [
    "| Ánima | PS | AG | RC | WR 30 | WR 45 | WR 60 | TTK 30 | TTK 45 | TTK 60 | Daño 30 | Daño 45 | Daño 60 |",
    "|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const a of animas) {
    const rows = rowsByAnima[a];
    const t = rows.find(r => r.clase_id === "tormenta");
    const g = tier => rows.find(r => r.clase_id === "tormenta" && r.tier_arma === tier);
    const r30 = g(30), r45 = g(45), r60 = g(60);
    lines.push(`| ${a} | ${t.ps} | ${t.ag} | ${t.rc_max} | ${fmtPct(r30.winrate * 100)} | ${fmtPct(r45.winrate * 100)} | ${fmtPct(r60.winrate * 100)} | ${fmtNum(r30.ttk_medio)} | ${fmtNum(r45.ttk_medio)} | ${fmtNum(r60.ttk_medio)} | ${fmtNum(r30.dano_medio)} | ${fmtNum(r45.dano_medio)} | ${fmtNum(r60.dano_medio)} |`);
  }
  return lines.join("\n");
}

function tablaAgregadaPorClase(rowsByAnima, animas, clases) {
  const lines = [
    "| Clase | WR medio 30 | WR medio 45 | WR medio 60 | ΔWR30 (1→20) | ΔWR60 (1→20) | TTK medio 60 | Daño medio 60 |",
    "|---|---:|---:|---:|---:|---:|---:|---:|",
  ];
  const tmp = [];
  for (const c of clases) {
    const vals = {};
    for (const tier of TIERS) {
      const ws = animas.map(a => rowsByAnima[a].find(r => r.clase_id === c.id && r.tier_arma === tier).winrate * 100);
      vals[tier] = ws;
    }
    const ttk60 = media(animas.map(a => rowsByAnima[a].find(r => r.clase_id === c.id && r.tier_arma === 60).ttk_medio));
    const dmg60 = media(animas.map(a => rowsByAnima[a].find(r => r.clase_id === c.id && r.tier_arma === 60).dano_medio));
    tmp.push({
      c,
      wr30: media(vals[30]),
      wr45: media(vals[45]),
      wr60: media(vals[60]),
      d30: vals[30][vals[30].length - 1] - vals[30][0],
      d60: vals[60][vals[60].length - 1] - vals[60][0],
      ttk60,
      dmg60,
    });
  }
  tmp.sort((x, y) => y.wr60 - x.wr60 || x.c.nombre.localeCompare(y.c.nombre, "es"));
  for (const x of tmp) {
    lines.push(`| ${x.c.nombre}${x.c.override ? " ⚠" : ""} | ${fmtPct(x.wr30)} | ${fmtPct(x.wr45)} | ${fmtPct(x.wr60)} | ${x.d30 >= 0 ? "+" : ""}${fmtNum(x.d30)} | ${x.d60 >= 0 ? "+" : ""}${fmtNum(x.d60)} | ${fmtNum(x.ttk60)} | ${fmtNum(x.dmg60)} |`);
  }
  return lines.join("\n");
}

function writeMarkdown(rowsByAnima, clases, meta, file) {
  const animas = meta.animas;
  const L = [];
  L.push("# Comparativa de balance base — 23 clases · Ánima 1–20");
  L.push("");
  L.push(`**Fecha:** ${meta.fecha}  `);
  L.push(`**Simulador:** \`${meta.simDir}\`  `);
  L.push(`**Salida CSV:** \`${meta.csvName}\`  `);
  L.push(`**Semilla base:** ${meta.semilla} · **Simulaciones por pareja:** ${meta.sims} · **Peleas por clase, Ánima y tier:** ${meta.peleasPorClase}`);
  L.push(`**Ánima simulada:** ${animas[0]}–${animas[animas.length - 1]} (${animas.length} niveles) · **Clases:** ${clases.length} · **Tiers:** ${TIERS.join(" / ")}`);
  L.push("");
  L.push("## 1. Alcance");
  L.push("");
  L.push("- Esta corrida compara las **22 clases canónicas + Tormenta** en una malla de **Ánima 1–20**, sin habilidades, pasivas, rasgos, poderes ni firma de clase.");
  L.push("- **Tormenta** entra con su stat block `OVERRIDE_BALANCE` (200/60/120/12) y su progresión declarada **+8 PS / +5 AG / +2 RC por Ánima**. No se recalcula con `statsFromPts()`.");
  L.push("- Las clases canónicas crecen con los **extras por nivel** del doc 08: `Extra-PS = 2·PS-pt + 2` y `Extra-AG = AG-pt + 2`. La RS permanece constante. El RC-Máx usa `RC-Ánima10` a partir de Ánima 10 (doc 08 §2.2).");
  L.push("- Cada clase pelea contra las otras 22 en round-robin, para cada Ánima y tier. `winrate` = victorias / peleas; los timeouts con ventaja de PS cuentan como victoria y se separan en `timeout_wins`.");
  L.push("- `TTK` se calcula solo sobre peleas con KO. `ttk_medio_todos` incluye los límites como 40 ciclos.");
  L.push("- La malla es determinista para la semilla y `SIMS_PER_PAIR` indicados.");
  L.push("");
  L.push("## 2. Configuración del test");
  L.push("");
  L.push("| Parámetro | Valor |");
  L.push("|---|---|");
  L.push(`| Clases | ${clases.length} (22 canónicas + Tormenta) |`);
  L.push(`| Ánima | ${animas[0]}–${animas[animas.length - 1]} |`);
  L.push("| Build | Sin habilidades, pasivas, rasgos, poderes ni firma |");
  L.push("| Crecimiento canónico | `+Extra-PS` y `+Extra-AG` por Ánima; RS constante; RC-Máx = `RC-Ánima10` desde Ánima 10 |");
  L.push("| Crecimiento Tormenta | `+8 PS`, `+5 AG`, `+2 RC` por Ánima |");
  L.push("| Stats | `statsFromPts(PS-pt, RS-pt, AG-pt, RC-pt)` para las 22 canónicas |");
  L.push("| RS total | Repartida uniformemente entre los 9 tipos de daño (también Tormenta) |");
  L.push("| Atributos | FUE/TEC/AGI/CON/VOL/MEN/CAR/POD = 3 para todos |");
  L.push("| Arma | Perfil único `[3,3,3]`, tipo cortante |");
  L.push("| Tiers de daño | 30 / 45 / 60 por impacto (`valBasico = tier/3`; agravado/crítico = 0) |");
  L.push("| Armadura | `blindaje_10` (+10 a cortante/perforante/contundente) |");
  L.push("| Coste de reacción | 20 AG |");
  L.push("| Coste de Acción Adicional | 20 AG |");
  L.push("| Máx. AA por turno | 2 |");
  L.push("| Carga | Desactivada |");
  L.push("| Límite de combate | 40 ciclos |");
  L.push("| Iniciativa | VOL 3 vs VOL 3, con desempate por seises |");
  L.push("");
  L.push("## 3. Progresión usada");
  L.push("");
  L.push(tablaProgresion(clases));
  L.push("");
  L.push("> ⚠ = `OVERRIDE_BALANCE`. Tormenta se lee de `datos.js` (`base` y `anima.porPunto` / `porNivel.rc`) y se contrasta con el canónico 150/180/150/9 del doc 08 §5. Las columnas `PS @1`, `PS @10` y `PS @20` muestran el efecto acumulado de la progresión.");
  L.push("");
  L.push("## 4. Resultados agregados por Ánima");
  L.push("");
  L.push(tablaResumenAnima(rowsByAnima, animas));
  L.push("");
  L.push("## 5. Rankings en Ánima clave");
  L.push("");
  for (const a of [animas[0], animas[Math.floor((animas.length - 1) / 2)], animas[animas.length - 1]]) {
    if (a == null) continue;
    L.push(`### Ánima ${a}`);
    L.push("");
    for (const tier of TIERS) {
      L.push(`- ${topBottomLine(rowsByAnima[a], tier, 3, a)}`);
    }
    L.push("");
  }
  L.push("## 6. Trayectoria de Tormenta");
  L.push("");
  L.push(tablaTormenta(rowsByAnima, animas));
  L.push("");
  L.push("## 7. Agregado por clase (media de Ánima 1–20)");
  L.push("");
  L.push(tablaAgregadaPorClase(rowsByAnima, animas, clases));
  L.push("");
  L.push("## 8. Lectura rápida");
  L.push("");
  const a0 = animas[0], aN = animas[animas.length - 1];
  const w0 = TIERS.map(t => media(filaClase(rowsByAnima[a0], a0, t).map(r => r.winrate * 100)));
  const wN = TIERS.map(t => media(filaClase(rowsByAnima[aN], aN, t).map(r => r.winrate * 100)));
  const sp0 = TIERS.map(t => spread(filaClase(rowsByAnima[a0], a0, t).map(r => r.winrate * 100)));
  const spN = TIERS.map(t => spread(filaClase(rowsByAnima[aN], aN, t).map(r => r.winrate * 100)));
  L.push(`- El winrate medio del field se mantiene ~50% por construcción del round-robin. Ánima ${a0}: ${w0.map(fmtPct).join(" / ")} (30/45/60). Ánima ${aN}: ${wN.map(fmtPct).join(" / ")}.`);
  L.push(`- La dispersión entre clases ${spN[2] > sp0[2] ? "aumenta" : "cambia"} con la progresión: spread tier 60 ${fmtNum(sp0[2])} pp en Ánima ${a0} → ${fmtNum(spN[2])} pp en Ánima ${aN}. En tier 30: ${fmtNum(sp0[0])} pp → ${fmtNum(spN[0])} pp.`);
  const best0 = filaClase(rowsByAnima[a0], a0, 60)[0];
  const bestN = filaClase(rowsByAnima[aN], aN, 60)[0];
  const worst0 = filaClase(rowsByAnima[a0], a0, 60).slice(-1)[0];
  const worstN = filaClase(rowsByAnima[aN], aN, 60).slice(-1)[0];
  L.push(`- Tier 60, mejor clase: **${best0.clase}** en Ánima ${a0} (${fmtPct(best0.winrate * 100)}) y **${bestN.clase}** en Ánima ${aN} (${fmtPct(bestN.winrate * 100)}).`);
  L.push(`- Tier 60, peor clase: **${worst0.clase}** en Ánima ${a0} (${fmtPct(worst0.winrate * 100)}) y **${worstN.clase}** en Ánima ${aN} (${fmtPct(worstN.winrate * 100)}).`);
  const tEnd = filaClase(rowsByAnima[aN], aN, 60).find(r => r.clase_id === "tormenta");
  const tStart = filaClase(rowsByAnima[a0], a0, 60).find(r => r.clase_id === "tormenta");
  L.push(`- Tormenta (tier 60): ${fmtPct(tStart.winrate * 100)} en Ánima ${a0} → ${fmtPct(tEnd.winrate * 100)} en Ánima ${aN}. Su base 200/60/120/12 y el crecimiento +8/+5/+2 la sitúan ${tEnd.rank <= 5 ? "en el top 5" : `en el puesto ${tEnd.rank}`} al final de la malla.`);
  const corr = (a, tier, keyFn) => {
    const rs = filaClase(rowsByAnima[a], a, tier);
    return pearson(rs.map(keyFn), rs.map(r => r.winrate));
  };
  L.push(`- Correlación (PS+RS) ↔ winrate en tier 60: ${fmtNum(corr(a0, 60, r => r.ps + r.rs), 3)} (Ánima ${a0}), ${fmtNum(corr(aN, 60, r => r.ps + r.rs), 3)} (Ánima ${aN}).`);
  L.push(`- Correlación AG ↔ winrate en tier 60: ${fmtNum(corr(a0, 60, r => r.ag), 3)} (Ánima ${a0}), ${fmtNum(corr(aN, 60, r => r.ag), 3)} (Ánima ${aN}).`);
  const timeoutEnd = TIERS.map(t => {
    const rs = filaClase(rowsByAnima[aN], aN, t);
    const f = rs.reduce((s, r) => s + r.fights, 0);
    const tw = rs.reduce((s, r) => s + r.timeout_wins, 0);
    return f ? tw / f * 100 : 0;
  });
  L.push(`- Victorias por límite de 40 ciclos en Ánima ${aN}: ${timeoutEnd.map(fmtPct).join(" / ")} (30/45/60). Al crecer PS y AG, el tier 30 se vuelve un suelo de daño y muchas peleas se deciden por ventaja de PS.`);
  L.push("- El daño de la tabla es **daño total por pelea**; al subir el tier el daño por golpe sube, pero las peleas duran menos. `dano_medio_golpe` está en el CSV.");
  L.push("- Este test mide **solo el chasis**: cualquier conclusión de clase completa debe complementarse con el test con habilidades y rasgos.");
  L.push("");
  L.push("## 9. Caveats");
  L.push("");
  L.push("- Sin habilidades, sin pasivas, sin rasgos y sin poderes: el motor usa ataque básico + reacciones + AA.");
  L.push("- Atributos fijados a 3: no se testean builds de TEC/AGI/VOL; se aísla el stat block.");
  L.push("- RS total repartida uniformemente: la tabla no define el perfil por tipo. Tormenta también usa reparto uniforme, no su perfil nativo, para que las 23 clases sean comparables.");
  L.push("- `blindaje_10` solo cubre tipos físicos; el arma es cortante, así que el blindaje efectivo es 10. No hay daño elemental.");
  L.push("- La progresión canónica 1–20 usa los extras por nivel del doc 08 porque el sistema no define una curva de PS/AG por Ánima más allá de Ánima 10. Es una extrapolación declarada, no una regla nueva del motor.");
  L.push("- El modo Ánima interno del motor está limitado a 0–10. Para 1–20 las stats se materializan en una clase sintética y se usa la ruta legacy a nivel 1; `motor.js` y `datos.js` no se modifican.");
  L.push("- Los empates cuentan como no-victoria; los timeouts con ventaja de PS se cuentan como victoria y se separan en `timeout_wins`.");
  L.push("- Los resultados son deterministas para la semilla y el número de simulaciones indicados.");
  L.push("");
  L.push("## 10. Reproducir");
  L.push("");
  L.push("```bash");
  L.push(`SOTS_SIM_DIR="${meta.simDir}" SIMS_PER_PAIR=${meta.sims} node ${meta.scriptName}`);
  L.push("```");
  L.push("");
  fs.writeFileSync(file, L.join("\n") + "\n", "utf8");
}

// ── Ejecución ──────────────────────────────────────────────────────────
const clases = clasesCanonicas();
const rowsByAnima = {};
const t0 = Date.now();
for (const tier of TIERS) {
  const inicio = Date.now();
  const porAnima = runTier(tier, clases, SIMS_PER_PAIR, ANIMAS);
  for (const a of ANIMAS) rowsByAnima[a] = (rowsByAnima[a] || []).concat(porAnima[a]);
  const seg = ((Date.now() - inicio) / 1000).toFixed(1);
  console.log(`Tier ${tier}: ${clases.length} clases × ${ANIMAS.length} ánimas × ${SIMS_PER_PAIR} sims/pareja en ${seg}s`);
}

const allRows = [];
for (const a of ANIMAS) {
  const rows = rowsByAnima[a].slice().sort((x, y) =>
    TIERS.indexOf(x.tier_arma) - TIERS.indexOf(y.tier_arma) || x.rank - y.rank);
  allRows.push(...rows);
}
const csvPath = path.join(OUT_DIR, `${OUT_PREFIX}.csv`);
const mdPath = path.join(OUT_DIR, `${OUT_PREFIX}.md`);
writeCSV(allRows, csvPath);

const meta = {
  fecha: new Date().toISOString().slice(0, 10),
  simDir: SIM_DIR,
  csvName: path.basename(csvPath),
  scriptName: path.basename(__filename),
  semilla: SEED_BASE,
  sims: SIMS_PER_PAIR,
  animas: ANIMAS,
  peleasPorClase: (clases.length - 1) * SIMS_PER_PAIR,
};
writeMarkdown(rowsByAnima, clases, meta, mdPath);

console.log("");
console.log(`CSV: ${csvPath}`);
console.log(`MD:  ${mdPath}`);
console.log(`Total: ${allRows.length} filas (${clases.length} clases × ${ANIMAS.length} ánimas × ${TIERS.length} tiers), ${((Date.now() - t0) / 1000).toFixed(1)}s`);
console.log("");
for (const tier of TIERS) {
  const top = filaClase(rowsByAnima[ANIMAS[ANIMAS.length - 1]], ANIMAS[ANIMAS.length - 1], tier)
    .slice(0, 3).map(r => `${r.clase} ${(r.winrate * 100).toFixed(1)}%`).join(" · ");
  console.log(`Tier ${tier} top3 (Ánima ${ANIMAS[ANIMAS.length - 1]}): ${top}`);
}
