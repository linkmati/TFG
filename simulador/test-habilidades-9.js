/* test-habilidades-9.js — verifica habilidades_9.js contra el contrato de motor.js.
 *
 * Uso: node test-habilidades-9.js
 */
"use strict";

const fs = require("fs");
const vm = require("vm");
const base = __dirname + "/";

vm.runInThisContext(fs.readFileSync(base + "datos.js", "utf8"), { filename: "datos.js" });
vm.runInThisContext(fs.readFileSync(base + "motor.js", "utf8"), { filename: "motor.js" });

const tormentaAntes = JSON.stringify(typeof HABILIDADES_TORMENTA !== "undefined" ? HABILIDADES_TORMENTA : null);

vm.runInThisContext(fs.readFileSync(base + "habilidades_9.js", "utf8"), { filename: "habilidades_9.js" });

let fallos = 0;
function probar(nombre, cond, extra) {
  if (cond) console.log("ok    " + nombre);
  else { fallos++; console.log("FALLA " + nombre + (extra != null ? " → " + extra : "")); }
}

const ESPERADO = {
  CAZADOR:    { id: "cazador",    hab: 7,  rasgos: 9 },
  DESTRUCTOR: { id: "destructor", hab: 9,  rasgos: 6 },
  GUARDIAN:   { id: "guardian",   hab: 13, rasgos: 3 },
  CRONOMANTE: { id: "cronomante", hab: 13, rasgos: 4 },
  FUTURISTA:  { id: "futurista",  hab: 13, rasgos: 4 },
  CHAMAN:     { id: "chaman",     hab: 9,  rasgos: 8 },
  SEGADOR:    { id: "segador",    hab: 12, rasgos: 6 },
  ABERRANTE:  { id: "aberrante",  hab: 11, rasgos: 6 },
  VELOCISTA:  { id: "velocista",  hab: 10, rasgos: 6 },
};

const TRIGGERS = ["esquivar_cac", "aturdir", "aturdir_paralizar_exponer",
  "impacto_electrico_aturdido", "instantaneo"];
const EES = ["vulnerabilidad", "marca", "herida", "debilidad", "paralisis",
  "fractura", "invocacion", "terror", "aturdimiento", "cansancio", "rabia"];
const TIPOS = ["contundente", "cortante", "perforante", "fuego", "hielo",
  "electrico", "quimico", "arcano", "psiquico", "verdadero"];

probar("datos.js expone CLASES", typeof CLASES !== "undefined" && Array.isArray(CLASES) && CLASES.length > 0);
probar("motor.js expone resolverAtaque", typeof resolverAtaque === "function");
probar("motor.js expone statsFromPts", typeof statsFromPts === "function");

if (typeof HABILIDADES_9_POR_CLASE === "undefined") {
  console.log("FALLA habilidades_9.js no expone HABILIDADES_9_POR_CLASE");
  process.exit(1);
}

probar("las 9 clases están en HABILIDADES_9_POR_CLASE",
  Object.keys(HABILIDADES_9_POR_CLASE).length === 9,
  Object.keys(HABILIDADES_9_POR_CLASE).join(","));

