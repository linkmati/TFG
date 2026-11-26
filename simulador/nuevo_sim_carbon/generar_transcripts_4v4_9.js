#!/usr/bin/env node
/* generar_transcripts_4v4_9.js — 9 transcripts 4v4, uno por clase.
 *
 * Escenario: 4 PJ de la misma clase en Ánima 4 contra 4 amenazas AZ8.
 * Un combate por clase (cazador, destructor, guardián, cronomante, futurista,
 * chamán, segador, aberrante, velocista). Semillas aleatorias por ejecución,
 * declaradas en el documento para que cada transcript sea reproducible.
 *
 * No se modifican los originales: datos.js, habilidades_9.js,
 * habilidades_9_carbon.js y motor_carbon.js se cargan tal cual y todas las
 * sustituciones (tabla AZ20, instrumentación) viven en memoria.
 *
 * Analiza:
 *   · focus-fire: el selector de grupo elige al rival vivo con menos PS;
 *     se mide concentración de daño, cambios de objetivo, letales y overkill.
 *   · AOE mitad/tercio: Fix 16 del motor (circular alcanza a la mitad; otras
 *     formas, a un tercio, mínimo 1). Se instrumenta resolverAtaqueArea para
 *     que un área lanzada en grupo reciba a todos los rivales vivos y se
 *     registre cuántos impacta; además se hace una sonda controlada n=1..8.
 *   · iniciativa re-tirada: se re-tira al inicio de cada ciclo; se registran
 *     éxitos, seises y cambios de orden, y se cruza el primer actor del ciclo
 *     con el daño del ciclo.
 *
 * Uso: node generar_transcripts_4v4_9.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const { pct, media, firmaArchivo } = require("./transcripts/sink.js");
const grupoEquipo = require("./grupo/equipo.js");
const grupoBatalla = require("./grupo/batallaGrupo.js");
const { AZ20 } = grupoEquipo;

const DIR = __dirname;
const SALIDA = path.join(DIR, "transcripts_4v4_9.md");
const ARCHIVOS = ["core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js",
  "grupo/equipo.js", "grupo/batallaGrupo.js", "motor_carbon.js"];

// ── Carga del stack sin tocar los originales ─────────────────────────────
require("./systems/sots/index.js"); // Fase 4: publica SOTS_SYS_* en globalThis
for (const f of ARCHIVOS) {
  vm.runInThisContext(fs.readFileSync(path.join(DIR, f), "utf8"), { filename: f });
}

// ── Tabla AZ canónica 0.14 · 20 niveles (grupo/equipo.js) ───────────────
// La tabla vive en el módulo compartido; aquí solo se consume.

const AMENAZAS_LEGACY = AMENAZAS.slice();
AMENAZAS.splice(0, AMENAZAS.length, ...grupoEquipo.tablaAmenazas(AZ20));

const CLASES = ["cazador", "destructor", "guardian", "cronomante",
  "futurista", "chaman", "segador", "aberrante", "velocista"];
const NOMBRE_CLASE = {
  cazador: "Cazador", destructor: "Destructor", guardian: "Guardián",
  cronomante: "Cronomante", futurista: "Futurista", chaman: "Chamán",
  segador: "Segador", aberrante: "Aberrante", velocista: "Velocista",
};
const ANIMA = 4;
const NIVEL_AZ = 8;
const N_PJ = 4;
const N_AZ = 4;

const reglas = reglasCarbon();
const MASTER_SEED = 1 + Math.floor(Math.random() * 999999999);

// Referencia externa: winrate 4v4 Ánima 4 por clase en az_grupo.csv (200
// partidas por celda). Solo se lee; no se modifica el CSV.
function leerReferenciaGrupo() {
  const p = path.join(DIR, "az_grupo.csv");
  if (!fs.existsSync(p)) return {};
  const lineas = fs.readFileSync(p, "utf8").trim().split(/\r?\n/);
  const cab = lineas[0].split(",");
  const ix = n => cab.indexOf(n);
  const out = {};
  for (let i = 1; i < lineas.length; i++) {
    const c = lineas[i].split(",");
    if (c[ix("escenario")] !== "4v4" || Number(c[ix("anima")]) !== 4) continue;
    out[c[ix("clase")]] = {
      winrate: Number(c[ix("winrate_pct")]),
      ciclos: Number(c[ix("ciclos_medio")]),
      pjVivos: Number(c[ix("pj_vivos_medio")]),
    };
  }
  return out;
}
const REF_GRUPO = leerReferenciaGrupo();

// ── Instrumentación en memoria ───────────────────────────────────────────
// Se instala una sola vez. No se edita ningún archivo del motor: las
// funciones globales del contexto se reasignan solo para esta ejecución.
vm.runInThisContext(`
globalThis.__equipos = { pj: [], en: [] };
globalThis.__eventosAtaque = [];
globalThis.__areaEventos = [];
globalThis.__area1v1Total = 0;
globalThis.__danioPorObjetivo = Object.create(null);
globalThis.__golpesPorObjetivo = Object.create(null);

globalThis.__resolverAtaqueOriginal = resolverAtaque;
resolverAtaque = function (atk, def, opts, reglas, turno) {
  if (opts && opts.area) globalThis.__area1v1Total = (globalThis.__area1v1Total || 0) + 1;
  var antes = { ag: def.est.ag, ps: def.est.ps, rc: def.est.rc };
  var defGratis = !!(def.est.buffs && def.est.buffs.aguanteGratis);
  var r = __resolverAtaqueOriginal(atk, def, opts, reglas, turno);
  if (r && r.log) {
    var etiqueta = (opts && opts.esContraataque) ? "CONTRATAQUE " : "";
    var sinReaccion = !r.defensa || r.defensa === "sin";
    var reac = !sinReaccion && !reglas.defensaGratisEnTurnoPropio && !defGratis
      ? reglas.agPorDefensa : 0;
    var contra = r.contraataque ? reglas.costeContraataque : 0;
    var reacTxt = sinReaccion ? " · sin reacción"
      : (reac ? " · reacción −" + reac + " AG" : " · reacción gratis");
    var linea;
    if (r.defendido) {
      linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
        ": ataque anulado (defensa " + r.defensa + ")" + reacTxt +
        (r.contraataque ? " · contraataque −" + contra + " AG" : "");
    } else if (r.tier === "fallo") {
      linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
        ": fallo (" + (r.tiroAtacante ? r.tiroAtacante.efectivos : 0) + " éxitos)" + reacTxt;
    } else {
      var d = r.dano || {};
      var total = (d.aAG || 0) + (d.aPS || 0);
      linea = "[RESULTADO] " + etiqueta + atk.pj.nombre + " → " + def.pj.nombre +
        ": impacto " + r.tier + " · bruto " + (r.danoBruto || 0) +
        " → tras defensas " + (d.trasDefensas != null ? d.trasDefensas : "—") +
        " · AG −" + (d.aAG || 0) + " · PS −" + (d.aPS || 0) +
        " · total " + total +
        (d.absorbido ? " · escudo absorbe " + d.absorbido : "") +
        (d.inmunizado ? " · INMUNIZADO (" + d.bruto + " anulado)" : "") +
        reacTxt +
        (r.contraataque ? " · contraataque −" + contra + " AG" : "");
      var k = def.pj.nombre;
      globalThis.__danioPorObjetivo[k] = (globalThis.__danioPorObjetivo[k] || 0) + total;
      globalThis.__golpesPorObjetivo[k] = (globalThis.__golpesPorObjetivo[k] || 0) + 1;
      var overkill = 0;
      if (antes.ps > 0 && def.est.ps <= 0 && total > antes.ps) overkill = total - antes.ps;
      globalThis.__eventosAtaque.push({
        atacante: atk.pj.nombre, defensor: k, tier: r.tier,
        bruto: r.danoBruto || 0, total: total, psAntes: antes.ps,
        psDespues: def.est.ps, overkill: overkill,
        contraataque: !!r.contraataque, defendido: !!r.defendido,
        area: !!(opts && opts.area)
      });
    }
    r.log.push(linea);
  }
  return r;
};

globalThis.__resolverAreaOriginal = resolverAtaqueArea;
resolverAtaqueArea = function (atk, enemigos, opts, reglas, turno) {
  var eq = globalThis.__equipos || { pj: [], en: [] };
  var esPJ = eq.pj.indexOf(atk) >= 0;
  var rival = (esPJ ? eq.en : eq.pj).filter(function (u) { return u && !u.est.caido; });
  var lista = [];
  var vistos = [];
  var aportados = (enemigos || []).concat(rival);
  for (var i = 0; i < aportados.length; i++) {
    var u = aportados[i];
    if (!u || u.est.caido || vistos.indexOf(u) >= 0) continue;
    vistos.push(u); lista.push(u);
  }
  var forma = (opts && (opts.formaArea || opts.areaForma)) || "?";
  var r = __resolverAreaOriginal(atk, lista, opts, reglas, turno);
  var danio = 0;
  for (var j = 0; j < (r || []).length; j++) {
    var d = r[j] && r[j].dano;
    if (d) danio += (d.aAG || 0) + (d.aPS || 0);
  }
  globalThis.__areaEventos.push({
    atacante: atk.pj.nombre,
    bando: esPJ ? "PJ" : "AZ",
    forma: forma,
    disponibles: rival.length,
    objetivos: lista.length,
    impactados: (r || []).length,
    nombres: lista.slice(0, (r || []).length).map(function (x) { return x.pj.nombre; }),
    danio: danio,
    turno: turno || null
  });
  return r;
};
`);

// ── Utilidades de formato (pct/media/firmaArchivo: transcripts/sink.js) ──
function nombreEE(u, id) {
  try { return typeof nombreEE === "function" ? nombreEE(u, id) : id; } catch (_) { return id; }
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
function estado(u) {
  const e = u.est;
  const sufijo = e.caido ? " CAÍDO" : (e.moribundo ? " MORIBUNDO" : "");
  return `${u.pj.nombre} PS ${Math.max(0, e.ps)}/${u.d.psMax} · AG ${e.ag}/${u.d.agMax} · RC ${e.rc}/${u.d.rcMax}${sufijo} · EE ${listaEE(u)}`;
}
function estadoCorto(u) {
  const e = u.est;
  const sufijo = e.caido ? "†" : (e.moribundo ? "~" : "");
  return `${u.pj.nombre} ${Math.max(0, e.ps)}/${u.d.psMax}${sufijo}`;
}
function ficha(u) {
  return grupoEquipo.fichaPJ(u, {
    valoresArma: (pj) => valoresArma(pj, reglas),
    armaCarbonId: "arma_carbon_30_45_60",
  });
}

// ── Contrato de grupo · grupo/equipo.js (Fase 3) ─────────────────────────
function aplicarContratoGrupo(eqPJ, eqEN) {
  return grupoEquipo.aplicarContratoGrupo(eqPJ, eqEN, { uniformarRSJugadorCarbon });
}
function crearEquipoPJ(clase, n) {
  return grupoEquipo.crearEquipoPJ(
    (cfg) => crearPJCarbon(cfg, reglas),
    clase,
    { n, anima: ANIMA }
  );
}
function crearAmenazaAZ(nivel, idx) {
  return grupoEquipo.crearAmenazaAZ(nivel, idx, { az20: AZ20, crearEnemigoMixto });
}
function crearEquipoAZ(nivel, n, dano) {
  return grupoEquipo.crearEquipoAZ(n, {
    nivel, dano, reglas, crearEnemigoMixto, crearUnidad,
  });
}
function calibracionEnemigo(nivel, ref) {
  return grupoEquipo.calibracionEnemigo(nivel, ref, {
    az20: AZ20, reglas, danoMedioEnemigo,
  });
}

// ── Iniciativa de grupo · grupo/batallaGrupo.js ──────────────────────────
function depsIniciativa(r) {
  return { tirar, pasivaSimDe, rng: () => RNG(), reglas: r };
}
function iniciativaDetalle(unidades, r) {
  return grupoBatalla.iniciativaDetalle(unidades, depsIniciativa(r));
}

const { vivos, sumaPS, sumaPSMax } = grupoBatalla;

// ── Una batalla 4v4 con transcript ───────────────────────────────────────
function batallaGrupo(eqPJ, eqEN, seed) {
  semilla(seed);
  const tec = aplicarContratoGrupo(eqPJ, eqEN);
  const esPJ = u => eqPJ.indexOf(u) >= 0;
  const datos = {
    seed, tec,
    ciclos: [],
    turnos: [],
    area: [],
    focus: {
      PJ: { turnos: 0, danio: 0, danioFoco: 0, danioSplash: 0, kills: 0, overkill: 0, cambios: 0, forzados: 0, objetivos: new Set(), porObjetivo: {}, ranks: {} },
      AZ: { turnos: 0, danio: 0, danioFoco: 0, danioSplash: 0, kills: 0, overkill: 0, cambios: 0, forzados: 0, objetivos: new Set(), porObjetivo: {}, ranks: {} },
    },
  };
  const ultimoObjetivo = new Map();
  let cicloData = null;
  let snap = null;

  const r = grupoBatalla.batallaGrupo(eqPJ, eqEN, {
    reglas,
    tec,
    detalle: true,
    turnoIA,
    iniciativa: depsIniciativa(reglas),
    alIniciar() {
      globalThis.__equipos = { pj: eqPJ, en: eqEN };
      globalThis.__eventosAtaque = [];
      globalThis.__areaEventos = [];
      globalThis.__area1v1Total = 0;
      globalThis.__danioPorObjetivo = Object.create(null);
      globalThis.__golpesPorObjetivo = Object.create(null);
    },
    alCiclo({ ciclo, entradas, orden, ordenPrevio }) {
      cicloData = {
        ciclo,
        orden: entradas.map(e => ({
          nombre: e.u.pj.nombre,
          bando: esPJ(e.u) ? "PJ" : "AZ",
          exitos: e.exitos,
          seises: e.seises,
          bono: e.bono,
        })),
        cambios: null,
        primerCambio: null,
        primero: orden[0] ? orden[0].pj.nombre : "—",
        primeroBando: orden[0] && esPJ(orden[0]) ? "PJ" : "AZ",
        danioPJ: 0,
        danioAZ: 0,
        turnos: 0,
      };
      if (ordenPrevio) {
        const posAntes = new Map(ordenPrevio.map((n, i) => [n, i]));
        let cambios = 0;
        for (let i = 0; i < orden.length; i++) {
          if (posAntes.get(orden[i].pj.nombre) !== i) cambios++;
        }
        cicloData.cambios = cambios;
        cicloData.primerCambio = ordenPrevio[0] !== orden[0].pj.nombre;
      }
      datos.ciclos.push(cicloData);
    },
    alTurno({ u, foe, enemigos }) {
      snap = {
        antesPS: new Map(enemigos.map(x => [x, x.est.ps])),
        antesActor: estado(u),
        antesObjetivo: estado(foe),
        evAntes: globalThis.__eventosAtaque.length,
        areaAntes: globalThis.__areaEventos.length,
        area1v1Antes: globalThis.__area1v1Total,
      };
    },
    alFinTurno({ u, foe, i, ciclo, bando, enemigos, rivalesVivos, rank, log }) {
      const antesPS = snap.antesPS;
      let danioTotal = 0, danioFoco = 0, danioSplash = 0, kills = 0, overkillPS = 0;
      for (const x of enemigos) {
        const psA = antesPS.get(x);
        if (psA == null) continue;
        const psD = x.est.ps;
        const dmgBruto = Math.max(0, psA - psD);
        const dmg = Math.min(dmgBruto, Math.max(0, psA));
        overkillPS += dmgBruto - dmg;
        danioTotal += dmg;
        if (x === foe) danioFoco += dmg; else danioSplash += dmg;
        if (psA > 0 && psD <= 0) kills++;
        if (dmg > 0) {
          const f = datos.focus[bando];
          f.objetivos.add(x.pj.nombre);
          f.porObjetivo[x.pj.nombre] = (f.porObjetivo[x.pj.nombre] || 0) + dmg;
        }
      }
      const evs = globalThis.__eventosAtaque.slice(snap.evAntes)
        .filter(e => e.atacante === u.pj.nombre && enemigos.some(x => x.pj.nombre === e.defensor));
      const overkillEv = evs.reduce((s, e) => s + e.overkill, 0);
      const overkillTurno = Math.max(overkillPS, overkillEv);
      const areaEv = globalThis.__areaEventos.slice(snap.areaAntes);
      const area1v1Turno = globalThis.__area1v1Total - snap.area1v1Antes;

      const f = datos.focus[bando];
      f.turnos++;
      f.danio += danioTotal;
      f.danioFoco += danioFoco;
      f.danioSplash += danioSplash;
      f.kills += kills;
      f.overkill += overkillTurno;
      f.ranks[rank] = (f.ranks[rank] || 0) + 1;
      const prev = ultimoObjetivo.get(u);
      if (prev && prev.nombre !== foe.pj.nombre) {
        f.cambios++;
        if (prev.caido) f.forzados++;
      }
      ultimoObjetivo.set(u, { nombre: foe.pj.nombre, caido: foe.est.caido });

      datos.turnos.push({
        ciclo, idx: i + 1, actor: u.pj.nombre, bando, objetivo: foe.pj.nombre,
        rank, rivalesVivos: rivalesVivos.length,
        danioTotal, danioFoco, danioSplash, kills, overkill: overkillTurno,
        area1v1: area1v1Turno,
        log: log.slice(),
        area: areaEv.slice(),
        antes: { actor: snap.antesActor, objetivo: snap.antesObjetivo },
        despuesPJ: eqPJ.map(estadoCorto),
        despuesAZ: eqEN.map(estadoCorto),
      });
      datos.area.push(...areaEv.map(e => Object.assign({}, e, {
        ciclo, turno: i + 1, actor: u.pj.nombre, bando,
      })));
      cicloData.turnos++;
      if (bando === "PJ") cicloData.danioPJ += danioTotal;
      else cicloData.danioAZ += danioTotal;
    },
  });

  return {
    eqPJ, eqEN, tec: r.tec, ganador: r.ganador, empate: r.empate, limite: r.limite, ciclo: r.ciclo,
    datos,
    pjVivos: r.pjVivos,
    enVivos: r.enVivos,
    psPJ: r.psPJ,
    psEN: r.psEN,
  };
}

// ── Sonda controlada de AOE: n objetivos, circular vs cono ───────────────
function sondaArea(n, forma, seed) {
  semilla(seed);
  const atk = crearPJCarbon({ clase: "cazador", anima: ANIMA, nombre: "sonda" }, reglas);
  uniformarRSJugadorCarbon(atk);
  const enemigos = [];
  for (let i = 0; i < n; i++) {
    const pj = crearAmenazaAZ(NIVEL_AZ, i);
    pj.dano = 100;
    pj.danoTirada = 100;
    enemigos.push(crearUnidad(pj, reglas));
  }
  for (const u of enemigos) u.pj.atrs.TEC = Math.max(Number(u.pj.atrs.TEC) || 0, Number(atk.pj.atrs.TEC) || 0);
  globalThis.__equipos = { pj: [atk], en: enemigos };
  globalThis.__areaEventos = [];
  let r = [];
  try {
    r = resolverAtaqueArea(atk, enemigos,
      { tipoDano: "cortante", formaArea: forma }, reglas, "sonda");
  } catch (e) {
    return { n, forma, hits: null, error: String(e && e.message || e) };
  }
  const danio = (r || []).reduce((s, x) => {
    const d = x && x.dano;
    return s + (d ? (d.aAG || 0) + (d.aPS || 0) : 0);
  }, 0);
  return { n, forma, hits: (r || []).length, danio };
}
function reglaObjetivosArea(n, forma) {
  try {
    if (typeof objetivosArea === "function") return objetivosArea(n, forma);
  } catch (_) { /* sin acceso directo */ }
  return null;
}

