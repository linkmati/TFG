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
  { "az": 1,  "ps": 260, "ag": 145, "rs": 220, "des": 5, "dano": 270, "danoUsual": 150, "danoMax": 270, "at": 27, "rc": 2 },
  { "az": 2,  "ps": 280, "ag": 155, "rs": 230, "des": 5, "dano": 285, "danoUsual": 155, "danoMax": 285, "at": 28, "rc": 2 },
  { "az": 3,  "ps": 300, "ag": 165, "rs": 240, "des": 5, "dano": 300, "danoUsual": 165, "danoMax": 300, "at": 29, "rc": 2 },
  { "az": 4,  "ps": 320, "ag": 175, "rs": 250, "des": 5, "dano": 315, "danoUsual": 170, "danoMax": 315, "at": 30, "rc": 2 },
  { "az": 5,  "ps": 340, "ag": 185, "rs": 260, "des": 6, "dano": 330, "danoUsual": 175, "danoMax": 330, "at": 31, "rc": 2 },
  { "az": 6,  "ps": 360, "ag": 195, "rs": 270, "des": 6, "dano": 345, "danoUsual": 180, "danoMax": 345, "at": 32, "rc": 3 },
  { "az": 7,  "ps": 380, "ag": 205, "rs": 280, "des": 6, "dano": 360, "danoUsual": 190, "danoMax": 360, "at": 33, "rc": 3 },
  { "az": 8,  "ps": 400, "ag": 215, "rs": 290, "des": 6, "dano": 375, "danoUsual": 195, "danoMax": 375, "at": 34, "rc": 3 },
  { "az": 9,  "ps": 420, "ag": 225, "rs": 300, "des": 7, "dano": 390, "danoUsual": 200, "danoMax": 390, "at": 35, "rc": 3 },
  { "az": 10, "ps": 440, "ag": 235, "rs": 310, "des": 7, "dano": 405, "danoUsual": 205, "danoMax": 405, "at": 36, "rc": 4 },
  { "az": 11, "ps": 460, "ag": 245, "rs": 320, "des": 7, "dano": 420, "danoUsual": 215, "danoMax": 420, "at": 37, "rc": 4 },
  { "az": 12, "ps": 480, "ag": 255, "rs": 330, "des": 7, "dano": 435, "danoUsual": 220, "danoMax": 435, "at": 38, "rc": 4 },
  { "az": 13, "ps": 500, "ag": 265, "rs": 340, "des": 8, "dano": 450, "danoUsual": 225, "danoMax": 450, "at": 39, "rc": 4 },
  { "az": 14, "ps": 520, "ag": 275, "rs": 350, "des": 8, "dano": 465, "danoUsual": 230, "danoMax": 465, "at": 40, "rc": 5 },
  { "az": 15, "ps": 540, "ag": 285, "rs": 360, "des": 8, "dano": 480, "danoUsual": 240, "danoMax": 480, "at": 41, "rc": 5 },
  { "az": 16, "ps": 560, "ag": 295, "rs": 370, "des": 8, "dano": 495, "danoUsual": 245, "danoMax": 495, "at": 42, "rc": 5 },
  { "az": 17, "ps": 580, "ag": 305, "rs": 380, "des": 9, "dano": 510, "danoUsual": 250, "danoMax": 510, "at": 43, "rc": 5 },
  { "az": 18, "ps": 600, "ag": 315, "rs": 390, "des": 9, "dano": 525, "danoUsual": 255, "danoMax": 525, "at": 44, "rc": 6 },
  { "az": 19, "ps": 620, "ag": 325, "rs": 400, "des": 9, "dano": 540, "danoUsual": 265, "danoMax": 540, "at": 45, "rc": 6 },
  { "az": 20, "ps": 640, "ag": 335, "rs": 410, "des": 9, "dano": 555, "danoUsual": 270, "danoMax": 555, "at": 46, "rc": 6 }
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
