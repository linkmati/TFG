// Calibración de daño MEDIO NETO de AMENAZAS (no sobrescribe `dano`, que sigue
// siendo el MÁX). Regenerar los campos `danoMedio`/`danoMedioPS` de datos.js
// con: node calibracion-dano.js
//
// Fórmula v3 (frontal + mezcla de espalda + defensas + reacciones):
//   MEDIO_frontal = vBas + vAgr·P(AGR|BAS) + vCrit·P(CRIT|BAS)
//   MEDIO_espalda = vBas + vAgr·P(AGR|BAS,espalda) + vCrit  (umbrales 1/2/1:
//                   P(CRIT|BAS)=100% en espalda)
//   MEDIO_bruto   = 0.85·MEDIO_frontal + 0.15·MEDIO_espalda
//   neto          = max(0, MEDIO_bruto − ceil(RS_pool/9) − blindaje_tipo)
//   PS = 2·neto/3 · AG = neto/3   (routing v3)
//   P(miss) = 1 − P(BAS); E[daño/ataque] = P(BAS)·neto
//
// Oposición exacta d6: atacante AZ con éxito 4-6; defensa Tormenta Celestial
// AGL esquivando con éxito 3-6 (statPlus) y +1 éxito defensivo efectivo por AS
// de movimiento/casilla de esquiva; defensaParcialResta; empate→seises→choqueFUE.
// Cada AZ usa su TEC real. Expuesto se reporta aparte y no entra en la media.
const fs = require("fs");
const vm = require("vm");
const base = __dirname + "/";
for (const f of ["datos.js", "motor.js"]) {
  vm.runInThisContext(fs.readFileSync(base + f, "utf8"), { filename: f });
}

const clonar = o => JSON.parse(JSON.stringify(o));
const reglas = clonar(REGLAS_DEF);
const pad = (v, n) => String(v).padEnd(n);
const padI = (v, n) => String(v).padStart(n);
const pct = v => (v * 100).toFixed(1) + "%";
const num = (v, d) => v.toFixed(d == null ? 1 : d);