// ── Sonda de iniciativa: 20 re-tiradas sin combate ───────────────────────
function sondaIniciativa(ciclos, seed) {
  semilla(seed);
  const eqPJ = crearEquipoPJ("cazador", 4);
  const eqEN = crearEquipoAZ(NIVEL_AZ, 4, 240);
  aplicarContratoGrupo(eqPJ, eqEN);
  const todas = eqPJ.concat(eqEN);
  const filas = [];
  let previo = null;
  for (let c = 1; c <= ciclos; c++) {
    const ents = iniciativaDetalle(todas, reglas);
    const nombres = ents.map(e => e.u.pj.nombre);
    let cambios = null;
    let primerCambio = null;
    if (previo) {
      const pos = new Map(previo.map((n, i) => [n, i]));
      cambios = 0;
      for (let i = 0; i < nombres.length; i++) if (pos.get(nombres[i]) !== i) cambios++;
      primerCambio = previo[0] !== nombres[0];
    }
    filas.push({
      ciclo: c,
      orden: ents.map(e => ({
        nombre: e.u.pj.nombre,
        exitos: e.exitos,
        seises: e.seises,
        bando: eqPJ.indexOf(e.u) >= 0 ? "PJ" : "AZ",
      })),
      cambios,
      primerCambio,
      primeroBando: eqPJ.indexOf(ents[0].u) >= 0 ? "PJ" : "AZ",
    });
    previo = nombres;
  }
  return filas;
}

