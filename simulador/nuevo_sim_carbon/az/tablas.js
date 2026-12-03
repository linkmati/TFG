/* az/tablas.js — Tablas canónicas AZ, barridos y serialización (Fase 5).
 *
 * Extraído de az_vs_9.js y az_grupo.js. Reúne lo que no pertenece al motor:
 *   · CLASES_9 / ANIMAS / ESCENARIOS y las columnas CSV congeladas;
 *   · parseLista / parseAZs / nivelEnemigo / resolverEscenarios;
 *   · sustitución en memoria de AMENAZAS por la tabla AZ20 canónica;
 *   · serializarCSV con el mismo quoting que los goldens;
 *   · barridoVs9 + imprimirReporteVs9 (1v1, 9 clases, Ánima 0/4/9);
 *   · barridoGrupo + imprimirReporteGrupo (2v2 / 4v4 / 4v2 / 4v8).
 *
 * El módulo no custodia el motor: recibe las funciones del simulador en
 * `opciones.motor` (crearPJCarbon, duelo, turnoIA, semilla, ...), igual que
 * grupo/equipo.js. Así el CLI decide qué contexto vm usa y este módulo no
 * altera el consumo de RNG ni el orden de las tiradas.
 *
 * UMD: `require()` en Node; `globalThis.SOTS_AZ_TABLAS` en contextos vm.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module && module.exports) module.exports = api;
  if (root) root.SOTS_AZ_TABLAS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SOTS_AMENAZAS = (typeof globalThis !== "undefined" && globalThis.SOTS_SYS_AMENAZAS)
    || (typeof require === "function" ? require("../systems/sots/datos/amenazas.js") : null);
  const GRUPO_EQUIPO = (typeof globalThis !== "undefined" && globalThis.SOTS_GRUPO_EQUIPO)
    || (typeof require === "function" ? require("../grupo/equipo.js") : null);
  const GRUPO_BATALLA = (typeof globalThis !== "undefined" && globalThis.SOTS_GRUPO_BATALLA)
    || (typeof require === "function" ? require("../grupo/batallaGrupo.js") : null);
  if (!SOTS_AMENAZAS) throw new Error("az/tablas.js: falta systems/sots/datos/amenazas.js");
  if (!GRUPO_EQUIPO || !GRUPO_BATALLA) throw new Error("az/tablas.js: faltan grupo/equipo.js y grupo/batallaGrupo.js");

  // Tabla AZ canónica 0.14 · 20 niveles (SOTS_Threat_System.md §3).
  const AZ20 = SOTS_AMENAZAS.AZ20;

  const CLASES_9 = ["cazador", "destructor", "guardian", "cronomante",
    "futurista", "chaman", "segador", "aberrante", "velocista"];
  const ANIMAS = [0, 4, 9];

  const ESCENARIOS = [
    { id: "2v2", pj: 2, az: 2, factor: 1,
      desc: "2 PJ vs 2 AZ (nivel AZ)" },
    { id: "4v4", pj: 4, az: 4, factor: 1,
      desc: "4 PJ vs 4 AZ (nivel AZ)" },
    { id: "4v2", pj: 4, az: 2, factor: 2,
      desc: "4 PJ vs 2 AZ (nivel 2·AZ, tope 20)" },
    { id: "4v8", pj: 4, az: 8, factor: 0.5,
      desc: "4 PJ vs 8 AZ (nivel ⌈AZ/2⌉, mínimo 1)" },
  ];

  const COLS_VS9 = [
    "clase", "anima", "az", "az_efectivo", "modo", "partidas", "victorias",
    "derrotas", "empates", "limite", "winrate", "winrate_pct", "ciclos_medio",
    "dano_infligido_medio", "dano_recibido_medio", "habilidades_medio",
    "ps_restante_pct", "ps_enemigo_pct", "dano_enemigo", "dano_tabla",
    "dano_tirada_bruto", "dano_tirada_neto",
  ];

  const COLS_GRUPO = [
    "escenario", "formato", "clase", "anima", "az_sweep", "pj_iniciales",
    "enemigos_iniciales", "aliados", "nivel_enemigo_min", "nivel_enemigo_max",
    "partidas", "victorias", "derrotas", "empates", "limite", "winrate",
    "winrate_pct", "ciclos_medio", "dano_infligido_medio", "dano_recibido_medio",
    "habilidades_medio", "ps_restante_pct", "ps_enemigo_pct", "pj_vivos_medio",
    "enemigos_vivos_medio", "errores",
  ];

  // ── Parseo de argumentos ────────────────────────────────────────────────
  function parseLista(raw, def, conv) {
    if (!raw) return def.slice();
    const out = raw.split(",").map(s => conv(s.trim())).filter(v => v != null);
    return out.length ? out : def.slice();
  }

  function parseAZs(raw, az20) {
    if (!raw) return (az20 || AZ20).map(f => f.az);
    const out = [];
    for (const parte of raw.split(",")) {
      const m = parte.trim().match(/^(\d+)\s*-\s*(\d+)$/);
      if (m) {
        for (let a = Number(m[1]); a <= Number(m[2]); a++) out.push(a);
      } else if (/^\d+$/.test(parte.trim())) {
        out.push(Number(parte.trim()));
      }
    }
    const vistos = {};
    return out.filter(a => a >= 1 && a <= 20 && !vistos[a] && (vistos[a] = true));
  }

  function nivelEnemigo(esc, azBase) {
    let n;
    if (esc.factor === 1) n = azBase;
    else if (esc.factor === 2) n = azBase * 2;
    else n = Math.ceil(azBase / 2);
    return Math.max(1, Math.min(20, n));
  }

  function resolverEscenarios(ids, azs, escenarios) {
    const defs = escenarios || ESCENARIOS;
    const filtro = ids || defs.map(e => e.id);
    return defs.filter(e => filtro.indexOf(e.id) >= 0).map(e => {
      const niveles = azs.map(a => nivelEnemigo(e, a));
      return Object.assign({}, e, {
        nivelMin: Math.min(...niveles),
        nivelMax: Math.max(...niveles),
      });
    });
  }

  // Sustituye AMENAZAS en memoria (los ficheros no se tocan) y devuelve la
  // copia legacy por si un consumidor posterior quiere restaurarla.
  function instalarTablaAmenazas(amenazas, az20) {
    const legacy = amenazas.slice();
    amenazas.splice(0, amenazas.length, ...SOTS_AMENAZAS.tablaAmenazas(az20 || AZ20));
    return legacy;
  }

  // ── CSV ─────────────────────────────────────────────────────────────────
  function serializarCSV(filas, cols) {
    const esc = v => {
      const s = String(v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    return [cols.join(",")]
      .concat(filas.map(f => cols.map(c => esc(f[c])).join(",")))
      .join("\n") + "\n";
  }

  // ── Duelo 1v1 y barrido (az_vs_9) ───────────────────────────────────────
  function correrDueloVs9(motor, cfgPJ, amenaza, reglas, seed) {
    motor.semilla(seed);
    const uA = motor.crearPJCarbon(cfgPJ, reglas);
    const uB = motor.crearUnidad(amenaza, reglas);
    // Mismos fixes que dueloCarbon(): TEC del jugador = TEC del rival (Fix 1)
    // y RS del jugador uniforme round(pool/9) (Fix 13).
    motor.igualarTECDueloCarbon(uA, uB);
    motor.uniformarRSJugadorCarbon(uA);
    uA.est.aliados = 0; // Fix 3a: Fronteras del Edén sólo replica aliados
    uB.est.aliados = 0;
    const res = motor.duelo(uA, uB, reglas);
    const ganoA = res.ganador === uA;
    const ganoB = res.ganador === uB;
    return {
      victoria: ganoA ? 1 : 0,
      derrota: ganoB ? 1 : 0,
      empate: (!ganoA && !ganoB) ? 1 : 0,
      limite: res.limite ? 1 : 0,
      ciclo: res.ciclo,
      danoInfligido: uA.est.stats.danoInfligido || 0,
      danoRecibido: uA.est.stats.danoRecibido || 0,
      habilidades: uA.est.stats.habilidadesUsadas || 0,
      psPJ: Math.max(0, uA.est.ps) / uA.d.psMax * 100,
      psEnemigo: Math.max(0, uB.est.ps) / uB.d.psMax * 100,
      error: null,
    };
  }

  // opciones: { N, SEED_BASE, MODOS, reglas, az20, check, motor, calib }
  //   motor: { crearPJCarbon, crearUnidad, duelo, semilla,
  //            igualarTECDueloCarbon, uniformarRSJugadorCarbon }
  //   calib: { calibrado(az,uPJ,reglas), tirada(az,uPJ,reglas) }
  function barridoVs9(op) {
    const N = op.N;
    const MODOS = op.MODOS;
    const reglas = op.reglas;
    const az20 = op.az20 || AZ20;
    const motor = op.motor;
    const calib = op.calib;
    const check = op.check || function () {};

    const amenazas = {};
    for (const f of az20) amenazas[f.az] = op.crearAmenaza(f.az);

    // Contrato del modo max: la tirada completa reproduce el techo de la
    // tabla, la RS uniforme y el blindaje recortan el neto, y el neto nunca
    // supera al bruto.
    {
      const pjRef = motor.crearPJCarbon({ clase: "cazador", anima: 0 }, reglas);
      motor.uniformarRSJugadorCarbon(pjRef);
      for (const f of az20) {
        const t = calib.tirada(f.az, pjRef, reglas);
        check(`max AZ${f.az}: tirada completa = techo de tabla`, Math.abs(t.dano - f.dano) <= 2,
          JSON.stringify({ tirada: t.dano, tabla: f.dano }));
        check(`max AZ${f.az}: RS+blindaje recortan el neto`, t.netoPorTirada < t.brutoPorTirada,
          JSON.stringify({ neto: t.netoPorTirada, bruto: t.brutoPorTirada }));
        check(`max AZ${f.az}: neto por tirada >= 1`, t.netoPorTirada >= 1, t.netoPorTirada);
      }
    }

    const filas = [];
    const t0 = Date.now();

    for (let ci = 0; ci < CLASES_9.length; ci++) {
      const clase = CLASES_9[ci];
      for (const anima of ANIMAS) {
        const cfgPJ = { clase, anima, nombre: clase + "@" + anima };
        // RS/blindaje reales del PJ para la calibración MEDIO (con Fix 13).
        const uRef = motor.crearPJCarbon(cfgPJ, reglas);
        motor.uniformarRSJugadorCarbon(uRef);

        for (const f of az20) {
          const az = f.az;
          const base = amenazas[az];
          const cal = calib.calibrado(az, uRef, reglas);
          const calMax = calib.tirada(az, uRef, reglas);
          const variantes = {
            max: Object.assign({}, base, {
              dano: calMax.dano,
              danoTirada: calMax.dano,
            }),
            medio: Object.assign({}, base, {
              dano: cal.dano,
              danoCalibrado: cal.dano,
            }),
          };

          const acc = {};
          for (const modo of MODOS) {
            acc[modo] = {
              partidas: 0, victorias: 0, derrotas: 0, empates: 0, limite: 0,
              ciclos: 0, danoInfligido: 0, danoRecibido: 0,
              habilidades: 0, psPJ: 0, psEnemigo: 0, errores: 0,
            };
          }

          for (let i = 0; i < N; i++) {
            for (const modo of MODOS) {
              const seed = op.SEED_BASE
                + ci * 1000003
                + anima * 10007
                + az * 997
                + (modo === "medio" ? 500009 : 0)
                + i * 7919;
              let r;
              try {
                r = correrDueloVs9(motor, cfgPJ, variantes[modo], reglas, seed);
              } catch (e) {
                acc[modo].errores++;
                acc[modo].partidas++;
                if (!acc[modo].error) acc[modo].error = e;
                continue;
              }
              const a = acc[modo];
              a.partidas++;
              a.victorias += r.victoria;
              a.derrotas += r.derrota;
              a.empates += r.empate;
              a.limite += r.limite;
              a.ciclos += r.ciclo;
              a.danoInfligido += r.danoInfligido;
              a.danoRecibido += r.danoRecibido;
              a.habilidades += r.habilidades;
              a.psPJ += r.psPJ;
              a.psEnemigo += r.psEnemigo;
            }
          }

          for (const modo of MODOS) {
            const a = acc[modo];
            check(
              `${clase}@${anima} AZ${az} ${modo}: reparte ${N}`,
              a.victorias + a.derrotas + a.empates === a.partidas,
              JSON.stringify({ v: a.victorias, d: a.derrotas, e: a.empates, p: a.partidas })
            );
            check(`${clase}@${anima} AZ${az} ${modo}: sin excepción`,
              a.errores === 0, a.error && a.error.stack);
            const n = a.partidas || 1;
            filas.push({
              clase,
              anima,
              az,
              az_efectivo: base.azEfectivo != null ? base.azEfectivo : az,
              modo,
              partidas: a.partidas,
              victorias: a.victorias,
              derrotas: a.derrotas,
              empates: a.empates,
              limite: a.limite,
              winrate: a.victorias / n,
              winrate_pct: +(a.victorias / n * 100).toFixed(2),
              ciclos_medio: +(a.ciclos / n).toFixed(3),
              dano_infligido_medio: +(a.danoInfligido / n).toFixed(2),
              dano_recibido_medio: +(a.danoRecibido / n).toFixed(2),
              habilidades_medio: +(a.habilidades / n).toFixed(3),
              ps_restante_pct: +(a.psPJ / n).toFixed(2),
              ps_enemigo_pct: +(a.psEnemigo / n).toFixed(2),
              dano_enemigo: modo === "medio" ? cal.dano : calMax.dano,
              dano_tabla: f.dano,
              dano_tirada_bruto: +(modo === "medio" ? cal.dm.brutoImpacto : calMax.brutoPorTirada).toFixed(2),
              dano_tirada_neto: +(modo === "medio"
                ? cal.dm.pBas * Math.max(0, cal.dm.brutoImpacto - cal.dm.resEfectiva - cal.dm.blindajeTipo)
                : calMax.netoPorTirada).toFixed(2),
            });
          }
        }
        process.stdout.write(
          `  ${clase}@${anima} · AZ1-20 · ${N} duelos por celda/modo · ` +
          `${((Date.now() - t0) / 1000).toFixed(1)}s\n`
        );
      }
    }
    return { filas, amenazas };
  }

  // ── Equipos de grupo (envoltorios de grupo/* con motor inyectado) ───────
  function crearEquipoPJ(cfg, n, r, motor) {
    return GRUPO_EQUIPO.crearEquipoPJ(
      (c) => motor.crearPJCarbon(c, r),
      cfg.clase,
      { n, anima: cfg.anima, extra: cfg.animaInv != null ? { animaInv: cfg.animaInv } : undefined }
    );
  }

  function crearEquipoAZ(nivel, n, dano, r, motor) {
    return GRUPO_EQUIPO.crearEquipoAZ(n, {
      nivel, dano, reglas: r,
      rng: motor.rng,
      aplicarVarianteEnemigoCarbon: motor.aplicarVarianteEnemigoCarbon,
      aplicarPerfilRSEnemigoCarbon: motor.aplicarPerfilRSEnemigoCarbon,
      crearEnemigoMixto: motor.crearEnemigoMixto, crearUnidad: motor.crearUnidad,
    });
  }

  function crearEquipoMixtoAZ(sumPresupuesto, nEnemigos, refs, r, motor) {
    let referencias = refs;
    let reglas = r;
    let m = motor;
    // Acepta tanto (sum, n, refs, reglas, motor) como (sum, n, reglas, motor).
    if (m == null && r && typeof r === "object"
      && (r.crearUnidad || typeof r.rng === "function")) {
      m = r;
      if (!Array.isArray(refs)) { reglas = refs; referencias = []; }
    }
    return GRUPO_EQUIPO.crearEquipoMixtoAZ(sumPresupuesto, nEnemigos, referencias, {
      az20: AZ20,
      reglas,
      rng: m ? m.rng : undefined,
      aplicarVarianteEnemigoCarbon: m ? m.aplicarVarianteEnemigoCarbon : undefined,
      aplicarPerfilRSEnemigoCarbon: m ? m.aplicarPerfilRSEnemigoCarbon : undefined,
      crearEnemigoMixto: m ? m.crearEnemigoMixto : undefined,
      crearUnidad: m ? m.crearUnidad : undefined,
      danoMedioEnemigo: m ? m.danoMedioEnemigo : undefined,
    });
  }

  function crearEquipoAZPresupuesto(sumObjetivo, nEnemigos, refs, r, motor) {
    return GRUPO_EQUIPO.crearEquipoAZPresupuesto(sumObjetivo, nEnemigos, refs, {
      az20: AZ20,
      reglas: r,
      crearEnemigoMixto: motor.crearEnemigoMixto,
      crearUnidad: motor.crearUnidad,
      danoMedioEnemigo: motor.danoMedioEnemigo,
    });
  }

  function crearEquipoBoss(azBoss, nPJ, refs, r, motor) {
    return GRUPO_EQUIPO.crearEquipoBoss(azBoss, nPJ, refs, {
      az20: AZ20,
      reglas: r,
      rng: motor.rng,
      aplicarPerfilRSEnemigoCarbon: motor.aplicarPerfilRSEnemigoCarbon,
      crearEnemigoMixto: motor.crearEnemigoMixto,
      crearUnidad: motor.crearUnidad,
      danoMedioEnemigo: motor.danoMedioEnemigo,
    });
  }

  function aplicarContratoGrupo(eqPJ, eqEN, motor) {
    return GRUPO_EQUIPO.aplicarContratoGrupo(eqPJ, eqEN, {
      uniformarRSJugadorCarbon: motor.uniformarRSJugadorCarbon,
    });
  }

  function depsIniciativa(r, motor) {
    // `rng` consulta el RNG VIVO del motor (semilla() lo reemplaza).
    return { tirar: motor.tirar, pasivaSimDe: motor.pasivaSimDe, rng: motor.rng, reglas: r };
  }

  function iniciativaGrupo(unidades, r, motor) {
    return GRUPO_BATALLA.iniciativaGrupo(unidades, depsIniciativa(r, motor));
  }

  function batallaGrupo(eqPJ, eqEN, r, seed, motor) {
    motor.semilla(seed);
    const tec = aplicarContratoGrupo(eqPJ, eqEN, motor);
    return GRUPO_BATALLA.batallaGrupo(eqPJ, eqEN, {
      reglas: r,
      tec,
      turnoIA: motor.turnoIA,
      iniciativa: depsIniciativa(r, motor),
      truncarLog: 4000, // el log no se publica
    });
  }

  // opciones: { N, SEED_BASE, CLASES, ANIMAS_RUN, AZS, ESCS, reglas, az20,
  //            check, motor, calibracion }
  function barridoGrupo(op) {
    const N = op.N;
    const reglas = op.reglas;
    const motor = op.motor;
    const calib = op.calibracion;
    const check = op.check || function () {};
    const filas = [];
    const t0 = Date.now();
    let escIdx = -1;

    for (const esc of op.ESCS) {
      escIdx++;
      for (let ci = 0; ci < op.CLASES.length; ci++) {
        const clase = op.CLASES[ci];
        for (const anima of op.ANIMAS_RUN) {
          // PJ de referencia para la calibración del daño enemigo (RS uniforme).
          const ref = motor.crearPJCarbon({ clase, anima }, reglas);
          motor.uniformarRSJugadorCarbon(ref);
          const calCache = {};

          const acc = {
            partidas: 0, victorias: 0, derrotas: 0, empates: 0, limite: 0,
            ciclos: 0, danoInfligido: 0, danoRecibido: 0, habilidades: 0,
            psPJ: 0, psEN: 0, pjVivos: 0, enVivos: 0, errores: 0, error: null,
          };

          for (const azBase of op.AZS) {
            const nivel = nivelEnemigo(esc, azBase);
            if (!calCache[nivel]) {
              calCache[nivel] = calib.calibracionEnemigo(nivel, ref, {
                az20: op.az20 || AZ20, reglas, danoMedioEnemigo: motor.danoMedioEnemigo,
              });
            }
            const cal = calCache[nivel];

            for (let i = 0; i < N; i++) {
              const seed = op.SEED_BASE
                + escIdx * 1000003
                + ci * 10007
                + anima * 997
                + azBase * 7919
                + i * 104729;
              let claseCfg = clase;
              if (!op.mono && esc.pj > 1 && op.CLASES && op.CLASES.length > 1) {
                const pool = op.CLASES.filter((c) => c !== clase);
                const mix = [clase];
                let st = (Math.abs(seed | 0) * 2654435761) >>> 0;
                while (mix.length < esc.pj && pool.length) {
                  st = (Math.imul(st, 1664525) + 1013904223) >>> 0;
                  mix.push(pool.splice(st % pool.length, 1)[0]);
                }
                claseCfg = mix;
              }
              const eqPJ = crearEquipoPJ({ clase: claseCfg, anima }, esc.pj, reglas, motor);
              const eqEN = crearEquipoAZ(nivel, esc.az, cal.dano, reglas, motor);
              let r;
              try {
                r = batallaGrupo(eqPJ, eqEN, reglas, seed, motor);
              } catch (e) {
                acc.errores++;
                if (!acc.error) acc.error = e;
                continue;
              }
              acc.partidas++;
              acc.victorias += r.victoria;
              acc.derrotas += r.derrota;
              acc.empates += r.tablas;
              acc.limite += r.limite ? 1 : 0;
              acc.ciclos += r.ciclo;
              acc.danoInfligido += r.danoInfligido;
              acc.danoRecibido += r.danoRecibido;
              acc.habilidades += r.habilidades;
              acc.psPJ += r.psPJ;
              acc.psEN += r.psEN;
              acc.pjVivos += r.pjVivos;
              acc.enVivos += r.enVivos;
            }
          }

          check(`${esc.id} ${clase}@${anima}: reparte ${N * op.AZS.length}`,
            acc.victorias + acc.derrotas + acc.empates === acc.partidas,
            JSON.stringify({ v: acc.victorias, d: acc.derrotas, e: acc.empates, p: acc.partidas }));
          check(`${esc.id} ${clase}@${anima}: sin excepción`,
            acc.errores === 0, acc.error && acc.error.stack);

          const n = acc.partidas || 1;
          filas.push({
            escenario: esc.id,
            formato: `${esc.pj}v${esc.az}`,
            clase,
            anima,
            az_sweep: `${Math.min(...op.AZS)}-${Math.max(...op.AZS)}`,
            pj_iniciales: esc.pj,
            enemigos_iniciales: esc.az,
            aliados: Math.max(0, esc.pj - 1),
            nivel_enemigo_min: esc.nivelMin,
            nivel_enemigo_max: esc.nivelMax,
            partidas: acc.partidas,
            victorias: acc.victorias,
            derrotas: acc.derrotas,
            empates: acc.empates,
            limite: acc.limite,
            winrate: acc.victorias / n,
            winrate_pct: +(acc.victorias / n * 100).toFixed(2),
            ciclos_medio: +(acc.ciclos / n).toFixed(3),
            dano_infligido_medio: +(acc.danoInfligido / n).toFixed(2),
            dano_recibido_medio: +(acc.danoRecibido / n).toFixed(2),
            habilidades_medio: +(acc.habilidades / n).toFixed(3),
            ps_restante_pct: +(acc.psPJ / n).toFixed(2),
            ps_enemigo_pct: +(acc.psEN / n).toFixed(2),
            pj_vivos_medio: +(acc.pjVivos / n).toFixed(2),
            enemigos_vivos_medio: +(acc.enVivos / n).toFixed(2),
            errores: acc.errores,
          });
        }
        process.stdout.write(
          `  ${esc.id} · ${clase} · ${op.ANIMAS_RUN.map(a => "á" + a).join("/")} · ` +
          `${((Date.now() - t0) / 1000).toFixed(1)}s\n`
        );
      }
    }
    return { filas };
  }

  // ── Reportes por consola ────────────────────────────────────────────────
  function imprimirReporteVs9(filas, ctx) {
    const c = ctx || {};
    const MODOS = c.MODOS || ["max", "medio"];
    const az20 = c.az20 || AZ20;
    const OUT = c.OUT;
    const N = c.N == null ? 100 : c.N;
    const pad = (v, n) => String(v).padEnd(n);
    const padI = (v, n) => String(v).padStart(n);

    console.log(`\nCSV: ${OUT}`);
    console.log(`Filas: ${filas.length} (${CLASES_9.length} clases × ${ANIMAS.length} ánimas × ${az20.length} AZ × ${MODOS.length} modos)`);
    console.log(`Duelos: ${CLASES_9.length * ANIMAS.length * az20.length * MODOS.length * N}`);

    for (const modo of MODOS) {
      console.log(`\n── Winrate ${modo} · por clase/ánima (media simple AZ1-20) ──`);
      console.log(pad("Clase", 12) + ANIMAS.map(a => padI("á" + a, 9)).join("") + padI("media", 9));
      for (const clase of CLASES_9) {
        const porAnima = ANIMAS.map(anima => {
          const fs2 = filas.filter(f => f.modo === modo && f.clase === clase && f.anima === anima);
          return fs2.reduce((s, f) => s + f.winrate, 0) / (fs2.length || 1);
        });
        const media = porAnima.reduce((s, v) => s + v, 0) / (porAnima.length || 1);
        console.log(
          pad(clase, 12)
          + porAnima.map(v => padI((v * 100).toFixed(1) + "%", 9)).join("")
          + padI((media * 100).toFixed(1) + "%", 9)
        );
      }
    }

    const resumen = (modo, filtro) => {
      const fs2 = filas.filter(f => f.modo === modo && (!filtro || filtro(f)));
      const partidas = fs2.reduce((s, f) => s + f.partidas, 0);
      const victorias = fs2.reduce((s, f) => s + f.victorias, 0);
      const empates = fs2.reduce((s, f) => s + f.empates, 0);
      return { partidas, victorias, empates, wr: partidas ? victorias / partidas : 0 };
    };

    console.log("\n── Winrate global (9 clases × 3 ánimas × AZ1-20) ──");
    console.log(pad("Modo", 8) + padI("victorias", 12) + padI("partidas", 11)
      + padI("winrate", 10) + padI("empates", 10));
    for (const modo of MODOS) {
      const r = resumen(modo);
      console.log(pad(modo, 8) + padI(r.victorias, 12) + padI(r.partidas, 11)
        + padI((r.wr * 100).toFixed(1) + "%", 10) + padI(r.empates, 10));
    }

    console.log("\n── Guardián · winrate por ánima ──");
    console.log(pad("Modo", 8) + ANIMAS.map(a => padI("á" + a, 10)).join("")
      + padI("global", 10) + padI("partidas", 11));
    for (const modo of MODOS) {
      const porAnima = ANIMAS.map(anima => resumen(modo, f => f.clase === "guardian" && f.anima === anima));
      const global = resumen(modo, f => f.clase === "guardian");
      console.log(pad(modo, 8)
        + porAnima.map(r => padI((r.wr * 100).toFixed(1) + "%", 10)).join("")
        + padI((global.wr * 100).toFixed(1) + "%", 10)
        + padI(global.partidas, 11));
    }

    console.log("\n── Guardián · winrate por AZ (3 ánimas juntas) ──");
    console.log(pad("AZ", 5) + MODOS.map(m => padI(m, 10)).join(""));
    for (const f of az20) {
      const celdas = MODOS.map(modo => {
        const r = resumen(modo, x => x.clase === "guardian" && x.az === f.az);
        return padI((r.wr * 100).toFixed(1) + "%", 10);
      });
      console.log(pad("AZ" + f.az, 5) + celdas.join(""));
    }

    console.log("\n── max · daño por tirada completa (bruto y neto tras RS/blindaje) ──");
    console.log(pad("AZ", 5) + padI("tabla", 8) + padI("tirada", 8) + padI("neto", 8));
    for (const f of az20) {
      const celdas = filas.filter(x => x.modo === "max" && x.az === f.az);
      const media = k => celdas.reduce((s, x) => s + Number(x[k]), 0) / (celdas.length || 1);
      console.log(pad("AZ" + f.az, 5) + padI(f.dano, 8)
        + padI(media("dano_tirada_bruto").toFixed(0), 8)
        + padI(media("dano_tirada_neto").toFixed(0), 8));
    }
  }

  function imprimirReporteGrupo(filas, ctx) {
    const c = ctx || {};
    const ESCS = c.ESCS;
    const CLASES = c.CLASES;
    const ANIMAS_RUN = c.ANIMAS_RUN;
    const AZS = c.AZS;
    const OUT = c.OUT;
    const N = c.N == null ? 10 : c.N;
    const pad = (v, n) => String(v).padEnd(n);
    const padI = (v, n) => String(v).padStart(n);

    console.log(`\nCSV: ${OUT}`);
    console.log(`Filas: ${filas.length} = ${ESCS.length} escenarios × ${CLASES.length} clases × ${ANIMAS_RUN.length} ánimas`);
    console.log(`Combates: ${filas.reduce((s, f) => s + f.partidas, 0)} ` +
      `(${N} por celda escenario/clase/ánima/AZ; AZ ${Math.min(...AZS)}-${Math.max(...AZS)})`);

    for (const esc of ESCS) {
      console.log(`\n── ${esc.id} · ${esc.desc} · winrate por clase/ánima (AZ ${esc.nivelMin}-${esc.nivelMax}) ──`);
      console.log(pad("Clase", 12) + ANIMAS_RUN.map(a => padI("á" + a, 9)).join("") + padI("media", 9));
      for (const clase of CLASES) {
        const porAnima = ANIMAS_RUN.map(anima => {
          const rs = filas.filter(f => f.escenario === esc.id && f.clase === clase && f.anima === anima);
          return rs.reduce((s, f) => s + f.winrate, 0) / (rs.length || 1);
        });
        const media = porAnima.reduce((s, v) => s + v, 0) / (porAnima.length || 1);
        console.log(
          pad(clase, 12)
          + porAnima.map(v => padI((v * 100).toFixed(1) + "%", 9)).join("")
          + padI((media * 100).toFixed(1) + "%", 9)
        );
      }
    }

    console.log("\n── Winrate global por escenario ──");
    console.log(pad("Escenario", 11) + padI("victorias", 12) + padI("partidas", 11)
      + padI("winrate", 10) + padI("limite", 9) + padI("empates", 9));
    for (const esc of ESCS) {
      const rs = filas.filter(f => f.escenario === esc.id);
      const p = rs.reduce((s, f) => s + f.partidas, 0);
      const v = rs.reduce((s, f) => s + f.victorias, 0);
      const e = rs.reduce((s, f) => s + f.empates, 0);
      const l = rs.reduce((s, f) => s + f.limite, 0);
      console.log(pad(esc.id, 11) + padI(v, 12) + padI(p, 11)
        + padI((p ? v / p * 100 : 0).toFixed(1) + "%", 10)
        + padI(l, 9) + padI(e, 9));
    }
  }

  return {
    AZ20,
    AZ_FRACCIONALES: GRUPO_EQUIPO.AZ_FRACCIONALES,
    filaAZ: GRUPO_EQUIPO.filaAZ,
    tecDeAZ: GRUPO_EQUIPO.tecDeAZ,
    repartirAZPresupuesto: GRUPO_EQUIPO.repartirAZPresupuesto,
    escalarBossParaGrupo: GRUPO_EQUIPO.escalarBossParaGrupo,
    calcularAZBoss: GRUPO_EQUIPO.calcularAZBoss,
    crearBossAZ: GRUPO_EQUIPO.crearBossAZ,
    crearEquipoAZPresupuesto,
    crearEquipoMixtoAZ,
    crearEquipoBoss,
    CLASES_9,
    ANIMAS,
    ESCENARIOS,
    COLS_VS9,
    COLS_GRUPO,
    parseLista,
    parseAZs,
    nivelEnemigo,
    resolverEscenarios,
    instalarTablaAmenazas,
    serializarCSV,
    barridoVs9,
    barridoGrupo,
    crearEquipoPJ,
    crearEquipoAZ,
    aplicarContratoGrupo,
    iniciativaGrupo,
    imprimirReporteVs9,
    imprimirReporteGrupo,
  };
});
