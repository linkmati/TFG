# Refactor Carbono — Fase 5 (`az/`)

Fecha: 2026-11-19 · Directorio: `simulador/nuevo_sim_carbon`

## Contexto y decisión

`az_vs_9.js` (517 L) y `az_grupo.js` (463 L) repetían la misma tabla AZ20, la
calibración del daño enemigo, la construcción de amenazas, el contrato
Carbono y la serialización CSV. La Fase 5 los convierte en CLIs finos y mueve
las piezas compartidas a `az/`:

- `az/tablas.js` — tablas canónicas, parseo de args, sustitución en memoria
  de `AMENAZAS`, CSV con quoting congelado, barridos completos y reportes por
  consola.
- `az/amenaza.js` — amenaza AZ canónica y validación del contrato Carbono
  (1v1 y grupo).
- `az/calibracion.js` — modos `medio` (bruto medio por impacto) y `max`
  (tirada completa BAS+AGR+CRIT) + calibración de grupo.
- `test_az.js` — suite nueva de los tres módulos.

Los tres módulos son **UMD sin efectos secundarios**: publican `module.exports`
y `globalThis.SOTS_AZ_*`, no tocan `AMENAZAS` al importarse y no custodian el
motor (reciben `crearPJCarbon`, `duelo`, `turnoIA`, `danoMedioEnemigo`, etc.).

Snapshot de rollback de la ola 0:

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase5_w0.tar.gz
```

## Archivos

| Archivo | Líneas | Contenido |
| --- | ---: | --- |
| `az/tablas.js` | 615 | `AZ20`, `CLASES_9`, `ANIMAS`, `ESCENARIOS`, `COLS_VS9`, `COLS_GRUPO`, `parseLista`, `parseAZs`, `nivelEnemigo`, `resolverEscenarios`, `instalarTablaAmenazas`, `serializarCSV`, `barridoVs9`, `barridoGrupo`, `imprimirReporteVs9`, `imprimirReporteGrupo` |
| `az/amenaza.js` | 197 | `crearAmenazaAZ`, `crearAmenazas`, `validarContratoVs9`, `validarContratoGrupo` |
| `az/calibracion.js` | 130 | `danoCalibradoPara`, `danoTiradaCompletaPara`, `calibracionEnemigo` |
| `az_vs_9.js` | **53** | CLI fino 1v1 (antes 517) |
| `az_grupo.js` | **60** | CLI fino de grupo (antes 463) |
| `test_az.js` | 187 | 36 aserciones nuevas |

Carga del motor idéntica a Fase 4: `require("./systems/sots/index.js")` publica
`SOTS_SYS_*` y después se evalúan los 7 archivos con `vm.runInThisContext`.
Los CLIs sólo parsean args, inyectan el motor, escriben el CSV e imprimen.

## Invariantes respetados

1. **CSV byte a byte:** `az_vs_9.csv` y `az_grupo.csv` regenerados por el
   refactor son idénticos (`cmp`, 0 bytes) a la salida del código pre-refactor
   del snapshot W0, tanto con `--n=2` como en el barrido completo por defecto.
2. **SHA-256 congelados intactos** (idénticos a Fase 4):

   | Archivo | SHA-256 |
   | --- | --- |
   | `datos.js` | `c15a126d68530ac49da434a8e781ccf5e892e5da7bc28ce907ab46209133ba2f` |
   | `habilidades_9.js` | `7dca6878c3000d6b68e53c95714c5316f5ebd2372fe3d4a79a46f5f9af8d4fc5` |
   | `motor_carbon.js` | `a03b42cef80aafbcb9723e2d386460fd7c06e9688925ee7ca539a1a604d66b16` |
   | `../motor.js` | `b72f2c4bd421584ebf5c904e9501b712ce970e7094e06a1bbfad39ad998b55a7` |

3. **RNG vivo:** `core/rng.js` no guarda estado; el motor reasigna su `RNG`
   dentro de `semilla(s)`. Por eso la iniciativa de grupo recibe
   `rng: () => RNG()` como acceso dinámico y no una referencia capturada por
   valor. Capturarla congelaba el flujo aleatorio y desviaba los winrates; es
   la única trampa encontrada durante la extracción.
4. **Mismo orden de tiradas:** el barrido crea equipos, llama `semilla(seed)`
   y ejecuta la batalla en el mismo orden que antes; sólo se movió el código
   de sitio.
5. **Sin dobles descuentos:** `max` sigue alimentando el BRUTO de la tirada y
   el duelo aplica RS, blindaje, EE, imbuidos, reacciones, AP/AS e iniciativa
   una sola vez.

## Golden files

Los `az_vs_9.csv` / `az_grupo.csv` versionados (15-nov) **no** reproducen la
salida del código del 19-nov: tienen drift previo a esta fase. Por eso el
golden de bytes es la salida W0 generada antes de editar:

| Golden W0 (completo) | SHA-256 |
| --- | --- |
| `w0_az_vs_9_full.csv` (1.081 líneas) | `5ef4665b74fc11e23c2032c543118abae7df729be0b7787edeec74b2c97da5c2` |
| `w0_az_grupo_full.csv` (109 líneas) | `d221735649a88f95ae99c4663d4f3652dc45ea6bd5ea7a64b97e4b66bdb8d6de` |

SHA-256 del refactor (idénticos a W0):

| Salida | SHA-256 |
| --- | --- |
| `az_vs_9.csv` completo | `5ef4665b74fc11e23c2032c543118abae7df729be0b7787edeec74b2c97da5c2` |
| `az_grupo.csv` completo | `d221735649a88f95ae99c4663d4f3652dc45ea6bd5ea7a64b97e4b66bdb8d6de` |

Los CSV versionados se dejan intactos (`7807695…` y `f9dfe5f…`) para no
sobrescribir artefactos ajenos a esta fase; el snapshot W0 permite regenerar
el golden de bytes en cualquier momento.

## Validación ejecutada

```
cmp W0/az_vs_9 n=2  → 0 bytes   (1.081 líneas)
cmp W0/az_grupo n=2 → 0 bytes   (109 líneas)
cmp completo vs_9   → 0 bytes   (108.000 duelos, 27 s)
cmp completo grupo  → 0 bytes   (21.600 combates, 13 s)
```

Suites (todas verdes):

| Suite | Resultado |
| --- | --- |
| `test_az.js` (nueva) | 36 ok · 0 fallas |
| `test_sots_system.js` | 18 ok · 0 fallas |
| `test_rt_carbon.js` | 8 ok · 163/163 contratos · 0 fallas |
| `test_spec_usuario.js` | 55 ok · 0 fallas |
| `test_nuevos_fixes.js` | 123 ok · 0 fallas |
| `test_carbon.js` | 175 aserciones · TODO OK |
| `auditar_9.js` | validación carbono 0 errores · runtime vivo 133/149 |

No se modificó `auditar_9.js`, `datos.js`, `habilidades_9.js`,
`habilidades_9_carbon.js` ni `motor_carbon.js`.
