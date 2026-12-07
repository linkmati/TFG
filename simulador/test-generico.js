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
const atrs = { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
const clase = CLASES.find(c => c.id === "tormenta");
const filaAZ = az => AMENAZAS.find(a => a.az === az);

function cfgTormenta(anima, extra) {
  const cfg = {
    nombre: "Tormenta", clase: "tormenta", atrs, poder: 5, nivel: 1,
    armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico",
    poderes: [],
  };
  if (anima != null) cfg.anima = anima;
  return Object.assign(cfg, extra || {});
}
const unidad = (anima, extra) => crearUnidad(crearPJ(cfgTormenta(anima, extra)), reglas);
const dummy = (over) => crearUnidad(crearEnemigo(Object.assign({
  ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
  tipoDano: "contundente",
}, over || {})), reglas);
const seis = () => { RNG = () => 0.9; };

// ── 1. Motor sin ramas por clase ───────────────────────────────────────
const srcMotor = fs.readFileSync(base + "motor.js", "utf8");
probar("motor no compara clase.id con 'tormenta'",
  !/clase\.id\s*[!=]==\s*["']tormenta["']/.test(srcMotor));
probar("turnoIA no despacha por id de clase",
  !/turnoIA[\s\S]{0,240}clase\.id\s*[!=]==/.test(srcMotor));

// El clon conserva datos/ánima/pasivas, pero cambia el id de clase: si el
// dispatch fuera por id, ninguna reacción ni turno se ejecutaría.
const buildVerif = clase.anima.builds.anima9.habilidades.concat(["pararrayos"]);
// Kit completo (sin modo ánima) + id de clase distinto: así los triggers
// usan todas las habilidades de datos y ninguna rama por id puede colarse.
const clonada = () => {
  const u = unidad(null);
  u.pj.clase = Object.assign({}, u.pj.clase, { id: "clon_generico" });
  u.pj.claseId = "clon_generico";
  return u;
};

seis();
{
  const u = clonada(), foe = dummy();
  u.est.rc = 12;
  reaccionDescarga(u, foe, {}, reglas, []);
  probar("trigger esquivar_cac sin id de clase",
    u.est.stats.descargas === 1 && u.est.rc === 11 && foe.est.ag === 460,
    JSON.stringify({ descargas: u.est.stats.descargas, rc: u.est.rc, ag: foe.est.ag }));
}
{
  const u = clonada(), foe = dummy();
  u.est.rc = 12;
  reaccionesEstado(u, foe, {}, true, false, reglas, []);
  probar("triggers aturdir + aturdir_paralizar_exponer sin id de clase",
    u.est.stats.fulguraciones === 1 && u.est.stats.pararrayos === 1
    && u.est.rc === 6 && foe.est.eeContadores.herida === 4
    && foe.est.ps === 4940 && foe.est.ag === 340,
    JSON.stringify({
      fulg: u.est.stats.fulguraciones, par: u.est.stats.pararrayos,
      rc: u.est.rc, herida: foe.est.eeContadores.herida,
      ps: foe.est.ps, ag: foe.est.ag,
    }));
}
{
  const u = clonada(), foe = dummy();
  foe.est.rc = 12;
  aplicarEE(foe, "aturdimiento", 99, reglas, []);
  reaccionRebote(u, foe, "electrico", { trasDefensas: 40 }, reglas, []);
  probar("trigger impacto_electrico_aturdido sin id de clase",
    u.est.stats.rebotes === 1, u.est.stats.rebotes);
}
{
  const u = clonada(), foe = dummy();
  u.est.acciones.ap = true; u.est.acciones.as = true;
  const log = [];
  const actuo = turnoIA(u, foe, reglas, log, 1, [u, foe], 0);
  probar("turnoIA entra al turno genérico por datos sin id de clase",
    !!actuo && log.some(l => /Ataque|Invocación|Chispa|Forma|Golpe|Sobrecarga|Imbuido|Canalización/.test(l)),
    JSON.stringify({ actuo, log: log.slice(0, 6) }));
}

// ── 2. Ejecución por campos de datos (trigger/coste/daño/cargas/escala) ─
{
  const u = unidad(null), foe = dummy();
  foe.est.eeContadores.aturdimiento = 5;
  u.est.rc = 12;
  const ok = usarResistenciaElectrica(u, foe, []);
  probar("instantaneo genérico consume Aturdimiento y da ventaja",
    ok === true && foe.est.eeContadores.aturdimiento === 2
    && u.est.ventajaDef === 2 && u.est.rc === 11,
    JSON.stringify({ ok, cont: foe.est.eeContadores.aturdimiento, v: u.est.ventajaDef, rc: u.est.rc }));
}
{
  const u = unidad(null), foe = dummy();
  u.est.rc = 12;
  ataqueHabilidadTormenta(u, foe, reglas, [], 1, 0, "invocacion_rayo", true);
  probar("escalaRC genérica gasta hasta 3 RC extra", u.est.rc === 6, u.est.rc);
  probar("carga genérica declarada por datos", u.est.sobrecarga === 1 && u.est.stats.cargasGanadas === 1,
    JSON.stringify({ sobrecarga: u.est.sobrecarga, stats: u.est.stats.cargasGanadas }));
}
{
  const u = unidad(null), foe = dummy();
  aplicarEE(foe, "aturdimiento", 99, reglas, []);
  u.est.sobrecarga = 2;
  const ef = perfilHabilidadEfectivo(u, foe, HABILIDADES_TORMENTA.find(h => h.id === "golpe_sobrecarga"), reglas);
  probar("cargas genéricas: perfil 80/70/20 y limpia Aturdimiento",
    ef.perfil.join("/") === "80/70/20" && ef.aturd === 3 && ef.limpiaEE === "aturdimiento",
    JSON.stringify(ef));
}
{
  const u = unidad(null), foe = dummy();
  u.est.rc = 12; u.est.ag = 10;
  probar("recuperaAGPorRC genérico", usarSobrecarga(u, 3, reglas, []) === true
    && u.est.ag === 58 && u.est.rc === 9,
    JSON.stringify({ ag: u.est.ag, rc: u.est.rc }));
}

// ── 3. IA por utilidad y reserva de RC ────────────────────────────────
{
  probar("reserva RC ánima 9 = 6", reservaRC(unidad(9)) === 6, reservaRC(unidad(9)));
  probar("reserva RC ánima 5 = 3", reservaRC(unidad(5)) === 3, reservaRC(unidad(5)));
  probar("reserva RC ánima 0 = 0", reservaRC(unidad(0)) === 0, reservaRC(unidad(0)));
  const u8 = unidad(9); u8.est.rc = 8;
  const u9 = unidad(9); u9.est.rc = 9;
  probar("reserva 6: coste 3 bloqueado con 8 RC", puedeGastarRC(u8, 3, 6) === false);
  probar("reserva 6: coste 3 permitido con 9 RC", puedeGastarRC(u9, 3, 6) === true);
  const u6 = unidad(9); u6.est.rc = 6;
  probar("reserva 6: coste 6 es el propio pago", puedeGastarRC(u6, 6, 6) === true);
}
{
  const u = unidad(9), foe = crearUnidad(crearEnemigo({ az: 3 }), reglas);
  u.est.rc = 12;
  const eleccion = elegirAtaqueUtilidad(u, foe, reglas);
  probar("IA elige ataque por EV (habilidad > normal)",
    eleccion && eleccion.tipo === "habilidad" && eleccion.ev > 0
    && eleccion.prob.pool === u.pj.atrs.TEC,
    JSON.stringify({ tipo: eleccion && eleccion.tipo, id: eleccion && eleccion.h && eleccion.h.id, ev: eleccion && eleccion.ev }));
}

// ── 4. AZ compuesto y azEfectivo ──────────────────────────────────────
{
  const m = crearEnemigoMixto({ psAZ: 1, agAZ: 3, rsAZ: 2, danoAZ: 2, tecAZ: 2 });
  probar("mixto toma PS de AZ1", m.ps === filaAZ(1).ps, m.ps);
  probar("mixto toma AG de AZ3", m.ag === filaAZ(3).ag, m.ag);
  probar("mixto toma RS/daño/TEC de AZ2",
    m.rsTotal === filaAZ(2).rs && m.dano === filaAZ(2).dano && m.tec === filaAZ(2).tec,
    JSON.stringify({ rs: m.rsTotal, dano: m.dano, tec: m.tec }));
  probar("azEfectivo = media aritmética simple", azEfectivo([1, 3, 2, 2, 2]) === 2,
    azEfectivo([1, 3, 2, 2, 2]));
  probar("azEfectivo acepta media ponderada", azEfectivo([1, 3], [1, 3]) === 2.5,
    azEfectivo([1, 3], [1, 3]));
  const d = derivados(m, reglas);
  probar("derivados del mixto usan los stats de origen",
    d.psMax === filaAZ(1).ps && d.agMax === filaAZ(3).ag && d.rsTotal === filaAZ(2).rs,
    JSON.stringify({ ps: d.psMax, ag: d.agMax, rs: d.rsTotal }));
  const base2 = crearEnemigoMixto({});
  probar("mixto por defecto equivale a AZ2",
    base2.ps === filaAZ(2).ps && base2.ag === filaAZ(2).ag
    && base2.rsTotal === filaAZ(2).rs && base2.dano === filaAZ(2).dano
    && base2.tec === filaAZ(2).tec && base2.azEfectivo === 2);
}

// ── 5. RC por daño a PS (acumulado por turno + cap) ───────────────────
{
  const u = unidad(9);
  u.est.rc = 4;
  const foe = dummy();
  aplicarDano(foe, 120, "cortante", reglas, [], u);
  probar("RC por daño acumula 1 por instancia sin acreditar aún",
    u.est.rcPorDano.acum === 1 && u.est.rc === 4,
    JSON.stringify({ acum: u.est.rcPorDano.acum, rc: u.est.rc }));
  inicioTurno(u, reglas, [], 1);
  probar("RC por daño acredita 1 RC por instancia al inicio del turno",
    u.est.stats.rcGanadoPorDano === 1 && u.est.rc === 8,
    JSON.stringify({ ganado: u.est.stats.rcGanadoPorDano, rc: u.est.rc }));
}
{
  const u = unidad(9);
  u.est.rc = 4;
  const foe = dummy();
  for (let i = 0; i < 6; i++) aplicarDano(foe, 1, "cortante", reglas, [], u);
  inicioTurno(u, reglas, [], 1);
  probar("RC por daño sin cap por defecto: 6 instancias = 6 RC",
    u.est.stats.rcGanadoPorDano === 6,
    u.est.stats.rcGanadoPorDano);
}
{
  const u = unidad(9);
  const foe = dummy();
  danoDirecto(u, foe, 60, "electrico", reglas, [], { directoPS: true });
  probar("daño verdadero no genera RC por daño", u.est.rcPorDano.acum === 0, u.est.rcPorDano.acum);
}
{
  const az = crearUnidad(crearEnemigo({ az: 3 }), reglas);
  const foe = dummy();
  aplicarDano(foe, 500, "cortante", reglas, [], az);
  inicioTurno(az, reglas, [], 1);
  probar("RC por daño aplica a AZ: 1 instancia → 1 RC",
    az.est.stats.rcGanadoPorDano === 1 && az.est.rc === 2,
    JSON.stringify({ ganado: az.est.stats.rcGanadoPorDano, rc: az.est.rc }));
}
{
  const az = crearUnidad(crearEnemigo({ az: 3 }), reglas);
  const foe = dummy();
  for (let i = 0; i < 4; i++) aplicarDano(foe, 1, "cortante", reglas, [], az);
  inicioTurno(az, reglas, [], 1);
  probar("RC por daño AZ sin cap por defecto: 4 instancias = 4 RC",
    az.est.stats.rcGanadoPorDano === 4 && az.est.rc === 3,
    JSON.stringify({ ganado: az.est.stats.rcGanadoPorDano, rc: az.est.rc }));
}

// ── 6. 1000 duelos ánima 9 (build de verificación con Pararrayos) vs AZ3 ─
const N = 1000;
const acc = { victorias: 0, derrotas: 0, empates: 0, limite: 0, ful: 0, par: 0, error: null };
for (let i = 0; i < N; i++) {
  semilla(20261111 + i * 7919);
  try {
    const uT = unidad(9, { habilidadesAnima: buildVerif });
    const uE = crearUnidad(crearEnemigo({ az: 3, nombre: "AZ 3 (parejo)" }), reglas);
    const r = duelo(uT, uE, reglas);
    if (r.ganador === uT) acc.victorias++;
    else if (r.ganador === uE) acc.derrotas++;
    else if (r.limite) acc.limite++;
    else acc.empates++;
    acc.ful += uT.est.stats.fulguraciones;
    acc.par += uT.est.stats.pararrayos;
  } catch (e) {
    if (!acc.error) acc.error = e;
  }
}
probar("1000 duelos ánima 9 vs AZ3 sin excepción", !acc.error, acc.error && acc.error.stack);
probar("1000 duelos reparten " + N,
  acc.victorias + acc.derrotas + acc.empates + acc.limite === N, JSON.stringify(acc));
probar("Fulguración > 0 procs", acc.ful > 0, acc.ful);
probar("Pararrayos > 0 procs", acc.par > 0, acc.par);
console.log("\n── 1000 duelos · Tormenta ánima 9 (build de verificación + Pararrayos) vs AZ3 ──");
console.log(`P(win) ${(acc.victorias / N * 100).toFixed(1)}% · derrotas ${(acc.derrotas / N * 100).toFixed(1)}%`
  + ` · empates ${(acc.empates / N * 100).toFixed(1)}% · límite ${(acc.limite / N * 100).toFixed(1)}%`);
console.log(`Fulguración ${(acc.ful / N).toFixed(3)}/duelo · Pararrayos ${(acc.par / N).toFixed(3)}/duelo`);

console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo OK");
process.exit(fallos ? 1 : 0);
