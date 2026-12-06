/* grupo/equipo.js — Construcción de equipos y fichas de grupo (Fase 3).
 *
 * Extraído de az_grupo.js y de generar_transcripts_4v2_9.js, 4v4_9.js y
 * 4v8.js, que mantenían cuatro copias divergentes de las mismas piezas:
 *   · tabla AZ canónica 0.14 (20 niveles) y su forma para AMENAZAS;
 *   · creación de amenazas/equipos AZ y de equipos PJ;
 *   · contrato Carbono de grupo (TEC única, RS uniforme, aliados reales);
 *   · calibración del daño enemigo con `danoMedioEnemigo`;
 *   · fichas Markdown de PJ y AZ para los transcripts.
 *
 * El módulo NO conoce el motor ni guarda estado: todas las operaciones del
 * simulador llegan inyectadas (`crearPJCarbon`, `crearUnidad`, `reglas`,
 * `uniformarRSJugadorCarbon`, `danoMedioEnemigo`, `valoresArma`). Así funciona
 * igual en un contexto `vm` aislado (4v2/4v8) que en el ámbito global (az_grupo,
 * 4v4) sin duplicar lógica ni alterar el consumo de RNG.
 *
 * UMD: `require()` en Node; `globalThis.SOTS_GRUPO_EQUIPO` en contextos vm.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_GRUPO_EQUIPO = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Fase 4: tabla AZ y etiqueta canónicas viven en systems/sots.
  const SOTS_AMENAZAS = (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_AMENAZAS)
    || (typeof require === "function" ? require("../systems/sots/datos/amenazas.js") : null);
  const SOTS_EQUIPO = (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_EQUIPO)
    || (typeof require === "function" ? require("../systems/sots/datos/equipo.js") : null);
  if (!SOTS_AMENAZAS) throw new Error("grupo/equipo.js: falta systems/sots/datos/amenazas.js");
  const ETIQUETA_ARMA = (SOTS_EQUIPO && SOTS_EQUIPO.ETIQUETA_ARMA) || "BAS 30 / AGR 45 / CRIT 60";

  // Tabla AZ canónica 0.14 · 20 niveles (SOTS_Threat_System.md §3).
  const AZ20 = SOTS_AMENAZAS.AZ20;

  // Tabla canónica de AZ fraccionales (< 1): PS/AG/RS/DES + Daño §10.6 y RC 0.
  const AZ_FRACCIONALES = [
    { az: 0.25, ps: 60,  ag: 40,  rs: 60,  des: 2, dano: 70,  danoUsual: 45,  danoMax: 70,  at: 14, rc: 0 },
    { az: 0.5,  ps: 105, ag: 65,  rs: 110, des: 3, dano: 120, danoUsual: 75,  danoMax: 120, at: 18, rc: 0 },
    { az: 0.75, ps: 145, ag: 90,  rs: 155, des: 3, dano: 170, danoUsual: 105, danoMax: 170, at: 22, rc: 0 },
  ];

  const AZ_DISCRETOS = AZ_FRACCIONALES.map((f) => f.az).concat(AZ20.map((f) => f.az));

  function filaAZ(az, az20) {
    const tabla = az20 || AZ20;
    const x = Number(az);
    if (!Number.isFinite(x) || x <= 0.375) return AZ_FRACCIONALES[0];
    if (x < 0.625) return AZ_FRACCIONALES[1];
    if (x < 0.875) return AZ_FRACCIONALES[2];
    const lvl = Math.max(1, Math.min(tabla.length, Math.round(x)));
    return tabla[lvl - 1];
  }

  // Reparte un presupuesto SUM(PJs) = SUM(Enemigos) entre nEnemigos usando
  // niveles canónicos {0.25, 0.5, 0.75, 1..20} lo más homogéneos posible.
  function repartirAZPresupuesto(sumObjetivo, nEnemigos) {
    const n = Math.max(1, Math.floor(Number(nEnemigos) || 1));
    const targetQ = Math.max(n, Math.min(n * 80, Math.round((Number(sumObjetivo) || 0) * 4)));
    const valsQ = AZ_DISCRETOS.map((v) => Math.round(v * 4));
    const avgQ = targetQ / n;
    let hiIdx = valsQ.findIndex((q) => q >= avgQ);
    if (hiIdx < 0) hiIdx = valsQ.length - 1;
    const loIdx = Math.max(0, hiIdx - 1);
    const loQ = valsQ[loIdx];
    const hiQ = valsQ[hiIdx];
    if (loQ === hiQ) return new Array(n).fill(loQ / 4);
    const kHi = Math.max(0, Math.min(n, Math.round((targetQ - n * loQ) / (hiQ - loQ))));
    const res = [];
    for (let i = 0; i < kHi; i++) res.push(hiQ / 4);
    for (let i = kHi; i < n; i++) res.push(loQ / 4);
    return res;
  }

  // Escalado canónico de Boss según nº de PJs:
  //   · Jugadores pares (2, 4, 6...): +100% PS, AG, RC y umbral de cargas de EE por par.
  //   · Jugadores impares (1, 3, 5...): +1 turno por ciclo.
  function escalarBossParaGrupo(nPJ) {
    const n = Math.max(1, Math.floor(Number(nPJ) || 1));
    return {
      multStats: 1 + Math.floor(n / 2),
      turnosCiclo: Math.ceil(n / 2),
    };
  }

  // Regla de coste de PS en Bosses: los PS cuestan mitad de AZ al promediar
  // las 6 dimensiones (ej. 10 AZ de PS cuenta como 5 en el AVG).
  function calcularAZBoss(dims) {
    const d = dims || {};
    const ps = (Number(d.psAZ != null ? d.psAZ : d.ps) || 0) * 0.5;
    const ag = Number(d.agAZ != null ? d.agAZ : d.ag) || 0;
    const rs = Number(d.rsAZ != null ? d.rsAZ : d.rs) || 0;
    const dano = Number(d.danoAZ != null ? d.danoAZ : d.dano) || 0;
    const tec = Number(d.tecAZ != null ? d.tecAZ : d.tec) || 0;
    const rc = Number(d.rcAZ != null ? d.rcAZ : (d.rc != null ? d.rc : (d.tecAZ != null ? d.tecAZ : d.tec))) || 0;
    return (ps + ag + rs + dano + tec + rc) / 6;
  }

  // Forma que AMENAZAS espera en el motor (az_grupo.js / 4v2 / 4v4).
  function tablaAmenazas(az20) {
    return (az20 || AZ20).map((f) => ({
      az: f.az, ps: f.ps, ag: f.ag, rs: f.rs,
      tec: f.des, dano: f.dano,
      danoMedio: 0, danoMedioPS: 0, rcTurno: f.rc,
    }));
  }

  // crearPJ: (cfg) => unidad · clases: string | string[] · opciones:
  //   { n, anima, nombre(clase, i), extra }
  // El nombre por defecto replica az_grupo/4v4: `${clase}@${anima}#${i+1}`.
  function crearEquipoPJ(crearPJ, clases, opciones) {
    const o = opciones || {};
    const lista = Array.isArray(clases) ? clases : [clases];
    const n = o.n == null ? lista.length : o.n;
    const anima = o.anima;
    const nombre = typeof o.nombre === "function"
      ? o.nombre
      : (clase, i) => `${clase}@${anima}#${i + 1}`;
    const base = o.extra || {};
    const eq = [];
    for (let i = 0; i < n; i++) {
      const clase = lista.length === 1 ? lista[0] : lista[i % lista.length];
      eq.push(crearPJ(Object.assign({}, base, { clase, anima, nombre: nombre(clase, i) })));
    }
    return eq;
  }

  // Amenaza AZ canónica (entero 1..20 o fraccional 0.25/0.5/0.75):
  // sin armadura, contundente y daño de tabla.
  // deps: { az20, crearEnemigoMixto }
  function crearAmenazaAZ(nivel, idx, deps) {
    const d = deps || {};
    const fila = filaAZ(nivel, d.az20 || AZ20);
    const e = d.crearEnemigoMixto({
      psAZ: fila.az, agAZ: fila.az, rsAZ: fila.az, danoAZ: fila.az, tecAZ: fila.az,
      rcTurno: fila.rc,
      nombre: `AZ${fila.az}.${idx + 1}`,
    });
    e.az = fila.az;
    e.blindaje = null;
    e.tipoDano = "contundente";
    e.danoTabla = fila.dano;
    return e;
  }

  // Boss canónico para un grupo de nPJ (AnimaPJ = AZboss; PS paga mitad de AZ → psAZ = min(20, 2*azBoss)).
  function crearBossAZ(azBoss, nPJ, idx, deps) {
    const d = deps || {};
    const tabla = d.az20 || AZ20;
    const azBase = Math.max(1, Math.min(20, Math.round(Number(azBoss) || 1)));
    const psAZ = Math.min(20, azBase * 2);
    const fila = filaAZ(azBase, tabla);
    const esc = escalarBossParaGrupo(nPJ);
    const e = d.crearEnemigoMixto({
      psAZ, agAZ: azBase, rsAZ: azBase, danoAZ: azBase, tecAZ: azBase,
      rcTurno: Math.round((fila.rc || 0) * esc.multStats),
      nombre: `BOSS_AZ${azBase}.${(idx || 0) + 1}`,
    });
    e.az = azBase;
    e.esBoss = true;
    e.bossNPJ = Math.max(1, Math.floor(Number(nPJ) || 1));
    e.bossMultStats = esc.multStats;
    e.turnosPorCiclo = esc.turnosCiclo;
    e.ps = Math.round((e.ps || 0) * esc.multStats);
    e.ag = Math.round((e.ag || 0) * esc.multStats);
    e.rcTurno = Math.round((fila.rc || 0) * esc.multStats);
    e.eeUmbralMult = esc.multStats;
    e.blindaje = null;
    e.tipoDano = "contundente";
    e.danoTabla = fila.dano;
    return e;
  }

  function crearEquipoAZPresupuesto(sumObjetivo, nEnemigos, refs, deps) {
    const d = deps || {};
    const niveles = Array.isArray(sumObjetivo)
      ? sumObjetivo
      : repartirAZPresupuesto(sumObjetivo, nEnemigos);
    const calCache = {};
    const eq = [];
    for (let i = 0; i < niveles.length; i++) {
      const lvl = niveles[i];
      if (!calCache[lvl]) calCache[lvl] = calibracionEnemigo(lvl, refs, d);
      const pj = crearAmenazaAZ(lvl, i, d);
      pj.dano = calCache[lvl].dano;
      pj.danoTirada = calCache[lvl].dano;
      eq.push(d.crearUnidad(pj, d.reglas));
    }
    return eq;
  }

  function crearEquipoBoss(azBoss, nPJ, refs, deps) {
    const d = deps || {};
    const azBase = Math.max(1, Math.min(20, Math.round(Number(azBoss) || 1)));
    const cal = calibracionEnemigo(azBase, refs, d);
    const pj = crearBossAZ(azBase, nPJ, 0, d);
    pj.dano = cal.dano;
    pj.danoTirada = cal.dano;
    const u = d.crearUnidad(pj, d.reglas);
    const usarPerfiles = !!(d.reglas && d.reglas.perfilesRSEnemigoCarbon !== false);
    if (usarPerfiles) {
      const rngVar = typeof d.rng === "function" ? d.rng : null;
      const perfil = rngVar
        ? PERFILES_RS_ENEMIGO_CARBON[Math.floor(rngVar() * PERFILES_RS_ENEMIGO_CARBON.length)]
        : "oseo";
      const aplicarPerfil = typeof d.aplicarPerfilRSEnemigoCarbon === "function"
        ? d.aplicarPerfilRSEnemigoCarbon : aplicarPerfilRSEnemigoCarbon;
      aplicarPerfil(u, perfil);
    }
    return [u];
  }

  const VARIANTES_ENEMIGO_CARBON = ["basico", "rango", "light", "heavy", "area", "elemental", "controlador"];
  const PERFILES_RS_ENEMIGO_CARBON = ["acorazado", "oseo", "agil_piel"];

  // Perfil de RS fisica: conserva sum(rsSplit) === rsTotal.
  function aplicarPerfilRSEnemigoCarbon(u, perfil) {
    if (!u || !u.d) return u;
    const cfg = {
      acorazado: { fuerte: "perforante", debil: "contundente" },
      oseo: { fuerte: "contundente", debil: "cortante" },
      agil_piel: { fuerte: "cortante", debil: "perforante" },
    }[perfil];
    if (!cfg || !u.d.rsSplit) return u;
    const split = u.d.rsSplit;
    const fuerte = Number(split[cfg.fuerte]) || 0;
    const debil = Number(split[cfg.debil]) || 0;
    const brutoDelta = Math.floor((Math.min(fuerte, debil) * 0.35) / 10) * 10;
    const delta = debil >= 10 ? Math.max(10, Math.min(debil, brutoDelta)) : 0;
    split[cfg.fuerte] = fuerte + delta;
    split[cfg.debil] = debil - delta;
    if (u.pj) u.pj.perfilRS = perfil;
    return u;
  }

  // deps: { nivel, dano, reglas, rng, variantes?, aplicarVarianteEnemigoCarbon,
  //         crearUnidad, crearAmenaza?, ...crearAmenazaAZ }
  function crearEquipoAZ(n, deps) {
    const d = deps || {};
    const eq = [];
    const usarVariantes = !!(d.reglas && d.reglas.variantesEnemigoCarbon !== false);
    const usarPerfiles = !!(d.reglas && d.reglas.perfilesRSEnemigoCarbon !== false);
    const rngVar = typeof d.rng === "function" ? d.rng
      : (typeof Math !== "undefined" ? Math.random : function () { return 0; });
    const aplicar = typeof d.aplicarVarianteEnemigoCarbon === "function"
      ? d.aplicarVarianteEnemigoCarbon : null;
    const aplicarPerfil = typeof d.aplicarPerfilRSEnemigoCarbon === "function"
      ? d.aplicarPerfilRSEnemigoCarbon : aplicarPerfilRSEnemigoCarbon;
    for (let i = 0; i < n; i++) {
      let variante = "basico";
      if (usarVariantes) {
        variante = Array.isArray(d.variantes) && d.variantes[i]
          ? d.variantes[i]
          : VARIANTES_ENEMIGO_CARBON[Math.floor(rngVar() * VARIANTES_ENEMIGO_CARBON.length)];
      }
      const pj = d.crearAmenaza
        ? d.crearAmenaza(d.nivel, i, variante)
        : crearAmenazaAZ(d.nivel, i, d);
      if (aplicar) aplicar(pj, variante, i);
      else pj.variante = variante;
      // No pisar los modificadores de PS/AG de light/heavy.
      pj.dano = d.dano;
      pj.danoTirada = d.dano;
      const u = d.crearUnidad(pj, d.reglas);
      if (usarPerfiles) {
        const perfil = PERFILES_RS_ENEMIGO_CARBON[Math.floor(rngVar() * PERFILES_RS_ENEMIGO_CARBON.length)];
        aplicarPerfil(u, perfil);
      }
      eq.push(u);
    }
    return eq;
  }

  // Wave A: escuadron mixto (1 elite/mini-jefe + esbirros) con presupuesto
  // AZ total. SUM(AZ enemigos) ≈ sumPresupuesto.
  // deps: idem crearEquipoAZ + { az20, danoMedioEnemigo, aplicarPerfilRSEnemigoCarbon }.
  function crearEquipoMixtoAZ(sumPresupuesto, nEnemigos, refs, deps) {
    let d = deps;
    let referencias = refs;
    if (d == null && refs && typeof refs === "object" && !Array.isArray(refs)
      && (refs.reglas || refs.crearUnidad || refs.crearEnemigoMixto)) {
      d = refs;
      referencias = [];
    }
    d = d || {};
    // Tolerar la firma (sum, n, reglas, motor): la regla llega como 3.er arg.
    if (d && refs && !Array.isArray(refs) && refs.modoCarbon && d.reglas == null) {
      d = Object.assign({}, d, { reglas: refs });
    }
    if (!Array.isArray(referencias)) {
      referencias = (referencias && referencias.est) ? [referencias] : [];
    }
    const n = Math.max(2, Math.floor(Number(nEnemigos) || 2));
    const suma = Math.max(0, Number(sumPresupuesto) || 0);
    const avgAZ = suma / n;
    let azLider = Math.min(20, Math.max(1, Math.round(avgAZ + 2)));
    if (avgAZ < 3) azLider = Math.min(20, Math.max(1, Math.round(suma * 0.45)));
    const rem = Math.max(0.25 * (n - 1), suma - azLider);
    const niveles = [azLider].concat(repartirAZPresupuesto(rem, n - 1));
    const eq = [];
    const usarVariantes = !!(d.reglas && d.reglas.variantesEnemigoCarbon !== false);
    const usarPerfiles = !!(d.reglas && d.reglas.perfilesRSEnemigoCarbon !== false);
    const rngVar = typeof d.rng === "function" ? d.rng
      : (typeof Math !== "undefined" ? Math.random : function () { return 0; });
    const aplicarVariante = typeof d.aplicarVarianteEnemigoCarbon === "function"
      ? d.aplicarVarianteEnemigoCarbon : null;
    const aplicarPerfil = typeof d.aplicarPerfilRSEnemigoCarbon === "function"
      ? d.aplicarPerfilRSEnemigoCarbon : aplicarPerfilRSEnemigoCarbon;
    const refsOK = Array.isArray(referencias) ? referencias.some(Boolean) : !!referencias;
    const calCache = {};
    for (let i = 0; i < niveles.length; i++) {
      const lvl = niveles[i];
      const pj = crearAmenazaAZ(lvl, i, d);
      if (typeof d.danoMedioEnemigo === "function" && refsOK) {
        if (!calCache[lvl]) calCache[lvl] = calibracionEnemigo(lvl, referencias, d);
        pj.dano = calCache[lvl].dano;
        pj.danoTirada = calCache[lvl].dano;
      } else if (d.dano != null) {
        pj.dano = d.dano;
        pj.danoTirada = d.dano;
      } else {
        pj.dano = pj.danoTabla;
        pj.danoTirada = pj.danoTabla;
      }
      if (i === 0) pj.esLiderMixto = true;
      let variante = "basico";
      if (usarVariantes) {
        variante = Array.isArray(d.variantes) && d.variantes[i]
          ? d.variantes[i]
          : VARIANTES_ENEMIGO_CARBON[Math.floor(rngVar() * VARIANTES_ENEMIGO_CARBON.length)];
      }
      if (aplicarVariante) aplicarVariante(pj, variante, i);
      else pj.variante = variante;
      const u = d.crearUnidad(pj, d.reglas);
      if (usarPerfiles) {
        const perfil = PERFILES_RS_ENEMIGO_CARBON[Math.floor(rngVar() * PERFILES_RS_ENEMIGO_CARBON.length)];
        aplicarPerfil(u, perfil);
      }
      eq.push(u);
    }
    if (eq.length) {
      const contrato = typeof d.aplicarContratoGrupo === "function"
        ? d.aplicarContratoGrupo : aplicarContratoGrupo;
      contrato([], eq, d);
    }
    return eq;
  }

  // Fix 1 extendido (TEC del AZ manda), Fix 13 (RS uniforme) y Fix 3a
  // (aliados reales en el bando PJ). Devuelve la TEC única del combate.
  // deps: { uniformarRSJugadorCarbon }
  function _tieneHookClase(u, hook, fnHook) {
    if (typeof fnHook === "function") return fnHook(u, hook) > 0;
    if (typeof globalThis !== "undefined" && typeof globalThis.hookConocidoDe === "function") {
      return globalThis.hookConocidoDe(u, hook) > 0;
    }
    const cl = u && u.pj && u.pj.clase;
    if (!cl) return false;
    const anima = u.pj.anima != null ? u.pj.anima : 9;
    const lista = (cl.pasivas || []).concat(cl.habilidades || []);
    for (const h of lista) {
      if (!h || !h.sim || !h.sim[hook]) continue;
      if (h.reqAnima != null && anima < h.reqAnima) continue;
      return true;
    }
    return false;
  }

  // Fix 44: MEN-como-TEC solo con `telemetria_avanzada` activa (o buffs MEN).
  // Sin la pieza, el Futurista conserva TEC normal.
  function _tienePiezaMenEnTEC(u, d) {
    if (d && typeof d.tienePiezaMenEnTECCarbon === "function") {
      return !!d.tienePiezaMenEnTECCarbon(u);
    }
    if (u && u.est && u.est.buffs && (u.est.buffs.menEnTEC || u.est.buffs.trance)) return true;
    const cl = u && u.pj && u.pj.clase;
    if (!cl) return false;
    const lista = (cl.pasivas || []).concat(cl.habilidades || []);
    const h = lista.find(x => x && x.id === "telemetria_avanzada");
    if (!h) return false;
    const anima = u.pj.anima != null ? u.pj.anima : 9;
    if (h.reqAnima != null && anima < h.reqAnima) return false;
    const conocidas = u.pj.habilidadesAnima;
    if (Array.isArray(conocidas) && (h.cat || "nativa") !== "nativa"
      && conocidas.indexOf("telemetria_avanzada") < 0) return false;
    const eq = u.est && Array.isArray(u.est.piezasActivas) ? u.est.piezasActivas
      : (u.est && Array.isArray(u.est.piezasEquipadas) ? u.est.piezasEquipadas : null);
    if (eq) return eq.indexOf("telemetria_avanzada") >= 0;
    return true;
  }

  function tecDeAZ(az) {
    const fila = filaAZ(az, AZ20);
    return (fila && fila.des != null) ? fila.des : 4;
  }

  // Canon 0.14: TEC en el Celestial + 1 stat de elección. Se aplica también
  // al contrato de grupo tras fijar la TEC única por AZ.
  function aplicarStatsTECCarbonGrupo(u, exp) {
    if (!u || !u.pj || !u.pj.atrs) return u;
    const a = u.pj.atrs;
    const tec = a.TEC;
    if (tec == null) return u;
    const explicitos = exp || u.pj._atrsExplicitos || {};
    const cel = u.pj.celestial;
    if (cel && a[cel] != null && explicitos[cel] == null) a[cel] = tec;
    let sec = u.pj.statSecundaria;
    if (!sec) {
      if (cel !== "AGI") {
        sec = "AGI";
      } else {
        const id = u.pj.armaId;
        const desarmado = !id || id === "desarmado"
          || !!(u.pj.arma && (u.pj.arma.id === "desarmado" || u.pj.arma.esDesarmado));
        sec = desarmado ? "FUE" : "CON";
      }
    }
    if (sec && a[sec] != null && explicitos[sec] == null) a[sec] = tec;
    return u;
  }

  // Regla vigente (2026-11-26): cada unidad usa la TEC de su AZ correspondiente
  // según AZ20 (PJ → Ánima/nivel; Enemigo → su AZ), sin igualar PJ = Enemigo.
  // Mantiene Fix 13 (RS uniforme) y Fix 3a (aliados reales por bando).
  function aplicarContratoGrupo(eqPJ, eqEN, deps) {
    const d = deps || {};
    const uniformarRS = d.uniformarRSJugadorCarbon || function () {};
    const aplicarStatsTEC = typeof d.aplicarStatsTECCarbon === "function"
      ? d.aplicarStatsTECCarbon
      : aplicarStatsTECCarbonGrupo;
    let tecPJRef = 0;
    for (const u of eqPJ) {
      if (!u.pj.atrs) u.pj.atrs = {};
      const azPJ = u.pj.anima != null
        ? Math.max(1, Math.floor(Number(u.pj.anima) || 0))
        : Math.max(1, Math.floor(Number(u.pj.nivel) || 1));
      const tecPJ = tecDeAZ(azPJ);
      u.pj.atrs.TEC = tecPJ;
      if (_tienePiezaMenEnTEC(u, d)) {
        u.pj.atrs.MEN = tecPJ;
      }
      aplicarStatsTEC(u, u.pj._atrsExplicitos);
      if (!tecPJRef) tecPJRef = tecPJ;
      uniformarRS(u);
      u.est.aliados = Math.max(0, eqPJ.length - 1);
      u.est.aliadosUnidades = eqPJ;
    }
    let tecENRef = 0;
    for (const u of eqEN) {
      if (!u.pj.atrs) u.pj.atrs = {};
      const tecEN = u.pj.az != null ? tecDeAZ(u.pj.az) : (Number(u.pj.atrs.TEC) || tecDeAZ(1));
      u.pj.atrs.TEC = tecEN;
      if (!tecENRef) tecENRef = tecEN;
      u.est.aliados = Math.max(0, eqEN.length - 1);
      u.est.aliadosUnidades = eqEN;
    }
    return tecPJRef || tecENRef;
  }

  // Daño enemigo por TIRADA COMPLETA contra el PJ de referencia (perfil
  // 2:3:4 = 30/45/60). `refs` puede ser una unidad o un array (4v8 promedia).
  // deps: { az20, reglas, danoMedioEnemigo }
  function calibracionEnemigo(nivel, refs, deps) {
    const d = deps || {};
    const fila = filaAZ(nivel, d.az20 || AZ20);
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

  // Ficha Markdown de un PJ de grupo.
  // opciones: { valoresArma(pj), armaCarbonId, conRC, etiquetaReparto }
  function fichaPJ(u, opciones) {
    const o = opciones || {};
    const v = o.valoresArma ? o.valoresArma(u.pj) : { valores: [] };
    const rs = u.d.rsSplit || {};
    const ordenRs = Object.entries(rs).filter(([, x]) => x)
      .map(([k, x]) => `${k} ${x}`).join(", ") || "0 en todos los tipos";
    const blindaje = u.d.blindaje || {};
    const fisico = ["cortante", "perforante", "contundente"]
      .map((t) => `${t} ${blindaje[t] || 0}`).join(" / ");
    const arma = u.pj.armaId === (o.armaCarbonId || "arma_carbon_30_45_60")
      ? ETIQUETA_ARMA
      : u.pj.armaId;
    const filas = [
      "| Campo | Valor |",
      "| --- | --- |",
      `| Clase | ${u.pj.clase ? u.pj.clase.nombre : "—"} (Ánima ${u.pj.anima}) |`,
      `| Arma | ${arma} |`,
      `| Perfil de arma | ${v.valores.join(" / ")} |`,
      `| PS / AG / RC | ${u.d.psMax} / ${u.d.agMax} / ${u.d.rcMax} |`,
    ];
    if (o.conRC === false) {
      filas.push(`| Recuperación AG | ${u.d.recup} |`);
    } else {
      filas.push(`| Recuperación AG / RC por turno | ${u.d.recup} / ${u.d.rcRegen || 0} |`);
    }
    filas.push(`| RS total / ${o.etiquetaReparto || "reparto por tipo"} | ${u.d.rsTotal} / ${ordenRs} |`);
    filas.push(`| Blindaje físico | ${fisico} |`);
    filas.push(`| Atributos | ${Object.entries(u.pj.atrs).map(([k, x]) => `${k} ${x}`).join(" · ")} |`);
    return filas.join("\n");
  }

  // Ficha Markdown de una amenaza AZ.
  // opciones: { etiqueta, dano }
  function fichaAZ(u, opciones) {
    const o = opciones || {};
    return [
      "| Campo | Valor |",
      "| --- | --- |",
      `| Amenaza | ${o.etiqueta || "AZ"} |`,
      `| PS / AG / RC | ${u.d.psMax} / ${u.d.agMax} / ${u.d.rcMax} |`,
      `| RS total | ${u.d.rsTotal} |`,
      `| TEC | ${u.pj.atrs ? u.pj.atrs.TEC : "—"} |`,
      `| Daño por ataque | ${o.dano} contundente |`,
      `| Blindaje | ${u.d.blindaje ? Object.values(u.d.blindaje).reduce((s, x) => s + (x || 0), 0) : 0} |`,
    ].join("\n");
  }

  return {
    ETIQUETA_ARMA,
    VARIANTES_ENEMIGO_CARBON,
    PERFILES_RS_ENEMIGO_CARBON,
    aplicarPerfilRSEnemigoCarbon,
    AZ20,
    AZ_FRACCIONALES,
    AZ_DISCRETOS,
    filaAZ,
    tecDeAZ,
    repartirAZPresupuesto,
    escalarBossParaGrupo,
    calcularAZBoss,
    tablaAmenazas,
    crearEquipoPJ,
    crearAmenazaAZ,
    crearBossAZ,
    crearEquipoAZ,
    crearEquipoMixtoAZ,
    crearEquipoAZPresupuesto,
    crearEquipoBoss,
    aplicarContratoGrupo,
    aplicarStatsTECCarbonGrupo,
    calibracionEnemigo,
    fichaPJ,
    fichaAZ,
  };
});
