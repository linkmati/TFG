#!/usr/bin/env node
/* auditar_9.js — Auditoría objetiva de los kits 0.14 de las 9 clases.
 *
 * Compara:
 *   BASELINE = datos.js + motor.js + habilidades_9.js (originales)
 *   CARBON   = datos.js + motor_carbon.js (si existe) + habilidades_9_carbon.js
 *
 * Dimensiones y pesos:
 *   1. Contrato y esquema ............ 30 %
 *   2. Fidelidad a Classes 0.14.md ... 40 %
 *   3. Ejecución runtime en motor .... 30 %
 *
 * Escribe SOLO reporte_auditoria_9.json en este directorio. No crea .md.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const CARBON_DIR = __dirname;
const SIM_DIR = path.resolve(__dirname, "..");
const MD_PATH = path.resolve(__dirname, "..", "..", "design", "Classes 0.14.md");
const OUT_PATH = path.join(CARBON_DIR, "reporte_auditoria_9.json");

const CLASES = ["cazador", "destructor", "guardian", "cronomante", "futurista", "chaman", "segador", "aberrante", "velocista"];
const NOMBRES_DOC = {
  CAZADOR: "cazador", DESTRUCTOR: "destructor", "GUARDIÁN": "guardian",
  CRONOMANTE: "cronomante", FUTURISTA: "futurista", "CHAMÁN": "chaman",
  SEGADOR: "segador", ABERRANTE: "aberrante", VELOCISTA: "velocista",
};
const CONTEO_ESPERADO_9 = {
  cazador: { habilidades: 7, pasivas: 9 },
  destructor: { habilidades: 9, pasivas: 6 },
  guardian: { habilidades: 13, pasivas: 3 },
  cronomante: { habilidades: 13, pasivas: 4 },
  futurista: { habilidades: 13, pasivas: 4 },
  chaman: { habilidades: 9, pasivas: 8 },
  segador: { habilidades: 12, pasivas: 6 },
  aberrante: { habilidades: 11, pasivas: 6 },
  velocista: { habilidades: 10, pasivas: 6 },
};
const EE_FIRMA = ["vulnerabilidad", "marca", "herida", "debilidad", "paralisis", "fractura", "invocacion", "terror", "aturdimiento", "cansancio", "rabia"];
const EE_ALIAS = { vulnerabilidad: "herida", invocacion: "marca" };
const CONSTRAINTS_ESPERADO = {
  arma: { bas: 30, agr: 45, crit: 60 },
  blindaje: 10,
  acciones: { ap: 60, as: 20, max: 2 },
  iniciativa: "seises",
};
const TRIGGERS_BASE = ["esquivar_cac", "aturdir", "aturdir_paralizar_exponer", "impacto_electrico_aturdido", "instantaneo"];

// Clasificación editorial explícita (la prosa del documento no siempre es
// parseable con seguridad). Estos son los contratos que la auditoría exige.
const IMBUIDOS = new Set([
  "destructor/golpe_devastador", "guardian/golpe_del_juicio",
  "segador/filo_mortuorio", "aberrante/garras_terribles",
  "futurista/termodinamica_aplicada",
]);
// Correcciones 0.14 aplicadas por el motor Carbono:
//  · Cazador/Fijar Objetivo ya NO es un imbuido +20: solo ignora escudos.
//  · Cronomante/Anacronismo consume iniciativa (+10 Bas/+15 Agr por punto).
//  · Segador/Sembrado no aplica Terror inmediato: madura Semillas y el Terror
//    viaja en el imbuido de la cosecha.
const UTILIDADES_SIN_ATAQUE = new Set([
  "segador/sembrado", "aberrante/tsunami",
  "futurista/implantes_biotecnologicos",
]);
const EE_DOC = {
  "futurista/implantes_biotecnologicos": { tipo: "implantes", limpia: "fractura", danoVerdadero: 120 },
  "futurista/armadura_tecnica": {
    tipo: "ees", ees: [{ id: "fractura", pot: 6, auto: true }],
    limpia: "todas_salvo_fractura",
  },
  "aberrante/pozo_afligidor": {
    tipo: "ees",
    ees: [
      { id: "paralisis", pot: 1 }, { id: "terror", pot: 1 },
      { id: "cansancio", pot: 1 }, { id: "paralisis", pot: 1, auto: true },
    ],
  },
  "aberrante/tsunami": { tipo: "limpia", limpia: "todas" },
  "cazador/fijar_objetivo": { tipo: "sinEE" },
  "cronomante/pausa": { tipo: "ee", aplicaEE: "paralisis", pot: 2 },
  "aberrante/garras_terribles": { tipo: "sinEE" },
  "aberrante/aberrante_ii_7": { tipo: "ee", aplicaEE: "paralisis", pot: 1 },
};
const TRIGGER_DOC = {
  "destructor/rabia_descontrolada": "al_quedar_expuesto",
  "cronomante/pausa": "al_aplicar_paralisis",
};
const RABIA_SIM = { curacion: 40, imbuir: { danoExtra: 30, tipo: "contundente" } };

const LIMITACIONES = [
  { clase: "segador", tema: "Semillas de Alma / Almas Brotadas", motivo: "Multi-objetivo, posición y estados de terreno no modelados en 1v1." },
  { clase: "futurista", tema: "Piezas de armadura / drones", motivo: "Ranuras, cambios de pieza y unidades desplegadas fuera del alcance del motor 1v1." },
  { clase: "velocista", tema: "Combo / contador de combinación lumínica", motivo: "Secuencias de golpes y contadores acumulativos no modelados como estado persistente." },
  { clase: "chaman", tema: "Familiar espiritual", motivo: "Invocación, acciones independientes y Tándem requieren una segunda entidad." },
  { clase: "aberrante", tema: "Pozo Aberrante", motivo: "Área persistente, posicionamiento y absorción de EE de aliados no modelados." },
  { clase: "cronomante", tema: "Iniciativa / contador de rondas", motivo: "El motor 1v1 no simula el reloj de iniciativa ni sus reducciones encadenadas." },
  { clase: "guardian", tema: "Inmunidades / Halo / Providencia", motivo: "Acumulación de inmunidades y cesión a aliados fuera del motor 1v1." },
  { clase: "destructor", tema: "Ira acumulada / objetos del entorno", motivo: "Contadores de Ira y terreno destructible no modelados." },
  { clase: "cazador", tema: "Rebote / Marca / trampas", motivo: "Rebotes, visión remota y trampas posicionales no modelados; Marca se aproxima con hooks." },
];

// ── Utilidades ──────────────────────────────────────────────────────────
const { clonar } = require("./transcripts/sink.js");
function norm(s) {
  return String(s == null ? "" : s)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().replace(/[^A-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}
function existe(p) { try { return fs.statSync(p).isFile(); } catch (e) { return false; } }
function leer(p) { return fs.readFileSync(p, "utf8"); }
function redondear(n) { return Math.round(n * 100) / 100; }

function resumenChecks(checks) {
  const pass = checks.filter((c) => c.pass).length;
  const fail = checks.length - pass;
  return {
    nota: checks.length ? redondear(10 * pass / checks.length) : 0,
    pass, fail, total: checks.length,
    fallos: checks.filter((c) => !c.pass).slice(0, 120).map((c) => ({ check: c.id, detalle: c.detalle })),
  };
}

// ── Carga de contextos (vm) ────────────────────────────────────────────
function crearSandbox(baseDir) {
  const sandbox = {
    console,
    require,
    module: { exports: {} },
    exports: {},
    __dirname: baseDir,
    __filename: path.join(baseDir, "sandbox.js"),
    process,
  };
  vm.createContext(sandbox);
  return sandbox;
}
function ejecutar(ctx, archivo) {
  if (!archivo || !existe(archivo)) return { ok: false, error: "no existe: " + archivo };
  try {
    vm.runInContext(leer(archivo), ctx, { filename: archivo });
    return { ok: true, archivo };
  } catch (e) {
    return { ok: false, archivo, error: String(e && e.message || e) };
  }
}
function extraerContexto(ctx) {
  const expr = `({
    CLASES: (typeof CLASES !== "undefined" ? CLASES : (globalThis.CLASES || null)),
    KITS: globalThis.HABILIDADES_9_POR_CLASE || null,
    validar: globalThis.validarHabilidades9 || null,
    validarCarbon: globalThis.validarHabilidades9Carbon || null,
    triggers: globalThis.TRIGGERS_VALIDOS_9 || null,
    constraints: globalThis.CONSTRAINTS_9 || null,
    parches: globalThis.PARCHES_CARBON_9 || null,
    capacidades: globalThis.CAPACIDADES_CARBON_9 || null,
    catDoc: globalThis.CAT_DOC_RASGOS_9 || null,
    docTiers: globalThis.DOC_TIERS_9 || null
  })`;
  return vm.runInContext(expr, ctx);
}

function cargarBaseline() {
  const datos = path.join(SIM_DIR, "datos.js");
  const motor = path.join(SIM_DIR, "motor.js");
  const hab9 = path.join(SIM_DIR, "habilidades_9.js");
  const ctx = crearSandbox(SIM_DIR);
  const cargas = [];
  cargas.push(ejecutar(ctx, datos));
  cargas.push(ejecutar(ctx, hab9));
  // motor.js se carga después de los datos y del kit; si su top-level exige
  // DOM, se registra el fallo y se usa su fuente para detectar capacidades.
  cargas.push(ejecutar(ctx, motor));
  const data = extraerContexto(ctx);
  const motorSrc = existe(motor) ? leer(motor) : "";
  return {
    tipo: "baseline",
    fuentes: { datos, motor, hab9 },
    cargas,
    motorSrc,
    ...data,
  };
}

function cargarCarbon() {
  const datosLocal = path.join(CARBON_DIR, "datos.js");
  const motorLocal = path.join(CARBON_DIR, "motor_carbon.js");
  const habLocal = path.join(CARBON_DIR, "habilidades_9_carbon.js");
  const datos = existe(datosLocal) ? datosLocal : path.join(SIM_DIR, "datos.js");
  const motor = existe(motorLocal) ? motorLocal : null;
  const habBase = path.join(SIM_DIR, "habilidades_9.js");
  const ctx = crearSandbox(CARBON_DIR);
  const cargas = [];
  cargas.push(ejecutar(ctx, datos));
  cargas.push(ejecutar(ctx, habBase));
  cargas.push(ejecutar(ctx, habLocal));
  if (motor) cargas.push(ejecutar(ctx, motor));
  const data = extraerContexto(ctx);
  const motorSrc = motor ? leer(motor) : leer(path.join(SIM_DIR, "motor.js"));
  const carbonSrc = existe(habLocal) ? leer(habLocal) : "";
  return {
    tipo: "carbon",
    fuentes: {
      datos,
      motor: motor || "(sin motor_carbon.js: módulo carbono standalone)",
      hab9: habLocal,
      habBase,
    },
    cargas,
    motorSrc,
    carbonSrc,
    ...data,
  };
}

// ── Parser de Classes 0.14.md ──────────────────────────────────────────
function tierDeMarcador(texto) {
  const t = norm(texto);
  if (/NATIV/.test(t)) return "nativa";
  if (/\bIII\b|PODER 6|GRADO 3|CATEGORIA III|CATEGORIA 3|TIER III|TIER 3/.test(t)) return "t3";
  if (/\bII\b|PODER 3|GRADO 2|CATEGORIA II|CATEGORIA 2|TIER II|TIER 2/.test(t)) return "t2";
  if (/\bI\b|PODER 1|GRADO 1|CATEGORIA I|CATEGORIA 1|TIER I|TIER 1/.test(t)) return "t1";
  return null;
}
function accionDeLanzamiento(lanz) {
  const t = norm(lanz);
  if (!t) return "NO_ESPECIFICADO";
  if (/AP\s*(?:\+|Y)\s*(?:1\s*)?AS|AP Y 1 AS/.test(t)) return "AP+AS";
  if (/\bAP\b/.test(t) && /\bAS\b/.test(t)) return "AP/AS";
  if (/\bAP\b/.test(t)) return "AP";
  if (/\bAS\b/.test(t)) return "AS";
  if (/SIN ACCION/.test(t)) return "SIN_ACCION";
  if (/REACCION/.test(t)) return "REACCION";
  if (/IMBUIDO/.test(t)) return "IMBUIDO";
  if (/SUPEDITADO/.test(t)) return "SUPEDITADO";
  return "NO_ESPECIFICADO";
}
function rcDeLanzamiento(lanz) {
  const m = String(lanz || "").match(/(\d+)\s*(?:-|\u2013|\u2014|A)?\s*(\d+)?\s*RC/i);
  if (!m) return { min: null, max: null };
  return { min: Number(m[1]), max: m[2] != null ? Number(m[2]) : Number(m[1]) };
}

function parsearDoc(kitsBase) {
  const lineas = leer(MD_PATH).split(/\r?\n/);
  const secciones = [];
  lineas.forEach((l, i) => {
    const m = l.match(/^##\s+\*\*CLASE:\s*([A-Z\u00c1\u00c9\u00cd\u00d3\u00da\u00d1]+)/);
    if (m) secciones.push({ nombreDoc: m[1], clase: NOMBRES_DOC[m[1]] || null, start: i });
  });
  const porClase = {};
  const incidencias = [];
  let docH = 0, docP = 0;
  for (let s = 0; s < secciones.length; s++) {
    const sec = secciones[s];
    if (!sec.clase) continue;
    const end = s + 1 < secciones.length ? secciones[s + 1].start : lineas.length;
    const kit = kitsBase[sec.clase];
    if (!kit) continue;
    const todas = [...kit.habilidades, ...kit.pasivas];
    const porId = {};
    let tier = "nativa";
    let actual = null;
    const entradas = [];
    for (let i = sec.start; i < end; i++) {
      const l = lineas[i];
      const tm = l.match(/^\*\*[\u2014\-]+\s*(.+?)\s*[\u2014\-]+\*\*/);
      if (tm) {
        const nt = tierDeMarcador(tm[1]);
        if (nt) tier = nt;
      }
      const hm = l.match(/^\|\s*(HABILIDAD|RASGO|TRANSFORMACI[O\u00d3]N):\s*(.*?)\s*\|/i);
      const vacio = l.match(/^\|\s*(HABILIDAD|RASGO)\s*\|\s*\|/i);
      if (hm || vacio) {
        actual = {
          tipo: (hm ? hm[1] : vacio[1]).toUpperCase(),
          raw: hm ? hm[2] : "",
          linea: i + 1,
          tier,
          lanzamientos: [],
          bloque: [],
        };
        entradas.push(actual);
      }
      if (actual) {
        actual.bloque.push(l);
        const lm = l.match(/Lanzamiento[^:]*:\**\s*([^|]*)/i);
        if (lm) {
          const limpio = lm[1].replace(/\*\*/g, "").replace(/\\/g, "").replace(/\s+/g, " ").trim();
          if (limpio) actual.lanzamientos.push(limpio);
        }
      }
    }
    for (const e of entradas) {
      const n = norm(e.raw);
      let hit = null;
      for (const h of todas) if (n && norm(h.nombre) === n) { hit = h; break; }
      if (!hit && n) {
        let best = null, bestLen = 0;
        for (const h of todas) {
          const hn = norm(h.nombre);
          if (hn && n.startsWith(hn + " ") && hn.length > bestLen) { best = h; bestLen = hn.length; }
        }
        hit = best;
      }
      e.id = hit ? hit.id : null;
      e.nombreKit = hit ? hit.nombre : null;
      e.lanzamiento = e.lanzamientos[0] || "";
      e.accion = accionDeLanzamiento(e.lanzamiento);
      const rc = rcDeLanzamiento(e.lanzamiento);
      e.rcMin = rc.min;
      e.rcMax = rc.max;
      const bn = norm(e.bloque.join(" "));
      e.attackDoc = e.bloque.some((ln) => /\*\*Da[\u00f1n]o:\*\*/i.test(ln));
      e.imbuidoDoc = /IMBUI/.test(norm(e.lanzamiento));
      e.texto = bn;
      if (e.id) {
        if (porId[e.id]) incidencias.push(`${sec.clase}: doc duplica ${e.id}`);
        porId[e.id] = e;
      }
    }
    // Placeholder sin nombre del Aberrante II-7.
    if (sec.clase === "aberrante") {
      const sinNombre = entradas.find((e) => !e.id);
      if (sinNombre && kit.habilidades.some((h) => h.id === "aberrante_ii_7")) {
        sinNombre.id = "aberrante_ii_7";
        sinNombre.nombreKit = kit.habilidades.find((h) => h.id === "aberrante_ii_7").nombre;
        sinNombre.lanzamiento = sinNombre.lanzamientos[0] || "";
        sinNombre.accion = accionDeLanzamiento(sinNombre.lanzamiento);
        const rc = rcDeLanzamiento(sinNombre.lanzamiento);
        sinNombre.rcMin = rc.min;
        sinNombre.rcMax = rc.max;
        const bn = norm(sinNombre.bloque.join(" "));
        sinNombre.attackDoc = sinNombre.bloque.some((ln) => /\*\*Da[\u00f1n]o:\*\*/i.test(ln));
        sinNombre.texto = bn;
        porId[sinNombre.id] = sinNombre;
      }
    }
    porClase[sec.clase] = porId;
    const h = entradas.filter((e) => e.tipo !== "RASGO").length;
    const p = entradas.filter((e) => e.tipo === "RASGO").length;
    docH += h; docP += p;
    incidencias.push(`${sec.clase}: doc ${h} habilidades/transformaciones + ${p} rasgos`);
  }
  return { porClase, docH, docP, incidencias };
}