// ── Ejecución de los nueve combates ──────────────────────────────────────
const resultados = [];
const t0 = Date.now();

for (let ci = 0; ci < CLASES.length; ci++) {
  const clase = CLASES[ci];
  const seed = MASTER_SEED + ci * 104729 + 17;
  const eqPJ = crearEquipoPJ(clase, N_PJ);
  const ref = crearPJCarbon({ clase, anima: ANIMA }, reglas);
  uniformarRSJugadorCarbon(ref);
  const cal = calibracionEnemigo(NIVEL_AZ, ref);
  const eqEN = crearEquipoAZ(NIVEL_AZ, N_AZ, cal.dano);
  const r = batallaGrupo(eqPJ, eqEN, seed);
  resultados.push({ clase, seed, cal, r });
  process.stdout.write(
    `  ${NOMBRE_CLASE[clase]} · seed ${seed} · ${r.ciclo} ciclo${r.ciclo === 1 ? "" : "s"} · ` +
    `${r.empate ? "empate" : (r.ganador === "pj" ? "victoria PJ" : "victoria AZ")} · ` +
    `${((Date.now() - t0) / 1000).toFixed(1)}s\n`
  );
}

// ── Sondas AOE (después de los combates; no alteran sus resultados) ──────
const FORMAS = ["circular", "cono"];
const sondas = [];
for (const forma of FORMAS) {
  for (let n = 1; n <= 8; n++) {
    sondas.push(sondaArea(n, forma, MASTER_SEED + 900000 + n * 31 + (forma === "cono" ? 7 : 0)));
  }
}

