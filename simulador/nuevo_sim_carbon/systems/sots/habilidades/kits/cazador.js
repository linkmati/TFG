/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_CAZADOR` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_CAZADOR = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "cazador",
  "nombre": "Cazador",
  "fuente": "Classes 0.14.md 405-514",
  "statsDoc": {
    "ps": 200,
    "psPorPunto": 8,
    "rs": 120,
    "ag": 140,
    "agPorPunto": 7
  },
  "habilidades": [
    {
      "id": "fijar_objetivo",
      "nombre": "Fijar Objetivo",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Reduce a 0 la dificultad por distancia si es un ataque de alcance. También ignora cualquier dificultad añadida como desventaja o penalización. Además, ignora la protección otorgada por los escudos.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          434
        ]
      },
      "detalles": "Realiza un ataque con excepcional precisión contra un enemigo al tomar un tiempo para fijar el objetivo primero.",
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
      "instant": true,
      "sim": {
        "escudo": true,
        "reaccion": true
      }
    },
    {
      "id": "vision_remota",
      "nombre": "Visión Remota",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "invocacion"
      ],
      "efecto": "Crea una constructo fijo de donde el Cazador cuenta como si estuviese mirando, pudiendo localizar o ver en otra posición. Por ejemplo, su espalda está cubierta por esta visión un ataque proveniente de ese campo de visión no contaría como por la espalda. Solo puede existir uno de estos constructos a la vez, destruyéndose el original si se vuelve usar esta habilidad.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          452
        ]
      },
      "coste": {
        "as": 1,
        "rc": 1,
        "ap": 1,
        "alternativa": true
      },
      "ee": {
        "id": "invocacion",
        "pot": 1
      },
      "aplicaEE": "invocacion",
      "sim": {
        "invocacion": true
      },
      "utilidad": true
    },
    {
      "id": "trampa_improvisada",
      "nombre": "Trampa Improvisada",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "En un rango X (Constitución) dejas una trampa visible o invisible a elección del Cazador. Esta trampa se activa cuando un enemigo camina sobre cerca de esta en un área circular 1, es inmovilizado y el próximo ataque que le impacte es crítico asegurado. Si una criatura ha visto al Cazador usar esta habilidad puede tirar Constitución o Mente contra CON/3 del Cazador para verla. Si un enemigo la ve, se revela para todos los enemigos. Si la trampa es dañada, se destruye.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          466
        ]
      },
      "potencia": "Si se hace con AP se crean 2 trampas",
      "potencias": [],
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "sim": {
        "area": true,
        "inmoviliza": true,
        "sigilo": true
      },
      "utilidad": true
    },
    {
      "id": "ataque_penetrante",
      "nombre": "Ataque Penetrante",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "marca"
      ],
      "efecto": "El ataque atraviesa el enemigo, pudiendo dar al enemigo más cercano en la dirección del ataque. En caso de ataque de rango el ataque que impacta pierde un éxito y tiene un rango máximo de 3 casillas. En caso de ataque CAC respeta el rango CAC del arma y no pierde éxitos alineando los enemigos. Este ataque también puede atravesar paredes",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          474
        ]
      },
      "potencia": "Este ataque ignora todas las resistencias y escudos si el enemigo está afectado por Marca.",
      "potencias": [],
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
      "ee": {
        "id": "marca",
        "pot": 1
      },
      "aplicaEE": "marca",
      "sim": {
        "area": true,
        "escudo": true
      }
    },
    {
      "id": "fuego_de_apoyo",
      "nombre": "Fuego de Apoyo",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Otorgas X (éxitos en AS de TEC) desventajas a la reacción defensora de un ataque. Tiene que estar el defensor en rango CAC o con un arma a distancia se restan éxitos por distancia. El ataque apoyado obtiene un \\+3 de Refuerzo de Efecto.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          482
        ]
      },
      "coste": {
        "as": 1,
        "rc": 3,
        "ap": 1,
        "alternativa": true
      },
      "sim": {
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "impacto_decisivo",
      "nombre": "Impacto Decisivo",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [
        "marca"
      ],
      "efecto": "Incrementa el daño del arma en \\+20 CRIT por cada carga de Marca presente en el objetivo. Aplica Marca \\+1. Si este ataque activa Marca te otorga un daño crítico adicional, no acumulable con “Ojo de Rapaz”.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          499
        ]
      },
      "detalles": "…",
      "perfilArma": true,
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 6
      },
      "ee": {
        "id": "marca",
        "pot": 1
      },
      "aplicaEE": "marca"
    },
    {
      "id": "infierno_balistico",
      "nombre": "Infierno Balístico",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [
        "marca"
      ],
      "efecto": "Aplica Marca \\+3. Realiza un ataque a distancia con el arma, los proyectiles rebotan en enemigos o en paredes y parten como un nuevo ataque desde ese punto. Después de cada rebote, se realiza una tirada nueva con 1 dado menos y el ataque parte desde ese punto. Tras un rebote, debe usar una trayectoria que no sea la misma que acaba de realizar. Se pueden repetir enemigos mientras se realicen al menos 2 rebotes entre ataques. El efecto de rebotes termina cuando queden menos de 3 dados.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          506
        ]
      },
      "detalles": "…",
      "perfilArma": true,
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 6
      },
      "ee": {
        "id": "marca",
        "pot": 1
      },
      "aplicaEE": "marca"
    }
  ],
  "pasivas": [
    {
      "id": "precision_sobrehumana",
      "nombre": "Precisión Sobrehumana",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Reduce en 1 la cantidad de éxitos de daño necesarios en una tirada de Técnica para generar daño crítico.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          431
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "maestro_de_dagas",
      "nombre": "Maestro de Dagas",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Aumenta en 1 el alcance de las armas CAC y permite moverse una casilla sin ataques de oportunidad después de impactar con un arma CAC.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          443
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "arsenal_andante",
      "nombre": "Arsenal Andante",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cambiar el equipamiento es una acción instantánea. Después de realizar un ataque exitoso con un arma, atacar con un arma diferente otorga 1 ventaja. Las ventajas se acumulan si se mantienen ataques con armas distintas.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          446
        ]
      },
      "pasiva": true,
      "sim": {
        "reaccion": true
      }
    },
    {
      "id": "marca_del_cazador",
      "nombre": "Marca del Cazador",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques críticos del cazador siempre aplican Marca 1",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          449
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "reflejos_de_cazador",
      "nombre": "Reflejos de Cazador",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Permite realizar ataques de oportunidad enemigos que entren al área de amenaza del cazador.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          458
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {
        "area": true
      }
    },
    {
      "id": "refuerzo_balistico",
      "nombre": "Refuerzo Balístico",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Puedes hacer ataques cargados otorga \\+2 Refuerzo de Efecto. Te permite hacer ataques cargados con armas a distancia.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          461
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "refuerzo_de_tirador",
      "nombre": "Refuerzo de Tirador",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques con crítico asegurado aplican \\+2 Refuerzo de Efecto.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          488
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "flanco_debil",
      "nombre": "Flanco Débil",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Al posicionarse a los flancos de un enemigo otorga crítico asegurado como un ataque por la espalda.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          491
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "ojo_de_rapaz",
      "nombre": "Ojo de Rapaz",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El Cazador puede realizar dos daños críticos por ataque, el segundo requiriendo el doble de éxitos que un crítico normal. Este segundo crítico debe obtenerse únicamente por éxitos Por ejemplo, al atacar y obtener 6 éxitos conseguirías hacer doble de daño crítico, ya que con 3 éxitos obtienes un crítico gracias a “Precisión Sobrehumana”",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          494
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
    "ag": 5,
    "rc": 1
  },
  "statsCanonicos": {
    "ps": 200,
    "rs": 90,
    "ag": 140,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 0,
    "extraPs": 8,
    "extraAg": 7
  },
  "statsSheet": {
    "ps": 200,
    "rs": 90,
    "ag": 140,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 0,
    "extraPs": 8,
    "extraAg": 7
  },
  "base": {
    "ps": 200,
    "rs": 90,
    "ag": 140,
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
