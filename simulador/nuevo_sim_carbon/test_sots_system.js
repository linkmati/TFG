/* test_sots_system.js — Fase 4 · paridad `systems/sots/` vs stack legacy.
 *
 * Invariantes:
 *   · Importar systems/sots no muta CLASES, ATRS ni HABILIDADES_9_POR_CLASE.
 *   · Datos, clases, 9 kits base (97+52) y overlay Carbono (248 parches)
 *     son deepStrictEqual al stack legacy datos.js + habilidades_9.js +
 *     habilidades_9_carbon.js.
 *   · El contexto standalone ({ carbon: true }) reproduce CLASES hidratadas
 *     sin cargar datos.js ni habilidades_9.js.
 *   · HABILIDADES_TORMENTA queda intacta y congelada en la copia canónica.
 */
const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = __dirname;

let ok = 0;
let fallos = 0;
function check(nombre, fn) {
  try { fn(); ok++; console.log("ok    " + nombre); }
  catch (e) {
    fallos++;
    console.log("FALLA " + nombre + " → " + e.message);
  }
}
function seccion(t) { console.log("\n── " + t + " ──"); }
function sha(v) { return crypto.createHash("sha256").update(JSON.stringify(v)).digest("hex"); }

// Goldens fijados antes de Fase 4 (stack legacy de 4 archivos).
const SHA_KITS_BASE = "ff97e65fe14db0e473e8cd162f93a3e5c77212c063c955b716a54f4e592fc0a9";
const SHA_KITS_CARBON = "46894f4258bdc84eb44689c04415ec7d095de4cefeb28cd05ecb1757b4125a92";
const SHA_PARCHES = "a2fc917deec32cdbe02c0512208ada6cd0991f1ead44def78556bc093ab87c90";
const SHA_CAPACIDADES = "963e5b3221d9d63277fc6770a5b592017317f9f6104b91dd7c61b1b50ce05c77";
const SHA_CLASES_CARBON = "3ba9c782b8c5c4fe4dfd5282d1d833d3dbd65292f0b3d6a326db79e596e8eb7c";

const antes = {
  CLASES: globalThis.CLASES,
  ATRS: globalThis.ATRS,
  KITS: globalThis.HABILIDADES_9_POR_CLASE,
};
const SOTS = require("./systems/sots/index.js");
const SOTS_CORE_FILES = SOTS.SOTS_CORE_FILES;

function ctxLegacy(carbon) {
  const ctx = { console };
  vm.createContext(ctx);
  for (const f of SOTS_CORE_FILES) {
    vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
  }
  for (const f of ["datos.js", "habilidades_9.js"]) {
    vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
  }
  if (carbon) {
    vm.runInContext(fs.readFileSync(path.join(DIR, "habilidades_9_carbon.js"), "utf8"),
      ctx, { filename: "habilidades_9_carbon.js" });
  }
  return ctx;
}
function snap(ctx, expr) { return JSON.parse(vm.runInContext("JSON.stringify(" + expr + ")", ctx)); }

// ── 1. Aislamiento UMD y datos ─────────────────────────────────────────
seccion("UMD y datos canónicos");
check("importar systems/sots no muta globales legacy", () => {
  assert.strictEqual(globalThis.CLASES, antes.CLASES);
  assert.strictEqual(globalThis.ATRS, antes.ATRS);
  assert.strictEqual(globalThis.HABILIDADES_9_POR_CLASE, antes.KITS);
  assert.ok(SOTS.SOTS_FILES.length >= 20, "manifiesto incompleto");
  for (const f of SOTS.SOTS_FILES) assert.ok(fs.existsSync(path.join(DIR, "systems/sots", f)), f);
});
check("doble evaluación vm es idempotente y sin efectos en CLASES", () => {
  const ctx = { console };
  vm.createContext(ctx);
  for (let vuelta = 0; vuelta < 2; vuelta++) {
    for (const f of SOTS_CORE_FILES) {
      vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx, { filename: f });
    }
  }
  assert.strictEqual(vm.runInContext("typeof CLASES", ctx), "undefined");
  assert.strictEqual(vm.runInContext("typeof SOTS_SYS_HAB_CARBON", ctx), "object");
});

