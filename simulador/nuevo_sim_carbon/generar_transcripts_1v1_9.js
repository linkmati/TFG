#!/usr/bin/env node
/* generar_transcripts_1v1_9.js — 9 transcripts 1v1 (uno por clase Carbono).
 *
 * Cada combate: PJ de la clase en Ánima 4 contra la fila AZ8 canónica 0.14.
 * Semilla aleatoria por combate (crypto.randomInt) declarada en el documento.
 *
 * El stack se carga en un contexto vm aislado y NO se modifica ningún
 * original: datos.js -> habilidades_9.js -> habilidades_9_carbon.js ->
 * motor_carbon.js. La tabla AZ20 canónica y la instrumentación de
 * resolverAtaque viven solo en memoria.
 *
 * Uso: node generar_transcripts_1v1_9.js
 * Salida: transcripts_1v1_9.md + metricas_1v1_9.json (auxiliar)
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const { pct, firmaArchivo } = require("./transcripts/sink.js");
const STACK = require("./transcripts/stack.js");

const DIR = __dirname;
const SALIDA = path.join(DIR, "transcripts_1v1_9.md");
const METRICAS = path.join(DIR, "metricas_1v1_9.json");
const ARCHIVOS = ["core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"];

// ── Carga aislada del stack ────────────────────────────────────────────
const ctx = { console };
vm.createContext(ctx);
const SOTS_CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES;
for (const f of SOTS_CORE_FILES) {
  vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
}
// Fase 6: orden canónico delegado a transcripts/stack.js.
STACK.cargarEnContexto({ vm, fs, path, dir: DIR, ctx }, ARCHIVOS);

const api = vm.runInContext(`({
  reglasCarbon, crearPJCarbon, crearUnidad, crearEnemigoMixto,
  igualarTECDueloCarbon, uniformarRSJugadorCarbon,
  semilla, iniciativa, turnoIA, valoresArma, habilidadesConocidas,
  nombreEE, EES, AMENAZAS, ARMA_CARBON, TIPOS_DANO_LISTA
})`, ctx);

const reglas = api.reglasCarbon();

// ── Tabla AZ canónica 0.14 (20 niveles) · systems/sots/datos/amenazas.js ──
const AZ20 = require("./systems/sots/datos/amenazas.js").AZ20;

// Sustitución en memoria (ningún fichero se toca).
api.AMENAZAS.splice(0, api.AMENAZAS.length, ...AZ20.map(f => ({
  az: f.az, ps: f.ps, ag: f.ag, rs: f.rs,
  tec: f.des, dano: f.dano, danoMedio: 0, danoMedioPS: 0, rcTurno: f.rc,
})));

const CLASES = [
  { id: "cazador",    nombre: "Cazador" },
  { id: "destructor", nombre: "Destructor" },
  { id: "guardian",   nombre: "Guardián" },
  { id: "cronomante", nombre: "Cronomante" },
  { id: "futurista",  nombre: "Futurista" },
  { id: "chaman",     nombre: "Chamán" },
  { id: "segador",    nombre: "Segador" },
  { id: "aberrante",  nombre: "Aberrante" },
  { id: "velocista",  nombre: "Velocista" },
];

const ANIMA = 4;
const AZ = 8;
const AZ_FILA = AZ20.find(f => f.az === AZ);

// Semillas aleatorias de la tirada original, fijadas para que el documento
// sea reproducible. `--random` vuelve a sortearlas.
const SEEDS = {
  cazador: 494552807,
  destructor: 654070054,
  guardian: 307198831,
  cronomante: 441570133,
  futurista: 1310269790,
  chaman: 252873015,
  segador: 547750414,
  aberrante: 1204745949,
  velocista: 1587569927,
};
const USAR_RANDOM = process.argv.includes("--random");

// Análisis editorial (2 líneas por combate), apoyado en las métricas del
// transcript. Se escribe junto al combate para que el .md sea autocontenido.
const ANALISIS = {
  cazador: [
    "Decidió jugar la reacción: desvió el primer ataque de AZ8 y contraatacó (−60 AG entre reacción y contraataque); el contraataque fue esquivado y su turno nunca llegó.",
    "Falló la iniciativa (VOL 3 vs 6) y el aguante: 90 RS + 10 blindaje no frenaron dos críticos de 220, y sin AG el segundo impacto lo mató en 1 ciclo.",
  ],
  destructor: [
    "Decidió buffearse antes de golpear: Golpe Devastador (+50 y 1 Herida) y Rabia Descontrolada (+30) para un primer impacto de 75; la Palmada Sónica (3 RC) buscaba aturdir.",
    "Falló la conversión: 5 RC y todo el turno produjeron 75 de daño, la Palmada fue desviada y el contraataque de AZ8 (103) precedió a la ráfaga de 416 que lo mató en el mismo ciclo.",
  ],
  guardian: [
    "Decidió entrar sin buffs ni acciones compradas: 232 PS, 140 AG y 90 RS como única defensa, reservando el kit (Bendición, Alas Doradas, Tentación Oscura) para su turno.",
    "Falló antes de empezar: perdió iniciativa y dos críticos de 220 de AZ8 lo mataron en el ciclo 1; el kit completo quedó sin usar y el combate no tuvo una sola acción suya.",
  ],
  cronomante: [
    "Decidió confiar en la economía de RC (12 RC, 4/turno) y no comprar acciones: 132 PS y 30 RS para aguantar la primera ronda.",
    "Falló la línea temporal: AZ8 ganó iniciativa y dos críticos de 226 lo mataron en 1 ciclo; Pausa, Prórroga, Bucle de Época y Anacronismo nunca llegaron a activarse.",
  ],
  futurista: [
    "Decidió asegurar la defensa antes de atacar: Defensas Adaptativas (2 inmunidades), Armadura Técnica (escudo 60) y Termodinámica (+30), comprando AP y AS (80 AG).",
    "Falló la conversión: escudo e inmunidades anularon la primera ronda, pero al ciclo 2 estaba sin AG ni escudo; dos impactos (230 + 123) lo mataron con solo 10 de daño hecho.",
  ],
  chaman: [
    "Decidió jugar reactivo y con el Familiar: desvió los tres ataques del ciclo 1 (≈200 AG del rival) y contraatacó dos veces (160), luego invocó el Familiar y encadenó Aullido Profano ×3 y Tándem.",
    "Funcionó: el Familiar absorbió la ráfaga del ciclo 2 (inmunidad + desvío) y el Chamán terminó intacto (232 PS); el único fallo fue no cerrar en 2.1 (AZ8 quedó en 12 PS), aunque lo remató en 2.2 con 229 de daño.",
  ],
  segador: [
    "Decidió invertir en el arma: Filo Mortuorio (+40) y Sembrado (3 almas, +40) antes de atacar, con una AS comprada (20 AG) para buscar el golpe grande.",
    "Falló la conversión: sus dos ataques fueron esquivados y su único daño fue un contraataque de 50; con 182 PS y 30 RS no pudo absorber la ráfaga de 476 (238 + 238) ni aun sobreviviendo una vez por Necrópolis.",
  ],
  aberrante: [
    "Decidió gastar 5 RC y 60 AG en utilidades (Garras Terribles, Depredación, Erupción Aberrante) para cargar Fractura antes de comprometerse.",
    "Falló el eje ofensivo: 0 golpes y 0 contadores de Fractura; con 382 PS aguantó dos ciclos, pero AZ8 le metió 779 en 5 impactos (2 críticos) y lo mató sin que el kit llegara a activarse.",
  ],
  velocista: [
    "Decidió apostar por la economía de acciones: ganó iniciativa los dos ciclos y compró 1 AP + 3 AS (120 AG), encadenando Cierre ×2 y Patada Quebradora hasta 4 impactos y 260 de daño total (210 en sus turnos).",
    "Falló el intercambio: solo anuló 1 ataque y sus 232 PS no absorbieron 458 de AZ8; dejó al rival en 80 PS, pero murió en el ciclo 2 con la Herida aún en 1/6.",
  ],
};

// ── Utilidades de formato (pct/firmaArchivo: transcripts/sink.js) ──────
function nombreEE(id) {
  try { return api.nombreEE({ pj: {} }, id); } catch (_) { return id; }
}
function listaEE(u) {
  const partes = [];
  const activos = u.est.eeActivos || {};
  for (const id of Object.keys(activos)) {
    partes.push(`${nombreEE(id)} [${activos[id]} ciclo${activos[id] === 1 ? "" : "s"}]`);
  }
  const cont = u.est.eeContadores || {};
  for (const id of Object.keys(cont)) {
    if (!cont[id]) continue;
    partes.push(`${nombreEE(id)} ${cont[id]}/${reglas.eeUmbral}${activos[id] ? " contadores" : " (sin activar)"}`);
  }
  return partes.length ? partes.join(" · ") : "—";
}
function listaBuffs(u) {
  const b = Object.keys(u.est.buffs || {}).filter(k => u.est.buffs[k]);
  if ((u.est.escudoTemp || 0) > 0) b.push(`escudo ${u.est.escudoTemp}`);
  if ((u.est.inmunidades || 0) > 0) b.push(`inmunidades ${u.est.inmunidades}`);
  if (u.est.expuesto) b.push("EXPUESTO");
  return b.length ? b.join(", ") : "—";
}
function estadoLinea(u, etiqueta, preTurno) {
  const e = u.est;
  const acc = e.acciones || {};
  const acciones = preTurno
    ? "AP/AS se reinician al inicio · compradas 0/" + reglas.maxAATurno
    : `AP ${acc.ap ? "libre" : "gastada"} · AS ${acc.as ? "libre" : "gastada"} · ` +
      `compradas ${e.aaUsadas || 0}/${reglas.maxAATurno}`;
  return `\`${etiqueta} · PS ${Math.max(0, e.ps)}/${u.d.psMax} · AG ${e.ag}/${u.d.agMax} · RC ${e.rc}/${u.d.rcMax} · ` +
    `${acciones} · EE: ${listaEE(u)} · buffs: ${listaBuffs(u)}\``;
}
function fichaPJ(u) {
  const v = api.valoresArma(u.pj, reglas).valores;
  const split = u.d.rsSplit || {};
  const rs = Object.entries(split).filter(([, x]) => x).map(([k, x]) => `${k} ${x}`).join(", ");
  const habs = api.habilidadesConocidas(u).map(h => h.nombre);
  return [
    "| Campo | Valor |",
    "| --- | --- |",
    `| Clase | ${u.pj.clase.nombre} (Ánima ${u.pj.anima}) |`,
    `| Arma | BAS ${v[0]} / AGR ${v[1]} / CRIT ${v[2]} (canónica 30/45/60) |`,
    `| PS / AG / RC | ${u.d.psMax} / ${u.d.agMax} / ${u.d.rcMax} |`,
    `| Recuperación AG / RC | ${u.d.recup} / ${u.d.rcRegen || 0} |`,
    `| RS total / reparto | ${u.d.rsTotal} / ${rs || "0 en todos los tipos"} |`,
    `| Blindaje | ${(u.d.blindaje && u.d.blindaje.contundente) || 0} en los tres físicos |`,
    `| Atributos | ${Object.entries(u.pj.atrs).map(([k, x]) => `${k} ${x}`).join(" · ")} |`,
    `| Habilidades Ánima ${ANIMA} | ${habs.join(', ') || "—"} |`,
    `| Firma | ${u.pj.firma || "—"} |`,
  ].join("\n");
}

// ── Instrumentación de resolverAtaque (solo contexto vm) ───────────────
vm.runInContext(`
  globalThis.__resolverOriginal = resolverAtaque;
  resolverAtaque = function (atk, def, opts, reglas, turno) {
    const defGratis = !!def.est.buffs.aguanteGratis;
    const r = __resolverOriginal(atk, def, opts, reglas, turno);
    if (r && r.log) {
      const etiqueta = (opts && opts.esContraataque) ? "CONTRATAQUE " : "";
      const sinReaccion = !r.defensa || r.defensa === "sin";
      const reac = !sinReaccion && !reglas.defensaGratisEnTurnoPropio && !defGratis
        ? reglas.agPorDefensa : 0;
      const contra = r.contraataque ? reglas.costeContraataque : 0;
      const reacTxt = sinReaccion ? " · sin reacción"
        : (reac ? " · reacción −" + reac + " AG" : " · reacción gratis");
      let linea;
      if (r.defendido) {
        linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
          ": ataque anulado (defensa " + r.defensa + ")" + reacTxt +
          (r.contraataque ? " · contraataque −" + contra + " AG" : "");
      } else if (r.tier === "fallo") {
        linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
          ": fallo (" + (r.tiroAtacante ? r.tiroAtacante.efectivos : 0) + " éxitos)" + reacTxt;
      } else {
        const d = r.dano || {};
        const total = (d.aAG || 0) + (d.aPS || 0);
        linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
          ": impacto " + r.tier + " · bruto " + (r.danoBruto || 0) +
          " → tras defensas " + (d.trasDefensas != null ? d.trasDefensas : "—") +
          " · AG −" + (d.aAG || 0) + " · PS −" + (d.aPS || 0) +
          " · total " + total +
          (d.absorbido ? " · escudo absorbe " + d.absorbido : "") +
          (d.inmunizado ? " · INMUNIZADO (" + d.bruto + " anulado)" : "") +
          reacTxt + (r.contraataque ? " · contraataque −" + contra + " AG" : "");
      }
      r.log.push(linea);
    }
    return r;
  };
`, ctx);

// ── Registro de hechos por turno ───────────────────────────────────────
function crearTracker(u, etiqueta) {
  return {
    etiqueta, dano: 0, agGastado: 0, rcGastado: 0, golpes: 0, crits: 0,
    compradasAP: 0, compradasAS: 0, anulados: 0, fallos: 0, maxGolpeRecibido: 0,
    habilidades: {}, utilidades: {}, eeAplicadas: 0, eeSufridas: 0,
  };
}
function analizarLineas(log, tracker, foeTracker) {
  for (const l of log) {
    const hab = l.match(/^(.+?) de [^:]+: perfil /);
    if (hab) tracker.habilidades[hab[1]] = (tracker.habilidades[hab[1]] || 0) + 1;
    const util = l.match(/^Utilidad Carbono: (.+)$/);
    if (util) tracker.utilidades[util[1]] = (tracker.utilidades[util[1]] || 0) + 1;
    if (l.includes("→ Acción principal comprada")) tracker.compradasAP++;
    if (l.includes("→ Acción secundaria comprada")) tracker.compradasAS++;
    if (l.includes("sufre ") && l.includes("ciclo")) tracker.eeSufridas++;
    const res = l.match(/^\[RESULTADO\] (?:CONTRATAQUE )?(.+?) → (.+?): (.+)$/);
    if (res) {
      const [, atacante, defensor, resto] = res;
      const t = atacante === tracker.etiqueta ? tracker : foeTracker;
      const d = defensor === tracker.etiqueta ? tracker : foeTracker;
      if (resto.startsWith("ataque anulado")) d.anulados++;
      else if (resto.startsWith("fallo")) { t.fallos++; d.anulados++; }
      if (resto.startsWith("impacto")) {
        t.golpes++;
        const m = resto.match(/total (\d+)/);
        if (m) {
          const total = Number(m[1]);
          if (defensor === tracker.etiqueta) tracker.maxGolpeRecibido = Math.max(tracker.maxGolpeRecibido, total);
          else foeTracker.maxGolpeRecibido = Math.max(foeTracker.maxGolpeRecibido, total);
        }
      }
    }
  }
}

// ── Un combate con transcript turno por turno ──────────────────────────
function ejecutar(clase, seed) {
  api.semilla(seed);
  const uA = api.crearPJCarbon({ clase: clase.id, anima: ANIMA, nombre: clase.nombre }, reglas);
  const azPj = api.crearEnemigoMixto({
    psAZ: AZ, agAZ: AZ, rsAZ: AZ, danoAZ: AZ, tecAZ: AZ,
    rcTurno: AZ_FILA.rc, nombre: "AZ8",
  });
  azPj.blindaje = null;
  azPj.tipoDano = "contundente";
  const uB = api.crearUnidad(azPj, reglas);
  api.igualarTECDueloCarbon(uA, uB);
  api.uniformarRSJugadorCarbon(uA);
  uA.est.aliados = 0;
  uB.est.aliados = 0;

  const lineas = [];
  const turnos = [];
  const tA = crearTracker(uA, uA.pj.nombre);
  const tB = crearTracker(uB, uB.pj.nombre);

  let ciclo = 0;
  let orden = api.iniciativa(uA, uB, reglas);
  lineas.push(`**Iniciativa ciclo 1:** ${orden[0].pj.nombre} (VOL ${orden[0].pj.atrs.VOL}) → ` +
    `${orden[1].pj.nombre} (VOL ${orden[1].pj.atrs.VOL}).`);
  const primeros = [orden[0].pj.nombre];

  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    if (ciclo > 1) {
      orden = api.iniciativa(uA, uB, reglas);
      primeros.push(orden[0].pj.nombre);
      lineas.push(`**Iniciativa ciclo ${ciclo}:** ${orden[0].pj.nombre} → ${orden[1].pj.nombre}.`);
    }
    lineas.push(`#### Ciclo ${ciclo}`);
    for (let i = 0; i < orden.length; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;
      const tracker = u === uA ? tA : tB;
      const foeTracker = u === uA ? tB : tA;
      const pre = {
        dano: u.est.stats.danoInfligido, agGastado: u.est.stats.agGastado,
        rcGastado: u.est.stats.rcGastado, ps: foe.est.ps, ag: foe.est.ag,
        rc: foe.est.rc, rcPropio: u.est.rc, eeAplicados: u.est.stats.eeAplicados,
      };
      lineas.push(`##### Turno ${ciclo}.${i + 1} — ${u.pj.nombre}`);
      lineas.push(estadoLinea(u, "Antes", true));
      const log = [];
      api.turnoIA(u, foe, reglas, log, ciclo, orden, i);
      for (const l of log) lineas.push(`> ${l}`);
      if (!log.length) lineas.push("> (sin acciones)");

      const dDano = u.est.stats.danoInfligido - pre.dano;
      const dAg = u.est.stats.agGastado - pre.agGastado;
      const dRc = u.est.stats.rcGastado - pre.rcGastado;
      const dPs = foe.est.ps - pre.ps;
      const dAgFoe = foe.est.ag - pre.ag;
      const dRcFoe = foe.est.rc - pre.rc;
      const dEE = u.est.stats.eeAplicados - pre.eeAplicados;
      const delta = v => v === 0 ? "0" : `${v < 0 ? "−" : "+"}${Math.abs(v)}`;
      const perdido = Math.max(0, -dPs);
      const absorbidoPS = Math.min(pre.ps, perdido);
      const sobrecarga = perdido - absorbidoPS;
      const psTxt = dPs >= 0
        ? delta(dPs)
        : `−${absorbidoPS}${sobrecarga ? ` (+${sobrecarga} sobrecarga)` : ""}`;
      lineas.push(`**Balance del turno:** daño causado ${dDano} (rival PS ${psTxt} · ` +
        `AG ${delta(dAgFoe)} · RC ${delta(dRcFoe)}) · AG gastado ${dAg} · RC gastado ${dRc} ` +
        `(RC ${pre.rcPropio}→${u.est.rc}) · EE aplicadas ${dEE} · EE rival: ${listaEE(foe)}`);
      lineas.push(estadoLinea(u, "Después", false));
      lineas.push("");

      tracker.dano += dDano;
      tracker.agGastado += dAg;
      tracker.rcGastado += dRc;
      tracker.eeAplicadas += dEE;
      tracker.crits += u.est.stats.criticos - (tracker._critsPrev || 0);
      tracker._critsPrev = u.est.stats.criticos;
      analizarLineas(log, tracker, foeTracker);
      turnos.push({
        ciclo, idx: i + 1, unidad: u.pj.nombre, dano: dDano, agGastado: dAg,
        rcGastado: dRc, psRival: dPs, eeAplicadas: dEE,
        psPropio: u.est.ps, agPropio: u.est.ag, rcPropio: u.est.rc,
      });
    }
  }

  let ganador = null, empate = false, limite = false;
  if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;
  if (ciclo >= reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) limite = true;

  const golpeMax = Math.max(tA.maxGolpeRecibido, tB.maxGolpeRecibido);
  return {
    uA, uB, ciclos: ciclo, ganador, empate, limite, lineas, turnos,
    primeros,
    m: {
      clase: clase.id, claseNombre: clase.nombre, seed,
      ganador: empate ? "empate" : ganador.pj.nombre,
      ciclo: ciclo, limite, empate,
      psPJ: uA.est.ps, psPJMax: uA.d.psMax,
      psAZ: uB.est.ps, psAZMax: uB.d.psMax,
      danoPJ: uA.est.stats.danoInfligido, danoAZ: uB.est.stats.danoInfligido,
      danoTurnoPJ: tA.dano, danoTurnoAZ: tB.dano,
      agPJ: tA.agGastado, agAZ: tB.agGastado,
      rcPJ: tA.rcGastado, rcAZ: tB.rcGastado,
      golpesPJ: tA.golpes, golpesAZ: tB.golpes,
      anuladosPJ: tA.anulados, anuladosAZ: tB.anulados,
      fallosPJ: tA.fallos, fallosAZ: tB.fallos,
      critsPJ: tA.crits, critsAZ: tB.crits,
      compradasAP: tA.compradasAP, compradasAS: tA.compradasAS,
      eeAplicadasPJ: tA.eeAplicadas, eeAplicadasAZ: tB.eeAplicadas,
      eeFinalPJ: listaEE(uA), eeFinalAZ: listaEE(uB),
      maxGolpeRecibidoPJ: tA.maxGolpeRecibido,
      maxGolpeRecibidoAZ: tB.maxGolpeRecibido,
      habilidadesPJ: tA.habilidades, utilidadesPJ: tA.utilidades,
      habilidadesAZ: tB.habilidades,
      primerosPJ: primeros.filter(n => n === uA.pj.nombre).length,
      primerosAZ: primeros.filter(n => n === uB.pj.nombre).length,
      agFinalPJ: uA.est.ag, rcFinalPJ: uA.est.rc,
      atributos: uA.pj.atrs,
      rsUniforme: uA.d.rsTotal,
    },
  };
}

// ── Markdown ───────────────────────────────────────────────────────────
function generar() {
  const combates = CLASES.map(c => ejecutar(c, USAR_RANDOM
    ? crypto.randomInt(1, 2000000000)
    : SEEDS[c.id]));
  const partes = [];

  partes.push("# 9 transcripts 1v1 — Ánima 4 vs AZ8");
  partes.push("");
  partes.push(`Generado: ${new Date().toISOString()}`);
  partes.push("");
  partes.push("Motor: `motor_carbon.js` sobre el stack `datos.js` → `habilidades_9.js` → " +
    "`habilidades_9_carbon.js` → `motor_carbon.js`. Los originales no se modifican: la tabla AZ20 " +
    "canónica y la instrumentación de `resolverAtaque` viven solo en el contexto `vm` del generador.");
  partes.push("");
  partes.push("## Protocolo");
  partes.push("");
  partes.push("| Parámetro | Valor |");
  partes.push("| --- | --- |");
  partes.push(`| Combates | 9, uno por clase (${CLASES.map(c => c.nombre).join(", ")}) |`);
  partes.push(`| PJ | Ánima ${ANIMA}, arma canónica BAS 30 / AGR 45 / CRIT 60, armadura \`blindaje_10\`, sin escudo, atributos 3 |`);
  partes.push(`| Rival | Fila AZ${AZ} canónica 0.14: PS ${AZ_FILA.ps} · AG ${AZ_FILA.ag} · RS ${AZ_FILA.rs} · TEC/DES ${AZ_FILA.des} · DAÑO ${AZ_FILA.dano} · RC ${AZ_FILA.rc}/turno · sin blindaje · contundente |`);
  partes.push(`| Semilla | Aleatoria por combate en la tirada original, fijada aquí para reproducir el documento (\`--random\` sortea otras) |`);
  partes.push(`| Economía | 1 AP + 1 AS libres; compradas con AG: AP 60, AS 20, máximo ${reglas.maxAATurno}/turno; defensa −${reglas.agPorDefensa} AG; contraataque −${reglas.costeContraataque} AG |`);
  partes.push(`| EE | Umbral ${reglas.eeUmbral} contadores; sin inmunidad por atributo; Marca en defensor activa |`);
  partes.push(`| Iniciativa | Tirada por seises; se re-tira cada ciclo (Fix 15), como \`duelo()\` |`);
  partes.push(`| Fixes de duelo | TEC del PJ = TEC del AZ (Fix 1); RS del PJ uniforme \`round(pool/9)\` (Fix 13) |`);
  partes.push(`| Límite | ${reglas.maxCiclosAuto} ciclos |`);
  partes.push("");
  partes.push("**Lectura del log:** `>` es el log nativo del motor; `[RESULTADO]` es la línea añadida por " +
    "instrumentación (tier, bruto, tras defensas, reparto AG/PS, coste de reacción). Las habilidades de " +
    "daño plano no pasan por la tirada: su daño se ve en el log nativo y en el balance del turno.");
  partes.push("");
  partes.push("### Hashes de los originales cargados");
  partes.push("");
  partes.push("| Archivo | SHA-256 (16 primeros) |");
  partes.push("| --- | --- |");
  for (const f of ARCHIVOS) partes.push(`| ${f} | \`${firmaArchivo(f, DIR)}\` |`);
  partes.push("");

  partes.push("## Resumen");
  partes.push("");
  partes.push("| # | Clase | Semilla | Ganador | Ciclos | Daño PJ | Daño AZ8 | PS PJ | PS AZ8 |");
  partes.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  combates.forEach((r, i) => {
    partes.push(`| ${i + 1} | ${r.m.claseNombre} | ${r.m.seed} | ${r.m.empate ? "empate" : r.m.ganador}` +
      `${r.m.limite ? " (límite)" : ""} | ${r.m.ciclo} | ${r.m.danoPJ} | ${r.m.danoAZ} | ` +
      `${Math.max(0, r.m.psPJ)}/${r.m.psPJMax} | ${Math.max(0, r.m.psAZ)}/${r.m.psAZMax} |`);
  });
  partes.push("");

  combates.forEach((r, i) => {
    partes.push("---");
    partes.push("");
    partes.push(`## ${i + 1}. ${r.m.claseNombre} (Ánima ${ANIMA}) vs AZ${AZ}`);
    partes.push("");
    partes.push(`**Semilla:** ${r.m.seed} · **Duración:** ${r.m.ciclo} ciclo${r.m.ciclo === 1 ? "" : "s"} · ` +
      `**Resultado:** ${r.m.empate ? "empate" : `victoria de ${r.m.ganador}`}` +
      `${r.m.limite ? " (límite de ciclos)" : ""}`);
    partes.push("");
    partes.push("### Fichas");
    partes.push("");
    partes.push(`**${r.uA.pj.nombre}**`);
    partes.push("");
    partes.push(fichaPJ(r.uA));
    partes.push("");
    partes.push("**AZ8**");
    partes.push("");
    partes.push("| Campo | Valor |");
    partes.push("| --- | --- |");
    partes.push(`| PS / AG / RS / RC | ${r.uB.d.psMax} / ${r.uB.d.agMax} / ${r.uB.d.rsTotal} / ${r.uB.d.rcMax} |`);
    partes.push(`| TEC / VOL (todos los atributos) | ${r.uB.pj.atrs.TEC} |`);
    partes.push(`| DAÑO de tabla / perfil 2:3:4 | ${AZ_FILA.dano} / 53 · 80 · 107 |`);
    partes.push(`| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |`);
    partes.push("");
    partes.push("### Análisis");
    partes.push("");
    partes.push(ANALISIS[r.m.clase][0]);
    partes.push("");
    partes.push(ANALISIS[r.m.clase][1]);
    partes.push("");
    partes.push("### Transcript turno por turno");
    partes.push("");
    partes.push(...r.lineas);
    partes.push("");
    partes.push("### Resultado final");
    partes.push("");
    partes.push("| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |");
    partes.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const [u, t] of [[r.uA, r.m], [r.uB, r.m]]) {
      const esPJ = u === r.uA;
      partes.push(`| ${u.pj.nombre} | ${Math.max(0, u.est.ps)}/${u.d.psMax} | ${u.est.ag}/${u.d.agMax} | ` +
        `${u.est.rc}/${u.d.rcMax} | ${u.est.stats.danoInfligido} | ` +
        `${esPJ ? t.golpesPJ : t.golpesAZ} | ${esPJ ? t.anuladosPJ : t.anuladosAZ}/${esPJ ? t.fallosPJ : t.fallosAZ} | ` +
        `${esPJ ? t.critsPJ : t.critsAZ} | ${esPJ ? t.eeAplicadasPJ : t.eeAplicadasAZ} |`);
    }
    partes.push("");
    const sufijo = u => u.est.caido ? " (caído)" : (u.est.moribundo ? " (moribundo)" : "");
    partes.push(`**Estado final:** ${r.uA.pj.nombre}: PS ${Math.max(0, r.uA.est.ps)}/${r.uA.d.psMax} · AG ${r.uA.est.ag}/${r.uA.d.agMax} · RC ${r.uA.est.rc}/${r.uA.d.rcMax}${sufijo(r.uA)} · ` +
      `AZ8: PS ${Math.max(0, r.uB.est.ps)}/${r.uB.d.psMax} · AG ${r.uB.est.ag}/${r.uB.d.agMax} · RC ${r.uB.est.rc}/${r.uB.d.rcMax}${sufijo(r.uB)}.`);
    partes.push("");
  });

  partes.push("---");
  partes.push("");
  partes.push("## Cierre");
  partes.push("");
  partes.push("Cada análisis se limita a dos líneas —qué decidió el PJ y qué falló— y se apoya en las " +
    "métricas observadas del transcript (iniciativa, acciones compradas, habilidades usadas, golpes, " +
    "anulados/fallos y EE). Las semillas quedan declaradas para reproducir cada combate cambiando solo " +
    "el argumento de `semilla()`.");
  partes.push("");

  fs.writeFileSync(SALIDA, partes.join("\n"), "utf8");
  fs.writeFileSync(METRICAS, JSON.stringify(combates.map(r => r.m), null, 2), "utf8");

  // Resumen compacto por stdout para el análisis editorial.
  for (const r of combates) {
    const m = r.m;
    console.log(`\n[${m.claseNombre}] seed=${m.seed} ${m.empate ? "EMPATE" : m.ganador} ${m.ciclo}c ` +
      `PS ${m.psPJ}/${m.psPJMax} vs ${m.psAZ}/${m.psAZMax} · daño ${m.danoPJ} vs ${m.danoAZ} · ` +
      `AG ${m.agPJ} · RC ${m.rcPJ} · golpes ${m.golpesPJ}/${m.golpesAZ} · anul ${m.anuladosPJ}/${m.anuladosAZ} · ` +
      `fallos ${m.fallosPJ}/${m.fallosAZ} · crit ${m.critsPJ}/${m.critsAZ} · compradas ${m.compradasAP}A+${m.compradasAS}S · ` +
      `EE ${m.eeAplicadasPJ}→${m.eeAplicadasAZ} · iniciativa ${m.primerosPJ}/${m.primerosAZ} · ` +
      `maxHit ${m.maxGolpeRecibidoPJ} · EEfinal PJ ${m.eeFinalPJ} / AZ ${m.eeFinalAZ} · ` +
      `habs ${JSON.stringify(m.habilidadesPJ)} · utils ${JSON.stringify(m.utilidadesPJ)}`);
  }
  console.log(`\nEscrito: ${SALIDA}`);
}

generar();
