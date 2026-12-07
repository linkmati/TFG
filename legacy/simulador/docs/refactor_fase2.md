# Refactor Carbono — Fase 2 (olas 1-7)

Fecha: 2026-11-18 · Directorio: `simulador/nuevo_sim_carbon`

## Contexto y decisión de batching

`nuevo_sim_carbon/` sigue **sin ser un repositorio git propio** (el repo del vault
no rastrea `simulador/`), así que no existe "una función por commit". Se aplicó el
criterio alternativo permitido: **un lote por ola**, validado con las tres suites
y los dos generadores de transcripts. No hay commits; el rollback sigue siendo el
snapshot de Fase 0:

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase0.tar.gz
```

Tampoco existe en disco un documento con los 163 contratos del plan Carbon. Los
nombres de cada contrato se derivaron del inventario real de funciones de
`motor_carbon.js` (196 funciones) agrupadas por el dominio que indica cada ola.
Los manifiestos son la fuente de verdad y `test_rt_carbon.js` verifica que cada
nombre resuelve a una función existente.

## 000b — Esqueletos e infraestructura

| Archivo | Rol |
| --- | --- |
| `core/rt_carbon.js` | Registro + validación de rangos + `col0(id, ...args)` + `auditar()`. UMD (`SOTS_RT_CARBON`). |
| `core/contratos.js` | Manifiesto ola 1 (001-028). |
| `core/unidad.js` | Manifiesto ola 2 (029-064). |
| `core/iniciativa.js` | Manifiesto ola 3 (065-067). |
| `core/targeting.js` | Manifiesto ola 4 (068-092). |
| `core/efectos.js` | Manifiesto ola 5 (093-117). |
| `core/dano.js` | Manifiesto ola 6 (118-137). |
| `core/batalla.js` | Manifiesto ola 7 (138-163). |

`motor_carbon.js` gana tres piezas:

1. `CORE_CARBON.rt` (carga **opcional**: si falta, el motor funciona igual).
2. `RESOLVER_CONTRATOS_CARBON`: 163 referencias directas a las funciones reales.
3. `col0(id, ...args)` exportada, que despacha vía `core/rt_carbon.js`.

Decisión clave: **indirección, no traslado de cuerpos**. Los cuerpos siguen en
`motor_carbon.js` y se registran por referencia. Esto garantiza RNG, `this` y
orden de evaluación idénticos, y hace que las 472 comprobaciones de fidelidad no
puedan cambiar. La extracción física por dominio queda para Fase 3, con los ids
ya estables.

## Olas y conteos

| Ola | Dominio | Rango | Contratos |
| --- | --- | --- | --- |
| 1 | contratos | 001-028 | 28 |
| 2 | unidad | 029-064 | 36 |
| 3 | iniciativa | 065-067 | 3 |
| 4 | targeting | 068-092 | 25 |
| 5 | efectos | 093-117 | 25 |
| 6 | daño | 118-137 | 20 |
| 7 | batalla | 138-163 | 26 |
| | **Total** | 001-163 | **163** |

## Verificación por checkpoint

| Checkpoint | Registro | test_carbon | fixes | spec | transcripts |
| --- | --- | --- | --- | --- | --- |
| 000a baseline | — | 175 ok | 123 ok | 55 ok | OK |
| 000b esqueletos | 0/0 | 175 ok | 123 ok | 55 ok | — |
| Olas 1-2 | 64/64 | 175 ok | 123 ok | 55 ok | OK, seeds 1116/1951/812 |
| Olas 3-4 | 92/92 | 175 ok | 123 ok | 55 ok | OK, mismas seeds |
| Olas 5-6 | 137/137 | 175 ok | 123 ok | 55 ok | OK, mismas seeds |
| Ola 7 | 163/163 | 175 ok | 123 ok | 55 ok | OK, mismas seeds |

`test_rt_carbon.js` añade 8 comprobaciones de contrato (rangos, unicidad,
resolución 1:1, metadatos de ola y despacho de `col0`).

## Cómo validar

```
node test_carbon.js            # 175 (incluye 1.395 legacy)
node test_nuevos_fixes.js      # 123
node test_spec_usuario.js      # 55
node test_rt_carbon.js         # 8 · exige 163/163
node generar_transcripts_carbon.js
node generar_transcripts_1v1_9.js
```