const legDatosCtx = { console };
vm.createContext(legDatosCtx);
vm.runInContext(fs.readFileSync(path.join(DIR, "datos.js"), "utf8"), legDatosCtx, { filename: "datos.js" });
const legDatos = snap(legDatosCtx, "CLASES");
const leg = ctxLegacy(false);
const legData = snap(leg, `({
  ATRS, ATRS_NOMBRE, TIPOS_DANO, EES, PODERES, ANIMA_ECS, ANIMA_ECS_MAX,
  DANO_MEDIO_MODELO, AMENAZAS, REGLAS_DEF, CONFIG_DEF, ARMAS, ESCUDOS,
  ARMADURAS, CLASES, HABILIDADES_9_POR_CLASE, HABILIDADES_TORMENTA, PASIVAS_TORMENTA,
  TORMENTA_KIT_ANIMA, TORMENTA_RC_ANIMA, TORMENTA_BUILDS_ANIMA, TORMENTA_ANIMA
})`);
const D = SOTS.datos;
const C = SOTS.clases;
const H = SOTS.habilidades;

check("datos: ATRS/ATRS_NOMBRE deepStrictEqual", () => {
  assert.deepStrictEqual(D.ATRS, legData.ATRS);
  assert.deepStrictEqual(D.ATRS_NOMBRE, legData.ATRS_NOMBRE);
  assert.deepStrictEqual(D.ATRS_CARBON, legData.ATRS.filter(a => a !== "POD"));
});
check("datos: tipos, EES, PODERES, ANIMA_ECS deepStrictEqual", () => {
  assert.deepStrictEqual(D.TIPOS_DANO, legData.TIPOS_DANO);
  assert.deepStrictEqual(D.EES, legData.EES);
  assert.deepStrictEqual(D.PODERES, legData.PODERES);
  assert.deepStrictEqual(D.ANIMA_ECS, legData.ANIMA_ECS);
  assert.deepStrictEqual(D.ANIMA_ECS_MAX, legData.ANIMA_ECS_MAX);
  assert.deepStrictEqual(D.DANO_MEDIO_MODELO, legData.DANO_MEDIO_MODELO);
});
check("datos: equipo, amenazas y reglas deepStrictEqual", () => {
  // datos.js (legacy, congelado) sigue siendo el prefijo exacto de ambos
  // catálogos: systems/sots sólo AÑADE equipo de kit al final.
  assert.deepStrictEqual(D.ARMAS.slice(0, legData.ARMAS.length), legData.ARMAS);
  assert.deepStrictEqual(D.ARMADURAS.slice(0, legData.ARMADURAS.length), legData.ARMADURAS);
  // Fase 7: 9 armas de kit + 3 armaduras de kit + 10 kits de equipo Carbono.
  const armasKit = D.ARMAS.slice(legData.ARMAS.length);
  assert.deepStrictEqual(armasKit.map(a => a.id), [
    "kit1_arma_ps", "kit1_arma_ag", "kit2_arma_ps", "kit2_arma_ag",
    "kit3_arma_ps", "kit3_arma_ag", "kit4_arma_ps", "kit4_arma_ag", "desarmado_ps",
  ]);
  const armadurasKit = D.ARMADURAS.slice(legData.ARMADURAS.length);
  assert.deepStrictEqual(armadurasKit.map(a => a.id), [
    "kit_armadura_media", "kit_armadura_grande", "kit_armadura_gigante",
  ]);
  assert.deepStrictEqual(armadurasKit.map(a => a.rsPool), [50, 80, 120]);
  assert.strictEqual(D.KITS_EQUIPO_CARBON.length, 10);
  assert.deepStrictEqual(D.KITS_EQUIPO_CARBON.map(k => k.id), [
    "kit1_ps", "kit1_ag", "kit2_ps", "kit2_ag", "kit3_ps",
    "kit3_ag", "kit4_ps", "kit4_ag", "kit5_ps", "kit5_ag",
  ]);
  assert.deepStrictEqual(D.ESCUDOS, legData.ESCUDOS);
  assert.deepStrictEqual(D.AMENAZAS, legData.AMENAZAS);
  assert.deepStrictEqual(D.REGLAS_DEF, legData.REGLAS_DEF);
  assert.deepStrictEqual(D.CONFIG_DEF, legData.CONFIG_DEF);
  assert.strictEqual(D.AZ20.length, 20);
  assert.deepStrictEqual(D.aFormatoAmenazaMotor(D.AZ20[0]), {
    az: 1, ps: 300, ag: 175, rs: 200, tec: 4, dano: 220,
    danoMedio: 0, danoMedioPS: 0, rcTurno: 1,
  });
});
check("datos: crearReglasCarbon idéntico y sin mutar REGLAS_DEF", () => {
  const r = D.crearReglasCarbon(D.REGLAS_DEF);
  assert.strictEqual(r.modoCarbon, true);
  assert.strictEqual(r.eeUmbral, 6);
  assert.strictEqual(r.penalizacionAS, 2);
  assert.strictEqual(r.rejillaCarbon.ancho, 12);
  assert.strictEqual(D.REGLAS_DEF.modoCarbon, undefined);
  assert.deepStrictEqual(D.TERRENOS_CARBON, {
    normal: { coste: 1, cobertura: false },
    dificil: { coste: 2, cobertura: false },
    cobertura: { coste: 1, cobertura: true },
    bloqueado: { coste: Infinity, cobertura: false },
  });
});

