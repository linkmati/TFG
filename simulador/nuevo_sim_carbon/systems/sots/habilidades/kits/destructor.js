/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_DESTRUCTOR` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_DESTRUCTOR = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "destructor",
  "nombre": "Destructor",
  "fuente": "Classes 0.14.md 290-404",
  "statsDoc": {
    "ps": 250,
    "psPorPunto": 10,
    "rs": 240,
    "ag": 100,
    "agPorPunto": 3,
    "rc": 2
  },
  "habilidades": [
    {
      "id": "fuerza_colosal",
      "nombre": "Fuerza Colosal",
      "cat": "nativa",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Permite potenciar cualquier tirada de Fuerza, gastando 1 RC por cada bonificador \\+1 que desee aplicar a la tirada, hasta un máximo de 3RC. Esto quiere decir que cuando invierte 3 RC en levantar un objeto, añadirá \\+3 éxitos a la tirada.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          319
        ]
      },
      "detalles": "\\-",
      "coste": {
        "rc": [
          1,
          3
        ]
      }
    },
    {
      "id": "golpe_devastador",
      "nombre": "Golpe Devastador",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "herida"
      ],
      "efecto": "Imbuye un ataque con fuerza extrema. Añade Herida 1 y daño perforante 50 a un ataque, por el siguiente ataque.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          327
        ]
      },
      "perfilArma": true,
      "tipoDano": "perforante",
      "dano": {
        "tipo": "perforante",
        "bas": 30,
        "agr": 45,
        "crit": 60
      },
      "coste": {
        "rc": 1
      },
      "ee": {
        "id": "herida",
        "pot": 1
      },
      "aplicaEE": "herida"
    },
    {
      "id": "arremetida_imparable",
      "nombre": "Arremetida Imparable",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [
        "herida"
      ],
      "efecto": "Destruye una inmunidad y siempre provoca al menos daño básico si impacta, aunque la defensa haya sido exitosa. Si el enemigo no tuviera más inmunidades, el ataque provoca el daño después. Aplica Herida 1 por cada inmunidad destruida.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          333
        ]
      },
      "detalles": "El Destructor potencia un ataque con fuerza suprema, capaz de penetrar escudos y defensas.",
      "potencia": "Se puede potenciar el ataque quebrando una inmunidad adicional por RC invertido.",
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
        "rc": [
          1,
          3
        ]
      },
      "ee": {
        "id": "herida",
        "pot": 1
      },
      "aplicaEE": "herida",
      "sim": {
        "escudo": true
      }
    },
    {
      "id": "rabia_descontrolada",
      "nombre": "Rabia Descontrolada",
      "cat": "t1",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Al quedar expuesto, puede activar esta habilidad para realizar 1 ataque principal contra la criatura más cercana. Para lanzar el ataque, puede realizar 1 Movimientos Principales para ponerse en CAC de la criatura más cercana, para ambos ataques. Alternativamente, puede elegir quedarse expuesto después de recibir un ataque que redujera su AG, y activar esta habilidad. Atención: si la criatura más cercana fuera un aliado, le atacara a él.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          346
        ]
      },
      "estrella": true,
      "coste": {
        "rc": 1
      },
      "utilidad": true
    },
    {
      "id": "calcificacion",
      "nombre": "Calcificación",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Endurece su cuerpo ante un ataque, incrementando todas sus resistencias en 100\\. Debe activarse esta habilidad antes de recibir un ataque, no después de conocer el resultado.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          357
        ]
      },
      "detalles": "El Destructor endurece su piel para mitigar un impacto.",
      "coste": {
        "rc": 3
      },
      "instant": true,
      "sim": {
        "area": true,
        "reaccion": true
      },
      "utilidad": true
    },
    {
      "id": "pisoton_sismico",
      "nombre": "Pisotón Sísmico",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "Daño Contundente/Perforante 40 Bas ; 60 Agr ; 20 Crit Derribo",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          363
        ]
      },
      "detalles": "\\-",
      "potencia": "Si además de AP se consume AS, genera una cobertura media en las 5 casillas CAC del área semicircular.",
      "potencias": [],
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 40,
        "agr": 60,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "rc": 3,
        "as": 1,
        "alternativa": true
      },
      "sim": {
        "area": true,
        "derribo": true
      }
    },
    {
      "id": "palmada_sonica",
      "nombre": "Palmada Sónica",
      "cat": "t2",
      "activa": true,
      "condiciones": [],
      "estados": [
        "aturdimiento"
      ],
      "efecto": "Daño Psíquico 50 Bas ; 30 Agr ; 20 Crit Aturdimiento 1",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          372
        ]
      },
      "detalles": "\\-",
      "potencia": "Como reacción, puede usarse como desvío de proyectiles si pasan por el área.",
      "potencias": [],
      "tipoDano": "psiquico",
      "dano": {
        "tipo": "psiquico",
        "bas": 50,
        "agr": 30,
        "crit": 20
      },
      "coste": {
        "ap": 1,
        "as": 1,
        "rc": 3,
        "alternativa": true
      },
      "ee": {
        "id": "aturdimiento",
        "pot": 1
      },
      "aplicaEE": "aturdimiento",
      "sim": {
        "area": true,
        "reaccion": true
      }
    },
    {
      "id": "golpe_brutal",
      "nombre": "Golpe Brutal",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [
        "herida"
      ],
      "efecto": "Daño Contundente, Cortante o Perforante, 60 Bas ; 90 Agr ; 80 Crit",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          389
        ]
      },
      "potencia": "Esta habilidad puede lanzarse con un coste mayor, cada uno de los cuales tiene una propiedad adicional si se lanza con ese coste exacto: Si el ataque se ha potenciado: 4 RC: El ataque hace daño verdadero si el objetivo está expuesto. 5 RC: El ataque provoca Herida 3\\. 6 RC: El ataque mata instantáneamente al objetivo si tiene menos de 200 PS después del golpe.",
      "potencias": [
        4,
        5,
        6
      ],
      "tipoDano": "contundente",
      "dano": {
        "tipo": "contundente",
        "bas": 60,
        "agr": 90,
        "crit": 80
      },
      "coste": {
        "ap": 1,
        "rc": [
          4,
          6
        ],
        "as": 1,
        "alternativa": true
      },
      "ee": {
        "id": "herida",
        "pot": 3
      },
      "aplicaEE": "herida",
      "sim": {
        "potenciable": true,
        "reaccion": true
      }
    },
    {
      "id": "ultimatum",
      "nombre": "Ultimátum",
      "cat": "t3",
      "activa": true,
      "condiciones": [],
      "estados": [],
      "efecto": "El Destructor recupera todo su AG. El Destructor refuerza su piel y no puede recibir daño hasta que se rompa su postura y quede expuesto. De esta manera, solo puede recibir daño contundente, eléctrico o psíquico, o perder AG de otras formas que no sea mediante daño. Los daños que de forma natural hicieran daño a los PS, hacen 50% de su daño al AG del Destructor.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          396
        ]
      },
      "detalles": "El Destructor se fortalece, incapaz de ser herido.",
      "potencia": "Puede consumir cargas de la habilidad “Ira Acumulada” para sanar 30 PS al Destructor por cada punto usado de esta manera.",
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
      "id": "demoledor",
      "nombre": "Demoledor",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El Destructor puede arrancar trozos del suelo que no sean de terreno difícil para usarlos como objetos arrojadizos. Cada casilla arrancada añade 30 de daño al cúmulo y \\+1 éxito para ser levantada. No hay límite de tamaño para estos objetos. Al arrancarse del suelo, deja una casilla de terreno difícil por cada bloque arrancado. Al arrancar varios bloques, el terreno difícil resultante siempre estará alrededor del destructor y con forma más o menos circular. Si el destructor falla la tirada al tratar de levantar el suelo, pierde el objeto pero el terreno difícil se queda.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          316
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "imparable",
      "nombre": "Imparable",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "El Destructor es inmune a los efectos de derribo, agarre y movimientos forzados. Su movimiento no es interrumpido cuando recibe daño al desplazarse. Al desplazarse, puede elegir atravesar la casilla de otras criaturas y las aparta de su camino si su atributo de Fuerza es superior, dejándolas en una casilla libre contigua.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          340
        ]
      },
      "pasiva": true,
      "sim": {
        "derribo": true
      }
    },
    {
      "id": "quebradizo",
      "nombre": "Quebradizo",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Los ataques con objetos del entorno provocan Refuerzo de Efecto \\+2.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          343
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "artesano_de_la_destruccion",
      "nombre": "Artesano de la Destrucción",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Al levantar un objeto cuyo peso pueda cargar con las manos que tenga libres (como si fuese un arma, aplicando la carga por fuerza que el personaje tiene en cada mano) puede usarlo como arma CAC hasta el final del ciclo, y no se romperá después del primer golpe como ocurre normalmente.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          352
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "ricochet",
      "nombre": "Ricochet",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando un ataque a distancia impacta al Destructor pero no provoca daño por las resistencias, el ataque rebota y provoca daño básico al enemigo más cercano.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          381
        ]
      },
      "pasiva": true,
      "sim": {}
    },
    {
      "id": "ira_acumulada",
      "nombre": "Ira Acumulada",
      "cat": "nativa",
      "activa": false,
      "condiciones": [],
      "estados": [],
      "efecto": "Cuando el Destructor recibe un impacto, se llena de rabia, ganando un contador de Ira que se puede acumular hasta 6\\. Estas cargas se pueden utilizar para aumentar el daño agravado de un ataque en 15 por cada contador, vaciándolos. Al iniciar un combate empieza con 0 contadores. Al ser incapacitado se vacían los contadores.",
      "fuente": {
        "archivo": "Classes 0.14.md",
        "lineas": [
          384
        ]
      },
      "estrella": true,
      "pasiva": true,
      "sim": {}
    }
  ],
  "pts": {
    "ps": 4,
    "rs": 6,
    "ag": 1,
    "rc": 1
  },
  "statsCanonicos": {
    "ps": 250,
    "rs": 180,
    "ag": 100,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 0,
    "extraPs": 10,
    "extraAg": 3
  },
  "statsSheet": {
    "ps": 250,
    "rs": 180,
    "ag": 100,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 0,
    "extraPs": 10,
    "extraAg": 3
  },
  "base": {
    "ps": 250,
    "rs": 180,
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
