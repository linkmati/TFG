# Refactor Carbono — Fase 6 (`core/` + contratos + transcripts)

Fecha: 2026-11-22 · Directorio: `simulador/nuevo_sim_carbon`

## Contexto y decisión

Las fases 1–5 dejaron `motor_carbon.js` como un monolito de 5.094 líneas que
contenía a la vez utilidades puras, física, IA, economía de acciones y la
fachada de exportación. La Fase 6 separa **físicamente** el runtime, define
contratos de sistema y convierte los generadores en consumidores de módulos
compartidos, sin tocar los archivos congelados ni la física:

- `core/motor_runtime.js` — motor completo (5.067 L) movido desde
  `motor_carbon.js` con sus tres modos de carga históricos intactos.
- `core/motor_util.js` — utilidades puras extraídas (78 L).
- `motor_carbon.js` — fachada de **64 líneas** (<100) que sólo resuelve el
  entorno de carga.
- `systems/_interface.js` — contratos canónicos de `motor`, `sots`,
  `transcripts` y `grupo`.
- `systems/sots/adapter.js` + 4 `systems/adapters/*.adapter.stub.js`.
- `transcripts/{instrumentacion,sondas,duelo1v1,grupo_reportes,stack}.js` y
  `transcripts/sink.js` ampliado.
- `test_system_rules.js` (15 comprobaciones) y `test_transcripts.js` (11).