// ── 2. Clases y Tormenta ───────────────────────────────────────────────
seccion("Clases y Tormenta");
check("catalogo: CLASES_BASE y tablas Tormenta deepStrictEqual", () => {
  assert.deepStrictEqual(C.CLASES_BASE, legDatos);
  assert.strictEqual(C.CLASES_BASE.length, 22);
  assert.deepStrictEqual(C.TORMENTA_KIT_ANIMA, legData.TORMENTA_KIT_ANIMA);
  assert.deepStrictEqual(C.TORMENTA_RC_ANIMA, legData.TORMENTA_RC_ANIMA);
  assert.deepStrictEqual(C.TORMENTA_BUILDS_ANIMA, legData.TORMENTA_BUILDS_ANIMA);
  assert.deepStrictEqual(C.TORMENTA_ANIMA, legData.TORMENTA_ANIMA);
});
check("builders: prepararKitBase reproduce el kit legacy", () => {
  for (const id of C.CLASES_ORDEN) {
    const kit = JSON.parse(JSON.stringify(H.HABILIDADES_9_POR_CLASE[id]));
    C.prepararKitBase(kit, id);
    assert.deepStrictEqual(kit, legData.HABILIDADES_9_POR_CLASE[id]);
  }
});
check("builders: gates T1 sólo en Carbono", () => {
  const base = JSON.parse(JSON.stringify(H.HABILIDADES_9_POR_CLASE.cazador));
  C.prepararKitBase(base, "cazador");
  assert.strictEqual(base.anima.gates.t1, undefined);
  const carb = JSON.parse(JSON.stringify(H.HABILIDADES_9_POR_CLASE.cazador));
  C.prepararKitCarbon(carb, "cazador");
  assert.deepStrictEqual(carb.anima.gates, { t1: 1, t2: 4, t3: 9 });
});
check("tormenta: copia canónica congelada y clon independiente", () => {
  assert.deepStrictEqual(H.HABILIDADES_TORMENTA, legData.HABILIDADES_TORMENTA);
  assert.deepStrictEqual(H.PASIVAS_TORMENTA, legData.PASIVAS_TORMENTA);
  const esFria = v => !v || typeof v !== "object" || (Object.isFrozen(v) && Object.keys(v).every(k => esFria(v[k])));
  assert.ok(esFria(H.HABILIDADES_TORMENTA));
  const clon = H.clonarTormenta();
  assert.deepStrictEqual(clon.HABILIDADES_TORMENTA, legData.HABILIDADES_TORMENTA);
  clon.HABILIDADES_TORMENTA[0].nombre = "mutado";
  assert.notStrictEqual(H.HABILIDADES_TORMENTA[0].nombre, "mutado");
});

// ── 3. Nueve kits base ─────────────────────────────────────────────────
seccion("Nueve kits base");
check("9 kits base deepStrictEqual + SHA-256", () => {
  assert.strictEqual(Object.keys(H.HABILIDADES_9_POR_CLASE).length, 9);
  assert.deepStrictEqual(H.HABILIDADES_9_POR_CLASE, legData.HABILIDADES_9_POR_CLASE || snap(leg, "HABILIDADES_9_POR_CLASE"));
  assert.strictEqual(sha(H.HABILIDADES_9_POR_CLASE), SHA_KITS_BASE);
});
check("97 habilidades + 52 pasivas y validarHabilidades9() === []", () => {
  let h = 0, p = 0;
  for (const id of C.CLASES_ORDEN) {
    h += H.HABILIDADES_9_POR_CLASE[id].habilidades.length;
    p += H.HABILIDADES_9_POR_CLASE[id].pasivas.length;
  }
  assert.strictEqual(h, 97);
  assert.strictEqual(p, 52);
  assert.deepStrictEqual(H.validarHabilidades9(), []);
  assert.strictEqual(Object.keys(H.resumenBase9()).length, 9);
});

