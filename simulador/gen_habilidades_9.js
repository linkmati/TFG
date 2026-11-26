/* gen_habilidades_9.js — parser de Classes 0.14.md → habilidades_9.js
 *
 * Extrae las 9 clases pedidas (rangos de línea canónicos) y normaliza cada
 * HABILIDAD/RASGO al contrato declarativo de motor.js:
 *   id, nombre, cat, coste {ap,as,rc,alternativa}, dano {tipo,bas,agr,crit|plano},
 *   trigger, ee/aplicaEE, estados, sim, efecto.
 *
 * Uso: node gen_habilidades_9.js
 */
"use strict";

const fs = require("fs");
const path = require("path");

const MD = path.resolve(__dirname, "..", "design", "Classes 0.14.md");
const OUT = path.join(__dirname, "habilidades_9.js");

// Rangos 1-based inclusivos, tal y como los fija el encargo.
const CLASES = [
  { id: "cazador",    nombre: "Cazador",    desde: 405,  hasta: 514 },
  { id: "destructor", nombre: "Destructor", desde: 290,  hasta: 404 },
  { id: "guardian",   nombre: "Guardián",   desde: 151,  hasta: 289 },
  { id: "cronomante", nombre: "Cronomante", desde: 515,  hasta: 661 },
  { id: "futurista",  nombre: "Futurista",  desde: 662,  hasta: 775 },
  { id: "chaman",     nombre: "Chamán",     desde: 776,  hasta: 901 },
  { id: "segador",    nombre: "Segador",    desde: 902,  hasta: 1029 },
  { id: "aberrante",  nombre: "Aberrante",  desde: 1430, hasta: 1567 },
  { id: "velocista",  nombre: "Velocista",  desde: 1568, hasta: 1678 },
];

const TIPOS = [
  ["psíquico", "psiquico"], ["psiquico", "psiquico"],
  ["eléctrico", "electrico"], ["electrico", "electrico"],
  ["contundente", "contundente"], ["cortante", "cortante"],
  ["perforante", "perforante"], ["fuego", "fuego"], ["hielo", "hielo"],
  ["químico", "quimico"], ["quimico", "quimico"], ["arcano", "arcano"],
  ["sagrado", "arcano"], ["verdadero", "verdadero"], ["sombrío", "psiquico"],
  ["sombrio", "psiquico"], ["veneno", "quimico"],
];

// Firma de EE exigida por el encargo.
const EES = [
  ["vulnerabilidad", /vulnerabilidad/i],
  ["marca", /\bmarca\b/i],
  ["herida", /\bherida\b/i],
  ["debilidad", /\bdebilidad\b/i],
  ["paralisis", /par[aá]lisis|paraliza/i],
  ["fractura", /\bfractura\b/i],
  ["invocacion", /invocaci[oó]n|invoca\b|constructo|esbirro/i],
  ["terror", /\bterror\b|miedo/i],
  ["aturdimiento", /aturdimiento|aturdid[oa]s?\b|aturde\b/i],
  ["cansancio", /\bcansancio\b/i],
  ["rabia", /\brabia\b/i],
];

const TRIGGERS = [
  "esquivar_cac", "aturdir", "aturdir_paralizar_exponer",
  "impacto_electrico_aturdido", "instantaneo",
];

const CONECTORES = new Set(["de", "del", "la", "el", "los", "las", "y", "o", "u",
  "en", "al", "a", "con", "sin", "por", "para", "que", "un", "una", "unos", "unas"]);