// ── Dimensión 1: contrato ──────────────────────────────────────────────
function auditarContrato(ctx) {
  const checks = [];
  const add = (id, pass, detalle) => checks.push({ id, pass: !!pass, detalle: detalle || "" });
  const kits = ctx.KITS || {};
  const aliasNorm = { vulnerabilidad: 0, invocacion: 0 };
  let totalH = 0, totalP = 0;
  for (const cl of CLASES) {
    const kit = kits[cl];
    if (!kit) { add(`kit.${cl}`, false, "falta kit"); continue; }
    totalH += (kit.habilidades || []).length;
    totalP += (kit.pasivas || []).length;
    const esp = CONTEO_ESPERADO_9[cl];
    add(`conteo.${cl}.habilidades`, kit.habilidades.length === esp.habilidades, `${kit.habilidades.length}/${esp.habilidades}`);
    add(`conteo.${cl}.pasivas`, kit.pasivas.length === esp.pasivas, `${kit.pasivas.length}/${esp.pasivas}`);
    const ids = new Set(), nombres = new Set();
    let t3 = 0;
    const todas = [...kit.habilidades, ...kit.pasivas];
    for (const h of todas) {
      const base = `${cl}/${h.id || "sin-id"}`;
      add(`id.${base}`, !!h.id && !ids.has(h.id), h.id || "sin id");
      ids.add(h.id);
      add(`nombre.${base}`, !!h.nombre && !nombres.has(h.nombre), h.nombre || "sin nombre");
      nombres.add(h.nombre);
      const cat = h.cat || "nativa";
      add(`cat.${base}`, ["nativa", "t1", "t2", "t3"].includes(cat), cat);
      if (cat === "t3") t3++;
      if (h.catDoc != null) add(`catDoc.${base}`, ["nativa", "t1", "t2", "t3"].includes(h.catDoc), h.catDoc);
      const c = h.coste || {};
      const apOk = c.ap == null || typeof c.ap === "boolean" || (typeof c.ap === "number" && c.ap >= 0 && c.ap <= 2);
      const asOk = c.as == null || typeof c.as === "boolean" || (typeof c.as === "number" && c.as >= 0 && c.as <= 2);
      add(`coste.ap.${base}`, apOk, JSON.stringify(c.ap));
      add(`coste.as.${base}`, asOk, JSON.stringify(c.as));
      add(`coste.alternativa.${base}`, c.alternativa == null || typeof c.alternativa === "boolean", JSON.stringify(c.alternativa));
      let rcOk = true, rcDet = JSON.stringify(c.rc);
      if (Array.isArray(c.rc)) rcOk = c.rc.length === 2 && c.rc[0] >= 0 && c.rc[1] <= 6 && c.rc[0] <= c.rc[1];
      else if (c.rc != null) rcOk = typeof c.rc === "number" && c.rc >= 0 && c.rc <= 6;
      add(`coste.rc.${base}`, rcOk, rcDet);
      if (h.dano) {
        const d = h.dano;
        const perfil = d.plano != null || (d.bas != null && d.agr != null && d.crit != null);
        add(`dano.perfil.${base}`, perfil, JSON.stringify(d));
        const numsOk = ["bas", "agr", "crit", "plano"].every((k) => d[k] == null || (typeof d[k] === "number" && d[k] >= 0));
        add(`dano.numeros.${base}`, numsOk, JSON.stringify(d));
      }
      add(`trigger.${base}`, !h.trigger || (ctx.triggers || TRIGGERS_BASE).includes(h.trigger), h.trigger || "");
      const eeValidos = [...EE_FIRMA, ...Object.keys(EE_ALIAS)];
      add(`ee.aplica.${base}`, !h.aplicaEE || eeValidos.includes(h.aplicaEE), h.aplicaEE || "");
      if (h.aplicaEE) {
        if (EE_ALIAS[h.aplicaEE]) aliasNorm[h.aplicaEE]++;
        add(`ee.alias.${base}`, eeValidos.includes(h.aplicaEE),
          `firma=${h.aplicaEE} normalizada=${EE_ALIAS[h.aplicaEE] || h.aplicaEE}`);
      }
      add(`ee.objeto.${base}`, !h.ee || eeValidos.includes(h.ee.id), h.ee ? h.ee.id : "");
      (h.ees || []).forEach((e, idx) => add(`ee.ees.${idx}.${base}`, e && eeValidos.includes(e.id), e ? e.id : "sin id"));
      if (h.limpiaEEPropia) {
        const le = String(h.limpiaEEPropia);
        const ok = le === "todas" || le.startsWith("todas_salvo_") || eeValidos.includes(le);
        add(`ee.limpia.${base}`, ok, le);
      }
    }
    add(`t3.${cl}`, t3 > 0, "T3=" + t3);
  }
  add("total.habilidades", totalH === 97, String(totalH));
  add("total.pasivas", totalP === 52, String(totalP));
  add("constraints", JSON.stringify(ctx.constraints || null) === JSON.stringify(CONSTRAINTS_ESPERADO), JSON.stringify(ctx.constraints));
  let validacion = null, errorValidacion = null;
  try {
    const fn = ctx.validarCarbon || ctx.validar;
    validacion = typeof fn === "function" ? fn() : null;
  } catch (e) { errorValidacion = String(e && e.message || e); }
  add("validador", Array.isArray(validacion) && validacion.length === 0, errorValidacion || (validacion ? `${validacion.length} errores: ${validacion.slice(0, 5).join(" | ")}` : "sin validador"));
  return { ...resumenChecks(checks), conteos: { habilidades: totalH, pasivas: totalP, total: totalH + totalP }, validacion, aliasNormalizados: aliasNorm };
}

