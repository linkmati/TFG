# Comparativa de balance base — 23 clases · Ánima 1–20

**Fecha:** 2026-11-12  
**Simulador:** `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador`  
**Salida CSV:** `balance_base_1_20.csv`  
**Semilla base:** 20261112 · **Simulaciones por pareja:** 1 · **Peleas por clase, Ánima y tier:** 22
**Ánima simulada:** 1–20 (20 niveles) · **Clases:** 23 · **Tiers:** 30 / 45 / 60

## 1. Alcance

- Esta corrida compara las **22 clases canónicas + Tormenta** en una malla de **Ánima 1–20**, sin habilidades, pasivas, rasgos, poderes ni firma de clase.
- **Tormenta** entra con su stat block `OVERRIDE_BALANCE` (200/60/120/12) y su progresión declarada **+8 PS / +5 AG / +2 RC por Ánima**. No se recalcula con `statsFromPts()`.
- Las clases canónicas crecen con los **extras por nivel** del doc 08: `Extra-PS = 2·PS-pt + 2` y `Extra-AG = AG-pt + 2`. La RS permanece constante. El RC-Máx usa `RC-Ánima10` a partir de Ánima 10 (doc 08 §2.2).
- Cada clase pelea contra las otras 22 en round-robin, para cada Ánima y tier. `winrate` = victorias / peleas; los timeouts con ventaja de PS cuentan como victoria y se separan en `timeout_wins`.
- `TTK` se calcula solo sobre peleas con KO. `ttk_medio_todos` incluye los límites como 40 ciclos.
- La malla es determinista para la semilla y `SIMS_PER_PAIR` indicados.

## 2. Configuración del test

| Parámetro | Valor |
|---|---|
| Clases | 23 (22 canónicas + Tormenta) |
| Ánima | 1–20 |
| Build | Sin habilidades, pasivas, rasgos, poderes ni firma |
| Crecimiento canónico | `+Extra-PS` y `+Extra-AG` por Ánima; RS constante; RC-Máx = `RC-Ánima10` desde Ánima 10 |
| Crecimiento Tormenta | `+8 PS`, `+5 AG`, `+2 RC` por Ánima |
| Stats | `statsFromPts(PS-pt, RS-pt, AG-pt, RC-pt)` para las 22 canónicas |
| RS total | Repartida uniformemente entre los 9 tipos de daño (también Tormenta) |
| Atributos | FUE/TEC/AGI/CON/VOL/MEN/CAR/POD = 3 para todos |
| Arma | Perfil único `[3,3,3]`, tipo cortante |
| Tiers de daño | 30 / 45 / 60 por impacto (`valBasico = tier/3`; agravado/crítico = 0) |
| Armadura | `blindaje_10` (+10 a cortante/perforante/contundente) |
| Coste de reacción | 20 AG |
| Coste de Acción Adicional | 20 AG |
| Máx. AA por turno | 2 |
| Carga | Desactivada |
| Límite de combate | 40 ciclos |
| Iniciativa | VOL 3 vs VOL 3, con desempate por seises |

## 3. Progresión usada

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
| Eléctrico | Duelista | 200 | 60 | 120 | 9 | 8 | 5 | — | 208 | 280 | 360 | 220 |
| Futurista | Duelista | 150 | 150 | 120 | 6 | 6 | 5 | — | 156 | 210 | 270 | 220 |
| Múltiple | Duelista | 200 | 120 | 130 | 6 | 8 | 6 | — | 208 | 280 | 360 | 250 |
| Forja | Vanguardia | 200 | 30 | 120 | 12 | 8 | 5 | — | 208 | 280 | 360 | 220 |
| Psiónico | Especialista | 100 | 60 | 120 | 12 | 4 | 5 | — | 104 | 140 | 180 | 220 |
| Chamán | Especialista | 200 | 60 | 130 | 9 | 8 | 6 | — | 208 | 280 | 360 | 250 |
| Cronomante | Especialista | 100 | 30 | 140 | 12 | 4 | 7 | — | 104 | 140 | 180 | 280 |
| Cósmico | Especialista | 150 | 90 | 110 | 12 | 6 | 4 | — | 156 | 210 | 270 | 190 |
| Ilusionista | Especialista | 150 | 90 | 130 | 9 | 6 | 6 | — | 156 | 210 | 270 | 250 |
| Tormenta ⚠ | Duelista | 200 | 60 | 120 | 12 | 8 | 5 | 2 | 208 | 280 | 360 | 220 |

