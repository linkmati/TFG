/* habilidades_9.js — Habilidades 0.14 de las 9 clases del encargo.
 *
 * Generado por gen_habilidades_9.js desde Classes 0.14.md:
 *   cazador 405-514 · destructor 290-404 · guardián 151-289
 *   cronomante 515-661 · futurista 662-775 · chamán 776-901
 *   segador 902-1029 · aberrante 1430-1567 · velocista 1568-1678
 *
 * Contrato con motor.js (dispatch por datos, sin if por clase):
 *  · habilidades: array consumido por habilidadesConocidas/dispararTrigger.
 *  · pasivas: rasgos consumidos por defensaStatPlusDe y la UI.
 *  · cat: nativa | t1 | t2 | t3 (gates de Ánima 4/9).
 *  · coste: { ap, as, alternativa, rc } (rc 0-6; [min,max] en potencias).
 *  · trigger: esquivar_cac | aturdir | aturdir_paralizar_exponer | impacto_electrico_aturdido | instantaneo.
 *  · dano: { tipo, bas, agr, crit } o { tipo, plano }.
 *  · ee + aplicaEE: vulnerabilidad, marca, herida, debilidad, paralisis, fractura, invocacion, terror, aturdimiento, cansancio, rabia.
 *  · sim: efectos declarativos; el motor modela los que conoce y conserva el
 *    resto vía efecto/potencia como TODO documentado.
 *
 * No muta datos.js ni motor.js: solo parchea las 9 clases de CLASES al cargar.
 */
