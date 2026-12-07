// DEUDA: proxy Vulnerabilidad por Combos (freeze v3) para velocista (combos no existe como EE, usa herida/vulnerabilidad).
// ── MULTICLASE TORMENTA · ÁNIMA 10-20 ─────────────────────────────────
// Extensión del simulador single-class 0-9. Se carga DESPUÉS de datos.js y
// motor.js (script tag o vm.runInThisContext). No modifica los ficheros
// existentes: parchea `crearPJ` y `derivadosPorAnima` en el global para
// aceptar Ánima 10-20, y expone las funciones puras para tests.
//
// Regla implementada (la pedida):
//   · A partir de Ánima 10 se asume multiclase.
//   · Se elige 1 habilidad de otra de las 9 clases extraídas (10 clases en
//     total con Tormenta). Prioridad: Segador → Terror. La clase elegida se
//     mantiene fija hasta Ánima 20.
//   · La segunda clase aporta SOLO esa habilidad (no stat block ni pasivas).
//   · La base Tormenta sigue su progresión: +8 PS / +5 AG por Ánima.
//   · RC máximo = track single-class (6/9/12) + bono +3/+6/+9:
//       6  → 9
//       9  → 15
//       12 → 21   ← Tormenta en Ánima 10-20
//     La regen se mantiene en +3/turno y el RC inicial = floor(RC máx / 3) = 7.
//
// Estructura de cada build:
//   { base: "tormenta", splash: "segador", anima: 10..20, pts,
//     habilidades: [...], coste, puntosLibres, rcMax, rcRegen, rcInicial }
//
// Nota de costes: el kit Tormenta cuesta 18 y cierra en Ánima 18 en
// single-class. Con el splash (1 pt) el build completo cierra en Ánima 19;
// en Ánima 20 queda 1 punto libre. Los huecos de 1 punto en 14/16/18/20 son
// reales: las únicas compras restantes son habilidades ★ de 2 pts.

const MULTICLASE_AZ10_20 = {
  base: "tormenta",
  splash: "segador|cazador|destructor|guardian|cronomante|futurista|chaman|aberrante|velocista",
  prioridadSplash: "segador",
  animaMin: 10,
  animaMax: 20,
  totalClases: 10, // Tormenta + 9 splash (7 previas + Aberrante + Velocista)
  puntosPorAnima: 1,
  splashCoste: 1,
  splashFijo: true,
  bonoRC: { 6: 3, 9: 6, 12: 9 },
  rcMaxTormenta: 21,
  rcRegenMulticlase: 3,
  rcInicialMulticlase: 7,
  estructura: {
    base: "tormenta",
    splash: "segador|cazador|destructor|guardian|cronomante|futurista|chaman|aberrante|velocista",
    anima: [10, 20],
    pts: "1 por Ánima; el splash cuesta 1 y se conserva hasta Ánima 20",
    rcMax: "track 6/9/12 + bono +3/+6/+9 → 9/15/21; Tormenta 21",
  },
  nota: "La segunda clase solo aporta 1 habilidad; no se suman PS/AG/RS de su stat block.",
};

