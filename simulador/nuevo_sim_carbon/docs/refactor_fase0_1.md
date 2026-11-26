# Refactor Carbono — Fase 0 y Fase 1

Fecha: 2026-11-18 · Directorio: `simulador/nuevo_sim_carbon`

## Fase 0 — Línea base

### Estado git

`nuevo_sim_carbon/` **no es un repositorio git propio**. El repositorio que lo
contiene (`/Users/matiasbay/Documents/Obsidian/sots-dev`) **no versiona** esta
carpeta: `git ls-files` no encuentra `motor_carbon.js` y todo `simulador/`
aparece como no rastreado (`?? ../`). Por eso no se creó un tag `pre-refactor`:
un tag en el repo del vault no capturaría estos archivos y daría una falsa
sensación de rollback.

Sustituto verificado (snapshot inmutable antes de tocar código):

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase0.tar.gz
```

SHA-256 de los archivos clave en ese snapshot:

| Archivo | SHA-256 |
| --- | --- |
| `motor_carbon.js` | `dac5df2c1c79ef2931373db5608e5bc4ff96d67dee053695b81329437e56a1a0` |
| `datos.js` | `c15a126d68530ac49da434a8e781ccf5e892e5da7bc28ce907ab46209133ba2f` |
| `habilidades_9.js` | `7dca6878c3000d6b68e53c95714c5316f5ebd2372fe3d4a79a46f5f9af8d4fc5` |
| `habilidades_9_carbon.js` | `2f509cde3df6366730b097ce86db4766d93c987021d219dd398803187337a768` |

### Auditoría base

```
node auditar_9.js > reporte_auditoria_9.baseline.json
```

Salida guardada (idéntica tras el refactor):

```
Baseline: 7.38/10  (contrato 9.99 · fidelidad 7.78 · runtime 4.23)
Carbon:   9.68/10  (contrato 10 · fidelidad 10 · runtime 8.93)
Delta:    +2.3  ·  parches carbono: 248
Validación carbono: 0 errores · runtime vivo: 133/149
```

### Tests base (antes del refactor)

`test_carbon.js` 175 ok · `test_nuevos_fixes.js` 123 ok ·
`test_spec_usuario.js` 55 ok · 5 suites legacy 1.395 aserciones ok.

## Fase 1 — Extracción de utilidades puras

### Módulos nuevos

| Archivo | API | Notas |
| --- | --- | --- |
| `core/rng.js` | `mulberry32(a)`, `crearRng(semilla)` | Sin estado; el motor conserva `let RNG = Math.random;`. |
| `core/dice.js` | `d6(rng)`, `dN(rng, caras)`, `tirarDados(rng, n, caras)`, `sumaDados(rng, n, caras)` | PRNG inyectado; no conoce reglas. |
| `transcripts/sink.js` | `pct(n, d)`, `media(arr)`, `clonar(v)`, `firmaArchivo(archivo, baseDir)` | `firmaArchivo` resuelve `fs`/`crypto` de forma perezosa y conserva el formato `sha256[0..16] + "…"`. |

Los tres usan el mismo patrón UMD: `require()` en Node, `globalThis.SOTS_RNG`
/ `SOTS_DICE` / `SOTS_SINK` cuando se evalúan como script (contextos `vm`).

### Fachada `motor_carbon.js`

- `let RNG = Math.random;` se conserva literal (contrato verificado por
  `test_carbon.js`).
- `semilla()` y `d6()` ahora delegan en `core/rng.js` y `core/dice.js`; no hay
  copias locales del PRNG ni del dado.
- `module.exports` re-exporta `mulberry32`, `pct`, `media`, `clonar` y
  `firmaArchivo` además de la API existente.
- Carga de módulos en tres entornos, sin duplicar código:
  1. `require()` de Node.
  2. Contextos `vm` con `core/*` ya evaluado (`globalThis.SOTS_*`).
  3. `vm.runInThisContext` de las suites legacy (sin `require`, con `process`).

### Consumidores deduplicados

- `auditar_9.js`: `clonar` desde `transcripts/sink.js`.
- `generar_transcripts_carbon.js`, `_1v1_9.js`, `_4v2_9.js`, `_4v4_9.js`,
  `_4v8.js`: `pct`/`media`/`firmaArchivo` desde `transcripts/sink.js`.
- Listas de carga actualizadas (core antes del motor) en: `test_carbon.js`,
  `test_nuevos_fixes.js`, `test_spec_usuario.js`, `az_grupo.js`, `az_vs_9.js`
  y los cinco generadores.

### Verificación

| Suite | Resultado |
| --- | --- |
| `node test_carbon.js` | 175 ok · 0 fallas (incluye las 5 suites legacy = 1.395) |
| `node test_nuevos_fixes.js` | 123 ok · 0 fallas |
| `node test_spec_usuario.js` | 55 ok · 0 fallas |
| `node auditar_9.js` | 9.68/10; JSON idéntico al baseline salvo `meta.generado` |
| `node generar_transcripts_carbon.js` | OK; transcripción idéntica al snapshot pre-refactor salvo la fila de hash de `motor_carbon.js` |

La tabla de hashes de los transcripts ahora incluye también los tres archivos
nuevos, por diseño.