> ⚠ = `OVERRIDE_BALANCE`. Tormenta se lee de `datos.js` (`base` y `anima.porPunto` / `porNivel.rc`) y se contrasta con el canónico 150/180/150/6 del doc 08 §5. Las columnas `PS @1`, `PS @10` y `PS @20` muestran el efecto acumulado de la progresión.

## 4. Resultados agregados por Ánima

### 4.1 Winrate medio del field y dispersión

| Ánima | WR medio 30 | WR medio 45 | WR medio 60 | Spread 30 (pp) | Spread 45 (pp) | Spread 60 (pp) |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 51.38% | 48.42% | 52.17% | 100.00 | 95.45 | 90.91 |
| 2 | 51.19% | 51.78% | 48.81% | 95.45 | 90.90 | 81.82 |
| 3 | 49.80% | 48.62% | 47.43% | 95.45 | 95.45 | 77.27 |
| 4 | 49.80% | 52.77% | 50.00% | 95.45 | 95.45 | 90.91 |
| 5 | 49.61% | 52.77% | 48.42% | 95.45 | 95.45 | 90.90 |
| 6 | 51.38% | 50.40% | 50.39% | 90.91 | 95.45 | 90.90 |
| 7 | 49.21% | 51.38% | 49.21% | 95.45 | 90.90 | 81.82 |
| 8 | 49.80% | 52.17% | 48.02% | 100.00 | 95.45 | 86.36 |
| 9 | 48.81% | 48.42% | 49.80% | 100.00 | 95.45 | 72.72 |
| 10 | 50.59% | 49.21% | 48.62% | 95.45 | 95.45 | 77.27 |
| 11 | 51.38% | 50.20% | 50.00% | 95.45 | 100.00 | 81.82 |
| 12 | 49.61% | 50.99% | 49.80% | 100.00 | 100.00 | 90.90 |
| 13 | 49.61% | 50.59% | 52.37% | 100.00 | 100.00 | 95.45 |
| 14 | 49.61% | 51.58% | 47.03% | 100.00 | 90.91 | 86.36 |
| 15 | 51.38% | 48.81% | 49.80% | 100.00 | 95.45 | 81.82 |
| 16 | 50.00% | 51.98% | 48.22% | 95.45 | 100.00 | 86.36 |
| 17 | 50.20% | 48.62% | 48.42% | 95.45 | 100.00 | 90.90 |
| 18 | 48.62% | 47.63% | 47.82% | 100.00 | 95.45 | 86.36 |
| 19 | 50.20% | 50.59% | 51.19% | 100.00 | 95.45 | 81.82 |
| 20 | 49.41% | 50.59% | 50.00% | 100.00 | 90.91 | 81.81 |

### 4.2 TTK medio, daño medio y victorias por límite

| Ánima | TTK 30 | TTK 45 | TTK 60 | Daño 30 | Daño 45 | Daño 60 | Timeout 30 | Timeout 45 | Timeout 60 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 16.82 | 7.18 | 4.45 | 248.04 | 249.27 | 244.49 | 1.98% | 0.00% | 0.00% |
| 2 | 16.95 | 7.27 | 4.64 | 253.31 | 254.08 | 247.48 | 1.98% | 0.00% | 0.00% |
| 3 | 17.07 | 7.39 | 4.69 | 256.82 | 260.63 | 255.99 | 1.78% | 0.00% | 0.00% |
| 4 | 17.02 | 7.40 | 4.80 | 262.13 | 270.09 | 271.30 | 1.98% | 0.00% | 0.00% |
| 5 | 17.24 | 7.61 | 4.95 | 265.96 | 275.60 | 268.39 | 1.98% | 0.00% | 0.00% |
| 6 | 17.40 | 7.69 | 5.03 | 274.75 | 280.69 | 272.79 | 2.17% | 0.00% | 0.00% |
| 7 | 17.54 | 7.70 | 4.97 | 279.25 | 286.70 | 284.38 | 2.37% | 0.00% | 0.00% |
| 8 | 17.71 | 7.71 | 4.91 | 286.11 | 295.69 | 282.82 | 1.78% | 0.00% | 0.00% |
| 9 | 18.06 | 8.04 | 5.18 | 293.16 | 302.19 | 294.47 | 1.78% | 0.00% | 0.00% |
| 10 | 17.94 | 8.12 | 5.27 | 293.37 | 309.10 | 302.18 | 2.37% | 0.00% | 0.00% |
| 11 | 18.09 | 8.06 | 5.32 | 303.91 | 312.71 | 312.10 | 2.77% | 0.00% | 0.00% |
| 12 | 18.13 | 8.17 | 5.40 | 306.77 | 321.77 | 318.83 | 1.98% | 0.00% | 0.00% |
| 13 | 18.39 | 8.45 | 5.47 | 309.43 | 332.30 | 331.59 | 1.58% | 0.00% | 0.00% |
| 14 | 18.57 | 8.40 | 5.57 | 315.77 | 330.71 | 323.46 | 2.37% | 0.00% | 0.00% |
| 15 | 18.73 | 8.69 | 5.62 | 323.10 | 343.72 | 328.99 | 2.17% | 0.00% | 0.00% |
| 16 | 19.00 | 8.68 | 5.74 | 331.11 | 352.61 | 346.03 | 1.78% | 0.00% | 0.00% |
| 17 | 19.09 | 8.75 | 5.89 | 336.45 | 353.57 | 356.46 | 1.78% | 0.00% | 0.00% |
| 18 | 19.17 | 8.90 | 5.96 | 340.59 | 358.18 | 357.81 | 1.98% | 0.00% | 0.00% |
| 19 | 19.04 | 8.91 | 5.73 | 347.44 | 368.25 | 368.64 | 2.57% | 0.00% | 0.00% |
| 20 | 19.58 | 9.26 | 6.11 | 351.04 | 376.60 | 369.84 | 2.37% | 0.00% | 0.00% |

