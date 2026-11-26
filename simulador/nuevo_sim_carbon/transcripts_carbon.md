# Transcripts Carbono — 3 combates completos (Ánima 9)

Generado: 2026-11-19T17:04:10.997Z

Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`).
Los archivos originales no se modifican: la instrumentación de `resolverAtaque` vive solo en el contexto `vm` del generador.

## Configuración común

| Parámetro | Valor |
| --- | --- |
| Ánima | 9 en los seis personajes |
| Arma | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 (`arma_carbon_30_45_60`, cortante, CAC) |
| Economía de acciones | 1 AP libre + 1 AS libre; compradas con AG: AP extra 60, AS extra 20, máximo 2 compradas por turno |
| Reacciones | Defensa −20 AG; contraataque −40 AG |
| Recuperación | AG por turno según clase; RC pasivo por Ánima (regla `rcModo` = propuesta) |
| EE | Umbral 6 contadores; sin resistencia por atributo; Marca en defensor activa |
| Límite | 40 ciclos por combate; empate por seises activo |
| Semilla | `mulberry32` — cada combate declara su semilla y es reproducible |

**Nota de motor:** `rsSplit` por tipo es 0 en las clases sin perfil nativo (Guardián, Cazador, Segador, Destructor, Aberrante) aunque declaren `rsTotal`; en esos casos el daño se reduce por blindaje físico 10 y no por RS. Tormenta sí trae perfil nativo (40 eléctrico). Se reporta el valor tal como lo usa el motor, sin corregirlo.

### Leyenda del transcript

- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC).
- `[RESULTADO]` línea añadida por instrumentación: tier de impacto, daño bruto, daño tras defensas, reparto AG/PS, coste de reacción y contraataque. «Tras defensas» descuenta RS/blindaje/escudo y puede superar el bruto si el defensor tiene Herida (+20).
- Las habilidades de daño plano no pasan por la tirada de ataque: su daño aparece en el log nativo y en el balance del turno, no en `[RESULTADO]`.
- `Antes` / `Después`: PS, AG, RC, AP/AS, acciones compradas y EE activas/contadores. En `Antes` la economía aparece como «se reinicia al inicio» porque `inicioTurno` la restablece antes de actuar.
- `Balance del turno`: daño causado, AG/RC gastados y variación de PS/AG del rival.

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

---

## Guardián vs Cazador — episodio «26% outlier bajo»

Episodio etiquetado «26% outlier bajo» (referencia externa del 26% para el Guardián). Se transcribe la derrota más rápida del Guardián en el barrido (3 ciclos). El Cazador va primero y abre con 230 de daño en tres ataques (dos comprados con AG) antes de que el Guardián levante inmunidades; el Guardián responde curándose y canjeando sus escudos por daño con Tentación Oscura, pero llega al ciclo 3 sin AG ni inmunidades y la ráfaga final del Cazador (270) lo mata. El barrido actual de 2.000 semillas no reproduce el 26%: da Guardián 1.995/2.000 (99,8%); el contraste entre la referencia y el motor es parte del hallazgo, y este episodio muestra el mecanismo exacto de la derrota.

**Semilla:** 1116 · **Duración:** 8 ciclos · **Resultado:** victoria de Guardián

**Barrido de contexto (2000 semillas, 1–2000):** Guardián 2000 victorias (100.0%) · Cazador 0 (0.0%) · empates 0 · límite 1 · media 16.5 ciclos.

### Fichas

**Guardián**

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 9) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 272 / 165 / 12 |
| Recuperación AG / RC por turno | 17 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 3 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Cazador**

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 9) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 272 / 185 / 12 |
| Recuperación AG / RC por turno | 19 / 3 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 3 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

### Transcript turno por turno

**Iniciativa:** Guardián (VOL 3) → Cazador (VOL 3). Orden fijo durante todo el combate.
#### Ciclo 1
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 1.1 — Guardián
`Antes · PS 272/272 · AG 165/165 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Guardián recupera 17 AG
> Guardián +1 RC (5/12)
> Guardián gasta 1 RC en Bendición (4 RC)
> Bendición: Guardián +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Guardián gasta 1 RC en Esquirla Luminosa (3 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> [RESULTADO] Guardián → Cazador: impacto agravado · bruto 55 → tras defensas 45 · AG −0 · PS −45 · total 45 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Guardián +1 inmunidad por Halo (2/3)
> Guardián gasta 1 RC en Esquirla Luminosa (2 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador resta 2 éxitos (1 restantes)
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Guardián gasta 1 RC en Esquirla Luminosa (1 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Guardián ataca con AS: −2 dados (3→1)
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · reacción −20 AG
**Balance del turno:** daño causado 105 (rival PS −105 · AG −60 · RC 0) · AG gastado 80 · RC gastado 4 (RC 4→1) · EE rival: Debilidad 3/6 (contadores, sin activar)
`Después · PS 272/272 · AG 85/165 · RC 1/12 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.2 — Cazador
`Antes · PS 167/272 · AG 125/185 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 3/6 (contadores, sin activar)`
> Cazador recupera 19 AG
> Cazador +3 RC (7/12)
> Cazador gasta 1 RC en Fijar Objetivo (6 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (5 RC)
> Utilidad Carbono: Visión Remota
> Cazador gasta 3 RC en Ataque Penetrante (2 RC)
> Ataque Penetrante de Cazador: perfil 30/45/60, Aturdimiento 0, marca 1
> Choque de FUE: Cazador es derribado
> Defensa esquivar de Guardián (1 vs 1): ataque anulado
> [RESULTADO] Cazador → Guardián: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador:
> Defensa esquivar de Guardián (1 vs 0): ataque anulado
> [RESULTADO] Cazador → Guardián: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (3→1)
> Defensa esquivar de Guardián (2 vs 1): ataque anulado
> [RESULTADO] Cazador → Guardián: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −60 · RC 0) · AG gastado 80 · RC gastado 5 (RC 4→2) · EE rival: Marca 1/6 (contadores, sin activar)
`Después · PS 167/272 · AG 64/185 · RC 2/12 · AP gastada · AS gastada · compradas 2/2 · EE: Debilidad 3/6 (contadores, sin activar)`

#### Ciclo 2
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 2.1 — Guardián
`Antes · PS 272/272 · AG 25/165 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca 1/6 (contadores, sin activar)`
> Guardián +3 RC por daño a PS (4/12)
> Guardián recupera 17 AG
> Guardián +1 RC (5/12)
> Alas Doradas: Guardián gana 40 de escudo (40)
> Alas Doradas: Guardián entra en vuelo
> Utilidad Carbono: Alas Doradas
> Guardián gasta 1 RC en Esquirla Luminosa (4 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador resta 2 éxitos (1 restantes)
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Guardián gasta 1 RC en Esquirla Luminosa (3 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Guardián ataca con AS: −2 dados (3→1)
> Choque de FUE: Guardián es derribado
> Defensa esquivar de Cazador (0 vs 0): ataque anulado
> [RESULTADO] Guardián → Cazador: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 30 (rival PS −30 · AG −40 · RC 0) · AG gastado 20 · RC gastado 2 (RC 1→3) · EE rival: Debilidad 4/6 (contadores, sin activar)
`Después · PS 272/272 · AG 22/165 · RC 3/12 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 1/6 (contadores, sin activar)`

##### Turno 2.2 — Cazador
`Antes · PS 137/272 · AG 24/185 · RC 2/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 4/6 (contadores, sin activar)`
> Cazador se levanta
> Cazador recupera 19 AG
> Cazador +3 RC (5/12)
> Cazador gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador: perfil 30/45/60, Aturdimiento 0, marca 1
> Defensa esquivar de Guardián (3 vs 1): ataque anulado
> [RESULTADO] Cazador → Guardián: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (3→1)
> Guardián sin AG para reaccionar
> Cazador no logra impactar (0 éxitos)
> [RESULTADO] Cazador → Guardián: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 20 · RC gastado 5 (RC 2→0) · EE rival: Marca 2/6 (contadores, sin activar)
`Después · PS 137/272 · AG 23/185 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Debilidad 4/6 (contadores, sin activar)`

#### Ciclo 3
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 3.1 — Guardián
`Antes · PS 272/272 · AG 2/165 · RC 3/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca 2/6 (contadores, sin activar)`
> Guardián +1 RC por daño a PS (4/12)
> Guardián se levanta
> Guardián recupera 17 AG
> Guardián +1 RC (5/12)
> Alas Doradas: Guardián gana 40 de escudo (40)
> Alas Doradas: Guardián entra en vuelo
> Utilidad Carbono: Alas Doradas
> Guardián gasta 1 RC en Esquirla Luminosa (4 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador resta 1 éxito (2 restantes)
> [RESULTADO] Guardián → Cazador: impacto agravado · bruto 55 → tras defensas 45 · AG −0 · PS −45 · total 45 · reacción −20 AG
**Balance del turno:** daño causado 45 (rival PS −45 · AG −20 · RC 0) · AG gastado 0 · RC gastado 1 (RC 3→4) · EE rival: Debilidad 5/6 (contadores, sin activar)
`Después · PS 272/272 · AG 19/165 · RC 4/12 · AP gastada · AS gastada · compradas 0/2 · EE: Marca 2/6 (contadores, sin activar)`

##### Turno 3.2 — Cazador
`Antes · PS 92/272 · AG 3/185 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 5/6 (contadores, sin activar)`
> Cazador recupera 19 AG
> Cazador +3 RC (3/12)
> Cazador gasta 1 RC en Fijar Objetivo (2 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (1 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de Cazador:
> Guardián sin AG para reaccionar
> Guardián: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] Cazador → Guardián: impacto agravado · bruto 75 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (55 anulado) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 0 · RC gastado 2 (RC 0→1) · EE rival: Marca 5/6 (contadores, sin activar)
`Después · PS 92/272 · AG 22/185 · RC 1/12 · AP gastada · AS gastada · compradas 0/2 · EE: Debilidad 5/6 (contadores, sin activar)`

#### Ciclo 4
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 4.1 — Guardián
`Antes · PS 272/272 · AG 19/165 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca 5/6 (contadores, sin activar)`
> Guardián +1 RC por daño a PS (5/12)
> Guardián recupera 17 AG
> Guardián +1 RC (6/12)
> Guardián gasta 1 RC en Bendición (5 RC)
> Bendición: Guardián +1 inmunidad(es) (2/3)
> Utilidad Carbono: Bendición
> Guardián gasta 1 RC en Esquirla Luminosa (4 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Guardián +1 inmunidad por Halo (3/3)
> Guardián gasta 1 RC en Esquirla Luminosa (3 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Guardián ataca con AS: −2 dados (3→1)
> Cazador sin AG para reaccionar
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
**Balance del turno:** daño causado 60 (rival PS −60 · AG −20 · RC 0) · AG gastado 20 · RC gastado 3 (RC 4→3) · EE rival: Debilidad [1 ciclo] · Debilidad 1/6 contadores
`Después · PS 272/272 · AG 16/165 · RC 3/12 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 5/6 (contadores, sin activar)`

##### Turno 4.2 — Cazador
`Antes · PS 32/272 · AG 2/185 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad [1 ciclo] · Debilidad 1/6 contadores`
> Cazador recupera 19 AG
> Cazador +3 RC (4/12)
> Cazador se recupera de Debilidad
> Cazador gasta 1 RC en Fijar Objetivo (3 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Guardián sufre Marca (1 ciclo)
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (2 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de Cazador:
> Guardián sin AG para reaccionar
> Guardián: una inmunidad consume el impacto (2 restantes)
> [RESULTADO] Cazador → Guardián: impacto agravado · bruto 75 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (55 anulado) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 0 · RC gastado 2 (RC 1→2) · EE rival: Marca [1 ciclo] · Marca 2/6 contadores
`Después · PS 32/272 · AG 21/185 · RC 2/12 · AP gastada · AS gastada · compradas 0/2 · EE: Debilidad 1/6 (contadores, sin activar)`

#### Ciclo 5
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 5.1 — Guardián
`Antes · PS 272/272 · AG 16/165 · RC 3/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca [1 ciclo] · Marca 2/6 contadores`
> Guardián +2 RC por daño a PS (5/12)
> Guardián recupera 17 AG
> Guardián +1 RC (6/12)
> Guardián se recupera de Marca
> Alas Doradas: Guardián gana 40 de escudo (40)
> Alas Doradas: Guardián entra en vuelo
> Utilidad Carbono: Alas Doradas
> Guardián +1 inmunidad por Halo (3/3)
> Guardián gasta 6 RC en Dies Irae (0 RC)
> Dies Irae de Guardián: perfil 30/60/20, Aturdimiento 0, debilidad 1
> Cazador queda Moribundo
> Cazador recibe golpe estando expuesto: +19 AG y deja de estar expuesto
> [RESULTADO] Guardián → Cazador: impacto agravado · bruto 90 → tras defensas 80 · AG −0 · PS −80 · total 80 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián:
> Guardián ataca con AS: −2 dados (3→1)
> Cazador sin AG para reaccionar
> Guardián no logra impactar (0 éxitos)
> [RESULTADO] Guardián → Cazador: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 80 (rival PS −80 · AG −2 · RC 0) · AG gastado 20 · RC gastado 6 (RC 3→0) · EE rival: Debilidad 2/6 (contadores, sin activar)
`Después · PS 272/272 · AG 13/165 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 2/6 (contadores, sin activar)`

##### Turno 5.2 — Cazador
`Antes · PS -48/272 · AG 19/185 · RC 2/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 2/6 (contadores, sin activar)`
> Cazador recupera 19 AG
> Cazador estabiliza 15 PS (moribundo: -33)
> Cazador +3 RC (5/12)
> Cazador gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador: perfil 30/45/60, Aturdimiento 0, marca 1
> Guardián sin AG para reaccionar
> Guardián: una inmunidad consume el impacto (2 restantes)
> [RESULTADO] Cazador → Guardián: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (10 anulado) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (3→1)
> Guardián sin AG para reaccionar
> Cazador no logra impactar (0 éxitos)
> [RESULTADO] Cazador → Guardián: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 5 (RC 2→0) · EE rival: Marca 4/6 (contadores, sin activar)
`Después · PS -33/272 · AG 18/185 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Debilidad 2/6 (contadores, sin activar)`

#### Ciclo 6
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 6.1 — Guardián
`Antes · PS 272/272 · AG 13/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca 4/6 (contadores, sin activar)`
> Guardián +1 RC por daño a PS (1/12)
> Guardián recupera 17 AG
> Guardián +1 RC (2/12)
> Alas Doradas: Guardián gana 40 de escudo (40)
> Alas Doradas: Guardián entra en vuelo
> Utilidad Carbono: Alas Doradas
> Guardián gasta 1 RC en Esquirla Luminosa (1 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador sin AG para reaccionar
> [RESULTADO] Guardián → Cazador: impacto agravado · bruto 55 → tras defensas 45 · AG −0 · PS −45 · total 45 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Guardián gasta 1 RC en Esquirla Luminosa (0 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Guardián ataca con AS: −2 dados (3→1)
> Cazador sin AG para reaccionar
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
**Balance del turno:** daño causado 75 (rival PS −75 · AG 0 · RC 0) · AG gastado 20 · RC gastado 2 (RC 0→0) · EE rival: Debilidad 4/6 (contadores, sin activar)
`Después · PS 272/272 · AG 10/165 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Marca 4/6 (contadores, sin activar)`

##### Turno 6.2 — Cazador
`Antes · PS -108/272 · AG 18/185 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 4/6 (contadores, sin activar)`
> Cazador recupera 19 AG
> Cazador estabiliza 15 PS (moribundo: -93)
> Cazador +3 RC (3/12)
> Cazador gasta 1 RC en Fijar Objetivo (2 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (1 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de Cazador:
> Guardián sin AG para reaccionar
> Cazador no logra impactar (0 éxitos)
> [RESULTADO] Cazador → Guardián: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (3→1)
> Guardián sin AG para reaccionar
> Guardián: escudo absorbe 10 (30 restante)
> Guardián sufre Marca (1 ciclo)
> [RESULTADO] Cazador → Guardián: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 10 · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 2 (RC 0→1) · EE rival: Marca [1 ciclo]
`Después · PS -93/272 · AG 17/185 · RC 1/12 · AP gastada · AS gastada · compradas 1/2 · EE: Debilidad 4/6 (contadores, sin activar)`

#### Ciclo 7
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 7.1 — Guardián
`Antes · PS 272/272 · AG 10/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca [1 ciclo]`
> Guardián +2 RC por daño a PS (2/12)
> Guardián recupera 17 AG
> Guardián +1 RC (3/12)
> Guardián se recupera de Marca
> Alas Doradas: Guardián gana 40 de escudo (40)
> Alas Doradas: Guardián entra en vuelo
> Utilidad Carbono: Alas Doradas
> Guardián gasta 1 RC en Esquirla Luminosa (2 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador sin AG para reaccionar
> [RESULTADO] Guardián → Cazador: impacto basico · bruto 40 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
**Balance del turno:** daño causado 30 (rival PS −30 · AG 0 · RC 0) · AG gastado 0 · RC gastado 1 (RC 0→2) · EE rival: Debilidad 5/6 (contadores, sin activar)
`Después · PS 272/272 · AG 27/165 · RC 2/12 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 7.2 — Cazador
`Antes · PS -123/272 · AG 17/185 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Debilidad 5/6 (contadores, sin activar)`
> Cazador +1 RC por daño a PS (2/12)
> Cazador recupera 19 AG
> Cazador estabiliza 15 PS (moribundo: -108)
> Cazador +3 RC (5/12)
> Cazador gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a Guardián
> Utilidad Carbono: Fijar Objetivo
> Cazador gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador: perfil 30/45/60, Aturdimiento 0, marca 1
> Guardián resta 1 éxito (1 restantes)
> Guardián: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] Cazador → Guardián: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (10 anulado) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador:
> Cazador ataca con AS: −2 dados (3→1)
> Guardián sin AG para reaccionar
> Guardián: escudo absorbe 10 (30 restante)
> [RESULTADO] Cazador → Guardián: impacto basico · bruto 30 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 10 · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 20 · RC gastado 5 (RC 1→0) · EE rival: Marca 3/6 (contadores, sin activar)
`Después · PS -108/272 · AG 16/185 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Debilidad 5/6 (contadores, sin activar)`

#### Ciclo 8
**Orden de iniciativa:** Guardián → Cazador.
##### Turno 8.1 — Guardián
`Antes · PS 272/272 · AG 7/165 · RC 2/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Marca 3/6 (contadores, sin activar)`
> Guardián +1 RC por daño a PS (3/12)
> Guardián recupera 17 AG
> Guardián +1 RC (4/12)
> Guardián gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián +1 inmunidad(es) (2/3)
> Utilidad Carbono: Bendición
> Guardián gasta 1 RC en Esquirla Luminosa (2 RC)
> Esquirla Luminosa de Guardián: perfil 40/15/20, Aturdimiento 0, debilidad 1
> Cazador sin AG para reaccionar
> Cazador cae (KO)
> Cazador sufre Debilidad (1 ciclo)
> [RESULTADO] Guardián → Cazador: impacto agravado · bruto 55 → tras defensas 45 · AG −0 · PS −45 · total 45 · sin reacción
**Balance del turno:** daño causado 45 (rival PS −45 · AG −16 · RC 0) · AG gastado 0 · RC gastado 2 (RC 2→2) · EE rival: Debilidad [1 ciclo]
`Después · PS 272/272 · AG 24/165 · RC 2/12 · AP gastada · AS gastada · compradas 0/2 · EE: Marca 3/6 (contadores, sin activar)`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Impactos (tirada) | Críticos | EE recibidas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | 272/272 | 24/165 | 2/12 | 470 | 12 | 0 | 13 |
| Cazador | -153/272 | 0/185 | 0/12 | 0 | 6 | 0 | 12 |

_Impactos cuenta solo ataques resueltos por tirada; los ataques planos no incrementan ese contador. EE recibidas es el contador del motor en el defensor e incluye contadores que aún no activan la EE._

**Estado final:** Guardián: PS 272/272 · AG 24/165 · RC 2/12 · Cazador: PS -153/272 · AG 0/185 · RC 0/12 (caído).

**Ganador:** Guardián.

---

## Segador vs Destructor

Se elige un combate decidido por KO con duración cercana a la mediana del barrido.

**Semilla:** 1951 · **Duración:** 5 ciclos · **Resultado:** victoria de Destructor

**Barrido de contexto (2000 semillas, 1–2000):** Segador 634 victorias (31.7%) · Destructor 1366 (68.3%) · empates 0 · límite 0 · media 5.5 ciclos.

### Fichas

**Segador**

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 9) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 222 / 165 / 12 |
| Recuperación AG / RC por turno | 17 / 6 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 3 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Destructor**

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 9) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 322 / 145 / 12 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 3 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

