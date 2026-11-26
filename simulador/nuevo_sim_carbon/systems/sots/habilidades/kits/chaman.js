/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_CHAMAN` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_CHAMAN = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "chaman",
  "nombre": "Chamán",
  "fuente": "Classes 0.14.md 776-901",
  "statsDoc": {
    "ps": 150,
    "psPorPunto": 8,
    "rs": 80,
    "ag": 130,
    "agPorPunto": 13,
    "rc": 4
  },
  "habilidades": [
    {
      "id": "familiar_espiritual",
      "nombre": "Familiar Espiritual",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [
        "invocacion"
      ],
      "efecto": "El Familiar es una criatura pequeña que comparte las estadísticas, el valor de Movimiento y no tiene turno propio. Consume las acciones, AG y RC del Chamán para actuar. El Familiar se puede mover de forma independiente o copiar el movimiento del Chamán de forma simultánea si el terreno lo permite. En combate, el Familiar posee X (Carisma) Inmunidades y cualquier impacto recibido, y cuando pierde contra un choque, bloqueo o desvío le restará un Escudo. No puede realizar Reacciones y no para movimiento tras recibir ataques de oportunidad. Si sus escudos llegan a cero, el Familiar desaparecerá hasta que vuelva a ser invocarlo. El Familiar no podrá salir del alcance de esta habilidad, siendo forzado a mantenerse dentro, disipándose de no poder estar en rango. Aspecto 1: Invocación Espiritual Invoca al Familiar espiritual en una casilla libre hasta distancia X (Carisma) Si el familiar está en el campo de batalla se puede usar esta habilidad para regenerarle 3 inmunidades Lanzamiento: 1 AP, 1 RC Aspecto 2: Ataque de Familiar Atributo: Técnica Alcance: CAC del Familiar Daño: Arcano; 40 Bas; 45 Agr; 40 Crit Lanzamiento: 1 AP o AS, 1 RC |",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          802
        ]
      },
      "detalles": "El personaje inicia el combate materializando a su Familiar Espiritual",
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 40,
        "agr": 45,
        "crit": 40
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "ee": {
        "id": "invocacion",
        "pot": 1
      },
      "aplicaEE": "invocacion",
      "sim": {
        "escudo": true,
        "invocacion": true,
        "reaccion": true
      }
    },
    {
      "id": "mutilacion_del_alma",
      "nombre": "Mutilación del Alma",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "fractura"
      ],
      "efecto": "Daño Arcano, 10 Bas; 15 Agr; 80 Crit Fractura 1",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          814
        ]
      },
      "potencia": "Si la anterior acción del Familiar fue un movimiento, realiza Fractura \\+2",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 10,
        "agr": 15,
        "crit": 80
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "ee": {
        "id": "fractura",
        "pot": 1
      },
      "aplicaEE": "fractura"
    },
    {
      "id": "apoptosis",
      "nombre": "Apoptosis",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El familiar se lanza sobre una criatura objetivo, otorgando en su siguiente acción tantas ventajas o desventajas como éxitos consiga",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          823
        ]
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "aullido",
      "nombre": "Aullido",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Los enemigos deben resistir una tirada de voluntad o ser provocados por el Familiar.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          831
        ]
      },
      "potencia": "Si se hace con AP le restaura una inmunidad al Familiar",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "aullido_profano",
      "nombre": "Aullido Profano",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "fractura"
      ],
      "efecto": "Daño Arcano, 50 Bas; 15 Agr; 20 Crit Fractura 3",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          863
        ]
      },
      "potencia": "Si el área incluye aliados este ataque no realiza Fractura y realiza 40 de daño Básico adicional",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 50,
        "agr": 15,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "ee": {
        "id": "fractura",
        "pot": 3
      },
      "aplicaEE": "fractura",
      "sim": {
        "area": true
      }
    },
    {
      "id": "caverna",
      "nombre": "Caverna",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El Familiar se queda inmovil. Mientras se mantenga en esta forma, funcionará como una cúpula bloqueando todo ataque o habilidad que quiera entrar o salir que no provenga del Chamán o de sus aliados. Es decir, que el chamán y sus aliados podrán atacar a enemigos que estén fuera pero los enemigos deberán destruir al Familiar primero para poder dañar a los que estén dentro. Este área dura hasta el inicio del siguiente turno del chamán o hasta que el Chamán la desactive.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          872
        ]
      },
      "estrella": true,
      "potencia": "Puedes gastar 1 RC adicional al tirar esta habilidad para regenerar 1 inmunidad del familiar.",
      "potencias": [
        1
      ],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "sim": {
        "area": true,
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "camada",
      "nombre": "Camada",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El Chamán genera 1 Familiar adicional que comparte el contador de inmunidades con el original. La habilidad “Tándem” y los rangos “Apoyo Efectivo” , “Sinergia” y “Presencia” son independientes para cada Familiar. Esta habilidad se puede usar para generar múltiples familiares, sin límite numérico.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          880
        ]
      },
      "estrella": true,
      "coste": {
        "ap": 1,
        "rc": 3,
        "as": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "fusion_espiritual",
      "nombre": "Fusión Espiritual",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El familiar se une con el Chamán. Otorgando al Chamán las habilidades del Familiar, reduciendo su coste en 1 RC y recibiendo mitad de daño por tantos golpes como Inmunidades tuviese el Familiar al fusionarse. Esta habilidad dura hasta el final del turno actual.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          888
        ]
      },
      "coste": {
        "rc": 6
      },
      "utilidad": true
    },
    {
      "id": "gran_espiritu",
      "nombre": "Gran Espíritu",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Un Familiar aumenta a tamaño grande, sus rango CAC y tamaño de áreas aumenta en 1\\. El daño que realiza incrementa en \\+20 Bas, \\+30 Agr y las tiradas que realiza tienen Proficiencia. Adicionalmente recupera todas las inmunidades. Esta transformación dura hasta el final del siguiente turno del chamán.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          894
        ]
      },
      "coste": {
        "ap": 1,
        "rc": 6,
        "as": 1,
        "alternativa": true
      },
      "sim": {
        "area": true
      },
      "utilidad": true
    }
  ],
  "pasivas": [
    {
      "id": "tandem",
      "nombre": "Tándem",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando el Chamán hace una acción de ataque el Familiar puede realizar una habilidad que requiera acción AS por 1RC más que el coste de la habilidad usada, esto no tiene coste de acción y se realiza un tirada secundaria de la acción.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          809
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "extension_espiritual",
      "nombre": "Extensión Espiritual",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los Ataque CAC del Familiar se extienden a CAC+1 y los ataques en área aumentan su área en 1\\.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          840
        ]
      },
      "pasiva": true,
      "sim": {
        "area": true
      }
    },
    {
      "id": "transfusion_animica",
      "nombre": "Transfusión Anímica",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando el Familiar daña al Chamán o a un aliados, en su lugar restaura tantos PS como el daño básico de la habilidad. Al curar a un aliado, pierde una inmunidad.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          843
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {
        "curacion": true
      }
    },
    {
      "id": "sinergia",
      "nombre": "Sinergia",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El primer uso de Tándem cada turno es gratuito solo teniendo que pagar el RC de la habilidad. Además, el movimiento del Familiar es gratuito una vez por turno, pudiendo desplazarse a cualquier casilla de su rango.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          846
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "pneuma",
      "nombre": "Pneuma",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El Familiar puede realizar Ataques de Oportunidad de Acción Secundaria usando la Habilidad “Ataque de Familiar”, pero gasta una inmunidad al hacerlo una inmunidad.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          851
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "elementalismo",
      "nombre": "Elementalismo",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Al seleccionar esta habilidad, se elige un tipo de daño elemental para reemplazar el daño arcano del Familiar. Esta opción puede adquirirse en múltiples ocasiones para incorporar diferentes tipos de daño, decidiendo cuál emplear en cada ataque. El Familiar puede elegir el tipo de daño de su ataque al lanzarlo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          854
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "transposicion",
      "nombre": "Transposición",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Como acción de movimiento, el Chamán puede decidir intercambiar posiciones con el Familiar. Este movimiento no causa Ataques de Oportunidad",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          857
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "apoyo_efectivo",
      "nombre": "Apoyo Efectivo",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Ataques que dañen a enemigos en el Área de Amenaza del Familiar aplican RdE 1",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          860
        ]
      },
      "pasiva": true,
      "sim": {
        "area": true
      }
    }
  ],
  "pts": {
    "ps": 3,
    "rs": 2,
    "ag": 4,
    "rc": 3
  },
  "statsCanonicos": {
    "ps": 200,
    "rs": 60,
    "ag": 130,
    "rcMax": 9,
    "rcAnima10": 15,
    "rcPasivo": 1,
    "extraPs": 8,
    "extraAg": 6
  },
  "statsSheet": {
    "ps": 200,
    "rs": 60,
    "ag": 130,
    "rcMax": 9,
    "rcAnima10": 15,
    "rcPasivo": 1,
    "extraPs": 8,
    "extraAg": 6
  },
  "base": {
    "ps": 200,
    "rs": 60,
    "ag": 130,
    "rc": 9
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
        9,
        9,
        9,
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