// ── Dimensión 2: fidelidad al documento ────────────────────────────────
function accionCoincide(accion, h) {
  const c = h.coste || {};
  const ap = !!c.ap, as = !!c.as;
  switch (accion) {
    case "AP": return ap && !as;
    case "AS": return as && !ap;
    case "AP/AS": return ap || as; // el doc permite cualquiera de las dos
    case "AP+AS": return ap && as;
    case "SIN_ACCION": return !ap && !as;
    case "IMBUIDO": return c.rc != null;
    case "SUPEDITADO": return true;
    case "REACCION": return !!h.trigger || h.instant === true;
    default: return true;
  }
}
function rcCoincide(doc, h) {
  if (doc.rcMin == null) return true;
  const rc = h.coste && h.coste.rc;
  if (rc == null) return false;
  const min = Array.isArray(rc) ? rc[0] : rc;
  const max = Array.isArray(rc) ? rc[1] : rc;
  if (min !== doc.rcMin) return false;
  if (doc.rcMax != null && max < doc.rcMax) return false;
  return true;
}
function compararEE(esperado, h) {
  if (esperado.tipo === "sinEE") {
    if (h.aplicaEE || h.ee) return { pass: false, detalle: "EE no canónica: " + (h.aplicaEE || (h.ee && h.ee.id)) };
    return { pass: true, detalle: "sin EE (canónico)" };
  }
  if (esperado.tipo === "implantes") {
    if (h.aplicaEE) return { pass: false, detalle: "aplicaEE enemigo espurio: " + h.aplicaEE };
    if (h.danoVerdadero !== esperado.danoVerdadero) return { pass: false, detalle: "danoVerdadero=" + h.danoVerdadero };
    if (esperado.limpia && h.limpiaEEPropia !== esperado.limpia) return { pass: false, detalle: "limpiaEEPropia=" + h.limpiaEEPropia };
    return { pass: true, detalle: "daño verdadero + limpieza propia" };
  }
  if (esperado.tipo === "ees") {
    const a = JSON.stringify(h.ees || null);
    const b = JSON.stringify(esperado.ees || null);
    if (a !== b) return { pass: false, detalle: "ees=" + a };
    if (esperado.limpia && h.limpiaEEPropia !== esperado.limpia) return { pass: false, detalle: "limpiaEEPropia=" + h.limpiaEEPropia };
    return { pass: true, detalle: "ees correctos" };
  }
  if (esperado.tipo === "limpia") {
    if (h.limpiaEEPropia !== esperado.limpia) return { pass: false, detalle: "limpiaEEPropia=" + h.limpiaEEPropia };
    return { pass: true, detalle: "limpieza propia" };
  }
  if (esperado.tipo === "ee") {
    if (h.aplicaEE !== esperado.aplicaEE) return { pass: false, detalle: "aplicaEE=" + h.aplicaEE };
    if (esperado.pot != null && (!h.ee || h.ee.pot !== esperado.pot)) return { pass: false, detalle: "ee.pot=" + (h.ee && h.ee.pot) };
    return { pass: true, detalle: "EE " + esperado.aplicaEE + " " + esperado.pot };
  }
  return { pass: true, detalle: "" };
}
function auditarFidelidad(ctx, doc) {
  const checks = [];
  const add = (id, pass, detalle) => checks.push({ id, pass: !!pass, detalle: detalle || "" });
  const kits = ctx.KITS || {};
  let ancladas = 0, sinAncla = 0;
  for (const cl of CLASES) {
    const kit = kits[cl];
    if (!kit) continue;
    const docCl = doc.porClase[cl] || {};
    const todas = [...kit.habilidades.map((h) => ({ h, tipo: "habilidad" })), ...kit.pasivas.map((h) => ({ h, tipo: "pasiva" }))];
    for (const { h, tipo } of todas) {
      const base = `${cl}/${h.id}`;
      const d = docCl[h.id];
      if (!d) { sinAncla++; add(`doc.ancla.${base}`, false, "sin ancla en Classes 0.14.md"); continue; }
      ancladas++;
      const tierKit = tipo === "pasiva" ? h.catDoc : (h.cat || "nativa");
      add(`fidelidad.tier.${base}`, d.tier === tierKit, `doc=${d.tier} kit=${tierKit}`);
      add(`fidelidad.accion.${base}`, accionCoincide(d.accion, h), `doc=${d.accion} coste=${JSON.stringify(h.coste)}`);
      add(`fidelidad.rc.${base}`, rcCoincide(d, h), `doc=${d.rcMin}-${d.rcMax} kit=${JSON.stringify(h.coste && h.coste.rc)}`);
      if (IMBUIDOS.has(base)) {
        add(`fidelidad.imbuido.${base}`, !h.dano && !!(h.sim && h.sim.imbuir), `dano=${JSON.stringify(h.dano)} imbuir=${JSON.stringify(h.sim && h.sim.imbuir)}`);
      } else if (UTILIDADES_SIN_ATAQUE.has(base)) {
        add(`fidelidad.utilidad.${base}`, !h.dano, `dano=${JSON.stringify(h.dano)}`);
      } else if (d.attackDoc && tipo === "habilidad") {
        add(`fidelidad.ataque.${base}`, !!h.dano, `doc con Daño; kit dano=${JSON.stringify(h.dano)}`);
      }
      const eeEsp = EE_DOC[base];
      if (eeEsp) {
        const r = compararEE(eeEsp, h);
        add(`fidelidad.ee.${base}`, r.pass, r.detalle);
      }
      if (TRIGGER_DOC[base]) {
        add(`fidelidad.trigger.${base}`, h.trigger === TRIGGER_DOC[base], `doc=${TRIGGER_DOC[base]} kit=${h.trigger}`);
      }
      if (base === "destructor/rabia_descontrolada") {
        const simOk = h.sim && h.sim.curacion === RABIA_SIM.curacion &&
          h.sim.imbuir && h.sim.imbuir.danoExtra === RABIA_SIM.imbuir.danoExtra &&
          h.sim.imbuir.tipo === RABIA_SIM.imbuir.tipo;
        add(`fidelidad.rabia.${base}`, simOk, `sim=${JSON.stringify(h.sim)}`);
      }
    }
  }
  return { ...resumenChecks(checks), ancladas, sinAncla };
}

