/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_FUTURISTA` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_FUTURISTA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "futurista",
  "nombre": "Futurista",
  "fuente": "Classes 0.14.md 662-775",
  "statsDoc": {
    "ps": 150,
    "psPorPunto": 6,
    "rs": 200,
    "ag": 120,
    "agPorPunto": 5,
    "rc": 4
  },
  "habilidades": [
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
  "pasivas": [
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
  "pts": {
    "ps": 2,
    "rs": 5,
    "ag": 3,
    "rc": 2
  },
  "statsCanonicos": {
    "ps": 150,
    "rs": 150,
    "ag": 120,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 1,
    "extraPs": 6,
    "extraAg": 5
  },
  "statsSheet": {
    "ps": 150,
    "rs": 150,
    "ag": 120,
    "rcMax": 6,
    "rcAnima10": 9,
    "rcPasivo": 1,
    "extraPs": 6,
    "extraAg": 5
  },
  "base": {
    "ps": 150,
    "rs": 150,
    "ag": 120,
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
