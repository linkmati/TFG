// Calibración diagonal Ánima X vs AZ X (X = 1..9).
// Solo lee datos.js/motor.js: no edita balance ni reescribe el motor.
// Uso: node calibracion-diagonal.js
const fs = require("fs");
const vm = require("vm");
const base = __dirname + "/";
for (const f of ["datos.js", "motor.js"]) {
  vm.runInThisContext(fs.readFileSync(base + f, "utf8"), { filename: f });
}

const clonar = o => JSON.parse(JSON.stringify(o));
const reglasBase = clonar(REGLAS_DEF);
const ATRS = { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
const clase = CLASES.find(c => c.id === "tormenta");
const N = 300;
const SEED = 20261111;

const pad = (v, n) => String(v).padEnd(n);
const padI = (v, n) => String(v).padStart(n);
const pct = (v, n) => (v / n * 100).toFixed(1) + "%";
const avg = (v, n) => (v / n).toFixed(2);

function cfgTormenta(anima, extra) {
  return Object.assign({
    nombre: "Tormenta á" + anima, clase: "tormenta", atrs: ATRS, poder: 5, nivel: 1,
    anima, armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico",
    poderes: [],
  }, extra || {});
}
function cfgAZ(az, extra) {
  return Object.assign({ az, nombre: "AZ " + az }, extra || {});
}
const filaAZ = az => AMENAZAS.find(a => a.az === az);

let fallos = 0;
function check(nombre, cond, extra) {
  if (!cond) { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}
check("modelo danoMedio-v3 activo", DANO_MEDIO_MODELO.flag === "danoMedio-v3", DANO_MEDIO_MODELO.flag);
check("builds de la clase = TORMENTA_BUILDS_ANIMA", clase.anima.builds === TORMENTA_BUILDS_ANIMA);

// ── 1. Builds 0-9 ──────────────────────────────────────────────────────
console.log("── Builds Tormenta por Ánima (1 pto/habilidad, ★ = 2) ──");
console.log(pad("Án", 4) + pad("Pts", 5) + pad("Coste", 7) + "Habilidades");
for (let a = 0; a <= 9; a++) {
  const b = clase.anima.builds["anima" + a];
  check("build ánima " + a + " existe", !!b);
  if (!b) continue;
  const coste = costeBuildAnima(b.habilidades);
  check("ánima " + a + ": puntos = " + a, b.puntos === a, b.puntos);
  check("ánima " + a + ": coste = " + a, b.coste === a && coste === a, JSON.stringify({ declarado: b.coste, calculado: coste }));
  check("ánima " + a + ": ids válidos", b.habilidades.every(id => !!HABILIDADES_TORMENTA.find(h => h.id === id)));
  check("ánima " + a + ": gates respetados",
    b.habilidades.every(id => habilidadDesbloqueada(HABILIDADES_TORMENTA.find(h => h.id === id), a, clase)));
  if (a === 0) check("ánima 0: sin compras", b.habilidades.length === 0);
  console.log(pad(a, 4) + pad(b.puntos, 5) + pad(b.coste, 7) + (b.habilidades.length ? b.habilidades.join(", ") : "(solo nativas)"));
  console.log("     " + b.nota);
}

// ── 2. Stats por ánima ────────────────────────────────────────────────
console.log("\n── Stats por Ánima ──");
console.log(pad("Án", 4) + pad("PS", 6) + pad("AG", 6) + pad("RC máx", 8) + pad("Regen", 7) + pad("RC ini", 8) + "Recup AG");
for (let a = 0; a <= 9; a++) {
  const u = crearUnidad(crearPJ(cfgTormenta(a)), reglasBase);
  const rcMaxEsp = a <= 2 ? 6 : a <= 4 ? 9 : 12;
  const regenEsp = a >= 6 ? 3 : a >= 4 ? 2 : a >= 2 ? 1 : 0;
  check("ánima " + a + ": PS = 200+8a", u.d.psMax === 200 + 8 * a, u.d.psMax);
  check("ánima " + a + ": AG = 120+5a", u.d.agMax === 120 + 5 * a, u.d.agMax);
  check("ánima " + a + ": RC máx", u.d.rcMax === rcMaxEsp, u.d.rcMax);
  check("ánima " + a + ": RC regen", u.d.rcRegen === regenEsp, u.d.rcRegen);
  check("ánima " + a + ": RC inicial = floor(máx/3)", u.d.rcInicial === Math.floor(rcMaxEsp / 3), u.d.rcInicial);
  check("ánima " + a + ": recup AG = 10% AG", u.d.recup === Math.round(u.d.agMax * 0.1), u.d.recup);
  console.log(pad(a, 4) + pad(u.d.psMax, 6) + pad(u.d.agMax, 6) + pad(u.d.rcMax, 8) + pad(u.d.rcRegen, 7) + pad(u.d.rcInicial, 8) + u.d.recup);
}

// ── 3. Presión del AZ (contundente) sobre la Tormenta ─────────────────
const rsTormenta = clase.base.rs;
const resTormenta = Math.ceil(rsTormenta / TIPOS_DANO_LISTA.length);
const blindTormenta = (ARMADURAS.find(a => a.id === "traje_tactico").blindaje.contundente) || 0;
const redTormenta = resTormenta + blindTormenta;
console.log("\n── Presión del AZ sobre la Tormenta (contundente; RES ceil(" + rsTormenta + "/9)=" + resTormenta + " + blindaje " + blindTormenta + " = −" + redTormenta + ") ──");
console.log(pad("X", 4) + pad("Daño AZ", 9) + pad("TEC", 5) + pad("RC/t", 6) + pad("Básico", 8) + pad("Agrav.", 8) + pad("Crítico", 9) + "PS Tormenta");
for (let x = 1; x <= 9; x++) {
  const fila = filaAZ(x);
  const v = valoresEnemigo({ dano: fila.dano }, reglasBase);
  const bas = Math.max(0, v[0] - redTormenta);
  const agr = Math.max(0, v[0] + v[1] - redTormenta);
  const crit = Math.max(0, v[0] + v[1] + v[2] - redTormenta);
  console.log(pad(x, 4) + pad(fila.dano, 9) + pad(fila.tec, 5) + pad(fila.rcTurno, 6) + pad(bas, 8) + pad(agr, 8) + pad(crit, 9) + (200 + 8 * x));
}

// ── 4. Diagonal X vs X ────────────────────────────────────────────────
function correr(cfgPj, cfgEnemigo, n, seed, reglas) {
  const acc = {
    n, victorias: 0, derrotas: 0, empates: 0, limite: 0, error: null,
    ciclos: 0, psT: 0, psE: 0, danoT: 0, danoE: 0,
    rcGastado: 0, agGastado: 0, exposiciones: 0, aturdidos: 0,
    fulguraciones: 0, sobrecargas: 0, agRecuperado: 0,
    ataquesRecibidos: 0, defendido: 0, descargas: 0, defensasIntentadas: 0,
  };
  for (let i = 0; i < n; i++) {
    semilla(seed + i * 7919);
    try {
      const uT = crearUnidad(crearPJ(cfgPj), reglas);
      const uE = crearUnidad(crearEnemigo(cfgEnemigo), reglas);
      const r = duelo(uT, uE, reglas);
      if (r.ganador === uT) acc.victorias++;
      else if (r.ganador === uE) acc.derrotas++;
      else acc.empates++;
      if (r.limite) acc.limite++;
      acc.ciclos += r.ciclo;
      acc.psT += Math.max(0, uT.est.ps) / uT.d.psMax * 100;
      acc.psE += Math.max(0, uE.est.ps) / uE.d.psMax * 100;
      acc.danoT += uT.est.stats.danoInfligido;
      acc.danoE += uT.est.stats.danoRecibido;
      acc.rcGastado += uT.est.stats.rcGastado;
      acc.agGastado += uT.est.stats.agGastado;
      acc.exposiciones += uT.est.stats.exposiciones;
      acc.aturdidos += uT.est.stats.aturdidos;
      acc.fulguraciones += uT.est.stats.fulguraciones;
      acc.sobrecargas += uT.est.stats.sobrecargas;
      acc.agRecuperado += uT.est.stats.agRecuperado;
      acc.ataquesRecibidos += uT.est.stats.ataquesRecibidos;
      acc.defendido += uT.est.stats.defendido;
      acc.defensasIntentadas += uT.est.stats.defensasIntentadas;
      acc.descargas += uT.est.stats.descargas;
    } catch (e) {
      if (!acc.error) acc.error = e;
    }
  }
  return acc;
}

console.log(`\n── Diagonal Ánima X vs AZ X · ${N} duelos · seed ${SEED} ──`);
const filas = [];
for (let x = 1; x <= 9; x++) {
  const acc = correr(cfgTormenta(x), cfgAZ(x), N, SEED, reglasBase);
  check("diagonal X=" + x + " sin excepción", !acc.error, acc.error && acc.error.stack);
  check("diagonal X=" + x + " reparte " + N,
    acc.victorias + acc.derrotas + acc.empates === N, JSON.stringify(acc));
  filas.push({ x, acc, fila: filaAZ(x) });
}

console.log(pad("X", 4) + pad("AZ PS/AG/RS", 15) + pad("daño/TEC/RC", 14) + pad("P(win)", 9) + pad("P(loss)", 9) + pad("empate", 8) + pad("tope40", 8) + pad("ciclos", 8) + pad("PS T%", 8) + pad("PS AZ%", 8) + ">50%");
for (const { x, acc, fila } of filas) {
  const pWin = acc.victorias / N;
  console.log(
    pad(x, 4)
    + pad(fila.ps + "/" + fila.ag + "/" + fila.rs, 15)
    + pad(fila.dano + "/" + fila.tec + "/" + fila.rcTurno, 14)
    + pad(pct(acc.victorias, N), 9)
    + pad(pct(acc.derrotas, N), 9)
    + pad(pct(acc.empates, N), 8)
    + pad(pct(acc.limite, N), 8)
    + pad(avg(acc.ciclos, N), 8)
    + pad(avg(acc.psT, N), 8)
    + pad(avg(acc.psE, N), 8)
    + (pWin > 0.5 ? "SÍ" : "NO")
  );
}
const cumplen = filas.filter(f => f.acc.victorias / N > 0.5).map(f => f.x);
console.log("\nX con P(win) > 50%: " + (cumplen.length ? cumplen.join(", ") : "ninguno"));
console.log("X con P(win) <= 50%: " + filas.filter(f => f.acc.victorias / N <= 0.5).map(f => f.x).join(", "));

// ── 4b. Diagonal con MEDIO bruto v3 ───────────────────────────────────
// `danoMedio` es NETO (ya restó ceil(RS/9)+blindaje). Para no restar dos veces,
// el motor recibe el MEDIO BRUTO (`brutoImpacto`); el motor aplica su propio
// perfil de RS/blindaje. P(miss) se reporta del modelo y del motor.
console.log(`\n── Diagonal Ánima X vs AZ X · MEDIO bruto v3 · ${N} duelos · seed ${SEED} ──`);
const filasMedio = [];
for (let x = 1; x <= 9; x++) {
  const fila = filaAZ(x);
  const dm = danoMedioEnemigo(fila.dano, fila.tec, reglasBase, {
    defExtra: 1, defStatPlus: true, rsDefensor: rsTormenta,
    blindajeTipo: blindTormenta, tipo: "contundente",
  });
  const uT = crearUnidad(crearPJ(cfgTormenta(x)), reglasBase);
  const dmRe = danoMedioEnemigo(fila.dano, fila.tec, reglasBase, {
    defExtra: 1, defStatPlus: true, rsDefensor: rsTormenta,
    blindajeTipo: blindTormenta, tipo: "contundente",
    rcRegen: uT.d.rcRegen, rcInicial: uT.d.rcInicial,
  });
  check("X=" + x + ": danoMedio v3 coincide con AMENAZAS",
    dm.danoMedio === fila.danoMedio && dm.danoMedioPS === fila.danoMedioPS,
    JSON.stringify({ calc: [dm.danoMedio, dm.danoMedioPS], guardado: [fila.danoMedio, fila.danoMedioPS] }));
  const acc = correr(cfgTormenta(x), cfgAZ(x, { dano: Math.round(dm.brutoImpacto) }), N, SEED, reglasBase);
  check("diagonal MEDIO X=" + x + " sin excepción", !acc.error, acc.error && acc.error.stack);
  check("diagonal MEDIO X=" + x + " reparte " + N,
    acc.victorias + acc.derrotas + acc.empates === N, JSON.stringify(acc));
  filasMedio.push({ x, acc, fila, dm, dmRe });
}

const pMissMotor = acc => acc.defensasIntentadas ? acc.defendido / acc.defensasIntentadas : 0;
// P(miss) modelo: pools igualados (AGI defensora = TEC del AZ, supuesto de la
// calibración v3). P(miss) sim: AGI 5 real de la Tormenta y disponibilidad de
// AG/Expuesto del motor; P(sin def) = ataques que llegan sin reacción.
console.log(pad("X", 4) + pad("dano MÁX", 10) + pad("MEDIO bruto", 12) + pad("neto v3", 9)
  + pad("P(miss) mod", 12) + pad("P(miss) sim", 12) + pad("P(sin def)", 11) + pad("P(win)", 9) + pad("P(loss)", 9)
  + pad("tope40", 8) + pad("ciclos", 8) + pad("PS T%", 8) + "PS AZ%");
for (const { x, acc, fila, dm } of filasMedio) {
  console.log(
    pad(x, 4)
    + pad(fila.dano, 10)
    + pad(dm.brutoImpacto.toFixed(1), 12)
    + pad(dm.danoMedio, 9)
    + pad(pct(dm.pMiss * 1000, 1000), 12)
    + pad(pct(pMissMotor(acc) * 1000, 1000), 12)
    + pad(pct(acc.ataquesRecibidos ? (acc.ataquesRecibidos - acc.defensasIntentadas) / acc.ataquesRecibidos : 0, 1), 11)
    + pad(pct(acc.victorias, N), 9)
    + pad(pct(acc.derrotas, N), 9)
    + pad(pct(acc.limite, N), 8)
    + pad(avg(acc.ciclos, N), 8)
    + pad(avg(acc.psT, N), 8)
    + avg(acc.psE, N)
  );
}
const cumplenMedio = filasMedio.filter(f => f.acc.victorias / N > 0.5).map(f => f.x);
console.log("\nMEDIO v3 · X con P(win) > 50%: " + (cumplenMedio.length ? cumplenMedio.join(", ") : "ninguno"));
console.log("MEDIO v3 · X con P(win) <= 50%: " + filasMedio.filter(f => f.acc.victorias / N <= 0.5).map(f => f.x).join(", "));

// ── 4c. Foco X7-9 · danoMedio-v3 ──────────────────────────────────────
console.log("\n── Foco X7-9 · danoMedio-v3 · P(win), P(miss), ciclos, exposiciones y topes ──");
console.log(pad("X", 4) + pad("P(win)", 9) + pad("P(loss)", 9) + pad("P(miss) mod", 12)
  + pad("P(miss)+RE", 12) + pad("P(miss) sim", 12) + pad("tope40", 8) + pad("ciclos", 8) + pad("daño T", 9) + pad("daño AZ", 9)
  + pad("expuesto", 10) + pad("PS T%", 8) + pad("PS AZ%", 8) + "Descarga EV · lectura");
for (const { x, acc, fila, dm, dmRe } of filasMedio.filter(f => f.x >= 7)) {
  const pWin = acc.victorias / N;
  const tope = acc.limite / N;
  const exp = acc.exposiciones / N;
  let lectura;
  if (tope >= 0.10) lectura = "TOPE 40: no cierra";
  else if (pWin > 0.5) lectura = "cierra";
  else if (acc.psE / N > 70) lectura = "no cierra: muro PS/RS + espiral Expuesto";
  else if (exp >= 0.8) lectura = "no cierra: espiral Expuesto";
  else lectura = "no cierra";
  console.log(
    pad(x, 4)
    + pad(pct(acc.victorias, N), 9) + pad(pct(acc.derrotas, N), 9)
    + pad(pct(dm.pMiss * 1000, 1000), 12) + pad(pct(dmRe.reacciones.pMissAjustada * 1000, 1000), 12)
    + pad(pct(pMissMotor(acc) * 1000, 1000), 12)
    + pad(pct(acc.limite, N), 8) + pad(avg(acc.ciclos, N), 8)
    + pad(avg(acc.danoT, N), 9) + pad(avg(acc.danoE, N), 9)
    + pad(avg(acc.exposiciones, N), 10) + pad(avg(acc.psT, N), 8) + pad(avg(acc.psE, N), 8)
    + " " + dmRe.reacciones.descargaEV.toFixed(1) + " · " + lectura
    + " (bruto " + dm.brutoImpacto.toFixed(1) + " · neto " + fila.danoMedio
    + " · PS " + fila.danoMedioPS + ")"
  );
}

console.log("\n── Comparativa antes/después · daño MÁX → MEDIO ──");
console.log(pad("X", 4) + pad("P(win) MÁX", 12) + pad("P(win) MEDIO", 13) + pad("Δ P(win)", 10)
  + pad("ciclos MÁX", 12) + pad("ciclos MEDIO", 13) + "dano AZ (MÁX→MEDIO)");
for (let i = 0; i < filas.length; i++) {
  const antes = filas[i], desp = filasMedio[i];
  const pAntes = antes.acc.victorias / N, pDesp = desp.acc.victorias / N;
  console.log(
    pad(antes.x, 4)
    + pad(pct(antes.acc.victorias, N), 12)
    + pad(pct(desp.acc.victorias, N), 13)
    + pad((pDesp - pAntes >= 0 ? "+" : "") + ((pDesp - pAntes) * 100).toFixed(1) + " pp", 10)
    + pad(avg(antes.acc.ciclos, N), 12)
    + pad(avg(desp.acc.ciclos, N), 13)
    + desp.fila.dano + "→" + desp.fila.danoMedio
  );
}
const bajoUmbral = filasMedio.filter(({ fila }) => fila.danoMedio < 30).map(f => f.x);
if (bajoUmbral.length) {
  console.log("Aviso: danoMedio < 30 (RES ceil(RS/9)=" + resTormenta + " + blindaje " + blindTormenta + ") en X = " + bajoUmbral.join(", ")
    + "; con daño contundente el AZ no atraviesa defensas y la diagonal se satura.");
}

// Referencia: si en vez del MEDIO/hit se usara el promedio por ataque
// (P(BAS)·MEDIO/hit), el stat cae a 1-51 y el AZ queda casi anulado por
// RS+blindaje. Se reporta para separar el stat de la tasa de acierto.
console.log(`\n── Referencia · daño MEDIO por ataque (no usado) · ${N} duelos ──`);
console.log(pad("X", 4) + pad("MEDIO/ataque", 14) + pad("PS/ataque", 11)
  + pad("P(win)", 9) + pad("P(loss)", 9) + pad("ciclos", 8) + pad("tope40", 8) + "PS AZ%");
const filasAtaque = [];
for (let x = 1; x <= 9; x++) {
  const fila = filaAZ(x);
  const dm = danoMedioEnemigo(fila.dano, fila.tec, reglasBase, {
    defExtra: 1, defStatPlus: true, rsDefensor: rsTormenta,
    blindajeTipo: blindTormenta, tipo: "contundente",
  });
  const acc = correr(cfgTormenta(x), cfgAZ(x, { dano: dm.danoEsperado }), N, SEED, reglasBase);
  check("diagonal MEDIO/ataque X=" + x + " sin excepción", !acc.error, acc.error && acc.error.stack);
  filasAtaque.push({ x, acc, fila, dm });
  console.log(
    pad(x, 4)
    + pad(dm.danoEsperado, 14)
    + pad(dm.danoEsperadoPS, 11)
    + pad(pct(acc.victorias, N), 9)
    + pad(pct(acc.derrotas, N), 9)
    + pad(avg(acc.ciclos, N), 8)
    + pad(pct(acc.limite, N), 8)
    + avg(acc.psE, N)
  );
}

// ── 5. Diagnóstico: daño, RC y Expuesto ───────────────────────────────
console.log("\n── Diagnóstico por X (promedios por duelo) ──");
console.log(pad("X", 4) + pad("daño T", 9) + pad("daño AZ", 9) + pad("RC/ciclo", 10) + pad("AG/ciclo", 10) + pad("expuesto", 10) + pad("aturd.", 8) + pad("fulgur.", 9) + "sobrec.");
for (const { x, acc } of filas) {
  const ciclos = acc.ciclos / N;
  console.log(
    pad(x, 4)
    + pad(avg(acc.danoT, N), 9)
    + pad(avg(acc.danoE, N), 9)
    + pad((acc.rcGastado / N / ciclos).toFixed(2), 10)
    + pad((acc.agGastado / N / ciclos).toFixed(2), 10)
    + pad(avg(acc.exposiciones, N), 10)
    + pad(avg(acc.aturdidos, N), 8)
    + pad(avg(acc.fulguraciones, N), 9)
    + avg(acc.sobrecargas, N)
  );
}

// ── 6. Sensibilidad de perillas (contrafactual, NO aplicado) ──────────
// Solo para diagnóstico: se alteran cfg/reglas en memoria, nunca datos.js.
const rsFisico = { cortante: 20, perforante: 20, contundente: 20, electrico: 10, psiquico: 10 };
const variantes = [
  {
    id: "base", nombre: "base",
    reglas: () => reglasBase,
    cfg: x => cfgTormenta(x),
    enemigo: x => cfgAZ(x),
  },
  {
    id: "danoAZ80", nombre: "AZ daño ×0.80",
    reglas: () => reglasBase,
    cfg: x => cfgTormenta(x),
    enemigo: x => cfgAZ(x, { dano: Math.round(filaAZ(x).dano * 0.8) }),
  },
  {
    id: "agDef10", nombre: "coste AG defensa 10",
    reglas: () => Object.assign(clonar(REGLAS_DEF), { agPorDefensa: 10 }),
    cfg: x => cfgTormenta(x),
    enemigo: x => cfgAZ(x),
  },
  {
    id: "rsFisico", nombre: "RS split físico 20/20/20/10/10",
    reglas: () => reglasBase,
    cfg: x => cfgTormenta(x, { rsSplit: rsFisico }),
    enemigo: x => cfgAZ(x),
  },
];

console.log("\n── Sensibilidad de perillas (contrafactual, NO aplicado al balance) ──");
console.log(pad("X", 4) + pad("Variante", 30) + pad("P(win)", 9) + pad("ciclos", 8) + pad("daño T", 9) + "daño AZ");
for (const x of [4, 6, 9]) {
  for (const v of variantes) {
    const acc = correr(v.cfg(x), v.enemigo(x), N, SEED, v.reglas());
    check("sensibilidad X=" + x + " " + v.id + " sin excepción", !acc.error, acc.error && acc.error.stack);
    console.log(
      pad(x, 4)
      + pad(v.nombre, 30)
      + pad(pct(acc.victorias, N), 9)
      + pad(avg(acc.ciclos, N), 8)
      + pad(avg(acc.danoT, N), 9)
      + avg(acc.danoE, N)
    );
  }
}

console.log(fallos ? `\n${fallos} FALLOS` : "\nValidación de builds/stats: OK");
process.exit(fallos ? 1 : 0);
