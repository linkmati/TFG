/* systems/sots/habilidades/kits/carbon_extra.js - kits Carbono exclusivos (Wave 2A).
 *
 * Clases nuevas fuera de los 9 kits base: Fenix y Arquitecto-F.
 * Wave 2B anadira Tejedor, Multiple y Psionico al mismo mapa.
 * UMD sin efectos secundarios: solo publica SOTS_SYS_HAB_CARBON_EXTRA.
 * KITS_CARBON_EXTRA NO se mezcla con HABILIDADES_9_POR_CLASE: el overlay
 * los inyecta aparte para preservar el SHA-256 de los 9 kits base.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_HAB_CARBON_EXTRA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var FENIX_HABS = [
    {
      id: "dominio_flamigero", nombre: "Dominio Flamigero", cat: "nativa", catDoc: "nativa", activa: true,
      condiciones: [], estados: [],
      efecto: "Imbuye un ataque con +40 de dano de fuego. Rojo anade +2 a la potencia del siguiente EE; Azul cura al Fenix el dano imbuido infligido.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "fuego",
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { imbuir: { danoExtra: 40, tipo: "fuego" } }
    },
    {
      id: "llamarada", nombre: "Llamarada", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Cono 3 de fuego 30/15/20. Rojo deja un area persistente de fuego 30 hasta el siguiente turno; Azul cura PS igual al dano neto infligido.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "fuego",
      dano: { tipo: "fuego", bas: 30, agr: 15, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      area: true, areaForma: "conico", areaTam: 3,
      sim: { llamarada: true }
    },
    {
      id: "inmolacion", nombre: "Inmolacion", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Explosion circular 1 de fuego 30/90/20. Cada RC extra (hasta +2) anade +15 Agravado y +1 de area. El Fenix recibe un dano verdadero equivalente sin auto-matarse.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "fuego",
      dano: { tipo: "fuego", bas: 30, agr: 90, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: [1, 3] },
      area: true, areaForma: "circular", areaTam: 1,
      sim: { inmolacion: true },
      "★": true
    },
    {
      id: "combustion", nombre: "Combustion", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Limpia todos los contadores de EE no activos. Rojo limpia tambien los EE activos; Azul cura 10 PS por carga reducida.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { as: true, rc: 3 },
      sim: { combustion: true }
    },
    {
      id: "tornado_de_fuego", nombre: "Tornado de Fuego", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Area circular 1 de fuego 60/30/20. Persiste un ciclo y vuelve a danar al inicio del siguiente turno del Fenix.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "fuego",
      dano: { tipo: "fuego", bas: 60, agr: 30, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 3 },
      area: true, areaForma: "circular", areaTam: 1,
      sim: { tornadoFuego: true }
    },
    {
      id: "control_entropico", nombre: "Control Entropico", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Rojo (PS > 50%): Exotermia, baja al 50% y crea 1 Ascua por cada 30 PS perdidos. Azul (PS <= 50% o Blanco): Endotermia, hechizo de fuego 30/60/20 cuyo dano neto cura al Fenix (x2 si deja al rival moribundo o caido).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 3 },
      sim: { controlEntropico: true },
      "★": true
    },
    {
      id: "resurgir_de_la_ceniza", nombre: "Resurgir de la Ceniza", cat: "t2", activa: false,
      condiciones: [], estados: [],
      efecto: "Al caer a 0 PS o quedar moribundo se levanta automaticamente con 200 PS y +50 AG (minimo 1 PS). Cuesta 0 RC la primera vez y +3 RC por cada uso previo.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: [0, 6] },
      sim: { resurgir: true }
    },
    {
      id: "carga_meteorica", nombre: "Carga Meteórica", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "Linea de 5 casillas: fuego 60/90/20 e inflige Vulnerabilidad (Herida) 6.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "fuego",
      dano: { tipo: "fuego", bas: 60, agr: 90, crit: 20 },
      coste: { ap: true, rc: 6 },
      area: true, areaForma: "lineal", areaTam: 5,
      sim: { cargaMeteorica: true }
    },
    {
      id: "combustion_pura", nombre: "Combustion Pura", cat: "t3", activa: true, instant: true,
      condiciones: [], estados: [],
      efecto: "Instantanea (6 RC). Rojo: circular 4 que cura CON x5 al aliado o a si mismo hasta su proximo turno. Azul: 0 AG e inmune a perder PS hasta el inicio de su proximo turno.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 6 },
      sim: { combustionPura: true }
    }
  ];

  var FENIX_PAS = [
    {
      id: "aura_de_llamas", nombre: "Aura de Llamas", cat: "nativa", catDoc: "nativa", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Rojo: +20 RS contra todos los danos fisicos. Azul: las reacciones cuestan la mitad de AG (minimo 10).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { auraLlamas: true }
    },
    {
      id: "forma_de_llama", nombre: "Forma de Llama", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Rojo: los ataques basicos fisicos no impactan al Fenix. Azul: +2 de movimiento.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { formaLlama: true }
    },
    {
      id: "lena", nombre: "Lena", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cada dano fisico recibido suma +10 RS fisicos hasta +60; se reinicia al inicio del turno.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { lenaRS: 10, lenaMax: 60 }
    },
    {
      id: "fogata", nombre: "Fogata", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Comparte Aura de Llamas (Rojo +20 RS fisicos / Azul mitad de AG en reacciones) con el aliado en pie mas herido.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { fogata: true },
      "★": true
    },
    {
      id: "fuego_blanco", nombre: "Fuego Blanco", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Con la vida a +-25 PS del 50%, el Fenix activa simultaneamente las posturas Roja y Azul (Fuego Blanco).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { fuegoBlanco: true },
      "★": true
    },
    {
      id: "ascuas", nombre: "Ascuas", cat: "t2", pasiva: true, activa: true,
      condiciones: [], estados: [],
      efecto: "Cada golpe con dano recibido genera 1 Ascua (max 9). Gastar AS consume hasta 3 Ascuas y cura 30 PS por Ascua. Cuando un enemigo ataca, 50% de que pise un Ascua y reciba 30 de fuego.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { as: true },
      sim: { ascuasAlRecibir: true },
      "★": true
    }
  ];

  var KITS_CARBON_EXTRA = {
    fenix: {
      clase: "fenix", nombre: "Fenix", fuente: "Classes 0.14.md - Fenix (Wave 2A)",
      celestial: "CON",
      pts: { ps: 4, rs: 3, ag: 1, rc: 4 },
      habilidades: FENIX_HABS,
      pasivas: FENIX_PAS
    }
  };

  var CLASES_EXTRA_ORDEN = ["fenix"];

  var ARQ_HABS = [
    {
      id: "creacion_de_terreno", nombre: "Creacion de Terreno", cat: "nativa", catDoc: "nativa", activa: true,
      condiciones: [], estados: [],
      efecto: "Anade 2 muros (murosArquitecto) y aplica terreno dificil a los enemigos: -25% flanqueo y +20% de foco contra el PJ con mas vida.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { as: true, rc: [1, 3] },
      sim: { creacionTerreno: true }
    },
    {
      id: "remodelacion", nombre: "Remodelacion", cat: "nativa", catDoc: "nativa", activa: true,
      condiciones: [], estados: [],
      efecto: "Proyectil Rango 3 que usa el dano desarmado escalado por FUE + 3 Celestial; elige dano fisico (cortante/perforante/contundente).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "perforante",
      dano: { tipo: "perforante", bas: 30, agr: 45, crit: 60 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { remodelacion: true }
    },
    {
      id: "desplazamiento", nombre: "Desplazamiento", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Ataque supeditado de 1 RC que anade Retroceso 6 (resolverMovimientoForzado).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "contundente",
      dano: { tipo: "contundente", bas: 30, agr: 45, crit: 60 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { desplazamiento: true }
    },
    {
      id: "trampolin", nombre: "Trampolin", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "FUE contra FUE; si vence aplica Retroceso 7 (+1 por carga de Paralisis consumida).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      area: true, areaForma: "libre", areaTam: 6,
      sim: { trampolin: true }
    },
    {
      id: "tuneladora_de_metro", nombre: "Tuneladora de Metro", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Activa la tuneladora: +50% aditivo de flanqueo para el Arquitecto y todos sus aliados. Un enemigo puede gastar su AS para destruirla.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { as: true, rc: 1 },
      sim: { tuneladora: true }
    },
    {
      id: "control_de_propiedad", nombre: "Control de Propiedad", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Activa estacas (+50 perforante en choques y derribos) y refuerza Escultura con +2 inmunidades si existe.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: [1, 3] },
      sim: { controlPropiedad: true },
      "★": true
    },
    {
      id: "placas_protectoras", nombre: "Placas Protectoras", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Reparte 3 inmunidades entre el Arquitecto y sus aliados mas heridos. Al romperse una inmunidad, la placa hace 50 perforante no reaccionable en Circular 1 al atacante.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 3 },
      sim: { placasProtectoras: true }
    },
    {
      id: "rotonda", nombre: "Rotonda", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Circular 3 perforante 50/30/20; aplica terreno dificil y, si ya estaban en el, inmoviliza.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "perforante",
      dano: { tipo: "perforante", bas: 50, agr: 30, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 3 },
      area: true, areaForma: "circular", areaTam: 3,
      sim: { rotonda: true }
    },
    {
      id: "fuente", nombre: "Fuente", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Circular 3 contundente 30/90/20 sobre enemigos en terreno dificil (lo limpia). Con +1 RC aplica Derribo.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "contundente",
      dano: { tipo: "contundente", bas: 30, agr: 90, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: [3, 4] },
      area: true, areaForma: "circular", areaTam: 3,
      sim: { fuente: true }
    },
    {
      id: "escultura", nombre: "Escultura", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Invoca una escultura con 1 inmunidad (hasta 3 con Control de Propiedad). Ataca al inicio del turno con un golpe desarmado + Retroceso 6 y pierde 1 inmunidad al ser golpeada.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 3 },
      sim: { escultura: true },
      "★": true
    },
    {
      id: "soterramiento_m30", nombre: "Soterramiento M-30", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "Hechizo de Fuerza (AP + AS, 6 RC): perforante 60/90/20, aplica Prision FUE 1 y Fractura 6.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "FUE",
      hechizo: true,
      tipoDano: "perforante",
      dano: { tipo: "perforante", bas: 60, agr: 90, crit: 20 },
      coste: { ap: true, as: true, alternativa: false, rc: 6 },
      sim: { soterramiento: true }
    },
    {
      id: "ring", nombre: "Ring", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "Circular 4 (6 RC): +4 muros, terreno dificil y Paralisis 3 a los enemigos alcanzados.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 6 },
      area: true, areaForma: "circular", areaTam: 4,
      sim: { ring: true }
    }
  ];

  var ARQ_PAS = [
    {
      id: "escombros", nombre: "Escombros", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Los ataques desarmados o habilidades del Arquitecto que infligen dano aplican Paralisis 1.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { escombrosParalisis: 1 }
    },
    {
      id: "terreno_moldeable", nombre: "Terreno Moldeable", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "+15% aditivo de flanqueo e inmunidad al terreno dificil.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { terrenoMoldeable: true },
      "★": true
    },
    {
      id: "arenas_movedizas", nombre: "Arenas Movedizas", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Permite agarrar o aplicar Prision a distancia contra objetivos en terreno dificil.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { arenasMovedizas: true }
    },
    {
      id: "cinta_transportadora", nombre: "Cinta Transportadora", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Aumenta en +3 el movimiento forzado en terreno dificil y asegura el choque contra otro enemigo.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { cintaTransportadora: true },
      "★": true
    }
  ];

  KITS_CARBON_EXTRA.arquitecto = {
    clase: "arquitecto", nombre: "Arquitecto-F", fuente: "Classes 0.14.md - Arquitecto (Wave 2A)",
    celestial: "FUE",
    pts: { ps: 3, rs: 4, ag: 2, rc: 3 },
    habilidades: ARQ_HABS,
    pasivas: ARQ_PAS
  };
  CLASES_EXTRA_ORDEN.push("arquitecto");

  // ── Wave 2B: Tejedor (FUE) ──────────────────────────────────────────
  var TEJ_HABS = [
    {
      id: "movimiento_aracnido", nombre: "Movimiento Ara\u00f1nido", cat: "nativa", catDoc: "nativa", activa: false,
      condiciones: [], estados: [],
      efecto: "Reaccion (1 RC): permite esquivar usando FUE en lugar de AGI cuando FUE > AGI; como AS o AP a\u00f1ade movilidad sin provocar ataques de oportunidad.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { esquivaConFUE: true }
    },
    {
      id: "hilos", nombre: "Hilos", cat: "nativa", catDoc: "nativa", activa: true,
      condiciones: [], estados: [],
      efecto: "Agarre o proyectil a Rango 6 (1 RC). Tirada TEC; si vence, competicion FUE vs FUE: aplica Prision FUE 1 o lanza un objeto (30 contundente).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      rango: 6,
      sim: { hilos: true }
    },
    {
      id: "proyectil_bramante", nombre: "Proyectil Bramante", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Ataque quimico 40/15/20 a Rango 6 (1 RC) que aplica Paralisis 2.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "quimico",
      dano: { tipo: "quimico", bas: 40, agr: 15, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      rango: 6,
      ee: { id: "paralisis", pot: 2 },
      sim: { proyectilBramante: true }
    },
    {
      id: "rechazo_enredado", nombre: "Rechazo Enredado", cat: "t1", activa: false,
      condiciones: [], estados: [],
      efecto: "Supeditada a Bloqueo o Desvio (1 RC). Al ganar un Bloqueo aplica Paralisis 1 por exito sobrante; al ganar un Desvio aplica Paralisis 2 por exito sobrante y Retroceso 1.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 1 },
      sim: { rechazoEnredado: true }
    },
    {
      id: "arma_viscosa", nombre: "Arma Viscosa", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Imbuye el siguiente ataque cuerpo a cuerpo con +40 de dano quimico y +1 de alcance (1 RC).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "quimico",
      coste: { as: true, rc: 1 },
      sim: { imbuir: { danoExtra: 40, tipo: "quimico", alcance: 1 } }
    },
    {
      id: "patada_con_impulso", nombre: "Patada con Impulso", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "AP + AS (1 RC): contundente 50/15/20 y Retroceso 3 (o el valor de FUE si es mayor).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "contundente",
      dano: { tipo: "contundente", bas: 50, agr: 15, crit: 20 },
      coste: { ap: true, as: true, alternativa: false, rc: 1 },
      sim: { patadaConImpulso: true }
    },
    {
      id: "desestabilizar", nombre: "Desestabilizar", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Hechizo de Fuerza (AP o AS, 1 RC): quimico 10/60/40 que aplica Derribo.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "FUE",
      hechizo: true,
      tipoDano: "quimico",
      dano: { tipo: "quimico", bas: 10, agr: 60, crit: 40 },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { desestabilizar: true },
      "★": true
    },
    {
      id: "retroceso_de_seda", nombre: "Retroceso de Seda", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Ataque a Rango 6 (3-4 RC): contundente 60/30/20 y Retroceso 7 (8 con 4 RC).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      tipoDano: "contundente",
      dano: { tipo: "contundente", bas: 60, agr: 30, crit: 20 },
      coste: { ap: 1, as: 1, alternativa: true, rc: [3, 4] },
      rango: 6,
      sim: { retrocesoDeSeda: true }
    },
    {
      id: "jardin_de_seda", nombre: "Jard\u00edn de Seda", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "AP (3 RC): Circular 3. Aplica Jardin de Seda (terreno dificil) hasta el inicio del proximo turno del Tejedor: Paralisis 1 por casilla de movimiento forzado e inmoviliza al terminar el desplazamiento.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 3 },
      area: true, areaForma: "circular", areaTam: 3,
      sim: { jardinDeSeda: true }
    },
    {
      id: "muneco_de_trapo", nombre: "Mu\u00f1eco de Trapo", cat: "t2", activa: false,
      condiciones: [], estados: [],
      efecto: "Al activar Paralisis en un enemigo (3 RC): elimina la Paralisis, aplica Prision FUE 5 sin romperse por colision y deja al objetivo Expuesto.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 3 },
      sim: { munecoDeTrapo: true },
      "★": true
    },
    {
      id: "trampa_de_tarantula", nombre: "Trampa de Tar\u00e1ntula", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "AP + AS (6 RC): tirada FUE contra todos los enemigos en Circular 6. Cada afectado recibe 30 + 30 x (afectados - 1) contundente y Paralisis 3.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, as: true, alternativa: false, rc: 6 },
      area: true, areaForma: "circular", areaTam: 6,
      atr: "FUE",
      sim: { trampaDeTarantula: true }
    },
    {
      id: "horca", nombre: "Horca", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "Hechizo de Fuerza (AP, 6 RC): quimico 30/90/120 y Fractura 3.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "FUE",
      hechizo: true,
      tipoDano: "quimico",
      dano: { tipo: "quimico", bas: 30, agr: 90, crit: 120 },
      coste: { ap: true, rc: 6 },
      ee: { id: "fractura", pot: 3 },
      sim: { horca: true }
    }
  ];

  var TEJ_PAS = [
    {
      id: "marana", nombre: "Mara\u00f1a", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cuando un movimiento forzado choca contra una pared, esta no rompe el desplazamiento y aplica Paralisis 1 por cada casilla sobrante.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { marana: true },
      "★": true
    },
    {
      id: "sentido_aracnido", nombre: "Sentido Ara\u00f1nido", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Habilita el Contraataque incluso contra ataques a distancia.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { sentidoAracnido: true }
    },
    {
      id: "nodos_del_tejedor", nombre: "Nodos del Tejedor", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cuando el Tejedor impacta a un enemigo con Paralisis activa, contagia Paralisis 3 y 30 contundente a otro enemigo vivo.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { nodosTejedor: true },
      "★": true
    }
  ];

  KITS_CARBON_EXTRA.tejedor = {
    clase: "tejedor", nombre: "Tejedor", fuente: "Classes 0.14.md - Tejedor (Wave 2B)",
    celestial: "FUE",
    pts: { ps: 2, rs: 3, ag: 5, rc: 2 },
    habilidades: TEJ_HABS,
    pasivas: TEJ_PAS
  };
  CLASES_EXTRA_ORDEN.push("tejedor");

  // ── Wave 2B: Multiple (VOL) ─────────────────────────────────────────
  var MUL_HABS = [
    {
      id: "multiplicacion", nombre: "Multiplicaci\u00f3n", cat: "nativa", catDoc: "nativa", activa: true,
      condiciones: [], estados: [],
      efecto: "Crea presencia(s) hasta el maximo (3 + Extrapolacion). Con AS crea +1; con AP crea tantas como quiera hasta el maximo (1 RC).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { multiplicacion: true }
    },
    {
      id: "reposicion", nombre: "Reposici\u00f3n", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Sin accion (1 RC): +1 ventaja de flanqueo / reposiciona las copias este turno (+15% de flanqueo).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 1 },
      sim: { reposicion: true, sinAccion: true }
    },
    {
      id: "adquisicion", nombre: "Adquisici\u00f3n", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "AP (1 RC): un aliado se convierte en presencia temporal este turno (+1 AS extra y cuenta para Flanqueo).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 1 },
      sim: { adquisicion: true }
    },
    {
      id: "sacrificio", nombre: "Sacrificio", cat: "t1", activa: false,
      condiciones: [], estados: [],
      efecto: "Reaccion (1 RC): cuando un aliado va a recibir un golpe, una copia lo intercepta (cap 60; la copia muere si el golpe es >= 30 o si es un retrato).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 1 },
      sim: { sacrificioCopia: true }
    },
    {
      id: "retratos_imperfectos", nombre: "Retratos Imperfectos", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "AP (1 RC + 30 PS por copia): crea 2 retratos pagando 60 PS si tiene mas de 120 PS. Los retratos mueren con cualquier dano, no atacan y suman a Flanqueo, Sacrificio y Reintegracion.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 1 },
      sim: { retratosImperfectos: true },
      "★": true
    },
    {
      id: "acto_reflejo", nombre: "Acto Reflejo", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "AP o AS (3 RC): hasta min(3, presencias) presencias atacan con una sola tirada. Si el defensor falla su unica reaccion, recibe min(3, presencias) impactos.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 3 },
      sim: { actoReflejo: true }
    },
    {
      id: "reintegracion", nombre: "Reintegraci\u00f3n", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "AP (3 RC): consume las presencias muertas y cura +30 PS y +10 AG por cada una.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 3 },
      sim: { reintegracion: true }
    },
    {
      id: "armada", nombre: "Armada", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "AP + AS (6 RC): duplica el maximo de presencias y llena copias hasta 2 x maximo. Las copias de Armada conservan su ataque AS natural y el arma equipada; no ganan AP.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, as: true, alternativa: false, rc: 6 },
      sim: { armada: true }
    },
    {
      id: "efecto_cadena", nombre: "Efecto Cadena", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "Sin accion (6 RC): cada presencia activa gana +1 ataque AS adicional este turno.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 6 },
      sim: { efectoCadena: true, sinAccion: true }
    }
  ];

  var MUL_PAS = [
    {
      id: "movimiento_de_colmena", nombre: "Movimiento de Colmena", cat: "nativa", catDoc: "nativa", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cada presencia adicional (presencias - 1) otorga +1 ataque AS natural en el turno del Multiple; todas las copias (incluidas las de Armada) atacan con AS y el arma equipada.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { colmenaAS: true }
    },
    {
      id: "recuperacion_grupal", nombre: "Recuperaci\u00f3n Grupal", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cuando el Multiple da\u00f1a 3 o mas veces en un turno, recupera +1 x su recuperacion de AG.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { recupGrupal: true }
    },
    {
      id: "flanqueo_multiple", nombre: "Flanqueo M\u00faltiple", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Ataques y defensas ganan +1 ventaja por cada otra copia activa ((presencias - 1) + retratos).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { flanqueoCopias: true },
      "★": true
    },
    {
      id: "retribucion", nombre: "Retribuci\u00f3n", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Al morir una copia, si tiene 20 AG, ejecuta un ataque de reaccion contra quien la mato.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { retribucion: true }
    },
    {
      id: "extrapolacion", nombre: "Extrapolaci\u00f3n", cat: "t2", pasiva: true, repetible: true,
      condiciones: [], estados: [],
      efecto: "+1 presencia maxima. Repetible: se puede comprar varias veces.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { extrapolacion: 1, repetible: true },
      "↻": true
    },
    {
      id: "combate_intercalado", nombre: "Combate Intercalado", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cada ataque de una copia contra el mismo objetivo otorga +1 ventaja acumulativa a los ataques siguientes de copias ese turno (+2 extra en el tercer ataque).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { combateIntercalado: true },
      "★": true
    }
  ];

  KITS_CARBON_EXTRA.multiple = {
    clase: "multiple", nombre: "M\u00faltiple", fuente: "Classes 0.14.md - Multiple (Wave 2B)",
    celestial: "VOL",
    pts: { ps: 3, rs: 4, ag: 4, rc: 1 },
    habilidades: MUL_HABS,
    pasivas: MUL_PAS
  };
  CLASES_EXTRA_ORDEN.push("multiple");

  // ── Wave 2B: Psionico (MEN) ─────────────────────────────────────────
  var PSI_HABS = [
    {
      id: "potenciacion_mental", nombre: "Potenciaci\u00f3n Mental", cat: "nativa", catDoc: "nativa", activa: true,
      condiciones: [], estados: [],
      efecto: "AP o AS (1 RC): tira MEN y otorga ventaja igual a los exitos al proximo ataque del aliado con mas dano (o propio). Con AP, cada 2 ventajas se convierte en 1 proficiencia.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "MEN",
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { potenciacionMental: true }
    },
    {
      id: "interferencia_neural", nombre: "Interferencia Neural", cat: "nativa", catDoc: "nativa", activa: false,
      condiciones: [], estados: [],
      efecto: "Reaccion / AP / AS (1 RC): desvio defensivo con MEN. Si falla anula toda la tirada; al ganar inflige 20 dano psiquico + Rabia 1 por exito sobrante al atacante.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "MEN",
      coste: { rc: 1 },
      sim: { interferenciaNeural: true }
    },
    {
      id: "control_mental", nombre: "Control Mental", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "AP o AS (1 RC): hechizo MEN contra VOL; si gana aplica Rabia igual a los exitos.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "MEN",
      hechizo: true,
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { controlMental: true }
    },
    {
      id: "imbuido_psionico", nombre: "Imbuido Psi\u00f3nico", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "Imbuido / AS / reaccion (1 RC): +50 dano psiquico al siguiente ataque propio o del aliado mas fuerte.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { as: 1, rc: 1 },
      sim: { imbuir: { danoExtra: 50, tipo: "psiquico" }, imbuidoAliado: true }
    },
    {
      id: "gaslight_bueno", nombre: "Gaslight Bueno", cat: "t1", activa: false,
      condiciones: [], estados: [],
      efecto: "Reaccion / AS (1 RC): retrasa un impacto grave (>= 50 dano o letal) hasta el inicio del proximo turno del aliado; el dano diferido es inevitable e ignora inmunidades.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 1 },
      sim: { gaslightBueno: true }
    },
    {
      id: "posesion_de_chill", nombre: "Posesi\u00f3n de Chill", cat: "t1", activa: true,
      condiciones: [], estados: [],
      efecto: "AP o AS (1 RC): el mejor aliado vivo realiza un ataque inmediato gratis usando la accion del Psionico.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: 1, as: 1, alternativa: true, rc: 1 },
      sim: { posesionDeChill: true }
    },
    {
      id: "posesion", nombre: "Posesi\u00f3n", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "AP (3 RC; 1 RC si el objetivo tiene Rabia): MEN contra VOL; si gana, el poseido ataca de inmediato a otro enemigo vivo con su dano normal. Si es el ultimo enemigo vivo, se ataca a si mismo y rompe la posesion.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "MEN",
      hechizo: true,
      coste: { ap: true, rc: 3 },
      sim: { posesion: true }
    },
    {
      id: "catalizacion", nombre: "Catalizaci\u00f3n", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "Sin accion (0 RC): reduce 40 PS maximos (20 AG maximos si PS max <= 140) hasta el fin del encuentro a cambio de +2 RC.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { rc: 0 },
      sim: { catalizacion: true, sinAccion: true },
      "★": true
    },
    {
      id: "trance", nombre: "Trance", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "AP (3 RC): las habilidades celestiales cuestan -1 RC, +1 tamano de area y los ataques/habilidades de TEC usan MEN; el Psionico recibe criticos asegurados y solo puede defender con Interferencia Neural. Se rompe al recibir cualquier dano.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      coste: { ap: true, rc: 3 },
      sim: { trance: true }
    },
    {
      id: "gaslight_malo", nombre: "Gaslight Malo", cat: "t2", activa: true,
      condiciones: [], estados: [],
      efecto: "AS o reaccion (3 RC): cuando un enemigo sufre dano, repite 50% de ese dano como psiquico (100% si el enemigo tiene Rabia).",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "MEN",
      hechizo: true,
      coste: { as: true, rc: 3 },
      sim: { gaslightMalo: true }
    },
    {
      id: "pandemonium", nombre: "Pandem\u00f3nium", cat: "t3", activa: true,
      condiciones: [], estados: [],
      efecto: "AP + AS (6 RC): hechizo MEN contra VOL a todos los enemigos en Circular 4. Los enemigos con Rabia fallan automaticamente y realizan AP + AS contra otro enemigo; los demas que fallen realizan AP contra otro enemigo.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      atr: "MEN",
      hechizo: true,
      coste: { ap: true, as: true, alternativa: false, rc: 6 },
      area: true, areaForma: "circular", areaTam: 4,
      sim: { pandemonium: true }
    }
  ];

  var PSI_PAS = [
    {
      id: "sinapsis_abierta", nombre: "Sinapsis Abierta", cat: "nativa", catDoc: "nativa", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Los hechizos y el Trance usan MEN como atributo tecnologico.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { usaMENenTEC: true }
    },
    {
      id: "rabia_controlada", nombre: "Rabia Controlada", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cuando un enemigo tiene Rabia y hay un Psionico aliado vivo, ese enemigo ataca al enemigo en peores condiciones (menor PS + AG) en vez de atacar a los PJs.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { rabiaControlada: true }
    },
    {
      id: "exhalacion_psiquica", nombre: "Exhalaci\u00f3n Ps\u00edquica", cat: "t1", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Cuando el Psionico ganaria RC estando lleno, redirige ese RC al aliado vivo con menos RC.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { exhalacionPsiquica: true },
      "★": true
    },
    {
      id: "mando_de_los_quebrados", nombre: "Mando de los Quebrados", cat: "t2", pasiva: true,
      condiciones: [], estados: [],
      efecto: "Al inicio del turno de cualquier enemigo con Rabia, si un Psionico aliado vivo tiene esta pasiva, el enemigo se ataca a si mismo con su dano basico.",
      fuente: { archivo: "Classes 0.14.md", lineas: [] },
      sim: { mandoQuebrados: true }
    }
  ];

  KITS_CARBON_EXTRA.psionico = {
    clase: "psionico", nombre: "Psi\u00f3nico", fuente: "Classes 0.14.md - Psionico (Wave 2B)",
    celestial: "MEN",
    pts: { ps: 0, rs: 1, ag: 5, rc: 6 },
    habilidades: PSI_HABS,
    pasivas: PSI_PAS
  };
  CLASES_EXTRA_ORDEN.push("psionico");

  return {
    KITS_CARBON_EXTRA: KITS_CARBON_EXTRA,
    CLASES_EXTRA_ORDEN: CLASES_EXTRA_ORDEN
  };
});
