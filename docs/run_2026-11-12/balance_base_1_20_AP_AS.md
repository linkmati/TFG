# Comparativa de balance base AP/AS — 22 clases · Ánima 1–20 · arma única 30/45/60

**Fecha:** 2026-11-13  
**Simulador:** `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador`  
**Salida CSV:** `balance_base_1_20_AP_AS.csv`  
**Semilla base:** 20261112 · **Simulaciones por pareja:** 100 · **Peleas por clase y Ánima:** 2100
**Ánima simulada:** 1–20 (20 niveles) · **Clases:** 22 (21 canónicas + Tormenta) · **Arma:** única BAS 30 / AGR 45 / CRIT 60

## 1. Arma única 30/45/60

El arma del test **no se divide en tres tiers**: es una sola arma con tres componentes de daño. `valoresArma()` en `motor.js` (l.202-213) multiplica las unidades del arma por `valBasico`, `valAgravado` y `valCritico`, y `resolverAtaque()` (l.1222) suma los componentes cuyo umbral de éxitos se supera:

| Componente | Valor | Bruto acumulado antes de armadura |
|---|---:|---:|
| Básico (BAS) | 30 | 30 |
| Agravado (AGR) | 45 | 75 (BAS + AGR) |
| Crítico (CRIT) | 60 | 135 (BAS + AGR + CRIT) |

Implementación: `ARMAS` recibe en memoria `unidades: [1,1,1]` y las reglas del test fijan `valBasico = 30`, `valAgravado = 45`, `valCritico = 60`, de modo que `valoresArma()` devuelve exactamente `[30, 45, 60]`. No se toca `datos.js` ni `motor.js`.

## 2. Economía de acciones AP/AS

Esta corrida separa explícitamente **Acción Principal (AP)** y **Acción Secundaria (AS)**, y añade acciones adicionales con coste en AG:

| Concepto | Regla implementada |
|---|---|
| AP · Acción Principal | Ataque principal del turno. Gratis, 1/turno. |
| AS · Acción Secundaria | Slot secundario del turno. En este test sin habilidades se materializa como ataque de 20 AG (AA secundaria). |
| Acción Adicional principal | Ataque extra de 60 AG. No consume el slot AS. |
| AA secundaria | Ataque extra de 20 AG. Consume el slot AS. |
| Tope de acciones adicionales | 2/turno. Con AG ≥ 60: 1×60 + 1×20 si quedan ≥ 20 AG. Con 40 ≤ AG < 60: 2×20. Con 20 ≤ AG < 40: 1×20. |
| Reacción | 20 AG por intento de defensa (esquivar/desviar/bloquear). Lo cobra `resolverAtaque()` de motor.js. |
| Contraataque | 40 AG tras desviar/bloquear con éxito. Lo cobra `resolverAtaque()` de motor.js. |
| Modos de reacción en el test | El defensor alterna auto (esquivar), desviar y bloquear según los ataques recibidos. Con AGI = TEC = FUE = 3 los pools son idénticos; la alternancia no cambia la probabilidad base de impacto, pero permite observar contraataques (40 AG) y drenaje de desvío. |

La política de compra es determinista: con AG suficiente se compra primero la Adicional principal (60) y después la AA secundaria (20); con AG medio se compran dos AA secundarias (2×20); con AG bajo, una sola AA secundaria. Los contadores `aa_principal_60` y `aa_sec_20` del CSV registran cuántas de cada tipo se ejecutan por pelea, y `reacciones` cuenta los intentos de defensa que pagan 20 AG (incluidos los que fallan). Los contraataques se contabilizan aparte y pagan 40 AG.

Para que el contraataque de 40 AG sea observable, el defensor alterna los tres modos de reacción (`auto` → esquivar, `desviar`, `bloquear`) según el número de ataques recibidos. Como todos los atributos valen 3, los pools defensivos son idénticos y la alternancia no altera la probabilidad base de impacto; solo activa los efectos propios de desviar (drenaje de AG) y bloquear/desviar (contraataque). Sin esta alternancia, el desempate interno del motor elegiría siempre esquivar y los contraataques serían 0.

## 3. Iniciativa aleatoria y ventaja de ir primero

