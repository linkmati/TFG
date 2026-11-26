/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_VELOCISTA` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_VELOCISTA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "velocista",
  "nombre": "Velocista",
  "fuente": "Classes 0.14.md 1568-1678",
  "statsDoc": {
    "ps": 200,
    "psPorPunto": 8,
    "rs": 60,
    "ag": 150,
    "agPorPunto": 8,
    "rc": 2
  },
  "habilidades": [
    {
      "id": "combinacion_luminica",
      "nombre": "Combinación Lumínica",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Después de un ataque exitoso, los ataques a partir del segundo pueden potenciarse. Algunas ventajas de combinación pueden realizarse a partir de cierto número de golpes seguidos, y otros se ven potenciados según en qué golpe se use. La combinación se reinicia al inicio de cada ciclo. Variante 1: Exhalación 2º Golpe: Si el ataque consigue dañar al enemigo, restaura la acción consumida para el ataque, dentro del límite de adicionales. Variante 2: Certeza 2º+ Golpe: el ataque hace daño básico al objetivo aunque logre esquivar con éxito. Variante 3: Redoble 3º Golpe: añade doble impacto al ataque pero impide el daño crítico. Si impacta dos veces, cuenta como dos golpes para la combinación. Variante 4: Impulso 3º+ Golpe: realiza un movimiento de retirada secundario después del ataque. |",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1597
        ]
      },
      "detalles": "El velocista potencia sus ataques cuando impacta a un enemigo repetidas veces.",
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
      },
      "sim": {
        "potenciable": true
      }
    },
    {
      "id": "gancho",
      "nombre": "Gancho",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "4º Golpe: el golpe es crítico asegurado, \\+20 daño crítico para el ataque. 6º Golpe: añade Derribo al ataque, \\+15 daño agravado para el ataque.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1606
        ]
      },
      "detalles": "Nueva habilidad para usar en combos",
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
      },
      "sim": {
        "derribo": true
      }
    },
    {
      "id": "flujo",
      "nombre": "Flujo",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "2,4º Golpe: si el ataque es una acción secundaria adicional, no tiene coste. 5º Golpe: si el ataque es una acción principal adicional, reduce su coste al mínimo (20 AG).",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1612
        ]
      },
      "detalles": "Nueva habilidad para usar en combos",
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
      "id": "patada_quebradora",
      "nombre": "Patada Quebradora",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "vulnerabilidad"
      ],
      "efecto": "2,3º Golpe: CAC+1, Vulnerabilidad 1 5º Golpe: \\+20 daño crítico, RdE \\+2",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1618
        ]
      },
      "detalles": "Nueva habilidad para usar en combos",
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
      },
      "ee": {
        "id": "vulnerabilidad",
        "pot": 1
      },
      "aplicaEE": "vulnerabilidad"
    },
    {
      "id": "esquive_perfecto",
      "nombre": "Esquive Perfecto",
      "cat": "t1",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El Velocista puede gastar 1-3 RC para potenciar un esquive tras ver su resultado. Esto puede ayudar a ajustar un fallo o potenciar un esquive que ya fuera bueno de base. Por cada RC invertido, añade 1 proficiencia a la tirada.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1624
        ]
      },
      "detalles": "…",
      "coste": {
        "rc": [
          1,
          3
        ]
      },
      "instant": true,
      "trigger": "esquivar_cac",
      "sim": {
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "aceleracion",
      "nombre": "Aceleración",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "\\+1 Máximo de Acciones Adicionales para el turno actual.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1630
        ]
      },
      "estrella": true,
      "detalles": "El velocista acelera pudiendo así hacer más acciones en un mismo espacio de tiempo",
      "coste": {
        "rc": 1
      },
      "utilidad": true
    },
    {
      "id": "tag",
      "nombre": "Tag",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "2,4º Golpe: si el ataque impacta, un aliado en contacto CAC con el mismo enemigo o con línea visual en rango, puede realizar un ataque principal como reacción. 6º Golpe: Bajo las mismas condiciones que el anterior, permite al aliado hacer un ataque con \\+30 daño agravado y \\+3 RdE. En ambos casos, el enemigo deberá reaccionar si lo desea a los golpes por separado.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1641
        ]
      },
      "detalles": "Nueva habilidad para usar en combos",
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
      "sim": {
        "area": true,
        "reaccion": true
      }
    },
    {
      "id": "cierre",
      "nombre": "Cierre",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "vulnerabilidad"
      ],
      "efecto": "6º Golpe: ataque con \\+30 básico \\+45 agravado, Vulnerabilidad 2\\. 8º Golpe: ataque con \\+45 agravado, \\+80 crítico, Vulnerabilidad 4\\. En ambos casos, al realizar este ataque siempre reinicia el contador de combinación lumínica.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1656
        ]
      },
      "estrella": true,
      "detalles": "Nueva habilidad para usar en combos",
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 30,
        "agr": 45,
        "crit": 80
      },
      "coste": {
        "rc": 3
      },
      "ee": {
        "id": "vulnerabilidad",
        "pot": 2
      },
      "aplicaEE": "vulnerabilidad"
    },
    {
      "id": "tiempo_en_una_botella",
      "nombre": "Tiempo en Una Botella",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El velocista acelera a una velocidad inhumana interrumpiendo el turno de quien estuviese en juego y actuando de vuelta este ciclo. Esta habilidad interrumpe el turno actual, ya fuera de un aliado o enemigo, que deberá retomarlo después del nuevo turno del Velocista. Mantiene el contador de “Combinación Lumínica” en el punto en el que estuviera si el Velocista ya actuó durante el ciclo. En caso de que fuera a actuar después, mantiene el contador de la combinación para su turno natural. El uso de esta habilidad está limitado a 1 vez por ciclo de combate.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1667
        ]
      },
      "detalles": "El velocista acelera a una velocidad inhumana interrumpiendo el turno de quien estuviese en juego y actuando de vuelta este ciclo. Esta habilidad interrumpe el turno actual, ya fuera de un aliado o enemigo, que deberá retomarlo después del nuevo turno del Velocista. Mantiene el contador de “Combinación Lumínica” en el punto en el que estuviera si el Velocista ya actuó durante el ciclo. En caso de que fuera a actuar después, mantiene el contador de la combinación para su turno natural. El uso de esta habilidad está limitado a 1 vez por ciclo de combate.",
      "coste": {
        "as": 1,
        "rc": 6,
        "ap": 1,
        "alternativa": true
      },
      "sim": {
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "finisher",
      "nombre": "Finisher",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Al vencer la tirada, atrapa al enemigo en una combinación tan rápida que no podrá defenderse. Si el velocista falla su tirada de técnica inicial, la habilidad entera se pierde. Usando la tirada inicial, realiza 3 ataques usando acciones de combinación que tenga disponibles que pueden ir en cualquier orden, y el enemigo no podrá defenderse. No puede repetir golpes.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1672
        ]
      },
      "detalles": "El velocista trata de atrapar al oponente en su movimiento final.",
      "perfilArma": true,
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 6,
        "alternativa": true
      }
    }
  ],
  "pasivas": [
    {
      "id": "vibracion",
      "nombre": "Vibración",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Al realizar un esquive exitoso, cuando fuera a moverse una o varias casillas, puede en su lugar convertir el número de casillas que se fuera a desplazar en recuperaciones de aguante. Esto permite mantenerse en la posición original tras un esquive, y habilita los esquives estando acorralado.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1594
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "hiperactividad",
      "nombre": "Hiperactividad",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Las acciones adicionales de movimiento no se contabilizan dentro del máximo de acciones adicionales.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1636
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "elegancia",
      "nombre": "Elegancia",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Tras un ataque de combinación exitoso, realizar otro ataque de combinación que no se haya usado durante la combinación actual aporta un contador de ventaja. Estas ventajas pueden acumularse hasta 6 y se pueden utilizar en cualquier cantidad para una tirada de Técnica o Agilidad. El uso de las ventajas debe especificarse antes de realizar la tirada.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1647
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "juego_de_pies",
      "nombre": "Juego de Pies",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Al realizar un movimiento, puede elegir incrementar el contador de combinación lumínica en \\+1.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1650
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "celeridad_imposible",
      "nombre": "Celeridad Imposible",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques que aseguran daño básico pese a ser esquivados pierden su efecto contra el velocista. Permite esquivar cualquier ataque de proyectil sin desventaja. Al esquivar proyectiles, duplica el número de casillas de movimiento tras un éxito.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1653
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "c_c_c_combo_breaker",
      "nombre": "C-C-C-Combo Breaker",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los contraataques exitosos pueden dar paso a una combinación lumínica. Tras un contraataque exitoso, el velocista puede realizar ataques usando sus acciones o por el valor de contraataques secundarios de reacción por 40 AG, antes de que el enemigo continúe su turno. La combinación puede continuar hasta que uno de los ataques falle, y si ocurre, no se podrá utilizar este rasgo hasta que termine el turno de este enemigo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          1662
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {
        "reaccion": true
      }
    }
  ],
  "pts": {
    "ps": 3,
    "rs": 2,
    "ag": 6,
    "rc": 1
  },
  "statsCanonicos": {
    "ps": 200,
    "rs": 60,
    "ag": 150,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 0,
    "extraPs": 8,
    "extraAg": 8
  },
  "statsSheet": {
    "ps": 200,
    "rs": 60,
    "ag": 150,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 0,
    "extraPs": 8,
    "extraAg": 8
  },
  "base": {
    "ps": 200,
    "rs": 60,
    "ag": 150,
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
