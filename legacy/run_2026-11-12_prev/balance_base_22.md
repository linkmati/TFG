# Comparativa de balance base — 22 clases (Ánima 0)

**Fecha:** 2026-11-12  
**Simulador:** `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador`  
**Salida CSV:** `balance_base_22.csv`  
**Semilla base:** 20261112 · **Simulaciones por pareja:** 200 · **Peleas por clase y tier:** 4200

## 1. Alcance y aclaración sobre AZ

- **AZ se interpreta como Ánima.** Esta corrida compara los **22 builds canónicos a Ánima 0** (stats base, sin habilidades ni rasgos). No se simulan Ánima 1–20.
- **Tormenta queda fuera** de la tabla por ser `OVERRIDE_BALANCE` (200/60/120/12). No se usa en el round-robin.
- Cada clase pelea contra las otras 21 en un round-robin. `winrate` = victorias / peleas; las victorias por PS al llegar al límite de 40 ciclos cuentan como victoria, pero se separan en `ko_wins` y `timeout_wins` en el CSV.
- `TTK` se calcula solo sobre peleas con KO (sin límite). `ttk_medio_todos` incluye los límites como 40 ciclos.

## 2. Configuración del test

| Parámetro | Valor |
|---|---|
| Clases | 22 (tabla canónica, sin Tormenta) |
| Build | Ánima 0, sin habilidades ni rasgos |
| Stats | `statsFromPts(PS-pt, RS-pt, AG-pt, RC-pt)` |
| RS total | Repartida uniformemente entre los 9 tipos de daño |
| Atributos | FUE/TEC/AGI/CON/VOL/MEN/CAR/POD = 3 para todos |
| Arma | Perfil único `[3,3,3]`, tipo cortante |
| Tiers de daño | 30 / 45 / 60 por impacto (`valBasico = tier/3`; agravado/crítico = 0) |
| Armadura | `blindaje_10` (+10 a cortante/perforante/contundente) |
| Coste de reacción | 20 AG |
| Coste de Acción Adicional | 20 AG |
| Máx. AA por turno | 2 |
| Carga | Desactivada (no se paga el coste de carga) |
| Límite de combate | 40 ciclos |
| Iniciativa | VOL 3 vs VOL 3, con desempate por seises |

## 3. Tabla canónica usada