## 5. Rankings en Ánima clave

### Ánima 1

- Tier 30: ↑ 1. Destructor 100.00% · 2. Futurista 95.45% · 3. Múltiple 90.91% | ↓ 23. Cronomante 0.00% · 22. Segador 9.09% · 21. Psiónico 13.64%
- Tier 45: ↑ 1. Destructor 100.00% · 2. Titán 90.91% · 3. Aberrante 86.36% | ↓ 23. Psiónico 4.55% · 22. Segador 9.09% · 21. Cronomante 13.64%
- Tier 60: ↑ 1. Destructor 100.00% · 2. Lobo 95.45% · 3. Aberrante 90.91% | ↓ 23. Psiónico 9.09% · 22. Cósmico 13.64% · 21. Forja 18.18%

### Ánima 10

- Tier 30: ↑ 1. Destructor 100.00% · 2. Futurista 95.45% · 3. Titán 90.91% | ↓ 23. Cronomante 4.55% · 22. Segador 9.09% · 21. Psiónico 13.64%
- Tier 45: ↑ 1. Destructor 95.45% · 2. Cazador 90.91% · 3. Titán 90.91% | ↓ 23. Segador 0.00% · 22. Psiónico 4.55% · 21. Cronomante 13.64%
- Tier 60: ↑ 1. Múltiple 81.82% · 2. Titán 81.82% · 3. Destructor 81.82% | ↓ 23. Cósmico 4.55% · 22. Psiónico 9.09% · 21. Segador 13.64%

### Ánima 20

- Tier 30: ↑ 1. Destructor 100.00% · 2. Futurista 95.45% · 3. Titán 90.91% | ↓ 23. Cronomante 0.00% · 22. Psiónico 0.00% · 21. Segador 0.00%
- Tier 45: ↑ 1. Destructor 100.00% · 2. Cazador 86.36% · 3. Múltiple 81.82% | ↓ 23. Psiónico 9.09% · 22. Cósmico 9.09% · 21. Segador 13.64%
- Tier 60: ↑ 1. Velocista 86.36% · 2. Lobo 81.82% · 3. Cazador 77.27% | ↓ 23. Psiónico 4.55% · 22. Cronomante 9.09% · 21. Segador 9.09%

## 6. Trayectoria de Tormenta

