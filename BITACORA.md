# BITÁCORA — TFG SOTS Simulador

Registro cronológico de hallazgos y cambios. Cada entrada: fecha UTC, hallazgo, cambio, archivos afectados, veredicto.

## 2026-11-26 — Reglas canónicas de encuentro (TEC por AZ, AZ fraccional, Bosses, 5 formas de AoE), habilidades 100% activas, ML v3 y regla de grupos mixtos en todo combate >1 PJ

**Regla de protocolo fijada (permanente):**
- **Todo combate con más de 1 PJ (`nA > 1`) es EXCLUSIVAMENTE mixto:** a partir de esta fecha, todos los tests, barridos, validaciones, currículos de entrenamiento y benchmarks con `>1` jugador (`2v2`, `2v4`, `4v1 Boss`, `4v2`, `4v4`, `4v6`, `4v8`, etc.) se ejecutan **exclusivamente con grupos PJ de clases distintas**, salvo que se especifique explícitamente mono-clase (`mono: true`). Aplicado en `ml/train_pilotos.py` (`VAL_BUCKETS` y `sample_train_episodes`), `ml/test_pilotos_ml.js` (`runGroup`), `az/tablas.js` (`barridoGrupo`) y ya vigente en `ml/optimizar_anima.js`.

**Hallazgos:**
- **Habilidades inactivas / efectos secundarios faltantes (`15/101` + riders):** faltaban implementaciones efectivas de habilidades clave en Carbono y una auditoría 1 a 1 del kit del **Futurista** contra `Classes 0.14.md`.
- **Desbalance artificial en `4v8` y `2v4`:** se igualaba `TEC enemigo = TEC PJ` incluso contra enemigos de AZ muy inferior, inflando artificialmente el acierto y techo de éxitos de las hordas.
- **AZ fraccional, presupuesto exacto y Bosses:** faltaba la tabla oficial de `AZ < 1` (`0.25 / 0.5 / 0.75`), el presupuesto estricto `SUM(PJs) = SUM(Enemigos)` y el escalado canónico de Bosses (`AnimaPJ = AZboss`, PS a mitad de AZ, turnos extra en nº de PJs impar y `+100%` stats/cargas EE por cada par de PJs).
- **Áreas (AoE):** no diferenciaban las 5 geometrías canónicas ni el mínimo de 2 objetivos.
- **ML frenado en clases complejas (`Futurista`, `Tormenta`, `Cronomante`):**
  - `obs[27]` colapsaba `imbuidoElectrico || formaTormenta` en 1 bit (cegando a Tormenta respecto a `forma_tormenta`); `sobrecarga` gastaba siempre hasta `3 RC` impidiéndole ahorrar los `6 RC` de `forma_tormenta`.
  - `Cronomante` no observaba `contadorIniciativa` ni `apExtra`, no tenía bloqueado `anacronismo` (`3 RC`) cuando `contadorIniciativa === 0` (desperdiciando 3 RC en ~9% de decisiones), permitía casts redundantes de `bucle_de_epoca`/`reverberacion`/`aceleracion`/`equinoccio`, y `mask[0]` impedía `PASS` en `paso === 0` bloqueando Sintonizar AP (`+2/+3 RC`).
  - `Futurista` no leía `u.est.buffs.bonoEEPot` (estaba leyendo `u.est.bonoEEPot`), no observaba auto-Fractura ni progreso de EE enemigo, y tenía 12/21 buckets de `Val(300)` ya en techo 100% con Heurística.
  - PPO desde pesos aleatorios con recompensa solo terminal (`±1`) y MLP `64×64` colapsaba en kits de 15–20 acciones con combos multi-turno.

**Cambios hechos:**
- **Habilidades activas y auditoría 1-a-1 de Futurista (`core/motor_runtime.js`, `habilidades_9_carbon.js`):** implementadas las `15/101` habilidades activas faltantes, efectos secundarios/únicos de las 10 clases y revisión 1 a 1 de todas las habilidades de **Futurista** según `Classes 0.14.md` (sin mutar archivos congelados).
- **Nueva regla de TEC (`core/motor_runtime.js`, `az/tablas.js`):** se rompe `TEC PJ = TEC Enemigo` → cada combatiente usa el **`TEC` correspondiente a su propio AZ / Ánima**.
- **Tabla AZ fraccional + presupuesto exacto + Bosses (`az/tablas.js`, `grupo/equipo.js`, `grupo/batallaGrupo.js`):**
  - `AZ 0.25`: `20 PS / 20 AG / 40 RS / DES 1` · `AZ 0.5`: `60 / 40 / 80 / 2` · `AZ 0.75`: `150 / 90 / 120 / 3`.
  - Presupuesto canónico `SUM(PJs) = SUM(Enemigos)` (`crearEquipoAZPresupuesto`).
  - Bosses (`crearEquipoBoss`): `AnimaPJ = AZboss`, PS a mitad de AZ (`psAZ = min(20, 2×azBoss)`), `ceil(nPJ / 2)` turnos/ciclo (extra en PJs impares) y multiplicador `1 + floor(nPJ / 2)` a PS, AG, RC y umbral de cargas EE (en PJs pares).
- **5 geometrías canónicas de AoE (`core/motor_runtime.js`):** Circular `75%`, Semicircular `65%`, Cónico `50%`, Lineal `50%`, Libre `40%`, con **mínimo `2` objetivos** en todas (capeado al nº de enemigos vivos).
- **Pipeline ML v3 (`ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`):**
  - `OBS_DIM: 48 → 56` (retrocompatible por `obs_dim` en cada JSON): separa `imbuidoElectrico` y `formaTormenta`, añade `refuerzoEstado`, `u.est.buffs.bonoEEPot`, auto-Fractura, progreso máx EE rival, `rc/rcMax`, `contadorIniciativa/3`, `ap + apExtra` y `turnosPorCiclo` de Boss.
  - Gating limpio en `_puedeUsarHabilidadTurno`: `anacronismo` exige `contadorIniciativa > 0` y no estar activo; sin re-casts vacíos de `bucle_de_epoca`/`reverberacion`/`aceleracion`/`equinoccio`/`bonoEEPot`; `sobrecarga` gasta RC proporcional al AG faltante; `PASS` en `paso === 0` habilitado para Especialistas cuando `rc < rcMax`.
  - Entrenamiento PPO con **warm-start Behavior Cloning (20 épocas desde Heurística)**, **recompensa densa por paso + GAE (`λ=0.95`, `γ=0.97`)**, red **`96×96`**, presión AZ adaptativa para clases en techo, LR post-BC `9e-4 → 1e-4` y **180 iteraciones**.
- **Regla de grupos mixtos en todo combate `>1 PJ` (`ml/train_pilotos.py`, `ml/test_pilotos_ml.js`, `az/tablas.js`):** todos los formatos con `nA > 1` (`2v2`, `2v4`, `4v1 Boss`, `4v2`, `4v4`, `4v6`, `4v8`) pasan a ser 100% mixtos en `VAL_BUCKETS`, `sample_train_episodes`, `runGroup` y `barridoGrupo` salvo `mono: true`.

**Archivos afectados (en `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/` y TFG):**
- `core/motor_runtime.js`, `habilidades_9_carbon.js`, `az/tablas.js`, `grupo/equipo.js`, `grupo/batallaGrupo.js`.
- `ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/test_pilotos_ml.js`.
- `ml/pesos/{futurista,tormenta,cronomante}.json` (`obs_dim=56`, `96×96`), `ml/pesos/*.json`, `ml/pesos/_resumen_entrenamiento.json`.
- `test_carbon.js`, `test_nuevos_fixes.js`, `test_spec_usuario.js`.
- `BITACORA.md` (esta entrada).

**Veredicto y métricas:**
- **Todas las suites 100% verdes (0 fallas, kits congelados intactos):** `test_carbon.js` (`215/215`), `test_nuevos_fixes.js` (`146/146`), `test_rt_carbon.js` (`163/163`), `test_spec_usuario.js` (`55/55`), `test_sots_system.js` (`18/18`), `ml/test_pilotos_ml.js` (`71/71`, `Heur 88.2% → ML 96.5% (+8.3 pp)` con `4v4` exclusivamente mixto), `auditar_9.js` (`9.68/10`, 0 errores).
- **Salto ML v3 en las 3 clases complejas (antes → después):**
  - **Futurista:** `Val(300)` `86.2% → 92.1% (+5.9 pp; +13.8 pp en buckets sin techo, 17/21 al 100%)` · Canónico `SUM=SUM` `96.9% → 100.0%` · Estrés duro fuera de muestra (`210` combates, `AZ = Á+2/+4` + Bosses): **`59.0% → 89.0% (+30.0 pp; A9 Boss +80.0 pp, A9 4v4 AZ11 +66.7 pp)`**.
  - **Tormenta:** `Val(300)` `54.3% → 64.5% (+10.2 pp, casi 3× el +3.6 pp previo; +12.0 pp sin techo)` · Canónico `SUM=SUM` `76.4% → 84.4% (+8.0 pp; Á9 +10.4 pp)` · Estrés duro: **`8.6% → 22.9% (+14.3 pp, 2.7×; A9 Boss +33.3 pp)`**.
  - **Cronomante:** `Val(300)` `56.3% → 61.5% (+5.3 pp; A5_4v4 +37.5 pp, A5_4v4_mix +18.8 pp)` · Canónico `SUM=SUM` `66.7% → 69.1% (+2.4 pp; Á9 +6.2 pp)` · Estrés duro: **`2.9% → 11.0% (+8.1 pp, 3.8×; A5 Boss +40.0 pp)`**.
- **Pendiente opcional:** reentrenar las otras 7 clases (`cazador, destructor, guardian, chaman, segador, aberrante, velocista`) con el pipeline v3 (`56-dim + BC + GAE + 96×96` y `4v4` exclusivamente mixto).

---

## 2026-11-24 — 3 Arquetipos de RC, Futurista RS sobre tope, IA enemiga menos agresiva y Chamán Tándem/Sinergia

**Hallazgos:**
- El daño absorbido por escudos (`absorbidoEscudo`) estaba otorgando RC por daño; debía contar solo daño real a `PS`.
- `armadura_dermica` del Futurista se sumaba antes del tope `50/tipo`, impidiendo superar `50` y haciendo que solo necesitara 3 pts de Ánima en vez de 9 pts (`120 + 9×20 = 300` hasta `50/tipo`, y `+20` dérmicos por encima hasta `70/tipo`).
- La IA enemiga compraba un 3er ataque (`AA`) en casi todos los turnos (`2.59–2.71` ataques/turno), dejando a los enemigos sin `AG` para defenderse (`24%–37%` tasa de defensa).
- Bug en **Chamán (`Tándem` + `Sinergia`)**: el código cobraba `0 RC` con `Sinergia` en vez de `1 RC` (solo el coste de la habilidad sin el recargo `+1 RC` de Tándem; sin Sinergia `2 RC`), y el piloto ML entrenado en 1v1 nunca lanzaba `Aullido Profano` (`3 RC`, área) en combates de grupo (`4v4`–`4v8`), dejando su gasto en `1.8 RC/combate` frente a `14.3 RC` en heurística.

**Cambios hechos:**
- **Escudos no dan RC (`core/motor_runtime.js`):** `acumularRCPorDano` cuenta solo `res.aPS > 0`.
- **Futurista RS (`core/motor_runtime.js`):** `repartirRSCarbon(rsBase + rsAnima)` capeado a `50/tipo` (`300` total = `120` base + `9` pts Ánima) y luego `sumarRSTodas(..., 20)` por `armadura_dermica` (hasta `70/tipo`).
- **3 Arquetipos de RC (`core/motor_runtime.js`, `ml/piloto_runtime.js`):**
  - `Vanguardia`: `+1 RC` cada vez que recibe un ataque enemigo (impacte o no).
  - `Duelista`: `+1 RC` por daño real infligido a `PS` (sin escudos ni daño verdadero).
  - `Especialista`: **doble regeneración pasiva (`×2`)** + acción **Sintonizar** (`AS +1 RC`, `AP +3 RC`).
- **IA enemiga menos agresiva (`core/motor_runtime.js`):** reserva `≥ 40 AG` tras pagar `AA` y solo compra 3er ataque para rematar objetivos `≤ 25% PS`. Baja de `2.63` → **`2.02–2.16` ataques/turno** y sube la defensa enemiga de `24%–37%` → **`37%–58%`**.
- **Chamán (`core/motor_runtime.js`, `ml/piloto_runtime.js`, `test_carbon.js`):** `Tándem` cuesta `costeHab + 1 = 2 RC` sin `Sinergia` y **`1 RC`** con `Sinergia` (según `Classes 0.14.md`), más uso de `Aullido Profano` (`3 RC` área) en grupo (`≥ 2` enemigos vivos). El gasto de RC de Chamán sube de `1.9` → **`10.8 RC/combate`**.