// ── Splash: 1 habilidad por cada una de las 9 clases extraídas ────────
// La firma de cada clase define el estado que aplica. Todas cuestan 1 RC
// al impactar (trigger "impacto", ejecutado por aplicarSplash; el motor 1v1
// no lo dispara solo para no mezclarlo con las reacciones de Tormenta).
const SPLASH_CLASES = [
  {
    id: "segador", nombre: "Segador", firma: "Terror", prioridad: 1,
    habilidad: {
      id: "splash_segador_terror", nombre: "Terror del Segador", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Terror", ee: "terror", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Terror (umbral 9).",
      condiciones: ["Impacto con ataque propio"], estados: ["terror"],
      sim: { aplicaEE: "terror", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "cazador", nombre: "Cazador", firma: "Marca", prioridad: 2,
    habilidad: {
      id: "splash_cazador_marca", nombre: "Marca del Cazador", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Marca", ee: "marca", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Marca (umbral 9).",
      condiciones: ["Impacto con ataque propio"], estados: ["marca"],
      sim: { aplicaEE: "marca", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "destructor", nombre: "Destructor", firma: "Herida", prioridad: 3,
    habilidad: {
      id: "splash_destructor_herida", nombre: "Herida del Destructor", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Herida", ee: "herida", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Vulnerabilidad (Herida).",
      condiciones: ["Impacto con ataque propio"], estados: ["herida"],
      sim: { aplicaEE: "herida", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "guardian", nombre: "Guardián", firma: "Debilidad", prioridad: 4,
    habilidad: {
      id: "splash_guardian_debilidad", nombre: "Debilidad del Guardián", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Debilidad", ee: "debilidad", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Debilidad (umbral 9).",
      condiciones: ["Impacto con ataque propio"], estados: ["debilidad"],
      sim: { aplicaEE: "debilidad", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "cronomante", nombre: "Cronomante", firma: "Parálisis", prioridad: 5,
    habilidad: {
      id: "splash_cronomante_paralisis", nombre: "Parálisis del Cronomante", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Parálisis", ee: "paralisis", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Parálisis (umbral 9).",
      condiciones: ["Impacto con ataque propio"], estados: ["paralisis"],
      sim: { aplicaEE: "paralisis", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "futurista", nombre: "Futurista", firma: "Fractura", prioridad: 6,
    habilidad: {
      id: "splash_futurista_fractura", nombre: "Fractura del Futurista", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Fractura", ee: "fractura", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Fractura (umbral 9).",
      condiciones: ["Impacto con ataque propio"], estados: ["fractura"],
      sim: { aplicaEE: "fractura", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "chaman", nombre: "Chamán", firma: "Invocación", prioridad: 7,
    habilidad: {
      id: "splash_chaman_invocacion", nombre: "Invocación Chamánica", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Invocación", ee: null, pot: 0, danoPlano: 40, tipoDano: "arcano",
      efecto: "Al impactar: 1 RC, descarga espectral de 40 arcano directo.",
      condiciones: ["Impacto con ataque propio"], estados: [],
      sim: { danoPlano: 40, tipoDano: "arcano" },
    },
    coste: 1,
  },
  // Aberrante y Velocista: datos literales de docs/07_Clases_0_14_10.md
  // (§2.1/§2.2) y firma del registro del simulador (datos.js).
  {
    id: "aberrante", nombre: "Aberrante", arquetipo: "Vanguardia",
    firma: "Fractura", prioridad: 8,
    pts: { ps: 6, rs: 3, ag: 1, rc: 2 },
    celestial: "CON",
    base: { ps: 350, rs: 120, ag: 100, rc: 4 },
    porNivel: { ps: 14, ag: 3, rc: "POD" },
    resistencias: [10, 0, 0, 0, 0, 0, 40, 0, 0], // R1..R9
    habilidad: {
      id: "splash_aberrante_fractura", nombre: "Fractura del Aberrante", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      firma: "Fractura", ee: "fractura", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Fractura (umbral 9).",
      condiciones: ["Impacto con ataque propio"], estados: ["fractura"],
      sim: { aplicaEE: "fractura", pot: 3 },
    },
    coste: 1,
  },
  {
    id: "velocista", nombre: "Velocista", arquetipo: "Duelista",
    firma: "Combos", prioridad: 9,
    pts: { ps: 3, rs: 2, ag: 6, rc: 1 },
    celestial: "AGI",
    base: { ps: 200, rs: 60, ag: 150, rc: 2 },
    porNivel: { ps: 8, ag: 8, rc: "POD" },
    resistencias: [30, 20, 20, 10, 10, 0, 0, 0, 0], // R1..R9
    habilidad: {
      id: "splash_velocista_combos", nombre: "Combos del Velocista", cat: "splash",
      activa: false, trigger: "impacto", coste: { rc: 1 },
      // "Combos" no tiene EE propio en datos.js; el kit del Velocista aplica
      // Vulnerabilidad (Patada Quebradora), así que el splash usa `herida`.
      firma: "Combos", ee: "herida", pot: 3,
      efecto: "Al impactar: 1 RC, aplica 3 contadores de Vulnerabilidad (Herida) como parte del combo.",
      condiciones: ["Impacto con ataque propio"], estados: ["herida"],
      sim: { aplicaEE: "herida", pot: 3 },
    },
    coste: 1,
  },
];

// Orden de compra extra de Tormenta en multiclase. Primero las de 1 pt y
// después las ★ de 2 pts; el generador solo compra lo que cabe en el Ánima.
const PICKS_MULTICLASE = [
  { id: "resistencia_electrica", coste: 1 },
  { id: "canalizacion_electrica", coste: 1 },
  { id: "levitacion", coste: 1 },
  { id: "hipercarga", coste: 2 },
  { id: "pararrayos", coste: 2 },
  { id: "carga_estatica", coste: 2 },
];

const BASE_ANIMA9_IDS = (typeof TORMENTA_BUILDS_ANIMA !== "undefined" && TORMENTA_BUILDS_ANIMA.anima9)
  ? TORMENTA_BUILDS_ANIMA.anima9.habilidades.slice()
  : [
    "chispa", "imbuido_electrico", "canalizacion_magnetica",
    "invocacion_rayo", "electricidad_dirigida", "fulguracion",
    "golpe_sobrecarga", "forma_tormenta",
  ];

function splashDe(id) {
  return SPLASH_CLASES.find(s => s.id === (id || MULTICLASE_AZ10_20.prioridadSplash)) || null;
}

// RC de clase según el literal del doc: base + POD por nivel. Aberrante y
// Velocista usan `porNivel.rc = "POD"`; no se degrada a un número fijo.
function rcDeClase(id, pod) {
  const c = SPLASH_CLASES.find(s => s.id === id);
  if (!c || !c.base) return null;
  const p = Math.max(0, Math.floor(Number(pod) || 0));
  const escala = c.porNivel ? c.porNivel.rc : 0;
  const porNivel = escala === "POD" ? p : (Number(escala) || 0);
  return (c.base.rc || 0) + porNivel;
}

function costeHabilidadId(id) {
  if (typeof HABILIDADES_TORMENTA !== "undefined") {
    const h = HABILIDADES_TORMENTA.find(x => x.id === id);
    if (h && typeof costeAnimaHabilidad === "function") return costeAnimaHabilidad(h);
  }
  const pick = PICKS_MULTICLASE.find(p => p.id === id);
  if (pick) return pick.coste;
  return 1;
}

function costeBuildMulticlase(ids) {
  return (ids || []).reduce((total, id) => total + costeHabilidadId(id), 0);
}

// ── RC: bono +3/+6/+9 según el track single-class ────────────────────
function bonoRCAnima10(track) {
  const t = Number(track);
  if (MULTICLASE_AZ10_20.bonoRC[t] != null) return MULTICLASE_AZ10_20.bonoRC[t];
  if (t >= 12) return 9;
  if (t >= 9) return 6;
  if (t >= 6) return 3;
  return 0;
}

function rcMaxConBono(track) {
  const t = Number(track) || 0;
  return t + bonoRCAnima10(t);
}

// ── Derivados 0-20 sin depender de parchear el motor ──────────────────
// 0-9 replica exactamente el track single-class. 10-20 añade el bono de
// multiclase una sola vez (el track ya está en 12 desde Ánima 6).
function derivadosMulticlase(base, anima, clase) {
  const cfg = (clase && clase.anima) || (typeof TORMENTA_ANIMA !== "undefined" ? TORMENTA_ANIMA : {});
  const rc = cfg.rc || {};
  const porPunto = cfg.porPunto || { ps: 8, ag: 5 };
  const a = Math.max(0, Math.min(20, Math.floor(Number(anima) || 0)));
  const maxPorAnima = rc.maxPorAnima || [6, 6, 6, 9, 9, 12, 12, 12, 12, 12];
  const regenPorAnima = rc.regenPorAnima || [0, 0, 1, 1, 2, 2, 3, 3, 3, 3];
  const inicialPorAnima = rc.inicialPorAnima || [];
  const psMax = (base.ps || 0) + porPunto.ps * a;
  const agMax = (base.ag || 0) + porPunto.ag * a;
  const rsTotal = base.rs != null ? base.rs : 60;

  if (a <= 9) {
    const rcMax = maxPorAnima[a] != null ? maxPorAnima[a] : 12;
    const rcRegen = regenPorAnima[a] || 0;
    const rcInicial = inicialPorAnima[a] != null
      ? inicialPorAnima[a]
      : Math.floor(rcMax / 3);
    return {
      anima: a, psMax, agMax, rsTotal, rcMax, rcRegen, rcInicial,
      rcRenta: rcRegen, bonoRC: 0, trackRC: rcMax,
    };
  }

  const trackRC = maxPorAnima[9] != null ? maxPorAnima[9] : 12;
  const bonoRC = bonoRCAnima10(trackRC);
  const rcMax = trackRC + bonoRC;
  const rcRegen = regenPorAnima[9] != null ? regenPorAnima[9] : MULTICLASE_AZ10_20.rcRegenMulticlase;
  const rcInicial = Math.floor(rcMax / 3);
  return {
    anima: a, psMax, agMax, rsTotal, rcMax, rcRegen, rcInicial,
    rcRenta: rcRegen, bonoRC, trackRC,
    multiclase: true,
  };
}

// ── Builds Ánima 10-20 ───────────────────────────────────────────────
function construirBuildMulticlase(anima, splashId) {
  const a = Math.max(MULTICLASE_AZ10_20.animaMin,
    Math.min(MULTICLASE_AZ10_20.animaMax, Math.floor(Number(anima) || 0)));
  const splash = splashDe(splashId);
  if (!splash) throw new Error("multiclase: splash desconocido " + splashId);

  const habilidades = BASE_ANIMA9_IDS.slice();
  let coste = costeBuildMulticlase(habilidades);

  // El splash se elige en Ánima 10 y se conserva hasta 20.
  if (habilidades.indexOf(splash.habilidad.id) < 0 && coste + splash.coste <= a) {
    habilidades.push(splash.habilidad.id);
    coste += splash.coste;
  }
  for (const pick of PICKS_MULTICLASE) {
    if (habilidades.indexOf(pick.id) >= 0) continue;
    if (coste + pick.coste <= a) {
      habilidades.push(pick.id);
      coste += pick.coste;
    }
  }

  const d = derivadosMulticlase(
    (typeof CLASES !== "undefined" ? CLASES.find(c => c.id === "tormenta") : null)?.base || { ps: 200, rs: 60, ag: 120, rc: 12 },
    a,
    (typeof CLASES !== "undefined" ? CLASES.find(c => c.id === "tormenta") : null)
  );

  return {
    base: "tormenta",
    splash: splash.id,
    splashNombre: splash.nombre,
    anima: a,
    puntos: a,
    habilidades,
    coste,
    puntosLibres: a - coste,
    rcMax: d.rcMax,
    rcRegen: d.rcRegen,
    rcInicial: d.rcInicial,
    bonoRC: d.bonoRC,
    psMax: d.psMax,
    agMax: d.agMax,
    nota: `Splash ${splash.nombre} (${splash.firma}) fijo desde Ánima 10; ${a - coste} pt(s) libre(s).`,
  };
}

const MULTICLASE_BUILDS = {};
// Se recalcula al instalar el parche: si este fichero se cargó antes que
// datos.js, la tabla inicial no conoce los costes ★ reales.
function refrescarBuildsMulticlase(splashId) {
  const sid = splashId || MULTICLASE_AZ10_20.prioridadSplash;
  for (let a = MULTICLASE_AZ10_20.animaMin; a <= MULTICLASE_AZ10_20.animaMax; a++) {
    MULTICLASE_BUILDS["anima" + a] = construirBuildMulticlase(a, sid);
  }
  return MULTICLASE_BUILDS;
}
refrescarBuildsMulticlase();

// ── Clase compuesta: Tormenta + 1 habilidad splash ───────────────────
function claseMulticlase(claseBase, splash, build) {
  const baseAnima = claseBase.anima || {};
  const rcBase = baseAnima.rc || {};
  const builds = Object.assign({}, baseAnima.builds || {}, MULTICLASE_BUILDS);
  return Object.assign({}, claseBase, {
    habilidades: (claseBase.habilidades || []).concat([splash.habilidad]),
    pasivas: (claseBase.pasivas || []).slice(),
    anima: Object.assign({}, baseAnima, {
      puntosMax: MULTICLASE_AZ10_20.animaMax,
      multiclase: MULTICLASE_AZ10_20,
      builds,
      rc: Object.assign({}, rcBase, {
        maxPorAnima: (rcBase.maxPorAnima || [6, 6, 6, 9, 9, 12, 12, 12, 12, 12])
          .slice(0, 10).concat(Array(11).fill(MULTICLASE_AZ10_20.rcMaxTormenta)),
        regenPorAnima: (rcBase.regenPorAnima || [0, 0, 1, 1, 2, 2, 3, 3, 3, 3])
          .slice(0, 10).concat(Array(11).fill(MULTICLASE_AZ10_20.rcRegenMulticlase)),
        inicialPorAnima: (rcBase.inicialPorAnima || [2, 2, 2, 3, 3, 4, 4, 4, 4, 4])
          .slice(0, 10).concat(Array(11).fill(MULTICLASE_AZ10_20.rcInicialMulticlase)),
      }),
    }),
  });
}

// Crea un PJ de Ánima 10-20. `crearPJBase` permite usar el crearPJ original
// cuando esta función se invoca desde el parche global.
function crearPJMulticlase(cfg, crearPJBase) {
  cfg = cfg || {};
  const baseId = cfg.base || cfg.clase || "tormenta";
  if (baseId !== "tormenta") {
    throw new Error("multiclase: la base implementada es tormenta, recibido " + baseId);
  }
  const anima = Math.max(MULTICLASE_AZ10_20.animaMin,
    Math.min(MULTICLASE_AZ10_20.animaMax, Math.floor(Number(cfg.anima) || 10)));
  const splash = splashDe(cfg.splash);
  if (!splash) throw new Error("multiclase: splash desconocido " + cfg.splash);

  const build = construirBuildMulticlase(anima, splash.id);
  const habsCustom = cfg.habilidadesAnima || cfg.habilidades;
  const claseBase = CLASES.find(c => c.id === "tormenta");
  const clase = claseMulticlase(claseBase, splash, build);

  // El crearPJ original solo entiende 0-9; se usa 9 y se sobrescribe después.
  const cfgBase = Object.assign({}, cfg, {
    clase: "tormenta",
    anima: Math.min(9, anima),
    habilidadesAnima: undefined,
  });
  delete cfgBase.base;
  delete cfgBase.splash;
  const pj = (crearPJBase || crearPJ)(cfgBase);

  pj.anima = anima;
  pj.clase = clase;
  pj.claseId = "tormenta";
  pj.habilidadesAnima = habsCustom
    ? habsCustom.slice()
    : build.habilidades.slice();
  if (pj.habilidadesAnima.indexOf(splash.habilidad.id) < 0) {
    pj.habilidadesAnima.push(splash.habilidad.id);
  }
  pj.multiclase = {
    base: "tormenta",
    splash: splash.id,
    splashNombre: splash.nombre,
    firma: splash.firma,
    desde: MULTICLASE_AZ10_20.animaMin,
    hasta: MULTICLASE_AZ10_20.animaMax,
    anima,
    bonoRC: build.bonoRC,
    rcMax: build.rcMax,
    puntos: build.puntos,
    coste: build.coste,
    puntosLibres: build.puntosLibres,
  };
  return pj;
}

// Unidad completa con derivados y estado inicial correctos. Si el parche
// global está instalado, `crearUnidad(crearPJ(...))` ya hace lo mismo.
function crearUnidadMulticlase(cfg, reglas) {
  const pj = crearPJMulticlase(cfg);
  const u = crearUnidad(pj, reglas);
  const d = derivadosMulticlase(pj.clase.base, pj.anima, pj.clase);
  u.d = Object.assign({}, u.d, d, {
    rsSplit: u.d.rsSplit,
    blindaje: u.d.blindaje,
    umbral: u.d.umbral,
    rsPerfilTotal: u.d.rsPerfilTotal,
    recup: Math.max(1, Math.round(d.agMax * reglas.recuperacionPct / 100)),
  });
  u.est = crearEstado(pj, u.d, reglas);
  return u;
}

// ── Ejecución del splash ─────────────────────────────────────────────
function aplicarSplash(u, foe, reglas, log) {
  reglas = reglas || REGLAS_DEF;
  log = log || [];
  const mc = u && u.pj && u.pj.multiclase;
  if (!mc) return false;
  const splash = splashDe(mc.splash);
  if (!splash || !foe || u.est.caido || foe.est.caido) return false;
  const coste = splash.coste || 1;
  if (u.est.rc < coste) return false;
  gastarRC(u, coste, log, splash.habilidad.nombre);
  if (splash.habilidad.ee) {
    aplicarEE(foe, splash.habilidad.ee, splash.habilidad.pot, reglas, log, { ignoraInmunidad: true });
    log.push(`${splash.habilidad.nombre}: ${splash.habilidad.pot} contadores de ${splash.habilidad.firma}`);
  } else if (splash.habilidad.danoPlano) {
    danoDirecto(u, foe, splash.habilidad.danoPlano, splash.habilidad.tipoDano || "arcano", reglas, log);
    log.push(`${splash.habilidad.nombre}: ${splash.habilidad.danoPlano} ${splash.habilidad.tipoDano}`);
  }
  return true;
}

// ── Instalación del parche global ────────────────────────────────────
function instalarMulticlase(globalObj) {
  const g = globalObj || (typeof globalThis !== "undefined" ? globalThis : null);
  if (!g || g.__multiclaseAZ10Instalada) return false;
  const derivadosOrig = g.derivadosPorAnima;
  const crearPJOrig = g.crearPJ;
  if (typeof derivadosOrig !== "function" || typeof crearPJOrig !== "function") return false;
  // Ahora que datos.js está cargado, se recalculan los costes reales.
  refrescarBuildsMulticlase();

  g.derivadosPorAnima = function (base, anima, clase) {
    const a = Math.max(0, Math.floor(Number(anima) || 0));
    if (a >= MULTICLASE_AZ10_20.animaMin && a <= MULTICLASE_AZ10_20.animaMax) {
      return derivadosMulticlase(base, a, clase);
    }
    return derivadosOrig(base, anima, clase);
  };
  g.crearPJ = function (cfg) {
    cfg = cfg || {};
    const baseId = cfg.base || cfg.clase;
    const a = cfg.anima != null ? Math.floor(Number(cfg.anima)) : null;
    if (baseId === "tormenta" && a != null
      && a >= MULTICLASE_AZ10_20.animaMin && a <= MULTICLASE_AZ10_20.animaMax) {
      return crearPJMulticlase(cfg, crearPJOrig);
    }
    return crearPJOrig(cfg);
  };
  g.__multiclaseAZ10Instalada = true;
  return true;
}

const MULTICLASE_API = {
  MULTICLASE_AZ10_20,
  SPLASH_CLASES,
  PICKS_MULTICLASE,
  MULTICLASE_BUILDS,
  BASE_ANIMA9_IDS,
  splashDe,
  rcDeClase,
  costeHabilidadId,
  costeBuildMulticlase,
  bonoRCAnima10,
  rcMaxConBono,
  derivadosMulticlase,
  construirBuildMulticlase,
  refrescarBuildsMulticlase,
  claseMulticlase,
  crearPJMulticlase,
  crearUnidadMulticlase,
  aplicarSplash,
  instalarMulticlase,
};

if (typeof module !== "undefined" && module.exports) module.exports = MULTICLASE_API;
if (typeof globalThis !== "undefined" && globalThis.CLASES) {
  Object.assign(globalThis, MULTICLASE_API);
  instalarMulticlase(globalThis);
}

// ── Autotest (node multiclase-AZ10-20.js) ────────────────────────────
if (typeof require !== "undefined" && require.main === module) {
  const fs = require("fs");
  const vm = require("vm");
  const path = require("path");
  for (const f of ["datos.js", "motor.js"]) {
    if (typeof globalThis.CLASES === "undefined" || typeof globalThis.derivadosPorAnima === "undefined") {
      vm.runInThisContext(fs.readFileSync(path.join(__dirname, f), "utf8"), { filename: f });
    }
  }
  Object.assign(globalThis, MULTICLASE_API);
  instalarMulticlase(globalThis);

  let fallos = 0;
  const probar = (nombre, cond, extra) => {
    if (cond) console.log("ok    " + nombre);
    else { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
  };

  // ── Contrato blindado: 10 clases y splash 1 RC → 3 contadores ──────
  probar("totalClases === 10",
    MULTICLASE_AZ10_20.totalClases === 10, MULTICLASE_AZ10_20.totalClases);
  probar("Tormenta + 9 splash = 10 clases",
    SPLASH_CLASES.length === 9
    && MULTICLASE_AZ10_20.splash.split("|").length === 9
    && MULTICLASE_AZ10_20.splash.indexOf("tormenta") < 0,
    JSON.stringify({
      splash: SPLASH_CLASES.length,
      declaradas: MULTICLASE_AZ10_20.splash.split("|").length,
    }));
  probar("splash 1 RC → 3 contadores",
    SPLASH_CLASES.filter(s => s.habilidad.ee != null).every(s =>
      s.habilidad.coste.rc === 1 && s.habilidad.pot === 3 && s.coste === 1),
    JSON.stringify(SPLASH_CLASES.filter(s => s.habilidad.ee != null)
      .map(s => [s.id, s.habilidad.coste.rc, s.habilidad.pot])));

  const clase = CLASES.find(c => c.id === "tormenta");
  const base = clase.base;
  const atrs = { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
  const reglas = JSON.parse(JSON.stringify(REGLAS_DEF));

  probar("9 clases splash extraídas (10 clases con Tormenta)",
    SPLASH_CLASES.length === 9 && MULTICLASE_AZ10_20.totalClases === 10,
    JSON.stringify({ splash: SPLASH_CLASES.length, total: MULTICLASE_AZ10_20.totalClases }));
  probar("prioridad splash = segador/Terror",
    MULTICLASE_AZ10_20.prioridadSplash === "segador"
    && SPLASH_CLASES[0].firma === "Terror");

  const ab = SPLASH_CLASES.find(c => c.id === "aberrante");
  const ve = SPLASH_CLASES.find(c => c.id === "velocista");
  probar("registro Aberrante literal (Vanguardia/CON/Fractura)",
    !!ab && ab.arquetipo === "Vanguardia" && ab.celestial === "CON"
    && ab.firma === "Fractura"
    && ab.base.ps === 350 && ab.base.rs === 120 && ab.base.ag === 100 && ab.base.rc === 4
    && ab.porNivel.ps === 14 && ab.porNivel.ag === 3 && ab.porNivel.rc === "POD"
    && JSON.stringify(ab.resistencias) === JSON.stringify([10, 0, 0, 0, 0, 0, 40, 0, 0]),
    JSON.stringify(ab));
  probar("registro Velocista literal (Duelista/AGI/Combos)",
    !!ve && ve.arquetipo === "Duelista" && ve.celestial === "AGI"
    && ve.firma === "Combos"
    && ve.base.ps === 200 && ve.base.rs === 60 && ve.base.ag === 150 && ve.base.rc === 2
    && ve.porNivel.ps === 8 && ve.porNivel.ag === 8 && ve.porNivel.rc === "POD"
    && JSON.stringify(ve.resistencias) === JSON.stringify([30, 20, 20, 10, 10, 0, 0, 0, 0]),
    JSON.stringify(ve));
  probar("RC +POD: Aberrante 4+POD y Velocista 2+POD",
    rcDeClase("aberrante", 5) === 9 && rcDeClase("velocista", 5) === 7,
    [rcDeClase("aberrante", 5), rcDeClase("velocista", 5)].join("/"));
  probar("splash aberrante/velocista resuelven por id",
    !!splashDe("aberrante") && splashDe("aberrante").habilidad.id === "splash_aberrante_fractura"
    && !!splashDe("velocista") && splashDe("velocista").habilidad.id === "splash_velocista_combos");
  probar("bono RC 6→9 / 9→15 / 12→21",
    rcMaxConBono(6) === 9 && rcMaxConBono(9) === 15 && rcMaxConBono(12) === 21,
    [rcMaxConBono(6), rcMaxConBono(9), rcMaxConBono(12)].join("/"));

  const d10 = derivadosMulticlase(base, 10, clase);
  probar("Ánima 10: PS 280 / AG 170", d10.psMax === 280 && d10.agMax === 170,
    JSON.stringify({ ps: d10.psMax, ag: d10.agMax }));
  probar("Ánima 10: RC 21 / regen 3 / inicial 7",
    d10.rcMax === 21 && d10.rcRegen === 3 && d10.rcInicial === 7,
    JSON.stringify({ max: d10.rcMax, regen: d10.rcRegen, ini: d10.rcInicial }));
  const d20 = derivadosMulticlase(base, 20, clase);
  probar("Ánima 20: PS 360 / AG 220 / RC 21",
    d20.psMax === 360 && d20.agMax === 220 && d20.rcMax === 21,
    JSON.stringify({ ps: d20.psMax, ag: d20.agMax, rc: d20.rcMax }));
  probar("Ánima 9 single-class intacta (RC 12)", derivadosMulticlase(base, 9, clase).rcMax === 12);

  const b10 = construirBuildMulticlase(10, "segador");
  probar("build Ánima 10 incluye splash segador",
    b10.habilidades.indexOf("splash_segador_terror") >= 0, JSON.stringify(b10.habilidades));
  probar("build Ánima 10 incluye splashes Aberrante y Velocista",
    construirBuildMulticlase(10, "aberrante").habilidades.indexOf("splash_aberrante_fractura") >= 0
    && construirBuildMulticlase(10, "velocista").habilidades.indexOf("splash_velocista_combos") >= 0,
    JSON.stringify({
      aberrante: construirBuildMulticlase(10, "aberrante").habilidades,
      velocista: construirBuildMulticlase(10, "velocista").habilidades,
    }));
  probar("build Ánima 10 cuesta 10 y no deja libres", b10.coste === 10 && b10.puntosLibres === 0,
    JSON.stringify({ coste: b10.coste, libres: b10.puntosLibres }));
  probar("tabla refrescada: Ánima 10 = base 9 + splash, sin pick extra",
    MULTICLASE_BUILDS.anima10.coste === 10
    && MULTICLASE_BUILDS.anima10.habilidades.indexOf("resistencia_electrica") < 0,
    JSON.stringify(MULTICLASE_BUILDS.anima10));
  probar("splash fijo en 10-20",
    [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
      .every(a => construirBuildMulticlase(a, "segador").splash === "segador"));
  probar("build Ánima 19 completa kit + splash (19)",
    construirBuildMulticlase(19, "segador").coste === 19,
    construirBuildMulticlase(19, "segador").coste);

  const cfg = {
    nombre: "Tormenta multiclase", clase: "tormenta", anima: 10, splash: "segador",
    atrs, poder: 5, nivel: 1, armaId: "espada", escudoId: "sin_escudo",
    armaduraId: "traje_tactico", poderes: [],
  };
  const pj = crearPJMulticlase(cfg);
  probar("PJ multiclase conserva Ánima 10 y splash segador",
    pj.anima === 10 && pj.multiclase.splash === "segador");
  probar("clase compuesta incluye Terror del Segador",
    pj.clase.habilidades.some(h => h.id === "splash_segador_terror"));

  const u = crearUnidad(pj, reglas);
  probar("unidad Ánima 10 con parche: RC 21 e inicial 7",
    u.d.rcMax === 21 && u.est.rc === 7,
    JSON.stringify({ max: u.d.rcMax, ini: u.est.rc }));
  probar("unidad Ánima 10: PS 280 / AG 170",
    u.d.psMax === 280 && u.d.agMax === 170,
    JSON.stringify({ ps: u.d.psMax, ag: u.d.agMax }));
  probar("dispatch reconoce la habilidad splash",
    !!habilidadDe(u, "splash_segador_terror"));

  const foe = crearUnidad(crearEnemigo({
    ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
  }), reglas);
  const log = [];
  u.est.rc = 5;
  const ok = aplicarSplash(u, foe, reglas, log);
  probar("aplicarSplash: 1 RC y 3 contadores de Terror",
    ok === true && u.est.rc === 4 && foe.est.eeContadores.terror === 3,
    JSON.stringify({ ok, rc: u.est.rc, terror: foe.est.eeContadores.terror }));

  u.est.rc = 5;
  u.pj.multiclase.splash = "aberrante";
  foe.est.eeContadores = {};
  const okAb = aplicarSplash(u, foe, reglas, []);
  probar("aplicarSplash Aberrante: 1 RC y 3 Fractura",
    okAb === true && u.est.rc === 4 && foe.est.eeContadores.fractura === 3,
    JSON.stringify({ ok: okAb, rc: u.est.rc, fractura: foe.est.eeContadores.fractura }));

  u.est.rc = 5;
  u.pj.multiclase.splash = "velocista";
  foe.est.eeContadores = {};
  const okVe = aplicarSplash(u, foe, reglas, []);
  probar("aplicarSplash Velocista: 1 RC y 3 Herida (Combos)",
    okVe === true && u.est.rc === 4 && foe.est.eeContadores.herida === 3,
    JSON.stringify({ ok: okVe, rc: u.est.rc, herida: foe.est.eeContadores.herida }));
  u.pj.multiclase.splash = "segador";

  const pjAuto = crearPJ(Object.assign({}, cfg, { anima: 12, splash: "cazador" }));
  probar("crearPJ parcheado acepta Ánima 12 y splash cazador",
    pjAuto.anima === 12 && pjAuto.multiclase.splash === "cazador");
  const uAuto = crearUnidad(pjAuto, reglas);
  probar("crearUnidad Ánima 12 con RC 21",
    uAuto.d.rcMax === 21 && uAuto.d.anima === 12,
    JSON.stringify({ max: uAuto.d.rcMax, anima: uAuto.d.anima }));

  console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo OK");
  process.exit(fallos ? 1 : 0);
}
