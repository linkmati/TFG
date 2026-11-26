/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_KIT_SEGADOR` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_KIT_SEGADOR = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  // Kit base literal de habilidades_9.js; sin parches Carbono.
  var KIT = {
  "clase": "segador",
  "nombre": "Segador",
  "fuente": "Classes 0.14.md 902-1029",
  "statsDoc": {
    "ps": 150,
    "psPorPunto": 6,
    "rs": 40,
    "ag": 120,
    "agPorPunto": 5,
    "rc": 6
  },
  "habilidades": [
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
  "pasivas": [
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
  "pts": {
    "ps": 2,
    "rs": 1,
    "ag": 3,
    "rc": 6
  },
  "statsCanonicos": {
    "ps": 150,
    "rs": 30,
    "ag": 120,
    "rcMax": 12,
    "rcAnima10": 21,
    "rcPasivo": 3,
    "extraPs": 6,
    "extraAg": 5
  },
  "statsSheet": {
    "ps": 150,
    "rs": 30,
    "ag": 120,
    "rcMax": 12,
    "rcAnima10": 21,
    "rcPasivo": 3,
    "extraPs": 6,
    "extraAg": 5
  },
  "base": {
    "ps": 150,
    "rs": 30,
    "ag": 120,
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