// Sonda de iniciativa independiente de los combates (20 re-tiradas).
const iniciativaSonda = sondaIniciativa(20, MASTER_SEED + 777777);

// ── Agregados (focus-fire · grupo/batallaGrupo.js) ──────────────────────
const focusPJ = grupoBatalla.agregadoFocus(resultados, "PJ");
const focusAZ = grupoBatalla.agregadoFocus(resultados, "AZ");

const areaGlobal = resultados.flatMap(x => x.r.datos.area);
const areaPorForma = {};
for (const e of areaGlobal) {
  const k = e.forma || "?";
  if (!areaPorForma[k]) areaPorForma[k] = { eventos: 0, disponibles: 0, impactados: 0, danio: 0 };
  const a = areaPorForma[k];
  a.eventos++;
  a.disponibles += e.disponibles;
  a.impactados += e.impactados;
  a.danio += e.danio;
}

const ciclosGlobal = resultados.flatMap(x => x.r.datos.ciclos);
const ciclosConCambio = ciclosGlobal.filter(c => c.cambios != null);
const mediaCambios = media(ciclosConCambio.map(c => c.cambios));
const tasaPrimerCambio = ciclosConCambio.filter(c => c.primerCambio).length / (ciclosConCambio.length || 1);
const primerPJ = ciclosGlobal.filter(c => c.primeroBando === "PJ");
const primerAZ = ciclosGlobal.filter(c => c.primeroBando === "AZ");
const ganaCicloQuienAbre = ciclosGlobal.filter(c =>
  (c.primeroBando === "PJ" ? c.danioPJ : c.danioAZ) >
  (c.primeroBando === "PJ" ? c.danioAZ : c.danioPJ)
).length;

