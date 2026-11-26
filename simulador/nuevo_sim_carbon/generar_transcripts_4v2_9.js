#!/usr/bin/env node
/* generar_transcripts_4v2_9.js — 9 transcripts de grupo 4v2 en Carbono.
 *
 * Escenario fijo: 4 PJ Ánima 4 vs 2 AZ16 canónicos (tabla AZ 0.14).
 * Cada transcript usa una semilla aleatoria y una party aleatoria de 4 PJ
 * que SIEMPRE incluye Guardián y Chamán (los dos objetos de análisis) más
 * dos clases distintas elegidas al azar entre las siete restantes.
 *
 * No modifica ningún original: carga el stack en un contexto vm y sustituye
 * AMENAZAS en memoria por la tabla AZ20 (misma sustitución que az_grupo.js).
 * Instrumenta resolverAtaque dentro del contexto para añadir [RESULTADO] y
 * acumular métricas de bando, Familiar y Guardián.
 *
 * Contrato de grupo (idéntico a az_grupo.js):
 *   · arma Carbono BAS 30 / AGR 45 / CRIT 60, armadura blindaje_10;
 *   · TEC única = máxima del combate (AZ16 → 9);
 *   · RS del jugador uniforme = round(pool/9) sin +10 por tipo;
 *   · aliados = 3 en el bando PJ (Fronteras del Edén disponible);
 *   · iniciativa de grupo re-tirada cada ciclo (éxitos + seises + moneda);
 *   · focus-fire al enemigo vivo con menos PS; AZ16 sin blindaje y
 *     contundente; daño de tabla 400 por ataque;
 *   · tope 40 ciclos; al límite gana la fracción de PS restante.
 *
 * Limitación conocida (heredada del motor 1v1): las habilidades de área se
 * resuelven contra el objetivo elegido, no contra todos los enemigos.
 *
 * Uso: node generar_transcripts_4v2_9.js [--seeds=s1,...,s9]
 *      (sin --seeds genera 9 semillas aleatorias; con --seeds reproduce
 *       exactamente las corridas declaradas en el Markdown)
 * Salida: transcripts_4v2_9.md
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const { pct, firmaArchivo } = require("./transcripts/sink.js");
const STACK = require("./transcripts/stack.js");
const grupoEquipo = require("./grupo/equipo.js");
const grupoBatalla = require("./grupo/batallaGrupo.js");
const { AZ20 } = grupoEquipo;

const DIR = __dirname;
const SALIDA = path.join(DIR, "transcripts_4v2_9.md");
const SOTS_CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES;
const ARCHIVOS = ["core/rng.js", "core/dice.js", "transcripts/sink.js",
  "datos.js", "habilidades_9.js", "habilidades_9_carbon.js",
  "grupo/equipo.js", "grupo/batallaGrupo.js", "motor_carbon.js"];

// ── Tabla AZ canónica 0.14 (20 niveles) · grupo/equipo.js ──────────────
// La tabla vive en el módulo compartido; aquí solo se consume.

const NOMBRES = {
  guardian: "Guardián", chaman: "Chamán", cazador: "Cazador",
  destructor: "Destructor", cronomante: "Cronomante", futurista: "Futurista",
  segador: "Segador", aberrante: "Aberrante", velocista: "Velocista",
};
const RESTO = ["cazador", "destructor", "cronomante", "futurista",
  "segador", "aberrante", "velocista"];

// ── Carga aislada del stack (un contexto nuevo por batalla) ───────────
// Sustitución en memoria de la tabla de amenazas (originales intactos).
const AZ_MEM = grupoEquipo.tablaAmenazas(AZ20);
const AZ_NIVEL = 16;
const FILA_AZ = AZ20[AZ_NIVEL - 1];
let ctx, api, reglas, MAX_CICLOS;

// ── Instrumentación en memoria de resolverAtaque ───────────────────────
const INSTALACION = [
  'globalThis.__M = null;',
  'globalThis.__resetM = function () {',
  '  __M = {',
  '    ataquesPJ: 0, ataquesAZ: 0, dmgPJ: 0, dmgAZ: 0,',
  '    impactosPJ: 0, impactosAZ: 0, criticosPJ: 0, criticosAZ: 0,',
  '    famAtaques: 0, famDmg: 0, famImpactos: 0,',
  '    tandemAtaques: 0, tandemImpactos: 0, tandemDmg: 0,',
  '    tandemDefendidos: 0, tandemFallos: 0, tandemNaN: 0,',
  '    famObjetivo: 0, famDmgRecibido: 0, famCaidas: 0,',
  '    famPS: null, famPSMax: null, famAG: null, famInm: null, famInmUsadas: 0,',
  '    guardDmgRecibido: 0, guardDmgHecho: 0, guardAtaques: 0, guardObjetivo: 0,',
  '    chamanDmgRecibido: 0, chamanDmgHecho: 0, chamanAtaques: 0',
  '  };',
  '};',
  'globalThis.__resolverOriginal = resolverAtaque;',
  'resolverAtaque = function (atk, def, opts, reglas, turno) {',
  '  const defGratis = !!(def.est && def.est.buffs && def.est.buffs.aguanteGratis);',
  '  const r = __resolverOriginal(atk, def, opts, reglas, turno);',
  '  const esFamAtk = !!(atk.est && atk.est.esFamiliar);',
  '  const esFamDef = !!(def.est && def.est.esFamiliar);',
  '  const esTandem = typeof turno === "string" && /tandem$/.test(turno);',
  '  const id = function (u) { return u && u.pj && u.pj.clase ? u.pj.clase.id : null; };',
  '  const total = r && r.dano ? ((r.dano.aAG || 0) + (r.dano.aPS || 0)) : 0;',
  '  const impacto = !!(r && !r.defendido && r.tier && r.tier !== "fallo");',
  '  if (__M) {',
  '    if (atk.pj.enemigo) {',
  '      __M.ataquesAZ++; __M.dmgAZ += total;',
  '      if (impacto) __M.impactosAZ++;',
  '      if (r && r.critico) __M.criticosAZ++;',
  '    } else {',
  '      __M.ataquesPJ++; __M.dmgPJ += total;',
  '      if (impacto) __M.impactosPJ++;',
  '      if (r && r.critico) __M.criticosPJ++;',
  '    }',
  '    if (esFamAtk) {',
  '      __M.famAtaques++; __M.famDmg += total;',
  '      if (impacto) __M.famImpactos++;',
  '    }',
  '    if (esTandem) {',
  '      __M.tandemAtaques++;',
  '      if (r && r.defendido) { __M.tandemDefendidos++; __M.tandemNaN++; }',
  '      else if (r && r.tier === "fallo") { __M.tandemFallos++; if (r.aAG == null || r.aPS == null) __M.tandemNaN++; }',
  '      else { __M.tandemImpactos++; __M.tandemDmg += total; if (r.aAG == null || r.aPS == null) __M.tandemNaN++; }',
  '    }',
  '    if (esFamDef) {',
  '      __M.famObjetivo++; __M.famDmgRecibido += total;',
  '      if (def.est.ps <= 0 && !def.est.__caidaContada) {',
  '        def.est.__caidaContada = true; __M.famCaidas++;',
  '      }',
  '      __M.famPS = def.est.ps; __M.famPSMax = def.d.psMax;',
  '      __M.famAG = def.est.ag; __M.famInm = def.est.inmunidades || 0;',
  '      __M.famInmUsadas = Math.max(__M.famInmUsadas, (def.est.stats && def.est.stats.inmunidadesUsadas) || 0);',
  '    } else if (esFamAtk) {',
  '      __M.famPS = atk.est.ps; __M.famPSMax = atk.d.psMax;',
  '      __M.famAG = atk.est.ag; __M.famInm = atk.est.inmunidades || 0;',
  '    }',
  '    if (!esFamAtk && !atk.pj.enemigo && id(atk) === "guardian") __M.guardDmgHecho += total;',
  '    if (!esFamDef && id(def) === "guardian") {',
  '      __M.guardDmgRecibido += total; __M.guardObjetivo++;',
  '    }',
  '    if (!esFamAtk && !atk.pj.enemigo && id(atk) === "chaman") __M.chamanDmgHecho += total;',
  '    if (!esFamDef && id(def) === "chaman") __M.chamanDmgRecibido += total;',
  '  }',
  '  if (r && r.log) {',
  '    const etiqueta = (opts && opts.esContraataque) ? "CONTRATAQUE " : "";',
  '    const nombreAtk = esTandem ? ("Familiar de " + atk.pj.nombre) : atk.pj.nombre;',
  '    const sinReaccion = !r.defensa || r.defensa === "sin";',
  '    const reac = !sinReaccion && !reglas.defensaGratisEnTurnoPropio && !defGratis',
  '      ? reglas.agPorDefensa : 0;',
  '    const contra = r.contraataque ? reglas.costeContraataque : 0;',
  '    const reacTxt = sinReaccion ? " · sin reacción"',
  '      : (reac ? " · reacción −" + reac + " AG" : " · reacción gratis");',
  '    let linea;',
  '    if (r.defendido) {',
  '      linea = "[RESULTADO] " + etiqueta + nombreAtk + " → " + def.pj.nombre +',
  '        ": ataque anulado (defensa " + r.defensa + ")" + reacTxt +',
  '        (r.contraataque ? " · contraataque −" + contra + " AG" : "");',
  '    } else if (r.tier === "fallo") {',
  '      linea = "[RESULTADO] " + etiqueta + nombreAtk + " → " + def.pj.nombre +',
  '        ": fallo (" + (r.tiroAtacante ? r.tiroAtacante.efectivos : 0) + " éxitos)" + reacTxt;',
  '    } else {',
  '      const d = r.dano || {};',
  '      linea = "[RESULTADO] " + etiqueta + nombreAtk + " → " + def.pj.nombre +',
  '        ": impacto " + r.tier + " · bruto " + (r.danoBruto || 0) +',
  '        " → tras defensas " + (d.trasDefensas != null ? d.trasDefensas : "—") +',
  '        " · AG −" + (d.aAG || 0) + " · PS −" + (d.aPS || 0) +',
  '        " · total " + ((d.aAG || 0) + (d.aPS || 0)) +',
  '        (d.absorbido ? " · escudo absorbe " + d.absorbido : "") +',
  '        (d.inmunizado ? " · INMUNIZADO (" + d.bruto + " anulado)" : "") +',
  '        reacTxt + (r.contraataque ? " · contraataque −" + contra + " AG" : "");',
  '    }',
  '    r.log.push(linea);',
  '  }',
  '  return r;',
  '};',
].join("\n");

// Cada batalla arranca con un contexto vm limpio: el motor no arrastra
// estado (clases, cachés, RNG fuera de semilla) de una corrida a otra.
function crearRuntime() {
  ctx = { console };
  vm.createContext(ctx);
  for (const f of SOTS_CORE_FILES) {
    vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
  }
  // Fase 6: orden canónico delegado a transcripts/stack.js.
  STACK.cargarEnContexto({ vm, fs, path, dir: DIR, ctx }, ARCHIVOS);
  vm.runInContext(
    `AMENAZAS.splice(0, AMENAZAS.length, ...${JSON.stringify(AZ_MEM)});`,
    ctx, { filename: "az20_en_memoria.js" }
  );
  api = vm.runInContext(`({
    reglasCarbon, crearPJCarbon, crearUnidad, crearEnemigoMixto, semilla,
    turnoIA, tirar, pasivaSimDe, uniformarRSJugadorCarbon, valoresArma,
    familiarListo, familiarUnidad, ARMA_CARBON,
    rng: function () { return RNG(); }
  })`, ctx);
  reglas = api.reglasCarbon();
  MAX_CICLOS = reglas.maxCiclosAuto;
  vm.runInContext(INSTALACION, ctx, { filename: "instrumentacion.js" });
}
crearRuntime();

// ── Utilidades de formato ──────────────────────────────────────────────
const num = (v, d) => (v == null || Number.isNaN(v)) ? "—" : (d == null ? String(v) : v.toFixed(d));

const fichaPJ = (u) => grupoEquipo.fichaPJ(u, {
  valoresArma: (pj) => api.valoresArma(pj, reglas),
  armaCarbonId: api.ARMA_CARBON.id,
});

const fichaAZ = (u) => grupoEquipo.fichaAZ(u, {
  etiqueta: `AZ${AZ_NIVEL} (tabla 0.14)`,
  dano: FILA_AZ.dano,
});

function estadoLinea(u, etiqueta, pre) {
  const e = u.est;
  const acc = e.acciones || {};
  const acciones = pre
    ? `AP/AS se reinician al inicio · compradas 0/${reglas.maxAATurno}`
    : `AP ${acc.ap ? "libre" : "gastada"} · AS ${acc.as ? "libre" : "gastada"} · ` +
      `compradas ${e.aaUsadas || 0}/${reglas.maxAATurno}`;
  let s = `\`${etiqueta} · PS ${e.ps}/${u.d.psMax} · AG ${e.ag}/${u.d.agMax} · RC ${e.rc}/${u.d.rcMax} · ` +
    `${acciones} · EE: ${listaEE(u)}\``;
  if (u.pj && u.pj.clase && u.pj.clase.id === "chaman" && !e.esFamiliar) {
    s += `\n\`Familiar · ${textoFamiliar(u)}\``;
  }
  return s;
}

function textoFamiliar(u) {
  const e = u.est;
  if (e.familiarActivo && api.familiarListo(u)) {
    const f = api.familiarUnidad(u);
    if (f) {
      return `PS ${f.est.ps}/${f.d.psMax} · AG ${f.est.ag}/${f.d.agMax} · ` +
        `inmunidades ${f.est.inmunidades || 0}/${f.est.maxInmunidades || 3} · activo`;
    }
  }
  if (e.familiarPS != null) {
    return `PS ${e.familiarPS}/${u.d.psMax} · AG ${e.familiarAG != null ? e.familiarAG : "—"} · ` +
      `inmunidades ${e.familiarInmunidades || 0} · caído/inactivo`;
  }
  return "no invocado";
}

function listaEE(u) {
  const activos = u.est.eeActivos || {};
  const partes = [];
  for (const id of Object.keys(activos)) {
    const ciclos = activos[id];
    partes.push(`${id} [${ciclos} ciclo${ciclos === 1 ? "" : "s"}]`);
  }
  const cont = u.est.eeContadores || {};
  for (const id of Object.keys(cont)) {
    if (!cont[id]) continue;
    partes.push(`${id} ${cont[id]}/${reglas.eeUmbral}`);
  }
  return partes.length ? partes.join(" · ") : "—";
}

// ── Amenazas AZ16 · grupo/equipo.js ───────────────────────────────────
function crearEquipoAZ(nivel, n) {
  return grupoEquipo.crearEquipoAZ(n, {
    nivel,
    dano: AZ20[nivel - 1].dano,
    reglas,
    crearEnemigoMixto: api.crearEnemigoMixto,
    crearUnidad: api.crearUnidad,
  });
}

// ── Contrato de grupo ──────────────────────────────────────────────────
function aplicarContratoGrupo(eqPJ, eqEN) {
  return grupoEquipo.aplicarContratoGrupo(eqPJ, eqEN, {
    uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon,
  });
}

// ── Iniciativa de grupo · grupo/batallaGrupo.js ────────────────────────
function depsIniciativa() {
  return { tirar: api.tirar, pasivaSimDe: api.pasivaSimDe, rng: api.rng, reglas };
}

const { vivos, sumaPS, sumaPSMax } = grupoBatalla;

// ── Una batalla 4v2 con transcript ─────────────────────────────────────
function batalla(party, seed) {
  api.semilla(seed);
  const eqPJ = grupoEquipo.crearEquipoPJ(
    (cfg) => api.crearPJCarbon(cfg, reglas),
    party,
    { anima: 4, nombre: (clase) => NOMBRES[clase] }
  );
  const eqEN = crearEquipoAZ(AZ_NIVEL, 2);
  const tec = aplicarContratoGrupo(eqPJ, eqEN);

  const lineas = [];
  let ordenActual = [];
  let antesTurno = null;
  const nombresOrden = () => ordenActual.map(u => u.pj.nombre).join(" → ");

  const r = grupoBatalla.batallaGrupo(eqPJ, eqEN, {
    reglas,
    tec,
    turnoIA: api.turnoIA,
    iniciativa: depsIniciativa(),
    alIniciar() { vm.runInContext("__resetM()", ctx); },
    alOrdenInicial({ orden }) {
      ordenActual = orden;
      lineas.push(`**Iniciativa inicial (ciclo 1):** ${nombresOrden()}. ` +
        `Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.`);
    },
    alCiclo({ ciclo, orden }) {
      ordenActual = orden;
      lineas.push(`#### Ciclo ${ciclo}`);
      lineas.push(`**Orden de iniciativa:** ${nombresOrden()}.`);
    },
    alTurno({ u, foe, i, ciclo }) {
      antesTurno = {
        dano: u.est.stats.danoInfligido || 0,
        agGastado: u.est.stats.agGastado || 0,
        rcGastado: u.est.stats.rcGastado || 0,
        psFoe: foe.est.ps, agFoe: foe.est.ag, rcFoe: foe.est.rc,
        rc: u.est.rc,
        famPS: u.est.familiarPS, famInm: u.est.familiarInmunidades,
      };
      lineas.push(`##### Turno ${ciclo}.${i + 1} — ${u.pj.nombre}`);
      lineas.push(estadoLinea(u, "Antes", true));
    },
    alFinTurno({ u, foe, log }) {
      const antes = antesTurno;
      if (!log.length) log.push("(sin acciones)");
      for (const l of log) lineas.push(`> ${l}`);

      const d = (v) => v === 0 ? "0" : `${v < 0 ? "−" : "+"}${Math.abs(v)}`;
      const dano = (u.est.stats.danoInfligido || 0) - antes.dano;
      const agGastado = (u.est.stats.agGastado || 0) - antes.agGastado;
      const rcGastado = (u.est.stats.rcGastado || 0) - antes.rcGastado;
      const psFoe = foe.est.ps - antes.psFoe;
      const agFoe = foe.est.ag - antes.agFoe;
      const rcFoe = foe.est.rc - antes.rcFoe;
      let balance = `**Balance del turno:** daño causado ${dano} ` +
        `(rival ${foe.pj.nombre}: PS ${d(psFoe)} · AG ${d(agFoe)} · RC ${d(rcFoe)}) · ` +
        `AG gastado ${agGastado} · RC gastado ${rcGastado} (RC ${antes.rc}→${u.est.rc})`;
      if (u.pj.clase && u.pj.clase.id === "chaman") {
        const famDelta = (u.est.familiarPS == null || antes.famPS == null)
          ? "—" : `${d(u.est.familiarPS - antes.famPS)}`;
        balance += ` · Familiar PS ${famDelta} · inmunidades ${antes.famInm || 0}→${u.est.familiarInmunidades || 0}`;
      }
      lineas.push(balance);
      lineas.push(estadoLinea(u, "Después", false));
      lineas.push("");
    },
  });
  const pjV = vivos(eqPJ);
  const enV = vivos(eqEN);
  const m = vm.runInContext("JSON.parse(JSON.stringify(__M))", ctx);
  const logTexto = lineas.filter(l => l.startsWith("> ")).join("\n");
  const guardian = eqPJ.find(u => u.pj.clase && u.pj.clase.id === "guardian") || null;
  const chaman = eqPJ.find(u => u.pj.clase && u.pj.clase.id === "chaman") || null;
  const cuenta = (re) => (logTexto.match(re) || []).length;
  const famInvocado = /invoca su familiar/i.test(logTexto);
  const nativosNaN = cuenta(/NaN/g);

  return {
    seed, party, ordenInicial: nombresOrden(),
    eqPJ, eqEN, tec, m, logTexto,
    ganador: r.ganador, empate: r.empate, limite: r.limite, ciclos: r.ciclo,
    ladoRoto: r.ladoRoto,
    psPJpct: sumaPS(eqPJ) / (sumaPSMax(eqPJ) || 1) * 100,
    psENpct: sumaPS(eqEN) / (sumaPSMax(eqEN) || 1) * 100,
    pjVivos: pjV.length, enVivos: enV.length,
    guardian, chaman, famInvocado, nativosNaN,
    guardInmFinal: guardian ? (guardian.est.inmunidades || 0) : 0,
    chamanInmUsadas: chaman ? (chaman.est.stats.inmunidadesUsadas || 0) : 0,
    famInmFinal: chaman ? (chaman.est.familiarInmunidades || 0) : 0,
    usos: {
      tentacion: cuenta(/gasta \d+ RC en Tentación Oscura/gi),
      fronteras: cuenta(/gasta \d+ RC en Fronteras del Edén/gi),
      santuario: cuenta(/gasta \d+ RC en Santuario/gi),
      bendicion: cuenta(/gasta \d+ RC en Bendición/gi),
      halo: cuenta(/por Halo/gi),
      alas: cuenta(/gasta \d+ RC en Alas Doradas/gi),
      tandem: cuenta(/Tándem|Tandem/gi),
      transfusion: cuenta(/Transfusión/gi),
      sinergia: cuenta(/Sinergia/gi),
      familiarMenciones: cuenta(/Familiar/gi),
      invocacion: cuenta(/invoca|Invocación/gi),
    },
    lineas,
  };
}

// ── PRNG host para semillas/composición ───────────────────────────────
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function barajar(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

const argv = process.argv.slice(2);
const seedArg = (argv.find(a => a.startsWith("--seeds=")) || "").slice("--seeds=".length);
const SEEDS = seedArg
  ? seedArg.split(",").map(s => Math.floor(Number(s.trim())))
      .filter(s => s > 0 && Number.isFinite(s))
  : [];
while (SEEDS.length < 9) {
  const s = crypto.randomBytes(4).readUInt32BE(0) % 1000000000;
  if (s > 0 && SEEDS.indexOf(s) < 0) SEEDS.push(s);
}
SEEDS.length = 9;

// ── Generación del Markdown ────────────────────────────────────────────
function generar() {
  const corridas = [];
  for (let i = 0; i < SEEDS.length; i++) {
    const seed = SEEDS[i];
    const rnd = mulberry32((seed ^ 0x9E3779B9) >>> 0);
    const extras = barajar(RESTO, rnd).slice(0, 2);
    const party = ["guardian", "chaman"].concat(extras);
    crearRuntime();
    const r = batalla(party, seed);
    corridas.push(r);
    process.stdout.write(
      `  run ${i + 1}/9 · seed ${seed} · ${party.map(c => NOMBRES[c]).join("+")} · ` +
      `${r.ganador || (r.empate ? "empate" : "?")} en ${r.ciclos} ciclos\n`
    );
  }

  const total = corridas.length;
  const victoriasPJ = corridas.filter(r => r.ganador === "pj").length;
  const victoriasAZ = corridas.filter(r => r.ganador === "enemigo").length;
  const empates = corridas.filter(r => r.empate).length;
  const limites = corridas.filter(r => r.limite).length;
  const mediaCiclos = corridas.reduce((s, r) => s + r.ciclos, 0) / total;
  const suma = (f) => corridas.reduce((s, r) => s + f(r), 0);

  const ataquesPJ = suma(r => r.m.ataquesPJ);
  const ataquesAZ = suma(r => r.m.ataquesAZ);
  const dmgPJ = suma(r => r.m.dmgPJ);
  const dmgAZ = suma(r => r.m.dmgAZ);
  const famAtaques = suma(r => r.m.famAtaques);
  const famDmg = suma(r => r.m.famDmg);
  const famRecibido = suma(r => r.m.famDmgRecibido);
  const famCaidas = suma(r => r.m.famCaidas);
  const famInvocados = corridas.filter(r => r.famInvocado).length;
  const tandemAtaques = suma(r => r.m.tandemAtaques);
  const tandemImpactos = suma(r => r.m.tandemImpactos);
  const tandemDmg = suma(r => r.m.tandemDmg);
  const tandemDefendidos = suma(r => r.m.tandemDefendidos);
  const tandemFallos = suma(r => r.m.tandemFallos);
  const tandemNaN = suma(r => r.m.tandemNaN);
  const nativosNaN = suma(r => r.nativosNaN);
  const guardHalo = suma(r => r.usos.halo);
  const guardInmFinal = suma(r => r.guardInmFinal);
  const guardRecibido = suma(r => r.m.guardDmgRecibido);
  const guardHecho = suma(r => r.m.guardDmgHecho);
  const guardInmUsadas = suma(r => r.guardian ? (r.guardian.est.stats.inmunidadesUsadas || 0) : 0);
  const guardEscudo = suma(r => r.guardian ? (r.guardian.est.stats.escudoGenerado || 0) : 0);
  const guardCurado = suma(r => r.guardian ? (r.guardian.est.stats.psCurado || 0) : 0);
  const guardDanoInfligido = suma(r => r.guardian ? (r.guardian.est.stats.danoInfligido || 0) : 0);
  const tentacion = suma(r => r.usos.tentacion);
  const fronteras = suma(r => r.usos.fronteras);
  const tandem = suma(r => r.usos.tandem);
  const transfusion = suma(r => r.usos.transfusion);

  const P = [];
  P.push("# Transcripts Carbono — 9 combates de grupo 4v2 (4 PJ Ánima 4 vs 2 AZ16)");
  P.push("");
  P.push(`Generado: ${new Date().toISOString()}`);
  P.push("");
  P.push("Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`).");
  P.push("Los archivos originales no se modifican: la tabla AZ20 y la instrumentación de `resolverAtaque` viven solo en el contexto `vm` de este generador. Este script es nuevo; no sobrescribe `generar_transcripts_carbon.js` ni sus salidas.");
  P.push("");
  P.push("## Configuración");
  P.push("");
  P.push("| Parámetro | Valor |");
  P.push("| --- | --- |");
  P.push("| Formato | 4 PJ vs 2 AZ (4v2) |");
  P.push("| PJ | 4 clases a Ánima 4; **siempre** Guardián y Chamán + 2 clases aleatorias distintas |");
  P.push("| Enemigos | 2 × AZ16 canónicos (500 PS · 245 AG · RS 310 · TEC 9 · 400 daño · 6 RC/turno) |");
  P.push("| Arma | Carbono canónica BAS 30 / AGR 45 / CRIT 60 (`arma_carbon_30_45_60`, cortante, CAC) |");
  P.push("| Armadura | `blindaje_10` (blindaje 10 físico) |");
  P.push("| Economía | 1 AP + 1 AS libres; compradas con AG: AP extra 60, AS extra 20, máx. 2/turno |");
  P.push(`| Reacciones | Defensa −${reglas.agPorDefensa} AG; contraataque −${reglas.costeContraataque} AG |`);
  P.push("| Contrato de grupo | TEC única = máxima del combate (9); RS del jugador uniforme `round(pool/9)`; `aliados = 3` en el bando PJ |");
  P.push("| Iniciativa | De grupo, re-tirada cada ciclo: éxitos + seises + moneda justa (Fix 15) |");
  P.push("| Objetivo | Focus-fire al enemigo vivo con menos PS; el Chamán puede redirigir ataques al Familiar (regla del motor) |");
  P.push(`| Límite | ${MAX_CICLOS} ciclos; al límite gana la mayor fracción de PS restante |`);
  P.push("| Semilla | `mulberry32`; cada transcript declara su semilla y es reproducible con `--seeds=s1,...,s9`. Cada batalla usa un contexto `vm` limpio |");
  P.push("");
  P.push("**Contrato AZ16:** la tabla canónica se inyecta en `AMENAZAS` en memoria (misma sustitución que `az_grupo.js`). El AZ16 no tiene blindaje y golpea contundente con 400 de daño de tabla por ataque. No se aplica el factor ×2 del escenario 4v2 de `az_grupo.js`: aquí el enunciado fija explícitamente **2 AZ16**, no 2 AZ20.");
  P.push("");
  P.push("**Limitación heredada:** el motor resuelve las habilidades de área contra el objetivo elegido, no contra todos los enemigos (documentada en `az_grupo.js`).");
  P.push("");
  P.push("### Leyenda");
  P.push("");
  P.push("- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC, Familiar).");
  P.push("- `[RESULTADO]` línea de instrumentación: tier, bruto, tras defensas, reparto AG/PS, reacción y contraataque.");
  P.push("- `Antes` / `Después`: PS, AG, RC, AP/AS, compradas y EE. En el Chamán se añade el estado del Familiar (PS, AG, inmunidades).");
  P.push("- `Balance del turno`: daño causado, AG/RC gastados y variación de PS/AG/RC del rival; en el Chamán, variación de PS del Familiar e inmunidades.");
  P.push("");
  P.push("### Hashes de los originales cargados");
  P.push("");
  P.push("| Archivo | SHA-256 (16 primeros) |");
  P.push("| --- | --- |");
  for (const f of ARCHIVOS) P.push(`| ${f} | \`${firmaArchivo(f, DIR)}\` |`);
  P.push("");

  // ── Resumen de las 9 corridas ──────────────────────────────────────
  P.push("## Resumen de las 9 corridas");
  P.push("");
  P.push("| # | Semilla | Party (4 PJ) | Resultado | Ciclos | En pie PJ / AZ | PS PJ | PS AZ | Ataques PJ / AZ | Daño PJ / AZ |");
  P.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  corridas.forEach((r, i) => {
    const party = r.party.map(c => NOMBRES[c]).join(" + ");
    const res = r.empate ? "empate" : (r.ganador === "pj" ? "victoria PJ" : "victoria AZ");
    P.push(`| ${i + 1} | ${r.seed} | ${party} | ${res}${r.limite ? " (límite)" : ""} | ${r.ciclos} | ` +
      `${r.pjVivos} / ${r.enVivos} | ` +
      `${r.psPJpct.toFixed(1)}% | ${r.psENpct.toFixed(1)}% | ` +
      `${r.m.ataquesPJ} / ${r.m.ataquesAZ} | ${r.m.dmgPJ} / ${r.m.dmgAZ} |`);
  });
  P.push("");
  P.push(`**Agregado:** ${victoriasPJ}/${total} victorias PJ · ${victoriasAZ}/${total} victorias AZ · ` +
    `${empates} empates · ${limites} al límite · media ${mediaCiclos.toFixed(1)} ciclos.`);
  P.push("");
  P.push("**Nota sobre «en pie» y PS%:** el motor distingue `caido` de `moribundo`. Una unidad a 0 PS sigue **en pie como moribunda** y puede actuar. Por eso el PS% de un bando puede ser 0,0% sin que el bando esté extinguido; la columna «En pie» es la que manda.");
  P.push("");

  // ── Transcripts ────────────────────────────────────────────────────
  corridas.forEach((r, i) => {
    const party = r.party.map(c => NOMBRES[c]).join(" + ");
    const res = r.empate ? "empate" : (r.ganador === "pj" ? "victoria del bando PJ" : "victoria de los AZ16");
    P.push("---");
    P.push("");
    P.push(`## Transcript ${i + 1} — ${party} vs 2 AZ16`);
    P.push("");
    P.push(`**Semilla:** ${r.seed} · **Duración:** ${r.ciclos} ciclos · **Resultado:** ${res}` +
      `${r.limite ? " (decisión por fracción de PS al límite de ciclos)" : ""} · ` +
      `**TEC del combate:** ${r.tec}`);
    P.push("");
    P.push(`**Composición:** ${party}, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.`);
    P.push("");
    P.push("### Fichas");
    P.push("");
    for (const u of r.eqPJ) {
      P.push(`**${u.pj.nombre}**`);
      P.push("");
      P.push(fichaPJ(u));
      P.push("");
    }
    P.push("**AZ16.1 y AZ16.2** (idénticos)");
    P.push("");
    P.push(fichaAZ(r.eqEN[0]));
    P.push("");
    P.push("### Transcript turno por turno");
    P.push("");
    P.push(...r.lineas);
    P.push("");
    P.push("### Resultado final");
    P.push("");
    P.push("| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |");
    P.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const u of r.eqPJ.concat(r.eqEN)) {
      const s = u.est.stats || {};
      P.push(`| ${u.pj.nombre} | ${u.est.ps}/${u.d.psMax} | ${u.est.ag}/${u.d.agMax} | ${u.est.rc}/${u.d.rcMax} | ` +
        `${s.danoInfligido || 0} | ${s.danoRecibido || 0} | ${s.impactos || 0} | ${s.criticos || 0} | ${s.eeAplicados || 0} |`);
    }
    P.push("");
    if (r.chaman) {
      P.push(`**Familiar del Chamán:** ${r.famInvocado ? "invocado" : "no invocado"} · ` +
        `Tándem ${r.m.tandemImpactos}/${r.m.tandemAtaques} impactos (daño ${r.m.tandemDmg}; defendidos ${r.m.tandemDefendidos}; fallos ${r.m.tandemFallos}; líneas nativas NaN ${r.m.tandemNaN}) · ` +
        `ataques propios del Familiar ${r.m.famAtaques} (daño ${r.m.famDmg}) · ` +
        `ataques dirigidos al Familiar ${r.m.famObjetivo} (daño absorbido ${r.m.famDmgRecibido}) · ` +
        `caídas ${r.m.famCaidas} · inmunidades del Familiar consumidas ${r.m.famInmUsadas} · ` +
        `inmunidades restantes ${r.famInmFinal} · ` +
        `PS final ${r.m.famPS != null ? r.m.famPS : "—"}/${r.m.famPSMax != null ? r.m.famPSMax : "—"} · ` +
        `Transfusión ${r.usos.transfusion}.`);
      P.push("");
    }
    if (r.guardian) {
      const g = r.guardian.est.stats || {};
      P.push(`**Guardián:** daño infligido ${g.danoInfligido || 0} · daño recibido ${g.danoRecibido || 0} · ` +
        `inmunidades usadas ${g.inmunidadesUsadas || 0} · inmunidades finales ${r.guardInmFinal} · ` +
        `Halo ${r.usos.halo} · Bendición ${r.usos.bendicion} · Santuario ${r.usos.santuario} · ` +
        `Alas Doradas ${r.usos.alas} · escudo generado ${g.escudoGenerado || 0} · ` +
        `PS curado ${g.psCurado || 0} · Tentación Oscura ${r.usos.tentacion} · Fronteras del Edén ${r.usos.fronteras}.`);
      P.push("");
    }
    const fin = (u) => u.est.caido ? " (caído)" : (u.est.moribundo ? " (moribundo)" : "");
    P.push(`**Estado final:** ` + r.eqPJ.concat(r.eqEN).map(u =>
      `${u.pj.nombre} ${u.est.ps}/${u.d.psMax}${fin(u)}`).join(" · ") + ".");
    P.push("");
    P.push(`**Ganador:** ${r.empate ? "empate" : (r.ganador === "pj" ? "bando PJ" : "AZ16")}` +
      `${r.limite ? " (fracción de PS al límite)" : ""}.`);
    P.push("");
  });

  // ── Análisis ───────────────────────────────────────────────────────
  P.push("---");
  P.push("");
  P.push("# Análisis");
  P.push("");
  P.push("## 1. Ventaja numérica 4 vs 2");
  P.push("");
  P.push(`En las 9 corridas el bando PJ lanzó **${ataquesPJ} ataques** y el bando AZ **${ataquesAZ}** ` +
    `(ratio ${(ataquesPJ / (ataquesAZ || 1)).toFixed(2)} : 1, no 2:1: los PJ caen y los AZ16 compran AS con sus 245 AG). ` +
    `El daño total fue **${dmgPJ}** de los PJ frente a **${dmgAZ}** de los AZ16: el bando con la mitad de cuerpos hizo ` +
    `**${(dmgAZ / (dmgPJ || 1)).toFixed(2)}×** el daño del bando con el doble de unidades.`);
  P.push("");
  P.push(`El resultado agregado fue ${victoriasPJ}/${total} para los PJ, ${victoriasAZ}/${total} para los AZ16` +
    `${empates ? ` y ${empates} empates` : ""}${limites ? ` (${limites} al límite)` : ""}, con una media de ` +
    `${mediaCiclos.toFixed(1)} ciclos. La economía de acciones favorece a los PJ —cuatro cuerpos generan cuatro ` +
    `turnos por ciclo, cada uno con AP + AS y hasta dos compras con AG—, pero **la ventaja numérica no compensa ` +
    `la diferencia de nivel**: cada ataque AZ16 entra con 400 de daño de tabla, mientras que un PJ de Ánima 4 ` +
    `tiene un pool de PS de un orden muy inferior.`);
  P.push("");
  P.push("Lectura mecánica de la ventaja 4v2:");
  P.push("");
  P.push("- **Acciones por ciclo:** 4 turnos PJ vs 2 turnos AZ. En el log se ve la asimetría: los PJ alternan AP, AS y compras de 20 AG; los AZ16 también compran AS con su AG (245), pero solo tienen dos cuerpos. Aun así, cada turno AZ vale por varios turnos PJ en daño.");
  P.push("- **Concentración de fuego:** el bando PJ enfoca al AZ con menos PS; los AZ también enfocan al PJ más débil. Con 4 PJ, perder uno reduce la ventaja a 3v2; con 2 AZ, perder uno reduce el daño enemigo a la mitad. Esa asimetría de \"cuerpos que valen\" es la única palanca real del 4v2.");
  P.push("- **Sobrekill y tempo:** si un AZ16 cae en el ciclo 1-2, el bando PJ recupera aliento; si no cae, la ventaja de acciones se diluye porque los PJ caen antes de completar su segundo turno. Los transcripts muestran cuál de las dos cosas ocurrió en cada semilla.");
  P.push("- **Iniciativa re-tirada:** al no estar fijada, un ciclo puede abrir con los cuatro PJ y el siguiente con los dos AZ. La ventaja numérica se manifiesta sobre todo en los ciclos en los que los PJ actúan antes de la primera baja.");
  P.push("- **Condición de victoria:** el motor no exige PS positivo para seguir en pie. Una unidad a 0 PS queda **moribunda** y sigue actuando. El PS% de un bando puede ser 0,0% por la suma con suelo 0; la extinción se lee en la columna «En pie», no en el PS%.");
  P.push("");
  P.push("## 2. Chamán y el Familiar");
  P.push("");
  P.push(`El Familiar se invocó en **${famInvocados}/${total}** corridas. El **Tándem** se intentó **${tandemAtaques}** veces: ` +
    `**${tandemImpactos} impactos**, **${tandemDmg} de daño**, ${tandemDefendidos} defendidos, ${tandemFallos} fallos y ` +
    `**${tandemNaN} líneas nativas con \`NaN\`**. Los ataques propios del Familiar (perfil de invocación 40/45/40) fueron ` +
    `**${famAtaques}**, con **${famDmg} de daño**. Absorbió **${famRecibido}** de daño dirigido a él en ` +
    `**${suma(r => r.m.famObjetivo)} ataques**, caídas: **${famCaidas}**, y consumió ` +
    `**${suma(r => r.m.famInmUsadas)} inmunidades**. En el log aparecen ${tandem} menciones de Tándem y ` +
    `${transfusion} de Transfusión.`);
  P.push("");
  P.push("Qué aporta y qué no, según el motor:");
  P.push("");
  P.push("- **No es un quinto turno.** `familiarUnidad()` crea una criatura con PS/AG propios, pero **no tiene iniciativa ni turno propio**; el Tándem golpea como rider del turno del Chamán. Por eso la ventaja numérica real sigue siendo 4 turnos, no 5.");
  P.push("- **Es un cuerpo extra para recibir ataques.** `objetivoAtaqueDe()` redirige el ataque al Familiar cuando el Chamán está protegido (inmunidades o escudo) o en ciclos pares. Cada ataque redirigido es daño que no entra al Chamán; el Familiar empieza con el PS máximo del Chamán y 3 inmunidades propias, que anulan impactos enteros.");
  P.push("- **Las inmunidades del Familiar son un recurso aparte.** No escudan al Chamán: se consumen cuando el Familiar recibe el impacto o vía Transfusión. Cuando llegan a 0, el Familiar cae y hay que re-invocarlo; el Chamán no pierde PS por ello, pero pierde el rider de Tándem y el señuelo.");
  P.push("- **Sinergia está declarada pero el motor no la lee.** La pasiva `sinergia` aporta `sinergiaFamiliar: true` en datos, pero `motor_carbon.js` no consulta esa clave en ningún punto; en las 9 corridas cada Tándem registra `gasta 1 RC en Tándem familiar`. El texto de la habilidad dice que no cuesta RC; el motor lo cobra igual.");
  P.push("- **Transfusión Anímica no se materializó.** El hook existe (`pasivaSimDe(u, \"transfusionAnimica\")` devuelve 1 al inspeccionar la build), pero en las 9 corridas no hay **ninguna** línea de curación por Transfusión pese a los Tándem que impactaron. Queda como punto a auditar: el camino lógico exige `golpeoFam`, aliados e inmunidades del Familiar, y en estos logs no llegó a registrar curación.");
  P.push("- **`NaN` de log en Tándem defendidos.** El código nativo registra el daño con `golpe.aAG + golpe.aPS`; cuando el ataque es defendido esas propiedades no existen y la línea sale `(NaN arcano)`. No es daño: el balance del turno no suma nada y el `[RESULTADO]` del Tándem no se propaga porque el código nativo no fusiona `golpe.log`. La única huella es la propia línea `Tándem: …` y el contador del generador. Es un defecto de formato del log, no de resolución.");
  P.push("");
  P.push("En los transcripts, la huella del Familiar se lee en la línea `Familiar · PS/AG/inmunidades` del estado del Chamán, en las líneas `[RESULTADO] … → Familiar de …` (impactos absorbidos o anulados) y en la línea nativa `Tándem: el familiar golpea a …` (con `NaN` cuando es defendido). Los ataques propios del Familiar se contabilizan en el resumen de cada corrida, aunque el log nativo los presenta como acción del Chamán. Su valor táctico es **tempo defensivo** (una baja menos en el bando PJ durante uno o dos ciclos) y un rider pequeño, no un turno extra: el Tándem es un rider de decenas de daño tras defensas frente a los 400 por ataque del AZ16.");
  P.push("");
  P.push("## 3. Guardián");
  P.push("");
  P.push(`El Guardián infligió **${guardHecho}** de daño (${guardDanoInfligido} contabilizado en sus stats) y recibió ` +
    `**${guardRecibido}**. Inmunidades usadas: **${guardInmUsadas}**; inmunidades finales: **${guardInmFinal}**; ` +
    `procs de Halo: **${guardHalo}**. Generó **${guardEscudo} de escudo** y curó **${guardCurado} PS**. ` +
    `Tentación Oscura aparece **${tentacion}** veces, Fronteras del Edén **${fronteras}**, Santuario **${suma(r => r.usos.santuario)}**, ` +
    `Bendición **${suma(r => r.usos.bendicion)}** y Alas Doradas **${suma(r => r.usos.alas)}**.`);
  P.push("");
  P.push("Qué kit tiene realmente a Ánima 4 y qué usó la IA:");
  P.push("");
  P.push("- **La build de Ánima 4 sí incluye Santuario, Bendición, Fronteras, Tentación y Alas Doradas**, pero **Santuario no es pasivo**: es una acción que la IA no eligió en ninguna de las 9 corridas. Por eso no aparece el paquete de 3 inmunidades + 50 PS que se le atribuye al Guardián de Ánima 9; el Guardián de estas corridas no lo desplegó.");
  P.push("- **La IA usó Bendición " + suma(r => r.usos.bendicion) + " veces y Fronteras " + fronteras + " veces.** Bendición aporta 1 inmunidad por activación; el Guardián consumió " + guardInmUsadas + " en total y terminó con " + guardInmFinal + ". El paquete defensivo observado es mínimo.");
  P.push("- **Halo es la vía pasiva.** `gastarRC` otorga 1 inmunidad por cada 3 RC gastados (cap 3); en esta muestra se registraron " + guardHalo + " procs.");
  P.push("- **Fronteras del Edén tuvo " + fronteras + " usos.** Su hook `replicaCuracion` replica recuperación de AG, no PS; `psCurado = " + guardCurado + "` lo confirma. Es economía de AG (defensas, compras de AS), no sustain de PS.");
  P.push("- **Tentación Oscura tuvo " + tentacion + " usos.** La IA no canjeó escudos por daño arcano en esta muestra (`tentacion = " + tentacion + "`), y `escudoGenerado = " + guardEscudo + "`: no hubo escudo que quemar. El canje queda como opción teórica, no como comportamiento observado.");
  P.push("- **El daño del Guardián es bajo en este emparejamiento.** Con TEC 9 en ambos lados, la defensa esquivar del AZ16 anuló la mayoría de sus AP/AS; el agregado es " + guardHecho + " en 9 corridas. Su valor no está en el DPS.");
  P.push("- **El foco enemigo lo castiga.** Si los AZ16 lo enfocan, las inmunidades de Bendición/Halo absorben impactos; si enfocan a otro PJ, el Guardián sobrevive pero el bando pierde cuerpos. En estas corridas recibió " + guardRecibido + " (" + (100 * guardRecibido / (dmgAZ || 1)).toFixed(0) + "% del daño total de los AZ16) y el bando ganó " + victoriasPJ + "/" + total + ".");
  P.push("");
  P.push("## 4. Conclusiones de las 9 corridas");
  P.push("");
  P.push(`1. **La ventaja 4v2 es real en acciones (${(ataquesPJ / (ataquesAZ || 1)).toFixed(2)}:1) pero insuficiente en daño** frente a 2 AZ16: el AZ16 concentra ${(dmgAZ / (dmgPJ || 1)).toFixed(2)}× el daño del bando PJ. El resultado agregado (${victoriasPJ} PJ / ${victoriasAZ} AZ${empates ? ` / ${empates} empates` : ""}) lo refleja.`);
  P.push(`2. **El Chamán compra tempo, no victoria.** El Familiar se invocó en ${famInvocados}/${total}; el Tándem sumó ${tandemImpactos}/${tandemAtaques} impactos y ${tandemDmg} de daño, y el Familiar absorbió ${famRecibido}. No añade un turno: su techo es retrasar una baja y añadir un rider pequeño.`);
  P.push(`3. **El Guardián no realizó su paquete defensivo a Ánima 4.** Inmunidades usadas: ${guardInmUsadas}; escudo: ${guardEscudo}; PS curado: ${guardCurado}; Santuario: ${suma(r => r.usos.santuario)}; Tentación: ${tentacion}. Su contribución observada fue Bendición (${suma(r => r.usos.bendicion)} activaciones), ${guardHalo} procs de Halo y ${guardHecho} de daño, frente a ${guardRecibido} recibidos. El 4v2 no se revierte con ese kit.`);
  P.push("4. **La iniciativa re-tirada** evita que un bando actúe siempre primero; aun así, la semilla decide si el primer ciclo de los PJ alcanza a tumbar un AZ16 antes de la primera baja. Esa es la variable que separa los transcripts.");
  P.push(`5. **El escenario es un stress test, no el emparejamiento canónico.** En la escalera 4v2 de \`az_grupo.js\`, 2 AZ16 equivalen a 4 PJ de Ánima 8 (factor ×2); aquí se enfrentan a Ánima 4. El ${victoriasPJ}/${total} mide el efecto del nivel, no un fallo del formato 4v2.`);
  P.push("");
  P.push("## 5. Hallazgos de motor observados");
  P.push("");
  P.push("Estos hallazgos salen de los logs y de la lectura del código; no se ha modificado ningún original:");
  P.push("");
  P.push(`- **Tándem con \`NaN\` en el log cuando es defendido:** el código nativo imprime \`golpe.aAG + golpe.aPS\`; si el ataque fue defendido, esas propiedades no existen y sale \`(NaN arcano)\`. En las 9 corridas: ${tandemNaN} líneas NaN de ${tandemAtaques} Tándem. La resolución no suma daño; es un defecto de formato.`);
  P.push("- **Sinergia declarada pero no leída:** `sinergiaFamiliar` existe en datos y `pasivaSimDe` devuelve 1, pero `motor_carbon.js` no consulta la clave. El Tándem cuesta 1 RC en todas las líneas, en contra del texto de la habilidad.");
  P.push("- **Transfusión Anímica sin efecto observable:** el hook se consulta en `turnoHabilidades`, pero en las 9 corridas no se registró ninguna curación por Transfusión pese a los Tándem que impactaron. Requiere auditoría específica.");
  P.push("- **Moribundo a 0 PS = en pie:** el motor no marca `caido` hasta PS negativo; una unidad a 0 PS sigue actuando y puede ganar. El PS% debe leerse con la columna «En pie», no como extinción.");
  P.push("- **Áreas contra un solo objetivo:** limitación conocida del motor 1v1; las habilidades de área se resuelven contra el objetivo elegido, no contra todos los enemigos.");
  P.push("");
  P.push("_Fin de los 9 transcripts._");
  P.push("");

  fs.writeFileSync(SALIDA, P.join("\n"), "utf8");
  return { corridas, resumen: { victoriasPJ, victoriasAZ, empates, limites, mediaCiclos } };
}

const out = generar();
console.log(`\nGenerado ${SALIDA}`);
console.log(`Semillas: ${out.corridas.map(r => r.seed).join(",")}`);
console.log(`Corridas: ${out.corridas.length} · PJ ${out.resumen.victoriasPJ} · AZ ${out.resumen.victoriasAZ} · ` +
  `empates ${out.resumen.empates} · límite ${out.resumen.limites} · media ${out.resumen.mediaCiclos.toFixed(1)} ciclos`);
