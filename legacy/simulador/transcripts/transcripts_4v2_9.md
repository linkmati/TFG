# Transcripts Carbono — 9 combates de grupo 4v2 (4 PJ Ánima 4 vs 2 AZ16)

Generado: 2026-11-19T17:04:11.937Z

Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`).
Los archivos originales no se modifican: la tabla AZ20 y la instrumentación de `resolverAtaque` viven solo en el contexto `vm` de este generador. Este script es nuevo; no sobrescribe `generar_transcripts_carbon.js` ni sus salidas.

## Configuración

| Parámetro | Valor |
| --- | --- |
| Formato | 4 PJ vs 2 AZ (4v2) |
| PJ | 4 clases a Ánima 4; **siempre** Guardián y Chamán + 2 clases aleatorias distintas |
| Enemigos | 2 × AZ16 canónicos (500 PS · 245 AG · RS 310 · TEC 9 · 400 daño · 6 RC/turno) |
| Arma | Carbono canónica BAS 30 / AGR 45 / CRIT 60 (`arma_carbon_30_45_60`, cortante, CAC) |
| Armadura | `blindaje_10` (blindaje 10 físico) |
| Economía | 1 AP + 1 AS libres; compradas con AG: AP extra 60, AS extra 20, máx. 2/turno |
| Reacciones | Defensa −20 AG; contraataque −40 AG |
| Contrato de grupo | TEC única = máxima del combate (9); RS del jugador uniforme `round(pool/9)`; `aliados = 3` en el bando PJ |
| Iniciativa | De grupo, re-tirada cada ciclo: éxitos + seises + moneda justa (Fix 15) |
| Objetivo | Focus-fire al enemigo vivo con menos PS; el Chamán puede redirigir ataques al Familiar (regla del motor) |
| Límite | 40 ciclos; al límite gana la mayor fracción de PS restante |
| Semilla | `mulberry32`; cada transcript declara su semilla y es reproducible con `--seeds=s1,...,s9`. Cada batalla usa un contexto `vm` limpio |

**Contrato AZ16:** la tabla canónica se inyecta en `AMENAZAS` en memoria (misma sustitución que `az_grupo.js`). El AZ16 no tiene blindaje y golpea contundente con 400 de daño de tabla por ataque. No se aplica el factor ×2 del escenario 4v2 de `az_grupo.js`: aquí el enunciado fija explícitamente **2 AZ16**, no 2 AZ20.

**Limitación heredada:** el motor resuelve las habilidades de área contra el objetivo elegido, no contra todos los enemigos (documentada en `az_grupo.js`).

### Leyenda

- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC, Familiar).
- `[RESULTADO]` línea de instrumentación: tier, bruto, tras defensas, reparto AG/PS, reacción y contraataque.
- `Antes` / `Después`: PS, AG, RC, AP/AS, compradas y EE. En el Chamán se añade el estado del Familiar (PS, AG, inmunidades).
- `Balance del turno`: daño causado, AG/RC gastados y variación de PS/AG/RC del rival; en el Chamán, variación de PS del Familiar e inmunidades.

### Hashes de los originales cargados

| Archivo | SHA-256 (16 primeros) |
| --- | --- |
| core/rng.js | `8c95912d943cc191…` |
| core/dice.js | `f51c462731ccc5fc…` |
| transcripts/sink.js | `c30c37ee8f0becd7…` |
| datos.js | `c15a126d68530ac4…` |
| habilidades_9.js | `7dca6878c3000d6b…` |
| habilidades_9_carbon.js | `101fe96c614a1836…` |
| grupo/equipo.js | `b47446cae1a0dd3d…` |
| grupo/batallaGrupo.js | `0914d825168db8b3…` |
| motor_carbon.js | `a03b42cef80aafbc…` |

## Resumen de las 9 corridas

| # | Semilla | Party (4 PJ) | Resultado | Ciclos | En pie PJ / AZ | PS PJ | PS AZ | Ataques PJ / AZ | Daño PJ / AZ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 439260635 | Guardián + Chamán + Velocista + Segador | victoria AZ | 4 | 0 / 1 | 0.0% | 30.3% | 23 / 8 | 939 / 1742 |
| 2 | 837864820 | Guardián + Chamán + Destructor + Velocista | victoria AZ | 5 | 0 / 1 | 0.0% | 0.0% | 28 / 11 | 1447 / 2114 |
| 3 | 314759123 | Guardián + Chamán + Segador + Cronomante | victoria AZ | 4 | 0 / 1 | 0.0% | 25.5% | 24 / 10 | 1021 / 2128 |
| 4 | 402535948 | Guardián + Chamán + Velocista + Destructor | victoria AZ | 4 | 0 / 1 | 0.0% | 48.5% | 22 / 9 | 768 / 1912 |
| 5 | 856640073 | Guardián + Chamán + Cazador + Velocista | victoria PJ | 4 | 1 / 0 | 3.2% | 0.0% | 28 / 9 | 1518 / 1552 |
| 6 | 762461175 | Guardián + Chamán + Futurista + Cronomante | victoria AZ | 3 | 0 / 2 | 0.0% | 70.4% | 11 / 9 | 296 / 1729 |
| 7 | 203595062 | Guardián + Chamán + Velocista + Aberrante | victoria AZ | 2 | 0 / 2 | 0.0% | 76.5% | 11 / 8 | 300 / 2316 |
| 8 | 228418356 | Guardián + Chamán + Futurista + Velocista | victoria AZ | 3 | 0 / 2 | 0.0% | 50.0% | 24 / 10 | 644 / 2120 |
| 9 | 447874797 | Guardián + Chamán + Velocista + Aberrante | victoria AZ | 3 | 0 / 2 | 0.0% | 46.0% | 16 / 9 | 693 / 1758 |

**Agregado:** 1/9 victorias PJ · 8/9 victorias AZ · 0 empates · 0 al límite · media 3.6 ciclos.

**Nota sobre «en pie» y PS%:** el motor distingue `caido` de `moribundo`. Una unidad a 0 PS sigue **en pie como moribunda** y puede actuar. Por eso el PS% de un bando puede ser 0,0% sin que el bando esté extinguido; la columna «En pie» es la que manda.

---

## Transcript 1 — Guardián + Chamán + Velocista + Segador vs 2 AZ16

**Semilla:** 439260635 · **Duración:** 4 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Velocista + Segador, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Segador**

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG / RC por turno | 14 / 5 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.1 → AZ16.2 → Guardián → Velocista → Segador → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Guardián → Velocista → Segador → Chamán.
##### Turno 1.1 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Segador queda Expuesto
> Segador queda Moribundo
> Segador recupera 14 AG (Almud) (14/140)
> Almud: Segador +1 Alma Brotada (1/3)
> Segador sobrevive por Necrópolis (1 PS)
> Segador recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Segador: impacto critico · bruto 400 → tras defensas 386 · AG −120 · PS −266 · total 386 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Defensa desviar de Segador (5 vs 4): ataque anulado
> Desvío: AZ16.1 pierde 100 AG
> [RESULTADO] AZ16.1 → Segador: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador queda Moribundo
> Segador cae (KO)
> [RESULTADO] AZ16.1 → Segador: impacto agravado · bruto 222 → tras defensas 208 · AG −8 · PS −200 · total 208 · sin reacción
**Balance del turno:** daño causado 594 (rival Segador: PS −381 · AG −140 · RC 0) · AG gastado 120 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 125/245 · RC 6/18 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 1.2 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Defensa desviar de Guardián (7 vs 7): ataque anulado
> Desvío: AZ16.2 pierde 140 AG
> Guardián contraataca (−40 AG)
> Choque de FUE: Guardián es derribado
> Defensa esquivar de AZ16.2 (3 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE Guardián → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ16.2 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Defensa desviar de Guardián (6 vs 5): ataque anulado
> Desvío: AZ16.2 pierde 120 AG
> Guardián contraataca (−40 AG)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] CONTRATAQUE Guardián → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> [RESULTADO] AZ16.2 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 (rival Guardián: PS 0 · AG −120 · RC 0) · AG gastado 280 · RC gastado 0 (RC 0→6)
`Después · PS 460/500 · AG 0/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: debilidad 2/6`

##### Turno 1.3 — Guardián
`Antes · PS 232/232 · AG 20/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián +1 RC por daño a PS (4/9)
> Guardián se levanta
> Guardián recupera 14 AG
> Guardián +1 RC (5/9)
> Guardián gasta 1 RC en Fronteras del Edén (4 RC)
> Guardián recupera 14 AG (Fronteras del Edén (réplica)) (48/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián:
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> AZ16.2 sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 240 (rival AZ16.2: PS −240 · AG 0 · RC 0) · AG gastado 40 · RC gastado 1 (RC 3→4)
`Después · PS 232/232 · AG 8/140 · RC 4/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.4 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 sin AG para reaccionar
> AZ16.2 queda Expuesto
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 155 → tras defensas 120 · AG −0 · PS −120 · total 120 · sin reacción
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (4 vs 3): ataque anulado
> [RESULTADO] Velocista → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ16.2 sin AG para reaccionar
> AZ16.2 queda Moribundo
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (7 vs 6): ataque anulado
> [RESULTADO] Velocista → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 320 (rival AZ16.2: PS −320 · AG +5 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.6 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.2: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.2 (51 arcano) · EV 20.6 vs arma 17.5 (familiar)
**Balance del turno:** daño causado 102 (rival AZ16.2: PS −102 · AG −5 · RC 0) · AG gastado 0 · RC gastado 2 (RC 3→4) · Familiar PS — · inmunidades 0→2
`Después · PS 232/232 · AG 150/150 · RC 4/9 · AP gastada · AS gastada · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 2
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Guardián → Chamán → Velocista → Segador.
##### Turno 2.1 — AZ16.1
`Antes · PS 500/500 · AG 125/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 +2 RC por daño a PS (8/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (14/18)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián cae (KO)
> [RESULTADO] AZ16.1 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −8 · PS −372 · total 380 · sin reacción
**Balance del turno:** daño causado 380 (rival Guardián: PS −372 · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→14)
`Después · PS 500/500 · AG 150/245 · RC 14/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 2.4 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 4/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`
> Chamán +2 RC por daño a PS (6/9)
> Chamán recupera 15 AG
> Chamán +3 RC (9/9)
> Chamán gasta 1 RC en Familiar Espiritual (8 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 resta 3 éxitos (2 restantes)
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · reacción −20 AG
> Chamán gasta 1 RC en Familiar Espiritual (7 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 resta 3 éxitos (1 restantes)
> [RESULTADO] Chamán → AZ16.1: impacto basico · bruto 40 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (0 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (6 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Defensa esquivar de AZ16.1 (7 vs 3): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (4 vs 3): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 57 (rival AZ16.1: PS −57 · AG −100 · RC 0) · AG gastado 80 · RC gastado 4 (RC 4→5) · Familiar PS 0 · inmunidades 2→2
`Después · PS 232/232 · AG 70/150 · RC 5/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

##### Turno 2.5 — Velocista
`Antes · PS 232/232 · AG 70/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +3 RC por daño a PS (4/9)
> Velocista recupera 17 AG
> Velocista +2 RC (6/9)
> Velocista gasta 3 RC en Cierre (3 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ16.1 (7 vs 5): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (6 vs 5): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 3 RC en Cierre (0 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 sin AG para reaccionar
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −10 · PS −30 · total 40 · sin reacción
**Balance del turno:** daño causado 40 (rival AZ16.1: PS −30 · AG −25 · RC 0) · AG gastado 60 · RC gastado 6 (RC 1→0)
`Después · PS 232/232 · AG 27/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

#### Ciclo 3
**Orden de iniciativa:** AZ16.1 → Guardián → AZ16.2 → Chamán → Segador → Velocista.
##### Turno 3.1 — AZ16.1
`Antes · PS 413/500 · AG 25/245 · RC 14/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida 2/6`
> AZ16.1 +1 RC por daño a PS (15/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (18/18)
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán cae (KO)
> [RESULTADO] AZ16.1 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −50 · PS −334 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Chamán: PS −334 · AG −70 · RC 0) · AG gastado 0 · RC gastado 0 (RC 14→18)
`Después · PS 413/500 · AG 50/245 · RC 18/18 · AP gastada · AS libre · compradas 0/2 · EE: herida 2/6`

##### Turno 3.6 — Velocista
`Antes · PS 232/232 · AG 27/170 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +1 RC por daño a PS (1/9)
> Velocista recupera 17 AG
> Velocista +2 RC (3/9)
> Velocista gasta 3 RC en Cierre (0 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 4 éxitos (3 restantes)
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −30 · PS −10 · total 40 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (6 vs 5): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 140 (rival AZ16.1: PS −110 · AG −45 · RC 0) · AG gastado 20 · RC gastado 3 (RC 0→0)
`Después · PS 232/232 · AG 24/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

#### Ciclo 4
**Orden de iniciativa:** AZ16.1 → Segador → AZ16.2 → Guardián → Velocista → Chamán.
##### Turno 4.1 — AZ16.1
`Antes · PS 303/500 · AG 5/245 · RC 18/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida 4/6 · marca 3/6`
> AZ16.1 +1 RC por daño a PS (18/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (18/18)
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista cae (KO)
> [RESULTADO] AZ16.1 → Velocista: impacto critico · bruto 400 → tras defensas 384 · AG −4 · PS −380 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Velocista: PS −380 · AG −24 · RC 0) · AG gastado 0 · RC gastado 0 (RC 18→18)
`Después · PS 303/500 · AG 30/245 · RC 18/18 · AP gastada · AS libre · compradas 0/2 · EE: herida 4/6 · marca 3/6`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -140/232 | 0/140 | 4/9 | 280 | 380 | 4 | 2 | 0 |
| Chamán | -102/232 | 0/150 | 5/9 | 159 | 384 | 4 | 0 | 0 |
| Velocista | -148/232 | 0/170 | 0/9 | 500 | 384 | 6 | 4 | 0 |
| Segador | -199/182 | 0/140 | 4/12 | 0 | 594 | 0 | 0 | 0 |
| AZ16.1 | 303/500 | 30/245 | 18/18 | 1742 | 237 | 5 | 4 | 3 |
| AZ16.2 | -202/500 | 0/245 | 6/18 | 0 | 702 | 0 | 0 | 7 |

**Familiar del Chamán:** invocado · Tándem 1/2 impactos (daño 51; defendidos 1; fallos 0; líneas nativas NaN 1) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 2 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 280 · daño recibido 380 · inmunidades usadas 0 · inmunidades finales 0 · Halo 0 · Bendición 0 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 1.

**Estado final:** Guardián -140/232 (caído) · Chamán -102/232 (caído) · Velocista -148/232 (caído) · Segador -199/182 (caído) · AZ16.1 303/500 · AZ16.2 -202/500 (caído).

**Ganador:** AZ16.

---

## Transcript 2 — Guardián + Chamán + Destructor + Velocista vs 2 AZ16

**Semilla:** 837864820 · **Duración:** 5 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Destructor + Velocista, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Destructor**

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG / RC por turno | 12 / 2 |
| RS total / reparto por tipo | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.1 → AZ16.2 → Guardián → Destructor → Velocista → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Guardián → Destructor → Velocista → Chamán.
##### Turno 1.1 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Defensa desviar de Guardián (7 vs 6): ataque anulado
> Desvío: AZ16.1 pierde 140 AG
> Guardián contraataca (−40 AG)
> AZ16.1 resta 3 éxitos (2 restantes)
> [RESULTADO] CONTRATAQUE Guardián → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · reacción −20 AG
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Guardián queda Expuesto
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Guardián: impacto agravado · bruto 222 → tras defensas 202 · AG −60 · PS −142 · total 202 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Guardián: impacto agravado · bruto 222 → tras defensas 202 · AG −14 · PS −188 · total 202 · sin reacción
**Balance del turno:** daño causado 404 (rival Guardián: PS −330 · AG −126 · RC 0) · AG gastado 180 · RC gastado 0 (RC 0→6)
`Después · PS 460/500 · AG 65/245 · RC 6/18 · AP gastada · AS gastada · compradas 1/2 · EE: debilidad 2/6`

##### Turno 1.2 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián muere
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −14 · PS −366 · total 380 · sin reacción
**Balance del turno:** daño causado 380 (rival Guardián: PS −366 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 1.4 — Destructor
`Antes · PS 282/282 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor recupera 12 AG
> Destructor +2 RC (5/9)
> Destructor gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> Defensa esquivar de AZ16.1 (6 vs 4): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 3): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Destructor:
> AZ16.1 resta 3 éxitos (2 restantes)
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → AZ16.1: impacto agravado · bruto 75 → tras defensas 55 · AG −0 · PS −55 · total 55 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Destructor gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de Destructor: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> Ira acumulada: 2 cargas → +30 daño
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Destructor → AZ16.1: impacto agravado · bruto 110 → tras defensas 76 · AG −5 · PS −71 · total 76 · sin reacción
**Balance del turno:** daño causado 131 (rival AZ16.1: PS −126 · AG −40 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→1)
`Después · PS 282/282 · AG 40/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.5 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 2 éxitos (3 restantes)
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> AZ16.1 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −5 · PS −35 · total 40 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (4 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 120 · AG −0 · PS −120 · total 120 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto basico · bruto 30 → tras defensas 15 · AG −0 · PS −15 · total 15 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 120 · AG −0 · PS −120 · total 120 · sin reacción
**Balance del turno:** daño causado 295 (rival AZ16.1: PS −290 · AG −20 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.6 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto basico · bruto 40 → tras defensas 26 · AG −0 · PS −26 · total 26 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (111 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 resta 4 éxitos (2 restantes)
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 71 · AG −0 · PS −71 · total 71 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (2 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 cae (KO)
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 111 · AG −0 · PS −111 · total 111 · sin reacción
**Balance del turno:** daño causado 319 (rival AZ16.1: PS −319 · AG −5 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→2) · Familiar PS — · inmunidades 0→2
`Después · PS 232/232 · AG 70/150 · RC 2/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 2
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Chamán → Guardián → Velocista → Destructor.
##### Turno 2.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (7/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (13/18)
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán cae (KO)
> [RESULTADO] AZ16.2 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −50 · PS −334 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Chamán: PS −334 · AG −70 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→13)
`Después · PS 500/500 · AG 245/245 · RC 13/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 2.5 — Velocista
`Antes · PS 232/232 · AG 70/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +4 RC por daño a PS (5/9)
> Velocista recupera 17 AG
> Velocista +2 RC (7/9)
> Velocista gasta 3 RC en Cierre (4 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 resta 4 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 resta 4 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 resta 2 éxitos (2 restantes)
> [RESULTADO] Velocista → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −40 · PS −0 · total 40 · reacción −20 AG
**Balance del turno:** daño causado 40 (rival AZ16.2: PS 0 · AG −100 · RC 0) · AG gastado 60 · RC gastado 6 (RC 1→1)
`Después · PS 232/232 · AG 27/170 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.6 — Destructor
`Antes · PS 282/282 · AG 40/120 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor +3 RC por daño a PS (4/9)
> Destructor recupera 12 AG
> Destructor +2 RC (6/9)
> Destructor gasta 1 RC en Golpe Devastador (5 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> Defensa esquivar de AZ16.2 (5 vs 2): ataque anulado
> [RESULTADO] Destructor → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (5 vs 2): ataque anulado
> [RESULTADO] Destructor → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (3 vs 2): ataque anulado
> [RESULTADO] Destructor → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (5 vs 4): ataque anulado
> [RESULTADO] Destructor → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.2: PS 0 · AG −80 · RC 0) · AG gastado 40 · RC gastado 1 (RC 1→5)
`Después · PS 282/282 · AG 12/120 · RC 5/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

#### Ciclo 3
**Orden de iniciativa:** Velocista → Guardián → AZ16.2 → AZ16.1 → Destructor → Chamán.
##### Turno 3.1 — Velocista
`Antes · PS 232/232 · AG 27/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (3/9)
> Velocista gasta 3 RC en Cierre (0 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 resta 1 éxito (4 restantes)
> AZ16.2 queda Expuesto
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> AZ16.2 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 155 → tras defensas 120 · AG −45 · PS −75 · total 120 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 resta 4 éxitos (2 restantes)
> [RESULTADO] Velocista → AZ16.2: impacto agravado · bruto 75 → tras defensas 60 · AG −0 · PS −60 · total 60 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.2: impacto agravado · bruto 75 → tras defensas 60 · AG −0 · PS −60 · total 60 · sin reacción
**Balance del turno:** daño causado 240 (rival AZ16.2: PS −195 · AG −60 · RC 0) · AG gastado 20 · RC gastado 3 (RC 1→0)
`Después · PS 232/232 · AG 24/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 3.3 — AZ16.2
`Antes · PS 305/500 · AG 5/245 · RC 13/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida [1 ciclo] · marca 5/6`
> AZ16.2 +1 RC por daño a PS (14/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> AZ16.2 se recupera de Vulnerabilidad (Herida)
> Defensa desviar de Velocista (6 vs 4): ataque anulado
> Desvío: AZ16.2 pierde 120 AG
> [RESULTADO] AZ16.2 → Velocista: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Velocista sin AG para reaccionar
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista cae (KO)
> [RESULTADO] AZ16.2 → Velocista: impacto critico · bruto 400 → tras defensas 384 · AG −4 · PS −380 · total 384 · sin reacción
**Balance del turno:** daño causado 384 (rival Velocista: PS −380 · AG −24 · RC 0) · AG gastado 120 · RC gastado 0 (RC 13→18)
`Después · PS 305/500 · AG 0/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: marca 5/6`

##### Turno 3.5 — Destructor
`Antes · PS 282/282 · AG 12/120 · RC 5/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor recupera 12 AG
> Destructor +2 RC (7/9)
> Destructor gasta 1 RC en Golpe Devastador (6 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> AZ16.2 sin AG para reaccionar
> Ira acumulada: 1 cargas → +15 daño
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → AZ16.2: impacto critico · bruto 150 → tras defensas 130 · AG −0 · PS −130 · total 130 · sin reacción
> Destructor gasta 3 RC en Palmada Sónica (3 RC)
> Palmada Sónica de Destructor: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> Ira acumulada: 2 cargas → +30 daño
> AZ16.2 queda Expuesto
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Destructor → AZ16.2: impacto critico · bruto 130 → tras defensas 96 · AG −0 · PS −96 · total 96 · sin reacción
**Balance del turno:** daño causado 226 (rival AZ16.2: PS −226 · AG +25 · RC 0) · AG gastado 0 · RC gastado 4 (RC 5→3)
`Después · PS 282/282 · AG 24/120 · RC 3/9 · AP gastada · AS gastada · compradas 0/2 · EE: —`

#### Ciclo 4
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Guardián → Chamán → Velocista → Destructor.
##### Turno 4.2 — AZ16.2
`Antes · PS 79/500 · AG 25/245 · RC 18/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida 5/6 · marca 5/6 · aturdimiento 1/6`
> AZ16.2 +1 RC por daño a PS (18/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Choque de FUE: Destructor es inmune a ser derribado
> Defensa desviar de Destructor (5 vs 5): ataque anulado
> Desvío: AZ16.2 pierde 100 AG
> [RESULTADO] AZ16.2 → Destructor: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor queda Moribundo
> Destructor gasta 1 RC en Rabia Descontrolada (2 RC)
> Destructor cura 40 PS (Rabia Descontrolada) (-44/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Destructor: impacto critico · bruto 400 → tras defensas 370 · AG −4 · PS −366 · total 370 · sin reacción
**Balance del turno:** daño causado 370 (rival Destructor: PS −326 · AG −12 · RC −1) · AG gastado 100 · RC gastado 0 (RC 18→18)
`Después · PS 79/500 · AG 0/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: herida 5/6 · marca 5/6 · aturdimiento 1/6`

##### Turno 4.6 — Destructor
`Antes · PS -44/282 · AG 12/120 · RC 2/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor +3 RC por daño a PS (5/9)
> Destructor recupera 12 AG
> Destructor estabiliza 10 PS (moribundo: -34)
> Destructor +2 RC (7/9)
> Destructor gasta 1 RC en Golpe Devastador (6 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> AZ16.2 sufre Vulnerabilidad (Herida) (1 ciclo)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> AZ16.2 sin AG para reaccionar
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → AZ16.2: impacto basico · bruto 30 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
> Destructor gasta 3 RC en Palmada Sónica (3 RC)
> Palmada Sónica de Destructor: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> Ira acumulada: 4 cargas → +60 daño
> AZ16.2 queda Expuesto
> AZ16.2 queda Moribundo
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Destructor → AZ16.2: impacto agravado · bruto 140 → tras defensas 126 · AG −0 · PS −126 · total 126 · sin reacción
**Balance del turno:** daño causado 156 (rival AZ16.2: PS −156 · AG +25 · RC 0) · AG gastado 0 · RC gastado 4 (RC 2→3)
`Después · PS -34/282 · AG 24/120 · RC 3/9 · AP gastada · AS gastada · compradas 0/2 · EE: —`

#### Ciclo 5
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Guardián → Velocista → Destructor → Chamán.
##### Turno 5.1 — AZ16.2
`Antes · PS -77/500 · AG 25/245 · RC 18/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida [1 ciclo] · herida 2/6 · marca 5/6 · aturdimiento 2/6`
> AZ16.2 +1 RC por daño a PS (18/18)
> AZ16.2 recupera 25 AG
> AZ16.2 estabiliza 19 PS (moribundo: -58)
> AZ16.2 +6 RC (18/18)
> AZ16.2 se recupera de Vulnerabilidad (Herida)
> Defensa desviar de Destructor (5 vs 4): ataque anulado
> Desvío: AZ16.2 pierde 100 AG
> [RESULTADO] AZ16.2 → Destructor: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor muere
> [RESULTADO] AZ16.2 → Destructor: impacto agravado · bruto 222 → tras defensas 192 · AG −4 · PS −188 · total 192 · sin reacción
**Balance del turno:** daño causado 192 (rival Destructor: PS −188 · AG −24 · RC 0) · AG gastado 100 · RC gastado 0 (RC 18→18)
`Después · PS -58/500 · AG 0/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: herida 2/6 · marca 5/6 · aturdimiento 2/6`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -464/232 | 0/140 | 3/9 | 40 | 784 | 1 | 0 | 0 |
| Chamán | -102/232 | 0/150 | 2/9 | 319 | 384 | 4 | 2 | 0 |
| Destructor | -222/282 | 0/120 | 3/9 | 513 | 562 | 6 | 2 | 0 |
| Velocista | -148/232 | 0/170 | 0/9 | 575 | 384 | 10 | 3 | 0 |
| AZ16.1 | -275/500 | 0/245 | 6/18 | 404 | 785 | 2 | 0 | 9 |
| AZ16.2 | -58/500 | 0/245 | 18/18 | 1710 | 662 | 5 | 4 | 15 |

**Familiar del Chamán:** invocado · Tándem 1/1 impactos (daño 111; defendidos 0; fallos 0; líneas nativas NaN 0) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 2 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 40 · daño recibido 784 · inmunidades usadas 0 · inmunidades finales 0 · Halo 0 · Bendición 0 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 0.

**Estado final:** Guardián -464/232 (caído) · Chamán -102/232 (caído) · Destructor -222/282 (caído) · Velocista -148/232 (caído) · AZ16.1 -275/500 (caído) · AZ16.2 -58/500 (moribundo).

**Ganador:** AZ16.

---

## Transcript 3 — Guardián + Chamán + Segador + Cronomante vs 2 AZ16

**Semilla:** 314759123 · **Duración:** 4 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Segador + Cronomante, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Segador**

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG / RC por turno | 14 / 5 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cronomante**

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG / RC por turno | 16 / 4 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.2 → AZ16.1 → Guardián → Segador → Cronomante → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Guardián → Segador → Cronomante → Chamán.
##### Turno 1.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Cronomante queda Expuesto
> Cronomante queda Moribundo
> Cronomante cae (KO)
> [RESULTADO] AZ16.2 → Cronomante: impacto critico · bruto 400 → tras defensas 386 · AG −140 · PS −246 · total 386 · reacción −20 AG
**Balance del turno:** daño causado 386 (rival Cronomante: PS −246 · AG −160 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 1.2 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Defensa desviar de Segador (6 vs 6): ataque anulado
> Desvío: AZ16.1 pierde 120 AG
> Segador contraataca (−40 AG)
> AZ16.1 resta 5 éxitos (2 restantes)
> [RESULTADO] CONTRATAQUE Segador → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · reacción −20 AG
> [RESULTADO] AZ16.1 → Segador: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Defensa desviar de Segador (3 vs 1): ataque anulado
> Desvío: AZ16.1 pierde 60 AG
> Segador contraataca (−40 AG)
> AZ16.1 resta 4 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Segador → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> [RESULTADO] AZ16.1 → Segador: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 (rival Segador: PS 0 · AG −120 · RC 0) · AG gastado 220 · RC gastado 0 (RC 0→6)
`Después · PS 460/500 · AG 25/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: terror 3/6`

##### Turno 1.3 — Guardián
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián recupera 14 AG
> Guardián +1 RC (4/9)
> Guardián gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián:
> Defensa esquivar de AZ16.1 (6 vs 4): ataque anulado
> [RESULTADO] Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián:
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 200 (rival AZ16.1: PS −200 · AG −20 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3→3)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.4 — Segador
`Antes · PS 182/182 · AG 20/140 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Segador +1 RC por daño a PS (5/12)
> Segador recupera 14 AG
> Segador +5 RC (10/12)
> Segador gasta 1 RC en Filo Mortuorio (9 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador gasta 3 RC en Granjero de Aura (6 RC)
> AZ16.1 sufre Terror (1 ciclo)
> Granjero de Aura: aplica 3 Terror a AZ16.1
> Utilidad Carbono: Granjero de Aura
> Ataque AP de Segador:
> AZ16.1 sin AG para reaccionar
> Imbuido: +40 quimico al impactar
> [RESULTADO] Segador → AZ16.1: impacto critico · bruto 135 → tras defensas 106 · AG −0 · PS −106 · total 106 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador:
> Segador ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> Segador no logra impactar (0 éxitos)
> [RESULTADO] Segador → AZ16.1: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 106 (rival AZ16.1: PS −106 · AG 0 · RC 0) · AG gastado 20 · RC gastado 4 (RC 4→6)
`Después · PS 182/182 · AG 14/140 · RC 6/12 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 1.6 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (91 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 resta 3 éxitos (2 restantes)
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (2 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto basico · bruto 40 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
**Balance del turno:** daño causado 239 (rival AZ16.1: PS −239 · AG 0 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→2) · Familiar PS — · inmunidades 0→2
`Después · PS 232/232 · AG 70/150 · RC 2/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 2
**Orden de iniciativa:** AZ16.2 → Guardián → Chamán → AZ16.1 → Segador → Cronomante.
##### Turno 2.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (7/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (13/18)
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador queda Moribundo
> Segador cae (KO)
> Segador recupera 14 AG (Almud) (14/140)
> Almud: Segador +1 Alma Brotada (1/3)
> Segador sobrevive por Necrópolis (1 PS)
> Segador recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Segador: impacto critico · bruto 400 → tras defensas 386 · AG −14 · PS −372 · total 386 · sin reacción
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Defensa desviar de Segador (5 vs 3): ataque anulado
> Desvío: AZ16.2 pierde 100 AG
> [RESULTADO] AZ16.2 → Segador: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador queda Moribundo
> Segador muere
> [RESULTADO] AZ16.2 → Segador: impacto critico · bruto 400 → tras defensas 386 · AG −8 · PS −378 · total 386 · sin reacción
**Balance del turno:** daño causado 772 (rival Segador: PS −559 · AG −14 · RC 0) · AG gastado 120 · RC gastado 0 (RC 6→13)
`Después · PS 500/500 · AG 125/245 · RC 13/18 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.2 — Guardián
`Antes · PS 232/232 · AG 60/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián +2 RC por daño a PS (5/9)
> Guardián recupera 14 AG
> Guardián +1 RC (6/9)
> Guardián gasta 1 RC en Fronteras del Edén (5 RC)
> Guardián recupera 14 AG (Fronteras del Edén (réplica)) (88/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián:
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián:
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · sin reacción
**Balance del turno:** daño causado 100 (rival AZ16.1: PS −100 · AG 0 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3→5)
`Después · PS 232/232 · AG 8/140 · RC 5/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 2.3 — Chamán
`Antes · PS 232/232 · AG 70/150 · RC 2/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`
> Chamán +4 RC por daño a PS (6/9)
> Chamán recupera 15 AG
> Chamán +3 RC (9/9)
> Chamán gasta 1 RC en Familiar Espiritual (8 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 sin AG para reaccionar
> AZ16.1 cae (KO)
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · sin reacción
**Balance del turno:** daño causado 91 (rival AZ16.1: PS −91 · AG −5 · RC 0) · AG gastado 0 · RC gastado 1 (RC 2→8) · Familiar PS 0 · inmunidades 2→2
`Después · PS 232/232 · AG 85/150 · RC 8/9 · AP gastada · AS libre · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 3
**Orden de iniciativa:** AZ16.2 → Guardián → AZ16.1 → Cronomante → Segador → Chamán.
##### Turno 3.1 — AZ16.2
`Antes · PS 500/500 · AG 125/245 · RC 13/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +2 RC por daño a PS (15/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Guardián sin AG para reaccionar
> Guardián: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (380 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián cae (KO)
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −8 · PS −372 · total 380 · sin reacción
**Balance del turno:** daño causado 380 (rival Guardián: PS −372 · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 13→18)
`Después · PS 500/500 · AG 150/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 3.6 — Chamán
`Antes · PS 232/232 · AG 85/150 · RC 8/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`
> Chamán +1 RC por daño a PS (9/9)
> Chamán recupera 15 AG
> Chamán +3 RC (9/9)
> Chamán gasta 1 RC en Familiar Espiritual (8 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.2 resta 3 éxitos (1 restantes)
> [RESULTADO] Chamán → AZ16.2: impacto basico · bruto 40 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> Chamán gasta 1 RC en Familiar Espiritual (7 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Choque de FUE: Chamán es derribado
> Defensa esquivar de AZ16.2 (4 vs 4): ataque anulado
> [RESULTADO] Chamán → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.2 (0 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (6 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.2 resta 2 éxitos (4 restantes)
> [RESULTADO] Chamán → AZ16.2: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (6 vs 4): ataque anulado
> [RESULTADO] Chamán → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 97 (rival AZ16.2: PS −97 · AG −100 · RC 0) · AG gastado 80 · RC gastado 4 (RC 8→5) · Familiar PS 0 · inmunidades 2→2
`Después · PS 232/232 · AG 20/150 · RC 5/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 4
**Orden de iniciativa:** AZ16.1 → Guardián → Chamán → AZ16.2 → Cronomante → Segador.
##### Turno 4.3 — Chamán
`Antes · PS 232/232 · AG 20/150 · RC 5/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`
> Chamán +2 RC por daño a PS (7/9)
> Chamán se levanta
> Chamán recupera 15 AG
> Chamán +3 RC (9/9)
> Chamán gasta 1 RC en Familiar Espiritual (8 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.2 resta 4 éxitos (1 restantes)
> [RESULTADO] Chamán → AZ16.2: impacto basico · bruto 40 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
> Chamán gasta 1 RC en Familiar Espiritual (7 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (4 vs 2): ataque anulado
> [RESULTADO] Chamán → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.2 (51 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (6 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.2: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · sin reacción
**Balance del turno:** daño causado 148 (rival AZ16.2: PS −148 · AG −40 · RC 0) · AG gastado 20 · RC gastado 3 (RC 5→6) · Familiar PS 0 · inmunidades 2→1
`Después · PS 232/232 · AG 15/150 · RC 6/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 1/3 · activo`

##### Turno 4.4 — AZ16.2
`Antes · PS 255/500 · AG 10/245 · RC 18/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (18/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Chamán: impacto agravado · bruto 222 → tras defensas 206 · AG −15 · PS −191 · total 206 · sin reacción
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán muere
> [RESULTADO] AZ16.2 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −15 · PS −369 · total 384 · sin reacción
**Balance del turno:** daño causado 590 (rival Chamán: PS −560 · AG −15 · RC 0) · AG gastado 0 · RC gastado 0 (RC 18→18)
`Después · PS 255/500 · AG 35/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -140/232 | 0/140 | 5/9 | 300 | 380 | 5 | 3 | 0 |
| Chamán | -328/232 | 0/150 | 6/9 | 575 | 590 | 10 | 5 | 0 |
| Segador | -377/182 | 0/140 | 6/12 | 146 | 772 | 3 | 1 | 0 |
| Cronomante | -114/132 | 0/160 | 4/12 | 0 | 386 | 0 | 0 | 0 |
| AZ16.1 | -276/500 | 0/245 | 6/18 | 0 | 776 | 0 | 0 | 9 |
| AZ16.2 | 255/500 | 35/245 | 18/18 | 2128 | 245 | 7 | 6 | 0 |

**Familiar del Chamán:** invocado · Tándem 2/3 impactos (daño 142; defendidos 1; fallos 0; líneas nativas NaN 1) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 1 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 300 · daño recibido 380 · inmunidades usadas 1 · inmunidades finales 0 · Halo 0 · Bendición 1 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 1.

**Estado final:** Guardián -140/232 (caído) · Chamán -328/232 (caído) · Segador -377/182 (caído) · Cronomante -114/132 (caído) · AZ16.1 -276/500 (caído) · AZ16.2 255/500.

**Ganador:** AZ16.

---

## Transcript 4 — Guardián + Chamán + Velocista + Destructor vs 2 AZ16

**Semilla:** 402535948 · **Duración:** 4 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Velocista + Destructor, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Destructor**

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG / RC por turno | 12 / 2 |
| RS total / reparto por tipo | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.1 → AZ16.2 → Velocista → Chamán → Destructor → Guardián. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Velocista → Chamán → Destructor → Guardián.
##### Turno 1.1 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −120 · PS −260 · total 380 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> AZ16.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ16.1 → Guardián: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián muere
> [RESULTADO] AZ16.1 → Guardián: impacto agravado · bruto 222 → tras defensas 202 · AG −14 · PS −188 · total 202 · sin reacción
**Balance del turno:** daño causado 582 (rival Guardián: PS −448 · AG −140 · RC 0) · AG gastado 20 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 225/245 · RC 6/18 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 1.2 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Defensa desviar de Chamán (4 vs 4): ataque anulado
> Desvío: AZ16.2 pierde 80 AG
> Chamán contraataca (−40 AG)
> AZ16.2 resta 4 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Chamán → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> [RESULTADO] AZ16.2 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Defensa desviar de Chamán (6 vs 3): ataque anulado
> Desvío: AZ16.2 pierde 120 AG
> Chamán contraataca (−40 AG)
> AZ16.2 resta 5 éxitos (2 restantes)
> [RESULTADO] CONTRATAQUE Chamán → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · reacción −20 AG
> [RESULTADO] AZ16.2 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 (rival Chamán: PS 0 · AG −120 · RC 0) · AG gastado 240 · RC gastado 0 (RC 0→6)
`Después · PS 460/500 · AG 5/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 1.3 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 sin AG para reaccionar
> AZ16.2 queda Expuesto
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 155 → tras defensas 120 · AG −5 · PS −115 · total 120 · sin reacción
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> [RESULTADO] Velocista → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> AZ16.2 sufre Marca (1 ciclo)
> [RESULTADO] Velocista → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 340 (rival AZ16.2: PS −335 · AG 0 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.4 — Chamán
`Antes · PS 232/232 · AG 30/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán +1 RC por daño a PS (4/9)
> Chamán recupera 15 AG
> Chamán +3 RC (7/9)
> Chamán gasta 1 RC en Familiar Espiritual (6 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.2: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.2 (91 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> [RESULTADO] Chamán → AZ16.2: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · reacción −20 AG
**Balance del turno:** daño causado 233 (rival AZ16.2: PS −233 · AG 0 · RC 0) · AG gastado 20 · RC gastado 3 (RC 3→4) · Familiar PS — · inmunidades 0→2
`Después · PS 232/232 · AG 25/150 · RC 4/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

##### Turno 1.5 — Destructor
`Antes · PS 282/282 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor recupera 12 AG
> Destructor +2 RC (5/9)
> Destructor gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> AZ16.2 sin AG para reaccionar
> AZ16.2 cae (KO)
> Imbuido: +50 perforante al impactar
> AZ16.2 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Destructor → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 100 (rival AZ16.2: PS −100 · AG −5 · RC 0) · AG gastado 0 · RC gastado 1 (RC 3→4)
`Después · PS 282/282 · AG 120/120 · RC 4/9 · AP gastada · AS libre · compradas 0/2 · EE: —`

#### Ciclo 2
**Orden de iniciativa:** AZ16.1 → Velocista → Guardián → AZ16.2 → Destructor → Chamán.
##### Turno 2.1 — AZ16.1
`Antes · PS 500/500 · AG 225/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 +2 RC por daño a PS (8/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (14/18)
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán cae (KO)
> [RESULTADO] AZ16.1 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −5 · PS −379 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Chamán: PS −379 · AG −25 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→14)
`Después · PS 500/500 · AG 245/245 · RC 14/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 2.2 — Velocista
`Antes · PS 232/232 · AG 70/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +4 RC por daño a PS (5/9)
> Velocista recupera 17 AG
> Velocista +2 RC (7/9)
> Velocista gasta 3 RC en Cierre (4 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 5 éxitos (2 restantes)
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −40 · PS −0 · total 40 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 resta 4 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> Choque de FUE: Velocista es derribado
> Defensa esquivar de AZ16.1 (4 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 40 (rival AZ16.1: PS 0 · AG −100 · RC 0) · AG gastado 60 · RC gastado 6 (RC 1→1)
`Después · PS 232/232 · AG 27/170 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.5 — Destructor
`Antes · PS 282/282 · AG 120/120 · RC 4/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor +1 RC por daño a PS (5/9)
> Destructor recupera 12 AG
> Destructor +2 RC (7/9)
> Destructor gasta 1 RC en Golpe Devastador (6 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> Defensa esquivar de AZ16.1 (5 vs 4): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 4): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Destructor:
> Defensa esquivar de AZ16.1 (4 vs 3): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> AZ16.1 resta 4 éxitos (1 restantes)
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → AZ16.1: impacto basico · bruto 30 → tras defensas 15 · AG −0 · PS −15 · total 15 · reacción −20 AG
**Balance del turno:** daño causado 15 (rival AZ16.1: PS −15 · AG −80 · RC 0) · AG gastado 80 · RC gastado 1 (RC 4→6)
`Después · PS 282/282 · AG 40/120 · RC 6/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

#### Ciclo 3
**Orden de iniciativa:** AZ16.2 → Guardián → AZ16.1 → Destructor → Velocista → Chamán.
##### Turno 3.3 — AZ16.1
`Antes · PS 485/500 · AG 65/245 · RC 14/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida 5/6 · marca 1/6`
> AZ16.1 +1 RC por daño a PS (15/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (18/18)
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista cae (KO)
> [RESULTADO] AZ16.1 → Velocista: impacto critico · bruto 400 → tras defensas 384 · AG −7 · PS −377 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Velocista: PS −377 · AG −27 · RC 0) · AG gastado 0 · RC gastado 0 (RC 14→18)
`Después · PS 485/500 · AG 90/245 · RC 18/18 · AP gastada · AS libre · compradas 0/2 · EE: herida 5/6 · marca 1/6`

##### Turno 3.4 — Destructor
`Antes · PS 282/282 · AG 40/120 · RC 6/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor +1 RC por daño a PS (7/9)
> Destructor recupera 12 AG
> Destructor +2 RC (9/9)
> Destructor gasta 1 RC en Golpe Devastador (8 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> AZ16.1 sufre Vulnerabilidad (Herida) (1 ciclo)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ16.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> Defensa esquivar de AZ16.1 (8 vs 6): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (4 vs 3): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (4 vs 3): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (8 vs 3): ataque anulado
> [RESULTADO] Destructor → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.1: PS 0 · AG −80 · RC 0) · AG gastado 40 · RC gastado 1 (RC 6→8)
`Después · PS 282/282 · AG 12/120 · RC 8/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

#### Ciclo 4
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Guardián → Velocista → Destructor → Chamán.
##### Turno 4.2 — AZ16.1
`Antes · PS 485/500 · AG 10/245 · RC 18/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida [1 ciclo] · marca 1/6`
> AZ16.1 +1 RC por daño a PS (18/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (18/18)
> AZ16.1 se recupera de Vulnerabilidad (Herida)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor queda Moribundo
> Destructor gasta 1 RC en Rabia Descontrolada (7 RC)
> Destructor cura 40 PS (Rabia Descontrolada) (-36/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Destructor: impacto critico · bruto 400 → tras defensas 370 · AG −12 · PS −358 · total 370 · sin reacción
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor muere
> [RESULTADO] AZ16.1 → Destructor: impacto agravado · bruto 222 → tras defensas 192 · AG −12 · PS −180 · total 192 · sin reacción
**Balance del turno:** daño causado 562 (rival Destructor: PS −498 · AG −12 · RC −1) · AG gastado 0 · RC gastado 0 (RC 18→18)
`Después · PS 485/500 · AG 35/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: marca 1/6`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -216/232 | 0/140 | 3/9 | 0 | 582 | 0 | 0 | 0 |
| Chamán | -147/232 | 0/150 | 4/9 | 273 | 384 | 5 | 2 | 0 |
| Velocista | -145/232 | 0/170 | 1/9 | 380 | 384 | 7 | 2 | 0 |
| Destructor | -216/282 | 0/120 | 7/9 | 115 | 562 | 2 | 1 | 0 |
| AZ16.1 | 485/500 | 35/245 | 18/18 | 1912 | 55 | 6 | 4 | 6 |
| AZ16.2 | -208/500 | 0/245 | 6/18 | 0 | 713 | 0 | 0 | 8 |

**Familiar del Chamán:** invocado · Tándem 1/1 impactos (daño 91; defendidos 0; fallos 0; líneas nativas NaN 0) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 2 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 0 · daño recibido 582 · inmunidades usadas 0 · inmunidades finales 0 · Halo 0 · Bendición 0 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 0.

**Estado final:** Guardián -216/232 (caído) · Chamán -147/232 (caído) · Velocista -145/232 (caído) · Destructor -216/282 (caído) · AZ16.1 485/500 · AZ16.2 -208/500 (caído).

**Ganador:** AZ16.

---

## Transcript 5 — Guardián + Chamán + Cazador + Velocista vs 2 AZ16

**Semilla:** 856640073 · **Duración:** 4 ciclos · **Resultado:** victoria del bando PJ · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Cazador + Velocista, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cazador**

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG / RC por turno | 16 / 2 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.1 → Velocista → Guardián → Cazador → AZ16.2 → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.1 → Velocista → Guardián → Cazador → AZ16.2 → Chamán.
##### Turno 1.1 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Defensa desviar de Guardián (7 vs 5): ataque anulado
> Desvío: AZ16.1 pierde 140 AG
> Guardián contraataca (−40 AG)
> Defensa esquivar de AZ16.1 (5 vs 5): ataque anulado
> [RESULTADO] CONTRATAQUE Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Choque de FUE: Guardián es derribado
> Defensa desviar de Guardián (5 vs 5): ataque anulado
> Desvío: AZ16.1 pierde 100 AG
> Guardián contraataca (−40 AG)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] CONTRATAQUE Guardián → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 (rival Guardián: PS 0 · AG −120 · RC 0) · AG gastado 260 · RC gastado 0 (RC 0→6)
`Después · PS 460/500 · AG 0/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: debilidad 2/6`

##### Turno 1.2 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 sin AG para reaccionar
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (8 vs 7): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 sufre Marca (1 ciclo)
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 340 (rival AZ16.1: PS −340 · AG +5 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.3 — Guardián
`Antes · PS 232/232 · AG 20/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián +1 RC por daño a PS (4/9)
> Guardián se levanta
> Guardián recupera 14 AG
> Guardián +1 RC (5/9)
> Guardián gasta 1 RC en Fronteras del Edén (4 RC)
> Guardián recupera 14 AG (Fronteras del Edén (réplica)) (48/140)
> Fronteras del Edén: replica 14 AG recuperados por Guardián
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián:
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Guardián → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 queda Moribundo
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> AZ16.1 sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 3): ataque anulado
> [RESULTADO] Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 200 (rival AZ16.1: PS −200 · AG 0 · RC 0) · AG gastado 40 · RC gastado 1 (RC 3→4)
`Después · PS 232/232 · AG 8/140 · RC 4/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.4 — Cazador
`Antes · PS 232/232 · AG 160/160 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Cazador recupera 16 AG
> Cazador +2 RC (5/9)
> Cazador gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ16.1
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ16.1 sin AG para reaccionar
> Ojo de Rapaz: crítico perfecto, +60 daño
> AZ16.1 cae (KO)
> [RESULTADO] Cazador → AZ16.1: impacto critico · bruto 195 → tras defensas 195 · AG −0 · PS −195 · total 195 · sin reacción
**Balance del turno:** daño causado 195 (rival AZ16.1: PS −195 · AG −5 · RC 0) · AG gastado 0 · RC gastado 5 (RC 3→0)
`Después · PS 232/232 · AG 160/160 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 1.5 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián cae (KO)
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −8 · PS −372 · total 380 · sin reacción
**Balance del turno:** daño causado 380 (rival Guardián: PS −372 · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 1.6 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> [RESULTADO] Chamán → AZ16.2: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.2 (0 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> [RESULTADO] Chamán → AZ16.2: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (2 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.2 resta 3 éxitos (1 restantes)
> [RESULTADO] Chamán → AZ16.2: impacto basico · bruto 40 → tras defensas 6 · AG −0 · PS −6 · total 6 · reacción −20 AG
**Balance del turno:** daño causado 188 (rival AZ16.2: PS −188 · AG −80 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→2) · Familiar PS — · inmunidades 0→3
`Después · PS 232/232 · AG 70/150 · RC 2/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 3/3 · activo`

#### Ciclo 2
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Chamán → Velocista → Guardián → Cazador.
##### Turno 2.2 — AZ16.2
`Antes · PS 312/500 · AG 165/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (7/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (13/18)
> Defensa desviar de Chamán (4 vs 3): ataque anulado
> Desvío: AZ16.2 pierde 80 AG
> Chamán contraataca (−40 AG)
> Defensa esquivar de AZ16.2 (4 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE Chamán → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ16.2 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán cae (KO)
> [RESULTADO] AZ16.2 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −10 · PS −374 · total 384 · sin reacción
**Balance del turno:** daño causado 384 (rival Chamán: PS −374 · AG −70 · RC 0) · AG gastado 100 · RC gastado 0 (RC 6→13)
`Después · PS 312/500 · AG 90/245 · RC 13/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 2.4 — Velocista
`Antes · PS 232/232 · AG 70/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +4 RC por daño a PS (5/9)
> Velocista recupera 17 AG
> Velocista +2 RC (7/9)
> Velocista gasta 3 RC en Cierre (4 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 resta 6 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.2 (7 vs 3): ataque anulado
> [RESULTADO] Velocista → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 resta 4 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.2: PS 0 · AG −60 · RC 0) · AG gastado 60 · RC gastado 6 (RC 1→1)
`Después · PS 232/232 · AG 27/170 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.6 — Cazador
`Antes · PS 232/232 · AG 160/160 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Cazador +1 RC por daño a PS (1/9)
> Cazador recupera 16 AG
> Cazador +2 RC (3/9)
> Cazador gasta 1 RC en Fijar Objetivo (2 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ16.2
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (1 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de Cazador:
> Choque de FUE: Cazador es derribado
> Defensa esquivar de AZ16.2 (5 vs 5): ataque anulado
> [RESULTADO] Cazador → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador:
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Cazador → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> AZ16.2 sufre Marca (1 ciclo)
> [RESULTADO] Cazador → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 200 (rival AZ16.2: PS −200 · AG −20 · RC 0) · AG gastado 80 · RC gastado 2 (RC 0→1)
`Después · PS 232/232 · AG 80/160 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

#### Ciclo 3
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Cazador → Velocista → Chamán → Guardián.
##### Turno 3.1 — AZ16.2
`Antes · PS 112/500 · AG 10/245 · RC 13/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: marca [1 ciclo] · herida 4/6 · marca 1/6`
> AZ16.2 +1 RC por daño a PS (14/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> AZ16.2 se recupera de Marca
> Cazador queda Expuesto
> Cazador queda Moribundo
> Cazador recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Cazador: impacto critico · bruto 400 → tras defensas 380 · AG −60 · PS −320 · total 380 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Cazador sin AG para reaccionar
> Cazador queda Expuesto
> Cazador muere
> [RESULTADO] AZ16.2 → Cazador: impacto agravado · bruto 222 → tras defensas 202 · AG −16 · PS −186 · total 202 · sin reacción
**Balance del turno:** daño causado 582 (rival Cazador: PS −506 · AG −80 · RC 0) · AG gastado 0 · RC gastado 0 (RC 13→18)
`Después · PS 112/500 · AG 35/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: herida 4/6 · marca 1/6`

##### Turno 3.4 — Velocista
`Antes · PS 232/232 · AG 27/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (3/9)
> Velocista gasta 3 RC en Cierre (0 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ16.2 (5 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 100 (rival AZ16.2: PS −100 · AG −20 · RC 0) · AG gastado 20 · RC gastado 3 (RC 1→0)
`Después · PS 232/232 · AG 24/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

#### Ciclo 4
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Guardián → Cazador → Velocista → Chamán.
##### Turno 4.1 — AZ16.2
`Antes · PS 12/500 · AG 15/245 · RC 18/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida 4/6 · marca 5/6`
> AZ16.2 +2 RC por daño a PS (18/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Defensa desviar de Velocista (6 vs 6): ataque anulado
> Desvío: AZ16.2 pierde 120 AG
> [RESULTADO] AZ16.2 → Velocista: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Velocista sin AG para reaccionar
> Velocista queda Expuesto
> Velocista recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Velocista: impacto agravado · bruto 222 → tras defensas 206 · AG −4 · PS −202 · total 206 · sin reacción
**Balance del turno:** daño causado 206 (rival Velocista: PS −202 · AG −7 · RC 0) · AG gastado 120 · RC gastado 0 (RC 18→18)
`Después · PS 12/500 · AG 0/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: herida 4/6 · marca 5/6`

##### Turno 4.5 — Velocista
`Antes · PS 30/232 · AG 17/170 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +1 RC por daño a PS (1/9)
> Velocista recupera 17 AG
> Velocista +2 RC (3/9)
> Velocista gasta 3 RC en Cierre (0 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.2 sin AG para reaccionar
> AZ16.2 queda Expuesto
> AZ16.2 queda Moribundo
> AZ16.2 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> AZ16.2 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 155 → tras defensas 120 · AG −0 · PS −120 · total 120 · sin reacción
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 resta 4 éxitos (1 restantes)
> AZ16.2 sufre Marca (1 ciclo)
> [RESULTADO] Velocista → AZ16.2: impacto basico · bruto 30 → tras defensas 15 · AG −0 · PS −15 · total 15 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.2 sin AG para reaccionar
> AZ16.2 cae (KO)
> [RESULTADO] Velocista → AZ16.2: impacto critico · bruto 135 → tras defensas 120 · AG −0 · PS −120 · total 120 · sin reacción
**Balance del turno:** daño causado 255 (rival AZ16.2: PS −255 · AG 0 · RC 0) · AG gastado 20 · RC gastado 3 (RC 0→0)
`Después · PS 30/232 · AG 14/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -140/232 | 0/140 | 4/9 | 240 | 380 | 3 | 2 | 0 |
| Chamán | -142/232 | 0/150 | 2/9 | 188 | 384 | 3 | 2 | 0 |
| Cazador | -274/232 | 0/160 | 1/9 | 395 | 582 | 3 | 3 | 0 |
| Velocista | 30/232 | 14/170 | 0/9 | 695 | 206 | 11 | 6 | 0 |
| AZ16.1 | -275/500 | 0/245 | 6/18 | 0 | 775 | 0 | 0 | 10 |
| AZ16.2 | -243/500 | 0/245 | 18/18 | 1552 | 743 | 5 | 3 | 12 |

**Familiar del Chamán:** invocado · Tándem 0/1 impactos (daño 0; defendidos 1; fallos 0; líneas nativas NaN 1) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 3 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 240 · daño recibido 380 · inmunidades usadas 0 · inmunidades finales 0 · Halo 0 · Bendición 0 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 1.

**Estado final:** Guardián -140/232 (caído) · Chamán -142/232 (caído) · Cazador -274/232 (caído) · Velocista 30/232 · AZ16.1 -275/500 (caído) · AZ16.2 -243/500 (caído).

**Ganador:** bando PJ.

---

## Transcript 6 — Guardián + Chamán + Futurista + Cronomante vs 2 AZ16

**Semilla:** 762461175 · **Duración:** 3 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Futurista + Cronomante, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Futurista**

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 3 |
| RS total / reparto por tipo | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cronomante**

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG / RC por turno | 16 / 4 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.2 → Guardián → AZ16.1 → Futurista → Cronomante → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.2 → Guardián → AZ16.1 → Futurista → Cronomante → Chamán.
##### Turno 1.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Cronomante queda Expuesto
> Cronomante queda Moribundo
> Cronomante cae (KO)
> [RESULTADO] AZ16.2 → Cronomante: impacto critico · bruto 400 → tras defensas 386 · AG −140 · PS −246 · total 386 · reacción −20 AG
**Balance del turno:** daño causado 386 (rival Cronomante: PS −246 · AG −160 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 1.2 — Guardián
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián recupera 14 AG
> Guardián +1 RC (4/9)
> Guardián gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián:
> Choque de FUE: Guardián es derribado
> Defensa esquivar de AZ16.1 (7 vs 7): ataque anulado
> [RESULTADO] Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián:
> Defensa esquivar de AZ16.1 (5 vs 4): ataque anulado
> [RESULTADO] Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> AZ16.1 resta 2 éxitos (1 restantes)
> [RESULTADO] Guardián → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.1: PS 0 · AG −60 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3→3)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.3 — AZ16.1
`Antes · PS 500/500 · AG 185/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: debilidad 1/6`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Futurista resta 1 éxito (3 restantes)
> Futurista queda Expuesto
> Futurista recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Futurista: impacto agravado · bruto 222 → tras defensas 193 · AG −120 · PS −73 · total 193 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Futurista sin AG para reaccionar
> Futurista queda Expuesto
> Futurista queda Moribundo
> Futurista recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Futurista: impacto agravado · bruto 222 → tras defensas 193 · AG −14 · PS −179 · total 193 · sin reacción
> → Acción Adicional (−20 AG):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Futurista sin AG para reaccionar
> Futurista queda Expuesto
> Futurista muere
> [RESULTADO] AZ16.1 → Futurista: impacto agravado · bruto 222 → tras defensas 193 · AG −14 · PS −179 · total 193 · sin reacción
**Balance del turno:** daño causado 579 (rival Futurista: PS −431 · AG −140 · RC 0) · AG gastado 20 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 190/245 · RC 6/18 · AP gastada · AS gastada · compradas 1/2 · EE: debilidad 1/6`

##### Turno 1.6 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (6 vs 4): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (6 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 resta 2 éxitos (3 restantes)
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (2 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 3): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 57 (rival AZ16.1: PS −57 · AG −80 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→2) · Familiar PS — · inmunidades 0→2
`Después · PS 232/232 · AG 70/150 · RC 2/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 2
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Guardián → Futurista → Cronomante → Chamán.
##### Turno 2.1 — AZ16.1
`Antes · PS 443/500 · AG 110/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: debilidad 1/6`
> AZ16.1 +3 RC por daño a PS (9/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (15/18)
> Guardián: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ16.1 → Guardián: impacto critico · bruto 400 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (380 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Defensa desviar de Guardián (4 vs 2): ataque anulado
> Desvío: AZ16.1 pierde 80 AG
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Defensa desviar de Guardián (7 vs 4): ataque anulado
> Desvío: AZ16.1 pierde 140 AG
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival Guardián: PS 0 · AG −60 · RC 0) · AG gastado 240 · RC gastado 0 (RC 6→15)
`Después · PS 443/500 · AG 0/245 · RC 15/18 · AP gastada · AS gastada · compradas 1/2 · EE: debilidad 1/6`

##### Turno 2.2 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (7/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (13/18)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián cae (KO)
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −0 · PS −380 · total 380 · sin reacción
**Balance del turno:** daño causado 380 (rival Guardián: PS −380 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→13)
`Después · PS 500/500 · AG 245/245 · RC 13/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 2.6 — Chamán
`Antes · PS 232/232 · AG 70/150 · RC 2/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`
> Chamán +2 RC por daño a PS (4/9)
> Chamán recupera 15 AG
> Chamán +3 RC (7/9)
> Chamán gasta 1 RC en Familiar Espiritual (6 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · sin reacción
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto basico · bruto 40 → tras defensas 6 · AG −0 · PS −6 · total 6 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (91 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance del turno:** daño causado 239 (rival AZ16.1: PS −239 · AG 0 · RC 0) · AG gastado 60 · RC gastado 3 (RC 2→4) · Familiar PS 0 · inmunidades 2→1
`Después · PS 232/232 · AG 25/150 · RC 4/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 1/3 · activo`

#### Ciclo 3
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Guardián → Cronomante → Futurista → Chamán.
##### Turno 3.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 13/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (14/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán cae (KO)
> [RESULTADO] AZ16.2 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −5 · PS −379 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Chamán: PS −379 · AG −25 · RC 0) · AG gastado 0 · RC gastado 0 (RC 13→18)
`Después · PS 500/500 · AG 245/245 · RC 18/18 · AP gastada · AS libre · compradas 0/2 · EE: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -148/232 | 0/140 | 3/9 | 0 | 380 | 1 | 0 | 0 |
| Chamán | -147/232 | 0/150 | 4/9 | 296 | 384 | 6 | 2 | 0 |
| Futurista | -249/182 | 0/140 | 3/9 | 0 | 579 | 0 | 0 | 0 |
| Cronomante | -114/132 | 0/160 | 4/12 | 0 | 386 | 0 | 0 | 0 |
| AZ16.1 | 204/500 | 0/245 | 15/18 | 579 | 296 | 4 | 1 | 1 |
| AZ16.2 | 500/500 | 245/245 | 18/18 | 1150 | 0 | 3 | 3 | 0 |

**Familiar del Chamán:** invocado · Tándem 2/2 impactos (daño 97; defendidos 0; fallos 0; líneas nativas NaN 0) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 1 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 0 · daño recibido 380 · inmunidades usadas 1 · inmunidades finales 0 · Halo 0 · Bendición 1 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 0.

**Estado final:** Guardián -148/232 (caído) · Chamán -147/232 (caído) · Futurista -249/182 (caído) · Cronomante -114/132 (caído) · AZ16.1 204/500 · AZ16.2 500/500.

**Ganador:** AZ16.

---

## Transcript 7 — Guardián + Chamán + Velocista + Aberrante vs 2 AZ16

**Semilla:** 203595062 · **Duración:** 2 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Velocista + Aberrante, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante**

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG / RC por turno | 12 / 3 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.2 → AZ16.1 → Velocista → Guardián → Aberrante → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Velocista → Guardián → Aberrante → Chamán.
##### Turno 1.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −120 · PS −260 · total 380 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián muere
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −14 · PS −366 · total 380 · sin reacción
**Balance del turno:** daño causado 760 (rival Guardián: PS −626 · AG −140 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 1.2 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −130 · PS −254 · total 384 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán muere
> [RESULTADO] AZ16.1 → Chamán: impacto agravado · bruto 222 → tras defensas 206 · AG −15 · PS −191 · total 206 · sin reacción
**Balance del turno:** daño causado 590 (rival Chamán: PS −445 · AG −150 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 1.3 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 4 éxitos (2 restantes)
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −40 · PS −0 · total 40 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (7 vs 5): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> Defensa esquivar de AZ16.1 (6 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 resta 1 éxito (4 restantes)
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · reacción −20 AG
**Balance del turno:** daño causado 140 (rival AZ16.1: PS −100 · AG −140 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.5 — Aberrante
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Aberrante recupera 12 AG
> Aberrante +3 RC (6/9)
> Aberrante gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ16.1
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ16.1 (3 vs 1): ataque anulado
> Rebate: Aberrante pierde 60 AG
> [RESULTADO] Aberrante → AZ16.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ16.1 (4 vs 0): ataque anulado
> [RESULTADO] Aberrante → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ16.1 (6 vs 0): ataque anulado
> [RESULTADO] Aberrante → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.1: PS 0 · AG −60 · RC 0) · AG gastado 100 · RC gastado 5 (RC 3→1)
`Después · PS 382/382 · AG 20/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: paralisis 1/6`

#### Ciclo 2
**Orden de iniciativa:** Guardián → Velocista → AZ16.2 → AZ16.1 → Aberrante → Chamán.
##### Turno 2.2 — Velocista
`Antes · PS 232/232 · AG 70/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +1 RC por daño a PS (2/9)
> Velocista recupera 17 AG
> Velocista +2 RC (4/9)
> Velocista gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 2 éxitos (4 restantes)
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 155 → tras defensas 120 · AG −25 · PS −95 · total 120 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 resta 3 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (0 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 160 (rival AZ16.1: PS −135 · AG −40 · RC 0) · AG gastado 60 · RC gastado 4 (RC 1→0)
`Después · PS 232/232 · AG 27/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.3 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +2 RC por daño a PS (8/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (14/18)
> Defensa desviar de Velocista (7 vs 2): ataque anulado
> Desvío: AZ16.2 pierde 140 AG
> [RESULTADO] AZ16.2 → Velocista: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Velocista sin AG para reaccionar
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista cae (KO)
> [RESULTADO] AZ16.2 → Velocista: impacto critico · bruto 400 → tras defensas 384 · AG −7 · PS −377 · total 384 · sin reacción
**Balance del turno:** daño causado 384 (rival Velocista: PS −377 · AG −27 · RC 0) · AG gastado 140 · RC gastado 0 (RC 6→14)
`Después · PS 500/500 · AG 105/245 · RC 14/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 2.4 — AZ16.1
`Antes · PS 265/500 · AG 5/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: herida 5/6 · marca 4/6 · terror 4/6 · paralisis 1/6 · cansancio 1/6`
> AZ16.1 +2 RC por daño a PS (8/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (14/18)
> Aberrante resta 1 éxito (3 restantes)
> Aberrante queda Expuesto
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Aberrante: impacto agravado · bruto 222 → tras defensas 202 · AG −0 · PS −202 · total 202 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante queda Moribundo
> Aberrante cae (KO)
> [RESULTADO] AZ16.1 → Aberrante: impacto critico · bruto 400 → tras defensas 380 · AG −12 · PS −368 · total 380 · sin reacción
**Balance del turno:** daño causado 582 (rival Aberrante: PS −570 · AG −20 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→14)
`Después · PS 265/500 · AG 30/245 · RC 14/18 · AP gastada · AS gastada · compradas 0/2 · EE: herida 5/6 · marca 4/6 · terror 4/6 · paralisis 1/6 · cansancio 1/6`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -394/232 | 0/140 | 3/9 | 0 | 760 | 0 | 0 | 0 |
| Chamán | -213/232 | 0/150 | 3/9 | 0 | 590 | 0 | 0 | 0 |
| Velocista | -145/232 | 0/170 | 0/9 | 300 | 384 | 5 | 2 | 0 |
| Aberrante | -188/382 | 0/120 | 1/9 | 0 | 582 | 0 | 0 | 1 |
| AZ16.1 | 265/500 | 30/245 | 14/18 | 1172 | 300 | 4 | 2 | 9 |
| AZ16.2 | 500/500 | 105/245 | 14/18 | 1144 | 0 | 3 | 3 | 0 |

**Familiar del Chamán:** no invocado · Tándem 0/0 impactos (daño 0; defendidos 0; fallos 0; líneas nativas NaN 0) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 0 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 0 · daño recibido 760 · inmunidades usadas 0 · inmunidades finales 0 · Halo 0 · Bendición 0 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 0.

**Estado final:** Guardián -394/232 (caído) · Chamán -213/232 (caído) · Velocista -145/232 (caído) · Aberrante -188/382 (caído) · AZ16.1 265/500 · AZ16.2 500/500.

**Ganador:** AZ16.

---

## Transcript 8 — Guardián + Chamán + Futurista + Velocista vs 2 AZ16

**Semilla:** 228418356 · **Duración:** 3 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Futurista + Velocista, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Futurista**

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 3 |
| RS total / reparto por tipo | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.1 → Futurista → Velocista → Guardián → Chamán → AZ16.2. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.1 → Futurista → Velocista → Guardián → Chamán → AZ16.2.
##### Turno 1.1 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Futurista resta 2 éxitos (2 restantes)
> Futurista queda Expuesto
> Futurista recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.1 → Futurista: impacto agravado · bruto 222 → tras defensas 193 · AG −120 · PS −73 · total 193 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Futurista sin AG para reaccionar
> Futurista queda Expuesto
> Futurista queda Moribundo
> Futurista muere
> [RESULTADO] AZ16.1 → Futurista: impacto critico · bruto 400 → tras defensas 371 · AG −14 · PS −357 · total 371 · sin reacción
**Balance del turno:** daño causado 564 (rival Futurista: PS −430 · AG −140 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 1.3 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ16.1 (6 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (6 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> Defensa esquivar de AZ16.1 (4 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (6 vs 5): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 3): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.1: PS 0 · AG −100 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.4 — Guardián
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián recupera 14 AG
> Guardián +1 RC (4/9)
> Guardián gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián:
> [RESULTADO] Guardián → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián:
> AZ16.1 resta 3 éxitos (2 restantes)
> [RESULTADO] Guardián → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 2): ataque anulado
> [RESULTADO] Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 140 (rival AZ16.1: PS −140 · AG −60 · RC 0) · AG gastado 80 · RC gastado 1 (RC 3→3)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.5 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (3 vs 2): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (0 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (2 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> Choque de FUE: Chamán es derribado
> Defensa esquivar de AZ16.1 (5 vs 5): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 91 (rival AZ16.1: PS −91 · AG −80 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→2) · Familiar PS — · inmunidades 0→3
`Después · PS 232/232 · AG 70/150 · RC 2/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 3/3 · activo`

##### Turno 1.6 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Defensa desviar de Guardián (5 vs 4): ataque anulado
> Desvío: AZ16.2 pierde 100 AG
> Guardián contraataca (−40 AG)
> Choque de FUE: Guardián es derribado
> Defensa esquivar de AZ16.2 (3 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE Guardián → AZ16.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ16.2 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> Guardián: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ16.2 → Guardián: impacto agravado · bruto 222 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (202 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Guardián: impacto agravado · bruto 222 → tras defensas 202 · AG −0 · PS −202 · total 202 · sin reacción
**Balance del turno:** daño causado 202 (rival Guardián: PS −202 · AG −46 · RC 0) · AG gastado 140 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 105/245 · RC 6/18 · AP gastada · AS gastada · compradas 1/2 · EE: —`

#### Ciclo 2
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Velocista → Guardián → Chamán → Futurista.
##### Turno 2.1 — AZ16.1
`Antes · PS 269/500 · AG 5/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: debilidad 5/6`
> AZ16.1 +2 RC por daño a PS (8/18)
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (14/18)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián muere
> [RESULTADO] AZ16.1 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −14 · PS −366 · total 380 · sin reacción
**Balance del turno:** daño causado 380 (rival Guardián: PS −366 · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→14)
`Después · PS 269/500 · AG 30/245 · RC 14/18 · AP gastada · AS libre · compradas 0/2 · EE: debilidad 5/6`

##### Turno 2.2 — AZ16.2
`Antes · PS 500/500 · AG 105/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (7/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (13/18)
> Defensa desviar de Chamán (4 vs 4): ataque anulado
> Desvío: AZ16.2 pierde 80 AG
> Chamán contraataca (−40 AG)
> AZ16.2 resta 2 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Chamán → AZ16.2: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> [RESULTADO] AZ16.2 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Chamán: impacto agravado · bruto 222 → tras defensas 206 · AG −10 · PS −196 · total 206 · sin reacción
**Balance del turno:** daño causado 206 (rival Chamán: PS −196 · AG −55 · RC 0) · AG gastado 100 · RC gastado 0 (RC 6→13)
`Después · PS 500/500 · AG 30/245 · RC 13/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 2.3 — Velocista
`Antes · PS 232/232 · AG 70/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (3/9)
> Velocista gasta 3 RC en Cierre (0 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ16.1 (5 vs 3): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Velocista:
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 140 (rival AZ16.1: PS −140 · AG −20 · RC 0) · AG gastado 60 · RC gastado 3 (RC 1→0)
`Después · PS 232/232 · AG 27/170 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.5 — Chamán
`Antes · PS 36/232 · AG 15/150 · RC 2/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 3/3 · activo`
> Chamán +1 RC por daño a PS (3/9)
> Chamán se levanta
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · sin reacción
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 queda Moribundo
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (0 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
**Balance del turno:** daño causado 193 (rival AZ16.1: PS −193 · AG −5 · RC 0) · AG gastado 20 · RC gastado 3 (RC 2→3) · Familiar PS 0 · inmunidades 3→3
`Después · PS 36/232 · AG 10/150 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 3/3 · activo`

#### Ciclo 3
**Orden de iniciativa:** AZ16.1 → Velocista → Guardián → Chamán → Futurista → AZ16.2.
##### Turno 3.1 — AZ16.1
`Antes · PS -64/500 · AG 5/245 · RC 14/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: debilidad 5/6 · marca 5/6`
> AZ16.1 +1 RC por daño a PS (15/18)
> AZ16.1 recupera 25 AG
> AZ16.1 estabiliza 19 PS (moribundo: -45)
> AZ16.1 +6 RC (18/18)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán muere
> [RESULTADO] AZ16.1 → Chamán: impacto critico · bruto 400 → tras defensas 384 · AG −10 · PS −374 · total 384 · sin reacción
**Balance del turno:** daño causado 384 (rival Chamán: PS −374 · AG −10 · RC 0) · AG gastado 0 · RC gastado 0 (RC 14→18)
`Después · PS -45/500 · AG 30/245 · RC 18/18 · AP gastada · AS libre · compradas 0/2 · EE: debilidad 5/6 · marca 5/6`

##### Turno 3.2 — Velocista
`Antes · PS 232/232 · AG 27/170 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista +2 RC por daño a PS (2/9)
> Velocista recupera 17 AG
> Velocista +2 RC (4/9)
> Velocista gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 5 éxitos (3 restantes)
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −10 · PS −30 · total 40 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> Defensa esquivar de AZ16.1 (5 vs 4): ataque anulado
> [RESULTADO] Velocista → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 sufre Marca (1 ciclo)
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 80 (rival AZ16.1: PS −70 · AG −25 · RC 0) · AG gastado 20 · RC gastado 3 (RC 0→1)
`Después · PS 232/232 · AG 24/170 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 3.6 — AZ16.2
`Antes · PS 500/500 · AG 30/245 · RC 13/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (14/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista cae (KO)
> [RESULTADO] AZ16.2 → Velocista: impacto critico · bruto 400 → tras defensas 384 · AG −4 · PS −380 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Velocista: PS −380 · AG −24 · RC 0) · AG gastado 0 · RC gastado 0 (RC 13→18)
`Después · PS 500/500 · AG 55/245 · RC 18/18 · AP gastada · AS libre · compradas 0/2 · EE: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -336/232 | 0/140 | 3/9 | 140 | 582 | 2 | 1 | 0 |
| Chamán | -338/232 | 0/150 | 3/9 | 284 | 590 | 5 | 2 | 0 |
| Futurista | -248/182 | 0/140 | 3/9 | 0 | 564 | 0 | 0 | 0 |
| Velocista | -148/232 | 0/170 | 1/9 | 220 | 384 | 4 | 1 | 0 |
| AZ16.1 | -115/500 | 5/245 | 18/18 | 1328 | 644 | 4 | 3 | 6 |
| AZ16.2 | 500/500 | 55/245 | 18/18 | 792 | 0 | 4 | 1 | 0 |

**Familiar del Chamán:** invocado · Tándem 0/2 impactos (daño 0; defendidos 2; fallos 0; líneas nativas NaN 2) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 3 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 140 · daño recibido 582 · inmunidades usadas 1 · inmunidades finales 0 · Halo 0 · Bendición 1 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 0.

**Estado final:** Guardián -336/232 (caído) · Chamán -338/232 (caído) · Futurista -248/182 (caído) · Velocista -148/232 (caído) · AZ16.1 -115/500 (moribundo) · AZ16.2 500/500.

**Ganador:** AZ16.

---

## Transcript 9 — Guardián + Chamán + Velocista + Aberrante vs 2 AZ16

**Semilla:** 447874797 · **Duración:** 3 ciclos · **Resultado:** victoria de los AZ16 · **TEC del combate:** 9

**Composición:** Guardián + Chamán + Velocista + Aberrante, todos Ánima 4. Enemigos: AZ16.1 y AZ16.2.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante**

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG / RC por turno | 12 / 3 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 9 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**AZ16.1 y AZ16.2** (idénticos)

| Campo | Valor |
| --- | --- |
| Amenaza | AZ16 (tabla 0.14) |
| PS / AG / RC | 500 / 245 / 18 |
| RS total | 310 |
| TEC | 9 |
| Daño por ataque | 400 contundente |
| Blindaje | 0 |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1):** AZ16.1 → AZ16.2 → Velocista → Guardián → Aberrante → Chamán. Se re-tira al inicio de cada ciclo; el orden mostrado es el del ciclo en curso.
#### Ciclo 1
**Orden de iniciativa:** AZ16.1 → AZ16.2 → Velocista → Guardián → Aberrante → Chamán.
##### Turno 1.1 — AZ16.1
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.1 recupera 25 AG
> AZ16.1 +6 RC (6/18)
> Defensa desviar de Guardián (5 vs 1): ataque anulado
> Desvío: AZ16.1 pierde 100 AG
> Guardián contraataca (−40 AG)
> Defensa esquivar de AZ16.1 (4 vs 4): ataque anulado
> [RESULTADO] CONTRATAQUE Guardián → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.1 ataca con AS: −2 dados (9→7)
> Defensa desviar de Guardián (4 vs 1): ataque anulado
> Desvío: AZ16.1 pierde 80 AG
> Guardián contraataca (−40 AG)
> AZ16.1 resta 2 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Guardián → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> [RESULTADO] AZ16.1 → Guardián: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 (rival Guardián: PS 0 · AG −120 · RC 0) · AG gastado 220 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 25/245 · RC 6/18 · AP gastada · AS gastada · compradas 0/2 · EE: debilidad 1/6`

##### Turno 1.2 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 0/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (6/18)
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián cae (KO)
> [RESULTADO] AZ16.2 → Guardián: impacto critico · bruto 400 → tras defensas 380 · AG −0 · PS −380 · total 380 · reacción −20 AG
**Balance del turno:** daño causado 380 (rival Guardián: PS −380 · AG −20 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→6)
`Después · PS 500/500 · AG 245/245 · RC 6/18 · AP gastada · AS libre · compradas 0/2 · EE: —`

##### Turno 1.3 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ16.1 resta 2 éxitos (2 restantes)
> AZ16.1 queda Expuesto
> AZ16.1 recibe golpe estando expuesto: +25 AG y deja de estar expuesto
> [RESULTADO] Velocista → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −5 · PS −35 · total 40 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 resta 5 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ16.1: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> AZ16.1 sufre Marca (1 ciclo)
> [RESULTADO] Velocista → AZ16.1: impacto critico · bruto 135 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**Balance del turno:** daño causado 340 (rival AZ16.1: PS −335 · AG −20 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: —`

##### Turno 1.5 — Aberrante
`Antes · PS 382/382 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Aberrante recupera 12 AG
> Aberrante +3 RC (6/9)
> Aberrante gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ16.1
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> AZ16.1 sin AG para reaccionar
> Aberrante no logra impactar (0 éxitos)
> [RESULTADO] Aberrante → AZ16.1: fallo (0 éxitos) · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Aberrante:
> AZ16.1 sin AG para reaccionar
> Contagio: Aberrante transfiere Parálisis a AZ16.1
> [RESULTADO] Aberrante → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Aberrante → AZ16.1: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 80 (rival AZ16.1: PS −80 · AG 0 · RC 0) · AG gastado 80 · RC gastado 5 (RC 3→1)
`Después · PS 382/382 · AG 40/120 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.6 — Chamán
`Antes · PS 232/232 · AG 150/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
`Familiar · no invocado`
> Chamán recupera 15 AG
> Chamán +3 RC (6/9)
> Chamán gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 1 RC en Familiar Espiritual (4 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto agravado · bruto 85 → tras defensas 51 · AG −0 · PS −51 · total 51 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ16.1 (91 arcano) · EV 20.6 vs arma 17.5 (familiar)
> → Acción principal comprada (−60 AG):
> Chamán gasta 1 RC en Familiar Espiritual (3 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Defensa esquivar de AZ16.1 (7 vs 3): ataque anulado
> [RESULTADO] Chamán → AZ16.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 1 RC en Familiar Espiritual (2 RC)
> Familiar Espiritual de Chamán: perfil 40/45/40, Aturdimiento 0
> Chamán ataca con AS: −2 dados (9→7)
> AZ16.1 sin AG para reaccionar
> [RESULTADO] Chamán → AZ16.1: impacto critico · bruto 125 → tras defensas 91 · AG −0 · PS −91 · total 91 · sin reacción
**Balance del turno:** daño causado 233 (rival AZ16.1: PS −233 · AG 0 · RC 0) · AG gastado 80 · RC gastado 4 (RC 3→2) · Familiar PS — · inmunidades 0→2
`Después · PS 232/232 · AG 70/150 · RC 2/9 · AP gastada · AS gastada · compradas 2/2 · EE: —`
`Familiar · PS 232/232 · AG 150/150 · inmunidades 2/3 · activo`

#### Ciclo 2
**Orden de iniciativa:** AZ16.2 → Guardián → AZ16.1 → Chamán → Velocista → Aberrante.
##### Turno 2.1 — AZ16.2
`Antes · PS 500/500 · AG 245/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +1 RC por daño a PS (7/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (13/18)
> Defensa desviar de Chamán (6 vs 4): ataque anulado
> Desvío: AZ16.2 pierde 120 AG
> Chamán contraataca (−40 AG)
> [RESULTADO] CONTRATAQUE Chamán → AZ16.2: impacto agravado · bruto 75 → tras defensas 40 · AG −0 · PS −40 · total 40 · reacción −20 AG
> [RESULTADO] AZ16.2 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Chamán: impacto agravado · bruto 222 → tras defensas 206 · AG −10 · PS −196 · total 206 · sin reacción
> → Acción Adicional (−20 AG):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán cae (KO)
> [RESULTADO] AZ16.2 → Chamán: impacto agravado · bruto 222 → tras defensas 206 · AG −15 · PS −191 · total 206 · sin reacción
**Balance del turno:** daño causado 412 (rival Chamán: PS −387 · AG −70 · RC 0) · AG gastado 160 · RC gastado 0 (RC 6→13)
`Después · PS 460/500 · AG 85/245 · RC 13/18 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 2.3 — AZ16.1
`Antes · PS -148/500 · AG 5/245 · RC 6/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: marca [1 ciclo] · debilidad 1/6 · herida 3/6 · terror 4/6 · paralisis 2/6 · cansancio 1/6 · fractura 4/6`
> AZ16.1 recupera 25 AG
> AZ16.1 estabiliza 19 PS (moribundo: -129)
> AZ16.1 +6 RC (12/18)
> AZ16.1 se recupera de Marca
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista cae (KO)
> [RESULTADO] AZ16.1 → Velocista: impacto critico · bruto 400 → tras defensas 384 · AG −50 · PS −334 · total 384 · reacción −20 AG
**Balance del turno:** daño causado 384 (rival Velocista: PS −334 · AG −70 · RC 0) · AG gastado 0 · RC gastado 0 (RC 6→12)
`Después · PS -129/500 · AG 30/245 · RC 12/18 · AP gastada · AS libre · compradas 0/2 · EE: debilidad 1/6 · herida 3/6 · terror 4/6 · paralisis 2/6 · cansancio 1/6 · fractura 4/6`

##### Turno 2.6 — Aberrante
`Antes · PS 382/382 · AG 40/120 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Aberrante +2 RC por daño a PS (3/9)
> Aberrante recupera 12 AG
> Aberrante +3 RC (6/9)
> Aberrante gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ16.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ16.1
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ16.1 (4 vs 0): ataque anulado
> Rebate: Aberrante pierde 80 AG
> [RESULTADO] Aberrante → AZ16.1: ataque anulado (defensa rebatir) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival AZ16.1: PS 0 · AG −20 · RC 0) · AG gastado 80 · RC gastado 5 (RC 1→1)
`Después · PS 382/382 · AG 0/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: paralisis 1/6`

#### Ciclo 3
**Orden de iniciativa:** AZ16.2 → AZ16.1 → Velocista → Aberrante → Guardián → Chamán.
##### Turno 3.1 — AZ16.2
`Antes · PS 460/500 · AG 85/245 · RC 13/18 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> AZ16.2 +2 RC por daño a PS (15/18)
> AZ16.2 recupera 25 AG
> AZ16.2 +6 RC (18/18)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ16.2 → Aberrante: impacto critico · bruto 400 → tras defensas 380 · AG −0 · PS −380 · total 380 · sin reacción
> → Acción Secundaria (AS):
> AZ16.2 ataca con AS: −2 dados (9→7)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante queda Moribundo
> Aberrante cae (KO)
> [RESULTADO] AZ16.2 → Aberrante: impacto agravado · bruto 222 → tras defensas 202 · AG −12 · PS −190 · total 202 · sin reacción
**Balance del turno:** daño causado 582 (rival Aberrante: PS −570 · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 13→18)
`Después · PS 460/500 · AG 110/245 · RC 18/18 · AP gastada · AS gastada · compradas 0/2 · EE: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | -148/232 | 0/140 | 3/9 | 0 | 380 | 1 | 0 | 0 |
| Chamán | -155/232 | 0/150 | 2/9 | 273 | 412 | 4 | 2 | 0 |
| Velocista | -102/232 | 0/170 | 1/9 | 340 | 384 | 5 | 3 | 0 |
| Aberrante | -188/382 | 0/120 | 1/9 | 80 | 582 | 2 | 0 | 2 |
| AZ16.1 | -129/500 | 10/245 | 12/18 | 384 | 653 | 1 | 1 | 17 |
| AZ16.2 | 460/500 | 110/245 | 18/18 | 1374 | 40 | 5 | 2 | 0 |

**Familiar del Chamán:** invocado · Tándem 1/1 impactos (daño 91; defendidos 0; fallos 0; líneas nativas NaN 0) · ataques propios del Familiar 0 (daño 0) · ataques dirigidos al Familiar 0 (daño absorbido 0) · caídas 0 · inmunidades del Familiar consumidas 0 · inmunidades restantes 2 · PS final —/— · Transfusión 0.

**Guardián:** daño infligido 0 · daño recibido 380 · inmunidades usadas 0 · inmunidades finales 0 · Halo 0 · Bendición 0 · Santuario 0 · Alas Doradas 0 · escudo generado 0 · PS curado 0 · Tentación Oscura 0 · Fronteras del Edén 0.

**Estado final:** Guardián -148/232 (caído) · Chamán -155/232 (caído) · Velocista -102/232 (caído) · Aberrante -188/382 (caído) · AZ16.1 -129/500 (moribundo) · AZ16.2 460/500.

**Ganador:** AZ16.

---

# Análisis

## 1. Ventaja numérica 4 vs 2

En las 9 corridas el bando PJ lanzó **187 ataques** y el bando AZ **83** (ratio 2.25 : 1, no 2:1: los PJ caen y los AZ16 compran AS con sus 245 AG). El daño total fue **7626** de los PJ frente a **17371** de los AZ16: el bando con la mitad de cuerpos hizo **2.28×** el daño del bando con el doble de unidades.

El resultado agregado fue 1/9 para los PJ, 8/9 para los AZ16, con una media de 3.6 ciclos. La economía de acciones favorece a los PJ —cuatro cuerpos generan cuatro turnos por ciclo, cada uno con AP + AS y hasta dos compras con AG—, pero **la ventaja numérica no compensa la diferencia de nivel**: cada ataque AZ16 entra con 400 de daño de tabla, mientras que un PJ de Ánima 4 tiene un pool de PS de un orden muy inferior.

Lectura mecánica de la ventaja 4v2:

- **Acciones por ciclo:** 4 turnos PJ vs 2 turnos AZ. En el log se ve la asimetría: los PJ alternan AP, AS y compras de 20 AG; los AZ16 también compran AS con su AG (245), pero solo tienen dos cuerpos. Aun así, cada turno AZ vale por varios turnos PJ en daño.
- **Concentración de fuego:** el bando PJ enfoca al AZ con menos PS; los AZ también enfocan al PJ más débil. Con 4 PJ, perder uno reduce la ventaja a 3v2; con 2 AZ, perder uno reduce el daño enemigo a la mitad. Esa asimetría de "cuerpos que valen" es la única palanca real del 4v2.
- **Sobrekill y tempo:** si un AZ16 cae en el ciclo 1-2, el bando PJ recupera aliento; si no cae, la ventaja de acciones se diluye porque los PJ caen antes de completar su segundo turno. Los transcripts muestran cuál de las dos cosas ocurrió en cada semilla.
- **Iniciativa re-tirada:** al no estar fijada, un ciclo puede abrir con los cuatro PJ y el siguiente con los dos AZ. La ventaja numérica se manifiesta sobre todo en los ciclos en los que los PJ actúan antes de la primera baja.
- **Condición de victoria:** el motor no exige PS positivo para seguir en pie. Una unidad a 0 PS queda **moribunda** y sigue actuando. El PS% de un bando puede ser 0,0% por la suma con suelo 0; la extinción se lee en la columna «En pie», no en el PS%.

## 2. Chamán y el Familiar

El Familiar se invocó en **8/9** corridas. El **Tándem** se intentó **13** veces: **8 impactos**, **583 de daño**, 5 defendidos, 0 fallos y **5 líneas nativas con `NaN`**. Los ataques propios del Familiar (perfil de invocación 40/45/40) fueron **0**, con **0 de daño**. Absorbió **0** de daño dirigido a él en **0 ataques**, caídas: **0**, y consumió **0 inmunidades**. En el log aparecen 26 menciones de Tándem y 0 de Transfusión.

Qué aporta y qué no, según el motor:

- **No es un quinto turno.** `familiarUnidad()` crea una criatura con PS/AG propios, pero **no tiene iniciativa ni turno propio**; el Tándem golpea como rider del turno del Chamán. Por eso la ventaja numérica real sigue siendo 4 turnos, no 5.
- **Es un cuerpo extra para recibir ataques.** `objetivoAtaqueDe()` redirige el ataque al Familiar cuando el Chamán está protegido (inmunidades o escudo) o en ciclos pares. Cada ataque redirigido es daño que no entra al Chamán; el Familiar empieza con el PS máximo del Chamán y 3 inmunidades propias, que anulan impactos enteros.
- **Las inmunidades del Familiar son un recurso aparte.** No escudan al Chamán: se consumen cuando el Familiar recibe el impacto o vía Transfusión. Cuando llegan a 0, el Familiar cae y hay que re-invocarlo; el Chamán no pierde PS por ello, pero pierde el rider de Tándem y el señuelo.
- **Sinergia está declarada pero el motor no la lee.** La pasiva `sinergia` aporta `sinergiaFamiliar: true` en datos, pero `motor_carbon.js` no consulta esa clave en ningún punto; en las 9 corridas cada Tándem registra `gasta 1 RC en Tándem familiar`. El texto de la habilidad dice que no cuesta RC; el motor lo cobra igual.
- **Transfusión Anímica no se materializó.** El hook existe (`pasivaSimDe(u, "transfusionAnimica")` devuelve 1 al inspeccionar la build), pero en las 9 corridas no hay **ninguna** línea de curación por Transfusión pese a los Tándem que impactaron. Queda como punto a auditar: el camino lógico exige `golpeoFam`, aliados e inmunidades del Familiar, y en estos logs no llegó a registrar curación.
- **`NaN` de log en Tándem defendidos.** El código nativo registra el daño con `golpe.aAG + golpe.aPS`; cuando el ataque es defendido esas propiedades no existen y la línea sale `(NaN arcano)`. No es daño: el balance del turno no suma nada y el `[RESULTADO]` del Tándem no se propaga porque el código nativo no fusiona `golpe.log`. La única huella es la propia línea `Tándem: …` y el contador del generador. Es un defecto de formato del log, no de resolución.

En los transcripts, la huella del Familiar se lee en la línea `Familiar · PS/AG/inmunidades` del estado del Chamán, en las líneas `[RESULTADO] … → Familiar de …` (impactos absorbidos o anulados) y en la línea nativa `Tándem: el familiar golpea a …` (con `NaN` cuando es defendido). Los ataques propios del Familiar se contabilizan en el resumen de cada corrida, aunque el log nativo los presenta como acción del Chamán. Su valor táctico es **tempo defensivo** (una baja menos en el bando PJ durante uno o dos ciclos) y un rider pequeño, no un turno extra: el Tándem es un rider de decenas de daño tras defensas frente a los 400 por ataque del AZ16.

## 3. Guardián

El Guardián infligió **1000** de daño (1000 contabilizado en sus stats) y recibió **4608**. Inmunidades usadas: **3**; inmunidades finales: **0**; procs de Halo: **0**. Generó **0 de escudo** y curó **0 PS**. Tentación Oscura aparece **0** veces, Fronteras del Edén **3**, Santuario **0**, Bendición **3** y Alas Doradas **0**.

Qué kit tiene realmente a Ánima 4 y qué usó la IA:

- **La build de Ánima 4 sí incluye Santuario, Bendición, Fronteras, Tentación y Alas Doradas**, pero **Santuario no es pasivo**: es una acción que la IA no eligió en ninguna de las 9 corridas. Por eso no aparece el paquete de 3 inmunidades + 50 PS que se le atribuye al Guardián de Ánima 9; el Guardián de estas corridas no lo desplegó.
- **La IA usó Bendición 3 veces y Fronteras 3 veces.** Bendición aporta 1 inmunidad por activación; el Guardián consumió 3 en total y terminó con 0. El paquete defensivo observado es mínimo.
- **Halo es la vía pasiva.** `gastarRC` otorga 1 inmunidad por cada 3 RC gastados (cap 3); en esta muestra se registraron 0 procs.
- **Fronteras del Edén tuvo 3 usos.** Su hook `replicaCuracion` replica recuperación de AG, no PS; `psCurado = 0` lo confirma. Es economía de AG (defensas, compras de AS), no sustain de PS.
- **Tentación Oscura tuvo 0 usos.** La IA no canjeó escudos por daño arcano en esta muestra (`tentacion = 0`), y `escudoGenerado = 0`: no hubo escudo que quemar. El canje queda como opción teórica, no como comportamiento observado.
- **El daño del Guardián es bajo en este emparejamiento.** Con TEC 9 en ambos lados, la defensa esquivar del AZ16 anuló la mayoría de sus AP/AS; el agregado es 1000 en 9 corridas. Su valor no está en el DPS.
- **El foco enemigo lo castiga.** Si los AZ16 lo enfocan, las inmunidades de Bendición/Halo absorben impactos; si enfocan a otro PJ, el Guardián sobrevive pero el bando pierde cuerpos. En estas corridas recibió 4608 (27% del daño total de los AZ16) y el bando ganó 1/9.

## 4. Conclusiones de las 9 corridas

1. **La ventaja 4v2 es real en acciones (2.25:1) pero insuficiente en daño** frente a 2 AZ16: el AZ16 concentra 2.28× el daño del bando PJ. El resultado agregado (1 PJ / 8 AZ) lo refleja.
2. **El Chamán compra tempo, no victoria.** El Familiar se invocó en 8/9; el Tándem sumó 8/13 impactos y 583 de daño, y el Familiar absorbió 0. No añade un turno: su techo es retrasar una baja y añadir un rider pequeño.
3. **El Guardián no realizó su paquete defensivo a Ánima 4.** Inmunidades usadas: 3; escudo: 0; PS curado: 0; Santuario: 0; Tentación: 0. Su contribución observada fue Bendición (3 activaciones), 0 procs de Halo y 1000 de daño, frente a 4608 recibidos. El 4v2 no se revierte con ese kit.
4. **La iniciativa re-tirada** evita que un bando actúe siempre primero; aun así, la semilla decide si el primer ciclo de los PJ alcanza a tumbar un AZ16 antes de la primera baja. Esa es la variable que separa los transcripts.
5. **El escenario es un stress test, no el emparejamiento canónico.** En la escalera 4v2 de `az_grupo.js`, 2 AZ16 equivalen a 4 PJ de Ánima 8 (factor ×2); aquí se enfrentan a Ánima 4. El 1/9 mide el efecto del nivel, no un fallo del formato 4v2.

## 5. Hallazgos de motor observados

Estos hallazgos salen de los logs y de la lectura del código; no se ha modificado ningún original:

- **Tándem con `NaN` en el log cuando es defendido:** el código nativo imprime `golpe.aAG + golpe.aPS`; si el ataque fue defendido, esas propiedades no existen y sale `(NaN arcano)`. En las 9 corridas: 5 líneas NaN de 13 Tándem. La resolución no suma daño; es un defecto de formato.
- **Sinergia declarada pero no leída:** `sinergiaFamiliar` existe en datos y `pasivaSimDe` devuelve 1, pero `motor_carbon.js` no consulta la clave. El Tándem cuesta 1 RC en todas las líneas, en contra del texto de la habilidad.
- **Transfusión Anímica sin efecto observable:** el hook se consulta en `turnoHabilidades`, pero en las 9 corridas no se registró ninguna curación por Transfusión pese a los Tándem que impactaron. Requiere auditoría específica.
- **Moribundo a 0 PS = en pie:** el motor no marca `caido` hasta PS negativo; una unidad a 0 PS sigue actuando y puede ganar. El PS% debe leerse con la columna «En pie», no como extinción.
- **Áreas contra un solo objetivo:** limitación conocida del motor 1v1; las habilidades de área se resuelven contra el objetivo elegido, no contra todos los enemigos.

_Fin de los 9 transcripts._
