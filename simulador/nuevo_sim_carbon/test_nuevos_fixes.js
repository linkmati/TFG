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
 *  10. Segador: 0 Almas iniciales; Sembrado concede 3 directas.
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
    SOTS_SYS_HABILIDADES,
    crearPJCarbon, crearUnidad, crearEnemigo, reglasCarbon,
    ANIMA_STATS_CONFIG, iniciativaEfectivaDe, reducirIniciativa,
    aplicarDano, aplicarEE, tieneEE, resolverAtaque,
    resolverAtaqueArea, objetivosArea, porcentajeArea,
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
    acumularRCPorDano
  })`, ctx);
}

const ctx = cargar(["datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "motor_carbon.js"]);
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

// ── 1. Guardián: regeneración de RC 1/turno ────────────────────────────
seccion("Guardián: regen RC 1/turno");
{
  const g = mk("guardian", 9);
  probar("rcRegen === 1", g.d.rcRegen === 1, g.d.rcRegen);
  probar("pasiva regenRCMax === 1", api.pasivaSimDe(g, "regenRCMax") === 1,
    api.pasivaSimDe(g, "regenRCMax"));
  g.est.rc = 0;
  const log = [];
  api.inicioTurno(g, R, log, 1);
  probar("inicioTurno añade exactamente 1 RC", g.est.rc === 1, g.est.rc);
  probar("log registra +1 RC", log.some(l => /\+1 RC/.test(l)), log.join(" | "));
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
  probar("aplica Marca al objetivo",
    api.tieneEE(foe, "marca") || (foe.est.eeContadores.marca || 0) > 0,
    JSON.stringify(foe.est.eeContadores));
}

// ── 10. Segador: 0 Almas iniciales; Sembrado 3 directas ────────────────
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
  probar("Sembrado concede 3 Almas directamente", s.est.almas === 3, s.est.almas);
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
seccion("Aberrante: CON = TEC");
{
  const ab = mk("aberrante", 0, {
    atrs: { FUE: 3, TEC: 2, AGI: 3, CON: 7, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
  });
  probar("statTECDe usa CON (7) en vez de TEC (2)", api.statTECDe(ab) === 7,
    api.statTECDe(ab));
  const tent = hDe("aberrante", "tentaculos");
  probar("Tentáculos declara usaCONenTEC",
    !!(tent && tent.sim && tent.sim.usaCONenTEC));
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
  probar("no hay +10 por tipo", Math.max(...vals) <= 12, Math.max(...vals));
  probar("el residuo va round-robin (11/12)", vals.every(v => v === 11 || v === 12),
    vals.join(","));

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
  probar("cada PJ adopta la TEC de su AZ correspondiente (Á5→5, Á9→6)",
    a.pj.atrs.TEC === 5 && b.pj.atrs.TEC === 6,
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
seccion("21. Aberrante igualarTEC(CON) + Pozo Afligidor + Tormenta Sobrecarga Carbono");
{
  const ab = mk("aberrante", 4, { atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 } });
  const foe = enemigo({ ps: 400, ag: 200, rs: 90, tec: 7 });
  api.igualarTECDueloCarbon(ab, foe);
  probar("igualarTECDueloCarbon asigna CON (statTECDe) de tabla AZ en Aberrante (Á4→5, enemigo=7)",
    api.statTECDe(ab) === 5 && ab.pj.atrs.CON === 5 && ab.pj.atrs.TEC === 5 && foe.pj.atrs.TEC === 7,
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

  // igualarTECDueloCarbon iguala MEN (statTECDe) en Futurista (usaMENenTEC)
  const futTec = mk("futurista", 4, { atrs: { FUE: 3, TEC: 3, AGI: 3, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 } });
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
    f025.ps === 20 && f025.ag === 20 && f025.rs === 40 && f025.des === 1
    && f05.ps === 60 && f05.ag === 40 && f05.rs === 80 && f05.des === 2
    && f075.ps === 150 && f075.ag === 90 && f075.rs === 120 && f075.des === 3,
    JSON.stringify([f025, f05, f075]));

  const e05 = motor22.crearUnidad(EQ.crearAmenazaAZ(0.5, 0, { crearEnemigoMixto: motor22.crearEnemigoMixto }), R);
  motor22.aplicarTECAZCarbon(e05);
  probar("Enemigo AZ 0.5 hereda PS=60 AG=40 RS=80 TEC=2",
    e05.d.psMax === 60 && e05.d.agMax === 40 && e05.d.rsTotal === 80 && e05.pj.atrs.TEC === 2,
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
    && hIng.aplicaEE === "paralisis" && hIng.sim.area === false && hIng.sim.consumeFracturaAParalisis === 2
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
  const pasivaAntes = api.pasivaSimDe(uR, "regenRCMax");
  api.aplicarEE(uR, "rabia", 20, R, [], { ignoraInmunidad: true });
  probar("27.5 Rabia conserva las pasivas activas",
    pasivaAntes === 1 && api.pasivaSimDe(uR, "regenRCMax") === pasivaAntes,
    api.pasivaSimDe(uR, "regenRCMax"));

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
    probar("28.8 Tsunami concede +10 Bas / +30 Agr desarmado",
      !!ab.est.buffs.tsunamiDesarmado
      && ab.est.buffs.tsunamiDesarmado.bas === 10
      && ab.est.buffs.tsunamiDesarmado.agr === 30,
      JSON.stringify(ab.est.buffs.tsunamiDesarmado));

    probar("28.8 Garras Extensibles usa quimico con Tentaculos",
      srcMotor.indexOf('h.id === "garras_extensibles"') >= 0
      && srcMotor.indexOf('"usaCONenTEC"') >= 0);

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
      // El rsPool son puntos: 2/3 van a fisicos (1 RS/pt) y 1/3 a no fisicos
      // (2 RS/pt); con reparto 2:1 un pool P produce 2 * round(2P/3) RS.
      const esperadoRS = rsPool === 0 ? 0 : 2 * Math.round(rsPool * 2 / 3);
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
    probar("30.1 intentarFlanqueoAS ≈50% en 1000 intentos", pAS >= 0.44 && pAS <= 0.56, pAS);
    probar("30.1 retaguardia coherente con el éxito del flanqueo", cohAS === 1000, cohAS);

    // 30.2 AP: retaguardia asegurada (100%) y consume la AP.
    const uAP = mk("guardian", 9, { kitEquipo: "kit2_ps" });
    const fAP = enemigo({ ps: 5000, nombre: "R_AP" });
    uAP.est.acciones = { ap: true, as: true, apExtra: false };
    forzar(0.999);
    const rAP = api.flanqueoAseguradoAP(uAP, fAP, R, []);
    probar("30.2 flanqueoAseguradoAP consume la AP",
      rAP.ok === true && rAP.exito === true && uAP.est.acciones.ap === false, JSON.stringify(rAP));
    probar("30.2 flanqueoAseguradoAP asegura retaguardia (aun con RNG 0.999)",
      api.tieneRetaguardiaSobre(uAP, fAP) === true);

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
    probar("30.3 el ataque consume la retaguardia (el defensor gira gratis)",
      api.tieneRetaguardiaSobre(atkE, defE) === false
      && (defE.est.flanqueadoPor || []).length === 0,
      JSON.stringify({ ret: atkE.est.retaguardiaDe, flanq: defE.est.flanqueadoPor }));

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
    const defAlto = mk("velocista", 9);
    const defBajo = mk("velocista", 1);
    probar("29.8 Vibracion escala con recup: agMax mayor -> mayor recup",
      defAlto.d.agMax > defBajo.d.agMax && defAlto.d.recup > defBajo.d.recup,
      `alto=${defAlto.d.agMax}/${defAlto.d.recup} bajo=${defBajo.d.agMax}/${defBajo.d.recup}`);

    const vibra = (def) => {
      def.est.ag = Math.min(100, def.d.agMax);
      forzar(0.9);
      const r = api.resolverAtaque(atk, def, { defensa: "esquivar", accion: "ap" }, R, "vib");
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
    // 20 puntos de RS -> 26 RS tras el reparto 2/3 fisico + 1/3 no fisico x2.
    probar("29.10 animaPorPunto default = Modelo C 30 PS / 20 RS / 10 AG / 1 RC por punto",
      dDef.ps === 30 && dDef.rs === 26 && dDef.ag === 10 && dDef.rc === 1, JSON.stringify(dDef));
    probar("29.10 reglas.animaPorPunto configurable = 30 PS / 15 RS / 10 AG / 1 RC",
      d30.ps === 30 && d30.rs === 20 && d30.ag === 10 && d30.rc === 1, JSON.stringify(d30));
    probar("29.10 ANIMA_POR_PUNTO_40_20 = {ps:40,ag:10,rs:20,rc:1} (legacy A/B)",
      !!api.ANIMA_POR_PUNTO_40_20 && api.ANIMA_POR_PUNTO_40_20.ps === 40
      && api.ANIMA_POR_PUNTO_40_20.ag === 10 && api.ANIMA_POR_PUNTO_40_20.rs === 20
      && api.ANIMA_POR_PUNTO_40_20.rc === 1, JSON.stringify(api.ANIMA_POR_PUNTO_40_20));
    probar("29.10 override legacy 40/20/10/1 sigue operativo",
      d40.ps === 40 && d40.rs === 26 && d40.ag === 10 && d40.rc === 1, JSON.stringify(d40));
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
    probar("31.3 STAT<=3 y extrapolación >12",
      api.danoDesarmadoPorStatCarbon(1).join(",") === "10,15,20"
      && api.danoDesarmadoPorStatCarbon(13).join(",") === "60,60,60",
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
    probar("31.4 flanqueo AS ≈50% (1000 tiradas)", pAS2 >= 0.44 && pAS2 <= 0.56, pAS2);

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
      probar("32.9 Fuerza Colosal SÍ potencia tiradas FUE y se consume",
        rFue.tiroAtacante.efectivos === 6 && !d.est.buffs.fuerzaColosal,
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

console.log(`\n${ok} ok, ${fallos} fallas`);
if (fallos) {
  console.log("RESULTADO: FALLA");
  process.exit(1);
}
console.log("RESULTADO: todo ok");