const eesVistas = new Set();
for (const [clave, exp] of Object.entries(ESPERADO)) {
  const arr = globalThis["HABILIDADES_" + clave];
  const pas = globalThis["PASIVAS_" + clave];
  const kit = HABILIDADES_9_POR_CLASE[exp.id];

  probar(clave + ": HABILIDADES_" + clave + " es array", Array.isArray(arr));
  probar(clave + ": PASIVAS_" + clave + " es array", Array.isArray(pas));
  probar(clave + ": kit en HABILIDADES_9_POR_CLASE", !!kit);
  if (!arr || !pas || !kit) continue;

  probar(clave + ": " + exp.hab + " habilidades", arr.length === exp.hab, arr.length);
  probar(clave + ": " + exp.rasgos + " rasgos", pas.length === exp.rasgos, pas.length);
  probar(clave + ": arrays del kit son los globales", kit.habilidades === arr && kit.pasivas === pas);

  const ids = new Set();
  const nombres = new Set();
  let ataques = 0;
  for (const h of arr.concat(pas)) {
    probar(clave + "/" + h.id + ": id único", !ids.has(h.id), h.id);
    ids.add(h.id);
    probar(clave + "/" + h.id + ": nombre no vacío", typeof h.nombre === "string" && h.nombre.trim().length > 0);
    nombres.add(h.nombre);
    probar(clave + "/" + h.id + ": categoría válida", ["nativa", "t1", "t2", "t3"].indexOf(h.cat) >= 0, h.cat);
    if (h.coste) {
      const rc = h.coste.rc;
      const rcN = Array.isArray(rc) ? rc[0] : rc;
      probar(clave + "/" + h.id + ": RC 0-6", rcN == null || (rcN >= 0 && rcN <= 6), JSON.stringify(h.coste));
      probar(clave + "/" + h.id + ": AP/AS <= 2",
        (h.coste.ap == null || h.coste.ap <= 2) && (h.coste.as == null || h.coste.as <= 2),
        JSON.stringify(h.coste));
    }
    if (h.trigger) {
      probar(clave + "/" + h.id + ": trigger válido", TRIGGERS.indexOf(h.trigger) >= 0, h.trigger);
    }
    if (h.aplicaEE) {
      probar(clave + "/" + h.id + ": EE de firma", EES.indexOf(h.aplicaEE) >= 0, h.aplicaEE);
      eesVistas.add(h.aplicaEE);
    }
    if (h.dano) {
      const d = h.dano;
      const okPerfil = d.plano != null
        ? d.plano > 0
        : (d.bas != null && d.agr != null && d.crit != null &&
           d.bas >= 0 && d.agr >= 0 && d.crit >= 0 && (d.bas + d.agr + d.crit) > 0);
      probar(clave + "/" + h.id + ": perfil de daño válido", okPerfil, JSON.stringify(d));
      probar(clave + "/" + h.id + ": tipo de daño válido", TIPOS.indexOf(d.tipo || h.tipoDano) >= 0, d.tipo);
      ataques++;
    }
    if (h.pasiva) probar(clave + "/" + h.id + ": pasiva sin acción", h.activa === false);
    else probar(clave + "/" + h.id + ": activa o reacción declarada",
      h.activa === true || h.instant === true || !!h.trigger);
    probar(clave + "/" + h.id + ": efecto documentado", typeof h.efecto === "string" && h.efecto.length > 0, h.efecto);
  }
  probar(clave + ": al menos un ataque activo", ataques > 0, ataques);
  probar(clave + ": ids de habilidad únicos", new Set(arr.map((h) => h.id)).size === arr.length);
  probar(clave + ": nombres únicos", new Set(arr.map((h) => h.nombre)).size === arr.length);
}

for (const ee of ["marca", "herida", "debilidad", "paralisis", "fractura", "invocacion", "terror", "vulnerabilidad"]) {
  probar("firma EE representada: " + ee, eesVistas.has(ee));
}

probar("validarHabilidades9 sin errores",
  typeof validarHabilidades9 === "function" && validarHabilidades9().length === 0,
  typeof validarHabilidades9 === "function" ? validarHabilidades9().join(" | ") : "no existe");

probar("HABILIDADES_TORMENTA intacta (datos.js no mutado)",
  JSON.stringify(typeof HABILIDADES_TORMENTA !== "undefined" ? HABILIDADES_TORMENTA : null) === tormentaAntes);

for (const [clave, exp] of Object.entries(ESPERADO)) {
  const clase = CLASES.find((c) => c.id === exp.id);
  const kit = HABILIDADES_9_POR_CLASE[exp.id];
  probar(clave + ": CLASES parcheada", !!clase && clase.habilidades === kit.habilidades && clase.pasivas === kit.pasivas);
  probar(clave + ": flag habilidades9", !!clase && clase.habilidades9 === true);
  if (clase && kit) {
    const ref = statsFromPts(clase.pts.ps, clase.pts.rs, clase.pts.ag, clase.pts.rc);
    probar(clave + ": stats canónicas docs/08",
      JSON.stringify(kit.statsCanonicos) === JSON.stringify(ref),
      JSON.stringify(kit.statsCanonicos) + " vs " + JSON.stringify(ref));
  }
}

probar("constraints de motor documentados",
  CONSTRAINTS_9 && CONSTRAINTS_9.arma.bas === 30 && CONSTRAINTS_9.arma.agr === 45 &&
  CONSTRAINTS_9.arma.crit === 60 && CONSTRAINTS_9.blindaje === 10);

probar("initiativa seises documentada", CONSTRAINTS_9 && CONSTRAINTS_9.iniciativa === "seises");

// ── Fixes del review: EE, gates de Ánima, triggers y daño plano ───────
for (const [clave, exp] of Object.entries(ESPERADO)) {
  const clase = CLASES.find((c) => c.id === exp.id);
  const kit = HABILIDADES_9_POR_CLASE[exp.id];
  probar(clave + ": base/anima habilitan modo Ánima",
    !!clase && !!clase.base && !!clase.anima && esModoAnima({ clase, anima: 0, enemigo: false }),
    JSON.stringify(clase && { base: clase.base, gates: clase.anima && clase.anima.gates }));
  probar(clave + ": gates T2=4 y T3=9",
    !!clase && clase.anima.gates.t2 === 4 && clase.anima.gates.t3 === 9,
    clase && JSON.stringify(clase.anima.gates));
  const h2 = kit.habilidades.find((h) => h.cat === "t2");
  const h3 = kit.habilidades.find((h) => h.cat === "t3");
  if (h2) probar(clave + ": T2 bloqueada en Ánima 3 y abierta en 4",
    !habilidadDesbloqueada(h2, 3, clase) && habilidadDesbloqueada(h2, 4, clase), h2.id);
  if (h3) probar(clave + ": T3 bloqueada en Ánima 8 y abierta en 9",
    !habilidadDesbloqueada(h3, 8, clase) && habilidadDesbloqueada(h3, 9, clase), h3.id);
}

