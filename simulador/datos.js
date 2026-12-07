const ATRS = ["FUE", "TEC", "AGI", "CON", "VOL", "MEN", "CAR", "POD"];

const ATRS_NOMBRE = {
  FUE: "Fuerza", TEC: "Técnica", AGI: "Agilidad", CON: "Constitución",
  VOL: "Voluntad", MEN: "Mente", CAR: "Carisma", POD: "Poder",
};

const TIPOS_DANO = {
  cortante:     { nombre: "Cortante",     agPrimero: false, fisico: true,  letal: true  },
  perforante:   { nombre: "Perforante",   agPrimero: false, fisico: true,  letal: true  },
  contundente:  { nombre: "Contundente",  agPrimero: true,  fisico: true,  letal: false },
  fuego:        { nombre: "Fuego",        agPrimero: false, fisico: false, letal: true  },
  hielo:        { nombre: "Hielo",        agPrimero: false, fisico: false, letal: true  },
  electrico:    { nombre: "Eléctrico",    agPrimero: true,  fisico: false, letal: false },
  quimico:      { nombre: "Químico",      agPrimero: false, fisico: false, letal: true  },
  arcano:       { nombre: "Arcano",       agPrimero: false, fisico: false, letal: true  },
  psiquico:     { nombre: "Psíquico",     agPrimero: true,  fisico: false, letal: false },
};

const TIPOS_DANO_LISTA = Object.keys(TIPOS_DANO);