// ── Dimensión 3: ejecución runtime ─────────────────────────────────────
function capacidadesDesdeMotor(src, triggers) {
  const has = (re) => re.test(src);
  return {
    fuente: "motor.js (detección estática)",
    costes: {
      ap: has(/coste\.ap|h\.coste/),
      as: has(/coste\.as|h\.coste/),
      alternativa: has(/coste\.alternativa/),
      rc: has(/coste\.rc|\.rc\b/),
      requiereAPyAS: has(/alternativa\s*===\s*false|requiereAPyAS/),
    },
    dano: has(/resolverAtaque|dano\.bas|dano\.plano|aplicarDano/),
    danoVerdadero: has(/danoVerdadero/),
    sim: {
      area: has(/sim\.area/),
      escudo: has(/sim\.escudo/),
      curacion: has(/sim\.curacion/),
      imbuir: has(/sim\.imbuir/),
      limpiaEEPropia: has(/limpiaEEPropia/),
      ees: has(/\.ees\b/),
      invocacion: has(/sim\.invocacion/),
      terror: has(/sim\.terror/),
      reaccion: has(/sim\.reaccion/),
      potenciable: has(/sim\.potenciable/),
      rango: has(/sim\.rango/),
      derribo: has(/sim\.derribo/),
      inmoviliza: has(/sim\.inmoviliza/),
      proficiencia: has(/sim\.proficiencia/),
      critUmbralMenos: has(/critUmbralMenos/),
      marcaEnCritico: has(/marcaEnCritico/),
      bonoIniciativa: has(/bonoIniciativa/),
    },
    ee: {
      aplicaEE: has(/aplicaEE|\.ee\b/),
      ee: has(/\.ee\b/),
      ees: has(/\.ees\b/),
      limpiaEEPropia: has(/limpiaEEPropia/),
    },
    rasgos: {
      proficiencia: has(/sim\.proficiencia/),
      critUmbralMenos: has(/critUmbralMenos/),
      marcaEnCritico: has(/marcaEnCritico/),
      bonoIniciativa: has(/bonoIniciativa/),
    },
    triggers: (triggers || TRIGGERS_BASE).slice(),
  };
}
function capacidadesDeCarbon(ctx) {
  if (ctx.capacidades && typeof ctx.capacidades === "object") return clonar(ctx.capacidades);
  return capacidadesDesdeMotor(ctx.carbonSrc || "", ctx.triggers || TRIGGERS_BASE);
}
function evaluarRuntime(cl, h, tipo, d, cap) {
  const fallos = [];
  const base = `${cl}/${h.id}`;
  const c = h.coste || {};
  const ap = !!c.ap, as = !!c.as;
  if (ap && as && c.alternativa === false && !cap.costes.requiereAPyAS) {
    fallos.push("AP+AS no exigidas por el motor");
  }
  if (d) {
    if (d.accion === "AP" && as) fallos.push("AS espurio para AP-only");
    if (d.accion === "AS" && ap) fallos.push("AP espurio para AS-only");
  }
  if (IMBUIDOS.has(base)) {
    if (!(cap.sim.imbuir && h.sim && h.sim.imbuir)) fallos.push("imbuir no ejecutable");
    if (h.dano) fallos.push("ataque standalone en vez de imbuido");
  }
  if (UTILIDADES_SIN_ATAQUE.has(base)) {
    if (h.dano) fallos.push("ataque fantasma en utilidad");
    const hooks = Object.keys(h.sim || {}).filter((k) => cap.sim[k]);
    if (!(h.utilidad || h.danoVerdadero != null || hooks.length || h.aplicaEE || h.ee || (h.ees && h.ees.length))) {
      fallos.push("utilidad sin hook ejecutable");
    }
  }
  if (tipo === "habilidad" && d && d.attackDoc && !IMBUIDOS.has(base) && !UTILIDADES_SIN_ATAQUE.has(base)) {
    if (!h.dano) fallos.push("ataque doc sin perfil");
    else if (!cap.dano) fallos.push("motor sin resolución de daño");
  }
  if (h.trigger && !cap.triggers.includes(h.trigger)) fallos.push("trigger no soportado: " + h.trigger);
  if ((h.aplicaEE || h.ee) && !cap.ee.aplicaEE) fallos.push("EE no ejecutable");
  if (h.ees && h.ees.length && !cap.ee.ees) fallos.push("ees no ejecutables");
  if (h.limpiaEEPropia && !cap.ee.limpiaEEPropia) fallos.push("limpieza de EE no ejecutable");
  if (h.danoVerdadero != null && !cap.danoVerdadero) fallos.push("daño verdadero no ejecutable");
  if (h.sim && h.sim.imbuir && !cap.sim.imbuir) fallos.push("imbuir no ejecutable");
  if (tipo === "pasiva") {
    const hooks = Object.keys(h.sim || {});
    const vivo = hooks.some((k) => cap.sim[k] || (cap.rasgos && cap.rasgos[k]));
    if (!vivo) fallos.push("rasgo sin hook vivo");
  }
  const paraliza = h.aplicaEE === "paralisis" || (h.ee && h.ee.id === "paralisis") || (h.ees || []).some((e) => e.id === "paralisis");
  if (paraliza && !h.ee && !(h.ees && h.ees.length) && !h.dano) fallos.push("parálisis fantasma");
  return { live: fallos.length === 0, fallos };
}
function auditarRuntime(ctx, doc, cap) {
  const checks = [];
  const add = (id, pass, detalle) => checks.push({ id, pass: !!pass, detalle: detalle || "" });
  const kits = ctx.KITS || {};
  for (const cl of CLASES) {
    const kit = kits[cl];
    if (!kit) continue;
    const docCl = doc.porClase[cl] || {};
    const todas = [
      ...kit.habilidades.map((h) => ({ h, tipo: "habilidad" })),
      ...kit.pasivas.map((h) => ({ h, tipo: "pasiva" })),
    ];
    for (const { h, tipo } of todas) {
      const r = evaluarRuntime(cl, h, tipo, docCl[h.id], cap);
      add(`runtime.${cl}/${h.id}`, r.live, r.fallos.join("; "));
    }
  }
  return { ...resumenChecks(checks), capacidades: cap };
}

