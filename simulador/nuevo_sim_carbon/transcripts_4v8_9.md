# Transcripts Carbono — 9 combates aleatorios 4v8 (4 PJ Ánima 4 vs 8 AZ4)

Generado: 2026-11-19T17:04:42.374Z

Semilla maestra del sorteo: `20261115` (party y semillas de combate derivadas; cada batalla declara su semilla y es reproducible).

Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`). Los archivos originales no se modifican: el stack se carga en un contexto `vm` aislado y la instrumentación de `resolverAtaque` vive solo ahí.

## Configuración

| Parámetro | Valor |
| --- | --- |
| Formato | 4 PJ vs 8 AZ (12 unidades) |
| PJ | 4 clases distintas sorteadas de las 9, todas Ánima 4 |
| Enemigos | 8 × AZ4 materializados con `crearEnemigoMixto`/`AMENAZAS` (335 PS · 165 AG · 211 RS · TEC 4), igual que `az_grupo.js` |
| Arma | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 |
| Economía | 1 AP + 1 AS libres; AP extra 60 AG, AS extra 20 AG, máximo 2 compradas |
| Reacciones | Defensa −20 AG · contraataque −40 AG |
| EE | Umbral 6 contadores · sin resistencia por atributo · Marca activa |
| Límite | 40 ciclos; al agotarse gana la mayor fracción de PS |
| Iniciativa | Re-tirada cada ciclo; bono por éxitos; desempate por seises y moneda |
| Objetivo | Focus-fire al enemigo vivo con menos PS |
| Contrato | TEC única del combate · RS del jugador uniforme · aliados = 3 en el bando PJ |

### Cómo leer los transcripts

- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC).
- `[RESULTADO]` línea añadida por instrumentación: tier, bruto, daño tras defensas, reparto AG/PS, coste de reacción y contraataque.
- `[MUERTE]` unidad que pasa a caída en ese turno.
- `**Balance:**` delta del turno: daño causado, PS/AG/RC del rival, AG y RC gastados, curación, escudo e inmunidades consumidas. El «daño» del motor suma AG + PS, no solo PS.

### Nota de calibración

El daño de las 8 amenazas se calibra una vez por batalla contra la party real (media de los 4 PJ, con su RS uniforme y blindaje). El valor aplicado como `dano` de cada AZ es 160 en todas las batallas; el perfil enemigo reparte ese valor en básico/agravado/crítico y el bruto de un impacto es acumulativo entre tiers (por eso un crítico suma los tres tramos). La tabla AZ no declara armadura: blindaje 0, igual que el duelo canónico. La fila AZ4 se materializa con `crearEnemigoMixto` (AMENAZAS): 335 PS / 165 AG / 211 RS / TEC 4; la tabla AZ20 local de `az_grupo.js` solo aporta el RC por turno y el daño base de calibración, no los PS/AG/RS.

---

## Resumen ejecutivo

**Dureza:** 0 victorias, 9 derrotas y 0 tablas en 9 combates (winrate PJ 0.0%). 0 combate(s) llegaron al límite de 40 ciclos. Duración media 3.9 ciclos (mediana 4, rango 3–5). Al final queda de media el 0.0% del PS del bando PJ y el 86.7% del PS enemigo; sobreviven 0 de 4 PJ y 7.4 de 8 AZ.

**Muertes/ciclo:** 1.2 muertes por ciclo en total (0.1 de AZ y 1 de PJ). La primera muerte llega de media en el ciclo 1.

**Soporte:** el bando PJ genera de media 68 PS de recursos de soporte (curación + escudo) por combate, un 7.6% de su PS máximo, más 1.7 inmunidades consumidas por combate.

---

## Las 9 batallas

| # | Semilla | Party (Ánima 4) | Resultado | Ciclos | PJ vivos | AZ vivos | PS PJ | PS AZ | Muertes | Muertes/ciclo | Soporte |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | `20291499` | Guardián · Aberrante · Cazador · Cronomante | Derrota PJ | 3 | 0/4 | 8/8 | 0.0% | 95.6% | 4 | 1.3 | 30 |
| 2 | `20287327` | Destructor · Velocista · Aberrante · Chamán | Derrota PJ | 5 | 0/4 | 7/8 | 0.0% | 75.6% | 5 | 1 | 79 |
| 3 | `20282276` | Velocista · Segador · Cronomante · Aberrante | Derrota PJ | 3 | 0/4 | 8/8 | 0.0% | 89.4% | 4 | 1.3 | 0 |
| 4 | `20311962` | Segador · Guardián · Futurista · Chamán | Derrota PJ | 3 | 0/4 | 8/8 | 0.0% | 87.5% | 4 | 1.3 | 60 |
| 5 | `20274659` | Velocista · Cazador · Destructor · Aberrante | Derrota PJ | 5 | 0/4 | 7/8 | 0.0% | 83.2% | 5 | 1 | 80 |
| 6 | `20295008` | Destructor · Cazador · Cronomante · Segador | Derrota PJ | 4 | 0/4 | 7/8 | 0.0% | 87.5% | 5 | 1.3 | 240 |
| 7 | `20303530` | Segador · Futurista · Chamán · Cazador | Derrota PJ | 4 | 0/4 | 7/8 | 0.0% | 85.0% | 5 | 1.3 | 123 |
| 8 | `20299366` | Velocista · Cronomante · Guardián · Aberrante | Derrota PJ | 4 | 0/4 | 8/8 | 0.0% | 91.6% | 4 | 1 | 0 |
| 9 | `20339876` | Guardián · Velocista · Futurista · Chamán | Derrota PJ | 4 | 0/4 | 7/8 | 0.0% | 84.6% | 5 | 1.3 | 0 |

---

## Análisis

### 1. Dureza

| Métrica | Valor |
| --- | ---: |
| Victorias / derrotas / tablas | 0 / 9 / 0 |
| Winrate PJ | 0.0% |
| Ciclos medios / mediana / rango | 3.9 / 4 / 3–5 |
| PS PJ restante medio | 0.0% |
| PS AZ restante medio | 86.7% |
| PJ vivos medios | 0 / 4 |
| AZ vivos medios | 7.4 / 8 |
| Combates al límite | 0 / 9 |
| Presión enemiga (AG+PS) por ciclo (% PS PJ) | 62.7% |
| Presión PJ (AG+PS) por ciclo (% PS AZ) | 4.2% |

**Lectura.** El escenario es **matanza: el 4v8 a igual nivel no se gana ninguna vez**. La winrate es 0.0% y el bando PJ termina sin margen (0.0% de PS). La duración media (3.9 ciclos) y el 0/4 de supervivientes indican combates cortos y explosivos con 0 de 9 al límite. La superioridad numérica 2:1 se traduce en ocho atacantes que se concentran en el PJ de menor PS y un pool enemigo de 2680 PS repartido en 8 cuerpos (335 PS por AZ4). La presión enemiga de daño (AG+PS) es 62.7% del PS del bando por ciclo, frente al 4.2% que el bando PJ ejerce sobre el pool enemigo: 15.0× más presión.

### 2. Muertes por ciclo

| Métrica | Valor |
| --- | ---: |
| Muertes totales por combate | 4.6 |
| Muertes AZ por combate | 0.6 |
| Muertes PJ por combate | 4 |
| Muertes totales / ciclo | 1.2 |
| Muertes AZ / ciclo | 0.1 |
| Muertes PJ / ciclo | 1 |
| Primera muerte (ciclo medio) | 1 |

**Muertes por ciclo (suma de las 9 batallas):**

| Ciclo | Muertes |
| ---: | ---: |
| 1 | 12 |
| 2 | 13 |
| 3 | 9 |
| 4 | 5 |
| 5 | 2 |

**Lectura.** El ritmo es **ritmo medio**: 1.2 muertes por ciclo, con 0.1 bajas AZ y 1 bajas PJ por ciclo. La primera muerte llega de media en el ciclo 1; el combate entra en fase de bajas casi de inmediato. El foco de la IA (menor PS) concentra las muertes: no se reparte el daño, se derriba una pieza cada vez.

### 3. Soporte

Se llama **soporte** a los recursos que mantienen en pie al bando PJ: PS curado, escudo temporal generado e inmunidades consumidas. En este motor 1v1 no existe cura dirigida a aliados: cada PJ se sostiene a sí mismo, así que el soporte de grupo es la suma del autosostén de los 4, más el escalado por `aliados = 3` que algunas habilidades consumen. Se reporta tal cual, sin inventar curación de área.

| Métrica | Valor |
| --- | ---: |
| PS curado por combate | 54.7 |
| Escudo generado por combate | 13.3 |
| Recursos de soporte por combate | 68 |
| Soporte como % del PS máximo de la party | 7.6% |
| Inmunidades consumidas por combate | 1.7 |
| Cobertura del daño total recibido (cura + escudo) | 2.9% |

**Soporte por clase (agregado de las 9 batallas):**

| Clase | Apariciones | PS curado | Escudo | Inmunidades | Daño hecho | Daño recibido |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Destructor | 3 | 359 | 0 | 0 | 994 | 2175 |
| Futurista | 3 | 0 | 120 | 4 | 0 | 1181 |
| Chamán | 4 | 73 | 0 | 7 | 1055 | 2270 |
| Aberrante | 5 | 30 | 0 | 0 | 168 | 3327 |
| Segador | 4 | 30 | 0 | 0 | 261 | 1844 |
| Guardián | 4 | 0 | 0 | 4 | 252 | 1989 |
| Cazador | 4 | 0 | 0 | 0 | 629 | 2493 |
| Cronomante | 4 | 0 | 0 | 0 | 141 | 1761 |
| Velocista | 5 | 0 | 0 | 0 | 537 | 2981 |

**Lectura.** El soporte del bando PJ cubre de media el 7.6% de su PS máximo (68 PS por combate) y cubre solo el 2.9% del daño total (AG+PS) recibido. 0 de 9 combates superan el 30% de cobertura y 3 no registran soporte. La curación y el escudo son autosostén: no hay cura a aliados en el motor, de modo que una party sin clases de sostén no puede compensar el foco enemigo. El soporte retrasa la muerte, pero no cambia el resultado cuando el daño entrante supera la cuota de mitigación por ciclo.

### 4. Robustez: muestra ampliada

Para que la dureza no dependa de 9 anécdotas, se repite el escenario con **200 combates** y party sorteada de nuevo en cada uno (mismo motor, mismas reglas).

| Métrica | Muestra ampliada |
| --- | ---: |
| Combates | 200 |
| Victorias / derrotas / tablas | 0 / 200 / 0 |
| Winrate PJ | 0.0% |
| Ciclos medios / mediana | 3.7 / 4 |
| PS PJ restante medio | 0.0% |
| PS AZ restante medio | 85.4% |
| Muertes totales / ciclo | 1.3 |
| Muertes PJ / ciclo | 1.1 |
| Muertes AZ / ciclo | 0.2 |
| Primera muerte (ciclo medio) | 1 |
| Soporte por combate | 93.6 PS |
| Presión enemiga (AG+PS) por ciclo (% PS PJ) | 67.0% |
| Presión PJ (AG+PS) por ciclo (% PS AZ) | 5.2% |
| Soporte como % del PS máximo | 10.2% |
| Cobertura del daño total recibido | 4.1% |

**Lectura.** El escenario es **matanza: el 4v8 a igual nivel no se gana ninguna vez**. La winrate es 0.0% y el bando PJ termina sin margen (0.0% de PS). La duración media (3.7 ciclos) y el 0/4 de supervivientes indican combates cortos y explosivos con 0 de 200 al límite. La superioridad numérica 2:1 se traduce en ocho atacantes que se concentran en el PJ de menor PS y un pool enemigo de 2680 PS repartido en 8 cuerpos (335 PS por AZ4). La presión enemiga de daño (AG+PS) es 67.0% del PS del bando por ciclo, frente al 5.2% que el bando PJ ejerce sobre el pool enemigo: 12.9× más presión. El ritmo es **ritmo alto de bajas**: 1.3 muertes por ciclo, con 0.2 bajas AZ y 1.1 bajas PJ por ciclo. La primera muerte llega de media en el ciclo 1; el combate entra en fase de bajas casi de inmediato. El foco de la IA (menor PS) concentra las muertes: no se reparte el daño, se derriba una pieza cada vez. El soporte del bando PJ cubre de media el 10.2% de su PS máximo (94 PS por combate) y cubre solo el 4.1% del daño total (AG+PS) recibido. 16 de 200 combates superan el 30% de cobertura y 48 no registran soporte. La curación y el escudo son autosostén: no hay cura a aliados en el motor, de modo que una party sin clases de sostén no puede compensar el foco enemigo. El soporte retrasa la muerte, pero no cambia el resultado cuando el daño entrante supera la cuota de mitigación por ciclo.

---

## Transcripts

### Batalla 1 — Guardián · Aberrante · Cazador · Cronomante vs 8 AZ4

**Semilla:** `20291499` · **Resultado:** Derrota PJ en **3 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 8/8 · **PS PJ:** 0.0% · **PS AZ:** 95.6%.

**Muertes:** 4 (4 PJ · 0 AZ) → 1.3 muertes/ciclo.

#### Fichas de los PJ

**Guardián#1** — 232 PS · 140 AG · 9 RC · RS 90. Kit: Bendición, Alas Doradas, Golpe del Juicio, Esquirla Luminosa, Aleteo Majestuoso, Fronteras del Edén, Omnipresencia, Justicia Desde el Cielo, Via Crucis, Tentación Oscura, El Sandwich de la Doble Muerte de Historias Corrientes.

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante#2** — 382 PS · 120 AG · 9 RC · RS 90. Kit: Pozo Aberrante, Depredación, Garras Terribles, Garras Extensibles, Pozo Protector, Pozo Afligidor, Erupción Aberrante (II-7 s/nombre en doc), Gran Vórtice, Cuerpo Fluido.

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cazador#3** — 232 PS · 160 AG · 9 RC · RS 90. Kit: Fijar Objetivo, Visión Remota, Trampa Improvisada, Ataque Penetrante, Fuego de Apoyo.

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG | 16 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cronomante#4** — 132 PS · 160 AG · 12 RC · RS 30. Kit: Bucle de Época, Oxidación, Aceleración, En Punto, Crescendo, Ajuste de Agujas, Prórroga, Reverberación, Reloj de Bolsillo, Anacronismo, Pausa.

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG | 16 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** Guardián#1 → Cazador#3 → AZ4.3 → AZ4.4 → Aberrante#2 → AZ4.7 → AZ4.2 → AZ4.8 → AZ4.1 → AZ4.5 → AZ4.6 → Cronomante#4.

##### Turno 1.1 — Guardián#1 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#1 recupera 14 AG
> Guardián#1 +1 RC (4/9)
> Guardián#1 gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián#1 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián#1:
> Defensa esquivar de AZ4.1 (4 vs 2): ataque anulado
> [RESULTADO] Guardián#1 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián#1:
> Defensa esquivar de AZ4.1 (4 vs 3): ataque anulado
> [RESULTADO] Guardián#1 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#1:
> Guardián#1 ataca con AS: −2 dados (4→2)
> AZ4.1 resta 1 éxito (1 restantes)
> [RESULTADO] Guardián#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
**Balance:** daño 6 (rival PS −6 · AG −60 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3/9)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: inmunidades 1`

##### Turno 1.2 — Cazador#3 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 160/160 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cazador#3 recupera 16 AG
> Cazador#3 +2 RC (5/9)
> Cazador#3 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ4.1
> Utilidad Carbono: Fijar Objetivo
> Cazador#3 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#3 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#3: perfil 30/45/60, Aturdimiento 0, marca 1
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] Cazador#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador#3:
> [RESULTADO] Cazador#3 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#3:
> Cazador#3 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (4 vs 2): ataque anulado
> [RESULTADO] Cazador#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 51 (rival PS −51 · AG −60 · RC 0) · AG gastado 80 · RC gastado 5 (RC 0/9)
`Después · PS 232/232 · AG 80/160 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.3 — AZ4.3 (AZ) → Cronomante#4
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Cronomante#4 queda Expuesto
> Cronomante#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#4: impacto critico · bruto 160 → tras defensas 146 · AG −140 · PS −6 · total 146 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Cronomante#4 sin AG para reaccionar
> Cronomante#4 queda Expuesto
> Cronomante#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#4: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Cronomante#4 sin AG para reaccionar
> Cronomante#4 queda Expuesto
> Cronomante#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#4: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
**Balance:** daño 296 (rival PS −124 · AG −144 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.4 (AZ) → Cronomante#4
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Cronomante#4 sin AG para reaccionar
> Cronomante#4 queda Expuesto
> Cronomante#4 queda Moribundo
> Cronomante#4 cae (KO)
> [RESULTADO] AZ4.4 → Cronomante#4: impacto critico · bruto 160 → tras defensas 146 · AG −16 · PS −130 · total 146 · sin reacción
**Balance:** daño 146 (rival PS −130 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cronomante#4 (PJ) cae en el ciclo 1, turno 4.

##### Turno 1.5 — Aberrante#2 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#2 recupera 12 AG
> Aberrante#2 +3 RC (6/9)
> Aberrante#2 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#2 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#2 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#2: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#2 ataca con AS: −2 dados (3→1)
> Choque de FUE: AZ4.1 es derribado
> Defensa rebatir de AZ4.1 (1 vs 1): ataque anulado
> Rebate: Aberrante#2 pierde 20 AG
> [RESULTADO] Aberrante#2 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Aberrante#2:
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante#2 transfiere Parálisis a AZ4.1
> AZ4.1 sufre Terror (1 ciclo)
> [RESULTADO] Aberrante#2 → AZ4.1: impacto basico · bruto 30 → tras defensas 13 · AG −0 · PS −13 · total 13 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#2:
> Aberrante#2 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Aberrante#2 no logra impactar (0 éxitos)
> [RESULTADO] Aberrante#2 → AZ4.1: fallo (0 éxitos) · sin reacción
**Balance:** daño 13 (rival PS −13 · AG −40 · RC 0) · AG gastado 100 · RC gastado 5 (RC 1/9)
`Después · PS 382/382 · AG 20/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.6 — AZ4.7 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Guardián#1: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ4.7 → Guardián#1: impacto critico · bruto 160 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (140 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −20 · PS −49 · total 69 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Guardián#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −49 · AG −46 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.2 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 154 (rival PS −112 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.8 — AZ4.8 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 queda Moribundo
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Guardián#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −110 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.1 (AZ) → Guardián#1
`Antes · PS 265/335 · AG 5/165 · RC 0/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Debilidad 1/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 se levanta
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> AZ4.1 se recupera de Terror
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 32 (rival PS −4 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 265/335 · AG 22/165 · RC 2/6 · AP gastada · AS gastada · compradas 0/2 · EE: Debilidad 1/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`

