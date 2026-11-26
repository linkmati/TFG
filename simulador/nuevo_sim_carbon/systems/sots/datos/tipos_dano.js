/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_TIPOS_DANO` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_TIPOS_DANO = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var TIPOS_DANO = {
  "cortante": {
    "nombre": "Cortante",
    "agPrimero": false,
    "fisico": true,
    "letal": true
  },
  "perforante": {
    "nombre": "Perforante",
    "agPrimero": false,
    "fisico": true,
    "letal": true
  },
  "contundente": {
    "nombre": "Contundente",
    "agPrimero": true,
    "fisico": true,
    "letal": false
  },
  "fuego": {
    "nombre": "Fuego",
    "agPrimero": false,
    "fisico": false,
    "letal": true
  },
  "hielo": {
    "nombre": "Hielo",
    "agPrimero": false,
    "fisico": false,
    "letal": true
  },
  "electrico": {
    "nombre": "Eléctrico",
    "agPrimero": true,
    "fisico": false,
    "letal": false
  },
  "quimico": {
    "nombre": "Químico",
    "agPrimero": false,
    "fisico": false,
    "letal": true
  },
  "arcano": {
    "nombre": "Arcano",
    "agPrimero": false,
    "fisico": false,
    "letal": true
  },
  "psiquico": {
    "nombre": "Psíquico",
    "agPrimero": true,
    "fisico": false,
    "letal": false
  }
};
  var TIPOS_DANO_LISTA = Object.keys(TIPOS_DANO);
  return {
    TIPOS_DANO: TIPOS_DANO,
    TIPOS_DANO_LISTA: TIPOS_DANO_LISTA,
  };
});
