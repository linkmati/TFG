#!/usr/bin/env node
// ── BALANCE BASE AP/AS · 22 CLASES · ÁNIMA 1–20 · ARMA ÚNICA 30/45/60 ──
// Extiende balance_base_1_20.js con una economía de acciones explícita:
//
//   · AP (Acción Principal): ataque principal del turno. Gratis, 1/turno.
//   · AS (Acción Secundaria): slot secundario del turno. En este test sin
//     habilidades se materializa como un ataque de coste 20 AG (AA secundaria).
//   · Acción Adicional principal: ataque extra de coste 60 AG.
//   · AA secundaria: ataque extra de coste 20 AG.
//   · Máximo 2 acciones adicionales por turno. Combinaciones según AG:
//       - AG ≥ 60: se compra primero la Adicional principal (60 AG) y, si
//         quedan ≥ 20 AG, también la AA secundaria → 1×60 + 1×20 (2 extras).
//       - 40 ≤ AG < 60: 2×AA secundaria → 2×20 (2 extras, 40 AG).
//       - 20 ≤ AG < 40: 1×AA secundaria → 1×20 (1 extra).
//     La política es determinista y se documenta para que los contadores
//     `aa_principal_60` / `aa_sec_20` del CSV permitan leer qué combinación
//     se usó realmente en cada clase y nivel de Ánima.
//   · Reacciones (las cobra motor.js dentro de resolverAtaque):
//       - 20 AG por intento de defensa (esquivar/desviar/bloquear).
//       - 40 AG adicionales por contraataque (tras desviar/bloquear con éxito).
//     El runner no altera esos costes: solo los contabiliza.
//
// Iniciativa: se usa `iniciativa()` de motor.js, que tira VOL (3 para todos)
// en d6, compara éxitos y desempata por seises, repitiendo hasta 10 veces.
// Se registra qué unidad va primero en cada pelea para medir la ventaja de
// ir primero (`ventaja_primero` = WR cuando va primero − WR cuando va segundo),
// y el CSV conserva ambos winrates y el % de peleas en que la clase va primera.
//
// Resto del experimento:
//   · 21 clases canónicas + Tormenta = 22 clases. Eléctrico se retiró del
//     roster por ser la versión antigua de Tormenta.
//   · Tormenta usa su stat block OVERRIDE_BALANCE 200/60/120/12 y su
//     progresión declarada +8 PS / +5 AG / +2 RC por Ánima.
//   · Clases canónicas: PS/AG crecen con Extra-PS / Extra-AG del doc 08;
//     RS constante; RC-Máx usa RC-Ánima10 desde Ánima 10.
//   · UN arma única con BAS=30, AGR=45, CRIT=60, cortante. Perfil
//     `unidades: [1,1,1]` y reglas valBasico=30 / valAgravado=45 /
//     valCritico=60. `valoresArma()` (motor.js l.202-213) devuelve
//     [30, 45, 60] y `resolverAtaque()` suma los componentes superados
//     (l.1222): básico = 30, agravado = 30+45 = 75, crítico = 135 bruto
//     antes de armadura. No son tres tiers separados.
//   · Misma armadura `blindaje_10` (+10 a físicos; el arma es cortante).
//   · Sin habilidades, pasivas, rasgos, poderes ni firma.
//   · Atributos neutrales fijos a 3 para todas las clases.
//   · RS total repartida uniformemente entre los 9 tipos de daño.
//   · Round-robin: cada clase pelea contra las otras 21, N simulaciones por
//     pareja y Ánima. Winrate = victorias / peleas (incluye victoria
//     por PS al llegar al límite de 40 ciclos). TTK solo sobre peleas con KO.
//
// No modifica datos.js ni motor.js: solo los carga con vm.runInThisContext.
// Las stats por Ánima se materializan en `clase.base` de una clase sintética
// y se entra por la ruta legacy del motor (nivel 1), evitando el tope interno
// de Ánima 0–10 del modo ánima.
//
// Uso:
//   node balance_base_1_20_AP_AS.js
//   SIMS_PER_PAIR=40 node balance_base_1_20_AP_AS.js
//   ANIMA_MIN=1 ANIMA_MAX=20 node balance_base_1_20_AP_AS.js
//   SOTS_SIM_DIR=/ruta/al/simulador node balance_base_1_20_AP_AS.js

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SIM_DIR = process.env.SOTS_SIM_DIR ||
  "/Users/matiasbay/Documents/Obsidian/sots-dev/simulador";
const OUT_DIR = process.env.OUT_DIR || __dirname;
const SIMS_PER_PAIR = Math.max(1, Number(process.env.SIMS_PER_PAIR || 100));
const SEED_BASE = 20261112;

// Economía de acciones AP/AS (AG).
const COSTE_REACCION = 20;        // intento de defensa reactiva
const COSTE_CONTRAATAQUE = 40;    // contraataque tras desviar/bloquear
const COSTE_AA_PRINCIPAL = 60;    // Acción Adicional principal
const COSTE_AA_SECUNDARIA = 20;   // AA secundaria
const MAX_AA_TURNO = 2;           // tope de acciones adicionales por turno

const MAX_CICLOS = 40;
const ARMA_ID = "arma_base_test";
const ARMADURA_ID = "blindaje_10";

// Arma única 30/45/60: BAS, AGR y CRIT, no tres tiers separados.
const ARMA_BAS = 30;
const ARMA_AGR = 45;
const ARMA_CRIT = 60;
const ARMA_ETIQUETA = `${ARMA_BAS}/${ARMA_AGR}/${ARMA_CRIT}`;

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
const OUT_PREFIX = process.env.OUT_PREFIX || "balance_base_1_20_AP_AS";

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
if (typeof iniciativa !== "function" || typeof resolverAtaque !== "function") {
  throw new Error("motor.js no expone iniciativa()/resolverAtaque()");
}

