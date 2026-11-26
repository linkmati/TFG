let RNG = Math.random;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function semilla(s) { RNG = mulberry32(s | 0); }

function d6() { return 1 + Math.floor(RNG() * 6); }

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function escalon(poder) { return clamp(Math.ceil(poder / 2), 1, 5); }

// Sistema de puntos canónico 0.14 (docs/08_Sistema_Puntos_Canonico.md).
// Deriva las seis columnas canónicas a partir de los puntos de clase.
// Es una función pura de referencia: no interviene en las rutas legacy de
// `derivados`/`crearUnidad`, que siguen usando `clase.base` o sus fórmulas.
function statsFromPts(psPt, rsPt, agPt, rcPt) {
  const psPtN = Number(psPt) || 0;
  const rsPtN = Number(rsPt) || 0;
  const agPtN = Number(agPt) || 0;
  const rcPtN = Math.max(0, Number(rcPt) || 0);
  const ps = Math.floor(50 + 50 * psPtN);
  const rs = Math.floor(30 * rsPtN);
  const ag = Math.floor(90 + 10 * agPtN);
  const rcMax = rcPtN <= 2 ? 6 : rcPtN <= 4 ? 9 : 12;
  const rcAnima10 = rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21;
  const rcPasivo = Math.floor(rcPtN / 2);
  const extraPs = 2 * psPtN + 2;
  const extraAg = agPtN + 2;
  return { ps, rs, ag, rcMax, rcAnima10, rcPasivo, extraPs, extraAg };
}

function ecsDe(poder) { return ANIMA_ECS[clamp(poder, 1, 10)]; }

function tirar(n, op, reglas) {
  op = op || {};
  n = Math.max(0, Math.floor(n));
  const v = Math.max(0, (op.ventaja || 0) - (op.desventaja || 0));
  const d = Math.max(0, (op.desventaja || 0) - (op.ventaja || 0));
  const umbral = op.umbral != null ? op.umbral : reglas.umbralExito;
  const statPlus = op.statPlus != null ? op.statPlus : reglas.permiteStatPlus;
  const esExito = x => x >= umbral || (statPlus && x === 3);
  const dados = [];
  for (let i = 0; i < n; i++) dados.push(d6());
  for (let i = 0; i < v; i++) {
    const idx = dados.findIndex(x => !esExito(x));
    if (idx >= 0) dados[idx] = d6();
  }
  for (let i = 0; i < d; i++) {
    const idx = dados.findIndex(x => esExito(x));
    if (idx >= 0) dados[idx] = d6();
  }
  let exitos = 0, seises = 0;
  for (const x of dados) { if (esExito(x)) exitos++; if (x === 6) seises++; }
  return { n, dados, exitos, seises };
}

function repartirUniforme(total, restoA) {
  const each = Math.floor(total / 9 / 5) * 5;
  const split = {};
  TIPOS_DANO_LISTA.forEach(t => split[t] = each);
  split[restoA || "cortante"] += total - each * 9;
  return split;
}

// ── Progresión por ÁNIMA (single-class 0-9) ────────────────────────────
function esModoAnima(pj) {
  return !!pj && !pj.enemigo && pj.anima != null && !!pj.clase && !!pj.clase.anima && !!pj.clase.base;
}

function gateAnima(clase, cat) {
  const gates = (clase && clase.anima && clase.anima.gates) || { t2: 4, t3: 9 };
  if (cat === "t2") return gates.t2;
  if (cat === "t3") return gates.t3;
  return 0;
}

function habilidadDesbloqueada(h, anima, clase) {
  if (!h) return false;
  const a = Math.max(0, Math.floor(Number(anima) || 0));
  return a >= gateAnima(clase, h.cat || "nativa");
}

// Derivados de clase en modo Ánima. Acepta (base, anima) y, opcionalmente,
// la clase para leer sus tracks; si falta, usa la config de TORMENTA.
function derivadosPorAnima(base, anima, clase) {
  const cfg = (clase && clase.anima) || (CLASES.find(c => c.anima) || {}).anima || {};
  const rc = cfg.rc || {};
  const porPunto = cfg.porPunto || { ps: 8, ag: 5 };
  const a = clamp(Math.floor(Number(anima) || 0), 0, 10);
  const idx = Math.min(a, 9);
  const maxPorAnima = rc.maxPorAnima || [6, 6, 6, 9, 9, 12, 12, 12, 12, 12];
  const regenPorAnima = rc.regenPorAnima || [0, 0, 1, 1, 2, 2, 3, 3, 3, 3];
  let rcMax = maxPorAnima[idx] != null ? maxPorAnima[idx] : 12;
  const rcRegen = regenPorAnima[idx] || 0;
  let rcInicial;
  if (a === 10) {
    // TODO: Ánima 10 = multiclase (FUERA de scope). Regla: +3/+6/+9 al máximo
    // según el track actual (6→9, 9→15, 12→21); el corebook lo sitúa en 11.
    rcMax += (rc.bonoMaxAnima10 && rc.bonoMaxAnima10[rcMax]) || 0;
    rcInicial = Math.floor(rcMax / 3);
  } else {
    const inicialPorAnima = rc.inicialPorAnima || [];
    rcInicial = inicialPorAnima[a] != null ? inicialPorAnima[a] : Math.floor(rcMax / 3);
  }
  return {
    anima: a,
    psMax: (base.ps || 0) + porPunto.ps * a,
    agMax: (base.ag || 0) + porPunto.ag * a,
    rsTotal: base.rs != null ? base.rs : 60,
    rcMax,
    rcRegen,
    rcInicial,
  };
}

function derivados(pj, reglas) {
  if (pj.enemigo) {
    const rsSplit = pj.rsSplit || repartirUniforme(pj.rsTotal || 0, "cortante");
    let blindaje;
    if (typeof pj.blindaje === "number") blindaje = repartirUniforme(pj.blindaje, "cortante");
    else {
      blindaje = {};
      TIPOS_DANO_LISTA.forEach(t => blindaje[t] = 0);
      Object.assign(blindaje, pj.blindaje || {});
    }
    const umbral = Math.max(1, reglas.umbralVidaPorCON * (pj.atrs.CON || 0) + reglas.umbralVidaPorPoder * (pj.poder || 0));
    return {
      psMax: pj.ps, agMax: pj.ag, rsTotal: pj.rsTotal, rsSplit, blindaje, umbral,
      rcMax: Math.max(0, pj.rcTurno * 3) || 0,
      recup: Math.max(1, Math.round(pj.ag * reglas.recuperacionPct / 100)),
      rcRenta: pj.rcTurno || 0,
      // Los AZ con rcTurno > 0 usan la misma economía de RC (inicial/regen).
      rcRegen: pj.rcTurno || 0,
    };
  }
  const clase = pj.clase;
  if (clase && clase.base) {
    const rsSplit = Object.assign({}, clase.resistencias || {});
    TIPOS_DANO_LISTA.forEach(t => { if (rsSplit[t] == null) rsSplit[t] = 0; });
    if (pj.rsSplit) Object.assign(rsSplit, pj.rsSplit);
    const arm = ARMADURAS.find(a => a.id === pj.armaduraId) || ARMADURAS[0];
    const blindaje = { cortante: 0, perforante: 0, contundente: 0, fuego: 0, hielo: 0, electrico: 0, quimico: 0, arcano: 0, psiquico: 0 };
    for (const t of TIPOS_DANO_LISTA) blindaje[t] = arm.blindaje[t] || 0;
    const umbral = Math.max(1, reglas.umbralVidaPorCON * (pj.atrs.CON || 0) + reglas.umbralVidaPorPoder * pj.poder);
    const rsPerfilTotal = TIPOS_DANO_LISTA.reduce((s, t) => s + rsSplit[t], 0);

    if (esModoAnima(pj)) {
      const a = derivadosPorAnima(clase.base, pj.anima, clase);
      return {
        psMax: a.psMax, agMax: a.agMax, rsTotal: a.rsTotal, rsSplit, blindaje, umbral,
        rcMax: a.rcMax, rcRegen: a.rcRegen, rcInicial: a.rcInicial,
        rcRenta: a.rcRegen,
        recup: Math.max(1, Math.round(a.agMax * reglas.recuperacionPct / 100)),
        rsPerfilTotal,
        anima: a.anima,
      };
    }

    // Fallback legacy: sin `anima`, se mantiene la derivación por nivel.
    const nivel = Math.max(1, pj.nivel || 1);
    const psMax = clase.base.ps + (clase.porNivel && clase.porNivel.ps || 0) * (nivel - 1);
    const agMax = clase.base.ag + (clase.porNivel && clase.porNivel.ag || 0) * (nivel - 1);
    const rcMax = clase.base.rc + (clase.porNivel && clase.porNivel.rc || 0) * (nivel - 1);
    const rcRenta = reglas.rcRentaPorEscalon ? escalon(pj.poder) : reglas.rcRentaBase;
    return {
      psMax, agMax, rsTotal: clase.base.rs, rsSplit, blindaje, umbral, rcMax,
      recup: Math.max(1, Math.round(agMax * reglas.recuperacionPct / 100)),
      rcRenta,
      rsPerfilTotal,
    };
  }
  const ecs = ecsDe(pj.poder);
  const pts = pj.pts;
  const psMax = (pts.ps + 1) * (50 + 2 * ecs);
  const agMax = (90 + 10 * pts.ag) + (pts.ag + 2) * ecs;
  const rsTotal = 40 * pts.rs;
  const rsSplit = pj.rsSplit || repartirUniforme(rsTotal, "cortante");
  let rcMax;
  if (reglas.rcModo === "propuesta") rcMax = reglas.rcMaxBase + reglas.rcMaxPorPt * pts.rc;
  else if (reglas.esMaxFijo6) rcMax = 6;
  else rcMax = 2 * pts.rc + (pj.poder - 1);
  const arm = ARMADURAS.find(a => a.id === pj.armaduraId) || ARMADURAS[0];
  const blindaje = { cortante: 0, perforante: 0, contundente: 0, fuego: 0, hielo: 0, electrico: 0, quimico: 0, arcano: 0, psiquico: 0 };
  for (const t of TIPOS_DANO_LISTA) blindaje[t] = arm.blindaje[t] || 0;
  const umbral = Math.max(1, reglas.umbralVidaPorCON * (pj.atrs.CON || 0) + reglas.umbralVidaPorPoder * pj.poder);
  const rcRenta = reglas.rcRentaPorEscalon ? escalon(pj.poder) : reglas.rcRentaBase;
  return {
    psMax, agMax, rsTotal, rsSplit, blindaje, umbral, rcMax,
    recup: Math.max(1, Math.round(agMax * reglas.recuperacionPct / 100)),
    rcRenta: rcRenta,
  };
}

function valoresArma(pj, reglas) {
  const arma = ARMAS.find(a => a.id === pj.armaId) || ARMAS[0];
  if (arma.id === "desarmado") {
    const f = pj.atrs.FUE || 0;
    const mult = (reglas.celestialDesarmado !== false && pj.celestial === "FUE") ? 2 : 1;
    return { valores: [10 + f * 2 * mult, 15 + f * 5 * mult, 20 + f * 2 * mult], arma };
  }
  return {
    valores: [arma.unidades[0] * reglas.valBasico, arma.unidades[1] * reglas.valAgravado, arma.unidades[2] * reglas.valCritico],
    arma,
  };
}

function valoresEnemigo(pj, reglas) {
  const base = pj.dano || 0;
  const b = reglas.danoSplitBas != null ? reglas.danoSplitBas : 2;
  const a = reglas.danoSplitAgr != null ? reglas.danoSplitAgr : 3;
  const c = reglas.danoSplitCrit != null ? reglas.danoSplitCrit : 4;
  const s = (b + a + c) || 1;
  return [Math.round(base * b / s), Math.round(base * a / s), Math.round(base * c / s)];
}

// ── Calibración de daño MEDIO (AMENAZAS) ─────────────────────────────
// Distribución exacta de (éxitos, seises) para un pool d6 con éxito 4-6,
// replicando tirar(): ventaja re-tira el primer fallo y desventaja el primer
// éxito. Se usa para probabilidades exactas, sin Monte Carlo.
function fusionarDist(states) {
  const map = new Map();
  for (const st of states) {
    const k = st.e + "," + st.s;
    const prev = map.get(k);
    if (prev) prev.p += st.p;
    else map.set(k, { e: st.e, s: st.s, p: st.p });
  }
  return Array.from(map.values());
}

function rerollVentaja(dist, n, statPlus) {
  // statPlus: éxito defensivo 3+ (Tormenta Celestial AGL esquivando).
  const pFallo = statPlus ? 2 / 6 : 3 / 6;
  const pExito = statPlus ? 3 / 6 : 2 / 6;
  const out = [];
  for (const st of dist) {
    if (st.e >= n) { out.push({ e: st.e, s: st.s, p: st.p }); continue; }
    out.push({ e: st.e, s: st.s, p: st.p * pFallo });
    out.push({ e: st.e + 1, s: st.s, p: st.p * pExito });
    out.push({ e: st.e + 1, s: st.s + 1, p: st.p * (1 / 6) });
  }
  return fusionarDist(out);
}