| Ánima | PS | AG | RC | WR 30 | WR 45 | WR 60 | TTK 30 | TTK 45 | TTK 60 | Daño 30 | Daño 45 | Daño 60 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 208 | 125 | 14 | 18.18% | 27.27% | 54.55% | 15.64 | 6.91 | 4.23 | 222.12 | 234.70 | 245.15 |
| 2 | 216 | 130 | 16 | 27.27% | 50.00% | 31.82% | 15.55 | 7.41 | 4.41 | 223.18 | 251.82 | 227.88 |
| 3 | 224 | 135 | 18 | 31.82% | 22.73% | 31.82% | 16.00 | 7.05 | 4.45 | 236.06 | 245.23 | 235.91 |
| 4 | 232 | 140 | 20 | 22.73% | 40.91% | 50.00% | 15.82 | 7.27 | 4.55 | 236.52 | 270.30 | 272.88 |
| 5 | 240 | 145 | 22 | 22.73% | 59.09% | 36.36% | 16.00 | 7.50 | 4.77 | 238.03 | 291.89 | 253.79 |
| 6 | 248 | 150 | 24 | 27.27% | 54.55% | 40.91% | 16.09 | 7.64 | 5.05 | 242.12 | 290.15 | 268.64 |
| 7 | 256 | 155 | 26 | 27.27% | 36.36% | 45.45% | 16.73 | 7.50 | 4.59 | 262.88 | 269.24 | 272.27 |
| 8 | 264 | 160 | 28 | 36.36% | 45.45% | 18.18% | 16.32 | 7.64 | 4.73 | 263.94 | 311.21 | 256.06 |
| 9 | 272 | 165 | 30 | 22.73% | 27.27% | 54.55% | 16.91 | 8.00 | 5.27 | 268.33 | 284.55 | 300.30 |
| 10 | 280 | 170 | 32 | 36.36% | 36.36% | 54.55% | 17.41 | 7.82 | 5.45 | 277.88 | 281.82 | 319.24 |
| 11 | 288 | 175 | 34 | 31.82% | 40.91% | 50.00% | 16.36 | 7.91 | 5.32 | 271.06 | 303.79 | 332.88 |
| 12 | 296 | 180 | 36 | 31.82% | 31.82% | 27.27% | 17.41 | 8.18 | 5.23 | 283.64 | 315.68 | 296.36 |
| 13 | 304 | 185 | 38 | 31.82% | 59.09% | 36.36% | 17.23 | 8.55 | 5.50 | 280.61 | 347.05 | 321.52 |
| 14 | 312 | 190 | 40 | 27.27% | 40.91% | 45.45% | 17.91 | 7.86 | 5.50 | 292.73 | 311.29 | 318.79 |
| 15 | 320 | 195 | 42 | 36.36% | 27.27% | 36.36% | 17.95 | 8.68 | 5.45 | 302.42 | 332.95 | 305.30 |
| 16 | 328 | 200 | 44 | 22.73% | 59.09% | 31.82% | 17.68 | 8.50 | 6.14 | 295.00 | 365.68 | 343.18 |
| 17 | 336 | 205 | 46 | 22.73% | 50.00% | 36.36% | 17.77 | 8.41 | 5.86 | 303.33 | 340.98 | 355.45 |
| 18 | 344 | 210 | 48 | 18.18% | 40.91% | 45.45% | 18.00 | 8.77 | 5.73 | 308.79 | 349.85 | 378.18 |
| 19 | 352 | 215 | 50 | 27.27% | 31.82% | 45.45% | 18.09 | 8.64 | 5.45 | 320.61 | 368.64 | 376.52 |
| 20 | 360 | 220 | 52 | 27.27% | 36.36% | 59.09% | 18.14 | 9.27 | 6.23 | 324.09 | 355.00 | 379.24 |

## 7. Agregado por clase (media de Ánima 1–20)

| Clase | WR medio 30 | WR medio 45 | WR medio 60 | ΔWR30 (1→20) | ΔWR60 (1→20) | TTK medio 60 | Daño medio 60 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Destructor | 100.00% | 98.86% | 82.73% | +0.00 | -31.82 | 6.74 | 355.49 |
| Titán | 90.00% | 91.14% | 82.50% | +0.00 | -13.63 | 5.97 | 355.75 |
| Aberrante | 77.73% | 85.00% | 82.27% | +4.55 | -22.73 | 6.71 | 349.14 |
| Velocista | 49.77% | 69.09% | 76.14% | +13.64 | +9.09 | 5.10 | 350.76 |
| Múltiple | 87.27% | 81.82% | 75.68% | -4.55 | +0.00 | 5.53 | 351.28 |
| Cazador | 72.50% | 75.00% | 74.55% | -4.55 | +9.09 | 5.32 | 350.26 |
| Lobo | 36.59% | 64.32% | 71.82% | -4.54 | -13.63 | 5.83 | 341.27 |
| Custodio | 29.09% | 44.77% | 54.09% | +4.54 | +27.27 | 4.78 | 323.23 |
| Tejedor | 57.73% | 52.27% | 53.86% | +0.00 | +0.00 | 4.92 | 323.67 |
| Chamán | 34.32% | 47.05% | 51.36% | +13.63 | +9.09 | 5.26 | 320.23 |
| Guardián | 63.41% | 52.27% | 51.36% | -9.09 | +4.55 | 5.43 | 318.21 |
| Futurista | 95.22% | 70.46% | 46.59% | +0.00 | +4.55 | 5.43 | 314.89 |
| Arquitecto | 81.82% | 57.96% | 43.64% | +0.00 | +9.09 | 5.80 | 309.48 |
| Tormenta ⚠ | 27.50% | 40.91% | 41.59% | +9.09 | +4.54 | 5.20 | 302.98 |
| Fénix | 61.82% | 48.41% | 38.64% | -13.63 | -22.73 | 5.96 | 297.52 |
| Ilusionista | 48.41% | 36.36% | 38.41% | -4.55 | -4.54 | 4.92 | 299.52 |
| Eléctrico | 28.18% | 37.95% | 38.18% | -13.64 | +9.09 | 5.31 | 300.09 |
| Nocturno | 52.05% | 38.18% | 37.27% | -4.55 | -13.64 | 5.50 | 288.92 |
| Forja | 12.96% | 25.45% | 31.36% | +0.00 | +18.18 | 5.09 | 285.70 |
| Cronomante | 3.18% | 7.96% | 19.77% | +0.00 | -18.18 | 3.78 | 223.06 |
| Segador | 6.14% | 10.68% | 19.55% | -9.09 | -13.64 | 4.42 | 249.91 |
| Cósmico | 29.55% | 18.41% | 14.77% | -9.09 | +4.54 | 4.73 | 241.10 |
| Psiónico | 6.59% | 4.32% | 9.55% | -13.64 | -4.54 | 3.85 | 206.29 |

