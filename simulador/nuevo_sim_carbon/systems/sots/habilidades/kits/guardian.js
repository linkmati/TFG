/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_GUARDIAN` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_GUARDIAN = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "guardian",
  "nombre": "Guardián",
  "fuente": "Classes 0.14.md 151-289",
  "statsDoc": {
    "ps": 200,
    "psPorPunto": 8,
    "rs": 120,
    "ag": 120,
    "agPorPunto": 5,
    "rc": 6
  },
  "habilidades": [
    {
      "id": "bendicion",
      "nombre": "Bendición",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Otorga 1 inmunidad a sí mismo o un aliado objetivo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          177
        ]
      },
      "potencia": "Si se hace con AP, \\+2 de iniciativa al objetivo.",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      }
    },
    {
      "id": "alas_doradas",
      "nombre": "Alas Doradas",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Aspecto 1: Vuelo Sagrado El personaje puede desplegar unas alas etéreas de luz para volar. Desplegar las alas y volar requiere una acción (principal o secundaria), y al perder todo el aguante o al ser derribado, el personaje deja de volar. Aumenta el movimiento de la acción principal y la secundaria en 2 cada una. Lanzamiento: AP o AS Aspecto 2: Bloqueo Divino El guardián puede realizar una acción o reacción para realizar un bloqueo que utiliza las alas como un escudo realizando una tirada de Técnica. Al hacerlo protege también a aliados contiguos al guardián en un Área Circular 1\\. Esta habilidad puede activarse tanto si el personaje está volando como si no. Este escudo funciona como uno de tipo pesado, pudiendo bloquear proyectiles, ataques CAC y áreas proyectadas. Lanzamiento: AP, AS o reacción",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          184
        ]
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "alternativa": true
      },
      "sim": {
        "area": true,
        "escudo": true,
        "vuelo": true,
        "derribo": true,
        "reaccion": true
      }
    },
    {
      "id": "golpe_del_juicio",
      "nombre": "Golpe del Juicio",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Imbuye un ataque con aura de luz. Añade daño arcano 40 a un ataque por el siguiente ataque. Gana \\+1 al contador de iniciativa del personaje si daña al objetivo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          190
        ]
      },
      "detalles": "Imbuye un arma con efecto sagrado.",
      "potencia": "\\+20 daño mientras contra enemigos de iniciativa inferior.",
      "potencias": [],
      "perfilArma": true,
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 1
      }
    },
    {
      "id": "esquirla_luminosa",
      "nombre": "Esquirla Luminosa",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "debilidad"
      ],
      "efecto": "Daño Arcano 40 Bas ; 15 Agr ; 20 Crit Debilidad 1",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          197
        ]
      },
      "detalles": "Dispara un proyectil sagrado.",
      "potencia": "\\+20 daño básico contra enemigos con cargas de debilidad.",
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
        "id": "debilidad",
        "pot": 1
      },
      "aplicaEE": "debilidad"
    },
    {
      "id": "aleteo_majestuoso",
      "nombre": "Aleteo Majestuoso",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Retroceso X (Éxitos restantes), Derribo",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          206
        ]
      },
      "detalles": "Bate las alas y genera una corriente de aire hacia los enemigos",
      "potencia": "Si no estás volando, el área pasa a ser circular proyectada 3 y comienza a volar",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "sim": {
        "area": true,
        "vuelo": true,
        "retroceso": true,
        "derribo": true
      },
      "utilidad": true
    },
    {
      "id": "fronteras_del_eden",
      "nombre": "Fronteras del Edén",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Cualquier efecto curativo que afecte al Guardián o a un aliado, puede replicarse en sí mismo u a uno o varios aliados cercanos. Esto afecta a cualquier recuperación de AG o PS.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          218
        ]
      },
      "estrella": true,
      "detalles": "—",
      "potencia": "Si se usa como acción principal, otorga \\+1 al contador de iniciativa del Guardián o el aliado afectado.",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 1,
        "alternativa": true
      },
      "sim": {
        "curacion": true,
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "omnipresencia",
      "nombre": "Omnipresencia",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El guardián desaparece de su posición, y se materializa en una casilla libre, provoca daño Arcano 30; 30; 20 en área al aparecer y Refuerzo de Efecto \\+2. Esta acción no puede ser interrumpida en su origen.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          229
        ]
      },
      "detalles": "El guardián puede viajar a cualquier lugar del mapa sin desplazarse.",
      "potencia": "Provoca 40 de daño Arcano adicional al activar un efecto de estado en un enemigo.",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 30,
        "agr": 30,
        "crit": 20
      },
      "coste": {
        "as": 1,
        "rc": 3,
        "ap": 1,
        "alternativa": true
      },
      "sim": {
        "area": true
      }
    },
    {
      "id": "justicia_desde_el_cielo",
      "nombre": "Justicia Desde el Cielo",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Para realizar esta habilidad, el personaje debe estar volando. Vuela y cae desde el cielo, creando una onda de energía sagrada al aterrizar. Los enemigos deben resistir una tirada de voluntad o son provocados y reciben 60 puntos de daño arcano. El Guardián deja de volar al realizar esta habilidad.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          238
        ]
      },
      "detalles": "Realiza un descenso en picado.",
      "potencia": "Al realizarse con acción principal, sana 60 PS a todos los aliados en el área.",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "plano": 60
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "sim": {
        "area": true,
        "curacion": true,
        "vuelo": true
      }
    },
    {
      "id": "via_crucis",
      "nombre": "Via Crucis",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "debilidad"
      ],
      "efecto": "El guardián puede ganar hasta 6 puntos de carga de debilidad sobre sí mismo para conseguir 1 inmunidad sobre sí mismo por cada 2 puntos que active de esta manera. Mediante esta habilidad, el máximo de inmunidades activas a la vez en el Guardián asciende a 6 momentáneamente.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          247
        ]
      },
      "detalles": "\\-",
      "coste": {
        "ap": 1,
        "rc": 3,
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "debilidad",
        "pot": 1
      },
      "aplicaEE": "debilidad",
      "utilidad": true
    },
    {
      "id": "tentacion_oscura",
      "nombre": "Tentación Oscura",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El guardián destruye todos los escudos presentes sobre sí mismo, y obtiene una potenciación de daño de \\+10 Básico \\+15 Agravado hasta el final del turno por cada escudo destruido de esta manera.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          253
        ]
      },
      "detalles": "Por un momento, la luz del guardián se transforma en oscuridad pura.",
      "coste": {
        "rc": 3
      },
      "sim": {
        "escudo": true
      },
      "utilidad": true
    },
    {
      "id": "el_sandwich_de_la_doble_muerte_de_historias_corrientes",
      "nombre": "El Sandwich de la Doble Muerte de Historias Corrientes",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "debilidad"
      ],
      "efecto": "El Guardián genera un área lineal, considerando su posición actual como una casilla del área. El área provoca daño Arcano 30 Bas; 30 Agr; 20 Crit, exceptuando al propio Guardián. A los lados del área, genera paredes etéreas hasta el cielo que provocan daño Arcano 50, Debilidad 1 al ser atravesadas. Al cruzarlas, desaparecen. Las paredes desaparecen al inicio del siguiente turno del Guardián.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          259
        ]
      },
      "detalles": "El Guardián parte el campo de batalla en dos y genera paredes a los lados",
      "potencia": "Para mantenerlo durante más turnos, paga 3 RC cada turno nuevo. Reaparecen las paredes destruidas. Para poder potenciar EL SANDWICH DE LA DOBLE MUERTE DE HISTORIAS CORRIENTES, debes mantenerte dentro del área única lineal original.",
      "potencias": [
        3
      ],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 30,
        "agr": 30,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "rc": 3,
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "debilidad",
        "pot": 1
      },
      "aplicaEE": "debilidad",
      "sim": {
        "area": true
      }
    },
    {
      "id": "dies_irae",
      "nombre": "Dies Irae",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [
        "debilidad"
      ],
      "efecto": "Arcano, 30 Bas ; 60 Agr ; 20 Crit Debilidad 1",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          276
        ]
      },
      "detalles": "Dispara 3 proyectiles diferenciados que usan la misma tirada y que pueden impactar a varios enemigos. No hay límite de impactos por enemigo.",
      "potencia": "Si uno de los impactos daña a un enemigo afectado por la debilidad, dispara un proyectil adicional contra ese enemigo.",
      "potencias": [],
      "tipoDano": "arcano",
      "dano": {
        "tipo": "arcano",
        "bas": 30,
        "agr": 60,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "rc": 6,
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "debilidad",
        "pot": 1
      },
      "aplicaEE": "debilidad"
    },
    {
      "id": "santuario",
      "nombre": "Santuario",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [
        "debilidad"
      ],
      "efecto": "Gana 3 inmunidad sobre sí mismo. Hasta perder todas sus inmunidades, cada vez que se destruye una de sus inmunidades, el que la ha destruido recibe Debilidad 3 y el Guardián se cura 50 PS.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          284
        ]
      },
      "detalles": "\\-",
      "coste": {
        "ap": 1,
        "rc": 6,
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "debilidad",
        "pot": 3
      },
      "aplicaEE": "debilidad",
      "sim": {
        "curacion": true
      },
      "utilidad": true
    }
  ],
  "pasivas": [
    {
      "id": "aureola",
      "nombre": "Aureola",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Si no eres el primero en iniciativa, suma 1 de Iniciativa al principio de tu turno. Si estás el primero, convierte la ventaja a criaturas de menor iniciativa en una proficiencia",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          215
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "halo",
      "nombre": "Halo",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Por cada 3RC gastados en el mismo turno genera una inmunidad sobre sí mismo.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          268
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "providencia",
      "nombre": "Providencia",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando tienes 3 inmunidades activas sobre ti, al conseguir inmunidades adicionales, puedes en su lugar pasarlas al aliado más cercano.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          271
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    }
  ],
  "pts": {
    "ps": 3,
    "rs": 3,
    "ag": 3,
    "rc": 3
  },
  "statsCanonicos": {
    "ps": 200,
    "rs": 90,
    "ag": 120,
    "rcMax": 9,
    "rcAnima10": 15,
    "rcPasivo": 1,
    "extraPs": 8,
    "extraAg": 5
  },
  "statsSheet": {
    "ps": 200,
    "rs": 90,
    "ag": 120,
    "rcMax": 9,
    "rcAnima10": 15,
    "rcPasivo": 1,
    "extraPs": 8,
    "extraAg": 5
  },
  "base": {
    "ps": 200,
    "rs": 90,
    "ag": 120,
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