function rerollDesventaja(dist, statPlus) {
  const pFallo = statPlus ? 2 / 6 : 3 / 6;
  const pExito = statPlus ? 3 / 6 : 2 / 6;
  const out = [];
  for (const st of dist) {
    if (st.e === 0) { out.push({ e: 0, s: st.s, p: st.p }); continue; }
    const pSeis = st.s / st.e;
    const pNormal = (st.e - st.s) / st.e;
    if (pSeis > 0) {
      out.push({ e: st.e - 1, s: st.s - 1, p: st.p * pSeis * pFallo });
      out.push({ e: st.e, s: st.s - 1, p: st.p * pSeis * pExito });
      out.push({ e: st.e, s: st.s, p: st.p * pSeis * (1 / 6) });
    }
    if (pNormal > 0) {
      out.push({ e: st.e - 1, s: st.s, p: st.p * pNormal * pFallo });
      out.push({ e: st.e, s: st.s, p: st.p * pNormal * pExito });
      out.push({ e: st.e, s: st.s + 1, p: st.p * pNormal * (1 / 6) });
    }
  }
  return fusionarDist(out);
}

const _distPoolCache = new Map();
function distPool(n, ventaja, desventaja, statPlus) {
  n = Math.max(0, Math.floor(n || 0));
  const clave = n + "|" + (ventaja || 0) + "|" + (desventaja || 0) + "|" + (statPlus ? 1 : 0);
  const cacheado = _distPoolCache.get(clave);
  if (cacheado) return cacheado;
  // Ataque normal: éxito 4-6 (2/6 + 1/6 seis). Defensa Celestial AGL con
  // statPlus: éxito 3-6 (3/6 + 1/6 seis). El atacante AZ nunca usa statPlus.
  const pFallo = statPlus ? 2 / 6 : 3 / 6;
  const pExito = statPlus ? 3 / 6 : 2 / 6;
  let dist = [{ e: 0, s: 0, p: 1 }];
  for (let i = 0; i < n; i++) {
    const next = [];
    for (const st of dist) {
      next.push({ e: st.e, s: st.s, p: st.p * pFallo });
      next.push({ e: st.e + 1, s: st.s, p: st.p * pExito });
      next.push({ e: st.e + 1, s: st.s + 1, p: st.p * (1 / 6) });
    }
    dist = fusionarDist(next);
  }
  // Desventaja múltiple no es exacta con esta PMF (tirar() re-tira el primer
  // éxito y puede repetir el mismo dado); los casos calibrados usan 0 o 1.
  for (let i = 0; i < (ventaja || 0); i++) dist = rerollVentaja(dist, n, statPlus);
  for (let i = 0; i < (desventaja || 0); i++) dist = rerollDesventaja(dist, statPlus);
  _distPoolCache.set(clave, dist);
  return dist;
}

function probUmbrales(poolTEC, opts) {
  opts = opts || {};
  const reglas = opts.reglas || REGLAS_DEF;
  const pool = Math.max(0, Math.floor(poolTEC || 0));
  // Supuesto pedido: AGI defensora = TEC atacante (caso igualado). El +1
  // éxito defensivo efectivo representa +1 AS de movimiento (Celestial
  // Agilidad) y +1 casilla por esquiva exitosa de Tormenta.
  const defPool = opts.defPool != null ? Math.max(0, Math.floor(opts.defPool)) : pool;
  const defExtra = opts.defExtra != null ? opts.defExtra : 1;
  // v3: el defensor Tormenta Celestial AGL que esquiva usa éxito defensivo 3+
  // (statPlus). El atacante AZ sigue con éxito 4+; por eso atkDist nunca
  // recibe statPlus.
  const defStatPlus = !!opts.defStatPlus;
  const desventajaDef = (opts.desventajaDef || 0) + (opts.espalda ? 1 : 0);
  const atkDist = distPool(pool, opts.ventajaAtk || 0, opts.desventajaAtk || 0, false);
  const defDist = distPool(defPool, opts.ventajaDef || 0, desventajaDef, defStatPlus);
  const thrBas = reglas.exitosBasico != null ? reglas.exitosBasico : 1;
  const thrAgrBase = opts.espalda ? reglas.exitosAgravadoEspalda : reglas.exitosAgravado;
  const thrCritBase = opts.espalda ? reglas.exitosCriticoEspalda : reglas.exitosCritico;
  const marca = !!opts.marca;
  const thrAgr = thrAgrBase + (marca ? (reglas.marcaExtraExitos || 1) : 0);
  const thrCrit = thrCritBase + (marca ? (reglas.marcaExtraExitos || 1) : 0);
  const cargado = !!opts.cargado;
  const expuesto = !!opts.expuesto;
  const usaResta = reglas.defensaParcialResta !== false;
  let pDef = 0, pBas = 0, pAgr = 0, pCrit = 0;
  for (const A of atkDist) {
    for (const D of defDist) {
      const p = A.p * D.p;
      const a = A.e, as = A.s;
      const d = D.e + defExtra; // éxitos defensivos efectivos
      let defiende = false;
      if (d > a) defiende = true;
      else if (d === a && reglas.empatePorSeises !== false) {
        if (D.s > as) defiende = true;
        else if (D.s === as && reglas.empateChoqueFUE !== false) defiende = true;
      }
      if (defiende) { pDef += p; continue; }
      let eff = a;
      if (usaResta && d > 0 && d < eff) eff -= d;
      let bas = eff >= thrBas;
      let agr = eff >= thrAgr;
      let crit = eff >= thrCrit;
      if (cargado && bas) agr = true;
      if (expuesto && eff >= 1) { bas = true; agr = true; crit = true; }
      if (bas) pBas += p;
      if (bas && agr) pAgr += p;
      if (bas && crit) pCrit += p;
    }
  }
  const pImpacto = pBas;
  const pDefensa = pDef;
  return {
    pool, defPool, defExtra, defStatPlus,
    espalda: !!opts.espalda, marca, cargado, expuesto,
    umbrales: { bas: thrBas, agr: thrAgr, crit: thrCrit },
    p: {
      defensa: pDefensa, impacto: pImpacto, bas: pImpacto, agr: pAgr, crit: pCrit,
      // v3: P(miss) explícito. En oposición exacta impacto+defensa=1, así que
      // P(miss) = P(defensa) = 1−P(BAS).
      miss: 1 - pImpacto,
      agrCond: pImpacto ? pAgr / pImpacto : 0,
      critCond: pImpacto ? pCrit / pImpacto : 0,
    },
    formula: "oposición exacta d6 (ataque 4-6; defensa Tormenta AGL con statPlus 3-6); esquivar AGL; defensaParcialResta; empate→seises→choqueFUE",
    supuestos: [
      "AGI defensora = TEC atacante (pool igualado).",
      "Atacante con éxito 4-6; defensor Tormenta Celestial AGL esquivando con éxito 3-6 (statPlus) en v3.",
      "+" + defExtra + " éxito defensivo efectivo por AS de movimiento y casilla de esquiva de Tormenta.",
      "El empate en éxitos y seises lo gana el defensor (choque de FUE).",
    ],
  };
}

// Disponibilidad de RC para reacciones (Descarga/Resistencia Eléctrica) según
// el track de regeneración de Tormenta 0/1/2/3. Supuesto de calibración
// documentado en calibracion-dano.js:
//   0 → 0.25 (2 RC iniciales repartidos en ~8 ciclos), 1 → 0.60,
//   2 → 0.80, 3 → 0.90.
function probRCReaccion(rcRegen, rcInicial) {
  const r = Math.max(0, Math.floor(rcRegen || 0));
  if (r >= 3) return 0.90;
  if (r === 2) return 0.80;
  if (r === 1) return 0.60;
  return (rcInicial || 0) > 0 ? 0.25 : 0;
}

function danoMedioEnemigo(dano, tec, reglas, opts) {
  reglas = reglas || REGLAS_DEF;
  opts = opts || {};
  const v = valoresEnemigo({ dano: dano || 0 }, reglas);
  const tipo = opts.tipo || "contundente";
  // v3: el defensor es la Tormenta Celestial AGL esquivando con éxito 3+
  // (statPlus). `defExtra: 1` conserva el +1 éxito efectivo por AS de
  // movimiento/casilla de esquiva. El atacante AZ sigue con éxito 4+.
  const defStatPlus = opts.defStatPlus !== false;
  // v3: el MEDIO/hit mezcla el caso frontal con el caso espalda (15% de los
  // impactos). En espalda el defensor tira con desventaja (umbrales 1/2/1):
  // P(CRIT|BAS) = 100%, así que todo impacto lleva crítico.
  const probFrontal = probUmbrales(tec, Object.assign({}, opts, { espalda: false, defStatPlus }));
  const probEspalda = probUmbrales(tec, Object.assign({}, opts, { espalda: true, defStatPlus }));
  const espaldaP = opts.espalda
    ? 1
    : (opts.espaldaP != null ? Math.min(1, Math.max(0, opts.espaldaP)) : 0.15);
  const impacto = p => v[0] + v[1] * p.p.agrCond + v[2] * p.p.critCond;
  const brutoFrontal = impacto(probFrontal);
  const brutoEspalda = impacto(probEspalda);
  // BAS cuenta completo al impactar; AGR/CRIT solo condicionados al impacto.
  // `brutoImpacto` es el MEDIO bruto DE UN IMPACTO antes de RS/blindaje.
  const brutoImpacto = (1 - espaldaP) * brutoFrontal + espaldaP * brutoEspalda;
  // v3: P(BAS) mezclada y P(miss) explícito.
  const pBas = (1 - espaldaP) * probFrontal.p.bas + espaldaP * probEspalda.p.bas;
  const pMiss = 1 - pBas;
  const pMissFrontal = 1 - probFrontal.p.bas;
  const pMissEspalda = 1 - probEspalda.p.bas;
  // v3: RES efectiva por tipo = ceil(RS_pool / 9). La RS es un pool repartido
  // entre los 9 tipos de daño, no una fracción plana. `rsDefensor` es el pool
  // del defensor (Tormenta: 60 → ceil(60/9) = 7). `blindajeTipo` sale de la
  // armadura del defensor para el tipo del ataque (traje_táctico: 20).
  const resEfectiva = opts.resEfectiva != null
    ? opts.resEfectiva
    : (opts.rsDefensor != null ? Math.ceil(opts.rsDefensor / TIPOS_DANO_LISTA.length) : 0);
  let blindajeTipo = 0;
  if (opts.blindajeTipo && typeof opts.blindajeTipo === "object") {
    blindajeTipo = opts.blindajeTipo[tipo] || 0;
  } else if (opts.blindajeTipo != null) {
    blindajeTipo = opts.blindajeTipo;
  }
  const neto = Math.max(0, brutoImpacto - resEfectiva - blindajeTipo);
  const netoFrontal = Math.max(0, brutoFrontal - resEfectiva - blindajeTipo);
  const netoEspalda = Math.max(0, brutoEspalda - resEfectiva - blindajeTipo);
  // `danoMedio` es el daño NETO DE UN IMPACTO (stat que sustituye al MÁX).
  // Routing v3: 2/3 a PS, 1/3 a AG. `danoEsperado` = P(BAS)·MEDIO (miss = 0).
  const danoMedio = Math.round(neto);
  const danoMedioPS = Math.max(0, Math.round(danoMedio * 2 / 3));
  const danoMedioAG = Math.max(0, danoMedio - danoMedioPS);
  const danoEsperado = Math.round(pBas * danoMedio);
  // v3: reacciones de Tormenta. Descarga Eléctrica tras esquivar CAC:
  // P(esquive) × P(RC≥1) × (40 plano + valor equivalente de Aturdimiento 1).
  // Resistencia Eléctrica: +2 ventajas defensivas ≈ 2 rerolls, ponderada por
  // P(RC≥1) × P(≥3 cargas de Aturdimiento en el atacante).
  const pRC = probRCReaccion(opts.rcRegen, opts.rcInicial);
  const aturdEquiv = opts.aturdEquiv != null ? opts.aturdEquiv : 10;
  const pEsquive = (1 - espaldaP) * probFrontal.p.defensa + espaldaP * probEspalda.p.defensa;
  const descargaP = pEsquive * pRC;
  const descargaEV = descargaP * (40 + aturdEquiv);
  const pCargas = opts.pCargas != null ? opts.pCargas : 0.5;
  const pRE = pRC * pCargas;
  const probFrontalRE = probUmbrales(tec, Object.assign({}, opts, {
    espalda: false, defStatPlus, ventajaDef: (opts.ventajaDef || 0) + 2,
  }));
  const probEspaldaRE = probUmbrales(tec, Object.assign({}, opts, {
    espalda: true, defStatPlus, ventajaDef: (opts.ventajaDef || 0) + 2,
  }));
  const pBasRE = (1 - espaldaP) * probFrontalRE.p.bas + espaldaP * probEspaldaRE.p.bas;
  const pMissRE = 1 - pBasRE;
  const pMissAjustada = (1 - pRE) * pMiss + pRE * pMissRE;
  return {
    dano: dano || 0, tec, tipo, valores: v, prob: probFrontal,
    probFrontal, probEspalda, espaldaP,
    defStatPlus,
    pBas, pMiss, pMissFrontal, pMissEspalda,
    resEfectiva, blindajeTipo, neto, netoFrontal, netoEspalda,
    bruto: pBas * brutoImpacto, brutoImpacto, brutoFrontal, brutoEspalda,
    ps: neto * 2 / 3, ag: neto / 3,
    psEsperado: pBas * neto * 2 / 3, agEsperado: pBas * neto / 3,
    danoMedio,
    // PS = 2/3 del stat MEDIO ya redondeado; AG = resto (1/3) del routing v3.
    danoMedioPS,
    danoMedioAG,
    danoEsperado,
    danoEsperadoPS: Math.max(0, Math.round(danoEsperado * 2 / 3)),
    reacciones: {
      pEsquive, pRC, pCargas, pRE,
      aturdEquiv, descargaP, descargaEV,
      pMissBase: pMiss, pMissConRE: pMissRE, pMissAjustada,
      danoEsperadoAjustado: Math.round((1 - pMissAjustada) * danoMedio),
      supuestos: [
        "Descarga Eléctrica solo tras esquivar CAC; 1 RC; 40 plano + Aturdimiento 1 (" + aturdEquiv + " daño equivalente supuesto).",
        "Resistencia Eléctrica = +2 ventajas defensivas (2 rerolls) con 1 RC y ≥3 cargas de Aturdimiento en el atacante.",
        "P(RC≥1) según track de regeneración 0/1/2/3 → 0.25/0.60/0.80/0.90; P(cargas) = " + pCargas + ".",
      ],
    },
    formula: "v3: MEDIO/hit = 0.85·MEDIO_frontal + 0.15·MEDIO_espalda; defensor Tormenta AGL esquivando 3+ (statPlus), atacante 4+; MEDIO_frontal = vBas + vAgr·P(AGR|BAS) + vCrit·P(CRIT|BAS); espalda umbrales 1/2/1 (P(CRIT|BAS)=100%); neto = max(0, MEDIO − ceil(RS/9) − blindaje_tipo); PS = 2·neto/3, AG = neto/3; E/ataque = P(BAS)·MEDIO_neto",
  };
}

