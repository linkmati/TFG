/* core/rt_carbon.js — Registro de Contratos Carbono (Fase 2).
 *
 * Fuente única de verdad del plan Carbon: 163 contratos repartidos en 7 olas.
 * Este módulo NO conoce reglas ni funciones del motor: solo valida rangos,
 * registra { id → nombre → fn } y expone la fachada `col0(id, ...args)`.
 *
 * UMD: require() en Node; globalThis.SOTS_RT_CARBON en contextos vm/script.
 * Sin estado oculto: el motor instala su resolver explícito al cargarse.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_RT_CARBON = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Rangos del plan Carbon. `contratos` es el número esperado de entradas.
  const OLAS = [
    { ola: 1, nombre: "contratos", desde: 1, hasta: 28, contratos: 28 },
    { ola: 2, nombre: "unidad", desde: 29, hasta: 64, contratos: 36 },
    { ola: 3, nombre: "iniciativa", desde: 65, hasta: 67, contratos: 3 },
    { ola: 4, nombre: "targeting", desde: 68, hasta: 92, contratos: 25 },
    { ola: 5, nombre: "efectos", desde: 93, hasta: 117, contratos: 25 },
    { ola: 6, nombre: "dano", desde: 118, hasta: 137, contratos: 20 },
    { ola: 7, nombre: "batalla", desde: 138, hasta: 163, contratos: 26 },
  ];
  const TOTAL = OLAS.reduce((n, o) => n + o.contratos, 0); // 163

  const RT_CARBON = {
    version: 1,
    olas: OLAS,
    total: TOTAL,
    contratos: Object.create(null),
    meta: Object.create(null),
  };

  function olaDe(id) {
    const n = Number(id);
    for (const o of OLAS) if (n >= o.desde && n <= o.hasta) return o;
    return null;
  }

  function registrar(id, nombre, fn, olaEsperada) {
    const n = Number(id);
    const ola = olaDe(n);
    if (!Number.isInteger(n) || n < 1 || n > TOTAL) {
      throw new Error(`RT_CARBON: id inválido ${id}`);
    }
    if (!ola) throw new Error(`RT_CARBON: id ${n} fuera de rango`);
    if (olaEsperada != null && olaEsperada !== ola.ola) {
      throw new Error(`RT_CARBON: id ${n} pertenece a la ola ${ola.ola}, no a la ${olaEsperada}`);
    }
    if (typeof nombre !== "string" || !nombre) {
      throw new Error(`RT_CARBON: nombre inválido para id ${n}`);
    }
    if (typeof fn !== "function") {
      throw new Error(`RT_CARBON: ${n}/${nombre} no resuelve a función`);
    }
    const previo = RT_CARBON.contratos[n];
    if (previo && (previo.nombre !== nombre || previo.fn !== fn)) {
      RT_CARBON.meta.reemplazos = (RT_CARBON.meta.reemplazos || 0) + 1;
    }
    RT_CARBON.contratos[n] = { id: n, ola: ola.ola, olaNombre: ola.nombre, nombre, fn };
    return RT_CARBON.contratos[n];
  }

  // resolver: { nombre: fn } · manifiestos: [{ OLA, NOMBRE, CONTRATOS: { id: nombre } }]
  function instalar(resolver, manifiestos) {
    const informe = { registrados: 0, errores: [], manifiestos: [] };
    for (const m of manifiestos || []) {
      if (!m || !m.CONTRATOS) continue;
      informe.manifiestos.push(m.NOMBRE || m.OLA);
      for (const clave of Object.keys(m.CONTRATOS)) {
        const nombre = m.CONTRATOS[clave];
        const fn = resolver && resolver[nombre];
        if (typeof fn !== "function") {
          informe.errores.push({ id: Number(clave), nombre, ola: m.OLA, motivo: "no resuelve a función" });
          continue;
        }
        try {
          registrar(clave, nombre, fn, m.OLA);
          informe.registrados++;
        } catch (e) {
          informe.errores.push({ id: Number(clave), nombre, ola: m.OLA, motivo: e.message });
        }
      }
    }
    RT_CARBON.meta.instalado = (RT_CARBON.meta.instalado || 0) + informe.registrados;
    return informe;
  }

  function info(id) {
    return RT_CARBON.contratos[Number(id)] || null;
  }

  function invocar(id, ...args) {
    const c = info(id);
    if (!c) {
      throw new Error(`RT_CARBON: contrato ${id} no registrado (¿ola aún no instalada?)`);
    }
    return c.fn(...args);
  }

  // Fachada única: col0(id, ...args) despacha al contrato registrado.
  function col0(id, ...args) {
    return invocar(id, ...args);
  }

  function auditar() {
    const porOla = {};
    for (const o of OLAS) {
      const ids = Object.keys(RT_CARBON.contratos).map(Number)
        .filter((n) => n >= o.desde && n <= o.hasta);
      porOla[o.ola] = {
        nombre: o.nombre,
        esperados: o.contratos,
        registrados: ids.length,
        faltan: o.contratos - ids.length,
      };
    }
    const total = Object.keys(RT_CARBON.contratos).length;
    return { total, esperados: TOTAL, faltan: TOTAL - total, porOla };
  }

  return { RT_CARBON, OLAS, TOTAL, olaDe, registrar, instalar, info, invocar, col0, auditar };
});