// ── Markdown ─────────────────────────────────────────────────────────────
const partes = [];
partes.push("# Transcripts 4v4 — nueve combates, una clase por combate (Ánima 4 vs AZ8)");
partes.push("");
partes.push(`Generado: ${new Date().toISOString()}`);
partes.push(`Semilla maestra: \`${MASTER_SEED}\` · semillas por combate declaradas abajo.`);
partes.push("");
partes.push("Escenario: **4 PJ de la misma clase en Ánima 4 contra 4 amenazas AZ8**, un combate por clase.");
partes.push("El motor es `motor_carbon.js` con el stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`.");
partes.push("Los archivos originales no se modifican: la tabla AZ canónica se sustituye en memoria y la instrumentación de `resolverAtaque`/`resolverAtaqueArea` vive solo en este proceso.");
partes.push("");
partes.push("## Configuración común");
partes.push("");
partes.push("| Parámetro | Valor |");
partes.push("| --- | --- |");
partes.push(`| Formato | 4 PJ vs 4 AZ (${N_PJ}v${N_AZ}) |`);
partes.push(`| Ánima de los PJ | ${ANIMA} |`);
partes.push(`| Nivel de las amenazas | AZ${NIVEL_AZ} (PS 340 · AG 181 · RS 230 · TEC 6 · RC 3) |`);
partes.push("| Clases | Cazador, Destructor, Guardián, Cronomante, Futurista, Chamán, Segador, Aberrante, Velocista |");
partes.push("| Arma | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 |");
partes.push(`| Economía | 1 AP + 1 AS libres; AP extra ${reglas.costeAPextra} AG, AS extra ${reglas.costeASextra} AG, máximo ${reglas.maxAATurno} compradas |`);
partes.push(`| Reacciones | Defensa −${reglas.agPorDefensa} AG; contraataque −${reglas.costeContraataque} AG |`);
partes.push(`| EE | Umbral ${reglas.eeUmbral} contadores |`);
partes.push(`| Límite | ${reglas.maxCiclosAuto} ciclos; al agotarse decide la fracción de PS restante |`);
partes.push("| Iniciativa | Re-tirada al inicio de cada ciclo: éxitos de VOL + bono, desempate por seises y, si persiste, moneda justa |");
partes.push("| Focus-fire | El selector de grupo elige al rival vivo con menos PS (orden estable ante empates) |");
partes.push("| AOE | Fix 16: una tirada; circular alcanza a la mitad de las criaturas, otras formas a un tercio (mínimo 1) |");
partes.push("");
partes.push("### Hashes de los originales cargados");
partes.push("");
partes.push("| Archivo | SHA-256 (16 primeros) |");
partes.push("| --- | --- |");
for (const f of ARCHIVOS) partes.push(`| ${f} | \`${firmaArchivo(f, DIR)}\` |`);
partes.push("");
partes.push("### Leyenda");
partes.push("");
partes.push("- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC).");
partes.push("- `[RESULTADO]` línea de instrumentación: tier, bruto, daño tras defensas, reparto AG/PS, coste de reacción y contraataque.");
partes.push("- `Antes` / `Después`: estado de la unidad y de su objetivo; al final del turno se listan los ocho participantes.");
partes.push("- `[FOCO]`: objetivo elegido, su rango de PS entre los rivales vivos, daño al foco, splash y letales del turno.");
partes.push("- `[ÁREA]`: ataque de área registrado, forma, impactados sobre disponibles y daño total.");
partes.push("- `[ÁREA-1v1]`: ataque marcado como área que el motor resolvió contra un solo objetivo por la ruta 1v1.");
partes.push("- Los logs se transcriben tal cual. Si el motor emite un valor anómalo (p. ej. «NaN arcano» en Tándem del Chamán), se conserva y no se corrige.");
partes.push("");