function crearEstado(pj, d, reglas) {
  const rcInicial = d.anima != null
    ? (d.rcInicial != null ? d.rcInicial : Math.floor((d.rcMax || 0) / 3))
    : (reglas.rcInicialPoder ? pj.poder : 0);
  return {
    ps: d.psMax, ag: d.agMax, rc: rcInicial,
    expuesto: false, caido: false, moribundo: false, muerto: false, derribado: false,
    eeContadores: {}, eeActivos: {},
    ventajaDef: 0, buffs: {},
    acciones: { ap: true, as: true, apExtra: false },
    sobrecarga: 0, vuelo: false, electromorfismo: false, refuerzoEstado: 0,
    // Acumulador de RC por daño del ciclo en curso (cap regen/turno + extra).
    rcPorDano: { acum: 0, ganado: 0 },
    stats: {
      danoInfligido: 0, danoRecibido: 0, rcGastado: 0, agGastado: 0, eeAplicados: 0,
      exposiciones: 0, defensas: 0, defendido: 0, impactos: 0, criticos: 0,
      ataquesRecibidos: 0, defensasIntentadas: 0,
      rebotes: 0, sobrecargas: 0, aturdidos: 0, fulguraciones: 0, pararrayos: 0,
      descargas: 0, cargasGanadas: 0, agRecuperado: 0, rcGanadoPorDano: 0,
    },
  };
}

function crearUnidad(pj, reglas) {
  const d = derivados(pj, reglas);
  return { pj, d, est: crearEstado(pj, d, reglas) };
}

function crearPJ(cfg) {
  const clase = CLASES.find(c => c.id === cfg.clase) || CLASES[0];
  const atrs = {};
  ATRS.forEach(a => atrs[a] = (cfg.atrs && cfg.atrs[a] != null) ? cfg.atrs[a] : 3);
  // Modo Ánima: single-class 0-9. `anima` ausente conserva el modo por nivel.
  const anima = cfg.anima != null ? clamp(Math.floor(cfg.anima), 0, 9) : undefined;
  const build = (anima != null && clase.anima && clase.anima.builds)
    ? clase.anima.builds["anima" + anima] : null;
  const habilidadesAnima = cfg.habilidadesAnima || cfg.habilidades
    || (build ? build.habilidades.slice() : null);
  return {
    nombre: cfg.nombre || clase.nombre,
    claseId: clase.id, clase, arquetipo: clase.arquetipo,
    celestial: cfg.celestial || clase.celestial,
    firma: cfg.firma || clase.firma,
    pts: cfg.pts ? Object.assign({}, cfg.pts) : Object.assign({}, clase.pts),
    atrs, poder: clamp(cfg.poder || 1, 1, 10), nivel: cfg.nivel || 1,
    anima, habilidadesAnima,
    armaId: cfg.armaId || "desarmado", escudoId: cfg.escudoId || "sin_escudo",
    armaduraId: cfg.armaduraId || "sin_armadura",
    rsSplit: cfg.rsSplit || null,
    poderes: cfg.poderes || [],
  };
}

function crearEnemigo(cfg) {
  const azRow = AMENAZAS.find(a => a.az === cfg.az);
  const pj = {
    enemigo: true, nombre: cfg.nombre || ("Amenaza AZ " + (cfg.az || "?")),
    az: cfg.az != null ? cfg.az : null,
    ps: cfg.ps != null ? cfg.ps : (azRow ? azRow.ps : 200),
    ag: cfg.ag != null ? cfg.ag : (azRow ? azRow.ag : 120),
    rsTotal: cfg.rs != null ? cfg.rs : (azRow ? azRow.rs : 150),
    rcTurno: cfg.rcTurno != null ? cfg.rcTurno : (azRow ? azRow.rcTurno : 0),
    dano: cfg.dano != null ? cfg.dano : (azRow ? azRow.dano : 100),
    tec: cfg.tec != null ? cfg.tec : (azRow ? azRow.tec : 3),
    blindaje: cfg.blindaje || null,
    tipoDano: cfg.tipoDano || "contundente",
    aplicaEE: cfg.aplicaEE || null,
    poder: cfg.poder || 1,
  };
  pj.atrs = {};
  ATRS.forEach(a => pj.atrs[a] = pj.tec);
  return pj;
}

// AZ "efectivo" de un enemigo compuesto. Por defecto es la media aritmética
// simple de las filas AZ de origen (documentado); si se pasan pesos, usa la
// media ponderada normalizada.
function azEfectivo(fuentes, pesos) {
  const lista = (Array.isArray(fuentes) ? fuentes : [fuentes])
    .filter(v => v != null && !Number.isNaN(Number(v)))
    .map(Number);
  if (!lista.length) return null;
  if (pesos && pesos.length) {
    const ps = pesos.slice(0, lista.length).map(Number);
    if (ps.length === lista.length) {
      const sumaPesos = ps.reduce((s, p) => s + p, 0);
      if (sumaPesos > 0) {
        return lista.reduce((s, v, i) => s + v * ps[i], 0) / sumaPesos;
      }
    }
  }
  return lista.reduce((s, v) => s + v, 0) / lista.length;
}

// Enemigo compuesto: cada stat sale de la fila AZ indicada. Ejemplo:
// crearEnemigoMixto({ psAZ: 1, agAZ: 3, rsAZ: 2, danoAZ: 2, tecAZ: 2 })
// toma PS de AZ1 + AG de AZ3 + resto de AZ2 y cuenta como AZ2 (media).
function crearEnemigoMixto(cfg) {
  cfg = cfg || {};
  const campos = ["ps", "ag", "rs", "dano", "tec"];
  const fuentes = {
    ps: cfg.psAZ != null ? cfg.psAZ : 2,
    ag: cfg.agAZ != null ? cfg.agAZ : 2,
    rs: cfg.rsAZ != null ? cfg.rsAZ : 2,
    dano: cfg.danoAZ != null ? cfg.danoAZ : 2,
    tec: cfg.tecAZ != null ? cfg.tecAZ : 2,
  };
  const valores = {};
  for (const campo of campos) {
    const fila = AMENAZAS.find(a => a.az === fuentes[campo]);
    if (!fila) throw new Error(`crearEnemigoMixto: no existe la fila AZ ${fuentes[campo]} para ${campo}`);
    valores[campo] = fila[campo];
  }
  const media = azEfectivo(Object.values(fuentes));
  const filaRC = AMENAZAS.reduce((mejor, fila) =>
    Math.abs(fila.az - media) < Math.abs(mejor.az - media) ? fila : mejor, AMENAZAS[0]);
  const pj = crearEnemigo({
    nombre: cfg.nombre || `Mixto (PS AZ${fuentes.ps}, AG AZ${fuentes.ag}, RS AZ${fuentes.rs}, daño AZ${fuentes.dano}, TEC AZ${fuentes.tec})`,
    az: cfg.az != null ? cfg.az : media,
    ps: valores.ps,
    ag: valores.ag,
    rs: valores.rs,
    dano: valores.dano,
    tec: valores.tec,
    rcTurno: cfg.rcTurno != null ? cfg.rcTurno : filaRC.rcTurno,
    blindaje: cfg.blindaje || null,
    tipoDano: cfg.tipoDano || "contundente",
    aplicaEE: cfg.aplicaEE || null,
    poder: cfg.poder || 1,
  });
  pj.azFuentes = fuentes;
  pj.azEfectivo = media;
  pj.azFilaRC = filaRC.az;
  return pj;
}

function blindajePorAZ(az, reglas) {
  reglas = reglas || REGLAS_DEF;
  if (az == null) return 0;
  const base = reglas.blindajeAZBase, max = reglas.blindajeAZMax;
  if (az <= 1) return base;
  if (az >= 10) return max;
  return Math.round((base + (az - 1) / 9 * (max - base)) / 5) * 5;
}

// Alias de firma: habilidades_9 usa "vulnerabilidad"/"invocacion" y las
// clases declaran "Vulnerabilidad"/"Invocación". La EES real es herida/marca.
function normalizarEE(id) {
  if (id === "vulnerabilidad") return "herida";
  if (id === "invocacion") return "marca";
  return id;
}

function nombreEE(u, id) { const e = EES.find(x => x.id === normalizarEE(id)); return e ? e.nombre : id; }

function tieneEE(u, id) { return !!u.est.eeActivos[normalizarEE(id)]; }

function aplicarEE(u, id, pot, reglas, log, opts) {
  opts = opts || {};
  id = normalizarEE(id);
  const ee = EES.find(x => x.id === id);
  if (!ee) return false;
  if (!opts.ignoraInmunidad && reglas.eeInmunidadPorAtributo && (u.pj.atrs[ee.attr] || 0) > pot) {
    if (log) log.push(`EE ${ee.nombre} resistido (${ee.attr} ${u.pj.atrs[ee.attr]} > ${pot})`);
    return false;
  }
  const puntos = Math.max(1, pot || 1) * (reglas.eePorGolpe || 1);
  u.est.eeContadores[id] = (u.est.eeContadores[id] || 0) + puntos;
  u.est.stats.eeAplicados++;
  if (u.est.eeContadores[id] >= reglas.eeUmbral) {
    u.est.eeContadores[id] = 0;
    if (u.est.eeActivos[id]) {
      u.est.eeActivos[id] += (reglas.eeRearplicaExtiende || 0);
      if (log) log.push(`${u.pj.nombre} ve extendido ${ee.nombre}`);
    } else {
      u.est.eeActivos[id] = reglas.eeDuracionCiclos;
      if (id === "aturdimiento") u.est.stats.aturdidos++;
      if (log) log.push(`${u.pj.nombre} sufre ${ee.nombre} (${reglas.eeDuracionCiclos} ciclo${reglas.eeDuracionCiclos > 1 ? "s" : ""})`);
    }
    return true;
  }
  return false;
}

// RC por daño (supuesto editable, ver REGLAS_DEF.rcPorDano). Solo cuenta el
// daño que llega a PS y no el daño verdadero (`directoPS`), para no duplicar
// la economía de Fulguración. El daño se acumula durante el ciclo y se
// acredita al inicio del siguiente turno del que lo infligió: así la tasa
// queda separada de la economía instantánea de reacciones (test-tormenta) y
// el tope `regen/turno + extra` se aplica limpiamente por turno.
function acumularRCPorDano(u, res, reglas) {
  if (!u || !u.est || !u.d || !(res.aPS > 0)) return 0;
  if (reglas.rcPorDanoActivo === false || !reglas.rcPorDano || reglas.rcPorDano <= 0) return 0;
  if (u.d.rcMax != null && u.d.rcMax <= 0) return 0;
  const st = u.est.rcPorDano || (u.est.rcPorDano = { acum: 0, ganado: 0 });
  if (reglas.rcPorDanoModo === "por_instancia") {
    st.acum += 1;
    return 1;
  }
  st.acum += res.aPS;
  return res.aPS;
}

function cobrarRCPorDano(u, reglas, log) {
  if (!u || !u.est || !u.d) return 0;
  const st = u.est.rcPorDano;
  if (!st || !(st.acum > 0)) return 0;
  if (reglas.rcPorDanoActivo === false || !reglas.rcPorDano || reglas.rcPorDano <= 0) {
    u.est.rcPorDano = { acum: 0, ganado: 0 };
    return 0;
  }
  const regen = u.d.rcRegen != null ? u.d.rcRegen : (u.d.rcRenta || 0);
  const cap = Math.max(0, regen + (reglas.rcPorDanoCapExtra != null ? reglas.rcPorDanoCapExtra : 2));
  let ganados = 0;
  while (st.acum >= reglas.rcPorDano && st.ganado < cap) {
    st.acum -= reglas.rcPorDano;
    st.ganado++;
    ganados++;
    u.est.rc = Math.min(u.d.rcMax, u.est.rc + 1);
    u.est.stats.rcGanadoPorDano = (u.est.stats.rcGanadoPorDano || 0) + 1;
  }
  if (ganados && log) {
    log.push(`${u.pj.nombre} +${ganados} RC por daño a PS (${u.est.rc}/${u.d.rcMax})`);
  }
  u.est.rcPorDano = { acum: 0, ganado: 0 };
  return ganados;
}