// Arma única del test. Se inyecta solo en memoria; datos.js no se toca.
// unidades [1,1,1] × valBasico/valAgravado/valCritico = [30, 45, 60].
ARMAS.push({
  id: ARMA_ID,
  nombre: `Arma base test (BAS ${ARMA_BAS} / AGR ${ARMA_AGR} / CRIT ${ARMA_CRIT})`,
  unidades: [1, 1, 1],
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
  // (clase.base) y se conserva su progresión declarada +8 PS / +5 AG / +2 RC.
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
    rcMax: a >= 10 ? s.rcAnima10 : s.rcMax,
    rcAnima10: s.rcAnima10,
    rcPasivo: s.rcPasivo,
    extraPs: s.extraPs,
    extraAg: s.extraAg,
  };
}

function claseSintetica(c, st) {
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
    // Stats del Ánima ya materializadas: sin `anima`, el motor usa la ruta
    // legacy y no aplica su tope 0–10 ni vuelve a crecer.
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

function reglasTest() {
  const r = JSON.parse(JSON.stringify(REGLAS_DEF));
  // Arma única 30/45/60. `valoresArma()` multiplica unidades [1,1,1] por
  // estos valores y devuelve [30, 45, 60]. `resolverAtaque()` suma los
  // componentes superados: básico 30, agravado 75, crítico 135 bruto.
  r.valBasico = ARMA_BAS;
  r.valAgravado = ARMA_AGR;
  r.valCritico = ARMA_CRIT;
  // Reacciones y contraataques: costes explícitos del experimento.
  r.agPorDefensa = COSTE_REACCION;
  r.permitirContraataque = true;
  r.costeContraataque = COSTE_CONTRAATAQUE;
  // Economía AP/AS: el runner paga las acciones adicionales; estos campos
  // quedan documentados para trazabilidad y por si el motor los consulta.
  r.costeAAPrincipal = COSTE_AA_PRINCIPAL;
  r.costeAASecundaria = COSTE_AA_SECUNDARIA;
  r.maxAATurno = MAX_AA_TURNO;
  r.costeASextra = COSTE_AA_SECUNDARIA; // compatibilidad con turnoIA del motor
  r.asPorTurno = MAX_AA_TURNO;
  r.defensaGratisEnTurnoPropio = false;
  r.maxCiclosAuto = MAX_CICLOS;
  r.rcPorDanoActivo = true;
  return r;
}

function contarTier(u, r) {
  if (!r || !r.tier) return;
  const k = "tier_" + r.tier;
  u.est.stats[k] = (u.est.stats[k] || 0) + 1;
}

function asegurarStats(u) {
  const s = u.est.stats;
  s.ap = s.ap || 0;
  s.aa = s.aa || 0;
  s.aa_principal_60 = s.aa_principal_60 || 0;
  s.aa_sec_20 = s.aa_sec_20 || 0;
  s.turnos = s.turnos || 0;
  s.contraataques = s.contraataques || 0;
}

// Modos de defensa que se alternan para ejercitar todo el sistema de
// reacciones. Con atributos neutrales (AGI = TEC = FUE = 3) los tres pools
// son idénticos, así que la probabilidad base de impacto no cambia; pero
// "desviar"/"bloquear" habilitan el contraataque de 40 AG y el drenaje de
// desvío, que de otro modo nunca se probarían (el motor desempata a esquivar).
const MODOS_DEFENSA = ["auto", "desviar", "bloquear"];

// Un ataque AP o adicional. Contabiliza tiers, contraataques del defensor
// y el AG que motor.js ya descuenta por reacción/contraataque.
function atacar(u, foe, reglas, log, ciclo, idx, etiqueta) {
  const arma = ARMAS.find(a => a.id === u.pj.armaId) || ARMAS[0];
  // Alternancia determinista por ataques recibidos (no consume RNG).
  const nRecibidos = foe.est.stats.ataquesRecibidos || 0;
  const opts = {
    defensa: MODOS_DEFENSA[nRecibidos % MODOS_DEFENSA.length],
    cargado: false,
    aplicaEE: null,
    tipoDano: arma.tipo,
    distancia: arma.cac ? 0 : Math.round(arma.rango * 6),
  };
  const r = resolverAtaque(u, foe, opts, reglas, `${ciclo}.${idx}.${etiqueta}`);
  contarTier(u, r);
  // `res.contraataque` lo produce el defensor que desvía/bloquea y paga 40 AG.
  if (r && r.contraataque) foe.est.stats.contraataques++;
  log.push(...(r.log || []));
  return r;
}

// Paga una acción adicional y ejecuta el ataque extra correspondiente.
function accionAdicional(u, foe, reglas, log, ciclo, idx, coste, tipo, n) {
  u.est.ag -= coste;
  u.est.stats.agGastado += coste;
  u.est.stats.aa++;
  if (tipo === "principal") u.est.stats.aa_principal_60++;
  else u.est.stats.aa_sec_20++;
  const nombre = tipo === "principal" ? "Adicional principal" : "AA secundaria";
  log.push(`→ ${nombre} ${n} (−${coste} AG):`);
  return atacar(u, foe, reglas, log, ciclo, idx, `aa_${tipo}${n}`);
}

// Economía AP/AS del turno sin habilidades:
//   1) AP gratis.
//   2) Hasta MAX_AA_TURNO acciones adicionales, eligiendo combinación según AG:
//      · AG ≥ 60 → Adicional principal 60; si quedan ≥ 20, AA secundaria 20.
//      · 40 ≤ AG < 60 → 2 × AA secundaria (20+20).
//      · 20 ≤ AG < 40 → 1 × AA secundaria.
//   El gasto se hace antes de cada ataque, igual que en los runners previos.
function turnoAPAS(u, foe, reglas, log, ciclo, idx) {
  if (u.est.caido || foe.est.caido) return;
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido) return;
  asegurarStats(u);
  u.est.stats.turnos++;
  if (u.est.expuesto) {
    log.push(`${u.pj.nombre} está expuesto y no puede actuar`);
    return;
  }

  // AP: Acción Principal, gratis.
  if (!u.est.acciones.ap) return;
  u.est.acciones.ap = false;
  u.est.stats.ap++;
  log.push(`AP de ${u.pj.nombre}:`);
  atacar(u, foe, reglas, log, ciclo, idx, "ap");

  // Acciones adicionales.
  let extras = 0;
  const vivo = () => !u.est.caido && !foe.est.caido && extras < MAX_AA_TURNO;

  if (vivo() && u.est.ag >= COSTE_AA_PRINCIPAL) {
    accionAdicional(u, foe, reglas, log, ciclo, idx, COSTE_AA_PRINCIPAL, "principal", ++extras);
    if (vivo() && u.est.ag >= COSTE_AA_SECUNDARIA) {
      // La AA secundaria usa el slot AS del turno.
      u.est.acciones.as = false;
      accionAdicional(u, foe, reglas, log, ciclo, idx, COSTE_AA_SECUNDARIA, "secundaria", ++extras);
    }
    return;
  }

  if (vivo() && u.est.ag >= COSTE_AA_SECUNDARIA) {
    const n = Math.min(MAX_AA_TURNO - extras, Math.floor(u.est.ag / COSTE_AA_SECUNDARIA));
    for (let i = 0; i < n && vivo(); i++) {
      u.est.acciones.as = false;
      accionAdicional(u, foe, reglas, log, ciclo, idx, COSTE_AA_SECUNDARIA, "secundaria", ++extras);
    }
  }
}

