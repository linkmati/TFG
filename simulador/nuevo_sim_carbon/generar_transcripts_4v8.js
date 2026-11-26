#!/usr/bin/env node
/* generar_transcripts_4v8.js — 9 transcripts aleatorios 4v8 Carbono.
 *
 * Escenario: 4 PJ (Ánima 4) vs 8 amenazas AZ4.
 *   · Party de 4 clases distintas sorteada de las 9 clases Carbono.
 *   · Enemigos: 8 × AZ4 con la tabla canónica 0.14 (AZ20, la misma que
 *     az_grupo.js) y daño calibrado contra la party (media de los 4 PJ).
 *   · Contrato de grupo idéntico a az_grupo.js: TEC única, RS uniforme,
 *     aliados reales, iniciativa re-tirada cada ciclo, focus-fire al de
 *     menor PS, límite 40 ciclos, desempate por fracción de PS.
 *
 * Los originales NO se tocan: el stack se carga en un contexto `vm` aislado
 * y la instrumentación de `resolverAtaque` vive solo dentro de ese contexto.
 *
 * Salida: transcripts_4v8_9.md
 * Uso: node generar_transcripts_4v8.js [--master=20261115] [--out=...]
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const DIR = __dirname;
const argv = process.argv.slice(2);
function arg(nombre, def) {
  const pref = "--" + nombre + "=";
  const hit = argv.find(a => a.startsWith(pref));
  return hit ? hit.slice(pref.length) : def;
}
const MASTER = Math.floor(Number(arg("master", 20261115)) || 20261115);
const OUT = path.resolve(DIR, arg("out", "transcripts_4v8_9.md"));
const N_BATALLAS = 9;
const N_MC = Math.max(0, Math.floor(Number(arg("mc", 200)) || 200));
const ANIMA = 4;
const NIVEL_AZ = 4;
const N_PJ = 4;
const N_AZ = 8;

// ── Tabla AZ canónica 0.14 (20 niveles) · grupo/equipo.js ──────────────
// La tabla vive en el módulo compartido; aquí solo se consume.

const { pct, firmaArchivo } = require("./transcripts/sink.js");
const STACK = require("./transcripts/stack.js");
const grupoEquipo = require("./grupo/equipo.js");
const grupoBatalla = require("./grupo/batallaGrupo.js");
const { AZ20 } = grupoEquipo;
const { sumaPS, sumaPSMax } = grupoBatalla;

const CLASES_9 = ["cazador", "destructor", "guardian", "cronomante",
  "futurista", "chaman", "segador", "aberrante", "velocista"];

// ── Carga aislada del stack Carbono ─────────────────────────────────────
const ctx = { console };
vm.createContext(ctx);
const SOTS_CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES;
for (const f of SOTS_CORE_FILES) {
  vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
}
const ARCHIVOS = ["core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js",
  "grupo/equipo.js", "grupo/batallaGrupo.js", "motor_carbon.js"];
// Fase 6: orden canónico delegado a transcripts/stack.js.
STACK.cargarEnContexto({ vm, fs, path, dir: DIR, ctx }, ARCHIVOS);
const api = vm.runInContext(`({
  reglasCarbon, crearPJCarbon, crearUnidad, crearEnemigoMixto,
  semilla, tirar, pasivaSimDe, uniformarRSJugadorCarbon,
  danoMedioEnemigo, nombreEE, valoresArma, habilidadesConocidas,
  tieneEE, turnoIA,
  __rng: () => RNG(),
  CONSTRAINTS_9
})`, ctx);

const reglas = api.reglasCarbon();

// ── RNG del sorteo (reproducible por master) ────────────────────────────
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const sorteo = mulberry32(MASTER);

function elegirParty() {
  const pool = CLASES_9.slice();
  const party = [];
  for (let i = 0; i < N_PJ; i++) {
    const j = Math.floor(sorteo() * pool.length);
    party.push(pool.splice(j, 1)[0]);
  }
  return party;
}

// ── Instrumentación de resolverAtaque (solo contexto vm) ────────────────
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
          reacTxt +
          (r.contraataque ? " · contraataque −" + contra + " AG" : "");
      }
      r.log.push(linea);
    }
    return r;
  };
`, ctx);

// ── Utilidades de formato (pct/firmaArchivo: transcripts/sink.js) ───────
const r1 = n => (Math.round(n * 10) / 10).toString();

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
    partes.push(`${nombreEE(u, id)} ${cont[id]}/${reglas.eeUmbral}` +
      (activos[id] ? " contadores" : " (contadores, sin activar)"));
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
    ? "AP/AS se reinician al inicio"
    : `AP ${acc.ap ? "libre" : "gastada"} · AS ${acc.as ? "libre" : "gastada"} · ` +
      `compradas ${e.aaUsadas || 0}/${reglas.maxAATurno}`;
  return `\`${etiqueta} · PS ${e.ps}/${u.d.psMax} · AG ${e.ag}/${u.d.agMax} · RC ${e.rc}/${u.d.rcMax} · ` +
    `${acciones} · EE: ${listaEE(u)} · buffs: ${listaBuffs(u)}\``;
}

function fichaPJ(u) {
  return grupoEquipo.fichaPJ(u, {
    valoresArma: (pj) => api.valoresArma(pj, reglas),
    armaCarbonId: "arma_carbon_30_45_60",
    conRC: false,
    etiquetaReparto: "reparto",
  });
}

// ── Construcción de equipos · grupo/equipo.js ───────────────────────────
function calibracionEnemigo(nivel, refs, r) {
  return grupoEquipo.calibracionEnemigo(nivel, refs, {
    az20: AZ20, reglas: r, danoMedioEnemigo: api.danoMedioEnemigo,
  });
}

function crearEquipoPJ(party, r) {
  return grupoEquipo.crearEquipoPJ(
    (cfg) => api.crearPJCarbon(cfg, r),
    party,
    { anima: ANIMA, nombre: (clase, i) => `${nombreClase(clase)}#${i + 1}` }
  );
}

function crearEquipoAZ(nivel, n, dano, r) {
  return grupoEquipo.crearEquipoAZ(n, {
    nivel, dano, reglas: r,
    crearEnemigoMixto: api.crearEnemigoMixto, crearUnidad: api.crearUnidad,
  });
}

function capital(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
const NOMBRE_CLASE = {
  cazador: "Cazador", destructor: "Destructor", guardian: "Guardián",
  cronomante: "Cronomante", futurista: "Futurista", chaman: "Chamán",
  segador: "Segador", aberrante: "Aberrante", velocista: "Velocista",
};
function nombreClase(id) { return NOMBRE_CLASE[id] || capital(id); }

// ── Contrato de grupo · grupo/equipo.js ─────────────────────────────────
function aplicarContratoGrupo(eqPJ, eqEN) {
  return grupoEquipo.aplicarContratoGrupo(eqPJ, eqEN, {
    uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon,
  });
}

// ── Iniciativa de grupo · grupo/batallaGrupo.js ─────────────────────────
function depsIniciativa(r) {
  return { tirar: api.tirar, pasivaSimDe: api.pasivaSimDe, rng: api.__rng, reglas: r };
}

// ── Batalla con transcript ──────────────────────────────────────────────
function batallaConTranscript(party, seed, numero, silencioso) {
  api.semilla(seed);
  const r = reglas;

  // Referencias para calibrar el daño AZ (RS uniforme ya aplicada).
  const refs = party.map(clase => {
    const u = api.crearPJCarbon({ clase, anima: ANIMA }, r);
    api.uniformarRSJugadorCarbon(u);
    return u;
  });
  const cal = calibracionEnemigo(NIVEL_AZ, refs, r);
  const eqPJ = crearEquipoPJ(party, r);
  const eqEN = crearEquipoAZ(NIVEL_AZ, N_AZ, cal.dano, r);
  const tec = aplicarContratoGrupo(eqPJ, eqEN);

  const todas = eqPJ.concat(eqEN);
  const lineas = silencioso ? { push() {} } : [];
  const muertes = [];
  const muertos = new Set();
  const soportePorClase = {};
  for (const u of eqPJ) {
    soportePorClase[u.pj.clase.id] = {
      clase: u.pj.clase.nombre, curado: 0, escudo: 0, inmunidades: 0,
      habilidades: 0, dano: 0, recibido: 0,
    };
  }

  const esPJ = u => eqPJ.indexOf(u) >= 0;
  const lado = u => esPJ(u) ? "PJ" : "AZ";

  let antesTurno = null;
  const res = grupoBatalla.batallaGrupo(eqPJ, eqEN, {
    reglas: r,
    tec,
    turnoIA: api.turnoIA,
    iniciativa: depsIniciativa(r),
    alIniciar() {
      lineas.push(`**Calibración AZ${NIVEL_AZ}:** daño bruto medio contra la party ` +
        `${r1(cal.bruto)} → aplicado ${cal.dano} por golpe · TEC única del combate ${tec}.`);
      lineas.push("");
    },
    alCiclo({ ciclo, orden }) {
      lineas.push(`#### Ciclo ${ciclo}`);
      lineas.push(`**Orden:** ${orden.map(u =>
        `${u.pj.nombre}${u.est.caido ? " (caído)" : ""}`).join(" → ")}.`);
      lineas.push("");
    },
    alTurno({ u, foe, i, ciclo }) {
      antesTurno = {
        dano: u.est.stats.danoInfligido,
        agGastado: u.est.stats.agGastado,
        rcGastado: u.est.stats.rcGastado,
        curado: u.est.stats.psCurado || 0,
        escudo: u.est.stats.escudoGenerado || 0,
        inm: u.est.stats.inmunidadesUsadas || 0,
        psFoe: foe.est.ps, agFoe: foe.est.ag, rcFoe: foe.est.rc,
        eeFoe: JSON.stringify(foe.est.eeContadores || {}),
      };

      lineas.push(`##### Turno ${ciclo}.${i + 1} — ${u.pj.nombre} (${lado(u)}) → ${foe.pj.nombre}`);
      lineas.push(estadoLinea(u, "Antes", true));
    },
    alFinTurno({ u, foe, i, ciclo, log }) {
      const antes = antesTurno;
      for (const l of log) lineas.push(`> ${l}`);
      if (!log.length) lineas.push("> (sin acciones)");

      const deltaDano = u.est.stats.danoInfligido - antes.dano;
      const deltaAg = u.est.stats.agGastado - antes.agGastado;
      const deltaRc = u.est.stats.rcGastado - antes.rcGastado;
      const deltaCur = (u.est.stats.psCurado || 0) - antes.curado;
      const deltaEsc = (u.est.stats.escudoGenerado || 0) - antes.escudo;
      const deltaInm = (u.est.stats.inmunidadesUsadas || 0) - antes.inm;
      const dPS = foe.est.ps - antes.psFoe;
      const dAG = foe.est.ag - antes.agFoe;
      const dRC = foe.est.rc - antes.rcFoe;
      const sd = v => v === 0 ? "0" : `${v < 0 ? "−" : "+"}${Math.abs(v)}`;
      lineas.push(`**Balance:** daño ${deltaDano} (rival PS ${sd(dPS)} · AG ${sd(dAG)} · ` +
        `RC ${sd(dRC)}) · AG gastado ${deltaAg} · RC gastado ${deltaRc} ` +
        `(RC ${antes.rcFoe === undefined ? "" : ""}${u.est.rc}/${u.d.rcMax})` +
        (deltaCur ? ` · curación +${deltaCur}` : "") +
        (deltaEsc ? ` · escudo +${deltaEsc}` : "") +
        (deltaInm ? ` · inmunidades −${deltaInm}` : ""));
      lineas.push(estadoLinea(u, "Después", false));

      if (esPJ(u)) {
        const s = soportePorClase[u.pj.clase.id];
        if (s) {
          s.curado += deltaCur;
          s.escudo += deltaEsc;
          s.inmunidades += deltaInm;
          s.habilidades += 1;
          s.dano += deltaDano;
          s.recibido += 0;
        }
      }

      // Muertes nuevas (incluidas las del propio turno por daño verdadero).
      for (const x of todas) {
        if (x.est.caido && !muertos.has(x)) {
          muertos.add(x);
          const m = { ciclo, turno: i + 1, nombre: x.pj.nombre, lado: lado(x) };
          muertes.push(m);
          lineas.push(`**[MUERTE]** ${x.pj.nombre} (${lado(x)}) cae en el ciclo ${ciclo}, turno ${i + 1}.`);
        }
      }
      lineas.push("");
    },
    alFinCiclo() { lineas.push(""); },
  });

  // Recuento final por clase: se lee de las stats acumuladas de la unidad,
  // no de los deltas de turno (una reacción fuera de su turno también cuenta).
  for (const u of eqPJ) {
    const s = soportePorClase[u.pj.clase.id];
    if (!s) continue;
    s.curado = u.est.stats.psCurado || 0;
    s.escudo = u.est.stats.escudoGenerado || 0;
    s.inmunidades = u.est.stats.inmunidadesUsadas || 0;
    s.habilidades = u.est.stats.habilidadesUsadas || 0;
    s.dano = u.est.stats.danoInfligido || 0;
    s.recibido = u.est.stats.danoRecibido || 0;
  }

  const psPJ = sumaPS(eqPJ);
  const psPJMax = sumaPSMax(eqPJ);
  const psEN = sumaPS(eqEN);
  const psENMax = sumaPSMax(eqEN);

  const statsPJ = eqPJ.reduce((a, u) => ({
    dano: a.dano + (u.est.stats.danoInfligido || 0),
    recibido: a.recibido + (u.est.stats.danoRecibido || 0),
    curado: a.curado + (u.est.stats.psCurado || 0),
    escudo: a.escudo + (u.est.stats.escudoGenerado || 0),
    inm: a.inm + (u.est.stats.inmunidadesUsadas || 0),
    habilidades: a.habilidades + (u.est.stats.habilidadesUsadas || 0),
    rcGastado: a.rcGastado + (u.est.stats.rcGastado || 0),
  }), { dano: 0, recibido: 0, curado: 0, escudo: 0, inm: 0, habilidades: 0, rcGastado: 0 });

  return {
    numero, seed, party, tec, cal, eqPJ, eqEN,
    ciclo: res.ciclo, ganador: res.ganador, empate: res.empate, limite: res.limite,
    psPJ, psPJMax, psEN, psENMax,
    pjVivos: res.pjVivos, enVivos: res.enVivos,
    muertes, statsPJ, soportePorClase,
    lineas,
  };
}

// ── Análisis agregado ───────────────────────────────────────────────────
function analizar(batallas) {
  const n = batallas.length;
  const victorias = batallas.filter(b => b.ganador === "pj").length;
  const derrotas = batallas.filter(b => b.ganador === "enemigo").length;
  const tablas = batallas.filter(b => b.empate).length;
  const limites = batallas.filter(b => b.limite).length;
  const media = arr => arr.reduce((s, v) => s + v, 0) / (arr.length || 1);
  const mediana = arr => {
    const s = arr.slice().sort((a, b) => a - b);
    if (!s.length) return 0;
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };

  const ciclos = batallas.map(b => b.ciclo);
  const psPJpct = batallas.map(b => 100 * b.psPJ / b.psPJMax);
  const psENpct = batallas.map(b => 100 * b.psEN / b.psENMax);
  const vivosPJ = batallas.map(b => b.pjVivos);
  const vivosEN = batallas.map(b => b.enVivos);
  const muertesTot = batallas.map(b => b.muertes.length);
  const muertesPJ = batallas.map(b => b.muertes.filter(m => m.lado === "PJ").length);
  const muertesEN = batallas.map(b => b.muertes.filter(m => m.lado === "AZ").length);
  // Muertes/ciclo agregadas: total de muertes / total de ciclos (no media de
  // ratios, para que PJ + AZ sume exactamente el total).
  const totalCiclos = ciclos.reduce((s, v) => s + v, 0) || 1;
  const mpjCicloAgr = muertesPJ.reduce((s, v) => s + v, 0) / totalCiclos;
  const mazCicloAgr = muertesEN.reduce((s, v) => s + v, 0) / totalCiclos;
  const mtotCicloAgr = muertesTot.reduce((s, v) => s + v, 0) / totalCiclos;
  const primeraMuerte = batallas.map(b => b.muertes.length ? Math.min(...b.muertes.map(m => m.ciclo)) : null);

  const soporte = batallas.map(b => ({
    curado: b.statsPJ.curado,
    escudo: b.statsPJ.escudo,
    inm: b.statsPJ.inm,
    total: b.statsPJ.curado + b.statsPJ.escudo,
    pct: 100 * (b.statsPJ.curado + b.statsPJ.escudo) / (b.psPJMax || 1),
  }));

  // Presión: daño (AG+PS) por ciclo como % del pool de PS del bando.
  const presionPJ = batallas.map(b => 100 * b.statsPJ.recibido / (b.psPJMax || 1) / b.ciclo);
  const presionAZ = batallas.map(b => 100 * b.statsPJ.dano / (b.psENMax || 1) / b.ciclo);
  const cobertura = batallas.map(b => b.statsPJ.recibido
    ? 100 * (b.statsPJ.curado + b.statsPJ.escudo) / b.statsPJ.recibido : 0);

  // Soporte por clase, agregado.
  const porClase = {};
  for (const b of batallas) {
    for (const id of Object.keys(b.soportePorClase)) {
      const s = b.soportePorClase[id];
      if (!porClase[id]) porClase[id] = {
        clase: s.clase, apariciones: 0, curado: 0, escudo: 0, inm: 0,
        dano: 0, recibido: 0, pjVivos: 0, ciclos: 0,
      };
      const p = porClase[id];
      p.apariciones++;
      p.curado += s.curado;
      p.escudo += s.escudo;
      p.inm += s.inmunidades;
      p.dano += s.dano;
      p.recibido += s.recibido;
    }
  }

  // Distribución de muertes por ciclo (todos los bandos).
  const porCiclo = {};
  for (const b of batallas) {
    for (const m of b.muertes) {
      porCiclo[m.ciclo] = (porCiclo[m.ciclo] || 0) + 1;
    }
  }

  return {
    n, victorias, derrotas, tablas, limites,
    winrate: victorias / n,
    ciclosMedia: media(ciclos), ciclosMediana: mediana(ciclos),
    ciclosMin: Math.min(...ciclos), ciclosMax: Math.max(...ciclos),
    psPJmedia: media(psPJpct), psENmedia: media(psENpct),
    vivosPJmedia: media(vivosPJ), vivosENmedia: media(vivosEN),
    muertesTotMedia: media(muertesTot), muertesPJmedia: media(muertesPJ),
    muertesENmedia: media(muertesEN),
    mpjCicloMedia: mpjCicloAgr, mazCicloMedia: mazCicloAgr,
    mtotCicloMedia: mtotCicloAgr,
    primeraMuerteMedia: media(primeraMuerte.filter(v => v != null)),
    soporteMedia: media(soporte.map(s => s.total)),
    soportePctMedia: media(soporte.map(s => s.pct)),
    presionPJMedia: media(presionPJ),
    presionAZMedia: media(presionAZ),
    coberturaSoporteMedia: media(cobertura),
    soporte, porClase, porCiclo,
  };
}

// ── Markdown ────────────────────────────────────────────────────────────
function construirMarkdown() {
  const batallas = [];
  for (let i = 0; i < N_BATALLAS; i++) {
    const party = elegirParty();
    const seed = MASTER + 1013 * (i + 1) + Math.floor(sorteo() * 100000);
    batallas.push(batallaConTranscript(party, seed, i + 1));
  }
  const A = analizar(batallas);

  // ── Muestra ampliada para robustez (sin transcripts) ──────────────────
  let MC = null;
  let mc = [];
  if (N_MC > 0) {
    const rng = mulberry32((MASTER ^ 0x9E3779B9) >>> 0);
    for (let i = 0; i < N_MC; i++) {
      const pool = CLASES_9.slice();
      const party = [];
      for (let k = 0; k < N_PJ; k++) {
        party.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
      }
      const seed = MASTER + 777777 + i * 37 + Math.floor(rng() * 100000);
      mc.push(batallaConTranscript(party, seed, i + 1, true));
    }
    MC = analizar(mc);
  }


  const L = [];
  L.push("# Transcripts Carbono — 9 combates aleatorios 4v8 (4 PJ Ánima 4 vs 8 AZ4)");
  L.push("");
  L.push(`Generado: ${new Date().toISOString()}`);
  L.push("");
  L.push(`Semilla maestra del sorteo: \`${MASTER}\` (party y semillas de combate derivadas; ` +
    `cada batalla declara su semilla y es reproducible).`);
  L.push("");
  L.push("Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → " +
    "`habilidades_9_carbon.js` → `motor_carbon.js`). Los archivos originales no se " +
    "modifican: el stack se carga en un contexto `vm` aislado y la instrumentación de " +
    "`resolverAtaque` vive solo ahí.");
  L.push("");
  L.push("## Configuración");
  L.push("");
  L.push("| Parámetro | Valor |");
  L.push("| --- | --- |");
  L.push("| Formato | 4 PJ vs 8 AZ (12 unidades) |");
  L.push("| PJ | 4 clases distintas sorteadas de las 9, todas Ánima 4 |");
  L.push("| Enemigos | 8 × AZ4 materializados con `crearEnemigoMixto`/`AMENAZAS` (335 PS · 165 AG · 211 RS · TEC 4), igual que `az_grupo.js` |");
  L.push("| Arma | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 |");
  L.push("| Economía | 1 AP + 1 AS libres; AP extra 60 AG, AS extra 20 AG, máximo 2 compradas |");
  L.push(`| Reacciones | Defensa −${reglas.agPorDefensa} AG · contraataque −${reglas.costeContraataque} AG |`);
  L.push(`| EE | Umbral ${reglas.eeUmbral} contadores · sin resistencia por atributo · Marca activa |`);
  L.push(`| Límite | ${reglas.maxCiclosAuto} ciclos; al agotarse gana la mayor fracción de PS |`);
  L.push("| Iniciativa | Re-tirada cada ciclo; bono por éxitos; desempate por seises y moneda |");
  L.push("| Objetivo | Focus-fire al enemigo vivo con menos PS |");
  L.push("| Contrato | TEC única del combate · RS del jugador uniforme · aliados = 3 en el bando PJ |");
  L.push("");
  L.push("### Cómo leer los transcripts");
  L.push("");
  L.push("- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC).");
  L.push("- `[RESULTADO]` línea añadida por instrumentación: tier, bruto, daño tras defensas, reparto AG/PS, coste de reacción y contraataque.");
  L.push("- `[MUERTE]` unidad que pasa a caída en ese turno.");
  L.push("- `**Balance:**` delta del turno: daño causado, PS/AG/RC del rival, AG y RC gastados, curación, escudo e inmunidades consumidas. El «daño» del motor suma AG + PS, no solo PS.");
  L.push("");
  L.push("### Nota de calibración");
  L.push("");
  const danosAZ = batallas.map(b => b.cal.dano);
  const dMin = Math.min(...danosAZ), dMax = Math.max(...danosAZ);
  L.push(`El daño de las 8 amenazas se calibra una vez por batalla contra la party real ` +
    `(media de los 4 PJ, con su RS uniforme y blindaje). El valor aplicado como \`dano\` ` +
    `de cada AZ ${dMin === dMax ? `es ${dMin} en todas las batallas` : `va de ${dMin} a ${dMax} según la party`}; el perfil enemigo reparte ese ` +
    `valor en básico/agravado/crítico y el bruto de un impacto es acumulativo entre tiers ` +
    `(por eso un crítico suma los tres tramos). La tabla AZ no declara armadura: blindaje 0, ` +
    `igual que el duelo canónico. La fila AZ4 se materializa con \`crearEnemigoMixto\` ` +
    `(AMENAZAS): 335 PS / 165 AG / 211 RS / TEC 4; la tabla AZ20 local de \`az_grupo.js\` ` +
    `solo aporta el RC por turno y el daño base de calibración, no los PS/AG/RS.`);
  L.push("");
  L.push("---");
  L.push("");
  L.push("## Resumen ejecutivo");
  L.push("");
  L.push(`**Dureza:** ${A.victorias} victorias, ${A.derrotas} derrotas y ${A.tablas} tablas ` +
    `en ${A.n} combates (winrate PJ ${(100 * A.winrate).toFixed(1)}%). ` +
    `${A.limites} combate(s) llegaron al límite de ${reglas.maxCiclosAuto} ciclos. ` +
    `Duración media ${r1(A.ciclosMedia)} ciclos (mediana ${r1(A.ciclosMediana)}, rango ` +
    `${A.ciclosMin}–${A.ciclosMax}). Al final queda de media el ${A.psPJmedia.toFixed(1)}% ` +
    `del PS del bando PJ y el ${A.psENmedia.toFixed(1)}% del PS enemigo; sobreviven ` +
    `${r1(A.vivosPJmedia)} de 4 PJ y ${r1(A.vivosENmedia)} de 8 AZ.`);
  L.push("");
  L.push(`**Muertes/ciclo:** ${r1(A.mtotCicloMedia)} muertes por ciclo en total ` +
    `(${r1(A.mazCicloMedia)} de AZ y ${r1(A.mpjCicloMedia)} de PJ). ` +
    `La primera muerte llega de media en el ciclo ${r1(A.primeraMuerteMedia)}.`);
  L.push("");
  L.push(`**Soporte:** el bando PJ genera de media ${Math.round(A.soporteMedia)} PS de ` +
    `recursos de soporte (curación + escudo) por combate, un ${A.soportePctMedia.toFixed(1)}% ` +
    `de su PS máximo, más ${r1(A.soporte.reduce((s, x) => s + x.inm, 0) / A.n)} inmunidades ` +
    `consumidas por combate.`);
  L.push("");
  L.push("---");
  L.push("");
  L.push("## Las 9 batallas");
  L.push("");
  L.push("| # | Semilla | Party (Ánima 4) | Resultado | Ciclos | PJ vivos | AZ vivos | PS PJ | PS AZ | Muertes | Muertes/ciclo | Soporte |");
  L.push("| --- | ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |");
  for (const b of batallas) {
    const res = b.empate ? "Tablas" : (b.ganador === "pj" ? "Victoria PJ" : "Derrota PJ");
    const m = b.muertes.length;
    L.push(`| ${b.numero} | \`${b.seed}\` | ${b.party.map(nombreClase).join(" · ")} | ${res}${b.limite ? " (límite)" : ""} | ` +
      `${b.ciclo} | ${b.pjVivos}/4 | ${b.enVivos}/8 | ${pct(b.psPJ, b.psPJMax)} | ` +
      `${pct(b.psEN, b.psENMax)} | ${m} | ${r1(m / b.ciclo)} | ` +
      `${Math.round(b.statsPJ.curado + b.statsPJ.escudo)} |`);
  }
  L.push("");
  L.push("---");
  L.push("");
  L.push("## Análisis");
  L.push("");
  L.push("### 1. Dureza");
  L.push("");
  L.push("| Métrica | Valor |");
  L.push("| --- | ---: |");
  L.push(`| Victorias / derrotas / tablas | ${A.victorias} / ${A.derrotas} / ${A.tablas} |`);
  L.push(`| Winrate PJ | ${(100 * A.winrate).toFixed(1)}% |`);
  L.push(`| Ciclos medios / mediana / rango | ${r1(A.ciclosMedia)} / ${r1(A.ciclosMediana)} / ${A.ciclosMin}–${A.ciclosMax} |`);
  L.push(`| PS PJ restante medio | ${A.psPJmedia.toFixed(1)}% |`);
  L.push(`| PS AZ restante medio | ${A.psENmedia.toFixed(1)}% |`);
  L.push(`| PJ vivos medios | ${r1(A.vivosPJmedia)} / 4 |`);
  L.push(`| AZ vivos medios | ${r1(A.vivosENmedia)} / 8 |`);
  L.push(`| Combates al límite | ${A.limites} / ${A.n} |`);
  L.push(`| Presión enemiga (AG+PS) por ciclo (% PS PJ) | ${A.presionPJMedia.toFixed(1)}% |`);
  L.push(`| Presión PJ (AG+PS) por ciclo (% PS AZ) | ${A.presionAZMedia.toFixed(1)}% |`);
  L.push("");
  L.push("**Lectura.** " + lecturaDureza(A));
  L.push("");
  L.push("### 2. Muertes por ciclo");
  L.push("");
  L.push("| Métrica | Valor |");
  L.push("| --- | ---: |");
  L.push(`| Muertes totales por combate | ${r1(A.muertesTotMedia)} |`);
  L.push(`| Muertes AZ por combate | ${r1(A.muertesENmedia)} |`);
  L.push(`| Muertes PJ por combate | ${r1(A.muertesPJmedia)} |`);
  L.push(`| Muertes totales / ciclo | ${r1(A.mtotCicloMedia)} |`);
  L.push(`| Muertes AZ / ciclo | ${r1(A.mazCicloMedia)} |`);
  L.push(`| Muertes PJ / ciclo | ${r1(A.mpjCicloMedia)} |`);
  L.push(`| Primera muerte (ciclo medio) | ${r1(A.primeraMuerteMedia)} |`);
  L.push("");
  L.push("**Muertes por ciclo (suma de las 9 batallas):**");
  L.push("");
  L.push("| Ciclo | Muertes |");
  L.push("| ---: | ---: |");
  const ciclosOrd = Object.keys(A.porCiclo).map(Number).sort((a, b) => a - b);
  for (const c of ciclosOrd) L.push(`| ${c} | ${A.porCiclo[c]} |`);
  L.push("");
  L.push("**Lectura.** " + lecturaMuertes(A));
  L.push("");
  L.push("### 3. Soporte");
  L.push("");
  L.push("Se llama **soporte** a los recursos que mantienen en pie al bando PJ: PS curado, " +
    "escudo temporal generado e inmunidades consumidas. En este motor 1v1 no existe cura " +
    "dirigida a aliados: cada PJ se sostiene a sí mismo, así que el soporte de grupo es la " +
    "suma del autosostén de los 4, más el escalado por `aliados = 3` que algunas habilidades " +
    "consumen. Se reporta tal cual, sin inventar curación de área.");
  L.push("");
  L.push("| Métrica | Valor |");
  L.push("| --- | ---: |");
  L.push(`| PS curado por combate | ${r1(A.soporte.reduce((s, x) => s + x.curado, 0) / A.n)} |`);
  L.push(`| Escudo generado por combate | ${r1(A.soporte.reduce((s, x) => s + x.escudo, 0) / A.n)} |`);
  L.push(`| Recursos de soporte por combate | ${r1(A.soporteMedia)} |`);
  L.push(`| Soporte como % del PS máximo de la party | ${A.soportePctMedia.toFixed(1)}% |`);
  L.push(`| Inmunidades consumidas por combate | ${r1(A.soporte.reduce((s, x) => s + x.inm, 0) / A.n)} |`);
  L.push(`| Cobertura del daño total recibido (cura + escudo) | ${A.coberturaSoporteMedia.toFixed(1)}% |`);
  L.push("");
  L.push("**Soporte por clase (agregado de las 9 batallas):**");
  L.push("");
  L.push("| Clase | Apariciones | PS curado | Escudo | Inmunidades | Daño hecho | Daño recibido |");
  L.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: |");
  const clasesOrd = Object.keys(A.porClase).sort((a, b) =>
    (A.porClase[b].curado + A.porClase[b].escudo) - (A.porClase[a].curado + A.porClase[a].escudo));
  for (const id of clasesOrd) {
    const p = A.porClase[id];
    L.push(`| ${p.clase} | ${p.apariciones} | ${p.curado} | ${p.escudo} | ${p.inm} | ${p.dano} | ${p.recibido} |`);
  }
  L.push("");
  L.push("**Lectura.** " + lecturaSoporte(A, batallas));
  L.push("");

  L.push("### 4. Robustez: muestra ampliada");
  L.push("");
  if (!MC) {
    L.push("_Muestra ampliada desactivada (`--mc=0`)._");
  } else {
    L.push(`Para que la dureza no dependa de 9 anécdotas, se repite el escenario con ` +
      `**${MC.n} combates** y party sorteada de nuevo en cada uno (mismo motor, mismas reglas).`);
    L.push("");
    L.push("| Métrica | Muestra ampliada |");
    L.push("| --- | ---: |");
    L.push(`| Combates | ${MC.n} |`);
    L.push(`| Victorias / derrotas / tablas | ${MC.victorias} / ${MC.derrotas} / ${MC.tablas} |`);
    L.push(`| Winrate PJ | ${(100 * MC.winrate).toFixed(1)}% |`);
    L.push(`| Ciclos medios / mediana | ${r1(MC.ciclosMedia)} / ${r1(MC.ciclosMediana)} |`);
    L.push(`| PS PJ restante medio | ${MC.psPJmedia.toFixed(1)}% |`);
    L.push(`| PS AZ restante medio | ${MC.psENmedia.toFixed(1)}% |`);
    L.push(`| Muertes totales / ciclo | ${r1(MC.mtotCicloMedia)} |`);
    L.push(`| Muertes PJ / ciclo | ${r1(MC.mpjCicloMedia)} |`);
    L.push(`| Muertes AZ / ciclo | ${r1(MC.mazCicloMedia)} |`);
    L.push(`| Primera muerte (ciclo medio) | ${r1(MC.primeraMuerteMedia)} |`);
    L.push(`| Soporte por combate | ${r1(MC.soporteMedia)} PS |`);
    L.push(`| Presión enemiga (AG+PS) por ciclo (% PS PJ) | ${MC.presionPJMedia.toFixed(1)}% |`);
    L.push(`| Presión PJ (AG+PS) por ciclo (% PS AZ) | ${MC.presionAZMedia.toFixed(1)}% |`);
    L.push(`| Soporte como % del PS máximo | ${MC.soportePctMedia.toFixed(1)}% |`);
    L.push(`| Cobertura del daño total recibido | ${MC.coberturaSoporteMedia.toFixed(1)}% |`);
    L.push("");
    L.push("**Lectura.** " + lecturaDureza(MC) + " " + lecturaMuertes(MC) + " " +
      lecturaSoporte(MC, mc));
  }
  L.push("");

  L.push("---");
  L.push("");
  L.push("## Transcripts");
  L.push("");

  for (const b of batallas) {
    const res = b.empate ? "Tablas" : (b.ganador === "pj" ? "Victoria PJ" : "Derrota PJ");
    L.push(`### Batalla ${b.numero} — ${b.party.map(nombreClase).join(" · ")} vs 8 AZ4`);
    L.push("");
    L.push(`**Semilla:** \`${b.seed}\` · **Resultado:** ${res}${b.limite ? " (límite de ciclos)" : ""} ` +
      `en **${b.ciclo} ciclos** · **PJ vivos:** ${b.pjVivos}/4 · **AZ vivos:** ${b.enVivos}/8 · ` +
      `**PS PJ:** ${pct(b.psPJ, b.psPJMax)} · **PS AZ:** ${pct(b.psEN, b.psENMax)}.`);
    L.push("");
    L.push(`**Muertes:** ${b.muertes.length} (${b.muertes.filter(m => m.lado === "PJ").length} PJ · ` +
      `${b.muertes.filter(m => m.lado === "AZ").length} AZ) → ${r1(b.muertes.length / b.ciclo)} muertes/ciclo.`);
    L.push("");
    L.push("#### Fichas de los PJ");
    L.push("");
    for (const u of b.eqPJ) {
      L.push(`**${u.pj.nombre}** — ${u.d.psMax} PS · ${u.d.agMax} AG · ${u.d.rcMax} RC · ` +
        `RS ${u.d.rsTotal}. Kit: ${api.habilidadesConocidas(u).map(h => h.nombre).join(", ") || "—"}.`);
      L.push("");
      L.push(fichaPJ(u));
      L.push("");
    }
    L.push("#### Amenazas");
    L.push("");
    const az = b.eqEN[0];
    L.push(`| Campo | Valor |`);
    L.push(`| --- | --- |`);
    L.push(`| Cantidad | 8 × ${az.pj.nombre.replace(/\.\d+$/, "")} |`);
    L.push(`| PS / AG / RS por amenaza | ${az.d.psMax} / ${az.d.agMax} / ${az.d.rsTotal} |`);
    L.push(`| RC por turno | ${az.d.rcRegen || az.pj.rcTurno || 0} |`);
    L.push(`| Daño calibrado | ${az.pj.dano} por golpe |`);
    L.push(`| TEC | ${az.pj.atrs.TEC} |`);
    L.push("");
    L.push("#### Combate");
    L.push("");
    for (const l of b.lineas) L.push(l);
    L.push("#### Cierre");
    L.push("");
    L.push(`- Resultado: **${res}** en ${b.ciclo} ciclos.`);
    L.push(`- PS restante: PJ ${b.psPJ}/${b.psPJMax} (${pct(b.psPJ, b.psPJMax)}) · ` +
      `AZ ${b.psEN}/${b.psENMax} (${pct(b.psEN, b.psENMax)}).`);
    L.push(`- Daño (AG+PS): PJ infligió ${b.statsPJ.dano}, recibió ${b.statsPJ.recibido}.`);
    L.push(`- Soporte PJ: ${b.statsPJ.curado} PS curado · ${b.statsPJ.escudo} escudo · ` +
      `${b.statsPJ.inm} inmunidades consumidas · ${b.statsPJ.habilidades} habilidades.`);
    L.push(`- Muertes: ${b.muertes.length ? b.muertes.map(m => `${m.nombre} (${m.lado}, c${m.ciclo})`).join(" · ") : "ninguna"}.`);
    L.push("");
    L.push("---");
    L.push("");
  }

  L.push("## Reproducibilidad");
  L.push("");
  L.push("```sh");
  L.push(`node generar_transcripts_4v8.js --master=${MASTER}`);
  L.push("```");
  L.push("");
  L.push("Firmas SHA-256 (primeros 16 hex) de los archivos del stack usados:");
  L.push("");
  for (const f of ARCHIVOS) L.push(`- \`${f}\`: \`${firmaArchivo(f, DIR)}\``);
  L.push("");
  L.push("Los originales no se modificaron; este generador solo añade " +
    "`generar_transcripts_4v8.js` y `transcripts_4v8_9.md`.");
  L.push("");

  return { texto: L.join("\n"), batallas, A, MC };
}

function lecturaDureza(A) {
  const wr = 100 * A.winrate;
  let nivel;
  if (wr === 0) nivel = "matanza: el 4v8 a igual nivel no se gana ninguna vez";
  else if (wr < 25) nivel = "muy dura: el bando PJ pierde la gran mayoría";
  else if (wr < 50) nivel = "dura: el bando PJ pierde más de lo que gana";
  else if (wr < 75) nivel = "competida: el bando PJ gana algo más de la mitad";
  else if (wr < 100) nivel = "favorable: el bando PJ gana la mayoría";
  else nivel = "trivial: el bando PJ gana siempre";
  const ps = A.psPJmedia;
  const sost = ps >= 60 ? "con margen amplio" : ps >= 35 ? "con margen ajustado"
    : ps >= 15 ? "al borde" : "sin margen";
  return `El escenario es **${nivel}**. La winrate es ${wr.toFixed(1)}% y el bando PJ ` +
    `termina ${sost} (${ps.toFixed(1)}% de PS). La duración media (${r1(A.ciclosMedia)} ciclos) ` +
    `y el ${r1(A.vivosPJmedia)}/4 de supervivientes indican ${A.ciclosMedia <= 4 ? "combates cortos y explosivos" : A.ciclosMedia <= 8 ? "combates de duración media" : "combates largos"} ` +
    `con ${A.limites} de ${A.n} al límite. La superioridad numérica 2:1 se traduce en ` +
    `ocho atacantes que se concentran en el PJ de menor PS y un pool enemigo de ` +
    `${8 * 335} PS repartido en 8 cuerpos (335 PS por AZ4). La presión enemiga de daño ` +
    `(AG+PS) es ` +
    `${A.presionPJMedia.toFixed(1)}% del PS del bando por ciclo, frente al ` +
    `${A.presionAZMedia.toFixed(1)}% que el bando PJ ejerce sobre el pool enemigo: ` +
    `${(A.presionPJMedia / (A.presionAZMedia || 1)).toFixed(1)}× más presión.`;
}

function lecturaMuertes(A) {
  const total = A.mtotCicloMedia;
  const ritmo = total >= 1.2 ? "ritmo alto de bajas" : total >= 0.7 ? "ritmo medio"
    : total >= 0.35 ? "ritmo bajo" : "ritmo muy bajo";
  return `El ritmo es **${ritmo}**: ${r1(total)} muertes por ciclo, con ` +
    `${r1(A.mazCicloMedia)} bajas AZ y ${r1(A.mpjCicloMedia)} bajas PJ por ciclo. ` +
    `La primera muerte llega de media en el ciclo ${r1(A.primeraMuerteMedia)}; ` +
    `${A.primeraMuerteMedia <= 2 ? "el combate entra en fase de bajas casi de inmediato" : "hay una fase inicial de desgaste antes de la primera baja"}. ` +
    `El foco de la IA (menor PS) concentra las muertes: no se reparte el daño, se derriba ` +
    `una pieza cada vez.`;
}

function lecturaSoporte(A, batallas) {
  const altos = batallas.filter(b => (b.statsPJ.curado + b.statsPJ.escudo) / b.psPJMax > 0.3).length;
  const nulos = batallas.filter(b => (b.statsPJ.curado + b.statsPJ.escudo) === 0).length;
  return `El soporte del bando PJ cubre de media el ${A.soportePctMedia.toFixed(1)}% de su ` +
    `PS máximo (${Math.round(A.soporteMedia)} PS por combate) y cubre solo el ` +
    `${A.coberturaSoporteMedia.toFixed(1)}% del daño total (AG+PS) recibido. ${altos} de ${A.n} ` +
    `combates superan el 30% de cobertura y ${nulos} no registran soporte. ` +
    `La curación y el escudo son autosostén: no hay cura a aliados en el motor, de modo ` +
    `que una party sin clases de sostén no puede compensar el foco enemigo. El soporte ` +
    `retrasa la muerte, pero no cambia el resultado cuando el daño entrante supera la ` +
    `cuota de mitigación por ciclo.`;
}

// ── Main ────────────────────────────────────────────────────────────────
const { texto } = construirMarkdown();
fs.writeFileSync(OUT, texto, "utf8");
console.log(`Escrito ${OUT} (${(Buffer.byteLength(texto) / 1024).toFixed(1)} KiB)`);