| Clase | Arquetipo | PS-pt | RS-pt | AG-pt | RC-pt | PS | RS | AG | RC-Máx | RC-Ánima10 | RC-Pasivo | Extra-PS | Extra-AG |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Titán | Vanguardia | 4 | 4 | 3 | 1 | 250 | 120 | 120 | 6 | 9 | 0 | 10 | 5 |
| Destructor | Vanguardia | 4 | 6 | 1 | 1 | 250 | 180 | 100 | 6 | 9 | 0 | 10 | 3 |
| Custodio | Vanguardia | 2 | 2 | 6 | 2 | 150 | 60 | 150 | 6 | 9 | 1 | 6 | 8 |
| Guardián | Vanguardia | 3 | 3 | 3 | 3 | 200 | 90 | 120 | 9 | 15 | 1 | 8 | 5 |
| Aberrante | Vanguardia | 6 | 3 | 1 | 2 | 350 | 90 | 100 | 6 | 9 | 1 | 14 | 3 |
| Fénix | Vanguardia | 4 | 3 | 1 | 4 | 250 | 90 | 100 | 9 | 15 | 2 | 10 | 3 |
| Arquitecto | Especialista | 3 | 4 | 2 | 3 | 200 | 120 | 110 | 9 | 15 | 1 | 8 | 4 |
| Segador | Especialista | 2 | 1 | 3 | 6 | 150 | 30 | 120 | 12 | 21 | 3 | 6 | 5 |
| Cazador | Duelista | 3 | 3 | 5 | 1 | 200 | 90 | 140 | 6 | 9 | 0 | 8 | 7 |
| Nocturno | Duelista | 3 | 3 | 2 | 4 | 200 | 90 | 110 | 9 | 15 | 2 | 8 | 4 |
| Velocista | Duelista | 3 | 2 | 6 | 1 | 200 | 60 | 150 | 6 | 9 | 0 | 8 | 8 |
| Tejedor | Duelista | 2 | 3 | 5 | 2 | 150 | 90 | 140 | 6 | 9 | 1 | 6 | 7 |
| Lobo | Duelista | 5 | 1 | 3 | 3 | 300 | 30 | 120 | 9 | 15 | 1 | 12 | 5 |
| Eléctrico | Duelista | 3 | 2 | 3 | 4 | 200 | 60 | 120 | 9 | 15 | 2 | 8 | 5 |
| Futurista | Duelista | 2 | 5 | 3 | 2 | 150 | 150 | 120 | 6 | 9 | 1 | 6 | 5 |
| Múltiple | Duelista | 3 | 4 | 4 | 1 | 200 | 120 | 130 | 6 | 9 | 0 | 8 | 6 |
| Forja | Vanguardia | 3 | 1 | 3 | 5 | 200 | 30 | 120 | 12 | 21 | 2 | 8 | 5 |
| Psiónico | Especialista | 1 | 2 | 3 | 6 | 100 | 60 | 120 | 12 | 21 | 3 | 4 | 5 |
| Chamán | Especialista | 3 | 2 | 4 | 3 | 200 | 60 | 130 | 9 | 15 | 1 | 8 | 6 |
| Cronomante | Especialista | 1 | 1 | 5 | 5 | 100 | 30 | 140 | 12 | 21 | 2 | 4 | 7 |
| Cósmico | Especialista | 2 | 3 | 2 | 5 | 150 | 90 | 110 | 12 | 21 | 2 | 6 | 4 |
| Ilusionista | Especialista | 2 | 3 | 4 | 3 | 150 | 90 | 130 | 9 | 15 | 1 | 6 | 6 |
| **MEDIA (doc 08)** | — | 2.86 | 2.68 | 3.31 | 3.13 | 193 | 80 | 123 | 9 | 14 | 1 | 7.72 | 5.31 |
| **MEDIA (22 filas de esta corrida)** | — | — | — | — | — | 195 | 83 | 122 | — | — | — | — | — |

> La fila **MEDIA (doc 08)** es la referencia del documento canónico (193/80/123/9/14/1, con puntos fraccionarios 2.86/2.68/3.31/3.13). La media de las 22 filas de esta corrida se incluye para transparencia; puede diferir porque el snapshot de puntos de `datos.js` no es idéntico al del doc 08.

## 4. Resultados por clase y tier