// Iniciativa: delega en motor.js (VOL en d6 + desempate por seises, hasta 10
// repeticiones) y devuelve el orden y quién va primero. Con VOL 3 para todos,
// el resultado es una tirada aleatoria por pelea, reproducible por semilla.
function fight(uA, uB, reglas, log) {
  const orden = iniciativa(uA, uB, reglas);
  const first = orden[0];
  log.push(`Iniciativa: ${first.pj.nombre} va primero (VOL ${first.pj.atrs.VOL || 0})`);
  let ciclo = 0;
  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    for (let i = 0; i < 2; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;
      turnoAPAS(u, foe, reglas, log, ciclo, i);
    }
  }
  let ganador = null, empate = false;
  if (uA.est.caido && uB.est.caido) empate = true;
  else if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;
  const limite = ciclo >= reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido;
  return {
    ganador, empate, ciclo, limite, first,
    firstWon: ganador != null && ganador === first,
  };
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

function runTest(clases, sims, animas) {
  const reglas = reglasTest();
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
        aaPrincipal60: 0, aaSec20: 0, defensas: 0, contraataques: 0,
        psRestante: 0,
        wentFirst: 0, winsFirst: 0, wentSecond: 0, winsSecond: 0,
        tier_basico: 0, tier_agravado: 0, tier_critico: 0, tier_fallo: 0,
        cyclesList: [],
      };
      const ac = porClase.get(c.id);
      for (const o of clases) {
        if (o.id === c.id) continue;
        const ao = porClase.get(o.id);
        for (let s = 0; s < sims; s++) {
          semilla(hashSeed(SEED_BASE, a, c.id, o.id, s));
          const uA = crearUnidad(makePJ(c, ac.st, a, ac.synthetic), reglas);
          const uB = crearUnidad(makePJ(o, ao.st, a, ao.synthetic), reglas);
          asegurarStats(uA);
          asegurarStats(uB);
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
          // Iniciativa: desde la perspectiva de la clase c.
          if (r.first === uA) {
            agg.wentFirst++;
            if (r.ganador === uA) agg.winsFirst++;
          } else {
            agg.wentSecond++;
            if (r.ganador === uA) agg.winsSecond++;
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
          agg.aa += uA.est.stats.aa;
          agg.aaPrincipal60 += uA.est.stats.aa_principal_60;
          agg.aaSec20 += uA.est.stats.aa_sec_20;
          agg.turnos += uA.est.stats.turnos;
          agg.defensas += uA.est.stats.defensasIntentadas;
          agg.contraataques += uA.est.stats.contraataques;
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
      const wrFirst = agg.wentFirst ? agg.winsFirst / agg.wentFirst : 0;
      const wrSecond = agg.wentSecond ? agg.winsSecond / agg.wentSecond : 0;
      const st = ac.st;
      rows.push({
        anima: a,
        clase: c.nombre,
        clase_id: c.id,
        arma: ARMA_ETIQUETA,
        arma_bas: ARMA_BAS,
        arma_agr: ARMA_AGR,
        arma_crit: ARMA_CRIT,
        bruto_basico: ARMA_BAS,
        bruto_agravado: ARMA_BAS + ARMA_AGR,
        bruto_critico: ARMA_BAS + ARMA_AGR + ARMA_CRIT,
        winrate: +winrate.toFixed(4),
        winrate_pct: +(winrate * 100).toFixed(2),
        ventaja_primero: +((wrFirst - wrSecond) * 100).toFixed(2),
        ag_medio: +(fights ? agg.agGastado / fights : 0).toFixed(2),
        aa_principal_60: +(fights ? agg.aaPrincipal60 / fights : 0).toFixed(3),
        aa_sec_20: +(fights ? agg.aaSec20 / fights : 0).toFixed(3),
        reacciones: +(fights ? agg.defensas / fights : 0).toFixed(3),
        rank: 0,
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
        fights,
        wins: agg.wins,
        losses: agg.losses,
        draws: agg.draws,
        ko_wins: agg.koWins,
        timeout_wins: agg.timeoutWins,
        ko_winrate: +koWinrate.toFixed(4),
        went_first: agg.wentFirst,
        wins_first: agg.winsFirst,
        went_second: agg.wentSecond,
        wins_second: agg.winsSecond,
        winrate_primero: +(wrFirst * 100).toFixed(2),
        winrate_segundo: +(wrSecond * 100).toFixed(2),
        pct_primero: +(fights ? agg.wentFirst / fights * 100 : 0).toFixed(2),
        dano_medio: +(fights ? agg.dano / fights : 0).toFixed(2),
        dano_medio_golpe: +(agg.impactos ? agg.dano / agg.impactos : 0).toFixed(2),
        dano_recibido_medio: +(fights ? agg.danoRecibido / fights : 0).toFixed(2),
        ttk_medio: +(agg.decisive ? agg.decisiveCycles / agg.decisive : 0).toFixed(2),
        ttk_medio_todos: +(fights ? agg.cycles / fights : 0).toFixed(2),
        ttk_mediano: mediana(agg.cyclesList),
        ps_restante_pct: +(fights ? agg.psRestante / fights : 0).toFixed(2),
        ag_gastado_medio: +(fights ? agg.agGastado / fights : 0).toFixed(2),
        ag_por_turno: +(agg.turnos ? agg.agGastado / agg.turnos : 0).toFixed(3),
        aa_totales_medio: +(fights ? agg.aa / fights : 0).toFixed(3),
        aa_por_turno: +(agg.turnos ? agg.aa / agg.turnos : 0).toFixed(3),
        aa_principal_60_por_turno: +(agg.turnos ? agg.aaPrincipal60 / agg.turnos : 0).toFixed(3),
        aa_sec_20_por_turno: +(agg.turnos ? agg.aaSec20 / agg.turnos : 0).toFixed(3),
        reacciones_por_turno: +(agg.turnos ? agg.defensas / agg.turnos : 0).toFixed(3),
        contraataques_medio: +(fights ? agg.contraataques / fights : 0).toFixed(3),
        ag_reacciones_medio: +(fights
          ? (agg.defensas * COSTE_REACCION + agg.contraataques * COSTE_CONTRAATAQUE) / fights
          : 0).toFixed(2),
        defensas_medio: +(fights ? agg.defensas / fights : 0).toFixed(3),
        impactos_medio: +(fights ? agg.impactos / fights : 0).toFixed(2),
        pct_basico: +(ataques ? agg.tier_basico / ataques * 100 : 0).toFixed(2),
        pct_agravado: +(ataques ? agg.tier_agravado / ataques * 100 : 0).toFixed(2),
        pct_critico: +(ataques ? agg.tier_critico / ataques * 100 : 0).toFixed(2),
        pct_fallo: +(ataques ? agg.tier_fallo / ataques * 100 : 0).toFixed(2),
        coste_reaccion_ag: COSTE_REACCION,
        coste_contraataque_ag: COSTE_CONTRAATAQUE,
        coste_aa_principal_ag: COSTE_AA_PRINCIPAL,
        coste_aa_secundaria_ag: COSTE_AA_SECUNDARIA,
        max_aa_turno: MAX_AA_TURNO,
        armadura_id: ARMADURA_ID,
        modelo_dano: "arma_unica_bruto_acumulado_BAS_AGR_CRIT",
        modelo_reaccion: "alterna_auto_desviar_bloquear",
        build: `anima${a}_sin_habilidades_AP_AS_arma_${ARMA_ETIQUETA}`,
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
  "anima", "clase", "arma", "arma_bas", "arma_agr", "arma_crit",
  "bruto_basico", "bruto_agravado", "bruto_critico",
  "winrate", "ventaja_primero", "ag_medio",
  "aa_principal_60", "aa_sec_20", "reacciones",
  "clase_id", "rank", "arquetipo", "override",
  "ps", "rs", "ag", "rc_max", "rc_anima10", "rc_pasivo", "extra_ps", "extra_ag",
  "fights", "wins", "losses", "draws", "ko_wins", "timeout_wins",
  "winrate_pct", "ko_winrate",
  "went_first", "wins_first", "went_second", "wins_second",
  "winrate_primero", "winrate_segundo", "pct_primero",
  "dano_medio", "dano_medio_golpe", "dano_recibido_medio",
  "ttk_medio", "ttk_medio_todos", "ttk_mediano", "ps_restante_pct",
  "ag_gastado_medio", "ag_por_turno", "ag_reacciones_medio",
  "aa_totales_medio", "aa_por_turno", "aa_principal_60_por_turno", "aa_sec_20_por_turno",
  "defensas_medio", "reacciones_por_turno", "contraataques_medio", "impactos_medio",
  "pct_basico", "pct_agravado", "pct_critico", "pct_fallo",
  "coste_reaccion_ag", "coste_contraataque_ag",
  "coste_aa_principal_ag", "coste_aa_secundaria_ag", "max_aa_turno",
  "build", "armadura_id", "modelo_dano", "modelo_reaccion", "n_sims_por_par",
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
function sum(rows, key) { return rows.reduce((s, r) => s + (r[key] || 0), 0); }

// Ventaja del primer jugador a nivel de field para un conjunto de filas.
// Cada pelea aparece una vez como "voy primero" y otra como "voy segundo"
// (roles invertidos), así que la suma de went_first = total de peleas.
function ventajaField(rows) {
  const wf = sum(rows, "went_first");
  const ws = sum(rows, "went_second");
  const winF = sum(rows, "wins_first");
  const winS = sum(rows, "wins_second");
  const wrF = wf ? winF / wf * 100 : 0;
  const wrS = ws ? winS / ws * 100 : 0;
  return {
    fights: wf + ws,
    wrPrimero: wrF,
    wrSegundo: wrS,
    ventaja: wrF - wrS,
    pctPrimero: wf ? wf / (wf + ws) * 100 : 0,
  };
}

function tablaEconomia() {
  return [
    "| Concepto | Regla implementada |",
    "|---|---|",
    "| AP · Acción Principal | Ataque principal del turno. Gratis, 1/turno. |",
    "| AS · Acción Secundaria | Slot secundario del turno. En este test sin habilidades se materializa como ataque de 20 AG (AA secundaria). |",
    "| Acción Adicional principal | Ataque extra de 60 AG. No consume el slot AS. |",
    "| AA secundaria | Ataque extra de 20 AG. Consume el slot AS. |",
    "| Tope de acciones adicionales | 2/turno. Con AG ≥ 60: 1×60 + 1×20 si quedan ≥ 20 AG. Con 40 ≤ AG < 60: 2×20. Con 20 ≤ AG < 40: 1×20. |",
    "| Reacción | 20 AG por intento de defensa (esquivar/desviar/bloquear). Lo cobra `resolverAtaque()` de motor.js. |",
    "| Contraataque | 40 AG tras desviar/bloquear con éxito. Lo cobra `resolverAtaque()` de motor.js. |",
    "| Modos de reacción en el test | El defensor alterna auto (esquivar), desviar y bloquear según los ataques recibidos. Con AGI = TEC = FUE = 3 los pools son idénticos; la alternancia no cambia la probabilidad base de impacto, pero permite observar contraataques (40 AG) y drenaje de desvío. |",
  ].join("\n");
}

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
  const lines = [
    "| Ánima | WR medio | Spread clases (pp) | WR 1º (field) | WR 2º (field) | Ventaja 1º (pp) |",
    "|---:|---:|---:|---:|---:|---:|",
  ];
  for (const a of animas) {
    const rows = rowsByAnima[a];
    const w = media(rows.map(r => r.winrate * 100));
    const v = ventajaField(rows);
    lines.push(`| ${a} | ${fmtPct(w)} | ${fmtNum(spread(rows.map(r => r.winrate * 100)))} | ${fmtPct(v.wrPrimero)} | ${fmtPct(v.wrSegundo)} | ${v.ventaja >= 0 ? "+" : ""}${fmtNum(v.ventaja)} |`);
  }
  return lines.join("\n");
}

function tablaEconomiaPorAnima(rowsByAnima, animas) {
  const lines = [
    "| Ánima | AG medio | AA 60/pelea | AA 20/pelea | Reacciones/pelea | Contraataques/pelea | AG reacciones/pelea |",
    "|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const a of animas) {
    const rs = rowsByAnima[a];
    const m = k => media(rs.map(r => r[k]));
    lines.push(`| ${a} | ${fmtNum(m("ag_medio"))} | ${fmtNum(m("aa_principal_60"), 3)} | ${fmtNum(m("aa_sec_20"), 3)} | ${fmtNum(m("reacciones"), 3)} | ${fmtNum(m("contraataques_medio"), 3)} | ${fmtNum(m("ag_reacciones_medio"))} |`);
  }
  return lines.join("\n");
}

function tablaTormenta(rowsByAnima, animas) {
  const lines = [
    "| Ánima | PS | AG | RC | WR | AA 60/pelea | AA 20/pelea | Reacciones/pelea | Ventaja 1º (pp) |",
    "|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const a of animas) {
    const r = rowsByAnima[a].find(x => x.clase_id === "tormenta");
    lines.push(`| ${a} | ${r.ps} | ${r.ag} | ${r.rc_max} | ${fmtPct(r.winrate * 100)} | ${fmtNum(r.aa_principal_60, 3)} | ${fmtNum(r.aa_sec_20, 3)} | ${fmtNum(r.reacciones, 3)} | ${r.ventaja_primero >= 0 ? "+" : ""}${fmtNum(r.ventaja_primero)} |`);
  }
  return lines.join("\n");
}

function tablaAgregadaPorClase(rowsByAnima, animas, clases) {
  const lines = [
    "| Clase | WR medio | ΔWR (1→20) | AG medio | AA 60/pelea | AA 20/pelea | Reacciones/pelea | Ventaja 1º (pp) |",
    "|---|---:|---:|---:|---:|---:|---:|---:|",
  ];
  const tmp = [];
  for (const c of clases) {
    const pick = animas.map(a =>
      rowsByAnima[a].find(r => r.clase_id === c.id));
    const vals = pick.map(r => r.winrate * 100);
    tmp.push({
      c,
      wr: media(vals),
      d: vals[vals.length - 1] - vals[0],
      ag: media(pick.map(r => r.ag_medio)),
      aa60: media(pick.map(r => r.aa_principal_60)),
      aa20: media(pick.map(r => r.aa_sec_20)),
      reac: media(pick.map(r => r.reacciones)),
      ventaja: media(pick.map(r => r.ventaja_primero)),
    });
  }
  tmp.sort((x, y) => y.wr - x.wr || x.c.nombre.localeCompare(y.c.nombre, "es"));
  for (const x of tmp) {
    lines.push(`| ${x.c.nombre}${x.c.override ? " ⚠" : ""} | ${fmtPct(x.wr)} | ${x.d >= 0 ? "+" : ""}${fmtNum(x.d)} | ${fmtNum(x.ag)} | ${fmtNum(x.aa60, 3)} | ${fmtNum(x.aa20, 3)} | ${fmtNum(x.reac, 3)} | ${x.ventaja >= 0 ? "+" : ""}${fmtNum(x.ventaja)} |`);
  }
  return lines.join("\n");
}

function topBottomLine(rows, n = 3) {
  const rs = rows.filter(r => r.winrate != null).sort((x, y) => y.winrate - x.winrate);
  const top = rs.slice(0, n).map((r, i) => `${i + 1}. ${r.clase} ${fmtPct(r.winrate * 100)}`).join(" · ");
  const bottom = rs.slice(-n).reverse().map((r, i) => `${rs.length - i}. ${r.clase} ${fmtPct(r.winrate * 100)}`).join(" · ");
  return `↑ ${top} | ↓ ${bottom}`;
}

function writeMarkdown(rowsByAnima, clases, meta, file) {
  const animas = meta.animas;
  const a0 = animas[0], aN = animas[animas.length - 1];
  const L = [];
  L.push("# Comparativa de balance base AP/AS — 22 clases · Ánima 1–20 · arma única 30/45/60");
  L.push("");
  L.push(`**Fecha:** ${meta.fecha}  `);
  L.push(`**Simulador:** \`${meta.simDir}\`  `);
  L.push(`**Salida CSV:** \`${meta.csvName}\`  `);
  L.push(`**Semilla base:** ${meta.semilla} · **Simulaciones por pareja:** ${meta.sims} · **Peleas por clase y Ánima:** ${meta.peleasPorClase}`);
  L.push(`**Ánima simulada:** ${a0}–${aN} (${animas.length} niveles) · **Clases:** ${clases.length} (21 canónicas + Tormenta) · **Arma:** única BAS ${ARMA_BAS} / AGR ${ARMA_AGR} / CRIT ${ARMA_CRIT}`);
  L.push("");
  L.push("## 1. Arma única 30/45/60");
  L.push("");
  L.push("El arma del test **no se divide en tres tiers**: es una sola arma con tres componentes de daño. `valoresArma()` en `motor.js` (l.202-213) multiplica las unidades del arma por `valBasico`, `valAgravado` y `valCritico`, y `resolverAtaque()` (l.1222) suma los componentes cuyo umbral de éxitos se supera:");
  L.push("");
  L.push("| Componente | Valor | Bruto acumulado antes de armadura |");
  L.push("|---|---:|---:|");
  L.push(`| Básico (BAS) | ${ARMA_BAS} | ${ARMA_BAS} |`);
  L.push(`| Agravado (AGR) | ${ARMA_AGR} | ${ARMA_BAS + ARMA_AGR} (BAS + AGR) |`);
  L.push(`| Crítico (CRIT) | ${ARMA_CRIT} | ${ARMA_BAS + ARMA_AGR + ARMA_CRIT} (BAS + AGR + CRIT) |`);
  L.push("");
  L.push("Implementación: `ARMAS` recibe en memoria `unidades: [1,1,1]` y las reglas del test fijan `valBasico = 30`, `valAgravado = 45`, `valCritico = 60`, de modo que `valoresArma()` devuelve exactamente `[30, 45, 60]`. No se toca `datos.js` ni `motor.js`.");
  L.push("");
  L.push("## 2. Economía de acciones AP/AS");
  L.push("");
  L.push("Esta corrida separa explícitamente **Acción Principal (AP)** y **Acción Secundaria (AS)**, y añade acciones adicionales con coste en AG:");
  L.push("");
  L.push(tablaEconomia());
  L.push("");
  L.push("La política de compra es determinista: con AG suficiente se compra primero la Adicional principal (60) y después la AA secundaria (20); con AG medio se compran dos AA secundarias (2×20); con AG bajo, una sola AA secundaria. Los contadores `aa_principal_60` y `aa_sec_20` del CSV registran cuántas de cada tipo se ejecutan por pelea, y `reacciones` cuenta los intentos de defensa que pagan 20 AG (incluidos los que fallan). Los contraataques se contabilizan aparte y pagan 40 AG.")
  L.push("");
  L.push("Para que el contraataque de 40 AG sea observable, el defensor alterna los tres modos de reacción (`auto` → esquivar, `desviar`, `bloquear`) según el número de ataques recibidos. Como todos los atributos valen 3, los pools defensivos son idénticos y la alternancia no altera la probabilidad base de impacto; solo activa los efectos propios de desviar (drenaje de AG) y bloquear/desviar (contraataque). Sin esta alternancia, el desempate interno del motor elegiría siempre esquivar y los contraataques serían 0.")
  L.push("");
  L.push("## 3. Iniciativa aleatoria y ventaja de ir primero");
  L.push("");
  L.push("- En cada pelea se llama a `iniciativa()` de `motor.js`: tirada de **VOL (3) en d6**, comparación de éxitos y **desempate por seises**, repitiendo hasta 10 veces si persiste el empate.");
  L.push("- El orden se sortea de nuevo en cada simulación (semilla derivada de Ánima, pareja e índice), no una vez por pareja.");
  L.push("- Para cada clase se registra si su unidad fue primera (`went_first`) y si ganó en ese caso (`wins_first`), y lo mismo cuando fue segunda (`went_second` / `wins_second`).");
  L.push("- `ventaja_primero` = `winrate_primero` − `winrate_segundo`, en puntos porcentuales. Un valor positivo indica que a esa clase le conviene ir primero; el agregado del field se obtiene sumando `wins_first / went_first` sobre todas las filas.");
  L.push("");
  L.push("## 4. Configuración del test");
  L.push("");
  L.push("| Parámetro | Valor |");
  L.push("|---|---|");
  L.push(`| Clases | ${clases.length} (21 canónicas + Tormenta) |`);
  L.push(`| Ánima | ${a0}–${aN} |`);
  L.push("| Build | Sin habilidades, pasivas, rasgos, poderes ni firma |");
  L.push("| Crecimiento canónico | `+Extra-PS` y `+Extra-AG` por Ánima; RS constante; RC-Máx = `RC-Ánima10` desde Ánima 10 |");
  L.push("| Crecimiento Tormenta | `+8 PS`, `+5 AG`, `+2 RC` por Ánima |");
  L.push("| Stats | `statsFromPts(PS-pt, RS-pt, AG-pt, RC-pt)` para las 21 canónicas |");
  L.push("| RS total | Repartida uniformemente entre los 9 tipos de daño (también Tormenta) |");
  L.push("| Atributos | FUE/TEC/AGI/CON/VOL/MEN/CAR/POD = 3 para todos |");
  L.push(`| Arma | Única BAS ${ARMA_BAS} / AGR ${ARMA_AGR} / CRIT ${ARMA_CRIT}, perfil \`[1,1,1]\`, tipo cortante |`);
  L.push(`| Daño bruto | Básico ${ARMA_BAS}; agravado ${ARMA_BAS + ARMA_AGR}; crítico ${ARMA_BAS + ARMA_AGR + ARMA_CRIT} (suma acumulada BAS+AGR+CRIT, antes de armadura) |`);
  L.push("| Armadura | `blindaje_10` (+10 a cortante/perforante/contundente) |");
  L.push("| Reacción | 20 AG por intento de defensa |");
  L.push("| Contraataque | 40 AG |");
  L.push("| Acción Adicional principal | 60 AG |");
  L.push("| AA secundaria | 20 AG |");
  L.push("| Máx. acciones adicionales | 2 por turno |");
  L.push("| Carga | Desactivada |");
  L.push("| Límite de combate | 40 ciclos |");
  L.push("| Iniciativa | VOL 3 en d6, desempate por seises |");
  L.push("");
  L.push("## 5. Progresión usada");
  L.push("");
  L.push(tablaProgresion(clases));
  L.push("");
  L.push("> ⚠ = `OVERRIDE_BALANCE`. Tormenta se lee de `datos.js` (`base` y `anima.porPunto` / `porNivel.rc`). Las columnas `PS @1`, `PS @10` y `PS @20` muestran el efecto acumulado de la progresión.");
  L.push("");
  L.push("## 6. Resultados por Ánima");
  L.push("");
  L.push("### 6.1 Winrate medio, spread y ventaja de ir primero");
  L.push("");
  L.push(tablaResumenAnima(rowsByAnima, animas));
  L.push("");
  L.push("### 6.2 Economía de acciones");
  L.push("");
  L.push(tablaEconomiaPorAnima(rowsByAnima, animas));
  L.push("");
  L.push("## 7. Rankings en Ánima clave");
  L.push("");
  const animasClave = [a0, Math.round((a0 + aN) / 2), aN].filter((v, i, arr) => arr.indexOf(v) === i);
  for (const a of animasClave) {
    L.push(`### Ánima ${a}`);
    L.push("");
    L.push(`- ${topBottomLine(rowsByAnima[a], 3)}`);
    L.push("");
  }
  L.push("## 8. Trayectoria de Tormenta");
  L.push("");
  L.push(tablaTormenta(rowsByAnima, animas));
  L.push("");
  L.push("## 9. Agregado por clase (media de Ánima 1–20)");
  L.push("");
  L.push(tablaAgregadaPorClase(rowsByAnima, animas, clases));
  L.push("");
  L.push("## 10. Diccionario de columnas del CSV");
  L.push("");
  L.push("| Columna | Significado |");
  L.push("|---|---|");
  L.push("| `anima` | Nivel de Ánima (1–20). |");
  L.push("| `clase` | Nombre de la clase. |");
  L.push(`| \`arma\` / \`arma_bas\` / \`arma_agr\` / \`arma_crit\` | Arma única del test: etiqueta \`${ARMA_ETIQUETA}\` y sus componentes BAS/AGR/CRIT. |`);
  L.push(`| \`bruto_basico\` / \`bruto_agravado\` / \`bruto_critico\` | Daño bruto antes de armadura si el impacto supera solo BAS (${ARMA_BAS}), BAS+AGR (${ARMA_BAS + ARMA_AGR}) o BAS+AGR+CRIT (${ARMA_BAS + ARMA_AGR + ARMA_CRIT}). |`);
  L.push("| `winrate` | Victorias / peleas (0–1). Incluye victorias por PS al límite de 40 ciclos. |");
  L.push("| `ventaja_primero` | (WR cuando va primero − WR cuando va segundo) × 100, en pp. |");
  L.push("| `ag_medio` | AG total gastado por pelea (reacciones + contraataques + acciones adicionales + drenajes de desvío). |");
  L.push("| `aa_principal_60` | Acciones Adicionales principales (60 AG) ejecutadas por pelea. |");
  L.push("| `aa_sec_20` | AA secundarias (20 AG) ejecutadas por pelea. |");
  L.push("| `reacciones` | Intentos de defensa reactiva por pelea (cada uno paga 20 AG). |");
  L.push("| `winrate_primero` / `winrate_segundo` | WR (%) de la clase cuando va primera / segunda. |");
  L.push("| `pct_primero` | % de peleas en que la clase va primera. |");
  L.push("| `ag_reacciones_medio` | AG atribuible a reacciones y contraataques por pelea (20×defensas + 40×contraataques). |");
  L.push("| `contraataques_medio` | Contraataques ejecutados por pelea. |");
  L.push("| `aa_principal_60_por_turno` / `aa_sec_20_por_turno` | Las mismas acciones, normalizadas por turno. |");
  L.push("| `reacciones_por_turno` | Reacciones por turno. |");
  L.push("| `dano_medio`, `ttk_medio`, `ps_restante_pct`, `pct_*` | Métricas de daño, tiempo a KO y mezcla de calidades de impacto (básico/agravado/crítico/fallo). |");
  L.push("| `modelo_reaccion` | Alternancia de modos defensivos usada para ejercitar contraataque (40 AG) y drenaje de desvío. |");
  L.push("| `build`, `armadura_id`, `modelo_dano`, `n_sims_por_par` | Metadatos de la corrida. |");
  L.push("");
  L.push("## 11. Lectura rápida");
  L.push("");
  const w0 = media(rowsByAnima[a0].map(r => r.winrate * 100));
  const wN = media(rowsByAnima[aN].map(r => r.winrate * 100));
  const sp0 = spread(rowsByAnima[a0].map(r => r.winrate * 100));
  const spN = spread(rowsByAnima[aN].map(r => r.winrate * 100));
  L.push(`- El winrate medio del field se mantiene ~50% por construcción. Ánima ${a0}: ${fmtPct(w0)}; Ánima ${aN}: ${fmtPct(wN)}.`);
  L.push(`- Spread entre clases: ${fmtNum(sp0)} pp → ${fmtNum(spN)} pp (Ánima ${a0}→${aN}).`);
  const v0 = ventajaField(rowsByAnima[a0]);
  const vN = ventajaField(rowsByAnima[aN]);
  L.push(`- Iniciativa: en Ánima ${a0} el primero gana ${fmtPct(v0.wrPrimero)} y el segundo ${fmtPct(v0.wrSegundo)} (ventaja ${v0.ventaja >= 0 ? "+" : ""}${fmtNum(v0.ventaja)} pp). En Ánima ${aN}: ${fmtPct(vN.wrPrimero)} vs ${fmtPct(vN.wrSegundo)} (${vN.ventaja >= 0 ? "+" : ""}${fmtNum(vN.ventaja)} pp).`);
  const eco = a => {
    const rs = rowsByAnima[a];
    const m = k => media(rs.map(r => r[k]));
    return { ag: m("ag_medio"), aa60: m("aa_principal_60"), aa20: m("aa_sec_20"), reac: m("reacciones") };
  };
  const e0 = eco(a0), eN = eco(aN);
  L.push(`- Economía: Ánima ${a0} → ${fmtNum(e0.ag)} AG/pelea, ${fmtNum(e0.aa60, 3)} AA 60, ${fmtNum(e0.aa20, 3)} AA 20, ${fmtNum(e0.reac, 3)} reacciones. Ánima ${aN} → ${fmtNum(eN.ag)} AG/pelea, ${fmtNum(eN.aa60, 3)} AA 60, ${fmtNum(eN.aa20, 3)} AA 20, ${fmtNum(eN.reac, 3)} reacciones.`);
  const best0 = rowsByAnima[a0][0];
  const bestN = rowsByAnima[aN][0];
  const worst0 = rowsByAnima[a0].slice(-1)[0];
  const worstN = rowsByAnima[aN].slice(-1)[0];
  L.push(`- Mejor clase: **${best0.clase}** en Ánima ${a0} (${fmtPct(best0.winrate * 100)}) y **${bestN.clase}** en Ánima ${aN} (${fmtPct(bestN.winrate * 100)}).`);
  L.push(`- Peor clase: **${worst0.clase}** en Ánima ${a0} (${fmtPct(worst0.winrate * 100)}) y **${worstN.clase}** en Ánima ${aN} (${fmtPct(worstN.winrate * 100)}).`);
  const tE0 = rowsByAnima[a0].find(r => r.clase_id === "tormenta");
  const tEN = rowsByAnima[aN].find(r => r.clase_id === "tormenta");
  L.push(`- Tormenta: ${fmtPct(tE0.winrate * 100)} en Ánima ${a0} → ${fmtPct(tEN.winrate * 100)} en Ánima ${aN} (puesto ${tEN.rank}).`);
  const corr = (a, keyFn) => {
    const rs = rowsByAnima[a];
    return pearson(rs.map(keyFn), rs.map(r => r.winrate));
  };
  L.push(`- Correlación (PS+RS) ↔ winrate: ${fmtNum(corr(a0, r => r.ps + r.rs), 3)} (Ánima ${a0}), ${fmtNum(corr(aN, r => r.ps + r.rs), 3)} (Ánima ${aN}).`);
  L.push(`- Correlación AG ↔ winrate: ${fmtNum(corr(a0, r => r.ag), 3)} (Ánima ${a0}), ${fmtNum(corr(aN, r => r.ag), 3)} (Ánima ${aN}).`);
  const fN = sum(rowsByAnima[aN], "fights");
  const twN = sum(rowsByAnima[aN], "timeout_wins");
  L.push(`- Victorias por límite de 40 ciclos en Ánima ${aN}: ${fmtPct(fN ? twN / fN * 100 : 0)}.`);
  L.push("- El daño de la tabla es **daño total por pelea**; `dano_medio_golpe` está en el CSV.");
  L.push("- Este test mide **solo el chasis** con economía AP/AS: cualquier conclusión de clase completa debe complementarse con el test con habilidades y rasgos.");
  L.push("");
  L.push("## 12. Caveats");
  L.push("");
  L.push("- Sin habilidades, pasivas, rasgos y poderes: el motor usa ataque básico + reacciones + acciones adicionales.");
  L.push(`- El arma es **una sola** (BAS ${ARMA_BAS} / AGR ${ARMA_AGR} / CRIT ${ARMA_CRIT}); no hay corridas separadas por tier. El daño de un impacto depende de cuántos umbrales de éxito supera y el motor suma los componentes (${ARMA_BAS} / ${ARMA_BAS + ARMA_AGR} / ${ARMA_BAS + ARMA_AGR + ARMA_CRIT} brutos antes de armadura).`);
  L.push("- La AA secundaria se modela como ataque básico de 20 AG y la Adicional principal como ataque básico de 60 AG. En el juego completo, esos slots pueden alojar habilidades; aquí se aísla el coste.");
  L.push("- La política de compra prioriza la Adicional principal cuando AG ≥ 60. Otra política (por ejemplo, 2×20 con AG 60–79) cambiaría el reparto de AG y los winrates; los contadores permiten auditar cuál se usó.");
  L.push("- Atributos fijados a 3: no se testean builds de TEC/AGI/VOL; se aísla el stat block y la economía de acciones.");
  L.push("- RS total repartida uniformemente: la tabla no define el perfil por tipo. Tormenta también usa reparto uniforme para que las 22 clases sean comparables.");
  L.push("- `blindaje_10` solo cubre tipos físicos; el arma es cortante, así que el blindaje efectivo es 10. No hay daño elemental.");
  L.push("- La progresión canónica 1–20 usa los extras por nivel del doc 08 porque el sistema no define una curva de PS/AG por Ánima más allá de Ánima 10. Es una extrapolación declarada, no una regla nueva del motor.");
  L.push("- El modo Ánima interno del motor está limitado a 0–10. Para 1–20 las stats se materializan en una clase sintética y se usa la ruta legacy a nivel 1; `motor.js` y `datos.js` no se modifican.");
  L.push("- Los empates cuentan como no-victoria; los timeouts con ventaja de PS se cuentan como victoria y se separan en `timeout_wins`.");
  L.push("- Los resultados son deterministas para la semilla y el número de simulaciones indicados.");
  L.push("");
  L.push("## 13. Reproducir");
  L.push("");
  L.push("```bash");
  L.push(`SOTS_SIM_DIR="${meta.simDir}" SIMS_PER_PAIR=${meta.sims} node ${meta.scriptName}`);
  L.push("```");
  L.push("");
  fs.writeFileSync(file, L.join("\n") + "\n", "utf8");
}

// ── Ejecución ──────────────────────────────────────────────────────────
const clases = clasesCanonicas();
const t0 = Date.now();
const inicio = Date.now();
const rowsByAnima = runTest(clases, SIMS_PER_PAIR, ANIMAS);
const seg = ((Date.now() - inicio) / 1000).toFixed(1);
console.log(`Arma ${ARMA_ETIQUETA}: ${clases.length} clases × ${ANIMAS.length} ánimas × ${SIMS_PER_PAIR} sims/pareja en ${seg}s`);

const allRows = [];
for (const a of ANIMAS) {
  const rows = rowsByAnima[a].slice().sort((x, y) => x.rank - y.rank);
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
console.log(`Total: ${allRows.length} filas (${clases.length} clases × ${ANIMAS.length} ánimas), ${((Date.now() - t0) / 1000).toFixed(1)}s`);
console.log("");
const ultimaAnima = ANIMAS[ANIMAS.length - 1];
const top = rowsByAnima[ultimaAnima].slice(0, 3)
  .map(r => `${r.clase} ${(r.winrate * 100).toFixed(1)}%`).join(" · ");
console.log(`Arma ${ARMA_ETIQUETA} top3 (Ánima ${ultimaAnima}): ${top}`);
