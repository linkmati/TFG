const fs = require("fs");
const vm = require("vm");
const base = __dirname + "/";
for (const f of ["datos.js", "motor.js"]) {
  vm.runInThisContext(fs.readFileSync(base + f, "utf8"), { filename: f });
}

let fallos = 0;
function probar(nombre, cond, extra) {
  if (cond) console.log("ok    " + nombre);
  else { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}

const clonar = o => JSON.parse(JSON.stringify(o));
const reglas = clonar(REGLAS_DEF);
const clase = CLASES.find(c => c.id === "tormenta");
const buscar = id => HABILIDADES_TORMENTA.find(h => h.id === id);

const atrs = { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
function cfgTormenta(anima) {
  const cfg = {
    nombre: "Tormenta", clase: "tormenta", atrs, poder: 5, nivel: 1,
    armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico",
    poderes: [],
  };
  if (anima != null) cfg.anima = anima;
  return cfg;
}
const unidad = anima => crearUnidad(crearPJ(cfgTormenta(anima)), reglas);

// ── Datos: campo anima, gates y costes ─────────────────────────────────
probar("TORMENTA declara campo anima", !!clase.anima);
probar("gates T2=4 y T3=9", clase.anima.gates.t2 === 4 && clase.anima.gates.t3 === 9,
  JSON.stringify(clase.anima.gates));
probar("coste habilidad 1 y ★ 2", clase.anima.costeHabilidad === 1 && clase.anima.costeEstrella === 2);
probar("chispa cuesta 1", costeAnimaHabilidad(buscar("chispa")) === 1, costeAnimaHabilidad(buscar("chispa")));
probar("hipercarga ★ cuesta 2", costeAnimaHabilidad(buscar("hipercarga")) === 2, costeAnimaHabilidad(buscar("hipercarga")));
probar("carga_estatica ★ cuesta 2", costeAnimaHabilidad(buscar("carga_estatica")) === 2, costeAnimaHabilidad(buscar("carga_estatica")));

const kit = clase.anima.costeKit;
probar("kit nativas gratis", kit.porTier.nativa.puntos === 0, kit.porTier.nativa.puntos);
probar("kit T1 = 8 (4 + 2★)", kit.porTier.t1.puntos === 8, kit.porTier.t1.puntos);
probar("kit T2 = 8 (4 + 2★)", kit.porTier.t2.puntos === 8, kit.porTier.t2.puntos);
probar("kit T3 = 2", kit.porTier.t3.puntos === 2, kit.porTier.t3.puntos);
probar("kit total comprable = 18", kit.totalComprable === 18, kit.totalComprable);
probar("kit + pasiva = 19", kit.totalConPasivas === 19, kit.totalConPasivas);
probar("el kit completo cierra en Ánima 18", kit.animaCierreFull === 18, kit.animaCierreFull);

const b0 = clase.anima.builds.anima0;
const b4 = clase.anima.builds.anima4;
const b9 = clase.anima.builds.anima9;
probar("build ánima 0: 0 pts y sin compras", b0.puntos === 0 && b0.coste === 0 && b0.habilidades.length === 0);
probar("build ánima 4: cuesta 4", b4.coste === 4, b4.coste);
probar("build ánima 9: cuesta 9", b9.coste === 9, b9.coste);
probar("build ánima 4 solo T1", b4.habilidades.every(id => buscar(id) && buscar(id).cat === "t1"));
probar("todos los ids de builds existen", [].concat(b4.habilidades, b9.habilidades)
  .every(id => !!buscar(id)));
probar("build ánima 9 respeta gates a 9", b9.habilidades
  .every(id => habilidadDesbloqueada(buscar(id), 9, clase)));

// ── Stats por ánima ────────────────────────────────────────────────────
const u0 = unidad(0);
const u4 = unidad(4);
const u9 = unidad(9);
probar("ánima 0: PS 200 / AG 120", u0.d.psMax === 200 && u0.d.agMax === 120,
  JSON.stringify({ ps: u0.d.psMax, ag: u0.d.agMax }));
probar("ánima 4: PS 232 / AG 140", u4.d.psMax === 232 && u4.d.agMax === 140,
  JSON.stringify({ ps: u4.d.psMax, ag: u4.d.agMax }));
probar("ánima 9: PS 272 / AG 165", u9.d.psMax === 272 && u9.d.agMax === 165,
  JSON.stringify({ ps: u9.d.psMax, ag: u9.d.agMax }));
probar("ánima 0: RC máx 6, regen 0, inicial 2",
  u0.d.rcMax === 6 && u0.d.rcRegen === 0 && u0.d.rcInicial === 2,
  JSON.stringify({ max: u0.d.rcMax, regen: u0.d.rcRegen, ini: u0.d.rcInicial }));
probar("ánima 4: RC máx 9, regen +2, inicial 3",
  u4.d.rcMax === 9 && u4.d.rcRegen === 2 && u4.d.rcInicial === 3,
  JSON.stringify({ max: u4.d.rcMax, regen: u4.d.rcRegen, ini: u4.d.rcInicial }));
probar("ánima 9: RC máx 12, regen +3, inicial 4",
  u9.d.rcMax === 12 && u9.d.rcRegen === 3 && u9.d.rcInicial === 4,
  JSON.stringify({ max: u9.d.rcMax, regen: u9.d.rcRegen, ini: u9.d.rcInicial }));
probar("recuperación AG 10% de AG máx",
  u0.d.recup === 12 && u4.d.recup === 14 && u9.d.recup === 17,
  JSON.stringify([u0.d.recup, u4.d.recup, u9.d.recup]));

const tracks = [0, 1, 2, 3, 4, 5, 6, 9].map(a => derivadosPorAnima(clase.base, a, clase));
probar("track RC máx: 6/6/6/9/9/12/12/12",
  tracks.map(x => x.rcMax).join(",") === "6,6,6,9,9,12,12,12",
  tracks.map(x => x.rcMax).join(","));
probar("track RC regen: 0/0/1/1/2/2/3/3",
  tracks.map(x => x.rcRegen).join(",") === "0,0,1,1,2,2,3,3",
  tracks.map(x => x.rcRegen).join(","));
probar("track RC inicial (1/3 del máx): 2/2/2/3/3/4/4/4",
  tracks.map(x => x.rcInicial).join(",") === "2,2,2,3,3,4,4,4",
  tracks.map(x => x.rcInicial).join(","));
probar("resistencias: 9 tipos y eléctrico 40",
  TIPOS_DANO_LISTA.every(t => u9.d.rsSplit[t] != null) && u9.d.rsSplit.electrico === 40,
  JSON.stringify(u9.d.rsSplit));
probar("perfil nativo suma 80", u0.d.rsPerfilTotal === 80, u0.d.rsPerfilTotal);

const directo = derivadosPorAnima(clase.base, 4, clase);
probar("derivadosPorAnima(base, 4) exacto",
  directo.psMax === 232 && directo.agMax === 140 && directo.rcMax === 9 && directo.rcRegen === 2,
  JSON.stringify(directo));

// ── Gates ──────────────────────────────────────────────────────────────
const hT1 = buscar("chispa");
const hT2 = buscar("invocacion_rayo");
const hT3 = buscar("forma_tormenta");
probar("T1 abierto desde ánima 0", habilidadDesbloqueada(hT1, 0, clase));
probar("T2 bloqueado en ánima 3", !habilidadDesbloqueada(hT2, 3, clase));
probar("T2 abierto en ánima 4", habilidadDesbloqueada(hT2, 4, clase));
probar("T3 bloqueado en ánima 8", !habilidadDesbloqueada(hT3, 8, clase));
probar("T3 abierto en ánima 9", habilidadDesbloqueada(hT3, 9, clase));

// ── Build aplicada al motor ────────────────────────────────────────────
probar("ánima 0: nativas sí, T1 no",
  !!habilidadDe(u0, "sobrecarga") && !!habilidadDe(u0, "descarga_electrica")
  && habilidadDe(u0, "chispa") === null && habilidadDe(u0, "forma_tormenta") === null);
probar("ánima 4: T1 comprada sí, T2 no comprada no",
  !!habilidadDe(u4, "chispa") && !!habilidadDe(u4, "imbuido_electrico")
  && habilidadDe(u4, "invocacion_rayo") === null);
probar("ánima 9: T2/T3 compradas sí, no compradas no",
  !!habilidadDe(u9, "forma_tormenta") && !!habilidadDe(u9, "golpe_sobrecarga")
  && habilidadDe(u9, "pararrayos") === null);
probar("ánima 9: T1 no comprada no", habilidadDe(u9, "levitacion") === null);

// ── Fallback legacy sin ánima ──────────────────────────────────────────
const uLegacy = crearUnidad(crearPJ(cfgTormenta()), reglas);
probar("sin ánima se conserva derivados() legacy",
  uLegacy.d.psMax === 200 && uLegacy.d.agMax === 120 && uLegacy.d.rcMax === 12
  && uLegacy.d.anima === undefined,
  JSON.stringify({ ps: uLegacy.d.psMax, ag: uLegacy.d.agMax, rc: uLegacy.d.rcMax }));

// ── Duelos: 3 × 200 Tormenta ánima 0/4/9 vs AZ parejo ────────────────
// "AZ parejo" = fila AZ 3: es la única que evita techo/suelo en los tres
// snapshots (AZ 1-2 saturan al 100% y AZ 5 hunde todo al 0%) y deja el build
// de ánima 9 cerca del benchmark de victoria (65%). Calibración 200 duelos:
// AZ 1 → 85/100/100 · AZ 3 → 0/34.5/76 · AZ 5 → 0/0/0.
const N = 200;
const escenarios = [
  { anima: 0, etiqueta: "ánima 0" },
  { anima: 4, etiqueta: "ánima 4" },
  { anima: 9, etiqueta: "ánima 9" },
];
const resultados = [];
for (const esc of escenarios) {
  const acc = { victorias: 0, derrotas: 0, empates: 0, limite: 0, ciclos: 0, error: null };
  for (let i = 0; i < N; i++) {
    semilla(20261111 + i * 7919);
    try {
      const uT = crearUnidad(crearPJ(cfgTormenta(esc.anima)), reglas);
      const uE = crearUnidad(crearEnemigo({ az: 3, nombre: "AZ 3 (parejo)" }), reglas);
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
  resultados.push({ etiqueta: esc.etiqueta, anima: esc.anima, acc });
  probar(`200 duelos ${esc.etiqueta} sin excepción`, !acc.error, acc.error && acc.error.stack);
  probar(`200 duelos ${esc.etiqueta} reparten ${N}`,
    acc.victorias + acc.derrotas + acc.empates + acc.limite === N,
    JSON.stringify(acc));
}

const pct = n => (n / N * 100).toFixed(1) + "%";
console.log("\n── 3 × 200 duelos · Tormenta vs AZ 3 (parejo) ──");
console.log("AZ 3: PS 294 · AG 149 · RS 196 · daño 140 · TEC 4 · RC 1/turno");
for (const { etiqueta, acc } of resultados) {
  console.log(`${etiqueta}: P(win) ${pct(acc.victorias)} · derrotas ${pct(acc.derrotas)} · empates ${pct(acc.empates)} · límite ${pct(acc.limite)} · ciclos ${(acc.ciclos / N).toFixed(2)}`);
}

console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo OK");
process.exit(fallos ? 1 : 0);