| Clase | WR 30 | WR 45 | WR 60 | Daño 30 | Daño 45 | Daño 60 | TTK 30 | TTK 45 | TTK 60 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Destructor | 100.00% | 99.95% | 90.07% | 313.33 | 291.80 | 280.17 | 20.50 | 8.93 | 5.48 |
| Aberrante | 75.52% | 90.38% | 88.26% | 280.44 | 280.71 | 273.97 | 22.98 | 8.85 | 5.48 |
| Titán | 88.31% | 86.81% | 79.00% | 295.46 | 282.81 | 269.66 | 18.93 | 8.21 | 4.96 |
| Múltiple | 86.50% | 76.26% | 69.79% | 295.56 | 276.07 | 261.65 | 18.56 | 7.81 | 4.72 |
| Futurista | 95.21% | 69.60% | 49.21% | 304.47 | 273.08 | 240.92 | 18.88 | 7.83 | 4.51 |
| Arquitecto | 83.07% | 64.67% | 55.21% | 295.31 | 265.55 | 246.80 | 20.16 | 8.29 | 4.99 |
| Cazador | 67.19% | 69.02% | 66.64% | 266.13 | 268.13 | 259.16 | 18.32 | 7.11 | 4.22 |
| Fénix | 63.74% | 61.83% | 53.79% | 266.00 | 261.82 | 243.33 | 21.10 | 8.25 | 4.97 |
| Velocista | 39.95% | 56.45% | 68.05% | 230.64 | 254.59 | 261.21 | 15.07 | 6.69 | 4.34 |
| Guardián | 60.60% | 54.52% | 45.45% | 261.00 | 255.69 | 234.43 | 19.15 | 7.49 | 4.46 |
| Lobo | 31.05% | 58.10% | 66.17% | 216.57 | 255.04 | 254.01 | 15.80 | 7.52 | 4.86 |
| Tejedor | 55.07% | 46.31% | 49.02% | 252.93 | 247.78 | 238.78 | 16.97 | 6.53 | 3.95 |
| Nocturno | 54.71% | 43.81% | 38.67% | 256.44 | 243.51 | 224.50 | 19.66 | 7.76 | 4.61 |
| Chamán | 30.57% | 38.55% | 52.10% | 218.65 | 235.36 | 241.21 | 15.31 | 6.81 | 4.52 |
| Custodio | 25.52% | 41.81% | 53.55% | 209.50 | 238.78 | 244.78 | 13.56 | 6.26 | 4.02 |
| Ilusionista | 48.71% | 35.93% | 34.83% | 247.20 | 233.30 | 218.37 | 17.34 | 6.79 | 4.15 |
| Eléctrico | 26.79% | 36.90% | 45.95% | 213.93 | 231.80 | 235.78 | 15.31 | 6.78 | 4.48 |
| Cósmico | 38.74% | 22.31% | 23.19% | 236.74 | 213.17 | 197.34 | 17.85 | 6.85 | 4.16 |
| Forja | 13.45% | 20.95% | 31.40% | 174.94 | 206.21 | 209.19 | 12.54 | 6.22 | 4.08 |
| Segador | 6.38% | 11.88% | 17.10% | 151.49 | 181.16 | 177.09 | 10.70 | 5.64 | 3.53 |
| Cronomante | 2.02% | 8.50% | 15.17% | 135.23 | 171.65 | 165.62 | 8.87 | 4.53 | 3.00 |
| Psiónico | 7.67% | 5.90% | 9.64% | 157.93 | 159.57 | 151.53 | 11.05 | 5.04 | 3.18 |

### Tier 30

- Winrate medio del field: **50.04%**; rango 2.02% – 100.00%.
- Empates: **0.00%** (4/92400); victorias por límite (ventaja de PS): **2.14%** (1980/92400).
- Top 5: 1. **Destructor** — 100.00% (daño 313.33, TTK 20.50) · 2. **Futurista** — 95.21% (daño 304.47, TTK 18.88) · 3. **Titán** — 88.31% (daño 295.46, TTK 18.93) · 4. **Múltiple** — 86.50% (daño 295.56, TTK 18.56) · 5. **Arquitecto** — 83.07% (daño 295.31, TTK 20.16)
- Bottom 5: 22. Cronomante — 2.02% (daño 135.23, TTK 8.87) · 21. Segador — 6.38% (daño 151.49, TTK 10.70) · 20. Psiónico — 7.67% (daño 157.93, TTK 11.05) · 19. Forja — 13.45% (daño 174.94, TTK 12.54) · 18. Custodio — 25.52% (daño 209.50, TTK 13.56)

### Tier 45

- Winrate medio del field: **50.02%**; rango 5.90% – 99.95%.
- Empates: **0.00%** (0/92400); victorias por límite (ventaja de PS): **0.00%** (0/92400).
- Top 5: 1. **Destructor** — 99.95% (daño 291.80, TTK 8.93) · 2. **Aberrante** — 90.38% (daño 280.71, TTK 8.85) · 3. **Titán** — 86.81% (daño 282.81, TTK 8.21) · 4. **Múltiple** — 76.26% (daño 276.07, TTK 7.81) · 5. **Futurista** — 69.60% (daño 273.08, TTK 7.83)
- Bottom 5: 22. Psiónico — 5.90% (daño 159.57, TTK 5.04) · 21. Cronomante — 8.50% (daño 171.65, TTK 4.53) · 20. Segador — 11.88% (daño 181.16, TTK 5.64) · 19. Forja — 20.95% (daño 206.21, TTK 6.22) · 18. Cósmico — 22.31% (daño 213.17, TTK 6.85)

