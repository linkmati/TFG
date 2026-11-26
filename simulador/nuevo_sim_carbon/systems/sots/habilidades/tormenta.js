/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_HAB_TORMENTA` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_HAB_TORMENTA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var HABILIDADES_TORMENTA = [
  {
    "id": "sobrecarga",
    "nombre": "Sobrecarga",
    "cat": "nativa",
    "activa": true,
    "coste": {
      "as": 1,
      "rc": [
        1,
        3
      ]
    },
    "efecto": "AS 1-3 RC: recupera 2 recuperaciones de AG +1 por RC extra desde el 2º (máx. 3 RC).",
    "sim": {
      "recuperaAGPorRC": {
        "1": 2,
        "2": 3,
        "3": 4
      },
      "maxRC": 3
    },
    "condiciones": [
      "Una vez por turno"
    ],
    "estados": []
  },
  {
    "id": "descarga_electrica",
    "nombre": "Descarga Eléctrica",
    "cat": "nativa",
    "activa": false,
    "trigger": "esquivar_cac",
    "coste": {
      "rc": 1
    },
    "tipoDano": "electrico",
    "dano": {
      "tipo": "electrico",
      "plano": 40
    },
    "aturd": 1,
    "defensa": "AGI/3",
    "efecto": "Tras esquivar un ataque CAC: 1 RC, 40 eléctrico + Aturdimiento 1; el objetivo defiende con AGI/3.",
    "condiciones": [
      "Esquiva CAC exitosa"
    ],
    "estados": [
      "aturdimiento"
    ],
    "sim": {
      "resolucion": "daño directo; Df AGI/3 no modelada"
    }
  },
  {
    "id": "levitacion",
    "nombre": "Levitación",
    "cat": "t1",
    "activa": true,
    "coste": {
      "ap": 1,
      "as": 1,
      "alternativa": true
    },
    "efecto": "Despegar con AP/AS: vuelo persistente; habilita Electromorfismo para reposicionarse.",
    "condiciones": [],
    "estados": [],
    "flags": [
      "vuelo",
      "electromorfismo"
    ],
    "sim": {
      "vuelo": true,
      "electromorfismo": true
    },
    "todo": "Vuelo y reposicionamiento posicional no modelados en el motor 1v1; se guarda el flag."
  },
  {
    "id": "imbuido_electrico",
    "nombre": "Imbuido Eléctrico",
    "cat": "t1",
    "activa": true,
    "coste": {
      "rc": 1
    },
    "efecto": "1 RC: el próximo ataque suma +40 eléctrico y +Aturdimiento 1.",
    "condiciones": [],
    "estados": [
      "aturdimiento"
    ],
    "sim": {
      "buff": "imbuidoElectrico",
      "danoExtra": 40,
      "aturdExtra": 1
    }
  },
  {
    "id": "chispa",
    "nombre": "Chispa",
    "cat": "t1",
    "activa": true,
    "coste": {
      "ap": 1,
      "as": 1,
      "alternativa": true,
      "rc": 1
    },
    "rango": 6,
    "tipoDano": "electrico",
    "dano": {
      "tipo": "electrico",
      "bas": 40,
      "agr": 15,
      "crit": 20
    },
    "aturd": 1,
    "aturdExtraSinAturd": 2,
    "efecto": "R6: eléctrico 40/15/20 + Aturdimiento 1; +2 Aturdimiento si el objetivo no está aturdido.",
    "condiciones": [
      "Rango 6"
    ],
    "estados": [
      "aturdimiento"
    ]
  },
  {
    "id": "resistencia_electrica",
    "nombre": "Resistencia Eléctrica",
    "cat": "t1",
    "activa": false,
    "trigger": "instantaneo",
    "instant": true,
    "coste": {
      "rc": 1
    },
    "consumeAturd": 3,
    "ventajaDef": 2,
    "efecto": "Instantáneo 1 RC: consume 3 cargas de Aturdimiento enemigas y gana 2 ventajas.",
    "condiciones": [
      "Enemigo con ≥3 contadores de Aturdimiento"
    ],
    "estados": [],
    "sim": {
      "ventaja": "defensiva",
      "nota": "el kit no especifica ataque/defensa; se asigna defensa"
    }
  },
  {
    "id": "carga_estatica",
    "nombre": "Carga Estática",
    "cat": "t1",
    "activa": false,
    "★": true,
    "efecto": "Pasiva ★: el movimiento cuenta como 1 recuperación de Aguante.",
    "condiciones": [],
    "estados": [],
    "sim": {
      "movimientoRecupera": true
    },
    "todo": "Movimiento no modelado en 1v1; flag pasivo sin efecto numérico."
  },
  {
    "id": "canalizacion_magnetica",
    "nombre": "Canalización Magnética",
    "cat": "t1",
    "activa": true,
    "★": true,
    "coste": {
      "rc": [
        1,
        3
      ]
    },
    "refuerzoEstadoPorRC": 2,
    "efecto": "1-3 RC: 1 RC = 2 Refuerzo Estado (potencia la próxima aplicación de estado).",
    "condiciones": [],
    "estados": [],
    "sim": {
      "refuerzoEstadoPorRC": 2
    }
  },
  {
    "id": "fulguracion",
    "nombre": "Fulguración",
    "cat": "t2",
    "activa": false,
    "trigger": "aturdir",
    "instant": true,
    "coste": {
      "rc": 3
    },
    "ee": {
      "id": "herida",
      "pot": 4
    },
    "danoVerdadero": 60,
    "efecto": "Instantáneo 3 RC al aturdir en rango AGL: 4 Vulnerabilidad + 60 daño verdadero.",
    "condiciones": [
      "Aturdir en rango AGL"
    ],
    "estados": [
      "herida"
    ]
  },
  {
    "id": "invocacion_rayo",
    "nombre": "Invocación Rayo",
    "cat": "t2",
    "activa": true,
    "coste": {
      "ap": 1,
      "as": 1,
      "alternativa": true,
      "rc": 3
    },
    "rango": 6,
    "tipoDano": "electrico",
    "dano": {
      "tipo": "electrico",
      "bas": 60,
      "agr": 30,
      "crit": 20
    },
    "aturd": 1,
    "escalaRC": {
      "max": 3,
      "agr": 15,
      "crit": 20
    },
    "efecto": "R6: eléctrico 60/30/20 + Aturdimiento 1; hasta 3 RC extra: +15 Agravado y +20 Crítico por RC.",
    "condiciones": [
      "Rango 6"
    ],
    "estados": [
      "aturdimiento"
    ]
  },
  {
    "id": "electricidad_dirigida",
    "nombre": "Electricidad Dirigida",
    "cat": "t2",
    "activa": true,
    "coste": {
      "ap": 1,
      "as": 1,
      "alternativa": true,
      "rc": 3
    },
    "rango": 10,
    "area": true,
    "tipoDano": "electrico",
    "dano": {
      "tipo": "electrico",
      "bas": 50,
      "agr": 15,
      "crit": 20
    },
    "aturd": 2,
    "multVsEE": {
      "ee": [
        "aturdimiento",
        "herida"
      ],
      "mult": 1.5
    },
    "efecto": "Área libre 10: eléctrico 50/15/20 + Aturdimiento 2; contra aturdido/vulnerable +50% daño a vida.",
    "condiciones": [
      "Área libre 10"
    ],
    "estados": [
      "aturdimiento"
    ]
  },
  {
    "id": "canalizacion_electrica",
    "nombre": "Canalización Eléctrica",
    "cat": "t2",
    "activa": false,
    "trigger": "impacto_electrico_aturdido",
    "rebote": {
      "pct": 0.5,
      "aturd": 2,
      "radio": 3,
      "cadenaSinRepetir": true
    },
    "efecto": "Al impactar eléctrico a un aturdido: rebote de mitad de daño + Aturdimiento 2 a ≤3 casillas, tirada secundaria, cadena sin repetir.",
    "condiciones": [
      "Objetivo aturdido",
      "Impacto eléctrico"
    ],
    "estados": [
      "aturdimiento"
    ],
    "todo": "El motor 1v1 no tiene objetivo secundario; se cuenta el proc del rebote pero no se aplica a un tercero."
  },
  {
    "id": "hipercarga",
    "nombre": "Hipercarga",
    "cat": "t2",
    "activa": true,
    "★": true,
    "coste": {
      "as": 1,
      "rc": 3
    },
    "efecto": "AS 3 RC: no consume Aguante hasta el próximo turno y +1 Acción Adicional; si recibe daño antes: AG 0 + Expuesto + Vulnerabilidad 6.",
    "condiciones": [],
    "estados": [
      "herida"
    ],
    "sim": {
      "buff": "hipercarga",
      "aguanteGratis": true,
      "accionExtra": true,
      "castigo": {
        "ag": 0,
        "expuesto": true,
        "ee": {
          "id": "herida",
          "pot": 6
        }
      }
    }
  },
  {
    "id": "pararrayos",
    "nombre": "Pararrayos",
    "cat": "t2",
    "activa": false,
    "★": true,
    "trigger": "aturdir_paralizar_exponer",
    "instant": true,
    "coste": {
      "rc": 3
    },
    "tipoDano": "electrico",
    "dano": {
      "tipo": "electrico",
      "bas": 60,
      "agr": 60,
      "crit": 20
    },
    "aturd": 2,
    "efecto": "Sin acción/reacción, al aturdir/paralizar/exponer en rango AGL: 3 RC, rayo Df AGI/3 eléctrico 60/60/20 + Aturdimiento 2.",
    "condiciones": [
      "Aturdir, paralizar o exponer en rango AGL"
    ],
    "estados": [
      "aturdimiento"
    ]
  },
  {
    "id": "forma_tormenta",
    "nombre": "Forma Tormenta",
    "cat": "t3",
    "activa": true,
    "coste": {
      "as": 1,
      "rc": 6
    },
    "efecto": "AS 6 RC hasta fin de turno: armas imbuidas, +20 Básico eléctrico y +2 Aturdimiento; al activar, rayo Df AGI/3 a todos con ≥3 Aturdimiento.",
    "condiciones": [],
    "estados": [
      "aturdimiento"
    ],
    "sim": {
      "buff": "formaTormenta",
      "bonoDano": 20,
      "bonoEEPot": 2
    },
    "activacion": {
      "rayo": {
        "condicion": "≥3 contadores de Aturdimiento",
        "dano": null,
        "aturd": 2,
        "todo": "El kit no especifica perfil de daño del rayo de activación; se registra el disparo sin daño."
      }
    }
  },
  {
    "id": "golpe_sobrecarga",
    "nombre": "Golpe Sobrecarga",
    "cat": "t3",
    "activa": true,
    "coste": {
      "ap": 1,
      "as": 1,
      "alternativa": true,
      "rc": 6
    },
    "rango": 6,
    "tipoDano": "electrico",
    "dano": {
      "tipo": "electrico",
      "bas": 60,
      "agr": 30,
      "crit": 20
    },
    "aturd": 1,
    "cargas": {
      "max": 6,
      "agrPorCarga": 20,
      "aturdPorCarga": 1,
      "basPorCargaSiAturdido": 10,
      "limpiaAturd": true
    },
    "efecto": "R6: eléctrico 60/30/20; contadores Sobrecarga (máx. 6): +20 Agravado y +1 Aturdimiento por carga; contra aturdido +10 Básico por carga y limpia el Aturdimiento.",
    "condiciones": [
      "Rango 6"
    ],
    "estados": [
      "aturdimiento"
    ],
    "sim": {
      "ganaCarga": "1 por habilidad eléctrica usada (supuesto declarado)"
    }
  }
];
  var PASIVAS_TORMENTA = [
  {
    "id": "celestial_agilidad",
    "nombre": "Celestial Agilidad",
    "pasiva": true,
    "★": false,
    "efecto": "Proficiencia AGI; +1 AS de movimiento por turno; cada esquiva exitosa otorga +1 casilla por éxito.",
    "sim": {
      "proficiencia": "AGI",
      "asMovimiento": 1,
      "casillasPorExitoEsquiva": 1
    },
    "todo": "Movimiento/posicionamiento no modelado en el motor 1v1; flag pasivo."
  }
];
  function congelar(v) {
    if (v == null || typeof v !== "object" || Object.isFrozen(v)) return v;
    Object.freeze(v);
    Object.keys(v).forEach(function (k) { congelar(v[k]); });
    return v;
  }
  congelar(HABILIDADES_TORMENTA);
  congelar(PASIVAS_TORMENTA);
  function clonar(v) { return JSON.parse(JSON.stringify(v)); }
  function clonarTormenta() {
    return { HABILIDADES_TORMENTA: clonar(HABILIDADES_TORMENTA), PASIVAS_TORMENTA: clonar(PASIVAS_TORMENTA) };
  }
  return {
    HABILIDADES_TORMENTA: HABILIDADES_TORMENTA,
    PASIVAS_TORMENTA: PASIVAS_TORMENTA,
    clonarTormenta: clonarTormenta,
  };
});
