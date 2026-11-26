/* az/calibracion.js — Calibración del daño AZ (Fase 5, UMD).
 *
 * Extraído de az_vs_9.js y de la calibración de grupo (grupo/equipo.js).
 * Traduce la fila AZ20 a los dos modos de daño del barrido:
 *   · calibrado (medio): `danoMedioEnemigo` devuelve el bruto medio por
 *     impacto para la RS/blindaje del PJ concreto;
 *   · tirada completa (max): BAS + AGR + CRIT de una tirada que cumple las
 *     tres condiciones de impacto, con el perfil canónico 2:3:4 (30/45/60).
 *     El neto resta la RS efectiva y el blindaje una sola vez.
 *   · calibracionEnemigo: forma de grupo, idéntica a la de Fase 3 pero con
 *     la tabla AZ20 y `danoMedioEnemigo` inyectados; promedio de referencias.
 *
 * El módulo no conoce el motor ni el estado del RNG: sólo recibe la tabla y
 * la función `danoMedioEnemigo`. Las opciones pasadas al motor se mantienen
 * literales (defExtra 1, defStatPlus, RS del defensor, blindaje del tipo,
 * contundente, 15% de espalda) para no alterar ningún golden.
 *
 * UMD: `require()` en Node; `globalThis.SOTS_AZ_CALIBRACION` en contextos vm.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_AZ_CALIBRACION = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SOTS_AMENAZAS = (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_AMENAZAS)
    || (typeof require === "function" ? require("../systems/sots/datos/amenazas.js") : null);
  if (!SOTS_AMENAZAS) throw new Error("az/calibracion.js: falta systems/sots/datos/amenazas.js");
  const AZ20 = SOTS_AMENAZAS.AZ20;

  const AZ_FRAC = {
    0.25: { az: 0.25, ps: 20,  ag: 20, rs: 40,  des: 1, dano: 50, rc: 0 },
    0.5:  { az: 0.5,  ps: 60,  ag: 40, rs: 80,  des: 2, dano: 70, rc: 0 },
    0.75: { az: 0.75, ps: 150, ag: 90, rs: 120, des: 3, dano: 90, rc: 0 },
  };

  function filaAZ(az, az20) {
    const n = Number(az);
    if (AZ_FRAC[n]) return AZ_FRAC[n];
    return (az20 || AZ20).find(f => f.az === n);
  }

  // Daño MEDIO bruto por impacto (modo `medio`). `uPJ` ya pasó por
  // uniformarRSJugadorCarbon(): su rsTotal es el pool uniforme.
  function danoCalibradoPara(az, uPJ, reglas, deps) {
    const d = deps || {};
    const fila = filaAZ(az, d.az20);
    const blindajePJ = Number(uPJ.d.blindaje && uPJ.d.blindaje.contundente) || 0;
    const dm = d.danoMedioEnemigo(fila.dano, fila.des, reglas, {
      defExtra: 1,
      defStatPlus: true,
      rsDefensor: uPJ.d.rsTotal,
      blindajeTipo: blindajePJ,
      tipo: "contundente",
      espaldaP: 0.15,
    });
    return {
      dano: Math.max(1, Math.round(dm.brutoImpacto)),
      dm,
    };
  }

  // Modo `max`: daño por TIRADA COMPLETA contra el PJ concreto. El motor
  // recibe el bruto; el duelo aplica RS, blindaje, EE, imbuidos, reacciones,
  // AP/AS e iniciativa una sola vez (sin doble descuento).
  function danoTiradaCompletaPara(az, uPJ, reglas, deps) {
    const d = deps || {};
    const fila = filaAZ(az, d.az20);
    const blindajePJ = Number(uPJ.d.blindaje && uPJ.d.blindaje.contundente) || 0;
    const dm = d.danoMedioEnemigo(fila.dano, fila.des, reglas, {
      defExtra: 1,
      defStatPlus: true,
      rsDefensor: uPJ.d.rsTotal,
      blindajeTipo: blindajePJ,
      tipo: "contundente",
      espaldaP: 0.15,
    });
    // dm.valores = [BAS, AGR, CRIT]; una tirada completa cumple las tres
    // condiciones de impacto, así que el bruto es la suma directa.
    const v = dm.valores;
    const brutoPorTirada = v[0] + v[1] + v[2];
    const netoPorTirada = Math.max(0, brutoPorTirada - dm.resEfectiva - dm.blindajeTipo);
    return {
      dano: Math.max(1, Math.round(brutoPorTirada)),
      brutoPorTirada,
      netoPorTirada,
      pBas: dm.pBas,
      resEfectiva: dm.resEfectiva,
      blindaje: dm.blindajeTipo,
      dm,
    };
  }

  // Forma de grupo: promedio de la tirada completa sobre una o varias
  // referencias (4v8 promedia varias clases). `refs` puede ser unidad o array.
  function calibracionEnemigo(nivel, refs, deps) {
    const d = deps || {};
    const fila = filaAZ(nivel, d.az20 || AZ20) || (d.az20 || AZ20)[nivel - 1];
    const lista = Array.isArray(refs) ? refs : [refs];
    let bruto = 0;
    let neto = 0;
    let dmUltimo = null;
    for (const ref of lista) {
      const blindajePJ = Number(ref.d.blindaje && ref.d.blindaje.contundente) || 0;
      const dm = d.danoMedioEnemigo(fila.dano, fila.des, d.reglas, {
        defExtra: 1,
        defStatPlus: true,
        rsDefensor: ref.d.rsTotal,
        blindajeTipo: blindajePJ,
        tipo: "contundente",
        espaldaP: 0.15,
      });
      const v = dm.valores || [0, 0, 0];
      const b = v[0] + v[1] + v[2];
      bruto += b;
      neto += Math.max(0, b - dm.resEfectiva - dm.blindajeTipo);
      dmUltimo = dm;
    }
    const n = lista.length || 1;
    bruto /= n;
    return {
      dano: Math.max(1, Math.round(bruto)),
      bruto,
      neto: neto / n,
      netoMedio: Math.max(0, Math.round(neto / n)),
      dm: dmUltimo,
    };
  }

  return {
    AZ20,
    danoCalibradoPara,
    danoTiradaCompletaPara,
    calibracionEnemigo,
  };
});
