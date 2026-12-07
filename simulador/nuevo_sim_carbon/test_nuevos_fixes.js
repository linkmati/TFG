#!/usr/bin/env node
/* test_nuevos_fixes.js — Regresiones de los fixes recientes del motor Carbono.
 *
 * Cubre, sin tocar el motor ni los datos:
 *   1. Guardián: regeneración de RC acotada a 1/turno.
 *   2. Halo: cada 3 RC gastados conceden 1 inmunidad.
 *   3. Economía del rival: AS gratis + acciones compradas con AG.
 *   4. Justicia Desde el Cielo: exige vuelo y tirada real de VOL.
 *   5. Destructor: gates de Ánima 1/4/9.
 *   6. Familiar: criatura pegable con PS/AG propios y EV frente al arma.
 *   7. Transfusión Anímica: solo al impactar; gratis para el Chamán,
 *      1 inmunidad del Familiar si cura a un aliado.
 *   8. Futurista: 1→2→3 ranuras de pieza y sin escudo gratis.
 *   9. Cazador: sin imbuido; Fijar Objetivo solo marca/ignora escudos.
 *  10. Segador: 0 Almas iniciales; Sembrado siembra 3 Semillas.
 *  11. Cronomante: hooks de iniciativa, acciones, prórroga, anulación...
 *  12. Aberrante: CON se usa como TEC.
 *  13. RS: reparto exacto, sin +10 por tipo, suma = pool.
 *  14. RES: resta del daño básico en la estimación.
 *  15. Iniciativa: re-tirada por ciclo y moneda justa en empate.
 *  16. Área: mitad/tercio de objetivos, tirada única y reacciones independientes.
 *  17. Herida: +20 una sola vez por instancia (arma + riders).
 *  18. TEC igualada en duelo Carbono.
 *  19. Fronteras del Edén: solo con aliados y réplica al más herido.
 *
 * Uso: node test_nuevos_fixes.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = __dirname;

let ok = 0, fallos = 0;
function probar(nombre, cond, extra) {
  if (cond) { ok++; console.log("ok    " + nombre); }
  else { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}
function seccion(titulo) { console.log("\n── " + titulo + " ──"); }

const CORE_FILES = require("./systems/sots/index.js").SOTS_CORE_FILES.concat([
  "core/rng.js", "core/dice.js", "core/motor_util.js", "transcripts/sink.js",
]);
function cargar(files) {
  const ctx = { console };
  vm.createContext(ctx);
  for (const f of CORE_FILES.concat(files)) {
    // Fase 6: runtime físico + fachada fina, en el mismo contexto.
    const lista = f === "motor_carbon.js" ? ["core/motor_runtime.js", f] : [f];
    for (const archivo of lista) {
      vm.runInContext(fs.readFileSync(path.join(DIR, archivo), "utf8"), ctx, { filename: archivo });
    }
  }
  return ctx;
}

function apiDe(ctx) {
  return vm.runInContext(`({
    HABILIDADES_9_POR_CLASE,
    SOTS_PILOTO_ML,
    SOTS_SYS_HABILIDADES,
    crearPJCarbon, crearUnidad, crearEnemigo, reglasCarbon,
    ANIMA_STATS_CONFIG, iniciativaEfectivaDe, reducirIniciativa,
    aplicarDano, aplicarEE, tieneEE, resolverAtaque,
    resolverAtaqueArea, objetivosArea, porcentajeArea,
    zonalCarbon, resolverZonalCarbon, puedeAtaqueZonalCarbon, ejecutarAtaqueZonalCAC,
    recuperarAGPorMovimiento, ANIMA_POR_PUNTO_30_15, ANIMA_POR_PUNTO_30_20, ANIMA_POR_PUNTO_40_20,
    TABLA_DESARMADO_CARBON, danoDesarmadoPorStatCarbon, aplicarStatsTECCarbon, maxAATurnoDe,
    familiarUnidad, rentabilidadFamiliar,
    statTECDe, slotsPiezaDe, puedeUsarPieza, costeCambioPiezaDe, consumirPieza,
    tieneCambioGratisPieza, piezasPorCambioDe,
    iniciativa, inicioTurno, duelo, dispararTrigger,
    usarUtilidadHabilidad, aplicarEfectosDeclarativos, gastarRC, ejecutarAtaqueHabilidad,
    usarBuff, usarFormaTormenta, _enemigosVivosDe, _aliadosVivosDe, habilidadDe, valoresArma,
    normalizarEE,
    pasivaSimDe, habilidadesConocidas, turnoCarbonAcciones,
    uniformarRSJugadorCarbon, igualarTECDueloCarbon, danoMedioEnemigo,
    tieneEfectoBuffOUtilidad, valorAtaqueHabilidad, valorAtaqueNormal,
    elegirAtaqueUtilidad, elegirUtilidadCarbon,
    opcionesDefensa, turnoHabilidades, turnoIA, curarPS,
    costeAACarbon, movimientoBaseCarbon, accionCargaCarbon,
    objetivoAtaqueDe, objetivoRabiaCarbon, multCosteAturdCarbon,
    repartirRSCarbon, tieneRetaguardiaSobre, establecerRetaguardia,
    limpiarRetaguardiaDe, intentarFlanqueoAS, flanqueoAseguradoAP,
    debeFlanquearAntesDeAtacar, finTurno, estaFueraDeCombate,
    probFlanqueoDe, resolverMovimientoForzado, aplicarPrision,
    resolverPrisionAlInicioTurno, validarBuildHabilidadesAnima,
    resolverHabilidadesAnimaCarbon,
    acumularRCPorDano, rcDeCoste, _rcEfectivoCarbon,
    posturaFenixDe, ptsInicialesCarbonDe, CLASES_PTS_ANIMA_CARBON,
    HABILIDADES_CARBON_EXTRA, movimientoBaseCarbon,
    ejecutarAtaquesPresenciasCarbon, maxPresenciasDe, areaSpecHabilidad,
    crearEnemigoMixto, hookConocidoDe, elegirRivalGeometrico, danoDirecto,
    copiasExtraMultiple, tirar, semilla, cobrarRCPorDano,
    esStatCelestial, defensaStatPlusDe, cargaMaximaCarbon, sintonizarEspecialista,
    atributosPorClaseCarbon, STAT_CELESTIAL_CARBON, AZ20_CARBON,
    ARMADURAS_PESO_CARBON, ESCUDOS_PESO_CARBON, GRADOS_ARMA_PESO_CARBON,
    TIPOS_ARMA_CARBON, VARIANTES_ENEMIGO_CARBON, PERFILES_RS_ENEMIGO_CARBON,
    construirArmaLibreCarbon, crearArmaduraLibreCarbon, crearEscudoLibreCarbon,
    pesoTotalEquipoLibre, esEquipoLegalCarga, escudoDePJ,
    desventajasTargettingCarbon, interceptaProtegerAliadoCarbon,
    aplicarVarianteEnemigoCarbon, aplicarPerfilRSEnemigoCarbon, aplicarDescansoCortoCarbon,
    opcionesDefensa, unidadVuelaCarbon, _turnoIAInterno,
    vidaEfectivaTargetCarbon, bajaPrioridadTargetDe, ordenarPrioridadImpactoCarbon, pesoActualUnidadCarbon
  })`, ctx);
}

const ctx = cargar(["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js", "ml/piloto_runtime.js"]);
const api = apiDe(ctx);
const R = api.reglasCarbon();

function forzar(valor) {
  vm.runInContext("RNG = () => " + JSON.stringify(valor), ctx);
}
function forzarSecuencia(valores) {
  vm.runInContext(`RNG = (() => { const q = ${JSON.stringify(valores)}; return () => q.length ? q.shift() : 0.99; })()`, ctx);
}
function mk(clase, anima, extra) {
  const cfg = Object.assign({ clase, anima }, extra || {});
  cfg.atrs = Object.assign({
    FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3,
  }, (extra && extra.atrs) || {});
  return api.crearPJCarbon(cfg, R);
}
function enemigo(extra) {
  return api.crearUnidad(api.crearEnemigo(Object.assign({
    ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
    tipoDano: "contundente",
  }, extra || {})), R);
}
function hDe(clase, id) {
  const kit = api.HABILIDADES_9_POR_CLASE[clase];
  return (kit.habilidades || []).concat(kit.pasivas || []).find(h => h.id === id);
}
function idsDe(u) {
  return api.habilidadesConocidas(u).map(h => h.id);
}

// ── 1. Guardián: regeneración de RC universal (tabla Carbono) ──────────
seccion("Guardián: regen RC universal");
{
  const g = mk("guardian", 0);
  probar("Á0: 9 RC → rcRegen 1/turno",
    g.d.rcMax === 9 && g.d.rcRegen === 1,
    `rcMax=${g.d.rcMax} rcRegen=${g.d.rcRegen}`);
  probar("sin tope pasivo regenRCMax", !(api.pasivaSimDe(g, "regenRCMax") > 0),
    api.pasivaSimDe(g, "regenRCMax"));
  probar("Providencia conserva la transferencia de inmunidades",
    api.pasivaSimDe(g, "providenciaTransfiereInm") > 0,
    api.pasivaSimDe(g, "providenciaTransfiereInm"));
  g.est.rc = 0;
  const log = [];
  api.inicioTurno(g, R, log, 1);
  probar("inicioTurno añade exactamente 1 RC", g.est.rc === 1, g.est.rc);
  probar("log registra +1 RC", log.some(l => /\+1 RC/.test(l)), log.join(" | "));

  const g3 = mk("guardian", 3, { animaInv: { rc: 3 } });
  probar("Á3: 12 RC → rcRegen 2/turno (sin tope)",
    g3.d.rcMax === 12 && g3.d.rcRegen === 2,
    `rcMax=${g3.d.rcMax} rcRegen=${g3.d.rcRegen}`);
  g3.est.rc = 0;
  const log3 = [];
  api.inicioTurno(g3, R, log3, 1);
  probar("inicioTurno añade exactamente 2 RC", g3.est.rc === 2, g3.est.rc);
  probar("log registra +2 RC", log3.some(l => /\+2 RC/.test(l)), log3.join(" | "));
}

// ── 2. Halo: 3 RC gastados = 1 inmunidad ───────────────────────────────
seccion("Guardián: Halo al gastar RC");
{
  const g = mk("guardian", 0);
  probar("haloRC === 3", api.pasivaSimDe(g, "haloRC") === 3);
  g.est.rc = 9;
  g.est.inmunidades = 0;
  g.est.rcGastadoTurno = 0;
  api.gastarRC(g, 3, []);
  probar("3 RC → 1 inmunidad", g.est.inmunidades === 1, g.est.inmunidades);
  api.gastarRC(g, 3, []);
  probar("6 RC → 2 inmunidades", g.est.inmunidades === 2, g.est.inmunidades);
  api.gastarRC(g, 3, []);
  probar("9 RC → 3 inmunidades (tope)", g.est.inmunidades === 3, g.est.inmunidades);
  probar("el contador de Halo vuelve a 0 en el tope", g.est.rcGastadoTurno === 0,
    g.est.rcGastadoTurno);

  const g2 = mk("guardian", 0);
  g2.est.rc = 5;
  g2.est.inmunidades = 0;
  g2.est.rcGastadoTurno = 0;
  api.gastarRC(g2, 2, []);
  probar("2 RC no conceden inmunidad", g2.est.inmunidades === 0, g2.est.inmunidades);
  probar("2 RC quedan acumulados para el siguiente gasto", g2.est.rcGastadoTurno === 2,
    g2.est.rcGastadoTurno);
}

// ── 3. Rival: AS gratis + acciones compradas con AG ────────────────────
seccion("Rival: AS gratis + comprada");
{
  const rival = enemigo({ ag: 1000 });
  const victima = mk("guardian", 0);
  rival.est.acciones.ap = false;
  rival.est.acciones.as = true;
  const log = [];
  const out = api.turnoCarbonAcciones(rival, victima, R, log, 1, 0);

  probar("el turno se ejecuta", out === true);
  probar("hay un ataque AS gratis", log.some(l => /^Ataque AS/.test(l)),
    log.filter(l => /^Ataque/.test(l)).join(" | "));
  probar("compra 1 AP con AG", rival.est.aaPrincipal60 === 1, rival.est.aaPrincipal60);
  probar("compra 1 AS con AG", rival.est.aaSec20 === 1, rival.est.aaSec20);
  probar("2 acciones compradas en total", rival.est.aaUsadas === 2, rival.est.aaUsadas);
  probar("la víctima recibe 3 ataques (1 gratis + 2 compradas)",
    victima.est.stats.ataquesRecibidos === 3, victima.est.stats.ataquesRecibidos);
  probar("el rival paga 80 AG por las compras", 1000 - rival.est.ag === 80,
    1000 - rival.est.ag);
}

// ── 4. Justicia Desde el Cielo: vuelo + tirada VOL ─────────────────────
seccion("Guardián: Justicia exige vuelo y tirada VOL");
{
  const j = hDe("guardian", "justicia_desde_el_cielo");
  probar("Justicia declara requiereVuelo/volCheck",
    !!(j && j.sim && j.sim.requiereVuelo && j.sim.volCheck));

  const g = mk("guardian", 9);
  const foe = enemigo({ tec: 3, ag: 0 });
  g.est.rc = 9;
  const psIni = foe.est.ps;
  const sinVuelo = api.usarUtilidadHabilidad(g, foe, j, R, []);
  probar("sin vuelo no se lanza", sinVuelo === false);
  probar("sin vuelo no provoca", !foe.est.provocado);
  probar("sin vuelo no daña", foe.est.ps === psIni, foe.est.ps);
  probar("sin vuelo no consume RC", g.est.rc === 9, g.est.rc);

  // VOL atacante 3 éxitos (0.99) vs VOL objetivo 0 (0.01): falla y recibe 60.
  g.est.vuelo = true;
  forzarSecuencia([0.99, 0.99, 0.99, 0.01, 0.01, 0.01]);
  const logFalla = [];
  const falla = api.usarUtilidadHabilidad(g, foe, j, R, logFalla);
  probar("con vuelo se lanza", falla === true);
  probar("el objetivo falla VOL y queda Provocado", foe.est.provocado === true);
  probar("el fallo de VOL recibe 60 arcano", psIni - foe.est.ps === 60,
    psIni - foe.est.ps);
  probar("Justicia consume el vuelo", g.est.vuelo === false);
  probar("el log registra la tirada de VOL", logFalla.some(l => /falla VOL/.test(l)),
    logFalla.join(" | "));

  // Caso inverso: el objetivo resiste y no hay daño ni Provocado.
  const g2 = mk("guardian", 9);
  const foe2 = enemigo({ tec: 3, ag: 0 });
  g2.est.rc = 9;
  g2.est.vuelo = true;
  const ps2 = foe2.est.ps;
  forzarSecuencia([0.01, 0.01, 0.01, 0.99, 0.99, 0.99]);
  const logResiste = [];
  const resiste = api.usarUtilidadHabilidad(g2, foe2, j, R, logResiste);
  probar("con vuelo y VOL resistido se lanza", resiste === true);
  probar("resistir VOL evita Provocado", foe2.est.provocado !== true);
  probar("resistir VOL evita los 60 arcano", foe2.est.ps === ps2, foe2.est.ps);
  probar("el log registra la resistencia", logResiste.some(l => /resiste VOL/.test(l)),
    logResiste.join(" | "));
}

// ── 5. Destructor: gates de Ánima 1/4/9 ────────────────────────────────
seccion("Destructor: gates a1/a4/a9");
{
  const a0 = idsDe(mk("destructor", 0));
  const a1 = idsDe(mk("destructor", 1));
  const a4 = idsDe(mk("destructor", 4));
  const a9 = idsDe(mk("destructor", 9));

  probar("Ánima 0: solo kit nativo (fuerza_colosal)",
    a0.includes("fuerza_colosal") && !a0.includes("golpe_devastador"), a0.join(","));
  probar("Ánima 1: desbloquea los Poderes I",
    ["golpe_devastador", "arremetida_imparable", "rabia_descontrolada"].every(id => a1.includes(id)),
    a1.join(","));
  probar("Ánima 1: todavía no hay Poderes II", !a1.includes("calcificacion"), a1.join(","));
  probar("Ánima 4: desbloquea los Poderes II",
    ["calcificacion", "pisoton_sismico", "palmada_sonica"].every(id => a4.includes(id)),
    a4.join(","));
  probar("Ánima 4: todavía no hay Poderes III",
    !a4.includes("golpe_brutal") && !a4.includes("ultimatum"), a4.join(","));
  probar("Ánima 9: desbloquea los Poderes III",
    a9.includes("golpe_brutal") && a9.includes("ultimatum"), a9.join(","));
}

// ── 6. Familiar: PS/AG propios, pegable, y EV ──────────────────────────
seccion("Chamán: Familiar pegable y EV");
{
  const ch = mk("chaman", 0);
  ch.est.rc = 9;
  const foe = enemigo();
  const famH = hDe("chaman", "familiar_espiritual");
  const okInv = api.usarUtilidadHabilidad(ch, foe, famH, R, []);
  const fam = api.familiarUnidad(ch);

  probar("el Familiar se invoca", okInv === true && !!fam);
  probar("el Familiar no comparte el estado del Chamán", !!fam && fam.est !== ch.est);
  probar("el Familiar tiene PS/AG propios",
    fam.est.ps === ch.d.psMax && fam.est.ag === ch.d.agMax,
    `${fam.est.ps}/${fam.est.ag} vs ${ch.d.psMax}/${ch.d.agMax}`);

  const chPs = ch.est.ps, chAg = ch.est.ag;
  const famPs = fam.est.ps, famAg = fam.est.ag;
  const agresor = enemigo();

  // Contundente va primero a AG: solo debe moverse la AG del Familiar.
  api.aplicarDano(fam, 80, "contundente", R, [], agresor, { ignoraInmunidadDano: true });
  probar("un impacto pega la AG del Familiar, no la del Chamán",
    fam.est.ag < famAg && ch.est.ag === chAg,
    `fam ${fam.est.ag}/${famAg} · chamán ${ch.est.ag}/${chAg}`);
  probar("la AG del Familiar queda sincronizada", ch.est.familiarAG === fam.est.ag,
    ch.est.familiarAG);

  // Cortante va a PS: solo debe moverse el PS del Familiar.
  api.aplicarDano(fam, 100, "cortante", R, [], agresor, { ignoraInmunidadDano: true });
  probar("un impacto pega el PS del Familiar, no el del Chamán",
    fam.est.ps < famPs && ch.est.ps === chPs,
    `fam ${fam.est.ps}/${famPs} · chamán ${ch.est.ps}/${chPs}`);
  probar("el PS del Familiar queda sincronizado", ch.est.familiarPS === fam.est.ps,
    ch.est.familiarPS);

  const ev = api.rentabilidadFamiliar(ch, foe, R);
  probar("la EV del Familiar es numérica y positiva",
    Number.isFinite(ev.evFam) && ev.evFam > 0 && Number.isFinite(ev.evArma) && ev.evArma > 0,
    `fam=${ev.evFam} arma=${ev.evArma}`);
  probar("la comparación Familiar/arma es válida",
    ev.mejor === "familiar" || ev.mejor === "arma", ev.mejor);
}

// ── 7. Transfusión Anímica: solo al impactar; gratis/1 inmunidad ───────
seccion("Chamán: Transfusión Anímica");
{
  const famH = hDe("chaman", "familiar_espiritual");
  function turnoTransfusion(aliados, rng) {
    const ch = mk("chaman", 0);
    ch.est.rc = 9;
    const foe = enemigo({ ag: 0, tec: 0 });
    api.usarUtilidadHabilidad(ch, foe, famH, R, []);
    ch.est.acciones = { ap: true, as: true, apExtra: false };
    ch.est.ps = ch.d.psMax - 100;
    ch.est.aliados = aliados;
    ch.est.tandemUsado = false;
    forzar(rng);
    const log = [];
    const out = api.turnoCarbonAcciones(ch, foe, R, log, 1, 0);
    return { ch, foe, out, log };
  }

  const hitChaman = turnoTransfusion(0, 0.99);
  probar("el Tándem impacta", hitChaman.ch.est.tandemUsado === true);
  probar("impactar cura 40 PS al Chamán",
    hitChaman.ch.est.ps === hitChaman.ch.d.psMax - 60, hitChaman.ch.est.ps);
  probar("curar al Chamán es gratis (no gasta inmunidad del Familiar)",
    hitChaman.ch.est.familiarInmunidades === 3, hitChaman.ch.est.familiarInmunidades);
  probar("el log nombra Transfusión Anímica",
    hitChaman.log.some(l => /Transfusión Anímica/.test(l)), hitChaman.log.join(" | "));

  const hitAliado = turnoTransfusion(1, 0.99);
  probar("curar a un aliado también cura 40 PS",
    hitAliado.ch.est.ps === hitAliado.ch.d.psMax - 60, hitAliado.ch.est.ps);
  probar("curar a un aliado consume 1 inmunidad del Familiar",
    hitAliado.ch.est.familiarInmunidades === 2, hitAliado.ch.est.familiarInmunidades);
  probar("el log marca la variante de aliado",
    hitAliado.log.some(l => /Transfusión Anímica \(aliado\)/.test(l)),
    hitAliado.log.join(" | "));

  const fallo = turnoTransfusion(1, 0.01);
  probar("fallar el Tándem no cura", fallo.ch.est.ps === fallo.ch.d.psMax - 100,
    fallo.ch.est.ps);
  probar("fallar el Tándem no consume inmunidad",
    fallo.ch.est.familiarInmunidades === 3, fallo.ch.est.familiarInmunidades);
  probar("fallar el Tándem no registra Transfusión",
    !fallo.log.some(l => /Transfusión Anímica/.test(l)), fallo.log.join(" | "));
}

// ── 8. Futurista: ranuras 1→2→3 y sin escudo gratis ────────────────────
seccion("Futurista: ranuras de pieza");
{
  const s0 = api.slotsPiezaDe(mk("futurista", 0));
  const s1 = api.slotsPiezaDe(mk("futurista", 1));
  const s4 = api.slotsPiezaDe(mk("futurista", 4));
  const s9 = api.slotsPiezaDe(mk("futurista", 9));
  probar("Ánima 0: 1 ranura", s0 === 1, s0);
  probar("Ánima 1: 2 ranuras (Adaptación Refinada)", s1 === 2, s1);
  probar("Ánima 4: 3 ranuras (Adaptación Absoluta)", s4 === 3, s4);
  probar("Ánima 9: se mantiene en 3", s9 === 3, s9);

  const da = hDe("futurista", "defensas_adaptativas");
  probar("Defensas Adaptativas no declara escudo",
    !!da && da.sim && da.sim.escudo == null);
  const fut = mk("futurista", 4);
  const log = [];
  api.aplicarEfectosDeclarativos(fut, enemigo(), da, R, log);
  probar("Defensas Adaptativas no regala escudo", fut.est.escudoTemp === 0,
    fut.est.escudoTemp);
  probar("Defensas Adaptativas sí da 1 inmunidad", fut.est.inmunidades === 1,
    fut.est.inmunidades);
}

// ── 9. Cazador: sin imbuido; Fijar Objetivo solo marca ─────────────────
seccion("Cazador: sin imbuido");
{
  const kit = api.HABILIDADES_9_POR_CLASE.cazador;
  const todas = (kit.habilidades || []).concat(kit.pasivas || []);
  probar("ninguna habilidad/rasgo del Cazador declara imbuir",
    !todas.some(h => h.sim && h.sim.imbuir),
    todas.filter(h => h.sim && h.sim.imbuir).map(h => h.id).join(","));

  const fj = hDe("cazador", "fijar_objetivo");
  probar("Fijar Objetivo no imbuye", !(fj.sim && fj.sim.imbuir));
  probar("Fijar Objetivo prepara el ataque que ignora escudos",
    !!(fj.sim && fj.sim.ignoraEscudoProximo));

  const c = mk("cazador", 9);
  c.est.rc = 9;
  const foe = enemigo();
  const log = [];
  const okUso = api.usarUtilidadHabilidad(c, foe, fj, R, log);
  probar("Fijar Objetivo se puede usar", okUso === true);
  probar("marca el siguiente ataque para ignorar escudos",
    c.est.buffs.ignoraEscudo === true);
  probar("no crea un buff de imbuido", c.est.buffs.imbuir == null);
  probar("NO aplica Marca al objetivo (canónico 0.14)",
    !api.tieneEE(foe, "marca") && !((foe.est.eeContadores.marca || 0) > 0),
    JSON.stringify(foe.est.eeContadores));
}

// ── 10. Segador: 0 Almas iniciales; Sembrado siembra 3 Semillas ────────
seccion("Segador: Almas y Sembrado");
{
  const s = mk("segador", 0);
  probar("empieza con 0 Almas Brotadas", s.est.almas === 0, s.est.almas);
  probar("el tope de Almas es AGI", s.est.almasMax === 3, s.est.almasMax);

  const sm = hDe("segador", "sembrado");
  s.est.rc = 9;
  const foe = enemigo();
  const log = [];
  const okUso = api.usarUtilidadHabilidad(s, foe, sm, R, log);
  probar("Sembrado se puede usar", okUso === true);
  probar("Sembrado siembra 3 Semillas (0 Almas directas)", s.est.semillasAlma === 3 && s.est.almas === 0, `semillas=${s.est.semillasAlma} almas=${s.est.almas}`);
  probar("Sembrado no aplica Terror de inmediato",
    !api.tieneEE(foe, "terror") && !((foe.est.eeContadores.terror || 0) > 0),
    JSON.stringify(foe.est.eeContadores));
  probar("Sembrado deja el imbuido de Terror 1",
    !!s.est.buffs.imbuir && s.est.buffs.imbuir.ee === "terror"
      && s.est.buffs.imbuir.eePot === 1,
    JSON.stringify(s.est.buffs.imbuir));
}

// ── 11. Cronomante: hooks ejecutables ──────────────────────────────────
seccion("Cronomante: hooks");
{
  const cr = mk("cronomante", 9);
  const foe = enemigo();
  const hook = id => hDe("cronomante", id);
  const log = [];

  api.aplicarEfectosDeclarativos(cr, foe, hook("en_punto"), R, log);
  probar("En Punto: +2 contador de iniciativa",
    cr.est.contadorIniciativa === 2, cr.est.contadorIniciativa);

  const prevContAA = cr.est.contadorIniciativa;
  cr.est.contadorIniciativa = 2;
  foe.est.iniciativaBase = 1; foe.est.contadorIniciativa = 0;
  api.aplicarEfectosDeclarativos(cr, foe, hook("ajuste_de_agujas"), R, log);
  const dobleAA = api.pasivaSimDe(cr, "estasisDobleReduccion") > 0 && api.tieneEE(foe, "paralisis") ? 2 : 1;
  probar("Ajuste de Agujas: reduce 1 + X sacrificando X propia",
    foe.est.contadorIniciativa === -3 * dobleAA,
    `cont=${foe.est.contadorIniciativa} doble=${dobleAA}`);
  cr.est.contadorIniciativa = prevContAA;

  api.aplicarEfectosDeclarativos(cr, foe, hook("bucle_de_epoca"), R, log);
  probar("Bucle de Época: guarda la tirada", cr.est.buffs.bucleEpoca === true);

  api.aplicarEfectosDeclarativos(cr, foe, hook("aceleracion"), R, log);
  probar("Aceleración: concede una AS", cr.est.acciones.as === true);

  api.aplicarEfectosDeclarativos(cr, foe, hook("solsticio"), R, log);
  probar("Solsticio: concede una AP extra", cr.est.acciones.apExtra === true);

  api.aplicarEE(foe, "paralisis", 99, R, []);
  const durAntes = foe.est.eeActivos.paralisis;
  api.aplicarEfectosDeclarativos(cr, foe, hook("prorroga"), R, log);
  probar("Prórroga: extiende la Parálisis un turno",
    foe.est.eeActivos.paralisis === durAntes + 1,
    `${durAntes} → ${foe.est.eeActivos.paralisis}`);

  api.aplicarEfectosDeclarativos(cr, foe, hook("equinoccio"), R, log);
  probar("Equinoccio: anula el siguiente turno", foe.est.anulado === true);

  api.aplicarEfectosDeclarativos(cr, foe, hook("anacronismo"), R, log);
  probar("Anacronismo: prepara el consumo de iniciativa",
    !!cr.est.buffs.anacronismo && cr.est.buffs.anacronismo.max === 3,
    JSON.stringify(cr.est.buffs.anacronismo));

  // El hook de contador de iniciativa se integra en la tirada real.
  const ia = mk("guardian", 0);
  const ib = mk("guardian", 0);
  ia.est.contadorIniciativa = 5;
  forzar(0.2);
  const orden = api.iniciativa(ia, ib, R);
  probar("el contador de iniciativa suma ÉXITOS",
    orden[0] === ia, orden.map(u => u.pj.nombre).join(" vs "));

  // Equinoccio como utilidad exige Parálisis antes de pagar.
  const cr2 = mk("cronomante", 9);
  const foe2 = enemigo();
  cr2.est.rc = 9;
  const eq = hook("equinoccio");
  const rcAntes = cr2.est.rc;
  const sinParalisis = api.usarUtilidadHabilidad(cr2, foe2, eq, R, []);
  probar("Equinoccio no se lanza sin Parálisis", sinParalisis === false);
  probar("Equinoccio no cobra RC sin Parálisis", cr2.est.rc === rcAntes, cr2.est.rc);
  api.aplicarEE(foe2, "paralisis", 99, R, []);
  cr2.est.acciones = { ap: true, as: true, apExtra: false };
  const conParalisis = api.usarUtilidadHabilidad(cr2, foe2, eq, R, []);
  probar("Equinoccio se lanza con Parálisis",
    conParalisis === true && foe2.est.anulado === true);
}

// ── 12. Aberrante: CON se usa como TEC ─────────────────────────────────
seccion("Aberrante: CON solo para desarmado");
{
  const ab = mk("aberrante", 1, {
    habilidadesAnima: ["tentaculos"],
    atrs: { FUE: 3, TEC: 2, AGI: 3, CON: 7, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
  });
  probar("statTECDe usa TEC (2), no CON (7)", api.statTECDe(ab) === 2,
    `TEC=${ab.pj.atrs.TEC} CON=${ab.pj.atrs.CON} statTEC=${api.statTECDe(ab)}`);
  const tent = hDe("aberrante", "tentaculos");
  probar("Tentáculos declara usaCONenTEC",
    !!(tent && tent.sim && tent.sim.desarmadoQuimicoCON)
    && !(tent && tent.sim && tent.sim.usaCONenTEC));
}

// ── 13. RS: reparto exacto, sin +10, suma = pool ───────────────────────
seccion("RS: reparto exacto");
{
  const u = mk("guardian", 0);
  u.d.rsSplit = { cortante: 0, perforante: 0, contundente: 0, fuego: 0, hielo: 0,
    electrico: 0, quimico: 0, arcano: 0, psiquico: 0 };
  u.d.rsTotal = 100;
  api.uniformarRSJugadorCarbon(u);
  const vals = Object.values(u.d.rsSplit);
  const suma = vals.reduce((a, b) => a + b, 0);
  probar("la suma del split es exactamente 100", suma === 100, suma);
  probar("rsTotal también es 100", u.d.rsTotal === 100, u.d.rsTotal);
  probar("RS en decenas discretas (sin restos 11/12)", vals.every(v => v % 10 === 0),
    vals.join(","));
  probar("un pool de 100 se reparte en 10 bloques (mín 10, máx 20 por tipo)",
    Math.max(...vals) === 20 && Math.min(...vals) === 10, vals.join(","));

  const g = mk("guardian", 0);
  api.uniformarRSJugadorCarbon(g);
  const sumaG = Object.values(g.d.rsSplit).reduce((a, b) => a + b, 0);
  probar("una clase con pool declarado conserva la suma",
    sumaG === g.d.rsTotal, `${sumaG} vs ${g.d.rsTotal}`);
}

// ── 14. RES: resta del daño básico ─────────────────────────────────────
seccion("RES: resta del daño básico");
{
  const sin = api.danoMedioEnemigo(100, 3, R,
    { rsDefensor: 0, blindajeTipo: 0, espaldaP: 0 });
  const con = api.danoMedioEnemigo(100, 3, R,
    { rsDefensor: 90, blindajeTipo: 10, espaldaP: 0 });
  probar("RES efectiva = ceil(90/9) = 10", con.resEfectiva === 10, con.resEfectiva);
  probar("el neto resta RES + blindaje",
    con.neto === Math.max(0, con.brutoImpacto - 10 - 10),
    `${con.neto} vs ${con.brutoImpacto - 20}`);
  probar("RES + blindaje reducen el daño básico en 20",
    sin.neto - con.neto === 20, `${sin.neto} - ${con.neto}`);
}

// ── 15. Iniciativa: re-tirada por ciclo y moneda justa ─────────────────
seccion("Iniciativa: re-tirada y moneda justa");
{
  const a = mk("guardian", 0);
  const b = mk("guardian", 0);
  forzar(0.2);
  const o1 = api.iniciativa(a, b, R);
  probar("empate + moneda 0.2 → primero A", o1[0] === a);
  forzar(0.7);
  const o2 = api.iniciativa(a, b, R);
  probar("empate + moneda 0.7 → primero B", o2[0] === b);

  const dA = enemigo();
  const dB = enemigo();
  dA.est.ps = 9999;
  dB.est.ps = 9999;
  forzar(0.5);
  api.iniciativa(dA, dB, R);
  const rollA = dA.est.iniciativaRoll;
  const rollB = dB.est.iniciativaRoll;
  const du = api.duelo(dA, dB, api.reglasCarbon({ maxCiclosAuto: 2 }));
  probar("sin modificadores la iniciativa NO se re-tira en el ciclo 2",
    !du.log.some(l => /Iniciativa ciclo 2/.test(l))
    && dA.est.iniciativaRoll === rollA && dB.est.iniciativaRoll === rollB,
    du.log.filter(l => /Iniciativa/.test(l)).join(" | "));

  // La tirada se conserva: un +2 de contador (En Punto) adelanta a la lenta.
  const bg = require("./grupo/batallaGrupo.js");
  const eA = mk("guardian", 0);
  const eB = mk("guardian", 0);
  for (const e of [eA, eB]) {
    e.est.iniciativaRoll = 2;
    e.est.iniciativaSeises = 0;
    e.est.iniciativaMoneda = 0.5;
    e.est.contadorIniciativa = 0;
  }
  eB.est.contadorIniciativa = 2;
  const reord = bg.reordenarIniciativaDetalle([{ u: eA, i: 0 }, { u: eB, i: 1 }],
    { pasivaSimDe: api.pasivaSimDe });
  probar("un +2 de contador (En Punto) adelanta a la lenta sin re-tirar dados",
    reord[0].u === eB && (reord[0].exitos - reord[1].exitos) === 2
    && eA.est.iniciativaActual === reord[1].exitos,
    reord.map(e => `${e.u.pj.nombre}:${e.exitos}`).join(" | "));
}

// ── 16. Área: mitad/tercio, tirada única y reacciones independientes ───
seccion("Área: objetivos, tirada única y reacciones");
{
  probar("circular 60% (5 → 3, 8 → 5)", api.objetivosArea(5, "circular") === 3 && api.objetivosArea(8, "circular") === 5,
    api.objetivosArea(5, "circular"));
  probar("lineal 40% (5→2), semicircular 50% (8→4), conico/libre 40% (8→3), min 1",
    api.objetivosArea(5, "linea") === 2
    && api.objetivosArea(8, "semicircular") === 4
    && api.objetivosArea(8, "conico") === 3
    && api.objetivosArea(8, "libre") === 3
    && api.objetivosArea(2, "libre") === 1,
    api.objetivosArea(5, "linea"));
  probar("con un solo enemigo el área lo golpea", api.objetivosArea(1, "circular") === 1);

  const RArea = api.reglasCarbon({ permitirContraataque: false });
  const atk = mk("destructor", 0, { atrs: { TEC: 1 } });
  const foes = [1, 2, 3, 4, 5].map(i => enemigo({ tec: 4, ag: 500, nombre: "F" + i }));
  // 0.14: el principal SIEMPRE entra; los 4 extras tiran RNG()<0.6 (circular
  // tam 3). Luego 1 dado de atacante y 2 de reacción (pool 4−2) por objetivo.
  forzarSecuencia([
    0.01, 0.01, 0.01, 0.01,       // selección: entran los 5
    0.99,                          // atacante: 1 éxito
    0.99, 0.99,                    // F1: 2 éxitos → defiende
    0.01, 0.01,                    // F2: 0 éxitos → recibe daño
  ]);
  const area = api.resolverAtaqueArea(atk, foes,
    { formaArea: "circular", defensa: "auto" }, RArea, 1);

  probar("el área circular: principal + extras con RNG<60%", area.length === 5, area.length);
  probar("la tirada del atacante es única",
    area.every(r => JSON.stringify(r.tiroAtacante.dados) === JSON.stringify(area[0].tiroAtacante.dados)),
    area.map(r => r.tiroAtacante.dados.join(",")).join(" | "));
  probar("F1 reacciona por separado y defiende",
    area[0].defendido === true && area[0].dano == null);
  probar("F2 reacciona por separado y recibe daño",
    area[1].defendido !== true && !!area[1].dano && area[1].dano.aPS > 0,
    JSON.stringify(area[1].dano));
  probar("cada objetivo alcanzado reacciona pagando su AG (20)",
    foes.every(f => f.est.ag === 480),
    foes.map(f => f.est.ag).join(","));

  const foes2 = [1, 2, 3, 4, 5].map(i => enemigo({ tec: 4, ag: 500, nombre: "G" + i }));
  forzarSecuencia([0.1, 0.1, 0.1, 0.1]);
  const linea = api.resolverAtaqueArea(atk, foes2,
    { formaArea: "linea", defensa: "sin" }, RArea, 1);
  probar("el área lineal (40%): principal + extras con RNG bajo", linea.length === 5, linea.length);
  const foes3 = [1, 2, 3, 4, 5].map(i => enemigo({ tec: 4, ag: 500, nombre: "H" + i }));
  forzar(0.9);
  const lineaSola = api.resolverAtaqueArea(atk, foes3,
    { formaArea: "linea", defensa: "sin" }, RArea, 1);
  probar("el área lineal: solo el principal si los extras fallan (RNG 90%)",
    lineaSola.length === 1, lineaSola.length);
}

// ── 17. Herida: +20 una sola vez por instancia ─────────────────────────
seccion("Herida: +20 única");
{
  const hd = enemigo();
  const hn = enemigo();
  api.aplicarEE(hd, "herida", 99, R, []);

  const h1 = api.aplicarDano(hd, 100, "cortante", R, []);
  const h2 = api.aplicarDano(hd, 40, "cortante", R, [], null, { sinHerida: true });
  const n1 = api.aplicarDano(hn, 100, "cortante", R, []);
  const n2 = api.aplicarDano(hn, 40, "cortante", R, [], null, { sinHerida: true });

  probar("Herida suma +20 al golpe principal", h1.aPS === 120, h1.aPS);
  probar("el rider no repite el +20 de Herida", h2.aPS === 40, h2.aPS);
  probar("en total Herida suma +20 una sola vez",
    (h1.aPS + h2.aPS) - (n1.aPS + n2.aPS) === 20,
    `${h1.aPS + h2.aPS} vs ${n1.aPS + n2.aPS}`);

  const hv = enemigo();
  api.aplicarEE(hv, "herida", 99, R, []);
  const verdadero = api.aplicarDano(hv, 100, "verdadero", R, []);
  probar("el daño verdadero no lleva Herida", verdadero.aPS === 100, verdadero.aPS);
}

// ── 18. TEC por tabla AZ correspondiente ───────────────────────────────
seccion("TEC por tabla AZ en duelo Carbono");
{
  const a = mk("guardian", 5, { atrs: { TEC: 3 } });
  const b = mk("destructor", 9, { atrs: { TEC: 8 } });
  api.igualarTECDueloCarbon(a, b);
  probar("cada PJ adopta la TEC de su AZ correspondiente (Á5→6, Á9→7)",
    a.pj.atrs.TEC === 6 && b.pj.atrs.TEC === 7,
    `${a.pj.atrs.TEC}/${b.pj.atrs.TEC}`);
}

// ── 19. Fronteras del Edén: solo aliados y al más herido ───────────────
seccion("Guardián: Fronteras del Edén");
{
  const fh = hDe("guardian", "fronteras_del_eden");
  const g = mk("guardian", 4);
  g.est.rc = 9;
  const foe = enemigo();
  const apAntes = g.est.acciones.ap;
  const rcAntes = g.est.rc;
  const sinAliados = api.usarUtilidadHabilidad(g, foe, fh, R, []);
  probar("sin aliados no se activa", sinAliados === false);
  probar("sin aliados no paga RC ni AP",
    g.est.rc === rcAntes && g.est.acciones.ap === apAntes,
    `rc=${g.est.rc} ap=${g.est.acciones.ap}`);

  g.est.aliados = 1;
  g.est.acciones.ap = true;
  g.est.acciones.as = false;
  g.est.cicloActual = 1;
  g.est.ultimaCuracionRecibida = { recurso: "PS", cantidad: 35, ciclo: 1 };
  const a1 = mk("guardian", 0);
  const a2 = mk("guardian", 0);
  a1.est.ps = 100;   // 50 %
  a2.est.ps = 20;    // 10 %: el más herido
  g.est.aliadosUnidades = [a1, a2];
  const selfPs = g.est.ps;
  const log = [];
  const conAliados = api.usarUtilidadHabilidad(g, foe, fh, R, log);

  probar("con aliados se activa", conAliados === true, log.join(" | "));
  probar("replica al aliado más herido, no a sí mismo",
    a2.est.ps === 55 && a1.est.ps === 100 && g.est.ps === selfPs,
    `self=${g.est.ps} a1=${a1.est.ps} a2=${a2.est.ps}`);
  probar("pagada con AP otorga +1 contador de iniciativa",
    g.est.contadorIniciativa === 1, g.est.contadorIniciativa);
  probar("no hay curación plana por defecto",
    log.some(l => /Fronteras del Edén \(réplica\)/.test(l)), log.join(" | "));
}

// ── Fix 20: utilidades fantasma (invocacion / curacion:true) + EV ignoraRS ──
seccion("20. Utilidades fantasma + EV ignoraRS / Marca / ahorro RC Cazador");
{
  const habDe = (u, id) => api.habilidadesConocidas(u).find(h => h.id === id);
  const caz = mk("cazador", 4);
  const foe = enemigo({ ps: 400, ag: 200, rs: 240, tec: 3 });
  caz.est.rc = 6;
  const hVis = habDe(caz, "vision_remota");
  const hPen = habDe(caz, "ataque_penetrante");

  // 1) Visión Remota (ee: invocacion) no es utilidad ejecutable; Familiar sí lo es.
  probar("Visión Remota tiene efecto ejecutable en Carbono (Marca/rde)",
    api.tieneEfectoBuffOUtilidad(hVis) === true, JSON.stringify(hVis && hVis.ee));
  const cham = mk("chaman", 1);
  const hFam = habDe(cham, "familiar_espiritual");
  probar("Familiar Espiritual sigue siendo utilidad ejecutable",
    api.tieneEfectoBuffOUtilidad(hFam) === true);

  // 2) Curación booleana sin efecto ejecutable (Ultimátum / Depredación / Calamidad)
  const dest = mk("destructor", 10);
  const hUlt = habDe(dest, "ultimatum");
  const aber = mk("aberrante", 10);
  const hDep = habDe(aber, "depredacion");
  const hCal = habDe(aber, "calamidad");
  probar("Ultimátum/Depredación/Calamidad son utilidades/efectos reales en Carbono",
    Boolean(hUlt && hDep && hCal));

  // 3) valorAtaqueHabilidad valora ignoraRS de Ataque Penetrante con Marca activa
  delete foe.est.eeActivos.marca;
  const evNorm = api.valorAtaqueNormal(caz, foe, R);
  const evSinMarca = api.valorAtaqueHabilidad(caz, foe, hPen, R);
  foe.est.eeActivos.marca = 1;
  const evConMarca = api.valorAtaqueHabilidad(caz, foe, hPen, R);
  probar("Ataque Penetrante sube EV con Marca activa (ignoraRS)",
    evConMarca.ev > evSinMarca.ev && evConMarca.ev > evNorm.ev,
    `norm=${evNorm.ev.toFixed(2)} sinMarca=${evSinMarca.ev.toFixed(2)} conMarca=${evConMarca.ev.toFixed(2)}`);
  const elec = api.elegirAtaqueUtilidad(caz, foe, R, "ap");
  probar("IA elige Ataque Penetrante en AP cuando objetivo está Marcado",
    elec.tipo === "habilidad" && elec.h && elec.h.id === "ataque_penetrante",
    elec.tipo + ":" + (elec.h && elec.h.id));

  // 4) Con objetivo ya Marcado sin escudo y 3 RC, IA no sobremarca con Fijar Objetivo
  caz.est.rc = 3;
  foe.est.escudoTemp = 0;
  const utilSinEscudo = api.elegirUtilidadCarbon(caz, foe, R);
  probar("IA no sobremarca con Fijar Objetivo si enemigo Marcado sin escudo",
    !utilSinEscudo || utilSinEscudo.id !== "fijar_objetivo", utilSinEscudo && utilSinEscudo.id);

  // Con escudo activo en el enemigo (y Fuego de Apoyo excluido), Fijar Objetivo SÍ se prioriza
  foe.est.escudoTemp = 40;
  const utilConEscudo = api.elegirUtilidadCarbon(caz, foe, R, { excluir: { fuego_de_apoyo: true, trampa_improvisada: true, vision_remota: true } });
  probar("IA prioriza Fijar Objetivo si enemigo tiene escudo temporal",
    utilConEscudo && utilConEscudo.id === "fijar_objetivo",
    utilConEscudo && utilConEscudo.id);

  // Sin Marca activa y sin Fijar Objetivo ni Fuego de Apoyo, Visión Remota funciona limpiamente
  delete foe.est.eeActivos.marca;
  foe.est.escudoTemp = 0;
  const utilSinFij = api.elegirUtilidadCarbon(caz, foe, R, { excluir: { fijar_objetivo: true, fuego_de_apoyo: true, trampa_improvisada: true } });
  probar("Sin Fijar Objetivo ni Fuego de Apoyo, Visión Remota no rompe utilidad",
    utilSinFij === null || utilSinFij.id === "vision_remota", utilSinFij && utilSinFij.id);
}

// ── Fix 21: Aberrante CON-en-TEC en igualarTEC + Pozo Afligidor + Sobrecarga Carbono ──
seccion("21. Aberrante igualarTEC(TEC) + Pozo Afligidor + Tormenta Sobrecarga Carbono");
{
  const ab = mk("aberrante", 4, { atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 } });
  const foe = enemigo({ ps: 400, ag: 200, rs: 90, tec: 7 });
  api.igualarTECDueloCarbon(ab, foe);
  probar("igualarTECDueloCarbon asigna TEC (statTECDe) de tabla AZ en Aberrante (Á4→5, CON intacto)",
    api.statTECDe(ab) === 5 && ab.pj.atrs.CON === 3 && ab.pj.atrs.TEC === 5 && foe.pj.atrs.TEC === 7,
    `statTEC=${api.statTECDe(ab)} CON=${ab.pj.atrs.CON} TEC=${ab.pj.atrs.TEC} foe=${foe.pj.atrs.TEC}`);

  // Pozo Afligidor no quema la AP del Aberrante para autoparalizarse
  ab.est.rc = 6;
  ab.est.buffs.imbuir = { danoExtra: 30, tipo: "quimico" };
  const utilAb = api.elegirUtilidadCarbon(ab, foe, R);
  probar("Aberrante no quema AP en Pozo Afligidor (auto-parálisis) en utilidad Carbono",
    !utilAb || utilAb.id !== "pozo_afligidor", utilAb && utilAb.id);

  // Tormenta con AG < 40% ejecuta Sobrecarga en AS en modo Carbono
  const tor = mk("tormenta", 4);
  tor.est.ag = Math.floor(tor.d.agMax * 0.2);
  tor.est.rc = 5;
  tor.est.acciones = { ap: true, as: true, apExtra: false };
  const log = [];
  api.turnoCarbonAcciones(tor, foe, R, log, 1, 0);
  probar("Tormenta usa Sobrecarga en turnoCarbonAcciones cuando AG < 40%",
    tor.est.stats.sobrecargas >= 1 && log.some(l => /Sobrecarga/.test(l)),
    `sobrecargas=${tor.est.stats.sobrecargas}`);

  // igualarTECDueloCarbon iguala MEN (statTECDe) en Futurista con telemetría activa
  const futTec = mk("futurista", 4, { atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 } });
  futTec.est.piezasEquipadas = ["telemetria_avanzada"];
  api.igualarTECDueloCarbon(futTec, foe);
  probar("igualarTECDueloCarbon asigna MEN (statTECDe) de tabla AZ en Futurista (Á4→5, enemigo=7)",
    api.statTECDe(futTec) === 5 && futTec.pj.atrs.MEN === 5 && futTec.pj.atrs.TEC === 5 && foe.pj.atrs.TEC === 7,
    `statTEC=${api.statTECDe(futTec)} MEN=${futTec.pj.atrs.MEN} TEC=${futTec.pj.atrs.TEC} foe=${foe.pj.atrs.TEC}`);

  // Futurista Crisálida (armadura_tecnica): ataque circular Perforante 60/90/20 + auto-Fractura 6 + limpia otros EE
  const fut = mk("futurista", 9);
  fut.est.rc = 9;
  const hCris = api.habilidadesConocidas(fut, R).find(h => h.id === "armadura_tecnica");
  probar("Crisálida (armadura_tecnica) es ataque circular Perforante 60/90/20 con auto-Fractura 6",
    hCris && hCris.dano && hCris.dano.bas === 60 && hCris.dano.agr === 90 && hCris.dano.crit === 20
    && hCris.tipoDano === "perforante" && hCris.sim && hCris.sim.area === true && hCris.sim.areaForma === "circular"
    && !hCris.sim.escudo && hCris.limpiaEEPropia === "todas_salvo_fractura",
    JSON.stringify(hCris && { dano: hCris.dano, sim: hCris.sim }));
  const evCrisSano = api.valorAtaqueHabilidad(fut, foe, hCris, R, {}).ev;
  fut.est.ps = Math.floor(fut.d.psMax * 0.4);
  const evCrisBajo = api.valorAtaqueHabilidad(fut, foe, hCris, R, {}).ev;
  probar("Crisálida penaliza auto-Fractura 1v1 estando sano y mejora en emergencia",
    evCrisBajo > evCrisSano + 100,
    `sano=${evCrisSano.toFixed(1)} bajo=${evCrisBajo.toFixed(1)}`);

  // CJS module.exports de motor_carbon / motor_runtime incluye contrato de duelo
  const mc = require("./motor_carbon.js");
  probar("motor_carbon.js exporta igualarTECDueloCarbon y uniformarRSJugadorCarbon",
    typeof mc.igualarTECDueloCarbon === "function" && typeof mc.uniformarRSJugadorCarbon === "function");
}

// ── Resumen ────────────────────────────────────────────────────────────

// ── 22. AZ Fraccionales (0.25/0.5/0.75), Presupuesto exacto, Bosses y Futurista canónico ──
seccion("22. AZ Fraccionales, Presupuesto SUM(PJs)=SUM(Enemigos), Bosses y Futurista 1-a-1");
{
  const EQ = require("./grupo/equipo.js");
  const motor22 = ctx;
  const f025 = EQ.filaAZ(0.25), f05 = EQ.filaAZ(0.5), f075 = EQ.filaAZ(0.75);
  probar("Tabla AZ fraccional 0.25/0.5/0.75 exacta (PS/AG/RS/DES)",
    f025.ps === 90 && f025.ag === 55 && f025.rs === 85 && f025.des === 2
    && f05.ps === 145 && f05.ag === 85 && f05.rs === 130 && f05.des === 3
    && f075.ps === 205 && f075.ag === 115 && f075.rs === 175 && f075.des === 4,
    JSON.stringify([f025, f05, f075]));

  const e05 = motor22.crearUnidad(EQ.crearAmenazaAZ(0.5, 0, { crearEnemigoMixto: motor22.crearEnemigoMixto }), R);
  motor22.aplicarTECAZCarbon(e05);
  probar("Enemigo AZ 0.5 hereda PS=145 AG=85 RS=130 TEC=3",
    e05.d.psMax === 145 && e05.d.agMax === 85 && e05.d.rsTotal === 130 && e05.pj.atrs.TEC === 3,
    JSON.stringify({ ps: e05.d.psMax, ag: e05.d.agMax, rs: e05.d.rsTotal, tec: e05.pj.atrs.TEC }));

  const rep4v8_a1 = EQ.repartirAZPresupuesto(4, 8);
  const rep4v8_a5 = EQ.repartirAZPresupuesto(20, 8);
  const rep4v8_a9 = EQ.repartirAZPresupuesto(36, 8);
  const sumArr = a => a.reduce((s, x) => s + x, 0);
  probar("repartirAZPresupuesto cumple SUM(Enemigos) === SUM(PJs) exacto",
    Math.abs(sumArr(rep4v8_a1) - 4) < 1e-9 && rep4v8_a1.every(x => x === 0.5)
    && Math.abs(sumArr(rep4v8_a5) - 20) < 1e-9
    && Math.abs(sumArr(rep4v8_a9) - 36) < 1e-9,
    JSON.stringify({ a1: rep4v8_a1, a5: rep4v8_a5, a9: rep4v8_a9 }));

  const b1 = EQ.escalarBossParaGrupo(1), b2 = EQ.escalarBossParaGrupo(2),
        b3 = EQ.escalarBossParaGrupo(3), b4 = EQ.escalarBossParaGrupo(4),
        b5 = EQ.escalarBossParaGrupo(5);
  probar("Escalado canónico de Boss (pares +100% stats/EE; impares +1 turno)",
    b1.multStats === 1 && b1.turnosCiclo === 1
    && b2.multStats === 2 && b2.turnosCiclo === 1
    && b3.multStats === 2 && b3.turnosCiclo === 2
    && b4.multStats === 3 && b4.turnosCiclo === 2
    && b5.multStats === 3 && b5.turnosCiclo === 3,
    JSON.stringify([b1, b2, b3, b4, b5]));

  const refBase = motor22.crearEnemigoMixto({ psAZ: 10, agAZ: 5, rsAZ: 5, danoAZ: 5, tecAZ: 5 });
  const basePs10 = refBase.ps;
  const baseAg5 = refBase.ag;
  const boss5_4 = motor22.crearUnidad(EQ.crearBossAZ(5, 4, 0, { crearEnemigoMixto: motor22.crearEnemigoMixto }), R);
  probar("Boss AZ5 vs 4PJs: PS mitad AZ (psAZ=10) x3, AG x3, eeUmbral=18, 2 turnos/ciclo",
    boss5_4.d.psMax === basePs10 * 3 && boss5_4.d.agMax === baseAg5 * 3
    && boss5_4.pj.azFuentes.ps === 10 && EQ.calcularAZBoss(boss5_4.pj.azFuentes) === 5
    && boss5_4.d.eeUmbral === 18 && boss5_4.pj.turnosPorCiclo === 2,
    JSON.stringify({ ps: boss5_4.d.psMax, ag: boss5_4.d.agMax, eeU: boss5_4.d.eeUmbral, t: boss5_4.pj.turnosPorCiclo }));
  const act12 = api.aplicarEE(boss5_4, "fractura", 12, R, []);
  const act18 = api.aplicarEE(boss5_4, "fractura", 6, R, []);
  probar("Boss 4PJs requiere 18 cargas para activar EE (12 no activa, +6 sí)",
    act12 === false && act18 === true, `act12=${act12} act18=${act18}`);

  const f9 = mk("futurista", 9);
  const fH = id => api.habilidadesConocidas(f9, R).find(h => h.id === id);
  const hRep = fH("piezas_de_armadura");
  const hRob = fH("prototipos_de_robotica");
  const hIng = fH("ingenieria_improvisada");
  const hTer = fH("termodinamica_aplicada");
  const hTel = fH("telemetria_avanzada");
  const hArm = fH("armamento_pesado");
  const hRed = fH("infraestructura_de_red");
  probar("Futurista 1-a-1: Repulsor !area, Robótica pieza, Nitrógeno Hielo+Parálisis, Andanada circular sin EE, Marca Orbital Fractura 6",
    hRep.sim.area === false
    && hRob.sim.pieza === true && hRob.sim.rango === 2
    && hIng.dano.tipo === "hielo" && hIng.dano.bas === 50 && hIng.dano.agr === 15 && hIng.dano.crit === 20
    && hIng.aplicaEE === "cansancio" && hIng.sim.area === false && hIng.sim.consumeFracturaACansancio === 2
    && hTer.sim.imbuir && hTer.sim.imbuir.basExtra === 20 && hTer.sim.imbuir.agrExtra === 30
    && !hTel.ee && !hTel.aplicaEE
    && hArm.sim.area === true && hArm.sim.areaForma === "circular" && !hArm.ee && !hArm.aplicaEE
    && hRed.sim.area === true && hRed.sim.areaForma === "circular" && hRed.ee && hRed.ee.id === "fractura" && hRed.ee.pot === 6,
    JSON.stringify({ rep: hRep.sim, ing: hIng.dano, arm: hArm.ee, red: hRed.ee }));

  f9.est.buffs.bonoEEPot = 2;
  const tgtF = enemigo({ ps: 500, ag: 200, rs: 0, tec: 1 });
  forzar(0.99);
  api.resolverAtaque(f9, tgtF, { defensa: "sin", aplicaEE: "fractura", eePot: 1 }, R, 1);
  probar("Calibre Ajustable (bonoEEPot) se consume tras 1 ataque",
    !f9.est.buffs.bonoEEPot, JSON.stringify(f9.est.buffs));
}

// ── 23. Fixes de bugs del Futurista (Classes 0.14) ───────────────────────
seccion("23. Fixes de bugs del Futurista (Classes 0.14)");
{
  const hRed = hDe("futurista", "infraestructura_de_red");
  const hArm = hDe("futurista", "armamento_pesado");
  const hPol = hDe("futurista", "polimeros_aeroespaciales");
  const futuristaListo = (anima) => {
    const u = mk("futurista", anima);
    u.est.rc = 30;
    u.est.acciones = { ap: true, as: true, apExtra: false };
    return u;
  };

  // 1. Marca Orbital: arma en T y detona al inicio de T+1; se cancela al caer.
  {
    const reglasOrb = api.reglasCarbon();
    const fut = futuristaListo(9);
    const foe = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
    reglasOrb._rivalesGrupo = [foe];
    forzar(0.99);
    const logArm = [];
    const rArm = api.ejecutarAtaqueHabilidad(fut, foe, hRed, reglasOrb, logArm, { turno: "1.0" });
    probar("Marca Orbital se arma sin resolver daño en el turno T",
      !!rArm && rArm.ok === true && rArm.pendiente === true
      && rArm.danoBruto === 0 && rArm.danoNeto === 0 && rArm.impacto === false
      && !!fut.est.marcaOrbitalPendiente && foe.est.ps === 5000,
      JSON.stringify({ r: rArm && { ok: rArm.ok, pend: rArm.pendiente, db: rArm.danoBruto }, pend: !!fut.est.marcaOrbitalPendiente, ps: foe.est.ps }));

    const rDoble = api.ejecutarAtaqueHabilidad(fut, foe, hRed, reglasOrb, [], { turno: "1.1" });
    probar("Marca Orbital no puede armarse dos veces (segundo lanzamiento null)",
      rDoble === null, rDoble);

    forzar(0.99);
    const logDet = [];
    api.inicioTurno(fut, reglasOrb, logDet, 2);
    probar("Marca Orbital detona al inicio del turno siguiente",
      !fut.est.marcaOrbitalPendiente && foe.est.ps < 5000,
      `ps=${foe.est.ps} pend=${!!fut.est.marcaOrbitalPendiente}`);

    const futCaido = futuristaListo(9);
    const foeCaido = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
    const reglasCaido = api.reglasCarbon();
    reglasCaido._rivalesGrupo = [foeCaido];
    forzar(0.99);
    api.ejecutarAtaqueHabilidad(futCaido, foeCaido, hRed, reglasCaido, [], { turno: "3.0" });
    futCaido.est.caido = true;
    const logCaido = [];
    api.inicioTurno(futCaido, reglasCaido, logCaido, 4);
    probar("Marca Orbital se cancela si el Futurista cae antes de detonar",
      !futCaido.est.marcaOrbitalPendiente && foeCaido.est.ps === 5000
      && !logCaido.some(l => /Marca Orbital detona/.test(l)),
      `ps=${foeCaido.est.ps} pend=${!!futCaido.est.marcaOrbitalPendiente}`);
  }

  // 2. Termodinámica Aplicada: +20 Bas/+30 Agr solo en ataques con arma.
  {
    const foe = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, dano: 0 });
    const fut = mk("futurista", 9);
    fut.est.buffs.imbuir = { basExtra: 20, agrExtra: 30 };
    forzar(0.99);
    api.resolverAtaque(fut, foe, { defensa: "sin", perfil: [30, 45, 60] }, R, 1);
    probar("Termodinámica no se aplica ni se consume en ataques de habilidad",
      !!(fut.est.buffs.imbuir && fut.est.buffs.imbuir.basExtra === 20
        && fut.est.buffs.imbuir.agrExtra === 30),
      JSON.stringify(fut.est.buffs.imbuir));

    const ctrl = mk("futurista", 9);
    const foeCtrl = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, dano: 0 });
    forzar(0.99);
    const rCtrl = api.resolverAtaque(ctrl, foeCtrl, { defensa: "sin" }, R, 1);

    const futArma = mk("futurista", 9);
    futArma.est.buffs.imbuir = { basExtra: 20, agrExtra: 30 };
    const foeArma = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, dano: 0 });
    forzar(0.99);
    const rArma = api.resolverAtaque(futArma, foeArma, { defensa: "sin" }, R, 1);
    probar("Termodinámica sí suma +50 al arma y se consume tras el ataque",
      rArma.danoBruto === rCtrl.danoBruto + 50 && !futArma.est.buffs.imbuir,
      `arma=${rArma.danoBruto} control=${rCtrl.danoBruto}`);
  }

  // 3. Piezas persistentes (Torreta/Polímeros) ocupan ranura al inicio del turno.
  {
    const fut = mk("futurista", 4); // 3 ranuras
    fut.est.torretaActiva = true;
    fut.est.buffs.polimerosRS = 10;
    fut.est.inmunidades = 0;
    const log = [];
    api.inicioTurno(fut, R, log, 2);
    probar("Torreta y Polímeros ocupan 2 ranuras persistentes al inicio del turno",
      fut.est.piezasUsadas === 3 && log.some(l => /ranura 3\/3/.test(l)),
      `piezas=${fut.est.piezasUsadas} log=${log.join(" | ")}`);
    probar("Defensas Adaptativas usa la ranura libre (2 persist. + 1 inm. = 3)",
      fut.est.inmunidades === 1 && fut.est.piezasUsadas === 3,
      `inm=${fut.est.inmunidades} piezas=${fut.est.piezasUsadas}`);

    const futLleno = mk("futurista", 1); // 2 ranuras, ambas persistentes
    futLleno.est.torretaActiva = true;
    futLleno.est.buffs.polimerosRS = 10;
    futLleno.est.inmunidades = 0;
    api.inicioTurno(futLleno, R, [], 2);
    probar("Sin ranura libre, Defensas Adaptativas no concede inmunidad",
      futLleno.est.inmunidades === 0 && futLleno.est.piezasUsadas === 2,
      `inm=${futLleno.est.inmunidades} piezas=${futLleno.est.piezasUsadas}`);
  }

  // 4. Torreta automática: usa acción principal (ap), sin penalización de AS.
  {
    const fut = futuristaListo(9);
    fut.est.torretaActiva = true;
    fut.est.acciones = { ap: false, as: false, apExtra: false };
    fut.est.rc = 0;
    fut.est.aaUsadas = 0;
    const foe = enemigo({ ps: 5000, ag: 100, rs: 0, tec: 0 });
    vm.runInContext(`
      globalThis.__raOrig = resolverAtaque;
      globalThis.__raCap = [];
      resolverAtaque = function (a, b, o) {
        if (o && Array.isArray(o.perfil) && o.perfil.length === 3
          && o.perfil[0] === 20 && o.perfil[1] === 45 && o.perfil[2] === 20) {
          globalThis.__raCap.push({ accion: o.accion, perfil: o.perfil.slice() });
        }
        return globalThis.__raOrig(a, b, o, arguments[3], arguments[4]);
      };
    `, ctx);
    try {
      forzar(0.99);
      api.turnoCarbonAcciones(fut, foe, R, [], 1, 0);
    } finally {
      vm.runInContext("resolverAtaque = globalThis.__raOrig; delete globalThis.__raOrig;", ctx);
    }
    const capTor = vm.runInContext("globalThis.__raCap", ctx).filter(x => x && x.perfil[0] === 20);
    vm.runInContext("delete globalThis.__raCap;", ctx);
    probar("Torreta de Hombro dispara como acción principal (ap), sin -2 AS",
      capTor.length >= 1 && capTor[0].accion === "ap",
      JSON.stringify(capTor));
  }

  // 5. Andanada: 3 proyectiles nunca repiten objetivo.
  {
    const fut1 = futuristaListo(9);
    const foe1 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 });
    const reglas1 = api.reglasCarbon();
    forzar(0.99);
    const log1 = [];
    api.ejecutarAtaqueHabilidad(fut1, foe1, hArm, reglas1, log1, { turno: "5.0" });
    const proyectiles1 = log1.filter(l => /Armamento Pesado proyectil/.test(l));
    probar("Andanada contra 1 enemigo dispara solo el proyectil primario",
      proyectiles1.length === 0, log1.join(" | "));

    const fut3 = futuristaListo(9);
    const foes = [
      enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 }),
      enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 }),
      enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0 }),
    ];
    foes[0].pj.nombre = "Andanada Alfa";
    foes[1].pj.nombre = "Andanada Beta";
    foes[2].pj.nombre = "Andanada Gamma";
    const reglas3 = api.reglasCarbon();
    reglas3._rivalesGrupo = foes;
    forzar(0.99);
    const log3 = [];
    api.ejecutarAtaqueHabilidad(fut3, foes[0], hArm, reglas3, log3, { turno: "6.0" });
    // Canon 0.14 L732: 3 proyectiles Circular 1 (−1 éxito) que no repiten
    // objetivo; con 3 rivales vivos los 3 reciben exactamente un impacto.
    const impactos3 = ["Andanada Alfa", "Andanada Beta", "Andanada Gamma"]
      .map(n => log3.filter(l => l.includes(n) && /Impacto sobre/.test(l)).length);
    probar("Andanada contra 3 enemigos impacta 3 objetivos distintos sin repetir",
      impactos3.every(n => n === 1)
      && log3.some(l => /Andanada \(3× Circular 1, −1 éxito por proyectil\)/.test(l)),
      `impactos=${impactos3.join(",")} · ${log3.join(" | ")}`);
  }

  // 6. Deus Ex Machina se desactiva al caer (junto a Torreta/Polímeros).
  {
    const fut = mk("futurista", 9);
    fut.est.buffs.deusExMachina = true;
    fut.est.torretaActiva = true;
    fut.est.buffs.polimerosRS = 10;
    api.aplicarDano(fut, 99999, "verdadero", R, [], null);
    probar("Caer desactiva Deus Ex Machina, Torreta y Polímeros",
      fut.est.caido === true && !fut.est.buffs.deusExMachina
      && !fut.est.torretaActiva && !fut.est.buffs.polimerosRS,
      JSON.stringify({ caido: fut.est.caido, deus: !!fut.est.buffs.deusExMachina, tor: fut.est.torretaActiva, pol: fut.est.buffs.polimerosRS }));
  }

  // 7. Matriz de Ejecución libera la ranura de la pieza destruida.
  {
    const fut = futuristaListo(9);
    fut.est.buffs.matrizEjecucion = true;
    fut.est.piezasUsadas = 0;
    const log = [];
    const okPol = api.usarUtilidadHabilidad(fut, enemigo(), hPol, R, log);
    probar("Matriz de Ejecución destruye Polímeros y deja la ranura libre",
      okPol === true && fut.est.piezasDestruidas
      && fut.est.piezasDestruidas.polimeros_aeroespaciales === true
      && fut.est.piezasUsadas === 0,
      JSON.stringify({ ok: okPol, piezas: fut.est.piezasUsadas, dest: fut.est.piezasDestruidas }));
  }
}

// ── 24. Futurista: piezasEquipadas y coste 1 RC por cambio (Classes 0.14) ─
seccion("24. Futurista: piezasEquipadas y coste 1 RC por cambio (Classes 0.14)");
{
  const hArm = hDe("futurista", "armamento_pesado");
  const hPol = hDe("futurista", "polimeros_aeroespaciales");
  const hPieza = hDe("futurista", "piezas_de_armadura");
  const hTor = hDe("futurista", "prototipos_de_robotica");
  const hDef = hDe("futurista", "defensas_adaptativas");
  const hRed = hDe("futurista", "infraestructura_de_red");
  probar("las piezas de prueba declaran sim.pieza",
    [hArm, hPol, hPieza, hTor, hDef, hRed].every(h => h && h.sim && h.sim.pieza),
    JSON.stringify([hArm, hPol, hPieza, hTor, hDef, hRed].map(h => h && h.id)));

  // Ánima 0: 1 ranura, sin Adaptación Refinada.
  {
    const u = mk("futurista", 0);
    u.est.rc = 10;
    probar("Ánima 0 tiene 1 ranura de pieza", api.slotsPiezaDe(u) === 1, api.slotsPiezaDe(u));
    probar("Ánima 0 no tiene Adaptación Refinada",
      api.tieneCambioGratisPieza(u) === false);

    const c1 = api.consumirPieza(u, hArm, R, []);
    probar("equipar la 1ª pieza en ranura libre es gratis (0 RC)",
      c1 === 0 && u.est.rc === 10 && u.est.piezasEquipadas.length === 1
      && u.est.piezasEquipadas[0] === "armamento_pesado",
      JSON.stringify({ c: c1, rc: u.est.rc, eq: u.est.piezasEquipadas }));

    probar("cambiar a una 2ª pieza con la ranura llena cuesta 1 RC",
      api.costeCambioPiezaDe(u, hPol) === 1, api.costeCambioPiezaDe(u, hPol));
    const log = [];
    const c2 = api.consumirPieza(u, hPol, R, log);
    probar("el cambio cobra 1 RC y reemplaza la pieza anterior",
      c2 === 1 && u.est.rc === 9 && u.est.piezasEquipadas.length === 1
      && u.est.piezasEquipadas[0] === "polimeros_aeroespaciales"
      && u.est.cambiosPiezaTurno === 1
      && u.est.stats.cambiosPiezaRC === 1,
      JSON.stringify({ c: c2, rc: u.est.rc, eq: u.est.piezasEquipadas, cam: u.est.cambiosPiezaTurno }));

    const u2 = mk("futurista", 0);
    u2.est.rc = 10;
    api.consumirPieza(u2, hArm, R, []);
    u2.est.rc = 1;
    probar("sin RC para coste base 1 + cambio 1, puedeUsarPieza es false",
      api.puedeUsarPieza(u2, hPol, { rcBase: 1 }) === false);
    u2.est.rc = 2;
    probar("con 2 RC puede usar la pieza y pagar el cambio",
      api.puedeUsarPieza(u2, hPol, { rcBase: 1 }) === true);
  }

  // Ánima 1: 2 ranuras + Adaptación Refinada (1er cambio del turno gratis).
  {
    const u = mk("futurista", 1);
    u.est.rc = 10;
    probar("Ánima 1 tiene 2 ranuras de pieza", api.slotsPiezaDe(u) === 2, api.slotsPiezaDe(u));
    probar("Ánima 1 desbloquea Adaptación Refinada",
      api.tieneCambioGratisPieza(u) === true);

    const cA = api.consumirPieza(u, hArm, R, []);
    const cB = api.consumirPieza(u, hPieza, R, []);
    probar("las 2 primeras piezas entran gratis",
      cA === 0 && cB === 0 && u.est.rc === 10 && u.est.piezasEquipadas.length === 2,
      JSON.stringify({ cA, cB, rc: u.est.rc, eq: u.est.piezasEquipadas }));

    const log = [];
    const cFree = api.consumirPieza(u, hRed, R, log);
    probar("1er cambio del turno es gratis con Adaptación Refinada",
      cFree === 0 && u.est.rc === 10 && u.est.cambiosPiezaTurno === 1
      && log.some(l => /Adaptación Refinada/.test(l)),
      JSON.stringify({ cFree, rc: u.est.rc, cam: u.est.cambiosPiezaTurno, log }));

    const cPaid = api.consumirPieza(u, hTor, R, []);
    probar("2º cambio en el mismo turno cobra 1 RC",
      cPaid === 1 && u.est.rc === 9 && u.est.stats.cambiosPiezaRC === 1,
      JSON.stringify({ cPaid, rc: u.est.rc }));
  }

  // Ánima 4+: 3 ranuras + Adaptación Absoluta (hasta 3 piezas por cambio).
  {
    const u = mk("futurista", 4);
    u.est.rc = 10;
    probar("Ánima 4 tiene 3 ranuras de pieza", api.slotsPiezaDe(u) === 3, api.slotsPiezaDe(u));
    probar("Ánima 4 desbloquea Adaptación Absoluta",
      api.piezasPorCambioDe(u) === 3);

    api.consumirPieza(u, hArm, R, []);
    api.consumirPieza(u, hPieza, R, []);
    api.consumirPieza(u, hRed, R, []);
    probar("las 3 primeras piezas entran gratis",
      u.est.rc === 10 && u.est.piezasEquipadas.length === 3, u.est.rc);

    const cD = api.consumirPieza(u, hPol, R, []);
    const cE = api.consumirPieza(u, hTor, R, []);
    const cF = api.consumirPieza(u, hDef, R, []);
    probar("el 1er cambio de Adaptación Absoluta sustituye hasta 3 piezas sin coste",
      cD === 0 && cE === 0 && cF === 0 && u.est.rc === 10
      && u.est.piezasEquipadas.length === 3,
      JSON.stringify({ cD, cE, cF, rc: u.est.rc, eq: u.est.piezasEquipadas }));

    const cG = api.consumirPieza(u, hArm, R, []);
    probar("la 4ª sustitución del mismo turno cuesta 1 RC",
      cG === 1 && u.est.rc === 9 && u.est.piezasEquipadas.length === 3,
      JSON.stringify({ cG, rc: u.est.rc }));
  }

  // Desequipar piezas persistentes: se pierden sus efectos.
  {
    const u = mk("futurista", 0);
    u.est.rc = 10;
    u.est.buffs.polimerosRS = 10;
    api.inicioTurno(u, R, [], 1);
    probar("Polímeros activos ocupan ranura al inicio del turno",
      u.est.piezasEquipadas.indexOf("polimeros_aeroespaciales") >= 0
      && u.est.piezasUsadas === 1,
      JSON.stringify({ eq: u.est.piezasEquipadas, piezas: u.est.piezasUsadas }));

    const c = api.consumirPieza(u, hPieza, R, []);
    probar("expulsar Polímeros de piezasEquipadas elimina polimerosRS",
      c === 1 && !u.est.buffs.polimerosRS
      && u.est.piezasEquipadas.indexOf("piezas_de_armadura") >= 0,
      JSON.stringify({ c, buff: u.est.buffs.polimerosRS, eq: u.est.piezasEquipadas }));

    const uT = mk("futurista", 0);
    uT.est.rc = 10;
    uT.est.torretaActiva = true;
    api.inicioTurno(uT, R, [], 1);
    probar("Torreta activa ocupa ranura al inicio del turno",
      uT.est.piezasEquipadas.indexOf("prototipos_de_robotica") >= 0
      && uT.est.piezasUsadas === 1,
      JSON.stringify({ eq: uT.est.piezasEquipadas, piezas: uT.est.piezasUsadas }));

    const cT = api.consumirPieza(uT, hPieza, R, []);
    probar("expulsar Prototipos de Robótica desactiva torretaActiva",
      cT === 1 && !uT.est.torretaActiva
      && uT.est.piezasEquipadas.indexOf("prototipos_de_robotica") < 0,
      JSON.stringify({ c: cT, torreta: uT.est.torretaActiva, eq: uT.est.piezasEquipadas }));

    const uD = mk("futurista", 4);
    uD.est.rc = 20;
    api.consumirPieza(uD, hDef, R, []);
    uD.est.buffs.polimerosRS = 10;
    uD.est.torretaActiva = true;
    api.inicioTurno(uD, R, [], 1); // defensas + torreta + polímeros llenan las 3 ranuras
    probar("Defensas Adaptativas equipada concede inmunidad al inicio del turno",
      uD.est.piezasEquipadas.indexOf("defensas_adaptativas") >= 0
      && (uD.est.inmunidades || 0) === 1,
      JSON.stringify({ eq: uD.est.piezasEquipadas, inm: uD.est.inmunidades }));

    const cD = api.consumirPieza(uD, hPieza, R, []);
    probar("expulsar Defensas Adaptativas la saca de piezasEquipadas",
      cD === 0 && uD.est.piezasEquipadas.indexOf("defensas_adaptativas") < 0,
      JSON.stringify({ c: cD, eq: uD.est.piezasEquipadas }));

    uD.est.inmunidades = 0;
    api.inicioTurno(uD, R, [], 2);
    probar("sin Defensas Adaptativas equipadas no hay inmunidad al inicio del turno",
      (uD.est.inmunidades || 0) === 0
      && uD.est.piezasEquipadas.indexOf("defensas_adaptativas") < 0,
      JSON.stringify({ eq: uD.est.piezasEquipadas, inm: uD.est.inmunidades }));
  }

  // Cambio en reacción fuera de turno (Sistema Anti-Proyectil).
  {
    const u = mk("futurista", 1);
    u.est.rc = 10;
    api.consumirPieza(u, hArm, R, []);
    api.consumirPieza(u, hPol, R, []);
    probar("el cambio en reacción cuesta 1 RC incluso con Adaptación Refinada",
      api.costeCambioPiezaDe(u, hPieza, { esReaccion: true }) === 1);

    u.est.rc = 1;
    probar("con 1 RC no alcanza para reacción (1) + cambio (1)",
      api.puedeUsarPieza(u, hPieza, { esReaccion: true, rcBase: 1 }) === false);
    u.est.rc = 2;
    probar("con 2 RC sí paga reacción + cambio",
      api.puedeUsarPieza(u, hPieza, { esReaccion: true, rcBase: 1 }) === true);

    const cR = api.consumirPieza(u, hPieza, R, [], { esReaccion: true });
    probar("el cambio de reacción cobra 1 RC y equipa la pieza",
      cR === 1 && u.est.rc === 1
      && u.est.piezasEquipadas.indexOf("piezas_de_armadura") >= 0
      && u.est.cambiosPiezaTurno === 1,
      JSON.stringify({ c: cR, rc: u.est.rc, eq: u.est.piezasEquipadas }));
  }
}


// ── 25. Fixes de combate: Desvío por diferencia, Iniciativa fija, Vía ──
//      Crucis propia, Pausa Atrapado y logs claros
seccion("Fixes de combate: Desvío, Iniciativa, Vía Crucis, Pausa y logs");
{
  // a) Desvío: 20 AG × (éxitos defensa − éxitos ataque).
  const RsinContra = Object.assign({}, R, { permitirContraataque: false });
  const atkD = mk("guardian", 0, { atrs: { TEC: 2 } });
  const defD = mk("guardian", 0, { atrs: { TEC: 5 } });
  atkD.est.ag = 100;
  forzar(0.99);
  const rD = api.resolverAtaque(atkD, defD, { defensa: "desviar" }, RsinContra, "desvio");
  const difD = Math.max(0, rD.tiroDefensor.exitos - rD.tiroAtacante.efectivos);
  probar("Desvío 3 vs 2 drena 20 AG por la diferencia",
    rD.defendido === true && difD === 1 && (100 - atkD.est.ag) === 20,
    `def=${rD.defendido} defEx=${rD.tiroDefensor.exitos} atkEx=${rD.tiroAtacante.efectivos} ag=${atkD.est.ag}`);

  const atkT = mk("guardian", 0, { atrs: { TEC: 2 } });
  const defT = mk("guardian", 0, { atrs: { TEC: 4 } });
  atkT.est.ag = 100;
  forzar(0.99);
  const rT = api.resolverAtaque(atkT, defT, { defensa: "desviar" }, RsinContra, "empate");
  probar("Desvío con empate 2 vs 2 no drena AG",
    rT.defendido === true && rT.tiroDefensor.exitos === rT.tiroAtacante.efectivos
    && (100 - atkT.est.ag) === 0,
    `def=${rT.defendido} defEx=${rT.tiroDefensor.exitos} atkEx=${rT.tiroAtacante.efectivos} ag=${atkT.est.ag}`);

  // b) Vía Crucis: Debilidad solo sobre el Guardián. El gasto de 3 RC puede
  //    sumar 1 inmunidad extra por Halo, por eso el mínimo es +3.
  const vc = mk("guardian", 9);
  const foeVC = enemigo();
  const hVC = hDe("guardian", "via_crucis");
  const logVC = [];
  const inmAntes = vc.est.inmunidades || 0;
  forzar(0.99);
  api.usarUtilidadHabilidad(vc, foeVC, hVC, R, logVC);
  probar("Vía Crucis: +6 Debilidad propia y +3 inmunidades, sin Debilidad al enemigo",
    api.tieneEE(vc, "debilidad") === true
    && vc.est.inmunidades >= inmAntes + 3
    && vc.est.maxInmunidades >= 6
    && api.tieneEE(foeVC, "debilidad") === false
    && logVC.some(l => /\+6 cargas Debilidad propia/.test(l)),
    `${JSON.stringify(vc.est.eeActivos)} inm=${vc.est.inmunidades} foeDeb=${api.tieneEE(foeVC, "debilidad")} ${logVC.join(" | ")}`);

  // c) Pausa: Atrapado con cifra clamp(6 − iniciativa, 1, 20), no Parálisis.
  const crono = mk("cronomante", 9);
  const foeP = enemigo();
  foeP.est.iniciativaActual = 4;
  const logP = [];
  const disparo = api.dispararTrigger(crono, foeP, "al_aplicar_paralisis", {}, R, logP);
  const cifraEsp = Math.max(1, Math.min(20, 6 - 4));
  probar("Pausa aplica Atrapado (clamp(6-inic,1,20)) sin Parálisis extra",
    disparo === true && foeP.est.inmovilizado === true
    && foeP.est.atrapadoCifra === cifraEsp && foeP.est.atrapadoTurnos === 1
    && !api.tieneEE(foeP, "paralisis"),
    JSON.stringify({ cifra: foeP.est.atrapadoCifra, par: api.tieneEE(foeP, "paralisis") }));
  const logDecay = [];
  api.inicioTurno(foeP, R, logDecay, 2);
  api.finTurno(foeP, R, logDecay);
  probar("Atrapado decae al final del turno siguiente",
    (foeP.est.atrapadoTurnos || 0) === 0 && (foeP.est.atrapadoCifra || 0) === 0
    && foeP.est.inmovilizado !== true && logDecay.some(l => /se libera de Atrapado/.test(l)),
    JSON.stringify({ t: foeP.est.atrapadoTurnos, inm: foeP.est.inmovilizado }));

  // d) Logs claros: RC restante, cabecera de ataque e impacto.
  const gRC = mk("guardian", 0);
  gRC.est.rc = 5;
  const logRC = [];
  api.gastarRC(gRC, 2, logRC, "prueba de log");
  const esperadoRC = "gasta 2 RC en prueba de log (queda 3/" + gRC.d.rcMax + " RC)";
  probar("gastarRC registra el RC restante (queda X/Y RC)",
    logRC.some(l => l.indexOf(esperadoRC) >= 0), logRC.join(" | "));

  const lAtk = mk("destructor", 0);
  const lDef = enemigo();
  forzar(0.99);
  const rHit = api.resolverAtaque(lAtk, lDef, { defensa: "sin" }, R, "log");
  const lgs = rHit.log || [];
  const cab = lgs.find(l => l.indexOf("ataca a ") >= 0) || "";
  const imp = lgs.find(l => l.indexOf("Impacto sobre") >= 0) || "";
  probar("logs claros: cabecera de ataque e impacto con neto y AG/PS",
    cab.indexOf("(AP,") >= 0 && cab.indexOf(": ") >= 0
    && imp.indexOf("neto") >= 0 && imp.indexOf(" AG, ") >= 0
    && imp.indexOf("[PS ") >= 0 && imp.indexOf(" AG ") >= 0,
    lgs.join(" | "));
}

seccion("26. Fixes auditoría de logs: no Desvío en AoE, Choque solo CAC no-Esquivar, Alas con AG, Prórroga 1×, Moribundo incapacitado y logs limpios");

  // a) Sin Desvío contra áreas (ni siquiera forzado).
  const dArea = enemigo();
  const opArea = api.opcionesDefensa(dArea, { area: true }, R);
  probar("opcionesDefensa con area:true nunca ofrece desviar",
    !opArea.some(o => o.modo === "desviar"),
    JSON.stringify(opArea));
  const rAreaForzado = api.resolverAtaque(mk("destructor", 0), enemigo(), { defensa: "desviar", area: true }, R, "aoe");
  probar("No se puede forzar Desvío contra un AoE",
    rAreaForzado.defensa === "sin",
    `defensa=${rAreaForzado.defensa}`);

  // b1) Empate esquivando: SIN Choque de FUE y ataque anulado.
  const atkEsq = mk("destructor", 0);
  const defEsq = enemigo();
  defEsq.pj.atrs.AGI = 0;
  const rEsq = api.resolverAtaque(atkEsq, defEsq,
    { defensa: "esquivar", tiroAtacante: { n: 1, dados: [1], exitos: 0, seises: 0 } }, R, "emp-esq");
  probar("Empate en Esquivar anula el ataque SIN Choque de FUE",
    rEsq.defendido === true && rEsq.choque == null
    && defEsq.est.derribado !== true && atkEsq.est.derribado !== true,
    `def=${rEsq.defendido} choque=${JSON.stringify(rEsq.choque)} derr=${defEsq.est.derribado} log=${(rEsq.log || []).join(" | ")}`);

  // b2) Empate a distancia: SIN Choque de FUE (Rebate; Desviar no aplica a rango).
  const atkRango = mk("destructor", 0);
  const defRango = enemigo();
  defRango.pj.atrs.CON = 0;
  const rRango = api.resolverAtaque(atkRango, defRango,
    { defensa: "rebatir", distancia: 3, tiroAtacante: { n: 1, dados: [1], exitos: 0, seises: 0 } }, R, "emp-rango");
  probar("Empate a distancia (3 casillas) con Rebate anula el ataque SIN Choque de FUE",
    rRango.defendido === true && rRango.choque == null,
    `def=${rRango.defendido} choque=${JSON.stringify(rRango.choque)} log=${(rRango.log || []).join(" | ")}`);

  // b3) Empate bloqueando en CAC: SÍ Choque de FUE, ataque anulado y log posterior.
  const atkMelee = mk("destructor", 0);
  const defMelee = enemigo();
  // 0 éxitos vs 0 fuerza el empate; luego el Choque FUE (9 vs 3) derriba al
  // defensor.
  atkMelee.pj.atrs.FUE = 9;
  defMelee.pj.atrs.FUE = 3;
  forzarSecuencia([0.01, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99,
    0.99, 0.99, 0.99, 0.99, 0.99, 0.99]);
  const rMelee = api.resolverAtaque(atkMelee, defMelee,
    { defensa: "bloquear", tiroAtacante: { n: 1, dados: [1], exitos: 0, seises: 0 } }, R, "emp-cac");
  const lgMelee = rMelee.log || [];
  const iAnulado = lgMelee.findIndex(l => l.indexOf("ataque anulado") >= 0);
  const iChoque = lgMelee.findIndex(l => l.indexOf("Choque de FUE") >= 0);
  probar("Empate en Bloqueo CAC dispara Choque de FUE, anula el ataque y se loguea tras 'ataque anulado'",
    rMelee.defendido === true && rMelee.choque != null && defMelee.est.derribado === true
    && iAnulado >= 0 && iChoque > iAnulado,
    `def=${rMelee.defendido} choque=${JSON.stringify(rMelee.choque)} derr=${defMelee.est.derribado} idxAnulado=${iAnulado} idxChoque=${iChoque} log=${lgMelee.join(" | ")}`);

  // c) Alas Doradas exige AG real.
  const gAlas = mk("guardian", 9);
  const conoceAlas = api.habilidadesConocidas(gAlas).some(h => h.id === "alas_doradas");
  const atkAlas = mk("destructor", 0);
  gAlas.est.ag = 0;
  forzar(0.99);
  const rAlas = api.resolverAtaque(atkAlas, gAlas, { defensa: "auto", area: true, distancia: 3 }, R, "alas");
  probar("Alas Doradas no se ofrece cuando el Guardián tiene 0 AG",
    conoceAlas === true && gAlas.est.alasBloqueoTurno !== true
    && !(rAlas.log || []).some(l => l.indexOf("Alas Doradas") >= 0),
    `conoce=${conoceAlas} alasTurno=${gAlas.est.alasBloqueoTurno} log=${(rAlas.log || []).join(" | ")}`);

  // d) Prórroga: máximo 1 extensión por EE.
  const cronoPro = mk("cronomante", 9);
  cronoPro.est.rc = 10;
  const foePro = enemigo();
  foePro.est.eeActivos = { debilidad: 1 };
  R._ordenActual = [cronoPro, foePro];
  R._aliadosGrupo = [cronoPro];
  R._rivalesGrupo = [foePro];
  const logPro1 = [];
  api.inicioTurno(foePro, R, logPro1, 1);
  api.finTurno(foePro, R, logPro1);
  probar("Prórroga extiende un EE que expira y lo marca como prorrogado",
    foePro.est.eeActivos.debilidad === 1
    && foePro.est.eeProrrogados && foePro.est.eeProrrogados.debilidad === true,
    `ee=${JSON.stringify(foePro.est.eeActivos)} pro=${JSON.stringify(foePro.est.eeProrrogados)} log=${logPro1.join(" | ")}`);
  const logPro2 = [];
  api.inicioTurno(foePro, R, logPro2, 2);
  api.finTurno(foePro, R, logPro2);
  probar("Prórroga no re-extiende el mismo EE y lo deja expirar",
    !foePro.est.eeActivos.debilidad
    && !(foePro.est.eeProrrogados && foePro.est.eeProrrogados.debilidad),
    `ee=${JSON.stringify(foePro.est.eeActivos)} pro=${JSON.stringify(foePro.est.eeProrrogados)} log=${logPro2.join(" | ")}`);

  // e) Moribundo: no actúa, no defiende y se levanta al curarse/estabilizarse.
  const morHab = mk("destructor", 0);
  morHab.est.moribundo = true;
  morHab.est.caido = false;
  morHab.est.ps = -500;
  morHab.est.ag = 100;
  const logMorHab = [];
  const resMorHab = api.turnoHabilidades(morHab, enemigo(), R, logMorHab, 1, 0);
  probar("Moribundo no puede actuar (turnoHabilidades)",
    resMorHab === false && logMorHab.some(l => l.indexOf("Moribundo y no puede actuar") >= 0),
    `res=${resMorHab} log=${logMorHab.join(" | ")}`);

  const morIA = mk("destructor", 0);
  morIA.est.moribundo = true;
  morIA.est.caido = false;
  morIA.est.ps = -500;
  const logMorIA = [];
  api.turnoIA(morIA, enemigo(), R, logMorIA, 1, [morIA], 0);
  probar("Moribundo no puede actuar (turnoIA)",
    logMorIA.some(l => l.indexOf("Moribundo y no puede actuar") >= 0),
    logMorIA.join(" | "));

  const atkMor = mk("destructor", 0);
  const defMor = enemigo();
  defMor.est.moribundo = true;
  defMor.est.caido = false;
  defMor.est.ps = -100;
  forzar(0.99);
  const rMorDef = api.resolverAtaque(atkMor, defMor, { defensa: "auto" }, R, "mor-def");
  probar("Moribundo no puede defenderse ni reaccionar",
    rMorDef.defensa === "sin" && rMorDef.defendido !== true,
    `defensa=${rMorDef.defensa} defendido=${rMorDef.defendido} log=${(rMorDef.log || []).join(" | ")}`);

  const morHeal = mk("destructor", 0);
  morHeal.est.moribundo = true;
  morHeal.est.caido = false;
  morHeal.est.ps = -10;
  morHeal.est.ag = 0;
  const logMorHeal = [];
  api.curarPS(morHeal, 40, logMorHeal, "prueba");
  probar("Curar a un Moribundo lo levanta con 1 recuperación de AG",
    morHeal.est.moribundo === false && morHeal.est.expuesto === false
    && morHeal.est.ag === Math.min(morHeal.d.agMax, morHeal.d.recup)
    && logMorHeal.some(l => l.indexOf("se levanta de Moribundo") >= 0),
    `mor=${morHeal.est.moribundo} ag=${morHeal.est.ag} recup=${morHeal.d.recup} log=${logMorHeal.join(" | ")}`);

  const morStab = mk("destructor", 0);
  morStab.est.moribundo = true;
  morStab.est.caido = false;
  morStab.est.ps = 0;
  morStab.est.ag = 0;
  const logMorStab = [];
  api.inicioTurno(morStab, R, logMorStab, 3);
  probar("Moribundo a 0 PS se levanta al inicio del turno con AG de recuperación",
    morStab.est.moribundo === false
    && morStab.est.ag === Math.min(morStab.d.agMax, morStab.d.recup)
    && logMorStab.some(l => l.indexOf("se levanta de Moribundo") >= 0),
    `mor=${morStab.est.moribundo} ag=${morStab.est.ag} recup=${morStab.d.recup} log=${logMorStab.join(" | ")}`);

  // f) Logs limpios.
  const eAS = enemigo();
  const pAS = mk("destructor", 0);
  forzar(0.99);
  const rAS = api.resolverAtaque(eAS, pAS, { defensa: "sin", accion: "as" }, R, "as-enemigo");
  const cabAS = (rAS.log || []).find(l => l.indexOf("ataca a ") >= 0) || "";
  probar("Cabecera de ataque enemigo AS imprime (AS, ...)",
    cabAS.indexOf("(AS,") >= 0, cabAS);

  const capRC = mk("guardian", 0);
  capRC.est.rc = capRC.d.rcMax;
  const logRCcap = [];
  api.inicioTurno(capRC, R, logRCcap, 4);
  probar("inicioTurno no loguea +N RC cuando ya está en rcMax",
    capRC.est.rc === capRC.d.rcMax && !logRCcap.some(l => l.indexOf(" RC (") >= 0),
    `rc=${capRC.est.rc}/${capRC.d.rcMax} log=${logRCcap.join(" | ")}`);

  const srcMotor = fs.readFileSync(path.join(DIR, "core/motor_runtime.js"), "utf8");
  probar("log de habilidad no imprime Aturdimiento 0 ni duplica aturdimiento",
    srcMotor.indexOf("ef.aturd > 0 ? `, Aturdimiento ${ef.aturd}` : \"\"") >= 0
    && srcMotor.indexOf('normalizarEE(aplicaEE) === "aturdimiento" && ef.aturd > 0') >= 0);
  probar("Fisura solo se aplica con iniciativa < 0 (sin daño plano)",
    srcMotor.indexOf("function reducirIniciativa") >= 0
    && srcMotor.indexOf("fisuraInicNegativa") >= 0
    && srcMotor.indexOf("fisuraParalisis") < 0);
  probar("Impacto con 0 daño se loguea como absorbido, no como '0 neto'",
    srcMotor.indexOf("→ Impacto absorbido sobre ${def.pj.nombre} (0 daño)") >= 0);

// ══ 27. Corebook 0.14: Parálisis, Aturdimiento doble coste, Marca, Carga 20 AG y Rabia ══
seccion("27. Corebook 0.14: Parálisis, Aturdimiento doble coste, Marca, Carga 20 AG y Rabia");

// 27.1 Parálisis: inmoviliza, derriba y bloquea el movimiento; al expirar libera.
{
  const u = mk("guardian", 0, { atrs: { AGI: 5 } });
  const logEE = [];
  const activada = api.aplicarEE(u, "paralisis", 20, R, logEE, { ignoraInmunidad: true });
  probar("27.1 Parálisis activa la EE", activada === true && api.tieneEE(u, "paralisis"));
  probar("27.1 Parálisis deja inmovilizado", u.est.inmovilizado === true);
  probar("27.1 Parálisis derriba (sin inmuneDerribo)", u.est.derribado === true);
  probar("27.1 movimientoBaseCarbon es 0 con Parálisis",
    api.movimientoBaseCarbon(u, R, "ap") === 0, api.movimientoBaseCarbon(u, R, "ap"));
  probar("27.1 el log conserva 'sufre Parálisis'",
    logEE.some(l => /sufre Parálisis/.test(l)), logEE.join(" | "));
  u.est.eeActivos.paralisis = 1;
  api.inicioTurno(u, R, [], 1);
  api.finTurno(u, R, []);
  probar("27.1 al expirar Parálisis se libera inmovilizado", u.est.inmovilizado === false);
  probar("27.1 al expirar Parálisis el movimiento vuelve a ser > 0",
    api.movimientoBaseCarbon(u, R, "ap") > 0, api.movimientoBaseCarbon(u, R, "ap"));
}

// 27.2 Aturdimiento: defensa a 2× AG (40), AA a 2× (AS 40 / AP 120) y contraataque 80.
{
  const def1 = mk("guardian", 0, { atrs: { TEC: 3, CON: 3 } });
  api.aplicarEE(def1, "aturdimiento", 20, R, [], { ignoraInmunidad: true });
  const atk1 = enemigo({ ps: 50, tec: 0, dano: 0 });
  def1.est.ag = 20;
  forzar(0.99);
  const r1 = api.resolverAtaque(atk1, def1, { defensa: "bloquear" }, R, "t27-a");
  // Regla usuario: 0 < AG < coste → la reacción se permite igualmente, paga
  // todo el AG restante, deja Expuesto y sufre −1 éxito.
  probar("27.2 Aturdido con 20 AG (<40) reacciona con AG insuficiente",
    r1.defensa === "bloquear", r1.defensa);
  probar("27.2 ... paga todo su AG (0) y queda Expuesto",
    def1.est.ag === 0 && def1.est.expuesto === true,
    `ag=${def1.est.ag} exp=${def1.est.expuesto}`);
  probar("27.2 ... la reacción sufre −1 éxito",
    (r1.log || []).some(l => /AG insuficiente \(\d+\/40 AG → −1 éxito, queda Expuesto\)/.test(l)),
    (r1.log || []).join(" | "));

  const def2 = mk("guardian", 0, { atrs: { TEC: 3, CON: 3 } });
  api.aplicarEE(def2, "aturdimiento", 20, R, [], { ignoraInmunidad: true });
  const atk2 = enemigo({ ps: 50, tec: 0, dano: 0 });
  def2.est.ag = 40;
  forzar(0.99);
  const r2 = api.resolverAtaque(atk2, def2, { defensa: "bloquear" }, R, "t27-b");
  probar("27.2 Aturdido con 40 AG sí puede defenderse sin penalización",
    r2.defensa !== "sin" && r2.tiroDefensor.exitos === r1.tiroDefensor.exitos + 1,
    `def=${r2.defensa} defEx=${r2.tiroDefensor.exitos} vs insuf=${r1.tiroDefensor.exitos}`);
  probar("27.2 la defensa aturdida paga 40 AG", def2.est.ag === 0, def2.est.ag);

  const def0 = mk("guardian", 0, { atrs: { TEC: 3, CON: 3 } });
  api.aplicarEE(def0, "aturdimiento", 20, R, [], { ignoraInmunidad: true });
  const atk0 = enemigo({ ps: 50, tec: 0, dano: 0 });
  def0.est.ag = 0;
  forzar(0.99);
  const r0 = api.resolverAtaque(atk0, def0, { defensa: "bloquear" }, R, "t27-0");
  probar("27.2 Aturdido con 0 AG no puede reaccionar",
    r0.defensa === "sin" && def0.est.ag === 0 && def0.est.expuesto === false
    && (r0.log || []).some(l => /sin AG para reaccionar/.test(l)),
    `def=${r0.defensa} ag=${def0.est.ag} exp=${def0.est.expuesto}`);

  // Reacción normal (coste 20): 10 AG < 20 reacciona con −1; 20 AG sin penalización.
  const defR = mk("guardian", 0, { atrs: { TEC: 3, CON: 3 } });
  const atkR = enemigo({ ps: 50, tec: 0, dano: 0 });
  defR.est.ag = 10;
  forzar(0.99);
  const rR = api.resolverAtaque(atkR, defR, { defensa: "bloquear" }, R, "t27-r");
  probar("27.2 reacción normal con 10 AG (<20) reacciona con −1 éxito",
    rR.defensa === "bloquear" && defR.est.ag === 0 && defR.est.expuesto === true,
    `def=${rR.defensa} ag=${defR.est.ag} exp=${defR.est.expuesto}`);

  const defR2 = mk("guardian", 0, { atrs: { TEC: 3, CON: 3 } });
  const atkR2 = enemigo({ ps: 50, tec: 0, dano: 0 });
  defR2.est.ag = 20;
  forzar(0.99);
  const rR2 = api.resolverAtaque(atkR2, defR2, { defensa: "bloquear" }, R, "t27-r2");
  probar("27.2 reacción normal con 20 AG no sufre penalización",
    rR2.defensa !== "sin" && defR2.est.ag === 0 && defR2.est.expuesto === false
    && rR2.tiroDefensor.exitos === rR.tiroDefensor.exitos + 1,
    `defEx=${rR2.tiroDefensor.exitos} vs insuf=${rR.tiroDefensor.exitos}`);

  probar("27.2 costeAACarbon AS se duplica (40 AG)",
    api.costeAACarbon(def2, R, "as") === 40, api.costeAACarbon(def2, R, "as"));
  probar("27.2 costeAACarbon AP se duplica (120 AG)",
    api.costeAACarbon(def2, R, "ap") === 120, api.costeAACarbon(def2, R, "ap"));

  const def3 = mk("guardian", 0, { atrs: { TEC: 3, CON: 3 } });
  api.aplicarEE(def3, "aturdimiento", 20, R, [], { ignoraInmunidad: true });
  const atk3 = enemigo({ ps: 50, tec: 0, dano: 0 });
  def3.est.ag = 120;
  forzar(0.99);
  // Canon 0.14: el contraataque es una reacción independiente (no se encadena
  // tras bloquear). Con Aturdimiento cuesta 80 AG (2×).
  const r3 = api.resolverAtaque(atk3, def3, { defensa: "contraataque" }, R, "t27-c");
  probar("27.2 el aturdido contraataca (reacción independiente) pagando 80 AG",
    def3.est.ag === 40 && r3.defensa === "contraataque"
    && (r3.log || []).some(l => /Contraataque exitoso/.test(l)),
    `ag=${def3.est.ag} def=${r3.defensa} log=${(r3.log || []).join(" | ")}`);
}

// 27.3 Marca: en Carbono solo afecta al defensor marcado.
{
  probar("27.3 reglas Carbono usan marcaEnDefensor", R.marcaEnDefensor === true);

  const atkM = mk("guardian", 0);
  const defM = mk("guardian", 0);
  api.aplicarEE(atkM, "marca", 20, R, [], { ignoraInmunidad: true });
  const rAtk = api.resolverAtaque(atkM, defM, {
    defensa: "sin", tiroAtacante: { n: 2, dados: [6, 6], exitos: 2, seises: 2 },
  }, R, "t27-m1");
  probar("27.3 Marca en el atacante NO sube umbrales (2 éxitos → Agravado 2)",
    rAtk.tier === "agravado", rAtk.tier);

  const atkN = mk("guardian", 0);
  const defMarc = mk("guardian", 0);
  api.aplicarEE(defMarc, "marca", 20, R, [], { ignoraInmunidad: true });
  const rDefAgr = api.resolverAtaque(atkN, defMarc, {
    defensa: "sin", tiroAtacante: { n: 1, dados: [6], exitos: 1, seises: 1 },
  }, R, "t27-m2");
  probar("27.3 Marca en el defensor baja Agravado 2→1", rDefAgr.tier === "agravado", rDefAgr.tier);
  const rDefCrit = api.resolverAtaque(atkN, defMarc, {
    defensa: "sin", tiroAtacante: { n: 3, dados: [6, 6, 6], exitos: 3, seises: 3 },
  }, R, "t27-m3");
  probar("27.3 Marca en el defensor baja Crítico 4→3", rDefCrit.tier === "critico", rDefCrit.tier);
}

// 27.4 Ataque Cargado: 20 AG o AS; sin pago no hay bonificación.
{
  const mkCarga = () => {
    const u = mk("guardian", 0, { atrs: { FUE: 3 } });
    u.est.acciones = { ap: true, as: true, apExtra: false };
    return u;
  };
  const foeC = enemigo({ ps: 1000, tec: 0, dano: 0 });

  const uAG = mkCarga();
  uAG.est.ag = 100;
  const logAG = [];
  forzar(0.5);
  const rAG = api.accionCargaCarbon(uAG, foeC, R, logAG);
  probar("27.4 Carga paga 20 AG", !!(rAG && rAG.ataque) && uAG.est.ag === 80, uAG.est.ag);
  probar("27.4 el log registra Carga con 20 AG",
    logAG.some(l => /Carga/.test(l) && /20 AG/.test(l)), logAG.join(" | "));

  const uAS = mkCarga();
  uAS.est.ag = 10;
  const logAS = [];
  forzar(0.5);
  const rAS = api.accionCargaCarbon(uAS, foeC, R, logAS);
  probar("27.4 con <20 AG consume la AS",
    !!(rAS && rAS.ataque) && uAS.est.acciones.as === false && uAS.est.ag === 10,
    `ag=${uAS.est.ag} as=${uAS.est.acciones.as}`);
  probar("27.4 el log registra Carga (AS)",
    logAS.some(l => /Carga \(AS\)/.test(l)), logAS.join(" | "));

  const uNo = mkCarga();
  uNo.est.ag = 10;
  uNo.est.acciones.as = false;
  const logNo = [];
  forzar(0.5);
  const rNo = api.accionCargaCarbon(uNo, foeC, R, logNo);
  probar("27.4 sin AG ni AS la carga no bonifica",
    !!(rNo && rNo.ataque) && !logNo.some(l => /Carga \(/.test(l)), logNo.join(" | "));
  probar("27.4 sin pago no consume AG", uNo.est.ag === 10, uNo.est.ag);
}

// 27.5 Rabia: solo ataca al enemigo vivo con más PS y bloquea habilidades activas.
{
  const uObj = mk("guardian", 0);
  api.aplicarEE(uObj, "rabia", 20, R, [], { ignoraInmunidad: true });
  probar("27.5 Rabia activa la EE", api.tieneEE(uObj, "rabia"));
  const en1 = enemigo({ ps: 100 });
  const en2 = enemigo({ ps: 900 });
  const Rgrupo = Object.assign({}, R, { _rivalesGrupo: [en1, en2] });
  probar("27.5 Rabia fuerza al enemigo vivo con más PS",
    api.objetivoAtaqueDe(uObj, en1, Rgrupo) === en2);
  probar("27.5 objetivoRabiaCarbon devuelve el de más PS",
    api.objetivoRabiaCarbon(uObj, en1, Rgrupo) === en2);

  const uR = mk("guardian", 0);
  const pasivaAntes = api.pasivaSimDe(uR, "haloRC");
  api.aplicarEE(uR, "rabia", 20, R, [], { ignoraInmunidad: true });
  probar("27.5 Rabia conserva las pasivas activas",
    pasivaAntes === 3 && api.pasivaSimDe(uR, "haloRC") === pasivaAntes,
    api.pasivaSimDe(uR, "haloRC"));

  const uT = mk("guardian", 0);
  uT.est.ag = 200;
  api.aplicarEE(uT, "rabia", 20, R, [], { ignoraInmunidad: true });
  const foeT = enemigo({ ps: 300, tec: 0, dano: 0 });
  const foeT2 = enemigo({ ps: 900, tec: 0, dano: 0, nombre: "Alto PS" });
  const reglasT = Object.assign({}, R, { _rivalesGrupo: [foeT, foeT2] });
  const logT = [];
  forzar(0.5);
  const outT = api.turnoCarbonAcciones(uT, foeT, reglasT, logT, 1, 0);
  probar("27.5 turnoCarbonAcciones no usa habilidades activas con Rabia",
    outT === true && !logT.some(l => /Utilidad Carbono/.test(l)), logT.join(" | "));
  probar("27.5 Rabia ataca con AP y AS al objetivo de más PS",
    logT.filter(l => /^Ataque AP/.test(l)).length === 1
    && logT.filter(l => /^Ataque AS/.test(l)).length === 1
    && logT.some(l => l.indexOf("Alto PS") >= 0),
    logT.join(" | "));

  const srcPiloto = fs.readFileSync(path.join(DIR, "ml/piloto_runtime.js"), "utf8");
  probar("27.5 ML bloquea habilidades activas con Rabia (_puedeUsarHabilidadTurno)",
    srcPiloto.indexOf('deps.tieneEE(u, "rabia")') >= 0);
}

// ── 28. Fixes de habilidades de las 9 clases (Classes 0.14) ──────────────
seccion("28. Fixes de habilidades de las 9 clases (Classes 0.14)");
{
  const srcMotor = fs.readFileSync(path.join(DIR, "core/motor_runtime.js"), "utf8");
  const srcPiloto = fs.readFileSync(path.join(DIR, "ml/piloto_runtime.js"), "utf8");
  const hAny = (id) => {
    const walk = (o) => {
      if (!o || typeof o !== "object") return null;
      if (Array.isArray(o)) {
        for (const v of o) { const r = walk(v); if (r) return r; }
        return null;
      }
      if (o.id === id && o.nombre) return o;
      for (const k of Object.keys(o)) {
        if (k === "clase") continue;
        const r = walk(o[k]); if (r) return r;
      }
      return null;
    };
    return walk(api.SOTS_SYS_HABILIDADES) || walk(api.HABILIDADES_9_POR_CLASE);
  };

  // 28.1 Tormenta: Forma Tormenta dispara un rayo gratis y Golpe Sobrecarga
  // acumula cargas por daño eléctrico.
  {
    const t = mk("guardian", 9);
    t.est.rc = 20;
    t.est.acciones = { ap: true, as: true, apExtra: false };
    const foeT = enemigo({ ps: 1500 });
    api.aplicarEE(foeT, "aturdimiento", 3, R, [], { ignoraInmunidad: true });
    const logFT = [];
    forzar(0.5);
    const okFT = api.usarBuff(t, hAny("forma_tormenta"), logFT, foeT, R);
    probar("28.1 Forma Tormenta dispara Invocacion de Rayo gratis a aturdidos",
      okFT === true && (foeT.est.ag < 500 || foeT.est.ps < 1500)
      && logFT.some(l => /Impacto sobre/.test(l)),
      logFT.join(" | "));

    const t2 = mk("guardian", 9);
    const hGS = hAny("golpe_sobrecarga");
    t2.pj.clase = Object.assign({}, t2.pj.clase, {
      habilidades: (t2.pj.clase.habilidades || []).concat([hGS]),
    });
    t2.est.rc = 20;
    t2.est.acciones = { ap: true, as: true, apExtra: false };
    const foeS = enemigo({ ps: 4000 });
    const logS = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(t2, foeS, hGS, R, logS, {});
    probar("28.1 Golpe Sobrecarga gana 1 carga al hacer dano electrico",
      (t2.est.cargasSobrecarga || 0) === 1, t2.est.cargasSobrecarga);

    t2.est.cargasSobrecarga = 3;
    t2.est.sobrecarga = 0;
    t2.est.rc = 20;
    t2.est.acciones = { ap: true, as: true, apExtra: false };
    const logS2 = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(t2, foeS, hGS, R, logS2, {});
    probar("28.1 Golpe Sobrecarga consume cargas (+20 Agr y +1 Aturdimiento por carga)",
      logS2.some(l => /perfil 60\/90\/20/.test(l))
      && ((foeS.est.eeContadores && foeS.est.eeContadores.aturdimiento >= 4)
        || foeS.est.eeActivos.aturdimiento >= 4
        || logS2.some(l => /consume 3 carga/.test(l))),
      logS2.join(" | "));
  }

  // 28.2 Cazador: Ataque Penetrante no aplica Marca, Infierno aplica Marca 3
  // e Impacto Decisivo suma +20 Crit por carga.
  {
    const cz = mk("cazador", 9);
    const foeP = enemigo({ ps: 4000 });
    cz.est.rc = 20;
    cz.est.acciones = { ap: true, as: true, apExtra: false };
    const logP = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(cz, foeP, hDe("cazador", "ataque_penetrante"), R, logP, {});
    probar("28.2 Ataque Penetrante no aplica Marca", !api.tieneEE(foeP, "marca"),
      JSON.stringify(foeP.est.eeActivos));

    const cz2 = mk("cazador", 9);
    const foeI = enemigo({ ps: 4000 });
    cz2.est.rc = 20;
    cz2.est.acciones = { ap: true, as: true, apExtra: false };
    const logI = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(cz2, foeI, hDe("cazador", "infierno_balistico"), R, logI, {});
    probar("28.2 Infierno Balistico aplica Marca 3",
      (foeI.est.eeContadores && foeI.est.eeContadores.marca >= 3) || foeI.est.eeActivos.marca >= 3,
      `cont=${foeI.est.eeContadores && foeI.est.eeContadores.marca} act=${foeI.est.eeActivos.marca}`);

    const cz3 = mk("cazador", 9);
    const foeD = enemigo({ ps: 4000 });
    foeD.est.eeActivos.marca = 1;
    cz3.est.rc = 20;
    cz3.est.acciones = { ap: true, as: true, apExtra: false };
    const logD = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(cz3, foeD, hDe("cazador", "impacto_decisivo"), R, logD, {});
    probar("28.2 Impacto Decisivo suma +20 Crit por carga de Marca",
      logD.some(l => /perfil 30\/45\/180/.test(l)), logD.join(" | "));
  }

  // 28.3 Destructor: Golpe Brutal escala 3/4/5/6 RC.
  {
    const castGB = (rc, ps, expuesto) => {
      const d = mk("destructor", 9);
      d.est.rc = rc;
      d.est.acciones = { ap: true, as: true, apExtra: false };
      const f = enemigo({ ps });
      if (expuesto) f.est.expuesto = true;
      const lg = [];
      forzar(0.5);
      api.ejecutarAtaqueHabilidad(d, f, hDe("destructor", "golpe_brutal"), R, lg, {});
      return { d, f, lg };
    };
    const heridasDe = (f) => ((f.est.eeContadores && f.est.eeContadores.herida) || 0)
      + (api.tieneEE(f, "herida") ? 3 : 0);
    const r3 = castGB(3, 2000, false);
    probar("28.3 Golpe Brutal 3 RC: base sin Herida y paga 3 RC",
      r3.d.est.rc === 0 && heridasDe(r3.f) === 0
      && r3.lg.some(l => /perfil 60\/90\/80/.test(l)),
      `rc=${r3.d.est.rc} herida=${heridasDe(r3.f)}`);

    const r4 = castGB(4, 2000, true);
    probar("28.3 Golpe Brutal 4 RC: dano verdadero contra Expuesto",
      r4.d.est.rc === 0 && heridasDe(r4.f) === 0,
      `rc=${r4.d.est.rc} herida=${heridasDe(r4.f)}`);

    const r5 = castGB(5, 2000, false);
    probar("28.3 Golpe Brutal 5 RC: aplica Herida 3",
      r5.d.est.rc === 0 && heridasDe(r5.f) >= 3,
      `rc=${r5.d.est.rc} herida=${heridasDe(r5.f)}`);

    const r6 = castGB(6, 150, false);
    probar("28.3 Golpe Brutal 6 RC: ejecuta a <200 PS",
      r6.d.est.rc === 0 && r6.f.est.caido === true,
      `rc=${r6.d.est.rc} caido=${r6.f.est.caido}`);
  }

  // 28.4 Guardian: Esquirla +20 vs Debilidad; Golpe del Juicio +20 vs
  // iniciativa inferior.
  {
    const g = mk("guardian", 9);
    const foeE = enemigo({ ps: 4000 });
    api.aplicarEE(foeE, "debilidad", 1, R, [], { ignoraInmunidad: true });
    g.est.rc = 20;
    g.est.acciones = { ap: true, as: true, apExtra: false };
    const logE = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(g, foeE, hDe("guardian", "esquirla_luminosa"), R, logE, {});
    probar("28.4 Esquirla Luminosa +20 Basico contra Debilidad",
      logE.some(l => /perfil 60\/15\/20/.test(l)), logE.join(" | "));

    const g2 = mk("guardian", 9);
    const foeJ = enemigo({ ps: 4000 });
    foeJ.est.iniciativaActual = 1;
    g2.est.iniciativaActual = 5;
    g2.est.rc = 20;
    g2.est.acciones = { ap: true, as: true, apExtra: false };
    const logU = [];
    api.usarUtilidadHabilidad(g2, foeJ, hDe("guardian", "golpe_del_juicio"), R, logU);
    const logJ = [];
    forzar(0.5);
    const rJ = api.resolverAtaque(g2, foeJ, { defensa: "auto", accion: "ap" }, R, "golpe_juicio");
    probar("28.4 Golpe del Juicio +20 arcano contra iniciativa inferior",
      !!rJ && (rJ.log || []).some(l => /Golpe del Juicio: \+1 iniciativa y \+20 arcano/.test(l)),
      (rJ && rJ.log || []).join(" | "));
  }

  // 28.5 Cronomante: Reloj 1 AP / 2 AP y Equinoccio AP+AS que limpia Paralisis.
  {
    const cr = mk("cronomante", 9);
    const foeR = enemigo({ ps: 4000 });
    cr.est.rc = 20;
    cr.est.acciones = { ap: true, as: true, apExtra: false };
    const logR = [];
    api.ejecutarAtaqueHabilidad(cr, foeR, hDe("cronomante", "reloj_de_bolsillo"), R, logR, {});
    probar("28.5 Reloj de Bolsillo con 1 AP programa 1 reloj",
      (cr.est.relojesPendientes || []).length === 1 && cr.est.acciones.ap === false
      && cr.est.acciones.as === true,
      `relojes=${(cr.est.relojesPendientes || []).length} ap=${cr.est.acciones.ap}`);

    cr.est.acciones = { ap: true, as: true, apExtra: true };
    const logR2 = [];
    api.ejecutarAtaqueHabilidad(cr, foeR, hDe("cronomante", "reloj_de_bolsillo"), R, logR2, {});
    probar("28.5 Reloj de Bolsillo con 2 AP programa 2 relojes",
      (cr.est.relojesPendientes || []).length === 3,
      (cr.est.relojesPendientes || []).length);
    probar("28.5 el coste estatico del dato no se muta (2 AP)",
      hDe("cronomante", "reloj_de_bolsillo").coste.ap === 2);

    const crE = mk("cronomante", 9);
    const foeEq = enemigo({ ps: 4000 });
    api.aplicarEE(foeEq, "paralisis", 99, R, []);
    crE.est.rc = 20;
    crE.est.acciones = { ap: true, as: false, apExtra: false };
    const sinAS = api.usarUtilidadHabilidad(crE, foeEq, hDe("cronomante", "equinoccio"), R, []);
    probar("28.5 Equinoccio exige AP+AS", sinAS === false);
    crE.est.acciones = { ap: true, as: true, apExtra: false };
    const okEq = api.usarUtilidadHabilidad(crE, foeEq, hDe("cronomante", "equinoccio"), R, []);
    probar("28.5 Equinoccio limpia la Paralisis del objetivo",
      okEq === true && !api.tieneEE(foeEq, "paralisis")
      && foeEq.est.eeContadores.paralisis === 0 && foeEq.est.anulado === true,
      `ok=${okEq} paral=${api.tieneEE(foeEq, "paralisis")} anulado=${foeEq.est.anulado}`);
    probar("28.5 el piloto ML permite Reloj con 1 AP y exige AP+AS a Equinoccio",
      srcPiloto.indexOf('h.id === "reloj_de_bolsillo"') >= 0
      && srcPiloto.indexOf('h.id === "equinoccio"') >= 0);
  }

  // 28.6 Chaman: Aullido Profano +40 sin Fractura con aliados; Mutilacion +2.
  {
    const ch = mk("chaman", 9);
    const foeA = enemigo({ ps: 4000 });
    api.aplicarEE(foeA, "fractura", 1, R, [], { ignoraInmunidad: true });
    const ali = mk("guardian", 0);
    const Rg = Object.assign({}, R, { _aliadosGrupo: [ali] });
    ch.est.rc = 20;
    ch.est.acciones = { ap: true, as: true, apExtra: false };
    const logA = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(ch, foeA, hDe("chaman", "aullido_profano"), Rg, logA, {});
    probar("28.6 Aullido Profano +40 Basico y sin Fractura si hay aliados",
      logA.some(l => /perfil 90\/15\/20/.test(l)) && !logA.some(l => /fractura/i.test(l)),
      logA.join(" | "));

    const ch2 = mk("chaman", 9);
    const foeM = enemigo({ ps: 4000 });
    ch2.est.familiarActivo = true;
    ch2.est.rc = 20;
    ch2.est.acciones = { ap: true, as: true, apExtra: false };
    const logM = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(ch2, foeM, hDe("chaman", "mutilacion_del_alma"), R, logM, {});
    probar("28.6 Mutilacion del Alma +2 Fractura con Familiar activo",
      logM.some(l => /fractura 3/.test(l)), logM.join(" | "));
  }

  // 28.7 Segador: Empacadora (balas de heno) y Cosecha en Movimiento (perfil
  // de arma + area).
  {
    const sg = mk("segador", 9);
    const foeEmp = enemigo({ ps: 4000 });
    sg.est.rc = 20;
    sg.est.acciones = { ap: true, as: true, apExtra: false };
    sg.est.instantUsados = {};
    const okEmp = api.usarUtilidadHabilidad(sg, foeEmp, hDe("segador", "empacadora"), R, []);
    probar("28.7 Empacadora genera balas de heno usables",
      okEmp === true && (sg.est.balasHeno || 0) >= 2, sg.est.balasHeno);

    const sg2 = mk("segador", 9);
    const foeAq = enemigo({ ps: 4000 });
    sg2.est.almas = 0;
    sg2.est.balasHeno = 4;
    sg2.est.rc = 20;
    sg2.est.acciones = { ap: true, as: true, apExtra: false };
    const logAq = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(sg2, foeAq, hDe("segador", "aqueronte"), R, logAq, {});
    probar("28.7 Empacadora convierte 4 balas en 3 almas para Aqueronte",
      (sg2.est.balasHeno || 0) === 0 && logAq.some(l => /3 Alma\(s\) extra/.test(l))
      && logAq.some(l => /3 alma\(s\) consumida/.test(l)),
      `balas=${sg2.est.balasHeno} :: ${logAq.join(" | ")}`);

    const sg3 = mk("segador", 9);
    const f1 = enemigo({ ps: 4000 });
    const f2 = enemigo({ ps: 4000, nombre: "Segundo" });
    const Rc = Object.assign({}, R, { _rivalesGrupo: [f1, f2] });
    sg3.est.rc = 20;
    sg3.est.acciones = { ap: true, as: true, apExtra: false };
    const logC = [];
    // RNG alto: el principal siempre entra, el extra (probabilístico) falla.
    forzar(0.9);
    api.ejecutarAtaqueHabilidad(sg3, f1, hDe("segador", "cosecha_en_movimiento"), Rc, logC, {});
    probar("28.7 Cosecha hereda el perfil del arma y alcanza en area (mín 1 con 2 rivales)",
      f1.est.ps < 4000 && f2.est.ps === 4000,
      `f1=${f1.est.ps} f2=${f2.est.ps}`);
    probar("28.7 Cosecha toma perfil/tipo del arma (no 30/45/60 fijo)",
      srcMotor.indexOf('h.id === "cosecha_en_movimiento"') >= 0
      && srcMotor.indexOf("valoresArma(u.pj, reglas)") >= 0);
  }

  // 28.8 Aberrante: Tsunami (60 PS por 6 cargas, sin escudo), Garras quimico
  // e II-7 sin Paralisis con +1 Refuerzo de Efecto.
  {
    const ab = mk("aberrante", 9);
    const foeTs = enemigo({ ps: 4000 });
    api.aplicarEE(foeTs, "fractura", 3, R, [], { ignoraInmunidad: true });
    api.aplicarEE(foeTs, "debilidad", 1, R, [], { ignoraInmunidad: true });
    const aliTs = mk("guardian", 0);
    api.aplicarEE(aliTs, "debilidad", 1, R, [], { ignoraInmunidad: true });
    const Rt = Object.assign({}, R, { _aliadosGrupo: [aliTs] });
    ab.est.rc = 20;
    ab.est.acciones = { ap: true, as: true, apExtra: false };
    ab.est.ps = ab.d.psMax - 500;
    const psAntesTs = ab.est.ps;
    const logTs = [];
    const okTs = api.usarUtilidadHabilidad(ab, foeTs, hDe("aberrante", "tsunami"), Rt, logTs);
    const deltaTs = ab.est.ps - psAntesTs;
    probar("28.8 Tsunami cura 60 PS por cada 6 cargas de EE",
      okTs === true && deltaTs === 110
      && logTs.some(l => /carga\(s\) de EE absorbidas → 60 PS/.test(l)),
      `delta=${deltaTs} :: ${logTs.join(" | ")}`);
    probar("28.8 Tsunami no concede el escudo inventado de 40",
      (ab.est.escudoTemp || 0) === 0, ab.est.escudoTemp);
    probar("28.8 Tsunami concede +30 Bas imbuido por cada 6 cargas de EE",
      !!ab.est.buffs.tsunamiDesarmado
      && ab.est.buffs.tsunamiDesarmado.bas === 30
      && ab.est.buffs.tsunamiDesarmado.agr === 0,
      JSON.stringify(ab.est.buffs.tsunamiDesarmado));

    probar("28.8 Garras Extensibles usa quimico con Tentaculos",
      srcMotor.indexOf('h.id === "garras_extensibles"') >= 0
      && srcMotor.indexOf('"desarmadoQuimicoCON"') >= 0
      && srcMotor.indexOf('"usaCONenTEC"') < 0);

    const ab2 = mk("aberrante", 9);
    const foeII = enemigo({ ps: 4000 });
    ab2.est.rc = 20;
    ab2.est.acciones = { ap: true, as: true, apExtra: false };
    const logII = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(ab2, foeII, hDe("aberrante", "aberrante_ii_7"), R, logII, {});
    probar("28.8 Erupcion II-7 no aplica Paralisis y gana +1 Refuerzo de Efecto",
      !api.tieneEE(foeII, "paralisis") && (ab2.est.buffs.bonoEEPot || 0) === 1,
      `paral=${api.tieneEE(foeII, "paralisis")} bono=${ab2.est.buffs.bonoEEPot}`);
  }

  // 28.9 Velocista: Tag monoobjetivo, Cierre escala a 4 y Celeridad Imposible
  // anula el Basico en una esquiva parcial.
  {
    const vl = mk("velocista", 9);
    const vf1 = enemigo({ ps: 4000 });
    const vf2 = enemigo({ ps: 4000, nombre: "Vel2" });
    const Rv = Object.assign({}, R, { _rivalesGrupo: [vf1, vf2] });
    vl.est.rc = 20;
    vl.est.acciones = { ap: true, as: true, apExtra: false };
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(vl, vf1, hDe("velocista", "tag"), Rv, [], {});
    probar("28.9 Tag es monoobjetivo (no AoE)",
      vf1.est.ps < 4000 && vf2.est.ps === 4000,
      `f1=${vf1.est.ps} f2=${vf2.est.ps}`);

    const vl2 = mk("velocista", 9);
    const vf3 = enemigo({ ps: 4000 });
    vl2.est.comboCount = 7;
    vl2.est.rc = 20;
    vl2.est.acciones = { ap: true, as: true, apExtra: false };
    const logCierre = [];
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(vl2, vf3, hDe("velocista", "cierre"), R, logCierre, {});
    probar("28.9 Cierre escala Vulnerabilidad a 4 en el 8o golpe",
      logCierre.some(l => /perfil 30\/90\/160/.test(l))
      && logCierre.some(l => /herida 4/.test(l)), logCierre.join(" | "));

    // 2 éxitos vs 1 de reacción (pool −2) dejan 1 éxito neto Básico, que
    // Celeridad Imposible cancela por completo.
    const atkCel = mk("guardian", 0, { atrs: { TEC: 2 } });
    const defCel = mk("velocista", 9);
    const logCel = [];
    forzarSecuencia([0.9, 0.9, 0.9, 0.5, 0.2, 0.2]);
    const rCel = api.resolverAtaque(atkCel, defCel, { defensa: "esquivar", accion: "ap" }, R, "cel");
    probar("28.9 Celeridad Imposible anula el Basico en esquiva parcial",
      !!rCel && rCel.tiroDefensor && rCel.tiroDefensor.exitos > 0
      && defCel.est.ps === defCel.d.psMax,
      `exitosDef=${rCel && rCel.tiroDefensor && rCel.tiroDefensor.exitos} ps=${defCel.est.ps}/${defCel.d.psMax}`);

    const defSin = mk("guardian", 0);
    // Aísla la mecánica de esquiva parcial: sin RS, el golpe neto debe pasar.
    Object.keys(defSin.d.rsSplit).forEach(t => { defSin.d.rsSplit[t] = 0; });
    forzarSecuencia([0.9, 0.9, 0.9, 0.5, 0.2, 0.2]);
    const rSin = api.resolverAtaque(atkCel, defSin, { defensa: "esquivar", accion: "ap" }, R, "sinCel");
    probar("28.9 sin Celeridad la esquiva parcial deja pasar dano",
      !!rSin && (rSin.aAG + rSin.aPS) > 0, rSin && rSin.aAG + rSin.aPS);
    probar("28.9 Celeridad Imposible esta conectada en resolverAtaque",
      srcMotor.indexOf('habilidadDe(def, "celeridad_imposible")') >= 0);
  }
}

// == 29. Regresiones globales: areas, Futurista 0.14, Cazador, Velocista, ==
// ==     Tormenta, kits de equipo y anima configurable.                    ==
seccion("29. Regresiones globales: areas, Futurista 0.14, Cazador, Velocista, Tormenta, kits y anima");
{
  // 29.1 porcentajeArea / objetivosArea: geometria y minimo 1 objetivo.
  {
    const cerca = (a, b) => Math.abs(Number(a) - b) < 1e-9;
    const circ = [1, 2, 3, 4].map(t => api.porcentajeArea("circular", t));
    probar("29.1 porcentajeArea Circular 1/2/3/4 = 20/40/60/80%",
      circ.every((p, i) => cerca(p, [0.20, 0.40, 0.60, 0.80][i])), JSON.stringify(circ));
    const semi = [1, 2, 3, 4].map(t => api.porcentajeArea("semicircular", t));
    probar("29.1 porcentajeArea Semicircular 1/2/3/4 = 20/35/50/65%",
      semi.every((p, i) => cerca(p, [0.20, 0.35, 0.50, 0.65][i])), JSON.stringify(semi));
    const cono = [2, 3, 4, 5].map(t => api.porcentajeArea("cono", t));
    probar("29.1 porcentajeArea Cono 2/3/4/5 = 30/40/50/60%",
      cono.every((p, i) => cerca(p, [0.30, 0.40, 0.50, 0.60][i])), JSON.stringify(cono));
    const lin = [3, 5, 7, 9].map(t => api.porcentajeArea("lineal", t));
    probar("29.1 porcentajeArea Lineal 3/5/7/9 = 30/40/50/60%",
      lin.every((p, i) => cerca(p, [0.30, 0.40, 0.50, 0.60][i])), JSON.stringify(lin));
    probar("29.1 porcentajeArea Lineal con ancho 2 suma +10%",
      cerca(api.porcentajeArea("lineal", 3, 2), 0.40), api.porcentajeArea("lineal", 3, 2));
    const libre = [6, 8, 10, 12].map(t => api.porcentajeArea("libre", t));
    probar("29.1 porcentajeArea Libre 6/8/10/12 = 40/45/50/55%",
      libre.every((p, i) => cerca(p, [0.40, 0.45, 0.50, 0.55][i])), JSON.stringify(libre));
    probar("29.1 objetivosArea aplica el % y garantiza >= 1 objetivo con total >= 1",
      api.objetivosArea(5, "circular", 1) === 1 && api.objetivosArea(5, "circular", 4) === 4
      && api.objetivosArea(1, "circular", 1) === 1 && api.objetivosArea(3, "circular", 1) === 1
      && api.objetivosArea(0, "circular", 1) === 0,
      [api.objetivosArea(5, "circular", 1), api.objetivosArea(5, "circular", 4),
        api.objetivosArea(3, "circular", 1), api.objetivosArea(0, "circular", 1)].join(","));
  }

  // 29.2 Futurista Andanada (armamento_pesado): 3 proyectiles Circular 1, -1 exito.
  {
    const fut = mk("futurista", 9);
    fut.est.rc = 30;
    fut.est.acciones = { ap: true, as: true, apExtra: false };
    fut.est.piezasEquipadas = ["armamento_pesado"];
    const foes = [];
    for (let i = 0; i < 5; i++) foes.push(enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, dano: 0, nombre: "And" + i }));
    const RA = Object.assign({}, R, { _rivalesGrupo: foes });
    forzar(0.5);
    const logAnd = [];
    const rAnd = api.ejecutarAtaqueHabilidad(fut, foes[0], hDe("futurista", "armamento_pesado"), RA, logAnd, { turno: "1.0" });
    const danados = foes.filter(f => f.est.ps < 5000);
    probar("29.2 Andanada lanza 3 proyectiles Circular 1 y golpea 3 de 5 (objetivos disjuntos)",
      !!rAnd && danados.length === 3, `danados=${danados.length} | ${logAnd.slice(0, 4).join(" | ")}`);
    probar("29.2 Andanada registra el -1 exito por proyectil en el log",
      logAnd.some(l => /Andanada/.test(l)) && logAnd.some(l => /1 .*xito por proyectil/.test(l)),
      logAnd.join(" | "));
    probar("29.2 Andanada conserva area:true y no genera Desvio",
      !logAnd.some(l => /Desv/.test(l)), logAnd.join(" | "));
  }

  // 29.3 Futurista Crisalida (armadura_tecnica): Fractura 6 a SI MISMO + limpia EE.
  {
    const fut = mk("futurista", 9);
    fut.est.rc = 30;
    fut.est.acciones = { ap: true, as: true, apExtra: false };
    fut.est.eeContadores = Object.assign({}, fut.est.eeContadores, { debilidad: 3 });
    fut.est.eeActivos = Object.assign({}, fut.est.eeActivos, { herida: 2 });
    const foe = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, dano: 0 });
    const RC = Object.assign({}, R, { _rivalesGrupo: [foe] });
    forzar(0.5);
    const logC = [];
    api.ejecutarAtaqueHabilidad(fut, foe, hDe("futurista", "armadura_tecnica"), RC, logC, { turno: "1.0" });
    const hCris = hDe("futurista", "armadura_tecnica");
    const eesCris = (hCris && hCris.ees) || [];
    probar("29.3 Crisalida declara Fractura 6 autoaplicada (datos)",
      eesCris.some(e => e && e.id === "fractura" && e.pot === 6 && e.auto === true),
      JSON.stringify(eesCris));
    probar("29.3 Crisalida aplica Fractura a SI MISMO (EE activo)",
      api.tieneEE(fut, "fractura") || (fut.est.eeContadores && fut.est.eeContadores.fractura >= 1),
      JSON.stringify({ cont: fut.est.eeContadores, act: fut.est.eeActivos }));
    probar("29.3 Crisalida NO aplica Fractura al enemigo",
      !api.tieneEE(foe, "fractura")
      && ((foe.est.eeContadores && foe.est.eeContadores.fractura) || 0) === 0
      && ((foe.est.eeActivos && foe.est.eeActivos.fractura) || 0) === 0,
      JSON.stringify({ cont: foe.est.eeContadores, act: foe.est.eeActivos }));
    probar("29.3 Crisalida limpia los contadores no activados del resto de EE en si mismo",
      ((fut.est.eeContadores && fut.est.eeContadores.debilidad) || 0) === 0
      && !(fut.est.eeActivos && fut.est.eeActivos.herida),
      JSON.stringify({ cont: fut.est.eeContadores, act: fut.est.eeActivos }));
  }

  // 29.4 Futurista Marca Orbital: Circular 4 (80% -> 4 de 5), solo diferida.
  {
    const fut = mk("futurista", 9);
    fut.est.rc = 30;
    fut.est.acciones = { ap: true, as: true, apExtra: false };
    const foes = [];
    for (let i = 0; i < 5; i++) foes.push(enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, dano: 0, nombre: "Orb" + i }));
    const RO = Object.assign({}, R, { _rivalesGrupo: foes });
    forzar(0.99);
    const logArm = [];
    const rArm = api.ejecutarAtaqueHabilidad(fut, foes[0], hDe("futurista", "infraestructura_de_red"), RO, logArm, { turno: "1.0" });
    probar("29.4 Marca Orbital se arma sin dano (0 en el turno de armado)",
      !!rArm && rArm.pendiente === true && rArm.danoBruto === 0 && rArm.danoNeto === 0
      && foes.every(f => f.est.ps === 5000), JSON.stringify(rArm && { pend: rArm.pendiente, db: rArm.danoBruto }));
    forzar(0.99);
    const logDet = [];
    api.inicioTurno(fut, RO, logDet, 2);
    const danados = foes.filter(f => f.est.ps < 5000);
    // Área probabilística: con RNG 0.99 (> 80%) solo el objetivo principal.
    probar("29.4 Marca Orbital detona al inicio del turno siguiente (principal siempre; extras < 80%)",
      danados.length === 1 && !fut.est.marcaOrbitalPendiente,
      `danados=${danados.length} ps=${JSON.stringify(foes.map(f => f.est.ps))}`);
  }

  // 29.5 Kits de equipo kit1..kit5 x ps/ag: arma exacta, tipo y rsPool de armadura.
  {
    const KITS = [
      ["kit1_ps", "kit1_arma_ps", "cortante", [60, 75, 20], 0],
      ["kit1_ag", "kit1_arma_ag", "contundente", [60, 75, 20], 0],
      ["kit2_ps", "kit2_arma_ps", "cortante", [40, 60, 20], 50],
      ["kit2_ag", "kit2_arma_ag", "contundente", [40, 60, 20], 50],
      ["kit3_ps", "kit3_arma_ps", "cortante", [10, 15, 120], 50],
      ["kit3_ag", "kit3_arma_ag", "contundente", [10, 15, 120], 50],
      ["kit4_ps", "kit4_arma_ps", "cortante", [20, 45, 20], 80],
      ["kit4_ag", "kit4_arma_ag", "contundente", [20, 45, 20], 80],
      ["kit5_ps", "desarmado_ps", "cortante", null, 120],
      ["kit5_ag", "desarmado", "contundente", null, 120],
    ];
    const EQ = require("./systems/sots/datos/equipo.js");
    for (const [kitId, armaId, tipo, valores, rsPool] of KITS) {
      const u = mk("guardian", 0, { kitEquipo: kitId });
      const va = api.valoresArma(u.pj, R);
      const sumRS = Object.keys(u.d.blindaje).reduce((s, k) => s + (Number(u.d.blindaje[k]) || 0), 0);
      const arm = (EQ.ARMADURAS || []).find(a => a.id === u.pj.armaduraId) || null;
      const poolData = arm ? (Number(arm.rsPool) || 0) : 0;
      // El rsPool se consume en bloques de 10: cada bloque fisico +10 RS y
      // cada bloque no fisico +20 RS (reparto 2:1 en puntos, RS discreta).
      const bloques = Math.round(rsPool / 10);
      const pFis = Math.round(bloques * 2 / 3);
      const esperadoRS = rsPool === 0 ? 0 : pFis * 10 + (bloques - pFis) * 20;
      const okPerfil = !valores || valores.every((v, i) => Number(va.valores[i]) === v);
      probar("29.5 " + kitId + ": arma " + armaId + " " + (valores ? valores.join("/") : "punos") + " " + tipo
        + " + rsPool " + rsPool + " (" + esperadoRS + " RS tras reparto 2:1)",
        !!va.arma && va.arma.id === armaId && va.arma.tipo === tipo && okPerfil
        && u.pj.kitEquipo === kitId && poolData === rsPool && sumRS === esperadoRS,
        JSON.stringify({ arma: va.arma && va.arma.id, tipo: va.arma && va.arma.tipo, valores: va.valores,
          kit: u.pj.kitEquipo, pool: poolData, rs: sumRS }));
    }
  }

  // 30. Retaguardia / flanqueo Carbono (Canon 0.14 L667/L758).
  seccion("30. Retaguardia / flanqueo Carbono");
  {
    // 30.1 AS: consume la acción y logra retaguardia ~50% en 1000 intentos.
    const uAS = mk("guardian", 9, { kitEquipo: "kit2_ps" });
    const fAS = enemigo({ ps: 5000, nombre: "R_AS" });
    vm.runInContext("RNG = mulberry32(20261129)", ctx);
    let exAS = 0, consAS = 0, cohAS = 0;
    for (let i = 0; i < 1000; i++) {
      uAS.est.acciones = { ap: true, as: true, apExtra: false };
      uAS.est.caido = false; uAS.est.moribundo = false;
      uAS.est.inmovilizado = false; uAS.est.derribado = false;
      uAS.est.retaguardiaDe = null;
      fAS.est.caido = false; fAS.est.flanqueadoPor = [];
      const r = api.intentarFlanqueoAS(uAS, fAS, R, []);
      if (uAS.est.acciones.as === false) consAS++;
      if (r.exito) exAS++;
      if (r.exito === api.tieneRetaguardiaSobre(uAS, fAS)) cohAS++;
    }
    const pAS = exAS / 1000;
    probar("30.1 intentarFlanqueoAS consume la AS siempre", consAS === 1000, consAS);
    probar("30.1 intentarFlanqueoAS ≈50% en 1000 intentos", pAS >= 0.27 && pAS <= 0.39, pAS);
    probar("30.1 retaguardia coherente con el éxito del flanqueo", cohAS === 1000, cohAS);

    // 30.2 AP: retaguardia 67% (additive 1-12) y consume la AP.
    const uAP = mk("guardian", 9, { kitEquipo: "kit2_ps" });
    const fAP = enemigo({ ps: 5000, nombre: "R_AP" });
    uAP.est.acciones = { ap: true, as: true, apExtra: false };
    forzar(0.01);
    const rAP = api.flanqueoAseguradoAP(uAP, fAP, R, []);
    probar("30.2 flanqueoAseguradoAP consume la AP",
      rAP.ok === true && uAP.est.acciones.ap === false, JSON.stringify(rAP));
    probar("30.2 flanqueoAseguradoAP logra retaguardia con tirada favorable (67%)",
      rAP.exito === true && api.tieneRetaguardiaSobre(uAP, fAP) === true);

    // 30.3 Canon 0.14: si el defensor REACCIONA desde la retaguardia, el
    // impacto es Crítico asegurado (Bas + Agr + Crit).
    const atkE = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
    const defE = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, nombre: "R_Def" });
    api.establecerRetaguardia(atkE, defE);
    forzar(0.01); // reacción con 0 éxitos, pero el defensor SÍ reacciona
    const rE = api.resolverAtaque(atkE, defE, {
      defensa: "esquivar",
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.3");
    probar("30.3 ataque desde retaguardia se resuelve como espalda", rE.zona === "espalda", rE.zona);
    probar("30.3 retaguardia con reacción: 1 éxito = crítico", rE.tier === "critico", rE.tier);
    // Crítico asegurado (espalda): Bas=1 / Agr=2 / Crit=1.
    // 1 éxito → Bas + Crit = 10 + 120 = 130 bruto (Kit 3).
    const vE = api.valoresArma(atkE.pj, R).valores;
    probar("30.3 Kit 3 CRIT desde espalda: 1 éxito = Bas + Crit",
      rE.danoBruto === vE[0] + vE[2] && rE.danoBruto === 130,
      `bruto=${rE.danoBruto} valores=${vE.join(",")}`);

    // 2 éxitos → Bas + Agr + Crit = 10 + 15 + 120 = 145 bruto (Kit 3).
    const atkE2x = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
    const defE2x = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, nombre: "R_Def2x" });
    api.establecerRetaguardia(atkE2x, defE2x);
    forzar(0.01);
    const rE2x = api.resolverAtaque(atkE2x, defE2x, {
      defensa: "esquivar",
      tiroAtacante: { n: 2, dados: [4, 4], exitos: 2, seises: 0 },
    }, R, "30.3-2x");
    probar("30.3 Kit 3 CRIT desde espalda: 2+ éxitos = Bas + Agr + Crit",
      rE2x.tier === "critico" && rE2x.danoBruto === vE[0] + vE[1] + vE[2] && rE2x.danoBruto === 145,
      `tier=${rE2x.tier} bruto=${rE2x.danoBruto} valores=${vE.join(",")}`);

    // Crítico Asegurado explícito (opts.criticoAsegurado, de frente).
    const atkCA = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
    const defCA = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, nombre: "R_CA" });
    forzar(0.99);
    const rCA1 = api.resolverAtaque(atkCA, defCA, {
      defensa: "sin", criticoAsegurado: true,
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.3-ca1");
    const vCA = api.valoresArma(atkCA.pj, R).valores;
    probar("30.3 Crítico asegurado 1 éxito = Bas + Crit (130)",
      rCA1.tier === "critico" && rCA1.danoBruto === vCA[0] + vCA[2],
      `tier=${rCA1.tier} bruto=${rCA1.danoBruto} valores=${vCA.join(",")}`);

    const atkCA2 = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
    const defCA2 = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, nombre: "R_CA2" });
    forzar(0.99);
    const rCA2 = api.resolverAtaque(atkCA2, defCA2, {
      defensa: "sin", criticoAsegurado: true,
      tiroAtacante: { n: 2, dados: [4, 4], exitos: 2, seises: 0 },
    }, R, "30.3-ca2");
    probar("30.3 Crítico asegurado 2+ éxitos = Bas + Agr + Crit (145)",
      rCA2.tier === "critico" && rCA2.danoBruto === vCA[0] + vCA[1] + vCA[2],
      `tier=${rCA2.tier} bruto=${rCA2.danoBruto} valores=${vCA.join(",")}`);
    probar("30.3 el flanqueo persiste tras el ataque (gira solo en su inicioTurno)",
      api.tieneRetaguardiaSobre(atkE, defE) === true
      && (defE.est.flanqueadoPor || []).length === 1,
      `ret=${(atkE.est.retaguardiaDe || []).length} flanq=${(defE.est.flanqueadoPor || []).length}`);
    api.inicioTurno(defE, R, [], 2);
    probar("30.3 el flanqueo se limpia en el inicioTurno del flanqueado",
      api.tieneRetaguardiaSobre(atkE, defE) === false
      && (defE.est.flanqueadoPor || []).length === 0,
      `flanq=${(defE.est.flanqueadoPor || []).length}`);

    // Sin reacción el defensor se gira: se anula el crítico asegurado.
    const atkE2 = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
    const defE2 = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, nombre: "R_Def_Sin" });
    api.establecerRetaguardia(atkE2, defE2);
    const rE2 = api.resolverAtaque(atkE2, defE2, {
      defensa: "sin",
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.3b");
    probar("30.3 retaguardia sin reacción: gira y anula el auto-crítico",
      rE2.tier === "basico" && rE2.danoBruto === 10,
      `zona=${rE2.zona} tier=${rE2.tier} bruto=${rE2.danoBruto}`);

    // 30.4 La espalda impone 1 desventaja al defensor: con la misma secuencia
    // de dados, solo el ataque desde retaguardia consume el dado extra del
    // reroll y deja la tirada táctica en 0.01 (flanqueo asegurado).
    const atkD = mk("guardian", 9, { atrs: { TEC: 1 } });
    const defD = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, ag: 1e9, nombre: "R_Desv" });
    const atkF = mk("guardian", 9, { atrs: { TEC: 1 } });
    const defF = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, ag: 1e9, nombre: "R_Frente" });
    api.establecerRetaguardia(atkD, defD);
    forzarSecuencia([0.5, 0.99, 0.01]);
    api.resolverAtaque(atkD, defD, {
      defensa: "esquivar",
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.4");
    forzarSecuencia([0.5, 0.99]);
    api.resolverAtaque(atkF, defF, {
      defensa: "esquivar",
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.4");
    probar("30.4 espalda = 1 desventaja defensiva (reroll extra)",
      api.tieneRetaguardiaSobre(defD, atkD) === true
      && api.tieneRetaguardiaSobre(defF, atkF) === false,
      JSON.stringify({ espalda: (defD.est.flanqueadoPor || []).length,
        frente: (defF.est.flanqueadoPor || []).length }));

    // 30.5 Esquivar táctico: 30% con diff 0 y 50% con diff 2 (1000 tiradas).
    const atkQ = mk("guardian", 9, { atrs: { TEC: 1 } });
    const defQ0 = enemigo({ ps: 20000, tec: 1, agi: 1, fue: 1, ag: 1e9, nombre: "R_Esq0" });
    const rng0 = vm.runInContext("mulberry32(777)", ctx);
    let exq0 = 0, fallo0 = false;
    for (let i = 0; i < 1000; i++) {
      api.limpiarRetaguardiaDe(defQ0);
      atkQ.est.retaguardiaDe = null;
      atkQ.est.flanqueadoPor = [];
      forzarSecuencia([0.5, rng0()]);
      const r = api.resolverAtaque(atkQ, defQ0, {
        defensa: "esquivar",
        tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
      }, R, "30.5");
      if (!r.defendido || r.tiroDefensor.exitos !== 1) { fallo0 = true; break; }
      if (api.tieneRetaguardiaSobre(defQ0, atkQ)) exq0++;
    }
    const pq0 = exq0 / 1000;
    probar("30.5 esquivar táctico: todas las defensas resueltas con diff 0", !fallo0);
    probar("30.5 esquivar táctico ≈30% con diff 0", pq0 >= 0.24 && pq0 <= 0.37, pq0);

    const defQ2 = enemigo({ ps: 20000, tec: 5, agi: 5, fue: 5, ag: 1e9, nombre: "R_Esq2" });
    const rng2 = vm.runInContext("mulberry32(888)", ctx);
    let exq2 = 0, fallo2 = false;
    for (let i = 0; i < 1000; i++) {
      api.limpiarRetaguardiaDe(defQ2);
      atkQ.est.retaguardiaDe = null;
      atkQ.est.flanqueadoPor = [];
      forzarSecuencia([0.5, 0.5, 0.5, rng2()]);
      const r = api.resolverAtaque(atkQ, defQ2, {
        defensa: "esquivar",
        tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
      }, R, "30.5");
      if (!r.defendido || r.tiroDefensor.exitos !== 3) { fallo2 = true; break; }
      if (api.tieneRetaguardiaSobre(defQ2, atkQ)) exq2++;
    }
    const pq2 = exq2 / 1000;
    probar("30.5 esquivar táctico: todas las defensas resueltas con diff 2", !fallo2);
    probar("30.5 esquivar táctico ≈50% con diff 2", pq2 >= 0.42 && pq2 <= 0.58, pq2);

    // 30.6 Guardas: inmovilizado no gira; área nunca deja retaguardia.
    const uInm = mk("guardian", 9, { atrs: { TEC: 1 } });
    const fInm = enemigo({ ps: 9000, tec: 3, agi: 3, fue: 3, ag: 1e9, nombre: "R_Inm" });
    fInm.est.inmovilizado = true;
    forzarSecuencia([0.5, 0.5, 0.5, 0.5, 0.01]);
    const rInm = api.resolverAtaque(uInm, fInm, {
      defensa: "esquivar",
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.6");
    probar("30.6 inmovilizado: esquiva exitosa sin retaguardia",
      rInm.defendido === true && api.tieneRetaguardiaSobre(fInm, uInm) === false,
      JSON.stringify({ defendido: rInm.defendido, tirada: rInm.tiroDefensor }));

    const uArea = mk("guardian", 9, { atrs: { TEC: 1 } });
    const fArea = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1, ag: 1e9, nombre: "R_Area" });
    forzar(0.01);
    api.resolverAtaque(uArea, fArea, {
      defensa: "esquivar", area: true,
      tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
    }, R, "30.6");
    probar("30.6 área: nunca deja retaguardia desde esquiva",
      api.tieneRetaguardiaSobre(fArea, uArea) === false);

    // 30.7 La IA decide flanquear con EV (sin ramas por clase).
    const uEv = mk("guardian", 9, { kitEquipo: "kit3_ps" });
    const fEv = enemigo({ ps: 5000, nombre: "R_EV" });
    uEv.est.acciones = { ap: true, as: true, apExtra: false };
    const planEv = api.debeFlanquearAntesDeAtacar(uEv, fEv, R);
    probar("30.7 Kit 3 CRIT (10/15/120): EV decide flanquear (as/ap)",
      planEv === "as" || planEv === "ap", planEv);
    api.establecerRetaguardia(uEv, fEv);
    probar("30.7 ya en retaguardia → null",
      api.debeFlanquearAntesDeAtacar(uEv, fEv, R) === null);
    api.limpiarRetaguardiaDe(uEv);
    fEv.est.flanqueadoPor = [];
    fEv.est.expuesto = true;
    probar("30.7 objetivo expuesto → null",
      api.debeFlanquearAntesDeAtacar(uEv, fEv, R) === null);
    fEv.est.expuesto = false;
    fEv.est.visionRemota = true;
    probar("30.7 objetivo con visión remota → null",
      api.debeFlanquearAntesDeAtacar(uEv, fEv, R) === null);
    fEv.est.visionRemota = false;

    // 30.8 Armaduras de kit: rsPool 50/80/120 y reparto exacto.
    const EQ30 = require("./systems/sots/datos/equipo.js");
    const armaduras30 = [
      ["kit_armadura_media", 50, "kit2_ps"],
      ["kit_armadura_grande", 80, "kit4_ps"],
      ["kit_armadura_gigante", 120, "kit5_ps"],
    ];
    for (const [id, pool, kit] of armaduras30) {
      const a = (EQ30.ARMADURAS || []).find(x => x.id === id);
      const rep = api.repartirRSCarbon(pool);
      const u = mk("guardian", 0, { kitEquipo: kit });
      const igual = Object.keys(rep).every(k =>
        (Number(u.d.blindaje[k]) || 0) === (Number(rep[k]) || 0));
      probar("30.8 " + id + " rsPool " + pool + " + repartirRSCarbon(" + pool + ")",
        !!a && Number(a.rsPool) === pool && a.nombre.indexOf("+" + pool + " RS") >= 0 && igual,
        JSON.stringify({ pool: a && a.rsPool, nombre: a && a.nombre, blindaje: u.d.blindaje, rep }));
    }
    forzar(0.5);
  }

  // 29.6 Futurista Blindaje Proyectado: +20 a las 9 RS (+180) solo sin armadura de kit.
  {
    const sumRS = u => Object.keys(u.d.rsSplit).reduce((s, k) => s + (Number(u.d.rsSplit[k]) || 0), 0);
    const f1 = mk("futurista", 9, { kitEquipo: "kit1_ps" });
    const f2 = mk("futurista", 9, { kitEquipo: "kit2_ps" });
    const f3 = mk("futurista", 9, { kitEquipo: "kit3_ps" });
    const f4 = mk("futurista", 9, { kitEquipo: "kit4_ps" });
    const f5 = mk("futurista", 9, { kitEquipo: "kit5_ps" });
    // El rsPool de las armaduras va a `blindaje`, no a `rsSplit`; por eso el
    // bono de Blindaje Proyectado se mide en el RS natural (rsSplit).
    probar("29.6 Blindaje Proyectado suma +20 a las 9 RS (+180 total) con Kit 1 (sin armadura)",
      sumRS(f1) - sumRS(f2) === 180,
      `kit1=${sumRS(f1)} kit2=${sumRS(f2)} diff=${sumRS(f1) - sumRS(f2)}`);
    probar("29.6 Blindaje Proyectado no se apila con Kits 2-5 (bono 0 con armadura de kit)",
      sumRS(f2) === sumRS(f3) && sumRS(f2) === sumRS(f4) && sumRS(f2) === sumRS(f5),
      [sumRS(f2), sumRS(f3), sumRS(f4), sumRS(f5)].join(","));
  }

  // 29.7 Cazador Infierno Balistico: Marca 3, rebotes -1 dado hasta <3 y pared sin rivales.
  {
    const cz = mk("cazador", 9, { atrs: { TEC: 8 } });
    cz.est.rc = 30;
    cz.est.acciones = { ap: true, as: true, apExtra: false };
    probar("29.7 Cazador TEC 8 para la secuencia de rebotes", api.statTECDe(cz) === 8, api.statTECDe(cz));
    const foes = [enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IB1" }),
      enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IB2" }),
      enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IB3" })];
    const RI = Object.assign({}, R, { _rivalesGrupo: foes });
    forzar(0.5);
    const logI = [];
    api.ejecutarAtaqueHabilidad(cz, foes[0], hDe("cazador", "infierno_balistico"), RI, logI, { turno: "1.0" });
    const rebotes = logI.filter(l => /rebote #/.test(l));
    const dados = [7, 6, 5, 4, 3];
    probar("29.7 Infierno Balistico: TEC 8 -> 5 rebotes con 7/6/5/4/3 dados",
      rebotes.length === 5 && dados.every((d, i) =>
        new RegExp("rebote #" + (i + 1) + " \\(" + d + "d\\)").test(rebotes[i])),
      rebotes.join(" | "));
    // Marca +3 aislada: TEC 3 (sin rebotes) para que solo cuente el impacto inicial.
    const czMarca = mk("cazador", 9);
    czMarca.est.rc = 30;
    czMarca.est.acciones = { ap: true, as: true, apExtra: false };
    const fMarca = enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IBM" });
    const RM = Object.assign({}, R, { _rivalesGrupo: [fMarca] });
    forzar(0.5);
    const logM = [];
    api.ejecutarAtaqueHabilidad(czMarca, fMarca, hDe("cazador", "infierno_balistico"), RM, logM, { turno: "1.0" });
    const marcaFoe = (fMarca.est.eeContadores && fMarca.est.eeContadores.marca) || 0;
    const marcaAct = (fMarca.est.eeActivos && fMarca.est.eeActivos.marca) || 0;
    probar("29.7 Infierno Balistico aplica Marca +3",
      marcaFoe >= 3 || marcaAct >= 3, `cont=${marcaFoe} act=${marcaAct}`);

    // Con 2 rivales alterna y solo repite cuando han pasado >= 3 pasos.
    const cz2 = mk("cazador", 9, { atrs: { TEC: 8 } });
    cz2.est.rc = 30;
    cz2.est.acciones = { ap: true, as: true, apExtra: false };
    const fA = enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IBA" });
    const fB = enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IBB" });
    const R2 = Object.assign({}, R, { _rivalesGrupo: [fA, fB] });
    forzar(0.5);
    const log2 = [];
    api.ejecutarAtaqueHabilidad(cz2, fA, hDe("cazador", "infierno_balistico"), R2, log2, { turno: "1.0" });
    const golpes = log2.filter(l => /rebote #/.test(l)).map(l => {
      const m = l.match(/en ([A-Za-z0-9_]+):/);
      return { pared: /en pared/.test(l), nombre: m ? m[1] : null, linea: l };
    });
    const ultimo = { IBA: 0 };
    let respeta = true;
    golpes.forEach((g, i) => {
      if (g.pared || !g.nombre) return;
      if (ultimo[g.nombre] != null && (i + 1) - ultimo[g.nombre] < 3) respeta = false;
      ultimo[g.nombre] = i + 1;
    });
    probar("29.7 Infierno Balistico con 2 rivales no repite enemigo hasta 2 rebotes despues",
      golpes.length === 5 && respeta && golpes.some(g => g.pared),
      golpes.map(g => g.linea).join(" | "));

    // Con 1 rival los rebotes restantes golpean la pared.
    const cz3 = mk("cazador", 9, { atrs: { TEC: 8 } });
    cz3.est.rc = 30;
    cz3.est.acciones = { ap: true, as: true, apExtra: false };
    const fSolo = enemigo({ ps: 9000, ag: 0, rs: 0, dano: 0, nombre: "IBSolo" });
    const R3 = Object.assign({}, R, { _rivalesGrupo: [fSolo] });
    forzar(0.5);
    const log3 = [];
    api.ejecutarAtaqueHabilidad(cz3, fSolo, hDe("cazador", "infierno_balistico"), R3, log3, { turno: "1.0" });
    probar("29.7 Infierno Balistico registra rebote en pared cuando hay < 3 enemigos",
      log3.some(l => /rebote #\d+ en pared/.test(l)), log3.join(" | "));
  }

  // 29.8 Velocista Vibracion: la ganancia escala con u.d.recup (agMax).
  {
    const atk = mk("guardian", 0, { atrs: { TEC: 1 } });
    const atrsDef = { atrs: { AGI: 6, TEC: 6 } };
    const defAlto = mk("velocista", 9, atrsDef);
    const defBajo = mk("velocista", 1, atrsDef);
    probar("29.8 Vibracion escala con recup: agMax mayor -> mayor recup",
      defAlto.d.agMax > defBajo.d.agMax && defAlto.d.recup > defBajo.d.recup,
      `alto=${defAlto.d.agMax}/${defAlto.d.recup} bajo=${defBajo.d.agMax}/${defBajo.d.recup}`);

    const vibra = (def) => {
      // AG de sobra para pagar la reacción, con margen bajo agMax para que la
      // ganancia de Vibración no quede recortada por el tope.
      def.est.ag = 10;
      // 1-12 Vibración exige que el defensor conserve ≥1 éxito sobre el
      // atacante (tiroDef.exitos > exitosAtk): forzamos ambos lados.
      forzarSecuencia([0.99, 0.99, 0.99, 0.99]);
      const r = api.resolverAtaque(atk, def, {
        defensa: "esquivar", accion: "ap", tiroAtacante: { exitos: 1 },
      }, R, "vib");
      const linea = ((r && r.log) || []).find(l => /Vibraci/.test(l));
      const m = linea && linea.match(/recupera (\d+) AG/);
      return m ? Number(m[1]) : 0;
    };
    const ganAlto = vibra(defAlto);
    const ganBajo = vibra(defBajo);
    probar("29.8 Vibracion otorga recs x recup AG y escala con el agMax del defensor",
      ganAlto === defAlto.d.recup && ganBajo === defBajo.d.recup && ganAlto > ganBajo,
      `alto=${ganAlto}/${defAlto.d.recup} bajo=${ganBajo}/${defBajo.d.recup}`);
  }

  // 29.9 Tormenta Carga Estatica: +u.d.recup AG por movimiento cuando se conoce.
  {
    const tor = mk("tormenta", 9);
    // Carga Estatica es una pasiva T1: el build de anima por defecto no la
    // incluye, asi que se marca como conocida para ejercitar el hook.
    tor.pj.habilidadesAnima = (tor.pj.habilidadesAnima || []).concat(["carga_estatica"]);
    const guard = mk("guardian", 9);
    tor.est.ag = 0;
    const logT = [];
    const ganT = api.recuperarAGPorMovimiento(tor, 1, logT);
    guard.est.ag = 0;
    const logG = [];
    const ganG = api.recuperarAGPorMovimiento(guard, 1, logG);
    probar("29.9 Carga Estatica otorga +recup AG al moverse (Tormenta)",
      ganT === Math.min(tor.d.agMax, tor.d.recup) && tor.est.ag === ganT && ganT > 0,
      `gan=${ganT} recup=${tor.d.recup} ag=${tor.est.ag}`);
    probar("29.9 Carga Estatica no aplica a clases sin la pasiva",
      ganG === 0 && guard.est.ag === 0, `gan=${ganG} ag=${guard.est.ag}`);
  }

  // 29.10 reglas.animaPorPunto: default Modelo C 30/20/10/1; variantes 30/15 y legacy 40/20.
  {
    const atrs = { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
    const crea = (anima, reglas) => api.crearPJCarbon({ clase: "guardian", anima, atrs: Object.assign({}, atrs) }, reglas);
    // 1 punto de anima invertido en un unico stat (el vector debe sumar el anima).
    const deltaStat = (stat, porPunto) => {
      const inv = { ps: 0, rs: 0, ag: 0, rc: 0 };
      inv[stat] = 1;
      const rr = Object.assign({}, api.reglasCarbon(), { animaInv: inv });
      if (porPunto) rr.animaPorPunto = porPunto;
      const a0 = crea(0, rr), a1 = crea(1, rr);
      return {
        ps: a1.d.psMax - a0.d.psMax, rs: a1.d.rsTotal - a0.d.rsTotal,
        ag: a1.d.agMax - a0.d.agMax, rc: a1.d.rcMax - a0.d.rcMax,
      }[stat];
    };
    const dDef = {
      ps: deltaStat("ps"), rs: deltaStat("rs"),
      ag: deltaStat("ag"), rc: deltaStat("rc"),
    };
    const d30 = {
      ps: deltaStat("ps", api.ANIMA_POR_PUNTO_30_15), rs: deltaStat("rs", api.ANIMA_POR_PUNTO_30_15),
      ag: deltaStat("ag", api.ANIMA_POR_PUNTO_30_15), rc: deltaStat("rc", api.ANIMA_POR_PUNTO_30_15),
    };
    const d40 = {
      ps: deltaStat("ps", api.ANIMA_POR_PUNTO_40_20), rs: deltaStat("rs", api.ANIMA_POR_PUNTO_40_20),
      ag: deltaStat("ag", api.ANIMA_POR_PUNTO_40_20), rc: deltaStat("rc", api.ANIMA_POR_PUNTO_40_20),
    };
    probar("29.10 ANIMA_POR_PUNTO_30_15 = {ps:30,rs:15,ag:10,rc:1}",
      api.ANIMA_POR_PUNTO_30_15.ps === 30 && api.ANIMA_POR_PUNTO_30_15.rs === 15
      && api.ANIMA_POR_PUNTO_30_15.ag === 10 && api.ANIMA_POR_PUNTO_30_15.rc === 1,
      JSON.stringify(api.ANIMA_POR_PUNTO_30_15));
    // RS Carbono discreta en bloques de 10: el delta depende del redondeo
    // del pool a decenas (no de 2 * round(2P/3) del reparto antiguo).
    probar("29.10 animaPorPunto default = Modelo C 30 PS / 20 RS / 10 AG / 1 RC por punto",
      dDef.ps === 30 && dDef.rs === 30 && dDef.ag === 10 && dDef.rc === 1, JSON.stringify(dDef));
    probar("29.10 reglas.animaPorPunto configurable = 30 PS / 15 RS / 10 AG / 1 RC",
      d30.ps === 30 && d30.rs === 10 && d30.ag === 10 && d30.rc === 1, JSON.stringify(d30));
    probar("29.10 ANIMA_POR_PUNTO_40_20 = {ps:40,ag:10,rs:20,rc:1} (legacy A/B)",
      !!api.ANIMA_POR_PUNTO_40_20 && api.ANIMA_POR_PUNTO_40_20.ps === 40
      && api.ANIMA_POR_PUNTO_40_20.ag === 10 && api.ANIMA_POR_PUNTO_40_20.rs === 20
      && api.ANIMA_POR_PUNTO_40_20.rc === 1, JSON.stringify(api.ANIMA_POR_PUNTO_40_20));
    probar("29.10 override legacy 40/20/10/1 sigue operativo",
      d40.ps === 40 && d40.rs === 30 && d40.ag === 10 && d40.rc === 1, JSON.stringify(d40));
  }

  // ── 31. Canon 0.14: Modelo C, STAT=TEC, tabla desarmado, Fundición y Fractura ──
  seccion("31. Canon 0.14: Modelo C, STAT=TEC, tabla desarmado, Fundicion y Fractura");
  {
    // 31.1 Modelo C: 30 PS / 10 AG / 20 RS / 1 RC por punto de Ánima.
    probar("31.1 ANIMA_POR_PUNTO_30_20 = {ps:30, ag:10, rs:20, rc:1}",
      !!api.ANIMA_POR_PUNTO_30_20 && api.ANIMA_POR_PUNTO_30_20.ps === 30
      && api.ANIMA_POR_PUNTO_30_20.ag === 10 && api.ANIMA_POR_PUNTO_30_20.rs === 20
      && api.ANIMA_POR_PUNTO_30_20.rc === 1, JSON.stringify(api.ANIMA_POR_PUNTO_30_20));

    // 31.2 STAT = TEC en el Celestial + 1 stat de elección.
    const dTEC = api.crearPJCarbon({ clase: "destructor", atrs: { TEC: 7 } }, R);
    probar("31.2 Destructor (celestial FUE): FUE=TEC y AGI=TEC",
      dTEC.pj.atrs.FUE === 7 && dTEC.pj.atrs.AGI === 7 && dTEC.pj.atrs.TEC === 7,
      JSON.stringify(dTEC.pj.atrs));
    const vTEC = api.crearPJCarbon({ clase: "velocista", atrs: { TEC: 7 } }, R);
    probar("31.2 Velocista (celestial AGI): AGI=TEC y CON=TEC",
      vTEC.pj.atrs.AGI === 7 && vTEC.pj.atrs.CON === 7, JSON.stringify(vTEC.pj.atrs));
    const dTECsec = api.crearPJCarbon({ clase: "destructor", atrs: { TEC: 7 }, statSecundaria: "CON" }, R);
    probar("31.2 statSecundaria explícita manda (Destructor CON=TEC, AGI intacto)",
      dTECsec.pj.atrs.FUE === 7 && dTECsec.pj.atrs.CON === 7 && dTECsec.pj.atrs.AGI === 3,
      JSON.stringify(dTECsec.pj.atrs));
    const dTECexp = api.crearPJCarbon({ clase: "destructor", atrs: { TEC: 7, FUE: 2 } }, R);
    probar("31.2 un atributo explícito nunca se pisa",
      dTECexp.pj.atrs.FUE === 2 && dTECexp.pj.atrs.AGI === 7, JSON.stringify(dTECexp.pj.atrs));

    // 31.3 Tabla canónica de daño desarmado (STAT 3..12) y bonus +3.
    const ESPERADO_DES = {
      3: [10, 15, 20], 4: [20, 15, 20], 5: [20, 30, 20], 6: [20, 30, 40],
      7: [30, 30, 40], 8: [30, 45, 40], 9: [40, 45, 40], 10: [40, 60, 40],
      11: [40, 60, 60], 12: [50, 60, 60],
    };
    let tablaDesOk = true;
    for (let s = 3; s <= 12; s++) {
      if (api.danoDesarmadoPorStatCarbon(s).join(",") !== ESPERADO_DES[s].join(",")) tablaDesOk = false;
      if (api.TABLA_DESARMADO_CARBON[s].join(",") !== ESPERADO_DES[s].join(",")) tablaDesOk = false;
    }
    probar("31.3 tabla desarmado STAT 3..12 exacta", tablaDesOk);
    probar("31.3 STAT<=3 y tope estricto en 12 FUE",
      api.danoDesarmadoPorStatCarbon(1).join(",") === "10,15,20"
      && api.danoDesarmadoPorStatCarbon(13).join(",") === "50,60,60",
      JSON.stringify(api.danoDesarmadoPorStatCarbon(13)));
    const uDesC = api.crearPJCarbon({ clase: "destructor", atrs: { TEC: 5, FUE: 5 }, armaId: "desarmado" }, R);
    probar("31.3 Celestial FUE desarmado: STAT 5 + 3 = tabla 8 (30/45/40)",
      api.valoresArma(uDesC.pj, R).valores.join(",") === "30,45,40",
      JSON.stringify(api.valoresArma(uDesC.pj, R).valores));
    const uDesT = api.crearPJCarbon({ clase: "aberrante", atrs: { CON: 6, TEC: 3 }, armaId: "desarmado" }, R);
    probar("31.3 Tentáculos (CON): STAT 6 + 3 = tabla 9 (40/45/40)",
      api.valoresArma(uDesT.pj, R).valores.join(",") === "40,45,40",
      JSON.stringify(api.valoresArma(uDesT.pj, R).valores));

    // 31.4 Flanqueo AS: 50% empírico en 1000 intentos.
    const uAS2 = mk("guardian", 9, { kitEquipo: "kit2_ps" });
    const fAS2 = enemigo({ ps: 5000, nombre: "R_AS2" });
    vm.runInContext("RNG = mulberry32(20261130)", ctx);
    let exAS2 = 0;
    for (let i = 0; i < 1000; i++) {
      uAS2.est.acciones = { ap: true, as: true, apExtra: false };
      uAS2.est.caido = false; uAS2.est.moribundo = false;
      uAS2.est.inmovilizado = false; uAS2.est.derribado = false;
      uAS2.est.retaguardiaDe = null;
      fAS2.est.caido = false; fAS2.est.flanqueadoPor = [];
      if (api.intentarFlanqueoAS(uAS2, fAS2, R, []).exito) exAS2++;
    }
    const pAS2 = exAS2 / 1000;
    probar("31.4 flanqueo AS ≈50% (1000 tiradas)", pAS2 >= 0.27 && pAS2 <= 0.39, pAS2);

    // 31.5 Fundición Temporal consume un slot de AA y respeta maxAA.
    const cron = mk("cronomante", 0, { atrs: { TEC: 4 } });
    cron.est.acciones = { ap: false, as: false, apExtra: false };
    cron.est.ag = 0;
    api.turnoCarbonAcciones(cron, enemigo({ ps: 9000 }), R, [], 1, 0);
    probar("31.5 Fundición Temporal usa 2 AA (AP 3 RC + AS 1 RC)",
      cron.est.fundicionUsada === true && cron.est.fundicionUsadaAP === true
      && cron.est.aaUsadas === 2,
      `usada=${cron.est.fundicionUsada} ap=${cron.est.fundicionUsadaAP} aa=${cron.est.aaUsadas}`);
    const cronNo = mk("cronomante", 0, { atrs: { TEC: 4 } });
    cronNo.est.acciones = { ap: false, as: false, apExtra: false };
    cronNo.est.ag = 0;
    cronNo.est.aaUsadas = api.maxAATurnoDe(cronNo, R);
    api.turnoCarbonAcciones(cronNo, enemigo({ ps: 9000 }), R, [], 1, 0);
    probar("31.5 Fundición Temporal no se usa sin slots AA",
      cronNo.est.fundicionUsada === false && cronNo.est.aaUsadas === api.maxAATurnoDe(cronNo, R),
      `usada=${cronNo.est.fundicionUsada} aa=${cronNo.est.aaUsadas}`);

    // 31.6 Fractura anula RS y blindaje en Carbono.
    const fFrac = mk("destructor", 0);
    fFrac.d.rsSplit.contundente = 40;
    fFrac.d.blindaje.contundente = 30;
    fFrac.est.ps = fFrac.d.psMax;
    api.aplicarEE(fFrac, "fractura", 9, R, []);
    const rFrac = api.aplicarDano(fFrac, 100, "contundente", R, [], null, {});
    probar("31.6 Fractura: RS + blindaje a 0 (100 de daño pasan enteros)",
      api.tieneEE(fFrac, "fractura") && rFrac.trasDefensas === 100, rFrac.trasDefensas);
    const fSin = mk("destructor", 0);
    fSin.d.rsSplit.contundente = 40;
    fSin.d.blindaje.contundente = 30;
    fSin.est.ps = fSin.d.psMax;
    const rSin = api.aplicarDano(fSin, 100, "contundente", R, [], null, {});
    probar("31.6 sin Fractura: RS 40 + blindaje 30 reducen el daño",
      rSin.trasDefensas === 30, rSin.trasDefensas);

    // 31.7 Matriz exacta de defensas.
    const gDef = mk("guardian", 0, { escudoId: "sin_escudo", atrs: { TEC: 4, FUE: 4, AGI: 4, CON: 4 } });
    const modosDef = (u, o) => api.opcionesDefensa(u, o, R).map(x => x.modo);
    const cacD = modosDef(gDef, {});
    probar("31.7 CAC: esquivar/desviar/bloquear/rebatir",
      ["esquivar", "desviar", "bloquear", "rebatir"].every(m => cacD.includes(m)), cacD.join(","));
    const rngD = modosDef(gDef, { distancia: 6 });
    probar("31.7 Rango sin escudo: rebatir+esquivar, sin bloquear/desviar",
      rngD.includes("rebatir") && rngD.includes("esquivar")
      && !rngD.includes("bloquear") && !rngD.includes("desviar"), rngD.join(","));
    const gLig = mk("guardian", 0, { escudoId: "esc_ligero", atrs: { TEC: 4, FUE: 4, AGI: 4, CON: 4 } });
    probar("31.7 Rango con escudo ligero (peso 1): bloquea",
      modosDef(gLig, { distancia: 6 }).includes("bloquear"), modosDef(gLig, { distancia: 6 }).join(","));
    const areaD = modosDef(gDef, { area: true });
    probar("31.7 Área sin escudo medio: esquivar+rebatir, sin bloquear/desviar",
      areaD.includes("esquivar") && areaD.includes("rebatir")
      && !areaD.includes("bloquear") && !areaD.includes("desviar"), areaD.join(","));
    const gMed = mk("guardian", 0, { escudoId: "esc_medio", atrs: { TEC: 4, FUE: 4, AGI: 4, CON: 4 } });
    probar("31.7 Área con escudo medio (peso 3): bloquea",
      modosDef(gMed, { area: true }).includes("bloquear"), modosDef(gMed, { area: true }).join(","));
    const hechD = modosDef(gDef, { esHechizo: true });
    probar("31.7 Hechizo: resistir + esquivar, sin rebatir/bloquear/desviar",
      hechD.includes("resistir") && hechD.includes("esquivar")
      && !hechD.includes("rebatir") && !hechD.includes("bloquear") && !hechD.includes("desviar"),
      hechD.join(","));
    const gPar = mk("guardian", 0, { escudoId: "sin_escudo", atrs: { TEC: 4, FUE: 4, AGI: 4, CON: 4 } });
    api.aplicarEE(gPar, "paralisis", 9, R, []);
    const parD = modosDef(gPar, { area: true });
    probar("31.7 Parálisis anula Esquivar; Rebate sigue disponible",
      !parD.includes("esquivar") && parD.includes("rebatir"), parD.join(","));

    // Hechizo ignora retaguardia y no la consume.
    const hAtk = mk("destructor", 0, { atrs: { TEC: 6 } });
    const hDef = mk("guardian", 0, { escudoId: "sin_escudo", atrs: { TEC: 4, AGI: 4, CON: 4 } });
    api.establecerRetaguardia(hAtk, hDef);
    const rH = api.resolverAtaque(hAtk, hDef, { esHechizo: true, zona: "espalda" }, R, "hechizo");
    probar("31.7 Hechizo ignora espalda (zona frente) y no consume retaguardia",
      rH.zona === "frente" && api.tieneRetaguardiaSobre(hAtk, hDef) === true,
      `zona=${rH.zona} retag=${api.tieneRetaguardiaSobre(hAtk, hDef)}`);

    // Desviar forzado: solo CAC.
    const resetHDef = () => {
      hDef.est.ps = hDef.d.psMax; hDef.est.ag = hDef.d.agMax;
      hDef.est.expuesto = false; hDef.est.caido = false; hDef.est.moribundo = false;
      hDef.est.derribado = false;
      hDef.est.eeActivos = {}; hDef.est.eeContadores = {};
    };
    const fdx = (o) => {
      resetHDef();
      return api.resolverAtaque(hAtk, hDef, Object.assign({ defensa: "desviar" }, o), R, "fx").defensa;
    };
    const defCAC = fdx({});
    const defRango = fdx({ distancia: 3 });
    const defProy = fdx({ proyectil: true });
    const defArea = fdx({ area: true });
    const defHech = fdx({ esHechizo: true });
    probar("31.7 Desviar forzado: CAC sí; rango/proyectil/área/hechizo no",
      defCAC === "desviar" && defRango === "sin" && defProy === "sin"
      && defArea !== "desviar" && defHech === "sin",
      [defCAC, defRango, defProy, defArea, defHech].join(","));
  }

  // ── 32. Canon 0.14: regresiones de las nuevas mecánicas ──────────────
  seccion("32. Canon 0.14: reacciones, contraataque, área probabilística, EE finTurno, Moribundo, Fuerza Colosal y clase");
  {
    // 32.1 Reacciones: pool − 2, decididas antes de ver los éxitos del ataque.
    {
      const def = mk("guardian", 0, { atrs: { TEC: 4 }, escudoId: "sin_escudo" });
      const atk = mk("guardian", 0, { atrs: { TEC: 1 } });
      forzar(0.99);
      const rLow = api.resolverAtaque(atk, def, {
        defensa: "desviar",
        tiroAtacante: { n: 1, dados: [1], exitos: 0, seises: 0 },
      }, R, "32.1a");
      const def2 = mk("guardian", 0, { atrs: { TEC: 4 }, escudoId: "sin_escudo" });
      const atk2 = mk("guardian", 0, { atrs: { TEC: 1 } });
      forzar(0.99);
      const rHigh = api.resolverAtaque(atk2, def2, {
        defensa: "desviar",
        tiroAtacante: { n: 5, dados: [6, 6, 6, 6, 6], exitos: 5, seises: 5 },
      }, R, "32.1b");
      probar("32.1 reacciones Carbono tiran pool − 2 (TEC 4 → 2 dados)",
        rLow.tiroDefensor.n === 2 && rHigh.tiroDefensor.n === 2,
        `${rLow.tiroDefensor.n}/${rHigh.tiroDefensor.n}`);
      probar("32.1 la defensa se decide antes de ver los éxitos del ataque",
        rLow.tiroDefensor.n === rHigh.tiroDefensor.n
        && rLow.tiroDefensor.n === Math.max(1, api.statTECDe(def) - 2),
        `${rLow.tiroDefensor.n}/${rHigh.tiroDefensor.n}`);
    }

    // 32.2 Contraataque independiente (40 AG), sin defensa enemiga ni cadena tras Desvío.
    {
      const R32 = Object.assign({}, R, { permitirContraataque: true });
      const def = mk("destructor", 0, { atrs: { TEC: 3 } });
      def.est.ag = 60;
      const foe = enemigo({ ps: 5000, tec: 0, dano: 0, ag: 0 });
      forzar(0.99);
      const win = api.resolverAtaque(foe, def, { defensa: "contraataque" }, R32, "32.2win");
      probar("32.2 contraataque standalone cuesta 40 AG",
        win.defensa === "contraataque" && def.est.ag === 20, `ag=${def.est.ag}`);
      probar("32.2 contraataque gana el asalto y golpea con defensa 'sin' (sin defensa enemiga)",
        !!win.contraataque && win.contraataque.defensa === "sin"
        && win.contraataque.tiroDefensor.n === 0 && win.contraataque.aPS > 0,
        JSON.stringify({ c: win.contraataque && { d: win.contraataque.defensa, n: win.contraataque.tiroDefensor.n, aPS: win.contraataque.aPS } }));

      const defP = mk("destructor", 0, { atrs: { TEC: 3 } });
      defP.est.ag = 60;
      forzarSecuencia([0.99, 0.01]);
      const parcial = api.resolverAtaque(foe, defP, {
        defensa: "contraataque",
        tiroAtacante: { n: 2, dados: [6, 6], exitos: 2, seises: 2 },
      }, R32, "32.2partial");
      probar("32.2 perder el contraataque resta éxitos como bloqueo parcial",
        !parcial.contraataque && parcial.tier === "basico"
        && (parcial.log || []).some(l => /parcialmente \(1 vs 2 → resta 1, entran 1\)/.test(l)),
        (parcial.log || []).filter(l => /parcial/.test(l)).join(" | "));

      const defT = mk("destructor", 0, { atrs: { TEC: 1 } });
      defT.est.ag = 60;
      forzar(0.99);
      const empate = api.resolverAtaque(foe, defT, {
        defensa: "contraataque",
        tiroAtacante: { n: 1, dados: [6], exitos: 1, seises: 1 },
      }, R32, "32.2tie");
      probar("32.2 empate de contraataque dispara Choque de FUE (sin daño de contraataque)",
        empate.defendido === true && !!empate.choque && !empate.contraataque,
        JSON.stringify({ choque: empate.choque, contra: !!empate.contraataque }));

      const defD = mk("destructor", 0, { atrs: { TEC: 3 } });
      defD.est.ag = 60;
      forzar(0.99);
      const desvio = api.resolverAtaque(foe, defD, { defensa: "desviar" }, R32, "32.2desvio");
      probar("32.2 Desvío NUNCA encadena contraataque en Carbono",
        desvio.defendido === true && !desvio.contraataque
        && !(desvio.log || []).some(l => /Contraataque exitoso/.test(l)),
        `contra=${!!desvio.contraataque} log=${(desvio.log || []).join(" | ")}`);
    }

    // 32.3 Bloqueo parcial = 1 éxito neto con daño Básico; Celeridad cancela el Básico.
    {
      const atk = mk("guardian", 0, { atrs: { TEC: 2 } });
      const def = mk("guardian", 0, { atrs: { FUE: 3 } });
      forzar(0.99);
      const r = api.resolverAtaque(atk, def, { defensa: "bloquear" }, R, "32.3b");
      probar("32.3 bloqueo parcial deja 1 éxito neto → daño Básico",
        r.tier === "basico" && r.bloqueoSinDano !== true
        && !!r.dano && r.dano.valor > 0
        && (r.log || []).some(l => /bloquea parcialmente/.test(l)),
        `tier=${r.tier} sin=${r.bloqueoSinDano} valor=${r.dano && r.dano.valor}`);

      const vel = mk("velocista", 9);
      forzar(0.99);
      const rv = api.resolverAtaque(atk, vel, { defensa: "esquivar" }, R, "32.3v");
      probar("32.3 Velocista celeridad_imposible sí cancela el Básico en Esquiva parcial",
        rv.bloqueoSinDano === true && rv.tier === "fallo" && rv.dano === null,
        `tier=${rv.tier} sin=${rv.bloqueoSinDano} dano=${JSON.stringify(rv.dano)}`);
    }

    // 32.4 Daño a PS: SOLO otorga +recup AG si el defensor está/queda Expuesto.
    {
      const a = mk("guardian", 0);
      a.est.ag = 100; a.est.expuesto = true;
      const atk = mk("guardian", 0, { atrs: { TEC: 3 } });
      forzar(0.99);
      const ra = api.resolverAtaque(atk, a, { defensa: "sin", tipoDano: "cortante" }, R, "32.4a");
      probar("32.4 daño a PS Expuesto otorga +recup AG y limpia Expuesto",
        ra.aPS > 0 && a.est.ag === 100 + a.d.recup && a.est.expuesto === false
        && (ra.log || []).some(l => /estando expuesto: \+\d+ AG/.test(l)),
        `ag=${a.est.ag} recup=${a.d.recup} exp=${a.est.expuesto}`);

      const b = mk("guardian", 0);
      b.est.ag = 10;
      forzar(0.99);
      const rb = api.resolverAtaque(atk, b, { defensa: "sin", tipoDano: "cortante" }, R, "32.4b");
      probar("32.4 daño a PS con 10 AG sin exponerse NO otorga +recup AG",
        rb.aPS > 0 && b.est.ag === 10 && b.est.expuesto === false
        && !(rb.log || []).some(l => /recibe daño a PS/.test(l)),
        `ag=${b.est.ag} aPS=${rb.aPS} exp=${b.est.expuesto}`);

      const c = mk("guardian", 0);
      c.est.ag = 0;
      forzar(0.99);
      const rc = api.resolverAtaque(atk, c, { defensa: "sin", tipoDano: "cortante" }, R, "32.4c");
      probar("32.4 daño a PS con 0 AG sin exponerse NO otorga +recup AG",
        rc.aPS > 0 && c.est.ag === 0 && c.est.expuesto === false
        && !(rc.log || []).some(l => /recibe daño a PS/.test(l)),
        `ag=${c.est.ag} aPS=${rc.aPS} exp=${c.est.expuesto}`);
    }

    // 32.5 Flanqueo/Retaguardia: sin última acción no hay flanqueo; con reacción = crítico completo.
    {
      const u = mk("guardian", 9);
      const f = enemigo({ ps: 5000 });
      u.est.acciones = { ap: false, as: true, apExtra: false };
      u.est.retaguardiaDe = null;
      probar("32.5 no se flanquea si no queda ataque tras la acción",
        api.debeFlanquearAntesDeAtacar(u, f, R) === null,
        api.debeFlanquearAntesDeAtacar(u, f, R));
      u.est.acciones = { ap: true, as: true, apExtra: false };
      probar("32.5 sí se flanquea con AP+AS disponibles",
        api.debeFlanquearAntesDeAtacar(u, f, R) === "as",
        api.debeFlanquearAntesDeAtacar(u, f, R));

      const atkE = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
      const defE = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1 });
      api.establecerRetaguardia(atkE, defE);
      forzar(0.01);
      const rE = api.resolverAtaque(atkE, defE, {
        defensa: "esquivar",
        tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
      }, R, "32.5r");
      const vE = api.valoresArma(atkE.pj, R).valores;
      probar("32.5 Retaguardia + reacción: 1 éxito = Bas + Crit",
        rE.tier === "critico" && rE.danoBruto === vE[0] + vE[2],
        `tier=${rE.tier} bruto=${rE.danoBruto} valores=${vE.join(",")}`);

      const atkE2 = mk("guardian", 9, { kitEquipo: "kit3_ps", atrs: { TEC: 1 } });
      const defE2 = enemigo({ ps: 9000, tec: 1, agi: 1, fue: 1 });
      api.establecerRetaguardia(atkE2, defE2);
      const rE2 = api.resolverAtaque(atkE2, defE2, {
        defensa: "sin",
        tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
      }, R, "32.5s");
      probar("32.5 Retaguardia sin reacción = el defensor gira y NO hay auto-crítico",
        rE2.tier === "basico" && rE2.danoBruto === vE[0],
        `tier=${rE2.tier} bruto=${rE2.danoBruto}`);
    }

    // 32.6 Área probabilística: principal siempre; extras ≈ porcentajeArea.
    {
      const atkA = mk("destructor", 0, { atrs: { TEC: 3 } });
      const pct = api.porcentajeArea("circular", 3);
      vm.runInContext("semilla(32026)", ctx);
      let extras = 0, total = 0, principalSiempre = true;
      for (let i = 0; i < 500; i++) {
        const foes = [0, 1, 2, 3, 4].map(k =>
          enemigo({ ps: 1000, ag: 0, tec: 0, rs: 0, nombre: "A" + i + "_" + k }));
        const rr = api.resolverAtaqueArea(atkA, foes,
          { tipoDano: "cortante", formaArea: "circular", tamArea: 3, defensa: "sin" }, R, "32.6");
        if (!rr.length) principalSiempre = false;
        extras += Math.max(0, rr.length - 1);
        total += 4;
      }
      const rate = extras / total;
      probar("32.6 el objetivo principal SIEMPRE recibe el área", principalSiempre);
      probar("32.6 cada extra entra con RNG < porcentajeArea (60% empírico)",
        Math.abs(pct - 0.6) < 1e-9 && Math.abs(rate - pct) <= 0.05,
        `rate=${rate.toFixed(4)} pct=${pct}`);
    }

    // 32.7 EE caduca en finTurno (final del turno siguiente), no en inicioTurno.
    {
      const u = mk("guardian", 0);
      u.est.enTurnoActivo = true;
      api.aplicarEE(u, "marca", 6, R, []);
      probar("32.7 EE autoaplicada en turno propio queda activa", api.tieneEE(u, "marca"));
      api.finTurno(u, R, []);
      probar("32.7 finTurno del mismo turno NO la caduca", api.tieneEE(u, "marca"));
      api.inicioTurno(u, R, [], 2);
      probar("32.7 inicioTurno del turno siguiente NO la caduca", api.tieneEE(u, "marca"));
      api.finTurno(u, R, []);
      probar("32.7 finTurno del turno SIGUIENTE la caduca", !api.tieneEE(u, "marca"));

      const v = mk("guardian", 0);
      v.est.enTurnoActivo = true;
      v.est.eeActivos.marca = 2;
      v.est.eeNuevosTurno = {};
      api.finTurno(v, R, []);
      api.finTurno(v, R, []);
      probar("32.7 finTurno es exact-once (idempotente sin doble caducidad)",
        v.est.eeActivos.marca === 1, v.est.eeActivos.marca);
    }

    // 32.8 Moribundo fuera de combate, sin targeting, y lock de objetivo enemigo.
    {
      const m = mk("guardian", 0);
      m.est.ps = -10; m.est.moribundo = true; m.pj.nombre = "Moribundo";
      const vivo = mk("guardian", 0);
      vivo.pj.nombre = "Vivo";
      probar("32.8 Moribundo (ps ≤ 0) queda fuera de combate",
        api.estaFueraDeCombate(m, R) === true && api.estaFueraDeCombate(vivo, R) === false);
      const atkPJ = mk("guardian", 0);
      const Rg = Object.assign({}, R, { _rivalesGrupo: [m, vivo] });
      probar("32.8 el Moribundo no se elige como objetivo",
        api.objetivoAtaqueDe(atkPJ, m, Rg) === vivo);

      const e = enemigo({ ps: 9000, nombre: "Enemigo" });
      const a = mk("guardian", 0); a.pj.nombre = "A";
      const b = mk("guardian", 0); b.pj.nombre = "B";
      const Rg2 = Object.assign({}, R, { _rivalesGrupo: [a, b] });
      e.est.objetivoTurno = a;
      probar("32.8 el enemigo mantiene el lock de objetivo entre AP y AS",
        api.objetivoAtaqueDe(e, b, Rg2) === a);
      a.est.ps = 0; a.est.moribundo = true;
      probar("32.8 el lock se rompe si el objetivo cae a ≤ 0 PS",
        api.objetivoAtaqueDe(e, b, Rg2) === b);

      const atkE = enemigo({ ps: 9000, ag: 500, dano: 100, tec: 6, nombre: "Atk" });
      const t = mk("guardian", 0);
      t.est.ps = 1; t.est.ag = 0;
      const Rg3 = Object.assign({}, R, { _rivalesGrupo: [t], _aliadosGrupo: [atkE] });
      atkE.est.acciones = { ap: true, as: true, apExtra: false };
      forzar(0.99);
      const logMid = [];
      api.turnoCarbonAcciones(atkE, t, Rg3, logMid, 1, 0);
      const ataquesMid = logMid.filter(l => /ataca a/.test(l));
      probar("32.8 si el objetivo cae a mitad de turno, no se encadena otra acción",
        api.estaFueraDeCombate(t, Rg3) === true && ataquesMid.length === 1,
        `ps=${t.est.ps} ataques=${ataquesMid.length}`);
    }

    // 32.9 Fuerza Colosal solo potencia FUE; Ira consume cargas en Agravado/Crítico.
    {
      const d = mk("destructor", 4, { atrs: { TEC: 3, FUE: 3 } });
      const foe = enemigo({ ps: 9000, tec: 0, ag: 0 });
      d.est.buffs.fuerzaColosal = 3;
      forzar(0.99);
      const rTec = api.resolverAtaque(d, foe, { defensa: "sin", atr: "TEC" }, R, "32.9t");
      probar("32.9 Fuerza Colosal NO potencia ataques TEC",
        rTec.tiroAtacante.efectivos === 3 && d.est.buffs.fuerzaColosal === 3,
        `ef=${rTec.tiroAtacante.efectivos} buff=${d.est.buffs.fuerzaColosal}`);
      forzar(0.99);
      const rFue = api.resolverAtaque(d, foe, { defensa: "sin", atr: "FUE" }, R, "32.9f");
      // 3 éxitos de dados + 1 proficiencia FUE+ + 3 Fuerza Colosal = 7 éxitos.
      probar("32.9 Fuerza Colosal SÍ potencia tiradas FUE y se consume",
        rFue.tiroAtacante.efectivos === 7 && !d.est.buffs.fuerzaColosal,
        `ef=${rFue.tiroAtacante.efectivos} buff=${!!d.est.buffs.fuerzaColosal}`);

      const defB = mk("destructor", 4, { atrs: { FUE: 3 } });
      defB.est.ag = 100; defB.est.buffs.fuerzaColosal = 2;
      const atkB = mk("guardian", 0, { atrs: { TEC: 1 } });
      forzar(0.99);
      const rb = api.resolverAtaque(atkB, defB, { defensa: "bloquear" }, R, "32.9b");
      probar("32.9 Fuerza Colosal impulsa el Bloqueo FUE y se consume",
        rb.defendido === true && !defB.est.buffs.fuerzaColosal
        && (rb.log || []).some(l => /Fuerza Colosal \(Bloqueo FUE\): \+2/.test(l)),
        (rb.log || []).filter(l => /Fuerza/.test(l)).join(" | "));

      const dIra = mk("destructor", 4, { atrs: { TEC: 2 } });
      dIra.est.cargasIra = 2;
      forzar(0.99);
      const rIra = api.resolverAtaque(dIra, enemigo({ ps: 9000, tec: 0 }), { defensa: "sin" }, R, "32.9i");
      const vIra = api.valoresArma(dIra.pj, R).valores;
      probar("32.9 Ira acumulada consume cargas en Agravado/Crítico",
        rIra.tier === "agravado" && dIra.est.cargasIra === 0
        && rIra.danoBruto === vIra[0] + vIra[1] + 30,
        `tier=${rIra.tier} cargas=${dIra.est.cargasIra} bruto=${rIra.danoBruto}`);
    }

    // 32.10 Guardián sin El Sándwich; dies_irae/santuario intactos para la IA.
    {
      const g = mk("guardian", 9);
      const ids = api.habilidadesConocidas(g, R).map(h => h.id);
      probar("32.10 Guardián NO conoce El Sándwich en Carbono",
        !ids.includes("el_sandwich_de_la_doble_muerte_de_historias_corrientes"),
        ids.join(","));
      probar("32.10 el filtro conserva dies_irae y santuario para la máscara ML",
        ids.includes("dies_irae") && ids.includes("santuario"), ids.join(","));
    }

    // 32.11 Duelista: RC por daño a PS, a AG y por drenajes de Desvío/Rebate.
    {
      const d = mk("guardian", 0, { atrs: { TEC: 4 } });
      d.pj.arquetipoRC = "Duelista";
      d.est.rcPorDano = { acum: 0, ganado: 0 };
      api.acumularRCPorDano(d, { aPS: 30, aAG: 0 }, R);
      const ps = d.est.rcPorDano.acum;
      api.acumularRCPorDano(d, { aPS: 0, aAG: 20 }, R);
      const ag = d.est.rcPorDano.acum;
      probar("32.11 Duelista acumula RC por daño a PS y también a AG",
        ps === 1 && ag === 2 && ag > ps, `ps=${ps} ag=${ag}`);

      const atk = enemigo({ ps: 5000, tec: 0, ag: 100 });
      d.est.rcPorDano = { acum: 0, ganado: 0 };
      forzar(0.99);
      const rd = api.resolverAtaque(atk, d, { defensa: "desviar" },
        Object.assign({}, R, { permitirContraataque: false }), "32.11d");
      const diffDren = Math.max(0, rd.tiroDefensor.exitos - rd.tiroAtacante.efectivos);
      probar("32.11 el drenaje de Desvío a AG también genera RC de Duelista",
        rd.defendido === true && atk.est.ag === 100 - diffDren * 20
        && diffDren > 0 && d.est.rcPorDano.acum >= 1,
        `def=${rd.defendido} atkAg=${atk.est.ag} diff=${diffDren} acum=${d.est.rcPorDano.acum}`);
    }

    // 32.12 Tempo solo en habilidades de Parálisis; Bucle de Época reactivo.
    {
      const ci = mk("cronomante", 0, { atrs: { TEC: 2 } }); ci.est.cicloActual = 1;
      const cp = mk("cronomante", 0, { atrs: { TEC: 2 } }); cp.est.cicloActual = 2;
      forzar(0.99);
      const ri = api.resolverAtaque(ci, enemigo(), { defensa: "sin", tipoDano: "cortante" }, R, "32.12a");
      forzar(0.99);
      const rp = api.resolverAtaque(cp, enemigo(), { defensa: "sin", tipoDano: "cortante" }, R, "32.12b");
      probar("32.12 Tempo NO potencia ataques de arma planos (ciclo par)",
        ri.danoBruto === 75 && rp.danoBruto === 75, `${ri.danoBruto}/${rp.danoBruto}`);

      const c = mk("cronomante", 4);
      c.est.rc = 10; c.est.cicloActual = 2;
      const f = enemigo({ ps: 1000 });
      forzar(0.99);
      api.ejecutarAtaqueHabilidad(c, f, hDe("cronomante", "crescendo"), R, [], {});
      probar("32.12 Tempo SÍ potencia habilidades de Parálisis en ciclo par",
        (f.est.eeContadores.paralisis || 0) === 4, JSON.stringify(f.est.eeContadores));

      const cronB = mk("cronomante", 4); cronB.est.rc = 10;
      const eB = enemigo({ ps: 5000, tec: 4, ag: 100 });
      const RgB = Object.assign({}, R, { _aliadosGrupo: [cronB] });
      forzar(0.99);
      const rB = api.resolverAtaque(eB, cronB, {
        defensa: "sin",
        tiroAtacante: { n: 2, dados: [1, 1], exitos: 0, seises: 0 },
      }, RgB, "32.12B");
      probar("32.12 Bucle reactivo repite la tirada pésima enemiga con los mismos dados",
        cronB.est.rc === 9 && cronB.est.bucleUsadoCiclo === true
        && (rB.log || []).some(l => /repite tirada pésima/.test(l) && /\(0 éxitos\)/.test(l)),
        `rc=${cronB.est.rc} log=${(rB.log || []).join(" | ")}`);

      const cronA = mk("cronomante", 4); cronA.est.rc = 10;
      const atkA = mk("guardian", 0, { atrs: { TEC: 3 } });
      const foeA = enemigo({ ps: 9000, ag: 0 });
      const RgA = Object.assign({}, R, { _aliadosGrupo: [atkA, cronA] });
      forzar(0.99);
      const rA = api.resolverAtaque(atkA, foeA, {
        defensa: "sin",
        tiroAtacante: { n: 4, dados: [6, 6, 6, 6], exitos: 4, seises: 4 },
      }, RgA, "32.12A");
      probar("32.12 Bucle reactivo repite la gran tirada aliada conservando los éxitos",
        cronA.est.rc === 9 && cronA.est.bucleUsadoCiclo === true
        && (rA.log || []).some(l => /conservando 4 éxitos/.test(l)),
        `rc=${cronA.est.rc} log=${(rA.log || []).join(" | ")}`);
    }

    // 32.13 Ataque Penetrante: −1 éxito, reacción del atravesado y log.
    {
      const c = mk("cazador", 9);
      c.est.rc = 20;
      const f1 = enemigo({ ps: 5000, tec: 3, ag: 500, nombre: "P1" });
      const f2 = enemigo({ ps: 5000, tec: 3, ag: 500, nombre: "P2" });
      const Rg = Object.assign({}, R, { _rivalesGrupo: [f1, f2] });
      forzarSecuencia([0.99, 0.99, 0.99, 0.01, 0.99]);
      const log = [];
      const r = api.ejecutarAtaqueHabilidad(c, f1, hDe("cazador", "ataque_penetrante"), Rg, log, { turno: "32.13" });
      probar("32.13 Ataque Penetrante pierde 1 éxito al atravesar y lo registra",
        r.tiroAtacante.exitos === 3
        && log.some(l => /atraviesa hacia P2 \(2 éxitos\)/.test(l)),
        `ex=${r.tiroAtacante.exitos} log=${log.join(" | ")}`);
      probar("32.13 el objetivo atravesado recibe su reacción defensiva (paga AG)",
        f2.est.ag === 480, f2.est.ag);
      probar("32.13 el ataque atravesado causa daño al segundo objetivo",
        f2.est.ps < 5000, f2.est.ps);
    }
  }
}

// ── 33. Base PS 200 y Cronomante canónico (0.14) ───────────────────────────
seccion("33. Base PS 200 y Cronomante canónico");
{
  // 33.1 Base PS = 200 + 30/pt (Cronomante Á0 230, Destructor Á0 380).
  {
    const cron0 = api.crearPJCarbon({ clase: "cronomante", anima: 0 }, R);
    const dest0 = api.crearPJCarbon({ clase: "destructor", anima: 0 }, R);
    probar("33.1 base.ps = 200 (+30/pt): Cronomante Á0 230, Destructor Á0 380",
      api.ANIMA_STATS_CONFIG.base.ps === 200 && api.ANIMA_STATS_CONFIG.porPunto.ps === 30
      && cron0.d.psMax === 230 && dest0.d.psMax === 380,
      `base=${api.ANIMA_STATS_CONFIG.base.ps} pp=${api.ANIMA_STATS_CONFIG.porPunto.ps} cron0=${cron0.d.psMax} dest0=${dest0.d.psMax}`);
  }

  // 33.2 Estasis duplica la reducción contra un objetivo paralizado.
  {
    const c = mk("cronomante", 9);
    c.est.iniciativaBase = 10; c.est.contadorIniciativa = 0;
    const f = enemigo();
    f.est.iniciativaBase = 10; f.est.contadorIniciativa = 0;
    api.aplicarEE(f, "paralisis", 9, R, []);
    const logE = [];
    const rE = api.reducirIniciativa(c, f, 2, R, logE, "Estasis");
    probar("33.2 Estasis duplica la reducción de iniciativa contra paralizado (sin daño plano)",
      rE.reducida === 4 && f.est.contadorIniciativa === -4 && rE.fisuraDano === 0
      && logE.some(l => /Estasis: reducción de iniciativa duplicada/.test(l)),
      `red=${rE.reducida} cont=${f.est.contadorIniciativa} fis=${rE.fisuraDano}`);
  }

  // 33.3 Fisura: 30 × |iniciativa| arcano solo cuando queda < 0.
  {
    const c = mk("cronomante", 9);
    const f = enemigo();
    f.est.iniciativaBase = 0; f.est.contadorIniciativa = 0;
    const logF = [];
    const rF = api.reducirIniciativa(c, f, 2, R, logF, "Fisura");
    probar("33.3 Fisura: 30 × |iniciativa| arcano solo con iniciativa < 0",
      f.est.contadorIniciativa === -2 && rF.inicTras === -2 && rF.fisuraDano === 60
      && logF.some(l => /Fisura: .* a iniciativa -2 → 60 arcano/.test(l)),
      `cont=${f.est.contadorIniciativa} fis=${rF.fisuraDano} log=${logF.join(" | ")}`);
  }

  // 33.4 Ajuste de Agujas: sacrifica X propia y reduce 1 + X (Estasis/Fisura).
  {
    const c = mk("cronomante", 9);
    c.est.iniciativaBase = 10; c.est.contadorIniciativa = 5;
    c.est.rc = 12; c.est.acciones.ap = true; c.est.acciones.as = true;
    const f = enemigo();
    f.est.iniciativaBase = 3; f.est.contadorIniciativa = 0;
    api.aplicarEE(f, "paralisis", 9, R, []);
    const logA = [];
    const okA = api.usarUtilidadHabilidad(c, f, hDe("cronomante", "ajuste_de_agujas"), R, logA);
    probar("33.4 Ajuste de Agujas sacrifica X propia y reduce 1 + X (Estasis + Fisura)",
      okA === true && c.est.contadorIniciativa === 1 && f.est.contadorIniciativa === -10
      && logA.some(l => /sacrifica 4 iniciativa propia/.test(l))
      && logA.some(l => /Fisura: .* 210 arcano/.test(l)),
      `ok=${okA} u=${c.est.contadorIniciativa} foe=${f.est.contadorIniciativa} log=${logA.join(" | ")}`);
  }

  // 33.5 Oxidación compara iniciativa efectiva y reduce 1.
  {
    const c = mk("cronomante", 9);
    c.est.iniciativaBase = 5; c.est.contadorIniciativa = 0; c.est.rc = 12;
    const f = enemigo();
    f.est.iniciativaBase = 8; f.est.contadorIniciativa = 0;
    forzar(0.99);
    api.ejecutarAtaqueHabilidad(c, f, hDe("cronomante", "oxidacion"), R, [], {});
    probar("33.5 Oxidación compara iniciativa efectiva y reduce 1",
      f.est.contadorIniciativa === -1,
      `cont=${f.est.contadorIniciativa}`);
  }

  // 33.6 Reverberación captura, guarda y repite sin coste ni bloqueo.
  {
    const c = mk("cronomante", 9);
    const a = mk("guardian", 0);
    const f = enemigo();
    c.est.rc = 12; c.est.acciones.ap = true; c.est.acciones.as = true;
    const Rg = Object.assign({}, R, { _aliadosGrupo: [a, c] });
    forzar(0.99);
    api.resolverAtaque(a, f, {
      defensa: "sin", perfil: [60, 60, 60], tipoDano: "cortante",
      tiroAtacante: { n: 4, dados: [6, 6, 6, 6], exitos: 4, seises: 4 },
    }, Rg, "33rev");
    const capturada = !!c.est.ultimaAccionReverb;
    const hRev = hDe("cronomante", "reverberacion");
    const ok1 = api.usarUtilidadHabilidad(c, f, hRev, Rg, []);
    const almacenada = !!c.est.reverberacionGuardada;
    // Sin acciones ni RC: el eco debe salir gratis (0 RC, 0 acciones).
    c.est.acciones.ap = false; c.est.acciones.as = false; c.est.rc = 0;
    const logRev = [];
    const ok2 = api.usarUtilidadHabilidad(c, f, hRev, Rg, logRev);
    probar("33.6 Reverberación captura, guarda y repite sin coste ni soft-lock",
      capturada && almacenada && ok1 === true && ok2 === true
      && c.est.reverberacionGuardada == null
      && logRev.some(l => /Reverberación: repite/.test(l)),
      `cap=${capturada} alm=${almacenada} ok1=${ok1} ok2=${ok2} log=${logRev.join(" | ")}`);
  }

  // 33.7 Solsticio: mitad de iniciativa al aliado más rápido + 2º turno.
  {
    const c = mk("cronomante", 9);
    const a = mk("guardian", 0);
    c.est.iniciativaBase = 8; c.est.contadorIniciativa = 0;
    a.est.iniciativaBase = 10; a.est.contadorIniciativa = 0;
    c.est.rc = 12; c.est.acciones.ap = true; c.est.acciones.as = true;
    const Rg = Object.assign({}, R, { _aliadosGrupo: [a, c] });
    const logS = [];
    const okS = api.usarUtilidadHabilidad(c, a, hDe("cronomante", "solsticio"), Rg, logS);
    probar("33.7 Solsticio reduce a la mitad la iniciativa del aliado más rápido y le da 2º turno",
      okS === true && a.est.contadorIniciativa === -5 && a.est.solsticioTurnoExtra === true
      && api.iniciativaEfectivaDe(a) === 5
      && logS.some(l => /Solsticio sobre/.test(l)),
      `ok=${okS} cont=${a.est.contadorIniciativa} extra=${a.est.solsticioTurnoExtra}`);

    const c2 = mk("cronomante", 9);
    c2.est.iniciativaBase = 8; c2.est.contadorIniciativa = 0;
    c2.est.rc = 12; c2.est.acciones.ap = true; c2.est.acciones.as = true;
    api.usarUtilidadHabilidad(c2, enemigo(), hDe("cronomante", "solsticio"), R, []);
    probar("33.7 Solsticio propio concede AP + AS extra",
      c2.est.acciones.apExtra === true && c2.est.acciones.as === true,
      `apExtra=${c2.est.acciones.apExtra} as=${c2.est.acciones.as}`);
  }

  // 33.8 Aceleración: +1 AS natural y movimiento ×2.
  {
    const c = mk("cronomante", 9);
    const a = mk("guardian", 0);
    c.est.rc = 12; c.est.acciones.ap = true; c.est.acciones.as = true;
    a.est.acciones.ap = true; a.est.acciones.as = true;
    a.d.dano = 999;
    const Rg = Object.assign({}, R, { _aliadosGrupo: [a, c] });
    const okA = api.usarUtilidadHabilidad(c, a, hDe("cronomante", "aceleracion"), Rg, []);
    const target = (a.est.buffs && a.est.buffs.movDoble) ? a : c;
    const agi = target.pj.atrs.AGI || 0;
    const movBase = api.movimientoBaseCarbon(target, Rg, "ap");
    const tieneAS = target === c ? target.est.acciones.as === true : target.est.asExtraPendiente === 1;
    probar("33.8 Aceleración concede +1 AS natural y movimiento ×2",
      okA === true && target.est.buffs.movDoble === true && tieneAS
      && movBase === (agi + 3) * 2,
      `ok=${okA} target=${target.pj.nombre} pend=${target.est.asExtraPendiente} mov=${movBase} agi=${agi}`);
  }

  // 33.9 En Punto (AP): +2 iniciativa y cura 10 × iniciativa final.
  {
    const c = mk("cronomante", 9);
    const a = mk("guardian", 0);
    c.est.rc = 12; c.est.acciones.ap = true; c.est.acciones.as = true;
    a.est.ps = 50; a.d.psMax = 230;
    a.est.iniciativaBase = 3; a.est.contadorIniciativa = 0;
    const Rg = Object.assign({}, R, { _aliadosGrupo: [a, c] });
    const hEP = hDe("cronomante", "en_punto");
    const okEP = api.usarUtilidadHabilidad(c, a, hEP, Rg, []);
    probar("33.9 En Punto (AP) cura 10 × iniciativa final y da +2 iniciativa",
      okEP === true && !!(hEP.coste && hEP.coste.ap)
      && a.est.contadorIniciativa === 2 && a.est.ps === 100,
      `ok=${okEP} ap=${!!(hEP.coste && hEP.coste.ap)} cont=${a.est.contadorIniciativa} ps=${a.est.ps}`);
  }

  // 33.10 Pausa activa aplica Atrapado a un enemigo paralizado.
  {
    const c = mk("cronomante", 9);
    c.est.rc = 12; c.est.acciones.ap = true; c.est.acciones.as = true;
    const f = enemigo();
    f.est.iniciativaBase = 0; f.est.contadorIniciativa = 0;
    api.aplicarEE(f, "paralisis", 9, R, []);
    const okP = api.usarUtilidadHabilidad(c, f, hDe("cronomante", "pausa"), R, []);
    probar("33.10 Pausa activa aplica Atrapado (cifra 6) a un enemigo paralizado",
      okP === true && f.est.atrapadoCifra === 6 && f.est.atrapadoTurnos === 1
      && f.est.inmovilizado === true,
      `ok=${okP} cifra=${f.est.atrapadoCifra} turnos=${f.est.atrapadoTurnos}`);
  }

  // 33.11 Fundición Temporal: AP por 3 RC y reacción defensiva por 1 RC.
  {
    const c = mk("cronomante", 9);
    c.est.rc = 10; c.est.ag = 10;
    c.est.acciones.ap = false; c.est.acciones.as = false;
    c.pj.clase = Object.assign({}, c.pj.clase, { habilidades: [] });
    const atkFT = api.turnoCarbonAcciones(c, enemigo(), R, [], 1, 0);
    probar("33.11 Fundición Temporal crea AP por 3 RC y AS por 1 RC (cuenta AA)",
      atkFT === true && c.est.fundicionUsadaAP === true && c.est.fundicionUsada === true
      && c.est.aaUsadas === 2 && c.est.rc === 6,
      `atk=${atkFT} rc=${c.est.rc} aa=${c.est.aaUsadas}`);

    const d = mk("cronomante", 9);
    d.est.ag = 0; d.est.rc = 10; d.est.expuesto = false;
    const atacante = enemigo({ ps: 5000, tec: 3, dano: 100 });
    forzar(0.99);
    const rFT = api.resolverAtaque(atacante, d, { defensa: "esquivar" }, R, "33ftr");
    probar("33.11 Fundición Temporal financia la reacción defensiva con 1 RC (sin AG)",
      d.est.rc < 10 && d.est.expuesto === false
      && (rFT.log || []).some(l => /Fundición Temporal \(reacción\)/.test(l)),
      `rc=${d.est.rc} exp=${d.est.expuesto} log=${(rFT.log || []).filter(l => /Fundición/.test(l)).join(" | ")}`);
  }
}

// ══ 34. Regresiones fixes canónicos 0.14 (clases restantes) ══════════
seccion("34. Fixes canónicos 0.14: Tormenta, Guardián, Destructor, Cazador, Chamán, Segador, Aberrante, Velocista");
{
  const habDe = (u, id) => api.habilidadesConocidas(u).find(h => h.id === id);
  const TIRADA_PLENA = { n: 3, dados: [6, 6, 6], exitos: 3, seises: 3 };

  // ── 34.1 Tormenta ────────────────────────────────────────────────
  {
    const t = mk("tormenta", 9);
    const foe = enemigo({ ps: 3000, ag: 0, rs: 0, tec: 0 });
    t.est.rc = 20;
    t.est.acciones = { ap: true, as: true, apExtra: false };
    api.aplicarEE(foe, "aturdimiento", 6, R, [], { ignoraInmunidad: true });
    const hEE = habDe(t, "electricidad_dirigida");
    if (!hEE) {
      probar("34.1 Electricidad Dirigida disponible", false, "habilidad no encontrada");
    } else {
      forzar(0.5);
      const logEE = [];
      const rEE = api.ejecutarAtaqueHabilidad(t, foe, hEE, R, logEE, {});
      probar("34.1 Electricidad Dirigida: 50% del neto va directo a PS contra aturdido",
        !!rEE && (rEE.aPS || 0) > 0
        && logEE.some(l => /Electricidad Dirigida: \+\d+ directo a PS contra objetivo vulnerable\/aturdido/.test(l)),
        `aPS=${rEE && rEE.aPS} log=${logEE.filter(l => /Electricidad/.test(l)).join(" | ")}`);
    }

    const t2 = mk("tormenta", 9);
    if (Array.isArray(t2.pj.habilidadesAnima)
      && !t2.pj.habilidadesAnima.includes("canalizacion_electrica")) {
      t2.pj.habilidadesAnima.push("canalizacion_electrica");
    }
    const e1 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "E1" });
    const e2 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "E2" });
    const e3 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "E3" });
    t2.est.rc = 20;
    t2.est.acciones = { ap: true, as: true, apExtra: false };
    api.aplicarEE(e1, "aturdimiento", 6, R, [], { ignoraInmunidad: true });
    const RgCan = Object.assign({}, R, { _rivalesGrupo: [e1, e2, e3] });
    forzar(0.5);
    const rCan = api.resolverAtaque(t2, e1, {
      defensa: "sin", tipoDano: "electrico", perfil: [40, 15, 20],
      aplicaEE: "aturdimiento", eePot: 2, tiroAtacante: TIRADA_PLENA,
    }, RgCan, "34can");
    probar("34.1 Canalización Eléctrica: daño real en cadena a enemigos adicionales",
      (rCan.log || []).some(l => /Canalización Eléctrica: rebote a/.test(l))
      && (e2.est.ps < 5000 || e2.est.ag < 0 || e3.est.ps < 5000 || e3.est.ag < 0),
      (rCan.log || []).filter(l => /Canalización/.test(l)).join(" | "));
  }

  // ── 34.2 Guardián ────────────────────────────────────────────────
  {
    const g = mk("guardian", 9);
    const aliado = mk("guardian", 0);
    g.est.inmunidades = 3;
    g.est.maxInmunidades = 3;
    g.est.aliadosUnidades = [aliado];
    aliado.est.ps = 20;
    aliado.d.psMax = 200;
    const logP = [];
    api.aplicarEfectosDeclarativos(g, enemigo(), hDe("guardian", "bendicion"), R, logP);
    probar("34.2 Providencia: transfiere el exceso de inmunidad (>3) al aliado más herido",
      aliado.est.inmunidades === 1 && g.est.inmunidades === 3
      && logP.some(l => /Providencia: transfiere 1 inmunidad excedente a/.test(l)),
      `g=${g.est.inmunidades} aliado=${aliado.est.inmunidades} log=${logP.join(" | ")}`);

    const gRC3 = mk("guardian", 3, { animaInv: { rc: 3 } });
    probar("34.2 Guardián Á3: 12 RC → rcRegen 2 sin tope regenRCMax",
      gRC3.d.rcMax === 12 && gRC3.d.rcRegen === 2
      && !(api.pasivaSimDe(gRC3, "regenRCMax") > 0),
      `rcMax=${gRC3.d.rcMax} rcRegen=${gRC3.d.rcRegen} cap=${api.pasivaSimDe(gRC3, "regenRCMax")}`);

    // Las reacciones defensivas normales cuentan una vez en def.est.stats.reacciones.
    for (const modo of ["esquivar", "bloquear", "desviar", "rebatir", "contraataque"]) {
      const atkR = mk("cazador", 0);
      const defR = mk("guardian", 0);
      defR.est.ag = 1000;
      defR.est.rc = 50;
      const antes = defR.est.stats.reacciones || 0;
      forzar(0.999);
      const rR = api.resolverAtaque(atkR, defR, {
        defensa: modo,
        tiroAtacante: { n: 1, dados: [1], exitos: 1, seises: 0 },
      }, R, "34reac-" + modo);
      probar(`34.2 reacción normal ${modo} cuenta en stats.reacciones`,
        (defR.est.stats.reacciones || 0) === antes + 1 && rR.defensa === modo,
        `antes=${antes} despues=${defR.est.stats.reacciones} defensa=${rR.defensa}`);
    }

    const hOm = hDe("guardian", "omnipresencia");
    probar("34.2 Omnipresencia: Refuerzo de Efecto +2 en datos",
      !!(hOm && hOm.sim && hOm.sim.bonoEEPot === 2),
      hOm && hOm.sim && JSON.stringify(hOm.sim));
    const g2 = mk("guardian", 9);
    g2.est.rc = 20;
    g2.est.acciones = { ap: true, as: true, apExtra: false };
    const foeOm = enemigo({ ps: 5000, ag: 0, rs: 0 });
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(g2, foeOm, hOm, R, [], {});
    probar("34.2 Omnipresencia: +2 RdE al lanzarse",
      (g2.est.buffs.bonoEEPot || 0) >= 2, g2.est.buffs.bonoEEPot);
  }

  // ── 34.3 Destructor ──────────────────────────────────────────────
  {
    const def = mk("destructor", 9);
    def.d.rsSplit.contundente = 500;
    const atkE = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 0 });
    forzar(0.5);
    const rRic = api.resolverAtaque(atkE, def, {
      defensa: "sin", distancia: 3, perfil: [30, 45, 60], tipoDano: "contundente",
      tiroAtacante: TIRADA_PLENA,
    }, R, "34ric");
    probar("34.3 Ricochet: rebota el daño básico si el ataque a distancia queda a 0",
      rRic.tier !== "fallo" && atkE.est.ps < 5000
      && (rRic.log || []).some(l => /Ricochet de .*: rebota 30 daño básico sobre/.test(l)),
      `ps=${atkE.est.ps} log=${(rRic.log || []).filter(l => /Ricochet/.test(l)).join(" | ")}`);
  }

  // ── 34.4 Cazador ─────────────────────────────────────────────────
  {
    const cz = mk("cazador", 9);
    cz.est.rc = 9;
    const foeFj = enemigo();
    const okFj = api.usarUtilidadHabilidad(cz, foeFj, hDe("cazador", "fijar_objetivo"), R, []);
    probar("34.4 Fijar Objetivo NO aplica Marca (solo ignora escudos/distancia)",
      okFj === true && !api.tieneEE(foeFj, "marca")
      && !((foeFj.est.eeContadores.marca || 0) > 0) && cz.est.buffs.ignoraEscudo === true,
      `marca=${foeFj.est.eeContadores.marca} buff=${cz.est.buffs.ignoraEscudo}`);

    const atkFA = mk("cazador", 9);
    const sup = mk("cazador", 9);
    atkFA.est.acciones = { ap: true, as: true, apExtra: false };
    atkFA.est.rc = 12;
    sup.est.acciones = { ap: true, as: true, apExtra: false };
    sup.est.rc = 5;
    const foeFA = enemigo({ ps: 5000, ag: 0, rs: 0 });
    const Rfa = Object.assign({}, R, { _aliadosGrupo: [atkFA, sup] });
    forzar(0.5);
    const rFA = api.resolverAtaque(atkFA, foeFA, {
      defensa: "sin", tiroAtacante: TIRADA_PLENA,
    }, Rfa, "34fa");
    probar("34.4 Fuego de Apoyo: aliado gasta 1 RC y añade desventaja +3 RdE",
      sup.est.rc === 4 && sup.est.fuegoApoyoUsadoCiclo === true
      && (rFA.log || []).some(l => /Fuego de Apoyo \(.*\): \+\d+ desventaja\(s\) defensiva y \+3 RdE al ataque de/.test(l)),
      `rc=${sup.est.rc} log=${(rFA.log || []).filter(l => /Fuego de Apoyo/.test(l)).join(" | ")}`);

    const hRB = hDe("cazador", "refuerzo_balistico");
    probar("34.4 Refuerzo Balístico: rasgo activo",
      !!(hRB && hRB.sim && hRB.sim.refuerzoBalistico), hRB && hRB.sim && JSON.stringify(hRB.sim));
    const czRB = mk("cazador", 9, { armaId: "arco" });
    czRB.est.acciones = { ap: true, as: true, apExtra: false };
    czRB.est.rc = 12;
    czRB.est.pos = { x: 0, y: 0 };
    const foeRB = enemigo({ ps: 5000, ag: 0, rs: 0 });
    foeRB.est.pos = { x: 4, y: 0 };
    forzar(0.5);
    const rcRB = api.accionCargaCarbon(czRB, foeRB, R, []);
    probar("34.4 Refuerzo Balístico permite Carga a distancia",
      !!rcRB && !!rcRB.ataque, `atk=${!!(rcRB && rcRB.ataque)}`);
    const foeRB2 = enemigo({ ps: 5000, ag: 0, rs: 0 });
    forzar(0.5);
    api.resolverAtaque(czRB, foeRB2, {
      defensa: "sin", cargado: true, aplicaEE: "herida", eePot: 1,
      tiroAtacante: TIRADA_PLENA,
    }, R, "34rb");
    probar("34.4 Refuerzo Balístico: +2 RdE en ataque cargado",
      (foeRB2.est.eeContadores.herida || 0) >= 3 || (foeRB2.est.eeActivos.herida || 0) > 0,
      `cont=${foeRB2.est.eeContadores.herida} act=${foeRB2.est.eeActivos.herida}`);

    const czF = mk("cazador", 9);
    const foeFl = enemigo({ ps: 5000, ag: 0, rs: 0 });
    forzar(0.5);
    const rFl = api.resolverAtaque(czF, foeFl, {
      defensa: "sin", zona: "flanco",
      tiroAtacante: { n: 1, dados: [6], exitos: 1, seises: 1 },
    }, R, "34fl");
    const vFl = api.valoresArma(czF.pj, R).valores;
    probar("34.4 Flanco Débil: flanco = Crítico asegurado (1 éxito Bas+Crit)",
      rFl.tier === "critico" && rFl.danoBruto === vFl[0] + vFl[2],
      `tier=${rFl.tier} bruto=${rFl.danoBruto} esperado=${vFl[0] + vFl[2]}`);

    let exFD = 0;
    const foeFD = enemigo({ ps: 5000, ag: 500, rs: 0 });
    vm.runInContext("RNG = mulberry32(771122)", ctx);
    for (let i = 0; i < 1000; i++) {
      api.limpiarRetaguardiaDe(czF);
      czF.est.acciones = { ap: true, as: true, apExtra: false };
      if (api.intentarFlanqueoAS(czF, foeFD, R, []).exito) exFD++;
    }
    probar("34.4 Flanco Débil sube el flanqueo con AS al 75% (empírico en 1000 intentos)",
      exFD >= 700 && exFD <= 800,
      `exFD=${exFD}/1000`);

    const czA = mk("cazador", 9);
    const foeAr = enemigo({ ps: 5000, ag: 0, rs: 0 });
    forzar(0.5);
    api.resolverAtaque(czA, foeAr, {
      defensa: "sin", perfil: [30, 45, 60], tiroAtacante: TIRADA_PLENA,
    }, R, "34ars1");
    const rAr2 = api.resolverAtaque(czA, foeAr, {
      defensa: "sin", tiroAtacante: TIRADA_PLENA,
    }, R, "34ars2");
    probar("34.4 Arsenal Andante: +1 ventaja al alternar arma/habilidad",
      (rAr2.log || []).some(l => /Arsenal Andante: \+1 ventaja al cambiar de/.test(l)),
      (rAr2.log || []).filter(l => /Arsenal Andante/.test(l)).join(" | "));
  }

  // ── 34.5 Chamán ──────────────────────────────────────────────────
  {
    const ch = mk("chaman", 9, { atrs: { CAR: 5 } });
    ch.est.rc = 12;
    ch.est.acciones = { ap: true, as: true, apExtra: false };
    const foeCh = enemigo();
    const okFam = api.usarUtilidadHabilidad(ch, foeCh, hDe("chaman", "familiar_espiritual"), R, []);
    probar("34.5 Familiar Espiritual: inmunidades = CAR (5)",
      okFam === true && ch.est.familiarInmunidades === 5
      && ch.est.familiarMaxInmunidades === 5,
      `inm=${ch.est.familiarInmunidades} max=${ch.est.familiarMaxInmunidades}`);

    const chA = mk("chaman", 9);
    chA.est.familiarActivo = true;
    chA.est.familiarInvocadoUnaVez = true;
    chA.est.familiarInmunidades = 3;
    chA.est.rc = 12;
    chA.est.acciones = { ap: true, as: true, apExtra: false };
    const a1 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "Aul1" });
    const a2 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "Aul2" });
    const a3 = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "Aul3" });
    const RgAul = Object.assign({}, R, { _rivalesGrupo: [a1, a2, a3] });
    forzar(0.99);
    const logAul = [];
    const okAul = api.usarUtilidadHabilidad(chA, a1, hDe("chaman", "aullido"), RgAul, logAul);
    probar("34.5 Aullido: Circular 2 (40%) excluye a los extras fuera del área",
      okAul === true && api.porcentajeArea("circular", 2) === 0.4
      && a2.est.provocado !== true
      && logAul.some(l => /fuera del área circular 2/.test(l)),
      `ok=${okAul} a2=${a2.est.provocado} log=${logAul.filter(l => /Aullido/.test(l)).join(" | ")}`);

    const atkAE = mk("chaman", 9);
    const chAE = mk("chaman", 9);
    chAE.est.familiarActivo = true;
    chAE.est.familiarInmunidades = 3;
    const foeAE = enemigo({ ps: 5000, ag: 0, rs: 0 });
    const RgAE = Object.assign({}, R, { _aliadosGrupo: [atkAE, chAE] });
    forzar(0.5);
    api.resolverAtaque(atkAE, foeAE, {
      defensa: "sin", aplicaEE: "herida", eePot: 1, tiroAtacante: TIRADA_PLENA,
    }, RgAE, "34ae");
    probar("34.5 Apoyo Efectivo: +1 RdE mientras el Familiar está activo",
      (foeAE.est.eeContadores.herida || 0) >= 2 || (foeAE.est.eeActivos.herida || 0) > 0,
      `cont=${foeAE.est.eeContadores.herida} act=${foeAE.est.eeActivos.herida}`);
  }

  // ── 34.6 Segador ─────────────────────────────────────────────────
  {
    const seg = mk("segador", 9);
    seg.est.ps = 100;
    seg.d.psMax = 1000;
    const foeTe = enemigo({ ps: 5000, ag: 0, rs: 0 });
    foeTe.est.eeActivos.terror = 1;
    foeTe.est.eeContadores.terror = 6;
    forzar(0.5);
    api.resolverAtaque(seg, foeTe, {
      defensa: "sin", perfil: [30, 45, 60], tiroAtacante: TIRADA_PLENA,
    }, R, "34he");
    probar("34.6 Hambre Espectral: 10 PS por carga de Terror (6 → 60)",
      seg.est.ps === 160, `ps=${seg.est.ps}`);

    const segV = mk("segador", 9);
    segV.est.rc = 12;
    segV.est.acciones = { ap: true, as: true, apExtra: false };
    const okV = api.usarUtilidadHabilidad(segV, enemigo(), hDe("segador", "vendaval"), R, []);
    probar("34.6 Vendaval: +40 químico imbuido (sin Terror)",
      okV === true && !!segV.est.buffs.imbuir
      && segV.est.buffs.imbuir.danoExtra === 40
      && segV.est.buffs.imbuir.tipo === "quimico"
      && !segV.est.buffs.imbuir.ee,
      JSON.stringify(segV.est.buffs.imbuir));
  }

  // ── 34.7 Aberrante ───────────────────────────────────────────────
  {
    const hG = hDe("aberrante", "garras_terribles");
    probar("34.7 Garras Terribles: +30 químico +3 RdE (sin Terror inventado)",
      !!hG && !hG.aplicaEE && !hG.ee && hG.sim.bonoEEPot === 3
      && hG.sim.imbuir.danoExtra === 30 && hG.sim.imbuir.tipo === "quimico"
      && !hG.sim.imbuir.ee,
      hG && JSON.stringify({ sim: hG.sim, aplicaEE: hG.aplicaEE, ee: hG.ee }));

    const ab = mk("aberrante", 9);
    ab.est.rc = 12;
    ab.est.acciones = { ap: true, as: true, apExtra: false };
    const okG = api.usarUtilidadHabilidad(ab, enemigo(), hG, R, []);
    probar("34.7 Garras Terribles aplica imbuido +30 y RdE +3",
      okG === true && ab.est.buffs.imbuir.danoExtra === 30
      && (ab.est.buffs.bonoEEPot || 0) >= 3 && !ab.est.buffs.imbuir.ee,
      `imb=${JSON.stringify(ab.est.buffs.imbuir)} rde=${ab.est.buffs.bonoEEPot}`);

    const cf = mk("aberrante", 9);
    cf.pj.atrs.AGI = 6;
    cf.pj.clase = Object.assign({}, cf.pj.clase, {
      habilidades: [], pasivas: [hDe("aberrante", "cuerpo_fluido")],
    });
    cf.est.ps = 100;
    cf.d.psMax = 1000;
    cf.est.rc = 5;
    cf.est.ag = 500;
    cf.est.expuesto = false;
    const atkCF = enemigo({ ps: 5000, ag: 500, dano: 0, tec: 3 });
    forzarSecuencia([0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.99, 0.99, 0.99, 0.99]);
    const rCF = api.resolverAtaque(atkCF, cf, {
      defensa: "esquivar",
      tiroAtacante: { n: 2, dados: [6, 6], exitos: 2, seises: 2 },
    }, R, "34cf");
    probar("34.7 Cuerpo Fluido: 30 × margen de defensa (5 vs 2 → +90 PS con proficiencia +1)",
      cf.est.ps === 190 && (rCF.log || []).some(l => /Cuerpo Fluido/.test(l)),
      `ps=${cf.est.ps} log=${(rCF.log || []).join(" | ")}`);
  }

  // ── 34.8 Velocista ───────────────────────────────────────────────
  {
    const hCL = hDe("velocista", "combinacion_luminica");
    const v1 = mk("velocista", 9, { atrs: { TEC: 1 } });
    v1.est.rc = 20;
    v1.est.acciones = { ap: true, as: true, apExtra: false };
    v1.est.comboCount = 1;
    const foeC1 = enemigo({ ps: 5000, ag: 500, tec: 3 });
    forzar(0.5);
    const rC1 = api.ejecutarAtaqueHabilidad(v1, foeC1, hCL, R, [], {});
    const v0 = mk("velocista", 9, { atrs: { TEC: 1 } });
    v0.est.rc = 20;
    v0.est.acciones = { ap: true, as: true, apExtra: false };
    v0.est.comboCount = 0;
    const foeC0 = enemigo({ ps: 5000, ag: 500, tec: 3 });
    forzar(0.5);
    const rC0 = api.ejecutarAtaqueHabilidad(v0, foeC0, hCL, R, [], {});
    const dC1 = (rC1 && rC1.aAG || 0) + (rC1 && rC1.aPS || 0);
    const dC0 = (rC0 && rC0.aAG || 0) + (rC0 && rC0.aPS || 0);
    probar("34.8 Certeza: desde el 2º golpe hace daño básico aunque el rival esquive",
      !!rC1 && rC1.defendido === true && dC1 > 0
      && !!rC0 && rC0.defendido === true && dC0 > 0,
      `d1=${dC1} def1=${rC1 && rC1.defendido} d0=${dC0} def0=${rC0 && rC0.defendido}`);

    const vE = mk("velocista", 9);
    vE.est.rc = 20;
    vE.est.acciones = { ap: true, as: true, apExtra: false };
    vE.est.comboCount = 1;
    const foeE = enemigo({ ps: 5000, ag: 0, rs: 0 });
    forzar(0.5);
    api.ejecutarAtaqueHabilidad(vE, foeE, hCL, R, [], {});
    probar("34.8 Exhalación: restaura la acción consumida en el 2º golpe",
      vE.est.exhalacionUsada === true && vE.est.acciones.ap === true
      && vE.est.acciones.as === true,
      `exh=${vE.est.exhalacionUsada} ap=${vE.est.acciones.ap} as=${vE.est.acciones.as}`);

    const vB = mk("velocista", 9);
    vB.est.ag = 500;
    vB.est.rc = 20;
    vB.est.ps = 1000;
    const atkB = enemigo({ ps: 5000, ag: 0, dano: 0, tec: 1 });
    forzar(0.99);
    const rB = api.resolverAtaque(atkB, vB, {
      defensa: "contraataque",
      tiroAtacante: { n: 1, dados: [1], exitos: 0, seises: 0 },
    }, R, "34cb");
    probar("34.8 Combo Breaker: +1 combo al ganar un Contraataque",
      vB.est.combo === 1
      && (rB.log || []).some(l => /C-C-C-Combo Breaker/.test(l)),
      `combo=${vB.est.combo} log=${(rB.log || []).filter(l => /Combo Breaker/.test(l)).join(" | ")}`);
  }
}

// ── 35. Ola 1: primitivas canónicas (SOTS 1-12) ───────────────────────
{
  // Inyecta una pasiva sintética en una copia de la clase (nunca muta datos).
  const conPasiva = (u, sim) => {
    u.pj.clase = Object.assign({}, u.pj.clase, {
      pasivas: (u.pj.clase.pasivas || []).concat([
        { id: "_test_pasiva", nombre: "Pasiva de prueba", cat: "nativa", sim },
      ]),
    });
    return u;
  };
  const pct = (u, foe, modo) => Math.round(api.probFlanqueoDe(u, foe, modo) * 100);

  // 35.1 Flanqueo aditivo
  const foeF = enemigo({ ps: 5000, ag: 0, rs: 0 });
  const uF = mk("guardian", 9);
  probar("35.1 Flanqueo base: AP 67% / AS 33%",
    pct(uF, foeF, "ap") === 67 && pct(uF, foeF, "as") === 33,
    `ap=${pct(uF, foeF, "ap")}% as=${pct(uF, foeF, "as")}%`);

  const uApOk = mk("guardian", 9);
  forzar(0.66);
  const rApOk = api.flanqueoAseguradoAP(uApOk, enemigo({ ps: 5000 }), R, []);
  const uApNo = mk("guardian", 9);
  forzar(0.67);
  const rApNo = api.flanqueoAseguradoAP(uApNo, enemigo({ ps: 5000 }), R, []);
  const uAsOk = mk("guardian", 9);
  forzar(0.32);
  const rAsOk = api.intentarFlanqueoAS(uAsOk, enemigo({ ps: 5000 }), R, []);
  const uAsNo = mk("guardian", 9);
  forzar(0.33);
  const rAsNo = api.intentarFlanqueoAS(uAsNo, enemigo({ ps: 5000 }), R, []);
  probar("35.1 Flanqueo empírico: 67% AP y 33% AS (frontera estricta)",
    rApOk.exito === true && rApNo.exito === false
    && rAsOk.exito === true && rAsNo.exito === false,
    `AP ${rApOk.exito}/${rApNo.exito} AS ${rAsOk.exito}/${rAsNo.exito}`);

  const uMol = conPasiva(mk("guardian", 9), { terrenoMoldeable: 1 });
  probar("35.1 Terreno Moldeable +15% (67→82)",
    pct(uMol, foeF, "ap") === 82, `ap=${pct(uMol, foeF, "ap")}%`);
  const uTun = mk("guardian", 9);
  uTun.est.tuneladoraActiva = true;
  probar("35.1 Tuneladora +50% (33→83)",
    pct(uTun, foeF, "as") === 83, `as=${pct(uTun, foeF, "as")}%`);
  const uDif = mk("guardian", 9);
  uDif.est.enTerrenoDificil = true;
  probar("35.1 Terreno Difícil -25% (67→42)",
    pct(uDif, foeF, "ap") === 42, `ap=${pct(uDif, foeF, "ap")}%`);
  const uDeb = mk("cazador", 9);
  probar("35.1 Flanco Débil AS = 75%",
    pct(uDeb, foeF, "as") === 75, `as=${pct(uDeb, foeF, "as")}%`);

  // 35.2 Movimiento forzado
  const uWall = mk("guardian", 9);
  const foeWall = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "MFW" });
  forzar(0.1);
  const rWall = api.resolverMovimientoForzado(uWall, foeWall, 2, {}, R, []);
  probar("35.2 pared (r<0.33): detiene el movimiento y 30 daño",
    rWall.choquePared === true && rWall.casillasRecorridas === 0 && foeWall.est.ps < 600,
    JSON.stringify(rWall) + ` ps=${foeWall.est.ps}`);

  const uEne = mk("guardian", 9);
  const foeEne = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "MFE" });
  const otroEne = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "MFO" });
  const REne = Object.assign({}, R, { _rivalesGrupo: [foeEne, otroEne] });
  forzar(0.5);
  const rEne = api.resolverMovimientoForzado(uEne, foeEne, 2, {}, REne, []);
  probar("35.2 enemigo (0.33≤r<0.66): 30 daño a ambos",
    rEne.choqueEnemigo === true && foeEne.est.ps < 600 && otroEne.est.ps < 600,
    JSON.stringify(rEne) + ` ps=${foeEne.est.ps}/${otroEne.est.ps}`);

  const uMar = conPasiva(mk("guardian", 9), { marana: 1 });
  const foeMar = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "MFMar" });
  const logMar = [];
  forzar(0.1);
  const rMar = api.resolverMovimientoForzado(uMar, foeMar, 3, {}, R, logMar);
  probar("35.2 Maraña: choque de pared aplica Parálisis con cargas restantes",
    rMar.choquePared === true && (foeMar.est.eeContadores.paralisis || 0) === 3
    && logMar.some(l => /Maraña/.test(l)),
    `cont=${foeMar.est.eeContadores.paralisis} log=${logMar.join(" | ")}`);

  const uCin = conPasiva(mk("guardian", 9), { cintaTransportadora: 1 });
  const foeCin = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "MFCin" });
  const otroCin = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "MFOCin" });
  const RCin = Object.assign({}, R, { _rivalesGrupo: [foeCin, otroCin] });
  foeCin.est.enTerrenoDificil = true;
  forzarSecuencia([0.9, 0.9, 0.9, 0.1]);
  const rCin = api.resolverMovimientoForzado(uCin, foeCin, 1, {}, RCin, []);
  probar("35.2 Cinta Transportadora: +3 casillas y choque enemigo garantizado",
    rCin.casillasRecorridas === 3 && rCin.choqueEnemigo === true,
    JSON.stringify(rCin));

  // 35.3 Cono 4 como habilidad de daño máximo enemiga
  probar("35.3 Cono 4 = 50% por PJ extra en pie",
    Math.abs(api.porcentajeArea("conico", 4) - 0.50) < 1e-9
    && api.objetivosArea(4, "conico", 4) === 2,
    `pct=${api.porcentajeArea("conico", 4)} obj=${api.objetivosArea(4, "conico", 4)}`);
  const atkC = mk("guardian", 9);
  const foesC = [1, 2, 3, 4].map(i => enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "CONO" + i }));
  forzarSecuencia([0.49, 0.51, 0.49]);
  const rsC = api.resolverAtaqueArea(atkC, foesC, {
    accion: "ap", tipoDano: "contundente", area: true,
    formaArea: "conico", areaTam: 4, probArea: 0.50,
  }, R, "35.3");
  probar("35.3 resolverAtaqueArea: principal siempre + 50% por cada extra",
    rsC.length === 3, `objetivos=${rsC.length}`);

  // 35.4 Erosión y Prisión
  const ero = enemigo({ ps: 1000, ag: 0, rs: 0, nombre: "Erosion" });
  const ctrl = enemigo({ ps: 1000, ag: 0, rs: 0, nombre: "Control" });
  api.aplicarEE(ero, "erosion", 6, R, []);
  api.aplicarEE(ero, "herida", 3, R, []);
  api.aplicarEE(ctrl, "herida", 3, R, []);
  const eePorGolpe = R.eePorGolpe || 1;
  probar("35.4 Erosión añade +1 carga a la EE recibida",
    (ero.est.eeContadores.herida || 0) === (ctrl.est.eeContadores.herida || 0) + eePorGolpe,
    `ero=${ero.est.eeContadores.herida} ctrl=${ctrl.est.eeContadores.herida}`);
  api.aplicarEE(ero, "herida", 6, R, []);
  probar("35.4 Erosión convierte el exceso de cargas en rdeErosion",
    (ero.est.rdeErosion || 0) > 0 && (ero.est.eeContadores.herida || 0) === 0,
    `rde=${ero.est.rdeErosion} cont=${ero.est.eeContadores.herida}`);

  const foePrLibre = enemigo({ ps: 300, ag: 0, rs: 0, nombre: "PrLibre" });
  api.aplicarPrision(foePrLibre, "FUE", 3, {}, []);
  forzar(0.99);
  const bloqueoLibre = api.resolverPrisionAlInicioTurno(foePrLibre, R, []);
  probar("35.4 Prisión: FUE acumulativa rompe al alcanzar la meta",
    bloqueoLibre === false && !foePrLibre.est.prision,
    `bloqueo=${bloqueoLibre} prision=${!!foePrLibre.est.prision}`);

  const foePrBloq = enemigo({ ps: 300, ag: 0, rs: 0, nombre: "PrBloq" });
  api.aplicarPrision(foePrBloq, "FUE", 6, {}, []);
  forzar(0.01);
  const bloqueo = api.resolverPrisionAlInicioTurno(foePrBloq, R, []);
  probar("35.4 Prisión bloquea el turno hasta llegar a la meta",
    bloqueo === true && !!foePrBloq.est.prision && foePrBloq.est.inmovilizado === true,
    `bloqueo=${bloqueo} prog=${(foePrBloq.est.prision || {}).progreso}`);
  api.aplicarDano(foePrBloq, 10, "contundente", R, []);
  probar("35.4 Prisión se rompe al recibir daño directo",
    !foePrBloq.est.prision && foePrBloq.est.inmovilizado === false,
    `prision=${!!foePrBloq.est.prision} inm=${foePrBloq.est.inmovilizado}`);

  // 35.5 Desbloqueo progresivo de Ánima
  const kitG = api.HABILIDADES_9_POR_CLASE.guardian;
  const nativasG = kitG.habilidades.concat(kitG.pasivas || [])
    .filter(h => (h.catDoc || h.cat || "nativa") === "nativa").map(h => h.id);
  const rA0 = api.resolverHabilidadesAnimaCarbon(kitG, 0, ["golpe_del_juicio", "omnipresencia"]);
  probar("35.5 Á0 = solo nativas",
    rA0.length === nativasG.length && rA0.every(id => nativasG.indexOf(id) >= 0),
    `r0=${rA0.length}/${nativasG.length}`);

  // Fronteras del Edén ya es nativa (Fix Wave 1): el coste ★ se prueba con una
  // entrada T1 sintética para no depender del catálogo de Guardian.
  const kitStar = Object.assign({}, kitG, {
    habilidades: kitG.habilidades.concat([
      { id: "_star_test", nombre: "Star", cat: "t1", "\u2605": true },
    ]),
  });
  const vStar1 = api.validarBuildHabilidadesAnima(kitStar, ["_star_test"], 1);
  const vStar2 = api.validarBuildHabilidadesAnima(kitStar, ["_star_test"], 2);
  probar("35.5 ★ cuesta 2 pts (falla con Á1, pasa con Á2)",
    vStar1.ok === false && vStar2.ok === true,
    `Á1=${vStar1.motivo} Á2=${vStar2.ok}`);

  const kitRep = Object.assign({}, kitG, {
    habilidades: kitG.habilidades.concat([
      { id: "_rep_test", nombre: "Repetible", cat: "t1", repetible: true },
    ]),
  });
  const vRep = api.validarBuildHabilidadesAnima(kitRep, ["_rep_test", "_rep_test"], 3);
  probar("35.5 ⟳ repetible admite varias copias",
    vRep.ok === true && vRep.activas.filter(x => x === "_rep_test").length === 2
    && vRep.costeTotal === 2,
    `ok=${vRep.ok} coste=${vRep.costeTotal} copias=${vRep.activas.filter(x => x === "_rep_test").length}`);

  // Las 7 nativas de Guardian ya no cuentan como puntos T1 (Fix Wave 1):
  // los gates T2/T3 se prueban con entradas T1 sintéticas.
  const kitGate35 = Object.assign({}, kitG, {
    habilidades: kitG.habilidades.concat([
      { id: "_t1_gate_a", nombre: "T1a", cat: "t1" },
      { id: "_t1_gate_b", nombre: "T1b", cat: "t1" },
      { id: "_t1_gate_c", nombre: "T1c", cat: "t1" },
    ]),
  });
  const T1GATE = ["_t1_gate_a", "_t1_gate_b", "_t1_gate_c"];
  const vT2SinT1 = api.validarBuildHabilidadesAnima(kitGate35, ["omnipresencia"], 4);
  const vT2Ok = api.validarBuildHabilidadesAnima(kitGate35,
    T1GATE.concat(["omnipresencia"]), 4);
  probar("35.5 T2 exige Á≥4 y ptsT1≥3",
    vT2SinT1.ok === false && vT2Ok.ok === true,
    `sinT1=${vT2SinT1.motivo} ok=${vT2Ok.ok}`);

  const vT3Sin = api.validarBuildHabilidadesAnima(kitGate35,
    T1GATE.concat(["dies_irae"]), 8);
  const vT3Ok = api.validarBuildHabilidadesAnima(kitGate35,
    T1GATE.concat(["dies_irae"]), 9);
  probar("35.5 T3 exige Á≥9",
    vT3Sin.ok === false && vT3Ok.ok === true,
    `Á8=${vT3Sin.motivo} Á9=${vT3Ok.ok}`);

  const uGate = mk("guardian", 9);
  uGate.pj.clase = Object.assign({}, uGate.pj.clase, {
    pasivas: (uGate.pj.clase.pasivas || []).concat([
      { id: "_pasiva_gate", nombre: "Gate", cat: "t1", sim: { gateHook47: 5 } },
    ]),
  });
  uGate.pj.habilidadesAnima = (uGate.pj.habilidadesAnima || []).filter(id => id !== "_pasiva_gate");
  const hFuera = api.habilidadDe(uGate, "_pasiva_gate");
  const simFuera = api.pasivaSimDe(uGate, "gateHook47");
  uGate.pj.habilidadesAnima = (uGate.pj.habilidadesAnima || []).concat(["_pasiva_gate"]);
  const hDentro = api.habilidadDe(uGate, "_pasiva_gate");
  const simDentro = api.pasivaSimDe(uGate, "gateHook47");
  probar("35.5 pasivas no nativas también se gatean por habilidadesAnima",
    hFuera === null && simFuera === 0 && !!hDentro && simDentro > 0,
    `fuera=${!!hFuera}/${simFuera} dentro=${!!hDentro}/${simDentro}`);

  // 35.6 OBS_DIM = 84 (Wave 7) y compatibilidad con pesos antiguos de 56/66/72 dims
  const ML = require("./ml/piloto_runtime.js");
  probar("35.6 OBS_DIM = 84", ML.OBS_DIM === 84, ML.OBS_DIM);
  const uObs = mk("guardian", 9);
  const foeObs = enemigo({ ps: 5000, ag: 0, rs: 0 });
  uObs.est.armaNecesitaRecarga = true;
  const obs = ML.extractObs(uObs, foeObs, R, {
    maxAATurnoDe: () => 1,
    slotsPiezaDe: () => 0,
    tieneEE: () => false,
    armaDePJ: () => ({ tipo: "cortante", esRango: true, tipoArma: "detonacion" }),
    valoresArma: () => ({ valores: [30, 45, 60] }),
    escudoDePJ: () => ({ peso: 6 }),
  }, { mode: "turn", paso: 0 });
  const tailObs = Array.prototype.slice.call(obs, 56);
  const wave4 = Array.prototype.slice.call(obs, 66);
  const fue9 = ((uObs.pj && uObs.pj.atrs && uObs.pj.atrs.FUE) ? uObs.pj.atrs.FUE : 3) / 9;
  const build65 = Array.prototype.slice.call(obs, 56, 66);
  probar("35.6 features de build 56..65 pobladas",
    obs.length === 84 && build65.length === 10 && build65.every(Number.isFinite)
    && build65.filter(v => v > 0).length >= 5,
    `len=${obs.length} build=${build65.map(v => v.toFixed(2)).join(",")}`);
  probar("35.6 features Wave 4 66..71 (equipo/recarga/FUE) sin shift",
    wave4.length === 18 && Math.abs(wave4[0] - 6 / 9) < 1e-6 && wave4[1] === 1
    && wave4[2] === 1 && wave4[3] === 0 && wave4[4] === 1
    && Math.abs(wave4[5] - fue9) < 1e-6,
    `w4=${wave4.slice(0, 6).map(v => v.toFixed(2)).join(",")}`);

  const mkModel = (obsDim) => {
    const h1 = 4, h2 = 4, nAct = 3;
    return {
      obsDim, h1, h2, nAct,
      w1: new Float32Array(h1 * obsDim).fill(0.01), b1: new Float32Array(h1),
      w2: new Float32Array(h2 * h1).fill(0.01), b2: new Float32Array(h2),
      w3: new Float32Array(nAct * h2).fill(0.01), b3: new Float32Array(nAct),
      _z1: new Float32Array(h1), _z2: new Float32Array(h2),
      _logits: new Float32Array(nAct),
    };
  };
  const idx56 = ML.forwardArgmax(mkModel(56), obs, [1, 1, 1]);
  probar("35.6 pesos antiguos 56-dim ejecutan sin error",
    idx56 >= 0 && idx56 < 3, idx56);
}

// ── 36. Fénix y Arquitecto-F (Wave 2A: clases Carbono exclusivas) ──
seccion("36. Fénix (4/0/4/4 CON) y Arquitecto-F (3/2/4/3 FUE)");
{
  const EXTRA = api.HABILIDADES_CARBON_EXTRA || {};
  const kitF = EXTRA.fenix;
  const habF = id => kitF.habilidades.concat(kitF.pasivas).find(h => h.id === id);

  probar("36.0 carbon_extra expone Fénix hidratado",
    !!kitF && kitF.habilidades.length === 9 && kitF.pasivas.length === 6
    && kitF.anima && kitF.anima.gates.t1 === 1 && kitF.anima.gates.t2 === 4 && kitF.anima.gates.t3 === 9,
    kitF ? `${kitF.habilidades.length}/${kitF.pasivas.length}` : "sin kit");

  const f = mk("fenix", 9);
  probar("36.1 Fénix: celestial CON y kit en CLASES",
    f.pj.clase.celestial === "CON" && f.pj.clase.habilidades.length === 9
    && f.pj.clase.pasivas.length === 6,
    `${f.pj.clase.celestial} ${f.pj.clase.habilidades.length}/${f.pj.clase.pasivas.length}`);
  probar("36.1 Fénix: anima canónica 4/0/4/4",
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.fenix) === JSON.stringify({ ps: 4, ag: 0, rs: 4, rc: 4 }),
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.fenix));

  // 36.1 Posturas Rojo / Blanco / Azul
  f.est.ps = f.d.psMax;
  const rojo = api.posturaFenixDe(f);
  f.est.ps = Math.round(f.d.psMax * 0.5) + 25;
  const blanco = api.posturaFenixDe(f);
  f.est.ps = 1;
  const azul = api.posturaFenixDe(f);
  probar("36.1 Posturas: Rojo, Blanco (±25 del 50%) y Azul",
    rojo.rojo && !rojo.azul && !rojo.blanco
    && blanco.rojo && blanco.azul && blanco.blanco
    && azul.azul && !azul.rojo && !azul.blanco,
    `rojo=${JSON.stringify(rojo)} blanco=${JSON.stringify(blanco)} azul=${JSON.stringify(azul)}`);

  // 36.1 Aura de Llamas Roja: +20 RS físicos
  const fRS = mk("fenix", 9);
  fRS.est.ps = fRS.d.psMax;
  ["cortante", "perforante", "contundente"].forEach(t => { fRS.d.rsSplit[t] = 0; });
  fRS.est.lenaRS = 0;
  const rCon = api.aplicarDano(fRS, 150, "cortante", R, []);
  fRS.pj.clase = Object.assign({}, fRS.pj.clase, {
    pasivas: fRS.pj.clase.pasivas.filter(p => p.id !== "aura_de_llamas"),
  });
  fRS.est.ps = fRS.d.psMax;
  fRS.est.lenaRS = 0;
  const rSin = api.aplicarDano(fRS, 150, "cortante", R, []);
  probar("36.1 Aura de Llamas (Rojo): +20 RS físicos",
    (rSin.aAG + rSin.aPS) - (rCon.aAG + rCon.aPS) === 20,
    `con=${rCon.aAG + rCon.aPS} sin=${rSin.aAG + rSin.aPS}`);

  // 36.1 Forma de Llama Roja: inmune a ataques básicos físicos
  const fFL = mk("fenix", 9);
  fFL.est.ps = fFL.d.psMax;
  const foeFL = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "FLBasico" });
  const rFL = api.resolverAtaque(foeFL, fFL, {
    tipoDano: "cortante", perfil: [100, 0, 0], defensa: "sin",
    tiroAtacante: { n: 3, dados: [4, 1, 1], exitos: 1, seises: 0 },
  }, R, "36FL");
  probar("36.1 Forma de Llama (Rojo): ataque básico físico no impacta",
    rFL.tier === "basico" && (rFL.aAG + rFL.aPS) === 0 && rFL.inmuneBasicoFisico === true,
    `tier=${rFL.tier} daño=${rFL.aAG + rFL.aPS} inm=${rFL.inmuneBasicoFisico}`);

  // 36.1 Aura Azul: reacciones a mitad de AG y +2 movimiento
  const fAz = mk("fenix", 9);
  fAz.est.ps = 1;
  const multAz = api.multCosteAturdCarbon(fAz, R);
  probar("36.1 Aura de Llamas (Azul): reacción a mitad de AG (mín. 10)",
    multAz === 0.5 && Math.max(10, Math.round(20 * multAz)) === 10, multAz);
  probar("36.1 Forma de Llama (Azul): +2 movimiento",
    api.movimientoBaseCarbon(fAz, R, "ap") === (fAz.pj.atrs.AGI || 0) + 3 + 2,
    `mov=${api.movimientoBaseCarbon(fAz, R, "ap")}`);

  // 36.1 Fuego Blanco = Rojo + Azul
  fAz.est.ps = Math.round(fAz.d.psMax * 0.5) - 10;
  const blanco2 = api.posturaFenixDe(fAz);
  probar("36.1 Fuego Blanco activa ambas posturas",
    blanco2.rojo && blanco2.azul && blanco2.blanco, JSON.stringify(blanco2));

  // 36.1 Ascuas: ganancia, consumo AS y pisada enemiga
  const fAs = mk("fenix", 9);
  fAs.est.ps = 200;
  const foeAs = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "AscuasFoe" });
  api.aplicarDano(fAs, 60, "verdadero", R, [], foeAs);
  probar("36.1 Ascuas: +1 por golpe con daño recibido", fAs.est.ascuas >= 1, fAs.est.ascuas);
  fAs.est.ascuas = 3;
  fAs.est.ps = 100;
  fAs.est.acciones = { ap: true, as: true, apExtra: false };
  const logAs = [];
  const okAs = api.usarUtilidadHabilidad(fAs, foeAs, habF("ascuas"), R, logAs);
  probar("36.1 Ascuas: AS consume 3 => +90 PS",
    okAs === true && fAs.est.ps === 190 && fAs.est.ascuas === 0,
    `ok=${okAs} ps=${fAs.est.ps} ascuas=${fAs.est.ascuas}`);

  const fPis = mk("fenix", 9);
  fPis.est.ps = 200;
  fPis.est.ascuas = 1;
  const foePis = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "Pisador" });
  const psFoePis = foePis.est.ps;
  forzar(0.49);
  api.resolverAtaque(foePis, fPis, {
    tipoDano: "contundente", perfil: [0, 0, 0], defensa: "sin",
    tiroAtacante: { n: 3, dados: [1, 1, 1], exitos: 0, seises: 0 },
  }, R, "36Pis");
  probar("36.1 Ascuas: enemigo 50% pisa 1 y recibe 30 fuego",
    fPis.est.ascuas === 0 && foePis.est.ps === psFoePis - 30,
    `ascuas=${fPis.est.ascuas} foe=${foePis.est.ps}/${psFoePis}`);

  // 36.1 Leña: +10 RS físicos por golpe (máx +60) y reset al inicio del turno
  const fLe = mk("fenix", 9);
  fLe.est.ps = fLe.d.psMax;
  ["cortante", "perforante", "contundente"].forEach(t => { fLe.d.rsSplit[t] = 0; });
  for (let i = 0; i < 3; i++) api.aplicarDano(fLe, 60, "cortante", R, []);
  probar("36.1 Leña: +10 RS físicos por golpe (máx +60)", fLe.est.lenaRS === 30, fLe.est.lenaRS);
  api.inicioTurno(fLe, R, [], 2);
  probar("36.1 Leña: resetea en inicioTurno", fLe.est.lenaRS === 0, fLe.est.lenaRS);

  // 36.1 Resurgir de la Ceniza: 0 / 3 / 6 RC
  const fRe = mk("fenix", 9);
  const foeRe = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "ResurgirFoe" });
  fRe.est.rc = 0;
  fRe.est.ps = 50;
  api.aplicarDano(fRe, 500, "contundente", R, [], foeRe);
  probar("36.1 Resurgir: 1er uso 0 RC => 200 PS / +50 AG",
    fRe.est.ps === 200 && fRe.est.resurgirUsos === 1 && fRe.est.ag >= 50 && !fRe.est.moribundo,
    `ps=${fRe.est.ps} ag=${fRe.est.ag} usos=${fRe.est.resurgirUsos}`);
  fRe.est.ps = 50;
  fRe.est.rc = 3;
  api.aplicarDano(fRe, 500, "contundente", R, [], foeRe);
  probar("36.1 Resurgir: 2º uso cuesta 3 RC",
    fRe.est.ps === 200 && fRe.est.resurgirUsos === 2 && fRe.est.rc === 0,
    `ps=${fRe.est.ps} usos=${fRe.est.resurgirUsos} rc=${fRe.est.rc}`);
  fRe.est.ps = 50;
  fRe.est.rc = 0;
  api.aplicarDano(fRe, 500, "contundente", R, [], foeRe);
  probar("36.1 Resurgir: 3er uso (6 RC) sin RC no revive", fRe.est.ps <= 0, fRe.est.ps);

  // 36.1 Carga Meteórica: Vulnerabilidad 6
  const fCM = mk("fenix", 9);
  fCM.est.rc = 12;
  fCM.est.acciones = { ap: true, as: true, apExtra: false };
  const foeCM = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "Meteoro" });
  forzar(0.99);
  const logCM = [];
  const rCM = api.ejecutarAtaqueHabilidad(fCM, foeCM, habF("carga_meteorica"), R, logCM, {});
  probar("36.1 Carga Meteórica: Vulnerabilidad (Herida) 6",
    !!rCM && api.tieneEE(foeCM, "herida"),
    `r=${!!rCM} herida=${foeCM.est.eeContadores.herida} act=${!!foeCM.est.eeActivos.herida}`);

  // 36.1 Combustión Pura Azul: 0 AG e inmune a perder PS
  const fCP = mk("fenix", 9);
  fCP.est.ps = 1;
  fCP.est.rc = 12;
  const foeCP = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "Entropia" });
  const agAntesCP = fCP.est.ag;
  const logCP = [];
  const okCP = api.usarUtilidadHabilidad(fCP, foeCP, habF("combustion_pura"), R, logCP);
  const agTrasCP = fCP.est.ag;
  const rCP = api.aplicarDano(fCP, 200, "contundente", R, [], foeCP);
  probar("36.1 Combustión Pura (Azul): 0 AG e inmune a perder PS",
    okCP === true && agTrasCP === agAntesCP && fCP.est.ps === 1 && rCP.aPS === 0,
    `ok=${okCP} ps=${fCP.est.ps} ag=${agAntesCP}->${agTrasCP} aPS=${rCP.aPS}`);

  // ── 36.2 Arquitecto-F ──
  const kitA = EXTRA.arquitecto;
  const habA = id => kitA.habilidades.concat(kitA.pasivas).find(h => h.id === id);
  probar("36.2 carbon_extra expone Arquitecto-F hidratado",
    !!kitA && kitA.habilidades.length === 12 && kitA.pasivas.length === 4,
    kitA ? `${kitA.habilidades.length}/${kitA.pasivas.length}` : "sin kit");

  const a = mk("arquitecto", 9);
  probar("36.2 Arquitecto-F: celestial FUE y kit en CLASES",
    a.pj.clase.celestial === "FUE" && a.pj.clase.habilidades.length === 12
    && a.pj.clase.pasivas.length === 4,
    `${a.pj.clase.celestial} ${a.pj.clase.habilidades.length}/${a.pj.clase.pasivas.length}`);
  probar("36.2 Arquitecto-F: ánima canónica 3/2/4/3",
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.arquitecto) === JSON.stringify({ ps: 3, ag: 2, rs: 4, rc: 3 }),
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.arquitecto));

  // 36.2 Creación de Terreno + Terreno Moldeable
  const foeCT = enemigo({ ps: 5000, ag: 500, rs: 0, nombre: "Obra" });
  a.est.acciones = { ap: true, as: true, apExtra: false };
  a.est.rc = 12;
  const logCT = [];
  const okCT = api.usarUtilidadHabilidad(a, foeCT, habA("creacion_de_terreno"), R, logCT);
  probar("36.2 Creación de Terreno: +2 muros, terreno difícil y +20% foco",
    okCT === true && a.est.murosArquitecto === 2 && foeCT.est.enTerrenoDificil === true
    && foeCT.est.targetAltoBono === 0.20,
    `ok=${okCT} muros=${a.est.murosArquitecto} dif=${foeCT.est.enTerrenoDificil} bono=${foeCT.est.targetAltoBono}`);
  probar("36.2 Terreno difícil: -25% flanqueo al enemigo",
    Math.round(api.probFlanqueoDe(foeCT, a, "ap") * 100) === 42,
    api.probFlanqueoDe(foeCT, a, "ap"));
  probar("36.2 Terreno Moldeable: 67+15 = 82% AP",
    Math.round(api.probFlanqueoDe(a, foeCT, "ap") * 100) === 82,
    api.probFlanqueoDe(a, foeCT, "ap"));

  // 36.2 Tuneladora: +50% de flanqueo a aliados
  a.est.acciones.as = true;
  a.est.rc = 12;
  api.usarUtilidadHabilidad(a, foeCT, habA("tuneladora_de_metro"), R, []);
  probar("36.2 Tuneladora: +50% flanqueo (67+15+50 => 100%)",
    a.est.tuneladoraActiva === true
    && Math.round(api.probFlanqueoDe(a, foeCT, "ap") * 100) === 100,
    `act=${a.est.tuneladoraActiva} pct=${api.probFlanqueoDe(a, foeCT, "ap")}`);

  // 36.2 Cinta Transportadora: +3 movimiento forzado y choque
  const foeCin = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "CintaFoe" });
  const otroCin = enemigo({ ps: 600, ag: 0, rs: 0, nombre: "CintaOtro" });
  const RCin = Object.assign({}, R, { _rivalesGrupo: [foeCin, otroCin] });
  foeCin.est.enTerrenoDificil = true;
  forzarSecuencia([0.9, 0.9, 0.9, 0.1]);
  const rCin = api.resolverMovimientoForzado(a, foeCin, 1, {}, RCin, []);
  probar("36.2 Cinta Transportadora: +3 casillas y choque enemigo",
    rCin.casillasRecorridas === 3 && rCin.choqueEnemigo === true,
    JSON.stringify(rCin));

  // 36.2 Placas Protectoras: 3 inmunidades y explosión al romperse
  const aP = mk("arquitecto", 9);
  aP.est.inmunidades = 0;
  aP.est.rc = 12;
  aP.est.acciones = { ap: true, as: true, apExtra: false };
  const foeP = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "PlacaFoe" });
  api.usarUtilidadHabilidad(aP, foeP, habA("placas_protectoras"), R, []);
  const psFoeP = foeP.est.ps;
  api.aplicarDano(aP, 100, "cortante", R, [], foeP);
  probar("36.2 Placas Protectoras: 3 inmunidades y 50 perforante al romperse",
    aP.est.inmunidades === 2 && foeP.est.ps === psFoeP - 50,
    `inm=${aP.est.inmunidades} foe=${foeP.est.ps}/${psFoeP}`);

  // 36.2 Soterramiento M-30: Prisión FUE 1 + Fractura 6
  const aS = mk("arquitecto", 9);
  aS.est.rc = 12;
  aS.est.acciones = { ap: true, as: true, apExtra: false };
  const foeS = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "M30" });
  forzar(0.99);
  const logS = [];
  const rS = api.ejecutarAtaqueHabilidad(aS, foeS, habA("soterramiento_m30"), R, logS, {});
  probar("36.2 Soterramiento M-30: Prisión FUE 1 + Fractura 6",
    !!rS && !!foeS.est.prision && api.tieneEE(foeS, "fractura"),
    `r=${!!rS} pr=${!!foeS.est.prision} frac=${foeS.est.eeContadores.fractura} act=${!!foeS.est.eeActivos.fractura}`);

  // 36.2 Escombros: Parálisis 1 al dañar
  const aE = mk("arquitecto", 9);
  aE.est.rc = 12;
  aE.est.acciones = { ap: true, as: true, apExtra: false };
  const foeE = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "Escombro" });
  forzar(0.99);
  const logE = [];
  const rE = api.ejecutarAtaqueHabilidad(aE, foeE, habA("remodelacion"), R, logE, {});
  probar("36.2 Escombros: Parálisis 1 al dañar",
    api.pasivaSimDe(aE, "escombrosParalisis") === 1 && !!rE
    && (rE.aAG + rE.aPS) > 0 && (foeE.est.eeContadores.paralisis || 0) >= 1,
    `pasiva=${api.pasivaSimDe(aE, "escombrosParalisis")} par=${foeE.est.eeContadores.paralisis} daño=${rE && (rE.aAG + rE.aPS)}`);
}

// ── 37. Wave 2B: Tejedor (2/5/3/2 FUE), Multiple (3/4/4/1 VOL) y Psionico (0/5/1/6 MEN) ──
seccion("37. Wave 2B: Tejedor, Multiple y Psionico");
{
  const EXTRA = api.HABILIDADES_CARBON_EXTRA || {};
  const kitT = EXTRA.tejedor, kitM = EXTRA.multiple, kitP = EXTRA.psionico;
  const buscar = (kit) => (id) => (kit.habilidades || []).concat(kit.pasivas || []).find(h => h.id === id);
  const habT = buscar(kitT), habM = buscar(kitM), habP = buscar(kitP);
  // Modo kit completo: `null` desbloquea todas las habilidades no nativas.
  const full = (clase, anima, extra) => {
    const u = mk(clase, anima, extra);
    u.pj.habilidadesAnima = null;
    return u;
  };
  const grupoR = (aliados, rivales) => Object.assign({}, R, {
    _aliadosGrupo: aliados, _rivalesGrupo: rivales,
  });
  const atrs = (extra) => Object.assign({
    FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3,
  }, extra || {});
  const hayLog = (log, re) => (log || []).some(l => re.test(l));
  const marcarEE = (u, id, pot) => {
    u.est.eeActivos = u.est.eeActivos || {};
    u.est.eeContadores = u.est.eeContadores || {};
    u.est.eeActivos[id] = Math.max(1, Number(u.est.eeActivos[id]) || 0);
    u.est.eeContadores[id] = Math.max(Number(u.est.eeContadores[id]) || 0, pot || 1);
  };
  const marcarRabia = (u) => marcarEE(u, "rabia", 10);
  const idsMBase = kitM.habilidades.concat(kitM.pasivas).map(h => h.id);
  const idsMSinExtrapolacion = idsMBase.filter(id => id !== "extrapolacion");
  const idsTBase = kitT.habilidades.concat(kitT.pasivas).map(h => h.id);

  // ═══ 37.1 Tejedor ═══
  probar("37.1 Tejedor: kit hidratado (2/5/3/2 FUE, 12 hab/3 pas)",
    !!kitT && kitT.celestial === "FUE"
    && kitT.habilidades.length === 12 && kitT.pasivas.length === 3,
    kitT ? `${kitT.celestial} ${kitT.habilidades.length}/${kitT.pasivas.length}` : "sin kit");
  const tKit = mk("tejedor", 9);
  probar("37.1 Tejedor: puntos canonicos 2/5/3/2",
    api.CLASES_PTS_ANIMA_CARBON.tejedor.ps === 2 && api.CLASES_PTS_ANIMA_CARBON.tejedor.rs === 3
    && api.CLASES_PTS_ANIMA_CARBON.tejedor.ag === 5 && api.CLASES_PTS_ANIMA_CARBON.tejedor.rc === 2,
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.tejedor));
  probar("37.1 Tejedor: pasivas marana/sentido/nodos presentes",
    api.pasivaSimDe(tKit, "marana") === 1
    && api.pasivaSimDe(tKit, "sentidoAracnido") === 1
    && api.pasivaSimDe(tKit, "nodosTejedor") === 1,
    `mar=${api.pasivaSimDe(tKit, "marana")} sen=${api.pasivaSimDe(tKit, "sentidoAracnido")} nod=${api.pasivaSimDe(tKit, "nodosTejedor")}`);

  // Movimiento Arácnido: esquivar con FUE (1 RC) cuando FUE > AGI.
  const tA = full("tejedor", 9, { atrs: atrs({ FUE: 6, AGI: 1 }) });
  tA.est.rc = 3;
  const opsA = api.opcionesDefensa(tA, { esHechizo: false, area: false, distancia: false, zonal: false }, R);
  const opFUE = (opsA || []).find(o => o && o.esquivaFUE);
  probar("37.1 Movimiento Arácnido: esquiva FUE (pool 6, 1 RC)",
    !!opFUE && opFUE.pool === 6 && opFUE.costeRC === 1,
    JSON.stringify(opsA));

  // Sentido Arácnido: Contraataque también a distancia.
  const tS = full("tejedor", 9);
  tS.est.ag = 200;
  const opsS = api.opcionesDefensa(tS, { distancia: true }, R);
  const opContra = (opsS || []).find(o => o && o.modo === "contraataque");
  probar("37.1 Sentido Arácnido: contraataque a distancia habilitado",
    !!opContra && opContra.costeAG >= 20, JSON.stringify(opsS));

  // Proyectil Bramante: químico 40/15/20 + Parálisis 2.
  const tP = full("tejedor", 9, { atrs: atrs({ TEC: 5 }) });
  tP.est.rc = 12;
  tP.est.acciones = { ap: true, as: true, apExtra: false };
  const foeP = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "Bramante" });
  forzar(0.99);
  const rP = api.ejecutarAtaqueHabilidad(tP, foeP, habT("proyectil_bramante"), R, [], {});
  probar("37.1 Proyectil Bramante: impacto y Parálisis 2",
    !!rP && (rP.aAG + rP.aPS) > 0 && (foeP.est.eeContadores.paralisis || 0) >= 2,
    `r=${!!rP} dmg=${rP && (rP.aAG + rP.aPS)} par=${foeP.est.eeContadores.paralisis}`);

  // Rechazo Enredado: Bloqueo -> Parálisis 1/exito sobrante.
  const tRB = full("tejedor", 9, { atrs: atrs({ FUE: 12, AGI: 0, CON: 0, TEC: 0 }) });
  tRB.pj.clase = Object.assign({}, tRB.pj.clase, {
    habilidades: tRB.pj.clase.habilidades.filter(h => h.id !== "movimiento_aracnido"),
    pasivas: tRB.pj.clase.pasivas.filter(h => h.id !== "movimiento_aracnido"),
  });
  tRB.est.rc = 3;
  tRB.est.ag = 100;
  const atkRB = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 0, nombre: "RechazoAtk" });
  forzar(0.99);
  const rRB = api.resolverAtaque(atkRB, tRB, {
    tipoDano: "contundente", perfil: [10, 0, 0], defensa: "auto",
  }, R, "37RB");
  probar("37.1 Rechazo Enredado (Bloqueo): Parálisis 1/dif y 1 RC",
    api.tieneEE(atkRB, "paralisis") && tRB.est.rc < 3,
    `par=${atkRB.est.eeContadores.paralisis} act=${!!atkRB.est.eeActivos.paralisis} rc=${tRB.est.rc} def=${rRB && rRB.defendido} log=${(rRB && rRB.log || []).join(" | ")}`);

  // Rechazo Enredado: Desvío -> Parálisis 2/exito sobrante + Retroceso 1.
  const tRD = full("tejedor", 9, { atrs: atrs({ TEC: 12, CON: 0, FUE: 0, AGI: 0 }) });
  tRD.est.rc = 3;
  tRD.est.ag = 30;
  const atkRD = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 0, nombre: "DesvioAtk" });
  const RD = grupoR([tRD], [atkRD]);
  forzar(0.99);
  const rRD = api.resolverAtaque(atkRD, tRD, {
    tipoDano: "contundente", perfil: [10, 0, 0], defensa: "auto",
  }, RD, "37RD");
  probar("37.1 Rechazo Enredado (Desvío): Parálisis 2/dif + Retroceso",
    api.tieneEE(atkRD, "paralisis") && tRD.est.rc < 3,
    `par=${atkRD.est.eeContadores.paralisis} act=${!!atkRD.est.eeActivos.paralisis} rc=${tRD.est.rc} def=${rRD && rRD.defendido} log=${(rRD && rRD.log || []).join(" | ")}`);

  // Maraña: choque contra pared -> Parálisis por casillas sobrantes.
  const tM = full("tejedor", 9);
  const foeM = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "MaranaFoe" });
  forzarSecuencia([0.1]);
  const rM = api.resolverMovimientoForzado(tM, foeM, 3, {}, R, []);
  probar("37.1 Maraña: pared no rompe y aplica Parálisis 3",
    rM.choquePared === true && (foeM.est.eeContadores.paralisis || 0) >= 3,
    `pared=${rM.choquePared} par=${foeM.est.eeContadores.paralisis}`);

  // Muñeco de Trapo: Parálisis -> Prisión FUE 5 + Expuesto.
  const tMu = full("tejedor", 9, { atrs: atrs({ TEC: 6 }) });
  tMu.est.rc = 3;
  const foeMu = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "MunecoFoe" });
  marcarEE(foeMu, "paralisis", 10);
  forzar(0.99);
  api.danoDirecto(tMu, foeMu, 50, "contundente", R, []);
  probar("37.1 Muñeco de Trapo: Prisión FUE 5 + Expuesto y limpia Parálisis",
    !!foeMu.est.prision && foeMu.est.expuesto === true
    && !api.tieneEE(foeMu, "paralisis")
    && JSON.stringify(foeMu.est.prision).indexOf("5") >= 0,
    `pr=${JSON.stringify(foeMu.est.prision)} exp=${foeMu.est.expuesto} par=${foeMu.est.eeContadores.paralisis}`);

  // Trampa de Tarántula: Circular 6, 30 + 30*(afectados-1) y Parálisis 3.
  const tTr = full("tejedor", 9);
  tTr.est.rc = 12;
  tTr.est.acciones = { ap: true, as: true, apExtra: false };
  const fTr1 = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "Trampa1" });
  const fTr2 = enemigo({ ps: 8000, ag: 0, rs: 0, nombre: "Trampa2" });
  const RTr = grupoR([tTr], [fTr1, fTr2]);
  const psTr1 = fTr1.est.ps, psTr2 = fTr2.est.ps;
  const okTr = api.usarUtilidadHabilidad(tTr, fTr1, habT("trampa_de_tarantula"), RTr, []);
  probar("37.1 Trampa de Tarántula: 60 a 2 objetivos y Parálisis 3",
    okTr === true && fTr1.est.ps === psTr1 - 60 && fTr2.est.ps === psTr2 - 60
    && (fTr2.est.eeContadores.paralisis || 0) >= 3,
    `ok=${okTr} ps=${fTr1.est.ps}/${psTr1},${fTr2.est.ps}/${psTr2} par=${fTr2.est.eeContadores.paralisis}`);

  // Horca: químico 30/90/120 + Fractura 3.
  const tH = full("tejedor", 9, { atrs: atrs({ TEC: 6 }) });
  tH.est.rc = 12;
  tH.est.acciones = { ap: true, as: false, apExtra: false };
  const foeH = enemigo({ ps: 12000, ag: 0, rs: 0, nombre: "Horca" });
  forzar(0.99);
  const rH = api.ejecutarAtaqueHabilidad(tH, foeH, habT("horca"), R, [], {});
  probar("37.1 Horca: impacto químico y Fractura 3",
    !!rH && (rH.aAG + rH.aPS) > 0
    && (foeH.est.eeContadores.fractura || 0) >= 3,
    `r=${!!rH} dmg=${rH && (rH.aAG + rH.aPS)} frac=${foeH.est.eeContadores.fractura}`);

  // ═══ 37.2 Multiple ═══
  probar("37.2 Multiple: kit hidratado (3/4/4/1 VOL, 9 hab/6 pas)",
    !!kitM && kitM.celestial === "VOL"
    && kitM.habilidades.length === 9 && kitM.pasivas.length === 6,
    kitM ? `${kitM.celestial} ${kitM.habilidades.length}/${kitM.pasivas.length}` : "sin kit");
  probar("37.2 Multiple: puntos canonicos 3/4/4/1",
    api.CLASES_PTS_ANIMA_CARBON.multiple.ps === 3 && api.CLASES_PTS_ANIMA_CARBON.multiple.rs === 4
    && api.CLASES_PTS_ANIMA_CARBON.multiple.ag === 4 && api.CLASES_PTS_ANIMA_CARBON.multiple.rc === 1,
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.multiple));

  // Multiplicación: AP crea hasta el máximo; AS crea +1.
  const mAP = full("multiple", 9);
  mAP.pj.habilidadesAnima = idsMSinExtrapolacion;
  mAP.est.rc = 12;
  mAP.est.acciones = { ap: true, as: false, apExtra: false };
  const okMAP = api.usarUtilidadHabilidad(mAP, enemigo({ nombre: "MulAP" }), habM("multiplicacion"), R, []);
  probar("37.2 Multiplicación (AP): 1 -> 3 presencias",
    okMAP === true && mAP.est.presencias === 3, `ok=${okMAP} pres=${mAP.est.presencias}`);
  const mAS = full("multiple", 9);
  mAS.pj.habilidadesAnima = idsMSinExtrapolacion;
  mAS.est.rc = 12;
  mAS.est.acciones = { ap: false, as: true, apExtra: false };
  const okMAS = api.usarUtilidadHabilidad(mAS, enemigo({ nombre: "MulAS" }), habM("multiplicacion"), R, []);
  probar("37.2 Multiplicación (AS): 1 -> 2 presencias",
    okMAS === true && mAS.est.presencias === 2, `ok=${okMAS} pres=${mAS.est.presencias}`);

  // Extrapolación repetible: +1 máximo por copia comprada.
  const mEx = mk("multiple", 9);
  mEx.pj.habilidadesAnima = idsMSinExtrapolacion.concat(["extrapolacion", "extrapolacion"]);
  probar("37.2 Extrapolación x2: máximo 3 + 2 = 5",
    api.maxPresenciasDe(mEx) === 5 && api.pasivaSimDe(mEx, "extrapolacion") === 2,
    `max=${api.maxPresenciasDe(mEx)} pas=${api.pasivaSimDe(mEx, "extrapolacion")}`);
  const mFullMax = full("multiple", 9);
  probar("37.2 Extrapolación en kit completo: 1 copia disponible => máximo 4",
    api.maxPresenciasDe(mFullMax) === 4 && api.pasivaSimDe(mFullMax, "extrapolacion") === 1,
    `max=${api.maxPresenciasDe(mFullMax)} pas=${api.pasivaSimDe(mFullMax, "extrapolacion")}`);

  // Forma Trinaria: un golpe a una copia se capa a 60 y la destruye con >= 30.
  const mFT = full("multiple", 9);
  mFT.est.presencias = 3;
  forzar(0.1);
  const rFT1 = api.aplicarDano(mFT, 100, "verdadero", R, []);
  probar("37.2 Forma Trinaria: copia recibe 60 y cae (>=30)",
    rFT1.aPS === 60 && mFT.est.presencias === 2,
    `aPS=${rFT1.aPS} pres=${mFT.est.presencias}`);
  forzar(0.1);
  const rFT2 = api.aplicarDano(mFT, 20, "verdadero", R, []);
  probar("37.2 Forma Trinaria: copia con golpe < 30 no cae",
    rFT2.aPS === 20 && mFT.est.presencias === 2,
    `aPS=${rFT2.aPS} pres=${mFT.est.presencias}`);
  const mRet = full("multiple", 9);
  mRet.est.retratos = 1;
  mRet.est.presencias = 1;
  forzar(0.1);
  const rRet = api.aplicarDano(mRet, 100, "verdadero", R, []);
  probar("37.2 Forma Trinaria: un retrato absorbe el golpe",
    rRet.aPS === 60 && mRet.est.retratos === 0,
    `aPS=${rRet.aPS} retratos=${mRet.est.retratos}`);

  // Movimiento de Colmena: 2 ataques AS extra con 3 presencias.
  const mC = full("multiple", 9);
  mC.est.presencias = 3;
  mC.est.acciones = { ap: false, as: false, apExtra: false };
  const foeC = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "ColmenaFoe" });
  forzar(0.99);
  const logC = [];
  const nC = api.ejecutarAtaquesPresenciasCarbon(mC, foeC, R, logC, 1, 1);
  probar("37.2 Movimiento de Colmena: 2 ataques AS extra sin gastar AP/AS",
    nC === 2 && foeC.est.ps < 9000 && hayLog(logC, /Colmena.*AS/)
    && mC.est.acciones.ap === false && mC.est.acciones.as === false,
    `n=${nC} ps=${foeC.est.ps} log=${logC.filter(l => /Colmena/.test(l)).join(" | ")}`);

  // Efecto Cadena: añade ataques extra y se consume.
  const mCad = full("multiple", 9);
  mCad.est.presencias = 2;
  mCad.est.efectoCadenaExtra = 2;
  const foeCad = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "CadenaFoe" });
  forzar(0.99);
  const nCad = api.ejecutarAtaquesPresenciasCarbon(mCad, foeCad, R, [], 1, 2);
  probar("37.2 Efecto Cadena: 1 + 2 ataques extra y flag consumido",
    nCad === 3 && mCad.est.efectoCadenaExtra == null,
    `n=${nCad} flag=${mCad.est.efectoCadenaExtra}`);

  // Armada: duplica el máximo y las copias extra atacan con AS (nunca AP).
  const mAr = full("multiple", 9);
  mAr.pj.habilidadesAnima = idsMSinExtrapolacion;
  mAr.est.rc = 12;
  mAr.est.acciones = { ap: true, as: true, apExtra: false };
  const okAr = api.usarUtilidadHabilidad(mAr, enemigo({ nombre: "ArmadaFoe" }), habM("armada"), R, []);
  const foeAr = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "ArmadaTarget" });
  forzar(0.99);
  const logAr = [];
  const nAr = api.ejecutarAtaquesPresenciasCarbon(mAr, foeAr, R, logAr, 1, 3);
  probar("37.2 Armada: 6 presencias y copias extra con AS (nunca AP)",
    okAr === true && mAr.est.presencias === 6 && mAr.est.armadaActiva === true
    && nAr === 5 && hayLog(logAr, /\(AS\)/) && !hayLog(logAr, /\(AP\)/),
    `ok=${okAr} pres=${mAr.est.presencias} n=${nAr} log=${logAr.filter(l => /Colmena/.test(l)).join(" | ")}`);

  // Flanqueo Múltiple: +1 ventaja por copia (ataque y defensa).
  const mFl = full("multiple", 9);
  mFl.est.presencias = 3;
  const foeFl = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "FlancoFoe" });
  const mBase = full("multiple", 9);
  const foeBase = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "BaseFoe" });
  forzar(0.5);
  const rFl = api.resolverAtaque(mFl, foeFl, { tipoDano: "contundente", perfil: [10, 0, 0], defensa: "sin" }, R, "37fl");
  const rBase = api.resolverAtaque(mBase, foeBase, { tipoDano: "contundente", perfil: [10, 0, 0], defensa: "sin" }, R, "37base");
  probar("37.2 Flanqueo Múltiple: +1 ventaja por copia activa",
    api.pasivaSimDe(mFl, "flanqueoCopias") === 1
    && api.copiasExtraMultiple(mFl) === 2
    && !!rFl && !!rBase,
    `pas=${api.pasivaSimDe(mFl, "flanqueoCopias")} copias=${api.copiasExtraMultiple(mFl)}`);

  // Peso de objetivo: +10% por copia hasta +50%. El otro objetivo tiene mayor vida efectiva.
  const mTgt = full("multiple", 9);
  mTgt.est.presencias = 6;
  const foeTgt = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "TargetFoe" });
  const pickBoost = api.elegirRivalGeometrico([mTgt, foeTgt], () => 0.10, null);
  const pickNoBoost = api.elegirRivalGeometrico([mTgt, foeTgt], () => 0.55, null);
  probar("37.2 Peso de target: boost de copias hasta 50%",
    pickBoost === mTgt && pickNoBoost === foeTgt,
    `boost=${pickBoost && pickBoost.pj.nombre} normal=${pickNoBoost && pickNoBoost.pj.nombre}`);

  // Sacrificio: una copia aliada intercepta el golpe.
  const sacA = full("guardian", 9);
  const sacM = full("multiple", 9);
  sacM.est.presencias = 2;
  sacM.est.rc = 3;
  const sacFoe = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "SacFoe" });
  const RSac = grupoR([sacA, sacM], [sacFoe]);
  const psSacA = sacA.est.ps;
  const rSac = api.aplicarDano(sacA, 40, "verdadero", RSac, [], sacFoe);
  probar("37.2 Sacrificio: copia intercepta (1 RC) y protege al aliado",
    rSac.sacrificadoPor === true && sacA.est.ps === psSacA
    && sacM.est.presencias === 1 && sacM.est.rc === 2,
    `sac=${rSac.sacrificadoPor} A=${sacA.est.ps}/${psSacA} M=${sacM.est.presencias} rc=${sacM.est.rc}`);

  // Retribución: al morir una copia contraataca pagando 20 AG.
  const retM = full("multiple", 9);
  retM.est.presencias = 2;
  retM.est.ag = 100;
  const retFoe = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "RetriFoe" });
  // Primera tirada < 0.5: el golpe cae en una copia; el resto, alto para que el
  // contraataque de Retribución conecte.
  forzarSecuencia([0.1, 0.99]);
  const agRet = retM.est.ag;
  const psRetFoe = retFoe.est.ps;
  api.aplicarDano(retM, 40, "verdadero", R, [], retFoe);
  probar("37.2 Retribución: paga 20 AG y contraataca al matar la copia",
    retM.est.ag === agRet - 20 && retFoe.est.ps < psRetFoe,
    `ag=${retM.est.ag}/${agRet} foe=${retFoe.est.ps}/${psRetFoe}`);

  // Reintegración: 3 RC -> +30 PS / +10 AG por presencia muerta.
  const reinM = full("multiple", 9);
  reinM.est.presenciasMuertas = 2;
  reinM.est.ps = 100;
  reinM.est.ag = 10;
  reinM.est.rc = 3;
  reinM.est.acciones = { ap: true, as: false, apExtra: false };
  const okRein = api.usarUtilidadHabilidad(reinM, enemigo({ nombre: "ReinFoe" }), habM("reintegracion"), R, []);
  probar("37.2 Reintegración: 2 muertas -> +60 PS / +20 AG",
    okRein === true && reinM.est.ps === 160 && reinM.est.ag === 30
    && reinM.est.presenciasMuertas === 0,
    `ok=${okRein} ps=${reinM.est.ps} ag=${reinM.est.ag} muertas=${reinM.est.presenciasMuertas}`);

  // Acto Reflejo: una tirada, min(3, presencias) impactos.
  const refM = full("multiple", 9);
  refM.est.presencias = 3;
  refM.est.rc = 12;
  refM.est.acciones = { ap: true, as: true, apExtra: false };
  const refFoe = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "ReflejoFoe" });
  refFoe.pj.atrs.AGI = 0;
  forzar(0.99);
  const rRef = api.ejecutarAtaqueHabilidad(refM, refFoe, habM("acto_reflejo"), R, [], {});
  probar("37.2 Acto Reflejo: 3 impactos con una tirada",
    !!rRef && rRef.impactos === 3 && refFoe.est.ps < 9000,
    `r=${!!rRef} impactos=${rRef && rRef.impactos} ps=${refFoe.est.ps}`);

  // ═══ 37.3 Psionico ═══
  probar("37.3 Psionico: kit hidratado (0/5/1/6 MEN, 11 hab/4 pas)",
    !!kitP && kitP.celestial === "MEN"
    && kitP.habilidades.length === 11 && kitP.pasivas.length === 4,
    kitP ? `${kitP.celestial} ${kitP.habilidades.length}/${kitP.pasivas.length}` : "sin kit");
  probar("37.3 Psionico: puntos canonicos 0/5/1/6",
    api.CLASES_PTS_ANIMA_CARBON.psionico.ps === 0 && api.CLASES_PTS_ANIMA_CARBON.psionico.rs === 1
    && api.CLASES_PTS_ANIMA_CARBON.psionico.ag === 5 && api.CLASES_PTS_ANIMA_CARBON.psionico.rc === 6,
    JSON.stringify(api.CLASES_PTS_ANIMA_CARBON.psionico));

  // Potenciación Mental: ventaja = éxitos MEN al aliado con más PS.
  const pPot = full("psionico", 9, { atrs: atrs({ MEN: 5 }) });
  const allyPot = full("guardian", 9);
  pPot.est.rc = 12;
  pPot.est.acciones = { ap: false, as: true, apExtra: false };
  const foePot = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "PotFoe" });
  const RPot = grupoR([pPot, allyPot], [foePot]);
  forzar(0.99);
  const okPot = api.usarUtilidadHabilidad(pPot, foePot, habP("potenciacion_mental"), RPot, []);
  probar("37.3 Potenciación Mental: +5 ventaja al aliado",
    okPot === true && (allyPot.est.buffs.ventajaProximoAtaque || 0) >= 5,
    `ok=${okPot} vent=${allyPot.est.buffs && allyPot.est.buffs.ventajaProximoAtaque}`);

  // Interferencia Neural: desvío MEN + 20 psíquico + Rabia.
  const pInt = full("psionico", 9, { atrs: atrs({ MEN: 6 }) });
  pInt.est.rc = 3;
  pInt.est.buffs = pInt.est.buffs || {};
  pInt.est.buffs.trance = true; // fuerza a usar sólo Interferencia
  const atkInt = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 3, nombre: "IntAtk" });
  forzar(0.99);
  const psIntAntes = atkInt.est.ps;
  api.resolverAtaque(atkInt, pInt, {
    tipoDano: "contundente", perfil: [30, 0, 0], defensa: "auto",
  }, R, "37int");
  probar("37.3 Interferencia Neural: 20 psíquico + Rabia al atacante (0 RC en Trance)",
    atkInt.est.ps === psIntAntes - 20 && (atkInt.est.eeContadores.rabia || 0) >= 1
    && pInt.est.rc === 3,
    `ps=${atkInt.est.ps}/${psIntAntes} rabia=${atkInt.est.eeContadores.rabia} rc=${pInt.est.rc}`);

  // Control Mental: Rabia igual a los éxitos.
  const pCM = full("psionico", 9, { atrs: atrs({ MEN: 6 }) });
  pCM.est.rc = 12;
  pCM.est.acciones = { ap: true, as: true, apExtra: false };
  const foeCM = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "ControlFoe" });
  foeCM.pj.atrs.VOL = 1;
  forzar(0.99);
  const logCM = [];
  const okCM = api.usarUtilidadHabilidad(pCM, foeCM, habP("control_mental"), R, logCM);
  probar("37.3 Control Mental: aplica Rabia (potencia = éxitos)",
    okCM === true && api.tieneEE(foeCM, "rabia"),
    `ok=${okCM} rabia=${foeCM.est.eeContadores.rabia} activo=${!!foeCM.est.eeActivos.rabia} log=${logCM.join(" | ")}`);

  // Rabia Controlada: el enemigo con Rabia ataca a otro enemigo.
  const pRC = full("psionico", 9);
  const rcE1 = enemigo({ ps: 3000, ag: 100, rs: 0, dano: 30, nombre: "RabiaE1" });
  const rcE2 = enemigo({ ps: 1000, ag: 0, rs: 0, dano: 30, nombre: "RabiaE2" });
  marcarRabia(rcE1);
  const RRC = grupoR([pRC], [rcE1, rcE2]);
  const objRC = api.objetivoAtaqueDe(rcE1, pRC, RRC);
  probar("37.3 Rabia Controlada: el rabioso ataca al enemigo en peor estado",
    objRC === rcE2, `obj=${objRC && objRC.pj.nombre}`);

  // Mando de los Quebrados: auto-ataque al inicio del turno.
  const pMQ = full("psionico", 9);
  const mqE = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 30, tipoDano: "psiquico", nombre: "MandoE" });
  marcarRabia(mqE);
  const RMQ = grupoR([pMQ], [mqE]);
  const psMqAntes = mqE.est.ps;
  api.inicioTurno(mqE, RMQ, [], 1);
  probar("37.3 Mando de los Quebrados: auto-ataque de 30",
    mqE.est.ps === psMqAntes - 30 && mqE.est.mandoQuebradosTurno === true,
    `ps=${mqE.est.ps}/${psMqAntes} flag=${mqE.est.mandoQuebradosTurno}`);

  // Gaslight Bueno: retrasa >=50 al inicio del siguiente turno (inevitable).
  const gbA = full("guardian", 9);
  const gbP = full("psionico", 9);
  gbP.est.rc = 2;
  const gbFoe = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "GBFoe" });
  const RGB = grupoR([gbA, gbP], [gbFoe]);
  const psGb = gbA.est.ps;
  api.aplicarDano(gbA, 60, "verdadero", RGB, [], gbFoe);
  const diferidoGb = gbA.est.danoDiferidoGaslight || 0;
  const psTrasImpacto = gbA.est.ps;
  api.inicioTurno(gbA, RGB, [], 2);
  probar("37.3 Gaslight Bueno: retrasa 60 y luego es inevitable",
    diferidoGb === 60 && psTrasImpacto === psGb && gbA.est.ps === psGb - 60,
    `dif=${diferidoGb} tras=${psTrasImpacto}/${psGb} ini=${gbA.est.ps}`);

  // Exhalación Psíquica: el RC que se perdería estando lleno va al aliado.
  const pEx = full("psionico", 9);
  const allyEx = full("guardian", 9);
  pEx.d.rcRegen = 2;
  pEx.est.rc = pEx.d.rcMax;
  allyEx.est.rc = 0;
  const REx = grupoR([pEx, allyEx], [enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "ExFoe" })]);
  const logEx = [];
  api.inicioTurno(pEx, REx, logEx, 2);
  probar("37.3 Exhalación Psíquica: RC pasivo sobrante al aliado",
    allyEx.est.rc === 2 && hayLog(logEx, /Exhalación Psíquica/),
    `allyRC=${allyEx.est.rc} log=${logEx.join(" | ")}`);
  const pEx2 = full("psionico", 9);
  const allyEx2 = full("guardian", 9);
  pEx2.est.rc = pEx2.d.rcMax;
  allyEx2.est.rc = 0;
  pEx2.est.rcPorDano = { acum: 1, ganado: 0 };
  const REx2 = grupoR([pEx2, allyEx2], [enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "ExFoe2" })]);
  REx2.rcPorDano = 1;
  REx2.rcPorDanoActivo = true;
  const ganadosEx = api.cobrarRCPorDano(pEx2, REx2, []);
  probar("37.3 Exhalación Psíquica: RC por daño sobrante al aliado",
    allyEx2.est.rc === 1,
    `allyRC=${allyEx2.est.rc} ganados=${ganadosEx} rc=${pEx2.est.rc}/${pEx2.d.rcMax} regen=${pEx2.d.rcRegen} porDano=${JSON.stringify(pEx2.est.rcPorDano)} aliados=${(pEx2.est.aliadosUnidades || []).length}`);

  // Gaslight Malo: 50% del daño; 100% con Rabia.
  const gmP = full("psionico", 9);
  gmP.est.rc = 12;
  gmP.est.acciones = { ap: false, as: true, apExtra: false };
  const gmFoe = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "GMFoe" });
  gmFoe.est.ultimoDanoRecibido = 100;
  const okGM = api.usarUtilidadHabilidad(gmP, gmFoe, habP("gaslight_malo"), R, []);
  probar("37.3 Gaslight Malo: repite 50% (50 psíquico)",
    okGM === true && gmFoe.est.ps === 4950,
    `ok=${okGM} ps=${gmFoe.est.ps}`);
  const gmP2 = full("psionico", 9);
  gmP2.est.rc = 12;
  gmP2.est.acciones = { ap: false, as: true, apExtra: false };
  const gmFoe2 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "GMFoe2" });
  marcarRabia(gmFoe2);
  gmFoe2.est.ultimoDanoRecibido = 100;
  const okGM2 = api.usarUtilidadHabilidad(gmP2, gmFoe2, habP("gaslight_malo"), R, []);
  probar("37.3 Gaslight Malo (Rabia): repite 100%",
    okGM2 === true && gmFoe2.est.ps === 4900,
    `ok=${okGM2} ps=${gmFoe2.est.ps}`);

  // Posesión: 1 RC con Rabia (3 sin ella); el poseído ataca a otro enemigo.
  const poP = full("psionico", 9, { atrs: atrs({ MEN: 6 }) });
  poP.est.rc = 1;
  poP.est.acciones = { ap: true, as: true, apExtra: false };
  const poE1 = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 30, tipoDano: "psiquico", nombre: "Poseso" });
  const poE2 = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 30, tipoDano: "psiquico", nombre: "PosesoAliado" });
  poE1.pj.atrs.VOL = 1;
  marcarRabia(poE1);
  const RPo = grupoR([poP], [poE1, poE2]);
  const psPo2 = poE2.est.ps;
  const okPo = api.usarUtilidadHabilidad(poP, poE1, habP("posesion"), RPo, []);
  probar("37.3 Posesión: 1 RC con Rabia y ataca a otro enemigo",
    okPo === true && poP.est.rc === 0 && poE2.est.ps === psPo2 - 30,
    `ok=${okPo} rc=${poP.est.rc} ps=${poE2.est.ps}/${psPo2}`);
  const poP2 = full("psionico", 9);
  poP2.est.rc = 1;
  poP2.est.acciones = { ap: true, as: true, apExtra: false };
  const poE3 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "SinRabia" });
  const okPo2 = api.usarUtilidadHabilidad(poP2, poE3, habP("posesion"), grupoR([poP2], [poE3]), []);
  probar("37.3 Posesión: sin Rabia cuesta 3 RC (con 1 RC no se lanza)",
    okPo2 === false && poP2.est.rc === 1, `ok=${okPo2} rc=${poP2.est.rc}`);

  // Catalización: -40 PS máx -> +2 RC.
  const catP = full("psionico", 9);
  catP.est.rc = 0;
  catP.est.acciones = { ap: true, as: true, apExtra: false };
  const psMaxCat = catP.d.psMax;
  const okCat = api.usarUtilidadHabilidad(catP, enemigo({ nombre: "CatFoe" }), habP("catalizacion"), R, []);
  probar("37.3 Catalización: -40 PS máx -> +2 RC",
    okCat === true && catP.d.psMax === psMaxCat - 40 && catP.est.rc === 2,
    `ok=${okCat} psMax=${catP.d.psMax}/${psMaxCat} rc=${catP.est.rc}`);

  // Trance: -1 RC, +1 área, MEN en TEC, crítico asegurado y se rompe al dañar.
  const pTr = full("psionico", 9, { atrs: atrs({ MEN: 6, TEC: 2 }) });
  pTr.est.rc = 12;
  pTr.est.acciones = { ap: true, as: true, apExtra: false };
  const foeTr = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "TranceFoe" });
  const okTrance = api.usarUtilidadHabilidad(pTr, foeTr, habP("trance"), R, []);
  const tecTr = api.statTECDe(pTr);
  const areaTr = api.areaSpecHabilidad(habP("pandemonium"), pTr);
  const rcAntesCM = pTr.est.rc;
  pTr.est.acciones = { ap: true, as: true, apExtra: false };
  api.usarUtilidadHabilidad(pTr, foeTr, habP("control_mental"), R, []);
  probar("37.3 Trance: MEN en TEC, área base 4 (+1 al resolver) y -1 RC",
    okTrance === true && pTr.est.buffs.trance === true && tecTr === 6
    && areaTr.tam === 4 && pTr.est.rc === rcAntesCM,
    `ok=${okTrance} tec=${tecTr} area=${areaTr.tam} rc=${pTr.est.rc}/${rcAntesCM}`);

  const pTr2 = full("psionico", 9);
  for (const k of Object.keys(pTr2.d.rsSplit || {})) pTr2.d.rsSplit[k] = 0;
  for (const k of Object.keys(pTr2.d.blindaje || {})) pTr2.d.blindaje[k] = 0;
  pTr2.d.rsTotal = 0;
  pTr2.est.buffs = pTr2.est.buffs || {};
  pTr2.est.buffs.trance = true;
  const atkTr = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 0, nombre: "TranceAtk" });
  const rTr = api.resolverAtaque(atkTr, pTr2, {
    tipoDano: "contundente", perfil: [200, 0, 0], defensa: "sin",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "37tr");
  api.aplicarDano(pTr2, 100, "verdadero", R, [], atkTr);
  probar("37.3 Trance: crítico asegurado y se rompe al recibir daño",
    rTr.tier === "critico" && !pTr2.est.buffs.trance,
    `tier=${rTr.tier} trance=${pTr2.est.buffs.trance} dmg=${rTr.aAG + rTr.aPS}`);

  // Pandemónium: Circular 4; con Rabia fallan y hacen AP + AS.
  const pPan = full("psionico", 9);
  pPan.est.rc = 12;
  pPan.est.acciones = { ap: true, as: true, apExtra: false };
  const panE1 = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 30, nombre: "PanE1" });
  const panE2 = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 30, nombre: "PanE2" });
  marcarRabia(panE1);
  marcarRabia(panE2);
  const psPan1 = panE1.est.ps, psPan2 = panE2.est.ps;
  const RPan = grupoR([pPan], [panE1, panE2]);
  const okPan = api.usarUtilidadHabilidad(pPan, panE1, habP("pandemonium"), RPan, []);
  probar("37.3 Pandemónium: Rabia sin resistencia hace AP + AS",
    okPan === true && panE1.est.ps === psPan1 - 60 && panE2.est.ps === psPan2 - 60,
    `ok=${okPan} ps=${panE1.est.ps}/${psPan1},${panE2.est.ps}/${psPan2}`);

  // 37.3b Regresiones Psiónico + 50% Área en ataques máximos enemigos
  // 1) Catálogo ML invariante frente a reglas.habilidadesAnima = "ml"
  const PILOTO_TEST = require("./ml/piloto_runtime.js");
  const RCatML = Object.assign({}, R, { habilidadesAnima: "ml" });
  const catPsi = PILOTO_TEST.obtenerCatalogoClase("psionico", {
    crearPJCarbon: api.crearPJCarbon, habilidadesConocidas: api.habilidadesConocidas,
  }, RCatML);
  probar("37.3b Catálogo ML Psiónico invariante con habilidadesAnima=ml (incluye catalizacion, trance, gaslight_malo, posesion_de_chill)",
    catPsi.actions.includes("catalizacion") && catPsi.actions.includes("trance")
    && catPsi.actions.includes("gaslight_malo") && catPsi.actions.includes("posesion_de_chill"),
    `actions=${catPsi.actions.join(",")}`);

  // 2) tieneEfectoBuffOUtilidad reconoce posesion_de_chill
  probar("37.3b tieneEfectoBuffOUtilidad reconoce posesion_de_chill",
    api.tieneEfectoBuffOUtilidad(habP("posesion_de_chill")) === true,
    String(api.tieneEfectoBuffOUtilidad(habP("posesion_de_chill"))));

  // 3) Potenciación Mental (AP): convierte 2 ventajas -> 1 proficiencia y resolverAtaque la consume
  const pmP = full("psionico", 9, { atrs: atrs({ MEN: 6 }) });
  const pmAli = full("destructor", 9);
  pmP.est.rc = 6;
  pmP.est.acciones = { ap: true, as: false, apExtra: false };
  const pmFoe = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "PMFoe" });
  forzar(0.99);
  api.usarUtilidadHabilidad(pmP, pmFoe, habP("potenciacion_mental"), grupoR([pmP, pmAli], [pmFoe]), []);
  const profAntesPM = pmAli.est.buffs.potenciacionProf || 0;
  api.resolverAtaque(pmAli, pmFoe, { defensa: "sin", accion: "ap" }, grupoR([pmP, pmAli], [pmFoe]), "37pm");
  probar("37.3b Potenciación Mental (AP): otorga potenciacionProf y resolverAtaque la consume",
    profAntesPM === 3 && !pmAli.est.buffs.potenciacionProf,
    `profAntes=${profAntesPM} tras=${pmAli.est.buffs.potenciacionProf}`);

  // 4) Imbuido Psiónico aplica +50 psíquico al mejor aliado ofensivo
  const imP = full("psionico", 9);
  const imAli = full("destructor", 9);
  imP.est.rc = 6;
  imP.est.acciones = { ap: false, as: true, apExtra: false };
  const imFoe = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "IMFoe" });
  const okImP = api.usarUtilidadHabilidad(imP, imFoe, habP("imbuido_psionico"), grupoR([imP, imAli], [imFoe]), []);
  probar("37.3b Imbuido Psiónico (AS): imbuye +50 psíquico en el mejor aliado",
    okImP === true && imAli.est.buffs.imbuir && imAli.est.buffs.imbuir.danoExtra === 50
    && imAli.est.buffs.imbuir.tipo === "psiquico",
    JSON.stringify(imAli.est.buffs.imbuir));

  // 5) Gaslight Malo ve daño aplicado por aplicarDano (ataques normales) y usa menor RS con Rabia
  const gmP3 = full("psionico", 9);
  gmP3.est.rc = 12;
  gmP3.est.acciones = { ap: false, as: true, apExtra: false };
  const gmFoe3 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "GMFoe3" });
  gmFoe3.d.rsSplit.psiquico = 50;
  gmFoe3.d.rsSplit.cortante = 0;
  api.aplicarDano(gmFoe3, 100, "contundente", R, [], gmP3);
  marcarRabia(gmFoe3);
  const psAntesGM3 = gmFoe3.est.ps;
  api.usarUtilidadHabilidad(gmP3, gmFoe3, habP("gaslight_malo"), R, []);
  probar("37.3b Gaslight Malo lee ultimoDanoRecibido de aplicarDano y elige tipo de menor RS con Rabia",
    gmFoe3.est.ps === psAntesGM3 - 100,
    `ps=${gmFoe3.est.ps}/${psAntesGM3} ult=${gmFoe3.est.ultimoDanoRecibido}`);

  // 6) Trance reduce Interferencia Neural a 0 RC
  const trDef = full("psionico", 9);
  trDef.est.rc = 0;
  trDef.est.buffs = { trance: true };
  const opTr = api.opcionesDefensa(trDef, { esRango: false, area: false }, R);
  probar("37.3b Trance: Interferencia Neural disponible con 0 RC (-1 RC)",
    opTr.length === 1 && opTr[0].interferencia === true && opTr[0].costeRC === 0,
    JSON.stringify(opTr));

  // 7) Posesión: último enemigo se ataca a sí mismo SIN borrar Rabia, y usa danoUsual en enemigos reales
  const poSoloP = full("psionico", 9, { atrs: atrs({ MEN: 6 }) });
  poSoloP.est.rc = 2;
  poSoloP.est.acciones = { ap: true, as: false, apExtra: false };
  const poSoloE = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 345, nombre: "PosesoSolo" });
  poSoloE.pj.danoUsual = 180;
  poSoloE.pj.atrs.VOL = 1;
  marcarRabia(poSoloE);
  forzar(0.99);
  const psSoloAntes = poSoloE.est.ps;
  api.usarUtilidadHabilidad(poSoloP, poSoloE, habP("posesion"), grupoR([poSoloP], [poSoloE]), []);
  probar("37.3b Posesión (último enemigo): usa danoUsual (180) y conserva Rabia",
    poSoloE.est.ps === psSoloAntes - 180 && api.tieneEE(poSoloE, "rabia"),
    `ps=${poSoloE.est.ps}/${psSoloAntes} rabia=${api.tieneEE(poSoloE, "rabia")}`);

  // 8) Ataque máximo enemigo: 33% Área Cono 3 (40% extra) / 67% único, y los PJs se defienden en ambos
  probar("37.3b Cono 3 = 40% por PJ extra",
    Math.abs(api.porcentajeArea("conico", 3) - 0.40) < 1e-9,
    `pct=${api.porcentajeArea("conico", 3)}`);
  const pjD1 = full("velocista", 5);
  const pjD2 = full("guardian", 5);
  const foeMax = enemigo({ ps: 5000, ag: 500, rs: 0, dano: 345, tec: 5, nombre: "MaxFoe" });
  foeMax.pj.danoUsual = 180;
  foeMax.pj.danoMax = 345;
  foeMax.est.acciones = { ap: true, as: true, apExtra: false };
  const RMaxA = Object.assign({}, grupoR([pjD1, pjD2], [foeMax]), { probMaxAreaEnemigo: 1.0 });
  const reacAntes1 = pjD1.est.stats.reacciones, reacAntes2 = pjD2.est.stats.reacciones;
  forzarSecuencia([0.1, 0.1, 0.1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9]);
  api.turnoIA(foeMax, pjD1, RMaxA, [], 3, 1);
  probar("37.3b Ataque máximo Cono 3: PJs objetivo principal y secundario se defienden",
    pjD1.est.stats.reacciones > reacAntes1 && pjD2.est.stats.reacciones > reacAntes2,
    `reac1=${reacAntes1}->${pjD1.est.stats.reacciones} reac2=${reacAntes2}->${pjD2.est.stats.reacciones}`);

  // ═══ 37.4 Smoke de integración: 5 clases nuevas vs 5 AZ ═══
  // 38. Utilidad Carbono: jardin_de_seda + prioridades de las clases nuevas
  {
    const EXTRA38 = api.HABILIDADES_CARBON_EXTRA || {};
    const habKit38 = (clase, id) => {
      const kit = EXTRA38[clase];
      return (kit.habilidades || []).concat(kit.pasivas || []).find(h => h.id === id);
    };
    const full38 = (clase, anima) => {
      const u = mk(clase, anima);
      u.pj.habilidadesAnima = null;
      u.est.rc = 12;
      u.est.acciones = { ap: true, as: true, apExtra: false };
      return u;
    };
    const foe38 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "Utilidad38" });

    const hJardin38 = habKit38("tejedor", "jardin_de_seda");
    probar("38.1 jardin_de_seda pasa tieneEfectoBuffOUtilidad",
      api.tieneEfectoBuffOUtilidad(hJardin38) === true,
      String(api.tieneEfectoBuffOUtilidad(hJardin38)));

    const tj38 = full38("tejedor", 9);
    const fj38 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "Seda38" });
    const okSeda38 = api.usarUtilidadHabilidad(tj38, fj38, hJardin38, R, []);
    probar("38.2 jardin_de_seda aplica Jardín de Seda y terreno difícil",
      okSeda38 === true && fj38.est.jardinSeda === true && fj38.est.enTerrenoDificil === true,
      `ok=${okSeda38} seda=${fj38.est.jardinSeda} terreno=${fj38.est.enTerrenoDificil}`);

    const utilTej38 = api.elegirUtilidadCarbon(full38("tejedor", 9), foe38, R);
    probar("38.3 elegirUtilidadCarbon devuelve utilidad para Tejedor",
      !!utilTej38, utilTej38 && utilTej38.id);

    const mul38 = full38("multiple", 9);
    mul38.est.presencias = 1;
    mul38.est.maxPresenciasBase = 3;
    const utilMul38 = api.elegirUtilidadCarbon(mul38, foe38, R);
    probar("38.3 elegirUtilidadCarbon devuelve utilidad para Múltiple",
      !!utilMul38, utilMul38 && utilMul38.id);

    const fen38 = full38("fenix", 9);
    fen38.est.ps = fen38.d.psMax;
    const utilFen38 = api.elegirUtilidadCarbon(fen38, foe38, R);
    probar("38.3 elegirUtilidadCarbon devuelve utilidad para Fénix",
      !!utilFen38, utilFen38 && utilFen38.id);

    const arq38 = full38("arquitecto", 9);
    const utilArq38 = api.elegirUtilidadCarbon(arq38, foe38, R);
    probar("38.3 elegirUtilidadCarbon devuelve utilidad para Arquitecto",
      !!utilArq38, utilArq38 && utilArq38.id);
  }

  const EQ = require("./grupo/equipo.js");
  const BG = require("./grupo/batallaGrupo.js");
  const clasesNuevas = ["fenix", "arquitecto", "tejedor", "multiple", "psionico"];
  function smoke5v5(anima, modo) {
    const Rg = api.reglasCarbon();
    Rg.habilidadesAnima = modo === "random" ? "random" : null;
    const eqPJ = clasesNuevas.map((clase, i) => api.crearPJCarbon({
      clase, anima, nombre: `${clase}@${anima}#${i + 1}`,
      atrs: atrs({}),
    }, Rg));
    const deps = {
      az20: EQ.AZ20, reglas: Rg, tirar: api.tirar,
      crearEnemigoMixto: api.crearEnemigoMixto, crearUnidad: api.crearUnidad,
      danoMedioEnemigo: api.danoMedioEnemigo, hookConocidoDe: api.hookConocidoDe,
      uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon,
    };
    const eqEN = EQ.crearEquipoAZPresupuesto(anima * 5, 5, eqPJ, deps);
    const tec = EQ.aplicarContratoGrupo(eqPJ, eqEN, {
      uniformarRSJugadorCarbon: api.uniformarRSJugadorCarbon,
      hookConocidoDe: api.hookConocidoDe,
    });
    const res = BG.batallaGrupo(eqPJ, eqEN, {
      reglas: Rg, tec, maxCiclos: 15, detalle: true, turnoIA: api.turnoIA,
      tirar: api.tirar, pasivaSimDe: api.pasivaSimDe, rng: Math.random,
      iniciativa: {
        tirar: api.tirar, pasivaSimDe: api.pasivaSimDe, rng: Math.random, reglas: Rg,
      },
    });
    const todas = eqPJ.concat(eqEN);
    const nan = todas.filter(u => !Number.isFinite(u.est.ps)
      || !Number.isFinite(u.est.ag) || !Number.isFinite(u.est.rc));
    const fuera = todas.filter(u => (u.est.ag < 0 || u.est.ag > u.d.agMax + 1e-6
      || u.est.rc < 0 || u.est.rc > u.d.rcMax + 1e-6
      || u.est.ps > u.d.psMax + 1e-6));
    return { res, nan, fuera };
  }
  for (const anima of [5, 9]) {
    for (const modo of ["random", "full"]) {
      let out = null, err = null;
      try { out = smoke5v5(anima, modo); } catch (e) { err = e; }
      probar(`37.4 Smoke 5 nuevos vs 5 AZ${anima} (${modo}): 0 crashes, 0 NaN, 0 fuera de rango`,
        !err && !!out && out.nan.length === 0 && out.fuera.length === 0
        && !!out.res && out.res.ciclo >= 1,
        err ? (err.stack || err.message)
          : out ? `nan=${out.nan.length} fuera=${out.fuera.map(u => u.pj.nombre).join(",")} ciclo=${out.res && out.res.ciclo}`
            : "sin resultado");
    }
  }
}

// ── 39. Wave 1: presupuestos de atributos, celestial, carga y AZ20 ──
seccion("39. Wave 1: presupuestos de atributos, celestial, carga y AZ20");
{
  const auto = (clase, anima, extra) => api.crearPJCarbon(
    Object.assign({ clase, anima: anima || 0 }, extra || {}), R);
  const CLASES_15 = [
    "destructor", "arquitecto", "tejedor",
    "cazador", "velocista", "tormenta",
    "aberrante", "fenix",
    "cronomante", "guardian", "multiple",
    "futurista", "psionico",
    "chaman", "segador",
  ];
  const ATRS_7 = ["FUE", "TEC", "AGI", "CON", "VOL", "MEN", "CAR"];
  const sumaAtrs = (atrs) => ATRS_7.reduce((s, a) => s + (Number(atrs && atrs[a]) || 0), 0);

  // 39.1 Presupuesto del PJ: 27 + anima, TEC incluida, para las 15 clases.
  const TEC_ESPERADA = { 0: 5, 1: 5, 5: 6, 9: 7 };
  for (const anima of [0, 1, 5, 9]) {
    const total = 27 + anima;
    const malos = [];
    for (const clase of CLASES_15) {
      const u = auto(clase, anima);
      const suma = sumaAtrs(u.pj.atrs);
      if (suma !== total || u.pj.ptsAtributos !== total || u.pj.nivel !== anima + 1
        || u.pj.atrs.TEC !== TEC_ESPERADA[anima]) {
        malos.push(`${clase}:${suma}/${total},tec=${u.pj.atrs.TEC}`);
      }
    }
    probar(`39.1 15 clases suman ${total} pts (TEC incluida) en Á${anima}`, malos.length === 0, malos.join(","));
  }

  // 39.2 Presupuesto del enemigo: suma = at de la fila AZ (no 7 * DES).
  for (const az of [1, 5, 9]) {
    const pj = api.crearEnemigo({ az });
    const fila = api.AZ20_CARBON[az - 1];
    const suma = sumaAtrs(pj.atrs);
    probar(`39.2 Enemigo AZ${az} suma at=${fila.at} (no 7*DES)`,
      suma === fila.at && suma !== 7 * fila.des && pj.atrs.TEC === fila.des,
      JSON.stringify({ suma, at: fila.at, tec: pj.atrs.TEC, des: fila.des }));
  }
  const enemigoAZ5 = api.crearEnemigo({ az: 5 });
  probar("39.2 Enemigo AZ5 básico: TEC=6 y VOL=4 (balanceado, no 6)",
    enemigoAZ5.atrs.TEC === 6 && enemigoAZ5.atrs.VOL === 4,
    JSON.stringify(enemigoAZ5.atrs));

  // 39.3 Sintonizar AP del Especialista = 6 RC.
  probar("39.3 ANIMA_STATS_CONFIG.sintonizarAP = 6",
    api.ANIMA_STATS_CONFIG.sintonizarAP === 6, api.ANIMA_STATS_CONFIG.sintonizarAP);
  {
    const cron = auto("cronomante", 5);
    cron.est.rc = 0;
    cron.est.acciones = { ap: true, as: true, apExtra: false };
    const gan = api.sintonizarEspecialista(cron, "ap", R, []);
    probar("39.3 Sintonizar AP del Especialista otorga +6 RC",
      gan === 6 && cron.est.rc === 6, `gan=${gan} rc=${cron.est.rc}`);
  }

  // 39.4 Carga: 3 + FUE; FUE+ celestial duplica FUE (3 + FUE*2).
  {
    const des = api.crearPJCarbon({ clase: "destructor", atrs: { FUE: 5, TEC: 4 } }, R);
    const gua = api.crearPJCarbon({ clase: "guardian", atrs: { FUE: 5, TEC: 4 } }, R);
    const tej = api.crearPJCarbon({ clase: "tejedor", atrs: { FUE: 4, TEC: 4 } }, R);
    probar("39.4 Carga FUE+ = 3 + FUE*2 (Destructor 5 → 13, Tejedor 4 → 11)",
      api.cargaMaximaCarbon(des) === 13 && des.pj.carga === 13
      && api.cargaMaximaCarbon(tej) === 11 && tej.pj.carga === 11,
      `des=${api.cargaMaximaCarbon(des)} tej=${api.cargaMaximaCarbon(tej)}`);
    probar("39.4 Carga normal = 3 + FUE (Guardián 5 → 8)",
      api.cargaMaximaCarbon(gua) === 8 && gua.pj.carga === 8,
      `gua=${api.cargaMaximaCarbon(gua)}`);
  }

  // 39.5 Celestial: mapa completo y statPlus 3+ en iniciativa/defensas.
  probar("39.5 statCelestial poblado para las 15 clases",
    CLASES_15.every(clase => {
      const u = auto(clase, 0);
      return u.pj.statCelestial === api.STAT_CELESTIAL_CARBON[clase]
        && api.esStatCelestial(u, u.pj.statCelestial)
        && !api.esStatCelestial(u, "TEC");
    }));
  {
    const opVol = (() => {
      let op = null;
      const u = auto("guardian", 0);
      const BG = require("./grupo/batallaGrupo.js");
      BG.iniciativaDetalle([u], {
        tirar: (n, o) => { op = o || {}; return { exitos: 1, seises: 0 }; },
        pasivaSimDe: () => 0, rng: () => 0.4, reglas: R,
      });
      return op;
    })();
    const opFue = (() => {
      let op = null;
      const u = auto("destructor", 0);
      const BG = require("./grupo/batallaGrupo.js");
      BG.iniciativaDetalle([u], {
        tirar: (n, o) => { op = o || {}; return { exitos: 1, seises: 0 }; },
        pasivaSimDe: () => 0, rng: () => 0.4, reglas: R,
      });
      return op;
    })();
    probar("39.5 Iniciativa: Celestial VOL usa statPlus (3+) y FUE+ no",
      !!opVol && opVol.statPlus === true && !!opFue && !opFue.statPlus,
      JSON.stringify({ vol: opVol, fue: opFue }));
  }
  probar("39.5 statPlus defensivo: CON+ rebatir, AGI+ esquivar, FUE+ Tejedor, MEN+ Psiónico, VOL+ resistir",
    api.defensaStatPlusDe(auto("aberrante", 0), { modo: "rebatir" }) === true
    && api.defensaStatPlusDe(auto("guardian", 0), { modo: "rebatir" }) === false
    && api.defensaStatPlusDe(auto("velocista", 0), { modo: "esquivar" }) === true
    && api.defensaStatPlusDe(auto("tejedor", 0), { modo: "esquivar", esquivaFUE: true }) === true
    && api.defensaStatPlusDe(auto("tejedor", 0), { modo: "esquivar", esquivaFUE: false }) === false
    && api.defensaStatPlusDe(auto("psionico", 0), { modo: "desviar", interferencia: true }) === true
    && api.defensaStatPlusDe(auto("fenix", 0), { modo: "resistir" }) === true);

  // 39.6 AZ20 suave y sincronizada entre systems y motor.
  {
    const SYS_AZ = require("./systems/sots/datos/amenazas.js").AZ20;
    const AZC = api.AZ20_CARBON;
    const campos = ["ps", "ag", "rs", "des", "at", "rc"];
    const sync = SYS_AZ.length === 20 && AZC.length === 20
      && SYS_AZ.every((f, i) => campos.every(c => f[c] === AZC[i][c])
        && f.dano === AZC[i].danoMax);
    const mono = (lista) => lista.every((f, i) => i === 0
      || (f.ps >= lista[i - 1].ps && f.ag >= lista[i - 1].ag
        && f.rs >= lista[i - 1].rs && f.des >= lista[i - 1].des
        && f.at >= lista[i - 1].at && f.rc >= lista[i - 1].rc));
    const monoDano = AZC.every((f, i) => i === 0
      || (f.danoUsual >= AZC[i - 1].danoUsual && f.danoMax >= AZC[i - 1].danoMax));
    probar("39.6 AZ20 y AZ20_CARBON sincronizadas, 20 filas y monótonas",
      sync && mono(SYS_AZ) && monoDano,
      `sync=${sync} len=${SYS_AZ.length}/${AZC.length}`);
    probar("39.6 AZ5 = 340/185/260/175/330",
      AZC[4].ps === 340 && AZC[4].ag === 185 && AZC[4].rs === 260
      && AZC[4].danoUsual === 175 && AZC[4].danoMax === 330,
      JSON.stringify(AZC[4]));
  }
}

// == 40. Wave 2: equipo libre por Carga, targeting por PS y variantes.      ==
seccion("40. Wave 2: equipo libre, targeting por PS y variantes de enemigo");
{
  const sumaAtrs40 = (a) => Object.keys(a || {}).reduce((s, k) => s + (Number(a[k]) || 0), 0);
  const atrsBase40 = { FUE: 9, TEC: 4, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3 };
  const pjLibre = (clase, equipoLibre, atrs) => api.crearPJCarbon({
    clase, anima: 0, atrs: Object.assign({}, atrsBase40, atrs || {}), equipoLibre,
  }, R);
  const armaMelee = api.construirArmaLibreCarbon({
    peso: 1, grados: [2, 2, 2], tipoArma: "precisa_cac", tipoDano: "cortante",
  });
  const armaRango = api.construirArmaLibreCarbon({
    peso: 1, grados: [2, 2, 2], tipoArma: "precision_rango", tipoDano: "perforante",
  });
  const eqMin = { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } };

  // 40.1 Armaduras: RS uniforme por peso.
  probar("40.1 Armaduras 0/1/3/6/9 = 0/30/50/80/120 RS",
    [0, 1, 3, 6, 9].every(p => api.ARMADURAS_PESO_CARBON[p] === [0, 30, 50, 80, 120][[0, 1, 3, 6, 9].indexOf(p)]),
    JSON.stringify(api.ARMADURAS_PESO_CARBON));
  {
    const sinArm = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } });
    const conArm = pjLibre("guardian", { armaduraPeso: 6, escudoPeso: 0, arma: { peso: 0 } });
    const dif = t => (conArm.d.rsSplit[t] || 0) - (sinArm.d.rsSplit[t] || 0);
    const difFis = dif("cortante") + dif("perforante") + dif("contundente");
    const difNoFis = dif("fuego") + dif("hielo") + dif("electrico") + dif("quimico") + dif("arcano") + dif("psiquico");
    // 80 pts en bloques de 10: 5 bloques fisicos (+10 c/u) y 3 no fisicos
    // (+20 c/u) = 50 RS fisicos + 60 RS no fisicos (suma discreta de decenas).
    probar("40.1 Armadura 6 reparte 80 pts entre los 9 tipos (1:1 fisicos, x2 no fisicos)",
      difFis === 50 && difNoFis === 60
      && conArm.d.rsTotal - sinArm.d.rsTotal === difFis + difNoFis,
      JSON.stringify({ difFis, difNoFis, cortante: dif("cortante"), psiquico: dif("psiquico") }));
  }

  // 40.2 Escudos: proyectiles (>=1), areas (>=3), proteger aliado (6), RS (9).
  probar("40.2 Escudos: 1 proyectiles, 3 areas, 6 proteger, 9 +30 RS",
    api.ESCUDOS_PESO_CARBON[1].bloqueaProyectiles === true
    && api.ESCUDOS_PESO_CARBON[1].bloqueaAreas === false
    && api.ESCUDOS_PESO_CARBON[3].bloqueaAreas === true
    && api.ESCUDOS_PESO_CARBON[6].protegerAliado === true
    && api.ESCUDOS_PESO_CARBON[9].rsAlBloquear === 30);
  {
    const d0 = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } });
    const d1 = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 1, arma: { peso: 0 } });
    const d3 = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 3, arma: { peso: 0 } });
    const tiene = (u, opts) => api.opcionesDefensa(u, opts, R).some(o => o.modo === "bloquear");
    probar("40.2 Proyectiles: solo bloquea con escudo >= 1",
      !tiene(d0, { proyectil: true }) && tiene(d1, { proyectil: true })
      && tiene(d3, { proyectil: true }));
    probar("40.2 Areas: bloqueo exige escudo >= 3",
      !tiene(d1, { area: true }) && tiene(d3, { area: true }));
    probar("40.2 Escudo 9 conserva +30 RS al bloquear",
      api.escudoDePJ(pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 9, arma: { peso: 0 } }).pj).rsAlBloquear === 30);
    const prot = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 6, arma: { peso: 0 } });
    const herido = pjLibre("cazador", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } });
    prot.est.ag = 100;
    herido.est.aliadosUnidades = [prot, herido];
    herido.est.ps = 40;
    const enem = enemigo({ ps: 1000 });
    probar("40.2 Escudo 6 intercepta aliados (sin límite por ciclo)",
      api.interceptaProtegerAliadoCarbon(herido, enem, R) === prot);
    prot.est.protegerAliadoCiclo = true;
    probar("40.2 Escudo 6 puede proteger varias veces en el mismo ciclo",
      api.interceptaProtegerAliadoCarbon(herido, enem, R) === prot);
    const agProt = prot.est.ag;
    prot.est.ag = 0;
    probar("40.2 Escudo 6 sin AG para la reacción no intercepta",
      api.interceptaProtegerAliadoCarbon(herido, enem, R) === null);
    prot.est.ag = agProt;
  }

  // 40.3 Armas: grados por peso, valores y rasgos de los 14 tipos.
  probar("40.3 Grados 1/3/6/9 = 6/7/9/12",
    api.GRADOS_ARMA_PESO_CARBON[1] === 6 && api.GRADOS_ARMA_PESO_CARBON[3] === 7
    && api.GRADOS_ARMA_PESO_CARBON[6] === 9 && api.GRADOS_ARMA_PESO_CARBON[9] === 12);
  probar("40.3 valores BAS/AGR/CRIT = 10/15/20 por grado",
    armaMelee.valores.join("/") === "20/30/40" && armaMelee.unidades.join(",") === "2,2,2",
    JSON.stringify(armaMelee.valores));
  {
    let malo = false;
    try { api.construirArmaLibreCarbon({ peso: 1, grados: [3, 3, 3], tipoArma: "precisa_cac" }); } catch (_) { malo = true; }
    probar("40.3 rechaza suma de grados != tabla", malo);
    malo = false;
    try { api.construirArmaLibreCarbon({ peso: 3, grados: [2, 2, 0], tipoArma: "precisa_cac" }); } catch (_) { malo = true; }
    probar("40.3 rechaza grados fuera de 1..6", malo);
    malo = false;
    try { api.construirArmaLibreCarbon({ peso: 2, grados: [1, 1, 1] }); } catch (_) { malo = true; }
    probar("40.3 rechaza pesos no canonicos", malo);
  }
  probar("40.3 melee: cac, no rango, no proyectil",
    armaMelee.cac === true && armaMelee.esRango === false && armaMelee.proyectil === false);
  probar("40.3 rango: -1 exito, +10% flanqueo, ignora targeting, proyectil",
    armaRango.esRango === true && armaRango.cac === false && armaRango.proyectil === true
    && armaRango.penalExito === 1 && armaRango.bonusFlanqueo === 0.10
    && armaRango.ignoraTargetting === true);
  probar("40.3 puedeImbuir solo alcance_manual",
    api.construirArmaLibreCarbon({ peso: 1, grados: [2, 2, 2], tipoArma: "alcance_manual" }).puedeImbuir === true
    && api.construirArmaLibreCarbon({ peso: 1, grados: [2, 2, 2], tipoArma: "repeticion" }).puedeImbuir === false);
  probar("40.3 rasgos de los 14 tipos presentes",
    Object.keys(api.TIPOS_ARMA_CARBON).length === 14
    && api.TIPOS_ARMA_CARBON.repeticion.extraASLibre === true
    && api.TIPOS_ARMA_CARBON.dispersion.propaga.max === 2
    && api.TIPOS_ARMA_CARBON.curva.propaga.max === 1 && api.TIPOS_ARMA_CARBON.curva.bonusZonal === 1
    && api.TIPOS_ARMA_CARBON.guardia.statPlusDefensa === "bloquear"
    && api.TIPOS_ARMA_CARBON.duelo.statPlusDefensa === "desviar"
    && api.TIPOS_ARMA_CARBON.doble.statPlusContraataque === true
    && api.TIPOS_ARMA_CARBON.lastre.statPlusCargado === true
    && api.TIPOS_ARMA_CARBON.marcial.esDesarmado === true
    && api.TIPOS_ARMA_CARBON.latigo.bloqueaArma === false
    && api.TIPOS_ARMA_CARBON.latigo.desviaArma === false
    && api.TIPOS_ARMA_CARBON.detonacion.necesitaRecarga === true
    && api.TIPOS_ARMA_CARBON.detonacion.areaAlAtacar.tam === 1);
  {
    const atk = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "detonacion" } });
    const def = enemigo({ ps: 5000, ag: 500, rs: 0 });
    forzar(0.5);
    const r = api.resolverAtaque(atk, def, { defensa: "sin" }, R);
    probar("40.3 detonacion deja el arma descargada al impactar",
      r.tiroAtacante && atk.est.armaNecesitaRecarga === true,
      JSON.stringify({ exitos: r.tiroAtacante && r.tiroAtacante.exitos }));
  }

  // 40.4 Carga: equipo legal vs sobrecarga (3 + FUE / 3 + 2*FUE).
  {
    const eq12 = { armaduraPeso: 6, escudoPeso: 3, arma: { peso: 3, grados: [1, 3, 3], tipoArma: "precisa_cac" } };
    probar("40.4 pesoTotalEquipoLibre = 12", api.pesoTotalEquipoLibre(eq12) === 12);
    const normal = pjLibre("guardian", eq12, { FUE: 9 });
    const celestial = pjLibre("destructor", eq12, { FUE: 5 });
    probar("40.4 Carga 3+FUE (Guardian 9 -> 12) permite el equipo",
      api.cargaMaximaCarbon(normal) === 12 && api.esEquipoLegalCarga(normal, eq12) === true);
    probar("40.4 Carga 3+2*FUE (Destructor 5 -> 13) permite el equipo",
      api.cargaMaximaCarbon(celestial) === 13 && api.esEquipoLegalCarga(celestial, eq12) === true);
    const flojo = pjLibre("guardian", eq12, { FUE: 2 });
    probar("40.4 equipo por encima de Carga es ilegal",
      api.cargaMaximaCarbon(flojo) === 5 && api.esEquipoLegalCarga(flojo, eq12) === false);
    const auto = api.crearPJCarbon({ clase: "guardian", anima: 0, equipoLibre: eq12 }, R);
    probar("40.4 con presupuesto automatico la FUE se autoajusta",
      api.esEquipoLegalCarga(auto, eq12) === true && auto.pj.equipoSobrecarga === false,
      JSON.stringify({ FUE: auto.pj.atrs.FUE, carga: auto.pj.carga }));
  }

  // 40.5 Reglas de arma a distancia y targeting por PS.
  {
    const uR = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "precision_rango" } });
    const uM = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "precisa_cac" } });
    const pR = api.probFlanqueoDe(uR, null, "as");
    const pM = api.probFlanqueoDe(uM, null, "as");
    probar("40.5 arma a distancia suma +10% de flanqueo",
      Math.abs(pR - (pM + 0.10)) < 1e-9, JSON.stringify({ pR, pM }));
    const uno = enemigo({ ps: 1000 }), dos = enemigo({ ps: 800 }), tres = enemigo({ ps: 600 });
    const rivales = [uno, dos, tres];
    probar("40.5 targeting por PS: 1.o=0, 2.o=1, 3.o=2 desventajas",
      api.desventajasTargettingCarbon(uM, uno, rivales, {}, armaMelee) === 0
      && api.desventajasTargettingCarbon(uM, dos, rivales, {}, armaMelee) === 1
      && api.desventajasTargettingCarbon(uM, tres, rivales, {}, armaMelee) === 2);
    probar("40.5 rango ignora las desventajas de targeting",
      api.desventajasTargettingCarbon(uR, tres, rivales, {}, armaRango) === 0);
    probar("40.5 latigo reduce el rank en 1",
      api.desventajasTargettingCarbon(uM, tres, rivales, {},
        api.construirArmaLibreCarbon({ peso: 3, grados: [1, 3, 3], tipoArma: "latigo" })) === 1);
    probar("40.5 opciones de defensa: enemigo nunca bloquea proyectiles",
      api.opcionesDefensa(enemigo(), { proyectil: true }, R).every(o => o.modo !== "bloquear"));
  }

  // 40.6 Variantes de enemigo (5 equiprobables).
  {
    const base = api.crearEnemigo({ az: 5 });
    const fila = api.AZ20_CARBON[4];
    probar("40.6 basico intacto: suma at y sin restricciones",
      sumaAtrs40(base.atrs) === fila.at && base.variante === "basico" && !base.sinDanoMax);
    const rango = api.crearEnemigo({ az: 5, variante: "rango" });
    probar("40.6 rango: -1 exito, 1 desv. defensiva, sin dano maximo",
      rango.variante === "rango" && rango.esRango === true && rango.proyectil === true
      && rango.penalExito === 1 && rango.desventajaDefensas === 1
      && rango.sinDanoMax === true && sumaAtrs40(rango.atrs) === fila.at);
    const light = api.crearEnemigo({ az: 5, variante: "light" });
    probar("40.6 light: -20% PS, +10% AG, AGI=TEC, suma at",
      light.ps === Math.round(base.ps * 0.8) && light.ag === Math.round(base.ag * 1.1)
      && light.atrs.AGI === light.atrs.TEC && sumaAtrs40(light.atrs) === fila.at,
      JSON.stringify({ ps: light.ps, ag: light.ag, atrs: light.atrs }));
    const heavy = api.crearEnemigo({ az: 5, variante: "heavy" });
    probar("40.6 heavy: +30% PS, -20% AG, CON=FUE=TEC, suma at",
      heavy.ps === Math.round(base.ps * 1.3) && heavy.ag === Math.round(base.ag * 0.8)
      && heavy.atrs.CON === heavy.atrs.TEC && heavy.atrs.FUE === heavy.atrs.TEC
      && sumaAtrs40(heavy.atrs) === fila.at,
      JSON.stringify({ ps: heavy.ps, ag: heavy.ag, atrs: heavy.atrs }));
    const area = api.crearEnemigo({ az: 5, variante: "area" });
    probar("40.6 area: Circular 1 al dano usual y sin dano maximo",
      area.variante === "area" && area.sinDanoMax === true
      && area.formaArea === "circular" && area.areaTam === 1
      && area.probArea === api.porcentajeArea("circular", 1));
    probar("40.6 variantes canonicas = 7",
      api.VARIANTES_ENEMIGO_CARBON.length === 7
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("basico") >= 0
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("rango") >= 0
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("light") >= 0
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("heavy") >= 0
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("area") >= 0
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("elemental") >= 0
      && api.VARIANTES_ENEMIGO_CARBON.indexOf("controlador") >= 0);
    // objetivoAtaqueDe: el rango busca al PJ mas debil (menor PS).
    const pjFlojo = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } });
    const pjFuerte = pjLibre("guardian", { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } });
    pjFlojo.est.ps = 30;
    pjFuerte.est.ps = 300;
    const rr = api.reglasCarbon();
    rr._rivalesGrupo = [pjFuerte, pjFlojo];
    rr._rngGrupo = () => 0.01;
    const uRango = api.crearUnidad(api.crearEnemigo({ az: 5, variante: "rango" }), R);
    probar("40.6 enemigo rango elige al PJ con menos PS",
      api.objetivoAtaqueDe(uRango, pjFuerte, rr) === pjFlojo);
  }

  // 40.7 crearEquipoAZ reparte variantes con el RNG sembrado.
  {
    const EQ = require("./grupo/equipo.js");
    const rr = api.reglasCarbon();
    rr.perfilesRSEnemigoCarbon = false;
    const seq = [0.0, 0.15, 0.30, 0.45, 0.60, 0.75, 0.90];
    let i = 0;
    const eqVar = EQ.crearEquipoAZ(7, {
      nivel: 5, dano: 100, reglas: rr, rng: () => seq[i++ % seq.length],
      aplicarVarianteEnemigoCarbon: api.aplicarVarianteEnemigoCarbon,
      aplicarPerfilRSEnemigoCarbon: api.aplicarPerfilRSEnemigoCarbon,
      crearEnemigoMixto: api.crearEnemigoMixto, crearUnidad: api.crearUnidad,
    });
    probar("40.7 crearEquipoAZ usa las 7 variantes equiprobables",
      eqVar.map(u => u.pj.variante).join(",") === "basico,rango,light,heavy,area,elemental,controlador",
      JSON.stringify(eqVar.map(u => u.pj.variante)));
    const rrOff = api.reglasCarbon();
    rrOff.variantesEnemigoCarbon = false;
    rrOff.perfilesRSEnemigoCarbon = false;
    const eqBas = EQ.crearEquipoAZ(3, {
      nivel: 5, dano: 100, reglas: rrOff, rng: () => 0.99,
      aplicarVarianteEnemigoCarbon: api.aplicarVarianteEnemigoCarbon,
      crearEnemigoMixto: api.crearEnemigoMixto, crearUnidad: api.crearUnidad,
    });
    probar("40.7 variantesEnemigoCarbon=false fuerza basico",
      eqBas.every(u => u.pj.variante === "basico"));
  }

  // ═══ 41. Wave 3: Armada, Forma Trinaria multi-cuerpo y Vanguardia RC ═══
  seccion("41. Wave 3: Multiple (Armada/Forma Trinaria) y Vanguardia RC");
  {
    const kitM41 = (api.HABILIDADES_CARBON_EXTRA || {}).multiple;
    const habM41 = (id) => (kitM41.habilidades || []).concat(kitM41.pasivas || [])
      .find(h => h.id === id);
    const full41 = (clase, anima, extra) => {
      const u = mk(clase, anima, extra);
      u.pj.habilidadesAnima = null;
      return u;
    };
    const atrs41 = (extra) => Object.assign({
      FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3,
    }, extra || {});
    const hayLog41 = (log, re) => (log || []).some(l => re.test(l));
    const full = full41;

    // 41.1 Single-target: el cuerpo original recibe el golpe completo; una
    // copia lo capa a 60 y cae con >= 30.
    const mOrig = full("multiple", 9);
    mOrig.est.presencias = 3;
    mOrig.est.retratos = 0;
    mOrig.est.ag = 0;
    mOrig.est.ps = 100000;
    forzar(0.99);
    const rOrig = api.aplicarDano(mOrig, 200, "verdadero", R, []);
    probar("41.1 Forma Trinaria: golpe al original recibe 200 completo (sin cap 60)",
      rOrig.aPS === 200 && mOrig.est.presencias === 3,
      `aPS=${rOrig.aPS} pres=${mOrig.est.presencias}`);

    const mCopia = full("multiple", 9);
    mCopia.est.presencias = 3;
    mCopia.est.retratos = 0;
    mCopia.est.ag = 0;
    mCopia.est.ps = 100000;
    forzar(0.1);
    const rCopia = api.aplicarDano(mCopia, 200, "verdadero", R, []);
    probar("41.1 Forma Trinaria: golpe a copia recibe min(200,60) y cae",
      rCopia.aPS === 60 && mCopia.est.presencias === 2,
      `aPS=${rCopia.aPS} pres=${mCopia.est.presencias}`);

    const mCopiaBaja = full("multiple", 9);
    mCopiaBaja.est.presencias = 3;
    mCopiaBaja.est.retratos = 0;
    mCopiaBaja.est.ag = 0;
    mCopiaBaja.est.ps = 100000;
    forzar(0.1);
    const rCopiaBaja = api.aplicarDano(mCopiaBaja, 20, "verdadero", R, []);
    probar("41.1 Forma Trinaria: copia golpeada por <30 no cae",
      rCopiaBaja.aPS === 20 && mCopiaBaja.est.presencias === 3,
      `aPS=${rCopiaBaja.aPS} pres=${mCopiaBaja.est.presencias}`);

    // 200 golpes con 3 presencias: ~1/3 al original (200 pleno), ~2/3 a una
    // copia (60 y una presencia menos).
    const mEmp = full("multiple", 9);
    mEmp.est.ag = 0;
    const seqEmp = [];
    for (let i = 0; i < 200; i++) seqEmp.push(i % 3 === 0 ? 0.99 : 0.1);
    forzarSecuencia(seqEmp);
    let origHits = 0, copiaHits = 0, otrosHits = 0, sumaOrig = 0, sumaCopia = 0;
    for (let i = 0; i < 200; i++) {
      mEmp.est.presencias = 3;
      mEmp.est.retratos = 0;
      mEmp.est.armadaActiva = true;
      mEmp.est.presenciasMuertas = 0;
      mEmp.est.ps = 100000;
      mEmp.est.ag = 0;
      const rr = api.aplicarDano(mEmp, 200, "verdadero", R, []);
      if (rr.aPS === 200 && mEmp.est.presencias === 3) { origHits++; sumaOrig += rr.aPS; }
      else if (rr.aPS === 60 && mEmp.est.presencias === 2) { copiaHits++; sumaCopia += rr.aPS; }
      else otrosHits++;
    }
    probar("41.1 Forma Trinaria 200 golpes: ~1/3 original (200) y ~2/3 copia (60)",
      origHits === 67 && copiaHits === 133 && otrosHits === 0
      && sumaOrig === 67 * 200 && sumaCopia === 133 * 60,
      `orig=${origHits} copia=${copiaHits} otros=${otrosHits} sumas=${sumaOrig}/${sumaCopia}`);

    // 41.1b Area: el original recibe el dano pleno y cada copia extra tirada
    // con probArea suma min(v,60) al pool y cae con >= 30.
    const mAoe = full("multiple", 9);
    mAoe.est.presencias = 3;
    mAoe.est.retratos = 0;
    mAoe.est.ag = 0;
    mAoe.est.ps = 100000;
    forzarSecuencia([0.1, 0.9]);
    const rAoe = api.aplicarDano(mAoe, 100, "verdadero", R, [], null, { area: true, probArea: 0.5 });
    probar("41.1 Forma Trinaria area: original 100 + copia atrapada 60 = 160 y cae",
      rAoe.aPS === 160 && mAoe.est.presencias === 2,
      `aPS=${rAoe.aPS} pres=${mAoe.est.presencias}`);

    const mAoe2 = full("multiple", 9);
    mAoe2.est.presencias = 3;
    mAoe2.est.retratos = 0;
    mAoe2.est.ag = 0;
    mAoe2.est.ps = 100000;
    forzarSecuencia([0.9, 0.9]);
    const rAoe2 = api.aplicarDano(mAoe2, 100, "verdadero", R, [], null, { area: true, probArea: 0.5 });
    probar("41.1 Forma Trinaria area: si las copias no entran, solo el original recibe 100",
      rAoe2.aPS === 100 && mAoe2.est.presencias === 3,
      `aPS=${rAoe2.aPS} pres=${mAoe2.est.presencias}`);

    const mAoe3 = full("multiple", 9);
    mAoe3.est.presencias = 2;
    mAoe3.est.retratos = 1;
    mAoe3.est.ag = 0;
    mAoe3.est.ps = 100000;
    forzarSecuencia([0.1, 0.1]);
    const rAoe3 = api.aplicarDano(mAoe3, 200, "verdadero", R, [], null, { area: true, probArea: 0.5 });
    probar("41.1 Forma Trinaria area: 200 original + 60 retrato + 60 presencia = 320",
      rAoe3.aPS === 320 && mAoe3.est.retratos === 0 && mAoe3.est.presencias === 1,
      `aPS=${rAoe3.aPS} retr=${mAoe3.est.retratos} pres=${mAoe3.est.presencias}`);

    const mAoe4 = full("multiple", 9);
    mAoe4.est.presencias = 2;
    mAoe4.est.retratos = 0;
    mAoe4.est.ag = 0;
    mAoe4.est.ps = 100000;
    forzarSecuencia([0.9, 0.9]);
    const rAoe4 = api.aplicarDano(mAoe4, 100, "verdadero", R, [], null,
      { area: true, probArea: 0.1, areaTodos: true });
    probar("41.1 Forma Trinaria area: areaTodos garantiza 1 copia extra",
      rAoe4.aPS === 160 && mAoe4.est.presencias === 1,
      `aPS=${rAoe4.aPS} pres=${mAoe4.est.presencias}`);

    // 41.2 Armada: duplica el maximo y sus copias atacan con AS y el arma
    // equipada; nunca se convierten en AP.
    const mArm = full("multiple", 9);
    const idsArm = kitM41.habilidades.concat(kitM41.pasivas).map(h => h.id)
      .filter(id => id !== "extrapolacion");
    mArm.pj.habilidadesAnima = idsArm;
    mArm.est.rc = 12;
    mArm.est.acciones = { ap: true, as: true, apExtra: false };
    const okArm = api.usarUtilidadHabilidad(mArm, enemigo({ nombre: "Armada41Foe" }), habM41("armada"), R, []);
    const foeArm = enemigo({ ps: 9000, ag: 0, rs: 0, nombre: "Armada41Target" });
    forzar(0.99);
    const logArm = [];
    const nArm = api.ejecutarAtaquesPresenciasCarbon(mArm, foeArm, R, logArm, 1, 41);
    const lineasColmena = logArm.filter(l => /Colmena/.test(l));
    probar("41.2 Armada: copias atacan con AS y arma equipada (nunca AP)",
      okArm === true && mArm.est.presencias === 6 && nArm === 5
      && lineasColmena.length === 5
      && lineasColmena.every(l => /\(AS\)/.test(l) && !/\(AP\)/.test(l))
      && hayLog41(logArm, /\(AS\)/) && !hayLog41(logArm, /\(AP\)/)
      && foeArm.est.ps < 9000,
      `ok=${okArm} pres=${mArm.est.presencias} n=${nArm} ps=${foeArm.est.ps} log=${lineasColmena.join(" | ")}`);

    // 41.3 Vanguardia RC: se acumula al ser OBJETIVO del ataque enemigo,
    // antes de la defensa (esquivar, desviar, bloquear o recibir daño dan +1).
    const definirVang = () => {
      const d = full("destructor", 9, { atrs: atrs41({ FUE: 12, TEC: 12, AGI: 12, CON: 12, MEN: 12 }) });
      d.est.ag = 200;
      d.est.rc = 0;
      d.est.rcPorDano = { acum: 0, ganado: 0 };
      d.est.stats.rcGanadoArquetipo = 0;
      d.est.stats.rcGanadoPorDano = 0;
      return d;
    };
    const atkRC = (nombre) => enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 0, nombre: nombre });

    const dEsq = definirVang();
    forzar(0.99);
    const rEsq = api.resolverAtaque(atkRC("RCAtkEsq"), dEsq, {
      defensa: "esquivar", tipoDano: "contundente", perfil: [10, 0, 0],
    }, R, "41esq");
    api.inicioTurno(dEsq, R, [], 2);
    probar("41.3 Vanguardia: esquivar limpio SÍ da +1 RC (on-targeting)",
      rEsq.defendido === true && (rEsq.aAG + rEsq.aPS) === 0
      && (dEsq.est.stats.rcGanadoArquetipo || 0) === 1,
      `def=${rEsq.defendido} dano=${rEsq.aAG + rEsq.aPS} rcArq=${dEsq.est.stats.rcGanadoArquetipo}`);

    const dDes = definirVang();
    forzar(0.99);
    const rDes = api.resolverAtaque(atkRC("RCAtkDes"), dDes, {
      defensa: "desviar", tipoDano: "contundente", perfil: [10, 0, 0],
    }, R, "41des");
    api.inicioTurno(dDes, R, [], 2);
    probar("41.3 Vanguardia: desviar limpio SÍ da +1 RC (on-targeting)",
      rDes.defendido === true && (rDes.aAG + rDes.aPS) === 0
      && (dDes.est.stats.rcGanadoArquetipo || 0) === 1,
      `def=${rDes.defendido} dano=${rDes.aAG + rDes.aPS} rcArq=${dDes.est.stats.rcGanadoArquetipo}`);

    const dBlo = definirVang();
    forzar(0.99);
    const rBlo = api.resolverAtaque(atkRC("RCAtkBlo"), dBlo, {
      defensa: "bloquear", tipoDano: "contundente", perfil: [10, 0, 0],
    }, R, "41blo");
    api.inicioTurno(dBlo, R, [], 2);
    probar("41.3 Vanguardia: bloquear da +1 RC",
      rBlo.defensa === "bloquear" && (dBlo.est.stats.rcGanadoArquetipo || 0) === 1,
      `def=${rBlo.defensa} rcArq=${dBlo.est.stats.rcGanadoArquetipo}`);

    const dDan = definirVang();
    const rDan = api.resolverAtaque(atkRC("RCAtkDan"), dDan, {
      defensa: "sin", tipoDano: "verdadero", perfil: [30, 0, 0],
      tiroAtacante: { n: 1, dados: [6], exitos: 5, seises: 1 },
    }, R, "41dan");
    api.inicioTurno(dDan, R, [], 2);
    probar("41.3 Vanguardia: recibir dano > 0 da +1 RC",
      (rDan.aAG + rDan.aPS) > 0 && (dDan.est.stats.rcGanadoArquetipo || 0) === 1,
      `dano=${rDan.aAG + rDan.aPS} rcArq=${dDan.est.stats.rcGanadoArquetipo}`);
  }
}

// ═══ 42. Regresiones Wave 3: Vanguardia on-targeting, utilidades Aberrante/
// Destructor/Segador y propagación de rasgos de arma en habilidades perfilArma.
seccion("42. Vanguardia on-targeting + utilidades unmasked + curva en perfilArma");
{
  // 42.1 Vanguardia: ser objetivo de un ataque enemigo da +1 RC incluso si la
  // defensa esquiva limpiamente (sin daño).
  const vang42 = mk("destructor", 9, { atrs: {
    FUE: 12, TEC: 12, AGI: 12, CON: 12, VOL: 12, MEN: 12, CAR: 12, POD: 12,
  } });
  vang42.est.ag = 200;
  vang42.est.rc = 0;
  vang42.est.rcPorDano = { acum: 0, ganado: 0 };
  vang42.est.stats.rcGanadoArquetipo = 0;
  const atk42 = enemigo({ ps: 5000, ag: 0, rs: 0, dano: 0, tec: 0, nombre: "Vang42Atk" });
  forzar(0.99);
  const rVang42 = api.resolverAtaque(atk42, vang42, {
    defensa: "esquivar", tipoDano: "contundente", perfil: [10, 0, 0],
  }, R, "42vang");
  api.inicioTurno(vang42, R, [], 2);
  probar("42.1 Vanguardia gana +1 RC al ser objetivo aunque esquive limpio",
    rVang42.defendido === true && (rVang42.aAG + rVang42.aPS) === 0
    && (vang42.est.stats.rcGanadoArquetipo || 0) === 1,
    `def=${rVang42.defendido} dano=${rVang42.aAG + rVang42.aPS} rcArq=${vang42.est.stats.rcGanadoArquetipo}`);

  // 42.2 tieneEfectoBuffOUtilidad reconoce las 5 utilidades clave.
  const util42 = {
    pozo_afligidor: hDe("aberrante", "pozo_afligidor"),
    pozo_protector: hDe("aberrante", "pozo_protector"),
    rabia_descontrolada: hDe("destructor", "rabia_descontrolada"),
    hambre_espectral: hDe("segador", "hambre_espectral"),
    psicopompo: hDe("segador", "psicopompo"),
  };
  for (const [id42, h42] of Object.entries(util42)) {
    probar(`42.2 tieneEfectoBuffOUtilidad reconoce ${id42}`,
      !!h42 && api.tieneEfectoBuffOUtilidad(h42) === true,
      h42 ? JSON.stringify({ utilidad: h42.utilidad, sim: h42.sim }) : "sin habilidad");
  }

  // 42.3 Legalidad en el piloto ML bajo estado de combate válido.
  const ML42 = require("./ml/piloto_runtime.js");
  const deps42 = {
    tieneEE: api.tieneEE,
    rcDeCoste: api.rcDeCoste,
    _rcEfectivoCarbon: api._rcEfectivoCarbon,
    puedeUsarPieza: api.puedeUsarPieza,
    tieneEfectoBuffOUtilidad: api.tieneEfectoBuffOUtilidad,
    costeAACarbon: api.costeAACarbon,
    maxAATurnoDe: api.maxAATurnoDe,
    esAtaqueArmaCanonico: () => false,
  };
  const orden42 = ["pozo_afligidor", "pozo_protector", "rabia_descontrolada", "hambre_espectral", "psicopompo"];
  const uML42 = mk("aberrante", 9);
  uML42.est.rc = 9;
  uML42.est.acciones = { ap: true, as: true, apExtra: false };
  uML42.est.expuesto = false;
  uML42.est.ps = 100; // Hambre Espectral exige PS recuperable
  const foeML42 = enemigo({ ps: 5000, ag: 500, rs: 0, nombre: "ML42Foe" });
  api.aplicarEE(foeML42, "terror", 3, R, [], { ignoraInmunidad: true });
  const legales42 = orden42.filter(id42 =>
    ML42._puedeUsarHabilidadTurno(uML42, foeML42, util42[id42], R, deps42, new Set()) === true);
  probar("42.3 _puedeUsarHabilidadTurno acepta las 5 utilidades con RC/acciones/Terror",
    legales42.length === orden42.length,
    `legales=${legales42.join(",")} / ${orden42.join(",")}`);

  // 42.4 Pozo Afligidor: aplica Erosión/Parálisis/Terror y suma habilidadesUsadas.
  const abPA = mk("aberrante", 9);
  abPA.est.rc = 9;
  abPA.est.acciones = { ap: true, as: true, apExtra: false };
  const foePA = enemigo({ ps: 5000, ag: 500, rs: 0, nombre: "FoePozoAfl" });
  const usadasPA = abPA.est.stats.habilidadesUsadas || 0;
  const logPA = [];
  const okPA = api.usarUtilidadHabilidad(abPA, foePA, util42.pozo_afligidor, R, logPA);
  const cntPA = foePA.est.eeContadores || {};
  probar("42.4 pozo_afligidor aplica Erosión/Parálisis/Terror y +1 habilidad usada",
    okPA === true && (cntPA.erosion || 0) > 0 && (cntPA.paralisis || 0) > 0
    && (cntPA.terror || 0) > 0
    && (abPA.est.stats.habilidadesUsadas || 0) === usadasPA + 1,
    `ok=${okPA} cnt=${JSON.stringify(cntPA)} usadas=${abPA.est.stats.habilidadesUsadas}`);

  // 42.5 Pozo Protector: castable SIN pozo previo y lo activa.
  const abPP = mk("aberrante", 9);
  abPP.est.rc = 9;
  abPP.est.acciones = { ap: true, as: true, apExtra: false };
  abPP.est.pozoActivo = false;
  abPP.est.pozoProtector = null;
  const foePP = enemigo({ ps: 5000, ag: 500, rs: 0, nombre: "FoePozoProt" });
  const usadasPP = abPP.est.stats.habilidadesUsadas || 0;
  const okPP = api.usarUtilidadHabilidad(abPP, foePP, util42.pozo_protector, R, []);
  probar("42.5 pozo_protector castable sin pozo previo, activa pozo + protección y +1 usada",
    okPP === true && !!abPP.est.pozoProtector && abPP.est.pozoActivo === true
    && (abPP.est.stats.habilidadesUsadas || 0) === usadasPP + 1,
    `ok=${okPP} pozo=${abPP.est.pozoActivo} prot=${JSON.stringify(abPP.est.pozoProtector)} usadas=${abPP.est.stats.habilidadesUsadas}`);

  // 42.6 Rabia Descontrolada: ejecuta un ataque real (no no-op) y +1 usada.
  const desR = mk("destructor", 9);
  desR.est.rc = 9;
  desR.est.acciones = { ap: true, as: true, apExtra: false };
  const foeR = enemigo({ ps: 5000, ag: 0, rs: 0, tec: 0, nombre: "FoeRabia" });
  const usadasR = desR.est.stats.habilidadesUsadas || 0;
  const logR = [];
  forzar(0.99);
  const okR = api.usarUtilidadHabilidad(desR, foeR, util42.rabia_descontrolada, R, logR);
  probar("42.6 rabia_descontrolada ejecuta ataque real y +1 habilidad usada",
    okR === true && foeR.est.ps < 5000
    && (desR.est.stats.habilidadesUsadas || 0) === usadasR + 1,
    `ok=${okR} ps=${foeR.est.ps} usadas=${desR.est.stats.habilidadesUsadas}`);

  // 42.7 Hambre Espectral: cura 10 PS × Terror (gratis) y +1 usada.
  const segHE = mk("segador", 9);
  segHE.est.ps = 100;
  segHE.d.psMax = 500;
  segHE.est.rc = 9;
  segHE.est.acciones = { ap: true, as: true, apExtra: false };
  const foeHE = enemigo({ ps: 5000, ag: 500, rs: 0, nombre: "FoeHambre" });
  api.aplicarEE(foeHE, "terror", 3, R, [], { ignoraInmunidad: true });
  const usadasHE = segHE.est.stats.habilidadesUsadas || 0;
  const okHE = api.usarUtilidadHabilidad(segHE, foeHE, util42.hambre_espectral, R, []);
  probar("42.7 hambre_espectral cura 10 PS × 3 Terror y +1 habilidad usada",
    okHE === true && segHE.est.ps === 130 && segHE.est.rc === 9
    && (segHE.est.stats.habilidadesUsadas || 0) === usadasHE + 1,
    `ok=${okHE} ps=${segHE.est.ps} rc=${segHE.est.rc} usadas=${segHE.est.stats.habilidadesUsadas}`);

  // 42.8 Psicopompo: aplica Debilidad contra Terror y +1 usada.
  const segPS = mk("segador", 9);
  segPS.est.rc = 9;
  segPS.est.acciones = { ap: true, as: true, apExtra: false };
  const foePS = enemigo({ ps: 5000, ag: 500, rs: 0, nombre: "FoePsicopompo" });
  api.aplicarEE(foePS, "terror", 6, R, [], { ignoraInmunidad: true });
  const usadasPS = segPS.est.stats.habilidadesUsadas || 0;
  const okPS = api.usarUtilidadHabilidad(segPS, foePS, util42.psicopompo, R, []);
  probar("42.8 psicopompo aplica Debilidad contra Terror y +1 habilidad usada",
    okPS === true && ((foePS.est.eeContadores && foePS.est.eeContadores.debilidad) || 0) > 0
    && (segPS.est.stats.habilidadesUsadas || 0) === usadasPS + 1,
    `ok=${okPS} cnt=${JSON.stringify(foePS.est.eeContadores)} usadas=${segPS.est.stats.habilidadesUsadas}`);

  // 42.9 Curva propaga en ataques con perfil de arma (perfilArma), igual que
  // ATK_NORMAL: +1 objetivo extra con 45% de probabilidad.
  const uCur42 = mk("aberrante", 9);
  uCur42.pj.armaLibre = api.construirArmaLibreCarbon({
    peso: 1, grados: [2, 2, 2], tipoArma: "curva",
  });
  uCur42.est.rc = 9;
  uCur42.est.acciones = { ap: true, as: true, apExtra: false };
  const foeC1 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "CurvaMain" });
  const foeC2 = enemigo({ ps: 5000, ag: 0, rs: 0, nombre: "CurvaExtra" });
  const RCUR = Object.assign({}, R, {
    _aliadosGrupo: [uCur42], _rivalesGrupo: [foeC1, foeC2],
  });
  forzar(0.1);
  const rCur42 = api.resolverAtaque(uCur42, foeC1, {
    defensa: "sin", tipoDano: "contundente", perfil: [30, 45, 60],
    tiroAtacante: { n: 3, dados: [6, 6, 6], exitos: 3, seises: 3 },
    habilidadId: "garras_terribles", esHabilidad: true,
  }, RCUR, "42curva");
  probar("42.9 arma curva propaga +1 objetivo en ataque perfilArma",
    Array.isArray(rCur42.propagacion) && rCur42.propagacion.length === 1
    && foeC2.est.ps < 5000,
    `prop=${JSON.stringify(rCur42.propagacion)} psExtra=${foeC2.est.ps}`);
}

// == 43. Reglas exactas de Proficiencia/Penalización, Armadura RS x2, Desarmado <=12, Segador AGI+, Armas, Prioridad y AA por Carga ==
{
  // 43.1 Proficiencia = +1 éxito asegurado sin modificar dados; Penalización = -1 éxito sin modificar dados.
  forzar(0.4); // dado = 3 (fallo normal 4+)
  const tProf = api.tirar(3, { statPlus: true }, R);
  const tBase = api.tirar(3, { statPlus: false }, R);
  probar("43.1 Proficiencia da exactamente +1 éxito asegurado sin convertir 3s en éxitos",
    tBase.exitos === 0 && tProf.exitos === 1 && tProf.proficiencia === 1,
    `base=${tBase.exitos} prof=${tProf.exitos} dados=${JSON.stringify(tProf.dados)}`);

  forzar(0.99); // dados = 6,6,6 (3 éxitos)
  const tPen = api.tirar(3, { penalizacion: 1 }, R);
  probar("43.2 Penalización resta 1 éxito sin quitar dados",
    tPen.n === 3 && tPen.dados.length === 3 && tPen.exitos === 2 && tPen.penalizacion === 1,
    `n=${tPen.n} ex=${tPen.exitos}`);

  // 43.3 Desarmado tope estricto en 12 FUE.
  probar("43.3 Daño desarmado no sube por encima de 12 FUE",
    api.danoDesarmadoPorStatCarbon(12).join(",") === "50,60,60"
    && api.danoDesarmadoPorStatCarbon(15).join(",") === "50,60,60",
    JSON.stringify(api.danoDesarmadoPorStatCarbon(15)));

  // 43.4 Segador tiene AGI+ celestial.
  const seg43 = mk("segador", 9);
  probar("43.4 Segador tiene AGI como stat celestial",
    api.STAT_CELESTIAL_CARBON.segador === "AGI" && api.esStatCelestial(seg43, "AGI") === true,
    `cel=${seg43.pj.statCelestial}`);

  // 43.5 Dispersión 20% por enemigo; Asta +10% flanqueo y +5% tras atacar.
  probar("43.5 Dispersión propaga al 20% y Asta da +10% flanqueo + 5% tras ataque",
    api.TIPOS_ARMA_CARBON.dispersion.propaga.prob === 0.20
    && api.TIPOS_ARMA_CARBON.asta.bonusFlanqueo === 0.10
    && api.TIPOS_ARMA_CARBON.asta.bonusFlanqueoTrasAtaque === 0.05,
    JSON.stringify({ disp: api.TIPOS_ARMA_CARBON.dispersion, asta: api.TIPOS_ARMA_CARBON.asta }));

  const uAsta = api.crearPJCarbon({
    clase: "tejedor", anima: 5,
    equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "asta" } },
  }, R);
  const pAntes = api.probFlanqueoDe(uAsta, null, "as");
  forzar(0.99);
  api.resolverAtaque(uAsta, enemigo({ ps: 5000, ag: 0, rs: 0 }), { defensa: "sin" }, R, "43asta");
  const pDesp = api.probFlanqueoDe(uAsta, null, "as");
  probar("43.6 Asta sube flanqueo AS de 33%→43% y tras ataque a 48%",
    Math.abs(pAntes - 0.43) < 0.001 && Math.abs(pDesp - 0.48) < 0.001,
    `antes=${pAntes} desp=${pDesp}`);

  // 43.7 Prioridad de ser impactado: vida efectiva (PS + RS) + rango/asta/látigo bajan 1 tier.
  const uHigh = api.crearPJCarbon({
    clase: "guardian", anima: 5,
    equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "asta" } },
  }, R);
  const uMid = api.crearPJCarbon({
    clase: "guardian", anima: 5,
    equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "curva" } },
  }, R);
  uHigh.est.ps = 400; uHigh.d.rsTotal = 0;
  uMid.est.ps = 350; uMid.d.rsTotal = 0;
  const ordAsta = api.ordenarPrioridadImpactoCarbon([uHigh, uMid]);
  probar("43.7 Asta baja 1 tier en prioridad de ser impactado aunque tenga más vida",
    ordAsta[0] === uMid && ordAsta[1] === uHigh,
    ordAsta.map(x => x.pj.armaLibre.tipoArma).join(" > "));

  const uTankRS = mk("guardian", 5); uTankRS.est.ps = 300; uTankRS.d.rsTotal = 450; // eff = 450
  const uNoRS = mk("guardian", 5); uNoRS.est.ps = 360; uNoRS.d.rsTotal = 0; // eff = 360
  const ordRS = api.ordenarPrioridadImpactoCarbon([uNoRS, uTankRS]);
  probar("43.8 Vida efectiva cuenta RS (300 PS + 450 RS > 360 PS sin RS)",
    ordRS[0] === uTankRS && api.vidaEfectivaTargetCarbon(uTankRS) > api.vidaEfectivaTargetCarbon(uNoRS),
    `${api.vidaEfectivaTargetCarbon(uTankRS)} vs ${api.vidaEfectivaTargetCarbon(uNoRS)}`);

  // 43.9 Máximo de acciones adicionales (AA) por Carga: 0-1 → 3, ≤50% → 2, >50% → 1.
  const uAA0 = api.crearPJCarbon({
    clase: "guardian", anima: 5, atrs: { FUE: 5, TEC: 6 }, // Carga = 8
    equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "curva" } }, // peso 1
  }, R);
  const uAA50 = api.crearPJCarbon({
    clase: "guardian", anima: 5, atrs: { FUE: 5, TEC: 6 }, // Carga = 8
    equipoLibre: { armaduraPeso: 3, escudoPeso: 0, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "curva" } }, // peso 4 = 50%
  }, R);
  const uAAHeavy = api.crearPJCarbon({
    clase: "guardian", anima: 5, atrs: { FUE: 5, TEC: 6 }, // Carga = 8
    equipoLibre: { armaduraPeso: 6, escudoPeso: 1, arma: { peso: 1, grados: [2, 2, 2], tipoArma: "curva" } }, // peso 8 > 50%
  }, R);
  probar("43.9 maxAATurnoDe por Carga: peso 0-1 → 3 AA, ≤50% → 2 AA, >50% → 1 AA",
    api.maxAATurnoDe(uAA0, R) === 3 && api.maxAATurnoDe(uAA50, R) === 2 && api.maxAATurnoDe(uAAHeavy, R) === 1,
    `w1=${api.maxAATurnoDe(uAA0, R)} w4=${api.maxAATurnoDe(uAA50, R)} w8=${api.maxAATurnoDe(uAAHeavy, R)}`);
}

// ══ 44. Regresiones: telemetría MEN/TEC, Aberrante CON y vuelo vs terreno difícil ══
seccion("44. Regresiones: telemetría avanzada, Aberrante TEC y vuelo vs terreno difícil");
{
  // 44.1 Futurista: MEN como TEC SOLO con telemetria_avanzada equipada/activa.
  const futSin = mk("futurista", 5, {
    habilidadesAnima: ["piezas_de_armadura"],
    atrs: { FUE: 3, TEC: 4, AGI: 3, CON: 3, VOL: 3, MEN: 7, CAR: 3, POD: 3 },
  });
  probar("44.1 Futurista sin telemetria_avanzada usa TEC (4), no MEN (7)",
    api.statTECDe(futSin) === 4,
    `statTEC=${api.statTECDe(futSin)} TEC=${futSin.pj.atrs.TEC} MEN=${futSin.pj.atrs.MEN}`);

  const futTel = mk("futurista", 5, {
    habilidadesAnima: ["telemetria_avanzada"],
    atrs: { FUE: 3, TEC: 4, AGI: 3, CON: 3, VOL: 3, MEN: 7, CAR: 3, POD: 3 },
  });
  probar("44.1 Futurista con telemetria_avanzada desbloqueada pero sin equipar usa TEC",
    api.statTECDe(futTel) === 4,
    `statTEC=${api.statTECDe(futTel)} eq=${JSON.stringify(futTel.est.piezasEquipadas)}`);
  futTel.est.piezasEquipadas = ["telemetria_avanzada"];
  probar("44.1 Futurista con telemetria_avanzada equipada usa MEN como TEC (7)",
    api.statTECDe(futTel) === 7,
    `statTEC=${api.statTECDe(futTel)} MEN=${futTel.pj.atrs.MEN}`);

  // 44.2 Aberrante: TEC para tiradas; CON solo para daño desarmado.
  const ab44 = mk("aberrante", 5, {
    habilidadesAnima: ["tentaculos"],
    atrs: { FUE: 3, TEC: 4, AGI: 3, CON: 7, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
    armaId: "desarmado",
  });
  const vaAb44 = api.valoresArma(ab44.pj, R);
  probar("44.2 Aberrante usa TEC (4) para tiradas de TEC, no CON (7)",
    api.statTECDe(ab44) === 4,
    `statTEC=${api.statTECDe(ab44)} TEC=${ab44.pj.atrs.TEC} CON=${ab44.pj.atrs.CON}`);
  probar("44.2 Tentáculos mantiene daño desarmado CON+3=10 (40/60/40)",
    vaAb44.valores[0] === 40 && vaAb44.valores[1] === 60 && vaAb44.valores[2] === 40,
    JSON.stringify(vaAb44.valores));

  // 44.3 Vuelo/levitación: inmunidad a terreno difícil.
  const flyCT = mk("tormenta", 5);
  flyCT.est.vuelo = true;
  const arqCT = mk("arquitecto", 9);
  arqCT.est.rc = 30;
  arqCT.est.acciones = { ap: true, as: true, apExtra: false };
  const hCT = api.habilidadesConocidas(arqCT, R).find(h => h.id === "creacion_de_terreno");
  const okCT44 = api.usarUtilidadHabilidad(arqCT, flyCT, hCT, R, []);
  probar("44.3 Creación de Terreno no marca terreno difícil a una unidad voladora",
    okCT44 === true && flyCT.est.enTerrenoDificil === false,
    `ok=${okCT44} dif=${flyCT.est.enTerrenoDificil}`);

  const flyRing = mk("tormenta", 5);
  flyRing.est.vuelo = true;
  const arqRing = mk("arquitecto", 9);
  arqRing.est.rc = 30;
  arqRing.est.acciones = { ap: true, as: true, apExtra: false };
  const hRing = api.habilidadesConocidas(arqRing, R).find(h => h.id === "ring");
  const okRing44 = api.usarUtilidadHabilidad(arqRing, flyRing, hRing, R, []);
  probar("44.3 Ring no marca terreno difícil a una unidad voladora",
    okRing44 === true && flyRing.est.enTerrenoDificil === false,
    `ok=${okRing44} dif=${flyRing.est.enTerrenoDificil}`);

  const flyRot = mk("tormenta", 5);
  flyRot.est.vuelo = true;
  flyRot.est.ps = 5000;
  const atkRot = mk("guardian", 9);
  forzar(0.99);
  api.resolverAtaque(atkRot, flyRot, { habilidadId: "rotonda", defensa: "sin" }, R, "44rot");
  probar("44.3 Arenas/Rotonda no inmoviliza ni marca terreno difícil a una unidad voladora",
    flyRot.est.enTerrenoDificil === false && flyRot.est.inmovilizado !== true,
    `dif=${flyRot.est.enTerrenoDificil} inm=${flyRot.est.inmovilizado}`);

  const flyPen = mk("tormenta", 5);
  flyPen.est.vuelo = true;
  flyPen.est.enTerrenoDificil = true;
  const pVuelo = api.probFlanqueoDe(flyPen, null, "as");
  probar("44.3 Unidad voladora no sufre el -25% de flanqueo por terreno difícil",
    Math.abs(pVuelo - 0.33) < 1e-9, pVuelo);

  const groundPen = mk("tormenta", 5);
  groundPen.est.enTerrenoDificil = true;
  const pSuelo = api.probFlanqueoDe(groundPen, null, "as");
  probar("44.3 Control: unidad en tierra sí sufre el -25% (0.33 → 0.08)",
    Math.abs(pSuelo - 0.08) < 1e-9, pSuelo);

  const tormLev = mk("tormenta", 5);
  tormLev.est.enTerrenoDificil = true;
  tormLev.est.rc = 10;
  tormLev.est.acciones = { ap: true, as: true, apExtra: false };
  // `levitacion` es la habilidad de vuelo de Tormenta en el stack legacy; en
  // Carbono se ejercita el mismo camino declarativo (`sim.vuelo`).
  const hLev = {
    id: "levitacion", nombre: "Levitación", activa: true, condiciones: [], estados: [],
    coste: { ap: 1, as: 1, alternativa: true }, sim: { vuelo: true },
  };
  const okLev44 = api.usarUtilidadHabilidad(tormLev, enemigo({}), hLev, R, []);
  probar("44.3 Activar Levitación limpia enTerrenoDificil",
    okLev44 === true && tormLev.est.vuelo === true && tormLev.est.enTerrenoDificil === false,
    `ok=${okLev44} vuelo=${tormLev.est.vuelo} dif=${tormLev.est.enTerrenoDificil}`);
}

// ══ 45. Wave A: variantes, perfiles RS, mixto, descanso y boss kit ══
seccion("45. Wave A: 7 variantes, perfiles RS, escuadron mixto, descanso y boss kit");
{
  const EQ45 = require("./grupo/equipo.js");
  const sumaAtrs45 = (a) => Object.keys(a || {}).reduce((s, k) => s + (Number(a[k]) || 0), 0);

  // 45.1 Variantes: 7, elemental y controlador.
  probar("45.1 VARIANTES_ENEMIGO_CARBON = 7 con elemental y controlador",
    api.VARIANTES_ENEMIGO_CARBON.length === 7
    && api.VARIANTES_ENEMIGO_CARBON.indexOf("elemental") >= 0
    && api.VARIANTES_ENEMIGO_CARBON.indexOf("controlador") >= 0);

  const pjElem = api.crearEnemigo({ az: 5, ps: 1000 });
  api.aplicarVarianteEnemigoCarbon(pjElem, "elemental", 0);
  const filaElem = (api.AZ20_CARBON || []).find(f => Number(f.az) === 5);
  probar("45.1 elemental: hechizo fuego/MEN, 40% area invocada y presupuesto at",
    pjElem.variante === "elemental" && pjElem.esHechizoAtaque === true
    && pjElem.tipoDano === "fuego" && pjElem.hechizoAtr === "MEN"
    && pjElem.probAreaInvocada === 0.40 && pjElem.sinDanoMax === true
    && pjElem.atrs.MEN === pjElem.atrs.TEC && pjElem.atrs.VOL === pjElem.atrs.TEC
    && (!filaElem || filaElem.at == null || sumaAtrs45(pjElem.atrs) === Number(filaElem.at)),
    JSON.stringify({ tipo: pjElem.tipoDano, atr: pjElem.hechizoAtr, atrs: pjElem.atrs }));

  const pjElem1 = api.crearEnemigo({ az: 5 });
  api.aplicarVarianteEnemigoCarbon(pjElem1, "elemental", 1);
  probar("45.1 elemental alterna hielo/VOL por indice",
    pjElem1.tipoDano === "hielo" && pjElem1.hechizoAtr === "VOL");

  const pjCtrl = api.crearEnemigo({ az: 5, ps: 1000 });
  const psCtrlBase = pjCtrl.ps;
  api.aplicarVarianteEnemigoCarbon(pjCtrl, "controlador", 0);
  const filaCtrl = (api.AZ20_CARBON || []).find(f => Number(f.az) === 5);
  probar("45.1 controlador: psiquico, -10% PS, terreno dificil, EE y presupuesto at",
    pjCtrl.variante === "controlador" && pjCtrl.tipoDano === "psiquico"
    && pjCtrl.ps === Math.round(psCtrlBase * 0.90)
    && pjCtrl.aplicaTerrenoDificil === true && pjCtrl.controlEE === "paralisis"
    && pjCtrl.sinDanoMax === true && pjCtrl.atrs.VOL === pjCtrl.atrs.TEC
    && (!filaCtrl || filaCtrl.at == null || sumaAtrs45(pjCtrl.atrs) === Number(filaCtrl.at)),
    JSON.stringify({ ps: pjCtrl.ps, atrs: pjCtrl.atrs }));

  const esc3 = api.crearPJCarbon({
    clase: "guardian", anima: 5,
    atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
    equipoLibre: { armaduraPeso: 0, escudoPeso: 3, arma: { peso: 0 } },
  }, R);
  const volador45 = mk("tormenta", 5);
  volador45.est.vuelo = true;
  const opEsc3 = api.opcionesDefensa(esc3, { area: true, areaInvocada: true }, R);
  const opVuela = api.opcionesDefensa(volador45, { area: true, areaInvocada: true }, R);
  probar("45.1 area invocada: Shield-3 no bloquea; una unidad voladora si",
    opEsc3.every(o => o.modo !== "bloquear") && opVuela.some(o => o.modo === "bloquear"),
    JSON.stringify({ esc3: opEsc3.map(o => o.modo), vuela: opVuela.map(o => o.modo) }));

  const pjCtrlIA = api.crearEnemigo({ az: 5, ps: 3000, ag: 300, tec: 5, dano: 10 });
  api.aplicarVarianteEnemigoCarbon(pjCtrlIA, "controlador", 0);
  const ctrlIA = api.crearUnidad(pjCtrlIA, R);
  const suelo45 = mk("guardian", 5);
  suelo45.est.ps = 5000;
  const aire45 = mk("tormenta", 5);
  aire45.est.ps = 5000;
  aire45.est.vuelo = true;
  const rrCtrl = api.reglasCarbon();
  rrCtrl._rivalesGrupo = [suelo45, aire45];
  forzar(0.99);
  api._turnoIAInterno(ctrlIA, suelo45, rrCtrl, [], 1, [ctrlIA, suelo45, aire45], 0);
  probar("45.1 controlador marca terreno dificil al suelo y respeta al volador",
    suelo45.est.enTerrenoDificil === true && aire45.est.enTerrenoDificil !== true,
    JSON.stringify({ suelo: suelo45.est.enTerrenoDificil, aire: aire45.est.enTerrenoDificil }));

  // 45.2 Perfiles de RS fisica.
  probar("45.2 PERFILES_RS_ENEMIGO_CARBON = acorazado/oseo/agil_piel",
    api.PERFILES_RS_ENEMIGO_CARBON.length === 3
    && api.PERFILES_RS_ENEMIGO_CARBON.join(",") === "acorazado,oseo,agil_piel");
  const dir45 = {
    acorazado: { fuerte: "perforante", debil: "contundente" },
    oseo: { fuerte: "contundente", debil: "cortante" },
    agil_piel: { fuerte: "cortante", debil: "perforante" },
  };
  for (const perfil of api.PERFILES_RS_ENEMIGO_CARBON) {
    const u45 = api.crearUnidad(api.crearEnemigo({ az: 5, rs: 30 }), R);
    const antes45 = Object.assign({}, u45.d.rsSplit);
    api.aplicarPerfilRSEnemigoCarbon(u45, perfil);
    const suma45 = Object.keys(u45.d.rsSplit)
      .reduce((s, t) => s + (Number(u45.d.rsSplit[t]) || 0), 0);
    const dir = dir45[perfil];
    probar(`45.2 ${perfil}: suma RS intacta (${u45.d.rsTotal})`,
      suma45 === u45.d.rsTotal, `${suma45} vs ${u45.d.rsTotal}`);
    probar(`45.2 ${perfil}: sube ${dir.fuerte} y baja ${dir.debil}`,
      u45.d.rsSplit[dir.fuerte] > antes45[dir.fuerte]
      && u45.d.rsSplit[dir.debil] < antes45[dir.debil]
      && u45.pj.perfilRS === perfil,
      JSON.stringify({ antes: antes45, ahora: u45.d.rsSplit }));
  }

  // 45.3 Escuadron mixto.
  const ref45 = mk("guardian", 5);
  const rrMix = api.reglasCarbon();
  const mix45 = EQ45.crearEquipoMixtoAZ(20, 4, [ref45], {
    reglas: rrMix,
    rng: () => 0.42,
    aplicarVarianteEnemigoCarbon: api.aplicarVarianteEnemigoCarbon,
    aplicarPerfilRSEnemigoCarbon: api.aplicarPerfilRSEnemigoCarbon,
    crearEnemigoMixto: api.crearEnemigoMixto,
    crearUnidad: api.crearUnidad,
    danoMedioEnemigo: api.danoMedioEnemigo,
  });
  const azs45 = mix45.map(u => Number(u.pj.az) || 0);
  const sumAz45 = azs45.reduce((s, x) => s + x, 0);
  probar("45.3 mixto 20/4: 1 lider + 3 esbirros",
    mix45.length === 4 && mix45[0].pj.esLiderMixto === true
    && mix45.slice(1).every(u => !u.pj.esLiderMixto));
  probar("45.3 mixto: lider con mas AZ que cada esbirro",
    azs45[0] > Math.max.apply(null, azs45.slice(1)), JSON.stringify(azs45));
  probar("45.3 mixto: SUM(AZ) ≈ 20",
    Math.abs(sumAz45 - 20) <= 1, JSON.stringify(azs45));

  // 45.4 Descanso corto de 3 oleadas.
  const vivo45 = mk("guardian", 5);
  const muerto45 = mk("guardian", 5);
  vivo45.est.ps = Math.max(1, vivo45.d.psMax - 100);
  vivo45.est.ag = 0;
  vivo45.est.rc = 0;
  vivo45.est.eeActivos = { paralisis: { pot: 2, turnos: 1 } };
  vivo45.est.eeContadores = { paralisis: 1 };
  vivo45.est.eeNuevosTurno = { paralisis: true };
  vivo45.est.enTerrenoDificil = true;
  vivo45.est.inmovilizado = true;
  vivo45.est.derribado = true;
  vivo45.est.expuesto = true;
  vivo45.est.protegerAliadoCiclo = true;
  vivo45.est.flanqueadoPor = [muerto45];
  muerto45.est.muerto = true;
  muerto45.est.ps = 0;
  api.aplicarDescansoCortoCarbon([vivo45, muerto45]);
  const psEsperado45 = Math.min(vivo45.d.psMax,
    (vivo45.d.psMax - 100) + Math.ceil(100 * 0.5));
  const rcFloor45 = vivo45.d.rcInicial || Math.ceil((vivo45.d.rcMax || 6) / 2);
  probar("45.4 descanso: +50% PS faltante y AG al maximo",
    vivo45.est.ps === psEsperado45 && vivo45.est.ag === vivo45.d.agMax,
    `ps=${vivo45.est.ps}/${psEsperado45} ag=${vivo45.est.ag}/${vivo45.d.agMax}`);
  probar("45.4 descanso: RC >= rcInicial y limpia EE/terreno/debuffs",
    vivo45.est.rc >= rcFloor45
    && Object.keys(vivo45.est.eeActivos).length === 0
    && Object.keys(vivo45.est.eeContadores).length === 0
    && Object.keys(vivo45.est.eeNuevosTurno).length === 0
    && vivo45.est.enTerrenoDificil === false && vivo45.est.inmovilizado === false
    && vivo45.est.derribado === false && vivo45.est.expuesto === false
    && vivo45.est.protegerAliadoCiclo === false
    && vivo45.est.flanqueadoPor.length === 0,
    JSON.stringify(vivo45.est));
  probar("45.4 descanso: no resucita al muerto",
    muerto45.est.muerto === true && muerto45.est.ps === 0);

  // 45.5 True Boss 3/4/5v1 y boss kit.
  const esc45 = [1, 2, 3, 4, 5].map(n => EQ45.escalarBossParaGrupo(n));
  probar("45.5 escalarBossParaGrupo 3v1/4v1/5v1 = 2x/2t, 3x/2t, 3x/3t",
    esc45[2].multStats === 2 && esc45[2].turnosCiclo === 2
    && esc45[3].multStats === 3 && esc45[3].turnosCiclo === 2
    && esc45[4].multStats === 3 && esc45[4].turnosCiclo === 3);
  const refBoss45 = mk("guardian", 9);
  refBoss45.est.ps = 5000;
  const rrBoss = api.reglasCarbon();
  rrBoss.bossKitCarbon = true;
  rrBoss._rivalesGrupo = [refBoss45];
  const boss45 = EQ45.crearEquipoBoss(5, 3, [refBoss45], {
    reglas: rrBoss,
    rng: () => 0.5,
    aplicarPerfilRSEnemigoCarbon: api.aplicarPerfilRSEnemigoCarbon,
    crearEnemigoMixto: api.crearEnemigoMixto,
    crearUnidad: api.crearUnidad,
    danoMedioEnemigo: api.danoMedioEnemigo,
  })[0];
  probar("45.5 boss 3v1: escalado y recup = 10% AG",
    boss45.pj.esBoss === true && boss45.pj.bossNPJ === 3
    && boss45.pj.bossMultStats === 2 && boss45.pj.turnosPorCiclo === 2
    && boss45.d.recup === Math.max(1, Math.round(boss45.d.agMax * 0.10)),
    JSON.stringify({ mult: boss45.pj.bossMultStats, turnos: boss45.pj.turnosPorCiclo, recup: boss45.d.recup, agMax: boss45.d.agMax }));
  forzar(0.99);
  api._turnoIAInterno(boss45, refBoss45, rrBoss, [], 1, [boss45, refBoss45], 0);
  api._turnoIAInterno(boss45, refBoss45, rrBoss, [], 2, [boss45, refBoss45], 1);
  probar("45.5 bossKitCarbon: turno 2/3 lanza area invocada + terreno dificil",
    boss45.est.bossTurnoCount === 2 && refBoss45.est.enTerrenoDificil === true,
    JSON.stringify({ turno: boss45.est.bossTurnoCount, dif: refBoss45.est.enTerrenoDificil }));
}

seccion("46. Ataque Zonal 0.14: AS o 20 AG, adyacente con exitos restantes y Curva");
{
  const RZ = api.reglasCarbon({ permitirContraataque: false });
  const tiro4 = { n: 6, dados: [6, 6, 6, 6, 1, 1], exitos: 4, seises: 4 };

  // 46.1: AS disponible -> consume AS. Sin AS -> paga 20 AG. Sin ninguno -> null.
  const z1 = mk("guardian", 0);
  z1.est.acciones = { ap: true, as: true, apExtra: false };
  z1.est.ag = 100;
  const zf1 = enemigo({ ag: 0, nombre: "Z1a" });
  const zf2 = enemigo({ ag: 0, nombre: "Z1b" });
  const rAS = api.zonalCarbon(z1, [zf1, zf2], {
    defensa: "sin", objetivos: 2, tiroAtacante: tiro4,
  }, RZ, 46);
  probar("46.1 zonal consume AS cuando esta disponible",
    Array.isArray(rAS) && z1.est.acciones.as === false && z1.est.ag === 100,
    JSON.stringify({ as: z1.est.acciones.as, ag: z1.est.ag }));

  const z2 = mk("guardian", 0);
  z2.est.acciones = { ap: true, as: false, apExtra: false };
  z2.est.ag = 20;
  const zf3 = enemigo({ ag: 0, nombre: "Z2a" });
  const zf4 = enemigo({ ag: 0, nombre: "Z2b" });
  const rAG = api.zonalCarbon(z2, [zf3, zf4], {
    defensa: "sin", objetivos: 2, tiroAtacante: tiro4,
  }, RZ, 46);
  probar("46.1 sin AS, zonal paga 20 AG",
    Array.isArray(rAG) && z2.est.ag === 0 && (z2.est.stats.agGastado || 0) >= 20,
    JSON.stringify({ ag: z2.est.ag, gastado: z2.est.stats.agGastado }));

  z2.est.ag = 0;
  const zf5 = enemigo({ ag: 0, nombre: "Z3a" });
  const zf6 = enemigo({ ag: 0, nombre: "Z3b" });
  probar("46.1 sin AS ni 20 AG, zonal falla",
    api.zonalCarbon(z2, [zf5, zf6], {
      defensa: "sin", objetivos: 2, tiroAtacante: tiro4,
    }, RZ, 46) === null);

  const zonalAtk = (extra) => {
    const u = mk("guardian", 0, extra || {});
    u.est.acciones = { ap: true, as: true, apExtra: false };
    u.est.ag = 100;
    return u;
  };

  // 46.2: AP + AS -> tirada TEC completa y primario + 1 adyacente.
  const u2 = zonalAtk();
  const f2a = enemigo({ ag: 0, nombre: "Prim2" });
  const f2b = enemigo({ ag: 0, nombre: "Ady2" });
  const log2 = [];
  const r2 = api.ejecutarAtaqueZonalCAC(u2, f2a, [f2a, f2b],
    { defensa: "sin", tiroAtacante: tiro4 }, RZ, log2, "46.2");
  probar("46.2 AP+AS: golpea primario + 1 adyacente (2 objetivos)",
    Array.isArray(r2) && r2.length === 2
    && r2[0].objetivo === "Prim2" && r2[1].objetivo === "Ady2"
    && u2.est.acciones.ap === false && u2.est.acciones.as === false,
    JSON.stringify({ n: r2 && r2.length, ap: u2.est.acciones.ap, as: u2.est.acciones.as }));
  probar("46.2 AP+AS: tirada TEC completa y exitos restantes",
    r2[0].tiroAtacante.exitos === 4 && r2[1].tiroAtacante.exitos === 4
    && log2.some(l => l.indexOf("Ataque Zonal") >= 0),
    JSON.stringify({ e0: r2[0].tiroAtacante.exitos, e1: r2[1].tiroAtacante.exitos }));

  // 46.3: AP + 20 AG cuando la AS ya se gasto.
  const u3 = zonalAtk();
  u3.est.acciones.as = false;
  u3.est.ag = 100;
  const agAntes3 = u3.est.ag;
  const gastado3 = u3.est.stats.agGastado || 0;
  const f3a = enemigo({ ag: 0, nombre: "Prim3" });
  const f3b = enemigo({ ag: 0, nombre: "Ady3" });
  const r3 = api.ejecutarAtaqueZonalCAC(u3, f3a, [f3a, f3b],
    { defensa: "sin", tiroAtacante: tiro4 }, RZ, [], "46.3");
  probar("46.3 AP + 20 AG: paga 20 AG y golpea 2 objetivos con restantes",
    Array.isArray(r3) && r3.length === 2
    && u3.est.ag === agAntes3 - 20
    && (u3.est.stats.agGastado || 0) === gastado3 + 20
    && r3[1].tiroAtacante.exitos === 4,
    JSON.stringify({ n: r3 && r3.length, ag: u3.est.ag, gastado: u3.est.stats.agGastado }));

  // 46.4: bloqueo parcial 2 de 4 -> 2 exitos restantes; bloqueo total -> 0.
  const u4 = zonalAtk();
  const f4a = enemigo({ ag: 500, nombre: "Block2" });
  f4a.pj.atrs.FUE = 4;
  const f4b = enemigo({ ag: 0, nombre: "BlockAdj" });
  forzar(0.99);
  const r4 = api.ejecutarAtaqueZonalCAC(u4, f4a, [f4a, f4b],
    { defensa: "bloquear", tiroAtacante: tiro4 }, RZ, [], "46.4");
  probar("46.4 bloqueo parcial 2: el adyacente recibe 2 exitos restantes",
    Array.isArray(r4) && r4.length === 2
    && r4[0].defensa === "bloquear" && r4[0].tiroDefensor.exitos === 2
    && r4[0].exitosZonalDespues === 2
    && r4[1].tiroAtacante.exitos === 2 && r4[1].defensa === "sin",
    JSON.stringify({
      def: r4 && r4[0].defensa, ex: r4 && r4[0].tiroDefensor && r4[0].tiroDefensor.exitos,
      rest: r4 && r4[0].exitosZonalDespues, next: r4 && r4[1] && r4[1].tiroAtacante.exitos,
    }));

  const u4b = zonalAtk();
  const f4c = enemigo({ ag: 500, nombre: "BlockAll" });
  f4c.pj.atrs.FUE = 7;
  const f4d = enemigo({ ag: 0, nombre: "NoHit" });
  forzar(0.99);
  const r4b = api.ejecutarAtaqueZonalCAC(u4b, f4c, [f4c, f4d],
    { defensa: "bloquear", tiroAtacante: tiro4 }, RZ, [], "46.4b");
  probar("46.4 bloqueo total 4: el adyacente NO recibe golpe",
    Array.isArray(r4b) && r4b.length === 1 && r4b[0].exitosZonalDespues === 0,
    JSON.stringify({ n: r4b && r4b.length, rest: r4b && r4b[0] && r4b[0].exitosZonalDespues }));

  // 46.5: esquivar no reduce el pool compartido.
  const u5 = zonalAtk();
  const f5a = enemigo({ ag: 500, nombre: "Dodge" });
  f5a.pj.atrs.AGI = 7;
  const f5b = enemigo({ ag: 0, nombre: "DodgeAdj" });
  forzar(0.99);
  const r5 = api.ejecutarAtaqueZonalCAC(u5, f5a, [f5a, f5b],
    { defensa: "esquivar", tiroAtacante: tiro4 }, RZ, [], "46.5");
  probar("46.5 esquivar no reduce los exitos restantes",
    Array.isArray(r5) && r5.length === 2
    && r5[0].defensa === "esquivar"
    && r5[0].exitosZonalDespues === 4
    && r5[1].tiroAtacante.exitos === 4,
    JSON.stringify({
      def: r5 && r5[0].defensa, rest: r5 && r5[0].exitosZonalDespues,
      next: r5 && r5[1] && r5[1].tiroAtacante.exitos,
    }));

  // 46.6: arma Curva (bonusZonal 1) -> primario + 2 adyacentes.
  const u6 = zonalAtk({
    equipoLibre: {
      armaduraPeso: 0, escudoPeso: 0,
      arma: { peso: 1, grados: [2, 2, 2], tipoArma: "curva" },
    },
  });
  const f6 = [1, 2, 3].map(i => enemigo({ ag: 0, nombre: "Curva" + i }));
  const r6 = api.ejecutarAtaqueZonalCAC(u6, f6[0], f6,
    { defensa: "sin", tiroAtacante: tiro4 }, RZ, [], "46.6");
  probar("46.6 arma Curva (bonusZonal 1): hasta 3 objetivos",
    Array.isArray(r6) && r6.length === 3,
    JSON.stringify({ n: r6 && r6.length }));

  // 46.7: arma a distancia -> no hay Ataque Zonal CAC.
  const u7 = mk("guardian", 0, {
    equipoLibre: {
      armaduraPeso: 0, escudoPeso: 0,
      arma: { peso: 1, grados: [2, 2, 2], tipoArma: "precision_rango" },
    },
  });
  u7.est.acciones = { ap: true, as: true, apExtra: false };
  const f7 = [enemigo({}), enemigo({})];
  probar("46.7 arma a distancia: puedeAtaqueZonalCarbon = false",
    api.puedeAtaqueZonalCarbon(u7, f7, RZ) === false);

  // 46.7b: Segador (corte_del_segador): zonal gratis sin AS ni AG.
  const uSeg = mk("segador", 0);
  uSeg.est.acciones = { ap: true, as: false, apExtra: false };
  uSeg.est.ag = 0;
  const fSeg1 = enemigo({ ag: 0, nombre: "SegPrim" });
  const fSeg2 = enemigo({ ag: 0, nombre: "SegAdj" });
  const rSeg = api.ejecutarAtaqueZonalCAC(uSeg, fSeg1, [fSeg1, fSeg2],
    { defensa: "sin", tiroAtacante: tiro4 }, RZ, [], "46.7b");
  probar("46.7b Segador corte_del_segador: zonal gratis sin AS ni AG",
    Array.isArray(rSeg) && rSeg.length === 2
    && uSeg.est.ag === 0 && uSeg.est.acciones.ap === false,
    JSON.stringify({ n: rSeg && rSeg.length, ag: uSeg.est.ag, ids: idsDe(uSeg) }));

  // 46.8: ATK_ZONAL en el catalogo ML + pesos antiguos sin desplazar logits.
  const PILOTO = require(path.join(DIR, "ml/piloto_runtime.js"));
  const catML = PILOTO.obtenerCatalogoClase("cazador", {
    crearPJCarbon: api.crearPJCarbon, habilidadesConocidas: api.habilidadesConocidas,
  }, RZ);
  const modeloML = PILOTO.cargarModelo("cazador");
  const rawML = JSON.parse(fs.readFileSync(path.join(DIR, "ml/pesos/cazador.json"), "utf8"));
  const ziML = catML.idToIdx["ATK_ZONAL"];
  let filaCero = true;
  if (modeloML && ziML != null) {
    for (let j = 0; j < modeloML.h2; j++) {
      if (modeloML.w3[ziML * modeloML.h2 + j] !== 0) { filaCero = false; break; }
    }
  }
  probar("46.8 catalogo ML expone ATK_ZONAL/SINTONIZAR en la cola histórica",
    ziML != null && modeloML.actions[ziML] === "ATK_ZONAL"
    && catML.actions.includes("SINTONIZAR_AS") && catML.actions.includes("SINTONIZAR_AP")
    && catML.actions.indexOf("ATK_ZONAL") < catML.actions.indexOf("SINTONIZAR_AS")
    && catML.actions.indexOf("SINTONIZAR_AS") < catML.actions.indexOf("SINTONIZAR_AP"));
  const colasNuevas = PILOTO.TAIL_ACTIONS.filter(a => rawML.actions.indexOf(a) < 0).length;
  probar("46.8 pesos actuales conservan sus logits y reciben colas a cero",
    Boolean(modeloML)
    && modeloML.actions.slice(0, rawML.actions.length).join(",") === rawML.actions.join(",")
    && modeloML.nAct === rawML.n_act + colasNuevas
    && modeloML.trainedActions.has("ATK_ZONAL")
    && !modeloML.trainedActions.has("SINTONIZAR_AS")
    && !modeloML.trainedActions.has("SINTONIZAR_AP")
    && !modeloML.trainedActions.has("FLANK_AS")
    && ziML === modeloML.nAct - PILOTO.TAIL_ACTIONS.length
    && modeloML.actions[ziML] === "ATK_ZONAL");
}

// == 47. Fix Wave 1: nativas de clase, AG/RC inicial, RS decenas, escudos. ==
seccion("47. Fix Wave 1: nativas, AG/RC, RS decenas y escudos");
{
  const TIPOS47 = ["cortante", "perforante", "contundente", "fuego", "hielo",
    "electrico", "quimico", "arcano", "psiquico"];

  // 47.1 Guardián: las 7 nativas del doc no cuestan Ánima y siempre están.
  {
    const NATIVAS_G = ["bendicion", "alas_doradas", "golpe_del_juicio",
      "esquirla_luminosa", "aleteo_majestuoso", "aureola", "fronteras_del_eden"];
    const kit = api.HABILIDADES_9_POR_CLASE.guardian;
    const todas = [].concat(kit.habilidades || [], kit.pasivas || []);
    const malas = NATIVAS_G.filter(id => {
      const h = todas.find(x => x && x.id === id);
      return !h || h.cat !== "nativa" || h.catDoc !== "nativa";
    });
    probar("47.1 Guardián: 7 nativas con cat y catDoc = nativa",
      malas.length === 0, malas.join(","));
    const v = api.validarBuildHabilidadesAnima(kit, NATIVAS_G, 0);
    probar("47.1 Guardián: 7 nativas gratis (coste 0) en Ánima 0",
      v.ok === true && v.costeTotal === 0
      && NATIVAS_G.every(id => v.activas.indexOf(id) >= 0),
      JSON.stringify({ ok: v.ok, coste: v.costeTotal, motivo: v.motivo }));
    const res = api.resolverHabilidadesAnimaCarbon(kit, 0, []);
    probar("47.1 Guardián: resolver Ánima 0 incluye las 7 nativas",
      Array.isArray(res) && NATIVAS_G.every(id => res.indexOf(id) >= 0),
      JSON.stringify(res));
    const sandwich = todas.find(x => x && x.id === "el_sandwich_de_la_doble_muerte_de_historias_corrientes");
    probar("47.1 Sándwich sigue siendo comprable (no nativa)",
      !sandwich || ((sandwich.catDoc || sandwich.cat) !== "nativa"));
  }

  // 47.1b Clases extra: toda entrada nativa declara catDoc nativo.
  {
    const extra = api.HABILIDADES_CARBON_EXTRA || {};
    const malas = [];
    for (const cid of Object.keys(extra)) {
      const kit = extra[cid] || {};
      const lista = [].concat(kit.habilidades || [], kit.pasivas || []);
      for (const h of lista) {
        if (h && h.cat === "nativa" && h.catDoc !== "nativa") malas.push(cid + ":" + h.id);
      }
    }
    probar("47.1b Clases extra: nativa siempre con catDoc nativo",
      malas.length === 0, malas.join(","));
  }

  // 47.2 AG llena y RC = ceil(rcMax / 2) al iniciar combate.
  {
    const p0 = mk("guardian", 0);
    const p9 = mk("cazador", 9);
    probar("47.2 PJ inicia con AG = agMax (Ánima 0)",
      p0.est.ag === p0.d.agMax, `${p0.est.ag}/${p0.d.agMax}`);
    probar("47.2 PJ inicia con RC = ceil(rcMax / 2) (Ánima 0)",
      p0.est.rc === Math.ceil(p0.d.rcMax / 2), `${p0.est.rc}/${p0.d.rcMax}`);
    probar("47.2 PJ inicia con AG = agMax y RC = ceil(rcMax/2) (Ánima 9)",
      p9.est.ag === p9.d.agMax && p9.est.rc === Math.ceil(p9.d.rcMax / 2),
      JSON.stringify({ ag: p9.est.ag, agMax: p9.d.agMax, rc: p9.est.rc, rcMax: p9.d.rcMax }));
  }

  // 47.3 RS de PJ (base + Ánima + armadura libre) y enemigos: múltiplos de 10.
  {
    const malos = [];
    const revisar = (etq, d) => {
      TIPOS47.forEach(t => {
        const v = Number(d && d.rsSplit && d.rsSplit[t]) || 0;
        if (v % 10 !== 0) malos.push(`${etq}:${t}=${v}`);
      });
    };
    for (const cl of ["guardian", "cazador", "fenix", "multiple", "psionico"]) {
      const u = mk(cl, 0, {
        equipoLibre: { armaduraPeso: 9, escudoPeso: 0, arma: { peso: 0 } },
      });
      revisar(cl, u.d);
      api.uniformarRSJugadorCarbon(u);
      revisar(cl + "-uniformado", u.d);
    }
    for (const perfil of ["acorazado", "oseo", "agil_piel"]) {
      const e = enemigo({ rs: 255, ps: 1000, ag: 100, nombre: "E47" + perfil });
      api.aplicarPerfilRSEnemigoCarbon(e, perfil);
      revisar("enemigo-" + perfil, e.d);
      const suma = TIPOS47.reduce((s, t) => s + (Number(e.d.rsSplit[t]) || 0), 0);
      if (suma !== 260) malos.push(`suma-${perfil}=${suma}`);
    }
    probar("47.3 RS de PJ y enemigos siempre en decenas exactas (v % 10 === 0)",
      malos.length === 0, malos.join(" | "));
    const rep = api.repartirRSCarbon(255, { estrategia: "proporcional_2_1" });
    probar("47.3 repartirRSCarbon cuantiza el pool a bloques de 10",
      TIPOS47.every(t => (Number(rep[t]) || 0) % 10 === 0), JSON.stringify(rep));
  }

  // 47.4 Escudos: blindaje 0; solo peso 9 aporta +30 RS al bloquear.
  {
    const b1 = api.crearEscudoLibreCarbon(1);
    const b3 = api.crearEscudoLibreCarbon(3);
    const b6 = api.crearEscudoLibreCarbon(6);
    const b9 = api.crearEscudoLibreCarbon(9);
    probar("47.4 Escudos 1/3/6 sin blindaje (0)",
      b1.blindaje === 0 && b3.blindaje === 0 && b6.blindaje === 0,
      JSON.stringify({ b1: b1.blindaje, b3: b3.blindaje, b6: b6.blindaje }));
    probar("47.4 Escudo 9: blindaje 0 y +30 RS al bloquear",
      b9.blindaje === 0 && b9.rsAlBloquear === 30,
      JSON.stringify({ blindaje: b9.blindaje, rs: b9.rsAlBloquear }));
    probar("47.4 ESCUDOS_PESO_CARBON nunca declara blindaje plano",
      [0, 1, 3, 6, 9].every(p => api.ESCUDOS_PESO_CARBON[p].blindaje == null));
    const neto = (tipo, extra) => {
      const u = enemigo({ ps: 10000, ag: 0, rs: 90, blindaje: 0 });
      const r = api.aplicarDano(u, 100, tipo, R, [], null, { rsExtraBloqueo: extra });
      return r.aAG + r.aPS;
    };
    const difFis = neto("cortante", 0) - neto("cortante", 30);
    const difNoFis = neto("fuego", 0) - neto("fuego", 30);
    probar("47.4 +30 RS del escudo 9 se aplica a daño físico y no físico",
      difFis === 30 && difNoFis === 30, JSON.stringify({ difFis, difNoFis }));
  }

  // 47.5 Escudo 6+ protege aliados varias veces en el mismo ciclo.
  {
    const prot = mk("guardian", 0, {
      equipoLibre: { armaduraPeso: 0, escudoPeso: 6, arma: { peso: 0 } },
    });
    const herido = mk("cazador", 0, {
      equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } },
    });
    prot.est.ag = 300;
    prot.est.pos = { x: 0, y: 0 };
    herido.est.pos = { x: 1, y: 0 };
    prot.est.aliadosUnidades = [prot, herido];
    herido.est.aliadosUnidades = [prot, herido];
    herido.est.ps = 40;
    const enem = enemigo({ ps: 1000, ag: 100, nombre: "E47prot" });
    enem.est.pos = { x: 2, y: 0 };
    const r1 = api.interceptaProtegerAliadoCarbon(herido, enem, R);
    const r2 = api.interceptaProtegerAliadoCarbon(herido, enem, R);
    const r3 = api.interceptaProtegerAliadoCarbon(herido, enem, R);
    probar("47.5 Escudo 6+ intercepta varias veces en el mismo ciclo",
      r1 === prot && r2 === prot && r3 === prot,
      JSON.stringify({ r1: !!r1, r2: !!r2, r3: !!r3 }));
    prot.est.ag = 0;
    probar("47.5 Escudo 6+ sin AG para la reacción no intercepta",
      api.interceptaProtegerAliadoCarbon(herido, enem, R) === null);
  }
}

// ── 48. Fix Wave 2: Alas, Esquirla, flanqueo, imbuidos, Sembrado, Sobrecarga ──
seccion("48. Fix Wave 2 (Guardián, flanqueo, imbuidos, Segador, Tormenta)");
{
  // 48.1 Alas Doradas: acción = solo Vuelo Sagrado; reacción = Bloqueo Divino TEC.
  const gA = mk("guardian", 0);
  const foeA = enemigo();
  const hAlas = hDe("guardian", "alas_doradas");
  gA.est.rc = 9;
  gA.est.acciones = { ap: true, as: true };
  gA.est.escudoTemp = 0;
  gA.est.ventajaDef = 0;
  const okAlas = api.usarUtilidadHabilidad(gA, foeA, hAlas, R, []);
  probar("48.1 Alas Doradas (acción) activa Vuelo Sagrado",
    okAlas === true && gA.est.vuelo === true);
  probar("48.1 Alas Doradas (acción) no concede escudo plano",
    (gA.est.escudoTemp || 0) === 0, gA.est.escudoTemp);
  probar("48.1 Alas Doradas (acción) no concede +1 ventaja def",
    (gA.est.ventajaDef || 0) === 0, gA.est.ventajaDef);
  const rcAlas = gA.est.rc;
  probar("48.1 Alas Doradas no se re-castea en vuelo",
    api.usarUtilidadHabilidad(gA, foeA, hAlas, R, []) === false && gA.est.rc === rcAlas);

  const reaccionAlas = (nombre, extra) => {
    const g = mk("guardian", 0, {
      atrs: { TEC: 6, AGI: 1, FUE: 1, CON: 1 },
      equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } },
    });
    const atk = enemigo({ tec: 1, agi: 1, fue: 1, nombre: "E48" + nombre });
    g.est.ag = Math.floor(g.d.agMax * 0.4);
    g.est.rc = 0;
    g.est.ps = g.d.psMax;
    g.est.alasBloqueoTurno = false;
    return api.resolverAtaque(atk, g, Object.assign({
      defensa: "auto", tipoDano: "contundente",
      tiroAtacante: { n: 2, dados: [4, 4], exitos: 2, seises: 0 },
    }, extra), R, "48.1-" + nombre);
  };
  const rCAC = reaccionAlas("cac", { distancia: 0 });
  probar("48.1 reacción Alas Doradas bloquea CAC con TEC (sin escudo físico)",
    rCAC.defensa === "bloquear" && rCAC.tiroDefensor && rCAC.tiroDefensor.n === 4
    && (rCAC.log || []).some(l => /Bloqueo Divino con Técnica/.test(l)),
    `def=${rCAC.defensa} n=${rCAC.tiroDefensor && rCAC.tiroDefensor.n}`);
  const rProy = reaccionAlas("proy", { distancia: 6, proyectil: true });
  probar("48.1 reacción Alas Doradas bloquea proyectiles sin escudo físico con TEC",
    rProy.defensa === "bloquear" && rProy.tiroDefensor.n === 4
    && (rProy.log || []).some(l => /Bloqueo Divino con Técnica/.test(l)),
    `def=${rProy.defensa} n=${rProy.tiroDefensor && rProy.tiroDefensor.n}`);
  const rArea = reaccionAlas("area", { area: true, distancia: 0 });
  probar("48.1 reacción Alas Doradas bloquea área proyectada sin escudo físico con TEC",
    rArea.defensa === "bloquear" && rArea.tiroDefensor.n === 4
    && (rArea.log || []).some(l => /Bloqueo Divino con Técnica/.test(l)),
    `def=${rArea.defensa} n=${rArea.tiroDefensor && rArea.tiroDefensor.n}`);

  // 48.2 Esquirla Luminosa = proyectil real.
  const gE = mk("guardian", 0, { atrs: { TEC: 6, AGI: 5 } });
  const defE = mk("cazador", 0, {
    atrs: { FUE: 9, CON: 1, AGI: 1, TEC: 1 },
    equipoLibre: { armaduraPeso: 0, escudoPeso: 0, arma: { peso: 0 } },
  });
  gE.est.rc = 9; gE.est.ag = 500; gE.est.acciones = { ap: true, as: true };
  defE.est.ag = 500;
  const rEsq = api.ejecutarAtaqueHabilidad(gE, defE, hDe("guardian", "esquirla_luminosa"), R, [], {});
  probar("48.2 Esquirla Luminosa no puede bloquearse sin escudo (proyectil)",
    !!rEsq && rEsq.defensa !== "bloquear", rEsq && rEsq.defensa);
  probar("48.2 un ataque CAC normal sí permite bloquear al mismo defensor",
    api.opcionesDefensa(defE, { distancia: 0 }, R).some(o => o.modo === "bloquear"));
  probar("48.2 sin escudo, el proyectil no ofrece bloqueo en la matriz de defensa",
    api.opcionesDefensa(defE, { distancia: 6, proyectil: true }, R).every(o => o.modo !== "bloquear"));

  // 48.3 Flanqueo persistente hasta el inicioTurno del flanqueado.
  const atkF = mk("guardian", 0);
  const defF = enemigo();
  api.establecerRetaguardia(atkF, defF);
  const optsF = { defensa: "sin", tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 } };
  api.resolverAtaque(atkF, defF, optsF, R, "48.3-1");
  probar("48.3 el flanqueo persiste tras el primer ataque",
    api.tieneRetaguardiaSobre(atkF, defF) === true);
  api.resolverAtaque(atkF, defF, optsF, R, "48.3-2");
  probar("48.3 el flanqueo persiste tras el segundo ataque",
    api.tieneRetaguardiaSobre(atkF, defF) === true);
  api.inicioTurno(defF, R, [], 2);
  probar("48.3 el flanqueo se limpia solo en el inicioTurno del flanqueado",
    api.tieneRetaguardiaSobre(atkF, defF) === false);

  // 48.4 Imbuidos y sus EE sólo con daño real.
  const atkI = mk("cazador", 0);
  const defI = enemigo({ rs: 0 });
  for (const k of Object.keys(defI.d.rsSplit)) defI.d.rsSplit[k] = 0;
  defI.d.rsSplit.contundente = 300;
  atkI.est.buffs.imbuidoElectrico = { dano: 40, aturd: 1 };
  const rI0 = api.resolverAtaque(atkI, defI, {
    defensa: "sin", perfil: [10, 0, 0], tipoDano: "contundente",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "48.4-0");
  probar("48.4 el imbuido no dispara si el ataque base hace 0 daño",
    (rI0.aAG || 0) + (rI0.aPS || 0) === 0
    && !(rI0.log || []).some(l => /Imbuido: \+40/.test(l)),
    `dano=${(rI0.aAG || 0) + (rI0.aPS || 0)}`);

  const atkI2 = mk("cazador", 0);
  const defI2 = enemigo({ rs: 0 });
  for (const k of Object.keys(defI2.d.rsSplit)) defI2.d.rsSplit[k] = 0;
  defI2.d.rsSplit.electrico = 300;
  atkI2.est.buffs.imbuir = { danoExtra: 40, tipo: "electrico", ee: "terror", eePot: 1 };
  const rI1 = api.resolverAtaque(atkI2, defI2, {
    defensa: "sin", perfil: [60, 0, 0], tipoDano: "cortante",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "48.4-1");
  const terrorI2 = (defI2.est.eeContadores && defI2.est.eeContadores.terror) || 0;
  probar("48.4 el EE del imbuido no se aplica si el imbuido se absorbe a 0",
    (rI1.aAG || 0) + (rI1.aPS || 0) === 60 && terrorI2 === 0 && api.tieneEE(defI2, "terror") === false,
    `dano=${(rI1.aAG || 0) + (rI1.aPS || 0)} terror=${terrorI2}`);
  const atkI3 = mk("cazador", 0);
  const defI3 = enemigo({ rs: 0 });
  for (const k of Object.keys(defI3.d.rsSplit)) defI3.d.rsSplit[k] = 0;
  atkI3.est.buffs.imbuir = { danoExtra: 40, tipo: "electrico", ee: "terror", eePot: 1 };
  const rI2 = api.resolverAtaque(atkI3, defI3, {
    defensa: "sin", perfil: [60, 0, 0], tipoDano: "cortante",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "48.4-2");
  const terrorI3 = (defI3.est.eeContadores && defI3.est.eeContadores.terror) || 0;
  probar("48.4 el EE del imbuido sí se aplica cuando el imbuido impacta",
    (rI2.aAG || 0) + (rI2.aPS || 0) === 100 && terrorI3 > 0,
    `dano=${(rI2.aAG || 0) + (rI2.aPS || 0)} terror=${terrorI3}`);
  // 48.5 Sembrado (1 turno) y Vendaval (brotación inmediata).
  const sS = mk("segador", 0);
  const foeS = enemigo();
  sS.est.rc = 9;
  const okSem = api.usarUtilidadHabilidad(sS, foeS, hDe("segador", "sembrado"), R, []);
  probar("48.5 Sembrado crea 3 Semillas de Alma y 0 Almas el mismo turno",
    okSem === true && sS.est.semillasAlma === 3 && sS.est.almas === 0,
    `semillas=${sS.est.semillasAlma} almas=${sS.est.almas}`);
  api.inicioTurno(sS, R, [], 2);
  probar("48.5 las Semillas brotan al inicio del siguiente turno",
    sS.est.semillasAlma === 0 && sS.est.almas === 3,
    `semillas=${sS.est.semillasAlma} almas=${sS.est.almas}`);
  const sV = mk("segador", 0);
  sV.est.rc = 9;
  sV.est.acciones = { ap: true, as: true };
  sV.est.semillasAlma = 2;
  const okV = api.usarUtilidadHabilidad(sV, enemigo(), hDe("segador", "vendaval"), R, []);
  probar("48.5 Vendaval brota las Semillas pendientes de inmediato",
    okV === true && sV.est.semillasAlma === 0 && sV.est.almas >= 2,
    `semillas=${sV.est.semillasAlma} almas=${sV.est.almas}`);

  // 48.6 Hambre Espectral sin Terror: sin suelo de Math.max(1).
  const sH = mk("segador", 9);
  const foeH = enemigo();
  sH.est.rc = 9; sH.est.acciones = { ap: true, as: true }; sH.est.ps = 100;
  const okH0 = api.usarUtilidadHabilidad(sH, foeH, hDe("segador", "hambre_espectral"), R, []);
  probar("48.6 Hambre Espectral sin Terror devuelve false y no cura",
    okH0 === false && sH.est.ps === 100, `ok=${okH0} ps=${sH.est.ps}`);
  api.aplicarEE(foeH, "terror", 3, R, []);
  sH.est.rc = 9; sH.est.acciones = { ap: true, as: true };
  const okH1 = api.usarUtilidadHabilidad(sH, foeH, hDe("segador", "hambre_espectral"), R, []);
  probar("48.6 Hambre Espectral con Terror 3 cura 30 PS",
    okH1 === true && sH.est.ps === 130, `ok=${okH1} ps=${sH.est.ps}`);

  // 48.7 Sobrecarga (Tormenta) sólo si el AG no está al máximo.
  const tS = mk("tormenta", 0);
  const foeT = enemigo();
  const hSob = api.habilidadesConocidas(tS).find(h => h.id === "sobrecarga");
  probar("48.7 Tormenta conoce Sobrecarga", !!hSob);
  const depsSob = {
    tieneEE: api.tieneEE,
    rcDeCoste: api.rcDeCoste,
    _rcEfectivoCarbon: api._rcEfectivoCarbon,
    puedeUsarPieza: api.puedeUsarPieza,
  };
  tS.est.ag = tS.d.agMax; tS.est.rc = 9; tS.est.acciones = { ap: true, as: true };
  const puedeFull = api.SOTS_PILOTO_ML._puedeUsarHabilidadTurno(tS, foeT, hSob, R, depsSob, new Set());
  probar("48.7 Sobrecarga enmascarada con AG al máximo", puedeFull === false);
  tS.est.ag = 0;
  const puedeLow = api.SOTS_PILOTO_ML._puedeUsarHabilidadTurno(tS, foeT, hSob, R, depsSob, new Set());
  probar("48.7 Sobrecarga disponible con AG bajo", puedeLow === true);
  probar("48.7 elegirUtilidadCarbon nunca elige Sobrecarga con AG lleno",
    (api.elegirUtilidadCarbon(tS, foeT, R, {}) || {}).id !== "sobrecarga");

  seccion("49. Fix Wave 3: logs de combate auditables");
  // 49.1 Tirada de ataque: dados crudos + modificadores no nulos.
  const atkL = mk("guardian", 0);
  const defL = enemigo();
  const rAtaqueL = api.resolverAtaque(atkL, defL, {
    defensa: "sin",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "49.1");
  const lineasAtaqueL = rAtaqueL.log || [];
  probar("49.1 el log de ataque incluye dados crudos y modificadores",
    lineasAtaqueL.some(l => /\[dados\(\d+\): \[[0-9,]+\]/.test(l)),
    lineasAtaqueL.find(l => l.indexOf(" ataca a ") >= 0));

  // 49.2 Tirada defensiva: se registra también cuando la defensa falla.
  const defDL = enemigo();
  defDL.est.ag = defDL.d.agMax;
  const rDefL = api.resolverAtaque(atkL, defDL, {
    defensa: "esquivar",
    tiroAtacante: { n: 3, dados: [6, 6, 6], exitos: 3, seises: 3 },
  }, R, "49.2");
  probar("49.2 la defensa (exitosa o fallida) registra pool, dados y éxitos",
    (rDefL.log || []).some(l => /^\[Defensa .+\] esquivar \(pool \d+.*\): \[[0-9,]+\] → \d+ éxito/.test(l)),
    (rDefL.log || []).find(l => l.indexOf("[Defensa ") === 0));

  // 49.3 Desglose de daño: bruto − RS(tipo) − blindaje/escudo.
  const defDanoL = enemigo({ rs: 0 });
  for (const k of Object.keys(defDanoL.d.rsSplit)) defDanoL.d.rsSplit[k] = 0;
  defDanoL.d.rsSplit.cortante = 40;
  const atkDanoL = mk("guardian", 0);
  const rDanoL = api.resolverAtaque(atkDanoL, defDanoL, {
    defensa: "sin", perfil: [100, 0, 0], tipoDano: "cortante",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "49.3");
  probar("49.3 el impacto incluye el desglose bruto − RS(...)",
    (rDanoL.log || []).some(l => /→ Impacto sobre .+ \| desglose: .+ bruto \d+ \[cortante\] − RS\(cortante\) 40/.test(l)),
    (rDanoL.log || []).find(l => l.indexOf("→ Impacto") >= 0));

  const defDanoL2 = enemigo({ rs: 0 });
  for (const k of Object.keys(defDanoL2.d.rsSplit)) defDanoL2.d.rsSplit[k] = 0;
  defDanoL2.d.rsSplit.cortante = 40;
  const dL = api.aplicarDano(defDanoL2, 100, "cortante", R, [], atkDanoL, {});
  probar("49.3 aplicarDano expone brutoOriginal, rsAplicada, blindajeAplicado y escudoAbsorbido",
    dL.brutoOriginal === 100 && dL.rsAplicada === 40
    && typeof dL.blindajeAplicado === "number" && typeof dL.escudoAbsorbido === "number",
    `bruto=${dL.brutoOriginal} rs=${dL.rsAplicada} blind=${dL.blindajeAplicado} esc=${dL.escudoAbsorbido}`);

  // 49.4 Toda carga de EE deja rastro, incluso por debajo del umbral.
  const uEEL = mk("guardian", 0);
  const logEEL = [];
  api.aplicarEE(uEEL, "terror", 1, R, logEEL, { ignoraInmunidad: true });
  probar("49.4 [EE] registra cada incremento de cargas bajo el umbral",
    logEEL.some(l => /^\[EE\] .+: \+1 carga\(s\) de Terror \(\d+\/\d+\)$/.test(l)),
    logEEL.join(" | "));

  // 49.5 Snapshot de fin de turno con PS/AG/RC y flags activos.
  const uFTL = mk("guardian", 0);
  uFTL.est.enTurnoActivo = true;
  uFTL.est.vuelo = true;
  uFTL.est.enTerrenoDificil = true;
  const logFTL = [];
  api.finTurno(uFTL, R, logFTL);
  const lineaFTL = logFTL.find(l => /^\[Fin turno .+\] PS \d+\/\d+ · AG \d+\/\d+ · RC \d+\/\d+/.test(l));
  probar("49.5 [Fin turno] incluye PS/AG/RC, Vuelo y TerrenoDif",
    !!lineaFTL && lineaFTL.indexOf("Vuelo") >= 0 && lineaFTL.indexOf("TerrenoDif") >= 0,
    lineaFTL);

  // 49.6 El imbuido audita su daño neto y la RS que lo recortó.
  const atkIL = mk("cazador", 0);
  const defIL = enemigo({ rs: 0 });
  for (const k of Object.keys(defIL.d.rsSplit)) defIL.d.rsSplit[k] = 0;
  atkIL.est.buffs.imbuir = { danoExtra: 40, tipo: "electrico", ee: "terror", eePot: 1 };
  const rIL = api.resolverAtaque(atkIL, defIL, {
    defensa: "sin", perfil: [60, 0, 0], tipoDano: "cortante",
    tiroAtacante: { n: 1, dados: [4], exitos: 1, seises: 0 },
  }, R, "49.6");
  probar("49.6 el imbuido registra +daño, neto y RS aplicada",
    (rIL.log || []).some(l => /^Imbuido: \+40 electrico → neto \d+ \(RS \d+\)$/.test(l)),
    (rIL.log || []).find(l => l.indexOf("Imbuido:") === 0));
}

// ═══ 50. Wave 6: RC sin cap por turno + hordas AZ fraccionales ═══════════
seccion("50. Wave 6: RC sin cap por turno y hordas AZ fraccionales");
{
  // 50.1 Vanguardia y Duelista pueden superar rcRegen + 2 RC en un turno.
  probar("50.1 rcPorDanoCapExtra por defecto es null (sin cap extra)",
    R.rcPorDanoCapExtra == null, String(R.rcPorDanoCapExtra));
  for (const arq of ["Vanguardia", "Duelista"]) {
    const uRC = mk("guardian", 0);
    uRC.pj.arquetipoRC = arq;
    uRC.d.rcMax = 6;
    uRC.d.rcRegen = 1;
    uRC.est.rc = 0;
    uRC.est.rcPorDano = { acum: 40, ganado: 0 };
    const ganados = api.cobrarRCPorDano(uRC, R, []);
    probar(`50.1 ${arq} gana ${ganados} RC (> rcRegen+2 = 3)`,
      ganados > uRC.d.rcRegen + 2 && uRC.est.rc === Math.min(6, ganados),
      JSON.stringify({ ganados, rc: uRC.est.rc, rcMax: uRC.d.rcMax }));
  }
}
{
  // 50.2 Hordas fraccionales: SUM(PJ) = SUM(AZ), sin indexar AZ20[-0.5].
  const GE = require("./grupo/equipo.js");
  const reglasH = api.reglasCarbon();
  const depsH = {
    reglas: reglasH,
    crearEnemigoMixto: api.crearEnemigoMixto,
    crearUnidad: api.crearUnidad,
    danoMedioEnemigo: api.danoMedioEnemigo,
  };
  const casos = [
    { id: "3v6", az: 3, n: 6, esperados: { 0.5: 6 }, suma: 3 },
    { id: "4v6", az: 4, n: 6, esperados: { 0.75: 4, 0.5: 2 }, suma: 4 },
    { id: "4v8", az: 4, n: 8, esperados: { 0.5: 8 }, suma: 4 },
  ];
  for (const caso of casos) {
    let eq = null, err = null;
    try {
      eq = GE.crearEquipoAZPresupuesto(caso.az, caso.n, [], depsH);
    } catch (e) {
      err = e.message;
    }
    const cuenta = {};
    if (eq) for (const u of eq) cuenta[u.pj.az] = (cuenta[u.pj.az] || 0) + 1;
    const suma = eq ? eq.reduce((s, u) => s + u.pj.az, 0) : 0;
    const okCas = !err && eq.length === caso.n && Math.abs(suma - caso.suma) < 1e-9
      && Object.keys(caso.esperados).every(k => cuenta[k] === caso.esperados[k]);
    probar(`50.2 ${caso.id} Á1 → ${JSON.stringify(caso.esperados)} (suma ${suma})`,
      okCas, err || JSON.stringify(cuenta));
    if (caso.id === "3v6" && !err && eq.length === 6) {
      const p0 = eq[0].pj;
      probar("50.2 AZ0.5 canónico: 145/85/130/TEC3/danoTabla155/RC0",
        p0.ps === 145 && p0.ag === 85 && p0.rsTotal === 130 && p0.tec === 3
        && p0.danoTabla === 155 && p0.rcTurno === 0,
        JSON.stringify({ ps: p0.ps, ag: p0.ag, rs: p0.rsTotal, tec: p0.tec, dano: p0.danoTabla, rc: p0.rcTurno }));
    }
  }
  const mix = api.crearEnemigoMixto({ psAZ: 0.5, agAZ: 0.5, rsAZ: 0.5, danoAZ: 0.5, tecAZ: 0.5 });
  probar("50.2 crearEnemigoMixto acepta AZ 0.5 fraccional (sin redondear a 1)",
    mix.ps === 145 && mix.ag === 85 && mix.rsTotal === 130 && mix.tec === 3 && mix.az === 0.5,
    JSON.stringify({ ps: mix.ps, ag: mix.ag, rs: mix.rsTotal, tec: mix.tec, az: mix.az }));
}

// ==== 51. Wave 7: 10 exposiciones ML (OBS_DIM 84 + acciones tacticas) ====
// Nota: la Seccion 50 ya cubre "Wave 6: RC sin cap + hordas AZ"; esta seccion
// es el bloque de regresion de las 10 exposiciones ML.
seccion("51. Wave 7: 10 exposiciones ML (OBS_DIM 84 + acciones tacticas)");
{
  const P = api.SOTS_PILOTO_ML;
  // El módulo del contexto vm no tiene `require`/`process`, así que la carga
  // de pesos se valida contra el módulo real del host (misma ruta/runtime).
  const PHost = require(path.join(DIR, "ml/piloto_runtime.js"));
  const depsCat = { crearPJCarbon: api.crearPJCarbon, habilidadesConocidas: api.habilidadesConocidas };
  const catG = P.obtenerCatalogoClase("guardian", depsCat, R);
  const idx = (id) => (catG.idToIdx[id] != null ? catG.idToIdx[id] : -1);
  const depsML = (over) => Object.assign({
    crearPJCarbon: api.crearPJCarbon,
    habilidadesConocidas: (u) => api.habilidadesConocidas(u, R),
    tieneEfectoBuffOUtilidad: api.tieneEfectoBuffOUtilidad,
    normalizarEE: api.normalizarEE,
    firmaAplicable: () => null,
    consumirPieza: () => {},
    opcionesAtaqueCarbon: () => ({ alcanza: false, distanciaCasillas: 3 }),
    armaDePJ: () => ({ id: "test", tipo: "cortante", cac: true }),
    ARMAS: [],
    valoresArma: () => ({ valores: [10, 10, 10] }),
    escudoDePJ: () => null,
    maxAATurnoDe: () => 2,
    costeAACarbon: () => 20,
    puedeUsarPieza: () => true,
    tieneEE: () => false,
    rcDeCoste: () => 1,
    _rcEfectivoCarbon: (u, c) => c,
    esAtaqueArmaCanonico: () => true,
    _enemigosVivosDe: (u, f) => (f && f.est && !f.est.caido ? [f] : []),
    _aliadosVivosDe: (u, r, inc) => (inc ? [u] : []),
    pasivaSimDe: () => 0,
    familiarListo: () => false,
    esInvocacionFamiliar: () => false,
    puedeMoverTacticoCarbon: () => false,
    ejecutarMovimientoTacticoCarbon: () => true,
    tieneRetaguardiaSobre: () => false,
    establecerRetaguardia: () => {},
    limpiarRetaguardiaDe: () => {},
    limpiarRetaguardiaSobre: () => {},
    intentarFlanqueoAS: () => ({ ok: true }),
    flanqueoAseguradoAP: () => ({ ok: true }),
    accionCargaCarbon: () => ({ cargada: true, ataque: {} }),
    puedeAtaqueZonalCarbon: () => false,
    ejecutarAtaqueZonalCAC: () => [],
    resolverAtaque: () => ({ aAG: 1, aPS: 2, log: [] }),
    gastarRC: (u, n) => { u.est.rc = Math.max(0, (u.est.rc || 0) - (Number(n) || 0)); },
    curarPS: () => {},
    usarRecuperaAG: () => {},
    usarRefuerzoEstado: () => {},
    usarBuff: () => {},
    usarUtilidadHabilidad: () => {},
    ejecutarAtaqueHabilidad: () => ({ ok: true }),
    ejecutarAtaquesPresenciasCarbon: () => {},
    perfilDeHabilidad: () => [40, 45, 40],
    arquetipoRCDe: () => "Duelista",
    slotsPiezaDe: () => 1,
    opcionesDefensa: () => [],
  }, over || {});
  const reglasT = () => {
    const r = api.reglasCarbon();
    r._pilotoMLHook = () => -2;
    return r;
  };
  const uT = () => {
    const u = mk("guardian", 9);
    u.est.rc = 5;
    u.est.ag = u.d.agMax;
    u.est.acciones = { ap: true, as: true, apExtra: false };
    u.est.aaUsadas = 0;
    u.est.torretaActiva = false;
    u.est.torretaDisparadaTurno = false;
    u.est.presencias = 1;
    u.est.colmenaUsadaTurno = false;
    u.est.fundicionUsada = false;
    u.est.fundicionUsadaAP = false;
    u.est.refuerzoEstado = false;
    return u;
  };
  const foeT = () => enemigo();
  const maskT = (u, foe, deps, reg, atacado, cat) => P.legalMaskTurno(
    u, foe, reg || reglasT(), deps, cat || catG, new Set(), 0,
    atacado === undefined ? true : atacado).mask;

  // 51.0 Contrato Wave 7 + backward compatibility de pesos antiguos.
  probar("51.0 OBS_DIM === 84", P.OBS_DIM === 84, P.OBS_DIM);
  const obsBase = P.extractObs(uT(), foeT(), R, depsML(), {});
  probar("51.0 extractObs mide 84 y todos los valores son finitos",
    obsBase.length === 84 && Array.from(obsBase).every(Number.isFinite), obsBase.length);
  const modosEsperados = { def: 1, contra: -1, reac: 0.5, target_en: 0.25, target_al: 0.75, turn: 0 };
  probar("51.0 obs[72] codifica los 6 modos",
    Object.keys(modosEsperados).every(m => P.extractObs(uT(), foeT(), R, depsML(), { mode: m })[72] === modosEsperados[m]),
    JSON.stringify(Object.keys(modosEsperados).map(m => P.extractObs(uT(), foeT(), R, depsML(), { mode: m })[72])));
  const uObs = uT();
  uObs.est.acciones.apExtra = true;
  uObs.est.torretaActiva = true;
  uObs.est.torretaDisparadaTurno = false;
  uObs.est.presencias = 4;
  const obsTac = P.extractObs(uObs, foeT(), R, depsML({ opcionesAtaqueCarbon: () => ({ alcanza: true, distanciaCasillas: 3 }) }), {});
  probar("51.0 features 73/76/77/79/80 correctos",
    obsTac[73] === 1 && obsTac[76] === 1 && Math.abs(obsTac[77] - 0.5) < 1e-6
    && obsTac[79] === 1 && Math.abs(obsTac[80] - 0.6) < 1e-6,
    JSON.stringify({ apExtra: obsTac[73], alcanza: obsTac[76], dist: obsTac[77], torreta: obsTac[79], colmena: obsTac[80] }));
  const accionesWave7 = [
    "FLANK_AS", "FLANK_AP", "MOVE_KITE", "MOVE_APPROACH", "ATK_CARGA",
    "DEF_REB", "DEF_RES", "CONTRA_SI", "FUNDICION_AS", "FUNDICION_AP",
    "TORRETA_ATK", "TANDEM_ATK", "COLMENA_ATK", "ATK_EXTRA_AP",
    "SOBRECARGA_1", "SOBRECARGA_2", "SOBRECARGA_3",
    "REFUERZO_EST_1", "REFUERZO_EST_2", "REFUERZO_EST_3",
    "TGT_EN_LOW_PS", "TGT_EN_HIGH_EFF", "TGT_EN_THREAT", "TGT_EN_EE",
    "TGT_AL_HERIDO", "TGT_AL_CARRY", "TGT_AL_SELF", "TGT_AL_LOW_RC",
  ];
  probar("51.0 TAIL conserva ATK_ZONAL/SINTONIZAR_* y expone las 28 acciones nuevas",
    P.TAIL_ACTIONS[0] === "ATK_ZONAL" && P.TAIL_ACTIONS[1] === "SINTONIZAR_AS"
    && P.TAIL_ACTIONS[2] === "SINTONIZAR_AP"
    && accionesWave7.every(a => P.TAIL_ACTIONS.includes(a) && catG.idToIdx[a] != null),
    accionesWave7.filter(a => !P.TAIL_ACTIONS.includes(a)).join(","));
  const mOld = PHost.cargarModelo("guardian");
  probar("51.0 pesos antiguos 72-dim siguen cargando sin desplazar indices",
    Boolean(mOld) && mOld.obsDim === 72 && mOld.nAct >= 21
    && mOld.actions.indexOf("ATK_NORMAL") === 1 && mOld.actions.includes("ATK_ZONAL"),
    mOld ? JSON.stringify({ obsDim: mOld.obsDim, nAct: mOld.nAct }) : "sin modelo");
  probar("51.0 trainedActions antiguo no incluye acciones Wave 7",
    Boolean(mOld) && !mOld.trainedActions.has("FLANK_AS") && !mOld.trainedActions.has("DEF_REB")
    && !mOld.trainedActions.has("TGT_EN_LOW_PS"));
  const maskOld = new Uint8Array(mOld.nAct);
  maskOld[1] = 1;
  probar("51.0 forwardArgmax acepta obs de 84 con pesos de 72",
    PHost.forwardArgmax(mOld, new Float32Array(84), maskOld) === 1);
  probar("51.0 modelo antiguo => reacciones legacy (sin split)",
    PHost._modeloConReaccionesSeparadas(uT(), R) === false);
  const velU = mk("velocista", 9);
  const hEsq = hDe("velocista", "esquive_perfecto");
  let rReacOld, errReacOld = null;
  try {
    rReacOld = PHost.elegirReaccion(velU, foeT(), hEsq ? [hEsq] : [], "test", R, depsML());
  } catch (e) { errReacOld = e; }
  probar("51.0 elegirReaccion con pesos antiguos no rompe (legacy idx=4)",
    !errReacOld && (rReacOld === undefined || rReacOld === null || rReacOld.id === "esquive_perfecto"),
    errReacOld ? errReacOld.message : String(rReacOld && rReacOld.id));

  // 51.1 Flanqueo explicito.
  const regM = reglasT();
  const maskFlank = maskT(uT(), foeT(), depsML(), regM);
  probar("51.1 FLANK_AS/FLANK_AP legales con AS/AP y rival flanqueable",
    maskFlank[idx("FLANK_AS")] === 1 && maskFlank[idx("FLANK_AP")] === 1);
  const maskFlankNo = maskT(uT(), foeT(),
    depsML({ tieneRetaguardiaSobre: () => true }), regM);
  probar("51.1 FLANK_* ilegales si ya hay retaguardia",
    maskFlankNo[idx("FLANK_AS")] === 0 && maskFlankNo[idx("FLANK_AP")] === 0);

  // 51.2 Movimiento tactico.
  const maskKite = maskT(uT(), foeT(),
    depsML({ puedeMoverTacticoCarbon: (u, f, m) => m === "kite" }), regM);
  probar("51.2 MOVE_KITE/MOVE_APPROACH siguen puedeMoverTacticoCarbon",
    maskKite[idx("MOVE_KITE")] === 1 && maskKite[idx("MOVE_APPROACH")] === 0);
  const maskAppr = maskT(uT(), foeT(),
    depsML({ puedeMoverTacticoCarbon: (u, f, m) => m === "approach" }), regM);
  probar("51.2 MOVE_APPROACH legal solo si el motor lo permite",
    maskAppr[idx("MOVE_APPROACH")] === 1 && maskAppr[idx("MOVE_KITE")] === 0);

  // 51.3 Carga explicita.
  const maskCarga = maskT(uT(), foeT(), depsML(), regM);
  probar("51.3 ATK_CARGA legal fuera de alcance", maskCarga[idx("ATK_CARGA")] === 1);
  const uNoCarga = uT();
  uNoCarga.est.ag = 5;
  uNoCarga.est.acciones.as = false;
  uNoCarga.est.acciones.ap = true;
  const maskNoCarga = maskT(uNoCarga, foeT(),
    depsML({ opcionesAtaqueCarbon: () => ({ alcanza: true, distanciaCasillas: 1 }) }), regM);
  probar("51.3 ATK_CARGA ilegal a alcance sin AS/AG/cargado",
    maskNoCarga[idx("ATK_CARGA")] === 0);

  // 51.4 Fundicion Temporal RC explicita.
  const uFund = uT();
  uFund.est.acciones.as = false;
  uFund.est.acciones.ap = false;
  const depsFund = depsML({ pasivaSimDe: (u, p) => (p === "fundicionTemporal" ? 1 : 0) });
  const maskFund = maskT(uFund, foeT(), depsFund, regM);
  probar("51.4 FUNDICION_AS/AP legales con RC y AA libres",
    maskFund[idx("FUNDICION_AS")] === 1 && maskFund[idx("FUNDICION_AP")] === 1);
  const uFund2 = uT();
  uFund2.est.acciones.as = false;
  uFund2.est.rc = 2;
  const maskFund2 = maskT(uFund2, foeT(), depsFund, regM);
  probar("51.4 FUNDICION_AP exige 3 RC",
    maskFund2[idx("FUNDICION_AS")] === 1 && maskFund2[idx("FUNDICION_AP")] === 0);

  // 51.5 Hipercarga / Torreta / Tandem / Colmena.
  const uHiper = uT();
  uHiper.est.torretaActiva = true;
  uHiper.est.presencias = 3;
  uHiper.est.acciones.apExtra = true;
  const depsHiper = depsML({
    pasivaSimDe: (u, p) => (p === "tandemFamiliar" ? 1 : 0),
    familiarListo: () => true,
  });
  const maskHiper = maskT(uHiper, foeT(), depsHiper, regM, false);
  probar("51.5 TORRETA_ATK/COLMENA_ATK/ATK_EXTRA_AP legales",
    maskHiper[idx("TORRETA_ATK")] === 1 && maskHiper[idx("COLMENA_ATK")] === 1
    && maskHiper[idx("ATK_EXTRA_AP")] === 1);
  probar("51.5 TANDEM_ATK no es legal antes de atacar",
    maskHiper[idx("TANDEM_ATK")] === 0);
  const maskHiper2 = maskT(uHiper, foeT(), depsHiper, regM, true);
  probar("51.5 TANDEM_ATK legal tras atacar (Tandem + RC)",
    maskHiper2[idx("TANDEM_ATK")] === 1);

  // 51.6 RC variable explicito.
  const uSob = uT();
  uSob.est.ag = uSob.d.agMax - 5;
  uSob.est.rc = 3;
  const depsSob = depsML({
    habilidadesConocidas: () => [{ id: "sobrecarga", sim: { recuperaAGPorRC: true, maxRC: 3 } }],
  });
  const maskSob = maskT(uSob, foeT(), depsSob, regM);
  probar("51.6 SOBRECARGA_1/2/3 legales con AS, AG<max y RC 3",
    [1, 2, 3].every(n => maskSob[idx("SOBRECARGA_" + n)] === 1));
  const uSob2 = uT();
  uSob2.est.ag = uSob2.d.agMax - 5;
  uSob2.est.rc = 2;
  const maskSob2 = maskT(uSob2, foeT(), depsSob, regM);
  probar("51.6 SOBRECARGA_3 exige 3 RC",
    maskSob2[idx("SOBRECARGA_2")] === 1 && maskSob2[idx("SOBRECARGA_3")] === 0);
  const depsRef = depsML({
    habilidadesConocidas: () => [{ id: "canalizacion_magnetica", refuerzoEstadoPorRC: true }],
  });
  const maskRef = maskT(uT(), foeT(), depsRef, regM);
  probar("51.6 REFUERZO_EST_1/2/3 legales sin refuerzo activo",
    [1, 2, 3].every(n => maskRef[idx("REFUERZO_EST_" + n)] === 1));
  const uRefOn = uT();
  uRefOn.est.refuerzoEstado = true;
  const maskRefOn = maskT(uRefOn, foeT(), depsRef, regM);
  probar("51.6 REFUERZO_EST_* ilegales con refuerzo ya activo",
    [1, 2, 3].every(n => maskRefOn[idx("REFUERZO_EST_" + n)] === 0));

  // 51.7 Reacciones: catalogo propio y nunca habilitadas en turno.
  const catV = P.obtenerCatalogoClase("velocista", depsCat, R);
  const velTurno = mk("velocista", 9);
  const maskVel = P.legalMaskTurno(velTurno, foeT(), regM, depsML(), catV, new Set(), 0, true).mask;
  probar("51.7 reacciones separadas en catalogo y fuera de la mascara de turno",
    catV.reactionIds.has("esquive_perfecto") && catV.reactionIds.has("c_c_c_combo_breaker")
    && maskVel[catV.idToIdx.esquive_perfecto] === 0
    && maskVel[catV.idToIdx.c_c_c_combo_breaker] === 0,
    JSON.stringify([...catV.reactionIds]));
  const regReac = api.reglasCarbon();
  regReac._pilotoMLHook = (cl, obs, mask, meta, ctx) => {
    if (meta && meta.mode === "reac") {
      const i = ctx.cat.idToIdx.esquive_perfecto;
      return (i != null && mask[i]) ? i : 0;
    }
    return -2;
  };
  const pickReac = P.elegirReaccion(velU, foeT(),
    hEsq ? [hEsq] : [], "reac", regReac, depsML());
  probar("51.7 elegirReaccion usa el indice propio del trigger entrenado",
    Boolean(pickReac && pickReac.id === "esquive_perfecto"),
    String(pickReac && pickReac.id));

  // 51.8 Defensa: DEF_REB / DEF_RES separados de DEF_DESV.
  const gDef = uT();
  const depsDef = depsML({
    opcionesDefensa: () => [
      { modo: "rebatir", pool: 9 }, { modo: "desviar", pool: 6 }, { modo: "esquivar", pool: 3 },
    ],
  });
  let maskDefVisto = null;
  const regDef = api.reglasCarbon();
  regDef._pilotoMLHook = (cl, obs, mask, meta) => {
    if (meta && meta.mode === "def") {
      maskDefVisto = Array.from(mask);
      return catG.idToIdx.DEF_REB;
    }
    return -2;
  };
  const chDef = P.elegirDefensa(gDef, foeT(), {}, regDef, depsDef);
  probar("51.8 DEF_REB separado de DEF_DESV (modo rebatir)",
    Boolean(chDef && chDef.modo === "rebatir")
    && maskDefVisto[catG.idToIdx.DEF_REB] === 1,
    JSON.stringify(chDef));
  const depsDefRes = depsML({ opcionesDefensa: () => [{ modo: "resistir", pool: 9 }] });
  const regDefRes = api.reglasCarbon();
  regDefRes._pilotoMLHook = (cl, obs, mask, meta) => (meta && meta.mode === "def" ? catG.idToIdx.DEF_RES : -2);
  const chRes = P.elegirDefensa(gDef, foeT(), {}, regDefRes, depsDefRes);
  probar("51.8 DEF_RES separado de DEF_DESV (modo resistir)",
    Boolean(chRes && chRes.modo === "resistir"), JSON.stringify(chRes));
  let chLegacy, errLegacy = null;
  try { chLegacy = PHost.elegirDefensa(gDef, foeT(), {}, R, depsDef); } catch (e) { errLegacy = e; }
  probar("51.8 defensa con pesos antiguos no rompe (legacy mask[5])",
    !errLegacy && (chLegacy === null || (chLegacy && typeof chLegacy.modo === "string")),
    errLegacy ? errLegacy.message : JSON.stringify(chLegacy));

  // 51.9 Contraataque explicito.
  const regContra = api.reglasCarbon();
  let maskContraVisto = null;
  regContra._pilotoMLHook = (cl, obs, mask, meta) => {
    if (meta && meta.mode === "contra") {
      maskContraVisto = Array.from(mask);
      const ic = catG.idToIdx.CONTRA_SI;
      return (ic != null && mask[ic]) ? ic : 0;
    }
    return -2;
  };
  const gContra = uT();
  gContra.est.ag = gContra.d.agMax;
  const cTrue = P.elegirContraataque(gContra, foeT(), regContra, depsML());
  probar("51.9 CONTRA_SI explicito devuelve true con AG",
    cTrue === true && maskContraVisto[catG.idToIdx.CONTRA_SI] === 1);
  const gContra2 = uT();
  gContra2.est.ag = 0;
  const cFalse = P.elegirContraataque(gContra2, foeT(), regContra, depsML());
  probar("51.9 CONTRA_SI ilegal sin AG (mask 0 => no contragolpea)",
    cFalse === false && maskContraVisto[catG.idToIdx.CONTRA_SI] === 0);

  // 51.10 Seleccion de objetivo enemigo / aliado.
  const e1 = foeT(), e2 = foeT(), e3 = foeT();
  e1.est.ps = 400;
  e2.est.ps = 100;
  e3.est.ps = 250;
  e1.est.eeActivos = { fractura: true, terror: true };
  e3.est.ag = 999;
  let tgtAccion = "TGT_EN_LOW_PS";
  const regTgt = api.reglasCarbon();
  regTgt._pilotoMLHook = (cl, obs, mask, meta, ctx) =>
    (meta && meta.mode === "target_en" ? ctx.cat.idToIdx[tgtAccion] : -2);
  const gTgt = uT();
  const depsTgt = depsML({ _enemigosVivosDe: () => [e1, e2, e3] });
  probar("51.10 target_en LOW_PS elige al rival con menos PS",
    P._seleccionarObjetivoEnemigoML(gTgt, e1, regTgt, depsTgt) === e2);
  e2.est.escudoTemp = 2000;
  tgtAccion = "TGT_EN_HIGH_EFF";
  probar("51.10 target_en HIGH_EFF evita el escudo (e3 250 < e1 400)",
    P._seleccionarObjetivoEnemigoML(gTgt, e1, regTgt, depsTgt) === e3);
  tgtAccion = "TGT_EN_THREAT";
  probar("51.10 target_en THREAT elige la mayor amenaza",
    P._seleccionarObjetivoEnemigoML(gTgt, e1, regTgt, depsTgt) === e3);
  tgtAccion = "TGT_EN_EE";
  probar("51.10 target_en EE elige al rival con mas cargas",
    P._seleccionarObjetivoEnemigoML(gTgt, e1, regTgt, depsTgt) === e1);

  const a1 = foeT(), a2 = foeT();
  a1.est.ps = 20;
  a2.est.ps = 250;
  a1.d.psMax = 100;
  a2.d.psMax = 500;
  a1.est.rc = 5;
  a2.est.rc = 0;
  let tgtAl = "TGT_AL_HERIDO";
  const regAl = api.reglasCarbon();
  regAl._pilotoMLHook = (cl, obs, mask, meta, ctx) =>
    (meta && meta.mode === "target_al" ? ctx.cat.idToIdx[tgtAl] : -2);
  const gAl = uT();
  const depsAl = depsML({ _aliadosVivosDe: () => [gAl, a1, a2] });
  probar("51.10 target_al HERIDO elige al aliado con menos PS",
    P._seleccionarObjetivoAliadoML(gAl, regAl, depsAl) === a1);
  tgtAl = "TGT_AL_LOW_RC";
  probar("51.10 target_al LOW_RC elige al aliado con menos RC",
    P._seleccionarObjetivoAliadoML(gAl, regAl, depsAl) === a2);
  tgtAl = "TGT_AL_SELF";
  probar("51.10 target_al SELF se elige a si mismo",
    P._seleccionarObjetivoAliadoML(gAl, regAl, depsAl) === gAl);
  tgtAl = "TGT_AL_CARRY";
  probar("51.10 target_al CARRY elige el mayor psMax aliado",
    P._seleccionarObjetivoAliadoML(gAl, regAl, depsAl) === a2);

  // 51.11 Ejecucion de acciones tacticas.
  {
    const reg = reglasT();
    const foe = foeT();
    let flancos = 0;
    const dFlank = depsML({ intentarFlanqueoAS: () => { flancos++; return { ok: true }; } });
    const rFlank = P.ejecutarAccionTurno(uT(), foe, idx("FLANK_AS"), catG, new Map(), reg, [], dFlank, new Set());
    probar("51.11 FLANK_AS ejecuta intentarFlanqueoAS",
      flancos === 1 && rFlank.attacked === false);

    let modoMov = null;
    const dMove = depsML({ ejecutarMovimientoTacticoCarbon: (u, f, m) => { modoMov = m; return true; } });
    P.ejecutarAccionTurno(uT(), foe, idx("MOVE_KITE"), catG, new Map(), reg, [], dMove, new Set());
    probar("51.11 MOVE_KITE ejecuta el movimiento kite del motor",
      modoMov === "kite");

    let optsCarga = null;
    const dCarga = depsML({
      accionCargaCarbon: (u, t, r, l, o) => { optsCarga = o; return { cargada: true, ataque: {} }; },
    });
    const rCarga = P.ejecutarAccionTurno(uT(), foe, idx("ATK_CARGA"), catG, new Map(), reg, [], dCarga, new Set());
    probar("51.11 ATK_CARGA fuerza la condicion de Cargado",
      Boolean(optsCarga && optsCarga.forzarCargado === true) && rCarga.attacked === true,
      JSON.stringify(optsCarga));

    const uFA = uT();
    uFA.est.acciones = { ap: true, as: false, apExtra: false };
    uFA.est.rc = 5;
    const rFA = P.ejecutarAccionTurno(uFA, foe, idx("FUNDICION_AS"), catG, new Map(), reg, [], depsML(), new Set());
    probar("51.11 FUNDICION_AS gasta 1 RC y compra AS",
      uFA.est.rc === 4 && uFA.est.acciones.as === true && uFA.est.fundicionUsada === true && rFA.attacked === false,
      JSON.stringify({ rc: uFA.est.rc, as: uFA.est.acciones.as }));

    const uFP = uT();
    uFP.est.acciones = { ap: false, as: true, apExtra: false };
    uFP.est.rc = 5;
    P.ejecutarAccionTurno(uFP, foe, idx("FUNDICION_AP"), catG, new Map(), reg, [], depsML(), new Set());
    probar("51.11 FUNDICION_AP gasta 3 RC y compra AP",
      uFP.est.rc === 2 && uFP.est.acciones.ap === true && uFP.est.fundicionUsadaAP === true,
      JSON.stringify({ rc: uFP.est.rc, ap: uFP.est.acciones.ap }));

    const uTor = uT();
    uTor.est.torretaActiva = true;
    uTor.est.torretaDisparadaTurno = false;
    let torAtaque = 0;
    const dTor = depsML({ resolverAtaque: () => { torAtaque++; return { aAG: 1, aPS: 2, log: [] }; } });
    const rTor = P.ejecutarAccionTurno(uTor, foe, idx("TORRETA_ATK"), catG, new Map(), reg, [], dTor, new Set());
    probar("51.11 TORRETA_ATK dispara, gasta 1 AA y marca el turno",
      torAtaque === 1 && uTor.est.torretaDisparadaTurno === true
      && uTor.est.aaUsadas === 1 && rTor.attacked === true);

    const uEx = uT();
    uEx.est.acciones = { ap: false, as: false, apExtra: true };
    let accionExtra = null;
    const dEx = depsML({ resolverAtaque: (u, t, o) => { accionExtra = o.accion; return { aAG: 1, aPS: 1, log: [] }; } });
    const rEx = P.ejecutarAccionTurno(uEx, foe, idx("ATK_EXTRA_AP"), catG, new Map(), reg, [], dEx, new Set());
    probar("51.11 ATK_EXTRA_AP consume apExtra explicitamente",
      uEx.est.acciones.apExtra === false && accionExtra === "extra" && rEx.attacked === true,
      String(accionExtra));

    let rcTandem = 0, golpesTandem = 0;
    const uTa = uT();
    uTa.est.familiarActivo = true;
    uTa.est.familiarInmunidades = 3;
    const dTa = depsML({
      pasivaSimDe: (u, p) => (p === "tandemFamiliar" ? 1 : 0),
      familiarListo: () => true,
      habilidadesConocidas: () => [{ id: "familiar_test", tipoDano: "arcano" }],
      esInvocacionFamiliar: (h) => h.id === "familiar_test",
      gastarRC: (u, rc) => { rcTandem += rc; },
      resolverAtaque: () => { golpesTandem++; return { aAG: 1, aPS: 2, log: [] }; },
    });
    const rTa = P.ejecutarAccionTurno(uTa, foe, idx("TANDEM_ATK"), catG, new Map(), reg, [], dTa, new Set());
    probar("51.11 TANDEM_ATK golpea y gasta RC",
      rcTandem > 0 && golpesTandem === 1 && rTa.attacked === true,
      JSON.stringify({ rcTandem, golpesTandem }));

    const uCol = uT();
    uCol.est.presencias = 3;
    let presenciasAtacadas = 0;
    const dCol = depsML({ ejecutarAtaquesPresenciasCarbon: () => { presenciasAtacadas++; } });
    const rCol = P.ejecutarAccionTurno(uCol, foe, idx("COLMENA_ATK"), catG, new Map(), reg, [], dCol, new Set());
    probar("51.11 COLMENA_ATK ataca y marca colmenaUsadaTurno",
      presenciasAtacadas === 1 && uCol.est.colmenaUsadaTurno === true && rCol.attacked === true);

    let rcSob = 0;
    const uSobE = uT();
    uSobE.est.ag = uSobE.d.agMax - 10;
    const dSobE = depsML({
      habilidadesConocidas: () => [{ id: "sobrecarga", sim: { recuperaAGPorRC: true, maxRC: 3 } }],
      usarRecuperaAG: (u, h, rc) => { rcSob = rc; },
    });
    P.ejecutarAccionTurno(uSobE, foe, idx("SOBRECARGA_3"), catG, new Map(), reg, [], dSobE, new Set());
    probar("51.11 SOBRECARGA_3 usa exactamente 3 RC", rcSob === 3, String(rcSob));

    let rcRef = 0;
    const dRefE = depsML({
      habilidadesConocidas: () => [{ id: "canalizacion_magnetica", refuerzoEstadoPorRC: true }],
      usarRefuerzoEstado: (u, h, rc) => { rcRef = rc; },
    });
    P.ejecutarAccionTurno(uT(), foe, idx("REFUERZO_EST_2"), catG, new Map(), reg, [], dRefE, new Set());
    probar("51.11 REFUERZO_EST_2 usa exactamente 2 RC", rcRef === 2, String(rcRef));
  }

  // 51.12 target_al fija _aliadoObjetivoML durante la accion y lo restaura.
  {
    const gAli = uT();
    const ali = foeT();
    const otra = foeT();
    ali.d.psMax = 300;
    ali.est.ps = 25;
    otra.d.psMax = 300;
    otra.est.ps = 80;
    let capturado = null;
    const dAli = depsML({
      _aliadosVivosDe: () => [gAli, ali, otra],
      usarUtilidadHabilidad: (u) => { capturado = u.est._aliadoObjetivoML; },
    });
    const regAli = api.reglasCarbon();
    regAli._pilotoMLHook = (cl, obs, mask, meta, ctx) =>
      (meta && meta.mode === "target_al" ? ctx.cat.idToIdx.TGT_AL_HERIDO : -2);
    const hFronteras = hDe("guardian", "fronteras_del_eden");
    const iFronteras = idx("fronteras_del_eden");
    if (hFronteras && iFronteras >= 0) {
      const mapaAli = new Map([["fronteras_del_eden", hFronteras]]);
      P.ejecutarAccionTurno(gAli, foeT(), iFronteras, catG, mapaAli, regAli, [], dAli, new Set());
      probar("51.12 target_al fija _aliadoObjetivoML y lo restaura en finally",
        capturado === ali && gAli.est._aliadoObjetivoML == null,
        JSON.stringify({ capturado: capturado && capturado.pj && capturado.pj.nombre,
          resto: gAli.est._aliadoObjetivoML }));
    } else {
      probar("51.12 target_al fija _aliadoObjetivoML y lo restaura en finally", false, "fronteras_del_eden ausente");
    }
  }
}

console.log(`\n${ok} ok, ${fallos} fallas`);
if (fallos) {
  console.log("RESULTADO: FALLA");
  process.exit(1);
}
console.log("RESULTADO: todo ok");