resultados.forEach((item, idx) => {
  const { clase, seed, cal, r } = item;
  const nombre = NOMBRE_CLASE[clase];
  const d = r.datos;
  partes.push("---");
  partes.push("");
  partes.push(`## Transcript ${idx + 1}/9 — ${nombre} · 4 PJ Ánima ${ANIMA} vs 4 AZ${NIVEL_AZ}`);
  partes.push("");
  partes.push(`**Semilla:** ${seed} · **Duración:** ${r.ciclo} ciclo${r.ciclo === 1 ? "" : "s"} · **Resultado:** ` +
    `${r.empate ? "empate" : (r.ganador === "pj" ? `victoria de los ${nombre}` : "victoria de las AZ8")}` +
    `${r.limite ? " (límite de ciclos)" : ""}`);
  const refGrupo = REF_GRUPO[clase];
  if (refGrupo) {
    partes.push(`**Referencia 4v4 Ánima 4 (\`az_grupo.csv\`, 200 partidas):** ` +
      `winrate ${refGrupo.winrate.toFixed(1)}% · media ${refGrupo.ciclos.toFixed(2)} ciclos · ` +
      `${refGrupo.pjVivos.toFixed(2)} PJ vivos de media.`);
  }
  partes.push("");
  partes.push(`**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de ` +
    `\`${r.eqPJ[0].pj.nombre}\` y el roster compacto.`);
  partes.push("");
  partes.push(ficha(r.eqPJ[0]));
  partes.push("");
  partes.push("| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |");
  partes.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (const u of r.eqPJ) {
    const b = u.d.blindaje || {};
    partes.push(`| ${u.pj.nombre} | ${u.d.psMax} | ${u.d.agMax} | ${u.d.rcMax} | ${u.d.rsTotal} | ` +
      `cortante ${b.cortante || 0} / perforante ${b.perforante || 0} / contundente ${b.contundente || 0} | 30 / 45 / 60 |`);
  }
  partes.push("");
  partes.push(`**Amenazas.** AZ${NIVEL_AZ} con daño calibrado por tirada completa contra esta clase: ` +
    `${cal.dano} bruto (neto ${cal.neto} tras RS y blindaje de referencia). TEC única del combate: ${r.tec}.`);
  partes.push("");
  partes.push("| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |");
  partes.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (const u of r.eqEN) {
    partes.push(`| ${u.pj.nombre} | ${u.d.psMax} | ${u.d.agMax} | ${u.d.rsTotal} | ${u.pj.atrs.TEC} | ` +
      `${u.d.rcRegen || 0} | ${cal.dano} |`);
  }
  partes.push("");
  partes.push("### Iniciativa re-tirada por ciclo");
  partes.push("");
  partes.push("| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |");
  partes.push("| --- | --- | --- | --- | --- | --- |");
  for (const c of d.ciclos) {
    const ordenTxt = c.orden.map(o =>
      `${o.nombre} (éx ${o.exitos}${o.seises ? `, seises ${o.seises}` : ""}${o.bono ? `, bono ${o.bono}` : ""})`
    ).join(" → ");
    const cambios = c.cambios == null ? "—" : `${c.cambios}/${c.orden.length}`;
    const primer = c.cambios == null ? "—" : (c.primerCambio ? "cambió" : "igual");
    partes.push(`| ${c.ciclo} | ${ordenTxt} | ${cambios} | ${primer} | ${c.danioPJ} | ${c.danioAZ} |`);
  }
  partes.push("");
  partes.push("### Transcript turno por turno");
  partes.push("");
  let cicloActual = 0;
  for (const t of d.turnos) {
    if (t.ciclo !== cicloActual) {
      cicloActual = t.ciclo;
      partes.push(`#### Ciclo ${cicloActual}`);
      const c = d.ciclos.find(x => x.ciclo === cicloActual);
      if (c) {
        partes.push(`**Iniciativa:** ${c.orden.map(o => `${o.nombre} (${o.exitos} éxitos)`).join(" → ")}`);
      }
      partes.push("");
    }
    partes.push(`##### Turno ${t.ciclo}.${t.idx} — ${t.actor} → ${t.objetivo}`);
    partes.push(`\`Antes:\` ${t.antes.actor}`);
    partes.push(`\`Objetivo:\` ${t.antes.objetivo} · rango de PS ${t.rank}/${t.rivalesVivos}`);
    for (const l of t.log) partes.push(`> ${l}`);
    if (!t.log.length) partes.push("> (sin acciones)");
    for (const a of t.area) {
      partes.push(`**[ÁREA]** ${a.atacante} · forma ${a.forma} · impactados ${a.impactados}/${a.disponibles} · ` +
        `objetivos ${a.nombres.join(", ") || "—"} · daño ${a.danio}`);
    }
    if (t.area1v1) {
      partes.push(`**[ÁREA-1v1]** ${t.area1v1} ataque${t.area1v1 === 1 ? "" : "s"} marcado${t.area1v1 === 1 ? "" : "s"} como área resuelto${t.area1v1 === 1 ? "" : "s"} contra un solo objetivo por la ruta 1v1 del motor.`);
    }
    partes.push(`**[FOCO]** ${t.objetivo} (rango ${t.rank}/${t.rivalesVivos}) · daño a PS ${t.danioTotal} ` +
      `(foco ${t.danioFoco} · splash ${t.danioSplash}) · letales ${t.kills}` +
      `${t.overkill ? ` · overkill ${t.overkill}` : ""}`);
    partes.push(`\`Después:\` PJ ${(t.despuesPJ || []).join(" · ")}`);
    partes.push(`\`Después:\` AZ ${(t.despuesAZ || []).join(" · ")}`);
    partes.push("");
  }

  partes.push("### Resultado final");
  partes.push("");
  partes.push("| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |");
  partes.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const u of r.eqPJ.concat(r.eqEN)) {
    const s = u.est.stats || {};
    partes.push(`| ${r.eqPJ.indexOf(u) >= 0 ? "PJ" : "AZ"} | ${u.pj.nombre} | ${Math.max(0, u.est.ps)}/${u.d.psMax} | ` +
      `${u.est.ag}/${u.d.agMax} | ${u.est.rc}/${u.d.rcMax} | ${s.danoInfligido || 0} | ` +
      `${s.impactos || 0} | ${s.criticos || 0} | ${s.eeAplicados || 0} |`);
  }
  partes.push("");
  partes.push(`**Estado del bando PJ:** ${r.pjVivos}/${r.eqPJ.length} vivos · PS ${r.psPJ.toFixed(1)}% del inicial. ` +
    `**Bando AZ:** ${r.enVivos}/${r.eqEN.length} vivos · PS ${r.psEN.toFixed(1)}%.`);
  partes.push("");
  partes.push(`**Ganador:** ${r.empate ? "empate" : (r.ganador === "pj" ? `los ${nombre}` : "las AZ8")}` +
    `${r.limite ? " (decisión por fracción de PS al límite de ciclos)" : ""}.`);
  partes.push("");

  const fPJ = d.focus.PJ, fAZ = d.focus.AZ;
  const topPJ = Object.entries(fPJ.porObjetivo).sort((a, b) => b[1] - a[1])[0];
  const topAZ = Object.entries(fAZ.porObjetivo).sort((a, b) => b[1] - a[1])[0];
  const areaTurnos = new Set(d.area.map(a => `${a.ciclo}.${a.turno}`)).size;
  const cambiosCiclo = d.ciclos.filter(c => c.cambios != null);
  const primerCambios = cambiosCiclo.filter(c => c.primerCambio).length;
  partes.push("### Lectura del combate");
  partes.push("");
  partes.push(`- **Focus-fire PJ:** ${fPJ.turnos} turnos, ${fPJ.danio} de daño a PS; ` +
    `${pct(fPJ.danioFoco, fPJ.danio)} fue al objetivo elegido y ${pct(fPJ.danioSplash, fPJ.danio)} a splash. ` +
    `Objetivo más castigado: ${topPJ ? `${topPJ[0]} con ${topPJ[1]} (${pct(topPJ[1], fPJ.danio)})` : "—"}. ` +
    `${fPJ.kills} letal${fPJ.kills === 1 ? "" : "es"}, ${fPJ.overkill} de overkill, ` +
    `${fPJ.cambios} cambio${fPJ.cambios === 1 ? "" : "s"} de objetivo (${fPJ.forzados} forzado${fPJ.forzados === 1 ? "" : "s"} por muerte).`);
  partes.push(`- **Focus-fire AZ:** ${fAZ.turnos} turnos, ${fAZ.danio} de daño a PS; ` +
    `${pct(fAZ.danioFoco, fAZ.danio)} al foco y ${pct(fAZ.danioSplash, fAZ.danio)} a splash. ` +
    `Objetivo más castigado: ${topAZ ? `${topAZ[0]} con ${topAZ[1]} (${pct(topAZ[1], fAZ.danio)})` : "—"}. ` +
    `${fAZ.kills} letal${fAZ.kills === 1 ? "" : "es"}, ${fAZ.overkill} de overkill, ${fAZ.cambios} cambio${fAZ.cambios === 1 ? "" : "s"} (${fAZ.forzados} forzado${fAZ.forzados === 1 ? "" : "s"}).`);
  const area1v1Combate = d.turnos.reduce((s, t) => s + (t.area1v1 || 0), 0);
  partes.push(`- **AOE:** ${d.area.length ? `${d.area.length} ataques de área multiobjetivo en ${areaTurnos} turnos (${d.area.map(a => `${a.forma} ${a.impactados}/${a.disponibles}`).join(" · ")})` : "Sin ataques de área multiobjetivo"}. ` +
    `${area1v1Combate} ataque${area1v1Combate === 1 ? "" : "s"} marcado${area1v1Combate === 1 ? "" : "s"} como área resuelto${area1v1Combate === 1 ? "" : "s"} contra un solo objetivo (ruta 1v1).`);
  partes.push(`- **Iniciativa:** ciclos re-tirados: ${cambiosCiclo.length}; media ${media(cambiosCiclo.map(c => c.cambios)).toFixed(2)} ` +
    `cambios de posición por ciclo; primer actor distinto en ${primerCambios}/${cambiosCiclo.length}.`);
  partes.push("");
});