- En cada pelea se llama a `iniciativa()` de `motor.js`: tirada de **VOL (3) en d6**, comparación de éxitos y **desempate por seises**, repitiendo hasta 10 veces si persiste el empate.
- El orden se sortea de nuevo en cada simulación (semilla derivada de Ánima, pareja e índice), no una vez por pareja.
- Para cada clase se registra si su unidad fue primera (`went_first`) y si ganó en ese caso (`wins_first`), y lo mismo cuando fue segunda (`went_second` / `wins_second`).
- `ventaja_primero` = `winrate_primero` − `winrate_segundo`, en puntos porcentuales. Un valor positivo indica que a esa clase le conviene ir primero; el agregado del field se obtiene sumando `wins_first / went_first` sobre todas las filas.

## 4. Configuración del test

| Parámetro | Valor |
|---|---|
| Clases | 22 (21 canónicas + Tormenta) |
| Ánima | 1–20 |
| Build | Sin habilidades, pasivas, rasgos, poderes ni firma |
| Crecimiento canónico | `+Extra-PS` y `+Extra-AG` por Ánima; RS constante; RC-Máx = `RC-Ánima10` desde Ánima 10 |
| Crecimiento Tormenta | `+8 PS`, `+5 AG`, `+2 RC` por Ánima |
| Stats | `statsFromPts(PS-pt, RS-pt, AG-pt, RC-pt)` para las 21 canónicas |
| RS total | Repartida uniformemente entre los 9 tipos de daño (también Tormenta) |
| Atributos | FUE/TEC/AGI/CON/VOL/MEN/CAR/POD = 3 para todos |
| Arma | Única BAS 30 / AGR 45 / CRIT 60, perfil `[1,1,1]`, tipo cortante |
| Daño bruto | Básico 30; agravado 75; crítico 135 (suma acumulada BAS+AGR+CRIT, antes de armadura) |
| Armadura | `blindaje_10` (+10 a cortante/perforante/contundente) |
| Reacción | 20 AG por intento de defensa |
| Contraataque | 40 AG |
| Acción Adicional principal | 60 AG |
| AA secundaria | 20 AG |
| Máx. acciones adicionales | 2 por turno |
| Carga | Desactivada |
| Límite de combate | 40 ciclos |
| Iniciativa | VOL 3 en d6, desempate por seises |

## 5. Progresión usada

| Clase | Arq. | PS base | RS | AG base | RC base | +PS/Án | +AG/Án | +RC/Án | PS @1 | PS @10 | PS @20 | AG @20 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Titán | Vanguardia | 250 | 120 | 120 | 6 | 10 | 5 | — | 260 | 350 | 450 | 220 |
| Destructor | Vanguardia | 250 | 180 | 100 | 6 | 10 | 3 | — | 260 | 350 | 450 | 160 |
| Custodio | Vanguardia | 150 | 60 | 150 | 6 | 6 | 8 | — | 156 | 210 | 270 | 310 |
| Guardián | Vanguardia | 200 | 90 | 120 | 9 | 8 | 5 | — | 208 | 280 | 360 | 220 |
| Aberrante | Vanguardia | 350 | 90 | 100 | 6 | 14 | 3 | — | 364 | 490 | 630 | 160 |
| Fénix | Vanguardia | 250 | 90 | 100 | 9 | 10 | 3 | — | 260 | 350 | 450 | 160 |
| Arquitecto | Especialista | 200 | 120 | 110 | 9 | 8 | 4 | — | 208 | 280 | 360 | 190 |
| Segador | Especialista | 150 | 30 | 120 | 12 | 6 | 5 | — | 156 | 210 | 270 | 220 |
| Cazador | Duelista | 200 | 90 | 140 | 6 | 8 | 7 | — | 208 | 280 | 360 | 280 |
| Nocturno | Duelista | 200 | 90 | 110 | 9 | 8 | 4 | — | 208 | 280 | 360 | 190 |
| Velocista | Duelista | 200 | 60 | 150 | 6 | 8 | 8 | — | 208 | 280 | 360 | 310 |
| Tejedor | Duelista | 150 | 90 | 140 | 6 | 6 | 7 | — | 156 | 210 | 270 | 280 |
| Lobo | Duelista | 300 | 30 | 120 | 9 | 12 | 5 | — | 312 | 420 | 540 | 220 |
| Futurista | Duelista | 150 | 150 | 120 | 6 | 6 | 5 | — | 156 | 210 | 270 | 220 |
| Múltiple | Duelista | 200 | 120 | 130 | 6 | 8 | 6 | — | 208 | 280 | 360 | 250 |
| Forja | Vanguardia | 200 | 30 | 120 | 12 | 8 | 5 | — | 208 | 280 | 360 | 220 |
| Psiónico | Especialista | 100 | 60 | 120 | 12 | 4 | 5 | — | 104 | 140 | 180 | 220 |
| Chamán | Especialista | 200 | 60 | 130 | 9 | 8 | 6 | — | 208 | 280 | 360 | 250 |
| Cronomante | Especialista | 100 | 30 | 140 | 12 | 4 | 7 | — | 104 | 140 | 180 | 280 |
| Cósmico | Especialista | 150 | 90 | 110 | 12 | 6 | 4 | — | 156 | 210 | 270 | 190 |
| Ilusionista | Especialista | 150 | 90 | 130 | 9 | 6 | 6 | — | 156 | 210 | 270 | 250 |
| Tormenta ⚠ | Duelista | 200 | 60 | 120 | 12 | 8 | 5 | 2 | 208 | 280 | 360 | 220 |