// ── Informe ─────────────────────────────────────────────────────────────
function auditar(lado, ctx, doc) {
  const contrato = auditarContrato(ctx);
  const fidelidad = auditarFidelidad(ctx, doc);
  const cap = lado === "carbon" ? capacidadesDeCarbon(ctx) : capacidadesDesdeMotor(ctx.motorSrc, ctx.triggers || TRIGGERS_BASE);
  const runtime = auditarRuntime(ctx, doc, cap);
  const notaGlobal = redondear(0.30 * contrato.nota + 0.40 * fidelidad.nota + 0.30 * runtime.nota);
  const cargasOk = ctx.cargas.filter((c) => c.ok).map((c) => c.archivo);
  const cargasErr = ctx.cargas.filter((c) => !c.ok).map((c) => ({ archivo: c.archivo, error: c.error }));
  return {
    notaGlobal,
    dimensiones: { contrato, fidelidad, runtime },
    conteos: contrato.conteos,
    validacion: {
      errores: contrato.validacion || [],
      total: Array.isArray(contrato.validacion) ? contrato.validacion.length : null,
    },
    fuentes: ctx.fuentes,
    cargas: { ok: cargasOk, errores: cargasErr },
    parches: lado === "carbon" ? (ctx.parches || []).length : 0,
    parchesMuestra: lado === "carbon" ? (ctx.parches || []).slice(0, 8) : [],
    capacidades: cap,
  };
}