## 8. Lectura rápida

- El winrate medio del field se mantiene ~50% por construcción del round-robin. Ánima 1: 51.38% / 48.42% / 52.17% (30/45/60). Ánima 20: 49.41% / 50.59% / 50.00%.
- La dispersión entre clases cambia con la progresión: spread tier 60 90.91 pp en Ánima 1 → 81.81 pp en Ánima 20. En tier 30: 100.00 pp → 100.00 pp.
- Tier 60, mejor clase: **Destructor** en Ánima 1 (100.00%) y **Velocista** en Ánima 20 (86.36%).
- Tier 60, peor clase: **Psiónico** en Ánima 1 (9.09%) y **Psiónico** en Ánima 20 (4.55%).
- Tormenta (tier 60): 54.55% en Ánima 1 → 59.09% en Ánima 20. Su base 200/60/120/12 y el crecimiento +8/+5/+2 la sitúan en el puesto 10 al final de la malla.
- Correlación (PS+RS) ↔ winrate en tier 60: 0.792 (Ánima 1), 0.612 (Ánima 20).
- Correlación AG ↔ winrate en tier 60: -0.070 (Ánima 1), 0.260 (Ánima 20).
- Victorias por límite de 40 ciclos en Ánima 20: 2.37% / 0.00% / 0.00% (30/45/60). Al crecer PS y AG, el tier 30 se vuelve un suelo de daño y muchas peleas se deciden por ventaja de PS.
- El daño de la tabla es **daño total por pelea**; al subir el tier el daño por golpe sube, pero las peleas duran menos. `dano_medio_golpe` está en el CSV.
- Este test mide **solo el chasis**: cualquier conclusión de clase completa debe complementarse con el test con habilidades y rasgos.

## 9. Caveats

- Sin habilidades, sin pasivas, sin rasgos y sin poderes: el motor usa ataque básico + reacciones + AA.
- Atributos fijados a 3: no se testean builds de TEC/AGI/VOL; se aísla el stat block.
- RS total repartida uniformemente: la tabla no define el perfil por tipo. Tormenta también usa reparto uniforme, no su perfil nativo, para que las 23 clases sean comparables.
- `blindaje_10` solo cubre tipos físicos; el arma es cortante, así que el blindaje efectivo es 10. No hay daño elemental.
- La progresión canónica 1–20 usa los extras por nivel del doc 08 porque el sistema no define una curva de PS/AG por Ánima más allá de Ánima 10. Es una extrapolación declarada, no una regla nueva del motor.
- El modo Ánima interno del motor está limitado a 0–10. Para 1–20 las stats se materializan en una clase sintética y se usa la ruta legacy a nivel 1; `motor.js` y `datos.js` no se modifican.
- Los empates cuentan como no-victoria; los timeouts con ventaja de PS se cuentan como victoria y se separan en `timeout_wins`.
- Los resultados son deterministas para la semilla y el número de simulaciones indicados.

## 10. Reproducir

```bash
SOTS_SIM_DIR="/Users/matiasbay/Documents/Obsidian/sots-dev/simulador" SIMS_PER_PAIR=1 node balance_base_1_20.js
```