Snapshot de rollback W0:

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase6_w0.tar.gz
```

Congelados intactos (idénticos a Fase 5):

| Archivo | SHA-256 |
| --- | --- |
| `datos.js` | `c15a126d68530ac49da434a8e781ccf5e892e5da7bc28ce907ab46209133ba2f` |
| `habilidades_9.js` | `7dca6878c3000d6b68e53c95714c5316f5ebd2372fe3d4a79a46f5f9af8d4fc5` |
| `../motor.js` | `b72f2c4bd421584ebf5c904e9501b712ce970e7094e06a1bbfad39ad998b55a7` |
| `auditar_9.js` | `4e5691f2cc69d4bb30852a31269343d03db039cdd436c1080729ab84456e6e11` |

## W0 · snapshot y goldens

Se congelaron los artefactos de comportamiento antes de editar:

| Golden | SHA-256 W0 |
| --- | --- |
| `metricas_1v1_9.json` | `9842a5e6e0bfec3dcc56a7c091e68c083fafb9c2bacc5cc1d5b521e0f172e8aa` |
| `reporte_auditoria_9.json` | `22ec50df12a1dfdce9cd2cc5c3da3d86d7c18a1ef8ca5b6ef58d91bdc7602d7c` |
| `transcripts_carbon.md` | `54addb64dc16cd58ad8c137d869d2f7291da5305e866ff783dac29d7daa63d64` |
| `transcripts_1v1_9.md` | `454efcfb88bfd49b29b0a3bf330ce62509e595d00a54a150cc071780b0899f4f` |
| `transcripts_4v2_9.md` | `dd5773e4a0e63f38fb1c057a901b6b64f237d4fc30dce6ace4cab9765d912bb5` |
| `transcripts_4v4_9.md` | `94f73ebc899cc030b7e87b52ec8b9fa48fa11816f101b57c37342f4caee95fc6` |
| `transcripts_4v8_9.md` | `5aaf543238a49d68c3ac6ef737f4a2bbdfb79dece8da679779ece7626e03c9f0` |

Línea base de suites: las 6 suites existentes ya estaban verdes (18 · 8/163 ·
36 · 55 · 123 · 175), y `auditar_9.js` daba **9.68** con fidelidad 472/472 y
runtime 133/149.

## W1 · Contratos de sistema

`systems/_interface.js` es un módulo UMD sin dependencias ni efectos
secundarios. Publica cuatro contratos inmutables y un validador:

| Contrato | Claves requeridas |
| --- | --- |
| `motor` | `crearPJ`, `crearUnidad`, `resolverAtaque`, `aplicarDano`, `duelo`, `semilla`, `reglasCarbon` |
| `sots` | `datos`, `clases`, `habilidades`, `SOTS_FILES`, `crearContextoStandalone` |
| `transcripts` | `sink`, `instrumentacion`, `sondas`, `duelo1v1`, `grupoReportes` |
| `grupo` | `crearEquipoPJ`, `fichaPJ`, `batallaGrupo`, `iniciativaGrupo` |

API: `validar(nombre, impl) → { ok, stub, faltan, motivo }`, `exigir`,
`crearInterface(bindings)`, `crearStub(nombre)` y `faltantes`.

Archivos:

| Archivo | L | Rol |
| --- | ---: | --- |
| `systems/_interface.js` | 142 | contratos + validación + stubs |
| `systems/sots/adapter.js` | 47 | adaptador real (referencias, sin copiar) |
| `systems/adapters/motor.adapter.stub.js` | 16 | stub `motor` |
| `systems/adapters/sots.adapter.stub.js` | 16 | stub `sots` |
| `systems/adapters/transcripts.adapter.stub.js` | 16 | stub `transcripts` |
| `systems/adapters/grupo.adapter.stub.js` | 16 | stub `grupo` |
| `test_system_rules.js` | 176 | 15 comprobaciones |

El adaptador SOTS conserva **identidad** con `systems/sots/index.js`
(`datos === SOTS.datos`, etc.), se congela y expone `tiene/claves` sin mutar la
fuente. Los stubs declaran `esStub: true` y todos sus métodos fallan con el
nombre del método en el mensaje; `validar` nunca los confunde con una
implementación real.

## W2 · Reporte, instrumentación y wrappers

`transcripts/sink.js` (89 L) mantiene `pct`, `media`, `clonar` y
`firmaArchivo`, y añade utilidades puras: `contar`, `sumar`, `ordenar`
(no muta), `agrupar`, `formatearTabla` y `crearColector`.

Módulos nuevos:

| Archivo | L | Contenido |
| --- | ---: | --- |
| `transcripts/instrumentacion.js` | 82 | `crearInstrumentacion` · envuelve funciones contando llamadas/errores sin tocar `this`, argumentos ni retorno |
| `transcripts/sondas.js` | 104 | `sondarLog`, `sondarDuelo`, `crearSonda`, `validarSonda`, etiquetas canónicas |
| `transcripts/duelo1v1.js` | 86 | `correr`, `resumir`, `barrido`, `tablaResumen` sobre API inyectada |
| `transcripts/grupo_reportes.js` | 92 | `fichaUnidad`, `resumirGrupo`, `tablaEquipos`, `lineaResultado` |
| `transcripts/stack.js` | 74 | orden canónico y expansión `util → runtime → fachada` |
| `test_transcripts.js` | 243 | 11 comprobaciones |

Los **5 generadores** (`generar_transcripts_{carbon,1v1_9,4v2_9,4v4_9,4v8}.js`)
ya no duplican la secuencia de carga: delegan en `transcripts/stack.js`
(`cargarEnContexto` / `cargarEnContextoActual`). El texto de prosa y las tablas
propias de cada transcript se conservan deliberadamente para mantener la
identidad de bytes; la instrumentación/sondas nuevas se validan en
`test_transcripts.js` sin alterar la salida publicada.

`test_transcripts.js` también ejecuta un duelo real (Cazador vs Guardián,
seed 123) dos veces y comprueba que envolver el motor con instrumentación
produce exactamente el mismo ciclo/PS/log.

## W3 · Extracción física a `core/`

| Archivo | L | Rol |
| --- | ---: | --- |
| `core/motor_runtime.js` | 5.067 | física completa, IA, economía AP/AS, contratos RT |
| `core/motor_util.js` | 78 | `clamp`, `escalon`, `podDeAnima`, carga FUE+3, pools AS, alcance por tamaño |
| `motor_carbon.js` | **64** | fachada de carga y export |

La fachada resuelve tres entornos:

1. **Node/`require`** → `module.exports = require("./core/motor_runtime.js")`.
2. **`vm.runInThisContext`** (suites legacy y `4v4`/`az`) → busca el runtime por
   `__dirname`, cwd y `process.argv[1]`, y lo evalúa en el mismo contexto global
   para que las funciones sigan visibles como antes.
3. **Contexto vm sin `require`/`process`** (tests y generadores) → el runtime
   ya fue precargado por `transcripts/stack.js` o por `CORE_FILES`.

`core/motor_runtime.js` conserva literalmente la física: sólo se movió de
archivo y se sustituyeron las utilidades puras por su import desde
`core/motor_util.js`. `RNG` sigue siendo una binding de nivel superior del
script, por lo que `vm.runInContext("RNG = ...")` de las suites sigue
afectando al motor real.

Ajustes necesarios en suites no congeladas:

- `test_carbon.js` evalúa `core/motor_runtime.js` + `motor_carbon.js` en el
  hueco histórico del motor y concatena ambas fuentes para las invariantes
  estáticas (`RNG` sin sembrar, cero ramas por id, sin funciones duplicadas).
- `test_nuevos_fixes.js` y `test_spec_usuario.js` precargan
  `core/motor_util.js` y expanden runtime → fachada.
- Los generadores y `az_*` se apoyan en `stack.js` o en la autocarga de la
  fachada; no se editó ningún congelado.

## W4 · Regresión y goldens

### 8 suites verdes

```text
node test_sots_system.js    18 ok · 0 fallas
node test_rt_carbon.js       8 ok · 163/163 contratos · 0 fallas
node test_az.js             36 ok · 0 fallas
node test_system_rules.js   15 ok · 0 fallas   (nueva)
node test_transcripts.js    11 ok · 0 fallas   (nueva)
node test_spec_usuario.js   55 ok · 0 fallas
node test_nuevos_fixes.js  123 ok · 0 fallas
node test_carbon.js        175 aserciones · TODO OK (incluye 1.395 legacy)
```

Total superior: **441 comprobaciones** nuevas+existentes, sin fallas.

### Goldens

| Golden | Resultado |
| --- | --- |
| `metricas_1v1_9.json` | SHA-256 idéntico a W0 (`9842a5…`) |
| `reporte_auditoria_9.json` | `deepStrictEqual` con W0 tras eliminar sólo `meta.generado`; nota **9.68**, fidelidad **472/472**, parches **248**, runtime **133/149** |
| `az_vs_9.csv --n=2` | `cmp` contra golden Fase 5: **0 bytes** |
| `az_grupo.csv --n=2` | `cmp` contra golden Fase 5: **0 bytes** |
| `transcripts_{carbon,1v1,4v2,4v4,4v8}` | cuerpo de combate idéntico con las mismas seeds; sólo cambian `Generado:` y las filas de hash de `transcripts/sink.js` y `motor_carbon.js` (archivos modificados a propósito). `test_transcripts` ancla el transcript Carbono normalizado (`a8194093…`, 1.227 líneas) |

Los `.md` versionados se restauraron a sus bytes W0 para no ensuciar el
golden; la verificación se hizo generando a temporales y comparando el cuerpo
normalizado:

- 4v2: `--seeds=101…109` en código W0 y Fase 6 → **0 líneas de diferencia**
  fuera de timestamp/hashes.
- 4v4: `Math.random` fijado y misma referencia `az_grupo.csv` → **0 líneas**.
- 4v8: `--mc=50` y `Math.random` fijado → **0 líneas**.

### Gate de aceptación

```text
ls -l motor_carbon.js                 → 64 líneas (<100)
test -f systems/_interface.js         → OK
8 suites                              → exit 0
metricas/reporte/az                   → idénticos
congelados                            → SHA-256 intactos
```

## Cómo validar

```bash
node test_sots_system.js
node test_rt_carbon.js
node test_az.js
node test_system_rules.js
node test_transcripts.js
node test_spec_usuario.js
node test_nuevos_fixes.js
node test_carbon.js

node auditar_9.js
# comparar reporte_auditoria_9.json sin meta.generado

node az_vs_9.js --n=2 --out=/tmp/az_vs_n2.csv
cmp /tmp/az_vs_n2.csv \
  /var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/fase5_w0/w0_az_vs_9_n2.csv

node az_grupo.js --n=2 --out=/tmp/az_grupo_n2.csv
cmp /tmp/az_grupo_n2.csv \
  /var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/fase5_w0/w0_az_grupo_n2.csv

node generar_transcripts_carbon.js
node generar_transcripts_1v1_9.js
node generar_transcripts_4v2_9.js --seeds=101,102,103,104,105,106,107,108,109
node generar_transcripts_4v4_9.js
node generar_transcripts_4v8.js
```

Los transcripts regenerados sólo difieren del golden en la línea `Generado:`
y en las firmas de los archivos que esta fase cambió; el contenido de combate
es idéntico.
