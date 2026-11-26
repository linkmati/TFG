/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_CRONOMANTE` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_CRONOMANTE = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "cronomante",
  "nombre": "Cronomante",
  "fuente": "Classes 0.14.md 515-661",
  "statsDoc": {
    "ps": 100,
    "psPorPunto": 6,
    "rs": 40,
    "ag": 140,
    "agPorPunto": 7,
    "rc": 10
  },
  "habilidades": [
    {
      "id": "bucle_de_epoca",
      "nombre": "Bucle de Época",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Repite la acción de una criatura, conservando la tirada obtenida en los dados. Esto puede ser útil para repetir un golpe cuya tirada es excepcional, o al contrario, para repetir una tirada pésima de un enemigo y usarla contra él, con un desvío por ejemplo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          541
        ]
      },
      "detalles": "Repite la acción de una criatura",
      "potencia": "Esta habilidad podrá repetir poderes celestiales, incluyendo su coste de RC además del coste base.",
      "potencias": [],
      "coste": {
        "as": 1,
        "rc": 1,
        "ap": 1,
        "alternativa": true
      },
      "sim": {
        "reaccion": true
      }
    },
    {
      "id": "oxidacion",
      "nombre": "Oxidación",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [
        "paralisis"
      ],
      "efecto": "Daño Arcano, 40 Bas ; 15 Agr ; 20 Crit Parálisis 2",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          549
        ]
      },
      "detalles": "\\-",
      "potencia": "Contra un enemigo de iniciativa superior, reduce su iniciativa en 1 al impactar.",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 40,
        "agr": 15,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "ee": {
        "id": "paralisis",
        "pot": 2
      },
      "aplicaEE": "paralisis"
    },
    {
      "id": "aceleracion",
      "nombre": "Aceleración",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "La criatura objetivo obtiene las siguientes ventajas durante su próximo turno: \\- Recibe una Acción Secundaria Natural. \\- Duplica todos sus movimientos.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          560
        ]
      },
      "detalles": "\\-",
      "coste": {
        "ap": 1,
        "rc": 1,
        "as": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "en_punto",
      "nombre": "En Punto",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Otorga \\+2 puntos de iniciativa a una criatura o a sí mismo",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          567
        ]
      },
      "detalles": "\\-",
      "potencia": "Si se realiza con principal, el objetivo recupera 10 PS por cada punto de iniciativa que tuviera el personaje al final de la acción.",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "sim": {
        "curacion": true
      },
      "utilidad": true
    },
    {
      "id": "crescendo",
      "nombre": "Crescendo",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "paralisis"
      ],
      "efecto": "Daño Arcano X (20 puntos de daño por cada punto de valor que tuviera el contador de rondas del combate.) Parálisis X (el contador de rondas del combate)",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          575
        ]
      },
      "detalles": "Aplica el peso del tiempo a una criatura.",
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "plano": 20
      },
      "coste": {
        "ap": 1,
        "rc": 1,
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "paralisis",
        "pot": 1
      },
      "aplicaEE": "paralisis"
    },
    {
      "id": "ajuste_de_agujas",
      "nombre": "Ajuste de Agujas",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Reduces la iniciativa del objetivo en 1 \\+ X, sacrificando X iniciativa propia",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          586
        ]
      },
      "detalles": "\\-",
      "coste": {
        "as": 1,
        "rc": 1,
        "ap": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "prorroga",
      "nombre": "Prórroga",
      "cat": "t2",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando una criatura fuese a eliminar un efecto de estado de forma natural, lo extiende por un turno más. No puede aplicarse en efectos que ya han sido prorrogados.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          605
        ]
      },
      "detalles": "\\-",
      "coste": {
        "rc": 3
      },
      "instant": true,
      "trigger": "instantaneo",
      "sim": {
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "reverberacion",
      "nombre": "Reverberación",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Puedes anular acciones propias o aliadas y guardarlas para usarlas más adelante. Solo se puede guardar una acción a la vez, pero se puede sobreescribir si decides guardar otra y no has usado la anterior. Esta habilidad puede guardar una acción repetida por el bucle de época o habilidades celestiales. Al usar la reacción, activas la acción que guardaste, usando los hitos originales. Esta acción siempre se lanza desde tu posición. Activación: instantáneo, 0 RC Lanzamiento: AS o reacción, 3 RC |",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          612
        ]
      },
      "detalles": "Puedes guardar un ataque y usarlo más tarde",
      "coste": {
        "as": 1,
        "rc": 0,
        "ap": 1,
        "alternativa": true
      },
      "instant": true,
      "sim": {
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "reloj_de_bolsillo",
      "nombre": "Reloj de Bolsillo",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "paralisis"
      ],
      "efecto": "El reloj se coloca en una casilla contigua al cronomante. Al principio del siguiente turno del cronomante, se desplaza hasta 6 casillas para atacar a un objetivo con una acción principal. El reloj no puede ser destruido. Daño Arcano 90 al impactar Parálisis 4",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          619
        ]
      },
      "detalles": "Crea un proyectil perseguidor que se activa al principio de su siguiente turno.",
      "potencia": "Al gastar 1 AP adicional, crea 2 relojes a la vez.",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "plano": 90
      },
      "coste": {
        "ap": 2,
        "rc": 3,
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "paralisis",
        "pot": 4
      },
      "aplicaEE": "paralisis"
    },
    {
      "id": "anacronismo",
      "nombre": "Anacronismo",
      "cat": "t2",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El cronomante consume hasta 3 puntos de su contador de iniciativa para incrementar el daño de un ataque en \\+10 Bas \\+15 Agr por cada punto de iniciativa consumido. Esta potenciación debe anunciarse antes de realizar el ataque.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          628
        ]
      },
      "detalles": "Potencia un ataque propio o de un aliado usando el tiempo.",
      "perfilArma": true,
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 3
      },
      "instant": true,
      "trigger": "instantaneo",
      "sim": {
        "reaccion": true
      }
    },
    {
      "id": "pausa",
      "nombre": "Pausa",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "paralisis"
      ],
      "efecto": "Al aplicar Parálisis en una criatura, puede aplicar también el efecto Atrapado. La cifra del efecto es 6 \\- la iniciativa de la criatura afectada, con un mínimo de 1 y máximo de 20\\. También puede realizarse en el turno del Cronomante usando 1 AP mientras el objetivo esté afectado por la parálisis.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          635
        ]
      },
      "estrella": true,
      "detalles": "Congela el tiempo de una criatura",
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "ee": {
        "id": "paralisis",
        "pot": 1
      },
      "aplicaEE": "paralisis",
      "utilidad": true
    },
    {
      "id": "solsticio",
      "nombre": "Solsticio",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Solo puede aplicarse en la criatura con la mayor cifra de iniciativa del combate. Divide la iniciativa de la criatura afectada entre 2, redondeando hacia abajo. Durante el ciclo actual, la criatura jugará dos turnos naturales, uno en su iniciativa original y otro en la nueva. Al final del ciclo, solo deberá quedar el turno con la nueva iniciativa.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          645
        ]
      },
      "detalles": "\\-",
      "coste": {
        "as": 1,
        "rc": 6,
        "ap": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "equinoccio",
      "nombre": "Equinoccio",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [
        "paralisis"
      ],
      "efecto": "Anula el siguiente turno de una criatura afectada por la parálisis. Esta criatura elimina el efecto de estado de parálisis y será como si no participase hasta su próximo turno. No puede usar sus acciones ni realizar reacciones.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          651
        ]
      },
      "detalles": "\\-",
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 6,
        "alternativa": true
      },
      "ee": {
        "id": "paralisis",
        "pot": 1
      },
      "aplicaEE": "paralisis",
      "sim": {
        "reaccion": true
      },
      "utilidad": true
    }
  ],
  "pasivas": [
    {
      "id": "estasis",
      "nombre": "Estasis",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Las habilidades de reducción de iniciativa reducen el doble contra enemigos que tengan el efecto de Parálisis activo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          583
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "fisura",
      "nombre": "Fisura",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando una habilidad del cronomante reduce la iniciativa de un enemigo por debajo de 0, realiza 30 puntos de daño Arcano a esa criatura por cada punto de iniciativa negativa en la que se quede. Esto hace que sea incrementalmente mejor contra enemigos que vayan quedando más y más abajo en la iniciativa.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          594
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "fundicion_temporal",
      "nombre": "Fundición Temporal",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El cronomante en su turno puede crear acciones para sí mismo por un coste de RC, siendo una Principal 3 RC y 1 RC por Secundaria contabilizando como acciones adicionales. Puede crear Reacciones fuera de su turno por 1 RC.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          597
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {
        "reaccion": true
      }
    },
    {
      "id": "tempo",
      "nombre": "Tempo",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Las habilidades del cronomante con efecto de parálisis aplican \\+2 de efecto y \\+20 daño básico en las rondas de combate con número par.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          602
        ]
      },
      "pasiva": true,
      "sim": {}
    }
  ],
  "pts": {
    "ps": 1,
    "rs": 1,
    "ag": 5,
    "rc": 5
  },
  "statsCanonicos": {
    "ps": 100,
    "rs": 30,
    "ag": 140,
    "rcMax": 12,
    "rcAnima10": 21,
    "rcPasivo": 2,
    "extraPs": 4,
    "extraAg": 7
  },
  "statsSheet": {
    "ps": 100,
    "rs": 30,
    "ag": 140,
    "rcMax": 12,
    "rcAnima10": 21,
    "rcPasivo": 2,
    "extraPs": 4,
    "extraAg": 7
  },
  "base": {
    "ps": 100,
    "rs": 30,
    "ag": 140,
    "rc": 12
  },
  "anima": {
    "puntos": 0,
    "puntosMax": 9,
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
        12,
        12,
        12,
        12,
        12,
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
      ]
    },
    "costeHabilidad": 1,
    "costeEstrella": 2
  }
};
  return {
    KIT: KIT,
    HABILIDADES: KIT.habilidades,
    PASIVAS: KIT.pasivas,
  };
});