function aplicarDano(u, valor, tipo, reglas, log, fuente, opts) {
  opts = opts || {};
  const res = { valor, tipo, trasDefensas: 0, aAG: 0, aPS: 0, caidoAntes: u.est.caido };
  if (u.est.caido) return res;
  let v = valor;
  if (opts.directoPS) {
    // Daño "verdadero": no pasa por RS, blindaje ni Aguante.
    res.trasDefensas = v;
  } else {
    if (tieneEE(u, "herida")) v += 20;
    const rs = (opts.ignoraRS || tieneEE(u, "fractura")) ? 0 : (u.d.rsSplit[tipo] || 0);
    const blind = opts.ignoraBlindaje ? 0 : ((u.d.blindaje[tipo] || 0) + (opts.blindajeExtra || 0));
    v = Math.max(0, v - rs - blind);
    res.trasDefensas = v;
  }
  const agFirst = !opts.directoPS && TIPOS_DANO[tipo].agPrimero && !tieneEE(u, "fractura");
  if (opts.directoPS) {
    u.est.ps -= v;
    res.aPS = v;
  } else if (agFirst) {
    const aAG = Math.min(u.est.ag, v);
    u.est.ag -= aAG;
    let resta = v - aAG;
    if (u.est.ag <= 0) {
      u.est.ag = 0;
      if (!u.est.expuesto) {
        u.est.expuesto = true;
        u.est.stats.exposiciones++;
        res.exposicion = true;
        if (log) log.push(`${u.pj.nombre} queda Expuesto`);
      }
    }
    if (resta > 0) { u.est.ps -= resta; res.aPS = resta; }
    res.aAG = aAG;
  } else {
    u.est.ps -= v;
    res.aPS = v;
  }
  u.est.stats.danoRecibido += res.aAG + res.aPS;
  if (u.est.ps <= 0) {
    if (!u.est.moribundo) {
      u.est.moribundo = true;
      res.moribundo = true;
      u.est.ag = 0;
      if (!u.est.expuesto) {
        u.est.expuesto = true;
        u.est.stats.exposiciones++;
        res.exposicion = true;
      }
      if (log) log.push(`${u.pj.nombre} queda Moribundo`);
    }
    const umbral = Math.max(1, u.d.umbral || 1);
    if (u.est.ps <= -umbral * reglas.umbralMuerteMult) {
      u.est.caido = true; u.est.muerto = true; u.est.ag = 0;
      res.caido = true; res.muerto = true;
      if (log) log.push(`${u.pj.nombre} muere`);
    } else if (u.est.ps <= -umbral * reglas.umbralKOMult) {
      u.est.caido = true; u.est.ag = 0;
      res.caido = true;
      if (log) log.push(`${u.pj.nombre} cae (KO)`);
    }
  }
  if (u.est.buffs && u.est.buffs.hipercarga && !res.caido && (res.aAG + res.aPS) > 0) {
    u.est.ag = 0;
    u.est.expuesto = true;
    u.est.stats.exposiciones++;
    aplicarEE(u, "herida", 6, reglas, log);
    delete u.est.buffs.hipercarga;
    delete u.est.buffs.aguanteGratis;
    res.expuestoPorHipercarga = true;
    if (log) log.push(`${u.pj.nombre} sufre el castigo de Hipercarga: AG 0, Expuesto y Vulnerabilidad 6`);
  }
  // RC por daño: solo ataques (no daño verdadero) y solo si hay fuente.
  if (!opts.directoPS && fuente) acumularRCPorDano(fuente, res, reglas);
  return res;
}

function opcionesDefensa(def, opts, reglas) {
  const pj = def.pj;
  const esc = pj.enemigo ? null : (ESCUDOS.find(e => e.id === pj.escudoId) || ESCUDOS[0]);
  const peso = esc ? esc.peso : 0;
  const area = !!opts.area;
  const distancia = (opts.distancia || 0) > 0;
  const op = [];
  if (!area && !tieneEE(def, "paralisis")) op.push({ modo: "esquivar", pool: pj.atrs.AGI || 0 });
  if (!opts.esHechizo) {
    op.push({ modo: "desviar", pool: pj.atrs.TEC || 0 });
    const pesoReq = area ? reglas.escudoBloqueaAreasPeso : (distancia ? reglas.escudoBloqueaProyectilesPeso : 0);
    if (peso >= pesoReq) op.push({ modo: "bloquear", pool: pj.atrs.FUE || 0 });
  } else {
    op.push({ modo: "resistir", pool: pj.atrs.CON || 0 });
  }
  return op;
}

function elegirDefensa(def, opts, reglas) {
  if (tieneEE(def, "aturdimiento")) return { modo: "sin", pool: 0 };
  const op = opcionesDefensa(def, opts, reglas);
  if (!op.length) return { modo: "sin", pool: 0 };
  op.sort((a, b) => b.pool - a.pool);
  return op[0];
}

function defensaForzada(def, modo, opts, reglas) {
  if (!modo || modo === "sin" || modo === "ninguna" || modo === "pasiva") return { modo: "sin", pool: 0 };
  if (tieneEE(def, "aturdimiento")) return { modo: "sin", pool: 0, motivo: "aturdido" };
  const op = opcionesDefensa(def, opts, reglas).find(o => o.modo === modo);
  return op || { modo: "sin", pool: 0, motivo: "no disponible" };
}

function choqueFUE(a, b, reglas, log) {
  for (let i = 0; i < 10; i++) {
    const ta = tirar(a.pj.atrs.FUE || 0, {}, reglas);
    const tb = tirar(b.pj.atrs.FUE || 0, {}, reglas);
    if (ta.exitos !== tb.exitos) {
      const ganador = ta.exitos > tb.exitos ? a : b;
      const perdedor = ta.exitos > tb.exitos ? b : a;
      perdedor.est.derribado = true;
      if (log) log.push(`Choque de FUE: ${perdedor.pj.nombre} es derribado`);
      return { ganador, perdedor };
    }
  }
  if (log) log.push("Choque de FUE sin desempate (nadie derribado)");
  return { ganador: null, perdedor: null };
}

// ── Habilidades de clase (dispatch genérico por datos) ─────────────────
function habilidadDe(u, id) {
  const lista = (u.pj.clase && u.pj.clase.habilidades) || [];
  const h = lista.find(x => x.id === id) || null;
  if (!h) return null;
  if (!esModoAnima(u.pj)) return h;
  // Gates de tier: T2 ≥4, T3 ≥9. Las nativas siempre están.
  if (!habilidadDesbloqueada(h, u.pj.anima, u.pj.clase)) return null;
  // Build comprada: si hay lista explícita, limita las no nativas.
  const conocidas = u.pj.habilidadesAnima;
  if (conocidas && (h.cat || "nativa") !== "nativa" && conocidas.indexOf(id) < 0) return null;
  return h;
}

function rcDeCoste(h) {
  const c = h && h.coste && h.coste.rc;
  if (Array.isArray(c)) return c[0];
  return c || 0;
}

function perfilDeHabilidad(h) {
  const d = h && h.dano;
  if (!d || d.plano != null) return null;
  return [d.bas || 0, d.agr || 0, d.crit || 0];
}

// ── Dispatch genérico de habilidades ──────────────────────────────────
// El motor no pregunta por la clase: toda habilidad conocida que declare
// `trigger` (esquivar_cac, aturdir, aturdir_paralizar_exponer,
// impacto_electrico_aturdido, instantaneo) entra por el mismo embudo.
function habilidadesConocidas(u) {
  const lista = (u && u.pj && u.pj.clase && u.pj.clase.habilidades) || [];
  return lista.filter(h => h && !!habilidadDe(u, h.id));
}

function habilidadesPorTrigger(u, trigger) {
  return habilidadesConocidas(u).filter(h => h.trigger === trigger);
}

function statDeTrigger(trigger) {
  const mapa = {
    esquivar_cac: "descargas",
    aturdir: "fulguraciones",
    aturdir_paralizar_exponer: "pararrayos",
    impacto_electrico_aturdido: "rebotes",
  };
  return mapa[trigger] || null;
}

// Perfil efectivo de una habilidad de ataque: aplica escalaRC, cargas de
// Sobrecarga y el extra de Aturdimiento sin target aturdido. Sirve tanto a
// la ejecución como a la valoración de la IA (misma cuenta, sin divergencia).
function perfilHabilidadEfectivo(u, foe, h, reglas) {
  const base = perfilDeHabilidad(h);
  const eeId = h && (h.ee && h.ee.id ? normalizarEE(h.ee.id) : (h.aplicaEE ? normalizarEE(h.aplicaEE) : null));
  const eePot = eeId
    ? (h.ee && h.ee.pot != null ? h.ee.pot
      : ((h.aturd || (reglas && reglas.eePotenciaDefecto)) || 1))
    : 0;
  const out = {
    perfil: base ? base.slice() : null,
    aturd: (h && h.aturd) || 0,
    extraRC: 0,
    costeTotal: rcDeCoste(h),
    limpiaEE: null,
    ee: eeId,
    eePot: eePot,
  };
  if (!h || !out.perfil) return out;
  const costeBase = rcDeCoste(h);
  if (h.escalaRC) {
    const maxExtra = Math.max(0, Math.min(h.escalaRC.max || 0, u.est.rc - costeBase));
    out.extraRC = maxExtra;
    out.costeTotal = costeBase + maxExtra;
    out.perfil[1] += (h.escalaRC.agr || 0) * maxExtra;
    out.perfil[2] += (h.escalaRC.crit || 0) * maxExtra;
  }
  if (h.cargas) {
    const cargas = u.est.sobrecarga || 0;
    out.perfil[1] += (h.cargas.agrPorCarga || 0) * cargas;
    out.aturd += (h.cargas.aturdPorCarga || 0) * cargas;
    if (tieneEE(foe, "aturdimiento")) {
      out.perfil[0] += (h.cargas.basPorCargaSiAturdido || 0) * cargas;
      if (h.cargas.limpiaAturd) out.limpiaEE = "aturdimiento";
    }
  }
  if (h.aturdExtraSinAturd && !tieneEE(foe, "aturdimiento")) out.aturd += h.aturdExtraSinAturd;
  return out;
}

// Reserva de RC para la IA: 3 si hay una reacción/instantáneo o un ataque de
// coste 3-5 (p. ej. Invocación/Fulguración), 6 si hay un pago caro (Forma /
// Golpe Sobrecarga). El coste >= reserva se considera "usar la reserva".
function reservaRC(u) {
  const habs = habilidadesConocidas(u);
  const guarda3 = habs.some(h => (h.instant && h.trigger)
    || (h.activa && rcDeCoste(h) >= 3 && rcDeCoste(h) < 6));
  const guarda6 = habs.some(h => h.activa && rcDeCoste(h) >= 6);
  return guarda6 ? 6 : (guarda3 ? 3 : 0);
}

function puedeGastarRC(u, coste, reserva) {
  if (u.est.rc < coste) return false;
  const r = reserva != null ? reserva : reservaRC(u);
  if (coste >= r) return true; // el gasto ES la reserva (forma/golpe/reacción)
  return (u.est.rc - coste) >= r;
}

// Celestial AGL: la pasiva de datos (proficiencia AGI) habilita el éxito
// defensivo 3+ al esquivar. Sin ramas por id de clase.
function defensaStatPlusDe(u) {
  if (!u || u.pj.enemigo || !u.pj.clase) return false;
  const pasivas = u.pj.clase.pasivas || [];
  const proficienciaAGI = pasivas.some(p => p && p.sim && p.sim.proficiencia === "AGI");
  return proficienciaAGI && (u.pj.celestial || u.pj.clase.celestial) === "AGI";
}

// Probabilidad real de impacto con la TEC del atacante y la defensa elegible
// del defensor (esquivar/desviar/bloquear = máximo pool de sus atributos).
function probAtaqueReal(u, foe, reglas) {
  const pool = u.pj.atrs.TEC || 0;
  const sinDef = tieneEE(foe, "aturdimiento")
    || (reglas.expuestoNoDefiende && foe.est.expuesto)
    || foe.est.caido;
  const defPool = sinDef ? 0 : Math.max(
    foe.pj.atrs.AGI || 0, foe.pj.atrs.TEC || 0, foe.pj.atrs.FUE || 0);
  return probUmbrales(pool, { reglas, defPool, defExtra: 0, defStatPlus: false });
}

function valorPerfilNeto(u, foe, perfil, prob, tipo, mult) {
  const bruto = (perfil[0] || 0)
    + (perfil[1] || 0) * prob.p.agrCond
    + (perfil[2] || 0) * prob.p.critCond;
  const factor = mult || 1;
  const neto = Math.max(0, Math.round(bruto * factor)
    - (foe.d.rsSplit[tipo] || 0) - (foe.d.blindaje[tipo] || 0));
  return { bruto: bruto * factor, neto };
}

// Una reacción solo puede pagar RC si el motor sabe ejecutar algo con ella.
// Evita el gasto fantasma de utilidades pasivas marcadas como instantáneas
// (p. ej. Caverna: sim.area/reaccion sin daño ni EE ejecutable).
function triggerTieneEfecto(h) {
  if (!h) return false;
  if (h.consumeAturd || h.ventajaDef || h.rebote) return true;
  if (h.danoVerdadero != null) return true;
  if (h.dano && (h.dano.plano != null || h.dano.bas != null)) return true;
  if ((h.ee && h.ee.id) || h.aplicaEE) return true;
  return false;
}