function sinTildes(s) {
  return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function slug(s) {
  return sinTildes(s).toLowerCase().replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "").slice(0, 60) || "habilidad";
}
function titleCase(s) {
  s = String(s).replace(/\s*★\s*$/, "").trim();
  let out = s;
  if (s === s.toUpperCase()) {
    out = s.toLowerCase().replace(/(^|[\s\-/(])([a-záéíóúñü])/g, (m, p, c) => p + c.toUpperCase())
      .replace(/\b(De|Del|La|El|Los|Las|Y|O|U|En|Al|A|Con|Sin|Por|Para|Que)\b/g,
        (m) => CONECTORES.has(m.toLowerCase()) ? m.toLowerCase() : m);
  }
  return out.charAt(0).toUpperCase() + out.slice(1);
}
function cleanCell(s) {
  return String(s).replace(/<br\s*\/?>/gi, " ")
    .replace(/\\\|/g, "|")
    .replace(/\*\*/g, "")
    .replace(/^\s*\|/, "").replace(/\|\s*$/, "")
    .replace(/\s+/g, " ").trim();
}
function num(v) { return typeof v === "number" && isFinite(v) ? v : null; }

function parseTipo(texto) {
  const t = sinTildes(texto).toLowerCase();
  for (const [clave, valor] of TIPOS) {
    if (t.indexOf(sinTildes(clave).toLowerCase()) >= 0) return valor;
  }
  return "contundente";
}

function parseDano(texto) {
  const grab = (re) => {
    const m = texto.match(re);
    return m ? parseInt(m[1], 10) : null;
  };
  let bas = grab(/(\d{1,4})\s*(?:Bas\b|B[aá]sic[oa]s?\b|BAS\b)/i);
  let agr = grab(/(\d{1,4})\s*(?:Agr\b|Agravad[oa]s?\b|AGR\b)/i);
  let crit = grab(/(\d{1,4})\s*(?:Crit\b|Cr[ií]tic[oa]s?\b|CRIT\b)/i);

  // Perfil sin etiquetas: "Daño Arcano 30; 30; 20".
  if (bas == null && agr == null && crit == null) {
    const triple = texto.match(/da[nñ]o[^.;]{0,32}?\b(\d{1,4})\s*[;/,]\s*(\d{1,4})\s*[;/,]\s*(\d{1,4})\b/i);
    if (triple) {
      return { tipo: parseTipo(texto), bas: +triple[1], agr: +triple[2], crit: +triple[3] };
    }
  }

  const componentes = [bas, agr, crit].filter((v) => v != null).length;
  if (componentes >= 2) {
    const idx = texto.search(/\d+\s*(?:Bas\b|B[aá]sic[oa]s?\b|Agr\b|Agravad[oa]s?\b|Crit\b|Cr[ií]tic[oa]s?\b)/i);
    const prefijo = idx >= 0 ? texto.slice(Math.max(0, idx - 56), idx) : "";
    const esBono = /incrementa|a[nñ]ade|potencia|potenciaci[oó]n|bono|reduce|coste|refuerzo/i.test(prefijo);
    if (!esBono) {
      return { tipo: parseTipo(texto), bas: bas || 0, agr: agr || 0, crit: crit || 0 };
    }
  }

  // Un solo componente junto a "Daño ... Bas/Agr/Crit" sigue siendo ataque.
  if (componentes === 1 && /da[nñ]o/i.test(texto) && !/a[nñ]ade|incrementa|reduce|bono/i.test(texto)) {
    return { tipo: parseTipo(texto), bas: bas || 0, agr: agr || 0, crit: crit || 0 };
  }

  // Daño plano: solo si es una cifra real de daño (no PS, casillas, RC ni golpes).
  if (bas == null && agr == null && crit == null && !/golpe|combo/i.test(texto)) {
    let m = texto.match(/da[nñ]o[^.;]{0,40}?\b(\d{2,4})\b(?!\s*(?:%|PS|RC|casillas?|golpes?))/i);
    if (!m) m = texto.match(/\b(\d{2,4})\s+(?:puntos de\s+)?da[nñ]o\b(?!\s*(?:%|PS|RC|casillas?|golpes?))/i);
    if (m && !/a[nñ]ade|incrementa|reduce|bono/i.test(texto)) {
      const plano = parseInt(m[1], 10);
      if (plano >= 10) return { tipo: parseTipo(texto), plano };
    }
  }
  return null;
}

function esAtaqueArma(texto, nombre) {
  const t = texto || "";
  if (/^(?:PIEZAS? DE ARMADURA|PROTOTIPOS|INGENIER[IÍ]A|POL[IÍ]MEROS|TELEMETR[IÍ]A|IMPLANTES|DEFENSAS)/i.test(nombre || "") &&
      /pieza|piezas de armadura/i.test(t)) return false;
  if (/supeditado a (?:un |una |el )?ataque|imbuid[oa]|realiza(?:r)? (?:un |el |sus )?ataques?|ataque a distancia con|potencia(?:r)? (?:un |el )?ataque|incrementa el da[nñ]o del arma|a[nñ]ade (?:da[nñ]o|herida|fractura|marca|debilidad|carga).{0,45}ataque/i.test(t)) return true;
  if (/^(?:GOLPE|ATAQUE|DISPARO|FILO|GARRA|PATADA|CIERRE|FINISHER|IMPACTO)/i.test(nombre || "") && /ataque|da[nñ]o/i.test(t)) return true;
  return false;
}

function parseCoste(bloque) {
  const lanz = bloque.lanzamiento || "";
  const pot = bloque.potenc || "";
  const efecto = bloque.efecto || "";
  let texto = [lanz, pot, efecto].join(" ");
  let ap = null, as = null;

  let apm = lanz.match(/(\d+)\s*AP\b/i) || texto.match(/(\d+)\s*AP\b/i);
  let asm = lanz.match(/(\d+)\s*AS\b/i) || texto.match(/(\d+)\s*AS\b/i);
  if (apm) ap = parseInt(apm[1], 10);
  if (asm) as = parseInt(asm[1], 10);

  // Costes sin cifra ("AP o AS", "AP, AS o reacción", "AP + AS").
  if (ap == null && /(?:^|[^A-Za-zÁÉÍÓÚÑ])AP\b/i.test(lanz || texto)) ap = 1;
  if (as == null && /(?:^|[^A-Za-zÁÉÍÓÚÑ])AS\b/i.test(lanz || texto)) as = 1;

  let rcm = lanz.match(/(\d+)\s*(?:-|–|a)\s*(\d+)\s*RC\b/i) ||
    texto.match(/(\d+)\s*(?:-|–|a)\s*(\d+)\s*RC\b/i);
  let rc = null, rcMax = null;
  if (rcm) {
    rc = parseInt(rcm[1], 10); rcMax = parseInt(rcm[2], 10);
  } else {
    rcm = lanz.match(/(\d+)\s*RC\b/i) || texto.match(/(\d+)\s*RC\b/i);
    if (rcm) rc = parseInt(rcm[1], 10);
  }

  const coste = {};
  if (ap != null) coste.ap = Math.min(ap, 2);
  if (as != null) coste.as = Math.min(as, 2);
  if (rc != null) {
    coste.rc = rcMax != null
      ? [Math.min(rc, 6), Math.min(rcMax, 6)]
      : Math.min(rc, 6);
  }

  if (rc == null && (ap != null || as != null)) rc = 0;
  const ambos = ap != null && as != null;
  const conY = /(\d+\s*)?AP\s*(?:\+|y)\s*(?:\d+\s*)?AS/i.test(lanz) ||
    /\bAP\s*\+\s*AS\b/i.test(lanz);
  if (ambos) coste.alternativa = !conY;
  else if (ap != null || as != null) {
    // Contrato heredado del kit 0.14: AP o AS son alternativas salvo "y"/"+".
    coste.ap = ap != null ? ap : 1;
    coste.as = as != null ? as : 1;
    coste.alternativa = true;
  }
  return coste;
}

function parseTrigger(lanzamiento, efecto) {
  const l = (lanzamiento || "").toLowerCase();
  const e = (efecto || "").toLowerCase();
  // Solo es reacción si el Lanzamiento la declara. El texto de Efecto/Potenc.
  // puede mencionar "como reacción" sin que la habilidad deje de ser activa.
  if (!/reacci[oó]n/.test(l)) return null;
  const idx = l.indexOf("reacci");
  const antes = l.slice(0, idx);
  // "Desactivación: AS o reacción" o "1 AP, AS o Reacción" describen un modo
  // alternativo de una habilidad activa, no su trigger principal.
  if (/desactiva/.test(antes)) return null;
  if (/(?:^|[^a-záéíóúñ])(?:ap|as)(?:[^a-záéíóúñ]|$)/.test(antes)) return null;
  const t = l + " " + e;
  if (/esquiv/.test(t)) return "esquivar_cac";
  if (/el[eé]ctric/.test(t) && /aturd/.test(t)) return "impacto_electrico_aturdido";
  if (/aturd/.test(t) && /paraliz|expon/.test(t)) return "aturdir_paralizar_exponer";
  if (/aturd/.test(t)) return "aturdir";
  return "instantaneo";
}

function parseEE(texto) {
  for (const [id, re] of EES) {
    if (re.test(texto)) {
      let pot = 1;
      const nombres = {
        marca: /marca\s*(\d+)/i, herida: /herida\s*(\d+)/i,
        debilidad: /debilidad\s*(\d+)/i, paralisis: /par[aá]lisis\s*(\d+)/i,
        fractura: /fractura\s*(\d+)/i, terror: /terror\s*(\d+)/i,
        vulnerabilidad: /vulnerabilidad\s*(\d+)/i,
      };
      const rePot = nombres[id];
      if (rePot) {
        const m = texto.match(rePot);
        if (m) pot = Math.max(1, Math.min(6, parseInt(m[1], 10)));
      }
      return { id, pot };
    }
  }
  return null;
}

function parseSim(texto) {
  const t = sinTildes(texto).toLowerCase();
  const sim = {};
  if (/area|radio|cono|linea/.test(t)) sim.area = true;
  if (/cura|recupera .*ps|sana|curacion/.test(t)) sim.curacion = true;
  if (/escudo/.test(t)) sim.escudo = true;
  if (/invoca|invocacion|constructo|esbirro/.test(t)) sim.invocacion = true;
  if (/vuelo|vuela|volando/.test(t)) sim.vuelo = true;
  if (/retroceso|empuja|empuje/.test(t)) sim.retroceso = true;
  if (/derrib/.test(t)) sim.derribo = true;
  if (/inmoviliz|paraliz|ancla/.test(t)) sim.inmoviliza = true;
  if (/sigilo|invisib|ocult/.test(t)) sim.sigilo = true;
  if (/veneno|toxina/.test(t)) sim.veneno = true;
  if (/miedo|terror/.test(t)) sim.terror = true;
  if (/potenciad|potenc\./.test(t)) sim.potenciable = true;
  if (/reaccion|instantane/.test(t)) sim.reaccion = true;
  const rango = texto.match(/\brango\s*(\d+)|alcance\s*(\d+)/i);
  if (rango) sim.rango = parseInt(rango[1] || rango[2], 10);
  return sim;
}

function parsePotencias(texto) {
  const out = [];
  const re = /(\d+)\s*(?:-|–|a)?\s*(\d+)?\s*RC\b/gi;
  let m;
  while ((m = re.exec(texto || "")) !== null) {
    const a = parseInt(m[1], 10);
    const b = m[2] ? parseInt(m[2], 10) : null;
    if (a >= 1 && a <= 12 && out.indexOf(a) < 0) out.push(a);
    if (b != null && b >= 1 && b <= 12 && out.indexOf(b) < 0) out.push(b);
  }
  return out.sort((x, y) => x - y);
}

function parseBloque(lineas) {
  const bloque = {
    efecto: "", detalles: "", potenc: "", lanzamiento: "",
    atributo: "", alcance: "", forma: "", dano: "",
  };
  let campo = null;
  const claves = {
    "efecto": "efecto", "detalles": "detalles", "potenc": "potenc",
    "potencia": "potenc", "lanzamiento": "lanzamiento",
    "lanzamiento base": "lanzamiento", "atributo": "atributo",
    "alcance": "alcance", "forma": "forma", "daño": "dano", "dano": "dano",
  };
  const sueltas = [];
  for (const linea of lineas) {
    if (/\*\*(?:Aspecto|Pieza)\b/i.test(linea)) {
      const extra = cleanCell(linea);
      if (extra) bloque.efecto = (bloque.efecto + " " + extra).trim();
      campo = "efecto";
      continue;
    }
    const m = linea.match(/\*\*(Efecto|Detalles|Detalle|Potenc\.?|Potencia|Lanzamiento(?:\s+base)?|Atributo|Alcance|Forma|Da[ñn]o)\s*:?\*\*\s*:?\s*\|?\s*(.*)$/i);
    if (m) {
      const k = claves[m[1].toLowerCase().replace(/\.$/, "").replace(/\s+/g, " ").replace(/^detalle$/, "detalles")];
      campo = k || null;
      if (campo) bloque[campo] = cleanCell(m[2]);
      continue;
    }
    if (linea.trim().startsWith("|")) {
      const extra = cleanCell(linea);
      if (!extra || /^:?-{2,}/.test(extra)) continue;
      if (campo) bloque[campo] = (bloque[campo] + " " + extra).trim();
      else sueltas.push(extra);
    }
  }
  if (!bloque.efecto && !bloque.detalles && sueltas.length) {
    bloque.efecto = sueltas.join(" ").trim();
  }
  return bloque;
}

function partirRasgo(raw) {
  raw = cleanCell(String(raw).replace(/\|.*$/, "").trim());
  const tokens = raw.split(/\s+/).filter(Boolean);
  const nombre = [];
  for (const tok of tokens) {
    const limpio = tok.replace(/[★Ⓡ]/g, "");
    const esClave = !limpio || /^[A-ZÁÉÍÓÚÑÜ0-9\-–—:]+$/.test(limpio);
    if (!esClave) break;
    nombre.push(tok);
  }
  if (!nombre.length) {
    const corte = raw.split(/[.:]/)[0];
    return { nombre: corte || raw, efecto: raw };
  }
  return {
    nombre: nombre.join(" ").replace(/[★Ⓡ]\s*$/, "").trim(),
    efecto: tokens.slice(nombre.length).join(" ").trim(),
  };
}

function parseStats(lineasClase) {
  const texto = lineasClase.join("\n");
  const stats = {};
  let m = texto.match(/Salud:\s*(\d+)(?:\s+de\s+base)?\s*\(\+(\d+)\)/i);
  if (m) { stats.ps = +m[1]; stats.psPorPunto = +m[2]; }
  m = texto.match(/Resistencias:\s*(\d+)/i);
  if (m) stats.rs = +m[1];
  m = texto.match(/Aguante:\s*(\d+)(?:\s+de\s+base)?\s*\(\+(\d+)\)/i);
  if (m) { stats.ag = +m[1]; stats.agPorPunto = +m[2]; }
  m = texto.match(/Resonancia:\s*(\d+)/i);
  if (m) stats.rc = +m[1];
  return stats;
}

function parseClase(def, lineas) {
  const desde = def.desde - 1;
  const hasta = Math.min(def.hasta, lineas.length);
  const rango = lineas.slice(desde, hasta);
  let tier = "nativa";
  const habilidades = [];
  const pasivas = [];
  const ids = new Set();
  let actual = null;

  const cerrar = () => {
    if (!actual) return;
    const bloque = parseBloque(actual.lineas);
    const esRasgo = actual.tipo === "RASGO";
    let nombreRaw = actual.nombre;
    let inline = "";
    if (esRasgo) {
      const partido = partirRasgo(nombreRaw);
      nombreRaw = partido.nombre;
      inline = partido.efecto;
    }
    if (!nombreRaw || !/[A-Za-zÁÉÍÓÚÑ]/.test(nombreRaw)) {
      const romano = tier === "t1" ? "I" : tier === "t2" ? "II" : tier === "t3" ? "III" : "nativa";
      nombreRaw = def.nombre + " " + romano + " " + (habilidades.length + 1);
    }
    let id = slug(nombreRaw);
    let n = 2;
    while (ids.has(id)) id = slug(nombreRaw) + "_" + n++;
    ids.add(id);

    const estrella = /★/.test(actual.nombre);
    const nombre = titleCase(nombreRaw);
    const textoCompleto = [bloque.efecto, bloque.detalles, bloque.potenc, bloque.lanzamiento, bloque.dano, inline].join(" ");
    const sim = parseSim(textoCompleto);
    const trigger = parseTrigger(bloque.lanzamiento, bloque.efecto);
    const ee = parseEE(textoCompleto);
    const base = {
      id, nombre, cat: esRasgo ? "nativa" : tier,
      activa: !esRasgo, condiciones: [], estados: [],
      efecto: bloque.efecto || bloque.detalles || inline || "",
      fuente: { archivo: "Classes 0.14.md", lineas: actual.lineasFuente },
    };
    if (estrella) base.estrella = true;
    if (bloque.detalles) base.detalles = bloque.detalles;
    if (bloque.potenc) {
      base.potencia = bloque.potenc;
      base.potencias = parsePotencias(bloque.potenc);
    }

    if (esRasgo) {
      base.pasiva = true;
      base.activa = false;
      base.sim = sim;
      pasivas.push(base);
      actual = null;
      return;
    }

    let dano = parseDano([bloque.efecto, bloque.detalles, bloque.dano].join(" "));
    if (!dano && esAtaqueArma(textoCompleto, nombreRaw)) {
      dano = { tipo: parseTipo(textoCompleto), bas: 30, agr: 45, crit: 60 };
      base.perfilArma = true;
    }
    if (dano) {
      base.tipoDano = dano.tipo;
      base.dano = dano;
    }
    const coste = parseCoste(bloque);
    if (Object.keys(coste).length) base.coste = coste;
    else base.coste = { rc: 1 };
    if (trigger) {
      base.instant = true;
      base.activa = false;
      base.trigger = trigger;
    } else if (/instant[aá]neo/i.test(bloque.lanzamiento + " " + bloque.efecto)) {
      base.instant = true;
    }
    if (ee) {
      base.ee = { id: ee.id, pot: ee.pot };
      base.aplicaEE = ee.id;
      base.estados = [ee.id];
    }
    if (Object.keys(sim).length) base.sim = sim;
    if (!base.dano && !/^nativa$/.test(base.cat)) {
      // Utilidad/buff declarativo: el motor lo conserva vía sim/efecto.
      base.utilidad = true;
    }
    habilidades.push(base);
    actual = null;
  };

  for (let i = 0; i < rango.length; i++) {
    const linea = rango[i];
    const grado = linea.match(/PODERES\s+(?:DE\s+)?(?:CATEGOR[IÍ]A|GRADO)\s+(III|II|I)\b/i);
    if (grado) {
      cerrar();
      tier = grado[1].toUpperCase() === "III" ? "t3" : grado[1].toUpperCase() === "II" ? "t2" : "t1";
      continue;
    }
    if (/PODERES\s+NATIVOS?|—\s*NATIVO\s*—|NATIVO\s*—/i.test(linea)) { cerrar(); tier = "nativa"; continue; }

    const m = linea.match(/^\s*\|?\s*\*{0,2}(HABILIDAD|RASGO|TRANSFORMACI[OÓ]N)\s*:?\s*\*{0,2}\s*(.*?)\s*\|?\s*$/i);
    if (m) {
      cerrar();
      actual = {
        tipo: m[1].toUpperCase(),
        nombre: m[2].replace(/\|.*$/, "").replace(/\*\*/g, "").trim(),
        lineas: [],
        lineasFuente: [def.desde + i],
      };
      continue;
    }
    if (actual) actual.lineas.push(linea);
  }
  cerrar();

  return {
    clase: def.id, nombre: def.nombre,
    fuente: "Classes 0.14.md " + def.desde + "-" + def.hasta,
    statsDoc: parseStats(rango),
    habilidades, pasivas,
  };
}

function literal(obj) {
  return JSON.stringify(obj, null, 2)
    .replace(/"sim": \{\}/g, '"sim": {}')
    .split("\n").map((l) => "      " + l).join("\n");
}

function generar() {
  const md = fs.readFileSync(MD, "utf8").split(/\r?\n/);
  const kits = CLASES.map((def) => parseClase(def, md));

  // Informe de cobertura.
  const informe = kits.map((k) => {
    const ataques = k.habilidades.filter((h) => h.dano).length;
    const util = k.habilidades.length - ataques;
    return `${k.clase.padEnd(11)} hab=${String(k.habilidades.length).padStart(3)} ` +
      `rasgos=${String(k.pasivas.length).padStart(2)} ataques=${String(ataques).padStart(3)} ` +
      `util=${String(util).padStart(3)} stats=${JSON.stringify(k.statsDoc)}`;
  });
  console.log(informe.join("\n"));

  const cuerpo = kits.map((k) => {
    const hab = k.habilidades.map((h) => literal(h)).join(",\n");
    const pas = k.pasivas.map((p) => literal(p)).join(",\n");
    return `  KITS.${k.clase} = {
    clase: ${JSON.stringify(k.clase)},
    nombre: ${JSON.stringify(k.nombre)},
    fuente: ${JSON.stringify(k.fuente)},
    statsDoc: ${JSON.stringify(k.statsDoc)},
    habilidades: [
${hab}
    ],
    pasivas: [
${pas}
    ],
  };`;
  }).join("\n\n");

  const salida = `/* habilidades_9.js — Habilidades 0.14 de las 9 clases del encargo.
 *
 * Generado por gen_habilidades_9.js desde Classes 0.14.md:
 *   cazador 405-514 · destructor 290-404 · guardián 151-289
 *   cronomante 515-661 · futurista 662-775 · chamán 776-901
 *   segador 902-1029 · aberrante 1430-1567 · velocista 1568-1678
 *
 * Contrato con motor.js (dispatch por datos, sin if por clase):
 *  · habilidades: array consumido por habilidadesConocidas/dispararTrigger.
 *  · pasivas: rasgos consumidos por defensaStatPlusDe y la UI.
 *  · cat: nativa | t1 | t2 | t3 (gates de Ánima 4/9).
 *  · coste: { ap, as, alternativa, rc } (rc 0-6; [min,max] en potencias).
 *  · trigger: ${TRIGGERS.join(" | ")}.
 *  · dano: { tipo, bas, agr, crit } o { tipo, plano }.
 *  · ee + aplicaEE: ${EES.map((e) => e[0]).join(", ")}.
 *  · sim: efectos declarativos; el motor modela los que conoce y conserva el
 *    resto vía efecto/potencia como TODO documentado.
 *
 * No muta datos.js ni motor.js: solo parchea las 9 clases de CLASES al cargar.
 */
(function (root) {
  "use strict";

  var TRIGGERS_VALIDOS = ${JSON.stringify(TRIGGERS)};
  var EE_FIRMA = ${JSON.stringify(EES.map((e) => e[0]))};
  // Constraints canónicos de motor.js (documentados, no reescalados aquí).
  var CONSTRAINTS = {
    arma: { bas: 30, agr: 45, crit: 60 },
    blindaje: 10,
    acciones: { ap: 60, as: 20, max: 2 },
    iniciativa: "seises",
  };

  var KITS = {};

${cuerpo}

  // ── Stats canónicos por puntos (docs/08) y parche de CLASES ───────────
  function statsRef(psPt, rsPt, agPt, rcPt) {
    if (typeof statsFromPts === "function") return statsFromPts(psPt, rsPt, agPt, rcPt);
    var ps = Math.floor(50 + 50 * psPt);
    var rs = Math.floor(30 * rsPt);
    var ag = Math.floor(90 + 10 * agPt);
    var rcMax = rcPt <= 2 ? 6 : rcPt <= 4 ? 9 : 12;
    return {
      ps: ps, rs: rs, ag: ag, rcMax: rcMax,
      rcAnima10: rcMax === 6 ? 9 : rcMax === 9 ? 15 : 21,
      rcPasivo: Math.floor(rcPt / 2),
      extraPs: 2 * psPt + 2, extraAg: agPt + 2,
    };
  }

  // Config de Ánima común: mismos gates 4/9 y tracks de RC que Tormenta,
  // partiendo del RC máximo canónico de cada clase (6/9/12).
  function animaDe(rcMax) {
    var baseRc = rcMax >= 12 ? 12 : rcMax >= 9 ? 9 : 6;
    var anima = {
      puntos: 0,
      puntosMax: 9,
      gates: { t2: 4, t3: 9 },
      porPunto: { ps: 8, ag: 5 },
      rc: {
        maxPorAnima: [
          baseRc, baseRc, baseRc,
          Math.max(baseRc, 9), Math.max(baseRc, 9),
          Math.max(baseRc, 12), 12, 12, 12, 12,
        ],
        regenPorAnima: [0, 0, 1, 1, 2, 2, 3, 3, 3, 3],
      },
    };
    if (typeof ANIMA_COSTE_HABILIDAD !== "undefined") anima.costeHabilidad = ANIMA_COSTE_HABILIDAD;
    if (typeof ANIMA_COSTE_ESTRELLA !== "undefined") anima.costeEstrella = ANIMA_COSTE_ESTRELLA;
    return anima;
  }

  function prepararKit(kit, pts) {
    if (!kit) return null;
    kit.pts = Object.assign({}, pts || kit.pts || {});
    kit.statsCanonicos = statsRef(kit.pts.ps, kit.pts.rs, kit.pts.ag, kit.pts.rc);
    if (!kit.statsSheet) kit.statsSheet = Object.assign({}, kit.statsCanonicos);
    kit.base = {
      ps: kit.statsCanonicos.ps,
      rs: kit.statsCanonicos.rs,
      ag: kit.statsCanonicos.ag,
      rc: kit.statsCanonicos.rcMax,
    };
    kit.anima = animaDe(kit.statsCanonicos.rcMax);
    return kit;
  }

  var NOMBRES = {
    CAZADOR: "cazador", DESTRUCTOR: "destructor", GUARDIAN: "guardian",
    CRONOMANTE: "cronomante", FUTURISTA: "futurista", CHAMAN: "chaman",
    SEGADOR: "segador", ABERRANTE: "aberrante", VELOCISTA: "velocista",
  };

  if (typeof CLASES !== "undefined" && Array.isArray(CLASES)) {
    for (var ci = 0; ci < CLASES.length; ci++) {
      var clase = CLASES[ci];
      var kit = KITS[clase.id];
      if (!kit) continue;
      prepararKit(kit, clase.pts);
      // Sin base/anima, esModoAnima() daba false y se desbloqueaban T1/T2/T3
      // por la vía legacy. Con ambos, los gates t2:4 / t3:9 se aplican.
      clase.base = kit.base;
      clase.anima = kit.anima;
      clase.habilidades = kit.habilidades;
      clase.pasivas = kit.pasivas;
      clase.habilidades9 = true;
      clase.habilidadesFull = true;
    }
  }

  // ── Validación de datos ───────────────────────────────────────────────
  function validarHabilidades9() {
    var errores = [];
    var ids = Object.keys(KITS);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var kit = KITS[id];
      if (!kit) { errores.push("falta kit: " + id); continue; }
      if (!kit.base || !kit.anima) prepararKit(kit);
      if (!kit.base) errores.push(id + ": sin base");
      if (!kit.anima || !kit.anima.gates) errores.push(id + ": sin anima/gates");
      else if (kit.anima.gates.t2 !== 4 || kit.anima.gates.t3 !== 9) {
        errores.push(id + ": gates distintos de 4/9");
      }
      if (!kit.habilidades || !kit.habilidades.length) errores.push(id + ": sin habilidades");
      if (!kit.pasivas || !kit.pasivas.length) errores.push(id + ": sin pasivas");
      var todas = (kit.habilidades || []).concat(kit.pasivas || []);
      var vistos = {};
      for (var j = 0; j < todas.length; j++) {
        var h = todas[j];
        if (!h.id) errores.push(id + ": habilidad sin id");
        if (vistos[h.id]) errores.push(id + ": id duplicado " + h.id);
        vistos[h.id] = true;
        if (!h.nombre) errores.push(id + "/" + h.id + ": sin nombre");
        var cat = h.cat || "nativa";
        if (["nativa", "t1", "t2", "t3"].indexOf(cat) < 0) {
          errores.push(id + "/" + h.id + ": cat inválida " + cat);
        }
        var rc = h.coste && h.coste.rc;
        var rcN = Array.isArray(rc) ? rc[0] : rc;
        if (rcN != null && (rcN < 0 || rcN > 6)) {
          errores.push(id + "/" + h.id + ": RC fuera de 0-6");
        }
        if (h.trigger && TRIGGERS_VALIDOS.indexOf(h.trigger) < 0) {
          errores.push(id + "/" + h.id + ": trigger inválido " + h.trigger);
        }
        if (h.aplicaEE && EE_FIRMA.indexOf(h.aplicaEE) < 0) {
          errores.push(id + "/" + h.id + ": EE fuera de firma " + h.aplicaEE);
        }
        if (h.activa && h.dano && h.dano.plano == null && h.dano.bas == null) {
          errores.push(id + "/" + h.id + ": ataque sin perfil");
        }
      }
      var ataques = (kit.habilidades || []).filter(function (h) {
        return h.activa && h.dano && (h.dano.bas != null || h.dano.plano != null);
      });
      if (!ataques.length) errores.push(id + ": sin ataque activo");
    }
    return errores;
  }

  function resumen() {
    var out = {};
    Object.keys(KITS).forEach(function (id) {
      var kit = KITS[id];
      var porTier = { nativa: 0, t1: 0, t2: 0, t3: 0 };
      kit.habilidades.concat(kit.pasivas).forEach(function (h) {
        porTier[h.cat || "nativa"]++;
      });
      out[id] = {
        nombre: kit.nombre,
        fuente: kit.fuente,
        habilidades: kit.habilidades.length,
        pasivas: kit.pasivas.length,
        porTier: porTier,
        statsDoc: kit.statsDoc,
        statsCanonicos: kit.statsCanonicos || null,
      };
    });
    return out;
  }

  // ── Exposición: global (navegador/vm) y CommonJS ──────────────────────
  var EXPORTS = {
    HABILIDADES_9_POR_CLASE: KITS,
    RESUMEN_HABILIDADES_9: resumen,
    validarHabilidades9: validarHabilidades9,
    TRIGGERS_VALIDOS: TRIGGERS_VALIDOS,
    EE_FIRMA: EE_FIRMA,
    CONSTRAINTS: CONSTRAINTS,
  };
  root.HABILIDADES_9_POR_CLASE = KITS;
  root.RESUMEN_HABILIDADES_9 = resumen;
  root.validarHabilidades9 = validarHabilidades9;
  root.TRIGGERS_VALIDOS_9 = TRIGGERS_VALIDOS;
  root.EE_FIRMA_9 = EE_FIRMA;
  root.CONSTRAINTS_9 = CONSTRAINTS;

  Object.keys(NOMBRES).forEach(function (clave) {
    var id = NOMBRES[clave];
    var kit = KITS[id];
    if (!kit) return;
    root["HABILIDADES_" + clave] = kit.habilidades;
    root["PASIVAS_" + clave] = kit.pasivas;
    EXPORTS["HABILIDADES_" + clave] = kit.habilidades;
    EXPORTS["PASIVAS_" + clave] = kit.pasivas;
  });

  if (typeof module !== "undefined" && module.exports) module.exports = EXPORTS;
})(typeof globalThis !== "undefined" ? globalThis : this);
`;
  fs.writeFileSync(OUT, salida, "utf8");
  console.log("\nEscrito " + OUT + " (" + Buffer.byteLength(salida, "utf8") + " bytes)");
}

generar();
