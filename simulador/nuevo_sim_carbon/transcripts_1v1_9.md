# 9 transcripts 1v1 — Ánima 4 vs AZ8

Generado: 2026-11-19T17:03:48.948Z

Motor: `motor_carbon.js` sobre el stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`. Los originales no se modifican: la tabla AZ20 canónica y la instrumentación de `resolverAtaque` viven solo en el contexto `vm` del generador.

## Protocolo

| Parámetro | Valor |
| --- | --- |
| Combates | 9, uno por clase (Cazador, Destructor, Guardián, Cronomante, Futurista, Chamán, Segador, Aberrante, Velocista) |
| PJ | Ánima 4, arma canónica BAS 30 / AGR 45 / CRIT 60, armadura `blindaje_10`, sin escudo, atributos 3 |
| Rival | Fila AZ8 canónica 0.14: PS 340 · AG 181 · RS 230 · TEC/DES 6 · DAÑO 240 · RC 3/turno · sin blindaje · contundente |
| Semilla | Aleatoria por combate en la tirada original, fijada aquí para reproducir el documento (`--random` sortea otras) |
| Economía | 1 AP + 1 AS libres; compradas con AG: AP 60, AS 20, máximo 2/turno; defensa −20 AG; contraataque −40 AG |
| EE | Umbral 6 contadores; sin inmunidad por atributo; Marca en defensor activa |
| Iniciativa | Tirada por seises; se re-tira cada ciclo (Fix 15), como `duelo()` |
| Fixes de duelo | TEC del PJ = TEC del AZ (Fix 1); RS del PJ uniforme `round(pool/9)` (Fix 13) |
| Límite | 40 ciclos |

**Lectura del log:** `>` es el log nativo del motor; `[RESULTADO]` es la línea añadida por instrumentación (tier, bruto, tras defensas, reparto AG/PS, coste de reacción). Las habilidades de daño plano no pasan por la tirada: su daño se ve en el log nativo y en el balance del turno.

### Hashes de los originales cargados

| Archivo | SHA-256 (16 primeros) |
| --- | --- |
| core/rng.js | `8c95912d943cc191…` |
| core/dice.js | `f51c462731ccc5fc…` |
| transcripts/sink.js | `c30c37ee8f0becd7…` |
| datos.js | `c15a126d68530ac4…` |
| habilidades_9.js | `7dca6878c3000d6b…` |
| habilidades_9_carbon.js | `101fe96c614a1836…` |
| motor_carbon.js | `a03b42cef80aafbc…` |

## Resumen

| # | Clase | Semilla | Ganador | Ciclos | Daño PJ | Daño AZ8 | PS PJ | PS AZ8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Cazador | 494552807 | AZ8 | 2 | 0 | 479 | 0/232 | 340/340 |
| 2 | Destructor | 654070054 | AZ8 | 2 | 80 | 435 | 0/282 | 260/340 |
| 3 | Guardián | 307198831 | AZ8 | 2 | 5 | 559 | 0/232 | 335/340 |
| 4 | Cronomante | 441570133 | AZ8 | 1 | 0 | 452 | 0/132 | 340/340 |
| 5 | Futurista | 1310269790 | AZ8 | 2 | 10 | 353 | 0/182 | 330/340 |
| 6 | Chamán | 252873015 | Chamán | 2 | 521 | 341 | 0/232 | 0/340 |
| 7 | Segador | 547750414 | AZ8 | 2 | 69 | 476 | 0/182 | 271/340 |
| 8 | Aberrante | 1204745949 | AZ8 | 2 | 0 | 678 | 0/382 | 340/340 |
| 9 | Velocista | 1587569927 | AZ8 | 2 | 155 | 602 | 0/232 | 235/340 |

---

## 1. Cazador (Ánima 4) vs AZ8

**Semilla:** 494552807 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Cazador**

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG / RC | 16 / 2 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Fijar Objetivo, Visión Remota, Trampa Improvisada, Ataque Penetrante, Fuego de Apoyo |
| Firma | Marca |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió jugar la reacción: desvió el primer ataque de AZ8 y contraatacó (−60 AG entre reacción y contraataque); el contraataque fue esquivado y su turno nunca llegó.

Falló la iniciativa (VOL 3 vs 6) y el aguante: 90 RS + 10 blindaje no frenaron dos críticos de 220, y sin AG el segundo impacto lo mató en 1 ciclo.

### Transcript turno por turno

**Iniciativa ciclo 1:** AZ8 (VOL 6) → Cazador (VOL 3).
#### Ciclo 1
##### Turno 1.1 — AZ8
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Defensa desviar de Cazador (3 vs 1): ataque anulado
> Desvío: AZ8 pierde 60 AG
> Cazador contraataca (−40 AG)
> Defensa esquivar de AZ8 (5 vs 4): ataque anulado
> [RESULTADO] CONTRATAQUE Cazador → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8 → Cazador: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Cazador queda Expuesto
> Cazador recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Cazador: impacto agravado · bruto 133 → tras defensas 113 · AG −80 · PS −33 · total 113 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Cazador sin AG para reaccionar
> Cazador queda Expuesto
> Cazador queda Moribundo
> Cazador recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Cazador: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
**Balance del turno:** daño causado 333 (rival PS −232 (+5 sobrecarga) · AG −144 · RC 0) · AG gastado 100 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 340/340 · AG 81/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — Cazador
`Antes · PS 0/232 · AG 16/160 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Cazador recupera 16 AG
> Cazador estabiliza 10 PS (moribundo: 0)
> Cazador +2 RC (5/9)
> Cazador gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador: perfil 30/45/60, Aturdimiento 0, marca 1
> Defensa esquivar de AZ8 (5 vs 5): ataque anulado
> [RESULTADO] Cazador → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8 (5 vs 3): ataque anulado
> [RESULTADO] Cazador → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −40 · RC 0) · AG gastado 20 · RC gastado 5 (RC 3→0) · EE aplicadas 0 · EE rival: Marca 1/6 (sin activar)
`Después · PS 0/232 · AG 12/160 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: ignoraEscudo`

