// Barrido de stats del AZ compuesto: se toma una base AZ y se varía SOLO un
// stat (PS, AG, daño o TEC) entre las filas indicadas. 200 duelos por celda
// contra Tormenta ánima 4.
//
//  · Pasada 1 (especificación): base AZ2, valores AZ1..AZ4.
//  · Pasada 2 (competitiva): base AZ3, valores AZ2..AZ5. La pasada 1 satura
//    al 100% con la IA nueva; esta segunda pasada da un ranking de P(win)
//    con señal. En ambas se reporta también Δciclos como sensibilidad.
//
// Uso: node scriptVarAZ.js
const fs = require("fs");
const vm = require("vm");
const base = __dirname + "/";
for (const f of ["datos.js", "motor.js"]) {
  vm.runInThisContext(fs.readFileSync(base + f, "utf8"), { filename: f });
}

const clonar = o => JSON.parse(JSON.stringify(o));
const reglas = clonar(REGLAS_DEF);
const atrs = { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
const N = 200;
const SEED = 20261111;
const filaAZ = az => AMENAZAS.find(a => a.az === az);
const pct = (v, n) => (v / n * 100).toFixed(1) + "%";
const pad = (v, n) => String(v).padEnd(n);
const signo = v => (v >= 0 ? "+" : "") + (v * 100).toFixed(1) + " pp";

function cfgTormenta(anima) {
  return {
    nombre: "Tormenta á" + anima, clase: "tormenta", atrs, poder: 5, nivel: 1,
    anima, armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico",
    poderes: [],
  };
}

function correr(cfgEnemigo) {
  const acc = { victorias: 0, derrotas: 0, empates: 0, limite: 0, ciclos: 0, error: null };
  for (let i = 0; i < N; i++) {
    semilla(SEED + i * 7919);
    try {
      const uT = crearUnidad(crearPJ(cfgTormenta(4)), reglas);
      const uE = crearUnidad(crearEnemigo(cfgEnemigo), reglas);
      const r = duelo(uT, uE, reglas);
      if (r.ganador === uT) acc.victorias++;
      else if (r.ganador === uE) acc.derrotas++;
      else if (r.limite) acc.limite++;
      else acc.empates++;
      acc.ciclos += r.ciclo;
    } catch (e) {
      if (!acc.error) acc.error = e;
    }
  }
  return acc;
}

const dimensiones = [
  { id: "PS", campo: "psAZ", nombre: "PS" },
  { id: "AG", campo: "agAZ", nombre: "AG" },
  { id: "DAÑO", campo: "danoAZ", nombre: "Daño" },
  { id: "TEC", campo: "tecAZ", nombre: "TEC" },
];

function barrido(baseAZ, valores, titulo) {
  console.log("\n── " + titulo + " · base AZ" + baseAZ + " · Tormenta ánima 4 · "
    + N + " duelos/celda · seed " + SEED + " ──");
  console.log("Cada fila varía SOLO el stat indicado; el resto queda en AZ" + baseAZ + ".");
  console.log(pad("Stat", 8) + pad("AZ", 5) + pad("PS", 7) + pad("AG", 7) + pad("RS", 7)
    + pad("Daño", 7) + pad("TEC", 6) + pad("azEfectivo", 12)
    + pad("P(win)", 9) + pad("ΔP vs base", 13) + pad("Δciclos", 10) + "ciclos");

  const resultados = {};
  for (const dim of dimensiones) {
    resultados[dim.id] = [];
    for (const v of valores) {
      const cfgMixto = { psAZ: baseAZ, agAZ: baseAZ, rsAZ: baseAZ, danoAZ: baseAZ, tecAZ: baseAZ };
      cfgMixto[dim.campo] = v;
      const enemigo = crearEnemigoMixto(cfgMixto);
      const acc = correr(enemigo);
      if (acc.error) throw acc.error;
      resultados[dim.id].push({ az: v, pWin: acc.victorias / N, ciclos: acc.ciclos / N, acc, enemigo });
    }
    const baseFila = resultados[dim.id].find(r => r.az === baseAZ);
    for (const { az: v, pWin, ciclos, acc, enemigo } of resultados[dim.id]) {
      const fila = filaAZ(v);
      const deltaP = pWin - baseFila.pWin;
      const deltaC = ciclos - baseFila.ciclos;
      console.log(pad(dim.nombre, 8) + pad(v, 5)
        + pad(fila.ps, 7) + pad(fila.ag, 7) + pad(fila.rs, 7)
        + pad(fila.dano, 7) + pad(fila.tec, 6)
        + pad(enemigo.azEfectivo.toFixed(2), 12)
        + pad(pct(acc.victorias, N), 9)
        + pad(v === baseAZ ? "—" : signo(deltaP), 13)
        + pad(v === baseAZ ? "—" : ((deltaC >= 0 ? "+" : "") + deltaC.toFixed(2)), 10)
        + ciclos.toFixed(2));
    }
  }

  const rankingP = dimensiones.map(dim => {
    const filas = resultados[dim.id];
    return {
      stat: dim.nombre,
      rangoP: filas[filas.length - 1].pWin - filas[0].pWin,
      rangoC: filas[filas.length - 1].ciclos - filas[0].ciclos,
      mediaP: filas.reduce((s, f) => s + f.pWin, 0) / filas.length,
      base: filas.find(f => f.az === baseAZ),
      primero: filas[0],
      ultimo: filas[filas.length - 1],
    };
  }).sort((a, b) => Math.abs(b.rangoP) - Math.abs(a.rangoP) || a.mediaP - b.mediaP);

  console.log("\n  Sensibilidad de la fila más baja a la más alta"
    + " (ΔP negativo = el stat favorece al AZ):");
  console.log("  " + pad("Rank", 6) + pad("Stat", 8) + pad("ΔP(win)", 11)
    + pad("Δciclos", 11) + "P(win) media");
  rankingP.forEach((r, i) => {
    console.log("  " + pad(i + 1, 6) + pad(r.stat, 8) + pad(signo(r.rangoP), 11)
      + pad((r.rangoC >= 0 ? "+" : "") + r.rangoC.toFixed(2), 11)
      + (r.mediaP * 100).toFixed(1) + "%");
  });
  const ganadorP = rankingP.find(r => Math.abs(r.rangoP) > 1e-9);
  const ganadorC = rankingP.slice().sort((a, b) => Math.abs(b.rangoC) - Math.abs(a.rangoC))[0];
  if (ganadorP) {
    console.log("  Stat más valioso por P(win): " + ganadorP.stat
      + " (" + signo(ganadorP.rangoP) + " de la fila baja a la alta; "
      + "P(win) media " + (ganadorP.mediaP * 100).toFixed(1) + "%).");
  } else {
    console.log("  P(win) saturada (100% en todas las celdas); sensibilidad por ciclos: "
      + ganadorC.stat + " (Δciclos " + (ganadorC.rangoC >= 0 ? "+" : "")
      + ganadorC.rangoC.toFixed(2) + ").");
  }
  return { resultados, rankingP };
}

console.log("── Barrido AZ compuesto · Tormenta ánima 4 ──");
console.log("azEfectivo = media aritmética simple de las filas AZ de origen (documentado).");
const p1 = barrido(2, [1, 2, 3, 4], "Pasada 1 · especificación (base AZ2, AZ1..AZ4)");
const p2 = barrido(3, [2, 3, 4, 5], "Pasada 2 · competitiva (base AZ3, AZ2..AZ5)");

// Chequeo: cada celda reparte los 200 duelos.
let fallos = 0;
for (const { resultados } of [p1, p2]) {
  for (const id of Object.keys(resultados)) {
    for (const fila of resultados[id]) {
      const a = fila.acc;
      if (a.victorias + a.derrotas + a.empates + a.limite !== N) {
        fallos++;
        console.log("FALLA barrido " + id + " AZ" + fila.az + " no reparte " + N);
      }
    }
  }
}
console.log(fallos ? `\n${fallos} FALLOS` : "\nBarrido OK");
process.exit(fallos ? 1 : 0);