// Ciclo de una reacción concreta: paga RC, cuenta el stat del trigger y
// aplica el efecto declarado por la habilidad (daño plano, ataque con perfil,
// EE + daño verdadero, consumo de Aturdimiento o proc de rebote).
function ejecutarTrigger(u, foe, h, trigger, ctx, reglas, log) {
  ctx = ctx || {};
  if (!h || !u || !foe || u.est.caido || foe.est.caido) return false;
  if (u.pj.enemigo || !u.pj.clase) return false;
  if (!triggerTieneEfecto(h)) return false;
  if (ctx.opts && ctx.opts.noReacciones) return false;
  if (trigger === "esquivar_cac" && ((ctx.opts && ctx.opts.distancia) || 0) > 0) return false;
  if (trigger === "impacto_electrico_aturdido") {
    if (ctx.tipo !== "electrico" || !ctx.dano || ctx.dano.trasDefensas <= 0) return false;
    if (!tieneEE(foe, "aturdimiento")) return false;
  }
  if (trigger === "aturdir_paralizar_exponer" && !ctx.nuevaAturd && !ctx.nuevaExposicion) return false;
  if (trigger === "instantaneo" && h.consumeAturd
    && (foe.est.eeContadores.aturdimiento || 0) < h.consumeAturd) return false;
  const coste = rcDeCoste(h);
  if (u.est.rc < coste) return false;
  gastarRC(u, coste, log, h.nombre);
  const stat = statDeTrigger(trigger);
  if (stat) u.est.stats[stat] = (u.est.stats[stat] || 0) + 1;

  if (h.consumeAturd) {
    foe.est.eeContadores.aturdimiento = Math.max(0,
      (foe.est.eeContadores.aturdimiento || 0) - h.consumeAturd);
  }
  if (h.ventajaDef) {
    u.est.ventajaDef = (u.est.ventajaDef || 0) + h.ventajaDef;
    log.push(`${h.nombre}: +${h.ventajaDef} ventajas defensivas`);
  }
  if (h.consumeAturd || h.ventajaDef) {
    log.push(`${h.nombre}: consume ${h.consumeAturd || 0} contadores de Aturdimiento`);
  }

  const eeId = h.ee && h.ee.id ? normalizarEE(h.ee.id)
    : (h.aplicaEE ? normalizarEE(h.aplicaEE) : null);
  const eePot = eeId
    ? (h.ee && h.ee.pot != null ? h.ee.pot : (h.aturd || reglas.eePotenciaDefecto || 1))
    : 0;

  if (h.ee && h.danoVerdadero != null) {
    const idEE = eeId || "herida";
    const pot = h.ee.pot != null ? h.ee.pot : (reglas.eePotenciaDefecto || 3);
    aplicarEE(foe, idEE, pot, reglas, log, { ignoraInmunidad: true });
    danoDirecto(u, foe, h.danoVerdadero, h.tipoDano || "electrico", reglas, log, { directoPS: true });
    log.push(`${h.nombre} de ${u.pj.nombre}: ${pot} ${nombreEE(foe, idEE)} + ${h.danoVerdadero} verdadero`);
  }

  if (h.dano && h.dano.plano != null) {
    const teniaAturd = tieneEE(foe, "aturdimiento");
    danoDirecto(u, foe, h.dano.plano, h.tipoDano || "electrico", reglas, log);
    if (eeId && eeId !== "aturdimiento") {
      aplicarEE(foe, eeId, eePot, reglas, log, { ignoraInmunidad: true });
      log.push(`${h.nombre} de ${u.pj.nombre}: ${h.dano.plano} ${h.tipoDano || "eléctrico"} + ${eePot} ${nombreEE(foe, eeId)}`);
    }
    const pot = h.aturd || (eeId === "aturdimiento" ? eePot : 1);
    aplicarEE(foe, "aturdimiento", pot, reglas, log, { ignoraInmunidad: true });
    if (!teniaAturd && tieneEE(foe, "aturdimiento")) u.est.stats.aturdidos++;
    log.push(`${h.nombre} de ${u.pj.nombre}: ${h.dano.plano} ${h.tipoDano || "eléctrico"} + Aturdimiento ${pot}`);
  } else if (h.dano && h.dano.bas != null) {
    const r = resolverAtaque(u, foe, {
      defensa: "auto", tipoDano: h.tipoDano || "electrico",
      perfil: perfilDeHabilidad(h),
      aplicaEE: h.aturd ? "aturdimiento" : eeId,
      eePot: h.aturd || eePot, ignoraInmunidad: true,
      noReacciones: true, esReaccion: true, area: !!h.area,
      multVsEE: h.multVsEE || null,
    }, reglas, "trigger:" + trigger);
    log.push(...(r.log || []));
    // Si la habilidad declara a la vez Aturdimiento y otra EE, resolverAtaque
    // solo puede aplicar una: la segunda se aplica aquí.
    if (h.aturd && eeId && eeId !== "aturdimiento") {
      aplicarEE(foe, eeId, eePot, reglas, log, { ignoraInmunidad: true });
    }
  } else if (eeId && h.danoVerdadero == null) {
    // Reacciones de utilidad que solo aplican una EE (marca, herida, etc.).
    aplicarEE(foe, eeId, eePot, reglas, log, { ignoraInmunidad: true });
    log.push(`${h.nombre} de ${u.pj.nombre}: aplica ${eePot} ${nombreEE(foe, eeId)}`);
  }

  if (h.rebote) {
    // 1v1: no hay objetivo secundario. Se cuenta el proc y se deja TODO
    // multiobjetivo documentado en la propia habilidad.
    if (u.est.stats.rebotes === 1) {
      log.push(`${h.nombre} de ${u.pj.nombre}: proc de rebote (sin objetivo secundario en 1v1; TODO multiobjetivo)`);
    }
  }
  return true;
}

// Dispara todas las habilidades conocidas de un trigger en orden de datos.
function dispararTrigger(u, foe, trigger, ctx, reglas, log) {
  let disparado = false;
  for (const h of habilidadesPorTrigger(u, trigger)) {
    if (ejecutarTrigger(u, foe, h, trigger, ctx, reglas, log)) disparado = true;
  }
  return disparado;
}

function gastarRC(u, n, log, motivo) {
  n = Math.min(n, u.est.rc);
  if (n <= 0) return 0;
  u.est.rc -= n;
  u.est.stats.rcGastado += n;
  if (log) log.push(`${u.pj.nombre} gasta ${n} RC${motivo ? " en " + motivo : ""} (${u.est.rc} RC)`);
  return n;
}

function ganarCarga(u, log) {
  // Cualquier habilidad que declare `cargas` define el contador y su tope.
  const h = habilidadesConocidas(u).find(x => x.cargas && x.cargas.max);
  if (!h) return;
  const max = h.cargas.max;
  if (u.est.sobrecarga < max) {
    u.est.sobrecarga++;
    u.est.stats.cargasGanadas++;
    if (log) log.push(`${u.pj.nombre} +1 contador de ${h.nombre} (${u.est.sobrecarga}/${max})`);
  }
}

function danoDirecto(atk, def, valor, tipo, reglas, log, opts) {
  const r = aplicarDano(def, valor, tipo, reglas, log, atk, opts || {});
  if (atk) atk.est.stats.danoInfligido += r.aAG + r.aPS;
  return r;
}

// Wrappers de compatibilidad: test-tormenta.js los invoca directamente.
// Todos delegan en el dispatch por trigger, sin comprobar la clase.
function reaccionDescarga(def, atk, opts, reglas, log) {
  if (!def || !atk) return;
  dispararTrigger(def, atk, "esquivar_cac", { opts: opts || {} }, reglas, log);
}

function reaccionPararrayos(atk, def, reglas, log, motivo) {
  if (!atk || !def) return false;
  return dispararTrigger(atk, def, "aturdir_paralizar_exponer",
    { nuevaAturd: motivo !== "exposición", nuevaExposicion: motivo === "exposición", motivo },
    reglas, log);
}

function reaccionesEstado(atk, def, opts, nuevaAturd, nuevaExposicion, reglas, log) {
  if ((opts && opts.noReacciones) || !atk || !def) return;
  if (nuevaAturd) {
    dispararTrigger(atk, def, "aturdir", { opts, nuevaAturd: true }, reglas, log);
  }
  if (nuevaAturd || nuevaExposicion) {
    dispararTrigger(atk, def, "aturdir_paralizar_exponer",
      { opts, nuevaAturd, nuevaExposicion }, reglas, log);
  }
}

function reaccionRebote(atk, def, tipo, dano, reglas, log) {
  if (!atk || !def) return;
  dispararTrigger(atk, def, "impacto_electrico_aturdido", { tipo, dano }, reglas, log);
}