> ⚠ = `OVERRIDE_BALANCE`. Tormenta se lee de `datos.js` (`base` y `anima.porPunto` / `porNivel.rc`). Las columnas `PS @1`, `PS @10` y `PS @20` muestran el efecto acumulado de la progresión.

## 6. Resultados por Ánima

### 6.1 Winrate medio, spread y ventaja de ir primero

| Ánima | WR medio | Spread clases (pp) | WR 1º (field) | WR 2º (field) | Ventaja 1º (pp) |
|---:|---:|---:|---:|---:|---:|
| 1 | 50.10% | 67.10 | 49.24% | 50.97% | -1.73 |
| 2 | 49.70% | 68.00 | 49.83% | 49.58% | +0.25 |
| 3 | 50.09% | 64.52 | 50.36% | 49.82% | +0.54 |
| 4 | 50.01% | 69.29 | 50.56% | 49.47% | +1.09 |
| 5 | 49.60% | 70.00 | 51.30% | 47.90% | +3.40 |
| 6 | 49.93% | 68.24 | 52.30% | 47.54% | +4.75 |
| 7 | 50.02% | 67.67 | 50.93% | 49.10% | +1.83 |
| 8 | 49.87% | 68.57 | 49.75% | 49.99% | -0.24 |
| 9 | 49.69% | 69.10 | 51.28% | 48.11% | +3.17 |
| 10 | 49.95% | 68.57 | 51.83% | 48.07% | +3.75 |
| 11 | 50.39% | 67.48 | 51.80% | 49.01% | +2.79 |
| 12 | 49.76% | 71.00 | 49.45% | 50.06% | -0.61 |
| 13 | 50.00% | 71.95 | 51.36% | 48.67% | +2.69 |
| 14 | 49.66% | 74.57 | 50.06% | 49.26% | +0.81 |
| 15 | 49.62% | 71.91 | 51.09% | 48.13% | +2.96 |
| 16 | 49.94% | 68.95 | 51.03% | 48.86% | +2.17 |
| 17 | 50.04% | 69.71 | 51.24% | 48.85% | +2.39 |
| 18 | 50.04% | 70.42 | 51.67% | 48.40% | +3.27 |
| 19 | 49.90% | 72.10 | 50.85% | 48.95% | +1.90 |
| 20 | 49.94% | 71.81 | 50.60% | 49.29% | +1.31 |

### 6.2 Economía de acciones

| Ánima | AG medio | AA 60/pelea | AA 20/pelea | Reacciones/pelea | Contraataques/pelea | AG reacciones/pelea |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 169.60 | 0.645 | 3.131 | 2.226 | 0.428 | 61.62 |
| 2 | 177.73 | 0.669 | 3.281 | 2.333 | 0.464 | 65.21 |
| 3 | 186.41 | 0.693 | 3.470 | 2.434 | 0.488 | 68.21 |
| 4 | 195.25 | 0.704 | 3.550 | 2.633 | 0.553 | 74.76 |
| 5 | 205.22 | 0.765 | 3.727 | 2.727 | 0.573 | 77.46 |
| 6 | 212.78 | 0.801 | 3.858 | 2.833 | 0.588 | 80.17 |
| 7 | 222.05 | 0.800 | 4.178 | 2.909 | 0.609 | 82.54 |
| 8 | 230.14 | 0.791 | 4.283 | 3.086 | 0.686 | 89.18 |
| 9 | 241.77 | 0.866 | 4.249 | 3.360 | 0.725 | 96.19 |
| 10 | 247.87 | 0.868 | 4.550 | 3.360 | 0.723 | 96.10 |
| 11 | 256.28 | 0.885 | 4.793 | 3.432 | 0.742 | 98.30 |
| 12 | 266.42 | 0.915 | 4.871 | 3.616 | 0.813 | 104.85 |
| 13 | 276.70 | 0.986 | 5.028 | 3.721 | 0.833 | 107.76 |
| 14 | 284.72 | 1.021 | 5.114 | 3.854 | 0.864 | 111.63 |
| 15 | 299.98 | 1.060 | 5.428 | 4.109 | 0.884 | 117.55 |
| 16 | 311.32 | 1.095 | 5.558 | 4.293 | 0.947 | 123.76 |
| 17 | 317.38 | 1.119 | 5.721 | 4.345 | 0.952 | 124.99 |
| 18 | 325.31 | 1.188 | 5.694 | 4.470 | 0.988 | 128.91 |
| 19 | 335.95 | 1.227 | 5.975 | 4.534 | 1.015 | 131.28 |
| 20 | 346.07 | 1.269 | 6.013 | 4.737 | 1.085 | 138.14 |

