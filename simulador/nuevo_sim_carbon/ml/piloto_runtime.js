/* ml/piloto_runtime.js — Motor de inferencia ML por clase en JS puro (sin Python).
 *
 * Carga micro-modelos MLP entrenados vía PPO (`ml/pesos/<clase>.json`, ~45 KB c/u)
 * y toma decisiones deterministas (argmax sobre acciones legales) para:
 *   - Turno de combate (ataques normales, habilidades activas, buffs, AA AS/AP, pasar)
 *   - Defensa reactiva (sin defensa / esquivar / desviar / bloquear)
 *   - Contraataque tras desvío o bloqueo exitoso
 *
 * También expone `extractObs`, `getCatalog`, `legalMaskTurno`, `legalMaskDefensa`,
 * `legalMaskContra` y `stepTurno` para que `ml/rl_worker.js` entrene exactamente
 * sobre el mismo espacio de estado y acción (cero train/serve skew).
 */
"use strict";

(function (root) {
  // Wave 7: 84 = 72 históricos (cero shift en 0..71) + 12 features tácticos.
  const OBS_DIM = 84;
  // Wave 3: catálogo completo de clases jugables SOTS 0.14 (10 base + 5 nuevas).
  const CLASES_TODAS = [
    "cazador", "destructor", "guardian", "cronomante", "futurista",
    "chaman", "segador", "aberrante", "velocista", "tormenta",
    "fenix", "arquitecto", "tejedor", "multiple", "psionico",
  ];
  // Habilidades puramente reactivas / de disparo: nunca son acción de turno.
  const HABS_SOLO_REACCION = new Set([
    "resurgir_de_la_ceniza", "sacrificio", "retribucion", "gaslight_bueno",
    "muneco_de_trapo", "rechazo_enredado", "interferencia_neural",
  ]);
  const FIXED_ACTIONS = [
    "PASS",        // 0: fin turno / no defender / no contraatacar
    "ATK_NORMAL",  // 1: ataque normal (AP o AS)
    "BUY_AA_AS",   // 2: acción adicional AS (-20 AG)
    "BUY_AA_AP",   // 3: acción adicional AP (-60 AG)
    "DEF_ESQ",     // 4: esquivar (o contraatacar en prompt contra)
    "DEF_DESV",    // 5: desviar / rebatir / resistir
    "DEF_BLOQ",    // 6: bloquear
  ];
  const FIXED_COUNT = FIXED_ACTIONS.length; // 7
  // Acción zonal (SOTS 0.14). Se añade AL FINAL del catálogo para no desplazar
  // los índices históricos de las habilidades. Los pesos antiguos sin esta
  // acción reciben una fila extra a cero al cargarse (ver `cargarModelo`).
  const ZONAL_ACTION = "ATK_ZONAL";
  // Acciones cola SOTS 0.14: sintonización explícita del Especialista. Se
  // añaden al final del catálogo para no desplazar índices ni pesos históricos.
  const SINTONIZAR_AS_ACTION = "SINTONIZAR_AS";
  const SINTONIZAR_AP_ACTION = "SINTONIZAR_AP";
  // ── Wave 7: exposiciones ML tácticas (10 bloques) ───────────────────────
  // 1. Flanqueo explícito.
  const FLANK_AS_ACTION = "FLANK_AS";
  const FLANK_AP_ACTION = "FLANK_AP";
  // 2. Movimiento táctico / retirada.
  const MOVE_KITE_ACTION = "MOVE_KITE";
  const MOVE_APPROACH_ACTION = "MOVE_APPROACH";
  // 3. Carga explícita.
  const ATK_CARGA_ACTION = "ATK_CARGA";
  // 4. Rebatir / Resistir separados de Desviar.
  const DEF_REB_ACTION = "DEF_REB";
  const DEF_RES_ACTION = "DEF_RES";
  // 6. Contraataque explícito.
  const CONTRA_SI_ACTION = "CONTRA_SI";
  // 7. Fundición Temporal RC explícita.
  const FUNDICION_AS_ACTION = "FUNDICION_AS";
  const FUNDICION_AP_ACTION = "FUNDICION_AP";
  // 8. Hipercarga + Torreta + Tándem + Presencias.
  const TORRETA_ATK_ACTION = "TORRETA_ATK";
  const TANDEM_ATK_ACTION = "TANDEM_ATK";
  const COLMENA_ATK_ACTION = "COLMENA_ATK";
  const ATK_EXTRA_AP_ACTION = "ATK_EXTRA_AP";
  // 9. RC variable explícito (Sobrecarga / Canalización Magnética).
  const SOBRECARGA_1_ACTION = "SOBRECARGA_1";
  const SOBRECARGA_2_ACTION = "SOBRECARGA_2";
  const SOBRECARGA_3_ACTION = "SOBRECARGA_3";
  const REFUERZO_EST_1_ACTION = "REFUERZO_EST_1";
  const REFUERZO_EST_2_ACTION = "REFUERZO_EST_2";
  const REFUERZO_EST_3_ACTION = "REFUERZO_EST_3";
  // 10a. Objetivo enemigo.
  const TGT_EN_LOW_PS_ACTION = "TGT_EN_LOW_PS";
  const TGT_EN_HIGH_EFF_ACTION = "TGT_EN_HIGH_EFF";
  const TGT_EN_THREAT_ACTION = "TGT_EN_THREAT";
  const TGT_EN_EE_ACTION = "TGT_EN_EE";
  // 10b. Objetivo aliado.
  const TGT_AL_HERIDO_ACTION = "TGT_AL_HERIDO";
  const TGT_AL_CARRY_ACTION = "TGT_AL_CARRY";
  const TGT_AL_SELF_ACTION = "TGT_AL_SELF";
  const TGT_AL_LOW_RC_ACTION = "TGT_AL_LOW_RC";
  // Centinela histórico: un modelo entrenado con reacciones separadas incluye
  // DEF_REB; uno antiguo (trigger-only) no, y conserva el fallback idx = 4.
  const REACTION_SPLIT_SENTINEL = DEF_REB_ACTION;
  const TAIL_ACTIONS = [
    ZONAL_ACTION, SINTONIZAR_AS_ACTION, SINTONIZAR_AP_ACTION,
    FLANK_AS_ACTION, FLANK_AP_ACTION,
    MOVE_KITE_ACTION, MOVE_APPROACH_ACTION,
    ATK_CARGA_ACTION,
    DEF_REB_ACTION, DEF_RES_ACTION,
    CONTRA_SI_ACTION,
    FUNDICION_AS_ACTION, FUNDICION_AP_ACTION,
    TORRETA_ATK_ACTION, TANDEM_ATK_ACTION, COLMENA_ATK_ACTION, ATK_EXTRA_AP_ACTION,
    SOBRECARGA_1_ACTION, SOBRECARGA_2_ACTION, SOBRECARGA_3_ACTION,
    REFUERZO_EST_1_ACTION, REFUERZO_EST_2_ACTION, REFUERZO_EST_3_ACTION,
    TGT_EN_LOW_PS_ACTION, TGT_EN_HIGH_EFF_ACTION, TGT_EN_THREAT_ACTION, TGT_EN_EE_ACTION,
    TGT_AL_HERIDO_ACTION, TGT_AL_CARRY_ACTION, TGT_AL_SELF_ACTION, TGT_AL_LOW_RC_ACTION,
  ];
  const TARGET_EN_ACTIONS = [
    TGT_EN_LOW_PS_ACTION, TGT_EN_HIGH_EFF_ACTION, TGT_EN_THREAT_ACTION, TGT_EN_EE_ACTION,
  ];
  const TARGET_AL_ACTIONS = [
    TGT_AL_HERIDO_ACTION, TGT_AL_CARRY_ACTION, TGT_AL_SELF_ACTION, TGT_AL_LOW_RC_ACTION,
  ];
  // Habilidades cuyo objetivo es un aliado (override `_aliadoObjetivoML`).
  const HABS_OBJETIVO_ALIADO = new Set([
    "fronteras_del_eden", "en_punto", "recuperacion_grupal", "exhalacion_psiquica",
    "posesion_de_chill", "imbuido_psionico", "potenciacion_mental", "gaslight_bueno",
    "adquisicion", "combustion_pura", "renovacion_animica", "providencia",
  ]);

  if (root && !root.SOTS_SIM_DIR && typeof __dirname === "string" && typeof require === "function") {
    try { root.SOTS_SIM_DIR = require("path").resolve(__dirname, ".."); } catch (e) {}
  }
  const _weightsCache = new Map();
  const _catalogCache = new Map();

  function _getBuiltins() {
    if (typeof require === "function") {
      try { return { fs: require("fs"), path: require("path") }; } catch (e) {}
    }
    if (typeof process !== "undefined" && typeof process.getBuiltinModule === "function") {
      return {
        fs: process.getBuiltinModule("fs"),
        path: process.getBuiltinModule("path"),
      };
    }
    return null;
  }

  function _decodeF32(b64) {
    const buf = Buffer.from(b64, "base64");
    return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  }

  function _resolverDirPesos() {
    const bi = _getBuiltins();
    if (!bi) return null;
    if (typeof __dirname !== "undefined") {
      const p = bi.path.join(__dirname, "pesos");
      if (bi.fs.existsSync(p)) return p;
    }
    if (typeof process !== "undefined" && process.cwd) {
      const cands = [
        bi.path.join(process.cwd(), "ml", "pesos"),
        bi.path.join(process.cwd(), "nuevo_sim_carbon", "ml", "pesos"),
      ];
      for (const p of cands) if (bi.fs.existsSync(p)) return p;
    }
    return null;
  }

  function cargarModelo(claseId, dirPesos) {
    if (!claseId) return null;
    const key = (dirPesos || "") + "::" + claseId;
    if (_weightsCache.has(key)) return _weightsCache.get(key);
    const bi = _getBuiltins();
    if (!bi) { _weightsCache.set(key, null); return null; }
    const base = dirPesos || _resolverDirPesos();
    if (!base) { _weightsCache.set(key, null); return null; }
    const ruta = bi.path.join(base, claseId + ".json");
    if (!bi.fs.existsSync(ruta)) { _weightsCache.set(key, null); return null; }
    try {
      const raw = JSON.parse(bi.fs.readFileSync(ruta, "utf8"));
      const dec = raw.format === "f32_b64"
        ? {
            w1: _decodeF32(raw.weights.w1), b1: _decodeF32(raw.weights.b1),
            w2: _decodeF32(raw.weights.w2), b2: _decodeF32(raw.weights.b2),
            w3: _decodeF32(raw.weights.w3), b3: _decodeF32(raw.weights.b3),
          }
        : {
            w1: Float32Array.from(raw.weights.w1), b1: Float32Array.from(raw.weights.b1),
            w2: Float32Array.from(raw.weights.w2), b2: Float32Array.from(raw.weights.b2),
            w3: Float32Array.from(raw.weights.w3), b3: Float32Array.from(raw.weights.b3),
          };
      // Backward compatibility: los pesos guardados antes de las acciones cola
      // (ATK_ZONAL / SINTONIZAR_AS / SINTONIZAR_AP) no las tienen. Se añaden al
      // final con filas de pesos a cero, sin desplazar los índices antiguos.
      const acciones = Array.isArray(raw.actions) ? raw.actions.slice() : [];
      const trainedActions = new Set(acciones);
      for (const a of TAIL_ACTIONS) if (acciones.indexOf(a) < 0) acciones.push(a);
      const nAct = acciones.length;
      const nRaw = Number(raw.n_act) || (Array.isArray(raw.actions) ? raw.actions.length : nAct);
      if (nAct > nRaw) {
        const w3 = new Float32Array(nAct * raw.h2);
        w3.set(dec.w3.subarray(0, Math.min(dec.w3.length, w3.length)));
        const b3 = new Float32Array(nAct);
        b3.set(dec.b3.subarray(0, Math.min(dec.b3.length, nAct)));
        dec.w3 = w3;
        dec.b3 = b3;
      }
      const modelo = {
        clase: raw.clase,
        obsDim: raw.obs_dim || OBS_DIM,
        h1: raw.h1,
        h2: raw.h2,
        nAct,
        actions: acciones,
        trainedActions,
        actionToIdx: Object.fromEntries(acciones.map((a, i) => [a, i])),
        ...dec,
        // Scratch buffers reutilizables (cero GC en el hot loop)
        _z1: new Float32Array(raw.h1),
        _z2: new Float32Array(raw.h2),
        _logits: new Float32Array(nAct),
      };
      _weightsCache.set(key, modelo);
      return modelo;
    } catch (e) {
      _weightsCache.set(key, null);
      return null;
    }
  }

  function limpiarCacheModelos() {
    _weightsCache.clear();
  }

  // Forward pass MLP determinista (Tanh -> Tanh -> Linear) con máscara legal.
  function forwardArgmax(modelo, obs, mask) {
    const { obsDim, h1, h2, nAct, w1, b1, w2, b2, w3, b3, _z1, _z2, _logits } = modelo;
    for (let i = 0; i < h1; i++) {
      let s = b1[i];
      const off = i * obsDim;
      // Pesos antiguos (56-dim) leen s\u00f3lo las primeras dimensiones de OBS_DIM.
      const dim = Math.min(obsDim, obs.length);
      for (let j = 0; j < dim; j++) s += w1[off + j] * obs[j];
      _z1[i] = Math.tanh(s);
    }
    for (let i = 0; i < h2; i++) {
      let s = b2[i];
      const off = i * h1;
      for (let j = 0; j < h1; j++) s += w2[off + j] * _z1[j];
      _z2[i] = Math.tanh(s);
    }
    let bestIdx = 0;
    let bestVal = -1e30;
    for (let i = 0; i < nAct; i++) {
      if (!mask[i]) { _logits[i] = -1e30; continue; }
      let s = b3[i];
      const off = i * h2;
      for (let j = 0; j < h2; j++) s += w3[off + j] * _z2[j];
      _logits[i] = s;
      if (s > bestVal) { bestVal = s; bestIdx = i; }
    }
    return bestIdx;
  }

  // Catálogo determinista de acciones para una clase (Ánima 0..9 completo).
  // Funciona para las 15 clases de Wave 3: crea el PJ a Ánima 9 y toma sus
  // habilidades conocidas (gates T1/T2/T3 ya resueltos por el motor).
  function esHabilidadControlable(h) {
    if (!h || h.trigger) return false;
    return Boolean(
      h.activa || h.instant || h.refuerzoEstadoPorRC
      || (h.sim && (h.sim.buff || h.sim.recuperaAGPorRC))
    );
  }

  function obtenerCatalogoClase(claseId, deps, reglas) {
    if (_catalogCache.has(claseId)) return _catalogCache.get(claseId);
    const rCat = reglas ? Object.assign({}, reglas, { habilidadesAnima: null }) : reglas;
    const uMax = deps.crearPJCarbon({ clase: claseId, anima: 9, habilidadesAnima: null, nombre: "_cat_" + claseId }, rCat);
    const habs = deps.habilidadesConocidas(uMax).filter(esHabilidadControlable);
    const seen = new Set();
    const skillIds = [];
    for (const h of habs) {
      if (h.id && !seen.has(h.id)) {
        seen.add(h.id);
        skillIds.push(h.id);
      }
    }
    // Reacciones [REAC]: habilidades con trigger, solo-reacción o de disparo.
    // Se añaden al final del catálogo (nunca desplazan índices) y se marcan en
    // `reactionIds` para que `legalMaskTurno` no las habilite en el turno.
    const reacciones = [];
    const seenR = new Set(seen);
    const claseDef = uMax && uMax.pj ? uMax.pj.clase : null;
    const todasClase = [].concat(
      (claseDef && claseDef.habilidades) || [],
      (claseDef && claseDef.pasivas) || []
    );
    for (const h of todasClase) {
      if (!h || !h.id || seenR.has(h.id)) continue;
      if (h.trigger || HABS_SOLO_REACCION.has(h.id) || (h.sim && h.sim.reaccion)
        || h.id === "calcificacion" || h.id === "nigromancia") {
        seenR.add(h.id);
        reacciones.push(h.id);
      }
    }
    const actions = FIXED_ACTIONS.concat(skillIds);
    for (const a of TAIL_ACTIONS) if (actions.indexOf(a) < 0) actions.push(a);
    for (const r of reacciones) if (actions.indexOf(r) < 0) actions.push(r);
    const cat = {
      clase: claseId,
      actions,
      skillIds,
      reactionIds: new Set(reacciones),
      nAct: actions.length,
      idToIdx: Object.fromEntries(actions.map((a, i) => [a, i])),
    };
    _catalogCache.set(claseId, cat);
    return cat;
  }

  function _claseIdDe(u) {
    return u && u.pj && u.pj.clase && u.pj.clase.id ? u.pj.clase.id : null;
  }

  function _resumenEquipo(lista) {
    if (!lista || !lista.length) return { vivos: 0, minPs: 0, meanPs: 0, expFrac: 0 };
    let vivos = 0, minPs = 1, sumPs = 0, exp = 0;
    for (let i = 0; i < lista.length; i++) {
      const x = lista[i];
      if (!x || !x.est || x.est.caido) continue;
      vivos++;
      const frac = x.d && x.d.psMax > 0 ? Math.max(0, Math.min(1, x.est.ps / x.d.psMax)) : 0;
      if (frac < minPs) minPs = frac;
      sumPs += frac;
      if (x.est.expuesto || x.est.ag <= 0) exp++;
    }
    if (vivos === 0) return { vivos: 0, minPs: 0, meanPs: 0, expFrac: 0 };
    return { vivos, minPs, meanPs: sumPs / vivos, expFrac: exp / vivos };
  }

  function _rsPromedio(u) {
    if (!u || !u.d) return 0;
    if (u.d.rsSplit) {
      const vals = Object.values(u.d.rsSplit);
      if (vals.length) return vals.reduce((a, b) => a + b, 0) / vals.length;
    }
    return u.d.rsTotal || 0;
  }

  function _contarEEActivos(u) {
    if (!u || !u.est || !u.est.eeActivos) return 0;
    let c = 0;
    for (const k in u.est.eeActivos) if (u.est.eeActivos[k]) c++;
    return c;
  }

  // Vector de observación normalizado de longitud fija OBS_DIM = 84.
  // 0..71 son idénticos a las versiones anteriores (cero shift); 72..83 añaden
  // el contexto táctico de las exposiciones Wave 7.
  function extractObs(u, foe, reglas, deps, meta) {
    const m = meta || {};
    const orden = reglas && reglas._ordenActual ? reglas._ordenActual : null;
    let aliados = null, enemigos = null;
    if (orden && orden.length) {
      aliados = [];
      enemigos = [];
      const seenOrd = new Set();
      for (let i = 0; i < orden.length; i++) {
        const x = orden[i];
        if (!x || !x.pj || seenOrd.has(x)) continue;
        seenOrd.add(x);
        if (x.pj.enemigo) enemigos.push(x);
        else aliados.push(x);
      }
    } else {
      aliados = u ? [u] : [];
      enemigos = foe ? [foe] : [];
    }
    const rA = _resumenEquipo(aliados);
    const rE = _resumenEquipo(enemigos);

    const psMax = Math.max(1, (u.d && u.d.psMax) || 1);
    const agMax = Math.max(1, (u.d && u.d.agMax) || 1);
    const fPsMax = Math.max(1, (foe && foe.d && foe.d.psMax) || 1);
    const fAgMax = Math.max(1, (foe && foe.d && foe.d.agMax) || 1);
    const maxAA = deps.maxAATurnoDe ? deps.maxAATurnoDe(u, reglas) : 1;
    const aaLeft = Math.max(0, maxAA - (u.est.aaUsadas || 0));
    const slotsPieza = deps.slotsPiezaDe ? deps.slotsPiezaDe(u) : 0;
    const piezasLibres = Math.max(0, slotsPieza - (u.est.piezasUsadas || 0));
    const anima = (u.pj && u.pj.anima != null) ? Number(u.pj.anima) : 0;
    const ciclo = (u.est && u.est.cicloActual) || 1;
    const imbuir = u.est.buffs && u.est.buffs.imbuir;
    const tieneEE = deps.tieneEE;

    const obs = new Float32Array(OBS_DIM);
    let k = 0;
    // 0..5: Contexto y tipo de decisión
    obs[k++] = Math.min(1.5, anima / 9);
    obs[k++] = Math.min(2.0, ciclo / 10);
    obs[k++] = Math.min(2.0, rA.vivos / 4);
    obs[k++] = Math.min(2.0, rE.vivos / 8);
    obs[k++] = Math.min(2.0, (rA.vivos / (rE.vivos + 0.1)) / 2);
    obs[k++] = m.mode === "def" ? 1 : (m.mode === "contra" ? -1 : (m.mode === "reac" ? 0.5 : 0));

    // 6..21: Estado propio principal (16)
    obs[k++] = Math.max(0, Math.min(1.5, u.est.ps / psMax));
    obs[k++] = Math.max(0, Math.min(1.5, u.est.ag / agMax));
    obs[k++] = Math.min(2.0, (u.est.rc || 0) / 12);
    obs[k++] = Math.min(2.0, ((u.d && u.d.rcRegen) || 0) / 6);
    obs[k++] = u.est.expuesto ? 1 : 0;
    obs[k++] = Math.min(2.0, (u.est.inmunidades || 0) / 3);
    obs[k++] = Math.min(2.0, (u.est.escudoTemp || 0) / 100);
    obs[k++] = (u.est.acciones && u.est.acciones.ap ? 1 : 0) + (u.est.acciones && u.est.acciones.apExtra ? 1 : 0);
    obs[k++] = u.est.acciones && u.est.acciones.as ? 1 : 0;
    obs[k++] = Math.min(2.0, aaLeft / 3);
    obs[k++] = imbuir ? 1 : 0;
    obs[k++] = imbuir ? Math.min(2.0, (imbuir.danoExtra || ((imbuir.basExtra || 0) + (imbuir.agrExtra || 0))) / 60) : 0;
    obs[k++] = Math.min(2.0, (u.est.cargasIra || 0) / 6);
    obs[k++] = Math.min(2.0, (u.est.almas || 0) / 6);
    obs[k++] = Math.min(2.0, (u.est.foco || 0) / 6);
    obs[k++] = Math.min(2.0, (u.est.contadorIniciativa || 0) / 6);

    // 22..27: Estado propio extra / mecánicas de clase (6)
    obs[k++] = u.est.vuelo ? 1 : 0;
    obs[k++] = Math.min(2.0, (u.est.familiarInmunidades || 0) / 3);
    obs[k++] = Math.min(2.0, piezasLibres / 4);
    obs[k++] = u.est.derribado ? 1 : 0;
    obs[k++] = Math.min(2.0, _contarEEActivos(u) / 6);
    obs[k++] = (u.est.buffs && u.est.buffs.imbuidoElectrico) ? 1 : 0;

    // 28..39: Estado del objetivo rival (12)
    if (foe && foe.est) {
      obs[k++] = Math.max(0, Math.min(1.5, foe.est.ps / fPsMax));
      obs[k++] = Math.max(0, Math.min(1.5, foe.est.ag / fAgMax));
      obs[k++] = foe.est.expuesto ? 1 : 0;
      obs[k++] = Math.min(2.0, (foe.est.inmunidades || 0) / 3);
      obs[k++] = Math.min(2.0, (foe.est.escudoTemp || 0) / 100);
      obs[k++] = Math.min(2.0, _rsPromedio(foe) / 30);
      obs[k++] = tieneEE(foe, "marca") ? 1 : 0;
      obs[k++] = tieneEE(foe, "fractura") ? 1 : 0;
      obs[k++] = tieneEE(foe, "terror") ? 1 : 0;
      obs[k++] = tieneEE(foe, "herida") ? 1 : 0;
      obs[k++] = tieneEE(foe, "paralisis") ? 1 : 0;
      obs[k++] = tieneEE(foe, "aturdimiento") ? 1 : 0;
    } else {
      k += 12;
    }

    // 40..45: Resumen táctico de ambos bandos (6)
    obs[k++] = rA.minPs;
    obs[k++] = rA.meanPs;
    obs[k++] = rA.expFrac;
    obs[k++] = rE.minPs;
    obs[k++] = rE.meanPs;
    obs[k++] = rE.expFrac;

    // 46..47: Contexto de defensa / presión (2)
    obs[k++] = Math.min(2.0, (m.defPoolMax || 0) / 10);
    obs[k++] = m.area ? 1 : (m.destruyeInmunidad ? -1 : 0);

    // 48..55: Mecánicas avanzadas de clase y Boss (8)
    obs[k++] = (u.est.buffs && u.est.buffs.formaTormenta) ? 1 : 0;
    obs[k++] = u.est.refuerzoEstado ? 1 : 0;
    obs[k++] = Math.min(2.0, ((u.est.buffs && u.est.buffs.bonoEEPot) || 0) / 3);
    obs[k++] = tieneEE(u, "fractura") ? 1 : 0;
    let foeEEProg = 0;
    if (foe && foe.est && foe.est.eeCargas) {
      const umb = Math.max(1, (foe.d && foe.d.eeUmbral) || (reglas && reglas.eeUmbral) || 6);
      for (const ek in foe.est.eeCargas) {
        const p = (foe.est.eeCargas[ek] || 0) / umb;
        if (p > foeEEProg) foeEEProg = p;
      }
    }
    obs[k++] = Math.min(1.5, foeEEProg);
    const rcMaxU = (u.d && u.d.rcMax) || 0;
    obs[k++] = rcMaxU > 0 ? Math.min(1.5, (u.est.rc || 0) / rcMaxU) : 0;
    obs[k++] = Math.min(2.0, (u.est.contadorIniciativa || 0) / 3);
    obs[k++] = (foe && foe.pj && foe.pj.esBoss) ? Math.min(1.5, (foe.pj.turnosPorCiclo || 1) / 3) : 0;

    // 56..65: acondicionamiento de build (SOTS 1-12, OBS_DIM = 72).
    const dimClamp = (v, d, max) => Math.max(0, Math.min(max, (Number(v) || d) / max));
    let rsTot = 0, blindTot = 0;
    if (u.d && u.d.rsSplit) for (const t in u.d.rsSplit) rsTot += Number(u.d.rsSplit[t]) || 0;
    if (u.d && u.d.blindaje) for (const t in u.d.blindaje) blindTot += Number(u.d.blindaje[t]) || 0;
    let arma = null, armaVals = [0, 0, 0];
    try {
      arma = deps.armaDePJ ? deps.armaDePJ(u.pj) : null;
      const vv = (arma && deps.valoresArma) ? deps.valoresArma(u.pj, reglas) : null;
      armaVals = (vv && vv.valores)
        || (arma && (arma.valores || (arma.bas != null ? [arma.bas, arma.agr || 0, arma.crit || 0] : null)))
        || [0, 0, 0];
    } catch (e) { armaVals = [0, 0, 0]; }
    const arq = (u.pj && (u.pj.arquetipoRC || u.pj.arquetipo
      || (u.pj.clase && u.pj.clase.arquetipo))) || "";
    obs[k++] = Math.max(0, Math.min(2, ((u.d && u.d.psMax) || 200) / 600));
    obs[k++] = Math.max(0, Math.min(2, ((u.d && u.d.agMax) || 120) / 300));
    obs[k++] = Math.max(0, Math.min(2, (rsTot + blindTot) / 500));
    obs[k++] = Math.max(0, Math.min(2, (Number(armaVals[0]) || 0) / 60));
    obs[k++] = Math.max(0, Math.min(2, (Number(armaVals[1]) || 0) / 75));
    obs[k++] = Math.max(0, Math.min(2, (Number(armaVals[2]) || 0) / 120));
    obs[k++] = (arma && arma.tipo === "contundente") ? 1 : 0;
    obs[k++] = arq === "Vanguardia" ? 1 : 0;
    obs[k++] = arq === "Duelista" ? 1 : 0;
    obs[k++] = arq === "Estratega" ? 1 : 0;

    // 66..71: Carga-legal free-choice equipment (SOTS Wave 4, OBS_DIM = 72).
    let escudoPeso = 0;
    try {
      const esc = deps.escudoDePJ ? deps.escudoDePJ(u.pj) : null;
      escudoPeso = (esc && Number(esc.peso)) || 0;
    } catch (e) { escudoPeso = 0; }
    const tipoArma = (arma && arma.tipoArma) || "";
    obs[k++] = Math.max(0, Math.min(2, escudoPeso / 9));
    obs[k++] = (arma && arma.esRango) ? 1 : 0;
    obs[k++] = ["dispersion", "detonacion", "curva", "repeticion"].includes(tipoArma) ? 1 : 0;
    obs[k++] = ["guardia", "duelo", "doble"].includes(tipoArma) ? 1 : 0;
    obs[k++] = (u.est && u.est.armaNecesitaRecarga) ? 1 : 0;
    obs[k++] = ((u.pj && u.pj.atrs && u.pj.atrs.FUE) ? u.pj.atrs.FUE : 3) / 9;

    // 72..83: exposiciones tácticas Wave 7 (12).
    let posObs = null;
    try {
      posObs = deps.opcionesAtaqueCarbon ? deps.opcionesAtaqueCarbon(u, foe, reglas, arma) : null;
    } catch (e) { posObs = null; }
    posObs = posObs || { alcanza: false, distanciaCasillas: 0 };
    const costeContraObs = (reglas && reglas.costeContraataque != null ? reglas.costeContraataque : 0)
      * _multAturdCarbon(reglas, deps, u);
    const tandemDispObs = Boolean(deps.pasivaSimDe && deps.pasivaSimDe(u, "tandemFamiliar") > 0
      && typeof deps.familiarListo === "function" && deps.familiarListo(u));
    obs[k++] = m.mode === "def" ? 1 : (m.mode === "contra" ? -1 : (m.mode === "reac" ? 0.5
      : (m.mode === "target_en" ? 0.25 : (m.mode === "target_al" ? 0.75 : 0))));
    obs[k++] = (u.est.acciones && u.est.acciones.apExtra) ? 1 : 0;
    obs[k++] = (typeof deps.tieneRetaguardiaSobre === "function" && foe && deps.tieneRetaguardiaSobre(u, foe)) ? 1 : 0;
    obs[k++] = (u.est && u.est.retiradaDistancia) ? 1 : 0;
    obs[k++] = posObs.alcanza ? 1 : 0;
    obs[k++] = Math.min(2, (posObs.distanciaCasillas || 0) / 6);
    obs[k++] = Math.max(-1, Math.min(1, ((u.est.ag || 0) - costeContraObs) / agMax));
    obs[k++] = (u.est.torretaActiva && !u.est.torretaDisparadaTurno) ? 1 : 0;
    obs[k++] = (u.est.colmenaUsadaTurno) ? 0 : Math.min(1, Math.max(0, (u.est.presencias || 1) - 1) / 5);
    obs[k++] = (typeof deps.familiarListo === "function" && deps.familiarListo(u) && tandemDispObs) ? 1 : 0;
    obs[k++] = Math.min(1, Math.max(0, rE.vivos - 1) / 5);
    obs[k++] = Math.max(0, 1 - rA.minPs);

    for (let i = 0; i < OBS_DIM; i++) if (!Number.isFinite(obs[i])) obs[i] = 0;
    return obs;
  }

  // Comprueba sin mutar si `pagarAccionHabilidad` tendría éxito para `h`.
  // 0.14 (Aturdimiento): en Carbono el coste de AA/reacciones se duplica.
  function _multAturdCarbon(reglas, deps, u) {
    return (reglas && reglas.modoCarbon && deps && deps.tieneEE && deps.tieneEE(u, "aturdimiento")) ? 2 : 1;
  }

  function _puedePagarAccion(u, h, reglas, deps) {
    const c = (h && h.coste) || {};
    const acc = u.est.acciones;
    if (!acc) return false;
    if (reglas && reglas.modoCarbon && h) {
      // Classes 0.14: Reloj de Bolsillo admite 1 AP (1 reloj) o 2 AP (2).
      if (h.id === "reloj_de_bolsillo") return Boolean(acc.ap);
      // Equinoccio exige AP + AS (alternativa desactivada).
      if (h.id === "equinoccio") return Boolean(acc.ap && acc.as);
    }
    const armaAlt = deps.esAtaqueArmaCanonico(h);
    if (c.alternativa === false && !armaAlt) return Boolean(acc.ap && acc.as);
    if (c.ap === 2) {
      if (acc.ap && acc.apExtra) return true;
      if (acc.ap && reglas && reglas.modoCarbon) {
        const cAP = (u.est.buffs && u.est.buffs.descuentoFlujoAP)
          ? u.est.buffs.descuentoFlujoAP * _multAturdCarbon(reglas, deps, u)
          : deps.costeAACarbon(u, reglas, "ap");
        const gasto = cAP;
        if (u.est.ag < gasto) return false;
        return (u.est.aaUsadas || 0) < deps.maxAATurnoDe(u, reglas);
      }
      return false;
    }
    if (c.as && !c.ap) return Boolean(acc.as);
    if (c.ap && !c.as) return Boolean(acc.ap);
    if (!c.ap && !c.as && h && (h.instant || (reglas && reglas.modoCarbon && (!h.dano || (h.sim && h.sim.imbuir))))) {
      if (u.est.instantUsados && u.est.instantUsados[h.id]) return false;
      return true;
    }
    return Boolean(acc.ap || acc.as);
  }

  function _puedeUsarHabilidadTurno(u, foe, h, reglas, deps, usadasTurno) {
    if (!h || foe.est.caido) return false;
    // 0.14 (Rabia): bloquea habilidades activas en ML; ATK_NORMAL, las
    // compras de AA y las defensas siguen disponibles.
    if (reglas && reglas.modoCarbon && deps.tieneEE && deps.tieneEE(u, "rabia")) return false;
    if (usadasTurno && usadasTurno.has(h.id)) return false;
    let costeRaw = deps.rcDeCoste(h);
    if (h.sim && h.sim.posesion && deps.tieneEE && deps.tieneEE(foe, "rabia")) costeRaw = 1;
    let coste = deps._rcEfectivoCarbon ? deps._rcEfectivoCarbon(u, costeRaw) : costeRaw;
    if (u.est.buffs && u.est.buffs.trance) coste = Math.max(0, coste - 1);
    // Guardián: El Sándwich está retirado; su slot queda permanentemente
    // enmascarado (no se reindexan las logits de dies_irae/santuario).
    if (h.id === "el_sandwich_de_la_doble_muerte_de_historias_corrientes") return false;
    if (h.id === "fuerza_colosal") {
      // Solo con la tirada FUE garantizada (Bloqueo/Choque): 3 RC y sin buff.
      if (u.est.rc < 3) return false;
      if (u.est.buffs && u.est.buffs.fuerzaColosal > 0) return false;
    } else if (u.est.rc < coste) {
      return false;
    }
    if (!deps.puedeUsarPieza(u, h)) return false;
    // Habilidades puramente reactivas: se deciden en elegirReaccion, no como gasto de turno.
    if (h.id === "calcificacion" || h.id === "nigromancia") return false;
    if ((h.id === "apoptosis" || h.id === "aullido" || h.id === "fusion_espiritual" || h.id === "caverna")
      && !deps.familiarListo(u)) return false;
    // Pozo Protector crea/activa su propio pozo: no exige uno previo.
    // Fix Wave 2 (Guardián): Alas Doradas solo da Vuelo Sagrado; no se
    // re-lanza mientras el Guardián ya está en vuelo.
    if (h.id === "alas_doradas" && u.est.vuelo) return false;
    if (h.id === "tiempo_en_una_botella" && u.est.botellaCiclo === (u.est.cicloActual || 1)) return false;
    if (h.id === "calamidad" && u.est.calamidadUsada) return false;
    if (h.id === "matriz_de_ejecucion" && u.est.buffs && u.est.buffs.matrizEjecucion) return false;
    // Fix Futurista (Classes 0.14 L737): no volver a lanzar la Marca Orbital
    // mientras la anterior siga armada.
    if (h.id === "infraestructura_de_red" && u.est.marcaOrbitalPendiente) return false;
    // Fix Futurista (Classes 0.14 L765): no gastar el turno desactivando Deus
    // Ex Machina mientras el Futurista siga sano (>=65% PS).
    if (h.id === "deus_ex_machina" && u.est.buffs && u.est.buffs.deusExMachina
      && u.est.ps >= u.d.psMax * 0.65) return false;
    if (h.id === "fronteras_del_eden" && (u.est.aliados || 0) <= 0) return false;

    // ── Wave 3 (SOTS 0.14): gating data-driven de las 5 clases nuevas ──────
    // Reactivas/de disparo + pasivas disfrazadas de activa: fuera del turno.
    if (HABS_SOLO_REACCION.has(h.id)) return false;
    if (h.id === "ascuas") return false;
    const _maxPresencias = () => (typeof deps.maxPresenciasDe === "function"
      ? deps.maxPresenciasDe(u) : 3);
    // Múltiple: Reintegración exige presencias caídas; Armada/Multiplicación
    // respetan el techo real (3 + Extrapolación); Acto Reflejo exige 2 copias;
    // Retratos Imperfectos exige PS > 120 y menos de 3 retratos activos.
    if (h.id === "reintegracion" && (u.est.presenciasMuertas || 0) <= 0) return false;
    if (h.id === "armada" && (u.est.presencias || 1) > _maxPresencias()) return false;
    if (h.id === "multiplicacion" && (u.est.presencias || 1) >= _maxPresencias()) return false;
    if (h.id === "retratos_imperfectos"
      && !(u.est.ps > 120 && (u.est.retratos || 0) < 3)) return false;
    if (h.id === "acto_reflejo" && (u.est.presencias || 1) < 2) return false;
    // Psiónico: Catalización 1 vez por encuentro con RC fuera de tope;
    // Trance no re-casteable; Gaslight Malo exige daño previo; Control Mental
    // no sobreescribe Rabia ya activa; Posesión de Chill exige aliado vivo.
    if (h.id === "catalizacion"
      && !(!u.est.catalizacionUsada && u.est.rc < u.d.rcMax && (u.d.psMax > 140 || u.d.agMax > 80 || u.d.rcMax > 6))) return false;
    if (h.id === "trance" && u.est.buffs && u.est.buffs.trance) return false;
    if (h.id === "gaslight_malo" && !((foe.est.ultimoDanoRecibido || 0) > 0)) return false;
    if (h.id === "control_mental" && deps.tieneEE && deps.tieneEE(foe, "rabia")) return false;
    if (h.id === "posesion_de_chill" && (u.est.aliados || 0) <= 0) return false;
    // Arquitecto: Tuneladora única, Escultura solo sin inmunidades vivas,
    // Remodelación solo con muros propios.
    if (h.id === "tuneladora_de_metro" && u.est.tuneladoraActiva) return false;
    if (h.id === "escultura" && u.est.escultura
      && (u.est.escultura.inmunidades || 0) > 0) return false;
    if (h.id === "remodelacion" && (u.est.murosArquitecto || 0) <= 0) return false;
    // Tejedor: Jardín de Seda no se re-castea mientras el suelo siga cubierto.
    if (h.id === "jardin_de_seda" && foe.est.jardinSeda) return false;
    // Fénix: Combustión solo si hay cargas/EE que limpiar; Combustión Pura no
    // se repite mientras su buff Rojo/Azul siga activo.
    if (h.id === "combustion") {
      const cargasComb = Object.keys(u.est.eeContadores || {}).reduce(
        (sComb, kComb) => sComb + Math.max(0, Number(u.est.eeContadores[kComb]) || 0), 0);
      if (cargasComb <= 0 && Object.keys(u.est.eeActivos || {}).length === 0) return false;
    }
    if (h.id === "combustion_pura" && u.est.buffs
      && (u.est.buffs.combustionPuraRojo || u.est.buffs.combustionPuraAzul)) return false;

    // 1. Recuperación de AG (Sobrecarga de Tormenta)
    if (h.sim && h.sim.recuperaAGPorRC) {
      if (h.coste && h.coste.as && !u.est.acciones.as) return false;
      return u.est.ag < u.d.agMax && u.est.rc >= 1;
    }
    // 2. Refuerzo de estado (Canalización Magnética)
    if (h.refuerzoEstadoPorRC) {
      return !u.est.refuerzoEstado && u.est.rc >= 1;
    }
    // 3. Buffs declarativos (Imbuido Eléctrico, Forma Tormenta, Hipercarga)
    if (h.sim && h.sim.buff && !h.dano) {
      if (h.coste && h.coste.as && !u.est.acciones.as) return false;
      if (u.est.buffs && u.est.buffs[h.sim.buff]) return false;
      return deps.tieneEfectoBuffOUtilidad(h);
    }
    // 4. Ataques con daño
    if (h.dano) {
      if (h.sim && h.sim.requiereVuelo && !u.est.vuelo) return false;
      if (deps.esInvocacionFamiliar(h) && !deps.familiarListo(u)) {
        return Boolean(u.est.acciones && u.est.acciones.ap);
      }
      if (h.perfilArma) {
        const armaHab = u.pj && !u.pj.enemigo ? deps.armaDePJ(u.pj) : deps.ARMAS[0];
        const pos = deps.opcionesAtaqueCarbon(u, foe, reglas, armaHab);
        if (!pos.alcanza) return false;
      }
      return _puedePagarAccion(u, h, reglas, deps);
    }
    // 5. Utilidades
    // Hambre Espectral: solo con Terror en el objetivo y PS recuperable.
    if (h.id === "hambre_espectral") {
      const terrorH = (deps.tieneEE && deps.tieneEE(foe, "terror"))
        || ((foe.est.eeContadores && foe.est.eeContadores.terror) || 0) > 0;
      if (!terrorH || u.est.ps >= u.d.psMax) return false;
    }
    // Psicopompo: su efecto solo existe contra objetivos con Terror (activo o
    // en cargas pendientes de activación).
    if (h.id === "psicopompo"
      && !(deps.tieneEE && deps.tieneEE(foe, "terror"))
      && ((foe.est.eeContadores && foe.est.eeContadores.terror) || 0) <= 0) return false;
    if (!deps.tieneEfectoBuffOUtilidad(h)) return false;
    if (h.sim && h.sim.anulaTurno && (!deps.tieneEE(foe, "paralisis") || foe.est.anulado)) return false;
    if (h.sim && h.sim.anacronismo && ((u.est.contadorIniciativa || 0) <= 0 || (u.est.buffs && u.est.buffs.anacronismo))) return false;
    if (h.sim && h.sim.bucleEpoca && u.est.buffs && u.est.buffs.bucleEpoca) return false;
    if (h.sim && h.sim.reverberacion && u.est.buffs && u.est.buffs.reverberacion && !u.est.reverberacionGuardada) return false;
    if (h.id === "pausa" && !deps.tieneEE(foe, "paralisis")) return false;
    if (h.sim && h.sim.accionASExtra && u.est.acciones && u.est.acciones.as) return false;
    if (h.sim && h.sim.bonoEEPot && u.est.buffs && (u.est.buffs.bonoEEPot || 0) >= 2) return false;
    if (h.sim && h.sim.inmunidadInicioTurno && (u.est.inmunidades || 0) > 0) return false;
    if (h.sim && h.sim.rompeEscudoPropio && !((u.est.escudoTemp || 0) > 0 || (u.est.inmunidades || 0) > 0)) return false;
    if (h.sim && h.sim.imbuir && (!h.sim.imbuidoAliado || (u.est.aliados || 0) <= 0) && u.est.buffs && u.est.buffs.imbuir) return false;
    if (h.danoVerdadero != null && (h.limpiaEE || h.limpiaEEPropia)) {
      const req = deps.normalizarEE(h.limpiaEE || h.limpiaEEPropia);
      if (req && req !== "todas" && req !== "todas_salvo_fractura" && !deps.tieneEE(foe, req)) return false;
    }
    if (h.sim && h.sim.vuelo && u.est.vuelo && !h.sim.escudo && !h.sim.derribo) return false;
    return _puedePagarAccion(u, h, reglas, deps);
  }

  function legalMaskTurno(u, foe, reglas, deps, cat, usadasTurno, paso, atacado) {
    const mask = new Uint8Array(cat.nAct);
    const acc = u.est.acciones || {};
    const hayAccion = Boolean(acc.ap || acc.as);
    // PASS siempre legal (salvo en paso 0 si tiene AP/AS gratis y queremos evitar no-op trivial?
    // Permitir PASS solo si ya hizo algo o no le quedan acciones gratis)
    const esEspFaltaRC = typeof deps.arquetipoRCDe === "function"
      && deps.arquetipoRCDe(u, reglas) === "Especialista"
      && u.d && u.est.rc < (u.d.rcMax || 0);
    mask[0] = (paso > 0 || !hayAccion || esEspFaltaRC) ? 1 : 0;

    // 1: ATK_NORMAL (AP, apExtra, AS, o Carga con AP si está fuera de alcance)
    // Wave 7: con ATK_EXTRA_AP entrenado, ATK_NORMAL solo usa AP/AS; con
    // ATK_CARGA entrenado exige alcance (la Carga deja de ser auto-hijack).
    const extraTrainedMask = _modeloEntrenadoCon(u, ATK_EXTRA_AP_ACTION, reglas);
    const cargaTrainedMask = _modeloEntrenadoCon(u, ATK_CARGA_ACTION, reglas);
    const hayAtaqueAcc = extraTrainedMask
      ? Boolean(acc.ap || acc.as)
      : Boolean(acc.ap || acc.apExtra || acc.as);
    if (!foe.est.caido && hayAtaqueAcc) {
      const arma = deps.armaDePJ(u.pj);
      const pos = deps.opcionesAtaqueCarbon(u, foe, reglas, arma);
      if (u.est && u.est.armaNecesitaRecarga) {
        // Wave 4 (detonación): recargar cuesta 1 AS y nunca consume AP.
        // Sin AS la máscara deja comprar AA AS (o pasar), evitando atascos.
        if (acc.as) mask[1] = 1;
      } else if (pos.alcanza || (acc.ap && !cargaTrainedMask)) {
        mask[1] = 1;
      }
    }

    // 2: BUY_AA_AS (-20 AG, 0 AG con aguanteGratis, o Fundición Temporal 1 RC) y 3: BUY_AA_AP (-60 AG)
    const maxAA = deps.maxAATurnoDe(u, reglas);
    // Wave 7: si el modelo entrena Fundición explícita, BUY_AA_AS/AP gastan
    // SOLO AG y la vía RC se expone como FUNDICION_AS (1 RC) / FUNDICION_AP (3 RC).
    const fundTrained = _modeloEntrenadoCon(u, FUNDICION_AS_ACTION, reglas);
    const puedeFundicion = !acc.as && deps.pasivaSimDe && deps.pasivaSimDe(u, "fundicionTemporal") > 0
      && !u.est.fundicionUsada && u.est.rc >= 1
      && (u.est.aaUsadas || 0) < maxAA;
    if (!foe.est.caido) {
      if (puedeFundicion && !fundTrained) {
        mask[2] = 1;
      } else if ((u.est.aaUsadas || 0) < maxAA) {
        const cAS = (u.est.buffs && u.est.buffs.aguanteGratis) ? 0 : deps.costeAACarbon(u, reglas, "as");
        if (!acc.as && u.est.ag > cAS) mask[2] = 1;
      }
      if ((u.est.aaUsadas || 0) < maxAA) {
        const cAP = (u.est.buffs && u.est.buffs.descuentoFlujoAP)
          ? u.est.buffs.descuentoFlujoAP * _multAturdCarbon(reglas, deps, u)
          : deps.costeAACarbon(u, reglas, "ap");
        const fundAP = !fundTrained && deps.pasivaSimDe && deps.pasivaSimDe(u, "fundicionTemporal") > 0
          && !u.est.fundicionUsadaAP && u.est.rc >= 3 && !acc.ap;
        if (!acc.ap && (u.est.ag > cAP || fundAP)) mask[3] = 1;
      }
    }

    // 7..nAct-1: Habilidades conocidas por este PJ (respeta gate de Ánima 0..9)
    const conocidas = deps.habilidadesConocidas(u, reglas);
    const mapaHab = new Map();
    for (let i = 0; i < conocidas.length; i++) {
      const h = conocidas[i];
      if (h && h.id) mapaHab.set(h.id, h);
    }
    // Solo habilidades de turno: las reacciones (cat.reactionIds) NUNCA se
    // habilitan aquí (se deciden en elegirReaccion).
    const skillEnd = FIXED_COUNT + cat.skillIds.length;
    for (let idx = FIXED_COUNT; idx < skillEnd; idx++) {
      const h = mapaHab.get(cat.actions[idx]);
      if (!h || !_puedeUsarHabilidadTurno(u, foe, h, reglas, deps, usadasTurno)) continue;
      // Wave 7: al entrenar SOBRECARGA_n / REFUERZO_EST_n, el slot colapsado
      // de la habilidad RC genérica queda enmascarado.
      const colapsa = (h.sim && h.sim.recuperaAGPorRC
          && _modeloEntrenadoCon(u, SOBRECARGA_1_ACTION, reglas))
        || (h.refuerzoEstadoPorRC && _modeloEntrenadoCon(u, REFUERZO_EST_1_ACTION, reglas));
      if (!colapsa) mask[idx] = 1;
    }
    // Ataque Zonal CAC: AP (o AS) + AS/20 AG contra ≥2 rivales vivos.
    const idxZonal = cat.idToIdx ? cat.idToIdx[ZONAL_ACTION] : -1;
    if (idxZonal != null && idxZonal >= 0 && !foe.est.caido
      && typeof deps.puedeAtaqueZonalCarbon === "function") {
      const vivosZ = typeof deps._enemigosVivosDe === "function"
        ? deps._enemigosVivosDe(u, foe, reglas) : [foe];
      if (deps.puedeAtaqueZonalCarbon(u, vivosZ, reglas)) mask[idxZonal] = 1;
    }
    // Sintonización explícita del Especialista (SOTS 0.14): AS/AP disponibles
    // y RC todavía fuera del tope.
    const esEspSintoniza = Boolean(reglas && reglas.modoCarbon && reglas.arquetiposRCCarbon !== false
      && typeof deps.arquetipoRCDe === "function" && deps.arquetipoRCDe(u, reglas) === "Especialista"
      && u.d && u.est.rc < (u.d.rcMax || 0));
    if (esEspSintoniza) {
      const idxSAS = cat.idToIdx ? cat.idToIdx[SINTONIZAR_AS_ACTION] : -1;
      if (idxSAS != null && idxSAS >= 0 && u.est.acciones && u.est.acciones.as) mask[idxSAS] = 1;
      const idxSAP = cat.idToIdx ? cat.idToIdx[SINTONIZAR_AP_ACTION] : -1;
      if (idxSAP != null && idxSAP >= 0 && u.est.acciones && u.est.acciones.ap) mask[idxSAP] = 1;
    }

    // ══════════════════════════════════════════════════════════════════════
    // Wave 7: máscaras de las exposiciones ML tácticas.
    // ══════════════════════════════════════════════════════════════════════
    const idxDe = (id) => (cat.idToIdx ? cat.idToIdx[id] : -1);
    const accTac = u.est.acciones || {};
    const vivosRival = typeof deps._enemigosVivosDe === "function"
      ? deps._enemigosVivosDe(u, foe, reglas).filter(x => x && x.est && !x.est.caido && x.est.ps > 0)
      : (foe && foe.est && !foe.est.caido ? [foe] : []);
    const armaTac = deps.armaDePJ ? deps.armaDePJ(u.pj) : null;
    let posTac = { alcanza: false };
    try {
      if (deps.opcionesAtaqueCarbon && foe && foe.est) {
        posTac = deps.opcionesAtaqueCarbon(u, foe, reglas, armaTac) || posTac;
      }
    } catch (e) { posTac = { alcanza: false }; }
    const maxAATac = deps.maxAATurnoDe(u, reglas);
    const pasivaFund = Boolean(deps.pasivaSimDe && deps.pasivaSimDe(u, "fundicionTemporal") > 0);

    // 1. Flanqueo explícito (AS / AP).
    const rivalFlanqueable = vivosRival.some(t =>
      !(typeof deps.tieneRetaguardiaSobre === "function" && deps.tieneRetaguardiaSobre(u, t))
      && !t.est.expuesto
      && !(deps.tieneEE && deps.tieneEE(t, "vision_remota")) && !t.est.visionRemota
      && !(deps.pasivaSimDe && deps.pasivaSimDe(t.pj, "inmuneEspalda")));
    if (rivalFlanqueable && foe && !foe.est.caido && !u.est.inmovilizado && !u.est.derribado) {
      const iFlankAS = idxDe(FLANK_AS_ACTION);
      if (iFlankAS >= 0 && accTac.as) mask[iFlankAS] = 1;
      const iFlankAP = idxDe(FLANK_AP_ACTION);
      if (iFlankAP >= 0 && accTac.ap) mask[iFlankAP] = 1;
    }

    // 2. Movimiento táctico / retirada.
    const iKite = idxDe(MOVE_KITE_ACTION);
    if (iKite >= 0 && typeof deps.puedeMoverTacticoCarbon === "function"
      && deps.puedeMoverTacticoCarbon(u, foe, "kite", reglas)) mask[iKite] = 1;
    const iApproach = idxDe(MOVE_APPROACH_ACTION);
    if (iApproach >= 0 && typeof deps.puedeMoverTacticoCarbon === "function"
      && deps.puedeMoverTacticoCarbon(u, foe, "approach", reglas)) mask[iApproach] = 1;

    // 3. Carga explícita.
    const iCarga = idxDe(ATK_CARGA_ACTION);
    if (iCarga >= 0 && foe && !foe.est.caido && accTac.ap && !u.est.armaNecesitaRecarga) {
      const costeCargaAG = Number(reglas && reglas.cargadoCosteAG) || 20;
      const refBal = Boolean(deps.pasivaSimDe && deps.pasivaSimDe(u, "refuerzoBalistico") > 0
        && armaTac && !armaTac.cac);
      const legalCarga = !posTac.alcanza
        || Boolean(armaTac && armaTac.statPlusCargado)
        || refBal
        || (u.est.ag || 0) >= costeCargaAG
        || Boolean(accTac.as);
      if (legalCarga) mask[iCarga] = 1;
    }

    // 7. Fundición Temporal RC explícita.
    const iFundAS = idxDe(FUNDICION_AS_ACTION);
    if (iFundAS >= 0 && fundTrained && pasivaFund && foe && !foe.est.caido
      && !accTac.as && !u.est.fundicionUsada && u.est.rc >= 1
      && (u.est.aaUsadas || 0) < maxAATac) mask[iFundAS] = 1;
    const iFundAP = idxDe(FUNDICION_AP_ACTION);
    if (iFundAP >= 0 && fundTrained && pasivaFund && foe && !foe.est.caido
      && !accTac.ap && !u.est.fundicionUsadaAP && u.est.rc >= 3
      && (u.est.aaUsadas || 0) < maxAATac) mask[iFundAP] = 1;

    // 8. Hipercarga / Torreta / Tándem / Presencias.
    const iExtraAP = idxDe(ATK_EXTRA_AP_ACTION);
    if (iExtraAP >= 0 && accTac.apExtra && foe && !foe.est.caido) mask[iExtraAP] = 1;
    const iTorreta = idxDe(TORRETA_ATK_ACTION);
    if (iTorreta >= 0 && foe && !foe.est.caido && u.est.torretaActiva
      && !u.est.torretaDisparadaTurno && (u.est.aaUsadas || 0) < maxAATac) mask[iTorreta] = 1;
    const iTandem = idxDe(TANDEM_ATK_ACTION);
    if (iTandem >= 0 && atacado !== false && foe && !foe.est.caido
      && deps.pasivaSimDe && deps.pasivaSimDe(u, "tandemFamiliar") > 0
      && typeof deps.familiarListo === "function" && deps.familiarListo(u)
      && (u.est.tandemUsados || (u.est.tandemUsado ? 1 : 0)) < (1 + (u.est.familiaresExtra || 0))) {
      const hFamT = (deps.habilidadesConocidas ? deps.habilidadesConocidas(u) : [])
        .find(deps.esInvocacionFamiliar) || null;
      const costeHabT = Math.max(1, (deps.rcDeCoste && deps.rcDeCoste(hFamT)) || 1);
      const tandemN = u.est.tandemUsados || (u.est.tandemUsado ? 1 : 0);
      const sinergiaT = tandemN === 0 && deps.pasivaSimDe(u, "sinergiaFamiliar") > 0;
      const costeBaseT = sinergiaT ? costeHabT : costeHabT + 1;
      const costeT = deps._rcEfectivoCarbon ? deps._rcEfectivoCarbon(u, costeBaseT) : costeBaseT;
      if (u.est.rc >= costeT) mask[iTandem] = 1;
    }
    const iColmena = idxDe(COLMENA_ATK_ACTION);
    if (iColmena >= 0 && foe && !foe.est.caido && (u.est.presencias || 1) > 1
      && !u.est.colmenaUsadaTurno) mask[iColmena] = 1;

    // 9. RC variable explícito.
    const habSobrecarga = conocidas.find(x => x && x.sim && x.sim.recuperaAGPorRC) || null;
    if (habSobrecarga && _modeloEntrenadoCon(u, SOBRECARGA_1_ACTION, reglas)) {
      const maxRCSob = Math.max(1, Math.min(3, (habSobrecarga.sim && habSobrecarga.sim.maxRC) || 3));
      for (let n = 1; n <= 3; n++) {
        const iSob = idxDe("SOBRECARGA_" + n);
        if (iSob >= 0 && n <= maxRCSob && accTac.as && u.est.ag < u.d.agMax
          && u.est.rc >= n) mask[iSob] = 1;
      }
    }
    const habRefuerzo = conocidas.find(x => x && x.refuerzoEstadoPorRC) || null;
    if (habRefuerzo && _modeloEntrenadoCon(u, REFUERZO_EST_1_ACTION, reglas)) {
      for (let n = 1; n <= 3; n++) {
        const iRef = idxDe("REFUERZO_EST_" + n);
        if (iRef >= 0 && !u.est.refuerzoEstado && u.est.rc >= n) mask[iRef] = 1;
      }
    }

    // Cronomante: con RC casi al máximo, no permitir que PASS/ATK_NORMAL
    // entierren una habilidad legal en el primer paso (evita el hoarding).
    let anyHabLegal = false;
    for (let idx = FIXED_COUNT; idx < cat.nAct; idx++) {
      if (mask[idx]) { anyHabLegal = true; break; }
    }
    const rcCercaMax = (u.est.rc || 0) >= Math.max(6, (u.d && u.d.rcMax ? u.d.rcMax : 0) - 2);
    if (rcCercaMax && anyHabLegal && paso === 0) mask[0] = 0;

    // Seguridad: al menos PASS debe estar disponible si nada más lo está
    let any = 0;
    for (let i = 0; i < cat.nAct; i++) if (mask[i]) { any = 1; break; }
    if (!any) mask[0] = 1;
    return { mask, mapaHab };
  }

  // ¿La acción cola está expuesta/entrenada por el modelo activo? Durante RL
  // el hook recibe el catálogo completo, así que la acción explícita existe y
  // la heurística legacy de auto-sintonizar nunca debe pisarla.
  function _modeloTrainedAction(u, accion, reglas) {
    const claseId = _claseIdDe(u);
    if (!claseId) return false;
    const modelo = cargarModelo(claseId, reglas && reglas.mlPesosDir);
    return Boolean(modelo && modelo.trainedActions && modelo.trainedActions.has(accion));
  }

  function _modeloEntrenadoCon(u, accion, reglas) {
    if (reglas && typeof reglas._pilotoMLHook === "function") return true;
    return _modeloTrainedAction(u, accion, reglas);
  }

  // ¿El modelo activo entrenó reacciones separadas (DEF_REB/DEF_RES/CONTRA_SI)?
  // Los pesos antiguos (trigger-only, 72-dim) devuelven false y conservan el
  // mapeo legacy `desviar|rebatir|resistir → mask[5]` e `idx = 4`.
  function _modeloConReaccionesSeparadas(u, reglas) {
    if (reglas && typeof reglas._pilotoMLHook === "function") return true;
    return _modeloTrainedAction(u, REACTION_SPLIT_SENTINEL, reglas);
  }

  // ══ 10. Selección de objetivo ML (target_en / target_al) ════════════════
  function _psFracUnidad(x) {
    return (x && x.est && x.d && x.d.psMax > 0)
      ? Math.max(0, Math.min(1, x.est.ps / x.d.psMax)) : 0;
  }

  function _seleccionarObjetivoEnemigoML(u, foe, reglas, deps) {
    if (!_modeloEntrenadoCon(u, TGT_EN_LOW_PS_ACTION, reglas)) return foe;
    let vivos = [];
    try {
      vivos = (typeof deps._enemigosVivosDe === "function"
        ? deps._enemigosVivosDe(u, foe, reglas) : [foe]) || [];
    } catch (e) { vivos = [foe]; }
    vivos = vivos.filter(x => x && x.est && !x.est.caido && x.est.ps > 0);
    if (vivos.length < 2) return (foe && foe.est && !foe.est.caido) ? foe : (vivos[0] || foe);
    const claseId = _claseIdDe(u);
    if (!claseId) return foe;
    const cat = obtenerCatalogoClase(claseId, deps, reglas);
    const mask = new Uint8Array(cat.nAct);
    for (const a of TARGET_EN_ACTIONS) {
      const i = cat.idToIdx ? cat.idToIdx[a] : -1;
      if (i != null && i >= 0) mask[i] = 1;
    }
    const meta = { mode: "target_en" };
    const obs = extractObs(u, foe, reglas, deps, meta);
    const act = _decidir(claseId, obs, mask, reglas, meta, { u, foe, cat, deps });
    const accion = act >= 0 ? cat.actions[act] : null;
    let pick = (foe && foe.est && !foe.est.caido) ? foe : vivos[0];
    const vidaEfectiva = (x) => (x.est.ps || 0) + (x.est.escudoTemp || 0)
      + (((x.d && x.d.rsSplit) ? Object.values(x.d.rsSplit).reduce((a, b) => a + (Number(b) || 0), 0) : 0) / 4);
    const amenaza = (x) => (x.est.ag || 0) + ((x.d && x.d.psMax) || 0) * 0.5
      + ((x.pj && x.pj.esBoss) ? 200 : 0);
    const cargasEE = (x) => {
      let c = 0;
      if (x.est.eeActivos) for (const k in x.est.eeActivos) if (x.est.eeActivos[k]) c++;
      if (x.est.eeContadores) for (const k in x.est.eeContadores) c += Math.max(0, Number(x.est.eeContadores[k]) || 0);
      return c;
    };
    if (accion === TGT_EN_LOW_PS_ACTION) {
      pick = vivos.reduce((a, b) => (_psFracUnidad(b) < _psFracUnidad(a) ? b : a), vivos[0]);
    } else if (accion === TGT_EN_HIGH_EFF_ACTION) {
      pick = vivos.reduce((a, b) => (vidaEfectiva(b) < vidaEfectiva(a) ? b : a), vivos[0]);
    } else if (accion === TGT_EN_THREAT_ACTION) {
      pick = vivos.reduce((a, b) => (amenaza(b) > amenaza(a) ? b : a), vivos[0]);
    } else if (accion === TGT_EN_EE_ACTION) {
      pick = vivos.reduce((a, b) => (cargasEE(b) > cargasEE(a) ? b : a), vivos[0]);
    }
    return pick || foe;
  }

  function _seleccionarObjetivoAliadoML(u, reglas, deps) {
    if (!_modeloEntrenadoCon(u, TGT_AL_HERIDO_ACTION, reglas)) return null;
    let aliados = [];
    try {
      aliados = (typeof deps._aliadosVivosDe === "function"
        ? deps._aliadosVivosDe(u, reglas, true) : [u]) || [];
    } catch (e) { aliados = [u]; }
    aliados = aliados.filter(x => x && x.est && !x.est.caido);
    if (!aliados.some(x => x === u)) aliados.push(u);
    if (aliados.length < 2) return null;
    const claseId = _claseIdDe(u);
    if (!claseId) return null;
    const cat = obtenerCatalogoClase(claseId, deps, reglas);
    const mask = new Uint8Array(cat.nAct);
    for (const a of TARGET_AL_ACTIONS) {
      const i = cat.idToIdx ? cat.idToIdx[a] : -1;
      if (i != null && i >= 0) mask[i] = 1;
    }
    const meta = { mode: "target_al" };
    const obs = extractObs(u, null, reglas, deps, meta);
    const act = _decidir(claseId, obs, mask, reglas, meta, { u, foe: null, cat, deps });
    const accion = act >= 0 ? cat.actions[act] : null;
    const otros = aliados.filter(x => x !== u);
    let pick = otros.reduce((a, b) => (_psFracUnidad(b) < _psFracUnidad(a) ? b : a), otros[0]);
    if (accion === TGT_AL_CARRY_ACTION) {
      pick = otros.reduce((a, b) => (((b.d && b.d.psMax) || 0) > ((a.d && a.d.psMax) || 0) ? b : a), otros[0]);
    } else if (accion === TGT_AL_SELF_ACTION) {
      pick = u;
    } else if (accion === TGT_AL_LOW_RC_ACTION) {
      pick = aliados.reduce((a, b) => ((b.est.rc || 0) < (a.est.rc || 0) ? b : a), aliados[0]);
    }
    return pick || null;
  }

  // Ejecuta una acción aliada con el override `_aliadoObjetivoML` acotado.
  function _conObjetivoAliadoML(u, h, reglas, deps, fn) {
    if (!h || !HABS_OBJETIVO_ALIADO.has(h.id)) return fn();
    const aliado = _seleccionarObjetivoAliadoML(u, reglas, deps);
    if (!aliado) return fn();
    const previo = u.est._aliadoObjetivoML;
    u.est._aliadoObjetivoML = aliado;
    try {
      return fn();
    } finally {
      u.est._aliadoObjetivoML = previo != null ? previo : null;
    }
  }

  function ejecutarAccionTurno(u, foe, actionIdx, cat, mapaHab, reglas, log, deps, usadasTurno) {
    // Aceleración (Cronomante): consume la AS extra pendiente concedida.
    if ((u.est.asExtraPendiente || 0) > 0 && !u.est.acciones.as) {
      u.est.asExtraPendiente = Math.max(0, (u.est.asExtraPendiente || 0) - 1);
      u.est.acciones.as = true;
      log.push(`${u.pj.nombre}: Aceleración concede una AS adicional`);
    }
    if (actionIdx === 0) return { done: true, attacked: false };
    const acc = u.est.acciones;
    if (actionIdx === 1) {
      const arma = deps.armaDePJ(u.pj);
      // Wave 4 (detonación): recarga seamless con 1 AS (no gasta AP). El turno
      // continúa para disparar con la AP restante en el siguiente paso.
      if (u.est && u.est.armaNecesitaRecarga) {
        if (!acc.as) return { done: true, attacked: false };
        acc.as = false;
        u.est.armaNecesitaRecarga = false;
        log.push(`${u.pj.nombre}: recarga ${(arma && arma.tipoArma) || "arma"} (AS)`);
        return { done: false, attacked: false };
      }
      const baseTarget = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      // 10a. Objetivo enemigo ML (target_en): manda sobre el targeting canónico.
      const target = _seleccionarObjetivoEnemigoML(u, baseTarget, reglas, deps);
      const pos = deps.opcionesAtaqueCarbon(u, target, reglas, arma);
      const cargaTrained = _modeloEntrenadoCon(u, ATK_CARGA_ACTION, reglas);
      if (!pos.alcanza && cargaTrained) return { done: false, attacked: false };
      if (!pos.alcanza && acc.ap && deps.accionCargaCarbon) {
        const carga = deps.accionCargaCarbon(u, target, reglas, log);
        return { done: false, attacked: Boolean(carga && carga.ataque) };
      }
      // Retaguardia (Canon 0.14): decisión EV antes de consumir AP/AS. Si la
      // acción se gasta en flanquear, el ataque restante sale desde espalda.
      // Wave 7: con FLANK_* entrenado, el ML decide el flanqueo explícitamente.
      if (!_modeloEntrenadoCon(u, FLANK_AS_ACTION, reglas)
        && typeof deps.debeFlanquearAntesDeAtacar === "function") {
        const planFlan = deps.debeFlanquearAntesDeAtacar(u, target, reglas);
        if (planFlan === "as" && typeof deps.intentarFlanqueoAS === "function") {
          deps.intentarFlanqueoAS(u, target, reglas, log);
        } else if (planFlan === "ap" && typeof deps.flanqueoAseguradoAP === "function") {
          deps.flanqueoAseguradoAP(u, target, reglas, log);
        }
      }
      let usaAP = false, esExtra = false;
      const extraTrained = _modeloEntrenadoCon(u, ATK_EXTRA_AP_ACTION, reglas);
      if (acc.ap) { acc.ap = false; usaAP = true; }
      else if (acc.apExtra && !extraTrained) { acc.apExtra = false; usaAP = true; esExtra = true; }
      else if (acc.as) {
        if (reglas && reglas.modoCarbon && reglas.arquetiposRCCarbon !== false
          && typeof deps.arquetipoRCDe === "function" && deps.arquetipoRCDe(u, reglas) === "Especialista"
          && !_modeloEntrenadoCon(u, SINTONIZAR_AS_ACTION, reglas)
          && u.est.rc < Math.min(u.d.rcMax, 5) && target && target.est.ps > 45
          && deps.habilidadesConocidas(u).some(h => h && h.activa && deps.rcDeCoste(h) >= 1 && deps.rcDeCoste(h) > u.est.rc)) {
          deps.sintonizarEspecialista(u, "as", reglas, log);
          return { done: false, attacked: false };
        }
        acc.as = false;
      }
      else return { done: true, attacked: false };
      const r = deps.resolverAtaque(u, target, {
        defensa: "auto", esAS: !usaAP, accion: usaAP ? (esExtra ? "extra" : "ap") : "as",
        aplicaEE: deps.firmaAplicable(u),
      }, reglas, usaAP ? "ml:ap" : "ml:as");
      log.push(...(r.log || []));
      return { done: false, attacked: true };
    }
    if (actionIdx === 2) {
      const maxAAFT = deps.maxAATurnoDe(u, reglas);
      const puedeFundicion = !acc.as && deps.pasivaSimDe && deps.pasivaSimDe(u, "fundicionTemporal") > 0
        && !u.est.fundicionUsada && u.est.rc >= 1
        && (u.est.aaUsadas || 0) < maxAAFT;
      if (puedeFundicion) {
        deps.gastarRC(u, 1, log, "Fundición Temporal (AS)");
        u.est.fundicionUsada = true;
        u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
        acc.as = true;
        log.push("Fundición Temporal: acción AS adicional");
        return { done: false, attacked: false };
      }
      const gasto = (u.est.buffs && u.est.buffs.aguanteGratis) ? 0 : deps.costeAACarbon(u, reglas, "as");
      if (u.est.ag <= gasto) return { done: false, attacked: false };
      if (gasto > 0) {
        u.est.ag -= gasto;
        u.est.stats.agGastado += gasto;
      }
      u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
      u.est.aaSec20 = (u.est.aaSec20 || 0) + 1;
      u.est.expuesto = u.est.ag <= 0;
      acc.as = true;
      log.push(`${u.pj.nombre} compra AA AS (−${gasto} AG, ${u.est.ag} AG)`);
      return { done: false, attacked: false };
    }
    if (actionIdx === 3) {
      const gasto = (u.est.buffs && u.est.buffs.descuentoFlujoAP)
        ? u.est.buffs.descuentoFlujoAP * _multAturdCarbon(reglas, deps, u)
        : deps.costeAACarbon(u, reglas, "ap");
      if (u.est.buffs && u.est.buffs.descuentoFlujoAP) delete u.est.buffs.descuentoFlujoAP;
      // Fundición Temporal ★: compra la AP con 3 RC cuando el AG no alcanza.
      const maxAAFTAP = deps.maxAATurnoDe(u, reglas);
      const puedeFundicionAP = !acc.ap && deps.pasivaSimDe
        && deps.pasivaSimDe(u, "fundicionTemporal") > 0
        && !u.est.fundicionUsadaAP && u.est.rc >= 3
        && (u.est.aaUsadas || 0) < maxAAFTAP;
      if (puedeFundicionAP && (u.est.ag <= gasto || u.est.rc >= 6)) {
        deps.gastarRC(u, 3, log, "Fundición Temporal (AP)");
        u.est.fundicionUsadaAP = true;
        u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
        acc.ap = true;
        log.push(`${u.pj.nombre} compra AA AP con Fundición Temporal (3 RC)`);
        return { done: false, attacked: false };
      }
      if (u.est.ag <= gasto) return { done: false, attacked: false };
      u.est.ag -= gasto;
      u.est.stats.agGastado += gasto;
      u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
      u.est.aaPrincipal60 = (u.est.aaPrincipal60 || 0) + 1;
      u.est.expuesto = u.est.ag <= 0;
      acc.ap = true;
      log.push(`${u.pj.nombre} compra AA AP (−${gasto} AG, ${u.est.ag} AG)`);
      return { done: false, attacked: false };
    }

    const id = cat.actions[actionIdx];
    if (id === ZONAL_ACTION) {
      if (typeof deps.puedeAtaqueZonalCarbon !== "function"
        || typeof deps.ejecutarAtaqueZonalCAC !== "function") {
        return { done: true, attacked: false };
      }
      const vivosZ = typeof deps._enemigosVivosDe === "function"
        ? deps._enemigosVivosDe(u, foe, reglas) : [foe];
      const targetZ = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      if (!targetZ || targetZ.est.caido
        || !deps.puedeAtaqueZonalCarbon(u, vivosZ, reglas)) {
        return { done: false, attacked: false };
      }
      const resZ = deps.ejecutarAtaqueZonalCAC(u, targetZ, vivosZ, {}, reglas, log, "ml:zonal");
      return { done: false, attacked: Boolean(resZ && resZ.length) };
    }
    if (id === SINTONIZAR_AS_ACTION) {
      deps.sintonizarEspecialista(u, "as", reglas, log);
      return { done: false, attacked: false };
    }
    if (id === SINTONIZAR_AP_ACTION) {
      deps.sintonizarEspecialista(u, "ap", reglas, log);
      return { done: false, attacked: false };
    }
    // ══════════════════════════════════════════════════════════════════════
    // Wave 7: ejecución de las acciones tácticas explícitas.
    // ══════════════════════════════════════════════════════════════════════
    if (id === FLANK_AS_ACTION || id === FLANK_AP_ACTION) {
      const baseTF = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      const targetF = _seleccionarObjetivoEnemigoML(u, baseTF, reglas, deps);
      const fnFlank = id === FLANK_AS_ACTION ? deps.intentarFlanqueoAS : deps.flanqueoAseguradoAP;
      if (typeof fnFlank !== "function" || !targetF || targetF.est.caido) {
        return { done: false, attacked: false };
      }
      fnFlank(u, targetF, reglas, log);
      return { done: false, attacked: false };
    }
    if (id === MOVE_KITE_ACTION || id === MOVE_APPROACH_ACTION) {
      if (typeof deps.ejecutarMovimientoTacticoCarbon !== "function") {
        return { done: false, attacked: false };
      }
      deps.ejecutarMovimientoTacticoCarbon(u, foe,
        id === MOVE_KITE_ACTION ? "kite" : "approach", reglas, log);
      return { done: false, attacked: false };
    }
    if (id === ATK_CARGA_ACTION) {
      if (!deps.accionCargaCarbon || !acc.ap || !foe || foe.est.caido) {
        return { done: false, attacked: false };
      }
      const baseTC = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      const targetC = _seleccionarObjetivoEnemigoML(u, baseTC, reglas, deps);
      const carga = deps.accionCargaCarbon(u, targetC, reglas, log, { forzarCargado: true });
      return { done: false, attacked: Boolean(carga && carga.ataque) };
    }
    if (id === ATK_EXTRA_AP_ACTION) {
      if (!acc.apExtra || !foe || foe.est.caido) return { done: false, attacked: false };
      acc.apExtra = false;
      const baseTE = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      const targetE = _seleccionarObjetivoEnemigoML(u, baseTE, reglas, deps);
      const rExtra = deps.resolverAtaque(u, targetE, {
        defensa: "auto", esAS: false, accion: "extra",
        aplicaEE: deps.firmaAplicable(u),
      }, reglas, "ml:extra");
      if (log && rExtra && Array.isArray(rExtra.log)) log.push(...rExtra.log);
      return { done: false, attacked: true };
    }
    if (id === TORRETA_ATK_ACTION) {
      const maxAATor = deps.maxAATurnoDe(u, reglas);
      if (!u.est.torretaActiva || u.est.torretaDisparadaTurno
        || (u.est.aaUsadas || 0) >= maxAATor || !foe || foe.est.caido) {
        return { done: false, attacked: false };
      }
      u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
      u.est.torretaDisparadaTurno = true;
      const baseTT = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      const targetTor = _seleccionarObjetivoEnemigoML(u, baseTT, reglas, deps);
      const rTor = deps.resolverAtaque(u, targetTor, {
        defensa: "auto", accion: "ap", tipoDano: "electrico", perfil: [20, 45, 20], esReaccion: true,
      }, reglas, "ml:torreta");
      log.push(`Torreta de Hombro dispara a ${targetTor.pj.nombre}: ${rTor.aAG + rTor.aPS} eléctrico`);
      return { done: false, attacked: true };
    }
    if (id === TANDEM_ATK_ACTION) {
      if (!foe || foe.est.caido || typeof deps.pasivaSimDe !== "function"
        || !deps.pasivaSimDe(u, "tandemFamiliar")) {
        return { done: false, attacked: false };
      }
      _dispararTandemSiAplica(u, foe, reglas, log, deps);
      return { done: false, attacked: true };
    }
    if (id === COLMENA_ATK_ACTION) {
      if (typeof deps.ejecutarAtaquesPresenciasCarbon !== "function") {
        return { done: false, attacked: false };
      }
      deps.ejecutarAtaquesPresenciasCarbon(u, foe, reglas, log, "ml", "ml");
      u.est.colmenaUsadaTurno = true;
      return { done: false, attacked: true };
    }
    if (id === FUNDICION_AS_ACTION) {
      // Solo se compra la AS con 1 RC (la máscara ya exige !acc.as).
      if (acc.as) return { done: false, attacked: false };
      if (u.est.rc < 1) return { done: false, attacked: false };
      deps.gastarRC(u, 1, log, "Fundición Temporal (AS)");
      u.est.fundicionUsada = true;
      u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
      acc.as = true;
      log.push("Fundición Temporal: acción AS adicional");
      return { done: false, attacked: false };
    }
    if (id === FUNDICION_AP_ACTION) {
      if (acc.ap || u.est.fundicionUsadaAP || u.est.rc < 3) {
        return { done: false, attacked: false };
      }
      deps.gastarRC(u, 3, log, "Fundición Temporal (AP)");
      u.est.fundicionUsadaAP = true;
      u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
      acc.ap = true;
      log.push(`${u.pj.nombre} compra AA AP con Fundición Temporal (3 RC)`);
      return { done: false, attacked: false };
    }
    {
      const mSob = /^SOBRECARGA_([123])$/.exec(id);
      if (mSob) {
        const nSob = Number(mSob[1]);
        const hSob = (deps.habilidadesConocidas ? deps.habilidadesConocidas(u, reglas) : [])
          .find(x => x && x.sim && x.sim.recuperaAGPorRC);
        if (!hSob || !acc.as || u.est.rc < nSob || u.est.ag >= u.d.agMax) {
          return { done: false, attacked: false };
        }
        deps.usarRecuperaAG(u, hSob, nSob, reglas, log);
        return { done: false, attacked: false };
      }
      const mRef = /^REFUERZO_EST_([123])$/.exec(id);
      if (mRef) {
        const nRef = Number(mRef[1]);
        const hRef = (deps.habilidadesConocidas ? deps.habilidadesConocidas(u, reglas) : [])
          .find(x => x && x.refuerzoEstadoPorRC);
        if (!hRef || u.est.refuerzoEstado || u.est.rc < nRef) {
          return { done: false, attacked: false };
        }
        deps.usarRefuerzoEstado(u, hRef, nRef, log);
        return { done: false, attacked: false };
      }
    }

    const h = mapaHab.get(id);
    if (!h) return { done: true, attacked: false };
    usadasTurno.add(h.id);

    if (h.sim && h.sim.recuperaAGPorRC) {
      const faltaAG = Math.max(0, (u.d && u.d.agMax ? u.d.agMax : 100) - (u.est.ag || 0));
      const recup = Math.max(10, (u.d && u.d.recup) || 20);
      const rcNeces = faltaAG >= recup * 3 ? 3 : (faltaAG >= recup * 2 ? 2 : 1);
      const rcUse = Math.max(1, Math.min(h.sim.maxRC || 3, u.est.rc, rcNeces));
      deps.usarRecuperaAG(u, h, rcUse, reglas, log);
      return { done: false, attacked: false };
    }
    if (h.refuerzoEstadoPorRC) {
      deps.usarRefuerzoEstado(u, h, 1, log);
      return { done: false, attacked: false };
    }
    if (h.sim && h.sim.buff && !h.dano) {
      return _conObjetivoAliadoML(u, h, reglas, deps, () => {
        deps.usarBuff(u, h, log, foe, reglas);
        return { done: false, attacked: false };
      });
    }
    if (h.dano) {
      const baseTH = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      // 10a. Target enemigo ML también para habilidades dañinas/debuff.
      const targetH = _seleccionarObjetivoEnemigoML(u, baseTH, reglas, deps);
      if (!targetH || targetH.est.caido) return { done: false, attacked: false };
      return _conObjetivoAliadoML(u, h, reglas, deps, () => {
        const r = deps.ejecutarAtaqueHabilidad(u, targetH, h, reglas, log, { preferAP: Boolean(acc.ap) });
        return { done: false, attacked: Boolean(r) };
      });
    }
    return _conObjetivoAliadoML(u, h, reglas, deps, () => {
      deps.usarUtilidadHabilidad(u, foe, h, reglas, log);
      return { done: false, attacked: false };
    });
  }

  function _decidir(claseId, obs, mask, reglas, meta, ctx) {
    if (reglas && typeof reglas._pilotoMLHook === "function") {
      const r = reglas._pilotoMLHook(claseId, obs, mask, meta, ctx);
      if (r !== -2 && r !== undefined) return r;
    }
    const modelo = cargarModelo(claseId, reglas && reglas.mlPesosDir);
    if (!modelo) return -1;
    const cat = ctx && ctx.cat;
    if (!cat || !cat.idToIdx || !Array.isArray(modelo.actions)) {
      return forwardArgmax(modelo, obs, mask);
    }
    // Mapeo por NOMBRE: un modelo antiguo solo puede elegir las acciones que
    // conoce; ATK_ZONAL (o cualquier acción nueva) se enmascara sin desplazar
    // ningún logit ni provocar errores de dimensión.
    const maskModelo = new Uint8Array(modelo.nAct);
    for (let i = 0; i < modelo.nAct; i++) {
      const accion = modelo.actions[i];
      // Acciones cola añadidas por compatibilidad pero no entrenadas: nunca
      // deben dispararse con logits a cero.
      if (TAIL_ACTIONS.indexOf(accion) >= 0
        && !(modelo.trainedActions && modelo.trainedActions.has(accion))) {
        maskModelo[i] = 0;
        continue;
      }
      const idxCat = cat.idToIdx[accion];
      maskModelo[i] = idxCat != null && mask[idxCat] ? 1 : 0;
    }
    const idxModelo = forwardArgmax(modelo, obs, maskModelo);
    const idxCat = cat.idToIdx[modelo.actions[idxModelo]];
    return idxCat != null ? idxCat : -1;
  }

  function tieneModeloDisponible(u, reglas) {
    if (reglas && typeof reglas._pilotoMLHook === "function") return true;
    const cl = _claseIdDe(u);
    if (!cl) return false;
    return Boolean(cargarModelo(cl, reglas && reglas.mlPesosDir));
  }

  // ── 1. Defensa reactiva ML ───────────────────────────────────────────────
  function elegirDefensa(def, atk, opts, reglas, deps) {
    const claseId = _claseIdDe(def);
    if (!claseId) return null;
    // El contraataque se decide por separado (`elegirContraataque`); esta
    // elección solo cubre Esquivar/Desviar-Rebatir/Bloquear.
    const op = (deps.opcionesDefensa(def, opts, reglas) || []).filter(o => o && o.modo !== "contraataque");
    if (!op || !op.length) return { modo: "sin", pool: 0 };
    const cat = obtenerCatalogoClase(claseId, deps, reglas);
    const mask = new Uint8Array(cat.nAct);
    mask[0] = 1; // sin defensa
    // Wave 7: con DEF_REB/DEF_RES entrenados, Rebatir y Resistir tienen su
    // propio índice; con pesos antiguos se conserva el mapeo legacy a mask[5].
    const splitDef = _modeloConReaccionesSeparadas(def, reglas);
    const idxReb = cat.idToIdx ? cat.idToIdx[DEF_REB_ACTION] : -1;
    const idxRes = cat.idToIdx ? cat.idToIdx[DEF_RES_ACTION] : -1;
    let opEsq = null, opDesv = null, opDesvD = null, opReb = null, opRes = null, opBloq = null, maxPool = 0;
    for (let i = 0; i < op.length; i++) {
      const o = op[i];
      if (o.pool > maxPool) maxPool = o.pool;
      if (o.modo === "esquivar" && !opEsq) { opEsq = o; mask[4] = 1; }
      else if (o.modo === "desviar" || o.modo === "rebatir" || o.modo === "resistir") {
        if (!opDesv || o.pool > opDesv.pool) opDesv = o;
        if (o.modo === "desviar" && (!opDesvD || o.pool > opDesvD.pool)) opDesvD = o;
        if (o.modo === "rebatir" && (!opReb || o.pool > opReb.pool)) opReb = o;
        if (o.modo === "resistir" && (!opRes || o.pool > opRes.pool)) opRes = o;
        if (!splitDef) mask[5] = 1;
        else if (o.modo === "desviar") mask[5] = 1;
        else if (o.modo === "rebatir" && idxReb >= 0) mask[idxReb] = 1;
        else if (o.modo === "resistir" && idxRes >= 0) mask[idxRes] = 1;
      } else if (o.modo === "bloquear" && !opBloq) { opBloq = o; mask[6] = 1; }
    }
    const meta = {
      mode: "def",
      defPoolMax: maxPool,
      area: Boolean(opts && opts.area),
      destruyeInmunidad: Boolean(opts && opts.destruyeInmunidad),
    };
    const obs = extractObs(def, atk, reglas, deps, meta);
    const act = _decidir(claseId, obs, mask, reglas, meta, { u: def, foe: atk, opts, cat, deps, opEsq, opDesv, opBloq });
    if (act < 0) return null; // fallback a heurística
    if (act === 0) return { modo: "sin", pool: 0 };
    if (act === 4 && opEsq) return opEsq;
    if (splitDef) {
      if (act === idxReb && opReb) return opReb;
      if (act === idxRes && opRes) return opRes;
      if (act === 5 && opDesvD) return opDesvD;
    } else if (act === 5 && opDesv) return opDesv;
    if (act === 6 && opBloq) return opBloq;
    return op[0];
  }

  // ── 2. Contraataque ML ───────────────────────────────────────────────────
  function elegirContraataque(def, atk, reglas, deps) {
    const claseId = _claseIdDe(def);
    if (!claseId) return null;
    const cat = obtenerCatalogoClase(claseId, deps, reglas);
    const mask = new Uint8Array(cat.nAct);
    mask[0] = 1; // no contraatacar
    // 0.14 (Aturdimiento): el contraataque cuesta 2× (80 AG) en Carbono.
    const costeContraML = (reglas && reglas.costeContraataque != null ? reglas.costeContraataque : 0)
      * _multAturdCarbon(reglas, deps, def);
    // Wave 7: CONTRA_SI explícito cuando el modelo lo entrena; legacy idx=4.
    const splitContra = _modeloEntrenadoCon(def, CONTRA_SI_ACTION, reglas);
    const idxContra = cat.idToIdx ? cat.idToIdx[CONTRA_SI_ACTION] : -1;
    const puedeContra = (def.est.ag || 0) >= costeContraML;
    if (splitContra && idxContra >= 0) mask[idxContra] = puedeContra ? 1 : 0;
    else mask[4] = puedeContra ? 1 : 0;
    const meta = { mode: "contra" };
    const obs = extractObs(def, atk, reglas, deps, meta);
    const act = _decidir(claseId, obs, mask, reglas, meta, { u: def, foe: atk, cat, deps });
    if (act < 0) return null; // fallback a heurística
    if (splitContra && idxContra >= 0) return act === idxContra;
    return act === 4;
  }

  // ── 2b. Reacciones de habilidades [REAC] ML ─────────────────────────────
  function elegirReaccion(u, foe, candidatas, evento, reglas, deps) {
    const claseId = _claseIdDe(u);
    if (!claseId || !candidatas || !candidatas.length) return undefined;
    const cat = obtenerCatalogoClase(claseId, deps, reglas);
    const mask = new Uint8Array(cat.nAct);
    mask[0] = 1; // PASS (no gastar reacción)
    const idxToHab = new Map();
    let anyCand = false;
    for (let i = 0; i < candidatas.length; i++) {
      const h = candidatas[i];
      if (!h || !h.id) continue;
      // Wave 7: índice propio si el modelo activo entrenó esa reacción; los
      // pesos antiguos (trigger-only) conservan el fallback legacy idx = 4.
      let idx = -1;
      const reaccionEntrenada = (reglas && typeof reglas._pilotoMLHook === "function")
        ? true : _modeloTrainedAction(u, h.id, reglas);
      if (reaccionEntrenada && cat.idToIdx && cat.idToIdx[h.id] != null) {
        idx = cat.idToIdx[h.id];
      }
      if (idx < 0) idx = 4; // legacy: esquive_perfecto, cuerpo_fluido, prorroga
      if (!idxToHab.has(idx)) {
        mask[idx] = 1;
        idxToHab.set(idx, h);
        anyCand = true;
      }
    }
    if (!anyCand) return undefined;
    const meta = { mode: "reac", evento: evento || "reac" };
    const obs = extractObs(u, foe, reglas, deps, meta);
    const act = _decidir(claseId, obs, mask, reglas, meta, { u, foe, cat, idxToHab, deps, evento });
    if (act < 0) return undefined; // fallback a heurística
    if (act === 0) return null;    // PASS explícito de ML
    return idxToHab.get(act) || null;
  }

  // ── 3. Turno completo ML ─────────────────────────────────────────────────
  function _dispararTandemSiAplica(u, foe, reglas, log, deps) {
    if (u.est.familiarInvocadoUnaVez && (u.est.familiarInmunidades || 0) <= 0) u.est.familiarActivo = false;
    if (!deps.pasivaSimDe || !deps.pasivaSimDe(u, "tandemFamiliar")) return;
    const maxTandems = 1 + (u.est.familiaresExtra || 0);
    while (!u.est.caido && !u.est.expuesto && deps.familiarListo(u)
      && (u.est.tandemUsados || (u.est.tandemUsado ? 1 : 0)) < maxTandems) {
      foe = (foe && !foe.est.caido) ? foe : ((reglas && Array.isArray(reglas._rivalesGrupo) && reglas._rivalesGrupo.find(x => x && !x.est.caido)) || foe);
      if (!foe || foe.est.caido) break;
      const tandemN = u.est.tandemUsados || (u.est.tandemUsado ? 1 : 0);
      const sinergia = tandemN === 0 && deps.pasivaSimDe(u, "sinergiaFamiliar") > 0;
      const hFam = deps.habilidadesConocidas(u).find(deps.esInvocacionFamiliar) || null;
      const costeHabFam = Math.max(1, (deps.rcDeCoste && deps.rcDeCoste(hFam)) || 1);
      const costeBaseT = sinergia ? costeHabFam : (costeHabFam + 1);
      const costeT = deps._rcEfectivoCarbon ? deps._rcEfectivoCarbon(u, costeBaseT) : costeBaseT;
      const perfilFam = ((deps.perfilDeHabilidad && deps.perfilDeHabilidad(hFam)) || [40, 45, 40]).slice();
      const granEsp = !!(u.est.buffs && (u.est.buffs.granEspirituTurnos || 0) > 0);
      if (granEsp) { perfilFam[0] += 20; perfilFam[1] += 30; }
      const targetT = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      if (u.est.rc < costeT) break;
      deps.gastarRC(u, costeT, log, sinergia ? "Tándem familiar (Sinergia)" : "Tándem familiar");
      u.est.tandemUsado = true;
      u.est.tandemUsados = tandemN + 1;
      const golpe = deps.resolverAtaque(u, targetT, {
        defensa: "auto", distancia: 0, tipoDano: (hFam && hFam.tipoDano) || "arcano",
        perfil: perfilFam.slice(), aplicaEE: null, statPlusAtk: granEsp,
      }, reglas, "ml:tandem" + (tandemN + 1));
      log.push(`Tándem: el familiar golpea a ${targetT.pj.nombre} (${golpe.aAG + golpe.aPS} arcano)`);
      const golpeoFam = !!(golpe && !golpe.defendido && golpe.tier !== "fallo"
        && golpe.dano && !golpe.dano.inmunizado && (golpe.dano.trasDefensas || 0) > 0);
      if (golpeoFam && deps.pasivaSimDe(u, "transfusionAnimica") && deps.curarPS) {
        const cura = perfilFam[0] || 40;
        if ((u.est.aliados || 0) > 0) {
          if ((u.est.familiarInmunidades || 0) > 0) {
            u.est.familiarInmunidades--;
            u.est.stats.inmunidadesUsadas = (u.est.stats.inmunidadesUsadas || 0) + 1;
            if (u.est.familiarInmunidades <= 0) u.est.familiarActivo = false;
            deps.curarPS(u, cura, log, "Transfusión Anímica (aliado)");
          }
        } else {
          deps.curarPS(u, cura, log, "Transfusión Anímica");
        }
      }
    }
  }

  function _ejecutarTurnoInterno(u, foe, reglas, log, deps) {
    const claseId = _claseIdDe(u);
    if (!claseId) return null;
    if (u.est.caido || u.est.expuesto) return false;
    // Movimiento táctico canónico gratuito al inicio del turno (mismo que
    // turnoCarbonAcciones). Wave 7: con MOVE_KITE entrenado, el ML gobierna la
    // retirada; solo se permite el cierre inicial de hueco en rejilla.
    if (!foe.est.caido && deps.faseMovimientoCarbon) {
      let autoMov = true;
      if (_modeloEntrenadoCon(u, MOVE_KITE_ACTION, reglas)) {
        const rejilla = u.est.rejilla || (foe.est && foe.est.rejilla);
        let dist = 0;
        if (typeof deps.distanciaCasillasCarbon === "function" && u.est.pos && foe.est && foe.est.pos) {
          dist = deps.distanciaCasillasCarbon(u.est.pos, foe.est.pos);
        }
        autoMov = Boolean(rejilla && dist > 1);
      }
      if (autoMov) deps.faseMovimientoCarbon(u, foe, reglas, log);
    }
    if (u.est.caido || u.est.expuesto) return false;

    const cat = obtenerCatalogoClase(claseId, deps, reglas);
    const usadasTurno = new Set();
    let atacado = false;
    const MAX_STEPS = 14;
    function rivalVivo(actual) {
      if (actual && !actual.est.caido) return actual;
      if (reglas && Array.isArray(reglas._rivalesGrupo)) {
        const vivo = reglas._rivalesGrupo.find(x => x && !x.est.caido);
        if (vivo) return vivo;
      }
      return actual;
    }

    // Torreta automática (Prototipos de Robótica): 0 AG, 1 slot AA.
    const maxAAIni = deps.maxAATurnoDe(u, reglas);
    // Wave 7: con TORRETA_ATK entrenado, el ML decide el disparo (no auto).
    if (u.est.torretaActiva && (u.est.aaUsadas || 0) < maxAAIni && foe && !foe.est.caido
      && !_modeloEntrenadoCon(u, TORRETA_ATK_ACTION, reglas)) {
      u.est.aaUsadas = (u.est.aaUsadas || 0) + 1;
      const targetTor = deps.objetivoAtaqueDe ? deps.objetivoAtaqueDe(u, foe, reglas) : foe;
      const rTor = deps.resolverAtaque(u, targetTor, {
        defensa: "auto", accion: "ap", tipoDano: "electrico", perfil: [20, 45, 20], esReaccion: true,
      }, reglas, "ml:torreta");
      log.push(`Torreta de Hombro dispara a ${targetTor.pj.nombre}: ${rTor.aAG + rTor.aPS} eléctrico`);
      atacado = true;
    }

    for (let paso = 0; paso < MAX_STEPS; paso++) {
      foe = rivalVivo(foe);
      if (u.est.caido || !foe || foe.est.caido || u.est.expuesto) break;
      const { mask, mapaHab } = legalMaskTurno(u, foe, reglas, deps, cat, usadasTurno, paso, atacado);
      let legales = 0, unica = 0;
      for (let i = 0; i < cat.nAct; i++) {
        if (mask[i]) { legales++; unica = i; }
      }
      if (legales <= 1 && unica === 0) break;

      const meta = { mode: "turn", paso };
      const obs = extractObs(u, foe, reglas, deps, meta);
      const act = _decidir(claseId, obs, mask, reglas, meta, { u, foe, cat, mapaHab, deps, usadasTurno, paso });
      if (act < 0) return null;
      if (act === 0) break;
      const r = ejecutarAccionTurno(u, foe, act, cat, mapaHab, reglas, log, deps, usadasTurno);
      if (r.attacked) {
        atacado = true;
        // Wave 7: con TANDEM_ATK entrenado, el Tándem es una acción explícita.
        if (!_modeloEntrenadoCon(u, TANDEM_ATK_ACTION, reglas)) {
          _dispararTandemSiAplica(u, foe, reglas, log, deps);
        }
      }
      if (r.done) break;
    }
    return atacado;
  }

  // Cierra el turno canónico (caducidad de EE al final del siguiente turno)
  // solo cuando el piloto resolvió el turno. Si devuelve `null`, el motor cae
  // a su ruta heurística y será ella quien cierre el turno.
  function ejecutarTurno(u, foe, reglas, log, deps) {
    // Prisión: el forcejeo ocurre justo después de inicioTurno (que ya resolvió
    // el motor) y antes de cualquier acción ML. Si no rompe la prisión, pierde
    // el turno y se cierra con finTurno como cualquier turno resuelto.
    if (deps && typeof deps.resolverPrisionAlInicioTurno === "function"
      && deps.resolverPrisionAlInicioTurno(u, reglas, log)) {
      if (typeof deps.finTurno === "function") deps.finTurno(u, reglas, log);
      return false;
    }
    const res = _ejecutarTurnoInterno(u, foe, reglas, log, deps);
    if (res !== null) {
      // Movimiento de Colmena: las presencias extra atacan al cerrar el turno.
      // Wave 7: con COLMENA_ATK entrenado, el ataque es una acción explícita.
      if (deps && typeof deps.ejecutarAtaquesPresenciasCarbon === "function"
        && !_modeloEntrenadoCon(u, COLMENA_ATK_ACTION, reglas)) {
        deps.ejecutarAtaquesPresenciasCarbon(u, foe, reglas, log, "ml", "ml");
      }
      if (deps && typeof deps.finTurno === "function") deps.finTurno(u, reglas, log);
    }
    return res;
  }

  const API = {
    OBS_DIM,
    CLASES_TODAS,
    FIXED_ACTIONS,
    FIXED_COUNT,
    ZONAL_ACTION,
    ATK_ZONAL: ZONAL_ACTION,
    SINTONIZAR_AS_ACTION,
    SINTONIZAR_AP_ACTION,
    SINTONIZAR_AS: SINTONIZAR_AS_ACTION,
    SINTONIZAR_AP: SINTONIZAR_AP_ACTION,
    FLANK_AS_ACTION, FLANK_AS: FLANK_AS_ACTION,
    FLANK_AP_ACTION, FLANK_AP: FLANK_AP_ACTION,
    MOVE_KITE_ACTION, MOVE_KITE: MOVE_KITE_ACTION,
    MOVE_APPROACH_ACTION, MOVE_APPROACH: MOVE_APPROACH_ACTION,
    ATK_CARGA_ACTION, ATK_CARGA: ATK_CARGA_ACTION,
    DEF_REB_ACTION, DEF_REB: DEF_REB_ACTION,
    DEF_RES_ACTION, DEF_RES: DEF_RES_ACTION,
    CONTRA_SI_ACTION, CONTRA_SI: CONTRA_SI_ACTION,
    FUNDICION_AS_ACTION, FUNDICION_AS: FUNDICION_AS_ACTION,
    FUNDICION_AP_ACTION, FUNDICION_AP: FUNDICION_AP_ACTION,
    TORRETA_ATK_ACTION, TORRETA_ATK: TORRETA_ATK_ACTION,
    TANDEM_ATK_ACTION, TANDEM_ATK: TANDEM_ATK_ACTION,
    COLMENA_ATK_ACTION, COLMENA_ATK: COLMENA_ATK_ACTION,
    ATK_EXTRA_AP_ACTION, ATK_EXTRA_AP: ATK_EXTRA_AP_ACTION,
    SOBRECARGA_1_ACTION, SOBRECARGA_1: SOBRECARGA_1_ACTION,
    SOBRECARGA_2_ACTION, SOBRECARGA_2: SOBRECARGA_2_ACTION,
    SOBRECARGA_3_ACTION, SOBRECARGA_3: SOBRECARGA_3_ACTION,
    REFUERZO_EST_1_ACTION, REFUERZO_EST_1: REFUERZO_EST_1_ACTION,
    REFUERZO_EST_2_ACTION, REFUERZO_EST_2: REFUERZO_EST_2_ACTION,
    REFUERZO_EST_3_ACTION, REFUERZO_EST_3: REFUERZO_EST_3_ACTION,
    TGT_EN_LOW_PS_ACTION, TGT_EN_LOW_PS: TGT_EN_LOW_PS_ACTION,
    TGT_EN_HIGH_EFF_ACTION, TGT_EN_HIGH_EFF: TGT_EN_HIGH_EFF_ACTION,
    TGT_EN_THREAT_ACTION, TGT_EN_THREAT: TGT_EN_THREAT_ACTION,
    TGT_EN_EE_ACTION, TGT_EN_EE: TGT_EN_EE_ACTION,
    TGT_AL_HERIDO_ACTION, TGT_AL_HERIDO: TGT_AL_HERIDO_ACTION,
    TGT_AL_CARRY_ACTION, TGT_AL_CARRY: TGT_AL_CARRY_ACTION,
    TGT_AL_SELF_ACTION, TGT_AL_SELF: TGT_AL_SELF_ACTION,
    TGT_AL_LOW_RC_ACTION, TGT_AL_LOW_RC: TGT_AL_LOW_RC_ACTION,
    REACTION_SPLIT_SENTINEL,
    TARGET_EN_ACTIONS, TARGET_AL_ACTIONS, HABS_OBJETIVO_ALIADO,
    TAIL_ACTIONS,
    _seleccionarObjetivoEnemigoML,
    _seleccionarObjetivoAliadoML,
    _modeloEntrenadoCon,
    _modeloTrainedAction,
    _modeloConReaccionesSeparadas,
    cargarModelo,
    limpiarCacheModelos,
    obtenerCatalogoClase,
    extractObs,
    legalMaskTurno,
    _puedeUsarHabilidadTurno,
    ejecutarAccionTurno,
    forwardArgmax,
    tieneModeloDisponible,
    elegirDefensa,
    elegirContraataque,
    elegirReaccion,
    ejecutarTurno,
  };

  if (typeof module === "object" && module && module.exports) module.exports = API;
  if (root) root.SOTS_PILOTO_ML = API;
})(typeof globalThis !== "undefined" ? globalThis : this);
