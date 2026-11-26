/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_AMENAZAS` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_AMENAZAS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var AMENAZAS = [
  {
    "az": 0.25,
    "ps": 20,
    "ag": 20,
    "rs": 40,
    "tec": 1,
    "dano": 50,
    "danoMedio": 0,
    "danoMedioPS": 0,
    "rcTurno": 0
  },
  {
    "az": 0.5,
    "ps": 60,
    "ag": 40,
    "rs": 83,
    "tec": 2,
    "dano": 70,
    "danoMedio": 5,
    "danoMedioPS": 3,
    "rcTurno": 0
  },
  {
    "az": 0.75,
    "ps": 167,
    "ag": 96,
    "rs": 125,
    "tec": 2,
    "dano": 90,
    "danoMedio": 14,
    "danoMedioPS": 9,
    "rcTurno": 0
  },
  {
    "az": 1,
    "ps": 223,
    "ag": 128,
    "rs": 166,
    "tec": 3,
    "dano": 100,
    "danoMedio": 21,
    "danoMedioPS": 14,
    "rcTurno": 1
  },
  {
    "az": 2,
    "ps": 253,
    "ag": 139,
    "rs": 181,
    "tec": 3,
    "dano": 120,
    "danoMedio": 31,
    "danoMedioPS": 21,
    "rcTurno": 1
  },
  {
    "az": 3,
    "ps": 294,
    "ag": 149,
    "rs": 196,
    "tec": 4,
    "dano": 140,
    "danoMedio": 47,
    "danoMedioPS": 31,
    "rcTurno": 1
  },
  {
    "az": 4,
    "ps": 335,
    "ag": 165,
    "rs": 211,
    "tec": 4,
    "dano": 160,
    "danoMedio": 58,
    "danoMedioPS": 39,
    "rcTurno": 2
  },
  {
    "az": 5,
    "ps": 383,
    "ag": 181,
    "rs": 226,
    "tec": 5,
    "dano": 180,
    "danoMedio": 79,
    "danoMedioPS": 53,
    "rcTurno": 2
  },
  {
    "az": 6,
    "ps": 431,
    "ag": 202,
    "rs": 241,
    "tec": 5,
    "dano": 200,
    "danoMedio": 90,
    "danoMedioPS": 60,
    "rcTurno": 2
  },
  {
    "az": 7,
    "ps": 488,
    "ag": 224,
    "rs": 256,
    "tec": 6,
    "dano": 220,
    "danoMedio": 111,
    "danoMedioPS": 74,
    "rcTurno": 3
  },
  {
    "az": 8,
    "ps": 544,
    "ag": 250,
    "rs": 271,
    "tec": 6,
    "dano": 240,
    "danoMedio": 124,
    "danoMedioPS": 83,
    "rcTurno": 3
  },
  {
    "az": 9,
    "ps": 608,
    "ag": 282,
    "rs": 286,
    "tec": 6,
    "dano": 260,
    "danoMedio": 137,
    "danoMedioPS": 91,
    "rcTurno": 3
  },
  {
    "az": 10,
    "ps": 680,
    "ag": 298,
    "rs": 301,
    "tec": 6,
    "dano": 280,
    "danoMedio": 148,
    "danoMedioPS": 99,
    "rcTurno": 4
  },
  {
    "az": 11,
    "ps": 730,
    "ag": 311,
    "rs": 326,
    "tec": 7,
    "dano": 300,
    "danoMedio": 167,
    "danoMedioPS": 111,
    "rcTurno": 4
  },
  {
    "az": 12,
    "ps": 780,
    "ag": 325,
    "rs": 351,
    "tec": 7,
    "dano": 320,
    "danoMedio": 180,
    "danoMedioPS": 120,
    "rcTurno": 4
  },
  {
    "az": 13,
    "ps": 830,
    "ag": 338,
    "rs": 376,
    "tec": 7,
    "dano": 340,
    "danoMedio": 193,
    "danoMedioPS": 129,
    "rcTurno": 5
  }
];
  // Tabla AZ canónica 0.14 · 20 niveles (SOTS_Threat_System.md §3).
  var AZ20 = [
  {
    "az": 1,
    "ps": 200,
    "ag": 125,
    "rs": 160,
    "des": 4,
    "dano": 100,
    "at": 27,
    "rc": 1
  },
  {
    "az": 2,
    "ps": 220,
    "ag": 133,
    "rs": 170,
    "des": 4,
    "dano": 120,
    "at": 28,
    "rc": 1
  },
  {
    "az": 3,
    "ps": 240,
    "ag": 141,
    "rs": 180,
    "des": 4,
    "dano": 140,
    "at": 29,
    "rc": 1
  },
  {
    "az": 4,
    "ps": 260,
    "ag": 149,
    "rs": 190,
    "des": 5,
    "dano": 160,
    "at": 30,
    "rc": 2
  },
  {
    "az": 5,
    "ps": 280,
    "ag": 157,
    "rs": 200,
    "des": 5,
    "dano": 180,
    "at": 31,
    "rc": 2
  },
  {
    "az": 6,
    "ps": 300,
    "ag": 165,
    "rs": 210,
    "des": 5,
    "dano": 200,
    "at": 32,
    "rc": 2
  },
  {
    "az": 7,
    "ps": 320,
    "ag": 173,
    "rs": 220,
    "des": 6,
    "dano": 220,
    "at": 33,
    "rc": 3
  },
  {
    "az": 8,
    "ps": 340,
    "ag": 181,
    "rs": 230,
    "des": 6,
    "dano": 240,
    "at": 34,
    "rc": 3
  },
  {
    "az": 9,
    "ps": 360,
    "ag": 189,
    "rs": 240,
    "des": 6,
    "dano": 260,
    "at": 35,
    "rc": 3
  },
  {
    "az": 10,
    "ps": 380,
    "ag": 197,
    "rs": 250,
    "des": 7,
    "dano": 280,
    "at": 36,
    "rc": 4
  },
  {
    "az": 11,
    "ps": 400,
    "ag": 205,
    "rs": 260,
    "des": 7,
    "dano": 300,
    "at": 37,
    "rc": 4
  },
  {
    "az": 12,
    "ps": 420,
    "ag": 213,
    "rs": 270,
    "des": 7,
    "dano": 320,
    "at": 38,
    "rc": 4
  },
  {
    "az": 13,
    "ps": 440,
    "ag": 221,
    "rs": 280,
    "des": 8,
    "dano": 340,
    "at": 39,
    "rc": 5
  },
  {
    "az": 14,
    "ps": 460,
    "ag": 229,
    "rs": 290,
    "des": 8,
    "dano": 360,
    "at": 40,
    "rc": 5
  },
  {
    "az": 15,
    "ps": 480,
    "ag": 237,
    "rs": 300,
    "des": 8,
    "dano": 380,
    "at": 41,
    "rc": 5
  },
  {
    "az": 16,
    "ps": 500,
    "ag": 245,
    "rs": 310,
    "des": 9,
    "dano": 400,
    "at": 42,
    "rc": 6
  },
  {
    "az": 17,
    "ps": 520,
    "ag": 253,
    "rs": 320,
    "des": 9,
    "dano": 420,
    "at": 43,
    "rc": 6
  },
  {
    "az": 18,
    "ps": 540,
    "ag": 261,
    "rs": 330,
    "des": 9,
    "dano": 440,
    "at": 44,
    "rc": 6
  },
  {
    "az": 19,
    "ps": 560,
    "ag": 269,
    "rs": 340,
    "des": 9,
    "dano": 460,
    "at": 45,
    "rc": 6
  },
  {
    "az": 20,
    "ps": 580,
    "ag": 277,
    "rs": 350,
    "des": 9,
    "dano": 480,
    "at": 46,
    "rc": 6
  }
];
  function aFormatoAmenazaMotor(fila) {
    return {
      az: fila.az, ps: fila.ps, ag: fila.ag, rs: fila.rs,
      tec: fila.des, dano: fila.dano,
      danoMedio: 0, danoMedioPS: 0, rcTurno: fila.rc,
    };
  }
  function tablaAmenazas(az20) {
    return (az20 || AZ20).map(aFormatoAmenazaMotor);
  }
  return {
    AMENAZAS: AMENAZAS,
    AZ20: AZ20,
    tablaAmenazas: tablaAmenazas,
    aFormatoAmenazaMotor: aFormatoAmenazaMotor,
  };
});