## 7. Rankings en Ánima clave

### Ánima 1

- ↑ 1. Destructor 82.24% · 2. Aberrante 80.62% · 3. Titán 77.29% | ↓ 22. Psiónico 15.14% · 21. Cronomante 18.71% · 20. Segador 23.14%

### Ánima 11

- ↑ 1. Titán 78.05% · 2. Aberrante 78.00% · 3. Destructor 77.24% | ↓ 22. Psiónico 10.57% · 21. Segador 20.19% · 20. Cósmico 23.05%

### Ánima 20

- ↑ 1. Destructor 80.95% · 2. Titán 79.67% · 3. Aberrante 79.52% | ↓ 22. Psiónico 9.14% · 21. Cronomante 16.67% · 20. Segador 19.38%

## 8. Trayectoria de Tormenta

| Ánima | PS | AG | RC | WR | AA 60/pelea | AA 20/pelea | Reacciones/pelea | Ventaja 1º (pp) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 208 | 125 | 14 | 43.48% | 0.599 | 3.172 | 2.236 | -5.48 |
| 2 | 216 | 130 | 16 | 42.00% | 0.674 | 3.230 | 2.246 | +0.05 |
| 3 | 224 | 135 | 18 | 46.48% | 0.653 | 3.680 | 2.286 | -2.22 |
| 4 | 232 | 140 | 20 | 45.14% | 0.643 | 3.596 | 2.680 | -5.06 |
| 5 | 240 | 145 | 22 | 42.00% | 0.776 | 3.488 | 2.814 | +2.21 |
| 6 | 248 | 150 | 24 | 42.81% | 0.785 | 3.779 | 2.829 | +4.45 |
| 7 | 256 | 155 | 26 | 42.48% | 0.759 | 4.131 | 2.844 | +2.12 |
| 8 | 264 | 160 | 28 | 42.00% | 0.733 | 4.190 | 3.013 | +0.73 |
| 9 | 272 | 165 | 30 | 39.05% | 0.803 | 4.078 | 3.204 | +3.40 |
| 10 | 280 | 170 | 32 | 40.76% | 0.799 | 4.484 | 3.220 | +4.64 |
| 11 | 288 | 175 | 34 | 42.48% | 0.780 | 4.894 | 3.163 | +0.88 |
| 12 | 296 | 180 | 36 | 39.81% | 0.789 | 4.596 | 3.428 | +0.06 |
| 13 | 304 | 185 | 38 | 40.00% | 0.969 | 4.838 | 3.591 | +2.44 |
| 14 | 312 | 190 | 40 | 41.52% | 0.968 | 5.037 | 3.614 | +0.88 |
| 15 | 320 | 195 | 42 | 44.48% | 0.960 | 5.575 | 4.009 | +1.53 |
| 16 | 328 | 200 | 44 | 44.43% | 1.069 | 5.666 | 4.431 | +2.95 |
| 17 | 336 | 205 | 46 | 42.00% | 1.078 | 5.667 | 4.483 | +2.65 |
| 18 | 344 | 210 | 48 | 43.67% | 1.076 | 5.842 | 4.460 | +4.76 |
| 19 | 352 | 215 | 50 | 47.33% | 1.061 | 6.452 | 4.495 | +1.28 |
| 20 | 360 | 220 | 52 | 40.71% | 1.182 | 5.986 | 4.859 | +0.84 |