**Iniciativa ciclo 2:** AZ8 → Cazador.
#### Ciclo 2
##### Turno 2.1 — AZ8
`Antes · PS 340/340 · AG 41/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca 1/6 (sin activar) · buffs: —`
> AZ8 +2 RC por daño a PS (5/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (8/9)
> Cazador sin AG para reaccionar
> Cazador queda Expuesto
> Cazador recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Cazador: impacto basico · bruto 53 → tras defensas 33 · AG −12 · PS −21 · total 33 · sin reacción
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Cazador sin AG para reaccionar
> Cazador queda Expuesto
> Cazador cae (KO)
> [RESULTADO] AZ8 → Cazador: impacto agravado · bruto 133 → tras defensas 113 · AG −16 · PS −97 · total 113 · sin reacción
**Balance del turno:** daño causado 146 (rival PS −0 (+118 sobrecarga) · AG −12 · RC 0) · AG gastado 0 · RC gastado 0 (RC 3→8) · EE aplicadas 0 · EE rival: —
`Después · PS 340/340 · AG 59/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · EE: Marca 1/6 (sin activar) · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador | 0/232 | 0/160 | 0/9 | 0 | 0 | 1/0 | 0 | 0 |
| AZ8 | 340/340 | 59/181 | 8/9 | 479 | 4 | 3/0 | 1 | 0 |

**Estado final:** Cazador: PS 0/232 · AG 0/160 · RC 0/9 (caído) · AZ8: PS 340/340 · AG 59/181 · RC 8/9.

---

## 2. Destructor (Ánima 4) vs AZ8

**Semilla:** 654070054 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Destructor**

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG / RC | 12 / 2 |
| RS total / reparto | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Fuerza Colosal, Golpe Devastador, Arremetida Imparable, Rabia Descontrolada, Calcificación, Pisotón Sísmico, Palmada Sónica |
| Firma | Herida |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió buffearse antes de golpear: Golpe Devastador (+50 y 1 Herida) y Rabia Descontrolada (+30) para un primer impacto de 75; la Palmada Sónica (3 RC) buscaba aturdir.

Falló la conversión: 5 RC y todo el turno produjeron 75 de daño, la Palmada fue desviada y el contraataque de AZ8 (103) precedió a la ráfaga de 416 que lo mató en el mismo ciclo.

### Transcript turno por turno

**Iniciativa ciclo 1:** Destructor (VOL 3) → AZ8 (VOL 6).
#### Ciclo 1
##### Turno 1.1 — Destructor
`Antes · PS 282/282 · AG 120/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Destructor recupera 12 AG
> Destructor +2 RC (5/9)
> Destructor gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor:
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → AZ8: impacto agravado · bruto 75 → tras defensas 75 · AG −0 · PS −75 · total 75 · reacción −20 AG
> Destructor gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de Destructor: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor ataca con AS: −2 dados (6→4)
> Defensa rebatir de AZ8 (2 vs 1): ataque anulado
> Rebate: Destructor pierde 40 AG
> [RESULTADO] Destructor → AZ8: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Destructor gasta 1 RC en Arremetida Imparable (0 RC)
> Arremetida Imparable de Destructor: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ8 resta 3 éxitos (1 restantes)
> [RESULTADO] Destructor → AZ8: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
**Balance del turno:** daño causado 80 (rival PS −80 · AG −60 · RC 0) · AG gastado 100 · RC gastado 5 (RC 3→0) · EE aplicadas 0 · EE rival: Vulnerabilidad (Herida) 5/6 (sin activar)
`Después · PS 282/282 · AG 20/120 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — AZ8
`Antes · PS 260/340 · AG 121/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) 5/6 (sin activar) · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Defensa desviar de Destructor (4 vs 3): ataque anulado
> Desvío: AZ8 pierde 80 AG
> [RESULTADO] AZ8 → Destructor: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Destructor: impacto agravado · bruto 133 → tras defensas 103 · AG −0 · PS −103 · total 103 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Destructor: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**Balance del turno:** daño causado 206 (rival PS −194 · AG −8 · RC 0) · AG gastado 100 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 260/340 · AG 39/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) 5/6 (sin activar) · buffs: —`

**Iniciativa ciclo 2:** AZ8 → Destructor.
#### Ciclo 2
##### Turno 2.1 — AZ8
`Antes · PS 260/340 · AG 39/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) 5/6 (sin activar) · buffs: —`
> AZ8 +2 RC por daño a PS (5/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (8/9)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor queda Moribundo
> Destructor recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Destructor: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Destructor: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Destructor sin AG para reaccionar
> Destructor queda Expuesto
> Destructor cae (KO)
> [RESULTADO] AZ8 → Destructor: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
**Balance del turno:** daño causado 229 (rival PS −88 (+105 sobrecarga) · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 3→8) · EE aplicadas 0 · EE rival: —
`Después · PS 260/340 · AG 37/181 · RC 8/9 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) 5/6 (sin activar) · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Destructor | 0/282 | 0/120 | 0/9 | 80 | 2 | 1/0 | 0 | 0 |
| AZ8 | 260/340 | 37/181 | 8/9 | 435 | 5 | 1/0 | 0 | 0 |