function main() {
  if (!existe(MD_PATH)) throw new Error("No existe Classes 0.14.md: " + MD_PATH);
  const baseline = cargarBaseline();
  const carbon = cargarCarbon();
  if (!baseline.KITS || !carbon.KITS) throw new Error("No se pudieron cargar los kits (baseline/carbon)");
  const doc = parsearDoc(baseline.KITS);
  const reporteBase = auditar("baseline", baseline, doc);
  const reporteCarbon = auditar("carbon", carbon, doc);
  if (!(reporteCarbon.notaGlobal > reporteBase.notaGlobal)) {
    // No se fuerza el resultado: se documenta para que el operador lo vea.
    reporteBase.aviso = "Carbon no supera a baseline; revisar parches/contrato.";
  }
  const reporte = {
    meta: {
      titulo: "Auditoría 0.14 — 9 clases (baseline vs carbono)",
      generado: new Date().toISOString(),
      documento: MD_PATH,
      pesos: { contrato: 0.30, fidelidad: 0.40, runtime: 0.30 },
      formula: "notaGlobal = 0.30*contrato + 0.40*fidelidad + 0.30*runtime (cada dimensión 0-10)",
      fuentes: { baseline: baseline.fuentes, carbon: carbon.fuentes },
    },
    doc: {
      archivo: MD_PATH,
      clases: CLASES.length,
      entradas: doc.docH + doc.docP,
      habilidadesYTransformaciones: doc.docH,
      rasgos: doc.docP,
      incidencias: doc.incidencias,
    },
    baseline: reporteBase,
    carbon: reporteCarbon,
    comparativa: {
      baseline: reporteBase.notaGlobal,
      carbon: reporteCarbon.notaGlobal,
      delta: redondear(reporteCarbon.notaGlobal - reporteBase.notaGlobal),
      deltaContrato: redondear(reporteCarbon.dimensiones.contrato.nota - reporteBase.dimensiones.contrato.nota),
      deltaFidelidad: redondear(reporteCarbon.dimensiones.fidelidad.nota - reporteBase.dimensiones.fidelidad.nota),
      deltaRuntime: redondear(reporteCarbon.dimensiones.runtime.nota - reporteBase.dimensiones.runtime.nota),
      ganador: reporteCarbon.notaGlobal > reporteBase.notaGlobal ? "carbon" : "baseline",
    },
    limitacionesEstructurales: LIMITACIONES,
  };
  fs.writeFileSync(OUT_PATH, JSON.stringify(reporte, null, 2), "utf8");
  const b = reporteBase, c = reporteCarbon;
  console.log("=== AUDITORÍA 9 CLASES — BASELINE vs CARBONO ===");
  console.log(`Documento: ${doc.docH} habilidades/transformaciones + ${doc.docP} rasgos = ${doc.docH + doc.docP}`);
  console.log(`Baseline: ${b.notaGlobal}/10  (contrato ${b.dimensiones.contrato.nota} · fidelidad ${b.dimensiones.fidelidad.nota} · runtime ${b.dimensiones.runtime.nota})`);
  console.log(`Carbon:   ${c.notaGlobal}/10  (contrato ${c.dimensiones.contrato.nota} · fidelidad ${c.dimensiones.fidelidad.nota} · runtime ${c.dimensiones.runtime.nota})`);
  console.log(`Delta:    ${reporte.comparativa.delta >= 0 ? "+" : ""}${reporte.comparativa.delta}  ·  parches carbono: ${reporteCarbon.parches}`);
  console.log(`Validación carbono: ${c.validacion.total} errores · runtime vivo: ${c.dimensiones.runtime.pass}/${c.dimensiones.runtime.total}`);
  console.log(`Reporte: ${OUT_PATH}`);
}

main();
