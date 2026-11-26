/* az/amenaza.js — Amenazas AZ y validación del contrato Carbono (Fase 5).
 *
 * Extraído de az_vs_9.js y az_grupo.js. Construye la amenaza canónica de un
 * nivel AZ20 (sin armadura, daño contundente y DAÑO de tabla) y concentra las
 * comprobaciones de contrato que ambos barridos comparten:
 *   · AMENAZAS sustituida en memoria por 20 filas y monótona en PS;
 *   · arma 30/45/60, AP/AS 60/20 con máximo 2 e iniciativa por seises;
 *   · Fix 1 (TEC del jugador = TEC del enemigo), Fix 13 (RS uniforme
 *     round(pool/9) sin +10), Fix 3a (aliados reales) y cobertura de la
 *     iniciativa de grupo (Fix 15).
 *
 * No custodia el motor: recibe `crearEnemigoMixto`, `crearPJCarbon`,
 * `crearUnidad`, `igualarTECDueloCarbon`, `uniformarRSJugadorCarbon`, los
 * equipos de grupo y `reglasCarbon` inyectados. El módulo no toca AMENAZAS:
 * la sustitución la hace az/tablas.js con la tabla canónica.
 *
 * UMD: `require()` en Node; `globalThis.SOTS_AZ_AMENAZA` en contextos vm.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_AZ_AMENAZA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SOTS_AMENAZAS = (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_AMENAZAS)
    || (typeof require === "function" ? require("../systems/sots/datos/amenazas.js") : null);
  if (!SOTS_AMENAZAS) throw new Error("az/amenaza.js: falta systems/sots/datos/amenazas.js");
  const AZ20 = SOTS_AMENAZAS.AZ20;

  const AZ_FRAC_AM = [
    { az: 0.25, ps: 20,  ag: 20, rs: 40,  des: 1, dano: 50, rc: 0 },
    { az: 0.5,  ps: 60,  ag: 40, rs: 80,  des: 2, dano: 70, rc: 0 },
    { az: 0.75, ps: 150, ag: 90, rs: 120, des: 3, dano: 90, rc: 0 },
  ];

  function _filaAZ(nivel, az20) {
    const x = Number(nivel);
    if (!Number.isFinite(x) || x <= 0.375) return AZ_FRAC_AM[0];
    if (x < 0.625) return AZ_FRAC_AM[1];
    if (x < 0.875) return AZ_FRAC_AM[2];
    const t = az20 || AZ20;
    return t[Math.max(1, Math.min(t.length, Math.round(x))) - 1];
  }

  // Amenaza AZ canónica (entero 1..20 o fraccional 0.25/0.5/0.75).
  // deps: { az20, crearEnemigoMixto, nombre? }
  function crearAmenazaAZ(nivel, idx, deps) {
    const d = deps || {};
    const fila = _filaAZ(nivel, d.az20 || AZ20);
    const e = d.crearEnemigoMixto({
      psAZ: fila.az, agAZ: fila.az, rsAZ: fila.az, danoAZ: fila.az, tecAZ: fila.az,
      rcTurno: fila.rc,
      nombre: d.nombre || `AZ${fila.az}.${idx + 1}`,
    });
    e.az = fila.az;
    e.blindaje = null;
    e.tipoDano = "contundente";
    e.danoTabla = fila.dano;
    return e;
  }

  function crearAmenazas(az20, deps) {
    const d = deps || {};
    const tabla = az20 || d.az20 || AZ20;
    const map = {};
    for (const f of tabla) {
      map[f.az] = crearAmenazaAZ(f.az, 0, Object.assign({}, d, { az20: tabla }));
    }
    return map;
  }

  // ── Contrato 1v1 (az_vs_9) ──────────────────────────────────────────────
  function validarContratoVs9(check, deps) {
    const d = deps;
    const az20 = d.az20 || AZ20;

    check("AMENAZAS extendida a 20 filas", d.AMENAZAS.length === 20, d.AMENAZAS.length);
    check("tabla AZ monótona en PS", az20.every((f, i) => i === 0 || f.ps > az20[i - 1].ps));
    check("arma Carbono 30/45/60", JSON.stringify(d.ARMA_CARBON.unidades) === JSON.stringify([3, 3, 3]),
      JSON.stringify(d.ARMA_CARBON.unidades));
    check("AP/AS 60/20 y máximo 2", (() => {
      const r = d.reglasCarbon();
      return r.costeAPextra === 60 && r.costeASextra === 20 && r.maxAATurno === 2;
    })());
    check("iniciativa por seises", (() => {
      const r = d.reglasCarbon();
      return r.empatePorSeises === true && d.CONSTRAINTS_9.iniciativa === "seises";
    })());

    // Los valores de arma que realmente recibe el motor para un PJ Carbono.
    const pjMuestra = d.crearPJCarbon({ clase: "cazador", anima: 0 }, d.reglasCarbon());
    const armaMuestra = d.valoresArma(pjMuestra.pj, d.reglasCarbon()).valores;
    check("valores de arma 30/45/60", armaMuestra[0] === 30 && armaMuestra[1] === 45 && armaMuestra[2] === 60,
      JSON.stringify(armaMuestra));
    check("armadura Carbono blindaje_10", pjMuestra.pj.armaduraId === "blindaje_10", pjMuestra.pj.armaduraId);

    // Fix 1: TEC del jugador = TEC del enemigo.
    const reglasCheck = d.reglasCarbon();
    const pjTec = d.crearPJCarbon({ clase: "cazador", anima: 0 }, reglasCheck);
    const azTec = d.crearUnidad(crearAmenazaAZ(1, 0, { az20, crearEnemigoMixto: d.crearEnemigoMixto }),
      reglasCheck);
    check("AMENAZAS[AZ1] lleva la TEC de la tabla", azTec.pj.atrs.TEC === az20[0].des,
      azTec.pj.atrs.TEC);
    d.igualarTECDueloCarbon(pjTec, azTec);
    check("TEC jugador = TEC enemigo (Fix 1)",
      pjTec.pj.atrs.TEC === azTec.pj.atrs.TEC && pjTec.pj.atrs.TEC === az20[0].des,
      JSON.stringify({ pj: pjTec.pj.atrs.TEC, az: azTec.pj.atrs.TEC }));

    // Fix 13: RS uniforme = round(pool/9), reparto exacto sin +10 por tipo.
    const pjRS = d.crearPJCarbon({ clase: "cazador", anima: 0 }, reglasCheck);
    const splitPre = Object.keys(pjRS.d.rsSplit || {}).map(t => Number(pjRS.d.rsSplit[t]) || 0);
    const nTipos = splitPre.length || 9;
    const sumaPre = splitPre.reduce((s, v) => s + v, 0);
    const poolPre = sumaPre > 0 ? sumaPre : (Number(pjRS.d.rsTotal) || 0);
    d.uniformarRSJugadorCarbon(pjRS);
    const valoresRS = Object.keys(pjRS.d.rsSplit).map(t => pjRS.d.rsSplit[t]);
    const esperadoRS = Math.round(poolPre / nTipos);
    check("RS uniforme = round(pool/9), pool exacto sin +10 (Fix 13)",
      Math.min(...valoresRS) >= esperadoRS - 1
      && Math.max(...valoresRS) <= esperadoRS + 1
      && valoresRS.reduce((s, v) => s + v, 0) === poolPre
      && pjRS.d.rsTotal === poolPre,
      JSON.stringify({ esperadoRS, valoresRS, rsTotal: pjRS.d.rsTotal, poolPre }));
  }

  // ── Contrato de grupo (az_grupo) ────────────────────────────────────────
  // deps añade: { ESCS, crearEquipoPJ(cfg,n,reglas), crearEquipoAZ(nivel,n,dano,reglas),
  //               aplicarContratoGrupo(eqPJ,eqEN), iniciativaGrupo(unidades,reglas) }
  function validarContratoGrupo(check, deps) {
    const d = deps;
    const az20 = d.az20 || AZ20;
    const reglas = d.reglas;

    check("AMENAZAS extendida a 20 filas", d.AMENAZAS.length === 20, d.AMENAZAS.length);
    check("tabla AZ monótona en PS", az20.every((f, i) => i === 0 || f.ps > az20[i - 1].ps));
    check("escenarios con niveles AZ en 1..20", d.ESCS.every(e =>
      e.nivelMin >= 1 && e.nivelMax <= 20),
      JSON.stringify(d.ESCS.map(e => ({ id: e.id, min: e.nivelMin, max: e.nivelMax }))));

    check("AP/AS 60/20 y máximo 2", (() => {
      const r = d.reglasCarbon();
      return r.costeAPextra === 60 && r.costeASextra === 20 && r.maxAATurno === 2;
    })());
    check("iniciativa por seises", (() => {
      const r = d.reglasCarbon();
      return r.empatePorSeises === true && d.CONSTRAINTS_9.iniciativa === "seises";
    })());
    check("arma Carbono 30/45/60", (() => {
      const v = d.valoresArma(d.crearPJCarbon({ clase: "cazador", anima: 0 }, reglas).pj, reglas).valores;
      return v[0] === 30 && v[1] === 45 && v[2] === 60;
    })());

    {
      const pj = d.crearPJCarbon({ clase: "cazador", anima: 0 }, reglas);
      const arma = d.valoresArma(pj.pj, reglas).valores;
      check("valores de arma 30/45/60",
        arma[0] === 30 && arma[1] === 45 && arma[2] === 60, JSON.stringify(arma));
      check("armadura Carbono blindaje_10", pj.pj.armaduraId === "blindaje_10",
        pj.pj.armaduraId);
    }
    {
      // Fix 13: RS uniforme = round(pool/9), reparto exacto sin +10 por tipo.
      const pj = d.crearPJCarbon({ clase: "cazador", anima: 0 }, reglas);
      const splitPre = Object.keys(pj.d.rsSplit || {}).map(t => Number(pj.d.rsSplit[t]) || 0);
      const nTipos = splitPre.length || 9;
      const sumaPre = splitPre.reduce((s, v) => s + v, 0);
      const poolPre = sumaPre > 0 ? sumaPre : (Number(pj.d.rsTotal) || 0);
      d.uniformarRSJugadorCarbon(pj);
      const vals = Object.keys(pj.d.rsSplit).map(t => pj.d.rsSplit[t]);
      const esperado = Math.round(poolPre / nTipos);
      check("RS uniforme = round(pool/9), pool exacto sin +10 (Fix 13)",
        Math.min(...vals) >= esperado - 1
        && Math.max(...vals) <= esperado + 1
        && vals.reduce((s, v) => s + v, 0) === poolPre
        && pj.d.rsTotal === poolPre,
        JSON.stringify({ esperado, vals, rsTotal: pj.d.rsTotal, poolPre }));
    }
    {
      // TEC por tabla AZ correspondiente (PJ → Ánima, Enemigo → AZ) + aliados reales por bando.
      const eqPJ = d.crearEquipoPJ({ clase: "cazador", anima: 0 }, 2, reglas);
      const eqEN = d.crearEquipoAZ(7, 2, 220, reglas);
      const tec = d.aplicarContratoGrupo(eqPJ, eqEN);
      check("TEC corresponde a la tabla AZ de cada bando (PJ Á0→AZ1=4, EN AZ7=6)",
        eqPJ.every(u => u.pj.atrs.TEC === az20[0].des)
        && eqEN.every(u => u.pj.atrs.TEC === az20[6].des)
        && tec === az20[0].des,
        JSON.stringify({ tec, pj: eqPJ.map(u => u.pj.atrs.TEC), az: eqEN.map(u => u.pj.atrs.TEC) }));
      check("Fronteras: aliados > 0 en el bando PJ (Fix 3a)",
        eqPJ.every(u => u.est.aliados === 1) && eqEN.every(u => u.est.aliados === 1),
        JSON.stringify({ pj: eqPJ.map(u => u.est.aliados), az: eqEN.map(u => u.est.aliados) }));
    }
    {
      const eq = d.crearEquipoPJ({ clase: "cazador", anima: 0 }, 2, reglas)
        .concat(d.crearEquipoAZ(1, 1, 100, reglas));
      const ord = d.iniciativaGrupo(eq, reglas);
      check("iniciativa de grupo cubre a todos una vez",
        ord.length === eq.length && new Set(ord).size === eq.length,
        JSON.stringify({ n: ord.length }));
    }
  }

  return {
    AZ20,
    crearAmenazaAZ,
    crearAmenazas,
    validarContratoVs9,
    validarContratoGrupo,
  };
});