// Las EE fuera de datos.js (vulnerabilidad/invocacion) se normalizan a la
// EES canónica y claseEEde resuelve las firmas de las 9 clases.
const reglas9 = JSON.parse(JSON.stringify(REGLAS_DEF));
const atrs9 = { FUE: 3, TEC: 4, AGI: 5, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 };
const unidadChaman = crearUnidad(crearPJ({
  nombre: "Chamán test", clase: "chaman", atrs: atrs9, poder: 5, nivel: 1,
  armaId: "espada", escudoId: "sin_escudo", armaduraId: "traje_tactico", poderes: [],
}), reglas9);
const foe9 = crearUnidad(crearEnemigo({ az: 3, nombre: "AZ 3" }), reglas9);
const hFirma = { dano: { tipo: "psiquico", bas: 30, agr: 45, crit: 60 }, ee: { id: "vulnerabilidad", pot: 2 }, coste: { rc: 1 } };
const efFirma = perfilHabilidadEfectivo(unidadChaman, foe9, hFirma, reglas9);
probar("perfilHabilidadEfectivo lee h.ee y normaliza vulnerabilidad→herida",
  efFirma.ee === "herida" && efFirma.eePot === 2, JSON.stringify({ ee: efFirma.ee, pot: efFirma.eePot }));
probar("claseEEde no mapea Invocación→marca",
  claseEEde({ pj: { clase: { firma: "Invocación" } } }) === null);

// Instantáneos sin efecto ejecutable no deben pagar RC (gasto fantasma).
const caverna = HABILIDADES_9_POR_CLASE.chaman.habilidades.find((h) => h.id === "caverna");
const rcAntes = unidadChaman.est.rc;
const disparadoFantasma = ejecutarTrigger(unidadChaman, foe9, caverna, "instantaneo", {}, reglas9, []);
probar("caverna no dispara ni quema RC", disparadoFantasma === false && unidadChaman.est.rc === rcAntes,
  JSON.stringify({ disparadoFantasma, rc: unidadChaman.est.rc }));

// Palmada Sónica y Caverna ya no se parsean como reacciones: son activas.
const palmada = HABILIDADES_9_POR_CLASE.destructor.habilidades.find((h) => h.id === "palmada_sonica");
probar("palmada_sonica activa sin trigger falso", !!palmada && palmada.activa === true && !palmada.trigger,
  palmada && JSON.stringify({ activa: palmada.activa, trigger: palmada.trigger }));
probar("caverna activa sin trigger instantáneo", !!caverna && caverna.activa === true && !caverna.trigger,
  caverna && JSON.stringify({ activa: caverna.activa, trigger: caverna.trigger }));

// Daño plano: todas las entradas planas son activas y ejecutables.
const planas = [];
for (const kit of Object.values(HABILIDADES_9_POR_CLASE)) {
  for (const h of kit.habilidades) if (h.dano && h.dano.plano != null) planas.push(h);
}
probar("hay habilidades de daño plano", planas.length > 0, planas.length);
probar("daño plano activo y sin trigger",
  planas.every((h) => h.activa === true && !h.trigger),
  planas.filter((h) => !h.activa || h.trigger).map((h) => h.id).join(","));
{
  const hPlano = {
    id: "test_plano", nombre: "Test Plano", activa: true, tipoDano: "psiquico",
    dano: { tipo: "psiquico", plano: 50 }, coste: { rc: 0 },
    ee: { id: "invocacion", pot: 1 },
  };
  unidadChaman.est.acciones.ap = true;
  const rPlano = ejecutarAtaqueHabilidad(unidadChaman, foe9, hPlano, reglas9, []);
  probar("daño plano ejecutable", !!rPlano && (rPlano.aAG + rPlano.aPS) > 0,
    JSON.stringify(rPlano && { aAG: rPlano.aAG, aPS: rPlano.aPS }));
  probar("Invocación no aplica Marca en ejecución",
    !(foe9.est.eeContadores.marca > 0) && !tieneEE(foe9, "marca"),
    JSON.stringify(foe9.est.eeContadores));
}

console.log(fallos === 0 ? "\nTODO OK" : "\n" + fallos + " FALLOS");
process.exit(fallos === 0 ? 0 : 1);