**Veredicto y diagnóstico profundo (arquetipos y clases):**
- **4/4 suites verdes:** `test_carbon.js` (`188/188 OK`), `test_rt_carbon.js` (`163/163`), `test_az.js` (`36/36`), `ml/test_pilotos_ml.js` (`71/71`, `91.6%` WR ML).
- **Diagnóstico real de los 3 arquetipos RC (`10,800` cadenas pareadas por formato, posición y tier):**
  - **Superávit estructural de RC:** el aparente empate global (`±0.1–0.6 pp`) se debe en gran parte a que **sobra RC**: `%turnos con RC ≤ 1` es solo `0%–3%` en las 10 clases, mientras **`%turnos con RC al tope (desperdiciado)` es `25%–65%`** (`56%–62%` en `Á1`, `53%–58%` para Vanguardia en hordas `4v8/2v4`). Solo `Tormenta` (`9%` tope) y el tier `Á9` (`9%–24%` tope) tensionan de verdad la economía de RC.
  - **🛡️ Vanguardia (`+1 RC`/ataque recibido):** excele en **hordas (`4v6/4v8/2v4`: `+9.9–12.2 RC`)**, **tanques de frente (`Futurista +12.1`, `Guardián +8.8`)** y **`Á9` (`31.5%`, #1)**; falla en **jefes `4v2` (`+1.4 RC`, el peor)** y desborda el tope en `Á1`/hordas.
  - **⚔️ Duelista (`+1 RC`/daño real a PS sin escudos):** el más consistente (**gana 4/6 formatos: `4v4`, `4v6`, `4v8`, `2v4`**, `front 50.7%` y `Á5 54.0%`), excele en DPS/bruisers (`Destructor +10.1`, `Futurista +9.5`, `Aberrante +8.4`); falla en clases de bajo daño directo (`Cronomante +3.3`, `Tormenta +5.2`) y contra jefes/escudos (`4v2 +2.0`).
  - **🧠 Especialista (`×2` pasiva + Sintonizar):** el único inmune al nº de enemigos (**#1 en generación en `4v2` jefes: `+2.9 RC`** vs `+1.4` Vang / `+2.0` Duel), **`0%` sequía de RC en las 10 clases**, ideal en clases de `rcMax ≥ 12` (`Tormenta +6.4`, `Chamán +6.2`, `Segador +5.8`); falla en **`Á9` (`29.1%`, `-2.4 pp`)** y clases de `rcRegen=1` donde `Sintonizar AS` quema un ataque por `+1 RC`, y escala peor en hordas (`+5.6–7.1`).
- **Diagnóstico de las 10 clases (brecha de `21.8 pp` entre #1 y #10):**
  - **Outlier por arriba:** **`Futurista` (`62.5%`)** combina #1 aguante (`22.2` ataques recibidos, `76%` vivo C1 por `armadura_dermica` hasta `70` RS/tipo) con #2 daño (`577`, `14.7 RC` gastado); **`Destructor` (`56.1%`)** es #1 daño (`632`) con `75%` supervivencia.
  - **Bloque medio (`44.3%–49.0%`):** `Cazador` (`49.0%`, fuerte en `2v2 81%`, débil en `4v8 5%`), `Velocista` (`49.0%`, daño sólido `454` pero apenas usa habilidades: `1.4` habs / `3.9 RC` / `59%` tope), `Guardián` (`48.2%`, #1 PS restante `84%` y fuerte en `Á9 36%`, pero daño bajo `295` y débil en `2v4 4%`), `Segador` (`45.8%`, buen sustain `67` cura / `75%` PS, flojo en hordas y `Á9 28%`), `Chamán` (`45.0%`, buen sustain `62` y AoE `4v6 38%`, cae en `2v2 63%` y `Á9 24%`), `Aberrante` (`44.7%`, cae fuerte en `Á9 24%`), `Tormenta` (`44.3%`, la más sedienta de RC `13.8` / `9%` tope, pero frágil `47%` vivo C1 y `4v2 81%`).
  - **Outlier por abajo:** **`Cronomante` (`40.7%`)** sufre por mínima supervivencia (`31%` vivo C1, `49%` PS), menor daño del juego (`288`), `0` cura/escudo y solo `2.9` habs/combate (`4v8 1%`, `2v4 5%`, `Á9 24%`).
- **Auditoría completa de las `101` habilidades activas (`Á9 · 4v4 · 30 combates/clase`):**
  - **Cobertura real:** `86/101` (`85%`) implementadas y `15/101` (`15%`) sin efecto en el simulador (`NO_IMPL`), pero los pilotos ML solo lanzan **`27/101` (`27%`)** y la heurística **`35/101` (`35%`)**. **Esa es la causa principal de que sobre RC (`25%–65%` turnos al tope).**
  - **4 causas concretas del sub-uso:**
    1. **Sin efecto implementado (`15` habs):** destacan **5/9 del Chamán** (`fusion_espiritual` 6 RC, `gran_espiritu` 6 RC, `camada` 3 RC, `apoptosis`, `aullido`), **3/10 del Aberrante** (`calamidad` 6 RC, `pozo_aberrante`, `pozo_protector`), `ultimatum` (6 RC Destructor), `transmigracion_del_alma` (6 RC Segador), `matriz_de_ejecucion` (6 RC Futurista), `trampa_improvisada` (3 RC Cazador), `aceleracion` (1 RC Velocista).
    2. **Daño igual o inferior al arma básica gratis:** `Velocista` (`combinacion_luminica`, `gancho`, `flujo` 1 RC y `tag` 3 RC hacen `30/45/60`, igual que el ataque básico; no gasta RC hasta `finisher` 6 RC en Á9), `Cazador` (`impacto_decisivo` 6 RC = `30/45/60`), `Tormenta` (`chispa` `40/15/20`, `golpe_sobrecarga` 6 RC = `60/30/20`), `Guardián` (`dies_irae` 6 RC = `30/60/20`).
    3. **Pilotos ML entrenados en 1v1 ignoran áreas de `3–6 RC` en grupo:** `Destructor` (`pisoton_sismico`, `palmada_sonica`, `calcificacion` = `0.00/c`), `Aberrante` (`aberrante_ii_7`, `gran_vortice`, `tsunami` = `0.00/c`), `Guardián` (`omnipresencia`, `justicia_desde_el_cielo` = `0.00/c`), mientras `Futurista` sí lanza `infraestructura_de_red` (`3 RC` área, `3.43/c`), explicando buena parte de su ventaja.
    4. **Reacciones/defensivas usadas en Heurística pero ignoradas en ML:** `fronteras_del_eden` (`3.33/c`), `santuario` (`1.13/c`), `dia_del_juicio` (`2.10/c`), `defensas_adaptativas` (`3.20/c`), `bucle_de_epoca` (`0.30/c`), `reloj_de_bolsillo` (`0.30/c`).
  - **Costes de RC:** `95/101` exactos; `6` con rango `[1,3]`/`[3,6]` usan siempre el mínimo en `rcDeCoste(h)` (excepto `sobrecarga` y `canalizacion_magnetica` de Tormenta); `3` piezas/aspectos (`alas_doradas`, `prototipos_de_robotica`, `polimeros_aeroespaciales`) cuestan `0 RC` por regla.
- **Potencia estadística y suficiencia muestral (empírica sobre semillas pareadas):**
  - **Varianza pareada entre arquetipos:** `sd_pareada = 9.9 pp` (`Vang-Duel`, solo `3.8%` de cadenas cambian resultado) y `14.8–15.3 pp` (`Vang/Duel vs Esp`, `8.4–8.9%` cambian).
  - **Suficiente (`p < 0.001`):** comparación **global de arquetipos** (`N=4,320` pares → `IC95 = ±0.30–0.46 pp`, `MDE 80% = 0.42–0.65 pp`: `Vang ≈ Duel` y `Esp -1.1 pp` real), **extremos de clase** (`Futurista 62.5%` vs `Cronomante 40.7%`: `z=7.3, p<10⁻¹⁰`), y **economía de RC / uso de habilidades** (`IC95 ±0.8 RC`).
  - **Insuficiente para diferencias finas:** elegir "ganador" de arquetipo para **una sola clase** cuando la diferencia es `< 1.5 pp` (`N=432` pares/clase → `IC95 = ±0.93–1.44 pp`, `MDE 80% = 1.33–2.06 pp`; harían falta `N ≈ 1,730` para `±1.0 pp` y `N ≈ 6,900` para `±0.5 pp`), y ordenar las 7 clases del bloque medio `44–49%` entre sí (`IC95 = ±4.1–4.5 pp`).

---

## 2026-11-23 — Nuevo sistema de Ánima, pilotos ML, modelo AZ Carbono (`danoUsual`/`danoMax`) y optimización de stats

**Hallazgos:**
- En combate grupal sin reparto de objetivos, el focus fire producía derrotas artificiales al 0% en varias clases; además el daño enemigo estaba fijado al `100%` como `contundente` (`agPrimero: true`), vaciando el AG en cada golpe e inflando artificialmente el valor de invertir en `AG` frente a `PS`.
- Al auditar `valoresEnemigo` (`2:3:4`) sobre `AZ20` (`dano = 80 + 20×AZ`), a partir de AZ10 el daño básico enemigo superaba el tope de `60` (hasta `107 BAS / 160 AGR / 213 CRIT` en AZ20).
- Diagnóstico de `RS` en el simulador: al repartir la `RS` uniformemente entre los 9 tipos de daño, `+15 RS` por punto de Ánima solo mitiga `+1.67` por golpe frente a `+40 PS` (en pruebas con daño fijo, concentrar `RS` en 3 tipos sube el WR de `42.5–55%` a `70–92.5%` y en 1 tipo al `100%`).
- `armadura_dermica` del Futurista otorgaba menos RS de la canónica: en reglas da `+20` a cada una de las 9 resistencias (`+180` RS total).

**Cambios hechos:**
- **Pilotos ML por clase:** motor ligero de decisión por clase en JS puro (`~450 KB` los 10 modelos, `~1 ms/batalla`), más reparto geométrico de golpes en grupo (`50% / 25% / 12.5% / …`).
- **Nuevo sistema de stats de Ánima (Carbono):**
  - Base (`0` pts): `160 PS`, `120 AG`, **`0 RS`**, `6 RC max`.
  - Por punto (`0..6` inicial de clase + `0..9` en partida, máx `15`, tabla de 22 clases): `+40 PS`, `+10 AG` (`+1 AG/turno` de recuperación), **`+20 RS`** (`0 → 300` pts), `+1 RC max`.
  - `RC` pasiva `Math.floor(rcMax / 6)` (`1/2/3`, Guardián tope `1`) y **`RC inicial = Math.ceil(rcMax / 2)`**.
  - Reparto configurable (`--inv=<spec|ml|proporcional|equilibrado>`) en CLIs y worker ML.
- **Futurista `armadura_dermica`:** `sumarRSTodas(rsSplit, 20)` aplica `+20` a las 9 resistencias (`+180` RS) antes del reparto de sus `120` pts iniciales (`6×20`): queda en `47/47/46` físicos y `34/33` no físicos (`340` RS efectiva en Á0, todavía con margen hasta el tope `50`).
- **Nuevo modelo de combate enemigo y resistencias Carbono (`core/motor_runtime.js`):**
  - **Golpes enemigos `2/3` físicos · `1/3` no físicos** manteniendo exactamente **`1/3` AG (`agPrimero`) · `2/3` PS**: `2/3` sorteo uniforme entre `{contundente, cortante, perforante}` (`1/3` AG) y `1/3` entre `{electrico, psiquico, fuego, hielo, quimico, arcano}` (`2/6 = 1/3` AG).
  - **Reparto de RS Carbono (`repartirRSCarbon`) con `×2` en no físicos y tope `50` por tipo** (`proporcional_2_1` por defecto: `2/3` pts en físicos `1:1` y `1/3` pts en no físicos `×2`, con rebose automático al tope `50`; a `n_rs = 15` / `300` pts se llenan exactas las 9 resistencias a `50` sin llegar a inmunidad frente al básico de `60`).
  - **AS = `DES − 2` dados** verificado para enemigos y jugadores (heurística y ML).
  - Nueva tabla `AZ20_CARBON`: `danoUsual` con crecimiento suave desde **`110` en AZ1** hasta tope estricto **`270` (`60 BAS / 90 AGR / 120 CRIT`) en AZ20**, más `danoMax = max(danoUsual, 80 + 20×AZ)` (`110 → 480`, puede superar `60/90/120`) disparado en AP cada **3er turno** o **al borde de morir (`PS ≤ 35%`, 1 vez)**.
  - 3 arquetipos enemigos (`equilibrado`, `constante` con normal fuerte `+25%` ≤ `270` = su máx, `explosivo` con normal `-25%` y pico `+25%`, por defecto `mixto`), resueltos por tirada probabilística directa.
- **Optimizador continuo de Ánima (`ml/optimizar_anima.js` → `ml/anima_builds.json`):**
  - Reescrito como **beam search estrictamente monótono `Á1 → Á9` (sin respec)** y paralelizado en varios núcleos. Sustituido Hamilton por **D'Hondt secuencial** en `core/motor_runtime.js` para eliminar la paradoja de Alabama también en `--inv=proporcional`.
  - Evaluado en **equipos de clases aleatorias** (vanguardia→retaguardia por dureza natural, targeting enemigo `50%/25%/12.5%/6.25%` en `grupo/batallaGrupo.js`) sobre los **6 formatos canónicos (`2v2, 4v4, 4v6, 4v8, 2v4, 4v2`)** con **1–2 combates seguidos** donde al acabar el combate 1 se **restablece todo menos la vida (`PS`)** (`N=80 × 6 = 480` cadenas / `~800` batallas por candidato).
  - **Resultado limpio (`RS = 0 + 20/pt`, tope `50/tipo`, 6 formatos × 1–2 combates):** **`PS 43.3%` (`39/90`) · `RS 37.8%` (`34/90`) · `AG 16.7%` (`15/90`) · `RC 2.2%` (`2/90`)** — `PS` y `RS` quedan casi empatadas y cada arquetipo converge a su identidad natural: Segador `[0,1,8,0]` (sustain+RS), Guardián `[1,1,7,0]` (tanque RS), Chamán `[2,1,6,0]` (sustain+RS), Destructor `[2,3,4,0]` / Aberrante `[3,2,4,0]` (bruisers), Futurista `[3,3,3,0]` (exactamente `+3 RS` para capear las 9 a `50` + `3 AG` + `3 PS`), y backlines en `PS` (`Cazador [8,0,1,0]`, `Cronomante/Velocista [7,2,0,0]`, `Tormenta [6,0,1,2]`).

**Archivos afectados (en `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/`):**
- `core/motor_runtime.js` (stats de Ánima con `RS 0+20/pt`, `rcInicial`, D'Hondt monótono, prefijo `orden` en `resolverInversionAnima`, `repartirRSCarbon` `×2`/tope `50`, `AZ20_CARBON`, `perfilDanoAZCarbon`, `2/3` físico · `1/3` no físico + `1/3` AG · `2/3` PS, habilidad `danoMax` en `turnoIA`).
- `grupo/batallaGrupo.js` (targeting enemigo vanguardia→retaguardia `50%/25%/12.5%/6.25%` sobre grupos PJ).
- `az/tablas.js`, `az_vs_9.js` (54 L), `az_grupo.js` (64 L) (`--inv` sin romper límites de líneas de `test_az.js`).
- `ml/optimizar_anima.js` (6 formatos × 1–2 combates seguidos, paralelo), `ml/anima_builds.json`, `ml/rl_worker.js`, `ml/test_pilotos_ml.js`, `ml/pesos/*.json`.
- `test_carbon.js` (`184` aserciones, añadiendo contratos de Ánima, continuidad estricta `Á1→Á9` ML y proporcional, `repartirRSCarbon` `×2`/tope `50`, `armadura_dermica`, `rcInicial`, `AZ20_CARBON`, trigger T3/low-PS y proporción conjunta `2/3` físico + `1/3` AG).
- `BITACORA.md` (esta entrada).

**Veredicto:**
- **10/10 suites core verdes** (`test_carbon.js` `184/184`, `test_rt_carbon.js` `163` contratos `0` fallas, `test_az.js`, `test_sots_system.js`, `test_ttrpg_metricas.js`, etc.) + `auditar_9.js` (Contrato `10.0`, Fidelidad `10.0`, integridad byte-a-byte intacta de `datos.js` y `habilidades_9.js`).
- Benchmark independiente con builds 6-formatos × 1–2 combates (`ml/test_pilotos_ml.js 50 --inv=ml`, `8.000` batallas, `71 ok / 0 fallas`): **Heur `87.9%` → ML `92.3%` (+4.4 pp)**. Único stat rezagado: `RC` (`2.2%`, solo Tormenta `+2`), porque al reiniciarse entre combates y durar ~5 turnos sobra en el resto de clases. Pendiente opcional: re-entrenar pesos ML con estas reglas finales.
---

## 2026-11-23 — Evaluación auditoría 9 (baseline vs carbono)

**Hallazgos (verificados contra archivos originales en `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/`):**
- `reporte_auditoria_9.json` (1487 líneas): global baseline 7.32 vs carbono 9.18 (+1.86).
- Contrato 9.99 (1649/1650, 1 fail `t3.aberrante`) vs 10.00 (1688/1688).
- Fidelidad 7.73 (367/475, 108 fails) vs 9.92 (471/475, 4 fails).
- Runtime 4.09 (61/149, 88 fails) vs 7.38 (110/149, 39 fails = 35 rasgos sin hook + 4 coste).
- 4 residuales carbono (fidelidad+runtime): `cronomante/reverberacion, reloj_de_bolsillo, pausa + aberrante/pozo_protector` — doc AP/AS vs kit `alternativa:true + ap:1 + as:1`. `accionCoincide` ignora `alternativa`, fallan de forma conservadora (deflactan ~0.034pt global).
- `auditar_9.js` (~711 líneas, fórmula `0.30*contrato + 0.40*fidelidad + 0.30*runtime`, checks peso igual `10*pass/total`): aritmética honesta, determinista, sin RNG. Carbon no forzado a ganar.
- Crítico: `limitacionesEstructurales` (9: Semillas, Piezas, Combo, Familiar, Pozo, Iniciativa, Inmunidades, Ira, Rebote/Marca) es metadato inerte (def L91-101, uso solo L698), peso 0. No penaliza Fidelidad.
- Asimetría runtime: baseline por regex sobre `motor.js` vs carbono por autodeclaración `CAPACIDADES_CARBON_9`. No se ejecuta ninguna habilidad. El +3.29 mezcla mejora + cambio de método.
- Veredicto: 9.18 = conformidad declarativa kit↔doc, no fidelidad mecánica 1v1. Para hacerlo académicamente sólido: renombrar dimensión, reportar cobertura 0/9 por separado, simetrizar runtime con smoke-test.

**Cambios hechos:**
- Ningún cambio de código en esta sesión. Solo lectura y verificación.
- Creación de este archivo BITACORA.md como registro.

**Archivos inspeccionados:**
- `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/reporte_auditoria_9.json`
- `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/auditar_9.js`
---

## 2026-11-18 — Log de cambios Fase 7 (con contexto Fases 0-6)

**Referencia:** `docs/LOG_CAMBIOS_FASE7.md` — 662 líneas; cubre Fases 0-7, winrates antes/después, decisiones canónicas y estado consolidado de tests.

**Resumen (10 líneas):**
1. Fase 0 — línea base congelada: auditoría Carbono 9.68/10, fidelidad 472/472, 248 parches, runtime 133/149.
2. Fase 1 — utilidades puras (`core/rng.js`, `core/dice.js`, `transcripts/sink.js`) con consumidores deduplicados.
3. Fase 2 — 163 contratos (001-163) en 8 manifiestos; indirección sin mover cuerpos.
4. Fase 3 — extracción física intermedia; continuidad declarada por Fase 4.
5. Fase 4 — `systems/sots/`: 24 archivos UMD, 149 habilidades, 196 OPS + 52 OPS_CAT_DOC, 248 parches.
6. Fase 5 — `az/`: CLIs de 517→53 L y 463→60 L; CSV byte a byte idénticos.
7. Fase 6 — `core/` + contratos de sistema y transcripts: `motor_carbon.js` 64 L, runtime 5.067 L, `_interface` + 4 stubs, 441 comprobaciones.
8. Fase 7.0-7.1 — interfaz TTRPG (tupla de 9 campos; Brier/ECE/MAE/Wilson/Sobol; +40 checks) y progresión z1-20 con generador AZ* (bisección 30 iteraciones con CRN, PAVA isotónica).
9. Fase 7.2 — BO-TPE acotado: 15 Sobol + 35 TPE, K=2000, validación K=10000 seeds 42-46, `val_loss` 0.090126; `w_AZ1` 1.000 y `w_AZ20` 0.242.
10. Veredicto: refactor con deriva cero (goldens idénticos, 0.0 pp en winrates), 8 suites verdes + `test_ttrpg_metricas` (481 checks); deuda registrada: ECE 0.0758 > umbral 0.05 del freeze.

**Cambios hechos:**
- Ningún cambio de código. Solo se añade esta entrada de bitácora apuntando al log.

**Archivos:**
- `docs/LOG_CAMBIOS_FASE7.md` (leído, 662 líneas)
- `BITACORA.md` (esta entrada)

---

## 2026-11-24 — Olas 1–3: 15 habilidades activas faltantes, efectos secundarios/únicos y reacciones `[REAC]` en Carbono

- **Hallazgo:**
  - En el simulador Carbono (`/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon`) faltaban `15/101` habilidades activas sin efecto en runtime, varias habilidades compartían daño base con el arma sin sus efectos secundarios canónicos (`Velocista`, `Cazador`, `Guardián`, `Tormenta`) y las habilidades `[REAC]` no estaban expuestas al piloto ML (quedaban en `0.00/c`), además de existir un parche temporal de `aullido_profano` en `ml/piloto_runtime.js`.
- **Cambio:**
  - **Plumbing de equipo grupal (`grupo/equipo.js`, `grupo/batallaGrupo.js`):** se expone `u.est.aliadosUnidades` y `reglas._aliadosGrupo` junto a `reglas._rivalesGrupo` para que todas las habilidades de área/soporte operen sobre aliados y rivales vivos reales.
  - **Ola 1 (`core/motor_runtime.js`):** implementadas las 15 habilidades activas previamente `NO_IMPL` sin mutar archivos congelados ni añadir ramas por `clase.id`: Chamán (`apoptosis`, `aullido`, `camada`, `fusion_espiritual`, `gran_espiritu`), Aberrante (`pozo_aberrante`, `pozo_protector`, `calamidad`), Destructor (`fuerza_colosal`, `ultimatum`), Segador (`vendaval`, `transmigracion_del_alma`), Cazador (`trampa_improvisada`), Futurista (`matriz_de_ejecucion`) y Velocista (`aceleracion`).
  - **Olas 2–3 (`core/motor_runtime.js`):** implementados efectos secundarios y mecánicas únicas de Velocista (cadena de combo hasta 8, `combinacion_luminica`, `gancho`, `flujo`, `tag`, `patada_quebradora`, `cierre`, `tiempo_en_una_botella`, `finisher`), Cazador (`impacto_decisivo`, `fuego_de_apoyo`, `vision_remota`, `trampa_improvisada`, `fijar_objetivo`, `ataque_penetrante`, `infierno_balistico`), Guardián (`esquirla_luminosa`, `dies_irae`, `justicia_desde_el_cielo`, `via_crucis`, `tentacion_oscura`, `golpe_del_juicio`, `aleteo_majestuoso`, `alas_doradas`, `fronteras_del_eden`, `santuario` con Debilidad 3 + 50 PS al romperse inmunidad, `omnipresencia`), Tormenta (`chispa`, `invocacion_rayo`, `electricidad_dirigida`, `golpe_sobrecarga`, `forma_tormenta`, rebote real multi-objetivo de `canalizacion_electrica`), Destructor (`golpe_brutal` 6 RC execute, `arremetida_imparable`, `calcificacion`, `palmada_sonica`), Segador (`forma_eterea`, `renovacion_animica`, `nigromancia`), Futurista (`piezas_de_armadura` Anti-Proyectil, `prototipos_de_robotica` con torreta automática, `polimeros_aeroespaciales`, `armamento_pesado`, `infraestructura_de_red`, `deus_ex_machina`), Cronomante (`reloj_de_bolsillo`, `en_punto`, `oxidacion`, `bucle_de_epoca`, `prorroga`), Aberrante (`depredacion`, `cuerpo_fluido`) y Chamán (`caverna`, multi-Tándem por `camada`).
  - **Reacciones `[REAC]` para Heurística y ML (`core/motor_runtime.js`, `ml/piloto_runtime.js`):** nuevo despachador `_elegirReaccionCarbon` conectado a pre-defensa, post-defensa, curación, `al_matar` e `inicioTurno`, y nueva función exportada `elegirReaccion` en `ml/piloto_runtime.js` usando `obs[5] = 0.5` (manteniendo `OBS_DIM = 48` y los catálogos `nAct` intactos). Retirado el parche temporal de `aullido_profano`.
  - **Tests (`test_carbon.js`):** añadidas 22 aserciones unitarias cubriendo las 15 habilidades activas, secundarios clave y disparo de reacciones ML con `mode === "reac"`.
- **Archivos:**
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/grupo/equipo.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/test_carbon.js`
- **Veredicto:** 6/6 suites en verde (`test_sots_system.js` 18/18, `test_carbon.js` 210/210 con 1.395/1.395 legacy, `test_rt_carbon.js` 8/8 · 163 contratos, `test_az.js` 36/36, `auditar_9.js` 9.68/10 con 0 errores, `ml/test_pilotos_ml.js` 71/71 — baseline pre-reentrenamiento: Heur 88.6% vs ML antiguo 94.6% en 9.600 batallas). Listo para Ola 4 (reentrenamiento PPO en 4v4).

---

## 2026-11-24 — Ola 4: Reentrenamiento PPO de los 10 pilotos ML en combate grupal 4v4 (mono + mixto) y reacciones `[REAC]`

- **Hallazgo:**
  - Los modelos ML anteriores (`ml/pesos/*.json`) habían sido entrenados antes de implementar las 15 habilidades activas faltantes, los secundarios/únicos de las 10 clases, las reacciones `[REAC]` (`mode === "reac"`) y el combate grupal `4v4` con equipos mixtos multi-clase (pre-reentrenamiento: `94.6%` en el benchmark independiente de 9.600 batallas, con caídas en `aberrante`, `guardian` A9_4v4 y `chaman`).
- **Cambio:**
  - **`ml/piloto_runtime.js`:** `_decidir` permite que `_pilotoMLHook` devuelva `-2` para delegar decisiones de aliados de otras clases a su modelo `ml/pesos/<clase>.json` durante rollouts mixtos.
  - **`ml/rl_worker.js`:** soporte de `ep.allies` y `ep.allyML` en `runEpisode` para equipos `4v4` mixtos multi-clase, recogiendo transiciones PPO exclusivamente de `msg.clase` (incluyendo decisiones `mode === "reac"`) y reportando `reac_used`/`reac_total`.
  - **`ml/train_pilotos.py`:** currículo `4v4_group_mixed_v2` (50% `4v4` — 25% mono-clase + 25% mixto multi-clase —, 15% `4v2`, 10% `4v8`, 10% `2v2`, 15% `1v1`, Á0–Á9) y suite de validación ampliada con buckets `A4_4v4_mix`, `A6_4v4_mix` y `A9_4v4_mix`. Entrenadas las 10 clases (`iters=140`, `batch=96`, `workers=5`, `OMP_NUM_THREADS=1`).
- **Resultados (benchmark independiente `ml/test_pilotos_ml.js`, N=60/celda, 9.600 batallas, seeds 880000+):**
  - **Media global:** Heurística **88.6%** → ML anterior **94.6%** → **ML reentrenado 4v4: 97.4%** (**+8.8 pp** vs Heurística, **+2.8 pp** vs ML anterior). **10/10 clases** igualan o superan a la heurística sin regresiones.
  - Por clase (Heur → ML): `cazador` 90.2→**96.0%**, `destructor` 99.4→**99.4%**, `guardian` 99.4→**99.6%** (A9_4v4: 87→**100%**), `cronomante` 89.8→**96.0%** (A9_1v1: 68→**97%**), `futurista` 97.1→**99.2%**, `chaman` 50.4→**96.7%** (**+46.3 pp**), `segador` 95.0→**98.3%** (A9_4v4: 88→**100%**), `aberrante` 91.0→**95.8%**, `velocista` 92.9→**97.3%**, `tormenta` 81.0→**96.0%**.
  - Validación `Val(300)` con `4v4` mixto: Heur **82.3%** → ML **91.2%** (**+8.8 pp**). Peso total 10 modelos: `451.2 KB` (`1.33 ms/batalla`).
- **Archivos:**
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/ml/rl_worker.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/ml/train_pilotos.py`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/ml/pesos/*.json` (10 modelos + `_resumen_entrenamiento.json`)
- **Veredicto:** `ml/test_pilotos_ml.js` 71/71 OK, `test_sots_system.js` 18/18, `test_rt_carbon.js` 8/8, `test_az.js` 36/36, `auditar_9.js` 9.68/10. En curso Ola 5 (reauditoría integral de 101 habilidades, economía RC, balance 10 clases y 3 arquetipos).

---

## 2026-11-24 — Ola 5: Reauditoría integral (101 habilidades, `[REAC]`, economía RC, 3 arquetipos y balance 10 clases en 4v4)

- **Hallazgo y métricas finales (pilotos ML reentrenados en 4v4 vs Heurística):**
  - **Cobertura de las 15 habilidades previamente `NO_IMPL`:** `15/15` implementadas y cubiertas por tests unitarios en `test_carbon.js` (0 `NO_IMPL` restantes); `13/15` se disparan orgánicamente en combate `4v4 Á9` real (solo `aberrante:calamidad` [6 RC] y `futurista:matriz_de_ejecucion` quedan como situacionales no preferidas por la política greedy, ambas verificadas unitariamente).
  - **Cobertura del catálogo activo (9 clases, 97 activas) en `4v4 Á9`:** ML utiliza **74/97 (76.3%)** frente a **53/97 (54.6%)** de la Heurística (unión **85/97 · 87.6%**); Tormenta ejecuta `3.80` habilidades/ciclo con sus helpers dedicados.
  - **Reacciones `[REAC]` vivas en ambos pilotos:** en la batería completa de 8 escenarios (`N=40/celda`), ML dispara **7.089 reacciones (`0.74/unidad`)** frente a **7.576 (`0.79/unidad`)** de Heurística — destacan `alas_doradas` (934 ML), `prorroga` (110 ML), `nigromancia` (117 ML), `esquive_perfecto` (43 ML) y `calcificacion` (1 ML / 34 Heur).
  - **Balance 10 clases en 8 escenarios exigentes (`A4_1v1`, `A6_1v1`, `A6_2v2`, `A6_4v4`, `A9_4v4 AZ10`, `A9_4v4_mix AZ10`, `A6_4v2 AZ13`, `A6_4v8 AZ4`, N=40/celda):**
    - **Media global:** Heur **71.5%** → **ML 84.1%** (**+12.6 pp**).
    - **4v4 mixto `A9_4v4_mix` (AZ10):** todas las clases (10/10) suben entre +10 y +40 pp (`cazador` 50→88%, `destructor` 63→88%, `guardian` 57→83%, `cronomante` 63→75%, `futurista` 53→80%, `chaman` 53→68%, `segador` 63→75%, `aberrante` 50→63%, `velocista` 45→85%, `tormenta` 43→75%).
    - **Notas de balance para futuras iteraciones:** `A6_4v8` (horda AZ4) sigue siendo punitivo para clases sin mitigación masiva/AoE (`cronomante`, `chaman`, `aberrante`, `tormenta` en 0–3% vs `futurista` 100%, `destructor` 78%, `segador` 63%, `guardian` 55%).
  - **Economía de RC por clase (ML, 4v4 Á6/Á9):** gasto entre `9.05` (`cazador`) y `18.48` (`guardian`) RC/ciclo; generación por arquetipo `3.71–7.86` RC/ciclo; `3.80–11.05` habilidades/ciclo.
  - **Balance de los 3 arquetipos RC (`4v4 Á6 AZ7`, 300 batallas/arquetipo, ML):**
    - `Duelista`: **90.7%** WR (`11.97` RC gast/c · `5.14` arq/c · `5.63` habs/c)
    - `Vanguardia`: **92.0%** WR (`11.12` RC gast/c · `4.20` arq/c · `5.39` habs/c)
    - `Especialista`: **89.0%** WR (`12.77` RC gast/c · `5.82` arq/c · `6.14` habs/c)
    - Dispersión total de apenas **3.0 pp** entre los 3 arquetipos.
- **Veredicto final (6/6 suites en verde y cero mutaciones en archivos congelados):**
  - `test_sots_system.js`: **18/18 ok** (SHA-256 canónicos intactos)
  - `test_carbon.js`: **210/210 ok** (1.395/1.395 legacy, 0 ramas por `clase.id`, 0 funciones duplicadas, `datos.js`/`habilidades_9.js`/`motor.js` intactos)
  - `test_rt_carbon.js`: **8/8 ok** (`163/163` contratos)
  - `test_az.js`: **36/36 ok** (límites CLI preservados)
  - `auditar_9.js`: **9.68/10** (contrato 10, fidelidad 10, runtime 8.93, 0 errores)
  - `ml/test_pilotos_ml.js`: **71/71 ok** (media global **97.4%** ML vs **88.6%** Heur en 9.600 batallas independientes, 10/10 clases ≥ heurística)

---

## 2026-11-25 — Re-optimización de Ánima (`ml/anima_builds.json`) y estudio estadístico pareado post-Olas 1–4 (`12.960` cadenas)

- **Paso 1 — Re-optimización monótona `Á1→Á9` (`ml/optimizar_anima.js`, `N=64` × 6 formatos × 1–2 combates, `beam=4`, pilotos ML 4v4):**
  - **Reparto global (`90` pts):** **`RS 42 (46.7%) · PS 34 (37.8%) · AG 9 (10.0%) · RC 5 (5.6%)`** (antes: `PS 43.3% · RS 37.8% · AG 16.7% · RC 2.2%`).
  - **`RC` más que se duplica (`2.2% → 5.6%`)** y pasa de 1 sola clase (`tormenta`) a **4 clases** (`segador +2`, `destructor +1`, `chaman +1`, `tormenta +1`) gracias a la tensión real de RC tras las Olas 1–4.
  - Builds `Á9 [PS,AG,RS,RC]`: `cazador [3,2,4,0]`, `destructor [3,0,5,1]`, `guardian [0,0,9,0]`, `cronomante [7,1,1,0]`, `futurista [2,1,6,0]` (sube de 3→6 RS tras el fix de `armadura_dermica` sobre tope `50`), `chaman [2,1,5,1]`, `segador [7,0,0,2]`, `aberrante [1,1,7,0]`, `velocista [3,2,4,0]`, `tormenta [6,1,1,1]`.
- **Paso 2 — Estudio pareado de 10 clases × 3 arquetipos RC × 6 formatos (`2v2/4v4/4v6/4v8/2v4/4v2`) × `Á1/Á5/Á9` (`4.320` triples pareados = `12.960` cadenas de 1–2 combates):**
  - **Desaparece el superávit estructural de RC:** `%turnos con RC al tope` cae de **`25%–65%` → `3.1%–4.8%`** (`1%–2%` en `Á5/Á9`), mientras `%turnos con RC ≤ 1` sube de **`0%–3%` → `31.2%–37.1%`** (`46%–55%` en `Á9`). El porcentaje de cadenas cuyo resultado cambia según el arquetipo pasa de `3.8%–8.9%` → **`12.4%–15.7%`**.
  - **3 Arquetipos RC (IC 95% pareado, todas `p < 0.003`):**
    - `Vanguardia`: **61.55%** (`±1.20`) · `+7.52 RC/c` · `12.76` RC gast/c · `3.1%` tope — #1 en hordas (`4v8 21.4%`, `2v4 26.6%`, `+12.7/+14.4 RC/c`), `2v2` (`84.7%`), `Á5/Á9` (`71.2%/51.2%`) y front (`Futurista 80.1%`, `Guardián 63.4%`).
    - `Duelista`: **60.47%** (`±1.21`) · `+6.06 RC/c` · `11.95` RC gast/c · `3.1%` tope — #1 en `4v4` (`83.3%`) y DPS sostenidos (`Cazador 61.5%`, `Chamán 60.8%`, `Aberrante 56.9%`).
    - `Especialista`: **59.54%** (`±1.21`) · `+6.20 RC/c` · `12.60` RC gast/c · `4.8%` tope — menor sequía RC (`31.2%`), #1 generación en jefes `4v2` (`+3.2 RC/c` vs `+1.6` Vang / `+2.0` Duel) y mejor en `Segador` (`62.5%`), `Destructor` (`62.2%`) y `Cronomante` (`56.5%`).
    - Diferencias pareadas: `Vang − Duel = +1.08 pp (±0.54, z=3.88)`, `Vang − Esp = +2.01 pp (±0.62, z=6.37)`, `Duel − Esp = +0.94 pp (±0.61, z=3.00)`.
  - **Balance de las 10 clases (antes vs. después):**
    - **9/10 clases (#2–#10) comprimidas en apenas `8.4 pp`:** `segador 62.2%`, `destructor 61.6%`, `chaman 60.2%` (+15.2 pp vs pre-Olas), `cazador 59.9%`, `guardian 59.4%` (`3.60` reac/c), `velocista 58.8%` (`8.4` habs/c), `aberrante 56.5%`, `cronomante 55.4%` (+14.7 pp vs pre-Olas, aunque `Vivo C1 = 29%`), `tormenta 53.8%` (rezagada en `Á9 40%` y `4v6/4v8`).
    - **Único outlier real:** **`Futurista` en `77.3% (±2.8)`** — **+15.1 pp** sobre el #2 (`segador 62.2%`), combinando #1 daño (`829/c`, +44% sobre `destructor 575`), #1 supervivencia (`81%` vivo C1 con `armadura_dermica` hasta `70 RS/tipo`) y dominio en hordas (`4v8 46%`, `2v4 62%`, `4v6 77%`).
- **Archivos:** `ml/anima_builds.json`, `BITACORA.md`.
- **Veredicto:** 5/5 suites de regresión en verde tras actualizar `ml/anima_builds.json` (`test_sots_system.js` 18/18, `test_carbon.js` 210/210, `test_rt_carbon.js` 8/8, `test_az.js` 36/36, `ml/test_pilotos_ml.js` 71/71 con **97.3%** ML vs **88.4%** Heur).

---

## 2026-11-25 — Diagnóstico cuantitativo de hordas (`4v8` y `2v4`) y palancas de diseño

- **Hallazgo 0 (bug de ruta en `_cargarAnimaBuildsML`):** al auditar la divergencia entre el estudio de 12.960 cadenas y el script diagnóstico, se detectó que `_cargarAnimaBuildsML()` (`core/motor_runtime.js:588-620`) devuelve `{}` cuando un script carga el motor vía `vm.runInThisContext` desde fuera del directorio `nuevo_sim_carbon/` (`__dirname` es `undefined` y `process.cwd()` no contiene `ml/anima_builds.json`). Por ello el estudio Step 2 corrió en realidad con `proporcional` en vez de las builds optimizadas `ml/anima_builds.json`. Solo usar las builds reales sube `4v8` de **23.8% → 38.1–41.0%** (`C1 42% → 58–63%`), `2v4` de **27.3% → 37.3%** (`C1 43% → 55–57%`) y `4v4` de **80.2% → 87.3–90.8%**.
- **Hallazgo 1 (por qué `4v8` y `2v4` siguen ~50 pp por debajo de `4v4` incluso con builds ML reales):**
  1. **Intercepto gigante de `AZ20` (`PS = 180+20·AZ`, `AG = 117+8·AZ`, `Daño = 80+20·AZ`) sin AZ fraccionarias:** dividir `AZ` por 2 (`ceil(azBase/2)`) con el doble de enemigos multiplica el presupuesto total en vez de conservarlo (`PS_EN/PJ = 1.34×` vs `0.80×` en `4v4`; `AG_EN/PJ = 1.86×` vs `1.05×`). En `Á1` (`8×AZ1` vs `4×AZ2`) son `+82%` PS y `+67%` daño bruto, hundiendo `Á1` a `Sc 16–22%` (`C1+2 = 3–5%`).
  2. **Doble economía de acciones (Lanchester) + drenaje defensivo de AG:** cada enemigo hace `~2.0–2.1` ataques/turno (`Atk_EN/Atk_PJ = 1.37×` en `4v8`, `1.43×` en `2v4` vs `0.49×` en `4v4`). La vanguardia `#1` recibe `3.27–3.63` ataques/ciclo; el **`70.2–70.4%`** de ataques enemigos impactan con el PJ sin AG para defender (`< 20 AG`, frente a `47.5%` en `4v4`), y `#1` entra en `AG=0` en el `86–88%` de combates.
  3. **Efecto cascada C1→C2 (sin curación de PS):** ganar C1 deja al grupo al `42–48%` PS y con bajas (`3.07/4` en `4v8`, `1.65/2` en `2v4`). Entrar a C2 con ≥1 baja reduce la victoria en C2 al **`10–12%`** (vs `47–65%` sin bajas), colapsando `C1+2` al `18–19%`.
  4. **Outlier `Futurista` en hordas (`54–79%` vs `33–36%` resto):** doble ventaja amplificada por golpes pequeños (`~60` bruto) — reducción plana RS ReLU (`7.1` neto/hit y **`64–65%` golpes anulados a 0** vs `29.6–31.1` neto/hit y `19–20%` en el resto) + DPS AoE/sostenido (`1.273` daño en `4v8` vs `~450–700`, `87%` vivo en C1). Poner tope `RS=50` solo recorta `2–4 pp`, confirmando que su ventaja es RS base + blindaje + DPS AoE.
  5. **Bajar coste de defensa (`20 → 10 AG`) apenas ayuda (`+2.1/+2.7 pp`):** el cuello de botella es el exceso de PS/AG/acciones enemigas, no solo el coste de defender.
- **Contrafactuales medidos (mismas semillas, builds ML reales, sin mutar simulador):**
  - *Esbirro 1 atk/turno (sin AS, mismos stats `ceil(b/2)`):* `4v8` **64.2%** (`C1 87%`, `C1+2 42%`), `2v4` **53.1%** (`C1 77%`, `C1+2 29%`).
  - *Esbirro `PS/AG × 0.70` + 1 atk/turno (sobre `ceil(b/2)`):* `4v8` **80.0%** (`C1 98%`, `C1+2 62%`, `Δ Fut = +6 pp`), `2v4` **74.4%** (`C1 93%`, `C1+2 56%`).
  - *Esbirro puro sobre `AZ base` (`PS/AG × 0.50`, `daño × 0.85`, 1 atk/turno — espejo exacto de la fórmula de Jefe §1.2):* `4v8` **79.6%** (`A1 85% / A5 87% / A9 67%`), `2v4` **80.2%** (`A1 90% / A5 83% / A9 68%`) — elimina el muro de `Á1` sin requerir AZ fraccionarias.
  - *Solo `PS/AG × 0.60` (manteniendo 2 atk/turno):* `4v8` **63.8%**, `2v4` **65.4%**.
- **Cambio:** Ningún archivo del simulador mutado (fase de diagnóstico). Scripts en scratch del agente (`diagnostico_hordas.js`, `diagnostico_hordas_v2.js`). Pendiente decisión del diseñador sobre qué regla de horda/esbirro adoptar y arreglar `_cargarAnimaBuildsML`.
- **Archivos:** `BITACORA.md`.
- **Veredicto:** Diagnóstico cerrado con evidencia cuantitativa; pendiente elección de palanca de diseño.

---

## 2026-11-26 — Estratega/Especialista: regeneración pasiva `1 RC` cada `3 RC máx` (`floor(rcMax / 3)`)

- **Hallazgo:**
  - En el estudio pareado previo (`12.960` cadenas), el arquetipo `Especialista` (`×2` sobre `floor(rcMax / 6)`) quedaba rezagado (`59.54%` frente a `Vanguardia 61.55%` y `Duelista 60.47%`; `Vang − Esp = +2.01 pp`, `Duel − Esp = +0.94 pp`) y saltaba a escalones bruscos cada 6 puntos de `rcMax` (`6→2, 12→4, 18→6`).
- **Cambio:**
  - **`core/motor_runtime.js`:** añadido `rcRegenDivEspecialista: 3` en `ANIMA_STATS_CONFIG`; en `inicioTurno()`, los `Especialista` / `Estratega` sustituyen el multiplicador `×2` por `Math.max(1, Math.floor(rcMax / 3))` (`6→2, 9→3, 12→4, 15→5, 18→6, 21→7`), acreditando el diferencial sobre la renta base en `u.est.stats.rcGanadoArquetipo` (en adición a Sintonizar `AS +1 / AP +3`). `arquetipoRCDe()` acepta también el alias `"Estratega"` mapeándolo a `"Especialista"`.
  - **`test_carbon.js`:** actualizados y ampliados los tests unitarios del arquetipo comprobando la progresión `floor(rcMax / 3)` en `rcMax = 6, 10, 15, 18` y el alias `"Estratega"` (`211/211` aserciones).
- **Impacto medido (mismo estudio pareado `4.320` triples = `12.960` cadenas, mismas semillas):**
  - `Especialista/Estratega` sube **`59.54% → 60.66%` (`+1.12 pp`)**, pasando de `+6.20 → +7.49 RC arq/c` (a la par de `Vanguardia +7.51`) y `12.60 → 13.65 RC gast/c`, bajando sequía `RC ≤ 1` (`31.2% → 29.5%`) con `RC = max` controlado (`5.7%`, `2%` en `Á5/Á9`).
  - **Brecha entre los 3 arquetipos comprimida a `< 1 pp`:** `Vanguardia 61.61%`, `Duelista 60.78%`, `Estratega 60.66%` (`Vang − Esp = +0.95 pp ±0.58`; `Duel − Esp = +0.12 pp ±0.62`, `z = 0.36`, empate técnico).
  - `Estratega` pasa a liderar `4v8` (`21.7%`), la generación en jefes `4v2` (`+3.9 RC/c`) y 4 clases (`Segador`, `Destructor`, `Aberrante`, `Tormenta`).
- **Archivos:**
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/test_carbon.js`
  - `/Users/matiasbay/Documents/ProyectosLearn/TFG/BITACORA.md`
- **Veredicto:** 6/6 suites en verde (`test_sots_system.js` 18/18, `test_carbon.js` 211/211, `test_rt_carbon.js` 8/8, `test_az.js` 36/36, `auditar_9.js` 9.68/10, `ml/test_pilotos_ml.js` 71/71 con **97.5%** ML vs **88.5%** Heur, 0 archivos congelados mutados).

---

## 2026-11-26 — Fix crítico `_cargarAnimaBuildsML` + nueva regla `TEC = TEC AZ correspondiente` (ruptura de igualación PJ = Enemigo)

- **Hallazgo:**
  1. **Bug crítico de ruta en `_cargarAnimaBuildsML()`:** cuando el runtime se cargaba vía `vm.runInThisContext` desde fuera de `nuevo_sim_carbon/`, `animaInv: "ml"` fallaba silenciosamente y caía en `proporcional`.
  2. **Error conceptual en `igualarTECDueloCarbon` y `aplicarContratoGrupo`:** se forzaba `TEC_PJ = TEC_EN = max(...)` en todos los combates. En hordas (`4v8`, `2v4`, `4v6`), esto recortaba a los PJs a la TEC inferior de los enemigos (o subía a los enemigos de menor AZ a la TEC del PJ); en jefes (`4v2`), inflaba artificialmente la TEC de los PJs hasta `7` (`Á5 vs AZ10`) y `9` (`Á9 vs AZ18`), falseando la dificultad real.
- **Cambio:**
  - **`systems/sots/index.js` y `ml/piloto_runtime.js`:** publican `globalThis.SOTS_SIM_DIR` con la raíz de `nuevo_sim_carbon` al cargarse en Node.
  - **`core/motor_runtime.js`:**
    - `_cargarAnimaBuildsML()` resuelve `ml/anima_builds.json` vía `SOTS_ANIMA_BUILDS`, `SOTS_SIM_DIR`, `require.cache`, `__dirname`, `argv[1]` y `cwd`, sin cachear `{}` en fallo temprano.
    - Nuevos helpers `tecDeAZCarbon(az)` y `aplicarTECAZCarbon(u)` usando la tabla canónica `AZ20` (`AZ 1–3 → 4`, `4–6 → 5`, `7–9 → 6`, `10–12 → 7`, `13–15 → 8`, `16–20 → 9`).
    - `crearPJCarbon()` inicializa `TEC` por defecto a `tecDeAZCarbon(max(1, anima))` (y alinea `CON` en Aberrante / `MEN` en Futurista si no se especifican en `cfg.atrs`).
    - `igualarTECDueloCarbon(uA, uB)` conserva su firma por compatibilidad, pero rompe la igualación: aplica a cada combatiente su propia TEC según su AZ (`PJ → Ánima`, `Enemigo → AZ`).
  - **`grupo/equipo.js` y `systems/sots/ttrpg_adapter.js`:** `aplicarContratoGrupo()` asigna a cada PJ su TEC de `AZ20[Ánima]` (con `CON`/`MEN` para Aberrante/Futurista) y conserva la TEC de `AZ20[AZ]` de cada enemigo sin igualarlos.
  - **`az/amenaza.js`, `test_nuevos_fixes.js` y `test_carbon.js`:** actualizados los contratos de grupo/duelo y añadidas 4 aserciones de regresión en `test_carbon.js` (carga real de `animaInv: "ml"` desde `cwd=/tmp`, `crearPJCarbon` Á1/Á5/Á9, `4v8` Á9 vs AZ5 y `4v2` Á5 vs AZ10).
- **Impacto medido (benchmark 6 formatos × Á1/Á5/Á9, `N=80` cadenas/celda, `animaInv: "ml"` real + `TEC = TEC_AZ`):**
  - **Piloto ML (C1 / C2):**
    - `2v2`: **97.9% / 79.6%** (`Á1 97.5/92.5`, `Á5 98.8/81.3`, `Á9 97.5/65.0`)
    - `4v4`: **99.6% / 85.0%** (`Á1 100/96.3`, `Á5 100/95.0`, `Á9 98.8/63.8`)
    - `4v6`: **97.1% / 67.5%** (`Á1 91.3/33.8`, `Á5 100/98.8`, `Á9 100/70.0`)
    - `4v8`: **69.6% / 35.0%** (`Á1 21.3/2.5` con `4v4`, **`Á5 98.8/58.8`** con `5v4`, **`Á9 88.8/43.8`** con `6v5`)
    - `2v4`: **75.0% / 31.3%** (`Á1 41.3/6.3` con `4v4`, **`Á5 95.0/46.3`** con `5v4`, **`Á9 88.8/41.3`** con `6v5`)
    - `4v2`: **84.6% / 57.5%** (`Á1 100/100` con `4v5`, `Á5 97.5/67.5` con `5v7`, **`Á9 56.3/5.0`** con `6v9` — jefes `AZ18` ya suponen reto real)
  - **Piloto Heurístico (C1 / C2):** `2v2 88.8/61.7%`, `4v4 95.4/67.5%`, `4v6 94.2/51.7%`, `4v8 65.0/15.4%` (`Á5 96.3%`, `Á9 66.3%`), `2v4 54.6/17.9%` (`Á5 80.0%`, `Á9 52.5%`), `4v2 76.7/50.8%` (`Á9 40.0%`).
  - **Observación clave:** `Á5` y `Á9` en `4v8`/`2v4` pasan de ~20–40% a **88.8–98.8% C1** al recibir su ventaja real de `+1` dado de TEC (`5v4` y `6v5`). Solo `Á1` sigue duro (`21–41%` C1) porque en `AZ20` tanto `AZ1` como `AZ2` tienen `DES=4` (`4v4` TEC).
- **Archivos:**
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/systems/sots/index.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/grupo/equipo.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/systems/sots/ttrpg_adapter.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/az/amenaza.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/test_carbon.js`
  - `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/test_nuevos_fixes.js`
  - `/Users/matiasbay/Documents/ProyectosLearn/TFG/BITACORA.md`
- **Veredicto:** Todas las suites canónicas en verde (`test_sots_system.js` 18/18, `test_carbon.js` **215/215**, `test_rt_carbon.js` 8/8 · 163/163 contratos, `test_az.js` 36/36, `test_spec_usuario.js` 55/55, `test_ttrpg_metricas.js` 40/40, `auditar_9.js` 9.68/10, `ml/test_pilotos_ml.js` 71/71 con **96.6%** ML vs **86.2%** Heur; 0 archivos congelados mutados).

---

## 2026-11-27 — Nueva economía universal de RC (`6→0`..`21→5`), Estratega por acciones (`AS +2 / AP +5`), estudio pareado 12.960 cadenas y evaluación de re-optimización ML

- **Hallazgo:**
  1. Se reemplaza la generación pasiva diferenciada (`floor(rcMax/6)` general vs `floor(rcMax/3)` en Especialista/Estratega) por una curva **pasiva universal** a partir de `6 RC máx`: `0` en `6–8`, `+1` cada `3 RC máx` (`9→1`, `12→2`, `15→3`, `18→4`, `21→5`), eliminando el suelo artificial de `1 RC/turno` en `inicioTurno()`.
  2. **Estratega/Especialista** deja de modificar la generación pasiva y pasa a generar RC exclusivamente con sus acciones (**Sintonizar**: `AS +2 RC`, `AP +5 RC`, antes `+1 / +3`).
  3. El estudio pareado previo de 12.960 cadenas había corrido antes del fix de `_cargarAnimaBuildsML()` y antes de `TEC = TEC_AZ`; además `ml/anima_builds.json` había sido optimizado bajo la regla antigua (`floor(rcMax/6)`, solo 5.6% en RC).
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/core/motor_runtime.js`:**
    - `ANIMA_STATS_CONFIG`: sustituidos `rcRegenDiv`/`rcRegenDivEspecialista` por `rcRegenBase: 6`, `rcRegenPaso: 3`, `rcRegenMax: 5`, `sintonizarAS: 2`, `sintonizarAP: 5`.
    - `statsAnimaCarbon()`: `rcRegen = clamp(Math.floor((rcMax - 6) / 3), 0, 5)`.
    - `inicioTurno()`: suelo pasivo en `0` (`Math.max(0, u.d.rcRegen || 0)`) y eliminado el bloque de RC pasivo extra de Especialista/Estratega (conservando el tope `regenRCMax` de Guardián y la rama legacy).
    - `sintonizarEspecialista()`: otorga `+2 RC` (AS) y `+5 RC` (AP).
    - Heurística de Sintonizar AS (también en `ml/piloto_runtime.js`): umbral elevado de `min(rcMax, 3)` a `min(rcMax, 5)` cuando hay habilidad activa de coste `≥3 RC` superior al RC actual.
  - **`simulador/nuevo_sim_carbon/test_carbon.js`:** actualizadas y ampliadas las aserciones de RC pasivo universal (`6→0, 9→1, 12→2, 15→3, 18→4, 21→5`), ausencia de bono pasivo en Especialista/Estratega (`arq=0`) y Sintonizar `AS +2 / AP +5` (`216/216` aserciones).
  - **`simulador/nuevo_sim_carbon/ml/anima_builds.json`:** re-optimizado (`node ml/optimizar_anima.js 64 ml 4 --workers=10`, 315.1s) bajo `TEC = TEC_AZ` + nueva economía RC. Nuevo reparto global (90 pts): **`PS 37 (41.1%) · RS 37 (41.1%) · AG 9 (10.0%) · RC 7 (7.8%)`** (antes `RS 46.7% · PS 37.8% · AG 10.0% · RC 5.6%`). Builds finales por clase (`PS/AG/RS/RC` en Á9 y secuencia Á1→Á9):
    - `futurista`: `2/0/6/1` (`rcMax 8→9`, pasivo `0→1`; `RS×6, PS, RC, PS`)
    - `guardian`: `0/1/6/2` (`rcMax 9→11`, pasivo `1→1` cap; `RS×6, RC, AG, RC`)
    - `aberrante`: `0/2/7/0` (`rcMax 9→9`, pasivo `1→1`; `AG, RS×3, AG, RS×4`)
    - `chaman`: `4/0/4/1` (`rcMax 11→12`, pasivo `1→2`; `RS×3, RC, PS×4, RS`)
    - `destructor`: `2/2/5/0` (`rcMax 6→6`, pasivo `0→0`; `RS×2, PS, RS, AG, RS, AG, PS, RS`)
    - `segador`: `5/0/4/0` (`rcMax 10→10`, pasivo `1→1`; `RS×3, PS×5, RS`)
    - `velocista`: `5/2/0/2` (`rcMax 7→9`, pasivo `0→1`; `PS×3, AG×2, PS×2, RC×2`)
    - `cazador`: `6/1/2/0` (`rcMax 7→7`, pasivo `0→0`; `RS×2, PS×4, AG, PS×2`)
    - `tormenta`: `6/0/2/1` (`rcMax 11→12`, pasivo `1→2`; `PS×2, RS, PS×3, RC, RS, PS`)
    - `cronomante`: `7/1/1/0` (`rcMax 12→12`, pasivo `2→2`; `PS×5, RS, PS, AG, PS`)
- **Experimentos cuantitativos (estudio pareado CRN, 10 clases × 6 formatos × Á{1,5,9} × N=24 = 4.320 triples / 12.960 cadenas, `animaInv="ml"` real + `TEC=TEC_AZ` + nuevos cambios RC):**
  1. **Pre-reoptimización (`anima_builds.json` previo + pesos actuales):**
     - Arquetipos: `Vanguardia 72.1%` (C1 86.6 / C2 57.7) · `Duelista 71.6%` (86.4 / 56.7) · `Estratega 68.9%` (84.8 / 52.9; `+RC arq/c 0.78` vs `1.13/1.12`). Diferencias pareadas: `Vang − Duel = +0.54 pp` (`p=0.0368`), `Vang − Estr = +3.25 pp` (`p<0.0001`), `Duel − Estr = +2.71 pp` (`p<0.0001`).
     - Formatos (C1/C2, Sc): `2v2 96.5/74.8 (85.6)` · `4v4 98.8/80.8 (89.8)` · `4v6 97.2/64.1 (80.6)` · `4v8 71.3/30.9 (51.1; Á1 31.8/1.1, Á5 96.7/55.8, Á9 85.6/35.8)` · `2v4 67.5/26.1 (46.8)` · `4v2 84.4/57.9 (71.2; Á9 54.3/5.1)`.
  2. **Post-reoptimización de `ml/anima_builds.json` (CONSERVADO; pesos actuales `578.4 KB`):**
     - Arquetipos: `Vanguardia 72.5%` (`+0.4 pp`) · `Duelista 72.1%` (`+0.5 pp`) · `Estratega 70.3%` (**`+1.4 pp`**; `+RC arq/c 0.83`).
     - Diferencias pareadas: `Vang − Duel = +0.42 ± 0.52 pp` (`p = 0.1143`, empate técnico), `Vang − Estr = +2.23 ± 0.68 pp` (`−1.02 pp` de brecha), `Duel − Estr = +1.82 ± 0.68 pp`.
     - Formatos clave: **`4v2 Á9` sube `54.3/5.1% → 63.7/6.8%` (Sc `29.7 → 35.3%`, `+9.4 pp C1 / +5.6 pp Sc`)** · `4v8 Á9` `85.6/35.8% → 88.3/33.9%` (`+2.7 pp C1`) · `4v8 Á5` `94.9/51.4%` · `2v2 Á9` `71.0 → 76.7%` (`+5.7 pp`) · `4v4 Á9` `76.5 → 81.5%` (`+5.0 pp`) · `4v6 Á9` `82.7 → 85.7%` (`+3.0 pp`).
     - Clases (Sc): `futurista 86.0%` (outlier `+11.1 pp` sobre #2), `guardian 74.9%`, `aberrante 71.9%`, `chaman 71.6%`, `destructor 71.0%`, `segador 70.4%`, `velocista 70.2%`, `cazador 68.3%`, `tormenta 66.0%`, `cronomante 65.9%` (9 de 10 clases en una banda compacta de `9.0 pp`).
  3. **Evaluación A/B de reentrenamiento rápido ML v3 (`train_pilotos.py --iters 160 --h1 96 --h2 96`, 10 clases en 2 olas, ~5 min total) — DESCARTADO frente a pesos actuales:**
     - En `Val(300)` de `train_pilotos.py` todas las clases superaron a Heurística (`58.8→64.3%` y `56.2→64.4%`), pero en evaluación independiente (cadenas 1–2 combates y `test_pilotos_ml.js`) los pesos reentrenados quedaron **por debajo** de los pesos actuales:
       - `estudio_pareado.js`: media global `70.10%` vs `71.63%` (**`−1.53 pp`**), `4v2 Á9` cayó `35.3% → 28.5%` (`−6.8 pp`), `4v2 Á5` `84.5% → 73.5%` (`−11.0 pp`), `chaman` `71.6% → 65.7%` (`−5.9 pp`), `velocista` `70.2% → 67.3%` (`−2.9 pp`), `cronomante` `65.9% → 63.1%` (`−2.8 pp`). Solo mejoró `4v8 Á9` (`61.1 → 64.1%`, C2 `+7.6 pp`) y `futurista`/`segador` (`+0.5/+0.3 pp`).
       - `test_pilotos_ml.js`: `95.1%` (`870.2 KB`) vs `96.2%` (`578.4 KB`) con pesos actuales.
     - **Diagnóstico de causa raíz:** (a) el warm-start de Behavior Cloning desde Heurística ancla clases con heurística floja (`chaman`, `cronomante`) a óptimos locales; (b) `train_pilotos.py` entrena en combate único (sin recompensa de conservación de PS para C2) y sin rotar los 3 arquetipos RC (`Estratega` queda sub-representado y sin acción explícita de Sintonizar AP/AS en `FIXED_ACTIONS`); (c) varios modelos convergieron a spam de ataque básico reteniendo RC (`%RC=max` subió `1.9% → 8.2%`, `segador 0.25 habs/c`, `cazador 0.32`, `velocista 0.33`). Se restauraron los pesos previos (`git checkout -- ml/pesos`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`
  - `simulador/nuevo_sim_carbon/test_carbon.js`
  - `BITACORA.md`
- **Veredicto:** Todas las suites en verde (`test_sots_system.js` 18/18, `test_carbon.js` 216/216, `test_rt_carbon.js` 8/8 · 163/163 contratos, `test_az.js` 36/36, `test_spec_usuario.js` 55/55, `test_ttrpg_metricas.js` 40/40, `test_nuevos_fixes.js` 146/146, `auditar_9.js` 9.68/10, `ml/test_pilotos_ml.js` 71/71 con **96.2% ML vs 85.8% Heur**; 0 archivos congelados mutados). Se conserva el nuevo `ml/anima_builds.json` (`+0.78 pp` global, `+9.4 pp C1` en `4v2 Á9`) y se mantienen los pesos `ml/pesos/*.json` existentes hasta adaptar `train_pilotos.py` a cadenas 2-combates, rotación de los 3 arquetipos y acción explícita de Sintonizar.

---

## 2026-11-27 (Parte 2) — Auditoría de habilidades sin usar, migración exclusiva a grupos mixtos de 3/4/5 PJs (sin 1v1 ni 2vX), re-optimización de builds (`N=80 × 10 formatos`) y estudio pareado de 36.000 cadenas

- **Hallazgo (auditoría exacta de las 107 habilidades activas/trigger/reac en 144 batallas mixtas por clase):**
  1. **21 habilidades con 0 usos en ML y Heurística** + **12 habilidades con 0 usos solo en ML**:
     - **Bugs reales corregidos:** `destructor.palmada_sonica` estaba bloqueada a fuego en `piloto_runtime.js` pese a ser ataque cónico de 50 daño; `_puedePagarAccion` (`c.ap === 2`) ignoraba `descuentoFlujoAP` y exigía `ag > gasto` (bloqueando `cronomante.reloj_de_bolsillo`); Sintonizar AS en Estratega exigía `rcDeCoste >= 3`, bloqueando a los Estrategas en Ánima 1 (donde solo tienen habilidades T1 de 1 RC → solo `+0.10 RC/c` en Á1).
     - **Bugs estructurales documentados en el motor/diseño:** `segador.empacadora` carece de wiring de ejecución en `motor_runtime.js`; las habilidades de **6 RC** (`ultimatum`, `calamidad`, `tiempo_en_una_botella`, `infierno_balistico`, `golpe_sobrecarga`, `matriz_de_ejecucion`, `equinoccio`) y ataques de bajo EV (`piezas_de_armadura`, `prototipos_de_robotica`, `armamento_pesado`) están **matemáticamente dominadas** por habilidades de `1–3 RC` o ataques normales: cuando se forzó al PPO a lanzarlas con shaping (`+0.020/skill`), `habs/c` subió `1.14 → 1.41`, pero el daño/ciclo cayó `-25% a -35%` y el winrate global bajó `-5.3 pp` (`77.4% → 72.1%`).
  2. **Migración de protocolos de evaluación y optimización:** eliminados `1v1`, `2v2` y `2v4` de todo el pipeline ML y sustituidos por **10 formatos exclusivamente mixtos de 3, 4 y 5 PJs** (`3v3, 3v6, 3v2, 4v4, 4v6, 4v8, 4v2, 5v5, 5v8, 5v3`), más bosses `3v1/4v1/5v1` y horda `5v10` en entrenamiento.
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/ml/piloto_runtime.js` y `core/motor_runtime.js`:** desbloqueada `palmada_sonica` en turno; corregido `c.ap === 2` con `descuentoFlujoAP` y `ag >= gasto`; umbral de Sintonizar AS bajado a `rcDeCoste >= 1` (Estratega Á1 pasa de `+0.10` a `+0.43 RC/c`, igualando gasto y habilidades a Vanguardia/Duelista).
  - **`simulador/nuevo_sim_carbon/ml/optimizar_anima.js`, `ml/estudio_pareado.js`, `ml/test_pilotos_ml.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`:** migrados íntegramente a grupos mixtos de 3, 4 y 5 PJs (cero `1v1`, cero `2vX`), mayor volumen de batallas (`optimizar_anima` `N=80 × 10 = 800` cadenas/cand; `estudio_pareado` `N=40` = `36.000` cadenas; `test_pilotos_ml` `N=80` = `12.800` batallas), rotación de los 3 arquetipos RC y recompensa terminal con preservación de PS (`+0.40·psA`) en `rl_worker.js`.
  - **`simulador/nuevo_sim_carbon/ml/anima_builds.json`:** re-optimizado para los 10 formatos mixtos 3/4/5 PJs (`N=80`, `708.9s`). Nuevo reparto global (90 pts): **`PS 42 (46.7%) · RS 25 (27.8%) · AG 13 (14.4%) · RC 10 (11.1%)`** (RC se duplica respecto al 5.6% original; 6 clases alcanzan saltos exactos de RC pasivo `+3`: `destructor +3→9`, `segador +2→12`, `velocista +2→9`, `futurista +1→9`, `chaman +1→12`, `tormenta +1→12`).
- **Resultados medidos (estudio pareado CRN 3/4/5 PJs, `N=40`, 12.000 triples = 36.000 cadenas = hasta 72.000 combates):**
  - **Mejora global de las nuevas builds 3/4/5 PJs (10/10 formatos y 10/10 clases al alza):**
    - Arquetipos: `Vanguardia 77.4%` (`+0.9 pp`, `C1 90.6 / C2 64.1`, `RC gast/c 2.23`) · `Duelista 77.1%` (`+0.8 pp`, `90.5 / 63.8`, `2.33`) · `Estratega 75.6%` (`+0.9 pp`, `89.6 / 61.6`, `2.19`). `Vang − Duel = +0.23 ± 0.29 pp` (`p=0.1089`, empate técnico); `Vang − Estr = +1.76 ± 0.38 pp`.
    - Por tamaño de grupo: **3 PJs `71.1%` (`+0.8 pp`)** · **4 PJs `75.3%` (`+0.8 pp`)** · **5 PJs `84.1%` (`+1.0 pp`)**.
    - Por formato (`Sc` / `C1` / `C2`): `3v3 88.1% (98.3/77.9)` · `3v6 49.6% (70.8/28.3)` · `3v2 75.5% (87.6/63.3)` · `4v4 91.3% (99.6/83.1)` · `4v6 82.9% (97.0/68.9)` · `4v8 52.7% (73.4/32.1)` · `4v2 74.4% (88.4/60.3; Á9 67.5/9.7)` · `5v5 93.5% (99.6/87.4)` · `5v8 76.9% (94.3/59.5)` · `5v3 82.0% (93.0/71.0)`.
    - Ranking de clases (3.600 cadenas/clase): `futurista 85.5%` (outlier), `guardian 79.6%` (`+1.9 pp`), `segador 76.5%`, `destructor 76.2%` (`+1.0 pp`, RC gastado `+41%`: `1.83→2.59/c`), `aberrante 76.2%`, `chaman 76.0%` (`+1.6 pp`), `velocista 75.4%`, `cazador 74.5%`, `cronomante 74.1%`, `tormenta 73.0%` (9/10 clases en banda de `6.6 pp`).
  - **Evaluación A/B de entrenamiento PPO en 3/4/5 PJs (`--iters 180 --batch 256`):**
    - Con shaping `+0.020/skill` + BC warm-start: reward-hacking de habilidades baratas (`habs/c 1.41`, daño `-25%/-35%`, `Sc 72.1%` vs `77.4%`).
    - Pure-PPO sin shaping ni BC (`--bc-epochs 0`, 5 clases): mejoró `C1` puro (`Vang C1 90.6→91.1%`, `4v2 Á9 C1 67.5→73.3% (+5.8 pp)`, `3v2 Á9 C1 +3.9 pp`, `4v8 Á9 C1 +2.7 pp`), pero perdió `-2.6 pp` en `C1+2` por estilo defensivo lento (`daño/c -30%`). Se conservan los pesos `ml/pesos/*.json` previos (`578.4 KB`, `98.8%` vs `93.6%` Heur en 12.800 batallas mixtas 3/4/5 PJs) hasta incorporar episodios encadenados de 2 combates en `rl_worker.js`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`
  - `simulador/nuevo_sim_carbon/ml/optimizar_anima.js`
  - `simulador/nuevo_sim_carbon/ml/estudio_pareado.js`
  - `simulador/nuevo_sim_carbon/ml/test_pilotos_ml.js`
  - `simulador/nuevo_sim_carbon/ml/rl_worker.js`
  - `simulador/nuevo_sim_carbon/ml/train_pilotos.py`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system.js` 18/18, `test_carbon.js` 216/216, `test_rt_carbon.js` 8/8 · 163/163 contratos, `test_az.js` 36/36, `test_spec_usuario.js` 55/55, `test_ttrpg_metricas.js` 40/40, `test_nuevos_fixes.js` 146/146, `ml/test_pilotos_ml.js` **111/111** con **98.8% ML vs 93.6% Heur** en 12.800 batallas mixtas 3/4/5 PJs; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 3) — Fix de denominador por turno vivo en `estudio_pareado.js`, entrenamiento PPO v4 en cadenas reales de 2 combates (`320 iters × batch 256`) y re-optimización final de `ml/anima_builds.json`

- **Hallazgo:**
  1. **Bug de dilución en `ml/estudio_pareado.js`:** `perCycle()` dividía `rcGastado`, `rcGanadoArquetipo`, `habilidadesUsadas` y `danoInfligido` por los ciclos totales de la batalla del equipo (`arm.n`, incluyendo ciclos tras morir el PJ) en vez de por los **turnos vivos reales del PJ** (`arm.tt`). Al medir por turno vivo en Ánima 9, las 10 clases gastan en realidad **entre el 81% y el 99% de todo el RC disponible** (`3.78 RC/turno vivo` de media; Tormenta `5.87`, Destructor `4.24`, Cronomante `4.24`, Futurista `4.19`, Segador `4.13`).
  2. **Desalineación entrenamiento ↔ evaluación resuelta:** los entrenamientos previos en combate único aprendían defensa lenta en C1 que perdía C2. Al entrenar PPO directamente sobre **cadenas reales de 2 combates (`ep.chain = true`, solo PS persiste, `dones[split-1] = 0` para propagar GAE de C2 hacia C1)** con **320 iteraciones × batch 256** (~81.920 cadenas ≈ 150.000 combates por clase; ~1,5M combates totales) y guard automático de no-regresión contra `ml/pesos/*.json`, **9/10 clases superaron estrictamente a los pesos previos** y `velocista` empató exacto (`[KEPT PREV]`).
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/ml/estudio_pareado.js`:** `perCycle()` usa ahora `arm.tt > 0 ? arm.tt : arm.n` (turnos vivos reales del PJ objetivo).
  - **`simulador/nuevo_sim_carbon/ml/rl_worker.js` y `ml/train_pilotos.py`:** soporte nativo de cadenas de 2 combates (`ep.chain`), reward de cadena con frontera C1→C2 no terminal en GAE (`dones[split-1]=0`, `rews[split-1]` sin salto espurio al reiniciar enemigos), evaluación automática del modelo previo en disco (`prev_wr`) y guard de no-regresión (`--force-overwrite` off por defecto). Curriculum `group_345_mixed_chain_v4`.
  - **`simulador/nuevo_sim_carbon/ml/pesos/*.json` (`830.7 KB`, 9 clases actualizadas a `56-dim, 96×96` + `velocista` mantenido por empate exacto):**
    - `Val(406)` en cadenas 3/4/5 PJs (`Heur | PrevML → NewML`):
      - `segador`: `57.8% | 55.2% → 62.6% (+7.4 pp vs Prev)`
      - `guardian`: `52.8% | 59.2% → 65.0% (+5.8 pp vs Prev, +12.2 pp vs Heur)`
      - `futurista`: `62.9% | 72.5% → 77.6% (+5.1 pp vs Prev, +14.7 pp vs Heur)`
      - `chaman`: `46.9% | 53.9% → 58.7% (+4.8 pp vs Prev, +11.8 pp vs Heur)`
      - `aberrante`: `52.1% | 52.5% → 56.0% (+3.5 pp vs Prev)`
      - `cronomante`: `49.5% | 53.9% → 56.7% (+2.8 pp vs Prev, +7.1 pp vs Heur)`
      - `cazador`: `52.5% | 52.0% → 53.4% (+1.4 pp vs Prev)`
      - `destructor`: `54.4% | 54.1% → 54.4% (+0.3 pp vs Prev)`
      - `tormenta`: `48.5% | 48.0% → 48.2% (+0.2 pp vs Prev)`
      - `velocista`: `50.1% | 55.5% → 55.5% [KEPT PREV]`
  - **`simulador/nuevo_sim_carbon/ml/anima_builds.json`:** re-optimizado tras el reentrenamiento de pilotos (`node ml/optimizar_anima.js 80 ml 4 --workers=10`, 727.0s, 800 cadenas/candidato en 10 formatos 3/4/5 PJs). Nuevo reparto global (90 pts): **`PS 39 (43.3%) · RS 34 (37.8%) · RC 9 (10.0%) · AG 8 (8.9%)`**:
    - `futurista`: `4/0/4/1` (`RS×3, PS, RC, PS×3, RS`) · `guardian`: `0/0/9/0` (`RS×9`) · `segador`: `5/0/2/2` (`RS×2, PS×4, RC×2, PS`) · `aberrante`: `0/3/6/0` (`RS×5, AG, RS, AG×2`) · `destructor`: `2/0/4/3` (`PS×2, RC×3, RS×4`) · `chaman`: `4/0/4/1` (`RS×2, PS, RS, RC, PS, RS, PS×2`) · `velocista`: `6/3/0/0` (`PS×4, AG, PS, AG, PS, AG`) · `cronomante`: `8/0/0/1` (`PS×7, RC, PS`) · `tormenta`: `5/2/1/1` (`PS×2, RC, RS, PS, AG×2, PS×2`) · `cazador`: `5/0/4/0` (`PS×4, RS×4, PS`).
- **Resultados finales (estudio pareado CRN 36.000 cadenas mixtas 3/4/5 PJs, `N=40`, métricas por turno vivo):**
  - **Arquetipos RC (antes → ahora):** `Vanguardia 77.4% → 80.4% (+3.0 pp; C1 92.3%, C1+2 68.6%)` · `Duelista 77.1% → 79.7% (+2.6 pp; C1 92.0%, C1+2 67.3%)` · `Estratega 75.6% → 78.2% (+2.6 pp; C1 91.0%, C1+2 65.5%)`. `Vang − Duel = +0.75 pp`, `Vang − Estr = +2.21 pp`. Reacciones globales suben `0.19 → 0.27/turno vivo` (`+42%`; Tormenta `0.00 → 0.74`).
  - **Formatos clave en Ánima 9 (antes → ahora):** **`4v2 Á9` `38.6% → 57.4%` (`+18.8 pp`, C1 `67.5→87.7%`, C2 `9.7→27.1%`)** · **`4v8 Á9` `62.7% → 72.0%` (`+9.3 pp`, C2 `38.9→53.1%`)** · **`4v8 Á5` `77.3% → 81.9%` (`+4.6 pp`, C2 `56.7→67.7%`)** · **`5v3 Á9` `47.5% → 58.5%` (`+11.0 pp`)** · **`3v2 Á9` `37.3% → 47.7%` (`+10.4 pp`)** · **`3v6 Á9` `58.3% → 65.4%` (`+7.1 pp`)**.
  - **Ranking final de clases (3.600 cadenas/clase, todas al alza `+1.4` a `+4.1 pp`):** `futurista 88.6%`, `guardian 82.8%`, `segador 80.5%`, `aberrante 80.3%`, `destructor 78.5%` (`VivoC1 71.8→84.4%`), `chaman 78.3%`, `velocista 76.9%`, `cronomante 76.4%`, `tormenta 76.0%`, `cazador 75.9%` (9/10 clases en banda compacta de `6.9 pp`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/ml/estudio_pareado.js`
  - `simulador/nuevo_sim_carbon/ml/rl_worker.js`
  - `simulador/nuevo_sim_carbon/ml/train_pilotos.py`
  - `simulador/nuevo_sim_carbon/ml/pesos/*.json` y `_resumen_entrenamiento.json`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 55/55, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` 146/146, `ml/test_pilotos_ml` **111/111** con **98.9% ML vs 93.5% Heur (+5.4 pp)** en 12.800 batallas mixtas 3/4/5 PJs; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 4) — Corrección de los 7 bugs del Futurista (`Classes 0.14.md`), 14 tests de regresión y reentrenamiento del piloto ML de Futurista

- **Hallazgo (auditoría forense 1-a-1 de Futurista frente a `design/Classes 0.14.md` L662–772 + traza en vivo `4v8 Á9`):**
  1. **`infraestructura_de_red` (Marca Orbital):** detonaba de forma **instantánea** en el mismo turno (6 objetivos × 170 = 1.020 daño en turno 1) en vez de aplicarse el retardo canónico de 1 turno (*"al principio del siguiente turno del Futurista"*).
  2. **`termodinamica_aplicada` (Potenciación Armamentística):** el `imbuir` (`basExtra:20, agrExtra:30`) se aplicaba a **habilidades de área** (`infraestructura_de_red` subía de `170 → 220`) en vez de restringirse exclusivamente a **ataques con arma**.
  3. **Ranuras de piezas persistentes (`defensas_adaptativas`, `polimeros_aeroespaciales`, `prototipos_de_robotica`):** `inicioTurno` reseteaba `piezasUsadas = 0` sin contabilizar piezas activas persistentes ni consumir ranura al activar la inmunidad de `Defensas Adaptativas`, permitiendo mantener todas activas + 3 ataques de pieza a la vez.
  4. **`prototipos_de_robotica` (Torreta de Hombro):** disparaba con `accion: "as"` (`−2` dados) en vez de `accion: "ap"` (acción principal).
  5. **`armamento_pesado` (Andanada):** usaba módulo `pi % rivalesAP.length`, golpeando al mismo enemigo 2–3 veces cuando había `< 3` rivales vivos (violando *"no pueden atacar a la misma casilla"*).
  6. **`deus_ex_machina`:** no se limpiaba al caer incapacitado y el piloto ML podía hacer toggle-spam estando sano.
  7. **`matriz_de_ejecucion`:** al destruir una pieza sobrecargada no decrementaba `piezasUsadas` (*"dejando la ranura libre"*).
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/core/motor_runtime.js` y `ml/piloto_runtime.js`:** implementados los 7 fixes sin tocar ningún archivo congelado ni añadir ramas por `clase.id`.
  - **`simulador/nuevo_sim_carbon/test_nuevos_fixes.js`:** añadida sección `23. Fixes de bugs del Futurista (Classes 0.14)` con **14 aserciones de regresión** (`160/160 ok`).
  - **`simulador/nuevo_sim_carbon/ml/pesos/futurista.json`:** reentrenado (`--clases futurista --iters 320 --batch 256`, cadenas C1+C2): bajo las reglas corregidas `Val(406)` pasó de `Heur 58.9% | Prev 62.8% → New 71.3% (+12.4 pp vs Heur, +8.5 pp vs Prev)`. Build de Ánima re-verificada (`N=80`): `4/0/4/1` (`RS×3, PS, RC, PS×3, RS`) se mantuvo óptima sin cambios.
- **Impacto medido (estudio pareado CRN 36.000 cadenas mixtas 3/4/5 PJs, `N=40`, métricas por turno vivo):**
  - **Futurista (antes de fixes → tras fixes con piloto previo → tras fixes + piloto reentrenado):**
    - Daño / turno vivo: **`257.9` → `147.3` → `160.9` (−38%)**
    - Puntuación media (`Sc`, 3.600 cadenas): **`88.6%` → `84.4%` → `86.0%` (−2.6 pp)**
    - Rendimiento en **Ánima 9**: **`85.0%` → `75.6%` → `79.7%` (−5.3 pp; empatado con Guardián `79.2%`)**
    - En `test_carbon.js` (`simular9Clases` heurístico): Futurista bajó de `82.3% → 76.0%` (−6.3 pp).
  - **Ranking final de clases (`36.000 cadenas`):** `futurista 86.0%`, `guardian 82.3%`, `segador 80.0%`, `aberrante 80.0%`, `destructor 77.8%`, `chaman 77.3%`, `velocista 76.2%`, `cronomante 75.6%`, `cazador 75.1%`, `tormenta 75.0%` (**las 10 clases dentro de 11.0 pp; brecha #1 vs #2 reducida a `+3.7 pp`**).
  - **Arquetipos RC:** `Vanguardia 79.5%` · `Duelista 78.8%` · `Estratega 77.3%`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js`
  - `simulador/nuevo_sim_carbon/ml/pesos/futurista.json` y `_resumen_entrenamiento.json`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 55/55, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **160/160**, `ml/test_pilotos_ml` **111/111** con **98.8% ML vs 92.9% Heur (+6.0 pp)** en 12.800 batallas mixtas 3/4/5 PJs; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 5) — Sistema canónico de `piezasEquipadas` + coste de `1 RC` por cambio de pieza en Futurista (`Classes 0.14.md` L694/699/749)

- **Hallazgo:** El simulador solo contaba piezas usadas en el turno (`piezasUsadas < slotsPiezaDe`) sin rastrear qué piezas concretas estaban equipadas (`piezasEquipadas`), sin cobrar `1 RC` por cambiar de pieza ni desactivar efectos persistentes al desequiparlas.
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/core/motor_runtime.js`:**
    - Estado real `piezasEquipadas[]`, `cambiosPiezaTurno`, `cambiosEnOperacionRestantes` en `crearEstado`.
    - Helpers data-driven (0 ramas `clase.id`): `tieneCambioGratisPieza` (`adaptacion_refinada`), `piezasPorCambioDe` (`adaptacion_absoluta`: 3 piezas/cambio), `costeCambioPiezaDe`, `puedeUsarPieza`, `consumirPieza`, `_desequiparEfectoPieza` y `_sincronizarPiezasPersistentes`.
    - Reglas exactas: **Á0** (1 ranura; 1.ª pieza gratis, cambiar cuesta **`1 RC`**), **Á1–3** (*Adaptación Refinada*: 2 ranuras, 1.er cambio del turno gratis, 2.º+ cuesta `1 RC`), **Á4–9** (*Adaptación Absoluta*: 3 ranuras, hasta 3 sustituciones en el 1.er cambio del turno, 4.ª+ cuesta `1 RC`), **cambio en reacción fuera de turno** (`Sistema Anti-Proyectil` si no estaba equipada) cuesta **`1 RC`** extra (`2 RC` total). Al expulsar una pieza persistente (`polimeros_aeroespaciales`, `prototipos_de_robotica`, `defensas_adaptativas`) pierde su efecto inmediatamente; `Matriz de Ejecución` saca la pieza destruida y libera su ranura; desactivar `Deus Ex Machina` recorta el exceso de ranuras.
  - **`simulador/nuevo_sim_carbon/test_nuevos_fixes.js`:** añadida sección `24. Futurista: piezasEquipadas y coste 1 RC por cambio` con **29 nuevas aserciones** (`189/189 ok`).
  - **`simulador/nuevo_sim_carbon/ml/pesos/futurista.json`:** reentrenado (`--iters 240 --batch 256`): `Val(406)` Heurística bajó a **`52.0%`** (en línea con el resto de clases), ML pasó de `Prev 69.8% → New 71.6% (+19.6 pp sobre Heur)`.
- **Impacto medido (estudio pareado CRN 36.000 cadenas mixtas 3/4/5 PJs, `N=40`, métricas por turno vivo):**
  - Futurista (antes del sistema de cambio → con `piezasEquipadas` + piloto previo → con piloto reentrenado):
    - `Sc`: `86.0% → 84.6% → 86.6%` (`VivoC1` bajó `88.4% → 84.7%`, por debajo de Aberrante `87.6%` y Guardián `86.7%`; `RC gastado/turno` subió `2.06 → 2.25`).
    - Arquetipos globales: `Vanguardia 79.6%` · `Duelista 78.8%` · `Estratega 77.3%`.
    - `Heurística` en `ml/test_pilotos_ml.js` (12.800 batallas): `91.7% → ML 98.9% (+7.2 pp)` (`111/111 ok`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js`
  - `simulador/nuevo_sim_carbon/ml/pesos/futurista.json` y `_resumen_entrenamiento.json`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 55/55, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **189/189**, `ml/test_pilotos_ml` **111/111**; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 6) — Fixes de 4 bugs de combate (Desvío por diferencia, Iniciativa única, Vía Crucis propia, Pausa → Atrapado) y mejora de logs de combate

- **Hallazgo (revisión línea a línea de log 3v3):**
  1. **Desvío y Rebate** drenaban `20 AG × éxitos totales` en vez de `20 AG × éxitos de diferencia` (`3 vs 2` quitaba `60 AG` en lugar de `20 AG`; empates `2 vs 2` quitaban `40 AG` en lugar de `0 AG`).
  2. **Iniciativa** se estaba re-tirando aleatoriamente en cada ciclo (`batallaGrupo.js` y `duelo()`), en vez de tirarse una sola vez al inicio del combate y modificarse únicamente por habilidades (`En Punto`, `Ajuste de Agujas`, `Aureola`, etc.).
  3. **`Vía Crucis` (Guardián)** colaba `1 Debilidad` al enemigo vía `eeDeclarada` antes de aplicar las 6 cargas propias (`Classes 0.14.md:247`: solo sobre el propio Guardián).
  4. **`Pausa` (Cronomante)** aplicaba `2 Parálisis` extra en vez de **Atrapado** con cifra `clamp(6 − iniciativa, 1, 20)` (`Classes 0.14.md:638`).
  5. **Logs poco claros:** `gastarRC` imprimía `(6 RC)` (confundible con coste en vez de RC restante), y faltaban encabezados de ataque, contexto de defensa parcial, de `Bucle de Época` y resumen de daño neto.
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/core/motor_runtime.js`:**
    - Desvío/Rebate: `diffEx = Math.max(0, tiroDef.exitos - exitosAtk)`, `dren = diffEx * reglas.desvioAGPorHito`.
    - `iniciativa()` / `duelo()`: tirada única al inicio (`iniciativaRoll`, `iniciativaSeises`, `iniciativaMoneda`, `iniciativaActual`), reordenando en ciclos siguientes solo si cambia `contadorIniciativa` / `bonoIniciativa`.
    - `usarUtilidadHabilidad`: excluido `h.id === "via_crucis"` de aplicar `eeDeclarada` al enemigo.
    - `ejecutarTrigger` / `inicioTurno`: `h.id === "pausa"` aplica Atrapado (`inmovilizado = true`, `atrapadoCifra = clamp(6 − inicFoe, 1, 20)`, `atrapadoTurnos = 1`) con decaimiento en `inicioTurno`.
    - Logs mejorados en `gastarRC` (`queda X/Y RC`), cabecera de ataque, `Bucle de Época`, defensas parciales y resumen de impacto neto.
  - **`simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`:** tirada de iniciativa única en ciclo 1 y nuevo helper `reordenarIniciativaDetalle` (sin re-tirar dados en ciclos `>1`, respetando cambios dinámicos por `contadorIniciativa`).
  - **`simulador/nuevo_sim_carbon/test_spec_usuario.js`, `test_nuevos_fixes.js`, `test_carbon.js`:** actualizados tests de Desvío (`56/56`) e Iniciativa, y añadida sección `25` en `test_nuevos_fixes.js` (`197/197 ok`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`
  - `simulador/nuevo_sim_carbon/test_spec_usuario.js`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js`
  - `simulador/nuevo_sim_carbon/test_carbon.js`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` **56/56**, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **197/197**, `ml/test_pilotos_ml` **111/111**; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 7) — Auditoría automática de 60 batallas aleatorias: 5 fixes mecánicos (`Moribundo`, `Choque de FUE`, `Alas Doradas`, `Prórroga 1×`, no `Desvío` en AoE) y 6 fixes de claridad de logs

- **Hallazgo (escáner de anomalías sobre 60 batallas aleatorias mixtas 3/4/5 PJs × 10 clases × Á1/Á5/Á9, contrastado con el diseñador):**
  1. **No `Desvío` contra AoE:** el desvío está prohibido contra áreas (sí permitido el resto de defensas, y sí permitido desviar ataques de `0 éxitos` drenando AG).
  2. **`Choque de FUE` (186×):** saltaba en empates de `Esquivar` y en ataques a distancia/área; debe aplicarse únicamente en empates tras comparar 6s en **Bloqueo / Desvío / Rebate en CAC** (nunca en Esquivar ni a distancia; el ataque se anula siempre).
  3. **`Alas Doradas` (33×):** disparaba el aviso `Reacción Alas Doradas` cuando el Guardián tenía `0 AG` y no podía reaccionar.
  4. **`Prórroga`:** no impedía re-prorrogar un efecto de estado ya prorrogado (*`Classes 0.14.md:608`*).
  5. **`Moribundo` (`PS ≤ 0`, 189×):** los combatientes moribundos seguían actuando y defendiendo normalmente en lugar de quedar incapacitados (solo pueden estabilizar / moverse 1 casilla) y levantarse a **1 recuperación de AG** al volver a `PS ≥ 0`.
  6. **Fallos cosméticos de log:** `1.837×` ataques `AS` enemigos etiquetados como `(AP, ...)`, `621×` `Aturdimiento 0`, `44×` `Aturdimiento 1, aturdimiento 1`, `458×` `Impacto: 0 neto`, `4×` `Fisura: +0 arcano`, `+N RC` cuando ya estaba al tope y `Choque de FUE` impreso antes de la defensa.
- **Cambio:**
  - **`simulador/nuevo_sim_carbon/core/motor_runtime.js`:** aplicados los 5 fixes mecánicos (`opcionesDefensa`/`antiProyectilMEN` bloquean `desviar` en AoE; `evaluarDefensa` restringe `choqueFUE` a `!esRango && !opts.area && modo !== "esquivar"` e imprime su log tras `ataque anulado`; `alas_doradas` exige poder reaccionar; `eeProrrogados[id]` limita `Prórroga` a 1× por EE; `moribundo` bloquea acciones en `turnoHabilidades`/`turnoIA` y reacciones en `resolverAtaque`, levantándose a `u.d.recup` AG en `inicioTurno` y `curarPS`) y los 6 fixes de logs.
  - **`simulador/nuevo_sim_carbon/test_nuevos_fixes.js`:** añadida sección `26` con **18 nuevas aserciones** (`215/215 ok`).
- **Verificación (re-escaneo de 60 batallas + estudio pareado 36.000 cadenas mixtas 3/4/5 PJs):**
  - Escáner de 60 batallas: **0** errores en `AS/AP`, `Aturdimiento 0`, `Aturdimiento duplicado`, `Impacto 0 neto`, `Choque en Esquivar`, `Alas sin AG` y `Fisura +0`.
  - Estudio pareado 36.000 cadenas (`N=40`, métricas por turno vivo, tras activar `Moribundo` incapacitado):
    - Arquetipos: `Vanguardia 78.5%` (C1 `90.5%` / C2 `66.6%`) · `Duelista 77.5%` (`90.0%` / `65.1%`) · `Estratega 75.7%` (`88.7%` / `62.7%`).
    - Clases: `futurista 86.9%`, `guardian 81.4%`, `aberrante 78.5%`, `destructor 77.5%`, `segador 77.4%`, `chaman 75.6%`, `tormenta 74.3%`, `velocista 74.0%`, `cronomante 73.7%`, `cazador 73.2%`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 56/56, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **215/215**, `ml/test_pilotos_ml` **111/111**; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 8) — Repaso completo Corebook 0.14 + 9 clases: 5 fixes de combate base y fixes de habilidades en las 9 clases (65 nuevos tests)

- **Hallazgo (auditoría sistemática contra `Core book SOTS (0.14).md` y `Classes 0.14.md`):**
  1. **Combate base:**
     - **Parálisis (`L9167`):** solo reducía movimiento a la mitad en vez de inmovilizar (`0`) y derribar al activarse.
     - **Aturdimiento (`L9171`):** prohibía reacciones por completo (versión antigua `L832`) en vez de **duplicar el coste en AG** de AA y Reacciones (`40 AG` defensa, `40/120 AG` AA, `80 AG` contraataque).
     - **Marca (`L9168`):** mantenía además una penalización legacy (`+1` umbral) sobre el atacante marcado.
     - **Ataque Cargado (`L760/940`):** `accionCargaCarbon` no cobraba `20 AG` (o `AS`).
     - **Rabia (`L9175`):** solo bloqueaba poderes legacy; debía bloquear únicamente habilidades activas (sin tocar pasivas) y forzar ataque con arma al enemigo vivo con **más PS**.
  2. **Habilidades de las 9 clases:** múltiples riders, costes efectivos y efectos faltantes o desviados respecto a `Classes 0.14.md` (`Forma Tormenta`, `Golpe Sobrecarga`, `Ataque Penetrante`, `Infierno Balístico`, `Impacto Decisivo`, `Golpe Brutal`, `Esquirla Luminosa`, `Golpe del Juicio`, `Reloj de Bolsillo`, `Equinoccio`, `Aullido Profano`, `Mutilación del Alma`, `Empacadora`, `Cosecha en Movimiento`, `Tsunami`, `Garras Extensibles`, `aberrante_ii_7`, `Tag`, `Cierre`, `Celeridad Imposible`).
- **Cambio (sin mutar ningún archivo congelado ni añadir ramas por `clase.id`):**
  - **`simulador/nuevo_sim_carbon/core/motor_runtime.js` y `ml/piloto_runtime.js`:**
    - **5 fixes de combate base (Carbono):** Parálisis inmoviliza (`mov = 0`) + derriba (salvo `inmuneDerribo`) y limpia `inmovilizado` al expirar; Aturdimiento duplica costes AG de defensas, contraataques, oportunidades y AA (`multCosteAturdCarbon`); Marca solo rebaja umbrales del defensor marcado (`!reglas.marcaEnDefensor` para legacy); Carga cobra `20 AG` o `AS`; Rabia bloquea activas (conservando pasivas) y dirige ataques al enemigo vivo con mayor PS (`objetivoRabiaCarbon`).
    - **Fixes de habilidades en las 9 clases:**
      - **Tormenta:** `Forma Tormenta` dispara Invocación de Rayo `60/30/20` gratis a enemigos con `≥3` Aturdimiento; `Golpe Sobrecarga` acumula `cargasSobrecarga` por daño eléctrico (`+20 Agr / +1 Aturd` por carga).
      - **Cazador:** `Ataque Penetrante` no aplica Marca gratis; `Infierno Balístico` aplica Marca `+3`; `Impacto Decisivo` suma `+20 Crit` por carga de Marca.
      - **Destructor:** `Golpe Brutal` aplica Herida 3 solo potenciado a `5 RC`, daño verdadero vs Expuesto a `4 RC` y ejecución `<200 PS` a `6 RC`.
      - **Guardián:** `Esquirla Luminosa` `+20 Bas` vs Debilidad; `Golpe del Juicio` `+20` daño vs iniciativa inferior.
      - **Cronomante:** `Reloj de Bolsillo` lanzable por `1 AP` (1 reloj) o `2 AP` (2 relojes) sin mutar `h.coste`; `Equinoccio` exige `AP+AS`, limpia Parálisis del objetivo y no la reaplica.
      - **Chamán:** `Aullido Profano` `+40 Bas` sin Fractura si el rival ya tiene Fractura y hay aliados; `Mutilación del Alma` `+2` Fractura con Familiar activo.
      - **Segador:** `Empacadora` conectada (`balasHeno`, conversión `2→1 / 3→2 / 4→3` almas con 1 bala de arancel en `Aqueronte`/`Día del Juicio`); `Cosecha en Movimiento` hereda perfil/tipo del arma y área circular con varios enemigos.
      - **Aberrante:** `Tsunami` sin escudo inventado, cura `60 PS` cada 6 cargas de EE (`60–180 PS`) y otorga `tsunamiDesarmado (+10 Bas / +30 Agr)`; `Garras Extensibles` usa daño químico con Tentáculos; `aberrante_ii_7` elimina Parálisis inventada y da `+1 bonoEEPot`.
      - **Velocista:** `Tag` objetivo único (`area: false`); `Cierre` escala Vulnerabilidad `2→4` en 6.º/8.º golpe; `Celeridad Imposible` anula daño básico en Esquiva parcial.
  - **`simulador/nuevo_sim_carbon/test_nuevos_fixes.js` y `test_carbon.js`:** añadidas secciones `27` (31 aserciones de combate Corebook 0.14) y `28` (34 aserciones de habilidades de las 9 clases) → **`280/280 ok`**.
- **Resultados verificados (36.000 cadenas mixtas 3/4/5 PJs + 12.800 batallas ML + escáner 60 batallas):**
  - Escáner 60 batallas: **0 anomalías reales** (y 0 dobles Prórrogas).
  - Estudio pareado (`N=40`, 36.000 cadenas): `Vanguardia 78.6%` · `Duelista 77.7%` · `Estratega 75.8%`. Clases: `futurista 86.9%`, `guardian 81.5%`, `aberrante 78.5%`, `segador 77.8%`, `destructor 77.6%`, `chaman 76.3%`, `velocista 74.3%`, `tormenta 74.3%`, `cronomante 73.8%`, `cazador 72.8%`.
  - Benchmark `ml/test_pilotos_ml.js` (12.800 batallas mixtas 3/4/5 PJs): **Heurística `87.5%` → Piloto ML `98.5%` (`+11.0 pp`)**, `111/111 ok`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js`
  - `simulador/nuevo_sim_carbon/test_carbon.js`
  - `BITACORA.md`
- **Veredicto:** Todas las suites 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 56/56, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **280/280**, `ml/test_pilotos_ml` **111/111**; 0 archivos congelados mutados).

---

## 2026-11-27 (Parte 9) — Suite extensiva de estrés e invariantes (`test_extensivo_014.js`) y campaña masiva de >220.000 combates (`N=100` pareado + Bosses 3v1/4v1/5v1 + Horda 5v10 + Censo 0.14 + Benchmark `N=160`)

- **Cambio:**
  - **`simulador/nuevo_sim_carbon/test_extensivo_014.js`:** nueva suite de estrés e interacciones cruzadas (`73 ok · 0 fallos` en `5.3s`):
    - 300 batallas mixtas 3/4/5 PJs (`13.870` turnos, `2.139` ciclos): `0` NaN/Infinity/undefined, `0` fuera de rango AG/RC, `0` AS etiquetadas como AP, `0` Desvío en AoE, `0` Choque en Esquivar/rango, `0` Alas sin AG, `0` dobles Prórrogas, `0` acciones iniciadas en Moribundo, `0` cambios espontáneos de iniciativa, `0` excesos de `piezasEquipadas` y `0` drenajes de Desvío/Rebate fuera de `20×(def−atk)`.
    - 90 configuraciones de Boss (`3v1/4v1/5v1 × Á1/Á5/Á9 × 10 clases`, 180 ejecuciones ML + Heurística), 40 parejas de determinismo bit-a-bit y pruebas de integración cruzada (`Parálisis+Aturdimiento`, `Moribundo+Transfusión`, `Rabia+Pasivas`, `Futurista piezas+Marca Orbital+Termodinámica+Deus`, `Cronomante En Punto+Ajuste+Pausa+Equinoccio`, `Tormenta`, `Segador Empacadora`, `Velocista`).
- **Resultados masivos (>220.000 combates tras todos los fixes de Corebook 0.14 y las 10 clases):**
  1. **Estudio pareado masivo `N=100` (30.000 triples = 90.000 cadenas = hasta 180.000 combates, `109.4s`, `IC95 ± 0.37 pp`):**
     - Arquetipos RC: `Vanguardia 78.5% ± 0.37` (C1 `90.7%` / C2 `66.4%`) · `Duelista 77.8% ± 0.38` (`90.1%` / `65.4%`) · `Estratega 75.9% ± 0.39` (`88.9%` / `62.9%`). `Vang − Duel = +0.78 ± 0.20 pp`, `Vang − Estr = +2.65 ± 0.24 pp`, `Duel − Estr = +1.86 ± 0.23 pp`.
     - Por tamaño de grupo: **3 PJs `73.1%`** (`85.0% / 61.1%`) · **4 PJs `76.7%`** (`89.8% / 63.5%`) · **5 PJs `82.7%`** (`95.0% / 70.5%`).
     - Clases (9.000 cadenas/clase, `IC95 ± 0.54–0.73 pp`): `futurista 86.9%`, `guardian 81.4%`, `aberrante 78.5%`, `segador 77.6%`, `destructor 77.5%`, `chaman 76.7%`, `velocista 74.5%`, `tormenta 73.9%`, `cronomante 73.6%`, `cazador 73.5%` (9/10 clases en banda de `7.9 pp`).
  2. **Bosses canónicos + Horda extrema `5v10` (`14.400` combates, ML vs Heurística):**
     - `3v1 Boss`: `92.0% → 99.5% (+7.5 pp; Á9 98.7%, 4.4 ciclos)`
     - `4v1 Boss`: `92.8% → 99.3% (+6.4 pp; Á9 98.3%, 6.8 ciclos)`
     - `5v1 Boss`: `90.8% → 98.5% (+7.7 pp; Á9 95.7%, 5.8 ciclos)`
     - `5v10 Horda`: `49.8% → 69.3% (+19.5 pp; Á1 16.5%, Á5 98.8%, Á9 92.7%, 8.2 ciclos)`
  3. **Benchmark ML independiente `N=160` (`25.600` batallas mixtas 3/4/5 PJs, `82.4s`):**
     - **Heurística `87.4%` → Piloto ML `98.7%` (`+11.3 pp`)**, `111/111 ok` (`10/10` clases `≥ 97.5%`).
  4. **Censo de mecánicas 0.14 (`1.500` batallas, `70.685` turnos):** `Desvío dif.` `8.235` (`5.49/bat`), `Rebate dif.` `4.440`, `Moribundo bloqueado` `3.512` (`2.34/bat`), `Moribundo se levanta` `649` (`0.43/bat`), `Choque de FUE` `3.070`, `Parálisis` `1.331`, `Cambio de pieza gratis/RC` `796 / 13`, `Marca Orbital diferida` `635`, `Vía Crucis propia` `506`, `Prórroga` `496`, `Pausa → Atrapado` `323`, `Empacadora` `114`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/test_extensivo_014.js`
  - `BITACORA.md`
- **Veredicto:** Todas las **9 suites** 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216 + 1.395 legacy, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 56/56, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` 280/280, `test_extensivo_014` **73/73**, `ml/test_pilotos_ml` **111/111**; 0 archivos congelados mutados).

---

## 2026-11-30 — Modelo AOE paramétrico, 5 Kits de equipo, Retaguardia, Tabla desarmado, Defensas 0.14, Oleadas sin descanso y comparativa 3 modelos (`40/20` vs `30/20` vs `30/15`)

- **Hallazgo:**
  - El modelo anterior de AOE aplicaba porcentajes planos (`75/65/50/50/40`, mínimo 2) ignorando el tamaño real de cada habilidad, inflando `Andanada` del Futurista (`167.3 daño/t`).
  - Los PJs mantenían todos sus atributos salvo `TEC` fijados en `3`, dejando los Puños del Destructor clavados en `22/45/32` y bloqueando la Esquiva de los PJs frente a enemigos AZ.
  - En el formato anterior de 2 combates separados con recarga gratuita de AG y RC entre combates, `PS` acaparaba el `43–44%` de todos los puntos de Ánima al ser el único recurso persistente.
- **Cambio:**
  - **Modelo AOE paramétrico (`porcentajeArea`, `areaSpecHabilidad`, `objetivosArea`, mínimo 1):** Circular `20%+20%/extra`, Lineal `30%+10%/paso +10%/anchura`, Semicircular `20%+15%/extra`, Cono `30%+10%/extra`, Libre `40%+5%/paso`. Etiquetadas todas las habilidades AoE en `systems/sots/habilidades/carbon_ops.js` con su `areaTam`/`areaAncho` de `Classes 0.14.md`.
  - **Fixes de clases:**
    - *Futurista:* `Andanada` = 3 proyectiles `Circular 1` (`20%` c/u) disjuntos con **`−1 éxito` por proyectil** (`area: true`); `Crisálida` (`Circular 3`) aplica `Fractura 6` a sí mismo y limpia todos los contadores `eeContadores` ajenos; `Marca Orbital` (`Circular 4`) solo detona en el turno diferido; `Blindaje Proyectado` (`+20` todas las RS) solo aplica si no lleva armadura equipada (`Kit 1`).
    - *Cazador:* `Infierno Balístico` aplica `Marca +3` y rebota en enemigos o paredes con `−1 dado` sin tope artificial hasta `< 3` dados, exigiendo `≥ 2` rebotes antes de repetir enemigo.
    - *Velocista y Tormenta:* `Vibración` y `Carga Estática` escalan con `u.d.recup` (`10% AG máx`).
    - *Cronomante:* `Fundición Temporal` cuenta para el límite de `maxAA` (`aaUsadas++`).
  - **5 Kits de Equipo × `{Físico PS (cortante), Físico AG (contundente)}` (`systems/sots/datos/equipo.js`):**
    - `Kit 1` (Arma Gigante `60/75/20` + Sin armadura), `Kit 2` (`40/60/20` + Armadura Media `+50 RS`), `Kit 3` (CRIT `10/15/120` + Armadura Media `+50 RS`), `Kit 4` (`20/45/20` + Armadura Grande `+80 RS`), `Kit 5` (Puños + Armadura Gigante `+120 RS`).
  - **Atributos `STAT = TEC` y Tabla canónica de Desarmado:** todos los PJs reciben `STAT = TEC` en su atributo Celestial y en 1 stat secundaria a elección (`AGI` por defecto si no es Celestial, `CON`/`FUE` si ya es `AGI`). Nueva `TABLA_DESARMADO_CARBON` (STAT `3→10/15/20` … `12→50/60/60`) con `+3` al stat de tabla si es Celestial `FUE` o tiene `Tentáculos`.
  - **Sistema de Retaguardia y Matriz exacta de Defensas (`core/motor_runtime.js`, `ml/piloto_runtime.js`):**
    - Flanqueo `AS` (`50%`), Flanqueo `AP` (`100%`), Esquivar exitoso (`30% + 10%` por éxito de diferencia); decisión guiada por EV sin alterar `nAct` de los pesos ML.
    - `Fractura` anula **`RS + armadura` (`rsSplit + blindaje`)** en modo Carbono.
    - Defensas exactas: `Rebatir` funciona contra todo excepto hechizos (los hechizos fuerzan tirada específica e ignoran retaguardia); `Bloquear` exige escudo ligero (`peso ≥ 1`) contra rango/proyectiles y mediano (`peso ≥ 3`) contra áreas; `Esquivar` funciona siempre (salvo parálisis/agarrado); `Desviar` solo contra CAC.
  - **Formato de encuentros (`ml/optimizar_anima.js`, `ml/estudio_pareado.js`):** sustituido el modelo de 2 combates separados con descanso por **50% Combate Singular + 50% 2 Oleadas seguidas SIN descanso** (persisten PS, AG, RC y estados; 2.ª oleada = mitad del AZ total de la 1.ª).
  - **Fijación canónica de Modelo C (`30 PS / 20 RS / 10 AG / 1 RC`):** `ANIMA_STATS_CONFIG.porPunto` fijado por defecto en `{ ps: 30, ag: 10, rs: 20, rc: 1 }` (conservando presets `ANIMA_POR_PUNTO_40_20` y `ANIMA_POR_PUNTO_30_15` para A/B); `ml/anima_builds.json` actualizado con las builds óptimas de Modelo C y el `kitEquipo` óptimo por clase (`resolverKitEquipoCarbon("ml", clase)` operativo en las 10 clases).
- **Resultados comparativos (Torneo de Kits 79.200 enc. + Optimizador Ánima + Estudio Pareado 64.800 enc.):**
  - **Modelo A (`40 PS / 20 RS / 10 AG / 1 RC`):** Global **`79.6%`** (`Sing 84.4%` / `2-Ol 74.9%`) · Reparto Ánima `PS 35.6% · RS 30.0% · AG 18.9% · RC 15.6%` · Todos los 5 Kits ganan al menos 1 clase (`Kit 2 PS 77.8%`, `Kit 1 PS 77.5%`, `Kit 5 PS 77.2%` [Destructor #1 +5.0 pp], `Kit 4 PS 77.0%`, `Kit 3 PS 76.2%` [Segador #1]).
  - **Modelo C (`30 PS / 20 RS / 10 AG / 1 RC` — fijado como estándar):** Global **`75.1%`** (`Sing 80.4%` / `2-Ol 69.8%`; estándar `3v3/4v4/5v5` `Sing 90.9–96.9% / 2-Ol 83.8–88.1%`) · Reparto Ánima **`PS 34.4% (31) · RS 25.6% (23) · AG 21.1% (19) · RC 18.9% (17)`** (los 4 stats entre `19%` y `34%`) · Kits principales en banda de `0.5 pp` (`72.1–72.6%`).
  - **Modelo B (`30 PS / 15 RS / 10 AG / 1 RC`):** Global **`72.4%`** (`Sing 78.2%` / `2-Ol 66.5%`) · Reparto Ánima `PS 41.1% · RS 24.4% · AG 18.9% · RC 15.6%`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/datos/equipo.js`
  - `simulador/nuevo_sim_carbon/systems/sots/datos/index.js`
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/carbon_ops.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/grupo/equipo.js`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/rl_worker.js`
  - `simulador/nuevo_sim_carbon/ml/optimizar_anima.js`
  - `simulador/nuevo_sim_carbon/ml/estudio_pareado.js`
  - `simulador/nuevo_sim_carbon/test_sots_system.js`, `test_carbon.js`, `test_spec_usuario.js`, `test_nuevos_fixes.js`
  - `BITACORA.md`
- **Veredicto:** Todas las **9 suites** 100% en verde (`test_sots_system` 18/18, `test_carbon` 216/216, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` **57/57**, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **368/368**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` 111/111; 0 archivos congelados mutados).

---

## 2026-12-01 — Overhaul de reacciones/contraataque/EE/clases desde auditoría de logs + Reentrenamiento PPO de los 10 pilotos ML + Re-optimización de Kits y Ánima (`Modelo C`)

- **Hallazgo (auditoría directa de logs completos):**
  - Las reacciones defensivas tiraban el atributo completo (`TEC`) sin penalización `−2` dados de AS (inflando Desvío `5 vs 3`), se decidían tras conocer la tirada de ataque y encadenaban `Desvío + Contraataque` con defensa enemiga.
  - `bloqueoSinBasico` cancelaba el daño Básico en bloqueos normales generando falsos `"no logra impactar (1 éxito)"`.
  - Los EE decaían al inicio del turno en lugar de al final del siguiente turno; las áreas elegían objetivos deterministas en vez de probabilidad independiente por enemigo extra; los enemigos cambiaban de objetivo entre AP/AS y atacaban/actuaban estando Moribundos; `Fuerza Colosal` potenciaba ataques `TEC`; `Tempo` se aplicaba a ataques de arma; `Bucle de Época` no repetía acciones aliadas/enemigas en vivo; `Ataque Penetrante` no restaba `1 éxito` ni mostraba reacción del atravesado; `El Sándwich` seguía activo en Guardián.
- **Cambio:**
  - **Reacciones y Contraataque (`core/motor_runtime.js`, `ml/piloto_runtime.js`):**
    - Todas las reacciones defensivas en Carbono tiran **`pool − 2` dados** y se deciden **antes** de tirar el ataque.
    - Eliminado `Desvío + Contraataque`: **`contraataque`** es ahora una reacción independiente (`40 AG`, ataque vs ataque `TEC − 2`): si gana golpea sin reacción enemiga (`defensa: "sin"`), si pierde resta éxitos como bloqueo parcial, y si empata dispara Choque de FUE (empates desempatados primero por 6s; Choque en Bloqueo/Desvío/Contraataque CAC).
    - Reacción con **AG insuficiente (`0 < AG < costeDef`)** permitida con **`−1 éxito`** (drena AG a `0` y deja **Expuesto**). La recuperación de `+1 recup AG` al recibir daño a PS salta **solo si estás o quedas Expuesto**.
    - Eliminado `bloqueoSinBasico` en bloqueos normales (`1` éxito neto siempre impacta con Básico; se mantiene solo en `celeridad_imposible` del Velocista).
    - **Crítico asegurado (`espalda`/`criticoAsegurado`):** `1` éxito = **`Básico + Crítico`**, `2+` éxitos = **`Básico + Agravado + Crítico`**; si el defensor decide no reaccionar ante Retaguardia, gira y anula el auto-crítico; prohibido flanquear sin ataque restante en el turno.
  - **Combate grupal y EE (`core/motor_runtime.js`, `grupo/batallaGrupo.js`):**
    - **Áreas probabilísticas:** objetivo principal siempre alcanzado + cada enemigo adicional independientemente con `RNG() < porcentajeArea(forma, tam, ancho)` (también en `Andanada` 3 proyectiles disjuntos `Circular 1` `−1 éxito`).
    - **`finTurno` idempotente:** los EE caducan **al final del siguiente turno** (los autoaplicados en turno propio sobreviven al cierre de ese turno).
    - **Moribundo = fuera de combate** (ni actúa, ni se elige objetivo, ni encadena AS al caer a mitad de turno); enemigos fijan objetivo (`objetivoTurno`) durante todo su turno hasta `≤ 0 PS`.
  - **Fixes de clases:** `Fuerza Colosal` solo en tiradas FUE (`Bloquear`, `Choque de FUE`, `atr === "FUE"`); Guardián sin `El Sándwich` (máscara ML sin reindexar `dies_irae`/`santuario`); Duelista acumula RC con **`PS + AG`** (incluidos drenajes de Desvío/Rebate); `Tempo` solo en habilidades de Parálisis; **`Bucle de Época` reactivo en vivo** repitiendo grandes tiradas aliadas y pésimas tiradas enemigas conservando dados exactos; `Ataque Penetrante` pierde `1 éxito`, concede reacción y loguea al objetivo atravesado; `resolverKitEquipoCarbon("ml", stringId)` corregido.
  - **Pipeline ML (`ml/rl_worker.js`, `ml/train_pilotos.py`):** alineado a `kitEquipo: "ml"` y 50% Singular / 50% 2 Oleadas sin descanso (½ AZ total).
- **Resultados tras reentrenamiento completo PPO (`240 iters × batch 256`, 10/10 clases actualizadas) + re-optimización Kits/Ánima:**
  - **Validación PPO (`Val(300)`):** Heurística `44.2%` → Prev `44.1%` → **Nuevos pilotos ML `57.9%` (`+13.7 pp vs Heur`, `+13.8 pp vs Prev`)**, `10/10` clases mejoran (`+7.6` a `+19.3 pp`).
  - **Benchmark independiente (`ml/test_pilotos_ml.js 40`, `6.400` batallas mixtas 3/4/5 PJs):** Heurística **`65.6%`** → Piloto ML **`96.6%` (`+30.9 pp`)**, `10/10` clases en `95.0%–98.8%` (`3.8 pp` spread), `872.5 KB`, `2.78 ms/batalla`.
  - **Reparto óptimo Ánima Modelo C (`ml/anima_builds.json`, 90 pts):** **`PS 27 (30.0%) · RS 27 (30.0%) · AG 20 (22.2%) · RC 16 (17.8%)`** · Kits óptimos: `Kit 1` (Destructor/Cronomante/Futurista/Velocista), `Kit 2` (Cazador), `Kit 5` (Guardián/Chamán/Segador/Aberrante/Tormenta).
  - **Estudio pareado CRN (`N=36`, `32.400` encuentros `50% Sing / 50% 2-Ol`):**
    - Arquetipos RC: **`Vanguardia 91.8% ± 0.52`** · **`Duelista 91.6% ± 0.52`** (`Vang − Duel = +0.28 pp, p = 0.057`, empate estadístico) · **`Estratega 90.6% ± 0.55`** (`3.93–3.96 RC gast/turno`, `2.06 habs/turno`, `%RC=max 0.4–2.7%`).
    - Clases (`4.5 pp` de spread total entre las 10!): `Futurista 93.8%`, `Velocista 93.2%`, `Guardián 92.3%`, `Destructor 92.0%`, `Segador 91.8%`, `Cronomante 90.9%` (`2.18 reac/t`, `4.24 RC/t`), `Aberrante 90.6%`, `Chamán 89.9%`, `Cazador 89.4%`, `Tormenta 89.3%` (`7.18 RC/t`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`, `ml/pesos/*.json` (10 clases + `_resumen_entrenamiento.json`)
  - `simulador/nuevo_sim_carbon/test_carbon.js`, `test_spec_usuario.js`, `test_nuevos_fixes.js`, `test_extensivo_014.js`
  - `BITACORA.md`
- **Veredicto:** Todas las **9 suites** 100% en verde (`test_sots_system` 18/18, `test_carbon` **217/217** + 1.395 legacy, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **419/419**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 40` **111/111**; 0 archivos congelados mutados).

---

## 2026-12-01 (Parte 2) — Vida base `200 + 30/pt` + Kit completo canónico del Cronomante (sin VOL celestial) + Reentrenamiento PPO y Re-optimización global

- **Hallazgo:**
  - En auditoría forense del Cronomante (120 combates + `Classes 0.14.md`), se detectó que su vida base `190 PS` (`160 + 30×1`) causaba `66–82%` de caídas en Oleada 1 sin invertir `7/9` pts en PS, y que varias de sus habilidades (`Estasis`, `Fisura`, `Reverberación`, `Solsticio`, `Ajuste de Agujas`, `Aceleración`, `En Punto`, `Pausa` activa, `Fundición Temporal` AP/reacción) estaban incompletas o mal implementadas.
- **Cambio:**
  - **Vida base `200 + 30/pt` (`ANIMA_STATS_CONFIG.base.ps = 200`):** Cronomante arranca en `230 PS`, Tormenta/Futurista `260`, medias `290`, Destructor/Aberrante `380`.
  - **Cronomante canónico completo (excluyendo 2 AP en turno 1 de VOL celestial):**
    - `Estasis` (`estasisDobleReduccion`): duplica reducciones de iniciativa contra paralizados (eliminado `+15` plano).
    - `Fisura ★` (`fisuraInicNegativa: 30`): `30 × |iniciativa|` arcano solo cuando una reducción empuja la iniciativa `< 0` (`reducirIniciativa`, `iniciativaEfectivaDe`; eliminado `+30` plano en armas).
    - `Ajuste de Agujas`: sacrifica `X` iniciativa propia para reducir `1 + X` al rival (encadena `Estasis` + `Fisura`).
    - `Oxidación`: compara iniciativa efectiva y aplica `reducirIniciativa`.
    - `Reverberación`: captura, guarda y repite una acción a `0 RC / 0 acciones` sin soft-lock.
    - `Solsticio`: divide a la mitad la iniciativa del aliado más rápido y le concede un 2.º turno natural en el ciclo (`grupo/batallaGrupo.js`).
    - `Aceleración`: concede `+1 AS` natural y movimiento `×2` (`movDoble`) a un aliado/propio; `En Punto` con AP cura `10 × iniciativa final` a aliado herido/propio y suma `+2` iniciativa; `Pausa` activa aplica `Atrapado` sobre enemigo paralizado; `Fundición Temporal` crea `AP` por `3 RC`, `AS` por `1 RC` (contando `maxAA`) y financia reacciones defensivas fuera de turno por `1 RC`.
  - **Reentrenamiento PPO (`240 iters × batch 256`, guard de no-regresión):** Cronomante salta de `63.5% → 69.2% (+15.4 pp vs Heur)` en `Val(300)`; Futurista `73.3%`, Velocista `72.3%`, Aberrante `57.4%` (resto protegidos con `[KEPT PREV]`).
- **Resultados finales (`200 + 30 PS / 20 RS / 10 AG / 1 RC`):**
  - **Reparto global de los 90 pts de Ánima (`ml/anima_builds.json`):** **`PS 29 (32.2%) · RS 22 (24.4%) · RC 20 (22.2%) · AG 19 (21.1%)`** (los 4 stats equilibrados; Cronomante pasa a **`kit2_ag` + `6 PS / 0 AG / 0 RS / 3 RC`**; Tormenta `2/6/0/1` + `kit5_ps`; Guardián `0/1/4/4` + `kit4_ag`; Velocista `2/4/1/2` + `kit2_ps`).
  - **Equilibrio de los 5 Kits (`N=12`, 39.600 enc.):** todos en **`87.0%–88.9%`** (`1.9 pp` spread total): `Kit 1` (Dest/Fut), `Kit 2` (Caz/Cro/Vel), `Kit 4` (Gua), `Kit 5` (Cha/Seg/Abe/Tor).
  - **Estudio pareado CRN (`N=36`, `32.400` enc. `50% Sing / 50% 2-Ol`):**
    - Arquetipos RC: `Vanguardia 93.8% ± 0.45` · `Duelista 93.5% ± 0.46` (`+0.30 pp`) · `Estratega 92.6% ± 0.49` (`3.58–3.68 RC gast/t`, `1.8 habs/t`).
    - Clases (`5.1 pp` spread total): `Futurista 96.0%`, `Guardián 94.0%`, **`Cronomante 93.9%`** (`5.34 RC/t`, `2.44 reac/t`, `120/120` vivos en censo forense), `Velocista 93.9%`, `Segador 93.8%`, `Destructor 93.5%`, `Aberrante 92.9%`, `Chamán 92.5%`, `Tormenta 91.9%`, `Cazador 90.9%`.
  - **Benchmark independiente (`ml/test_pilotos_ml 40`, `6.400` batallas):** **Heur `73.3%` → ML `97.4%` (`+24.0 pp`)**, Cronomante `98.8%` (#2), Guardián `100.0%`, `111/111 ok`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/carbon_ops.js`
  - `simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`, `ml/anima_builds.json`, `ml/pesos/*.json`
  - `simulador/nuevo_sim_carbon/test_sots_system.js`, `test_carbon.js`, `test_nuevos_fixes.js`, `test_extensivo_014.js`
  - `BITACORA.md`
- **Veredicto:** Todas las **9 suites** 100% en verde (`test_sots_system` 18/18, `test_carbon` 217/217 + 1.395 legacy, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **432/432**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 40` **111/111**; 0 archivos congelados mutados).

---

## 2026-12-01 (Parte 3) — Auditoría y fixes de las 9 clases restantes + Calibración de la tabla de amenaza `AZ20` a `~65%` winrate con pilotos ML

- **Hallazgo:**
  - Con los pilotos ML recién reentrenados, los 5 Kits y vida base `200 + 30/pt`, el winrate global había subido al `93.4%` porque `AZ20` seguía calibrado para el balance anterior.
  - La auditoría sistemática contra `design/Classes 0.14.md` de las otras 9 clases detectó habilidades muertas/incompletas en Tormenta, Guardián, Destructor, Cazador, Chamán, Segador, Aberrante y Velocista.
- **Cambio:**
  - **Fixes canónicos en las 9 clases (`systems/sots/habilidades/carbon_ops.js`, `core/motor_runtime.js`, `auditar_9.js`):**
    - *Tormenta:* `Electricidad Dirigida` inflige `+50%` del daño neto **directo a PS** contra objetivos Aturdidos/Vulnerables; `Canalización Eléctrica` ejecuta rebotes reales en grupo (hasta 2 enemigos adicionales, `−1` dado por rebote).
    - *Guardián:* `Providencia` conserva `regenRCMax: 1` y transfiere inmunidades excedentes (`> 3`) al aliado en pie más herido; `Omnipresencia` aplica `+2` Refuerzo de Efecto.
    - *Destructor:* `Ricochet` rebota el daño Básico de ataques a distancia absorbidos a `0` por resistencias sobre el enemigo más cercano.
    - *Cazador:* `Fijar Objetivo` deja de regalar Marca (solo ignora distancia/escudos/penalizaciones); `Fuego de Apoyo` implementado como reacción de apoyo a aliados (`1 RC`, 1×/ciclo → desventajas defensivas + `+3` RdE); `Refuerzo Balístico` permite Carga a distancia y da `+2` RdE; `Flanco Débil` convierte el flanco en Crítico asegurado; `Arsenal Andante` da `+1` ventaja al alternar arma/habilidad; `Impacto Decisivo` evita doble crítico apilado con `Ojo de Rapaz`.
    - *Chamán:* `Familiar Espiritual` otorga `Math.max(3, CAR)` inmunidades (`4/5/6` en Carbono); `Aullido` aplica `Área Circular 2` (`40%` por extra); `Apoyo Efectivo` suma `+1` RdE con Familiar activo.
    - *Segador:* `Hambre Espectral` escala `10 PS × cargas de Terror`; `Vendaval` otorga imbuido `+40` químico (sin Terror inventado).
    - *Aberrante:* `Garras Terribles` da `+30` químico + `+3` RdE (eliminado Terror 3 inventado); `Cuerpo Fluido` cura `30 PS × margen de defensa` al defender con éxito; `Gran Vórtice` recibe `+1` RdE.
    - *Velocista:* `Combinación Lumínica` corrige `Certeza` a `2º+` golpe (`comboAntes >= 1`) y añade `Exhalación` (restaura la acción en el 2.º golpe, 1×/turno); `Celeridad Imposible` anula desventaja al esquivar proyectiles; `C-C-C-Combo Breaker` suma `+1` combo al ganar un Contraataque.
  - **Calibración de `AZ20` y `AZ20_CARBON` (`systems/sots/datos/amenazas.js`, `core/motor_runtime.js`) a `~65%` winrate ML:**
    - Aumentados exclusivamente **`PS`, `AG`, `RS` y `daño`** (`pow = 0.62`, estrictamente monótona y `>=` la tabla previa en los 20 niveles; `DANO_USUAL_MAX_CARBON = 270` respetado). **`DES` (`TEC`), `AT`, `RC` y `AMENAZAS` legacy 100% intactos.**
    - Referencias: `AZ1 = 255 PS / 148 AG / 205 RS / 150 usual / 150 máx` · `AZ5 = 379 / 198 / 262 / 196 / 276` · `AZ9 = 445 / 225 / 293 / 220 / 343` · `AZ20 = 580 / 280 / 355 / 270 / 480`.
- **Resultados verificados tras calibración:**
  - **Estudio pareado CRN (`N=36`, `32.400` encuentros `50% Sing / 50% 2-Ol`, IA=ML):**
    - **Media global = `63.9%`** (`Vanguardia 65.3% ± 0.90` · `Duelista 64.8% ± 0.90` [`Vang − Duel = +0.45 pp, p = 0.094`, empate] · `Estratega 61.7% ± 0.92`; `Sing 71.1%` / `2-Ol 56.7%`; `3.75 RC gast/t`, `1.97 habs/t`).
    - Formatos clave: `3v3 67.7%`, `3v2 69.2%`, `4v2 72.7%`, `4v6 72.9%`, `4v4 79.7%`, `5v5 82.7%`, `5v3 83.4%`, `5v8 64.2%`, hordas extremas `3v6 21.9% / 4v8 24.8%`.
    - Clases: `Futurista 71.9%`, `Velocista 70.0%`, `Guardián 69.2%`, `Cronomante 67.6%`, `Segador 64.8%`, `Destructor 62.3%`, `Chamán 60.7%`, `Aberrante 59.6%`, `Tormenta 58.2%`, `Cazador 54.8%` (`0.96 reac/t` gracias a *Fuego de Apoyo*).
  - **Benchmark independiente (`ml/test_pilotos_ml 40`, `6.400` batallas mixtas 3/4/5 PJs):** **Heurística `19.1%` → Piloto ML `67.5%` (`+48.3 pp`)**, `111/111 ok`.
  - **Ronda final (`Flanco Débil` AS `75%` + Reentrenamiento PPO de los 10 pilotos sobre el nuevo `AZ20` + Re-optimización de Kits y `ml/anima_builds.json`):**
    - `Flanco Débil` (`probFlanqueoASDe`): sube la probabilidad de flanqueo con AS de `50%` a **`75%`** (verificado empíricamente en `test_nuevos_fixes` `34.4`, `457/457 ok`); `Electricidad Dirigida` confirmada (`daño normal → AG`, `+50% adicional → directo a PS`).
    - **Reentrenamiento PPO (`240 iters × batch 256`):** **10/10 clases mejoran sobre los pesos previos** (`Val(300)` `Heur 17.8% → Prev 24.6% → New 29.0% [+11.2 pp]`).
    - **Reparto óptimo de Ánima (`ml/anima_builds.json`, 90 pts):** **`PS 33 (36.7%) · RS 25 (27.8%) · AG 17 (18.9%) · RC 15 (16.7%)`** · Kits óptimos: `Kit 1` (Dest/Fut/Abe/Vel), `Kit 2` (Caz/Cro/Seg/Tor), `Kit 3` (Guardián #1!), `Kit 5` (Chamán).
    - **Estudio pareado CRN (`N=36`, `32.400` encuentros tras reentrenamiento):** **Media global `71.5%`** (`+7.6 pp` de aprendizaje táctico sobre `AZ20` duro: `Vanguardia 72.8%` · `Duelista 71.7%` · `Estratega 69.9%`; `Sing 77.5% / 2-Ol 65.4%`; `%RC=max 1.0–1.8%`, `3.72 RC gast/t`, `2.14 habs/t`). Ranking: `Velocista 79.6%`, `Guardián 76.1%`, `Futurista 76.0%`, `Cronomante 74.1%`, `Chamán 70.9%`, `Destructor 70.3%`, `Segador 70.1%`, `Aberrante 68.7%`, **`Cazador 64.8%`** (`+10.0 pp` con *Flanco Débil 75%*), `Tormenta 63.9%`.
    - **Benchmark independiente (`ml/test_pilotos_ml 40`, `6.400` batallas):** **Heurística `17.5%` → Piloto ML `78.0%` (`+60.5 pp`!!)** (`Guardián +70.6 pp`, `111/111 ok`).
    - **Ajuste final (Tabla AZ del autor `0.25..20` + Guardián RC universal + `reac/t` total + fix `azBase` en Á1):**
      - Instalada la tabla AZ canónica del autor (`0.25..20`) respetando todos los campos fijos (`DES`, `RC/turno`, `Atributos` y `AZ1: RS=200, NOR=130, MAX=220`) y rellenando `PS/AG/RS/DAÑO NOR/DAÑO MAX` en múltiplos de 5 estrictamente monótonos calibrados a `~65%` ML (`AZ1 = 300/175/200/130/220` → `AZ5 = 425/240/275/180/345` → `AZ9 = 485/270/310/200/405` → `AZ20 = 600/325/380/255/520`; fraccionales `0.25/0.5/0.75` en `grupo/equipo.js` y `core/motor_runtime.js`).
      - Corregido bug `Math.max(2, anima)` → `Math.max(1, anima)` en `ml/estudio_pareado.js` y `ml/optimizar_anima.js` (antes enfrentaba a PJs Á1 con TEC 4 contra enemigos AZ2 con TEC 5).
      - Eliminado `regenRCMax: 1` de `Providencia` y `derivados`/`inicioTurno` (regeneración pasiva universal de RC en todas las clases sin tope artificial).
      - `stats.reacciones` cuenta ahora todas las reacciones ejecutadas (`esquivar`, `bloquear`, `desviar`, `rebatir`, `contraataque`, `resistir` + reacciones de clase).
      - Estudio pareado verificado (`N=24`, `21.600` enc.): **Media global `63.6%`** (`Vanguardia 64.9% · Duelista 64.2% · Estratega 61.6%`; `Sing 69.4% / 2-Ol 57.7%`; **`2.27 reac/turno vivo`**).
      - Expansión de **25–26 spreads por clase optimizados a breakpoints exactos de RC** (`52.000` encuentros a Ánima 9 sobre las 10 clases): demuestra diversidad real de builds óptimas (Guardián `0/3/0/6` `72.5%`, Velocista `0/3/4/2` `65.5%`, Aberrante `0/0/3/6` `61.5%`, Futurista `8/0/0/1` `58.5%`, Cronomante `6/0/0/3` `57.5%`, Chamán `3/2/3/1` `57.0%`, Tormenta `5/0/0/4` `50.0%`, Destructor `1/1/1/6` `47.0%`, Segador `4/0/0/5` `45.0%`, Cazador `5/4/0/0` `43.5%`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/datos/amenazas.js`
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/carbon_ops.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/grupo/equipo.js`
  - `simulador/nuevo_sim_carbon/auditar_9.js`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`, `ml/pesos/*.json` (10/10 clases actualizadas), `ml/estudio_pareado.js`, `ml/optimizar_anima.js`
  - `simulador/nuevo_sim_carbon/test_sots_system.js`, `test_az.js`, `test_carbon.js`, `test_ttrpg_metricas.js`, `test_nuevos_fixes.js`
  - `BITACORA.md`
- **Veredicto:** Todas las **9 suites** 100% en verde (`test_sots_system` 18/18, `test_carbon` **219/219** + 1.395 legacy, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **467/467**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111**; 0 archivos congelados mutados).

---

## 2026-12-01 (Parte 4) — `SOTS Classes Update 1-12`: 5 clases nuevas (15 totales), mecánicas 1-12, desbloqueo progresivo de poderes por Ánima y pipeline de Co-Training conjunto (`OBS_DIM=66` + Softmax Bandit)

- **Cambio:**
  - **Mecánicas centrales 1-12 (`core/motor_runtime.js`, `ml/piloto_runtime.js`):**
    - *Flanqueo aditivo:* `AP 67%` / `AS 33%` base (`Flanco Débil 75%` AS) con bonos/penalizadores aditivos (`Terreno Moldeable +15%`, `Tuneladora +50%`, `Terreno Difícil −25%`).
    - *Terreno Difícil:* `−25%` flanqueo y `+20%` extra de focalizar al PJ con más PS.
    - *Movimiento Forzado (`resolverMovimientoForzado`):* por cada casilla, `33%` choque contra pared (`30` cont. + `50` perf. si *Estacas*; *Maraña* convierte sobrantes en Parálisis), `33%` choque contra enemigo (`30` cont. a ambos + contagio *Nodos*), y *Cinta Transportadora* suma `+3` casillas asegurando choque contra enemigo.
    - *Ataques máximos enemigos:* resueltos como **`Cono 4` (`50%` por PJ adicional)** respetando reglas de área.
    - *Nuevos EE:* **`Erosión`** (`+1` a cargas EE recibidas + sobrantes → `RdE`) y **`Prisión`** (tirada acumulativa FUE al inicio del turno para actuar; se limpia al recibir daño).
  - **Desbloqueo progresivo de habilidades por Ánima (`validarBuildHabilidadesAnima`, `resolverHabilidadesAnimaCarbon`):**
    - Á0 = nativas juntas; cada Ánima `1..9` = `1` pt (`normal = 1`, `★ = 2`, `⟳/↻` repetible), T1 desde Á1, T2 desde Á4 (`≥3` pts T1), T3 desde Á9 (`≥8` pts T1+T2). Aplicado a **habilidades y pasivas** no nativas.
  - **Sincronización de las 10 clases existentes a `Update 1-12` (`carbon_ops.js`, `core/motor_runtime.js`):** eliminadas `prototipo_inestable`, `transposicion`, `empacadora`, `garras_extensibles`, `pozo_de_manos`; `Cañón Nitrógeno` → Cansancio; `Fuselaje Nano` `50→90`; `Camada ★` AS 3 RC; `Elementalismo ⟳`; `Hambre Espectral ★` / `Vendaval` sin ★ / `Aqueronte` Terror 2; `Aberrante` `Contagio` Nativo + `Tentáculos ★` T1 + `Pozo Afligidor` Erosión 3 + `Forma Monstruosa ★` +3 umbral EE + `Tsunami` Lineal 9/5 + `Depredación` emanación; `Velocista` `Vibración` con éxito sobrante + umbrales de combo adelantados (`Certeza 1º+`, `Cierre 5º/6º`, etc.).
  - **5 clases nuevas en `systems/sots/habilidades/kits/carbon_extra.js` (aisladas del SHA base-9):**
    - **Fénix** (`4/0/4/4 CON`, Fuego Rojo/Azul/Blanco, Ascuas AS hasta 3 / 50% enemigo, Leña, Inmolación ★, Control Entrópico ★, Resurgir de la Ceniza, Carga Meteórica Vuln 6, Combustión Pura).
    - **Arquitecto-F** (`3/2/4/3 FUE`, Creación de Terreno/Difícil, Remodelación, Desplazamiento, Trampolín, Tuneladora `+50%` flanqueo, Estacas/Refuerzo ★, Escombros, Terreno Moldeable ★ `+15%`, Placas Protectoras, Rotonda, Fuente, Escultura ★, Cinta Transportadora ★, Soterramiento M-30, Ring).
    - **Tejedor** (`2/5/3/2 FUE`, Movimiento Arácnido esquivar FUE, Hilos, Proyectil Bramante, Rechazo Enredado, Patada con Impulso, Desestabilizar ★, Maraña ★, Sentido Arácnido, Retroceso/Jardín de Seda, Nodos ★, Muñeco de Trapo ★ Prisión FUE 5, Trampa de Tarántula, Horca).
    - **Múltiple** (`3/4/4/1 VOL`, Colmena AS por copia, Forma Trinaria cap 60 / muere ≥30 / target hasta 50% / multi-target AoE, Multiplicación, Sacrificio, Retratos ★, Flanqueo ★, Acto Reflejo, Reintegración 3 RC, Retribución paga reacción, Extrapolación ↻, Combate Intercalado ★, Armada, Efecto Cadena).
    - **Psiónico** (`0/5/1/6 MEN`, Potenciación Mental, Interferencia Neural desvío MEN + Rabia, Control Mental, Rabia Controlada a peor PS+AG, Exhalación Psíquica ★, Gaslight Bueno/Malo, Posesión 1/3 RC, Catalización ★, Trance, Mando de los Quebrados, Pandemónium Circular 4).
  - **Pipeline ML 15 clases + Co-Training (`piloto_runtime.js`, `rl_worker.js`, `train_pilotos.py`, `estudio_pareado.js`, `optimizar_anima.js`):**
    - `OBS_DIM = 66` (+10 features de build: PS/AG/RS, perfil arma, tipo AG, arquetipo one-hot; retrocompatible con pesos 56-dim).
    - `--cotrain`: PPO `66-dim` + Softmax Bandit de 4 factores (`kit`, `arquetipo`, `statSpread` a breakpoints, `ordenHabilidades` legal progresivo) en 2 fases (40% Domain Randomization → 60% Bandit Co-Evolution + extracción CRN final).
    - Smoke tests pasados: `--cotrain` 6 iters en `fenix` (`obs_dim=66`, `0` errores) y `estudio_pareado --clases15 --habs=ml` (`1.350` encuentros, `0` errores).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/kits/carbon_extra.js` *(nuevo)*
  - `simulador/nuevo_sim_carbon/systems/sots/index.js`, `systems/sots/habilidades/carbon_overlay.js`, `systems/sots/habilidades/carbon_ops.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/estudio_pareado.js`, `ml/optimizar_anima.js`, `ml/pesos/segador.json`, `ml/pesos/aberrante.json`
  - `simulador/nuevo_sim_carbon/test_sots_system.js`, `test_carbon.js`, `test_nuevos_fixes.js`, `test_extensivo_014.js`
  - `BITACORA.md`
- **Veredicto:** Todas las **9 suites** 100% en verde (`test_sots_system` 18/18, `test_carbon` 219/219 + 1.395 legacy, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **575/575**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111**; 0 archivos congelados mutados).

---

## 2026-12-01 (Parte 5) — Co-Training conjunto de las 15 clases (`66-dim`), Estudio Pareado (`32.400` enc.) y diagnóstico del cuello de botella `Cono 4`

- **Hallazgo:**
  1. Se completó el Co-Training conjunto (PPO `OBS_DIM=66` + Softmax Bandit de 4 factores: `kitEquipo`, `arquetipoRC`, `statSpread` a breakpoints RC, `ordenHabilidades` progresivo) en las **15 clases** (`200 iters × batch 256`), guardando los 15 pesos `ml/pesos/*.json` y fusionando los 15 builds en `ml/anima_builds.json` (`135 pts`: **`RC 39.3% · PS 27.4% · AG 20.0% · RS 13.3%`**).
  2. Al lanzar el Estudio Pareado de las 15 clases (`--clases15 --habs=ml`) aparecieron 3 bugs que se corrigieron de inmediato:
     - `crearPJCarbon()` (`core/motor_runtime.js`) condicionaba `resolverHabilidadesAnimaCarbon()` a `cfg.habilidadesAnima == null`, por lo que pasar `habilidadesAnima: "ml"` dejaba sin resolver el string y bloqueaba las habilidades compradas (`0.64 habs/c`, `17.9%` Sc).
     - `tieneEfectoBuffOUtilidad()` (`core/motor_runtime.js`) no listaba las nuevas flags `sim` de las 5 clases 1-12 (en especial Múltiple y Psiónico), dejando sus utilidades enmascaradas para el piloto ML.
     - `_habsComprables()` (`ml/rl_worker.js`) no filtraba `esHabilidadOcultaCarbon(h.id)`, colando `empacadora`, `garras_extensibles` y `pozo_de_manos` en `abilityOrders` y en `ml/anima_builds.json`.
  3. **Hallazgo crítico de diseño (`Cono 4` en ataques máximos enemigos):** una vez corregido el desbloqueo progresivo (`habs/c` sube a `1.32`, `reac/c = 2.71`), el Estudio Pareado de las 15 clases (`N=24`, `32.400` enc.) marca **`22.5%` Sc global** (`Sing 29.1% / 2-Ol 15.6%`) frente al `63.6%` previo por efecto directo del **`Cono 4` (`50%` por PJ extra)** en ataques máximos enemigos de Turno 3:
     - `4v4 Á1` (`84.8%` Sc) y `4v2 Á5` (`42.5%` Sc, solo 2 enemigos) siguen jugables.
     - `4v4 Á5` se desploma a **`1.4%` Sc** (`Sing 2.8% / 2-Ol 0.0%`) y `4v4 Á9` a **`6.0%` Sc**, porque 4 enemigos lanzando `Cono 4` de `345–405` daño en el mismo Turno 3 generan ~10 impactos AoE simultáneos (party wipe casi determinista).
     - **Balance entre clases y arquetipos:** pese al techo de mortalidad del `Cono 4`, **13 de 15 clases quedan en una banda de solo `4.2 pp` (`21.1%`–`25.3%`)** (`futurista 25.3%`, `aberrante 24.8%`, `velocista 24.4%`, `guardian 24.1%`, `cronomante 23.9%`, `multiple 22.7%`, `segador 22.5%`, `cazador 22.5%`, `destructor 22.4%`, `chaman 22.4%`, `fenix 22.2%`, `tormenta 21.3%`, `arquitecto 21.1%`; cola: `tejedor 19.3%`, `psionico 16.9%` → `18.1%` tras el fix de `tieneEfectoBuffOUtilidad`) y los **3 arquetipos RC quedan en empate estadístico** (`Vanguardia 22.5% · Duelista 22.5% · Estratega 22.2%`, `p > 0.15`).
- **Cambio:**
  - `core/motor_runtime.js`: `crearPJCarbon` resuelve `typeof specAnima === "string"` siempre (manteniendo arrays explícitos de test unitario); `resolverHabilidadesAnimaCarbon` acepta `clase` string u objeto; `_comprarHabilidadesAnima` filtra `esHabilidadOcultaCarbon`; `tieneEfectoBuffOUtilidad` incorpora todas las flags `sim` de las 5 clases nuevas.
  - `ml/rl_worker.js`: `_habsComprables` filtra `esHabilidadOcultaCarbon(h.id)`.
  - `ml/anima_builds.json` y `ml/pesos/*.json` (15 clases): limpiadas las 3 IDs ocultas (`empacadora`, `garras_extensibles`, `pozo_de_manos`) de `segador` y `aberrante`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/rl_worker.js`
  - `simulador/nuevo_sim_carbon/ml/anima_builds.json`
  - `simulador/nuevo_sim_carbon/ml/pesos/*.json` (15 clases, 66-dim)
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` 219/219, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` 575/575, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` 111/111; 0 archivos congelados mutados). Pendiente decidir con el usuario si recalibrar el `Cono 4` enemigo (daño/límite por ciclo) y relanzar el Co-Training ya con los fixes de `crearPJCarbon` y `tieneEfectoBuffOUtilidad`.

---

## 2026-12-01 (Parte 6) — Auditoría y arreglo integral del Psiónico + ataque máximo enemigo 50% área (`Cono 4`) / 50% único (siempre defendible)

- **Hallazgo:**
  1. **Ataque máximo enemigo:** se confirmó que `resolverAtaqueArea` → `resolverAtaque` ya permite defenderse de forma independiente a **todos** los PJs alcanzados (principal y extras al 50% de `Cono 4`, con Esquivar/Rebatir/Bloquear con escudo mediano+); faltaba aplicar el **50% de probabilidad de ser de área** (`Cono 4`) frente al 50% de objetivo único.
  2. **Psiónico (auditoría completa de todas las habilidades/pasivas + catálogo ML):**
     - `ml/piloto_runtime.js:obtenerCatalogoClase` heredaba `reglas.habilidadesAnima = "ml"` al construir el catálogo Á9, excluyendo `catalizacion`, `trance` y `gaslight_malo` de `cat.actions` y desalineando logits en `--habs=ml`.
     - `tieneEfectoBuffOUtilidad` tenía typo `posesionChill` en vez de `posesionDeChill` (dejando `Posesión de Chill` permanentemente bloqueada).
     - `aplicarDano` no actualizaba `ultimoDanoRecibido` (solo `danoDirecto`), dejando a `Gaslight Malo` ciego ante cualquier ataque de arma/habilidad.
     - `Potenciación Mental (AP)` escribía `potenciacionProf` sin que `resolverAtaque` lo consumiera nunca.
     - `Imbuido Psiónico` costaba AP/AS y solo imbuía al propio Psiónico en vez de al mejor aliado ofensivo con AS.
     - `Posesión de Chill` elegía al aliado con más PS (tanque) y no permitía lanzar habilidades del aliado gastando RC del Psiónico.
     - `Posesión`, `Pandemónium` y `Mando de los Quebrados` usaban `pj.dano` (`danoMax = 345` en enemigos reales) en vez de `danoUsual` (Posesión/Pandemónium) y `valoresEnemigo[0]` (daño básico en Mando); además `Posesión` borraba `Rabia` al auto-atacarse el último enemigo y su descuento `1 RC` vs Rabia + `-1 RC` de `Trance` no estaban reflejados en `_puedeUsarHabilidadTurno`.
     - `Trance` no aplicaba `-1 RC` a `Interferencia Neural` (debía costar `0 RC` en Trance), ni `Interferencia Neural`/`Potenciación`/`Control Mental`/`Posesión`/`Pandemónium` aplicaban la proficiencia Celestial `MEN` (`statPlus`).
     - `elegirUtilidadCarbon` no tenía prioridades para ninguna utilidad del Psiónico (dejando al teacher heurístico / BC sin usarlas).
- **Cambio:**
  - `systems/sots/habilidades/kits/carbon_extra.js`: `imbuido_psionico` ajustado a `coste: { as: 1, rc: 1 }` y `sim: { imbuir: { danoExtra: 50, tipo: "psiquico" }, imbuidoAliado: true }`.
  - `core/motor_runtime.js`: `probMaxAreaEnemigo = 1/3` (`33%` área `Cono 3` = `40%` por PJ extra / `67%` único, siempre defendible) en ataques máximos enemigos; registro de `ultimoDanoRecibido` en `aplicarDano`; consumo de `potenciacionProf` en `resolverAtaque`; proficiencia Celestial `MEN` en habilidades/defensas de Psiónico; `Interferencia Neural` a `0 RC` en Trance + contador `habilidadesUsadas`; `Imbuido Psiónico` y `Posesión de Chill` sobre el mejor aliado ofensivo (con gasto de RC del Psiónico para habilidades aliadas); `Posesión` (`danoUsual`, conserva Rabia), `Catalización` (3 ramas: `-40 PS`, `-20 AG`, `-1 RC máx`), `Gaslight Malo` (menor RS con Rabia), `Mando de los Quebrados` (`valoresEnemigo[0]`), `Pandemónium` (`Circular 4/5` + Voluntad pasiva + `danoUsual`), `Exhalación Psíquica` multi-aliado y prioridades tácticas en `elegirUtilidadCarbon`.
  - `ml/piloto_runtime.js`: `obtenerCatalogoClase` siempre con `habilidadesAnima: null`; `_puedeUsarHabilidadTurno` sincronizado con descuento `1 RC` vs Rabia, `-1 RC` Trance y gates de `catalizacion`, `gaslight_malo`, `control_mental`, `posesion_de_chill`, `imbuido_psionico`.
  - Re-coentrenado `psionico` (`120 iters × batch 256`, `Val(300)` `Heur 13.9% | Prev 14.8% → New 19.6% [+5.7 pp]`).
  - **Impacto en Estudio Pareado (`16.200` enc., `--clases15 --habs=ml`, ataque máximo `33% Cono 3`):**
    - **Psiónico:** `Sc 16.9% → 24.2% (+7.3 pp)` · **`Á9 4.4% → 17.8% (#3/15)`** · `daño/c 46.29 → 141.11 (3.0×)` · `habs/c 0.00 → 2.07` · `RC gast/c 0.51 → 3.41` · `reac/c 3.79 → 4.18`.
    - **Global 15 clases:** media `27.3%` (`Vang 27.8% · Duel 27.4% · Estr 26.7%`, `Sing 34.9% / 2-Ol 19.8%`), spread completo de las 15 clases reducido a **`6.6 pp` (`23.2%`–`29.8%`)**.
    - A/B diagnóstico: `habs=default` (todas las habilidades desbloqueadas) marca **`48.2%` global** (`4v4 Á5 Sing 55.6%`, `4v4 Á9 Sing 56.7%`, `5v5 Á9 56.7%`) vs `27.3%` con `--habs=ml` (`1 pt/Ánima, ★ = 2`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/kits/carbon_extra.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/pesos/psionico.json`, `ml/anima_builds.json`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (+9 regresiones `37.3b`)
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` 219/219, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **584/584**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` 111/111; 0 archivos congelados mutados).

---

## 2026-12-02 — Co-Training conjunto v2 (15 clases, 66-dim PPO + Bandit 4 factores), fix crítico `expandirTurnosBoss` y auditoría de utilidades de las 4 clases nuevas

- **Hallazgo:**
  1. **Auditoría previa al Co-Training (`multiple`, `tejedor`, `fenix`, `arquitecto`):**
     - Typo `h.sim.jardinSeda` vs `jardinDeSeda` en `tieneEfectoBuffOUtilidad` (`motor_runtime.js:6585`), dejando a `Jardín de Seda` fuera de heurística y máscara ML. Además faltaban 4 claves en la whitelist (`trampaDeTarantula`, `ascuasAlRecibir`, `trampolin`, `ring`).
     - `elegirUtilidadCarbon` no tenía prioridades tácticas para ninguna utilidad de `Múltiple`, `Tejedor`, `Fénix` ni `Arquitecto-F` (causa del `0.05 habs/c` previo de Múltiple).
  2. **Bug crítico en combates de Jefe (`grupo/batallaGrupo.js`):** `expandirTurnosBoss()` se reaplicaba en cada ciclo sobre el array `orden` ya expandido (`orden.slice().sort(...)`), multiplicando exponencialmente los turnos del jefe por ciclo (`4 → 29 → 83 → 245 → 731…`) hasta colgar episodios largos (`A9_5v1_boss`).
  3. **Validación y extracción en `ml/train_pilotos.py --cotrain`:** `val_eps` no aplicaba `habs_mode="progressive"` (evaluaba `best_weights` con todas las habilidades en vez de progresivo) y la extracción CRN final usaba solo `24` episodios (alta varianza).
- **Cambio:**
  - `grupo/batallaGrupo.js`: deduplicación por `Set` antes de `expandirTurnosBoss()` en cada ciclo + tope de seguridad `256`.
  - `core/motor_runtime.js`: corregido `jardinDeSeda` + 4 hooks whitelisteados en `tieneEfectoBuffOUtilidad`, prioridades tácticas en `elegirUtilidadCarbon` para las 4 clases nuevas y marca `usadas[util.id]` antes de ejecutar en `_turnoCarbonAccionesInterno` (evita bucles con utilidades gratuitas).
  - `ml/piloto_runtime.js`: gates de máscara legal para `jardin_de_seda`, `combustion` y `combustion_pura`.
  - `ml/train_pilotos.py`: en `--cotrain`, `val_eps` decorado determinísticamente con candidatos del espacio progresivo (`kits × arquetipos × statSpreads × abilityOrders`) y extracción CRN ampliada de `24 → 120` episodios por combinación.
  - **Re-Co-Training completo de las 15 clases** (`200 iters × batch 256`, `h1=h2=96`, `--cotrain --force-overwrite`, ataque máximo enemigo `33% Cono 3`):
    - **15/15 clases superaron a la heurística** en `Val(300)` progresivo (`+1.2 pp` a **`+13.2 pp`**; `cronomante 24.4% → 37.6%`, `multiple 16.5% → 28.4% [+11.9 pp, +13.9 pp vs prev]`, `velocista 20.7% → 28.7%`, `tormenta 18.7% → 26.0%`).
    - **Reparto óptimo de Ánima en `ml/anima_builds.json` (135 pts):** **`RC 37.0% (50) · RS 23.0% (31) · PS 22.2% (30) · AG 17.8% (24)`** (0 stats muertos, `Full PS` no gana en ninguna clase).
  - **Estudio Pareado CRN 15 clases (`N=24`, `32.400` encuentros, `--clases15 --inv=ml --kit=ml --habs=ml`):**
    - **Global:** `27.3% → 38.4% (+11.1 pp)` (`Vanguardia 39.5% · Duelista 38.4% · Estratega 37.3%`; `Sing 46.0% / 2-Ol 30.9%`; `4v4 Á1 88.1%`, `4v4 Á5 14.5%`, `4v4 Á9 48.3%`, `5v5 Á9 53.9%`).
    - **12 de 15 clases en banda de `5.4 pp` (`33.3%`–`38.7%`)**; arriba: `multiple 52.8% (Á9 81.3%, 463.3 daño/c)`, `cronomante 44.6%`, `velocista 44.5%`.
    - **Benchmark `ml/test_pilotos_ml 20` (3.200 batallas):** `Heur 14.8% → ML 54.4% (+39.6 pp)`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`, `ml/train_pilotos.py`, `ml/anima_builds.json`, `ml/pesos/*.json` (15 clases + `_resumen_entrenamiento.json`)
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (+6 regresiones Sección 38)
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` 219/219, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **590/590**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111**; 0 archivos congelados mutados).

---

## 2026-12-02 (Parte 2) — Análisis de Arquetipos por Clase e Impacto CRN de la Iniciativa (3.000 batallas)

- **Hallazgo:**
  1. **Arquetipos RC (`32.400` encuentros pareados, `10.800` por arquetipo):**
     - **Global:** `Vanguardia 39.51% ± 0.92` · `Duelista 38.44% ± 0.92` (`−1.06 pp, p=0.0006`) · `Estratega 37.34% ± 0.91` (`−2.17 pp, p<0.0001`).
     - **Por Ánima (`Á1 / Á5 / Á9`):** Vanguardia `48.3 / 24.5 / 45.7%`, Duelista `47.8 / 23.4 / 44.1%`, Estratega `47.2 / 23.2 / 41.6%`.
     - **Elección por clase:** Co-Training eligió `10 Vanguardia · 4 Duelista · 1 Estratega`; en el Estudio Pareado gana `10 Vanguardia · 2 Duelista (Múltiple, Cazador) · 3 Estratega (Chamán, Psiónico, Aberrante)`. Vanguardia domina al generar `+1.86 RC/c` pasivamente frente a `+1.18` (Duelista) y `+0.82` (Estratega, que paga acciones para Sintonizar).
  2. **Experimento CRN de Iniciativa (`600` combates pareados × 5 escenarios = `3.000` batallas, `contadorIniciativa` intacto, tiradas de VOL sobreescritas limpiamente en el wrapper):**
     - **Individual (solo 1 PJ objetivo, resto aleatorio):** `1.º absoluto 67.2%` (`Á9 67.5%`, `50.0%` vivo) vs `Normal 63.7%` vs `Último absoluto 62.5%` (`Á9 57.5%`, `47.3%` vivo) → **`+4.7 pp` global (`+10.0 pp` en Á9; `+8.3 pp` en 3v3, `+9.2 pp` en 4v6)**.
     - **Por bando completo:** `Todo el equipo PJ 1.º: 74.3%` (`Á5 49.5%`, `64.0%` vivo) vs `Normal: 63.7%` vs `Enemigos 1.º: 55.7%` (`Á5 20.0%`, `42.3%` vivo) → **`+18.7 pp` global (`+29.5 pp` en Á5; `+23.3 pp` en 3v3, `+21.7 pp` en 4v4)**.
     - **Tiradas naturales (`NORMAL`, `N=600`):** los enemigos abrieron el combate en **`449/600` (`74.8%`)** de las partidas; cuando un PJ abrió (`151/600`), el WR fue **`73.5%`** frente a **`60.4%`** cuando abrió un enemigo (`+13.1 pp`). Mitad superior del orden: `69.2%` vs mitad inferior `60.9%` (`+8.3 pp`).
- **Archivos:**
  - `BITACORA.md` (script temporal de análisis en `%TEMP%/opencode/est_iniciativa.js`)
- **Veredicto:** Datos consolidados para la ponderación estratégica y decisiones de diseño del TFG (iniciativa enemiga, brecha de Estratega, valle de Ánima 5 y outlier de Múltiple).

---

## 2026-12-03 — Atributos completos PJ/Enemigo, Carga + Equipo libre (`Armas.md`), Targetting por PS, 5 Variantes de Enemigo, Fixes de Múltiple/Vanguardia y Co-Training v3 (400 iters × 15 clases + Successive Halving CRN)

- **Hallazgo y decisiones aplicadas:**
  1. **Atributos completos (`nivel = anima + 1`, TEC incluido):** PJs pasan de atributos fijos a `3` a presupuesto real `27 + anima` (`Á0=27, Á1=28, Á5=32, Á9=36`, con `TEC = tecDeAZCarbon(anima)` incluido y stat Celestial maximizado); Enemigos pasan de `7 × DES` a su presupuesto real `AZ20.at` (`14/18/22/27..46`).
  2. **Tiradas de Stat Celestial (`statPlus`, éxito en `3+`)** cableadas en las 15 clases (`FUE/AGI/CON/VOL/MEN/CAR`) para iniciativa (`VOL+`), defensas (`esquivar/rebatir/resistir/interferencia`), enfrentadas y ataques celestiales.
  3. **Especialista / Estratega:** `sintonizarAP` subido de `5 → 6 RC`.
  4. **Carga y Equipo Libre (`Armas.md`):** `Carga = 3 + FUE` (`3 + 2×FUE` para clases `FUE+`: Destructor, Arquitecto-F, Tejedor). Armaduras peso `1/3/6/9 → 30/50/80/120 RS`; Escudos peso `1` (proyectiles), `3` (áreas proyectadas), `6` (proteger aliado 1×/ciclo), `9` (`+30 RS` al bloquear); Armas peso `1/3/6/9 → 6/7/9/12` grados (`10/15/20` BAS/AGR/CRIT, mín. 1 máx. 6/categoría) con los **14 tipos de `Armas.md`** (`repeticion`, `precision_rango`, `dispersion`, `detonacion`, `alcance_manual`, `marcial`, `precisa_cac`, `curva`, `guardia`, `duelo`, `latigo`, `asta`, `doble`, `lastre`). Armas a distancia saltan targetting, `+10%` flanqueo, `−1` éxito, proyectil (solo bloqueable con escudo `peso ≥ 1`; áreas solo con `peso ≥ 3`).
  5. **Regla de Targetting por PS:** ataques CAC contra objetivos por debajo del de mayor PS reciben desventajas crecientes por rango (`0, 1, 2…`; `látigo` reduce en 1; rango la ignora).
  6. **5 Variantes Equiprobables de Enemigo (20% c/u en `crearEquipoAZ`):** `basico`, `rango` (`−1` éxito, desv. en defensa, ataca al más frágil, sin daño máx.), `light` (`−20% PS, +10% AG, AGI=TEC`), `heavy` (`+30% PS, −20% AG, CON=FUE=TEC`), `area` (`AP` = daño usual en `Circular 1`, sin daño máx.).
  7. **Tabla `AZ20` suavizada** linealmente entre `AZ1 (300/175/200/130/220)` y `AZ20 (600/325/380/255/520)` eliminando el escalón `AZ1→AZ5` (`AZ5: 365/205/240/155/285`) sin tocar `DES`, `RC`, `Atributos` ni `AZ1`/`AZ20`.
  8. **Múltiple y Vanguardia:** eliminada la conversión a `AP` en `Armada` (las copias mantienen su `AS` natural con el arma equipada); corregida `Forma Trinaria` (golpes al original entran completos, golpes a copias capan a `60`, áreas golpean al original + cada copia alcanzada por `probArea`); `Vanguardia` solo gana RC al recibir daño o `Bloquear` (nunca al `Esquivar`/`Desviar`/`Bucle` sin daño).
  9. **Co-Training v3 (`OBS_DIM = 72`, `400 iters × batch 256` = ~1.54M episodios, Successive Halving CRN 2 etapas `16×40 → 6×120` + Coordinate-Descent Polish):**
     - **15/15 clases ganan holgadamente a la heurística** en `Val(300)` progresivo (`+4.7 pp` a **`+21.2 pp`**: `cronomante 49.6→70.8%`, `multiple 45.2→65.0%`, `futurista 42.7→62.1%`, `psionico 52.5→70.6%`).
     - **Reparto de Ánima (`ml/anima_builds.json`, 135 pts):** **`RC 34.8% (47) · AG 30.4% (41) · PS 17.8% (24) · RS 17.0% (23)`**; equipos Carga-legales reales (`Destructor` y `Arquitecto` eligen `A3/E0/W9 curva`, `Tejedor` `A6/E6/W1 guardia`, resto dividido entre `A6/E1/W1 duelo` y `A1/E0/W6 curva`); Co-Training eligió `7 Duelista · 7 Vanguardia · 1 Estratega`.
  10. **Estudio Pareado CRN 15 clases (`32.400` enc., `--clases15 --inv=ml --kit=ml --habs=ml`):**
      - **Arquetipos RC en empate estadístico (`0.76 pp` total):** `Duelista 84.2% ± 0.69` · `Vanguardia 83.9% ± 0.69 (p=0.423)` · `Estratega 83.4% ± 0.70 (p=0.174 vs Vang)`; ganadores por clase `8 Duelista · 4 Vanguardia · 3 Estratega`.
      - **Valle de Á5 eliminado:** `3v3` `98.8 / 90.1 / 89.4%`, `4v4` `99.8 / 90.2 / 94.4%`, `5v5` `99.4 / 93.0 / 96.9%`.
      - **14/15 clases en banda de `6.5 pp` (`79.7%`–`86.2%`):** `Arquitecto-F #2 (86.2%)`, `Destructor #5 (85.1%)`, `Múltiple` baja de `463.3 → 177.6 daño/c` (`91.9%`).
      - **Media global:** **`83.8%`** (`Sing 87.7% / 2-Ol 80.0%`), dejando margen limpio para subir uniformemente `AZ20` si se desea anclar la curva lisa exactamente en `~65%`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/datos/amenazas.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `core/motor_util.js`
  - `simulador/nuevo_sim_carbon/grupo/batallaGrupo.js`, `grupo/equipo.js`, `az/tablas.js`
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/kits/carbon_extra.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/estudio_pareado.js`, `ml/anima_builds.json`, `ml/pesos/*.json` (15 clases + `_resumen_entrenamiento.json`)
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (Secciones 39, 40 y 41 → **658/658**), `test_carbon.js`, `test_az.js`
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` 219/219, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **658/658**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111** [`Heur 42.2% → ML 61.4%`]; 0 archivos congelados mutados).

---

## 2026-12-03 (Parte 2) — Checkpoint `42d5f9e`, reversión de Vanguardia a on-targeting, fixes `<1 habs/c` (Aberrante/Destructor/Segador), Co-Training 100% Free-Form sin presets (450 iters × 15 clases) y calibración `AZ20_70B` (~70–75%)

- **Hallazgo y cambios:**
  1. **Commit + push checkpoint (`42d5f9e`):** subido el bloque anterior a `origin/main` (`40` archivos).
  2. **Reversión de Vanguardia a on-targeting:** restaurada la llamada a `acumularRCVanguardia(def, reglas)` antes de resolver la defensa (gana `+1 RC` al ser objetivo enemigo, impacte o no), con tests actualizados en `test_carbon.js` y `test_nuevos_fixes.js`.
  3. **Auditoría y fixes de las clases con `<1 habs/c` (`Aberrante`, `Destructor`, `Tejedor`, `Segador`):**
     - `tieneEfectoBuffOUtilidad` (`core/motor_runtime.js`) ocultaba `pozo_afligidor`, `rabia_descontrolada`, `hambre_espectral` y `psicopompo` por no aceptar `sim.terror`, `sim.erosion`, `sim.curacion === true` booleano ni `h.utilidad === true`. Corregido + wired ejecución real + desbloqueado `pozo_protector` en `piloto_runtime.js`.
     - Propagación de `curva` (`+1` objetivo) y `dispersion` (`+2` objetivos) extendida a habilidades con `perfilArma: true` para que nunca sean inferiores a `ATK_NORMAL`.
  4. **Co-Training 100% Free-Form tipo Jugador (CERO presets) en `ml/rl_worker.js` + `ml/train_pilotos.py` + `core/motor_runtime.js`:**
     - **9 bandits independientes por nivel de Ánima (`a1..a9 ∈ {ps, ag, rs, rc}`)** (`4^9 = 262.144` combinaciones).
     - **Creación atómica de equipo respetando Carga (`3+FUE` / `3+2×FUE`):** pesos libres `armaduraPeso/escudoPeso/armaPeso ∈ {0,1,3,6,9}`, los **14 tipos de `Armas.md`**, grados `(gBas, gAgr, gCrit)` con hill-climbing entero grado a grado (`1..6`), tipo de daño (`cortante/contundente/perforante`) y `atrSecundario` libre (con auto-asignación de `FUE` para Carga dentro de `27+anima`).
     - **Habilidades progresivas sin listas prefijadas:** 1 score EMA por habilidad comprable decodificado legalmente a través de los gates T1/T2/T3 (`1 pt`, `★=2`, `⟳`).
     - **Extracción:** Successive Halving CRN en 2 etapas (`16×40 → 6×120`) + **Full Atomic Coordinate-Descent Polish** (arquetipo, pesos de equipo, 14 tipos de arma, hill-climb de grados, tipo de daño, los 9 slots de Ánima uno a uno, atributo secundario y swaps de habilidades).
     - **Entrenamiento:** **`450 iters × batch 256`** (~**1,73M episodios** totales en las 15 clases).
     - **Diversidad emergente sin precedentes (`ml/anima_builds.json`):**
       - **Ánima (135 pts):** **`RC 31.9% (43) · AG 24.4% (33) · RS 24.4% (33) · PS 19.3% (26)`** *(todos los stats entre 19% y 32%)*.
       - **Arquetipos elegidos en Co-Training:** **`7 Estratega · 5 Vanguardia · 3 Duelista`**.
       - **10 tipos de arma distintos elegidos de `Armas.md`:** `desarmado (4)`, `curva (2)`, `guardia (2)`, `precision_rango (1)`, `repeticion (1)`, `dispersion (1)`, `precisa_cac (1)`, `marcial (1)`, `asta (1)`, `alcance_manual (1)`.
  5. **Calibración `AZ20_70B` (curva suave con `DANO_USUAL_MAX_CARBON = 270` y todas las celdas fijas del autor intactas):**
     - `AZ1: 315/185/200 (130/220)` · `AZ5: 395/225/245 (160/295)` · `AZ9: 470/260/290 (190/370)` · `AZ20: 665/360/410 (270/560)`.
     - **Estudio Pareado CRN 15 clases (`32.400` enc., `--clases15 --inv=ml --kit=ml --habs=ml`):**
       - **Global:** **`75.3%`** (`Sing 80.2% / 2-Ol 70.4%`); **`3v3` `80.3 / 81.9 / 79.8%`**, **`4v4` `85.8 / 86.5 / 88.4%`** (curva completamente plana Á1→Á5→Á9, cero valle!).
       - **Arquetipos RC (`1.32 pp` de punta a punta):** `Vanguardia 75.8%` · `Duelista 75.6% (p=0.47, empate)` · `Estratega 74.5%`; ganadores por clase `7 Duelista · 7 Vanguardia · 1 Estratega`.
       - **12/15 clases en banda de `7.7 pp` (`70.0%`–`77.7%`)**; arriba `futurista 81.3%`, `chaman 84.4%`, `arquitecto 88.5%` (combo emergente `Armadura 9 +120 RS` + `Tuneladora`).
       - **Uso de habilidades tras los fixes:** `Aberrante 0.46→1.28 habs/c`, `Segador 0.88→1.53 habs/c`, `Arquitecto-F 0.40→0.99 habs/c`, `Destructor 0.61→0.81 habs/c` (con arma de `repeticion` dando AS extra gratis), `Velocista 1.00 habs/c`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/datos/amenazas.js`, `core/motor_runtime.js`, `grupo/equipo.js`
  - `simulador/nuevo_sim_carbon/ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/estudio_pareado.js`, `ml/anima_builds.json`, `ml/pesos/*.json` (15 clases + `_resumen_entrenamiento.json`)
  - `simulador/nuevo_sim_carbon/test_az.js`, `test_carbon.js`, `test_sots_system.js`, `test_ttrpg_metricas.js`, `test_nuevos_fixes.js` (Sección 42 → **671/671**)
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **671/671**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111** [`Heur 31.8% → ML 60.7%, +28.9 pp`]; 0 archivos congelados mutados).

---

## 2026-12-03 (Parte 3) — Corrección de reglas exactas: Armadura RS (`×2` no físicos), Proficiencia/Penalización sin modificar dados, Desarmado `≤12`, Segador `AGI+`, Armas (`Dispersión 20%` / `Asta` / prioridad por vida efectiva), y `maxAATurno` por Carga

- **Hallazgo y cambios:**
  1. **Armadura libre (`core/motor_runtime.js:crearPJCarbon`):** corregido bug `×9` que sumaba el pool de armadura a cada tipo de daño; ahora reparte su RS entre los 9 tipos exactamente igual que la RS del Ánima (`repartirRSCarbon`, `1:1` físicos / `×2` no físicos). Esto explica por qué `Arquitecto-F` (`A9`) marcaba `88.5%`: tras el fix baja a `53.1%` (en línea con el resto).
  2. **Daño desarmado (`danoDesarmadoPorStatCarbon`):** tope estricto en `12 FUE` (`[50, 60, 60]`, sin extrapolación >12).
  3. **Segador:** `STAT_CELESTIAL_CARBON.segador` corregido de `CAR` → **`AGI`** (y prioridad de atributos alineada a `AGI`).
  4. **Proficiencia y Penalización (`tirar`):** Proficiencia otorga **`+1` éxito asegurado sin modificar dados** (ya no convierte 3s en éxitos); Penalización resta **`−1` éxito sin quitar dados**. También corregido un bug en `defensaParcialResta` (`<=` + `Math.max(1, ...)`) cuando el atacante ganaba un empate de éxitos por seises.
  5. **Armas y Prioridad de Targetting:**
     - `Dispersión`: propagación reducida de `45%` → **`20%`** por enemigo extra.
     - `Asta`: `+10%` flanqueo base + `+5%` flanqueo adicional tras atacar.
     - Prioridad de ser impactado (`vidaEfectivaTargetCarbon` + `ordenarPrioridadImpactoCarbon`): cuenta **PS + RS** (vida efectiva) y **todas las armas de rango, `asta` y `látigo` bajan 1 tier** la prioridad de ser impactado independientemente de la vida (tanto en `elegirRivalGeometrico` como en `desventajasTargettingCarbon`).
  6. **Máximo de Acciones Adicionales (AA) por Carga (`maxAATurnoDe`):** peso equipado `0–1 → 3 AA`, `≤ 50% Carga → 2 AA`, `> 50% Carga → 1 AA` (+ Hiperactividad/bonos).
  7. **`ml/train_pilotos.py`:** añadido desempate ligero (`−0.002`) en polish para `MEN`/`CAR` no celestiales.
  8. **Diagnóstico inmediato (`estudio_pareado 12`, `16.200` enc. con pesos viejos entrenados bajo el bug `×9`):** global `43.4%` (`Vang 43.8% · Duel 43.5% · Estr 42.9%`, empate `p=0.16`; `4v4 Á1 23.3% / Á5 51.1% / Á9 74.8%`); `ml/test_pilotos_ml 20` marca **`Heur 33.7% → ML 69.3% (+35.6 pp)`**.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `ml/train_pilotos.py`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (Sección 43 → **680/680**), `test_carbon.js`
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **680/680**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111**; 0 archivos congelados mutados).

---

## 2026-12-03 (Parte 4) — Fixes Futurista/Aberrante/Vuelo, calibración `FLAT_E` `AZ20` y Co-Training Free-Form v5 (`400 iters × 15 clases`)

- **Hallazgo y cambios:**
  1. **Futurista (`tienePiezaMenEnTECCarbon`):** `MEN` solo sustituye a `TEC` cuando la pieza `telemetria_avanzada` está desbloqueada y equipada/activa (o bajo `buffs.menEnTEC`/`trance`); sin ella el Futurista usa su `TEC` normal.
  2. **Aberrante:** eliminado `usaCONenTEC` de `tentaculos`, `motor_runtime.js` y `grupo/equipo.js`; ahora ataca con `TEC` y conserva `desarmadoQuimicoCON` (CON solo para el daño desarmado de Tentáculos).
  3. **Vuelo / Levitación (`unidadVuelaCarbon`):** inmunidad total a **Terreno Difícil** (ignora escrituras de `Creación de Terreno`/`Ring`/`Rotonda`/`Jardín de Seda`, anula penalización `−25%` flanqueo / `Cinta Transportadora` / foco de Terreno Difícil, y despegar limpia `enTerrenoDificil`).
  4. **Calibración `FLAT_E` `AZ20` (`DANO_USUAL_MAX_CARBON = 270`, celdas fijas del autor intactas):** tras corregir el bug `×9` de armadura, se ajustó `AZ1` a `185/110/200 (130/220)` con rampa suave (`pow=0.90`) hasta `AZ20` `740/390/430 (270/600)` (`AZ5: 320/180/255 [165/315]`, `AZ9: 440/240/305 [195/395]`, fraccionales `60/40`, `105/65`, `145/90`).
  5. **Co-Training 100% Free-Form v5 (`400 iters × batch 256`, `OBS_DIM=72`, Successive Halving CRN + Full Atomic Polish):**
     - **15/15 clases superaron tanto a la heurística como a los pesos anteriores** en `Val(300)` progresivo (`+3.2 pp` a **`+17.5 pp`**: `segador +17.5 pp`, `velocista +14.7 pp`, `cronomante +12.2 pp`, `chaman +11.9 pp`, `tejedor +10.8 pp`, `destructor +10.6 pp`).
     - **Equilibrio áureo de los 4 stats de Ánima (135 pts, 0 presets):** **`PS 29.6% (40) · RC 27.4% (37) · AG 21.5% (29) · RS 21.5% (29)`**.
     - **Fin de la monocultura de armadura (tradeoff real con `maxAA` por Carga):** `A0 (8) · A1 (4) · A3 (1) · A6 (2) · A9 (0)`, con combinaciones tácticas variadas (`Arquitecto-F` eligió **`E9` Escudo peso 9**, `Destructor` `E3 + W9 guardia`, `Tejedor` `E3 + W9 curva`, `Fénix` `A1/W1 peso 2 → 2 AA/t`).
  6. **Estudio Pareado CRN 15 clases (`32.400` enc., `--clases15 --inv=ml --kit=ml --habs=ml`):**
     - **Global:** **`74.1%`** (`1 Combate 78.7%` / **`2 Oleadas 69.5%`**); `4v4` `98.4 / 85.3 / 84.9%`, `3v3` `96.2 / 84.2 / 79.1%`, `5v5` `96.3 / 87.4 / 89.2%`.
     - **Arquetipos RC (`1.72 pp` de punta a punta):** `Vanguardia 74.8%` · `Duelista 74.4% (p=0.257, empate)` · `Estratega 73.1%` (`7 Vanguardia · 6 Duelista · 2 Estratega` por clase).
     - **14 de 15 clases en banda de solo `8.1 pp` (`69.6%`–`77.7%`):** `Fénix 77.7%`, `Futurista 77.1%`, `Segador 77.1%`, `Arquitecto-F 76.2%`, `Cronomante 75.7%`, `Velocista 75.6%`, `Tejedor 72.8%`, `Aberrante 72.3%`, `Destructor 71.4% (1.56 habs/c!)`, `Chamán 71.1%`, `Tormenta 71.0%`, `Psiónico 71.0%`, `Guardián 70.8%`, `Cazador 69.6%`; arriba `Múltiple 81.9% (Á9 93.1%)`.
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/datos/amenazas.js`, `systems/sots/habilidades/carbon_ops.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `grupo/equipo.js`
  - `simulador/nuevo_sim_carbon/ml/train_pilotos.py`, `ml/anima_builds.json`, `ml/pesos/*.json` (15 clases + `_resumen_entrenamiento.json`)
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (Sección 44 → **691/691**), `test_carbon.js`, `test_az.js`, `test_sots_system.js`, `test_ttrpg_metricas.js`
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **691/691**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111** [`Heur 51.5% → ML 86.4%, +34.9 pp`]; 0 archivos congelados mutados).

---

## 2026-12-03 (Parte 5) — 7 Variantes Enemigas (`+elemental`, `+controlador`), 3 Perfiles RS físicos, Jefes `3/4/5v1` (`bossKitCarbon`), Escuadra Mixta, 3 Oleadas + Descanso Corto, Co-Training v6 (`G=16`, 6.400 genomas/clase + Block-Polish + Held-Out CRN)

- **Hallazgo y arquitectura (`@heavy`):**
  1. Se generaron logs completos sin truncar de 8 combates (`docs/logs_combate_15clases.md`, `4.026` líneas, 15 clases × 2 apariciones exactas).
  2. La auditoría estadística y de cobertura detectó 2 cuellos de botella en v5: (a) solo `400` genomas distintos explorados en 400 iters + `+6–10 pp` de *winner's curse* al hacer ~75 comparaciones greedy sobre los mismos 120 CRN; (b) puntos ciegos en `tipoDano`, RS `×2` no física, Vuelo/Terreno Difícil, `MEN`/`VOL`, escuadras mixtas, jefes solo `3/4/5v1` en `estudio_pareado` y desgaste de 3 combates.
- **Cambio:**
  - **Motor (`core/motor_runtime.js`, `grupo/equipo.js`, `az/tablas.js`):**
    - **`VARIANTES_ENEMIGO_CARBON` (5 → 7 equiprobables):** añadidas **`elemental`** (daño no físico fuego/hielo/arcano, `esHechizo` `MEN`/`VOL`, `40%` `areaInvocada` bloqueable solo con Vuelo) y **`controlador`** (`psiquico`, aplica `enTerrenoDificil` a PJs en tierra ignorando voladores + EE de control `paralisis/aturdimiento/terror`).
    - **`PERFILES_RS_ENEMIGO_CARBON` (3 perfiles físicos preservando `rsTotal` exacto):** `acorazado` (`+30% perf / -30% cont`), `oseo` (`+30% cont / -30% cort`), `agil_piel` (`+30% cort / -30% perf`).
    - **`crearEquipoMixtoAZ`** (1 Líder `AZ+2` + Esbirros equilibrando presupuesto) y **`aplicarDescansoCortoCarbon`** (`+50%` PS faltantes, `100%` AG, `RC ≥ rcInicial`, limpia EE/Terreno Difícil sin revivir caídos).
    - **Jefes `3/4/5v1` (`bossKitCarbon`):** conserva `escalarBossParaGrupo` (`1+floor(N/2)` PS/AG/EE, `ceil(N/2)` iniciativas, `recup = 10%` AG escalado) y rota cada 3.º turno hechizo arcano de `areaInvocada` + Terreno Difícil.
  - **Pipeline ML y Evaluación (`ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/estudio_pareado.js`):**
    - `rl_worker.js` soporta `ep.mixta`, `ep.oleadas3` (`descansoCorto`), `ep.bossKit` y devuelve `ep_scores[]`.
    - `train_pilotos.py`: **`G = 16` mini-lotes por iteración (`6.400` genomas/clase en 400 iters, 96.000 genomas totales)**, pool Ánima ampliado (`+Á2/Á4/Á8`), buckets `mixta` + `3-oleadas` + `boss`, **Block-Move Polish** (`±3 RC`, saltos `3/2/1 AA`, resamples `w_peso × grados`) y **Held-Out CRN Gate (`240` eps frescos, `mean_diff - 1.0·SE > 0`)**.
    - `estudio_pareado.js` ampliado de 10 → **15 formatos** (`+3v1_boss`, `+4v1_boss`, `+5v1_boss`, `+4v4_mixta`, `+4v4_3ol`).
  - **Resultados Co-Training v6 (`400 iters × 15 clases`, `G=16`) + Estudio Pareado 15 formatos (`32.400` enc.):**
    - **Validación del Held-Out Gate:** detectó y revirtió sobreajuste en **`13/15` clases** (solo `2/15` aceptadas tras superar `+1.0 SE` en semillas nuevas).
    - **Equilibrio 4-stat Ánima (135 pts):** **`PS 28.9% (39) · RS 26.7% (36) · AG 22.2% (30) · RC 22.2% (30)`**; Arquetipos elegidos **`6 Vanguardia · 5 Duelista · 4 Estratega`**; 3 tipos de daño físico representados (`6 cort · 6 cont · 3 perf`).
    - **Estudio Pareado 15 formatos (`32.400` enc.):** Global **`75.0%`** (`Vanguardia 76.0% · Duelista 75.5% [p=0.085] · Estratega 73.5%`); **Jefes `3v1_boss 75.0%` · `4v1_boss 78.7%` · `5v1_boss 70.4%`** (`Á9 54–63%`); `4v4_mixta 94.0%` · `4v4_3ol 85.9%`; 13/15 clases en `70.0%–79.7%`.
- **Archivos:**
  - `docs/logs_combate_15clases.md`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `grupo/equipo.js`, `az/tablas.js`
  - `simulador/nuevo_sim_carbon/ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/estudio_pareado.js`, `ml/anima_builds.json`, `ml/pesos/*.json` (15 clases + `_resumen_entrenamiento.json`)
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (Sección 45 → **713/713**)
  - `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **713/713**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 20` **111/111** [`Heur 51.7% → ML 75.6%`]; 0 archivos congelados mutados).

---

## 2026-12-04 — Ataque Zonal (`AS` o `20 AG` → criatura adyacente con éxitos restantes) en motor, heurística y piloto ML

- **Cambio:**
  - `core/motor_runtime.js`:
    - `zonalCarbon`: consume `AS` si está libre, y si no permite pagar **`20 AG`** (`costeZonalAG * multCosteAturdCarbon`).
    - Nuevos `puedeAtaqueZonalCarbon` y `ejecutarAtaqueZonalCAC`: para ataques CAC contra `≥ 2` enemigos vivos, cuesta **`AS` o `20 AG`** (gratis para Segador con `corte_del_segador`) y golpea al primario + **1 criatura adyacente** (`+1` con arma `curva`, `bonusZonal: 1`) usando los **éxitos restantes** tras `bloquear/desviar/rebatir/resistir` (`esquivar` no reduce el pool). Cableado en la heurística `turnoCarbonAcciones`.
  - `ml/piloto_runtime.js` y `ml/rl_worker.js`: añadida la acción aprendible **`ATK_ZONAL`** al final del catálogo (`100%` retrocompatible con pesos guardados por mapeo por nombre sin desplazar logits) y soporte en el teacher BC.
  - `test_nuevos_fixes.js`: añadida Sección 46 (+14 aserciones → **`727/727`**).
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` 220/220, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **727/727**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 10` **111/111** [`Heur 52.5% → ML 76.8%`]; 0 archivos congelados mutados).

---

## 2026-12-04 (Parte 2) — Auditoría desde logs reales: 16 fixes de fidelidad SOTS 0.14 + Logs de combate extensivos auditables (`docs/logs_combate_15clases.md`)

- **Fixes aplicados (3 oleadas verificadas):**
  1. **Nativas de las 15 clases (`carbon_ops.js`, `kits/carbon_extra.js`):** Guardián recibe sus 7 nativas gratis (`bendicion`, `alas_doradas`, `golpe_del_juicio`, `esquirla_luminosa`, `aleteo_majestuoso`, `aureola`, `fronteras_del_eden`) y las 5 clases extra llevan `catDoc: "nativa"` en todas sus nativas.
  2. **Inicio de combate y recuperación (`core/motor_runtime.js`):** PJs arrancan siempre a **`AG = agMax`** y **`RC = ceil(rcMax / 2)`** (antes `floor(rcMax / 3)`); `recuperarAGPorMovimiento` usa `u.d.recup` real (no `10` fijo).
  3. **RS discretas en decenas exactas (`core/motor_runtime.js`, `grupo/equipo.js`):** `repartirRSCarbon` (bloques de 10, `×2` no físicos repartidos equitativamente de 10 en 10), `cuantizarRSCarbon` y `aplicarPerfilRSEnemigoCarbon` garantizan que todo `rsSplit[t]` sea múltiplo exacto de `10` (nunca `54`/`21`/`39`/`14`).
  4. **Escudos (`core/motor_runtime.js`):** eliminado `blindaje: p * 5` en `crearEscudoLibreCarbon` (`blindaje: 0` en todos; solo peso 9 da **`+30 RS` a todos los daños al bloquear**); eliminado el límite `1/ciclo` en `Proteger Aliado` de Escudo `6+`.
  5. **Guardián (`Alas Doradas` y `Esquirla Luminosa`):** eliminados el `+40` de escudo plano y la postura inventada `+1 ventaja def`; acción = `Vuelo Sagrado` (enmascarada si ya vuela), reacción = `Bloqueo Divino` con **`TEC`** actuando como escudo peso `>3` (CAC/proyectil/área). `Esquirla Luminosa` marcada como **`proyectil: true, esRango: true`**.
  6. **Flanqueo persistente:** eliminado el borrado tras el 1.º ataque (`motor_runtime.js:5132`); el flanqueo permanece hasta el próximo `inicioTurno` de la criatura flanqueada.
  7. **Imbuidos y EE sobre imbuidos:** los imbuidos no se aplican si el ataque base hizo `0` daño real, y los EE sobre un imbuido no entran si el propio imbuido fue absorbido a `0`.
  8. **Segador (`Sembrado`, `Vendaval`, `Hambre Espectral`):** `Sembrado` crea `+3 Semillas de Alma` que brotan al próximo `inicioTurno` salvo que se use `Vendaval` (brotación inmediata); eliminado suelo `Math.max(1)` en `Hambre Espectral` (0 Terror → 0 curación).
  9. **Tormenta (`Sobrecarga`):** enmascarada cuando `ag >= agMax` (aclarado: recupera `AG`, no `PS`).
  10. **Logs extensivos y auditables (`core/motor_runtime.js` + `docs/logs_combate_15clases.md`):** añadidos dados crudos `[6,5,3,2]` y modificadores (`vent/desv/prof/penal`) en ataque y defensa, desglose `bruto − RS(tipo) − esc = neto`, registro `[EE] +N cargas (actual/umbral)` en cada incremento y snapshot `[Fin turno]` completo. Regenerado `docs/logs_combate_15clases.md` (`381 KB`, `4.258` líneas, 7/7 variantes, `VERIFICADO — todas las comprobaciones en verde`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/systems/sots/habilidades/carbon_ops.js`, `kits/carbon_extra.js`
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `grupo/equipo.js`, `ml/piloto_runtime.js`
  - `simulador/nuevo_sim_carbon/test_nuevos_fixes.js` (Secciones 47, 48 y 49 → **777/777**), `test_carbon.js`, `test_sots_system.js`, `test_spec_usuario.js`
  - `docs/logs_combate_15clases.md`, `BITACORA.md`
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 36/36, `test_spec_usuario` **57/57**, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **777/777**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 10` **111/111** [`Heur 57.6% → ML 81.3%`]; 0 archivos congelados mutados).


---

## 2026-12-04 (Parte 3) — Tabla desarmado Carbono (STAT 3–12) y limpieza de legado (0.13 + artefactos superseded)

- **Hallazgo y cambios:**
  1. **`TABLA_DESARMADO_CARBON` (`core/motor_runtime.js`, BAS/AGR/CRIT por STAT 3–12):** `3:[10,15,20] · 4:[20,15,20] · 5:[20,30,20] · 6:[20,30,40] · 7:[30,30,40] · 8:[30,45,40] · 9:[40,45,40] · 10:[40,60,40] · 11:[40,60,60] · 12:[50,60,60]` (tope estricto en 12 FUE). Cambio exacto vs `HEAD`: STAT `11` pasa de `[50,60,40]` → **`[40,60,60]`** y STAT `12` de `[50,75,40]` → **`[50,60,60]`**; las filas 3–10 no cambian.
  2. **`valoresArma` (bonus +3 al desarmado):** se retira la detección legacy por `statCelestial`/`esCelFue`/`esCelCon`; queda `bonusTabla = (usaCon || (reglas.celestialDesarmado !== false && pj.celestial === "FUE")) ? 3 : 0`. Tentáculos (CON) y Celestial FUE mantienen el +3.
  3. **Limpieza de legado (0 referencias activas; verificado con las 9 suites):**
     - `design/Core book SOTS (0.13).md` → `legacy/design/` (el RAG ya lo excluía: `corpus.py:DESIGN_EXCLUDE`, `buscar.py` filtra `0.13`).
     - `simulador/multiclase-AZ10-20.js`, `multiclase-AZ10-20.tests.log`, `scriptVarAZ.js`, `calibracion-diagonal.js` → `legacy/simulador/`.
     - `simulador/nuevo_sim_carbon/ml/anima_builds_v6bak.json` (backup) → `legacy/simulador/`.
     - `az_vs_9.csv` y `az_grupo.csv` (salidas regenerables con `node az_vs_9.js` / `node az_grupo.js`) → `legacy/simulador/`.
     - `g_balance_az.png`, `g_dano.png`, `g_grupo.png`, `g_winrate_rs.png` → `legacy/simulador/`.
     - `simulador/nuevo_sim_carbon/docs/` (8 `.md` de fases 0–7 + 4 PNG duplicados) → `legacy/simulador/docs/`.
     - `docs/run_2026-11-27/` (11 artefactos) → `legacy/docs/run_2026-11-27/`.
     - `transcripts_1v1_9.md`, `transcripts_2v2_9.md`, `transcripts_4v2_9.md`, `transcripts_4v4_9.md`, `transcripts_4v8_9.md` → `legacy/simulador/transcripts/` (ningún test los lee).
     - Eliminado `simulador/nuevo_sim_carbon/temp_sots_out.txt`.
     - **Conservados por dependencia dura:** `metricas_1v1_9.json` y `transcripts_carbon.md` siguen en su sitio porque `test_transcripts.js` valida su SHA golden; código activo, docs 0.14, `tools/` y las 9 suites quedan intactos.
- **Archivos:** `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `BITACORA.md`; movimientos `git mv` a `legacy/{design,simulador,docs}/`.
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 37/37, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **785/785**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 10` **129/129**; 0 archivos congelados mutados).

---

## 2026-12-07 — Wave 7: Exposición total de las 10 decisiones tácticas a los pilotos ML (`OBS_DIM = 84`, 31 acciones cola + reacciones separadas) y soporte CLI Colab

- **Cambio:**
  1. **`core/motor_runtime.js`:**
     - Nuevas maniobras tácticas `puedeMoverTacticoCarbon` / `ejecutarMovimientoTacticoCarbon` (`kite` limpia flanqueo y da `+1` ventaja def vs CAC; `approach` cierra distancia y da `+1` ventaja al próximo ataque CAC), soporte `forzarCargado` en `accionCargaCarbon`, y override `_aliadoObjetivoML` en todos los helpers de curación/buff aliado (`aliadoMasHerido`, `_mejorAliadoOfensivo`, `gaslight_bueno`, `exhalacion_psiquica`, `adquisicion`, `en_punto`).
  2. **`ml/piloto_runtime.js` (`OBS_DIM = 84`, 100% retrocompatible con pesos 56/66/72-dim):**
     - **12 nuevas features tácticas (`obs[72..83]`):** modo ampliado (`turn/def/contra/reac/target_en/target_al`), `apExtra`, retaguardia, `retiradaDistancia`, alcance/distancia, margen de AG de contraataque, Torreta/Colmena/Tándem disponibles, rivales extra y aliado más herido.
     - **Todas las 10 decisiones expuestas al agente ML (append-only sin desplazar índices `0..6` ni `skillIds`):**
       - Posicionamiento/maniobras: `FLANK_AS`, `FLANK_AP`, `MOVE_KITE`, `MOVE_APPROACH`, `ATK_CARGA`.
       - Defensas y reacciones: `DEF_REB` y `DEF_RES` separados de `DEF_DESV`, `CONTRA_SI` dedicado, y catálogo propio por cada reacción/trigger de clase (`cat.reactionIds`, nunca enmascarado en turno).
       - Recursos y acciones extra: `FUNDICION_AS` / `FUNDICION_AP` separados de `BUY_AA_*` (AG), `TORRETA_ATK`, `TANDEM_ATK`, `COLMENA_ATK`, `ATK_EXTRA_AP`, y RC variable `SOBRECARGA_1/2/3` + `REFUERZO_EST_1/2/3`.
       - Selección táctica de objetivo: `target_en` (`TGT_EN_LOW_PS`, `TGT_EN_HIGH_EFF`, `TGT_EN_THREAT`, `TGT_EN_EE`) y `target_al` (`TGT_AL_HERIDO`, `TGT_AL_CARRY`, `TGT_AL_SELF`, `TGT_AL_LOW_RC`).
  3. **`ml/rl_worker.js` y `ml/train_pilotos.py`:** teacher BC actualizado para los 6 modos y acciones Wave 7; `OBS_DIM_FALLBACK = 84` y soporte de flags CLI `--g`, `--s1-eps`, `--s2-eps`, `--heldout`, `--val-every` para ejecuciones de alta `G` en Colab Pro.
  4. **`test_nuevos_fixes.js` (Sección 51):** +52 aserciones cubriendo las 10 exposiciones ML y la retrocompatibilidad con pesos 72-dim; smoke `--cotrain` 2 iters en `guardian`, `cronomante` y `chaman` verificado con `obs_dim=84` (`n_act=47..52`).
- **Archivos:**
  - `simulador/nuevo_sim_carbon/core/motor_runtime.js`, `ml/piloto_runtime.js`, `ml/rl_worker.js`, `ml/train_pilotos.py`, `ml/test_pilotos_ml.js`, `test_nuevos_fixes.js`, `BITACORA.md`.
- **Veredicto:** **9/9 suites en verde** (`test_sots_system` 18/18, `test_carbon` **220/220**, `test_rt_carbon` 8/8 · 163 contratos, `test_az` 37/37, `test_spec_usuario` 57/57, `test_ttrpg_metricas` 40/40, `test_nuevos_fixes` **837/837**, `test_extensivo_014` 73/73, `ml/test_pilotos_ml 10` **129/129** [`Heur 45.6% → ML 80.9%`]; 0 archivos congelados mutados).

---

Plantilla para próximas entradas:
## AAAA-MM-DD — Título
- Hallazgo:
- Cambio:
- Archivos:
- Veredicto:
