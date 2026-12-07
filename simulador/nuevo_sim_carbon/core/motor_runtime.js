/* core/motor_runtime.js — Motor SOTS 0.14 (Legacy + Carbono), Fase 6.
 *
 * Extraído físicamente de motor_carbon.js en la Fase 6. `motor_carbon.js`
 * queda como fachada <100 L que carga este runtime en Node/require, en
 * `vm.runInThisContext` (legacy) o lo consume ya precargado en contextos vm.
 *
 * Este archivo es una copia evolucionada de motor.js:
 *   · Conserva intactas las rutas legacy (Tormenta, Ánima 0-9, AZ, duelos)
 *     para que las 5 suites históricas sigan pasando sin cambios.
 *   · Añade el modo Carbono: arma canónica 30/45/60, economía AP 60 / AS 20
 *     con máximo 2 acciones compradas por AG, escudo temporal, imbuidos,
 *     utilidades declarativas y triggers reactivos adicionales.
 *   · El dispatch sigue siendo 100% por datos (nunca por id de clase).
 *
 * Carga: datos.js → habilidades_9.js → habilidades_9_carbon.js → este motor.
 * No escribe archivos ni depende del DOM.
 */

let RNG = Math.random;

// ── Fachada de utilidades puras (core/rng.js · core/dice.js · sink.js) ──
// El motor se carga en tres entornos distintos:
//   1. require() de Node (suites legacy, scripts).
//   2. Contextos vm que evalúan core/* antes que este archivo (globalThis.SOTS_*).
//   3. vm.runInThisContext de las suites legacy: no hay require, pero sí process.
// En (2) y (3) no se duplica código: siempre se consume el mismo módulo puro.
function cargarModuloCoreCarbon(id) {
  if (typeof require === "function") {
    for (const rel of ["./" + id, "./nuevo_sim_carbon/" + id]) {
      try { return require(rel); } catch (_) { /* siguiente resolución */ }
    }
  }
  if (typeof process !== "undefined" && typeof process.getBuiltinModule === "function") {
    const Module = process.getBuiltinModule("module");
    const path = process.getBuiltinModule("path");
    const fs = process.getBuiltinModule("fs");
    const raiz = path.dirname(process.argv[1] || process.cwd());
    const bases = [raiz, process.cwd(), path.join(process.cwd(), "nuevo_sim_carbon"),
      path.join(raiz, "simulador", "nuevo_sim_carbon")];
    for (const base of bases) {
      const ruta = path.join(base, id);
      if (!fs.existsSync(ruta)) continue;
      try { return Module.createRequire(ruta)(ruta); } catch (_) { /* siguiente base */ }
    }
  }
  return null;
}
function cargarCoreCarbon() {
  const g = typeof globalThis !== "undefined" ? globalThis : {};
  return {
    rng: g.SOTS_RNG || cargarModuloCoreCarbon("core/rng.js"),
    dice: g.SOTS_DICE || cargarModuloCoreCarbon("core/dice.js"),
    sink: g.SOTS_SINK || cargarModuloCoreCarbon("transcripts/sink.js"),
    util: g.SOTS_MOTOR_UTIL || cargarModuloCoreCarbon("core/motor_util.js"),
    rt: g.SOTS_RT_CARBON || cargarModuloCoreCarbon("core/rt_carbon.js"),
    // Fase 3: piezas de grupo. Carga opcional: el motor funciona sin ellas.
    grupoEquipo: g.SOTS_GRUPO_EQUIPO || cargarModuloCoreCarbon("grupo/equipo.js"),
    grupoBatalla: g.SOTS_GRUPO_BATALLA || cargarModuloCoreCarbon("grupo/batallaGrupo.js"),
    // Fase 4: sistema SOTS canónico (datos, clases y habilidades).
    sots: g.SOTS_SYSTEM_SOTS || cargarModuloCoreCarbon("systems/sots/index.js"),
  };
}
const CORE_CARBON = cargarCoreCarbon();
if (!CORE_CARBON.rng || !CORE_CARBON.dice) {
  throw new Error("motor_runtime.js: faltan core/rng.js y core/dice.js");
}
if (!CORE_CARBON.util) {
  throw new Error("motor_runtime.js: falta core/motor_util.js");
}

const mulberry32 = CORE_CARBON.rng.mulberry32;
const { pct, media, clonar, firmaArchivo } = CORE_CARBON.sink || {};
const GRUPO_EQUIPO = CORE_CARBON.grupoEquipo || {};
const GRUPO_BATALLA = CORE_CARBON.grupoBatalla || {};
const SOTS_CORE = CORE_CARBON.sots || null;
// Equipo canónico (Fase 7): ARMAS/ARMADURAS extendidos con kits de Carbono.
// Se prefiere el global ya cargado en vm y se cae a require() en Node.
const SOTS_EQUIPO = (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_EQUIPO)
  || cargarModuloCoreCarbon("systems/sots/datos/equipo.js")
  || (SOTS_CORE && SOTS_CORE.datos ? { ARMAS: SOTS_CORE.datos.ARMAS, ARMADURAS: SOTS_CORE.datos.ARMADURAS } : null)
  || {};
const KITS_EQUIPO_CARBON = SOTS_EQUIPO.KITS_EQUIPO_CARBON || [];

// ── Wave 2 · Equipo libre limitado por Carga ────────────────────────────────
// Armaduras: RS uniforme en los 9 tipos. Escudos: peso 1 (proyectiles),
// 3 (areas), 6 (proteger aliado) y 9 (+30 RS al bloquear). Armas: grados
// repartidos BAS/AGR/CRIT con el tope de cada peso.
const ARMADURAS_PESO_CARBON = Object.freeze({ 0: 0, 1: 30, 3: 50, 6: 80, 9: 120 });
const ESCUDOS_PESO_CARBON = Object.freeze({
  0: { peso: 0, bloqueaProyectiles: false, bloqueaAreas: false, protegerAliado: false, rsAlBloquear: 0 },
  1: { peso: 1, bloqueaProyectiles: true, bloqueaAreas: false, protegerAliado: false, rsAlBloquear: 0 },
  3: { peso: 3, bloqueaProyectiles: true, bloqueaAreas: true, protegerAliado: false, rsAlBloquear: 0 },
  6: { peso: 6, bloqueaProyectiles: true, bloqueaAreas: true, protegerAliado: true, rsAlBloquear: 0 },
  9: { peso: 9, bloqueaProyectiles: true, bloqueaAreas: true, protegerAliado: true, rsAlBloquear: 30 },
});
const GRADOS_ARMA_PESO_CARBON = Object.freeze({ 0: 0, 1: 6, 3: 7, 6: 9, 9: 12 });

// 14 tipos de arma de Armas.md. Los rasgos se copian al arma construida.
const TIPOS_ARMA_CARBON = Object.freeze({
  // A distancia
  repeticion: { esRango: true, extraASLibre: true, bajaPrioridadTarget: 1 },
  precision_rango: { esRango: true, statPlusFlanqueo: true, bajaPrioridadTarget: 1 },
  dispersion: { esRango: true, propaga: { max: 2, prob: 0.20 }, bajaPrioridadTarget: 1 },
  detonacion: { esRango: true, necesitaRecarga: true, areaAlAtacar: { forma: "circular", tam: 1 }, bajaPrioridadTarget: 1 },
  alcance_manual: { esRango: true, puedeImbuir: true, bajaPrioridadTarget: 1 },
  // Cuerpo a cuerpo
  marcial: { esDesarmado: true },
  precisa_cac: { statPlusFlanqueo: true },
  curva: { propaga: { max: 1, prob: 0.45 }, bonusZonal: 1 },
  guardia: { statPlusDefensa: "bloquear" },
  duelo: { statPlusDefensa: "desviar" },
  latigo: { bonusCAC: 1, bonusFlanqueo: 0.10, bajaPrioridadTarget: 1, bloqueaArma: false, desviaArma: false },
  asta: { bonusFlanqueo: 0.10, bonusFlanqueoTrasAtaque: 0.05, bajaPrioridadTarget: 1, bonusDesenganche: 1 },
  doble: { statPlusContraataque: true },
  lastre: { statPlusCargado: true },
});

const VARIANTES_ENEMIGO_CARBON = Object.freeze(["basico", "rango", "light", "heavy", "area", "elemental", "controlador"]);
const PERFILES_RS_ENEMIGO_CARBON = Object.freeze(["acorazado", "oseo", "agil_piel"]);

function crearArmaduraLibreCarbon(peso) {
  const p = Number(peso);
  if (!Object.prototype.hasOwnProperty.call(ARMADURAS_PESO_CARBON, p)) {
    throw new Error("Armadura libre: peso invalido " + peso);
  }
  const blindaje = {};
  TIPOS_DANO_LISTA.forEach(t => { blindaje[t] = 0; });
  // El RS se suma directamente al split en crearPJCarbon; no usar `rsPool`
  // (blindajeDePJ lo convertiria en blindaje y se contaria dos veces).
  return {
    id: "libre_armadura_" + p, nombre: "Armadura libre (peso " + p + ")",
    peso: p, rsLibre: ARMADURAS_PESO_CARBON[p],
    esArmaduraLibre: true, blindaje,
  };
}

function crearEscudoLibreCarbon(peso) {
  const p = Number(peso);
  if (!Object.prototype.hasOwnProperty.call(ESCUDOS_PESO_CARBON, p)) {
    throw new Error("Escudo libre: peso invalido " + peso);
  }
  return Object.assign({
    id: "libre_escudo_" + p, nombre: "Escudo libre (peso " + p + ")",
    blindaje: 0, esEscudoLibre: true,
  }, ESCUDOS_PESO_CARBON[p]);
}

// Valida grados y construye un arma de equipo libre. BAS=10/grado,
// AGR=15/grado, CRIT=20/grado.
function construirArmaLibreCarbon(cfg) {
  // Azúcar canonico: `arma: "desarmado"` equivale al objeto Desarmado.
  if (cfg === "desarmado") {
    cfg = { peso: 0, grados: null, tipoArma: "marcial", tipoDano: "contundente" };
  }
  cfg = cfg || {};
  const peso = Number(cfg.peso);
  if (!Object.prototype.hasOwnProperty.call(GRADOS_ARMA_PESO_CARBON, peso)) {
    throw new Error("Arma libre: peso invalido " + cfg.peso);
  }
  let grados = Array.isArray(cfg.grados) ? cfg.grados.map(Number) : null;
  if (peso === 0) {
    grados = [1, 1, 1];
  } else {
    if (!grados || grados.length !== 3) {
      throw new Error("Arma libre: hacen falta 3 grados [BAS,AGR,CRIT]");
    }
    const total = grados.reduce((s, g) => s + g, 0);
    if (total !== GRADOS_ARMA_PESO_CARBON[peso]) {
      throw new Error("Arma libre: los grados deben sumar " + GRADOS_ARMA_PESO_CARBON[peso] + " (recibido " + total + ")");
    }
    if (grados.some(g => !Number.isInteger(g) || g < 1 || g > 6)) {
      throw new Error("Arma libre: cada grado debe estar entre 1 y 6");
    }
  }
  let tipoArma = cfg.tipoArma || (peso === 0 ? "marcial" : "precisa_cac");
  // Desarmado explicito: se normaliza al tipo marcial canonico.
  if (tipoArma === "desarmado") tipoArma = "marcial";
  const flags = TIPOS_ARMA_CARBON[tipoArma];
  if (!flags) throw new Error("Arma libre: tipo de arma desconocido " + tipoArma);
  const tipoDano = cfg.tipoDano || "contundente";
  const esRango = flags.esRango === true;
  const arma = Object.assign({
    id: "libre_" + tipoArma + "_" + peso + "_" + grados.join(""),
    nombre: cfg.nombre || ("Arma libre " + tipoArma + " (peso " + peso + ")"),
    peso, unidades: grados.slice(),
    valores: [grados[0] * 10, grados[1] * 15, grados[2] * 20],
    cac: !esRango, rango: esRango ? 6 : 0, tipo: tipoDano,
    tipoArma, tipoDano, esRango, proyectil: esRango,
    esDesarmado: peso === 0 || flags.esDesarmado === true,
    esArmaLibre: true, ignoraTargetting: esRango,
    bonusFlanqueo: (esRango ? 0.10 : 0) + (Number(flags.bonusFlanqueo) || 0),
    bajaPrioridadTarget: (esRango || Number(flags.bajaPrioridadTarget) > 0) ? 1 : 0,
    penalExito: esRango ? 1 : 0,
    puedeImbuir: flags.puedeImbuir === true,
    bloqueaArma: flags.bloqueaArma !== false,
    desviaArma: flags.desviaArma !== false,
  }, flags, {
    esRango, cac: !esRango, proyectil: esRango,
    puedeImbuir: flags.puedeImbuir === true,
    bonusFlanqueo: (esRango ? 0.10 : 0) + (Number(flags.bonusFlanqueo) || 0),
    bajaPrioridadTarget: (esRango || Number(flags.bajaPrioridadTarget) > 0) ? 1 : 0,
  });
  return arma;
}

function pesoTotalEquipoLibre(eq) {
  if (!eq) return 0;
  const armadura = eq.armaduraPeso != null ? Number(eq.armaduraPeso) : 0;
  const escudo = eq.escudoPeso != null ? Number(eq.escudoPeso) : 0;
  const arma = eq.arma ? Number(eq.arma.peso) : 0;
  return (Number.isFinite(armadura) ? armadura : 0)
    + (Number.isFinite(escudo) ? escudo : 0)
    + (Number.isFinite(arma) ? arma : 0);
}

function esEquipoLegalCarga(pj, eq) {
  if (!pj) return false;
  const carga = cargaMaximaCarbon(pj);
  return pesoTotalEquipoLibre(eq) <= carga;
}

// Aplica (o reaplica) un equipo libre sobre un PJ ya creado. Acepta el arma
// Desarmada (`peso: 0`, `grados: null`): construirArmaLibreCarbon normaliza
// los grados y el tipo marcial sin lanzar. Devuelve el mismo `pj`.
function aplicarEquipoLibreCarbon(pj, eq) {
  if (!pj || !eq) return pj;
  if (eq.arma) {
    pj.armaLibre = construirArmaLibreCarbon(eq.arma);
    pj.armaId = pj.armaLibre.id;
  }
  if (eq.armaduraPeso != null) {
    pj.armaduraLibre = crearArmaduraLibreCarbon(eq.armaduraPeso);
    pj.armaduraId = pj.armaduraLibre.id;
  }
  if (eq.escudoPeso != null) {
    pj.escudoLibre = crearEscudoLibreCarbon(eq.escudoPeso);
    pj.escudoId = pj.escudoLibre.id;
  }
  pj.pesoEquipoLibre = pesoTotalEquipoLibre(eq);
  pj.carga = cargaMaximaCarbon(pj);
  pj.equipoSobrecarga = pj.pesoEquipoLibre > pj.carga;
  return pj;
}

function escudoDePJ(pj) {
  if (!pj || pj.enemigo) return null;
  if (pj.escudoLibre) return pj.escudoLibre;
  return ESCUDOS.find(e => e.id === pj.escudoId) || ESCUDOS[0];
}

// Vida efectiva para prioridad de ser impactado: PS actual + mitigacion media de RS (~3 golpes).
function vidaEfectivaTargetCarbon(u) {
  if (!u || !u.est) return 0;
  const ps = Math.max(0, Number(u.est.ps) || 0);
  const rsTot = (u.d && Number(u.d.rsTotal)) || 0;
  return ps + Math.round(rsTot / 3);
}

// Armas de rango, asta y latigo bajan 1 tier la prioridad de ser impactado (sin importar la vida).
function bajaPrioridadTargetDe(u) {
  if (!u || !u.pj) return 0;
  if (u.pj.enemigo) return (u.pj.esRango || u.pj.variante === "rango") ? 1 : 0;
  const arma = armaDePJ(u.pj);
  if (!arma) return 0;
  if (arma.bajaPrioridadTarget || arma.esRango || arma.tipoArma === "asta" || arma.tipoArma === "latigo") return 1;
  return 0;
}

// Ordena objetivos vivos por prioridad de ser impactado: mayor vida efectiva primero,
// y cualquier unidad con arma de rango/asta/latigo baja 1 tier en la lista.
function ordenarPrioridadImpactoCarbon(vivos) {
  const base = vivos.slice().sort((a, b) => vidaEfectivaTargetCarbon(b) - vidaEfectivaTargetCarbon(a));
  const res = base.slice();
  for (let i = base.length - 1; i >= 0; i--) {
    const u = base[i];
    if (bajaPrioridadTargetDe(u) > 0) {
      const idx = res.indexOf(u);
      if (idx >= 0 && idx < res.length - 1) {
        res.splice(idx, 1);
        res.splice(idx + 1, 0, u);
      }
    }
  }
  return res;
}

// Desventajas por targeting segun vida efectiva (PS+RS): 0 al primero, 1 al segundo...
// Armas de rango/asta/latigo en el objetivo bajan su prioridad 1 tier (+1 desventaja).
function desventajasTargettingCarbon(atk, def, rivalesVivos, opts, arma) {
  opts = opts || {};
  if (!atk || !def || !Array.isArray(rivalesVivos) || rivalesVivos.length <= 1) return 0;
  if (opts.ignoraTargetting || opts.esHabilidadRango || opts.area
    || opts.fijar_objetivo || opts.fijarObjetivo || opts.variante === "rango"
    || (atk.pj && atk.pj.variante === "rango")) return 0;
  const armaU = arma || ((atk.pj && !atk.pj.enemigo) ? armaDePJ(atk.pj) : null);
  if ((armaU && armaU.esRango) || (atk.pj && atk.pj.esRango)
    || opts.proyectil || (opts.distancia || 0) > 0) return 0;
  const vivos = rivalesVivos.filter(x => x && x.est && !x.est.caido && !x.est.muerto && x.est.ps > 0);
  if (vivos.length <= 1) return 0;
  const orden = ordenarPrioridadImpactoCarbon(vivos);
  let rank = orden.indexOf(def);
  if (rank < 0) return 0;
  if (armaU && Number(armaU.bonusCAC) > 0) {
    rank = Math.max(0, rank - Math.floor(Number(armaU.bonusCAC) || 0));
  }
  return Math.min(rank, 6);
}

// Escudo 6+: cualquier ataque contra un aliado herido puede ser interceptado
// sin limite por ciclo (solo exige protector vivo/no incapacitado y AG para la
// reaccion de Bloqueo). Devuelve el protector o null.
function interceptaProtegerAliadoCarbon(def, atk, reglas) {
  if (!def || !def.est || !def.d || !def.pj || def.pj.enemigo) return null;
  if (!(atk && atk.est)) return null;
  const enGrupo = Array.isArray(def.est.aliadosUnidades) && def.est.aliadosUnidades.length
    || (reglas && (Array.isArray(reglas._rivalesGrupo) || Array.isArray(reglas._aliadosGrupo)));
  if (!enGrupo) return null;
  const herido = (Number(def.est.ps) || 0) <= (Number(def.d.psMax) || 0) * 0.75
    || (Number(def.est.ps) || 0) <= 90;
  if (!herido) return null;
  const aliados = (Array.isArray(def.est.aliadosUnidades) && def.est.aliadosUnidades.length)
    ? def.est.aliadosUnidades
    : _aliadosVivosDe(def, reglas, false);
  for (const aliado of aliados) {
    if (!aliado || aliado === def || !aliado.est || !aliado.pj || aliado.pj.enemigo) continue;
    if (aliado.est.caido || aliado.est.muerto || aliado.est.moribundo || aliado.est.ps <= 0) continue;
    if (aliado.est.paralisis || tieneEE(aliado, "paralisis") || aliado.est.inmovilizado) continue;
    const escA = escudoDePJ(aliado.pj);
    if (!escA || !escA.protegerAliado || Number(escA.peso) < 6) continue;
    const costeReaccion = ((reglas && reglas.agPorDefensa) || 20)
      * multCosteAturdCarbon(aliado, reglas);
    if ((Number(aliado.est.ag) || 0) < costeReaccion) continue;
    return aliado;
  }
  return null;
}

function _repartirAtrsExactosCarbon(total, claves) {
  const out = {};
  const n = Math.max(1, claves.length);
  const t = Math.max(0, Math.floor(Number(total) || 0));
  const base = Math.floor(t / n);
  let resto = t - base * n;
  for (const k of claves) {
    out[k] = base + (resto > 0 ? 1 : 0);
    if (resto > 0) resto--;
  }
  return out;
}

// Variantes de enemigo Wave 2. "basico" no altera ningun numero.
function aplicarVarianteEnemigoCarbon(pj, variante, idx) {
  if (!pj) return pj;
  const v = VARIANTES_ENEMIGO_CARBON.indexOf(variante) >= 0 ? variante : "basico";
  pj.variante = v;
  if (v === "basico") {
    pj.sinDanoMax = false;
    return pj;
  }
  if (v === "rango") {
    pj.esRango = true;
    pj.cac = false;
    pj.proyectil = true;
    pj.sinDanoMax = true;
    pj.penalExito = 1;
    pj.desventajaDefensas = 1;
    pj.ignoraTargetting = true;
    return pj;
  }
  if (v === "area") {
    pj.formaArea = "circular";
    pj.areaTam = 1;
    pj.probArea = porcentajeArea("circular", 1);
    pj.sinDanoMax = true;
    return pj;
  }
  const fila = filaPresupuestoAZCarbon(pj.az);
  const at = fila && fila.at != null ? Number(fila.at) : null;
  const tec = Math.max(0, Math.floor(Number(pj.tec) || 0));
  const idxVar = Number(idx) || 0;
  if (v === "elemental") {
    const tiposElem = ["fuego", "hielo", "arcano"];
    pj.tipoDano = tiposElem[idxVar % 3];
    pj.esHechizoAtaque = true;
    pj.hechizoAtr = (idxVar % 2 === 0) ? "MEN" : "VOL";
    pj.probAreaInvocada = 0.40;
    pj.sinDanoMax = true;
    if (at != null && pj.atrs) {
      const resto = Math.max(0, at - 3 * tec);
      pj.atrs.TEC = tec;
      pj.atrs.MEN = tec;
      pj.atrs.VOL = tec;
      const rep = _repartirAtrsExactosCarbon(resto, ["FUE", "AGI", "CON", "CAR"]);
      Object.assign(pj.atrs, rep);
      pj.carga = cargaMaximaCarbon(pj);
    }
    return pj;
  }
  if (v === "controlador") {
    pj.tipoDano = "psiquico";
    pj.ps = Math.max(1, Math.round((Number(pj.ps) || 0) * 0.90));
    pj.aplicaTerrenoDificil = true;
    pj.controlEE = ["paralisis", "aturdimiento", "terror"][idxVar % 3];
    pj.sinDanoMax = true;
    if (at != null && pj.atrs) {
      const resto = Math.max(0, at - 2 * tec);
      pj.atrs.TEC = tec;
      pj.atrs.VOL = tec;
      const rep = _repartirAtrsExactosCarbon(resto, ["FUE", "AGI", "CON", "MEN", "CAR"]);
      Object.assign(pj.atrs, rep);
      pj.carga = cargaMaximaCarbon(pj);
    }
    return pj;
  }
  if (v === "light") {
    pj.ps = Math.round((Number(pj.ps) || 0) * 0.8);
    pj.ag = Math.round((Number(pj.ag) || 0) * 1.1);
    pj.sinDanoMax = false;
    if (at != null && pj.atrs) {
      const resto = Math.max(0, at - 2 * tec);
      pj.atrs.TEC = tec;
      pj.atrs.AGI = tec;
      const rep = _repartirAtrsExactosCarbon(resto, ["FUE", "CON", "VOL", "MEN", "CAR"]);
      Object.assign(pj.atrs, rep);
      pj.carga = cargaMaximaCarbon(pj);
    }
    return pj;
  }
  // heavy
  pj.ps = Math.round((Number(pj.ps) || 0) * 1.3);
  pj.ag = Math.round((Number(pj.ag) || 0) * 0.8);
  pj.sinDanoMax = false;
  if (at != null && pj.atrs) {
    const resto = Math.max(0, at - 3 * tec);
    pj.atrs.TEC = tec;
    pj.atrs.CON = tec;
    pj.atrs.FUE = tec;
    const rep = _repartirAtrsExactosCarbon(resto, ["AGI", "VOL", "MEN", "CAR"]);
    Object.assign(pj.atrs, rep);
    pj.carga = cargaMaximaCarbon(pj);
  }
  return pj;
}

// Perfiles de RS fisica enemiga (Wave A). Reasignan RS entre los 3 tipos
// fisicos preservando EXACTAMENTE sum(rsSplit) === rsTotal.
function aplicarPerfilRSEnemigoCarbon(u, perfil) {
  if (!u || !u.d) return u;
  const cfg = {
    acorazado: { fuerte: "perforante", debil: "contundente" },
    oseo: { fuerte: "contundente", debil: "cortante" },
    agil_piel: { fuerte: "cortante", debil: "perforante" },
  }[perfil];
  if (!cfg || !u.d.rsSplit) return u;
  const split = u.d.rsSplit;
  const fuerte = Number(split[cfg.fuerte]) || 0;
  const debil = Number(split[cfg.debil]) || 0;
  // delta cuantizado a decenas: la RS enemiga Carbono siempre es discreta
  // (10, 20, 30...), nunca 13/18/27. Mantiene la suma y no deja negativos.
  const brutoDelta = Math.floor((Math.min(fuerte, debil) * 0.35) / 10) * 10;
  const delta = debil >= 10 ? Math.max(10, Math.min(debil, brutoDelta)) : 0;
  split[cfg.fuerte] = fuerte + delta;
  split[cfg.debil] = debil - delta;
  if (u.pj) u.pj.perfilRS = perfil;
  return u;
}

// Descanso corto de 3 oleadas: cura 50% del PS faltante, restaura AG/RC y
// limpia debuffs. Nunca resucita a caidos/muertos.
function aplicarDescansoCortoCarbon(eq) {
  if (!Array.isArray(eq)) return eq;
  for (const u of eq) {
    if (!u || !u.est || !u.d) continue;
    if (u.est.caido || u.est.muerto || Number(u.est.ps) <= 0) continue;
    const psMax = Number(u.d.psMax) || 0;
    u.est.ps = Math.min(psMax, (Number(u.est.ps) || 0) + Math.ceil((psMax - (Number(u.est.ps) || 0)) * 0.5));
    u.est.ag = Number(u.d.agMax) || 0;
    const rcInicial = Number(u.d.rcInicial) || Math.ceil((Number(u.d.rcMax) || 6) / 2);
    u.est.rc = Math.max(Number(u.est.rc) || 0, rcInicial);
    u.est.eeActivos = {};
    u.est.eeContadores = {};
    u.est.eeNuevosTurno = {};
    u.est.enTerrenoDificil = false;
    u.est.inmovilizado = false;
    u.est.derribado = false;
    u.est.expuesto = false;
    u.est.protegerAliadoCiclo = false;
    limpiarRetaguardiaDe(u);
    u.est.flanqueadoPor = [];
  }
  return eq;
}

const semilla = (s) => { RNG = CORE_CARBON.rng.crearRng(s); };
const d6 = () => CORE_CARBON.dice.d6(RNG);

// Fase 6: utilidades puras extraídas a core/motor_util.js.
const MOTOR_UTIL = CORE_CARBON.util;
const {
  clamp, escalon, podDeAnima,
  cargaMaximaCarbon, capacidadCargaCarbon, cargaMaxCarbon, cargaMaxima, capacidadCarga,
  poolASCarbon, poolAS, esAccionASCarbon, bonusAlcanceCACTamano,
} = MOTOR_UTIL;

// ── Spec usuario: POD = Ánima ─────────────────────────────────────────
// POD deja de ser un atributo comprable: se deriva siempre del Ánima.
// `datos.js` conserva la lista histórica de 8 atributos (es inmutable),
// pero el modo Carbono elimina `atrs.POD` y usa `pj.poder = pj.anima`.
const ATRS_CARBON = SOTS_CORE ? SOTS_CORE.ATRS_CARBON : ["FUE", "TEC", "AGI", "CON", "VOL", "MEN", "CAR"];
if (typeof globalThis !== "undefined") globalThis.ATRS_CARBON = ATRS_CARBON;
// Spec usuario: POD deja de ser atributo. `datos.js` es inmutable, así que se
// retira del array compartido al cargar este motor (el archivo no se toca).
if (typeof ATRS !== "undefined") {
  const iPod = ATRS.indexOf("POD");
  if (iPod >= 0) ATRS.splice(iPod, 1);
}
if (typeof ATRS_NOMBRE !== "undefined") delete ATRS_NOMBRE.POD;

// Carga de equipamiento: FUE + 3 (mínimo 4 con FUE 1). También alimenta la
// acción de Carga (movimiento + ataque) del turno Carbono.
function cargaCarbon(u, foe, reglas, log) {
  // Polimórfico: con objetivo ejecuta la acción de Carga (movimiento+ataque);
  // sin objetivo devuelve la capacidad de carga FUE+3.
  if (foe && foe.est) return accionCargaCarbon(u, foe, reglas, log);
  return cargaMaximaCarbon(u);
}

function tieneBarrido(u) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj) return false;
  const esps = Array.isArray(pj.especialidades) ? pj.especialidades : [];
  return pj.barrido === true || pj.especialidadBarrido === true
    || esps.some(e => {
      const id = typeof e === "string" ? e : (e && (e.id || e.nombre) ? String(e.id || e.nombre) : "");
      return id.toLowerCase().includes("barrido");
    })
    || pasivaSimDe(u, "barrido") > 0;
}

// Ambidiestro NO elimina el coste de AG de las acciones adicionales.
// El coste se calcula aquí, ignorando cualquier flag `ambidiestro` que los
// datos pudieran declarar; solo un descuento explícito (`descuentoAPExtra`)
// reduce la compra de la AP adicional.
// 0.14 §Combate (Aturdimiento, Core book L9171): en modo Carbono, las
// Acciones Adicionales y las reacciones cuestan el doble de AG. También las
// defensas (el llamador multiplica por este factor).
function multCosteAturdCarbon(u, reglas) {
  var mult = (reglas && reglas.modoCarbon && u && tieneEE(u, "aturdimiento")) ? 2 : 1;
  // Fenix en Postura Fuego Azul: reacciones a mitad de AG (minimo 10 en el
  // llamador). Aura prestada por Fogata tambien aplica al aliado.
  if (reglas && reglas.modoCarbon && u && u.pj && !u.pj.enemigo) {
    var post = posturaFenixDe(u);
    var prestada = u.est && u.est.buffs && u.est.buffs.auraPrestada;
    if ((post.azul && pasivaSimDe(u, "auraLlamas") > 0) || (prestada && prestada.azul)) {
      mult *= 0.5;
    }
  }
  return mult;
}

function costeAACarbon(u, reglas, tipo) {
  const base = tipo === "ap"
    ? (reglas && reglas.costeAPextra != null ? reglas.costeAPextra : 60)
    : (reglas && reglas.costeASextra != null ? reglas.costeASextra : 20);
  const pj = u && u.pj ? u.pj : u;
  const esps = (pj && Array.isArray(pj.especialidades)) ? pj.especialidades : [];
  const ambidiestro = !!(pj && (pj.ambidiestro || pj.ambidiestra))
    || esps.some(e => String(typeof e === "object" ? (e && (e.id || e.nombre)) : e).toLowerCase().includes("ambidiestr"));
  const descuento = (tipo === "ap" && !ambidiestro)
    ? (Number(pasivaSimDe(u, "descuentoAPExtra")) || 0) : 0;
  return Math.max(tipo === "ap" ? 20 : 0, base - descuento) * multCosteAturdCarbon(u, reglas);
}

// ── Modo Carbono: constantes de contrato ──────────────────────────────
// Arma canónica de las 9 clases (BAS 30 / AGR 45 / CRIT 60 con los
// multiplicadores legacy 10/15/20). No se inserta en `ARMAS`: se resuelve
// con `armaDePJ`, de modo que el array global nunca se muta.
const ARMA_CARBON = SOTS_CORE ? SOTS_CORE.ARMA_CARBON : {
  id: "arma_carbon_30_45_60",
  nombre: "Arma canónica (BAS 30 / AGR 45 / CRIT 60)",
  unidades: [3, 3, 3],
  cac: true,
  rango: 0,
  tipo: "cortante",
  peso: 3,
  rasgos: [],
};

const TRIGGERS_VALIDOS_CARBON = SOTS_CORE ? SOTS_CORE.TRIGGERS_VALIDOS_CARBON : [
  "esquivar_cac", "esquivar", "aturdir", "aturdir_paralizar_exponer",
  "impacto_electrico_aturdido", "instantaneo", "al_quedar_expuesto",
  "al_aplicar_paralisis",
];
// Accesibles también desde tests que cargan el motor en un contexto vm
// (las declaraciones `const` no se exponen como propiedades del global).
if (typeof globalThis !== "undefined") {
  globalThis.ARMA_CARBON = ARMA_CARBON;
  globalThis.TRIGGERS_VALIDOS_CARBON = TRIGGERS_VALIDOS_CARBON;
}

// Resuelve el arma de una unidad sin tocar `ARMAS`. El arma canónica de
// Carbono vive fuera del catálogo global.
function armaDePJ(pj) {
  if (pj && pj.armaLibre) return pj.armaLibre;
  if (pj && pj.armaId === ARMA_CARBON.id) return ARMA_CARBON;
  const directa = ARMAS.find(a => a.id === (pj && pj.armaId));
  if (directa) return directa;
  // Armas de kit Carbono: viven en systems/sots/datos/equipo.js, no en el
  // array legacy. Se consultan sin mutar ninguno de los dos catálogos.
  const armasKit = SOTS_EQUIPO && Array.isArray(SOTS_EQUIPO.ARMAS) ? SOTS_EQUIPO.ARMAS : null;
  if (armasKit) {
    const kit = armasKit.find(a => a.id === (pj && pj.armaId));
    if (kit) return kit;
  }
  return ARMAS[0];
}

// Armadura canónica de una unidad: primero el catálogo legacy, luego los kits
// Carbono (rsPool). Nunca muta ARMADURAS.
function armaduraDePJ(pj) {
  if (pj && pj.armaduraLibre) return pj.armaduraLibre;
  const id = pj && pj.armaduraId;
  const directa = ARMADURAS.find(a => a.id === id);
  if (directa) return directa;
  const armadurasKit = SOTS_EQUIPO && Array.isArray(SOTS_EQUIPO.ARMADURAS) ? SOTS_EQUIPO.ARMADURAS : null;
  if (armadurasKit) {
    const kit = armadurasKit.find(a => a.id === id);
    if (kit) return kit;
  }
  return ARMADURAS[0];
}

// ── Retaguardia / flanqueo Carbono (Canon 0.14 L667/L758) ─────────────
// Estado bidireccional: `u.est.retaguardiaDe` apunta al objetivo flanqueado y
// `foe.est.flanqueadoPor` guarda la lista inversa. Así el giro del defensor al
// inicio de su turno limpia en O(1) a todos sus flanqueadores.
function esMoribundo(u) {
  return !!(u && u.est && u.est.moribundo);
}

// Regla usuario: un Moribundo/KO está fuera de combate. En Carbono tampoco
// puede ser objetivo ni actuar; en legacy solo el estado `caido` lo excluye.
function estaFueraDeCombate(u, reglas) {
  if (!u || !u.est) return true;
  if (reglas && reglas.modoCarbon) {
    return Boolean(u.est.caido || esMoribundo(u) || u.est.ps <= 0);
  }
  return Boolean(u.est.caido);
}

function tieneRetaguardiaSobre(atk, def) {
  return Boolean(atk && atk.est && def && atk.est.retaguardiaDe === def && !def.est.caido);
}

function limpiarRetaguardiaDe(u) {
  if (!u || !u.est) return;
  const objetivo = u.est.retaguardiaDe;
  if (objetivo && objetivo.est && Array.isArray(objetivo.est.flanqueadoPor)) {
    objetivo.est.flanqueadoPor = objetivo.est.flanqueadoPor.filter(x => x !== u);
  }
  u.est.retaguardiaDe = null;
}

function limpiarRetaguardiaSobre(def, reglas) {
  if (!def || !def.est) return;
  const lista = Array.isArray(def.est.flanqueadoPor) ? def.est.flanqueadoPor.slice() : [];
  for (const u of lista) {
    if (u && u.est && u.est.retaguardiaDe === def) u.est.retaguardiaDe = null;
  }
  def.est.flanqueadoPor = [];
}

function establecerRetaguardia(u, foe) {
  if (!u || !u.est || !foe || !foe.est) return false;
  limpiarRetaguardiaDe(u);
  u.est.retaguardiaDe = foe;
  if (!Array.isArray(foe.est.flanqueadoPor)) foe.est.flanqueadoPor = [];
  if (foe.est.flanqueadoPor.indexOf(u) < 0) foe.est.flanqueadoPor.push(u);
  return true;
}

// Acción Secundaria: 50% de ponerse en la retaguardia del objetivo (75% con Flanco Débil).
// Canon 1-12: Flanqueo aditivo. AP base 67%, AS base 33% (Flanco Debil 75%).
// Terreno Moldeable +15%, Tuneladora (propia o aliada) +50%, Terreno Dificil
// -25% salvo Terreno Moldeable. Se suma y se recorta a [0, 1].
function probFlanqueoDe(u, foe, modo) {
  let prob = (modo === "ap") ? 0.67 : 0.33;
  if (modo === "as" && pasivaSimDe(u, "flancoDebil") > 0) prob = 0.75;
  if (pasivaSimDe(u, "terrenoMoldeable") > 0) prob += 0.15;
  let tuneladora = !!(u && u.est && u.est.tuneladoraActiva);
  if (!tuneladora && u && u.est && Array.isArray(u.est.aliadosUnidades)) {
    tuneladora = u.est.aliadosUnidades.some(a => a && a !== u && a.est && a.est.tuneladoraActiva
      && !a.est.caido && !a.est.muerto);
  }
  if (tuneladora) prob += 0.50;
  if (u && u.est && u.est.enTerrenoDificil && !unidadVuelaCarbon(u)
    && !(pasivaSimDe(u, "terrenoMoldeable") > 0)) prob -= 0.25;
  // Armas a distancia / asta / latigo: bono aditivo de flanqueo (+10% + 5% tras ataque con asta).
  if (u && u.pj && !u.pj.enemigo) {
    const armaFl = armaDePJ(u.pj);
    if (armaFl && Number(armaFl.bonusFlanqueo) > 0) prob += Number(armaFl.bonusFlanqueo);
    if (u.est && Number(u.est.bonoFlanqueoAsta) > 0) prob += Number(u.est.bonoFlanqueoAsta);
  }
  return clamp(prob, 0, 1);
}

// Alias historico (compatibilidad interna).
function probFlanqueoASDe(u) {
  return probFlanqueoDe(u, null, "as");
}

function intentarFlanqueoAS(u, foe, reglas, log) {
  if (!u || !foe || !u.est || !u.est.acciones || !u.est.acciones.as
    || u.est.caido || esMoribundo(u) || u.est.inmovilizado || u.est.derribado
    || tieneRetaguardiaSobre(u, foe)) {
    return { ok: false, exito: false };
  }
  u.est.acciones.as = false;
  const prob = probFlanqueoDe(u, foe, "as");
  const pctStr = Math.round(prob * 100);
  const exito = RNG() < prob;
  if (exito) {
    establecerRetaguardia(u, foe);
    u.est.stats.flanqueosAS = (u.est.stats.flanqueosAS || 0) + 1;
    if (log && typeof log.push === "function") {
      log.push(`${u.pj.nombre} flanquea a ${foe.pj.nombre} (AS ${pctStr}%): ¡retaguardia conseguida!`);
    }
  } else if (log && typeof log.push === "function") {
    log.push(`${u.pj.nombre} intenta flanquear a ${foe.pj.nombre} (AS ${pctStr}%): falla`);
  }
  return { ok: true, exito };
}

// Acción Principal: retaguardia asegurada (100%).
function flanqueoAseguradoAP(u, foe, reglas, log) {
  if (!u || !foe || !u.est || !u.est.acciones || !u.est.acciones.ap
    || u.est.caido || esMoribundo(u) || u.est.inmovilizado || u.est.derribado
    || tieneRetaguardiaSobre(u, foe)) {
    return { ok: false, exito: false };
  }
  u.est.acciones.ap = false;
  const prob = probFlanqueoDe(u, foe, "ap");
  const pctStr = Math.round(prob * 100);
  const exito = RNG() < prob;
  if (exito) {
    establecerRetaguardia(u, foe);
    u.est.stats.flanqueosAP = (u.est.stats.flanqueosAP || 0) + 1;
    if (log && typeof log.push === "function") {
      log.push(`${u.pj.nombre} toma la retaguardia de ${foe.pj.nombre} (AP ${pctStr}%)`);
    }
  } else if (log && typeof log.push === "function") {
    log.push(`${u.pj.nombre} intenta flanquear a ${foe.pj.nombre} (AP ${pctStr}%): falla`);
  }
  return { ok: true, exito };
}

// EV de daño neto esperado de un ataque de arma (AP o AS) contra `foe`.
function _evAtaqueArmaCarbon(u, foe, reglas, as, espalda) {
  if (!u || !u.pj || !foe || !foe.pj) return 0;
  const arma = armaDePJ(u.pj);
  const tipo = u.pj.enemigo ? (u.pj.tipoDano || "contundente") : ((arma && arma.tipo) || "contundente");
  const perfil = u.pj.enemigo ? valoresEnemigo(u.pj, reglas) : valoresArma(u.pj, reglas).valores;
  const poolAP = statTECDe(u);
  const pool = as ? poolASCarbon(poolAP, reglas) : poolAP;
  const sinDef = tieneEE(foe, "aturdimiento")
    || (reglas.expuestoNoDefiende && foe.est.expuesto)
    || foe.est.caido;
  const defPoolBase = Math.max(
    (foe.pj.atrs && foe.pj.atrs.AGI) || 0, statTECDe(foe), (foe.pj.atrs && foe.pj.atrs.FUE) || 0);
  // Carbon: las reacciones defensivas tiran −2 dados (como AS).
  const defPool = sinDef ? 0 : Math.max(1, defPoolBase - 2);
  const prob = probUmbrales(pool, {
    reglas, defPool, defExtra: 0, defStatPlus: false, espalda: !!espalda,
  });
  const neto = valorPerfilNeto(u, foe, perfil, prob, tipo, 1, null, 0, {}, reglas).neto;
  return (prob.p.impacto || 0) * (neto || 0);
}

// Decisión EV (sin ramas por clase): ¿merece la pena gastar una acción en
// asegurar la retaguardia antes de atacar? Devuelve "as", "ap" o null.
function debeFlanquearAntesDeAtacar(u, foe, reglas) {
  if (!reglas || !reglas.modoCarbon) return null;
  if (!u || !foe || !u.est || !u.est.acciones || !foe.est) return null;
  if (u.est.caido || u.est.inmovilizado || u.est.derribado || esMoribundo(u)) return null;
  if (tieneRetaguardiaSobre(u, foe) || foe.est.expuesto || foe.est.caido) return null;
  if (tieneEE(foe, "vision_remota") || foe.est.visionRemota) return null;
  if (pasivaSimDe(foe.pj, "inmuneEspalda") || foe.est.ps <= 0) return null;
  const evAPFrente = _evAtaqueArmaCarbon(u, foe, reglas, false, false);
  const evASFrente = _evAtaqueArmaCarbon(u, foe, reglas, true, false);
  const evAPEspalda = _evAtaqueArmaCarbon(u, foe, reglas, false, true);
  const evASEspalda = _evAtaqueArmaCarbon(u, foe, reglas, true, true);
  const apDisp = !!u.est.acciones.ap;
  const asDisp = !!u.est.acciones.as;
  const pAS = probFlanqueoDe(u, foe, "as");
  const pAP = probFlanqueoDe(u, foe, "ap");
  if (apDisp && asDisp) {
    const opt0 = evAPFrente + evASFrente;
    const opt1 = pAS * evAPEspalda + (1 - pAS) * evAPFrente;
    const opt2 = pAP * evASEspalda + (1 - pAP) * evASFrente;
    if (opt1 > opt0 * 1.05 && opt1 >= opt2) return "as";
    if (opt2 > opt0 * 1.05) return "ap";
    return null;
  }
  // Solo se flanquea si queda un ataque que ejecutar en el mismo turno:
  // AS exige AP/AP-extra disponible; AP exige AS disponible (ya cubierto
  // arriba). Nunca se gasta la última acción en flanquear: el enemigo giraría
  // en su inicioTurno y la retaguardia se perdería sin atacar.
  if (asDisp && !apDisp && !!u.est.acciones.apExtra) {
    if (pAS * evASEspalda + (1 - pAS) * evASFrente > evASFrente * 1.35) return "as";
  }
  return null;
}

// ── Movimiento y alcance (rejilla simple, canon 0.14 §2.3/§3.4) ───────
// Módulo aislado del modo Carbono: las rutas legacy no leen `est.pos` ni
// `est.rejilla`, así que las 5 suites históricas conservan su resultado.
// Rejilla ortogonal (Manhattan), 4 direcciones; el terreno difícil cuesta 2
// casillas y la cobertura resta un éxito a los ataques a distancia.
const TERRENOS_CARBON = SOTS_CORE ? SOTS_CORE.TERRENOS_CARBON : {
  normal: { coste: 1, cobertura: false },
  dificil: { coste: 2, cobertura: false },
  cobertura: { coste: 1, cobertura: true },
  bloqueado: { coste: Infinity, cobertura: false },
};

function crearRejillaCarbon(opts) {
  opts = opts || {};
  const ancho = Math.max(2, Math.floor(Number(opts.ancho) || 12));
  const alto = Math.max(2, Math.floor(Number(opts.alto) || 12));
  const celdas = [];
  for (let y = 0; y < alto; y++) {
    const fila = [];
    for (let x = 0; x < ancho; x++) fila.push("normal");
    celdas.push(fila);
  }
  const rejilla = { ancho, alto, celdas, unidades: [] };
  for (const t of (opts.terreno || [])) {
    if (!t) continue;
    const x = Math.floor(Number(t.x)), y = Math.floor(Number(t.y));
    if (x < 0 || y < 0 || x >= ancho || y >= alto) continue;
    rejilla.celdas[y][x] = TERRENOS_CARBON[t.tipo] ? t.tipo : "normal";
  }
  return rejilla;
}

function terrenoEnCarbon(rejilla, pos) {
  if (!rejilla || !pos) return "normal";
  const x = Math.floor(Number(pos.x)), y = Math.floor(Number(pos.y));
  if (x < 0 || y < 0 || x >= rejilla.ancho || y >= rejilla.alto) return "bloqueado";
  return rejilla.celdas[y][x] || "normal";
}

function costeCasillaCarbon(rejilla, pos) {
  const t = TERRENOS_CARBON[terrenoEnCarbon(rejilla, pos)];
  return t ? t.coste : 1;
}

function esCoberturaCarbon(rejilla, pos) {
  const t = TERRENOS_CARBON[terrenoEnCarbon(rejilla, pos)];
  return !!(t && t.cobertura);
}

function casillaOcupadaCarbon(rejilla, pos, excepto) {
  if (!rejilla || !pos) return false;
  return (rejilla.unidades || []).some(u => u !== excepto && u.est && u.est.pos
    && u.est.pos.x === pos.x && u.est.pos.y === pos.y);
}

function distanciaCasillasCarbon(a, b) {
  if (!a || !b) return 0;
  return Math.abs(Number(a.x) - Number(b.x)) + Math.abs(Number(a.y) - Number(b.y));
}

// Alcance en casillas. Las armas de datos guardan `rango` en “unidades” de 6
// casillas (rango 1 = 6, rango 2 = 12, escopeta 0.5 = 3). El arma canónica
// de Carbono es CAC (alcance 1).
function alcanceArmaCarbon(arma, u) {
  if (!arma || arma.cac) return 1 + bonusAlcanceCACTamano(u);
  if (arma.alcanceCasillas != null) return Math.max(1, Math.floor(arma.alcanceCasillas));
  const rango = Number(arma.rango) || 0;
  // Datos históricos: 0.5/1/2 se expresan en unidades de 6 casillas. Los
  // valores >=3 se aceptan ya en casillas (p. ej. Rango 6 / Rango 3).
  if (rango >= 3) return Math.max(1, Math.round(rango));
  return Math.max(1, Math.round(rango * 6));
}

// Spec usuario: Rango 6 → −1 éxito cada 6 casillas; Rango 3 → cada 3.
// (El rango de datos se guarda en unidades de 6 casillas: rango 1 = 6.)
function pasoAlcanceArmaCarbon(arma) {
  return alcanceArmaCarbon(arma) <= 3 ? 3 : 6;
}

// Movimiento canon 0.14: AP = AGL + 3; AS = AGL. Derribado: 3/1.
// Parálisis inmoviliza (0 movimiento); inmovilizado también 0. Solo cuenta
// el movimiento de la acción que sigue disponible.
function movimientoBaseCarbon(u, reglas, tipo) {
  tipo = tipo || "ap";
  if (!u || !u.est) return 0;
  const acc = u.est.acciones || {};
  const disponible = tipo === "as" ? acc.as !== false : acc.ap !== false;
  if (!disponible) return 0;
  const agl = Math.max(0, Number(u.pj && u.pj.atrs && u.pj.atrs.AGI) || 0);
  let base = tipo === "as" ? agl : agl + 3;
  if (u.est.derribado) base = tipo === "as" ? 1 : 3;
  if (u.est.inmovilizado) base = 0;
  // 0.14 (Parálisis, Core book L9167): inmovilización total.
  if (tieneEE(u, "paralisis")) return 0;
  // Sprint (spec usuario): 40 AG duplican el movimiento de una acción.
  if (u.est.sprintActivo || u.est.sprint) base *= 2;
  // Aceleración (Cronomante): duplica el movimiento de la acción.
  if (u.est.buffs && u.est.buffs.movDoble) base *= 2;
  // Forma de Llama (Fenix, Postura Azul): +2 de movimiento.
  if (pasivaSimDe(u, "formaLlama") > 0 && posturaFenixDe(u).azul) base += 2;
  return Math.max(0, base);
}

// Sprint: paga 40 AG y duplica el movimiento de la acción en curso. Se
// consume al ejecutar el movimiento (o al inicio del siguiente turno).
function sprintCarbon(u, reglas, log) {
  if (!u || !u.est) return false;
  if (u.est.sprintActivo) return true;
  const coste = Math.max(0, Number(reglas && reglas.costeSprint != null
    ? reglas.costeSprint : 40));
  if (u.est.ag < coste) return false;
  u.est.ag -= coste;
  u.est.stats.agGastado += coste;
  u.est.expuesto = u.est.ag <= 0;
  u.est.sprintActivo = true;
  u.est.sprint = true;
  if (log) log.push(`${u.pj.nombre} usa Sprint (−${coste} AG): movimiento duplicado`);
  return true;
}

// Acción de Carga (spec usuario): movimiento + ataque. Consume la AP si está
// libre, cierra distancia y golpea; el ataque cuenta como cargado.
function sprint(u, reglas, log) { return sprintCarbon(u, reglas, log); }
function accionCargaCarbon(u, foe, reglas, log, opts) {
  opts = opts || {};
  if (!u || !u.est || !foe || !foe.est || foe.est.caido) return null;
  if (!u.est.acciones || !u.est.acciones.ap) return null;
  const rejilla = u.est.rejilla || foe.est.rejilla;
  const dist = (u.est.pos && foe.est.pos)
    ? distanciaCasillasCarbon(u.est.pos, foe.est.pos) : 0;
  const arma = u.pj.enemigo ? null : armaDePJ(u.pj);
  // Refuerzo Balístico ★ (Cazador): la Carga puede ejecutarse a distancia,
  // sin necesidad de cerrar la distancia del objetivo.
  const cargaBalistica = pasivaSimDe(u, "refuerzoBalistico") > 0
    && !!(arma && !arma.cac);
  let mov = 0;
  if (!cargaBalistica && dist > 1 && rejilla) {
    const presupuesto = Math.max(movimientoBaseCarbon(u, reglas, "ap"),
      Math.round((u.pj.atrs.AGI || 0) + 3));
    mov = moverUnidadCarbon(u, foe.est.pos, reglas, log, {
      presupuesto, foe, hasta: foe.est.pos, detenerDistancia: 1,
    });
  }
  const alcanza = cargaBalistica || !u.est.pos || !foe.est.pos
    || distanciaCasillasCarbon(u.est.pos, foe.est.pos) <= alcanceArmaCarbon(arma, u);
  if (!alcanza) return { cargada: true, mov, ataque: null };
  // 0.14 (Ataque Cargado, Core book L760/940): la carga cuesta 20 AG o, si no
  // alcanza el AG, consume la AS. Sin pago no hay bonificación de carga.
  const costeCargaAG = Number(reglas && reglas.cargadoCosteAG) || 0;
  let cargado = false;
  let pagoCarga = null;
  if (costeCargaAG > 0) {
    if (u.est.ag >= costeCargaAG) {
      u.est.ag -= costeCargaAG;
      u.est.stats.agGastado += costeCargaAG;
      cargado = true;
      pagoCarga = `Carga (−${costeCargaAG} AG)`;
    } else if (u.est.acciones && u.est.acciones.as) {
      u.est.acciones.as = false;
      cargado = true;
      pagoCarga = "Carga (AS)";
    }
  }
  // Llamada explícita del piloto ML (ATK_CARGA): permite forzar la condición
  // de Cargado cuando el coste ya se pagó (o cuando el coste es 0).
  if (opts.forzarCargado && (cargado || costeCargaAG <= 0)) cargado = true;
  u.est.acciones.ap = false;
  if (log && pagoCarga) log.push(`${u.pj.nombre}: ${pagoCarga}`);
  const distAtaque = cargaBalistica && u.est.pos && foe.est.pos
    ? distanciaCasillasCarbon(u.est.pos, foe.est.pos) : 0;
  const r = resolverAtaque(u, foe, {
    defensa: "auto", distancia: distAtaque, zona: zonaAtaqueCarbon(u, foe),
    accion: "carga", cargado,
    aplicaEE: u.pj.enemigo ? u.pj.aplicaEE : firmaAplicable(u),
  }, reglas, "carga");
  if (log) log.push(...(r.log || []));
  return { cargada: true, mov, ataque: r };
}

function orientarHaciaCarbon(u, objetivo) {
  if (!u || !u.est || !u.est.pos || !objetivo || !objetivo.est || !objetivo.est.pos) return;
  const dx = objetivo.est.pos.x - u.est.pos.x;
  const dy = objetivo.est.pos.y - u.est.pos.y;
  if (Math.abs(dx) >= Math.abs(dy) && dx !== 0) u.est.facing = dx > 0 ? "e" : "o";
  else if (dy !== 0) u.est.facing = dy > 0 ? "s" : "n";
}

// Giro tras reacción/impacto: el defensor puede reorientarse hacia quien le
// atacó una vez resuelta la reacción (o tras recibir el golpe).
function giroTrasReaccionCarbon(u, atacante) {
  if (!u || !u.est) return null;
  orientarHaciaCarbon(u, atacante);
  u.est.giroReaccion = true;
  return u.est.facing;
}

// Zona de control: frente / flanco / espalda respecto a la orientación del
// defensor. La espalda convierte el ataque en crítico (regla existente).
function zonaDesdePosCarbon(pos, def) {
  if (!pos || !def || !def.est || !def.est.pos) return "frente";
  const dx = Number(pos.x) - def.est.pos.x;
  const dy = Number(pos.y) - def.est.pos.y;
  if (dx === 0 && dy === 0) return "frente";
  const f = def.est.facing;
  const fx = f === "e" ? 1 : (f === "o" || f === "w") ? -1 : 0;
  const fy = f === "s" ? 1 : f === "n" ? -1 : 0;
  if (fx === 0 && fy === 0) return "frente";
  const dot = dx * fx + dy * fy;
  if (dot < 0) return "espalda";
  if (dot === 0) return "flanco";
  return "frente";
}

function zonaAtaqueCarbon(atk, def) {
  if (!atk || !atk.est) return "frente";
  // Retaguardia posicional: si el atacante ya tomó la espalda del objetivo,
  // el ataque se resuelve como espalda aunque la rejilla diga otra cosa.
  if (tieneRetaguardiaSobre(atk, def)) return "espalda";
  return zonaDesdePosCarbon(atk.est.pos, def);
}

function ataqueOportunidadCarbon(def, atk, reglas, log) {
  if (!def || !atk || !def.est || !atk.est || def.est.caido || def.est.oportunidadUsada) return null;
  if (!reglas || !reglas.modoCarbon) return null;
  const coste = (reglas.agPorDefensa || 0) * multCosteAturdCarbon(def, reglas);
  if (def.est.ag < coste) return null;
  def.est.oportunidadUsada = true;
  if (coste > 0) {
    def.est.ag -= coste;
    def.est.stats.agGastado += coste;
  }
  log.push(`Ataque de oportunidad de ${def.pj.nombre} contra ${atk.pj.nombre}`);
  const r = resolverAtaque(def, atk, {
    defensa: "auto", distancia: 0, accion: "reaccion",
    zona: zonaAtaqueCarbon(def, atk),
  }, reglas, "oportunidad");
  log.push(...(r.log || []));
  if (r && !r.defendido && r.tier && r.tier !== "fallo") atk.est.interrumpido = true;
  return r;
}

function moverUnidadCarbon(u, destino, reglas, log, opts) {
  opts = opts || {};
  log = log || [];
  if (!u || !u.est || !u.est.pos || !destino) return 0;
  const rejilla = u.est.rejilla;
  const tipo = opts.tipo || "ap";
  const presupuesto = opts.presupuesto != null
    ? opts.presupuesto : movimientoBaseCarbon(u, reglas, tipo);
  let restante = Math.max(0, presupuesto - (u.est.movUsado || 0));
  if (restante <= 0) return 0;
  const origen = { x: u.est.pos.x, y: u.est.pos.y };
  const objetivo = { x: Math.floor(Number(destino.x)), y: Math.floor(Number(destino.y)) };
  const hasta = opts.hasta || null;
  const detener = opts.detenerDistancia != null ? Math.max(0, opts.detenerDistancia) : null;
  let pasos = 0;
  while (u.est.pos.x !== objetivo.x || u.est.pos.y !== objetivo.y) {
    if (hasta && detener != null
      && distanciaCasillasCarbon(u.est.pos, hasta) <= detener) break;
    if (u.est.interrumpido) break;
    const dx = objetivo.x - u.est.pos.x;
    const dy = objetivo.y - u.est.pos.y;
    const cands = [];
    // Greedy Manhattan: primero el eje dominante, luego el otro.
    if (Math.abs(dx) >= Math.abs(dy) && dx !== 0) {
      cands.push({ x: u.est.pos.x + Math.sign(dx), y: u.est.pos.y });
    }
    if (dy !== 0) cands.push({ x: u.est.pos.x, y: u.est.pos.y + Math.sign(dy) });
    if (Math.abs(dx) < Math.abs(dy) && dx !== 0) {
      cands.push({ x: u.est.pos.x + Math.sign(dx), y: u.est.pos.y });
    }
    let movido = false;
    for (const c of cands) {
      if (casillaOcupadaCarbon(rejilla, c, u)) continue;
      const coste = costeCasillaCarbon(rejilla, c);
      if (!isFinite(coste) || coste > restante) continue;
      u.est.pos = { x: c.x, y: c.y };
      restante -= coste;
      u.est.movUsado = (u.est.movUsado || 0) + coste;
      pasos++;
      movido = true;
      break;
    }
    if (!movido) break;
  }
  const desplazado = distanciaCasillasCarbon(origen, u.est.pos);
  if (desplazado > 0 && (u.est.sprintActivo || u.est.sprint)) {
    u.est.sprintActivo = false;
    u.est.sprint = false;
  }
  if (desplazado > 0) {
    log.push(`${u.pj.nombre} se mueve ${desplazado} casilla(s) (${u.est.pos.x},${u.est.pos.y})`);
    const enemigo = opts.foe || (rejilla && rejilla.unidades
      ? rejilla.unidades.find(z => z !== u && z.est && z.est.pos) : null);
    const salio = enemigo && distanciaCasillasCarbon(origen, enemigo.est.pos) <= 1
      && distanciaCasillasCarbon(u.est.pos, enemigo.est.pos) > 1;
    if (salio && !opts.retirada && !opts.silencioso) {
      ataqueOportunidadCarbon(enemigo, u, reglas, log);
    }
  }
  // Toda casilla recorrida (avance, retirada, carga o sprint) activa la
  // recuperación de AG de Carga Estática, sin depender del punto de llamada.
  recuperarAGPorMovimiento(u, desplazado, log);
  return desplazado;
}

// Retirada táctica §3.4: consume AP (2 casillas) o AS (1 casilla) y evita el
// ataque de oportunidad. Se usa cuando un tirador queda pegado.
// Tormenta (Carga Estática): la pasiva `movimientoRecupera` convierte cada
// movimiento real en una recuperación de AG escalada por `recup`. La marca
// puede venir de la pasiva de PJ o de una habilidad conocida (T1+ de Ánima).
function tieneMovimientoRecupera(u) {
  if (!u || !u.pj) return false;
  if (pasivaSimDe(u, "movimientoRecupera")) return true;
  return habilidadesConocidas(u).some(x => x && x.sim && x.sim.movimientoRecupera);
}

function recuperarAGPorMovimiento(u, mov, log) {
  const casillas = (mov && typeof mov === "object")
    ? (Number(mov.casillas) || 0) : (Number(mov) || 0);
  if (!u || !u.est || casillas <= 0) return 0;
  if (!tieneMovimientoRecupera(u)) return 0;
  // Sin `recup` explicito se usa el 10% de la AG maxima (nunca un 10 fijo
  // que infrapagaba a PJs con AG alta).
  const recup = (u.d && u.d.recup)
    || Math.max(1, Math.round(((u.d && u.d.agMax) || 100) * 0.10));
  return curarAG(u, recup, log || [], "Carga Estática");
}

function retirarseCarbon(u, foe, reglas, log) {
  if (!u || !u.est || !u.est.pos || !foe || !foe.est || !foe.est.pos) return 0;
  const dx = u.est.pos.x - foe.est.pos.x;
  const dy = u.est.pos.y - foe.est.pos.y;
  let ax = 0, ay = 0;
  if (Math.abs(dx) >= Math.abs(dy) && dx !== 0) ax = Math.sign(dx);
  else if (dy !== 0) ay = Math.sign(dy);
  const destino = { x: u.est.pos.x + ax, y: u.est.pos.y + ay };
  const ap = movimientoBaseCarbon(u, reglas, "ap");
  const tope = ap > 0 ? 2 : 1;
  const mov = moverUnidadCarbon(u, destino, reglas, log, {
    presupuesto: Math.min(ap > 0 ? ap : movimientoBaseCarbon(u, reglas, "as"), tope),
    retirada: true, foe,
  });
  if (mov > 0) {
    u.est.retiradaTurno = true;
    log.push(`${u.pj.nombre} se retira tácticamente (${mov} casilla(s))`);
  }
  return mov;
}

// Elige la casilla adyacente al objetivo con mejor zona (espalda > flanco >
// frente) y menor distancia. Si no hay ninguna libre, avanza hacia el objetivo.
function elegirAproximacionCarbon(u, foe, rejilla, presupuesto) {
  const objetivo = foe.est.pos;
  const candidatas = [
    { x: objetivo.x + 1, y: objetivo.y }, { x: objetivo.x - 1, y: objetivo.y },
    { x: objetivo.x, y: objetivo.y + 1 }, { x: objetivo.x, y: objetivo.y - 1 },
  ];
  const peso = { espalda: 2, flanco: 1, frente: 0 };
  let mejor = null, mejorPeso = -1, mejorDist = Infinity;
  for (const c of candidatas) {
    if (c.x < 0 || c.y < 0 || c.x >= rejilla.ancho || c.y >= rejilla.alto) continue;
    if (casillaOcupadaCarbon(rejilla, c, u)) continue;
    if (!isFinite(costeCasillaCarbon(rejilla, c))) continue;
    const dist = distanciaCasillasCarbon(u.est.pos, c);
    if (dist > presupuesto) continue;
    const z = peso[zonaDesdePosCarbon(c, foe)] || 0;
    if (z > mejorPeso || (z === mejorPeso && dist < mejorDist)) {
      mejor = c; mejorPeso = z; mejorDist = dist;
    }
  }
  return mejor || { x: objetivo.x, y: objetivo.y };
}

// Fase de movimiento del turno. Los cuerpo a cuerpo buscan flanco/espalda;
// los tiradores se mantienen a alcance y se retiran si quedan pegados.
function faseMovimientoCarbon(u, foe, reglas, log) {
  if (!reglas || !reglas.modoCarbon || !u || !u.est || !u.est.pos
    || !foe || !foe.est || !foe.est.pos) return 0;
  if (u.est.caido || u.est.expuesto || u.est.interrumpido) return 0;
  const rejilla = u.est.rejilla || foe.est.rejilla;
  if (!rejilla) return 0;
  const arma = u.pj && !u.pj.enemigo ? armaDePJ(u.pj) : ARMAS[0];
  const alcance = alcanceArmaCarbon(arma, u);
  const dist = distanciaCasillasCarbon(u.est.pos, foe.est.pos);
  const esRango = !arma.cac;
  if (!esRango && dist <= 1) { orientarHaciaCarbon(u, foe); return 0; }
  if (esRango && dist <= alcance && dist > 1) { orientarHaciaCarbon(u, foe); return 0; }
  if (esRango && dist <= 1) {
    const mov = retirarseCarbon(u, foe, reglas, log);
    orientarHaciaCarbon(u, foe);
    return mov;
  }
  let presupuesto = movimientoBaseCarbon(u, reglas, "ap");
  if (presupuesto <= 0) presupuesto = movimientoBaseCarbon(u, reglas, "as");
  if (presupuesto <= 0) return 0;
  // Sprint táctico: si el objetivo queda fuera del movimiento normal y hay
  // AG suficiente, la IA paga 40 AG para duplicarlo.
  if (dist > presupuesto && !u.est.sprintActivo && u.est.ag >= (reglas.costeSprint || 40)) {
    sprintCarbon(u, reglas, log);
    presupuesto = movimientoBaseCarbon(u, reglas, "ap");
  }
  let mov = 0;
  if (!esRango) {
    const destino = elegirAproximacionCarbon(u, foe, rejilla, presupuesto);
    mov = moverUnidadCarbon(u, destino, reglas, log, {
      presupuesto, foe, hasta: foe.est.pos, detenerDistancia: 1,
    });
  } else if (dist > alcance) {
    mov = moverUnidadCarbon(u, foe.est.pos, reglas, log, {
      presupuesto, foe, hasta: foe.est.pos, detenerDistancia: alcance,
    });
  }
  orientarHaciaCarbon(u, foe);
  return mov;
}

// Movimiento táctico Carbon (exposición ML): kite y aproximación con AS.
// `kite` desengancha limpiamente (sin ataque de oportunidad) y `approach`
// cierra distancia ganando ventaja para el siguiente ataque CAC.
function puedeMoverTacticoCarbon(u, foe, modo, reglas) {
  if (!u || !u.est || u.est.caido || u.est.expuesto || u.est.interrumpido
    || u.est.inmovilizado || tieneEE(u, "paralisis")
    || !u.est.acciones || !u.est.acciones.as) return false;
  const rejilla = !!(u.est.rejilla || (foe && foe.est && foe.est.rejilla));
  if (modo === "kite") {
    if (u.est.retiradaTurno || u.est.retiradaDistancia) return false;
    // Grupo sin rejilla: cualquier PJ vivo con AS puede desengancharse.
    if (!rejilla) return true;
    if (!foe || !foe.est || foe.est.caido) return false;
    const dist = (u.est.pos && foe.est.pos)
      ? distanciaCasillasCarbon(u.est.pos, foe.est.pos) : 0;
    const arma = u.pj && !u.pj.enemigo ? armaDePJ(u.pj) : null;
    return dist <= 2 || !!(arma && !arma.cac);
  }
  if (modo === "approach") {
    if (u.est.aproximacionTurno) return false;
    if (!foe || !foe.est || foe.est.caido) return false;
    if (rejilla && u.est.pos && foe.est.pos) {
      const dist = distanciaCasillasCarbon(u.est.pos, foe.est.pos);
      // Ya está trabado y conserva la ventaja: no hay nada que aproximar.
      if (dist <= 1 && !foe.est.retiradaDistancia && u.est.ventajaAprox) return false;
    }
    return true;
  }
  return false;
}

function ejecutarMovimientoTacticoCarbon(u, foe, modo, reglas, log) {
  if (!u || !u.est || !u.est.acciones) return false;
  const rejilla = u.est.rejilla || (foe && foe.est && foe.est.rejilla) || null;
  if (modo === "kite") {
    if (!u.est.acciones.as) return false;
    if (rejilla && foe && foe.est) retirarseCarbon(u, foe, reglas, log);
    u.est.acciones.as = false;
    u.est.movUsado = (u.est.movUsado || 0) + 1;
    u.est.retiradaTurno = true;
    u.est.retiradaDistancia = true;
    // La retirada ordenada rompe el flanqueo enemigo sobre esta unidad.
    limpiarRetaguardiaSobre(u, reglas);
    if (log) log.push(`${u.pj.nombre} se retira / kitea tácticamente (AS: limpia flanqueo, +1 ventaja def vs CAC)`);
    return true;
  }
  if (modo === "approach") {
    if (!u.est.acciones.as) return false;
    if (rejilla && foe && foe.est && foe.est.pos) {
      const presupuesto = Math.max(
        movimientoBaseCarbon(u, reglas, "ap"),
        movimientoBaseCarbon(u, reglas, "as")
      );
      const destino = elegirAproximacionCarbon(u, foe, rejilla, presupuesto);
      if (destino) {
        moverUnidadCarbon(u, destino, reglas, log, {
          presupuesto, foe, hasta: foe.est.pos, detenerDistancia: 1,
        });
      }
    }
    u.est.acciones.as = false;
    u.est.movUsado = (u.est.movUsado || 0) + 1;
    u.est.aproximacionTurno = true;
    u.est.ventajaAprox = 1;
    // Cerrar la distancia anula la retirada del enemigo: ya no hay hueco.
    if (foe && foe.est && foe.est.retiradaDistancia) foe.est.retiradaDistancia = false;
    if (log) log.push(`${u.pj.nombre} avanza tácticamente sobre ${foe ? foe.pj.nombre : "el objetivo"} (AS: cierra distancia, +1 ventaja próximo ataque CAC)`);
    return true;
  }
  return false;
}

// Coloca a los dos combatientes en la rejilla, enfrentados. La distancia
// inicial es configurable (`reglas.rejillaCarbon.distanciaInicial`).
function colocarUnidadesCarbon(a, b, rejilla, reglas) {
  rejilla = rejilla || crearRejillaCarbon(reglas && reglas.rejillaCarbon);
  const cfg = (reglas && reglas.rejillaCarbon) || {};
  const gap = Math.max(1, Math.floor(Number(cfg.distanciaInicial) || 2));
  const y = Math.floor(rejilla.alto / 2);
  const xa = Math.max(0, Math.floor((rejilla.ancho - gap) / 2));
  const xb = Math.min(rejilla.ancho - 1, xa + gap);
  a.est.pos = { x: xa, y };
  a.est.facing = "e";
  b.est.pos = { x: xb, y };
  b.est.facing = "o";
  a.est.rejilla = rejilla;
  b.est.rejilla = rejilla;
  rejilla.unidades = [a, b];
  return rejilla;
}

// Posición + zona + alcance de un ataque. En legacy devuelve el
// comportamiento histórico (distancia sintética del arma, zona frontal).
function opcionesAtaqueCarbon(u, foe, reglas, arma) {
  const rango = alcanceArmaCarbon(arma || (u && u.pj ? armaDePJ(u.pj) : ARMAS[0]), u);
  if (!reglas || !reglas.modoCarbon || !u || !u.est || !u.est.pos
    || !foe || !foe.est || !foe.est.pos) {
    return {
      distancia: arma && !arma.cac ? Math.round((Number(arma.rango) || 0) * 6) : 0,
      zona: "frente", alcanza: true, distanciaCasillas: 0,
    };
  }
  const dist = distanciaCasillasCarbon(u.est.pos, foe.est.pos);
  return {
    distancia: arma && arma.cac ? 0 : dist,
    zona: zonaAtaqueCarbon(u, foe),
    alcanza: dist <= rango,
    distanciaCasillas: dist,
    alcance: rango,
  };
}


// Sistema de inversión de Ánima (Tabla de Diseño SOTS - Stats Final):
// Base (0 pts): PS 200, AG 120, RS 0, RC 6.
// Por punto invertido (Modelo C canon 0.14): +30 PS, +10 AG, +20 RS, +1 RC.
// Inversión inicial de clase: 0..6 por stat (12 totales); en partida: 0..9
// (1 punto por nivel de Ánima); máximo total por stat: 15 (300 pts RS = 50 en las 9 con ×2 no físicos).
// Ganancia pasiva de RC universal (todos los arquetipos):
// clamp(floor((rcMax - 6) / 3), 0, 5) => 6->0, 9->1, 12->2, 15->3, 18->4, 21->5.
// Estratega/Especialista no suman RC pasivo: generan RC activa con Sintonizar
// (AS +2 RC, AP +6 RC).
const ANIMA_STATS_CONFIG = {
  base:       { ps: 200, ag: 120, rs: 0,  rc: 6 },
  // Modelo C canon 0.14 (default): 30 PS / 10 AG / 20 RS / 1 RC por punto.
  porPunto:   { ps: 30,  ag: 10,  rs: 20, rc: 1 },
  maxInicial: 6,
  maxPartida: 9,
  maxTotal:   15,
  rcRegenBase: 6,
  rcRegenPaso: 3,
  rcRegenMax:  5,
  sintonizarAS: 2,
  sintonizarAP: 6,
};

// Variante paramétrica 30/10/15/1 (usada por los kits de equipo Carbono y por
// `reglas.animaPorPunto`). No sustituye a ANIMA_STATS_CONFIG: es opt-in.
const ANIMA_POR_PUNTO_30_15 = { ps: 30, ag: 10, rs: 15, rc: 1 };
// Modelo C canon 0.14: 30 PS / 10 AG / 20 RS / 1 RC por punto de Anima.
// Es el default de ANIMA_STATS_CONFIG.porPunto.
const ANIMA_POR_PUNTO_30_20 = { ps: 30, ag: 10, rs: 20, rc: 1 };
// Variante historica 40/20/10/1 (Modelo previo, pre-0.14). Solo para tests
// A/B y compatibilidad legacy; NO es el default.
const ANIMA_POR_PUNTO_40_20 = { ps: 40, ag: 10, rs: 20, rc: 1 };

let _animaBuildsMLCache = null;
function _cargarAnimaBuildsML() {
  if (_animaBuildsMLCache !== null) return _animaBuildsMLCache;
  if (typeof globalThis !== "undefined" && globalThis.SOTS_ANIMA_BUILDS && typeof globalThis.SOTS_ANIMA_BUILDS === "object") {
    _animaBuildsMLCache = globalThis.SOTS_ANIMA_BUILDS;
    return _animaBuildsMLCache;
  }
  try {
    const req = typeof require === "function"
      ? require
      : (typeof process !== "undefined" && typeof process.getBuiltinModule === "function"
        ? (m) => process.getBuiltinModule(m) : null);
    if (!req) return {};
    const fs = req("fs"), path = req("path");
    const dirs = [];
    const pushDir = (d) => { if (d && dirs.indexOf(d) < 0) dirs.push(d); };
    if (typeof globalThis !== "undefined" && typeof globalThis.SOTS_SIM_DIR === "string") {
      pushDir(globalThis.SOTS_SIM_DIR);
    }
    if (typeof __dirname === "string") {
      pushDir(__dirname);
      pushDir(path.resolve(__dirname, ".."));
    }
    if (typeof require === "function" && require.cache) {
      for (const k of Object.keys(require.cache)) {
        const norm = k.replace(/\\/g, "/");
        if (norm.endsWith("/systems/sots/index.js")) pushDir(path.resolve(path.dirname(k), "../.."));
        else if (norm.endsWith("/ml/piloto_runtime.js") || norm.endsWith("/az/tablas.js") || norm.endsWith("/grupo/equipo.js")) {
          pushDir(path.resolve(path.dirname(k), ".."));
        } else if (norm.endsWith("/motor_carbon.js")) {
          pushDir(path.dirname(k));
        }
      }
    }
    if (typeof process !== "undefined" && process.argv && process.argv[1]) {
      const ad = path.dirname(path.resolve(process.argv[1]));
      pushDir(ad);
      pushDir(path.resolve(ad, ".."));
    }
    if (typeof process !== "undefined" && typeof process.cwd === "function") {
      const cwd = process.cwd();
      pushDir(cwd);
      pushDir(path.join(cwd, "nuevo_sim_carbon"));
    }
    for (const d of dirs) {
      for (const rel of ["ml/anima_builds.json", "anima_builds.json"]) {
        const f = path.join(d, rel);
        if (fs.existsSync(f)) {
          _animaBuildsMLCache = JSON.parse(fs.readFileSync(f, "utf8"));
          return _animaBuildsMLCache;
        }
      }
    }
  } catch (e) { /* sin archivo opcional */ }
  return {};
}

// Distribuye `total` puntos enteros en 4 stats (ps, ag, rs, rc) con tope `cap`
// usando D'Hondt secuencial (estrictamente monótono: evita la paradoja de Alabama
// para que invertir un punto en Á(k) nunca se pierda en Á(k+1)).
function _repartirHamilton(total, pesos, cap) {
  const keys = ["ps", "ag", "rs", "rc"];
  const out = { ps: 0, ag: 0, rs: 0, rc: 0 };
  const t = clamp(Math.floor(Number(total) || 0), 0, cap * 4);
  if (t <= 0) return out;
  const w = keys.map(k => Math.max(0, Number(pesos && pesos[k]) || 0));
  const sumW = w.reduce((a, b) => a + b, 0);
  const norm = sumW > 0 ? w : [1, 1, 1, 1];
  for (let paso = 0; paso < t; paso++) {
    let bestI = -1, bestScore = -1;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (out[k] >= cap) continue;
      const sc = norm[i] / (out[k] + 1);
      if (sc > bestScore + 1e-12) { bestScore = sc; bestI = i; }
    }
    if (bestI < 0) break;
    out[keys[bestI]]++;
  }
  return out;
}

// Resuelve la inversión de Ánima en partida (0..9 puntos totales, 0..9 por stat).
// `spec` puede ser:
//   - objeto { ps, ag, rs, rc }
//   - string "ps,ag,rs,rc" (ej. "4,2,0,0") o "ps:4,rc:2" o "ps"/"ag"/"rs"/"rc"
//   - preset "proporcional" (default), "equilibrado", "ml"/"optimo"
function resolverInversionAnima(clase, anima, spec) {
  const a = clamp(Math.floor(Number(anima) || 0), 0, ANIMA_STATS_CONFIG.maxPartida);
  const cap = ANIMA_STATS_CONFIG.maxPartida;
  const zero = { ps: 0, ag: 0, rs: 0, rc: 0 };
  if (a <= 0) return zero;
  const ptsClase = ptsInicialesCarbonDe(clase);
  const claseId = (clase && clase.id) || "";

  if (spec == null || spec === "" || spec === "auto" || spec === "proporcional") {
    return _repartirHamilton(a, ptsClase, cap);
  }
  if (spec === "equilibrado" || spec === "balanceado") {
    return _repartirHamilton(a, { ps: 1, ag: 1, rs: 1, rc: 1 }, cap);
  }
  if (spec === "ml" || spec === "optimo") {
    const builds = _cargarAnimaBuildsML();
    const bClase = builds && claseId ? builds[claseId] : null;
    if (bClase) {
      if (Array.isArray(bClase.orden) && bClase.orden.length >= a) {
        const pref = { ps: 0, ag: 0, rs: 0, rc: 0 };
        for (let i = 0; i < a; i++) {
          const k = bClase.orden[i];
          if (pref[k] != null && pref[k] < cap) pref[k]++;
        }
        return pref;
      }
      const exacto = bClase["a" + a] || bClase[String(a)] || bClase.pesos || bClase.default;
      if (exacto) return resolverInversionAnima(clase, a, exacto);
    }
    return _repartirHamilton(a, ptsClase, cap);
  }
  if (typeof spec === "string") {
    const s = spec.trim().toLowerCase();
    if (s === "ps" || s === "ag" || s === "rs" || s === "rc") {
      const one = { ps: 0, ag: 0, rs: 0, rc: 0 };
      one[s] = a;
      return one;
    }
    if (s.includes(":")) {
      const obj = { ps: 0, ag: 0, rs: 0, rc: 0 };
      for (const tok of s.split(",")) {
        const [k, v] = tok.split(":").map(x => x.trim());
        if (k in obj) obj[k] = Math.max(0, Number(v) || 0);
      }
      return resolverInversionAnima(clase, a, obj);
    }
    const nums = s.split(",").map(x => Math.max(0, Number(x.trim()) || 0));
    if (nums.length >= 2) {
      return resolverInversionAnima(clase, a, {
        ps: nums[0] || 0, ag: nums[1] || 0, rs: nums[2] || 0, rc: nums[3] || 0,
      });
    }
    return _repartirHamilton(a, ptsClase, cap);
  }
  if (typeof spec === "object") {
    const raw = {
      ps: Math.max(0, Number(spec.ps) || 0),
      ag: Math.max(0, Number(spec.ag) || 0),
      rs: Math.max(0, Number(spec.rs) || 0),
      rc: Math.max(0, Number(spec.rc) || 0),
    };
    const sum = raw.ps + raw.ag + raw.rs + raw.rc;
    if (sum === a && Number.isInteger(raw.ps) && Number.isInteger(raw.ag)
        && Number.isInteger(raw.rs) && Number.isInteger(raw.rc)
        && raw.ps <= cap && raw.ag <= cap && raw.rs <= cap && raw.rc <= cap) {
      return raw;
    }
    if (sum > 0) return _repartirHamilton(a, raw, cap);
  }
  return _repartirHamilton(a, ptsClase, cap);
}

// Puntos iniciales de las 22 clases (Tabla de Diseño SOTS - Stats Final.csv),
// activos en modo Carbono (0..6 por stat, 12 totales por clase).
const CLASES_PTS_ANIMA_CARBON = {
  titan:       { ps: 4, ag: 4, rs: 4, rc: 0 },
  destructor:  { ps: 6, ag: 0, rs: 6, rc: 0 },
  aberrante:   { ps: 6, ag: 1, rs: 2, rc: 3 },
  custodio:    { ps: 2, ag: 6, rs: 2, rc: 2 },
  guardian:    { ps: 3, ag: 3, rs: 3, rc: 3 },
  fenix:       { ps: 4, ag: 0, rs: 4, rc: 4 },
  forja:       { ps: 3, ag: 2, rs: 3, rc: 4 },
  cazador:     { ps: 3, ag: 4, rs: 4, rc: 1 },
  nocturno:    { ps: 0, ag: 5, rs: 2, rc: 5 },
  velocista:   { ps: 3, ag: 6, rs: 2, rc: 1 },
  tejedor:     { ps: 2, ag: 5, rs: 3, rc: 2 },
  lobo:        { ps: 6, ag: 5, rs: 1, rc: 0 },
  tormenta:    { ps: 2, ag: 3, rs: 2, rc: 5 },
  futurista:   { ps: 2, ag: 2, rs: 6, rc: 2 },
  multiple:    { ps: 3, ag: 4, rs: 4, rc: 1 },
  segador:     { ps: 3, ag: 3, rs: 2, rc: 4 },
  psionico:    { ps: 0, ag: 5, rs: 1, rc: 6 },
  chaman:      { ps: 3, ag: 2, rs: 2, rc: 5 },
  cronomante:  { ps: 1, ag: 3, rs: 2, rc: 6 },
  cosmico:     { ps: 3, ag: 2, rs: 3, rc: 4 },
  arquitecto:  { ps: 3, ag: 2, rs: 4, rc: 3 },
  ilusionista: { ps: 2, ag: 2, rs: 3, rc: 5 },
};

function ptsInicialesCarbonDe(clase) {
  if (clase && clase.id && CLASES_PTS_ANIMA_CARBON[clase.id]) {
    return CLASES_PTS_ANIMA_CARBON[clase.id];
  }
  return (clase && clase.pts) || { ps: 3, ag: 3, rs: 3, rc: 3 };
}

function statsAnimaCarbon(psPt, rsPt, agPt, rcPt, inv, opts) {
  const B = ANIMA_STATS_CONFIG.base;
  const P = (opts && opts.porPunto)
    ? Object.assign({}, ANIMA_STATS_CONFIG.porPunto, opts.porPunto)
    : ANIMA_STATS_CONFIG.porPunto;
  const invO = inv || {};
  const psN = clamp(clamp(Number(psPt) || 0, 0, ANIMA_STATS_CONFIG.maxInicial) + clamp(Number(invO.ps) || 0, 0, ANIMA_STATS_CONFIG.maxPartida), 0, ANIMA_STATS_CONFIG.maxTotal);
  const agN = clamp(clamp(Number(agPt) || 0, 0, ANIMA_STATS_CONFIG.maxInicial) + clamp(Number(invO.ag) || 0, 0, ANIMA_STATS_CONFIG.maxPartida), 0, ANIMA_STATS_CONFIG.maxTotal);
  const rsN = clamp(clamp(Number(rsPt) || 0, 0, ANIMA_STATS_CONFIG.maxInicial) + clamp(Number(invO.rs) || 0, 0, ANIMA_STATS_CONFIG.maxPartida), 0, ANIMA_STATS_CONFIG.maxTotal);
  const rcN = clamp(clamp(Number(rcPt) || 0, 0, ANIMA_STATS_CONFIG.maxInicial) + clamp(Number(invO.rc) || 0, 0, ANIMA_STATS_CONFIG.maxPartida), 0, ANIMA_STATS_CONFIG.maxTotal);
  const ps = Math.floor(B.ps + P.ps * psN);
  const ag = Math.floor(B.ag + P.ag * agN);
  const rs = Math.floor(B.rs + P.rs * rsN);
  const rcMax = Math.floor(B.rc + P.rc * rcN);
  const rcRegen = clamp(Math.floor((rcMax - ANIMA_STATS_CONFIG.rcRegenBase) / ANIMA_STATS_CONFIG.rcRegenPaso), 0, ANIMA_STATS_CONFIG.rcRegenMax);
  const rcInicial = Math.ceil(rcMax / 2);
  return {
    ps, rs, ag, rcMax, rcRegen, rcInicial,
    rcAnima10: rcMax,
    rcPasivo: rcRegen,
    extraPs: P.ps,
    extraAg: P.ag,
  };
}

// Legacy 0.14 (conservado para las 5 suites legacy y ttrpg_metricas).
function statsFromPts(psPt, rsPt, agPt, rcPt) {
  const psPtN = Number(psPt) || 0;
  const rsPtN = Number(rsPt) || 0;
  const agPtN = Number(agPt) || 0;
  const rcPtN = Math.max(0, Number(rcPt) || 0);
  const ps = Math.floor(50 + 50 * psPtN);
  const rs = Math.floor(30 * rsPtN);
  const ag = Math.floor(90 + 10 * agPtN);
  const rcMax = rcPtN <= 2 ? 6 : rcPtN <= 4 ? 9 : 12;
  const rcAnima10 = rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21;
  const rcPasivo = Math.floor(rcPtN / 2);
  const extraPs = 2 * psPtN + 2;
  const extraAg = agPtN + 2;
  return { ps, rs, ag, rcMax, rcAnima10, rcPasivo, extraPs, extraAg };
}

function ecsDe(poder) { return ANIMA_ECS[clamp(poder, 1, 10)]; }

function tirar(n, op, reglas) {
  op = op || {};
  n = Math.max(0, Math.floor(n));
  // Spec usuario: ventaja/desventaja son rerolls acumulables hasta el valor
  // del atributo y se anulan entre sí. El tope (`op.tope`) es el atributo que
  // origina la tirada; sin tope se conserva el comportamiento legacy.
  const tope = op.tope != null
    ? Math.max(0, Math.floor(Number(op.tope) || 0))
    : n;
  const v = Math.min(tope, Math.max(0, (op.ventaja || 0) - (op.desventaja || 0)));
  const d = Math.min(tope, Math.max(0, (op.desventaja || 0) - (op.ventaja || 0)));
  const umbral = op.umbral != null ? op.umbral : reglas.umbralExito;
  const statPlus = op.statPlus != null ? op.statPlus : reglas.permiteStatPlus;
  // Canon SOTS 0.14: Proficiencia = +1 exito extra asegurado sin modificar dados;
  // Penalizacion = -1 exito menos sin modificar dados.
  const prof = op.proficiencia != null
    ? Math.max(0, Math.floor(Number(op.proficiencia) || 0))
    : (statPlus ? 1 : 0);
  const penal = Math.max(0, Math.floor(Number(op.penalizacion) || 0));
  const esExito = x => x >= umbral;
  const dados = [];
  for (let i = 0; i < n; i++) dados.push(d6());
  for (let i = 0; i < v; i++) {
    const idx = dados.findIndex(x => !esExito(x));
    if (idx >= 0) dados[idx] = d6();
  }
  for (let i = 0; i < d; i++) {
    const idx = dados.findIndex(x => esExito(x));
    if (idx >= 0) dados[idx] = d6();
  }
  let exitos = 0, seises = 0;
  for (const x of dados) { if (esExito(x)) exitos++; if (x === 6) seises++; }
  exitos = Math.max(0, exitos + prof - penal);
  return { n, dados, exitos, seises, ventaja: v, desventaja: d, proficiencia: prof, penalizacion: penal };
}

function repartirUniforme(total, restoA) {
  // Fix 13: reparto equitativo y exacto. Cada tipo recibe round(total/9) y el
  // residuo se reparte de uno en uno (round-robin) en vez de volcarse entero
  // en cortante. La suma del split SIEMPRE es exactamente `total`.
  const t = Math.max(0, Math.floor(Number(total) || 0));
  const each = Math.round(t / TIPOS_DANO_LISTA.length);
  const split = {};
  TIPOS_DANO_LISTA.forEach(tp => split[tp] = each);
  let resto = t - each * TIPOS_DANO_LISTA.length;
  const inicio = Math.max(0, TIPOS_DANO_LISTA.indexOf(restoA || "cortante"));
  let i = 0;
  while (resto > 0) {
    split[TIPOS_DANO_LISTA[(inicio + i) % TIPOS_DANO_LISTA.length]] += 1;
    resto--; i++;
  }
  while (resto < 0) {
    split[TIPOS_DANO_LISTA[(inicio + i) % TIPOS_DANO_LISTA.length]] -= 1;
    resto++; i++;
  }
  return split;
}

// Fix 12/44: stat efectivo de Técnica. Solo la pieza `telemetria_avanzada`
// (Futurista, Precisión Giroscópica) sustituye TEC por MEN; el resto de clases
// usa TEC. Los buffs MEN (Trance) siguen aplicando. `usaCONenTEC` ya no existe.
function hookConocidoDe(u, key) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj || pj.enemigo || !pj.clase) return 0;
  const lista = (pj.clase.habilidades || []).concat(pj.clase.pasivas || []);
  let total = 0;
  for (const h of lista) {
    if (!h || !h.sim || h.sim[key] == null) continue;
    // Solo cuentan los hooks de habilidades desbloqueadas por los gates.
    if (u && u.pj && !habilidadDe(u, h.id)) continue;
    const v = h.sim[key];
    if (typeof v === "number") total += v;
    else if (v) total += 1;
  }
  return total;
}

function hookConocidoCfgDe(u, key) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj || pj.enemigo || !pj.clase) return null;
  const lista = (pj.clase.habilidades || []).concat(pj.clase.pasivas || []);
  for (const h of lista) {
    if (h && h.sim && h.sim[key] && typeof h.sim[key] === "object") return h.sim[key];
  }
  return null;
}

// Fix 44: MEN-como-TEC SOLO con la pieza Futurista `telemetria_avanzada`
// equipada/activa (Precisión Giroscópica), o con un buff explícito de MEN
// (Trance/Psionico). Un Futurista sin la pieza usa TEC normal.
function tienePiezaMenEnTECCarbon(u) {
  if (!u || !u.pj || !u.pj.clase || u.pj.enemigo) return false;
  const buffs = u.est && u.est.buffs;
  if (buffs && (buffs.menEnTEC || buffs.trance)) return true;
  const hTel = habilidadDe(u, "telemetria_avanzada");
  if (!hTel) return false;
  const eq = u.est && Array.isArray(u.est.piezasActivas) ? u.est.piezasActivas
    : (u.est && Array.isArray(u.est.piezasEquipadas) ? u.est.piezasEquipadas : null);
  if (eq) return eq.indexOf("telemetria_avanzada") >= 0;
  // Unidades sin seguimiento de piezas (tests ligeros): la pieza desbloqueada
  // cuenta si puede usarse.
  return typeof puedeUsarPieza === "function" ? puedeUsarPieza(u, hTel) : true;
}

function statTECDe(u) {
  if (!u || !u.pj || !u.pj.atrs) return 0;
  if (!u.pj.enemigo && tienePiezaMenEnTECCarbon(u)) return u.pj.atrs.MEN || 0;
  return u.pj.atrs.TEC || 0;
}

// ── Progresión por ÁNIMA (single-class 0-9) ────────────────────────────
function esModoAnima(pj) {
  return !!pj && !pj.enemigo && pj.anima != null && !!pj.clase && !!pj.clase.anima && !!pj.clase.base;
}

function gateAnima(clase, cat) {
  const gates = (clase && clase.anima && clase.anima.gates) || { t2: 4, t3: 9 };
  // Fix 5: la progresión por Ánima es real: Ánima 0 = kit nativo; los PODERES
  // de Categoría I empiezan en Ánima 1, los II en 4 y los III en 9. El gate
  // T1 solo lo declara el stack Carbono (`habilidades_9_carbon.js`); el modo
  // legacy conserva T1 en 0 para no romper las 5 suites históricas.
  if (cat === "t1") return gates.t1 != null ? gates.t1 : 0;
  if (cat === "t2") return gates.t2;
  if (cat === "t3") return gates.t3;
  return 0;
}

function habilidadDesbloqueada(h, anima, clase) {
  if (!h) return false;
  const a = Math.max(0, Math.floor(Number(anima) || 0));
  return a >= gateAnima(clase, h.cat || "nativa");
}

// Derivados de clase en modo Ánima. Acepta (base, anima) y, opcionalmente,
// la clase para leer sus tracks; si falta, usa la config de TORMENTA.
function derivadosPorAnima(base, anima, clase, opts) {
  opts = opts || {};
  if (opts.modoCarbon) {
    const a = clamp(Math.floor(Number(anima) || 0), 0, ANIMA_STATS_CONFIG.maxPartida);
    const pts = ptsInicialesCarbonDe(clase);
    const inv = resolverInversionAnima(clase, a, opts.animaInv);
    const st = statsAnimaCarbon(pts.ps, pts.rs, pts.ag, pts.rc, inv, { porPunto: opts && opts.porPunto });
    return {
      anima: a,
      animaInv: inv,
      psMax: st.ps,
      agMax: st.ag,
      rsTotal: st.rs,
      rcMax: st.rcMax,
      rcRegen: st.rcRegen,
      rcInicial: st.rcInicial,
    };
  }
  // Ruta legacy (test-anima / suites 0.14): mantiene progresión clásica intacta.
  const cfg = (clase && clase.anima) || (CLASES.find(c => c.anima) || {}).anima || {};
  const rc = cfg.rc || {};
  const porPunto = cfg.porPunto || { ps: 8, ag: 5 };
  const a = clamp(Math.floor(Number(anima) || 0), 0, 10);
  const idx = Math.min(a, 9);
  const maxPorAnima = rc.maxPorAnima || [6, 6, 6, 9, 9, 12, 12, 12, 12, 12];
  const regenPorAnima = rc.regenPorAnima || [0, 0, 1, 1, 2, 2, 3, 3, 3, 3];
  let rcMax = maxPorAnima[idx] != null ? maxPorAnima[idx] : 12;
  const rcRegen = regenPorAnima[idx] || 0;
  let rcInicial;
  if (a === 10) {
    rcMax += (rc.bonoMaxAnima10 && rc.bonoMaxAnima10[rcMax]) || 0;
    rcInicial = Math.ceil(rcMax / 2);
  } else {
    const inicialPorAnima = rc.inicialPorAnima || [];
    rcInicial = inicialPorAnima[a] != null ? inicialPorAnima[a] : Math.ceil(rcMax / 2);
  }
  return {
    anima: a,
    psMax: (base.ps || 0) + porPunto.ps * a,
    agMax: (base.ag || 0) + porPunto.ag * a,
    rsTotal: (base.rs != null ? base.rs : 60),
    rcMax,
    rcRegen,
    rcInicial,
  };
}

// Suma un bono plano de RS al pool repartido entre los 9 tipos.
function sumarRS(rsSplit, total) {
  if (!total) return rsSplit;
  const extra = repartirUniforme(total, "cortante");
  const out = {};
  TIPOS_DANO_LISTA.forEach(t => out[t] = (rsSplit[t] || 0) + (extra[t] || 0));
  return out;
}

function sumarRSTodas(rsSplit, porTipo) {
  if (!porTipo) return rsSplit;
  const out = {};
  TIPOS_DANO_LISTA.forEach(t => out[t] = (rsSplit[t] || 0) + porTipo);
  return out;
}

const TIPOS_FISICOS_CARBON = ["cortante", "perforante", "contundente"];
const TIPOS_NO_FISICOS_CARBON = ["fuego", "hielo", "electrico", "quimico", "arcano", "psiquico"];
const RS_CAP_TIPO_CARBON = 50;

// Reparto de RS en Carbono:
//   - Físicos (3 tipos): 1 punto de RS = +1 resistencia (hasta tope 50 por tipo).
//   - No físicos (6 tipos): 1 punto de RS = +2 resistencia (hasta tope 50 por tipo).
//   - A n_rs = 15 (300 pts): 150 pts llenan los 3 físicos a 50 + 150 pts (×2 = 300) llenan los 6 no físicos a 50.
//   - `estrategia`: "fisicos_primero" (default óptimo para 2/3 físicos · 1/3 no físicos),
//                   "proporcional_2_1" (2/3 pts físicos, 1/3 pts no físicos con rebose al tope),
//                   "uniforme_x2" (mismo valor en los 9 tipos respetando ×2 en no físicos).
function repartirRSCarbon(poolPuntos, opts) {
  const o = opts || {};
  const cap = o.capTipo != null ? o.capTipo : RS_CAP_TIPO_CARBON;
  const bono = Math.max(0, Number(o.bonoPorTipo) || 0);
  const estrategia = o.estrategia || "proporcional_2_1";
  const out = {};
  // La RS Carbono es SIEMPRE discreta (decenas): bono y pool se cuantizan.
  const bono10 = Math.min(cap, Math.floor(bono / 10) * 10);
  TIPOS_DANO_LISTA.forEach(t => { out[t] = bono10; });

  // Un bloque = 10 puntos de pool. Fisico: +10 RS. No fisico: +20 RS
  // ("es doble en danos no fisicos"). Todo `out[t]` queda multiple de 10.
  let bloques = Math.max(0, Math.round((Number(poolPuntos) || 0) / 10));

  function asignarGrupo(tipos, mult, presupuesto) {
    let b = Math.min(bloques, Math.max(0, Math.floor(presupuesto)));
    // Capacidad disponible en decenas (redondeada hacia abajo a bloques enteros).
    const capDecenas = tipos.reduce((s, t) => s + Math.max(0, Math.floor((cap - out[t]) / 10)), 0);
    const maxBloques = Math.floor(capDecenas / mult);
    const usar = Math.min(b, maxBloques);
    if (usar <= 0) return 0;
    let decenas = usar * mult;
    let guard = 0;
    while (decenas > 0 && guard++ < 1000) {
      let minVal = Infinity;
      for (const t of tipos) if (out[t] + 10 <= cap && out[t] < minVal) minVal = out[t];
      if (!isFinite(minVal)) break;
      let progreso = false;
      for (const t of tipos) {
        if (decenas <= 0) break;
        if (out[t] === minVal && out[t] + 10 <= cap) {
          out[t] += 10;
          decenas--;
          progreso = true;
        }
      }
      if (!progreso) break;
    }
    bloques -= usar;
    return usar;
  }

  if (estrategia === "proporcional_2_1") {
    const pFis = Math.round(bloques * (2 / 3));
    const pNoFis = bloques - pFis;
    asignarGrupo(TIPOS_FISICOS_CARBON, 1, pFis);
    asignarGrupo(TIPOS_NO_FISICOS_CARBON, 2, pNoFis);
    if (bloques > 0) asignarGrupo(TIPOS_NO_FISICOS_CARBON, 2, bloques);
    if (bloques > 0) asignarGrupo(TIPOS_FISICOS_CARBON, 1, bloques);
  } else if (estrategia === "uniforme_x2") {
    const pFis = Math.round(bloques * 0.5);
    asignarGrupo(TIPOS_FISICOS_CARBON, 1, pFis);
    asignarGrupo(TIPOS_NO_FISICOS_CARBON, 2, bloques - pFis);
    if (bloques > 0) asignarGrupo(TIPOS_NO_FISICOS_CARBON, 2, bloques);
    if (bloques > 0) asignarGrupo(TIPOS_FISICOS_CARBON, 1, bloques);
  } else {
    asignarGrupo(TIPOS_FISICOS_CARBON, 1, bloques);
    if (bloques > 0) asignarGrupo(TIPOS_NO_FISICOS_CARBON, 2, bloques);
  }
  return out;
}

// Cuantiza un split de RS a decenas preservando una suma objetivo tambien
// discreta (Math.round(total / 10) * 10). Evita valores como 13/18/27 en
// enemigos Carbono sin tocar la exactitud de `repartirUniforme` legacy.
function cuantizarRSCarbon(split, total) {
  const tipos = TIPOS_DANO_LISTA;
  const objetivo = Math.max(0, Math.round((Number(total) || 0) / 10) * 10);
  const out = {};
  let suma = 0;
  tipos.forEach(t => {
    const v = Math.max(0, Math.round((Number(split && split[t]) || 0) / 10) * 10);
    out[t] = v; suma += v;
  });
  let resto = objetivo - suma;
  let i = 0, guard = 0;
  while (resto !== 0 && guard++ < 10000) {
    const t = tipos[i % tipos.length];
    if (resto > 0) { out[t] += 10; resto -= 10; }
    else if (out[t] >= 10) { out[t] -= 10; resto += 10; }
    i++;
  }
  return out;
}

// Blindaje efectivo de un PJ: blindaje fijo por tipo de la armadura + reparto
// del `rsPool` de las armaduras de kit (solo modo Carbono). Nunca muta ARMADURAS.
function blindajeDePJ(arm, reglas) {
  const blindaje = { cortante: 0, perforante: 0, contundente: 0, fuego: 0, hielo: 0, electrico: 0, quimico: 0, arcano: 0, psiquico: 0 };
  for (const t of TIPOS_DANO_LISTA) blindaje[t] = (arm && arm.blindaje && arm.blindaje[t]) || 0;
  if (arm && Number(arm.rsPool) > 0 && reglas && reglas.modoCarbon) {
    const rsArm = repartirRSCarbon(arm.rsPool, {
      estrategia: reglas.rsEstrategiaCarbon || "proporcional_2_1",
      capTipo: RS_CAP_TIPO_CARBON,
    });
    TIPOS_DANO_LISTA.forEach(t => {
      blindaje[t] = (blindaje[t] || 0) + (Number(rsArm[t]) || 0);
    });
  }
  return blindaje;
}

function derivados(pj, reglas) {
  // Armadura Dérmica (Futurista): +20 en TODAS las 9 resistencias (+180 total)
  // solo en modo Carbono. En modo legacy `pasivaSimDe` no aplica y no hay cambio.
  // Blindaje Proyectado (+20 a las 9) no se apila con armaduras de kit: estas
  // ya aportan su propio rsPool. Sin armadura (o con blindaje_10 legacy) se
  // conserva el +20 histórico.
  const armPJ = armaduraDePJ(pj);
  const esKitArmadura = !!(armPJ && armPJ.esArmaduraKit && Number(armPJ.rsPool) > 0);
  const bonoRSPorTipo = (reglas && reglas.modoCarbon && !esKitArmadura)
    ? (Number(pasivaSimDe(pj, "bonoRS")) || 0) : 0;
  const bonoRS = bonoRSPorTipo * TIPOS_DANO_LISTA.length;
  if (pj.enemigo) {
    let rsSplit = pj.rsSplit || repartirUniforme(pj.rsTotal || 0, "cortante");
    if (reglas && reglas.modoCarbon) {
      // RS enemiga Carbono: siempre decenas exactas, suma = round(total/10)*10.
      rsSplit = cuantizarRSCarbon(rsSplit, (Number(pj.rsTotal) || 0) + bonoRS);
    } else if (bonoRSPorTipo) {
      rsSplit = sumarRSTodas(rsSplit, bonoRSPorTipo);
    }
    let blindaje;
    if (typeof pj.blindaje === "number") blindaje = repartirUniforme(pj.blindaje, "cortante");
    else {
      blindaje = {};
      TIPOS_DANO_LISTA.forEach(t => blindaje[t] = 0);
      Object.assign(blindaje, pj.blindaje || {});
    }
    const umbral = Math.max(1, reglas.umbralVidaPorCON * (pj.atrs.CON || 0) + reglas.umbralVidaPorPoder * (pj.poder || 0));
    return {
      psMax: pj.ps, agMax: pj.ag, rsTotal: pj.rsTotal, rsSplit, blindaje, umbral,
      rcMax: Math.max(0, pj.rcTurno * 3) || 0,
      recup: Math.max(1, Math.round(pj.ag * reglas.recuperacionPct / 100)),
      rcRenta: pj.rcTurno || 0,
      // Los AZ con rcTurno > 0 usan la misma economía de RC (inicial/regen).
      rcRegen: pj.rcTurno || 0,
      eeUmbral: (reglas.eeUmbral || 6) * (pj.eeUmbralMult || 1),
    };
  }
  const clase = pj.clase;
  if (clase && clase.base) {
    // Perfil por tipo del jugador: si la clase (o el cfg) no declara perfil,
    // el pool `base.rs` se conecta al split repartiéndolo entre los 9 tipos.
    // Sin esto, las clases sin `resistencias` quedaban con rsSplit a 0 y su
    // RS declarada no se aplicaba.
    const tienePerfil = !!(pj.rsSplit || (clase.resistencias && Object.keys(clase.resistencias).length));
    let rsSplit = tienePerfil ? Object.assign({}, clase.resistencias || {}) : repartirUniforme(clase.base.rs || 0, "cortante");
    TIPOS_DANO_LISTA.forEach(t => { if (rsSplit[t] == null) rsSplit[t] = 0; });
    if (pj.rsSplit) Object.assign(rsSplit, pj.rsSplit);
    if (bonoRSPorTipo) rsSplit = sumarRSTodas(rsSplit, bonoRSPorTipo);
    const arm = armPJ;
    const blindaje = blindajeDePJ(arm, reglas);
    const umbral = Math.max(1, reglas.umbralVidaPorCON * (pj.atrs.CON || 0) + reglas.umbralVidaPorPoder * pj.poder);
    const rsPerfilTotal = TIPOS_DANO_LISTA.reduce((s, t) => s + rsSplit[t], 0);

    if (esModoAnima(pj)) {
      const esCarbon = Boolean(reglas && reglas.modoCarbon);
      const invSpec = pj.animaInv != null ? pj.animaInv : (reglas && reglas.animaInv);
      const a = derivadosPorAnima(clase.base, pj.anima, clase, {
        modoCarbon: esCarbon,
        animaInv: invSpec,
        porPunto: reglas && reglas.animaPorPunto,
      });
      if (esCarbon) {
        // Nuevo sistema de inversión de Ánima en Carbono:
        // PS +40, AG +10, RS +20, RC +1 por punto; regen RC = floor(rcMax / 6).
        let rsSplitAnima = rsSplit;
        let rsTotalAnima;
        if (!pj.rsSplit) {
          // RS natural (base de clase + 20/pt de Ánima, máx 300 pts) limitada a 50/tipo.
          // Pasivas como Armadura Dérmica del Futurista (+20 a todas) se suman POR ENCIMA del tope de 50.
          rsSplitAnima = repartirRSCarbon(a.rsTotal || 0, {
            estrategia: (reglas && reglas.rsEstrategiaCarbon) || "proporcional_2_1",
            capTipo: RS_CAP_TIPO_CARBON,
          });
          if (bonoRSPorTipo) rsSplitAnima = sumarRSTodas(rsSplitAnima, bonoRSPorTipo);
        } else {
          const cap = RS_CAP_TIPO_CARBON;
          const capped = {};
          TIPOS_DANO_LISTA.forEach(t => {
            const baseNatural = Math.max(0, (Number(rsSplitAnima[t]) || 0) - (bonoRSPorTipo || 0));
            capped[t] = Math.min(cap, baseNatural) + (bonoRSPorTipo || 0);
          });
          rsSplitAnima = capped;
        }
        rsTotalAnima = TIPOS_DANO_LISTA.reduce((s, t) => s + (rsSplitAnima[t] || 0), 0);
        // Regeneración RC universal en Carbono: sin tope pasivo por clase.
        const rcRegenTotal = a.rcRegen;
        return {
          psMax: a.psMax, agMax: a.agMax,
          rsTotal: rsTotalAnima,
          rsSplit: rsSplitAnima,
          rsSplitCarbon: true, blindaje, umbral,
          rcMax: a.rcMax, rcRegen: rcRegenTotal, rcInicial: a.rcInicial,
          rcRenta: rcRegenTotal,
          recup: Math.max(1, Math.round(a.agMax * reglas.recuperacionPct / 100)),
          rsPerfilTotal: rsTotalAnima,
          anima: a.anima,
          animaInv: a.animaInv,
        };
      }
      // Ruta legacy (sin modoCarbon): mantiene la semántica 0.14 intacta.
      return {
        psMax: a.psMax, agMax: a.agMax,
        rsTotal: rsPerfilTotal > 0 ? rsPerfilTotal : (a.rsTotal || 0) + bonoRS,
        rsSplit, blindaje, umbral,
        rcMax: a.rcMax, rcRegen: a.rcRegen, rcInicial: a.rcInicial,
        rcRenta: a.rcRegen,
        recup: Math.max(1, Math.round(a.agMax * reglas.recuperacionPct / 100)),
        rsPerfilTotal,
        anima: a.anima,
      };
    }

    // Fallback legacy: sin `anima`, se mantiene la derivación por nivel.
    const nivel = Math.max(1, pj.nivel || 1);
    const psMax = clase.base.ps + (clase.porNivel && clase.porNivel.ps || 0) * (nivel - 1);
    const agMax = clase.base.ag + (clase.porNivel && clase.porNivel.ag || 0) * (nivel - 1);
    const rcMax = clase.base.rc + (clase.porNivel && clase.porNivel.rc || 0) * (nivel - 1);
    const rcRenta = reglas.rcRentaPorEscalon ? escalon(pj.poder) : reglas.rcRentaBase;
    return {
      psMax, agMax, rsTotal: (clase.base.rs || 0) + bonoRS, rsSplit, blindaje, umbral, rcMax,
      recup: Math.max(1, Math.round(agMax * reglas.recuperacionPct / 100)),
      rcRenta,
      rsPerfilTotal,
    };
  }
  const ecs = ecsDe(pj.poder);
  const pts = pj.pts;
  const psMax = (pts.ps + 1) * (50 + 2 * ecs);
  const agMax = (90 + 10 * pts.ag) + (pts.ag + 2) * ecs;
  const rsTotal = 40 * pts.rs + bonoRS;
  let rsSplit = pj.rsSplit || repartirUniforme(40 * pts.rs, "cortante");
  if (bonoRSPorTipo) rsSplit = sumarRSTodas(rsSplit, bonoRSPorTipo);
  let rcMax;
  if (reglas.rcModo === "propuesta") rcMax = reglas.rcMaxBase + reglas.rcMaxPorPt * pts.rc;
  else if (reglas.esMaxFijo6) rcMax = 6;
  else rcMax = 2 * pts.rc + (pj.poder - 1);
  const arm = armPJ;
  const blindaje = blindajeDePJ(arm, reglas);
  const umbral = Math.max(1, reglas.umbralVidaPorCON * (pj.atrs.CON || 0) + reglas.umbralVidaPorPoder * pj.poder);
  const rcRenta = reglas.rcRentaPorEscalon ? escalon(pj.poder) : reglas.rcRentaBase;
  return {
    psMax, agMax, rsTotal, rsSplit, blindaje, umbral, rcMax,
    recup: Math.max(1, Math.round(agMax * reglas.recuperacionPct / 100)),
    rcRenta: rcRenta,
  };
}

// Tabla canónica de daño desarmado Carbono 0.14 (BAS / AGR / CRIT) por STAT.
const TABLA_DESARMADO_CARBON = {
  3:  [10, 15, 20],
  4:  [20, 15, 20],
  5:  [20, 30, 20],
  6:  [20, 30, 40],
  7:  [30, 30, 40],
  8:  [30, 45, 40],
  9:  [40, 45, 40],
  10: [40, 60, 40],
  11: [40, 60, 60],
  12: [50, 60, 60],
};

// STAT → perfil desarmado. Tope estricto en 12 FUE (no sube por encima de 12).
function danoDesarmadoPorStatCarbon(stat) {
  const s = clamp(Math.floor(Number(stat) || 3), 3, 12);
  return TABLA_DESARMADO_CARBON[s].slice();
}

function valoresArma(pj, reglas) {
  const arma = armaDePJ(pj);
  if (arma.id === "desarmado" || arma.esDesarmado) {
    if (reglas && reglas.modoCarbon) {
      // Canon 0.14: tabla de daño desarmado por STAT (+3 si Tentáculos usa CON
      // o si el Celestial es FUE).
      const usaCon = pasivaSimDe(pj, "desarmadoQuimicoCON") > 0;
      const statBase = usaCon ? (pj.atrs.CON || 3) : (pj.atrs.FUE || 3);
      const bonusTabla = (usaCon || (reglas.celestialDesarmado !== false && pj.celestial === "FUE")) ? 3 : 0;
      return { valores: danoDesarmadoPorStatCarbon(Math.floor(statBase + bonusTabla)), arma };
    }
    // Legacy: Tentáculos del Aberrante usa CON en vez de FUE.
    const con = pasivaSimDe(pj, "desarmadoQuimicoCON") > 0;
    const f = con ? (pj.atrs.CON || 0) : (pj.atrs.FUE || 0);
    const mult = (!con && reglas.celestialDesarmado !== false && pj.celestial === "FUE") ? 2 : 1;
    return { valores: [10 + f * 2 * mult, 15 + f * 5 * mult, 20 + f * 2 * mult], arma };
  }
  return {
    valores: [arma.unidades[0] * reglas.valBasico, arma.unidades[1] * reglas.valAgravado, arma.unidades[2] * reglas.valCritico],
    arma,
  };
}

// ── Tabla AZ Carbono: daño usual (≤ 60/90/120 = 270) + daño máximo (pico) ──
// El daño usual crece suavemente (150 en AZ1 → 270 en AZ20, tope estricto 60 BAS /
// 90 AGR / 120 CRIT = 270). El daño máximo (habilidad al 3er turno o si va a morir)
// puede romper el tope 60/90/120. Perfiles de variación:
//   · equilibrado: usual de tabla + pico de tabla
//   · constante:   usual fuerte (+25%, tope 270) sin pico extra (max = usual)
//   · explosivo:   usual flojo (-25%) con pico más alto (+25%)
//   · mixto:       sortea uno de los 3 perfiles por enemigo
const DANO_USUAL_MAX_CARBON = 270; // 60 BAS + 90 AGR + 120 CRIT
const AZ20_CARBON = [
  { az: 1, ps: 260, ag: 145, rs: 220, des: 5, dano: 270, danoUsual: 150, danoMax: 270, at: 27, rc: 2 },
  { az: 2, ps: 280, ag: 155, rs: 230, des: 5, dano: 285, danoUsual: 155, danoMax: 285, at: 28, rc: 2 },
  { az: 3, ps: 300, ag: 165, rs: 240, des: 5, dano: 300, danoUsual: 165, danoMax: 300, at: 29, rc: 2 },
  { az: 4, ps: 320, ag: 175, rs: 250, des: 5, dano: 315, danoUsual: 170, danoMax: 315, at: 30, rc: 2 },
  { az: 5, ps: 340, ag: 185, rs: 260, des: 6, dano: 330, danoUsual: 175, danoMax: 330, at: 31, rc: 2 },
  { az: 6, ps: 360, ag: 195, rs: 270, des: 6, dano: 345, danoUsual: 180, danoMax: 345, at: 32, rc: 3 },
  { az: 7, ps: 380, ag: 205, rs: 280, des: 6, dano: 360, danoUsual: 190, danoMax: 360, at: 33, rc: 3 },
  { az: 8, ps: 400, ag: 215, rs: 290, des: 6, dano: 375, danoUsual: 195, danoMax: 375, at: 34, rc: 3 },
  { az: 9, ps: 420, ag: 225, rs: 300, des: 7, dano: 390, danoUsual: 200, danoMax: 390, at: 35, rc: 3 },
  { az: 10, ps: 440, ag: 235, rs: 310, des: 7, dano: 405, danoUsual: 205, danoMax: 405, at: 36, rc: 4 },
  { az: 11, ps: 460, ag: 245, rs: 320, des: 7, dano: 420, danoUsual: 215, danoMax: 420, at: 37, rc: 4 },
  { az: 12, ps: 480, ag: 255, rs: 330, des: 7, dano: 435, danoUsual: 220, danoMax: 435, at: 38, rc: 4 },
  { az: 13, ps: 500, ag: 265, rs: 340, des: 8, dano: 450, danoUsual: 225, danoMax: 450, at: 39, rc: 4 },
  { az: 14, ps: 520, ag: 275, rs: 350, des: 8, dano: 465, danoUsual: 230, danoMax: 465, at: 40, rc: 5 },
  { az: 15, ps: 540, ag: 285, rs: 360, des: 8, dano: 480, danoUsual: 240, danoMax: 480, at: 41, rc: 5 },
  { az: 16, ps: 560, ag: 295, rs: 370, des: 8, dano: 495, danoUsual: 245, danoMax: 495, at: 42, rc: 5 },
  { az: 17, ps: 580, ag: 305, rs: 380, des: 9, dano: 510, danoUsual: 250, danoMax: 510, at: 43, rc: 5 },
  { az: 18, ps: 600, ag: 315, rs: 390, des: 9, dano: 525, danoUsual: 255, danoMax: 525, at: 44, rc: 6 },
  { az: 19, ps: 620, ag: 325, rs: 400, des: 9, dano: 540, danoUsual: 265, danoMax: 540, at: 45, rc: 6 },
  { az: 20, ps: 640, ag: 335, rs: 410, des: 9, dano: 555, danoUsual: 270, danoMax: 555, at: 46, rc: 6 }
];
// Tabla AZ fraccional canónica (< 1): misma fuente que grupo/equipo.js.
const AZ_FRACCIONALES_CARBON = [
  { az: 0.25, ps: 90,  ag: 55,  rs: 85,  des: 2, tec: 2, dano: 100, danoUsual: 60,  danoMax: 100, at: 15, rc: 0 },
  { az: 0.5,  ps: 145, ag: 85,  rs: 130, des: 3, tec: 3, dano: 155, danoUsual: 90,  danoMax: 155, at: 19, rc: 0 },
  { az: 0.75, ps: 205, ag: 115, rs: 175, des: 4, tec: 4, dano: 215, danoUsual: 120, danoMax: 215, at: 23, rc: 1 },
];

function perfilDanoAZCarbon(az, perfil, rngFn) {
  const xAZ = Number(az);
  const fila = (Number.isFinite(xAZ) && xAZ > 0 && xAZ < 1)
    ? (xAZ <= 0.375 ? AZ_FRACCIONALES_CARBON[0]
      : (xAZ < 0.625 ? AZ_FRACCIONALES_CARBON[1] : AZ_FRACCIONALES_CARBON[2]))
    : AZ20_CARBON[Math.max(1, Math.min(20, Math.round(Number(az) || 1))) - 1];
  let p = String(perfil || "mixto").toLowerCase();
  if (p === "mixto") {
    const r = typeof rngFn === "function" ? rngFn() : RNG();
    p = r < 1 / 3 ? "constante" : (r < 2 / 3 ? "equilibrado" : "explosivo");
  }
  if (p === "constante") {
    const u = Math.min(DANO_USUAL_MAX_CARBON, Math.round(fila.danoUsual * 1.25));
    return { perfil: "constante", danoUsual: u, danoMax: u };
  }
  if (p === "explosivo") {
    const u = Math.max(45, Math.round(fila.danoUsual * 0.75));
    const m = Math.round(fila.danoMax * 1.25);
    return { perfil: "explosivo", danoUsual: u, danoMax: m };
  }
  return { perfil: "equilibrado", danoUsual: fila.danoUsual, danoMax: fila.danoMax };
}

function valoresEnemigo(pj, reglas, opts) {
  const usarUsual = reglas && reglas.modoCarbon && !(opts && opts.sinTopeUsual)
    && pj && pj.danoUsual != null;
  const base = usarUsual ? Math.min(DANO_USUAL_MAX_CARBON, pj.danoUsual) : (pj.dano || 0);
  const b = reglas.danoSplitBas != null ? reglas.danoSplitBas : 2;
  const a = reglas.danoSplitAgr != null ? reglas.danoSplitAgr : 3;
  const c = reglas.danoSplitCrit != null ? reglas.danoSplitCrit : 4;
  const s = (b + a + c) || 1;
  return [Math.round(base * b / s), Math.round(base * a / s), Math.round(base * c / s)];
}

// ── Calibración de daño MEDIO (AMENAZAS) ─────────────────────────────
// Distribución exacta de (éxitos, seises) para un pool d6 con éxito 4-6,
// replicando tirar(): ventaja re-tira el primer fallo y desventaja el primer
// éxito. Se usa para probabilidades exactas, sin Monte Carlo.
function fusionarDist(states) {
  const map = new Map();
  for (const st of states) {
    const k = st.e + "," + st.s;
    const prev = map.get(k);
    if (prev) prev.p += st.p;
    else map.set(k, { e: st.e, s: st.s, p: st.p });
  }
  return Array.from(map.values());
}

function rerollVentaja(dist, n, statPlus) {
  // statPlus: éxito defensivo 3+ (Tormenta Celestial AGL esquivando).
  const pFallo = statPlus ? 2 / 6 : 3 / 6;
  const pExito = statPlus ? 3 / 6 : 2 / 6;
  const out = [];
  for (const st of dist) {
    if (st.e >= n) { out.push({ e: st.e, s: st.s, p: st.p }); continue; }
    out.push({ e: st.e, s: st.s, p: st.p * pFallo });
    out.push({ e: st.e + 1, s: st.s, p: st.p * pExito });
    out.push({ e: st.e + 1, s: st.s + 1, p: st.p * (1 / 6) });
  }
  return fusionarDist(out);
}

function rerollDesventaja(dist, statPlus) {
  const pFallo = statPlus ? 2 / 6 : 3 / 6;
  const pExito = statPlus ? 3 / 6 : 2 / 6;
  const out = [];
  for (const st of dist) {
    if (st.e === 0) { out.push({ e: 0, s: st.s, p: st.p }); continue; }
    const pSeis = st.s / st.e;
    const pNormal = (st.e - st.s) / st.e;
    if (pSeis > 0) {
      out.push({ e: st.e - 1, s: st.s - 1, p: st.p * pSeis * pFallo });
      out.push({ e: st.e, s: st.s - 1, p: st.p * pSeis * pExito });
      out.push({ e: st.e, s: st.s, p: st.p * pSeis * (1 / 6) });
    }
    if (pNormal > 0) {
      out.push({ e: st.e - 1, s: st.s, p: st.p * pNormal * pFallo });
      out.push({ e: st.e, s: st.s, p: st.p * pNormal * pExito });
      out.push({ e: st.e, s: st.s + 1, p: st.p * pNormal * (1 / 6) });
    }
  }
  return fusionarDist(out);
}

const _distPoolCache = new Map();
function distPool(n, ventaja, desventaja, statPlus, tope) {
  n = Math.max(0, Math.floor(n || 0));
  const cap = tope != null ? Math.max(0, Math.floor(Number(tope) || 0)) : n;
  const vNet = Math.min(cap, Math.max(0, (ventaja || 0) - (desventaja || 0)));
  const dNet = Math.min(cap, Math.max(0, (desventaja || 0) - (ventaja || 0)));
  const clave = n + "|" + vNet + "|" + dNet + "|" + (statPlus ? 1 : 0);
  const cacheado = _distPoolCache.get(clave);
  if (cacheado) return cacheado;
  // Ataque normal: éxito 4-6 (2/6 + 1/6 seis). Defensa Celestial AGL con
  // statPlus: éxito 3-6 (3/6 + 1/6 seis). El atacante AZ nunca usa statPlus.
  const pFallo = statPlus ? 2 / 6 : 3 / 6;
  const pExito = statPlus ? 3 / 6 : 2 / 6;
  let dist = [{ e: 0, s: 0, p: 1 }];
  for (let i = 0; i < n; i++) {
    const next = [];
    for (const st of dist) {
      next.push({ e: st.e, s: st.s, p: st.p * pFallo });
      next.push({ e: st.e + 1, s: st.s, p: st.p * pExito });
      next.push({ e: st.e + 1, s: st.s + 1, p: st.p * (1 / 6) });
    }
    dist = fusionarDist(next);
  }
  // Desventaja múltiple no es exacta con esta PMF (tirar() re-tira el primer
  // éxito y puede repetir el mismo dado); los casos calibrados usan 0 o 1.
  for (let i = 0; i < vNet; i++) dist = rerollVentaja(dist, n, statPlus);
  for (let i = 0; i < dNet; i++) dist = rerollDesventaja(dist, statPlus);
  _distPoolCache.set(clave, dist);
  return dist;
}

function probUmbrales(poolTEC, opts) {
  opts = opts || {};
  const reglas = opts.reglas || REGLAS_DEF;
  const pool = Math.max(0, Math.floor(poolTEC || 0));
  // Supuesto pedido: AGI defensora = TEC atacante (caso igualado). El +1
  // éxito defensivo efectivo representa +1 AS de movimiento (Celestial
  // Agilidad) y +1 casilla por esquiva exitosa de Tormenta.
  const defPool = opts.defPool != null ? Math.max(0, Math.floor(opts.defPool)) : pool;
  const defExtra = opts.defExtra != null ? opts.defExtra : 1;
  // v3: el defensor Tormenta Celestial AGL que esquiva usa éxito defensivo 3+
  // (statPlus). El atacante AZ sigue con éxito 4+; por eso atkDist nunca
  // recibe statPlus.
  const defStatPlus = !!opts.defStatPlus;
  const desventajaDef = (opts.desventajaDef || 0) + (opts.espalda ? 1 : 0);
  const atkDist = distPool(pool, opts.ventajaAtk || 0, opts.desventajaAtk || 0, false, pool);
  const defDist = distPool(defPool, opts.ventajaDef || 0, desventajaDef, defStatPlus, defPool);
  const thrBas = reglas.exitosBasico != null ? reglas.exitosBasico : 1;
  const thrAgrBase = opts.espalda ? reglas.exitosAgravadoEspalda : reglas.exitosAgravado;
  const thrCritBase = opts.espalda ? reglas.exitosCriticoEspalda : reglas.exitosCritico;
  const marca = !!opts.marca;
  // 0.14 §6.2: la Marca sobre el defensor rebaja sus umbrales (≥1).
  const defMarcado = !!opts.defMarcado;
  // 0.14: la Marca del atacante no modifica umbrales; solo la Marca sobre el
  // defensor (`marcaEnDefensor`) los rebaja. Coherente con `resolverAtaque`.
  const ajusteMarca = (marca && !reglas.marcaEnDefensor) ? (reglas.marcaExtraExitos || 1) : 0;
  const ajusteDefMarca = defMarcado ? (reglas.marcaExtraExitos || 1) : 0;
  const thrAgr = Math.max(1, thrAgrBase + ajusteMarca - ajusteDefMarca);
  const thrCrit = Math.max(1, thrCritBase + ajusteMarca - ajusteDefMarca);
  const cargado = !!opts.cargado;
  const expuesto = !!opts.expuesto;
  const usaResta = reglas.defensaParcialResta !== false;
  let pDef = 0, pBas = 0, pAgr = 0, pCrit = 0;
  for (const A of atkDist) {
    for (const D of defDist) {
      const p = A.p * D.p;
      const a = A.e, as = A.s;
      const d = D.e + defExtra; // éxitos defensivos efectivos
      let defiende = false;
      if (d > a) defiende = true;
      else if (d === a && reglas.empatePorSeises !== false) {
        if (D.s > as) defiende = true;
        else if (D.s === as && reglas.empateChoqueFUE !== false) defiende = true;
      }
      if (defiende) { pDef += p; continue; }
      let eff = a;
      if (usaResta && d > 0 && d < eff) eff -= d;
      let bas = eff >= thrBas;
      let agr = eff >= thrAgr;
      let crit = eff >= thrCrit;
      if (cargado && bas) agr = true;
      if (expuesto && eff >= 1) { bas = true; agr = true; crit = true; }
      if (bas) pBas += p;
      if (bas && agr) pAgr += p;
      if (bas && crit) pCrit += p;
    }
  }
  const pImpacto = pBas;
  const pDefensa = pDef;
  return {
    pool, defPool, defExtra, defStatPlus,
    espalda: !!opts.espalda, marca, defMarcado, cargado, expuesto,
    umbrales: { bas: thrBas, agr: thrAgr, crit: thrCrit },
    p: {
      defensa: pDefensa, impacto: pImpacto, bas: pImpacto, agr: pAgr, crit: pCrit,
      // v3: P(miss) explícito. En oposición exacta impacto+defensa=1, así que
      // P(miss) = P(defensa) = 1−P(BAS).
      miss: 1 - pImpacto,
      agrCond: pImpacto ? pAgr / pImpacto : 0,
      critCond: pImpacto ? pCrit / pImpacto : 0,
    },
    formula: "oposición exacta d6 (ataque 4-6; defensa Tormenta AGL con statPlus 3-6); esquivar AGL; defensaParcialResta; empate→seises→choqueFUE",
    supuestos: [
      "AGI defensora = TEC atacante (pool igualado).",
      "Atacante con éxito 4-6; defensor Tormenta Celestial AGL esquivando con éxito 3-6 (statPlus) en v3.",
      "+" + defExtra + " éxito defensivo efectivo por AS de movimiento y casilla de esquiva de Tormenta.",
      "El empate en éxitos y seises lo gana el defensor (choque de FUE).",
    ],
  };
}

// Disponibilidad de RC para reacciones (Descarga/Resistencia Eléctrica) según
// el track de regeneración de Tormenta 0/1/2/3. Supuesto de calibración
// documentado en calibracion-dano.js:
//   0 → 0.25 (2 RC iniciales repartidos en ~8 ciclos), 1 → 0.60,
//   2 → 0.80, 3 → 0.90.
function probRCReaccion(rcRegen, rcInicial) {
  const r = Math.max(0, Math.floor(rcRegen || 0));
  if (r >= 3) return 0.90;
  if (r === 2) return 0.80;
  if (r === 1) return 0.60;
  return (rcInicial || 0) > 0 ? 0.25 : 0;
}

function danoMedioEnemigo(dano, tec, reglas, opts) {
  reglas = reglas || REGLAS_DEF;
  opts = opts || {};
  const v = valoresEnemigo({ dano: dano || 0 }, reglas);
  const tipo = opts.tipo || "contundente";
  // v3: el defensor es la Tormenta Celestial AGL esquivando con éxito 3+
  // (statPlus). `defExtra: 1` conserva el +1 éxito efectivo por AS de
  // movimiento/casilla de esquiva. El atacante AZ sigue con éxito 4+.
  const defStatPlus = opts.defStatPlus !== false;
  // v3: el MEDIO/hit mezcla el caso frontal con el caso espalda (15% de los
  // impactos). En espalda el defensor tira con desventaja (umbrales 1/2/1):
  // P(CRIT|BAS) = 100%, así que todo impacto lleva crítico.
  const probFrontal = probUmbrales(tec, Object.assign({}, opts, { espalda: false, defStatPlus }));
  const probEspalda = probUmbrales(tec, Object.assign({}, opts, { espalda: true, defStatPlus }));
  const espaldaP = opts.espalda
    ? 1
    : (opts.espaldaP != null ? Math.min(1, Math.max(0, opts.espaldaP)) : 0.15);
  const impacto = p => v[0] + v[1] * p.p.agrCond + v[2] * p.p.critCond;
  const brutoFrontal = impacto(probFrontal);
  const brutoEspalda = impacto(probEspalda);
  // BAS cuenta completo al impactar; AGR/CRIT solo condicionados al impacto.
  // `brutoImpacto` es el MEDIO bruto DE UN IMPACTO antes de RS/blindaje.
  const brutoImpacto = (1 - espaldaP) * brutoFrontal + espaldaP * brutoEspalda;
  // v3: P(BAS) mezclada y P(miss) explícito.
  const pBas = (1 - espaldaP) * probFrontal.p.bas + espaldaP * probEspalda.p.bas;
  const pMiss = 1 - pBas;
  const pMissFrontal = 1 - probFrontal.p.bas;
  const pMissEspalda = 1 - probEspalda.p.bas;
  // v3: RES efectiva por tipo = ceil(RS_pool / 9). La RS es un pool repartido
  // entre los 9 tipos de daño, no una fracción plana. `rsDefensor` es el pool
  // del defensor (Tormenta: 60 → ceil(60/9) = 7). `blindajeTipo` sale de la
  // armadura del defensor para el tipo del ataque (traje_táctico: 20).
  const resEfectiva = opts.resEfectiva != null
    ? opts.resEfectiva
    : (opts.rsDefensor != null ? Math.ceil(opts.rsDefensor / TIPOS_DANO_LISTA.length) : 0);
  let blindajeTipo = 0;
  if (opts.blindajeTipo && typeof opts.blindajeTipo === "object") {
    blindajeTipo = opts.blindajeTipo[tipo] || 0;
  } else if (opts.blindajeTipo != null) {
    blindajeTipo = opts.blindajeTipo;
  }
  const neto = Math.max(0, brutoImpacto - resEfectiva - blindajeTipo);
  const netoFrontal = Math.max(0, brutoFrontal - resEfectiva - blindajeTipo);
  const netoEspalda = Math.max(0, brutoEspalda - resEfectiva - blindajeTipo);
  // `danoMedio` es el daño NETO DE UN IMPACTO (stat que sustituye al MÁX).
  // Routing v3: 2/3 a PS, 1/3 a AG. `danoEsperado` = P(BAS)·MEDIO (miss = 0).
  const danoMedio = Math.round(neto);
  const danoMedioPS = Math.max(0, Math.round(danoMedio * 2 / 3));
  const danoMedioAG = Math.max(0, danoMedio - danoMedioPS);
  const danoEsperado = Math.round(pBas * danoMedio);
  // v3: reacciones de Tormenta. Descarga Eléctrica tras esquivar CAC:
  // P(esquive) × P(RC≥1) × (40 plano + valor equivalente de Aturdimiento 1).
  // Resistencia Eléctrica: +2 ventajas defensivas ≈ 2 rerolls, ponderada por
  // P(RC≥1) × P(≥3 cargas de Aturdimiento en el atacante).
  const pRC = probRCReaccion(opts.rcRegen, opts.rcInicial);
  const aturdEquiv = opts.aturdEquiv != null ? opts.aturdEquiv : 10;
  const pEsquive = (1 - espaldaP) * probFrontal.p.defensa + espaldaP * probEspalda.p.defensa;
  const descargaP = pEsquive * pRC;
  const descargaEV = descargaP * (40 + aturdEquiv);
  const pCargas = opts.pCargas != null ? opts.pCargas : 0.5;
  const pRE = pRC * pCargas;
  const probFrontalRE = probUmbrales(tec, Object.assign({}, opts, {
    espalda: false, defStatPlus, ventajaDef: (opts.ventajaDef || 0) + 2,
  }));
  const probEspaldaRE = probUmbrales(tec, Object.assign({}, opts, {
    espalda: true, defStatPlus, ventajaDef: (opts.ventajaDef || 0) + 2,
  }));
  const pBasRE = (1 - espaldaP) * probFrontalRE.p.bas + espaldaP * probEspaldaRE.p.bas;
  const pMissRE = 1 - pBasRE;
  const pMissAjustada = (1 - pRE) * pMiss + pRE * pMissRE;
  return {
    dano: dano || 0, tec, tipo, valores: v, prob: probFrontal,
    probFrontal, probEspalda, espaldaP,
    defStatPlus,
    pBas, pMiss, pMissFrontal, pMissEspalda,
    resEfectiva, blindajeTipo, neto, netoFrontal, netoEspalda,
    bruto: pBas * brutoImpacto, brutoImpacto, brutoFrontal, brutoEspalda,
    ps: neto * 2 / 3, ag: neto / 3,
    psEsperado: pBas * neto * 2 / 3, agEsperado: pBas * neto / 3,
    danoMedio,
    // PS = 2/3 del stat MEDIO ya redondeado; AG = resto (1/3) del routing v3.
    danoMedioPS,
    danoMedioAG,
    danoEsperado,
    danoEsperadoPS: Math.max(0, Math.round(danoEsperado * 2 / 3)),
    reacciones: {
      pEsquive, pRC, pCargas, pRE,
      aturdEquiv, descargaP, descargaEV,
      pMissBase: pMiss, pMissConRE: pMissRE, pMissAjustada,
      danoEsperadoAjustado: Math.round((1 - pMissAjustada) * danoMedio),
      supuestos: [
        "Descarga Eléctrica solo tras esquivar CAC; 1 RC; 40 plano + Aturdimiento 1 (" + aturdEquiv + " daño equivalente supuesto).",
        "Resistencia Eléctrica = +2 ventajas defensivas (2 rerolls) con 1 RC y ≥3 cargas de Aturdimiento en el atacante.",
        "P(RC≥1) según track de regeneración 0/1/2/3 → 0.25/0.60/0.80/0.90; P(cargas) = " + pCargas + ".",
      ],
    },
    formula: "v3: MEDIO/hit = 0.85·MEDIO_frontal + 0.15·MEDIO_espalda; defensor Tormenta AGL esquivando 3+ (statPlus), atacante 4+; MEDIO_frontal = vBas + vAgr·P(AGR|BAS) + vCrit·P(CRIT|BAS); espalda umbrales 1/2/1 (P(CRIT|BAS)=100%); neto = max(0, MEDIO − ceil(RS/9) − blindaje_tipo); PS = 2·neto/3, AG = neto/3; E/ataque = P(BAS)·MEDIO_neto",
  };
}

function crearEstado(pj, d, reglas) {
  const rcInicial = d.anima != null
    ? (d.rcInicial != null ? d.rcInicial : Math.ceil((d.rcMax || 0) / 2))
    : (reglas.rcInicialPoder ? pj.poder : 0);
  return {
    ps: d.psMax, ag: d.agMax, rc: rcInicial,
    expuesto: false, caido: false, moribundo: false, muerto: false, derribado: false,
    eeContadores: {}, eeActivos: {},
    prision: null, rdeErosion: 0,
    enTerrenoDificil: false, tuneladoraActiva: false,
    jardinSeda: false, estacasActivas: false,
    ascuas: 0, murosArquitecto: 0, escultura: null,
    // Multiple (Wave 2B): cuerpo multiple. `presencias` es el numero de cuerpos
    // activos (>=1), `retratos` copias fragiles ilimitadas y `presenciasMuertas`
    // el combustible de Reintegracion.
    presencias: 1, retratos: 0, presenciasMuertas: 0, maxPresenciasBase: 3,
    armadaActiva: false, maxPresenciasArmada: 0,
    flanqueoReposicion: 0, efectoCadenaTurno: 0,
    golpesDanoTurno: 0, recupGrupalUsado: false,
    intercaladoObjetivo: null, intercaladoCount: 0,
    // Psionico (Wave 2B).
    danoDiferidoGaslight: 0, ultimoDanoRecibido: 0, ultimoTipoDano: null,
    potenciacionPendiente: 0, catalizacionUsada: false,
    tranceCritico: false, mandoQuebradosTurno: false,
    jardinSedaDueno: null,
    ventajaDef: 0, buffs: {},
    acciones: { ap: true, as: true, apExtra: false },
    // Movimiento y alcance (solo Carbono; legacy los ignora).
    pos: null, facing: null, rejilla: null, movUsado: 0,
    inmovilizado: false, retiradaTurno: false,
    oportunidadUsada: false, interrumpido: false,
    // Spec usuario: carga de equipamiento = FUE+3; Sprint y maniobras.
    carga: cargaMaximaCarbon(pj),
    sprintActivo: false, sprint: false,
    agarrado: false, agarradoPor: null, agarreHitos: 0,
    recibido: false, retroceso: 0, recibiendoCarga: false, giroReaccion: false,
    sobrecarga: 0, vuelo: false, electromorfismo: false, refuerzoEstado: 0,
    // Modo Carbono: escudo temporal y contadores de acciones compradas.
    escudoTemp: 0, aaUsadas: 0, aaPrincipal60: 0, aaSec20: 0, instantUsados: {},
    // Fix 3a: nº de aliados en el combate. En 1v1 es 0, así que Fronteras
    // del Edén no se ofrece ni se paga (su réplica solo tiene sentido con
    // aliados que reciban recuperación).
    aliados: 0,
    // Takeaway: Fronteras replica al aliado MÁS HERIDO. El simulador de grupo
    // puede pasar las unidades aliadas aquí; si no hay lista, cae en uno mismo.
    aliadosUnidades: [],
    // Hooks de clase 0.14 (todos se activan por datos vía `pasivaSimDe`).
    inmunidades: 0, maxInmunidades: 3, rcGastadoTurno: 0, cargasIra: 0,
    comboCount: 0, necropolisUsada: false, familiarActivo: false,
    // El Familiar del Chamán tiene su propio contador de inmunidades; no se
    // mezcla con las inmunidades personales (Bendición, Santuario, etc.).
    familiarInmunidades: 0, familiarMaxInmunidades: 3,
    // Fix 6: PS/AG propios del Familiar (comparte estadísticas, no la vida).
    familiarPS: null, familiarAG: null, familiarUnidad: null,
    // Fix 8: ranuras de pieza del Futurista consumidas en el turno.
    piezasUsadas: 0,
    // Classes 0.14 (L694-L771): piezas realmente equipadas y contadores del
    // coste de cambio (1 RC; Adaptación Refinada/Absoluta lo modifican).
    piezasEquipadas: [],
    cambiosPiezaTurno: 0,
    cambiosEnOperacionRestantes: 0,
    // Fix 10: Almas Brotadas del Segador (Sembrado las concede directas).
    almas: 0, almasMax: 9, semillasAlma: 0,
    // Fix 11: Equinoccio anula el siguiente turno del objetivo.
    anulado: false,
    tandemUsado: false, cicloActual: 1, fundicionUsada: false,
    // Acumulador de RC por daño del ciclo en curso (cap regen/turno + extra).
    rcPorDano: { acum: 0, ganado: 0 },
    stats: {
      danoInfligido: 0, danoRecibido: 0, rcGastado: 0, agGastado: 0, eeAplicados: 0,
      exposiciones: 0, defensas: 0, defendido: 0, impactos: 0, criticos: 0,
      ataquesRecibidos: 0, defensasIntentadas: 0,
      rebotes: 0, sobrecargas: 0, aturdidos: 0, fulguraciones: 0, pararrayos: 0,
      descargas: 0, cargasGanadas: 0, agRecuperado: 0, rcGanadoPorDano: 0,
      psCurado: 0, escudoGenerado: 0, habilidadesUsadas: 0,
      inmunidadesUsadas: 0, reacciones: 0,
    },
  };
}

// El Familiar sólo está operativo si fue invocado y conserva inmunidades.
function familiarListo(u) {
  return !!(u && u.est && u.est.familiarActivo && (u.est.familiarInmunidades || 0) > 0);
}

// Fix 6: el Familiar es una criatura pegable. Comparte las estadísticas del
// Chamán (misma `d`) pero tiene su propio PS/AG e inmunidades, de modo que
// puede recibir ataques sin dañar al Chamán. No tiene turno propio.
function familiarUnidad(u) {
  if (!familiarListo(u)) return null;
  if (u.est.familiarUnidad) {
    const f = u.est.familiarUnidad;
    if (u.est.familiarPS != null) f.est.ps = u.est.familiarPS;
    if (u.est.familiarAG != null) f.est.ag = u.est.familiarAG;
    f.est.inmunidades = u.est.familiarInmunidades || 0;
    return f;
  }
  const pj = Object.assign({}, u.pj, { nombre: `Familiar de ${u.pj.nombre}` });
  const est = {
    ps: u.est.familiarPS != null ? u.est.familiarPS : u.d.psMax,
    ag: u.est.familiarAG != null ? u.est.familiarAG : u.d.agMax,
    rc: 0, expuesto: false, caido: false, moribundo: false, muerto: false, derribado: false,
    eeContadores: {}, eeActivos: {}, ventajaDef: 0, buffs: {},
    acciones: { ap: false, as: false, apExtra: false },
    escudoTemp: 0, inmunidades: u.est.familiarInmunidades || 0,
    maxInmunidades: u.est.familiarMaxInmunidades || 3,
    stats: {
      danoRecibido: 0, danoInfligido: 0, exposiciones: 0, eeAplicados: 0,
      inmunidadesUsadas: 0, aturdidos: 0, defensas: 0, defendido: 0,
      ataquesRecibidos: 0, defensasIntentadas: 0,
    },
    esFamiliar: true, dueno: u,
  };
  const f = { pj, d: u.d, est };
  u.est.familiarUnidad = f;
  u.est.familiarPS = est.ps;
  u.est.familiarAG = est.ag;
  return f;
}

function sincronizarFamiliar(f) {
  if (!f || !f.est || !f.est.esFamiliar) return;
  const u = f.est.dueno;
  if (!u) return;
  u.est.familiarPS = f.est.ps;
  u.est.familiarAG = f.est.ag;
  u.est.familiarInmunidades = Math.max(0, f.est.inmunidades || 0);
  if (f.est.ps <= 0 || f.est.caido || u.est.familiarInmunidades <= 0) {
    u.est.familiarActivo = false;
    u.est.familiarUnidad = null;
  }
}

// El rival elige el Familiar como objetivo cuando es una amenaza táctica
// (el Chamán está protegido o cada dos ciclos para desgastar el Tándem).
// Canon 1-12: Movimiento Forzado. Cada casilla se resuelve con 33% pared,
// 33% choque contra otro enemigo y 34% avance limpio. Cinta Transportadora
// suma 3 casillas y garantiza el choque contra enemigo en la ultima.
function resolverMovimientoForzado(u, foe, casillas, opts, reglas, log) {
  opts = opts || {};
  reglas = reglas || REGLAS_DEF;
  log = log || [];
  let total = Math.max(0, Math.floor(Number(casillas) || 0));
  let garantizarEnemigo = false;
  if (pasivaSimDe(u, "cintaTransportadora") > 0
    && foe && foe.est && foe.est.enTerrenoDificil && !unidadVuelaCarbon(foe)) {
    total += 3;
    garantizarEnemigo = true;
  }
  let casillasRecorridas = 0;
  let choquePared = false;
  let choqueEnemigo = false;
  for (let step = 1; step <= total; step++) {
    const r = RNG();
    if (r < 0.33 && !(garantizarEnemigo && step === total)) {
      choquePared = true;
      if (pasivaSimDe(u, "marana") > 0) {
        const cargas = total - step + 1;
        aplicarEE(foe, "paralisis", cargas, reglas, log);
        log.push(`Mara\u00f1a: choque contra pared \u2192 Par\u00e1lisis ${cargas}`);
      } else {
        const estacas = !!(u && u.est && u.est.estacasActivas);
        danoDirecto(u, foe, 30, "contundente", reglas, log);
        if (estacas) danoDirecto(u, foe, 50, "perforante", reglas, log, { sinHerida: true });
        log.push(`Movimiento Forzado: ${foe.pj.nombre} choca contra una pared (${estacas ? 80 : 30} da\u00f1o)`);
      }
      break;
    } else if (r < 0.66 || (garantizarEnemigo && step === total)) {
      const otro = _enemigosVivosDe(u, foe, reglas).find(e => e !== foe);
      if (otro) {
        choqueEnemigo = true;
        danoDirecto(u, foe, 30, "contundente", reglas, log);
        danoDirecto(u, otro, 30, "contundente", reglas, log);
        if (pasivaSimDe(u, "nodosTejedor") > 0 && tieneEE(foe, "paralisis")) {
          aplicarEE(otro, "paralisis", 6, reglas, log);
        }
        log.push(`Movimiento Forzado: ${foe.pj.nombre} choca contra ${otro.pj.nombre}`);
        break;
      }
      casillasRecorridas++;
    } else {
      casillasRecorridas++;
    }
    if (foe.est && foe.est.jardinSeda) {
      aplicarEE(foe, "paralisis", 1, reglas, log);
    }
  }
  if (!choquePared && !choqueEnemigo && foe.est && foe.est.jardinSeda) {
    foe.est.inmovilizado = true;
  }
  return { casillasRecorridas, choquePared, choqueEnemigo };
}

function elegirRivalGeometrico(rivales, rngFn, atacante) {
  const vivos = [];
  for (let i = 0; i < rivales.length; i++) {
    const x = rivales[i];
    if (x && x.est && !x.est.caido && !x.est.moribundo && x.est.ps > 0) vivos.push(x);
  }
  if (!vivos.length) return null;
  if (vivos.length === 1) return vivos[0];
  // Prioridad de ser impactado: mayor vida efectiva (PS + RS) primero,
  // y armas de rango / asta / latigo bajan 1 tier independientemente de la vida.
  const lista = ordenarPrioridadImpactoCarbon(vivos);
  const rand = typeof rngFn === "function" ? rngFn() : RNG();
  // Cuerpo multiple (Multiple): cada copia extra pesa +10% de seleccion hasta
  // un tope de 50% total. El resto del rango se reparte como siempre.
  let mejorBoost = 0, mejorU = null;
  for (let i = 0; i < lista.length; i++) {
    const extra = copiasExtraMultiple(lista[i]);
    if (extra > 0) {
      const b = Math.min(50, extra * 10);
      if (b > mejorBoost) { mejorBoost = b; mejorU = lista[i]; }
    }
  }
  let randGeo = rand;
  if (mejorU && mejorBoost > 0) {
    const p = mejorBoost / 100;
    if (rand < p) return mejorU;
    randGeo = (rand - p) / (1 - p);
  }
  // Terreno Dificil: +20% de seleccion para el objetivo en pie con mayor vida efectiva (lista[0]);
  // el 80% restante se reparte geometricamente entre todos los candidatos.
  const enDificil = !!(atacante && atacante.est && atacante.est.enTerrenoDificil)
    && !unidadVuelaCarbon(atacante);
  if (enDificil) {
    if (rand < 0.20) return lista[0];
    randGeo = (rand - 0.20) / 0.80;
  }
  const total = 1 - Math.pow(0.5, lista.length);
  let r = randGeo * total;
  let peso = 0.5;
  for (let j = 0; j < lista.length; j++) {
    r -= peso;
    if (r <= 0 || j === lista.length - 1) return lista[j];
    peso *= 0.5;
  }
  return lista[lista.length - 1];
}

function _refrescarRivalGrupo(foe, reglas) {
  if (foe && !foe.est.caido) return foe;
  if (reglas && Array.isArray(reglas._rivalesGrupo)) {
    const vivo = reglas._rivalesGrupo.find(x => x && !x.est.caido);
    if (vivo) return vivo;
  }
  return foe;
}

// 0.14 (Rabia, Core book L9175): el afectado ataca al enemigo vivo con más PS.
function objetivoRabiaCarbon(u, foe, reglas) {
  const vivos = _enemigosVivosDe(u, foe, reglas);
  if (!vivos.length) return foe;
  let mejor = vivos[0];
  for (const e of vivos) {
    if ((Number(e.est && e.est.ps) || 0) > (Number(mejor.est && mejor.est.ps) || 0)) mejor = e;
  }
  return mejor;
}

function objetivoAtaqueDe(u, foe, reglas) {
  if (reglas && reglas.modoCarbon && u && tieneEE(u, "rabia")) {
    // Rabia Controlada (Psi\u00f3nico): un enemigo con Rabia ataca al enemigo en
    // peores condiciones (menor PS + AG) en vez de a los PJs.
    const psi = _enemigosVivosDe(u, null, reglas)
      .find(p => p && p.est && !p.est.caido && pasivaSimDe(p, "rabiaControlada") > 0);
    if (psi) {
      const aliados = _aliadosVivosDe(u, reglas, false)
        .filter(a => a && a !== u && a.est && !a.est.caido && a.est.ps > 0);
      if (aliados.length) {
        let peor = aliados[0];
        for (const a of aliados) {
          const va = (Number(a.est.ps) || 0) + (Number(a.est.ag) || 0);
          const vp = (Number(peor.est.ps) || 0) + (Number(peor.est.ag) || 0);
          if (va < vp) peor = a;
        }
        return peor;
      }
    }
    return objetivoRabiaCarbon(u, foe, reglas);
  }
  // Regla usuario: si un enemigo ataca a un personaje en un turno se fija en
  // él hasta que caiga a < 0 PS (fin de turno limpia el lock).
  const lockEnemigo = !!(reglas && reglas.modoCarbon && u && u.pj && u.pj.enemigo);
  if (lockEnemigo && u.est.objetivoTurno
    && !estaFueraDeCombate(u.est.objetivoTurno, reglas)) {
    return u.est.objetivoTurno;
  }
  let elegido = foe;
  if (reglas && Array.isArray(reglas._rivalesGrupo) && reglas._rivalesGrupo.length > 1) {
    // Canon 0.14: los Moribundos / criaturas a ≤ 0 PS quedan fuera de combate
    // y nunca se eligen como objetivo.
    const candidatos = reglas._rivalesGrupo.filter(x => x && x.est && !estaFueraDeCombate(x, reglas));
    const pick = elegirRivalGeometrico(candidatos.length ? candidatos : reglas._rivalesGrupo, reglas._rngGrupo, u);
    if (pick) elegido = pick;
    // Regla de targeting por PS (Wave 2): el melee prefiere al rival con mas
    // PS (0 desventajas) salvo remate (<=90 PS y rank <=1); el rango busca al
    // mas debil porque ignora las desventajas de targeting.
    if (reglas.targettingPorPS !== false && u && u.pj) {
      const vivos = (candidatos.length ? candidatos : reglas._rivalesGrupo)
        .filter(x => x && x.est && !estaFueraDeCombate(x, reglas) && Number(x.est.ps) > 0);
      if (vivos.length > 1) {
        const orden = vivos.slice().sort((a, b) => (Number(b.est.ps) || 0) - (Number(a.est.ps) || 0));
        let porPS = null;
        if (u.pj.enemigo) {
          if (u.pj.variante === "rango") porPS = orden[orden.length - 1];
        } else {
          const armaObj = armaDePJ(u.pj);
          if (armaObj && armaObj.esRango) {
            porPS = orden[orden.length - 1];
          } else {
            const remate = orden.filter((x, i) => i <= 1 && Number(x.est.ps) <= 90);
            porPS = remate.length ? remate[remate.length - 1] : orden[0];
          }
        }
        if (porPS) elegido = porPS;
      }
    }
  }
  if (!elegido || !elegido.pj || elegido.pj.enemigo || !familiarListo(elegido)) {
    if (lockEnemigo && elegido && !estaFueraDeCombate(elegido, reglas)) {
      u.est.objetivoTurno = elegido;
    }
    return elegido;
  }
  const fam = familiarUnidad(elegido);
  if (!fam || fam.est.caido) {
    if (lockEnemigo && !estaFueraDeCombate(elegido, reglas)) u.est.objetivoTurno = elegido;
    return elegido;
  }
  // El familiar intercepta solo cuando el Chamán está protegido por una
  // inmunidad o escudo; si no, el enemigo va a por el invocador. El familiar
  // sigue siendo una criatura pegable si se le ataca directamente.
  const protegido = (elegido.est.inmunidades || 0) > 0 || (elegido.est.escudoTemp || 0) > 0;
  const objetivoFinal = protegido ? fam : elegido;
  if (lockEnemigo && !estaFueraDeCombate(objetivoFinal, reglas)) {
    u.est.objetivoTurno = objetivoFinal;
  }
  return objetivoFinal;
}

// Fix 8: ranuras de pieza del Futurista. 1 base + una por rasgo/habilidad con
// `sim.slots`. Cada pieza usada consume una ranura por turno.
function slotsPiezaDe(u) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj || !pj.clase) return 1;
  const anima = pj.anima != null ? pj.anima : 9;
  let extra = 0;
  const lista = (pj.clase.habilidades || []).concat(pj.clase.pasivas || []);
  for (const h of lista) {
    if (!h || !h.sim || h.sim.slots == null) continue;
    if (u && u.pj && !habilidadDe(u, h.id)) continue;
    const tier = h.catDoc || h.cat || "nativa";
    // Fix 8: los slots de T2/T3 solo existen si el rasgo está desbloqueado.
    if (tier === "t2" && anima < 4) continue;
    if (tier === "t3" && anima < 9) continue;
    extra += Number(h.sim.slots) || 0;
  }
  if (u && u.est && u.est.buffs && u.est.buffs.deusExMachina) extra += 3;
  return Math.max(1, 1 + extra);
}

// Classes 0.14 (L694-L771): piezas equipadas del Futurista.
//   · Adaptación Refinada (t1, Ánima ≥1): el primer cambio de pieza del turno
//     propio es gratuito.
//   · Adaptación Absoluta (t2, Ánima ≥4): un mismo cambio permite sustituir
//     hasta 3 piezas antes de volver a pagar.
// Ids persistentes: su efecto sobrevive al turno mientras su pieza siga
// equipada, y al expulsarlas se pierde el efecto asociado.
const _PIEZAS_PERSISTENTES = [
  "polimeros_aeroespaciales", "prototipos_de_robotica", "defensas_adaptativas",
];

function tieneCambioGratisPieza(u) {
  return Boolean(u && u.pj && habilidadDe(u, "adaptacion_refinada"));
}

function piezasPorCambioDe(u) {
  return (u && u.pj && habilidadDe(u, "adaptacion_absoluta")) ? 3 : 1;
}

function _esPiezaPersistente(id) {
  return _PIEZAS_PERSISTENTES.indexOf(id) >= 0;
}

function _desequiparEfectoPieza(u, id) {
  if (!u || !u.est) return;
  if (id === "polimeros_aeroespaciales" && u.est.buffs) {
    delete u.est.buffs.polimerosRS;
  }
  if (id === "prototipos_de_robotica") {
    u.est.torretaActiva = false;
  }
}

// Mantiene coherentes las piezas persistentes activas con las ranuras.
// `excluirId` evita reequipar la pieza que se está usando en este instante
// (su efecto ya está activo pero todavía debe pagar ranura/cambio).
function _sincronizarPiezasPersistentes(u, excluirId) {
  if (!u || !u.est) return;
  const eq = u.est.piezasEquipadas = u.est.piezasEquipadas || [];
  if (u.est.torretaActiva && excluirId !== "prototipos_de_robotica"
    && eq.indexOf("prototipos_de_robotica") < 0) {
    eq.push("prototipos_de_robotica");
  }
  if (u.est.buffs && u.est.buffs.polimerosRS > 0 && excluirId !== "polimeros_aeroespaciales"
    && eq.indexOf("polimeros_aeroespaciales") < 0) {
    eq.push("polimeros_aeroespaciales");
  }
  const max = slotsPiezaDe(u);
  while (eq.length > max) {
    let idx = eq.findIndex(id => !_esPiezaPersistente(id));
    if (idx < 0) idx = 0;
    const fuera = eq.splice(idx, 1)[0];
    _desequiparEfectoPieza(u, fuera);
  }
  u.est.piezasUsadas = eq.length;
}

// Coste extra (RC) de equipar `h`. Devuelve 0 si ya está equipada o si hay
// una ranura libre; si hay que sustituir, cobra 1 RC salvo los descuentos de
// Adaptación Refinada/Absoluta (solo en el turno propio).
function costeCambioPiezaDe(u, h, opts) {
  if (!u || !u.est || !h || !h.sim || !h.sim.pieza) return 0;
  _sincronizarPiezasPersistentes(u);
  const eq = u.est.piezasEquipadas;
  if (eq.indexOf(h.id) >= 0) return 0;
  if (eq.length < slotsPiezaDe(u)) return 0;
  const esReac = Boolean(opts && opts.esReaccion);
  if (!esReac && (u.est.cambiosEnOperacionRestantes || 0) > 0) return 0;
  if (!esReac && (u.est.cambiosPiezaTurno || 0) === 0 && tieneCambioGratisPieza(u)) return 0;
  return _rcEfectivoCarbon(u, 1);
}

function puedeUsarPieza(u, h, opts) {
  if (!h || !h.sim || !h.sim.pieza) return true;
  if (u && u.est && u.est.piezasDestruidas && u.est.piezasDestruidas[h.id]) return false;
  const extraRC = costeCambioPiezaDe(u, h, opts);
  if (extraRC > 0 && u && u.est) {
    const baseRC = (opts && opts.rcBase != null)
      ? opts.rcBase
      : _rcEfectivoCarbon(u, rcDeCoste(h));
    if ((u.est.rc || 0) < baseRC + extraRC) return false;
  }
  return true;
}

// ── Helpers Carbono de grupo, reacciones y habilidades avanzadas ─────────
function _aliadosVivosDe(u, reglas, incluirPropio) {
  let lista = null;
  if (u && u.est && Array.isArray(u.est.aliadosUnidades) && u.est.aliadosUnidades.length) {
    lista = u.est.aliadosUnidades;
  } else if (reglas && Array.isArray(reglas._aliadosGrupo) && reglas._aliadosGrupo.includes(u)) {
    lista = reglas._aliadosGrupo;
  } else if (reglas && Array.isArray(reglas._rivalesGrupo) && reglas._rivalesGrupo.includes(u)) {
    lista = reglas._rivalesGrupo;
  }
  if (!lista) return incluirPropio && u && u.est && !u.est.caido ? [u] : [];
  return lista.filter(a => a && a.est && !a.est.caido && !a.est.muerto && (incluirPropio || a !== u));
}

function _enemigosVivosDe(u, foe, reglas) {
  const res = [];
  if (foe && foe.est && !foe.est.muerto && !estaFueraDeCombate(foe, reglas)) res.push(foe);
  if (reglas && Array.isArray(reglas._rivalesGrupo)) {
    const aliados = _aliadosVivosDe(u, reglas, true);
    const pool = aliados.includes(reglas._rivalesGrupo[0])
      ? (reglas._aliadosGrupo || [])
      : reglas._rivalesGrupo;
    for (const e of pool) {
      if (e && e.est && !e.est.muerto && e !== u
        && !estaFueraDeCombate(e, reglas) && !res.includes(e)) res.push(e);
    }
  }
  return res;
}

function _rcEfectivoCarbon(u, costeBase) {
  let c = Math.max(0, Number(costeBase) || 0);
  if (c > 0 && u && u.est && u.est.buffs && u.est.buffs.fusionEspiritual
    && (u.est.buffs.fusionEspiritual.descuentoRC || 0) > 0) {
    c = Math.max(0, c - u.est.buffs.fusionEspiritual.descuentoRC);
  }
  return c;
}

function _esAceleracionVelocista(h) {
  return !!(h && h.id === "aceleracion" && !(h.coste && h.coste.ap) && !(h.sim && h.sim.accionASExtra));
}

function _esUtilidadCarbonEspecial(h) {
  if (!h) return false;
  if (_esAceleracionVelocista(h)) return true;
  return [
    "apoptosis", "aullido", "camada", "fusion_espiritual", "gran_espiritu", "caverna",
    "pozo_aberrante", "pozo_protector", "calamidad", "depredacion",
    "fuerza_colosal", "ultimatum", "calcificacion",
    "vendaval", "transmigracion_del_alma", "renovacion_animica", "nigromancia", "dia_del_juicio",
    "trampa_improvisada", "vision_remota", "fuego_de_apoyo",
    "matriz_de_ejecucion", "deus_ex_machina", "polimeros_aeroespaciales",
    "tiempo_en_una_botella", "via_crucis", "aleteo_majestuoso", "alas_doradas",
  ].indexOf(h.id) >= 0;
}

function _elegirReaccionCarbon(u, foe, candidatas, evento, reglas, log) {
  if (!u || !u.est || u.est.caido || u.est.expuesto || !candidatas || !candidatas.length) return null;
  if (!reglas || !reglas.modoCarbon) return null;
  const piloto = _pilotoMLActivo(u, reglas);
  if (piloto && typeof piloto.elegirReaccion === "function") {
    const pick = piloto.elegirReaccion(u, foe, candidatas, evento, reglas, _pilotoMLDeps());
    if (pick !== undefined) return pick; // null = PASS explícito de ML, objeto = habilidad elegida
  }
  // Política heurística para reacciones
  return candidatas[0];
}

// Equipa `h` respetando las ranuras. Devuelve el RC extra pagado por el
// cambio de pieza (0 si entra en una ranura libre o ya estaba equipada).
function consumirPieza(u, h, reglas, log, opts) {
  if (!u || !u.est || !h || !h.sim || !h.sim.pieza) return 0;
  _sincronizarPiezasPersistentes(u, h.id);
  const eq = u.est.piezasEquipadas;
  if (eq.indexOf(h.id) >= 0) {
    u.est.piezasUsadas = eq.length;
    return 0;
  }
  if (eq.length < slotsPiezaDe(u)) {
    eq.push(h.id);
    u.est.piezasUsadas = eq.length;
    return 0;
  }
  const esReac = Boolean(opts && opts.esReaccion);
  let costoPagado = 0;
  if (!esReac && (u.est.cambiosEnOperacionRestantes || 0) > 0) {
    u.est.cambiosEnOperacionRestantes--;
  } else if (!esReac && (u.est.cambiosPiezaTurno || 0) === 0 && tieneCambioGratisPieza(u)) {
    u.est.cambiosPiezaTurno = 1;
    u.est.cambiosEnOperacionRestantes = Math.max(0, piezasPorCambioDe(u) - 1);
    if (log) log.push(`${u.pj.nombre}: cambio de pieza gratuito (Adaptación Refinada → ${h.nombre})`);
  } else {
    costoPagado = _rcEfectivoCarbon(u, 1);
    gastarRC(u, costoPagado, log, "Cambio de pieza (" + h.nombre + ")");
    u.est.cambiosPiezaTurno = (u.est.cambiosPiezaTurno || 0) + 1;
    u.est.stats.cambiosPiezaRC = (u.est.stats.cambiosPiezaRC || 0) + 1;
    if (!esReac) {
      u.est.cambiosEnOperacionRestantes = Math.max(0, piezasPorCambioDe(u) - 1);
    }
  }
  // Expulsa una pieza: primero una no persistente; si todas lo son, la más
  // antigua (índice 0). Expulsar una persistente apaga su efecto.
  let evictIdx = eq.findIndex(id => !_esPiezaPersistente(id));
  if (evictIdx < 0) evictIdx = 0;
  const evictId = eq.splice(evictIdx, 1)[0];
  _desequiparEfectoPieza(u, evictId);
  eq.push(h.id);
  u.est.piezasUsadas = eq.length;
  return costoPagado;
}

// Una pieza destruida por Matriz de Ejecución libera su ranura de inmediato.
function _descontarPiezaDestruida(u, id) {
  if (!u || !u.est) return;
  const eq = u.est.piezasEquipadas || [];
  const idx = eq.indexOf(id);
  if (idx >= 0) eq.splice(idx, 1);
  u.est.piezasUsadas = eq.length;
}

// Fixes Futurista (Classes 0.14): al caer o quedar incapacitado se pierden
// las piezas persistentes y cualquier Marca Orbital pendiente.
function _limpiarEstadoCaido(u) {
  if (!u || !u.est) return;
  u.est.torretaActiva = false;
  u.est.piezasEquipadas = [];
  u.est.piezasUsadas = 0;
  u.est.cambiosPiezaTurno = 0;
  u.est.cambiosEnOperacionRestantes = 0;
  if (u.est.buffs) {
    delete u.est.buffs.polimerosRS;
    delete u.est.buffs.deusExMachina;
  }
  delete u.est.marcaOrbitalPendiente;
}

// Invocación de Familiar: la habilidad que además tiene perfil de ataque.
// Otras invocaciones (p. ej. Visión Remota del Cazador) no crean Familiar.
function esInvocacionFamiliar(h) {
  return !!(h && h.sim && h.sim.invocacion && h.dano);
}

function crearUnidad(pj, reglas) {
  if (reglas && reglas.modoCarbon && pj && pj.enemigo && pj.az != null
    && reglas.enemigoUsualMaxCarbon !== false && pj.danoUsual == null) {
    const pf = perfilDanoAZCarbon(pj.az, pj.perfilAZ || reglas.perfilAZ || "mixto");
    pj = Object.assign({}, pj, {
      danoUsual: pf.danoUsual,
      danoMax: pf.danoMax,
      perfilAZ: pf.perfil,
    });
  }
  const d = derivados(pj, reglas);
  d.carga = cargaMaximaCarbon(pj);
  const u = { pj, d, est: crearEstado(pj, d, reglas) };
  // Fix 10: el tope de Almas Brotadas es X (AGI), no un 9 fijo.
  u.est.almasMax = Math.max(1, Number(pj.atrs && pj.atrs.AGI) || 1);
  // Sin Almas iniciales gratis: el Segador empieza en 0 y las genera con
  // Sembrado/Almud.
  return u;
}

// Wave 1: stat celestial canonico por clase (15 clases Carbono). Es independiente
// de `clase.celestial` para no romper kits/overrides legacy.
const STAT_CELESTIAL_CARBON = Object.freeze({
  destructor: "FUE", arquitecto: "FUE", tejedor: "FUE",
  cazador: "AGI", velocista: "AGI", tormenta: "AGI", segador: "AGI",
  aberrante: "CON", fenix: "CON",
  cronomante: "VOL", guardian: "VOL", multiple: "VOL",
  futurista: "MEN", psionico: "MEN",
  chaman: "CAR",
});

const ATRS_SIN_TEC_CARBON = ["FUE", "AGI", "CON", "VOL", "MEN", "CAR"];

// Prioridad de reparto de atributos por arquetipo celestial (Wave 1).
const PERFIL_ATRS_CARBON = Object.freeze({
  destructor: ["FUE", "CON", "VOL", "AGI", "MEN", "CAR"],
  arquitecto: ["FUE", "CON", "VOL", "AGI", "MEN", "CAR"],
  tejedor: ["FUE", "CON", "VOL", "AGI", "MEN", "CAR"],
  cazador: ["AGI", "VOL", "CON", "FUE", "MEN", "CAR"],
  velocista: ["AGI", "VOL", "CON", "FUE", "MEN", "CAR"],
  tormenta: ["AGI", "VOL", "CON", "FUE", "MEN", "CAR"],
  segador: ["AGI", "VOL", "CON", "FUE", "MEN", "CAR"],
  aberrante: ["CON", "VOL", "FUE", "AGI", "MEN", "CAR"],
  fenix: ["CON", "VOL", "FUE", "AGI", "MEN", "CAR"],
  cronomante: ["VOL", "CON", "AGI", "FUE", "MEN", "CAR"],
  guardian: ["VOL", "CON", "AGI", "FUE", "MEN", "CAR"],
  multiple: ["VOL", "CON", "AGI", "FUE", "MEN", "CAR"],
  futurista: ["MEN", "VOL", "AGI", "CON", "FUE", "CAR"],
  psionico: ["MEN", "VOL", "AGI", "CON", "FUE", "CAR"],
  chaman: ["CAR", "VOL", "CON", "AGI", "MEN", "FUE"],
});

function statCelestialDeCarbon(claseId) {
  return STAT_CELESTIAL_CARBON[String(claseId || "").toLowerCase()] || null;
}

// true si `atr` es el stat celestial del PJ. Los enemigos nunca lo reciben.
function esStatCelestial(u, atr) {
  if (!u || !u.pj || u.pj.enemigo || !atr) return false;
  const pj = u.pj;
  const cel = pj.statCelestial || statCelestialDeCarbon(pj.claseId)
    || (pj.clase && pj.clase.celestial) || null;
  return !!cel && String(cel) === String(atr);
}

// Wave 1: presupuesto completo de atributos del PJ.
// nivel = anima + 1; totalPts = 27 + anima; TEC = tecAZ y cuenta en el total.
// maxAtr = min(9, max(5, tecAZ)); el celestial se maximiza y el resto se
// reparte round-robin por el perfil de la clase. `cfg.atrs` se aplica despues.
function atributosPorClaseCarbon(claseId, anima, tecAZ, cfg) {
  cfg = cfg || {};
  const an = Math.max(0, Math.floor(Number(anima) || 0));
  const tec = Math.max(1, Math.floor(Number(tecAZ) || 1));
  const maxAtr = Math.min(9, Math.max(5, tec));
  const totalPts = 27 + an;
  const atrs = { TEC: tec };
  ATRS_SIN_TEC_CARBON.forEach(a => { atrs[a] = Math.min(maxAtr, 3); });
  let restante = totalPts - tec
    - ATRS_SIN_TEC_CARBON.reduce((s, a) => s + atrs[a], 0);
  const cel = statCelestialDeCarbon(claseId) || "FUE";
  const perfil = PERFIL_ATRS_CARBON[String(claseId || "").toLowerCase()]
    || ATRS_SIN_TEC_CARBON.slice();
  // Atributo secundario libre (ML): prioridad #2 tras el celestial.
  const secRaw = cfg.atrSecundario != null ? String(cfg.atrSecundario).toUpperCase() : null;
  const sec = (secRaw && ATRS_SIN_TEC_CARBON.indexOf(secRaw) >= 0 && secRaw !== cel)
    ? secRaw : null;
  const orden = [cel].concat(sec ? [sec] : [],
    perfil.filter(a => a !== cel && a !== sec));
  // minFUE (equipo de Carga): garantiza el minimo antes del reparto normal.
  // Con equipoLibre se deriva la FUE exacta para cargarlo (FUE+ duplica la
  // Carga: 3 + 2*FUE; el resto: 3 + FUE), sin romper sum(7 attrs) = 27 + an.
  let minFUE = cfg.minFUE != null ? Math.max(0, Number(cfg.minFUE) || 0) : 0;
  if (cfg.equipoLibre && typeof pesoTotalEquipoLibre === "function") {
    const pesoEq = pesoTotalEquipoLibre(cfg.equipoLibre);
    const mult = cel === "FUE" ? 2 : 1;
    const fueNecesaria = pesoEq > 3 ? Math.ceil((pesoEq - 3) / mult) : 0;
    if (fueNecesaria > minFUE) minFUE = fueNecesaria;
  }
  if (atrs.FUE < minFUE) {
    const falta = Math.min(maxAtr, minFUE) - atrs.FUE;
    const add = Math.min(restante, Math.max(0, falta));
    atrs.FUE += add;
    restante -= add;
  }
  // Prioridad #1: celestial hasta maxAtr.
  const subirCel = Math.min(restante, Math.max(0, maxAtr - atrs[cel]));
  atrs[cel] += subirCel;
  restante -= subirCel;
  // Prioridad #2: atributo secundario elegido hasta maxAtr.
  if (sec) {
    const subirSec = Math.min(restante, Math.max(0, maxAtr - atrs[sec]));
    atrs[sec] += subirSec;
    restante -= subirSec;
  }
  // Resto round-robin en el orden del perfil (determinista).
  let vueltas = 0;
  while (restante > 0 && vueltas < 1000) {
    let avanzo = false;
    for (const a of orden) {
      if (restante <= 0) break;
      if (atrs[a] < maxAtr) { atrs[a]++; restante--; avanzo = true; }
    }
    if (!avanzo) break;
    vueltas++;
  }
  return atrs;
}

// Fila AZ para presupuestos (incluye fraccionales canonicos).
function filaPresupuestoAZCarbon(az) {
  const n = Number(az);
  if (Number.isFinite(n) && n > 0 && n < 1) {
    const clave = n <= 0.375 ? 0.25 : (n < 0.625 ? 0.5 : 0.75);
    return AZ_FRACCIONALES_CARBON.find(f => f.az === clave) || null;
  }
  if (!Number.isFinite(n)) return null;
  const lvl = clamp(Math.round(n), 1, 20);
  return AZ20_CARBON[lvl - 1] || null;
}

// Wave 1: presupuesto de enemigos. TEC = pj.tec; el resto de `at - TEC` se
// reparte equilibrado entre los 6 atributos (>=1, <= max(5, TEC)). Los hooks
// `cfg.prioridadAtrs` / `cfg.atrsFijos` preparan variantes Wave 2.
function repartirAtrsEnemigoCarbon(at, tec, cfg) {
  cfg = cfg || {};
  const TEC = Math.max(0, Math.floor(Number(tec) || 0));
  const presupuesto = Math.max(0, Math.floor(Number(at) || 0) - TEC);
  const tope = Math.max(5, TEC);
  const orden = (Array.isArray(cfg.prioridadAtrs) && cfg.prioridadAtrs.length
    ? cfg.prioridadAtrs.filter(a => ATRS_SIN_TEC_CARBON.indexOf(a) >= 0)
    : ATRS_SIN_TEC_CARBON.slice());
  ATRS_SIN_TEC_CARBON.forEach(a => { if (orden.indexOf(a) < 0) orden.push(a); });
  const atrs = { TEC };
  const fijos = {};
  if (cfg.atrsFijos) {
    if (Array.isArray(cfg.atrsFijos)) cfg.atrsFijos.forEach(a => { fijos[a] = TEC; });
    else Object.keys(cfg.atrsFijos).forEach(a => {
      fijos[a] = cfg.atrsFijos[a] === true ? TEC : Number(cfg.atrsFijos[a]);
    });
  }
  const libres = orden.filter(a => fijos[a] == null);
  libres.forEach(a => { atrs[a] = 1; });
  let restante = presupuesto - libres.length;
  // Fijos: respetan 1..tope y dejan al menos 1 a cada libre.
  for (const a of orden) {
    if (fijos[a] == null) continue;
    const v = clamp(Math.floor(fijos[a] || 1), 1, tope);
    const maxPosible = Math.max(1, presupuesto - (libres.length)
      - Object.keys(atrs).filter(k => k !== "TEC" && k !== a && fijos[k] == null)
        .reduce((s, k) => s + (atrs[k] || 1), 0));
    atrs[a] = Math.min(v, maxPosible);
    restante -= (atrs[a] - 1);
  }
  // Reparto round-robin del resto.
  let vueltas = 0;
  while (restante > 0 && vueltas < 1000) {
    let avanzo = false;
    for (const a of orden) {
      if (restante <= 0) break;
      if (atrs[a] < tope) { atrs[a]++; restante--; avanzo = true; }
    }
    if (!avanzo) break;
    vueltas++;
  }
  return atrs;
}

function crearPJ(cfg) {
  const clase = CLASES.find(c => c.id === cfg.clase) || CLASES[0];
  const atrs = {};
  // Spec usuario: POD deja de existir como atributo; se deriva del Ánima
  // (`pj.poder`). Se conserva el resto de la lista histórica de datos.
  ATRS_CARBON.forEach(a => atrs[a] = (cfg.atrs && cfg.atrs[a] != null) ? cfg.atrs[a] : 3);
  // Modo Ánima: single-class 0-9. `anima` ausente conserva el modo por nivel.
  const anima = cfg.anima != null ? clamp(Math.floor(cfg.anima), 0, 9) : undefined;
  const build = (anima != null && clase.anima && clase.anima.builds)
    ? clase.anima.builds["anima" + anima] : null;
  // Fix 4c: el PJ cambia de habilidades al cambiar de Ánima. El build de la
  // ánima se filtra por los gates canónicos (t2: 4, t3: 9), de modo que la
  // progresión no regala t2/t3 antes de tiempo. Una lista explícita
  // (`habilidadesAnima`/`habilidades`) se respeta tal cual para tests y kits.
  const buildHabilidades = build
    ? build.habilidades.filter(h => habilidadDesbloqueada(h, anima, clase))
    : null;
  const habilidadesAnima = cfg.habilidadesAnima || cfg.habilidades || buildHabilidades;
  return {
    nombre: cfg.nombre || clase.nombre,
    claseId: clase.id, clase, arquetipo: clase.arquetipo,
    celestial: cfg.celestial || clase.celestial,
    statCelestial: cfg.statCelestial || cfg.celestial
      || statCelestialDeCarbon(clase.id) || clase.celestial,
    firma: cfg.firma || clase.firma,
    pts: cfg.pts ? Object.assign({}, cfg.pts) : Object.assign({}, clase.pts),
    atrs, poder: clamp(cfg.poder != null ? cfg.poder : (anima != null ? anima : 1), 0, 10), nivel: cfg.nivel || 1,
    carga: (atrs.FUE || 0) + 3,
    sinAtributosPasivos: true,
    anima, animaInv: cfg.animaInv != null ? cfg.animaInv : null, habilidadesAnima,
    armaId: cfg.armaId || "desarmado", escudoId: cfg.escudoId || "sin_escudo",
    armaduraId: cfg.armaduraId || "sin_armadura",
    armaLibre: cfg.armaLibre || null,
    armaduraLibre: cfg.armaduraLibre || null,
    escudoLibre: cfg.escudoLibre || null,
    rsSplit: cfg.rsSplit || null,
    poderes: cfg.poderes || [],
  };
}

function crearEnemigo(cfg) {
  const _am = (typeof AMENAZAS !== "undefined" && Array.isArray(AMENAZAS)) ? AMENAZAS : [];
  const azRow = _am.find(a => a.az === cfg.az);
  const pj = {
    enemigo: true, nombre: cfg.nombre || ("Amenaza AZ " + (cfg.az || "?")),
    az: cfg.az != null ? cfg.az : null,
    ps: cfg.ps != null ? cfg.ps : (azRow ? azRow.ps : 200),
    ag: cfg.ag != null ? cfg.ag : (azRow ? azRow.ag : 120),
    rsTotal: cfg.rs != null ? cfg.rs : (azRow ? azRow.rs : 150),
    rcTurno: cfg.rcTurno != null ? cfg.rcTurno : (azRow ? azRow.rcTurno : 0),
    dano: cfg.dano != null ? cfg.dano : (azRow ? azRow.dano : 100),
    tec: cfg.tec != null ? cfg.tec
      : (filaPresupuestoAZCarbon(cfg.az) ? filaPresupuestoAZCarbon(cfg.az).des
        : (azRow ? azRow.tec : 3)),
    blindaje: cfg.blindaje || null,
    tipoDano: cfg.tipoDano || "contundente",
    aplicaEE: cfg.aplicaEE || null,
    poder: cfg.poder || 1,
  };
  // Wave 1: presupuesto `at` de la fila AZ (no 7 x TEC). Sin fila AZ se
  // conserva el clon legacy para no alterar unidades sinteticas de tests.
  const filaAtr = filaPresupuestoAZCarbon(cfg.az);
  if (filaAtr && filaAtr.at != null) {
    pj.atrs = repartirAtrsEnemigoCarbon(filaAtr.at, pj.tec, cfg);
    if (cfg.atrs && typeof cfg.atrs === "object") Object.assign(pj.atrs, cfg.atrs);
  } else {
    pj.atrs = {};
    ATRS_CARBON.forEach(a => pj.atrs[a] = pj.tec);
  }
  // POD tampoco existe como atributo en enemigos: el AZ ya es su Poder.
  delete pj.atrs.POD;
  pj.tamano = cfg.tamano || cfg.tamaño || "mediano";
  pj.carga = cargaMaximaCarbon(pj);
  // Wave 2: variante de enemigo. "basico" (default) no altera ningun numero.
  aplicarVarianteEnemigoCarbon(pj, cfg.variante || "basico");
  return pj;
}

// AZ "efectivo" de un enemigo compuesto. Por defecto es la media aritmética
// simple de las filas AZ de origen (documentado); si se pasan pesos, usa la
// media ponderada normalizada.
function azEfectivo(fuentes, pesos) {
  const lista = (Array.isArray(fuentes) ? fuentes : [fuentes])
    .filter(v => v != null && !Number.isNaN(Number(v)))
    .map(Number);
  if (!lista.length) return null;
  if (pesos && pesos.length) {
    const ps = pesos.slice(0, lista.length).map(Number);
    if (ps.length === lista.length) {
      const sumaPesos = ps.reduce((s, p) => s + p, 0);
      if (sumaPesos > 0) {
        return lista.reduce((s, v, i) => s + v * ps[i], 0) / sumaPesos;
      }
    }
  }
  return lista.reduce((s, v) => s + v, 0) / lista.length;
}

// Enemigo compuesto: cada stat sale de la fila AZ indicada. Ejemplo:
// crearEnemigoMixto({ psAZ: 1, agAZ: 3, rsAZ: 2, danoAZ: 2, tecAZ: 2 })
// toma PS de AZ1 + AG de AZ3 + resto de AZ2 y cuenta como AZ2 (media).
function crearEnemigoMixto(cfg) {
  cfg = cfg || {};
  const campos = ["ps", "ag", "rs", "dano", "tec"];
  const fuentes = {
    ps: cfg.psAZ != null ? cfg.psAZ : 2,
    ag: cfg.agAZ != null ? cfg.agAZ : 2,
    rs: cfg.rsAZ != null ? cfg.rsAZ : 2,
    dano: cfg.danoAZ != null ? cfg.danoAZ : 2,
    tec: cfg.tecAZ != null ? cfg.tecAZ : 2,
  };
  const tablaAm = (typeof AMENAZAS !== "undefined" && Array.isArray(AMENAZAS) && AMENAZAS.length)
    ? AMENAZAS
    : AZ20_CARBON.map(f => ({ az: f.az, ps: f.ps, ag: f.ag, rs: f.rs, dano: f.danoMax != null ? f.danoMax : f.dano, tec: f.des, rcTurno: f.rc }));
  const valores = {};
  for (const campo of campos) {
    const fila = AZ_FRACCIONALES_CARBON.find(a => Number(a.az) === Number(fuentes[campo]))
      || tablaAm.find(a => a.az === fuentes[campo]);
    if (!fila) throw new Error(`crearEnemigoMixto: no existe la fila AZ ${fuentes[campo]} para ${campo}`);
    valores[campo] = fila[campo];
  }
  const azMedia = azEfectivo(Object.values(fuentes));
  const filaRC = tablaAm.reduce((mejor, fila) =>
    Math.abs(fila.az - azMedia) < Math.abs(mejor.az - azMedia) ? fila : mejor, tablaAm[0]);
  const pj = crearEnemigo({
    nombre: cfg.nombre || `Mixto (PS AZ${fuentes.ps}, AG AZ${fuentes.ag}, RS AZ${fuentes.rs}, daño AZ${fuentes.dano}, TEC AZ${fuentes.tec})`,
    az: cfg.az != null ? cfg.az : azMedia,
    ps: valores.ps,
    ag: valores.ag,
    rs: valores.rs,
    dano: valores.dano,
    tec: valores.tec,
    rcTurno: cfg.rcTurno != null ? cfg.rcTurno : filaRC.rcTurno,
    blindaje: cfg.blindaje || null,
    tipoDano: cfg.tipoDano || "contundente",
    aplicaEE: cfg.aplicaEE || null,
    poder: cfg.poder || 1,
    variante: cfg.variante || "basico",
  });
  pj.azFuentes = fuentes;
  pj.azEfectivo = azMedia;
  pj.azFilaRC = filaRC.az;
  return pj;
}

function blindajePorAZ(az, reglas) {
  reglas = reglas || REGLAS_DEF;
  if (az == null) return 0;
  const base = reglas.blindajeAZBase, max = reglas.blindajeAZMax;
  if (az <= 1) return base;
  if (az >= 10) return max;
  return Math.round((base + (az - 1) / 9 * (max - base)) / 5) * 5;
}

// Alias de firma: habilidades_9 usa "vulnerabilidad" y las clases declaran
// "Vulnerabilidad". La EES real es herida. "Invocación" es una etiqueta del
// Familiar, no una Marca: no se normaliza a marca (eso aplicaba Marca gratis).
// EEs canonicas 1-12 que no viven en datos.js (congelado). Erosion se
// representa aqui para que aplicarEE/tieneEE puedan procesarla.
const EE_EXTRA_CARBON = {
  erosion: { id: "erosion", nombre: "Erosi\u00f3n", attr: "VOL" },
};

// Prision (1-12): tirada acumulativa del atributo; al alcanzar la meta se
// libera y puede actuar; si falla, pierde el turno.
function aplicarPrision(foe, atr, meta, opts, log) {
  if (!foe || !foe.est) return null;
  const m = Math.max(1, Math.floor(Number(meta) || 1));
  foe.est.prision = {
    atr: atr || "FUE",
    meta: m,
    progreso: 0,
    noRompeColision: !!(opts && opts.noRompeColision),
  };
  foe.est.inmovilizado = true;
  if (log) log.push(`Prisi\u00f3n: ${foe.pj.nombre} queda atrapado (${m} \u00e9xitos de ${foe.est.prision.atr})`);
  return foe.est.prision;
}

function resolverPrisionAlInicioTurno(u, reglas, log) {
  if (!u || !u.est || !u.est.prision) return false;
  if (u.est._prisionResuelta) return !!u.est.prision;
  u.est._prisionResuelta = true;
  const p = u.est.prision;
  const pool = poolDePrision(u, p.atr);
  const tiro = tirar(pool, { tope: pool, statPlus: esStatCelestial(u, p.atr) }, reglas || REGLAS_DEF);
  p.progreso = (p.progreso || 0) + (tiro.exitos || 0);
  if (p.progreso >= p.meta) {
    u.est.prision = null;
    u.est.inmovilizado = false;
    if (log) log.push(`${u.pj.nombre} se libera de Prisi\u00f3n (${p.progreso}/${p.meta})`);
    return false;
  }
  if (log) log.push(`${u.pj.nombre} forcejea contra Prisi\u00f3n (${p.progreso}/${p.meta}): pierde el turno`);
  return true;
}

function poolDePrision(u, atr) {
  const raw = (u && u.pj && u.pj.atrs && u.pj.atrs[atr]) || 3;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : 3;
}

function normalizarEE(id) {
  if (id === "vulnerabilidad") return "herida";
  if (id === "erosi\u00f3n") return "erosion";
  return id;
}

function nombreEE(u, id) { const e = EES.find(x => x.id === normalizarEE(id)); return e ? e.nombre : id; }

function tieneEE(u, id) { return !!u.est.eeActivos[normalizarEE(id)]; }

function aplicarEE(u, id, pot, reglas, log, opts) {
  opts = opts || {};
  id = normalizarEE(id);
  // "Invocación" es una etiqueta del Familiar, no una EES jugable: no debe
  // crear contadores ni activar Marca por accidente.
  if (id === "invocacion") return false;
  const ee = EES.find(x => x.id === id) || EE_EXTRA_CARBON[id];
  if (!ee) return false;
  // Pozo Aberrante: absorbe cargas de EE destinadas a aliados vivos.
  if (reglas && reglas.modoCarbon && !opts._desdePozo && u && u.est && !u.est.pozoActivo) {
    const pozoOwner = _aliadosVivosDe(u, reglas, false).find(a => a.est && a.est.pozoActivo);
    if (pozoOwner) {
      if (log) log.push(`Pozo Aberrante: ${pozoOwner.pj.nombre} absorbe ${ee.nombre} en lugar de ${u.pj.nombre}`);
      return aplicarEE(pozoOwner, id, pot, reglas, log, Object.assign({}, opts, { _desdePozo: true }));
    }
  }
  if (!opts.ignoraInmunidad && reglas.eeInmunidadPorAtributo && (u.pj.atrs[ee.attr] || 0) > pot) {
    if (log) log.push(`EE ${ee.nombre} resistido (${ee.attr} ${u.pj.atrs[ee.attr]} > ${pot})`);
    return false;
  }
  const teniaErosion = tieneEE(u, "erosion");
  const potEf = Math.max(1, pot || 1) + (teniaErosion ? 1 : 0);
  const puntos = Math.max(1, potEf) * (reglas.eePorGolpe || 1);
  const eeUmbralU = ((u.d && u.d.eeUmbral) || reglas.eeUmbral)
    + (Number(pasivaSimDe(u, "eeUmbralExtra")) || 0);
  const cargasAntes = u.est.eeContadores[id] || 0;
  u.est.eeContadores[id] = cargasAntes + puntos;
  u.est.stats.eeAplicados++;
  // Fix Wave 3: toda carga aplicada queda auditada, incluso si no alcanza el
  // umbral de activación (la línea previa del motor solo mostraba el umbral).
  if (log && puntos > 0) {
    log.push(`[EE] ${u.pj.nombre}: +${puntos} carga(s) de ${ee.nombre} (${u.est.eeContadores[id]}/${eeUmbralU})`);
  }
  if (u.est.eeContadores[id] >= eeUmbralU) {
    if (teniaErosion) {
      const sobra = cargasAntes + puntos - eeUmbralU;
      if (sobra > 0) u.est.rdeErosion = (u.est.rdeErosion || 0) + sobra;
    }
    u.est.eeContadores[id] = 0;
    if (u.est.eeActivos[id]) {
      u.est.eeActivos[id] += (reglas.eeRearplicaExtiende || 0);
      if (log) log.push(`${u.pj.nombre} ve extendido ${ee.nombre}`);
    } else {
      u.est.eeActivos[id] = reglas.eeDuracionCiclos;
      // Regla usuario: una EE aplicada durante el PROPIO turno (Vía Crucis,
      // Crisálida...) dura hasta el final del SIGUIENTE turno propio.
      if (u.est.enTurnoActivo) {
        u.est.eeNuevosTurno = u.est.eeNuevosTurno || {};
        u.est.eeNuevosTurno[id] = true;
      }
      if (id === "aturdimiento") u.est.stats.aturdidos++;
      // 0.14 (Parálisis, Core book L9167): inmoviliza y derriba al afectado.
      // El derribo lo evita la pasiva `inmuneDerribo`.
      let extraParal = "";
      if (id === "paralisis" && reglas && reglas.modoCarbon) {
        u.est.inmovilizado = true;
        extraParal = " — inmovilizado";
        if (!(Number(pasivaSimDe(u, "inmuneDerribo")) > 0)) {
          u.est.derribado = true;
          extraParal += " y derribado";
        }
      }
      if (log) log.push(`${u.pj.nombre} sufre ${ee.nombre} (${reglas.eeDuracionCiclos} ciclo${reglas.eeDuracionCiclos > 1 ? "s" : ""})${extraParal}`);
    }
    return true;
  }
  return false;
}

// RC por daño (supuesto editable, ver REGLAS_DEF.rcPorDano). Solo cuenta el
// daño que llega a PS y no el daño verdadero (`directoPS`), para no duplicar
// la economía de Fulguración. El daño se acumula durante el ciclo y se
// acredita al inicio del siguiente turno del que lo infligió: así la tasa
// queda separada de la economía instantánea de reacciones (test-tormenta) y
// el tope por defecto es rcMax (sin cap extra): el sobrante dispara Exhalación.
function arquetipoRCDe(u, reglas) {
  let raw;
  if (reglas && reglas.arquetipoRCForzado) raw = reglas.arquetipoRCForzado;
  else if (!u || !u.pj) raw = "Duelista";
  else raw = u.pj.arquetipoRC || u.pj.arquetipo || (u.pj.clase && u.pj.clase.arquetipo) || "Duelista";
  return raw === "Estratega" ? "Especialista" : raw;
}

function acumularRCVanguardia(u, reglas) {
  if (!u || !u.est || !u.d || !u.pj || u.pj.enemigo) return 0;
  if (!reglas || !reglas.modoCarbon || reglas.arquetiposRCCarbon === false) return 0;
  if (arquetipoRCDe(u, reglas) !== "Vanguardia") return 0;
  if (u.d.rcMax != null && u.d.rcMax <= 0) return 0;
  const st = u.est.rcPorDano || (u.est.rcPorDano = { acum: 0, ganado: 0 });
  st.acum += 1;
  return 1;
}

function sintonizarEspecialista(u, tipo, reglas, log) {
  if (!u || !u.est || !u.d || !u.pj || u.pj.enemigo) return 0;
  if (!reglas || !reglas.modoCarbon || reglas.arquetiposRCCarbon === false) return 0;
  if (arquetipoRCDe(u, reglas) !== "Especialista") return 0;
  if (u.est.rc >= u.d.rcMax) return 0;
  const esAP = tipo === "ap";
  if (esAP) {
    if (!u.est.acciones || !u.est.acciones.ap) return 0;
    u.est.acciones.ap = false;
  } else {
    if (!u.est.acciones || !u.est.acciones.as) return 0;
    u.est.acciones.as = false;
  }
  const gain = esAP ? ANIMA_STATS_CONFIG.sintonizarAP : ANIMA_STATS_CONFIG.sintonizarAS;
  const antes = u.est.rc;
  u.est.rc = Math.min(u.d.rcMax, u.est.rc + gain);
  const real = u.est.rc - antes;
  if (real > 0) {
    u.est.stats.rcGanadoArquetipo = (u.est.stats.rcGanadoArquetipo || 0) + real;
    u.est.stats.sintonizaciones = (u.est.stats.sintonizaciones || 0) + 1;
    if (log) log.push(`${u.pj.nombre} Sintoniza (${esAP ? "AP" : "AS"}): +${real} RC (${u.est.rc}/${u.d.rcMax})`);
  }
  return real;
}

function acumularRCPorDano(u, res, reglas) {
  if (!u || !u.est || !u.d) return 0;
  const esCarbon = !!(reglas && reglas.modoCarbon);
  const usaArq = esCarbon && reglas.arquetiposRCCarbon !== false && u.pj && !u.pj.enemigo;
  const esDuelista = usaArq && arquetipoRCDe(u, reglas) === "Duelista";
  // Duelista (Carbono): cuenta TODO daño real a PS o AG (incluye drenajes de
  // Desvío/Rebate). El resto de arquetipos sigue contando solo PS en legacy.
  const danoRC = esDuelista ? ((Number(res.aPS) || 0) + (Number(res.aAG) || 0)) : (Number(res.aPS) || 0);
  if (!(danoRC > 0)) return 0;
  if (reglas.rcPorDanoActivo === false || !reglas.rcPorDano || reglas.rcPorDano <= 0) return 0;
  if (u.d.rcMax != null && u.d.rcMax <= 0) return 0;
  // En Carbono con los 3 arquetipos RC activos, solo el Duelista gana RC por dañar.
  if (usaArq && !esDuelista) return 0;
  const st = u.est.rcPorDano || (u.est.rcPorDano = { acum: 0, ganado: 0 });
  if (reglas.rcPorDanoModo === "por_instancia") {
    st.acum += 1;
    return 1;
  }
  st.acum += danoRC;
  return danoRC;
}

function cobrarRCPorDano(u, reglas, log) {
  if (!u || !u.est || !u.d) return 0;
  const st = u.est.rcPorDano;
  if (!st || !(st.acum > 0)) return 0;
  const usaArq = Boolean(reglas && reglas.modoCarbon && reglas.arquetiposRCCarbon !== false && u.pj && !u.pj.enemigo);
  const arq = usaArq ? arquetipoRCDe(u, reglas) : "Duelista";
  if (!usaArq && (reglas.rcPorDanoActivo === false || !reglas.rcPorDano || reglas.rcPorDano <= 0)) {
    u.est.rcPorDano = { acum: 0, ganado: 0 };
    return 0;
  }
  const paso = (usaArq && arq === "Vanguardia") ? 1 : (reglas.rcPorDano || 1);
  const regen = u.d.rcRegen != null ? u.d.rcRegen : (u.d.rcRenta || 0);
  const cap = (reglas.rcPorDanoCapExtra != null && Number.isFinite(reglas.rcPorDanoCapExtra))
    ? Math.max(0, regen + reglas.rcPorDanoCapExtra)
    : Infinity;
  let ganados = 0;
  while (st.acum >= paso && st.ganado < cap) {
    st.acum -= paso;
    st.ganado++;
    ganados++;
    const rcAntesGanar = Number(u.est.rc) || 0;
    u.est.rc = Math.min(u.d.rcMax, rcAntesGanar + 1);
    const sobranteRC = Math.max(0, rcAntesGanar + 1 - u.d.rcMax);
    if (sobranteRC > 0) _exhalacionPsiquicaCarbon(u, sobranteRC, reglas, log);
    u.est.stats.rcGanadoPorDano = (u.est.stats.rcGanadoPorDano || 0) + 1;
    u.est.stats.rcGanadoArquetipo = (u.est.stats.rcGanadoArquetipo || 0) + 1;
  }
  if (ganados && log) {
    const motivo = (usaArq && arq === "Vanguardia")
      ? "por ataques recibidos (Vanguardia)"
      : (usaArq && arq === "Duelista" ? "por daño infligido (Duelista)" : "por daño a PS");
    log.push(`${u.pj.nombre} +${ganados} RC ${motivo} (${u.est.rc}/${u.d.rcMax})`);
  }
  u.est.rcPorDano = { acum: 0, ganado: 0 };
  return ganados;
}

function normalizarTipoDanoCarbon(tipo) {
  const t = String(tipo || "").toLowerCase();
  const alias = { con: "contundente", ele: "electrico", psi: "psiquico",
    electrico: "electrico", eléctrico: "electrico", psíquico: "psiquico" };
  return alias[t] || tipo || "contundente";
}

function aplicarDano(u, valor, tipo, reglas, log, fuente, opts) {
  opts = opts || {};
  const tipoN = normalizarTipoDanoCarbon(tipo);
  // Daño "verdadero" (Tipo de daño no listado en TIPOS_DANO): directo a PS,
  // ignorando RS, blindaje y Aguante. No debe romper el lookup de tipos.
  if (tipoN === "verdadero") {
    opts = Object.assign({}, opts, { directoPS: true, ignoraRS: true, ignoraBlindaje: true });
  }
  const res = {
    valor, tipo: tipoN, trasDefensas: 0, aAG: 0, aPS: 0, caidoAntes: u.est.caido,
    // Fix Wave 3: trazabilidad del cálculo defensivo para el log de impacto.
    brutoOriginal: valor, rsAplicada: 0, blindajeAplicado: 0, escudoAbsorbido: 0,
  };
  const psAntesAplicar = u.est.ps;
  if (u.est.caido) return res;
  let v = valor;
  const carbonDano = !!(reglas && reglas.modoCarbon);
  // Sacrificio (Multiple): una copia aliada intercepta el golpe antes de que
  // llegue al aliado protegido.
  if (carbonDano && v > 0 && !opts._desdeSacrificio) {
    const rSac = _interceptarSacrificioCarbon(u, v, tipoN, reglas, log, fuente, opts);
    if (rSac) {
      rSac.sacrificadoPor = true;
      return rSac;
    }
  }
  // Caverna (Chamán): la cúpula del Familiar intercepta golpes contra el Chamán/aliados.
  if (carbonDano && !opts._desdeCaverna && !u.est.esFamiliar && v > 0) {
    const duenoCaverna = (u.est.buffs && u.est.buffs.cavernaActiva && familiarListo(u))
      ? u
      : _aliadosVivosDe(u, reglas, false).find(a => a.est && a.est.buffs && a.est.buffs.cavernaActiva && familiarListo(a));
    if (duenoCaverna && (duenoCaverna.est.familiarInmunidades || 0) > 0) {
      duenoCaverna.est.familiarInmunidades--;
      duenoCaverna.est.stats.inmunidadesUsadas = (duenoCaverna.est.stats.inmunidadesUsadas || 0) + 1;
      if (duenoCaverna.est.familiarInmunidades <= 0) {
        duenoCaverna.est.familiarActivo = false;
        delete duenoCaverna.est.buffs.cavernaActiva;
      }
      res.bruto = v; res.trasDefensas = 0; res.aAG = 0; res.aPS = 0; res.inmunizado = true;
      if (log) log.push(`Caverna de ${duenoCaverna.pj.nombre}: el Familiar absorbe el golpe (${duenoCaverna.est.familiarInmunidades} inm. restantes)`);
      return res;
    }
  }
  if (carbonDano && u.est.buffs && u.est.buffs.deusExMachina) {
    v = Math.round(v * 2);
  }
  if (carbonDano && u.est.buffs && u.est.buffs.fusionEspiritual && (u.est.buffs.fusionEspiritual.golpesMitad || 0) > 0 && v > 0) {
    v = Math.round(v / 2);
    u.est.buffs.fusionEspiritual.golpesMitad--;
    if (log) log.push(`Fusión Espiritual: daño reducido a la mitad (${v})`);
  }
  if (opts.directoPS) {
    // Daño "verdadero": no pasa por RS, blindaje ni Aguante.
    res.trasDefensas = v;
    res.brutoOriginal = v;
  } else {
    // Herida suma +20 UNA sola vez por instancia de daño. El golpe del arma y
    // sus riders on-hit (eléctrico, imbuido) forman una única instancia: el
    // bono se aplica al arma y los riders lo omiten con `sinHerida`, así que
    // arma+rider hace +20 en total y nunca +40. El daño verdadero no lleva
    // Herida porque va por la rama `directoPS`.
    if (!opts.sinHerida && tieneEE(u, "herida")) v += 20;
    const almaFuera = !!(carbonDano && u.est.almaTransmigrada);
    const rsBonus = (carbonDano ? ((u.est.buffs && u.est.buffs.polimerosRS) || 0) + ((opts.calcificacionRS) || 0) + (Number(opts.rsExtraBloqueo) || 0) + _bonoRSFenix(u, tipoN) : 0);
    const fracturadoCarbon = carbonDano && tieneEE(u, "fractura");
    const rs = (opts.ignoraRS || almaFuera || tieneEE(u, "fractura")) ? 0 : ((u.d.rsSplit[tipoN] || 0) + rsBonus);
    const blind = (opts.ignoraBlindaje || fracturadoCarbon) ? 0 : ((u.d.blindaje[tipoN] || 0) + (opts.blindajeExtra || 0));
    // Fix Wave 3: se registra el bruto real y cuánto restan RS/blindaje antes
    // de tocar el escudo temporal.
    res.brutoOriginal = v;
    res.rsAplicada = rs;
    res.blindajeAplicado = blind;
    v = Math.max(0, v - rs - blind);
    // Arremetida Imparable: destruye el escudo temporal antes de absorber.
    if (opts.rompeEscudo && (u.est.escudoTemp || 0) > 0) {
      res.escudoRoto = u.est.escudoTemp;
      u.est.stats.escudoRoto = (u.est.stats.escudoRoto || 0) + u.est.escudoTemp;
      u.est.escudoTemp = 0;
      if (log) log.push(`${u.pj.nombre}: su escudo es destruido`);
    }
    // Escudo temporal (Carbono): absorbe daño ANTES del routing AG/PS. El
    // daño verdadero (`directoPS`) y los ataques que ignoran escudos
    // (`ignoraEscudo`) lo atraviesan.
    if (!opts.ignoraEscudo && v > 0 && (u.est.escudoTemp || 0) > 0) {
      const abs = Math.min(u.est.escudoTemp, v);
      u.est.escudoTemp -= abs;
      v -= abs;
      res.absorbido = abs;
      res.absorbidoEscudo = abs;
      res.escudoAbsorbido = (res.escudoAbsorbido || 0) + abs;
      if (log) log.push(`${u.pj.nombre}: escudo absorbe ${abs} (${u.est.escudoTemp} restante)`);
    }
    res.trasDefensas = v;
  }
  // Gaslight Bueno (Psi\u00f3nico): retrasa impactos graves (>= 50 o letales).
  if (carbonDano && v > 0 && !opts._desdeSacrificio && _gaslightBuenoCarbon(u, v, reglas, log)) {
    res.diferido = true;
    res.danoDiferido = v;
    res.trasDefensas = 0;
    res.aAG = 0;
    res.aPS = 0;
    return res;
  }
  // Forma Trinaria (Multiple): retratos mueren primero; con 2+ presencias el
  // dano se limita a 60 y un golpe >= 30 destruye una presencia.
  if (carbonDano && v > 0) {
    // `_desdeSacrificio` solo evita encadenar mas interceptaciones; la copia
    // que intercepta SI debe capar el golpe y morir con >= 30.
    v = _formaTrinariaCarbon(u, v, reglas, log, fuente, opts);
  }
  // Inmunidades personales (Guardián, Futurista, Destructor): la primera
  // niega el impacto. Las del Familiar son un recurso aparte y no escudan al
  // Chamán en 1v1 (el Familiar es otra criatura); se consumen por Transfusión
  // o cuando el Familiar recibe impactos, y al llegar a 0 cae y debe
  // reinvocarse.
  if ((u.est.inmunidades || 0) > 0 && res.trasDefensas > 0) {
    const activarSantuario = () => {
      if (carbonDano && u.est.buffs && u.est.buffs.santuario) {
        if (fuente && fuente.est && !fuente.est.caido) {
          aplicarEE(fuente, "debilidad", 3, reglas, log, { ignoraInmunidad: true });
        }
        curarPS(u, 50, log, "Santuario (inmunidad)");
        if ((u.est.inmunidades || 0) <= 0) delete u.est.buffs.santuario;
      }
    };
    if (opts.destruyeInmunidad) {
      const quitar = Math.max(1, Math.min(u.est.inmunidades, Number(opts.destruyeInmunidadN) || 1));
      u.est.inmunidades -= quitar;
      u.est.stats.inmunidadesUsadas = (u.est.stats.inmunidadesUsadas || 0) + quitar;
      res.inmunidadDestruida = true;
      res.inmunidadesDestruidas = quitar;
      if (log) log.push(`${u.pj.nombre}: ${quitar} inmunidad(es) destruida(s) (${u.est.inmunidades} restantes)`);
      activarSantuario();
      _detonarPlacaCarbon(u, fuente, reglas, log);
    } else if (!opts.ignoraInmunidadDano) {
      u.est.inmunidades--;
      u.est.stats.inmunidadesUsadas = (u.est.stats.inmunidadesUsadas || 0) + 1;
      res.bruto = res.trasDefensas;
      res.trasDefensas = 0;
      res.aAG = 0;
      res.aPS = 0;
      res.inmunizado = true;
      if (log) log.push(`${u.pj.nombre}: una inmunidad consume el impacto (${u.est.inmunidades} restantes)`);
      activarSantuario();
      _detonarPlacaCarbon(u, fuente, reglas, log);
      sincronizarFamiliar(u);
      return res;
    }
  }
  const metaTipo = TIPOS_DANO[tipoN] || {};
  const agFirst = !opts.directoPS && metaTipo.agPrimero && !tieneEE(u, "fractura");
  const ultimatumActivo = !!(carbonDano && u.est.buffs && u.est.buffs.ultimatum && !u.est.expuesto && u.est.ag > 0);
  if (opts.directoPS) {
    u.est.ps -= v;
    res.aPS = v;
  } else if (!agFirst && ultimatumActivo) {
    // Ultimátum (Destructor): hasta quedar expuesto, el daño destinado a PS
    // golpea al AG al 50% y no daña PS.
    const aAG = Math.min(u.est.ag, Math.round(v * 0.5));
    u.est.ag -= aAG;
    res.aAG = aAG;
    if (u.est.ag <= 0) {
      u.est.ag = 0;
      delete u.est.buffs.ultimatum;
      if (!u.est.expuesto) {
        u.est.expuesto = true;
        u.est.stats.exposiciones++;
        res.exposicion = true;
        if (log) log.push(`${u.pj.nombre} queda Expuesto (fin de Ultimátum)`);
      }
    }
  } else if (agFirst) {
    const aAG = Math.min(u.est.ag, v);
    u.est.ag -= aAG;
    let resta = v - aAG;
    if (u.est.ag <= 0) {
      u.est.ag = 0;
      if (u.est.buffs && u.est.buffs.ultimatum) delete u.est.buffs.ultimatum;
      if (!u.est.expuesto) {
        u.est.expuesto = true;
        u.est.stats.exposiciones++;
        res.exposicion = true;
        if (log) log.push(`${u.pj.nombre} queda Expuesto`);
      }
    }
    if (resta > 0) { u.est.ps -= resta; res.aPS = resta; }
    res.aAG = aAG;
  } else {
    u.est.ps -= v;
    res.aPS = v;
  }
  // Combustion Pura (Fenix, Postura Azul): inmune a perder PS hasta su
  // siguiente turno; el dano a AG sigue aplicandose.
  if (carbonDano && u.est.buffs && u.est.buffs.combustionPuraAzul && u.est.ps < psAntesAplicar) {
    const perdidoPS = psAntesAplicar - u.est.ps;
    u.est.ps = psAntesAplicar;
    res.aPS = Math.max(0, (res.aPS || 0) - perdidoPS);
    res.inmunePSCombustionPura = true;
    if (log) log.push(`${u.pj.nombre}: Combustion Pura (Azul) evita perder PS`);
  }
  u.est.stats.danoRecibido += res.aAG + res.aPS;
  const _netoAplicado = (res.aAG || 0) + (res.aPS || 0);
  if (carbonDano && _netoAplicado > 0 && !(opts && opts._desdeGaslightMalo)) {
    u.est.ultimoDanoRecibido = _netoAplicado;
    u.est.ultimoTipoDano = tipo;
  }
  // Trance (Psi\u00f3nico): cualquier dano rompe el estado.
  if (carbonDano && u.est.buffs && u.est.buffs.trance && ((res.aAG || 0) + (res.aPS || 0)) > 0) {
    delete u.est.buffs.trance;
    if (log) log.push(`Trance de ${u.pj.nombre} se rompe al recibir dano`);
  }
  // Canon 1-12: Prisi\u00f3n se rompe al recibir da\u00f1o (salvo choque de
  // colisi\u00f3n marcado con noRompeColision).
  if (u.est.prision && ((res.aAG || 0) + (res.aPS || 0)) > 0
    && !(opts && opts.esColision && u.est.prision.noRompeColision)) {
    u.est.prision = null;
    u.est.inmovilizado = false;
    if (log) log.push(`${u.pj.nombre} se libera de Prisi\u00f3n al recibir da\u00f1o`);
  }
  if (u.est.ps <= 0) {
    if (!u.est.moribundo) {
      u.est.moribundo = true;
      res.moribundo = true;
      u.est.ag = 0;
      if (!u.est.expuesto) {
        u.est.expuesto = true;
        u.est.stats.exposiciones++;
        res.exposicion = true;
      }
      if (log) log.push(`${u.pj.nombre} queda Moribundo`);
    }
    const umbral = Math.max(1, u.d.umbral || 1);
    if (u.est.ps <= -umbral * reglas.umbralMuerteMult) {
      u.est.caido = true; u.est.muerto = true; u.est.ag = 0;
      res.caido = true; res.muerto = true;
      if (log) log.push(`${u.pj.nombre} muere`);
    } else if (u.est.ps <= -umbral * reglas.umbralKOMult) {
      u.est.caido = true; u.est.ag = 0;
      res.caido = true;
      if (log) log.push(`${u.pj.nombre} cae (KO)`);
    }
  }
  // Fixes Futurista (Classes 0.14): caer o quedar moribundo desactiva las
  // piezas persistentes y cancela la Marca Orbital pendiente.
  if (u.est.caido || u.est.moribundo) _limpiarEstadoCaido(u);
  // Fix 10: Almud. Cuando una criatura cae por debajo de 1 PS, el Segador
  // (atacante o víctima con el rasgo) genera un Alma Brotada.
  if (u.est.ps <= 0 && !u.est._almaGenerada) {
    u.est._almaGenerada = true;
    if (fuente) ganarAlmaSiAlmud(fuente, log);
    if (u !== fuente) ganarAlmaSiAlmud(u, log);
  }
  // Necrópolis del Segador: sobrevive una vez a un daño letal con 1 PS.
  // El Familiar comparte el bloque de estadísticas, pero no los rasgos del
  // Chamán: no puede activar Necrópolis.
  // Calamidad (Aberrante): 1/combate auto-activación al caer <= 0 PS.
  if (carbonDano && u.est.ps <= 0 && !u.est.esFamiliar && !u.est.calamidadUsada && !u.est._enCalamidad
    && habilidadDe(u, "calamidad")) {
    u.est._enCalamidad = true;
    try {
      const hCal = habilidadDe(u, "calamidad");
      const rcDisp = u.est.rc || 0;
      const rcPago = Math.min(6, rcDisp);
      const rcFalt = Math.max(0, 6 - rcPago);
      if (rcPago > 0) gastarRC(u, rcPago, log, hCal.nombre + " (auto)");
      const psGan = Math.max(25, 300 - 25 * rcFalt);
      u.est.calamidadUsada = true;
      u.est.calamidadActiva = true;
      u.d.psMax += psGan;
      u.d.agMax += 50;
      u.est.ps = psGan;
      u.est.ag = Math.min(u.d.agMax, (u.est.ag || 0) + 50 + 3 * (u.d.recup || 20));
      u.est.expuesto = false;
      u.est.moribundo = false;
      u.est.muerto = false;
      u.est.caido = false;
      res.moribundo = false; res.muerto = false; res.caido = false;
      res.calamidad = true;
      u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
      u.est.stats.reacciones = (u.est.stats.reacciones || 0) + 1;
      if (log) log.push(`${u.pj.nombre} desata Calamidad al caer: +${psGan} PS, +50 AG máx (+3 recups)`);
    } finally {
      u.est._enCalamidad = false;
    }
  }
  // Resurgir de la Ceniza (Fenix): auto-levantarse al caer. Cuesta 3 RC por
  // cada uso previo; el primero es gratuito.
  if (carbonDano && u.est.ps <= 0 && !u.est.esFamiliar && !u.est._enResurgir
    && habilidadDe(u, "resurgir_de_la_ceniza")) {
    const usosRes = Math.max(0, Number(u.est.resurgirUsos) || 0);
    const costeRes = usosRes * 3;
    if ((u.est.rc || 0) >= costeRes) {
      u.est._enResurgir = true;
      try {
        if (costeRes > 0) gastarRC(u, costeRes, log, "Resurgir de la Ceniza");
        u.est.resurgirUsos = usosRes + 1;
        u.est.ps = Math.max(1, Math.min(u.d.psMax, 200));
        u.est.ag = Math.min(u.d.agMax, Math.max(0, u.est.ag || 0) + 50);
        u.est.moribundo = false;
        u.est.caido = false;
        u.est.muerto = false;
        u.est.expuesto = false;
        res.moribundo = false;
        res.caido = false;
        res.muerto = false;
        res.resurgir = true;
        if (log) log.push(`${u.pj.nombre} resurge de la ceniza (${u.est.ps} PS, ${u.est.ag} AG; ${costeRes} RC)`);
      } finally {
        u.est._enResurgir = false;
      }
    }
  }
  if (u.est.ps <= 0 && !u.est.esFamiliar && !u.est.necropolisUsada && pasivaSimDe(u, "necropolis")) {
    u.est.necropolisUsada = true;
    u.est.ps = 1;
    u.est.moribundo = false;
    u.est.muerto = false;
    u.est.caido = false;
    res.moribundo = false;
    res.muerto = false;
    res.caido = false;
    res.necropolis = true;
    if (log) log.push(`${u.pj.nombre} sobrevive por Necrópolis (1 PS)`);
  }
  // Reacciones al caer/morir una criatura: Depredación (Aberrante) y Nigromancia (Segador).
  if (carbonDano && (res.caido || res.muerto) && !opts._enReaccionMuerte) {
    // Depredaci\u00f3n (1-12): la muerte de un enemigo dentro del Pozo crea una
    // emanaci\u00f3n de Debilidad 1 (Circular 1) sobre otro enemigo en pie.
    if (fuente && fuente.est && fuente.est.pozoActivo && habilidadDe(fuente, "depredacion")) {
      const eman = _enemigosVivosDe(fuente, u, reglas).filter(e => e !== u);
      if (eman.length) {
        aplicarEE(eman[0], "debilidad", 1, reglas, log);
        if (log) log.push(`Depredaci\u00f3n: emanaci\u00f3n de Debilidad 1 sobre ${eman[0].pj.nombre}`);
      }
    }
    if (fuente && fuente.est && !fuente.est.caido && !fuente.est.expuesto && !fuente.est._enDepredacion) {
      const hDep = habilidadDe(fuente, "depredacion");
      const cDep = _rcEfectivoCarbon(fuente, rcDeCoste(hDep));
      if (hDep && fuente.est.rc >= cDep && fuente.est.ps < fuente.d.psMax * 0.9) {
        const pick = _elegirReaccionCarbon(fuente, u, [hDep], "al_matar", reglas, log);
        if (pick) {
          fuente.est._enDepredacion = true;
          try {
            gastarRC(fuente, cDep, log, hDep.nombre + " (reacción)");
            const tDep = tirar(statTECDe(fuente), {}, reglas);
            const cura = Math.max(10, (tDep.exitos || 1) * 10);
            curarPS(fuente, cura, log, hDep.nombre + " (reacción)");
            fuente.est.stats.habilidadesUsadas = (fuente.est.stats.habilidadesUsadas || 0) + 1;
            fuente.est.stats.reacciones = (fuente.est.stats.reacciones || 0) + 1;
          } finally {
            fuente.est._enDepredacion = false;
          }
        }
      }
    }
    // Nigromancia: cualquier aliado vivo de la víctima (o el atacante) con Nigromancia levanta al caído con 1 AG.
    const candidatosNigro = [];
    for (const cand of _aliadosVivosDe(u, reglas, false)) {
      if (cand && cand.est && !cand.est.caido && !cand.est.expuesto && !cand.est._enNigromancia) {
        const hNig = habilidadDe(cand, "nigromancia");
        if (hNig && ((cand.est.almas || 0) >= 3 || cand.est.rc >= _rcEfectivoCarbon(cand, 3))) {
          candidatosNigro.push({ u: cand, h: hNig });
        }
      }
    }
    if (candidatosNigro.length && !u.est._levantadoNigromancia) {
      const { u: seg, h: hNig } = candidatosNigro[0];
      const pick = _elegirReaccionCarbon(seg, u, [hNig], "al_caer_aliado", reglas, log);
      if (pick) {
        seg.est._enNigromancia = true;
        try {
          if ((seg.est.almas || 0) >= 3) seg.est.almas -= 3;
          else gastarRC(seg, _rcEfectivoCarbon(seg, 3), log, hNig.nombre + " (reacción)");
          u.est._levantadoNigromancia = true;
          u.est.caido = false; u.est.muerto = false; u.est.moribundo = false;
          u.est.ps = 1; u.est.ag = 1; u.est.expuesto = false;
          res.caido = false; res.muerto = false; res.moribundo = false;
          seg.est.stats.habilidadesUsadas = (seg.est.stats.habilidadesUsadas || 0) + 1;
          seg.est.stats.reacciones = (seg.est.stats.reacciones || 0) + 1;
          if (log) log.push(`Nigromancia de ${seg.pj.nombre}: levanta a ${u.pj.nombre} con 1 AG`);
        } finally {
          seg.est._enNigromancia = false;
        }
      }
    }
  }
  // Ira acumulada (Classes 0.14): +1 carga solo al RECIBIR un impacto con daño.
  if (res.aAG + res.aPS > 0) {
    // Ascuas (Fenix): cada golpe con dano recibido genera 1 Ascua (max 9).
    if (pasivaSimDe(u, "ascuasAlRecibir") > 0) {
      u.est.ascuas = Math.min(9, (u.est.ascuas || 0) + 1);
    }
    // Lena (Fenix): +10 RS fisicos por dano fisico recibido, tope +60.
    if (pasivaSimDe(u, "lenaRS") > 0 && TIPOS_FISICOS_CARBON.indexOf(tipoN) >= 0) {
      const topeLena = Number(pasivaSimDe(u, "lenaMax")) || 60;
      const pasoLena = Number(pasivaSimDe(u, "lenaRS")) || 10;
      u.est.lenaRS = Math.min(topeLena, (u.est.lenaRS || 0) + pasoLena);
    }
    // Escultura (Arquitecto): pierde 1 inmunidad al ser golpeada.
    if (u.est.escultura && (u.est.escultura.inmunidades || 0) > 0) {
      u.est.escultura.inmunidades--;
    }
    ganarIraImpacto(u);
  }
  // Trigger Carbono: reacción al quedar Expuesto por AG 0. Solo se dispara
  // en la transición (res.exposicion) y con una fuente combatiente viva.
  if (res.exposicion && !opts._enTriggerExpuesto
    && fuente && fuente.est && !fuente.est.caido && !u.est._enTriggerExpuesto) {
    u.est._enTriggerExpuesto = true;
    try {
      dispararTrigger(u, fuente, "al_quedar_expuesto",
        { dano: res, opts: { _enTriggerExpuesto: true } }, reglas, log);
    } finally {
      u.est._enTriggerExpuesto = false;
    }
  }
  if (u.est.buffs && u.est.buffs.hipercarga && !res.caido && (res.aAG + res.aPS) > 0) {
    u.est.ag = 0;
    u.est.expuesto = true;
    u.est.stats.exposiciones++;
    aplicarEE(u, "herida", 6, reglas, log);
    delete u.est.buffs.hipercarga;
    delete u.est.buffs.aguanteGratis;
    res.expuestoPorHipercarga = true;
    if (log) log.push(`${u.pj.nombre} sufre el castigo de Hipercarga: AG 0, Expuesto y Vulnerabilidad 6`);
  }
  // RC por daño: solo ataques (no daño verdadero) y solo si hay fuente.
  if (!opts.directoPS && fuente) acumularRCPorDano(fuente, res, reglas);
  // Fix 6: reflejar el daño del Familiar en su propia reserva PS/AG.
  sincronizarFamiliar(u);
  return res;
}

function unidadVuelaCarbon(def) {
  if (!def || !def.est) return false;
  return !!def.est.vuelo
    || !!(def.pj && def.pj.vuelo)
    || !!(def.est.buffs && def.est.buffs.vuelo)
    || Number(pasivaSimDe(def, "vuelo")) > 0;
}

function opcionesDefensa(def, opts, reglas) {
  const pj = def.pj;
  const esc = escudoDePJ(pj);
  const peso = esc ? esc.peso : 0;
  const invocada = !!(opts.areaInvocada || opts.invocada);
  const area = !!opts.area || invocada;
  const distancia = (opts.distancia || 0) > 0 || !!opts.proyectil;
  const carbono = !!(reglas && reglas.modoCarbon);
  const vuela = unidadVuelaCarbon(def);
  const op = [];

  const puedeEsquivar = !tieneEE(def, "paralisis") && !(def.est && def.est.agarrado);

  if (carbono) {
    // Canon 0.14 (Carbono): matriz exacta de defensas.
    // · Hechizos: tirada específica (resistir) + esquiva opcional; nunca
    //   rebatir/bloquear/desviar y no les importa la retaguardia.
    // · Esquivar funciona SIEMPRE (CAC, distancia, área, zonal): solo la
    //   Parálisis o estar Agarrado lo impiden.
    // · Rebatir funciona contra todo lo que no sea hechizo.
    // · Desviar SOLO contra CAC.
    // · Bloquear: CAC siempre; rango/proyectil exige escudo ligero o
    //   superior; área exige escudo mediano o superior (o volar, si es
    //   invocada).
    // Trance (Psi\u00f3nico): solo puede defenderse con Interferencia Neural (-1 RC => 0 RC en Trance).
    const costeInterf = (def.est.buffs && def.est.buffs.trance) ? 0 : 1;
    if (def.est.buffs && def.est.buffs.trance) {
      if (habilidadDe(def, "interferencia_neural") && (def.est.rc || 0) >= costeInterf) {
        return [{ modo: "desviar", pool: pj.atrs.MEN || 0, interferencia: true, costeRC: costeInterf }];
      }
      return [];
    }
    // Movimiento Ar\u00e1cnido (Tejedor): esquivar con FUE (1 RC) si mejora el pool.
    const esquivaFUE = !!habilidadDe(def, "movimiento_aracnido")
      && (def.est.rc || 0) >= 1
      && (pj.atrs.FUE || 0) > (pj.atrs.AGI || 0);
    const opEsquiva = () => (esquivaFUE
      ? { modo: "esquivar", pool: pj.atrs.FUE || 0, costeRC: 1, esquivaFUE: true }
      : { modo: "esquivar", pool: pj.atrs.AGI || 0 });
    // Interferencia Neural (Psi\u00f3nico): desv\u00edo MEN de reacci\u00f3n (1 RC; 0 en Trance).
    const opInterferencia = () => ((habilidadDe(def, "interferencia_neural") && (def.est.rc || 0) >= costeInterf)
      ? [{ modo: "desviar", pool: pj.atrs.MEN || 0, interferencia: true, costeRC: costeInterf }]
      : []);
    if (opts.esHechizo) {
      if (puedeEsquivar && !opts.hechizoSinEsquiva) {
        op.push(opEsquiva());
      }
      op.push({ modo: "resistir", pool: pj.atrs[opts.hechizoAtr || "VOL"] || pj.atrs.CON || 0 });
      op.push(...opInterferencia());
      return op;
    }
    if (puedeEsquivar) op.push(opEsquiva());
    op.push(...opInterferencia());
    if (opts.zonal) {
      // Zonal: Bloqueo/Rebate reducen los éxitos compartidos.
      op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
      op.push({ modo: "rebatir", pool: pj.atrs.CON || 0 });
      return op;
    }
    if (area && invocada) {
      // Área invocada: solo un volador puede bloquear; Rebate siempre.
      if (vuela) op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
      op.push({ modo: "rebatir", pool: pj.atrs.CON || 0 });
      return op;
    }
    if (distancia) {
      // Rango/proyectil: bloqueo SOLO con escudo ligero o superior que
      // declare bloqueo de proyectiles (los enemigos no llevan escudo).
      if (peso >= Math.max(1, reglas.escudoBloqueaProyectilesPeso || 1)
        && esc && esc.bloqueaProyectiles !== false) {
        op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
      }
      op.push({ modo: "rebatir", pool: pj.atrs.CON || 0 });
      // Sentido Ar\u00e1cnido (Tejedor): el Contraataque tambien funciona contra
      // ataques a distancia.
      if (reglas.permitirContraataque && !opts.esContraataque
        && !area && pasivaSimDe(def, "sentidoAracnido") > 0) {
        const costeCS = (reglas.costeContraataque || 40) * multCosteAturdCarbon(def, reglas);
        if ((def.est.ag || 0) >= costeCS) {
          op.push({ modo: "contraataque", pool: statTECDe(def), costeAG: costeCS });
        }
      }
    } else if (area) {
      // Área: bloqueo SOLO con escudo mediano o superior.
      if (peso >= Math.max(3, reglas.escudoBloqueaAreasPeso || 3)
        && esc && esc.bloqueaAreas !== false) {
        op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
      }
      op.push({ modo: "rebatir", pool: pj.atrs.CON || 0 });
    } else {
      // CAC: bloqueo siempre; desviar SOLO contra CAC.
      op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
      op.push({ modo: "rebatir", pool: pj.atrs.CON || 0 });
      op.push({ modo: "desviar", pool: statTECDe(def) });
      // Contraataque independiente (0.14): reacción CAC que compite ataque
      // contra ataque. NUNCA se combina con Desvío/Bloqueo. Cuesta 40 AG.
      if (reglas.permitirContraataque && !opts.esContraataque
        && !distancia && !area && !opts.esHechizo) {
        const costeC = (reglas.costeContraataque || 40) * multCosteAturdCarbon(def, reglas);
        if ((def.est.ag || 0) >= costeC) {
          op.push({ modo: "contraataque", pool: statTECDe(def), costeAG: costeC });
        }
      }
    }
    return op;
  }

  // Esquivar: AGI. Contra áreas invocadas solo un volador puede esquivar
  // (el resto no tiene casilla de salida). Contra proyectiles sí se esquiva.
  if (!area && puedeEsquivar) {
    op.push({ modo: "esquivar", pool: pj.atrs.AGI || 0 });
  }

  if (opts.esHechizo) {
    // Resistir/Rebate es general: CON contra hechizos y ataques físicos.
    op.push({ modo: "resistir", pool: pj.atrs.CON || 0 });
    return op;
  }

  if (area && invocada) {
    // Áreas invocadas (spec usuario): Bloqueo solo para voladores; Rebate
    // (CON) siempre. Ni desvío ni esquiva terrestre.
    if (vuela) op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
    op.push({ modo: "rebatir", pool: pj.atrs.CON || 0 });
    return op;
  }

  // Legacy intacto: abanico histórico sin rebatir.
  const permiteDesvio = !area && (!distancia || opts.permiteDesvio
    || !!(def.est && def.est.buffs && def.est.buffs.deflectaProyectiles));
  if (permiteDesvio) op.push({ modo: "desviar", pool: statTECDe(def) });
  const pesoReq = area ? reglas.escudoBloqueaAreasPeso : (distancia ? reglas.escudoBloqueaProyectilesPeso : 0);
  if (peso >= pesoReq) op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
  return op;
}

function elegirDefensa(def, opts, reglas) {
  // 0.14: en Carbono el aturdido puede defenderse pagando el doble de AG
  // (el coste se aplica en `resolverAtaque`).
  if (!(reglas && reglas.modoCarbon) && tieneEE(def, "aturdimiento")) return { modo: "sin", pool: 0 };
  // Port PPO: si el PJ Carbono tiene inmunidades suficientes (>=2) o AG baja con inmunidad,
  // deja que la inmunidad absorba el golpe por 0 AG en vez de gastar AG innecesario.
  if (reglas && reglas.modoCarbon && def && def.pj && !def.pj.enemigo
    && !(opts && opts.destruyeInmunidad)
    && ((def.est.inmunidades || 0) >= 2
      || ((def.est.inmunidades || 0) >= 1 && def.est.ag <= (reglas.agPorDefensa || 20) + 15))) {
    return { modo: "sin", pool: 0 };
  }
  const op = opcionesDefensa(def, opts, reglas);
  if (!op.length) return { modo: "sin", pool: 0 };
  const carbon = !!(reglas && reglas.modoCarbon);
  const optContra = carbon ? op.find(o => o.modo === "contraataque") : null;
  if (optContra) {
    // EV heurístico: contraatacar compite con Desviar/Bloquear/Esquivar.
    // Solo con AG holgado (reacción + 20), TEC solvente y PS sano; si el pool
    // efectivo (TEC −2) no es claramente peor, merece la pena.
    const penalReac = Math.max(0, Number(reglas.penalizacionAS != null ? reglas.penalizacionAS : 2));
    const tec = statTECDe(def);
    const agComodo = (def.est.ag || 0) >= (optContra.costeAG || 0) + 20;
    const psSano = def.est.ps > def.d.psMax * 0.35;
    if (agComodo && tec >= 4 && psSano) {
      const poolContra = Math.max(1, (optContra.pool || 0) - penalReac);
      const mejorOtro = op
        .filter(o => o.modo !== "contraataque")
        .sort((a, b) => (b.pool || 0) - (a.pool || 0))[0];
      const poolOtro = mejorOtro ? Math.max(1, (mejorOtro.pool || 0) - penalReac) : 0;
      if (poolContra >= poolOtro - 1) return optContra;
    }
  }
  const opSinContra = op.filter(o => o.modo !== "contraataque");
  if (!opSinContra.length) return { modo: "sin", pool: 0 };
  opSinContra.sort((a, b) => b.pool - a.pool);
  return opSinContra[0];
}

function defensaForzada(def, modo, opts, reglas) {
  if (!modo || modo === "sin" || modo === "ninguna" || modo === "pasiva") return { modo: "sin", pool: 0 };
  if (!(reglas && reglas.modoCarbon) && tieneEE(def, "aturdimiento")) return { modo: "sin", pool: 0, motivo: "aturdido" };
  const alias = { resistir: "rebatir", rebate: "rebatir", "rebatir": "rebatir" }[modo] || modo;
  const op = opcionesDefensa(def, opts, reglas).find(o => o.modo === alias || o.modo === modo);
  if (op) return op;
  // Carbono (spec usuario): el Contraataque FORZADO puede jugarse aunque el AG
  // no alcance para los 40 AG completos, siempre que quede algo de AG y el
  // defensor no esté Expuesto. La reacción sufre −1 éxito y paga todo el AG.
  // La IA/heurística sigue exigiendo el coste completo en `opcionesDefensa`.
  if (alias === "contraataque" && reglas && reglas.modoCarbon && reglas.permitirContraataque
    && !opts.esContraataque && !opts.esHechizo && !opts.area && !opts.proyectil
    && !((opts.distancia || 0) > 0) && def.est.ag > 0 && !def.est.expuesto) {
    const costeC = (reglas.costeContraataque || 40) * multCosteAturdCarbon(def, reglas);
    return { modo: "contraataque", pool: statTECDe(def), costeAG: costeC };
  }
  return { modo: "sin", pool: 0, motivo: "no disponible" };
}

function choqueFUE(a, b, reglas, log) {
  // Fuerza Colosal (Destructor) solo potencia tiradas de FUE: se consume aquí
  // y se suma a TODAS las tiradas del choque (una sola vez).
  const fcA = (a && a.est && a.est.buffs && a.est.buffs.fuerzaColosal > 0) ? a.est.buffs.fuerzaColosal : 0;
  const fcB = (b && b.est && b.est.buffs && b.est.buffs.fuerzaColosal > 0) ? b.est.buffs.fuerzaColosal : 0;
  if (fcA > 0) { delete a.est.buffs.fuerzaColosal; if (log) log.push(`Fuerza Colosal (Choque de FUE): +${fcA} éxitos garantizados`); }
  if (fcB > 0) { delete b.est.buffs.fuerzaColosal; if (log) log.push(`Fuerza Colosal (Choque de FUE): +${fcB} éxitos garantizados`); }
  for (let i = 0; i < 10; i++) {
    const ta = tirar(a.pj.atrs.FUE || 0, { statPlus: esStatCelestial(a, "FUE") }, reglas);
    const tb = tirar(b.pj.atrs.FUE || 0, { statPlus: esStatCelestial(b, "FUE") }, reglas);
    ta.exitos += fcA;
    tb.exitos += fcB;
    if (ta.exitos !== tb.exitos) {
      const ganador = ta.exitos > tb.exitos ? a : b;
      const perdedor = ta.exitos > tb.exitos ? b : a;
      if (!pasivaSimDe(perdedor, "inmuneDerribo")) {
        perdedor.est.derribado = true;
        if (log) log.push(`Choque de FUE: ${perdedor.pj.nombre} es derribado`);
      } else if (log) {
        log.push(`Choque de FUE: ${perdedor.pj.nombre} es inmune a ser derribado`);
      }
      return { ganador, perdedor };
    }
  }
  if (log) log.push("Choque de FUE sin desempate (nadie derribado)");
  return { ganador: null, perdedor: null };
}

// ── Maniobras completas: agarre, lanzamiento, recibo y choque ────────
// Agarre (AP/AS): TEC del atacante contra la mejor reacción física del
// defensor (FUE o AGI). Los hitos de ventaja quedan como "hitos de agarre";
// mientras dure, el objetivo está inmovilizado.
function agarreCarbon(atk, def, reglas, log, opts) {
  opts = opts || {};
  if (!atk || !atk.est || !def || !def.est || atk.est.caido || def.est.caido) return null;
  if (def.est.agarrado) return { agarrado: true, hitos: def.est.agarreHitos || 1, yaAgarrado: true };
  const atrDef = Math.max(def.pj.atrs.FUE || 0, def.pj.atrs.AGI || 0);
  const ta = tirar(statTECDe(atk), {
    ventaja: opts.ventajaAtk || 0, tope: statTECDe(atk),
  }, reglas);
  const td = tirar(atrDef, {
    ventaja: opts.ventajaDef || 0, desventaja: opts.desventajaDef || 0, tope: atrDef,
    statPlus: esStatCelestial(def, "FUE") || esStatCelestial(def, "AGI"),
  }, reglas);
  const gana = ta.exitos > td.exitos
    || (ta.exitos === td.exitos && ta.seises > td.seises);
  if (!gana) {
    if (log) log.push(`Agarre fallido: ${def.pj.nombre} resiste (${td.exitos} vs ${ta.exitos})`);
    return { agarrado: false, ataque: ta, defensa: td };
  }
  const hitos = Math.max(1, ta.exitos - (reglas.defensaParcialResta ? td.exitos : 0));
  def.est.agarrado = true;
  def.est.agarradoPor = atk;
  def.est.agarreHitos = hitos;
  def.est.inmovilizado = true;
  def.est.movUsado = Math.max(def.est.movUsado || 0, 999);
  if (log) log.push(`Agarre: ${atk.pj.nombre} atrapa a ${def.pj.nombre} (${hitos} hitos)`);
  return { agarrado: true, hitos, ataque: ta, defensa: td };
}

function escaparAgarreCarbon(def, reglas, log) {
  if (!def || !def.est || !def.est.agarrado) return false;
  const atk = def.est.agarradoPor;
  const atr = Math.max(def.pj.atrs.FUE || 0, def.pj.atrs.AGI || 0);
  const atrAtk = atk && atk.pj
    ? Math.max(atk.pj.atrs.FUE || 0, atk.pj.atrs.AGI || 0) : 0;
  const td = tirar(atr, { tope: atr, statPlus: esStatCelestial(def, "FUE") || esStatCelestial(def, "AGI") }, reglas);
  const ta = tirar(atrAtk, { tope: atrAtk, statPlus: esStatCelestial(atk, "FUE") || esStatCelestial(atk, "AGI") }, reglas);
  if (td.exitos > ta.exitos || (td.exitos === ta.exitos && td.seises > ta.seises)) {
    def.est.agarrado = false;
    def.est.agarradoPor = null;
    def.est.agarreHitos = 0;
    def.est.inmovilizado = false;
    def.est.movUsado = 0;
    if (log) log.push(`${def.pj.nombre} escapa del agarre`);
    return true;
  }
  if (log) log.push(`${def.pj.nombre} no logra escapar del agarre`);
  return false;
}

function retrocederCarbon(def, desde, casillas, reglas, log) {
  if (!def || !def.est || !def.est.pos) return 0;
  const n = Math.max(0, Math.floor(Number(casillas) || 0));
  if (!n) return 0;
  const rejilla = def.est.rejilla;
  const origen = desde && desde.est && desde.est.pos ? desde.est.pos : def.est.pos;
  const dx = Math.sign(def.est.pos.x - origen.x);
  const dy = Math.sign(def.est.pos.y - origen.y);
  let movidos = 0;
  for (let i = 0; i < n; i++) {
    const cand = { x: def.est.pos.x + dx, y: def.est.pos.y + dy };
    if (rejilla && (!isFinite(costeCasillaCarbon(rejilla, cand))
      || casillaOcupadaCarbon(rejilla, cand, def))) {
      if (log) log.push(`${def.pj.nombre} impacta contra un obstáculo`);
      break;
    }
    def.est.pos = cand;
    movidos++;
  }
  if (movidos) {
    def.est.retroceso = (def.est.retroceso || 0) + movidos;
    if (log) log.push(`${def.pj.nombre} retrocede ${movidos} casilla(s)`);
  }
  return movidos;
}

// Lanzamiento: solo contra un objetivo agarrado. Daño contundente = 10 por
// hito de agarre restante; Retroceso = hitos/2. Después el agarre termina y
// el objetivo queda derribado.
function lanzamientoCarbon(atk, def, reglas, log) {
  if (!atk || !def || !def.est || !def.est.agarrado) return null;
  if (def.est.agarradoPor && def.est.agarradoPor !== atk) return null;
  const hitos = Math.max(1, def.est.agarreHitos || 1);
  const casillas = Math.max(1, Math.floor(hitos / 2));
  const dano = hitos * 10;
  const r = aplicarDano(def, dano, "contundente", reglas, log, atk, {});
  retrocederCarbon(def, atk, casillas, reglas, log);
  def.est.agarrado = false;
  def.est.agarradoPor = null;
  def.est.agarreHitos = 0;
  def.est.inmovilizado = false;
  def.est.movUsado = 0;
  def.est.derribado = true;
  if (log) log.push(`Lanzamiento: ${dano} contundente + Retroceso ${casillas}`);
  return {
    lanzamiento: true, hitos, dano, retroceso: casillas,
    aAG: r.aAG, aPS: r.aPS, derribado: true,
  };
}

// Recibo: detener/atrapar un proyectil con TEC. Un éxito anula el ataque y
// marca `recibido`; no devuelve daño automáticamente.
function reciboCarbon(def, atk, opts, reglas, log) {
  opts = opts || {};
  if (!def || !def.est) return null;
  const pool = statTECDe(def);
  const tiro = tirar(pool, {
    ventaja: opts.ventajaDef || 0, desventaja: opts.desventajaDef || 0, tope: pool,
  }, reglas);
  const exitosAtk = opts.exitosAtacante != null ? opts.exitosAtacante
    : (opts.tiroAtacante ? opts.tiroAtacante.exitos : 0);
  const recibe = tiro.exitos > exitosAtk
    || (tiro.exitos === exitosAtk && tiro.seises > (opts.seisesAtacante || 0));
  if (recibe) {
    def.est.recibido = true;
    if (log) log.push(`Recibo: ${def.pj.nombre} detiene el proyectil (${tiro.exitos} vs ${exitosAtk})`);
  } else if (log) {
    log.push(`Recibo fallido: ${def.pj.nombre} no detiene el proyectil`);
  }
  return { recibido: recibe, ataqueAnulado: recibe, tiro, exitosAtacante: exitosAtk };
}

// Recibir una carga: prepara la reacción (bloqueo/rebate) y devuelve el
// bono de ventaja defensiva por recibir con los pies firmes.
function recibirCargaCarbon(def, atk, reglas, log) {
  if (!def || !def.est) return null;
  def.est.recibiendoCarga = true;
  def.est.ventajaDef = (def.est.ventajaDef || 0) + 1;
  if (log) log.push(`${def.pj.nombre} recibe la carga: +1 ventaja defensiva`);
  return { recibiendoCarga: true, ventajaDef: 1 };
}

// Choque completo: oposición de FUE; el perdedor cae y recibe daño
// contundente por la diferencia de éxitos (10 por éxito).
// Alias en infinitivo, por comodidad de la API de tests.
function agarrarCarbon(atk, def, reglas, log, opts) { return agarreCarbon(atk, def, reglas, log, opts); }
function forcejeoCarbon(def, reglas, log) { return escaparAgarreCarbon(def, reglas, log); }
function resistirCarbon(def, atk, opts, reglas, log) { return reciboCarbon(def, atk, opts, reglas, log); }
function rebatirCarbon(def, atk, opts, reglas, log) { return reciboCarbon(def, atk, opts, reglas, log); }
function recibirCargaCarbonAlias(def, atk, reglas, log) { return recibirCargaCarbon(def, atk, reglas, log); }
function reciboCargaCarbon(def, atk, reglas, log) { return recibirCargaCarbon(def, atk, reglas, log); }
function lanzarCarbon(atk, def, reglas, log) { return lanzamientoCarbon(atk, def, reglas, log); }
function recibirCarbon(def, atk, opts, reglas, log) { return reciboCarbon(def, atk, opts, reglas, log); }

function choqueCarbon(a, b, reglas, log) {
  for (let i = 0; i < 10; i++) {
    const ta = tirar(a.pj.atrs.FUE || 0, { tope: a.pj.atrs.FUE || 0, statPlus: esStatCelestial(a, "FUE") }, reglas);
    const tb = tirar(b.pj.atrs.FUE || 0, { tope: b.pj.atrs.FUE || 0, statPlus: esStatCelestial(b, "FUE") }, reglas);
    if (ta.exitos === tb.exitos) continue;
    const ganador = ta.exitos > tb.exitos ? a : b;
    const perdedor = ta.exitos > tb.exitos ? b : a;
    const dif = Math.abs(ta.exitos - tb.exitos);
    const dano = dif * 10;
    if (!pasivaSimDe(perdedor, "inmuneDerribo")) perdedor.est.derribado = true;
    const r = aplicarDano(perdedor, dano, "contundente", reglas, log, ganador, {});
    if (log) log.push(`Choque: ${perdedor.pj.nombre} pierde por ${dif} y recibe ${dano} contundente`);
    return { ganador, perdedor, diferencia: dif, dano, aAG: r.aAG, aPS: r.aPS };
  }
  if (log) log.push("Choque sin desempate");
  return { ganador: null, perdedor: null, diferencia: 0, dano: 0 };
}

// ── Habilidades de clase (dispatch genérico por datos) ─────────────────
// \u2500\u2500 Progresi\u00f3n de \u00c1nima 1-12: coste por habilidad, \u2605 = 2 pts, \u27f3 repetible \u2500\u2500
const HABILIDADES_OCULTAS_CARBON = {
  prototipo_inestable: true,
  transposicion: true,
  empacadora: true,
  garras_extensibles: true,
  pozo_de_manos: true,
};

function esHabilidadOcultaCarbon(id) {
  return !!HABILIDADES_OCULTAS_CARBON[id];
}

function costeAnimaHabilidad(h) {
  return (h && (h["\u2605"] || h.estrella)) ? 2 : 1;
}

function esRepetibleHabilidad(h) {
  return Boolean(h && (h.repetible || (h.sim && h.sim.repetible)));
}

function catAnimaEfectiva(h) {
  return (h && (h.catDoc || h.cat)) || "nativa";
}

function contarCopiasHabilidadAnima(u, id) {
  const lista = u && u.pj && u.pj.habilidadesAnima;
  if (!Array.isArray(lista)) return 0;
  let n = 0;
  for (const x of lista) if (x === id) n++;
  return n;
}

function _listaHabilidadesClase(clase) {
  return [].concat((clase && clase.habilidades) || [], (clase && clase.pasivas) || []);
}

function validarBuildHabilidadesAnima(clase, listaIds, anima) {
  const lista = Array.isArray(listaIds) ? listaIds : [];
  const todas = _listaHabilidadesClase(clase);
  const an = Math.max(0, Math.floor(Number(anima) || 0));
  const cuenta = {};
  const activas = [];
  let costeTotal = 0, ptsT1 = 0, ptsT2 = 0, ptsT3 = 0, motivo = null;
  for (const id of lista) {
    const h = todas.find(x => x && x.id === id);
    if (!h) { motivo = motivo || `Habilidad desconocida: ${id}`; continue; }
    const cat = catAnimaEfectiva(h);
    if (cat === "nativa") {
      if (activas.indexOf(id) < 0) activas.push(id);
      continue;
    }
    const prev = cuenta[id] || 0;
    let coste;
    if (prev > 0) {
      if (!esRepetibleHabilidad(h)) {
        motivo = motivo || `Habilidad no repetible duplicada: ${id}`;
        continue;
      }
      coste = 1;
    } else {
      coste = costeAnimaHabilidad(h);
    }
    cuenta[id] = prev + 1;
    costeTotal += coste;
    if (cat === "t2") ptsT2 += coste;
    else if (cat === "t3") ptsT3 += coste;
    else ptsT1 += coste;
    activas.push(id);
  }
  if (!motivo) {
    if (ptsT1 > 0 && an < 1) motivo = "T1 requiere \u00c1nima \u2265 1";
    else if (ptsT2 > 0 && (an < 4 || ptsT1 < 3)) motivo = "T2 requiere \u00c1nima \u2265 4 y \u2265 3 pts en T1";
    else if (ptsT3 > 0 && !(an >= 9 && ((ptsT1 + ptsT2) >= 8 || (ptsT1 >= 3 && costeTotal <= an)))) {
      motivo = "T3 requiere \u00c1nima \u2265 9 y \u2265 8 pts en T1/T2";
    } else if (costeTotal > an) {
      motivo = `Coste ${costeTotal} > \u00c1nima ${an}`;
    }
  }
  return { ok: !motivo, motivo: motivo || null, costeTotal, ptsT1, ptsT2, ptsT3, activas };
}

function _comprarHabilidadesAnima(clase, anima, ordenIds) {
  const todas = _listaHabilidadesClase(clase);
  const an = Math.max(0, Math.floor(Number(anima) || 0));
  const nativas = todas.filter(h => catAnimaEfectiva(h) === "nativa").map(h => h.id);
  const elegidas = [];
  const cuenta = {};
  let costeTotal = 0, ptsT1 = 0, ptsT2 = 0, ptsT3 = 0;
  for (const id of (ordenIds || [])) {
    if (esHabilidadOcultaCarbon(id)) continue;
    const h = todas.find(x => x && x.id === id);
    if (!h) continue;
    const cat = catAnimaEfectiva(h);
    if (cat === "nativa") continue;
    const prev = cuenta[id] || 0;
    let coste;
    if (prev > 0) {
      if (!esRepetibleHabilidad(h)) continue;
      coste = 1;
    } else {
      coste = costeAnimaHabilidad(h);
    }
    if (costeTotal + coste > an) continue;
    if (cat === "t1" && an < 1) continue;
    if (cat === "t2" && (an < 4 || ptsT1 < 3)) continue;
    if (cat === "t3" && !(an >= 9 && ((ptsT1 + ptsT2) >= 8
      || (ptsT1 >= 3 && costeTotal + coste <= an)))) continue;
    cuenta[id] = prev + 1;
    costeTotal += coste;
    if (cat === "t2") ptsT2 += coste;
    else if (cat === "t3") ptsT3 += coste;
    else ptsT1 += coste;
    elegidas.push(id);
  }
  return nativas.concat(elegidas);
}

function resolverHabilidadesAnimaCarbon(clase, anima, spec) {
  if (!spec) return null;
  const an = Math.max(0, Math.floor(Number(anima) || 0));
  const todas = _listaHabilidadesClase(clase);
  if (Array.isArray(spec)) {
    const nativas = todas.filter(h => catAnimaEfectiva(h) === "nativa").map(h => h.id);
    const out = [];
    const cuenta = {};
    let coste = 0;
    for (const id of spec) {
      const h = todas.find(x => x && x.id === id);
      if (!h) continue;
      const cat = catAnimaEfectiva(h);
      if (cat === "nativa") {
        if (nativas.indexOf(id) < 0) nativas.push(id);
        continue;
      }
      const prev = cuenta[id] || 0;
      if (prev > 0 && !esRepetibleHabilidad(h)) break;
      const c = prev > 0 ? 1 : costeAnimaHabilidad(h);
      if (coste + c > an) break;
      cuenta[id] = prev + 1;
      coste += c;
      out.push(id);
    }
    return nativas.concat(out);
  }
  if (spec === "ml") {
    const builds = _cargarAnimaBuildsML();
    const cid = typeof clase === "string" ? clase : (clase && clase.id ? clase.id : null);
    const b = cid ? builds[cid] : null;
    return _comprarHabilidadesAnima(clase, an, (b && b.ordenHabilidades) || []);
  }
  if (spec === "random") {
    // Muestreo aleatorio de un build legal: baraja todas las habilidades no
    // nativas y compra en orden respetando gates y presupuesto.
    const noNat = todas.filter(h => catAnimaEfectiva(h) !== "nativa").map(h => h.id);
    for (let i = noNat.length - 1; i > 0; i--) {
      const j = Math.floor(RNG() * (i + 1));
      const t = noNat[i]; noNat[i] = noNat[j]; noNat[j] = t;
    }
    return _comprarHabilidadesAnima(clase, an, noNat);
  }
  return null;
}

function habilidadDe(u, id) {
  const lista = ((u.pj.clase && u.pj.clase.habilidades) || [])
    .concat((u.pj.clase && u.pj.clase.pasivas) || []);
  const h = lista.find(x => x.id === id) || null;
  if (!h) return null;
  if (esHabilidadOcultaCarbon(h.id)) return null;
  if (!esModoAnima(u.pj)) {
    const previas = u.pj.habilidadesAnima;
    if (previas && catAnimaEfectiva(h) !== "nativa" && previas.indexOf(id) < 0) return null;
    return h;
  }
  // Gates de tier: T1 ≥1, T2 ≥4, T3 ≥9. Las nativas siempre están.
  if (!habilidadDesbloqueada(h, u.pj.anima, u.pj.clase)) return null;
  // Build comprada: si hay lista explícita, limita las no nativas.
  const conocidas = u.pj.habilidadesAnima;
  if (conocidas && catAnimaEfectiva(h) !== "nativa" && conocidas.indexOf(id) < 0) return null;
  return h;
}

function rcDeCoste(h) {
  const c = h && h.coste && h.coste.rc;
  if (Array.isArray(c)) return c[0];
  return c || 0;
}

function perfilDeHabilidad(h) {
  const d = h && h.dano;
  if (!d || d.plano != null) return null;
  return [d.bas || 0, d.agr || 0, d.crit || 0];
}

// ── Dispatch genérico de habilidades ──────────────────────────────────
// El motor no pregunta por la clase: toda habilidad conocida que declare
// `trigger` (esquivar_cac, aturdir, aturdir_paralizar_exponer,
// impacto_electrico_aturdido, instantaneo) entra por el mismo embudo.
function habilidadesConocidas(u, reglas) {
  const lista = (u && u.pj && u.pj.clase && u.pj.clase.habilidades) || [];
  return lista.filter(h => {
    if (!h || !habilidadDe(u, h.id)) return false;
    // Guardián (Carbono): El Sándwich queda retirado del kit jugable. No se
    // mutan datos congelados; solo se oculta al motor/IA.
    if (reglas && reglas.modoCarbon
      && h.id === "el_sandwich_de_la_doble_muerte_de_historias_corrientes") return false;
    return true;
  });
}

function habilidadesPorTrigger(u, trigger) {
  return habilidadesConocidas(u).filter(h => h.trigger === trigger);
}

function statDeTrigger(trigger) {
  const mapa = {
    esquivar_cac: "descargas",
    aturdir: "fulguraciones",
    aturdir_paralizar_exponer: "pararrayos",
    impacto_electrico_aturdido: "rebotes",
  };
  return mapa[trigger] || null;
}

// Perfil efectivo de una habilidad de ataque: aplica escalaRC, cargas de
// Sobrecarga y el extra de Aturdimiento sin target aturdido. Sirve tanto a
// la ejecución como a la valoración de la IA (misma cuenta, sin divergencia).
function perfilHabilidadEfectivo(u, foe, h, reglas) {
  const base = perfilDeHabilidad(h);
  const rawEe = h && (h.ee && h.ee.id ? h.ee.id : (h.aplicaEE ? h.aplicaEE : null));
  // "Invocación" no es una EES de ataque: se descarta del perfil efectivo.
  const eeId = rawEe && normalizarEE(rawEe) !== "invocacion" ? normalizarEE(rawEe) : null;
  const eePot = eeId
    ? (h.ee && h.ee.pot != null ? h.ee.pot
      : ((h.aturd || (reglas && reglas.eePotenciaDefecto)) || 1))
    : 0;
  const out = {
    perfil: base ? base.slice() : null,
    aturd: (h && h.aturd) || 0,
    extraRC: 0,
    costeTotal: rcDeCoste(h),
    limpiaEE: null,
    ee: eeId,
    eePot: eePot,
  };
  if (!h || !out.perfil) return out;
  const costeBase = rcDeCoste(h);
  if (h.escalaRC) {
    const maxExtra = Math.max(0, Math.min(h.escalaRC.max || 0, u.est.rc - costeBase));
    out.extraRC = maxExtra;
    out.costeTotal = costeBase + maxExtra;
    out.perfil[1] += (h.escalaRC.agr || 0) * maxExtra;
    out.perfil[2] += (h.escalaRC.crit || 0) * maxExtra;
  }
  if (h.cargas) {
    const cargas = u.est.sobrecarga || 0;
    out.perfil[1] += (h.cargas.agrPorCarga || 0) * cargas;
    out.aturd += (h.cargas.aturdPorCarga || 0) * cargas;
    if (tieneEE(foe, "aturdimiento")) {
      out.perfil[0] += (h.cargas.basPorCargaSiAturdido || 0) * cargas;
      if (h.cargas.limpiaAturd) out.limpiaEE = "aturdimiento";
    }
  }
  if (h.aturdExtraSinAturd && !tieneEE(foe, "aturdimiento")) out.aturd += h.aturdExtraSinAturd;
  return out;
}

// Reserva de RC para la IA: 3 si hay una reacción/instantáneo o un ataque de
// coste 3-5 (p. ej. Invocación/Fulguración), 6 si hay un pago caro (Forma /
// Golpe Sobrecarga). El coste >= reserva se considera "usar la reserva".
function reservaRC(u, reglas) {
  const habs = habilidadesConocidas(u);
  if (!(reglas && reglas.modoCarbon)) {
    const guarda3 = habs.some(h => (h.instant && h.trigger)
      || (h.activa && rcDeCoste(h) >= 3 && rcDeCoste(h) < 6));
    const guarda6 = habs.some(h => h.activa && rcDeCoste(h) >= 6);
    return guarda6 ? 6 : (guarda3 ? 3 : 0);
  }
  // Modo Carbono: solo se reserva para reacciones que el motor sabe ejecutar
  // (nunca para T3 activas: reservar 6 bloquearía toda la economía). Además
  // la reserva se limita a 3 y solo existe cuando ya hay RC suficiente.
  const reactivas = habs.filter(h => h.trigger && triggerTieneEfecto(h));
  if (!reactivas.length) return 0;
  const maxCoste = reactivas.reduce((m, h) => Math.max(m, rcDeCoste(h)), 0);
  return (u && u.est && (u.est.rc || 0) >= 6) ? Math.min(3, maxCoste) : 0;
}

function puedeGastarRC(u, coste, reserva) {
  if (u.est.rc < coste) return false;
  const r = reserva != null ? reserva : reservaRC(u);
  if (coste >= r) return true; // el gasto ES la reserva (forma/golpe/reacción)
  return (u.est.rc - coste) >= r;
}

// Celestial AGL: la pasiva de datos (proficiencia AGI) habilita el éxito
// defensivo 3+ al esquivar. Sin ramas por id de clase.
function defensaStatPlusDe(u, tipoDef) {
  if (!u || !u.pj || u.pj.enemigo) return false;
  const def = tipoDef && typeof tipoDef === "object" ? tipoDef : { modo: tipoDef };
  const modo = String(def.modo || "").toLowerCase();
  // Interferencia Neural (Psi��nico): desvio MEN reactivo.
  if (def.interferencia) return esStatCelestial(u, "MEN");
  if (modo === "esquivar") {
    return esStatCelestial(u, def.esquivaFUE ? "FUE" : "AGI");
  }
  if (modo === "rebatir") return esStatCelestial(u, "CON");
  if (modo === "resistir") {
    const atr = def.atr || null;
    if (atr) return esStatCelestial(u, atr);
    return esStatCelestial(u, "VOL") || esStatCelestial(u, "MEN")
      || esStatCelestial(u, "CON");
  }
  // Compat legacy: pasiva de proficiencia AGI + celestial AGI.
  const pasivas = (u.pj.clase && u.pj.clase.pasivas) || [];
  const proficienciaAGI = pasivas.some(p => p && p.sim && p.sim.proficiencia === "AGI");
  return proficienciaAGI && esStatCelestial(u, "AGI");
}

// Probabilidad real de impacto con la TEC del atacante y la defensa elegible
// del defensor (esquivar/desviar/bloquear = máximo pool de sus atributos).
function probAtaqueReal(u, foe, reglas, opts) {
  const poolBase = statTECDe(u);
  const pool = esAccionASCarbon(opts) ? poolASCarbon(poolBase, reglas) : poolBase;
  const sinDef = tieneEE(foe, "aturdimiento")
    || (reglas.expuestoNoDefiende && foe.est.expuesto)
    || foe.est.caido;
  const defPool = sinDef ? 0 : Math.max(
    foe.pj.atrs.AGI || 0, statTECDe(foe), foe.pj.atrs.FUE || 0);
  return probUmbrales(pool, { reglas, defPool, defExtra: 0, defStatPlus: false });
}

function valorPerfilNeto(u, foe, perfil, prob, tipo, mult, eeId, eePot, opts, reglas) {
  const bruto = (perfil[0] || 0)
    + (perfil[1] || 0) * prob.p.agrCond
    + (perfil[2] || 0) * prob.p.critCond;
  const factor = mult || 1;
  const fractura = tieneEE(foe, "fractura");
  const descuentaRS = Boolean((opts && opts.ignoraRS) || fractura);
  const fracturadoCarbon = !!(reglas && reglas.modoCarbon) && fractura;
  const rs = descuentaRS ? 0 : (foe.d.rsSplit[tipo] || 0);
  const blind = ((opts && opts.ignoraBlindaje) || fracturadoCarbon) ? 0 : (foe.d.blindaje[tipo] || 0);
  let neto = Math.max(0, Math.round(bruto * factor) - rs - blind);
  if (opts && opts.ignoraEscudo && (foe.est.escudoTemp || 0) > 0) {
    neto += Math.min(neto, foe.est.escudoTemp) * 0.25;
  }
  // El valor de una EE aplicada se contabiliza como daño equivalente.
  if (eeId) neto += (eePot || 0) * 4;
  return { bruto: bruto * factor, neto };
}

// Una reacción solo puede pagar RC si el motor sabe ejecutar algo con ella.
// Evita el gasto fantasma de utilidades pasivas marcadas como instantáneas
// (p. ej. Caverna: sim.area/reaccion sin daño ni EE ejecutable).
function triggerTieneEfecto(h) {
  if (!h) return false;
  return Boolean(h.dano || h.danoVerdadero != null || h.ee || h.aplicaEE
    || (h.ees && h.ees.length) || h.aturd || h.ventajaDef || h.rebote
    || h.limpiaEE || h.limpiaEEPropia
    || (h.sim && (h.sim.escudo || h.sim.curacion || h.sim.imbuir
      || h.sim.ventajaDef || h.sim.inmunidad)));
}

// Ciclo de una reacción concreta: paga RC, cuenta el stat del trigger y
// aplica el efecto declarado por la habilidad (daño plano, ataque con perfil,
// EE + daño verdadero, consumo de Aturdimiento o proc de rebote).
function ejecutarTrigger(u, foe, h, trigger, ctx, reglas, log) {
  ctx = ctx || {};
  if (!h || !u || !foe || u.est.caido || foe.est.caido) return false;
  if (u.pj.enemigo || !u.pj.clase) return false;
  // El Familiar no puede ejecutar Reacciones (doc: Familiar Espiritual).
  if (u.est.esFamiliar) return false;
  if (!triggerTieneEfecto(h)) return false;
  if (ctx.opts && ctx.opts.noReacciones) return false;
  if (trigger === "esquivar_cac" && ((ctx.opts && ctx.opts.distancia) || 0) > 0) return false;
  if (trigger === "impacto_electrico_aturdido") {
    if (ctx.tipo !== "electrico" || !ctx.dano || ctx.dano.trasDefensas <= 0) return false;
    if (!tieneEE(foe, "aturdimiento")) return false;
  }
  if (trigger === "aturdir_paralizar_exponer" && !ctx.nuevaAturd && !ctx.nuevaExposicion) return false;
  // Rabia Descontrolada (Classes 0.14): al quedar expuesto, 1 RC -> 1 ataque principal (máx 1/ciclo).
  if (h.id === "rabia_descontrolada" && trigger === "al_quedar_expuesto") {
    const cic = u.est.cicloActual || 1;
    if (u.est._rabiaCiclo === cic) return false;
    u.est._rabiaCiclo = cic;
  }
  if (trigger === "instantaneo" && h.consumeAturd
    && (foe.est.eeContadores.aturdimiento || 0) < h.consumeAturd) return false;
  const coste = rcDeCoste(h);
  if (u.est.rc < coste) return false;
  gastarRC(u, coste, log, h.nombre);
  const stat = statDeTrigger(trigger);
  if (stat) u.est.stats[stat] = (u.est.stats[stat] || 0) + 1;
  u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
  u.est.stats.reacciones = (u.est.stats.reacciones || 0) + 1;

  // Rabia Descontrolada (Classes 0.14): sin curación +40 PS; ejecuta 1 ataque principal al quedar Expuesto.
  if (h.id === "rabia_descontrolada" && trigger === "al_quedar_expuesto") {
    const r = resolverAtaque(u, foe, {
      defensa: "auto", esContraataque: true, noReacciones: true,
      aplicaEE: firmaAplicable(u),
    }, reglas, "trigger:rabia_descontrolada");
    log.push(...(r.log || []));
    return true;
  }

  // Efectos declarativos comunes (escudo, curación, vuelo, imbuir, EE
  // múltiples y limpiezas) antes de resolver el daño propio del trigger.
  aplicarEfectosDeclarativos(u, foe, h, reglas, log);

  if (h.consumeAturd) {
    foe.est.eeContadores.aturdimiento = Math.max(0,
      (foe.est.eeContadores.aturdimiento || 0) - h.consumeAturd);
  }
  if (h.ventajaDef) {
    u.est.ventajaDef = (u.est.ventajaDef || 0) + h.ventajaDef;
    log.push(`${h.nombre}: +${h.ventajaDef} ventajas defensivas`);
  }
  // Ventaja defensiva declarada por datos (`sim.ventajaDef`), p. ej.
  // Esquive Perfecto o Cuerpo Fluido.
  const ventajaSim = h.sim && h.sim.ventajaDef != null ? h.sim.ventajaDef : null;
  if (ventajaSim != null) {
    const vd = Number(ventajaSim) || 1;
    u.est.ventajaDef = Math.max(u.est.ventajaDef || 0, vd);
    log.push(`${h.nombre}: +${vd} ventaja defensiva`);
  }
  if (h.consumeAturd || h.ventajaDef) {
    log.push(`${h.nombre}: consume ${h.consumeAturd || 0} contadores de Aturdimiento`);
  }

  const eeId = h.ee && h.ee.id ? normalizarEE(h.ee.id)
    : (h.aplicaEE ? normalizarEE(h.aplicaEE) : null);
  const eePot = eeId
    ? (h.ee && h.ee.pot != null ? h.ee.pot : (h.aturd || reglas.eePotenciaDefecto || 1))
    : 0;

  if (h.ee && h.danoVerdadero != null) {
    const idEE = eeId || "herida";
    const pot = h.ee.pot != null ? h.ee.pot : (reglas.eePotenciaDefecto || 3);
    aplicarEE(foe, idEE, pot, reglas, log, { ignoraInmunidad: true });
    danoDirecto(u, foe, h.danoVerdadero, h.tipoDano || "electrico", reglas, log, { directoPS: true });
    log.push(`${h.nombre} de ${u.pj.nombre}: ${pot} ${nombreEE(foe, idEE)} + ${h.danoVerdadero} verdadero`);
  }

  if (h.dano && h.dano.plano != null) {
    const teniaAturd = tieneEE(foe, "aturdimiento");
    let val = h.dano.plano;
    if (tieneEE(u, "debilidad")) val = Math.round(val / 2);
    danoDirecto(u, foe, val, h.tipoDano || "electrico", reglas, log);
    let aplicadas = "";
    if (eeId && eeId !== "aturdimiento") {
      aplicarEE(foe, eeId, eePot, reglas, log, { ignoraInmunidad: true });
      aplicadas += ` + ${eePot} ${nombreEE(foe, eeId)}`;
    }
    // El Aturdimiento solo existe si la habilidad lo declara explícitamente
    // (`aturd > 0`) o si es su EE declarada. Nunca por defecto.
    if ((h.aturd && h.aturd > 0) || eeId === "aturdimiento") {
      const pot = h.aturd || eePot || 1;
      aplicarEE(foe, "aturdimiento", pot, reglas, log, { ignoraInmunidad: true });
      if (!teniaAturd && tieneEE(foe, "aturdimiento")) u.est.stats.aturdidos++;
      aplicadas += ` + Aturdimiento ${pot}`;
    }
    log.push(`${h.nombre} de ${u.pj.nombre}: ${val} ${h.tipoDano || "eléctrico"}${aplicadas}`);
  } else if (h.dano && h.dano.bas != null) {
    const r = resolverAtaque(u, foe, {
      defensa: "auto", tipoDano: h.tipoDano || "electrico",
      perfil: perfilDeHabilidad(h),
      aplicaEE: h.aturd ? "aturdimiento" : eeId,
      eePot: h.aturd || eePot, ignoraInmunidad: true,
      noReacciones: true, esReaccion: true, area: esAreaHabilidad(h),
      multVsEE: h.multVsEE || null,
    }, reglas, "trigger:" + trigger);
    log.push(...(r.log || []));
    // Si la habilidad declara a la vez Aturdimiento y otra EE, resolverAtaque
    // solo puede aplicar una: la segunda se aplica aquí.
    if (h.aturd && eeId && eeId !== "aturdimiento") {
      aplicarEE(foe, eeId, eePot, reglas, log, { ignoraInmunidad: true });
    }
  } else if (h.id === "pausa") {
    const inicFoe = (foe.est && foe.est.iniciativaActual != null)
      ? foe.est.iniciativaActual
      : ((Number(foe.pj && foe.pj.atrs && foe.pj.atrs.VOL) || 0) + (Number(foe.est && foe.est.contadorIniciativa) || 0));
    const cifra = clamp(6 - inicFoe, 1, 20);
    aplicarPrision(foe, "FUE", cifra, {}, log);
    foe.est.atrapadoCifra = cifra;
    foe.est.atrapadoTurnos = 1;
    log.push(`${h.nombre} de ${u.pj.nombre}: aplica Atrapado (cifra ${cifra}, 6 − inic ${inicFoe}) a ${foe.pj.nombre}`);
  } else if (eeId && h.danoVerdadero == null) {
    // Reacciones de utilidad que solo aplican una EE (marca, herida, etc.).
    aplicarEE(foe, eeId, potEEPara(u, eeId, eePot, reglas), reglas, log, { ignoraInmunidad: true });
    log.push(`${h.nombre} de ${u.pj.nombre}: aplica ${eePot} ${nombreEE(foe, eeId)}`);
  }

  if (h.rebote) {
    if (reglas && reglas.modoCarbon && !ctx._enRebote && ctx.dano && (ctx.dano.aAG + ctx.dano.aPS) > 0) {
      const visitados = new Set([foe]);
      let origen = foe;
      let dmgBase = Math.max(15, Math.round((ctx.dano.aAG + ctx.dano.aPS) * (h.rebote.pct || 0.5)));
      const rivales = _enemigosVivosDe(u, foe, reglas);
      for (const cand of rivales) {
        if (!cand || cand.est.caido || visitados.has(cand)) continue;
        visitados.add(cand);
        const rReb = danoDirecto(u, cand, dmgBase, "electrico", reglas, log, { _enRebote: true });
        aplicarEE(cand, "aturdimiento", h.rebote.aturd || 2, reglas, log, { ignoraInmunidad: true });
        log.push(`${h.nombre} de ${u.pj.nombre} rebota a ${cand.pj.nombre}: ${rReb.aAG + rReb.aPS} eléctrico + Aturdimiento ${h.rebote.aturd || 2}`);
        if (!h.rebote.cadenaSinRepetir || !tieneEE(cand, "aturdimiento")) break;
        origen = cand;
        dmgBase = Math.max(15, Math.round(dmgBase * (h.rebote.pct || 0.5)));
      }
      if (visitados.size === 1 && u.est.stats.rebotes === 1) {
        log.push(`${h.nombre} de ${u.pj.nombre}: proc de rebote (sin objetivo secundario en 1v1)`);
      }
    } else if (u.est.stats.rebotes === 1) {
      log.push(`${h.nombre} de ${u.pj.nombre}: proc de rebote (sin objetivo secundario en 1v1; TODO multiobjetivo)`);
    }
  }
  return true;
}

// Dispara todas las habilidades conocidas de un trigger en orden de datos.
function dispararTrigger(u, foe, trigger, ctx, reglas, log) {
  let disparado = false;
  for (const h of habilidadesPorTrigger(u, trigger)) {
    if (ejecutarTrigger(u, foe, h, trigger, ctx, reglas, log)) disparado = true;
  }
  return disparado;
}

function gastarRC(u, n, log, motivo) {
  n = Math.min(n, u.est.rc);
  if (n <= 0) return 0;
  u.est.rc -= n;
  u.est.stats.rcGastado += n;
  // Halo del Guardián: cada `haloRC` RC gastados otorgan 1 inmunidad.
  const halo = Number(pasivaSimDe(u, "haloRC")) || 0;
  if (halo > 0) {
    u.est.rcGastadoTurno = (u.est.rcGastadoTurno || 0) + n;
    const cap = Math.max(u.est.maxInmunidades || 3, 3);
    while (u.est.rcGastadoTurno >= halo) {
      if ((u.est.inmunidades || 0) < cap) {
        u.est.inmunidades = (u.est.inmunidades || 0) + 1;
        if (log) log.push(`${u.pj.nombre} +1 inmunidad por Halo (${u.est.inmunidades}/${cap})`);
      } else if (pasivaSimDe(u, "providenciaTransfiereInm") > 0 && aliadoMasHerido(u)) {
        ganarInmunidadCarbon(u, 1, log);
      } else {
        break;
      }
      u.est.rcGastadoTurno -= halo;
    }
    if ((u.est.inmunidades || 0) >= cap) u.est.rcGastadoTurno = 0;
  }
  if (log) log.push(`${u.pj.nombre} gasta ${n} RC${motivo ? " en " + motivo : ""} (queda ${u.est.rc}/${u.d.rcMax} RC)`);
  return n;
}

function ganarCarga(u, log) {
  // Cualquier habilidad que declare `cargas` define el contador y su tope.
  const h = habilidadesConocidas(u).find(x => x.cargas && x.cargas.max);
  if (!h) return;
  const max = h.cargas.max;
  if (u.est.sobrecarga < max) {
    u.est.sobrecarga++;
    u.est.stats.cargasGanadas++;
    if (log) log.push(`${u.pj.nombre} +1 contador de ${h.nombre} (${u.est.sobrecarga}/${max})`);
  }
}

function danoDirecto(atk, def, valor, tipo, reglas, log, opts) {
  opts = opts || {};
  const r = aplicarDano(def, valor, tipo, reglas, log, atk, opts);
  if (atk) atk.est.stats.danoInfligido += r.aAG + r.aPS;
  const neto = (r.aAG || 0) + (r.aPS || 0);
  if (def && def.est && neto > 0) {
    def.est.ultimoDanoRecibido = neto;
    def.est.ultimoTipoDano = tipo;
  }
  if (atk && atk.est && def && def.est && neto > 0 && !opts._sinHooksMultiple) {
    // Recuperacion Grupal: 3 impactos en el mismo turno recuperan AG.
    if (pasivaSimDe(atk, "recupGrupal") > 0 && !atk.est.recupGrupalUsado) {
      atk.est.golpesDanoTurno = (atk.est.golpesDanoTurno || 0) + 1;
      if (atk.est.golpesDanoTurno >= 3) {
        const rec = Math.max(1, Number(atk.d.recup) || 10);
        const antes = atk.est.ag;
        atk.est.ag = Math.min(atk.d.agMax, atk.est.ag + rec);
        const ganado = atk.est.ag - antes;
        if (ganado > 0) {
          atk.est.stats.agRecuperado += ganado;
          atk.est.recupGrupalUsado = true;
          if (log) log.push(`Recuperaci\u00f3n Grupal: ${atk.pj.nombre} recupera ${ganado} AG (3 impactos en el turno)`);
        }
      }
    }
    // Efectos de impacto programados por ataques con `sim` (Tejedor).
    if (atk.est._postHit) {
      const ph = atk.est._postHit;
      delete atk.est._postHit;
      if (ph.retroceso > 0) {
        resolverMovimientoForzado(atk, def, ph.retroceso, {}, reglas, log);
      }
      if (ph.derribo) {
        def.est.derribado = true;
        if (log) log.push(`${def.pj.nombre} queda Derribado`);
      }
    }
    // Tejedor: Nodos contagian tras impactar a un paralizado; Mu\u00f1eco de Trapo
    // convierte esa Paralisis en Prision + Expuesto.
    if (!opts._desdeNodos) _nodosTejedorCarbon(atk, def, reglas, log, opts);
    _munecoDeTrapoCarbon(atk, def, reglas, log);
  }
  return r;
}

// Wrappers de compatibilidad: test-tormenta.js los invoca directamente.
// Todos delegan en el dispatch por trigger, sin comprobar la clase.
function reaccionDescarga(def, atk, opts, reglas, log) {
  if (!def || !atk) return;
  dispararTrigger(def, atk, "esquivar_cac", { opts: opts || {} }, reglas, log);
}

function reaccionPararrayos(atk, def, reglas, log, motivo) {
  if (!atk || !def) return false;
  return dispararTrigger(atk, def, "aturdir_paralizar_exponer",
    { nuevaAturd: motivo !== "exposición", nuevaExposicion: motivo === "exposición", motivo },
    reglas, log);
}

function reaccionesEstado(atk, def, opts, nuevaAturd, nuevaExposicion, reglas, log) {
  if ((opts && opts.noReacciones) || !atk || !def) return;
  if (nuevaAturd) {
    dispararTrigger(atk, def, "aturdir", { opts, nuevaAturd: true }, reglas, log);
  }
  if (nuevaAturd || nuevaExposicion) {
    dispararTrigger(atk, def, "aturdir_paralizar_exponer",
      { opts, nuevaAturd, nuevaExposicion }, reglas, log);
  }
}

function reaccionRebote(atk, def, tipo, dano, reglas, log) {
  if (!atk || !def) return;
  dispararTrigger(atk, def, "impacto_electrico_aturdido", { tipo, dano }, reglas, log);
}

// Bucle de Época reactivo (Cronomante, Carbono): un aliado con la habilidad y
// RC puede repetir en vivo una tirada excelente propia/aliada o una tirada
// pésima enemiga contra un PJ con AG para reaccionar.
function reaccionBucleDeEpoca(atk, def, r, opts, reglas, log) {
  if (!reglas || !reglas.modoCarbon) return;
  if (!atk || !def || !r || !log) return;
  if (opts.esBucleEpoca || opts.esContraataque || opts.area) return;
  if (!r.tiroAtacante || !Array.isArray(r.tiroAtacante.dados)) return;
  const turno = r.turno;
  const dentro = (u) => Boolean(u && u.est && !estaFueraDeCombate(u, reglas));
  const exitosAtk = Number(r.tiroAtacante.exitos) || 0;
  const danoTotal = (Number(r.aPS) || 0) + (Number(r.aAG) || 0);
  // Caso A: repetir la gran tirada de un aliado (incluido el propio Cronomante).
  if (exitosAtk >= 4 || danoTotal >= 65) {
    const c = _aliadosVivosDe(atk, reglas, true).find(a => a && a.est
      && dentro(a) && habilidadDe(a, "bucle_de_epoca") && !a.est.bucleUsadoCiclo);
    if (c) {
      const costeBucle = _rcEfectivoCarbon(c, 1 + (Number(opts.rcHabilidadBucle) || 0));
      if ((c.est.rc || 0) >= costeBucle) {
        let objRep = null;
        if (dentro(def)) objRep = def;
        else objRep = _enemigosVivosDe(atk, def, reglas).find(e => e && e !== atk && dentro(e)) || null;
        if (objRep) {
          gastarRC(c, costeBucle, log, "Bucle de Época (reacción aliado)");
          c.est.bucleUsadoCiclo = true;
          c.est.stats.reacciones = (c.est.stats.reacciones || 0) + 1;
          const rRep = resolverAtaque(atk, objRep, Object.assign({}, opts, {
            defensa: "auto",
            area: false,
            esBucleEpoca: true,
            tiroAtacante: {
              n: r.tiroAtacante.n,
              dados: (r.tiroAtacante.dados || []).slice(),
              exitos: r.tiroAtacante.exitos,
              seises: r.tiroAtacante.seises || 0,
            },
          }), reglas, turno);
          log.push(`Bucle de Época (${c.pj.nombre}): repite el ataque de ${atk.pj.nombre} conservando ${exitosAtk} éxitos`);
          log.push(...(rRep.log || []));
          return;
        }
      }
    }
  }
  // Caso B: repetir la tirada pésima de un enemigo contra un PJ que puede desviar.
  if (atk.pj && atk.pj.enemigo && def.pj && !def.pj.enemigo && exitosAtk <= 1
    && dentro(def) && (def.est.ag || 0) >= (reglas.agPorDefensa || 20)) {
    const c = _aliadosVivosDe(def, reglas, true).find(a => a && a.est
      && dentro(a) && habilidadDe(a, "bucle_de_epoca") && !a.est.bucleUsadoCiclo
      && (a.est.rc || 0) >= _rcEfectivoCarbon(a, 1));
    if (c) {
      gastarRC(c, _rcEfectivoCarbon(c, 1), log, "Bucle de Época (reacción enemigo)");
      c.est.bucleUsadoCiclo = true;
      c.est.stats.reacciones = (c.est.stats.reacciones || 0) + 1;
      const rRep = resolverAtaque(atk, def, Object.assign({}, opts, {
        defensa: "auto",
        area: false,
        esBucleEpoca: true,
        tiroAtacante: {
          n: r.tiroAtacante.n,
          dados: (r.tiroAtacante.dados || []).slice(),
          exitos: r.tiroAtacante.exitos,
          seises: r.tiroAtacante.seises || 0,
        },
      }), reglas, turno);
      log.push(`Bucle de Época (${c.pj.nombre}): repite tirada pésima de ${atk.pj.nombre} (${exitosAtk} éxitos) contra ${def.pj.nombre}`);
      log.push(...(rRep.log || []));
    }
  }
}

function resolverAtaque(atk, def, opts, reglas, turno) {
  opts = opts || {};
  const log = [];
  // Escudo 6+: proteccion de aliado sin limite por ciclo (solo AG de reaccion)
  // en combate de grupo.
  let protegidoAliado = null;
  if (reglas && reglas.modoCarbon && def && def.pj && !def.pj.enemigo
    && !opts.esReaccion && !opts.esContraataque && !opts.area && !opts._protegiendoAliado
    && atk && atk.pj && atk.pj.enemigo) {
    const protector = interceptaProtegerAliadoCarbon(def, atk, reglas);
    if (protector) {
      protegidoAliado = protector;
      log.push(`${protector.pj.nombre} se interpone y protege a ${def.pj.nombre} (escudo 6+)`);
      opts = Object.assign({}, opts, { defensa: "bloquear", _protegiendoAliado: true });
      def = protector;
    }
  }
  const arma = atk.pj.enemigo ? null : armaDePJ(atk.pj);
  // Arquetipo Vanguardia (Carbono): +1 RC al ser OBJETIVO de un ataque enemigo,
  // antes de resolver la defensa (impacte, esquive, desvíe, bloquee o falle).
  if (reglas && reglas.modoCarbon && atk && atk.pj && atk.pj.enemigo
    && def && def.pj && !def.pj.enemigo) {
    acumularRCVanguardia(def, reglas);
  }
  // Tentáculos del Aberrante: desarmado usa CON y daño químico.
  const tentaculos = !atk.pj.enemigo && arma && arma.id === "desarmado"
    && pasivaSimDe(atk, "desarmadoQuimicoCON") > 0;
  let tipo = opts.tipoDano;
  if (!tipo) {
    if (atk.pj.enemigo) {
      if (reglas && reglas.modoCarbon && reglas.enemigoDanoMixAG !== false) {
        // En Carbono: 2/3 golpes físicos (contundente 1/3 AG, cortante/perforante 2/3 PS)
        // y 1/3 no físicos (electrico/psiquico 2/6=1/3 AG, fuego/hielo/quimico/arcano 4/6=2/3 PS).
        // Preserva simultáneamente 2/3 físico · 1/3 no físico Y 1/3 AG · 2/3 PS.
        if (RNG() < (2 / 3)) {
          tipo = TIPOS_FISICOS_CARBON[Math.floor(RNG() * TIPOS_FISICOS_CARBON.length)];
        } else {
          tipo = TIPOS_NO_FISICOS_CARBON[Math.floor(RNG() * TIPOS_NO_FISICOS_CARBON.length)];
        }
      } else {
        tipo = atk.pj.tipoDano || "contundente";
      }
    } else {
      tipo = tentaculos ? "quimico" : (arma ? arma.tipo : "contundente");
    }
  }
  let zona = opts.zona;
  // Los hechizos ignoran la retaguardia (Canon 0.14) y tampoco consumen la
  // posición de retaguardia del atacante.
  const hechizoCarbon = !!(opts.esHechizo && reglas && reglas.modoCarbon);
  // Retaguardia (Canon 0.14): un ataque single-target desde la retaguardia se
  // resuelve como espalda. El flanqueo posicional solo aplica a un objetivo.
  const flanqueoPorRetaguardia = !opts.area && !hechizoCarbon && tieneRetaguardiaSobre(atk, def);
  if (zona == null && flanqueoPorRetaguardia) zona = "espalda";
  zona = zona || "frente";
  if (hechizoCarbon) zona = "frente";
  const res = {
    turno, atacante: atk.pj.nombre, defensor: def.pj.nombre,
    tipo, distancia: opts.distancia || 0, zona,
    poder: opts.poder ? opts.poder.nombre : null,
  };
  const carbonAtk = !!(reglas && reglas.modoCarbon);
  // Ascuas (Fenix): al ser atacado por un enemigo, 50% de que pise una Ascua
  // y reciba 30 de fuego directo.
  if (carbonAtk && def && def.est && (def.est.ascuas || 0) > 0
    && pasivaSimDe(def, "ascuasAlRecibir") > 0
    && atk && atk.pj && atk.pj.enemigo && !opts.esReaccion && RNG() < 0.50) {
    def.est.ascuas--;
    danoDirecto(def, atk, 30, "fuego", reglas, log, { sinHerida: true });
    if (log) log.push(`${def.pj.nombre}: ${atk.pj.nombre} pisa una Ascua (30 fuego)`);
  }
  const esRango = (opts.distancia || 0) > 0 || !!(arma && !arma.cac)
    || !!(atk.pj && atk.pj.esRango) || !!opts.esRango;
  const armaAtk = arma || (atk.pj && atk.pj.armaEnemigo) || null;
  // Un arma a distancia cuenta como proyectil para elegir defensa: bloqueo
  // solo con escudo >= 1 y nada de desvio normal.
  if ((esRango || opts.proyectil || (atk.pj && atk.pj.proyectil)) && !opts.area && opts.proyectil == null) {
    opts = Object.assign({}, opts, { proyectil: true });
  }
  if (protegidoAliado) res.protegerAliado = protegidoAliado.pj.nombre;
  let espalda = !!((opts.atras || zona === "espalda") && reglas.atrasAutoCritico);
  let zonaEff = zona;
  if (hechizoCarbon) {
    espalda = false;
    zonaEff = "frente";
  }
  // Flanqueo persistente (Fix Wave 2): el defensor NO gira tras el primer
  // golpe; la retaguardia solo se limpia en SU propio inicioTurno.
  // Visión Remota: inmune a flanqueo y espalda.
  if (carbonAtk && def && def.est && def.est.visionRemota) {
    espalda = false;
    if (zonaEff === "flanco" || zonaEff === "espalda") zonaEff = "frente";
  }
  // Trampa Improvisada (Cazador): si el defensor o un aliado tiene trampas y el atacante ataca,
  // se dispara una trampa -> inmovilizado (+1 desv. def) y próximo golpe crítico asegurado.
  if (carbonAtk && !opts.esReaccion && !opts.esContraataque && !atk.est.trampaDisparadaTurno) {
    const duenoTrampa = (def.est.trampas || 0) > 0
      ? def
      : _aliadosVivosDe(def, reglas, false).find(a => (a.est.trampas || 0) > 0);
    if (duenoTrampa) {
      duenoTrampa.est.trampas--;
      atk.est.trampaDisparadaTurno = true;
      atk.est.inmovilizado = true;
      atk.est.criticoAsegurado = true;
      log.push(`Trampa Improvisada de ${duenoTrampa.pj.nombre}: ${atk.pj.nombre} queda inmovilizado (próximo impacto crítico asegurado)`);
    }
  }
  // Paredes etéreas (El Sándwich): retiradas del kit Carbono; nunca se activan.

  // Reacciones defensivas pre-tirada (Calcificación, Alas Doradas, Anti-Proyectil, Palmada Sónica, Deus Ex Machina off)
  let calcificacionRS = 0;
  let bloqueoDivinoAlas = false;
  let antiProyectilMEN = false;
  if (carbonAtk && !opts.esReaccion && !opts._enReaccionCarbon && def && def.est && !def.est.caido && !def.est.expuesto && !def.pj.enemigo) {
    const candsPre = [];
    const hDeus = habilidadDe(def, "deus_ex_machina");
    if (hDeus && def.est.buffs && def.est.buffs.deusExMachina && def.est.ps < def.d.psMax * 0.55) {
      candsPre.push(hDeus);
    }
    const hCalc = habilidadDe(def, "calcificacion");
    if (hCalc && def.est.rc >= _rcEfectivoCarbon(def, 3) && (def.est.ps < def.d.psMax * 0.8 || def.est.ag < def.d.agMax * 0.5)) {
      candsPre.push(hCalc);
    }
    const hAlas = habilidadDe(def, "alas_doradas");
    // Fix: solo ofrecer Alas Doradas si el defensor puede reaccionar (AG o
    // defensa gratis) y no está aturdido/moribundo.
    const puedeReacAlas = (reglas.defensaGratisEnTurnoPropio
      || def.est.ag >= reglas.agPorDefensa * multCosteAturdCarbon(def, reglas))
      && (!tieneEE(def, "aturdimiento") || (reglas && reglas.modoCarbon))
      && !(reglas.modoCarbon && def.est.moribundo);
    if (hAlas && !def.est.alasBloqueoTurno && puedeReacAlas
      && (def.est.vuelo || def.est.ag < def.d.agMax * 0.7 || opts.area)) {
      candsPre.push(hAlas);
    }
    const hPieza = habilidadDe(def, "piezas_de_armadura");
    if (hPieza && esRango && puedeUsarPieza(def, hPieza, { esReaccion: true, rcBase: _rcEfectivoCarbon(def, 1) }) && def.est.rc >= _rcEfectivoCarbon(def, 1)) {
      candsPre.push(hPieza);
    }
    const hPalm = habilidadDe(def, "palmada_sonica");
    if (hPalm && esRango && def.est.rc >= _rcEfectivoCarbon(def, 3)) {
      candsPre.push(hPalm);
    }
    if (candsPre.length) {
      const pick = _elegirReaccionCarbon(def, atk, candsPre, "pre_defensa", reglas, log);
      if (pick) {
        if (pick.id === "deus_ex_machina") {
          delete def.est.buffs.deusExMachina;
          _sincronizarPiezasPersistentes(def);
          def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
          log.push(`Reacción ${pick.nombre}: ${def.pj.nombre} desactiva sobrecarga de armadura`);
        } else if (pick.id === "calcificacion") {
          gastarRC(def, _rcEfectivoCarbon(def, 3), log, pick.nombre + " (reacción)");
          calcificacionRS = 100;
          def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
          def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
          log.push(`Reacción ${pick.nombre}: +100 a todas las RS contra este ataque`);
        } else if (pick.id === "alas_doradas") {
          def.est.alasBloqueoTurno = true;
          bloqueoDivinoAlas = true;
          def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
          def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
          log.push(`Reacción ${pick.nombre}: Bloqueo Divino con Técnica`);
        } else if (pick.id === "piezas_de_armadura") {
          gastarRC(def, _rcEfectivoCarbon(def, 1), log, pick.nombre + " (Anti-Proyectil)");
          consumirPieza(def, pick, reglas, log, { esReaccion: true });
          antiProyectilMEN = true;
          def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
          def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
          log.push(`Reacción ${pick.nombre}: Sistema Anti-Proyectil (MEN)`);
        } else if (pick.id === "palmada_sonica") {
          gastarRC(def, _rcEfectivoCarbon(def, 3), log, pick.nombre + " (reacción)");
          bloqueoDivinoAlas = true;
          def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
          def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
          log.push(`Reacción ${pick.nombre}: desvía proyectiles en línea`);
        }
      }
    }
  }
  const fijarActivo = !!(carbonAtk && atk.est.buffs && atk.est.buffs.fijarObjetivo);
  if (fijarActivo) delete atk.est.buffs.fijarObjetivo;
  const pozoProtAliado = carbonAtk && _aliadosVivosDe(def, reglas, false).some(a => a.est && a.est.pozoProtector);
  const pozoProtPropioAS = carbonAtk && def.est.pozoProtector && !def.est.pozoProtector.conAP;
  const ventProximo = (carbonAtk && atk.est.buffs && atk.est.buffs.ventajaProximoAtaque) || 0;
  if (ventProximo > 0) delete atk.est.buffs.ventajaProximoAtaque;
  const profPotenc = (carbonAtk && atk.est.buffs && atk.est.buffs.potenciacionProf) || 0;
  if (profPotenc > 0) delete atk.est.buffs.potenciacionProf;
  let ventajaAtk = (opts.ventajaExtra || 0)
    + (opts.poder && opts.poder.ventajaAtaque ? opts.poder.ventajaAtaque : 0)
    + (carbonAtk && esRango && atk.est.visionRemota ? 1 : 0)
    + ventProximo
    + Math.max(0, profPotenc - 1);
  // Aproximación táctica ML: la ventaja se consume en el primer ataque CAC.
  if (carbonAtk && !esRango && (atk.est.ventajaAprox || 0) > 0) {
    ventajaAtk += Math.max(1, Number(atk.est.ventajaAprox) || 1);
    atk.est.ventajaAprox = 0;
  }
  const desvTargettingAtk = desventajasTargettingCarbon(atk, def, (reglas && reglas._rivalesGrupo) || null, opts, arma);
  const desventajaAtk = fijarActivo ? 0 : ((opts.desventajaExtra || 0) + (pozoProtAliado ? 1 : 0)
    + desvTargettingAtk);
  // Flanqueo: atacar desde el flanco otorga 1 ventaja (solo Carbono; las
  // rutas legacy nunca pasan `zona`).
  if (reglas.modoCarbon && zonaEff === "flanco") ventajaAtk += 1;
  // Flanqueo Multiple: +1 ventaja por cada copia activa (ataques).
  if (carbonAtk && pasivaSimDe(atk, "flanqueoCopias") > 0) {
    ventajaAtk += copiasExtraMultiple(atk);
  }
  // Reposicion (Multiple): +1 ventaja de flanqueo este turno.
  if (carbonAtk && (atk.est.flanqueoReposicion || 0) > 0) {
    ventajaAtk += atk.est.flanqueoReposicion;
  }
  // Arsenal Andante ★ (Cazador): +1 ventaja al alternar el tipo de ataque.
  const tipoAtaqueActual = opts.habilidadId ? String(opts.habilidadId)
    : (opts.perfil ? "habilidad" : "arma");
  if (carbonAtk && pasivaSimDe(atk, "arsenalAndante") > 0
    && atk.est.ultimoTipoAtaque && atk.est.ultimoTipoAtaque !== tipoAtaqueActual) {
    ventajaAtk += 1;
    log.push(`Arsenal Andante: +1 ventaja al cambiar de ${atk.est.ultimoTipoAtaque} a ${tipoAtaqueActual}`);
  }
  atk.est.ultimoTipoAtaque = tipoAtaqueActual;
  // Combate Intercalado (Multiple): ataques de copias contra el mismo objetivo
  // acumulan +1 ventaja cada uno en el turno.
  if (carbonAtk && pasivaSimDe(atk, "combateIntercalado") > 0) {
    if (atk.est.intercaladoObjetivo === def.pj.nombre) {
      ventajaAtk += (atk.est.intercaladoCount || 0);
    } else {
      atk.est.intercaladoObjetivo = def.pj.nombre;
      atk.est.intercaladoCount = 0;
    }
    atk.est.intercaladoCount = (atk.est.intercaladoCount || 0) + 1;
  }
  // Elegancia del Velocista: el contador de combo otorga ventaja al atacar.
  const comboCfg = pasivaSimCfgDe(atk, "comboVentaja");
  if (comboCfg && (atk.est.comboCount || 0) > 0) ventajaAtk += 1;
  // Canon 0.14: la Acción Secundaria usa 2 dados menos que la principal
  // (no la mitad del pool). Solo aplica en Carbono; legacy queda intacto.
  const accionAtk = opts.accion || null;
  const penalAS = (reglas.modoCarbon && esAccionASCarbon(opts))
    ? Math.max(0, Number(reglas.penalizacionAS != null ? reglas.penalizacionAS : 2)) : 0;
  const poolBaseAtk = statTECDe(atk) + ((opts.poder && opts.poder.poolBonus) || 0);
  const poolAtk = Math.max(0, poolBaseAtk - penalAS);
  const umbralAtk = tieneEE(atk, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null;
  const tiles = opts.distancia || 0;
  // Carbon: las reacciones defensivas tiran −2 dados (como la AS).
  const penalReac = (reglas && reglas.modoCarbon)
    ? Math.max(0, Number(reglas.penalizacionAS != null ? reglas.penalizacionAS : 2)) : 0;
  // La reacción se decide ANTES de ver la tirada del atacante (0.14): el
  // defensor no puede esperar a conocer `exitosAtk` para elegir.
  let modoDef = null;
  if (opts.defensa && opts.defensa !== "auto") {
    modoDef = defensaForzada(def, opts.defensa, opts, reglas);
  } else {
    const _pilotoDef = _pilotoMLActivo(def, reglas);
    const optContra = opcionesDefensa(def, opts, reglas).find(o => o.modo === "contraataque") || null;
    if (_pilotoDef) {
      // Contraataque independiente: el piloto ML decide si lo juega; si no,
      // cae a la elección normal de defensa.
      if (optContra && _pilotoDef.elegirContraataque(def, atk, reglas, _pilotoMLDeps()) === true) {
        modoDef = optContra;
      } else {
        modoDef = _pilotoDef.elegirDefensa(def, atk, opts, reglas, _pilotoMLDeps());
      }
    }
    if (!modoDef) modoDef = elegirDefensa(def, opts, reglas);
  }
  // Coste de la reacción: Contraataque paga 40 AG; el resto 20 AG
  // (×2 con Aturdimiento en Carbono). Legacy conserva su coste histórico.
  const costeBaseDef = reglas.modoCarbon ? (reglas.agPorDefensa || 20) : (reglas.agPorDefensa || 0);
  const costeDef = (modoDef.costeAG != null
    ? modoDef.costeAG
    : costeBaseDef * multCosteAturdCarbon(def, reglas));
  // Reacción con AG insuficiente (spec usuario, solo Carbono): con algo de AG
  // (< coste) y sin estar Expuesto, el defensor SIGUE reaccionando: paga todo
  // su AG, queda Expuesto y su tirada defensiva sufre −1 éxito (se aplica
  // después de las repeticiones de Bucle de Época / Cuerpo Fluido).
  let reacAGInsuficiente = false;
  let reacFundicionRC = false;
  if (modoDef.modo !== "sin") {
    const sinReaccion = (!(reglas && reglas.modoCarbon) && tieneEE(def, "aturdimiento"))
      || (reglas.expuestoNoDefiende && def.est.expuesto)
      || (reglas && reglas.modoCarbon && def.est.moribundo);
    const puedePagar = reglas.defensaGratisEnTurnoPropio || def.est.ag >= costeDef;
    const puedeReaccionParcial = !puedePagar && !sinReaccion
      && !!(reglas && reglas.modoCarbon)
      && def.est.ag > 0 && !def.est.expuesto;
    // Fundición Temporal ★ (Cronomante): 1 RC financia la reacción defensiva
    // sin penalización de AG ni Exposición cuando el AG no alcanza.
    const costeRCFT = _rcEfectivoCarbon(def, 1);
    const puedeFundicionReac = !puedePagar && !sinReaccion
      && !!(reglas && reglas.modoCarbon)
      && pasivaSimDe(def, "fundicionTemporal") > 0
      && def.est.ag < costeDef
      && def.est.rc >= costeRCFT
      && !def.est.caido && !esMoribundo(def);
    if (puedeFundicionReac) {
      gastarRC(def, costeRCFT, log, "Fundición Temporal (reacción)");
      reacFundicionRC = true;
      log.push(`${def.pj.nombre} paga ${costeRCFT} RC (Fundición Temporal): reacción sin AG`);
    } else if (sinReaccion || (!puedePagar && !puedeReaccionParcial)) {
      if (!puedePagar && !sinReaccion) log.push(`${def.pj.nombre} sin AG para reaccionar`);
      modoDef = { modo: "sin", pool: 0 };
    } else if (puedeReaccionParcial) {
      const agPag = def.est.ag;
      def.est.ag = 0;
      def.est.stats.agGastado += agPag;
      def.est.expuesto = true;
      reacAGInsuficiente = true;
      log.push(`${def.pj.nombre} reacciona con AG insuficiente (${agPag}/${costeDef} AG → −1 éxito, queda Expuesto)`);
    }
  }
  const esc = def.pj.enemigo ? null : (ESCUDOS.find(e => e.id === def.pj.escudoId) || ESCUDOS[0]);
  if (modoDef.modo !== "sin" && !reacAGInsuficiente && !reacFundicionRC && !reglas.defensaGratisEnTurnoPropio && !def.est.buffs.aguanteGratis) {
    def.est.ag -= costeDef;
    def.est.stats.agGastado += costeDef;
  }
  // Coste adicional en RC de defensas reactivas (Movimiento Ar\u00e1cnido,
  // Interferencia Neural).
  if (modoDef.modo !== "sin" && modoDef.costeRC > 0 && (def.est.rc || 0) > 0) {
    gastarRC(def, Math.min(modoDef.costeRC, def.est.rc), log,
      modoDef.esquivaFUE ? "Movimiento Ar\u00e1cnido" : "Interferencia Neural");
  }
  const umbralDef = tieneEE(def, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null;
  def.est.stats.ataquesRecibidos++;
  if (modoDef.modo !== "sin") {
    def.est.stats.defensasIntentadas++;
    // Reacciones defensivas normales: cuentan una vez por reacción ejecutada.
    if (["esquivar", "bloquear", "desviar", "rebatir", "contraataque", "resistir"].includes(modoDef.modo)) {
      def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
    }
  }
  // v3: Celestial AGL que esquiva convierte los 3 en éxitos defensivos
  // (statPlus, umbral defensivo 3+). Se detecta por la pasiva de datos
  // (proficiencia AGI), no por id de clase. El atacante AZ sigue a 4+.
  const armaDef = (!def.pj.enemigo) ? armaDePJ(def.pj) : null;
  const profArmaDef = !!(armaDef && (
    (modoDef.modo === "bloquear" && armaDef.statPlusDefensa === "bloquear")
    || (modoDef.modo === "desviar" && armaDef.statPlusDefensa === "desviar")
    || (modoDef.modo === "contraataque" && armaDef.statPlusContraataque === true)));
  const statPlusDef = (defensaStatPlusDe(def, modoDef) || profArmaDef)
    && reglas.defensaStatPlusTormentaAGL !== false;
  // Cobertura: +1 éxito defensivo efectivo contra ataques a distancia.
  const coberturaDef = reglas.modoCarbon && tiles > 0 && def.est.rejilla
    && esCoberturaCarbon(def.est.rejilla, def.est.pos);
  if (coberturaDef) log.push(`${def.pj.nombre} está en cobertura: +1 ventaja defensiva`);
  if (bloqueoDivinoAlas && modoDef.modo !== "sin") {
    modoDef = { modo: "bloquear", pool: Math.max(modoDef.pool || 0, statTECDe(def)) };
  } else if (bloqueoDivinoAlas && opts.area && !def.est.caido
    && (!tieneEE(def, "aturdimiento") || (reglas && reglas.modoCarbon))
    && def.est.ag >= reglas.agPorDefensa * multCosteAturdCarbon(def, reglas)) {
    if (!reglas.defensaGratisEnTurnoPropio && !def.est.buffs.aguanteGratis) {
      const costeAlas = reglas.agPorDefensa * multCosteAturdCarbon(def, reglas);
      def.est.ag -= costeAlas;
      def.est.stats.agGastado += costeAlas;
    }
    modoDef = { modo: "bloquear", pool: statTECDe(def) };
  } else if (antiProyectilMEN && !opts.area && modoDef.modo !== "sin") {
    modoDef = { modo: "desviar", pool: Math.max(modoDef.pool || 0, def.pj.atrs.MEN || statTECDe(def)) };
  }
  // Retaguardia (0.14): si el defensor NO reacciona y puede girarse, encara al
  // atacante y anula el crítico asegurado. Si reacciona (1 desventaja) o no
  // puede girarse (expuesto/paralizado/0 AG), el impacto es crítico asegurado.
  const puedeGirarseSinReaccion = !(def.est.expuesto || def.est.caido || esMoribundo(def)
    || tieneEE(def, "paralisis") || def.est.inmovilizado || def.est.derribado || def.est.ag <= 0);
  if (carbonAtk && espalda && modoDef.modo === "sin" && puedeGirarseSinReaccion) {
    espalda = false;
    log.push(`${def.pj.nombre} se gira sin reaccionar: anula crítico por la espalda`);
  }
  // Fix 16: en un ataque de área la tirada es única; cada defensor reacciona
  // por separado reutilizando `opts.tiroAtacante`.
  const baseProfAtk = !!(opts.statPlusAtk || pozoProtPropioAS
    || (opts.atr && esStatCelestial(atk, opts.atr))
    || (arma && arma.statPlusFlanqueo
      && (zonaEff === "flanco" || zonaEff === "espalda" || opts.sorprendido))
    || (arma && arma.statPlusCargado && opts.cargado)
    || esStatCelestial(atk, tienePiezaMenEnTECCarbon(atk) ? "MEN" : "TEC"));
  const totalProfAtk = (baseProfAtk ? 1 : 0) + (profPotenc > 0 ? profPotenc : 0);
  const tiroAtk = opts.tiroAtacante
    ? {
      n: opts.tiroAtacante.n,
      dados: (opts.tiroAtacante.dados || []).slice(),
      exitos: opts.tiroAtacante.exitos,
      seises: opts.tiroAtacante.seises || 0,
    }
    : tirar(poolAtk, {
      ventaja: ventajaAtk, desventaja: desventajaAtk, umbral: umbralAtk,
      statPlus: totalProfAtk > 0,
      proficiencia: totalProfAtk,
      tope: reglas.modoCarbon ? statTECDe(atk) : undefined,
    }, reglas);
  let exitosAtk = tiroAtk.exitos;
  if (carbonAtk && atk.est.buffs && (atk.est.buffs.fuerzaColosal || 0) > 0
    && !opts.esReaccion && opts.atr === "FUE") {
    const bonoFC = atk.est.buffs.fuerzaColosal;
    delete atk.est.buffs.fuerzaColosal;
    exitosAtk += bonoFC;
    log.push(`Fuerza Colosal: +${bonoFC} éxitos garantizados (${exitosAtk})`);
  }
  // Fix 11: Bucle de Época repite la tirada conservando el mejor resultado.
  if (atk.est.buffs.bucleEpoca) {
    delete atk.est.buffs.bucleEpoca;
    const tiroBucle = tirar(poolAtk, {
      ventaja: ventajaAtk, umbral: umbralAtk, statPlus: false,
      tope: reglas.modoCarbon ? statTECDe(atk) : undefined,
    }, reglas);
    if (tiroBucle.exitos > tiroAtk.exitos
      || (tiroBucle.exitos === tiroAtk.exitos && tiroBucle.seises > tiroAtk.seises)) {
      tiroAtk.dados = tiroBucle.dados;
      tiroAtk.exitos = tiroBucle.exitos;
      tiroAtk.seises = tiroBucle.seises;
      exitosAtk = tiroBucle.exitos;
      log.push(`Bucle de Época: repite la tirada (${tiroBucle.exitos} éxitos)`);
    }
  }
  if (penalAS > 0) {
    log.push(`${atk.pj.nombre} ataca con AS: −${penalAS} dado${penalAS > 1 ? "s" : ""} (${poolBaseAtk}→${poolAtk})`);
  }
  if (tiles > 0 && !fijarActivo) {
    // Carbono: alcance por arma (rango 6 → 1/casilla; rango 3 → de 3 en 3).
    // Legacy conserva el divisor histórico de 6 casillas por éxito.
    const paso = reglas.modoCarbon
      ? pasoAlcanceArmaCarbon(arma || { rango: 0 })
      : Math.max(1, reglas.distanciaTilesPorExito || 6);
    const penal = Math.floor(tiles / paso);
    if (penal > 0) {
      exitosAtk = Math.max(0, exitosAtk - penal);
      log.push(`${atk.pj.nombre} a distancia (${tiles} casillas, paso ${paso}): −${penal} éxito${penal > 1 ? "s" : ""}`);
    }
  }
  // Armas a distancia de equipo libre (y variante enemiga "rango"): −1 éxito.
  const penalExitoArma = Number((arma && arma.penalExito) || (atk.pj && atk.pj.penalExito) || 0);
  if (penalExitoArma > 0 && !opts.esReaccion && !opts.esContraataque) {
    const antesPenalArma = exitosAtk;
    exitosAtk = Math.max(0, exitosAtk - penalExitoArma);
    log.push(`${atk.pj.nombre} dispara a distancia: ${antesPenalArma} → ${exitosAtk} éxito(s) (−${penalExitoArma})`);
  }
  res.tiroAtacante = { n: tiroAtk.n, dados: tiroAtk.dados, exitos: tiroAtk.exitos, efectivos: exitosAtk };
  // Fuego de Apoyo (Cazador, reacción 1 RC): un aliado en pie cubre el ataque
  // de otro aliado con desventaja defensiva y +3 RdE, una vez por ciclo.
  if (carbonAtk && !opts.esReaccion && !opts.esContraataque
    && atk.pj && !atk.pj.enemigo && def.pj && def.pj.enemigo) {
    const apoyoFA = _aliadosVivosDe(atk, reglas, true).find(a => a && a !== atk && a.est
      && !a.est.caido && !a.est.muerto && habilidadDe(a, "fuego_de_apoyo")
      && !a.est.fuegoApoyoUsadoCiclo && (a.est.rc || 0) >= 1);
    if (apoyoFA) {
      const costeFA = _rcEfectivoCarbon(apoyoFA, 1);
      if ((apoyoFA.est.rc || 0) >= costeFA) {
        gastarRC(apoyoFA, costeFA, log, "Fuego de Apoyo (reacción)");
        apoyoFA.est.fuegoApoyoUsadoCiclo = true;
        apoyoFA.est.stats.reacciones = (apoyoFA.est.stats.reacciones || 0) + 1;
        const tFA = tirar(poolASCarbon(statTECDe(apoyoFA), reglas), {}, reglas);
        const exFA = Math.max(1, tFA.exitos || 0);
        def.est.desventajaDef = Math.min(4, (def.est.desventajaDef || 0) + exFA);
        atk.est.buffs.fuegoApoyoRdE = (atk.est.buffs.fuegoApoyoRdE || 0) + 3;
        log.push(`Fuego de Apoyo (${apoyoFA.pj.nombre}): +${exFA} desventaja(s) defensiva y +3 RdE al ataque de ${atk.pj.nombre}`);
      }
    }
  }
  if (log) {
    const esASLog = Boolean(opts.esAS || opts.accion === "as");
    const accLbl = opts.esContraataque ? "contraataque" : (esASLog ? "AS" : (opts.accion === "extra" ? "AP extra" : "AP"));
    // Fix Wave 3: desglose auditable de la tirada de ataque (dados crudos y
    // modificadores no nulos), conservando intacto el prefijo existente.
    const modsAtk = [];
    if (ventajaAtk > 0) {
      const tagsAtk = [];
      if (zonaEff === "flanco") tagsAtk.push("flanqueo");
      if (carbonAtk && esRango && atk.est.visionRemota) tagsAtk.push("rango");
      if (atk.est.flanqueoReposicion > 0) tagsAtk.push("reposición");
      modsAtk.push(`vent +${ventajaAtk}${tagsAtk.length ? ` (${tagsAtk.join("/")})` : ""}`);
    }
    if (desventajaAtk > 0) {
      modsAtk.push(`desv -${desventajaAtk}${desvTargettingAtk > 0 ? " (targetting)" : ""}`);
    }
    if (totalProfAtk > 0) modsAtk.push(`prof +${totalProfAtk}`);
    if (penalAS > 0) modsAtk.push(`penal -${penalAS}`);
    const modsAtkStr = modsAtk.length ? ` · ${modsAtk.join(" · ")}` : "";
    log.push(`${atk.pj.nombre} ataca a ${def.pj.nombre} (${accLbl}, ${tipo}${opts.perfil ? ", habilidad" : ""}): ${exitosAtk} éxito${exitosAtk === 1 ? "" : "s"}${carbonAtk && espalda ? " (por la espalda: crítico asegurado)" : ""} [dados(${tiroAtk.n}): [${(tiroAtk.dados || []).join(",")}]${modsAtkStr}]`);
  }

  const desventDefExtra = (carbonAtk && def.est.desventajaDef ? def.est.desventajaDef : 0)
    + (carbonAtk && def.est.inmovilizado ? 1 : 0)
    + (carbonAtk && def.pj.enemigo && def.pj.desventajaDefensas ? Number(def.pj.desventajaDefensas) : 0);
  if (carbonAtk && def.est.desventajaDef) def.est.desventajaDef = 0;
  const poolDefEfectivo = modoDef.modo === "sin" ? 0
    : (reglas.modoCarbon
      ? Math.max(1, (modoDef.pool || 0) - penalReac)
      : (modoDef.pool || 0));
  // Celeridad Imposible ★ (Velocista): al esquivar anula la desventaja contra
  // ataques a distancia/proyectil.
  const celeridadRango = !!(carbonAtk && modoDef.modo === "esquivar" && esRango
    && habilidadDe(def, "celeridad_imposible"));
  if (celeridadRango) {
    log.push(`Celeridad Imposible: ${def.pj.nombre} anula la desventaja a distancia al esquivar`);
  }
  const ventDef = (def.est.ventajaDef || 0) + (coberturaDef ? 1 : 0)
    + (celeridadRango ? 1 : 0)
    + (carbonAtk && def.est.retiradaDistancia && !esRango && !opts.area ? 1 : 0)
    + (pasivaSimDe(def, "flanqueoCopias") > 0 ? copiasExtraMultiple(def) : 0);
  const desvDef = (espalda ? 1 : 0) + (def.est.derribado ? 1 : 0) + desventDefExtra;
  const usaStatPlusDef = (statPlusDef || (carbonAtk && modoDef.interferencia
    && esStatCelestial(def, "MEN"))) ? true : reglas.permiteStatPlus;
  let tiroDef = modoDef.modo === "sin"
    ? { n: 0, dados: [], exitos: 0, seises: 0 }
    : tirar(poolDefEfectivo, {
      ventaja: ventDef,
      desventaja: desvDef,
      umbral: umbralDef,
      statPlus: usaStatPlusDef,
      tope: reglas.modoCarbon ? poolDefEfectivo : undefined,
    }, reglas);
  // Fuerza Colosal (Destructor): solo potencia tiradas de FUE. Se consume al
  // Bloquear (la defensa FUE canónica).
  if (carbonAtk && modoDef.modo === "bloquear" && def.est.buffs && (def.est.buffs.fuerzaColosal || 0) > 0) {
    const bonoFC = def.est.buffs.fuerzaColosal;
    delete def.est.buffs.fuerzaColosal;
    tiroDef.exitos += bonoFC;
    log.push(`Fuerza Colosal (Bloqueo FUE): +${bonoFC} éxitos garantizados`);
  }
  let defiende = false;
  let contraPuro = false;
  // Fix 2: el Choque de FUE solo aplica a defensas CAC (Bloqueo/Desvío/Rebate/
  // Contraataque), nunca a Esquivar ni a ataques a distancia o de área. El log
  // se captura en un buffer local para imprimirlo después de "ataque anulado".
  const choqueLog = [];
  const evaluarDefensa = () => {
    defiende = false;
    contraPuro = false;
    if (modoDef.modo !== "sin") {
      if (tiroDef.exitos > exitosAtk) defiende = true;
      else if (tiroDef.exitos === exitosAtk && reglas.empatePorSeises !== false) {
        if (tiroDef.seises > tiroAtk.seises) defiende = true;
        else if (tiroDef.seises === tiroAtk.seises && reglas.empateChoqueFUE) {
          // La restricción es una regla de Carbono; las suites legacy conservan
          // el comportamiento histórico del Choque de FUE.
          const permiteChoque = !carbonAtk
            || (!esRango && !opts.area && modoDef.modo !== "esquivar");
          if (modoDef.modo === "contraataque") contraPuro = true;
          if (permiteChoque && !res.choque) {
            const ch = choqueFUE(atk, def, reglas, choqueLog);
            res.choque = { perdedor: ch && ch.perdedor ? ch.perdedor.pj.nombre : null };
          }
          defiende = true;
        }
      }
    }
  };
  evaluarDefensa();
  // Reacciones post-defensa (cuando la defensa falla): Esquive Perfecto, Cuerpo Fluido, Bucle de Época.
  if (carbonAtk && !defiende && modoDef.modo !== "sin" && !opts.esReaccion && !def.est.caido && (!def.est.expuesto || reacAGInsuficiente) && !def.pj.enemigo) {
    const candsPost = [];
    const hEsqP = habilidadDe(def, "esquive_perfecto");
    if (hEsqP && modoDef.modo === "esquivar" && def.est.rc >= _rcEfectivoCarbon(def, 1)) candsPost.push(hEsqP);
    const hCFlu = habilidadDe(def, "cuerpo_fluido");
    if (hCFlu && (modoDef.modo === "rebatir" || modoDef.modo === "resistir" || modoDef.modo === "esquivar")
      && def.est.rc >= _rcEfectivoCarbon(def, 1)) candsPost.push(hCFlu);
    const hBucle = habilidadDe(def, "bucle_de_epoca");
    if (hBucle && def.est.rc >= _rcEfectivoCarbon(def, 1) && (def.est.buffs.bucleEpoca || def.est.rc >= 2)) candsPost.push(hBucle);
    if (candsPost.length) {
      const pick = _elegirReaccionCarbon(def, atk, candsPost, "post_defensa", reglas, log);
      if (pick) {
        if (pick.id === "esquive_perfecto" || pick.id === "cuerpo_fluido") {
          const falta = Math.max(1, exitosAtk - tiroDef.exitos + 1);
          const rcGasto = Math.min(3, falta, def.est.rc);
          if (rcGasto > 0) {
            gastarRC(def, _rcEfectivoCarbon(def, rcGasto), log, pick.nombre + " (reacción)");
            const tiroBoost = tirar(poolDefEfectivo, {
              ventaja: (def.est.ventajaDef || 0) + rcGasto,
              umbral: Math.max(2, (umbralDef || reglas.umbralExito) - rcGasto),
              statPlus: true,
              tope: poolDefEfectivo,
            }, reglas);
            if (tiroBoost.exitos > tiroDef.exitos || (tiroBoost.exitos === tiroDef.exitos && tiroBoost.seises > tiroDef.seises)) {
              tiroDef = tiroBoost;
            }
            evaluarDefensa();
            if (pick.id === "cuerpo_fluido" && defiende) {
              const margen = Math.max(1, tiroDef.exitos - exitosAtk);
              curarPS(def, margen * 30, log, pick.nombre);
            }
            def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
            def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
            log.push(`Reacción ${pick.nombre} (${rcGasto} RC): nueva defensa ${tiroDef.exitos} vs ${exitosAtk}`);
          }
        } else if (pick.id === "bucle_de_epoca") {
          gastarRC(def, _rcEfectivoCarbon(def, 1), log, pick.nombre + " (reacción)");
          delete def.est.buffs.bucleEpoca;
          const exAntes = tiroDef.exitos;
          const rep = tirar(poolDefEfectivo, {
            ventaja: (def.est.ventajaDef || 0) + (coberturaDef ? 1 : 0),
            desventaja: (espalda ? 1 : 0) + (def.est.derribado ? 1 : 0),
            umbral: umbralDef,
            statPlus: statPlusDef ? true : reglas.permiteStatPlus,
            tope: poolDefEfectivo,
          }, reglas);
          if (rep.exitos > tiroDef.exitos || (rep.exitos === tiroDef.exitos && rep.seises > tiroDef.seises)) {
            tiroDef = rep;
          }
          evaluarDefensa();
          def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
          def.est.stats.reacciones = (def.est.stats.reacciones || 0) + 1;
          log.push(`Reacción ${pick.nombre} de ${def.pj.nombre} ante ${atk.pj.nombre}: repite defensa (${exAntes} → ${tiroDef.exitos} éxitos vs ${exitosAtk})`);
        }
      }
    }
  }
  // −1 éxito por reaccionar con AG insuficiente: se aplica tras cualquier
  // repetición (Bucle de Época / Cuerpo Fluido) de esta misma reacción.
  if (reacAGInsuficiente && modoDef.modo !== "sin") {
    const antesPenal = tiroDef.exitos;
    tiroDef.exitos = Math.max(0, tiroDef.exitos - 1);
    evaluarDefensa();
    log.push(`${def.pj.nombre} reacción con AG insuficiente: ${antesPenal} → ${tiroDef.exitos} éxito${tiroDef.exitos === 1 ? "" : "s"} (−1)`);
  }
  res.defensa = modoDef.modo;
  res.tiroDefensor = { n: tiroDef.n, dados: tiroDef.dados, exitos: tiroDef.exitos, seises: tiroDef.seises };
  // Fix Wave 3: la tirada defensiva se audita tanto si la defensa gana como
  // si falla o es parcial. Se emite aquí, ya aplicados los −1 por AG escaso.
  if (log && modoDef.modo !== "sin") {
    const modsDef = [];
    if (ventDef > 0) modsDef.push(`vent +${ventDef}`);
    if (desvDef > 0) modsDef.push(`desv -${desvDef}`);
    if (usaStatPlusDef) modsDef.push("prof +1");
    if (penalReac > 0) modsDef.push(`penal -${penalReac}`);
    if (reacAGInsuficiente) modsDef.push("penal -1 éxito");
    log.push(`[Defensa ${def.pj.nombre}] ${modoDef.modo} (pool ${poolDefEfectivo}${modsDef.length ? " · " + modsDef.join(" · ") : ""}): [${(tiroDef.dados || []).join(",")}] → ${tiroDef.exitos} éxito${tiroDef.exitos === 1 ? "" : "s"}`);
  }

  if (defiende) {
    // Una defensa exitosa también rompe el combo del Velocista.
    if (comboCfg) atk.est.comboCount = 0;
    giroTrasReaccionCarbon(def, atk);
    def.est.stats.defensas++;
    def.est.stats.defendido++;
    log.push(`Defensa ${modoDef.modo} de ${def.pj.nombre} (${tiroDef.exitos} vs ${exitosAtk}): ataque anulado`);
    if (choqueLog.length) log.push(...choqueLog);
    const diffDefensa = Math.max(0, (tiroDef.exitos || 0) - (exitosAtk || 0));
    // Rechazo Enredado (Tejedor): Bloqueo -> Par\u00e1lisis 1 por exito sobrante;
    // Desv\u00edo -> Par\u00e1lisis 2 por exito sobrante + Retroceso 1.
    if (carbonAtk && (modoDef.modo === "bloquear" || modoDef.modo === "desviar")
      && habilidadDe(def, "rechazo_enredado") && (def.est.rc || 0) >= 1 && diffDefensa > 0) {
      gastarRC(def, 1, log, "Rechazo Enredado");
      if (modoDef.modo === "bloquear") {
        aplicarEE(atk, "paralisis", diffDefensa, reglas, log);
        log.push(`Rechazo Enredado (Bloqueo): ${atk.pj.nombre} recibe Par\u00e1lisis ${diffDefensa}`);
      } else {
        aplicarEE(atk, "paralisis", diffDefensa * 2, reglas, log);
        resolverMovimientoForzado(def, atk, 1, {}, reglas, log);
        log.push(`Rechazo Enredado (Desv\u00edo): ${atk.pj.nombre} recibe Par\u00e1lisis ${diffDefensa * 2} y Retroceso 1`);
      }
    }
    // Interferencia Neural (Psi\u00f3nico): desv\u00edo MEN que castiga al atacante.
    if (carbonAtk && modoDef.interferencia) {
      const rabiaInterf = Math.max(1, diffDefensa);
      def.est.stats.habilidadesUsadas = (def.est.stats.habilidadesUsadas || 0) + 1;
      danoDirecto(def, atk, 20, "psiquico", reglas, log, { sinHerida: true });
      aplicarEE(atk, "rabia", rabiaInterf, reglas, log);
      log.push(`Interferencia Neural: ${atk.pj.nombre} recibe 20 ps\u00edquico y Rabia ${rabiaInterf}`);
    }
    // Contraataque independiente (0.14): gana el asalto (más éxitos o más
    // seises) y golpea directo, sin reacción del atacante. En empate puro
    // (Choque de FUE) el ataque se anula y NO hay daño de contraataque.
    if (modoDef.modo === "contraataque" && !contraPuro) {
      const exitosContra = Math.max(1, tiroDef.exitos - exitosAtk);
      const rContra = resolverAtaque(def, atk, {
        defensa: "sin",
        esContraataque: true,
        aplicaEE: def.pj.enemigo ? def.pj.aplicaEE : firmaAplicable(def),
        tiroAtacante: { n: tiroDef.n, dados: tiroDef.dados, exitos: exitosContra, seises: tiroDef.seises },
      }, reglas, turno);
      res.contraataque = rContra;
      log.push(`Contraataque exitoso de ${def.pj.nombre} (${tiroDef.exitos} vs ${exitosAtk}): impacta a ${atk.pj.nombre} sin reacción`);
      log.push(...(rContra.log || []));
      // C-C-C-Combo Breaker ★ (Velocista): ganar un Contraataque independiente
      // incrementa el contador de combo.
      if (habilidadDe(def, "c_c_c_combo_breaker") && rContra.tier !== "fallo"
        && !rContra.defendido) {
        def.est.combo = (def.est.combo || 0) + 1;
        log.push(`C-C-C-Combo Breaker: ${def.pj.nombre} +1 combo (${def.est.combo})`);
      }
    }
    // Legacy (Tormenta/Ánima): conserva el contraataque histórico tras un
    // Desvío/Bloqueo exitoso. En Carbono esta secuencia está prohibida: allí
    // el contraataque es una reacción independiente (bloque anterior).
    if (!carbonAtk) {
      const _pilotoContra = _pilotoMLActivo(def, reglas);
      const _puedeContraBase = reglas.permitirContraataque && !opts.esContraataque
        && (modoDef.modo === "desviar" || modoDef.modo === "bloquear") && !def.est.caido
        && (!tieneEE(def, "aturdimiento") || (reglas && reglas.modoCarbon));
      const costeContra = reglas.costeContraataque * multCosteAturdCarbon(def, reglas);
      let _hacerContra = false;
      if (_puedeContraBase && _pilotoContra && def.est.ag >= costeContra) {
        const dec = _pilotoContra.elegirContraataque(def, atk, reglas, _pilotoMLDeps());
        _hacerContra = dec != null ? dec : false;
      } else if (_puedeContraBase) {
        const agMinContra = (reglas.modoCarbon && def && def.pj && !def.pj.enemigo && atk.est.ps > 80)
          ? (costeContra + (reglas.agPorDefensa || 20) * multCosteAturdCarbon(def, reglas))
          : costeContra;
        _hacerContra = def.est.ag >= agMinContra;
      }
      if (_hacerContra) {
        def.est.ag -= costeContra;
        def.est.stats.agGastado += costeContra;
        log.push(`${def.pj.nombre} contraataca (−${costeContra} AG)`);
        res.contraataque = resolverAtaque(def, atk, { defensa: "auto", esContraataque: true, aplicaEE: def.pj.enemigo ? def.pj.aplicaEE : firmaAplicable(def) }, reglas, turno);
        log.push(...(res.contraataque.log || []));
      }
    }
    if (modoDef.modo === "rebatir" || modoDef.modo === "resistir") {
      // Resistir = Rebate con CON (general). No hay daño de rebate.
      res.rebate = true;
    }
    if (modoDef.modo === "bloquear") {
      // Bloqueo sin daño (spec usuario): no genera daño de bloqueo.
      res.bloqueo = true;
    }
    if (modoDef.modo === "desviar" || modoDef.modo === "rebatir" || modoDef.modo === "resistir") {
      // 20 AG por éxito de diferencia (defensa − ataque). Resistir/Rebate es el desvío con CON.
      const diffEx = Math.max(0, (tiroDef.exitos || 0) - (exitosAtk || 0));
      const dren = diffEx * reglas.desvioAGPorHito;
      if (dren > 0) {
        atk.est.ag = Math.max(0, atk.est.ag - dren);
        atk.est.stats.agGastado += dren;
        // Duelista: los drenajes de Desvío/Rebate a AG también dan RC.
        acumularRCPorDano(def, { aAG: dren, aPS: 0 }, reglas);
        log.push(`${modoDef.modo === "desviar" ? "Desvío" : "Rebate"} (+${diffEx} dif., ${tiroDef.exitos} vs ${exitosAtk}): ${atk.pj.nombre} pierde ${dren} AG`);
      }
    }
    if (modoDef.modo === "esquivar") {
      reaccionDescarga(def, atk, opts, reglas, log);
      // Trigger Carbono adicional: cualquier esquiva exitosa (no solo CAC).
      dispararTrigger(def, atk, "esquivar", { opts }, reglas, log);
      // Vibración del Velocista: recupera AG al esquivar con éxito.
      const vib = (Number(pasivaSimDe(def, "vibracionRecup")) || 0)
        * ((tiroDef && (tiroDef.exitos || 0) > (exitosAtk || 0)) ? 1 : 0);
      if (vib > 0) {
        // Vibración del Velocista: la ganancia escala con el umbral de
        // recuperación AG del PJ (`recup`), no es un valor plano.
        const recsVib = Math.max(1, Math.round(vib / 10));
        const gainVib = recsVib * (def.d.recup || 10);
        const antesVib = def.est.ag;
        def.est.ag = Math.min(def.d.agMax, def.est.ag + gainVib);
        const ganadoVib = def.est.ag - antesVib;
        if (ganadoVib > 0) {
          def.est.stats.agRecuperado += ganadoVib;
          log.push(`Vibración: ${def.pj.nombre} recupera ${ganadoVib} AG al esquivar`);
        }
      }
      // Esquive táctico (Canon 0.14): una esquiva exitosa puede dejar al
      // defensor en la retaguardia del atacante. 30% + 10% por éxito extra.
      if (reglas && reglas.modoCarbon && !opts.area
        && !def.est.inmovilizado && !def.est.derribado && !esMoribundo(def)
        && !def.est.caido && atk && !atk.est.caido) {
        const diffEsq = Math.max(0, tiroDef.exitos - exitosAtk);
        const probRet = Math.min(1, 0.30 + 0.10 * diffEsq);
        if (RNG() < probRet) {
          establecerRetaguardia(def, atk);
          def.est.stats.flanqueosEsquiva = (def.est.stats.flanqueosEsquiva || 0) + 1;
          log.push(`Esquive táctico: ${def.pj.nombre} toma la retaguardia de ${atk.pj.nombre} (${Math.round(probRet * 100)}%, +${diffEsq} dif.)`);
        }
      }
    }
    // Certeza (Combinación Lumínica) / Arremetida Imparable: daño básico incluso al defender.
    if (carbonAtk && opts.danoEnDefensa > 0 && (!opts.soloEnEsquiva || modoDef.modo === "esquivar")) {
      const rChip = aplicarDano(def, opts.danoEnDefensa, tipo, reglas, log, atk, {
        ignoraEscudo: !!opts.ignoraEscudo,
        ignoraRS: !!opts.ignoraRS,
        rompeEscudo: !!opts.rompeEscudo,
        destruyeInmunidad: !!opts.destruyeInmunidad,
        destruyeInmunidadN: opts.destruyeInmunidadN,
        calcificacionRS,
      });
      atk.est.stats.danoInfligido += rChip.aAG + rChip.aPS;
      res.dano = rChip;
      res.aAG = rChip.aAG;
      res.aPS = rChip.aPS;
      res.defendido = true;
      res.log = log;
      sincronizarFamiliar(def);
      // Vanguardia RC se acumula al ser objetivo (arriba, antes de defensa).
      return res;
    }
    res.dano = null;
    res.aAG = 0;
    res.aPS = 0;
    res.defendido = true;
    res.log = log;
    sincronizarFamiliar(def);
    // Vanguardia RC se acumula al ser objetivo (arriba, antes de defensa).
    return res;
  }

  let exitosEfectivos = exitosAtk;
  if (reglas.defensaParcialResta && (modoDef.modo === "esquivar" || modoDef.modo === "bloquear" || modoDef.modo === "contraataque") && tiroDef.exitos > 0 && tiroDef.exitos <= exitosEfectivos) {
    exitosEfectivos = Math.max(1, exitosEfectivos - tiroDef.exitos);
    log.push(`${def.pj.nombre} ${modoDef.modo === "bloquear" ? "bloquea" : (modoDef.modo === "contraataque" ? "contraataca" : "esquiva")} parcialmente (${tiroDef.exitos} vs ${exitosAtk} → resta ${tiroDef.exitos}, entran ${exitosEfectivos})`);
  }

  const thrBas = reglas.exitosBasico;
  let thrAgr = espalda ? reglas.exitosAgravadoEspalda : reglas.exitosAgravado;
  let thrCrit = espalda ? reglas.exitosCriticoEspalda : reglas.exitosCritico;
  // 0.14 (Marca, Core book L9168): con `marcaEnDefensor`, la Marca solo rebaja
  // los umbrales del defensor marcado; el atacante marcado no obtiene nada.
  if (!reglas.marcaEnDefensor && tieneEE(atk, "marca")) { thrAgr += reglas.marcaExtraExitos; thrCrit += reglas.marcaExtraExitos; }
  // 0.14 §6.2: la Marca sobre el DEFENSOR rebaja sus umbrales de Agravado y
  // Crítico (nunca por debajo de 1). Solo con `reglas.marcaEnDefensor`.
  const marcaDefensor = !!(reglas.marcaEnDefensor && tieneEE(def, "marca"));
  if (marcaDefensor) {
    const menosMarca = reglas.marcaExtraExitos != null ? reglas.marcaExtraExitos : 1;
    thrAgr = Math.max(1, thrAgr - menosMarca);
    thrCrit = Math.max(1, thrCrit - menosMarca);
  }
  // Rasgo Carbono: precisión sobrehumana reduce el umbral de crítico.
  if (reglas && reglas.modoCarbon) {
    const menos = pasivaSimDe(atk, "critUmbralMenos");
    if (menos) thrCrit = Math.max(2, thrCrit - menos);
  }
  const expuestoDef = reglas.expuestoAutoCritico && def.est.expuesto;
  const tranceDef = !!(carbonAtk && def.est.buffs && def.est.buffs.trance);
  // Retaguardia (0.14 L667/L758): si el defensor reaccionó (o no pudo girarse)
  // cualquier impacto es Crítico asegurado (Básico+Agravado+Crítico).
  const criticoEspalda = !!(carbonAtk && espalda && exitosEfectivos >= 1);
  // Flanco Débil ★ (Cazador): golpear por el flanco es Crítico asegurado.
  const criticoFlanco = !!(carbonAtk && zonaEff === "flanco"
    && pasivaSimDe(atk, "flancoDebil") > 0);
  let pasaBas = exitosEfectivos >= thrBas;
  let pasaAgr = exitosEfectivos >= thrAgr;
  let pasaCrit = exitosEfectivos >= thrCrit;
  if (opts.cargado && reglas.cargadoAseguraAgravado && pasaBas) pasaAgr = true;
  if ((criticoEspalda || criticoFlanco || expuestoDef || tranceDef || opts.criticoAsegurado || (carbonAtk && def.est.criticoAsegurado)) && exitosEfectivos >= 1) {
    // Crítico asegurado: 1 éxito = Básico + Crítico; 2+ éxitos = Básico +
    // Agravado + Crítico. NO se fuerza el Agravado: respeta `thrAgr` (y la
    // rebaja de `cargado`, que ya pudo asegurarlo arriba).
    pasaBas = true;
    pasaCrit = true;
    // Excepción legacy: `test-sim` (Tormenta, sin modoCarbon) espera que
    // Expuesto asegure también el Agravado. En Carbono rige la regla nueva.
    pasaAgr = (exitosEfectivos >= thrAgr)
      || (criticoFlanco && exitosEfectivos >= 2)
      || (expuestoDef && !reglas.modoCarbon)
      || !!(opts.cargado && reglas.cargadoAseguraAgravado);
    if (criticoEspalda) {
      log.push(`${atk.pj.nombre} impacta por la espalda: crítico asegurado (${exitosEfectivos} éxito${exitosEfectivos === 1 ? "" : "s"})`);
    }
    if (criticoFlanco) {
      log.push(`${atk.pj.nombre} impacta por el flanco (Flanco Débil): crítico asegurado (${exitosEfectivos} éxito${exitosEfectivos === 1 ? "" : "s"})`);
    }
    if (carbonAtk && def.est.criticoAsegurado) {
      def.est.criticoAsegurado = false;
      def.est.inmovilizado = false;
    }
  }
  const valores = opts.perfil ? opts.perfil.slice()
    : (atk.pj.enemigo ? valoresEnemigo(atk.pj, reglas) : valoresArma(atk.pj, reglas).valores);
  if (carbonAtk && atk.est.buffs && atk.est.buffs.tentacionTurno) {
    valores[0] += atk.est.buffs.tentacionTurno.bas || 0;
    valores[1] += atk.est.buffs.tentacionTurno.agr || 0;
  }
  // Tsunami (Aberrante): los ataques desarmados/Tentáculos ganan +10 Bas y
  // +30 Agr hasta el final del combate.
  if (carbonAtk && atk.est.buffs && atk.est.buffs.tsunamiDesarmado) {
    const armaTs = atk.pj && !atk.pj.enemigo ? armaDePJ(atk.pj) : null;
    if ((!armaTs || armaTs.id === "desarmado") && (!opts.perfil || opts.perfilArma)) {
      valores[0] += atk.est.buffs.tsunamiDesarmado.bas || 0;
      valores[1] += atk.est.buffs.tsunamiDesarmado.agr || 0;
    }
  }
  // Fix 11: Anacronismo consume hasta 3 puntos del contador de iniciativa y
  // convierte cada uno en +10 Bas / +15 Agr en este ataque.
  if (atk.est.buffs.anacronismo) {
    const cfgAnac = atk.est.buffs.anacronismo;
    const nInit = Math.min(Number(cfgAnac.max) || 3, atk.est.contadorIniciativa || 0);
    if (nInit > 0) {
      const bBas = nInit * (Number(cfgAnac.basPorInit) || 0);
      const bAgr = nInit * (Number(cfgAnac.agrPorInit) || 0);
      valores[0] += bBas;
      valores[1] += bAgr;
      atk.est.contadorIniciativa -= nInit;
      log.push(`Anacronismo: ${nInit} iniciativa → +${bBas} Bas / +${bAgr} Agr`);
    }
    delete atk.est.buffs.anacronismo;
  }
  // Bloqueo: 1 éxito neto tras la resta parcial SIEMPRE impacta con daño
  // Básico (Corebook 0.14 L770). Solo la Esquiva parcial del Velocista con
  // Celeridad Imposible conserva la cancelación canónica del Básico.
  const bloqueoSinBasico = !!(reglas && reglas.modoCarbon && modoDef.modo === "esquivar"
    && tiroDef.exitos > 0 && !!habilidadDe(def, "celeridad_imposible"));
  if (bloqueoSinBasico && !pasaAgr) {
    if (pasaBas) log.push(`Bloqueo de ${def.pj.nombre}: anula el daño básico`);
    pasaBas = false;
    res.bloqueoSinDano = true;
    res.bloqueo = true;
    res.defendido = true;
  }
  let bruto = (pasaBas ? valores[0] : 0) + (pasaAgr ? valores[1] : 0) + (pasaCrit ? valores[2] : 0);
  if (bloqueoSinBasico && pasaAgr) {
    // Si el ataque llega a Agravado, el Básico no se suma.
    bruto = Math.max(0, bruto - valores[0]);
  }
  let potImbuido = 0;
  // Fix 9: Fijar Objetivo marca el siguiente ataque para que ignore escudos.
  let ignoraEscudoAtaque = !!opts.ignoraEscudo || !!atk.est.buffs.ignoraEscudo;
  if (atk.est.buffs.ignoraEscudo) delete atk.est.buffs.ignoraEscudo;
  let rompeEscudoAtaque = !!opts.rompeEscudo;
  if (opts.poder) {
    if (opts.poder.danoFlat) bruto += opts.poder.danoFlat;
    if (opts.poder.danoMult) bruto = Math.round(bruto * opts.poder.danoMult);
  }
  if (atk.est.buffs.bonoDano) bruto += atk.est.buffs.bonoDano;
  // Imbuidos: el daño extra no se suma al bruto antes del ataque. Se guarda
  // como rider on-hit y solo se aplica si el ataque impacta (básico,
  // agravado o crítico), conservando su propio tipo de daño.
  let riderElectrico = null;
  if (atk.est.buffs.imbuidoElectrico) {
    const imb = atk.est.buffs.imbuidoElectrico;
    riderElectrico = { dano: imb.dano || 40, tipo: "electrico", ignoraEscudo: false };
    potImbuido = imb.aturd || 1;
    delete atk.est.buffs.imbuidoElectrico;
  }
  // Imbuido Carbono (genérico): daño extra y EE pendientes al impactar.
  let imbuirPendiente = null;
  let imbuirDanoReal = 0;
  let imbuirBasExtra = false;
  let riderImbuir = null;
  if (atk.est.buffs.imbuir) {
    const imb = atk.est.buffs.imbuir;
    // Fix Futurista (Classes 0.14 L720): Potenciación Armamentística solo
    // fortalece ATAQUES CON ARMA. Los ataques de habilidad pasan `opts.perfil`
    // y no consumen el imbuido: queda armado para el siguiente ataque de arma.
    const esAtaqueHabilidad = !!(opts && opts.perfil);
    if (imb.ee) imbuirPendiente = { id: imb.ee, pot: imb.eePot || 1 };
    if (imb.ignoraEscudo) ignoraEscudoAtaque = true;
    if (imb.basExtra || imb.agrExtra) {
      if (!esAtaqueHabilidad) {
        let extraImb = 0;
        if (pasaBas && !bloqueoSinBasico) extraImb += Number(imb.basExtra) || 0;
        if (pasaAgr) extraImb += Number(imb.agrExtra) || 0;
        if (extraImb > 0) bruto += extraImb;
        if (extraImb > 0) imbuirBasExtra = true;
        delete atk.est.buffs.imbuir;
      }
    } else {
      riderImbuir = {
        dano: imb.danoExtra || 0,
        tipo: imb.tipo || tipo,
        ignoraEscudo: !!imb.ignoraEscudo,
        golpeDelJuicio: !!imb.golpeDelJuicio,
      };
      delete atk.est.buffs.imbuir;
    }
  }
  if (opts.bonoDanoFijo) bruto += Number(opts.bonoDanoFijo) || 0;
  // Electricidad Dirigida: el +50% canónico NO se enruta a AG; se aplica tras
  // el impacto como daño directo a PS (ver bloque post-daño más abajo).
  if (opts.multVsEE && opts.habilidadId !== "electricidad_dirigida"
    && opts.multVsEE.ee.some(id => tieneEE(def, id))) {
    bruto = Math.round(bruto * opts.multVsEE.mult);
    log.push(`Electricidad Dirigida: +50% contra ${opts.multVsEE.ee.map(id => nombreEE(def, id)).join("/")}`);
  }
  if (tieneEE(atk, "debilidad")) bruto = Math.round(bruto / 2);
  const tier = !pasaBas ? "fallo" : pasaCrit ? "critico" : pasaAgr ? "agravado" : "basico";
  res.tier = tier;
  // Forma de Llama (Fenix, Postura Roja): los ataques basicos fisicos no
  // impactan (el tier debe ser "basico" y el tipo fisico).
  if (carbonAtk && tier === "basico" && TIPOS_FISICOS_CARBON.indexOf(tipo) >= 0
    && def && def.pj && !def.pj.enemigo) {
    const postFL = posturaFenixDe(def);
    if (postFL.rojo && pasivaSimDe(def, "formaLlama") > 0) {
      bruto = 0;
      res.inmuneBasicoFisico = true;
      log.push(`Forma de Llama: ${def.pj.nombre} es inmune al ataque basico fisico`);
    }
  }
  res.danoBruto = bruto;
  if (tier === "fallo") {
    log.push(`${atk.pj.nombre} no logra impactar (${exitosEfectivos} éxito${exitosEfectivos === 1 ? "" : "s"})`);
    if (comboCfg) atk.est.comboCount = 0;
    res.dano = null;
    res.aAG = 0;
    res.aPS = 0;
    // El fallo también puede disparar la reacción en vivo del Bucle de Época
    // (repetir una tirada pésima enemiga contra un PJ con AG).
    reaccionBucleDeEpoca(atk, def, res, opts, reglas, log);
    res.log = log;
    sincronizarFamiliar(def);
    // Vanguardia RC se acumula al ser objetivo (arriba, antes de defensa).
    return res;
  }
  // Hooks de daño 0.14 (solo Carbono; el modo legacy queda intacto).
  let ojoRapazDoble = false;
  if (reglas && reglas.modoCarbon) {
    const tempoCfg = pasivaSimCfgDe(atk, "tempoPar");
    if (tempoCfg && esCicloPar(atk) && opts.esHabilidad
      && (normalizarEE(opts.aplicaEE) === "paralisis" || opts.tieneParalisis)) {
      const bonoTempo = Number(tempoCfg.bonoBas) || 0;
      bruto += bonoTempo;
      if (bonoTempo) log.push(`Tempo: +${bonoTempo} daño (habilidad de Parálisis, ciclo par)`);
    }
    const iraCfg = pasivaSimCfgDe(atk, "iraPorImpacto");
    if (iraCfg && (tier === "agravado" || tier === "critico") && (atk.est.cargasIra || 0) > 0) {
      const cargas = atk.est.cargasIra;
      atk.est.cargasIra = 0;
      const bonoIra = cargas * (Number(iraCfg.agrPorCarga) || 15);
      bruto += bonoIra;
      log.push(`Ira acumulada: ${cargas} cargas gastadas → +${bonoIra} daño (Agravado/Crítico)`);
    }
    if (pasivaSimDe(atk, "ojoDeRapaz") && tier === "critico" && exitosEfectivos >= thrCrit * 2) {
      bruto += valores[2];
      ojoRapazDoble = true;
      log.push(`Ojo de Rapaz: crítico perfecto, +${valores[2]} daño`);
    }
  }
  res.danoBruto = bruto;
  // Escudos Carbono 0.14: NO aportan blindaje plano (se elimino el falso p*5
  // de la reaccion de escudo). Solo el escudo pesado (peso 9) concede +30 RS
  // al bloquear, aplicable a CUALQUIER tipo de dano. El modo legacy conserva
  // su blindaje de escudo historico para no romper las suites 0.14.
  let blindajeExtra = 0;
  const escBloqueoDef = escudoDePJ(def.pj);
  if (!(reglas && reglas.modoCarbon) && !ignoraEscudoAtaque
    && modoDef.modo === "bloquear" && escBloqueoDef && escBloqueoDef.blindaje) {
    blindajeExtra = escBloqueoDef.blindaje;
    log.push(`Escudo en reacción: +${blindajeExtra} blindaje`);
  }
  const rsBloqueoExtra = (!ignoraEscudoAtaque && modoDef.modo === "bloquear" && escBloqueoDef)
    ? (Number(escBloqueoDef.rsAlBloquear) || 0) : 0;
  if (rsBloqueoExtra > 0) log.push(`Escudo pesado (peso 9): +${rsBloqueoExtra} RS al bloquear`);
  // Psicopompo: químico (o imbuido químico) contra Terror ignora RS y añade
  // Debilidad al impactar.
  const psicopompo = !!(reglas && reglas.modoCarbon
    && (opts.imbuidoQuimico || tipo === "quimico")
    && tieneEE(def, "terror") && pasivaSimDe(atk, "psicopompo") > 0);
  // Recuperación SOLO por exposición: se captura ANTES del daño.
  const estabaExpuesto = !!def.est.expuesto;
  const r = aplicarDano(def, bruto, tipo, reglas, log, atk, {
    blindajeExtra,
    directoPS: !!opts.directoPS,
    ignoraRS: psicopompo || !!opts.ignoraRS,
    ignoraEscudo: ignoraEscudoAtaque,
    rompeEscudo: rompeEscudoAtaque,
    destruyeInmunidad: !!opts.destruyeInmunidad,
    destruyeInmunidadN: opts.destruyeInmunidadN,
    calcificacionRS,
    rsExtraBloqueo: rsBloqueoExtra,
  });
  res.dano = r;
  res.aAG = r.aAG; res.aPS = r.aPS;
  // Armas de asta: +5% de flanqueo tras realizar un ataque.
  if (armaAtk && Number(armaAtk.bonusFlanqueoTrasAtaque) > 0 && !opts.esReaccion && !opts.esContraataque) {
    atk.est.bonoFlanqueoAsta = Number(armaAtk.bonusFlanqueoTrasAtaque);
  }
  // Detonación: tras disparar el arma queda descargada (recargar = 1 AS).
  if (armaAtk && armaAtk.necesitaRecarga && !opts.esReaccion && !opts.esContraataque) {
    atk.est.armaNecesitaRecarga = true;
    log.push(`${atk.pj.nombre}: el arma de detonación queda descargada (recarga 1 AS)`);
  }
  // Dispersión (2 extra, max 3 objetivos) y Curva (1 extra, max 2): el dano
  // neto se propaga a enemigos adicionales con ~45% de probabilidad. El rasgo
  // se lee del arma equipada o, si el arma construida no lo copió, del catálogo
  // `TIPOS_ARMA_CARBON`; así también aplica a habilidades `perfilArma` (no solo
  // a ATK_NORMAL).
  const tipoArmaProp = armaAtk && armaAtk.tipoArma && TIPOS_ARMA_CARBON[armaAtk.tipoArma];
  const cfgProp = (armaAtk && armaAtk.propaga)
    || (tipoArmaProp && tipoArmaProp.propaga) || null;
  if (carbonAtk && armaAtk && cfgProp && !opts.area
    && !opts.esReaccion && !opts.esContraataque && !opts.sinPropagacion
    && (r.aAG + r.aPS) > 0) {
    const vivos = _enemigosVivosDe(atk, def, reglas)
      .filter(e => e && e !== def && e.est && !e.est.caido && !esMoribundo(e) && e.est.ps > 0);
    if (vivos.length >= 1 && (vivos.length + 1) >= 2) {
      const maxExtra = Math.max(0, Number(cfgProp.max) || 0);
      const probProp = cfgProp.prob != null ? Number(cfgProp.prob) : 0.45;
      const prop = [];
      for (let i = 0; i < vivos.length && i < maxExtra; i++) {
        if (RNG() >= probProp) continue;
        const cand = vivos[i];
        const rp = aplicarDano(cand, Math.max(1, r.aAG + r.aPS), tipo, reglas, log, atk, {
          sinHerida: true, sinPropagacion: true,
        });
        prop.push({ objetivo: cand.pj.nombre, aAG: rp.aAG, aPS: rp.aPS });
        log.push(`Propagación de ${armaAtk.nombre}: ${cand.pj.nombre} recibe ${rp.aAG + rp.aPS} de daño`);
      }
      if (prop.length) res.propagacion = prop;
    }
  }
  if (log && !r.inmunizado) {
    // Fix Wave 3: aritmética exacta del impacto (bruto − RS − blindaje − escudo)
    // anexada a las líneas canónicas para no romper los regex existentes.
    const brutoRef = r.brutoOriginal != null ? r.brutoOriginal : bruto;
    const rsTxt = `− RS(${tipo}) ${r.rsAplicada || 0}`;
    const blindTxt = r.blindajeAplicado ? ` − blind ${r.blindajeAplicado}` : "";
    const escTxt = r.escudoAbsorbido ? ` − esc ${r.escudoAbsorbido}` : "";
    if (r.trasDefensas <= 0 && r.aAG + r.aPS === 0) {
      // Se conserva el literal canónico `(0 daño)` (hay tests que lo leen del
      // fuente) y se anexa la aritmética tras el cierre de paréntesis.
      log.push(`→ Impacto absorbido sobre ${def.pj.nombre} (0 daño) | bruto ${brutoRef} [${tipo}] ${rsTxt}${escTxt}`);
    } else {
      log.push(`→ Impacto sobre ${def.pj.nombre}: ${r.trasDefensas} neto (${r.aAG} AG, ${r.aPS} PS) [PS ${def.est.ps}/${def.d.psMax} · AG ${def.est.ag}/${def.d.agMax}] | desglose: ${tier} bruto ${brutoRef} [${tipo}] ${rsTxt}${blindTxt}${escTxt}`);
    }
  }
  // Trigger on-hit: tras conectar el arma, cada imbuido aplica su daño
  // adicional con el tipo declarado. El retorno temprano por "fallo" ya
  // garantiza que nunca se dispare si el ataque no impacta.
  const danoBaseReal = (r.aAG || 0) + (r.aPS || 0);
  if (log && danoBaseReal <= 0 && (riderElectrico || riderImbuir) && !r.inmunizado) {
    const omitidos = [riderElectrico, riderImbuir].filter(x => x && x.dano > 0)
      .map(x => `+${x.dano} ${x.tipo}`).join(" / ");
    if (omitidos) log.push(`Imbuido omitido: el golpe base no hizo daño real (${omitidos})`);
  }
  for (const rider of (danoBaseReal > 0 && !r.inmunizado ? [riderElectrico, riderImbuir] : [])) {
    if (!rider || !(rider.dano > 0) || r.inmunizado) continue;
    const extra = aplicarDano(def, rider.dano, rider.tipo, reglas, log, atk, {
      ignoraEscudo: !!rider.ignoraEscudo,
      // El rider pertenece a la misma instancia de daño que el arma: Herida
      // ya sumó su +20 en el golpe principal y no debe repetirse aquí.
      sinHerida: true,
    });
    r.valor += extra.valor;
    r.trasDefensas += extra.trasDefensas;
    r.aAG += extra.aAG;
    r.aPS += extra.aPS;
    const netoRider = (extra.aAG || 0) + (extra.aPS || 0);
    if (rider === riderImbuir) imbuirDanoReal = netoRider;
    res.aAG += extra.aAG;
    res.aPS += extra.aPS;
    if (extra.absorbido) r.absorbido = (r.absorbido || 0) + extra.absorbido;
    if (extra.absorbidoEscudo) r.absorbidoEscudo = (r.absorbidoEscudo || 0) + extra.absorbidoEscudo;
    for (const flag of ["exposicion", "moribundo", "caido", "muerto", "necropolis", "inmunidadDestruida"]) {
      if (extra[flag]) r[flag] = true;
    }
    if (rider.fenixFuego && rider.azul) {
      const curaImb = netoRider;
      if (curaImb > 0) curarPS(atk, curaImb, log, "Dominio Flamigero (Azul)");
    }
    // Fix Wave 3: se audita el rider con su aritmética propia; si RS/escudo lo
    // absorben por completo también queda registrado.
    if (netoRider > 0) {
      log.push(`Imbuido: +${rider.dano} ${rider.tipo} → neto ${netoRider} (RS ${extra.rsAplicada || 0})`);
    } else {
      log.push(`Imbuido absorbido: +${rider.dano} ${rider.tipo} → 0 (RS ${extra.rsAplicada || 0})`);
    }
  }
  // Electricidad Dirigida: 50% del daño neto va directo a PS contra objetivos
  // aturdidos o vulnerables (Herida), sin pasar por el Aguante.
  if (carbonAtk && opts.habilidadId === "electricidad_dirigida"
    && (tieneEE(def, "aturdimiento") || tieneEE(def, "herida")
      || ((def.est.eeContadores && def.est.eeContadores.aturdimiento) || 0) > 0
      || ((def.est.eeContadores && def.est.eeContadores.herida) || 0) > 0)
    && !r.inmunizado && (r.aAG + r.aPS) > 0) {
    const extraPS = Math.round((r.aAG + r.aPS) * 0.5);
    if (extraPS > 0) {
      const rDir = danoDirecto(atk, def, extraPS, "electrico", reglas, log, {
        directoPS: true, sinHerida: true, ignoraEscudo: true,
      });
      if (rDir.aPS > 0) {
        res.aPS += rDir.aPS;
        r.aPS += rDir.aPS;
        log.push(`Electricidad Dirigida: +${extraPS} directo a PS contra objetivo vulnerable/aturdido`);
      }
    }
  }
  // Canalización Eléctrica: cadena a hasta 2 enemigos distintos en pie, con
  // tirada secundaria −1 dado por rebote y perfil eléctrico base.
  if (carbonAtk && tipo === "electrico" && !opts.sinRebote && !opts.esReaccion
    && !opts.esContraataque && !opts.area && habilidadDe(atk, "canalizacion_electrica")
    && tieneEE(def, "aturdimiento") && (r.aAG + r.aPS) > 0) {
    const candidatosReb = _enemigosVivosDe(atk, def, reglas)
      .filter(e => e && e !== def && e.est && !e.est.caido && !esMoribundo(e));
    const baseReb = opts.perfil && opts.perfil.length
      ? Math.max(40, Number(opts.perfil[0]) || 0) : 40;
    let poolReb = Math.max(0, statTECDe(atk) - 1);
    for (let bi = 0; bi < 2 && candidatosReb.length && poolReb >= 1; bi++) {
      const cand = candidatosReb.shift();
      const tReb = tirar(poolReb, {
        umbral: tieneEE(atk, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null,
        statPlus: false, tope: poolReb,
      }, reglas);
      if ((tReb.exitos || 0) > 0) {
        const rReb = resolverAtaque(atk, cand, {
          defensa: "auto", area: false, esReaccion: true, sinRebote: true,
          tipoDano: "electrico", perfil: [baseReb, 0, 0],
          aplicaEE: "aturdimiento", eePot: 2,
          tiroAtacante: {
            n: tReb.n, dados: tReb.dados, exitos: tReb.exitos,
            seises: tReb.seises || 0,
          },
          habilidadId: "canalizacion_electrica",
        }, reglas, turno);
        log.push(...(rReb.log || []));
        log.push(`Canalización Eléctrica: rebote a ${cand.pj.nombre} (${rReb.aAG + rReb.aPS} eléctrico, −${bi + 1} dado)`);
      } else {
        log.push(`Canalización Eléctrica: el rebote a ${cand.pj.nombre} falla (sin éxitos)`);
      }
      poolReb--;
    }
  }
  // Ricochet (Destructor): un ataque a distancia absorbido por completo por
  // RS/blindaje rebota su daño básico sobre el atacante (o el enemigo más cercano).
  if (carbonAtk && esRango && !opts.esReaccion && !opts.esContraataque && !opts.area
    && pasivaSimDe(def, "ricochet") > 0 && !r.inmunizado && (r.aAG + r.aPS) === 0) {
    const objRic = (atk.est && !atk.est.caido && !atk.est.muerto) ? atk
      : _enemigosVivosDe(def, atk, reglas).find(e => e && e.est && !e.est.caido);
    const basRic = Math.max(0, Number(valores[0]) || 0);
    if (objRic && basRic > 0) {
      danoDirecto(def, objRic, basRic, tipo, reglas, log, { sinHerida: true });
      log.push(`Ricochet de ${def.pj.nombre}: rebota ${basRic} daño básico sobre ${objRic.pj.nombre}`);
    }
  }
  if (r.aAG + r.aPS > 0) {
    // Hooks de habilidades exclusivas Carbono (Wave 2A).
    if (opts.habilidadId === "desplazamiento") {
      resolverMovimientoForzado(atk, def, 6, {}, reglas, log);
    }
    if (opts.habilidadId === "llamarada" && posturaFenixDe(atk).azul) {
      curarPS(atk, (r.aAG || 0) + (r.aPS || 0), log, "Llamarada (Azul)");
    }
    if (opts.habilidadId === "inmolacion" && !atk.est._inmolacionCobrada) {
      atk.est._inmolacionCobrada = true;
      const autoInm = Math.max(1, Math.round(((r.aAG || 0) + (r.aPS || 0)) * 0.5));
      const autoInmCap = Math.max(0, (atk.est.ps || 0) - 1);
      if (autoInmCap > 0) {
        const cobro = Math.min(autoInm, autoInmCap);
        aplicarDano(atk, cobro, "verdadero", reglas, log, atk, { directoPS: true });
        log.push(`Inmolacion: ${atk.pj.nombre} recibe ${cobro} (verdadero)`);
      }
    }
    if (opts.habilidadId === "rotonda" && !unidadVuelaCarbon(def)) {
      if (def.est.enTerrenoDificil) def.est.inmovilizado = true;
      else def.est.enTerrenoDificil = true;
    }
    if (opts.habilidadId === "fuente") {
      def.est.enTerrenoDificil = false;
      if ((opts.rcHabilidadExtra || 0) > 0) def.est.derribado = true;
    }
    if (opts.habilidadId === "soterramiento_m30") {
      aplicarPrision(def, "FUE", 1, {}, log);
      aplicarEE(def, "fractura", 6, reglas, log, { ignoraInmunidad: true });
    }
    if (opts.habilidadId === "carga_meteorica") {
      aplicarEE(def, "herida", 6, reglas, log, { ignoraInmunidad: true });
    }
    if (pasivaSimDe(atk, "escombrosParalisis") > 0) {
      const armaEsc = atk.pj && !atk.pj.enemigo ? armaDePJ(atk.pj) : null;
      const desarmadoEsc = !!(armaEsc && (armaEsc.id === "desarmado" || armaEsc.esDesarmado));
      if (desarmadoEsc || opts.esHabilidad) {
        aplicarEE(def, "paralisis", Number(pasivaSimDe(atk, "escombrosParalisis")) || 1,
          reglas, log, { ignoraInmunidad: true });
      }
    }
    // Golpe Sobrecarga (Classes 0.14 L141): cada impacto eléctrico suma 1
    // carga de Sobrecarga (máx. 6) para el siguiente Golpe Sobrecarga.
    if (reglas && reglas.modoCarbon && tipo === "electrico" && habilidadDe(atk, "golpe_sobrecarga")) {
      atk.est.cargasSobrecarga = Math.min(6, (atk.est.cargasSobrecarga || 0) + 1);
    }
    if (psicopompo) {
      aplicarEE(def, "debilidad", 1, reglas, log, { ignoraInmunidad: true });
    }
    // Hambre Espectral: cura 10 PS por carga de Terror (30 PS si el Terror
    // está activo sin cargas residuales), escalando hasta 6 cargas.
    const curaTerror = Number(pasivaSimDe(atk, "curaPorTerror")) || 0;
    const terrorActivo = tieneEE(def, "terror");
    const terrorContadores = def.est.eeContadores.terror || 0;
    if (curaTerror > 0 && (terrorActivo || terrorContadores > 0)) {
      const factor = Math.max(1, terrorContadores || (terrorActivo ? 3 : 0));
      curarPS(atk, curaTerror * factor, log, "Hambre Espectral");
    }
    transferirContagio(atk, def, reglas, log);
    // Golpe del Juicio: +1 contador de iniciativa al dañar y +20 arcano si iniciativa rival es menor.
    if (carbonAtk && riderImbuir && riderImbuir.golpeDelJuicio) {
      atk.est.contadorIniciativa = (atk.est.contadorIniciativa || 0) + 1;
      const iniAtkGJ = atk.est.iniciativaActual != null
        ? atk.est.iniciativaActual : (atk.est.contadorIniciativa || 0);
      const iniDefGJ = def.est.iniciativaActual != null
        ? def.est.iniciativaActual : (def.est.contadorIniciativa || 0);
      if (iniDefGJ < iniAtkGJ) {
        const extraGJ = danoDirecto(atk, def, 20, "arcano", reglas, log, { sinHerida: true });
        res.aAG += extraGJ.aAG; res.aPS += extraGJ.aPS;
        log.push("Golpe del Juicio: +1 iniciativa y +20 arcano (iniciativa rival inferior)");
      } else {
        log.push("Golpe del Juicio: +1 iniciativa");
      }
    }
    if (comboCfg) {
      const capCombo = carbonAtk ? Math.max(8, Number(comboCfg.max) || 6) : (Number(comboCfg.max) || 6);
      atk.est.comboCount = Math.min(capCombo, (atk.est.comboCount || 0) + (opts.comboIncremento || 1));
    }
  }
  if (reglas && reglas.modoCarbon) {
    // 0.14 (spec usuario): recibir daño a PS SOLO otorga recuperación de AG
    // cuando el defensor está/queda Expuesto. Tener AG bajo (p. ej. 10 AG) sin
    // exponerse no regala recuperaciones.
    if (!r.caido && !esMoribundo(def) && r.aPS > 0
      && (r.exposicion || estabaExpuesto || def.est.expuesto)) {
      const recup = def.d.recup;
      def.est.ag = Math.min(def.d.agMax, def.est.ag + recup);
      def.est.expuesto = false;
      log.push(`${def.pj.nombre} recibe daño a PS estando expuesto: +${recup} AG`);
    } else if (!r.caido && reglas.recuperacionPisoAG > 0 && def.est.ag < reglas.recuperacionPisoAG && def.est.ag > 0) {
      const recup = def.d.recup;
      def.est.ag = Math.min(def.d.agMax, def.est.ag + recup);
      log.push(`${def.pj.nombre} bajo ${reglas.recuperacionPisoAG} AG: +${recup} AG`);
    }
  } else if (r.exposicion && reglas.expuestoRecuperaAlGolpear && !r.caido) {
    const recup = def.d.recup;
    def.est.ag = Math.min(def.d.agMax, def.est.ag + recup);
    def.est.expuesto = false;
    log.push(`${def.pj.nombre} recibe golpe estando expuesto: +${recup} AG y deja de estar expuesto`);
  } else if (!r.caido && reglas.recuperacionPisoAG > 0 && def.est.ag < reglas.recuperacionPisoAG && def.est.ag > 0) {
    const recup = def.d.recup;
    def.est.ag = Math.min(def.d.agMax, def.est.ag + recup);
    log.push(`${def.pj.nombre} bajo ${reglas.recuperacionPisoAG} AG: +${recup} AG`);
  }
  // Apoyo Efectivo (Chamán): +1 RdE a los ataques que aplican EE mientras un
  // Chamán del bando (o el propio atacante) mantiene al Familiar activo.
  const bonoApoyoFamiliar = (carbonAtk && _aliadosVivosDe(atk, reglas, true).some(a =>
    a && a.est && a.est.familiarActivo && habilidadDe(a, "apoyo_efectivo"))) ? 1 : 0;
  // Refuerzo Balístico ★: la Carga a distancia añade +2 RdE al ataque cargado.
  const bonoCargaBalistica = (carbonAtk && opts.cargado
    && pasivaSimDe(atk, "refuerzoBalistico") > 0) ? 2 : 0;
  let nuevaAturd = false;
  if (opts.aplicaEE) {
    const tenia = tieneEE(def, opts.aplicaEE);
    const teniaParalisis = tieneEE(def, "paralisis");
    let pot = opts.eePot != null ? opts.eePot : (reglas.eePorTier && reglas.eePorTier[tier] != null ? reglas.eePorTier[tier] : (reglas.eePotenciaDefecto || 1));
    const usoBonoEEPot = !!(atk.est.buffs && atk.est.buffs.bonoEEPot);
    pot += potImbuido + (atk.est.refuerzoEstado || 0) + (atk.est.buffs.bonoEEPot || 0)
      + bonoApoyoFamiliar + bonoCargaBalistica;
    if (usoBonoEEPot && !atk.est.buffs.formaTormenta) delete atk.est.buffs.bonoEEPot;
    if (carbonAtk && opts.consumeFracturaAParalisis && normalizarEE(opts.aplicaEE) === "paralisis") {
      const cargasFrac = (def.est.eeContadores && def.est.eeContadores.fractura) || 0;
      const actFrac = tieneEE(def, "fractura") ? 1 : 0;
      const totFrac = cargasFrac + actFrac;
      if (totFrac > 0) {
        if (def.est.eeContadores) def.est.eeContadores.fractura = 0;
        if (def.est.eeActivos) delete def.est.eeActivos.fractura;
        pot += totFrac * (Number(opts.consumeFracturaAParalisis) || 2);
        log.push(`Cañón de Nitrógeno Líquido: consume ${totFrac} Fractura → +${totFrac * (Number(opts.consumeFracturaAParalisis) || 2)} Parálisis`);
      }
    }
    if (carbonAtk && atk.est.buffs && atk.est.buffs.fuegoApoyoRdE) {
      pot += atk.est.buffs.fuegoApoyoRdE;
      delete atk.est.buffs.fuegoApoyoRdE;
    }
    if (carbonAtk && def.est.rdeRecibidoExtra) {
      pot += def.est.rdeRecibidoExtra;
      def.est.rdeRecibidoExtra = 0;
    }
    if (carbonAtk && atk.est.pozoActivo && pasivaSimDe(atk, "pozoRdE")) {
      pot += Number(pasivaSimDe(atk, "pozoRdE")) || 2;
    }
    // Refuerzo de Tirador: +potencia de EE al atacar por la espalda o a un
    // objetivo Expuesto. `aplicarDano` consume la exposición antes de aplicar
    // la EE, así que se consulta la foto capturada antes del impacto.
    if (espalda || estabaExpuesto || def.est.expuesto) {
      pot += Number(pasivaSimDe(atk, "refuerzoTirador")) || 0;
    }
    pot = potEEPara(atk, opts.aplicaEE, pot, reglas);
    if (atk.est.refuerzoEstado) atk.est.refuerzoEstado = 0;
    const ignoraInm = opts.ignoraInmunidad || (atk.pj.clase && atk.pj.clase.ignoraInmunidadAturd);
    const eeActivada = aplicarEE(def, opts.aplicaEE, pot, reglas, log, { ignoraInmunidad: ignoraInm });
    res.eeActivada = !!eeActivada;
    if (carbonAtk && eeActivada && !tenia) {
      if (opts.danoAlActivarEE > 0) {
        const extraEE = danoDirecto(atk, def, opts.danoAlActivarEE, opts.tipoAlActivarEE || tipo, reglas, log, { sinHerida: true });
        res.aAG += extraEE.aAG; res.aPS += extraEE.aPS;
        log.push(`Activación de EE: +${opts.danoAlActivarEE} ${opts.tipoAlActivarEE || tipo} adicional`);
      }
      if (opts.critExtraAlActivarMarca && normalizarEE(opts.aplicaEE) === "marca"
        && !ojoRapazDoble) {
        const extraCrit = danoDirecto(atk, def, valores[2] || 60, tipo, reglas, log, { sinHerida: true });
        res.aAG += extraCrit.aAG; res.aPS += extraCrit.aPS;
        log.push(`Impacto Decisivo: activa Marca → +${valores[2] || 60} daño crítico extra`);
      }
    }
    if (opts.aplicaEE === "aturdimiento" && !tenia && tieneEE(def, "aturdimiento")) {
      nuevaAturd = true;
      atk.est.stats.aturdidos++;
    }
    // Trigger Carbono: reacción del atacante al aplicar Parálisis.
    if (!teniaParalisis && tieneEE(def, "paralisis")) {
      dispararTrigger(atk, def, "al_aplicar_paralisis", { opts }, reglas, log);
    }
  } else if (potImbuido > 0) {
    const tenia = tieneEE(def, "aturdimiento");
    let pot = potImbuido + (atk.est.refuerzoEstado || 0) + (atk.est.buffs.bonoEEPot || 0)
      + bonoApoyoFamiliar + bonoCargaBalistica;
    pot = potEEPara(atk, "aturdimiento", pot, reglas);
    if (atk.est.refuerzoEstado) atk.est.refuerzoEstado = 0;
    const ignoraInm = opts.ignoraInmunidad || (atk.pj.clase && atk.pj.clase.ignoraInmunidadAturd);
    aplicarEE(def, "aturdimiento", pot, reglas, log, { ignoraInmunidad: ignoraInm });
    if (!tenia && tieneEE(def, "aturdimiento")) {
      nuevaAturd = true;
      atk.est.stats.aturdidos++;
    }
  }
  // El imbuido aplica su EE solo cuando el ataque impacta.
  if (imbuirPendiente && (imbuirDanoReal > 0
    || (imbuirBasExtra && ((res.aAG || 0) + (res.aPS || 0)) > 0))) {
    aplicarEE(def, imbuirPendiente.id, potEEPara(atk, imbuirPendiente.id, imbuirPendiente.pot, reglas),
      reglas, log, { ignoraInmunidad: true });
  } else if (log && imbuirPendiente && riderImbuir && imbuirDanoReal <= 0) {
    log.push(`Imbuido ${imbuirPendiente.id}: EE no aplicada (el daño del imbuido se absorbió a 0)`);
  }
  // Rasgo Carbono: los críticos del cazador aplican Marca.
  if (reglas && reglas.modoCarbon && tier === "critico") {
    const potMarcaCrit = pasivaSimDe(atk, "marcaEnCritico");
    if (potMarcaCrit) {
      aplicarEE(def, "marca", typeof potMarcaCrit === "number" ? potMarcaCrit : 1, reglas, log, { ignoraInmunidad: true });
    }
  }
  if (opts.limpiaEE) {
    const kLimpia = normalizarEE(opts.limpiaEE);
    delete def.est.eeActivos[kLimpia];
    def.est.eeContadores[kLimpia] = 0;
    log.push(`${def.pj.nombre} pierde ${nombreEE(def, kLimpia)} (Golpe Sobrecarga)`);
  }
  atk.est.stats.danoInfligido += res.aAG + res.aPS;
  atk.est.stats.impactos++;
  if (tier === "critico") atk.est.stats.criticos++;
  // Giro tras el impacto: el defensor encara al atacante.
  giroTrasReaccionCarbon(def, atk);
  reaccionesEstado(atk, def, opts, nuevaAturd, !!r.exposicion, reglas, log);
  reaccionRebote(atk, def, tipo, r, reglas, log);
  // Reacción en vivo del Cronomante: repetir la tirada con la que se resolvió
  // este ataque (nunca sobre repeticiones ni contraataques ni áreas).
  reaccionBucleDeEpoca(atk, def, res, opts, reglas, log);
  // Reverberación (Cronomante): registra la última acción fuerte resuelta por
  // el bando del atacante para que el Cronomante aliado pueda repetirla.
  if (carbonAtk && !opts.esReaccion && !opts.esContraataque && !opts.area
    && tier !== "fallo" && !res.defendido
    && (tier === "critico" || (res.aAG + res.aPS) >= 50)) {
    const datosReverb = {
      atk, perfil: (opts.perfil && opts.perfil.length ? opts.perfil.slice() : null),
      tipo, tiroAtacante: res.tiroAtacante || null,
      esHabilidad: !!opts.habilidad, aplicaEE: opts.aplicaEE || null,
      eePot: opts.eePot != null ? opts.eePot : null,
      nombre: (opts.habilidad && opts.habilidad.nombre) || null,
    };
    for (const c of _aliadosVivosDe(atk, reglas, true)) {
      if (!habilidadDe(c, "reverberacion")) continue;
      c.est.ultimaAccionReverb = datosReverb;
      // Si el eco ya estaba armado, se captura y se libera una vez (sin bucle).
      if (c.est.buffs && c.est.buffs.reverberacion && !c.est.reverberacionGuardada) {
        c.est.reverberacionGuardada = datosReverb;
        delete c.est.buffs.reverberacion;
        if (!def.est.caido) _reproducirAccionReverb(c, def, datosReverb, reglas, log);
      }
    }
  }
  res.log = log;
  sincronizarFamiliar(def);
  // Vanguardia RC se acumula al ser objetivo (arriba, antes de defensa).
  return res;
}

// Reverberación: repite la acción guardada conservando la tirada del atacante.
// Se resuelve como reacción (no vuelve a disparar capturas ni Bucle de Época).
function _reproducirAccionReverb(u, foe, datos, reglas, log) {
  if (!u || !u.est || !foe || !foe.est || foe.est.caido || !datos
    || !datos.perfil || !datos.perfil.length) {
    if (log) log.push("Reverberación: no hay acción válida que repetir");
    return null;
  }
  const r = resolverAtaque(u, foe, {
    defensa: "auto", tipoDano: datos.tipo || "arcano",
    perfil: datos.perfil.slice(),
    tiroAtacante: datos.tiroAtacante || null,
    aplicaEE: datos.aplicaEE || null,
    eePot: datos.eePot != null ? datos.eePot : null,
    esReaccion: true, esBucleEpoca: true,
  }, reglas, "reverberacion");
  if (log) {
    for (const l of (r.log || [])) log.push(l);
    log.push(`Reverberación: repite ${datos.nombre || "acción"} sobre ${foe.pj.nombre} (${r.aAG + r.aPS})`);
  }
  return r;
}

// Regla canónica de objetivos por geometría de área (mínimo 2 si hay >= 2):
//   · Circular:     75%
//   · Semicircular: 65%
//   · Cónico:       50%
//   · Lineal:       50%
//   · Libre:        40%
function formaAreaHabilidad(h, u) {
  if (!h) return "libre";
  if (h.id === "aleteo_majestuoso" && u && u.est && u.est.vuelo) return "circular";
  if (h.id === "electricidad_dirigida") return "libre";
  return (h.sim && h.sim.areaForma) || h.areaForma || "libre";
}

// Porcentaje de objetivos alcanzados por una geometría de área paramétrica.
// Circular: 20% + 20%/casilla extra; Semicircular: 20% + 15%/extra;
// Cónico: 30% + 10% desde 2; Lineal: 30% + 10%/2 casillas + 10%/ancho extra;
// Libre: 40% + 5%/2 casillas desde 6. Resultado acotado a [20%, 100%].
function porcentajeArea(forma, tam, ancho) {
  let fRaw = forma;
  let tVal = tam;
  let aVal = ancho;
  if (forma && typeof forma === "object") {
    fRaw = forma.forma || forma.areaForma;
    if (tVal == null) tVal = forma.tam != null ? forma.tam : forma.areaTam;
    if (aVal == null) aVal = forma.ancho != null ? forma.ancho : forma.areaAncho;
  }
  const f = String(fRaw || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  if (tVal == null) {
    const m = f.match(/(\d+(?:\.\d+)?)/);
    if (m) tVal = Number(m[1]);
  }
  const extraAncho = Math.max(0, (Number(aVal) || 1) - 1);
  let pct = 0.40;
  if (f.indexOf("semicircular") >= 0) {
    const r = tVal != null ? Number(tVal) : 3;
    pct = 0.20 + 0.15 * Math.max(0, r - 1);
  } else if (f.indexOf("circular") >= 0) {
    const r = tVal != null ? Number(tVal) : 3;
    pct = 0.20 + 0.20 * Math.max(0, r - 1);
  } else if (f.indexOf("conic") >= 0 || f.indexOf("cono") >= 0) {
    const c = tVal != null ? Number(tVal) : 3;
    pct = 0.30 + 0.10 * Math.max(0, c - 2);
  } else if (f.indexOf("lineal") >= 0 || f.indexOf("linea") >= 0) {
    const l = tVal != null ? Number(tVal) : 5;
    pct = 0.30 + 0.10 * Math.max(0, (l - 3) / 2) + 0.10 * extraAncho;
  } else if (f.indexOf("libre") >= 0) {
    const l = tVal != null ? Number(tVal) : 6;
    pct = 0.40 + 0.05 * Math.max(0, (l - 6) / 2);
  }
  return clamp(pct, 0.20, 1.00);
}

// Forma + tamaño + ancho canónicos de la habilidad (datos del overlay o
// overrides puntuales del motor). El tamaño puede crecer por pasivas
// (Extensión Espiritual / areaMasUno / Gran Espíritu): +1 casilla o +2 en
// áreas de paso 2 (lineal/libre).
function areaSpecHabilidad(h, u) {
  const forma = formaAreaHabilidad(h, u);
  let tam = (h && h.sim && h.sim.areaTam != null) ? Number(h.sim.areaTam)
    : (h && h.areaTam != null ? Number(h.areaTam) : null);
  const ancho = (h && h.sim && h.sim.areaAncho != null) ? Number(h.sim.areaAncho)
    : (h && h.areaAncho != null ? Number(h.areaAncho) : 1);
  if (h && h.id === "aleteo_majestuoso") {
    tam = 3;
  } else if (h && h.id === "cosecha_en_movimiento") {
    tam = 3;
  } else if (h && h.id === "electricidad_dirigida") {
    tam = 10;
  }
  if (u && tam != null) {
    let bonusTam = 0;
    if (pasivaSimDe(u.pj, "areaMasUno") || habilidadesConocidas(u).some(x => x && x.id === "extension_espiritual")) bonusTam += 1;
    if (u.est && u.est.buffs && u.est.buffs.granEspiritu) bonusTam += 1;
    if (bonusTam > 0) {
      const esPaso2 = forma === "lineal" || forma === "libre";
      tam += esPaso2 ? bonusTam * 2 : bonusTam;
    }
  }
  return { forma, tam, ancho };
}

function objetivosArea(total, forma, tam, ancho) {
  const t = Math.max(0, Math.floor(Number(total) || 0));
  if (t <= 0) return 0;
  if (t === 1) return 1;
  const pct = porcentajeArea(forma, tam, ancho);
  return Math.min(t, Math.max(1, Math.round(t * pct)));
}

function resolverAtaqueArea(atk, enemigos, opts, reglas, turno) {
  opts = opts || {};
  let lista = (Array.isArray(enemigos) ? enemigos : [])
    .filter(e => e && e.est && !e.est.caido && !esMoribundo(e) && e.est.ps > 0);
  // Fallback: si nadie tiene PS > 0 (todos a 0/negativo), conserva el filtro
  // mínimo para no romper ataques ya declarados.
  if (!lista.length) {
    lista = (Array.isArray(enemigos) ? enemigos : [])
      .filter(e => e && e.est && !e.est.caido);
  }
  if (!lista.length) return [];
  // Zonal nuevo: tirada única, objetivos contiguos y éxitos compartidos.
  if (opts.zonal) return resolverZonalCarbon(atk, lista, opts, reglas, turno);
  // Regla usuario: el objetivo principal SIEMPRE recibe el área; cada enemigo
  // adicional entra de forma independiente con la probabilidad de la geometría.
  const tamAreaBase = opts.tamArea != null ? opts.tamArea : opts.areaTam;
  const tamAreaTrance = (Number(tamAreaBase) || 0)
    + (atk && atk.est && atk.est.buffs && atk.est.buffs.trance ? 1 : 0);
  const pctRaw = opts.probArea != null ? opts.probArea : porcentajeArea(
    opts.formaArea || opts.areaForma,
    tamAreaBase != null ? tamAreaTrance : tamAreaBase,
    opts.anchoArea != null ? opts.anchoArea : opts.areaAncho
  );
  const probDe = (i) => {
    if (typeof pctRaw === "function") return Number(pctRaw(i)) || 0;
    if (Array.isArray(pctRaw)) {
      const v = pctRaw[i] != null ? pctRaw[i] : pctRaw[pctRaw.length - 1];
      return Number(v) || 0;
    }
    return Number(pctRaw) || 0;
  };
  const objetivos = [lista[0]];
  let algunoFallado = false;
  for (let i = 1; i < lista.length; i++) {
    if (RNG() < probDe(i)) objetivos.push(lista[i]);
    else algunoFallado = true;
  }
  // Forma Trinaria (Multiple): las copias extra ya no se resuelven como
  // ataques separados; `_formaTrinariaCarbon` recibe `area` + `probArea` y
  // anade al pool el dano de cada copia atrapada en la misma area.
  // Barrido: si la geometría dejó fuera a algún enemigo, arrastra 1 extra.
  if (opts.barrido && tieneBarrido(atk) && algunoFallado) {
    const extra = lista.find(e => objetivos.indexOf(e) < 0);
    if (extra) objetivos.push(extra);
  }
  // AS global: Atributo−2 también en áreas.
  const poolBase = statTECDe(atk);
  const pool = esAccionASCarbon(opts) ? poolASCarbon(poolBase, reglas) : poolBase;
  const tiro = tirar(pool, {
    ventaja: opts.ventajaExtra || 0,
    umbral: tieneEE(atk, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null,
    statPlus: false,
    tope: reglas && reglas.modoCarbon ? poolBase : undefined,
  }, reglas);
  const salida = [];
  for (const def of objetivos) {
    const idxDef = Math.max(0, lista.indexOf(def));
    const r = resolverAtaque(atk, def, Object.assign({}, opts, {
      tiroAtacante: { n: tiro.n, dados: tiro.dados, exitos: tiro.exitos, seises: tiro.seises },
      area: true,
      probArea: probDe(idxDef),
      accion: opts.accion || (esAccionASCarbon(opts) ? "as" : undefined),
    }), reglas, turno);
    r.objetivo = def.pj.nombre;
    salida.push(r);
  }
  return salida;
}

// ── Zonal nuevo (spec usuario) ────────────────────────────────────────
// Una sola tirada (AS previa, Atributo−2); cubre hasta 3 casillas contiguas.
// Se resuelve en secuencia: Bloqueo/Desvío/Rebate reducen los éxitos
// restantes y el zonal continúa; Esquivar solo protege a quien esquiva (no
// reduce el pool); el zonal termina cuando los éxitos llegan a 0. Tras cada
// reacción/impacto puede girar (los giros se registran en `giros`).
function objetivosZonal(total) {
  return Math.min(3, Math.max(0, Math.floor(Number(total) || 0)));
}

function resolverZonalCarbon(atk, enemigos, opts, reglas, turno) {
  opts = opts || {};
  const lista = (Array.isArray(enemigos) ? enemigos : [])
    .filter(e => e && e.est && !e.est.caido);
  if (!lista.length) return [];
  const armaZonal = (atk && atk.pj && !atk.pj.enemigo) ? armaDePJ(atk.pj) : null;
  const maxObj = Math.min(lista.length, objetivosZonal(opts.objetivos || lista.length)
    + (armaZonal && Number(armaZonal.bonusZonal) > 0 ? Number(armaZonal.bonusZonal) : 0));
  const poolBase = statTECDe(atk) + (Number(opts.poolBonus) || 0);
  const esAS = opts.esAS != null ? !!opts.esAS
    : (opts.accion ? String(opts.accion).toLowerCase() === "as" : true);
  const pool = esAS ? poolASCarbon(poolBase, reglas) : poolBase;
  const tiro = opts.tiroAtacante
    ? { n: opts.tiroAtacante.n, dados: (opts.tiroAtacante.dados || []).slice(), exitos: opts.tiroAtacante.exitos, seises: opts.tiroAtacante.seises || 0 }
    : tirar(pool, {
      ventaja: opts.ventajaExtra || 0,
      umbral: tieneEE(atk, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null,
      statPlus: false,
      tope: reglas && reglas.modoCarbon ? poolBase : undefined,
    }, reglas);
  let restantes = opts.exitosIniciales != null
    ? Math.max(0, Math.floor(Number(opts.exitosIniciales) || 0))
    : tiro.exitos;
  const salida = [];
  let giros = 0;
  for (let i = 0; i < maxObj && restantes > 0; i++) {
    const def = lista[i];
    const antes = restantes;
    const r = resolverAtaque(atk, def, Object.assign({}, opts, {
      tiroAtacante: {
        n: tiro.n, dados: (tiro.dados || []).slice(), exitos: restantes,
        seises: tiro.seises || 0,
      },
      area: true,
      zonal: true,
      areaInvocada: false,
      accion: opts.accion || (esAS ? "as" : "ap"),
    }), reglas, turno);
    r.objetivo = def.pj.nombre;
    r.zonal = true;
    r.exitosZonalAntes = antes;
    // Reducción del pool compartido: solo Bloqueo/Desvío/Rebate. Esquivar
    // protege únicamente al defensor que lo consigue.
    const modo = r.defensa;
    if (modo === "bloquear" || modo === "desviar" || modo === "rebatir" || modo === "resistir") {
      const gasto = r.tiroDefensor ? (r.tiroDefensor.exitos || 0) : 0;
      restantes = Math.max(0, restantes - gasto);
    }
    r.exitosZonalDespues = restantes;
    // Giro tras reacción/impacto: el zonal puede reorientarse para la
    // siguiente casilla contigua (se contabiliza, no altera el 1v1).
    r.giro = opts.giros === false ? 0 : 1;
    giros += r.giro;
    salida.push(r);
  }
  if (opts.incluirMeta !== false) {
    salida.meta = { giros, restantes, pool, esAS, objetivos: salida.length };
  }
  return salida;
}
function resolverAtaqueZonal(atk, enemigos, opts, reglas, turno) {
  return resolverZonalCarbon(atk, enemigos, opts, reglas, turno);
}
function ataqueZonalCarbon(atk, enemigos, opts, reglas, turno) {
  return resolverZonalCarbon(atk, enemigos, opts, reglas, turno);
}
function girarZonalCarbon(u, hacia) {
  return giroTrasReaccionCarbon(u, hacia);
}

function inicioTurno(u, reglas, log, ciclo) {
  if (!u || !u.est) return;
  // Marca de turno propio: las EE aplicadas a sí mismo no caducan hasta el
  // final del SIGUIENTE turno propio (`finTurno`).
  u.est.enTurnoActivo = true;
  u.est.eeNuevosTurno = {};
  u.est.objetivoTurno = null;
  u.est.bucleUsadoCiclo = false;
  u.est._atrapadoAlInicio = u.est.atrapadoTurnos || 0;
  // Acredita el RC acumulado por daño del ciclo anterior con su tope por turno.
  cobrarRCPorDano(u, reglas, log);
  u.est.cicloActual = ciclo || 1;
  if (reglas && reglas.modoCarbon) {
    // Reinicio de contadores por turno de las clases Wave 2B.
    u.est.flanqueoReposicion = 0;
    u.est.efectoCadenaTurno = 0;
    u.est.efectoCadenaExtra = 0;
    u.est.golpesDanoTurno = 0;
    u.est.recupGrupalUsado = false;
    u.est.intercaladoObjetivo = null;
    u.est.intercaladoCount = 0;
    // Wave 2: contadores de arma libre y proteccion con escudo.
    u.est.armaRepeticionUsadaTurno = false;
    if (u.est._cicloProtegerAliado !== u.est.cicloActual) {
      u.est.protegerAliadoCiclo = false;
      u.est._cicloProtegerAliado = u.est.cicloActual;
    }
    u.est.gaslightUsadoTurno = false;
    u.est.munecoUsadoTurno = false;
    u.est.mandoQuebradosTurno = false;
    delete u.est._postHit;
    // Gaslight Bueno: el dano diferido llega al inicio del siguiente turno,
    // es inevitable e ignora inmunidades.
    if ((u.est.danoDiferidoGaslight || 0) > 0) {
      const diferido = u.est.danoDiferidoGaslight;
      u.est.danoDiferidoGaslight = 0;
      aplicarDano(u, diferido, "psiquico", reglas, log, null, {
        directoPS: true, ignoraRS: true, ignoraBlindaje: true, ignoraInmunidadDano: true,
      });
      if (log) log.push(`Gaslight Bueno: ${diferido} de dano diferido impactan a ${u.pj.nombre}`);
    }
    // Jardin de Seda: expira al inicio del siguiente turno del Tejedor.
    for (const e of _enemigosVivosDe(u, null, reglas)) {
      if (e.est && e.est.jardinSeda && e.est.jardinSedaDueno === u.pj.nombre) {
        e.est.jardinSeda = false;
        e.est.enTerrenoDificil = false;
        delete e.est.jardinSedaDueno;
      }
    }
    // Mando de los Quebrados: un enemigo con Rabia se ataca a si mismo al
    // iniciar su turno si un Psionico vivo conserva la pasiva.
    if (u.pj && u.pj.enemigo && tieneEE(u, "rabia") && !u.est.mandoQuebradosTurno) {
      const psi = _enemigosVivosDe(u, null, reglas).find(p => p && p.est
        && !p.est.caido && pasivaSimDe(p, "mandoQuebrados") > 0);
      if (psi) {
        u.est.mandoQuebradosTurno = true;
        const golpe = (u.pj.danoUsual != null)
          ? Math.max(1, valoresEnemigo(u.pj, reglas)[0] || 30)
          : Math.max(1, Number(u.pj.dano) || 30);
        danoDirecto(psi, u, golpe, u.pj.tipoDano || "contundente", reglas, log, { sinHerida: true });
        if (log) log.push(`Mando de los Quebrados: ${u.pj.nombre} se ataca a si mismo (${golpe})`);
      }
    }
  }
  // Retaguardia (Canon 0.14): al empezar su turno, una unidad que puede girar
  // vuelve a encarar a todos sus flanqueadores (pierden la retaguardia). Una
  // unidad caída o moribunda pierde la retaguardia que tuviera sobre otros.
  if (reglas && reglas.modoCarbon) {
    if (!u.est.caido && !esMoribundo(u)
      && !tieneEE(u, "paralisis") && !tieneEE(u, "atrapado")) {
      limpiarRetaguardiaSobre(u, reglas);
    }
    if (u.est.caido || esMoribundo(u)) limpiarRetaguardiaDe(u);
    // Fix Wave 2 (Sembrado): las Semillas de Alma brotan al inicio del
    // siguiente turno del Segador y se convierten en Almas disponibles.
    if ((u.est.semillasAlma || 0) > 0) {
      const almasMaxT = Math.max(1, u.est.almasMax || 9);
      const brotan = Math.min(Math.max(0, almasMaxT - (u.est.almas || 0)), u.est.semillasAlma);
      u.est.almas = (u.est.almas || 0) + brotan;
      u.est.semillasAlma = 0;
      if (log) log.push(`Semillas de Alma brotan: +${brotan} Alma(s) Brotada(s) (${u.est.almas}/${almasMaxT})`);
    }
  }
  // Fix Futurista (Classes 0.14 L737): la Marca Orbital tarda un turno. Al
  // inicio del turno siguiente detona sobre los enemigos vivos. Si el
  // Futurista cayó o quedó expuesto, la marca se cancela sin daño.
  if (u.est.caido || u.est.moribundo) _limpiarEstadoCaido(u);
  if (u.est.caido || u.est.expuesto) {
    delete u.est.marcaOrbitalPendiente;
  } else if (u.est.marcaOrbitalPendiente) {
    const mo = u.est.marcaOrbitalPendiente;
    delete u.est.marcaOrbitalPendiente;
    const vivos = _enemigosVivosDe(u, null, reglas);
    if (!vivos.length) {
      if (log) log.push(`${u.pj.nombre}: Marca Orbital no encuentra objetivos vivos`);
    } else {
      let rsOrb;
      if (vivos.length > 1) {
        rsOrb = resolverAtaqueArea(u, vivos, mo.optsAtaque, reglas, mo.turno);
      } else {
        rsOrb = [resolverAtaque(u, vivos[0], Object.assign({}, mo.optsAtaque, { area: false }), reglas, mo.turno)];
      }
      for (const rr of rsOrb) {
        if (rr && rr.log && rr.log.length && log) for (const l of rr.log) log.push(l);
      }
      if (log) log.push(`${u.pj.nombre}: Marca Orbital detona sobre ${vivos.map(x => x.pj.nombre).join(", ")}`);
    }
  }
  // Fix 8 + Classes 0.14 (L694-L771): al empezar el turno se reinicia el
  // contador de cambios y se sincronizan las piezas persistentes activas
  // (Torreta de Hombro, Polímeros) para que sigan ocupando su ranura.
  u.est.cambiosPiezaTurno = 0;
  u.est.cambiosEnOperacionRestantes = 0;
  _sincronizarPiezasPersistentes(u);
  // Fix 8: Defensas Adaptativas recuperan 1 inmunidad al inicio del turno si
  // el Futurista no tiene ninguna y la pieza sigue equipada (o cabe en una
  // ranura libre). Si otra pieza la expulsó, no concede inmunidad.
  const inmInicio = hookConocidoDe(u, "inmunidadInicioTurno");
  const piezasEq = u.est.piezasEquipadas;
  if (inmInicio > 0 && (u.est.inmunidades || 0) === 0
    && !(u.est.piezasDestruidas && u.est.piezasDestruidas.defensas_adaptativas)
    && (piezasEq.indexOf("defensas_adaptativas") >= 0
      || piezasEq.length < slotsPiezaDe(u))) {
    if (piezasEq.indexOf("defensas_adaptativas") < 0) {
      piezasEq.push("defensas_adaptativas");
    }
    u.est.piezasUsadas = piezasEq.length;
    u.est.inmunidades = Math.min(u.est.maxInmunidades || 3, inmInicio);
    if (log) log.push(`${u.pj.nombre}: Defensas Adaptativas +${u.est.inmunidades} inmunidad (ranura ${u.est.piezasUsadas}/${slotsPiezaDe(u)})`);
  }
  if (reglas && reglas.modoCarbon) {
    // El escudo temporal protege durante el turno rival y expira al inicio
    // del siguiente turno propio; los contadores comprados se reinician.
    u.est.escudoTemp = 0;
    u.est.rcGastadoTurno = 0;
    u.est.tandemUsado = false;
    u.est.tandemUsados = 0;
    u.est.fundicionUsada = false;
    u.est.fuegoApoyoUsadoCiclo = false;
    u.est.exhalacionUsada = false;
    u.est.extraAATurno = 0;
    u.est.alasBloqueoTurno = false;
    u.est.trampaDisparadaTurno = false;
    u.est.paredesSandwich = 0;
    if (!u.est.prision) u.est.inmovilizado = false;
    if (u.est.almaTransmigrada) u.est.almaTransmigrada = false;
    if (u.est.buffs.tentacionTurno) delete u.est.buffs.tentacionTurno;
    if (u.est.buffs.matrizEjecucion) delete u.est.buffs.matrizEjecucion;
    if (u.est.buffs.cavernaActiva) delete u.est.buffs.cavernaActiva;
    if (u.est.buffs.descuentoFlujoAP) delete u.est.buffs.descuentoFlujoAP;
    if (u.est.buffs.fusionEspiritual) {
      delete u.est.buffs.fusionEspiritual;
    }
    if (u.est.buffs.granEspirituTurnos > 0) {
      u.est.buffs.granEspirituTurnos--;
      if (u.est.buffs.granEspirituTurnos <= 0) delete u.est.buffs.granEspirituTurnos;
    }
    if (u.est.pozoTurnos > 0) {
      u.est.pozoTurnos--;
      if (u.est.pozoTurnos <= 0) u.est.pozoActivo = false;
    }
    if (u.est.pozoProtector) {
      u.est.pozoProtector.turnos--;
      if (u.est.pozoProtector.turnos <= 0) delete u.est.pozoProtector;
    }
    if (u.est.preservarComboTurno) {
      u.est.preservarComboTurno = false;
    } else if (u.est.comboCount > 0) {
      u.est.comboCount = 0;
    }
    // Wave 2A: resets y efectos persistentes de Fenix / Arquitecto-F.
    if (pasivaSimDe(u, "lenaRS") > 0) u.est.lenaRS = 0;
    if (u.est.buffs.combustionPuraAzul) delete u.est.buffs.combustionPuraAzul;
    if (u.est.buffs.combustionPuraRojo) delete u.est.buffs.combustionPuraRojo;
    if (u.est.tornadoFuegoPendiente) {
      const tF = u.est.tornadoFuegoPendiente;
      delete u.est.tornadoFuegoPendiente;
      const objTF = (tF.foe && tF.foe.est && !tF.foe.est.caido)
        ? tF.foe : _enemigosVivosDe(u, null, reglas)[0];
      if (objTF && !u.est.caido) {
        danoDirecto(u, objTF, 60, "fuego", reglas, log, { sinHerida: true });
        if (log) log.push(`Tornado de Fuego de ${u.pj.nombre} vuelve a golpear a ${objTF.pj.nombre} (60 fuego)`);
      }
    }
    if (Array.isArray(u.est.llamaradasPendientes) && u.est.llamaradasPendientes.length) {
      const llaP = u.est.llamaradasPendientes.splice(0);
      for (const lla of llaP) {
        const objL = (lla.foe && lla.foe.est && !lla.foe.est.caido)
          ? lla.foe : _enemigosVivosDe(u, null, reglas)[0];
        if (!objL) continue;
        danoDirecto(u, objL, 30, "fuego", reglas, log, { sinHerida: true });
        if (log) log.push(`Llamarada de ${u.pj.nombre}: ${objL.pj.nombre} sigue ardiendo (30 fuego)`);
      }
    }
    if (pasivaSimDe(u, "fogata") > 0) {
      const aliFog = aliadoMasHerido(u);
      if (aliFog) {
        aliFog.est.buffs = aliFog.est.buffs || {};
        aliFog.est.buffs.auraPrestada = posturaFenixDe(u);
        if (log) log.push(`Fogata: ${u.pj.nombre} comparte Aura de Llamas con ${aliFog.pj.nombre}`);
      }
    }
    if (u.est.escultura && (u.est.escultura.inmunidades || 0) > 0 && !u.est.caido) {
      const objEsc = _enemigosVivosDe(u, null, reglas)[0];
      if (objEsc) {
        const rEsc = resolverAtaque(u, objEsc, {
          defensa: "auto", accion: "as", tipoDano: "contundente",
          perfil: valoresArma(u.pj, reglas).valores.slice(),
          esReaccion: true, habilidadId: "escultura",
        }, reglas, "escultura");
        if (rEsc && rEsc.log) for (const lEsc of rEsc.log) log.push(lEsc);
        resolverMovimientoForzado(u, objEsc, 6, {}, reglas, log);
        if (log) log.push(`Escultura de ${u.pj.nombre}: golpe desarmado + Retroceso 6 (${objEsc.pj.nombre})`);
      }
    }
    if (u.pj && u.pj.enemigo && RNG() < 0.25) {
      const portadorTun = _enemigosVivosDe(u, null, reglas).find(a => a && a.est && a.est.tuneladoraActiva);
      if (portadorTun) {
        portadorTun.est.tuneladoraActiva = false;
        if (log) log.push(`${u.pj.nombre} destruye la Tuneladora de ${portadorTun.pj.nombre}`);
      }
    }
    // El familiar desaparece cuando sus inmunidades llegan a cero.
    if (u.est.familiarInvocadoUnaVez && (u.est.familiarInmunidades || 0) <= 0) {
      u.est.familiarActivo = false;
      u.est.familiarUnidad = null;
    }
    // Calamidad activa: si se mueve o inicia turno junto a enemigos, inflige 30 químico.
    if (u.est.calamidadActiva && !u.est.caido && !u.est.expuesto) {
      const rivalesCal = _enemigosVivosDe(u, null, reglas);
      if (rivalesCal.length) {
        danoDirecto(u, rivalesCal[0], 30, "quimico", reglas, log);
        if (log) log.push(`Calamidad de ${u.pj.nombre}: arrasa a ${rivalesCal[0].pj.nombre} (30 químico)`);
      }
    }
    // Relojes de Bolsillo programados (Cronomante): detonan al inicio del turno.
    if (Array.isArray(u.est.relojesPendientes) && u.est.relojesPendientes.length && !u.est.caido) {
      const pendientes = u.est.relojesPendientes.splice(0);
      for (const rel of pendientes) {
        const obj = (rel.foe && !rel.foe.est.caido) ? rel.foe : _enemigosVivosDe(u, null, reglas)[0];
        if (!obj) continue;
        danoDirecto(u, obj, 90, "arcano", reglas, log);
        aplicarEE(obj, "paralisis", potEEPara(u, "paralisis", 4, reglas), reglas, log, { ignoraInmunidad: true });
        if (log) log.push(`Reloj de Bolsillo de ${u.pj.nombre} detona sobre ${obj.pj.nombre}: 90 arcano + Parálisis 4`);
      }
    }
    // Espectros de Día del Juicio (Segador): cada espectro ataca al inicio de turno por 50 químico + Terror 1.
    if ((u.est.espectros || 0) > 0 && !u.est.caido) {
      const rivalesEsp = _enemigosVivosDe(u, null, reglas);
      for (let ei = 0; ei < u.est.espectros && rivalesEsp.length; ei++) {
        const obj = rivalesEsp[ei % rivalesEsp.length];
        if (!obj || obj.est.caido) continue;
        const rEsp = resolverAtaque(u, obj, {
          defensa: "auto", accion: "as", tipoDano: "quimico",
          perfil: [50, 0, 0], aplicaEE: "terror", eePot: 1, esReaccion: true,
        }, reglas, "espectro:" + ciclo);
        if (log) log.push(`Espectro de ${u.pj.nombre} ataca a ${obj.pj.nombre}: ${rEsp.aAG + rEsp.aPS} químico`);
      }
    }
  }
  if (u.est.ps > 0) delete u.est._almaGenerada;
  u.est.acciones = { ap: true, as: true, apExtra: false };
  // Carbono: los contadores de acciones compradas e instantáneos se reinician
  // al empezar el turno del personaje.
  u.est.aaUsadas = 0;
  u.est.instantUsados = {};
  u.est.rcPorDano = { acum: 0, ganado: 0 };
  // Movimiento táctico: reinicia presupuesto y reacción de oportunidad.
  u.est.movUsado = 0;
  u.est.sprintActivo = false;
  u.est.sprint = false;
  u.est.retiradaTurno = false;
  // Exposición ML: estado táctico y de piezas con uso por turno.
  u.est.retiradaDistancia = false;
  u.est.aproximacionTurno = false;
  u.est.ventajaAprox = 0;
  u.est.torretaDisparadaTurno = false;
  u.est.colmenaUsadaTurno = false;
  u.est.oportunidadUsada = false;
  u.est.interrumpido = false;
  u.est.ventajaDef = u.est.buffs.ventajaDef || 0;
  if (u.est.buffs.hipercarga) {
    delete u.est.buffs.hipercarga;
    delete u.est.buffs.aguanteGratis;
    log.push(`${u.pj.nombre} deja de estar en Hipercarga`);
  }
  if (u.est.buffs.formaTormenta) {
    delete u.est.buffs.formaTormenta;
    delete u.est.buffs.bonoDano;
    delete u.est.buffs.bonoEEPot;
    log.push(`${u.pj.nombre} sale de Forma Tormenta`);
  }
  if (u.est.derribado) {
    u.est.derribado = false;
    log.push(`${u.pj.nombre} se levanta`);
  }
  if (!tieneEE(u, "cansancio")) {
    const agAntes = u.est.ag;
    u.est.ag = Math.min(u.d.agMax, u.est.ag + u.d.recup);
    log.push(`${u.pj.nombre} recupera ${u.d.recup} AG`);
    registrarCuracionRecibida(u, "AG", u.est.ag - agAntes);
  } else {
    log.push(`${u.pj.nombre} no recupera AG (Cansancio)`);
  }
  if (u.est.moribundo && !u.est.caido && u.est.ps < 0) {
    const c = Math.max(1, Math.round(Math.max(1, u.d.umbral) * reglas.moribundoRecupPct / 100));
    u.est.ps = Math.min(0, u.est.ps + c);
    log.push(`${u.pj.nombre} estabiliza ${c} PS (moribundo: ${u.est.ps})`);
  }
  // Fix 5 (Carbono): al estabilizarse en 0+ PS se levanta de Moribundo con
  // 1 recuperación de AG y deja de estar expuesto.
  if (reglas && reglas.modoCarbon && u.est.moribundo && !u.est.caido && u.est.ps >= 0) {
    u.est.moribundo = false;
    u.est.expuesto = false;
    u.est.ag = Math.min(u.d.agMax, u.d.recup);
    if (log) log.push(`${u.pj.nombre} se levanta de Moribundo (${u.est.ps} PS, ${u.est.ag} AG)`);
  }
  if (reglas.rcModo === "propuesta") {
    // Modo Carbono (Ánima): RC pasivo universal para todos los arquetipos.
    // rcMax 6..8 => 0 RC/turno; 9..11 => 1; 12..14 => 2; 15..17 => 3; 18..20 => 4; 21 => 5.
    let renta = (reglas.modoCarbon && esModoAnima(u.pj))
      ? Math.max(0, u.d.rcRegen || 0)
      : u.d.rcRenta;
    const rcAntes = u.est.rc;
    u.est.rc = Math.min(u.d.rcMax, u.est.rc + renta);
    const ganRC = u.est.rc - rcAntes;
    const sobranteRC = Math.max(0, rcAntes + renta - u.d.rcMax);
    if (ganRC > 0) log.push(`${u.pj.nombre} +${ganRC} RC (${u.est.rc}/${u.d.rcMax})`);
    // Exhalacion Psiquica (Psionico): el RC que se perderia estando lleno se
    // redirige al aliado vivo con menos RC.
    if (sobranteRC > 0) _exhalacionPsiquicaCarbon(u, sobranteRC, reglas, log);
  } else {
    let renta = reglas.catalizacion ? reglas.catalizacionPorTurno : 0;
    if (reglas.racimoArquetipo && u.pj.enemigo === undefined) {
      if (u.pj.arquetipo === "Especialista") renta += reglas.especialistaRCPasivo;
    }
    if (renta) { u.est.rc = Math.min(u.d.rcMax, u.est.rc + renta); log.push(`${u.pj.nombre} +${renta} RC`); }
  }
  for (const id of Object.keys(u.est.eeActivos)) {
    // Carbono: la caducidad se resuelve al FINAL del turno (`finTurno`).
    if (reglas && reglas.modoCarbon) break;
    if (reglas.eeDecaePorTurno) {
      u.est.eeActivos[id]--;
      if (u.est.eeActivos[id] <= 0) {
        let prorrogado = false;
        if (reglas && reglas.modoCarbon && u.pj && u.pj.enemigo
          && !(u.est.eeProrrogados && u.est.eeProrrogados[id])) {
          const rivales = _enemigosVivosDe(u, null, reglas);
          const crono = rivales.find(r => !r.est.caido && !r.est.expuesto && habilidadDe(r, "prorroga") && r.est.rc >= _rcEfectivoCarbon(r, 3));
          if (crono) {
            const hPro = habilidadDe(crono, "prorroga");
            const pick = _elegirReaccionCarbon(crono, u, [hPro], "al_expirar_ee", reglas, log);
            if (pick) {
              gastarRC(crono, _rcEfectivoCarbon(crono, 3), log, hPro.nombre + " (reacción)");
              u.est.eeActivos[id] = 1;
              u.est.eeProrrogados = u.est.eeProrrogados || {};
              u.est.eeProrrogados[id] = true;
              prorrogado = true;
              crono.est.stats.habilidadesUsadas = (crono.est.stats.habilidadesUsadas || 0) + 1;
              crono.est.stats.reacciones = (crono.est.stats.reacciones || 0) + 1;
              log.push(`Reacción ${hPro.nombre} de ${crono.pj.nombre}: extiende ${nombreEE(u, id)} en ${u.pj.nombre} 1 turno`);
            }
          }
        }
        if (!prorrogado) {
          delete u.est.eeActivos[id];
          if (u.est.eeProrrogados) delete u.est.eeProrrogados[id];
          // 0.14 (Parálisis): al expirar se libera la inmovilización, salvo que
          // siga agarrado o atrapado.
          if (id === "paralisis" && reglas && reglas.modoCarbon
            && !u.est.agarrado && !(u.est.atrapadoTurnos > 0)) {
            u.est.inmovilizado = false;
          }
          log.push(`${u.pj.nombre} se recupera de ${nombreEE(u, id)}`);
        }
      }
    }
  }
  if (u.est.buffs && u.est.buffs.ventajaDefCiclos != null) {
    u.est.buffs.ventajaDefCiclos--;
    if (u.est.buffs.ventajaDefCiclos <= 0) { u.est.ventajaDef = 0; u.est.buffs.ventajaDef = 0; }
  }
  u.est.expuesto = u.est.ag <= 0;
  if (!(reglas && reglas.modoCarbon) && u.est.atrapadoTurnos != null && u.est.atrapadoTurnos > 0) {
    u.est.atrapadoTurnos--;
    if (u.est.atrapadoTurnos <= 0) {
      u.est.atrapadoCifra = 0;
      if (!u.est.agarrado && !tieneEE(u, "paralisis") && !u.est.prision) u.est.inmovilizado = false;
      log.push(`${u.pj.nombre} se libera de Atrapado`);
    }
  }
}

// Regla usuario: "te recuperas de los Efectos de Estado al final de tu
// siguiente turno". `finTurno` cierra el turno propio y caduca las EE (Carbono).
function finTurno(u, reglas, log) {
  if (u && u.est) u.est._prisionResuelta = false;
  if (!u || !u.est) return;
  // Idempotente dentro del mismo cierre de turno.
  if (u.est.enTurnoActivo === false) return;
  u.est.enTurnoActivo = false;
  u.est.objetivoTurno = null;
  // Wave 2B: los contadores de turno no arrastran ventajas al siguiente.
  u.est.flanqueoReposicion = 0;
  u.est.efectoCadenaTurno = 0;
  u.est.efectoCadenaExtra = 0;
  u.est.intercaladoObjetivo = null;
  u.est.intercaladoCount = 0;
  delete u.est._postHit;
  if (reglas && reglas.modoCarbon && !u.est.caido) {
    const nuevos = u.est.eeNuevosTurno || {};
    if (reglas.eeDecaePorTurno) {
      for (const id of Object.keys(u.est.eeActivos)) {
        // Aplicada durante el propio turno: se queda un turno más y caduca en
        // el siguiente `finTurno` (se elimina la marca).
        if (nuevos[id]) {
          delete u.est.eeNuevosTurno[id];
          continue;
        }
        u.est.eeActivos[id]--;
        if (u.est.eeActivos[id] <= 0) {
          let prorrogado = false;
          if (u.pj && u.pj.enemigo
            && !(u.est.eeProrrogados && u.est.eeProrrogados[id])) {
            const rivales = _enemigosVivosDe(u, null, reglas);
            const crono = rivales.find(r => !r.est.caido && !r.est.expuesto
              && habilidadDe(r, "prorroga") && r.est.rc >= _rcEfectivoCarbon(r, 3));
            if (crono) {
              const hPro = habilidadDe(crono, "prorroga");
              const pick = _elegirReaccionCarbon(crono, u, [hPro], "al_expirar_ee", reglas, log);
              if (pick) {
                gastarRC(crono, _rcEfectivoCarbon(crono, 3), log, hPro.nombre + " (reacción)");
                u.est.eeActivos[id] = 1;
                u.est.eeProrrogados = u.est.eeProrrogados || {};
                u.est.eeProrrogados[id] = true;
                prorrogado = true;
                crono.est.stats.habilidadesUsadas = (crono.est.stats.habilidadesUsadas || 0) + 1;
                crono.est.stats.reacciones = (crono.est.stats.reacciones || 0) + 1;
                if (log) log.push(`Reacción ${hPro.nombre} de ${crono.pj.nombre}: extiende ${nombreEE(u, id)} en ${u.pj.nombre} 1 turno`);
              }
            }
          }
          if (!prorrogado) {
            delete u.est.eeActivos[id];
            if (u.est.eeProrrogados) delete u.est.eeProrrogados[id];
            // 0.14 (Parálisis): al expirar se libera la inmovilización, salvo que
            // siga agarrado o atrapado.
            if (id === "paralisis" && !u.est.agarrado && !(u.est.atrapadoTurnos > 0)) {
              u.est.inmovilizado = false;
            }
            if (log) log.push(`${u.pj.nombre} se recupera de ${nombreEE(u, id)}`);
          }
        }
      }
    }
    // Atrapado también caduca al cerrar el turno, salvo que se aplicara este
    // mismo turno (contador por encima del valor anotado al inicio).
    const aplicadoEsteTurno = (u.est.atrapadoTurnos || 0) > (u.est._atrapadoAlInicio || 0);
    if (!aplicadoEsteTurno && u.est.atrapadoTurnos != null && u.est.atrapadoTurnos > 0) {
      u.est.atrapadoTurnos--;
      if (u.est.atrapadoTurnos <= 0) {
        u.est.atrapadoCifra = 0;
        u.est.prision = null;
        if (!u.est.agarrado && !tieneEE(u, "paralisis") && !u.est.prision) u.est.inmovilizado = false;
        if (log) log.push(`${u.pj.nombre} se libera de Atrapado`);
      }
    }
  }
  // Fix Wave 3: fotografía compacta del estado al cerrar el turno. Solo se
  // emite cuando el llamador aporta un log (no altera la resolución).
  if (log) {
    const eesActivas = Object.keys(u.est.eeActivos || {})
      .filter(id => (u.est.eeActivos[id] || 0) > 0)
      .map(id => `${nombreEE(u, id)}(${u.est.eeActivos[id]})`).join(", ");
    const cargasPend = Object.keys(u.est.eeContadores || {})
      .filter(id => (u.est.eeContadores[id] || 0) > 0)
      .map(id => `${nombreEE(u, id)} ${u.est.eeContadores[id]}`).join(", ");
    const extra = [];
    if (eesActivas) extra.push(`EE: ${eesActivas}`);
    if (cargasPend) extra.push(`Cargas: ${cargasPend}`);
    if ((u.est.semillasAlma || 0) > 0 || (u.est.almas || 0) > 0) {
      extra.push(`Semillas ${u.est.semillasAlma || 0}/Almas ${u.est.almas || 0}`);
    }
    if ((Number(u.est.presencias) || 1) > 1 || (Number(u.est.retratos) || 0) > 0) {
      extra.push(`Presencias ${Number(u.est.presencias) || 1}/Retratos ${Number(u.est.retratos) || 0}`);
    }
    if (u.est.vuelo) extra.push("Vuelo");
    if (u.est.retaguardiaDe && u.est.retaguardiaDe.pj) {
      extra.push(`Flanqueando: ${u.est.retaguardiaDe.pj.nombre}`);
    }
    if (u.est.enTerrenoDificil) extra.push("TerrenoDif");
    log.push(`[Fin turno ${u.pj.nombre}] PS ${u.est.ps}/${u.d.psMax} · AG ${u.est.ag}/${u.d.agMax} · RC ${u.est.rc}/${u.d.rcMax}${extra.length ? " · " + extra.join(" · ") : ""}`);
  }
  u.est.eeNuevosTurno = {};
}

function elegirPoder(u, reglas, log) {
  if (tieneEE(u, "rabia")) return null;
  const disponibles = (u.pj.poderes || []).map(id => PODERES.find(p => p.id === id)).filter(Boolean);
  const asequibles = disponibles.filter(p => u.est.rc >= (reglas.rcCostes[String(p.tier)] != null ? reglas.rcCostes[String(p.tier)] : p.rc));
  if (!asequibles.length) return null;
  const cura = asequibles.find(p => p.curaPS && u.est.ps < u.d.psMax * 0.6);
  if (cura) return cura;
  const recup = asequibles.find(p => p.recupsAG && u.est.ag < u.d.agMax * 0.4);
  if (recup) return recup;
  const ataque = asequibles.filter(p => p.tipo === "ataque").sort((a, b) => (b.danoFlat || 0) - (a.danoFlat || 0))[0];
  return ataque || null;
}

function pagarPoder(u, p, reglas, log) {
  const coste = reglas.rcCostes[String(p.tier)] != null ? reglas.rcCostes[String(p.tier)] : p.rc;
  // Un poder con coste de Aguante se paga SOLO con AG (nunca toca RC).
  if (p.costeTipo === "ag") {
    if (u.est.ag < coste) return 0;
    u.est.ag -= coste;
    u.est.stats.agGastado += coste;
    u.est.expuesto = u.est.ag <= 0;
    log.push(`${u.pj.nombre} usa ${p.nombre} (−${coste} AG)`);
  } else {
    if (u.est.rc < coste) return 0;
    // Fix 2: todo gasto de RC pasa por `gastarRC`, de modo que Halo se activa
    // al GASTAR (también al pagar un Poder), nunca al recibir daño o RC.
    gastarRC(u, coste, log, p.nombre);
  }
  if (p.tipo === "utilidad") {
    if (p.curaPS) {
      const c = p.pctPS ? Math.round(u.d.psMax * p.pctPS / 100) : p.curaPS;
      u.est.ps = Math.min(u.d.psMax, u.est.ps + c);
      log.push(`Cura ${c} PS (${u.est.ps}/${u.d.psMax})`);
    }
    if (p.recupsAG) {
      const c = Math.round(u.d.recup * p.recupsAG);
      u.est.ag = Math.min(u.d.agMax, u.est.ag + c);
      log.push(`+${c} AG`);
    }
    if (p.ventajaDef) {
      u.est.ventajaDef = p.ventajaDef;
      u.est.buffs.ventajaDef = p.ventajaDef;
      u.est.buffs.ventajaDefCiclos = 2;
    }
    if (p.accionExtra) u.est.acciones.ap = true;
  }
  return coste;
}

// Peso actual equipado por una unidad PJ (para calculo de AA maximas por Carga).
function pesoActualUnidadCarbon(u) {
  if (!u || !u.pj || u.pj.enemigo) return 0;
  if (u.pj.pesoEquipoLibre != null) return Math.max(0, Number(u.pj.pesoEquipoLibre) || 0);
  const arm = armaduraDePJ(u.pj);
  const esc = escudoDePJ(u.pj);
  const arma = armaDePJ(u.pj);
  return (arm && Number(arm.peso) || 0)
    + (esc && Number(esc.peso) || 0)
    + (arma && Number(arma.peso) || 0);
}

// Máximo de acciones adicionales compradas por turno segun Carga:
//   · Peso equipado 0–1  → 3 AA
//   · Peso ≤ 50% Carga   → 2 AA
//   · Resto (> 50% Carga) → 1 AA
// (Hiperactividad suma +1, extraTurno suma bonos temporales.)
function maxAATurnoDe(u, reglas) {
  let base;
  if (reglas && reglas.modoCarbon && u && u.pj && !u.pj.enemigo && reglas.maxAAPorCarga !== false) {
    const peso = pesoActualUnidadCarbon(u);
    const cargaMax = Math.max(1, Number(u.pj.carga || cargaMaximaCarbon(u.pj)) || 6);
    if (peso <= 1) base = 3;
    else if (peso <= cargaMax * 0.5) base = 2;
    else base = 1;
  } else {
    base = reglas && reglas.maxAATurno != null ? reglas.maxAATurno : 2;
  }
  const extraTurno = (u && u.est && u.est.extraAATurno) || 0;
  return base + (Number(pasivaSimDe(u, "extraMaxAA")) || 0) + extraTurno;
}

// Pago de acción de una habilidad. Soporta el contrato Carbono:
//   · `alternativa:false` exige AP y AS a la vez.
//   · `ap:2` se paga con AP+APExtra (Hipercarga) o comprando la 2.ª AP con AG
//     (costeAPextra, máximo maxAATurno por turno).
//   · `instant` sin coste de acción se limita a una vez por turno.
// En modo legacy conserva la secuencia histórica AP → AS.
// Fix 3b: todo ataque de arma canónico 30/45/60 se paga con AP **o** AS
// (alternativa), para todas las clases, sin excepciones por RC. El contrato
// de datos `alternativa:false` se normaliza en el motor para estos perfiles.
function esAtaqueArmaCanonico(h) {
  return !!(h && h.perfilArma && h.dano
    && Number(h.dano.bas) === 30 && Number(h.dano.agr) === 45 && Number(h.dano.crit) === 60);
}

function pagarAccionHabilidad(u, h, preferAP, reglas) {
  const c = (h && h.coste) || {};
  const acc = u.est.acciones;
  if (!acc) return null;

  // Classes 0.14: Reloj de Bolsillo puede lanzarse con 1 AP (1 reloj) o con
  // 2 AP (2 relojes). Equinoccio exige SIEMPRE AP + AS (sin alternativa).
  if (reglas && reglas.modoCarbon && h) {
    if (h.id === "reloj_de_bolsillo") {
      if (acc.ap && acc.apExtra) { acc.ap = false; acc.apExtra = false; return "2AP"; }
      if (acc.ap) { acc.ap = false; return "AP"; }
      return null;
    }
    if (h.id === "equinoccio") {
      if (acc.ap && acc.as) { acc.ap = false; acc.as = false; return "AP+AS"; }
      return null;
    }
  }

  // Cualquier ataque de arma 30/45/60 es alternativa AP/AS aunque los datos
  // declaren `alternativa:false`; el resto de costes conserva su contrato.
  const armaAlternativa = esAtaqueArmaCanonico(h);
  if (c.alternativa === false && !armaAlternativa) {
    if (acc.ap && acc.as) { acc.ap = false; acc.as = false; return "AP+AS"; }
    return null;
  }
  if (c.ap === 2) {
    if (acc.ap && acc.apExtra) { acc.ap = false; acc.apExtra = false; return "2AP"; }
    if (acc.ap && reglas && reglas.modoCarbon) {
      const gasto = costeAACarbon(u, reglas, "ap");
      if (u.est.ag > gasto && (u.est.aaUsadas || 0) < maxAATurnoDe(u, reglas)) {
        acc.ap = false;
        u.est.ag -= gasto;
        u.est.stats.agGastado += gasto;
        u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
        u.est.aaPrincipal60 = (u.est.aaPrincipal60 || 0) + 1;
        u.est.expuesto = u.est.ag <= 0;
        return "2AP";
      }
    }
    return null;
  }
  if (c.as && !c.ap) {
    if (acc.as) { acc.as = false; return "AS"; }
    return null;
  }
  if (c.ap && !c.as) {
    if (acc.ap) { acc.ap = false; return "AP"; }
    return null;
  }
  if (!c.ap && !c.as && h && (h.instant || (reglas && reglas.modoCarbon && (!h.dano || (h.sim && h.sim.imbuir))))) {
    if (u.est.instantUsados && u.est.instantUsados[h.id]) return null;
    if (u.est.instantUsados) u.est.instantUsados[h.id] = true;
    return "INSTANT";
  }
  // Default: alternativa AP+AS o ataque legacy sin flags de acción.
  if (preferAP === false) {
    if (acc.as) { acc.as = false; return "AS"; }
    if (acc.ap) { acc.ap = false; return "AP"; }
  } else {
    if (acc.ap) { acc.ap = false; return "AP"; }
    if (acc.as) { acc.as = false; return "AS"; }
  }
  return null;
}

// Área: la habilidad cubre la zona y no puede esquivarse (solo desviar o
// bloquear con escudo). El dato puede vivir en `h.area` o `h.sim.area`.
function esAreaHabilidad(h) {
  return Boolean(h && (h.area || (h.sim && h.sim.area)));
}

function esZonalHabilidad(h) {
  return Boolean(h && (h.zonal || (h.sim && (h.sim.zonal || h.sim.barrido))));
}

// Wrapper de acción: el zonal consume la AS (AS previa) y resuelve con la
// tirada secuencial de éxitos compartidos.
function zonalCarbon(u, enemigos, opts, reglas, turno) {
  opts = Object.assign({}, opts || {}, { zonal: true, accion: "as", esAS: true });
  if (u && u.est && u.est.acciones && opts.consumirAccion !== false) {
    if (u.est.acciones.as) {
      u.est.acciones.as = false;
    } else {
      // SOTS 0.14: el Ataque Zonal cuesta AS o 20 AG (con overcoste por
      // Aturdimiento). Si la AS ya se gastó, se paga con AG.
      const costeZonalAG = (reglas && reglas.costeZonalAG != null ? reglas.costeZonalAG : 20)
        * multCosteAturdCarbon(u, reglas);
      if (!(u.est.ag >= costeZonalAG)) return null;
      u.est.ag -= costeZonalAG;
      u.est.stats.agGastado = (u.est.stats.agGastado || 0) + costeZonalAG;
      u.est.expuesto = u.est.ag <= 0;
    }
  }
  return resolverZonalCarbon(u, enemigos, opts, reglas, turno);
}

// ── Ataque Zonal CAC (SOTS 0.14) ──────────────────────────────────────
// "Ataque Zonal: cuesta AS o 20 AG, y golpea a 1 criatura adyacente con los
//  éxitos restantes (+1 criatura extra con arma Curva bonusZonal: 1)."
// Requiere un ataque cuerpo a cuerpo normal (AP, o AS si no queda AP) y dos
// rivales vivos como mínimo. El Segador (corte_del_segador) no paga sobrecoste.
function _armaZonalCarbon(u) {
  if (!u || !u.pj || u.pj.enemigo) return null;
  const arma = armaDePJ(u.pj);
  if (!arma || arma.esRango || arma.cac === false) return null;
  return arma;
}

function _tieneCorteSegadorCarbon(u) {
  if (u && u.est && u.est._corteSegador != null) return !!u.est._corteSegador;
  if (typeof habilidadDe === "function" && habilidadDe(u, "corte_del_segador")) return true;
  const pas = (u && u.pj && u.pj.clase && Array.isArray(u.pj.clase.pasivas)) ? u.pj.clase.pasivas : [];
  if (pas.some(p => p && (p.id === "corte_del_segador" || (p.sim && p.sim.corteDelSegador)))) return true;
  const habs = (typeof habilidadesConocidas === "function") ? habilidadesConocidas(u) : [];
  return habs.some(h => h && (h.id === "corte_del_segador" || (h.sim && h.sim.corteDelSegador)));
}

function puedeAtaqueZonalCarbon(u, rivalesVivos, reglas) {
  if (!u || !u.est || !u.pj || u.pj.enemigo) return false;
  if (u.est.caido || u.est.ps <= 0 || u.est.expuesto) return false;
  if (!_armaZonalCarbon(u)) return false;
  const vivos = (Array.isArray(rivalesVivos) ? rivalesVivos : [])
    .filter(e => e && e.est && !e.est.caido && e.est.ps > 0);
  if (vivos.length < 2) return false;
  const acc = u.est.acciones || {};
  if (!acc.ap && !acc.as) return false;
  const costeZonalAG = (reglas && reglas.costeZonalAG != null ? reglas.costeZonalAG : 20)
    * multCosteAturdCarbon(u, reglas);
  // Corte del Segador: los ataques simples CAC ya son zonales sin sobrecoste.
  if (_tieneCorteSegadorCarbon(u)) return true;
  // Ataque AP + sobrecoste AS, o AP + 20 AG si la AS ya se gastó.
  if (acc.ap) return acc.as || u.est.ag >= costeZonalAG;
  // Sin AP: la AS paga el ataque (TEC−2) y el zonal se sufraga con 20 AG.
  return acc.as && u.est.ag >= costeZonalAG;
}

function ejecutarAtaqueZonalCAC(u, foe, rivalesVivos, opts, reglas, log, turno) {
  opts = opts || {};
  log = log || [];
  if (!u || !u.est || !foe || !foe.est || foe.est.caido) return null;
  const vivos = (Array.isArray(rivalesVivos) ? rivalesVivos : [])
    .filter(e => e && e.est && !e.est.caido && e.est.ps > 0);
  if (vivos.indexOf(foe) < 0) vivos.unshift(foe);
  if (vivos.length < 2) return null;
  const acc = u.est.acciones || {};
  const segador = _tieneCorteSegadorCarbon(u);
  const costeZonalAG = (reglas && reglas.costeZonalAG != null ? reglas.costeZonalAG : 20)
    * multCosteAturdCarbon(u, reglas);
  const esAS = opts.esAS != null ? !!opts.esAS : !acc.ap;
  if (esAS && !acc.as) return null;
  if (esAS && !segador && u.est.ag < costeZonalAG) return null;
  if (!esAS && !acc.ap) return null;
  if (!esAS && !segador && !acc.as && u.est.ag < costeZonalAG) return null;
  // Consume la acción de ataque (AP o AS) y el sobrecoste zonal.
  let pagoLbl = "";
  if (esAS) {
    acc.as = false;
    pagoLbl = "AS";
  } else {
    acc.ap = false;
    pagoLbl = "AP";
  }
  if (segador) {
    pagoLbl += " + corte del Segador (zonal gratis)";
  } else if (!esAS && acc.as) {
    acc.as = false;
    pagoLbl += " + AS";
  } else {
    u.est.ag -= costeZonalAG;
    u.est.stats.agGastado = (u.est.stats.agGastado || 0) + costeZonalAG;
    u.est.expuesto = u.est.ag <= 0;
    pagoLbl += ` + ${costeZonalAG} AG`;
  }
  const objetivos = [foe].concat(vivos.filter(e => e !== foe));
  if (log) log.push(`${u.pj.nombre} ejecuta Ataque Zonal (${pagoLbl}: primario + adyacente con éxitos restantes)`);
  const res = resolverZonalCarbon(u, objetivos, Object.assign({}, opts, {
    objetivos: 2,
    esAS,
    accion: esAS ? "as" : "ap",
    zonal: true,
    consumirAccion: false,
  }), reglas, turno);
  if (log && Array.isArray(res)) {
    for (const r of res) {
      if (r && r.objetivo != null) {
        log.push(`  · Zonal → ${r.objetivo}: ${r.aAG + r.aPS} daño (${r.defensa || "sin defensa"}, restan ${r.exitosZonalDespues != null ? r.exitosZonalDespues : 0})`);
      }
    }
  }
  return res;
}

// Una EE solo cuenta como efecto ejecutable de utilidad si aplicarEE la
// procesa (excluye la etiqueta no jugable "invocacion", p. ej. Visión Remota).
function eeEjecutableEnUtilidad(h) {
  if (!h) return false;
  const eeId = (h.ee && h.ee.id) || h.aplicaEE || null;
  if (eeId && normalizarEE(eeId) !== "invocacion") return true;
  return Array.isArray(h.ees)
    && h.ees.some(e => e && e.id && normalizarEE(e.id) !== "invocacion");
}

// Una utilidad/buff solo puede pagar RC/AS si el motor sabe ejecutar algo.
// Evita gastos fantasma de habilidades puramente pasivas mal marcadas.
function tieneEfectoBuffOUtilidad(h) {
  if (!h) return false;
  if (esInvocacionFamiliar(h)) return true;
  if (_esUtilidadCarbonEspecial(h)) return true;
  // Utilidades declaradas como tales (p. ej. Rabia Descontrolada, Pozo
  // Afligidor/Protector) aunque no porten `sim` ni daño propio.
  if (h.utilidad === true) return true;
  const buff = h.sim && h.sim.buff;
  if (buff && ["imbuidoElectrico", "hipercarga", "formaTormenta", "imbuir"].indexOf(buff) >= 0) return true;
  // `sim.curacion: true` (Hambre Espectral) es una curación ejecutable por su
  // handler id; el flag booleano ya no se descarta como no-op.
  const curacionReal = Boolean(h.sim && (h.sim.curacion === true
    || (typeof h.sim.curacion === "number" && h.sim.curacion > 0)));
  return Boolean(h.danoVerdadero != null || eeEjecutableEnUtilidad(h)
    || h.limpiaEE || h.limpiaEEPropia
    || (h.sim && (h.sim.imbuir || h.sim.escudo || curacionReal || h.sim.vuelo
      || h.sim.terror || h.sim.erosion
      || h.sim.rompeEscudoPropio || h.sim.almas || h.sim.inmunidad
      || h.sim.replicaCuracion || h.sim.danoVerdaderoPorAlma
      || h.sim.volCheck || h.sim.provoca || h.sim.inmunidadSiAP
      || h.sim.contadorIniciativa || h.sim.iniciativaEnemiga || h.sim.prorrogaEE
      || h.sim.bucleEpoca || h.sim.reverberacion || h.sim.solsticio
      || h.sim.anulaTurno || h.sim.accionASExtra || h.sim.bonoEEPot
      || h.sim.anacronismo || h.sim.ignoraEscudoProximo
      || h.sim.multiplicacion || h.sim.reposicion || h.sim.adquisicion
      || h.sim.retratosImperfectos || h.sim.reintegracion || h.sim.actoReflejo
      || h.sim.armada || h.sim.efectoCadena || h.sim.potenciacionMental
      || h.sim.controlMental || h.sim.imbuidoAliado || h.sim.posesionDeChill
      || h.sim.posesion || h.sim.catalizacion || h.sim.trance
      || h.sim.gaslightMalo || h.sim.pandemonium || h.sim.creacionTerreno
      || h.sim.tuneladora || h.sim.controlPropiedad || h.sim.placasProtectoras
      || h.sim.escultura || h.sim.combustion || h.sim.controlEntropico
      || h.sim.combustionPura || h.sim.hilos || h.sim.jardinDeSeda || h.sim.jardinSeda
      || h.sim.trampaDeTarantula || h.sim.ascuasAlRecibir
      || h.sim.trampolin || h.sim.ring)));
}

// Rasgos con hook `sim`: suma numérica (o 1 por booleano verdadero). Se lee
// de las pasivas de datos de la clase, nunca del id de clase. Acepta tanto
// una unidad ({ pj, d, est }) como un PJ ({ atrs, clase, ... }).
function pasivaSimDe(u, key) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj || pj.enemigo || !pj.clase) return 0;
  const pasivas = pj.clase.pasivas || [];
  let total = 0;
  for (const p of pasivas) {
    if (!p || !p.sim || p.sim[key] == null) continue;
    // Fix 5: un rasgo de T1/T2/T3 no aporta hooks antes de su gate.
    if (u && u.pj && !habilidadDe(u, p.id)) continue;
    const v = p.sim[key];
    let val = typeof v === "number" ? v : (v ? 1 : 0);
    if (esRepetibleHabilidad(p)) {
      const copias = contarCopiasHabilidadAnima(u, p.id);
      if (copias > 1) val *= copias;
    }
    total += val;
  }
  return total;
}

// ── Wave 2B: Multiple (cuerpo multiple) ──────────────────────────────
// Numero maximo de presencias: 3 base + 1 por copia de Extrapolacion (↻).
function maxPresenciasDe(u) {
  if (!u || !u.est) return 3;
  const base = Number(u.est.maxPresenciasBase) || 3;
  const extra = Number(pasivaSimDe(u, "extrapolacion")) || 0;
  return Math.max(1, base + extra);
}

// Copias extra que cuentan para flanqueo, objetivos de area y peso de blanco.
function copiasExtraMultiple(u) {
  if (!u || !u.est) return 0;
  const pres = Math.max(1, Number(u.est.presencias) || 1);
  const retr = Math.max(0, Number(u.est.retratos) || 0);
  return (pres - 1) + retr;
}

// Movimiento de Colmena (Multiple): cada presencia adicional otorga un ataque
// natural al cerrar el turno. TODAS las copias atacan con AS (Armada solo
// duplica el maximo de presencias; no convierte sus copias en AP). No consumen
// las acciones AP/AS normales de la unidad.
function ejecutarAtaquesPresenciasCarbon(u, foe, reglas, log, ciclo, idx) {
  if (!u || !u.est || !u.pj) return 0;
  if (estaFueraDeCombate(u, reglas) || u.est.expuesto) return 0;
  if (!(pasivaSimDe(u, "colmenaAS") > 0)) return 0;
  const presencias = Math.max(1, Number(u.est.presencias) || 1);
  if (presencias <= 1) return 0;
  let nCopias = presencias - 1;
  const cadena = Math.max(0, Number(u.est.efectoCadenaExtra) || 0);
  if (cadena > 0) {
    nCopias += cadena;
    delete u.est.efectoCadenaExtra;
  }
  const arma = u.pj.enemigo ? null : armaDePJ(u.pj);
  let ataques = 0;
  for (let ci = 0; ci < nCopias; ci++) {
    if (estaFueraDeCombate(u, reglas) || u.est.expuesto) break;
    const target = objetivoAtaqueDe(u, foe, reglas);
    if (!target || !target.est || estaFueraDeCombate(target, reglas)) break;
    const pos = opcionesAtaqueCarbon(u, target, reglas, arma);
    if (!pos || !pos.alcanza) break;
    // Las copias de Armada conservan su AS natural y el arma equipada del
    // Multiple; nunca se convierten en AP.
    const esAS = true;
    const r = resolverAtaque(u, target, {
      defensa: "auto", distancia: pos.distancia, zona: pos.zona,
      accion: "as", esAS,
      aplicaEE: firmaAplicable(u),
    }, reglas, `${ciclo || 0}.${idx || 0}colmena${ci + 1}`);
    if (r && r.log && log) for (const l of r.log) log.push(l);
    if (log) {
      log.push(`Movimiento de Colmena: presencia ${ci + 2}/${presencias} de ${u.pj.nombre} ataca a ${target.pj.nombre} (${esAS ? "AS" : "AP"})`);
    }
    ataques++;
    if (target.est.caido || target.est.ps <= 0) foe = _refrescarRivalGrupo(target, reglas);
  }
  return ataques;
}

function _retribucionCarbon(u, fuente, reglas, log) {
  if (!u || !u.est || u.est.retribucionEnCurso) return false;
  if (pasivaSimDe(u, "retribucion") <= 0) return false;
  if (!fuente || !fuente.est || fuente === u || fuente.est.caido || fuente.est.muerto) return false;
  const coste = Number(reglas && reglas.agPorDefensa) || 20;
  if ((u.est.ag || 0) < coste) return false;
  u.est.retribucionEnCurso = true;
  try {
    u.est.ag -= coste;
    u.est.stats.agGastado += coste;
    u.est.stats.reacciones = (u.est.stats.reacciones || 0) + 1;
    if (log) log.push(`${u.pj.nombre}: Retribuci\u00f3n paga ${coste} AG y contraataca a ${fuente.pj.nombre}`);
    const r = resolverAtaque(u, fuente, {
      defensa: "sin", esReaccion: true, esContraataque: true,
      aplicaEE: u.pj.enemigo ? u.pj.aplicaEE : firmaAplicable(u),
    }, reglas, "retribucion");
    if (r && r.log && log) for (const l of r.log) log.push(l);
    return true;
  } finally {
    u.est.retribucionEnCurso = false;
  }
}

// Forma Trinaria: el cuerpo multiple se reparte entre presencias y retratos.
// Single-target: el golpe alcanza a UNA copia con probabilidad
// (totalCuerpos-1)/totalCuerpos; si alcanza al cuerpo original el dano es
// pleno (sin tope). Un golpe a una copia se limita a 60 y la destruye con
// >= 30 (retrato primero, luego presencia). Area: el original recibe el dano
// pleno y cada copia extra atrapada aporta min(v, 60) al pool y cae con >= 30.
// Retribucion se dispara cuando muere una presencia real.
function _formaTrinariaCarbon(u, v, reglas, log, fuente, opts) {
  opts = opts || {};
  if (!u || !u.est || opts._formaTrinaria) return v;
  if (!(v > 0)) return v;
  const retratos = Math.max(0, Number(u.est.retratos) || 0);
  const pres = Math.max(1, Number(u.est.presencias) || 1);
  const totalCuerpos = pres + retratos;
  if (totalCuerpos <= 1) return v;
  const tope = Math.min(v, 60);

  const destruirCopia = () => {
    if ((Number(u.est.retratos) || 0) > 0) {
      u.est.retratos = Math.max(0, (Number(u.est.retratos) || 0) - 1);
      u.est.presenciasMuertas = (u.est.presenciasMuertas || 0) + 1;
      if (log) log.push(`Forma Trinaria: un retrato de ${u.pj.nombre} se deshace (${u.est.retratos} restantes)`);
      return "retrato";
    }
    if ((Number(u.est.presencias) || 1) > 1) {
      u.est.presencias = Math.max(1, (Number(u.est.presencias) || 1) - 1);
      u.est.presenciasMuertas = (u.est.presenciasMuertas || 0) + 1;
      if (u.est.presencias <= 1) u.est.armadaActiva = false;
      if (log) log.push(`Forma Trinaria: una presencia de ${u.pj.nombre} cae (${u.est.presencias} restantes)`);
      _retribucionCarbon(u, fuente, reglas, log);
      return "presencia";
    }
    return null;
  };

  // Sacrificio / reaccion explicita: una copia intercepta el golpe.
  if (opts.sacrificio || opts.enCopia) {
    if (v >= 30) {
      destruirCopia();
      if (log) log.push(`Forma Trinaria: la copia interceptora de ${u.pj.nombre} cae; dano limitado a ${tope}`);
    } else if (log) {
      log.push(`Forma Trinaria: una copia de ${u.pj.nombre} absorbe el golpe; dano limitado a ${tope}`);
    }
    return tope;
  }

  // Area: el cuerpo original recibe el dano pleno y las copias extra tiradas
  // con `probArea` suman su propio tope al pool compartido.
  if (opts.area) {
    const extras = Math.max(0, (pres - 1) + retratos);
    if (extras <= 0) return v;
    const probExtra = opts.probArea != null ? (Number(opts.probArea) || 0) : 0.40;
    let atrapadas = 0;
    for (let i = 0; i < extras; i++) {
      if (RNG() < probExtra) atrapadas++;
    }
    if (atrapadas <= 0 && opts.areaTodos) atrapadas = 1;
    if (atrapadas <= 0) return v;
    let total = v;
    for (let i = 0; i < atrapadas; i++) {
      total += tope;
      if (v >= 30) destruirCopia();
    }
    if (log) log.push(`Forma Trinaria: ${atrapadas} copia(s) de ${u.pj.nombre} alcanzada(s) por el area (+${atrapadas * tope} dano)`);
    return total;
  }

  // Single-target: sortea cuerpo original vs copia/retrato.
  const pCopia = (totalCuerpos - 1) / totalCuerpos;
  if (RNG() >= pCopia) {
    if (log) log.push(`Forma Trinaria: el golpe alcanza el cuerpo original de ${u.pj.nombre} (${v} de dano)`);
    return v;
  }
  if (v >= 30) {
    destruirCopia();
    if (log) log.push(`Forma Trinaria: el golpe alcanza una copia de ${u.pj.nombre} y la destruye; dano limitado a ${tope}`);
  } else if (log) {
    log.push(`Forma Trinaria: el golpe alcanza una copia de ${u.pj.nombre}; dano limitado a ${tope}`);
  }
  return tope;
}

// Sacrificio: un Multiple aliado intercepta el golpe con una copia.
function _interceptarSacrificioCarbon(u, valor, tipo, reglas, log, fuente, opts) {
  if (!u || !u.est || opts._desdeSacrificio || opts._formaTrinaria) return null;
  if (!(valor > 0) || u.est.caido) return null;
  const coste = _rcEfectivoCarbon ? _rcEfectivoCarbon(u, 1) : 1;
  const cands = _aliadosVivosDe(u, reglas, false);
  const m = cands.find(a => a && a !== u && a.est && !a.est.caido && !a.est.muerto
    && habilidadDe(a, "sacrificio")
    && (Number(a.est.presencias) > 1 || Number(a.est.retratos) > 0)
    && (a.est.rc || 0) >= 1);
  if (!m) return null;
  gastarRC(m, Math.max(1, Math.min(coste, m.est.rc)), log, "Sacrificio (reacci\u00f3n)");
  m.est.stats.reacciones = (m.est.stats.reacciones || 0) + 1;
  if (log) log.push(`Sacrificio: una copia de ${m.pj.nombre} intercepta el golpe dirigido a ${u.pj.nombre}`);
  return aplicarDano(m, valor, tipo, reglas, log, fuente,
    Object.assign({}, opts, { _desdeSacrificio: true, enCopia: true }));
}

// ── Wave 2B: Psionico ───────────────────────────────────────────────
// Gaslight Bueno: retrasa un impacto grave al inicio del siguiente turno.
function _gaslightBuenoCarbon(u, valor, reglas, log) {
  if (!u || !u.est || !(valor > 0)) return false;
  // Override ML: el aliado designado por `target_al` tiene prioridad.
  const _mlGB = (u.est && u.est._aliadoObjetivoML);
  const cands = ((_mlGB && _mlGB.est && !_mlGB.est.caido && !_mlGB.est.muerto) ? [_mlGB] : [])
    .concat([u])
    .concat(_aliadosVivosDe(u, reglas, false).filter(a => a !== _mlGB));
  const psi = cands.find(a => {
    if (!a || !a.est || a.est.caido || !habilidadDe(a, "gaslight_bueno") || a.est.gaslightUsadoTurno) return false;
    const cG = (a.est.buffs && a.est.buffs.trance) ? 0 : 1;
    return (a.est.rc || 0) >= cG;
  });
  if (!psi) return false;
  const coste = (psi.est.buffs && psi.est.buffs.trance) ? 0 : 1;
  const letal = valor >= (u.est.ps + u.est.ag);
  if (valor < 50 && !letal) return false;
  if (coste > 0) gastarRC(psi, coste, log, "Gaslight Bueno (reacci\u00f3n)");
  psi.est.gaslightUsadoTurno = true;
  psi.est.stats.reacciones = (psi.est.stats.reacciones || 0) + 1;
  psi.est.stats.habilidadesUsadas = (psi.est.stats.habilidadesUsadas || 0) + 1;
  u.est.danoDiferidoGaslight = (u.est.danoDiferidoGaslight || 0) + valor;
  if (log) log.push(`Gaslight Bueno: ${valor} de dano sobre ${u.pj.nombre} se retrasan al inicio de su proximo turno`);
  return true;
}

// Exhalacion Psiquica: el RC que se perderia estando lleno va a los aliados con
// menos RC (puede repartirse entre varios aliados si uno se llena).
function _exhalacionPsiquicaCarbon(u, sobrante, reglas, log) {
  if (!u || !u.est || !(sobrante > 0)) return false;
  if (pasivaSimDe(u, "exhalacionPsiquica") <= 0) return false;
  const aliados = _aliadosVivosDe(u, reglas, false).filter(a => a && a.est && !a.est.caido);
  if (!aliados.length) return false;
  let restante = sobrante;
  let totalRedirigido = 0;
  // Override ML: el aliado objetivo designado recibe primero el RC excedente.
  const _mlEx = (u.est && u.est._aliadoObjetivoML);
  if (_mlEx && _mlEx.est && !_mlEx.est.caido && !_mlEx.est.muerto && restante > 0) {
    const room = Math.max(0, (_mlEx.d.rcMax || 0) - (_mlEx.est.rc || 0));
    const dar = Math.min(restante, room);
    if (dar > 0) {
      _mlEx.est.rc = (_mlEx.est.rc || 0) + dar;
      restante -= dar;
      totalRedirigido += dar;
    }
  }
  while (restante > 0) {
    let destino = null;
    for (const a of aliados) {
      if ((a.est.rc || 0) < (a.d.rcMax || 0)) {
        if (!destino || (a.est.rc || 0) < (destino.est.rc || 0)) destino = a;
      }
    }
    if (!destino) break;
    const antes = Number(destino.est.rc) || 0;
    const hueco = Math.max(0, (destino.d.rcMax || 0) - antes);
    const dar = Math.min(restante, hueco);
    if (dar <= 0) break;
    destino.est.rc = antes + dar;
    restante -= dar;
    totalRedirigido += dar;
    if (log) log.push(`Exhalaci\u00f3n Ps\u00edquica: ${dar} RC redirigido a ${destino.pj.nombre}`);
  }
  return totalRedirigido > 0;
}

// Nodos del Tejedor: al impactar a un enemigo paralizado se contagia el nodo.
function _nodosTejedorCarbon(atk, foe, reglas, log, opts) {
  if (!atk || !atk.est || !foe || !foe.est || (opts && opts._desdeNodos)) return false;
  if (pasivaSimDe(atk, "nodosTejedor") <= 0) return false;
  if (!tieneEE(foe, "paralisis")) return false;
  const otro = _enemigosVivosDe(atk, foe, reglas).find(e => e && e !== foe && !e.est.caido && e.est.ps > 0);
  if (!otro) return false;
  danoDirecto(atk, otro, 30, "contundente", reglas, log, { _desdeNodos: true, sinHerida: true });
  aplicarEE(otro, "paralisis", 3, reglas, log);
  if (log) log.push(`Nodos del Tejedor: ${otro.pj.nombre} recibe 30 contundente y Par\u00e1lisis 3`);
  return true;
}

// Mu\u00f1eco de Trapo: al activar Paralisis cambia el estado por Prision FUE 5
// y deja Expuesto al objetivo.
function _munecoDeTrapoCarbon(atk, foe, reglas, log) {
  if (!atk || !atk.est || !foe || !foe.est) return false;
  if (atk.est.munecoUsadoTurno) return false;
  if (!habilidadDe(atk, "muneco_de_trapo")) return false;
  if (!tieneEE(foe, "paralisis")) return false;
  const coste = _rcEfectivoCarbon ? _rcEfectivoCarbon(atk, 3) : 3;
  if ((atk.est.rc || 0) < coste) return false;
  gastarRC(atk, coste, log, "Mu\u00f1eco de Trapo");
  atk.est.munecoUsadoTurno = true;
  delete foe.est.eeActivos.paralisis;
  if (foe.est.eeContadores) foe.est.eeContadores.paralisis = 0;
  aplicarPrision(foe, "FUE", 5, { noRompeColision: true }, log);
  foe.est.expuesto = true;
  foe.est.stats.exposiciones = (foe.est.stats.exposiciones || 0) + 1;
  if (log) log.push(`Mu\u00f1eco de Trapo: ${foe.pj.nombre} queda Expuesto y con Prisi\u00f3n FUE 5`);
  return true;
}

// Acto Reflejo (Multiple): una sola tirada y hasta min(3, presencias) impactos.
function _actoReflejoCarbon(u, foe, h, reglas, log, opts) {
  opts = opts || {};
  if (!u || !u.est || !foe || !foe.est || foe.est.caido) return null;
  const costeRC = 3;
  if (!opts.yaPagoRC && (u.est.rc || 0) < (_rcEfectivoCarbon ? _rcEfectivoCarbon(u, costeRC) : costeRC)) return null;
  let pago = opts.accion || null;
  if (!opts.yaPagoAccion) {
    pago = pagarAccionHabilidad(u, h, opts.preferAP !== false, reglas);
    if (!pago) return null;
  }
  if (!opts.yaPagoRC) gastarRC(u, _rcEfectivoCarbon(u, costeRC), log, h.nombre);
  u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
  const n = Math.max(1, Math.min(3, Number(u.est.presencias) || 1));
  const arma = u.pj.enemigo ? null : armaDePJ(u.pj);
  const perfil = u.pj.enemigo ? valoresEnemigo(u.pj, reglas) : valoresArma(u.pj, reglas).valores;
  const tipo = (arma && arma.tipo) || h.tipoDano || "contundente";
  const accion = String(pago || "ap").toLowerCase();
  let r = resolverAtaque(u, foe, {
    perfil, habilidadId: "acto_reflejo", accion, esAS: accion === "as",
    tipoDano: tipo, ventajaExtra: Number(opts.ventajaExtra) || 0,
  }, reglas, opts.turno);
  let impactos = (r && r.tier && r.tier !== "fallo" && !r.defendido) ? 1 : 0;
  if (impactos > 0) {
    for (let i = 1; i < n; i++) {
      if (foe.est.caido || foe.est.ps <= 0) break;
      const ri = resolverAtaque(u, foe, {
        perfil, tipoDano: tipo, defensa: "sin", esReaccion: true,
        tiroAtacante: r.tiroAtacante, aplicaEE: null,
      }, reglas, opts.turno);
      if (ri && ri.log && log) for (const l of ri.log) log.push(l);
      if (ri && ri.tier && ri.tier !== "fallo") impactos++;
    }
  }
  r = r || { tier: "fallo", dano: null, aAG: 0, aPS: 0, log };
  r.impactos = impactos;
  if (log) log.push(`Acto Reflejo: ${impactos} impacto(s) de ${u.pj.nombre} sobre ${foe.pj.nombre}`);
  return r;
}

// Utilidades activas de las clases Wave 2B. Devuelve true si la habilidad ya
// resolvio su efecto, null si no es una utilidad Wave 2B.
function _usarUtilidadWave2B(u, foe, h, reglas, log, accionPagada) {
  if (!u || !u.est || !h || !h.sim) return null;
  const esAP = String(accionPagada || "").toUpperCase() === "AP";
  const tiro = (pool) => tirar(Math.max(1, Number(pool) || 1), {}, reglas || REGLAS_DEF);
  if (h.sim.actoReflejo) {
    _actoReflejoCarbon(u, foe, h, reglas, log, {
      yaPagoAccion: true, yaPagoRC: true, accion: String(accionPagada || "ap").toLowerCase(),
    });
    return true;
  }

  // ── Tejedor ──────────────────────────────────────────────────────
  if (h.sim.hilos) {
    const tAtk = tiro(statTECDe(u));
    const tDef = tiro(statTECDe(foe));
    if (tAtk.exitos > tDef.exitos || (tAtk.exitos === tDef.exitos && tAtk.seises > tDef.seises)) {
      const fAtk = tiro(u.pj.atrs.FUE || 3);
      const fDef = tiro(foe.pj.atrs.FUE || 3);
      if (fAtk.exitos >= fDef.exitos) {
        aplicarPrision(foe, "FUE", 1, {}, log);
        log.push(`${h.nombre}: ${foe.pj.nombre} queda apresado por los hilos`);
      } else {
        danoDirecto(u, foe, 30, "contundente", reglas, log);
        log.push(`${h.nombre}: lanza un objeto (30 contundente) al ganar la puja de FUE`);
      }
    } else {
      log.push(`${h.nombre}: ${foe.pj.nombre} rompe los hilos`);
    }
    return true;
  }
  if (h.sim.jardinDeSeda) {
    foe.est.jardinSeda = true;
    foe.est.jardinSedaDueno = u.pj.nombre;
    if (!unidadVuelaCarbon(foe)) foe.est.enTerrenoDificil = true;
    log.push(`${h.nombre}: el suelo alrededor de ${foe.pj.nombre} queda cubierto de seda`);
    return true;
  }
  if (h.sim.trampaDeTarantula) {
    const objetivos = _enemigosVivosDe(u, foe, reglas).filter(e => e && e.est && !e.est.caido);
    const n = Math.max(1, objetivos.length);
    const dano = 30 + 30 * (n - 1);
    for (const obj of objetivos) {
      danoDirecto(u, obj, dano, "contundente", reglas, log);
      aplicarEE(obj, "paralisis", 3, reglas, log);
    }
    log.push(`${h.nombre}: ${n} afectado(s), ${dano} contundente y Par\u00e1lisis 3 a cada uno`);
    return true;
  }
  // ── Multiple ─────────────────────────────────────────────────────
  if (h.sim.multiplicacion) {
    const max = maxPresenciasDe(u);
    const actual = Math.max(1, Number(u.est.presencias) || 1);
    const n = esAP ? Math.max(0, max - actual) : 1;
    u.est.presencias = Math.min(max, actual + n);
    log.push(`${h.nombre}: ${u.pj.nombre} pasa a ${u.est.presencias}/${max} presencias`);
    return true;
  }
  if (h.sim.reposicion) {
    u.est.flanqueoReposicion = (u.est.flanqueoReposicion || 0) + 1;
    u.est.flanqueoPct = (u.est.flanqueoPct || 0) + 15;
    log.push(`${h.nombre}: +1 ventaja de flanqueo (+15%) este turno`);
    return true;
  }
  if (h.sim.adquisicion) {
    const _mlAdq = (u.est && u.est._aliadoObjetivoML);
    const aliado = (_mlAdq && _mlAdq.est && !_mlAdq.est.caido && !_mlAdq.est.muerto)
      ? _mlAdq
      : (_aliadosVivosDe(u, reglas, false)
        .filter(a => a && a.est && !a.est.caido)
        .sort((a, b) => (b.est.ps || 0) - (a.est.ps || 0))[0] || u);
    aliado.est.asExtraPendiente = (aliado.est.asExtraPendiente || 0) + 1;
    aliado.est.buffs = aliado.est.buffs || {};
    aliado.est.buffs.adquisicion = true;
    log.push(`${h.nombre}: ${aliado.pj.nombre} actua como presencia temporal (+1 AS, cuenta para Flanqueo)`);
    return true;
  }
  if (h.sim.retratosImperfectos) {
    if (u.est.ps <= 120) {
      log.push(`${h.nombre}: requiere mas de 120 PS`);
      return true;
    }
    u.est.ps -= 60;
    u.est.retratos = (u.est.retratos || 0) + 2;
    log.push(`${h.nombre}: 2 retratos creados (60 PS); total ${u.est.retratos}`);
    return true;
  }
  if (h.sim.reintegracion) {
    const muertas = Math.max(0, Number(u.est.presenciasMuertas) || 0);
    if (muertas <= 0) {
      log.push(`${h.nombre}: no hay presencias muertas que reintegrar`);
      return true;
    }
    u.est.presenciasMuertas = 0;
    const cura = muertas * 30;
    const ag = muertas * 10;
    curarPS(u, cura, log, h.nombre);
    u.est.ag = Math.min(u.d.agMax, u.est.ag + ag);
    log.push(`${h.nombre}: ${muertas} presencia(s) -> +${cura} PS y +${ag} AG`);
    return true;
  }
  if (h.sim.armada) {
    const max = maxPresenciasDe(u);
    u.est.maxPresenciasArmada = max * 2;
    u.est.presencias = max * 2;
    u.est.armadaActiva = true;
    log.push(`${h.nombre}: ${max * 2} presencias armadas (cada copia ataca con AS y el arma equipada)`);
    return true;
  }
  if (h.sim.efectoCadena) {
    const pres = Math.max(1, Number(u.est.presencias) || 1);
    u.est.efectoCadenaTurno = pres;
    u.est.efectoCadenaExtra = (Number(u.est.efectoCadenaExtra) || 0) + pres;
    log.push(`${h.nombre}: cada presencia gana +1 AS este turno`);
    return true;
  }
  // ── Psionico ─────────────────────────────────────────────────────
  const _tiroMEN = (actor) => {
    const esCelMEN = esStatCelestial(actor, "MEN");
    return tirar(Math.max(1, Number(actor && actor.pj && actor.pj.atrs && actor.pj.atrs.MEN) || 3),
      esCelMEN ? { statPlus: true } : {}, reglas || REGLAS_DEF);
  };
  const _scoreOfensivo = (a) => {
    if (!a || !a.pj) return 0;
    const vals = a.pj.enemigo ? valoresEnemigo(a.pj, reglas) : valoresArma(a.pj, reglas).valores;
    const sumD = (vals && vals.length ? (vals[0] + vals[1]) : 80);
    return sumD + (statTECDe(a) || 3) * 15;
  };
  const _mejorAliadoOfensivo = (filtro) => {
    // Override del piloto ML (`target_al`): manda sobre el score automático.
    const _mlOf = (u.est && u.est._aliadoObjetivoML);
    if (_mlOf && _mlOf.est && !_mlOf.est.caido && !_mlOf.est.muerto
      && (!filtro || filtro(_mlOf))) return _mlOf;
    const vivos = _aliadosVivosDe(u, reglas, false)
      .filter(a => a && a.est && !a.est.caido && (!filtro || filtro(a)));
    vivos.sort((a, b) => _scoreOfensivo(b) - _scoreOfensivo(a));
    return vivos[0] || null;
  };
  if (h.sim.potenciacionMental) {
    const t = _tiroMEN(u);
    const exitos = Math.max(0, t.exitos || 0);
    const aliado = _mejorAliadoOfensivo(a => !(a.est.buffs && (a.est.buffs.ventajaProximoAtaque || 0) >= 3))
      || _mejorAliadoOfensivo() || u;
    aliado.est.buffs = aliado.est.buffs || {};
    const profs = esAP ? Math.floor(exitos / 2) : 0;
    const vents = esAP ? (exitos - profs * 2) : exitos;
    if (vents > 0) aliado.est.buffs.ventajaProximoAtaque = (aliado.est.buffs.ventajaProximoAtaque || 0) + vents;
    if (profs > 0) aliado.est.buffs.potenciacionProf = (aliado.est.buffs.potenciacionProf || 0) + profs;
    log.push(`${h.nombre}: +${vents} ventaja al proximo ataque de ${aliado.pj.nombre}${profs > 0 ? ` (+${profs} proficiencia)` : ""}`);
    return true;
  }
  if (h.sim.controlMental) {
    const tM = _tiroMEN(u);
    const tV = tirar(foe.pj.atrs.VOL || 3, { statPlus: esStatCelestial(foe, "VOL") }, reglas || REGLAS_DEF);
    if (tM.exitos > 0 && (tM.exitos > tV.exitos || (tM.exitos === tV.exitos && tM.seises > tV.seises))) {
      aplicarEE(foe, "rabia", tM.exitos, reglas, log);
      log.push(`${h.nombre}: ${foe.pj.nombre} cae en Rabia (${tM.exitos})`);
    } else {
      log.push(`${h.nombre}: ${foe.pj.nombre} resiste con VOL`);
    }
    return true;
  }
  if (h.sim.imbuidoAliado && h.sim.imbuir) {
    const destino = _mejorAliadoOfensivo(a => !(a.est.buffs && a.est.buffs.imbuir))
      || (!(u.est.buffs && u.est.buffs.imbuir) ? u : (_mejorAliadoOfensivo() || u));
    destino.est.buffs = destino.est.buffs || {};
    destino.est.buffs.imbuir = {
      danoExtra: Number(h.sim.imbuir.danoExtra) || 50,
      tipo: h.sim.imbuir.tipo || "psiquico",
    };
    log.push(`${h.nombre}: +${destino.est.buffs.imbuir.danoExtra} ${destino.est.buffs.imbuir.tipo} al proximo ataque de ${destino.pj.nombre}`);
    return true;
  }
  if (h.sim.posesionDeChill) {
    const aliado = _mejorAliadoOfensivo() || u;
    const accTag = esAP ? "ap" : "as";
    let lanzado = false;
    if (esAP && aliado !== u && !aliado.pj.enemigo) {
      const habsAli = habilidadesConocidas(aliado).filter(x => {
        if (!x || !x.activa || !x.dano || x.trigger) return false;
        const cA = _rcEfectivoCarbon(u, rcDeCoste(x));
        const cFin = (u.est.buffs && u.est.buffs.trance) ? Math.max(0, cA - 1) : cA;
        return cFin > 0 && cFin <= (u.est.rc || 0);
      });
      habsAli.sort((a, b) => rcDeCoste(b) - rcDeCoste(a));
      const hAli = habsAli[0];
      if (hAli) {
        const cA = _rcEfectivoCarbon(u, rcDeCoste(hAli));
        const cFin = (u.est.buffs && u.est.buffs.trance) ? Math.max(0, cA - 1) : cA;
        gastarRC(u, cFin, log, `${h.nombre} -> ${hAli.nombre}`);
        const prevAcc = Object.assign({}, aliado.est.acciones || {});
        const prevRC = aliado.est.rc;
        aliado.est.acciones = { ap: true, as: true, apExtra: false };
        aliado.est.rc = Math.max(aliado.est.rc || 0, rcDeCoste(hAli) + 2);
        const rH = ejecutarAtaqueHabilidad(aliado, foe, hAli, reglas, log, { preferAP: true, accion: "ap", esReaccion: true });
        aliado.est.rc = prevRC;
        aliado.est.acciones = prevAcc;
        if (rH) {
          lanzado = true;
          log.push(`${h.nombre}: ${aliado.pj.nombre} lanza ${hAli.nombre} pagando ${cFin} RC del Psionico`);
        }
      }
    }
    if (!lanzado) {
      const r = resolverAtaque(aliado, foe, {
        defensa: "auto", esReaccion: true, accion: accTag, esAS: !esAP,
        perfil: aliado.pj.enemigo ? valoresEnemigo(aliado.pj, reglas) : valoresArma(aliado.pj, reglas).valores,
      }, reglas, "posesion_chill");
      if (r && r.log && log) for (const l of r.log) log.push(l);
      log.push(`${h.nombre}: ${aliado.pj.nombre} ataca gratis (${accTag.toUpperCase()}) por ${u.pj.nombre}`);
    }
    return true;
  }
  if (h.sim.posesion) {
    const tM = _tiroMEN(u);
    const tV = tirar(foe.pj.atrs.VOL || 3, { statPlus: esStatCelestial(foe, "VOL") }, reglas || REGLAS_DEF);
    if (tM.exitos > tV.exitos || (tM.exitos === tV.exitos && tM.seises > tV.seises)) {
      const otro = _aliadosVivosDe(foe, reglas, false).find(a => a && a !== foe && a.est && !a.est.caido);
      const golpe = foe.pj.danoUsual != null
        ? Math.max(1, Number(foe.pj.danoUsual))
        : Math.max(1, Number(foe.pj.dano) || 30);
      if (otro) {
        danoDirecto(u, otro, golpe, foe.pj.tipoDano || "contundente", reglas, log);
        log.push(`${h.nombre}: ${foe.pj.nombre} poseido ataca a ${otro.pj.nombre} (${golpe})`);
      } else {
        danoDirecto(u, foe, golpe, foe.pj.tipoDano || "contundente", reglas, log);
        log.push(`${h.nombre}: ${foe.pj.nombre} es el ultimo enemigo: se ataca a si mismo (${golpe}) y rompe la posesion`);
      }
    } else {
      log.push(`${h.nombre}: ${foe.pj.nombre} resiste la posesion`);
    }
    return true;
  }
  if (h.sim.catalizacion) {
    if (u.est.catalizacionUsada) {
      log.push(`${h.nombre}: ya usada`);
      return true;
    }
    u.est.catalizacionUsada = true;
    if ((u.d.psMax || 0) > 140) {
      u.d.psMax = Math.max(1, (u.d.psMax || 0) - 40);
      u.est.ps = Math.min(u.est.ps, u.d.psMax);
      log.push(`${h.nombre}: -40 PS maximos hasta el fin del encuentro`);
    } else if ((u.d.agMax || 0) > 80) {
      u.d.agMax = Math.max(1, (u.d.agMax || 0) - 20);
      u.est.ag = Math.min(u.est.ag, u.d.agMax);
      log.push(`${h.nombre}: -20 AG maximos hasta el fin del encuentro`);
    } else if ((u.d.rcMax || 0) > 6) {
      u.d.rcMax = Math.max(6, (u.d.rcMax || 0) - 1);
      log.push(`${h.nombre}: -1 RC maximo hasta el fin del encuentro`);
    }
    u.est.rc = Math.min(u.d.rcMax, (u.est.rc || 0) + 2);
    log.push(`${h.nombre}: +2 RC (${u.est.rc})`);
    return true;
  }
  if (h.sim.trance) {
    u.est.buffs = u.est.buffs || {};
    u.est.buffs.trance = true;
    log.push(`${h.nombre}: ${u.pj.nombre} entra en Trance (MEN, +1 area, -1 RC, criticos asegurados)`);
    return true;
  }
  if (h.sim.gaslightMalo) {
    const previo = Math.max(0, Number(foe.est.ultimoDanoRecibido) || 0);
    if (previo <= 0) {
      log.push(`${h.nombre}: el objetivo no ha recibido dano previo`);
      return true;
    }
    const rabiaGM = tieneEE(foe, "rabia");
    const mult = rabiaGM ? 1 : 0.5;
    const dano = Math.max(1, Math.round(previo * mult));
    let tipoGM = "psiquico";
    if (rabiaGM && foe.d && foe.d.rsSplit) {
      let minRS = Infinity;
      for (const tp of TIPOS_DANO_LISTA) {
        const rsT = Number(foe.d.rsSplit[tp]) || 0;
        if (rsT < minRS) { minRS = rsT; tipoGM = tp; }
      }
    }
    danoDirecto(u, foe, dano, tipoGM, reglas, log, { sinHerida: true, _desdeGaslightMalo: true });
    log.push(`${h.nombre}: repite ${Math.round(mult * 100)}% del dano (${dano} ${tipoGM})`);
    return true;
  }
  if (h.sim.pandemonium) {
    const vivos = _enemigosVivosDe(u, foe, reglas).filter(e => e && e.est && !e.est.caido);
    const tamPan = (h.areaTam || 4) + (u.est.buffs && u.est.buffs.trance ? 1 : 0);
    const nObj = objetivosArea(vivos.length, "circular", tamPan);
    const objetivos = vivos.slice(0, Math.max(1, nObj));
    for (const obj of objetivos) {
      const rabia = tieneEE(obj, "rabia");
      let falla = rabia;
      if (!rabia) {
        const tM = _tiroMEN(u);
        const volPasiva = Math.ceil((obj.pj.atrs.VOL || 3) / 2);
        falla = tM.exitos > volPasiva || (tM.exitos === volPasiva && tM.seises > 0);
      }
      if (!falla) continue;
      const otro = _aliadosVivosDe(obj, reglas, false).find(a => a && a !== obj && a.est && !a.est.caido) || obj;
      const golpe = obj.pj.danoUsual != null
        ? Math.max(1, Number(obj.pj.danoUsual))
        : Math.max(1, Number(obj.pj.dano) || 30);
      const impactos = rabia ? 2 : 1;
      for (let k = 0; k < impactos; k++) {
        danoDirecto(u, otro, golpe, obj.pj.tipoDano || "contundente", reglas, log, { sinHerida: true });
      }
      log.push(`${h.nombre}: ${obj.pj.nombre}${rabia ? " (Rabia, AP+AS)" : ""} ataca a ${otro.pj.nombre} (${golpe}x${impactos})`);
    }
    return true;
  }
  return null;
}

// Valor máximo (no suma) de un rasgo numérico: permite que Fisura 30
// sustituya a Estasis 15 sin acumular ambos rasgos del mismo árbol.
// Postura Fuego del Fenix (Wave 2A). Rojo por encima del 50% de PS, Azul por
// debajo, y Blanco (ambas) dentro de +-25 PS del 50% si conoce Fuego Blanco.
function posturaFenixDe(u) {
  var pj = u && u.pj ? u.pj : u;
  if (!pj || pj.enemigo || !u || !u.est || !u.d) return { rojo: false, azul: false, blanco: false };
  var esFenix = pasivaSimDe(u, "auraLlamas") > 0
    || pasivaSimDe(u, "formaLlama") > 0
    || pasivaSimDe(u, "fuegoBlanco") > 0
    || pasivaSimDe(u, "lenaRS") > 0
    || Boolean(habilidadDe(u, "dominio_flamigero"));
  if (!esFenix) return { rojo: false, azul: false, blanco: false };
  var mitad = (u.d.psMax || 0) * 0.5;
  var ps = Number(u.est.ps) || 0;
  var tieneBlanco = pasivaSimDe(u, "fuegoBlanco") > 0;
  if (tieneBlanco && Math.abs(ps - mitad) <= 25) {
    return { rojo: true, azul: true, blanco: true };
  }
  if (ps > mitad) return { rojo: true, azul: false, blanco: false };
  return { rojo: false, azul: true, blanco: false };
}

// Bonos de RS del Fenix al recibir dano fisico: Aura de Llamas (Rojo +20),
// aura prestada por Fogata y acumulacion de Lena.
function _bonoRSFenix(u, tipoN) {
  if (!u || !u.est || !u.pj || u.pj.enemigo) return 0;
  if (TIPOS_FISICOS_CARBON.indexOf(tipoN) < 0) return 0;
  var bono = 0;
  var post = posturaFenixDe(u);
  if (post.rojo && pasivaSimDe(u, "auraLlamas") > 0) bono += 20;
  var prestada = u.est.buffs && u.est.buffs.auraPrestada;
  if (prestada && prestada.rojo) bono += 20;
  if (pasivaSimDe(u, "lenaRS") > 0) bono += Math.max(0, Number(u.est.lenaRS) || 0);
  return bono;
}

// Placa Protectora del Arquitecto: al romperse una inmunidad detona 50
// perforante no reaccionable sobre el atacante.
function _detonarPlacaCarbon(u, fuente, reglas, log) {
  if (!u || !u.est || !u.est.placaExplosiva) return;
  if (!fuente || !fuente.est || fuente === u || fuente.est.caido || fuente.est.muerto) return;
  if (u.est._enPlaca) return;
  u.est._enPlaca = true;
  try {
    danoDirecto(u, fuente, 50, "perforante", reglas, log, { sinHerida: true });
    if (log) log.push("Placa Protectora de " + u.pj.nombre + ": 50 perforante en Circular 1 a " + fuente.pj.nombre);
  } finally {
    u.est._enPlaca = false;
  }
}

function pasivaSimMaxDe(u, key) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj || pj.enemigo || !pj.clase) return 0;
  const pasivas = pj.clase.pasivas || [];
  let max = 0;
  for (const p of pasivas) {
    if (!p || !p.sim || p.sim[key] == null) continue;
    if (u && u.pj && !habilidadDe(u, p.id)) continue;
    const v = p.sim[key];
    let val = typeof v === "number" ? v : (v ? 1 : 0);
    if (esRepetibleHabilidad(p)) {
      const copias = contarCopiasHabilidadAnima(u, p.id);
      if (copias > 1) val *= copias;
    }
    max = Math.max(max, val);
  }
  return max;
}

// Configuración objeto de un rasgo (p. ej. `iraPorImpacto: { max, agrPorCarga }`).
function pasivaSimCfgDe(u, key) {
  const pj = u && u.pj ? u.pj : u;
  if (!pj || pj.enemigo || !pj.clase) return null;
  const pasivas = pj.clase.pasivas || [];
  for (const p of pasivas) {
    if (!p || !p.sim || !p.sim[key] || typeof p.sim[key] !== "object") continue;
    if (u && u.pj && !habilidadDe(u, p.id)) continue;
    return p.sim[key];
  }
  return null;
}

// Ciclo de reloj de la unidad para los hooks temporales (Tempo del Cronomante).
function esCicloPar(u) { return ((u.est.cicloActual || 1) % 2) === 0; }

// Potencia de Parálisis con el extra de Tempo (solo ciclos pares).
function potEEPara(atk, id, pot, reglas) {
  if (!atk || !reglas || !reglas.modoCarbon) return pot;
  if (normalizarEE(id) !== "paralisis") return pot;
  const cfg = pasivaSimCfgDe(atk, "tempoPar");
  if (!cfg || !esCicloPar(atk)) return pot;
  return pot + (Number(cfg.paralisisExtra) || 0);
}

// Fronteras del Edén: memoria de la última recuperación recibida (AG o PS)
// para replicarla. No inventa una cura: sólo copia un efecto ya aplicado.
function registrarCuracionRecibida(u, recurso, cantidad) {
  if (!u || !u.est || !(cantidad > 0)) return;
  u.est.ultimaCuracionRecibida = {
    recurso: recurso === "AG" ? "AG" : "PS",
    cantidad,
    ciclo: u.est.cicloActual || 1,
  };
}

// Fronteras del Edén: elige al aliado con menor porcentaje de PS (excluye
// caídos y a la propia unidad). Sin lista de aliados, replica sobre uno mismo.
function aliadoMasHerido(u) {
  // Override del piloto ML (`target_al`): gobierna toda elección de aliado
  // (buffs, curas, presencias y replicas) sin tocar la selección por PS.
  if (u && u.est && u.est._aliadoObjetivoML && u.est._aliadoObjetivoML.est
    && !u.est._aliadoObjetivoML.est.caido && !u.est._aliadoObjetivoML.est.muerto) {
    return u.est._aliadoObjetivoML;
  }
  if (!u || !u.est || !Array.isArray(u.est.aliadosUnidades)) return null;
  let mejor = null, peor = Infinity;
  for (const a of u.est.aliadosUnidades) {
    if (!a || !a.est || a === u || a.est.caido || a.est.muerto) continue;
    const max = Math.max(1, (a.d && a.d.psMax) || 1);
    const pct = (a.est.ps || 0) / max;
    if (pct < peor) { peor = pct; mejor = a; }
  }
  return mejor;
}

// Providencia (Guardián): por encima de 3 inmunidades, el excedente se
// transfiere al aliado en pie más herido en lugar de perderse por el tope.
function ganarInmunidadCarbon(u, cantidad, log, tope) {
  if (!u || !u.est || !(cantidad > 0)) return 0;
  if (pasivaSimDe(u, "providenciaTransfiereInm") > 0 && (u.est.inmunidades || 0) >= 3) {
    const aliado = aliadoMasHerido(u);
    if (aliado) {
      aliado.est.inmunidades = (aliado.est.inmunidades || 0) + cantidad;
      if (log) log.push(`Providencia: transfiere ${cantidad} inmunidad excedente a ${aliado.pj.nombre}`);
      return 0;
    }
  }
  const antes = u.est.inmunidades || 0;
  const cap = tope != null ? Math.max(0, Number(tope) || 0) : Infinity;
  const ganadas = Math.min(cantidad, Math.max(0, cap - antes));
  u.est.inmunidades = antes + ganadas;
  return ganadas;
}

function curarPS(u, cantidad, log, motivo, opts) {
  if (!u || cantidad <= 0) return 0;
  const antes = u.est.ps;
  u.est.ps = Math.min(u.d.psMax, u.est.ps + cantidad);
  const curado = u.est.ps - antes;
  if (curado > 0) {
    u.est.stats.psCurado = (u.est.stats.psCurado || 0) + curado;
    if (log) log.push(`${u.pj.nombre} cura ${curado} PS${motivo ? " (" + motivo + ")" : ""} (${u.est.ps}/${u.d.psMax})`);
    // Fix 5 (Carbono): curar hasta 0+ PS levanta al personaje de Moribundo.
    if (u.est.moribundo && !u.est.caido && u.est.ps >= 0) {
      u.est.moribundo = false;
      u.est.expuesto = false;
      u.est.ag = Math.min(u.d.agMax, Math.max(u.est.ag || 0, u.d.recup));
      if (log) log.push(`${u.pj.nombre} se levanta de Moribundo (${u.est.ps} PS, ${u.est.ag} AG)`);
    }
    if (!opts || opts.registrar !== false) {
      registrarCuracionRecibida(u, "PS", curado);
      // Reacción Fronteras del Edén: si un aliado (o el propio Guardián) tiene Fronteras y hay aliados heridos.
      if (!u.est._enFronteras && (u.est.aliados || 0) > 0) {
        const equipo = Array.isArray(u.est.aliadosUnidades) && u.est.aliadosUnidades.length ? u.est.aliadosUnidades : [u];
        const guard = equipo.find(g => g && g.est && !g.est.caido && !g.est.expuesto && !g.est._enFronteras
          && habilidadDe(g, "fronteras_del_eden") && g.est.rc >= _rcEfectivoCarbon(g, 1));
        if (guard) {
          const destino = aliadoMasHerido(u) || (guard !== u && guard.est.ps < guard.d.psMax ? guard : null);
          if (destino && destino.est.ps < destino.d.psMax * 0.9) {
            const hFront = habilidadDe(guard, "fronteras_del_eden");
            const reglasF = { modoCarbon: true };
            const pick = _elegirReaccionCarbon(guard, destino, [hFront], "al_curar", reglasF, log);
            if (pick) {
              guard.est._enFronteras = true;
              u.est._enFronteras = true;
              try {
                gastarRC(guard, _rcEfectivoCarbon(guard, 1), log, hFront.nombre + " (reacción)");
                curarPS(destino, curado, log, hFront.nombre + " (réplica reactiva)", { registrar: false });
                guard.est.stats.habilidadesUsadas = (guard.est.stats.habilidadesUsadas || 0) + 1;
                guard.est.stats.reacciones = (guard.est.stats.reacciones || 0) + 1;
              } finally {
                guard.est._enFronteras = false;
                u.est._enFronteras = false;
              }
            }
          }
        }
      }
    }
  }
  return curado;
}

function curarAG(u, cantidad, log, motivo, opts) {
  if (!u || cantidad <= 0) return 0;
  const antes = u.est.ag;
  u.est.ag = Math.min(u.d.agMax, u.est.ag + cantidad);
  const curado = u.est.ag - antes;
  if (curado > 0) {
    if (log) log.push(`${u.pj.nombre} recupera ${curado} AG${motivo ? " (" + motivo + ")" : ""} (${u.est.ag}/${u.d.agMax})`);
    if (!opts || opts.registrar !== false) registrarCuracionRecibida(u, "AG", curado);
  }
  return curado;
}

// Ira del Destructor: +1 carga al infligir o recibir un impacto con daño.
function ganarIraImpacto(u) {
  if (!u || !u.est || u.est.esFamiliar) return;
  const cfg = pasivaSimCfgDe(u, "iraPorImpacto");
  if (!cfg) return;
  const max = Number(cfg.max) || 6;
  u.est.cargasIra = Math.min(max, (u.est.cargasIra || 0) + 1);
}

// Fix 10: Almud genera un Alma Brotada al caer una criatura por debajo de 1 PS.
function ganarAlmaSiAlmud(u, log) {
  if (!u || !u.est || u.est.esFamiliar) return 0;
  if (!pasivaSimDe(u, "almasPorMuerte")) return 0;
  const max = Math.max(1, u.est.almasMax || u.pj.atrs.AGI || 1);
  const antes = u.est.almas || 0;
  u.est.almas = Math.min(max, antes + 1);
  if (u.est.almas > antes) {
    // Classes 0.14: además de generar el alma, el Segador gana una
    // recuperación de AG.
    curarAG(u, u.d.recup, log, "Almud");
    if (log) log.push(`Almud: ${u.pj.nombre} +1 Alma Brotada (${u.est.almas}/${max})`);
  }
  return u.est.almas - antes;
}

// Contagio del Aberrante: transfiere 1 contador de su primera EE al objetivo.
function transferirContagio(atk, def, reglas, log) {
  if (!pasivaSimDe(atk, "contagio")) return false;
  const activos = Object.keys(atk.est.eeActivos || {});
  if (activos.length) {
    const k = activos[0];
    atk.est.eeActivos[k] = (atk.est.eeActivos[k] || 0) - 1;
    if (atk.est.eeActivos[k] <= 0) delete atk.est.eeActivos[k];
    aplicarEE(def, k, 1, reglas, log, { ignoraInmunidad: true });
    if (log) log.push(`Contagio: ${atk.pj.nombre} transfiere ${nombreEE(def, k)} a ${def.pj.nombre}`);
    return true;
  }
  const cont = Object.keys(atk.est.eeContadores || {}).find(k => (atk.est.eeContadores[k] || 0) > 0);
  if (cont) {
    atk.est.eeContadores[cont] = Math.max(0, (atk.est.eeContadores[cont] || 0) - 1);
    aplicarEE(def, cont, 1, reglas, log, { ignoraInmunidad: true });
    if (log) log.push(`Contagio: ${atk.pj.nombre} transfiere ${nombreEE(def, cont)} a ${def.pj.nombre}`);
    return true;
  }
  return false;
}

// ── Ejecución genérica de habilidades (campos de datos, no ids) ────────
function usarRecuperaAG(u, h, rc, reglas, log) {
  if (!h || !h.sim || !h.sim.recuperaAGPorRC) return false;
  if (h.coste && h.coste.as && !u.est.acciones.as) return false;
  if (u.est.rc < 1) return false;
  rc = clamp(rc, 1, h.sim.maxRC || 3);
  if (u.est.rc < rc) rc = u.est.rc;
  if (rc < 1) return false;
  gastarRC(u, rc, log, h.nombre);
  const recs = (h.sim.recuperaAGPorRC[rc]) || (2 + rc - 1);
  const gain = Math.round(recs * u.d.recup);
  u.est.ag = Math.min(u.d.agMax, u.est.ag + gain);
  u.est.stats.agRecuperado += gain;
  u.est.stats.sobrecargas++;
  if (h.coste && h.coste.as) u.est.acciones.as = false;
  log.push(`${h.nombre} de ${u.pj.nombre}: ${recs} recuperaciones = +${gain} AG (−${rc} RC)`);
  return true;
}

function usarRefuerzoEstado(u, h, rc, log) {
  if (!h || !h.refuerzoEstadoPorRC || u.est.rc < 1) return false;
  rc = clamp(rc, 1, Math.min(3, u.est.rc));
  gastarRC(u, rc, log, h.nombre);
  const ref = h.refuerzoEstadoPorRC * rc;
  u.est.refuerzoEstado += ref;
  log.push(`${h.nombre}: Refuerzo Estado +${ref}`);
  return true;
}

// Buffs legacy. Acepta tanto (u, h, log, foe, reglas) como el orden
// irregular (u, h, logOrReglas, ...) usado por wrappers históricos.
function usarBuff(u, h, logOrReglas, arg3, arg4) {
  if (!h || !h.sim) return false;
  let log, foe = null, reglas = REGLAS_DEF;
  if (Array.isArray(logOrReglas)) {
    log = logOrReglas;
    foe = arg3 || null;
    reglas = arg4 || REGLAS_DEF;
  } else {
    reglas = logOrReglas || REGLAS_DEF;
    log = Array.isArray(arg3) ? arg3 : [];
    foe = arg4 || null;
  }
  // Verificar efecto ejecutable ANTES de gastar RC o AS.
  if (!tieneEfectoBuffOUtilidad(h)) return false;
  const coste = rcDeCoste(h);
  if (u.est.rc < coste) return false;
  if (h.coste && h.coste.as && !u.est.acciones.as) return false;
  gastarRC(u, coste, log, h.nombre);
  if (h.coste && h.coste.as) u.est.acciones.as = false;
  u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
  if (h.sim.buff === "imbuidoElectrico") {
    u.est.buffs.imbuidoElectrico = {
      dano: h.sim.danoExtra || 40,
      aturd: h.sim.aturdExtra || 1,
    };
    log.push(`${h.nombre} activo: próximo ataque +${h.sim.danoExtra || 40} y +Aturdimiento ${h.sim.aturdExtra || 1}`);
  }
  if (h.sim.buff === "hipercarga") {
    u.est.acciones.apExtra = true;
    u.est.buffs.hipercarga = true;
    u.est.buffs.aguanteGratis = true;
    log.push(`${h.nombre} ★: +1 Acción Adicional y sin coste de Aguante hasta el próximo turno`);
  }
  if (h.sim.buff === "formaTormenta") {
    u.est.buffs.formaTormenta = true;
    u.est.buffs.bonoDano = h.sim.bonoDano || 20;
    u.est.buffs.bonoEEPot = h.sim.bonoEEPot || 2;
    log.push(`${h.nombre}: +${h.sim.bonoDano || 20} daño y +${h.sim.bonoEEPot || 2} Aturdimiento hasta fin de turno`);
    if (h.activacion && h.activacion.rayo) {
      const rayo = h.activacion.rayo;
      const objetivosFT = (reglas && reglas.modoCarbon)
        ? _enemigosVivosDe(u, foe, reglas).filter(e => (e.est.eeContadores.aturdimiento || 0) >= 3 || tieneEE(e, "aturdimiento"))
        : (foe && !foe.est.caido && (foe.est.eeContadores.aturdimiento || 0) >= 3 ? [foe] : []);
      for (const objFT of objetivosFT) {
        if (rayo.dano && rayo.dano.bas != null) {
          const r = resolverAtaque(u, objFT, {
            defensa: "auto", tipoDano: rayo.tipoDano || "electrico",
            perfil: [rayo.dano.bas || 0, rayo.dano.agr || 0, rayo.dano.crit || 0],
            aplicaEE: "aturdimiento", eePot: rayo.aturd || 2,
            ignoraInmunidad: true, noReacciones: true, esReaccion: true,
          }, reglas, "activacion:" + h.id);
          log.push(...(r.log || []));
        } else if (reglas && reglas.modoCarbon) {
          const rRayo = resolverAtaque(u, objFT, {
            defensa: "auto", tipoDano: rayo.tipoDano || "electrico",
            perfil: [60, 30, 20],
            aplicaEE: "aturdimiento", eePot: 1,
            ignoraInmunidad: true, noReacciones: true, esReaccion: true,
          }, reglas, "forma_tormenta:rayo");
          log.push(...(rRayo.log || []));
        } else {
          log.push(`${h.nombre}: rayo de activación sobre ${objFT.pj.nombre} (${objFT.est.eeContadores.aturdimiento} contadores; perfil de daño TODO, no se aplica)`);
        }
      }
    }
  }
  return true;
}

// ── Efectos declarativos (datos → motor) ──────────────────────────────
// Escudo temporal, curación, vuelo/electromorfismo, imbuir, multi-EE y
// limpiezas propias/ajenas. Idempotente y sin coste: el pago lo hace quien
// invoca (trigger, ataque o utilidad).
function aplicarEfectosDeclarativos(u, foe, h, reglas, log) {
  if (!u || !h) return;
  reglas = reglas || REGLAS_DEF;
  if (!log) log = [];

  if (h.limpiaEEPropia && !(h.danoVerdadero != null && !h.limpiaEE)) {
    const le = String(h.limpiaEEPropia);
    if (le === "todas_salvo_fractura") {
      // "todas salvo fractura" (Classes 0.14 L747): elimina también las cargas
      // no activadas del resto de EE, no solo los efectos ya activos.
      const clavesCris = new Set([
        ...Object.keys(u.est.eeActivos || {}),
        ...Object.keys(u.est.eeContadores || {}),
      ]);
      for (const k of clavesCris) {
        if (k === "fractura") continue;
        delete u.est.eeActivos[k];
        delete u.est.eeContadores[k];
      }
      log.push(`${h.nombre}: ${u.pj.nombre} elimina todos sus EE salvo Fractura`);
    } else if (le === "todas") {
      u.est.eeActivos = {};
      u.est.eeContadores = {};
      log.push(`${h.nombre}: ${u.pj.nombre} elimina todos sus EE`);
    } else {
      const k = normalizarEE(le);
      delete u.est.eeActivos[k];
      u.est.eeContadores[k] = 0;
      log.push(`${h.nombre}: ${u.pj.nombre} elimina ${nombreEE(u, k)}`);
    }
  }

  const eeLimpiarFoe = h.limpiaEE || (h.danoVerdadero != null ? h.limpiaEEPropia : null);
  if (eeLimpiarFoe && foe && foe.est) {
    const k = normalizarEE(eeLimpiarFoe);
    if (tieneEE(foe, k)) {
      delete foe.est.eeActivos[k];
      foe.est.eeContadores[k] = 0;
      log.push(`${h.nombre}: ${foe.pj.nombre} pierde ${nombreEE(foe, k)}`);
    }
  }

  if (h.ees && h.ees.length) {
    for (const item of h.ees) {
      if (!item || !item.id) continue;
      // Los EE `auto` (p. ej. la Fractura que la Crisálida se aplica a sí
      // misma) no necesitan un `foe` válido.
      if (!item.auto && (!foe || !foe.est)) continue;
      const objetivo = item.auto ? u : foe;
      const potItem = item.auto ? (item.pot || 1) : potEEPara(u, item.id, item.pot || 1, reglas);
      const act = aplicarEE(objetivo, item.id, potItem, reglas, log, { ignoraInmunidad: true });
      if (!item.auto && foe && normalizarEE(item.id) === "paralisis" && act) {
        dispararTrigger(u, foe, "al_aplicar_paralisis", {}, reglas, log);
      }
    }
  }

  const multMatriz = (reglas && reglas.modoCarbon && h.sim && h.sim.pieza && u.est.buffs && u.est.buffs.matrizEjecucion) ? 2 : 1;
  // Fix 9: Fijar Objetivo prepara el siguiente ataque para ignorar escudos,
  // distancia y desventajas.
  if (h.sim && h.sim.ignoraEscudoProximo) {
    u.est.buffs.ignoraEscudo = true;
    if (reglas && reglas.modoCarbon) u.est.buffs.fijarObjetivo = true;
    log.push(`${h.nombre}: el siguiente ataque ignora escudos, distancia y desventajas`);
  }
  // Tsunami (Aberrante): no concede escudo; su defensa es la absorción de EE.
  if (h.sim && h.sim.escudo != null && h.id !== "tsunami" && h.id !== "alas_doradas") {
    const esc = (typeof h.sim.escudo === "number" ? h.sim.escudo : 40) * multMatriz;
    const antesEsc = u.est.escudoTemp || 0;
    u.est.escudoTemp = Math.min(u.d.psMax, antesEsc + esc);
    const ganadoEsc = u.est.escudoTemp - antesEsc;
    u.est.stats.escudoGenerado = (u.est.stats.escudoGenerado || 0) + ganadoEsc;
    log.push(`${h.nombre}: ${u.pj.nombre} gana ${ganadoEsc} de escudo (${u.est.escudoTemp})`);
  }
  if (h.sim && h.sim.curacion != null && h.sim.curacion !== false) {
    // Sólo una curación numérica explícita cura; un flag booleano ya no
    // se convierte en 35 PS (Fronteras del Edén replica, no cura plano).
    const cur = typeof h.sim.curacion === "number" ? h.sim.curacion : 0;
    if (cur > 0) curarPS(u, cur, log, h.nombre);
  }
  // Fronteras del Edén: replica la última recuperación AG/PS recibida en el
  // ciclo actual por el Guardián o un aliado, hacia sí mismo o aliados.
  if (h.sim && h.sim.replicaCuracion) {
    const rec = u.est.ultimaCuracionRecibida;
    const cicloActual = u.est.cicloActual || 1;
    if (rec && rec.cantidad > 0 && (rec.ciclo || 1) === cicloActual) {
      // Takeaway: la réplica va al aliado más herido, no siempre a uno mismo.
      const objetivo = aliadoMasHerido(u) || u;
      if (rec.recurso === "AG") {
        const c = curarAG(objetivo, rec.cantidad, log, `${h.nombre} (réplica)`, { registrar: false });
        if (c > 0) log.push(`${h.nombre}: replica ${c} AG recuperados por ${objetivo.pj.nombre}`);
      } else {
        const c = curarPS(objetivo, rec.cantidad, log, `${h.nombre} (réplica)`, { registrar: false });
        if (c > 0) log.push(`${h.nombre}: replica ${c} PS curados en ${objetivo.pj.nombre}`);
      }
    } else {
      log.push(`${h.nombre}: no hay recuperación reciente que replicar`);
    }
  }
  // Invocación: un ataque solo invoca al familiar la PRIMERA vez; nunca
  // repone inmunidades por golpear. Una utilidad no-damage sí puede
  // invocarlo/regenerarlo.
  if (esInvocacionFamiliar(h)) {
    // Classes 0.14: el Familiar concede inmunidades equivalentes a la
    // Carisma del Chamán (mínimo 3, escalando a 4/5/6 con CAR alta).
    const maxFam = Math.max(3, Number(u.pj.atrs && u.pj.atrs.CAR) || 3);
    if (!familiarListo(u)) {
      u.est.familiarInvocadoUnaVez = true;
      u.est.familiarActivo = true;
      u.est.familiarInmunidades = maxFam;
      u.est.familiarMaxInmunidades = Math.max(u.est.familiarMaxInmunidades || 3, maxFam);
      // Fix 6: el Familiar es una criatura pegable con PS/AG propios (comparte
      // estadísticas con el Chamán, pero no su vida).
      u.est.familiarPS = u.d.psMax;
      u.est.familiarAG = u.d.agMax;
      u.est.familiarUnidad = null;
      log.push(`${h.nombre}: ${u.pj.nombre} invoca su familiar (${u.est.familiarInmunidades} inmunidades, ${u.d.psMax} PS)`);
    }
  }
  // Inmunidades de clase personales (Bendición, Santuario, Defensas
  // Adaptativas). El Familiar usa su propio contador, no éste.
  if (h.sim && h.sim.inmunidad && !esInvocacionFamiliar(h)) {
    const gane = Number(h.sim.inmunidad) || 1;
    const tope = Math.max(u.est.maxInmunidades || 3, Number(h.sim.maxInmunidades) || 3);
    u.est.maxInmunidades = tope;
    const antesInm = u.est.inmunidades || 0;
    if (pasivaSimDe(u, "providenciaTransfiereInm") > 0) {
      const ganadas = ganarInmunidadCarbon(u, gane, log, tope);
      log.push(`${h.nombre}: +${ganadas} inmunidad(es) (${u.est.inmunidades}/${tope})`);
    } else {
      u.est.inmunidades = Math.min(tope, antesInm + gane);
      log.push(`${h.nombre}: ${u.pj.nombre} +${u.est.inmunidades - antesInm} inmunidad(es) (${u.est.inmunidades}/${tope})`);
    }
  }
  // Santuario: marca santuario activo para retaliación al perder inmunidades.
  if (reglas && reglas.modoCarbon && h.id === "santuario") {
    u.est.buffs.santuario = true;
  }
  // Tentación Oscura: destruye escudos/inmunidades propios y potencia todos los
  // ataques del turno (+10 Bas / +15 Agr por escudo/inmunidad destruido).
  if (h.sim && h.sim.rompeEscudoPropio) {
    const escudosTemp = (u.est.escudoTemp || 0) > 0 ? Math.max(1, Math.ceil(u.est.escudoTemp / 40)) : 0;
    const escudos = escudosTemp + Math.max(0, u.est.inmunidades || 0);
    u.est.escudoTemp = 0;
    u.est.inmunidades = 0;
    const cargas = Math.max(1, Math.min(6, escudos));
    if (reglas && reglas.modoCarbon) {
      u.est.buffs.tentacionTurno = { bas: 10 * cargas, agr: 15 * cargas };
      log.push(`${h.nombre}: ${cargas} escudo(s) destruido(s) → +${10 * cargas} Bas / +${15 * cargas} Agr todo el turno`);
    } else {
      u.est.buffs.imbuir = { danoExtra: 25 * Math.min(3, cargas), tipo: "arcano" };
      log.push(`${h.nombre}: ${escudos} escudo(s) destruido(s) → +${25 * Math.min(3, cargas)} arcano imbuido`);
    }
  }
  // Fix Wave 2: Sembrado ya no concede Almas directas: siembra 3 Semillas
  // de Alma que brotarán al inicio del próximo turno del Segador.
  if (h.sim && h.sim.almas) {
    const almasMaxS = Math.max(1, u.est.almasMax || u.pj.atrs.AGI || 9);
    const ganeS = Number(h.sim.almas) || 3;
    const capacidadS = Math.max(0, almasMaxS - (u.est.almas || 0));
    u.est.semillasAlma = Math.min(capacidadS, (u.est.semillasAlma || 0) + ganeS);
    log.push(`Sembrado: +${ganeS} Semilla(s) de Alma (brotarán al inicio del próximo turno)`);
  }
  // Fix 11: hooks de utilidad del Cronomante (iniciativa, prórroga, acciones).
  if (h.sim && h.sim.contadorIniciativa) {
    // En Punto: +2 iniciativa al aliado herido (o al lanzador con AS) y, con
    // AP, cura 10 × iniciativa efectiva final.
    const gane = Number(h.sim.contadorIniciativa) || 0;
    const conAP = !!(h.coste && h.coste.ap);
    const aliadosEP = _aliadosVivosDe(u, reglas, true);
    let targetEP = u;
    if (conAP) {
      const heridos = aliadosEP.filter(c => c.est.ps < c.d.psMax);
      if (heridos.length) {
        targetEP = heridos.slice().sort((a, b) =>
          (a.est.ps / Math.max(1, a.d.psMax)) - (b.est.ps / Math.max(1, b.d.psMax)))[0];
      }
    } else if (aliadosEP.length > 1) {
      targetEP = aliadosEP.slice().sort((a, b) =>
        ((b.d && b.d.dano) || 0) - ((a.d && a.d.dano) || 0))[0] || u;
    }
    targetEP.est.contadorIniciativa = (targetEP.est.contadorIniciativa || 0) + gane;
    log.push(`${h.nombre}: +${gane} contador de iniciativa a ${targetEP.pj.nombre} (${targetEP.est.contadorIniciativa})`);
    if (conAP) {
      const curaEP = Math.max(10, Math.max(1, iniciativaEfectivaDe(targetEP)) * 10);
      curarPS(targetEP, curaEP, log, `${h.nombre} (AP)`);
    }
  }
  if (h.sim && h.sim.iniciativaEnemiga && foe && foe.est) {
    // Ajuste de Agujas: sacrifica X iniciativa propia para reducir 1 + X la
    // del enemigo (con Fisura, fuerza iniciativa negativa para daño masivo).
    const baseQuita = Number(h.sim.iniciativaEnemiga) || 0;
    const xDisp = Math.max(0, Math.floor(u.est.contadorIniciativa || 0));
    const inicFoeAA = iniciativaEfectivaDe(foe);
    let xSac = Math.min(xDisp, Math.max(0, inicFoeAA + 1));
    if (pasivaSimMaxDe(u, "fisuraInicNegativa") > 0 && inicFoeAA <= 0) {
      xSac = Math.min(xDisp, 3);
    }
    if (xSac > 0) {
      u.est.contadorIniciativa = (u.est.contadorIniciativa || 0) - xSac;
      log.push(`Ajuste de Agujas: sacrifica ${xSac} iniciativa propia`);
    }
    reducirIniciativa(u, foe, baseQuita + xSac, reglas, log, h.nombre);
  }
  if (h.sim && h.sim.prorrogaEE && foe && foe.est) {
    // Prórroga: extiende una EE que vaya a expirar, nunca una ya prorrogada.
    const activos = Object.keys(foe.est.eeActivos || {})
      .filter(k => !(foe.est.eeProrrogados && foe.est.eeProrrogados[k]));
    if (activos.length) {
      const k = activos[0];
      foe.est.eeActivos[k] += 1;
      foe.est.eeProrrogados = foe.est.eeProrrogados || {};
      foe.est.eeProrrogados[k] = true;
      log.push(`${h.nombre}: extiende ${nombreEE(foe, k)} un turno más`);
    }
  }
  if (h.sim && h.sim.bucleEpoca) {
    u.est.buffs.bucleEpoca = true;
    log.push(`${h.nombre}: acción guardada; la próxima tirada se repite y conserva la mejor`);
  }
  if (h.sim && h.sim.reverberacion) {
    // Reverberación: si ya hay un eco guardado, se libera de inmediato (0 RC
    // adicionales y 0 acciones extra); si no, se guarda la última acción fuerte
    // o se arma para capturar la siguiente (nunca bloquea el turno).
    if (u.est.reverberacionGuardada) {
      const datosRev = u.est.reverberacionGuardada;
      u.est.reverberacionGuardada = null;
      if (u.est.buffs) delete u.est.buffs.reverberacion;
      _reproducirAccionReverb(u, foe, datosRev, reglas, log);
    } else if (u.est.ultimaAccionReverb) {
      u.est.reverberacionGuardada = u.est.ultimaAccionReverb;
      log.push(`${h.nombre}: acción guardada para repetirla después`);
    } else {
      u.est.buffs.reverberacion = true;
      log.push(`${h.nombre}: esperando una acción fuerte para guardarla`);
    }
  }
  if (h.sim && h.sim.solsticio) {
    // Solsticio: la criatura más rápida del combate que sea aliada juega un 2º
    // turno natural este ciclo a la mitad de su iniciativa.
    const aliadosSol = _aliadosVivosDe(u, reglas, true);
    let targetSol = u;
    if (aliadosSol.length > 1) {
      targetSol = aliadosSol.slice().sort((a, b) =>
        iniciativaEfectivaDe(b) - iniciativaEfectivaDe(a))[0] || u;
    }
    const inicAntes = iniciativaEfectivaDe(targetSol);
    const inicMitad = Math.floor(inicAntes / 2);
    const delta = inicAntes - inicMitad;
    targetSol.est.contadorIniciativa = (targetSol.est.contadorIniciativa || 0) - delta;
    if (targetSol === u) {
      u.est.acciones.apExtra = true;
      u.est.acciones.as = true;
    } else {
      targetSol.est.solsticioTurnoExtra = true;
    }
    log.push(`Solsticio sobre ${targetSol.pj.nombre}: iniciativa ${inicAntes} → ${inicMitad} y juega 2º turno natural este ciclo`);
  }
  if (h.sim && h.sim.anulaTurno && foe && foe.est) {
    foe.est.anulado = true;
    log.push(`${h.nombre}: ${foe.pj.nombre} pierde su siguiente turno`);
  }
  if (h.sim && h.sim.accionASExtra) {
    // Aceleración: +1 AS natural y movimiento ×2 al mejor aliado (o a uno mismo).
    const aliadosAcel = _aliadosVivosDe(u, reglas, true);
    let targetAcel = u;
    if (aliadosAcel.length > 1) {
      targetAcel = aliadosAcel.slice().sort((a, b) =>
        ((b.d && b.d.dano) || 0) - ((a.d && a.d.dano) || 0))[0] || u;
    }
    targetAcel.est.buffs = targetAcel.est.buffs || {};
    targetAcel.est.buffs.movDoble = true;
    if (targetAcel === u) {
      u.est.acciones.as = true;
    } else {
      targetAcel.est.asExtraPendiente = (targetAcel.est.asExtraPendiente || 0) + 1;
    }
    log.push(`${h.nombre}: ${targetAcel.pj.nombre} gana +1 AS natural y movimiento ×2`);
  }
  if (h.id === "pausa" && foe && foe.est && tieneEE(foe, "paralisis")) {
    // Pausa ★: lanzada activamente sobre un paralizado aplica Atrapado.
    const inicFoePausa = iniciativaEfectivaDe(foe);
    const cifraPausa = clamp(6 - inicFoePausa, 1, 20);
    foe.est.atrapadoCifra = cifraPausa;
    foe.est.atrapadoTurnos = 1;
    foe.est.inmovilizado = true;
    log.push(`Pausa: ${foe.pj.nombre} queda Atrapado (cifra ${cifraPausa})`);
  }
  if (h.sim && h.sim.bonoEEPot) {
    const bono = Number(h.sim.bonoEEPot) || 0;
    u.est.buffs.bonoEEPot = (u.est.buffs.bonoEEPot || 0) + bono;
    log.push(`${h.nombre}: +${bono} potencia de EE para el siguiente ataque`);
  }
  if (h.sim && h.sim.anacronismo) {
    u.est.buffs.anacronismo = Object.assign({}, h.sim.anacronismo);
    log.push(`${h.nombre}: el siguiente ataque consume hasta ${h.sim.anacronismo.max || 3} puntos de iniciativa`);
  }
  if (h.sim && h.sim.vuelo) {
    u.est.vuelo = true;
    u.est.enTerrenoDificil = false;
    if (h.sim.electromorfismo) u.est.electromorfismo = true;
    log.push(`${h.nombre}: ${u.pj.nombre} entra en vuelo${h.sim.electromorfismo ? " (electromorfismo)" : ""}`);
  }
  if (h.sim && h.sim.imbuir) {
    const postImb = h.id === "dominio_flamigero" ? posturaFenixDe(u) : null;
    u.est.buffs.imbuir = Object.assign({}, h.sim.imbuir,
      postImb ? { fenixFuego: true, rojo: postImb.rojo, azul: postImb.azul } : null,
      h.id === "golpe_del_juicio" ? { golpeDelJuicio: true } : null);
    if (postImb && postImb.rojo) {
      u.est.buffs.bonoEEPot = (u.est.buffs.bonoEEPot || 0) + 2;
      log.push("Dominio Flamigero (Rojo): +2 potencia de EE");
    }
    log.push(`${h.nombre}: imbuir activo (+${h.sim.imbuir.danoExtra || 0} al siguiente ataque)`);
  }
}

// Utilidad activa sin perfil de daño (incluye daño verdadero e imbuidos).
function usarUtilidadHabilidad(u, foe, h, reglas, log) {
  if (!u || !h || !foe || u.est.caido || foe.est.caido) return false;
  // Una unidad Expuesta no puede activar utilidades.
  if (u.est.expuesto) return false;
  // Hambre Espectral, Psicopompo y Rabia Descontrolada figuran como pasivas o
  // reactivas en los datos, pero el motor las expone como utilidades
  // ejecutables (curación / Debilidad / ataque inmediato) en Carbono.
  const pasivaUtilizable = h.id === "hambre_espectral" || h.id === "psicopompo"
    || h.id === "rabia_descontrolada";
  if (!h.activa && !h.instant && !pasivaUtilizable) return false;
  // La invocación del Familiar es utilidad solo si el Familiar no está
  // operativo; con el Familiar activo la misma habilidad es su ataque.
  const invocaFamiliar = esInvocacionFamiliar(h) && !familiarListo(u);
  // Fix 4: Justicia es utilidad con tirada de VOL (su daño NO es automático).
  const volCheck = !!(h.sim && h.sim.volCheck);
  if (h.dano && !invocaFamiliar && !volCheck) return false;
  if (esInvocacionFamiliar(h) && !invocaFamiliar) return false;
  reglas = reglas || REGLAS_DEF;
  if (!log) log = [];
  // Reverberación ★: si ya hay un eco guardado, se libera de inmediato sin
  // coste de RC ni acción (nunca puede bloquear el turno).
  if (h.sim && h.sim.reverberacion && u.est.reverberacionGuardada && foe && foe.est) {
    const datosRev = u.est.reverberacionGuardada;
    u.est.reverberacionGuardada = null;
    if (u.est.buffs) delete u.est.buffs.reverberacion;
    _reproducirAccionReverb(u, foe, datosRev, reglas, log);
    return true;
  }
  // Fix 3a: Fronteras del Edén replica recuperaciones de aliados. En 1v1 no
  // hay aliados: no se lanza ni consume acción/RC (coste solo con aliados).
  if (h.sim && h.sim.replicaCuracion && !(u.est.aliados > 0)) {
    log.push(`${h.nombre}: sin aliados en 1v1, no se activa`);
    return false;
  }
  // Fix 4: Justicia Desde el Cielo exige vuelo previo (no se auto-activa).
  if (h.sim && h.sim.requiereVuelo && !u.est.vuelo) {
    log.push(`${h.nombre}: requiere estar volando`);
    return false;
  }
  // Fix 11: Equinoccio solo afecta a criaturas paralizadas.
  if (h.sim && h.sim.anulaTurno && !tieneEE(foe, "paralisis")) {
    log.push(`${h.nombre}: el objetivo no está paralizado`);
    return false;
  }
  // Fix Futurista (Classes 0.14): Implantes Biotecnológicos (danoVerdadero + limpiaEE/limpiaEEPropia)
  // exige que el objetivo tenga el EE requerido (Fractura) activo antes de gastar AP/RC.
  if (h.danoVerdadero != null && (h.limpiaEE || h.limpiaEEPropia)) {
    const reqEE = normalizarEE(h.limpiaEE || h.limpiaEEPropia);
    if (reqEE && reqEE !== "todas" && reqEE !== "todas_salvo_fractura" && !tieneEE(foe, reqEE)) {
      log.push(`${h.nombre}: el objetivo no tiene ${nombreEE(foe, reqEE)}`);
      return false;
    }
  }
  // Fix Futurista (Classes 0.14 L758): Defensas Adaptativas solo añade 1 inmunidad si no tiene ninguna.
  if (h.sim && h.sim.inmunidadInicioTurno && (u.est.inmunidades || 0) > 0) {
    log.push(`${h.nombre}: ya dispone de inmunidad activa`);
    return false;
  }
  // Precondiciones Carbono de utilidades especiales
  const esCarbonUtil = !!(reglas && reglas.modoCarbon);
  if (esCarbonUtil) {
    if (h.id === "alas_doradas" && u.est.vuelo) {
      log.push(`${h.nombre}: ya está en vuelo`);
      return false;
    }
    if ((h.id === "apoptosis" || h.id === "aullido" || h.id === "fusion_espiritual" || h.id === "caverna") && !familiarListo(u)) {
      log.push(`${h.nombre}: requiere Familiar operativo`);
      return false;
    }
    // Pozo Afligidor (1-12): al desplegar el pozo aplica Erosi\u00f3n 3.
    if (h.id === "pozo_aberrante" && foe && foe.est && !foe.est.caido) {
      aplicarEE(foe, "erosion", 3, reglas, log);
    }
    // Hambre Espectral: solo con PS recuperable y Terror en el objetivo.
    if (h.id === "hambre_espectral") {
      const terrorH = tieneEE(foe, "terror")
        || ((foe.est.eeContadores && foe.est.eeContadores.terror) || 0) > 0;
      if (!terrorH || u.est.ps >= u.d.psMax) {
        log.push(`${h.nombre}: sin Terror en el objetivo o PS ya al máximo`);
        return false;
      }
    }
    // Psicopompo: su efecto solo existe contra objetivos con Terror (activo o
    // en cargas pendientes de activación).
    if (h.id === "psicopompo" && !tieneEE(foe, "terror")
      && ((foe.est.eeContadores && foe.est.eeContadores.terror) || 0) <= 0) {
      log.push(`${h.nombre}: el objetivo no tiene Terror`);
      return false;
    }
    // Pozo Protector crea/activa su propia protección aunque el Pozo Aberrante
    // no esté desplegado: ya no se enmascara por `!u.est.pozoActivo`.

    if (h.id === "tiempo_en_una_botella" && u.est.botellaCiclo === (u.est.cicloActual || 1)) {
      log.push(`${h.nombre}: ya usada en este ciclo`);
      return false;
    }
    if (h.id === "calamidad" && u.est.calamidadUsada) {
      log.push(`${h.nombre}: ya usada en este combate`);
      return false;
    }
    if (h.id === "matriz_de_ejecucion" && u.est.buffs && u.est.buffs.matrizEjecucion) {
      return false;
    }
  }
  // Fix 8: cada pieza del Futurista consume una ranura por turno.
  if (!puedeUsarPieza(u, h)) {
    log.push(`${h.nombre}: sin ranuras de pieza disponibles (${u.est.piezasUsadas}/${slotsPiezaDe(u)})`);
    return false;
  }
  const costeBaseU = rcDeCoste(h);
  let coste = esCarbonUtil ? _rcEfectivoCarbon(u, costeBaseU) : costeBaseU;
  // Posesion (Psi\u00f3nico): 1 RC si el objetivo tiene Rabia, 3 RC si no.
  if (esCarbonUtil && h.sim && h.sim.posesion) {
    coste = _rcEfectivoCarbon(u, tieneEE(foe, "rabia") ? 1 : 3);
  }
  // Trance (Psi\u00f3nico): -1 RC a habilidades celestiales.
  if (esCarbonUtil && u.est.buffs && u.est.buffs.trance) {
    coste = Math.max(0, coste - 1);
  }
  if (esCarbonUtil && h.id === "fuerza_colosal") {
    const rcDisp = u.est.rc || 0;
    // Solo tiene sentido con la tirada FUE garantizada (Bloqueo/Choque): exige
    // 3 RC disponibles y no acumular el buff dos veces.
    if (rcDisp < 3) return false;
    if (u.est.buffs && (u.est.buffs.fuerzaColosal || 0) > 0) return false;
    coste = _rcEfectivoCarbon(u, Math.min(3, rcDisp));
  }
  if (u.est.rc < coste) return false;
  let accionPagada;
  if (esCarbonUtil && h.sim && h.sim.sinAccion) {
    accionPagada = "libre";
  } else if (invocaFamiliar) {
    // La invocación cuesta 1 AP (no admite AS).
    if (!u.est.acciones.ap) return false;
    u.est.acciones.ap = false;
    accionPagada = "AP";
  } else {
    accionPagada = pagarAccionHabilidad(u, h, false, reglas);
  }
  if (!accionPagada) return false;
  // Tsunami cuenta las cargas de EE de todas las criaturas antes de limpiar
  // las propias (limpiaEEPropia: "todas").
  let cargasTsunami = 0;
  if (esCarbonUtil && h.id === "tsunami") cargasTsunami = _cargasEETotales(u, foe, reglas);
  // Fix 3c: Tentación Oscura quema los escudos propios ANTES de pagar RC.
  // Así Halo (que concede inmunidad al gastar RC) se resuelve después de la
  // quema y el escudo/inmunidad ganado no se consume en la propia Tentación.
  const quemaPropioAntes = !!(h.sim && h.sim.rompeEscudoPropio);
  if (quemaPropioAntes) aplicarEfectosDeclarativos(u, foe, h, reglas, log);
  gastarRC(u, coste, log, h.nombre);
  u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
  // Utilidades de las clases Wave 2B (Tejedor, Multiple, Psi\u00f3nico).
  const w2b = _usarUtilidadWave2B(u, foe, h, reglas, log, accionPagada);
  if (w2b != null) return w2b;
  if (!quemaPropioAntes) aplicarEfectosDeclarativos(u, foe, h, reglas, log);
  // Fronteras del Edén: la potencia sólo se activa si se paga con AP.
  if (h.sim && h.sim.replicaCuracion && accionPagada === "AP") {
    const bono = Number(h.sim.iniciativaSiAP) || 1;
    u.est.contadorIniciativa = (u.est.contadorIniciativa || 0) + bono;
    log.push(`${h.nombre}: +${bono} contador de iniciativa (${u.est.contadorIniciativa})`);
  }

  if (h.danoVerdadero != null) {
    danoDirecto(u, foe, h.danoVerdadero, h.tipoDano || "arcano", reglas, log, { directoPS: true });
  }
  // Día del Juicio: los espectros consumen Semillas de Alma para dañar.
  if (h.sim && h.sim.danoVerdaderoPorAlma && ((u.est.almas || 0) > 0 || (u.est.balasHeno || 0) >= 2)) {
    let almas = Math.min(3, u.est.almas || 0);
    if (almas < 3) {
      const almasBalas = _gastarBalasHeno(u, 3 - almas);
      if (almasBalas > 0) {
        almas += almasBalas;
        log.push(`Empacadora: balas de heno → ${almasBalas} Alma(s) extra`);
      }
    }
    u.est.almas = Math.max(0, (u.est.almas || 0) - Math.min(almas, u.est.almas || 0));
    const extra = almas * Number(h.sim.danoVerdaderoPorAlma);
    danoDirecto(u, foe, extra, h.tipoDano || "quimico", reglas, log, { directoPS: true });
    log.push(`${h.nombre}: ${almas} alma(s) consumida(s) → ${extra} daño verdadero extra`);
  }

  // Equinoccio (Classes 0.14 L651): el objetivo elimina la Parálisis.
  if (esCarbonUtil && h.id === "equinoccio" && foe && foe.est) {
    delete foe.est.eeActivos.paralisis;
    if (foe.est.eeContadores) foe.est.eeContadores.paralisis = 0;
    log.push(`Equinoccio: ${foe.pj.nombre} elimina la Parálisis`);
  }
  const eeDeclarada = (h.ee && h.ee.id) || h.aplicaEE || null;
  if (eeDeclarada && normalizarEE(eeDeclarada) !== "invocacion" && h.id !== "via_crucis" && h.id !== "equinoccio" && h.id !== "pozo_afligidor") {
    const norm = normalizarEE(eeDeclarada);
    const yaEnEes = Array.isArray(h.ees)
      && h.ees.some(e => e && normalizarEE(e.id) === norm);
    const yaEnImbuir = Boolean(h.sim && h.sim.imbuir && h.sim.imbuir.ee
      && normalizarEE(h.sim.imbuir.ee) === norm);
    if (!yaEnEes && !yaEnImbuir) {
      const pot = (h.ee && h.ee.pot != null) ? h.ee.pot : (reglas.eePotenciaDefecto || 3);
      aplicarEE(foe, norm, potEEPara(u, norm, pot, reglas), reglas, log, { ignoraInmunidad: true });
      log.push(`${h.nombre}: aplica ${pot} ${nombreEE(foe, norm)} a ${foe.pj.nombre}`);
    }
  }
  // Fix 4: tirada de Voluntad real; solo provoca si el objetivo NO resiste.
  if (h.sim && h.sim.volCheck && foe && foe.est) {
    const tVol = tirar(u.pj.atrs.VOL || 0, { statPlus: esStatCelestial(u, "VOL") }, reglas);
    const tFoe = tirar(foe.pj.atrs.VOL || 0, { statPlus: esStatCelestial(foe, "VOL") }, reglas);
    const pierde = tFoe.exitos < tVol.exitos
      || (tFoe.exitos === tVol.exitos && tFoe.seises < tVol.seises);
    if (pierde) {
      foe.est.provocado = true;
      foe.est.provocadoPor = u.pj.nombre;
      log.push(`${h.nombre}: ${foe.pj.nombre} falla VOL (${tFoe.exitos} vs ${tVol.exitos}) y queda Provocado`);
      // Clases 0.14: el fallo de VOL también recibe 60 de daño arcano.
      if (h.sim.danoSiFallaVol) {
        danoDirecto(u, foe, Number(h.sim.danoSiFallaVol) || 60,
          h.sim.tipoDano || "arcano", reglas, log);
      }
    } else {
      log.push(`${h.nombre}: ${foe.pj.nombre} resiste VOL (${tFoe.exitos} vs ${tVol.exitos})`);
    }
  }
  // Fix 4: el descenso consume el vuelo del Guardián.
  if (h.sim && h.sim.consumeVuelo) {
    u.est.vuelo = false;
    u.est.electromorfismo = false;
    log.push(`${h.nombre}: ${u.pj.nombre} deja de volar`);
  }
  // Clases 0.14: con AP sana 60 PS a los aliados del área (en grupo sana a todo el equipo vivo).
  if (h.sim && h.sim.curacionSiAP && accionPagada === "AP") {
    const curaJ = Number(h.sim.curacionSiAP) || 60;
    curarPS(u, curaJ, log, `${h.nombre} (AP)`);
    if (esCarbonUtil) {
      for (const ali of _aliadosVivosDe(u, reglas, false)) {
        curarPS(ali, curaJ, log, `${h.nombre} (AP aliado)`);
      }
    }
  }
  // Efectos específicos de las 15 habilidades activas Carbono y utilidades únicas
  if (esCarbonUtil) {
    const esAP = accionPagada === "AP" || accionPagada === "AP+AS" || accionPagada === "2AP";
    // Hambre Espectral / Psicopompo: pasivas Ejecutables como utilidad.
    if (h.id === "hambre_espectral") {
      const terrorActH = tieneEE(foe, "terror");
      const terrorContH = (foe.est.eeContadores && foe.est.eeContadores.terror) || 0;
      if (terrorContH <= 0 && !terrorActH) {
        log.push(`Hambre Espectral: ${foe.pj.nombre} no tiene Terror (0 PS recuperados)`);
        return false;
      }
      const factorH = Math.min(6, terrorContH || 3);
      curarPS(u, 10 * factorH, log, h.nombre);
      log.push(`Hambre Espectral: ${10 * factorH} PS recuperados (${factorH} Terror)`);
    } else if (h.id === "psicopompo") {
      aplicarEE(foe, "debilidad", 1, reglas, log, { ignoraInmunidad: true });
      log.push(`Psicopompo: ${foe.pj.nombre} recibe Debilidad 1 (Terror activo)`);
    } else if (h.id === "rabia_descontrolada") {
      // Rabia Descontrolada activa: ejecuta 1 ataque principal inmediato.
      const rRabia = resolverAtaque(u, foe, {
        defensa: "auto",
        accion: accionPagada === "AS" ? "as" : "ap",
        aplicaEE: firmaAplicable(u),
        noReacciones: true,
        esContraataque: false,
      }, reglas, "rabia_descontrolada");
      if (rRabia && rRabia.log) log.push(...rRabia.log);
      u.est.buffs.rabiaDescontrolada = true;
      log.push(`Rabia Descontrolada: ${u.pj.nombre} ejecuta 1 ataque principal contra ${foe.pj.nombre}`);
    }
    // Utilerias exclusivas Wave 2A (Fenix / Arquitecto-F).
    if (h.id === "combustion") {
      const postC = posturaFenixDe(u);
      let cargasC = 0;
      for (const kC of Object.keys(u.est.eeContadores || {})) {
        cargasC += Math.max(0, Number(u.est.eeContadores[kC]) || 0);
      }
      u.est.eeContadores = {};
      if (postC.rojo) {
        for (const kA of Object.keys(u.est.eeActivos || {})) {
          delete u.est.eeActivos[kA];
          cargasC++;
        }
      }
      log.push(`${h.nombre} (${postC.rojo ? "Rojo" : "Azul"}): limpia ${cargasC} carga(s) de EE`);
      if (!postC.rojo) curarPS(u, cargasC * 10, log, h.nombre);
    } else if (h.id === "control_entropico") {
      const postCE = posturaFenixDe(u);
      const esRojoCE = postCE.rojo && !postCE.azul;
      if (esRojoCE) {
        const mitadCE = Math.round(u.d.psMax * 0.5);
        const perdidosCE = Math.max(0, u.est.ps - mitadCE);
        u.est.ps = Math.min(u.est.ps, mitadCE);
        const ascuasCE = Math.floor(perdidosCE / 30);
        u.est.ascuas = Math.min(9, (u.est.ascuas || 0) + ascuasCE);
        log.push(`Exotermia: ${perdidosCE} PS -> ${ascuasCE} Ascua(s) (${u.est.ascuas}/9)`);
      } else {
        const rCE = resolverAtaque(u, foe, {
          defensa: "auto", tipoDano: "fuego", perfil: [30, 60, 20],
          esHechizo: true, habilidadId: "control_entropico", accion: accionPagada,
        }, reglas, "control_entropico");
        if (rCE && rCE.log) for (const lCE of rCE.log) log.push(lCE);
        let curaCE = ((rCE && rCE.aAG) || 0) + ((rCE && rCE.aPS) || 0);
        if (foe.est.caido || foe.est.moribundo) curaCE *= 2;
        if (curaCE > 0) curarPS(u, curaCE, log, `${h.nombre} (Endotermia)`);
      }
    } else if (h.id === "combustion_pura") {
      const postCP = posturaFenixDe(u);
      if (postCP.rojo && !postCP.azul) {
        const objetivoCP = aliadoMasHerido(u) || u;
        const curaCP = Math.max(5, (u.pj.atrs.CON || 3) * 5);
        curarPS(objetivoCP, curaCP, log, h.nombre);
        u.est.buffs.combustionPuraRojo = { cura: curaCP };
        log.push(`Combustion Pura (Rojo): ${objetivoCP.pj.nombre} +${curaCP} PS (Circular 4)`);
      } else {
        u.est.buffs.combustionPuraAzul = true;
        log.push("Combustion Pura (Azul): 0 AG e inmune a perder PS hasta su proximo turno");
      }
    } else if (h.id === "ascuas") {
      const nA = Math.min(3, u.est.ascuas || 0);
      if (nA > 0) {
        u.est.ascuas -= nA;
        curarPS(u, nA * 30, log, h.nombre);
        log.push(`Ascuas: consume ${nA} -> +${nA * 30} PS`);
      } else {
        log.push("Ascuas: sin cargas disponibles");
      }
    } else if (h.id === "creacion_de_terreno") {
      u.est.murosArquitecto = (u.est.murosArquitecto || 0) + 2;
      const rivalesCT = _enemigosVivosDe(u, foe, reglas);
      if (foe && foe.est && rivalesCT.indexOf(foe) < 0) rivalesCT.push(foe);
      for (const rivCT of rivalesCT) {
        if (!rivCT || !rivCT.est) continue;
        if (unidadVuelaCarbon(rivCT)) continue;
        rivCT.est.enTerrenoDificil = true;
        rivCT.est.targetAltoBono = 0.20;
      }
      log.push(`Creacion de Terreno: +2 muros (${u.est.murosArquitecto}); terreno dificil (-25% flanqueo, +20% foco al PJ con mas vida)`);
    } else if (h.id === "trampolin") {
      const tA = tirar(u.pj.atrs.FUE || 0, { statPlus: esStatCelestial(u, "FUE") }, reglas);
      const tB = tirar(foe.pj.atrs.FUE || 0, { statPlus: esStatCelestial(foe, "FUE") }, reglas);
      const ganaT = tA.exitos > tB.exitos || (tA.exitos === tB.exitos && tA.seises > tB.seises);
      if (ganaT) {
        let cargasT = 0;
        if (foe.est.eeContadores && (foe.est.eeContadores.paralisis || 0) > 0) {
          cargasT = Math.min(3, foe.est.eeContadores.paralisis);
          foe.est.eeContadores.paralisis -= cargasT;
        }
        const rTramp = resolverMovimientoForzado(u, foe, 7 + cargasT, {}, reglas, log);
        log.push(`Trampolin: FUE ${tA.exitos} vs ${tB.exitos} -> Retroceso ${7 + cargasT}${cargasT ? ` (+${cargasT} Paralisis)` : ""}${rTramp && rTramp.choqueEnemigo ? " con choque" : ""}`);
      } else {
        log.push(`Trampolin: ${foe.pj.nombre} resiste (FUE ${tB.exitos} vs ${tA.exitos})`);
      }
    } else if (h.id === "tuneladora_de_metro") {
      u.est.tuneladoraActiva = true;
      log.push(`${h.nombre}: +50% de flanqueo para ${u.pj.nombre} y sus aliados`);
    } else if (h.id === "control_de_propiedad") {
      u.est.estacasActivas = true;
      if (u.est.escultura) {
        u.est.escultura.inmunidades = Math.min(3, (u.est.escultura.inmunidades || 0) + 2);
      }
      log.push(`${h.nombre}: estacas activas (+50 perforante)${u.est.escultura ? " y Escultura +2 inmunidades" : ""}`);
    } else if (h.id === "placas_protectoras") {
      const destinosP = [];
      if (Array.isArray(u.est.aliadosUnidades)) {
        const heridosP = u.est.aliadosUnidades.filter(aliP =>
          aliP && aliP.est && !aliP.est.caido && !aliP.est.muerto && aliP !== u);
        heridosP.sort((aP, bP) =>
          (aP.est.ps / Math.max(1, aP.d.psMax)) - (bP.est.ps / Math.max(1, bP.d.psMax)));
        for (const aliP of heridosP.slice(0, 2)) destinosP.push(aliP);
      }
      for (const aliP of destinosP) {
        aliP.est.inmunidades = (aliP.est.inmunidades || 0) + 1;
        aliP.est.placaExplosiva = true;
      }
      u.est.inmunidades = (u.est.inmunidades || 0) + (3 - destinosP.length);
      u.est.placaExplosiva = true;
      log.push(`Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)`);
    } else if (h.id === "escultura") {
      const inmEsc = Math.min(3, 1 + (u.est.estacasActivas ? 2 : 0));
      u.est.escultura = { inmunidades: inmEsc };
      log.push(`Escultura: invocada con ${inmEsc} inmunidad(es)`);
    } else if (h.id === "ring") {
      u.est.murosArquitecto = (u.est.murosArquitecto || 0) + 4;
      const rivalesRing = _enemigosVivosDe(u, foe, reglas);
      if (foe && foe.est && rivalesRing.indexOf(foe) < 0) rivalesRing.push(foe);
      for (const rivRing of rivalesRing) {
        if (!rivRing || !rivRing.est) continue;
        if (!unidadVuelaCarbon(rivRing)) rivRing.est.enTerrenoDificil = true;
        aplicarEE(rivRing, "paralisis", 3, reglas, log, { ignoraInmunidad: true });
      }
      log.push(`Ring: +4 muros (${u.est.murosArquitecto}) y Paralisis 3 en Circular 4`);
    }
    if (h.id === "tsunami") {
      const curasTsunami = Math.max(1, Math.min(3, Math.floor(cargasTsunami / 6))) * 60;
      curarPS(u, curasTsunami, log, "Tsunami");
      const tramosTsunami = Math.max(1, Math.floor(cargasTsunami / 6));
    u.est.buffs.tsunamiDesarmado = { bas: 30 * tramosTsunami, agr: 0 };
      log.push(`Tsunami: ${cargasTsunami} carga(s) de EE absorbidas → ${curasTsunami} PS y +10 Bas / +30 Agr desarmado`);
    } else if (h.id === "empacadora") {
      const almasConv = Math.min(2, u.est.almas || 0);
      if (almasConv > 0) u.est.almas -= almasConv;
      u.est.balasHeno = (u.est.balasHeno || 0) + 2;
      log.push(`Empacadora: ${almasConv} Alma(s) → ${u.est.balasHeno} bala(s) de heno disponibles`);
    } else if (h.id === "apoptosis") {
      const poolApo = esAP ? statTECDe(u) : poolASCarbon(statTECDe(u), reglas);
      const tApo = tirar(poolApo, {}, reglas);
      const ex = Math.max(1, tApo.exitos || 0);
      foe.est.desventajaDef = Math.min(4, (foe.est.desventajaDef || 0) + Math.min(3, ex));
      u.est.buffs.ventajaProximoAtaque = Math.min(3, (u.est.buffs.ventajaProximoAtaque || 0) + Math.min(2, ex));
      log.push(`Apoptosis: ${ex} éxitos → ${foe.pj.nombre} -${Math.min(3, ex)} desv. def, +${Math.min(2, ex)} vent. próximo ataque`);
    } else if (h.id === "aullido") {
      const tVol = tirar(u.pj.atrs.VOL || 0, { statPlus: esStatCelestial(u, "VOL") }, reglas);
      // Área Circular 2 del Familiar: el objetivo principal siempre entra;
      // cada enemigo adicional entra con la probabilidad del área (40%).
      const pctAullido = porcentajeArea("circular", 2);
      const rivalesAullido = [foe].concat(_enemigosVivosDe(u, foe, reglas)
        .filter(r => r && r !== foe));
      rivalesAullido.forEach((rival, idx) => {
        if (!rival || !rival.est || rival.est.caido) return;
        if (idx > 0 && RNG() >= pctAullido) {
          log.push(`Aullido: ${rival.pj.nombre} queda fuera del área circular 2 (${Math.round(pctAullido * 100)}%)`);
          return;
        }
        const tR = tirar(rival.pj.atrs.VOL || 0, { statPlus: esStatCelestial(rival, "VOL") }, reglas);
        if (tR.exitos < tVol.exitos || (tR.exitos === tVol.exitos && tR.seises < tVol.seises)) {
          rival.est.provocado = true;
          rival.est.provocadoPor = "Familiar de " + u.pj.nombre;
          log.push(`Aullido: ${rival.pj.nombre} provocado por el Familiar`);
        }
      });
      if (esAP) {
        const maxF = u.est.familiarMaxInmunidades || 3;
        u.est.familiarInmunidades = Math.min(maxF, (u.est.familiarInmunidades || 0) + 1);
        u.est.familiarActivo = true;
        log.push(`Aullido (AP): Familiar recupera +1 inmunidad (${u.est.familiarInmunidades}/${maxF})`);
      }
    } else if (h.id === "camada") {
      if (!familiarListo(u)) {
        u.est.familiarInvocadoUnaVez = true;
        u.est.familiarActivo = true;
        u.est.familiarInmunidades = u.est.familiarMaxInmunidades || 3;
        u.est.familiarPS = u.d.psMax;
        u.est.familiarAG = u.d.agMax;
        u.est.familiarUnidad = null;
      }
      u.est.familiaresExtra = Math.min(3, (u.est.familiaresExtra || 0) + 1);
      log.push(`Camada: +1 Familiar adicional (total ${1 + u.est.familiaresExtra} familiares para Tándem)`);
    } else if (h.id === "fusion_espiritual") {
      const inmF = Math.max(1, u.est.familiarInmunidades || 3);
      u.est.buffs.fusionEspiritual = { golpesMitad: inmF, descuentoRC: 1 };
      log.push(`Fusión Espiritual: habilidades -1 RC este turno y próximos ${inmF} golpes a mitad de daño`);
    } else if (h.id === "gran_espiritu") {
      const maxF = u.est.familiarMaxInmunidades || 3;
      u.est.familiarInvocadoUnaVez = true;
      u.est.familiarActivo = true;
      u.est.familiarInmunidades = maxF;
      u.est.buffs.granEspirituTurnos = 2;
      log.push(`Gran Espíritu: Familiar restaurado (${maxF} inm.) +20 Bas/+30 Agr y proficiencia 2 turnos`);
    } else if (h.id === "caverna") {
      u.est.buffs.cavernaActiva = true;
      log.push(`Caverna: el Familiar cubre como cúpula protectora (${u.est.familiarInmunidades} inm.)`);
    } else if (h.id === "pozo_aberrante") {
      u.est.pozoActivo = true;
      u.est.pozoTurnos = 3;
      log.push(`Pozo Aberrante desplegado (3 turnos; absorbe EE de aliados y habilita Pozo Protector)`);
    } else if (h.id === "pozo_afligidor") {
      // Pozo Afligidor: Erosión 3 + Parálisis 1 + Terror 1 + Cansancio 1.
      aplicarEE(foe, "erosion", 3, reglas, log, { ignoraInmunidad: true });
      aplicarEE(foe, "paralisis", 1, reglas, log, { ignoraInmunidad: true });
      aplicarEE(foe, "terror", 1, reglas, log, { ignoraInmunidad: true });
      aplicarEE(foe, "cansancio", 1, reglas, log, { ignoraInmunidad: true });
      log.push(`Pozo Afligidor: ${foe.pj.nombre} sufre Erosión 3, Parálisis 1, Terror 1 y Cansancio 1`);
    } else if (h.id === "pozo_protector") {
      // La propia habilidad crea/activa el pozo si aún no existe.
      if (!u.est.pozoActivo) {
        u.est.pozoActivo = true;
        u.est.pozoTurnos = Math.max(1, u.est.pozoTurnos || 0);
      }
      u.est.pozoProtector = { turnos: 1, conAP: esAP };
      log.push(`Pozo Protector (${esAP ? "AP" : "AS"}): aliados reciben -1 desv. enemiga${esAP ? "" : " (rivales ganan proficiencia vs Aberrante)"}`);
    } else if (h.id === "calamidad") {
      u.est.calamidadUsada = true;
      u.est.calamidadActiva = true;
      u.d.psMax += 300;
      u.d.agMax += 50;
      u.est.ps = Math.min(u.d.psMax, u.est.ps + 300);
      u.est.ag = Math.min(u.d.agMax, u.est.ag + 50 + 3 * (u.d.recup || 20));
      u.est.expuesto = false;
      log.push(`Calamidad: +300 PS máx/actual, +50 AG máx/actual y +3 recups AG`);
    } else if (h.id === "depredacion") {
      const tDep = tirar(statTECDe(u), {}, reglas);
      const mult = esAP ? 40 : 10;
      curarPS(u, Math.max(mult, (tDep.exitos || 1) * mult), log, h.nombre);
    } else if (h.id === "fuerza_colosal") {
      const bonoFC = Math.max(1, coste || 1);
      u.est.buffs.fuerzaColosal = (u.est.buffs.fuerzaColosal || 0) + bonoFC;
      log.push(`Fuerza Colosal: +${bonoFC} éxitos garantizados al próximo ataque`);
    } else if (h.id === "ultimatum") {
      u.est.ag = u.d.agMax;
      u.est.expuesto = false;
      u.est.buffs.ultimatum = true;
      if ((u.est.cargasIra || 0) > 0 && u.est.ps < u.d.psMax) {
        const faltan = u.d.psMax - u.est.ps;
        const usarIra = Math.min(u.est.cargasIra, Math.ceil(faltan / 30));
        u.est.cargasIra -= usarIra;
        curarPS(u, usarIra * 30, log, `Ultimátum (${usarIra} Ira)`);
      }
      log.push(`Ultimátum: AG al máximo (${u.est.ag}) y daño a PS redirigido al 50% al AG hasta exposición`);
    } else if (h.id === "vendaval") {
      if ((u.est.semillasAlma || 0) > 0) {
        const topeV = Math.max(1, u.est.almasMax || u.pj.atrs.AGI || 9);
        const brotanV = Math.min(Math.max(0, topeV - (u.est.almas || 0)), u.est.semillasAlma);
        u.est.almas = (u.est.almas || 0) + brotanV;
        u.est.semillasAlma = 0;
        log.push(`Vendaval: ${brotanV} Semilla(s) de Alma brotan de inmediato (${u.est.almas}/${topeV})`);
      }
      const tope = Math.max(1, u.est.almasMax || u.pj.atrs.AGI || 9);
      u.est.almas = Math.min(tope, (u.est.almas || 0) + 2);
      if (!u.est.buffs.imbuir) {
        // Classes 0.14.md: la cosecha por corte es +40 químico, sin Terror.
        u.est.buffs.imbuir = { danoExtra: 40, tipo: "quimico" };
      }
      log.push(`Vendaval: madura +2 Almas (${u.est.almas}/${tope}) y prepara cosecha (+40 químico)`);
      // Evento al_segar_alma -> Renovación Anímica
      const hRen = habilidadDe(u, "renovacion_animica");
      if (hRen && u.est.rc >= _rcEfectivoCarbon(u, 3)) {
        const aliadoHerido = _aliadosVivosDe(u, reglas, true).find(a => a.est.ps < a.d.psMax * 0.45 || a.est.ag < a.d.agMax * 0.45);
        if (aliadoHerido) {
          const pick = _elegirReaccionCarbon(u, aliadoHerido, [hRen], "al_segar_alma", reglas, log);
          if (pick) {
            gastarRC(u, _rcEfectivoCarbon(u, 3), log, hRen.nombre + " (reacción)");
            if (aliadoHerido.est.ps < aliadoHerido.d.psMax * 0.4) {
              curarPS(aliadoHerido, 5 * Math.max(10, aliadoHerido.d.recup || 20), log, hRen.nombre);
            } else {
              curarAG(aliadoHerido, 3 * (aliadoHerido.d.recup || 20), log, hRen.nombre);
            }
            u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
            u.est.stats.reacciones = (u.est.stats.reacciones || 0) + 1;
          }
        }
      }
    } else if (h.id === "transmigracion_del_alma") {
      foe.est.almaTransmigrada = true;
      log.push(`Transmigración del Alma: ${foe.pj.nombre} ignora todas sus RS hasta su próximo turno`);
    } else if (h.id === "renovacion_animica") {
      const objetivoR = aliadoMasHerido(u) || u;
      if (objetivoR.est.ps < objetivoR.d.psMax * 0.45) {
        curarPS(objetivoR, 5 * Math.max(10, objetivoR.d.recup || 20), log, h.nombre);
      } else {
        curarAG(objetivoR, 3 * (objetivoR.d.recup || 20), log, h.nombre);
      }
    } else if (h.id === "dia_del_juicio") {
      const conv = Math.min(3, Math.max(1, u.est.almas || 0));
      if (u.est.almas > 0) u.est.almas = Math.max(0, u.est.almas - conv);
      u.est.espectros = Math.min(4, (u.est.espectros || 0) + conv);
      log.push(`Día del Juicio: ${conv} Espectro(s) invocado(s) (total ${u.est.espectros})`);
    } else if (h.id === "trampa_improvisada") {
      const nTr = esAP ? 2 : 1;
      u.est.trampas = Math.min(4, (u.est.trampas || 0) + nTr);
      log.push(`Trampa Improvisada (${esAP ? "AP" : "AS"}): +${nTr} trampa(s) (total ${u.est.trampas})`);
    } else if (h.id === "vision_remota") {
      u.est.visionRemota = true;
      log.push(`Visión Remota: inmune a flanqueo/espalda y +1 ventaja en ataques a distancia`);
    } else if (h.id === "fuego_de_apoyo") {
      const tFA = tirar(poolASCarbon(statTECDe(u), reglas), {}, reglas);
      const exFA = Math.max(1, tFA.exitos || 1);
      foe.est.desventajaDef = Math.min(4, (foe.est.desventajaDef || 0) + exFA);
      foe.est.rdeRecibidoExtra = (foe.est.rdeRecibidoExtra || 0) + 3;
      u.est.buffs.fuegoApoyoRdE = 3;
      log.push(`Fuego de Apoyo: ${foe.pj.nombre} -${exFA} desv. def y +3 RdE al próximo ataque`);
    } else if (h.id === "matriz_de_ejecucion") {
      u.est.buffs.matrizEjecucion = true;
      log.push(`Matriz de Ejecución: duplica los efectos numéricos de piezas este turno (destruye la pieza usada)`);
    } else if (h.id === "deus_ex_machina") {
      if (u.est.buffs.deusExMachina) {
        delete u.est.buffs.deusExMachina;
        _sincronizarPiezasPersistentes(u);
        log.push(`Deus Ex Machina: desactivado`);
      } else {
        u.est.buffs.deusExMachina = true;
        log.push(`Deus Ex Machina: +3 ranuras de pieza pero 2× daño recibido`);
      }
    } else if (h.id === "polimeros_aeroespaciales") {
      u.est.buffs.polimerosRS = 10;
      u.est.vuelo = true;
      u.est.enTerrenoDificil = false;
      log.push(`Polímeros Aeroespaciales: +10 a todas las RS y vuelo activo`);
    } else if (_esAceleracionVelocista(h)) {
      u.est.extraAATurno = (u.est.extraAATurno || 0) + 1;
      log.push(`Aceleración (Velocista): +1 límite de Acciones Adicionales este turno`);
    } else if (h.id === "tiempo_en_una_botella") {
      u.est.botellaCiclo = u.est.cicloActual || 1;
      u.est.acciones = { ap: true, as: true, apExtra: false };
      u.est.aaUsadas = 0;
      u.est.preservarComboTurno = true;
      curarAG(u, u.d.recup || 20, log, h.nombre);
      log.push(`Tiempo en una Botella: turno extra inmediato manteniendo combo (${u.est.comboCount || 0})`);
    } else if (h.id === "via_crucis") {
      aplicarEE(u, "debilidad", 6, reglas, log, { ignoraInmunidad: true });
      u.est.maxInmunidades = Math.max(u.est.maxInmunidades || 3, 6);
      const antesVC = u.est.inmunidades || 0;
      let ganadasVC = 0;
      if (pasivaSimDe(u, "providenciaTransfiereInm") > 0) {
        ganadasVC = ganarInmunidadCarbon(u, 3, log, u.est.maxInmunidades);
      } else {
        u.est.inmunidades = Math.min(u.est.maxInmunidades, antesVC + 3);
        ganadasVC = u.est.inmunidades - antesVC;
      }
      log.push(`Vía Crucis: +6 cargas Debilidad propia → +${ganadasVC} inmunidades (${u.est.inmunidades}/${u.est.maxInmunidades})`);
    } else if (h.id === "aleteo_majestuoso") {
      const noVolaba = !u.est.vuelo;
      if (noVolaba) { u.est.vuelo = true; u.est.enTerrenoDificil = false; }
      const enemigosA = _enemigosVivosDe(u, foe, reglas).slice(0, noVolaba ? 3 : 2);
      const tAl = tirar(esAP ? statTECDe(u) : poolASCarbon(statTECDe(u), reglas), {}, reglas);
      for (const rv of enemigosA) {
        if ((tAl.exitos || 0) >= 1) {
          rv.est.derribado = true;
          log.push(`Aleteo Majestuoso: ${rv.pj.nombre} derribado y empujado`);
        }
      }
      if (noVolaba) log.push(`Aleteo Majestuoso: ${u.pj.nombre} emprende el vuelo (área circular 3)`);
    } else if (h.id === "alas_doradas") {
      if (!u.est.vuelo) {
        u.est.vuelo = true;
        u.est.enTerrenoDificil = false;
      }
      log.push(`Alas Doradas: ${u.pj.nombre} emprende Vuelo Sagrado`);
    } else if (h.id === "en_punto" && esAP) {
      const curaEP = Math.max(10, (u.est.contadorIniciativa || 0) * 10);
      const _mlEP = (u.est && u.est._aliadoObjetivoML);
      const objetivoEP = (_mlEP && _mlEP.est && !_mlEP.est.caido && !_mlEP.est.muerto)
        ? _mlEP : u;
      curarPS(objetivoEP, curaEP, log, "En Punto (AP)");
    }
  }
  const destruidaMatriz = !!(esCarbonUtil && h.sim && h.sim.pieza && u.est.buffs && u.est.buffs.matrizEjecucion);
  if (destruidaMatriz) {
    u.est.piezasDestruidas = u.est.piezasDestruidas || {};
    u.est.piezasDestruidas[h.id] = true;
    log.push(`Matriz de Ejecución: pieza ${h.nombre} destruida tras sobrecarga`);
  }
  consumirPieza(u, h, reglas, log);
  // Fix Futurista (Classes 0.14 L771): la pieza destruida por Matriz de
  // Ejecución deja su ranura libre de inmediato.
  if (destruidaMatriz) _descontarPiezaDestruida(u, h.id);
  return true;
}

// Cargas totales de EE de todas las criaturas vivas (Tsunami): 6 por EE activa
// más los contadores acumulados.
function _cargasEETotales(u, foe, reglas) {
  let total = 0;
  const unidades = [];
  for (const e of _enemigosVivosDe(u, foe, reglas)) unidades.push(e);
  for (const a of _aliadosVivosDe(u, reglas, true)) {
    if (unidades.indexOf(a) < 0) unidades.push(a);
  }
  for (const x of unidades) {
    if (!x || !x.est) continue;
    total += Object.keys(x.est.eeActivos || {}).length * 6;
    const cont = x.est.eeContadores || {};
    for (const k of Object.keys(cont)) total += Number(cont[k]) || 0;
  }
  return total;
}

// Empacadora: gasta balas de heno como almas (2→1, 3→2, 4→3; 1 de arancel).
function _gastarBalasHeno(u, faltan) {
  const disp = u.est.balasHeno || 0;
  if (!(faltan > 0) || disp < 2) return 0;
  const n = Math.min(disp, faltan + 1);
  if (n < 2) return 0;
  u.est.balasHeno = disp - n;
  return n - 1;
}

function ejecutarAtaqueHabilidad(u, foe, h, reglas, log, opts) {
  opts = opts || {};
  if (h && h.id === "acto_reflejo") return _actoReflejoCarbon(u, foe, h, reglas, log, opts);
  if (!h || !h.dano || foe.est.caido) return null;
  // Fix 8: las piezas activas del Futurista respetan las ranuras del turno.
  if (!puedeUsarPieza(u, h)) return null;
  const carbonH = !!(reglas && reglas.modoCarbon);
  // Fix Futurista (Classes 0.14 L737): una Marca Orbital ya armada impide
  // volver a lanzar Infraestructura de Red (no se puede duplicar).
  if (carbonH && h.id === "infraestructura_de_red" && u.est.marcaOrbitalPendiente) return null;
  // Fuente (Arquitecto): solo golpea a objetivos en terreno dificil.
  if (carbonH && h.id === "fuente"
    && (!(foe.est && foe.est.enTerrenoDificil) || unidadVuelaCarbon(foe))) {
    if (log) log.push(`${h.nombre}: el objetivo no esta en terreno dificil`);
    return null;
  }
  const costeBaseRaw = rcDeCoste(h);
  const costeBase = carbonH ? _rcEfectivoCarbon(u, costeBaseRaw) : costeBaseRaw;
  if (u.est.rc < costeBase) return null;
  // Familiar Espiritual: mientras no esté operativo, usar la habilidad es la
  // invocación (1 AP + 1 RC, 3 inmunidades del Familiar), no un ataque.
  if (esInvocacionFamiliar(h) && !familiarListo(u)) {
    if (!opts.yaPagoAccion) {
      if (!u.est.acciones.ap) return null;
      u.est.acciones.ap = false;
    }
    gastarRC(u, costeBase, log, h.nombre);
    u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
    aplicarEfectosDeclarativos(u, foe, h, reglas, log);
    return { tier: "invocacion", invocado: true, dano: null, aAG: 0, aPS: 0, log };
  }
  // Alcance de las habilidades con perfil de arma: mismas reglas que el
  // ataque normal (el arma canónica es CAC; las de proyectil usan `rango`).
  const armaHab = u.pj && !u.pj.enemigo ? armaDePJ(u.pj) : ARMAS[0];
  const usaPerfilArma = !!h.perfilArma;
  const posHab = opcionesAtaqueCarbon(u, foe, reglas, armaHab);
  if (usaPerfilArma && !posHab.alcanza) {
    log.push(`${u.pj.nombre} no alcanza a ${foe.pj.nombre} con ${h.nombre} (${posHab.distanciaCasillas} casillas, alcance ${posHab.alcance})`);
    return null;
  }
  let pago = null;
  if (!opts.yaPagoAccion) {
    pago = pagarAccionHabilidad(u, h, opts.preferAP !== false, reglas);
    if (!pago) return null;
  }
  const accionHab = opts.accion || (pago === "AS" ? "as" : "ap");
  const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
  let costeFinal = carbonH ? _rcEfectivoCarbon(u, ef.costeTotal) : ef.costeTotal;
  let golpeBrutalTier = 3;
  let arremetidaRC = 1;
  let formaEtereaRC = 1;
  let inmolacionExtraRC = 0;
  let fuenteExtraRC = 0;
  if (carbonH) {
    if (h.id === "golpe_brutal") {
      // Classes 0.14 L392-394: 6 RC ejecuta (<200 PS), 5 RC Herida 3,
      // 4 RC daño verdadero vs Expuesto, 3 RC base (sin Herida).
      const rcDispGB = Math.max(u.est.rc || 0, Number(opts.rcExtra) || 0);
      if (foe.est.ps < 200 && rcDispGB >= _rcEfectivoCarbon(u, 6)) {
        golpeBrutalTier = 6; costeFinal = _rcEfectivoCarbon(u, 6);
      } else if (rcDispGB >= _rcEfectivoCarbon(u, 5)) {
        golpeBrutalTier = 5; costeFinal = _rcEfectivoCarbon(u, 5);
      } else if (foe.est.expuesto && rcDispGB >= _rcEfectivoCarbon(u, 4)) {
        golpeBrutalTier = 4; costeFinal = _rcEfectivoCarbon(u, 4);
      } else {
        golpeBrutalTier = 3; costeFinal = _rcEfectivoCarbon(u, 3);
      }
    } else if (h.id === "arremetida_imparable") {
      const inmFoe = foe.est.inmunidades || 0;
      arremetidaRC = Math.max(1, Math.min(3, inmFoe > 0 ? inmFoe : 1, u.est.rc));
      costeFinal = _rcEfectivoCarbon(u, arremetidaRC);
    } else if (h.id === "forma_eterea") {
      const nEn = _enemigosVivosDe(u, foe, reglas).length;
      formaEtereaRC = Math.max(1, Math.min(3, nEn, u.est.rc));
      costeFinal = _rcEfectivoCarbon(u, formaEtereaRC);
    } else if (h.id === "inmolacion") {
      inmolacionExtraRC = Math.max(0, Math.min(2, Number(opts.rcExtra) || 0));
      costeFinal = _rcEfectivoCarbon(u, Math.min(3, 1 + inmolacionExtraRC));
    } else if (h.id === "fuente") {
      fuenteExtraRC = Math.max(0, Math.min(1, Number(opts.rcExtra) || 0));
      costeFinal = _rcEfectivoCarbon(u, 3 + fuenteExtraRC);
    }
  }
  // Tejedor: coste variable y efectos de impacto de sus ataques.
  if (carbonH && h.id === "retroceso_de_seda") {
    const extraSeda = Number(opts.rcExtra) || 0;
    costeFinal = _rcEfectivoCarbon(u, 3 + extraSeda);
    u.est._postHit = { retroceso: extraSeda > 0 ? 8 : 7 };
  } else if (carbonH && h.id === "patada_con_impulso") {
    u.est._postHit = { retroceso: Math.max(3, Number(u.pj.atrs.FUE) || 3) };
  } else if (carbonH && h.id === "desestabilizar") {
    u.est._postHit = { derribo: true };
  }
  // Trance (Psi\u00f3nico): -1 RC a las habilidades celestiales.
  if (carbonH && u.est.buffs && u.est.buffs.trance) {
    costeFinal = Math.max(0, costeFinal - 1);
  }
  gastarRC(u, Math.min(costeFinal, u.est.rc), log, h.nombre);
  u.est.stats.habilidadesUsadas = (u.est.stats.habilidadesUsadas || 0) + 1;
  const multMatrizAtk = (carbonH && h.sim && h.sim.pieza && u.est.buffs && u.est.buffs.matrizEjecucion) ? 2 : 1;
  if (multMatrizAtk > 1 && ef.perfil) {
    ef.perfil = ef.perfil.map(x => x * multMatrizAtk);
    ef.eePot = (ef.eePot || 0) * multMatrizAtk;
  }

  // Efectos declarativos: los auto-buffs de postura (limpieza propia, vuelo)
  // se aplican al lanzar; el resto (escudo/curación/inmunidad/imbuir) solo
  // cuando el ataque impacta, para que un fallo no regale recursos.
  const autocastDeclarativo = !!(h.limpiaEEPropia || (h.sim && h.sim.vuelo));
  if (autocastDeclarativo) aplicarEfectosDeclarativos(u, foe, h, reglas, log);

  let tipo = h.tipoDano || "electrico";
  // Remodelacion (Arquitecto): proyectil Rango 3 con el perfil desarmado
  // (FUE + 3 por Celestial FUE) y tipo fisico elegible.
  if (carbonH && h.id === "remodelacion" && u.pj && !u.pj.enemigo) {
    const vaRem = valoresArma(u.pj, reglas);
    ef.perfil = vaRem.valores.slice();
    const tfRem = String(opts.tipoFisico || "perforante");
    tipo = TIPOS_FISICOS_CARBON.indexOf(tfRem) >= 0 ? tfRem : "perforante";
  }
  // Carbono: las habilidades `perfilArma` heredan el tipo del arma equipada
  // cuando no declaran uno propio (o el genérico contundente).
  if (reglas && reglas.modoCarbon && h.perfilArma && u.pj && !u.pj.enemigo
    && (!h.tipoDano || h.tipoDano === "contundente")) {
    const arma = armaDePJ(u.pj);
    const tentaculos = arma && arma.id === "desarmado" && pasivaSimDe(u, "desarmadoQuimicoCON") > 0;
    if (tentaculos) tipo = "quimico";
    else if (arma && arma.tipo) tipo = arma.tipo;
  }
  const mult = (h.multVsEE && h.multVsEE.ee.some(id => tieneEE(foe, id)))
    ? (h.multVsEE.mult || 1) : 1;
  // Penetración: Fijar Objetivo ignora escudos siempre; Ataque Penetrante
  // ignora resistencias y escudos solo si el objetivo está Marcado.
  const soloMarca = !!(h.sim && h.sim.ignoraEscudoSoloMarca);
  const penetraMarca = !soloMarca || tieneEE(foe, "marca");
  const ignoraEscudo = !!(h.sim && h.sim.ignoraEscudo && penetraMarca);
  const ignoraRS = !!(h.sim && h.sim.ignoraEscudoSoloMarca && tieneEE(foe, "marca"));
  const rompeEscudo = !!(h.sim && h.sim.rompeEscudo);
  // Aqueronte: consume hasta 3 Semillas de Alma por daño básico extra.
  let bonoAlmas = 0;
  if (reglas && reglas.modoCarbon && h.sim && h.sim.consumeAlmasBono) {
    let almas = Math.min(3, u.est.almas || 0);
    if (almas < 3) {
      const almasBalas = _gastarBalasHeno(u, 3 - almas);
      if (almasBalas > 0) {
        almas += almasBalas;
        log.push(`Empacadora: balas de heno → ${almasBalas} Alma(s) extra`);
      }
    }
    if (almas > 0) {
      bonoAlmas = almas * Number(h.sim.consumeAlmasBono);
      u.est.almas = Math.max(0, (u.est.almas || 0) - Math.min(almas, u.est.almas || 0));
      log.push(`${h.nombre}: ${almas} alma(s) consumida(s) → +${bonoAlmas} daño`);
    }
  }

  // Daño plano: no pasa por la oposición Bas/Agr/Crit, pero sí por defensas.
  if (h.dano.plano != null) {
    // Reloj de Bolsillo (Cronomante): programa 1 reloj que detona al inicio del siguiente turno (90 arcano + Parálisis 4).
    if (carbonH && h.id === "reloj_de_bolsillo") {
      u.est.relojesPendientes = u.est.relojesPendientes || [];
      u.est.relojesPendientes.push({ foe });
      if (pago === "2AP") u.est.relojesPendientes.push({ foe });
      log.push(`${h.nombre}: ${pago === "2AP" ? 2 : 1} reloj(es) programado(s) sobre ${foe.pj.nombre}`);
      consumirPieza(u, h, reglas, log);
      return { tier: "programado", dano: null, aAG: 0, aPS: 0, log };
    }
    // Forma Etérea (Segador): [1,3] RC atraviesa hasta X enemigos (30 químico c/u) y cosecha 1 alma por objetivo.
    if (carbonH && h.id === "forma_eterea") {
      const objetivosFE = _enemigosVivosDe(u, foe, reglas).slice(0, formaEtereaRC);
      let rUlt = null;
      const topeAlmas = Math.max(1, u.est.almasMax || u.pj.atrs.AGI || 9);
      for (const obj of objetivosFE) {
        rUlt = danoDirecto(u, obj, 30, "quimico", reglas, log, { ignoraEscudo, ignoraRS, rompeEscudo });
        u.est.almas = Math.min(topeAlmas, (u.est.almas || 0) + 1);
      }
      log.push(`Forma Etérea (${formaEtereaRC} RC): atraviesa ${objetivosFE.length} objetivo(s) (30 químico c/u) y cosecha +${objetivosFE.length} Alma(s)`);
      return rUlt;
    }
    // Tsunami (Aberrante): también crea un Pozo Aberrante en todo el campo.
    if (carbonH && h.id === "tsunami") {
      u.est.pozoActivo = true;
      u.est.pozoTurnos = 3;
    }
    // Fix 11: Crescendo escala con el contador de rondas del combate.
    const ronda = Math.max(1, u.est.cicloActual || 1);
    const planoBase = (h.sim && h.sim.crescendo ? 20 * ronda : (h.dano.plano || 0)) * multMatrizAtk;
    let valor = Math.round(planoBase * mult) + bonoAlmas;
    // Tempo (Cronomante): Crescendo (plano + Parálisis) suma +20 en ciclo par.
    if (h.sim && h.sim.crescendo && esCicloPar(u)) {
      valor += 20;
      log.push("Tempo: +20 daño (Crescendo, ciclo par)");
    }
    if (tieneEE(u, "debilidad")) valor = Math.round(valor / 2);
    const objetivosPlano = (carbonH && esAreaHabilidad(h))
      ? _enemigosVivosDe(u, foe, reglas).slice(0, 3)
      : [foe];
    let r = null;
    for (const obj of objetivosPlano) {
      const rObj = danoDirecto(u, obj, valor, tipo, reglas, log, {
        ignoraEscudo, ignoraRS, rompeEscudo,
      });
      if (!r) r = rObj;
      const eeId = ef.ee || (ef.aturd > 0 ? "aturdimiento" : null);
      const eePot = h.sim && h.sim.crescendo
        ? ronda
        : (ef.ee ? ef.eePot : ef.aturd);
      if (eeId) {
        aplicarEE(obj, eeId, potEEPara(u, eeId, eePot, reglas), reglas, log, { ignoraInmunidad: true });
      }
    }
    if (!autocastDeclarativo) aplicarEfectosDeclarativos(u, foe, h, reglas, log);
    log.push(`${h.nombre} de ${u.pj.nombre}: ${valor} ${tipo} plano${objetivosPlano.length > 1 ? ` (${objetivosPlano.length} obj.)` : ""}`);
    if (tipo === "electrico") ganarCarga(u, log);
    if (multMatrizAtk > 1) { u.est.piezasDestruidas = u.est.piezasDestruidas || {}; u.est.piezasDestruidas[h.id] = true; }
    consumirPieza(u, h, reglas, log);
    if (multMatrizAtk > 1) _descontarPiezaDestruida(u, h.id);
    return r;
  }

  let aplicaEE = ef.ee || (ef.aturd > 0 ? "aturdimiento" : null);
  let eePot = ef.ee ? ef.eePot : ef.aturd;
  const perfilMod = ef.perfil.slice();
  if (carbonH && h.id === "inmolacion") perfilMod[1] += 15 * inmolacionExtraRC;
  const comboAntes = u.est.comboCount || 0;
  let criticoAseg = false;
  let danoEnDefensa = 0;
  let soloEnEsquiva = false;
  let directoPSAtk = false;
  let danoAlActivarEE = 0;
  let tipoAlActivarEE = tipo;
  let critExtraAlActivarMarca = false;
  let statPlusAtk = false;

  if (carbonH) {
    // ── Velocista: efectos canónicos por número de golpe en Combinación Lumínica ──
    if (h.id === "combinacion_luminica") {
      if (comboAntes >= 0) {
        // Certeza: desde el 2º golpe hace daño básico (30) incluso si el rival
        // esquiva.
        danoEnDefensa = perfilMod[0] || 30;
        soloEnEsquiva = true;
      }
    } else if (h.id === "gancho") {
      if (comboAntes === 2) { criticoAseg = true; perfilMod[2] += 20; }
      if (comboAntes === 4) { perfilMod[1] += 15; }
    } else if (h.id === "patada_quebradora") {
      if (comboAntes <= 1) {
        aplicaEE = "herida"; eePot = Math.max(1, eePot);
      } else if (comboAntes === 3) {
        perfilMod[2] += 20; aplicaEE = "herida"; eePot = Math.max(2, eePot + 2);
      }
    } else if (h.id === "cierre") {
      if (comboAntes >= 5) {
        perfilMod[1] += 45; perfilMod[2] += 80; aplicaEE = "herida"; eePot = 4;
      } else if (comboAntes >= 4) {
        perfilMod[0] += 30; perfilMod[1] += 45; aplicaEE = "herida"; eePot = 2;
      }
    }
    // ── Cazador ──
    else if (h.id === "impacto_decisivo") {
      const cMarca = tieneEE(foe, "marca") ? 6 : ((foe.est.eeContadores && foe.est.eeContadores.marca) || 0);
      if (cMarca > 0) perfilMod[2] += cMarca * 20;
      aplicaEE = "marca"; eePot = 1;
      critExtraAlActivarMarca = true;
    } else if (h.id === "infierno_balistico") {
      aplicaEE = "marca"; eePot = 3;
    } else if (h.id === "ataque_penetrante") {
      // Classes 0.14 L474-478: solo explota una Marca existente para ignorar
      // RS/escudos; el ataque NO aplica Marca por sí mismo.
      aplicaEE = null; eePot = 0;
    }
    // ── Guardián ──
    else if (h.id === "esquirla_luminosa") {
      if (tieneEE(foe, "debilidad") || (foe.est.eeContadores.debilidad || 0) > 0) {
        perfilMod[0] += 20;
      }
    } else if (h.id === "omnipresencia") {
      eePot = (eePot || 1) + 2;
      danoAlActivarEE = 40;
      tipoAlActivarEE = "arcano";
    }
    // ── Destructor ──
    else if (h.id === "golpe_brutal") {
      if (golpeBrutalTier === 6) {
        directoPSAtk = true;
        perfilMod[0] = Math.max(perfilMod[0], 200);
        aplicaEE = null; eePot = 0;
      } else if (golpeBrutalTier === 5) {
        aplicaEE = "herida"; eePot = 3;
      } else if (golpeBrutalTier === 4) {
        directoPSAtk = true;
        aplicaEE = null; eePot = 0;
      } else {
        // 3 RC: la Herida 3 solo aparece al potenciar a >= 5 RC.
        aplicaEE = null; eePot = 0;
      }
    } else if (h.id === "arremetida_imparable") {
      danoEnDefensa = perfilMod[0] || 30;
    }
    // ── Chamán ──
    else if (h.id === "aullido_profano") {
      const aliadosAull = _aliadosVivosDe(u, reglas, true);
      const grupoAliAull = (reglas && reglas._aliadosGrupo) || [];
      const hayAliadoAull = aliadosAull.some(a => a && a !== u)
        || _aliadosVivosDe(u, reglas, false).length > 0
        || grupoAliAull.some(a => a && a !== u && !(a.est && a.est.caido));
      const hayFracturaAull = tieneEE(foe, "fractura")
        || ((foe.est.eeContadores && foe.est.eeContadores.fractura) || 0) > 0;
      if (hayFracturaAull && hayAliadoAull) {
        perfilMod[0] += 40;
        aplicaEE = null; eePot = 0;
      }
    } else if (h.id === "mutilacion_del_alma") {
      if (u.est.familiarActivo) eePot = (eePot || 1) + 2;
    } else if (h.id === "golpe_sobrecarga") {
      // Classes 0.14 L141: cada carga acumulada da +20 Agr y +1 Aturdimiento
      // al lanzar; el contador se consume en el golpe.
      const cargasGS = u.est.cargasSobrecarga || 0;
      if (cargasGS > 0) {
        perfilMod[1] += 20 * cargasGS;
        eePot = (eePot || 1) + cargasGS;
        u.est.cargasSobrecarga = 0;
        log.push(`Golpe Sobrecarga: consume ${cargasGS} carga(s) (+${20 * cargasGS} Agr, +${cargasGS} Aturdimiento)`);
      }
    }
    // ── Aberrante ──
    else if (h.id === "garras_extensibles") {
      const armaGar = u.pj && !u.pj.enemigo ? armaDePJ(u.pj) : null;
      if (armaGar && armaGar.id === "desarmado" && pasivaSimDe(u, "desarmadoQuimicoCON") > 0) {
        tipo = "quimico";
      }
    } else if (h.id === "aberrante_ii_7") {
      aplicaEE = null; eePot = 0;
      u.est.buffs.bonoEEPot = (u.est.buffs.bonoEEPot || 0) + 1;
    } else if (h.id === "cosecha_en_movimiento") {
      // Hereda el perfil y tipo del arma equipada del Segador.
      if (u.pj && !u.pj.enemigo) {
        const vaCos = valoresArma(u.pj, reglas);
        perfilMod[0] = vaCos.valores[0];
        perfilMod[1] = vaCos.valores[1];
        perfilMod[2] = vaCos.valores[2];
        if (vaCos.arma && vaCos.arma.tipo) tipo = vaCos.arma.tipo;
      }
    }
    // ── Futurista ──
    else if (h.id === "piezas_de_armadura") {
      if (!tieneEE(foe, "fractura") && (foe.est.eeContadores.fractura || 0) === 0) {
        aplicaEE = "fractura"; eePot = (eePot || 1) + 2;
      }
    } else if (h.id === "infraestructura_de_red") {
      danoAlActivarEE = 30;
      tipoAlActivarEE = tipo;
    } else if (h.id === "prototipos_de_robotica") {
      u.est.torretaActiva = true;
    }
    // ── Chamán: Gran Espíritu potencia ataques del Familiar ──
    if (esInvocacionFamiliar(h) && u.est.buffs && (u.est.buffs.granEspirituTurnos || 0) > 0) {
      perfilMod[0] += 20;
      perfilMod[1] += 30;
      statPlusAtk = true;
    }
  }

  // Fix cosmético: no imprimir "Aturdimiento 0" ni duplicar "Aturdimiento N, aturdimiento N".
  const aturdTxt = ef.aturd > 0 ? `, Aturdimiento ${ef.aturd}` : "";
  const aplicaEETxt = (aplicaEE && !(normalizarEE(aplicaEE) === "aturdimiento" && ef.aturd > 0))
    ? `, ${aplicaEE} ${eePot}` : "";
  log.push(`${h.nombre} de ${u.pj.nombre}${ef.extraRC ? ` (+${ef.extraRC} RC extra)` : ""}: perfil ${perfilMod.join("/")}${aturdTxt}${aplicaEETxt}`);
  if (carbonH && h.id === "llamarada" && posturaFenixDe(u).rojo) {
    u.est.llamaradasPendientes = (u.est.llamaradasPendientes || []).concat([
      { foe: foe, perfil: [30, 15, 20], tipo: "fuego" },
    ]);
    log.push("Llamarada (Rojo): area persistente de fuego 30 hasta el siguiente turno");
  }
  if (carbonH && h.id === "tornado_de_fuego") {
    u.est.tornadoFuegoPendiente = { foe: foe, perfil: [60, 30, 20], tipo: "fuego" };
    log.push("Tornado de Fuego: persistira hasta el siguiente turno");
  }
  if (carbonH && h.id === "inmolacion") u.est._inmolacionCobrada = false;

  const optsAtaque = {
    defensa: "auto", distancia: h.id === "remodelacion" ? 3 : (usaPerfilArma ? posHab.distancia : 0),
    zona: posHab.zona, accion: accionHab, tipoDano: tipo,
    perfil: perfilMod,
    aplicaEE: aplicaEE,
    eePot: eePot,
    area: h.id === "tag"
      ? false
      : (h.id === "cosecha_en_movimiento"
        ? _enemigosVivosDe(u, foe, reglas).length > 1
        : esAreaHabilidad(h)),
    areaForma: h.areaForma || null,
    areaTam: (h.areaTam || 1) + (h.id === "inmolacion" ? inmolacionExtraRC : 0),
    multVsEE: h.multVsEE || null,
    limpiaEE: ef.limpiaEE || h.limpiaEE || null,
    destruyeInmunidad: !!(h.sim && h.sim.destruyeInmunidad),
    destruyeInmunidadN: h.id === "arremetida_imparable" ? arremetidaRC : 1,
    ignoraEscudo, ignoraRS, rompeEscudo,
    bonoDanoFijo: bonoAlmas,
    zonal: esZonalHabilidad(h),
    esAS: esZonalHabilidad(h) ? true : undefined,
    areaInvocada: !!(h.sim && h.sim.areaInvocada),
    criticoAsegurado: criticoAseg,
    danoEnDefensa, soloEnEsquiva,
    consumeFracturaAParalisis: (h.sim && h.sim.consumeFracturaAParalisis) || 0,
    habilidadId: h.id,
    rcHabilidadExtra: Number(opts.rcExtra) || 0,
    directoPS: directoPSAtk,
    danoAlActivarEE, tipoAlActivarEE, critExtraAlActivarMarca,
    statPlusAtk,
    // Tempo (Cronomante): solo habilidades que aplican Parálisis.
    esHabilidad: true,
    tieneParalisis: Boolean(normalizarEE(aplicaEE) === "paralisis"
      || (Array.isArray(h.ees) && h.ees.some(e => e && normalizarEE(e.id) === "paralisis"))
      || (h.ee && normalizarEE(h.ee.id) === "paralisis")),
    // Bucle de Época: repetir una habilidad cuesta 1 + su coste base de RC.
    rcHabilidadBucle: carbonH ? costeBase : 0,
  };
  // Fix Wave 2 (Guardián): Esquirla Luminosa es un proyectil real.
  if (carbonH && h.id === "esquirla_luminosa") {
    optsAtaque.proyectil = true;
    optsAtaque.esRango = true;
    optsAtaque.ignoraTargetting = true;
  }

  // Fix Futurista (Classes 0.14 L737): Marca Orbital tarda un turno. Se paga
  // acción, RC y ranura ahora, pero el daño no se resuelve hasta el inicio
  // del siguiente turno del Futurista.
  if (carbonH && h.id === "infraestructura_de_red") {
    const destruidaMatrizOrb = multMatrizAtk > 1;
    if (destruidaMatrizOrb) {
      u.est.piezasDestruidas = u.est.piezasDestruidas || {};
      u.est.piezasDestruidas[h.id] = true;
      log.push(`Matriz de Ejecución: pieza ${h.nombre} destruida tras sobrecarga`);
    }
    consumirPieza(u, h, reglas, log);
    if (destruidaMatrizOrb) _descontarPiezaDestruida(u, h.id);
    u.est.marcaOrbitalPendiente = {
      h,
      // La detonación diferida conserva forma y tamaño canónicos del área.
      optsAtaque: Object.assign({}, optsAtaque, (() => {
        const espOrb = areaSpecHabilidad(h, u);
        return { area: true, formaArea: espOrb.forma, areaTam: espOrb.tam, areaAncho: espOrb.ancho };
      })()),
      tipo, perfil: perfilMod,
      eeId: aplicaEE, eePot,
      danoAlActivarEE: 30, tipoAlActivarEE: tipo,
      turno: opts.turno || "orbital",
    };
    log.push(`${h.nombre}: Marca Orbital armada sobre ${foe.pj.nombre}; detonará al inicio del siguiente turno`);
    return { ok: true, pendiente: true, danoBruto: 0, danoNeto: 0, impacto: false, log };
  }

  // Finisher (Velocista): 1 tirada de TEC -> si impacta, 3 ataques consecutivos SIN DEFENSA!
  if (carbonH && h.id === "finisher") {
    const rIni = resolverAtaque(u, foe, Object.assign({}, optsAtaque, { perfil: [0, 0, 0] }), reglas, opts.turno || h.id);
    if (!rIni || rIni.defendido || rIni.tier === "fallo") {
      log.push(...((rIni && rIni.log) || []));
      log.push("Finisher fallado/defendido");
      return rIni;
    }
    const perfilesFin = [
      { p: [30, 45, 60], ee: "herida", pot: 1 },
      { p: [30, 45, 80], ee: null, pot: 0, crit: true },
      { p: [60, 90, 80], ee: "herida", pot: 2 },
    ];
    let rUlt = rIni;
    for (let fi = 0; fi < perfilesFin.length && !foe.est.caido; fi++) {
      const pf = perfilesFin[fi];
      rUlt = resolverAtaque(u, foe, Object.assign({}, optsAtaque, {
        defensa: "sin", tiroAtacante: rIni.tiroAtacante,
        perfil: pf.p, aplicaEE: pf.ee, eePot: pf.pot, criticoAsegurado: !!pf.crit,
      }), reglas, `${opts.turno || h.id}:f${fi + 1}`);
      log.push(...(rUlt.log || []));
    }
    u.est.comboCount = 0;
    return rUlt;
  }

  // Ataque multiobjetivo de área en grupo (cuando hay varios rivales vivos)
  const enemigosArea = (carbonH && (optsAtaque.area || optsAtaque.zonal))
    ? _enemigosVivosDe(u, foe, reglas)
    : [foe];
  let r;
  if (optsAtaque.zonal) {
    const rsZ = resolverZonalCarbon(u, enemigosArea, optsAtaque, reglas, opts.turno || h.id);
    r = rsZ[0] || null;
  } else if (carbonH && h.id === "armamento_pesado") {
    // Andanada (Classes 0.14 L732): 3 proyectiles con área remota Circular 1
    // (20% c/u), misma tirada raíz con −1 éxito por ser proyectiles. El
    // objetivo principal de cada proyectil SIEMPRE impacta; cada enemigo
    // adicional entra independientemente al 20%. Sin solapar objetivos ya
    // impactados por otro proyectil.
    const rivalesAP = _enemigosVivosDe(u, foe, reglas);
    const pctAP = porcentajeArea("circular", 1);
    const poolBaseAP = statTECDe(u);
    const poolAP = esAccionASCarbon(optsAtaque) ? poolASCarbon(poolBaseAP, reglas) : poolBaseAP;
    const tiroAP = tirar(poolAP, {
      ventaja: (optsAtaque && optsAtaque.ventajaExtra) || 0,
      umbral: tieneEE(u, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null,
      statPlus: false,
      tope: reglas && reglas.modoCarbon ? poolBaseAP : undefined,
    }, reglas);
    const exitosProy = Math.max(0, tiroAP.exitos - 1);
    const tiroProy = { n: tiroAP.n, dados: tiroAP.dados, exitos: exitosProy, seises: tiroAP.seises };
    log.push(`Andanada (3× Circular 1, −1 éxito por proyectil): ${tiroAP.exitos} → ${exitosProy} éxitos`);
    const resultadosAP = [];
    const yaImpactados = new Set();
    for (let pi = 0; pi < 3; pi++) {
      const rest = rivalesAP.filter(e => e && e.est && !e.est.caido && !esMoribundo(e) && !yaImpactados.has(e));
      if (!rest.length) break;
      const objetivosProy = [rest[0]];
      for (let j = 1; j < rest.length; j++) {
        if (RNG() < pctAP) objetivosProy.push(rest[j]);
      }
      for (const objAP of objetivosProy) {
        if (!objAP || objAP.est.caido) continue;
        yaImpactados.add(objAP);
        const rAP = resolverAtaque(u, objAP, Object.assign({}, optsAtaque, {
          tiroAtacante: { n: tiroProy.n, dados: tiroProy.dados, exitos: tiroProy.exitos, seises: tiroProy.seises },
          area: true,
          formaArea: "circular",
          areaTam: 1,
          esReaccion: pi > 0 ? true : optsAtaque.esReaccion,
        }), reglas, `${opts.turno || h.id}:p${pi + 1}`);
        resultadosAP.push(rAP);
      }
    }
    r = resultadosAP[0] || null;
    for (let ai = 1; ai < resultadosAP.length; ai++) log.push(...(resultadosAP[ai].log || []));
  } else if (carbonH && optsAtaque.area && enemigosArea.length > 1) {
    const espA = areaSpecHabilidad(h, u);
    const rsA = resolverAtaqueArea(u, enemigosArea, Object.assign({}, optsAtaque, {
      formaArea: h.id === "cosecha_en_movimiento" ? "circular" : espA.forma,
      areaTam: espA.tam,
      areaAncho: espA.ancho,
    }), reglas, opts.turno || h.id);
    r = rsA[0] || null;
    for (let ai = 1; ai < rsA.length; ai++) log.push(...(rsA[ai].log || []));
  } else {
    r = resolverAtaque(u, foe, optsAtaque, reglas, opts.turno || h.id);
  }
  if (!r) return null;
  log.push(...(r.log || []));

  // Efectos post-ataque Carbono (multi-proyectil, rebotes, combo, ejecución, paredes)
  const impacto = !!(r && !r.defendido && r.tier !== "fallo");
  if (carbonH) {
    if (h.id === "combinacion_luminica" && impacto) {
      if (comboAntes >= 1 && !u.est.exhalacionUsada) {
        // 2\u00ba golpe (Exhalaci\u00f3n): devuelve la acci\u00f3n consumida, una
        // sola vez por turno.
        u.est.exhalacionUsada = true;
        if (accionHab === "ap") u.est.acciones.ap = true;
        else if (accionHab === "as") u.est.acciones.as = true;
        log.push("Combinaci\u00f3n Lum\u00ednica (2\u00ba+ golpe Exhalaci\u00f3n): recupera la acci\u00f3n");
      } else if (comboAntes >= 1 && !foe.est.caido) {
        // 3º golpe (Redoble): 2º impacto sin crítico y +1 combo adicional.
        const r2 = resolverAtaque(u, foe, Object.assign({}, optsAtaque, {
          perfil: [perfilMod[0], perfilMod[1], 0], esReaccion: true,
        }), reglas, `${opts.turno || h.id}:redoble`);
        log.push(...(r2.log || []));
      }
    } else if (h.id === "gancho" && impacto && comboAntes === 4) {
      foe.est.derribado = true;
      log.push(`Gancho (6º+ golpe): ${foe.pj.nombre} queda derribado`);
    } else if (h.id === "flujo") {
      if (comboAntes === 0 || comboAntes === 2) {
        if (accionHab === "as") u.est.acciones.as = true;
        else curarAG(u, 20, log, "Flujo (0 AG)");
      } else if (comboAntes === 3) {
        u.est.buffs.descuentoFlujoAP = 20;
        log.push("Flujo (5º golpe): próxima AA AP cuesta 20 AG");
      }
    } else if (h.id === "tag" && impacto && (comboAntes === 0 || comboAntes === 2) && !u.est._enTag) {
      const aliTag = _aliadosVivosDe(u, reglas, false)[0];
      if (aliTag && !foe.est.caido) {
        u.est._enTag = true;
        try {
          const vAli = valoresArma(aliTag.pj, reglas).valores.slice();
          if (comboAntes >= 4) vAli[1] += 30;
          const rTag = resolverAtaque(aliTag, foe, {
            defensa: "auto", accion: "ap", perfil: vAli,
            aplicaEE: firmaAplicable(aliTag), eePot: comboAntes >= 4 ? 3 : 1, esReaccion: true,
          }, reglas, `${opts.turno || h.id}:tag`);
          log.push(`Tag: aliado ${aliTag.pj.nombre} ataca gratis (${rTag.aAG + rTag.aPS} daño)`);
        } finally {
          u.est._enTag = false;
        }
      }
    } else if (h.id === "cierre" && comboAntes >= 4) {
      u.est.comboCount = 0;
    } else if (h.id === "golpe_brutal" && golpeBrutalTier === 6 && impacto && !foe.est.caido && foe.est.ps < 200) {
      foe.est.ps = -Math.max(1, foe.d.umbral || 50) * (reglas.umbralMuerteMult || 2);
      foe.est.caido = true; foe.est.muerto = true; foe.est.ag = 0;
      log.push(`Golpe Brutal (6 RC): EJECUTA a ${foe.pj.nombre} (< 200 PS)`);
    } else if (h.id === "ataque_penetrante" && impacto) {
      const otro = _enemigosVivosDe(u, foe, reglas).find(e => e !== foe);
      if (otro && r.tiroAtacante) {
        const armaPen = armaDePJ(u.pj);
        const esRangoPen = (optsAtaque.distancia || 0) > 0
          || !!(armaPen && !armaPen.cac)
          || (h.sim && (h.sim.rango || 0) > 1);
        const sinPenal = optsAtaque.cac === true && !esRangoPen
          && !(h.sim && h.sim.areaForma === "lineal");
        const exitosPen = Math.max(0,
          (r.exitosAtk != null ? r.exitosAtk : r.tiroAtacante.exitos) - (sinPenal ? 0 : 1));
        if (exitosPen > 0) {
          const rPen = resolverAtaque(u, otro, Object.assign({}, optsAtaque, {
            defensa: "auto",
            tiroAtacante: {
              n: r.tiroAtacante.n,
              dados: (r.tiroAtacante.dados || []).slice(),
              exitos: exitosPen,
              seises: r.tiroAtacante.seises || 0,
            },
            esReaccion: true,
            area: false,
          }), reglas, `${opts.turno || h.id}:pen`);
          log.push(...(rPen.log || []));
          log.push(`Ataque Penetrante atraviesa hacia ${otro.pj.nombre} (${exitosPen} éxitos): ${rPen.aAG + rPen.aPS}`);
        } else {
          log.push(`Ataque Penetrante atraviesa hacia ${otro.pj.nombre} pero pierde el último éxito (0)`);
        }
      }
    } else if (h.id === "infierno_balistico") {
      // Infierno Balístico (Cazador, Classes 0.14 L150): el proyectil rebota en
      // enemigos o paredes y "parte" como un ataque nuevo desde ese punto. Cada
      // rebote pierde 1 dado y no puede repetir el mismo enemigo hasta 2
      // rebotes después. Sigue rebotando aunque el disparo inicial falle.
      const ultimoGolpe = new Map();
      ultimoGolpe.set(foe, 0);
      let poolReb = statTECDe(u) - 1;
      let step = 1;
      while (poolReb >= 3) {
        const vivosIB = _enemigosVivosDe(u, null, reglas);
        if (!vivosIB.length) break;
        const objIB = vivosIB.find(e => e && e.est && !e.est.caido
          && (!ultimoGolpe.has(e) || (step - ultimoGolpe.get(e)) >= 3));
        if (objIB) {
          const tReb = tirar(poolReb, {
            umbral: tieneEE(u, "terror")
              ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null,
            statPlus: false,
            tope: poolReb,
          }, reglas);
          const rIB = resolverAtaque(u, objIB, Object.assign({}, optsAtaque, {
            tiroAtacante: tReb, aplicaEE: "marca", eePot: 3,
            esReaccion: true, area: false, distancia: 2,
          }), reglas, `${opts.turno || h.id}:reb${step}`);
          log.push(`Infierno Balístico rebote #${step} (${poolReb}d) en ${objIB.pj.nombre}: ${(rIB && (rIB.aAG + rIB.aPS)) || 0}`);
          ultimoGolpe.set(objIB, step);
        } else {
          log.push(`Infierno Balístico rebote #${step} en pared (${poolReb}d)`);
        }
        poolReb--;
        step++;
      }
    } else if (h.id === "dies_irae") {
      // 3 proyectiles con la misma tirada + 1 proyectil extra por impacto a enemigo con Debilidad.
      const rivalesDI = _enemigosVivosDe(u, foe, reglas);
      let extrasDI = (impacto && tieneEE(foe, "debilidad")) ? 1 : 0;
      for (let pi = 1; pi < 3; pi++) {
        const objDI = rivalesDI[pi % rivalesDI.length] || foe;
        if (!objDI || objDI.est.caido) continue;
        const rDI = resolverAtaque(u, objDI, Object.assign({}, optsAtaque, {
          tiroAtacante: r.tiroAtacante, esReaccion: true,
        }), reglas, `${opts.turno || h.id}:p${pi + 1}`);
        if (!rDI.defendido && rDI.tier !== "fallo" && tieneEE(objDI, "debilidad")) extrasDI++;
        log.push(`Dies Irae proyectil #${pi + 1} en ${objDI.pj.nombre}: ${rDI.aAG + rDI.aPS}`);
      }
      for (let ei = 0; ei < Math.min(rivalesDI.length, extrasDI) && !foe.est.caido; ei++) {
        const rEx = resolverAtaque(u, foe, Object.assign({}, optsAtaque, {
          tiroAtacante: r.tiroAtacante, esReaccion: true,
        }), reglas, `${opts.turno || h.id}:ex${ei + 1}`);
        log.push(`Dies Irae proyectil extra (Debilidad) #${ei + 1}: ${rEx.aAG + rEx.aPS}`);
      }
    } else if (false) {
    } else if (h.id === "oxidacion" && impacto) {
      // Oxidación: si la iniciativa efectiva del rival supera la propia, la
      // reduce 1 (dispara Estasis/Fisura mediante reducirIniciativa).
      if (iniciativaEfectivaDe(foe) > iniciativaEfectivaDe(u)) {
        reducirIniciativa(u, foe, 1, reglas, log, "Oxidación");
      }
    } else if (h.id === "pisoton_sismico" && u.est.acciones && u.est.acciones.as) {
      u.est.ventajaDef = (u.est.ventajaDef || 0) + 1;
    }
  }

  // Declarativos on-hit: nunca si el ataque fue defendido o falló.
  if (!autocastDeclarativo && impacto) {
    aplicarEfectosDeclarativos(u, foe, h, reglas, log);
  }
  // Arremetida Imparable: +1 Herida por cada inmunidad destruida.
  if (h.sim && h.sim.destruyeInmunidad && r.dano && r.dano.inmunidadDestruida) {
    aplicarEE(foe, "herida", r.dano.inmunidadesDestruidas || 1, reglas, log, { ignoraInmunidad: true });
  }
  // Aturdimiento declarado junto a otra EE: resolverAtaque aplica la primera.
  if (ef.ee && ef.ee !== "aturdimiento" && ef.aturd > 0) {
    aplicarEE(foe, "aturdimiento", ef.aturd, reglas, log, { ignoraInmunidad: true });
  }
  if (tipo === "electrico") ganarCarga(u, log);
  if (multMatrizAtk > 1) {
    u.est.piezasDestruidas = u.est.piezasDestruidas || {};
    u.est.piezasDestruidas[h.id] = true;
    log.push(`Matriz de Ejecución: pieza ${h.nombre} destruida tras sobrecarga`);
  }
  consumirPieza(u, h, reglas, log);
  // Fix Futurista (Classes 0.14 L771): la pieza destruida libera su ranura.
  if (multMatrizAtk > 1) _descontarPiezaDestruida(u, h.id);
  return r;
}

// ── Wrappers de compatibilidad (mismos nombres/firmas de test-tormenta) ─
function usarSobrecarga(u, rc, reglas, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.recuperaAGPorRC);
  if (!h) return false;
  return usarRecuperaAG(u, h, rc, reglas, log);
}

function usarImbuido(u, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.buff === "imbuidoElectrico");
  if (!h || u.est.buffs.imbuidoElectrico) return false;
  return usarBuff(u, h, log, null, REGLAS_DEF);
}

function usarCanalizacion(u, rc, log) {
  const h = habilidadesConocidas(u).find(x => x.refuerzoEstadoPorRC);
  if (!h) return false;
  return usarRefuerzoEstado(u, h, rc, log);
}

function usarResistenciaElectrica(u, foe, log) {
  const h = habilidadesConocidas(u).find(x => x.trigger === "instantaneo" && x.consumeAturd);
  if (!h) return false;
  return ejecutarTrigger(u, foe, h, "instantaneo", {}, REGLAS_DEF, log);
}

function usarHipercarga(u, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.buff === "hipercarga");
  if (!h || !u.est.acciones.as) return false;
  return usarBuff(u, h, log, null, REGLAS_DEF);
}

function usarFormaTormenta(u, foe, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.buff === "formaTormenta");
  if (!h || !u.est.acciones.as) return false;
  return usarBuff(u, h, log, foe, REGLAS_DEF);
}

function ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, etiqueta, accionForzada) {
  if (!u.est.acciones.ap && !u.est.acciones.as) return null;
  const arma = armaDePJ(u.pj);
  // Alcance por arma y zona de flanqueo (Carbono). Fuera de alcance no se
  // consume la acción: el llamador puede moverse o cambiar de objetivo.
  const pos = opcionesAtaqueCarbon(u, foe, reglas, arma);
  if (!pos.alcanza) {
    log.push(`${u.pj.nombre} no alcanza a ${foe.pj.nombre} (${pos.distanciaCasillas} casillas, alcance ${pos.alcance})`);
    return null;
  }
  const accionTipo = accionForzada || (u.est.acciones.ap ? "ap" : "as");
  const accion = accionTipo === "as" ? "AS" : "AP";
  if (accionTipo === "as") {
    if (!u.est.acciones.as) return null;
    u.est.acciones.as = false;
  } else {
    if (!u.est.acciones.ap) return null;
    u.est.acciones.ap = false;
  }
  const r = resolverAtaque(u, foe, {
    defensa: "auto", distancia: pos.distancia, zona: pos.zona, accion: accionTipo,
    aplicaEE: firmaAplicable(u),
  }, reglas, `${ciclo}.${idx}${etiqueta || ""}`);
  log.push(`Ataque ${accion} de ${u.pj.nombre}:`);
  log.push(...(r.log || []));
  return r;
}

function ataqueHabilidadTormenta(u, foe, reglas, log, ciclo, idx, id, preferAP) {
  const h = habilidadDe(u, id);
  if (!h) return null;
  return ejecutarAtaqueHabilidad(u, foe, h, reglas, log, {
    preferAP: preferAP !== false, turno: `${ciclo}.${idx}${h.id}`,
  });
}

// ── IA por utilidad ────────────────────────────────────────────────────
// EV = P(hit real) × daño medio neto − coste/(regen+1). El daño medio usa el
// perfil efectivo (escalaRC/cargas) y la defensa real del rival; la reserva
// de RC se respeta salvo que el gasto sea la propia reserva (coste >= reserva).
// EV de una habilidad de daño plano: no hay tirada de impacto, el valor es
// el daño fijo menos las defensas del objetivo y el coste de RC amortizado.
function valorAtaquePlano(u, foe, h, reglas) {
  const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
  const tipo = h.tipoDano || "electrico";
  const mult = (h.multVsEE && h.multVsEE.ee.some(id => tieneEE(foe, id)))
    ? (h.multVsEE.mult || 1) : 1;
  const bruto = Math.round((h.dano.plano || 0) * mult);
  const fracturadoCarbon = !!(reglas && reglas.modoCarbon && tieneEE(foe, "fractura"));
  const neto = fracturadoCarbon
    ? bruto
    : Math.max(0, bruto - (foe.d.rsSplit[tipo] || 0) - (foe.d.blindaje[tipo] || 0));
  const bonoAlmas = (h.sim && h.sim.consumeAlmasBono)
    ? Math.min(3, u.est.almas || 0) * Number(h.sim.consumeAlmasBono) : 0;
  const nRivPlano = (reglas && reglas.modoCarbon && (esAreaHabilidad(h) || esZonalHabilidad(h)))
    ? _enemigosVivosDe(u, foe, reglas).length : 1;
  const espP = areaSpecHabilidad(h, u);
  const nObjPlano = 1 + Math.max(0, nRivPlano - 1) * porcentajeArea(espP.forma, espP.tam, espP.ancho);
  const ev = (neto + bonoAlmas) * nObjPlano - ef.costeTotal / ((u.d.rcRegen || 0) + 1);
  return { tipo: "habilidad", h, ef, ev, bruto: bruto + bonoAlmas, neto: neto + bonoAlmas, plano: true };
}

function valorAtaqueHabilidad(u, foe, h, reglas, opts) {
  const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
  if (!ef.perfil) return valorAtaquePlano(u, foe, h, reglas);
  // Un área no puede esquivarse: el pool defensivo excluye AGI.
  let prob;
  if (esAreaHabilidad(h)) {
    const sinDef = tieneEE(foe, "aturdimiento")
      || (reglas.expuestoNoDefiende && foe.est.expuesto)
      || foe.est.caido;
    const defPool = sinDef ? 0 : Math.max(foe.pj.atrs.TEC || 0, foe.pj.atrs.FUE || 0);
    const poolAtk = esAccionASCarbon(opts) ? poolASCarbon(u.pj.atrs.TEC || 0, reglas) : (u.pj.atrs.TEC || 0);
    prob = probUmbrales(poolAtk, { reglas, defPool, defExtra: 0, defStatPlus: false });
  } else {
    prob = probAtaqueReal(u, foe, reglas, opts);
  }
  const carbon = !!(reglas && reglas.modoCarbon);
  let tipo = h.tipoDano || "electrico";
  if (carbon && h.perfilArma && u.pj && !u.pj.enemigo
    && (!h.tipoDano || h.tipoDano === "contundente")) {
    const arma = armaDePJ(u.pj);
    const tentaculos = arma && arma.id === "desarmado" && pasivaSimDe(u, "desarmadoQuimicoCON") > 0;
    if (tentaculos) tipo = "quimico";
    else if (arma && arma.tipo) tipo = arma.tipo;
  }
  const mult = (h.multVsEE && h.multVsEE.ee.some(id => tieneEE(foe, id)))
    ? (h.multVsEE.mult || 1) : 1;
  const soloMarca = !!(h.sim && h.sim.ignoraEscudoSoloMarca);
  const penetraMarca = !soloMarca || tieneEE(foe, "marca");
  const ignoraEscudo = !!(h.sim && h.sim.ignoraEscudo && penetraMarca);
  const psicopompo = !!(carbon && tipo === "quimico"
    && tieneEE(foe, "terror") && pasivaSimDe(u, "psicopompo") > 0);
  const ignoraRS = psicopompo || !!(soloMarca && tieneEE(foe, "marca"));
  const v = valorPerfilNeto(u, foe, ef.perfil, prob, tipo, mult,
    carbon ? ef.ee : null, carbon ? ef.eePot : 0, { ignoraRS, ignoraEscudo }, reglas);
  const bonoAlmas = (carbon && h.sim && h.sim.consumeAlmasBono)
    ? Math.min(3, u.est.almas || 0) * Number(h.sim.consumeAlmasBono) : 0;
  const haloRC = carbon ? (Number(pasivaSimDe(u, "haloRC")) || 0) : 0;
  const bonoHalo = (haloRC > 0 && ef.costeTotal > 0 && (u.est.inmunidades || 0) < 3)
    ? Math.floor(((u.est.rcGastadoTurno || 0) + ef.costeTotal) / haloRC) * 45
    : 0;
  const nRivArea = (carbon && (esAreaHabilidad(h) || esZonalHabilidad(h)))
    ? _enemigosVivosDe(u, foe, reglas).length : 1;
  const espA = areaSpecHabilidad(h, u);
  // Objetivo principal siempre impacta; cada extra entra con `pct` independiente.
  const pctArea = porcentajeArea(espA.forma, espA.tam, espA.ancho);
  let nObjArea = 1 + Math.max(0, nRivArea - 1) * pctArea;
  // Andanada (Futurista): 3 proyectiles AOE Circular 1 disjuntos, cada uno con
  // −1 éxito sobre la tirada raíz y 20% por objetivo adicional.
  let factorExitosArea = 1;
  if (carbon && h.id === "armamento_pesado") {
    const nRivAP = Math.max(1, nRivArea);
    const pctAPv = porcentajeArea("circular", 1);
    nObjArea = Math.min(nRivAP, 3 * (1 + Math.max(0, nRivAP - 1) * pctAPv));
    const poolAPv = statTECDe(u);
    factorExitosArea = poolAPv > 0 ? Math.max(0, poolAPv - 1) / poolAPv : 0;
  }
  // Infierno Balístico (Cazador): rebotes con −1 dado cada uno hasta quedar por
  // debajo de 3 dados; se descuenta 0.75 por rebote (menos dados por tirada).
  if (carbon && h.id === "infierno_balistico") {
    const nRivIB = Math.max(1, _enemigosVivosDe(u, null, reglas).length);
    const sobrantesIB = Math.max(0, statTECDe(u) - 3);
    if (nRivIB >= 3) nObjArea = 1 + sobrantesIB;
    else if (nRivIB === 2) nObjArea = 1 + Math.ceil(sobrantesIB * 2 / 3) * 0.75;
    else nObjArea = 1 + Math.floor(sobrantesIB / 3) * 0.75;
  }
  const penAutoFrac = (carbon && h.id === "armadura_tecnica" && nObjArea <= 1
    && u.est.ps > u.d.psMax * 0.55 && !Object.keys(u.est.eeActivos || {}).length) ? 140 : 0;
  const ev = prob.p.bas * factorExitosArea * (v.neto * nObjArea + bonoAlmas) + bonoHalo - penAutoFrac - ef.costeTotal / ((u.d.rcRegen || 0) + 1);
  return { tipo: "habilidad", h, ef, prob, ev, bruto: v.bruto + bonoAlmas, neto: v.neto + bonoAlmas };
}

function valorAtaqueNormal(u, foe, reglas, opts) {
  const prob = probAtaqueReal(u, foe, reglas, opts);
  const arma = armaDePJ(u.pj);
  const perfil = valoresArma(u.pj, reglas).valores.slice();
  if (u.est.buffs.bonoDano) perfil[0] += u.est.buffs.bonoDano;
  const v = valorPerfilNeto(u, foe, perfil, prob, arma.tipo, 1, null, 0, null, reglas);
  // Los imbuidos ya no inflan el bruto: se estiman como daño on-hit con su
  // propio tipo, igual que en resolverAtaque.
  let riderNeto = 0;
  const riders = [];
  if (u.est.buffs.imbuidoElectrico) {
    riders.push({ dano: u.est.buffs.imbuidoElectrico.dano || 40, tipo: "electrico" });
  }
  if (u.est.buffs.imbuir) {
    riders.push({
      dano: u.est.buffs.imbuir.danoExtra || 0,
      tipo: u.est.buffs.imbuir.tipo || arma.tipo,
    });
  }
  for (const rider of riders) {
    riderNeto += Math.max(0, rider.dano
      - (foe.d.rsSplit[rider.tipo] || 0) - (foe.d.blindaje[rider.tipo] || 0));
  }
  return {
    tipo: "normal", h: null, arma, perfil, prob,
    ev: prob.p.bas * (v.neto + riderNeto), bruto: v.bruto, neto: v.neto + riderNeto,
    costeTotal: 0,
  };
}

// Fix 6: rentabilidad del ataque del Familiar (40/45/40 por 1 RC) frente al
// arma canónica (30/45/60 sin RC). Devuelve EV neto tras RS/blindaje y la
// probabilidad real de impacto, para que la IA no gaste RC a ciegas.
function rentabilidadFamiliar(u, foe, reglas) {
  const hFam = habilidadesConocidas(u).find(esInvocacionFamiliar) || null;
  const perfilFam = perfilDeHabilidad(hFam) || [40, 45, 40];
  const tipoFam = (hFam && hFam.tipoDano) || "arcano";
  const prob = probAtaqueReal(u, foe, reglas);
  const vFam = valorPerfilNeto(u, foe, perfilFam, prob, tipoFam, 1, null, 0, null, reglas);
  const evFam = prob.p.bas * vFam.neto - 1 / ((u.d.rcRegen || 0) + 1);
  const arma = armaDePJ(u.pj);
  const vArma = valorPerfilNeto(u, foe, valoresArma(u.pj, reglas).valores, prob, arma.tipo, 1, null, 0, null, reglas);
  const evArma = prob.p.bas * vArma.neto;
  return {
    perfilFam, tipoFam, prob,
    netoFam: vFam.neto, evFam,
    netoArma: vArma.neto, evArma,
    mejor: evFam > evArma ? "familiar" : "arma",
    ratio: evArma > 0 ? evFam / evArma : null,
  };
}

function elegirAtaqueUtilidad(u, foe, reglas, filtro) {
  const reserva = reservaRC(u, reglas);
  const candidatos = [];
  for (const h of habilidadesConocidas(u)) {
    if (!h.activa || !h.dano) continue;
    // Fix 4: las habilidades con tirada de VOL se resuelven como utilidad.
    if (h.sim && h.sim.volCheck) continue;
    // Familiar sin invocar: esta habilidad es invocación, no ataque.
    if (esInvocacionFamiliar(h) && !familiarListo(u)) continue;
    // Fix Futurista (Classes 0.14 L737): no ofrecer Marca Orbital si ya hay
    // una armada esperando el siguiente turno.
    if (h.id === "infraestructura_de_red" && u.est.marcaOrbitalPendiente) continue;
    // "as": solo habilidades pagables con AS (descarta AP-only/instantáneas).
    if (filtro === "as" && !(h.coste && h.coste.as)) continue;
    // "ap": descarta las AS-only; las alternativas AP/AS siguen siendo válidas.
    if (filtro === "ap" && h.coste && h.coste.as && !h.coste.ap) continue;
    const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
    if (!puedeGastarRC(u, ef.costeTotal, reserva)) continue;
    const v = h.dano.plano != null
      ? valorAtaquePlano(u, foe, h, reglas)
      : valorAtaqueHabilidad(u, foe, h, reglas);
    candidatos.push(Object.assign({ costeTotal: ef.costeTotal, reserva }, v));
  }
  candidatos.push(Object.assign({ reserva }, valorAtaqueNormal(u, foe, reglas)));
  candidatos.sort((a, b) => b.ev - a.ev);
  return candidatos[0];
}

// Utilidad Carbono: una sola acción inteligente antes de atacar. Prioriza
// curación, inmunidades, escudo, imbuir, vuelo, daño verdadero y control por
// EE. `opts.soloLibres` limita a utilitarias de 0 acciones (imbuidos).
function elegirUtilidadCarbon(u, foe, reglas, opts) {
  opts = opts || {};
  const excluir = opts.excluir || null;
  const reserva = reservaRC(u, reglas);
  const conocidas = habilidadesConocidas(u);
  const costePenMarca = conocidas.reduce((min, x) => {
    if (x && x.activa && x.dano && x.sim && x.sim.ignoraEscudoSoloMarca) {
      const c = rcDeCoste(x);
      return c > 0 ? Math.min(min, c) : min;
    }
    return min;
  }, Infinity);
  const candidatas = [];
  for (const h of conocidas) {
    const invocaFamiliar = esInvocacionFamiliar(h) && !familiarListo(u);
    const volCheck = !!(h && h.sim && h.sim.volCheck);
    const utilActivaPasiva = h && (h.id === "hambre_espectral" || h.id === "psicopompo"
      || h.id === "rabia_descontrolada");
    if (!h || (h.dano && !invocaFamiliar && !volCheck)
      || (h.trigger && h.id !== "rabia_descontrolada")) continue;
    if (!h.activa && !h.instant && !utilActivaPasiva) continue;
    if (excluir && excluir[h.id]) continue;
    if (opts.soloLibres && (h.coste && (h.coste.ap || h.coste.as))) continue;
    // Fix Wave 2: Alas Doradas no se re-castea en vuelo; Sobrecarga nunca
    // se usa con el AG al máximo.
    if (h.id === "alas_doradas" && u.est.vuelo) continue;
    if (h.sim && h.sim.recuperaAGPorRC && (u.est.ag || 0) >= u.d.agMax) continue;
    if (opts.conAccion && !(h.coste && (h.coste.ap || h.coste.as))) continue;
    if (h.instant && u.est.instantUsados && u.est.instantUsados[h.id]) continue;
    if (!tieneEfectoBuffOUtilidad(h)) continue;
    // Hambre Espectral / Psicopompo solo se ofrecen con Terror y (Hambre) PS
    // recuperable; sin esa condición serían utilidades no-op.
    if (h.id === "hambre_espectral") {
      const terrorH = tieneEE(foe, "terror")
        || ((foe.est.eeContadores && foe.est.eeContadores.terror) || 0) > 0;
      if (!terrorH || u.est.ps >= u.d.psMax) continue;
    }
    if (h.id === "psicopompo" && !tieneEE(foe, "terror")) continue;
    // Fix 3a: Fronteras del Edén no se ofrece en 1v1 (sin aliados).
    if (h.sim && h.sim.replicaCuracion && !(u.est.aliados > 0)) continue;
    let coste = rcDeCoste(h);
    if (reglas && reglas.modoCarbon) {
      if (h.sim && h.sim.posesion && tieneEE(foe, "rabia")) coste = 1;
      coste = _rcEfectivoCarbon(u, coste);
      if (u.est.buffs && u.est.buffs.trance) coste = Math.max(0, coste - 1);
    }
    if (!puedeGastarRC(u, coste, reserva)) continue;
    const sim = h.sim || {};
    // Pausa ★: la IA solo la lanza si el objetivo está paralizado (aplica Atrapado).
    if (h.id === "pausa" && !tieneEE(foe, "paralisis")) continue;
    let prio = 0;
    if (invocaFamiliar) prio = 95;
    else if (sim.curacion && u.est.ps <= u.d.psMax * 0.65) prio = 100 + (u.d.psMax - u.est.ps) / 100;
    else if (sim.replicaCuracion && u.est.ultimaCuracionRecibida
      && u.est.ultimaCuracionRecibida.cantidad > 0
      && (u.est.ultimaCuracionRecibida.ciclo || 1) === (u.est.cicloActual || 1)) prio = 95;
    else if (sim.inmunidad && (u.est.inmunidades || 0) < 2) prio = 90;
    // Fix 3c: Tentación Oscura no es obligatoria. La IA solo la usa si el
    // llamador la habilita explícitamente (`tentacion: true`); por defecto
    // prefiere otras utilidades y nunca la impone.
    else if (sim.rompeEscudoPropio && opts.tentacion === true
      && ((u.est.escudoTemp || 0) > 0 || (u.est.inmunidades || 0) > 0)) prio = 85;
    else if (sim.escudo && h.id !== "alas_doradas" && (u.est.escudoTemp || 0) === 0) {
      const autoDebuff = Array.isArray(h.ees) && h.ees.some(e => e && e.auto);
      const tieneEEPropia = Object.keys(u.est.eeActivos || {}).some(k => k !== "fractura");
      if (!autoDebuff || tieneEEPropia || u.est.ps <= u.d.psMax * 0.55) prio = 80;
    }
    else if (sim.imbuir && (sim.imbuidoAliado || !u.est.buffs.imbuir)) prio = sim.imbuidoAliado ? 74 : 70;
    else if (sim.ignoraEscudoProximo && (foe.est.escudoTemp || 0) > 0) prio = 68;
    else if (sim.vuelo && !u.est.vuelo) prio = 60;
    // Fix 10: Sembrado concede Almas directas; se usa si hay hueco y no
    // queda el imbuido de la cosecha pendiente.
    else if (sim.almas && !u.est.buffs.imbuir
      && (u.est.almas || 0) < (u.est.almasMax || 9)) prio = 56;
    // Fix 4: Justicia solo se ofrece si el Guardián está volando.
    else if (sim.volCheck && u.est.vuelo && !foe.est.provocado) prio = 65;
    // Fix 11: la IA usa las utilidades del Cronomante con su hook real.
    else if (sim.anulaTurno && tieneEE(foe, "paralisis")) prio = 78;
    else if (sim.anacronismo && (u.est.contadorIniciativa || 0) > 0) prio = 72;
    else if (sim.bonoEEPot && !u.est.buffs.bonoEEPot) prio = 62;
    else if (sim.bucleEpoca && !u.est.buffs.bucleEpoca) prio = 58;
    else if (sim.accionASExtra) prio = 50;
    else if (sim.contadorIniciativa && (u.est.contadorIniciativa || 0) < 4) prio = 48;
    else if (sim.iniciativaEnemiga) prio = 46;
    else if (sim.prorrogaEE && Object.keys(foe.est.eeActivos || {}).length) prio = 44;
    else if (sim.reverberacion) prio = 30;
    else if (sim.solsticio) prio = 30;
    else if (h.danoVerdadero != null && !foe.est.caido) {
      const reqEE = normalizarEE(h.limpiaEE || h.limpiaEEPropia);
      if (!reqEE || reqEE === "todas" || reqEE === "todas_salvo_fractura" || tieneEE(foe, reqEE)) {
        prio = 82 + h.danoVerdadero / 100;
      }
    }
    else if (eeEjecutableEnUtilidad(h) && !foe.est.caido) {
      // Si el objetivo ya está Marcado sin escudo y gastar RC aquí impide
      // lanzar un ataque penetrante por Marca (p. ej. Ataque Penetrante),
      // reservamos el RC para el ataque en lugar de sobremarcar.
      const ahorraParaPenetrante = sim.ignoraEscudoProximo
        && tieneEE(foe, "marca")
        && (foe.est.escudoTemp || 0) <= 0
        && Number.isFinite(costePenMarca)
        && costePenMarca > coste
        && (u.est.rc - coste) < costePenMarca;
      const autoDebuffEnAP = Boolean(h.coste && h.coste.ap && !h.coste.as
        && Array.isArray(h.ees) && h.ees.some(e => e && e.auto));
      const eeU = normalizarEE((h.ee && h.ee.id) || h.aplicaEE);
      const eeRedundante = Boolean(eeU && tieneEE(foe, eeU))
        || Boolean(h.coste && h.coste.ap && !h.coste.as && coste >= 3 && !h.dano);
      if (!ahorraParaPenetrante && !autoDebuffEnAP && !eeRedundante) prio = 40;
    }
    else if (h.limpiaEEPropia || h.limpiaEE) prio = 10;
    // Prioridades de las 15 utilidades activas Carbono y únicas
    if (prio === 0 && reglas && reglas.modoCarbon) {
      if (h.id === "ultimatum" && u.est.ag < u.d.agMax * 0.55) prio = 96;
      else if (h.id === "calamidad" && !u.est.calamidadUsada && u.est.ps < u.d.psMax * 0.45) prio = 98;
      else if (h.id === "fusion_espiritual" && familiarListo(u) && u.est.ps < u.d.psMax * 0.8 && !(u.est.buffs && u.est.buffs.fusionEspiritual)) prio = 86;
      else if (h.id === "gran_espiritu" && familiarListo(u) && !(u.est.buffs && u.est.buffs.granEspirituTurnos > 0)) prio = 88;
      else if (h.id === "camada" && (u.est.familiaresExtra || 0) < 2) prio = 84;
      else if (h.id === "caverna" && familiarListo(u) && u.est.ps < u.d.psMax * 0.65 && !(u.est.buffs && u.est.buffs.cavernaActiva)) prio = 82;
      else if (h.id === "apoptosis" && familiarListo(u) && !(foe.est.desventajaDef > 0)) prio = 74;
      else if (h.id === "aullido" && familiarListo(u) && ((u.est.familiarInmunidades || 0) < (u.est.familiarMaxInmunidades || 3) || !foe.est.provocado)) prio = 72;
      else if (h.id === "pozo_aberrante" && !u.est.pozoActivo) prio = 76;
      else if (h.id === "pozo_protector" && !u.est.pozoProtector) prio = 74;
      else if (h.id === "rabia_descontrolada" && !(u.est.buffs && u.est.buffs.rabiaDescontrolada)) prio = 55;
      else if (h.id === "psicopompo" && !tieneEE(foe, "debilidad")
        && (tieneEE(foe, "terror")
          || ((foe.est.eeContadores && foe.est.eeContadores.terror) || 0) > 0)) prio = 42;
      else if (h.id === "fuerza_colosal" && u.est.rc >= 3 && !(u.est.buffs && u.est.buffs.fuerzaColosal > 0)) prio = 78;
      else if (h.id === "vendaval" && (u.est.almas || 0) < (u.est.almasMax || 9)) prio = 70;
      else if (h.id === "transmigracion_del_alma" && !foe.est.almaTransmigrada && foe.d.rsTotal >= 30) prio = 84;
      else if (h.id === "renovacion_animica" && (u.est.ag < u.d.agMax * 0.45 || u.est.ps < u.d.psMax * 0.45)) prio = 80;
      else if (h.id === "trampa_improvisada" && (u.est.trampas || 0) < 2) prio = 72;
      else if (h.id === "vision_remota" && !u.est.visionRemota) prio = 70;
      else if (h.id === "fuego_de_apoyo" && !(foe.est.desventajaDef > 0)) prio = 76;
      else if (h.id === "matriz_de_ejecucion" && !(u.est.buffs && u.est.buffs.matrizEjecucion)) prio = 82;
      else if (h.id === "deus_ex_machina" && !(u.est.buffs && u.est.buffs.deusExMachina) && u.est.ps > u.d.psMax * 0.7) prio = 64;
      else if (h.id === "polimeros_aeroespaciales" && !(u.est.buffs && u.est.buffs.polimerosRS)) prio = 78;
      else if (_esAceleracionVelocista(h) && (u.est.extraAATurno || 0) === 0 && u.est.ag >= 60) prio = 75;
      else if (h.id === "tiempo_en_una_botella" && u.est.botellaCiclo !== (u.est.cicloActual || 1) && (u.est.comboCount || 0) >= 2) prio = 88;
      else if (h.id === "via_crucis" && (u.est.inmunidades || 0) < 3) prio = 82;
      else if (h.id === "aleteo_majestuoso" && !u.est.vuelo) prio = 76;
      else if (h.id === "alas_doradas" && !u.est.vuelo) prio = 74;
      // Prioridades Psiónico / Wave 2B
      else if (h.id === "pandemonium" && u.est.acciones && u.est.acciones.ap && u.est.acciones.as && _enemigosVivosDe(u, foe, reglas).length >= 2) prio = 96;
      else if (h.id === "posesion" && u.est.acciones && u.est.acciones.ap && (tieneEE(foe, "rabia") || (u.est.rc || 0) >= 3)) prio = tieneEE(foe, "rabia") ? 92 : 76;
      else if (h.id === "gaslight_malo" && (foe.est.ultimoDanoRecibido || 0) >= 60) prio = tieneEE(foe, "rabia") ? 90 : 75;
      else if (h.id === "control_mental" && !tieneEE(foe, "rabia")) prio = 84;
      else if (h.id === "posesion_de_chill" && _aliadosVivosDe(u, reglas, false).length > 0) prio = 80;
      else if (h.id === "potenciacion_mental") prio = 72;
      else if (h.id === "catalizacion" && !u.est.catalizacionUsada && (u.est.rc || 0) <= 2 && (u.d.psMax > 140 || u.d.agMax > 80 || u.d.rcMax > 6)) prio = 86;
      else if (h.id === "trance" && !(u.est.buffs && u.est.buffs.trance) && (u.est.rc || 0) >= 5 && u.est.ps >= u.d.psMax * 0.7) prio = 66;
      // Prioridades Multiple (Wave 2B)
      else if (h.id === "reintegracion" && (u.est.presenciasMuertas || 0) > 0
        && (u.est.ps < u.d.psMax * 0.85 || u.est.ag < u.d.agMax * 0.7)) prio = 88;
      else if (h.id === "armada" && !u.est.armadaActiva && (u.est.presencias || 1) >= 2) prio = 86;
      else if (h.id === "multiplicacion" && (u.est.presencias || 1) < maxPresenciasDe(u)) prio = 78;
      else if (h.id === "acto_reflejo" && (u.est.presencias || 1) >= 2) prio = 74;
      else if (h.id === "retratos_imperfectos" && u.est.ps > 120 && (u.est.retratos || 0) < 3) prio = 72;
      else if (h.id === "efecto_cadena" && (u.est.presencias || 1) >= 2
        && !(u.est.efectoCadenaTurno > 0)) prio = 70;
      else if (h.id === "adquisicion" && (u.est.aliados || 0) > 0
        && !(u.est.buffs && u.est.buffs.adquisicion)) prio = 62;
      else if (h.id === "reposicion" && (u.est.presencias || 1) >= 2
        && (u.est.flanqueoReposicion || 0) < 1) prio = 58;
      // Prioridades Tejedor (Wave 2B)
      else if (h.id === "jardin_de_seda" && !foe.est.jardinSeda
        && !tieneEE(foe, "paralisis")) prio = 76;
      else if (h.id === "trampa_de_tarantula") prio = _enemigosVivosDe(u, foe, reglas).length >= 2 ? 84 : 66;
      else if (h.id === "hilos") prio = (foe.est.prision || tieneEE(foe, "paralisis")) ? 45 : 60;
      // Prioridades Fenix (Wave 2A/2B)
      else if (h.id === "ascuas" && (u.est.ascuas || 0) > 0 && u.est.ps < u.d.psMax * 0.85) prio = 90;
      else if (h.id === "control_entropico") {
        const postCE = posturaFenixDe(u);
        if ((postCE.rojo && !postCE.azul && u.est.ps > u.d.psMax * 0.5 && (u.est.ascuas || 0) < 9)
          || (postCE.azul && u.est.ps < u.d.psMax * 0.7)) prio = 76;
      }
      else if (h.id === "combustion_pura"
        && !(u.est.buffs && (u.est.buffs.combustionPuraRojo || u.est.buffs.combustionPuraAzul))) prio = 74;
      else if (h.id === "combustion") {
        const cargasCB = Object.keys(u.est.eeContadores || {}).reduce(
          (sCB, kCB) => sCB + Math.max(0, Number(u.est.eeContadores[kCB]) || 0), 0);
        if (cargasCB > 0 || Object.keys(u.est.eeActivos || {}).length > 0) prio = 66;
      }
      // Prioridades Arquitecto-F (Wave 2A)
      else if (h.id === "placas_protectoras" && (u.est.inmunidades || 0) < 3) prio = 72;
      else if (h.id === "escultura"
        && (!u.est.escultura || (u.est.escultura.inmunidades || 0) <= 0)) prio = 72;
      else if (h.id === "ring" && !tieneEE(foe, "paralisis")) prio = 68;
      else if (h.id === "tuneladora_de_metro" && !u.est.tuneladoraActiva) prio = 62;
      else if (h.id === "control_de_propiedad"
        && (!u.est.estacasActivas || (u.est.escultura && (u.est.escultura.inmunidades || 0) < 3))) prio = 64;
      else if (h.id === "creacion_de_terreno" && (u.est.murosArquitecto || 0) < 6) prio = 60;
      else if (h.id === "trampolin") prio = tieneEE(foe, "paralisis") ? 64 : 54;
    }
    if (prio > 0) candidatas.push({ h, prio });
  }
  candidatas.sort((a, b) => b.prio - a.prio);
  return candidatas.length ? candidatas[0].h : null;
}

// Turno Carbono: AP gratis → AP extra declarada → AS gratis → acciones
// compradas con AG (máx. maxAATurno). Mantiene el orden de valoración de la
// IA legacy (`elegirAtaqueUtilidad`).
function turnoCarbonAcciones(u, foe, reglas, log, ciclo, idx) {
  const res = _turnoCarbonAccionesInterno(u, foe, reglas, log, ciclo, idx);
  finTurno(u, reglas, log);
  return res;
}

function _turnoCarbonAccionesInterno(u, foe, reglas, log, ciclo, idx) {
  const maxAA = maxAATurnoDe(u, reglas);
  let atacado = false;
  // Caído, Moribundo, a 0 PS o Expuesto no puede actuar; si queda fuera de
  // combate a mitad de turno, el turno se detiene de inmediato.
  // Fix 11: Equinoccio consume el turno completo del objetivo.
  if (u.est.anulado) {
    u.est.anulado = false;
    log.push(`${u.pj.nombre} pierde el turno (Equinoccio)`);
    return false;
  }
  const bloqueado = () => u.est.caido || esMoribundo(u) || u.est.ps <= 0 || u.est.expuesto;
  if (bloqueado()) return false;
  // Prisi\u00f3n: al inicio de su turno debe superar la tirada acumulativa o
  // pierde la acci\u00f3n completa.
  if (reglas && reglas.modoCarbon && resolverPrisionAlInicioTurno(u, reglas, log)) return false;

  // Aceleración (Cronomante): consume la AS extra pendiente concedida a un aliado.
  if ((u.est.asExtraPendiente || 0) > 0) {
    u.est.asExtraPendiente = Math.max(0, (u.est.asExtraPendiente || 0) - 1);
    u.est.acciones.as = true;
    log.push(`${u.pj.nombre}: Aceleración concede una AS adicional`);
  }

  // 0. Movimiento táctico (canon §2.3): AP = AGL+3, AS = AGL. Los cuerpo a
  // cuerpo buscan flanco/espalda; los tiradores se retiran si quedan pegados.
  if (!foe.est.caido) faseMovimientoCarbon(u, foe, reglas, log);
  if (bloqueado()) return false;

  // 0.14 (Rabia, Core book L9175 + ruling): el afectado solo puede atacar
  // (AP + AS) al enemigo vivo con más PS. Se bloquean las habilidades
  // activas; pasivas y triggers reactivos siguen operativos.
  if (reglas && reglas.modoCarbon && tieneEE(u, "rabia")) {
    const objetivoR = objetivoRabiaCarbon(u, foe, reglas);
    if (!objetivoR || objetivoR.est.caido) return false;
    let atacadoR = false;
    if (u.est.acciones.ap) {
      atacadoR = !!ataqueNormalGenerico(u, objetivoR, reglas, log, ciclo, idx, "rabia", "ap") || atacadoR;
    }
    if (u.est.acciones.as && !bloqueado() && !objetivoR.est.caido) {
      atacadoR = !!ataqueNormalGenerico(u, objetivoR, reglas, log, ciclo, idx, "rabia-as", "as") || atacadoR;
    }
    return atacadoR;
  }

  // 1. Utilidades antes de atacar: primero los imbuidos/instantáneos de 0
  // acciones (Filo Mortuorio, Fijar Objetivo, Golpe Devastador...) y después
  // UNA utilidad que sí consuma acción (sembrado, bendición...).
  if (!foe.est.caido && (u.est.acciones.ap || u.est.acciones.as)) {
    const usadas = {};
    // Guarda anti-bucle: una utilidad no puede repetirse dentro del turno ni
    // reintentarse si falla, aunque no consuma AP/AS/RC (instantáneas), de modo
    // que ningún bucle de utilidades pueda quedarse girando sin avanzar.
    for (let k = 0; k < 2; k++) {
      const util = elegirUtilidadCarbon(u, foe, reglas, { excluir: usadas, soloLibres: true });
      if (!util || usadas[util.id]) break;
      usadas[util.id] = true;
      if (!usarUtilidadHabilidad(u, foe, util, reglas, log)) break;
      log.push(`Utilidad Carbono: ${util.nombre}`);
    }
    const utilAccion = elegirUtilidadCarbon(u, foe, reglas, { excluir: usadas, conAccion: true });
    if (utilAccion && !usadas[utilAccion.id]) {
      usadas[utilAccion.id] = true;
      if (usarUtilidadHabilidad(u, foe, utilAccion, reglas, log)) {
        log.push(`Utilidad Carbono: ${utilAccion.nombre}`);
      }
    }
  }
  if (bloqueado()) return atacado;

  // 2. Ataque AP (habilidad o arma). Fix 6: puede elegir al Familiar como
  // objetivo si está operativo.
  // No se reserva la AS para flanquear si el PJ la necesita para recuperar AG
  // (Sobrecarga y similares) estando por debajo del 65% de AG.
  const asReservadaAG = !!(u.est.acciones.as && u.est.rc >= 1
    && u.est.ag < u.d.agMax * 0.65
    && habilidadesConocidas(u).some(x => x.activa && x.sim && x.sim.recuperaAGPorRC));
  if (!foe.est.caido && u.est.acciones.ap) {
    const target = objetivoAtaqueDe(u, foe, reglas);
    const eleccion = elegirAtaqueUtilidad(u, target, reglas);
    let r = null;
    if (eleccion && eleccion.tipo === "habilidad") {
      r = ejecutarAtaqueHabilidad(u, target, eleccion.h, reglas, log,
        { preferAP: true, accion: "ap", turno: `${ciclo}.${idx}` });
    }
    if (!r && !asReservadaAG) {
      // Retaguardia (Canon 0.14): decisión EV antes del ataque de arma. Si se
      // gasta la AS/AP en flanquear, el ataque restante se resuelve con espalda.
      const planFlan = debeFlanquearAntesDeAtacar(u, target, reglas);
      if (planFlan === "as") intentarFlanqueoAS(u, target, reglas, log);
      else if (planFlan === "ap") flanqueoAseguradoAP(u, target, reglas, log);
    }
    // SOTS 0.14: Ataque Zonal CAC (AP + AS/20 AG) cuando hay ≥2 rivales vivos.
    // Solo se usa si el pago es seguro: AS disponible, Segador (gratis) o
    // AG ≥ 60 para no quedarse sin defensa reactiva.
    if (!r && u.est.acciones.ap) {
      const vivosZ = _enemigosVivosDe(u, target, reglas)
        .filter(e => e && e.est && !e.est.caido && e.est.ps > 0);
      const zonalSeguro = _tieneCorteSegadorCarbon(u)
        || u.est.acciones.as
        || u.est.ag >= 60;
      if (zonalSeguro && puedeAtaqueZonalCarbon(u, vivosZ, reglas)) {
        r = ejecutarAtaqueZonalCAC(u, target, vivosZ, {}, reglas, log, `${ciclo}.${idx}zonal`);
      }
    }
    if (!r && u.est.acciones.ap) r = ataqueNormalGenerico(u, target, reglas, log, ciclo, idx, "ap", "ap");
    // Acción de Carga: si el objetivo queda fuera del ataque normal, cierra
    // distancia y ataca (movimiento + ataque) con la AP aún disponible.
    if (!r && u.est.acciones.ap && u.est.pos && target.est.pos
      && distanciaCasillasCarbon(u.est.pos, target.est.pos) > 1) {
      const carga = accionCargaCarbon(u, target, reglas, log);
      if (carga && carga.ataque) r = carga.ataque;
    }
    atacado = !!r;
  }
  // Canon 0.14: si el objetivo cae a ≤ 0 PS a mitad de turno, el atacante se
  // detiene de inmediato y no encadena la AS (ni acciones compradas).
  if (bloqueado() || estaFueraDeCombate(foe, reglas)) return atacado;

  foe = _refrescarRivalGrupo(foe, reglas);
  // 3. Acción adicional declarada por datos (Hipercarga).
  if (!foe.est.caido && u.est.acciones.apExtra) {
    u.est.acciones.apExtra = false;
    log.push("Hipercarga: Acción Adicional");
    ataqueNormalGenerico(u, objetivoAtaqueDe(u, foe, reglas), reglas, log, ciclo, idx, "extra", "ap");
    atacado = true;
  }
  if (bloqueado()) return atacado;

  foe = _refrescarRivalGrupo(foe, reglas);
  // 4. AS gratis: recuperación de AG si está baja (p. ej. Sobrecarga), habilidad AS o ataque normal.
  if (!foe.est.caido && u.est.acciones.as && u.est.rc >= 1 && u.est.ag < u.d.agMax * 0.65) {
    const hRecAG = habilidadesConocidas(u).find(x => x.activa && x.sim && x.sim.recuperaAGPorRC);
    if (hRecAG) usarRecuperaAG(u, hRecAG, Math.min(hRecAG.sim.maxRC || 3, u.est.rc), reglas, log);
  }
  if (!foe.est.caido && u.est.acciones.as) {
    const target = objetivoAtaqueDe(u, foe, reglas);
    let r = null;
    const eleccionAS = elegirAtaqueUtilidad(u, target, reglas, "as");
    if (eleccionAS && eleccionAS.tipo === "habilidad") {
      r = ejecutarAtaqueHabilidad(u, target, eleccionAS.h, reglas, log,
        { preferAP: false, accion: "as", turno: `${ciclo}.${idx}as` });
    }
    // Especialista: si no usa habilidad con la AS, le falta RC para sus poderes (>=3 RC)
    // y el objetivo no está a tiro de remate, Sintoniza con la AS (+1 RC) en vez de dar un toque básico con -2 dados.
    if (!r && u.est.acciones.as && arquetipoRCDe(u, reglas) === "Especialista"
      && reglas.arquetiposRCCarbon !== false && u.est.rc < Math.min(u.d.rcMax, 5)
      && target && target.est.ps > 45
      && habilidadesConocidas(u).some(h => h && h.activa && rcDeCoste(h) >= 1 && rcDeCoste(h) > u.est.rc)) {
      sintonizarEspecialista(u, "as", reglas, log);
    }
    // No se intenta flanquear aquí: si solo queda la AS, gastarla en flanquear
    // no tendría ataque de seguimiento este turno (el enemigo giraría en su
    // inicioTurno). `debeFlanquearAntesDeAtacar` ya exige AP/AP-extra en este
    // punto del turno.
    if (!r && u.est.acciones.as) r = ataqueNormalGenerico(u, target, reglas, log, ciclo, idx, "as", "as");
    atacado = atacado || !!r;
  }
  if (bloqueado()) return atacado;

  foe = _refrescarRivalGrupo(foe, reglas);
  // 4b0. Fundición Temporal ★ (Cronomante): 3 RC por una acción AP adicional
  // cuando el AG no alcanza (o el RC está alto). Consume un slot de AA.
  const costeAPFT = costeAACarbon(u, reglas, "ap");
  if (!foe.est.caido && pasivaSimDe(u, "fundicionTemporal") && !u.est.fundicionUsadaAP
    && !u.est.acciones.ap && (u.est.aaUsadas || 0) < maxAA
    && puedeGastarRC(u, 3, reservaRC(u, reglas))
    && (u.est.ag < costeAPFT || u.est.rc >= 6)) {
    gastarRC(u, 3, log, "Fundición Temporal (AP)");
    u.est.fundicionUsadaAP = true;
    u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
    u.est.acciones.ap = true;
    log.push("Fundición Temporal: acción AP adicional (3 RC)");
    const targetFA = objetivoAtaqueDe(u, foe, reglas);
    let rFA = null;
    const eleccionFA = elegirAtaqueUtilidad(u, targetFA, reglas);
    if (eleccionFA && eleccionFA.tipo === "habilidad") {
      rFA = ejecutarAtaqueHabilidad(u, targetFA, eleccionFA.h, reglas, log,
        { preferAP: true, accion: "ap", turno: `${ciclo}.${idx}ftap` });
    }
    if (!rFA) rFA = ataqueNormalGenerico(u, targetFA, reglas, log, ciclo, idx, "ftap", "ap");
    u.est.acciones.ap = false;
    atacado = atacado || !!rFA;
  }
  if (bloqueado()) return atacado;

  foe = _refrescarRivalGrupo(foe, reglas);
  // 4b. Fundición Temporal (Cronomante): 1 RC por una acción AS extra.
  // Consume un slot de Acción Adicional (maxAA) como cualquier AA.
  if (!foe.est.caido && pasivaSimDe(u, "fundicionTemporal") && !u.est.fundicionUsada
    && (u.est.aaUsadas || 0) < maxAA
    && puedeGastarRC(u, 1, reservaRC(u, reglas))) {
    gastarRC(u, 1, log, "Fundición Temporal (AS)");
    u.est.fundicionUsada = true;
    u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
    const apAntes = u.est.acciones.ap;
    u.est.acciones.ap = false;
    u.est.acciones.as = true;
    log.push("Fundición Temporal: acción AS adicional");
    const targetF = objetivoAtaqueDe(u, foe, reglas);
    let r = null;
    const eleccionF = elegirAtaqueUtilidad(u, targetF, reglas, "as");
    if (eleccionF && eleccionF.tipo === "habilidad") {
      r = ejecutarAtaqueHabilidad(u, targetF, eleccionF.h, reglas, log,
        { preferAP: false, yaPagoAccion: true, accion: "as", turno: `${ciclo}.${idx}ft` });
    }
    if (!r) r = ataqueNormalGenerico(u, targetF, reglas, log, ciclo, idx, "ft", "as");
    u.est.acciones.as = false;
    u.est.acciones.ap = apAntes;
    atacado = atacado || !!r;
  }
  if (bloqueado()) return atacado;

  foe = _refrescarRivalGrupo(foe, reglas);
  // 4b2. Torreta automática (Prototipos de Robótica): dispara 20/45/20 eléctrico gastando 1 slot AA sin AG ni acción.
  if (!foe.est.caido && u.est.torretaActiva && (u.est.aaUsadas || 0) < maxAA) {
    u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
    const targetTor = objetivoAtaqueDe(u, foe, reglas);
    const rTor = resolverAtaque(u, targetTor, {
      defensa: "auto", accion: "ap", tipoDano: "electrico", perfil: [20, 45, 20], esReaccion: true,
    }, reglas, `${ciclo}.${idx}torreta`);
    log.push(`Torreta de Hombro dispara a ${targetTor.pj.nombre}: ${rTor.aAG + rTor.aPS} eléctrico`);
    atacado = true;
  }
  // 4c. Tándem familiar (Chamán): 1 + familiaresExtra (Camada) por turno.
  if (u.est.familiarInvocadoUnaVez && (u.est.familiarInmunidades || 0) <= 0) u.est.familiarActivo = false;
  const maxTandems = 1 + (u.est.familiaresExtra || 0);
  while (!(foe = _refrescarRivalGrupo(foe, reglas)).est.caido && familiarListo(u)
    && (u.est.tandemUsados || (u.est.tandemUsado ? 1 : 0)) < maxTandems && atacado
    && pasivaSimDe(u, "tandemFamiliar")) {
    const tandemN = u.est.tandemUsados || (u.est.tandemUsado ? 1 : 0);
    const sinergia = tandemN === 0 && pasivaSimDe(u, "sinergiaFamiliar") > 0;
    const hFam = habilidadesConocidas(u).find(esInvocacionFamiliar) || null;
    const costeHabFam = Math.max(1, rcDeCoste(hFam) || 1);
    const costeT = _rcEfectivoCarbon(u, sinergia ? costeHabFam : (costeHabFam + 1));
    const perfilFam = (perfilDeHabilidad(hFam) || [40, 45, 40]).slice();
    const granEsp = !!(u.est.buffs && (u.est.buffs.granEspirituTurnos || 0) > 0);
    if (granEsp) { perfilFam[0] += 20; perfilFam[1] += 30; }
    const targetT = objetivoAtaqueDe(u, foe, reglas);
    const rent = rentabilidadFamiliar(u, targetT, reglas);
    if (!(perfilFam && u.est.rc >= costeT && (rent.evFam > 0 || granEsp))) break;
    {
      gastarRC(u, costeT, log, sinergia ? "Tándem familiar (Sinergia)" : "Tándem familiar");
      u.est.tandemUsado = true;
      u.est.tandemUsados = tandemN + 1;
      const golpe = resolverAtaque(u, targetT, {
        defensa: "auto", distancia: 0, tipoDano: (hFam && hFam.tipoDano) || "arcano",
        perfil: perfilFam.slice(), aplicaEE: null, statPlusAtk: granEsp,
      }, reglas, `${ciclo}.${idx}tandem${tandemN + 1}`);
      log.push(`Tándem: el familiar golpea a ${targetT.pj.nombre} (${golpe.aAG + golpe.aPS} arcano)`
        + ` · EV ${rent.evFam.toFixed(1)} vs arma ${rent.evArma.toFixed(1)}`
        + ` (${rent.mejor})`);
      // Fix 7 + takeaway: Transfusión Anímica cura el daño BÁSICO del Familiar
      // SOLO si el ataque impactó y causó daño real. Defensa, fallo, inmunidad
      // o un escudo que absorbe todo no activan la curación.
      const golpeoFam = !!(golpe && !golpe.defendido && golpe.tier !== "fallo"
        && golpe.dano && !golpe.dano.inmunizado
        && (golpe.dano.trasDefensas || 0) > 0);
      if (golpeoFam && pasivaSimDe(u, "transfusionAnimica")) {
        const cura = perfilFam[0] || 40;
        if ((u.est.aliados || 0) > 0) {
          if ((u.est.familiarInmunidades || 0) > 0) {
            u.est.familiarInmunidades--;
            u.est.stats.inmunidadesUsadas = (u.est.stats.inmunidadesUsadas || 0) + 1;
            if (u.est.familiarInmunidades <= 0) u.est.familiarActivo = false;
            curarPS(u, cura, log, "Transfusión Anímica (aliado)");
          }
        } else {
          curarPS(u, cura, log, "Transfusión Anímica");
        }
      }
      atacado = true;
    }
  }
  if (bloqueado()) return atacado;

  foe = _refrescarRivalGrupo(foe, reglas);
  // 5. Acciones compradas con AG (hasta maxAA): primero AP 60 (o 20 con Flujo 5º golpe), luego AS 20.
  const costeAP = (u.est.buffs && u.est.buffs.descuentoFlujoAP)
    ? u.est.buffs.descuentoFlujoAP * multCosteAturdCarbon(u, reglas)
    : costeAACarbon(u, reglas, "ap");
  const costeDef = reglas.agPorDefensa || 20;
  const preferirAAAP = (foe.est.expuesto || foe.est.ag <= 0 || foe.est.ps <= 90)
    ? (u.est.ag >= costeAP + Math.round(u.d.recup * 0.5))
    : (u.est.ag >= costeAP + costeDef * 2 + 20);
  if (!foe.est.caido && (u.est.aaUsadas || 0) < maxAA
    && u.est.ag > costeAP
    && preferirAAAP) {
    u.est.ag -= costeAP;
    u.est.stats.agGastado += costeAP;
    u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
    u.est.aaPrincipal60 = (u.est.aaPrincipal60 || 0) + 1;
    u.est.expuesto = u.est.ag <= 0;
    u.est.acciones.ap = true;
    log.push(`→ Acción principal comprada (−${costeAP} AG):`);
    const targetC = objetivoAtaqueDe(u, foe, reglas);
    const eleccion = elegirAtaqueUtilidad(u, targetC, reglas, "ap");
    let r = null;
    if (eleccion && eleccion.tipo === "habilidad") {
      r = ejecutarAtaqueHabilidad(u, targetC, eleccion.h, reglas, log,
        { preferAP: true, yaPagoAccion: true, accion: "ap", turno: `${ciclo}.${idx}c` });
    }
    if (!r) r = ataqueNormalGenerico(u, targetC, reglas, log, ciclo, idx, "c", "ap");
    u.est.acciones.ap = false;
    atacado = atacado || !!r;
  }
  if (bloqueado()) return atacado;

  while (!(foe = _refrescarRivalGrupo(foe, reglas)).est.caido && (u.est.aaUsadas || 0) < maxAA) {
    const costeAS = u.est.buffs.aguanteGratis ? 0 : costeAACarbon(u, reglas, "as");
    const puedeComprarAS = costeAS === 0
      ? u.est.ag > 0
      : (u.est.ag > costeAS && u.est.ag >= costeAS + Math.round(u.d.recup * 0.5));
    if (!puedeComprarAS) break;
    if (costeAS) { u.est.ag -= costeAS; u.est.stats.agGastado += costeAS; }
    u.est.expuesto = u.est.ag <= 0;
    u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
    u.est.aaSec20 = (u.est.aaSec20 || 0) + 1;
    // La acción comprada habilita un AS temporal sin consumir la AP libre.
    const apAntes = u.est.acciones.ap;
    u.est.acciones.ap = false;
    u.est.acciones.as = true;
    log.push(`→ Acción secundaria comprada (−${costeAS} AG):`);
    const targetS = objetivoAtaqueDe(u, foe, reglas);
    let r = null;
    const eleccionAS = elegirAtaqueUtilidad(u, targetS, reglas, "as");
    if (eleccionAS && eleccionAS.tipo === "habilidad") {
      r = ejecutarAtaqueHabilidad(u, targetS, eleccionAS.h, reglas, log,
        { preferAP: false, yaPagoAccion: true, accion: "as", turno: `${ciclo}.${idx}c` });
    }
    if (!r) r = ataqueNormalGenerico(u, targetS, reglas, log, ciclo, idx, "as", "as");
    u.est.acciones.as = false;
    u.est.acciones.ap = apAntes;
    if (!r) break;
    atacado = true;
    if (bloqueado()) break;
  }
  if (!u.est.caido && !u.est.expuesto && reglas.arquetiposRCCarbon !== false
    && arquetipoRCDe(u, reglas) === "Especialista") {
    if (u.est.acciones.ap && u.est.rc < u.d.rcMax) sintonizarEspecialista(u, "ap", reglas, log);
    if (u.est.acciones.as && u.est.rc < u.d.rcMax) sintonizarEspecialista(u, "as", reglas, log);
  }
  // Movimiento de Colmena (Multiple): al cerrar el turno, las presencias
  // adicionales atacan de forma natural (antes de `finTurno`).
  if (!bloqueado()) ejecutarAtaquesPresenciasCarbon(u, foe, reglas, log, ciclo, idx);
  return atacado;
}

function turnoHabilidades(u, foe, reglas, log, ciclo, idx) {
  // Fix 11: Equinoccio anula TODO el turno (acciones y reacciones).
  if (u.est.anulado) {
    u.est.anulado = false;
    log.push(`${u.pj.nombre} pierde el turno (Equinoccio)`);
    return false;
  }
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido) { finTurno(u, reglas, log); return false; }
  // Fix 5 (Carbono): un Moribundo (o criatura a ≤ 0 PS) no puede actuar.
  if (reglas && reglas.modoCarbon && (u.est.moribundo || u.est.ps <= 0) && !u.est.caido) {
    log.push(`${u.pj.nombre} está Moribundo y no puede actuar`);
    finTurno(u, reglas, log);
    return false;
  }
  if (u.est.expuesto) { log.push(`${u.pj.nombre} está expuesto y no puede actuar`); finTurno(u, reglas, log); return false; }

  const reserva = reservaRC(u, reglas);
  const habs = habilidadesConocidas(u, reglas);

  // Instantáneos reactivos (p. ej. consumir cargas de Aturdimiento).
  // Los defensivos solo se convierten si la unidad está en peligro.
  for (const h of habs.filter(x => x.trigger === "instantaneo" && triggerTieneEfecto(x))) {
    if (u.est.rc < rcDeCoste(h)) continue;
    const enPeligro = u.est.ag < u.d.agMax * 0.35 || u.est.ps < u.d.psMax * 0.35;
    if (h.consumeAturd && !enPeligro) continue;
    if (!puedeGastarRC(u, rcDeCoste(h), reserva)) continue;
    ejecutarTrigger(u, foe, h, "instantaneo", {}, reglas, log);
  }

  // Motor de decisiones ML por clase (activable vía reglas.politicaIA = "ml" o _pilotoMLHook).
  const _pilotoTurno = _pilotoMLActivo(u, reglas);
  if (_pilotoTurno) {
    const resML = _pilotoTurno.ejecutarTurno(u, foe, reglas, log, _pilotoMLDeps());
    if (resML !== null) {
      if (reglas && reglas.modoCarbon && reglas.arquetiposRCCarbon !== false
        && !u.est.caido && !u.est.expuesto && arquetipoRCDe(u, reglas) === "Especialista") {
        if (u.est.acciones.ap && u.est.rc < u.d.rcMax) sintonizarEspecialista(u, "ap", reglas, log);
        if (u.est.acciones.as && u.est.rc < u.d.rcMax) sintonizarEspecialista(u, "as", reglas, log);
      }
      return resML;
    }
  }

  // Refuerzo de estado (1 RC = N cargas) antes de atacar.
  if (!tieneEE(u, "rabia") && !u.est.refuerzoEstado && !tieneEE(foe, "aturdimiento")) {
    for (const h of habs) {
      if (!h.refuerzoEstadoPorRC) continue;
      if (!puedeGastarRC(u, 1, reserva)) break;
      usarRefuerzoEstado(u, h, 1, log);
      break;
    }
  }

  // Buffs declarados por datos.
  for (const h of habs) {
    // 0.14 (Rabia): las habilidades activas de buff quedan bloqueadas.
    if (tieneEE(u, "rabia")) break;
    if (!h.sim || !h.sim.buff) continue;
    if (!puedeGastarRC(u, rcDeCoste(h), reserva)) continue;
    if (h.sim.buff === "imbuidoElectrico") {
      if (!u.est.buffs.imbuidoElectrico) usarBuff(u, h, log, foe, reglas);
    } else if (h.sim.buff === "hipercarga") {
      if (u.est.acciones.as && !u.est.buffs.hipercarga && u.est.ps > u.d.psMax * 0.5) {
        usarBuff(u, h, log, foe, reglas);
      }
    } else if (h.sim.buff === "formaTormenta") {
      if (u.est.acciones.as && !u.est.buffs.formaTormenta) {
        usarBuff(u, h, log, foe, reglas);
      }
    }
  }

  let atacado = false;
  if (reglas && reglas.modoCarbon) {
    atacado = turnoCarbonAcciones(u, foe, reglas, log, ciclo, idx);
  } else {
    // Secuencia legacy intacta (Tormenta / AZ): AP → APExtra → AS.
    if (u.est.acciones.ap && !foe.est.caido) {
      const eleccion = elegirAtaqueUtilidad(u, foe, reglas);
      let r = null;
      if (eleccion && eleccion.tipo === "habilidad") {
        r = ejecutarAtaqueHabilidad(u, foe, eleccion.h, reglas, log,
          { preferAP: true, turno: `${ciclo}.${idx}` });
      }
      if (!r) r = ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, "ap");
      atacado = !!r;
    }

    if (!foe.est.caido && u.est.acciones.apExtra) {
      u.est.acciones.apExtra = false;
      log.push(`Hipercarga: Acción Adicional`);
      ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, "extra");
      atacado = true;
    }

    if (!foe.est.caido && atacado && u.est.acciones.as) {
      const coste = u.est.buffs.aguanteGratis ? 0 : costeAACarbon(u, reglas, "as");
      if (u.est.ag >= coste + Math.round(u.d.recup * 0.5)) {
        if (coste) { u.est.ag -= coste; u.est.stats.agGastado += coste; }
        u.est.acciones.as = false;
        log.push(`→ Acción Adicional (−${coste} AG):`);
        ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, "as");
      }
    }
  }

  if (!foe.est.caido && u.est.acciones.as && u.est.rc >= 1 && u.est.ag < u.d.agMax * 0.4) {
    const h = habs.find(x => x.sim && x.sim.recuperaAGPorRC);
    if (h) usarRecuperaAG(u, h, Math.min(h.sim.maxRC || 3, u.est.rc), reglas, log);
  }
  // El cierre del turno Carbono lo hace `turnoCarbonAcciones` (una sola vez).
  // Llamarlo también aquí duplicaría el hook (aunque `finTurno` es idempotente)
  // y rompía la garantía de "exactamente una caducidad de EE por turno".
  return atacado;
}

function turnoTormenta(u, foe, reglas, log, ciclo, idx) {
  return turnoHabilidades(u, foe, reglas, log, ciclo, idx);
}

let _PILOTO_ML_DEPS_CACHE = null;
function _pilotoMLDeps() {
  if (_PILOTO_ML_DEPS_CACHE) return _PILOTO_ML_DEPS_CACHE;
  _PILOTO_ML_DEPS_CACHE = {
    habilidadesConocidas, opcionesDefensa, resolverAtaque, ejecutarAtaqueHabilidad,
    usarUtilidadHabilidad, usarBuff, usarRecuperaAG, usarRefuerzoEstado,
    puedeUsarPieza, consumirPieza, costeCambioPiezaDe,
    tieneCambioGratisPieza, piezasPorCambioDe,
    tieneEfectoBuffOUtilidad, costeAACarbon, maxAATurnoDe,
    rcDeCoste, tieneEE, normalizarEE, firmaAplicable, esAtaqueArmaCanonico,
    esInvocacionFamiliar, familiarListo, opcionesAtaqueCarbon, armaDePJ, ARMAS,
    slotsPiezaDe, crearPJCarbon, faseMovimientoCarbon, accionCargaCarbon,
    puedeMoverTacticoCarbon, ejecutarMovimientoTacticoCarbon,
    distanciaCasillasCarbon, pasivaSimDe, perfilDeHabilidad, rentabilidadFamiliar,
    gastarRC, curarPS, objetivoAtaqueDe, arquetipoRCDe, sintonizarEspecialista,
    _aliadosVivosDe, _enemigosVivosDe, _rcEfectivoCarbon, _esAceleracionVelocista,
    tieneRetaguardiaSobre, establecerRetaguardia, limpiarRetaguardiaDe,
    limpiarRetaguardiaSobre, aliadoMasHerido,
    intentarFlanqueoAS, flanqueoAseguradoAP, debeFlanquearAntesDeAtacar,
    resolverPrisionAlInicioTurno,
    puedeAtaqueZonalCarbon, ejecutarAtaqueZonalCAC,
    finTurno, estaFueraDeCombate, ejecutarAtaquesPresenciasCarbon,
    vidaEfectivaTargetCarbon, ordenarPrioridadImpactoCarbon,
  };
  return _PILOTO_ML_DEPS_CACHE;
}

function _cargarPilotoML() {
  if (typeof globalThis !== "undefined" && globalThis.SOTS_PILOTO_ML) return globalThis.SOTS_PILOTO_ML;
  if (typeof require === "function") {
    try { return require("../ml/piloto_runtime.js"); } catch (e) {}
    try {
      const path = require("path");
      if (typeof process !== "undefined" && process.argv && process.argv[1]) {
        return require(path.join(path.dirname(path.resolve(process.argv[1])), "ml/piloto_runtime.js"));
      }
    } catch (e) {}
    try {
      const path = require("path");
      return require(path.join(process.cwd(), "ml/piloto_runtime.js"));
    } catch (e) {}
  }
  return null;
}

function _pilotoMLActivo(u, reglas) {
  if (!reglas || !reglas.modoCarbon || !u || !u.pj || u.pj.enemigo) return null;
  if (reglas.politicaIA !== "ml" && typeof reglas._pilotoMLHook !== "function") return null;
  const p = _cargarPilotoML();
  if (!p || !p.tieneModeloDisponible(u, reglas)) return null;
  return p;
}

function turnoIA(u, enemigo, reglas, log, ciclo, orden, idx) {
  const res = _turnoIAInterno(u, enemigo, reglas, log, ciclo, orden, idx);
  finTurno(u, reglas, log);
  return res;
}

function _turnoIAInterno(u, enemigo, reglas, log, ciclo, orden, idx) {
  if (!u || !u.est) return;
  // Moribundo / criatura a ≤ 0 PS: queda fuera de combate y no actúa. Se
  // registra para que la traza refleje por qué se saltó el turno.
  if (esMoribundo(u) || (reglas && reglas.modoCarbon && u.est.ps <= 0)) {
    if (!u.est.caido && log) log.push(`${u.pj.nombre} está Moribundo y no puede actuar`);
    return;
  }
  if (u.est.caido || enemigo.est.caido) return;
  if (reglas && reglas.modoCarbon && resolverPrisionAlInicioTurno(u, reglas, log)) return;
  if (reglas && Array.isArray(orden)) reglas._ordenActual = orden;
  // El motor entra al turno de habilidades por DATOS (la clase declara
  // habilidades), nunca por id de clase.
  if (habilidadesConocidas(u).length) {
    return turnoHabilidades(u, enemigo, reglas, log, ciclo, idx);
  }
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido || esMoribundo(u) || (reglas && reglas.modoCarbon && u.est.ps <= 0)) return;
  // Fix 11: Equinoccio anula el turno completo.
  if (u.est.anulado) {
    u.est.anulado = false;
    log.push(`${u.pj.nombre} pierde el turno (Equinoccio)`);
    return;
  }
  if (u.est.expuesto) { log.push(`${u.pj.nombre} está expuesto y no puede actuar`); return; }
  // Movimiento táctico (Carbono) antes de declarar el ataque.
  if (reglas && reglas.modoCarbon) faseMovimientoCarbon(u, enemigo, reglas, log);
  let atacado = false;
  const quiereCargar = !u.pj.enemigo && u.est.ag >= reglas.cargadoCosteAG + u.d.recup;
  if (quiereCargar) {
    u.est.ag -= reglas.cargadoCosteAG;
    u.est.stats.agGastado += reglas.cargadoCosteAG;
    log.push(`${u.pj.nombre} se carga (−${reglas.cargadoCosteAG} AG)`);
  }
  let p = elegirPoder(u, reglas, log);
  if (p) pagarPoder(u, p, reglas, log);
  if (p && p.tipo === "utilidad") p = null;
  const target = objetivoAtaqueDe(u, enemigo, reglas);
  const armaIA = u.pj.enemigo ? null : armaDePJ(u.pj);
  let opts = { defensa: "auto", cargado: quiereCargar, aplicaEE: u.pj.enemigo ? u.pj.aplicaEE : firmaAplicable(u) };
  if (!u.pj.enemigo) {
    opts.tipoDano = p && tipoDePoder(p) ? tipoDePoder(p) : armaIA.tipo;
    opts.distancia = armaIA.cac ? 0 : Math.round(armaIA.rango * 6);
    if (armaIA.esRango) opts.proyectil = true;
  } else {
    opts.distancia = 0;
    if (u.pj.esRango || u.pj.proyectil) opts.proyectil = true;
  }
  // Carbono: alcance y zona reales según la rejilla.
  const posIA = opcionesAtaqueCarbon(u, target, reglas,
    u.pj.enemigo ? ARMAS[0] : armaDePJ(u.pj));
  opts.distancia = posIA.distancia;
  opts.zona = posIA.zona;
  opts.accion = "ap";
  if (!posIA.alcanza) {
    log.push(`${u.pj.nombre} no alcanza a ${target.pj.nombre} (${posIA.distanciaCasillas} casillas)`);
    return atacado;
  }
  if (p && p.tipo === "ataque") { opts.poder = p; opts.eePot = p.ee ? p.ee.pot : null; if (p.ee && !opts.aplicaEE) opts.aplicaEE = claseEEde(u); }
  // Ataque AP gratuito (la IA enemiga consume su acción principal).
  if (u.est.acciones.ap) u.est.acciones.ap = false;
  const optsAP = Object.assign({}, opts);
  let esHabilidadMax = false;
  if (reglas && reglas.modoCarbon && u.pj.enemigo && !u.pj.sinDanoMax && u.pj.danoMax != null
    && u.pj.danoMax > (u.pj.danoUsual || 0)) {
    const porTurno3 = (ciclo >= 3 && ciclo % 3 === 0);
    const vaAMorir = (!u.est._picoEmergenciaUsado && u.est.ps <= u.d.psMax * 0.35);
    if (porTurno3 || vaAMorir) {
      if (vaAMorir && !porTurno3) u.est._picoEmergenciaUsado = true;
      optsAP.perfil = valoresEnemigo({ dano: u.pj.danoMax }, reglas, { sinTopeUsual: true });
      esHabilidadMax = true;
      log.push(`${u.pj.nombre} desata habilidad de daño máximo (${porTurno3 ? "turno " + ciclo : "al borde de caer"}, perfil ${optsAP.perfil.join("/")})`);
    }
  }
  const probMaxArea = reglas && reglas.probMaxAreaEnemigo != null ? reglas.probMaxAreaEnemigo : (1 / 3);
  let r;
  // Variante "area" o arma de detonacion: ataque usual en Circular 1.
  const areaArma = !!(armaIA && armaIA.areaAlAtacar);
  const areaVariante = !!(u.pj.enemigo && u.pj.variante === "area");
  const varianteIA = u.pj.enemigo ? u.pj.variante : null;
  // Boss kit (Wave A): rota ataque fisico y hechizo de area invocada cada
  // 3 turnos de su ciclo multi-turno (turnIdx % 3 === 2).
  const bossKitIA = !!(u.pj.enemigo && u.pj.esBoss && reglas && reglas.bossKitCarbon);
  const bossTurnoIA = bossKitIA ? (u.est.bossTurnoCount = (u.est.bossTurnoCount || 0) + 1) : 0;
  if (bossKitIA && bossTurnoIA % 3 === 2) {
    const objetivosBoss = _enemigosVivosDe(u, target, reglas);
    for (const p of objetivosBoss) {
      if (p && p.est && !unidadVuelaCarbon(p)) p.est.enTerrenoDificil = true;
    }
    const rsBoss = resolverAtaqueArea(u, objetivosBoss, Object.assign({}, optsAP, {
      area: true, esHechizo: true, hechizoAtr: "VOL", areaInvocada: true,
      formaArea: "circular", tamArea: 2, tipoDano: "arcano",
      usarDanoUsual: true, probArea: 1,
    }), reglas, `${ciclo}.${idx}bk`);
    const logsBoss = [];
    for (const rr of rsBoss) if (rr && rr.log) logsBoss.push(...rr.log);
    r = { log: logsBoss };
  } else if (varianteIA === "elemental" && reglas && reglas.modoCarbon) {
    const objetivosElem = _enemigosVivosDe(u, target, reglas);
    const usaArea = RNG() < (u.pj.probAreaInvocada || 0.40);
    if (usaArea && objetivosElem.length) {
      const rsElem = resolverAtaqueArea(u, objetivosElem, Object.assign({}, optsAP, {
        area: true, esHechizo: true, hechizoAtr: u.pj.hechizoAtr || "MEN",
        areaInvocada: true, formaArea: "circular", tamArea: 2,
        tipoDano: u.pj.tipoDano || "fuego", usarDanoUsual: true, probArea: 1,
      }), reglas, `${ciclo}.${idx}el`);
      const logsElem = [];
      for (const rr of rsElem) if (rr && rr.log) logsElem.push(...rr.log);
      r = { log: logsElem };
    } else {
      r = resolverAtaque(u, target, Object.assign({}, optsAP, {
        esHechizo: true, hechizoAtr: u.pj.hechizoAtr || "MEN",
        tipoDano: u.pj.tipoDano || "fuego", usarDanoUsual: true,
      }), reglas, `${ciclo}.${idx}el1`);
    }
  } else if (varianteIA === "controlador" && reglas && reglas.modoCarbon) {
    const objetivosCtrl = _enemigosVivosDe(u, target, reglas);
    for (const p of objetivosCtrl) {
      if (p && p.est && !p.est.caido && !p.est.muerto && p.est.ps > 0
        && !unidadVuelaCarbon(p)) p.est.enTerrenoDificil = true;
    }
    r = resolverAtaque(u, target, Object.assign({}, optsAP, {
      tipoDano: "psiquico",
      aplicaEE: { id: u.pj.controlEE || "paralisis", pot: 2 },
      usarDanoUsual: true,
    }), reglas, `${ciclo}.${idx}ctl`);
  } else if ((areaArma || areaVariante) && reglas && reglas.modoCarbon
    && _enemigosVivosDe(u, target, reglas).length > 1) {
    const specArea = areaArma ? armaIA.areaAlAtacar
      : { forma: u.pj.formaArea || "circular", tam: u.pj.areaTam || 1 };
    const objetivosAreaIA = _enemigosVivosDe(u, target, reglas);
    const rsAreaLibre = resolverAtaqueArea(u, objetivosAreaIA, Object.assign({}, optsAP, {
      area: true,
      formaArea: specArea.forma || "circular",
      areaTam: specArea.tam != null ? specArea.tam : 1,
      probArea: u.pj.probArea != null ? u.pj.probArea : porcentajeArea(specArea.forma || "circular", specArea.tam != null ? specArea.tam : 1),
    }), reglas, `${ciclo}.${idx}`);
    const logsAreaLibre = [];
    for (const rr of rsAreaLibre) if (rr && rr.log) logsAreaLibre.push(...rr.log);
    r = { log: logsAreaLibre };
  } else if (esHabilidadMax && reglas && reglas.modoCarbon
    && _enemigosVivosDe(u, target, reglas).length > 1
    && RNG() < probMaxArea) {
    // Canon 1-12: las habilidades de dano maximo enemigas tienen 33% de ser de
    // area (Cono 3: objetivo principal + 40% por PJ extra) y 67% objetivo unico;
    // todos los objetivos seleccionados se defienden normalmente.
    const objetivosMax = _enemigosVivosDe(u, target, reglas);
    const rsArea = resolverAtaqueArea(u, objetivosMax, Object.assign({}, optsAP, {
      area: true, formaArea: "conico", areaTam: 3, probArea: porcentajeArea("conico", 3),
    }), reglas, `${ciclo}.${idx}`);
    const logsArea = [];
    for (const rr of rsArea) if (rr && rr.log) logsArea.push(...rr.log);
    r = { log: logsArea };
  } else {
    r = resolverAtaque(u, target, optsAP, reglas, `${ciclo}.${idx}`);
  }
  log.push(...(r.log || []));
  atacado = true;
  // Repeticion: 1 ataque extra gratis por turno con el arma de repeticion.
  if (armaIA && armaIA.extraASLibre && !u.est.armaRepeticionUsadaTurno
    && !u.est.caido && !esMoribundo(u) && u.est.ps > 0) {
    const targetRep = objetivoAtaqueDe(u, enemigo, reglas);
    if (targetRep && !targetRep.est.caido) {
      u.est.armaRepeticionUsadaTurno = true;
      const rRep = resolverAtaque(u, targetRep, Object.assign({}, opts, {
        poder: null, cargado: false, ventajaExtra: 0, accion: "as",
      }), reglas, `${ciclo}.${idx}rep`);
      log.push("↳ Repetición (AS gratis):");
      log.push(...(rRep.log || []));
    }
  }
  // Un enemigo derribado a ≤ 0 PS a mitad de turno deja de actuar de inmediato.
  if (u.est.caido || esMoribundo(u) || (reglas && reglas.modoCarbon && u.est.ps <= 0)
    || u.est.expuesto) return atacado;
  // Fix 3: el rival usa su Acción Secundaria natural gratuita, no una compra
  // de 20 AG. Solo la AS adicional posterior se paga con AG.
  const target2 = objetivoAtaqueDe(u, enemigo, reglas);
  if (target2 && !target2.est.caido && u.est.acciones.as) {
    u.est.acciones.as = false;
    const r2 = resolverAtaque(u, target2, Object.assign({}, opts, { poder: null, cargado: false, ventajaExtra: 0, accion: "as" }), reglas, `${ciclo}.${idx}as`);
    log.push("→ Acción Secundaria (AS):");
    log.push(...(r2.log || []));
  }
  const costeASIA = costeAACarbon(u, reglas, "as");
  const target3 = objetivoAtaqueDe(u, enemigo, reglas);
  // En Carbono, la IA enemiga es menos agresiva: reserva AG para defenderse (>= 40 AG tras pagar)
  // y solo compra un 3er ataque (AA) para rematar objetivos debilitados (<= 25% PS).
  const reservaDefEnem = (reglas && reglas.modoCarbon && u.pj && u.pj.enemigo)
    ? (costeASIA + 40)
    : (costeASIA + Math.round(u.d.recup * 0.5));
  const habilitaAAEnem = !(reglas && reglas.modoCarbon && u.pj && u.pj.enemigo)
    || (target3 && target3.d && target3.est.ps <= target3.d.psMax * 0.25);
  if (target3 && !target3.est.caido && (u.est.aaUsadas || 0) < maxAATurnoDe(u, reglas)
    && habilitaAAEnem && u.est.ag >= reservaDefEnem) {
    u.est.ag -= costeASIA;
    u.est.stats.agGastado += costeASIA;
    u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
    const r3 = resolverAtaque(u, target3, Object.assign({}, opts, { poder: null, cargado: false, ventajaExtra: 0, accion: "as" }), reglas, `${ciclo}.${idx}as2`);
    log.push(`→ Acción Adicional (−${costeASIA} AG):`);
    log.push(...(r3.log || []));
  }
  return atacado;
}

function firmaAplicable(u) {
  if (u.pj.enemigo) return null;
  if (u.pj.clase && u.pj.clase.firma && u.pj.aplicaFirma !== false) return claseEEde(u);
  return null;
}

function claseEEde(u) {
  if (!u.pj.clase) return null;
  const map = {
    "Aturdimiento": "aturdimiento", "Herida": "herida", "Vulnerabilidad": "herida",
    "Cansancio": "cansancio", "Debilidad": "debilidad", "Fractura": "fractura",
    "Terror": "terror", "Marca": "marca", "Parálisis": "paralisis", "Rabia": "rabia",
    // Firmas de habilidades_9: se resuelven a la EES canónica existente.
    // "Invocación" (firma del Chamán) no aplica Marca: es una etiqueta del
    // Familiar y no una EES de ataque.
    "Combos": "marca",
  };
  return map[u.pj.clase.firma] || null;
}

function tipoDePoder(p) {
  if (p.ee || p.nombre.toLowerCase().includes("cataclismo")) return null;
  return p.tipoDano || null;
}

// Iniciativa efectiva (Cronomante): tirada base del combate + contador de
// iniciativa. En pruebas aisladas sin tirada inicial, la base es 0.
function iniciativaEfectivaDe(u) {
  if (!u || !u.est) return 0;
  return (Number(u.est.iniciativaBase) || 0) + (Number(u.est.contadorIniciativa) || 0);
}

// Reduce la iniciativa del objetivo (Estasis duplica contra Parálisis) y
// aplica Fisura ★: 30 × |iniciativa| arcano cuando queda por debajo de 0.
function reducirIniciativa(u, foe, cantidad, reglas, log, motivo) {
  let red = Math.max(0, Math.floor(Number(cantidad) || 0));
  if (!red || !foe || !foe.est) return { reducida: 0, fisuraDano: 0 };
  if (pasivaSimDe(u, "estasisDobleReduccion") > 0 && tieneEE(foe, "paralisis")) {
    red *= 2;
    if (log) log.push(`Estasis: reducción de iniciativa duplicada (−${red})`);
  }
  foe.est.contadorIniciativa = (foe.est.contadorIniciativa || 0) - red;
  const inicTras = iniciativaEfectivaDe(foe);
  const danoPorNeg = Number(pasivaSimMaxDe(u, "fisuraInicNegativa")) || 0;
  let fisuraDano = 0;
  if (danoPorNeg > 0 && inicTras < 0) {
    const fisuraBruto = Math.abs(inicTras) * danoPorNeg;
    const df = danoDirecto(u, foe, fisuraBruto, "arcano", reglas, log || [], motivo || "Fisura");
    fisuraDano = (df && ((df.aAG || 0) + (df.aPS || 0))) || 0;
    if (log) log.push(`Fisura: ${foe.pj.nombre} a iniciativa ${inicTras} → ${fisuraBruto} arcano`);
  }
  return { reducida: red, inicTras, fisuraDano };
}

// Fix 15: iniciativa sin sesgo de lado. El bono (Aureola/Hiperactividad/
// contador de Fronteras) suma ÉXITOS, no dados: una ventaja va antes. Si tras
// 10 rondas persiste el empate, se desempata con una moneda justa (no siempre
// el primer PJ).
function iniciativa(a, b, reglas) {
  const bonoVol = u => (reglas && reglas.modoCarbon
    ? pasivaSimDe(u, "bonoIniciativa") + (u.est.contadorIniciativa || 0)
    : 0);
  const bonoA = bonoVol(a);
  const bonoB = bonoVol(b);
  const guardar = (u, t, bono) => {
    u.est.iniciativaRoll = t.exitos;
    u.est.iniciativaSeises = t.seises;
    u.est.iniciativaActual = t.exitos + bono;
    // Base de iniciativa para los hooks del Cronomante (Estasis/Fisura).
    u.est.iniciativaBase = t.exitos + bono;
  };
  for (let i = 0; i < 10; i++) {
    const ta = tirar(a.pj.atrs.VOL || 0, { statPlus: esStatCelestial(a, "VOL") }, reglas);
    const tb = tirar(b.pj.atrs.VOL || 0, { statPlus: esStatCelestial(b, "VOL") }, reglas);
    guardar(a, ta, bonoA);
    guardar(b, tb, bonoB);
    const ea = ta.exitos + bonoA;
    const eb = tb.exitos + bonoB;
    if (ea !== eb) {
      a.est.iniciativaMoneda = 0.5;
      b.est.iniciativaMoneda = 0.5;
      return ea > eb ? [a, b] : [b, a];
    }
    if (ta.seises !== tb.seises) {
      a.est.iniciativaMoneda = 0.5;
      b.est.iniciativaMoneda = 0.5;
      return ta.seises > tb.seises ? [a, b] : [b, a];
    }
  }
  const moneda = RNG() < 0.5 ? 0.2 : 0.7;
  a.est.iniciativaMoneda = moneda;
  b.est.iniciativaMoneda = moneda;
  return moneda < 0.5 ? [a, b] : [b, a];
}

function duelo(uA, uB, reglas, opciones) {
  opciones = opciones || {};
  const log = [];
  // Movimiento Carbono: rejilla compartida. Legacy (REGLAS_DEF) no la crea,
  // de modo que las suites históricas mantienen su distancia sintética.
  if (reglas && reglas.modoCarbon && reglas.movimientoCarbon !== false
    && uA.est && uB.est && !uA.est.rejilla) {
    colocarUnidadesCarbon(uA, uB, null, reglas);
  }
  // Fix 15: la iniciativa se re-tira cada ciclo (orden por bando), de modo
  // que ninguna clase queda condenada a actuar siempre segunda.
  let orden = iniciativa(uA, uB, reglas);
  log.push(`Iniciativa: ${orden[0].pj.nombre} (${orden[0].pj.atrs.VOL} VOL) vs ${orden[1].pj.nombre}`);
  let ciclo = 0;
  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    if (ciclo > 1) {
      // La iniciativa se tira UNA vez al inicio; solo cambia por modificadores
      // (pasivas o contador de iniciativa). Nunca se re-tiran los dados.
      const previo = orden.map(u => u.pj.nombre).join("|");
      for (const u of [uA, uB]) {
        u.est.iniciativaActual = (u.est.iniciativaRoll || 0)
          + (Number(pasivaSimDe(u, "bonoIniciativa")) || 0)
          + (Number(u.est.contadorIniciativa) || 0);
      }
      orden = orden.slice().sort((x, y) =>
        (y.est.iniciativaActual - x.est.iniciativaActual)
        || ((y.est.iniciativaSeises || 0) - (x.est.iniciativaSeises || 0))
        || ((x.est.iniciativaMoneda != null ? x.est.iniciativaMoneda : 0.5)
          - (y.est.iniciativaMoneda != null ? y.est.iniciativaMoneda : 0.5))
      );
      if (orden.map(u => u.pj.nombre).join("|") !== previo) {
        log.push(`Iniciativa ciclo ${ciclo}: ${orden[0].pj.nombre} vs ${orden[1].pj.nombre}`);
      }
    }
    for (let i = 0; i < orden.length; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;
      turnoIA(u, foe, reglas, log, ciclo, orden, i);
    }
  }
  let ganador = null, empate = false;
  if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;
  return { ganador, empate, ciclo, log, a: uA.est, b: uB.est, limite: ciclo >= reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido };
}

// ── Modo Carbono: reglas, creación de PJ y simulación de las 9 clases ──
function reglasCarbon(over) {
  // Fase 4: la tabla de defaults vive en systems/sots/datos/reglas.js.
  const r = SOTS_CORE ? SOTS_CORE.crearReglasCarbon(REGLAS_DEF) : Object.assign({}, REGLAS_DEF);
  if (!SOTS_CORE) {
    r.modoCarbon = true;
    r.penalizacionAS = 2;
    r.movimientoCarbon = true;
    r.rejillaCarbon = { ancho: 12, alto: 12, distanciaInicial: 2, terreno: [] };
    r.costeAPextra = 60;
    r.costeASextra = 20;
    r.maxAATurno = 2;
    r.agPorDefensa = 20;
    r.costeContraataque = 40;
    r.permitirContraataque = true;
    r.empatePorSeises = true;
    r.maxCiclosAuto = 40;
    r.rcPorDanoActivo = true;
    r.arquetiposRCCarbon = true;
    r.eeUmbral = 6;
    r.eeInmunidadPorAtributo = false;
    r.marcaEnDefensor = true;
  }
  return Object.assign(r, over || {});
}

// TEC canónica de la tabla AZ 0.14 (SOTS_Threat_System.md §3):
// AZ 1-3 → 4, AZ 4-6 → 5, AZ 7-9 → 6, AZ 10-12 → 7, AZ 13-15 → 8, AZ 16-20 → 9.
function tecDeAZCarbon(az) {
  const n = Number(az);
  if (Number.isFinite(n) && n > 0 && n < 1) {
    const clave = n <= 0.375 ? 0.25 : (n < 0.625 ? 0.5 : 0.75);
    const frac = AZ_FRACCIONALES_CARBON.find(f => f.az === clave);
    if (frac && frac.des != null) return frac.des;
  }
  const lvl = clamp(Math.round(Number.isFinite(n) && n > 0 ? n : 1), 1, 20);
  const tabla = (SOTS_CORE && SOTS_CORE.datos && SOTS_CORE.datos.AZ20)
    || (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_AMENAZAS && globalThis.SOTS_SYS_AMENAZAS.AZ20)
    || AZ20_CARBON;
  if (tabla && tabla[lvl - 1] && tabla[lvl - 1].des != null) return tabla[lvl - 1].des;
  return Math.min(9, 4 + Math.floor((lvl - 1) / 3));
}

// Asigna a cada unidad la TEC de su AZ correspondiente según la tabla AZ 0.14
// (PJ → Ánima/nivel; Enemigo → su AZ). Rompe la igualación artificial PJ = Enemigo.
function aplicarTECAZCarbon(u) {
  if (!u || !u.pj || !u.pj.atrs) return 0;
  if (u.pj.enemigo) {
    const pool = u.pj.az != null ? tecDeAZCarbon(u.pj.az) : (Number(u.pj.atrs.TEC) || tecDeAZCarbon(1));
    u.pj.atrs.TEC = pool;
    return pool;
  }
  const azPJ = u.pj.anima != null
    ? Math.max(1, Math.floor(Number(u.pj.anima) || 0))
    : Math.max(1, Math.floor(Number(u.pj.nivel) || 1));
  const pool = tecDeAZCarbon(azPJ);
  u.pj.atrs.TEC = pool;
  if (tienePiezaMenEnTECCarbon(u)) u.pj.atrs.MEN = pool;
  return pool;
}

// Resuelve un kit de equipo Carbono por id (`kit1_ps`..`kit5_ag`) o "ml"
// (toma `kitEquipo` del build ML de la clase). Devuelve null si no existe.
function resolverKitEquipoCarbon(spec, clase) {
  if (!spec) return null;
  const kits = KITS_EQUIPO_CARBON || [];
  if (spec === "ml") {
    const builds = _cargarAnimaBuildsML();
    const cid = typeof clase === "string" ? clase : (clase && clase.id ? clase.id : null);
    const b = cid ? builds[cid] : null;
    const id = b && b.kitEquipo;
    if (!id) return null;
    return kits.find(k => k.id === id) || null;
  }
  return kits.find(k => k.id === spec) || null;
}

// Canon 0.14 (Carbono): TEC es el STAT principal. El Celestial recibe TEC en
// su atributo y el PJ recibe TEC en 1 stat de elección (statSecundaria).
// Los atributos pasados explícitamente por cfg.atrs nunca se pisan.
function aplicarStatsTECCarbon(u, atrsExplicitos) {
  if (!u || !u.pj || !u.pj.atrs) return u;
  const a = u.pj.atrs;
  const tec = a.TEC;
  if (tec == null) return u;
  const exp = atrsExplicitos || u.pj._atrsExplicitos || {};
  const cel = u.pj.celestial;
  if (cel && a[cel] != null && exp[cel] == null) a[cel] = tec;
  let sec = u.pj.statSecundaria;
  if (!sec) {
    if (cel !== "AGI") {
      sec = "AGI";
    } else {
      const arma = armaDePJ(u.pj);
      const desarmado = !!(arma && (arma.id === "desarmado" || arma.esDesarmado));
      sec = desarmado ? "FUE" : "CON";
    }
  }
  if (sec && a[sec] != null && exp[sec] == null) a[sec] = tec;
  return u;
}

function crearPJCarbon(cfg, reglas) {
  cfg = cfg || {};
  reglas = reglas || reglasCarbon();
  const base = Object.assign({}, cfg);
  // Kit de equipo: fija arma/armadura/escudo salvo override explícito del cfg.
  const kitEquipo = resolverKitEquipoCarbon(cfg.kitEquipo || (reglas && reglas.kitEquipo), cfg.clase);
  if (kitEquipo) {
    if (cfg.armaId == null) base.armaId = kitEquipo.armaId;
    if (cfg.armaduraId == null) base.armaduraId = kitEquipo.armaduraId;
    if (cfg.escudoId == null) base.escudoId = kitEquipo.escudoId || "sin_escudo";
    base.kitEquipo = kitEquipo.id;
  }
  base.armaId = base.armaId || ARMA_CARBON.id;
  base.armaduraId = base.armaduraId || "blindaje_10";
  base.escudoId = base.escudoId || "sin_escudo";
  // Wave 2: equipo libre por Carga. Sustituye arma/armadura/escudo salvo que
  // el cfg traiga overrides explicitos.
  const equipoLibre = cfg.equipoLibre || null;
  if (equipoLibre) {
    if (cfg.armaId == null && equipoLibre.arma) {
      base.armaLibre = construirArmaLibreCarbon(equipoLibre.arma);
      base.armaId = base.armaLibre.id;
    }
    if (cfg.armaduraId == null && equipoLibre.armaduraPeso != null) {
      base.armaduraLibre = crearArmaduraLibreCarbon(equipoLibre.armaduraPeso);
      base.armaduraId = base.armaduraLibre.id;
    }
    if (cfg.escudoId == null && equipoLibre.escudoPeso != null) {
      base.escudoLibre = crearEscudoLibreCarbon(equipoLibre.escudoPeso);
      base.escudoId = base.escudoLibre.id;
    }
  }
  if (base.anima == null) base.anima = 0;
  // Progresi\u00f3n 1-12: reglas.habilidadesAnima ("ml"/"random"/array) resuelve
  // la lista comprada si el cfg no la trae expl\u00edcita.
  const specAnima = cfg.habilidadesAnima != null ? cfg.habilidadesAnima
    : (reglas && reglas.habilidadesAnima);
  if (typeof specAnima === "string" || (cfg.habilidadesAnima == null && Array.isArray(specAnima))) {
    const cidCfg = typeof base.clase === "string" ? base.clase : (base.clase && base.clase.id);
    const claseCfg = (typeof CLASES !== "undefined" && Array.isArray(CLASES))
      ? CLASES.find(c => c.id === cidCfg) : (typeof base.clase === "object" ? base.clase : null);
    if (claseCfg) {
      base.habilidadesAnima = resolverHabilidadesAnimaCarbon(claseCfg, base.anima, specAnima);
    }
  }
  const animaN = Math.max(0, Math.floor(Number(base.anima) || 0));
  const tecAZ = tecDeAZCarbon(Math.max(1, animaN));
  const atrsExp = cfg.atrs || {};
  const usaPresupuesto = Object.keys(atrsExp).length === 0;
  const claseIdCfg = typeof base.clase === "string" ? base.clase : (base.clase && base.clase.id);
  base.atrs = usaPresupuesto
    ? atributosPorClaseCarbon(claseIdCfg, animaN, tecAZ, cfg)
    : Object.assign({
      FUE: 3, TEC: tecAZ, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3,
    }, atrsExp);
  // Spec usuario: POD no es atributo. Se ignora cualquier POD entrante y se
  // deriva de �?nima (`pj.poder = pj.anima`).
  delete base.atrs.POD;
  base.poder = undefined;
  // `crearPJ` resuelve el build de ánima si existe; si no, deja
  // `habilidadesAnima = null`, que desbloquea todo lo que pase el gate.
  const pj = crearPJ(base);
  if (base.kitEquipo) pj.kitEquipo = base.kitEquipo;
  if (cfg.arquetipoRC) pj.arquetipoRC = cfg.arquetipoRC;
  if (pj.atrs) delete pj.atrs.POD;
  pj.poder = podDeAnima(pj);
  pj.tamano = cfg.tamano || cfg.tamano || "mediano";
  pj.nivel = animaN + 1;
  pj.ptsAtributos = 27 + animaN;
  pj.statCelestial = pj.statCelestial || statCelestialDeCarbon(pj.claseId) || pj.celestial;
  pj.especialidades = Array.isArray(cfg.especialidades) ? cfg.especialidades.slice() : [];
  const u = crearUnidad(pj, reglas);
  // Canon 0.14 (legacy explicito): TEC en el Celestial + 1 stat de eleccion.
  // Con presupuesto automatico los atributos ya son autoritativos (Wave 1).
  if (!usaPresupuesto) {
    if (atrsExp.MEN == null && tienePiezaMenEnTECCarbon(u)) u.pj.atrs.MEN = u.pj.atrs.TEC;
  }
  u.pj._atrsExplicitos = Object.assign({}, atrsExp);
  u.pj.statSecundaria = cfg.statSecundaria || cfg.atrSecundario || null;
  if (!usaPresupuesto) aplicarStatsTECCarbon(u, atrsExp);
  // Carga (Wave 1): se calcula DESPUES de atributos y statCelestial.
  u.pj.carga = cargaMaximaCarbon(u.pj);
  u.d.carga = u.pj.carga;
  if (equipoLibre) {
    const pesoEq = pesoTotalEquipoLibre(equipoLibre);
    // Con presupuesto automatico, la FUE minima se autoajusta hasta poder
    // cargar el equipo. Con atributos explicitos se respeta y se marca el
    // exceso (ML decide con esEquipoLegalCarga).
    if (usaPresupuesto) {
      // Red de seguridad: atributosPorClaseCarbon ya reserva la FUE minima de
      // cfg.equipoLibre. Si aun faltase, se transfiere 1 pt desde otro atributo
      // (>3, nunca el celestial) para conservar sum(7 attrs) = 27 + anima.
      let guard = 0;
      const celAuto = u.pj.statCelestial || statCelestialDeCarbon(u.pj.claseId) || "FUE";
      while (pesoEq > cargaMaximaCarbon(u.pj) && guard++ < 40) {
        let donante = null, donorVal = 3;
        for (const a of ["MEN", "CAR", "AGI", "VOL", "CON"]) {
          if (a === celAuto) continue;
          const v = Number(u.pj.atrs[a]) || 0;
          if (v > donorVal) { donorVal = v; donante = a; }
        }
        if (donante) {
          u.pj.atrs.FUE = (u.pj.atrs.FUE || 0) + 1;
          u.pj.atrs[donante] = donorVal - 1;
        } else {
          // Red de seguridad historica: equipos fisicamente imposibles dentro
          // del presupuesto (p. ej. Carga 12 con Guardian a Anima 0) siguen
          // autoajustando FUE para no sobrecargar. Los genomas free-form se
          // enmascaran a maxCargaA1, por lo que nunca llegan a este caso.
          u.pj.atrs.FUE = (u.pj.atrs.FUE || 0) + 1;
        }
      }
      u.pj.carga = cargaMaximaCarbon(u.pj);
      u.d.carga = u.pj.carga;
    }
    const rsArmadura = ARMADURAS_PESO_CARBON[Number(equipoLibre.armaduraPeso)] || 0;
    if (rsArmadura > 0 && u.d && u.d.rsSplit) {
      // Armadura reparte su pool de RS entre los 9 tipos igual que la RS del Anima
      // (1:1 fisicos, x2 no fisicos).
      const splitArm = repartirRSCarbon(rsArmadura, {
        estrategia: (reglas && reglas.rsEstrategiaCarbon) || "proporcional_2_1",
        capTipo: 999,
      });
      TIPOS_DANO_LISTA.forEach(t => { u.d.rsSplit[t] = (Number(u.d.rsSplit[t]) || 0) + (splitArm[t] || 0); });
      u.d.rsTotal = TIPOS_DANO_LISTA.reduce((s, t) => s + (u.d.rsSplit[t] || 0), 0);
      if (u.d.rsPerfilTotal != null) u.d.rsPerfilTotal = u.d.rsTotal;
    }
    u.pj.pesoEquipoLibre = pesoEq;
    u.pj.equipoSobrecarga = pesoEq > u.pj.carga;
  }
  if (cfg.vuelo) {
    u.est.vuelo = true;
    u.est.enTerrenoDificil = false;
  }
  return u;
}

// Regla vigente (2026-11-26): cada combatiente usa la TEC de su AZ correspondiente
// en la tabla AZ 0.14 (NO se iguala TEC del PJ al enemigo ni viceversa).
// Se conserva el nombre `igualarTECDueloCarbon` por compatibilidad de API y contratos.
function igualarTECDueloCarbon(uA, uB) {
  if (!uA || !uB || !uA.pj || !uB.pj) return;
  aplicarTECAZCarbon(uA);
  aplicarTECAZCarbon(uB);
}

// Fix 13: RS del jugador repartida de forma equitativa entre los 9 tipos.
// Se conserva EXACTAMENTE el pool declarado (sin +10 por tipo, que inflaba la
// suma en ~90). No toca a los enemigos AZ.
function uniformarRSJugadorCarbon(u) {
  if (!u || !u.pj || u.pj.enemigo || !u.d || !u.d.rsSplit) return;
  const valores = TIPOS_DANO_LISTA.map(t => Number(u.d.rsSplit[t]) || 0);
  const sumaSplit = valores.reduce((s, v) => s + v, 0);
  // Si ya fue repartida con el sistema Carbono (físicos 1:1 / no físicos ×2 / tope 40),
  // se respeta el split sin aplastarlo con 1/9 uniforme.
  if (u.d.rsSplitCarbon && sumaSplit > 0) {
    u.d.rsTotal = sumaSplit;
    if (u.d.rsPerfilTotal != null) u.d.rsPerfilTotal = u.d.rsTotal;
    return;
  }
  const pool = sumaSplit > 0 ? sumaSplit : (Number(u.d.rsTotal) || 0);
  // Fallback Carbono: reparto uniforme en bloques de 10. Nunca divide entre 9
  // con restos (eso producia 11/12 y rompia la regla de decenas discretas).
  const bloques = Math.max(0, Math.round(pool / 10));
  const split = {};
  TIPOS_DANO_LISTA.forEach(t => { split[t] = 0; });
  for (let i = 0; i < bloques; i++) {
    split[TIPOS_DANO_LISTA[i % TIPOS_DANO_LISTA.length]] += 10;
  }
  u.d.rsSplit = split;
  u.d.rsTotal = TIPOS_DANO_LISTA.reduce((s, t) => s + (split[t] || 0), 0);
  if (u.d.rsPerfilTotal != null) u.d.rsPerfilTotal = u.d.rsTotal;
}

function dueloCarbon(cfgA, cfgB, reglas, seed) {
  if (seed != null) semilla(seed);
  const r = reglas || reglasCarbon();
  const uA = (cfgA && (cfgA.enemigo || cfgA.az != null))
    ? crearUnidad(crearEnemigo(cfgA), r)
    : crearPJCarbon(cfgA, r);
  const uB = (cfgB && (cfgB.enemigo || cfgB.az != null))
    ? crearUnidad(crearEnemigo(cfgB), r)
    : crearPJCarbon(cfgB, r);
  // Fix 1 + Fix 4: pools igualados y RS uniforme de jugador. Se aplica aquí,
  // en el orquestador de duelo, para no alterar la creación pura de PJ que
  // usan los tests y las suites legacy.
  igualarTECDueloCarbon(uA, uB);
  uniformarRSJugadorCarbon(uA);
  uniformarRSJugadorCarbon(uB);
  uA.est.aliados = 0;
  uB.est.aliados = 0;
  const res = duelo(uA, uB, r);
  return {
    ganador: res.ganador, empate: res.empate, limite: res.limite,
    ciclo: res.ciclo, log: res.log, a: uA.est, b: uB.est, uA, uB,
  };
}

// Round-robin de las 9 clases Carbono para cada ánima solicitada.
function simular9Clases(opts) {
  opts = opts || {};
  const CLASES_9 = ["cazador", "destructor", "guardian", "cronomante",
    "futurista", "chaman", "segador", "aberrante", "velocista"];
  const animas = (opts.animas || [0, 4, 9]).slice();
  const seedsPerPair = opts.seedsPerPair || 2;
  const seedBase = opts.seed || 20261113;
  const reglas = opts.reglas || reglasCarbon();
  const animasOut = {};

  for (const anima of animas) {
    const clases = {};
    CLASES_9.forEach(cl => {
      clases[cl] = {
        partidas: 0, victorias: 0, derrotas: 0, empates: 0, limite: 0,
        ciclos: 0, winrate: 0, habilidadesUsadas: 0, danoInfligido: 0, danoMedio: 0,
      };
    });
    let combates = 0;
    for (const a of CLASES_9) {
      for (const b of CLASES_9) {
        if (a === b) continue;
        for (let s = 0; s < seedsPerPair; s++) {
          // Multiplicadores primos distintos para evitar colisiones cuando
          // seedsPerPair > 10 (el par + índice + semilla es único).
          const seed = seedBase + (anima * 1000003) + (CLASES_9.indexOf(a) * 10007)
            + (CLASES_9.indexOf(b) * 997) + s;
          const res = dueloCarbon(
            { clase: a, anima, nombre: "A:" + a + "@" + anima },
            { clase: b, anima, nombre: "B:" + b + "@" + anima },
            reglas, seed
          );
          combates++;
          clases[a].partidas++;
          clases[b].partidas++;
          clases[a].ciclos += res.ciclo;
          clases[b].ciclos += res.ciclo;
          clases[a].habilidadesUsadas += (res.uA.est.stats.habilidadesUsadas || 0);
          clases[b].habilidadesUsadas += (res.uB.est.stats.habilidadesUsadas || 0);
          clases[a].danoInfligido += (res.uA.est.stats.danoInfligido || 0);
          clases[b].danoInfligido += (res.uB.est.stats.danoInfligido || 0);
          if (res.ganador && res.ganador === res.uA) {
            clases[a].victorias++; clases[b].derrotas++;
          } else if (res.ganador && res.ganador === res.uB) {
            clases[b].victorias++; clases[a].derrotas++;
          } else if (res.limite) {
            clases[a].limite++; clases[b].limite++;
          } else {
            clases[a].empates++; clases[b].empates++;
          }
        }
      }
    }
    const total = { partidas: 0, victorias: 0, derrotas: 0, empates: 0, limite: 0 };
    Object.keys(clases).forEach(cl => {
      const c = clases[cl];
      c.ciclos = c.partidas ? c.ciclos / c.partidas : 0;
      c.winrate = c.partidas ? c.victorias / c.partidas : 0;
      c.habilidadesUsadas = c.partidas ? c.habilidadesUsadas / c.partidas : 0;
      c.danoMedio = c.partidas ? c.danoInfligido / c.partidas : 0;
      total.partidas += c.partidas;
      total.victorias += c.victorias;
      total.derrotas += c.derrotas;
      total.empates += c.empates;
      total.limite += c.limite;
    });
    total.combates = combates;
    animasOut[anima] = { clases, total, combates };
  }

  const resumen = {
    animas, seedsPerPair, seedBase,
    total: { partidas: 0, combates: 0, victorias: 0, derrotas: 0, empates: 0, limite: 0 },
  };
  Object.keys(animasOut).forEach(a => {
    const t = animasOut[a].total;
    resumen.total.partidas += t.partidas;
    resumen.total.combates += animasOut[a].combates;
    resumen.total.victorias += t.victorias;
    resumen.total.derrotas += t.derrotas;
    resumen.total.empates += t.empates;
    resumen.total.limite += t.limite;
  });
  return { animas: animasOut, resumen };
}

function autoBatalla(cfgPj, cfgEnemigo, reglas, n, seed) {
  const acc = {
    n, victorias: 0, derrotas: 0, empates: 0, limite: 0,
    ciclos: 0, psRestantePct: 0, danoInfligido: 0, danoRecibido: 0,
    rcGastado: 0, agGastado: 0, exposiciones: 0, eeAplicados: 0, criticos: 0, defendido: 0,
    rebotes: 0, sobrecargas: 0, aturdidos: 0, fulguraciones: 0, pararrayos: 0,
    descargas: 0, cargasGanadas: 0, agRecuperado: 0,
  };
  for (let i = 0; i < n; i++) {
    semilla((seed || 1) + i * 7919);
    const pj = crearPJ(cfgPj);
    const em = crearEnemigo(cfgEnemigo);
    const uA = crearUnidad(pj, reglas);
    const uB = crearUnidad(em, reglas);
    const r = duelo(uA, uB, reglas);
    if (r.ganador === uA) acc.victorias++;
    else if (r.ganador === uB) acc.derrotas++;
    else if (r.limite) acc.limite++;
    else acc.empates++;
    acc.ciclos += r.ciclo;
    acc.psRestantePct += uA.est.ps / uA.d.psMax * 100;
    acc.danoInfligido += uA.est.stats.danoInfligido;
    acc.danoRecibido += uA.est.stats.danoRecibido;
    acc.rcGastado += uA.est.stats.rcGastado;
    acc.agGastado += uA.est.stats.agGastado;
    acc.exposiciones += uA.est.stats.exposiciones;
    acc.eeAplicados += uA.est.stats.eeAplicados;
    acc.criticos += uA.est.stats.criticos;
    acc.defendido += uA.est.stats.defendido;
    acc.rebotes += uA.est.stats.rebotes;
    acc.sobrecargas += uA.est.stats.sobrecargas;
    acc.aturdidos += uA.est.stats.aturdidos;
    acc.fulguraciones += uA.est.stats.fulguraciones;
    acc.pararrayos += uA.est.stats.pararrayos;
    acc.descargas += uA.est.stats.descargas;
    acc.cargasGanadas += uA.est.stats.cargasGanadas;
    acc.agRecuperado += uA.est.stats.agRecuperado;
  }
  for (const k of ["ciclos", "psRestantePct", "danoInfligido", "danoRecibido", "rcGastado", "agGastado", "exposiciones", "eeAplicados", "criticos", "defendido",
    "rebotes", "sobrecargas", "aturdidos", "fulguraciones", "pararrayos", "descargas", "cargasGanadas", "agRecuperado"]) acc[k] = acc[k] / n;
  return acc;
}

function monteCarlo(cfgPj, cfgEnemigo, opts, reglas, n, seed) {
  const res = {
    n, defendido: 0, impactos: 0, fallos: 0, basico: 0, agravado: 0, critico: 0,
    danoTotal: 0, danoAG: 0, danoPS: 0, muertes: 0, exposiciones: 0, hist: [], logs: null,
  };
  for (let i = 0; i < n; i++) {
    semilla((seed || 1) + i * 104729);
    const pj = crearPJ(cfgPj);
    const em = crearEnemigo(cfgEnemigo);
    const uA = crearUnidad(pj, reglas);
    const uB = crearUnidad(em, reglas);
    const r = resolverAtaque(uA, uB, Object.assign({ defensa: "auto" }, opts), reglas, "MC");
    if (i === 0) res.logs = r.log;
    if (r.defendido) res.defendido++;
    else if (!r.dano) res.fallos++;
    else {
      res.impactos++;
      res[r.tier]++;
      res.danoTotal += r.dano.trasDefensas;
      res.danoAG += r.dano.aAG;
      res.danoPS += r.dano.aPS;
      const bi = Math.floor(r.dano.trasDefensas / 20);
      res.hist[bi] = (res.hist[bi] || 0) + 1;
      if (r.dano.caido || r.dano.muerto) res.muertes++;
      if (r.dano.exposicion) res.exposiciones++;
    }
  }
  res.pctDefendido = res.defendido / n * 100;
  res.pctFallos = res.fallos / n * 100;
  res.pctBasico = res.basico / n * 100;
  res.pctAgravado = res.agravado / n * 100;
  res.pctCritico = res.critico / n * 100;
  res.danoMedio = res.danoTotal / n;
  res.danoMedioImpacto = res.impactos ? res.danoTotal / res.impactos : 0;
  return res;
}

function resumenReglas(reglas) {
  return {
    modoRC: reglas.rcModo === "propuesta" ? `Propuesta: Máx ${reglas.rcMaxBase} + ${reglas.rcMaxPorPt}/RC-pt, renta ${reglas.rcRentaBase}→5 por Ánima` : (reglas.catalizacion ? "Legacy + catalización" : "Legacy estático"),
    escala: `daño ${reglas.valBasico}/${reglas.valAgravado}/${reglas.valCritico}`,
    umbrales: `Básico ≥${reglas.exitosBasico}; Agravado ≥${reglas.exitosAgravado}; Crítico ≥${reglas.exitosCritico}; espalda: crítico ≥${reglas.exitosCriticoEspalda}`,
    distancia: `−1 éxito por cada ${reglas.distanciaTilesPorExito} casillas`,
    ee: `EE a ${reglas.eeUmbral} ptos (${reglas.eePorTier.basico}/${reglas.eePorTier.agravado}/${reglas.eePorTier.critico} por tier)`,
    moribundo: `Umbral ${reglas.umbralVidaPorCON}×CON + ${reglas.umbralVidaPorPoder}×Poder`,
  };
}

// ── Fase 2 · Fachada de contratos RT_CARBON ──────────────────────────────
// Indirección pura: los cuerpos siguen en este archivo (misma semántica y
// mismo RNG). El registro solo da ids estables 001-163 por ola y permite
// despachar por `col0(id, ...args)`. Si falta core/rt_carbon.js el motor
// funciona igual: el registro es aditivo, nunca requisito de juego.
const RESOLVER_CONTRATOS_CARBON = {
  // Ola 1 · contratos 001-028
  clamp, escalon, podDeAnima, cargaMaximaCarbon, capacidadCargaCarbon,
  cargaMaxCarbon, cargaMaxima, capacidadCarga, poolASCarbon, poolAS,
  esAccionASCarbon, tieneBarrido, statsFromPts, statsAnimaCarbon, CLASES_PTS_ANIMA_CARBON, ANIMA_STATS_CONFIG, resolverInversionAnima, ecsDe, repartirUniforme,
  tirar, sumarRS, azEfectivo, blindajePorAZ, normalizarEE, nombreEE,
  tieneEE, aplicarEE, normalizarTipoDanoCarbon, firmaAplicable, claseEEde,
  tipoDePoder, potEEPara,
  // Ola 2 · unidad 029-064
  cargaCarbon, bonusAlcanceCACTamano, costeAACarbon, armaDePJ,
  crearRejillaCarbon, terrenoEnCarbon, costeCasillaCarbon,
  esCoberturaCarbon, casillaOcupadaCarbon, distanciaCasillasCarbon,
  alcanceArmaCarbon, pasoAlcanceArmaCarbon, movimientoBaseCarbon,
  sprintCarbon, sprint, accionCargaCarbon, orientarHaciaCarbon,
  giroTrasReaccionCarbon, zonaDesdePosCarbon, zonaAtaqueCarbon,
  moverUnidadCarbon, retirarseCarbon, elegirAproximacionCarbon,
  faseMovimientoCarbon, colocarUnidadesCarbon, opcionesAtaqueCarbon,
  hookConocidoDe, hookConocidoCfgDe, statTECDe, tienePiezaMenEnTECCarbon, esModoAnima, gateAnima,
  habilidadDesbloqueada, derivadosPorAnima, derivados, valoresArma,
  valoresEnemigo,
  // Ola 3 · iniciativa 065-067
  iniciativa, pagarPoder, maxAATurnoDe,
  // Ola 4 · targeting 068-092
  fusionarDist, rerollVentaja, rerollDesventaja, distPool, probUmbrales,
  probRCReaccion, probAtaqueReal, danoMedioEnemigo, objetivoAtaqueDe,
  opcionesDefensa, elegirDefensa, defensaForzada, objetivosArea,
  objetivosZonal, esAreaHabilidad, esZonalHabilidad, zonalCarbon,
  puedeAtaqueZonalCarbon, ejecutarAtaqueZonalCAC,
  ataqueOportunidadCarbon, elegirAtaqueUtilidad, elegirUtilidadCarbon,
  slotsPiezaDe, puedeUsarPieza, esInvocacionFamiliar, familiarUnidad,
  rentabilidadFamiliar,
  // Ola 5 · efectos 093-117
  danoDirecto, reaccionDescarga, reaccionPararrayos, reaccionesEstado,
  reaccionRebote, triggerTieneEfecto, ejecutarTrigger, dispararTrigger,
  gastarRC, ganarCarga, acumularRCPorDano, cobrarRCPorDano, reservaRC, arquetipoRCDe, acumularRCVanguardia, sintonizarEspecialista,
    puedeGastarRC, defensaStatPlusDe, perfilDeHabilidad,
    esStatCelestial, atributosPorClaseCarbon, repartirAtrsEnemigoCarbon,
    STAT_CELESTIAL_CARBON,
  perfilHabilidadEfectivo, habilidadesConocidas, habilidadesPorTrigger,
  statDeTrigger, valorPerfilNeto, tieneEfectoBuffOUtilidad,
  registrarCuracionRecibida, curarPS, curarAG,
  // Ola 6 · daño 118-137
  aplicarDano, valorAtaquePlano, valorAtaqueHabilidad, valorAtaqueNormal,
  unidadVuelaCarbon, choqueFUE, agarreCarbon, escaparAgarreCarbon,
  retrocederCarbon, lanzamientoCarbon, reciboCarbon, recibirCargaCarbon,
  agarrarCarbon, forcejeoCarbon, resistirCarbon, rebatirCarbon,
  lanzarCarbon, recibirCarbon, choqueCarbon, ataqueNormalGenerico,
  // Ola 7 · batalla 138-163
  crearEstado, familiarListo, sincronizarFamiliar, crearUnidad, crearPJ,
  crearEnemigo, crearEnemigoMixto, inicioTurno, turnoCarbonAcciones,
  turnoHabilidades, turnoTormenta, turnoIA, duelo, reglasCarbon,
  crearPJCarbon, igualarTECDueloCarbon, uniformarRSJugadorCarbon,
  dueloCarbon, simular9Clases, autoBatalla, monteCarlo, resumenReglas,
  pagarAccionHabilidad, esAtaqueArmaCanonico, ataqueHabilidadTormenta,
  usarFormaTormenta,
};

const MANIFIESTOS_CARBON = [];
let INFORME_CONTRATOS_CARBON = { registrados: 0, errores: [] };
if (CORE_CARBON.rt) {
  for (const ola of ["contratos", "unidad", "iniciativa", "targeting", "efectos", "dano", "batalla"]) {
    const m = cargarModuloCoreCarbon("core/" + ola + ".js");
    if (m && m.CONTRATOS) MANIFIESTOS_CARBON.push(m);
  }
  INFORME_CONTRATOS_CARBON = CORE_CARBON.rt.instalar(RESOLVER_CONTRATOS_CARBON, MANIFIESTOS_CARBON);
  CORE_CARBON.rt.RT_CARBON.meta.motor = "motor_carbon.js";
  CORE_CARBON.rt.RT_CARBON.meta.olas = MANIFIESTOS_CARBON.map((m) => m.NOMBRE);
}
const RT_CARBON = CORE_CARBON.rt ? CORE_CARBON.rt.RT_CARBON : { contratos: Object.create(null), total: 163 };

function col0(id, ...args) {
  if (!CORE_CARBON.rt) throw new Error("col0: core/rt_carbon.js no está cargado");
  return CORE_CARBON.rt.invocar(id, ...args);
}

// ── Export CommonJS opcional (Node/require). En navegador y vm no interfiere.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ARMA_CARBON,
    TRIGGERS_VALIDOS_CARBON,
    armaDePJ,
    reglasCarbon,
    crearPJCarbon,
    dueloCarbon,
    simular9Clases,
    semilla,
    rng: () => RNG(),
    d6,
    mulberry32,
    pct,
    media,
    clonar,
    firmaArchivo,
    motorUtil: MOTOR_UTIL,
    tirar,
    statsFromPts,
    statsAnimaCarbon,
    CLASES_PTS_ANIMA_CARBON,
    ANIMA_STATS_CONFIG,
    ANIMA_POR_PUNTO_30_15,
    ANIMA_POR_PUNTO_30_20,
    ANIMA_POR_PUNTO_40_20,
    TABLA_DESARMADO_CARBON,
    danoDesarmadoPorStatCarbon,
    aplicarStatsTECCarbon,
    KITS_EQUIPO_CARBON,
    resolverKitEquipoCarbon,
    // Wave 2: equipo libre, targeting por PS y variantes de enemigo.
    ARMADURAS_PESO_CARBON,
    ESCUDOS_PESO_CARBON,
    GRADOS_ARMA_PESO_CARBON,
    TIPOS_ARMA_CARBON,
    VARIANTES_ENEMIGO_CARBON,
    PERFILES_RS_ENEMIGO_CARBON,
    construirArmaLibreCarbon,
    aplicarEquipoLibreCarbon,
    crearArmaduraLibreCarbon,
    crearEscudoLibreCarbon,
    pesoTotalEquipoLibre,
    esEquipoLegalCarga,
    escudoDePJ,
    desventajasTargettingCarbon,
    interceptaProtegerAliadoCarbon,
    aplicarVarianteEnemigoCarbon,
    aplicarPerfilRSEnemigoCarbon,
    aplicarDescansoCortoCarbon,
    resolverInversionAnima,
    derivados,
    valoresArma,
    valoresEnemigo,
    danoMedioEnemigo,
    probUmbrales,
    crearEstado,
    crearUnidad,
    crearPJ,
    crearEnemigo,
    crearEnemigoMixto,
    azEfectivo,
    blindajePorAZ,
    normalizarEE,
    nombreEE,
    tieneEE,
    EE_EXTRA_CARBON,
    aplicarPrision,
    resolverPrisionAlInicioTurno,
    tieneRetaguardiaSobre,
    establecerRetaguardia,
    limpiarRetaguardiaDe,
    intentarFlanqueoAS,
    flanqueoAseguradoAP,
    debeFlanquearAntesDeAtacar,
    probFlanqueoDe,
    resolverMovimientoForzado,
    aplicarEE,
    aplicarDano,
    resolverAtaque,
    resolverAtaqueArea,
    resolverZonalCarbon,
    zonalCarbon,
    puedeAtaqueZonalCarbon,
    ejecutarAtaqueZonalCAC,
    objetivosArea,
    porcentajeArea,
    areaSpecHabilidad,
    familiarUnidad,
    rentabilidadFamiliar,
    statTECDe,
    tienePiezaMenEnTECCarbon,
    slotsPiezaDe,
    puedeUsarPieza,
    costeCambioPiezaDe,
    consumirPieza,
    tieneCambioGratisPieza,
    piezasPorCambioDe,
    iniciativa,
    iniciativaEfectivaDe,
    reducirIniciativa,
    movimientoBaseCarbon,
    puedeMoverTacticoCarbon,
    ejecutarMovimientoTacticoCarbon,
    objetivoAtaqueDe,
    inicioTurno,
    finTurno,
    turnoHabilidades,
    turnoIA,
    duelo,
    autoBatalla,
    monteCarlo,
    resumenReglas,
    pagarAccionHabilidad,
    esAreaHabilidad,
    tieneEfectoBuffOUtilidad,
    pasivaSimDe,
    ejecutarAtaquesPresenciasCarbon,
    maxPresenciasDe,
    costeAnimaHabilidad,
    esRepetibleHabilidad,
    catAnimaEfectiva,
    contarCopiasHabilidadAnima,
    validarBuildHabilidadesAnima,
    resolverHabilidadesAnimaCarbon,
    aplicarEfectosDeclarativos,
    usarUtilidadHabilidad,
    ejecutarAtaqueHabilidad,
    ejecutarTrigger,
    dispararTrigger,
    habilidadesConocidas,
    usarBuff,
    elegirUtilidadCarbon,
    turnoCarbonAcciones,
    tecDeAZCarbon,
    aplicarTECAZCarbon,
    igualarTECDueloCarbon,
    uniformarRSJugadorCarbon,
    AZ20_CARBON,
    perfilDanoAZCarbon,
    DANO_USUAL_MAX_CARBON,
    repartirRSCarbon,
    vidaEfectivaTargetCarbon,
    bajaPrioridadTargetDe,
    ordenarPrioridadImpactoCarbon,
    pesoActualUnidadCarbon,
    RS_CAP_TIPO_CARBON,
    TIPOS_FISICOS_CARBON,
    TIPOS_NO_FISICOS_CARBON,
    RT_CARBON,
    col0,
    RESOLVER_CONTRATOS_CARBON,
    MANIFIESTOS_CARBON,
    INFORME_CONTRATOS_CARBON,
    // Fase 3 · grupo (grupo/equipo.js · grupo/batallaGrupo.js).
    grupoEquipo: GRUPO_EQUIPO,
    grupoBatalla: GRUPO_BATALLA,
    crearEquipoPJ: GRUPO_EQUIPO.crearEquipoPJ,
    fichaPJ: GRUPO_EQUIPO.fichaPJ,
    fichaAZ: GRUPO_EQUIPO.fichaAZ,
    batallaGrupo: GRUPO_BATALLA.batallaGrupo,
    iniciativaGrupo: GRUPO_BATALLA.iniciativaGrupo,
    agregadoFocus: GRUPO_BATALLA.agregadoFocus,
  };
}

// Wave A: exponer tambien en el global para contextos vm/script.
if (typeof globalThis !== "undefined") {
  globalThis.PERFILES_RS_ENEMIGO_CARBON = PERFILES_RS_ENEMIGO_CARBON;
  globalThis.aplicarPerfilRSEnemigoCarbon = aplicarPerfilRSEnemigoCarbon;
  globalThis.aplicarDescansoCortoCarbon = aplicarDescansoCortoCarbon;
  globalThis.puedeAtaqueZonalCarbon = puedeAtaqueZonalCarbon;
  globalThis.ejecutarAtaqueZonalCAC = ejecutarAtaqueZonalCAC;
  globalThis.puedeMoverTacticoCarbon = puedeMoverTacticoCarbon;
  globalThis.ejecutarMovimientoTacticoCarbon = ejecutarMovimientoTacticoCarbon;
}