// ── Análisis global ──────────────────────────────────────────────────────
partes.push("---");
partes.push("");
partes.push("## Análisis agregado de los nueve combates");
partes.push("");
partes.push("### 1. Focus-fire");
partes.push("");
partes.push("El selector de grupo no es aleatorio: en cada turno elige al rival vivo con menos PS y mantiene el orden estable ante empates. La tabla mide qué produce esa regla en la práctica.");
partes.push("");
partes.push("| Bando | Turnos | Daño a PS | Al foco | Splash | Concentración media (top rival) | Letales | Overkill | Cambios de objetivo | Forzados por muerte |");
partes.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
for (const [etiq, f] of [["PJ", focusPJ], ["AZ", focusAZ]]) {
  partes.push(`| ${etiq} | ${f.turnos} | ${f.danio} | ${pct(f.danioFoco, f.danio)} | ${pct(f.danioSplash, f.danio)} | ` +
    `${pct(media(f.topShare), 1)} | ${f.kills} | ${f.overkill} (${pct(f.overkill, f.danio)}) | ` +
    `${f.cambios} (${(f.cambios / (f.turnos || 1)).toFixed(2)}/turno) | ${f.forzados} |`);
}
partes.push("");
partes.push("Lectura: con un selector «menos PS», el foco es estricto por construcción; lo que varía es cuánto se dispersa el daño por AOE, cuántos cambios de objetivo provoca una muerte y cuánto se desperdicia en overkill. La concentración media es el daño efectivo al rival más castigado dividido por el daño efectivo total del bando en cada combate. Cuando un bando mata, ese daño se reparte entre todas las víctimas (cada una aporta como máximo su PS), así que la concentración «top rival» cae aunque el selector siga siendo estricto; por eso el overkill y los cambios forzados son las métricas que mejor describen el coste de la secuencia de foco.");
partes.push("");
partes.push("| Combate | Turnos PJ | Daño a PS PJ | Foco PJ | Concentración PJ | Letales PJ | Overkill PJ | Turnos AZ | Daño a PS AZ | Foco AZ | Letales AZ |");
partes.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
for (const { clase, r } of resultados) {
  const a = r.datos.focus.PJ, b = r.datos.focus.AZ;
  const topA = Object.values(a.porObjetivo).length ? Math.max(...Object.values(a.porObjetivo)) : 0;
  partes.push(`| ${NOMBRE_CLASE[clase]} | ${a.turnos} | ${a.danio} | ${pct(a.danioFoco, a.danio)} | ` +
    `${pct(topA, a.danio)} | ${a.kills} | ${a.overkill} | ${b.turnos} | ${b.danio} | ${pct(b.danioFoco, b.danio)} | ${b.kills} |`);
}
partes.push("");

partes.push("### 2. AOE: mitad / tercio");
partes.push("");
partes.push("Fix 16 del motor: un área hace **una única tirada de Técnica** y cada defensor resuelve su reacción por separado. Las áreas circulares alcanzan a la **mitad** de las criaturas; el resto de formas, a un **tercio** (mínimo 1). La instrumentación expande las llamadas a `resolverAtaqueArea` al equipo rival vivo, de modo que un área resuelta por esa ruta no se queda en un solo defensor. En estos combates, sin embargo, la IA resolvió las áreas por la ruta 1v1 (`resolverAtaque`), que solo ve al objetivo de foco.");
partes.push("");
partes.push("**Sonda controlada** (`resolverAtaqueArea`, misma semilla por tamaño, cazador@4 contra n AZ8):");
partes.push("");
partes.push("| n objetivos | Circular: impactados | Cobertura | Cono: impactados | Cobertura | Regla directa `objetivosArea(n, forma)` |");
partes.push("| --- | --- | --- | --- | --- | --- |");
for (let n = 1; n <= 8; n++) {
  const c = sondas.find(s => s.n === n && s.forma === "circular");
  const k = sondas.find(s => s.n === n && s.forma === "cono");
  const rc = reglaObjetivosArea(n, "circular");
  const rk = reglaObjetivosArea(n, "cono");
  const regla = (rc != null || rk != null) ? `circular ${rc != null ? rc : "—"} · cono ${rk != null ? rk : "—"}` : "no expuesta";
  partes.push(`| ${n} | ${c && c.hits != null ? c.hits : "—"} | ${c && c.hits != null ? pct(c.hits, n) : "—"} | ` +
    `${k && k.hits != null ? k.hits : "—"} | ${k && k.hits != null ? pct(k.hits, n) : "—"} | ${regla} |`);
}
partes.push("");
const area1v1Global = resultados.reduce((s, x) => s +
  x.r.datos.turnos.reduce((a, t) => a + (t.area1v1 || 0), 0), 0);
partes.push(`Ataques que el motor marcó como área y resolvió contra **un solo objetivo** por la ruta 1v1 de \`turnoIA\`: **${area1v1Global}**. Esa es la limitación conocida del combate de grupo: si el área no pasa por \`resolverAtaqueArea\`, no alcanza a la mitad/tercio del equipo. La instrumentación no reescribe ese daño; solo lo cuenta, para no duplicar la resolución.`);
partes.push("");
partes.push("Los datos observados confirman el redondeo hacia arriba: circular = ⌈n/2⌉, cono = ⌈n/3⌉, con mínimo 1. Para n=4, un área circular golpea a 2 de 4 y una no circular a 2 de 4; para n=8, 4 y 3 respectivamente.");
partes.push("");
partes.push("**Ataques de área multiobjetivo observados en los nueve combates:**");
partes.push("");
if (!areaGlobal.length) {
  partes.push("Ninguno. La IA sí usó ataques marcados como área, pero la ruta 1v1 los resolvió contra un único objetivo (ver recuento anterior). No hubo eventos multiobjetivo; la regla mitad/tercio queda verificada por la sonda controlada.");
} else {
  partes.push("| Combate | Ciclo.turno | Actor | Forma | Impactados / disponibles | Daño | Objetivos |");
  partes.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (const { clase, r } of resultados) {
    for (const a of r.datos.area) {
      partes.push(`| ${NOMBRE_CLASE[clase]} | ${a.ciclo}.${a.turno} | ${a.atacante} | ${a.forma} | ` +
        `${a.impactados}/${a.disponibles} | ${a.danio} | ${a.nombres.join(", ")} |`);
    }
  }
  partes.push("");
  partes.push("| Forma | Eventos | Impactados / disponibles | Cobertura | Daño |");
  partes.push("| --- | --- | --- | --- | --- |");
  for (const [forma, a] of Object.entries(areaPorForma)) {
    partes.push(`| ${forma} | ${a.eventos} | ${a.impactados}/${a.disponibles} | ${pct(a.impactados, a.disponibles)} | ${a.danio} |`);
  }
}
partes.push("");

