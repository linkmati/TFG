# Refactor Carbono — Fase 4 (`systems/sots/`)

Fecha: 2026-11-19 · Directorio: `simulador/nuevo_sim_carbon`

## Contexto y decisión

Las fases 0–3 dejaron `datos.js`, `habilidades_9.js`, `habilidades_9_carbon.js`
y `motor_carbon.js` como un stack monolítico: los datos, los 9 kits base y el
overlay Carbono sólo existían como variables globales encadenadas por `vm`.
La Fase 4 extrae la **fuente canónica standalone** del sistema SOTS a
`systems/sots/` sin tocar los originales congelados:

- `systems/sots/` es autocontenido (no carga `datos.js` ni `habilidades_9.js`).
- Los módulos son **UMD sin efectos secundarios**: al importarse sólo publican
  `globalThis.SOTS_SYS_*` y `module.exports`; nunca mutan `CLASES`, `ATRS` ni
  `HABILIDADES_9_POR_CLASE`.
- `habilidades_9_carbon.js` queda como fachada de ~85 líneas que invoca
  `instalarOverlayCarbon(root, base)`.
- `motor_carbon.js` registra `CORE_CARBON.sots` y delega en él las tablas
  canónicas (`ATRS_CARBON`, `ARMA_CARBON`, `TRIGGERS_VALIDOS_CARBON`,
  `TERRENOS_CARBON`, `crearReglasCarbon`).

