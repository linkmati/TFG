/* systems/sots/clases/catalogo.js — catálogo de clases y costes de Ánima.
 *
 * Fuente literal: datos.js (CLASES, TORMENTA_*) y habilidades_9_carbon.js
 * (CLASES_ORDEN, PTS_9, CONTEO_ESPERADO_9). Sin efectos secundarios.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_CLASES_CAT = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var CLASES_BASE = [
  {
    "id": "titan",
    "nombre": "Titán",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 4,
      "rs": 4,
      "ag": 3,
      "rc": 1
    },
    "celestial": "FUE",
    "firma": "Aturdimiento",
    "dificultad": "⭐"
  },
  {
    "id": "destructor",
    "nombre": "Destructor",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 4,
      "rs": 6,
      "ag": 1,
      "rc": 1
    },
    "celestial": "FUE",
    "firma": "Herida",
    "dificultad": "⭐"
  },
  {
    "id": "custodio",
    "nombre": "Custodio",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 2,
      "rs": 2,
      "ag": 6,
      "rc": 2
    },
    "celestial": "MEN",
    "firma": "Cansancio",
    "dificultad": "⭐⭐"
  },
  {
    "id": "guardian",
    "nombre": "Guardián",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 3,
      "rs": 3,
      "ag": 3,
      "rc": 3
    },
    "celestial": "VOL",
    "firma": "Debilidad",
    "dificultad": "⭐⭐"
  },
  {
    "id": "aberrante",
    "nombre": "Aberrante",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 6,
      "rs": 3,
      "ag": 1,
      "rc": 2
    },
    "celestial": "CON",
    "firma": "Fractura",
    "dificultad": "⭐⭐"
  },
  {
    "id": "fenix",
    "nombre": "Fénix",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 4,
      "rs": 3,
      "ag": 1,
      "rc": 4
    },
    "celestial": "CON",
    "firma": "Rabia",
    "dificultad": "⭐⭐"
  },
  {
    "id": "arquitecto",
    "nombre": "Arquitecto",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 3,
      "rs": 4,
      "ag": 2,
      "rc": 3
    },
    "celestial": "MEN",
    "firma": "Cansancio",
    "dificultad": "⭐⭐"
  },
  {
    "id": "segador",
    "nombre": "Segador",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 2,
      "rs": 1,
      "ag": 3,
      "rc": 6
    },
    "celestial": "AGI",
    "firma": "Terror",
    "dificultad": "⭐⭐"
  },
  {
    "id": "cazador",
    "nombre": "Cazador",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 3,
      "rs": 3,
      "ag": 5,
      "rc": 1
    },
    "celestial": "MEN",
    "firma": "Marca",
    "dificultad": "⭐"
  },
  {
    "id": "nocturno",
    "nombre": "Nocturno",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 3,
      "rs": 3,
      "ag": 2,
      "rc": 4
    },
    "celestial": "AGI",
    "firma": "Terror",
    "dificultad": "⭐"
  },
  {
    "id": "velocista",
    "nombre": "Velocista",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 3,
      "rs": 2,
      "ag": 6,
      "rc": 1
    },
    "celestial": "AGI",
    "firma": "Combos",
    "dificultad": "⭐⭐"
  },
  {
    "id": "tejedor",
    "nombre": "Tejedor",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 2,
      "rs": 3,
      "ag": 5,
      "rc": 2
    },
    "celestial": "FUE",
    "firma": "Parálisis",
    "dificultad": "⭐"
  },
  {
    "id": "lobo",
    "nombre": "Lobo",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 5,
      "rs": 1,
      "ag": 3,
      "rc": 3
    },
    "celestial": "CON",
    "firma": "Herida",
    "dificultad": "⭐⭐"
  },
  {
    "id": "futurista",
    "nombre": "Futurista",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 2,
      "rs": 5,
      "ag": 3,
      "rc": 2
    },
    "celestial": "MEN",
    "firma": "Fractura",
    "dificultad": "⭐⭐⭐"
  },
  {
    "id": "multiple",
    "nombre": "Múltiple",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 3,
      "rs": 4,
      "ag": 4,
      "rc": 1
    },
    "celestial": "VOL",
    "firma": "Clones",
    "dificultad": "⭐⭐⭐"
  },
  {
    "id": "forja",
    "nombre": "Forja",
    "arquetipo": "Vanguardia",
    "pts": {
      "ps": 3,
      "rs": 1,
      "ag": 3,
      "rc": 5
    },
    "celestial": "MEN",
    "firma": "Armas Mod.",
    "dificultad": "⭐⭐⭐"
  },
  {
    "id": "psionico",
    "nombre": "Psiónico",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 1,
      "rs": 2,
      "ag": 3,
      "rc": 6
    },
    "celestial": "MEN",
    "firma": "Rabia",
    "dificultad": "⭐⭐"
  },
  {
    "id": "chaman",
    "nombre": "Chamán",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 3,
      "rs": 2,
      "ag": 4,
      "rc": 3
    },
    "celestial": "CAR",
    "firma": "Invocación",
    "dificultad": "⭐⭐"
  },
  {
    "id": "cronomante",
    "nombre": "Cronomante",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 1,
      "rs": 1,
      "ag": 5,
      "rc": 5
    },
    "celestial": "VOL",
    "firma": "Parálisis",
    "dificultad": "⭐⭐"
  },
  {
    "id": "cosmico",
    "nombre": "Cósmico",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 2,
      "rs": 3,
      "ag": 2,
      "rc": 5
    },
    "celestial": "VOL",
    "firma": "Debilidad",
    "dificultad": "⭐⭐"
  },
  {
    "id": "ilusionista",
    "nombre": "Ilusionista",
    "arquetipo": "Especialista",
    "pts": {
      "ps": 2,
      "rs": 3,
      "ag": 4,
      "rc": 3
    },
    "celestial": "CAR",
    "firma": "Marca",
    "dificultad": "⭐⭐"
  },
  {
    "id": "tormenta",
    "nombre": "Tormenta",
    "arquetipo": "Duelista",
    "pts": {
      "ps": 2,
      "rs": 6,
      "ag": 6,
      "rc": 4
    },
    "celestial": "AGI",
    "firma": "Aturdimiento",
    "dificultad": "⭐⭐",
    "base": {
      "ps": 200,
      "rs": 60,
      "ag": 120,
      "rc": 12
    },
    "anima": {
      "puntos": 0,
      "puntosMax": 9,
      "costeHabilidad": 1,
      "costeEstrella": 2,
      "gates": {
        "t2": 4,
        "t3": 9
      },
      "porPunto": {
        "ps": 8,
        "ag": 5
      },
      "rc": {
        "maxPorAnima": [
          6,
          6,
          6,
          9,
          9,
          12,
          12,
          12,
          12,
          12
        ],
        "regenPorAnima": [
          0,
          0,
          1,
          1,
          2,
          2,
          3,
          3,
          3,
          3
        ],
        "inicialPorAnima": [
          2,
          2,
          2,
          3,
          3,
          4,
          4,
          4,
          4,
          4
        ],
        "bonoMaxAnima10": {
          "6": 3,
          "9": 6,
          "12": 9
        }
      },
      "costeKit": {
        "porTier": {
          "nativa": {
            "habilidades": 2,
            "estrellas": 0,
            "puntos": 0
          },
          "t1": {
            "habilidades": 6,
            "estrellas": 2,
            "puntos": 8
          },
          "t2": {
            "habilidades": 6,
            "estrellas": 2,
            "puntos": 8
          },
          "t3": {
            "habilidades": 2,
            "estrellas": 0,
            "puntos": 2
          }
        },
        "totalComprable": 18,
        "pasivas": {
          "habilidades": 1,
          "puntos": 1
        },
        "totalConPasivas": 19,
        "animaCierreFull": 18,
        "nota": "Kit completo T1+T2+T3 = 18 pts: no cabe en Ánima 9; cierra en Ánima 18 (fuera del scope single-class)."
      },
      "builds": {
        "anima0": {
          "puntos": 0,
          "habilidades": [],
          "coste": 0,
          "nota": "Solo nativas gratis: Sobrecarga y Descarga Eléctrica."
        },
        "anima1": {
          "puntos": 1,
          "habilidades": [
            "chispa"
          ],
          "coste": 1,
          "nota": "1 pt: Chispa (T1, 1) — ataque R6 40/15/20 + Aturdimiento 3 si el objetivo no está aturdido."
        },
        "anima2": {
          "puntos": 2,
          "habilidades": [
            "chispa",
            "imbuido_electrico"
          ],
          "coste": 2,
          "nota": "2 pts: + Imbuido Eléctrico (T1, 1) — +40 daño y +1 Aturdimiento al próximo ataque."
        },
        "anima3": {
          "puntos": 3,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "resistencia_electrica"
          ],
          "coste": 3,
          "nota": "3 pts: la 3ª prioridad (Canalización ★, 2) no cabe junto a Imbuido; el punto va a Resistencia Eléctrica (T1, 1), instantáneo defensivo."
        },
        "anima4": {
          "puntos": 4,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "canalizacion_magnetica"
          ],
          "coste": 4,
          "nota": "4 pts en T1 (1+1+2★). T2 ya está desbloqueado, pero el snapshot se limita a T1."
        },
        "anima5": {
          "puntos": 5,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "canalizacion_magnetica",
            "invocacion_rayo"
          ],
          "coste": 5,
          "nota": "5 pts: base de 4 + Invocación Rayo (T2, 1), primer ataque T2 60/30/20 + Aturd. 1 con escala RC."
        },
        "anima6": {
          "puntos": 6,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "canalizacion_magnetica",
            "invocacion_rayo",
            "electricidad_dirigida"
          ],
          "coste": 6,
          "nota": "6 pts: + Electricidad Dirigida (T2, 1) — área y +50% contra aturdido/vulnerable."
        },
        "anima7": {
          "puntos": 7,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "canalizacion_magnetica",
            "invocacion_rayo",
            "electricidad_dirigida",
            "fulguracion"
          ],
          "coste": 7,
          "nota": "7 pts: + Fulguración (T2, 1) — al aturdir, 3 RC: 60 daño verdadero + 4 Vulnerabilidad."
        },
        "anima8": {
          "puntos": 8,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "canalizacion_magnetica",
            "invocacion_rayo",
            "electricidad_dirigida",
            "fulguracion",
            "resistencia_electrica"
          ],
          "coste": 8,
          "nota": "8 pts: T3 (Forma/Golpe) sigue bloqueado en 8; el punto va a Resistencia Eléctrica (T1, 1) porque Canalización Eléctrica no tiene objetivo secundario en 1v1."
        },
        "anima9": {
          "puntos": 9,
          "habilidades": [
            "chispa",
            "imbuido_electrico",
            "canalizacion_magnetica",
            "invocacion_rayo",
            "electricidad_dirigida",
            "fulguracion",
            "golpe_sobrecarga",
            "forma_tormenta"
          ],
          "coste": 9,
          "nota": "Máximo comprable con 9 pts (1★ T1 + 5 de 1 pt + 2 T3); el kit completo (18) no cabe."
        }
      }
    },
    "porNivel": {
      "ps": 8,
      "ag": 5,
      "rc": 2
    },
    "resistencias": {
      "cortante": 10,
      "perforante": 10,
      "contundente": 10,
      "fuego": 0,
      "hielo": 0,
      "electrico": 40,
      "quimico": 0,
      "arcano": 0,
      "psiquico": 10
    },
    "supuesto": "Resistencias 60 declaradas frente a un perfil nativo que suma 80: se usa el perfil por tipo tal cual.",
    "ignoraInmunidadAturd": true,
    "rasgos": [
      "Celestial Agilidad",
      "Aguante 120 (+5/nivel)",
      "Resonancia 12+2/nivel"
    ],
    "habilidades": [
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
    ],
    "pasivas": [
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
    ]
  }
];
  var CLASES_ORDEN = ["cazador","destructor","guardian","cronomante","futurista","chaman","segador","aberrante","velocista"];
  var NOMBRES_9 = {
    CAZADOR: "cazador", DESTRUCTOR: "destructor", GUARDIAN: "guardian",
    CRONOMANTE: "cronomante", FUTURISTA: "futurista", CHAMAN: "chaman",
    SEGADOR: "segador", ABERRANTE: "aberrante", VELOCISTA: "velocista",
  };
  var PTS_9 = {
    cazador: { ps: 3, rs: 3, ag: 5, rc: 1 },
    destructor: { ps: 4, rs: 6, ag: 1, rc: 1 },
    guardian: { ps: 3, rs: 3, ag: 3, rc: 3 },
    cronomante: { ps: 1, rs: 1, ag: 5, rc: 5 },
    futurista: { ps: 2, rs: 5, ag: 3, rc: 2 },
    chaman: { ps: 3, rs: 2, ag: 4, rc: 3 },
    segador: { ps: 2, rs: 1, ag: 3, rc: 6 },
    aberrante: { ps: 6, rs: 3, ag: 1, rc: 2 },
    velocista: { ps: 3, rs: 2, ag: 6, rc: 1 },
  };
  var CONTEO_ESPERADO_9 = {
    cazador: { habilidades: 7, pasivas: 9 },
    destructor: { habilidades: 9, pasivas: 6 },
    guardian: { habilidades: 13, pasivas: 3 },
    cronomante: { habilidades: 13, pasivas: 4 },
    futurista: { habilidades: 13, pasivas: 4 },
    chaman: { habilidades: 9, pasivas: 8 },
    segador: { habilidades: 12, pasivas: 6 },
    aberrante: { habilidades: 11, pasivas: 6 },
    velocista: { habilidades: 10, pasivas: 6 },
  };
  var ANIMA_COSTE_HABILIDAD = 1;
  var ANIMA_COSTE_ESTRELLA = 2;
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
  function costeAnimaHabilidad(h) {
    return h && h["★"] ? ANIMA_COSTE_ESTRELLA : ANIMA_COSTE_HABILIDAD;
  }
  function costeBuildAnima(ids) {
    return (ids || []).reduce(function (total, id) {
      var h = HABILIDADES_TORMENTA.find(function (x) { return x.id === id; });
      return total + (h ? costeAnimaHabilidad(h) : 0);
    }, 0);
  }
  function tablaCosteKitAnima(habilidades, pasivas) {
    var porTier = {};
    var totalComprable = 0;
    for (var i = 0; i < habilidades.length; i++) {
      var h = habilidades[i];
      var cat = h.cat || "nativa";
      if (!porTier[cat]) porTier[cat] = { habilidades: 0, estrellas: 0, puntos: 0 };
      porTier[cat].habilidades++;
      if (h["★"]) porTier[cat].estrellas++;
      var puntos = cat === "nativa" ? 0 : costeAnimaHabilidad(h);
      porTier[cat].puntos += puntos;
      totalComprable += puntos;
    }
    var puntosPasivas = 0;
    for (var k = 0; k < (pasivas || []).length; k++) puntosPasivas += costeAnimaHabilidad(pasivas[k]);
    return {
      porTier: porTier,
      totalComprable: totalComprable,
      pasivas: { habilidades: (pasivas || []).length, puntos: puntosPasivas },
      totalConPasivas: totalComprable + puntosPasivas,
      animaCierreFull: Math.max(totalComprable, 9),
      nota: "Kit completo T1+T2+T3 = 18 pts: no cabe en Ánima 9; cierra en Ánima 18 (fuera del scope single-class).",
    };
  }
  var TORMENTA_KIT_ANIMA = {
  "porTier": {
    "nativa": {
      "habilidades": 2,
      "estrellas": 0,
      "puntos": 0
    },
    "t1": {
      "habilidades": 6,
      "estrellas": 2,
      "puntos": 8
    },
    "t2": {
      "habilidades": 6,
      "estrellas": 2,
      "puntos": 8
    },
    "t3": {
      "habilidades": 2,
      "estrellas": 0,
      "puntos": 2
    }
  },
  "totalComprable": 18,
  "pasivas": {
    "habilidades": 1,
    "puntos": 1
  },
  "totalConPasivas": 19,
  "animaCierreFull": 18,
  "nota": "Kit completo T1+T2+T3 = 18 pts: no cabe en Ánima 9; cierra en Ánima 18 (fuera del scope single-class)."
};
  var TORMENTA_RC_ANIMA = {
  "maxPorAnima": [
    6,
    6,
    6,
    9,
    9,
    12,
    12,
    12,
    12,
    12
  ],
  "regenPorAnima": [
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    3,
    3
  ],
  "inicialPorAnima": [
    2,
    2,
    2,
    3,
    3,
    4,
    4,
    4,
    4,
    4
  ],
  "bonoMaxAnima10": {
    "6": 3,
    "9": 6,
    "12": 9
  }
};
  var TORMENTA_BUILDS_ANIMA = {
  "anima0": {
    "puntos": 0,
    "habilidades": [],
    "coste": 0,
    "nota": "Solo nativas gratis: Sobrecarga y Descarga Eléctrica."
  },
  "anima1": {
    "puntos": 1,
    "habilidades": [
      "chispa"
    ],
    "coste": 1,
    "nota": "1 pt: Chispa (T1, 1) — ataque R6 40/15/20 + Aturdimiento 3 si el objetivo no está aturdido."
  },
  "anima2": {
    "puntos": 2,
    "habilidades": [
      "chispa",
      "imbuido_electrico"
    ],
    "coste": 2,
    "nota": "2 pts: + Imbuido Eléctrico (T1, 1) — +40 daño y +1 Aturdimiento al próximo ataque."
  },
  "anima3": {
    "puntos": 3,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "resistencia_electrica"
    ],
    "coste": 3,
    "nota": "3 pts: la 3ª prioridad (Canalización ★, 2) no cabe junto a Imbuido; el punto va a Resistencia Eléctrica (T1, 1), instantáneo defensivo."
  },
  "anima4": {
    "puntos": 4,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "canalizacion_magnetica"
    ],
    "coste": 4,
    "nota": "4 pts en T1 (1+1+2★). T2 ya está desbloqueado, pero el snapshot se limita a T1."
  },
  "anima5": {
    "puntos": 5,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "canalizacion_magnetica",
      "invocacion_rayo"
    ],
    "coste": 5,
    "nota": "5 pts: base de 4 + Invocación Rayo (T2, 1), primer ataque T2 60/30/20 + Aturd. 1 con escala RC."
  },
  "anima6": {
    "puntos": 6,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "canalizacion_magnetica",
      "invocacion_rayo",
      "electricidad_dirigida"
    ],
    "coste": 6,
    "nota": "6 pts: + Electricidad Dirigida (T2, 1) — área y +50% contra aturdido/vulnerable."
  },
  "anima7": {
    "puntos": 7,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "canalizacion_magnetica",
      "invocacion_rayo",
      "electricidad_dirigida",
      "fulguracion"
    ],
    "coste": 7,
    "nota": "7 pts: + Fulguración (T2, 1) — al aturdir, 3 RC: 60 daño verdadero + 4 Vulnerabilidad."
  },
  "anima8": {
    "puntos": 8,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "canalizacion_magnetica",
      "invocacion_rayo",
      "electricidad_dirigida",
      "fulguracion",
      "resistencia_electrica"
    ],
    "coste": 8,
    "nota": "8 pts: T3 (Forma/Golpe) sigue bloqueado en 8; el punto va a Resistencia Eléctrica (T1, 1) porque Canalización Eléctrica no tiene objetivo secundario en 1v1."
  },
  "anima9": {
    "puntos": 9,
    "habilidades": [
      "chispa",
      "imbuido_electrico",
      "canalizacion_magnetica",
      "invocacion_rayo",
      "electricidad_dirigida",
      "fulguracion",
      "golpe_sobrecarga",
      "forma_tormenta"
    ],
    "coste": 9,
    "nota": "Máximo comprable con 9 pts (1★ T1 + 5 de 1 pt + 2 T3); el kit completo (18) no cabe."
  }
};
  var TORMENTA_ANIMA = {
  "puntos": 0,
  "puntosMax": 9,
  "costeHabilidad": 1,
  "costeEstrella": 2,
  "gates": {
    "t2": 4,
    "t3": 9
  },
  "porPunto": {
    "ps": 8,
    "ag": 5
  },
  "rc": {
    "maxPorAnima": [
      6,
      6,
      6,
      9,
      9,
      12,
      12,
      12,
      12,
      12
    ],
    "regenPorAnima": [
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      3,
      3
    ],
    "inicialPorAnima": [
      2,
      2,
      2,
      3,
      3,
      4,
      4,
      4,
      4,
      4
    ],
    "bonoMaxAnima10": {
      "6": 3,
      "9": 6,
      "12": 9
    }
  },
  "costeKit": {
    "porTier": {
      "nativa": {
        "habilidades": 2,
        "estrellas": 0,
        "puntos": 0
      },
      "t1": {
        "habilidades": 6,
        "estrellas": 2,
        "puntos": 8
      },
      "t2": {
        "habilidades": 6,
        "estrellas": 2,
        "puntos": 8
      },
      "t3": {
        "habilidades": 2,
        "estrellas": 0,
        "puntos": 2
      }
    },
    "totalComprable": 18,
    "pasivas": {
      "habilidades": 1,
      "puntos": 1
    },
    "totalConPasivas": 19,
    "animaCierreFull": 18,
    "nota": "Kit completo T1+T2+T3 = 18 pts: no cabe en Ánima 9; cierra en Ánima 18 (fuera del scope single-class)."
  },
  "builds": {
    "anima0": {
      "puntos": 0,
      "habilidades": [],
      "coste": 0,
      "nota": "Solo nativas gratis: Sobrecarga y Descarga Eléctrica."
    },
    "anima1": {
      "puntos": 1,
      "habilidades": [
        "chispa"
      ],
      "coste": 1,
      "nota": "1 pt: Chispa (T1, 1) — ataque R6 40/15/20 + Aturdimiento 3 si el objetivo no está aturdido."
    },
    "anima2": {
      "puntos": 2,
      "habilidades": [
        "chispa",
        "imbuido_electrico"
      ],
      "coste": 2,
      "nota": "2 pts: + Imbuido Eléctrico (T1, 1) — +40 daño y +1 Aturdimiento al próximo ataque."
    },
    "anima3": {
      "puntos": 3,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "resistencia_electrica"
      ],
      "coste": 3,
      "nota": "3 pts: la 3ª prioridad (Canalización ★, 2) no cabe junto a Imbuido; el punto va a Resistencia Eléctrica (T1, 1), instantáneo defensivo."
    },
    "anima4": {
      "puntos": 4,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "canalizacion_magnetica"
      ],
      "coste": 4,
      "nota": "4 pts en T1 (1+1+2★). T2 ya está desbloqueado, pero el snapshot se limita a T1."
    },
    "anima5": {
      "puntos": 5,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "canalizacion_magnetica",
        "invocacion_rayo"
      ],
      "coste": 5,
      "nota": "5 pts: base de 4 + Invocación Rayo (T2, 1), primer ataque T2 60/30/20 + Aturd. 1 con escala RC."
    },
    "anima6": {
      "puntos": 6,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "canalizacion_magnetica",
        "invocacion_rayo",
        "electricidad_dirigida"
      ],
      "coste": 6,
      "nota": "6 pts: + Electricidad Dirigida (T2, 1) — área y +50% contra aturdido/vulnerable."
    },
    "anima7": {
      "puntos": 7,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "canalizacion_magnetica",
        "invocacion_rayo",
        "electricidad_dirigida",
        "fulguracion"
      ],
      "coste": 7,
      "nota": "7 pts: + Fulguración (T2, 1) — al aturdir, 3 RC: 60 daño verdadero + 4 Vulnerabilidad."
    },
    "anima8": {
      "puntos": 8,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "canalizacion_magnetica",
        "invocacion_rayo",
        "electricidad_dirigida",
        "fulguracion",
        "resistencia_electrica"
      ],
      "coste": 8,
      "nota": "8 pts: T3 (Forma/Golpe) sigue bloqueado en 8; el punto va a Resistencia Eléctrica (T1, 1) porque Canalización Eléctrica no tiene objetivo secundario en 1v1."
    },
    "anima9": {
      "puntos": 9,
      "habilidades": [
        "chispa",
        "imbuido_electrico",
        "canalizacion_magnetica",
        "invocacion_rayo",
        "electricidad_dirigida",
        "fulguracion",
        "golpe_sobrecarga",
        "forma_tormenta"
      ],
      "coste": 9,
      "nota": "Máximo comprable con 9 pts (1★ T1 + 5 de 1 pt + 2 T3); el kit completo (18) no cabe."
    }
  }
};
  return {
    CLASES_BASE: CLASES_BASE,
    CLASES_ORDEN: CLASES_ORDEN,
    NOMBRES_9: NOMBRES_9,
    PTS_9: PTS_9,
    CONTEO_ESPERADO_9: CONTEO_ESPERADO_9,
    ANIMA_COSTE_HABILIDAD: ANIMA_COSTE_HABILIDAD,
    ANIMA_COSTE_ESTRELLA: ANIMA_COSTE_ESTRELLA,
    costeAnimaHabilidad: costeAnimaHabilidad,
    costeBuildAnima: costeBuildAnima,
    tablaCosteKitAnima: tablaCosteKitAnima,
    TORMENTA_KIT_ANIMA: TORMENTA_KIT_ANIMA,
    TORMENTA_RC_ANIMA: TORMENTA_RC_ANIMA,
    TORMENTA_BUILDS_ANIMA: TORMENTA_BUILDS_ANIMA,
    TORMENTA_ANIMA: TORMENTA_ANIMA,
  };
});
