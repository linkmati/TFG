/* test_rt_carbon.js — Fase 2 · valida la fachada RT_CARBON / col0.
 *
 * Invariantes (siempre):
 *   · 7 manifiestos presentes con el rango exacto del plan Carbon.
 *   · Ids únicos, dentro de su ola, y registrados 1:1 en el motor.
 *   · Cada nombre del manifiesto resuelve a una función real del motor.
 *   · col0(id, ...) despacha exactamente esa función.
 *
 * `RT_TOTAL` fija cuántos contratos deben estar registrados (por defecto 163).
 * Durante los checkpoints parciales se ejecuta con RT_TOTAL=<n>.
 */
const assert = require("assert");
const rt = require("./core/rt_carbon.js");
const motor = require("./motor_carbon.js");

let ok = 0;
function check(nombre, fn) { fn(); ok++; console.log("ok    " + nombre); }

const manifiestos = [];
let esperado = 0;
check("7 manifiestos con rangos del plan", () => {
  const nombres = ["contratos", "unidad", "iniciativa", "targeting", "efectos", "dano", "batalla"];
  assert.strictEqual(rt.OLAS.length, 7);
  nombres.forEach((n, i) => {
    const m = require("./core/" + n + ".js");
    const ola = rt.OLAS[i];
    assert.strictEqual(m.OLA, ola.ola, n + ": ola");
    assert.strictEqual(m.NOMBRE, ola.nombre, n + ": nombre");
    assert.deepStrictEqual(m.RANGO, [ola.desde, ola.hasta], n + ": rango");
    manifiestos.push(m);
    esperado += ola.contratos;
  });
  assert.strictEqual(esperado, 163, "total del plan");
});

check("ids únicos y dentro de su ola", () => {
  const vistos = new Set();
  for (const m of manifiestos) {
    for (const clave of Object.keys(m.CONTRATOS)) {
      const id = Number(clave);
      assert.ok(Number.isInteger(id), "id entero: " + clave);
      assert.ok(id >= m.RANGO[0] && id <= m.RANGO[1], id + " fuera de " + m.NOMBRE);
      assert.ok(!vistos.has(id), "id duplicado: " + id);
      assert.strictEqual(typeof m.CONTRATOS[clave], "string", "nombre string: " + id);
      vistos.add(id);
    }
  }
});

check("registro motor ↔ manifiestos 1:1", () => {
  const registrados = Object.keys(motor.RT_CARBON.contratos).map(Number);
  const declarados = manifiestos.flatMap((m) => Object.keys(m.CONTRATOS).map(Number));
  assert.strictEqual(registrados.length, declarados.length, "faltan contratos por instalar");
  for (const id of declarados) assert.ok(motor.RT_CARBON.contratos[id], "no registrado: " + id);
  for (const id of registrados) assert.ok(declarados.includes(id), "registro huérfano: " + id);
});

check("cada nombre resuelve a función del motor", () => {
  for (const m of manifiestos) {
    for (const [id, nombre] of Object.entries(m.CONTRATOS)) {
      const fn = motor.RESOLVER_CONTRATOS_CARBON[nombre];
      assert.strictEqual(typeof fn, "function", `${id}/${nombre} no es función`);
      assert.strictEqual(motor.RT_CARBON.contratos[id].fn, fn, `${id} no apunta a ${nombre}`);
    }
  }
});

check("metadatos de ola por contrato", () => {
  for (const m of manifiestos) {
    for (const id of Object.keys(m.CONTRATOS)) {
      const info = motor.RT_CARBON.contratos[id];
      assert.strictEqual(info.ola, m.OLA);
      assert.strictEqual(info.olaNombre, m.NOMBRE);
    }
  }
});

check("col0 despacha por id (número y string)", () => {
  if (!motor.RT_CARBON.contratos[1]) return; // ola 1 aún vacía
  assert.strictEqual(motor.col0(1, 7, 1, 5), 5, "clamp(7,1,5)");
  assert.strictEqual(motor.col0("1", -3, 0, 4), 0, "clamp(-3,0,4)");
  assert.strictEqual(motor.col0(2, 10), 5, "escalon(10)");
  assert.strictEqual(rt.col0(1, 9, 2, 3), 3, "col0 del módulo");
});

check("col0 falla claro con id no registrado", () => {
  assert.throws(() => motor.col0(999), /RT_CARBON/);
  assert.throws(() => motor.col0(0), /RT_CARBON/);
  assert.throws(() => motor.col0(164), /RT_CARBON/);
});

const total = Object.keys(motor.RT_CARBON.contratos).length;
const objetivo = Number(process.env.RT_TOTAL || 163);
check(`contratos registrados ${total}/${objetivo}`, () => {
  assert.strictEqual(total, objetivo);
  assert.strictEqual(motor.INFORME_CONTRATOS_CARBON.errores.length, 0, "errores de instalación");
});

if (motor.RT_CARBON.contratos[1]) {
  const a = motor.RT_CARBON.contratos[1];
  console.log(`     001 → ${a.nombre} · 163 → ${(motor.RT_CARBON.contratos[163] || {}).nombre || "pendiente"}`);
}
console.log(`\n${ok} ok · ${total} contratos registrados · 0 fallas`);
