/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_EQUIPO` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_EQUIPO = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var ARMAS = [
  {
    "id": "desarmado",
    "nombre": "Desarmado",
    "unidades": [
      1,
      1,
      1
    ],
    "cac": true,
    "rango": 0,
    "tipo": "contundente",
    "peso": 0,
    "rasgos": [
      "FUE×2/×5/×2",
      "Celestial duplica"
    ]
  },
  {
    "id": "cuchillo",
    "nombre": "Cuchillo",
    "unidades": [
      1,
      1,
      3
    ],
    "cac": true,
    "rango": 0,
    "tipo": "cortante",
    "peso": 1,
    "rasgos": [
      "Arma Corta"
    ]
  },
  {
    "id": "pistola",
    "nombre": "Pistola",
    "unidades": [
      1,
      2,
      2
    ],
    "cac": false,
    "rango": 1,
    "tipo": "perforante",
    "peso": 1,
    "rasgos": [
      "Repetición"
    ]
  },
  {
    "id": "martillo",
    "nombre": "Martillo de Mano",
    "unidades": [
      2,
      3,
      1
    ],
    "cac": true,
    "rango": 0,
    "tipo": "contundente",
    "peso": 2,
    "rasgos": [
      "Arma de Mano"
    ]
  },
  {
    "id": "arco",
    "nombre": "Arco",
    "unidades": [
      1,
      1,
      4
    ],
    "cac": false,
    "rango": 1,
    "tipo": "perforante",
    "peso": 2,
    "rasgos": [
      "Alcance Manual"
    ]
  },
  {
    "id": "espada",
    "nombre": "Espada Corta",
    "unidades": [
      3,
      2,
      1
    ],
    "cac": true,
    "rango": 0,
    "tipo": "cortante",
    "peso": 2,
    "rasgos": [
      "Arma de Mano"
    ]
  },
  {
    "id": "asalto",
    "nombre": "Rifle de Asalto",
    "unidades": [
      4,
      2,
      1
    ],
    "cac": false,
    "rango": 1,
    "tipo": "perforante",
    "peso": 3,
    "rasgos": [
      "Repetición"
    ]
  },
  {
    "id": "lanza",
    "nombre": "Lanza Gruesa",
    "unidades": [
      4,
      2,
      1
    ],
    "cac": true,
    "rango": 0,
    "tipo": "cortante",
    "peso": 4,
    "rasgos": [
      "Arma Larga"
    ]
  },
  {
    "id": "hacha_doble",
    "nombre": "Hacha Doble",
    "unidades": [
      1,
      6,
      1
    ],
    "cac": true,
    "rango": 0,
    "tipo": "cortante",
    "peso": 4,
    "rasgos": [
      "Arma de Mano"
    ]
  },
  {
    "id": "escopeta",
    "nombre": "Escopeta",
    "unidades": [
      4,
      2,
      1
    ],
    "cac": false,
    "rango": 0.5,
    "tipo": "perforante",
    "peso": 2,
    "rasgos": [
      "Dispersión"
    ]
  },
  {
    "id": "v120",
    "nombre": "Rifle V-120",
    "unidades": [
      1,
      1,
      6
    ],
    "cac": false,
    "rango": 2,
    "tipo": "perforante",
    "peso": 6,
    "rasgos": [
      "Precisión"
    ]
  },
  {
    "id": "lanzacohetes",
    "nombre": "Lanzacohetes",
    "unidades": [
      3,
      6,
      1
    ],
    "cac": false,
    "rango": 1,
    "tipo": "perforante",
    "peso": 6,
    "rasgos": [
      "Detonación"
    ]
  }
];
  var ESCUDOS = [
  {
    "id": "sin_escudo",
    "nombre": "Sin escudo",
    "peso": 0,
    "blindaje": 0,
    "bloqueaProyectiles": false,
    "bloqueaAreas": false
  },
  {
    "id": "esc_ligero",
    "nombre": "Escudo ligero",
    "peso": 1,
    "blindaje": 5,
    "bloqueaProyectiles": true,
    "bloqueaAreas": false
  },
  {
    "id": "esc_medio",
    "nombre": "Escudo medio",
    "peso": 3,
    "blindaje": 15,
    "bloqueaProyectiles": true,
    "bloqueaAreas": true
  },
  {
    "id": "esc_grande",
    "nombre": "Escudo grande",
    "peso": 5,
    "blindaje": 25,
    "bloqueaProyectiles": true,
    "bloqueaAreas": true
  },
  {
    "id": "esc_torre",
    "nombre": "Escudo torre",
    "peso": 6,
    "blindaje": 30,
    "bloqueaProyectiles": true,
    "bloqueaAreas": true
  }
];
  var ARMADURAS = [
  {
    "id": "sin_armadura",
    "nombre": "Sin armadura",
    "blindaje": {
      "cortante": 0,
      "perforante": 0,
      "contundente": 0,
      "fuego": 0,
      "hielo": 0,
      "electrico": 0,
      "quimico": 0,
      "arcano": 0,
      "psiquico": 0
    },
    "peso": 0
  },
  {
    "id": "traje_tactico",
    "nombre": "Traje Táctico",
    "blindaje": {
      "cortante": 20,
      "perforante": 20,
      "contundente": 20
    },
    "peso": 3
  },
  {
    "id": "blindaje_10",
    "nombre": "Blindaje (+10 físicos)",
    "blindaje": {
      "cortante": 10,
      "perforante": 10,
      "contundente": 10
    },
    "peso": 0
  },
  {
    "id": "durabilidad_10",
    "nombre": "Durabilidad (+10 elementales)",
    "blindaje": {
      "fuego": 10,
      "hielo": 10,
      "electrico": 10
    },
    "peso": 0
  },
  {
    "id": "adaptabilidad_10",
    "nombre": "Adaptabilidad (+10 especiales)",
    "blindaje": {
      "quimico": 10,
      "arcano": 10,
      "psiquico": 10
    },
    "peso": 0
  }
];
  var ARMA_CARBON = {
    id: "arma_carbon_30_45_60",
    nombre: "Arma canónica (BAS 30 / AGR 45 / CRIT 60)",
    unidades: [3, 3, 3],
    cac: true,
    rango: 0,
    tipo: "cortante",
    peso: 3,
    rasgos: [],
  };
  var ETIQUETA_ARMA = "BAS 30 / AGR 45 / CRIT 60";
  return {
    ARMAS: ARMAS,
    ARMA_CARBON: ARMA_CARBON,
    ESCUDOS: ESCUDOS,
    ARMADURAS: ARMADURAS,
    ETIQUETA_ARMA: ETIQUETA_ARMA,
  };
});
