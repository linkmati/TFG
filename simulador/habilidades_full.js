/* habilidades_full.js — Kit completo de habilidades de las 22 clases (0.14).
 *
 * Fuente literal: Classes 0.14.md (14 fichas: Tormenta, Guardián, Destructor,
 * Cazador, Cronomante, Futurista, Chamán, Segador, Custodio, Tejedor, Psiónico,
 * Titán, Aberrante, Velocista). Las 8 clases restantes del roster (Fénix,
 * Arquitecto, Nocturno, Lobo, Múltiple, Forja, Cósmico, Ilusionista) no tienen
 * ficha en Classes 0.14.md: se programan como kits proxy canónicos derivados de
 * su firma/arquetipo y quedan marcados `proxy: true` / `sinFicha: true`.
 *
 * Contrato con motor.js (dispatch por datos, sin if por clase):
 *  · `habilidades`: array que consume `habilidadesConocidas`/`dispararTrigger`.
 *  · `pasivas`: array que consume `defensaStatPlusDe` y la UI.
 *  · `cat`: nativa | t1 | t2 | t3 (gates de Ánima 4/9).
 *  · `coste`: { ap, as, alternativa, rc } (rc puede ser [1,3]).
 *  · `trigger`: esquivar_cac | aturdir | aturdir_paralizar_exponer |
 *    impacto_electrico_aturdido | instantaneo.
 *  · `dano`: { tipo, bas, agr, crit } o { tipo, plano }.
 *  · `ee` + `aplicaEE`: EE declarado (herida=Vulnerabilidad, paralisis,
 *    cansancio, marca, fractura, aturdimiento, terror, debilidad, rabia).
 *  · `sim`: efectos declarativos; el motor modela los que conoce y conserva el
 *    resto como TODO documentado (posicionamiento, invocaciones, escudos).
 *
 * Carga: después de datos.js y motor.js. Parchea CLASES en el mismo orden,
 * conservando HABILIDADES_TORMENTA y el OVERRIDE_BALANCE de Tormenta.
 */