function resolverAtaque(atk, def, opts, reglas, turno) {
  opts = opts || {};
  const log = [];
  const arma = atk.pj.enemigo ? null : (ARMAS.find(a => a.id === atk.pj.armaId) || ARMAS[0]);
  const tipo = opts.tipoDano || (atk.pj.enemigo ? atk.pj.tipoDano : (arma ? arma.tipo : "contundente"));
  const res = {
    turno, atacante: atk.pj.nombre, defensor: def.pj.nombre,
    tipo, distancia: opts.distancia || 0,
    poder: opts.poder ? opts.poder.nombre : null,
  };
  const espalda = !!(opts.atras && reglas.atrasAutoCritico);
  const ventajaAtk = (opts.ventajaExtra || 0) + (opts.poder && opts.poder.ventajaAtaque ? opts.poder.ventajaAtaque : 0);
  const poolAtk = (atk.pj.atrs.TEC || 0) + ((opts.poder && opts.poder.poolBonus) || 0);
  const umbralAtk = tieneEE(atk, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null;
  const tiroAtk = tirar(poolAtk, { ventaja: ventajaAtk, umbral: umbralAtk, statPlus: false }, reglas);
  let exitosAtk = tiroAtk.exitos;
  const tiles = opts.distancia || 0;
  if (tiles > 0) {
    const penal = Math.floor(tiles / Math.max(1, reglas.distanciaTilesPorExito || 6));
    if (penal > 0) {
      exitosAtk = Math.max(0, exitosAtk - penal);
      log.push(`${atk.pj.nombre} a distancia (${tiles} casillas): −${penal} éxito${penal > 1 ? "s" : ""}`);
    }
  }
  res.tiroAtacante = { n: tiroAtk.n, dados: tiroAtk.dados, exitos: tiroAtk.exitos, efectivos: exitosAtk };

  let modoDef = (opts.defensa && opts.defensa !== "auto") ? defensaForzada(def, opts.defensa, opts, reglas) : elegirDefensa(def, opts, reglas);
  if (modoDef.modo !== "sin") {
    const sinReaccion = tieneEE(def, "aturdimiento") || (reglas.expuestoNoDefiende && def.est.expuesto);
    const puedePagar = reglas.defensaGratisEnTurnoPropio || def.est.ag >= reglas.agPorDefensa;
    if (sinReaccion || !puedePagar) {
      if (!puedePagar && !sinReaccion) log.push(`${def.pj.nombre} sin AG para reaccionar`);
      modoDef = { modo: "sin", pool: 0 };
    }
  }
  const esc = def.pj.enemigo ? null : (ESCUDOS.find(e => e.id === def.pj.escudoId) || ESCUDOS[0]);
  if (modoDef.modo !== "sin" && !reglas.defensaGratisEnTurnoPropio && !def.est.buffs.aguanteGratis) {
    def.est.ag -= reglas.agPorDefensa;
    def.est.stats.agGastado += reglas.agPorDefensa;
  }
  const umbralDef = tieneEE(def, "terror") ? reglas.umbralExito + (reglas.terrorUmbralMas || 0) : null;
  def.est.stats.ataquesRecibidos++;
  if (modoDef.modo !== "sin") def.est.stats.defensasIntentadas++;
  // v3: Celestial AGL que esquiva convierte los 3 en éxitos defensivos
  // (statPlus, umbral defensivo 3+). Se detecta por la pasiva de datos
  // (proficiencia AGI), no por id de clase. El atacante AZ sigue a 4+.
  const statPlusDef = defensaStatPlusDe(def)
    && modoDef.modo === "esquivar"
    && reglas.defensaStatPlusTormentaAGL !== false;
  const tiroDef = modoDef.modo === "sin"
    ? { n: 0, dados: [], exitos: 0, seises: 0 }
    : tirar(modoDef.pool, {
      ventaja: def.est.ventajaDef || 0,
      desventaja: (opts.atras ? 1 : 0) + (def.est.derribado ? 1 : 0),
      umbral: umbralDef,
      statPlus: statPlusDef ? true : reglas.permiteStatPlus,
    }, reglas);
  res.defensa = modoDef.modo;
  res.tiroDefensor = { n: tiroDef.n, dados: tiroDef.dados, exitos: tiroDef.exitos, seises: tiroDef.seises };

  let defiende = false;
  if (modoDef.modo !== "sin") {
    if (tiroDef.exitos > exitosAtk) defiende = true;
    else if (tiroDef.exitos === exitosAtk && reglas.empatePorSeises !== false) {
      if (tiroDef.seises > tiroAtk.seises) defiende = true;
      else if (tiroDef.seises === tiroAtk.seises && reglas.empateChoqueFUE) {
        const ch = choqueFUE(atk, def, reglas, log);
        res.choque = { perdedor: ch.perdedor ? ch.perdedor.pj.nombre : null };
        defiende = true;
      }
    }
  }

  if (defiende) {
    def.est.stats.defensas++;
    def.est.stats.defendido++;
    log.push(`Defensa ${modoDef.modo} de ${def.pj.nombre} (${tiroDef.exitos} vs ${exitosAtk}): ataque anulado`);
    if (modoDef.modo === "desviar") {
      const exceso = Math.max(0, tiroDef.exitos - exitosAtk);
      const dren = exceso * reglas.desvioAGPorHito;
      if (dren > 0) {
        atk.est.ag = Math.max(0, atk.est.ag - dren);
        atk.est.stats.agGastado += dren;
        log.push(`Desvío: ${atk.pj.nombre} pierde ${dren} AG`);
      }
    }
    if (reglas.permitirContraataque && !opts.esContraataque && (modoDef.modo === "desviar" || modoDef.modo === "bloquear") && !def.est.caido && def.est.ag >= reglas.costeContraataque && !tieneEE(def, "aturdimiento")) {
      def.est.ag -= reglas.costeContraataque;
      def.est.stats.agGastado += reglas.costeContraataque;
      log.push(`${def.pj.nombre} contraataca (−${reglas.costeContraataque} AG)`);
      res.contraataque = resolverAtaque(def, atk, { defensa: "auto", esContraataque: true, aplicaEE: def.pj.enemigo ? def.pj.aplicaEE : firmaAplicable(def) }, reglas, turno);
      log.push(...(res.contraataque.log || []));
    }
    if (modoDef.modo === "esquivar") reaccionDescarga(def, atk, opts, reglas, log);
    res.dano = null;
    res.defendido = true;
    res.log = log;
    return res;
  }

  let exitosEfectivos = exitosAtk;
  if (reglas.defensaParcialResta && (modoDef.modo === "esquivar" || modoDef.modo === "bloquear") && tiroDef.exitos > 0 && tiroDef.exitos < exitosEfectivos) {
    exitosEfectivos -= tiroDef.exitos;
    log.push(`${def.pj.nombre} resta ${tiroDef.exitos} éxito${tiroDef.exitos > 1 ? "s" : ""} (${exitosEfectivos} restantes)`);
  }

  const thrBas = reglas.exitosBasico;
  let thrAgr = espalda ? reglas.exitosAgravadoEspalda : reglas.exitosAgravado;
  let thrCrit = espalda ? reglas.exitosCriticoEspalda : reglas.exitosCritico;
  if (tieneEE(atk, "marca")) { thrAgr += reglas.marcaExtraExitos; thrCrit += reglas.marcaExtraExitos; }
  const expuestoDef = reglas.expuestoAutoCritico && def.est.expuesto;
  let pasaBas = exitosEfectivos >= thrBas;
  let pasaAgr = exitosEfectivos >= thrAgr;
  let pasaCrit = exitosEfectivos >= thrCrit;
  if (opts.cargado && reglas.cargadoAseguraAgravado && pasaBas) pasaAgr = true;
  if (expuestoDef && exitosEfectivos >= 1) { pasaBas = true; pasaAgr = true; pasaCrit = true; }
  const valores = opts.perfil ? opts.perfil.slice()
    : (atk.pj.enemigo ? valoresEnemigo(atk.pj, reglas) : valoresArma(atk.pj, reglas).valores);
  let bruto = (pasaBas ? valores[0] : 0) + (pasaAgr ? valores[1] : 0) + (pasaCrit ? valores[2] : 0);
  let potImbuido = 0;
  if (opts.poder) {
    if (opts.poder.danoFlat) bruto += opts.poder.danoFlat;
    if (opts.poder.danoMult) bruto = Math.round(bruto * opts.poder.danoMult);
  }
  if (atk.est.buffs.bonoDano) bruto += atk.est.buffs.bonoDano;
  if (atk.est.buffs.imbuidoElectrico) {
    const imb = atk.est.buffs.imbuidoElectrico;
    bruto += imb.dano || 40;
    potImbuido = imb.aturd || 1;
    delete atk.est.buffs.imbuidoElectrico;
    log.push(`Imbuido Eléctrico: +${imb.dano || 40} daño y +Aturdimiento ${potImbuido}`);
  }
  if (opts.multVsEE && opts.multVsEE.ee.some(id => tieneEE(def, id))) {
    bruto = Math.round(bruto * opts.multVsEE.mult);
    log.push(`Electricidad Dirigida: +50% contra ${opts.multVsEE.ee.map(id => nombreEE(def, id)).join("/")}`);
  }
  if (tieneEE(atk, "debilidad")) bruto = Math.round(bruto / 2);
  const tier = !pasaBas ? "fallo" : pasaCrit ? "critico" : pasaAgr ? "agravado" : "basico";
  res.tier = tier;
  res.danoBruto = bruto;
  if (tier === "fallo") {
    log.push(`${atk.pj.nombre} no logra impactar (${exitosEfectivos} éxito${exitosEfectivos === 1 ? "" : "s"})`);
    res.dano = null;
    res.log = log;
    return res;
  }
  let blindajeExtra = 0;
  if (modoDef.modo === "bloquear" && esc && esc.blindaje) {
    blindajeExtra = esc.blindaje;
    log.push(`Escudo en reacción: +${blindajeExtra} blindaje`);
  }
  const r = aplicarDano(def, bruto, tipo, reglas, log, atk, { blindajeExtra });
  res.dano = r;
  res.aAG = r.aAG; res.aPS = r.aPS;
  if (r.exposicion && reglas.expuestoRecuperaAlGolpear && !r.caido) {
    const recup = def.d.recup;
    def.est.ag = Math.min(def.d.agMax, def.est.ag + recup);
    def.est.expuesto = false;
    log.push(`${def.pj.nombre} recibe golpe estando expuesto: +${recup} AG y deja de estar expuesto`);
  } else if (!r.caido && reglas.recuperacionPisoAG > 0 && def.est.ag < reglas.recuperacionPisoAG && def.est.ag > 0) {
    const recup = def.d.recup;
    def.est.ag = Math.min(def.d.agMax, def.est.ag + recup);
    log.push(`${def.pj.nombre} bajo ${reglas.recuperacionPisoAG} AG: +${recup} AG`);
  }
  let nuevaAturd = false;
  if (opts.aplicaEE) {
    const tenia = tieneEE(def, opts.aplicaEE);
    let pot = opts.eePot != null ? opts.eePot : (reglas.eePorTier && reglas.eePorTier[tier] != null ? reglas.eePorTier[tier] : (reglas.eePotenciaDefecto || 1));
    pot += potImbuido + (atk.est.refuerzoEstado || 0) + (atk.est.buffs.bonoEEPot || 0);
    if (atk.est.refuerzoEstado) atk.est.refuerzoEstado = 0;
    const ignoraInm = opts.ignoraInmunidad || (atk.pj.clase && atk.pj.clase.ignoraInmunidadAturd);
    aplicarEE(def, opts.aplicaEE, pot, reglas, log, { ignoraInmunidad: ignoraInm });
    if (opts.aplicaEE === "aturdimiento" && !tenia && tieneEE(def, "aturdimiento")) {
      nuevaAturd = true;
      atk.est.stats.aturdidos++;
    }
  }
  if (opts.limpiaEE) {
    delete def.est.eeActivos[opts.limpiaEE];
    def.est.eeContadores[opts.limpiaEE] = 0;
    log.push(`${def.pj.nombre} pierde ${nombreEE(def, opts.limpiaEE)} (Golpe Sobrecarga)`);
  }
  atk.est.stats.danoInfligido += r.aAG + r.aPS;
  atk.est.stats.impactos++;
  if (tier === "critico") atk.est.stats.criticos++;
  reaccionesEstado(atk, def, opts, nuevaAturd, !!r.exposicion, reglas, log);
  reaccionRebote(atk, def, tipo, r, reglas, log);
  res.log = log;
  return res;
}

function inicioTurno(u, reglas, log, ciclo) {
  // Acredita el RC acumulado por daño del ciclo anterior con su tope por turno.
  cobrarRCPorDano(u, reglas, log);
  u.est.acciones = { ap: true, as: true, apExtra: false };
  u.est.rcPorDano = { acum: 0, ganado: 0 };
  u.est.ventajaDef = u.est.buffs.ventajaDef || 0;
  if (u.est.buffs.hipercarga) {
    delete u.est.buffs.hipercarga;
    delete u.est.buffs.aguanteGratis;
    log.push(`${u.pj.nombre} deja de estar en Hipercarga`);
  }
  if (u.est.buffs.formaTormenta) {
    delete u.est.buffs.formaTormenta;
    delete u.est.buffs.bonoDano;
    delete u.est.buffs.bonoEEPot;
    log.push(`${u.pj.nombre} sale de Forma Tormenta`);
  }
  if (u.est.derribado) {
    u.est.derribado = false;
    log.push(`${u.pj.nombre} se levanta`);
  }
  if (!tieneEE(u, "cansancio")) {
    u.est.ag = Math.min(u.d.agMax, u.est.ag + u.d.recup);
    log.push(`${u.pj.nombre} recupera ${u.d.recup} AG`);
  } else {
    log.push(`${u.pj.nombre} no recupera AG (Cansancio)`);
  }
  if (u.est.moribundo && !u.est.caido && u.est.ps < 0) {
    const c = Math.max(1, Math.round(Math.max(1, u.d.umbral) * reglas.moribundoRecupPct / 100));
    u.est.ps = Math.min(0, u.est.ps + c);
    log.push(`${u.pj.nombre} estabiliza ${c} PS (moribundo: ${u.est.ps})`);
  }
  if (reglas.rcModo === "propuesta") {
    const renta = u.d.rcRenta;
    u.est.rc = Math.min(u.d.rcMax, u.est.rc + renta);
    if (renta) log.push(`${u.pj.nombre} +${renta} RC (${u.est.rc}/${u.d.rcMax})`);
  } else {
    let renta = reglas.catalizacion ? reglas.catalizacionPorTurno : 0;
    if (reglas.racimoArquetipo && u.pj.enemigo === undefined) {
      if (u.pj.arquetipo === "Especialista") renta += reglas.especialistaRCPasivo;
    }
    if (renta) { u.est.rc = Math.min(u.d.rcMax, u.est.rc + renta); log.push(`${u.pj.nombre} +${renta} RC`); }
  }
  for (const id of Object.keys(u.est.eeActivos)) {
    if (reglas.eeDecaePorTurno) {
      u.est.eeActivos[id]--;
      if (u.est.eeActivos[id] <= 0) { delete u.est.eeActivos[id]; log.push(`${u.pj.nombre} se recupera de ${nombreEE(u, id)}`); }
    }
  }
  if (u.est.buffs && u.est.buffs.ventajaDefCiclos != null) {
    u.est.buffs.ventajaDefCiclos--;
    if (u.est.buffs.ventajaDefCiclos <= 0) { u.est.ventajaDef = 0; u.est.buffs.ventajaDef = 0; }
  }
  u.est.expuesto = u.est.ag <= 0;
}

function elegirPoder(u, reglas, log) {
  if (tieneEE(u, "rabia")) return null;
  const disponibles = (u.pj.poderes || []).map(id => PODERES.find(p => p.id === id)).filter(Boolean);
  const asequibles = disponibles.filter(p => u.est.rc >= (reglas.rcCostes[String(p.tier)] != null ? reglas.rcCostes[String(p.tier)] : p.rc));
  if (!asequibles.length) return null;
  const cura = asequibles.find(p => p.curaPS && u.est.ps < u.d.psMax * 0.6);
  if (cura) return cura;
  const recup = asequibles.find(p => p.recupsAG && u.est.ag < u.d.agMax * 0.4);
  if (recup) return recup;
  const ataque = asequibles.filter(p => p.tipo === "ataque").sort((a, b) => (b.danoFlat || 0) - (a.danoFlat || 0))[0];
  return ataque || null;
}

function pagarPoder(u, p, reglas, log) {
  const coste = reglas.rcCostes[String(p.tier)] != null ? reglas.rcCostes[String(p.tier)] : p.rc;
  u.est.rc -= coste;
  u.est.stats.rcGastado += coste;
  log.push(`${u.pj.nombre} usa ${p.nombre} (−${coste} RC)`);
  if (p.tipo === "utilidad") {
    if (p.curaPS) {
      const c = p.pctPS ? Math.round(u.d.psMax * p.pctPS / 100) : p.curaPS;
      u.est.ps = Math.min(u.d.psMax, u.est.ps + c);
      log.push(`Cura ${c} PS (${u.est.ps}/${u.d.psMax})`);
    }
    if (p.recupsAG) {
      const c = Math.round(u.d.recup * p.recupsAG);
      u.est.ag = Math.min(u.d.agMax, u.est.ag + c);
      log.push(`+${c} AG`);
    }
    if (p.ventajaDef) {
      u.est.ventajaDef = p.ventajaDef;
      u.est.buffs.ventajaDef = p.ventajaDef;
      u.est.buffs.ventajaDefCiclos = 2;
    }
    if (p.accionExtra) u.est.acciones.ap = true;
  }
  return coste;
}

function pagarAccionHabilidad(u, h, preferAP) {
  if (preferAP && u.est.acciones.ap) { u.est.acciones.ap = false; return "AP"; }
  if (h.coste && h.coste.as && u.est.acciones.as) { u.est.acciones.as = false; return "AS"; }
  return null;
}

// ── Ejecución genérica de habilidades (campos de datos, no ids) ────────
function usarRecuperaAG(u, h, rc, reglas, log) {
  if (!h || !h.sim || !h.sim.recuperaAGPorRC) return false;
  if (h.coste && h.coste.as && !u.est.acciones.as) return false;
  if (u.est.rc < 1) return false;
  rc = clamp(rc, 1, h.sim.maxRC || 3);
  if (u.est.rc < rc) rc = u.est.rc;
  if (rc < 1) return false;
  gastarRC(u, rc, log, h.nombre);
  const recs = (h.sim.recuperaAGPorRC[rc]) || (2 + rc - 1);
  const gain = Math.round(recs * u.d.recup);
  u.est.ag = Math.min(u.d.agMax, u.est.ag + gain);
  u.est.stats.agRecuperado += gain;
  u.est.stats.sobrecargas++;
  if (h.coste && h.coste.as) u.est.acciones.as = false;
  log.push(`${h.nombre} de ${u.pj.nombre}: ${recs} recuperaciones = +${gain} AG (−${rc} RC)`);
  return true;
}

function usarRefuerzoEstado(u, h, rc, log) {
  if (!h || !h.refuerzoEstadoPorRC || u.est.rc < 1) return false;
  rc = clamp(rc, 1, Math.min(3, u.est.rc));
  gastarRC(u, rc, log, h.nombre);
  const ref = h.refuerzoEstadoPorRC * rc;
  u.est.refuerzoEstado += ref;
  log.push(`${h.nombre}: Refuerzo Estado +${ref}`);
  return true;
}

function usarBuff(u, h, log, foe, reglas) {
  if (!h || !h.sim) return false;
  reglas = reglas || REGLAS_DEF;
  const coste = rcDeCoste(h);
  if (u.est.rc < coste) return false;
  if (h.coste && h.coste.as && !u.est.acciones.as) return false;
  gastarRC(u, coste, log, h.nombre);
  if (h.coste && h.coste.as) u.est.acciones.as = false;
  if (h.sim.buff === "imbuidoElectrico") {
    u.est.buffs.imbuidoElectrico = {
      dano: h.sim.danoExtra || 40,
      aturd: h.sim.aturdExtra || 1,
    };
    log.push(`${h.nombre} activo: próximo ataque +${h.sim.danoExtra || 40} y +Aturdimiento ${h.sim.aturdExtra || 1}`);
  }
  if (h.sim.buff === "hipercarga") {
    u.est.acciones.apExtra = true;
    u.est.buffs.hipercarga = true;
    u.est.buffs.aguanteGratis = true;
    log.push(`${h.nombre} ★: +1 Acción Adicional y sin coste de Aguante hasta el próximo turno`);
  }
  if (h.sim.buff === "formaTormenta") {
    u.est.buffs.formaTormenta = true;
    u.est.buffs.bonoDano = h.sim.bonoDano || 20;
    u.est.buffs.bonoEEPot = h.sim.bonoEEPot || 2;
    log.push(`${h.nombre}: +${h.sim.bonoDano || 20} daño y +${h.sim.bonoEEPot || 2} Aturdimiento hasta fin de turno`);
    if (h.activacion && h.activacion.rayo && foe && !foe.est.caido
      && (foe.est.eeContadores.aturdimiento || 0) >= 3) {
      const rayo = h.activacion.rayo;
      if (rayo.dano && rayo.dano.bas != null) {
        const r = resolverAtaque(u, foe, {
          defensa: "auto", tipoDano: rayo.tipoDano || "electrico",
          perfil: [rayo.dano.bas || 0, rayo.dano.agr || 0, rayo.dano.crit || 0],
          aplicaEE: rayo.aturd ? "aturdimiento" : null, eePot: rayo.aturd || 0,
          ignoraInmunidad: true, noReacciones: true, esReaccion: true,
        }, reglas, "activacion:" + h.id);
        log.push(...(r.log || []));
      } else {
        log.push(`${h.nombre}: rayo de activación sobre ${foe.pj.nombre} (${foe.est.eeContadores.aturdimiento} contadores; perfil de daño TODO, no se aplica)`);
      }
    }
  }
  return true;
}

function ejecutarAtaqueHabilidad(u, foe, h, reglas, log, opts) {
  opts = opts || {};
  if (!h || !h.dano || foe.est.caido) return null;
  const costeBase = rcDeCoste(h);
  if (u.est.rc < costeBase) return null;
  if (!pagarAccionHabilidad(u, h, opts.preferAP !== false)) return null;
  const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
  gastarRC(u, Math.min(ef.costeTotal, u.est.rc), log, h.nombre);

  const tipo = h.tipoDano || "electrico";
  const mult = (h.multVsEE && h.multVsEE.ee.some(id => tieneEE(foe, id)))
    ? (h.multVsEE.mult || 1) : 1;

  // Daño plano: no pasa por la oposición Bas/Agr/Crit, pero sí por defensas.
  if (h.dano.plano != null) {
    const valor = Math.round((h.dano.plano || 0) * mult);
    const r = danoDirecto(u, foe, valor, tipo, reglas, log);
    const eeId = ef.ee || (ef.aturd > 0 ? "aturdimiento" : null);
    const eePot = ef.ee ? ef.eePot : ef.aturd;
    if (eeId) {
      aplicarEE(foe, eeId, eePot, reglas, log, { ignoraInmunidad: true });
    }
    log.push(`${h.nombre} de ${u.pj.nombre}: ${valor} ${tipo} plano${eeId ? ` + ${eePot} ${nombreEE(foe, eeId)}` : ""}`);
    if (tipo === "electrico") ganarCarga(u, log);
    return r;
  }

  const aplicaEE = ef.ee || (ef.aturd > 0 ? "aturdimiento" : null);
  const eePot = ef.ee ? ef.eePot : ef.aturd;
  log.push(`${h.nombre} de ${u.pj.nombre}${ef.extraRC ? ` (+${ef.extraRC} RC extra)` : ""}: perfil ${ef.perfil.join("/")}, Aturdimiento ${ef.aturd}${ef.ee ? `, ${ef.ee} ${ef.eePot}` : ""}`);
  const r = resolverAtaque(u, foe, {
    defensa: "auto", distancia: 0, tipoDano: tipo,
    perfil: ef.perfil,
    aplicaEE: aplicaEE,
    eePot: eePot,
    area: !!h.area, multVsEE: h.multVsEE || null, limpiaEE: ef.limpiaEE,
  }, reglas, opts.turno || h.id);
  log.push(...(r.log || []));
  // Aturdimiento declarado junto a otra EE: resolverAtaque aplica la primera.
  if (ef.ee && ef.ee !== "aturdimiento" && ef.aturd > 0) {
    aplicarEE(foe, "aturdimiento", ef.aturd, reglas, log, { ignoraInmunidad: true });
  }
  if (tipo === "electrico") ganarCarga(u, log);
  return r;
}

// ── Wrappers de compatibilidad (mismos nombres/firmas de test-tormenta) ─
function usarSobrecarga(u, rc, reglas, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.recuperaAGPorRC);
  if (!h) return false;
  return usarRecuperaAG(u, h, rc, reglas, log);
}