// Kit completo de TORMENTA. Cada entrada declara coste, daño Bas/Agr/Crit,
// estados, condiciones y ★. Los campos "sim" son los que consume el motor;
// "todo" marca lo que el motor 1v1 no puede modelar (posición/vuelo puro).
const HABILIDADES_TORMENTA = [
  // ── Nativa ────────────────────────────────────────────────────────────
  {
    id: "sobrecarga", nombre: "Sobrecarga", cat: "nativa", activa: true,
    coste: { as: 1, rc: [1, 3] },
    efecto: "AS 1-3 RC: recupera 2 recuperaciones de AG +1 por RC extra desde el 2º (máx. 3 RC).",
    sim: { recuperaAGPorRC: { 1: 2, 2: 3, 3: 4 }, maxRC: 3 },
    condiciones: ["Una vez por turno"], estados: [],
  },
  {
    id: "descarga_electrica", nombre: "Descarga Eléctrica", cat: "nativa", activa: false,
    trigger: "esquivar_cac", coste: { rc: 1 },
    tipoDano: "electrico", dano: { tipo: "electrico", plano: 40 }, aturd: 1,
    defensa: "AGI/3",
    efecto: "Tras esquivar un ataque CAC: 1 RC, 40 eléctrico + Aturdimiento 1; el objetivo defiende con AGI/3.",
    condiciones: ["Esquiva CAC exitosa"], estados: ["aturdimiento"],
    sim: { resolucion: "daño directo; Df AGI/3 no modelada" },
  },

  // ── T1 ────────────────────────────────────────────────────────────────
  {
    id: "levitacion", nombre: "Levitación", cat: "t1", activa: true,
    coste: { ap: 1, as: 1, alternativa: true },
    efecto: "Despegar con AP/AS: vuelo persistente; habilita Electromorfismo para reposicionarse.",
    condiciones: [], estados: [], flags: ["vuelo", "electromorfismo"],
    sim: { vuelo: true, electromorfismo: true },
    todo: "Vuelo y reposicionamiento posicional no modelados en el motor 1v1; se guarda el flag.",
  },
  {
    id: "imbuido_electrico", nombre: "Imbuido Eléctrico", cat: "t1", activa: true,
    coste: { rc: 1 },
    efecto: "1 RC: el próximo ataque suma +40 eléctrico y +Aturdimiento 1.",
    condiciones: [], estados: ["aturdimiento"],
    sim: { buff: "imbuidoElectrico", danoExtra: 40, aturdExtra: 1 },
  },
  {
    id: "chispa", nombre: "Chispa", cat: "t1", activa: true,
    coste: { ap: 1, as: 1, alternativa: true, rc: 1 }, rango: 6,
    tipoDano: "electrico", dano: { tipo: "electrico", bas: 40, agr: 15, crit: 20 },
    aturd: 1, aturdExtraSinAturd: 2,
    efecto: "R6: eléctrico 40/15/20 + Aturdimiento 1; +2 Aturdimiento si el objetivo no está aturdido.",
    condiciones: ["Rango 6"], estados: ["aturdimiento"],
  },
  {
    id: "resistencia_electrica", nombre: "Resistencia Eléctrica", cat: "t1", activa: false,
    trigger: "instantaneo", instant: true, coste: { rc: 1 },
    consumeAturd: 3, ventajaDef: 2,
    efecto: "Instantáneo 1 RC: consume 3 cargas de Aturdimiento enemigas y gana 2 ventajas.",
    condiciones: ["Enemigo con ≥3 contadores de Aturdimiento"], estados: [],
    sim: { ventaja: "defensiva", nota: "el kit no especifica ataque/defensa; se asigna defensa" },
  },
  {
    id: "carga_estatica", nombre: "Carga Estática", cat: "t1", activa: false, "★": true,
    efecto: "Pasiva ★: el movimiento cuenta como 1 recuperación de Aguante.",
    condiciones: [], estados: [], sim: { movimientoRecupera: true },
    todo: "Movimiento no modelado en 1v1; flag pasivo sin efecto numérico.",
  },
  {
    id: "canalizacion_magnetica", nombre: "Canalización Magnética", cat: "t1", activa: true, "★": true,
    coste: { rc: [1, 3] }, refuerzoEstadoPorRC: 2,
    efecto: "1-3 RC: 1 RC = 2 Refuerzo Estado (potencia la próxima aplicación de estado).",
    condiciones: [], estados: [],
    sim: { refuerzoEstadoPorRC: 2 },
  },

  // ── T2 ────────────────────────────────────────────────────────────────
  {
    id: "fulguracion", nombre: "Fulguración", cat: "t2", activa: false,
    trigger: "aturdir", instant: true, coste: { rc: 3 },
    ee: { id: "herida", pot: 4 }, danoVerdadero: 60,
    efecto: "Instantáneo 3 RC al aturdir en rango AGL: 4 Vulnerabilidad + 60 daño verdadero.",
    condiciones: ["Aturdir en rango AGL"], estados: ["herida"],
  },
  {
    id: "invocacion_rayo", nombre: "Invocación Rayo", cat: "t2", activa: true,
    coste: { ap: 1, as: 1, alternativa: true, rc: 3 }, rango: 6,
    tipoDano: "electrico", dano: { tipo: "electrico", bas: 60, agr: 30, crit: 20 },
    aturd: 1, escalaRC: { max: 3, agr: 15, crit: 20 },
    efecto: "R6: eléctrico 60/30/20 + Aturdimiento 1; hasta 3 RC extra: +15 Agravado y +20 Crítico por RC.",
    condiciones: ["Rango 6"], estados: ["aturdimiento"],
  },
  {
    id: "electricidad_dirigida", nombre: "Electricidad Dirigida", cat: "t2", activa: true,
    coste: { ap: 1, as: 1, alternativa: true, rc: 3 }, rango: 10, area: true,
    tipoDano: "electrico", dano: { tipo: "electrico", bas: 50, agr: 15, crit: 20 },
    aturd: 2, multVsEE: { ee: ["aturdimiento", "herida"], mult: 1.5 },
    efecto: "Área libre 10: eléctrico 50/15/20 + Aturdimiento 2; contra aturdido/vulnerable +50% daño a vida.",
    condiciones: ["Área libre 10"], estados: ["aturdimiento"],
  },
  {
    id: "canalizacion_electrica", nombre: "Canalización Eléctrica", cat: "t2", activa: false,
    trigger: "impacto_electrico_aturdido",
    rebote: { pct: 0.5, aturd: 2, radio: 3, cadenaSinRepetir: true },
    efecto: "Al impactar eléctrico a un aturdido: rebote de mitad de daño + Aturdimiento 2 a ≤3 casillas, tirada secundaria, cadena sin repetir.",
    condiciones: ["Objetivo aturdido", "Impacto eléctrico"], estados: ["aturdimiento"],
    todo: "El motor 1v1 no tiene objetivo secundario; se cuenta el proc del rebote pero no se aplica a un tercero.",
  },
  {
    id: "hipercarga", nombre: "Hipercarga", cat: "t2", activa: true, "★": true,
    coste: { as: 1, rc: 3 },
    efecto: "AS 3 RC: no consume Aguante hasta el próximo turno y +1 Acción Adicional; si recibe daño antes: AG 0 + Expuesto + Vulnerabilidad 6.",
    condiciones: [], estados: ["herida"],
    sim: { buff: "hipercarga", aguanteGratis: true, accionExtra: true,
           castigo: { ag: 0, expuesto: true, ee: { id: "herida", pot: 6 } } },
  },
  {
    id: "pararrayos", nombre: "Pararrayos", cat: "t2", activa: false, "★": true,
    trigger: "aturdir_paralizar_exponer", instant: true, coste: { rc: 3 },
    tipoDano: "electrico", dano: { tipo: "electrico", bas: 60, agr: 60, crit: 20 }, aturd: 2,
    efecto: "Sin acción/reacción, al aturdir/paralizar/exponer en rango AGL: 3 RC, rayo Df AGI/3 eléctrico 60/60/20 + Aturdimiento 2.",
    condiciones: ["Aturdir, paralizar o exponer en rango AGL"], estados: ["aturdimiento"],
  },

  // ── T3 ────────────────────────────────────────────────────────────────
  {
    id: "forma_tormenta", nombre: "Forma Tormenta", cat: "t3", activa: true,
    coste: { as: 1, rc: 6 },
    efecto: "AS 6 RC hasta fin de turno: armas imbuidas, +20 Básico eléctrico y +2 Aturdimiento; al activar, rayo Df AGI/3 a todos con ≥3 Aturdimiento.",
    condiciones: [], estados: ["aturdimiento"],
    sim: { buff: "formaTormenta", bonoDano: 20, bonoEEPot: 2 },
    activacion: { rayo: { condicion: "≥3 contadores de Aturdimiento", dano: null, aturd: 2,
      todo: "El kit no especifica perfil de daño del rayo de activación; se registra el disparo sin daño." } },
  },
  {
    id: "golpe_sobrecarga", nombre: "Golpe Sobrecarga", cat: "t3", activa: true,
    coste: { ap: 1, as: 1, alternativa: true, rc: 6 }, rango: 6,
    tipoDano: "electrico", dano: { tipo: "electrico", bas: 60, agr: 30, crit: 20 }, aturd: 1,
    cargas: { max: 6, agrPorCarga: 20, aturdPorCarga: 1, basPorCargaSiAturdido: 10, limpiaAturd: true },
    efecto: "R6: eléctrico 60/30/20; contadores Sobrecarga (máx. 6): +20 Agravado y +1 Aturdimiento por carga; contra aturdido +10 Básico por carga y limpia el Aturdimiento.",
    condiciones: ["Rango 6"], estados: ["aturdimiento"],
    sim: { ganaCarga: "1 por habilidad eléctrica usada (supuesto declarado)" },
  },
];