(function (root) {
  "use strict";

  // ── Constructores compactos ───────────────────────────────────────────
  // A: ataque activo con perfil BAS/AGR/CRIT.
  function A(id, nombre, cat, coste, tipo, bas, agr, crit, extra) {
    return Object.assign({
      id: id, nombre: nombre, cat: cat, activa: true, coste: coste,
      tipoDano: tipo, dano: { tipo: tipo, bas: bas, agr: agr, crit: crit },
      condiciones: [], estados: [],
    }, extra || {});
  }
  // B: habilidad activa declarativa (buff/utilidad/imbuido).
  function B(id, nombre, cat, coste, sim, extra) {
    return Object.assign({
      id: id, nombre: nombre, cat: cat, activa: true, coste: coste,
      sim: sim || {}, condiciones: [], estados: [],
    }, extra || {});
  }
  // T: reacción/instantáneo por trigger.
  function T(id, nombre, cat, coste, trigger, extra) {
    return Object.assign({
      id: id, nombre: nombre, cat: cat, activa: false, instant: true,
      trigger: trigger, coste: coste, condiciones: [], estados: [],
    }, extra || {});
  }
  // P: pasiva/rasgo.
  function P(id, nombre, sim, extra) {
    return Object.assign({
      id: id, nombre: nombre, cat: "nativa", activa: false, pasiva: true,
      sim: sim || {}, condiciones: [], estados: [],
    }, extra || {});
  }
  // Coste frecuente: AP o AS + RC.
  function C(rc, extra) {
    return Object.assign({ ap: 1, as: 1, alternativa: true, rc: rc }, extra || {});
  }
  // EE frecuente.
  function EE(id, pot) { return { id: id, pot: pot }; }
  var IMP = { ap: 1, as: 1, alternativa: true };

  var TRIGGERS_VALIDOS = [
    "esquivar_cac", "aturdir", "aturdir_paralizar_exponer",
    "impacto_electrico_aturdido", "instantaneo",
  ];

  // ── Tormenta: reutiliza la fuente única de datos.js ────────────────────
  var TORMENTA_KIT = (typeof HABILIDADES_TORMENTA !== "undefined")
    ? HABILIDADES_TORMENTA : [];
  var TORMENTA_PASIVAS = (typeof PASIVAS_TORMENTA !== "undefined")
    ? PASIVAS_TORMENTA : [];

  var KITS = {};

  KITS.tormenta = {
    clase: "tormenta", nombre: "Tormenta",
    fuente: "HABILIDADES_TORMENTA (datos.js) / Classes 0.14.md 11-143",
    statsSheet: { ps: 200, rs: 60, ag: 120, rc: 12 },
    override: true,
    habilidades: TORMENTA_KIT,
    pasivas: TORMENTA_PASIVAS,
  };

  // ── Guardián (Classes 0.14.md 151-289) ────────────────────────────────
  KITS.guardian = {
    clase: "guardian", nombre: "Guardián",
    fuente: "Classes 0.14.md 151-289",
    statsSheet: { ps: 200, rs: 120, ag: 120, rc: 6 },
    habilidades: [
      T("bendicion", "Bendición", "nativa", { rc: 1 }, "instantaneo", {
        sim: { inmunidad: 1, iniciativa: 2, auto: false },
        condiciones: ["AP o AS", "1 RC"], estados: [],
      }),
      B("golpe_juicio", "Golpe del Juicio", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 40, tipoDano: "arcano", iniciativa: 1,
      }, { condiciones: ["Imbuido", "1 RC"], estados: [] }),
      A("esquirla_luminosa", "Esquirla Luminosa", "t1", C(1), "arcano", 40, 15, 20, {
        rango: 1, ee: EE("debilidad", 1), estados: ["debilidad"],
        condiciones: ["Rango 1", "+20 básico contra debilidad"],
      }),
      B("aleteo_majestuoso", "Aleteo Majestuoso", "t1", C(1), {
        retroceso: 3, derribo: true, vuelo: true,
      }, { condiciones: ["Área proyectada cónica 3"], estados: [] }),
      B("fronteras_eden", "Fronteras del Edén", "t1", { rc: 1 }, {
        replicaCuracion: true, iniciativa: 1,
      }, { "★": true, condiciones: ["AP, AS o reacción", "1 RC/objetivo"], estados: [] }),
      A("omnipresencia", "Omnipresencia", "t2", { ap: 1, rc: 3 }, "arcano", 30, 30, 20, {
        area: true, sim: { refuerzoEstado: 2 }, condiciones: ["AS", "Área circular 1"],
      }),
      A("justicia_cielo", "Justicia desde el Cielo", "t2", C(3), "arcano", 60, 0, 0, {
        area: true, condiciones: ["Volando", "Área circular 3"],
        nota: "Tirada de Voluntad o 60 arcano; se modela como ataque de perfil 60/0/0.",
      }),
      B("via_crucis", "Via Crucis", "t2", { ap: 1, rc: 3 }, {
        inmunidades: 3, debilidadPropia: 6, maxInmunidades: 6,
      }, { condiciones: ["AP", "3 RC"], estados: ["debilidad"] }),
      B("tentacion_oscura", "Tentación Oscura", "t2", { rc: 3 }, {
        destruyeEscudos: true, bonoDanoPorEscudo: { bas: 10, agr: 15 },
      }, { condiciones: ["En su turno sin acción", "3 RC"], estados: [] }),
      A("sandwich_doble_muerte", "El Sandwich de la Doble Muerte", "t2", { ap: 1, rc: 3 }, "arcano", 30, 30, 20, {
        area: true, paredes: { dano: 50, ee: "debilidad" },
        condiciones: ["Área única lineal 9", "AP", "3 RC"],
      }),
      A("dies_irae", "Dies Irae", "t3", { ap: 1, rc: 6 }, "arcano", 30, 60, 20, {
        disparos: 3, ee: EE("debilidad", 1),
        multVsEE: { ee: ["debilidad"], mult: 1.25 },
        condiciones: ["Rango 1", "AP", "6 RC"],
      }),
      B("santuario", "Santuario", "t3", { ap: 1, rc: 6 }, {
        inmunidades: 3, curaPS: 50, castigoDebilidad: 3,
      }, { condiciones: ["AP", "6 RC"], estados: ["debilidad"] }),
    ],
    pasivas: [
      P("alas_doradas", "Alas Doradas", { vuelo: true, bloqueo: "pesado", movimientoExtra: 2 },
        { condiciones: ["Vuelo sagrado", "Bloqueo divino"] }),
      P("aureola", "Aureola", { iniciativa: 1, proficienciaMenorIniciativa: true },
        { "★": true, cat: "t1" }),
      P("halo", "Halo", { inmunidadPor3RC: 1 }, { "★": true, cat: "t2" }),
      P("providencia", "Providencia", { transfiereInmunidades: true }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Destructor (Classes 0.14.md 290-404) ──────────────────────────────
  KITS.destructor = {
    clase: "destructor", nombre: "Destructor",
    fuente: "Classes 0.14.md 290-404",
    statsSheet: { ps: 250, rs: 240, ag: 100, rc: 2 },
    habilidades: [
      B("fuerza_colosal", "Fuerza Colosal", "nativa", { rc: 1 }, {
        exitosPorRC: 1, maxRC: 3,
      }, { condiciones: ["Supeditado a una acción de Fuerza", "1-3 RC"], estados: [] }),
      B("golpe_devastador", "Golpe Devastador", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 50, tipoDano: "perforante", ee: EE("herida", 1),
      }, { condiciones: ["Imbuido", "1 RC"], estados: ["herida"] }),
      B("arremetida_imparable", "Arremetida Imparable", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 0, tipoDano: "perforante",
        destruyeInmunidad: true, siempreBasico: true, eePorInmunidad: EE("herida", 1),
      }, { condiciones: ["Imbuido", "1-3 RC"], estados: ["herida"] }),
      T("rabia_descontrolada", "Rabia Descontrolada", "t1", { rc: 1 }, "instantaneo", {
        "★": true, sim: { ataqueExtra: 1, alQuedarExpuesto: true },
        condiciones: ["Al quedar expuesto"], estados: [],
      }),
      T("calcificacion", "Calcificación", "t2", { rc: 3 }, "instantaneo", {
        sim: { resistenciasExtra: 100, duracion: 1, auto: false },
        condiciones: ["Instantáneo", "3 RC"], estados: [],
      }),
      A("pisotón_sismico", "Pisotón Sísmico", "t2", { ap: 1, rc: 3 }, "contundente", 40, 60, 20, {
        area: true, derribo: true, condiciones: ["Área semicircular 3", "AP", "3 RC"],
      }),
      A("palmada_sonica", "Palmada Sónica", "t2", { ap: 1, rc: 3 }, "psiquico", 50, 30, 20, {
        area: true, aturd: 1, condiciones: ["Área cono 4", "AP o AS o reacción", "3 RC"],
      }),
      A("golpe_brutal", "Golpe Brutal", "t3", { ap: 1, rc: 3 }, "contundente", 60, 90, 80, {
        potencias: { 4: "verdadero si expuesto", 5: "Herida 3", 6: "mata si <200 PS tras golpe" },
        condiciones: ["AP", "3-6 RC"],
      }),
      B("ultimatum", "Ultimátum", "t3", { ap: 1, as: 1, rc: 6 }, {
        curaAG: "full", inmunidad: true, soloContundenteElectricoPsiquico: true,
      }, { condiciones: ["AP + AS", "6 RC"], estados: [] }),
    ],
    pasivas: [
      P("demoledor", "Demoledor", { danoPorCasilla: 30, exitosPorCasilla: 1, terrenoDificil: true }),
      P("imparable", "Imparable", { inmuneDerribo: true, inmuneAgarre: true, inmuneMovimientoForzado: true }, { cat: "t1" }),
      P("quebradizo", "Quebradizo", { refuerzoEntorno: 2 }, { cat: "t1" }),
      P("artesano_destruccion", "Artesano de la Destrucción", { armaEntorno: true }, { "★": true, cat: "t1" }),
      P("ricochet", "Ricochet", { reboteSinDano: true }, { cat: "t2" }),
      P("ira_acumulada", "Ira Acumulada", { cargasMax: 6, agrPorCarga: 15 }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Cazador (Classes 0.14.md 405-514) ─────────────────────────────────
  KITS.cazador = {
    clase: "cazador", nombre: "Cazador",
    fuente: "Classes 0.14.md 405-514",
    statsSheet: { ps: 200, rs: 120, ag: 140, rc: null },
    habilidades: [
      T("fijar_objetivo", "Fijar Objetivo", "nativa", { rc: 1 }, "instantaneo", {
        sim: { ignoraDistancia: true, ignoraDesventaja: true, ignoraEscudo: true, auto: false },
        condiciones: ["Instantáneo previo a un ataque", "1 RC"], estados: [],
      }),
      B("vision_remota", "Visión Remota", "t1", { as: 1, rc: 1 }, {
        visionRemota: true, unSoloConstructo: true,
      }, { condiciones: ["1 AS", "1 RC"], estados: [] }),
      B("trampa_improvisada", "Trampa Improvisada", "t2", C(3), {
        trampa: true, inmoviliza: true, critAsegurado: true, area: 1,
      }, { condiciones: ["Rango CON", "AP o AS", "3 RC"], estados: [] }),
      B("ataque_penetrante", "Ataque Penetrante", "t2", { rc: 3 }, {
        perfora: true, ignoraResistenciasSiMarca: true, alcanceExtra: 1,
      }, { condiciones: ["Supeditado a un ataque", "3 RC"], estados: ["marca"] }),
      T("fuego_apoyo", "Fuego de Apoyo", "t2", { rc: 3 }, "instantaneo", {
        sim: { desventajaDefensor: 3, refuerzoEstado: 3, auto: false },
        condiciones: ["AS o reacción a un ataque aliado", "3 RC"], estados: [],
      }),
      B("impacto_decisivo", "Impacto Decisivo", "t3", { rc: 6 }, {
        critPorMarca: 20, aplicaMarca: 1, critExtra: true,
      }, { condiciones: ["Supeditado a un ataque", "6 RC"], estados: ["marca"] }),
      A("infierno_balistico", "Infierno Balístico", "t3", { rc: 6 }, "perforante", 50, 30, 20, {
        ee: EE("marca", 3), rebotes: true,
        condiciones: ["Supeditado a un ataque", "6 RC"],
        nota: "El doc no da perfil de daño para el ataque base; 50/30/20 es perfil proxy declarado.",
      }),
    ],
    pasivas: [
      P("precision_sobrehumana", "Precisión Sobrehumana", { critUmbralMenos: 1 }),
      P("maestro_dagas", "Maestro de Dagas", { alcanceCAC: 1, movimientoSinOportunidad: 1 }, { cat: "t1" }),
      P("arsenal_andante", "Arsenal Andante", { ventajaArmaDistinta: 1 }, { cat: "t1" }),
      P("marca_cazador", "Marca del Cazador", { critAplicaEE: "marca" }, { cat: "t1" }),
      P("reflejos_cazador", "Reflejos de Cazador", { ataqueOportunidad: true }, { "★": true, cat: "t1" }),
      P("refuerzo_balistico", "Refuerzo Balístico", { refuerzoCargado: 2, cargaDistancia: true }, { "★": true, cat: "t1" }),
      P("refuerzo_tirador", "Refuerzo de Tirador", { refuerzoCritico: 2 }, { cat: "t2" }),
      P("flanco_debil", "Flanco Débil", { flancoCritico: true }, { "★": true, cat: "t2" }),
      P("ojo_rapaz", "Ojo de Rapaz", { dobleCritico: true }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Cronomante (Classes 0.14.md 515-661) ──────────────────────────────
  KITS.cronomante = {
    clase: "cronomante", nombre: "Cronomante",
    fuente: "Classes 0.14.md 515-661",
    statsSheet: { ps: 100, rs: 40, ag: 140, rc: 10 },
    habilidades: [
      T("bucle_epoca", "Bucle de Época", "nativa", { rc: 1 }, "instantaneo", {
        sim: { repiteAccion: true, conservaTirada: true, auto: false },
        condiciones: ["AS o reacción", "1 RC"], estados: [],
      }),
      A("oxidacion", "Oxidación", "nativa", C(1), "arcano", 40, 15, 20, {
        ee: EE("paralisis", 2), estados: ["paralisis"],
        condiciones: ["Rango VOL", "+ reduce iniciativa si es superior"],
      }),
      B("aceleracion", "Aceleración", "t1", { ap: 1, rc: 1 }, {
        accionSecundaria: true, movimientoDoble: true,
      }, { condiciones: ["AP", "1 RC"], estados: [] }),
      B("en_punto", "En Punto", "t1", C(1), {
        iniciativa: 2, curaPorIniciativa: 10,
      }, { condiciones: ["Rango VOL", "1 RC"], estados: [] }),
      A("crescendo", "Crescendo", "t1", { ap: 1, rc: 1 }, "arcano", 40, 0, 0, {
        ee: EE("paralisis", 2), escalaRonda: { dano: 20, paralisis: 1 },
        condiciones: ["Ronda de combate"], estados: ["paralisis"],
      }),
      B("ajuste_agujas", "Ajuste de Agujas", "t1", { as: 1, rc: 1 }, {
        initEnemigo: -1, sacrificaIniciativa: true,
      }, { condiciones: ["AS", "1 RC"], estados: [] }),
      B("fundicion_temporal", "Fundición Temporal", "t1", { rc: 1 }, {
        accionExtraRC: { ap: 3, as: 1, reaccion: 1 },
      }, { "★": true, condiciones: ["En su turno"], estados: [] }),
      T("prorroga", "Prórroga", "t2", { rc: 3 }, "instantaneo", {
        sim: { extiendeEE: 1, auto: false },
        condiciones: ["Reacción", "3 RC"], estados: [],
      }),
      B("reverberacion", "Reverberación", "t2", C(3), {
        guardaAccion: true, unaAccion: true,
      }, { condiciones: ["AS o reacción", "3 RC"], estados: [] }),
      A("reloj_bolsillo", "Reloj de Bolsillo", "t2", { ap: 1, rc: 3 }, "arcano", 90, 0, 0, {
        ee: EE("paralisis", 4), retrasado: true, noDestruible: true,
        condiciones: ["1-2 AP", "3 RC"], estados: ["paralisis"],
      }),
      B("anacronismo", "Anacronismo", "t2", { rc: 3 }, {
        bonoPorIniciativa: { bas: 10, agr: 15 }, maxIniciativa: 3,
      }, { condiciones: ["Supeditado a un ataque", "3 RC"], estados: [] }),
      T("pausa", "Pausa", "t2", { rc: 3 }, "instantaneo", {
        "★": true, sim: { atrapado: true, auto: false },
        condiciones: ["Al aplicar parálisis o AS", "3 RC"], estados: ["paralisis"],
      }),
      B("solsticio", "Solsticio", "t3", { as: 1, rc: 6 }, {
        divideIniciativa: true, turnoExtra: true, requiereMayorIniciativa: true,
      }, { condiciones: ["AS", "6 RC"], estados: [] }),
      B("equinoccio", "Equinoccio", "t3", { ap: 1, as: 1, rc: 6 }, {
        anulaTurno: true, requiereParalisis: true,
      }, { condiciones: ["AP + AS", "6 RC"], estados: ["paralisis"] }),
    ],
    pasivas: [
      P("estasis", "Estasis", { initReduccionDobleVsParalisis: true }, { cat: "t1" }),
      P("fisura", "Fisura", { danoPorInitNegativa: 30 }, { "★": true, cat: "t1" }),
      P("tempo", "Tempo", { paralisisExtraPar: 2, danoBasicoPar: 20 }, { cat: "t2" }),
    ],
  };

  // ── Futurista (Classes 0.14.md 662-773) ───────────────────────────────
  KITS.futurista = {
    clase: "futurista", nombre: "Futurista",
    fuente: "Classes 0.14.md 662-773",
    statsSheet: { ps: 150, rs: 200, ag: 120, rc: 4 },
    habilidades: [
      B("piezas_armadura", "Piezas de Armadura", "nativa", { rc: 1 }, {
        piezas: true, cambioSinAccion: true, unaPieza: true,
      }, { condiciones: ["1 RC sin acción"], estados: [] }),
      A("repulsor", "Pieza: Repulsor", "nativa", C(1), "electrico", 40, 15, 20, {
        ee: EE("fractura", 1), extraFracturaSinEE: 2, rango: 1,
        condiciones: ["CAC/rango 1", "1 AP o AS", "1 RC"], estados: ["fractura"],
      }),
      A("canon_integrado", "Pieza: Cañón Integrado", "nativa", C(1), "perforante", 10, 75, 20, {
        refuerzoEstado: 2, siempreCompletoSiFractura: true, rango: 1,
        condiciones: ["CAC/rango 1", "1 AP o AS", "1 RC"],
      }),
      A("torreta_hombro", "Pieza: Torreta de Hombro", "t1", C(1), "electrico", 20, 45, 20, {
        rango: 2, automatica: true, tercerBrazo: true,
        condiciones: ["Al inicio del turno", "1 RC"],
      }),
      A("minas_proximidad", "Pieza: Minas de Proximidad", "t1", { ap: 1, rc: 1 }, "perforante", 60, 0, 0, {
        area: true, ee: EE("marca", 2), retrasada: true,
        condiciones: ["1 AP", "1 RC"], estados: ["marca"],
      }),
      B("telemetria_avanzada", "Telemetría Avanzada", "t1", C(1), {
        refuerzoEstado: 2, mentePorTecnica: true,
      }, { "★": true, condiciones: ["Supeditado a una acción", "1 RC"], estados: [] }),
      A("andanada", "Pieza: Andanada", "t2", { ap: 1, rc: 3 }, "fuego", 30, 60, 20, {
        disparos: 3, area: true, rango: 6,
        condiciones: ["3 proyectiles", "1 AP", "3 RC"],
      }),
      A("rayo_pectoral", "Pieza: Rayo Pectoral", "t2", C(3), "fuego", 60, 60, 20, {
        ee: EE("fractura", 3), bonoAgrSiFractura: 30, rango: 1,
        condiciones: ["CAC/rango 1", "1 AP o AS", "3 RC"], estados: ["fractura"],
      }),
      A("marca_orbital", "Pieza: Marca Orbital", "t2", C(3), "electrico", 60, 90, 20, {
        ee: EE("fractura", 6), area: true, retrasada: true, bonoAgrSiFractura: 30,
        condiciones: ["Área circular 4 remota", "3 RC"], estados: ["fractura"],
      }),
      A("despliegue_auxiliar", "Pieza: Despliegue Auxiliar", "t2", { ap: 1, rc: 3 }, "perforante", 30, 60, 20, {
        dron: true, refuerzoEstado: 2, condiciones: ["1 AP", "3 RC"],
      }),
      B("implosion", "Pieza: Implosión", "t2", { ap: 1, rc: 3 }, {
        danoVerdadero: 120, requiereFractura: true, consumeFractura: true,
      }, { condiciones: ["Objetivo con Fractura", "1 AP", "3 RC"], estados: ["fractura"] }),
      A("crisalida", "Pieza: Crisálida", "t2", C(3), "perforante", 60, 90, 20, {
        area: true, fracturaPropia: 6, limpiaEEPropios: true,
        condiciones: ["Área circular 3", "3 RC"], estados: ["fractura"],
      }),
      B("postura_emplazada", "Pieza: Postura Emplazada", "t2", { rc: 3 }, {
        recuperaAG: 3, contraatacaTodo: true, inmovil: true,
      }, { condiciones: ["En su turno sin acción", "3 RC"], estados: [] }),
      B("deus_ex_machina", "Deus Ex Machina", "t3", { as: 1, rc: 6 }, {
        ranurasExtra: 3, danoRecibidoDoble: true,
      }, { condiciones: ["1 AS", "6 RC"], estados: [] }),
      B("matriz_ejecucion", "Matriz de Ejecución", "t3", { rc: 6 }, {
        duplicaPiezas: true, destruyePiezas: true,
      }, { condiciones: ["En su turno sin acción", "6 RC"], estados: [] }),
    ],
    pasivas: [
      P("armadura_dermica", "Armadura Dérmica", { vuelo: true, resistenciasExtra: 20, movimientoExtra: 2 }),
      P("adaptacion_refinada", "Adaptación Refinada", { ranuraExtra: 1, cambioGratis: true }, { cat: "t1" }),
      P("polimeros_aeroespaciales", "Polímeros Aeroespaciales", { resistenciasExtra: 10, movimientoExtra: 6 }, { cat: "t1" }),
      P("termodinamica_aplicada", "Termodinámica Aplicada", { bonoDano: { bas: 20, agr: 30 }, costeAtaqueRC: 1 }, { "★": true, cat: "t1" }),
      P("adaptacion_absoluta", "Adaptación Absoluta", { ranuraExtra: 1, cambiosTriples: true }, { cat: "t2" }),
      P("prototipo_inestable", "Prototipo Inestable", { ranuraExtra: 1, piezasAleatorias: true }, { "★": true, cat: "t2" }),
      P("defensas_adaptativas", "Defensas Adaptativas", { inmunidadInicial: 1, resistenciasReconfigurables: 40 }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Chamán (Classes 0.14.md 776-900) ──────────────────────────────────
  KITS.chaman = {
    clase: "chaman", nombre: "Chamán",
    fuente: "Classes 0.14.md 776-900",
    statsSheet: { ps: 150, rs: 80, ag: 130, rc: 4 },
    habilidades: [
      B("familiar_espiritual", "Familiar Espiritual", "nativa", { ap: 1, rc: 1 }, {
        familiar: true, inmunidades: "CAR", sinTurno: true, regeneraInmunidades: 3,
      }, { condiciones: ["1 AP", "1 RC"], estados: [] }),
      A("ataque_familiar", "Ataque de Familiar", "nativa", C(1), "arcano", 40, 45, 40, {
        familiar: true, condiciones: ["CAC del Familiar", "1 AP o AS", "1 RC"],
      }),
      B("mutilacion_alma", "Mutilación del Alma", "t1", C(1), {
        buff: "imbuidoGenerico", danoExtra: 0, tipoDano: "arcano", ee: EE("fractura", 1),
        extraFracturaSiMovimiento: 2,
      }, { condiciones: ["CAC del Familiar", "1 RC"], estados: ["fractura"] }),
      B("apoptosis", "Apoptosis", "t1", C(1), {
        ventajasPorExito: true, desventajasPorExito: true,
      }, { condiciones: ["CAC del Familiar", "1 RC"], estados: [] }),
      B("aullido", "Aullido", "t1", C(1), {
        provoca: true, area: 2, restauraInmunidadConAP: true,
      }, { condiciones: ["Área circular 2 del Familiar", "1 RC"], estados: [] }),
      A("aullido_profano", "Aullido Profano", "t2", C(3), "arcano", 50, 15, 20, {
        area: true, ee: EE("fractura", 3), bonoBasicoSiAliadoEnArea: 40,
        condiciones: ["Semicircular 2 desde el Familiar", "3 RC"], estados: ["fractura"],
      }),
      B("caverna", "Caverna", "t2", { ap: 1, rc: 3 }, {
        cupula: true, inmovilFamiliar: true, regeneraInmunidad: 1,
      }, { "★": true, condiciones: ["AP", "3 RC"], estados: [] }),
      B("camada", "Camada", "t2", { ap: 1, rc: 3 }, {
        familiarExtra: 1, inmunidadesCompartidas: true,
      }, { "★": true, condiciones: ["AP", "3 RC"], estados: [] }),
      B("fusion_espiritual", "Fusión Espiritual", "t3", { rc: 6 }, {
        fusion: true, costeMenos1: true, mitadDanoPorInmunidad: true,
      }, { condiciones: ["En su turno sin acción", "6 RC"], estados: [] }),
      B("gran_espiritu", "Gran Espíritu", "t3", { ap: 1, rc: 6 }, {
        familiarGrande: true, bonoDano: { bas: 20, agr: 30 }, proficiencia: true,
        recuperaInmunidades: true,
      }, { condiciones: ["AP", "6 RC"], estados: [] }),
    ],
    pasivas: [
      P("tandem", "Tándem", { tandem: true, costeExtra: 1 }),
      P("extension_espiritual", "Extensión Espiritual", { alcanceCAC: 1, areaExtra: 1 }, { cat: "t1" }),
      P("transfusion_animica", "Transfusión Anímica", { curaPorDanoBasico: true }, { "★": true, cat: "t1" }),
      P("sinergia", "Sinergia", { tandemGratis: 1, movimientoGratis: 1 }, { "★": true, cat: "t1" }),
      P("pneuma", "Pneuma", { ataqueOportunidadFamiliar: true, costeInmunidad: 1 }, { cat: "t2" }),
      P("elementalismo", "Elementalismo", { tipoDanoVariable: true }, { cat: "t2" }),
      P("transposicion", "Transposición", { intercambioPosicion: true }, { cat: "t2" }),
      P("apoyo_efectivo", "Apoyo Efectivo", { refuerzoEstadoEnArea: 1 }, { cat: "t2" }),
    ],
  };

  // ── Segador (Classes 0.14.md 902-1028) ────────────────────────────────
  KITS.segador = {
    clase: "segador", nombre: "Segador",
    fuente: "Classes 0.14.md 902-1028",
    statsSheet: { ps: 150, rs: 40, ag: 120, rc: 6 },
    habilidades: [
      B("sembrado", "Sembrado", "nativa", C(1), {
        semillas: 3, maxSemillas: "AGI", almasBrotadas: true, terror: 1,
        danoQuimico: 40, cosecha: true,
      }, { condiciones: ["Rango AGI", "AP o AS", "1 RC"], estados: ["terror"] }),
      B("forma_eterea", "Forma Etérea", "t1", { rc: 1 }, {
        intangible: true, ignoraTerreno: true, inmuneOportunidad: true,
        danoPorCriatura: 30, maxRC: 3, movimientoExtra: 1,
      }, { condiciones: ["Supeditado a un movimiento", "1-3 RC"], estados: [] }),
      B("filo_mortuorio", "Filo Mortuorio", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 40, tipoDano: "quimico", alcanceExtra: 1,
      }, { condiciones: ["Imbuido", "1 RC"], estados: [] }),
      T("empacadora", "Empacadora", "t1", { rc: 1 }, "instantaneo", {
        sim: { balaHenar: true, alSegar: true, auto: false },
        condiciones: ["Instantáneo al segar un Alma Brotada", "1 RC"], estados: [],
      }),
      B("vendaval", "Vendaval", "t1", { ap: 1, rc: 1 }, {
        mueveAlmas: 3, brotanAlmas: true, cosechaGratis: true,
      }, { "★": true, condiciones: ["AP", "1 RC"], estados: [] }),
      B("granjero_aura", "Granjero de Aura", "t2", C(3), {
        terror: 3, area: 3, intimida: true,
      }, { condiciones: ["Área circular 3", "AP o AS", "3 RC"], estados: ["terror"] }),
      B("cosecha_movimiento", "Cosecha en Movimiento", "t2", { rc: 3 }, {
        alcanceZonal: 4, movimiento: 4,
      }, { condiciones: ["Supeditado a un ataque zonal", "3 RC"], estados: [] }),
      T("renovacion_animica", "Renovación Anímica", "t2", { rc: 3 }, "instantaneo", {
        sim: { recuperaAG: 3, curaPS: 5, auto: false },
        condiciones: ["Instantáneo tras segar un Alma Brotada", "3 RC"], estados: [],
      }),
      A("aqueronte", "Aqueronte", "t2", { rc: 3 }, "quimico", 10, 60, 20, {
        area: true, ee: EE("terror", 1), bonoBasicoPorAlma: 20,
        condiciones: ["Movimiento de trayectoria cerrada", "3 RC"], estados: ["terror"],
      }),
      T("nigromancia", "Nigromancia", "t2", { rc: 3 }, "instantaneo", {
        "★": true, sim: { reanima: true, auto: false },
        condiciones: ["AS o reacción", "3 RC"], estados: [],
      }),
      B("transmigracion_alma", "Transmigración del Alma", "t3", { ap: 1, rc: 6 }, {
        almaCopia: true, sinResistencias: true, danoAlCuerpo: true,
      }, { condiciones: ["AP", "6 RC"], estados: [] }),
      A("dia_juicio", "Día del Juicio", "t3", { ap: 1, as: 1, rc: 6 }, "quimico", 50, 0, 0, {
        area: true, espectros: true, ee: EE("terror", 1),
        condiciones: ["AP + AS", "6 RC"], estados: ["terror"],
      }),
    ],
    pasivas: [
      P("corte_segador", "Corte del Segador", { zonal: true, casillasAP: 4, casillasAS: 2, casillasCombo: 7 }),
      P("hambre_espectral", "Hambre Espectral", { curaPorTerror: 10 }, { cat: "t1" }),
      P("almud", "Almud", { almasAlMorir: true }, { cat: "t1" }),
      P("cosecha_circular", "Cosecha Circular", { repiteCasillas: true, agrExtra: 2, critExtra: 4 }, { "★": true, cat: "t1" }),
      P("necropolis", "Necrópolis", { sobreviveConAlmas: 3, requiereArea: 3 }, { cat: "t2" }),
      P("psicopompo", "Psicopompo", { quimicoVerdaderoVsTerror: true, debilidad: 1 }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Custodio (Classes 0.14.md 1030-1102) ──────────────────────────────
  KITS.custodio = {
    clase: "custodio", nombre: "Custodio",
    fuente: "Classes 0.14.md 1030-1102",
    statsSheet: { ps: 150, rs: 80, ag: 150, rc: 4 },
    habilidades: [
      B("posturas_combate", "Posturas de Combate", "nativa", { as: 1 }, {
        postura: true, defensiva: { rcVanguardia: true, cansancioPorHito: 1 },
        ofensiva: { rcDuelista: true, extraAA: 2, costeAPmenos: 20 },
      }, { condiciones: ["1 AS", "0 RC"], estados: [] }),
      A("espada_transmutada", "Espada Transmutada", "nativa", C(1), "fuego", 50, 30, 20, {
        sim: { tipoDano: "fuego", desviaProyectiles: true, reenviaProyectil: true },
        condiciones: ["1 AP o AS", "1 RC"], estados: [],
        nota: "El doc no da perfil de daño; 50/30/20 es perfil proxy para el ataque con el arma transmutada.",
      }),
      T("desvio_calculado", "Desvío Calculado", "t1", { rc: 1 }, "instantaneo", {
        sim: { proficienciaPorRC: 1, maxRC: 3, auto: false },
        condiciones: ["Tras un desvío", "1-3 RC"], estados: [],
      }),
      B("ultimo_aliento", "Último Aliento", "t2", { as: 1, rc: 3 }, {
        recuperaAG: 6, dividePS: true, cambiaPostura: true,
      }, { condiciones: ["AS", "3 RC"], estados: [] }),
      B("ritual_espadachin", "Ritual de Espadachín", "t2", { rc: 3 }, {
        dobleToque: true, ASdoble: true, APextraAS: true,
      }, { condiciones: ["En su turno sin acción", "3 RC"], estados: [] }),
      B("combinacion_imparable", "Combinación Imparable", "t2", { rc: 3 }, {
        dobleGolpe: true, duracionCiclo: true,
      }, { condiciones: ["En su turno sin acción", "3 RC"], estados: [] }),
    ],
    pasivas: [
      P("guardia_total", "Guardia Total", { defensa360: true, oportunidad360: true }, { "★": true, cat: "t1" }),
      P("perfeccionismo", "Perfeccionismo", { bonoRCBloqueo: 1, maxBono: 6 }, { cat: "t2" }),
    ],
  };

  // ── Tejedor (Classes 0.14.md 1105-1208) ───────────────────────────────
  KITS.tejedor = {
    clase: "tejedor", nombre: "Tejedor",
    fuente: "Classes 0.14.md 1105-1208",
    statsSheet: { ps: 150, rs: 120, ag: 140, rc: 4 },
    habilidades: [
      B("movimiento_aracnido", "Movimiento Arácnido", "nativa", C(1), {
        ignoraTerreno: true, inmuneOportunidad: true, esquivaFUE: true, bonoFUE: true,
      }, { condiciones: ["1 AP, AS o reacción", "1 RC"], estados: [] }),
      B("hilos", "Hilos", "nativa", C(1), {
        agarreRango: 6, arrojaObjetos: true,
      }, { condiciones: ["Rango 6", "1 RC"], estados: [] }),
      A("proyectil_pegajoso", "Proyectil Pegajoso", "t1", C(1), "quimico", 40, 15, 20, {
        ee: EE("paralisis", 2), rango: 6, condiciones: ["Rango 6", "1 RC"],
        estados: ["paralisis"],
      }),
      T("telarana_instintiva", "Telaraña Instintiva", "t1", { rc: 1 }, "esquivar_cac", {
        dano: { tipo: "quimico", plano: 0 }, aplicaEE: "paralisis",
        ee: EE("paralisis", 1), empuje: 1,
        condiciones: ["Tras un esquive exitoso", "1 RC"], estados: ["paralisis"],
      }),
      B("telarana", "Telaraña", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 40, tipoDano: "quimico", alcanceExtra: 1,
      }, { condiciones: ["Imbuido", "1 RC"], estados: [] }),
      A("telarana_masiva_proyectil", "Telaraña Masiva (Proyectil)", "t2", C(3), "contundente", 60, 30, 20, {
        empuje: 7, rango: 6, condiciones: ["Rango 6", "3 RC"],
      }),
      B("telarana_masiva_area", "Telaraña Masiva (Área)", "t2", { ap: 1, rc: 3 }, {
        area: 3, terrenoDificil: true, paralisisPorCasilla: 1, inmoviliza: true,
      }, { condiciones: ["Área circular 3", "AP", "3 RC"], estados: ["paralisis"] }),
      T("enredo_telarana", "Enredo de Telaraña", "t2", { rc: 3 }, "instantaneo", {
        "★": true, sim: { prisionFuerza: 3, critAsegurado: true, auto: false },
        condiciones: ["Al aplicar parálisis", "3 RC"], estados: ["paralisis"],
      }),
      A("trampa_tarantula", "Trampa de Tarántula", "t3", { ap: 1, as: 1, rc: 6 }, "contundente", 40, 60, 20, {
        area: 6, arrastre: true, ee: EE("paralisis", 2), danoPorCasilla: 10,
        condiciones: ["Área circular 6", "AP + AS", "6 RC"], estados: ["paralisis"],
        nota: "Daño de arrastre (10/casilla +30 por colisión) resumido en perfil proxy 40/60/20.",
      }),
    ],
    pasivas: [
      P("stuck_to_the_wall", "Stuck to the Wall", { paralisisPorPared: 1 }, { cat: "t1" }),
      P("sentido_aracnido", "Sentido Arácnido", { contraataqueDistancia: true }, { cat: "t2" }),
      P("nodos_aracnidos", "Nodos Arácnidos", { lanzaDesdeParalizados: true }, { cat: "t2" }),
    ],
  };

  // ── Psiónico (Classes 0.14.md 1212-1329) ──────────────────────────────
  KITS.psionico = {
    clase: "psionico", nombre: "Psiónico",
    fuente: "Classes 0.14.md 1212-1329",
    statsSheet: { ps: 100, rs: 80, ag: 120, rc: 6 },
    habilidades: [
      B("potenciacion_mental", "Potenciación Mental", "nativa", C(1), {
        ventajasPorExito: true, proficienciaCada2: true,
      }, { condiciones: ["Rango MEN", "1 RC"], estados: [] }),
      T("interferencia_neural", "Interferencia Neural", "nativa", { rc: 1 }, "instantaneo", {
        sim: { desvio: true, danoPsiquicoPorExito: 20, rabia: 1, auto: false },
        condiciones: ["AP o AS o reacción", "1 RC"], estados: ["rabia"],
      }),
      A("descarga_psiquica", "Descarga Psíquica", "t1", C(1), "psiquico", 40, 20, 20, {
        ee: EE("rabia", 1), condiciones: ["Proxy de ataque psíquico", "1 RC"],
        estados: ["rabia"],
        nota: "El doc no declara un ataque directo; se usa este perfil proxy para que la IA pueda atacar.",
      }),
      B("control_mental", "Control Mental", "t1", C(1), {
        rabia: true, rabiaPorExito: true,
      }, { condiciones: ["Rango MEN", "1 RC"], estados: ["rabia"] }),
      B("imbuido_psionico", "Imbuido Psiónico", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 50, tipoDano: "psiquico",
      }, { condiciones: ["AS, reacción o imbuido", "1 RC"], estados: [] }),
      T("gaslight_bueno", "Gaslight Bueno", "t1", { rc: 1 }, "instantaneo", {
        sim: { retrasaDano: true, ignoraInmunidades: true, auto: false },
        condiciones: ["AS o reacción", "1 RC"], estados: [],
      }),
      B("posesion_chill", "Posesión pero de Chill", "t1", C(1), {
        controlAliado: true, usaHabilidadesAliado: true,
      }, { condiciones: ["Rango MEN", "1 RC"], estados: [] }),
      B("posesion", "Posesión", "t2", C(3), {
        controlEnemigo: true, requiereMente: true, seRompeAlAtacar: true,
      }, { condiciones: ["Mente vs Voluntad", "1 o 3 RC"], estados: [] }),
      B("trance", "Trance", "t2", { ap: 1, rc: 3 }, {
        alcanceDoble: true, costeMenos1: true, critRecibido: true, mentePorTecnica: true,
      }, { condiciones: ["AP", "3 RC"], estados: [] }),
      T("gaslight_malo", "Gaslight Malo", "t2", { rc: 3 }, "instantaneo", {
        sim: { repiteMitadDano: true, danoCompletoSiRabia: true, auto: false },
        condiciones: ["AS o reacción", "3 RC"], estados: ["rabia"],
      }),
      B("pandemonium", "Pandemonium", "t3", { ap: 1, as: 1, rc: 6 }, {
        controlArea: true, area: 4, rabiaNoResiste: true,
      }, { condiciones: ["Área circular remota 4", "AP + AS", "6 RC"], estados: ["rabia"] }),
    ],
    pasivas: [
      P("mando_quebrados", "Mando de los Quebrados", { rabiaAtacaPropio: true }, { cat: "t1" }),
      P("exhalacion_psiquica", "Exhalación Psíquica", { redirigeRC: true }, { cat: "t1" }),
      P("catalizacion", "Catalización", { rcMaxPorRC: true, gana2Por1: true }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Titán (Classes 0.14.md 1335-1428) ─────────────────────────────────
  KITS.titan = {
    clase: "titan", nombre: "Titán",
    fuente: "Classes 0.14.md 1335-1428",
    statsSheet: { ps: 250, rs: 160, ag: 120, rc: 2 },
    habilidades: [
      B("gancho_catapulta", "Gancho Catapulta", "nativa", { rc: 1 }, {
        retroceso: true, bonoFUE: 2, maxRC: 3, multiplicaRetroceso: true,
      }, { condiciones: ["Supeditado a un ataque CAC", "1-3 RC"], estados: [] }),
      B("golpe_supersonico", "Golpe Supersónico", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 50, tipoDano: "contundente",
        aturdExtra: 1,
      }, { condiciones: ["Imbuido", "1 RC"], estados: ["aturdimiento"] }),
      B("estamina_ilimitada", "Estamina Ilimitada", "t1", { rc: 1 }, {
        costeAAMitad: true,
      }, { condiciones: ["Al realizar una Acción Adicional", "1 RC"], estados: [] }),
      A("rayos_binoculares", "Rayos Binoculares", "t1", C(1), "fuego", 60, 15, 20, {
        siempreBasico: true, condiciones: ["AP o AS", "1 RC"],
      }),
      B("presencia_imponente", "Presencia Imponente", "t2", { rc: 3 }, {
        taunt: 3, rabia: 1, area: 3,
      }, { condiciones: ["Área 3", "3 RC"], estados: ["rabia"] }),
      B("reembolso", "Reembolso", "t2", { rc: 3 }, {
        consumeEE: true, danoPorCarga: 10, tipoDano: "fisico",
      }, { condiciones: ["Supeditado a un ataque", "3 RC"], estados: [] }),
      A("rafaga_gelida", "Ráfaga Gélida", "t2", { rc: 3 }, "hielo", 50, 0, 0, {
        ee: EE("paralisis", 1), movimiento: true, noOportunidad: true, unaVezPorEnemigo: true,
        condiciones: ["Acción de movimiento", "3 RC"], estados: ["paralisis"],
      }),
      B("fuerza_imparable", "Fuerza Imparable", "t3", { rc: 6 }, {
        danoMaximo: true, accionExtra: true, defensaFallidaAnula: true,
      }, { condiciones: ["En su turno sin acción", "6 RC"], estados: [] }),
    ],
    pasivas: [
      P("levitacion", "Levitación", { vuelo: true, movimientoPorCarga: 2 }),
      P("danza_devastadora", "Danza Devastadora", { aturdPorColision: 1 }, { cat: "t1" }),
      P("cadena_golpes", "Cadena de Golpes", { empuje: 1, mantieneCAC: true }, { cat: "t1" }),
      P("gran_impacto", "Gran Impacto", { ventajaPorCasilla: 1, retrocesoPorCasilla: 1, danoPorCasilla: 10, maxCasillas: 6 }, { "★": true, cat: "t2" }),
      P("postura_gloriosa", "Postura Gloriosa", { resistenciasExtra: 30, sinReaccion: true }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Aberrante (Classes 0.14.md 1430-1562) ─────────────────────────────
  KITS.aberrante = {
    clase: "aberrante", nombre: "Aberrante",
    fuente: "Classes 0.14.md 1430-1562",
    statsSheet: { ps: 350, rs: 120, ag: 100, rc: 4 },
    habilidades: [
      B("pozo_aberrante", "Pozo Aberrante", "nativa", { as: 1, rc: 1 }, {
        pozo: 2, absorbeEEAliados: true, removable: true,
      }, { condiciones: ["AS", "1 RC"], estados: [] }),
      B("depredacion", "Depredación", "t1", { ap: 1, rc: 1 }, {
        curaPorExito: 10, curaAP: 40, reaccionAlMatar: true,
      }, { condiciones: ["AP", "1 RC"], estados: [] }),
      B("garras_terribles", "Garras Terribles", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 30, tipoDano: "quimico",
        refuerzoEstado: 3,
      }, { condiciones: ["Imbuido", "1 RC"], estados: [] }),
      B("garras_extensibles", "Garras Extensibles", "t1", { rc: 1 }, {
        alcanceExtra: 2, deslizo: 5, oportunidad: true,
      }, { condiciones: ["Supeditado a un ataque", "1 RC"], estados: [] }),
      B("pozo_protector", "Pozo Protector", "t1", { as: 1, rc: 1 }, {
        penalizaAtaquesAliados: true, proficienciaContraAberrante: true,
      }, { condiciones: ["AS", "1 RC"], estados: [] }),
      B("pozo_afligidor", "Pozo Afligidor", "t1", { ap: 1, rc: 1 }, {
        aplicaEE: ["paralisis", "terror", "cansancio"], auto: false,
      }, { condiciones: ["AP", "1 RC", "Otra criatura en el pozo"],
        estados: ["paralisis", "terror", "cansancio"] }),
      A("pozo_quimico", "Pozo Químico", "t2", C(3), "quimico", 40, 30, 20, {
        area: true, refuerzoEstado: 1, conviertePozo: true,
        condiciones: ["Área circular 3", "3 RC"],
      }),
      A("gran_vortice", "Gran Vórtice", "t2", C(3), "quimico", 20, 60, 20, {
        area: true, arrastre: 3, conviertePozo: true,
        condiciones: ["Área circular 3", "3 RC"],
      }),
      T("cuerpo_fluido", "Cuerpo Fluido", "t2", { rc: 1 }, "instantaneo", {
        sim: { proficienciaPorRC: 1, maxRC: 3, curaPorExceso: 30, auto: false },
        condiciones: ["Tras un esquive", "1-3 RC"], estados: [],
      }),
      B("tsunami", "Tsunami", "t3", { ap: 1, rc: 6 }, {
        pozoGlobal: true, inmuneEE: true, curaPor6Cargas: 60,
        bonoDano: { bas: 10, agr: 30 },
      }, { condiciones: ["AP", "6 RC"], estados: [] }),
      B("calamidad", "Calamidad", "t3", { ap: 1, as: 1, rc: 6 }, {
        psExtra: 300, agExtra: 50, recuperaAG: 3, ataquePaso: 30, activaAlMorir: true,
      }, { condiciones: ["AP + AS", "6 RC"], estados: [] }),
    ],
    pasivas: [
      P("tentaculos", "Tentáculos", { desarmadoQuimico: true, CONPorFUE: true, alcanceExtra: 2 }),
      P("pozo_manos", "Pozo de Manos", { atacaDesdePozo: true }, { "★": true, cat: "t1" }),
      P("contagio", "Contagio", { aplicaEEAlDanar: true }, { "★": true, cat: "t1" }),
      P("rastro_aterrador", "Rastro Aterrador", { pozoAlMoverse: true }, { cat: "t2" }),
      P("inmersion", "Inmersión", { teletransportePozo: true }, { "★": true, cat: "t2" }),
      P("forma_monstruosa", "Forma Monstruosa", { casillasExtra: 3, alcanceExtra: 1 }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Velocista (Classes 0.14.md 1568-1678) ─────────────────────────────
  KITS.velocista = {
    clase: "velocista", nombre: "Velocista",
    fuente: "Classes 0.14.md 1568-1678",
    statsSheet: { ps: 200, rs: 60, ag: 150, rc: 2 },
    habilidades: [
      B("combinacion_luminica", "Combinación Lumínica", "nativa", { rc: 1 }, {
        combo: true, variantes: ["exhalacion", "certeza", "redoble", "impulso"],
        reiniciaCiclo: true,
      }, { condiciones: ["Supeditado a un ataque + condición", "1 RC"], estados: [] }),
      A("gancho", "Gancho", "t1", { rc: 1 }, "contundente", 20, 15, 20, {
        ee: EE("herida", 1), combo: { golpe4: "crítico asegurado +20 crítico", golpe6: "derribo +15 agravado" },
        condiciones: ["4º/6º golpe", "1 RC"], estados: ["herida"],
        nota: "Perfil proxy de golpe de combo; el doc solo declara los bonus por golpe.",
      }),
      B("flujo", "Flujo", "t1", { rc: 1 }, {
        combo: true, costeAS0: true, costeAPMin: 20, golpes: [2, 4, 5],
      }, { condiciones: ["2º/4º/5º golpe", "1 RC"], estados: [] }),
      B("patada_quebradora", "Patada Quebradora", "t1", { rc: 1 }, {
        combo: true, alcanceExtra: 1, ee: EE("herida", 1), bonoCrit: 20, refuerzoEstado: 2,
      }, { condiciones: ["2º/3º/5º golpe", "1 RC"], estados: ["herida"] }),
      T("esquive_perfecto", "Esquive Perfecto", "t1", { rc: 1 }, "instantaneo", {
        sim: { proficienciaPorRC: 1, maxRC: 3, auto: false },
        condiciones: ["Tras un esquive", "1-3 RC"], estados: [],
      }),
      B("aceleracion_velocista", "Aceleración", "t1", { rc: 1 }, {
        accionExtraMax: 1,
      }, { "★": true, condiciones: ["En su turno sin acción", "1 RC"], estados: [] }),
      B("tag", "Tag", "t2", { rc: 3 }, {
        combo: true, ataqueAliado: true, bonoAgr: 30, refuerzoEstado: 3, golpes: [2, 4, 6],
      }, { condiciones: ["2º/4º/6º golpe", "3 RC"], estados: [] }),
      B("cierre", "Cierre", "t2", { rc: 3 }, {
        combo: true, bonoBas: 30, bonoAgr: 45, ee: EE("herida", 2),
        bonoCrit: 80, reiniciaCombo: true, golpes: [6, 8],
      }, { "★": true, condiciones: ["6º/8º golpe", "3 RC"], estados: ["herida"] }),
      B("tiempo_botella", "Tiempo en una Botella", "t3", { as: 1, rc: 6 }, {
        turnoExtra: true, interrumpeTurno: true, unaPorCiclo: true,
      }, { condiciones: ["AS o reacción", "6 RC"], estados: [] }),
      B("finisher", "Finisher", "t3", { ap: 1, as: 1, rc: 6 }, {
        tresAtaques: true, sinDefensa: true, tiradaSecundaria: true,
      }, { condiciones: ["AP + AS", "6 RC"], estados: [] }),
    ],
    pasivas: [
      P("vibracion", "Vibración", { esquiveAAG: true, casillasPorExito: 1 }),
      P("hiperactividad", "Hiperactividad", { movimientoAAFueraDeLimite: true }, { "★": true, cat: "t1" }),
      P("elegancia", "Elegancia", { ventajasCombo: 1, maxVentajas: 6 }, { cat: "t2" }),
      P("juego_pies", "Juego de Pies", { comboPorMovimiento: 1 }, { cat: "t2" }),
      P("celeridad_imposible", "Celeridad Imposible", { basicoAunqueEsquive: false, proyectilesSinDesventaja: true }, { cat: "t2" }),
      P("combo_breaker", "C-C-C-COMBO BREAKER", { contraataqueCombo: true, costeAG: 40 }, { "★": true, cat: "t2" }),
    ],
  };

  // ── Kits proxy: clases del roster sin ficha en Classes 0.14.md ─────────
  // Se derivan de CLASES (arquetipo, firma, celestial y puntos) y se marcan
  // `proxy: true` para que ninguna tabla los presente como datos literales.

  // Fénix — Vanguardia, firma Rabia, celestial CON.
  KITS.fenix = {
    clase: "fenix", nombre: "Fénix", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.fenix (Vanguardia, Rabia, CON)",
    statsSheet: null,
    habilidades: [
      A("llama_fenix", "Llama del Fénix", "nativa", C(1), "fuego", 50, 20, 20, {
        ee: EE("rabia", 1), condiciones: ["Proxy sin ficha"], estados: ["rabia"],
      }),
      B("renacer", "Renacer", "nativa", { rc: 3 }, {
        buff: "curaPS", curaPct: 35, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("ala_ignea", "Ala Ígnea", "t1", C(1), "fuego", 40, 30, 20, {
        area: true, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      B("cenizas", "Cenizas", "t1", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("estallido_solar", "Estallido Solar", "t2", C(3), "fuego", 60, 30, 20, {
        area: true, ee: EE("rabia", 2), condiciones: ["Proxy sin ficha", "3 RC"], estados: ["rabia"],
      }),
      B("furia_fenix", "Furia del Fénix", "t2", { rc: 3 }, {
        buff: "bonoDano", bonoDano: 20, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("inmolacion", "Inmolación", "t3", { ap: 1, rc: 6 }, "fuego", 90, 60, 40, {
        area: true, condiciones: ["Proxy sin ficha", "6 RC"],
      }),
    ],
    pasivas: [
      P("plumaje_igneo", "Plumaje Ígneo", { resistenciasExtra: 10, fuegoInmune: true }),
    ],
  };

  // Arquitecto — Especialista, firma Cansancio, celestial MEN.
  KITS.arquitecto = {
    clase: "arquitecto", nombre: "Arquitecto", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.arquitecto (Especialista, Cansancio, MEN)",
    statsSheet: null,
    habilidades: [
      A("trampa_estructural", "Trampa Estructural", "nativa", C(1), "contundente", 40, 20, 20, {
        ee: EE("cansancio", 1), condiciones: ["Proxy sin ficha"], estados: ["cansancio"],
      }),
      B("plano_obra", "Plano de Obra", "nativa", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("muro_tactico", "Muro Táctico", "t1", C(1), "contundente", 30, 30, 20, {
        area: true, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      B("estructura_opresiva", "Estructura Opresiva", "t1", { rc: 1 }, {
        sim: { cansancio: 2 }, condiciones: ["Proxy sin ficha", "1 RC"], estados: ["cansancio"],
      }),
      A("colapso", "Colapso", "t2", C(3), "contundente", 60, 40, 20, {
        area: true, ee: EE("cansancio", 2), condiciones: ["Proxy sin ficha", "3 RC"],
        estados: ["cansancio"],
      }),
      B("reconfigurar", "Reconfigurar", "t2", { rc: 3 }, {
        buff: "ventajaDef", ventajaDef: 2, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("fortaleza", "Fortaleza", "t3", { ap: 1, rc: 6 }, "contundente", 80, 50, 30, {
        area: true, condiciones: ["Proxy sin ficha", "6 RC"],
      }),
    ],
    pasivas: [
      P("cimientos", "Cimientos", { resistenciasExtra: 10 }),
    ],
  };

  // Nocturno — Duelista, firma Terror, celestial AGI.
  KITS.nocturno = {
    clase: "nocturno", nombre: "Nocturno", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.nocturno (Duelista, Terror, AGI)",
    statsSheet: null,
    habilidades: [
      A("golpe_umbrío", "Golpe Umbrío", "nativa", C(1), "perforante", 50, 30, 20, {
        ee: EE("terror", 1), condiciones: ["Proxy sin ficha"], estados: ["terror"],
      }),
      B("manto_sombras", "Manto de Sombras", "nativa", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("cuchillo_nocturno", "Cuchillo Nocturno", "t1", C(1), "cortante", 40, 20, 40, {
        condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      B("acecho", "Acecho", "t1", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 30, tipoDano: "perforante",
        condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("danza_sombras", "Danza de Sombras", "t2", C(3), "cortante", 60, 40, 30, {
        ee: EE("terror", 2), condiciones: ["Proxy sin ficha", "3 RC"], estados: ["terror"],
      }),
      B("ejecucion", "Ejecución", "t2", { rc: 3 }, {
        buff: "bonoDano", bonoDano: 30, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("nocturnidad", "Nocturnidad", "t3", { ap: 1, rc: 6 }, "perforante", 90, 50, 40, {
        area: true, ee: EE("terror", 3), condiciones: ["Proxy sin ficha", "6 RC"], estados: ["terror"],
      }),
    ],
    pasivas: [
      P("piel_sombria", "Piel Sombría", { resistenciasExtra: 10 }),
    ],
  };

  // Lobo — Duelista, firma Herida, celestial CON.
  KITS.lobo = {
    clase: "lobo", nombre: "Lobo", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.lobo (Duelista, Herida, CON)",
    statsSheet: null,
    habilidades: [
      A("mordisco", "Mordisco", "nativa", C(1), "perforante", 50, 30, 20, {
        ee: EE("herida", 1), condiciones: ["Proxy sin ficha"], estados: ["herida"],
      }),
      B("manada", "Manada", "nativa", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("zarpazo", "Zarpazo", "t1", C(1), "cortante", 40, 30, 20, {
        condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      B("aullido_lobo", "Aullido", "t1", { rc: 1 }, {
        sim: { terror: 1 }, condiciones: ["Proxy sin ficha", "1 RC"], estados: ["terror"],
      }),
      A("desgarro", "Desgarro", "t2", C(3), "cortante", 60, 40, 20, {
        ee: EE("herida", 3), condiciones: ["Proxy sin ficha", "3 RC"], estados: ["herida"],
      }),
      B("furia_lobo", "Furia", "t2", { rc: 3 }, {
        buff: "bonoDano", bonoDano: 25, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("caceria", "Cacería", "t3", { ap: 1, rc: 6 }, "perforante", 90, 60, 40, {
        ee: EE("herida", 4), condiciones: ["Proxy sin ficha", "6 RC"], estados: ["herida"],
      }),
    ],
    pasivas: [
      P("olfato", "Olfato", { ventajaRastreo: 1 }),
    ],
  };

  // Múltiple — Duelista, firma Clones, celestial VOL.
  KITS.multiple = {
    clase: "multiple", nombre: "Múltiple", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.multiple (Duelista, Clones, VOL)",
    statsSheet: null,
    habilidades: [
      A("ataque_sincronizado", "Ataque Sincronizado", "nativa", C(1), "psiquico", 50, 30, 20, {
        condiciones: ["Proxy sin ficha"], estados: [],
      }),
      B("clon", "Clon", "nativa", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, clone: true, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("espejismo", "Espejismo", "t1", C(1), "psiquico", 40, 20, 20, {
        ee: EE("marca", 1), condiciones: ["Proxy sin ficha", "1 RC"], estados: ["marca"],
      }),
      B("sustitucion", "Sustitución", "t1", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 2, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("enjambre", "Enjambre", "t2", C(3), "psiquico", 60, 40, 20, {
        disparos: 3, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      B("copia", "Copia", "t2", { rc: 3 }, {
        buff: "bonoDano", bonoDano: 20, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("legion", "Legión", "t3", { ap: 1, rc: 6 }, "psiquico", 90, 60, 30, {
        area: true, condiciones: ["Proxy sin ficha", "6 RC"],
      }),
    ],
    pasivas: [
      P("identidades", "Identidades", { resistenciasExtra: 10 }),
    ],
  };

  // Forja — Vanguardia, firma Armas Mod., celestial MEN.
  KITS.forja = {
    clase: "forja", nombre: "Forja", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.forja (Vanguardia, Armas Mod., MEN)",
    statsSheet: null,
    habilidades: [
      A("martillo_forja", "Martillo de Forja", "nativa", C(1), "contundente", 60, 40, 20, {
        condiciones: ["Proxy sin ficha"], estados: [],
      }),
      B("fragua", "Fragua", "nativa", { rc: 1 }, {
        buff: "imbuidoGenerico", danoExtra: 20, tipoDano: "fuego",
        condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("temple", "Temple", "t1", C(1), "fuego", 50, 30, 20, {
        condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      B("escudo_forja", "Escudo de Forja", "t1", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("yunke", "Yunque", "t2", C(3), "contundente", 70, 50, 30, {
        area: true, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      B("reparar", "Reparar", "t2", { rc: 3 }, {
        buff: "curaPS", curaPct: 25, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("obra_maestra", "Obra Maestra", "t3", { ap: 1, rc: 6 }, "cortante", 90, 60, 40, {
        bonoDanoArma: { bas: 40, agr: 60 }, condiciones: ["Proxy sin ficha", "6 RC"],
      }),
    ],
    pasivas: [
      P("yunque_vivo", "Yunque Vivo", { resistenciasExtra: 20 }),
    ],
  };

  // Cósmico — Especialista, firma Debilidad, celestial VOL.
  KITS.cosmico = {
    clase: "cosmico", nombre: "Cósmico", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.cosmico (Especialista, Debilidad, VOL)",
    statsSheet: null,
    habilidades: [
      A("pulsar", "Púlsar", "nativa", C(1), "arcano", 50, 25, 20, {
        ee: EE("debilidad", 1), condiciones: ["Proxy sin ficha"], estados: ["debilidad"],
      }),
      B("gravedad", "Gravedad", "nativa", { rc: 1 }, {
        sim: { debilidad: 1 }, condiciones: ["Proxy sin ficha", "1 RC"], estados: ["debilidad"],
      }),
      A("atraccion", "Atracción", "t1", C(1), "arcano", 40, 30, 20, {
        arrastre: 2, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      B("eclipse", "Eclipse", "t1", { rc: 1 }, {
        sim: { debilidad: 2 }, condiciones: ["Proxy sin ficha", "1 RC"], estados: ["debilidad"],
      }),
      A("agujero_negro", "Agujero Negro", "t2", C(3), "arcano", 60, 40, 20, {
        area: true, arrastre: 3, ee: EE("debilidad", 2),
        condiciones: ["Proxy sin ficha", "3 RC"], estados: ["debilidad"],
      }),
      B("supernova", "Supernova", "t2", { rc: 3 }, {
        buff: "bonoDano", bonoDano: 25, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("colapso_estelar", "Colapso Estelar", "t3", { ap: 1, rc: 6 }, "arcano", 100, 60, 40, {
        area: true, ee: EE("debilidad", 3), condiciones: ["Proxy sin ficha", "6 RC"],
        estados: ["debilidad"],
      }),
    ],
    pasivas: [
      P("vacío", "Vacío", { resistenciasExtra: 10 }),
    ],
  };

  // Ilusionista — Especialista, firma Marca, celestial CAR.
  KITS.ilusionista = {
    clase: "ilusionista", nombre: "Ilusionista", proxy: true, sinFicha: true,
    fuente: "Proxy canónico: CLASES.ilusionista (Especialista, Marca, CAR)",
    statsSheet: null,
    habilidades: [
      A("destello", "Destello", "nativa", C(1), "psiquico", 40, 20, 20, {
        ee: EE("marca", 1), condiciones: ["Proxy sin ficha"], estados: ["marca"],
      }),
      B("espejismo_ilusorio", "Espejismo", "nativa", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 1, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("marca_ilusoria", "Marca Ilusoria", "t1", C(1), "psiquico", 40, 30, 20, {
        ee: EE("marca", 2), condiciones: ["Proxy sin ficha", "1 RC"], estados: ["marca"],
      }),
      B("doble_falso", "Doble Falso", "t1", { rc: 1 }, {
        buff: "ventajaDef", ventajaDef: 2, condiciones: ["Proxy sin ficha", "1 RC"],
      }),
      A("laberinto", "Laberinto", "t2", C(3), "psiquico", 60, 40, 20, {
        ee: EE("marca", 3), area: true, condiciones: ["Proxy sin ficha", "3 RC"],
        estados: ["marca"],
      }),
      B("distorsion", "Distorsión", "t2", { rc: 3 }, {
        buff: "bonoDano", bonoDano: 20, condiciones: ["Proxy sin ficha", "3 RC"],
      }),
      A("fantasmal", "Fantasmal", "t3", { ap: 1, rc: 6 }, "psiquico", 90, 50, 30, {
        ee: EE("marca", 4), area: true, condiciones: ["Proxy sin ficha", "6 RC"],
        estados: ["marca"],
      }),
    ],
    pasivas: [
      P("velo", "Velo", { resistenciasExtra: 10 }),
    ],
  };

  // ── Stats canónicos por puntos (docs/08) y parche de CLASES ───────────
  function statsRef(psPt, rsPt, agPt, rcPt) {
    if (typeof statsFromPts === "function") return statsFromPts(psPt, rsPt, agPt, rcPt);
    var ps = Math.floor(50 + 50 * psPt);
    var rs = Math.floor(30 * rsPt);
    var ag = Math.floor(90 + 10 * agPt);
    var rcMax = rcPt <= 2 ? 6 : rcPt <= 4 ? 9 : 12;
    return {
      ps: ps, rs: rs, ag: ag, rcMax: rcMax,
      rcAnima10: rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21,
      rcPasivo: Math.floor(rcPt / 2),
      extraPs: 2 * psPt + 2, extraAg: agPt + 2,
    };
  }

  if (typeof CLASES !== "undefined" && Array.isArray(CLASES)) {
    for (var ci = 0; ci < CLASES.length; ci++) {
      var clase = CLASES[ci];
      var kit = KITS[clase.id];
      if (!kit) continue;
      kit.pts = Object.assign({}, clase.pts);
      kit.statsCanonicos = statsRef(clase.pts.ps, clase.pts.rs, clase.pts.ag, clase.pts.rc);
      if (!kit.statsSheet) kit.statsSheet = Object.assign({}, kit.statsCanonicos);
      clase.habilidades = kit.habilidades;
      clase.pasivas = kit.pasivas;
      clase.habilidadesFull = true;
      if (kit.proxy) clase.habilidadesProxy = true;
    }
  }

  // ── Validación de datos ───────────────────────────────────────────────
  function validarHabilidadesFull() {
    var errores = [];
    var ids = (typeof CLASES !== "undefined")
      ? CLASES.map(function (c) { return c.id; })
      : Object.keys(KITS);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var kit = KITS[id];
      if (!kit) { errores.push("falta kit: " + id); continue; }
      if (!kit.habilidades || !kit.habilidades.length) errores.push(id + ": sin habilidades");
      if (!kit.pasivas || !kit.pasivas.length) errores.push(id + ": sin pasivas");
      var todas = (kit.habilidades || []).concat(kit.pasivas || []);
      var vistos = {};
      for (var j = 0; j < todas.length; j++) {
        var h = todas[j];
        if (!h.id) errores.push(id + ": habilidad sin id");
        if (vistos[h.id]) errores.push(id + ": id duplicado " + h.id);
        vistos[h.id] = true;
        if (!h.nombre) errores.push(id + "/" + h.id + ": sin nombre");
        var cat = h.cat || "nativa";
        if (["nativa", "t1", "t2", "t3"].indexOf(cat) < 0) {
          errores.push(id + "/" + h.id + ": cat inválida " + cat);
        }
        var rc = h.coste && h.coste.rc;
        var rcN = Array.isArray(rc) ? rc[0] : rc;
        if (rcN != null && (rcN < 0 || rcN > 6)) {
          errores.push(id + "/" + h.id + ": RC fuera de 0-6");
        }
        if (h.trigger && TRIGGERS_VALIDOS.indexOf(h.trigger) < 0) {
          errores.push(id + "/" + h.id + ": trigger inválido " + h.trigger);
        }
        if (h.activa && h.dano && h.dano.plano == null && h.dano.bas == null) {
          errores.push(id + "/" + h.id + ": ataque sin perfil");
        }
      }
      var ataques = (kit.habilidades || []).filter(function (h) {
        return h.activa && h.dano && (h.dano.bas != null || h.dano.plano != null);
      });
      if (!ataques.length) errores.push(id + ": sin ataque activo");
    }
    return errores;
  }

  var RESUMEN_HABILIDADES = {};
  Object.keys(KITS).forEach(function (id) {
    var kit = KITS[id];
    var porTier = { nativa: 0, t1: 0, t2: 0, t3: 0 };
    kit.habilidades.concat(kit.pasivas).forEach(function (h) {
      porTier[h.cat || "nativa"]++;
    });
    RESUMEN_HABILIDADES[id] = {
      nombre: kit.nombre,
      habilidades: kit.habilidades.length,
      pasivas: kit.pasivas.length,
      porTier: porTier,
      proxy: !!kit.proxy,
      override: !!kit.override,
      statsCanonicos: kit.statsCanonicos || null,
      statsSheet: kit.statsSheet || null,
    };
  });

  // ── Exposición: global (navegador/vm) y CommonJS ──────────────────────
  var NOMBRES = {
    GUARDIAN: "guardian", DESTRUCTOR: "destructor", CAZADOR: "cazador",
    CRONOMANTE: "cronomante", FUTURISTA: "futurista", CHAMAN: "chaman",
    SEGADOR: "segador", CUSTODIO: "custodio", TEJEDOR: "tejedor",
    PSIONICO: "psionico", TITAN: "titan", ABERRANTE: "aberrante",
    VELOCISTA: "velocista", FENIX: "fenix", ARQUITECTO: "arquitecto",
    NOCTURNO: "nocturno", LOBO: "lobo", MULTIPLE: "multiple",
    FORJA: "forja", COSMICO: "cosmico", ILUSIONISTA: "ilusionista",
  };
  var EXPORTS = {
    HABILIDADES_POR_CLASE: KITS,
    HABILIDADES_TORMENTA_FULL: TORMENTA_KIT,
    RESUMEN_HABILIDADES: RESUMEN_HABILIDADES,
    validarHabilidadesFull: validarHabilidadesFull,
    TRIGGERS_VALIDOS: TRIGGERS_VALIDOS,
  };
  root.HABILIDADES_POR_CLASE = KITS;
  root.HABILIDADES_TORMENTA_FULL = TORMENTA_KIT;
  root.RESUMEN_HABILIDADES = RESUMEN_HABILIDADES;
  root.validarHabilidadesFull = validarHabilidadesFull;
  root.TRIGGERS_VALIDOS = TRIGGERS_VALIDOS;
  Object.keys(NOMBRES).forEach(function (clave) {
    var id = NOMBRES[clave];
    root["HABILIDADES_" + clave] = KITS[id].habilidades;
    EXPORTS["HABILIDADES_" + clave] = KITS[id].habilidades;
  });

  if (typeof module !== "undefined" && module.exports) module.exports = EXPORTS;
})(typeof globalThis !== "undefined" ? globalThis : this);