// Defensor de referencia de la calibración: Tormenta con traje táctico.
const claseTormenta = CLASES.find(c => c.id === "tormenta");
const rsTormenta = claseTormenta.base.rs;                       // pool 60
const resTormenta = Math.ceil(rsTormenta / TIPOS_DANO_LISTA.length); // ceil(60/9)=7
const armaduraTormenta = ARMADURAS.find(a => a.id === "traje_tactico");
const blindajeTormenta = armaduraTormenta.blindaje.contundente || 0; // 20
const OPCIONES_BASE = {
  defExtra: 1,
  defStatPlus: true,
  rsDefensor: rsTormenta,
  blindajeTipo: blindajeTormenta,
  tipo: "contundente",
};
let fallos = 0;
function check(nombre, cond, extra) {
  if (!cond) { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}

console.log("── Supuestos de calibración v3 ──");
console.log("· Pool opuesto d6; atacante AZ con éxito 4-6 (misma mecánica que tirar()).");
console.log("· Defensor Tormenta Celestial AGL esquivando con éxito 3-6 (statPlus); el atacante AZ sigue a 4+.");
console.log("· AGI defensora = TEC atacante (pool igualado), +1 éxito defensivo efectivo por AS de movimiento/casilla de esquiva.");
console.log("· Defensa esquivar AGL con defensaParcialResta; empate en éxitos → seises → choque de FUE (anula el ataque).");
console.log("· BAS/AGR/CRIT se ponderan condicionados al impacto. P(miss) = 1−P(BAS).");
console.log("· Cada AZ usa su TEC real de AMENAZAS (AZ1 TEC3, AZ3 TEC4, AZ5 TEC5, AZ7+ TEC6/7).");
console.log("· Espalda: P(espalda)=0.15; umbrales 1/2/1 y P(CRIT|BAS)=100% en el caso espalda.");
console.log("· RES efectiva por tipo = ceil(RS_pool/9): Tormenta RS " + rsTormenta + " → " + resTormenta + "; blindaje contundente " + blindajeTormenta + " → neto = bruto − " + (resTormenta + blindajeTormenta) + ".");
console.log("· Routing v3: PS = 2/3 del neto, AG = 1/3 del neto.");
console.log("· Reacciones (aparte, no entran en danoMedio): Descarga Eléctrica tras esquivar CAC = P(esquive)·P(RC≥1)·(40 + Aturd. 1 ≈ 10 daño equivalente).");
console.log("· Resistencia Eléctrica = +2 ventajas defensivas (≈2 rerolls) con 1 RC y ≥3 cargas de Aturdimiento; P(cargas)=0.5.");
console.log("· P(RC≥1) por track de regeneración 0/1/2/3 = 0.25/0.60/0.80/0.90 (0 = solo RC inicial).");
console.log("· Expuesto se reporta aparte y NO entra en la media base.");

// ── 1. Probabilidades base por pool (frontal, defensa AGL 3+) ─────────
console.log("\n── P(BAS/AGR/CRIT) por pool · esquivar Tormenta AGL 3+ ──");
console.log(pad("TEC", 4) + pad("P(BAS)", 9) + pad("P(miss)", 9) + pad("P(AGR)", 9)
  + pad("P(CRIT)", 9) + pad("P(AGR|BAS)", 12) + pad("P(CRIT|BAS)", 13) + pad("P(defensa)", 12) + "umbrales");
const pools = [1, 2, 3, 4, 5, 6, 7];
const probsPorPool = {};
for (const pool of pools) {
  const p = probUmbrales(pool, OPCIONES_BASE);
  probsPorPool[pool] = p;
  check("pool " + pool + ": P(suma) ≈ 1", Math.abs(p.p.impacto + p.p.defensa - 1) < 1e-9, p.p.impacto + p.p.defensa);
  check("pool " + pool + ": P(miss) = 1−P(BAS)", Math.abs(p.p.miss - (1 - p.p.bas)) < 1e-12, p.p.miss);
  console.log(
    pad(pool, 4)
    + pad(pct(p.p.bas), 9)
    + pad(pct(p.p.miss), 9)
    + pad(pct(p.p.agr), 9)
    + pad(pct(p.p.crit), 9)
    + pad(pct(p.p.agrCond), 12)
    + pad(pct(p.p.critCond), 13)
    + pad(pct(p.p.defensa), 12)
    + p.umbrales.bas + "/" + p.umbrales.agr + "/" + p.umbrales.crit
  );
}

// ── 2. Posicionamiento y estados (casos aparte) ───────────────────────
console.log("\n── Casos de posicionamiento/estado · TEC=5 (igualado, defensa AGL 3+) ──");
console.log(pad("Caso", 26) + pad("P(BAS)", 9) + pad("P(miss)", 9) + pad("P(AGR|BAS)", 12) + pad("P(CRIT|BAS)", 13) + "umbrales");
const casos = [
  ["frontal", {}],
  ["espalda (2/1, desventaja)", { espalda: true }],
  ["marca (+1 Agr/Crit)", { marca: true }],
  ["espalda + marca", { espalda: true, marca: true }],
  ["cargado (Agr auto)", { cargado: true }],
  ["expuesto (auto-crit ≥1)", { expuesto: true }],
  ["expuesto + espalda + marca", { expuesto: true, espalda: true, marca: true }],
];
for (const [nombre, opts] of casos) {
  const p = probUmbrales(5, Object.assign({}, OPCIONES_BASE, opts));
  console.log(
    pad(nombre, 26)
    + pad(pct(p.p.bas), 9)
    + pad(pct(p.p.miss), 9)
    + pad(pct(p.p.agrCond), 12)
    + pad(pct(p.p.critCond), 13)
    + p.umbrales.bas + "/" + p.umbrales.agr + "/" + p.umbrales.crit
  );
}

// ── 2b. Verificación Monte Carlo (200k, semilla fija) ─────────────────
// Comprueba que la enumeración exacta coincide con tirar()/resolverAtaque.
function mcProb(pool, opts, n, seed) {
  semilla(seed);
  let impacto = 0, agr = 0, crit = 0, defiendeN = 0;
  for (let i = 0; i < n; i++) {
    const tA = tirar(pool, {}, reglas);
    const tD = tirar(pool, { desventaja: opts.espalda ? 1 : 0, statPlus: true }, reglas);
    const a = tA.exitos, d = tD.exitos + 1;
    let defiende = false;
    if (d > a) defiende = true;
    else if (d === a) {
      if (tD.seises > tA.seises) defiende = true;
      else if (tD.seises === tA.seises && reglas.empateChoqueFUE !== false) defiende = true;
    }
    if (defiende) { defiendeN++; continue; }
    let eff = a;
    if (reglas.defensaParcialResta !== false && d > 0 && d < eff) eff -= d;
    let thrAgr = opts.espalda ? reglas.exitosAgravadoEspalda : reglas.exitosAgravado;
    let thrCrit = opts.espalda ? reglas.exitosCriticoEspalda : reglas.exitosCritico;
    if (opts.marca) { thrAgr += reglas.marcaExtraExitos; thrCrit += reglas.marcaExtraExitos; }
    let bas = eff >= reglas.exitosBasico;
    let ag = eff >= thrAgr;
    let cr = eff >= thrCrit;
    if (opts.cargado && bas) ag = true;
    if (opts.expuesto && eff >= 1) { bas = ag = cr = true; }
    if (bas) { impacto++; if (ag) agr++; if (cr) crit++; }
  }
  return {
    bas: impacto / n, miss: defiendeN / n,
    agrCond: impacto ? agr / impacto : 0,
    critCond: impacto ? crit / impacto : 0,
  };
}

console.log("\n── Verificación Monte Carlo 200k (seed fija) vs enumeración exacta ──");
const MC_N = 200000, MC_SEED = 20261111;
for (const [nombre, opts] of [["frontal", {}], ["espalda", { espalda: true }], ["marca", { marca: true }], ["cargado", { cargado: true }]]) {
  const ex = probUmbrales(5, Object.assign({}, OPCIONES_BASE, opts)).p;
  const mc = mcProb(5, opts, MC_N, MC_SEED);
  const dif = Math.max(Math.abs(ex.bas - mc.bas), Math.abs(ex.miss - mc.miss),
    Math.abs(ex.agrCond - mc.agrCond), Math.abs(ex.critCond - mc.critCond));
  check("MC " + nombre + " ≈ exacto (dif " + dif.toFixed(4) + ")", dif < 0.006);
  console.log(pad(nombre, 10) + "exacto " + pad(pct(ex.bas), 8) + pad(pct(ex.miss), 8) + pad(pct(ex.agrCond), 9) + pad(pct(ex.critCond), 9)
    + " · MC " + pad(pct(mc.bas), 8) + pad(pct(mc.miss), 8) + pad(pct(mc.agrCond), 9) + pad(pct(mc.critCond), 9) + " · dif " + dif.toFixed(4));
}

// ── 3. Tabla AMENAZAS · daño MÁX → MEDIO NETO v3 ──────────────────────
console.log("\n── AMENAZAS · daño MÁX → MEDIO NETO v3 (85% frontal + 15% espalda, −" + (resTormenta + blindajeTormenta) + ", PS 2/3) ──");
console.log(
  pad("AZ", 6) + pad("dano", 6) + pad("TEC", 5)
  + pad("P(BAS)", 8) + pad("P(miss)", 9) + pad("P(AGR|)", 8) + pad("P(CRIT|)", 9)
  + pad("vBas/Agr/Crit", 16) + pad("bruto", 8) + pad("RES", 5) + pad("blind", 6)
  + pad("neto", 7) + pad("PS 2/3", 7) + pad("AG 1/3", 7) + pad("E/ataque", 10)
);
check("modelo v3 activo", DANO_MEDIO_MODELO.flag === "danoMedio-v3", DANO_MEDIO_MODELO.flag);
check("modelo v3 espalda 15%", DANO_MEDIO_MODELO.espaldaP === 0.15, DANO_MEDIO_MODELO.espaldaP);
check("modelo v3 defensa 3+", DANO_MEDIO_MODELO.defensaStatPlus === true, DANO_MEDIO_MODELO.defensaStatPlus);
const sugerido = [];
for (const fila of AMENAZAS) {
  const r = danoMedioEnemigo(fila.dano, fila.tec, reglas, OPCIONES_BASE);
  const p = r.prob.p;
  sugerido.push({ az: fila.az, danoMedio: r.danoMedio, danoMedioPS: r.danoMedioPS });
  check("AZ " + fila.az + ": E/ataque ≥ 0", r.danoEsperado >= 0);
  check("AZ " + fila.az + ": PS + AG = neto", Math.abs(r.danoMedioPS + r.danoMedioAG - r.danoMedio) <= 0, JSON.stringify({ ps: r.danoMedioPS, ag: r.danoMedioAG, neto: r.danoMedio }));
  check("AZ " + fila.az + ": PS = 2/3 del neto redondeado",
    r.danoMedioPS === Math.round(r.danoMedio * 2 / 3), JSON.stringify({ ps: r.danoMedioPS, medio: r.danoMedio }));
  check("AZ " + fila.az + ": P(miss) = 1−P(BAS)", Math.abs(r.pMiss - (1 - r.pBas)) < 1e-12, r.pMiss);
  check("AZ " + fila.az + ": RES = ceil(RS/9)", r.resEfectiva === resTormenta, r.resEfectiva);
  check("AZ " + fila.az + ": neto = max(0, bruto − RES − blindaje)",
    Math.abs(r.neto - Math.max(0, r.brutoImpacto - r.resEfectiva - r.blindajeTipo)) < 1e-9,
    JSON.stringify({ neto: r.neto, bruto: r.brutoImpacto, res: r.resEfectiva, blind: r.blindajeTipo }));
  check("AZ " + fila.az + ": E/ataque = P(BAS)·neto",
    r.danoEsperado === Math.round(r.pBas * r.danoMedio), JSON.stringify({ esperado: r.danoEsperado, pbas: r.pBas, medio: r.danoMedio }));
  check("AZ " + fila.az + ": MEDIO mezcla frontal/espalda",
    r.brutoImpacto >= Math.min(r.brutoFrontal, r.brutoEspalda) - 1e-9
    && r.brutoImpacto <= Math.max(r.brutoFrontal, r.brutoEspalda) + 1e-9,
    JSON.stringify({ frontal: r.brutoFrontal, espalda: r.brutoEspalda, final: r.brutoImpacto }));
  if (fila.danoMedio != null) {
    check("AZ " + fila.az + ": danoMedio guardado coincide", Math.abs(fila.danoMedio - r.danoMedio) <= 0,
      JSON.stringify({ guardado: fila.danoMedio, calculado: r.danoMedio }));
    check("AZ " + fila.az + ": danoMedioPS guardado coincide", Math.abs(fila.danoMedioPS - r.danoMedioPS) <= 0,
      JSON.stringify({ guardado: fila.danoMedioPS, calculado: r.danoMedioPS }));
  }
  console.log(
    pad(fila.az, 6) + pad(fila.dano, 6) + pad(fila.tec, 5)
    + pad(pct(p.bas), 8) + pad(pct(r.pMiss), 9) + pad(pct(p.agrCond), 8) + pad(pct(p.critCond), 9)
    + pad(r.valores.join("/"), 16) + pad(r.brutoImpacto.toFixed(1), 8)
    + pad(r.resEfectiva, 5) + pad(r.blindajeTipo, 6)
    + pad(r.danoMedio, 7) + pad(r.danoMedioPS, 7) + pad(r.danoMedioAG, 7) + pad(r.danoEsperado, 10)
  );
}

// ── 3b. Mezcla espalda 0.15 (frontal vs espalda) ──────────────────────
console.log("\n── Mezcla espalda 0.15 · MEDIO bruto/neto por AZ (TEC real) ──");
console.log(pad("AZ", 6) + pad("TEC", 5) + pad("P(BAS)f", 9) + pad("P(BAS)e", 9) + pad("P(miss)f", 10) + pad("P(miss)e", 10)
  + pad("bruto f", 10) + pad("bruto e", 10) + pad("bruto v3", 10) + pad("neto v3", 9) + "PS 2/3");
for (const fila of AMENAZAS) {
  const r = danoMedioEnemigo(fila.dano, fila.tec, reglas, OPCIONES_BASE);
  console.log(
    pad(fila.az, 6) + pad(fila.tec, 5)
    + pad(pct(r.probFrontal.p.bas), 9) + pad(pct(r.probEspalda.p.bas), 9)
    + pad(pct(r.pMissFrontal), 10) + pad(pct(r.pMissEspalda), 10)
    + pad(r.brutoFrontal.toFixed(1), 10) + pad(r.brutoEspalda.toFixed(1), 10)
    + pad(r.brutoImpacto.toFixed(1), 10) + pad(r.danoMedio, 9) + r.danoMedioPS
  );
}

// ── 3c. Reacciones de la Tormenta (aparte) ────────────────────────────
// No se suman a danoMedio: dependen del track de RC (0/1/2/3) y de que haya
// cargas de Aturdimiento, no de la fila del AZ. Se reportan para que la
// diagonal y los tests puedan auditar el supuesto.
console.log("\n── Reacciones · disponibilidad de RC por Ánima ──");
console.log(pad("Án", 4) + pad("RC máx", 8) + pad("Regen", 7) + pad("RC ini", 8) + "P(RC≥1)");
for (let a = 0; a <= 9; a++) {
  const u = crearUnidad(crearPJ({ clase: "tormenta", atrs: { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 }, anima: a }), reglas);
  const pRC = probRCReaccion(u.d.rcRegen, u.d.rcInicial);
  console.log(pad(a, 4) + pad(u.d.rcMax, 8) + pad(u.d.rcRegen, 7) + pad(u.d.rcInicial, 8) + pct(pRC));
}

console.log("\n── Reacciones · Descarga Eléctrica y Resistencia Eléctrica por TEC/track ──");
console.log(pad("TEC", 4) + pad("track", 6) + pad("P(esq.)", 9) + pad("P(RC≥1)", 9)
  + pad("Descarga EV", 12) + pad("P(miss)", 9) + pad("P(miss)|RE", 12) + pad("E/atq +RE", 10));
for (const tec of [3, 5, 7]) {
  for (const track of [0, 1, 2, 3]) {
    const r = danoMedioEnemigo(180, tec, reglas, Object.assign({}, OPCIONES_BASE, {
      rcRegen: track, rcInicial: track === 0 ? 2 : 3,
    }));
    const re = r.reacciones;
    console.log(
      pad(tec, 4) + pad(track, 6) + pad(pct(re.pEsquive), 9) + pad(pct(re.pRC), 9)
      + pad(num(re.descargaEV, 1), 12) + pad(pct(re.pMissBase), 9)
      + pad(pct(re.pMissConRE), 12) + pad(re.danoEsperadoAjustado, 10)
    );
  }
}

// ── 4. Comparativa MÁX vs MEDIO neto ─────────────────────────────────
console.log("\n── Comparativa daño MÁX vs MEDIO NETO v3 (por impacto) ──");
console.log(pad("AZ", 6) + pad("dano MÁX", 10) + pad("MEDIO bruto", 12) + pad("neto/hit", 10) + pad("PS/hit", 8) + pad("AG/hit", 8) + pad("Δ vs MÁX", 10) + pad("E/ataque", 10) + "factor");
for (const fila of AMENAZAS) {
  const r = danoMedioEnemigo(fila.dano, fila.tec, reglas, OPCIONES_BASE);
  const delta = fila.dano ? (r.danoMedio / fila.dano - 1) * 100 : 0;
  const factor = r.danoMedio ? (fila.dano / r.danoMedio).toFixed(2) : "—";
  console.log(pad(fila.az, 6) + pad(fila.dano, 10) + pad(r.brutoImpacto.toFixed(1), 12) + pad(r.danoMedio, 10)
    + pad(r.danoMedioPS, 8) + pad(r.danoMedioAG, 8)
    + pad((delta >= 0 ? "+" : "") + delta.toFixed(1) + "%", 10) + pad(r.danoEsperado, 10) + "×" + factor);
}

// ── 5. Snippet para datos.js ─────────────────────────────────────────
console.log("\n── Campos sugeridos para AMENAZAS (datos.js) ──");
for (const s of sugerido) {
  console.log("az " + s.az + ": danoMedio: " + s.danoMedio + ", danoMedioPS: " + s.danoMedioPS + ",");
}

console.log(fallos ? `\n${fallos} FALLOS` : "\nCalibración de daño v3: OK");
process.exit(fallos ? 1 : 0);
