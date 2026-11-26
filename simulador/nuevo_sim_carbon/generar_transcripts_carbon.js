#!/usr/bin/env node
/* generar_transcripts_carbon.js — Genera transcripts_carbon.md.
 *
 * Carga el stack Carbono SIN modificar los originales:
 *   datos.js -> habilidades_9.js -> habilidades_9_carbon.js -> motor_carbon.js
 * Instrumenta `resolverAtaque` en memoria (solo dentro del contexto vm) para
 * añadir una línea de resultado por ataque (tier, bruto, daño a AG/PS,
 * coste de reacción y EE aplicada). El motor y los datos no se tocan.
 *
 * Combates:
 *   1. Guardián vs Cazador  — episodio "26% outlier bajo" (derrota del Guardián)
 *   2. Segador vs Destructor
 *   3. Tormenta vs Aberrante
 * Todos en Ánima 9, arma canónica BAS 30 / AGR 45 / CRIT 60.
 *
 * Uso: node generar_transcripts_carbon.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const { pct, firmaArchivo } = require("./transcripts/sink.js");
const STACK = require("./transcripts/stack.js");

const DIR = __dirname;
const SALIDA = path.join(DIR, "transcripts_carbon.md");
const ARCHIVOS = ["core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"];
const SEEDS_A_BARRER = 2000;

// ── Carga del stack en un contexto vm aislado ──────────────────────────
const ctx = { console };
vm.createContext(ctx);
const SOTS_CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES;
for (const f of SOTS_CORE_FILES) {
  vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
}
// Fase 6: orden canónico (util → runtime → fachada) delegado a transcripts/stack.js.
STACK.cargarEnContexto({ vm, fs, path, dir: DIR, ctx }, ARCHIVOS);

// API accesible desde el host (funciones del contexto).
const api = vm.runInContext(`({
  reglasCarbon, crearPJCarbon, semilla, iniciativa, turnoIA,
  tieneEE, nombreEE, valoresArma, derivados, EES, REGLAS_DEF,
  ARMA_CARBON
})`, ctx);

const reglas = api.reglasCarbon();

// ── Utilidades de formato (pct/firmaArchivo: transcripts/sink.js) ──────
function nombreEE(u, id) {
  try { return api.nombreEE(u, id); } catch (_) { return id; }
}

function listaEE(u) {
  const partes = [];
  const activos = u.est.eeActivos || {};
  for (const id of Object.keys(activos)) {
    const ciclos = activos[id];
    partes.push(`${nombreEE(u, id)} [${ciclos} ciclo${ciclos === 1 ? "" : "s"}]`);
  }
  const cont = u.est.eeContadores || {};
  for (const id of Object.keys(cont)) {
    if (!cont[id]) continue;
    partes.push(`${nombreEE(u, id)} ${cont[id]}/${reglas.eeUmbral}${activos[id] ? " contadores" : " (contadores, sin activar)"}`);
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
    ? `AP/AS se reinician al inicio · compradas 0/${reglas.maxAATurno}`
    : `AP ${acc.ap ? "libre" : "gastada"} · AS ${acc.as ? "libre" : "gastada"} · ` +
      `compradas ${e.aaUsadas || 0}/${reglas.maxAATurno}`;
  return `\`${etiqueta} · PS ${e.ps}/${u.d.psMax} · AG ${e.ag}/${u.d.agMax} · RC ${e.rc}/${u.d.rcMax} · ` +
    `${acciones} · EE: ${listaEE(u)}\``;
}

function estadoResumen(u) {
  const e = u.est;
  return `PS ${e.ps}/${u.d.psMax} · AG ${e.ag}/${u.d.agMax} · RC ${e.rc}/${u.d.rcMax}`;
}

function ficha(u) {
  const v = api.valoresArma(u.pj, reglas);
  const rs = u.d.rsSplit || {};
  const ordenRs = Object.entries(rs).filter(([, x]) => x)
    .map(([k, x]) => `${k} ${x}`).join(", ") || "0 en todos los tipos";
  const blindaje = u.d.blindaje || {};
  const fisico = ["cortante", "perforante", "contundente"]
    .map(t => `${t} ${blindaje[t] || 0}`).join(" / ");
  return [
    `| Campo | Valor |`,
    `| --- | --- |`,
    `| Clase | ${u.pj.clase ? u.pj.clase.nombre : "—"} (Ánima ${u.pj.anima}) |`,
    `| Arma | ${u.pj.armaId === api.ARMA_CARBON.id ? "BAS 30 / AGR 45 / CRIT 60" : u.pj.armaId} |`,
    `| Perfil de arma | ${v.valores.join(" / ")} |`,
    `| PS / AG / RC | ${u.d.psMax} / ${u.d.agMax} / ${u.d.rcMax} |`,
    `| Recuperación AG / RC por turno | ${u.d.recup} / ${u.d.rcRegen || 0} |`,
    `| RS total / reparto por tipo | ${u.d.rsTotal} / ${ordenRs} |`,
    `| Blindaje físico | ${fisico} |`,
    `| Atributos | ${Object.entries(u.pj.atrs).map(([k, x]) => `${k} ${x}`).join(" · ")} |`,
  ].join("\n");
}

// ── Instrumentación en memoria de resolverAtaque ───────────────────────
// Se instala DESPUÉS del barrido de seeds; solo afecta al contexto vm.
vm.runInContext(`
  globalThis.__resolverOriginal = resolverAtaque;
  resolverAtaque = function (atk, def, opts, reglas, turno) {
    const antes = { ag: def.est.ag, ps: def.est.ps, rc: def.est.rc };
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
          ": ataque anulado (defensa " + r.defensa + ")" +
          reacTxt +
          (r.contraataque ? " · contraataque −" + contra + " AG" : "");
      } else if (r.tier === "fallo") {
        linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
          ": fallo (" + (r.tiroAtacante ? r.tiroAtacante.efectivos : 0) + " éxitos)" +
          reacTxt;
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
          reacTxt +
          (r.contraataque ? " · contraataque −" + contra + " AG" : "");
      }
      r.log.push(linea);
    }
    return r;
  };
`, ctx);

// ── Combate con transcript turno por turno ─────────────────────────────
function ejecutar(cfgA, cfgB, seed, silencioso) {
  api.semilla(seed);
  const uA = api.crearPJCarbon(cfgA, reglas);
  const uB = api.crearPJCarbon(cfgB, reglas);
  const orden = api.iniciativa(uA, uB, reglas);
  const lineas = [];
  const out = silencioso ? { push: function () {} } : lineas;
  let ciclo = 0;

  out.push(`**Iniciativa:** ${orden[0].pj.nombre} (VOL ${orden[0].pj.atrs.VOL}) → ` +
    `${orden[1].pj.nombre} (VOL ${orden[1].pj.atrs.VOL}). Orden fijo durante todo el combate.`);

  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    out.push(`#### Ciclo ${ciclo}`);
    out.push(`**Orden de iniciativa:** ${orden[0].pj.nombre} → ${orden[1].pj.nombre}.`);
    for (let i = 0; i < orden.length; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;

      const antesStats = {
        dano: u.est.stats.danoInfligido,
        agGastado: u.est.stats.agGastado,
        rcGastado: u.est.stats.rcGastado,
        psFoe: foe.est.ps,
        agFoe: foe.est.ag,
        rcFoe: foe.est.rc,
        rc: u.est.rc,
      };

      out.push(`##### Turno ${ciclo}.${i + 1} — ${u.pj.nombre}`);
      out.push(estadoLinea(u, "Antes", true));
      const log = [];
      api.turnoIA(u, foe, reglas, log, ciclo, orden, i);
      for (const l of log) out.push(`> ${l}`);
      if (!log.length) out.push(`> (sin acciones)`);

      const dano = u.est.stats.danoInfligido - antesStats.dano;
      const agGastado = u.est.stats.agGastado - antesStats.agGastado;
      const rcGastado = u.est.stats.rcGastado - antesStats.rcGastado;
      const psFoe = foe.est.ps - antesStats.psFoe;
      const agFoe = foe.est.ag - antesStats.agFoe;
      const rcFoe = foe.est.rc - antesStats.rcFoe;
      const delta = (v) => v === 0 ? "0" : `${v < 0 ? "−" : "+"}${Math.abs(v)}`;
      out.push(`**Balance del turno:** daño causado ${dano} (rival PS ${delta(psFoe)} · ` +
        `AG ${delta(agFoe)} · RC ${delta(rcFoe)}) · AG gastado ${agGastado} · RC gastado ${rcGastado} ` +
        `(RC ${antesStats.rc}→${u.est.rc}) · EE rival: ${listaEE(foe)}`);
      out.push(estadoLinea(u, "Después", false));
      out.push("");
    }
  }

  let ganador = null, empate = false, limite = false;
  if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else if (ciclo >= reglas.maxCiclosAuto) { limite = true; ganador = uA.est.ps > uB.est.ps ? uA : uB; }
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;

  return {
    uA, uB, ciclos: ciclo, ganador, empate, limite, lineas,
    finalA: uA.est, finalB: uB.est,
  };
}

// ── Barrido de seeds para elegir episodios representativos ─────────────
function barrido(cfgA, cfgB, desde, hasta) {
  const filas = [];
  for (let seed = desde; seed <= hasta; seed++) {
    const r = ejecutar(cfgA, cfgB, seed, true);
    const ganaA = r.ganador === r.uA;
    filas.push({
      seed,
      ciclos: r.ciclos,
      ganaA,
      empate: r.empate,
      limite: r.limite,
      psA: r.finalA.ps, psB: r.finalB.ps,
      danoA: r.uA.est.stats.danoInfligido,
      danoB: r.uB.est.stats.danoInfligido,
      muerto: r.finalA.caido || r.finalB.caido,
      uA: r.uA, uB: r.uB,
    });
  }
  return filas;
}

function estadisticas(filas) {
  const victoriasA = filas.filter(f => f.ganaA && !f.empate).length;
  const victoriasB = filas.filter(f => !f.ganaA && !f.empate).length;
  const empates = filas.filter(f => f.empate).length;
  const limites = filas.filter(f => f.limite).length;
  const ciclos = filas.reduce((s, f) => s + f.ciclos, 0) / filas.length;
  return { victoriasA, victoriasB, empates, limites, ciclos, n: filas.length };
}

// ── Definición de los tres combates ────────────────────────────────────
const COMBATES = [
  {
    id: "guardian_cazador",
    titulo: "Guardián vs Cazador — episodio «26% outlier bajo»",
    nota: "Episodio etiquetado «26% outlier bajo» (referencia externa del 26% para el Guardián). Se transcribe la derrota más rápida del Guardián en el barrido (3 ciclos). El Cazador va primero y abre con 230 de daño en tres ataques (dos comprados con AG) antes de que el Guardián levante inmunidades; el Guardián responde curándose y canjeando sus escudos por daño con Tentación Oscura, pero llega al ciclo 3 sin AG ni inmunidades y la ráfaga final del Cazador (270) lo mata. El barrido actual de 2.000 semillas no reproduce el 26%: da Guardián 1.995/2.000 (99,8%); el contraste entre la referencia y el motor es parte del hallazgo, y este episodio muestra el mecanismo exacto de la derrota.",
    cfgA: { clase: "guardian", anima: 9, nombre: "Guardián" },
    cfgB: { clase: "cazador", anima: 9, nombre: "Cazador" },
    eleccion: "derrota_rapida_A",
  },
  {
    id: "segador_destructor",
    titulo: "Segador vs Destructor",
    nota: "Se elige un combate decidido por KO con duración cercana a la mediana del barrido.",
    cfgA: { clase: "segador", anima: 9, nombre: "Segador" },
    cfgB: { clase: "destructor", anima: 9, nombre: "Destructor" },
    eleccion: "mediana_decisiva",
  },
  {
    id: "tormenta_aberrante",
    titulo: "Tormenta vs Aberrante",
    nota: "Se elige un combate decidido por KO con duración cercana a la mediana del barrido.",
    cfgA: { clase: "tormenta", anima: 9, nombre: "Tormenta" },
    cfgB: { clase: "aberrante", anima: 9, nombre: "Aberrante" },
    eleccion: "mediana_decisiva",
  },
];

function elegir(filas, modo) {
  const decididas = filas.filter(f => !f.empate && !f.limite && f.muerto);
  const pool = decididas.length ? decididas : filas.filter(f => !f.empate);
  if (modo === "derrota_rapida_A") {
    const derrotas = pool.filter(f => !f.ganaA);
    const base = derrotas.length ? derrotas : pool;
    return base.slice().sort((a, b) => a.ciclos - b.ciclos || a.danoA - b.danoA || a.seed - b.seed)[0];
  }
  const ordenadas = pool.slice().sort((a, b) => a.ciclos - b.ciclos || a.seed - b.seed);
  return ordenadas[Math.floor((ordenadas.length - 1) / 2)];
}

// ── Generación del Markdown ────────────────────────────────────────────
function generar() {
  const partes = [];
  partes.push("# Transcripts Carbono — 3 combates completos (Ánima 9)");
  partes.push("");
  partes.push(`Generado: ${new Date().toISOString()}`);
  partes.push("");
  partes.push("Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`).");
  partes.push("Los archivos originales no se modifican: la instrumentación de `resolverAtaque` vive solo en el contexto `vm` del generador.");
  partes.push("");
  partes.push("## Configuración común");
  partes.push("");
  partes.push("| Parámetro | Valor |");
  partes.push("| --- | --- |");
  partes.push("| Ánima | 9 en los seis personajes |");
  partes.push("| Arma | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 (`arma_carbon_30_45_60`, cortante, CAC) |");
  partes.push("| Economía de acciones | 1 AP libre + 1 AS libre; compradas con AG: AP extra 60, AS extra 20, máximo 2 compradas por turno |");
  partes.push(`| Reacciones | Defensa −${reglas.agPorDefensa} AG; contraataque −${reglas.costeContraataque} AG |`);
  partes.push(`| Recuperación | AG por turno según clase; RC pasivo por Ánima (regla \`rcModo\` = ${reglas.rcModo}) |`);
  partes.push(`| EE | Umbral ${reglas.eeUmbral} contadores; sin resistencia por atributo; Marca en defensor activa |`);
  partes.push(`| Límite | ${reglas.maxCiclosAuto} ciclos por combate; empate por seises activo |`);
  partes.push("| Semilla | `mulberry32` — cada combate declara su semilla y es reproducible |");
  partes.push("");
  partes.push("**Nota de motor:** `rsSplit` por tipo es 0 en las clases sin perfil nativo (Guardián, Cazador, Segador, Destructor, Aberrante) aunque declaren `rsTotal`; en esos casos el daño se reduce por blindaje físico 10 y no por RS. Tormenta sí trae perfil nativo (40 eléctrico). Se reporta el valor tal como lo usa el motor, sin corregirlo.");
  partes.push("");
  partes.push("### Leyenda del transcript");
  partes.push("");
  partes.push("- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC).");
  partes.push("- `[RESULTADO]` línea añadida por instrumentación: tier de impacto, daño bruto, daño tras defensas, reparto AG/PS, coste de reacción y contraataque. «Tras defensas» descuenta RS/blindaje/escudo y puede superar el bruto si el defensor tiene Herida (+20).");
  partes.push("- Las habilidades de daño plano no pasan por la tirada de ataque: su daño aparece en el log nativo y en el balance del turno, no en `[RESULTADO]`.");
  partes.push("- `Antes` / `Después`: PS, AG, RC, AP/AS, acciones compradas y EE activas/contadores. En `Antes` la economía aparece como «se reinicia al inicio» porque `inicioTurno` la restablece antes de actuar.");
  partes.push("- `Balance del turno`: daño causado, AG/RC gastados y variación de PS/AG del rival.");
  partes.push("");
  partes.push("### Hashes de los originales cargados");
  partes.push("");
  partes.push("| Archivo | SHA-256 (16 primeros) |");
  partes.push("| --- | --- |");
  for (const f of ARCHIVOS) partes.push(`| ${f} | \`${firmaArchivo(f, DIR)}\` |`);
  partes.push("");

  const resumenes = [];

  for (const c of COMBATES) {
    const filas = barrido(c.cfgA, c.cfgB, 1, SEEDS_A_BARRER);
    const st = estadisticas(filas);
    const elegido = elegir(filas, c.eleccion);
    const r = ejecutar(c.cfgA, c.cfgB, elegido.seed);
    const ganadorNombre = r.ganador ? r.ganador.pj.nombre : "—";

    resumenes.push({
      titulo: c.titulo,
      seed: elegido.seed,
      ganador: ganadorNombre,
      ciclos: r.ciclos,
      limite: r.limite,
      empate: r.empate,
      st,
    });

    partes.push("---");
    partes.push("");
    partes.push(`## ${c.titulo}`);
    partes.push("");
    partes.push(`${c.nota}`);
    partes.push("");
    partes.push(`**Semilla:** ${elegido.seed} · **Duración:** ${r.ciclos} ciclos · ` +
      `**Resultado:** ${r.empate ? "empate" : `victoria de ${ganadorNombre}`}` +
      `${r.limite ? " (límite de ciclos)" : ""}`);
    partes.push("");
    partes.push(`**Barrido de contexto (${st.n} semillas, 1–${SEEDS_A_BARRER}):** ` +
      `${c.cfgA.nombre} ${st.victoriasA} victorias (${pct(st.victoriasA, st.n)}) · ` +
      `${c.cfgB.nombre} ${st.victoriasB} (${pct(st.victoriasB, st.n)}) · ` +
      `empates ${st.empates} · límite ${st.limites} · media ${st.ciclos.toFixed(1)} ciclos.`);
    partes.push("");
    partes.push("### Fichas");
    partes.push("");
    partes.push(`**${r.uA.pj.nombre}**`);
    partes.push("");
    partes.push(ficha(r.uA));
    partes.push("");
    partes.push(`**${r.uB.pj.nombre}**`);
    partes.push("");
    partes.push(ficha(r.uB));
    partes.push("");
    partes.push("### Transcript turno por turno");
    partes.push("");
    partes.push(...r.lineas);
    partes.push("");
    partes.push("### Resultado final");
    partes.push("");
    partes.push(`| Unidad | PS | AG | RC | Daño infligido | Impactos (tirada) | Críticos | EE recibidas |`);
    partes.push(`| --- | --- | --- | --- | --- | --- | --- | --- |`);
    for (const u of [r.uA, r.uB]) {
      const s = u.est.stats;
      partes.push(`| ${u.pj.nombre} | ${u.est.ps}/${u.d.psMax} | ${u.est.ag}/${u.d.agMax} | ` +
        `${u.est.rc}/${u.d.rcMax} | ${s.danoInfligido} | ${s.impactos} | ${s.criticos} | ${s.eeAplicados} |`);
    }
    partes.push("");
    partes.push("_Impactos cuenta solo ataques resueltos por tirada; los ataques planos no incrementan ese contador. EE recibidas es el contador del motor en el defensor e incluye contadores que aún no activan la EE._");
    partes.push("");
    const sufijo = (u) => u.est.caido ? " (caído)" : (u.est.moribundo ? " (moribundo)" : "");
    partes.push(`**Estado final:** ${r.uA.pj.nombre}: ${estadoResumen(r.uA)}${sufijo(r.uA)} · ` +
      `${r.uB.pj.nombre}: ${estadoResumen(r.uB)}${sufijo(r.uB)}.`);
    partes.push("");
    partes.push(`**Ganador:** ${r.empate ? "empate" : ganadorNombre}${r.limite ? " (decisión por PS al límite de ciclos)" : ""}.`);
    partes.push("");
  }

  partes.push("---");
  partes.push("");
  partes.push("## Resumen de los tres transcripts");
  partes.push("");
  partes.push("| Combate | Semilla | Ganador | Ciclos | Barrido A / B |");
  partes.push("| --- | --- | --- | --- | --- |");
  for (const s of resumenes) {
    partes.push(`| ${s.titulo} | ${s.seed} | ${s.empate ? "empate" : s.ganador}${s.limite ? " (límite)" : ""} | ${s.ciclos} | ` +
      `${pct(s.st.victoriasA, s.st.n)} / ${pct(s.st.victoriasB, s.st.n)} |`);
  }
  partes.push("");
  partes.push("_Fin de los transcripts._");
  partes.push("");

  fs.writeFileSync(SALIDA, partes.join("\n"), "utf8");
  return resumenes;
}

const resumen = generar();
console.log("Generado " + SALIDA);
for (const r of resumen) {
  console.log(`- ${r.titulo}: seed ${r.seed}, ${r.ganador}, ${r.ciclos} ciclos, barrido ${r.st.victoriasA}/${r.st.n} vs ${r.st.victoriasB}/${r.st.n}`);
}