const PASIVAS_TORMENTA = [
  {
    id: "celestial_agilidad", nombre: "Celestial Agilidad", pasiva: true, "★": false,
    efecto: "Proficiencia AGI; +1 AS de movimiento por turno; cada esquiva exitosa otorga +1 casilla por éxito.",
    sim: { proficiencia: "AGI", asMovimiento: 1, casillasPorExitoEsquiva: 1 },
    todo: "Movimiento/posicionamiento no modelado en el motor 1v1; flag pasivo.",
  },
];

// ── Progresión por ÁNIMA de TORMENTA ───────────────────────────────────
// Reglas de diseño (single-class, Ánima 0-9):
//  · La clase empieza en Ánima 0 con solo sus habilidades nativas (gratis).
//  · Cada habilidad comprada cuesta 1 punto; las marcadas ★ cuestan 2.
//  · T2 se desbloquea en Ánima 4 y T3 en Ánima 9.
//  · Ánima 10 es multiclase: fuera de scope (solo se documenta el borde).
const ANIMA_COSTE_HABILIDAD = 1;
const ANIMA_COSTE_ESTRELLA = 2;

function costeAnimaHabilidad(h) {
  return h && h["★"] ? ANIMA_COSTE_ESTRELLA : ANIMA_COSTE_HABILIDAD;
}

function costeBuildAnima(ids) {
  return (ids || []).reduce((total, id) => {
    const h = HABILIDADES_TORMENTA.find(x => x.id === id);
    return total + (h ? costeAnimaHabilidad(h) : 0);
  }, 0);
}

function tablaCosteKitAnima(habilidades, pasivas) {
  const porTier = {};
  let totalComprable = 0;
  for (const h of habilidades) {
    const cat = h.cat || "nativa";
    if (!porTier[cat]) porTier[cat] = { habilidades: 0, estrellas: 0, puntos: 0 };
    porTier[cat].habilidades++;
    if (h["★"]) porTier[cat].estrellas++;
    // Las nativas ya vienen con la clase: no se pagan con Ánima.
    const puntos = cat === "nativa" ? 0 : costeAnimaHabilidad(h);
    porTier[cat].puntos += puntos;
    totalComprable += puntos;
  }
  let puntosPasivas = 0;
  for (const p of pasivas || []) puntosPasivas += costeAnimaHabilidad(p);
  return {
    porTier,
    totalComprable,
    pasivas: { habilidades: (pasivas || []).length, puntos: puntosPasivas },
    totalConPasivas: totalComprable + puntosPasivas,
    // El kit completo exige, además del coste, tener T3 desbloqueado (Ánima 9).
    animaCierreFull: Math.max(totalComprable, 9),
    nota: "Kit completo T1+T2+T3 = 18 pts: no cabe en Ánima 9; cierra en Ánima 18 (fuera del scope single-class).",
  };
}

const TORMENTA_KIT_ANIMA = tablaCosteKitAnima(HABILIDADES_TORMENTA, PASIVAS_TORMENTA);

const TORMENTA_RC_ANIMA = {
  // Corebook 0.14: máximo inicial 6; sube en Ánima 3 y 5 → 6/9/12. La regla
  // del usuario lo resume como 6/9/12 en Ánima 1/3/5 (el 6 ya rige en 0-2).
  maxPorAnima: [6, 6, 6, 9, 9, 12, 12, 12, 12, 12],
  // Pasiva en Ánima 2/4/6: +1/+2/+3 por turno; persiste después.
  regenPorAnima: [0, 0, 1, 1, 2, 2, 3, 3, 3, 3],
  // Corebook: "empiezas con un tercio de tu RC máximo" (redondeo hacia abajo).
  inicialPorAnima: [2, 2, 2, 3, 3, 4, 4, 4, 4, 4],
  // Ánima 10 = multiclase (FUERA de scope). Regla del usuario: +3/+6/+9 al
  // máximo según el track actual → 6→9, 9→15, 12→21. El corebook lo sitúa en
  // Ánima 11; se deja TODO explícito y no se usa en los snapshots 0-9.
  bonoMaxAnima10: { 6: 3, 9: 6, 12: 9 },
};

