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
  },
  // Kits de equipo Carbono (Fase 7): armas paramétricas por kit y tipo físico.
  { "id": "kit1_arma_ps", "nombre": "Arma Gigante (Físico PS 60/75/20)", "unidades": [6, 5, 1], "cac": true, "rango": 0, "tipo": "cortante", "peso": 9, "rasgos": ["Kit 1"] },
  { "id": "kit1_arma_ag", "nombre": "Arma Gigante (Físico AG 60/75/20)", "unidades": [6, 5, 1], "cac": true, "rango": 0, "tipo": "contundente", "peso": 9, "rasgos": ["Kit 1"] },
  { "id": "kit2_arma_ps", "nombre": "Arma Grande (Físico PS 40/60/20)", "unidades": [4, 4, 1], "cac": true, "rango": 0, "tipo": "cortante", "peso": 6, "rasgos": ["Kit 2"] },
  { "id": "kit2_arma_ag", "nombre": "Arma Grande (Físico AG 40/60/20)", "unidades": [4, 4, 1], "cac": true, "rango": 0, "tipo": "contundente", "peso": 6, "rasgos": ["Kit 2"] },
  { "id": "kit3_arma_ps", "nombre": "Arma Grande CRIT (Físico PS 10/15/120)", "unidades": [1, 1, 6], "cac": true, "rango": 0, "tipo": "cortante", "peso": 6, "rasgos": ["Kit 3"] },
  { "id": "kit3_arma_ag", "nombre": "Arma Grande CRIT (Físico AG 10/15/120)", "unidades": [1, 1, 6], "cac": true, "rango": 0, "tipo": "contundente", "peso": 6, "rasgos": ["Kit 3"] },
  { "id": "kit4_arma_ps", "nombre": "Arma Media (Físico PS 20/45/20)", "unidades": [2, 3, 1], "cac": true, "rango": 0, "tipo": "cortante", "peso": 3, "rasgos": ["Kit 4"] },
  { "id": "kit4_arma_ag", "nombre": "Arma Media (Físico AG 20/45/20)", "unidades": [2, 3, 1], "cac": true, "rango": 0, "tipo": "contundente", "peso": 3, "rasgos": ["Kit 4"] },
  { "id": "desarmado_ps", "nombre": "Puños / Arma Marcial (Físico PS)", "unidades": [1, 1, 1], "cac": true, "rango": 0, "tipo": "cortante", "peso": 0, "esDesarmado": true, "rasgos": ["FUE×2/×5/×2", "Celestial duplica", "Kit 5"] }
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
  },
  // Armaduras de kit (Fase 7): RS en pool, sin blindaje fijo por tipo.
  { "id": "kit_armadura_media", "nombre": "Armadura Media (+50 RS)", "peso": 3, "rsPool": 50, "esArmaduraKit": true, "blindaje": { "cortante": 0, "perforante": 0, "contundente": 0, "fuego": 0, "hielo": 0, "electrico": 0, "quimico": 0, "arcano": 0, "psiquico": 0 } },
  { "id": "kit_armadura_grande", "nombre": "Armadura Grande (+80 RS)", "peso": 6, "rsPool": 80, "esArmaduraKit": true, "blindaje": { "cortante": 0, "perforante": 0, "contundente": 0, "fuego": 0, "hielo": 0, "electrico": 0, "quimico": 0, "arcano": 0, "psiquico": 0 } },
  { "id": "kit_armadura_gigante", "nombre": "Armadura Gigante (+120 RS)", "peso": 9, "rsPool": 120, "esArmaduraKit": true, "blindaje": { "cortante": 0, "perforante": 0, "contundente": 0, "fuego": 0, "hielo": 0, "electrico": 0, "quimico": 0, "arcano": 0, "psiquico": 0 } }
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
  // Kits de equipo Carbono: cada kit fija arma + armadura + escudo (PS o AG).
  var KITS_EQUIPO_CARBON = [
    { id: "kit1_ps", kit: 1, nombre: "Kit 1: Arma Gigante 60/75/20 (PS)", tipoFisico: "ps", armaId: "kit1_arma_ps", armaduraId: "sin_armadura", escudoId: "sin_escudo" },
    { id: "kit1_ag", kit: 1, nombre: "Kit 1: Arma Gigante 60/75/20 (AG)", tipoFisico: "ag", armaId: "kit1_arma_ag", armaduraId: "sin_armadura", escudoId: "sin_escudo" },
    { id: "kit2_ps", kit: 2, nombre: "Kit 2: Arma Grande 40/60/20 + Arm. Media +50 RS (PS)", tipoFisico: "ps", armaId: "kit2_arma_ps", armaduraId: "kit_armadura_media", escudoId: "sin_escudo" },
    { id: "kit2_ag", kit: 2, nombre: "Kit 2: Arma Grande 40/60/20 + Arm. Media +50 RS (AG)", tipoFisico: "ag", armaId: "kit2_arma_ag", armaduraId: "kit_armadura_media", escudoId: "sin_escudo" },
    { id: "kit3_ps", kit: 3, nombre: "Kit 3: Arma CRIT 10/15/120 + Arm. Media +50 RS (PS)", tipoFisico: "ps", armaId: "kit3_arma_ps", armaduraId: "kit_armadura_media", escudoId: "sin_escudo" },
    { id: "kit3_ag", kit: 3, nombre: "Kit 3: Arma CRIT 10/15/120 + Arm. Media +50 RS (AG)", tipoFisico: "ag", armaId: "kit3_arma_ag", armaduraId: "kit_armadura_media", escudoId: "sin_escudo" },
    { id: "kit4_ps", kit: 4, nombre: "Kit 4: Arma Media 20/45/20 + Arm. Grande +80 RS (PS)", tipoFisico: "ps", armaId: "kit4_arma_ps", armaduraId: "kit_armadura_grande", escudoId: "sin_escudo" },
    { id: "kit4_ag", kit: 4, nombre: "Kit 4: Arma Media 20/45/20 + Arm. Grande +80 RS (AG)", tipoFisico: "ag", armaId: "kit4_arma_ag", armaduraId: "kit_armadura_grande", escudoId: "sin_escudo" },
    { id: "kit5_ps", kit: 5, nombre: "Kit 5: Puños + Arm. Gigante +120 RS (PS)", tipoFisico: "ps", armaId: "desarmado_ps", armaduraId: "kit_armadura_gigante", escudoId: "sin_escudo" },
    { id: "kit5_ag", kit: 5, nombre: "Kit 5: Puños + Arm. Gigante +120 RS (AG)", tipoFisico: "ag", armaId: "desarmado", armaduraId: "kit_armadura_gigante", escudoId: "sin_escudo" }
  ];
  return {
    ARMAS: ARMAS,
    ARMA_CARBON: ARMA_CARBON,
    ESCUDOS: ESCUDOS,
    ARMADURAS: ARMADURAS,
    ETIQUETA_ARMA: ETIQUETA_ARMA,
    KITS_EQUIPO_CARBON: KITS_EQUIPO_CARBON,
  };
});
