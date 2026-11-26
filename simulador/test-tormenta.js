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
const cfgTormenta = {
  nombre: "Tormenta", clase: "tormenta", atrs, poder: 5, nivel: 1,
  armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico",
  poderes: [],
};
const cfgCazador = {
  nombre: "Cazador", clase: "cazador", atrs, poder: 5, nivel: 1,
  armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico",
  poderes: [],
};
const seis = () => { RNG = () => 0.9; };
const dummy = (over) => crearUnidad(crearEnemigo(Object.assign({
  ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0,
  tipoDano: "contundente",
}, over || {})), reglas);

seis();
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  probar("TORMENTA PS 200", u.d.psMax === 200, u.d.psMax);
  probar("TORMENTA AG 120", u.d.agMax === 120, u.d.agMax);
  probar("TORMENTA RC 12", u.d.rcMax === 12, u.d.rcMax);
  probar("TORMENTA RS eléctrica 40", u.d.rsSplit.electrico === 40, u.d.rsSplit.electrico);
  probar("TORMENTA perfil nativo suma 80", u.d.rsPerfilTotal === 80, u.d.rsPerfilTotal);
  probar("TORMENTA recup AG 12", u.d.recup === 12, u.d.recup);
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  u.est.rc = 12; u.est.ag = 10;
  probar("Sobrecarga 3 RC recupera 4 rec AG", usarSobrecarga(u, 3, reglas, []) === true && u.est.ag === 58 && u.est.rc === 9, JSON.stringify({ ag: u.est.ag, rc: u.est.rc }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  usarImbuido(u, []);
  const r = resolverAtaque(u, d, { defensa: "sin", aplicaEE: "aturdimiento" }, reglas, "t");
  probar("Imbuido consume 1 RC y suma +40", u.est.rc === 11 && u.est.buffs.imbuidoElectrico === undefined && r.dano && r.dano.trasDefensas === 120, JSON.stringify({ rc: u.est.rc, dano: r.dano && r.dano.trasDefensas }));
  probar("Imbuido aplica Aturdimiento", (d.est.eeContadores.aturdimiento || 0) >= 1, d.est.eeContadores.aturdimiento);
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  u.est.rc = 12;
  probar("Canalización Magnética 1 RC = 2 Refuerzo", usarCanalizacion(u, 1, []) === true && u.est.refuerzoEstado === 2 && u.est.rc === 11, JSON.stringify({ ref: u.est.refuerzoEstado, rc: u.est.rc }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  d.est.eeContadores.aturdimiento = 5;
  probar("Resistencia Eléctrica 3→2 contadores", usarResistenciaElectrica(u, d, []) === true && d.est.eeContadores.aturdimiento === 2 && u.est.ventajaDef === 2 && u.est.rc === 11, JSON.stringify({ cont: d.est.eeContadores.aturdimiento, v: u.est.ventajaDef }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  u.est.rc = 12;
  usarHipercarga(u, []);
  probar("Hipercarga: 3 RC, AP extra y Aguante gratis", u.est.rc === 9 && u.est.acciones.apExtra === true && u.est.buffs.aguanteGratis === true);
  aplicarDano(u, 100, "contundente", reglas, []);
  probar("Hipercarga castigo: AG 0, Expuesto, Vuln 6", u.est.ag === 0 && u.est.expuesto === true && u.est.eeContadores.herida === 6, JSON.stringify({ ag: u.est.ag, exp: u.est.expuesto, vuln: u.est.eeContadores.herida }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  usarFormaTormenta(u, d, []);
  probar("Forma Tormenta: 6 RC, +20 daño y +2 EE", u.est.rc === 6 && u.est.buffs.bonoDano === 20 && u.est.buffs.bonoEEPot === 2);
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  reaccionDescarga(u, d, {}, reglas, []);
  probar("Descarga tras esquiva: 1 RC, 40 daño, Aturd 1", u.est.rc === 11 && d.est.ag === 460 && (d.est.eeContadores.aturdimiento || 0) === 1, JSON.stringify({ rc: u.est.rc, ag: d.est.ag, at: d.est.eeContadores.aturdimiento }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  reaccionesEstado(u, d, {}, true, false, reglas, []);
  probar("Fulguración + Pararrayos al aturdir", u.est.rc === 6 && d.est.eeContadores.herida === 4 && d.est.ps === 4940 && d.est.ag === 340, JSON.stringify({ rc: u.est.rc, vuln: d.est.eeContadores.herida, ps: d.est.ps, ag: d.est.ag }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12; u.est.sobrecarga = 2;
  aplicarEE(d, "aturdimiento", 99, reglas, []);
  const antes = d.est.ag;
  ataqueHabilidadTormenta(u, d, reglas, [], 1, 0, "golpe_sobrecarga", true);
  probar("Golpe Sobrecarga usa perfil 80/70/20 y limpia Aturdimiento", antes - d.est.ag === 170 && !tieneEE(d, "aturdimiento"), JSON.stringify({ dano: antes - d.est.ag, aturdido: tieneEE(d, "aturdimiento") }));
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  ataqueHabilidadTormenta(u, d, reglas, [], 1, 0, "chispa", true);
  probar("Chispa aplica Aturdimiento 3 si el objetivo no está aturdido", (d.est.eeContadores.aturdimiento || 0) === 3, d.est.eeContadores.aturdimiento);
}
{
  const u = crearUnidad(crearPJ(cfgTormenta), reglas);
  const d = dummy();
  u.est.rc = 12;
  ataqueHabilidadTormenta(u, d, reglas, [], 1, 0, "invocacion_rayo", true);
  probar("Invocación Rayo escala hasta 3 RC extra", u.est.rc === 6, u.est.rc);
}

// ── Duelo 1000: Tormenta vs Cazador (clase base existente) ──────────────
const N = 1000;
const acc = {
  victorias: 0, derrotas: 0, empates: 0, limite: 0, ciclos: 0,
  danoT: 0, danoC: 0, psT: 0, rcT: 0, aturdidos: 0, rebotes: 0,
  fulguraciones: 0, pararrayos: 0, descargas: 0, sobrecargas: 0, cargas: 0,
};
let primerError = null;
for (let i = 0; i < N; i++) {
  semilla(20261110 + i * 7919);
  try {
    const uT = crearUnidad(crearPJ(cfgTormenta), reglas);
    const uC = crearUnidad(crearPJ(cfgCazador), reglas);
    const r = duelo(uT, uC, reglas);
    if (r.ganador === uT) acc.victorias++;
    else if (r.ganador === uC) acc.derrotas++;
    else if (r.limite) acc.limite++;
    else acc.empates++;
    acc.ciclos += r.ciclo;
    acc.danoT += uT.est.stats.danoInfligido;
    acc.danoC += uC.est.stats.danoInfligido;
    acc.psT += uT.est.ps / uT.d.psMax * 100;
    acc.rcT += uT.est.stats.rcGastado;
    acc.aturdidos += uT.est.stats.aturdidos;
    acc.rebotes += uT.est.stats.rebotes;
    acc.fulguraciones += uT.est.stats.fulguraciones;
    acc.pararrayos += uT.est.stats.pararrayos;
    acc.descargas += uT.est.stats.descargas;
    acc.sobrecargas += uT.est.stats.sobrecargas;
    acc.cargas += uT.est.stats.cargasGanadas;
  } catch (e) {
    if (!primerError) primerError = e;
  }
}
probar("1000 duelos Tormenta vs Cazador sin excepción", !primerError, primerError && primerError.stack);
const pct = n => (n / N * 100).toFixed(1) + "%";
const avg = n => (n / N).toFixed(2);
console.log("\n── Duelo 1000 · Tormenta vs Cazador ──");
console.log("Victorias Tormenta: " + pct(acc.victorias) + " · Derrotas: " + pct(acc.derrotas) + " · Empates: " + pct(acc.empates) + " · Límite: " + pct(acc.limite));
console.log("Ciclos medios: " + avg(acc.ciclos) + " · PS restante Tormenta: " + avg(acc.psT) + "%");
console.log("Daño medio Tormenta: " + avg(acc.danoT) + " · Daño medio Cazador: " + avg(acc.danoC));
console.log("RC gastado: " + avg(acc.rcT) + " · Aturdimientos: " + avg(acc.aturdidos) + " · Rebotes: " + avg(acc.rebotes));
console.log("Fulguración: " + avg(acc.fulguraciones) + " · Pararrayos: " + avg(acc.pararrayos) + " · Descarga: " + avg(acc.descargas) + " · Sobrecarga: " + avg(acc.sobrecargas) + " · Cargas: " + avg(acc.cargas));

console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo OK");
process.exit(fallos ? 1 : 0);