// ── 4. Overlay Carbono y contexto standalone ───────────────────────────
seccion("Overlay Carbono y standalone");
const legCarb = ctxLegacy(true);
const legCarbData = snap(legCarb, `({
  KITS: HABILIDADES_9_POR_CLASE,
  PARCHES: PARCHES_CARBON_9,
  CAPACIDADES: CAPACIDADES_CARBON_9,
  CLASES: CLASES,
  VALIDAR: validarHabilidades9Carbon()
})`);
const build = H.construirKitsCarbon(H.HABILIDADES_9_POR_CLASE);
const clasesCarb = JSON.parse(JSON.stringify(C.CLASES_BASE));
const golden = H.instalarOverlayCarbon({ CLASES: clasesCarb }, H.HABILIDADES_9_POR_CLASE);

  check("overlay: 321 parches en orden literal + SHA-256", () => {
    assert.strictEqual(build.parches.length, 321);
  assert.strictEqual(sha(build.parches), SHA_PARCHES);
  assert.deepStrictEqual(build.parches, legCarbData.PARCHES);
  assert.strictEqual(build.parches[0].id, "tsunami");
  assert.strictEqual(build.parches[293].campo, "catDoc");
});
check("overlay: kits Carbono deepStrictEqual + SHA-256", () => {
  assert.deepStrictEqual(build.kits, legCarbData.KITS);
  assert.strictEqual(sha(build.kits), SHA_KITS_CARBON);
  assert.deepStrictEqual(build.kits, golden.HABILIDADES_9_POR_CLASE);
});
check("overlay: capacidades, validación y CLASES hidratadas", () => {
  assert.deepStrictEqual(golden.CAPACIDADES_CARBON_9, legCarbData.CAPACIDADES);
  assert.strictEqual(sha(golden.CAPACIDADES_CARBON_9), SHA_CAPACIDADES);
  assert.deepStrictEqual(golden.validarHabilidades9Carbon(), []);
  assert.deepStrictEqual(golden.validarHabilidades9(), []);
  assert.deepStrictEqual(clasesCarb, legCarbData.CLASES);
  assert.deepStrictEqual(clasesCarb.find(c => c.id === "cazador").anima.gates, { t1: 1, t2: 4, t3: 9 });
});
check("overlay: no muta los kits base de entrada", () => {
  assert.strictEqual(sha(H.HABILIDADES_9_POR_CLASE), SHA_KITS_BASE);
});
check("standalone { carbon: true } reproduce el stack legacy", () => {
  const ctx = SOTS.crearContextoStandalone({ carbon: true });
  const st = snap(ctx, `({
    KITS: HABILIDADES_9_POR_CLASE,
    PARCHES: PARCHES_CARBON_9,
    CAPACIDADES: CAPACIDADES_CARBON_9,
    CLASES: CLASES,
    VALIDAR: validarHabilidades9Carbon()
  })`);
  assert.deepStrictEqual(st.KITS, legCarbData.KITS);
  assert.deepStrictEqual(st.PARCHES, legCarbData.PARCHES);
  assert.deepStrictEqual(st.CAPACIDADES, legCarbData.CAPACIDADES);
  assert.deepStrictEqual(st.CLASES, legCarbData.CLASES);
  assert.deepStrictEqual(st.VALIDAR, []);
});
check("standalone { carbon: false } no publica datos legacy", () => {
  const ctx = SOTS.crearContextoStandalone({ carbon: false });
  assert.strictEqual(vm.runInContext("typeof CLASES", ctx), "undefined");
  assert.strictEqual(vm.runInContext("typeof HABILIDADES_9_POR_CLASE", ctx), "undefined");
  assert.strictEqual(vm.runInContext("SOTS_SYS_HAB_BASE9.validarHabilidades9().length", ctx), 0);
});

console.log(`\n${ok} ok · ${fallos} fallas`);
if (fallos) process.exit(1);
console.log("RESULTADO: todo ok");