function usarImbuido(u, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.buff === "imbuidoElectrico");
  if (!h || u.est.buffs.imbuidoElectrico) return false;
  return usarBuff(u, h, log, null, REGLAS_DEF);
}

function usarCanalizacion(u, rc, log) {
  const h = habilidadesConocidas(u).find(x => x.refuerzoEstadoPorRC);
  if (!h) return false;
  return usarRefuerzoEstado(u, h, rc, log);
}

function usarResistenciaElectrica(u, foe, log) {
  const h = habilidadesConocidas(u).find(x => x.trigger === "instantaneo" && x.consumeAturd);
  if (!h) return false;
  return ejecutarTrigger(u, foe, h, "instantaneo", {}, REGLAS_DEF, log);
}

function usarHipercarga(u, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.buff === "hipercarga");
  if (!h || !u.est.acciones.as) return false;
  return usarBuff(u, h, log, null, REGLAS_DEF);
}

function usarFormaTormenta(u, foe, log) {
  const h = habilidadesConocidas(u).find(x => x.sim && x.sim.buff === "formaTormenta");
  if (!h || !u.est.acciones.as) return false;
  return usarBuff(u, h, log, foe, REGLAS_DEF);
}

function ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, etiqueta) {
  if (!u.est.acciones.ap && !u.est.acciones.as) return null;
  const accion = u.est.acciones.ap ? "AP" : "AS";
  if (u.est.acciones.ap) u.est.acciones.ap = false; else u.est.acciones.as = false;
  const arma = ARMAS.find(a => a.id === u.pj.armaId) || ARMAS[0];
  const r = resolverAtaque(u, foe, {
    defensa: "auto", distancia: arma.cac ? 0 : Math.round((arma.rango || 0) * 6),
    aplicaEE: firmaAplicable(u),
  }, reglas, `${ciclo}.${idx}${etiqueta || ""}`);
  log.push(`Ataque ${accion} de ${u.pj.nombre}:`);
  log.push(...(r.log || []));
  return r;
}

function ataqueHabilidadTormenta(u, foe, reglas, log, ciclo, idx, id, preferAP) {
  const h = habilidadDe(u, id);
  if (!h) return null;
  return ejecutarAtaqueHabilidad(u, foe, h, reglas, log, {
    preferAP: preferAP !== false, turno: `${ciclo}.${idx}${h.id}`,
  });
}

// ── IA por utilidad ────────────────────────────────────────────────────
// EV = P(hit real) × daño medio neto − coste/(regen+1). El daño medio usa el
// perfil efectivo (escalaRC/cargas) y la defensa real del rival; la reserva
// de RC se respeta salvo que el gasto sea la propia reserva (coste >= reserva).
// EV de una habilidad de daño plano: no hay tirada de impacto, el valor es
// el daño fijo menos las defensas del objetivo y el coste de RC amortizado.
function valorAtaquePlano(u, foe, h, reglas) {
  const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
  const tipo = h.tipoDano || "electrico";
  const mult = (h.multVsEE && h.multVsEE.ee.some(id => tieneEE(foe, id)))
    ? (h.multVsEE.mult || 1) : 1;
  const bruto = Math.round((h.dano.plano || 0) * mult);
  const neto = Math.max(0, bruto - (foe.d.rsSplit[tipo] || 0) - (foe.d.blindaje[tipo] || 0));
  const ev = neto - ef.costeTotal / ((u.d.rcRegen || 0) + 1);
  return { tipo: "habilidad", h, ef, ev, bruto, neto, plano: true };
}

function valorAtaqueHabilidad(u, foe, h, reglas) {
  const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
  if (!ef.perfil) return valorAtaquePlano(u, foe, h, reglas);
  const prob = probAtaqueReal(u, foe, reglas);
  const tipo = h.tipoDano || "electrico";
  const mult = (h.multVsEE && h.multVsEE.ee.some(id => tieneEE(foe, id)))
    ? (h.multVsEE.mult || 1) : 1;
  const v = valorPerfilNeto(u, foe, ef.perfil, prob, tipo, mult);
  const ev = prob.p.bas * v.neto - ef.costeTotal / ((u.d.rcRegen || 0) + 1);
  return { tipo: "habilidad", h, ef, prob, ev, bruto: v.bruto, neto: v.neto };
}

function valorAtaqueNormal(u, foe, reglas) {
  const prob = probAtaqueReal(u, foe, reglas);
  const arma = ARMAS.find(a => a.id === u.pj.armaId) || ARMAS[0];
  const perfil = valoresArma(u.pj, reglas).valores.slice();
  if (u.est.buffs.bonoDano) perfil[0] += u.est.buffs.bonoDano;
  if (u.est.buffs.imbuidoElectrico) perfil[0] += u.est.buffs.imbuidoElectrico.dano || 40;
  const v = valorPerfilNeto(u, foe, perfil, prob, arma.tipo, 1);
  return {
    tipo: "normal", h: null, arma, perfil, prob,
    ev: prob.p.bas * v.neto, bruto: v.bruto, neto: v.neto, costeTotal: 0,
  };
}

function elegirAtaqueUtilidad(u, foe, reglas) {
  const reserva = reservaRC(u);
  const candidatos = [];
  for (const h of habilidadesConocidas(u)) {
    if (!h.activa || !h.dano) continue;
    const ef = perfilHabilidadEfectivo(u, foe, h, reglas);
    if (!puedeGastarRC(u, ef.costeTotal, reserva)) continue;
    const v = h.dano.plano != null
      ? valorAtaquePlano(u, foe, h, reglas)
      : valorAtaqueHabilidad(u, foe, h, reglas);
    candidatos.push(Object.assign({ costeTotal: ef.costeTotal, reserva }, v));
  }
  candidatos.push(Object.assign({ reserva }, valorAtaqueNormal(u, foe, reglas)));
  candidatos.sort((a, b) => b.ev - a.ev);
  return candidatos[0];
}

