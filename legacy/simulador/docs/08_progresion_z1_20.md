# Progresión z1-20 para el adaptador TTRPG

Fecha: 2026-11-23 · Fase 7 · Implementación: `systems/sots/ttrpg_adapter.js`

Este documento fija cómo la tupla universal TTRPG se deriva del sistema
canónico de puntos 0.14 (`docs/08_Sistema_Puntos_Canonico.md`, TFG). No
sustituye a la especificación: sólo documenta el mapeo implementado.

## 1 · Tupla universal

`systems/_ttrpg_interface.js` define nueve campos, siempre en este orden:

```
[ nivel, ps, ag, rs, rc, ataque, defensa, dano, iniciativa ]
```

| Campo | Significado en SOTS |
| --- | --- |
| `nivel` | z de la progresión, entero 1..20 |
| `ps` | PS máximos |
| `ag` | AG máximo |
| `rs` | RS total del combatiente |
| `rc` | RC máximo de la unidad |
| `ataque` | pool de ataque (TEC) |
| `defensa` | pool de defensa (TEC) |
| `dano` | daño básico por impacto (BAS) |
| `iniciativa` | pool de iniciativa (VOL) |

`crearTupla` devuelve un array congelado. `tuplaAObjeto` / `objetoATupla`
permiten trabajar con la forma nombrada; se aceptan alias (`hp`, `atk`,
`def`, `dmg`, `ini`, `level`, `z`).

## 2 · Nivel 1: stat block canónico

Para cada clase se parte de sus puntos `PTS_9` y de las fórmulas de
`docs/08_Sistema_Puntos_Canonico.md` §1-§2:

```
PS = floor(50 + 50·PS-pt)
RS = floor(30·RS-pt)
AG = floor(90 + 10·AG-pt)
RC-Máx = 6 si RC-pt ≤ 2 ; 9 si RC-pt ≤ 4 ; 12 si RC-pt ≥ 5
```

Si la clase declara un `base` explícito (`OVERRIDE_BALANCE`), ese stat block
prevalece en nivel 1. Es el caso de Tormenta: `200 / 60 / 120 / 12` con puntos
`2/6/6/4`.

## 3 · Niveles 2-20: extras canónicos

El nivel sólo añade los extras de §3, no recalcula las fórmulas base:

```
Extra-PS = 2·PS-pt + 2
Extra-AG = AG-pt + 2
PS(z) = PS(1) + Extra-PS · (z − 1)
AG(z) = AG(1) + Extra-AG · (z − 1)
RS(z) = RS(1)
RC(z) = RC(1)
```

Si la clase declara `porNivel` propio (Tormenta: 8 PS / 5 AG), se usa ese
valor. Si no, se usan los extras canónicos. `RS` y `RC` no escalan por nivel:
la ampliación de RC pertenece a Ánima 10 (`RC-Ánima10`), no a z.

Ejemplo `cazador` (3/3/5/1 → PS 200, RS 90, AG 140, RC 6; extras 8/7):

| z | PS | AG | RS | RC |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 200 | 140 | 90 | 6 |
| 5 | 232 | 168 | 90 | 6 |
| 10 | 272 | 203 | 90 | 6 |
| 15 | 312 | 238 | 90 | 6 |
| 20 | 352 | 273 | 90 | 6 |

## 4 · Uso

```js
const T = require("./systems/sots/ttrpg_adapter.js");

T.progresion("cazador");                 // 20 filas {nivel, ps, ag, rs, rc, tupla}
T.crearPJNivel(12, { clase: "guardian", anima: 4 });
T.crearAmenazaNativa(7);                 // AZ7 de la tabla canónica
T.Parametrica({ nivel: 5, ps: 320 });    // amenaza paramétrica
T.simularDuelo({ a: { clase: "cazador", nivel: 20 }, b: { az: 1 }, n: 100 });
T.simularGrupo({ a: { clase: "guardian", nivel: 20, n: 2 },
                 b: { az: 1, n: 2 }, n: 20 });
```

`crearPJNivel` y `crearAmenazaNativa` devuelven la unidad del motor con
`u.ttrpg = { nivel, tupla, stats, ... }`; los campos extra no alteran ninguna
regla de combate. La progresión es pura: crear la tabla no toca `CLASES`,
`AMENAZAS` ni el RNG.