**Estado final:** Destructor: PS 0/282 · AG 0/120 · RC 0/9 (caído) · AZ8: PS 260/340 · AG 37/181 · RC 8/9.

---

## 3. Guardián (Ánima 4) vs AZ8

**Semilla:** 307198831 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC | 14 / 1 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Bendición, Alas Doradas, Golpe del Juicio, Esquirla Luminosa, Aleteo Majestuoso, Fronteras del Edén, Omnipresencia, Justicia Desde el Cielo, Via Crucis, Tentación Oscura, El Sandwich de la Doble Muerte de Historias Corrientes |
| Firma | Debilidad |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió entrar sin buffs ni acciones compradas: 232 PS, 140 AG y 90 RS como única defensa, reservando el kit (Bendición, Alas Doradas, Tentación Oscura) para su turno.

Falló antes de empezar: perdió iniciativa y dos críticos de 220 de AZ8 lo mataron en el ciclo 1; el kit completo quedó sin usar y el combate no tuvo una sola acción suya.

### Transcript turno por turno

**Iniciativa ciclo 1:** AZ8 (VOL 6) → Guardián (VOL 3).
#### Ciclo 1
##### Turno 1.1 — AZ8
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Guardián queda Expuesto
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Guardián: impacto critico · bruto 240 → tras defensas 220 · AG −120 · PS −100 · total 220 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Guardián: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián queda Moribundo
> Guardián recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Guardián: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**Balance del turno:** daño causado 446 (rival PS −232 (+66 sobrecarga) · AG −126 · RC 0) · AG gastado 20 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — Guardián
`Antes · PS 0/232 · AG 14/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Guardián recupera 14 AG
> Guardián estabiliza 10 PS (moribundo: -56)
> Guardián +1 RC (4/9)
> Guardián gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián:
> AZ8 resta 3 éxitos (1 restantes)
> [RESULTADO] Guardián → AZ8: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8 (4 vs 2): ataque anulado
> [RESULTADO] Guardián → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 5 (rival PS −5 · AG −40 · RC 0) · AG gastado 20 · RC gastado 1 (RC 3→3) · EE aplicadas 0 · EE rival: Debilidad 1/6 (sin activar)
`Después · PS 0/232 · AG 8/140 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: inmunidades 1`

**Iniciativa ciclo 2:** AZ8 → Guardián.
#### Ciclo 2
##### Turno 2.1 — AZ8
`Antes · PS 335/340 · AG 121/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 1/6 (sin activar) · buffs: —`
> AZ8 +3 RC por daño a PS (6/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (9/9)
> Guardián sin AG para reaccionar
> Guardián: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8 → Guardián: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (113 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Guardián sin AG para reaccionar
> Guardián queda Expuesto
> Guardián cae (KO)
> [RESULTADO] AZ8 → Guardián: impacto agravado · bruto 133 → tras defensas 113 · AG −8 · PS −105 · total 113 · sin reacción
**Balance del turno:** daño causado 113 (rival PS −-56 (+161 sobrecarga) · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 3→9) · EE aplicadas 0 · EE rival: —
`Después · PS 335/340 · AG 139/181 · RC 9/9 · AP gastada · AS gastada · compradas 0/2 · EE: Debilidad 1/6 (sin activar) · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | 0/232 | 0/140 | 3/9 | 5 | 1 | 0/0 | 0 | 0 |
| AZ8 | 335/340 | 139/181 | 9/9 | 559 | 5 | 1/0 | 1 | 0 |

**Estado final:** Guardián: PS 0/232 · AG 0/140 · RC 3/9 (caído) · AZ8: PS 335/340 · AG 139/181 · RC 9/9.

---

## 4. Cronomante (Ánima 4) vs AZ8

**Semilla:** 441570133 · **Duración:** 1 ciclo · **Resultado:** victoria de AZ8

### Fichas

**Cronomante**

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG / RC | 16 / 4 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Bucle de Época, Oxidación, Aceleración, En Punto, Crescendo, Ajuste de Agujas, Prórroga, Reverberación, Reloj de Bolsillo, Anacronismo, Pausa |
| Firma | Parálisis |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió confiar en la economía de RC (12 RC, 4/turno) y no comprar acciones: 132 PS y 30 RS para aguantar la primera ronda.

Falló la línea temporal: AZ8 ganó iniciativa y dos críticos de 226 lo mataron en 1 ciclo; Pausa, Prórroga, Bucle de Época y Anacronismo nunca llegaron a activarse.

### Transcript turno por turno

**Iniciativa ciclo 1:** AZ8 (VOL 6) → Cronomante (VOL 3).
#### Ciclo 1
##### Turno 1.1 — AZ8
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Cronomante queda Expuesto
> Cronomante recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Cronomante: impacto critico · bruto 240 → tras defensas 226 · AG −140 · PS −86 · total 226 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Cronomante sin AG para reaccionar
> Cronomante queda Expuesto
> Cronomante queda Moribundo
> Cronomante cae (KO)
> [RESULTADO] AZ8 → Cronomante: impacto critico · bruto 240 → tras defensas 226 · AG −16 · PS −210 · total 226 · sin reacción
**Balance del turno:** daño causado 452 (rival PS −132 (+164 sobrecarga) · AG −160 · RC 0) · AG gastado 0 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 340/340 · AG 181/181 · RC 3/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cronomante | 0/132 | 0/160 | 4/12 | 0 | 0 | 0/0 | 0 | 0 |
| AZ8 | 340/340 | 181/181 | 3/9 | 452 | 2 | 0/0 | 2 | 0 |

