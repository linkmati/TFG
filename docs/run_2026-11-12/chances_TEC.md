# Chances TEC · arma 30/45/60

Generado: 2026-11-12T17:40:33.529Z

- Motor: `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/motor.js` + `datos.js` (sin modificarlos).
- Tiradas por fila: 1.000.000. Duelos por escenario/TEC: 1000.
- Semilla base: 20261112.
- TEC base probados: 4, 6, 8. El escenario 2 resta 2 al defensor; el 3 resta 2 a ambos.

## Modelo

- Ataque: `tirar(poolAtk, {}, REGLAS_DEF)`; éxito 4-6.
- Defensa TEC: `tirar(poolDef, { desventaja: espalda ? 1 : 0 }, REGLAS_DEF)`; éxito 4-6.
- La defensa TEC es `desviar`: `resolverAtaque` **no** aplica resta parcial de éxitos (solo `esquivar`/`bloquear`). Si el ataque no es anulado, conserva todos sus éxitos.
- Empate a éxitos: gana quien tenga más seises (6s). Si también empatan en seises, el choque de FUE (hasta 10 repeticiones) resuelve y el ataque queda anulado (reglas por defecto).
- Umbrales frontales: BAS 1, AGR 2, CRIT 4. Espalda: BAS 1, AGR 2, CRIT 1 (todo impacto es CRIT).
- Daño: arma 30/45/60 absoluta. Neto por impacto = tier − (RS/9 + 10); con RS 60 y blindaje 10, reducción = 16.6667.
- `P(BAS)`, `P(AGR)` y `P(CRIT)` son **excluyentes**: un crítico no se suma también a agravado. `P(BAS acum)` = probabilidad de impacto (cualquier tier).
- `E[bruto]` y `E[neto]` son por ataque, incluyendo fallos (los fallos valen 0).

## 1. Probabilidades frontales

| Escenario | TEC base | Pool atk | Pool def | P(fallo) | P(BAS) | P(AGR) | P(CRIT) | E[bruto] | E[neto] |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 · TEC vs TEC (AP vs AP) | 4 | 4 | 4 | 55.91% | 2.93% | 35.11% | 6.05% | 20.31 | 12.96 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 4 | 4 | 2 | 28.77% | 9.05% | 55.90% | 6.29% | 31.64 | 19.77 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 4 | 2 | 2 | 61.34% | 18.04% | 20.62% | 0.00% | 14.69 | 8.25 |
| S1 · TEC vs TEC (AP vs AP) | 6 | 6 | 6 | 53.91% | 0.35% | 18.18% | 27.56% | 24.82 | 17.14 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 6 | 6 | 4 | 31.46% | 1.10% | 34.01% | 33.42% | 35.69 | 24.27 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 6 | 4 | 4 | 55.93% | 2.97% | 35.10% | 6.00% | 20.28 | 12.94 |
| S1 · TEC vs TEC (AP vs AP) | 8 | 8 | 8 | 52.96% | 0.03% | 5.48% | 41.53% | 27.39 | 19.55 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 8 | 8 | 6 | 33.32% | 0.11% | 11.70% | 54.88% | 38.22 | 27.11 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 8 | 6 | 6 | 53.88% | 0.34% | 18.23% | 27.55% | 24.83 | 17.15 |

## 2. Espalda (defensor con desventaja; umbrales 1/2/1)

| Escenario | TEC base | Pool atk | Pool def | P(fallo) | P(BAS) | P(AGR) | P(CRIT) | E[bruto] | E[neto] |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 · TEC vs TEC (AP vs AP) | 4 | 4 | 4 | 43.59% | 0.00% | 0.00% | 56.41% | 33.84 | 24.44 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 4 | 4 | 2 | 19.98% | 0.00% | 0.00% | 80.02% | 48.01 | 34.68 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 4 | 2 | 2 | 48.10% | 0.00% | 0.00% | 51.90% | 31.14 | 22.49 |
| S1 · TEC vs TEC (AP vs AP) | 6 | 6 | 6 | 43.38% | 0.00% | 0.00% | 56.62% | 33.97 | 24.53 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 6 | 6 | 4 | 22.78% | 0.00% | 0.00% | 77.22% | 46.33 | 33.46 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 6 | 4 | 4 | 43.57% | 0.00% | 0.00% | 56.43% | 33.86 | 24.45 |
| S1 · TEC vs TEC (AP vs AP) | 8 | 8 | 8 | 43.63% | 0.00% | 0.00% | 56.37% | 33.82 | 24.43 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 8 | 8 | 6 | 25.32% | 0.00% | 0.00% | 74.68% | 44.81 | 32.36 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 8 | 6 | 6 | 43.47% | 0.00% | 0.00% | 56.53% | 33.92 | 24.49 |

