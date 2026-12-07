#!/usr/bin/env node
/* test_az.js — Suite de la Fase 5 para az/tablas.js, az/amenaza.js y
 * az/calibracion.js. Comprueba tablas congeladas, parseo, CSV, construcción
 * de amenazas, calibración y la publicación UMD, sin cargar el motor.
 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const DIR = __dirname;
const tablas = require("./az/tablas.js");
const amenaza = require("./az/amenaza.js");
const calibracion = require("./az/calibracion.js");
const AMENAZAS_SYS = require("./systems/sots/datos/amenazas.js");

let ok = 0, fallas = 0;
function check(nombre, cond, extra) {
  if (cond) { ok++; console.log("ok    " + nombre); }
  else {
    fallas++;
    console.log("FALLA " + nombre + (extra != null ? " → " + extra : ""));
  }
}

// ── Tablas canónicas ────────────────────────────────────────────────────
check("AZ20 tiene 20 niveles", tablas.AZ20.length === 20, tablas.AZ20.length);
check("AZ1 canónico", JSON.stringify(tablas.AZ20[0])
  === JSON.stringify({ az: 1, ps: 260, ag: 145, rs: 220, des: 5, dano: 270, danoUsual: 150, danoMax: 270, at: 27, rc: 2 }));
check("AZ20 canónico", JSON.stringify(tablas.AZ20[19])
  === JSON.stringify({ az: 20, ps: 640, ag: 335, rs: 410, des: 9, dano: 555, danoUsual: 270, danoMax: 555, at: 46, rc: 6 }));
check("AZ20 monótona en PS", tablas.AZ20.every((f, i) => i === 0 || f.ps > tablas.AZ20[i - 1].ps));
check("AZ20 incluye danoUsual/danoMax sincronizados con AZ20_CARBON",
  tablas.AZ20.every(f => Number.isFinite(f.danoUsual) && f.danoMax === f.dano && f.danoUsual <= f.danoMax));
check("CLASES_9 = 9 clases únicas", tablas.CLASES_9.length === 9
  && new Set(tablas.CLASES_9).size === 9
  && tablas.CLASES_9.indexOf("guardian") >= 0);
check("ANIMAS = 0,4,9", JSON.stringify(tablas.ANIMAS) === JSON.stringify([0, 4, 9]));
check("ESCENARIOS = 2v2,4v4,4v2,4v8",
  tablas.ESCENARIOS.map(e => e.id).join(",") === "2v2,4v4,4v2,4v8");

// ── Niveles y parseo ────────────────────────────────────────────────────
check("nivelEnemigo 4v2 satura en 20", tablas.nivelEnemigo(tablas.ESCENARIOS[2], 10) === 20,
  tablas.nivelEnemigo(tablas.ESCENARIOS[2], 10));
check("nivelEnemigo 4v8 usa ⌈AZ/2⌉", tablas.nivelEnemigo(tablas.ESCENARIOS[3], 3) === 2
  && tablas.nivelEnemigo(tablas.ESCENARIOS[3], 20) === 10);
check("nivelEnemigo factor 1 conserva la base",
  tablas.nivelEnemigo(tablas.ESCENARIOS[0], 17) === 17);
check("parseAZs expande rangos", JSON.stringify(tablas.parseAZs("1-3,5")) === "[1,2,3,5]");
check("parseAZs deduplica y recorta 1..20", JSON.stringify(tablas.parseAZs("0,1,21,1,20")) === "[1,20]");
check("parseAZs sin raw = 20 niveles", tablas.parseAZs("").length === 20);
check("parseLista cae al default si no hay válidos",
  JSON.stringify(tablas.parseLista("nope", ["a", "b"], s => (s === "a" ? s : null))) === '["a","b"]');
check("resolverEscenarios calcula nivelMin/Max",
  (() => {
    const e = tablas.resolverEscenarios(["4v8"], [1, 20])[0];
    return e.nivelMin === 1 && e.nivelMax === 10;
  })());

// ── CSV congelado ───────────────────────────────────────────────────────
check("COLS_VS9 congeladas (22)", tablas.COLS_VS9.length === 22);
check("COLS_GRUPO congeladas (26)", tablas.COLS_GRUPO.length === 26);
check("serializarCSV cabecera + quoting",
  tablas.serializarCSV([{ a: "x,y", b: 'q"z' }], ["a", "b"]) === 'a,b\n"x,y","q""z"\n');
check("serializarCSV termina en salto de línea",
  tablas.serializarCSV([], ["a"]).slice(-1) === "\n");

// ── Sustitución de AMENAZAS ─────────────────────────────────────────────
{
  const destino = [{ az: 0.25, ps: 20 }];
  const legacy = tablas.instalarTablaAmenazas(destino, tablas.AZ20);
  check("instalarTablaAmenazas sustituye 20 filas", destino.length === 20);
  check("instalarTablaAmenazas mapea tec=des y rc",
    destino.every(f => f.tec === tablas.AZ20[f.az - 1].des && f.rcTurno === tablas.AZ20[f.az - 1].rc
      && f.danoMedio === 0 && f.danoMedioPS === 0));
  check("instalarTablaAmenazas preserva copia legacy", legacy.length === 1 && legacy[0].az === 0.25);
}

// ── Amenazas ────────────────────────────────────────────────────────────
{
  const llamadas = [];
  const e = amenaza.crearAmenazaAZ(3, 0, {
    az20: tablas.AZ20, nombre: "AZ3 canónico",
    crearEnemigoMixto: (o) => { llamadas.push(o); return { az: o.psAZ }; },
  });
  const o = llamadas[0];
  check("crearAmenazaAZ mapea la fila AZ3",
    o.psAZ === 3 && o.agAZ === 3 && o.rsAZ === 3 && o.danoAZ === 3 && o.tecAZ === 3
    && o.rcTurno === 2 && o.nombre === "AZ3 canónico");
  check("crearAmenazaAZ fija blindaje/tipo/daño de tabla",
    e.blindaje === null && e.tipoDano === "contundente" && e.danoTabla === 300);
}
{
  const llamadas = [];
  amenaza.crearAmenazaAZ(7, 1, {
    az20: tablas.AZ20,
    crearEnemigoMixto: (o) => { llamadas.push(o); return {}; },
  });
  check("crearAmenazaAZ nombre por defecto AZ7.2", llamadas[0].nombre === "AZ7.2",
    llamadas[0].nombre);
}
{
  const map = amenaza.crearAmenazas(tablas.AZ20, {
    crearEnemigoMixto: (o) => ({ az: o.psAZ }),
  });
  const claves = Object.keys(map);
  check("crearAmenazas cubre AZ1-20", claves.length === 20 && map[1] && map[20]);
}

// ── Calibración ─────────────────────────────────────────────────────────
{
  let capturado = null;
  const dm = { brutoImpacto: 123.6, valores: [30, 45, 60], resEfectiva: 20, blindajeTipo: 5, pBas: 0.5 };
  const uPJ = { d: { rsTotal: 90, blindaje: { contundente: 7 }, rsSplit: {} } };
  const r = calibracion.danoCalibradoPara(1, uPJ, { marca: "reglas" }, {
    az20: tablas.AZ20,
    danoMedioEnemigo: (...args) => { capturado = args; return dm; },
  });
  check("danoCalibradoPara redondea el bruto", r.dano === 124 && r.dm === dm, r.dano);
  check("danoCalibradoPara pasa el contrato de la tirada",
    capturado[0] === 270 && capturado[1] === 5 && capturado[2].marca === "reglas"
    && capturado[3].defExtra === 1 && capturado[3].defStatPlus === true
    && capturado[3].rsDefensor === 90 && capturado[3].blindajeTipo === 7
    && capturado[3].tipo === "contundente" && capturado[3].espaldaP === 0.15);
}
{
  const dm = { brutoImpacto: 135, valores: [30, 45, 60], resEfectiva: 20, blindajeTipo: 5, pBas: 0.5 };
  const uPJ = { d: { rsTotal: 90, blindaje: { contundente: 7 }, rsSplit: {} } };
  const r = calibracion.danoTiradaCompletaPara(1, uPJ, {}, {
    az20: tablas.AZ20, danoMedioEnemigo: () => dm,
  });
  check("danoTiradaCompletaPara bruto/neto",
    r.dano === 135 && r.brutoPorTirada === 135 && r.netoPorTirada === 110
    && r.resEfectiva === 20 && r.blindaje === 5 && r.pBas === 0.5);
}
{
  const llamadas = [];
  const refs = [
    { d: { rsTotal: 10, blindaje: { contundente: 1 } } },
    { d: { rsTotal: 20, blindaje: { contundente: 2 } } },
  ];
  const r = calibracion.calibracionEnemigo(2, refs, {
    az20: tablas.AZ20,
    danoMedioEnemigo: (...args) => {
      llamadas.push(args);
      return { valores: [10, 10, 10], resEfectiva: 2, blindajeTipo: 1 };
    },
  });
  check("calibracionEnemigo promedia referencias",
    r.dano === 30 && r.bruto === 30 && r.neto === 27 && r.netoMedio === 27
    && llamadas.length === 2 && llamadas[1][3].rsDefensor === 20);
}
check("calibracionEnemigo nunca baja de 1", (() => {
  const r = calibracion.calibracionEnemigo(1, { d: { rsTotal: 0, blindaje: { contundente: 0 } } }, {
    az20: tablas.AZ20,
    danoMedioEnemigo: () => ({ valores: [0, 0, 0], resEfectiva: 5, blindajeTipo: 0 }),
  });
  return r.dano === 1;
})());

// ── UMD y CLIs finos ────────────────────────────────────────────────────
function cargarUMD(rel, extra) {
  const ctx = { console };
  ctx.globalThis = ctx;
  Object.assign(ctx, extra);
  vm.runInNewContext(fs.readFileSync(path.join(DIR, rel), "utf8"), ctx, { filename: rel });
  return ctx;
}
{
  const s1 = cargarUMD("az/amenaza.js", { SOTS_SYS_AMENAZAS: AMENAZAS_SYS });
  const s2 = cargarUMD("az/calibracion.js", { SOTS_SYS_AMENAZAS: AMENAZAS_SYS });
  check("UMD publica amenaza y calibración sin require",
    typeof s1.SOTS_AZ_AMENAZA === "object" && typeof s1.SOTS_AZ_AMENAZA.crearAmenazaAZ === "function"
    && typeof s2.SOTS_AZ_CALIBRACION === "object"
    && typeof s2.SOTS_AZ_CALIBRACION.danoTiradaCompletaPara === "function");
  check("UMD no depende de module.exports",
    typeof s1.module === "undefined" && typeof s2.module === "undefined");
}
{
  const lineas = f => fs.readFileSync(path.join(DIR, f), "utf8").replace(/\n$/, "").split("\n").length;
  check("CLI az_vs_9.js ≤ 55 líneas", lineas("az_vs_9.js") <= 55, lineas("az_vs_9.js"));
  check("CLI az_grupo.js ≤ 65 líneas", lineas("az_grupo.js") <= 65, lineas("az_grupo.js"));
}
check("AZ20 no se mutó al cargar los módulos",
  tablas.AZ20[0].dano === 270 && tablas.AZ20[19].dano === 555);

console.log(`\n${ok} ok, ${fallas} fallas`);
if (fallas) {
  process.exitCode = 1;
} else {
  console.log("RESULTADO: todo ok");
}
