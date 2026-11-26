/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_ABERRANTE` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_ABERRANTE = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "aberrante",
  "nombre": "Aberrante",
  "fuente": "Classes 0.14.md 1430-1567",
  "statsDoc": {
    "ps": 350,
    "psPorPunto": 14,
    "rs": 120,
    "ag": 100,
    "agPorPunto": 3,
    "rc": 4
  },
  "habilidades": [
    {
      "id": "pozo_aberrante",
      "nombre": "Pozo Aberrante",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Área Circular 2 Crea un Pozo Aberrante en esta área. Dentro de ese área, cada vez que un aliado reciba una carga de efecto de estado, lo recibe el simbionte en su lugar. Puede quitar el área que quiera en su turno. Los ataques dañinos en área enemigos eliminarán el área del aberrante en las casillas afectadas",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1465
        ]
      },
      "detalles": "El Simbionte puede devorar enemigos caídos para fortalecerse.",
      "coste": {
        "as": 1,
        "rc": 1,
        "ap": 1,
        "alternativa": true
      },
      "sim": {
        "area": true
      }
    },
    {
      "id": "depredacion",
      "nombre": "Depredación",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El Simbionte puede devorar el cuerpo de un enemigo recién muerto y ganar tantos PS 10 veces los éxitos obtenidos. Puede usarse como reacción en el momento de eliminar a un enemigo para devorarlo al instante.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1473
        ]
      },
      "detalles": "El Simbionte puede devorar enemigos caídos para fortalecerse.",
      "potencia": "Si se realiza con AP cura 40 PS por éxito",
      "potencias": [],
      "coste": {
        "ap": 1,
        "rc": 1,
        "as": 1,
        "alternativa": true
      },
      "sim": {
        "curacion": true,
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "garras_terribles",
      "nombre": "Garras Terribles",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Imbuye un ataque con aura química. Añade RdE 3 y daño químico 30 a un ataque por el siguiente ataque.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1480
        ]
      },
      "perfilArma": true,
      "tipoDano": "quimico",
      "dano": {
        "tipo": "quimico",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 1
      }
    },
    {
      "id": "garras_extensibles",
      "nombre": "Garras Extensibles",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Realiza un ataque con un arma o desarmado que aumenta su alcance CAC en \\+2 y tiene Deslizo 5 Puede realizar esta habilidad para realizar ataques de oportunidad cuando una criatura se sale de su CAC si estuviese esta habilidad activa.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1486
        ]
      },
      "perfilArma": true,
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 1
      }
    },
    {
      "id": "pozo_protector",
      "nombre": "Pozo Protector",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Durante el próximo turno los ataques dirigidos a tus aliados en tu Pozo reciben una penalización. Los ataques al aberrante en cambio reciben proficiencia",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1492
        ]
      },
      "potencia": "Si lo haces con AP los ataques contra ti no reciben proficiencia",
      "potencias": [],
      "coste": {
        "as": 1,
        "rc": 1,
        "ap": 1,
        "alternativa": true
      },
      "utilidad": true
    },
    {
      "id": "pozo_afligidor",
      "nombre": "Pozo Afligidor",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "paralisis"
      ],
      "efecto": "Aplica Parálisis 1, Terror 1, Cansancio 1 a ti mismo y otra criatura en tu pozo",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1499
        ]
      },
      "potencia": "Por 1 RC adicional eliges otra criatura a la que aplicarlo",
      "potencias": [
        1
      ],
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
      "aplicaEE": "paralisis",
      "sim": {
        "terror": true
      },
      "utilidad": true
    },
    {
      "id": "aberrante_ii_7",
      "nombre": "Aberrante II 7",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Químico, 40 Bas ; 30 Agr ; 20 Crit RdE 1 El área se convierte Pozo Aberrante",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1514
        ]
      },
      "potencia": "Si daña a un enemigo en Pozo realiza 2 RdE adicional y en caso de aliado no daña",
      "potencias": [],
      "tipoDano": "quimico",
      "dano": {
        "tipo": "quimico",
        "bas": 40,
        "agr": 30,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "sim": {
        "area": true
      }
    },
    {
      "id": "gran_vortice",
      "nombre": "Gran Vórtice",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Químico, 20 Bas ; 60 Agr ; 20 Crit Arrastre 3 El área se convierte Pozo Aberrante",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1523
        ]
      },
      "potencia": "Si daña a un enemigo en Pozo realiza 2 casillas de arrastre adicionales y en caso de aliado no daña.",
      "potencias": [],
      "tipoDano": "quimico",
      "dano": {
        "tipo": "quimico",
        "bas": 20,
        "agr": 60,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "sim": {
        "area": true
      }
    },
    {
      "id": "cuerpo_fluido",
      "nombre": "Cuerpo Fluido",
      "cat": "t2",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El Aberrante puede gastar 1-3 RC para potenciar un rebate tras ver su resultado. Esto puede ayudar a ajustar un fallo o potenciar un esquive que ya fuera bueno de base. Por cada RC invertido, añade 1 proficiencia a la tirada. Además por cada éxito obtenido por encima de la tirada del ataque, el Simbionte se cura 30PS",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1532
        ]
      },
      "detalles": "El Simbionte puede devorar enemigos caídos para fortalecerse.",
      "coste": {
        "rc": [
          1,
          3
        ]
      },
      "instant": true,
      "trigger": "esquivar_cac",
      "sim": {
        "curacion": true,
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "tsunami",
      "nombre": "Tsunami",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Extiende el Pozo a todo el campo de batalla, y absorbes los Efectos de Estado de todas las criaturas. Hasta el final de tu próximo turno eres inmune a los efectos de los Efectos de Estado. Por cada 6 cargas de efecto de estado que tengas te curas 60PS y tus ataques desarmados realizan 10 Daño Básico y 30 Daño Agravado adicional",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1549
        ]
      },
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "plano": 30
      },
      "coste": {
        "ap": 1,
        "rc": 6,
        "as": 1,
        "alternativa": true
      },
      "sim": {
        "curacion": true
      }
    },
    {
      "id": "calamidad",
      "nombre": "Calamidad",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Ocupas 5 casillas contiguas adicionales, pudiendo cambiar las casillas adicionales y forma del cuerpo en una Acción de Movimiento.. Ganas 300 PS y 50 AG máximos y actuales. Gana 3 recuperaciones de AG Los ataques CAC ganan alcance \\+1. Puedes pasar a través de criaturas dañándolas a tu paso con 30 Quimico, no puedes terminar tu movimiento en una casilla ocupada. Mantienes este estado hasta caer por debajo de 0 PS.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1557
        ]
      },
      "detalles": "…",
      "potencia": "La primera vez por combate al caer por debajo de 0 PS, esta habilidad se activa automáticamente. En caso de faltar RC, se cura 25 PS menos por RC.",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 6,
        "alternativa": false
      },
      "sim": {
        "curacion": true
      },
      "utilidad": true
    }
  ],
  "pasivas": [
    {
      "id": "tentaculos",
      "nombre": "Tentáculos",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques sin armas en estado transformado provocan daño químico. Reemplaza el atributo Fuerza por Constitución como referencia de daño para el ataque desarmado. Los ataques desarmados ganan alcance \\+2, con posibilidad de zigzag o de atacar por encima de objetos y personajes. Sin embargo, el objetivo debe estar o en el Pozo o en contacto visual con el Aberrante.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1462
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "pozo_de_manos",
      "nombre": "Pozo de Manos",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques desarmados y habilidades del Aberrante pueden salir de cualquier posición del Pozo a coste de un éxito en el ataque. Esto sirve para realizar bloqueos, desvíos y contraataques contra enemigos en el Pozo",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1506
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "contagio",
      "nombre": "Contagio",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques desarmados y habilidades del Aberrante aplican 1 carga de Efecto de Estado que tenga el aberrante al dañar, al hacerlo se quita esa carga de efecto. Si realiza más efecto con este ataque mediante RdE se eliminan tantos puntos de efecto como cause.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1509
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "rastro_aterrador",
      "nombre": "Rastro Aterrador",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El aberrante deja por las casillas que pase Pozo Aberrante, si el aberrante crea un área cerrada de Pozo, el interior se convierte también. El aberrante puede decidir no crear área durante un movimiento.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1538
        ]
      },
      "pasiva": true,
      "sim": {
        "area": true
      }
    },
    {
      "id": "inmersion",
      "nombre": "Inmersión",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "En tu turno sin acción o después de una reacción puede cambiar su posición sin ataques de oportunidad a cualquier casilla del Pozo. Esto no cuenta como una acción de movimiento.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1541
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {
        "reaccion": true
      }
    },
    {
      "id": "forma_monstruosa",
      "nombre": "Forma Monstruosa",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Puedes ocupar 3 casillas contiguas adicionales, pudiendo cambiar las casillas adicionales y forma del cuerpo en una Acción de Movimiento. Puedes pasar a través de criaturas, pero no puedes terminar tu movimiento en una casilla ocupada. Los ataques CAC ganan alcance \\+1.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1544
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    }
  ],
  "pts": {
    "ps": 6,
    "rs": 3,
    "ag": 1,
    "rc": 2
  },
  "statsCanonicos": {
    "ps": 350,
    "rs": 90,
    "ag": 100,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 1,
    "extraPs": 14,
    "extraAg": 3
  },
  "statsSheet": {
    "ps": 350,
    "rs": 90,
    "ag": 100,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 1,
    "extraPs": 14,
    "extraAg": 3
  },
  "base": {
    "ps": 350,
    "rs": 90,
    "ag": 100,
    "rc": 6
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