## 3. Mixta 85% frontal / 15% espalda

| Escenario | TEC base | Pool atk | Pool def | P(fallo) | P(BAS) | P(AGR) | P(CRIT) | E[bruto] | E[neto] |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 · TEC vs TEC (AP vs AP) | 4 | 4 | 4 | 54.06% | 2.49% | 29.84% | 13.60% | 22.34 | 14.68 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 4 | 4 | 2 | 27.45% | 7.69% | 47.51% | 17.35% | 34.10 | 22.00 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 4 | 2 | 2 | 59.36% | 15.33% | 17.53% | 7.79% | 17.16 | 10.38 |
| S1 · TEC vs TEC (AP vs AP) | 6 | 6 | 6 | 52.33% | 0.30% | 15.46% | 31.92% | 26.19 | 18.25 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 6 | 6 | 4 | 30.16% | 0.94% | 28.91% | 39.99% | 37.29 | 25.65 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 6 | 4 | 4 | 54.08% | 2.53% | 29.83% | 13.56% | 22.32 | 14.67 |
| S1 · TEC vs TEC (AP vs AP) | 8 | 8 | 8 | 51.56% | 0.03% | 4.66% | 43.75% | 28.36 | 20.28 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 8 | 8 | 6 | 32.12% | 0.09% | 9.94% | 57.85% | 39.21 | 27.90 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 8 | 6 | 6 | 52.32% | 0.29% | 15.49% | 31.89% | 26.20 | 18.25 |

## 4. Winrate con arma única

- Duelos 1v1: clase sintética Tormenta-like (PS 200, AG 120, RS 60, RC 6), sin habilidades, pasivas ni poderes.
- Mismo arma 30/45/60 y armadura `blindaje_10` para ambos. Un ataque principal por turno.
- Defensa TEC (`desviar`) cuesta 20 AG; contraataque 40 AG; recuperación 12 AG/turno; contraataques activos; máximo 40 ciclos.
- `winrate A` = victorias de A / duelos totales (los empates cuentan como no victoria). La columna decisiva excluye empates.
- No se usa espalda en los duelos: las tablas de espalda son analíticas.

| Escenario | TEC base | TEC A | TEC B | Winrate A | Winrate decisiva | Duelos | Empates | Victorias KO | Victorias por PS | Ciclos medios |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 · TEC vs TEC (AP vs AP) | 4 | 4 | 4 | 48.30% | 48.30% | 1000 | 0 | 483 | 0 | 14.56 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 4 | 4 | 2 | 100.00% | 100.00% | 1000 | 0 | 1000 | 0 | 12.57 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 4 | 2 | 2 | 50.60% | 50.60% | 1000 | 0 | 495 | 11 | 27.22 |
| S1 · TEC vs TEC (AP vs AP) | 6 | 6 | 6 | 50.90% | 50.90% | 1000 | 0 | 509 | 0 | 10.46 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 6 | 6 | 4 | 100.00% | 100.00% | 1000 | 0 | 1000 | 0 | 9.18 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 6 | 4 | 4 | 45.60% | 45.60% | 1000 | 0 | 456 | 0 | 14.43 |
| S1 · TEC vs TEC (AP vs AP) | 8 | 8 | 8 | 53.80% | 53.80% | 1000 | 0 | 538 | 0 | 8.69 |
| S2 · TEC vs TEC−2 (AP vs AS/reac) | 8 | 8 | 6 | 96.10% | 96.10% | 1000 | 0 | 961 | 0 | 7.98 |
| S3 · TEC−2 vs TEC−2 (AS/reac vs AS/reac) | 8 | 6 | 6 | 49.10% | 49.10% | 1000 | 0 | 491 | 0 | 10.32 |

## Notas

- El escenario 2 aplica el −2 al combatiente AS/reacción tanto en ataque como en defensa; el escenario 3 lo aplica a ambos.
- Las probabilidades suponen que la defensa siempre está disponible (AG suficiente). El winrate sí incluye la economía de AG y los contraataques del motor.
- La resolución TEC se implementó con `tirar()` y los umbrales de `REGLAS_DEF`, no con `probUmbrales()`: esta última está calibrada para defensa AGI con resta parcial.
- El CSV incluye las tres vistas (`frontal`, `espalda`, `mixta_85_15`) y las columnas acumuladas/condicionales para trazabilidad.