function turnoHabilidades(u, foe, reglas, log, ciclo, idx) {
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido) return false;
  if (u.est.expuesto) { log.push(`${u.pj.nombre} está expuesto y no puede actuar`); return false; }

  const reserva = reservaRC(u);
  const habs = habilidadesConocidas(u);

  // Instantáneos reactivos (p. ej. consumir cargas de Aturdimiento).
  // Los defensivos solo se convierten si la unidad está en peligro.
  for (const h of habs.filter(x => x.trigger === "instantaneo" && triggerTieneEfecto(x))) {
    if (u.est.rc < rcDeCoste(h)) continue;
    const enPeligro = u.est.ag < u.d.agMax * 0.35 || u.est.ps < u.d.psMax * 0.35;
    if (h.consumeAturd && !enPeligro) continue;
    if (!puedeGastarRC(u, rcDeCoste(h), reserva)) continue;
    ejecutarTrigger(u, foe, h, "instantaneo", {}, reglas, log);
  }

  // Refuerzo de estado (1 RC = N cargas) antes de atacar.
  if (!u.est.refuerzoEstado && !tieneEE(foe, "aturdimiento")) {
    for (const h of habs) {
      if (!h.refuerzoEstadoPorRC) continue;
      if (!puedeGastarRC(u, 1, reserva)) break;
      usarRefuerzoEstado(u, h, 1, log);
      break;
    }
  }

  // Buffs declarados por datos.
  for (const h of habs) {
    if (!h.sim || !h.sim.buff) continue;
    if (!puedeGastarRC(u, rcDeCoste(h), reserva)) continue;
    if (h.sim.buff === "imbuidoElectrico") {
      if (!u.est.buffs.imbuidoElectrico) usarBuff(u, h, log, foe, reglas);
    } else if (h.sim.buff === "hipercarga") {
      if (u.est.acciones.as && !u.est.buffs.hipercarga && u.est.ps > u.d.psMax * 0.5) {
        usarBuff(u, h, log, foe, reglas);
      }
    } else if (h.sim.buff === "formaTormenta") {
      if (u.est.acciones.as && !u.est.buffs.formaTormenta) {
        usarBuff(u, h, log, foe, reglas);
      }
    }
  }

  let atacado = false;
  if (u.est.acciones.ap && !foe.est.caido) {
    const eleccion = elegirAtaqueUtilidad(u, foe, reglas);
    let r = null;
    if (eleccion && eleccion.tipo === "habilidad") {
      r = ejecutarAtaqueHabilidad(u, foe, eleccion.h, reglas, log,
        { preferAP: true, turno: `${ciclo}.${idx}` });
    }
    if (!r) r = ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, "ap");
    atacado = !!r;
  }

  if (!foe.est.caido && u.est.acciones.apExtra) {
    u.est.acciones.apExtra = false;
    log.push(`Hipercarga: Acción Adicional`);
    ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, "extra");
    atacado = true;
  }

  if (!foe.est.caido && atacado && u.est.acciones.as) {
    const coste = u.est.buffs.aguanteGratis ? 0 : reglas.costeASextra;
    if (u.est.ag >= coste + Math.round(u.d.recup * 0.5)) {
      if (coste) { u.est.ag -= coste; u.est.stats.agGastado += coste; }
      u.est.acciones.as = false;
      log.push(`→ Acción Adicional (−${coste} AG):`);
      ataqueNormalGenerico(u, foe, reglas, log, ciclo, idx, "as");
    }
  }

  if (!foe.est.caido && u.est.acciones.as && u.est.rc >= 1 && u.est.ag < u.d.agMax * 0.4) {
    const h = habs.find(x => x.sim && x.sim.recuperaAGPorRC);
    if (h) usarRecuperaAG(u, h, Math.min(h.sim.maxRC || 3, u.est.rc), reglas, log);
  }
  return atacado;
}

function turnoTormenta(u, foe, reglas, log, ciclo, idx) {
  return turnoHabilidades(u, foe, reglas, log, ciclo, idx);
}

function turnoIA(u, enemigo, reglas, log, ciclo, orden, idx) {
  if (u.est.caido || enemigo.est.caido) return;
  // El motor entra al turno de habilidades por DATOS (la clase declara
  // habilidades), nunca por id de clase.
  if (habilidadesConocidas(u).length) {
    return turnoHabilidades(u, enemigo, reglas, log, ciclo, idx);
  }
  inicioTurno(u, reglas, log, ciclo);
  if (u.est.caido) return;
  if (u.est.expuesto) { log.push(`${u.pj.nombre} está expuesto y no puede actuar`); return; }
  let atacado = false;
  const quiereCargar = !u.pj.enemigo && u.est.ag >= reglas.cargadoCosteAG + u.d.recup;
  if (quiereCargar) {
    u.est.ag -= reglas.cargadoCosteAG;
    u.est.stats.agGastado += reglas.cargadoCosteAG;
    log.push(`${u.pj.nombre} se carga (−${reglas.cargadoCosteAG} AG)`);
  }
  let p = elegirPoder(u, reglas, log);
  if (p) pagarPoder(u, p, reglas, log);
  if (p && p.tipo === "utilidad") p = null;
  let opts = { defensa: "auto", cargado: quiereCargar, aplicaEE: u.pj.enemigo ? u.pj.aplicaEE : firmaAplicable(u) };
  if (!u.pj.enemigo) {
    const arma = ARMAS.find(a => a.id === u.pj.armaId) || ARMAS[0];
    opts.tipoDano = p && tipoDePoder(p) ? tipoDePoder(p) : arma.tipo;
    opts.distancia = arma.cac ? 0 : Math.round(arma.rango * 6);
  } else {
    opts.distancia = 0;
  }
  if (p && p.tipo === "ataque") { opts.poder = p; opts.eePot = p.ee ? p.ee.pot : null; if (p.ee && !opts.aplicaEE) opts.aplicaEE = claseEEde(u); }
  const r = resolverAtaque(u, enemigo, opts, reglas, `${ciclo}.${idx}`);
  log.push(...(r.log || []));
  atacado = true;
  if (!enemigo.est.caido && u.est.acciones.as && u.est.ag >= reglas.costeASextra + Math.round(u.d.recup * 0.5)) {
    u.est.ag -= reglas.costeASextra;
    u.est.stats.agGastado += reglas.costeASextra;
    u.est.acciones.as = false;
    const r2 = resolverAtaque(u, enemigo, Object.assign({}, opts, { poder: null, cargado: false, ventajaExtra: 0 }), reglas, `${ciclo}.${idx}as`);
    log.push(`→ Acción Adicional (−${reglas.costeASextra} AG):`);
    log.push(...(r2.log || []));
  }
  return atacado;
}

function firmaAplicable(u) {
  if (u.pj.enemigo) return null;
  if (u.pj.clase && u.pj.clase.firma && u.pj.aplicaFirma !== false) return claseEEde(u);
  return null;
}

function claseEEde(u) {
  if (!u.pj.clase) return null;
  const map = {
    "Aturdimiento": "aturdimiento", "Herida": "herida", "Vulnerabilidad": "herida",
    "Cansancio": "cansancio", "Debilidad": "debilidad", "Fractura": "fractura",
    "Terror": "terror", "Marca": "marca", "Parálisis": "paralisis", "Rabia": "rabia",
    // Firmas de habilidades_9: se resuelven a la EES canónica existente.
    "Invocación": "marca", "Invocacion": "marca", "Combos": "marca",
  };
  return map[u.pj.clase.firma] || null;
}

function tipoDePoder(p) {
  if (p.ee || p.nombre.toLowerCase().includes("cataclismo")) return null;
  return p.tipoDano || null;
}

function iniciativa(a, b, reglas) {
  for (let i = 0; i < 10; i++) {
    const ta = tirar(a.pj.atrs.VOL || 0, {}, reglas);
    const tb = tirar(b.pj.atrs.VOL || 0, {}, reglas);
    if (ta.exitos !== tb.exitos) return ta.exitos > tb.exitos ? [a, b] : [b, a];
    if (ta.seises !== tb.seises && ta.exitos === tb.exitos) return ta.seises > tb.seises ? [a, b] : [b, a];
  }
  return [a, b];
}

function duelo(uA, uB, reglas, opciones) {
  opciones = opciones || {};
  const log = [];
  const orden = iniciativa(uA, uB, reglas);
  log.push(`Iniciativa: ${orden[0].pj.nombre} (${orden[0].pj.atrs.VOL} VOL) vs ${orden[1].pj.nombre}`);
  let ciclo = 0;
  while (ciclo < reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido) {
    ciclo++;
    for (let i = 0; i < orden.length; i++) {
      const u = orden[i], foe = orden[1 - i];
      if (u.est.caido || foe.est.caido) continue;
      turnoIA(u, foe, reglas, log, ciclo, orden, i);
    }
  }
  let ganador = null, empate = false;
  if (!uA.est.caido && uB.est.caido) ganador = uA;
  else if (uA.est.caido && !uB.est.caido) ganador = uB;
  else if (uA.est.ps === uB.est.ps) empate = true;
  else ganador = uA.est.ps > uB.est.ps ? uA : uB;
  return { ganador, empate, ciclo, log, a: uA.est, b: uB.est, limite: ciclo >= reglas.maxCiclosAuto && !uA.est.caido && !uB.est.caido };
}

function autoBatalla(cfgPj, cfgEnemigo, reglas, n, seed) {
  const acc = {
    n, victorias: 0, derrotas: 0, empates: 0, limite: 0,
    ciclos: 0, psRestantePct: 0, danoInfligido: 0, danoRecibido: 0,
    rcGastado: 0, agGastado: 0, exposiciones: 0, eeAplicados: 0, criticos: 0, defendido: 0,
    rebotes: 0, sobrecargas: 0, aturdidos: 0, fulguraciones: 0, pararrayos: 0,
    descargas: 0, cargasGanadas: 0, agRecuperado: 0,
  };
  for (let i = 0; i < n; i++) {
    semilla((seed || 1) + i * 7919);
    const pj = crearPJ(cfgPj);
    const em = crearEnemigo(cfgEnemigo);
    const uA = crearUnidad(pj, reglas);
    const uB = crearUnidad(em, reglas);
    const r = duelo(uA, uB, reglas);
    if (r.ganador === uA) acc.victorias++;
    else if (r.ganador === uB) acc.derrotas++;
    else if (r.limite) acc.limite++;
    else acc.empates++;
    acc.ciclos += r.ciclo;
    acc.psRestantePct += uA.est.ps / uA.d.psMax * 100;
    acc.danoInfligido += uA.est.stats.danoInfligido;
    acc.danoRecibido += uA.est.stats.danoRecibido;
    acc.rcGastado += uA.est.stats.rcGastado;
    acc.agGastado += uA.est.stats.agGastado;
    acc.exposiciones += uA.est.stats.exposiciones;
    acc.eeAplicados += uA.est.stats.eeAplicados;
    acc.criticos += uA.est.stats.criticos;
    acc.defendido += uA.est.stats.defendido;
    acc.rebotes += uA.est.stats.rebotes;
    acc.sobrecargas += uA.est.stats.sobrecargas;
    acc.aturdidos += uA.est.stats.aturdidos;
    acc.fulguraciones += uA.est.stats.fulguraciones;
    acc.pararrayos += uA.est.stats.pararrayos;
    acc.descargas += uA.est.stats.descargas;
    acc.cargasGanadas += uA.est.stats.cargasGanadas;
    acc.agRecuperado += uA.est.stats.agRecuperado;
  }
  for (const k of ["ciclos", "psRestantePct", "danoInfligido", "danoRecibido", "rcGastado", "agGastado", "exposiciones", "eeAplicados", "criticos", "defendido",
    "rebotes", "sobrecargas", "aturdidos", "fulguraciones", "pararrayos", "descargas", "cargasGanadas", "agRecuperado"]) acc[k] = acc[k] / n;
  return acc;
}

function monteCarlo(cfgPj, cfgEnemigo, opts, reglas, n, seed) {
  const res = {
    n, defendido: 0, impactos: 0, fallos: 0, basico: 0, agravado: 0, critico: 0,
    danoTotal: 0, danoAG: 0, danoPS: 0, muertes: 0, exposiciones: 0, hist: [], logs: null,
  };
  for (let i = 0; i < n; i++) {
    semilla((seed || 1) + i * 104729);
    const pj = crearPJ(cfgPj);
    const em = crearEnemigo(cfgEnemigo);
    const uA = crearUnidad(pj, reglas);
    const uB = crearUnidad(em, reglas);
    const r = resolverAtaque(uA, uB, Object.assign({ defensa: "auto" }, opts), reglas, "MC");
    if (i === 0) res.logs = r.log;
    if (r.defendido) res.defendido++;
    else if (!r.dano) res.fallos++;
    else {
      res.impactos++;
      res[r.tier]++;
      res.danoTotal += r.dano.trasDefensas;
      res.danoAG += r.dano.aAG;
      res.danoPS += r.dano.aPS;
      const bi = Math.floor(r.dano.trasDefensas / 20);
      res.hist[bi] = (res.hist[bi] || 0) + 1;
      if (r.dano.caido || r.dano.muerto) res.muertes++;
      if (r.dano.exposicion) res.exposiciones++;
    }
  }
  res.pctDefendido = res.defendido / n * 100;
  res.pctFallos = res.fallos / n * 100;
  res.pctBasico = res.basico / n * 100;
  res.pctAgravado = res.agravado / n * 100;
  res.pctCritico = res.critico / n * 100;
  res.danoMedio = res.danoTotal / n;
  res.danoMedioImpacto = res.impactos ? res.danoTotal / res.impactos : 0;
  return res;
}

function resumenReglas(reglas) {
  return {
    modoRC: reglas.rcModo === "propuesta" ? `Propuesta: Máx ${reglas.rcMaxBase} + ${reglas.rcMaxPorPt}/RC-pt, renta ${reglas.rcRentaBase}→5 por Ánima` : (reglas.catalizacion ? "Legacy + catalización" : "Legacy estático"),
    escala: `daño ${reglas.valBasico}/${reglas.valAgravado}/${reglas.valCritico}`,
    umbrales: `Básico ≥${reglas.exitosBasico}; Agravado ≥${reglas.exitosAgravado}; Crítico ≥${reglas.exitosCritico}; espalda: crítico ≥${reglas.exitosCriticoEspalda}`,
    distancia: `−1 éxito por cada ${reglas.distanciaTilesPorExito} casillas`,
    ee: `EE a ${reglas.eeUmbral} ptos (${reglas.eePorTier.basico}/${reglas.eePorTier.agravado}/${reglas.eePorTier.critico} por tier)`,
    moribundo: `Umbral ${reglas.umbralVidaPorCON}×CON + ${reglas.umbralVidaPorPoder}×Poder`,
  };
}