### Tier 60

- Winrate medio del field: **50.10%**; rango 9.64% – 90.07%.
- Empates: **0.00%** (0/92400); victorias por límite (ventaja de PS): **0.00%** (0/92400).
- Top 5: 1. **Destructor** — 90.07% (daño 280.17, TTK 5.48) · 2. **Aberrante** — 88.26% (daño 273.97, TTK 5.48) · 3. **Titán** — 79.00% (daño 269.66, TTK 4.96) · 4. **Múltiple** — 69.79% (daño 261.65, TTK 4.72) · 5. **Velocista** — 68.05% (daño 261.21, TTK 4.34)
- Bottom 5: 22. Psiónico — 9.64% (daño 151.53, TTK 3.18) · 21. Cronomante — 15.17% (daño 165.62, TTK 3.00) · 20. Segador — 17.10% (daño 177.09, TTK 3.53) · 19. Cósmico — 23.19% (daño 197.34, TTK 4.16) · 18. Forja — 31.40% (daño 209.19, TTK 4.08)

## 5. Lectura rápida

- En un round-robin el winrate medio es ~50% por construcción; lo informativo es el **rango**. Tier 30: 2.02% – 100.00% (spread 97.98 pp). Tier 60: 9.64% – 90.07% (spread 80.43 pp).
- El daño alto **comprime** el campo: el spread cae de 97.98 pp (30) a 80.43 pp (60).
- Mejor clase: **Destructor** en tier 30 (100.00%) y **Destructor** en tier 60 (90.07%).
- Peor clase: **Cronomante** en tier 30 (2.02%) y **Psiónico** en tier 60 (9.64%).
- Correlación (PS+RS) ↔ winrate: 0.822 (30), 0.929 (45), 0.879 (60). La Salud/Resistencia es el eje del chasis.
- Correlación AG ↔ winrate: -0.365 (30), -0.293 (45), -0.141 (60). El AG extra no compensa por sí solo el coste de 20 AG por reacción/AA en este test.
- En tier 30, **Destructor** termina con ~100% de PS: la RS canónica + blindaje 10 anula el impacto de 30. Por eso el tier 30 registra 2.14% de victorias por límite (ventaja de PS); es un suelo de daño, no un empate.
- En tier 60 se ejecutan **1.08 AA por turno** de media y se gastan **158.7 AG por pelea**; el tope de 2 AA rara vez se alcanza porque el AG se reparte entre reacciones y AA.
- La tabla de daño es **daño total por pelea**; al bajar el tier las peleas duran más y el total puede subir aunque el daño por golpe baje. `dano_medio_golpe` está en el CSV.
- Al no haber habilidades ni rasgos, este test mide **solo el chasis canónico**. Cualquier conclusión de clase completa debe complementarse con el test con habilidades.

## 6. Caveats

- Sin habilidades, sin pasivas, sin poderes y sin firma de clase: el motor usa ataque básico + reacciones + AA.
- Atributos fijados a 3: no se testean builds de TEC/AGI/VOL; se aísla el stat block canónico.
- RS total repartida uniformemente: la tabla no define el perfil por tipo. Un perfil de clase concreto puede cambiar el resultado.
- `blindaje_10` solo cubre tipos físicos; el arma es cortante, así que el blindaje efectivo es 10. No hay daño elemental en este test.
- Los empates cuentan como no-victoria; los timeouts con ventaja de PS se cuentan como victoria y se separan en `timeout_wins` (1980 en esta corrida). Empates: 4.
- Los resultados son deterministas para la semilla y el número de simulaciones indicados.

## 7. Reproducir

```bash
SOTS_SIM_DIR="/Users/matiasbay/Documents/Obsidian/sots-dev/simulador" SIMS_PER_PAIR=200 node balance_base_22.js
```

