/* grupo/batallaGrupo.js — Combate de grupo Carbono (Fase 3).
 *
 * Extraído de az_grupo.js y de generar_transcripts_4v2_9.js, 4v4_9.js y
 * 4v8.js. Unifica cuatro copias del mismo bucle:
 *   · iniciativa de grupo re-tirada cada ciclo (éxitos + seises + moneda);
 *   · focus-fire al rival vivo con menos PS (orden estable);
 *   · turnoIA por unidad, con corte al extinguirse un bando;
 *   · tope maxCiclosAuto y desempate por fracción de PS restante;
 *   · agregación de focus-fire para los transcripts 4v4.
 *
 * El motor expone un duelo 1v1 (`turnoIA`). Este módulo no reimplementa
 * reglas: recibe `turnoIA`, `tirar`, `pasivaSimDe`, `rng` y `reglas`
 * inyectados, de modo que el consumo de RNG y `this` son idénticos a los
 * de cada consumidor. Los transcript generators enganchan su instrumentación
 * con los hooks `alIniciar`, `alOrdenInicial`, `alCiclo`, `alTurno` y
 * `alFinTurno`, sin duplicar el bucle ni el desempate.
 *
 * UMD: `require()` en Node; `globalThis.SOTS_GRUPO_BATALLA` en contextos vm.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_GRUPO_BATALLA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Regla usuario: en Carbono un Moribundo/KO (o a ≤ 0 PS) está fuera de
  // combate: no es objetivo, no actúa y no cuenta como lado vivo.
  function fueraDeCombate(u, reglas) {
    if (!u || !u.est) return true;
    if (reglas && reglas.modoCarbon) {
      return Boolean(u.est.caido || u.est.moribundo || u.est.ps <= 0);
    }
    return Boolean(u.est.caido);
  }

  function vivos(eq, reglas) { return eq.filter((u) => !fueraDeCombate(u, reglas)); }

  function sumaPS(eq) {
    return eq.reduce((s, u) => s + Math.max(0, u.est.ps), 0);
  }

  function sumaPSMax(eq) {
    return eq.reduce((s, u) => s + (u.d.psMax || 0), 0);
  }

  // Reparto geométrico de golpes en grupos (50%, 25%, 12.5%, 6.25%, ...
  // normalizado sobre los k rivales vivos ordenados por PS ascendente).
  // Si no se pasa `rng`, devuelve el rival vivo con menos PS (compat).
  function elegirObjetivo(enemigos, rng, opts) {
    const reglas = opts && opts.reglas;
    const lista = [];
    for (let i = 0; i < enemigos.length; i++) {
      const u = enemigos[i];
      if (u && !fueraDeCombate(u, reglas)) lista.push({ u, i });
    }
    if (!lista.length) return null;
    // Si opts.frente es true (enemigos atacando al grupo PJ), respeta el orden de formación
    // vanguardia→retaguardia (50%/25%/12.5%/6.25%) para que el tanque absorba al frente.
    if (!(opts && opts.frente)) {
      lista.sort((a, b) => (a.u.est.ps - b.u.est.ps) || (a.i - b.i));
    }
    if (lista.length === 1 || typeof rng !== "function") return lista[0].u;
    const total = 1 - Math.pow(0.5, lista.length);
    let r = rng() * total;
    let peso = 0.5;
    for (let j = 0; j < lista.length; j++) {
      r -= peso;
      if (r <= 0 || j === lista.length - 1) return lista[j].u;
      peso *= 0.5;
    }
    return lista[lista.length - 1].u;
  }

  // Fix 15: el bono suma ÉXITOS, no dados. Desempate por seises y, si
  // persiste, moneda justa (RNG sembrado); el índice solo cierra empates
  // exactos. Devuelve las entradas ordenadas con su detalle.
  // deps: { tirar(n, {}, reglas), pasivaSimDe, rng, reglas }
  function iniciativaDetalle(unidades, deps) {
    const d = deps || {};
    return unidades.map((u, i) => {
      const bono = (Number(d.pasivaSimDe(u, "bonoIniciativa")) || 0)
        + (Number(u.est.contadorIniciativa) || 0);
      // Wave 1: Celestial VOL obtiene exito 3+ tambien en iniciativa.
      const opTirada = (u.pj && u.pj.statCelestial === "VOL") ? { statPlus: true } : {};
      const t = d.tirar(Number(u.pj.atrs && u.pj.atrs.VOL) || 0, opTirada, d.reglas);
      const moneda = d.rng();
      // La tirada se conserva para los ciclos siguientes: solo los
      // modificadores de iniciativa (pasivas/contador) pueden alterar el orden.
      u.est.iniciativaRoll = t.exitos;
      u.est.iniciativaSeises = t.seises;
      u.est.iniciativaMoneda = moneda;
      u.est.iniciativaActual = t.exitos + bono;
      // Base de iniciativa para los hooks del Cronomante (Estasis/Fisura).
      u.est.iniciativaBase = t.exitos + bono;
      return {
        u, i, bono,
        exitos: t.exitos + bono,
        seises: t.seises,
        moneda,
      };
    }).sort((a, b) =>
      (b.exitos - a.exitos)
      || (b.seises - a.seises)
      || (a.moneda - b.moneda)
      || (a.i - b.i)
    );
  }

  // Reordena con la tirada YA hecha (nunca llama a d.tirar): la iniciativa se
  // altera únicamente por modificadores de habilidad.
  function reordenarIniciativaDetalle(entradas, deps) {
    const d = deps || {};
    return (entradas || []).map((e) => {
      const u = e.u;
      const bono = (Number(d.pasivaSimDe(u, "bonoIniciativa")) || 0)
        + (Number(u.est.contadorIniciativa) || 0);
      const exitos = (u.est.iniciativaRoll || 0) + bono;
      u.est.iniciativaActual = exitos;
      return {
        u, i: e.i, bono, exitos,
        seises: u.est.iniciativaSeises || 0,
        moneda: u.est.iniciativaMoneda != null ? u.est.iniciativaMoneda : 0.5,
      };
    }).sort((a, b) =>
      (b.exitos - a.exitos)
      || (b.seises - a.seises)
      || (a.moneda - b.moneda)
      || (a.i - b.i)
    );
  }

  function iniciativaGrupo(unidades, deps) {
    return iniciativaDetalle(unidades, deps).map((e) => e.u);
  }

  // Desempate canónico: extinción, o fracción de PS restante al agotar el
  // tope de ciclos (PS actual / PS máximo inicial), nunca PS absoluta.
  function resolverGrupo(eqPJ, eqEN, reglas) {
    const pjV = vivos(eqPJ, reglas);
    const enV = vivos(eqEN, reglas);
    let ganador = null;
    let empate = false;
    let limite = false;
    if (pjV.length && !enV.length) ganador = "pj";
    else if (!pjV.length && enV.length) ganador = "enemigo";
    else if (!pjV.length && !enV.length) empate = true;
    else {
      limite = true;
      const fp = sumaPS(pjV) / (sumaPSMax(eqPJ) || 1);
      const fe = sumaPS(enV) / (sumaPSMax(eqEN) || 1);
      if (fp > fe) ganador = "pj";
      else if (fe > fp) ganador = "enemigo";
      else empate = true;
    }
    return {
      ganador, empate, limite,
      victoria: ganador === "pj" ? 1 : 0,
      derrota: ganador === "enemigo" ? 1 : 0,
      tablas: empate ? 1 : 0,
      pjVivos: pjV.length,
      enVivos: enV.length,
      psPJ: sumaPS(eqPJ) / (sumaPSMax(eqPJ) || 1) * 100,
      psEN: sumaPS(eqEN) / (sumaPSMax(eqEN) || 1) * 100,
    };
  }

  // Agregado de focus-fire sobre una lista de resultados { r } (4v4).
  function agregadoFocus(resultados, bando) {
    const acc = {
      turnos: 0, danio: 0, danioFoco: 0, danioSplash: 0, kills: 0, overkill: 0,
      cambios: 0, forzados: 0, objetivos: 0, topShare: [], focoShare: [],
    };
    for (const { r } of resultados) {
      const f = r.datos.focus[bando];
      acc.turnos += f.turnos;
      acc.danio += f.danio;
      acc.danioFoco += f.danioFoco;
      acc.danioSplash += f.danioSplash;
      acc.kills += f.kills;
      acc.overkill += f.overkill;
      acc.cambios += f.cambios;
      acc.forzados += f.forzados;
      acc.objetivos += f.objetivos.size;
      const vals = Object.values(f.porObjetivo);
      const top = vals.length ? Math.max(...vals) : 0;
      if (f.danio > 0) {
        acc.topShare.push(top / f.danio);
        acc.focoShare.push(f.danioFoco / f.danio);
      }
    }
    return acc;
  }

  // Bucle único de combate de grupo.
  // opciones: {
  //   reglas, tec, maxCiclos, detalle,
  //   turnoIA(u, foe, reglas, log, ciclo, orden, i),
  //   iniciativa: { tirar, pasivaSimDe, rng, reglas },
  //   truncarLog, alIniciar, alOrdenInicial, alCiclo, alTurno, alFinTurno,
  //   alFinCiclo
  // }
  function batallaGrupo(eqPJ, eqEN, opciones) {
    const o = opciones || {};
    const reglas = o.reglas;
    const depsInic = o.iniciativa || {};
    const usaDetalle = !!o.detalle;
    const todas = eqPJ.concat(eqEN);

    if (o.alIniciar) o.alIniciar({ eqPJ, eqEN, todas, tec: o.tec });

    function expandirTurnosBoss(base) {
      let hayExtra = false;
      for (let bi = 0; bi < base.length; bi++) {
        if (base[bi] && base[bi].pj && Number(base[bi].pj.turnosPorCiclo) > 1) { hayExtra = true; break; }
      }
      if (!hayExtra) return base;
      const out = base.slice();
      for (let bi = 0; bi < base.length; bi++) {
        const uBoss = base[bi];
        const extra = (uBoss && uBoss.pj && Number(uBoss.pj.turnosPorCiclo) > 1)
          ? Math.floor(Number(uBoss.pj.turnosPorCiclo)) - 1 : 0;
        if (extra <= 0) continue;
        const baseLen = base.length;
        for (let k = 1; k <= extra; k++) {
          const pos = Math.min(out.length, Math.round(((bi + (k * baseLen) / (extra + 1)) % baseLen) + k));
          out.splice(pos, 0, uBoss);
        }
      }
      return out;
    }

    let entradas = usaDetalle ? iniciativaDetalle(todas, depsInic) : null;
    let orden = expandirTurnosBoss(usaDetalle ? entradas.map((e) => e.u) : iniciativaGrupo(todas, depsInic));
    if (o.alOrdenInicial) o.alOrdenInicial({ ciclo: 1, orden, entradas });

    let ordenPrevio = null;
    let ciclo = 0;
    let terminado = false;
    let ladoRoto = null;
    const maxCiclos = o.maxCiclos != null ? o.maxCiclos : reglas.maxCiclosAuto;

    while (ciclo < maxCiclos && !terminado) {
      ciclo++;
      // La iniciativa se tira UNA vez al inicio del combate. En ciclos
      // posteriores solo se reordena con los modificadores (contador/pasivas),
      // sin volver a tirar dados.
      if (ciclo > 1) {
        ordenPrevio = orden.map((u) => u.pj.nombre);
        if (usaDetalle) {
          entradas = reordenarIniciativaDetalle(entradas, depsInic);
          orden = expandirTurnosBoss(entradas.map((e) => e.u));
        } else {
          const valor = (u) => (u.est.iniciativaRoll || 0)
            + (Number(depsInic.pasivaSimDe(u, "bonoIniciativa")) || 0)
            + (Number(u.est.contadorIniciativa) || 0);
          // Reordenar sobre la lista de unidades SIN las copias de turno extra
          // ya expandidas: expandirTurnosBoss añade copias por `turnosPorCiclo`,
          // y reexpandir la orden anterior las multiplicaba cada ciclo hasta
          // hacer el combate interminable.
          const baseOrden = [];
          const vistosOrden = new Set();
          for (const u of orden) if (!vistosOrden.has(u)) { vistosOrden.add(u); baseOrden.push(u); }
          orden = expandirTurnosBoss(baseOrden.sort((a, b) =>
            (valor(b) - valor(a))
            || ((b.est.iniciativaSeises || 0) - (a.est.iniciativaSeises || 0))
            || ((a.est.iniciativaMoneda != null ? a.est.iniciativaMoneda : 0.5)
              - (b.est.iniciativaMoneda != null ? b.est.iniciativaMoneda : 0.5))
          ));
        }
        // Cota de seguridad: aunque un boss declare muchos turnos por ciclo, la
        // orden nunca debe crecer sin límite (evita bucles prácticos infinitos).
        if (orden.length > 256) orden = orden.slice(0, 256);
      }
      if (o.alCiclo) o.alCiclo({ ciclo, orden, entradas, ordenPrevio, eqPJ, eqEN, todas });

      for (let i = 0; i < orden.length; i++) {
        const u = orden[i];
        if (fueraDeCombate(u, reglas)) continue;
        const esPJ = eqPJ.indexOf(u) >= 0;
        const enemigos = esPJ ? eqEN : eqPJ;
        if (!vivos(enemigos, reglas).length) { terminado = true; ladoRoto = esPJ ? "pj" : "enemigo"; break; }
        const foe = elegirObjetivo(enemigos, depsInic.rng, esPJ ? { reglas } : { frente: true, reglas });
        if (!foe) { terminado = true; ladoRoto = esPJ ? "pj" : "enemigo"; break; }

        const rivalesVivos = vivos(enemigos, reglas);
        const rank = rivalesVivos.slice().sort((a, b) => a.est.ps - b.est.ps).indexOf(foe) + 1;
        const ctxTurno = {
          u, foe, i, ciclo, orden, entradas, esPJ,
          bando: esPJ ? "PJ" : "AZ",
          enemigos, rivalesVivos, rank, eqPJ, eqEN,
        };
        const log = [];
        if (o.alTurno) o.alTurno(ctxTurno);
        const prevRiv = reglas && reglas._rivalesGrupo;
        const prevAli = reglas && reglas._aliadosGrupo;
        const prevRng = reglas && reglas._rngGrupo;
        if (reglas) {
          reglas._rivalesGrupo = enemigos;
          reglas._aliadosGrupo = esPJ ? eqPJ : eqEN;
          reglas._rngGrupo = depsInic.rng;
        }
        try {
          o.turnoIA(u, foe, reglas, log, ciclo, orden, i);
        } finally {
          if (reglas) {
            if (prevRiv === undefined) delete reglas._rivalesGrupo; else reglas._rivalesGrupo = prevRiv;
            if (prevAli === undefined) delete reglas._aliadosGrupo; else reglas._aliadosGrupo = prevAli;
            if (prevRng === undefined) delete reglas._rngGrupo; else reglas._rngGrupo = prevRng;
          }
        }
        // az_grupo no publica el log; el tope evita acumulaciones enormes.
        if (o.truncarLog && log.length > o.truncarLog) log.length = 0;
        if (o.alFinTurno) o.alFinTurno(Object.assign({ log }, ctxTurno));

        // Solsticio (Cronomante): el aliado objetivo juega un 2º turno natural
        // este ciclo (a la mitad de su iniciativa).
        if (u.est && u.est.solsticioTurnoExtra && !fueraDeCombate(u, reglas)
          && vivos(enemigos, reglas).length) {
          u.est.solsticioTurnoExtra = false;
          const foeExtra = elegirObjetivo(enemigos, depsInic.rng, esPJ ? { reglas } : { frente: true, reglas }) || foe;
          const logExtra = [];
          try {
            o.turnoIA(u, foeExtra, reglas, logExtra, ciclo, orden, i);
          } finally {
            // sin estado global que restaurar
          }
          if (o.truncarLog && logExtra.length > o.truncarLog) logExtra.length = 0;
          if (o.alFinTurno) o.alFinTurno(Object.assign({ log: logExtra }, ctxTurno));
        }

        if (!vivos(eqPJ, reglas).length || !vivos(eqEN, reglas).length) {
          terminado = true;
          ladoRoto = vivos(eqPJ, reglas).length ? "pj" : (vivos(eqEN, reglas).length ? "enemigo" : "ambos");
          break;
        }
      }
      if (o.alFinCiclo) o.alFinCiclo({ ciclo, orden, entradas });
    }

    const acum = (eq) => eq.reduce((a, u) => ({
      danoInfligido: a.danoInfligido + (u.est.stats.danoInfligido || 0),
      danoRecibido: a.danoRecibido + (u.est.stats.danoRecibido || 0),
      habilidades: a.habilidades + (u.est.stats.habilidadesUsadas || 0),
    }), { danoInfligido: 0, danoRecibido: 0, habilidades: 0 });
    const sp = acum(eqPJ);
    const resolucion = resolverGrupo(eqPJ, eqEN, reglas);

    return Object.assign({
      eqPJ, eqEN, todas, orden, entradas,
      tec: o.tec != null ? o.tec : null,
      ciclo, ladoRoto,
      danoInfligido: sp.danoInfligido,
      danoRecibido: sp.danoRecibido,
      habilidades: sp.habilidades,
    }, resolucion);
  }

  return {
    vivos,
    fueraDeCombate,
    sumaPS,
    sumaPSMax,
    elegirObjetivo,
    iniciativaDetalle,
    iniciativaGrupo,
    reordenarIniciativaDetalle,
    resolverGrupo,
    agregadoFocus,
    batallaGrupo,
  };
});