`nuevo_sim_carbon/` sigue sin ser un repositorio git propio. Snapshot de
rollback de la ola 0:

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase4_w0.tar.gz
```

SHA-256 de los archivos congelados (idénticos a Fase 0):

| Archivo | SHA-256 |
| --- | --- |
| `datos.js` | `c15a126d68530ac49da434a8e781ccf5e892e5da7bc28ce907ab46209133ba2f` |
| `habilidades_9.js` | `7dca6878c3000d6b68e53c95714c5316f5ebd2372fe3d4a79a46f5f9af8d4fc5` |
| `../motor.js` | `b72f2c4bd421584ebf5c904e9501b712ce970e7094e06a1bbfad39ad998b55a7` |

`auditar_9.js` no se editó.

## Módulos nuevos (`systems/sots/`)

Orden topológico = `SOTS_FILES` de `systems/sots/index.js` (24 archivos).

| Archivo | Global UMD | Contenido |
| --- | --- | --- |
| `datos/atributos.js` | `SOTS_SYS_ATRS` | `ATRS` (8), `ATRS_NOMBRE`, `ATRS_CARBON` (7), `aplicarVistaAtributosCarbon` |
| `datos/tipos_dano.js` | `SOTS_SYS_TIPOS_DANO` | `TIPOS_DANO`, `TIPOS_DANO_LISTA` |
| `datos/equipo.js` | `SOTS_SYS_EQUIPO` | `ARMAS`, `ESCUDOS`, `ARMADURAS`, `ARMA_CARBON`, `ETIQUETA_ARMA` |
| `datos/estados_poderes.js` | `SOTS_SYS_ESTADOS_PODERES` | `EES` (11), `EE_FIRMA`, `EE_ALIAS`, `PODERES`, `ANIMA_ECS`, `ANIMA_ECS_MAX`, `DANO_MEDIO_MODELO` |
| `datos/amenazas.js` | `SOTS_SYS_AMENAZAS` | `AMENAZAS`, `AZ20` (20 niveles), `tablaAmenazas`, `aFormatoAmenazaMotor` |
| `datos/reglas.js` | `SOTS_SYS_REGLAS` | `REGLAS_DEF`, `CONFIG_DEF`, `CONSTRAINTS_9`, `TRIGGERS_BASE_9`, `TRIGGERS_VALIDOS_CARBON`, `TERRENOS_CARBON`, `crearReglasCarbon` |
| `datos/index.js` | `SOTS_SYS_DATOS` | Agregador + `clonarDatosBase()` |
| `clases/catalogo.js` | `SOTS_SYS_CLASES_CAT` | `CLASES_BASE` (22 clases), `CLASES_ORDEN` (9), `NOMBRES_9`, `PTS_9`, `CONTEO_ESPERADO_9`, costes de Ánima y tablas Tormenta |
| `clases/builders.js` | `SOTS_SYS_CLASES_BUILD` | `statsRef`, `prepararKitBase` (sin T1), `prepararKitCarbon` (T1=1, T2=4, T3=9), `hidratarClasesEnSitio`, `presetPJCarbon` |
| `clases/index.js` | `SOTS_SYS_CLASES` | Agregador |
| `habilidades/tormenta.js` | `SOTS_SYS_HAB_TORMENTA` | `HABILIDADES_TORMENTA` (16), `PASIVAS_TORMENTA` congeladas + `clonarTormenta()` |
| `habilidades/kits/{9 clases}.js` | `SOTS_SYS_KIT_<CLASE>` | Kit base literal de `habilidades_9.js` (sin parches) |
| `habilidades/base_9.js` | `SOTS_SYS_HAB_BASE9` | Ensambla 97 habilidades + 52 pasivas = 149; `clonarKitsBase9`, `validarHabilidades9`, `resumenBase9` |
| `habilidades/carbon_ops.js` | `SOTS_SYS_HAB_OPS` | 196 `OPS` + 52 `OPS_CAT_DOC` en orden literal, `get/set/delPath`, `buscar`, `aplicarOps(kits, ops, ledger)` |
| `habilidades/carbon_overlay.js` | `SOTS_SYS_HAB_CARBON` | `CAPACIDADES_CARBON_9`, `construirKitsCarbon`, `validarHabilidades9Carbon`, `resumenCarbon`, `instalarOverlayCarbon(root, base, clasesRef?)` |
| `habilidades/index.js` | `SOTS_SYS_HABILIDADES` | Agregador |
| `index.js` | `SOTS_SYSTEM_SOTS` | `SOTS_FILES`, `SOTS_CORE_FILES`, `datos`, `clases`, `habilidades`, `crearContextoStandalone({ carbon })` |

## Fachadas y consumidores editados

| Archivo | Cambio |
| --- | --- |
| `habilidades_9_carbon.js` | 1.067 L → 85 L: resuelve `SOTS_SYS_HAB_CARBON`, obtiene la base (`root.HABILIDADES_9_POR_CLASE` o `require("./habilidades_9.js")`) y llama `instalarOverlayCarbon`. Pasa `CLASES` léxica explícitamente para conservar el parcheo in-place en `auditar_9.js` (donde el overlay se resuelve por `require`). |
| `motor_carbon.js` | `CORE_CARBON.sots` + delegación de constantes y `reglasCarbon`. Se conservan las 4 zonas vigiladas por regex y los 163 contratos `RT_CARBON`. |
| `grupo/equipo.js` | `AZ20` y `ETIQUETA_ARMA` desde `SOTS_SYS_AMENAZAS` / `SOTS_SYS_EQUIPO`; se elimina la tabla local duplicada. |
| `generar_transcripts_1v1_9.js` | Elimina la tabla `AZ20` inline; usa `systems/sots/datos/amenazas.js`. |
| `test_carbon.js`, `test_nuevos_fixes.js`, `test_spec_usuario.js` | `SOTS_CORE_FILES` en el preload de `vm` (incluye `ctxTormenta` y `ctx3`). |
| `generar_transcripts_{carbon,1v1_9,4v2_9,4v4_9,4v8}.js` | Precarga de `SOTS_CORE_FILES` **fuera** de `ARCHIVOS`, de modo que la tabla `firmaArchivo` de los `.md` conserva exactamente las mismas filas. |
| `az_grupo.js`, `az_vs_9.js` | `require("./systems/sots/index.js")` publica los globales antes de `vm.runInThisContext`; `AZ20` sale de `grupo/equipo.js`. |

## Invariantes respetados

1. **Originales intactos:** `datos.js`, `habilidades_9.js`, `../motor.js` y
   `auditar_9.js` conservan su SHA-256.
2. **Modo B (vm sin `require`):** los 24 archivos de `SOTS_CORE_FILES` se
   evalúan como scripts y publican `var`/`globalThis.SOTS_SYS_*`.
3. **Modo B2 (`ctx3`, sin `habilidades_9_carbon.js`):** importar
   `systems/sots/*` no añade el gate T1 ni parchea `CLASES`; el gate sigue en
   `{t2:4, t3:9}`.
4. **Modo A (`auditar_9.js`, con `require`):** la fachada pasa la `CLASES`
   léxica al overlay, por lo que `meta.fuentes.carbon` y `carbon.cargas.ok`
   permanecen idénticos.
5. **Determinismo:** `OPS` y `OPS_CAT_DOC` se copiaron en su orden literal;
   `construirKitsCarbon` clona en profundidad antes de parchear.

## Verificación por ola

| Ola | Contenido | Resultado |
| --- | --- | --- |
| W0 | Snapshot + goldens `metricas_1v1_9.json` y `reporte_auditoria_9.json` | OK |
| W1 | `datos/*` + `test_sots_system.js` §1 | 6/6 |
| W2 | `clases/*` + `habilidades/tormenta.js` §2 | 4/4 |
| W3 | 9 kits + `base_9.js` §3 | 2/2 · 149 entradas |
| W4 | `carbon_ops` + `carbon_overlay` + `index.js` §4 | 6/6 · 248 parches |
| W5 | Fachadas + preloads + dedupe `AZ20` | suites verdes |
| W6 | Documentación y gate final | OK |

`test_sots_system.js` suma **18 comprobaciones** (paridad `deepStrictEqual`,
hashes SHA-256 de kits/parches/capacidades, aislamiento UMD, doble evaluación,
inmutabilidad de Tormenta y contexto standalone).

## Gate de aceptación ejecutado

```text
node test_sots_system.js   18 ok · 0 fallas
node test_rt_carbon.js     8 ok · 163/163 contratos
node test_nuevos_fixes.js  123 ok
node test_spec_usuario.js  55 ok
node test_carbon.js        175 ok + 1.395 aserciones legacy
```

Goldens:

| Golden | Resultado |
| --- | --- |
| `metricas_1v1_9.json` | `diff -u` crudo: **0 bytes** |
| `reporte_auditoria_9.json` (sin `meta.generado`) | `deepStrictEqual` / diff: **vacío** · nota **9.68** · fidelidad **472/472** · parches **248** |
| `generar_transcripts_{carbon,4v2_9,4v4_9,4v8}.js` | exit 0 |

## Cómo validar

```bash
node test_sots_system.js
node test_rt_carbon.js
node test_nuevos_fixes.js
node test_spec_usuario.js
node test_carbon.js

node generar_transcripts_1v1_9.js
diff -u /var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/metricas_1v1_9.fase4_golden.json metricas_1v1_9.json

node auditar_9.js
# comparar reporte_auditoria_9.json eliminando meta.generado

node generar_transcripts_carbon.js
node generar_transcripts_4v2_9.js
node generar_transcripts_4v4_9.js
node generar_transcripts_4v8.js
```
