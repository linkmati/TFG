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

const cfgBase = {
  nombre: "Probador",
  clase: "cazador",
  atrs: { FUE: 3, TEC: 4, AGI: 4, CON: 3, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
  poder: 5,
  nivel: 1,
  armaId: "espada",
  escudoId: "sin_escudo",
  armaduraId: "sin_armadura",
  rsSplit: null,
  poderes: ["p_golpe", "p_imbuido"],
};

const cfgEn = { az: 5, ps: null, ag: null, rs: null, dano: null, tec: null, rcTurno: null, blindaje: null, tipoDano: "contundente", aplicaEE: null };

function enDummy(over) {
  return crearEnemigo(Object.assign({ ps: 5000, ag: 500, rs: 0, dano: 0, tec: 0, rcTurno: 0, blindaje: 0, tipoDano: "contundente" }, over || {}));
}
function atkUnidad(tec, over) {
  const cfg = Object.assign(clonar(cfgBase), { atrs: Object.assign({}, cfgBase.atrs, { TEC: tec }) }, over || {});
  return crearUnidad(crearPJ(cfg), reglas);
}
function defEnemigo(over) { return crearUnidad(enDummy(over), reglas); }

const seis = () => { RNG = () => 0.9; };
const cuatros = () => { RNG = () => 0.5; };

seis();
{
  const a = atkUnidad(4), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("4 éxitos espada frontal = 80", r.dano && r.dano.trasDefensas === 80, r.dano && r.dano.trasDefensas);
  probar("tier crítico con 4 éxitos", r.tier === "critico", r.tier);
}
cuatros();
{
  const a = atkUnidad(1), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("1 éxito frontal = 30", r.dano && r.dano.trasDefensas === 30, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(2), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("2 éxitos frontal = 60 (bás+agr)", r.dano && r.dano.trasDefensas === 60, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(3), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("3 éxitos frontal = 60 (crit exige 4)", r.dano && r.dano.trasDefensas === 60, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(1), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin", atras: true }, reglas, "t");
  probar("por la espalda 1 éxito = 50 (bás+crit)", r.dano && r.dano.trasDefensas === 50, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(1), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin", cargado: true }, reglas, "t");
  probar("cargado con 1 éxito = 60 (agr asegurado)", r.dano && r.dano.trasDefensas === 60, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(1), d = defEnemigo();
  d.est.expuesto = true;
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("defensor expuesto con 1 éxito = 80", r.dano && r.dano.trasDefensas === 80, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(0), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("0 éxitos = fallo sin daño", r.dano === null && r.tier === "fallo", r.tier);
}
seis();
{
  const a = atkUnidad(4), d = defEnemigo();
  const r = resolverAtaque(a, d, { defensa: "sin", distancia: 12 }, reglas, "t");
  probar("distancia 12 = −2 éxitos → 60", r.dano && r.dano.trasDefensas === 60, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(4), d = defEnemigo();
  aplicarEE(a, "marca", 99, reglas);
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("marca con 4 éxitos = 60 (crit exige 5)", r.dano && r.dano.trasDefensas === 60, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(4), d = defEnemigo();
  aplicarEE(a, "debilidad", 99, reglas);
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("debilidad reduce a la mitad (40)", r.dano && r.dano.trasDefensas === 40, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(4), d = defEnemigo();
  aplicarEE(d, "herida", 99, reglas);
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("herida del defensor +20 (100)", r.dano && r.dano.trasDefensas === 100, r.dano && r.dano.trasDefensas);
}
{
  const a = atkUnidad(4), d = defEnemigo({ rs: 900 });
  aplicarEE(d, "fractura", 99, reglas);
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("fractura anula RS (80 sin RS)", r.dano && r.dano.trasDefensas === 80, r.dano && r.dano.trasDefensas);
}
cuatros();
{
  const a = atkUnidad(4), d = defEnemigo();
  aplicarEE(a, "terror", 99, reglas);
  const r = resolverAtaque(a, d, { defensa: "sin" }, reglas, "t");
  probar("terror sube el umbral (4s no valen)", r.dano === null && r.tier === "fallo", r.tier);
}
seis();
{
  const a = atkUnidad(1), d = defEnemigo({ tec: 1 });
  const r = resolverAtaque(a, d, { defensa: "esquivar" }, reglas, "t");
  probar("empate seises iguales → choque FUE derriba", r.defendido === true && d.est.derribado === true, JSON.stringify({ def: r.defendido, derr: d.est.derribado }));
}
{
  const a = atkUnidad(1);
  const cfg = Object.assign(clonar(cfgBase), { atrs: Object.assign({}, cfgBase.atrs, { TEC: 3 }) });
  const d = crearUnidad(crearPJ(cfg), reglas);
  const r = resolverAtaque(a, d, { defensa: "desviar" }, reglas, "t");
  probar("desviar defiende y contraataca", r.defendido === true && !!r.contraataque, JSON.stringify({ def: r.defendido, ctr: !!r.contraataque }));
}
{
  const a = atkUnidad(4);
  const cfg = Object.assign(clonar(cfgBase), { atrs: Object.assign({}, cfgBase.atrs, { FUE: 0 }), escudoId: "esc_ligero", rsSplit: { cortante: 0, perforante: 0, contundente: 0, fuego: 0, hielo: 0, electrico: 0, quimico: 0, arcano: 0, psiquico: 0 } });
  const d = crearUnidad(crearPJ(cfg), reglas);
  const r = resolverAtaque(a, d, { defensa: "bloquear" }, reglas, "t");
  probar("escudo en bloqueo fallido añade +5 blindaje (75)", r.dano && r.dano.trasDefensas === 75, r.dano && r.dano.trasDefensas);
}

{
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  const vKO = u.d.psMax + u.d.umbral + u.d.rsSplit.cortante;
  const r = aplicarDano(u, vKO, "cortante", reglas, []);
  probar("KO al llegar a −Umbral", u.est.moribundo && u.est.caido && !u.est.muerto, JSON.stringify({ ps: u.est.ps, umbral: u.d.umbral }));
}
{
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  const vMuerte = u.d.psMax + 2 * u.d.umbral + u.d.rsSplit.cortante + 1;
  aplicarDano(u, vMuerte, "cortante", reglas, []);
  probar("muerte al pasar −2×Umbral", u.est.moribundo && u.est.caido && u.est.muerto, JSON.stringify({ ps: u.est.ps, umbral: u.d.umbral }));
}
{
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  const v = u.d.psMax + u.d.umbral - 1 + u.d.rsSplit.cortante;
  aplicarDano(u, v, "cortante", reglas, []);
  const psAntes = u.est.ps;
  inicioTurno(u, reglas, [], 1);
  const esperado = Math.min(0, psAntes + Math.max(1, Math.round(u.d.umbral * reglas.moribundoRecupPct / 100)));
  probar("moribundo estabiliza por turno", u.est.ps === esperado && u.est.ps > psAntes, JSON.stringify({ antes: psAntes, despues: u.est.ps }));
}
{
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  u.est.derribado = true;
  inicioTurno(u, reglas, [], 1);
  probar("derribado se levanta al inicio del turno", u.est.derribado === false);
}
{
  const r = clonar(reglas);
  r.eeUmbral = 8;
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  aplicarEE(u, "herida", 4, r);
  probar("EE no salta bajo el umbral", !tieneEE(u, "herida"));
  aplicarEE(u, "herida", 4, r);
  probar("EE aplica al alcanzar el umbral", tieneEE(u, "herida") && u.est.eeActivos.herida === r.eeDuracionCiclos, JSON.stringify(u.est.eeActivos));
  aplicarEE(u, "herida", 4, r);
  aplicarEE(u, "herida", 4, r);
  probar("rearplicar extiende duración", u.est.eeActivos.herida === r.eeDuracionCiclos + r.eeRearplicaExtiende, JSON.stringify(u.est.eeActivos));
  inicioTurno(u, r, [], 1);
  probar("EE decae al inicio del turno", u.est.eeActivos.herida === r.eeDuracionCiclos + r.eeRearplicaExtiende - 1, JSON.stringify(u.est.eeActivos));
}
{
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  const ok = aplicarEE(u, "herida", 2, reglas);
  probar("inmunidad por atributo (CON 3 > 2)", ok === false && !tieneEE(u, "herida"));
}

{
  const u = crearUnidad(crearPJ(cfgBase), reglas);
  aplicarEE(u, "rabia", 99, reglas);
  probar("rabia bloquea el uso de poderes", elegirPoder(u, reglas, []) === null);
}

{
  const uF = crearUnidad(crearPJ(Object.assign(clonar(cfgBase), { clase: "fenix" })), reglas);
  probar("Fénix firma Rabia mapea a EE", firmaAplicable(uF) === "rabia", firmaAplicable(uF));
  const uP = crearUnidad(crearPJ(Object.assign(clonar(cfgBase), { clase: "psionico" })), reglas);
  probar("Psiónico firma Rabia mapea a EE", firmaAplicable(uP) === "rabia", firmaAplicable(uP));
}

{
  const partes = repartirUniforme(120, "cortante");
  const suma = TIPOS_DANO_LISTA.reduce((t, k) => t + partes[k], 0);
  probar("repartirUniforme suma el total", suma === 120, suma);
  const ve = valoresEnemigo({ dano: 90 }, reglas);
  probar("reparto de amenaza 2:3:4", ve[0] === 20 && ve[1] === 30 && ve[2] === 40, JSON.stringify(ve));
  probar("blindajeAZ 1 = 40 y 10 = 85", blindajePorAZ(1, reglas) === 40 && blindajePorAZ(10, reglas) === 85);
}

{
  const p = probUmbrales(5, { defExtra: 1 });
  probar("probUmbrales reparte impacto+defensa", Math.abs(p.p.impacto + p.p.defensa - 1) < 1e-9, JSON.stringify(p.p));
  probar("probUmbrales BAS/AGR/CRIT anidados", p.p.agr <= p.p.bas && p.p.crit <= p.p.agr, JSON.stringify(p.p));
  const esp = probUmbrales(5, { defExtra: 1, espalda: true });
  probar("espalda: crítico con ≥1 éxito", esp.p.critCond === 1 && esp.umbrales.crit === 1, JSON.stringify(esp.umbrales));
  const exp = probUmbrales(5, { defExtra: 1, expuesto: true });
  probar("expuesto: Agr/Crit pasan al impactar", exp.p.agrCond === 1 && exp.p.critCond === 1, JSON.stringify(exp.p));
  const dm = danoMedioEnemigo(90, 2, reglas, { defExtra: 1 });
  probar("danoMedio de un impacto ≤ daño MÁX", dm.danoMedio <= 90 && dm.danoMedio >= 0, JSON.stringify(dm));
  probar("modelo de daño medio es v3", DANO_MEDIO_MODELO.flag === "danoMedio-v3", DANO_MEDIO_MODELO.flag);
  probar("routing v3: PS = 2/3 del neto", dm.danoMedioPS === Math.round(dm.danoMedio * 2 / 3),
    JSON.stringify({ medio: dm.danoMedio, ps: dm.danoMedioPS }));
  probar("routing v3: PS + AG = neto", dm.danoMedioPS + dm.danoMedioAG === dm.danoMedio,
    JSON.stringify({ ps: dm.danoMedioPS, ag: dm.danoMedioAG, neto: dm.danoMedio }));
  probar("espalda v3 al 15%", dm.espaldaP === 0.15, dm.espaldaP);
  probar("P(miss) v3 = 1−P(BAS)", Math.abs(dm.pMiss - (1 - dm.pBas)) < 1e-12, dm.pMiss);
  probar("MEDIO v3 mezcla frontal y espalda",
    dm.brutoImpacto >= Math.min(dm.brutoFrontal, dm.brutoEspalda) - 1e-9
    && dm.brutoImpacto <= Math.max(dm.brutoFrontal, dm.brutoEspalda) + 1e-9,
    JSON.stringify({ frontal: dm.brutoFrontal, espalda: dm.brutoEspalda, final: dm.brutoImpacto }));
  const pNormal = probUmbrales(5, { defExtra: 1 });
  const pDef3 = probUmbrales(5, { defExtra: 1, defStatPlus: true });
  probar("defensa Tormenta AGL 3+ sube P(miss)", pDef3.p.miss > pNormal.p.miss,
    JSON.stringify({ normal: pNormal.p.miss, def3: pDef3.p.miss }));
  const rsT = CLASES.find(c => c.id === "tormenta").base.rs;
  const blindT = ARMADURAS.find(a => a.id === "traje_tactico").blindaje.contundente;
  const dNet = danoMedioEnemigo(90, 2, reglas, { defExtra: 1, rsDefensor: rsT, blindajeTipo: blindT });
  probar("RES v3 = ceil(RS/9)", dNet.resEfectiva === Math.ceil(rsT / TIPOS_DANO_LISTA.length),
    JSON.stringify({ res: dNet.resEfectiva, rs: rsT }));
  probar("neto v3 = max(0, bruto − RES − blindaje)",
    dNet.neto === Math.max(0, dNet.brutoImpacto - dNet.resEfectiva - dNet.blindajeTipo),
    JSON.stringify({ neto: dNet.neto, bruto: dNet.brutoImpacto, res: dNet.resEfectiva, blind: dNet.blindajeTipo }));
  const filasV3 = AMENAZAS.filter(f => {
    const r = danoMedioEnemigo(f.dano, f.tec, reglas, {
      defExtra: 1, defStatPlus: true, rsDefensor: rsT, blindajeTipo: blindT,
    });
    return r.danoMedio !== f.danoMedio || r.danoMedioPS !== f.danoMedioPS;
  });
  probar("AMENAZAS guardan danoMedio/danoMedioPS v3", filasV3.length === 0,
    JSON.stringify(filasV3.map(f => f.az)));
}

semilla(1234);
{
  const a = crearUnidad(crearPJ(cfgBase), reglas);
  const d = crearUnidad(enDummy({ ps: 400, ag: 150, rs: 100, dano: 120, tec: 4 }), reglas);
  const r = duelo(a, d, reglas);
  probar("duelo termina con resultado", r.ciclo >= 1 && !!(r.ganador || r.empate || r.limite), JSON.stringify({ ciclo: r.ciclo, limite: r.limite }));
}
{
  const ab = autoBatalla(cfgBase, cfgEn, reglas, 100, 42);
  probar("autoBatalla reparte 100 duelos", ab.victorias + ab.derrotas + ab.empates + ab.limite === 100, JSON.stringify(ab));
  probar("autoBatalla paga RC de poderes de ataque", ab.rcGastado > 0, ab.rcGastado);
}
{
  const mc = monteCarlo(cfgBase, cfgEn, { distancia: 0, defensa: "auto" }, reglas, 2000, 7);
  const total = mc.pctDefendido + mc.pctFallos + mc.pctBasico + mc.pctAgravado + mc.pctCritico;
  probar("monteCarlo reparte 100% de resultados", Math.abs(total - 100) < 0.01, total);
}

console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo OK");
process.exit(fallos ? 1 : 0);
