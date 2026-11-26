/* systems/sots/ttrpg_adapter.js — adaptador TTRPG real sobre SOTS (Fase 7).
 *
 * Implementa el contrato `ttrpg` de systems/_ttrpg_interface.js:
 *   · tupla universal de 9 campos (nivel · ps · ag · rs · rc · ataque ·
 *     defensa · dano · iniciativa);
 *   · progresión z1-20 derivada del sistema canónico de puntos 0.14
 *     (docs/08_Sistema_Puntos_Canonico.md: extras de PS/AG por nivel);
 *   · creación de PJ por nivel, amenazas nativas AZ1-20 y amenazas
 *     paramétricas;
 *   · simulación 1v1 y de grupo con las mismas reglas Carbono que az/;
 *   · índices de sensibilidad de Sobol por muestreo de baja discrepancia.
 *
 * No modifica systems/_interface.js ni ningún archivo congelado. El motor se
 * inyecta (`opciones.motor`) o se resuelve por `require("../../motor_carbon.js")`;
 * en contextos vm se acepta el propio global con `crearPJCarbon`/`duelo`.
 *
 * UMD: require() / globalThis.SOTS_TTRPG_ADAPTER.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_TTRPG_ADAPTER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function dep(nombre, ruta, global) {
    const g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g[global]) return g[global];
    if (typeof require === "function") {
      try { return require(ruta); } catch (e) { /* siguiente resolución */ }
    }
    throw new Error("ttrpg_adapter.js: falta " + nombre);
  }

  const SOTS = dep("SOTS_SYSTEM_SOTS", "./index.js", "SOTS_SYSTEM_SOTS"),
    IFACE = dep("SOTS_TTRPG_INTERFACE", "../_ttrpg_interface.js", "SOTS_TTRPG_INTERFACE"),
    AMENAZAS_SYS = dep("SOTS_SYS_AMENAZAS", "./datos/amenazas.js", "SOTS_SYS_AMENAZAS");

  const AZ20 = AMENAZAS_SYS.AZ20;
  const TUPLA = IFACE.TUPLA_UNIVERSAL;
  const CLASES = SOTS.clases || {};
  const CLASES_BASE = CLASES.CLASES_BASE || [];
  const PTS_9 = CLASES.PTS_9 || {};
  const CLASES_ORDEN = CLASES.CLASES_ORDEN || CLASES_BASE.map(function (c) { return c.id; });

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function num(v, def) {
    const n = Number(v);
    return Number.isFinite(n) ? n : (def == null ? 0 : def);
  }

  // ── Resolución de dependencias inyectables ─────────────────────────────
  // El runtime histórico consume `CLASES` como binding léxico. En Node el
  // agregador SOTS no lo publica: lo hidratamos una vez con el overlay
  // Carbono (kits + base), sin mutar los catálogos del agregador.
  let clasesGlobalesListas = false;
  function asegurarClasesGlobales() {
    if (clasesGlobalesListas) return;
    const g = typeof globalThis !== "undefined" ? globalThis : null;
    if (!g) return;
    if (Array.isArray(g.CLASES) && g.CLASES.length && g.CLASES[0] && g.CLASES[0].base) {
      clasesGlobalesListas = true;
      return;
    }
    if (!Array.isArray(CLASES_BASE) || !CLASES_BASE.length) return;
    const copia = JSON.parse(JSON.stringify(CLASES_BASE));
    g.CLASES = copia;
    const hab = SOTS.habilidades || {};
    const overlay = hab.instalarOverlayCarbon
      || (hab.carbon_overlay && hab.carbon_overlay.instalarOverlayCarbon);
    const kits = (hab.base_9 && hab.base_9.KITS) || (hab.BASE9 && hab.BASE9.KITS);
    if (typeof overlay === "function" && kits) {
      try { overlay(g, kits, copia); } catch (e) { /* catálogo mínimo */ }
    }
    clasesGlobalesListas = true;
  }

  let motorNodeCache = null;

  // Contexto vm canónico (systems/sots + core + datos/habilidades) con el
  // runtime real. Evita depender de globales léxicos del proceso Node.
  function crearMotorNode() {
    if (motorNodeCache) return motorNodeCache;
    if (typeof require !== "function") return null;
    const vm = require("vm");
    const fs = require("fs");
    const path = require("path");
    const DIR = path.resolve(__dirname, "../..");
    const ctx = { console };
    vm.createContext(ctx);
    const archivos = (SOTS.SOTS_CORE_FILES || []).concat([
      "core/rng.js", "core/dice.js", "core/motor_util.js", "transcripts/sink.js",
      "datos.js", "habilidades_9.js", "habilidades_9_carbon.js", "core/motor_runtime.js",
    ]);
    for (const f of archivos) {
      vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
    }
    motorNodeCache = vm.runInContext("({\n" +
      "  crearPJCarbon, crearUnidad, crearEnemigo, crearEnemigoMixto,\n" +
      "  duelo, semilla, reglasCarbon, tirar, pasivaSimDe, turnoIA, mulberry32,\n" +
      "  igualarTECDueloCarbon, uniformarRSJugadorCarbon, valoresArma,\n" +
      "  danoMedioEnemigo, armaDePJ, crearEstado\n" +
      "})", ctx);
    return motorNodeCache;
  }

  function resolverMotor(motor) {
    if (motor) return motor;
    const g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && typeof g.crearPJCarbon === "function" && typeof g.duelo === "function") return g;
    if (typeof require === "function") {
      try {
        const m = crearMotorNode();
        if (m) return m;
      } catch (e) { /* cae a la fachada */ }
      try { return require("../../motor_carbon.js"); } catch (e) { /* sin motor */ }
    }
    asegurarClasesGlobales();
    throw new Error("ttrpg_adapter.js: motor ausente (pasa opciones.motor o carga motor_carbon.js)");
  }

  function resolverGrupoBatalla(mod) {
    if (mod) return mod;
    const g = typeof globalThis !== "undefined" ? globalThis : null;
    if (g && g.SOTS_GRUPO_BATALLA) return g.SOTS_GRUPO_BATALLA;
    if (typeof require === "function") {
      try { return require("../../grupo/batallaGrupo.js"); } catch (e) { /* sin grupo */ }
    }
    throw new Error("ttrpg_adapter.js: falta grupo/batallaGrupo.js");
  }

  function reglasDe(motor, reglas) {
    if (reglas && reglas.maxCiclosAuto != null) return reglas;
    try { return motor.reglasCarbon(reglas || undefined); } catch (e) { return reglas || {}; }
  }

  function esUnidad(x) {
    return !!(x && typeof x === "object" && x.est && x.d && x.pj);
  }

  // ── Clases y progresión canónica z1-20 ─────────────────────────────────
  function claseDe(x) {
    if (x && typeof x === "object") return x;
    const id = String(x == null ? "cazador" : x);
    return CLASES_BASE.find(function (c) { return c.id === id; })
      || CLASES_BASE.find(function (c) { return c.id === "cazador"; })
      || { id: id, nombre: id, pts: PTS_9[id] || { ps: 1, rs: 1, ag: 1, rc: 1 } };
  }

  // Implementación local de docs/08 §1-§3, usada sólo si el agregador de
  // clases no expone statsRefBase (p. ej. un SOTS mínimo inyectado).
  function statsCanonicos(pts) {
    const p = pts || {};
    if (typeof CLASES.statsRefBase === "function") {
      return CLASES.statsRefBase(num(p.ps, 1), num(p.rs, 1), num(p.ag, 1), num(p.rc, 1));
    }
    const psPt = num(p.ps, 1), rsPt = num(p.rs, 1), agPt = num(p.ag, 1), rcPt = num(p.rc, 1);
    return {
      ps: Math.floor(50 + 50 * psPt),
      rs: Math.floor(30 * rsPt),
      ag: Math.floor(90 + 10 * agPt),
      rcMax: rcPt <= 2 ? 6 : rcPt <= 4 ? 9 : 12,
      rcAnima10: rcPt <= 2 ? 9 : rcPt <= 4 ? 15 : 21,
      rcPasivo: Math.floor(rcPt / 2),
      extraPs: 2 * psPt + 2,
      extraAg: agPt + 2,
    };
  }

  function danoBasicoDe(clase, reglas, override) {
    if (override != null) return Math.max(0, num(override));
    const arma = (SOTS.datos && SOTS.datos.ARMA_CARBON) || null;
    const unidades = arma && Array.isArray(arma.unidades) ? arma.unidades : [3, 3, 3];
    const valBasico = num(reglas && reglas.valBasico, 10);
    return Math.round(num(unidades[0], 3) * valBasico);
  }

  // Tabla z1-20 de una clase. Nivel 1 = stat block canónico/override; cada
  // nivel adicional suma Extra-PS y Extra-AG (docs/08 §3). RS y RC no escalan.
  function progresion(claseRef, opciones) {
    const o = opciones || {};
    const clase = claseDe(claseRef != null ? claseRef : o.clase);
    const pts = clase.pts || PTS_9[clase.id] || { ps: 1, rs: 1, ag: 1, rc: 1 };
    const canon = statsCanonicos(pts);
    const base = clase.base || null;
    const ps1 = base && base.ps != null ? num(base.ps) : canon.ps;
    const rs1 = base && base.rs != null ? num(base.rs) : canon.rs;
    const ag1 = base && base.ag != null ? num(base.ag) : canon.ag;
    const rc1 = base && base.rc != null ? num(base.rc) : canon.rcMax;
    const porNivel = clase.porNivel || {};
    const extraPs = porNivel.ps != null ? num(porNivel.ps) : canon.extraPs;
    const extraAg = porNivel.ag != null ? num(porNivel.ag) : canon.extraAg;
    const tec = o.tec != null ? num(o.tec, 3) : 3;
    const ini = o.vol != null ? num(o.vol, 3) : 3;
    const dano = danoBasicoDe(clase, o.reglas, o.dano);
    const filas = [];
    for (let nivel = 1; nivel <= 20; nivel++) {
      const ps = Math.round(ps1 + extraPs * (nivel - 1));
      const ag = Math.round(ag1 + extraAg * (nivel - 1));
      const tupla = IFACE.crearTupla([
        nivel, ps, ag, rs1, rc1, tec, tec, dano, ini,
      ]);
      filas.push(Object.freeze({
        nivel: nivel,
        clase: clase.id,
        nombre: clase.nombre || clase.id,
        ps: ps,
        ag: ag,
        rs: rs1,
        rc: rc1,
        extraPs: extraPs,
        extraAg: extraAg,
        override: !!base,
        tupla: tupla,
        stats: IFACE.tuplaAObjeto(tupla),
      }));
    }
    return Object.freeze(filas);
  }

  function filaProgresion(claseRef, nivel, opciones) {
    const tabla = progresion(claseRef, opciones);
    const n = IFACE.normalizarNivel(nivel, 1);
    return tabla[n - 1];
  }

  // ── Tupla universal desde una unidad del motor ─────────────────────────
  function danoBasicoDeUnidad(u) {
    if (!u) return 0;
    if (u.ttrpg && u.ttrpg.dano != null) return num(u.ttrpg.dano);
    if (u.pj && u.pj.enemigo) {
      const total = num(u.pj.dano != null ? u.pj.dano : u.pj.danoTabla);
      return Math.round(total * 2 / 9);
    }
    if (u.pj && u.pj.dano != null) return num(u.pj.dano);
    return 0;
  }

  function tuplaDeUnidad(u) {
    if (!u) return IFACE.crearTupla([1, 0, 0, 0, 0, 0, 0, 0, 0]);
    const pj = u.pj || {};
    const d = u.d || {};
    const atrs = pj.atrs || {};
    const nivel = (u.ttrpg && u.ttrpg.nivel) || pj.nivel || 1;
    return IFACE.crearTupla([
      nivel,
      d.psMax != null ? d.psMax : num(pj.ps),
      d.agMax != null ? d.agMax : num(pj.ag),
      d.rsTotal != null ? d.rsTotal : num(pj.rsTotal),
      d.rcMax != null ? d.rcMax : num(pj.rcTurno) * 3,
      atrs.TEC != null ? atrs.TEC : num(pj.tec),
      atrs.TEC != null ? atrs.TEC : num(pj.tec),
      danoBasicoDeUnidad(u),
      atrs.VOL != null ? atrs.VOL : num(pj.tec),
    ]);
  }

  function anotarUnidad(u, meta) {
    if (!u) return u;
    // La meta debe existir antes de calcular la tupla: `dano` se lee de ella.
    u.ttrpg = Object.assign({}, meta || {});
    const t = tuplaDeUnidad(u);
    u.ttrpg = Object.freeze(Object.assign({}, u.ttrpg, {
      nivel: t[IFACE.INDICE_TUPLA.nivel],
      tupla: t,
      stats: IFACE.tuplaAObjeto(t),
    }));
    return u;
  }

  // ── Creación de PJ por nivel ───────────────────────────────────────────
  function crearPJNivel(nivel, opciones) {
    let o = opciones || {};
    let nRaw = nivel;
    // Formas admitidas: (nivel, opts) · ({clase,nivel}) · (clase, nivel).
    if (typeof nivel === "string" && (typeof opciones === "number"
      || (opciones && typeof opciones === "object"))) {
      o = typeof opciones === "number"
        ? { clase: nivel, nivel: opciones }
        : Object.assign({}, opciones, { clase: nivel });
      nRaw = o.nivel;
    } else if (typeof opciones === "string") {
      o = { clase: opciones };
    }
    if (nivel && typeof nivel === "object") {
      o = Object.assign({}, nivel, opciones || {});
      nRaw = o.nivel;
    }
    const n = IFACE.normalizarNivel(nRaw != null ? nRaw : o.nivel, 1);
    const clase = claseDe(o.clase || o.claseId || "cazador");
    const motor = resolverMotor(o.motor);
    const reglas = reglasDe(motor, o.reglas);
    if (typeof motor.crearPJCarbon !== "function") {
      throw new Error("ttrpg_adapter.js: motor sin crearPJCarbon");
    }
    const fila = filaProgresion(clase, n, {
      reglas: reglas, dano: o.dano, tec: o.tec, vol: o.vol,
    });
    const cfg = {
      clase: clase.id,
      anima: o.anima != null ? o.anima : 0,
      nivel: n,
      nombre: o.nombre || (clase.id + "@z" + n),
      atrs: o.atrs,
      armaId: o.armaId,
      armaduraId: o.armaduraId,
      escudoId: o.escudoId,
      especialidades: o.especialidades,
      vuelo: o.vuelo,
      tamano: o.tamano || o.tamaño,
      habilidadesAnima: o.habilidadesAnima,
    };
    const u = motor.crearPJCarbon(cfg, reglas);
    u.pj.nivel = n;
    u.d.psMax = fila.ps;
    u.d.agMax = fila.ag;
    u.d.recup = Math.max(1, Math.round(fila.ag * num(reglas.recuperacionPct, 10) / 100));
    u.est.ps = fila.ps;
    u.est.ag = fila.ag;
    if (u.d.rcMax != null) u.est.rc = Math.min(num(u.est.rc), u.d.rcMax);
    return anotarUnidad(u, {
      tipo: "pj", nivel: n, clase: clase.id, dano: fila.stats.dano,
    });
  }

  // ── Amenazas nativas AZ1-20 (tabla canónica, sin mutar AMENAZAS) ───────
  function crearAmenazaNativa(nivel, opciones) {
    let o = opciones || {};
    let nRaw = nivel;
    if (nivel && typeof nivel === "object") {
      o = Object.assign({}, nivel, opciones || {});
      nRaw = o.nivel != null ? o.nivel : o.az;
    }
    const n = IFACE.normalizarNivel(nRaw != null ? nRaw : (o.az != null ? o.az : 1), 1);
    const fila = AZ20[n - 1];
    const motor = resolverMotor(o.motor);
    const reglas = reglasDe(motor, o.reglas);
    const cfg = {
      nombre: o.nombre || ("AZ" + n),
      az: n,
      ps: o.ps != null ? o.ps : fila.ps,
      ag: o.ag != null ? o.ag : fila.ag,
      rs: o.rs != null ? o.rs : fila.rs,
      dano: o.dano != null ? o.dano : fila.dano,
      tec: o.tec != null ? o.tec : fila.des,
      rcTurno: o.rcTurno != null ? o.rcTurno : fila.rc,
      blindaje: o.blindaje != null ? o.blindaje : null,
      tipoDano: o.tipoDano || "contundente",
    };
    let pj;
    if (typeof motor.crearEnemigo === "function") pj = motor.crearEnemigo(cfg);
    else pj = motor.crearEnemigoMixto({
      psAZ: n, agAZ: n, rsAZ: n, danoAZ: n, tecAZ: n,
      rcTurno: cfg.rcTurno, nombre: cfg.nombre,
    });
    pj.danoTabla = fila.dano;
    pj.at = fila.at;
    pj.tipoDano = cfg.tipoDano;
    pj.blindaje = cfg.blindaje;
    if (pj.atrs) {
      pj.atrs.VOL = o.iniciativa != null ? num(o.iniciativa) : num(fila.des);
    }
    const u = motor.crearUnidad(pj, reglas);
    return anotarUnidad(u, {
      tipo: "amenaza_nativa", nivel: n, az: n,
      dano: Math.round(cfg.dano * 2 / 9),
    });
  }

  // ── Amenaza paramétrica (tupla universal) ──────────────────────────────
  function statsParametricos(cfg) {
    const c = Array.isArray(cfg) ? cfg
      : (cfg && typeof cfg === "object" ? cfg : { nivel: cfg });
    const nivel = IFACE.normalizarNivel(c.nivel != null ? c.nivel : c.az, 1);
    const fila = AZ20[nivel - 1];
    const base = {
      nivel: nivel,
      ps: c.ps != null ? c.ps : fila.ps,
      ag: c.ag != null ? c.ag : fila.ag,
      rs: c.rs != null ? c.rs : fila.rs,
      rc: c.rc != null ? c.rc : fila.rc,
      ataque: c.ataque != null ? c.ataque : fila.des,
      defensa: c.defensa != null ? c.defensa : fila.des,
      dano: c.dano != null ? c.dano : Math.round(fila.dano * 2 / 9),
      iniciativa: c.iniciativa != null ? c.iniciativa : fila.des,
    };
    if (Array.isArray(c) || (c && c.length === TUPLA.length)) {
      const t = IFACE.crearTupla(c);
      return IFACE.tuplaAObjeto(t);
    }
    // Si llega una tupla nombrada completa, respétala tal cual.
    if (c.tupla) {
      const t = IFACE.crearTupla(c.tupla);
      return IFACE.tuplaAObjeto(t);
    }
    return IFACE.tuplaAObjeto(IFACE.crearTupla(base));
  }

  function Parametrica(cfg) {
    const stats = statsParametricos(cfg);
    const c = cfg || {};
    const tupla = IFACE.crearTupla([
      stats.nivel, stats.ps, stats.ag, stats.rs, stats.rc,
      stats.ataque, stats.defensa, stats.dano, stats.iniciativa,
    ]);
    const nombre = c.nombre || ("Parametrica@z" + stats.nivel);
    const extra = {
      blindaje: c.blindaje != null ? c.blindaje : null,
      tipoDano: c.tipoDano || "contundente",
    };
    const api = {
      sistema: "sots",
      tipo: "parametrica",
      esParametrica: true,
      version: 1,
      nivel: stats.nivel,
      nombre: nombre,
      tupla: tupla,
      stats: IFACE.tuplaAObjeto(tupla),
      blindaje: extra.blindaje,
      tipoDano: extra.tipoDano,
      conNivel: function (n) {
        return Parametrica(Object.assign({}, stats, { nivel: IFACE.normalizarNivel(n, stats.nivel), nombre: nombre }));
      },
      conTupla: function (t) {
        return Parametrica(Object.assign({}, c, { tupla: t, nombre: nombre }));
      },
      aEnemigo: function (opciones) {
        const o = opciones || {};
        // `dano` de la tupla es BAS; `crearEnemigo` espera el total 2:3:4.
        const danoTotal = Math.max(0, Math.round(stats.dano * 9 / 2));
        return {
          nombre: o.nombre || nombre,
          enemigo: true,
          az: stats.nivel,
          ps: stats.ps,
          ag: stats.ag,
          rs: stats.rs,
          rcTurno: stats.rc,
          dano: danoTotal,
          tec: stats.ataque,
          blindaje: o.blindaje != null ? o.blindaje : extra.blindaje,
          tipoDano: o.tipoDano || extra.tipoDano,
        };
      },
      crearUnidad: function (opciones) {
        const o = opciones || {};
        const motor = resolverMotor(o.motor);
        const reglas = reglasDe(motor, o.reglas);
        const pj = motor.crearEnemigo(api.aEnemigo(o));
        pj.danoTabla = Math.round(stats.dano * 9 / 2);
        if (pj.atrs) pj.atrs.VOL = stats.iniciativa;
        const u = motor.crearUnidad(pj, reglas);
        return anotarUnidad(u, {
          tipo: "parametrica", nivel: stats.nivel, az: stats.nivel, dano: stats.dano,
        });
      },
    };
    return Object.freeze(api);
  }

  function crearParametrica(cfg) { return Parametrica(cfg); }

  // ── Resolución de combatientes ─────────────────────────────────────────
  function resolverCombatiente(x, opciones) {
    const o = opciones || {};
    if (esUnidad(x)) return x;
    if (x && x.esParametrica && typeof x.crearUnidad === "function") {
      return x.crearUnidad(o);
    }
    if (Array.isArray(x)) return Parametrica(x).crearUnidad(o);
    if (typeof x === "string") {
      return crearPJNivel(o.nivel || 1, Object.assign({}, o, { clase: x }));
    }
    if (x && typeof x === "object") {
      if (x.clase || x.claseId) {
        return crearPJNivel(x.nivel != null ? x.nivel : (o.nivel || 1),
          Object.assign({}, o, x));
      }
      if (x.enemigo && !x.tupla) {
        const motor = resolverMotor(o.motor);
        const reglas = reglasDe(motor, o.reglas);
        const u = motor.crearUnidad(motor.crearEnemigo(x), reglas);
        return anotarUnidad(u, { tipo: "enemigo", dano: danoBasicoDeUnidad(u) });
      }
      if (x.az != null || x.nivel != null) {
        return crearAmenazaNativa(x.az != null ? x.az : x.nivel,
          Object.assign({}, o, x));
      }
    }
    throw new Error("ttrpg_adapter.js: combatiente no reconocido");
  }

  // ── Duelo 1v1 ──────────────────────────────────────────────────────────
  function semillaDe(o) {
    const s = o.semilla != null ? o.semilla : (o.seed != null ? o.seed : 1);
    return Math.floor(num(s, 1));
  }

  function aplicarContratoDuelo(motor, uA, uB) {
    if (typeof motor.igualarTECDueloCarbon === "function") motor.igualarTECDueloCarbon(uA, uB);
    if (typeof motor.uniformarRSJugadorCarbon === "function") {
      motor.uniformarRSJugadorCarbon(uA);
      motor.uniformarRSJugadorCarbon(uB);
    }
    uA.est.aliados = 0;
    uB.est.aliados = 0;
  }

  function simularDuelo(a, b, opciones) {
    let o = opciones || {};
    if (a && typeof a === "object" && b == null
      && (a.a || a.combatienteA || a.equipoA || a.duelo)) {
      o = a;
      a = o.a != null ? o.a : (o.combatienteA != null ? o.combatienteA : o.duelo && o.duelo.a);
      b = o.b != null ? o.b : (o.combatienteB != null ? o.combatienteB : o.duelo && o.duelo.b);
    }
    if (a == null || b == null) throw new Error("simularDuelo: faltan combatientes a/b");
    const motor = resolverMotor(o.motor);
    const reglas = reglasDe(motor, o.reglas);
    const n = Math.max(1, Math.floor(num(o.n != null ? o.n : o.partidas, 1)));
    const semilla = semillaDe(o);
    const sonUnidades = esUnidad(a) || esUnidad(b);
    if (sonUnidades && n > 1 && typeof o.clonar !== "function") {
      throw new Error("simularDuelo: n>1 con unidades exige opciones.clonar");
    }
    const acc = {
      n: n, victoriasA: 0, victoriasB: 0, empates: 0, limite: 0,
      ciclos: 0, danoA: 0, danoB: 0, habilidadesA: 0, resultados: [],
    };
    for (let i = 0; i < n; i++) {
      const uA = esUnidad(a) ? (i === 0 ? a : o.clonar(a)) : resolverCombatiente(a, o);
      const uB = esUnidad(b) ? (i === 0 ? b : o.clonar(b)) : resolverCombatiente(b, o);
      motor.semilla(semilla + i);
      aplicarContratoDuelo(motor, uA, uB);
      const res = motor.duelo(uA, uB, reglas);
      const ganoA = res.ganador === uA;
      const ganoB = res.ganador === uB;
      if (ganoA) acc.victoriasA++;
      else if (ganoB) acc.victoriasB++;
      else acc.empates++;
      if (res.limite) acc.limite++;
      acc.ciclos += num(res.ciclo);
      acc.danoA += num(uA.est.stats && uA.est.stats.danoInfligido);
      acc.danoB += num(uB.est.stats && uB.est.stats.danoInfligido);
      acc.habilidadesA += num(uA.est.stats && uA.est.stats.habilidadesUsadas);
      acc.resultados.push({
        i: i, semilla: semilla + i,
        ganador: ganoA ? "A" : ganoB ? "B" : "empate",
        limite: !!res.limite, ciclo: res.ciclo,
      });
    }
    const out = {
      n: acc.n,
      victoriasA: acc.victoriasA,
      victoriasB: acc.victoriasB,
      empates: acc.empates,
      limite: acc.limite,
      winrateA: acc.victoriasA / acc.n,
      winrateB: acc.victoriasB / acc.n,
      winrate: acc.victoriasA / acc.n,
      empateRate: acc.empates / acc.n,
      ciclosMedio: acc.ciclos / acc.n,
      danoInfligidoMedioA: acc.danoA / acc.n,
      danoInfligidoMedioB: acc.danoB / acc.n,
      habilidadesMedioA: acc.habilidadesA / acc.n,
      resultados: acc.resultados,
      reglas: reglas,
    };
    // Compatibilidad con un duelo único: además del agregado, expone el
    // resultado individual cuando n === 1.
    if (acc.n === 1) {
      const r0 = acc.resultados[0];
      out.ganador = r0.ganador;
      out.ciclo = r0.ciclo;
      out.empate = r0.ganador === "empate";
      out.hitLimit = r0.limite;
    }
    return out;
  }

  // ── Grupo ──────────────────────────────────────────────────────────────
  function construirEquipo(x, opciones) {
    const o = opciones || {};
    if (x == null) return [];
    if (Array.isArray(x)) return x.map(function (e) { return resolverCombatiente(e, o); });
    if (x.equipo) return construirEquipo(x.equipo, o);
    if (x.enemigos) return construirEquipo(x.enemigos, o);
    if (x.az != null && x.n == null && x.nivel == null) {
      return [resolverCombatiente(x, o)];
    }
    const n = Math.max(1, Math.floor(num(x.n != null ? x.n : x.cantidad, 1)));
    const eq = [];
    if (x.az != null) {
      for (let i = 0; i < n; i++) {
        eq.push(crearAmenazaNativa(x.az, Object.assign({}, o, x, { nombre: (x.nombre || "AZ" + x.az) + "." + (i + 1) })));
      }
    } else {
      const nivel = x.nivel != null ? x.nivel : (o.nivel || 1);
      for (let i = 0; i < n; i++) {
        eq.push(crearPJNivel(nivel, Object.assign({}, o, x, {
          nombre: (x.nombre || ((x.clase || "pj") + "@z" + nivel)) + "." + (i + 1),
        })));
      }
    }
    return eq;
  }

  function aplicarContratoGrupo(motor, eqA, eqB) {
    const todos = eqA.concat(eqB);
    todos.forEach(function (u) {
      if (typeof motor.aplicarTECAZCarbon === "function") {
        motor.aplicarTECAZCarbon(u);
      } else if (u.pj && u.pj.atrs) {
        const az = u.pj.enemigo ? num(u.pj.az, 1) : Math.max(1, num(u.pj.anima != null ? u.pj.anima : u.pj.nivel, 1));
        const lvl = Math.max(1, Math.min(20, Math.round(az)));
        u.pj.atrs.TEC = (AZ20 && AZ20[lvl - 1] && AZ20[lvl - 1].des != null) ? AZ20[lvl - 1].des : Math.min(9, 4 + Math.floor((lvl - 1) / 3));
      }
      if (typeof motor.uniformarRSJugadorCarbon === "function") motor.uniformarRSJugadorCarbon(u);
    });
    eqA.forEach(function (u) { u.est.aliados = Math.max(0, eqA.length - 1); });
    eqB.forEach(function (u) { u.est.aliados = Math.max(0, eqB.length - 1); });
    return (eqA[0] && eqA[0].pj && eqA[0].pj.atrs && eqA[0].pj.atrs.TEC) || 0;
  }

  function simularGrupo(opciones) {
    const o = opciones || {};
    if (o.a == null || o.b == null) throw new Error("simularGrupo: faltan equipos a/b");
    const motor = resolverMotor(o.motor);
    const grupo = resolverGrupoBatalla(o.grupo);
    const reglas = reglasDe(motor, o.reglas);
    const n = Math.max(1, Math.floor(num(o.n != null ? o.n : o.partidas, 1)));
    const semilla = semillaDe(o);
    const acc = {
      n: n, victoriasA: 0, victoriasB: 0, empates: 0, limite: 0,
      ciclos: 0, danoA: 0, danoB: 0, habilidades: 0,
      pjVivos: 0, enVivos: 0, resultados: [],
    };
    for (let i = 0; i < n; i++) {
      const eqA = construirEquipo(o.a, o);
      const eqB = construirEquipo(o.b, o);
      if (!eqA.length || !eqB.length) throw new Error("simularGrupo: equipo vacío");
      const seed = semilla + i;
      motor.semilla(seed);
      const tec = aplicarContratoGrupo(motor, eqA, eqB);
      const rngTie = typeof motor.mulberry32 === "function"
        ? motor.mulberry32((seed ^ 0x9e3779b9) | 0)
        : function () { return 0.5; };
      const res = grupo.batallaGrupo(eqA, eqB, {
        reglas: reglas,
        tec: tec,
        turnoIA: motor.turnoIA,
        iniciativa: {
          tirar: motor.tirar,
          pasivaSimDe: motor.pasivaSimDe,
          rng: rngTie,
          reglas: reglas,
        },
        truncarLog: 0,
      });
      acc.victoriasA += num(res.victoria);
      acc.victoriasB += num(res.derrota);
      acc.empates += num(res.tablas);
      if (res.limite) acc.limite++;
      acc.ciclos += num(res.ciclo);
      acc.danoA += num(res.danoInfligido);
      acc.danoB += num(res.danoRecibido);
      acc.habilidades += num(res.habilidades);
      acc.pjVivos += num(res.pjVivos);
      acc.enVivos += num(res.enVivos);
      acc.resultados.push({
        i: i, semilla: seed,
        ganador: res.ganador || (res.empate ? "empate" : null),
        limite: !!res.limite, ciclo: res.ciclo,
      });
    }
    const out = {
      n: acc.n,
      victoriasA: acc.victoriasA,
      victoriasB: acc.victoriasB,
      empates: acc.empates,
      limite: acc.limite,
      winrateA: acc.victoriasA / acc.n,
      winrateB: acc.victoriasB / acc.n,
      winrate: acc.victoriasA / acc.n,
      empateRate: acc.empates / acc.n,
      ciclosMedio: acc.ciclos / acc.n,
      danoInfligidoMedioA: acc.danoA / acc.n,
      danoRecibidoMedioA: acc.danoB / acc.n,
      habilidadesMedio: acc.habilidades / acc.n,
      pjVivosMedio: acc.pjVivos / acc.n,
      enVivosMedio: acc.enVivos / acc.n,
      resultados: acc.resultados,
    };
    if (acc.n === 1) {
      const r0 = acc.resultados[0];
      out.ganador = r0.ganador;
      out.ciclo = r0.ciclo;
      out.empate = r0.ganador === "empate";
      out.hitLimit = r0.limite;
    }
    return out;
  }

  // ── Sensibilidad de Sobol ──────────────────────────────────────────────
  const PRIMOS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];

  function halton(indice, base) {
    let i = Math.max(1, Math.floor(indice));
    let f = 1;
    let r = 0;
    while (i > 0) {
      f /= base;
      r += f * (i % base);
      i = Math.floor(i / base);
    }
    return r;
  }

  function factoresNormalizados(factores) {
    return (factores || []).map(function (f, i) {
      if (typeof f === "string") return { nombre: f, min: 0, max: 1, entero: false, indice: i };
      const o = f || {};
      return {
        nombre: o.nombre || o.name || ("x" + (i + 1)),
        min: o.min != null ? num(o.min) : 0,
        max: o.max != null ? num(o.max) : 1,
        entero: !!o.entero,
        indice: i,
      };
    });
  }

  function muestraFactores(factores, fila, semilla, saltar) {
    const obj = {};
    const arr = [];
    const base = Math.max(0, Math.floor(num(semilla, 0))) + Math.max(0, Math.floor(num(saltar, 0)));
    factores.forEach(function (f, j) {
      let u = halton(fila + base + 1, PRIMOS[j % PRIMOS.length]);
      // Desplazamiento determinista por factor para evitar columnas idénticas
      // cuando d > número de primos.
      if (j >= PRIMOS.length) u = (u + j * 0.61803398875) % 1;
      let v = f.min + u * (f.max - f.min);
      if (f.entero) v = Math.round(v);
      obj[f.nombre] = v;
      arr.push(v);
    });
    return { obj: obj, arr: arr };
  }

  function evaluarNumero(evaluar, obj, arr) {
    const v = evaluar(obj, arr);
    return num(v, 0);
  }

  function rngLocal(semilla) {
    let a = semilla | 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function permutacion(n, semilla) {
    const out = new Array(n);
    for (let i = 0; i < n; i++) out[i] = i;
    const rnd = rngLocal(semilla);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  function factoresSobol(opciones) {
    const o = opciones || {};
    if (typeof o.evaluar !== "function") {
      throw new Error("factoresSobol: falta opciones.evaluar");
    }
    const factores = factoresNormalizados(o.factores);
    const d = factores.length;
    const n = Math.max(2, Math.floor(num(o.n, 1024)));
    const semilla = num(o.semilla, 42);
    const outPrimero = {};
    const outTotal = {};
    if (!d) return { primero: outPrimero, total: outTotal, n: n, dimensiones: 0, media: 0, varianza: 0, muestreo: "halton" };

    const yA = new Array(n);
    const yB = new Array(n);
    const aFilas = new Array(n);
    const bFilas = new Array(n);
    for (let i = 0; i < n; i++) aFilas[i] = muestraFactores(factores, i, semilla, 0);

    // B usa las MISMAS marginales de baja discrepancia que A, pero con una
    // permutación independiente por dimensión. Dos trozos distintos de Halton
    // están anticorrelacionados (A/B negativos); permutar rompe esa estructura
    // sin perder la cobertura estratificada de cada columna.
    const perms = factores.map(function (_, j) {
      return permutacion(n, semilla + 7919 * (j + 1) + 104729);
    });
    for (let i = 0; i < n; i++) {
      const obj = {};
      const arr = new Array(d);
      for (let j = 0; j < d; j++) {
        const fila = aFilas[perms[j][i]];
        obj[factores[j].nombre] = fila.obj[factores[j].nombre];
        arr[j] = fila.arr[j];
      }
      bFilas[i] = { obj: obj, arr: arr };
      yA[i] = evaluarNumero(o.evaluar, aFilas[i].obj, aFilas[i].arr);
      yB[i] = evaluarNumero(o.evaluar, obj, arr);
    }
    let fA = 0, fB = 0, yA2 = 0, yB2 = 0;
    for (let i = 0; i < n; i++) {
      fA += yA[i]; fB += yB[i];
      yA2 += yA[i] * yA[i];
      yB2 += yB[i] * yB[i];
    }
    fA /= n; fB /= n;
    yA2 /= n; yB2 /= n;
    const varianza = Math.max(0, (yA2 + yB2) / 2 - ((fA + fB) / 2) * ((fA + fB) / 2));
    if (varianza <= 1e-15) {
      factores.forEach(function (f) { outPrimero[f.nombre] = 0; outTotal[f.nombre] = 0; });
      return {
        primero: outPrimero, total: outTotal, n: n, dimensiones: d,
        media: (fA + fB) / 2, varianza: 0, muestreo: "halton",
      };
    }

    for (let j = 0; j < d; j++) {
      let cruceB = 0;
      let cruceA = 0;
      for (let i = 0; i < n; i++) {
        const ab = {
          obj: Object.assign({}, aFilas[i].obj),
          arr: aFilas[i].arr.slice(),
        };
        ab.obj[factores[j].nombre] = bFilas[i].obj[factores[j].nombre];
        ab.arr[j] = bFilas[i].arr[j];
        const yAB = evaluarNumero(o.evaluar, ab.obj, ab.arr);
        cruceB += yB[i] * yAB;
        cruceA += yA[i] * yAB;
      }
      cruceB /= n;
      cruceA /= n;
      outPrimero[factores[j].nombre] = (cruceB - fA * fB) / varianza;
      outTotal[factores[j].nombre] = 1 - (cruceA - fA * fA) / varianza;
    }

    let sumaPrimero = 0;
    let sumaTotal = 0;
    factores.forEach(function (f) {
      sumaPrimero += outPrimero[f.nombre];
      sumaTotal += outTotal[f.nombre];
    });
    return {
      primero: outPrimero,
      total: outTotal,
      sumaPrimero: sumaPrimero,
      sumaTotal: sumaTotal,
      n: n,
      dimensiones: d,
      media: (fA + fB) / 2,
      varianza: varianza,
      muestreo: "halton",
      semilla: semilla,
    };
  }

  // ── API ────────────────────────────────────────────────────────────────
  const api = {
    sistema: "sots",
    version: 1,
    esStub: false,
    fuente: "systems/sots/ttrpg_adapter.js",
    modulo: SOTS,
    // Passthrough del sistema canónico: el adaptador TTRPG también cumple
    // el contrato `sots` de systems/_interface.js sin copiar datos.
    datos: SOTS.datos,
    clases: SOTS.clases,
    habilidades: SOTS.habilidades,
    SOTS_FILES: SOTS.SOTS_FILES,
    crearContextoStandalone: SOTS.crearContextoStandalone,
    TUPLA_UNIVERSAL: TUPLA,
    AZ20: AZ20,
    CLASES_ORDEN: CLASES_ORDEN,
    progresion: progresion,
    crearPJNivel: crearPJNivel,
    crearAmenazaNativa: crearAmenazaNativa,
    Parametrica: Parametrica,
    crearParametrica: crearParametrica,
    resolverCombatiente: resolverCombatiente,
    tuplaDeUnidad: tuplaDeUnidad,
    simularDuelo: simularDuelo,
    simularGrupo: simularGrupo,
    factoresSobol: factoresSobol,
    tiene: function (clave) { return api[clave] != null; },
  };

  return Object.freeze(api);
});