(function (root) {
  "use strict";

  var TRIGGERS_VALIDOS = ["esquivar_cac","aturdir","aturdir_paralizar_exponer","impacto_electrico_aturdido","instantaneo"];
  var EE_FIRMA = ["vulnerabilidad","marca","herida","debilidad","paralisis","fractura","invocacion","terror","aturdimiento","cansancio","rabia"];
  // Constraints canónicos de motor.js (documentados, no reescalados aquí).
  var CONSTRAINTS = {
    arma: { bas: 30, agr: 45, crit: 60 },
    blindaje: 10,
    acciones: { ap: 60, as: 20, max: 2 },
    iniciativa: "seises",
  };

  var KITS = {};

  KITS.cazador = {
    clase: "cazador",
    nombre: "Cazador",
    fuente: "Classes 0.14.md 405-514",
    statsDoc: {"ps":200,"psPorPunto":8,"rs":120,"ag":140,"agPorPunto":7},
    habilidades: [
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
    pasivas: [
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
  };

  KITS.destructor = {
    clase: "destructor",
    nombre: "Destructor",
    fuente: "Classes 0.14.md 290-404",
    statsDoc: {"ps":250,"psPorPunto":10,"rs":240,"ag":100,"agPorPunto":3,"rc":2},
    habilidades: [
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
    pasivas: [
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
  };

  KITS.guardian = {
    clase: "guardian",
    nombre: "Guardián",
    fuente: "Classes 0.14.md 151-289",
    statsDoc: {"ps":200,"psPorPunto":8,"rs":120,"ag":120,"agPorPunto":5,"rc":6},
    habilidades: [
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
    pasivas: [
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
  };

  KITS.cronomante = {
    clase: "cronomante",
    nombre: "Cronomante",
    fuente: "Classes 0.14.md 515-661",
    statsDoc: {"ps":100,"psPorPunto":6,"rs":40,"ag":140,"agPorPunto":7,"rc":10},
    habilidades: [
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
    pasivas: [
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
  };

  KITS.futurista = {
    clase: "futurista",
    nombre: "Futurista",
    fuente: "Classes 0.14.md 662-775",
    statsDoc: {"ps":150,"psPorPunto":6,"rs":200,"ag":120,"agPorPunto":5,"rc":4},
    habilidades: [
      {
        "id": "piezas_de_armadura",
        "nombre": "Piezas de Armadura",
        "cat": "nativa",
        "activa": true,
        "condiciones": [],
        "estados": [
          "fractura"
        ],
        "efecto": "Pieza: Potenciador Energético Siempre que el Futurista gane 1 RC, puede en su lugar recibir una recuperación de AG. Pieza: Repulsor Atributo: Técnica Alcance: CAC/rango 1 Daño: Daño Eléctrico, 40 Bas; 15 Agr; 20 Crit Efectos: Fractura 1 Potenciación: Contra enemigos que no tienen cargas de Fractura, añade \\+2 Fractura Lanzamiento: 1 AP o 1 AS, 1 RC Pieza: Sistema anti-proyectil Como acción o reacción, el Futurista puede realizar una tirada de Mente para interceptar un proyectil enemigo. Puede hacerlo para sí mismo o para un aliado, pero en este caso, el aliado al que desea proteger o el enemigo que esté atacando deben estar dentro de un área de alcance igual a la cifra de Mente del personaje. Funciona como un bloqueo, de manera que aunque la tirada no detenga el ataque por completo, sí que lo debilita. Pieza: Cañón integrado Atributo: Técnica Alcance: CAC/rango 1 Daño: Daño Perforante, 10 Bas; 75 Agr; 20 Crit Efectos: Refuerzo de Efecto \\+2 Potenciación: Si el enemigo está fracturado hace siempre daño completo. Lanzamiento: 1 AP o 1 AS, 1 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            692
          ]
        },
        "detalles": "El Futurista puede modificar su armadura usando distintas piezas. En combate, puede tener activa una pieza a la vez. Al empezar un combate, el Futurista debe especificar qué piezas llevará equipadas desde el principio. Puede cambiar una pieza usando 1 RC, sin acción.",
        "tipoDano": "electrico",
        "dano": {
          "tipo": "electrico",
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
          "id": "fractura",
          "pot": 1
        },
        "aplicaEE": "fractura",
        "sim": {
          "area": true,
          "potenciable": true,
          "reaccion": true,
          "rango": 1
        }
      },
      {
        "id": "prototipos_de_robotica",
        "nombre": "Prototipos de Robótica",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Pieza: Torreta de Hombro El Futurista despliega un cañón automático que dispara al objetivo más cercano al comienzo del turno del futurista. Esto consume un uso de acción adicional pero no usa acciones del Futurista. Puede atacar a objetivos que estén a la espalda del futurista. El ataque automático es una acción principal del Futurista con el siguiente efecto: Daño Eléctrico, 20 Bas; 45 Agr; 20 Crit, rango 2 Al activarse, el Futurista gana un tercer brazo donde puede equipar un arma o escudo. Este brazo puede cargar un arma de tanto peso como la Mente del futurista. Esto le permite usar tres armas a la vez, pudiendo combinar posturas a dos manos con escudos, tres armas a la vez, etc. Este brazo cuenta como un brazo natural y puede ayudar a sostener un arma a dos manos también. El peso de este arma se debe contabilizar dentro de la carga del personaje. Pieza: Hoja de Filo Incandescente Al activarse, reemplaza el ataque desarmado de un brazo por un ataque con filo incandescente. El daño del ataque pasa a ser de Fuego. Desplegar el Filo utiliza el brazo que lo lleve. Este efecto dura hasta que se desactive (1AS) o el personaje caiga por debajo de 0 PS. El filo cuenta como ataque desarmado. Reemplaza los multiplicadores de Fuerza por el doble del nivel de Mente para el daño desarmado cuando está activa. *El personaje puede empezar el combate con el filo desplegado si no ha sido sorprendido, o desplegarla por 1 AS.* |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            702
          ]
        },
        "detalles": "Si el Futurista no tuviera otra habilidad de piezas de armadura además de Piezas de Armadura I, añade un espacio de pieza adicional.",
        "tipoDano": "electrico",
        "dano": {
          "tipo": "electrico",
          "bas": 20,
          "agr": 45,
          "crit": 20
        },
        "coste": {
          "as": 1,
          "ap": 1,
          "alternativa": true
        },
        "sim": {
          "escudo": true,
          "rango": 2
        }
      },
      {
        "id": "ingenieria_improvisada",
        "nombre": "Ingeniería Improvisada",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [
          "marca"
        ],
        "efecto": "Pieza: Minas de Proximidad Lanza tres explosivos de proximidad a una distancia de hasta X casillas de él (Mente). Las minas no se activan si hay criaturas cercanas a ellas cuando son colocadas, y esperan a que se libere el área circular 1 a su alrededor para armarse. Las minas pueden ser destruidas si reciben un ataque de cualquier tipo, y estallan. Detección: Al detectar movimiento en su área estalla, tirada de Técnica secundaria del Futurista. Alcance: Área circular 1 alrededor de la mina Daño: Perforante, 60 Efectos: Marca 2 Lanzamiento: 1 AP, 1 RC Pieza: Cañón de Nitrógeno Líquido Atributo: Técnica Alcance: CAC/rango 1 Daño: Daño Hielo, 50 Bas; 15 Agr; 20 Crit Efectos: Parálisis 1 Potenciación: Consume cargas de Fractura para añadir 2 cargas de parálisis por cada una. Lanzamiento: 1 AP o 1 AS, 1 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            707
          ]
        },
        "detalles": "Si el futurista no tuviera otra habilidad de piezas de armadura además de Piezas de Armadura I, añade un espacio de pieza adicional.",
        "tipoDano": "perforante",
        "dano": {
          "tipo": "perforante",
          "bas": 50,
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
          "id": "marca",
          "pot": 2
        },
        "aplicaEE": "marca",
        "sim": {
          "area": true,
          "rango": 1
        }
      },
      {
        "id": "polimeros_aeroespaciales",
        "nombre": "Polímeros Aeroespaciales",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Pieza: Fuselaje Reforzado Aumenta la resistencia a todos los daños en 10\\. Pieza: Postquemador Potencia el movimiento del personaje en \\+6 con AP y \\+3 con AS. El Futurista tiene que estar volando para beneficiarse de esta potenciación. |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            712
          ]
        },
        "detalles": "Si el futurista no tuviera otra habilidad de piezas de armadura además de Piezas de Armadura I, añade un espacio de pieza adicional.",
        "coste": {
          "ap": 1,
          "as": 1,
          "alternativa": true
        },
        "sim": {
          "vuelo": true
        },
        "utilidad": true
      },
      {
        "id": "termodinamica_aplicada",
        "nombre": "Termodinámica Aplicada",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Pieza: Potenciación Armamentística Permite fortalecer las armas que empuña el personaje al incrementar su daño básico en 20 y agravado en 30, pero todos los ataques con las armas cuestan 1 RC. Si el personaje se queda sin RC, las armas pasarán a hacer el daño normal. Lanzamiento: Supeditado a un ataque simple, 1 RC Pieza: Rendimiento Nominal Reduce en 20 el coste de las acciones adicionales principales (60 → 40). \\+1 Acción Adicional. |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            717
          ]
        },
        "estrella": true,
        "detalles": "Si el Futurista no tuviera otra habilidad de piezas de armadura además de Piezas de Armadura I, añade un espacio de pieza adicional.",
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
        "id": "telemetria_avanzada",
        "nombre": "Telemetría Avanzada",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [
          "fractura"
        ],
        "efecto": "Pieza: Precisión Giroscópica Usa el atributo Mente para todas las acciones que requieran Técnica, pero anula las resistencias nativas del personaje. Pieza: Calibre Ajustable Al activarse, convierte 1 RC en 2 cargas de efecto adicionales para un ataque. Esto se puede aplicar a cualquier efecto de estado. Por ejemplo, si un ataque tuviera 2 cargas de Fractura, podría gastarse 1 RC para aumentarlo a 4\\. Lanzamiento: Supeditado a una acción, 1 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            722
          ]
        },
        "estrella": true,
        "detalles": "Piezas de armadura adicionales que el Futurista puede equipar.",
        "coste": {
          "rc": 1
        },
        "ee": {
          "id": "fractura",
          "pot": 1
        },
        "aplicaEE": "fractura",
        "utilidad": true
      },
      {
        "id": "armamento_pesado",
        "nombre": "Armamento Pesado",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [
          "fractura"
        ],
        "efecto": "Pieza: Andanada Detalles: Dispara 3 proyectiles ligeros que detonan en área usando una misma tirada raíz. Los proyectiles no pueden atacar a la misma casilla que haya sido impactada por otro de los proyectiles. Atributo: Técnica (tirada común para los 3\\) Alcance: área remota circular 1 rango 6 Daño: Fuego, 30 Bas ; 60 Agr ; 20 Crit Efectos: ninguno Potenciación: Al gastar una acción principal adicional, dispara 2 proyectiles más. Lanzamiento: 1 AP, 3 RC Pieza: Rayo Pectoral Atributo: Técnica Alcance: CAC/rango 1 Daño: Fuego, 60 Bas ; 60 Agr ; 20 Crit Efectos: Fractura 3 Potenciación: Al activar el efecto de Fractura en el objetivo, \\+30 daño agravado. Lanzamiento: 1 AP o 1 AS, 3 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            729
          ]
        },
        "detalles": "Piezas de armadura adicionales que el Futurista puede equipar.",
        "tipoDano": "fuego",
        "dano": {
          "tipo": "fuego",
          "bas": 30,
          "agr": 60,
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
          "area": true,
          "rango": 6
        }
      },
      {
        "id": "infraestructura_de_red",
        "nombre": "Infraestructura de Red",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [
          "marca"
        ],
        "efecto": "Pieza: Marca Orbital Este ataque tarda un turno en activarse. El ataque se activa sobre el área designada al principio del siguiente turno del Futurista. Atributo: Técnica Alcance: Área proyectada circular 4, remota, alcance X (Mente) Daño: Daño Eléctrico, 60 Bas; 90 Agr; 20 Crit Efectos: Fractura 6 Potenciación: Al activar el efecto de Fractura en el objetivo, \\+30 daño agravado. Lanzamiento: 1 AP o 1 AS, 3 RC Pieza: Despliegue Auxiliar El futurista despliega un dron volador desde el que puede moverse, ver y atacar. Dentro del turno del futurista, el dron puede realizar una acción de movimiento sin coste (6m) y realizar un ataque principal si lo desea, consumiendo una ranura de acción adicional del futurista pero sin acción. Además de estas, el futurista puede realizar más acciones a través del dron si lo desea. No hay límite de drones activos a la vez. Alcance: despliegue en una casilla contigua al Futurista. Puede moverse con libertad sin distancia máxima con el Futurista. Durabilidad: 1 impacto de cualquier tipo, sin defensas. Cañón Integrado: Daño Perforante, 30 Bas; 60 Agr; 20 Crit, Refuerzo de Efecto \\+2 Lanzamiento: 1 AP, 3 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            734
          ]
        },
        "detalles": "Piezas de armadura adicionales que el Futurista puede equipar.",
        "tipoDano": "electrico",
        "dano": {
          "tipo": "electrico",
          "bas": 60,
          "agr": 90,
          "crit": 20
        },
        "coste": {
          "ap": 1,
          "as": 1,
          "rc": 3,
          "alternativa": true
        },
        "ee": {
          "id": "marca",
          "pot": 1
        },
        "aplicaEE": "marca",
        "sim": {
          "area": true
        }
      },
      {
        "id": "implantes_biotecnologicos",
        "nombre": "Implantes Biotecnológicos",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [
          "fractura"
        ],
        "efecto": "Pieza: Soporte Vital Permite usar consumibles sin gastar acción, dentro del turno del personaje. Pieza: Implosión El futurista puede hacer que un enemigo afectado por cargas de fractura estalle, recibiendo daño verdadero pero reduciendo las cargas de fractura en el proceso. Alcance: X (Mente) metros Condición: el objetivo debe estar afectado por la Fractura. Efecto: El objetivo recibe 120 puntos de daño verdadero, pero elimina el estado de fractura después del uso de la habilidad. Lanzamiento: 1 AP, 3 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            739
          ]
        },
        "detalles": "Piezas de armadura adicionales que el Futurista puede equipar.",
        "tipoDano": "verdadero",
        "dano": {
          "tipo": "verdadero",
          "plano": 120
        },
        "coste": {
          "ap": 1,
          "rc": 3,
          "as": 1,
          "alternativa": true
        },
        "ee": {
          "id": "fractura",
          "pot": 1
        },
        "aplicaEE": "fractura"
      },
      {
        "id": "armadura_tecnica",
        "nombre": "Armadura Técnica",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [
          "fractura"
        ],
        "efecto": "Pieza: Crisálida Forma: Área Proyectada Circular 3 Daño: Perforante, 60 Bas; 90 Agr; 20 Crit Efecto: Te aplica Fractura 6 a ti mismo y te quita todas las cargas de otros efectos. Lanzamiento: AP o AS, 3 RC Pieza: Postura Emplazada El Futurista se ancla al suelo (deja de volar) para calibrar su precisión y capacidad defensiva. Gana 3 recuperaciones de AG al activarse. Mientras dure la postura emplazada, el Futurista no puede moverse de su posición ni realizar ningún tipo de acción de agilidad, pero puede realizar contraataques contra todas las criaturas que se desplacen en su campo de visión. Además, podrá realizar contraataques principales como reacción por el coste de una AP adicional principal. Esta potenciación se pierde si el futurista es desplazado por la fuerza o mediante cancelación manual. Lanzamiento: en su turno sin acción, 3 RC Cancelación: 1 AS, 0 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            744
          ]
        },
        "detalles": "Piezas de armadura adicionales que el Futurista puede equipar.",
        "tipoDano": "perforante",
        "dano": {
          "tipo": "perforante",
          "bas": 60,
          "agr": 90,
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
          "pot": 6
        },
        "aplicaEE": "fractura",
        "sim": {
          "area": true,
          "inmoviliza": true,
          "reaccion": true
        }
      },
      {
        "id": "defensas_adaptativas",
        "nombre": "Defensas Adaptativas",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Pieza: Proyector de Escudo Al principio de cada turno, si no tiene ninguna inmunidad sobre sí mismo, añade una inmunidad. Pieza: Fuselaje Nanotecnológico Puede reorganizar sus resistencias del rasgo “Armadura dérmica” adquiriendo 40 de resistencia en un tipo de daño, pero el resto de las resistencias de armadura nativa se anulan. Si se combina con la pieza de Fuselaje Reforzado, gana 20 puntos de resistencia adicionales en una categoría (40 →60). Se puede usar el cambio de pieza para cambiar el tipo de daño a resistir. |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            755
          ]
        },
        "estrella": true,
        "detalles": "Piezas de armadura adicionales que el Futurista puede equipar.",
        "coste": {
          "rc": 1
        },
        "sim": {
          "escudo": true
        },
        "utilidad": true
      },
      {
        "id": "deus_ex_machina",
        "nombre": "Deus Ex Machina",
        "cat": "t3",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Añade 3 ranuras adicionales de pieza de armadura mientras dure el efecto, pero todo el daño recibido es doble. Este efecto se desactiva si el personaje cae es incapacitado o lo desactiva manualmente. Activación: 1 AS, 6 RC Desactivación: 1 AS o reacción, 0 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            762
          ]
        },
        "detalles": "El Futurista llega al límite de las posibilidades.",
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
        "id": "matriz_de_ejecucion",
        "nombre": "Matriz de Ejecución",
        "cat": "t3",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Hasta el final del turno, todas las piezas duplican sus efectos numéricos, pero al usarse, se destruyen. Esto afecta tanto a habilidades como a rasgos. Cuando se beneficie de un rasgo o habilidad, tendrá efecto duplicado pero la pieza se destruye en el momento, dejando la ranura libre. Las piezas destruidas no podrán volverse a llamar hasta realizar al menos un descanso largo. El Futurista puede usar el cambio de piezas para rellenar los huecos que queden, pero sólo las piezas que estuvieran activas cuando se lanzó la habilidad se ven afectadas por ella. Activación: En su turno, sin acción, 6 RC |",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            768
          ]
        },
        "detalles": "Hasta el final del turno, el Futurista potencia todas sus piezas, destruyéndolas en el proceso.",
        "coste": {
          "rc": 6
        },
        "utilidad": true
      }
    ],
    pasivas: [
      {
        "id": "armadura_dermica",
        "nombre": "Armadura Dérmica",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "Aspecto 1: Propulsores subcutáneos Incorpora propulsores a su armadura. Despegar requiere una acción, y al perder todo el aguante o caer al suelo, el personaje deja de volar. Aumenta el movimiento de la acción principal y la secundaria en 2 cada una. Aspecto 2: Blindaje Proyectado Si el futurista no lleva otra armadura equipada, todas sus resistencias aumentan en 20\\.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            688
          ]
        },
        "pasiva": true,
        "sim": {}
      },
      {
        "id": "adaptacion_refinada",
        "nombre": "Adaptación Refinada",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "El Futurista gana un espacio de pieza de armadura adicional, y permite hacer un cambio de piezas de forma gratuita en su turno.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            699
          ]
        },
        "pasiva": true,
        "sim": {}
      },
      {
        "id": "adaptacion_absoluta",
        "nombre": "Adaptación Absoluta",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "El Futurista gana un espacio de pieza de armadura adicional y puede cambiar hasta 3 piezas siempre que fuera cambiar una, sin coste adicional.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            749
          ]
        },
        "pasiva": true,
        "sim": {}
      },
      {
        "id": "prototipo_inestable",
        "nombre": "Prototipo Inestable",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "En vez de elegir las piezas de armadura, el futurista debe anotar las piezas que tiene disponibles en papeles y formar una baraja. Al principio de cada turno, saca tantas cartas de la baraja como ranuras tuviera disponibles y juega ese turno con esas cartas. Para cambiar una pieza, sacará otra carta del montón y coloca la descartada en la parte superior del mazo de piezas disponibles, asegurándola para el siguiente turno. Al final del turno, coloca las cartas usadas en la pila de piezas usadas. Cuando se terminen las piezas, se usará de nuevo el mazo de cartas usadas, se baraja y recomienda el ciclo. Además, obtiene una ranura de pieza adicional.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            752
          ]
        },
        "estrella": true,
        "pasiva": true,
        "sim": {}
      }
    ],
  };

  KITS.chaman = {
    clase: "chaman",
    nombre: "Chamán",
    fuente: "Classes 0.14.md 776-901",
    statsDoc: {"ps":150,"psPorPunto":8,"rs":80,"ag":130,"agPorPunto":13,"rc":4},
    habilidades: [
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
    pasivas: [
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
  };

  KITS.segador = {
    clase: "segador",
    nombre: "Segador",
    fuente: "Classes 0.14.md 902-1029",
    statsDoc: {"ps":150,"psPorPunto":6,"rs":40,"ag":120,"agPorPunto":5,"rc":6},
    habilidades: [
      {
        "id": "sembrado",
        "nombre": "Sembrado",
        "cat": "nativa",
        "activa": true,
        "condiciones": [],
        "estados": [
          "terror"
        ],
        "efecto": "Genera 3 Semillas de Alma a hasta una distancia X (Agilidad) de tu posición. No puede haber más de X (Agilidad) Semillas en el campo de batalla. Si se generasen más almas por otra habilidad habiendo llegado al límite, no se generan. Las Semillas solo pueden ser destruidas si se destruye el terreno sobre el que están. Al principio de tu siguiente turno, las Semillas de Alma se convierten en Almas Brotadas. En este estado, puedes cosecharlas de dos maneras: Pasando sobre ellas como parte de un movimiento. Esto añade Terror \\+1 a tu próximo zonal y aumenta en \\+2 el movimiento que estás realizando. Al cortarla con un ataque zonal: otorga 40 puntos de daño químico imbuido al siguiente impacto. En ambos casos, cosechar un Alma Brotada la borra del campo de batalla.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            929
          ]
        },
        "detalles": "\\-",
        "potencia": "Al lanzar la habilidad con AP se generan X (Agilidad) semillas Lanzamiento (Sembrado): AP o AS, 1 RC Uso (Cosecha): instantáneo, 0 RC |",
        "potencias": [
          1
        ],
        "perfilArma": true,
        "tipoDano": "quimico",
        "dano": {
          "tipo": "quimico",
          "bas": 30,
          "agr": 45,
          "crit": 60
        },
        "coste": {
          "ap": 1,
          "as": 1,
          "rc": 1,
          "alternativa": true
        },
        "ee": {
          "id": "terror",
          "pot": 1
        },
        "aplicaEE": "terror",
        "sim": {
          "terror": true,
          "reaccion": true
        }
      },
      {
        "id": "forma_eterea",
        "nombre": "Forma Etérea",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Al realizar un movimiento, adopta una forma intangible y puede atravesar criaturas y objetos como si fuesen terreno difícil. Además, en este estado, aumenta en 1 el movimiento y se vuelve inmune a ataques de oportunidad. Al atravesar una criatura, provoca 30 daño Químico. Esta habilidad cuesta 1 RC por cada objeto o criatura atravesada y suma 1 al movimiento, hasta un máximo de 3\\. Durante el movimiento intangible, sigue cosechando almas como se describe en Sembrado.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            938
          ]
        },
        "detalles": "El Segador se libera de su cuerpo terrenal y permite a su alma correr por el mundo de los vivos un breve tiempo.",
        "tipoDano": "quimico",
        "dano": {
          "tipo": "quimico",
          "plano": 30
        },
        "coste": {
          "rc": [
            1,
            3
          ]
        }
      },
      {
        "id": "filo_mortuorio",
        "nombre": "Filo Mortuorio",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Imbuye un ataque CAC con aura química. Incrementa el alcance del ataque en \\+1 y añade daño químico 40 a un ataque CAC.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            944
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
        "id": "empacadora",
        "nombre": "Empacadora ⓡ",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Al segar un alma, el Segador puede usar su EmpacadoraⓇ para recoger ese Alma Brotada como una bala de heno que registra como contador. Registrar un Alma Brotada como bala de heno no otorga los beneficios que otorga Sembrado al segar. Puedes gastar las balas de heno como almas para potenciar habilidades que las requieran, pagando 1 bala extra en concepto de aranceles.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            949
          ]
        },
        "detalles": "…",
        "coste": {
          "rc": 1
        },
        "instant": true,
        "sim": {
          "reaccion": true
        },
        "utilidad": true
      },
      {
        "id": "vendaval",
        "nombre": "Vendaval",
        "cat": "t1",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Desplaza hasta 3 casillas todas las almas colocadas en el campo de batalla y las almas que no hayan florecido pasan a ser Almas Brotadas. Si el Segador recoge un Alma Brotada de esta manera, cuenta como alma recogida en el turno para el siguiente movimiento/ataque.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            961
          ]
        },
        "estrella": true,
        "coste": {
          "ap": 1,
          "rc": 1,
          "as": 1,
          "alternativa": true
        },
        "utilidad": true
      },
      {
        "id": "granjero_de_aura",
        "nombre": "Granjero de Aura",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [
          "terror"
        ],
        "efecto": "Crea un área circular alrededor de sí mismo, infligiendo Intimidación a las criaturas a elección del Segador dentro del área. Aquellas criaturas que fallen la tirada y queden intimidadas también se aplica Terror 3\\.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            972
          ]
        },
        "detalles": "El Segador aprovecha la cercanía del inframundo al segar un alma y crea una grieta que revela los gritos desgarradores de los condenados.",
        "coste": {
          "ap": 1,
          "as": 1,
          "rc": 3,
          "alternativa": true
        },
        "ee": {
          "id": "terror",
          "pot": 3
        },
        "aplicaEE": "terror",
        "sim": {
          "area": true,
          "terror": true
        },
        "utilidad": true
      },
      {
        "id": "cosecha_en_movimiento",
        "nombre": "Cosecha en Movimiento",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Incrementa el alcance de un ataque zonal en curso en \\+4 y permite desplazarse 4 casillas mientras se realiza.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            980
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
          "rc": 3
        }
      },
      {
        "id": "renovacion_animica",
        "nombre": "Renovación Anímica",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Al segar un Alma Brotada, el Segador puede aprovechar la esencia espiritual para revigorizar a otras criaturas, otorgando tres recuperaciones de AG de la criatura objetivo o del propio Segador. En caso de que un aliado objetivo esté en umbral, recibe 5 recuperaciones de PS.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            989
          ]
        },
        "detalles": "El Segador puede reintroducir las almas cosechadas al ecosistema.",
        "coste": {
          "rc": 3
        },
        "instant": true,
        "sim": {
          "reaccion": true
        },
        "utilidad": true
      },
      {
        "id": "aqueronte",
        "nombre": "Aqueronte",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [
          "terror"
        ],
        "efecto": "Terror",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            995
          ]
        },
        "potencia": "El daño Básico aumenta en 20 por cada Alma Brotada atrapada en el área, consumiendola en el ataque.",
        "potencias": [],
        "tipoDano": "quimico",
        "dano": {
          "tipo": "quimico",
          "bas": 10,
          "agr": 60,
          "crit": 20
        },
        "coste": {
          "rc": 3
        },
        "ee": {
          "id": "terror",
          "pot": 1
        },
        "aplicaEE": "terror",
        "sim": {
          "area": true,
          "terror": true
        }
      },
      {
        "id": "nigromancia",
        "nombre": "Nigromancia",
        "cat": "t2",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "En el momento en que una criatura fuera a morir, la mantiene en pie para que luche por su nuevo maestro. Esta criatura modificada conserva sus habilidades y su turno de combate de forma natural, pero es destruida si sufre daño y su AG siempre es 1\\. El Segador puede gastar su propio AG y RC para usar más acciones o lanzar habilidades a través de esta criatura.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            1006
          ]
        },
        "estrella": true,
        "detalles": "El Segador puede atrapar el espíritu de una criatura caída para que le sirva.",
        "potencia": "Si hay 3 Almas Brotadas en el campo de batalla, pueden ser consumidas en vez del RC para usar esta habilidad.",
        "potencias": [],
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
        "id": "transmigracion_del_alma",
        "nombre": "Transmigración del Alma",
        "cat": "t3",
        "activa": true,
        "condiciones": [],
        "estados": [],
        "efecto": "Crea una copia inmóvil de un enemigo en una casilla contigua de él. El alma migrada del enemigo no puede realizar ninguna acción y no tiene resistencias. Todo el daño que el alma reciba se aplicará al cuerpo original del enemigo. El alma estará fuera del cuerpo de la víctima hasta el principio del siguiente turno de la criatura afectada.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            1018
          ]
        },
        "detalles": "El Segador puede extirpar el espíritu de un enemigo para herirlo.",
        "coste": {
          "ap": 1,
          "rc": 6,
          "as": 1,
          "alternativa": true
        },
        "utilidad": true
      },
      {
        "id": "dia_del_juicio",
        "nombre": "Día del Juicio",
        "cat": "t3",
        "activa": true,
        "condiciones": [],
        "estados": [
          "terror"
        ],
        "efecto": "Todas las Almas Brotadas en el campo salen como Espectros que se mueven 3 casillas en dirección al enemigo más cercano y atacan con una tirada de Técnica secundaria del Segador El ataque de los espectros realiza daño químico 50; Terror 1 Los espectros son criaturas pequeñas, son destruidos con un golpe de cualquier tipo y no pueden usar reacciones. Al principio de cada turno del Segador, se desplazan y atacan. Los espectros activos son el tercer estado de las almas, y cuentan dentro del límite máximo de éstas. Pueden ser empleados de cualquier manera como almas, pudiendo ser consumidos por el segador o desplazados por “Vendaval”.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            1024
          ]
        },
        "detalles": "Me gustan los Segadores, hacen cosas.",
        "coste": {
          "ap": 1,
          "as": 1,
          "rc": 6,
          "alternativa": false
        },
        "ee": {
          "id": "terror",
          "pot": 1
        },
        "aplicaEE": "terror",
        "sim": {
          "terror": true,
          "reaccion": true
        },
        "utilidad": true
      }
    ],
    pasivas: [
      {
        "id": "corte_del_segador",
        "nombre": "Corte del Segador",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "Tus ataques simples con un arma CAC siempre son zonales que cubren 4 casillas en acción principal y 2 en secundaria. Estos ataques pueden afectar casillas a tu espalda siempre que la casilla de inicio del ataque sea una casilla frontal. Realizar zonales combinando ambas acciones otorga un alcance de 7 casillas.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            926
          ]
        },
        "pasiva": true,
        "sim": {}
      },
      {
        "id": "hambre_espectral",
        "nombre": "Hambre Espectral",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "El poder del Segador incrementa contra enemigos afectados por el miedo a morir. El Segador recupera 10 PS por punto de Terror presente en un enemigo cuando le daña.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            955
          ]
        },
        "pasiva": true,
        "sim": {
          "curacion": true,
          "terror": true
        }
      },
      {
        "id": "almud",
        "nombre": "Almud",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "Los enemigos y aliados que caen por debajo de 1PS dejan un Alma Brotada en el lugar de su muerte.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            958
          ]
        },
        "pasiva": true,
        "sim": {}
      },
      {
        "id": "cosecha_circular",
        "nombre": "Cosecha Circular",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "Al realizar ataques zonales, permite repetir casillas si el ataque da una rotación completa alrededor del Segador. Esto permite repetir enemigos. Además, durante un zonal, los ataques agravados añaden \\+2 casillas al ataque en curso, mientras que los críticos añaden \\+4. Solo se pueden beneficiar de esta extensión una vez por nivel de daño.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            967
          ]
        },
        "estrella": true,
        "pasiva": true,
        "sim": {}
      },
      {
        "id": "necropolis",
        "nombre": "Necrópolis",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "Si el Segador va a caer por debajo de 1 PS, puede consumir 3 almas brotadas en área circular 3 para mantenerse en 1 PS.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            986
          ]
        },
        "pasiva": true,
        "sim": {
          "area": true
        }
      },
      {
        "id": "psicopompo",
        "nombre": "Psicopompo",
        "cat": "nativa",
        "activa": false,
        "condiciones": [],
        "estados": [],
        "efecto": "Los daños químicos imbuidos pasan a ser daño verdadero contra enemigos que tengan el efecto de Terror activo, y meten 1 de carga de Debilidad.",
        "fuente": {
          "archivo": "Classes 0.14.md",
          "lineas": [
            1013
          ]
        },
        "estrella": true,
        "pasiva": true,
        "sim": {
          "terror": true
        }
      }
    ],
  };

  KITS.aberrante = {
    clase: "aberrante",
    nombre: "Aberrante",
    fuente: "Classes 0.14.md 1430-1567",
    statsDoc: {"ps":350,"psPorPunto":14,"rs":120,"ag":100,"agPorPunto":3,"rc":4},
    habilidades: [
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
    pasivas: [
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
  };

  KITS.velocista = {
    clase: "velocista",
    nombre: "Velocista",
    fuente: "Classes 0.14.md 1568-1678",
    statsDoc: {"ps":200,"psPorPunto":8,"rs":60,"ag":150,"agPorPunto":8,"rc":2},
    habilidades: [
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
    pasivas: [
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
  };

  // ── Stats canónicos por puntos (docs/08) y parche de CLASES ───────────
  function statsRef(psPt, rsPt, agPt, rcPt) {
    if (typeof statsFromPts === "function") return statsFromPts(psPt, rsPt, agPt, rcPt);
    var ps = Math.floor(50 + 50 * psPt);
    var rs = Math.floor(30 * rsPt);
    var ag = Math.floor(90 + 10 * agPt);
    var rcMax = rcPt <= 2 ? 6 : rcPt <= 4 ? 9 : 12;
    return {
      ps: ps, rs: rs, ag: ag, rcMax: rcMax,
      rcAnima10: rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21,
      rcPasivo: Math.floor(rcPt / 2),
      extraPs: 2 * psPt + 2, extraAg: agPt + 2,
    };
  }

  // Config de Ánima común: mismos gates 4/9 y tracks de RC que Tormenta,
  // partiendo del RC máximo canónico de cada clase (6/9/12).
  function animaDe(rcMax) {
    var baseRc = rcMax >= 12 ? 12 : rcMax >= 9 ? 9 : 6;
    var anima = {
      puntos: 0,
      puntosMax: 9,
      gates: { t2: 4, t3: 9 },
      porPunto: { ps: 8, ag: 5 },
      rc: {
        maxPorAnima: [
          baseRc, baseRc, baseRc,
          Math.max(baseRc, 9), Math.max(baseRc, 9),
          Math.max(baseRc, 12), 12, 12, 12, 12,
        ],
        regenPorAnima: [0, 0, 1, 1, 2, 2, 3, 3, 3, 3],
      },
    };
    if (typeof ANIMA_COSTE_HABILIDAD !== "undefined") anima.costeHabilidad = ANIMA_COSTE_HABILIDAD;
    if (typeof ANIMA_COSTE_ESTRELLA !== "undefined") anima.costeEstrella = ANIMA_COSTE_ESTRELLA;
    return anima;
  }

  function prepararKit(kit, pts) {
    if (!kit) return null;
    kit.pts = Object.assign({}, pts || kit.pts || {});
    kit.statsCanonicos = statsRef(kit.pts.ps, kit.pts.rs, kit.pts.ag, kit.pts.rc);
    if (!kit.statsSheet) kit.statsSheet = Object.assign({}, kit.statsCanonicos);
    kit.base = {
      ps: kit.statsCanonicos.ps,
      rs: kit.statsCanonicos.rs,
      ag: kit.statsCanonicos.ag,
      rc: kit.statsCanonicos.rcMax,
    };
    kit.anima = animaDe(kit.statsCanonicos.rcMax);
    return kit;
  }

  var NOMBRES = {
    CAZADOR: "cazador", DESTRUCTOR: "destructor", GUARDIAN: "guardian",
    CRONOMANTE: "cronomante", FUTURISTA: "futurista", CHAMAN: "chaman",
    SEGADOR: "segador", ABERRANTE: "aberrante", VELOCISTA: "velocista",
  };

  if (typeof CLASES !== "undefined" && Array.isArray(CLASES)) {
    for (var ci = 0; ci < CLASES.length; ci++) {
      var clase = CLASES[ci];
      var kit = KITS[clase.id];
      if (!kit) continue;
      prepararKit(kit, clase.pts);
      // Sin base/anima, esModoAnima() daba false y se desbloqueaban T1/T2/T3
      // por la vía legacy. Con ambos, los gates t2:4 / t3:9 se aplican.
      clase.base = kit.base;
      clase.anima = kit.anima;
      clase.habilidades = kit.habilidades;
      clase.pasivas = kit.pasivas;
      clase.habilidades9 = true;
      clase.habilidadesFull = true;
    }
  }

  // ── Validación de datos ───────────────────────────────────────────────
  function validarHabilidades9() {
    var errores = [];
    var ids = Object.keys(KITS);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var kit = KITS[id];
      if (!kit) { errores.push("falta kit: " + id); continue; }
      if (!kit.base || !kit.anima) prepararKit(kit);
      if (!kit.base) errores.push(id + ": sin base");
      if (!kit.anima || !kit.anima.gates) errores.push(id + ": sin anima/gates");
      else if (kit.anima.gates.t2 !== 4 || kit.anima.gates.t3 !== 9) {
        errores.push(id + ": gates distintos de 4/9");
      }
      if (!kit.habilidades || !kit.habilidades.length) errores.push(id + ": sin habilidades");
      if (!kit.pasivas || !kit.pasivas.length) errores.push(id + ": sin pasivas");
      var todas = (kit.habilidades || []).concat(kit.pasivas || []);
      var vistos = {};
      for (var j = 0; j < todas.length; j++) {
        var h = todas[j];
        if (!h.id) errores.push(id + ": habilidad sin id");
        if (vistos[h.id]) errores.push(id + ": id duplicado " + h.id);
        vistos[h.id] = true;
        if (!h.nombre) errores.push(id + "/" + h.id + ": sin nombre");
        var cat = h.cat || "nativa";
        if (["nativa", "t1", "t2", "t3"].indexOf(cat) < 0) {
          errores.push(id + "/" + h.id + ": cat inválida " + cat);
        }
        var rc = h.coste && h.coste.rc;
        var rcN = Array.isArray(rc) ? rc[0] : rc;
        if (rcN != null && (rcN < 0 || rcN > 6)) {
          errores.push(id + "/" + h.id + ": RC fuera de 0-6");
        }
        if (h.trigger && TRIGGERS_VALIDOS.indexOf(h.trigger) < 0) {
          errores.push(id + "/" + h.id + ": trigger inválido " + h.trigger);
        }
        if (h.aplicaEE && EE_FIRMA.indexOf(h.aplicaEE) < 0) {
          errores.push(id + "/" + h.id + ": EE fuera de firma " + h.aplicaEE);
        }
        if (h.activa && h.dano && h.dano.plano == null && h.dano.bas == null) {
          errores.push(id + "/" + h.id + ": ataque sin perfil");
        }
      }
      var ataques = (kit.habilidades || []).filter(function (h) {
        return h.activa && h.dano && (h.dano.bas != null || h.dano.plano != null);
      });
      if (!ataques.length) errores.push(id + ": sin ataque activo");
    }
    return errores;
  }

  function resumen() {
    var out = {};
    Object.keys(KITS).forEach(function (id) {
      var kit = KITS[id];
      var porTier = { nativa: 0, t1: 0, t2: 0, t3: 0 };
      kit.habilidades.concat(kit.pasivas).forEach(function (h) {
        porTier[h.cat || "nativa"]++;
      });
      out[id] = {
        nombre: kit.nombre,
        fuente: kit.fuente,
        habilidades: kit.habilidades.length,
        pasivas: kit.pasivas.length,
        porTier: porTier,
        statsDoc: kit.statsDoc,
        statsCanonicos: kit.statsCanonicos || null,
      };
    });
    return out;
  }

  // ── Exposición: global (navegador/vm) y CommonJS ──────────────────────
  var EXPORTS = {
    HABILIDADES_9_POR_CLASE: KITS,
    RESUMEN_HABILIDADES_9: resumen,
    validarHabilidades9: validarHabilidades9,
    TRIGGERS_VALIDOS: TRIGGERS_VALIDOS,
    EE_FIRMA: EE_FIRMA,
    CONSTRAINTS: CONSTRAINTS,
  };
  root.HABILIDADES_9_POR_CLASE = KITS;
  root.RESUMEN_HABILIDADES_9 = resumen;
  root.validarHabilidades9 = validarHabilidades9;
  root.TRIGGERS_VALIDOS_9 = TRIGGERS_VALIDOS;
  root.EE_FIRMA_9 = EE_FIRMA;
  root.CONSTRAINTS_9 = CONSTRAINTS;

  Object.keys(NOMBRES).forEach(function (clave) {
    var id = NOMBRES[clave];
    var kit = KITS[id];
    if (!kit) return;
    root["HABILIDADES_" + clave] = kit.habilidades;
    root["PASIVAS_" + clave] = kit.pasivas;
    EXPORTS["HABILIDADES_" + clave] = kit.habilidades;
    EXPORTS["PASIVAS_" + clave] = kit.pasivas;
  });

  if (typeof module !== "undefined" && module.exports) module.exports = EXPORTS;
})(typeof globalThis !== "undefined" ? globalThis : this);
