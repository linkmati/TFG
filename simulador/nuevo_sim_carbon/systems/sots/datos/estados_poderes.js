/* systems/sots — módulo canónico SOTS 0.14 (Fase 4).
 *
 * UMD sin efectos secundarios: sólo publica `SOTS_SYS_ESTADOS_PODERES` y `module.exports`.
 * No muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE al importarse.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_SYS_ESTADOS_PODERES = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var EES = [
  {
    "id": "herida",
    "nombre": "Vulnerabilidad (Herida)",
    "attr": "CON",
    "efecto": "Recibe +20 daño de todos los ataques."
  },
  {
    "id": "paralisis",
    "nombre": "Parálisis",
    "attr": "CON",
    "efecto": "No puede usar AGI (no esquiva); inmovilizado."
  },
  {
    "id": "cansancio",
    "nombre": "Cansancio",
    "attr": "CON",
    "efecto": "No recupera AG en su turno."
  },
  {
    "id": "marca",
    "nombre": "Marca",
    "attr": "CON",
    "efecto": "+1 éxito requerido para Agravado y Crítico."
  },
  {
    "id": "fractura",
    "nombre": "Fractura",
    "attr": "CON",
    "efecto": "Todas sus Resistencias quedan a 0."
  },
  {
    "id": "aturdimiento",
    "nombre": "Aturdimiento",
    "attr": "MEN",
    "efecto": "Sin reacciones (no defiende ni contraataca)."
  },
  {
    "id": "terror",
    "nombre": "Terror",
    "attr": "VOL",
    "efecto": "+1 éxito requerido en todas sus tiradas (éxito: 5-6)."
  },
  {
    "id": "debilidad",
    "nombre": "Debilidad",
    "attr": "VOL",
    "efecto": "Todo el daño que inflige se reduce a la mitad."
  },
  {
    "id": "rabia",
    "nombre": "Rabia",
    "attr": "VOL",
    "efecto": "Solo puede atacar o moverse para atacar."
  },
  {
    "id": "vulnerabilidad",
    "nombre": "Vulnerabilidad",
    "attr": "CON",
    "aliasDe": "herida",
    "efecto": "Recibe +20 daño de todos los ataques."
  },
  {
    "id": "invocacion",
    "nombre": "Invocación",
    "attr": "CON",
    "aliasDe": "marca",
    "efecto": "El familiar/constructo comparte la Marca del invocador."
  }
];
  var PODERES = [
  {
    "id": "p_golpe",
    "nombre": "Golpe Resonante",
    "tier": 0,
    "rc": 0,
    "tipo": "ataque",
    "danoFlat": 10,
    "desc": "+10 daño a un ataque."
  },
  {
    "id": "p_imbuido",
    "nombre": "Imbuido Elemental",
    "tier": 1,
    "rc": 1,
    "tipo": "ataque",
    "danoFlat": 30,
    "desc": "+30 daño elemental."
  },
  {
    "id": "p_pulso",
    "nombre": "Pulso Vital",
    "tier": 1,
    "rc": 1,
    "tipo": "utilidad",
    "curaPS": 40,
    "desc": "Cura 40 PS."
  },
  {
    "id": "p_paso",
    "nombre": "Paso Veloz",
    "tier": 1,
    "rc": 1,
    "tipo": "utilidad",
    "recupsAG": 1,
    "desc": "+1 recuperación de AG."
  },
  {
    "id": "p_marca",
    "nombre": "Marca Menor",
    "tier": 1,
    "rc": 1,
    "tipo": "ataque",
    "ee": {
      "pot": 1
    },
    "desc": "Ataque aplica 1 punto de EE de clase."
  },
  {
    "id": "p_demoledor",
    "nombre": "Golpe Demoledor",
    "tier": 2,
    "rc": 3,
    "tipo": "ataque",
    "danoFlat": 60,
    "danoMult": 1,
    "desc": "+60 daño y aturde."
  },
  {
    "id": "p_granada",
    "nombre": "Granada Marcial",
    "tier": 2,
    "rc": 3,
    "tipo": "ataque",
    "danoFlat": 40,
    "ee": {
      "pot": 2
    },
    "desc": "+40 daño, +2 puntos EE."
  },
  {
    "id": "p_aliento",
    "nombre": "Segundo Aliento",
    "tier": 2,
    "rc": 3,
    "tipo": "utilidad",
    "recupsAG": 3,
    "desc": "+3 recuperaciones de AG."
  },
  {
    "id": "p_guardia",
    "nombre": "Guardia Espiritual",
    "tier": 2,
    "rc": 3,
    "tipo": "utilidad",
    "ventajaDef": 2,
    "desc": "+2 ventaja defensiva durante 1 ciclo."
  },
  {
    "id": "p_cataclismo",
    "nombre": "Cataclismo",
    "tier": 3,
    "rc": 6,
    "tipo": "ataque",
    "danoMult": 2,
    "ee": {
      "pot": 3
    },
    "desc": "Daño ×2 + 3 puntos EE."
  },
  {
    "id": "p_resurgir",
    "nombre": "Resurgir",
    "tier": 3,
    "rc": 6,
    "tipo": "utilidad",
    "curaPS": 9999,
    "pctPS": 50,
    "desc": "Cura 50% de PS máx."
  },
  {
    "id": "p_tiempo",
    "nombre": "Tiempo Prestado",
    "tier": 3,
    "rc": 6,
    "tipo": "utilidad",
    "accionExtra": true,
    "desc": "Acción principal adicional este turno."
  }
];
  var ANIMA_ECS = [
  0,
  0,
  1,
  3,
  5,
  8,
  11,
  15,
  19,
  24,
  30
];
  var ANIMA_ECS_MAX = 33;
  var DANO_MEDIO_MODELO = {
  "flag": "danoMedio-v3",
  "formula": "MEDIO/hit = 0.85·MEDIO_frontal + 0.15·MEDIO_espalda; MEDIO_frontal = vBas + vAgr·P(AGR|BAS) + vCrit·P(CRIT|BAS); espalda umbrales 1/2/1 (P(CRIT|BAS)=100%); neto = max(0, MEDIO − ceil(RS/9) − blindaje_tipo); PS = 2·neto/3, AG = neto/3; E/ataque = P(BAS)·MEDIO_neto",
  "oposicion": "TEC atacante = AGI defensora; atacante 4-6; defensor Tormenta Celestial AGL esquivando 3-6 (statPlus); defensaParcialResta; empate→seises→choqueFUE",
  "defensaExtra": 1,
  "defensaStatPlus": true,
  "espaldaP": 0.15,
  "resPoolPorTipo": 9,
  "routing": "PS = 2·neto/3; AG = neto − PS (1/3)",
  "nota": "TEC por AZ (no fijo): AZ1 TEC3, AZ3 TEC4, AZ4 TEC4, AZ5 TEC5, AZ7+ TEC6/7. La defensa Tormenta AGL esquiva con 3+ (statPlus); el atacante AZ sigue a 4+. RES efectiva = ceil(RS_pool/9) por tipo: Tormenta RS 60 → 7; blindaje_tipo contundente 20 (traje táctico) → −27. Descarga Eléctrica y Resistencia Eléctrica se reportan aparte (dependen del track de RC 0/1/2/3 de la Tormenta). Expuesto se reporta aparte y no entra en la media."
};
  var EE_FIRMA = ["vulnerabilidad","marca","herida","debilidad","paralisis","fractura","invocacion","terror","aturdimiento","cansancio","rabia"];
  var EE_ALIAS = { vulnerabilidad: "herida", invocacion: "marca" };
  return {
    EES: EES,
    PODERES: PODERES,
    ANIMA_ECS: ANIMA_ECS,
    ANIMA_ECS_MAX: ANIMA_ECS_MAX,
    DANO_MEDIO_MODELO: DANO_MEDIO_MODELO,
    EE_FIRMA: EE_FIRMA,
    EE_ALIAS: EE_ALIAS,
  };
});