**Estado final:** Cronomante: PS 0/132 · AG 0/160 · RC 4/12 (caído) · AZ8: PS 340/340 · AG 181/181 · RC 3/9.

---

## 5. Futurista (Ánima 4) vs AZ8

**Semilla:** 1310269790 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Futurista**

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG / RC | 14 / 3 |
| RS total / reparto | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Piezas de Armadura, Prototipos de Robótica, Ingeniería Improvisada, Polímeros Aeroespaciales, Termodinámica Aplicada, Telemetría Avanzada, Armamento Pesado, Infraestructura de Red, Implantes Biotecnológicos, Armadura Técnica, Defensas Adaptativas |
| Firma | Fractura |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió asegurar la defensa antes de atacar: Defensas Adaptativas (2 inmunidades), Armadura Técnica (escudo 60) y Termodinámica (+30), comprando AP y AS (80 AG).

Falló la conversión: escudo e inmunidades anularon la primera ronda, pero al ciclo 2 estaba sin AG ni escudo; dos impactos (230 + 123) lo mataron con solo 10 de daño hecho.

### Transcript turno por turno

**Iniciativa ciclo 1:** Futurista (VOL 3) → AZ8 (VOL 6).
#### Ciclo 1
##### Turno 1.1 — Futurista
`Antes · PS 182/182 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Futurista: Defensas Adaptativas +1 inmunidad
> Futurista recupera 14 AG
> Futurista +3 RC (6/9)
> Futurista gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: Futurista +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> Futurista gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> Futurista gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: Futurista elimina todos sus EE salvo Fractura
> Futurista sufre Fractura (1 ciclo)
> Armadura Técnica: Futurista gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción principal comprada (−60 AG):
> Ataque AP de Futurista:
> AZ8 resta 1 éxito (1 restantes)
> Imbuido: +30 fuego al impactar
> [RESULTADO] Futurista → AZ8: impacto basico · bruto 30 → tras defensas 10 · AG −0 · PS −10 · total 10 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Futurista:
> Futurista ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ8 (2 vs 0): ataque anulado
> [RESULTADO] Futurista → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 10 (rival PS −10 · AG −40 · RC 0) · AG gastado 80 · RC gastado 5 (RC 3→1) · EE aplicadas 1 · EE rival: Fractura 1/6 (sin activar)
`Después · PS 182/182 · AG 60/140 · RC 1/9 · AP gastada · AS gastada · compradas 2/2 · EE: Fractura [1 ciclo] · buffs: escudo 60, inmunidades 2`

##### Turno 1.2 — AZ8
`Antes · PS 330/340 · AG 141/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Fractura 1/6 (sin activar) · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Futurista resta 1 éxito (2 restantes)
> Futurista: escudo absorbe 60 (0 restante)
> Futurista: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8 → Futurista: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (63 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Futurista resta 2 éxitos (1 restantes)
> Futurista: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8 → Futurista: impacto basico · bruto 53 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (43 anulado) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> [RESULTADO] AZ8 → Futurista: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · reacción −20 AG
**Balance del turno:** daño causado 123 (rival PS −123 · AG −60 · RC 0) · AG gastado 20 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: Fractura [1 ciclo]
`Después · PS 330/340 · AG 139/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: Fractura 1/6 (sin activar) · buffs: —`

**Iniciativa ciclo 2:** AZ8 → Futurista.
#### Ciclo 2
##### Turno 2.1 — AZ8
`Antes · PS 330/340 · AG 139/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Fractura 1/6 (sin activar) · buffs: —`
> AZ8 +1 RC por daño a PS (4/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (7/9)
> Futurista sin AG para reaccionar
> Futurista queda Moribundo
> Futurista cae (KO)
> [RESULTADO] AZ8 → Futurista: impacto critico · bruto 240 → tras defensas 230 · AG −0 · PS −230 · total 230 · sin reacción
**Balance del turno:** daño causado 230 (rival PS −59 (+171 sobrecarga) · AG 0 · RC 0) · AG gastado 0 · RC gastado 0 (RC 3→7) · EE aplicadas 0 · EE rival: Fractura [1 ciclo]
`Después · PS 330/340 · AG 157/181 · RC 7/9 · AP gastada · AS libre · compradas 0/2 · EE: Fractura 1/6 (sin activar) · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Futurista | 0/182 | 0/140 | 1/9 | 10 | 1 | 0/0 | 0 | 1 |
| AZ8 | 330/340 | 157/181 | 7/9 | 353 | 4 | 1/0 | 1 | 0 |

**Estado final:** Futurista: PS 0/182 · AG 0/140 · RC 1/9 (caído) · AZ8: PS 330/340 · AG 157/181 · RC 7/9.

---

## 6. Chamán (Ánima 4) vs AZ8

**Semilla:** 252873015 · **Duración:** 2 ciclos · **Resultado:** victoria de Chamán

### Fichas

**Chamán**

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC | 15 / 3 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Familiar Espiritual, Mutilación del Alma, Apoptosis, Aullido, Aullido Profano, Caverna, Camada |
| Firma | Invocación |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió jugar reactivo y con el Familiar: desvió los tres ataques del ciclo 1 (≈200 AG del rival) y contraatacó dos veces (160), luego invocó el Familiar y encadenó Aullido Profano ×3 y Tándem.

Funcionó: el Familiar absorbió la ráfaga del ciclo 2 (inmunidad + desvío) y el Chamán terminó intacto (232 PS); el único fallo fue no cerrar en 2.1 (AZ8 quedó en 12 PS), aunque lo remató en 2.2 con 229 de daño.

### Transcript turno por turno

**Iniciativa ciclo 1:** AZ8 (VOL 6) → Chamán (VOL 3).
#### Ciclo 1
##### Turno 1.1 — AZ8
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Defensa desviar de Chamán (4 vs 0): ataque anulado
> Desvío: AZ8 pierde 80 AG
> Chamán contraataca (−40 AG)
> [RESULTADO] CONTRATAQUE Chamán → AZ8: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> [RESULTADO] AZ8 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Defensa desviar de Chamán (5 vs 2): ataque anulado
> Desvío: AZ8 pierde 100 AG
> Chamán contraataca (−40 AG)
> AZ8 sin AG para reaccionar
> [RESULTADO] CONTRATAQUE Chamán → AZ8: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> [RESULTADO] AZ8 → Chamán: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −120 · RC 0) · AG gastado 200 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 120/340 · AG 0/181 · RC 3/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 1.2 — Chamán
`Antes · PS 232/232 · AG 30/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Chamán +2 RC por daño a PS (5/9)
> Chamán recupera 15 AG
> Chamán +3 RC (8/9)
> Chamán gasta 1 RC en Familiar Espiritual (7 RC)
> Familiar Espiritual: Chamán invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán gasta 3 RC en Aullido Profano (4 RC)
> Aullido Profano de Chamán: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán ataca con AS: −2 dados (6→4)
> AZ8 sin AG para reaccionar
> [RESULTADO] Chamán → AZ8: impacto agravado · bruto 65 → tras defensas 39 · AG −0 · PS −39 · total 39 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ8 (0 arcano) · EV 20.0 vs arma 16.6 (familiar)
> → Acción secundaria comprada (−20 AG):
> Chamán gasta 3 RC en Aullido Profano (1 RC)
> Aullido Profano de Chamán: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán ataca con AS: −2 dados (6→4)
> AZ8 sin AG para reaccionar
> AZ8 sufre Fractura (1 ciclo)
> [RESULTADO] Chamán → AZ8: impacto basico · bruto 50 → tras defensas 24 · AG −0 · PS −24 · total 24 · sin reacción
**Balance del turno:** daño causado 63 (rival PS −63 · AG 0 · RC 0) · AG gastado 20 · RC gastado 7 (RC 3→1) · EE aplicadas 0 · EE rival: Fractura [1 ciclo]
`Después · PS 232/232 · AG 25/150 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

**Iniciativa ciclo 2:** AZ8 → Chamán.
#### Ciclo 2
##### Turno 2.1 — AZ8
`Antes · PS 57/340 · AG 0/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Fractura [1 ciclo] · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (6/9)
> AZ8 se recupera de Fractura
> Chamán queda Expuesto
> Chamán recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Chamán: impacto critico · bruto 240 → tras defensas 224 · AG −5 · PS −219 · total 224 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Chamán sin AG para reaccionar
> Chamán queda Expuesto
> Chamán queda Moribundo
> Chamán recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Chamán: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
**Balance del turno:** daño causado 341 (rival PS −232 (+89 sobrecarga) · AG −10 · RC 0) · AG gastado 0 · RC gastado 0 (RC 3→6) · EE aplicadas 0 · EE rival: —
`Después · PS 57/340 · AG 18/181 · RC 6/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`

##### Turno 2.2 — Chamán
`Antes · PS 0/232 · AG 15/150 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Chamán +2 RC por daño a PS (3/9)
> Chamán recupera 15 AG
> Chamán estabiliza 10 PS (moribundo: -79)
> Chamán +3 RC (6/9)
> Chamán gasta 3 RC en Aullido Profano (3 RC)
> Aullido Profano de Chamán: perfil 50/15/20, Aturdimiento 0, fractura 3
> AZ8 sin AG para reaccionar
> [RESULTADO] Chamán → AZ8: impacto agravado · bruto 65 → tras defensas 39 · AG −0 · PS −39 · total 39 · sin reacción
> Chamán gasta 3 RC en Aullido Profano (0 RC)
> Aullido Profano de Chamán: perfil 50/15/20, Aturdimiento 0, fractura 3
> Chamán ataca con AS: −2 dados (6→4)
> AZ8 sin AG para reaccionar
> AZ8 queda Moribundo
> AZ8 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> AZ8 sufre Fractura (1 ciclo)
> [RESULTADO] Chamán → AZ8: impacto agravado · bruto 65 → tras defensas 39 · AG −0 · PS −39 · total 39 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ8 (85 arcano) · EV 20.0 vs arma 16.6 (familiar)
> Chamán cura 40 PS (Transfusión Anímica) (-39/232)
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Chamán:
> Chamán ataca con AS: −2 dados (6→4)
> AZ8 sin AG para reaccionar
> AZ8 cae (KO)
> [RESULTADO] Chamán → AZ8: impacto agravado · bruto 75 → tras defensas 75 · AG −0 · PS −75 · total 75 · sin reacción
**Balance del turno:** daño causado 238 (rival PS −57 (+181 sobrecarga) · AG −18 · RC 0) · AG gastado 20 · RC gastado 6 (RC 1→0) · EE aplicadas 0 · EE rival: Fractura [1 ciclo]
`Después · PS 0/232 · AG 10/150 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chamán | 0/232 | 10/150 | 0/9 | 521 | 7 | 2/0 | 2 | 0 |
| AZ8 | 0/340 | 0/181 | 6/9 | 341 | 2 | 0/0 | 1 | 0 |

**Estado final:** Chamán: PS 0/232 · AG 10/150 · RC 0/9 (moribundo) · AZ8: PS 0/340 · AG 0/181 · RC 6/9 (caído).

---

## 7. Segador (Ánima 4) vs AZ8

**Semilla:** 547750414 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Segador**

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG / RC | 14 / 5 |
| RS total / reparto | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Sembrado, Forma Etérea, Filo Mortuorio, Empacadora ⓡ, Vendaval, Granjero de Aura, Cosecha en Movimiento, Renovación Anímica, Aqueronte, Nigromancia |
| Firma | Terror |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió invertir en el arma: Filo Mortuorio (+40) y Sembrado (3 almas, +40) antes de atacar, con una AS comprada (20 AG) para buscar el golpe grande.

Falló la conversión: sus dos ataques fueron esquivados y su único daño fue un contraataque de 50; con 182 PS y 30 RS no pudo absorber la ráfaga de 476 (238 + 238) ni aun sobreviviendo una vez por Necrópolis.

### Transcript turno por turno

**Iniciativa ciclo 1:** AZ8 (VOL 6) → Segador (VOL 3).
#### Ciclo 1
##### Turno 1.1 — AZ8
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Defensa desviar de Segador (4 vs 3): ataque anulado
> Desvío: AZ8 pierde 80 AG
> Segador contraataca (−40 AG)
> AZ8 resta 1 éxito (3 restantes)
> [RESULTADO] CONTRATAQUE Segador → AZ8: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8 → Segador: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Segador queda Expuesto
> Segador recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Segador: impacto agravado · bruto 133 → tras defensas 119 · AG −60 · PS −59 · total 119 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Segador: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
**Balance del turno:** daño causado 238 (rival PS −164 · AG −126 · RC 0) · AG gastado 120 · RC gastado 0 (RC 0→3) · EE aplicadas 1 · EE rival: —
`Después · PS 290/340 · AG 61/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 2/6 (sin activar) · buffs: —`

##### Turno 1.2 — Segador
`Antes · PS 18/182 · AG 14/140 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Segador +1 RC por daño a PS (5/12)
> Segador recupera 14 AG
> Segador +5 RC (10/12)
> Segador gasta 1 RC en Filo Mortuorio (9 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador gasta 3 RC en Granjero de Aura (6 RC)
> Granjero de Aura: aplica 3 Terror a AZ8
> Utilidad Carbono: Granjero de Aura
> Ataque AP de Segador:
> Defensa esquivar de AZ8 (3 vs 2): ataque anulado
> [RESULTADO] Segador → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador:
> Segador ataca con AS: −2 dados (6→4)
> AZ8 resta 3 éxitos (1 restantes)
> Imbuido: +40 quimico al impactar
> Segador cura 30 PS (Hambre Espectral) (48/182)
> AZ8 sufre Terror (1 ciclo)
> [RESULTADO] Segador → AZ8: impacto basico · bruto 30 → tras defensas 19 · AG −0 · PS −19 · total 19 · reacción −20 AG
**Balance del turno:** daño causado 19 (rival PS −19 · AG −40 · RC 0) · AG gastado 20 · RC gastado 4 (RC 4→6) · EE aplicadas 0 · EE rival: Terror [1 ciclo]
`Después · PS 48/182 · AG 8/140 · RC 6/12 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

**Iniciativa ciclo 2:** AZ8 → Segador.
#### Ciclo 2
##### Turno 2.1 — AZ8
`Antes · PS 271/340 · AG 21/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · buffs: —`
> AZ8 +2 RC por daño a PS (5/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (8/9)
> AZ8 se recupera de Terror
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador queda Moribundo
> Segador recupera 14 AG (Almud) (14/140)
> Almud: Segador +1 Alma Brotada (1/3)
> Segador sobrevive por Necrópolis (1 PS)
> Segador recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Segador: impacto agravado · bruto 133 → tras defensas 119 · AG −8 · PS −111 · total 119 · sin reacción
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Segador queda Expuesto
> Segador queda Moribundo
> Segador cae (KO)
> [RESULTADO] AZ8 → Segador: impacto agravado · bruto 133 → tras defensas 119 · AG −8 · PS −111 · total 119 · reacción −20 AG
**Balance del turno:** daño causado 238 (rival PS −48 (+110 sobrecarga) · AG −8 · RC 0) · AG gastado 0 · RC gastado 0 (RC 3→8) · EE aplicadas 0 · EE rival: —
`Después · PS 271/340 · AG 39/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Segador | 0/182 | 0/140 | 6/12 | 69 | 2 | 1/0 | 0 | 0 |
| AZ8 | 271/340 | 39/181 | 8/9 | 476 | 4 | 1/0 | 0 | 1 |

**Estado final:** Segador: PS 0/182 · AG 0/140 · RC 6/12 (caído) · AZ8: PS 271/340 · AG 39/181 · RC 8/9.

---

## 8. Aberrante (Ánima 4) vs AZ8

**Semilla:** 1204745949 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Aberrante**

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG / RC | 12 / 3 |
| RS total / reparto | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Pozo Aberrante, Depredación, Garras Terribles, Garras Extensibles, Pozo Protector, Pozo Afligidor, Erupción Aberrante (II-7 s/nombre en doc), Gran Vórtice, Cuerpo Fluido |
| Firma | Fractura |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió gastar 5 RC y 60 AG en utilidades (Garras Terribles, Depredación, Erupción Aberrante) para cargar Fractura antes de comprometerse.

Falló el eje ofensivo: 0 golpes y 0 contadores de Fractura; con 382 PS aguantó dos ciclos, pero AZ8 le metió 779 en 5 impactos (2 críticos) y lo mató sin que el kit llegara a activarse.

### Transcript turno por turno

**Iniciativa ciclo 1:** AZ8 (VOL 6) → Aberrante (VOL 3).
#### Ciclo 1
##### Turno 1.1 — AZ8
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Aberrante resta 1 éxito (3 restantes)
> Aberrante queda Expuesto
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Aberrante: impacto agravado · bruto 133 → tras defensas 113 · AG −100 · PS −13 · total 113 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Aberrante: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Aberrante: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**Balance del turno:** daño causado 339 (rival PS −215 · AG −108 · RC 0) · AG gastado 20 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 1.2 — Aberrante
`Antes · PS 167/382 · AG 12/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Aberrante recupera 12 AG
> Aberrante +3 RC (6/9)
> Aberrante gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ8
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (4 RC)
> Utilidad Carbono: Depredación
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ8 (3 vs 1): ataque anulado
> Rebate: Aberrante pierde 60 AG
> [RESULTADO] Aberrante → AZ8: ataque anulado (defensa rebatir) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 60 · RC gastado 5 (RC 3→1) · EE aplicadas 0 · EE rival: Terror 3/6 (sin activar)
`Después · PS 167/382 · AG 0/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: imbuir`

**Iniciativa ciclo 2:** Aberrante → AZ8.
#### Ciclo 2
##### Turno 2.1 — Aberrante
`Antes · PS 167/382 · AG 0/120 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: imbuir`
> Aberrante recupera 12 AG
> Aberrante +3 RC (4/9)
> Aberrante gasta 1 RC en Garras Terribles (3 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ8 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ8
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (2 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ8 (1 vs 0): ataque anulado
> [RESULTADO] Aberrante → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 0 · RC gastado 2 (RC 1→2) · EE aplicadas 0 · EE rival: Terror [1 ciclo]
`Después · PS 167/382 · AG 12/120 · RC 2/9 · AP gastada · AS gastada · compradas 0/2 · EE: — · buffs: imbuir`

##### Turno 2.2 — AZ8
`Antes · PS 340/340 · AG 121/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · buffs: —`
> AZ8 +3 RC por daño a PS (6/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (9/9)
> AZ8 se recupera de Terror
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Aberrante: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante queda Moribundo
> Aberrante recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Aberrante: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante cae (KO)
> [RESULTADO] AZ8 → Aberrante: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**Balance del turno:** daño causado 339 (rival PS −167 (+136 sobrecarga) · AG −12 · RC 0) · AG gastado 20 · RC gastado 0 (RC 3→9) · EE aplicadas 0 · EE rival: —
`Después · PS 340/340 · AG 119/181 · RC 9/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aberrante | 0/382 | 0/120 | 2/9 | 0 | 0 | 0/0 | 0 | 0 |
| AZ8 | 340/340 | 119/181 | 9/9 | 678 | 6 | 2/0 | 0 | 0 |

**Estado final:** Aberrante: PS 0/382 · AG 0/120 · RC 2/9 (caído) · AZ8: PS 340/340 · AG 119/181 · RC 9/9.

---

## 9. Velocista (Ánima 4) vs AZ8

**Semilla:** 1587569927 · **Duración:** 2 ciclos · **Resultado:** victoria de AZ8

### Fichas

**Velocista**

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 (canónica 30/45/60) |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC | 17 / 2 |
| RS total / reparto | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje | 10 en los tres físicos |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |
| Habilidades Ánima 4 | Combinación Lumínica, Gancho, Flujo, Patada Quebradora, Esquive Perfecto, Aceleración, Tag, Cierre |
| Firma | Combos |

**AZ8**

| Campo | Valor |
| --- | --- |
| PS / AG / RS / RC | 340 / 181 / 230 / 9 |
| TEC / VOL (todos los atributos) | 6 |
| DAÑO de tabla / perfil 2:3:4 | 240 / 53 · 80 · 107 |
| Ataques por ciclo | AP + AS libre + 1 AS comprada (−20 AG) |

### Análisis

Decidió apostar por la economía de acciones: ganó iniciativa los dos ciclos y compró 1 AP + 3 AS (120 AG), encadenando Cierre ×2 y Patada Quebradora hasta 4 impactos y 260 de daño total (210 en sus turnos).

Falló el intercambio: solo anuló 1 ataque y sus 232 PS no absorbieron 458 de AZ8; dejó al rival en 80 PS, pero murió en el ciclo 2 con la Herida aún en 1/6.

### Transcript turno por turno

**Iniciativa ciclo 1:** Velocista (VOL 3) → AZ8 (VOL 6).
#### Ciclo 1
##### Turno 1.1 — Velocista
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Velocista recupera 17 AG
> Velocista +2 RC (5/9)
> Velocista gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> Choque de FUE: Velocista es derribado
> Defensa esquivar de AZ8 (3 vs 3): ataque anulado
> [RESULTADO] Velocista → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8 (3 vs 1): ataque anulado
> [RESULTADO] Velocista → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ8 resta 4 éxitos (1 restantes)
> [RESULTADO] Velocista → AZ8: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (6→4)
> Choque de FUE: Velocista es derribado
> Defensa esquivar de AZ8 (2 vs 2): ataque anulado
> [RESULTADO] Velocista → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8 (4 vs 2): ataque anulado
> [RESULTADO] Velocista → AZ8: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 5 (rival PS −5 · AG −100 · RC 0) · AG gastado 100 · RC gastado 4 (RC 3→1) · EE aplicadas 0 · EE rival: Vulnerabilidad (Herida) 1/6 (sin activar)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · EE: — · buffs: —`

##### Turno 1.2 — AZ8
`Antes · PS 335/340 · AG 81/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) 1/6 (sin activar) · buffs: —`
> AZ8 recupera 18 AG
> AZ8 +3 RC (3/9)
> Velocista queda Expuesto
> Velocista recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Velocista: impacto critico · bruto 240 → tras defensas 224 · AG −50 · PS −174 · total 224 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8 ataca con AS: −2 dados (6→4)
> Velocista sin AG para reaccionar
> Velocista queda Expuesto
> Velocista recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Velocista: impacto basico · bruto 53 → tras defensas 37 · AG −17 · PS −20 · total 37 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8 ataca con AS: −2 dados (6→4)
> Velocista sin AG para reaccionar
> Velocista queda Expuesto
> Velocista queda Moribundo
> Velocista recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8 → Velocista: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
**Balance del turno:** daño causado 378 (rival PS −232 (+62 sobrecarga) · AG −53 · RC 0) · AG gastado 20 · RC gastado 0 (RC 0→3) · EE aplicadas 0 · EE rival: —
`Después · PS 335/340 · AG 79/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) 1/6 (sin activar) · buffs: —`

**Iniciativa ciclo 2:** Velocista → AZ8.
#### Ciclo 2
##### Turno 2.1 — Velocista
`Antes · PS 0/232 · AG 17/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: — · buffs: —`
> Velocista +1 RC por daño a PS (2/9)
> Velocista se levanta
> Velocista recupera 17 AG
> Velocista estabiliza 10 PS (moribundo: -52)
> Velocista +2 RC (4/9)
> Velocista gasta 3 RC en Cierre (1 RC)
> Cierre de Velocista: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8 resta 1 éxito (2 restantes)
> [RESULTADO] Velocista → AZ8: impacto agravado · bruto 75 → tras defensas 50 · AG −50 · PS −0 · total 50 · reacción −20 AG
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (6→4)
> AZ8 sin AG para reaccionar
> [RESULTADO] Velocista → AZ8: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista:
> Velocista ataca con AS: −2 dados (6→4)
> AZ8 sin AG para reaccionar
> [RESULTADO] Velocista → AZ8: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
**Balance del turno:** daño causado 150 (rival PS −100 · AG −70 · RC 0) · AG gastado 20 · RC gastado 3 (RC 1→1) · EE aplicadas 0 · EE rival: Vulnerabilidad (Herida) 3/6 (sin activar) · Marca 4/6 (sin activar)
`Después · PS 0/232 · AG 14/170 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · EE: — · buffs: —`

##### Turno 2.2 — AZ8
`Antes · PS 235/340 · AG 9/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) 3/6 (sin activar) · Marca 4/6 (sin activar) · buffs: —`
> AZ8 +3 RC por daño a PS (6/9)
> AZ8 recupera 18 AG
> AZ8 +3 RC (9/9)
> Velocista sin AG para reaccionar
> Velocista queda Expuesto
> Velocista muere
> [RESULTADO] AZ8 → Velocista: impacto critico · bruto 240 → tras defensas 224 · AG −14 · PS −210 · total 224 · sin reacción
**Balance del turno:** daño causado 224 (rival PS −-52 (+262 sobrecarga) · AG −14 · RC 0) · AG gastado 0 · RC gastado 0 (RC 3→9) · EE aplicadas 0 · EE rival: —
`Después · PS 235/340 · AG 27/181 · RC 9/9 · AP gastada · AS libre · compradas 0/2 · EE: Vulnerabilidad (Herida) 3/6 (sin activar) · Marca 4/6 (sin activar) · buffs: —`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Golpes (tirada) | Anulados/fallos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Velocista | 0/232 | 0/170 | 1/9 | 155 | 4 | 0/0 | 0 | 0 |
| AZ8 | 235/340 | 27/181 | 9/9 | 602 | 4 | 4/0 | 2 | 0 |

**Estado final:** Velocista: PS 0/232 · AG 0/170 · RC 1/9 (caído) · AZ8: PS 235/340 · AG 27/181 · RC 9/9.

---

## Cierre

Cada análisis se limita a dos líneas —qué decidió el PJ y qué falló— y se apoya en las métricas observadas del transcript (iniciativa, acciones compradas, habilidades usadas, golpes, anulados/fallos y EE). Las semillas quedan declaradas para reproducir cada combate cambiando solo el argumento de `semilla()`.