##### Turno 1.10 — AZ4.5 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Guardián#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 cae (KO)
> [RESULTADO] AZ4.5 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
**Balance:** daño 85 (rival PS −57 · AG −14 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** Guardián#1 (PJ) cae en el ciclo 1, turno 10.

##### Turno 1.11 — AZ4.6 (AZ) → Cazador#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Choque de FUE: Cazador#3 es derribado
> Defensa desviar de Cazador#3 (2 vs 2): ataque anulado
> Desvío: AZ4.6 pierde 40 AG
> Cazador#3 contraataca (−40 AG)
> Defensa esquivar de AZ4.6 (3 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE Cazador#3 → AZ4.6: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.6 → Cazador#3: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Defensa desviar de Cazador#3 (2 vs 1): ataque anulado
> Desvío: AZ4.6 pierde 40 AG
> [RESULTADO] AZ4.6 → Cazador#3: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#3: impacto agravado · bruto 89 → tras defensas 69 · AG −0 · PS −69 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −69 · AG −64 · RC 0) · AG gastado 120 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 45/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 2
**Orden:** AZ4.7 → AZ4.4 → AZ4.5 → AZ4.8 → AZ4.1 → Guardián#1 (caído) → AZ4.6 → AZ4.3 → Aberrante#2 → Cronomante#4 (caído) → AZ4.2 → Cazador#3.

##### Turno 2.1 — AZ4.7 (AZ) → Cazador#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (3/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (5/6)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 48 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.2 — AZ4.4 (AZ) → Cazador#3
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +1 RC por daño a PS (3/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (5/6)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 48 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 145/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.3 — AZ4.5 (AZ) → Cazador#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (4/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Cazador#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Cazador#3: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 32 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.8 (AZ) → Cazador#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +2 RC por daño a PS (4/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Cazador#3: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Cazador#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Cazador#3: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
**Balance:** daño 138 (rival PS −106 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — AZ4.1 (AZ) → Cazador#3
`Antes · PS 265/335 · AG 22/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Debilidad 1/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +2 RC por daño a PS (4/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 queda Moribundo
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#3: impacto critico · bruto 160 → tras defensas 140 · AG −16 · PS −124 · total 140 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Cazador#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#3: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 156 (rival PS −124 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 265/335 · AG 19/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Debilidad 1/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`

##### Turno 2.7 — AZ4.6 (AZ) → Cazador#3
`Antes · PS 335/335 · AG 45/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (3/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (5/6)
> Cazador#3 sin AG para reaccionar
> Cazador#3 queda Expuesto
> Cazador#3 cae (KO)
> [RESULTADO] AZ4.6 → Cazador#3: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −53 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 62/165 · RC 5/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cazador#3 (PJ) cae en el ciclo 2, turno 7.

##### Turno 2.8 — AZ4.3 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +3 RC por daño a PS (5/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −0 · PS −69 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 154 (rival PS −130 · AG −8 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.9 — Aberrante#2 (PJ) → AZ4.1
`Antes · PS 252/382 · AG 12/120 · RC 1/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#2 +2 RC por daño a PS (3/9)
> Aberrante#2 recupera 12 AG
> Aberrante#2 +3 RC (6/9)
> Aberrante#2 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#2 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#2 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#2: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#2 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante#2 transfiere Parálisis a AZ4.1
> AZ4.1 sufre Terror (1 ciclo)
> [RESULTADO] Aberrante#2 → AZ4.1: impacto basico · bruto 40 → tras defensas 24 · AG −0 · PS −24 · total 24 · sin reacción
**Balance:** daño 24 (rival PS −24 · AG 0 · RC 0) · AG gastado 0 · RC gastado 5 (RC 1/9)
`Después · PS 252/382 · AG 24/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.2 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (5/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#2 resta 3 éxitos (1 restantes)
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −4 · PS −12 · total 16 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 48 (rival PS −20 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** AZ4.2 → AZ4.7 → Cronomante#4 (caído) → AZ4.3 → AZ4.1 → Cazador#3 (caído) → Aberrante#2 → AZ4.6 → Guardián#1 (caído) → AZ4.5 → AZ4.8 → AZ4.4.

##### Turno 3.1 — AZ4.2 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 16 (rival PS −4 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.2 — AZ4.7 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 142/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Aberrante#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −114 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.4 — AZ4.3 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +3 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 48 (rival PS −12 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — AZ4.1 (AZ) → Aberrante#2
`Antes · PS 241/335 · AG 19/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Debilidad 1/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Parálisis 5/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> AZ4.1 se recupera de Terror
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 queda Moribundo
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Aberrante#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −114 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 241/335 · AG 16/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Debilidad 1/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Parálisis 5/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`

##### Turno 3.7 — Aberrante#2 (PJ) → AZ4.1
`Antes · PS -12/382 · AG 12/120 · RC 1/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#2 +2 RC por daño a PS (3/9)
> Aberrante#2 recupera 12 AG
> Aberrante#2 estabiliza 10 PS (moribundo: -2)
> Aberrante#2 +3 RC (6/9)
> Aberrante#2 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#2 gasta 1 RC en Depredación (4 RC)
> Utilidad Carbono: Depredación
> Aberrante#2 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#2: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#2 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> AZ4.1 sufre Parálisis (1 ciclo)
> AZ4.1 sufre Terror (1 ciclo)
> [RESULTADO] Aberrante#2 → AZ4.1: impacto basico · bruto 40 → tras defensas 24 · AG −0 · PS −24 · total 24 · sin reacción
**Balance:** daño 24 (rival PS −24 · AG 0 · RC 0) · AG gastado 0 · RC gastado 5 (RC 1/9)
`Después · PS -2/382 · AG 24/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 3.8 — AZ4.6 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 62/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Choque de FUE: Aberrante#2 es derribado
> Defensa esquivar de Aberrante#2 (2 vs 2): ataque anulado
> Aberrante#2 gasta 1 RC en Cuerpo Fluido (0 RC)
> Aberrante#2 cura 30 PS (Cuerpo Fluido) (28/382)
> Cuerpo Fluido: +1 ventaja defensiva
> [RESULTADO] AZ4.6 → Aberrante#2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −4 · PS −12 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 32 (rival PS +14 · AG −12 · RC −1) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 59/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.10 — AZ4.5 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Aberrante#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#2 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Aberrante#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.11 — AZ4.8 (AZ) → Aberrante#2
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +2 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 cae (KO)
> [RESULTADO] AZ4.8 → Aberrante#2: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −57 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 159/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Aberrante#2 (PJ) cae en el ciclo 3, turno 11.


#### Cierre

- Resultado: **Derrota PJ** en 3 ciclos.
- PS restante: PJ 0/978 (0.0%) · AZ 2562/2680 (95.6%).
- Daño (AG+PS): PJ infligió 118, recibió 2192.
- Soporte PJ: 30 PS curado · 0 escudo · 1 inmunidades consumidas · 14 habilidades.
- Muertes: Cronomante#4 (PJ, c1) · Guardián#1 (PJ, c1) · Cazador#3 (PJ, c2) · Aberrante#2 (PJ, c3).

---

### Batalla 2 — Destructor · Velocista · Aberrante · Chamán vs 8 AZ4

**Semilla:** `20287327` · **Resultado:** Derrota PJ en **5 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 7/8 · **PS PJ:** 0.0% · **PS AZ:** 75.6%.

**Muertes:** 5 (4 PJ · 1 AZ) → 1 muertes/ciclo.

#### Fichas de los PJ

**Destructor#1** — 282 PS · 120 AG · 9 RC · RS 180. Kit: Fuerza Colosal, Golpe Devastador, Arremetida Imparable, Rabia Descontrolada, Calcificación, Pisotón Sísmico, Palmada Sónica.

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista#2** — 232 PS · 170 AG · 9 RC · RS 60. Kit: Combinación Lumínica, Gancho, Flujo, Patada Quebradora, Esquive Perfecto, Aceleración, Tag, Cierre.

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG | 17 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante#3** — 382 PS · 120 AG · 9 RC · RS 90. Kit: Pozo Aberrante, Depredación, Garras Terribles, Garras Extensibles, Pozo Protector, Pozo Afligidor, Erupción Aberrante (II-7 s/nombre en doc), Gran Vórtice, Cuerpo Fluido.

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán#4** — 232 PS · 150 AG · 9 RC · RS 60. Kit: Familiar Espiritual, Mutilación del Alma, Apoptosis, Aullido, Aullido Profano, Caverna, Camada.

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG | 15 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.7 → AZ4.5 → Velocista#2 → AZ4.8 → Destructor#1 → AZ4.3 → AZ4.4 → AZ4.1 → AZ4.6 → AZ4.2 → Chamán#4 → Aberrante#3.

##### Turno 1.1 — AZ4.7 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Choque de FUE: AZ4.7 es derribado
> Defensa desviar de Velocista#2 (2 vs 2): ataque anulado
> Desvío: AZ4.7 pierde 40 AG
> Velocista#2 contraataca (−40 AG)
> [RESULTADO] CONTRATAQUE Velocista#2 → AZ4.7: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · reacción −20 AG
> [RESULTADO] AZ4.7 → Velocista#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Defensa desviar de Velocista#2 (3 vs 0): ataque anulado
> Desvío: AZ4.7 pierde 60 AG
> Velocista#2 contraataca (−40 AG)
> AZ4.7 resta 2 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Velocista#2 → AZ4.7: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> [RESULTADO] AZ4.7 → Velocista#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance:** daño 0 (rival PS 0 · AG −120 · RC 0) · AG gastado 140 · RC gastado 0 (RC 2/6)
`Después · PS 278/335 · AG 25/165 · RC 2/6 · AP gastada · AS gastada · compradas 0/2 · EE: Marca 3/6 (contadores, sin activar) · buffs: —`

##### Turno 1.2 — AZ4.5 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Defensa desviar de Velocista#2 (4 vs 2): ataque anulado
> Desvío: AZ4.5 pierde 80 AG
> [RESULTADO] AZ4.5 → Velocista#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Defensa desviar de Velocista#2 (2 vs 1): ataque anulado
> Desvío: AZ4.5 pierde 40 AG
> [RESULTADO] AZ4.5 → Velocista#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −10 · PS −10 · total 20 · sin reacción
**Balance:** daño 20 (rival PS −10 · AG −33 · RC 0) · AG gastado 140 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 25/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.3 — Velocista#2 (PJ) → AZ4.7
`Antes · PS 222/232 · AG 17/170 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#2 +2 RC por daño a PS (5/9)
> Velocista#2 recupera 17 AG
> Velocista#2 +2 RC (7/9)
> Velocista#2 gasta 3 RC en Cierre (4 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ4.7 queda Expuesto
> AZ4.7 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Velocista#2 → AZ4.7: impacto agravado · bruto 75 → tras defensas 51 · AG −5 · PS −46 · total 51 · reacción −20 AG
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> AZ4.7 sin AG para reaccionar
> [RESULTADO] Velocista#2 → AZ4.7: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> AZ4.7 sin AG para reaccionar
> AZ4.7 sufre Marca (1 ciclo)
> [RESULTADO] Velocista#2 → AZ4.7: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance:** daño 153 (rival PS −148 · AG −8 · RC 0) · AG gastado 20 · RC gastado 3 (RC 4/9)
`Después · PS 222/232 · AG 14/170 · RC 4/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.8 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −14 · PS −59 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Velocista#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Velocista#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 73 (rival PS −59 · AG +3 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.5 — Destructor#1 (PJ) → AZ4.7
`Antes · PS 282/282 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Destructor#1 recupera 12 AG
> Destructor#1 +2 RC (5/9)
> Destructor#1 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.7
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#1:
> AZ4.7 sin AG para reaccionar
> AZ4.7 queda Moribundo
> Imbuido: +50 perforante al impactar
> AZ4.7 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> AZ4.7 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Destructor#1 → AZ4.7: impacto critico · bruto 135 → tras defensas 137 · AG −0 · PS −137 · total 137 · sin reacción
> Destructor#1 gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de Destructor#1: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor#1 ataca con AS: −2 dados (4→2)
> AZ4.7 sin AG para reaccionar
> Ira acumulada: 2 cargas → +30 daño
> AZ4.7 queda Expuesto
> AZ4.7 cae (KO)
> [RESULTADO] Destructor#1 → AZ4.7: impacto agravado · bruto 110 → tras defensas 107 · AG −17 · PS −90 · total 107 · sin reacción
**Balance:** daño 244 (rival PS −227 · AG −17 · RC 0) · AG gastado 0 · RC gastado 4 (RC 1/9)
`Después · PS 282/282 · AG 120/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** AZ4.7 (AZ) cae en el ciclo 1, turno 5.

##### Turno 1.6 — AZ4.3 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −62 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.4 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −62 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.8 — AZ4.1 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 queda Moribundo
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Velocista#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 93 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.6 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 cae (KO)
> [RESULTADO] AZ4.6 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 166 (rival PS −115 · AG −17 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** Velocista#2 (PJ) cae en el ciclo 1, turno 9.

##### Turno 1.10 — AZ4.2 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Defensa desviar de Chamán#4 (2 vs 1): ataque anulado
> Desvío: AZ4.2 pierde 40 AG
> Chamán#4 contraataca (−40 AG)
> Defensa esquivar de AZ4.2 (3 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE Chamán#4 → AZ4.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.2 → Chamán#4: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Defensa desviar de Chamán#4 (3 vs 0): ataque anulado
> Desvío: AZ4.2 pierde 60 AG
> Chamán#4 contraataca (−40 AG)
> Defensa esquivar de AZ4.2 (3 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE Chamán#4 → AZ4.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.2 → Chamán#4: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance:** daño 0 (rival PS 0 · AG −120 · RC 0) · AG gastado 140 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 25/165 · RC 2/6 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 1.11 — Chamán#4 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 30/150 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 recupera 15 AG
> Chamán#4 +3 RC (6/9)
> Chamán#4 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán#4 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#4 ataca con AS: −2 dados (4→2)
> Defensa rebatir de AZ4.1 (3 vs 0): ataque anulado
> Rebate: Chamán#4 pierde 60 AG
> [RESULTADO] Chamán#4 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (0 arcano) · EV 16.9 vs arma 12.3 (familiar)
**Balance:** daño 0 (rival PS 0 · AG −40 · RC 0) · AG gastado 60 · RC gastado 4 (RC 2/9)
`Después · PS 232/232 · AG 0/150 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 1.12 — Aberrante#3 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#3 recupera 12 AG
> Aberrante#3 +3 RC (6/9)
> Aberrante#3 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#3 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#3 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#3: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#3 ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ4.1 (3 vs 0): ataque anulado
> Rebate: Aberrante#3 pierde 60 AG
> [RESULTADO] Aberrante#3 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#3:
> Aberrante#3 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (3 vs 0): ataque anulado
> [RESULTADO] Aberrante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#3:
> Aberrante#3 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (2 vs 0): ataque anulado
> [RESULTADO] Aberrante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 100 · RC gastado 5 (RC 1/9)
`Después · PS 382/382 · AG 20/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: Parálisis 1/6 (contadores, sin activar) · buffs: imbuir`


#### Ciclo 2
**Orden:** AZ4.4 → AZ4.6 → Velocista#2 (caído) → AZ4.5 → Aberrante#3 → AZ4.2 → Chamán#4 → AZ4.3 → Destructor#1 → AZ4.7 (caído) → AZ4.1 → AZ4.8.

##### Turno 2.1 — AZ4.4 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +3 RC por daño a PS (5/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −0 · PS −73 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Chamán#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
**Balance:** daño 146 (rival PS −131 · AG +15 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.2 — AZ4.6 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +3 RC por daño a PS (5/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 queda Moribundo
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Chamán#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 146 (rival PS −116 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.5 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 25/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +1 RC por daño a PS (3/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (5/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Chamán#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 40 (rival PS −10 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 22/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — Aberrante#3 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 20/120 · RC 1/9 · AP/AS se reinician al inicio · EE: Parálisis 1/6 (contadores, sin activar) · buffs: imbuir`
> Aberrante#3 recupera 12 AG
> Aberrante#3 +3 RC (4/9)
> Aberrante#3 gasta 1 RC en Garras Terribles (3 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ4.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#3 gasta 1 RC en Pozo Afligidor (2 RC)
> Utilidad Carbono: Pozo Afligidor
> Ataque AS de Aberrante#3:
> Aberrante#3 ataca con AS: −2 dados (3→1)
> Choque de FUE: AZ4.1 es derribado
> Defensa esquivar de AZ4.1 (1 vs 1): ataque anulado
> [RESULTADO] Aberrante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#3:
> Aberrante#3 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (2 vs 0): ataque anulado
> [RESULTADO] Aberrante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −40 · RC 0) · AG gastado 20 · RC gastado 2 (RC 2/9)
`Después · PS 382/382 · AG 12/120 · RC 2/9 · AP gastada · AS gastada · compradas 1/2 · EE: Parálisis 2/6 (contadores, sin activar) · buffs: imbuir`

##### Turno 2.6 — AZ4.2 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 25/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (4/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 60 (rival PS −15 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 22/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.7 — Chamán#4 (PJ) → AZ4.1
`Antes · PS -40/232 · AG 15/150 · RC 2/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 recupera 15 AG
> Chamán#4 estabiliza 10 PS (moribundo: -30)
> Chamán#4 +3 RC (5/9)
> Chamán#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 65 → tras defensas 42 · AG −0 · PS −42 · total 42 · sin reacción
> Chamán#4 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto basico · bruto 40 → tras defensas 17 · AG −0 · PS −17 · total 17 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (17 arcano) · EV 16.9 vs arma 12.3 (familiar)
> Chamán#4 cura 40 PS (Transfusión Anímica (aliado)) (10/232)
> → Acción secundaria comprada (−20 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto basico · bruto 40 → tras defensas 17 · AG −0 · PS −17 · total 17 · sin reacción
**Balance:** daño 93 (rival PS −93 · AG 0 · RC 0) · AG gastado 20 · RC gastado 5 (RC 0/9) · curación +40 · inmunidades −1
`Después · PS 10/232 · AG 10/150 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.8 — AZ4.3 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +3 RC por daño a PS (5/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −10 · PS −10 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 60 (rival PS −20 · AG +5 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.9 — Destructor#1 (PJ) → AZ4.1
`Antes · PS 282/282 · AG 120/120 · RC 1/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Destructor#1 +3 RC por daño a PS (4/9)
> Destructor#1 recupera 12 AG
> Destructor#1 +2 RC (6/9)
> Destructor#1 gasta 1 RC en Golpe Devastador (5 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#1:
> AZ4.1 sin AG para reaccionar
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 32 · AG −0 · PS −32 · total 32 · sin reacción
> Destructor#1 gasta 3 RC en Palmada Sónica (2 RC)
> Palmada Sónica de Destructor#1: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> AZ4.1 queda Expuesto
> AZ4.1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Destructor#1 → AZ4.1: impacto basico · bruto 50 → tras defensas 27 · AG −5 · PS −22 · total 27 · sin reacción
> → Acción principal comprada (−60 AG):
> Destructor#1 gasta 1 RC en Arremetida Imparable (1 RC)
> Arremetida Imparable de Destructor#1: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ4.1 sin AG para reaccionar
> Ira acumulada: 4 cargas → +60 daño
> [RESULTADO] Destructor#1 → AZ4.1: impacto critico · bruto 195 → tras defensas 171 · AG −0 · PS −171 · total 171 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor#1:
> Destructor#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> Destructor#1 no logra impactar (0 éxitos)
> [RESULTADO] Destructor#1 → AZ4.1: fallo (0 éxitos) · sin reacción
**Balance:** daño 230 (rival PS −225 · AG +12 · RC 0) · AG gastado 80 · RC gastado 5 (RC 1/9)
`Después · PS 282/282 · AG 40/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.1 (AZ) → Chamán#4
`Antes · PS 17/335 · AG 17/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Terror 1/6 contadores · Parálisis 2/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +2 RC por daño a PS (4/6)
> AZ4.1 se levanta
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> AZ4.1 se recupera de Terror
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Chamán#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 40 (rival PS −10 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 17/335 · AG 14/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 1/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`

##### Turno 2.12 — AZ4.8 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (3/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (5/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Chamán#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Chamán#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 73 (rival PS −58 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** AZ4.3 → AZ4.6 → AZ4.1 → Aberrante#3 → AZ4.2 → AZ4.8 → AZ4.4 → Velocista#2 (caído) → AZ4.7 (caído) → AZ4.5 → Chamán#4 → Destructor#1.

##### Turno 3.1 — AZ4.3 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +3 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 cae (KO)
> [RESULTADO] AZ4.3 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
**Balance:** daño 73 (rival PS −58 · AG −15 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 159/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Chamán#4 (PJ) cae en el ciclo 3, turno 1.

##### Turno 3.2 — AZ4.6 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +2 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (0 RC)
> Destructor#1 cura 39 PS (Rabia Descontrolada) (282/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −20 · PS −39 · total 59 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Destructor#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 65 (rival PS 0 · AG −34 · RC −1) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.3 — AZ4.1 (AZ) → Destructor#1
`Antes · PS 17/335 · AG 14/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Terror 1/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +2 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.1 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
**Balance:** daño 124 (rival PS −106 · AG +6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 17/335 · AG 11/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 1/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`

##### Turno 3.4 — Aberrante#3 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 12/120 · RC 2/9 · AP/AS se reinician al inicio · EE: Parálisis 2/6 (contadores, sin activar) · buffs: imbuir`
> Aberrante#3 recupera 12 AG
> Aberrante#3 +3 RC (5/9)
> Aberrante#3 gasta 1 RC en Garras Terribles (4 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#3 gasta 1 RC en Pozo Afligidor (3 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#3 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (0 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#3: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#3 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Aberrante#3 no logra impactar (0 éxitos)
> [RESULTADO] Aberrante#3 → AZ4.1: fallo (0 éxitos) · sin reacción
**Balance:** daño 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 0 · RC gastado 5 (RC 0/9)
`Después · PS 382/382 · AG 24/120 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 3/6 (contadores, sin activar) · buffs: —`

##### Turno 3.5 — AZ4.2 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 22/165 · RC 4/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Destructor#1: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Destructor#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
**Balance:** daño 59 (rival PS −47 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 19/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.6 — AZ4.8 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 142/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.8 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 71 (rival PS −47 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.7 — AZ4.4 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.4 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 queda Moribundo
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
**Balance:** daño 124 (rival PS −100 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.10 — AZ4.5 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 22/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 cae (KO)
> [RESULTADO] AZ4.5 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
**Balance:** daño 118 (rival PS −94 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 39/165 · RC 6/6 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Destructor#1 (PJ) cae en el ciclo 3, turno 10.


#### Ciclo 4
**Orden:** AZ4.2 → AZ4.5 → AZ4.1 → Velocista#2 (caído) → AZ4.6 → Chamán#4 (caído) → Aberrante#3 → AZ4.7 (caído) → AZ4.3 → AZ4.8 → Destructor#1 (caído) → AZ4.4.

##### Turno 4.1 — AZ4.2 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 19/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +1 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#3 resta 1 éxito (1 restantes)
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −4 · PS −12 · total 16 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 16 (rival PS −12 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 16/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.2 — AZ4.5 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 39/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Aberrante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 32 (rival PS −8 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 36/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.3 — AZ4.1 (AZ) → Aberrante#3
`Antes · PS 17/335 · AG 11/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Terror 5/6 (contadores, sin activar) · Parálisis 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +2 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Aberrante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −57 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 17/335 · AG 28/165 · RC 6/6 · AP gastada · AS gastada · compradas 0/2 · EE: Terror 5/6 (contadores, sin activar) · Parálisis 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`

##### Turno 4.5 — AZ4.6 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 101 (rival PS −65 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.7 — Aberrante#3 (PJ) → AZ4.1
`Antes · PS 240/382 · AG 12/120 · RC 0/9 · AP/AS se reinician al inicio · EE: Parálisis 3/6 (contadores, sin activar) · buffs: —`
> Aberrante#3 recupera 12 AG
> Aberrante#3 +3 RC (3/9)
> Aberrante#3 gasta 1 RC en Garras Terribles (2 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ4.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#3 gasta 1 RC en Depredación (1 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante#3:
> Aberrante#3 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] Aberrante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 0 · RC gastado 2 (RC 1/9)
`Después · PS 240/382 · AG 24/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 3/6 (contadores, sin activar) · buffs: imbuir`

##### Turno 4.9 — AZ4.3 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 159/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +1 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Aberrante#3 resta 1 éxito (2 restantes)
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −4 · PS −65 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Aberrante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 138 (rival PS −122 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 145/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.10 — AZ4.8 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Aberrante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 138 (rival PS −114 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.12 — AZ4.4 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 queda Moribundo
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Aberrante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Aberrante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 16 (rival PS −4 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 5
**Orden:** AZ4.1 → AZ4.4 → AZ4.2 → AZ4.6 → Chamán#4 (caído) → Velocista#2 (caído) → Destructor#1 (caído) → AZ4.5 → Aberrante#3 → AZ4.7 (caído) → AZ4.8 → AZ4.3.

##### Turno 5.1 — AZ4.1 (AZ) → Aberrante#3
`Antes · PS 17/335 · AG 8/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Parálisis 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> AZ4.1 se recupera de Terror
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Aberrante#3: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 85 (rival PS −61 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 17/335 · AG 25/165 · RC 6/6 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 4/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`

##### Turno 5.2 — AZ4.4 (AZ) → Aberrante#3
`Antes · PS 335/335 · AG 136/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +1 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Aberrante#3 sin AG para reaccionar
> Aberrante#3 queda Expuesto
> Aberrante#3 cae (KO)
> [RESULTADO] AZ4.4 → Aberrante#3: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −57 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 153/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Aberrante#3 (PJ) cae en el ciclo 5, turno 2.


#### Cierre

- Resultado: **Derrota PJ** en 5 ciclos.
- PS restante: PJ 0/1128 (0.0%) · AZ 2027/2680 (75.6%).
- Daño (AG+PS): PJ infligió 777, recibió 2441.
- Soporte PJ: 79 PS curado · 0 escudo · 1 inmunidades consumidas · 22 habilidades.
- Muertes: AZ4.7 (AZ, c1) · Velocista#2 (PJ, c1) · Chamán#4 (PJ, c3) · Destructor#1 (PJ, c3) · Aberrante#3 (PJ, c5).

---

### Batalla 3 — Velocista · Segador · Cronomante · Aberrante vs 8 AZ4

**Semilla:** `20282276` · **Resultado:** Derrota PJ en **3 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 8/8 · **PS PJ:** 0.0% · **PS AZ:** 89.4%.

**Muertes:** 4 (4 PJ · 0 AZ) → 1.3 muertes/ciclo.

#### Fichas de los PJ

**Velocista#1** — 232 PS · 170 AG · 9 RC · RS 60. Kit: Combinación Lumínica, Gancho, Flujo, Patada Quebradora, Esquive Perfecto, Aceleración, Tag, Cierre.

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG | 17 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Segador#2** — 182 PS · 140 AG · 12 RC · RS 30. Kit: Sembrado, Forma Etérea, Filo Mortuorio, Empacadora ⓡ, Vendaval, Granjero de Aura, Cosecha en Movimiento, Renovación Anímica, Aqueronte, Nigromancia.

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG | 14 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cronomante#3** — 132 PS · 160 AG · 12 RC · RS 30. Kit: Bucle de Época, Oxidación, Aceleración, En Punto, Crescendo, Ajuste de Agujas, Prórroga, Reverberación, Reloj de Bolsillo, Anacronismo, Pausa.

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG | 16 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante#4** — 382 PS · 120 AG · 9 RC · RS 90. Kit: Pozo Aberrante, Depredación, Garras Terribles, Garras Extensibles, Pozo Protector, Pozo Afligidor, Erupción Aberrante (II-7 s/nombre en doc), Gran Vórtice, Cuerpo Fluido.

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.1 → AZ4.5 → AZ4.6 → AZ4.4 → Aberrante#4 → Segador#2 → AZ4.2 → AZ4.7 → Velocista#1 → AZ4.8 → Cronomante#3 → AZ4.3.

##### Turno 1.1 — AZ4.1 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Defensa desviar de Cronomante#3 (3 vs 0): ataque anulado
> Desvío: AZ4.1 pierde 60 AG
> Cronomante#3 contraataca (−40 AG)
> [RESULTADO] CONTRATAQUE Cronomante#3 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · reacción −20 AG
> [RESULTADO] AZ4.1 → Cronomante#3: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> [RESULTADO] AZ4.1 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −75 · PS −0 · total 75 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cronomante#3: impacto basico · bruto 36 → tras defensas 22 · AG −5 · PS −17 · total 22 · sin reacción
**Balance:** daño 97 (rival PS −17 · AG −144 · RC 0) · AG gastado 100 · RC gastado 0 (RC 2/6)
`Después · PS 284/335 · AG 65/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: Parálisis 2/6 (contadores, sin activar) · buffs: —`

##### Turno 1.2 — AZ4.5 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Cronomante#3: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cronomante#3: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
**Balance:** daño 97 (rival PS −65 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.3 — AZ4.6 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 queda Moribundo
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cronomante#3: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Cronomante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 97 (rival PS −65 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.4 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 cae (KO)
> [RESULTADO] AZ4.4 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
**Balance:** daño 150 (rival PS −118 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cronomante#3 (PJ) cae en el ciclo 1, turno 4.

##### Turno 1.5 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (6/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Choque de FUE: Aberrante#4 es derribado
> Defensa rebatir de AZ4.1 (0 vs 0): ataque anulado
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Aberrante#4:
> Choque de FUE: Aberrante#4 es derribado
> Defensa esquivar de AZ4.1 (1 vs 1): ataque anulado
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 80 · RC gastado 5 (RC 1/9)
`Después · PS 382/382 · AG 40/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: Parálisis 1/6 (contadores, sin activar) · buffs: imbuir`

##### Turno 1.6 — Segador#2 (PJ) → AZ4.1
`Antes · PS 182/182 · AG 140/140 · RC 4/12 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Segador#2 recupera 14 AG
> Segador#2 +5 RC (9/12)
> Segador#2 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador#2 gasta 3 RC en Granjero de Aura (5 RC)
> AZ4.1 sufre Terror (1 ciclo)
> Granjero de Aura: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Granjero de Aura
> Ataque AP de Segador#2:
> AZ4.1 sin AG para reaccionar
> Imbuido: +40 quimico al impactar
> [RESULTADO] Segador#2 → AZ4.1: impacto agravado · bruto 75 → tras defensas 68 · AG −0 · PS −68 · total 68 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Segador#2:
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Segador#2 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador#2:
> Segador#2 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> Segador#2 no logra impactar (0 éxitos)
> [RESULTADO] Segador#2 → AZ4.1: fallo (0 éxitos) · sin reacción
**Balance:** daño 119 (rival PS −119 · AG 0 · RC 0) · AG gastado 80 · RC gastado 4 (RC 5/12)
`Después · PS 182/182 · AG 60/140 · RC 5/12 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.2 (AZ) → Segador#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#2: impacto agravado · bruto 89 → tras defensas 75 · AG −40 · PS −35 · total 75 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#2: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#2: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
**Balance:** daño 172 (rival PS −104 · AG −46 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.8 — AZ4.7 (AZ) → Segador#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Segador#2: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Segador#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Segador#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 75 (rival PS −61 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — Velocista#1 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#1 recupera 17 AG
> Velocista#1 +2 RC (5/9)
> Velocista#1 gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista#1: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ4.1 sin AG para reaccionar
> AZ4.1 queda Expuesto
> AZ4.1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Velocista#1 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −5 · PS −46 · total 51 · sin reacción
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
> → Acción principal comprada (−60 AG):
> Velocista#1 gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista#1: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance:** daño 120 (rival PS −115 · AG +12 · RC 0) · AG gastado 100 · RC gastado 4 (RC 1/9)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: — · buffs: —`

##### Turno 1.10 — AZ4.8 (AZ) → Segador#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Segador#2: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Segador#2: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 queda Moribundo
> Segador#2 recupera 14 AG (Almud) (14/140)
> Almud: Segador#2 +1 Alma Brotada (1/3)
> Segador#2 sobrevive por Necrópolis (1 PS)
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Segador#2: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
**Balance:** daño 66 (rival PS −16 · AG +14 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.12 — AZ4.3 (AZ) → Segador#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Segador#2 queda Expuesto
> Segador#2 queda Moribundo
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Segador#2: impacto agravado · bruto 89 → tras defensas 75 · AG −8 · PS −67 · total 75 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Segador#2: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Segador#2: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
**Balance:** daño 119 (rival PS −83 · AG −14 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 2
**Orden:** AZ4.1 → AZ4.4 → AZ4.5 → AZ4.8 → AZ4.3 → AZ4.2 → Aberrante#4 → AZ4.7 → Velocista#1 → Cronomante#3 (caído) → AZ4.6 → Segador#2.

##### Turno 2.1 — AZ4.1 (AZ) → Segador#2
`Antes · PS 50/335 · AG 17/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Parálisis 3/6 (contadores, sin activar) · Terror 4/6 contadores · Cansancio 1/6 (contadores, sin activar) · Vulnerabilidad (Herida) 3/6 (contadores, sin activar) · Marca 4/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (3/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (5/6)
> AZ4.1 se recupera de Terror
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 cae (KO)
> [RESULTADO] AZ4.1 → Segador#2: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
**Balance:** daño 75 (rival PS −61 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 5/6)
`Después · PS 50/335 · AG 34/165 · RC 5/6 · AP gastada · AS libre · compradas 0/2 · EE: Parálisis 3/6 (contadores, sin activar) · Terror 4/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Vulnerabilidad (Herida) 3/6 (contadores, sin activar) · Marca 4/6 (contadores, sin activar) · buffs: —`
**[MUERTE]** Segador#2 (PJ) cae en el ciclo 2, turno 1.

##### Turno 2.2 — AZ4.4 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (4/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Defensa desviar de Velocista#1 (3 vs 1): ataque anulado
> Desvío: AZ4.4 pierde 60 AG
> Velocista#1 contraataca (−40 AG)
> Defensa esquivar de AZ4.4 (3 vs 0): ataque anulado
> [RESULTADO] CONTRATAQUE Velocista#1 → AZ4.4: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.4 → Velocista#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −10 · PS −10 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 93 (rival PS −66 · AG −53 · RC 0) · AG gastado 100 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 65/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.3 — AZ4.5 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (4/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto critico · bruto 160 → tras defensas 144 · AG −17 · PS −127 · total 144 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 queda Moribundo
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Velocista#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 217 (rival PS −183 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.8 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +3 RC por daño a PS (5/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Velocista#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 93 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — AZ4.3 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +3 RC por daño a PS (5/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 cae (KO)
> [RESULTADO] AZ4.3 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 73 (rival PS −56 · AG −17 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 162/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Velocista#1 (PJ) cae en el ciclo 2, turno 5.

##### Turno 2.6 — AZ4.2 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (5/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto critico · bruto 160 → tras defensas 140 · AG −20 · PS −120 · total 140 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 140 (rival PS −120 · AG −28 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.7 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 262/382 · AG 12/120 · RC 1/9 · AP/AS se reinician al inicio · EE: Parálisis 1/6 (contadores, sin activar) · buffs: imbuir`
> Aberrante#4 se levanta
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (4/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (3 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ4.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (2 RC)
> Utilidad Carbono: Pozo Afligidor
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (1 vs 0): ataque anulado
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 0 · RC gastado 2 (RC 2/9)
`Después · PS 262/382 · AG 24/120 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 2/6 (contadores, sin activar) · buffs: imbuir`

##### Turno 2.8 — AZ4.7 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (3/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (5/6)
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −4 · PS −65 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −65 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.6 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +2 RC por daño a PS (4/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 85 (rival PS −61 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** AZ4.7 → Velocista#1 (caído) → AZ4.2 → AZ4.4 → AZ4.5 → AZ4.6 → AZ4.3 → Segador#2 (caído) → AZ4.1 → AZ4.8 → Aberrante#4 → Cronomante#3 (caído).

##### Turno 3.1 — AZ4.7 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 142/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (6/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.3 — AZ4.2 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +1 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 queda Moribundo
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 154 (rival PS −118 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.4 — AZ4.4 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 65/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 48 (rival PS −12 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 62/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — AZ4.5 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 cae (KO)
> [RESULTADO] AZ4.5 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −57 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 159/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Aberrante#4 (PJ) cae en el ciclo 3, turno 5.


#### Cierre

- Resultado: **Derrota PJ** en 3 ciclos.
- PS restante: PJ 0/928 (0.0%) · AZ 2395/2680 (89.4%).
- Daño (AG+PS): PJ infligió 290, recibió 2058.
- Soporte PJ: 0 PS curado · 0 escudo · 0 inmunidades consumidas · 9 habilidades.
- Muertes: Cronomante#3 (PJ, c1) · Segador#2 (PJ, c2) · Velocista#1 (PJ, c2) · Aberrante#4 (PJ, c3).

---

### Batalla 4 — Segador · Guardián · Futurista · Chamán vs 8 AZ4

**Semilla:** `20311962` · **Resultado:** Derrota PJ en **3 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 8/8 · **PS PJ:** 0.0% · **PS AZ:** 87.5%.

**Muertes:** 4 (4 PJ · 0 AZ) → 1.3 muertes/ciclo.

#### Fichas de los PJ

**Segador#1** — 182 PS · 140 AG · 12 RC · RS 30. Kit: Sembrado, Forma Etérea, Filo Mortuorio, Empacadora ⓡ, Vendaval, Granjero de Aura, Cosecha en Movimiento, Renovación Anímica, Aqueronte, Nigromancia.

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG | 14 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Guardián#2** — 232 PS · 140 AG · 9 RC · RS 90. Kit: Bendición, Alas Doradas, Golpe del Juicio, Esquirla Luminosa, Aleteo Majestuoso, Fronteras del Edén, Omnipresencia, Justicia Desde el Cielo, Via Crucis, Tentación Oscura, El Sandwich de la Doble Muerte de Historias Corrientes.

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Futurista#3** — 182 PS · 140 AG · 9 RC · RS 170. Kit: Piezas de Armadura, Prototipos de Robótica, Ingeniería Improvisada, Polímeros Aeroespaciales, Termodinámica Aplicada, Telemetría Avanzada, Armamento Pesado, Infraestructura de Red, Implantes Biotecnológicos, Armadura Técnica, Defensas Adaptativas.

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán#4** — 232 PS · 150 AG · 9 RC · RS 60. Kit: Familiar Espiritual, Mutilación del Alma, Apoptosis, Aullido, Aullido Profano, Caverna, Camada.

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG | 15 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.2 → Guardián#2 → AZ4.3 → AZ4.6 → Futurista#3 → AZ4.7 → AZ4.5 → Chamán#4 → AZ4.4 → AZ4.8 → Segador#1 → AZ4.1.

##### Turno 1.1 — AZ4.2 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> [RESULTADO] AZ4.2 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −22 · PS −0 · total 22 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#1 (2 vs 0): ataque anulado
> Desvío: AZ4.2 pierde 40 AG
> Segador#1 contraataca (−40 AG)
> Defensa esquivar de AZ4.2 (3 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE Segador#1 → AZ4.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.2 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#1 (3 vs 1): ataque anulado
> Desvío: AZ4.2 pierde 60 AG
> [RESULTADO] AZ4.2 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG
**Balance:** daño 22 (rival PS 0 · AG −122 · RC 0) · AG gastado 140 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 25/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — Guardián#2 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#2 recupera 14 AG
> Guardián#2 +1 RC (4/9)
> Guardián#2 gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián#2 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián#2:
> AZ4.1 resta 2 éxitos (1 restantes)
> [RESULTADO] Guardián#2 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián#2:
> AZ4.1 resta 1 éxito (1 restantes)
> [RESULTADO] Guardián#2 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#2:
> Guardián#2 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (4 vs 0): ataque anulado
> [RESULTADO] Guardián#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 12 (rival PS −12 · AG −60 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3/9)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: inmunidades 1`

##### Turno 1.3 — AZ4.3 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −18 · PS −57 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Segador#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Segador#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 75 (rival PS −57 · AG −4 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.6 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Segador#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 97 (rival PS −69 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.5 — Futurista#3 (PJ) → AZ4.1
`Antes · PS 182/182 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Futurista#3: Defensas Adaptativas +1 inmunidad
> Futurista#3 recupera 14 AG
> Futurista#3 +3 RC (6/9)
> Futurista#3 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: Futurista#3 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> Futurista#3 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> Futurista#3 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: Futurista#3 elimina todos sus EE salvo Fractura
> Futurista#3 sufre Fractura (1 ciclo)
> Armadura Técnica: Futurista#3 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción principal comprada (−60 AG):
> Ataque AP de Futurista#3:
> Defensa esquivar de AZ4.1 (3 vs 3): ataque anulado
> [RESULTADO] Futurista#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Futurista#3:
> Futurista#3 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ4.1 (2 vs 0): ataque anulado
> [RESULTADO] Futurista#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −40 · RC 0) · AG gastado 80 · RC gastado 5 (RC 1/9) · escudo +60
`Después · PS 182/182 · AG 60/140 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: Fractura [1 ciclo] · buffs: imbuir, escudo 60, inmunidades 2`

##### Turno 1.6 — AZ4.7 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 queda Moribundo
> Segador#1 recupera 14 AG (Almud) (14/140)
> Almud: Segador#1 +1 Alma Brotada (1/3)
> Segador#1 sobrevive por Necrópolis (1 PS)
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#1 (3 vs 1): ataque anulado
> Desvío: AZ4.7 pierde 60 AG
> [RESULTADO] AZ4.7 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Segador#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 75 (rival PS −55 · AG −6 · RC 0) · AG gastado 80 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 85/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.5 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 queda Moribundo
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −8 · PS −67 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 cae (KO)
> [RESULTADO] AZ4.5 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
**Balance:** daño 150 (rival PS −128 · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Segador#1 (PJ) cae en el ciclo 1, turno 7.

##### Turno 1.8 — Chamán#4 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 recupera 15 AG
> Chamán#4 +3 RC (6/9)
> Chamán#4 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán#4 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#4 ataca con AS: −2 dados (4→2)
> Defensa rebatir de AZ4.1 (2 vs 1): ataque anulado
> Rebate: Chamán#4 pierde 40 AG
> [RESULTADO] Chamán#4 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (0 arcano) · EV 16.9 vs arma 12.3 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> AZ4.1 resta 2 éxitos (1 restantes)
> [RESULTADO] Chamán#4 → AZ4.1: impacto basico · bruto 40 → tras defensas 17 · AG −0 · PS −17 · total 17 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 85 → tras defensas 62 · AG −0 · PS −62 · total 62 · sin reacción
**Balance:** daño 79 (rival PS −79 · AG −60 · RC 0) · AG gastado 120 · RC gastado 6 (RC 0/9)
`Después · PS 232/232 · AG 30/150 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.4 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Defensa esquivar de Futurista#3 (2 vs 2): ataque anulado
> [RESULTADO] AZ4.4 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Defensa esquivar de Futurista#3 (2 vs 2): ataque anulado
> [RESULTADO] AZ4.4 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Defensa esquivar de Futurista#3 (3 vs 0): ataque anulado
> [RESULTADO] AZ4.4 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.10 — AZ4.8 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3: escudo absorbe 26 (34 restante)
> [RESULTADO] AZ4.8 → Futurista#3: impacto basico · bruto 36 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 26 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Futurista#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> Futurista#3: escudo absorbe 34 (0 restante)
> Futurista#3: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ4.8 → Futurista#3: impacto agravado · bruto 89 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 34 · INMUNIZADO (45 anulado) · sin reacción
**Balance:** daño 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.12 — AZ4.1 (AZ) → Futurista#3
`Antes · PS 244/335 · AG 5/165 · RC 0/6 · AP/AS se reinician al inicio · EE: Debilidad 2/6 (contadores, sin activar) · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ4.1 → Futurista#3: impacto agravado · bruto 89 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (79 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> [RESULTADO] AZ4.1 → Futurista#3: impacto basico · bruto 36 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
**Balance:** daño 26 (rival PS −26 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 244/335 · AG 22/165 · RC 2/6 · AP gastada · AS gastada · compradas 0/2 · EE: Debilidad 2/6 (contadores, sin activar) · buffs: —`


#### Ciclo 2
**Orden:** AZ4.7 → Guardián#2 → AZ4.1 → AZ4.8 → AZ4.6 → Chamán#4 → Segador#1 (caído) → AZ4.3 → AZ4.2 → Futurista#3 → AZ4.4 → AZ4.5.

##### Turno 2.1 — AZ4.7 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 85/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (3/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (5/6)
> Futurista#3 sin AG para reaccionar
> [RESULTADO] AZ4.7 → Futurista#3: impacto agravado · bruto 89 → tras defensas 79 · AG −0 · PS −79 · total 79 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> [RESULTADO] AZ4.7 → Futurista#3: impacto basico · bruto 36 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> [RESULTADO] AZ4.7 → Futurista#3: impacto basico · bruto 36 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
**Balance:** daño 131 (rival PS −131 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 82/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.2 — Guardián#2 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 60/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: inmunidades 1`
> Guardián#2 +2 RC por daño a PS (5/9)
> Guardián#2 recupera 14 AG
> Guardián#2 +1 RC (6/9)
> Guardián#2 gasta 1 RC en Fronteras del Edén (5 RC)
> Guardián#2 recupera 14 AG (Fronteras del Edén (réplica)) (88/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián#2
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián#2:
> Defensa esquivar de AZ4.1 (2 vs 2): ataque anulado
> [RESULTADO] Guardián#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián#2:
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Guardián#2 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#2:
> Guardián#2 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> AZ4.1 sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián#2 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance:** daño 102 (rival PS −102 · AG −20 · RC 0) · AG gastado 80 · RC gastado 1 (RC 5/9)
`Después · PS 232/232 · AG 8/140 · RC 5/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: inmunidades 1`

##### Turno 2.3 — AZ4.1 (AZ) → Futurista#3
`Antes · PS 142/335 · AG 2/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Debilidad [1 ciclo] · buffs: —`
> AZ4.1 +1 RC por daño a PS (3/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (5/6)
> AZ4.1 se recupera de Debilidad
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Moribundo
> Futurista#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Futurista#3: impacto agravado · bruto 89 → tras defensas 79 · AG −0 · PS −79 · total 79 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Futurista#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 79 (rival PS −79 · AG +14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 5/6)
`Después · PS 142/335 · AG 19/165 · RC 5/6 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.8 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (3/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (5/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3 muere
> [RESULTADO] AZ4.8 → Futurista#3: impacto critico · bruto 160 → tras defensas 150 · AG −0 · PS −150 · total 150 · sin reacción
**Balance:** daño 150 (rival PS −150 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 162/165 · RC 5/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Futurista#3 (PJ) cae en el ciclo 2, turno 4.

##### Turno 2.5 — AZ4.6 (AZ) → Guardián#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +2 RC por daño a PS (4/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Guardián#2 sin AG para reaccionar
> Guardián#2: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ4.6 → Guardián#2: impacto agravado · bruto 89 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (69 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Guardián#2: impacto agravado · bruto 89 → tras defensas 69 · AG −8 · PS −61 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Guardián#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −61 · AG +6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.6 — Chamán#4 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 30/150 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 +2 RC por daño a PS (2/9)
> Chamán#4 recupera 15 AG
> Chamán#4 +3 RC (5/9)
> Chamán#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 65 → tras defensas 42 · AG −0 · PS −42 · total 42 · sin reacción
> Chamán#4 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 85 → tras defensas 62 · AG −0 · PS −62 · total 62 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (62 arcano) · EV 16.9 vs arma 12.3 (familiar)
> → Acción secundaria comprada (−20 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto basico · bruto 40 → tras defensas 17 · AG −0 · PS −17 · total 17 · sin reacción
**Balance:** daño 183 (rival PS −183 · AG −2 · RC 0) · AG gastado 20 · RC gastado 5 (RC 0/9) · inmunidades −1
`Después · PS 232/232 · AG 25/150 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.8 — AZ4.3 (AZ) → Guardián#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +1 RC por daño a PS (3/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (5/6)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#2: impacto critico · bruto 160 → tras defensas 140 · AG −14 · PS −126 · total 140 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Guardián#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#2: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 156 (rival PS −128 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.9 — AZ4.2 (AZ) → Guardián#2
`Antes · PS 335/335 · AG 25/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (4/6)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 queda Moribundo
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#2: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#2: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Guardián#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 85 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 22/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.4 (AZ) → Guardián#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (4/6)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Guardián#2: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Guardián#2: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#2 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Guardián#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 85 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 142/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.12 — AZ4.5 (AZ) → Guardián#2
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (4/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 cae (KO)
> [RESULTADO] AZ4.5 → Guardián#2: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −55 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 165/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Guardián#2 (PJ) cae en el ciclo 2, turno 12.


#### Ciclo 3
**Orden:** Guardián#2 (caído) → AZ4.6 → AZ4.8 → AZ4.4 → Futurista#3 (caído) → Segador#1 (caído) → AZ4.1 → AZ4.3 → Chamán#4 → AZ4.2 → AZ4.7 → AZ4.5.

##### Turno 3.2 — AZ4.6 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −5 · PS −68 · total 73 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Chamán#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −73 · AG −10 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.3 — AZ4.8 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 162/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Chamán#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 146 (rival PS −116 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 145/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.4 — AZ4.4 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 142/165 · RC 4/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 queda Moribundo
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto critico · bruto 160 → tras defensas 144 · AG −15 · PS −129 · total 144 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 184 (rival PS −139 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.7 — AZ4.1 (AZ) → Chamán#4
`Antes · PS -41/335 · AG 17/165 · RC 5/6 · AP/AS se reinician al inicio · EE: Fractura 3/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 estabiliza 9 PS (moribundo: -32)
> AZ4.1 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 cae (KO)
> [RESULTADO] AZ4.1 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
**Balance:** daño 73 (rival PS −58 · AG −15 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS -32/335 · AG 34/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: Fractura 3/6 (contadores, sin activar) · buffs: —`
**[MUERTE]** Chamán#4 (PJ) cae en el ciclo 3, turno 7.


#### Cierre

- Resultado: **Derrota PJ** en 3 ciclos.
- PS restante: PJ 0/828 (0.0%) · AZ 2345/2680 (87.5%).
- Daño (AG+PS): PJ infligió 376, recibió 1765.
- Soporte PJ: 0 PS curado · 60 escudo · 4 inmunidades consumidas · 12 habilidades.
- Muertes: Segador#1 (PJ, c1) · Futurista#3 (PJ, c2) · Guardián#2 (PJ, c2) · Chamán#4 (PJ, c3).

---

### Batalla 5 — Velocista · Cazador · Destructor · Aberrante vs 8 AZ4

**Semilla:** `20274659` · **Resultado:** Derrota PJ en **5 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 7/8 · **PS PJ:** 0.0% · **PS AZ:** 83.2%.

**Muertes:** 5 (4 PJ · 1 AZ) → 1 muertes/ciclo.

#### Fichas de los PJ

**Velocista#1** — 232 PS · 170 AG · 9 RC · RS 60. Kit: Combinación Lumínica, Gancho, Flujo, Patada Quebradora, Esquive Perfecto, Aceleración, Tag, Cierre.

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG | 17 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cazador#2** — 232 PS · 160 AG · 9 RC · RS 90. Kit: Fijar Objetivo, Visión Remota, Trampa Improvisada, Ataque Penetrante, Fuego de Apoyo.

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG | 16 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Destructor#3** — 282 PS · 120 AG · 9 RC · RS 180. Kit: Fuerza Colosal, Golpe Devastador, Arremetida Imparable, Rabia Descontrolada, Calcificación, Pisotón Sísmico, Palmada Sónica.

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante#4** — 382 PS · 120 AG · 9 RC · RS 90. Kit: Pozo Aberrante, Depredación, Garras Terribles, Garras Extensibles, Pozo Protector, Pozo Afligidor, Erupción Aberrante (II-7 s/nombre en doc), Gran Vórtice, Cuerpo Fluido.

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.3 → AZ4.2 → Aberrante#4 → AZ4.5 → AZ4.1 → AZ4.4 → AZ4.6 → Velocista#1 → AZ4.7 → Cazador#2 → AZ4.8 → Destructor#3.

##### Turno 1.1 — AZ4.3 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Defensa desviar de Velocista#1 (2 vs 2): ataque anulado
> Desvío: AZ4.3 pierde 40 AG
> Velocista#1 contraataca (−40 AG)
> Defensa esquivar de AZ4.3 (2 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE Velocista#1 → AZ4.3: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.3 → Velocista#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Choque de FUE: AZ4.3 es derribado
> Defensa desviar de Velocista#1 (1 vs 1): ataque anulado
> Desvío: AZ4.3 pierde 20 AG
> Velocista#1 contraataca (−40 AG)
> AZ4.3 resta 1 éxito (1 restantes)
> [RESULTADO] CONTRATAQUE Velocista#1 → AZ4.3: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> [RESULTADO] AZ4.3 → Velocista#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Defensa desviar de Velocista#1 (1 vs 0): ataque anulado
> Desvío: AZ4.3 pierde 20 AG
> [RESULTADO] AZ4.3 → Velocista#1: ataque anulado (defensa desviar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −140 · RC 0) · AG gastado 140 · RC gastado 0 (RC 2/6)
`Después · PS 329/335 · AG 25/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 1/6 (contadores, sin activar) · buffs: —`

##### Turno 1.2 — AZ4.2 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −10 · PS −63 · total 73 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −69 · AG −13 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.3 — Aberrante#4 (PJ) → AZ4.3
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (6/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.3
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ4.3 (2 vs 0): ataque anulado
> Rebate: Aberrante#4 pierde 40 AG
> [RESULTADO] Aberrante#4 → AZ4.3: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Aberrante#4:
> AZ4.3 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante#4 transfiere Parálisis a AZ4.3
> AZ4.3 sufre Terror (1 ciclo)
> [RESULTADO] Aberrante#4 → AZ4.3: impacto agravado · bruto 75 → tras defensas 58 · AG −0 · PS −58 · total 58 · sin reacción
**Balance:** daño 58 (rival PS −58 · AG −20 · RC 0) · AG gastado 100 · RC gastado 5 (RC 1/9)
`Después · PS 382/382 · AG 20/120 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.5 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −62 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.5 — AZ4.1 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 113 (rival PS −62 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.6 — AZ4.4 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 queda Moribundo
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Velocista#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.6 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Velocista#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 40 (rival PS −6 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.8 — Velocista#1 (PJ) → AZ4.3
`Antes · PS -26/232 · AG 17/170 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#1 +1 RC por daño a PS (4/9)
> Velocista#1 recupera 17 AG
> Velocista#1 estabiliza 10 PS (moribundo: -16)
> Velocista#1 +2 RC (6/9)
> Velocista#1 gasta 3 RC en Cierre (3 RC)
> Cierre de Velocista#1: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ4.3 sin AG para reaccionar
> AZ4.3 queda Expuesto
> AZ4.3 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Velocista#1 → AZ4.3: impacto agravado · bruto 75 → tras defensas 51 · AG −5 · PS −46 · total 51 · sin reacción
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.3: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.3: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 108 (rival PS −103 · AG +12 · RC 0) · AG gastado 20 · RC gastado 3 (RC 3/9)
`Después · PS -16/232 · AG 14/170 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.7 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −14 · PS −6 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 60 (rival PS −12 · AG +3 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.10 — Cazador#2 (PJ) → AZ4.3
`Antes · PS 232/232 · AG 160/160 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cazador#2 recupera 16 AG
> Cazador#2 +2 RC (5/9)
> Cazador#2 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ4.3
> Utilidad Carbono: Fijar Objetivo
> Cazador#2 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#2 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#2: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ4.3 sin AG para reaccionar
> AZ4.3 sufre Marca (1 ciclo)
> [RESULTADO] Cazador#2 → AZ4.3: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador#2:
> AZ4.3 sin AG para reaccionar
> [RESULTADO] Cazador#2 → AZ4.3: impacto critico · bruto 135 → tras defensas 111 · AG −0 · PS −111 · total 111 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#2:
> Cazador#2 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> AZ4.3 queda Moribundo
> AZ4.3 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> AZ4.3 ve extendido Marca
> [RESULTADO] Cazador#2 → AZ4.3: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance:** daño 168 (rival PS −168 · AG 0 · RC 0) · AG gastado 80 · RC gastado 5 (RC 0/9)
`Después · PS 232/232 · AG 80/160 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.11 — AZ4.8 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 cae (KO)
> [RESULTADO] AZ4.8 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 166 (rival PS −115 · AG −17 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** Velocista#1 (PJ) cae en el ciclo 1, turno 11.

##### Turno 1.12 — Destructor#3 (PJ) → AZ4.3
`Antes · PS 282/282 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Destructor#3 recupera 12 AG
> Destructor#3 +2 RC (5/9)
> Destructor#3 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.3
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#3:
> AZ4.3 sin AG para reaccionar
> Destructor#3 no logra impactar (0 éxitos)
> [RESULTADO] Destructor#3 → AZ4.3: fallo (0 éxitos) · sin reacción
> Destructor#3 gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de Destructor#3: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor#3 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> Destructor#3 no logra impactar (0 éxitos)
> [RESULTADO] Destructor#3 → AZ4.3: fallo (0 éxitos) · sin reacción
> → Acción principal comprada (−60 AG):
> Destructor#3 gasta 1 RC en Arremetida Imparable (0 RC)
> Arremetida Imparable de Destructor#3: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ4.3 sin AG para reaccionar
> AZ4.3 cae (KO)
> [RESULTADO] Destructor#3 → AZ4.3: impacto critico · bruto 135 → tras defensas 111 · AG −0 · PS −111 · total 111 · sin reacción
**Balance:** daño 111 (rival PS −111 · AG −17 · RC 0) · AG gastado 60 · RC gastado 5 (RC 0/9)
`Después · PS 282/282 · AG 60/120 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** AZ4.3 (AZ) cae en el ciclo 1, turno 12.


#### Ciclo 2
**Orden:** Velocista#1 (caído) → AZ4.8 → AZ4.6 → AZ4.4 → AZ4.1 → AZ4.2 → AZ4.3 (caído) → AZ4.7 → AZ4.5 → Destructor#3 → Cazador#2 → Aberrante#4.

##### Turno 2.2 — AZ4.8 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +3 RC por daño a PS (5/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −60 · PS −9 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Cazador#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
**Balance:** daño 138 (rival PS −62 · AG −64 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.3 — AZ4.6 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +2 RC por daño a PS (4/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Cazador#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 85 (rival PS −53 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.4 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (4/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 101 (rival PS −53 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — AZ4.1 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 +3 RC por daño a PS (5/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 queda Moribundo
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#2: impacto critico · bruto 160 → tras defensas 140 · AG −16 · PS −124 · total 140 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Cazador#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 156 (rival PS −124 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.6 — AZ4.2 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (5/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 cae (KO)
> [RESULTADO] AZ4.2 → Cazador#2: impacto critico · bruto 160 → tras defensas 140 · AG −16 · PS −124 · total 140 · sin reacción
**Balance:** daño 140 (rival PS −124 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 162/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cazador#2 (PJ) cae en el ciclo 2, turno 6.

##### Turno 2.8 — AZ4.7 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +3 RC por daño a PS (5/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> [RESULTADO] AZ4.7 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> [RESULTADO] AZ4.7 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.7 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 18 (rival PS 0 · AG −58 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.9 — AZ4.5 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +3 RC por daño a PS (5/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −2 · PS −4 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Destructor#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.5 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 12 (rival PS −4 · AG +4 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.10 — Destructor#3 (PJ) → AZ4.1
`Antes · PS 278/282 · AG 6/120 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Destructor#3 +1 RC por daño a PS (1/9)
> Destructor#3 recupera 12 AG
> Destructor#3 +2 RC (3/9)
> Destructor#3 gasta 1 RC en Golpe Devastador (2 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#3:
> AZ4.1 resta 2 éxitos (1 restantes)
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor#3 → AZ4.1: impacto basico · bruto 30 → tras defensas 32 · AG −0 · PS −32 · total 32 · reacción −20 AG
> Ataque AS de Destructor#3:
> Destructor#3 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (2 vs 0): ataque anulado
> [RESULTADO] Destructor#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 32 (rival PS −32 · AG −40 · RC 0) · AG gastado 0 · RC gastado 1 (RC 2/9)
`Después · PS 278/282 · AG 18/120 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 2.12 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 20/120 · RC 1/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#4 +2 RC por daño a PS (3/9)
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (6/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ4.1 (2 vs 1): ataque anulado
> Rebate: Aberrante#4 pierde 40 AG
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 40 · RC gastado 5 (RC 1/9)
`Después · PS 382/382 · AG 0/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 1/6 (contadores, sin activar) · buffs: imbuir`


#### Ciclo 3
**Orden:** AZ4.8 → AZ4.5 → AZ4.7 → AZ4.6 → AZ4.1 → AZ4.3 (caído) → Velocista#1 (caído) → AZ4.4 → Aberrante#4 → AZ4.2 → Destructor#3 → Cazador#2 (caído).

##### Turno 3.1 — AZ4.8 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +2 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 gasta 1 RC en Rabia Descontrolada (1 RC)
> Destructor#3 cura 40 PS (Rabia Descontrolada) (277/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −18 · PS −41 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 gasta 1 RC en Rabia Descontrolada (0 RC)
> Destructor#3 cura 40 PS (Rabia Descontrolada) (270/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.8 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 124 (rival PS −8 · AG −12 · RC −2) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.2 — AZ4.5 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +1 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.5 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
**Balance:** daño 71 (rival PS −53 · AG +6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.3 — AZ4.7 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.7 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.7 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 18 (rival PS 0 · AG −6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.4 — AZ4.6 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 18 (rival PS 0 · AG +6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — AZ4.1 (AZ) → Destructor#3
`Antes · PS 303/335 · AG 82/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Vulnerabilidad (Herida) 3/6 (contadores, sin activar) · Terror 4/6 (contadores, sin activar) · Parálisis 1/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
**Balance:** daño 177 (rival PS −141 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 303/335 · AG 79/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) 3/6 (contadores, sin activar) · Terror 4/6 (contadores, sin activar) · Parálisis 1/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · buffs: —`

##### Turno 3.8 — AZ4.4 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +1 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.4 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.4 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 18 (rival PS 0 · AG −6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.9 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 0/120 · RC 1/9 · AP/AS se reinician al inicio · EE: Parálisis 1/6 (contadores, sin activar) · buffs: imbuir`
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (4/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (3 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ4.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (2 RC)
> Utilidad Carbono: Pozo Afligidor
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Choque de FUE: Aberrante#4 es derribado
> Defensa esquivar de AZ4.1 (1 vs 1): ataque anulado
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 0 · RC gastado 2 (RC 2/9)
`Después · PS 382/382 · AG 12/120 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 2/6 (contadores, sin activar) · buffs: imbuir`

##### Turno 3.10 — AZ4.2 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 162/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +1 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.2 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 71 (rival PS −47 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 145/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.11 — Destructor#3 (PJ) → AZ4.1
`Antes · PS 29/282 · AG 6/120 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: imbuir`
> Destructor#3 +2 RC por daño a PS (2/9)
> Destructor#3 recupera 12 AG
> Destructor#3 +2 RC (4/9)
> Destructor#3 gasta 1 RC en Golpe Devastador (3 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#3:
> AZ4.1 resta 2 éxitos (1 restantes)
> Imbuido: +50 perforante al impactar
> AZ4.1 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Destructor#3 → AZ4.1: impacto basico · bruto 30 → tras defensas 32 · AG −0 · PS −32 · total 32 · reacción −20 AG
> Destructor#3 gasta 3 RC en Palmada Sónica (0 RC)
> Palmada Sónica de Destructor#3: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor#3 ataca con AS: −2 dados (4→2)
> AZ4.1 queda Expuesto
> AZ4.1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Destructor#3 → AZ4.1: impacto basico · bruto 50 → tras defensas 47 · AG −19 · PS −28 · total 47 · reacción −20 AG
**Balance:** daño 79 (rival PS −60 · AG −42 · RC 0) · AG gastado 0 · RC gastado 4 (RC 0/9)
`Después · PS 29/282 · AG 18/120 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`


#### Ciclo 4
**Orden:** AZ4.1 → AZ4.6 → AZ4.7 → AZ4.3 (caído) → Velocista#1 (caído) → Destructor#3 → AZ4.2 → Cazador#2 (caído) → AZ4.8 → Aberrante#4 → AZ4.5 → AZ4.4.

##### Turno 4.1 — AZ4.1 (AZ) → Destructor#3
`Antes · PS 243/335 · AG 17/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Vulnerabilidad (Herida) [1 ciclo] · Terror 1/6 contadores · Parálisis 2/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +3 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> AZ4.1 se recupera de Terror
> AZ4.1 se recupera de Vulnerabilidad (Herida)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 queda Moribundo
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −18 · PS −41 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.1 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Destructor#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 65 (rival PS −41 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 243/335 · AG 14/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 1/6 (contadores, sin activar) · Parálisis 2/6 (contadores, sin activar) · Cansancio 2/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar) · buffs: —`

##### Turno 4.2 — AZ4.6 (AZ) → Destructor#3
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Destructor#3: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#3 sin AG para reaccionar
> Destructor#3 queda Expuesto
> Destructor#3 cae (KO)
> [RESULTADO] AZ4.6 → Destructor#3: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
**Balance:** daño 124 (rival PS −106 · AG −6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** Destructor#3 (PJ) cae en el ciclo 4, turno 2.

##### Turno 4.3 — AZ4.7 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 85 (rival PS −61 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.7 — AZ4.2 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 145/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +1 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −114 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.9 — AZ4.8 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +2 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 85 (rival PS −61 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.10 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 146/382 · AG 12/120 · RC 2/9 · AP/AS se reinician al inicio · EE: Parálisis 2/6 (contadores, sin activar) · buffs: imbuir`
> Aberrante#4 se levanta
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (5/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (4 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Depredación (3 RC)
> Utilidad Carbono: Depredación
> Aberrante#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (0 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#4 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante#4 transfiere Parálisis a AZ4.1
> AZ4.1 sufre Terror (1 ciclo)
> [RESULTADO] Aberrante#4 → AZ4.1: impacto basico · bruto 40 → tras defensas 24 · AG −0 · PS −24 · total 24 · sin reacción
**Balance:** daño 24 (rival PS −24 · AG 0 · RC 0) · AG gastado 0 · RC gastado 5 (RC 0/9)
`Después · PS 146/382 · AG 24/120 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 1/6 (contadores, sin activar) · buffs: —`

##### Turno 4.11 — AZ4.5 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +1 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Aberrante#4 resta 1 éxito (2 restantes)
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −4 · PS −65 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −122 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.12 — AZ4.4 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 queda Moribundo
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 154 (rival PS −118 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 5
**Orden:** Cazador#2 (caído) → Destructor#3 (caído) → AZ4.2 → Velocista#1 (caído) → AZ4.8 → AZ4.7 → AZ4.1 → Aberrante#4 → AZ4.6 → AZ4.5 → AZ4.3 (caído) → AZ4.4.

##### Turno 5.3 — AZ4.2 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +2 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 cae (KO)
> [RESULTADO] AZ4.2 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −57 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 159/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Aberrante#4 (PJ) cae en el ciclo 5, turno 3.


#### Cierre

- Resultado: **Derrota PJ** en 5 ciclos.
- PS restante: PJ 0/1128 (0.0%) · AZ 2229/2680 (83.2%).
- Daño (AG+PS): PJ infligió 586, recibió 2703.
- Soporte PJ: 80 PS curado · 0 escudo · 0 inmunidades consumidas · 23 habilidades.
- Muertes: Velocista#1 (PJ, c1) · AZ4.3 (AZ, c1) · Cazador#2 (PJ, c2) · Destructor#3 (PJ, c4) · Aberrante#4 (PJ, c5).

---

### Batalla 6 — Destructor · Cazador · Cronomante · Segador vs 8 AZ4

**Semilla:** `20295008` · **Resultado:** Derrota PJ en **4 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 7/8 · **PS PJ:** 0.0% · **PS AZ:** 87.5%.

**Muertes:** 5 (4 PJ · 1 AZ) → 1.3 muertes/ciclo.

#### Fichas de los PJ

**Destructor#1** — 282 PS · 120 AG · 9 RC · RS 180. Kit: Fuerza Colosal, Golpe Devastador, Arremetida Imparable, Rabia Descontrolada, Calcificación, Pisotón Sísmico, Palmada Sónica.

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cazador#2** — 232 PS · 160 AG · 9 RC · RS 90. Kit: Fijar Objetivo, Visión Remota, Trampa Improvisada, Ataque Penetrante, Fuego de Apoyo.

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG | 16 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cronomante#3** — 132 PS · 160 AG · 12 RC · RS 30. Kit: Bucle de Época, Oxidación, Aceleración, En Punto, Crescendo, Ajuste de Agujas, Prórroga, Reverberación, Reloj de Bolsillo, Anacronismo, Pausa.

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG | 16 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Segador#4** — 182 PS · 140 AG · 12 RC · RS 30. Kit: Sembrado, Forma Etérea, Filo Mortuorio, Empacadora ⓡ, Vendaval, Granjero de Aura, Cosecha en Movimiento, Renovación Anímica, Aqueronte, Nigromancia.

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG | 14 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** Cronomante#3 → AZ4.4 → AZ4.5 → AZ4.1 → Destructor#1 → AZ4.3 → Cazador#2 → AZ4.6 → AZ4.7 → AZ4.8 → Segador#4 → AZ4.2.

##### Turno 1.1 — Cronomante#3 (PJ) → AZ4.1
`Antes · PS 132/132 · AG 160/160 · RC 4/12 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cronomante#3 recupera 16 AG
> Cronomante#3 +4 RC (8/12)
> Cronomante#3 gasta 1 RC en Bucle de Época (7 RC)
> Bucle de Época: acción guardada; la próxima tirada se repite y conserva la mejor
> Utilidad Carbono: Bucle de Época
> Cronomante#3 gasta 3 RC en Reloj de Bolsillo (4 RC)
> Reloj de Bolsillo de Cronomante#3: 90 arcano plano + 4 Parálisis
> Cronomante#3 gasta 1 RC en Fundición Temporal (AS) (3 RC)
> Fundición Temporal: acción AS adicional
> Cronomante#3 gasta 1 RC en Oxidación (2 RC)
> Oxidación de Cronomante#3: perfil 40/15/20, Aturdimiento 0, paralisis 2
> Bucle de Época: repite la tirada (1 éxitos)
> Cronomante#3 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] Cronomante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Cronomante#3 gasta 1 RC en Oxidación (1 RC)
> Oxidación de Cronomante#3: perfil 40/15/20, Aturdimiento 0, paralisis 2
> Defensa esquivar de AZ4.1 (3 vs 2): ataque anulado
> [RESULTADO] Cronomante#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 67 (rival PS −67 · AG −40 · RC 0) · AG gastado 120 · RC gastado 7 (RC 1/12)
`Después · PS 132/132 · AG 40/160 · RC 1/12 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.2 — AZ4.4 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Defensa desviar de Cronomante#3 (2 vs 1): ataque anulado
> Desvío: AZ4.4 pierde 40 AG
> [RESULTADO] AZ4.4 → Cronomante#3: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −0 · PS −75 · total 75 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cronomante#3: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
**Balance:** daño 97 (rival PS −81 · AG −24 · RC 0) · AG gastado 60 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 105/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.3 — AZ4.5 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Cronomante#3: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Cronomante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Cronomante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.1 (AZ) → Cronomante#3
`Antes · PS 268/335 · AG 125/165 · RC 0/6 · AP/AS se reinician al inicio · EE: Parálisis 4/6 (contadores, sin activar) · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 queda Moribundo
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Cronomante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Cronomante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 75 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 268/335 · AG 122/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: Parálisis 4/6 (contadores, sin activar) · buffs: —`

##### Turno 1.5 — Destructor#1 (PJ) → AZ4.1
`Antes · PS 282/282 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Destructor#1 recupera 12 AG
> Destructor#1 +2 RC (5/9)
> Destructor#1 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#1:
> AZ4.1 resta 2 éxitos (2 restantes)
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor#1 → AZ4.1: impacto agravado · bruto 75 → tras defensas 77 · AG −0 · PS −77 · total 77 · reacción −20 AG
> Destructor#1 gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de Destructor#1: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor#1 ataca con AS: −2 dados (4→2)
> Defensa rebatir de AZ4.1 (2 vs 1): ataque anulado
> Rebate: Destructor#1 pierde 40 AG
> [RESULTADO] Destructor#1 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Destructor#1 gasta 1 RC en Arremetida Imparable (0 RC)
> Arremetida Imparable de Destructor#1: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ4.1 resta 2 éxitos (1 restantes)
> [RESULTADO] Destructor#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
**Balance:** daño 83 (rival PS −83 · AG −60 · RC 0) · AG gastado 100 · RC gastado 5 (RC 0/9)
`Después · PS 282/282 · AG 20/120 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.6 — AZ4.3 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#3: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Cronomante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#3: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
**Balance:** daño 97 (rival PS −65 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — Cazador#2 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 160/160 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cazador#2 recupera 16 AG
> Cazador#2 +2 RC (5/9)
> Cazador#2 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ4.1
> Utilidad Carbono: Fijar Objetivo
> Cazador#2 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#2 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#2: perfil 30/45/60, Aturdimiento 0, marca 1
> Defensa esquivar de AZ4.1 (3 vs 1): ataque anulado
> [RESULTADO] Cazador#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador#2:
> Defensa esquivar de AZ4.1 (3 vs 1): ataque anulado
> [RESULTADO] Cazador#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#2:
> Cazador#2 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (2 vs 2): ataque anulado
> [RESULTADO] Cazador#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 80 · RC gastado 5 (RC 0/9)
`Después · PS 232/232 · AG 80/160 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: ignoraEscudo`

##### Turno 1.8 — AZ4.6 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cronomante#3: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Cronomante#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cronomante#3 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Cronomante#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 22 (rival PS −6 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.7 (AZ) → Cronomante#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Cronomante#3 sin AG para reaccionar
> Cronomante#3 queda Expuesto
> Cronomante#3 muere
> [RESULTADO] AZ4.7 → Cronomante#3: impacto critico · bruto 160 → tras defensas 146 · AG −16 · PS −130 · total 146 · sin reacción
**Balance:** daño 146 (rival PS −130 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cronomante#3 (PJ) cae en el ciclo 1, turno 9.

##### Turno 1.10 — AZ4.8 (AZ) → Segador#4
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> [RESULTADO] AZ4.8 → Segador#4: impacto agravado · bruto 89 → tras defensas 75 · AG −75 · PS −0 · total 75 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#4 (2 vs 1): ataque anulado
> Desvío: AZ4.8 pierde 40 AG
> [RESULTADO] AZ4.8 → Segador#4: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#4 (2 vs 0): ataque anulado
> Desvío: AZ4.8 pierde 40 AG
> [RESULTADO] AZ4.8 → Segador#4: ataque anulado (defensa desviar) · reacción −20 AG
**Balance:** daño 75 (rival PS 0 · AG −135 · RC 0) · AG gastado 100 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 65/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.11 — Segador#4 (PJ) → AZ4.1
`Antes · PS 182/182 · AG 5/140 · RC 4/12 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Segador#4 recupera 14 AG
> Segador#4 +5 RC (9/12)
> Segador#4 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador#4 gasta 3 RC en Granjero de Aura (5 RC)
> Granjero de Aura: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Granjero de Aura
> Ataque AP de Segador#4:
> AZ4.1 sin AG para reaccionar
> Imbuido: +40 quimico al impactar
> [RESULTADO] Segador#4 → AZ4.1: impacto agravado · bruto 75 → tras defensas 68 · AG −0 · PS −68 · total 68 · sin reacción
**Balance:** daño 68 (rival PS −68 · AG 0 · RC 0) · AG gastado 0 · RC gastado 4 (RC 5/12)
`Después · PS 182/182 · AG 19/140 · RC 5/12 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 1.12 — AZ4.2 (AZ) → Segador#4
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Segador#4 sin AG para reaccionar
> Segador#4 queda Expuesto
> Segador#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#4: impacto agravado · bruto 89 → tras defensas 75 · AG −19 · PS −56 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Segador#4 sin AG para reaccionar
> Segador#4 queda Expuesto
> Segador#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#4: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Segador#4 sin AG para reaccionar
> Segador#4 queda Expuesto
> Segador#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#4: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
**Balance:** daño 119 (rival PS −72 · AG −5 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 2
**Orden:** AZ4.8 → AZ4.3 → AZ4.1 → Destructor#1 → AZ4.6 → Segador#4 → AZ4.7 → AZ4.4 → Cazador#2 → AZ4.2 → AZ4.5 → Cronomante#3 (caído).

##### Turno 2.1 — AZ4.8 (AZ) → Segador#4
`Antes · PS 335/335 · AG 65/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (4/6)
> Segador#4 sin AG para reaccionar
> Segador#4 queda Expuesto
> Segador#4 queda Moribundo
> Segador#4 recupera 14 AG (Almud) (14/140)
> Almud: Segador#4 +1 Alma Brotada (1/3)
> Segador#4 sobrevive por Necrópolis (1 PS)
> Segador#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Segador#4: impacto critico · bruto 160 → tras defensas 146 · AG −14 · PS −132 · total 146 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#4 (1 vs 0): ataque anulado
> Desvío: AZ4.8 pierde 20 AG
> [RESULTADO] AZ4.8 → Segador#4: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Segador#4 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Segador#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 146 (rival PS −109 · AG −6 · RC 0) · AG gastado 40 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 42/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.2 — AZ4.3 (AZ) → Segador#4
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +2 RC por daño a PS (4/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Segador#4 sin AG para reaccionar
> Segador#4 queda Expuesto
> Segador#4 queda Moribundo
> Segador#4 cae (KO)
> [RESULTADO] AZ4.3 → Segador#4: impacto critico · bruto 160 → tras defensas 146 · AG −8 · PS −138 · total 146 · sin reacción
**Balance:** daño 146 (rival PS −138 · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 162/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Segador#4 (PJ) cae en el ciclo 2, turno 2.

##### Turno 2.3 — AZ4.1 (AZ) → Cazador#2
`Antes · PS 117/335 · AG 2/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Parálisis 4/6 (contadores, sin activar) · Vulnerabilidad (Herida) 5/6 (contadores, sin activar) · Marca 1/6 (contadores, sin activar) · Terror 5/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (3/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (5/6)
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −60 · PS −9 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 85 (rival PS −9 · AG −64 · RC 0) · AG gastado 0 · RC gastado 0 (RC 5/6)
`Después · PS 117/335 · AG 19/165 · RC 5/6 · AP gastada · AS gastada · compradas 0/2 · EE: Parálisis 4/6 (contadores, sin activar) · Vulnerabilidad (Herida) 5/6 (contadores, sin activar) · Marca 1/6 (contadores, sin activar) · Terror 5/6 (contadores, sin activar) · buffs: —`

##### Turno 2.4 — Destructor#1 (PJ) → AZ4.1
`Antes · PS 282/282 · AG 20/120 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Destructor#1 +3 RC por daño a PS (3/9)
> Destructor#1 recupera 12 AG
> Destructor#1 +2 RC (5/9)
> Destructor#1 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> AZ4.1 sufre Vulnerabilidad (Herida) (1 ciclo)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#1:
> AZ4.1 sin AG para reaccionar
> Ira acumulada: 3 cargas → +45 daño
> AZ4.1 queda Moribundo
> Imbuido: +50 perforante al impactar
> AZ4.1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Destructor#1 → AZ4.1: impacto agravado · bruto 120 → tras defensas 142 · AG −0 · PS −142 · total 142 · sin reacción
> Destructor#1 gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de Destructor#1: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> AZ4.1 queda Expuesto
> AZ4.1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Destructor#1 → AZ4.1: impacto basico · bruto 50 → tras defensas 47 · AG −17 · PS −30 · total 47 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor#1:
> Destructor#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Destructor#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
**Balance:** daño 215 (rival PS −198 · AG −2 · RC 0) · AG gastado 20 · RC gastado 4 (RC 1/9)
`Después · PS 282/282 · AG 12/120 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — AZ4.6 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (3/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (5/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#2: impacto critico · bruto 160 → tras defensas 140 · AG −16 · PS −124 · total 140 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 172 (rival PS −124 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.7 — AZ4.7 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (3/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (5/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 101 (rival PS −53 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 145/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.8 — AZ4.4 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 105/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (4/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 48 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 102/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.9 — Cazador#2 (PJ) → AZ4.1
`Antes · PS 46/232 · AG 16/160 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: ignoraEscudo`
> Cazador#2 recupera 16 AG
> Cazador#2 +2 RC (2/9)
> Cazador#2 gasta 1 RC en Fijar Objetivo (1 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ4.1
> Utilidad Carbono: Fijar Objetivo
> Cazador#2 gasta 1 RC en Visión Remota (0 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de Cazador#2:
> AZ4.1 sin AG para reaccionar
> AZ4.1 muere
> AZ4.1 sufre Marca (1 ciclo)
> [RESULTADO] Cazador#2 → AZ4.1: impacto critico · bruto 135 → tras defensas 131 · AG −0 · PS −131 · total 131 · sin reacción
**Balance:** daño 131 (rival PS −131 · AG −17 · RC 0) · AG gastado 0 · RC gastado 2 (RC 0/9)
`Después · PS 46/232 · AG 32/160 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** AZ4.1 (AZ) cae en el ciclo 2, turno 9.

##### Turno 2.10 — AZ4.2 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (5/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Defensa desviar de Cazador#2 (3 vs 0): ataque anulado
> Desvío: AZ4.2 pierde 60 AG
> [RESULTADO] AZ4.2 → Cazador#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Cazador#2: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 32 (rival PS −4 · AG −16 · RC 0) · AG gastado 80 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 82/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.5 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (4/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 queda Moribundo
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cazador#2: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cazador#2 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Cazador#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −106 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 142/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** AZ4.1 (caído) → AZ4.7 → AZ4.3 → Cazador#2 → AZ4.2 → Destructor#1 → AZ4.6 → AZ4.8 → AZ4.4 → Segador#4 (caído) → AZ4.5 → Cronomante#3 (caído).

##### Turno 3.2 — AZ4.7 (AZ) → Cazador#2
`Antes · PS 335/335 · AG 145/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (6/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 cae (KO)
> [RESULTADO] AZ4.7 → Cazador#2: impacto critico · bruto 160 → tras defensas 140 · AG −16 · PS −124 · total 140 · sin reacción
**Balance:** daño 140 (rival PS −124 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 162/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cazador#2 (PJ) cae en el ciclo 3, turno 2.

##### Turno 3.3 — AZ4.3 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 162/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +1 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.3 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (0 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (269/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
**Balance:** daño 124 (rival PS −60 · AG 0 · RC −1) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 145/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — AZ4.2 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 82/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +1 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.2 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Destructor#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 12 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 79/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.6 — Destructor#1 (PJ) → AZ4.2
`Antes · PS 222/282 · AG 12/120 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: imbuir`
> Destructor#1 +4 RC por daño a PS (4/9)
> Destructor#1 recupera 12 AG
> Destructor#1 +2 RC (6/9)
> Destructor#1 gasta 1 RC en Golpe Devastador (5 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ4.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#1:
> Defensa esquivar de AZ4.2 (3 vs 3): ataque anulado
> [RESULTADO] Destructor#1 → AZ4.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Destructor#1:
> Destructor#1 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.2 (2 vs 1): ataque anulado
> [RESULTADO] Destructor#1 → AZ4.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −40 · RC 0) · AG gastado 0 · RC gastado 1 (RC 5/9)
`Después · PS 222/282 · AG 24/120 · RC 5/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: imbuir`

##### Turno 3.7 — AZ4.6 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 142/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Choque de FUE: Destructor#1 es inmune a ser derribado
> Defensa desviar de Destructor#1 (2 vs 2): ataque anulado
> Desvío: AZ4.6 pierde 40 AG
> [RESULTADO] AZ4.6 → Destructor#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (4 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (207/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −4 · PS −55 · total 59 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 65 (rival PS −15 · AG −18 · RC −1) · AG gastado 60 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 99/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.8 — AZ4.8 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 42/165 · RC 4/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (5/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (3 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (194/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Destructor#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (2 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (187/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
**Balance:** daño 118 (rival PS −20 · AG +6 · RC −2) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 39/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.9 — AZ4.4 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 102/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (1 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (180/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.4 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (0 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (220/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 71 (rival PS +33 · AG 0 · RC −2) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 99/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.11 — AZ4.5 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 142/165 · RC 4/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#1: impacto critico · bruto 160 → tras defensas 130 · AG −12 · PS −118 · total 130 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.5 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
**Balance:** daño 195 (rival PS −165 · AG −6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 4
**Orden:** AZ4.5 → Cazador#2 (caído) → AZ4.3 → AZ4.8 → AZ4.6 → AZ4.2 → AZ4.4 → AZ4.1 (caído) → AZ4.7 → Segador#4 (caído) → Destructor#1 → Cronomante#3 (caído).

##### Turno 4.1 — AZ4.5 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −6 · PS −53 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Destructor#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 queda Moribundo
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
**Balance:** daño 118 (rival PS −100 · AG +6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.3 — AZ4.3 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 145/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +2 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Destructor#1: impacto agravado · bruto 89 → tras defensas 59 · AG −12 · PS −47 · total 59 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> [RESULTADO] AZ4.3 → Destructor#1: impacto basico · bruto 36 → tras defensas 6 · AG −6 · PS −0 · total 6 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Destructor#1 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Destructor#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 65 (rival PS −47 · AG −6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.4 — AZ4.8 (AZ) → Destructor#1
`Antes · PS 335/335 · AG 39/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +2 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 muere
> [RESULTADO] AZ4.8 → Destructor#1: impacto critico · bruto 160 → tras defensas 130 · AG −6 · PS −124 · total 130 · sin reacción
**Balance:** daño 130 (rival PS −124 · AG −6 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 56/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Destructor#1 (PJ) cae en el ciclo 4, turno 4.


#### Cierre

- Resultado: **Derrota PJ** en 4 ciclos.
- PS restante: PJ 0/828 (0.0%) · AZ 2345/2680 (87.5%).
- Daño (AG+PS): PJ infligió 564, recibió 2537.
- Soporte PJ: 240 PS curado · 0 escudo · 0 inmunidades consumidas · 23 habilidades.
- Muertes: Cronomante#3 (PJ, c1) · Segador#4 (PJ, c2) · AZ4.1 (AZ, c2) · Cazador#2 (PJ, c3) · Destructor#1 (PJ, c4).

---

### Batalla 7 — Segador · Futurista · Chamán · Cazador vs 8 AZ4

**Semilla:** `20303530` · **Resultado:** Derrota PJ en **4 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 7/8 · **PS PJ:** 0.0% · **PS AZ:** 85.0%.

**Muertes:** 5 (4 PJ · 1 AZ) → 1.3 muertes/ciclo.

#### Fichas de los PJ

**Segador#1** — 182 PS · 140 AG · 12 RC · RS 30. Kit: Sembrado, Forma Etérea, Filo Mortuorio, Empacadora ⓡ, Vendaval, Granjero de Aura, Cosecha en Movimiento, Renovación Anímica, Aqueronte, Nigromancia.

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG | 14 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Futurista#2** — 182 PS · 140 AG · 9 RC · RS 170. Kit: Piezas de Armadura, Prototipos de Robótica, Ingeniería Improvisada, Polímeros Aeroespaciales, Termodinámica Aplicada, Telemetría Avanzada, Armamento Pesado, Infraestructura de Red, Implantes Biotecnológicos, Armadura Técnica, Defensas Adaptativas.

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán#3** — 232 PS · 150 AG · 9 RC · RS 60. Kit: Familiar Espiritual, Mutilación del Alma, Apoptosis, Aullido, Aullido Profano, Caverna, Camada.

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG | 15 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cazador#4** — 232 PS · 160 AG · 9 RC · RS 90. Kit: Fijar Objetivo, Visión Remota, Trampa Improvisada, Ataque Penetrante, Fuego de Apoyo.

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG | 16 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.3 → AZ4.4 → AZ4.2 → AZ4.6 → Segador#1 → AZ4.8 → AZ4.5 → AZ4.7 → AZ4.1 → Cazador#4 → Futurista#2 → Chamán#3.

##### Turno 1.1 — AZ4.3 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Defensa desviar de Segador#1 (2 vs 1): ataque anulado
> Desvío: AZ4.3 pierde 40 AG
> Segador#1 contraataca (−40 AG)
> AZ4.3 resta 2 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Segador#1 → AZ4.3: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> [RESULTADO] AZ4.3 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#1 (2 vs 1): ataque anulado
> Desvío: AZ4.3 pierde 40 AG
> Segador#1 contraataca (−40 AG)
> Defensa esquivar de AZ4.3 (2 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE Segador#1 → AZ4.3: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.3 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#1 (3 vs 1): ataque anulado
> Desvío: AZ4.3 pierde 60 AG
> [RESULTADO] AZ4.3 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −140 · RC 0) · AG gastado 200 · RC gastado 0 (RC 2/6)
`Después · PS 329/335 · AG 0/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 1/6 (contadores, sin activar) · buffs: —`

##### Turno 1.2 — AZ4.4 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −0 · PS −75 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −14 · PS −61 · total 75 · sin reacción
**Balance:** daño 172 (rival PS −144 · AG +14 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.3 — AZ4.2 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
**Balance:** daño 66 (rival PS −24 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — AZ4.6 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 queda Moribundo
> Segador#1 recupera 14 AG (Almud) (14/140)
> Almud: Segador#1 +1 Alma Brotada (1/3)
> Segador#1 sobrevive por Necrópolis (1 PS)
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Segador#1: impacto basico · bruto 36 → tras defensas 22 · AG −14 · PS −8 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Defensa desviar de Segador#1 (2 vs 0): ataque anulado
> Desvío: AZ4.6 pierde 40 AG
> [RESULTADO] AZ4.6 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG
**Balance:** daño 44 (rival PS −13 · AG −6 · RC 0) · AG gastado 60 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 105/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.5 — Segador#1 (PJ) → AZ4.3
`Antes · PS 1/182 · AG 8/140 · RC 4/12 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Segador#1 +1 RC por daño a PS (5/12)
> Segador#1 recupera 14 AG
> Segador#1 +5 RC (10/12)
> Segador#1 gasta 1 RC en Filo Mortuorio (9 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador#1 gasta 3 RC en Granjero de Aura (6 RC)
> Granjero de Aura: aplica 3 Terror a AZ4.3
> Utilidad Carbono: Granjero de Aura
> Ataque AP de Segador#1:
> AZ4.3 sin AG para reaccionar
> Imbuido: +40 quimico al impactar
> Segador#1 cura 30 PS (Hambre Espectral) (31/182)
> AZ4.3 sufre Terror (1 ciclo)
> [RESULTADO] Segador#1 → AZ4.3: impacto agravado · bruto 75 → tras defensas 68 · AG −0 · PS −68 · total 68 · sin reacción
**Balance:** daño 68 (rival PS −68 · AG 0 · RC 0) · AG gastado 0 · RC gastado 4 (RC 6/12) · curación +30
`Después · PS 31/182 · AG 22/140 · RC 6/12 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 1.6 — AZ4.8 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Defensa desviar de Segador#1 (2 vs 2): ataque anulado
> Desvío: AZ4.8 pierde 40 AG
> [RESULTADO] AZ4.8 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 queda Moribundo
> Segador#1 recupera 14 AG (Almud) (14/140)
> Almud: Segador#1 +1 Alma Brotada (2/3)
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −2 · PS −73 · total 75 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Choque de FUE: Segador#1 es derribado
> Defensa desviar de Segador#1 (1 vs 1): ataque anulado
> Desvío: AZ4.8 pierde 20 AG
> [RESULTADO] AZ4.8 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG
**Balance:** daño 75 (rival PS −73 · AG −14 · RC 0) · AG gastado 80 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 85/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.5 (AZ) → Segador#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 cae (KO)
> [RESULTADO] AZ4.5 → Segador#1: impacto agravado · bruto 89 → tras defensas 75 · AG −8 · PS −67 · total 75 · sin reacción
**Balance:** daño 75 (rival PS −67 · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Segador#1 (PJ) cae en el ciclo 1, turno 7.

##### Turno 1.8 — AZ4.7 (AZ) → Futurista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Futurista#2 resta 1 éxito (1 restantes)
> [RESULTADO] AZ4.7 → Futurista#2: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> [RESULTADO] AZ4.7 → Futurista#2: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Defensa esquivar de Futurista#2 (2 vs 1): ataque anulado
> [RESULTADO] AZ4.7 → Futurista#2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 14 (rival PS 0 · AG −74 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.1 (AZ) → Futurista#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Futurista#2 resta 1 éxito (1 restantes)
> [RESULTADO] AZ4.1 → Futurista#2: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Futurista#2 queda Expuesto
> Futurista#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Futurista#2: impacto agravado · bruto 89 → tras defensas 60 · AG −19 · PS −41 · total 60 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Futurista#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 67 (rival PS −41 · AG −52 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.10 — Cazador#4 (PJ) → AZ4.3
`Antes · PS 232/232 · AG 160/160 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cazador#4 recupera 16 AG
> Cazador#4 +2 RC (5/9)
> Cazador#4 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ4.3
> Utilidad Carbono: Fijar Objetivo
> Cazador#4 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#4 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#4: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ4.3 sin AG para reaccionar
> [RESULTADO] Cazador#4 → AZ4.3: impacto critico · bruto 135 → tras defensas 111 · AG −0 · PS −111 · total 111 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador#4:
> AZ4.3 sin AG para reaccionar
> Cazador#4 no logra impactar (0 éxitos)
> [RESULTADO] Cazador#4 → AZ4.3: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#4:
> Cazador#4 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> [RESULTADO] Cazador#4 → AZ4.3: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance:** daño 162 (rival PS −162 · AG 0 · RC 0) · AG gastado 80 · RC gastado 5 (RC 0/9)
`Después · PS 232/232 · AG 80/160 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.11 — Futurista#2 (PJ) → AZ4.3
`Antes · PS 141/182 · AG 14/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Futurista#2: Defensas Adaptativas +1 inmunidad
> Futurista#2 recupera 14 AG
> Futurista#2 +3 RC (6/9)
> Futurista#2 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: Futurista#2 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> Futurista#2 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> Futurista#2 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: Futurista#2 elimina todos sus EE salvo Fractura
> Futurista#2 sufre Fractura (1 ciclo)
> Armadura Técnica: Futurista#2 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Futurista#2:
> Futurista#2 ataca con AS: −2 dados (3→1)
> AZ4.3 sin AG para reaccionar
> Futurista#2 no logra impactar (0 éxitos)
> [RESULTADO] Futurista#2 → AZ4.3: fallo (0 éxitos) · sin reacción
**Balance:** daño 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 5 (RC 1/9) · escudo +60
`Después · PS 141/182 · AG 8/140 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: Fractura [1 ciclo] · buffs: escudo 60, inmunidades 2`

##### Turno 1.12 — Chamán#3 (PJ) → AZ4.3
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#3 recupera 15 AG
> Chamán#3 +3 RC (6/9)
> Chamán#3 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán#3 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán#3 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#3: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#3 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> [RESULTADO] Chamán#3 → AZ4.3: impacto basico · bruto 50 → tras defensas 27 · AG −0 · PS −27 · total 27 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.3 (62 arcano) · EV 16.9 vs arma 12.3 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán#3 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de Chamán#3: perfil 40/45/40, Aturdimiento 0
> AZ4.3 sin AG para reaccionar
> AZ4.3 queda Moribundo
> AZ4.3 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Chamán#3 → AZ4.3: impacto agravado · bruto 85 → tras defensas 62 · AG −0 · PS −62 · total 62 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Chamán#3 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#3: perfil 40/45/40, Aturdimiento 0
> Chamán#3 ataca con AS: −2 dados (4→2)
> AZ4.3 sin AG para reaccionar
> Chamán#3 no logra impactar (0 éxitos)
> [RESULTADO] Chamán#3 → AZ4.3: fallo (0 éxitos) · sin reacción
**Balance:** daño 151 (rival PS −151 · AG +17 · RC 0) · AG gastado 80 · RC gastado 6 (RC 0/9) · inmunidades −1
`Después · PS 232/232 · AG 70/150 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`


#### Ciclo 2
**Orden:** AZ4.8 → Cazador#4 → AZ4.6 → AZ4.4 → Segador#1 (caído) → AZ4.1 → AZ4.7 → Chamán#3 → AZ4.5 → Futurista#2 → AZ4.2 → AZ4.3.

##### Turno 2.1 — AZ4.8 (AZ) → Futurista#2
`Antes · PS 335/335 · AG 85/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (3/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (5/6)
> Futurista#2 sin AG para reaccionar
> Futurista#2: escudo absorbe 60 (0 restante)
> Futurista#2: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ4.8 → Futurista#2: impacto agravado · bruto 89 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (19 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> Futurista#2: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ4.8 → Futurista#2: impacto agravado · bruto 89 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (79 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> [RESULTADO] AZ4.8 → Futurista#2: impacto basico · bruto 36 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
**Balance:** daño 26 (rival PS −26 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 82/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.2 — Cazador#4 (PJ) → AZ4.3
`Antes · PS 232/232 · AG 80/160 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cazador#4 +2 RC por daño a PS (2/9)
> Cazador#4 recupera 16 AG
> Cazador#4 +2 RC (4/9)
> Cazador#4 gasta 1 RC en Fijar Objetivo (3 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> AZ4.3 sufre Marca (1 ciclo)
> Fijar Objetivo: aplica 1 Marca a AZ4.3
> Utilidad Carbono: Fijar Objetivo
> Cazador#4 gasta 1 RC en Visión Remota (2 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de Cazador#4:
> AZ4.3 sin AG para reaccionar
> AZ4.3 cae (KO)
> [RESULTADO] Cazador#4 → AZ4.3: impacto critico · bruto 135 → tras defensas 111 · AG −0 · PS −111 · total 111 · sin reacción
**Balance:** daño 111 (rival PS −111 · AG −17 · RC 0) · AG gastado 0 · RC gastado 2 (RC 2/9)
`Después · PS 232/232 · AG 96/160 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** AZ4.3 (AZ) cae en el ciclo 2, turno 2.

##### Turno 2.3 — AZ4.6 (AZ) → Futurista#2
`Antes · PS 335/335 · AG 105/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +2 RC por daño a PS (4/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Futurista#2 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Futurista#2: impacto basico · bruto 36 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Futurista#2: impacto basico · bruto 36 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> Futurista#2 queda Moribundo
> Futurista#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Futurista#2: impacto agravado · bruto 89 → tras defensas 79 · AG −0 · PS −79 · total 79 · sin reacción
**Balance:** daño 131 (rival PS −131 · AG +6 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 102/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.4 (AZ) → Futurista#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +3 RC por daño a PS (5/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Futurista#2 sin AG para reaccionar
> [RESULTADO] AZ4.4 → Futurista#2: impacto agravado · bruto 89 → tras defensas 79 · AG −0 · PS −79 · total 79 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Futurista#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Futurista#2 sin AG para reaccionar
> Futurista#2 cae (KO)
> [RESULTADO] AZ4.4 → Futurista#2: impacto agravado · bruto 89 → tras defensas 79 · AG −0 · PS −79 · total 79 · sin reacción
**Balance:** daño 158 (rival PS −158 · AG −14 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** Futurista#2 (PJ) cae en el ciclo 2, turno 4.

##### Turno 2.6 — AZ4.1 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 +1 RC por daño a PS (3/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (5/6)
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Chamán#3: impacto agravado · bruto 89 → tras defensas 73 · AG −50 · PS −23 · total 73 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Chamán#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −28 · AG −55 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.7 — AZ4.7 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (4/6)
> Chamán#3 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Chamán#3: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Chamán#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 20 (rival PS −5 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 142/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.8 — Chamán#3 (PJ) → AZ4.1
`Antes · PS 199/232 · AG 15/150 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#3 +3 RC por daño a PS (3/9)
> Chamán#3 recupera 15 AG
> Chamán#3 +3 RC (6/9)
> Chamán#3 gasta 3 RC en Aullido Profano (3 RC)
> Aullido Profano de Chamán#3: perfil 50/15/20, Aturdimiento 0, fractura 3
> Defensa rebatir de AZ4.1 (2 vs 1): ataque anulado
> Rebate: Chamán#3 pierde 40 AG
> [RESULTADO] Chamán#3 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> Chamán#3 gasta 3 RC en Aullido Profano (0 RC)
> Aullido Profano de Chamán#3: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#3 ataca con AS: −2 dados (4→2)
> Defensa rebatir de AZ4.1 (3 vs 0): ataque anulado
> Rebate: Chamán#3 pierde 60 AG
> [RESULTADO] Chamán#3 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (62 arcano) · EV 16.9 vs arma 12.3 (familiar)
> Chamán#3 cura 33 PS (Transfusión Anímica (aliado)) (232/232)
**Balance:** daño 62 (rival PS −62 · AG −60 · RC 0) · AG gastado 100 · RC gastado 6 (RC 0/9) · curación +33 · inmunidades −1
`Después · PS 232/232 · AG 0/150 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 2.9 — AZ4.5 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +1 RC por daño a PS (3/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (5/6)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#3: impacto agravado · bruto 89 → tras defensas 73 · AG −0 · PS −73 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −83 · AG +15 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 145/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.2 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (5/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Chamán#3: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Chamán#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −63 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** AZ4.7 → AZ4.8 → AZ4.2 → AZ4.5 → AZ4.4 → Segador#1 (caído) → Chamán#3 → Futurista#2 (caído) → AZ4.3 (caído) → AZ4.6 → AZ4.1 → Cazador#4.

##### Turno 3.1 — AZ4.7 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 142/165 · RC 4/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (5/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#3: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −68 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.2 — AZ4.8 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 82/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 queda Moribundo
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Chamán#3: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Chamán#3: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −68 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 79/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.3 — AZ4.2 (AZ) → Chamán#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +2 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Chamán#3 sin AG para reaccionar
> Chamán#3 queda Expuesto
> Chamán#3 cae (KO)
> [RESULTADO] AZ4.2 → Chamán#3: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
**Balance:** daño 73 (rival PS −58 · AG −15 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 159/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Chamán#3 (PJ) cae en el ciclo 3, turno 3.

##### Turno 3.4 — AZ4.5 (AZ) → Cazador#4
`Antes · PS 335/335 · AG 145/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +3 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> [RESULTADO] AZ4.5 → Cazador#4: impacto agravado · bruto 89 → tras defensas 69 · AG −69 · PS −0 · total 69 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −7 · PS −9 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 101 (rival PS −9 · AG −80 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — AZ4.4 (AZ) → Cazador#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#4: impacto critico · bruto 160 → tras defensas 140 · AG −16 · PS −124 · total 140 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Cazador#4: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
**Balance:** daño 225 (rival PS −177 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.10 — AZ4.6 (AZ) → Cazador#4
`Antes · PS 335/335 · AG 102/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +3 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 48 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 99/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.11 — AZ4.1 (AZ) → Cazador#4
`Antes · PS 273/335 · AG 82/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 +2 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 queda Moribundo
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#4: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#4: impacto agravado · bruto 89 → tras defensas 69 · AG −16 · PS −53 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cazador#4: impacto basico · bruto 36 → tras defensas 16 · AG −16 · PS −0 · total 16 · sin reacción
**Balance:** daño 154 (rival PS −106 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 273/335 · AG 79/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.12 — Cazador#4 (PJ) → AZ4.1
`Antes · PS -60/232 · AG 16/160 · RC 2/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cazador#4 +1 RC por daño a PS (3/9)
> Cazador#4 recupera 16 AG
> Cazador#4 estabiliza 10 PS (moribundo: -50)
> Cazador#4 +2 RC (5/9)
> Cazador#4 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ4.1
> Utilidad Carbono: Fijar Objetivo
> Cazador#4 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#4 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#4: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ4.1 resta 3 éxitos (1 restantes)
> [RESULTADO] Cazador#4 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#4:
> Cazador#4 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (3 vs 1): ataque anulado
> [RESULTADO] Cazador#4 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 6 (rival PS −6 · AG −40 · RC 0) · AG gastado 20 · RC gastado 5 (RC 0/9)
`Después · PS -50/232 · AG 12/160 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 4
**Orden:** AZ4.6 → AZ4.7 → AZ4.5 → AZ4.1 → AZ4.8 → AZ4.4 → AZ4.2 → Cazador#4 → Chamán#3 (caído) → Futurista#2 (caído) → AZ4.3 (caído) → Segador#1 (caído).

##### Turno 4.1 — AZ4.6 (AZ) → Cazador#4
`Antes · PS 335/335 · AG 99/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Cazador#4 sin AG para reaccionar
> Cazador#4 queda Expuesto
> Cazador#4 cae (KO)
> [RESULTADO] AZ4.6 → Cazador#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −57 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 116/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cazador#4 (PJ) cae en el ciclo 4, turno 1.


#### Cierre

- Resultado: **Derrota PJ** en 4 ciclos.
- PS restante: PJ 0/828 (0.0%) · AZ 2277/2680 (85.0%).
- Daño (AG+PS): PJ infligió 566, recibió 2043.
- Soporte PJ: 63 PS curado · 60 escudo · 4 inmunidades consumidas · 19 habilidades.
- Muertes: Segador#1 (PJ, c1) · AZ4.3 (AZ, c2) · Futurista#2 (PJ, c2) · Chamán#3 (PJ, c3) · Cazador#4 (PJ, c4).

---

### Batalla 8 — Velocista · Cronomante · Guardián · Aberrante vs 8 AZ4

**Semilla:** `20299366` · **Resultado:** Derrota PJ en **4 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 8/8 · **PS PJ:** 0.0% · **PS AZ:** 91.6%.

**Muertes:** 4 (4 PJ · 0 AZ) → 1 muertes/ciclo.

#### Fichas de los PJ

**Velocista#1** — 232 PS · 170 AG · 9 RC · RS 60. Kit: Combinación Lumínica, Gancho, Flujo, Patada Quebradora, Esquive Perfecto, Aceleración, Tag, Cierre.

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG | 17 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cronomante#2** — 132 PS · 160 AG · 12 RC · RS 30. Kit: Bucle de Época, Oxidación, Aceleración, En Punto, Crescendo, Ajuste de Agujas, Prórroga, Reverberación, Reloj de Bolsillo, Anacronismo, Pausa.

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG | 16 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Guardián#3** — 232 PS · 140 AG · 9 RC · RS 90. Kit: Bendición, Alas Doradas, Golpe del Juicio, Esquirla Luminosa, Aleteo Majestuoso, Fronteras del Edén, Omnipresencia, Justicia Desde el Cielo, Via Crucis, Tentación Oscura, El Sandwich de la Doble Muerte de Historias Corrientes.

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante#4** — 382 PS · 120 AG · 9 RC · RS 90. Kit: Pozo Aberrante, Depredación, Garras Terribles, Garras Extensibles, Pozo Protector, Pozo Afligidor, Erupción Aberrante (II-7 s/nombre en doc), Gran Vórtice, Cuerpo Fluido.

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG | 12 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.1 → Guardián#3 → AZ4.2 → Cronomante#2 → AZ4.3 → AZ4.6 → AZ4.7 → Velocista#1 → AZ4.5 → AZ4.8 → Aberrante#4 → AZ4.4.

##### Turno 1.1 — AZ4.1 (AZ) → Cronomante#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Choque de FUE: Cronomante#2 es derribado
> Defensa desviar de Cronomante#2 (1 vs 1): ataque anulado
> Desvío: AZ4.1 pierde 20 AG
> Cronomante#2 contraataca (−40 AG)
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE Cronomante#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.1 → Cronomante#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> [RESULTADO] AZ4.1 → Cronomante#2: impacto agravado · bruto 89 → tras defensas 75 · AG −75 · PS −0 · total 75 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Cronomante#2: impacto agravado · bruto 89 → tras defensas 75 · AG −5 · PS −70 · total 75 · sin reacción
**Balance:** daño 150 (rival PS −70 · AG −144 · RC 0) · AG gastado 60 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 105/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — Guardián#3 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#3 recupera 14 AG
> Guardián#3 +1 RC (4/9)
> Guardián#3 gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián#3 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián#3:
> Choque de FUE: Guardián#3 es derribado
> Defensa esquivar de AZ4.1 (1 vs 1): ataque anulado
> [RESULTADO] Guardián#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián#3:
> Defensa esquivar de AZ4.1 (2 vs 2): ataque anulado
> [RESULTADO] Guardián#3 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#3:
> Guardián#3 ataca con AS: −2 dados (4→2)
> AZ4.1 resta 1 éxito (1 restantes)
> [RESULTADO] Guardián#3 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
**Balance:** daño 6 (rival PS −6 · AG −60 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3/9)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: inmunidades 1`

##### Turno 1.3 — AZ4.2 (AZ) → Cronomante#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Cronomante#2: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 queda Moribundo
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Cronomante#2: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Cronomante#2: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
**Balance:** daño 172 (rival PS −124 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — Cronomante#2 (PJ) → AZ4.1
`Antes · PS -62/132 · AG 16/160 · RC 4/12 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Cronomante#2 se levanta
> Cronomante#2 recupera 16 AG
> Cronomante#2 estabiliza 10 PS (moribundo: -52)
> Cronomante#2 +4 RC (8/12)
> Cronomante#2 gasta 1 RC en En Punto (7 RC)
> En Punto: +2 contador de iniciativa (2)
> Utilidad Carbono: En Punto
> Ataque AP de Cronomante#2:
> AZ4.1 resta 2 éxitos (1 restantes)
> [RESULTADO] Cronomante#2 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> Cronomante#2 gasta 1 RC en Fundición Temporal (AS) (6 RC)
> Fundición Temporal: acción AS adicional
> Cronomante#2 gasta 1 RC en Oxidación (5 RC)
> Oxidación de Cronomante#2: perfil 40/15/20, Aturdimiento 0, paralisis 2
> Cronomante#2 ataca con AS: −2 dados (4→2)
> [RESULTADO] Cronomante#2 → AZ4.1: impacto basico · bruto 40 → tras defensas 17 · AG −0 · PS −17 · total 17 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Cronomante#2 gasta 1 RC en Oxidación (4 RC)
> Oxidación de Cronomante#2: perfil 40/15/20, Aturdimiento 0, paralisis 2
> Cronomante#2 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> Cronomante#2 no logra impactar (0 éxitos)
> [RESULTADO] Cronomante#2 → AZ4.1: fallo (0 éxitos) · sin reacción
**Balance:** daño 23 (rival PS −23 · AG −40 · RC 0) · AG gastado 20 · RC gastado 4 (RC 4/12)
`Después · PS -52/132 · AG 12/160 · RC 4/12 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.5 — AZ4.3 (AZ) → Cronomante#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Cronomante#2 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Cronomante#2: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#2: impacto basico · bruto 36 → tras defensas 22 · AG −12 · PS −10 · total 22 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Cronomante#2: impacto basico · bruto 36 → tras defensas 22 · AG −16 · PS −6 · total 22 · sin reacción
**Balance:** daño 44 (rival PS −16 · AG +4 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.6 — AZ4.6 (AZ) → Cronomante#2
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 cae (KO)
> [RESULTADO] AZ4.6 → Cronomante#2: impacto agravado · bruto 89 → tras defensas 75 · AG −16 · PS −59 · total 75 · sin reacción
**Balance:** daño 75 (rival PS −59 · AG −16 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Cronomante#2 (PJ) cae en el ciclo 1, turno 6.

##### Turno 1.7 — AZ4.7 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> [RESULTADO] AZ4.7 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −73 · PS −0 · total 73 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Defensa desviar de Velocista#1 (1 vs 0): ataque anulado
> Desvío: AZ4.7 pierde 20 AG
> Velocista#1 contraataca (−40 AG)
> AZ4.7 resta 1 éxito (1 restantes)
> [RESULTADO] CONTRATAQUE Velocista#1 → AZ4.7: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> [RESULTADO] AZ4.7 → Velocista#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −3 · AG −153 · RC 0) · AG gastado 60 · RC gastado 0 (RC 2/6)
`Después · PS 329/335 · AG 105/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 1/6 (contadores, sin activar) · buffs: —`

##### Turno 1.8 — Velocista#1 (PJ) → AZ4.1
`Antes · PS 229/232 · AG 17/170 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#1 +1 RC por daño a PS (4/9)
> Velocista#1 recupera 17 AG
> Velocista#1 +2 RC (6/9)
> Velocista#1 gasta 3 RC en Cierre (3 RC)
> Cierre de Velocista#1: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ4.1 sin AG para reaccionar
> AZ4.1 queda Expuesto
> AZ4.1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Velocista#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −5 · PS −1 · total 6 · sin reacción
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#1:
> Velocista#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Velocista#1 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance:** daño 63 (rival PS −58 · AG +12 · RC 0) · AG gastado 20 · RC gastado 3 (RC 3/9)
`Después · PS 229/232 · AG 14/170 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.9 — AZ4.5 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −14 · PS −59 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Velocista#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −62 · AG +3 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.10 — AZ4.8 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Velocista#1: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 93 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.11 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (6/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#4 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Aberrante#4 no logra impactar (0 éxitos)
> [RESULTADO] Aberrante#4 → AZ4.1: fallo (0 éxitos) · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Aberrante#4:
> AZ4.1 sin AG para reaccionar
> Aberrante#4 no logra impactar (0 éxitos)
> [RESULTADO] Aberrante#4 → AZ4.1: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Contagio: Aberrante#4 transfiere Parálisis a AZ4.1
> [RESULTADO] Aberrante#4 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 6 (rival PS −6 · AG 0 · RC 0) · AG gastado 80 · RC gastado 5 (RC 1/9)
`Después · PS 382/382 · AG 40/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 1.12 — AZ4.4 (AZ) → Velocista#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Velocista#1: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −62 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 2
**Orden:** Cronomante#2 (caído) → AZ4.7 → AZ4.1 → AZ4.8 → AZ4.3 → Aberrante#4 → Velocista#1 → Guardián#3 → AZ4.2 → AZ4.4 → AZ4.5 → AZ4.6.

##### Turno 2.2 — AZ4.7 (AZ) → Velocista#1
`Antes · PS 329/335 · AG 105/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Marca 1/6 (contadores, sin activar) · buffs: —`
> AZ4.7 +1 RC por daño a PS (3/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (5/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 queda Moribundo
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Velocista#1 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Velocista#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 146 (rival PS −112 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 329/335 · AG 102/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 1/6 (contadores, sin activar) · buffs: —`

##### Turno 2.3 — AZ4.1 (AZ) → Velocista#1
`Antes · PS 242/335 · AG 17/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Debilidad 1/6 (contadores, sin activar) · Parálisis 5/6 (contadores, sin activar) · Vulnerabilidad (Herida) 2/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Terror 4/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (3/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (5/6)
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 cae (KO)
> [RESULTADO] AZ4.1 → Velocista#1: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 73 (rival PS −56 · AG −17 · RC 0) · AG gastado 0 · RC gastado 0 (RC 5/6)
`Después · PS 242/335 · AG 34/165 · RC 5/6 · AP gastada · AS libre · compradas 0/2 · EE: Debilidad 1/6 (contadores, sin activar) · Parálisis 5/6 (contadores, sin activar) · Vulnerabilidad (Herida) 2/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Terror 4/6 (contadores, sin activar) · Cansancio 1/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar) · buffs: —`
**[MUERTE]** Velocista#1 (PJ) cae en el ciclo 2, turno 3.

##### Turno 2.4 — AZ4.8 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +2 RC por daño a PS (4/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Guardián#3: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ4.8 → Guardián#3: impacto agravado · bruto 89 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (69 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Defensa desviar de Guardián#3 (2 vs 0): ataque anulado
> Desvío: AZ4.8 pierde 40 AG
> [RESULTADO] AZ4.8 → Guardián#3: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −0 · PS −16 · total 16 · reacción −20 AG
**Balance:** daño 16 (rival PS −16 · AG −46 · RC 0) · AG gastado 60 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 102/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — AZ4.3 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +2 RC por daño a PS (4/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#3: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Guardián#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 85 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.6 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 40/120 · RC 1/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#4 +1 RC por daño a PS (2/9)
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (5/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (4 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ4.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (3 RC)
> AZ4.1 sufre Parálisis (1 ciclo)
> Utilidad Carbono: Pozo Afligidor
> Aberrante#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (0 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante#4 ataca con AS: −2 dados (3→1)
> Choque de FUE: Aberrante#4 es derribado
> Defensa rebatir de AZ4.1 (0 vs 0): ataque anulado
> [RESULTADO] Aberrante#4 → AZ4.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Aberrante#4 no logra impactar (0 éxitos)
> [RESULTADO] Aberrante#4 → AZ4.1: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Contagio: Aberrante#4 transfiere Parálisis a AZ4.1
> [RESULTADO] Aberrante#4 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 6 (rival PS −6 · AG −20 · RC 0) · AG gastado 40 · RC gastado 5 (RC 0/9)
`Después · PS 382/382 · AG 12/120 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`

##### Turno 2.8 — Guardián#3 (PJ) → AZ4.1
`Antes · PS 159/232 · AG 14/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#3 +1 RC por daño a PS (4/9)
> Guardián#3 se levanta
> Guardián#3 recupera 14 AG
> Guardián#3 +1 RC (5/9)
> Guardián#3 gasta 1 RC en Fronteras del Edén (4 RC)
> Guardián#3 recupera 14 AG (Fronteras del Edén (réplica)) (42/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián#3
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián#3:
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Guardián#3 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#3:
> Guardián#3 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Guardián#3 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 57 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 1 (RC 4/9)
`Después · PS 159/232 · AG 22/140 · RC 4/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.9 — AZ4.2 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (5/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Defensa desviar de Guardián#3 (3 vs 2): ataque anulado
> Desvío: AZ4.2 pierde 60 AG
> [RESULTADO] AZ4.2 → Guardián#3: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Guardián#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Guardián#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 80 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 82/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.10 — AZ4.4 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +3 RC por daño a PS (5/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Guardián#3 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Guardián#3: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Guardián#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −2 · PS −14 · total 16 · sin reacción
**Balance:** daño 16 (rival PS −14 · AG +12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.5 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +2 RC por daño a PS (4/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#3: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#3: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 154 (rival PS −112 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.12 — AZ4.6 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (3/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (5/6)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> AZ4.6 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.6 → Guardián#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 32 (rival PS −4 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 145/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** Cronomante#2 (caído) → AZ4.3 → Velocista#1 (caído) → Guardián#3 → Aberrante#4 → AZ4.6 → AZ4.8 → AZ4.7 → AZ4.4 → AZ4.1 → AZ4.5 → AZ4.2.

##### Turno 3.2 — AZ4.3 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +2 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 48 (rival PS −6 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.4 — Guardián#3 (PJ) → AZ4.1
`Antes · PS 23/232 · AG 14/140 · RC 4/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#3 +2 RC por daño a PS (6/9)
> Guardián#3 recupera 14 AG
> Guardián#3 +1 RC (7/9)
> Guardián#3 gasta 1 RC en Fronteras del Edén (6 RC)
> Guardián#3 recupera 14 AG (Fronteras del Edén (réplica)) (42/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián#3
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián#3:
> AZ4.1 sin AG para reaccionar
> AZ4.1 sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián#3 → AZ4.1: impacto agravado · bruto 75 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#3:
> Guardián#3 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> Guardián#3 no logra impactar (0 éxitos)
> [RESULTADO] Guardián#3 → AZ4.1: fallo (0 éxitos) · sin reacción
**Balance:** daño 51 (rival PS −51 · AG 0 · RC 0) · AG gastado 20 · RC gastado 1 (RC 6/9)
`Después · PS 23/232 · AG 22/140 · RC 6/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — Aberrante#4 (PJ) → AZ4.1
`Antes · PS 382/382 · AG 12/120 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Aberrante#4 +1 RC por daño a PS (1/9)
> Aberrante#4 se levanta
> Aberrante#4 recupera 12 AG
> Aberrante#4 +3 RC (4/9)
> Aberrante#4 gasta 1 RC en Garras Terribles (3 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ4.1
> Utilidad Carbono: Garras Terribles
> Aberrante#4 gasta 1 RC en Pozo Afligidor (2 RC)
> Utilidad Carbono: Pozo Afligidor
> Ataque AS de Aberrante#4:
> Aberrante#4 ataca con AS: −2 dados (3→1)
> AZ4.1 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante#4 transfiere Parálisis a AZ4.1
> AZ4.1 ve extendido Terror
> [RESULTADO] Aberrante#4 → AZ4.1: impacto basico · bruto 30 → tras defensas 13 · AG −0 · PS −13 · total 13 · sin reacción
**Balance:** daño 13 (rival PS −13 · AG 0 · RC 0) · AG gastado 0 · RC gastado 2 (RC 2/9)
`Después · PS 382/382 · AG 24/120 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 3.6 — AZ4.6 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 145/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +2 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Defensa desviar de Guardián#3 (3 vs 1): ataque anulado
> Desvío: AZ4.6 pierde 60 AG
> [RESULTADO] AZ4.6 → Guardián#3: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −2 · PS −14 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 32 (rival PS −16 · AG −8 · RC 0) · AG gastado 80 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 82/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.7 — AZ4.8 (AZ) → Guardián#3
`Antes · PS 335/335 · AG 102/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 queda Moribundo
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Guardián#3: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> AZ4.8 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.8 → Guardián#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Guardián#3: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 85 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 99/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.8 — AZ4.7 (AZ) → Guardián#3
`Antes · PS 329/335 · AG 102/165 · RC 5/6 · AP/AS se reinician al inicio · EE: Marca 1/6 (contadores, sin activar) · buffs: —`
> AZ4.7 +2 RC por daño a PS (6/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Guardián#3 sin AG para reaccionar
> Guardián#3 queda Expuesto
> Guardián#3 cae (KO)
> [RESULTADO] AZ4.7 → Guardián#3: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −55 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 329/335 · AG 119/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: Marca 1/6 (contadores, sin activar) · buffs: —`
**[MUERTE]** Guardián#3 (PJ) cae en el ciclo 3, turno 8.

##### Turno 3.9 — AZ4.4 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +1 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Aberrante#4 resta 1 éxito (1 restantes)
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −4 · PS −12 · total 16 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 101 (rival PS −73 · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.10 — AZ4.1 (AZ) → Aberrante#4
`Antes · PS 115/335 · AG 14/165 · RC 5/6 · AP/AS se reinician al inicio · EE: Terror [2 ciclos] · Parálisis [1 ciclo] · Debilidad [1 ciclo] · Parálisis 3/6 contadores · Vulnerabilidad (Herida) 2/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> AZ4.1 se recupera de Parálisis
> AZ4.1 se recupera de Debilidad
> Aberrante#4 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 16 (rival PS −4 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 115/335 · AG 11/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: Terror [1 ciclo] · Parálisis 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 2/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · buffs: —`

##### Turno 3.11 — AZ4.5 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +3 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 154 (rival PS −118 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.12 — AZ4.2 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 82/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Aberrante#4: fallo (0 éxitos) · sin reacción
**Balance:** daño 69 (rival PS −57 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 79/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 4
**Orden:** Cronomante#2 (caído) → AZ4.4 → Guardián#3 (caído) → AZ4.5 → Velocista#1 (caído) → AZ4.1 → AZ4.2 → Aberrante#4 → AZ4.3 → AZ4.6 → AZ4.8 → AZ4.7.

##### Turno 4.2 — AZ4.4 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +3 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 154 (rival PS −118 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.4 — AZ4.5 (AZ) → Aberrante#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +3 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 queda Moribundo
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Aberrante#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Aberrante#4: impacto basico · bruto 36 → tras defensas 16 · AG −12 · PS −4 · total 16 · sin reacción
**Balance:** daño 85 (rival PS −61 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 136/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 4.6 — AZ4.1 (AZ) → Aberrante#4
`Antes · PS 115/335 · AG 11/165 · RC 6/6 · AP/AS se reinician al inicio · EE: Terror [1 ciclo] · Parálisis 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 2/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · buffs: —`
> AZ4.1 +1 RC por daño a PS (6/6)
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (6/6)
> AZ4.1 se recupera de Terror
> Aberrante#4 sin AG para reaccionar
> Aberrante#4 queda Expuesto
> Aberrante#4 cae (KO)
> [RESULTADO] AZ4.1 → Aberrante#4: impacto agravado · bruto 89 → tras defensas 69 · AG −12 · PS −57 · total 69 · sin reacción
**Balance:** daño 69 (rival PS −57 · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 115/335 · AG 28/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: Parálisis 3/6 (contadores, sin activar) · Vulnerabilidad (Herida) 2/6 (contadores, sin activar) · Marca 3/6 (contadores, sin activar) · Cansancio 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · buffs: —`
**[MUERTE]** Aberrante#4 (PJ) cae en el ciclo 4, turno 6.


#### Cierre

- Resultado: **Derrota PJ** en 4 ciclos.
- PS restante: PJ 0/978 (0.0%) · AZ 2454/2680 (91.6%).
- Daño (AG+PS): PJ infligió 231, recibió 2237.
- Soporte PJ: 0 PS curado · 0 escudo · 1 inmunidades consumidas · 15 habilidades.
- Muertes: Cronomante#2 (PJ, c1) · Velocista#1 (PJ, c2) · Guardián#3 (PJ, c3) · Aberrante#4 (PJ, c4).

---

### Batalla 9 — Guardián · Velocista · Futurista · Chamán vs 8 AZ4

**Semilla:** `20339876` · **Resultado:** Derrota PJ en **4 ciclos** · **PJ vivos:** 0/4 · **AZ vivos:** 7/8 · **PS PJ:** 0.0% · **PS AZ:** 84.6%.

**Muertes:** 5 (4 PJ · 1 AZ) → 1.3 muertes/ciclo.

#### Fichas de los PJ

**Guardián#1** — 232 PS · 140 AG · 9 RC · RS 90. Kit: Bendición, Alas Doradas, Golpe del Juicio, Esquirla Luminosa, Aleteo Majestuoso, Fronteras del Edén, Omnipresencia, Justicia Desde el Cielo, Via Crucis, Tentación Oscura, El Sandwich de la Doble Muerte de Historias Corrientes.

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista#2** — 232 PS · 170 AG · 9 RC · RS 60. Kit: Combinación Lumínica, Gancho, Flujo, Patada Quebradora, Esquive Perfecto, Aceleración, Tag, Cierre.

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG | 17 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Futurista#3** — 182 PS · 140 AG · 9 RC · RS 170. Kit: Piezas de Armadura, Prototipos de Robótica, Ingeniería Improvisada, Polímeros Aeroespaciales, Termodinámica Aplicada, Telemetría Avanzada, Armamento Pesado, Infraestructura de Red, Implantes Biotecnológicos, Armadura Técnica, Defensas Adaptativas.

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG | 14 |
| RS total / reparto | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán#4** — 232 PS · 150 AG · 9 RC · RS 60. Kit: Familiar Espiritual, Mutilación del Alma, Apoptosis, Aullido, Aullido Profano, Caverna, Camada.

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG | 15 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 4 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

#### Amenazas

| Campo | Valor |
| --- | --- |
| Cantidad | 8 × AZ4 |
| PS / AG / RS por amenaza | 335 / 165 / 211 |
| RC por turno | 2 |
| Daño calibrado | 160 por golpe |
| TEC | 4 |

#### Combate

**Calibración AZ4:** daño bruto medio contra la party 160 → aplicado 160 por golpe · TEC única del combate 4.

#### Ciclo 1
**Orden:** AZ4.1 → Velocista#2 → AZ4.3 → Guardián#1 → AZ4.7 → AZ4.2 → AZ4.6 → AZ4.8 → AZ4.5 → Futurista#3 → AZ4.4 → Chamán#4.

##### Turno 1.1 — AZ4.1 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (2/6)
> Choque de FUE: Futurista#3 es derribado
> Defensa esquivar de Futurista#3 (1 vs 1): ataque anulado
> [RESULTADO] AZ4.1 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Defensa esquivar de Futurista#3 (1 vs 0): ataque anulado
> [RESULTADO] AZ4.1 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.1 ataca con AS: −2 dados (4→2)
> [RESULTADO] AZ4.1 → Futurista#3: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · reacción −20 AG
**Balance:** daño 7 (rival PS 0 · AG −67 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — Velocista#2 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#2 recupera 17 AG
> Velocista#2 +2 RC (5/9)
> Velocista#2 gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ4.1 (1 vs 1): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> [RESULTADO] Velocista#2 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista#2 gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista#2: perfil 30/45/60, Aturdimiento 0, herida 1
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (3 vs 0): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.1 (2 vs 1): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 6 (rival PS −6 · AG −100 · RC 0) · AG gastado 100 · RC gastado 4 (RC 1/9)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: — · buffs: —`

##### Turno 1.3 — AZ4.3 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (2/6)
> Defensa esquivar de Futurista#3 (1 vs 1): ataque anulado
> [RESULTADO] AZ4.3 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Defensa esquivar de Futurista#3 (1 vs 0): ataque anulado
> [RESULTADO] AZ4.3 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Defensa esquivar de Futurista#3 (1 vs 0): ataque anulado
> [RESULTADO] AZ4.3 → Futurista#3: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.4 — Guardián#1 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#1 recupera 14 AG
> Guardián#1 +1 RC (4/9)
> Guardián#1 gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián#1 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián#1:
> Defensa esquivar de AZ4.1 (2 vs 2): ataque anulado
> [RESULTADO] Guardián#1 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián#1:
> AZ4.1 resta 1 éxito (1 restantes)
> [RESULTADO] Guardián#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#1:
> Guardián#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Guardián#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 12 (rival PS −12 · AG −40 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3/9)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: inmunidades 1`

##### Turno 1.5 — AZ4.7 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (2/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Expuesto
> Futurista#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Futurista#3: impacto agravado · bruto 89 → tras defensas 60 · AG −13 · PS −47 · total 60 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Expuesto
> Futurista#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Futurista#3: impacto agravado · bruto 89 → tras defensas 60 · AG −14 · PS −46 · total 60 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> AZ4.7 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.7 → Futurista#3: fallo (0 éxitos) · sin reacción
**Balance:** daño 120 (rival PS −93 · AG +1 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.6 — AZ4.2 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (2/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Expuesto
> Futurista#3 queda Moribundo
> Futurista#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Futurista#3: impacto critico · bruto 160 → tras defensas 131 · AG −14 · PS −117 · total 131 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Futurista#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> [RESULTADO] AZ4.2 → Futurista#3: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · sin reacción
**Balance:** daño 138 (rival PS −117 · AG −7 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.7 — AZ4.6 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (2/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Expuesto
> Futurista#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Futurista#3: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> [RESULTADO] AZ4.6 → Futurista#3: impacto basico · bruto 36 → tras defensas 7 · AG −7 · PS −0 · total 7 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Expuesto
> Futurista#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Futurista#3: impacto agravado · bruto 89 → tras defensas 60 · AG −7 · PS −53 · total 60 · sin reacción
**Balance:** daño 74 (rival PS −53 · AG +7 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.8 — AZ4.8 (AZ) → Futurista#3
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (2/6)
> Futurista#3 sin AG para reaccionar
> Futurista#3 queda Expuesto
> Futurista#3 cae (KO)
> [RESULTADO] AZ4.8 → Futurista#3: impacto agravado · bruto 89 → tras defensas 60 · AG −14 · PS −46 · total 60 · sin reacción
**Balance:** daño 60 (rival PS −46 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 165/165 · RC 2/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Futurista#3 (PJ) cae en el ciclo 1, turno 8.

##### Turno 1.9 — AZ4.5 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (2/6)
> Defensa desviar de Guardián#1 (4 vs 2): ataque anulado
> Desvío: AZ4.5 pierde 80 AG
> Guardián#1 contraataca (−40 AG)
> Defensa esquivar de AZ4.5 (3 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE Guardián#1 → AZ4.5: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ4.5 → Guardián#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ4.5 → Guardián#1: impacto basico · bruto 36 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (16 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −0 · PS −16 · total 16 · sin reacción
**Balance:** daño 16 (rival PS −16 · AG −46 · RC 0) · AG gastado 120 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 45/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.11 — AZ4.4 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 165/165 · RC 0/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (2/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Guardián#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 138 (rival PS −110 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 2/6)
`Después · PS 335/335 · AG 145/165 · RC 2/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.12 — Chamán#4 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 recupera 15 AG
> Chamán#4 +3 RC (6/9)
> Chamán#4 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán#4 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto basico · bruto 50 → tras defensas 27 · AG −0 · PS −27 · total 27 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (62 arcano) · EV 16.9 vs arma 12.3 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 85 → tras defensas 62 · AG −0 · PS −62 · total 62 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 85 → tras defensas 62 · AG −0 · PS −62 · total 62 · sin reacción
**Balance:** daño 213 (rival PS −213 · AG 0 · RC 0) · AG gastado 80 · RC gastado 6 (RC 0/9) · inmunidades −1
`Después · PS 232/232 · AG 70/150 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · EE: — · buffs: —`


#### Ciclo 2
**Orden:** AZ4.1 → AZ4.4 → AZ4.5 → AZ4.2 → Guardián#1 → Futurista#3 (caído) → AZ4.7 → AZ4.8 → Chamán#4 → Velocista#2 → AZ4.3 → AZ4.6.

##### Turno 2.1 — AZ4.1 (AZ) → Guardián#1
`Antes · PS 104/335 · AG 5/165 · RC 2/6 · AP/AS se reinician al inicio · EE: Marca 1/6 (contadores, sin activar) · Debilidad 2/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · buffs: —`
> AZ4.1 recupera 17 AG
> AZ4.1 +2 RC (4/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.1 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Secundaria (AS):
> AZ4.1 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> AZ4.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.1 → Guardián#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 16 (rival PS −2 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 4/6)
`Después · PS 104/335 · AG 22/165 · RC 4/6 · AP gastada · AS gastada · compradas 0/2 · EE: Marca 1/6 (contadores, sin activar) · Debilidad 2/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · buffs: —`

##### Turno 2.2 — AZ4.4 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +2 RC por daño a PS (4/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Guardián#1 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Guardián#1: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> AZ4.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.4 → Guardián#1: fallo (0 éxitos) · sin reacción
**Balance:** daño 16 (rival PS −2 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 142/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.3 — AZ4.5 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 45/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +1 RC por daño a PS (3/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (5/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
**Balance:** daño 101 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 42/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.4 — AZ4.2 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +1 RC por daño a PS (3/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (5/6)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 queda Moribundo
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#1: impacto basico · bruto 36 → tras defensas 16 · AG −14 · PS −2 · total 16 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −14 · PS −55 · total 69 · sin reacción
**Balance:** daño 154 (rival PS −112 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.5 — Guardián#1 (PJ) → AZ4.1
`Antes · PS -69/232 · AG 14/140 · RC 3/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Guardián#1 +2 RC por daño a PS (5/9)
> Guardián#1 recupera 14 AG
> Guardián#1 estabiliza 10 PS (moribundo: -59)
> Guardián#1 +1 RC (6/9)
> Guardián#1 gasta 1 RC en Fronteras del Edén (5 RC)
> Guardián#1 recupera 14 AG (Fronteras del Edén (réplica)) (42/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián#1
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián#1:
> Choque de FUE: Guardián#1 es derribado
> Defensa esquivar de AZ4.1 (2 vs 2): ataque anulado
> [RESULTADO] Guardián#1 → AZ4.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#1:
> Guardián#1 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> [RESULTADO] Guardián#1 → AZ4.1: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 6 (rival PS −6 · AG −20 · RC 0) · AG gastado 20 · RC gastado 1 (RC 5/9)
`Después · PS -59/232 · AG 22/140 · RC 5/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.7 — AZ4.7 (AZ) → Guardián#1
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +2 RC por daño a PS (4/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Guardián#1 queda Expuesto
> Guardián#1 cae (KO)
> [RESULTADO] AZ4.7 → Guardián#1: impacto agravado · bruto 89 → tras defensas 69 · AG −2 · PS −67 · total 69 · reacción −20 AG
**Balance:** daño 69 (rival PS −67 · AG −22 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 162/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Guardián#1 (PJ) cae en el ciclo 2, turno 7.

##### Turno 2.8 — AZ4.8 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 165/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.8 +1 RC por daño a PS (3/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (5/6)
> Defensa desviar de Velocista#2 (3 vs 1): ataque anulado
> Desvío: AZ4.8 pierde 60 AG
> Velocista#2 contraataca (−40 AG)
> AZ4.8 resta 1 éxito (1 restantes)
> [RESULTADO] CONTRATAQUE Velocista#2 → AZ4.8: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> [RESULTADO] AZ4.8 → Velocista#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −10 · PS −10 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 40 (rival PS −13 · AG −53 · RC 0) · AG gastado 100 · RC gastado 0 (RC 5/6)
`Después · PS 329/335 · AG 65/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 1/6 (contadores, sin activar) · buffs: —`

##### Turno 2.9 — Chamán#4 (PJ) → AZ4.1
`Antes · PS 232/232 · AG 70/150 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 +4 RC por daño a PS (4/9)
> Chamán#4 recupera 15 AG
> Chamán#4 +3 RC (7/9)
> Chamán#4 gasta 3 RC en Aullido Profano (4 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> AZ4.1 sin AG para reaccionar
> AZ4.1 sufre Fractura (1 ciclo)
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 65 → tras defensas 42 · AG −0 · PS −42 · total 42 · sin reacción
> Chamán#4 gasta 3 RC en Aullido Profano (1 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.1 sin AG para reaccionar
> Chamán#4 no logra impactar (0 éxitos)
> [RESULTADO] Chamán#4 → AZ4.1: fallo (0 éxitos) · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.1 (85 arcano) · EV 16.9 vs arma 12.3 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#4: perfil 40/45/40, Aturdimiento 0
> AZ4.1 sin AG para reaccionar
> AZ4.1 cae (KO)
> [RESULTADO] Chamán#4 → AZ4.1: impacto agravado · bruto 85 → tras defensas 85 · AG −0 · PS −85 · total 85 · sin reacción
**Balance:** daño 212 (rival PS −212 · AG −2 · RC 0) · AG gastado 60 · RC gastado 7 (RC 0/9) · inmunidades −1
`Después · PS 232/232 · AG 25/150 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`
**[MUERTE]** AZ4.1 (AZ) cae en el ciclo 2, turno 9.

##### Turno 2.10 — Velocista#2 (PJ) → AZ4.8
`Antes · PS 219/232 · AG 17/170 · RC 1/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#2 +2 RC por daño a PS (3/9)
> Velocista#2 recupera 17 AG
> Velocista#2 +2 RC (5/9)
> Velocista#2 gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ4.8 (2 vs 2): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.8: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.8 (3 vs 1): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.8: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> Defensa esquivar de AZ4.8 (3 vs 0): ataque anulado
> [RESULTADO] Velocista#2 → AZ4.8: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance:** daño 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 20 · RC gastado 3 (RC 2/9)
`Después · PS 219/232 · AG 14/170 · RC 2/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.11 — AZ4.3 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (4/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −14 · PS −6 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −65 · AG +3 · RC 0) · AG gastado 20 · RC gastado 0 (RC 4/6)
`Después · PS 335/335 · AG 142/165 · RC 4/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.12 — AZ4.6 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 145/165 · RC 2/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +1 RC por daño a PS (3/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (5/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.6 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.6 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −62 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 5/6)
`Después · PS 335/335 · AG 142/165 · RC 5/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 3
**Orden:** AZ4.8 → Futurista#3 (caído) → AZ4.2 → Guardián#1 (caído) → AZ4.3 → Chamán#4 → Velocista#2 → AZ4.1 (caído) → AZ4.6 → AZ4.5 → AZ4.7 → AZ4.4.

##### Turno 3.1 — AZ4.8 (AZ) → Velocista#2
`Antes · PS 329/335 · AG 5/165 · RC 5/6 · AP/AS se reinician al inicio · EE: Marca 1/6 (contadores, sin activar) · buffs: —`
> AZ4.8 +2 RC por daño a PS (6/6)
> AZ4.8 recupera 17 AG
> AZ4.8 +2 RC (6/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.8 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 queda Moribundo
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.8 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
**Balance:** daño 146 (rival PS −112 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 329/335 · AG 22/165 · RC 6/6 · AP gastada · AS gastada · compradas 0/2 · EE: Marca 1/6 (contadores, sin activar) · buffs: —`

##### Turno 3.3 — AZ4.2 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 142/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.2 +3 RC por daño a PS (6/6)
> AZ4.2 recupera 17 AG
> AZ4.2 +2 RC (6/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Secundaria (AS):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.2 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.2 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> AZ4.2 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.2 → Velocista#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 40 (rival PS −6 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.5 — AZ4.3 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 142/165 · RC 4/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.3 +3 RC por daño a PS (6/6)
> AZ4.3 recupera 17 AG
> AZ4.3 +2 RC (6/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −17 · PS −56 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ4.3 → Velocista#2: impacto basico · bruto 36 → tras defensas 20 · AG −17 · PS −3 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.3 ataca con AS: −2 dados (4→2)
> Velocista#2 sin AG para reaccionar
> AZ4.3 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.3 → Velocista#2: fallo (0 éxitos) · sin reacción
**Balance:** daño 93 (rival PS −59 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.6 — Chamán#4 (PJ) → AZ4.8
`Antes · PS 232/232 · AG 25/150 · RC 0/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Chamán#4 +3 RC por daño a PS (3/9)
> Chamán#4 recupera 15 AG
> Chamán#4 +3 RC (6/9)
> Chamán#4 gasta 3 RC en Aullido Profano (3 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> Defensa rebatir de AZ4.8 (2 vs 2): ataque anulado
> Rebate: Chamán#4 pierde 40 AG
> [RESULTADO] Chamán#4 → AZ4.8: ataque anulado (defensa rebatir) · reacción −20 AG
> Chamán#4 gasta 3 RC en Aullido Profano (0 RC)
> Aullido Profano de Chamán#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán#4 ataca con AS: −2 dados (4→2)
> AZ4.8 sin AG para reaccionar
> Chamán#4 no logra impactar (0 éxitos)
> [RESULTADO] Chamán#4 → AZ4.8: fallo (0 éxitos) · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ4.8 (62 arcano) · EV 16.9 vs arma 12.3 (familiar)
**Balance:** daño 62 (rival PS −62 · AG −20 · RC 0) · AG gastado 40 · RC gastado 6 (RC 0/9) · inmunidades −1
`Después · PS 232/232 · AG 0/150 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 3.7 — Velocista#2 (PJ) → AZ4.8
`Antes · PS -85/232 · AG 17/170 · RC 2/9 · AP/AS se reinician al inicio · EE: — · buffs: —`
> Velocista#2 recupera 17 AG
> Velocista#2 estabiliza 10 PS (moribundo: -75)
> Velocista#2 +2 RC (4/9)
> Velocista#2 gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ4.8 sin AG para reaccionar
> AZ4.8 queda Expuesto
> AZ4.8 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Velocista#2 → AZ4.8: impacto basico · bruto 30 → tras defensas 6 · AG −2 · PS −4 · total 6 · sin reacción
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> AZ4.8 sin AG para reaccionar
> Velocista#2 no logra impactar (0 éxitos)
> [RESULTADO] Velocista#2 → AZ4.8: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> Velocista#2 ataca con AS: −2 dados (4→2)
> AZ4.8 sin AG para reaccionar
> [RESULTADO] Velocista#2 → AZ4.8: impacto basico · bruto 30 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance:** daño 12 (rival PS −10 · AG +15 · RC 0) · AG gastado 20 · RC gastado 3 (RC 1/9)
`Después · PS -75/232 · AG 14/170 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.9 — AZ4.6 (AZ) → Velocista#2
`Antes · PS 335/335 · AG 142/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.6 +3 RC por daño a PS (6/6)
> AZ4.6 recupera 17 AG
> AZ4.6 +2 RC (6/6)
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 cae (KO)
> [RESULTADO] AZ4.6 → Velocista#2: impacto agravado · bruto 89 → tras defensas 73 · AG −14 · PS −59 · total 73 · sin reacción
**Balance:** daño 73 (rival PS −59 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 159/165 · RC 6/6 · AP gastada · AS libre · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Velocista#2 (PJ) cae en el ciclo 3, turno 9.

##### Turno 3.10 — AZ4.5 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 42/165 · RC 5/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.5 +3 RC por daño a PS (6/6)
> AZ4.5 recupera 17 AG
> AZ4.5 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> AZ4.5 no logra impactar (0 éxitos)
> [RESULTADO] AZ4.5 → Chamán#4: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −0 · PS −20 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.5 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.5 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 40 (rival PS −25 · AG +15 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 39/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.11 — AZ4.7 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 162/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.7 +1 RC por daño a PS (6/6)
> AZ4.7 recupera 17 AG
> AZ4.7 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.7 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.7 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
**Balance:** daño 219 (rival PS −174 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 145/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 3.12 — AZ4.4 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 142/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +1 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 queda Moribundo
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
> → Acción Adicional (−20 AG):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto basico · bruto 36 → tras defensas 20 · AG −15 · PS −5 · total 20 · sin reacción
**Balance:** daño 113 (rival PS −68 · AG 0 · RC 0) · AG gastado 20 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 139/165 · RC 6/6 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


#### Ciclo 4
**Orden:** AZ4.4 → AZ4.3 → Guardián#1 (caído) → AZ4.8 → AZ4.2 → Futurista#3 (caído) → AZ4.1 (caído) → Velocista#2 (caído) → AZ4.5 → Chamán#4 → AZ4.7 → AZ4.6.

##### Turno 4.1 — AZ4.4 (AZ) → Chamán#4
`Antes · PS 335/335 · AG 139/165 · RC 6/6 · AP/AS se reinician al inicio · EE: — · buffs: —`
> AZ4.4 +3 RC por daño a PS (6/6)
> AZ4.4 recupera 17 AG
> AZ4.4 +2 RC (6/6)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ4.4 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
> → Acción Secundaria (AS):
> AZ4.4 ataca con AS: −2 dados (4→2)
> Chamán#4 sin AG para reaccionar
> Chamán#4 queda Expuesto
> Chamán#4 cae (KO)
> [RESULTADO] AZ4.4 → Chamán#4: impacto agravado · bruto 89 → tras defensas 73 · AG −15 · PS −58 · total 73 · sin reacción
**Balance:** daño 146 (rival PS −116 · AG −15 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6/6)
`Después · PS 335/335 · AG 156/165 · RC 6/6 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`
**[MUERTE]** Chamán#4 (PJ) cae en el ciclo 4, turno 1.


#### Cierre

- Resultado: **Derrota PJ** en 4 ciclos.
- PS restante: PJ 0/878 (0.0%) · AZ 2267/2680 (84.6%).
- Daño (AG+PS): PJ infligió 529, recibió 2045.
- Soporte PJ: 0 PS curado · 0 escudo · 4 inmunidades consumidas · 15 habilidades.
- Muertes: Futurista#3 (PJ, c1) · Guardián#1 (PJ, c2) · AZ4.1 (AZ, c2) · Velocista#2 (PJ, c3) · Chamán#4 (PJ, c4).

---

## Reproducibilidad

```sh
node generar_transcripts_4v8.js --master=20261115
```

Firmas SHA-256 (primeros 16 hex) de los archivos del stack usados:

- `core/rng.js`: `8c95912d943cc191…`
- `core/dice.js`: `f51c462731ccc5fc…`
- `transcripts/sink.js`: `c30c37ee8f0becd7…`
- `datos.js`: `c15a126d68530ac4…`
- `habilidades_9.js`: `7dca6878c3000d6b…`
- `habilidades_9_carbon.js`: `101fe96c614a1836…`
- `grupo/equipo.js`: `b47446cae1a0dd3d…`
- `grupo/batallaGrupo.js`: `0914d825168db8b3…`
- `motor_carbon.js`: `a03b42cef80aafbc…`

Los originales no se modificaron; este generador solo añade `generar_transcripts_4v8.js` y `transcripts_4v8_9.md`.