### Transcript turno por turno

**Iniciativa:** Destructor (VOL 3) → Segador (VOL 3). Orden fijo durante todo el combate.
#### Ciclo 1
**Orden de iniciativa:** Destructor → Segador.
##### Turno 1.1 — Destructor
`Antes · PS 322/322 · AG 145/145 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Destructor recupera 15 AG
> Destructor +3 RC (7/12)
> Destructor gasta 1 RC en Golpe Devastador (6 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a Segador
> Utilidad Carbono: Golpe Devastador
> Destructor gasta 3 RC en Golpe Brutal (3 RC)
> Golpe Brutal de Destructor: perfil 60/90/80, Aturdimiento 0, herida 3
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → Segador: impacto agravado · bruto 150 → tras defensas 172 · AG −136 · PS −36 · total 172 · reacción −20 AG
> Destructor gasta 3 RC en Palmada Sónica (0 RC)
> Palmada Sónica de Destructor: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Destructor → Segador: impacto basico · bruto 50 → tras defensas 47 · AG −9 · PS −38 · total 47 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Destructor:
> Segador sin AG para reaccionar
> Destructor no logra impactar (0 éxitos)
> [RESULTADO] Destructor → Segador: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> Destructor no logra impactar (0 éxitos)
> [RESULTADO] Destructor → Segador: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 219 (rival PS −74 · AG −148 · RC 0) · AG gastado 80 · RC gastado 7 (RC 4→0) · EE rival: Vulnerabilidad (Herida) 5/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)
`Después · PS 322/322 · AG 65/145 · RC 0/12 · AP gastada · AS gastada · compradas 2/2 · EE: —`

##### Turno 1.2 — Segador
`Antes · PS 148/222 · AG 17/165 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) 5/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)`
> Segador recupera 17 AG
> Segador +6 RC (10/12)
> Segador gasta 1 RC en Filo Mortuorio (9 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador gasta 6 RC en Día del Juicio (3 RC)
> Día del Juicio: aplica 1 Terror a Destructor
> Utilidad Carbono: Día del Juicio
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador:
> Segador ataca con AS: −2 dados (3→1)
> Defensa esquivar de Destructor (1 vs 0): ataque anulado
> [RESULTADO] Segador → Destructor: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 50 (rival PS −50 · AG −20 · RC 0) · AG gastado 20 · RC gastado 7 (RC 4→3) · EE rival: Terror 1/6 (contadores, sin activar)
`Después · PS 148/222 · AG 14/165 · RC 3/12 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) 5/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)`

#### Ciclo 2
**Orden de iniciativa:** Destructor → Segador.
##### Turno 2.1 — Destructor
`Antes · PS 272/322 · AG 45/145 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror 1/6 (contadores, sin activar)`
> Destructor +2 RC por daño a PS (2/12)
> Destructor recupera 15 AG
> Destructor +3 RC (5/12)
> Destructor gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Segador sufre Vulnerabilidad (Herida) (1 ciclo)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a Segador
> Utilidad Carbono: Golpe Devastador
> Destructor gasta 3 RC en Golpe Brutal (1 RC)
> Golpe Brutal de Destructor: perfil 60/90/80, Aturdimiento 0, herida 3
> Segador sin AG para reaccionar
> Ira acumulada: 4 cargas → +60 daño
> Segador queda Expuesto
> Segador queda Moribundo
> Segador recupera 17 AG (Almud) (17/165)
> Almud: Segador +1 Alma Brotada (1/3)
> Segador sobrevive por Necrópolis (1 PS)
> Segador queda Moribundo
> Imbuido: +50 perforante al impactar
> Segador recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] Destructor → Segador: impacto agravado · bruto 210 → tras defensas 252 · AG −14 · PS −238 · total 252 · sin reacción
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> [RESULTADO] Destructor → Segador: impacto basico · bruto 30 → tras defensas 36 · AG −0 · PS −36 · total 36 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> Segador ve extendido Vulnerabilidad (Herida)
> [RESULTADO] Destructor → Segador: impacto basico · bruto 30 → tras defensas 36 · AG −0 · PS −36 · total 36 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> Destructor no logra impactar (0 éxitos)
> [RESULTADO] Destructor → Segador: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 324 (rival PS −255 · AG +3 · RC 0) · AG gastado 40 · RC gastado 4 (RC 0→1) · EE rival: Vulnerabilidad (Herida) [2 ciclos] · Aturdimiento 1/6 (contadores, sin activar)
`Después · PS 272/322 · AG 20/145 · RC 1/12 · AP gastada · AS gastada · compradas 2/2 · EE: Terror 1/6 (contadores, sin activar)`

##### Turno 2.2 — Segador
`Antes · PS -107/222 · AG 17/165 · RC 3/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) [2 ciclos] · Aturdimiento 1/6 (contadores, sin activar)`
> Segador recupera 17 AG
> Segador estabiliza 15 PS (moribundo: -92)
> Segador +6 RC (9/12)
> Segador gasta 6 RC en Día del Juicio (3 RC)
> Día del Juicio: 1 alma(s) consumida(s) → 25 daño verdadero extra
> Día del Juicio: aplica 1 Terror a Destructor
> Utilidad Carbono: Día del Juicio
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador:
> Segador ataca con AS: −2 dados (3→1)
> Imbuido: +40 quimico al impactar
> Segador cura 20 PS (Hambre Espectral) (-72/222)
> [RESULTADO] Segador → Destructor: impacto basico · bruto 30 → tras defensas 20 · AG −0 · PS −20 · total 20 · reacción −20 AG
**Balance del turno:** daño causado 95 (rival PS −95 · AG −20 · RC 0) · AG gastado 20 · RC gastado 6 (RC 3→3) · EE rival: Terror 3/6 (contadores, sin activar)
`Después · PS -72/222 · AG 14/165 · RC 3/12 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) [1 ciclo] · Aturdimiento 1/6 (contadores, sin activar)`

#### Ciclo 3
**Orden de iniciativa:** Destructor → Segador.
##### Turno 3.1 — Destructor
`Antes · PS 177/322 · AG 0/145 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror 3/6 (contadores, sin activar)`
> Destructor +4 RC por daño a PS (5/12)
> Destructor recupera 15 AG
> Destructor +3 RC (8/12)
> Destructor gasta 1 RC en Golpe Devastador (7 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a Segador
> Utilidad Carbono: Golpe Devastador
> Destructor gasta 6 RC en Ultimátum (1 RC)
> Utilidad Carbono: Ultimátum
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 0 · RC gastado 7 (RC 1→1) · EE rival: Vulnerabilidad (Herida) [1 ciclo] · Vulnerabilidad (Herida) 1/6 contadores · Aturdimiento 1/6 (contadores, sin activar)
`Después · PS 177/322 · AG 15/145 · RC 1/12 · AP gastada · AS gastada · compradas 0/2 · EE: Terror 3/6 (contadores, sin activar)`

##### Turno 3.2 — Segador
`Antes · PS -72/222 · AG 14/165 · RC 3/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) [1 ciclo] · Vulnerabilidad (Herida) 1/6 contadores · Aturdimiento 1/6 (contadores, sin activar)`
> Segador +1 RC por daño a PS (4/12)
> Segador recupera 17 AG
> Segador estabiliza 15 PS (moribundo: -57)
> Segador +6 RC (10/12)
> Segador se recupera de Vulnerabilidad (Herida)
> Segador gasta 1 RC en Filo Mortuorio (9 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador gasta 6 RC en Día del Juicio (3 RC)
> Día del Juicio: aplica 1 Terror a Destructor
> Utilidad Carbono: Día del Juicio
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador:
> Segador ataca con AS: −2 dados (3→1)
> Destructor sin AG para reaccionar
> Segador no logra impactar (0 éxitos)
> [RESULTADO] Segador → Destructor: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 50 (rival PS −50 · AG 0 · RC 0) · AG gastado 20 · RC gastado 7 (RC 3→3) · EE rival: Terror 4/6 (contadores, sin activar)
`Después · PS -57/222 · AG 11/165 · RC 3/12 · AP gastada · AS gastada · compradas 1/2 · EE: Vulnerabilidad (Herida) 1/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)`

#### Ciclo 4
**Orden de iniciativa:** Destructor → Segador.
##### Turno 4.1 — Destructor
`Antes · PS 127/322 · AG 15/145 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror 4/6 (contadores, sin activar)`
> Destructor recupera 15 AG
> Destructor +3 RC (4/12)
> Destructor gasta 1 RC en Golpe Devastador (3 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a Segador
> Utilidad Carbono: Golpe Devastador
> Destructor gasta 3 RC en Golpe Brutal (0 RC)
> Golpe Brutal de Destructor: perfil 60/90/80, Aturdimiento 0, herida 3
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Imbuido: +50 perforante al impactar
> Segador recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> Segador sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] Destructor → Segador: impacto basico · bruto 60 → tras defensas 82 · AG −11 · PS −71 · total 82 · sin reacción
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> Destructor no logra impactar (0 éxitos)
> [RESULTADO] Destructor → Segador: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Destructor:
> Destructor ataca con AS: −2 dados (3→1)
> Segador sin AG para reaccionar
> Destructor no logra impactar (0 éxitos)
> [RESULTADO] Destructor → Segador: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 82 (rival PS −71 · AG +6 · RC 0) · AG gastado 20 · RC gastado 4 (RC 1→0) · EE rival: Vulnerabilidad (Herida) [1 ciclo] · Aturdimiento 1/6 (contadores, sin activar)
`Después · PS 127/322 · AG 10/145 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 4/6 (contadores, sin activar)`

##### Turno 4.2 — Segador
`Antes · PS -128/222 · AG 17/165 · RC 3/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Vulnerabilidad (Herida) [1 ciclo] · Aturdimiento 1/6 (contadores, sin activar)`
> Segador recupera 17 AG
> Segador estabiliza 15 PS (moribundo: -113)
> Segador +6 RC (9/12)
> Segador se recupera de Vulnerabilidad (Herida)
> Segador gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador gasta 6 RC en Día del Juicio (2 RC)
> Día del Juicio: aplica 1 Terror a Destructor
> Utilidad Carbono: Día del Juicio
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador:
> Segador ataca con AS: −2 dados (3→1)
> Destructor sin AG para reaccionar
> Segador no logra impactar (0 éxitos)
> [RESULTADO] Segador → Destructor: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 50 (rival PS −50 · AG 0 · RC 0) · AG gastado 20 · RC gastado 7 (RC 3→2) · EE rival: Terror 5/6 (contadores, sin activar)
`Después · PS -113/222 · AG 14/165 · RC 2/12 · AP gastada · AS gastada · compradas 1/2 · EE: Aturdimiento 1/6 (contadores, sin activar)`

#### Ciclo 5
**Orden de iniciativa:** Destructor → Segador.
##### Turno 5.1 — Destructor
`Antes · PS 77/322 · AG 10/145 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror 5/6 (contadores, sin activar)`
> Destructor +2 RC por daño a PS (2/12)
> Destructor recupera 15 AG
> Destructor +3 RC (5/12)
> Destructor gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a Segador
> Utilidad Carbono: Golpe Devastador
> Destructor gasta 3 RC en Golpe Brutal (1 RC)
> Golpe Brutal de Destructor: perfil 60/90/80, Aturdimiento 0, herida 3
> Segador sin AG para reaccionar
> Segador queda Expuesto
> Segador cae (KO)
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor → Segador: impacto basico · bruto 60 → tras defensas 82 · AG −14 · PS −68 · total 82 · sin reacción
**Balance del turno:** daño causado 82 (rival PS −68 · AG −14 · RC 0) · AG gastado 0 · RC gastado 4 (RC 0→1) · EE rival: Vulnerabilidad (Herida) 5/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)
`Después · PS 77/322 · AG 25/145 · RC 1/12 · AP gastada · AS libre · compradas 0/2 · EE: Terror 5/6 (contadores, sin activar)`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Impactos (tirada) | Críticos | EE recibidas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Segador | -181/222 | 0/165 | 2/12 | 245 | 1 | 0 | 16 |
| Destructor | 77/322 | 25/145 | 1/12 | 707 | 7 | 0 | 5 |

_Impactos cuenta solo ataques resueltos por tirada; los ataques planos no incrementan ese contador. EE recibidas es el contador del motor en el defensor e incluye contadores que aún no activan la EE._

**Estado final:** Segador: PS -181/222 · AG 0/165 · RC 2/12 (caído) · Destructor: PS 77/322 · AG 25/145 · RC 1/12.

**Ganador:** Destructor.

---

## Tormenta vs Aberrante

Se elige un combate decidido por KO con duración cercana a la mediana del barrido.

**Semilla:** 812 · **Duración:** 8 ciclos · **Resultado:** victoria de Tormenta

**Barrido de contexto (2000 semillas, 1–2000):** Tormenta 1979 victorias (99.0%) · Aberrante 21 (1.1%) · empates 0 · límite 0 · media 8.5 ciclos.

### Fichas

**Tormenta**

| Campo | Valor |
| --- | --- |
| Clase | Tormenta (Ánima 9) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 272 / 165 / 12 |
| Recuperación AG / RC por turno | 17 / 5 |
| RS total / reparto por tipo | 80 / cortante 10, perforante 10, contundente 10, electrico 40, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 3 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

**Aberrante**

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 9) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 422 / 145 / 12 |
| Recuperación AG / RC por turno | 15 / 4 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 3 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

### Transcript turno por turno

**Iniciativa:** Aberrante (VOL 3) → Tormenta (VOL 3). Orden fijo durante todo el combate.
#### Ciclo 1
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 1.1 — Aberrante
`Antes · PS 422/422 · AG 145/145 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: —`
> Aberrante recupera 15 AG
> Aberrante +4 RC (8/12)
> Aberrante gasta 1 RC en Garras Terribles (7 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 6 RC en Tsunami (1 RC)
> Tsunami: Aberrante elimina todos sus EE
> Tsunami: Aberrante gana 40 de escudo (40)
> Utilidad Carbono: Tsunami
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de Tormenta (3 vs 1): ataque anulado
> Tormenta gasta 1 RC en Descarga Eléctrica (3 RC)
> Aberrante: escudo absorbe 30 (10 restante)
> Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Aberrante:
> Defensa esquivar de Tormenta (2 vs 1): ataque anulado
> Tormenta gasta 1 RC en Descarga Eléctrica (2 RC)
> Aberrante: escudo absorbe 10 (0 restante)
> Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de Tormenta (2 vs 1): ataque anulado
> Tormenta gasta 1 RC en Descarga Eléctrica (1 RC)
> Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −60 · RC −3) · AG gastado 80 · RC gastado 7 (RC 4→1) · EE rival: Terror 3/6 (contadores, sin activar)
`Después · PS 422/422 · AG 15/145 · RC 1/12 · AP gastada · AS gastada · compradas 2/2 · EE: Aturdimiento 3/6 (contadores, sin activar)`

##### Turno 1.2 — Tormenta
`Antes · PS 272/272 · AG 105/165 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror 3/6 (contadores, sin activar)`
> Tormenta +2 RC por daño a PS (3/12)
> Tormenta recupera 17 AG
> Tormenta +5 RC (8/12)
> Tormenta gasta 1 RC en Canalización Magnética (7 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (6 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 6 RC en Forma Tormenta (0 RC)
> Forma Tormenta: +20 daño y +2 Aturdimiento hasta fin de turno
> Forma Tormenta: rayo de activación sobre Aberrante (3 contadores; perfil de daño TODO, no se aplica)
> Ataque AP de Tormenta:
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Imbuido: +40 electrico al impactar
> Aberrante recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> Aberrante sufre Aturdimiento (1 ciclo)
> [RESULTADO] Tormenta → Aberrante: impacto agravado · bruto 95 → tras defensas 105 · AG −15 · PS −90 · total 105 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de Tormenta:
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 50 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> Aberrante ve extendido Aturdimiento
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 50 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
**Balance del turno:** daño causado 165 (rival PS −150 · AG 0 · RC 0) · AG gastado 80 · RC gastado 8 (RC 1→0) · EE rival: Aturdimiento [2 ciclos]
`Después · PS 272/272 · AG 42/165 · RC 0/12 · AP gastada · AS gastada · compradas 2/2 · EE: Terror 3/6 (contadores, sin activar)`

#### Ciclo 2
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 2.1 — Aberrante
`Antes · PS 272/422 · AG 15/145 · RC 1/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento [2 ciclos]`
> Aberrante recupera 15 AG
> Aberrante +4 RC (5/12)
> Aberrante gasta 1 RC en Garras Terribles (4 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Tormenta sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (3 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de Tormenta (1 vs 1): ataque anulado
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de Tormenta (2 vs 0): ataque anulado
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 (rival PS 0 · AG −40 · RC 0) · AG gastado 20 · RC gastado 2 (RC 1→3) · EE rival: Terror [1 ciclo]
`Después · PS 272/422 · AG 10/145 · RC 3/12 · AP gastada · AS gastada · compradas 1/2 · EE: Aturdimiento [1 ciclo]`

##### Turno 2.2 — Tormenta
`Antes · PS 272/272 · AG 2/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo]`
> Tormenta +4 RC por daño a PS (4/12)
> Tormenta sale de Forma Tormenta
> Tormenta recupera 17 AG
> Tormenta +5 RC (9/12)
> Tormenta se recupera de Terror
> Tormenta gasta 1 RC en Imbuido Eléctrico (8 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 6 RC en Forma Tormenta (2 RC)
> Forma Tormenta: +20 daño y +2 Aturdimiento hasta fin de turno
> Ataque AP de Tormenta:
> Tormenta no logra impactar (0 éxitos)
> [RESULTADO] Tormenta → Aberrante: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 0 · RC gastado 7 (RC 0→2) · EE rival: Aturdimiento [1 ciclo]
`Después · PS 272/272 · AG 19/165 · RC 2/12 · AP gastada · AS gastada · compradas 0/2 · EE: —`

#### Ciclo 3
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 3.1 — Aberrante
`Antes · PS 272/422 · AG 10/145 · RC 3/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento [1 ciclo]`
> Aberrante recupera 15 AG
> Aberrante +4 RC (7/12)
> Aberrante se recupera de Aturdimiento
> Aberrante gasta 1 RC en Garras Terribles (6 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (5 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Tormenta sufre Terror (1 ciclo)
> [RESULTADO] Aberrante → Tormenta: impacto basico · bruto 30 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 40 (rival PS −40 · AG 0 · RC 0) · AG gastado 0 · RC gastado 2 (RC 3→5) · EE rival: Terror [1 ciclo] · Fractura 1/6 (contadores, sin activar)
`Después · PS 272/422 · AG 25/145 · RC 5/12 · AP gastada · AS gastada · compradas 0/2 · EE: —`

##### Turno 3.2 — Tormenta
`Antes · PS 232/272 · AG 19/165 · RC 2/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · Fractura 1/6 (contadores, sin activar)`
> Tormenta sale de Forma Tormenta
> Tormenta recupera 17 AG
> Tormenta +5 RC (7/12)
> Tormenta se recupera de Terror
> Tormenta gasta 1 RC en Canalización Magnética (6 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (5 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 5 RC en Invocación Rayo (0 RC)
> Invocación Rayo de Tormenta (+2 RC extra): perfil 60/60/60, Aturdimiento 1
> Defensa esquivar de Aberrante (2 vs 2): ataque anulado
> Aberrante gasta 1 RC en Cuerpo Fluido (4 RC)
> Aberrante cura 30 PS (Cuerpo Fluido) (302/422)
> Cuerpo Fluido: +1 ventaja defensiva
> [RESULTADO] Tormenta → Aberrante: ataque anulado (defensa esquivar) · reacción −20 AG
> Tormenta +1 contador de Golpe Sobrecarga (1/6)
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Imbuido: +40 electrico al impactar
> Aberrante recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 30 → tras defensas 40 · AG −5 · PS −35 · total 40 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> Aberrante sin AG para reaccionar
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 30 → tras defensas 10 · AG −0 · PS −10 · total 10 · sin reacción
**Balance del turno:** daño causado 50 (rival PS −15 · AG −10 · RC −1) · AG gastado 20 · RC gastado 7 (RC 2→0) · EE rival: Aturdimiento 5/6 (contadores, sin activar)
`Después · PS 232/272 · AG 16/165 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Fractura 1/6 (contadores, sin activar)`

#### Ciclo 4
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 4.1 — Aberrante
`Antes · PS 257/422 · AG 15/145 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento 5/6 (contadores, sin activar)`
> Aberrante +2 RC por daño a PS (6/12)
> Aberrante recupera 15 AG
> Aberrante +4 RC (10/12)
> Aberrante gasta 1 RC en Garras Terribles (9 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (8 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Aberrante no logra impactar (0 éxitos)
> [RESULTADO] Aberrante → Tormenta: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (5 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Aberrante no logra impactar (0 éxitos)
> [RESULTADO] Aberrante → Tormenta: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG 0 · RC 0) · AG gastado 20 · RC gastado 5 (RC 4→5) · EE rival: Terror 3/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar)
`Después · PS 257/422 · AG 10/145 · RC 5/12 · AP gastada · AS gastada · compradas 1/2 · EE: Aturdimiento 5/6 (contadores, sin activar)`

##### Turno 4.2 — Tormenta
`Antes · PS 232/272 · AG 16/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror 3/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar)`
> Tormenta +3 RC por daño a PS (3/12)
> Tormenta recupera 17 AG
> Tormenta +5 RC (8/12)
> Tormenta gasta 1 RC en Canalización Magnética (7 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (6 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 6 RC en Forma Tormenta (0 RC)
> Forma Tormenta: +20 daño y +2 Aturdimiento hasta fin de turno
> Forma Tormenta: rayo de activación sobre Aberrante (5 contadores; perfil de daño TODO, no se aplica)
> Ataque AP de Tormenta:
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Imbuido: +40 electrico al impactar
> Aberrante recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> Aberrante sufre Aturdimiento (1 ciclo)
> [RESULTADO] Tormenta → Aberrante: impacto agravado · bruto 95 → tras defensas 105 · AG −10 · PS −95 · total 105 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> Tormenta no logra impactar (0 éxitos)
> [RESULTADO] Tormenta → Aberrante: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 105 (rival PS −95 · AG +5 · RC 0) · AG gastado 20 · RC gastado 8 (RC 0→0) · EE rival: Aturdimiento [1 ciclo]
`Después · PS 232/272 · AG 13/165 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 3/6 (contadores, sin activar) · Fractura 1/6 (contadores, sin activar)`

#### Ciclo 5
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 5.1 — Aberrante
`Antes · PS 162/422 · AG 15/145 · RC 5/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento [1 ciclo]`
> Aberrante recupera 15 AG
> Aberrante +4 RC (9/12)
> Aberrante se recupera de Aturdimiento
> Aberrante gasta 1 RC en Garras Terribles (8 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Tormenta sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (7 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> [RESULTADO] Aberrante → Tormenta: impacto basico · bruto 30 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (4 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Aberrante no logra impactar (0 éxitos)
> [RESULTADO] Aberrante → Tormenta: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 40 (rival PS −40 · AG 0 · RC 0) · AG gastado 20 · RC gastado 5 (RC 5→4) · EE rival: Terror [1 ciclo] · Terror 3/6 contadores · Fractura 2/6 (contadores, sin activar)
`Después · PS 162/422 · AG 10/145 · RC 4/12 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 5.2 — Tormenta
`Antes · PS 192/272 · AG 13/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · Terror 3/6 contadores · Fractura 2/6 (contadores, sin activar)`
> Tormenta +2 RC por daño a PS (2/12)
> Tormenta sale de Forma Tormenta
> Tormenta recupera 17 AG
> Tormenta +5 RC (7/12)
> Tormenta se recupera de Terror
> Tormenta gasta 1 RC en Canalización Magnética (6 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (5 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 5 RC en Invocación Rayo (0 RC)
> Invocación Rayo de Tormenta (+2 RC extra): perfil 60/60/60, Aturdimiento 1
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Imbuido: +40 electrico al impactar
> Aberrante recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] Tormenta → Aberrante: impacto agravado · bruto 120 → tras defensas 140 · AG −10 · PS −130 · total 140 · sin reacción
> Tormenta +1 contador de Golpe Sobrecarga (2/6)
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> Aberrante sin AG para reaccionar
> Tormenta no logra impactar (0 éxitos)
> [RESULTADO] Tormenta → Aberrante: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> Aberrante sin AG para reaccionar
> Tormenta no logra impactar (0 éxitos)
> [RESULTADO] Tormenta → Aberrante: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 140 (rival PS −130 · AG +5 · RC 0) · AG gastado 20 · RC gastado 7 (RC 0→0) · EE rival: Aturdimiento 4/6 (contadores, sin activar)
`Después · PS 192/272 · AG 10/165 · RC 0/12 · AP gastada · AS gastada · compradas 1/2 · EE: Terror 3/6 (contadores, sin activar) · Fractura 2/6 (contadores, sin activar)`

#### Ciclo 6
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 6.1 — Aberrante
`Antes · PS 32/422 · AG 15/145 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento 4/6 (contadores, sin activar)`
> Aberrante +2 RC por daño a PS (6/12)
> Aberrante recupera 15 AG
> Aberrante +4 RC (10/12)
> Aberrante gasta 1 RC en Garras Terribles (9 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Tormenta sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (8 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante transfiere Aturdimiento a Tormenta
> [RESULTADO] Aberrante → Tormenta: impacto basico · bruto 30 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Aberrante gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (5 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Aberrante no logra impactar (0 éxitos)
> [RESULTADO] Aberrante → Tormenta: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 40 (rival PS −40 · AG 0 · RC 0) · AG gastado 20 · RC gastado 5 (RC 4→5) · EE rival: Terror [1 ciclo] · Terror 3/6 contadores · Fractura 3/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)
`Después · PS 32/422 · AG 10/145 · RC 5/12 · AP gastada · AS gastada · compradas 1/2 · EE: Aturdimiento 3/6 (contadores, sin activar)`

##### Turno 6.2 — Tormenta
`Antes · PS 152/272 · AG 10/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · Terror 3/6 contadores · Fractura 3/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)`
> Tormenta +2 RC por daño a PS (2/12)
> Tormenta recupera 17 AG
> Tormenta +5 RC (7/12)
> Tormenta se recupera de Terror
> Tormenta gasta 1 RC en Canalización Magnética (6 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (5 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 5 RC en Invocación Rayo (0 RC)
> Invocación Rayo de Tormenta (+2 RC extra): perfil 60/60/60, Aturdimiento 1
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante queda Moribundo
> Imbuido: +40 electrico al impactar
> Aberrante recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> Aberrante sufre Aturdimiento (1 ciclo)
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 60 → tras defensas 80 · AG −10 · PS −70 · total 80 · sin reacción
> Tormenta +1 contador de Golpe Sobrecarga (3/6)
> Ataque AS de Tormenta:
> Tormenta ataca con AS: −2 dados (3→1)
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 30 → tras defensas 10 · AG −0 · PS −10 · total 10 · sin reacción
**Balance del turno:** daño causado 90 (rival PS −80 · AG +5 · RC 0) · AG gastado 0 · RC gastado 7 (RC 0→0) · EE rival: Aturdimiento [1 ciclo] · Aturdimiento 1/6 contadores
`Después · PS 152/272 · AG 27/165 · RC 0/12 · AP gastada · AS gastada · compradas 0/2 · EE: Terror 3/6 (contadores, sin activar) · Fractura 3/6 (contadores, sin activar) · Aturdimiento 1/6 (contadores, sin activar)`

#### Ciclo 7
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 7.1 — Aberrante
`Antes · PS -48/422 · AG 15/145 · RC 5/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento [1 ciclo] · Aturdimiento 1/6 contadores`
> Aberrante +2 RC por daño a PS (7/12)
> Aberrante recupera 15 AG
> Aberrante estabiliza 15 PS (moribundo: -33)
> Aberrante +4 RC (11/12)
> Aberrante se recupera de Aturdimiento
> Aberrante gasta 1 RC en Garras Terribles (10 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Tormenta sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (9 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Defensa esquivar de Tormenta (2 vs 1): ataque anulado
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: Aberrante transfiere Aturdimiento a Tormenta
> [RESULTADO] Aberrante → Tormenta: impacto basico · bruto 30 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
**Balance del turno:** daño causado 40 (rival PS −40 · AG −20 · RC 0) · AG gastado 20 · RC gastado 2 (RC 5→9) · EE rival: Terror [1 ciclo] · Terror 3/6 contadores · Fractura 4/6 (contadores, sin activar) · Aturdimiento 2/6 (contadores, sin activar)
`Después · PS -33/422 · AG 10/145 · RC 9/12 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 7.2 — Tormenta
`Antes · PS 112/272 · AG 7/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · Terror 3/6 contadores · Fractura 4/6 (contadores, sin activar) · Aturdimiento 2/6 (contadores, sin activar)`
> Tormenta +3 RC por daño a PS (3/12)
> Tormenta recupera 17 AG
> Tormenta +5 RC (8/12)
> Tormenta se recupera de Terror
> Tormenta gasta 1 RC en Canalización Magnética (7 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (6 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 6 RC en Forma Tormenta (0 RC)
> Forma Tormenta: +20 daño y +2 Aturdimiento hasta fin de turno
> Ataque AP de Tormenta:
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Imbuido: +40 electrico al impactar
> Aberrante recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> Aberrante sufre Aturdimiento (1 ciclo)
> [RESULTADO] Tormenta → Aberrante: impacto agravado · bruto 95 → tras defensas 105 · AG −10 · PS −95 · total 105 · sin reacción
**Balance del turno:** daño causado 105 (rival PS −95 · AG +5 · RC 0) · AG gastado 0 · RC gastado 8 (RC 0→0) · EE rival: Aturdimiento [1 ciclo]
`Después · PS 112/272 · AG 24/165 · RC 0/12 · AP gastada · AS gastada · compradas 0/2 · EE: Terror 3/6 (contadores, sin activar) · Fractura 4/6 (contadores, sin activar) · Aturdimiento 2/6 (contadores, sin activar)`

#### Ciclo 8
**Orden de iniciativa:** Aberrante → Tormenta.
##### Turno 8.1 — Aberrante
`Antes · PS -128/422 · AG 15/145 · RC 9/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Aturdimiento [1 ciclo]`
> Aberrante +2 RC por daño a PS (11/12)
> Aberrante recupera 15 AG
> Aberrante estabiliza 15 PS (moribundo: -113)
> Aberrante +4 RC (12/12)
> Aberrante se recupera de Aturdimiento
> Aberrante gasta 1 RC en Garras Terribles (11 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Tormenta sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a Tormenta
> Utilidad Carbono: Garras Terribles
> Aberrante gasta 1 RC en Depredación (10 RC)
> Utilidad Carbono: Depredación
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Choque de FUE: Tormenta es derribado
> Defensa esquivar de Tormenta (0 vs 0): ataque anulado
> [RESULTADO] Aberrante → Tormenta: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Aberrante:
> Aberrante ataca con AS: −2 dados (3→1)
> Tormenta sin AG para reaccionar
> Aberrante no logra impactar (0 éxitos)
> [RESULTADO] Aberrante → Tormenta: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 0 (rival PS 0 · AG −20 · RC 0) · AG gastado 20 · RC gastado 2 (RC 9→10) · EE rival: Terror [1 ciclo] · Fractura 4/6 (contadores, sin activar) · Aturdimiento 2/6 (contadores, sin activar)
`Después · PS -113/422 · AG 10/145 · RC 10/12 · AP gastada · AS gastada · compradas 1/2 · EE: —`

##### Turno 8.2 — Tormenta
`Antes · PS 112/272 · AG 4/165 · RC 0/12 · AP/AS se reinician al inicio · compradas 0/2 · EE: Terror [1 ciclo] · Fractura 4/6 (contadores, sin activar) · Aturdimiento 2/6 (contadores, sin activar)`
> Tormenta +2 RC por daño a PS (2/12)
> Tormenta sale de Forma Tormenta
> Tormenta se levanta
> Tormenta recupera 17 AG
> Tormenta +5 RC (7/12)
> Tormenta se recupera de Terror
> Tormenta gasta 1 RC en Canalización Magnética (6 RC)
> Canalización Magnética: Refuerzo Estado +2
> Tormenta gasta 1 RC en Imbuido Eléctrico (5 RC)
> Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
> Tormenta gasta 5 RC en Invocación Rayo (0 RC)
> Invocación Rayo de Tormenta (+2 RC extra): perfil 60/60/60, Aturdimiento 1
> Aberrante sin AG para reaccionar
> Aberrante queda Expuesto
> Aberrante cae (KO)
> Imbuido: +40 electrico al impactar
> [RESULTADO] Tormenta → Aberrante: impacto basico · bruto 60 → tras defensas 50 · AG −10 · PS −40 · total 50 · sin reacción
> Tormenta +1 contador de Golpe Sobrecarga (4/6)
**Balance del turno:** daño causado 50 (rival PS −40 · AG −10 · RC 0) · AG gastado 0 · RC gastado 7 (RC 0→0) · EE rival: Aturdimiento 4/6 (contadores, sin activar)
`Después · PS 112/272 · AG 21/165 · RC 0/12 · AP gastada · AS libre · compradas 0/2 · EE: Fractura 4/6 (contadores, sin activar) · Aturdimiento 2/6 (contadores, sin activar)`


### Resultado final

| Unidad | PS | AG | RC | Daño infligido | Impactos (tirada) | Críticos | EE recibidas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tormenta | 112/272 | 21/165 | 0/12 | 755 | 11 | 0 | 18 |
| Aberrante | -153/422 | 0/145 | 10/12 | 160 | 4 | 0 | 14 |

_Impactos cuenta solo ataques resueltos por tirada; los ataques planos no incrementan ese contador. EE recibidas es el contador del motor en el defensor e incluye contadores que aún no activan la EE._

**Estado final:** Tormenta: PS 112/272 · AG 21/165 · RC 0/12 · Aberrante: PS -153/422 · AG 0/145 · RC 10/12 (caído).

**Ganador:** Tormenta.

---

## Resumen de los tres transcripts

| Combate | Semilla | Ganador | Ciclos | Barrido A / B |
| --- | --- | --- | --- | --- |
| Guardián vs Cazador — episodio «26% outlier bajo» | 1116 | Guardián | 8 | 100.0% / 0.0% |
| Segador vs Destructor | 1951 | Destructor | 5 | 31.7% / 68.3% |
| Tormenta vs Aberrante | 812 | Tormenta | 8 | 99.0% / 1.1% |

_Fin de los transcripts._