const TORMENTA_BUILDS_ANIMA = {
  anima0: {
    puntos: 0,
    habilidades: [],
    coste: 0,
    nota: "Solo nativas gratis: Sobrecarga y Descarga Eléctrica.",
  },
  anima1: {
    puntos: 1,
    habilidades: ["chispa"],
    coste: costeBuildAnima(["chispa"]),
    nota: "1 pt: Chispa (T1, 1) — ataque R6 40/15/20 + Aturdimiento 3 si el objetivo no está aturdido.",
  },
  anima2: {
    puntos: 2,
    habilidades: ["chispa", "imbuido_electrico"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico"]),
    nota: "2 pts: + Imbuido Eléctrico (T1, 1) — +40 daño y +1 Aturdimiento al próximo ataque.",
  },
  anima3: {
    puntos: 3,
    habilidades: ["chispa", "imbuido_electrico", "resistencia_electrica"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico", "resistencia_electrica"]),
    nota: "3 pts: la 3ª prioridad (Canalización ★, 2) no cabe junto a Imbuido; el punto va a Resistencia Eléctrica (T1, 1), instantáneo defensivo.",
  },
  anima4: {
    puntos: 4,
    habilidades: ["chispa", "imbuido_electrico", "canalizacion_magnetica"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico", "canalizacion_magnetica"]),
    nota: "4 pts en T1 (1+1+2★). T2 ya está desbloqueado, pero el snapshot se limita a T1.",
  },
  anima5: {
    puntos: 5,
    habilidades: ["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo"]),
    nota: "5 pts: base de 4 + Invocación Rayo (T2, 1), primer ataque T2 60/30/20 + Aturd. 1 con escala RC.",
  },
  anima6: {
    puntos: 6,
    habilidades: ["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo", "electricidad_dirigida"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo", "electricidad_dirigida"]),
    nota: "6 pts: + Electricidad Dirigida (T2, 1) — área y +50% contra aturdido/vulnerable.",
  },
  anima7: {
    puntos: 7,
    habilidades: ["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo", "electricidad_dirigida", "fulguracion"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo", "electricidad_dirigida", "fulguracion"]),
    nota: "7 pts: + Fulguración (T2, 1) — al aturdir, 3 RC: 60 daño verdadero + 4 Vulnerabilidad.",
  },
  anima8: {
    puntos: 8,
    habilidades: ["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo", "electricidad_dirigida", "fulguracion", "resistencia_electrica"],
    coste: costeBuildAnima(["chispa", "imbuido_electrico", "canalizacion_magnetica", "invocacion_rayo", "electricidad_dirigida", "fulguracion", "resistencia_electrica"]),
    nota: "8 pts: T3 (Forma/Golpe) sigue bloqueado en 8; el punto va a Resistencia Eléctrica (T1, 1) porque Canalización Eléctrica no tiene objetivo secundario en 1v1.",
  },
  anima9: {
    puntos: 9,
    habilidades: [
      "chispa", "imbuido_electrico", "canalizacion_magnetica",
      "invocacion_rayo", "electricidad_dirigida", "fulguracion",
      "golpe_sobrecarga", "forma_tormenta",
    ],
    coste: costeBuildAnima([
      "chispa", "imbuido_electrico", "canalizacion_magnetica",
      "invocacion_rayo", "electricidad_dirigida", "fulguracion",
      "golpe_sobrecarga", "forma_tormenta",
    ]),
    nota: "Máximo comprable con 9 pts (1★ T1 + 5 de 1 pt + 2 T3); el kit completo (18) no cabe.",
  },
};

const TORMENTA_ANIMA = {
  puntos: 0,        // puntos de partida (single-class 0-9)
  puntosMax: 9,     // Ánima 10 = multiclase, fuera de scope
  costeHabilidad: ANIMA_COSTE_HABILIDAD,
  costeEstrella: ANIMA_COSTE_ESTRELLA,
  gates: { t2: 4, t3: 9 },
  porPunto: { ps: 8, ag: 5 },
  rc: TORMENTA_RC_ANIMA,
  costeKit: TORMENTA_KIT_ANIMA,
  builds: TORMENTA_BUILDS_ANIMA,
};

const CLASES = [
  { id: "titan",       nombre: "Titán",       arquetipo: "Vanguardia",   pts: { ps: 4, rs: 4, ag: 3, rc: 1 }, celestial: "FUE", firma: "Aturdimiento", dificultad: "⭐" },
  { id: "destructor",  nombre: "Destructor",  arquetipo: "Vanguardia",   pts: { ps: 4, rs: 6, ag: 1, rc: 1 }, celestial: "FUE", firma: "Herida",       dificultad: "⭐" },
  { id: "custodio",    nombre: "Custodio",    arquetipo: "Vanguardia",   pts: { ps: 2, rs: 2, ag: 6, rc: 2 }, celestial: "MEN", firma: "Cansancio",    dificultad: "⭐⭐" },
  { id: "guardian",    nombre: "Guardián",    arquetipo: "Vanguardia",   pts: { ps: 3, rs: 3, ag: 3, rc: 3 }, celestial: "VOL", firma: "Debilidad",    dificultad: "⭐⭐" },
  { id: "aberrante",   nombre: "Aberrante",   arquetipo: "Vanguardia",   pts: { ps: 6, rs: 3, ag: 1, rc: 2 }, celestial: "CON", firma: "Fractura",     dificultad: "⭐⭐" },
  { id: "fenix",       nombre: "Fénix",       arquetipo: "Vanguardia",   pts: { ps: 4, rs: 3, ag: 1, rc: 4 }, celestial: "CON", firma: "Rabia",        dificultad: "⭐⭐" },
  { id: "arquitecto",  nombre: "Arquitecto",  arquetipo: "Especialista", pts: { ps: 3, rs: 4, ag: 2, rc: 3 }, celestial: "MEN", firma: "Cansancio",    dificultad: "⭐⭐" },
  { id: "segador",     nombre: "Segador",     arquetipo: "Especialista", pts: { ps: 2, rs: 1, ag: 3, rc: 6 }, celestial: "AGI", firma: "Terror",       dificultad: "⭐⭐" },
  { id: "cazador",     nombre: "Cazador",     arquetipo: "Duelista",     pts: { ps: 3, rs: 3, ag: 5, rc: 1 }, celestial: "MEN", firma: "Marca",        dificultad: "⭐" },
  { id: "nocturno",    nombre: "Nocturno",    arquetipo: "Duelista",     pts: { ps: 3, rs: 3, ag: 2, rc: 4 }, celestial: "AGI", firma: "Terror",       dificultad: "⭐" },
  { id: "velocista",   nombre: "Velocista",   arquetipo: "Duelista",     pts: { ps: 3, rs: 2, ag: 6, rc: 1 }, celestial: "AGI", firma: "Combos",       dificultad: "⭐⭐" },
  { id: "tejedor",     nombre: "Tejedor",     arquetipo: "Duelista",     pts: { ps: 2, rs: 3, ag: 5, rc: 2 }, celestial: "FUE", firma: "Parálisis",    dificultad: "⭐" },
  { id: "lobo",        nombre: "Lobo",        arquetipo: "Duelista",     pts: { ps: 5, rs: 1, ag: 3, rc: 3 }, celestial: "CON", firma: "Herida",       dificultad: "⭐⭐" },
  { id: "futurista",   nombre: "Futurista",   arquetipo: "Duelista",     pts: { ps: 2, rs: 5, ag: 3, rc: 2 }, celestial: "MEN", firma: "Fractura",     dificultad: "⭐⭐⭐" },
  { id: "multiple",    nombre: "Múltiple",    arquetipo: "Duelista",     pts: { ps: 3, rs: 4, ag: 4, rc: 1 }, celestial: "VOL", firma: "Clones",       dificultad: "⭐⭐⭐" },
  { id: "forja",       nombre: "Forja",       arquetipo: "Vanguardia",   pts: { ps: 3, rs: 1, ag: 3, rc: 5 }, celestial: "MEN", firma: "Armas Mod.",   dificultad: "⭐⭐⭐" },
  { id: "psionico",    nombre: "Psiónico",    arquetipo: "Especialista", pts: { ps: 1, rs: 2, ag: 3, rc: 6 }, celestial: "MEN", firma: "Rabia",        dificultad: "⭐⭐" },
  { id: "chaman",      nombre: "Chamán",      arquetipo: "Especialista", pts: { ps: 3, rs: 2, ag: 4, rc: 3 }, celestial: "CAR", firma: "Invocación",   dificultad: "⭐⭐" },
  { id: "cronomante",  nombre: "Cronomante",  arquetipo: "Especialista", pts: { ps: 1, rs: 1, ag: 5, rc: 5 }, celestial: "VOL", firma: "Parálisis",    dificultad: "⭐⭐" },
  { id: "cosmico",     nombre: "Cósmico",     arquetipo: "Especialista", pts: { ps: 2, rs: 3, ag: 2, rc: 5 }, celestial: "VOL", firma: "Debilidad",    dificultad: "⭐⭐" },
  { id: "ilusionista", nombre: "Ilusionista", arquetipo: "Especialista", pts: { ps: 2, rs: 3, ag: 4, rc: 3 }, celestial: "CAR", firma: "Marca",        dificultad: "⭐⭐" },
  {
    id: "tormenta", nombre: "Tormenta", arquetipo: "Duelista",
    pts: { ps: 2, rs: 6, ag: 6, rc: 4 }, celestial: "AGI", firma: "Aturdimiento", dificultad: "⭐⭐",
    // OVERRIDE_BALANCE (Tormenta): stat block explícito del kit que prevalece
    // sobre el sistema canónico de puntos (docs/08_Sistema_Puntos_Canonico.md).
    // Canónico con pts 2/6/6/4: PS 50+50·2 = 150; RS 30·6 = 180;
    // AG 90+10·6 = 150; RC-Máx (pt 4) = 9; RC-Pasivo = floor(4/2) = 2;
    // RC inicial canónico = floor(9/3) = 3.
    // Observado en el kit: 200 / 60 / 120 / 12 (delta +50 / −120 / −30 / +3);
    // RC inicial observado = floor(12/3) = 4.
    // La suma de puntos no está acotada a 12: 2+6+6+4 = 18 (la ficha previa
    // 2/6/6/2 ya sumaba 16). La discrepancia es intencional y aceptada para
    // balance/playtest; no se "corrige" aplicando las fórmulas canónicas.
    base: { ps: 200, rs: 60, ag: 120, rc: 12 },
    // Progresión nueva por Ánima (single-class 0-9). `porNivel` queda como
    // fallback legacy para cuando `anima` no está definida.
    anima: TORMENTA_ANIMA,
    porNivel: { ps: 8, ag: 5, rc: 2 },
    // Perfil nativo por tipo. Suma 80; el stat block declara "Resistencias 60".
    // El simulador prioriza el perfil nativo exacto (40 eléctrico) y anota el conflicto.
    resistencias: { cortante: 10, perforante: 10, contundente: 10, fuego: 0, hielo: 0, electrico: 40, quimico: 0, arcano: 0, psiquico: 10 },
    supuesto: "Resistencias 60 declaradas frente a un perfil nativo que suma 80: se usa el perfil por tipo tal cual.",
    // La firma Aturdimiento es el eje del kit: sus dosis 1-3 no deben ser
    // anuladas por la inmunidad por atributo del motor genérico.
    ignoraInmunidadAturd: true,
    rasgos: ["Celestial Agilidad", "Aguante 120 (+5/nivel)", "Resonancia 12+2/nivel"],
    habilidades: HABILIDADES_TORMENTA,
    pasivas: PASIVAS_TORMENTA,
  },
];

const ARMAS = [
  { id: "desarmado",   nombre: "Desarmado",        unidades: [1, 1, 1], cac: true,  rango: 0,   tipo: "contundente", peso: 0, rasgos: ["FUE×2/×5/×2", "Celestial duplica"] },
  { id: "cuchillo",    nombre: "Cuchillo",         unidades: [1, 1, 3], cac: true,  rango: 0,   tipo: "cortante",    peso: 1, rasgos: ["Arma Corta"] },
  { id: "pistola",     nombre: "Pistola",          unidades: [1, 2, 2], cac: false, rango: 1,   tipo: "perforante",  peso: 1, rasgos: ["Repetición"] },
  { id: "martillo",    nombre: "Martillo de Mano", unidades: [2, 3, 1], cac: true,  rango: 0,   tipo: "contundente", peso: 2, rasgos: ["Arma de Mano"] },
  { id: "arco",        nombre: "Arco",             unidades: [1, 1, 4], cac: false, rango: 1,   tipo: "perforante",  peso: 2, rasgos: ["Alcance Manual"] },
  { id: "espada",      nombre: "Espada Corta",     unidades: [3, 2, 1], cac: true,  rango: 0,   tipo: "cortante",    peso: 2, rasgos: ["Arma de Mano"] },
  { id: "asalto",      nombre: "Rifle de Asalto",  unidades: [4, 2, 1], cac: false, rango: 1,   tipo: "perforante",  peso: 3, rasgos: ["Repetición"] },
  { id: "lanza",       nombre: "Lanza Gruesa",     unidades: [4, 2, 1], cac: true,  rango: 0,   tipo: "cortante",    peso: 4, rasgos: ["Arma Larga"] },
  { id: "hacha_doble", nombre: "Hacha Doble",      unidades: [1, 6, 1], cac: true,  rango: 0,   tipo: "cortante",    peso: 4, rasgos: ["Arma de Mano"] },
  { id: "escopeta",    nombre: "Escopeta",         unidades: [4, 2, 1], cac: false, rango: 0.5, tipo: "perforante",  peso: 2, rasgos: ["Dispersión"] },
  { id: "v120",        nombre: "Rifle V-120",      unidades: [1, 1, 6], cac: false, rango: 2,   tipo: "perforante",  peso: 6, rasgos: ["Precisión"] },
  { id: "lanzacohetes",nombre: "Lanzacohetes",     unidades: [3, 6, 1], cac: false, rango: 1,   tipo: "perforante",  peso: 6, rasgos: ["Detonación"] },
];

const ESCUDOS = [
  { id: "sin_escudo",   nombre: "Sin escudo",   peso: 0, blindaje: 0,  bloqueaProyectiles: false, bloqueaAreas: false },
  { id: "esc_ligero",   nombre: "Escudo ligero", peso: 1, blindaje: 5,  bloqueaProyectiles: true,  bloqueaAreas: false },
  { id: "esc_medio",    nombre: "Escudo medio",  peso: 3, blindaje: 15, bloqueaProyectiles: true,  bloqueaAreas: true },
  { id: "esc_grande",   nombre: "Escudo grande", peso: 5, blindaje: 25, bloqueaProyectiles: true,  bloqueaAreas: true },
  { id: "esc_torre",    nombre: "Escudo torre",  peso: 6, blindaje: 30, bloqueaProyectiles: true,  bloqueaAreas: true },
];

const ARMADURAS = [
  { id: "sin_armadura", nombre: "Sin armadura", blindaje: { cortante: 0, perforante: 0, contundente: 0, fuego: 0, hielo: 0, electrico: 0, quimico: 0, arcano: 0, psiquico: 0 }, peso: 0 },
  { id: "traje_tactico", nombre: "Traje Táctico", blindaje: { cortante: 20, perforante: 20, contundente: 20 }, peso: 3 },
  { id: "blindaje_10", nombre: "Blindaje (+10 físicos)", blindaje: { cortante: 10, perforante: 10, contundente: 10 }, peso: 0 },
  { id: "durabilidad_10", nombre: "Durabilidad (+10 elementales)", blindaje: { fuego: 10, hielo: 10, electrico: 10 }, peso: 0 },
  { id: "adaptabilidad_10", nombre: "Adaptabilidad (+10 especiales)", blindaje: { quimico: 10, arcano: 10, psiquico: 10 }, peso: 0 },
];

const EES = [
  { id: "herida",       nombre: "Vulnerabilidad (Herida)", attr: "CON", efecto: "Recibe +20 daño de todos los ataques." },
  { id: "paralisis",    nombre: "Parálisis",    attr: "CON", efecto: "No puede usar AGI (no esquiva); inmovilizado." },
  { id: "cansancio",    nombre: "Cansancio",    attr: "CON", efecto: "No recupera AG en su turno." },
  { id: "marca",        nombre: "Marca",        attr: "CON", efecto: "+1 éxito requerido para Agravado y Crítico." },
  { id: "fractura",     nombre: "Fractura",     attr: "CON", efecto: "Todas sus Resistencias quedan a 0." },
  { id: "aturdimiento", nombre: "Aturdimiento", attr: "MEN", efecto: "Sin reacciones (no defiende ni contraataca)." },
  { id: "terror",       nombre: "Terror",       attr: "VOL", efecto: "+1 éxito requerido en todas sus tiradas (éxito: 5-6)." },
  { id: "debilidad",    nombre: "Debilidad",    attr: "VOL", efecto: "Todo el daño que inflige se reduce a la mitad." },
  { id: "rabia",        nombre: "Rabia",        attr: "VOL", efecto: "Solo puede atacar o moverse para atacar." },
  // Alias de habilidades_9: comparten contador/efecto con su EES canónica.
  { id: "vulnerabilidad", nombre: "Vulnerabilidad", attr: "CON", aliasDe: "herida", efecto: "Recibe +20 daño de todos los ataques." },
  { id: "invocacion",     nombre: "Invocación",     attr: "CON", aliasDe: "marca",  efecto: "El familiar/constructo comparte la Marca del invocador." },
];

const PODERES = [
  { id: "p_golpe",     nombre: "Golpe Resonante",      tier: 0, rc: 0, tipo: "ataque",   danoFlat: 10,  desc: "+10 daño a un ataque." },
  { id: "p_imbuido",   nombre: "Imbuido Elemental",    tier: 1, rc: 1, tipo: "ataque",   danoFlat: 30,  desc: "+30 daño elemental." },
  { id: "p_pulso",     nombre: "Pulso Vital",          tier: 1, rc: 1, tipo: "utilidad", curaPS: 40,    desc: "Cura 40 PS." },
  { id: "p_paso",      nombre: "Paso Veloz",           tier: 1, rc: 1, tipo: "utilidad", recupsAG: 1,   desc: "+1 recuperación de AG." },
  { id: "p_marca",     nombre: "Marca Menor",          tier: 1, rc: 1, tipo: "ataque",   ee: { pot: 1 }, desc: "Ataque aplica 1 punto de EE de clase." },
  { id: "p_demoledor", nombre: "Golpe Demoledor",      tier: 2, rc: 3, tipo: "ataque",   danoFlat: 60,  danoMult: 1, desc: "+60 daño y aturde." },
  { id: "p_granada",   nombre: "Granada Marcial",      tier: 2, rc: 3, tipo: "ataque",   danoFlat: 40,  ee: { pot: 2 }, desc: "+40 daño, +2 puntos EE." },
  { id: "p_aliento",   nombre: "Segundo Aliento",      tier: 2, rc: 3, tipo: "utilidad", recupsAG: 3,   desc: "+3 recuperaciones de AG." },
  { id: "p_guardia",   nombre: "Guardia Espiritual",   tier: 2, rc: 3, tipo: "utilidad", ventajaDef: 2, desc: "+2 ventaja defensiva durante 1 ciclo." },
  { id: "p_cataclismo",nombre: "Cataclismo",           tier: 3, rc: 6, tipo: "ataque",   danoMult: 2,   ee: { pot: 3 }, desc: "Daño ×2 + 3 puntos EE." },
  { id: "p_resurgir",  nombre: "Resurgir",             tier: 3, rc: 6, tipo: "utilidad", curaPS: 9999, pctPS: 50, desc: "Cura 50% de PS máx." },
  { id: "p_tiempo",    nombre: "Tiempo Prestado",      tier: 3, rc: 6, tipo: "utilidad", accionExtra: true, desc: "Acción principal adicional este turno." },
];

const ANIMA_ECS = [0, 0, 1, 3, 5, 8, 11, 15, 19, 24, 30];
const ANIMA_ECS_MAX = 33;

// Calibración de daño MEDIO v3 (no sobrescribe `dano`, que sigue siendo el MÁX).
// Regenerar con: node calibracion-dano.js
// `danoMedio` = daño NETO de UN IMPACTO: MEDIO bruto (85% frontal / 15% espalda,
// TEC real del AZ, defensa Tormenta AGL 3+) menos RES efectiva por tipo
// (ceil(RS_pool/9)) y blindaje_tipo. `danoMedioPS` = 2/3 del neto (vida) y el
// 1/3 restante va a AG. El promedio por ataque (P(BAS)·MEDIO) se reporta como
// `danoEsperado` en la calibración. Expuesto queda fuera de la media.
const DANO_MEDIO_MODELO = {
  flag: "danoMedio-v3",
  formula: "MEDIO/hit = 0.85·MEDIO_frontal + 0.15·MEDIO_espalda; MEDIO_frontal = vBas + vAgr·P(AGR|BAS) + vCrit·P(CRIT|BAS); espalda umbrales 1/2/1 (P(CRIT|BAS)=100%); neto = max(0, MEDIO − ceil(RS/9) − blindaje_tipo); PS = 2·neto/3, AG = neto/3; E/ataque = P(BAS)·MEDIO_neto",
  oposicion: "TEC atacante = AGI defensora; atacante 4-6; defensor Tormenta Celestial AGL esquivando 3-6 (statPlus); defensaParcialResta; empate→seises→choqueFUE",
  defensaExtra: 1,
  defensaStatPlus: true,
  espaldaP: 0.15,
  resPoolPorTipo: 9,
  routing: "PS = 2·neto/3; AG = neto − PS (1/3)",
  nota: "TEC por AZ (no fijo): AZ1 TEC3, AZ3 TEC4, AZ4 TEC4, AZ5 TEC5, AZ7+ TEC6/7. La defensa Tormenta AGL esquiva con 3+ (statPlus); el atacante AZ sigue a 4+. RES efectiva = ceil(RS_pool/9) por tipo: Tormenta RS 60 → 7; blindaje_tipo contundente 20 (traje táctico) → −27. Descarga Eléctrica y Resistencia Eléctrica se reportan aparte (dependen del track de RC 0/1/2/3 de la Tormenta). Expuesto se reporta aparte y no entra en la media.",
};

const AMENAZAS = [
  { az: 0.25, ps: 20,  ag: 20,  rs: 40,  tec: 1, dano: 50,  danoMedio: 0,   danoMedioPS: 0,   rcTurno: 0 },
  { az: 0.50, ps: 60,  ag: 40,  rs: 83,  tec: 2, dano: 70,  danoMedio: 5,   danoMedioPS: 3,   rcTurno: 0 },
  { az: 0.75, ps: 167, ag: 96,  rs: 125, tec: 2, dano: 90,  danoMedio: 14,  danoMedioPS: 9,   rcTurno: 0 },
  { az: 1,    ps: 223, ag: 128, rs: 166, tec: 3, dano: 100, danoMedio: 21,  danoMedioPS: 14,  rcTurno: 1 },
  { az: 2,    ps: 253, ag: 139, rs: 181, tec: 3, dano: 120, danoMedio: 31,  danoMedioPS: 21,  rcTurno: 1 },
  { az: 3,    ps: 294, ag: 149, rs: 196, tec: 4, dano: 140, danoMedio: 47,  danoMedioPS: 31,  rcTurno: 1 },
  { az: 4,    ps: 335, ag: 165, rs: 211, tec: 4, dano: 160, danoMedio: 58,  danoMedioPS: 39,  rcTurno: 2 },
  { az: 5,    ps: 383, ag: 181, rs: 226, tec: 5, dano: 180, danoMedio: 79,  danoMedioPS: 53,  rcTurno: 2 },
  { az: 6,    ps: 431, ag: 202, rs: 241, tec: 5, dano: 200, danoMedio: 90,  danoMedioPS: 60,  rcTurno: 2 },
  { az: 7,    ps: 488, ag: 224, rs: 256, tec: 6, dano: 220, danoMedio: 111, danoMedioPS: 74,  rcTurno: 3 },
  { az: 8,    ps: 544, ag: 250, rs: 271, tec: 6, dano: 240, danoMedio: 124, danoMedioPS: 83,  rcTurno: 3 },
  { az: 9,    ps: 608, ag: 282, rs: 286, tec: 6, dano: 260, danoMedio: 137, danoMedioPS: 91,  rcTurno: 3 },
  { az: 10,   ps: 680, ag: 298, rs: 301, tec: 6, dano: 280, danoMedio: 148, danoMedioPS: 99,  rcTurno: 4 },
  { az: 11,   ps: 730, ag: 311, rs: 326, tec: 7, dano: 300, danoMedio: 167, danoMedioPS: 111, rcTurno: 4 },
  { az: 12,   ps: 780, ag: 325, rs: 351, tec: 7, dano: 320, danoMedio: 180, danoMedioPS: 120, rcTurno: 4 },
  { az: 13,   ps: 830, ag: 338, rs: 376, tec: 7, dano: 340, danoMedio: 193, danoMedioPS: 129, rcTurno: 5 },
];

const REGLAS_DEF = {
  umbralExito: 4,
  exitosBasico: 1,
  exitosAgravado: 2,
  exitosCritico: 4,
  exitosAgravadoEspalda: 2,
  exitosCriticoEspalda: 1,
  permiteStatPlus: false,
  defensaStatPlusTormentaAGL: true,
  ventajaRerolls: 1,
  desventajaRerolls: 1,
  valBasico: 10,
  valAgravado: 15,
  valCritico: 20,
  distanciaTilesPorExito: 6,
  cargadoCosteAG: 20,
  cargadoAseguraAgravado: true,
  atrasAutoCritico: true,
  expuestoAutoCritico: true,
  expuestoRecuperaAlGolpear: true,
  expuestoNoDefiende: true,
  celestialDesarmado: true,
  recuperacionPct: 10,
  recuperacionPisoAG: 0,
  recuperacionPisoUnidades: 1,
  agPorDefensa: 20,
  defensaGratisEnTurnoPropio: false,
  defensaParcialResta: true,
  desvioAGPorHito: 20,
  resistirAnulaTodo: true,
  empatePorSeises: true,
  empateChoqueFUE: true,
  permitirContraataque: true,
  costeContraataque: 40,
  escudoBloqueaProyectilesPeso: 1,
  escudoBloqueaAreasPeso: 3,
  marcaExtraExitos: 1,
  terrorUmbralMas: 1,
  costeAPextra: 60,
  costeASextra: 20,
  costeSprint: 40,
  apPorTurno: 1,
  asPorTurno: 1,
  puntosInmutables: 12,
  puntosAtributo: 27,
  atributoMin: 1,
  capAtributoPorNivel: 4,
  rcModo: "propuesta",
  rcMaxBase: 6,
  rcMaxPorPt: 1,
  rcRentaBase: 1,
  rcRentaPorEscalon: true,
  // ── RC POR DAÑO ───────────────────────────────────────────────────────
  // El Corebook 0.14 declara el método de arquetipo
  // "Método para recuperar Resonancia: dañar enemigos aporta 1 RC"
  // (Core book SOTS 0.14, ≈línea 2907). Modelo del simulador: 1 RC por
  // instancia de daño con daño neto a PS > 0 (no por puntos), con tope
  // `rcMax` (sin cap extra por defecto). El daño verdadero (`directoPS`,
  // p. ej. Fulguración) NO genera RC para no duplicar la economía de
  // reacciones.
  // `rcPorDanoModo: "por_instancia"` activa este modelo; cualquier otro
  // valor conserva el camino legacy por puntos (`rcPorDano` daño → 1 RC).
  rcPorDano: 1,
  rcPorDanoModo: "por_instancia",
  rcPorDanoCapExtra: null,
  rcPorDanoActivo: true,
  rcCostes: { "0": 0, "1": 1, "2": 3, "3": 6 },
  catalizacion: false,
  catalizacionPorTurno: 1,
  catalizacionTope: 3,
  rcInicialPoder: false,
  sostenidosReservanMax: true,
  esMaxFijo6: false,
  regenTabla: [0, 0, 1, 1, 2, 2],
  racimoArquetipo: true,
  vanguardiaRCAlSerGolpeado: 1,
  duelistaRCAlGolpear: 1,
  especialistaRCPasivo: 1,
  eeUmbral: 9,
  eePorGolpe: 1,
  eePorTier: { basico: 1, agravado: 2, critico: 3 },
  eeInmunidadPorAtributo: true,
  eePotenciaDefecto: 3,
  eeDuracionCiclos: 1,
  eeDecaePorTurno: true,
  eeRearplicaExtiende: 1,
  umbralVidaPorCON: 20,
  umbralVidaPorPoder: 10,
  moribundoRecupPct: 10,
  umbralKOMult: 1,
  umbralMuerteMult: 2,
  danoSplitBas: 2,
  danoSplitAgr: 3,
  danoSplitCrit: 4,
  blindajeAZBase: 40,
  blindajeAZMax: 85,
  blindajeAZTope: 180,
  benchmarkVictoria: 65,
  ventajaIniciativa: true,
  maxCiclosAuto: 40,
};

const CONFIG_DEF = { semilla: 20260930, nSims: 500 };
