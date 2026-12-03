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
  { "az": 1,  "ps": 300, "ag": 175, "rs": 200, "des": 4, "dano": 220, "at": 27, "rc": 1 },
  { "az": 2,  "ps": 315, "ag": 185, "rs": 210, "des": 5, "dano": 235, "at": 28, "rc": 1 },
  { "az": 3,  "ps": 330, "ag": 190, "rs": 220, "des": 5, "dano": 250, "at": 29, "rc": 2 },
  { "az": 4,  "ps": 345, "ag": 200, "rs": 230, "des": 5, "dano": 265, "at": 30, "rc": 2 },
  { "az": 5,  "ps": 365, "ag": 205, "rs": 240, "des": 6, "dano": 285, "at": 31, "rc": 2 },
  { "az": 6,  "ps": 380, "ag": 215, "rs": 245, "des": 6, "dano": 300, "at": 32, "rc": 3 },
  { "az": 7,  "ps": 395, "ag": 220, "rs": 255, "des": 6, "dano": 315, "at": 33, "rc": 3 },
  { "az": 8,  "ps": 410, "ag": 230, "rs": 265, "des": 6, "dano": 330, "at": 34, "rc": 3 },
  { "az": 9,  "ps": 425, "ag": 240, "rs": 275, "des": 7, "dano": 345, "at": 35, "rc": 4 },
  { "az": 10, "ps": 440, "ag": 245, "rs": 285, "des": 7, "dano": 360, "at": 36, "rc": 4 },
  { "az": 11, "ps": 460, "ag": 255, "rs": 295, "des": 7, "dano": 380, "at": 37, "rc": 4 },
  { "az": 12, "ps": 475, "ag": 260, "rs": 305, "des": 7, "dano": 395, "at": 38, "rc": 5 },
  { "az": 13, "ps": 490, "ag": 270, "rs": 315, "des": 8, "dano": 410, "at": 39, "rc": 5 },
  { "az": 14, "ps": 505, "ag": 280, "rs": 325, "des": 8, "dano": 425, "at": 40, "rc": 5 },
  { "az": 15, "ps": 520, "ag": 285, "rs": 335, "des": 8, "dano": 440, "at": 41, "rc": 6 },
  { "az": 16, "ps": 535, "ag": 295, "rs": 340, "des": 8, "dano": 455, "at": 42, "rc": 6 },
  { "az": 17, "ps": 555, "ag": 300, "rs": 350, "des": 9, "dano": 475, "at": 43, "rc": 6 },
  { "az": 18, "ps": 570, "ag": 310, "rs": 360, "des": 9, "dano": 490, "at": 44, "rc": 7 },
  { "az": 19, "ps": 585, "ag": 315, "rs": 370, "des": 9, "dano": 505, "at": 45, "rc": 7 },
  { "az": 20, "ps": 600, "ag": 325, "rs": 380, "des": 9, "dano": 520, "at": 46, "rc": 8 }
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