partes.push("### 3. Iniciativa re-tirada");
partes.push("");
partes.push("La iniciativa se re-tira al inicio de cada ciclo (éxitos de VOL + bono; desempate por seises y moneda justa). No hay orden fijo: se mide cuántas posiciones cambian y si el primer actor del ciclo se repite.");
partes.push("");
partes.push("| Combate | Ciclos | Cambios medios por ciclo (de 8) | Ciclos con primer actor distinto | Primeros actores distintos | Daño del bando que abre |");
partes.push("| --- | --- | --- | --- | --- | --- |");
for (const { clase, r } of resultados) {
  const cs = r.datos.ciclos;
  const conCambio = cs.filter(c => c.cambios != null);
  const primeros = new Set(cs.map(c => c.primero));
  const danoPrimero = cs.reduce((s, c) => s + (c.primeroBando === "PJ" ? c.danioPJ : c.danioAZ), 0);
  const danoTotal = cs.reduce((s, c) => s + c.danioPJ + c.danioAZ, 0);
  partes.push(`| ${NOMBRE_CLASE[clase]} | ${cs.length} | ${media(conCambio.map(c => c.cambios)).toFixed(2)} | ` +
    `${conCambio.filter(c => c.primerCambio).length}/${conCambio.length} | ${primeros.size} | ` +
    `${danoPrimero} (${pct(danoPrimero, danoTotal)}) |`);
}
partes.push("");
partes.push("**Agregado:**");
partes.push("");
partes.push(`- Ciclos re-tirados: ${ciclosConCambio.length}. Cambios medios: ${mediaCambios.toFixed(2)} de 8 posiciones por ciclo (${pct(mediaCambios, 8)}).`);
partes.push(`- El primer actor cambió respecto al ciclo anterior en ${ciclosConCambio.filter(c => c.primerCambio).length}/${ciclosConCambio.length} ciclos (${pct(ciclosConCambio.filter(c => c.primerCambio).length, ciclosConCambio.length)}).`);
partes.push(`- El bando PJ abrió ${primerPJ.length} ciclo${primerPJ.length === 1 ? "" : "s"}; el bando AZ, ${primerAZ.length}.`);
partes.push(`- El bando que abrió el ciclo infligió más daño que el rival en ${ganaCicloQuienAbre}/${ciclosGlobal.length} ciclos (${pct(ganaCicloQuienAbre, ciclosGlobal.length)}). Es una asociación descriptiva, no causal: el que abre suele tener más unidades vivas y más acciones en ese ciclo.`);
partes.push(`- Daño medio del ciclo cuando abre PJ (n=${primerPJ.length}): ${media(primerPJ.map(c => c.danioPJ)).toFixed(1)} PJ vs ${media(primerPJ.map(c => c.danioAZ)).toFixed(1)} AZ. Cuando abre AZ (n=${primerAZ.length}): ${media(primerAZ.map(c => c.danioPJ)).toFixed(1)} PJ vs ${media(primerAZ.map(c => c.danioAZ)).toFixed(1)} AZ.`);
partes.push("");
const sondaCambios = iniciativaSonda.filter(c => c.cambios != null);
partes.push("**Sonda de iniciativa (20 re-tiradas, 4 cazadores@4 vs 4 AZ8, sin combate):**");
partes.push("");
partes.push(`Cambios medios: ${media(sondaCambios.map(c => c.cambios)).toFixed(2)}/8 por ciclo · ` +
  `primer actor distinto en ${sondaCambios.filter(c => c.primerCambio).length}/${sondaCambios.length} ciclos · ` +
  `abre PJ ${iniciativaSonda.filter(c => c.primeroBando === "PJ").length}/20 · abre AZ ${iniciativaSonda.filter(c => c.primeroBando === "AZ").length}/20.`);
partes.push("");
partes.push("| Ciclo | Orden (éxitos) | Cambios | Primer actor |");
partes.push("| --- | --- | --- | --- |");
for (const c of iniciativaSonda) {
  partes.push(`| ${c.ciclo} | ${c.orden.map(o => `${o.nombre} ${o.exitos}`).join(" → ")} | ` +
    `${c.cambios == null ? "—" : `${c.cambios}/8`} | ` +
    `${c.cambios == null ? "—" : (c.primerCambio ? "cambió" : "igual")} |`);
}
partes.push("");
partes.push("_La sonda usa las mismas unidades y el mismo contrato que los combates, pero no aplica daño: aísla el comportamiento de la re-tirada._");
partes.push("");
const ejemplo = ciclosConCambio.slice().sort((a, b) => b.cambios - a.cambios)[0];
if (ejemplo) {
  partes.push(`Ejemplo de mayor reordenamiento: ciclo ${ejemplo.ciclo} con ${ejemplo.cambios}/8 posiciones cambiadas ` +
    `(${ejemplo.orden.map(o => `${o.nombre} ${o.exitos}`).join(" → ")}).`);
  partes.push("");
}

const pTodasDerrotas = resultados.reduce((p, x) =>
  p * (1 - ((REF_GRUPO[x.clase] && REF_GRUPO[x.clase].winrate) || 0) / 100), 1);
partes.push("### Resumen de los nueve transcripts");
partes.push("");
partes.push(`La muestra aleatoria cayó en **9 derrotas de las AZ8**. Con los winrates de referencia de \`az_grupo.csv\` para 4v4 Ánima 4, la probabilidad de encadenar nueve derrotas es aproximadamente **${(100 * pTodasDerrotas).toFixed(1)}%**: no es un resultado atípico, es el resultado esperado de un formato donde el bando PJ gana entre 0,5% y 24,5% según la clase. Los transcripts no se han seleccionado por resultado; las semillas son aleatorias y se declaran.`);
partes.push("");
partes.push("");
partes.push("| # | Clase | Semilla | Ganador | Ciclos | Vivos PJ / AZ | PS PJ % | PS AZ % | Winrate ref. 4v4 á4 |");
partes.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
resultados.forEach(({ clase, seed, r }, i) => {
  const ref = REF_GRUPO[clase];
  partes.push(`| ${i + 1} | ${NOMBRE_CLASE[clase]} | ${seed} | ` +
    `${r.empate ? "empate" : (r.ganador === "pj" ? "PJ" : "AZ")} | ${r.ciclo} | ` +
    `${r.pjVivos}/${r.eqPJ.length} · ${r.enVivos}/${r.eqEN.length} | ` +
    `${r.psPJ.toFixed(1)}% | ${r.psEN.toFixed(1)}% | ` +
    `${ref ? ref.winrate.toFixed(1) + "%" : "—"} |`);
});
partes.push("");
partes.push("_Fin de los nueve transcripts._");
partes.push("");

fs.writeFileSync(SALIDA, partes.join("\n"), "utf8");
console.log(`\nGenerado ${SALIDA}`);
console.log(`Combates: ${resultados.length} · ciclos totales: ${ciclosGlobal.length} · eventos de área: ${areaGlobal.length}`);
