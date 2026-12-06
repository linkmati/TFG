/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_HAB_OPS` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_HAB_OPS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Ubicación editorial real de cada rasgo (Classes 0.14.md).
  var CAT_DOC_RASGOS_9 = {
  "guardian": {
    "bendicion": "nativa",
    "alas_doradas": "nativa",
    "golpe_del_juicio": "nativa",
    "esquirla_luminosa": "nativa",
    "aleteo_majestuoso": "nativa",
    "aureola": "nativa",
    "fronteras_del_eden": "nativa",
    "halo": "t2",
    "providencia": "t2"
  },
  "destructor": {
    "demoledor": "nativa",
    "imparable": "t1",
    "quebradizo": "t1",
    "artesano_de_la_destruccion": "t1",
    "ricochet": "t2",
    "ira_acumulada": "t2"
  },
  "cazador": {
    "precision_sobrehumana": "nativa",
    "maestro_de_dagas": "t1",
    "arsenal_andante": "t1",
    "marca_del_cazador": "t1",
    "reflejos_de_cazador": "t1",
    "refuerzo_balistico": "t1",
    "refuerzo_de_tirador": "t2",
    "flanco_debil": "t2",
    "ojo_de_rapaz": "t2"
  },
  "cronomante": {
    "estasis": "t1",
    "fisura": "t1",
    "fundicion_temporal": "t1",
    "tempo": "t2"
  },
  "futurista": {
    "armadura_dermica": "nativa",
    "adaptacion_refinada": "t1",
    "adaptacion_absoluta": "t2",
    "prototipo_inestable": "t2"
  },
  "chaman": {
    "tandem": "nativa",
    "extension_espiritual": "t1",
    "transfusion_animica": "t1",
    "sinergia": "t1",
    "pneuma": "t2",
    "elementalismo": "t2",
    "transposicion": "t2",
    "apoyo_efectivo": "t2"
  },
  "segador": {
    "corte_del_segador": "nativa",
    "hambre_espectral": "t1",
    "almud": "t1",
    "cosecha_circular": "t1",
    "necropolis": "t2",
    "psicopompo": "t2"
  },
  "aberrante": {
    "tentaculos": "t1",
    "pozo_de_manos": "t1",
    "contagio": "nativa",

    "rastro_aterrador": "t2",
    "inmersion": "t2",
    "forma_monstruosa": "t2"
  },
  "velocista": {
    "vibracion": "nativa",
    "hiperactividad": "t1",
    "elegancia": "t2",
    "juego_de_pies": "t2",
    "celeridad_imposible": "t2",
    "c_c_c_combo_breaker": "t2"
  }
};
  var DOC_TIERS_9 = {
  "guardian": {
    "nativa": 151,
    "t1": 188,
    "t2": 227,
    "t3": 274
  },
  "destructor": {
    "nativa": 290,
    "t1": 325,
    "t2": 355,
    "t3": 387
  },
  "cazador": {
    "nativa": 405,
    "t1": 441,
    "t2": 464,
    "t3": 497
  },
  "cronomante": {
    "nativa": 515,
    "t1": 558,
    "t2": 600,
    "t3": 643
  },
  "futurista": {
    "nativa": 662,
    "t1": 697,
    "t2": 727,
    "t3": 760
  },
  "chaman": {
    "nativa": 776,
    "t1": 812,
    "t2": 849,
    "t3": 886
  },
  "segador": {
    "nativa": 902,
    "t1": 936,
    "t2": 970,
    "t3": 1016
  },
  "aberrante": {
    "nativa": 1430,
    "t1": 1471,
    "t2": 1512,
    "t3": 1547
  },
  "velocista": {
    "nativa": 1568,
    "t1": 1604,
    "t2": 1639,
    "t3": 1665
  }
};
  function clonar(v) {
    if (v == null || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map(clonar);
    var o = {};
    Object.keys(v).forEach(function (k) { o[k] = clonar(v[k]); });
    return o;
  }
  function getPath(obj, path) {
    var partes = path.split(".");
    var cur = obj;
    for (var i = 0; i < partes.length; i++) {
      if (cur == null) return undefined;
      cur = cur[partes[i]];
    }
    return cur;
  }
  function setPath(obj, path, valor) {
    var partes = path.split(".");
    var cur = obj;
    for (var i = 0; i < partes.length - 1; i++) {
      if (cur[partes[i]] == null) cur[partes[i]] = {};
      cur = cur[partes[i]];
    }
    cur[partes[partes.length - 1]] = valor;
  }
  function delPath(obj, path) {
    var partes = path.split(".");
    var cur = obj;
    for (var i = 0; i < partes.length - 1; i++) {
      if (cur == null) return;
      cur = cur[partes[i]];
    }
    if (cur && typeof cur === "object") delete cur[partes[partes.length - 1]];
  }

  // Lista explícita de parches: el orden literal es parte del contrato (248).
  var OPS = [
  {
    "clase": "aberrante",
    "id": "tsunami",
    "campo": "cat",
    "valor": "t3",
    "fuenteLinea": 1549,
    "motivo": "Classes 0.14.md ubica TSUNAMI bajo PODER 6 (Tier III); el kit lo tenía en T2."
  },
  {
    "clase": "aberrante",
    "id": "calamidad",
    "campo": "cat",
    "valor": "t3",
    "fuenteLinea": 1557,
    "motivo": "Classes 0.14.md ubica CALAMIDAD bajo PODER 6 (Tier III); el kit lo tenía en T2."
  },
  {
    "clase": "aberrante",
    "id": "aberrante_ii_7",
    "campo": "nombre",
    "valor": "Erupción Aberrante (II-7 s/nombre en doc)",
    "fuenteLinea": 1514,
    "motivo": "El documento no da nombre a la habilidad II-7; se conserva el id por estabilidad y se rotula descriptivamente."
  },
  {
    "clase": "aberrante",
    "id": "aberrante_ii_7",
    "campo": "aplicaEE",
    "valor": "paralisis",
    "fuenteLinea": 1514,
    "motivo": "La entrada placeholder no declaraba la firma EE que el contrato exige para una habilidad activa."
  },
  {
    "clase": "aberrante",
    "id": "aberrante_ii_7",
    "campo": "ee",
    "valor": {
      "id": "paralisis",
      "pot": 1
    },
    "fuenteLinea": 1514,
    "motivo": "Firma EE explícita para el placeholder II-7."
  },
  {
    "clase": "aberrante",
    "id": "aberrante_ii_7",
    "mergeSim": {
      "area": true, "areaForma": "circular", "areaTam": 3},
    "fuenteLinea": 1514,
    "motivo": "El placeholder II-7 es un ataque en área (II-7 del doc)."
  },
  {
    "clase": "velocista",
    "id": "finisher",
    "campo": "coste",
    "valor": {
      "ap": 1,
      "as": 1,
      "alternativa": false,
      "rc": 6
    },
    "fuenteLinea": 1672,
    "motivo": "Classes 0.14.md: FINISHER exige AP + AS y 6 RC (no es alternativa AP/AS)."
  },
  {
    "clase": "cronomante",
    "id": "reverberacion",
    "campo": "coste",
    "valor": {
      "as": 1,
      "rc": 3
    },
    "fuenteLinea": 617,
    "motivo": "Classes 0.14.md: REVERBERACIÓN es AS o reacción, 3 RC (sin AP ni alternativa)."
  },
  {
    "clase": "cronomante",
    "id": "reloj_de_bolsillo",
    "campo": "coste",
    "valor": {
      "ap": 2,
      "rc": 3
    },
    "fuenteLinea": 626,
    "motivo": "Classes 0.14.md: RELOJ DE BOLSILLO cuesta 1-2 AP y 3 RC (sin AS alternativo)."
  },
  {
    "clase": "cronomante",
    "id": "pausa",
    "costeModo": "as",
    "fuenteLinea": 641,
    "motivo": "Classes 0.14.md: PAUSA es AS (o al aplicar Parálisis), 3 RC (sin AP)."
  },
  {
    "clase": "aberrante",
    "id": "pozo_protector",
    "costeModo": "as",
    "fuenteLinea": 1497,
    "motivo": "Classes 0.14.md: POZO PROTECTOR es AS, 1 RC (sin AP ni alternativa)."
  },
  {
    "clase": "destructor",
    "id": "golpe_brutal",
    "campo": "coste",
    "valor": {
      "ap": 1,
      "rc": [
        3,
        6
      ]
    },
    "fuenteLinea": 389,
    "motivo": "Classes 0.14.md: base 1 AP + 3 RC, potenciado 1 AP + 4-6 RC; elimina el AS espurio."
  },
  {
    "clase": "destructor",
    "id": "pisoton_sismico",
    "costeModo": "ap",
    "fuenteLinea": 363,
    "motivo": "Classes 0.14.md: PISOTÓN SÍSMICO es 1 AP (3 RC), no AP/AS alternativo."
  },
  {
    "clase": "guardian",
    "id": "via_crucis",
    "costeModo": "ap",
    "fuenteLinea": 247,
    "motivo": "Classes 0.14.md: VIA CRUCIS es AP (3 RC)."
  },
  {
    "clase": "guardian",
    "id": "el_sandwich_de_la_doble_muerte_de_historias_corrientes",
    "costeModo": "ap",
    "fuenteLinea": 259,
    "motivo": "Classes 0.14.md: EL SANDWICH... es AP (3 RC)."
  },
  {
    "clase": "guardian",
    "id": "dies_irae",
    "costeModo": "ap",
    "fuenteLinea": 276,
    "motivo": "Classes 0.14.md: DIES IRAE es AP (6 RC)."
  },
  {
    "clase": "guardian",
    "id": "santuario",
    "costeModo": "ap",
    "fuenteLinea": 284,
    "motivo": "Classes 0.14.md: SANTUARIO es AP (6 RC)."
  },
  {
    "clase": "cronomante",
    "id": "aceleracion",
    "costeModo": "ap",
    "fuenteLinea": 560,
    "motivo": "Classes 0.14.md: ACELERACIÓN del Cronomante es 1 AP (1 RC)."
  },
  {
    "clase": "cronomante",
    "id": "crescendo",
    "costeModo": "ap",
    "fuenteLinea": 575,
    "motivo": "Classes 0.14.md: CRESCENDO es 1 AP (1 RC)."
  },
  {
    "clase": "futurista",
    "id": "armamento_pesado",
    "costeModo": "ap",
    "fuenteLinea": 729,
    "motivo": "Classes 0.14.md: la pieza principal de ARMAMENTO PESADO es AP (3 RC)."
  },
  {
    "clase": "futurista",
    "id": "infraestructura_de_red",
    "costeModo": "ap",
    "fuenteLinea": 734,
    "motivo": "Classes 0.14.md: INFRAESTRUCTURA DE RED se lanza con AP (3 RC)."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "costeModo": "ap",
    "fuenteLinea": 739,
    "motivo": "Classes 0.14.md: IMPLANTES BIOTECNOLÓGICOS es 1 AP (3 RC)."
  },
  {
    "clase": "chaman",
    "id": "caverna",
    "costeModo": "ap",
    "fuenteLinea": 872,
    "motivo": "Classes 0.14.md: CAVERNA es AP (3 RC)."
  },
  {
    "clase": "chaman",
    "id": "camada",
    "costeModo": "as",
    "fuenteLinea": 880,
    "motivo": "Classes 0.14.md: CAMADA es AP (3 RC)."
  },
  {
    "clase": "chaman",
    "id": "gran_espiritu",
    "costeModo": "ap",
    "fuenteLinea": 894,
    "motivo": "Classes 0.14.md: GRAN ESPÍRITU es AP (6 RC)."
  },
  {
    "clase": "segador",
    "id": "vendaval",
    "costeModo": "ap",
    "fuenteLinea": 961,
    "motivo": "Classes 0.14.md: VENDAVAL es AP (1 RC)."
  },
  {
    "clase": "segador",
    "id": "transmigracion_del_alma",
    "costeModo": "ap",
    "fuenteLinea": 1018,
    "motivo": "Classes 0.14.md: TRANSMIGRACIÓN DEL ALMA es AP (6 RC)."
  },
  {
    "clase": "aberrante",
    "id": "depredacion",
    "costeModo": "ap",
    "fuenteLinea": 1473,
    "motivo": "Classes 0.14.md: DEPREDACIÓN es AP (1 RC)."
  },
  {
    "clase": "aberrante",
    "id": "pozo_afligidor",
    "costeModo": "ap",
    "fuenteLinea": 1499,
    "motivo": "Classes 0.14.md: POZO AFLIGIDOR es AP (1 RC)."
  },
  {
    "clase": "aberrante",
    "id": "tsunami",
    "costeModo": "ap",
    "fuenteLinea": 1549,
    "motivo": "Classes 0.14.md: TSUNAMI es AP (6 RC), no AP/AS alternativo."
  },
  {
    "clase": "cazador",
    "id": "vision_remota",
    "costeModo": "as",
    "fuenteLinea": 452,
    "motivo": "Classes 0.14.md: VISIÓN REMOTA es 1 AS (1 RC)."
  },
  {
    "clase": "cazador",
    "id": "fuego_de_apoyo",
    "costeModo": "as",
    "fuenteLinea": 482,
    "motivo": "Classes 0.14.md: FUEGO DE APOYO es AS o reacción (3 RC)."
  },
  {
    "clase": "guardian",
    "id": "omnipresencia",
    "costeModo": "as",
    "fuenteLinea": 229,
    "motivo": "Classes 0.14.md: OMNIPRESENCIA es AS (3 RC)."
  },
  {
    "clase": "cronomante",
    "id": "bucle_de_epoca",
    "costeModo": "as",
    "fuenteLinea": 541,
    "motivo": "Classes 0.14.md: BUCLE DE ÉPOCA es AS o reacción (1 RC)."
  },
  {
    "clase": "cronomante",
    "id": "ajuste_de_agujas",
    "costeModo": "as",
    "fuenteLinea": 586,
    "motivo": "Classes 0.14.md: AJUSTE DE AGUJAS es AS (1 RC)."
  },
  {
    "clase": "cronomante",
    "id": "solsticio",
    "costeModo": "as",
    "fuenteLinea": 645,
    "motivo": "Classes 0.14.md: SOLSTICIO es AS (6 RC)."
  },
  {
    "clase": "futurista",
    "id": "deus_ex_machina",
    "costeModo": "as",
    "fuenteLinea": 762,
    "motivo": "Classes 0.14.md: DEUS EX MACHINA se activa con AS (6 RC)."
  },
  {
    "clase": "segador",
    "id": "nigromancia",
    "costeModo": "as",
    "fuenteLinea": 1006,
    "motivo": "Classes 0.14.md: NIGROMANCIA es AS o reacción (3 RC)."
  },
  {
    "clase": "aberrante",
    "id": "pozo_aberrante",
    "costeModo": "as",
    "fuenteLinea": 1465,
    "motivo": "Classes 0.14.md: POZO ABERRANTE es AS (1 RC)."
  },
  {
    "clase": "velocista",
    "id": "tiempo_en_una_botella",
    "costeModo": "as",
    "fuenteLinea": 1667,
    "motivo": "Classes 0.14.md: TIEMPO EN UNA BOTELLA es AS o reacción (6 RC)."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 739,
    "motivo": "Classes 0.14.md: IMPLANTES no es un ataque 120 plano; el daño verdadero se declara aparte."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 739,
    "motivo": "La Fractura es requisito/limpieza propia, no un EE aplicado al enemigo."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 739,
    "motivo": "Elimina la firma EE enemiga huérfana tras quitar aplicaEE."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "estados",
    "valor": [],
    "fuenteLinea": 739,
    "motivo": "El efecto es daño verdadero + limpieza de Fractura propia, no aplicación de estados al foe."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "danoVerdadero",
    "valor": 120,
    "fuenteLinea": 739,
    "motivo": "Classes 0.14.md: 120 puntos de daño verdadero al objetivo fracturado."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "limpiaEEPropia",
    "valor": "fractura",
    "fuenteLinea": 739,
    "motivo": "Classes 0.14.md: elimina el estado de Fractura después del uso (Fractura propia/requisito)."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "utilidad",
    "valor": false,
    "fuenteLinea": 739,
    "motivo": "Es una habilidad de daño verdadero, no utilidad pura."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 739,
    "motivo": "Habilidad activa (1 AP, 3 RC)."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "dano",
    "valor": {
      "tipo": "perforante",
      "bas": 60,
      "agr": 90,
      "crit": 20
    },
    "fuenteLinea": 744,
    "motivo": "Classes 0.14.md: Crisálida es un ataque circular 3 de 60/90/20 Perforante."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "tipoDano",
    "valor": "perforante",
    "fuenteLinea": 744,
    "motivo": "Classes 0.14.md: Crisálida inflige daño Perforante."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 744,
    "motivo": "La Fractura 6 se aplica a sí mismo, no al enemigo."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 744,
    "motivo": "Elimina la firma EE enemiga; la Fractura propia se declara en ees."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "estados",
    "valor": [
      "fractura"
    ],
    "fuenteLinea": 744,
    "motivo": "Crisálida aplica Fractura 6 a sí mismo."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 744,
    "motivo": "Habilidad activa (AP o AS, 3 RC)."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "utilidad",
    "valor": false,
    "fuenteLinea": 744,
    "motivo": "Classes 0.14.md: Crisálida es ataque en área circular + auto-Fractura 6 + limpia otros EE."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "ees",
    "valor": [
      {
        "id": "fractura",
        "pot": 6,
        "auto": true
      }
    ],
    "fuenteLinea": 744,
    "motivo": "Classes 0.14.md: te aplica Fractura 6 a ti mismo."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "campo": "limpiaEEPropia",
    "valor": "todas_salvo_fractura",
    "fuenteLinea": 744,
    "motivo": "Classes 0.14.md: te quita todas las cargas de otros efectos, conservando Fractura."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "mergeSim": {
      "area": true,
      "areaForma": "circular", "areaTam": 3},
    "fuenteLinea": 744,
    "motivo": "Classes 0.14.md: Crisálida es área circular de 3 casillas."
  },
  {
    "clase": "futurista",
    "id": "piezas_de_armadura",
    "mergeSim": {
      "pieza": true,
      "piezaCambio": true
    },
    "fuenteLinea": 7494,
    "motivo": "La habilidad base es la pieza Repulsor; ocupa una ranura y cambiarla cuesta 1 RC sin acción."
  },
  {
    "clase": "futurista",
    "id": "adaptacion_refinada",
    "campo": "cat",
    "valor": "t1",
    "fuenteLinea": 700,
    "motivo": "Fix 8: Adaptación Refinada es PODER I; sin gate no debería dar ranura en Ánima 0."
  },
  {
    "clase": "futurista",
    "id": "adaptacion_refinada",
    "mergeSim": {
      "slots": 1
    },
    "fuenteLinea": 700,
    "motivo": "Adaptación Refinada: +1 ranura de pieza."
  },
  {
    "clase": "futurista",
    "id": "adaptacion_absoluta",
    "campo": "cat",
    "valor": "t2",
    "fuenteLinea": 737,
    "motivo": "Fix 8: Adaptación Absoluta es PODER II (Ánima 4)."
  },
  {
    "clase": "futurista",
    "id": "adaptacion_absoluta",
    "mergeSim": {
      "slots": 1
    },
    "fuenteLinea": 737,
    "motivo": "Adaptación Absoluta: +1 ranura de pieza."
  },
  {
    "clase": "futurista",
    "id": "prototipo_inestable",
    "campo": "cat",
    "valor": "t2",
    "fuenteLinea": 755,
    "motivo": "Fix 8: Prototipo Inestable es PODER II (Ánima 4)."
  },
  {
    "clase": "futurista",
    "id": "defensas_adaptativas",
    "campo": "sim",
    "valor": {
      "inmunidad": 1,
      "inmunidadInicioTurno": 1,
      "pieza": true
    },
    "fuenteLinea": 7554,
    "motivo": "Fix 8: Defensas Adaptativas no regala escudo 40; su Proyector concede 1 inmunidad (y la recupera al inicio del turno si no tiene)."
  },
  {
    "clase": "futurista",
    "id": "prototipos_de_robotica",
    "mergeSim": {
      "pieza": true
    },
    "fuenteLinea": 704,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "mergeSim": {
      "pieza": true
    },
    "fuenteLinea": 709,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "polimeros_aeroespaciales",
    "mergeSim": {
      "pieza": true
    },
    "fuenteLinea": 714,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "mergeSim": {
      "pieza": true
    },
    "fuenteLinea": 717,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "telemetria_avanzada",
    "campo": "sim",
    "valor": {
      "pieza": true,
      "bonoEEPot": 2,
      "usaMENenTEC": true
    },
    "fuenteLinea": 724,
    "motivo": "Pieza de telemetría: 1 RC → +2 cargas de EE; Precisión Giroscópica usa Mente como Técnica."
  },
  {
    "clase": "futurista",
    "id": "armamento_pesado",
    "mergeSim": {
      "pieza": true, "area": true, "areaForma": "circular", "areaTam": 1, "rango": 6},
    "fuenteLinea": 729,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "infraestructura_de_red",
    "mergeSim": {
      "pieza": true, "area": true, "areaForma": "circular", "areaTam": 4},
    "fuenteLinea": 734,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "implantes_biotecnologicos",
    "mergeSim": {
      "pieza": true
    },
    "fuenteLinea": 739,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "futurista",
    "id": "armadura_tecnica",
    "mergeSim": {
      "pieza": true, "area": true, "areaForma": "circular", "areaTam": 3},
    "fuenteLinea": 744,
    "motivo": "Es una pieza de armadura: ocupa ranura."
  },
  {
    "clase": "aberrante",
    "id": "pozo_afligidor",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 1499,
    "motivo": "El multi-EE se declara en ees; evita una aplicación duplicada de Parálisis."
  },
  {
    "clase": "aberrante",
    "id": "pozo_afligidor",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 1499,
    "motivo": "La firma EE única queda reemplazada por ees."
  },
  {
    "clase": "aberrante",
    "id": "pozo_afligidor",
    "campo": "ees",
    "valor": [
      {
        "id": "paralisis",
        "pot": 1
      },
      {
        "id": "terror",
        "pot": 1
      },
      {
        "id": "cansancio",
        "pot": 1
      },
      {
        "id": "paralisis",
        "pot": 1,
        "auto": true
      }
    ],
    "fuenteLinea": 1499,
    "motivo": "Classes 0.14.md: aplica Parálisis 1, Terror 1 y Cansancio 1 a ti y a otra criatura del pozo; el auto marca la copia propia."
  },
  {
    "clase": "aberrante",
    "id": "pozo_afligidor",
    "campo": "estados",
    "valor": [
      "paralisis",
      "terror",
      "cansancio"
    ],
    "fuenteLinea": 1499,
    "motivo": "Estados coherentes con el multi-EE."
  },
  {
    "clase": "aberrante",
    "id": "pozo_afligidor",
    "mergeSim": {
      "area": true
    },
    "fuenteLinea": 1499,
    "motivo": "El efecto alcanza a otra criatura en el Pozo: área."
  },
  {
    "clase": "destructor",
    "id": "rabia_descontrolada",
    "campo": "activa",
    "valor": false,
    "fuenteLinea": 346,
    "motivo": "Classes 0.14.md: RABIA DESCONTROLADA es una reacción al quedar expuesto, no una activa."
  },
  {
    "clase": "destructor",
    "id": "rabia_descontrolada",
    "campo": "trigger",
    "valor": "al_quedar_expuesto",
    "fuenteLinea": 346,
    "motivo": "Classes 0.14.md: se dispara al quedar expuesto."
  },
  {
    "clase": "destructor",
    "id": "rabia_descontrolada",
    "mergeSim": {
      "curacion": 40,
      "imbuir": {
        "danoExtra": 30,
        "tipo": "contundente"
      }
    },
    "fuenteLinea": 346,
    "motivo": "La reacción cura 40 PS e imbuye el arma: +30 contundente al impactar."
  },
  {
    "clase": "cronomante",
    "id": "pausa",
    "campo": "trigger",
    "valor": "al_aplicar_paralisis",
    "fuenteLinea": 635,
    "motivo": "Classes 0.14.md: PAUSA se lanza al aplicar Parálisis (o AS)."
  },
  {
    "clase": "cronomante",
    "id": "pausa",
    "campo": "aplicaEE",
    "valor": "paralisis",
    "fuenteLinea": 635,
    "motivo": "Firma EE de Parálisis explícita."
  },
  {
    "clase": "cronomante",
    "id": "pausa",
    "campo": "ee",
    "valor": {
      "id": "paralisis",
      "pot": 2
    },
    "fuenteLinea": 635,
    "motivo": "Classes 0.14.md: refuerza la Parálisis aplicada (potencia 2)."
  },
  {
    "clase": "destructor",
    "id": "golpe_devastador",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 327,
    "motivo": "Classes 0.14.md: GOLPE DEVASTADOR es un imbuido, no un ataque standalone 30/45/60."
  },
  {
    "clase": "destructor",
    "id": "golpe_devastador",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 327,
    "motivo": "Imbuido activo."
  },
  {
    "clase": "destructor",
    "id": "golpe_devastador",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 327,
    "motivo": "Se aplica de forma instantánea al ataque."
  },
  {
    "clase": "destructor",
    "id": "golpe_devastador",
    "campo": "coste",
    "valor": {
      "rc": 1
    },
    "fuenteLinea": 327,
    "motivo": "Classes 0.14.md: imbuido, 1 RC."
  },
  {
    "clase": "destructor",
    "id": "golpe_devastador",
    "campo": "aplicaEE",
    "valor": "herida",
    "fuenteLinea": 327,
    "motivo": "El imbuido aplica Herida 1."
  },
  {
    "clase": "destructor",
    "id": "golpe_devastador",
    "mergeSim": {
      "imbuir": {
        "danoExtra": 50,
        "tipo": "perforante",
        "ee": "herida",
        "eePot": 1
      }
    },
    "fuenteLinea": 327,
    "motivo": "Contrato de imbuido on-hit: +50 perforante y Herida 1 al impactar con el arma."
  },
  {
    "clase": "guardian",
    "id": "golpe_del_juicio",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 190,
    "motivo": "Classes 0.14.md: GOLPE DEL JUICIO es imbuido, no ataque standalone."
  },
  {
    "clase": "guardian",
    "id": "golpe_del_juicio",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 190,
    "motivo": "Imbuido activo."
  },
  {
    "clase": "guardian",
    "id": "golpe_del_juicio",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 190,
    "motivo": "Se aplica de forma instantánea al ataque."
  },
  {
    "clase": "guardian",
    "id": "golpe_del_juicio",
    "campo": "coste",
    "valor": {
      "ap": 1,
      "as": 1,
      "rc": 1,
      "alternativa": true
    },
    "fuenteLinea": 190,
    "motivo": "Lanzamiento AP o AS (alternativa), nunca AP+AS, 1 RC."
  },
  {
    "clase": "guardian",
    "id": "golpe_del_juicio",
    "mergeSim": {
      "imbuir": {
        "danoExtra": 40,
        "tipo": "arcano"
      }
    },
    "fuenteLinea": 190,
    "motivo": "Contrato de imbuido on-hit: +40 arcano al impactar con el arma."
  },
  {
    "clase": "guardian",
    "id": "justicia_desde_el_cielo",
    "campo": "dano",
    "valor": {
      "tipo": "arcano",
      "plano": 60
    },
    "fuenteLinea": 240,
    "motivo": "Classes 0.14.md: 60 de daño arcano SOLO si el objetivo falla la tirada de Voluntad."
  },
  {
    "clase": "guardian",
    "id": "justicia_desde_el_cielo",
    "campo": "coste",
    "valor": {
      "ap": 1,
      "as": 1,
      "rc": 3,
      "alternativa": true
    },
    "fuenteLinea": 240,
    "motivo": "Classes 0.14.md: AP o AS, 3 RC."
  },
  {
    "clase": "guardian",
    "id": "justicia_desde_el_cielo",
    "campo": "sim",
    "valor": {
      "area": true,
      "areaForma": "circular",
      "requiereVuelo": true,
      "consumeVuelo": true,
      "volCheck": true,
      "provoca": true,
      "danoSiFallaVol": 60,
      "tipoDano": "arcano",
      "curacionSiAP": 60
    },
    "fuenteLinea": 240,
    "motivo": "Efecto real: exige estar volando, deja de volar, el objetivo resiste VOL; si falla recibe 60 arcano y queda Provocado. Con AP sana 60 PS a los aliados del área (auto-curación en 1v1)."
  },
  {
    "clase": "guardian",
    "id": "fronteras_del_eden",
    "campo": "sim",
    "valor": {
      "replicaCuracion": true,
      "reaccion": true,
      "iniciativaSiAP": 1
    },
    "fuenteLinea": 218,
    "motivo": "Replica cualquier recuperación AG/PS recibida (sin curación default 35); como AP otorga +1 contador de iniciativa."
  },
  {
    "clase": "segador",
    "id": "filo_mortuorio",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 944,
    "motivo": "Classes 0.14.md: FILO MORTUORIO es imbuido, no ataque standalone."
  },
  {
    "clase": "segador",
    "id": "filo_mortuorio",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 944,
    "motivo": "Imbuido activo."
  },
  {
    "clase": "segador",
    "id": "filo_mortuorio",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 944,
    "motivo": "Se aplica de forma instantánea al ataque."
  },
  {
    "clase": "segador",
    "id": "filo_mortuorio",
    "campo": "coste",
    "valor": {
      "rc": 1
    },
    "fuenteLinea": 944,
    "motivo": "Classes 0.14.md: imbuido, 1 RC."
  },
  {
    "clase": "segador",
    "id": "filo_mortuorio",
    "mergeSim": {
      "imbuir": {
        "danoExtra": 40,
        "tipo": "quimico"
      }
    },
    "fuenteLinea": 944,
    "motivo": "Contrato de imbuido on-hit: +40 químico al impactar con el arma."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 1480,
    "motivo": "Classes 0.14.md: GARRAS TERRIBLES es imbuido, no ataque standalone."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 1480,
    "motivo": "Imbuido activo."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 1480,
    "motivo": "Se aplica de forma instantánea al ataque."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "campo": "coste",
    "valor": {
      "rc": 1
    },
    "fuenteLinea": 1480,
    "motivo": "Classes 0.14.md: imbuido, 1 RC."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 1480,
    "motivo": "Classes 0.14.md: Garras Terribles no aplica Terror; añade +30 químico y RdE +3."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 1480,
    "motivo": "Classes 0.14.md: elimina la firma Terror inventada; el bono es Refuerzo de Efecto +3."
  },
  {
    "clase": "aberrante",
    "id": "garras_terribles",
    "mergeSim": {
      "bonoEEPot": 3,
      "imbuir": {
        "danoExtra": 30,
        "tipo": "quimico"
      }
    },
    "fuenteLinea": 1480,
    "motivo": "Contrato canónico: +30 químico imbuido y Refuerzo de Efecto +3 (sin Terror)."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 717,
    "motivo": "Classes 0.14.md: TERMODINÁMICA APLICADA es una pieza/imbuido, no un ataque standalone."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 717,
    "motivo": "Pieza activa."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 717,
    "motivo": "Se aplica de forma instantánea al ataque simple."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "campo": "coste",
    "valor": {
      "rc": 1
    },
    "fuenteLinea": 717,
    "motivo": "Classes 0.14.md: supeditado a un ataque simple, 1 RC."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "mergeSim": {
      "imbuir": {
        "danoExtra": 30,
        "tipo": "fuego"
      }
    },
    "fuenteLinea": 717,
    "motivo": "Contrato de imbuido on-hit: +30 fuego al impactar con el arma."
  },
  {
    "clase": "cronomante",
    "id": "anacronismo",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 628,
    "motivo": "Classes 0.14.md: ANACRONISMO potencia un ataque, no es un ataque standalone."
  },
  {
    "clase": "cronomante",
    "id": "anacronismo",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 628,
    "motivo": "Potenciación activa."
  },
  {
    "clase": "cronomante",
    "id": "anacronismo",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 628,
    "motivo": "Se anuncia antes del ataque: instantáneo."
  },
  {
    "clase": "cronomante",
    "id": "anacronismo",
    "campo": "coste",
    "valor": {
      "rc": 3
    },
    "fuenteLinea": 628,
    "motivo": "Classes 0.14.md: 3 RC."
  },
  {
    "clase": "cronomante",
    "id": "anacronismo",
    "campo": "trigger",
    "borrar": true,
    "fuenteLinea": 628,
    "motivo": "Deja de ser un trigger instantáneo para ser un imbuido activo."
  },
  {
    "clase": "cronomante",
    "id": "anacronismo",
    "campo": "sim",
    "valor": {
      "anacronismo": {
        "basPorInit": 10,
        "agrPorInit": 15,
        "max": 3
      }
    },
    "fuenteLinea": 132,
    "motivo": "Fix 11: Anacronismo consume hasta 3 puntos del contador de iniciativa y añade +10 Bas / +15 Agr por punto al siguiente ataque (no es un imbuido fijo de +35)."
  },
  {
    "clase": "cronomante",
    "id": "bucle_de_epoca",
    "mergeSim": {
      "bucleEpoca": true
    },
    "fuenteLinea": 541,
    "motivo": "Bucle de Época: guarda una acción y permite repetirla conservando la tirada."
  },
  {
    "clase": "cronomante",
    "id": "aceleracion",
    "mergeSim": {
      "accionASExtra": true
    },
    "fuenteLinea": 560,
    "motivo": "Aceleración: concede una Acción Secundaria natural al objetivo."
  },
  {
    "clase": "cronomante",
    "id": "en_punto",
    "mergeSim": {
      "contadorIniciativa": 2
    },
    "fuenteLinea": 578,
    "motivo": "En Punto: +2 puntos de iniciativa."
  },
  {
    "clase": "cronomante",
    "id": "ajuste_de_agujas",
    "mergeSim": {
      "iniciativaEnemiga": 1
    },
    "fuenteLinea": 586,
    "motivo": "Ajuste de Agujas: reduce 1+X la iniciativa del enemigo sacrificando la propia."
  },
  {
    "clase": "cronomante",
    "id": "prorroga",
    "mergeSim": {
      "prorrogaEE": true
    },
    "fuenteLinea": 617,
    "motivo": "Prórroga: extiende un turno más un efecto de estado que fuera a expirar."
  },
  {
    "clase": "cronomante",
    "id": "reverberacion",
    "mergeSim": {
      "reverberacion": true
    },
    "fuenteLinea": 617,
    "motivo": "Reverberación: guarda una acción para repetirla después."
  },
  {
    "clase": "cronomante",
    "id": "crescendo",
    "mergeSim": {
      "crescendo": true
    },
    "fuenteLinea": 575,
    "motivo": "Crescendo: 20 daño y Parálisis por cada punto del contador de rondas."
  },
  {
    "clase": "cronomante",
    "id": "solsticio",
    "mergeSim": {
      "solsticio": true
    },
    "fuenteLinea": 645,
    "motivo": "Solsticio: la criatura con más iniciativa juega un turno adicional en la mitad de su iniciativa."
  },
  {
    "clase": "cronomante",
    "id": "equinoccio",
    "mergeSim": {
      "anulaTurno": true
    },
    "fuenteLinea": 650,
    "motivo": "Equinoccio: anula el siguiente turno de una criatura paralizada."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 434,
    "motivo": "Classes 0.14.md: FIJAR OBJETIVO es instantáneo previo a un ataque, no un ataque standalone."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "coste",
    "valor": {
      "rc": 1
    },
    "fuenteLinea": 434,
    "motivo": "Classes 0.14.md: instantáneo previo a un ataque, 1 RC."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "instant",
    "valor": true,
    "fuenteLinea": 434,
    "motivo": "Se lanza de forma instantánea antes del ataque."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 434,
    "motivo": "Habilidad activa."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "aplicaEE",
    "valor": "marca",
    "fuenteLinea": 434,
    "motivo": "El ataque fijado aplica Marca."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "ee",
    "valor": {
      "id": "marca",
      "pot": 1
    },
    "fuenteLinea": 434,
    "motivo": "Firma EE Marca 1."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "sim",
    "valor": {
      "reaccion": true,
      "ignoraEscudo": true,
      "ignoraEscudoProximo": true
    },
    "fuenteLinea": 434,
    "motivo": "Fix 9: el Cazador no tiene imbuido +20. Fijar Objetivo solo marca y hace que el siguiente ataque ignore escudos."
  },
  {
    "clase": "cazador",
    "id": "ataque_penetrante",
    "campo": "sim",
    "valor": {
      "ignoraEscudo": true,
      "ignoraEscudoSoloMarca": true
    },
    "fuenteLinea": 474,
    "motivo": "Atraviesa resistencias y escudos solo contra objetivos Marcados; no es área."
  },
  {
    "clase": "segador",
    "id": "sembrado",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 929,
    "motivo": "Classes 0.14.md: SEMBRADO prepara Semillas de Alma, no realiza un ataque 30/45/60."
  },
  {
    "clase": "segador",
    "id": "sembrado",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 929,
    "motivo": "Habilidad activa."
  },
  {
    "clase": "segador",
    "id": "sembrado",
    "campo": "utilidad",
    "valor": true,
    "fuenteLinea": 929,
    "motivo": "Utilidad de preparación de almas."
  },
  {
    "clase": "segador",
    "id": "sembrado",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 929,
    "motivo": "Fix 10: Sembrado no aplica Terror directo; la cosecha lo añade al siguiente ataque (imbuir)."
  },
  {
    "clase": "segador",
    "id": "sembrado",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 929,
    "motivo": "Fix 10: el Terror 1 viaja en el imbuido de la cosecha, no como EE inmediata."
  },
  {
    "clase": "segador",
    "id": "sembrado",
    "campo": "sim",
    "valor": {
      "terror": true,
      "almas": 3,
      "imbuir": {
        "danoExtra": 40,
        "tipo": "quimico",
        "ee": "terror",
        "eePot": 1
      }
    },
    "fuenteLinea": 929,
    "motivo": "Fix 10: Sembrado concede 3 Almas Brotadas directamente (0.14, sin maduración); cortar una semilla da +40 químico imbuido y Terror 1."
  },
  {
    "clase": "aberrante",
    "id": "tsunami",
    "campo": "dano",
    "borrar": true,
    "fuenteLinea": 1549,
    "motivo": "Classes 0.14.md: TSUNAMI extiende el Pozo y absorbe EE; no es un ataque 30 plano."
  },
  {
    "clase": "aberrante",
    "id": "tsunami",
    "campo": "activa",
    "valor": true,
    "fuenteLinea": 1549,
    "motivo": "Habilidad activa."
  },
  {
    "clase": "aberrante",
    "id": "tsunami",
    "campo": "utilidad",
    "valor": true,
    "fuenteLinea": 1549,
    "motivo": "Utilidad de zona/limpieza, no ataque."
  },
  {
    "clase": "aberrante",
    "id": "tsunami",
    "campo": "limpiaEEPropia",
    "valor": "todas",
    "fuenteLinea": 1549,
    "motivo": "Classes 0.14.md: absorbes los Efectos de Estado de todas las criaturas."
  },
  {
    "clase": "aberrante",
    "id": "tsunami",
    "mergeSim": {
      "curacion": 50,
      "escudo": 40,
      "area": true
    },
    "fuenteLinea": 1549,
    "motivo": "Contrato de zona: cura 50, otorga escudo 40 y cubre el campo (área)."
  },
  {
    "clase": "cazador",
    "id": "precision_sobrehumana",
    "mergeSim": {
      "critUmbralMenos": 1
    },
    "fuenteLinea": 431,
    "motivo": "Reduce en 1 los éxitos necesarios para crítico; hook ejecutable en 1v1."
  },
  {
    "clase": "cazador",
    "id": "marca_del_cazador",
    "mergeSim": {
      "marcaEnCritico": true
    },
    "fuenteLinea": 449,
    "motivo": "Los críticos del cazador aplican Marca 1; hook ejecutable en 1v1."
  },
  {
    "clase": "velocista",
    "id": "hiperactividad",
    "mergeSim": {
      "bonoIniciativa": 1
    },
    "fuenteLinea": 1636,
    "motivo": "Las acciones de movimiento no consumen el máximo; se modela como +1 iniciativa/acción."
  },
  {
    "clase": "velocista",
    "id": "juego_de_pies",
    "mergeSim": {
      "proficiencia": "AGI"
    },
    "fuenteLinea": 1650,
    "motivo": "Hook de proficiencia AGI para el contador de combinación."
  },
  {
    "clase": "guardian",
    "id": "aureola",
    "mergeSim": {
      "bonoIniciativa": 1
    },
    "fuenteLinea": 215,
    "motivo": "Aureola: +1 éxito de iniciativa (hook bonoIniciativa)."
  },
  {
    "clase": "guardian",
    "id": "halo",
    "mergeSim": {
      "haloRC": 3
    },
    "fuenteLinea": 268,
    "motivo": "Halo: cada 3 RC gastados otorgan 1 inmunidad (hook haloRC)."
  },
  {
    "clase": "guardian",
    "id": "providencia",
    "mergeSim": {
      "providenciaTransfiereInm": true
    },
    "fuenteLinea": 275,
    "motivo": "Guardián: el exceso de inmunidades (>3) se transfiere al aliado más herido."
  },
  {
    "clase": "destructor",
    "id": "imparable",
    "campo": "cat",
    "valor": "t1",
    "fuenteLinea": 340,
    "motivo": "Gates de Ánima: Imparable es PODER I y no debe estar activo en Ánima 0."
  },
  {
    "clase": "destructor",
    "id": "quebradizo",
    "campo": "cat",
    "valor": "t1",
    "fuenteLinea": 346,
    "motivo": "Gates de Ánima: Quebradizo es PODER I y no debe estar activo en Ánima 0."
  },
  {
    "clase": "destructor",
    "id": "artesano_de_la_destruccion",
    "campo": "cat",
    "valor": "t1",
    "fuenteLinea": 352,
    "motivo": "Gates de Ánima: Artesano de la Destrucción es PODER I."
  },
  {
    "clase": "destructor",
    "id": "ricochet",
    "campo": "cat",
    "valor": "t2",
    "fuenteLinea": 360,
    "motivo": "Gates de Ánima: Ricochet es PODER II (Ánima 4)."
  },
  {
    "clase": "destructor",
    "id": "ira_acumulada",
    "campo": "cat",
    "valor": "t2",
    "fuenteLinea": 384,
    "motivo": "Gates de Ánima: Ira Acumulada es PODER II (Ánima 4)."
  },
  {
    "clase": "destructor",
    "id": "ira_acumulada",
    "mergeSim": {
      "iraPorImpacto": {
        "max": 6,
        "agrPorCarga": 15
      }
    },
    "fuenteLinea": 384,
    "motivo": "Ira acumulada: +1 carga por impacto, consumida en Agravado/Crítico por +15 daño."
  },
  {
    "clase": "destructor",
    "id": "imparable",
    "mergeSim": {
      "inmuneDerribo": true
    },
    "fuenteLinea": 340,
    "motivo": "Imparable: nunca queda derribado (hook inmuneDerribo en choque de FUE)."
  },
  {
    "clase": "cazador",
    "id": "ojo_de_rapaz",
    "mergeSim": {
      "ojoDeRapaz": true
    },
    "fuenteLinea": 494,
    "motivo": "Ojo de Rapaz: un crítico con el doble del umbral añade otro crítico."
  },
  {
    "clase": "cazador",
    "id": "refuerzo_de_tirador",
    "mergeSim": {
      "refuerzoTirador": 2
    },
    "fuenteLinea": 488,
    "motivo": "Refuerzo de Tirador: +2 potencia de EE por la espalda o contra Expuesto."
  },
  {
    "clase": "cronomante",
    "id": "tempo",
    "mergeSim": {
      "tempoPar": {
        "bonoBas": 20,
        "paralisisExtra": 2
      }
    },
    "fuenteLinea": 602,
    "motivo": "Tempo: en ciclos pares +20 daño y +2 potencia de Parálisis."
  },
  {
    "clase": "cronomante",
    "id": "estasis",
    "mergeSim": {
      "estasisDobleReduccion": true
    },
    "fuenteLinea": 583,
    "motivo": "Estasis: duplica la reducción de iniciativa contra un objetivo paralizado."
  },
  {
    "clase": "cronomante",
    "id": "fisura",
    "mergeSim": {
      "fisuraInicNegativa": 30
    },
    "fuenteLinea": 594,
    "motivo": "Fisura: 30 × |iniciativa| arcano cuando la iniciativa del objetivo queda < 0."
  },
  {
    "clase": "cronomante",
    "id": "fundicion_temporal",
    "mergeSim": {
      "fundicionTemporal": true
    },
    "fuenteLinea": 597,
    "motivo": "Fundición Temporal: 1 RC por una acción AS adicional por turno."
  },
  {
    "clase": "futurista",
    "id": "armadura_dermica",
    "mergeSim": {
      "bonoRS": 20
    },
    "fuenteLinea": 688,
    "motivo": "Armadura Dérmica: +20 RS al pool (solo modo Carbono)."
  },
  {
    "clase": "chaman",
    "id": "tandem",
    "mergeSim": {
      "tandemFamiliar": true
    },
    "fuenteLinea": 809,
    "motivo": "Tándem: el familiar golpea (35 arcano + Marca) una vez por turno."
  },
  {
    "clase": "chaman",
    "id": "sinergia",
    "mergeSim": {
      "sinergiaFamiliar": true
    },
    "fuenteLinea": 846,
    "motivo": "Sinergia: el Tándem familiar no cuesta RC."
  },
  {
    "clase": "chaman",
    "id": "transfusion_animica",
    "campo": "sim",
    "valor": {
      "transfusionAnimica": true
    },
    "fuenteLinea": 843,
    "motivo": "Fix 7: Transfusión Anímica cura al Chamán/aliados el daño BÁSICO del Familiar; solo curar a un aliado (no al Chamán) consume 1 inmunidad."
  },
  {
    "clase": "segador",
    "id": "hambre_espectral",
    "mergeSim": {
      "curaPorTerror": 10
    },
    "fuenteLinea": 955,
    "motivo": "Hambre Espectral: cura al dañar objetivos con Terror (máx. 30 PS)."
  },
  {
    "clase": "segador",
    "id": "psicopompo",
    "mergeSim": {
      "psicopompo": true
    },
    "fuenteLinea": 1013,
    "motivo": "Psicopompo: el daño químico ignora RS y aplica Debilidad contra Terror."
  },
  {
    "clase": "segador",
    "id": "necropolis",
    "mergeSim": {
      "necropolis": true
    },
    "fuenteLinea": 986,
    "motivo": "Necrópolis: sobrevive una vez a daño letal con 1 PS."
  },
  {
    "clase": "aberrante",
    "id": "tentaculos",
    "mergeSim": {
      "desarmadoQuimicoCON": true
    },
    "fuenteLinea": 1462,
    "motivo": "Tentáculos usa CON solo para el daño desarmado químico; las tiradas de TEC usan TEC."
  },
  {
    "clase": "aberrante",
    "id": "contagio",
    "mergeSim": {
      "contagio": true
    },
    "fuenteLinea": 1509,
    "motivo": "Contagio: al impactar transfiere 1 contador de una EE propia al rival."
  },
  {
    "clase": "velocista",
    "id": "elegancia",
    "mergeSim": {
      "comboVentaja": {
        "max": 6
      }
    },
    "fuenteLinea": 1647,
    "motivo": "Elegancia: el contador de combo otorga ventaja y crece hasta 6."
  },
  {
    "clase": "velocista",
    "id": "hiperactividad",
    "mergeSim": {
      "extraMaxAA": 1
    },
    "fuenteLinea": 1636,
    "motivo": "Hiperactividad: +1 acción adicional comprable por turno (además de iniciativa)."
  },
  {
    "clase": "velocista",
    "id": "vibracion",
    "mergeSim": {
      "vibracionAG": 10
    },
    "fuenteLinea": 1594,
    "motivo": "Vibración: recupera 10 AG al esquivar con éxito."
  },
  {
    "clase": "guardian",
    "id": "bendicion",
    "mergeSim": {
      "inmunidad": 1
    },
    "fuenteLinea": 190,
    "motivo": "Bendición otorga 1 inmunidad acumulable."
  },
  {
    "clase": "guardian",
    "id": "santuario",
    "mergeSim": {
      "inmunidad": 3,
      "curacion": 50
    },
    "fuenteLinea": 284,
    "motivo": "Santuario: 3 inmunidades y 50 PS curados."
  },
  {
    "clase": "futurista",
    "id": "defensas_adaptativas",
    "mergeSim": {
      "inmunidad": 1
    },
    "fuenteLinea": 711,
    "motivo": "Defensas Adaptativas otorgan 1 inmunidad."
  },
  {
    "clase": "chaman",
    "id": "familiar_espiritual",
    "campo": "sim",
    "valor": {
      "invocacion": true,
      "reaccion": true,
      "inmunidad": 3
    },
    "fuenteLinea": 809,
    "motivo": "Familiar: invoca y otorga 3 inmunidades (sin escudo falso)."
  },
  {
    "clase": "destructor",
    "id": "arremetida_imparable",
    "campo": "sim",
    "valor": {
      "destruyeInmunidad": true,
      "rompeEscudo": true
    },
    "fuenteLinea": 495,
    "motivo": "Arremetida Imparable destruye inmunidad y rompe escudos."
  },
  {
    "clase": "guardian",
    "id": "tentacion_oscura",
    "campo": "sim",
    "valor": {
      "rompeEscudoPropio": true
    },
    "fuenteLinea": 253,
    "motivo": "Tentación Oscura destruye los escudos propios y los convierte en daño arcano."
  },
  {
    "clase": "futurista",
    "id": "prototipos_de_robotica",
    "campo": "sim",
    "valor": {
      "rango": 2
    },
    "fuenteLinea": 702,
    "motivo": "Torreta/Filo incandescente son ataques, no generadores de escudo."
  },
  {
    "clase": "velocista",
    "id": "tag",
    "campo": "sim",
    "valor": {
      "reaccion": true
    },
    "fuenteLinea": 1641,
    "motivo": "Tag es un golpe de combo, no un área: no debe anular la esquiva."
  },
  {
    "clase": "segador",
    "id": "aqueronte",
    "mergeSim": {
      "consumeAlmasBono": 20, "areaForma": "libre", "areaTam": 6},
    "fuenteLinea": 995,
    "motivo": "Consume hasta 3 Almas Brotadas para +20 daño básico cada una."
  },
  {
    "clase": "segador",
    "id": "dia_del_juicio",
    "campo": "danoVerdadero",
    "valor": 50,
    "fuenteLinea": 1024,
    "motivo": "Los espectros atacan con daño químico 50."
  },
  {
    "clase": "segador",
    "id": "dia_del_juicio",
    "mergeSim": {
      "terror": true,
      "reaccion": true,
      "danoVerdaderoPorAlma": 25
    },
    "fuenteLinea": 1024,
    "motivo": "Cada Alma Brotada consumida añade daño de espectro."
  },
  {
    "clase": "segador",
    "id": "almud",
    "campo": "sim",
    "valor": {
      "almasPorMuerte": true
    },
    "fuenteLinea": 958,
    "motivo": "Fix 10: Almud no regala almas iniciales; genera un Alma Brotada cuando una criatura cae por debajo de 1 PS."
  },
  {
    "clase": "velocista",
    "id": "esquive_perfecto",
    "mergeSim": {
      "ventajaDef": 1
    },
    "fuenteLinea": 3744,
    "motivo": "Esquive Perfecto: +1 ventaja defensiva al esquivar."
  },
  {
    "clase": "aberrante",
    "id": "cuerpo_fluido",
    "mergeSim": {
      "ventajaDef": 1,
      "curacion": 30
    },
    "fuenteLinea": 3416,
    "motivo": "Cuerpo Fluido: +1 ventaja defensiva y cura 30 PS al esquivar."
  },
  // ── Futurista: auditoría canónica 1-a-1 contra Classes 0.14.md ─────────
  {
    "clase": "futurista",
    "id": "piezas_de_armadura",
    "mergeSim": { "area": false },
    "fuenteLinea": 674,
    "motivo": "Classes 0.14.md: Repulsor es CAC (rango 1, objetivo único), no área."
  },
  {
    "clase": "futurista",
    "id": "prototipos_de_robotica",
    "mergeSim": { "pieza": true, "rango": 2 },
    "fuenteLinea": 686,
    "motivo": "Restaura sim.pieza=true en Prototipos de Robótica."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "campo": "dano",
    "valor": { "tipo": "hielo", "bas": 50, "agr": 15, "crit": 20 },
    "fuenteLinea": 698,
    "motivo": "Classes 0.14.md: Cañón de Nitrógeno Líquido inflige 50/15/20 Hielo."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "campo": "tipoDano",
    "valor": "hielo",
    "fuenteLinea": 698,
    "motivo": "Classes 0.14.md: daño de tipo Hielo."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "campo": "ee",
    "valor": { "id": "paralisis", "pot": 1 },
    "fuenteLinea": 698,
    "motivo": "Classes 0.14.md: aplica Parálisis 1 (no Marca)."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "campo": "aplicaEE",
    "valor": "paralisis",
    "fuenteLinea": 698,
    "motivo": "Classes 0.14.md: aplica Parálisis 1."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "campo": "estados",
    "valor": ["paralisis"],
    "fuenteLinea": 698,
    "motivo": "Classes 0.14.md: Parálisis 1."
  },
  {
    "clase": "futurista",
    "id": "ingenieria_improvisada",
    "mergeSim": { "area": false, "rango": 1, "pieza": true, "consumeFracturaAParalisis": 2 },
    "fuenteLinea": 698,
    "motivo": "Classes 0.14.md: Cañón de Nitrógeno Líquido es objetivo único rango 1 y consume Fractura en +2 Parálisis/carga."
  },
  {
    "clase": "futurista",
    "id": "termodinamica_aplicada",
    "mergeSim": { "pieza": true, "imbuir": { "basExtra": 20, "agrExtra": 30, "danoExtra": 30 } },
    "fuenteLinea": 710,
    "motivo": "Classes 0.14.md: Potenciación Armamentística añade +20 Bas y +30 Agr en el tipo del arma."
  },
  {
    "clase": "futurista",
    "id": "telemetria_avanzada",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 717,
    "motivo": "Elimina firma EE espuria del texto de ejemplo ('2 cargas de Fractura')."
  },
  {
    "clase": "futurista",
    "id": "telemetria_avanzada",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 717,
    "motivo": "Calibre Ajustable potencia EE de otro ataque (+2), no aplica EE directa."
  },
  {
    "clase": "futurista",
    "id": "armamento_pesado",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 729,
    "motivo": "Classes 0.14.md: Andanada tiene Efectos: ninguno (Fractura 3 era de Rayo Pectoral)."
  },
  {
    "clase": "futurista",
    "id": "armamento_pesado",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 729,
    "motivo": "Classes 0.14.md: Andanada no aplica EE."
  },
  {
    "clase": "futurista",
    "id": "armamento_pesado",
    "campo": "estados",
    "valor": [],
    "fuenteLinea": 729,
    "motivo": "Classes 0.14.md: Andanada no aplica EE."
  },
  {
    "clase": "futurista",
    "id": "armamento_pesado",
    "mergeSim": { "area": true, "areaForma": "circular", "rango": 6, "pieza": true, "areaTam": 1},
    "fuenteLinea": 729,
    "motivo": "Classes 0.14.md: Andanada es área circular de 2 casillas."
  },
  {
    "clase": "futurista",
    "id": "infraestructura_de_red",
    "campo": "ee",
    "valor": { "id": "fractura", "pot": 6 },
    "fuenteLinea": 734,
    "motivo": "Classes 0.14.md: Marca Orbital aplica Fractura 6 (no Marca 1)."
  },
  {
    "clase": "futurista",
    "id": "infraestructura_de_red",
    "campo": "aplicaEE",
    "valor": "fractura",
    "fuenteLinea": 734,
    "motivo": "Classes 0.14.md: Marca Orbital aplica Fractura 6."
  },
  {
    "clase": "futurista",
    "id": "infraestructura_de_red",
    "campo": "estados",
    "valor": ["fractura"],
    "fuenteLinea": 734,
    "motivo": "Classes 0.14.md: Marca Orbital aplica Fractura 6."
  },
  {
    "clase": "futurista",
    "id": "infraestructura_de_red",
    "mergeSim": { "area": true, "areaForma": "circular", "pieza": true, "areaTam": 4},
    "fuenteLinea": 734,
    "motivo": "Classes 0.14.md: Marca Orbital es área circular de 3 casillas."
  },
  // ── Formas canónicas de área (Circular 75%, Semicircular 65%, Cónico 50%, Lineal 50%, Libre 40%) ─

  { "clase": "chaman", "id": "caverna", "mergeSim": { "areaForma": "circular", "areaTam": 1 }, "fuenteLinea": 0, "motivo": "Classes 0.14.md: Area circular 1 casillas." },
  { "clase": "destructor", "id": "pisoton_sismico", "mergeSim": { "areaForma": "semicircular", "areaTam": 3}, "fuenteLinea": 244, "motivo": "Classes 0.14.md: Pisotón Sísmico es Semicircular." },
  { "clase": "destructor", "id": "palmada_sonica", "mergeSim": { "areaForma": "conico", "areaTam": 4}, "fuenteLinea": 252, "motivo": "Classes 0.14.md: Palmada Sónica es Cónico." },
  { "clase": "guardian", "id": "aleteo_majestuoso", "mergeSim": { "areaForma": "conico", "areaTam": 3}, "fuenteLinea": 420, "motivo": "Classes 0.14.md: Aleteo Majestuoso es Cónico (Circular si está volando)." },
  { "clase": "guardian", "id": "alas_doradas", "mergeSim": { "areaForma": "circular", "areaTam": 1}, "fuenteLinea": 428, "motivo": "Classes 0.14.md: Alas Doradas es Circular." },
  { "clase": "guardian", "id": "justicia_desde_el_cielo", "mergeSim": { "areaForma": "circular", "area": true, "areaTam": 3}, "fuenteLinea": 407, "motivo": "Classes 0.14.md: Justicia desde el Cielo es Circular." },
  { "clase": "guardian", "id": "omnipresencia", "mergeSim": { "areaForma": "circular", "areaTam": 1}, "fuenteLinea": 470, "motivo": "Classes 0.14.md: Omnipresencia es Circular." },
  { "clase": "guardian", "id": "el_sandwich_de_la_doble_muerte_de_historias_corrientes", "mergeSim": { "areaForma": "lineal", "areaTam": 9, "areaAncho": 1}, "fuenteLinea": 476, "motivo": "Classes 0.14.md: El Sándwich es Lineal." },
  { "clase": "chaman", "id": "aullido_profano", "mergeSim": { "areaForma": "semicircular", "areaTam": 2}, "fuenteLinea": 861, "motivo": "Classes 0.14.md: Aullido Profano es Semicircular." },
  { "clase": "segador", "id": "granjero_de_aura", "mergeSim": { "areaForma": "circular", "areaTam": 3}, "fuenteLinea": 997, "motivo": "Classes 0.14.md: Granjero de Aura es Circular." },
  { "clase": "segador", "id": "aqueronte", "mergeSim": { "areaForma": "libre", "areaTam": 6}, "fuenteLinea": 1020, "motivo": "Classes 0.14.md: Aqueronte es Área Libre." },
  { "clase": "aberrante", "id": "pozo_aberrante", "mergeSim": { "areaForma": "circular", "areaTam": 2}, "fuenteLinea": 1497, "motivo": "Classes 0.14.md: Pozo Aberrante es Circular." },
  { "clase": "aberrante", "id": "aberrante_ii_7", "mergeSim": { "areaForma": "circular", "areaTam": 3}, "fuenteLinea": 1520, "motivo": "Classes 0.14.md: Erupción del Pozo es Circular." },
  { "clase": "aberrante", "id": "gran_vortice", "mergeSim": { "areaForma": "circular", "areaTam": 3}, "fuenteLinea": 1551, "motivo": "Classes 0.14.md: Gran Vórtice es Circular." },
  { "clase": "cazador", "id": "ataque_penetrante", "mergeSim": { "areaForma": "lineal", "areaTam": 3, "areaAncho": 1}, "fuenteLinea": 152, "motivo": "Classes 0.14.md: Ataque Penetrante es Lineal." },
  { "clase": "cazador", "id": "trampa_improvisada", "mergeSim": { "areaForma": "circular", "areaTam": 1}, "fuenteLinea": 160, "motivo": "Classes 0.14.md: Trampa Improvisada es Circular." },
  // ── Fixes canónicos 0.14: rasgos con efecto real en el motor ─────────
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "aplicaEE",
    "borrar": true,
    "fuenteLinea": 434,
    "motivo": "Classes 0.14.md: Fijar Objetivo no aplica Marca; solo ignora distancia, penalizaciones y escudos."
  },
  {
    "clase": "cazador",
    "id": "fijar_objetivo",
    "campo": "ee",
    "borrar": true,
    "fuenteLinea": 434,
    "motivo": "Classes 0.14.md: elimina la firma Marca 1 no canónica de Fijar Objetivo."
  },
  {
    "clase": "cazador",
    "id": "fuego_de_apoyo",
    "mergeSim": { "fuegoDeApoyo": true },
    "fuenteLinea": 482,
    "motivo": "Fuego de Apoyo: reacción de apoyo aliado (1 RC) que añade desventaja defensiva y +3 RdE al ataque aliado."
  },
  {
    "clase": "cazador",
    "id": "refuerzo_balistico",
    "mergeSim": { "refuerzoBalistico": true },
    "fuenteLinea": 461,
    "motivo": "Refuerzo Balístico: permite Carga a distancia y +2 RdE en ataques cargados."
  },
  {
    "clase": "cazador",
    "id": "flanco_debil",
    "mergeSim": { "flancoDebil": true },
    "fuenteLinea": 491,
    "motivo": "Flanco Débil: atacar por el flanco cuenta como crítico asegurado."
  },
  {
    "clase": "cazador",
    "id": "arsenal_andante",
    "mergeSim": { "arsenalAndante": true },
    "fuenteLinea": 446,
    "motivo": "Arsenal Andante: +1 ventaja al alternar entre ataque con arma y habilidad."
  },
  {
    "clase": "chaman",
    "id": "aullido",
    "mergeSim": { "area": true, "areaForma": "circular", "areaTam": 2 },
    "fuenteLinea": 835,
    "motivo": "Classes 0.14.md: Aullido es Área Circular 2 (40% por enemigo adicional)."
  },
  {
    "clase": "chaman",
    "id": "apoyo_efectivo",
    "mergeSim": { "apoyoEfectivo": true },
    "fuenteLinea": 860,
    "motivo": "Apoyo Efectivo: +1 RdE a los ataques que aplican EE mientras el Familiar está activo."
  },
  {
    "clase": "destructor",
    "id": "ricochet",
    "mergeSim": { "ricochet": true },
    "fuenteLinea": 381,
    "motivo": "Ricochet: un ataque a distancia absorbido por completo rebota su daño básico."
  },
  {
    "clase": "guardian",
    "id": "omnipresencia",
    "mergeSim": { "bonoEEPot": 2 },
    "fuenteLinea": 234,
    "motivo": "Classes 0.14.md: Omnipresencia concede Refuerzo de Efecto +2."
  }
  // \u2500\u2500 SOTS Classes Update 1-12 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
  // Futurista: Canon de Nitrogeno consume Fractura -> Cansancio 2/carga.
  ,{ "clase": "futurista", "id": "ingenieria_improvisada", "campo": "ee", "valor": { "id": "cansancio", "pot": 1 }, "fuenteLinea": 698, "motivo": "1-12: Canon de Nitrogeno aplica Cansancio 1 (no Paralysis)." },
  { "clase": "futurista", "id": "ingenieria_improvisada", "campo": "aplicaEE", "valor": "cansancio", "fuenteLinea": 698, "motivo": "1-12: Canon de Nitrogeno aplica Cansancio 1." },
  { "clase": "futurista", "id": "ingenieria_improvisada", "campo": "estados", "valor": ["cansancio"], "fuenteLinea": 698, "motivo": "1-12: Canon de Nitrogeno aplica Cansancio 1." },
  { "clase": "futurista", "id": "ingenieria_improvisada", "mergeSim": { "consumeFracturaAParalisis": 0, "consumeFracturaACansancio": 2 }, "fuenteLinea": 698, "motivo": "1-12: consume Fractura -> +2 Cansancio por carga." },
  { "clase": "futurista", "id": "defensas_adaptativas", "mergeSim": { "reduccionFijaTipo": 90, "fuselajeNanoTipo": true }, "fuenteLinea": 711, "motivo": "1-12: Defensas Adaptativas reducen 50->90 en un tipo de dano elegido." },
  // Chaman: Elementalismo repetible; Transposicion eliminada por la lista de ocultas.
  { "clase": "chaman", "id": "elementalismo", "campo": "repetible", "valor": true, "fuenteLinea": 855, "motivo": "1-12: Elementalismo es repetible." },
  // Segador: Hambre Espectral estrella (2), Vendaval normal (1), Aqueronte Terror 2.
  { "clase": "segador", "id": "hambre_espectral", "campo": "\u2605", "valor": true, "fuenteLinea": 955, "motivo": "1-12: Hambre Espectral cuesta 2 Anima." },
  { "clase": "segador", "id": "vendaval", "campo": "\u2605", "valor": false, "fuenteLinea": 961, "motivo": "1-12: Vendaval cuesta 1 Anima." },
  { "clase": "segador", "id": "aqueronte", "campo": "ee", "valor": { "id": "terror", "pot": 2 }, "fuenteLinea": 995, "motivo": "1-12: Aqueronte aplica Terror 2." },
  { "clase": "segador", "id": "aqueronte", "campo": "aplicaEE", "valor": "terror", "fuenteLinea": 995, "motivo": "1-12: Aqueronte aplica Terror 2." },
  // Aberrante: Contagio pasa a Nativa; Tentaculos a T1 estrella; Pozos 1-12.
  { "clase": "aberrante", "id": "contagio", "campo": "cat", "valor": "nativa", "fuenteLinea": 1509, "motivo": "1-12: Contagio es Nativa." },
  { "clase": "aberrante", "id": "contagio", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 1509, "motivo": "1-12: Contagio es Nativa." },
  { "clase": "aberrante", "id": "contagio", "campo": "\u2605", "valor": false, "fuenteLinea": 1509, "motivo": "1-12: Contagio es Nativa (sin coste)." },
  { "clase": "aberrante", "id": "tentaculos", "campo": "cat", "valor": "t1", "fuenteLinea": 1462, "motivo": "1-12: Tentaculos es T1 estrella." },
  { "clase": "aberrante", "id": "tentaculos", "campo": "catDoc", "valor": "t1", "fuenteLinea": 1462, "motivo": "1-12: Tentaculos es T1 estrella." },
  { "clase": "aberrante", "id": "tentaculos", "campo": "\u2605", "valor": true, "fuenteLinea": 1462, "motivo": "1-12: Tentaculos cuesta 2 Anima." },
  { "clase": "aberrante", "id": "pozo_afligidor", "campo": "\u2605", "valor": true, "fuenteLinea": 1499, "motivo": "1-12: Pozo Infeccioso es T1 estrella." },
  { "clase": "aberrante", "id": "pozo_aberrante", "mergeSim": { "area": true, "areaForma": "circular", "areaTam": 2, "erosion": 3 }, "fuenteLinea": 1497, "motivo": "1-12: Pozo Afligidor es Circular 2 y aplica Erosion 3." },
  { "clase": "aberrante", "id": "forma_monstruosa", "mergeSim": { "eeUmbralExtra": 3 }, "fuenteLinea": 1531, "motivo": "1-12: Forma Monstruosa +3 al umbral de activacion de EE." },
  { "clase": "aberrante", "id": "tsunami", "campo": "dano", "valor": { "tipo": "quimico", "bas": 60, "agr": 30, "crit": 20 }, "fuenteLinea": 1549, "motivo": "1-12: Tsunami 60/30/20 quimico + Aturdimiento 3." },
  { "clase": "aberrante", "id": "tsunami", "campo": "tipoDano", "valor": "quimico", "fuenteLinea": 1549, "motivo": "1-12: Tsunami es quimico." },
  { "clase": "aberrante", "id": "tsunami", "campo": "aturd", "valor": 3, "fuenteLinea": 1549, "motivo": "1-12: Tsunami aplica Aturdimiento 3." },
  { "clase": "aberrante", "id": "tsunami", "campo": "utilidad", "valor": true, "fuenteLinea": 1549, "motivo": "1-12: Tsunami mantiene su rama de utilidad (absorcion de EE) ademas del ataque." },
  { "clase": "aberrante", "id": "tsunami", "campo": "dano", "borrar": true, "fuenteLinea": 1549, "motivo": "1-12: Tsunami conserva la rama de utilidad; el perfil 60/30/20 vive en sim.danoTsunami." },
  { "clase": "aberrante", "id": "tsunami", "mergeSim": { "area": true, "areaForma": "lineal", "areaTam": 9, "areaAncho": 5, "curacion": 50, "danoTsunami": { "bas": 60, "agr": 30, "crit": 20, "aturd": 3 }, "imbuidoPorCargasEE": { "cargas": 6, "danoExtra": 30 } }, "fuenteLinea": 1549, "motivo": "1-12: Tsunami Lineal 9 Ancho 5, perfil 60/30/20 + Aturdimiento 3, +30 imbuido por 6 cargas y 60 PS de cura." },
  { "clase": "aberrante", "id": "depredacion", "mergeSim": { "emanacionDebilidad": 1, "emanacionArea": 1 }, "fuenteLinea": 1473, "motivo": "1-12: Depredacion crea una emanacion de Debilidad 1 (Circular 1) al morir un enemigo en el Pozo." },
  // Velocista: Vibracion solo con exitos sobrantes y concede 1 recuperacion.
  { "clase": "velocista", "id": "vibracion", "mergeSim": { "vibracionAG": 0, "vibracionRecup": 1 }, "fuenteLinea": 1594, "motivo": "1-12: Vibracion exige exitos sobrantes y da 1 recuperacion." },
  // Guardian: las 7 habilidades/pasivas nativas del doc (Update 1-12) no
  // cuestan Anima y siempre estan activas. Se fija `cat` y `catDoc` de forma
  // explicita para que ningun parche posterior las reclasifique como T1/T2.
  { "clase": "guardian", "id": "bendicion", "campo": "cat", "valor": "nativa", "fuenteLinea": 190, "motivo": "1-12: Bendicion es Nativa." },
  { "clase": "guardian", "id": "bendicion", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 190, "motivo": "1-12: Bendicion es Nativa." },
  { "clase": "guardian", "id": "alas_doradas", "campo": "cat", "valor": "nativa", "fuenteLinea": 428, "motivo": "1-12: Alas Doradas es Nativa." },
  { "clase": "guardian", "id": "alas_doradas", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 428, "motivo": "1-12: Alas Doradas es Nativa." },
  { "clase": "guardian", "id": "golpe_del_juicio", "campo": "cat", "valor": "nativa", "fuenteLinea": 190, "motivo": "1-12: Golpe del Juicio es Nativa." },
  { "clase": "guardian", "id": "golpe_del_juicio", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 190, "motivo": "1-12: Golpe del Juicio es Nativa." },
  { "clase": "guardian", "id": "esquirla_luminosa", "campo": "cat", "valor": "nativa", "fuenteLinea": 151, "motivo": "1-12: Esquirla Luminosa es Nativa." },
  { "clase": "guardian", "id": "esquirla_luminosa", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 151, "motivo": "1-12: Esquirla Luminosa es Nativa." },
  { "clase": "guardian", "id": "aleteo_majestuoso", "campo": "cat", "valor": "nativa", "fuenteLinea": 420, "motivo": "1-12: Aleteo Majestuoso es Nativa." },
  { "clase": "guardian", "id": "aleteo_majestuoso", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 420, "motivo": "1-12: Aleteo Majestuoso es Nativa." },
  { "clase": "guardian", "id": "aureola", "campo": "cat", "valor": "nativa", "fuenteLinea": 215, "motivo": "1-12: Aureola es Nativa." },
  { "clase": "guardian", "id": "aureola", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 215, "motivo": "1-12: Aureola es Nativa." },
  { "clase": "guardian", "id": "fronteras_del_eden", "campo": "cat", "valor": "nativa", "fuenteLinea": 218, "motivo": "1-12: Fronteras del Eden es Nativa." },
  { "clase": "guardian", "id": "fronteras_del_eden", "campo": "catDoc", "valor": "nativa", "fuenteLinea": 218, "motivo": "1-12: Fronteras del Eden es Nativa." },
];

  var OPS_CAT_DOC = [];
  Object.keys(CAT_DOC_RASGOS_9).forEach(function (cl) {
    Object.keys(CAT_DOC_RASGOS_9[cl]).forEach(function (id) {
      OPS_CAT_DOC.push({
        clase: cl, id: id, campo: "catDoc", valor: CAT_DOC_RASGOS_9[cl][id],
        motivo: "Ubicación editorial real del rasgo en Classes 0.14.md (" + CAT_DOC_RASGOS_9[cl][id] + ").",
      });
    });
  });

  function buscar(kits, clase, id) {
    var kit = kits[clase];
    if (!kit) return null;
    var todas = (kit.habilidades || []).concat(kit.pasivas || []);
    for (var i = 0; i < todas.length; i++) if (todas[i].id === id) return todas[i];
    return null;
  }

  function aplicarOps(kits, ops, ledger) {
    ledger = ledger || [];
    for (var i = 0; i < ops.length; i++) {
      var op = ops[i];
      var h = buscar(kits, op.clase, op.id);
      if (!h && op.crear) {
        h = Object.assign({ id: op.id }, clonar(op.crear));
        var kitOp = kits[op.clase];
        if (!kitOp) { kitOp = kits[op.clase] = { habilidades: [], pasivas: [] }; }
        if (h.pasiva) { (kitOp.pasivas = kitOp.pasivas || []).push(h); }
        else { (kitOp.habilidades = kitOp.habilidades || []).push(h); }
      }
      // Las entradas catDoc de habilidades retiradas en 1-12 pueden llegar
      // antes que su creacion: se omiten en lugar de romper la carga.
      if (!h) continue;
      var antes, despues, campo = op.campo || "sim";
      if (op.mergeSim) {
        antes = clonar(h.sim || {});
        despues = Object.assign({}, h.sim || {}, op.mergeSim);
        h.sim = despues;
        campo = "sim";
      } else if (op.costeModo) {
        antes = clonar(h.coste || {});
        var c = Object.assign({}, h.coste || {});
        if (op.costeModo === "ap") { c.ap = 1; delete c.as; delete c.alternativa; }
        else if (op.costeModo === "as") { c.as = 1; delete c.ap; delete c.alternativa; }
        else throw new Error("costeModo inválido: " + op.costeModo);
        h.coste = c;
        despues = clonar(c);
        campo = "coste";
      } else if (op.borrar) {
        antes = clonar(getPath(h, campo));
        delPath(h, campo);
        despues = null;
      } else {
        antes = clonar(getPath(h, campo));
        setPath(h, campo, clonar(op.valor));
        despues = clonar(op.valor);
      }
      ledger.push({
        clase: op.clase,
        id: op.id,
        campo: campo,
        antes: antes === undefined ? null : antes,
        despues: despues === undefined ? null : despues,
        motivo: op.motivo,
        fuenteLinea: op.fuenteLinea || (h.fuente && h.fuente.lineas && h.fuente.lineas[0]) || null,
      });
    }
    return ledger;
  }
  return {
    CAT_DOC_RASGOS_9: CAT_DOC_RASGOS_9,
    DOC_TIERS_9: DOC_TIERS_9,
    OPS: OPS,
    OPS_CAT_DOC: OPS_CAT_DOC,
    getPath: getPath,
    setPath: setPath,
    delPath: delPath,
    clonar: clonar,
    buscar: buscar,
    aplicarOps: aplicarOps,
  };
});