## 9. Agregado por clase (media de Ánima 1–20)

| Clase | WR medio | ΔWR (1→20) | AG medio | AA 60/pelea | AA 20/pelea | Reacciones/pelea | Ventaja 1º (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Destructor | 80.80% | -1.29 | 208.88 | 0.625 | 4.660 | 2.504 | +1.69 |
| Aberrante | 78.84% | -1.10 | 208.74 | 0.621 | 4.652 | 2.509 | +1.48 |
| Titán | 78.13% | +2.38 | 261.70 | 0.858 | 5.281 | 3.345 | +0.58 |
| Múltiple | 69.66% | +2.76 | 283.64 | 1.001 | 5.323 | 3.739 | +0.83 |
| Cazador | 68.35% | +13.19 | 308.14 | 1.183 | 5.383 | 4.094 | +2.39 |
| Lobo | 66.85% | +5.15 | 258.92 | 0.861 | 5.136 | 3.348 | +1.89 |
| Velocista | 66.78% | +11.57 | 331.16 | 1.407 | 5.322 | 4.420 | +1.19 |
| Guardián | 51.85% | -2.19 | 253.74 | 0.858 | 4.849 | 3.391 | +1.37 |
| Futurista | 51.52% | -2.76 | 253.49 | 0.858 | 4.820 | 3.401 | +2.38 |
| Arquitecto | 51.50% | -6.62 | 224.72 | 0.724 | 4.563 | 2.878 | +1.79 |
| Chamán | 51.28% | +5.57 | 277.15 | 0.998 | 4.957 | 3.772 | +1.96 |
| Tejedor | 50.09% | +10.05 | 300.78 | 1.186 | 4.961 | 4.150 | +3.21 |
| Fénix | 49.47% | -9.05 | 199.76 | 0.619 | 4.210 | 2.515 | +2.39 |
| Custodio | 48.28% | +2.95 | 323.51 | 1.410 | 4.863 | 4.493 | +3.48 |
| Tormenta ⚠ | 42.63% | -2.77 | 249.52 | 0.858 | 4.619 | 3.395 | +1.16 |
| Ilusionista | 41.53% | -1.57 | 272.26 | 0.999 | 4.691 | 3.806 | +2.33 |
| Nocturno | 41.06% | -6.47 | 219.97 | 0.722 | 4.330 | 2.877 | +1.26 |
| Forja | 35.29% | -1.66 | 245.57 | 0.859 | 4.416 | 3.408 | +2.45 |
| Cósmico | 24.15% | -9.81 | 208.79 | 0.721 | 3.770 | 2.883 | +0.86 |
| Segador | 20.01% | -3.76 | 234.05 | 0.859 | 3.833 | 3.424 | +1.50 |
| Cronomante | 18.38% | -2.04 | 272.91 | 1.133 | 3.763 | 4.152 | +2.04 |
| Psiónico | 11.65% | -6.00 | 222.43 | 0.843 | 3.318 | 3.409 | +1.84 |

## 10. Diccionario de columnas del CSV

| Columna | Significado |
|---|---|
| `anima` | Nivel de Ánima (1–20). |
| `clase` | Nombre de la clase. |
| `arma` / `arma_bas` / `arma_agr` / `arma_crit` | Arma única del test: etiqueta `30/45/60` y sus componentes BAS/AGR/CRIT. |
| `bruto_basico` / `bruto_agravado` / `bruto_critico` | Daño bruto antes de armadura si el impacto supera solo BAS (30), BAS+AGR (75) o BAS+AGR+CRIT (135). |
| `winrate` | Victorias / peleas (0–1). Incluye victorias por PS al límite de 40 ciclos. |
| `ventaja_primero` | (WR cuando va primero − WR cuando va segundo) × 100, en pp. |
| `ag_medio` | AG total gastado por pelea (reacciones + contraataques + acciones adicionales + drenajes de desvío). |
| `aa_principal_60` | Acciones Adicionales principales (60 AG) ejecutadas por pelea. |
| `aa_sec_20` | AA secundarias (20 AG) ejecutadas por pelea. |
| `reacciones` | Intentos de defensa reactiva por pelea (cada uno paga 20 AG). |
| `winrate_primero` / `winrate_segundo` | WR (%) de la clase cuando va primera / segunda. |
| `pct_primero` | % de peleas en que la clase va primera. |
| `ag_reacciones_medio` | AG atribuible a reacciones y contraataques por pelea (20×defensas + 40×contraataques). |
| `contraataques_medio` | Contraataques ejecutados por pelea. |
| `aa_principal_60_por_turno` / `aa_sec_20_por_turno` | Las mismas acciones, normalizadas por turno. |
| `reacciones_por_turno` | Reacciones por turno. |
| `dano_medio`, `ttk_medio`, `ps_restante_pct`, `pct_*` | Métricas de daño, tiempo a KO y mezcla de calidades de impacto (básico/agravado/crítico/fallo). |
| `modelo_reaccion` | Alternancia de modos defensivos usada para ejercitar contraataque (40 AG) y drenaje de desvío. |
| `build`, `armadura_id`, `modelo_dano`, `n_sims_por_par` | Metadatos de la corrida. |

## 11. Lectura rápida

- El winrate medio del field se mantiene ~50% por construcción. Ánima 1: 50.10%; Ánima 20: 49.94%.
- Spread entre clases: 67.10 pp → 71.81 pp (Ánima 1→20).
- Iniciativa: en Ánima 1 el primero gana 49.24% y el segundo 50.97% (ventaja -1.73 pp). En Ánima 20: 50.60% vs 49.29% (+1.31 pp).
- Economía: Ánima 1 → 169.60 AG/pelea, 0.645 AA 60, 3.131 AA 20, 2.226 reacciones. Ánima 20 → 346.07 AG/pelea, 1.269 AA 60, 6.013 AA 20, 4.737 reacciones.
- Mejor clase: **Destructor** en Ánima 1 (82.24%) y **Destructor** en Ánima 20 (80.95%).
- Peor clase: **Psiónico** en Ánima 1 (15.14%) y **Psiónico** en Ánima 20 (9.14%).
- Tormenta: 43.48% en Ánima 1 → 40.71% en Ánima 20 (puesto 16).
- Correlación (PS+RS) ↔ winrate: 0.928 (Ánima 1), 0.809 (Ánima 20).
- Correlación AG ↔ winrate: -0.242 (Ánima 1), -0.002 (Ánima 20).
- Victorias por límite de 40 ciclos en Ánima 20: 0.00%.
- El daño de la tabla es **daño total por pelea**; `dano_medio_golpe` está en el CSV.
- Este test mide **solo el chasis** con economía AP/AS: cualquier conclusión de clase completa debe complementarse con el test con habilidades y rasgos.

## 12. Caveats

- Sin habilidades, pasivas, rasgos y poderes: el motor usa ataque básico + reacciones + acciones adicionales.
- El arma es **una sola** (BAS 30 / AGR 45 / CRIT 60); no hay corridas separadas por tier. El daño de un impacto depende de cuántos umbrales de éxito supera y el motor suma los componentes (30 / 75 / 135 brutos antes de armadura).
- La AA secundaria se modela como ataque básico de 20 AG y la Adicional principal como ataque básico de 60 AG. En el juego completo, esos slots pueden alojar habilidades; aquí se aísla el coste.
- La política de compra prioriza la Adicional principal cuando AG ≥ 60. Otra política (por ejemplo, 2×20 con AG 60–79) cambiaría el reparto de AG y los winrates; los contadores permiten auditar cuál se usó.
- Atributos fijados a 3: no se testean builds de TEC/AGI/VOL; se aísla el stat block y la economía de acciones.
- RS total repartida uniformemente: la tabla no define el perfil por tipo. Tormenta también usa reparto uniforme para que las 22 clases sean comparables.
- `blindaje_10` solo cubre tipos físicos; el arma es cortante, así que el blindaje efectivo es 10. No hay daño elemental.
- La progresión canónica 1–20 usa los extras por nivel del doc 08 porque el sistema no define una curva de PS/AG por Ánima más allá de Ánima 10. Es una extrapolación declarada, no una regla nueva del motor.
- El modo Ánima interno del motor está limitado a 0–10. Para 1–20 las stats se materializan en una clase sintética y se usa la ruta legacy a nivel 1; `motor.js` y `datos.js` no se modifican.
- Los empates cuentan como no-victoria; los timeouts con ventaja de PS se cuentan como victoria y se separan en `timeout_wins`.
- Los resultados son deterministas para la semilla y el número de simulaciones indicados.

## 13. Reproducir

```bash
SOTS_SIM_DIR="/Users/matiasbay/Documents/Obsidian/sots-dev/simulador" SIMS_PER_PAIR=100 node balance_base_1_20_AP_AS.js
```

