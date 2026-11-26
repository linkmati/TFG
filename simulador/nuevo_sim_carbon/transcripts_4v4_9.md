# Transcripts 4v4 — nueve combates, una clase por combate (Ánima 4 vs AZ8)

Generado: 2026-11-19T17:04:41.428Z
Semilla maestra: `461258952` · semillas por combate declaradas abajo.

Escenario: **4 PJ de la misma clase en Ánima 4 contra 4 amenazas AZ8**, un combate por clase.
El motor es `motor_carbon.js` con el stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`.
Los archivos originales no se modifican: la tabla AZ canónica se sustituye en memoria y la instrumentación de `resolverAtaque`/`resolverAtaqueArea` vive solo en este proceso.

## Configuración común

| Parámetro | Valor |
| --- | --- |
| Formato | 4 PJ vs 4 AZ (4v4) |
| Ánima de los PJ | 4 |
| Nivel de las amenazas | AZ8 (PS 340 · AG 181 · RS 230 · TEC 6 · RC 3) |
| Clases | Cazador, Destructor, Guardián, Cronomante, Futurista, Chamán, Segador, Aberrante, Velocista |
| Arma | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 |
| Economía | 1 AP + 1 AS libres; AP extra 60 AG, AS extra 20 AG, máximo 2 compradas |
| Reacciones | Defensa −20 AG; contraataque −40 AG |
| EE | Umbral 6 contadores |
| Límite | 40 ciclos; al agotarse decide la fracción de PS restante |
| Iniciativa | Re-tirada al inicio de cada ciclo: éxitos de VOL + bono, desempate por seises y, si persiste, moneda justa |
| Focus-fire | El selector de grupo elige al rival vivo con menos PS (orden estable ante empates) |
| AOE | Fix 16: una tirada; circular alcanza a la mitad de las criaturas, otras formas a un tercio (mínimo 1) |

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

### Leyenda

- `>` líneas del log nativo del motor (tiradas, defensas, habilidades, EE, RC).
- `[RESULTADO]` línea de instrumentación: tier, bruto, daño tras defensas, reparto AG/PS, coste de reacción y contraataque.
- `Antes` / `Después`: estado de la unidad y de su objetivo; al final del turno se listan los ocho participantes.
- `[FOCO]`: objetivo elegido, su rango de PS entre los rivales vivos, daño al foco, splash y letales del turno.
- `[ÁREA]`: ataque de área registrado, forma, impactados sobre disponibles y daño total.
- `[ÁREA-1v1]`: ataque marcado como área que el motor resolvió contra un solo objetivo por la ruta 1v1.
- Los logs se transcriben tal cual. Si el motor emite un valor anómalo (p. ej. «NaN arcano» en Tándem del Chamán), se conserva y no se corrige.

---

## Transcript 1/9 — Cazador · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461258969 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 14.5% · media 2.43 ciclos · 0.40 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `cazador@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Cazador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 160 / 9 |
| Recuperación AG / RC por turno | 16 / 2 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| cazador@4#1 | 232 | 160 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| cazador@4#2 | 232 | 160 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| cazador@4#3 | 232 | 160 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| cazador@4#4 | 232 | 160 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 220 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.4 (éx 5, seises 1) → cazador@4#3 (éx 2) → AZ8.3 (éx 2) → AZ8.2 (éx 1, seises 1) → cazador@4#2 (éx 1, seises 1) → AZ8.1 (éx 1) → cazador@4#1 (éx 1) → cazador@4#4 (éx 1) | — | — | 285 | 453 |
| 2 | AZ8.4 (éx 3, seises 2) → AZ8.3 (éx 3, seises 2) → AZ8.2 (éx 3, seises 1) → AZ8.1 (éx 3, seises 1) → cazador@4#2 (éx 2, seises 2) → cazador@4#3 (éx 1, seises 1) → cazador@4#1 (éx 1, seises 1) → cazador@4#4 (éx 1) | 4/8 | igual | 335 | 238 |
| 3 | AZ8.2 (éx 4, seises 1) → AZ8.4 (éx 3, seises 1) → cazador@4#4 (éx 2, seises 1) → AZ8.1 (éx 2, seises 1) → AZ8.3 (éx 2) → cazador@4#3 (éx 2) → cazador@4#1 (éx 2) → cazador@4#2 (éx 0) | 5/8 | cambió | 110 | 237 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.4 (5 éxitos) → cazador@4#3 (2 éxitos) → AZ8.3 (2 éxitos) → AZ8.2 (1 éxitos) → cazador@4#2 (1 éxitos) → AZ8.1 (1 éxitos) → cazador@4#1 (1 éxitos) → cazador@4#4 (1 éxitos)

##### Turno 1.1 — AZ8.4 → cazador@4#1
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cazador@4#1 PS 232/232 · AG 160/160 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> [RESULTADO] AZ8.4 → cazador@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −113 · PS −0 · total 113 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> Defensa desviar de cazador@4#1 (3 vs 3): ataque anulado
> Desvío: AZ8.4 pierde 60 AG
> [RESULTADO] AZ8.4 → cazador@4#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> cazador@4#1 sin AG para reaccionar
> cazador@4#1 queda Expuesto
> cazador@4#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → cazador@4#1: impacto basico · bruto 53 → tras defensas 33 · AG −7 · PS −26 · total 33 · sin reacción
**[FOCO]** cazador@4#1 (rango 1/4) · daño a PS 26 (foco 26 · splash 0) · letales 0
`Después:` PJ cazador@4#1 206/232 · cazador@4#2 232/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — cazador@4#3 → AZ8.1
`Antes:` cazador@4#3 PS 232/232 · AG 160/160 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE — · rango de PS 1/4
> cazador@4#3 recupera 16 AG
> cazador@4#3 +2 RC (5/9)
> cazador@4#3 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.1
> Utilidad Carbono: Fijar Objetivo
> cazador@4#3 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> cazador@4#3 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de cazador@4#3: perfil 30/45/60, Aturdimiento 0, marca 1
> Defensa esquivar de AZ8.1 (4 vs 3): ataque anulado
> [RESULTADO] cazador@4#3 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de cazador@4#3:
> Defensa esquivar de AZ8.1 (3 vs 0): ataque anulado
> [RESULTADO] cazador@4#3 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de cazador@4#3:
> cazador@4#3 ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8.1 (3 vs 1): ataque anulado
> [RESULTADO] cazador@4#3 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ cazador@4#1 206/232 · cazador@4#2 232/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — AZ8.3 → cazador@4#1
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cazador@4#1 PS 206/232 · AG 16/160 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> cazador@4#1 sin AG para reaccionar
> cazador@4#1 queda Expuesto
> cazador@4#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → cazador@4#1: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> cazador@4#1 sin AG para reaccionar
> cazador@4#1 queda Expuesto
> cazador@4#1 queda Moribundo
> cazador@4#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → cazador@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −16 · PS −97 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> cazador@4#1 sin AG para reaccionar
> cazador@4#1 queda Expuesto
> cazador@4#1 cae (KO)
> [RESULTADO] AZ8.3 → cazador@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −16 · PS −97 · total 113 · sin reacción
**[FOCO]** cazador@4#1 (rango 1/4) · daño a PS 206 (foco 206 · splash 0) · letales 1 · overkill 192
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 232/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.4 — AZ8.2 → cazador@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cazador@4#2 PS 232/232 · AG 160/160 · RC 3/9 · EE — · rango de PS 1/3
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Defensa desviar de cazador@4#2 (3 vs 1): ataque anulado
> Desvío: AZ8.2 pierde 60 AG
> cazador@4#2 contraataca (−40 AG)
> [RESULTADO] CONTRATAQUE cazador@4#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.2 → cazador@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de cazador@4#2 (3 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 60 AG
> cazador@4#2 contraataca (−40 AG)
> AZ8.2 resta 4 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE cazador@4#2 → AZ8.2: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.2 → cazador@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**[FOCO]** cazador@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 232/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 285/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.5 — cazador@4#2 → AZ8.2
`Antes:` cazador@4#2 PS 232/232 · AG 40/160 · RC 3/9 · EE —
`Objetivo:` AZ8.2 PS 285/340 · AG 21/181 · RC 3/9 · EE marca 3/6 (contadores, sin activar) · rango de PS 1/4
> cazador@4#2 +2 RC por daño a PS (5/9)
> cazador@4#2 recupera 16 AG
> cazador@4#2 +2 RC (7/9)
> cazador@4#2 gasta 1 RC en Fijar Objetivo (6 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.2
> Utilidad Carbono: Fijar Objetivo
> cazador@4#2 gasta 1 RC en Visión Remota (5 RC)
> Utilidad Carbono: Visión Remota
> cazador@4#2 gasta 3 RC en Ataque Penetrante (2 RC)
> Ataque Penetrante de cazador@4#2: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ8.2 resta 3 éxitos (1 restantes)
> [RESULTADO] cazador@4#2 → AZ8.2: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de cazador@4#2:
> cazador@4#2 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> AZ8.2 sufre Marca (1 ciclo)
> [RESULTADO] cazador@4#2 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de cazador@4#2:
> cazador@4#2 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> [RESULTADO] cazador@4#2 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**[FOCO]** AZ8.2 (rango 1/4) · daño a PS 225 (foco 225 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 232/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 60/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — AZ8.1 → cazador@4#2
`Antes:` AZ8.1 PS 340/340 · AG 121/181 · RC 0/9 · EE marca 1/6 (contadores, sin activar)
`Objetivo:` cazador@4#2 PS 232/232 · AG 16/160 · RC 2/9 · EE — · rango de PS 1/3
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> cazador@4#2 sin AG para reaccionar
> cazador@4#2 queda Expuesto
> cazador@4#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#2: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cazador@4#2 sin AG para reaccionar
> AZ8.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.1 → cazador@4#2: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cazador@4#2 sin AG para reaccionar
> cazador@4#2 queda Expuesto
> cazador@4#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#2: impacto basico · bruto 53 → tras defensas 33 · AG −16 · PS −17 · total 33 · sin reacción
**[FOCO]** cazador@4#2 (rango 1/3) · daño a PS 221 (foco 221 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 11/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 60/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.8 — cazador@4#4 → AZ8.2
`Antes:` cazador@4#4 PS 232/232 · AG 160/160 · RC 3/9 · EE —
`Objetivo:` AZ8.2 PS 60/340 · AG 1/181 · RC 3/9 · EE marca [1 ciclo] · marca 5/6 contadores · rango de PS 1/4
> cazador@4#4 recupera 16 AG
> cazador@4#4 +2 RC (5/9)
> cazador@4#4 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> AZ8.2 ve extendido Marca
> Fijar Objetivo: aplica 1 Marca a AZ8.2
> Utilidad Carbono: Fijar Objetivo
> cazador@4#4 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> cazador@4#4 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de cazador@4#4: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Moribundo
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] cazador@4#4 → AZ8.2: impacto critico · bruto 135 → tras defensas 135 · AG −0 · PS −135 · total 135 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de cazador@4#4:
> AZ8.2 sin AG para reaccionar
> AZ8.2 cae (KO)
> AZ8.2 ve extendido Marca
> [RESULTADO] cazador@4#4 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**[FOCO]** AZ8.2 (rango 1/4) · daño a PS 60 (foco 60 · splash 0) · letales 1 · overkill 185
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 11/232 · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.4 (3 éxitos) → AZ8.3 (3 éxitos) → AZ8.2 (3 éxitos) → AZ8.1 (3 éxitos) → cazador@4#2 (2 éxitos) → cazador@4#3 (1 éxitos) → cazador@4#1 (1 éxitos) → cazador@4#4 (1 éxitos)

##### Turno 2.1 — AZ8.4 → cazador@4#2
`Antes:` AZ8.4 PS 340/340 · AG 101/181 · RC 3/9 · EE —
`Objetivo:` cazador@4#2 PS 11/232 · AG 16/160 · RC 2/9 · EE — · rango de PS 1/3
> AZ8.4 +1 RC por daño a PS (4/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (7/9)
> cazador@4#2 sin AG para reaccionar
> cazador@4#2 queda Expuesto
> cazador@4#2 queda Moribundo
> cazador@4#2 cae (KO)
> [RESULTADO] AZ8.4 → cazador@4#2: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
**[FOCO]** cazador@4#2 (rango 1/3) · daño a PS 11 (foco 11 · splash 0) · letales 1 · overkill 209
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.2 — AZ8.3 → cazador@4#3
`Antes:` AZ8.3 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` cazador@4#3 PS 232/232 · AG 80/160 · RC 0/9 · EE — · rango de PS 1/2
> AZ8.3 +3 RC por daño a PS (6/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> Defensa desviar de cazador@4#3 (4 vs 2): ataque anulado
> Desvío: AZ8.3 pierde 80 AG
> cazador@4#3 contraataca (−40 AG)
> AZ8.3 resta 2 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE cazador@4#3 → AZ8.3: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.3 → cazador@4#3: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> Defensa desviar de cazador@4#3 (3 vs 0): ataque anulado
> Desvío: AZ8.3 pierde 60 AG
> [RESULTADO] AZ8.3 → cazador@4#3: ataque anulado (defensa desviar) · reacción −20 AG
**[FOCO]** cazador@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 232/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 335/340 · AZ8.4 340/340

##### Turno 2.4 — AZ8.1 → cazador@4#3
`Antes:` AZ8.1 PS 340/340 · AG 119/181 · RC 3/9 · EE marca 1/6 (contadores, sin activar)
`Objetivo:` cazador@4#3 PS 232/232 · AG 0/160 · RC 0/9 · EE — · rango de PS 1/2
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> cazador@4#3 sin AG para reaccionar
> cazador@4#3 queda Expuesto
> cazador@4#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −0 · PS −113 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cazador@4#3 sin AG para reaccionar
> cazador@4#3 queda Expuesto
> cazador@4#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#3: impacto basico · bruto 53 → tras defensas 33 · AG −16 · PS −17 · total 33 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cazador@4#3 sin AG para reaccionar
> cazador@4#3 queda Expuesto
> cazador@4#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −16 · PS −97 · total 113 · sin reacción
**[FOCO]** cazador@4#3 (rango 1/2) · daño a PS 227 (foco 227 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 5/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 335/340 · AZ8.4 340/340

##### Turno 2.6 — cazador@4#3 → AZ8.3
`Antes:` cazador@4#3 PS 5/232 · AG 16/160 · RC 0/9 · EE —
`Objetivo:` AZ8.3 PS 335/340 · AG 19/181 · RC 9/9 · EE marca 1/6 (contadores, sin activar) · rango de PS 1/3
> cazador@4#3 +1 RC por daño a PS (1/9)
> cazador@4#3 recupera 16 AG
> cazador@4#3 +2 RC (3/9)
> cazador@4#3 gasta 1 RC en Fijar Objetivo (2 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.3
> Utilidad Carbono: Fijar Objetivo
> cazador@4#3 gasta 1 RC en Visión Remota (1 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de cazador@4#3:
> AZ8.3 sin AG para reaccionar
> AZ8.3 sufre Marca (1 ciclo)
> [RESULTADO] cazador@4#3 → AZ8.3: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de cazador@4#3:
> cazador@4#3 ataca con AS: −2 dados (6→4)
> AZ8.3 sin AG para reaccionar
> [RESULTADO] cazador@4#3 → AZ8.3: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**[FOCO]** AZ8.3 (rango 1/3) · daño a PS 220 (foco 220 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 5/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 115/340 · AZ8.4 340/340

##### Turno 2.8 — cazador@4#4 → AZ8.3
`Antes:` cazador@4#4 PS 232/232 · AG 100/160 · RC 0/9 · EE —
`Objetivo:` AZ8.3 PS 115/340 · AG 19/181 · RC 9/9 · EE marca [1 ciclo] · marca 4/6 contadores · rango de PS 1/3
> cazador@4#4 +2 RC por daño a PS (2/9)
> cazador@4#4 recupera 16 AG
> cazador@4#4 +2 RC (4/9)
> cazador@4#4 gasta 1 RC en Fijar Objetivo (3 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.3
> Utilidad Carbono: Fijar Objetivo
> cazador@4#4 gasta 1 RC en Visión Remota (2 RC)
> Utilidad Carbono: Visión Remota
> Ataque AP de cazador@4#4:
> AZ8.3 sin AG para reaccionar
> AZ8.3 ve extendido Marca
> [RESULTADO] cazador@4#4 → AZ8.3: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de cazador@4#4:
> AZ8.3 sin AG para reaccionar
> Ojo de Rapaz: crítico perfecto, +60 daño
> AZ8.3 queda Moribundo
> AZ8.3 cae (KO)
> AZ8.3 ve extendido Marca
> [RESULTADO] cazador@4#4 → AZ8.3: impacto critico · bruto 195 → tras defensas 170 · AG −0 · PS −170 · total 170 · sin reacción
**[FOCO]** AZ8.3 (rango 1/3) · daño a PS 115 (foco 115 · splash 0) · letales 1 · overkill 165
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 5/232 · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 0/340† · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** AZ8.2 (4 éxitos) → AZ8.4 (3 éxitos) → cazador@4#4 (2 éxitos) → AZ8.1 (2 éxitos) → AZ8.3 (2 éxitos) → cazador@4#3 (2 éxitos) → cazador@4#1 (2 éxitos) → cazador@4#2 (0 éxitos)

##### Turno 3.2 — AZ8.4 → cazador@4#3
`Antes:` AZ8.4 PS 340/340 · AG 119/181 · RC 7/9 · EE —
`Objetivo:` cazador@4#3 PS 5/232 · AG 12/160 · RC 1/9 · EE — · rango de PS 1/2
> AZ8.4 +1 RC por daño a PS (8/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> cazador@4#3 sin AG para reaccionar
> cazador@4#3 queda Expuesto
> cazador@4#3 queda Moribundo
> cazador@4#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → cazador@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> cazador@4#3 sin AG para reaccionar
> cazador@4#3 queda Expuesto
> cazador@4#3 cae (KO)
> [RESULTADO] AZ8.4 → cazador@4#3: impacto basico · bruto 53 → tras defensas 33 · AG −16 · PS −17 · total 33 · sin reacción
**[FOCO]** cazador@4#3 (rango 1/2) · daño a PS 5 (foco 5 · splash 0) · letales 1 · overkill 113
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 0/232† · cazador@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 0/340† · AZ8.3 0/340† · AZ8.4 340/340

##### Turno 3.3 — cazador@4#4 → AZ8.1
`Antes:` cazador@4#4 PS 232/232 · AG 56/160 · RC 2/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 117/181 · RC 8/9 · EE marca 1/6 (contadores, sin activar) · rango de PS 1/2
> cazador@4#4 +2 RC por daño a PS (4/9)
> cazador@4#4 recupera 16 AG
> cazador@4#4 +2 RC (6/9)
> cazador@4#4 gasta 1 RC en Fijar Objetivo (5 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.1
> Utilidad Carbono: Fijar Objetivo
> cazador@4#4 gasta 1 RC en Visión Remota (4 RC)
> Utilidad Carbono: Visión Remota
> cazador@4#4 gasta 3 RC en Ataque Penetrante (1 RC)
> Ataque Penetrante de cazador@4#4: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ8.1 resta 1 éxito (3 restantes)
> [RESULTADO] cazador@4#4 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de cazador@4#4:
> Defensa esquivar de AZ8.1 (3 vs 0): ataque anulado
> [RESULTADO] cazador@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/2) · daño a PS 110 (foco 110 · splash 0) · letales 0
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 0/232† · cazador@4#4 232/232
`Después:` AZ AZ8.1 230/340 · AZ8.2 0/340† · AZ8.3 0/340† · AZ8.4 340/340

##### Turno 3.4 — AZ8.1 → cazador@4#4
`Antes:` AZ8.1 PS 230/340 · AG 77/181 · RC 8/9 · EE marca 4/6 (contadores, sin activar)
`Objetivo:` cazador@4#4 PS 232/232 · AG 12/160 · RC 1/9 · EE — · rango de PS 1/1
> AZ8.1 +3 RC por daño a PS (9/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> cazador@4#4 sin AG para reaccionar
> cazador@4#4 queda Expuesto
> cazador@4#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cazador@4#4 sin AG para reaccionar
> cazador@4#4 queda Expuesto
> cazador@4#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cazador@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −16 · PS −97 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cazador@4#4 sin AG para reaccionar
> cazador@4#4 queda Expuesto
> cazador@4#4 queda Moribundo
> cazador@4#4 cae (KO)
> [RESULTADO] AZ8.1 → cazador@4#4: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
**[FOCO]** cazador@4#4 (rango 1/1) · daño a PS 232 (foco 232 · splash 0) · letales 1 · overkill 186
`Después:` PJ cazador@4#1 0/232† · cazador@4#2 0/232† · cazador@4#3 0/232† · cazador@4#4 0/232†
`Después:` AZ AZ8.1 230/340 · AZ8.2 0/340† · AZ8.3 0/340† · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | cazador@4#1 | 0/232 | 0/160 | 3/9 | 0 | 0 | 0 | 0 |
| PJ | cazador@4#2 | 0/232 | 0/160 | 2/9 | 280 | 5 | 2 | 0 |
| PJ | cazador@4#3 | 0/232 | 0/160 | 1/9 | 225 | 3 | 2 | 0 |
| PJ | cazador@4#4 | 0/232 | 0/160 | 1/9 | 635 | 5 | 5 | 0 |
| AZ | AZ8.1 | 230/340 | 75/181 | 9/9 | 958 | 8 | 2 | 4 |
| AZ | AZ8.2 | 0/340 | 0/181 | 3/9 | 0 | 0 | 0 | 13 |
| AZ | AZ8.3 | 0/340 | 0/181 | 9/9 | 446 | 3 | 1 | 11 |
| AZ | AZ8.4 | 340/340 | 137/181 | 9/9 | 512 | 5 | 1 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 2/4 vivos · PS 41.9%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 6 turnos, 730 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.3 con 335 (45.9%). 2 letales, 350 de overkill, 3 cambios de objetivo (2 forzados por muerte).
- **Focus-fire AZ:** 9 turnos, 928 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: cazador@4#1 con 232 (25.0%). 4 letales, 700 de overkill, 5 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 0 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 4.50 cambios de posición por ciclo; primer actor distinto en 1/2.

---

## Transcript 2/9 — Destructor · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461363698 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 24.5% · media 2.28 ciclos · 0.82 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `destructor@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Destructor (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 282 / 120 / 9 |
| Recuperación AG / RC por turno | 12 / 2 |
| RS total / reparto por tipo | 180 / cortante 20, perforante 20, contundente 20, fuego 20, hielo 20, electrico 20, quimico 20, arcano 20, psiquico 20 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| destructor@4#1 | 282 | 120 | 9 | 180 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| destructor@4#2 | 282 | 120 | 9 | 180 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| destructor@4#3 | 282 | 120 | 9 | 180 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| destructor@4#4 | 282 | 120 | 9 | 180 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 210 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.1 (éx 5, seises 1) → AZ8.4 (éx 4, seises 1) → AZ8.3 (éx 3, seises 2) → AZ8.2 (éx 3, seises 1) → destructor@4#1 (éx 2, seises 1) → destructor@4#3 (éx 2, seises 1) → destructor@4#2 (éx 2) → destructor@4#4 (éx 2) | — | — | 340 | 333 |
| 2 | AZ8.4 (éx 4) → AZ8.3 (éx 3, seises 2) → destructor@4#4 (éx 3, seises 2) → AZ8.1 (éx 3, seises 1) → destructor@4#3 (éx 3) → destructor@4#1 (éx 2, seises 1) → AZ8.2 (éx 2) → destructor@4#2 (éx 1) | 8/8 | cambió | 262 | 513 |
| 3 | AZ8.4 (éx 3, seises 2) → AZ8.3 (éx 3, seises 2) → AZ8.1 (éx 3, seises 1) → destructor@4#3 (éx 2) → destructor@4#1 (éx 1) → AZ8.2 (éx 1) → destructor@4#4 (éx 1) → destructor@4#2 (éx 0) | 5/8 | igual | 0 | 282 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.1 (5 éxitos) → AZ8.4 (4 éxitos) → AZ8.3 (3 éxitos) → AZ8.2 (3 éxitos) → destructor@4#1 (2 éxitos) → destructor@4#3 (2 éxitos) → destructor@4#2 (2 éxitos) → destructor@4#4 (2 éxitos)

##### Turno 1.1 — AZ8.1 → destructor@4#1
`Antes:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` destructor@4#1 PS 282/282 · AG 120/120 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de destructor@4#1 (3 vs 1): ataque anulado
> Desvío: AZ8.1 pierde 60 AG
> destructor@4#1 contraataca (−40 AG)
> Defensa esquivar de AZ8.1 (6 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE destructor@4#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.1 → destructor@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> Defensa desviar de destructor@4#1 (1 vs 0): ataque anulado
> Desvío: AZ8.1 pierde 20 AG
> destructor@4#1 contraataca (−40 AG)
> Defensa esquivar de AZ8.1 (3 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE destructor@4#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.1 → destructor@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> destructor@4#1 sin AG para reaccionar
> destructor@4#1 queda Expuesto
> destructor@4#1 gasta 1 RC en Rabia Descontrolada (2 RC)
> destructor@4#1 cura 40 PS (Rabia Descontrolada) (219/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → destructor@4#1: impacto agravado · bruto 133 → tras defensas 103 · AG −0 · PS −103 · total 103 · sin reacción
**[FOCO]** destructor@4#1 (rango 1/4) · daño a PS 63 (foco 63 · splash 0) · letales 0
`Después:` PJ destructor@4#1 219/282 · destructor@4#2 282/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — AZ8.4 → destructor@4#1
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` destructor@4#1 PS 219/282 · AG 12/120 · RC 2/9 · EE — · rango de PS 1/4
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> destructor@4#1 sin AG para reaccionar
> destructor@4#1 queda Expuesto
> destructor@4#1 gasta 1 RC en Rabia Descontrolada (1 RC)
> destructor@4#1 cura 40 PS (Rabia Descontrolada) (61/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#1: impacto critico · bruto 240 → tras defensas 210 · AG −12 · PS −198 · total 210 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> destructor@4#1 sin AG para reaccionar
> destructor@4#1 queda Expuesto
> destructor@4#1 gasta 1 RC en Rabia Descontrolada (0 RC)
> destructor@4#1 cura 40 PS (Rabia Descontrolada) (90/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#1: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> destructor@4#1 sin AG para reaccionar
> destructor@4#1 queda Expuesto
> destructor@4#1 queda Moribundo
> destructor@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#1: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**[FOCO]** destructor@4#1 (rango 1/4) · daño a PS 219 (foco 219 · splash 0) · letales 1 · overkill 13
`Después:` PJ destructor@4#1 0/282~ · destructor@4#2 282/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — AZ8.3 → destructor@4#1
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` destructor@4#1 PS 0/282 · AG 12/120 · RC 0/9 MORIBUNDO · EE — · rango de PS 1/4
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> destructor@4#1 sin AG para reaccionar
> destructor@4#1 queda Expuesto
> destructor@4#1 cae (KO)
> [RESULTADO] AZ8.3 → destructor@4#1: impacto critico · bruto 240 → tras defensas 210 · AG −12 · PS −198 · total 210 · sin reacción
**[FOCO]** destructor@4#1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 198
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 282/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.4 — AZ8.2 → destructor@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` destructor@4#2 PS 282/282 · AG 120/120 · RC 3/9 · EE — · rango de PS 1/3
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> destructor@4#2 queda Expuesto
> destructor@4#2 gasta 1 RC en Rabia Descontrolada (2 RC)
> destructor@4#2 cura 3 PS (Rabia Descontrolada) (282/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#2: impacto agravado · bruto 133 → tras defensas 103 · AG −100 · PS −3 · total 103 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> destructor@4#2 sin AG para reaccionar
> destructor@4#2 queda Expuesto
> destructor@4#2 gasta 1 RC en Rabia Descontrolada (1 RC)
> destructor@4#2 cura 11 PS (Rabia Descontrolada) (282/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#2: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> destructor@4#2 sin AG para reaccionar
> destructor@4#2 queda Expuesto
> destructor@4#2 gasta 1 RC en Rabia Descontrolada (0 RC)
> destructor@4#2 cura 40 PS (Rabia Descontrolada) (231/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#2: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**[FOCO]** destructor@4#2 (rango 1/3) · daño a PS 51 (foco 51 · splash 0) · letales 0
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 231/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — destructor@4#3 → AZ8.1
`Antes:` destructor@4#3 PS 282/282 · AG 120/120 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 41/181 · RC 3/9 · EE — · rango de PS 1/4
> destructor@4#3 recupera 12 AG
> destructor@4#3 +2 RC (5/9)
> destructor@4#3 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de destructor@4#3:
> AZ8.1 resta 2 éxitos (1 restantes)
> Imbuido: +50 perforante al impactar
> [RESULTADO] destructor@4#3 → AZ8.1: impacto basico · bruto 30 → tras defensas 30 · AG −0 · PS −30 · total 30 · reacción −20 AG
> destructor@4#3 gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de destructor@4#3: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> destructor@4#3 ataca con AS: −2 dados (6→4)
> Defensa rebatir de AZ8.1 (2 vs 1): ataque anulado
> Rebate: destructor@4#3 pierde 40 AG
> [RESULTADO] destructor@4#3 → AZ8.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> destructor@4#3 gasta 1 RC en Arremetida Imparable (0 RC)
> Arremetida Imparable de destructor@4#3: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ8.1 sin AG para reaccionar
> Ira acumulada: 2 cargas → +30 daño
> [RESULTADO] destructor@4#3 → AZ8.1: impacto agravado · bruto 105 → tras defensas 80 · AG −0 · PS −80 · total 80 · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 110 (foco 110 · splash 0) · letales 0
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 231/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 230/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.7 — destructor@4#2 → AZ8.1
`Antes:` destructor@4#2 PS 231/282 · AG 12/120 · RC 0/9 · EE —
`Objetivo:` AZ8.1 PS 230/340 · AG 1/181 · RC 3/9 · EE herida 4/6 (contadores, sin activar) · rango de PS 1/4
> destructor@4#2 recupera 12 AG
> destructor@4#2 +2 RC (2/9)
> destructor@4#2 gasta 1 RC en Golpe Devastador (1 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de destructor@4#2:
> AZ8.1 sin AG para reaccionar
> Ira acumulada: 3 cargas → +45 daño
> Imbuido: +50 perforante al impactar
> AZ8.1 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] destructor@4#2 → AZ8.1: impacto agravado · bruto 120 → tras defensas 120 · AG −0 · PS −120 · total 120 · sin reacción
> Ataque AS de destructor@4#2:
> destructor@4#2 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> Ira acumulada: 2 cargas → +30 daño
> [RESULTADO] destructor@4#2 → AZ8.1: impacto agravado · bruto 105 → tras defensas 100 · AG −0 · PS −100 · total 100 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 220 (foco 220 · splash 0) · letales 0
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 231/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 10/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.8 — destructor@4#4 → AZ8.1
`Antes:` destructor@4#4 PS 282/282 · AG 120/120 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 10/340 · AG 1/181 · RC 3/9 · EE herida [1 ciclo] · herida 3/6 contadores · rango de PS 1/4
> destructor@4#4 recupera 12 AG
> destructor@4#4 +2 RC (5/9)
> destructor@4#4 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de destructor@4#4:
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Moribundo
> AZ8.1 cae (KO)
> Imbuido: +50 perforante al impactar
> AZ8.1 ve extendido Vulnerabilidad (Herida)
> [RESULTADO] destructor@4#4 → AZ8.1: impacto critico · bruto 135 → tras defensas 155 · AG −0 · PS −155 · total 155 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 10 (foco 10 · splash 0) · letales 1 · overkill 145
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 231/282 · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.4 (4 éxitos) → AZ8.3 (3 éxitos) → destructor@4#4 (3 éxitos) → AZ8.1 (3 éxitos) → destructor@4#3 (3 éxitos) → destructor@4#1 (2 éxitos) → AZ8.2 (2 éxitos) → destructor@4#2 (1 éxitos)

##### Turno 2.1 — AZ8.4 → destructor@4#2
`Antes:` AZ8.4 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` destructor@4#2 PS 231/282 · AG 24/120 · RC 1/9 · EE — · rango de PS 1/3
> AZ8.4 +3 RC por daño a PS (6/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> destructor@4#2 queda Expuesto
> destructor@4#2 gasta 1 RC en Rabia Descontrolada (0 RC)
> destructor@4#2 cura 40 PS (Rabia Descontrolada) (65/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#2: impacto critico · bruto 240 → tras defensas 210 · AG −4 · PS −206 · total 210 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> destructor@4#2 sin AG para reaccionar
> destructor@4#2 queda Expuesto
> destructor@4#2 queda Moribundo
> destructor@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#2: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> destructor@4#2 sin AG para reaccionar
> destructor@4#2 queda Expuesto
> destructor@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#2: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
**[FOCO]** destructor@4#2 (rango 1/3) · daño a PS 231 (foco 231 · splash 0) · letales 1 · overkill 38
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282~ · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.2 — AZ8.3 → destructor@4#2
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 3/9 · EE —
`Objetivo:` destructor@4#2 PS 0/282 · AG 12/120 · RC 0/9 MORIBUNDO · EE — · rango de PS 1/3
> AZ8.3 +1 RC por daño a PS (4/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (7/9)
> destructor@4#2 sin AG para reaccionar
> destructor@4#2 queda Expuesto
> destructor@4#2 cae (KO)
> [RESULTADO] AZ8.3 → destructor@4#2: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**[FOCO]** destructor@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 91
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.3 — destructor@4#4 → AZ8.2
`Antes:` destructor@4#4 PS 282/282 · AG 120/120 · RC 4/9 · EE —
`Objetivo:` AZ8.2 PS 340/340 · AG 161/181 · RC 3/9 · EE — · rango de PS 1/3
> destructor@4#4 +2 RC por daño a PS (6/9)
> destructor@4#4 recupera 12 AG
> destructor@4#4 +2 RC (8/9)
> destructor@4#4 gasta 1 RC en Golpe Devastador (7 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de destructor@4#4:
> AZ8.2 resta 2 éxitos (2 restantes)
> Ira acumulada: 2 cargas → +30 daño
> Imbuido: +50 perforante al impactar
> [RESULTADO] destructor@4#4 → AZ8.2: impacto agravado · bruto 105 → tras defensas 105 · AG −0 · PS −105 · total 105 · reacción −20 AG
> destructor@4#4 gasta 3 RC en Palmada Sónica (4 RC)
> Palmada Sónica de destructor@4#4: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> destructor@4#4 ataca con AS: −2 dados (6→4)
> Ira acumulada: 2 cargas → +30 daño
> [RESULTADO] destructor@4#4 → AZ8.2: impacto agravado · bruto 110 → tras defensas 84 · AG −84 · PS −0 · total 84 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> destructor@4#4 gasta 3 RC en Pisotón Sísmico (1 RC)
> Pisotón Sísmico de destructor@4#4: perfil 40/60/20, Aturdimiento 0
> Defensa rebatir de AZ8.2 (6 vs 4): ataque anulado
> Rebate: destructor@4#4 pierde 120 AG
> [RESULTADO] destructor@4#4 → AZ8.2: ataque anulado (defensa rebatir) · reacción −20 AG
**[ÁREA-1v1]** 2 ataques marcados como área resueltos contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 105 (foco 105 · splash 0) · letales 0
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 235/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.5 — destructor@4#3 → AZ8.2
`Antes:` destructor@4#3 PS 282/282 · AG 20/120 · RC 0/9 · EE —
`Objetivo:` AZ8.2 PS 235/340 · AG 17/181 · RC 3/9 · EE herida 4/6 (contadores, sin activar) · aturdimiento 1/6 (contadores, sin activar) · rango de PS 1/3
> destructor@4#3 +3 RC por daño a PS (3/9)
> destructor@4#3 recupera 12 AG
> destructor@4#3 +2 RC (5/9)
> destructor@4#3 gasta 1 RC en Golpe Devastador (4 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8.2
> Utilidad Carbono: Golpe Devastador
> Ataque AP de destructor@4#3:
> AZ8.2 sin AG para reaccionar
> Imbuido: +50 perforante al impactar
> AZ8.2 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] destructor@4#3 → AZ8.2: impacto basico · bruto 30 → tras defensas 30 · AG −0 · PS −30 · total 30 · sin reacción
> destructor@4#3 gasta 3 RC en Palmada Sónica (1 RC)
> Palmada Sónica de destructor@4#3: perfil 50/30/20, Aturdimiento 0, aturdimiento 1
> destructor@4#3 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> Ira acumulada: 3 cargas → +45 daño
> AZ8.2 queda Expuesto
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] destructor@4#3 → AZ8.2: impacto agravado · bruto 125 → tras defensas 119 · AG −17 · PS −102 · total 119 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de destructor@4#3:
> destructor@4#3 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> [RESULTADO] destructor@4#3 → AZ8.2: impacto basico · bruto 30 → tras defensas 25 · AG −0 · PS −25 · total 25 · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 157 (foco 157 · splash 0) · letales 0
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 282/282 · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 78/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.7 — AZ8.2 → destructor@4#3
`Antes:` AZ8.2 PS 78/340 · AG 18/181 · RC 3/9 · EE herida [1 ciclo] · herida 2/6 contadores · aturdimiento 2/6 (contadores, sin activar)
`Objetivo:` destructor@4#3 PS 282/282 · AG 12/120 · RC 1/9 · EE — · rango de PS 1/2
> AZ8.2 +3 RC por daño a PS (6/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> AZ8.2 se recupera de Vulnerabilidad (Herida)
> destructor@4#3 sin AG para reaccionar
> destructor@4#3 queda Expuesto
> destructor@4#3 gasta 1 RC en Rabia Descontrolada (0 RC)
> destructor@4#3 cura 40 PS (Rabia Descontrolada) (124/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#3: impacto critico · bruto 240 → tras defensas 210 · AG −12 · PS −198 · total 210 · sin reacción
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> destructor@4#3 sin AG para reaccionar
> destructor@4#3 queda Expuesto
> destructor@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#3: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> destructor@4#3 sin AG para reaccionar
> destructor@4#3 queda Expuesto
> destructor@4#3 queda Moribundo
> destructor@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#3: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**[FOCO]** destructor@4#3 (rango 1/2) · daño a PS 282 (foco 282 · splash 0) · letales 1 · overkill 70
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 0/282~ · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 78/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** AZ8.4 (3 éxitos) → AZ8.3 (3 éxitos) → AZ8.1 (3 éxitos) → destructor@4#3 (2 éxitos) → destructor@4#1 (1 éxitos) → AZ8.2 (1 éxitos) → destructor@4#4 (1 éxitos) → destructor@4#2 (0 éxitos)

##### Turno 3.1 — AZ8.4 → destructor@4#3
`Antes:` AZ8.4 PS 340/340 · AG 159/181 · RC 9/9 · EE —
`Objetivo:` destructor@4#3 PS 0/282 · AG 12/120 · RC 0/9 MORIBUNDO · EE — · rango de PS 1/2
> AZ8.4 +3 RC por daño a PS (9/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> destructor@4#3 sin AG para reaccionar
> destructor@4#3 queda Expuesto
> destructor@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → destructor@4#3: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> destructor@4#3 sin AG para reaccionar
> AZ8.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.4 → destructor@4#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> destructor@4#3 sin AG para reaccionar
> destructor@4#3 queda Expuesto
> destructor@4#3 cae (KO)
> [RESULTADO] AZ8.4 → destructor@4#3: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**[FOCO]** destructor@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 102
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 0/282† · destructor@4#4 282/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 78/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.2 — AZ8.3 → destructor@4#4
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 7/9 · EE —
`Objetivo:` destructor@4#4 PS 282/282 · AG 0/120 · RC 1/9 · EE — · rango de PS 1/1
> AZ8.3 +1 RC por daño a PS (8/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> destructor@4#4 sin AG para reaccionar
> destructor@4#4 queda Expuesto
> destructor@4#4 gasta 1 RC en Rabia Descontrolada (0 RC)
> destructor@4#4 cura 40 PS (Rabia Descontrolada) (112/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> destructor@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → destructor@4#4: impacto critico · bruto 240 → tras defensas 210 · AG −0 · PS −210 · total 210 · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> destructor@4#4 sin AG para reaccionar
> destructor@4#4 queda Expuesto
> destructor@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → destructor@4#4: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> destructor@4#4 sin AG para reaccionar
> destructor@4#4 queda Expuesto
> destructor@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → destructor@4#4: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
**[FOCO]** destructor@4#4 (rango 1/1) · daño a PS 272 (foco 272 · splash 0) · letales 0
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 0/282† · destructor@4#4 10/282
`Después:` AZ AZ8.1 0/340† · AZ8.2 78/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.6 — AZ8.2 → destructor@4#4
`Antes:` AZ8.2 PS 78/340 · AG 16/181 · RC 9/9 · EE herida 2/6 (contadores, sin activar) · aturdimiento 2/6 (contadores, sin activar)
`Objetivo:` destructor@4#4 PS 10/282 · AG 12/120 · RC 0/9 · EE — · rango de PS 1/1
> AZ8.2 +3 RC por daño a PS (9/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> destructor@4#4 sin AG para reaccionar
> destructor@4#4 queda Expuesto
> destructor@4#4 queda Moribundo
> destructor@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#4: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> destructor@4#4 sin AG para reaccionar
> destructor@4#4 queda Expuesto
> destructor@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → destructor@4#4: impacto basico · bruto 53 → tras defensas 23 · AG −12 · PS −11 · total 23 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> destructor@4#4 sin AG para reaccionar
> destructor@4#4 queda Expuesto
> destructor@4#4 cae (KO)
> [RESULTADO] AZ8.2 → destructor@4#4: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**[FOCO]** destructor@4#4 (rango 1/1) · daño a PS 10 (foco 10 · splash 0) · letales 1 · overkill 183
`Después:` PJ destructor@4#1 0/282† · destructor@4#2 0/282† · destructor@4#3 0/282† · destructor@4#4 0/282†
`Después:` AZ AZ8.1 0/340† · AZ8.2 78/340 · AZ8.3 340/340 · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | destructor@4#1 | 0/282 | 0/120 | 0/9 | 0 | 0 | 0 | 0 |
| PJ | destructor@4#2 | 0/282 | 0/120 | 0/9 | 220 | 2 | 0 | 0 |
| PJ | destructor@4#3 | 0/282 | 0/120 | 0/9 | 284 | 5 | 0 | 0 |
| PJ | destructor@4#4 | 0/282 | 0/120 | 0/9 | 344 | 3 | 1 | 0 |
| AZ | AZ8.1 | 0/340 | 0/181 | 3/9 | 103 | 1 | 0 | 11 |
| AZ | AZ8.2 | 78/340 | 14/181 | 9/9 | 874 | 9 | 1 | 9 |
| AZ | AZ8.3 | 340/340 | 161/181 | 9/9 | 649 | 5 | 2 | 0 |
| AZ | AZ8.4 | 340/340 | 157/181 | 9/9 | 798 | 8 | 2 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 3/4 vivos · PS 55.7%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 5 turnos, 602 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.1 con 340 (56.5%). 1 letal, 145 de overkill, 2 cambios de objetivo (1 forzado por muerte).
- **Focus-fire AZ:** 10 turnos, 1128 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: destructor@4#1 con 282 (25.0%). 4 letales, 695 de overkill, 6 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 4 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 6.50 cambios de posición por ciclo; primer actor distinto en 1/2.

---

## Transcript 3/9 — Guardián · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461468427 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 11.0% · media 2.67 ciclos · 0.28 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `guardian@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Guardián (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 1 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| guardian@4#1 | 232 | 140 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| guardian@4#2 | 232 | 140 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| guardian@4#3 | 232 | 140 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| guardian@4#4 | 232 | 140 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 220 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | guardian@4#3 (éx 4, bono 1) → guardian@4#4 (éx 4, bono 1) → AZ8.3 (éx 3, seises 1) → AZ8.1 (éx 3, seises 1) → guardian@4#2 (éx 3, seises 1, bono 1) → AZ8.2 (éx 3, seises 1) → AZ8.4 (éx 2, seises 1) → guardian@4#1 (éx 1, bono 1) | — | — | 135 | 463 |
| 2 | guardian@4#3 (éx 4, seises 1, bono 1) → AZ8.2 (éx 3, seises 2) → guardian@4#2 (éx 3, seises 1, bono 1) → guardian@4#1 (éx 3, seises 1, bono 1) → AZ8.3 (éx 3, seises 1) → guardian@4#4 (éx 3, bono 1) → AZ8.4 (éx 2, seises 1) → AZ8.1 (éx 1) | 6/8 | igual | 205 | 233 |
| 3 | AZ8.3 (éx 5, seises 4) → AZ8.4 (éx 4, seises 2) → guardian@4#2 (éx 4, seises 2, bono 1) → AZ8.1 (éx 3, seises 1) → AZ8.2 (éx 2, seises 1) → guardian@4#1 (éx 2, seises 1, bono 1) → guardian@4#4 (éx 2, bono 1) → guardian@4#3 (éx 2, bono 1) | 7/8 | cambió | 0 | 232 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** guardian@4#3 (4 éxitos) → guardian@4#4 (4 éxitos) → AZ8.3 (3 éxitos) → AZ8.1 (3 éxitos) → guardian@4#2 (3 éxitos) → AZ8.2 (3 éxitos) → AZ8.4 (2 éxitos) → guardian@4#1 (1 éxitos)

##### Turno 1.1 — guardian@4#3 → AZ8.1
`Antes:` guardian@4#3 PS 232/232 · AG 140/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE — · rango de PS 1/4
> guardian@4#3 recupera 14 AG
> guardian@4#3 +1 RC (4/9)
> guardian@4#3 gasta 1 RC en Bendición (3 RC)
> Bendición: guardian@4#3 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de guardian@4#3:
> Choque de FUE: guardian@4#3 es derribado
> Defensa esquivar de AZ8.1 (2 vs 2): ataque anulado
> [RESULTADO] guardian@4#3 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de guardian@4#3:
> AZ8.1 resta 2 éxitos (1 restantes)
> [RESULTADO] guardian@4#3 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de guardian@4#3:
> guardian@4#3 ataca con AS: −2 dados (6→4)
> AZ8.1 resta 2 éxitos (1 restantes)
> [RESULTADO] guardian@4#3 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 10 (foco 10 · splash 0) · letales 0
`Después:` PJ guardian@4#1 232/232 · guardian@4#2 232/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 330/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — guardian@4#4 → AZ8.1
`Antes:` guardian@4#4 PS 232/232 · AG 140/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 330/340 · AG 121/181 · RC 0/9 · EE debilidad 2/6 (contadores, sin activar) · rango de PS 1/4
> guardian@4#4 recupera 14 AG
> guardian@4#4 +1 RC (4/9)
> guardian@4#4 gasta 1 RC en Bendición (3 RC)
> Bendición: guardian@4#4 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de guardian@4#4:
> AZ8.1 resta 3 éxitos (1 restantes)
> [RESULTADO] guardian@4#4 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de guardian@4#4:
> Defensa esquivar de AZ8.1 (3 vs 3): ataque anulado
> [RESULTADO] guardian@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de guardian@4#4:
> guardian@4#4 ataca con AS: −2 dados (6→4)
> Choque de FUE: guardian@4#4 es derribado
> Defensa esquivar de AZ8.1 (2 vs 2): ataque anulado
> [RESULTADO] guardian@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 5 (foco 5 · splash 0) · letales 0
`Después:` PJ guardian@4#1 232/232 · guardian@4#2 232/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 325/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — AZ8.3 → guardian@4#1
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` guardian@4#1 PS 232/232 · AG 140/140 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> [RESULTADO] AZ8.3 → guardian@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −113 · PS −0 · total 113 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> guardian@4#1 sin AG para reaccionar
> guardian@4#1 queda Expuesto
> guardian@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → guardian@4#1: impacto critico · bruto 240 → tras defensas 220 · AG −7 · PS −213 · total 220 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> guardian@4#1 sin AG para reaccionar
> guardian@4#1 queda Expuesto
> guardian@4#1 queda Moribundo
> guardian@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → guardian@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**[FOCO]** guardian@4#1 (rango 1/4) · daño a PS 232 (foco 232 · splash 0) · letales 1 · overkill 94
`Después:` PJ guardian@4#1 0/232~ · guardian@4#2 232/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 325/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.4 — AZ8.1 → guardian@4#1
`Antes:` AZ8.1 PS 325/340 · AG 61/181 · RC 0/9 · EE debilidad 3/6 (contadores, sin activar)
`Objetivo:` guardian@4#1 PS 0/232 · AG 14/140 · RC 3/9 MORIBUNDO · EE — · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> guardian@4#1 sin AG para reaccionar
> guardian@4#1 queda Expuesto
> guardian@4#1 cae (KO)
> [RESULTADO] AZ8.1 → guardian@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**[FOCO]** guardian@4#1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 99
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 232/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 325/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.5 — guardian@4#2 → AZ8.1
`Antes:` guardian@4#2 PS 232/232 · AG 140/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 325/340 · AG 79/181 · RC 3/9 · EE debilidad 3/6 (contadores, sin activar) · rango de PS 1/4
> guardian@4#2 recupera 14 AG
> guardian@4#2 +1 RC (4/9)
> guardian@4#2 gasta 1 RC en Bendición (3 RC)
> Bendición: guardian@4#2 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de guardian@4#2:
> AZ8.1 resta 2 éxitos (1 restantes)
> [RESULTADO] guardian@4#2 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de guardian@4#2:
> AZ8.1 sufre Debilidad (1 ciclo)
> [RESULTADO] guardian@4#2 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de guardian@4#2:
> guardian@4#2 ataca con AS: −2 dados (6→4)
> AZ8.1 resta 2 éxitos (1 restantes)
> [RESULTADO] guardian@4#2 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 120 (foco 120 · splash 0) · letales 0
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 232/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 205/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — AZ8.2 → guardian@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` guardian@4#2 PS 232/232 · AG 60/140 · RC 3/9 · EE — · rango de PS 1/3
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> guardian@4#2: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.2 → guardian@4#2: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (113 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de guardian@4#2 (5 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 100 AG
> [RESULTADO] AZ8.2 → guardian@4#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de guardian@4#2 (4 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 80 AG
> [RESULTADO] AZ8.2 → guardian@4#2: ataque anulado (defensa desviar) · reacción −20 AG
**[FOCO]** guardian@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 232/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 205/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.7 — AZ8.4 → guardian@4#2
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` guardian@4#2 PS 232/232 · AG 0/140 · RC 3/9 · EE — · rango de PS 1/3
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> guardian@4#2 sin AG para reaccionar
> guardian@4#2 queda Expuesto
> guardian@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → guardian@4#2: impacto agravado · bruto 133 → tras defensas 113 · AG −0 · PS −113 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> guardian@4#2 sin AG para reaccionar
> guardian@4#2 queda Expuesto
> guardian@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → guardian@4#2: impacto basico · bruto 53 → tras defensas 33 · AG −14 · PS −19 · total 33 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> guardian@4#2 sin AG para reaccionar
> guardian@4#2 queda Expuesto
> guardian@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → guardian@4#2: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**[FOCO]** guardian@4#2 (rango 1/3) · daño a PS 231 (foco 231 · splash 0) · letales 0
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 1/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 205/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** guardian@4#3 (4 éxitos) → AZ8.2 (3 éxitos) → guardian@4#2 (3 éxitos) → guardian@4#1 (3 éxitos) → AZ8.3 (3 éxitos) → guardian@4#4 (3 éxitos) → AZ8.4 (2 éxitos) → AZ8.1 (1 éxitos)

##### Turno 2.1 — guardian@4#3 → AZ8.1
`Antes:` guardian@4#3 PS 232/232 · AG 60/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 205/340 · AG 19/181 · RC 3/9 · EE debilidad [1 ciclo] · debilidad 1/6 contadores · rango de PS 1/4
> guardian@4#3 +2 RC por daño a PS (5/9)
> guardian@4#3 se levanta
> guardian@4#3 recupera 14 AG
> guardian@4#3 +1 RC (6/9)
> guardian@4#3 gasta 1 RC en Fronteras del Edén (5 RC)
> guardian@4#3 recupera 14 AG (Fronteras del Edén (réplica)) (88/140)
> Fronteras del Edén: replica 14 AG recuperados por guardian@4#3
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de guardian@4#3:
> AZ8.1 sin AG para reaccionar
> [RESULTADO] guardian@4#3 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de guardian@4#3:
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Moribundo
> AZ8.1 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> AZ8.1 ve extendido Debilidad
> [RESULTADO] guardian@4#3 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de guardian@4#3:
> guardian@4#3 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> [RESULTADO] guardian@4#3 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 205 (foco 205 · splash 0) · letales 1 · overkill 65
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 1/232 · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 0/340~ · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.2 — AZ8.2 → guardian@4#2
`Antes:` AZ8.2 PS 340/340 · AG 0/181 · RC 3/9 · EE —
`Objetivo:` guardian@4#2 PS 1/232 · AG 14/140 · RC 3/9 · EE — · rango de PS 1/3
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (6/9)
> guardian@4#2 sin AG para reaccionar
> guardian@4#2 queda Expuesto
> guardian@4#2 queda Moribundo
> guardian@4#2 muere
> [RESULTADO] AZ8.2 → guardian@4#2: impacto critico · bruto 240 → tras defensas 220 · AG −14 · PS −206 · total 220 · sin reacción
**[FOCO]** guardian@4#2 (rango 1/3) · daño a PS 1 (foco 1 · splash 0) · letales 1 · overkill 219
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 232/232 · guardian@4#4 232/232
`Después:` AZ AZ8.1 0/340~ · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.5 — AZ8.3 → guardian@4#3
`Antes:` AZ8.3 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` guardian@4#3 PS 232/232 · AG 8/140 · RC 5/9 · EE — · rango de PS 1/2
> AZ8.3 +2 RC por daño a PS (5/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (8/9)
> guardian@4#3 sin AG para reaccionar
> guardian@4#3: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.3 → guardian@4#3: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (220 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> guardian@4#3 sin AG para reaccionar
> guardian@4#3 queda Expuesto
> guardian@4#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → guardian@4#3: impacto critico · bruto 240 → tras defensas 220 · AG −8 · PS −212 · total 220 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> guardian@4#3 sin AG para reaccionar
> guardian@4#3 queda Expuesto
> guardian@4#3 queda Moribundo
> guardian@4#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → guardian@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**[FOCO]** guardian@4#3 (rango 1/2) · daño a PS 232 (foco 232 · splash 0) · letales 1 · overkill 93
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 0/232~ · guardian@4#4 232/232
`Después:` AZ AZ8.1 0/340~ · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.6 — guardian@4#4 → AZ8.1
`Antes:` guardian@4#4 PS 232/232 · AG 60/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 0/340 · AG 18/181 · RC 3/9 MORIBUNDO · EE debilidad [2 ciclos] · debilidad 2/6 contadores · rango de PS 1/4
> guardian@4#4 +1 RC por daño a PS (4/9)
> guardian@4#4 se levanta
> guardian@4#4 recupera 14 AG
> guardian@4#4 +1 RC (5/9)
> guardian@4#4 gasta 1 RC en Fronteras del Edén (4 RC)
> guardian@4#4 recupera 14 AG (Fronteras del Edén (réplica)) (88/140)
> Fronteras del Edén: replica 14 AG recuperados por guardian@4#4
> Utilidad Carbono: Fronteras del Edén
> Ataque AP de guardian@4#4:
> AZ8.1 sin AG para reaccionar
> [RESULTADO] guardian@4#4 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de guardian@4#4:
> AZ8.1 sin AG para reaccionar
> AZ8.1 cae (KO)
> AZ8.1 ve extendido Debilidad
> [RESULTADO] guardian@4#4 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 160
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 0/232~ · guardian@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.7 — AZ8.4 → guardian@4#3
`Antes:` AZ8.4 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` guardian@4#3 PS 0/232 · AG 14/140 · RC 5/9 MORIBUNDO · EE — · rango de PS 1/2
> AZ8.4 +3 RC por daño a PS (6/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> guardian@4#3 sin AG para reaccionar
> guardian@4#3 queda Expuesto
> guardian@4#3 muere
> [RESULTADO] AZ8.4 → guardian@4#3: impacto critico · bruto 240 → tras defensas 220 · AG −14 · PS −206 · total 220 · sin reacción
**[FOCO]** guardian@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 206
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 0/232† · guardian@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** AZ8.3 (5 éxitos) → AZ8.4 (4 éxitos) → guardian@4#2 (4 éxitos) → AZ8.1 (3 éxitos) → AZ8.2 (2 éxitos) → guardian@4#1 (2 éxitos) → guardian@4#4 (2 éxitos) → guardian@4#3 (2 éxitos)

##### Turno 3.1 — AZ8.3 → guardian@4#4
`Antes:` AZ8.3 PS 340/340 · AG 159/181 · RC 8/9 · EE —
`Objetivo:` guardian@4#4 PS 232/232 · AG 28/140 · RC 4/9 · EE — · rango de PS 1/1
> AZ8.3 +2 RC por daño a PS (9/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> Defensa desviar de guardian@4#4 (4 vs 3): ataque anulado
> Desvío: AZ8.3 pierde 80 AG
> [RESULTADO] AZ8.3 → guardian@4#4: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> guardian@4#4 sin AG para reaccionar
> guardian@4#4: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.3 → guardian@4#4: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (113 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> guardian@4#4 sin AG para reaccionar
> guardian@4#4 queda Expuesto
> guardian@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → guardian@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −8 · PS −105 · total 113 · sin reacción
**[FOCO]** guardian@4#4 (rango 1/1) · daño a PS 105 (foco 105 · splash 0) · letales 0
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 0/232† · guardian@4#4 127/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.2 — AZ8.4 → guardian@4#4
`Antes:` AZ8.4 PS 340/340 · AG 179/181 · RC 9/9 · EE —
`Objetivo:` guardian@4#4 PS 127/232 · AG 14/140 · RC 4/9 · EE — · rango de PS 1/1
> AZ8.4 +1 RC por daño a PS (9/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> guardian@4#4 sin AG para reaccionar
> guardian@4#4 queda Expuesto
> guardian@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → guardian@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> guardian@4#4 sin AG para reaccionar
> guardian@4#4 queda Expuesto
> guardian@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → guardian@4#4: impacto basico · bruto 53 → tras defensas 33 · AG −14 · PS −19 · total 33 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> guardian@4#4 sin AG para reaccionar
> guardian@4#4 queda Expuesto
> guardian@4#4 queda Moribundo
> guardian@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → guardian@4#4: impacto basico · bruto 53 → tras defensas 33 · AG −14 · PS −19 · total 33 · sin reacción
**[FOCO]** guardian@4#4 (rango 1/1) · daño a PS 127 (foco 127 · splash 0) · letales 1 · overkill 24
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 0/232† · guardian@4#4 0/232~
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.5 — AZ8.2 → guardian@4#4
`Antes:` AZ8.2 PS 340/340 · AG 18/181 · RC 6/9 · EE —
`Objetivo:` guardian@4#4 PS 0/232 · AG 14/140 · RC 4/9 MORIBUNDO · EE — · rango de PS 1/1
> AZ8.2 +1 RC por daño a PS (7/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> guardian@4#4 sin AG para reaccionar
> guardian@4#4 queda Expuesto
> guardian@4#4 cae (KO)
> [RESULTADO] AZ8.2 → guardian@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**[FOCO]** guardian@4#4 (rango 1/1) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 99
`Después:` PJ guardian@4#1 0/232† · guardian@4#2 0/232† · guardian@4#3 0/232† · guardian@4#4 0/232†
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | guardian@4#1 | 0/232 | 0/140 | 3/9 | 0 | 0 | 0 | 0 |
| PJ | guardian@4#2 | 0/232 | 0/140 | 3/9 | 120 | 3 | 1 | 0 |
| PJ | guardian@4#3 | 0/232 | 0/140 | 5/9 | 280 | 5 | 2 | 0 |
| PJ | guardian@4#4 | 0/232 | 0/140 | 4/9 | 165 | 3 | 1 | 0 |
| AZ | AZ8.1 | 0/340 | 0/181 | 3/9 | 113 | 1 | 0 | 11 |
| AZ | AZ8.2 | 340/340 | 36/181 | 9/9 | 333 | 3 | 1 | 0 |
| AZ | AZ8.3 | 340/340 | 77/181 | 9/9 | 892 | 8 | 3 | 0 |
| AZ | AZ8.4 | 340/340 | 161/181 | 9/9 | 658 | 7 | 1 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 3/4 vivos · PS 75.0%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 5 turnos, 340 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.1 con 340 (100.0%). 1 letal, 225 de overkill, 0 cambios de objetivo (0 forzados por muerte).
- **Focus-fire AZ:** 10 turnos, 928 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: guardian@4#1 con 232 (25.0%). 4 letales, 834 de overkill, 5 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 0 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 6.50 cambios de posición por ciclo; primer actor distinto en 1/2.

---

## Transcript 4/9 — Cronomante · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461573156 · **Duración:** 2 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 11.5% · media 2.06 ciclos · 0.23 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `cronomante@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Cronomante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 132 / 160 / 12 |
| Recuperación AG / RC por turno | 16 / 4 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| cronomante@4#1 | 132 | 160 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| cronomante@4#2 | 132 | 160 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| cronomante@4#3 | 132 | 160 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| cronomante@4#4 | 132 | 160 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 226 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.4 (éx 3, seises 1) → AZ8.1 (éx 2, seises 1) → AZ8.2 (éx 2) → AZ8.3 (éx 2) → cronomante@4#3 (éx 1, seises 1) → cronomante@4#1 (éx 1, seises 1) → cronomante@4#4 (éx 1) → cronomante@4#2 (éx 1) | — | — | 290 | 264 |
| 2 | AZ8.3 (éx 5, seises 2) → AZ8.2 (éx 4) → cronomante@4#3 (éx 3, seises 2) → AZ8.1 (éx 3, seises 1) → AZ8.4 (éx 2) → cronomante@4#4 (éx 1) → cronomante@4#2 (éx 0) → cronomante@4#1 (éx 0) | 8/8 | cambió | 0 | 264 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.4 (3 éxitos) → AZ8.1 (2 éxitos) → AZ8.2 (2 éxitos) → AZ8.3 (2 éxitos) → cronomante@4#3 (1 éxitos) → cronomante@4#1 (1 éxitos) → cronomante@4#4 (1 éxitos) → cronomante@4#2 (1 éxitos)

##### Turno 1.1 — AZ8.4 → cronomante@4#1
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cronomante@4#1 PS 132/132 · AG 160/160 · RC 4/12 · EE — · rango de PS 1/4
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> Choque de FUE: cronomante@4#1 es derribado
> Defensa desviar de cronomante@4#1 (4 vs 4): ataque anulado
> Desvío: AZ8.4 pierde 80 AG
> cronomante@4#1 contraataca (−40 AG)
> AZ8.4 resta 3 éxitos (2 restantes)
> [RESULTADO] CONTRATAQUE cronomante@4#1 → AZ8.4: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.4 → cronomante@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> Choque de FUE: cronomante@4#1 es derribado
> Defensa desviar de cronomante@4#1 (2 vs 2): ataque anulado
> Desvío: AZ8.4 pierde 40 AG
> cronomante@4#1 contraataca (−40 AG)
> Choque de FUE: AZ8.4 es derribado
> Defensa esquivar de AZ8.4 (2 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE cronomante@4#1 → AZ8.4: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.4 → cronomante@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**[FOCO]** cronomante@4#1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ cronomante@4#1 132/132 · cronomante@4#2 132/132 · cronomante@4#3 132/132 · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 290/340

##### Turno 1.2 — AZ8.1 → cronomante@4#1
`Antes:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cronomante@4#1 PS 132/132 · AG 40/160 · RC 4/12 · EE — · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de cronomante@4#1 (3 vs 2): ataque anulado
> Desvío: AZ8.1 pierde 60 AG
> [RESULTADO] AZ8.1 → cronomante@4#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cronomante@4#1 queda Expuesto
> cronomante@4#1 queda Moribundo
> cronomante@4#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cronomante@4#1: impacto critico · bruto 240 → tras defensas 226 · AG −0 · PS −226 · total 226 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cronomante@4#1 sin AG para reaccionar
> cronomante@4#1 queda Expuesto
> cronomante@4#1 cae (KO)
> [RESULTADO] AZ8.1 → cronomante@4#1: impacto basico · bruto 53 → tras defensas 39 · AG −16 · PS −23 · total 39 · sin reacción
**[FOCO]** cronomante@4#1 (rango 1/4) · daño a PS 132 (foco 132 · splash 0) · letales 1 · overkill 117
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 132/132 · cronomante@4#3 132/132 · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 290/340

##### Turno 1.3 — AZ8.2 → cronomante@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cronomante@4#2 PS 132/132 · AG 160/160 · RC 4/12 · EE — · rango de PS 1/3
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Defensa desviar de cronomante@4#2 (4 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 80 AG
> cronomante@4#2 contraataca (−40 AG)
> Defensa esquivar de AZ8.2 (4 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE cronomante@4#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → cronomante@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de cronomante@4#2 (3 vs 1): ataque anulado
> Desvío: AZ8.2 pierde 60 AG
> cronomante@4#2 contraataca (−40 AG)
> Defensa esquivar de AZ8.2 (3 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE cronomante@4#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → cronomante@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**[FOCO]** cronomante@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 132/132 · cronomante@4#3 132/132 · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 290/340

##### Turno 1.4 — AZ8.3 → cronomante@4#2
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` cronomante@4#2 PS 132/132 · AG 40/160 · RC 4/12 · EE — · rango de PS 1/3
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> cronomante@4#2 queda Expuesto
> cronomante@4#2 queda Moribundo
> cronomante@4#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → cronomante@4#2: impacto critico · bruto 240 → tras defensas 226 · AG −20 · PS −206 · total 226 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> cronomante@4#2 sin AG para reaccionar
> cronomante@4#2 queda Expuesto
> cronomante@4#2 cae (KO)
> [RESULTADO] AZ8.3 → cronomante@4#2: impacto agravado · bruto 133 → tras defensas 119 · AG −16 · PS −103 · total 119 · sin reacción
**[FOCO]** cronomante@4#2 (rango 1/3) · daño a PS 132 (foco 132 · splash 0) · letales 1 · overkill 177
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 0/132† · cronomante@4#3 132/132 · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 290/340

##### Turno 1.5 — cronomante@4#3 → AZ8.4
`Antes:` cronomante@4#3 PS 132/132 · AG 160/160 · RC 4/12 · EE —
`Objetivo:` AZ8.4 PS 290/340 · AG 21/181 · RC 3/9 · EE paralisis 2/6 (contadores, sin activar) · rango de PS 1/4
> cronomante@4#3 recupera 16 AG
> cronomante@4#3 +4 RC (8/12)
> cronomante@4#3 gasta 1 RC en Bucle de Época (7 RC)
> Bucle de Época: acción guardada; la próxima tirada se repite y conserva la mejor
> Utilidad Carbono: Bucle de Época
> cronomante@4#3 gasta 3 RC en Reloj de Bolsillo (4 RC)
> AZ8.4 sufre Parálisis (1 ciclo)
> Reloj de Bolsillo de cronomante@4#3: 90 arcano plano + 4 Parálisis
> cronomante@4#3 gasta 1 RC en Fundición Temporal (AS) (3 RC)
> Fundición Temporal: acción AS adicional
> Ataque AS de cronomante@4#3:
> Bucle de Época: repite la tirada (3 éxitos)
> cronomante@4#3 ataca con AS: −2 dados (6→4)
> Fisura: +4 arcano contra objetivo paralizado
> [RESULTADO] cronomante@4#3 → AZ8.4: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> cronomante@4#3 gasta 3 RC en Reloj de Bolsillo (0 RC)
> AZ8.4 ve extendido Parálisis
> Reloj de Bolsillo de cronomante@4#3: 90 arcano plano + 4 Parálisis
**[FOCO]** AZ8.4 (rango 1/4) · daño a PS 182 (foco 182 · splash 0) · letales 0
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 0/132† · cronomante@4#3 132/132 · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 108/340

##### Turno 1.7 — cronomante@4#4 → AZ8.4
`Antes:` cronomante@4#4 PS 132/132 · AG 160/160 · RC 4/12 · EE —
`Objetivo:` AZ8.4 PS 108/340 · AG 1/181 · RC 3/9 · EE paralisis [2 ciclos] · rango de PS 1/4
> cronomante@4#4 recupera 16 AG
> cronomante@4#4 +4 RC (8/12)
> cronomante@4#4 gasta 1 RC en Bucle de Época (7 RC)
> Bucle de Época: acción guardada; la próxima tirada se repite y conserva la mejor
> Utilidad Carbono: Bucle de Época
> cronomante@4#4 gasta 3 RC en Reloj de Bolsillo (4 RC)
> Reloj de Bolsillo de cronomante@4#4: 90 arcano plano + 4 Parálisis
> cronomante@4#4 gasta 1 RC en Fundición Temporal (AS) (3 RC)
> Fundición Temporal: acción AS adicional
> Ataque AS de cronomante@4#4:
> cronomante@4#4 ataca con AS: −2 dados (6→4)
> AZ8.4 sin AG para reaccionar
> AZ8.4 queda Moribundo
> Fisura: +4 arcano contra objetivo paralizado
> AZ8.4 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> AZ8.4 ve extendido Parálisis
> [RESULTADO] cronomante@4#4 → AZ8.4: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción principal comprada (−60 AG):
> cronomante@4#4 gasta 3 RC en Reloj de Bolsillo (0 RC)
> Reloj de Bolsillo de cronomante@4#4: 90 arcano plano + 4 Parálisis
**[FOCO]** AZ8.4 (rango 1/4) · daño a PS 108 (foco 108 · splash 0) · letales 1 · overkill 74
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 0/132† · cronomante@4#3 132/132 · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 0/340~

#### Ciclo 2
**Iniciativa:** AZ8.3 (5 éxitos) → AZ8.2 (4 éxitos) → cronomante@4#3 (3 éxitos) → AZ8.1 (3 éxitos) → AZ8.4 (2 éxitos) → cronomante@4#4 (1 éxitos) → cronomante@4#2 (0 éxitos) → cronomante@4#1 (0 éxitos)

##### Turno 2.1 — AZ8.3 → cronomante@4#3
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 3/9 · EE —
`Objetivo:` cronomante@4#3 PS 132/132 · AG 40/160 · RC 0/12 · EE — · rango de PS 1/2
> AZ8.3 +2 RC por daño a PS (5/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (8/9)
> cronomante@4#3 queda Expuesto
> cronomante@4#3 queda Moribundo
> cronomante@4#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → cronomante@4#3: impacto critico · bruto 240 → tras defensas 226 · AG −20 · PS −206 · total 226 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> cronomante@4#3 sin AG para reaccionar
> cronomante@4#3 queda Expuesto
> cronomante@4#3 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → cronomante@4#3: impacto basico · bruto 53 → tras defensas 39 · AG −16 · PS −23 · total 39 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> cronomante@4#3 sin AG para reaccionar
> cronomante@4#3 queda Expuesto
> cronomante@4#3 muere
> [RESULTADO] AZ8.3 → cronomante@4#3: impacto agravado · bruto 133 → tras defensas 119 · AG −16 · PS −103 · total 119 · sin reacción
**[FOCO]** cronomante@4#3 (rango 1/2) · daño a PS 132 (foco 132 · splash 0) · letales 1 · overkill 200
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 0/132† · cronomante@4#3 0/132† · cronomante@4#4 132/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 0/340~

##### Turno 2.2 — AZ8.2 → cronomante@4#4
`Antes:` AZ8.2 PS 340/340 · AG 1/181 · RC 3/9 · EE —
`Objetivo:` cronomante@4#4 PS 132/132 · AG 40/160 · RC 0/12 · EE — · rango de PS 1/1
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (6/9)
> Choque de FUE: AZ8.2 es derribado
> Defensa desviar de cronomante@4#4 (3 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 60 AG
> [RESULTADO] AZ8.2 → cronomante@4#4: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> cronomante@4#4 queda Expuesto
> cronomante@4#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → cronomante@4#4: impacto agravado · bruto 133 → tras defensas 119 · AG −0 · PS −119 · total 119 · reacción −20 AG
**[FOCO]** cronomante@4#4 (rango 1/1) · daño a PS 119 (foco 119 · splash 0) · letales 0
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 0/132† · cronomante@4#3 0/132† · cronomante@4#4 13/132
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 0/340~

##### Turno 2.4 — AZ8.1 → cronomante@4#4
`Antes:` AZ8.1 PS 340/340 · AG 101/181 · RC 3/9 · EE —
`Objetivo:` cronomante@4#4 PS 13/132 · AG 16/160 · RC 0/12 · EE — · rango de PS 1/1
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> cronomante@4#4 sin AG para reaccionar
> cronomante@4#4 queda Expuesto
> cronomante@4#4 queda Moribundo
> cronomante@4#4 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → cronomante@4#4: impacto agravado · bruto 133 → tras defensas 119 · AG −16 · PS −103 · total 119 · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> cronomante@4#4 sin AG para reaccionar
> cronomante@4#4 queda Expuesto
> cronomante@4#4 cae (KO)
> [RESULTADO] AZ8.1 → cronomante@4#4: impacto basico · bruto 53 → tras defensas 39 · AG −16 · PS −23 · total 39 · sin reacción
**[FOCO]** cronomante@4#4 (rango 1/1) · daño a PS 13 (foco 13 · splash 0) · letales 1 · overkill 113
`Después:` PJ cronomante@4#1 0/132† · cronomante@4#2 0/132† · cronomante@4#3 0/132† · cronomante@4#4 0/132†
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 0/340~

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | cronomante@4#1 | 0/132 | 0/160 | 4/12 | 50 | 1 | 0 | 0 |
| PJ | cronomante@4#2 | 0/132 | 0/160 | 4/12 | 0 | 0 | 0 | 0 |
| PJ | cronomante@4#3 | 0/132 | 0/160 | 0/12 | 182 | 1 | 0 | 0 |
| PJ | cronomante@4#4 | 0/132 | 0/160 | 0/12 | 182 | 1 | 0 | 0 |
| AZ | AZ8.1 | 340/340 | 119/181 | 8/9 | 423 | 4 | 1 | 0 |
| AZ | AZ8.2 | 340/340 | 0/181 | 6/9 | 119 | 1 | 0 | 0 |
| AZ | AZ8.3 | 340/340 | 161/181 | 8/9 | 729 | 5 | 2 | 0 |
| AZ | AZ8.4 | 0/340 | 18/181 | 3/9 | 0 | 0 | 0 | 7 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 4/4 vivos · PS 75.0%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 2 turnos, 290 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.4 con 290 (100.0%). 1 letal, 74 de overkill, 0 cambios de objetivo (0 forzados por muerte).
- **Focus-fire AZ:** 7 turnos, 528 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: cronomante@4#1 con 132 (25.0%). 4 letales, 607 de overkill, 3 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 0 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 1; media 8.00 cambios de posición por ciclo; primer actor distinto en 1/1.

---

## Transcript 5/9 — Futurista · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461677885 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 0.5% · media 2.71 ciclos · 0.01 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `futurista@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Futurista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 9 |
| Recuperación AG / RC por turno | 14 / 3 |
| RS total / reparto por tipo | 170 / cortante 18, perforante 19, contundente 19, fuego 19, hielo 19, electrico 19, quimico 19, arcano 19, psiquico 19 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| futurista@4#1 | 182 | 140 | 9 | 170 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| futurista@4#2 | 182 | 140 | 9 | 170 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| futurista@4#3 | 182 | 140 | 9 | 170 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| futurista@4#4 | 182 | 140 | 9 | 170 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 211 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.3 (éx 4, seises 2) → futurista@4#2 (éx 2, seises 2) → futurista@4#1 (éx 2, seises 1) → AZ8.1 (éx 2) → futurista@4#3 (éx 1) → futurista@4#4 (éx 1) → AZ8.2 (éx 1) → AZ8.4 (éx 0) | — | — | 20 | 182 |
| 2 | AZ8.2 (éx 5, seises 4) → AZ8.4 (éx 3, seises 1) → AZ8.1 (éx 3) → futurista@4#2 (éx 2, seises 1) → futurista@4#3 (éx 1, seises 1) → futurista@4#4 (éx 1) → futurista@4#1 (éx 1) → AZ8.3 (éx 1) | 6/8 | cambió | 0 | 348 |
| 3 | AZ8.1 (éx 5, seises 3) → AZ8.2 (éx 3, seises 3) → futurista@4#3 (éx 3, seises 2) → futurista@4#4 (éx 3) → AZ8.3 (éx 2, seises 1) → AZ8.4 (éx 1, seises 1) → futurista@4#1 (éx 0) → futurista@4#2 (éx 0) | 7/8 | cambió | 0 | 198 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.3 (4 éxitos) → futurista@4#2 (2 éxitos) → futurista@4#1 (2 éxitos) → AZ8.1 (2 éxitos) → futurista@4#3 (1 éxitos) → futurista@4#4 (1 éxitos) → AZ8.2 (1 éxitos) → AZ8.4 (0 éxitos)

##### Turno 1.1 — AZ8.3 → futurista@4#1
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` futurista@4#1 PS 182/182 · AG 140/140 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> futurista@4#1 resta 1 éxito (2 restantes)
> [RESULTADO] AZ8.3 → futurista@4#1: impacto agravado · bruto 133 → tras defensas 104 · AG −104 · PS −0 · total 104 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> futurista@4#1 sin AG para reaccionar
> futurista@4#1 queda Expuesto
> futurista@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → futurista@4#1: impacto agravado · bruto 133 → tras defensas 104 · AG −16 · PS −88 · total 104 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> futurista@4#1 sin AG para reaccionar
> futurista@4#1 queda Expuesto
> futurista@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → futurista@4#1: impacto basico · bruto 53 → tras defensas 24 · AG −14 · PS −10 · total 24 · sin reacción
**[FOCO]** futurista@4#1 (rango 1/4) · daño a PS 98 (foco 98 · splash 0) · letales 0
`Después:` PJ futurista@4#1 84/182 · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — futurista@4#2 → AZ8.1
`Antes:` futurista@4#2 PS 182/182 · AG 140/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE — · rango de PS 1/4
> futurista@4#2: Defensas Adaptativas +1 inmunidad
> futurista@4#2 recupera 14 AG
> futurista@4#2 +3 RC (6/9)
> futurista@4#2 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: futurista@4#2 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> futurista@4#2 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> futurista@4#2 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: futurista@4#2 elimina todos sus EE salvo Fractura
> futurista@4#2 sufre Fractura (1 ciclo)
> Armadura Técnica: futurista@4#2 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción principal comprada (−60 AG):
> Ataque AP de futurista@4#2:
> Choque de FUE: futurista@4#2 es derribado
> Defensa esquivar de AZ8.1 (1 vs 1): ataque anulado
> [RESULTADO] futurista@4#2 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de futurista@4#2:
> futurista@4#2 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ8.1 (4 vs 1): ataque anulado
> [RESULTADO] futurista@4#2 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 84/182 · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — futurista@4#1 → AZ8.1
`Antes:` futurista@4#1 PS 84/182 · AG 14/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 141/181 · RC 0/9 · EE — · rango de PS 1/4
> futurista@4#1: Defensas Adaptativas +1 inmunidad
> futurista@4#1 recupera 14 AG
> futurista@4#1 +3 RC (6/9)
> futurista@4#1 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: futurista@4#1 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> futurista@4#1 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> futurista@4#1 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: futurista@4#1 elimina todos sus EE salvo Fractura
> futurista@4#1 sufre Fractura (1 ciclo)
> Armadura Técnica: futurista@4#1 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción secundaria comprada (−20 AG):
> Ataque AS de futurista@4#1:
> futurista@4#1 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ8.1 (2 vs 0): ataque anulado
> [RESULTADO] futurista@4#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 84/182 · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.4 — AZ8.1 → futurista@4#1
`Antes:` AZ8.1 PS 340/340 · AG 121/181 · RC 0/9 · EE —
`Objetivo:` futurista@4#1 PS 84/182 · AG 8/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> futurista@4#1 sin AG para reaccionar
> futurista@4#1: escudo absorbe 60 (0 restante)
> futurista@4#1: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.1 → futurista@4#1: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (63 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> futurista@4#1 sin AG para reaccionar
> futurista@4#1: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.1 → futurista@4#1: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (123 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> futurista@4#1 sin AG para reaccionar
> futurista@4#1 queda Moribundo
> futurista@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → futurista@4#1: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
**[FOCO]** futurista@4#1 (rango 1/4) · daño a PS 84 (foco 84 · splash 0) · letales 1 · overkill 39
`Después:` PJ futurista@4#1 0/182~ · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.5 — futurista@4#3 → AZ8.1
`Antes:` futurista@4#3 PS 182/182 · AG 140/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 119/181 · RC 3/9 · EE — · rango de PS 1/4
> futurista@4#3: Defensas Adaptativas +1 inmunidad
> futurista@4#3 recupera 14 AG
> futurista@4#3 +3 RC (6/9)
> futurista@4#3 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: futurista@4#3 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> futurista@4#3 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> futurista@4#3 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: futurista@4#3 elimina todos sus EE salvo Fractura
> futurista@4#3 sufre Fractura (1 ciclo)
> Armadura Técnica: futurista@4#3 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción principal comprada (−60 AG):
> Ataque AP de futurista@4#3:
> AZ8.1 resta 2 éxitos (1 restantes)
> Imbuido: +30 fuego al impactar
> [RESULTADO] futurista@4#3 → AZ8.1: impacto basico · bruto 30 → tras defensas 10 · AG −0 · PS −10 · total 10 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de futurista@4#3:
> futurista@4#3 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ8.1 (3 vs 0): ataque anulado
> [RESULTADO] futurista@4#3 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 10 (foco 10 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182~ · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 330/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — futurista@4#4 → AZ8.1
`Antes:` futurista@4#4 PS 182/182 · AG 140/140 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 330/340 · AG 79/181 · RC 3/9 · EE fractura 1/6 (contadores, sin activar) · rango de PS 1/4
> futurista@4#4: Defensas Adaptativas +1 inmunidad
> futurista@4#4 recupera 14 AG
> futurista@4#4 +3 RC (6/9)
> futurista@4#4 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: futurista@4#4 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> futurista@4#4 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> futurista@4#4 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: futurista@4#4 elimina todos sus EE salvo Fractura
> futurista@4#4 sufre Fractura (1 ciclo)
> Armadura Técnica: futurista@4#4 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción principal comprada (−60 AG):
> Ataque AP de futurista@4#4:
> AZ8.1 resta 1 éxito (1 restantes)
> Imbuido: +30 fuego al impactar
> [RESULTADO] futurista@4#4 → AZ8.1: impacto basico · bruto 30 → tras defensas 10 · AG −0 · PS −10 · total 10 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de futurista@4#4:
> futurista@4#4 ataca con AS: −2 dados (3→1)
> Defensa esquivar de AZ8.1 (1 vs 0): ataque anulado
> [RESULTADO] futurista@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 10 (foco 10 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182~ · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.7 — AZ8.2 → futurista@4#1
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` futurista@4#1 PS 0/182 · AG 14/140 · RC 1/9 MORIBUNDO · EE fractura [1 ciclo] · rango de PS 1/4
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> futurista@4#1 sin AG para reaccionar
> futurista@4#1 cae (KO)
> [RESULTADO] AZ8.2 → futurista@4#1: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
**[FOCO]** futurista@4#1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 123
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.8 — AZ8.4 → futurista@4#2
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` futurista@4#2 PS 182/182 · AG 60/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/3
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> futurista@4#2 resta 1 éxito (1 restantes)
> futurista@4#2: escudo absorbe 43 (17 restante)
> [RESULTADO] AZ8.4 → futurista@4#2: impacto basico · bruto 53 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 43 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> futurista@4#2: escudo absorbe 17 (0 restante)
> futurista@4#2: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.4 → futurista@4#2: impacto basico · bruto 53 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 17 · INMUNIZADO (26 anulado) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> futurista@4#2: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.4 → futurista@4#2: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (123 anulado) · reacción −20 AG
**[FOCO]** futurista@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 182/182 · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.2 (5 éxitos) → AZ8.4 (3 éxitos) → AZ8.1 (3 éxitos) → futurista@4#2 (2 éxitos) → futurista@4#3 (1 éxitos) → futurista@4#4 (1 éxitos) → futurista@4#1 (1 éxitos) → AZ8.3 (1 éxitos)

##### Turno 2.1 — AZ8.2 → futurista@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 3/9 · EE —
`Objetivo:` futurista@4#2 PS 182/182 · AG 0/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/3
> AZ8.2 +1 RC por daño a PS (4/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (7/9)
> futurista@4#2 sin AG para reaccionar
> futurista@4#2 queda Moribundo
> futurista@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → futurista@4#2: impacto critico · bruto 240 → tras defensas 230 · AG −0 · PS −230 · total 230 · sin reacción
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> futurista@4#2 sin AG para reaccionar
> futurista@4#2 cae (KO)
> [RESULTADO] AZ8.2 → futurista@4#2: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
**[FOCO]** futurista@4#2 (rango 1/3) · daño a PS 182 (foco 182 · splash 0) · letales 1 · overkill 171
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.2 — AZ8.4 → futurista@4#3
`Antes:` AZ8.4 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` futurista@4#3 PS 182/182 · AG 60/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/2
> AZ8.4 +1 RC por daño a PS (4/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (7/9)
> Choque de FUE: futurista@4#3 es derribado
> Defensa esquivar de futurista@4#3 (0 vs 0): ataque anulado
> [RESULTADO] AZ8.4 → futurista@4#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> futurista@4#3: escudo absorbe 60 (0 restante)
> futurista@4#3: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.4 → futurista@4#3: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (63 anulado) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> Defensa esquivar de futurista@4#3 (2 vs 1): ataque anulado
> [RESULTADO] AZ8.4 → futurista@4#3: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** futurista@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 182/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.3 — AZ8.1 → futurista@4#3
`Antes:` AZ8.1 PS 320/340 · AG 39/181 · RC 3/9 · EE fractura 2/6 (contadores, sin activar)
`Objetivo:` futurista@4#3 PS 182/182 · AG 0/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/2
> AZ8.1 +1 RC por daño a PS (4/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (7/9)
> futurista@4#3 sin AG para reaccionar
> futurista@4#3: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.1 → futurista@4#3: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (230 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> futurista@4#3 sin AG para reaccionar
> [RESULTADO] AZ8.1 → futurista@4#3: impacto basico · bruto 53 → tras defensas 43 · AG −0 · PS −43 · total 43 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> futurista@4#3 sin AG para reaccionar
> AZ8.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.1 → futurista@4#3: fallo (0 éxitos) · sin reacción
**[FOCO]** futurista@4#3 (rango 1/2) · daño a PS 43 (foco 43 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 139/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.5 — futurista@4#3 → AZ8.1
`Antes:` futurista@4#3 PS 139/182 · AG 0/140 · RC 1/9 · EE fractura [1 ciclo]
`Objetivo:` AZ8.1 PS 320/340 · AG 37/181 · RC 7/9 · EE fractura 2/6 (contadores, sin activar) · rango de PS 1/4
> futurista@4#3 +2 RC por daño a PS (3/9)
> futurista@4#3: Defensas Adaptativas +1 inmunidad
> futurista@4#3 se levanta
> futurista@4#3 recupera 14 AG
> futurista@4#3 +3 RC (6/9)
> futurista@4#3 se recupera de Fractura
> futurista@4#3 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: futurista@4#3 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> futurista@4#3 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> futurista@4#3 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: futurista@4#3 elimina todos sus EE salvo Fractura
> futurista@4#3 sufre Fractura (1 ciclo)
> Armadura Técnica: futurista@4#3 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 139/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.6 — futurista@4#4 → AZ8.1
`Antes:` futurista@4#4 PS 182/182 · AG 60/140 · RC 1/9 · EE fractura [1 ciclo]
`Objetivo:` AZ8.1 PS 320/340 · AG 37/181 · RC 7/9 · EE fractura 2/6 (contadores, sin activar) · rango de PS 1/4
> futurista@4#4 +2 RC por daño a PS (3/9)
> futurista@4#4 recupera 14 AG
> futurista@4#4 +3 RC (6/9)
> futurista@4#4 se recupera de Fractura
> futurista@4#4 gasta 1 RC en Termodinámica Aplicada (5 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> futurista@4#4 gasta 1 RC en Telemetría Avanzada (4 RC)
> Telemetría Avanzada: +2 potencia de EE para el siguiente ataque
> Telemetría Avanzada: aplica 1 Fractura a AZ8.1
> Utilidad Carbono: Telemetría Avanzada
> futurista@4#4 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: futurista@4#4 elimina todos sus EE salvo Fractura
> futurista@4#4 sufre Fractura (1 ciclo)
> Armadura Técnica: futurista@4#4 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción principal comprada (−60 AG):
> Ataque AP de futurista@4#4:
> Defensa esquivar de AZ8.1 (4 vs 2): ataque anulado
> [RESULTADO] futurista@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 139/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.8 — AZ8.3 → futurista@4#3
`Antes:` AZ8.3 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` futurista@4#3 PS 139/182 · AG 14/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/2
> AZ8.3 +2 RC por daño a PS (5/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (8/9)
> futurista@4#3 sin AG para reaccionar
> futurista@4#3: escudo absorbe 60 (0 restante)
> futurista@4#3: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.3 → futurista@4#3: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (170 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> futurista@4#3 sin AG para reaccionar
> futurista@4#3: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.3 → futurista@4#3: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (123 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> futurista@4#3 sin AG para reaccionar
> [RESULTADO] AZ8.3 → futurista@4#3: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
**[FOCO]** futurista@4#3 (rango 1/2) · daño a PS 123 (foco 123 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 16/182 · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** AZ8.1 (5 éxitos) → AZ8.2 (3 éxitos) → futurista@4#3 (3 éxitos) → futurista@4#4 (3 éxitos) → AZ8.3 (2 éxitos) → AZ8.4 (1 éxitos) → futurista@4#1 (0 éxitos) → futurista@4#2 (0 éxitos)

##### Turno 3.1 — AZ8.1 → futurista@4#3
`Antes:` AZ8.1 PS 320/340 · AG 17/181 · RC 7/9 · EE fractura 3/6 (contadores, sin activar)
`Objetivo:` futurista@4#3 PS 16/182 · AG 14/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/2
> AZ8.1 +1 RC por daño a PS (8/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> futurista@4#3 sin AG para reaccionar
> futurista@4#3 queda Moribundo
> futurista@4#3 cae (KO)
> [RESULTADO] AZ8.1 → futurista@4#3: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
**[FOCO]** futurista@4#3 (rango 1/2) · daño a PS 16 (foco 16 · splash 0) · letales 1 · overkill 107
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 0/182† · futurista@4#4 182/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.2 — AZ8.2 → futurista@4#4
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 7/9 · EE —
`Objetivo:` futurista@4#4 PS 182/182 · AG 14/140 · RC 1/9 · EE fractura [1 ciclo] · rango de PS 1/1
> AZ8.2 +2 RC por daño a PS (9/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> futurista@4#4 sin AG para reaccionar
> futurista@4#4: escudo absorbe 60 (0 restante)
> futurista@4#4: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.2 → futurista@4#4: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (63 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> futurista@4#4 sin AG para reaccionar
> futurista@4#4: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.2 → futurista@4#4: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (123 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> futurista@4#4 sin AG para reaccionar
> [RESULTADO] AZ8.2 → futurista@4#4: impacto basico · bruto 53 → tras defensas 43 · AG −0 · PS −43 · total 43 · sin reacción
**[FOCO]** futurista@4#4 (rango 1/1) · daño a PS 43 (foco 43 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 0/182† · futurista@4#4 139/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.4 — futurista@4#4 → AZ8.1
`Antes:` futurista@4#4 PS 139/182 · AG 14/140 · RC 1/9 · EE fractura [1 ciclo]
`Objetivo:` AZ8.1 PS 320/340 · AG 35/181 · RC 9/9 · EE fractura 3/6 (contadores, sin activar) · rango de PS 1/4
> futurista@4#4: Defensas Adaptativas +1 inmunidad
> futurista@4#4 recupera 14 AG
> futurista@4#4 +3 RC (4/9)
> futurista@4#4 se recupera de Fractura
> futurista@4#4 gasta 1 RC en Defensas Adaptativas (3 RC)
> Defensas Adaptativas: futurista@4#4 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> futurista@4#4 gasta 1 RC en Telemetría Avanzada (2 RC)
> Telemetría Avanzada: +2 potencia de EE para el siguiente ataque
> Telemetría Avanzada: aplica 1 Fractura a AZ8.1
> Utilidad Carbono: Telemetría Avanzada
> → Acción secundaria comprada (−20 AG):
> futurista@4#4 gasta 1 RC en Ingeniería Improvisada (1 RC)
> Ingeniería Improvisada de futurista@4#4: perfil 50/15/20, Aturdimiento 0, marca 2
> futurista@4#4 ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ8.1 (1 vs 0): ataque anulado
> Rebate: futurista@4#4 pierde 20 AG
> [RESULTADO] futurista@4#4 → AZ8.1: ataque anulado (defensa rebatir) · reacción −20 AG
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 0/182† · futurista@4#4 139/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.5 — AZ8.3 → futurista@4#4
`Antes:` AZ8.3 PS 340/340 · AG 159/181 · RC 8/9 · EE —
`Objetivo:` futurista@4#4 PS 139/182 · AG 0/140 · RC 1/9 · EE — · rango de PS 1/1
> AZ8.3 +1 RC por daño a PS (9/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> futurista@4#4 sin AG para reaccionar
> futurista@4#4: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.3 → futurista@4#4: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (211 anulado) · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> futurista@4#4 sin AG para reaccionar
> futurista@4#4: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.3 → futurista@4#4: impacto basico · bruto 53 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (24 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> futurista@4#4 sin AG para reaccionar
> futurista@4#4 queda Expuesto
> futurista@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → futurista@4#4: impacto agravado · bruto 133 → tras defensas 104 · AG −0 · PS −104 · total 104 · sin reacción
**[FOCO]** futurista@4#4 (rango 1/1) · daño a PS 104 (foco 104 · splash 0) · letales 0
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 0/182† · futurista@4#4 35/182
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.6 — AZ8.4 → futurista@4#4
`Antes:` AZ8.4 PS 340/340 · AG 159/181 · RC 7/9 · EE —
`Objetivo:` futurista@4#4 PS 35/182 · AG 14/140 · RC 1/9 · EE — · rango de PS 1/1
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> futurista@4#4 sin AG para reaccionar
> futurista@4#4 queda Expuesto
> futurista@4#4 queda Moribundo
> futurista@4#4 cae (KO)
> [RESULTADO] AZ8.4 → futurista@4#4: impacto critico · bruto 240 → tras defensas 211 · AG −14 · PS −197 · total 211 · sin reacción
**[FOCO]** futurista@4#4 (rango 1/1) · daño a PS 35 (foco 35 · splash 0) · letales 1 · overkill 176
`Después:` PJ futurista@4#1 0/182† · futurista@4#2 0/182† · futurista@4#3 0/182† · futurista@4#4 0/182†
`Después:` AZ AZ8.1 320/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | futurista@4#1 | 0/182 | 0/140 | 1/9 | 0 | 0 | 0 | 1 |
| PJ | futurista@4#2 | 0/182 | 0/140 | 1/9 | 0 | 0 | 0 | 1 |
| PJ | futurista@4#3 | 0/182 | 0/140 | 1/9 | 10 | 1 | 0 | 2 |
| PJ | futurista@4#4 | 0/182 | 0/140 | 1/9 | 10 | 1 | 0 | 2 |
| AZ | AZ8.1 | 320/340 | 15/181 | 9/9 | 289 | 6 | 1 | 4 |
| AZ | AZ8.2 | 340/340 | 161/181 | 9/9 | 519 | 6 | 1 | 0 |
| AZ | AZ8.3 | 340/340 | 157/181 | 9/9 | 459 | 9 | 2 | 0 |
| AZ | AZ8.4 | 340/340 | 177/181 | 9/9 | 211 | 5 | 1 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 4/4 vivos · PS 98.5%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 7 turnos, 20 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.1 con 20 (100.0%). 0 letales, 0 de overkill, 0 cambios de objetivo (0 forzados por muerte).
- **Focus-fire AZ:** 12 turnos, 728 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: futurista@4#1 con 182 (25.0%). 4 letales, 616 de overkill, 7 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 1 ataque marcado como área resuelto contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 6.50 cambios de posición por ciclo; primer actor distinto en 2/2.

---

## Transcript 6/9 — Chamán · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461782614 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 23.5% · media 2.54 ciclos · 0.64 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `chaman@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Chamán (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 150 / 9 |
| Recuperación AG / RC por turno | 15 / 3 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| chaman@4#1 | 232 | 150 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| chaman@4#2 | 232 | 150 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| chaman@4#3 | 232 | 150 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| chaman@4#4 | 232 | 150 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 223 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.1 (éx 3, seises 1) → AZ8.2 (éx 3) → chaman@4#2 (éx 3) → chaman@4#1 (éx 2, seises 1) → chaman@4#3 (éx 2, seises 1) → AZ8.4 (éx 2, seises 1) → chaman@4#4 (éx 1) → AZ8.3 (éx 1) | — | — | 403 | 464 |
| 2 | AZ8.2 (éx 4, seises 3) → AZ8.3 (éx 3, seises 3) → chaman@4#3 (éx 3, seises 1) → AZ8.4 (éx 3) → chaman@4#4 (éx 2, seises 2) → chaman@4#1 (éx 2, seises 1) → AZ8.1 (éx 2) → chaman@4#2 (éx 2) | 8/8 | cambió | 138 | 361 |
| 3 | chaman@4#3 (éx 3, seises 1) → AZ8.1 (éx 3, seises 1) → AZ8.3 (éx 3, seises 1) → AZ8.4 (éx 3, seises 1) → AZ8.2 (éx 2, seises 1) → chaman@4#2 (éx 2) → chaman@4#4 (éx 2) → chaman@4#1 (éx 1, seises 1) | 7/8 | cambió | 0 | 143 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.1 (3 éxitos) → AZ8.2 (3 éxitos) → chaman@4#2 (3 éxitos) → chaman@4#1 (2 éxitos) → chaman@4#3 (2 éxitos) → AZ8.4 (2 éxitos) → chaman@4#4 (1 éxitos) → AZ8.3 (1 éxitos)

##### Turno 1.1 — AZ8.1 → chaman@4#1
`Antes:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` chaman@4#1 PS 232/232 · AG 150/150 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de chaman@4#1 (4 vs 3): ataque anulado
> Desvío: AZ8.1 pierde 80 AG
> chaman@4#1 contraataca (−40 AG)
> AZ8.1 resta 2 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE chaman@4#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.1 → chaman@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> Defensa desviar de chaman@4#1 (3 vs 3): ataque anulado
> Desvío: AZ8.1 pierde 60 AG
> chaman@4#1 contraataca (−40 AG)
> AZ8.1 resta 5 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE chaman@4#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.1 → chaman@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**[FOCO]** chaman@4#1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ chaman@4#1 232/232 · chaman@4#2 232/232 · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 330/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — AZ8.2 → chaman@4#1
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` chaman@4#1 PS 232/232 · AG 30/150 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> chaman@4#1 queda Expuesto
> chaman@4#1 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → chaman@4#1: impacto critico · bruto 240 → tras defensas 224 · AG −10 · PS −214 · total 224 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> chaman@4#1 sin AG para reaccionar
> chaman@4#1 queda Expuesto
> chaman@4#1 queda Moribundo
> chaman@4#1 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → chaman@4#1: impacto basico · bruto 53 → tras defensas 37 · AG −15 · PS −22 · total 37 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> chaman@4#1 sin AG para reaccionar
> chaman@4#1 queda Expuesto
> chaman@4#1 muere
> [RESULTADO] AZ8.2 → chaman@4#1: impacto critico · bruto 240 → tras defensas 224 · AG −15 · PS −209 · total 224 · sin reacción
**[FOCO]** chaman@4#1 (rango 1/4) · daño a PS 232 (foco 232 · splash 0) · letales 1 · overkill 213
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 232/232 · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 330/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — chaman@4#2 → AZ8.1
`Antes:` chaman@4#2 PS 232/232 · AG 150/150 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 330/340 · AG 1/181 · RC 3/9 · EE — · rango de PS 1/4
> chaman@4#2 recupera 15 AG
> chaman@4#2 +3 RC (6/9)
> chaman@4#2 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: chaman@4#2 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> chaman@4#2 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de chaman@4#2: perfil 50/15/20, Aturdimiento 0, fractura 3
> chaman@4#2 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> [RESULTADO] chaman@4#2 → AZ8.1: impacto basico · bruto 50 → tras defensas 24 · AG −0 · PS −24 · total 24 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ8.1 (99 arcano) · EV 20.0 vs arma 16.6 (familiar)
> → Acción principal comprada (−60 AG):
> chaman@4#2 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de chaman@4#2: perfil 40/45/40, Aturdimiento 0
> AZ8.1 sin AG para reaccionar
> [RESULTADO] chaman@4#2 → AZ8.1: impacto critico · bruto 125 → tras defensas 99 · AG −0 · PS −99 · total 99 · sin reacción
> → Acción secundaria comprada (−20 AG):
> chaman@4#2 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de chaman@4#2: perfil 40/45/40, Aturdimiento 0
> chaman@4#2 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> [RESULTADO] chaman@4#2 → AZ8.1: impacto basico · bruto 40 → tras defensas 14 · AG −0 · PS −14 · total 14 · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 236 (foco 236 · splash 0) · letales 0
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 232/232 · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 94/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.5 — chaman@4#3 → AZ8.1
`Antes:` chaman@4#3 PS 232/232 · AG 150/150 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 94/340 · AG 1/181 · RC 3/9 · EE fractura 3/6 (contadores, sin activar) · rango de PS 1/4
> chaman@4#3 recupera 15 AG
> chaman@4#3 +3 RC (6/9)
> chaman@4#3 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: chaman@4#3 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> chaman@4#3 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de chaman@4#3: perfil 50/15/20, Aturdimiento 0, fractura 3
> chaman@4#3 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> AZ8.1 sufre Fractura (1 ciclo)
> [RESULTADO] chaman@4#3 → AZ8.1: impacto basico · bruto 50 → tras defensas 24 · AG −0 · PS −24 · total 24 · sin reacción
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ8.1 (85 arcano) · EV 20.0 vs arma 16.6 (familiar)
> → Acción principal comprada (−60 AG):
> chaman@4#3 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de chaman@4#3: perfil 40/45/40, Aturdimiento 0
> AZ8.1 sin AG para reaccionar
> [RESULTADO] chaman@4#3 → AZ8.1: impacto basico · bruto 40 → tras defensas 40 · AG −0 · PS −40 · total 40 · sin reacción
> → Acción secundaria comprada (−20 AG):
> chaman@4#3 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de chaman@4#3: perfil 40/45/40, Aturdimiento 0
> chaman@4#3 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> AZ8.1 cae (KO)
> [RESULTADO] chaman@4#3 → AZ8.1: impacto agravado · bruto 85 → tras defensas 85 · AG −0 · PS −85 · total 85 · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 94 (foco 94 · splash 0) · letales 1 · overkill 140
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 232/232 · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — AZ8.4 → chaman@4#2
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` chaman@4#2 PS 232/232 · AG 70/150 · RC 0/9 · EE — · rango de PS 1/3
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> Choque de FUE: chaman@4#2 es derribado
> Defensa desviar de chaman@4#2 (2 vs 2): ataque anulado
> Desvío: AZ8.4 pierde 40 AG
> chaman@4#2 contraataca (−40 AG)
> Defensa esquivar de AZ8.4 (4 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE chaman@4#2 → AZ8.4: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.4 → chaman@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> chaman@4#2 sin AG para reaccionar
> chaman@4#2 queda Expuesto
> chaman@4#2 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → chaman@4#2: impacto basico · bruto 53 → tras defensas 37 · AG −10 · PS −27 · total 37 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> chaman@4#2 sin AG para reaccionar
> chaman@4#2 queda Expuesto
> chaman@4#2 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → chaman@4#2: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
**[FOCO]** chaman@4#2 (rango 1/3) · daño a PS 129 (foco 129 · splash 0) · letales 0
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 103/232 · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.7 — chaman@4#4 → AZ8.2
`Antes:` chaman@4#4 PS 232/232 · AG 150/150 · RC 3/9 · EE —
`Objetivo:` AZ8.2 PS 340/340 · AG 161/181 · RC 3/9 · EE — · rango de PS 1/3
> chaman@4#4 recupera 15 AG
> chaman@4#4 +3 RC (6/9)
> chaman@4#4 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: chaman@4#4 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> chaman@4#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de chaman@4#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> chaman@4#4 ataca con AS: −2 dados (6→4)
> Defensa rebatir de AZ8.2 (5 vs 1): ataque anulado
> Rebate: chaman@4#4 pierde 100 AG
> [RESULTADO] chaman@4#4 → AZ8.2: ataque anulado (defensa rebatir) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ8.2 (59 arcano) · EV 20.0 vs arma 16.6 (familiar)
> → Acción secundaria comprada (−20 AG):
> chaman@4#4 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de chaman@4#4: perfil 40/45/40, Aturdimiento 0
> chaman@4#4 ataca con AS: −2 dados (6→4)
> AZ8.2 resta 1 éxito (1 restantes)
> [RESULTADO] chaman@4#4 → AZ8.2: impacto basico · bruto 40 → tras defensas 14 · AG −0 · PS −14 · total 14 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> chaman@4#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de chaman@4#4: perfil 40/45/40, Aturdimiento 0
> chaman@4#4 ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8.2 (4 vs 3): ataque anulado
> [RESULTADO] chaman@4#4 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 73 (foco 73 · splash 0) · letales 0
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 103/232 · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 267/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.8 — AZ8.3 → chaman@4#2
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` chaman@4#2 PS 103/232 · AG 15/150 · RC 0/9 · EE — · rango de PS 1/3
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> chaman@4#2 sin AG para reaccionar
> chaman@4#2 queda Expuesto
> chaman@4#2 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → chaman@4#2: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> chaman@4#2 sin AG para reaccionar
> chaman@4#2 queda Expuesto
> chaman@4#2 queda Moribundo
> chaman@4#2 cae (KO)
> [RESULTADO] AZ8.3 → chaman@4#2: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
**[FOCO]** chaman@4#2 (rango 1/3) · daño a PS 103 (foco 103 · splash 0) · letales 1 · overkill 116
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 0/232† · chaman@4#3 232/232 · chaman@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 267/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.2 (4 éxitos) → AZ8.3 (3 éxitos) → chaman@4#3 (3 éxitos) → AZ8.4 (3 éxitos) → chaman@4#4 (2 éxitos) → chaman@4#1 (2 éxitos) → AZ8.1 (2 éxitos) → chaman@4#2 (2 éxitos)

##### Turno 2.1 — AZ8.2 → chaman@4#3
`Antes:` AZ8.2 PS 267/340 · AG 81/181 · RC 3/9 · EE —
`Objetivo:` chaman@4#3 PS 232/232 · AG 70/150 · RC 0/9 · EE — · rango de PS 1/2
> AZ8.2 +3 RC por daño a PS (6/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> chaman@4#3 queda Expuesto
> chaman@4#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → chaman@4#3: impacto agravado · bruto 133 → tras defensas 117 · AG −50 · PS −67 · total 117 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> chaman@4#3 sin AG para reaccionar
> chaman@4#3 queda Expuesto
> chaman@4#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → chaman@4#3: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> chaman@4#3 sin AG para reaccionar
> chaman@4#3 queda Expuesto
> chaman@4#3 queda Moribundo
> chaman@4#3 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → chaman@4#3: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
**[FOCO]** chaman@4#3 (rango 1/2) · daño a PS 232 (foco 232 · splash 0) · letales 1 · overkill 54
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 0/232† · chaman@4#3 0/232~ · chaman@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 267/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.2 — AZ8.3 → chaman@4#3
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 3/9 · EE —
`Objetivo:` chaman@4#3 PS 0/232 · AG 15/150 · RC 0/9 MORIBUNDO · EE — · rango de PS 1/2
> AZ8.3 +2 RC por daño a PS (5/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (8/9)
> chaman@4#3 sin AG para reaccionar
> chaman@4#3 queda Expuesto
> chaman@4#3 cae (KO)
> [RESULTADO] AZ8.3 → chaman@4#3: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
**[FOCO]** chaman@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 102
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 0/232† · chaman@4#3 0/232† · chaman@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 267/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.4 — AZ8.4 → chaman@4#4
`Antes:` AZ8.4 PS 340/340 · AG 101/181 · RC 3/9 · EE —
`Objetivo:` chaman@4#4 PS 232/232 · AG 10/150 · RC 0/9 · EE — · rango de PS 1/1
> AZ8.4 +2 RC por daño a PS (5/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (8/9)
> chaman@4#4 sin AG para reaccionar
> AZ8.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.4 → chaman@4#4: fallo (0 éxitos) · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> chaman@4#4 sin AG para reaccionar
> chaman@4#4 queda Expuesto
> chaman@4#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → chaman@4#4: impacto basico · bruto 53 → tras defensas 37 · AG −10 · PS −27 · total 37 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> chaman@4#4 sin AG para reaccionar
> chaman@4#4 queda Expuesto
> chaman@4#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → chaman@4#4: impacto agravado · bruto 133 → tras defensas 117 · AG −15 · PS −102 · total 117 · sin reacción
**[FOCO]** chaman@4#4 (rango 1/1) · daño a PS 129 (foco 129 · splash 0) · letales 0
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 0/232† · chaman@4#3 0/232† · chaman@4#4 103/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 267/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.5 — chaman@4#4 → AZ8.2
`Antes:` chaman@4#4 PS 103/232 · AG 15/150 · RC 0/9 · EE —
`Objetivo:` AZ8.2 PS 267/340 · AG 79/181 · RC 9/9 · EE — · rango de PS 1/3
> chaman@4#4 +2 RC por daño a PS (2/9)
> chaman@4#4 recupera 15 AG
> chaman@4#4 +3 RC (5/9)
> chaman@4#4 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de chaman@4#4: perfil 50/15/20, Aturdimiento 0, fractura 3
> [RESULTADO] chaman@4#4 → AZ8.2: impacto agravado · bruto 65 → tras defensas 39 · AG −0 · PS −39 · total 39 · reacción −20 AG
> chaman@4#4 gasta 1 RC en Familiar Espiritual (1 RC)
> Familiar Espiritual de chaman@4#4: perfil 40/45/40, Aturdimiento 0
> chaman@4#4 ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8.2 (3 vs 1): ataque anulado
> [RESULTADO] chaman@4#4 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Sinergia: Tándem sin coste de RC
> Tándem: el familiar golpea a AZ8.2 (99 arcano) · EV 20.0 vs arma 16.6 (familiar)
> chaman@4#4 cura 40 PS (Transfusión Anímica (aliado)) (143/232)
> → Acción secundaria comprada (−20 AG):
> chaman@4#4 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de chaman@4#4: perfil 40/45/40, Aturdimiento 0
> chaman@4#4 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> chaman@4#4 no logra impactar (0 éxitos)
> [RESULTADO] chaman@4#4 → AZ8.2: fallo (0 éxitos) · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 138 (foco 138 · splash 0) · letales 0
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 0/232† · chaman@4#3 0/232† · chaman@4#4 143/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 129/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** chaman@4#3 (3 éxitos) → AZ8.1 (3 éxitos) → AZ8.3 (3 éxitos) → AZ8.4 (3 éxitos) → AZ8.2 (2 éxitos) → chaman@4#2 (2 éxitos) → chaman@4#4 (2 éxitos) → chaman@4#1 (1 éxitos)

##### Turno 3.3 — AZ8.3 → chaman@4#4
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 8/9 · EE —
`Objetivo:` chaman@4#4 PS 143/232 · AG 10/150 · RC 0/9 · EE — · rango de PS 1/1
> AZ8.3 +1 RC por daño a PS (9/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> chaman@4#4 sin AG para reaccionar
> chaman@4#4 queda Expuesto
> chaman@4#4 queda Moribundo
> chaman@4#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → chaman@4#4: impacto critico · bruto 240 → tras defensas 224 · AG −10 · PS −214 · total 224 · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> chaman@4#4 sin AG para reaccionar
> chaman@4#4 queda Expuesto
> chaman@4#4 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → chaman@4#4: impacto basico · bruto 53 → tras defensas 37 · AG −15 · PS −22 · total 37 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> chaman@4#4 sin AG para reaccionar
> chaman@4#4 queda Expuesto
> chaman@4#4 muere
> [RESULTADO] AZ8.3 → chaman@4#4: impacto critico · bruto 240 → tras defensas 224 · AG −15 · PS −209 · total 224 · sin reacción
**[FOCO]** chaman@4#4 (rango 1/1) · daño a PS 143 (foco 143 · splash 0) · letales 1 · overkill 302
`Después:` PJ chaman@4#1 0/232† · chaman@4#2 0/232† · chaman@4#3 0/232† · chaman@4#4 0/232†
`Después:` AZ AZ8.1 0/340† · AZ8.2 129/340 · AZ8.3 340/340 · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | chaman@4#1 | 0/232 | 0/150 | 3/9 | 10 | 2 | 0 | 0 |
| PJ | chaman@4#2 | 0/232 | 0/150 | 0/9 | 236 | 4 | 2 | 0 |
| PJ | chaman@4#3 | 0/232 | 0/150 | 0/9 | 234 | 4 | 0 | 0 |
| PJ | chaman@4#4 | 0/232 | 0/150 | 0/9 | 211 | 4 | 1 | 0 |
| AZ | AZ8.1 | 0/340 | 0/181 | 3/9 | 0 | 0 | 0 | 2 |
| AZ | AZ8.2 | 129/340 | 19/181 | 9/9 | 836 | 6 | 2 | 1 |
| AZ | AZ8.3 | 340/340 | 161/181 | 9/9 | 836 | 6 | 2 | 0 |
| AZ | AZ8.4 | 340/340 | 99/181 | 8/9 | 308 | 4 | 0 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 3/4 vivos · PS 59.5%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 4 turnos, 541 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.1 con 330 (61.0%). 1 letal, 140 de overkill, 0 cambios de objetivo (0 forzados por muerte).
- **Focus-fire AZ:** 8 turnos, 968 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: chaman@4#4 con 272 (28.1%). 4 letales, 787 de overkill, 4 cambios (3 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 4 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 7.50 cambios de posición por ciclo; primer actor distinto en 2/2.

---

## Transcript 7/9 — Segador · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461887343 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 13.0% · media 2.65 ciclos · 0.33 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `segador@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Segador (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 182 / 140 / 12 |
| Recuperación AG / RC por turno | 14 / 5 |
| RS total / reparto por tipo | 30 / cortante 4, perforante 4, contundente 4, fuego 3, hielo 3, electrico 3, quimico 3, arcano 3, psiquico 3 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| segador@4#1 | 182 | 140 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| segador@4#2 | 182 | 140 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| segador@4#3 | 182 | 140 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| segador@4#4 | 182 | 140 | 12 | 30 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 226 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.3 (éx 4, seises 2) → AZ8.2 (éx 4, seises 2) → AZ8.4 (éx 3, seises 1) → AZ8.1 (éx 3) → segador@4#2 (éx 2, seises 1) → segador@4#3 (éx 2, seises 1) → segador@4#4 (éx 1) → segador@4#1 (éx 1) | — | — | 290 | 363 |
| 2 | AZ8.1 (éx 5, seises 1) → AZ8.2 (éx 3, seises 2) → AZ8.3 (éx 3, seises 1) → AZ8.4 (éx 2) → segador@4#4 (éx 2) → segador@4#2 (éx 2) → segador@4#1 (éx 1, seises 1) → segador@4#3 (éx 1) | 7/8 | cambió | 19 | 243 |
| 3 | AZ8.4 (éx 5, seises 3) → AZ8.2 (éx 4) → AZ8.1 (éx 3, seises 1) → segador@4#2 (éx 2, seises 2) → segador@4#1 (éx 2, seises 1) → AZ8.3 (éx 1) → segador@4#4 (éx 1) → segador@4#3 (éx 1) | 6/8 | cambió | 0 | 182 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.3 (4 éxitos) → AZ8.2 (4 éxitos) → AZ8.4 (3 éxitos) → AZ8.1 (3 éxitos) → segador@4#2 (2 éxitos) → segador@4#3 (2 éxitos) → segador@4#4 (1 éxitos) → segador@4#1 (1 éxitos)

##### Turno 1.1 — AZ8.3 → segador@4#1
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` segador@4#1 PS 182/182 · AG 140/140 · RC 4/12 · EE — · rango de PS 1/4
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> Defensa desviar de segador@4#1 (3 vs 1): ataque anulado
> Desvío: AZ8.3 pierde 60 AG
> segador@4#1 contraataca (−40 AG)
> Choque de FUE: segador@4#1 es derribado
> Defensa esquivar de AZ8.3 (3 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE segador@4#1 → AZ8.3: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.3 → segador@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> Defensa desviar de segador@4#1 (4 vs 3): ataque anulado
> Desvío: AZ8.3 pierde 80 AG
> segador@4#1 contraataca (−40 AG)
> AZ8.3 resta 3 éxitos (3 restantes)
> [RESULTADO] CONTRATAQUE segador@4#1 → AZ8.3: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.3 → segador@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**[FOCO]** segador@4#1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ segador@4#1 182/182 · segador@4#2 182/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 290/340 · AZ8.4 340/340

##### Turno 1.2 — AZ8.2 → segador@4#1
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` segador@4#1 PS 182/182 · AG 20/140 · RC 4/12 · EE — · rango de PS 1/4
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Defensa desviar de segador@4#1 (5 vs 4): ataque anulado
> Desvío: AZ8.2 pierde 100 AG
> [RESULTADO] AZ8.2 → segador@4#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> segador@4#1 sin AG para reaccionar
> segador@4#1 queda Expuesto
> segador@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → segador@4#1: impacto basico · bruto 53 → tras defensas 39 · AG −0 · PS −39 · total 39 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> segador@4#1 sin AG para reaccionar
> segador@4#1 queda Expuesto
> segador@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → segador@4#1: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
**[FOCO]** segador@4#1 (rango 1/4) · daño a PS 144 (foco 144 · splash 0) · letales 0
`Después:` PJ segador@4#1 38/182 · segador@4#2 182/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 290/340 · AZ8.4 340/340

##### Turno 1.3 — AZ8.4 → segador@4#1
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` segador@4#1 PS 38/182 · AG 14/140 · RC 4/12 · EE — · rango de PS 1/4
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> segador@4#1 sin AG para reaccionar
> segador@4#1 queda Expuesto
> segador@4#1 queda Moribundo
> segador@4#1 recupera 14 AG (Almud) (14/140)
> Almud: segador@4#1 +1 Alma Brotada (1/3)
> segador@4#1 sobrevive por Necrópolis (1 PS)
> segador@4#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → segador@4#1: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> Defensa desviar de segador@4#1 (4 vs 2): ataque anulado
> Desvío: AZ8.4 pierde 80 AG
> [RESULTADO] AZ8.4 → segador@4#1: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> segador@4#1 sin AG para reaccionar
> segador@4#1 queda Expuesto
> segador@4#1 queda Moribundo
> segador@4#1 cae (KO)
> [RESULTADO] AZ8.4 → segador@4#1: impacto agravado · bruto 133 → tras defensas 119 · AG −8 · PS −111 · total 119 · sin reacción
**[FOCO]** segador@4#1 (rango 1/4) · daño a PS 38 (foco 38 · splash 0) · letales 1 · overkill 118
`Después:` PJ segador@4#1 0/182† · segador@4#2 182/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 290/340 · AZ8.4 340/340

##### Turno 1.4 — AZ8.1 → segador@4#2
`Antes:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` segador@4#2 PS 182/182 · AG 140/140 · RC 4/12 · EE — · rango de PS 1/3
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> [RESULTADO] AZ8.1 → segador@4#2: impacto agravado · bruto 133 → tras defensas 119 · AG −119 · PS −0 · total 119 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> segador@4#2 sin AG para reaccionar
> segador@4#2 queda Expuesto
> segador@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → segador@4#2: impacto agravado · bruto 133 → tras defensas 119 · AG −1 · PS −118 · total 119 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> segador@4#2 sin AG para reaccionar
> segador@4#2 queda Expuesto
> segador@4#2 queda Moribundo
> segador@4#2 recupera 14 AG (Almud) (14/140)
> Almud: segador@4#2 +1 Alma Brotada (1/3)
> segador@4#2 sobrevive por Necrópolis (1 PS)
> segador@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → segador@4#2: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
**[FOCO]** segador@4#2 (rango 1/3) · daño a PS 181 (foco 181 · splash 0) · letales 0
`Después:` PJ segador@4#1 0/182† · segador@4#2 1/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 290/340 · AZ8.4 340/340

##### Turno 1.5 — segador@4#2 → AZ8.3
`Antes:` segador@4#2 PS 1/182 · AG 28/140 · RC 4/12 · EE —
`Objetivo:` AZ8.3 PS 290/340 · AG 1/181 · RC 3/9 · EE terror 2/6 (contadores, sin activar) · rango de PS 1/4
> segador@4#2 recupera 14 AG
> segador@4#2 +5 RC (9/12)
> segador@4#2 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> segador@4#2 gasta 3 RC en Granjero de Aura (5 RC)
> Granjero de Aura: aplica 3 Terror a AZ8.3
> Utilidad Carbono: Granjero de Aura
> Ataque AP de segador@4#2:
> AZ8.3 sin AG para reaccionar
> Imbuido: +40 quimico al impactar
> segador@4#2 cura 30 PS (Hambre Espectral) (31/182)
> AZ8.3 sufre Terror (1 ciclo)
> [RESULTADO] segador@4#2 → AZ8.3: impacto agravado · bruto 75 → tras defensas 64 · AG −0 · PS −64 · total 64 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de segador@4#2:
> segador@4#2 ataca con AS: −2 dados (6→4)
> AZ8.3 sin AG para reaccionar
> segador@4#2 cura 30 PS (Hambre Espectral) (61/182)
> [RESULTADO] segador@4#2 → AZ8.3: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · sin reacción
**[FOCO]** AZ8.3 (rango 1/4) · daño a PS 69 (foco 69 · splash 0) · letales 0
`Después:` PJ segador@4#1 0/182† · segador@4#2 61/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 221/340 · AZ8.4 340/340

##### Turno 1.6 — segador@4#3 → AZ8.3
`Antes:` segador@4#3 PS 182/182 · AG 140/140 · RC 4/12 · EE —
`Objetivo:` AZ8.3 PS 221/340 · AG 1/181 · RC 3/9 · EE terror [1 ciclo] · terror 1/6 contadores · rango de PS 1/4
> segador@4#3 recupera 14 AG
> segador@4#3 +5 RC (9/12)
> segador@4#3 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> segador@4#3 gasta 3 RC en Granjero de Aura (5 RC)
> Granjero de Aura: aplica 3 Terror a AZ8.3
> Utilidad Carbono: Granjero de Aura
> Ataque AP de segador@4#3:
> AZ8.3 sin AG para reaccionar
> Imbuido: +40 quimico al impactar
> AZ8.3 ve extendido Terror
> [RESULTADO] segador@4#3 → AZ8.3: impacto agravado · bruto 75 → tras defensas 64 · AG −0 · PS −64 · total 64 · sin reacción
> → Acción principal comprada (−60 AG):
> Ataque AP de segador@4#3:
> AZ8.3 sin AG para reaccionar
> [RESULTADO] segador@4#3 → AZ8.3: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de segador@4#3:
> segador@4#3 ataca con AS: −2 dados (6→4)
> AZ8.3 sin AG para reaccionar
> [RESULTADO] segador@4#3 → AZ8.3: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
**[FOCO]** AZ8.3 (rango 1/4) · daño a PS 164 (foco 164 · splash 0) · letales 0
`Después:` PJ segador@4#1 0/182† · segador@4#2 61/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 57/340 · AZ8.4 340/340

##### Turno 1.7 — segador@4#4 → AZ8.3
`Antes:` segador@4#4 PS 182/182 · AG 140/140 · RC 4/12 · EE —
`Objetivo:` AZ8.3 PS 57/340 · AG 1/181 · RC 3/9 · EE terror [2 ciclos] · terror 4/6 contadores · rango de PS 1/4
> segador@4#4 recupera 14 AG
> segador@4#4 +5 RC (9/12)
> segador@4#4 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> segador@4#4 gasta 3 RC en Granjero de Aura (5 RC)
> AZ8.3 ve extendido Terror
> Granjero de Aura: aplica 3 Terror a AZ8.3
> Utilidad Carbono: Granjero de Aura
> Ataque AP de segador@4#4:
> AZ8.3 sin AG para reaccionar
> AZ8.3 queda Moribundo
> Almud: segador@4#4 +1 Alma Brotada (1/3)
> Imbuido: +40 quimico al impactar
> AZ8.3 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] segador@4#4 → AZ8.3: impacto agravado · bruto 75 → tras defensas 64 · AG −0 · PS −64 · total 64 · sin reacción
> → Acción principal comprada (−60 AG):
> segador@4#4 gasta 3 RC en Aqueronte (2 RC)
> Aqueronte: 1 alma(s) consumida(s) → +20 daño
> Aqueronte de segador@4#4: perfil 10/60/20, Aturdimiento 0, terror 1
> AZ8.3 sin AG para reaccionar
> [RESULTADO] segador@4#4 → AZ8.3: impacto agravado · bruto 90 → tras defensas 90 · AG −0 · PS −90 · total 90 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de segador@4#4:
> segador@4#4 ataca con AS: −2 dados (6→4)
> AZ8.3 sin AG para reaccionar
> AZ8.3 cae (KO)
> [RESULTADO] segador@4#4 → AZ8.3: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.3 (rango 1/4) · daño a PS 57 (foco 57 · splash 0) · letales 1 · overkill 147
`Después:` PJ segador@4#1 0/182† · segador@4#2 61/182 · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.1 (5 éxitos) → AZ8.2 (3 éxitos) → AZ8.3 (3 éxitos) → AZ8.4 (2 éxitos) → segador@4#4 (2 éxitos) → segador@4#2 (2 éxitos) → segador@4#1 (1 éxitos) → segador@4#3 (1 éxitos)

##### Turno 2.1 — AZ8.1 → segador@4#2
`Antes:` AZ8.1 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` segador@4#2 PS 61/182 · AG 22/140 · RC 5/12 · EE — · rango de PS 1/3
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> segador@4#2 queda Expuesto
> segador@4#2 queda Moribundo
> segador@4#2 recupera 14 AG (Almud) (14/140)
> Almud: segador@4#2 +1 Alma Brotada (2/3)
> segador@4#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → segador@4#2: impacto agravado · bruto 133 → tras defensas 119 · AG −2 · PS −117 · total 119 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> Defensa desviar de segador@4#2 (3 vs 1): ataque anulado
> Desvío: AZ8.1 pierde 60 AG
> [RESULTADO] AZ8.1 → segador@4#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> segador@4#2 sin AG para reaccionar
> segador@4#2 queda Expuesto
> segador@4#2 muere
> [RESULTADO] AZ8.1 → segador@4#2: impacto critico · bruto 240 → tras defensas 226 · AG −8 · PS −218 · total 226 · sin reacción
**[FOCO]** segador@4#2 (rango 1/3) · daño a PS 61 (foco 61 · splash 0) · letales 1 · overkill 274
`Después:` PJ segador@4#1 0/182† · segador@4#2 0/182† · segador@4#3 182/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

##### Turno 2.2 — AZ8.2 → segador@4#3
`Antes:` AZ8.2 PS 340/340 · AG 61/181 · RC 3/9 · EE —
`Objetivo:` segador@4#3 PS 182/182 · AG 60/140 · RC 5/12 · EE — · rango de PS 1/2
> AZ8.2 +2 RC por daño a PS (5/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (8/9)
> segador@4#3 queda Expuesto
> segador@4#3 queda Moribundo
> segador@4#3 recupera 14 AG (Almud) (14/140)
> Almud: segador@4#3 +1 Alma Brotada (1/3)
> segador@4#3 sobrevive por Necrópolis (1 PS)
> segador@4#3 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → segador@4#3: impacto critico · bruto 240 → tras defensas 226 · AG −40 · PS −186 · total 226 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de segador@4#3 (3 vs 1): ataque anulado
> Desvío: AZ8.2 pierde 60 AG
> [RESULTADO] AZ8.2 → segador@4#3: ataque anulado (defensa desviar) · reacción −20 AG
**[FOCO]** segador@4#3 (rango 1/2) · daño a PS 181 (foco 181 · splash 0) · letales 0
`Después:` PJ segador@4#1 0/182† · segador@4#2 0/182† · segador@4#3 1/182 · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

##### Turno 2.4 — AZ8.4 → segador@4#3
`Antes:` AZ8.4 PS 340/340 · AG 81/181 · RC 3/9 · EE —
`Objetivo:` segador@4#3 PS 1/182 · AG 8/140 · RC 5/12 · EE — · rango de PS 1/2
> AZ8.4 +2 RC por daño a PS (5/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (8/9)
> segador@4#3 sin AG para reaccionar
> segador@4#3 queda Expuesto
> segador@4#3 queda Moribundo
> segador@4#3 muere
> [RESULTADO] AZ8.4 → segador@4#3: impacto critico · bruto 240 → tras defensas 226 · AG −8 · PS −218 · total 226 · sin reacción
**[FOCO]** segador@4#3 (rango 1/2) · daño a PS 1 (foco 1 · splash 0) · letales 1 · overkill 225
`Después:` PJ segador@4#1 0/182† · segador@4#2 0/182† · segador@4#3 0/182† · segador@4#4 182/182
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

##### Turno 2.5 — segador@4#4 → AZ8.1
`Antes:` segador@4#4 PS 182/182 · AG 60/140 · RC 2/12 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 99/181 · RC 8/9 · EE — · rango de PS 1/3
> segador@4#4 +4 RC por daño a PS (6/12)
> segador@4#4 recupera 14 AG
> segador@4#4 +5 RC (11/12)
> segador@4#4 gasta 1 RC en Filo Mortuorio (10 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> segador@4#4 gasta 3 RC en Granjero de Aura (7 RC)
> Granjero de Aura: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Granjero de Aura
> Ataque AP de segador@4#4:
> AZ8.1 resta 2 éxitos (1 restantes)
> Imbuido: +40 quimico al impactar
> [RESULTADO] segador@4#4 → AZ8.1: impacto basico · bruto 30 → tras defensas 19 · AG −0 · PS −19 · total 19 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de segador@4#4:
> Defensa esquivar de AZ8.1 (2 vs 1): ataque anulado
> [RESULTADO] segador@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[FOCO]** AZ8.1 (rango 1/3) · daño a PS 19 (foco 19 · splash 0) · letales 0
`Después:` PJ segador@4#1 0/182† · segador@4#2 0/182† · segador@4#3 0/182† · segador@4#4 182/182
`Después:` AZ AZ8.1 321/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** AZ8.4 (5 éxitos) → AZ8.2 (4 éxitos) → AZ8.1 (3 éxitos) → segador@4#2 (2 éxitos) → segador@4#1 (2 éxitos) → AZ8.3 (1 éxitos) → segador@4#4 (1 éxitos) → segador@4#3 (1 éxitos)

##### Turno 3.1 — AZ8.4 → segador@4#4
`Antes:` AZ8.4 PS 340/340 · AG 99/181 · RC 8/9 · EE —
`Objetivo:` segador@4#4 PS 182/182 · AG 14/140 · RC 7/12 · EE — · rango de PS 1/1
> AZ8.4 +1 RC por daño a PS (9/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> segador@4#4 sin AG para reaccionar
> segador@4#4 queda Expuesto
> segador@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → segador@4#4: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> segador@4#4 sin AG para reaccionar
> segador@4#4 queda Expuesto
> segador@4#4 queda Moribundo
> segador@4#4 recupera 14 AG (Almud) (14/140)
> Almud: segador@4#4 +1 Alma Brotada (1/3)
> segador@4#4 sobrevive por Necrópolis (1 PS)
> segador@4#4 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → segador@4#4: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> Defensa desviar de segador@4#4 (3 vs 2): ataque anulado
> Desvío: AZ8.4 pierde 60 AG
> [RESULTADO] AZ8.4 → segador@4#4: ataque anulado (defensa desviar) · reacción −20 AG
**[FOCO]** segador@4#4 (rango 1/1) · daño a PS 181 (foco 181 · splash 0) · letales 0
`Después:` PJ segador@4#1 0/182† · segador@4#2 0/182† · segador@4#3 0/182† · segador@4#4 1/182
`Después:` AZ AZ8.1 321/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

##### Turno 3.2 — AZ8.2 → segador@4#4
`Antes:` AZ8.2 PS 340/340 · AG 19/181 · RC 8/9 · EE —
`Objetivo:` segador@4#4 PS 1/182 · AG 8/140 · RC 7/12 · EE — · rango de PS 1/1
> AZ8.2 +1 RC por daño a PS (9/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> segador@4#4 sin AG para reaccionar
> segador@4#4 queda Expuesto
> segador@4#4 queda Moribundo
> segador@4#4 cae (KO)
> [RESULTADO] AZ8.2 → segador@4#4: impacto agravado · bruto 133 → tras defensas 119 · AG −8 · PS −111 · total 119 · sin reacción
**[FOCO]** segador@4#4 (rango 1/1) · daño a PS 1 (foco 1 · splash 0) · letales 1 · overkill 118
`Después:` PJ segador@4#1 0/182† · segador@4#2 0/182† · segador@4#3 0/182† · segador@4#4 0/182†
`Después:` AZ AZ8.1 321/340 · AZ8.2 340/340 · AZ8.3 0/340† · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | segador@4#1 | 0/182 | 0/140 | 4/12 | 50 | 1 | 0 | 0 |
| PJ | segador@4#2 | 0/182 | 0/140 | 5/12 | 69 | 2 | 0 | 0 |
| PJ | segador@4#3 | 0/182 | 0/140 | 5/12 | 164 | 3 | 0 | 0 |
| PJ | segador@4#4 | 0/182 | 0/140 | 7/12 | 223 | 4 | 0 | 0 |
| AZ | AZ8.1 | 321/340 | 59/181 | 8/9 | 702 | 5 | 1 | 2 |
| AZ | AZ8.2 | 340/340 | 37/181 | 9/9 | 503 | 4 | 1 | 0 |
| AZ | AZ8.3 | 0/340 | 0/181 | 3/9 | 0 | 0 | 0 | 13 |
| AZ | AZ8.4 | 340/340 | 37/181 | 9/9 | 702 | 5 | 1 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 3/4 vivos · PS 73.6%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 4 turnos, 309 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.3 con 290 (93.9%). 1 letal, 147 de overkill, 1 cambio de objetivo (1 forzado por muerte).
- **Focus-fire AZ:** 9 turnos, 788 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: segador@4#2 con 242 (30.7%). 4 letales, 735 de overkill, 4 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 1 ataque marcado como área resuelto contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 6.50 cambios de posición por ciclo; primer actor distinto en 2/2.

---

## Transcript 8/9 — Aberrante · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 461992072 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 10.0% · media 2.96 ciclos · 0.25 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `aberrante@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Aberrante (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 382 / 120 / 9 |
| Recuperación AG / RC por turno | 12 / 3 |
| RS total / reparto por tipo | 90 / cortante 10, perforante 10, contundente 10, fuego 10, hielo 10, electrico 10, quimico 10, arcano 10, psiquico 10 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| aberrante@4#1 | 382 | 120 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| aberrante@4#2 | 382 | 120 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| aberrante@4#3 | 382 | 120 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| aberrante@4#4 | 382 | 120 | 9 | 90 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 220 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.1 (éx 4, seises 1) → AZ8.3 (éx 2, seises 2) → aberrante@4#3 (éx 2, seises 1) → AZ8.2 (éx 2) → aberrante@4#2 (éx 2) → aberrante@4#4 (éx 2) → AZ8.4 (éx 1) → aberrante@4#1 (éx 0) | — | — | 9 | 683 |
| 2 | AZ8.2 (éx 5, seises 1) → AZ8.4 (éx 3, seises 1) → AZ8.3 (éx 2, seises 1) → aberrante@4#2 (éx 2) → AZ8.1 (éx 2) → aberrante@4#1 (éx 1) → aberrante@4#3 (éx 1) → aberrante@4#4 (éx 1) | 8/8 | cambió | 14 | 463 |
| 3 | AZ8.2 (éx 5) → AZ8.4 (éx 3, seises 1) → AZ8.1 (éx 3, seises 1) → aberrante@4#3 (éx 2, seises 2) → aberrante@4#2 (éx 2, seises 1) → aberrante@4#4 (éx 1, seises 1) → aberrante@4#1 (éx 1) → AZ8.3 (éx 1) | 6/8 | igual | 18 | 382 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.1 (4 éxitos) → AZ8.3 (2 éxitos) → aberrante@4#3 (2 éxitos) → AZ8.2 (2 éxitos) → aberrante@4#2 (2 éxitos) → aberrante@4#4 (2 éxitos) → AZ8.4 (1 éxitos) → aberrante@4#1 (0 éxitos)

##### Turno 1.1 — AZ8.1 → aberrante@4#1
`Antes:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` aberrante@4#1 PS 382/382 · AG 120/120 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa esquivar de aberrante@4#1 (2 vs 1): ataque anulado
> aberrante@4#1 gasta 1 RC en Cuerpo Fluido (2 RC)
> Cuerpo Fluido: +1 ventaja defensiva
> [RESULTADO] AZ8.1 → aberrante@4#1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> Choque de FUE: aberrante@4#1 es derribado
> Defensa esquivar de aberrante@4#1 (1 vs 1): ataque anulado
> aberrante@4#1 gasta 1 RC en Cuerpo Fluido (1 RC)
> Cuerpo Fluido: +1 ventaja defensiva
> [RESULTADO] AZ8.1 → aberrante@4#1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> aberrante@4#1 queda Expuesto
> aberrante@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → aberrante@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −60 · PS −53 · total 113 · reacción −20 AG
**[FOCO]** aberrante@4#1 (rango 1/4) · daño a PS 53 (foco 53 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 329/382 · aberrante@4#2 382/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — AZ8.3 → aberrante@4#1
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` aberrante@4#1 PS 329/382 · AG 12/120 · RC 1/9 · EE — · rango de PS 1/4
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> aberrante@4#1 sin AG para reaccionar
> aberrante@4#1 queda Expuesto
> aberrante@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → aberrante@4#1: impacto basico · bruto 53 → tras defensas 33 · AG −12 · PS −21 · total 33 · sin reacción
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> aberrante@4#1 sin AG para reaccionar
> aberrante@4#1 queda Expuesto
> aberrante@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → aberrante@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> aberrante@4#1 sin AG para reaccionar
> aberrante@4#1 queda Expuesto
> aberrante@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → aberrante@4#1: impacto basico · bruto 53 → tras defensas 33 · AG −12 · PS −21 · total 33 · sin reacción
**[FOCO]** aberrante@4#1 (rango 1/4) · daño a PS 143 (foco 143 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 186/382 · aberrante@4#2 382/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — aberrante@4#3 → AZ8.1
`Antes:` aberrante@4#3 PS 382/382 · AG 120/120 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 161/181 · RC 3/9 · EE — · rango de PS 1/4
> aberrante@4#3 recupera 12 AG
> aberrante@4#3 +3 RC (6/9)
> aberrante@4#3 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> aberrante@4#3 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> aberrante@4#3 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de aberrante@4#3: perfil 40/30/20, Aturdimiento 0, paralisis 1
> aberrante@4#3 ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ8.1 (2 vs 1): ataque anulado
> Rebate: aberrante@4#3 pierde 40 AG
> [RESULTADO] aberrante@4#3 → AZ8.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de aberrante@4#3:
> Defensa esquivar de AZ8.1 (1 vs 1): ataque anulado
> [RESULTADO] aberrante@4#3 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 186/382 · aberrante@4#2 382/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.4 — AZ8.2 → aberrante@4#1
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` aberrante@4#1 PS 186/382 · AG 12/120 · RC 1/9 · EE — · rango de PS 1/4
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> aberrante@4#1 sin AG para reaccionar
> aberrante@4#1 queda Expuesto
> aberrante@4#1 queda Moribundo
> aberrante@4#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → aberrante@4#1: impacto critico · bruto 240 → tras defensas 220 · AG −12 · PS −208 · total 220 · sin reacción
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> aberrante@4#1 sin AG para reaccionar
> aberrante@4#1 queda Expuesto
> aberrante@4#1 cae (KO)
> [RESULTADO] AZ8.2 → aberrante@4#1: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**[FOCO]** aberrante@4#1 (rango 1/4) · daño a PS 186 (foco 186 · splash 0) · letales 1 · overkill 123
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 382/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.5 — aberrante@4#2 → AZ8.1
`Antes:` aberrante@4#2 PS 382/382 · AG 120/120 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 121/181 · RC 3/9 · EE terror 4/6 (contadores, sin activar) · paralisis 1/6 (contadores, sin activar) · cansancio 1/6 (contadores, sin activar) · rango de PS 1/4
> aberrante@4#2 recupera 12 AG
> aberrante@4#2 +3 RC (6/9)
> aberrante@4#2 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ8.1 sufre Terror (1 ciclo)
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> aberrante@4#2 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> aberrante@4#2 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de aberrante@4#2: perfil 40/30/20, Aturdimiento 0, paralisis 1
> aberrante@4#2 ataca con AS: −2 dados (3→1)
> Choque de FUE: aberrante@4#2 es derribado
> Defensa rebatir de AZ8.1 (0 vs 0): ataque anulado
> [RESULTADO] aberrante@4#2 → AZ8.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de aberrante@4#2:
> Imbuido: +30 quimico al impactar
> Contagio: aberrante@4#2 transfiere Parálisis a AZ8.1
> [RESULTADO] aberrante@4#2 → AZ8.1: impacto basico · bruto 30 → tras defensas 9 · AG −0 · PS −9 · total 9 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de aberrante@4#2:
> aberrante@4#2 ataca con AS: −2 dados (3→1)
> Choque de FUE: aberrante@4#2 es derribado
> Defensa esquivar de AZ8.1 (1 vs 1): ataque anulado
> [RESULTADO] aberrante@4#2 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 9 (foco 9 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 382/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — aberrante@4#4 → AZ8.1
`Antes:` aberrante@4#4 PS 382/382 · AG 120/120 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 331/340 · AG 61/181 · RC 3/9 · EE terror [1 ciclo] · terror 4/6 contadores · paralisis 3/6 (contadores, sin activar) · cansancio 2/6 (contadores, sin activar) · fractura 1/6 (contadores, sin activar) · rango de PS 1/4
> aberrante@4#4 recupera 12 AG
> aberrante@4#4 +3 RC (6/9)
> aberrante@4#4 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ8.1 ve extendido Terror
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> aberrante@4#4 gasta 1 RC en Pozo Afligidor (4 RC)
> Utilidad Carbono: Pozo Afligidor
> aberrante@4#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de aberrante@4#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> aberrante@4#4 ataca con AS: −2 dados (3→1)
> Defensa rebatir de AZ8.1 (2 vs 0): ataque anulado
> Rebate: aberrante@4#4 pierde 40 AG
> [RESULTADO] aberrante@4#4 → AZ8.1: ataque anulado (defensa rebatir) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de aberrante@4#4:
> Defensa esquivar de AZ8.1 (3 vs 1): ataque anulado
> [RESULTADO] aberrante@4#4 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 382/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.7 — AZ8.4 → aberrante@4#2
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` aberrante@4#2 PS 382/382 · AG 40/120 · RC 1/9 · EE — · rango de PS 1/3
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> aberrante@4#2 resta 1 éxito (4 restantes)
> aberrante@4#2 queda Expuesto
> aberrante@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → aberrante@4#2: impacto critico · bruto 240 → tras defensas 220 · AG −20 · PS −200 · total 220 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> aberrante@4#2 sin AG para reaccionar
> aberrante@4#2 queda Expuesto
> aberrante@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → aberrante@4#2: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> aberrante@4#2 sin AG para reaccionar
> AZ8.4 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.4 → aberrante@4#2: fallo (0 éxitos) · sin reacción
**[FOCO]** aberrante@4#2 (rango 1/3) · daño a PS 301 (foco 301 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 81/382 · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.2 (5 éxitos) → AZ8.4 (3 éxitos) → AZ8.3 (2 éxitos) → aberrante@4#2 (2 éxitos) → AZ8.1 (2 éxitos) → aberrante@4#1 (1 éxitos) → aberrante@4#3 (1 éxitos) → aberrante@4#4 (1 éxitos)

##### Turno 2.1 — AZ8.2 → aberrante@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 3/9 · EE —
`Objetivo:` aberrante@4#2 PS 81/382 · AG 12/120 · RC 1/9 · EE — · rango de PS 1/3
> AZ8.2 +2 RC por daño a PS (5/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (8/9)
> aberrante@4#2 sin AG para reaccionar
> aberrante@4#2 queda Expuesto
> aberrante@4#2 queda Moribundo
> aberrante@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → aberrante@4#2: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> aberrante@4#2 sin AG para reaccionar
> aberrante@4#2 queda Expuesto
> aberrante@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → aberrante@4#2: impacto basico · bruto 53 → tras defensas 33 · AG −12 · PS −21 · total 33 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> aberrante@4#2 sin AG para reaccionar
> aberrante@4#2 queda Expuesto
> aberrante@4#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → aberrante@4#2: impacto basico · bruto 53 → tras defensas 33 · AG −12 · PS −21 · total 33 · sin reacción
**[FOCO]** aberrante@4#2 (rango 1/3) · daño a PS 81 (foco 81 · splash 0) · letales 1 · overkill 62
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382~ · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.2 — AZ8.4 → aberrante@4#2
`Antes:` AZ8.4 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` aberrante@4#2 PS 0/382 · AG 12/120 · RC 1/9 MORIBUNDO · EE — · rango de PS 1/3
> AZ8.4 +2 RC por daño a PS (5/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (8/9)
> aberrante@4#2 sin AG para reaccionar
> aberrante@4#2 queda Expuesto
> aberrante@4#2 cae (KO)
> [RESULTADO] AZ8.4 → aberrante@4#2: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**[FOCO]** aberrante@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 101
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 382/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.3 — AZ8.3 → aberrante@4#3
`Antes:` AZ8.3 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` aberrante@4#3 PS 382/382 · AG 20/120 · RC 1/9 · EE paralisis 1/6 (contadores, sin activar) · rango de PS 1/2
> AZ8.3 +3 RC por daño a PS (6/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> Defensa esquivar de aberrante@4#3 (3 vs 3): ataque anulado
> aberrante@4#3 gasta 1 RC en Cuerpo Fluido (0 RC)
> Cuerpo Fluido: +1 ventaja defensiva
> [RESULTADO] AZ8.3 → aberrante@4#3: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> aberrante@4#3 sin AG para reaccionar
> aberrante@4#3 queda Expuesto
> aberrante@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → aberrante@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −0 · PS −113 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> aberrante@4#3 sin AG para reaccionar
> aberrante@4#3 queda Expuesto
> aberrante@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → aberrante@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**[FOCO]** aberrante@4#3 (rango 1/2) · daño a PS 214 (foco 214 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 168/382 · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.5 — AZ8.1 → aberrante@4#3
`Antes:` AZ8.1 PS 331/340 · AG 21/181 · RC 3/9 · EE terror [2 ciclos] · terror 1/6 contadores · paralisis 4/6 (contadores, sin activar) · cansancio 3/6 (contadores, sin activar) · fractura 1/6 (contadores, sin activar)
`Objetivo:` aberrante@4#3 PS 168/382 · AG 12/120 · RC 0/9 · EE paralisis 1/6 (contadores, sin activar) · rango de PS 1/2
> AZ8.1 +1 RC por daño a PS (4/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (7/9)
> aberrante@4#3 sin AG para reaccionar
> aberrante@4#3 queda Expuesto
> aberrante@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → aberrante@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> aberrante@4#3 sin AG para reaccionar
> AZ8.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.1 → aberrante@4#3: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> aberrante@4#3 sin AG para reaccionar
> aberrante@4#3 queda Expuesto
> aberrante@4#3 queda Moribundo
> aberrante@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → aberrante@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**[FOCO]** aberrante@4#3 (rango 1/2) · daño a PS 168 (foco 168 · splash 0) · letales 1 · overkill 46
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382~ · aberrante@4#4 382/382
`Después:` AZ AZ8.1 331/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.7 — aberrante@4#3 → AZ8.1
`Antes:` aberrante@4#3 PS 0/382 · AG 12/120 · RC 0/9 MORIBUNDO · EE paralisis 1/6 (contadores, sin activar)
`Objetivo:` AZ8.1 PS 331/340 · AG 19/181 · RC 7/9 · EE terror [1 ciclo] · terror 1/6 contadores · paralisis 4/6 (contadores, sin activar) · cansancio 3/6 (contadores, sin activar) · fractura 1/6 (contadores, sin activar) · rango de PS 1/4
> aberrante@4#3 recupera 12 AG
> aberrante@4#3 estabiliza 10 PS (moribundo: -24)
> aberrante@4#3 +3 RC (3/9)
> aberrante@4#3 gasta 1 RC en Garras Terribles (2 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> aberrante@4#3 gasta 1 RC en Depredación (1 RC)
> Utilidad Carbono: Depredación
> Ataque AS de aberrante@4#3:
> aberrante@4#3 ataca con AS: −2 dados (3→1)
> AZ8.1 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: aberrante@4#3 transfiere Parálisis a AZ8.1
> AZ8.1 ve extendido Terror
> [RESULTADO] aberrante@4#3 → AZ8.1: impacto basico · bruto 30 → tras defensas 9 · AG −0 · PS −9 · total 9 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 9 (foco 9 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382~ · aberrante@4#4 382/382
`Después:` AZ AZ8.1 322/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.8 — aberrante@4#4 → AZ8.1
`Antes:` aberrante@4#4 PS 382/382 · AG 20/120 · RC 1/9 · EE paralisis 1/6 (contadores, sin activar)
`Objetivo:` AZ8.1 PS 322/340 · AG 19/181 · RC 7/9 · EE terror [2 ciclos] · paralisis 5/6 (contadores, sin activar) · cansancio 3/6 (contadores, sin activar) · fractura 2/6 (contadores, sin activar) · rango de PS 1/4
> aberrante@4#4 recupera 12 AG
> aberrante@4#4 +3 RC (4/9)
> aberrante@4#4 gasta 1 RC en Garras Terribles (3 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> aberrante@4#4 gasta 1 RC en Pozo Afligidor (2 RC)
> AZ8.1 sufre Parálisis (1 ciclo)
> Utilidad Carbono: Pozo Afligidor
> Ataque AS de aberrante@4#4:
> aberrante@4#4 ataca con AS: −2 dados (3→1)
> AZ8.1 sin AG para reaccionar
> aberrante@4#4 no logra impactar (0 éxitos)
> [RESULTADO] aberrante@4#4 → AZ8.1: fallo (0 éxitos) · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de aberrante@4#4:
> aberrante@4#4 ataca con AS: −2 dados (3→1)
> AZ8.1 sin AG para reaccionar
> Contagio: aberrante@4#4 transfiere Parálisis a AZ8.1
> [RESULTADO] aberrante@4#4 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 5 (foco 5 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382~ · aberrante@4#4 382/382
`Después:` AZ AZ8.1 317/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** AZ8.2 (5 éxitos) → AZ8.4 (3 éxitos) → AZ8.1 (3 éxitos) → aberrante@4#3 (2 éxitos) → aberrante@4#2 (2 éxitos) → aberrante@4#4 (1 éxitos) → aberrante@4#1 (1 éxitos) → AZ8.3 (1 éxitos)

##### Turno 3.1 — AZ8.2 → aberrante@4#3
`Antes:` AZ8.2 PS 340/340 · AG 161/181 · RC 8/9 · EE —
`Objetivo:` aberrante@4#3 PS 0/382 · AG 24/120 · RC 1/9 MORIBUNDO · EE — · rango de PS 1/2
> AZ8.2 +3 RC por daño a PS (9/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> aberrante@4#3 resta 2 éxitos (1 restantes)
> aberrante@4#3 queda Expuesto
> aberrante@4#3 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → aberrante@4#3: impacto basico · bruto 53 → tras defensas 33 · AG −4 · PS −29 · total 33 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> aberrante@4#3 sin AG para reaccionar
> aberrante@4#3 queda Expuesto
> aberrante@4#3 cae (KO)
> [RESULTADO] AZ8.2 → aberrante@4#3: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**[FOCO]** aberrante@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 130
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382† · aberrante@4#4 382/382
`Después:` AZ AZ8.1 317/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.2 — AZ8.4 → aberrante@4#4
`Antes:` AZ8.4 PS 340/340 · AG 179/181 · RC 8/9 · EE —
`Objetivo:` aberrante@4#4 PS 382/382 · AG 12/120 · RC 2/9 · EE paralisis 1/6 (contadores, sin activar) · rango de PS 1/1
> AZ8.4 +1 RC por daño a PS (9/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> aberrante@4#4 sin AG para reaccionar
> aberrante@4#4 queda Expuesto
> aberrante@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → aberrante@4#4: impacto critico · bruto 240 → tras defensas 220 · AG −12 · PS −208 · total 220 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> aberrante@4#4 sin AG para reaccionar
> aberrante@4#4 queda Expuesto
> aberrante@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → aberrante@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> aberrante@4#4 sin AG para reaccionar
> aberrante@4#4 queda Expuesto
> aberrante@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → aberrante@4#4: impacto basico · bruto 53 → tras defensas 33 · AG −12 · PS −21 · total 33 · sin reacción
**[FOCO]** aberrante@4#4 (rango 1/1) · daño a PS 330 (foco 330 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382† · aberrante@4#4 52/382
`Después:` AZ AZ8.1 317/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.3 — AZ8.1 → aberrante@4#4
`Antes:` AZ8.1 PS 317/340 · AG 19/181 · RC 7/9 · EE terror [2 ciclos] · paralisis [1 ciclo] · terror 4/6 contadores · paralisis 1/6 contadores · cansancio 4/6 (contadores, sin activar) · fractura 3/6 (contadores, sin activar)
`Objetivo:` aberrante@4#4 PS 52/382 · AG 12/120 · RC 2/9 · EE paralisis 1/6 (contadores, sin activar) · rango de PS 1/1
> AZ8.1 +2 RC por daño a PS (9/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> AZ8.1 se recupera de Parálisis
> aberrante@4#4 sin AG para reaccionar
> aberrante@4#4 queda Expuesto
> aberrante@4#4 queda Moribundo
> aberrante@4#4 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → aberrante@4#4: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> aberrante@4#4 sin AG para reaccionar
> AZ8.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.1 → aberrante@4#4: fallo (0 éxitos) · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> aberrante@4#4 sin AG para reaccionar
> AZ8.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.1 → aberrante@4#4: fallo (0 éxitos) · sin reacción
**[FOCO]** aberrante@4#4 (rango 1/1) · daño a PS 52 (foco 52 · splash 0) · letales 1 · overkill 61
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382† · aberrante@4#4 0/382~
`Después:` AZ AZ8.1 317/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.6 — aberrante@4#4 → AZ8.1
`Antes:` aberrante@4#4 PS 0/382 · AG 12/120 · RC 2/9 MORIBUNDO · EE paralisis 1/6 (contadores, sin activar)
`Objetivo:` AZ8.1 PS 317/340 · AG 17/181 · RC 9/9 · EE terror [1 ciclo] · terror 4/6 contadores · paralisis 1/6 (contadores, sin activar) · cansancio 4/6 (contadores, sin activar) · fractura 3/6 (contadores, sin activar) · rango de PS 1/4
> aberrante@4#4 +1 RC por daño a PS (3/9)
> aberrante@4#4 recupera 12 AG
> aberrante@4#4 estabiliza 10 PS (moribundo: -39)
> aberrante@4#4 +3 RC (6/9)
> aberrante@4#4 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> AZ8.1 ve extendido Terror
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> aberrante@4#4 gasta 1 RC en Depredación (4 RC)
> Utilidad Carbono: Depredación
> aberrante@4#4 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de aberrante@4#4: perfil 40/30/20, Aturdimiento 0, paralisis 1
> aberrante@4#4 ataca con AS: −2 dados (3→1)
> AZ8.1 sin AG para reaccionar
> Imbuido: +30 quimico al impactar
> Contagio: aberrante@4#4 transfiere Parálisis a AZ8.1
> [RESULTADO] aberrante@4#4 → AZ8.1: impacto basico · bruto 40 → tras defensas 18 · AG −0 · PS −18 · total 18 · sin reacción
**[ÁREA-1v1]** 1 ataque marcado como área resuelto contra un solo objetivo por la ruta 1v1 del motor.
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 18 (foco 18 · splash 0) · letales 0
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382† · aberrante@4#4 0/382~
`Después:` AZ AZ8.1 299/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.8 — AZ8.3 → aberrante@4#4
`Antes:` AZ8.3 PS 340/340 · AG 159/181 · RC 9/9 · EE —
`Objetivo:` aberrante@4#4 PS 0/382 · AG 24/120 · RC 1/9 MORIBUNDO · EE — · rango de PS 1/1
> AZ8.3 +2 RC por daño a PS (9/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> aberrante@4#4 resta 2 éxitos (4 restantes)
> aberrante@4#4 queda Expuesto
> aberrante@4#4 muere
> [RESULTADO] AZ8.3 → aberrante@4#4: impacto critico · bruto 240 → tras defensas 220 · AG −4 · PS −216 · total 220 · reacción −20 AG
**[FOCO]** aberrante@4#4 (rango 1/1) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 216
`Después:` PJ aberrante@4#1 0/382† · aberrante@4#2 0/382† · aberrante@4#3 0/382† · aberrante@4#4 0/382†
`Después:` AZ AZ8.1 299/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | aberrante@4#1 | 0/382 | 0/120 | 1/9 | 0 | 0 | 0 | 0 |
| PJ | aberrante@4#2 | 0/382 | 0/120 | 1/9 | 9 | 1 | 0 | 1 |
| PJ | aberrante@4#3 | 0/382 | 0/120 | 1/9 | 9 | 1 | 0 | 1 |
| PJ | aberrante@4#4 | 0/382 | 0/120 | 1/9 | 23 | 2 | 0 | 2 |
| AZ | AZ8.1 | 299/340 | 17/181 | 9/9 | 452 | 4 | 0 | 29 |
| AZ | AZ8.2 | 340/340 | 179/181 | 9/9 | 658 | 7 | 1 | 0 |
| AZ | AZ8.3 | 340/340 | 177/181 | 9/9 | 625 | 6 | 1 | 0 |
| AZ | AZ8.4 | 340/340 | 161/181 | 9/9 | 812 | 6 | 2 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 4/4 vivos · PS 97.0%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 6 turnos, 41 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.1 con 41 (100.0%). 0 letales, 0 de overkill, 0 cambios de objetivo (0 forzados por muerte).
- **Focus-fire AZ:** 12 turnos, 1528 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: aberrante@4#1 con 382 (25.0%). 4 letales, 739 de overkill, 7 cambios (2 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 4 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 7.00 cambios de posición por ciclo; primer actor distinto en 1/2.

---

## Transcript 9/9 — Velocista · 4 PJ Ánima 4 vs 4 AZ8

**Semilla:** 462096801 · **Duración:** 3 ciclos · **Resultado:** victoria de las AZ8
**Referencia 4v4 Ánima 4 (`az_grupo.csv`, 200 partidas):** winrate 20.5% · media 2.32 ciclos · 0.61 PJ vivos de media.

**Fichas de los PJ.** Los cuatro son copias de la misma clase; se muestra la ficha completa de `velocista@4#1` y el roster compacto.

| Campo | Valor |
| --- | --- |
| Clase | Velocista (Ánima 4) |
| Arma | BAS 30 / AGR 45 / CRIT 60 |
| Perfil de arma | 30 / 45 / 60 |
| PS / AG / RC | 232 / 170 / 9 |
| Recuperación AG / RC por turno | 17 / 2 |
| RS total / reparto por tipo | 60 / cortante 6, perforante 6, contundente 6, fuego 7, hielo 7, electrico 7, quimico 7, arcano 7, psiquico 7 |
| Blindaje físico | cortante 10 / perforante 10 / contundente 10 |
| Atributos | FUE 3 · TEC 6 · AGI 3 · CON 3 · VOL 3 · MEN 3 · CAR 3 |

| Unidad | PS | AG | RC | RS | Blindaje físico | Arma |
| --- | --- | --- | --- | --- | --- | --- |
| velocista@4#1 | 232 | 170 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| velocista@4#2 | 232 | 170 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| velocista@4#3 | 232 | 170 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |
| velocista@4#4 | 232 | 170 | 9 | 60 | cortante 10 / perforante 10 / contundente 10 | 30 / 45 / 60 |

**Amenazas.** AZ8 con daño calibrado por tirada completa contra esta clase: 240 bruto (neto 223 tras RS y blindaje de referencia). TEC única del combate: 6.

| Unidad | PS | AG | RS | TEC | RC/turno | Daño asignado |
| --- | --- | --- | --- | --- | --- | --- |
| AZ8.1 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.2 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.3 | 340 | 181 | 230 | 6 | 3 | 240 |
| AZ8.4 | 340 | 181 | 230 | 6 | 3 | 240 |

### Iniciativa re-tirada por ciclo

| Ciclo | Orden (éxitos de VOL + bono) | Cambios vs ciclo anterior | Primer actor | Daño a PS del bando PJ | Daño a PS del bando AZ |
| --- | --- | --- | --- | --- | --- |
| 1 | AZ8.1 (éx 4, seises 2) → AZ8.4 (éx 4, seises 1) → AZ8.2 (éx 4, seises 1) → velocista@4#2 (éx 3, seises 1, bono 1) → velocista@4#1 (éx 3, seises 1, bono 1) → velocista@4#4 (éx 2, bono 1) → velocista@4#3 (éx 2, bono 1) → AZ8.3 (éx 1, seises 1) | — | — | 340 | 464 |
| 2 | AZ8.1 (éx 3, seises 2) → AZ8.3 (éx 3, seises 2) → velocista@4#4 (éx 3, seises 1, bono 1) → AZ8.2 (éx 3, seises 1) → velocista@4#2 (éx 3, seises 1, bono 1) → velocista@4#1 (éx 2, seises 1, bono 1) → velocista@4#3 (éx 2, bono 1) → AZ8.4 (éx 1) | 6/8 | igual | 340 | 232 |
| 3 | velocista@4#1 (éx 4, seises 1, bono 1) → AZ8.1 (éx 3, seises 2) → velocista@4#2 (éx 3, seises 2, bono 1) → AZ8.3 (éx 3) → velocista@4#3 (éx 2, seises 1, bono 1) → velocista@4#4 (éx 2, bono 1) → AZ8.4 (éx 2) → AZ8.2 (éx 0) | 8/8 | cambió | 0 | 232 |

### Transcript turno por turno

#### Ciclo 1
**Iniciativa:** AZ8.1 (4 éxitos) → AZ8.4 (4 éxitos) → AZ8.2 (4 éxitos) → velocista@4#2 (3 éxitos) → velocista@4#1 (3 éxitos) → velocista@4#4 (2 éxitos) → velocista@4#3 (2 éxitos) → AZ8.3 (1 éxitos)

##### Turno 1.1 — AZ8.1 → velocista@4#1
`Antes:` AZ8.1 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` velocista@4#1 PS 232/232 · AG 170/170 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de velocista@4#1 (5 vs 2): ataque anulado
> Desvío: AZ8.1 pierde 100 AG
> velocista@4#1 contraataca (−40 AG)
> Defensa esquivar de AZ8.1 (3 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE velocista@4#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.1 → velocista@4#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.1 ataca con AS: −2 dados (6→4)
> velocista@4#1 queda Expuesto
> velocista@4#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → velocista@4#1: impacto agravado · bruto 133 → tras defensas 117 · AG −90 · PS −27 · total 117 · reacción −20 AG
> → Acción Adicional (−20 AG):
> AZ8.1 ataca con AS: −2 dados (6→4)
> velocista@4#1 sin AG para reaccionar
> velocista@4#1 queda Expuesto
> velocista@4#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → velocista@4#1: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
**[FOCO]** velocista@4#1 (rango 1/4) · daño a PS 127 (foco 127 · splash 0) · letales 0
`Después:` PJ velocista@4#1 105/232 · velocista@4#2 232/232 · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.2 — AZ8.4 → velocista@4#1
`Antes:` AZ8.4 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` velocista@4#1 PS 105/232 · AG 17/170 · RC 3/9 · EE — · rango de PS 1/4
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (3/9)
> velocista@4#1 sin AG para reaccionar
> velocista@4#1 queda Expuesto
> velocista@4#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → velocista@4#1: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> velocista@4#1 sin AG para reaccionar
> velocista@4#1 queda Expuesto
> velocista@4#1 queda Moribundo
> velocista@4#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → velocista@4#1: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.4 ataca con AS: −2 dados (6→4)
> velocista@4#1 sin AG para reaccionar
> velocista@4#1 queda Expuesto
> velocista@4#1 cae (KO)
> [RESULTADO] AZ8.4 → velocista@4#1: impacto basico · bruto 53 → tras defensas 37 · AG −17 · PS −20 · total 37 · sin reacción
**[FOCO]** velocista@4#1 (rango 1/4) · daño a PS 105 (foco 105 · splash 0) · letales 1 · overkill 115
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 232/232 · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.3 — AZ8.2 → velocista@4#2
`Antes:` AZ8.2 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` velocista@4#2 PS 232/232 · AG 170/170 · RC 3/9 · EE — · rango de PS 1/3
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Choque de FUE: velocista@4#2 es derribado
> Defensa desviar de velocista@4#2 (3 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 60 AG
> velocista@4#2 contraataca (−40 AG)
> Choque de FUE: velocista@4#2 es derribado
> Defensa esquivar de AZ8.2 (3 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE velocista@4#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → velocista@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de velocista@4#2 (2 vs 1): ataque anulado
> Desvío: AZ8.2 pierde 40 AG
> velocista@4#2 contraataca (−40 AG)
> Defensa esquivar de AZ8.2 (3 vs 3): ataque anulado
> [RESULTADO] CONTRATAQUE velocista@4#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → velocista@4#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ8.2 ataca con AS: −2 dados (6→4)
> Defensa desviar de velocista@4#2 (2 vs 2): ataque anulado
> Desvío: AZ8.2 pierde 40 AG
> [RESULTADO] AZ8.2 → velocista@4#2: ataque anulado (defensa desviar) · reacción −20 AG
**[FOCO]** velocista@4#2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 232/232 · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 340/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.4 — velocista@4#2 → AZ8.1
`Antes:` velocista@4#2 PS 232/232 · AG 30/170 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 340/340 · AG 41/181 · RC 3/9 · EE — · rango de PS 1/4
> velocista@4#2 se levanta
> velocista@4#2 recupera 17 AG
> velocista@4#2 +2 RC (5/9)
> velocista@4#2 gasta 3 RC en Cierre (2 RC)
> Cierre de velocista@4#2: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ8.1 (3 vs 2): ataque anulado
> [RESULTADO] velocista@4#2 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de velocista@4#2:
> velocista@4#2 ataca con AS: −2 dados (6→4)
> Defensa esquivar de AZ8.1 (4 vs 3): ataque anulado
> [RESULTADO] velocista@4#2 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de velocista@4#2:
> velocista@4#2 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> [RESULTADO] velocista@4#2 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 50 (foco 50 · splash 0) · letales 0
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 232/232 · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 290/340 · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.6 — velocista@4#4 → AZ8.1
`Antes:` velocista@4#4 PS 232/232 · AG 170/170 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 290/340 · AG 1/181 · RC 3/9 · EE marca 2/6 (contadores, sin activar) · rango de PS 1/4
> velocista@4#4 recupera 17 AG
> velocista@4#4 +2 RC (5/9)
> velocista@4#4 gasta 3 RC en Cierre (2 RC)
> Cierre de velocista@4#4: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Expuesto
> AZ8.1 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] velocista@4#4 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −1 · PS −49 · total 50 · sin reacción
> Ataque AS de velocista@4#4:
> velocista@4#4 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> [RESULTADO] velocista@4#4 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción principal comprada (−60 AG):
> velocista@4#4 gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de velocista@4#4: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ8.1 sin AG para reaccionar
> [RESULTADO] velocista@4#4 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de velocista@4#4:
> velocista@4#4 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> AZ8.1 sufre Marca (1 ciclo)
> [RESULTADO] velocista@4#4 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de velocista@4#4:
> velocista@4#4 ataca con AS: −2 dados (6→4)
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Moribundo
> AZ8.1 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] velocista@4#4 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 290 (foco 290 · splash 0) · letales 1 · overkill 19
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 232/232 · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340~ · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.7 — velocista@4#3 → AZ8.1
`Antes:` velocista@4#3 PS 232/232 · AG 170/170 · RC 3/9 · EE —
`Objetivo:` AZ8.1 PS 0/340 · AG 18/181 · RC 3/9 MORIBUNDO · EE marca [1 ciclo] · marca 3/6 contadores · herida 3/6 (contadores, sin activar) · rango de PS 1/4
> velocista@4#3 recupera 17 AG
> velocista@4#3 +2 RC (5/9)
> velocista@4#3 gasta 3 RC en Cierre (2 RC)
> Cierre de velocista@4#3: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Expuesto
> AZ8.1 cae (KO)
> [RESULTADO] velocista@4#3 → AZ8.1: impacto critico · bruto 155 → tras defensas 130 · AG −18 · PS −112 · total 130 · sin reacción
**[FOCO]** AZ8.1 (rango 1/4) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 112
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 232/232 · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 1.8 — AZ8.3 → velocista@4#2
`Antes:` AZ8.3 PS 340/340 · AG 181/181 · RC 0/9 · EE —
`Objetivo:` velocista@4#2 PS 232/232 · AG 27/170 · RC 2/9 · EE — · rango de PS 1/3
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (3/9)
> velocista@4#2 queda Expuesto
> velocista@4#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → velocista@4#2: impacto critico · bruto 240 → tras defensas 224 · AG −7 · PS −217 · total 224 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> velocista@4#2 sin AG para reaccionar
> velocista@4#2 queda Expuesto
> velocista@4#2 queda Moribundo
> velocista@4#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → velocista@4#2: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> velocista@4#2 sin AG para reaccionar
> velocista@4#2 queda Expuesto
> velocista@4#2 cae (KO)
> [RESULTADO] AZ8.3 → velocista@4#2: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
**[FOCO]** velocista@4#2 (rango 1/3) · daño a PS 232 (foco 232 · splash 0) · letales 1 · overkill 185
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 2
**Iniciativa:** AZ8.1 (3 éxitos) → AZ8.3 (3 éxitos) → velocista@4#4 (3 éxitos) → AZ8.2 (3 éxitos) → velocista@4#2 (3 éxitos) → velocista@4#1 (2 éxitos) → velocista@4#3 (2 éxitos) → AZ8.4 (1 éxitos)

##### Turno 2.2 — AZ8.3 → velocista@4#3
`Antes:` AZ8.3 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` velocista@4#3 PS 232/232 · AG 170/170 · RC 2/9 · EE — · rango de PS 1/2
> AZ8.3 +3 RC por daño a PS (6/9)
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> Defensa desviar de velocista@4#3 (3 vs 2): ataque anulado
> Desvío: AZ8.3 pierde 60 AG
> velocista@4#3 contraataca (−40 AG)
> Defensa esquivar de AZ8.3 (4 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE velocista@4#3 → AZ8.3: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.3 → velocista@4#3: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> Defensa desviar de velocista@4#3 (2 vs 2): ataque anulado
> Desvío: AZ8.3 pierde 40 AG
> velocista@4#3 contraataca (−40 AG)
> Defensa esquivar de AZ8.3 (6 vs 4): ataque anulado
> [RESULTADO] CONTRATAQUE velocista@4#3 → AZ8.3: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.3 → velocista@4#3: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> AZ8.3 ataca con AS: −2 dados (6→4)
> Defensa desviar de velocista@4#3 (4 vs 0): ataque anulado
> Desvío: AZ8.3 pierde 80 AG
> [RESULTADO] AZ8.3 → velocista@4#3: ataque anulado (defensa desviar) · reacción −20 AG
**[FOCO]** velocista@4#3 (rango 1/2) · daño a PS 0 (foco 0 · splash 0) · letales 0
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 340/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.3 — velocista@4#4 → AZ8.2
`Antes:` velocista@4#4 PS 232/232 · AG 70/170 · RC 1/9 · EE —
`Objetivo:` AZ8.2 PS 340/340 · AG 0/181 · RC 3/9 · EE — · rango de PS 1/3
> velocista@4#4 +4 RC por daño a PS (5/9)
> velocista@4#4 recupera 17 AG
> velocista@4#4 +2 RC (7/9)
> velocista@4#4 gasta 3 RC en Cierre (4 RC)
> Cierre de velocista@4#4: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Expuesto
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] velocista@4#4 → AZ8.2: impacto critico · bruto 155 → tras defensas 130 · AG −0 · PS −130 · total 130 · sin reacción
> Ataque AS de velocista@4#4:
> velocista@4#4 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> [RESULTADO] velocista@4#4 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción principal comprada (−60 AG):
> velocista@4#4 gasta 3 RC en Cierre (1 RC)
> Cierre de velocista@4#4: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Expuesto
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] velocista@4#4 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −18 · PS −32 · total 50 · sin reacción
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 212 (foco 212 · splash 0) · letales 0
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 232/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 128/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.4 — AZ8.2 → velocista@4#3
`Antes:` AZ8.2 PS 128/340 · AG 18/181 · RC 3/9 · EE herida 4/6 (contadores, sin activar) · marca 2/6 (contadores, sin activar)
`Objetivo:` velocista@4#3 PS 232/232 · AG 30/170 · RC 2/9 · EE — · rango de PS 1/2
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (6/9)
> Defensa desviar de velocista@4#3 (5 vs 1): ataque anulado
> Desvío: AZ8.2 pierde 100 AG
> [RESULTADO] AZ8.2 → velocista@4#3: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.2 ataca con AS: −2 dados (6→4)
> velocista@4#3 sin AG para reaccionar
> velocista@4#3 queda Expuesto
> velocista@4#3 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → velocista@4#3: impacto basico · bruto 53 → tras defensas 37 · AG −10 · PS −27 · total 37 · sin reacción
**[FOCO]** velocista@4#3 (rango 1/2) · daño a PS 27 (foco 27 · splash 0) · letales 0
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 205/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 128/340 · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.7 — velocista@4#3 → AZ8.2
`Antes:` velocista@4#3 PS 205/232 · AG 17/170 · RC 2/9 · EE —
`Objetivo:` AZ8.2 PS 128/340 · AG 0/181 · RC 6/9 · EE herida 4/6 (contadores, sin activar) · marca 2/6 (contadores, sin activar) · rango de PS 1/3
> velocista@4#3 +1 RC por daño a PS (3/9)
> velocista@4#3 recupera 17 AG
> velocista@4#3 +2 RC (5/9)
> velocista@4#3 gasta 3 RC en Cierre (2 RC)
> Cierre de velocista@4#3: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Expuesto
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> AZ8.2 sufre Vulnerabilidad (Herida) (1 ciclo)
> [RESULTADO] velocista@4#3 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> Ataque AS de velocista@4#3:
> velocista@4#3 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Moribundo
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] velocista@4#3 → AZ8.2: impacto critico · bruto 135 → tras defensas 130 · AG −0 · PS −130 · total 130 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de velocista@4#3:
> velocista@4#3 ataca con AS: −2 dados (6→4)
> AZ8.2 sin AG para reaccionar
> AZ8.2 sufre Marca (1 ciclo)
> [RESULTADO] velocista@4#3 → AZ8.2: impacto agravado · bruto 75 → tras defensas 70 · AG −0 · PS −70 · total 70 · sin reacción
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 128 (foco 128 · splash 0) · letales 1 · overkill 122
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 205/232 · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 0/340~ · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 2.8 — AZ8.4 → velocista@4#3
`Antes:` AZ8.4 PS 340/340 · AG 161/181 · RC 3/9 · EE —
`Objetivo:` velocista@4#3 PS 205/232 · AG 14/170 · RC 2/9 · EE — · rango de PS 1/2
> AZ8.4 +3 RC por daño a PS (6/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> velocista@4#3 sin AG para reaccionar
> velocista@4#3 queda Expuesto
> velocista@4#3 queda Moribundo
> velocista@4#3 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.4 → velocista@4#3: impacto critico · bruto 240 → tras defensas 224 · AG −14 · PS −210 · total 224 · sin reacción
> → Acción Secundaria (AS):
> AZ8.4 ataca con AS: −2 dados (6→4)
> velocista@4#3 sin AG para reaccionar
> velocista@4#3 queda Expuesto
> velocista@4#3 cae (KO)
> [RESULTADO] AZ8.4 → velocista@4#3: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
**[FOCO]** velocista@4#3 (rango 1/2) · daño a PS 205 (foco 205 · splash 0) · letales 1 · overkill 105
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 0/232† · velocista@4#4 232/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 0/340~ · AZ8.3 340/340 · AZ8.4 340/340

#### Ciclo 3
**Iniciativa:** velocista@4#1 (4 éxitos) → AZ8.1 (3 éxitos) → velocista@4#2 (3 éxitos) → AZ8.3 (3 éxitos) → velocista@4#3 (2 éxitos) → velocista@4#4 (2 éxitos) → AZ8.4 (2 éxitos) → AZ8.2 (0 éxitos)

##### Turno 3.4 — AZ8.3 → velocista@4#4
`Antes:` AZ8.3 PS 340/340 · AG 0/181 · RC 9/9 · EE —
`Objetivo:` velocista@4#4 PS 232/232 · AG 27/170 · RC 1/9 · EE — · rango de PS 1/1
> AZ8.3 recupera 18 AG
> AZ8.3 +3 RC (9/9)
> velocista@4#4 queda Expuesto
> velocista@4#4 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → velocista@4#4: impacto agravado · bruto 133 → tras defensas 117 · AG −7 · PS −110 · total 117 · reacción −20 AG
> → Acción Secundaria (AS):
> AZ8.3 ataca con AS: −2 dados (6→4)
> velocista@4#4 sin AG para reaccionar
> velocista@4#4 queda Expuesto
> velocista@4#4 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.3 → velocista@4#4: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
**[FOCO]** velocista@4#4 (rango 1/1) · daño a PS 210 (foco 210 · splash 0) · letales 0
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 0/232† · velocista@4#4 22/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 0/340~ · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.6 — velocista@4#4 → AZ8.2
`Antes:` velocista@4#4 PS 22/232 · AG 17/170 · RC 1/9 · EE —
`Objetivo:` AZ8.2 PS 0/340 · AG 18/181 · RC 6/9 MORIBUNDO · EE herida [1 ciclo] · marca [1 ciclo] · rango de PS 1/3
> velocista@4#4 +3 RC por daño a PS (4/9)
> velocista@4#4 recupera 17 AG
> velocista@4#4 +2 RC (6/9)
> velocista@4#4 gasta 3 RC en Cierre (3 RC)
> Cierre de velocista@4#4: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Expuesto
> AZ8.2 cae (KO)
> [RESULTADO] velocista@4#4 → AZ8.2: impacto critico · bruto 155 → tras defensas 150 · AG −18 · PS −132 · total 150 · sin reacción
**[FOCO]** AZ8.2 (rango 1/3) · daño a PS 0 (foco 0 · splash 0) · letales 0 · overkill 132
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 0/232† · velocista@4#4 22/232
`Después:` AZ AZ8.1 0/340† · AZ8.2 0/340† · AZ8.3 340/340 · AZ8.4 340/340

##### Turno 3.7 — AZ8.4 → velocista@4#4
`Antes:` AZ8.4 PS 340/340 · AG 179/181 · RC 9/9 · EE —
`Objetivo:` velocista@4#4 PS 22/232 · AG 34/170 · RC 3/9 · EE — · rango de PS 1/1
> AZ8.4 +2 RC por daño a PS (9/9)
> AZ8.4 recupera 18 AG
> AZ8.4 +3 RC (9/9)
> velocista@4#4 queda Expuesto
> velocista@4#4 queda Moribundo
> velocista@4#4 cae (KO)
> [RESULTADO] AZ8.4 → velocista@4#4: impacto critico · bruto 240 → tras defensas 224 · AG −14 · PS −210 · total 224 · reacción −20 AG
**[FOCO]** velocista@4#4 (rango 1/1) · daño a PS 22 (foco 22 · splash 0) · letales 1 · overkill 202
`Después:` PJ velocista@4#1 0/232† · velocista@4#2 0/232† · velocista@4#3 0/232† · velocista@4#4 0/232†
`Después:` AZ AZ8.1 0/340† · AZ8.2 0/340† · AZ8.3 340/340 · AZ8.4 340/340

### Resultado final

| Bando | Unidad | PS | AG | RC | Daño infligido | Impactos | Críticos | EE aplicadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | velocista@4#1 | 0/232 | 0/170 | 3/9 | 0 | 0 | 0 | 0 |
| PJ | velocista@4#2 | 0/232 | 0/170 | 2/9 | 50 | 1 | 0 | 0 |
| PJ | velocista@4#3 | 0/232 | 0/170 | 2/9 | 380 | 4 | 2 | 0 |
| PJ | velocista@4#4 | 0/232 | 0/170 | 3/9 | 690 | 9 | 3 | 0 |
| AZ | AZ8.1 | 0/340 | 0/181 | 3/9 | 234 | 2 | 0 | 7 |
| AZ | AZ8.2 | 0/340 | 0/181 | 6/9 | 37 | 1 | 0 | 7 |
| AZ | AZ8.3 | 340/340 | 18/181 | 9/9 | 692 | 5 | 1 | 0 |
| AZ | AZ8.4 | 340/340 | 181/181 | 9/9 | 836 | 6 | 2 | 0 |

**Estado del bando PJ:** 0/4 vivos · PS 0.0% del inicial. **Bando AZ:** 2/4 vivos · PS 50.0%.

**Ganador:** las AZ8.

### Lectura del combate

- **Focus-fire PJ:** 6 turnos, 680 de daño a PS; 100.0% fue al objetivo elegido y 0.0% a splash. Objetivo más castigado: AZ8.1 con 340 (50.0%). 2 letales, 385 de overkill, 2 cambios de objetivo (1 forzado por muerte).
- **Focus-fire AZ:** 9 turnos, 928 de daño a PS; 100.0% al foco y 0.0% a splash. Objetivo más castigado: velocista@4#1 con 232 (25.0%). 4 letales, 607 de overkill, 5 cambios (3 forzados).
- **AOE:** Sin ataques de área multiobjetivo. 0 ataques marcados como área resueltos contra un solo objetivo (ruta 1v1).
- **Iniciativa:** ciclos re-tirados: 2; media 7.00 cambios de posición por ciclo; primer actor distinto en 1/2.

---

## Análisis agregado de los nueve combates

### 1. Focus-fire

El selector de grupo no es aleatorio: en cada turno elige al rival vivo con menos PS y mantiene el orden estable ante empates. La tabla mide qué produce esa regla en la práctica.

| Bando | Turnos | Daño a PS | Al foco | Splash | Concentración media (top rival) | Letales | Overkill | Cambios de objetivo | Forzados por muerte |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PJ | 45 | 3553 | 100.0% | 0.0% | 78.6% | 9 | 1466 (41.3%) | 8 (0.18/turno) | 5 |
| AZ | 86 | 8452 | 100.0% | 0.0% | 26.0% | 36 | 6320 (74.8%) | 46 (0.53/turno) | 20 |

Lectura: con un selector «menos PS», el foco es estricto por construcción; lo que varía es cuánto se dispersa el daño por AOE, cuántos cambios de objetivo provoca una muerte y cuánto se desperdicia en overkill. La concentración media es el daño efectivo al rival más castigado dividido por el daño efectivo total del bando en cada combate. Cuando un bando mata, ese daño se reparte entre todas las víctimas (cada una aporta como máximo su PS), así que la concentración «top rival» cae aunque el selector siga siendo estricto; por eso el overkill y los cambios forzados son las métricas que mejor describen el coste de la secuencia de foco.

| Combate | Turnos PJ | Daño a PS PJ | Foco PJ | Concentración PJ | Letales PJ | Overkill PJ | Turnos AZ | Daño a PS AZ | Foco AZ | Letales AZ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador | 6 | 730 | 100.0% | 45.9% | 2 | 350 | 9 | 928 | 100.0% | 4 |
| Destructor | 5 | 602 | 100.0% | 56.5% | 1 | 145 | 10 | 1128 | 100.0% | 4 |
| Guardián | 5 | 340 | 100.0% | 100.0% | 1 | 225 | 10 | 928 | 100.0% | 4 |
| Cronomante | 2 | 290 | 100.0% | 100.0% | 1 | 74 | 7 | 528 | 100.0% | 4 |
| Futurista | 7 | 20 | 100.0% | 100.0% | 0 | 0 | 12 | 728 | 100.0% | 4 |
| Chamán | 4 | 541 | 100.0% | 61.0% | 1 | 140 | 8 | 968 | 100.0% | 4 |
| Segador | 4 | 309 | 100.0% | 93.9% | 1 | 147 | 9 | 788 | 100.0% | 4 |
| Aberrante | 6 | 41 | 100.0% | 100.0% | 0 | 0 | 12 | 1528 | 100.0% | 4 |
| Velocista | 6 | 680 | 100.0% | 50.0% | 2 | 385 | 9 | 928 | 100.0% | 4 |

### 2. AOE: mitad / tercio

Fix 16 del motor: un área hace **una única tirada de Técnica** y cada defensor resuelve su reacción por separado. Las áreas circulares alcanzan a la **mitad** de las criaturas; el resto de formas, a un **tercio** (mínimo 1). La instrumentación expande las llamadas a `resolverAtaqueArea` al equipo rival vivo, de modo que un área resuelta por esa ruta no se queda en un solo defensor. En estos combates, sin embargo, la IA resolvió las áreas por la ruta 1v1 (`resolverAtaque`), que solo ve al objetivo de foco.

**Sonda controlada** (`resolverAtaqueArea`, misma semilla por tamaño, cazador@4 contra n AZ8):

| n objetivos | Circular: impactados | Cobertura | Cono: impactados | Cobertura | Regla directa `objetivosArea(n, forma)` |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 100.0% | 1 | 100.0% | circular 1 · cono 1 |
| 2 | 2 | 100.0% | 2 | 100.0% | circular 2 · cono 2 |
| 3 | 2 | 66.7% | 2 | 66.7% | circular 2 · cono 2 |
| 4 | 2 | 50.0% | 2 | 50.0% | circular 2 · cono 2 |
| 5 | 3 | 60.0% | 2 | 40.0% | circular 3 · cono 2 |
| 6 | 3 | 50.0% | 2 | 33.3% | circular 3 · cono 2 |
| 7 | 3 | 42.9% | 2 | 28.6% | circular 3 · cono 2 |
| 8 | 3 | 37.5% | 2 | 25.0% | circular 3 · cono 2 |

Ataques que el motor marcó como área y resolvió contra **un solo objetivo** por la ruta 1v1 de `turnoIA`: **14**. Esa es la limitación conocida del combate de grupo: si el área no pasa por `resolverAtaqueArea`, no alcanza a la mitad/tercio del equipo. La instrumentación no reescribe ese daño; solo lo cuenta, para no duplicar la resolución.

Los datos observados confirman el redondeo hacia arriba: circular = ⌈n/2⌉, cono = ⌈n/3⌉, con mínimo 1. Para n=4, un área circular golpea a 2 de 4 y una no circular a 2 de 4; para n=8, 4 y 3 respectivamente.

**Ataques de área multiobjetivo observados en los nueve combates:**

Ninguno. La IA sí usó ataques marcados como área, pero la ruta 1v1 los resolvió contra un único objetivo (ver recuento anterior). No hubo eventos multiobjetivo; la regla mitad/tercio queda verificada por la sonda controlada.

### 3. Iniciativa re-tirada

La iniciativa se re-tira al inicio de cada ciclo (éxitos de VOL + bono; desempate por seises y moneda justa). No hay orden fijo: se mide cuántas posiciones cambian y si el primer actor del ciclo se repite.

| Combate | Ciclos | Cambios medios por ciclo (de 8) | Ciclos con primer actor distinto | Primeros actores distintos | Daño del bando que abre |
| --- | --- | --- | --- | --- | --- |
| Cazador | 3 | 4.50 | 1/2 | 2 | 928 (56.0%) |
| Destructor | 3 | 6.50 | 1/2 | 2 | 1128 (65.2%) |
| Guardián | 3 | 6.50 | 1/2 | 2 | 572 (45.1%) |
| Cronomante | 2 | 8.00 | 1/1 | 2 | 528 (64.5%) |
| Futurista | 3 | 6.50 | 2/2 | 3 | 728 (97.3%) |
| Chamán | 3 | 7.50 | 2/2 | 3 | 825 (54.7%) |
| Segador | 3 | 6.50 | 2/2 | 3 | 788 (71.8%) |
| Aberrante | 3 | 7.00 | 1/2 | 2 | 1528 (97.4%) |
| Velocista | 3 | 7.00 | 1/2 | 2 | 696 (43.3%) |

**Agregado:**

- Ciclos re-tirados: 17. Cambios medios: 6.59 de 8 posiciones por ciclo (82.4%).
- El primer actor cambió respecto al ciclo anterior en 12/17 ciclos (70.6%).
- El bando PJ abrió 4 ciclos; el bando AZ, 22.
- El bando que abrió el ciclo infligió más daño que el rival en 18/26 ciclos (69.2%). Es una asociación descriptiva, no causal: el que abre suele tener más unidades vivas y más acciones en ese ciclo.
- Daño medio del ciclo cuando abre PJ (n=4): 85.0 PJ vs 267.8 AZ. Cuando abre AZ (n=22): 146.0 PJ vs 335.5 AZ.

**Sonda de iniciativa (20 re-tiradas, 4 cazadores@4 vs 4 AZ8, sin combate):**

Cambios medios: 6.79/8 por ciclo · primer actor distinto en 15/19 ciclos · abre PJ 1/20 · abre AZ 19/20.

| Ciclo | Orden (éxitos) | Cambios | Primer actor |
| --- | --- | --- | --- |
| 1 | AZ8.1 4 → AZ8.4 3 → AZ8.2 3 → cazador@4#2 3 → AZ8.3 3 → cazador@4#3 2 → cazador@4#1 2 → cazador@4#4 2 | — | — |
| 2 | AZ8.2 5 → AZ8.1 4 → AZ8.4 2 → AZ8.3 2 → cazador@4#1 2 → cazador@4#3 1 → cazador@4#2 1 → cazador@4#4 1 | 6/8 | cambió |
| 3 | AZ8.2 6 → AZ8.4 5 → AZ8.3 3 → cazador@4#3 2 → AZ8.1 1 → cazador@4#1 1 → cazador@4#4 1 → cazador@4#2 0 | 7/8 | igual |
| 4 | AZ8.1 6 → AZ8.4 5 → AZ8.2 3 → cazador@4#4 2 → cazador@4#1 2 → AZ8.3 2 → cazador@4#2 1 → cazador@4#3 1 | 7/8 | cambió |
| 5 | AZ8.4 5 → AZ8.2 4 → AZ8.3 3 → AZ8.1 2 → cazador@4#2 2 → cazador@4#1 1 → cazador@4#3 1 → cazador@4#4 0 | 8/8 | cambió |
| 6 | AZ8.3 6 → AZ8.4 4 → cazador@4#4 3 → AZ8.1 2 → cazador@4#2 2 → cazador@4#3 2 → cazador@4#1 2 → AZ8.2 1 | 6/8 | cambió |
| 7 | AZ8.4 5 → AZ8.1 4 → AZ8.2 3 → cazador@4#4 3 → AZ8.3 2 → cazador@4#1 2 → cazador@4#2 1 → cazador@4#3 0 | 8/8 | cambió |
| 8 | AZ8.1 4 → AZ8.3 3 → AZ8.2 2 → cazador@4#1 2 → AZ8.4 2 → cazador@4#4 2 → cazador@4#3 2 → cazador@4#2 2 | 7/8 | cambió |
| 9 | AZ8.1 5 → AZ8.4 4 → AZ8.2 3 → cazador@4#1 3 → AZ8.3 2 → cazador@4#2 1 → cazador@4#3 1 → cazador@4#4 0 | 4/8 | igual |
| 10 | AZ8.4 3 → AZ8.3 3 → AZ8.2 3 → cazador@4#3 2 → cazador@4#2 2 → cazador@4#1 2 → AZ8.1 2 → cazador@4#4 0 | 6/8 | cambió |
| 11 | AZ8.4 4 → AZ8.2 3 → cazador@4#2 2 → cazador@4#3 2 → cazador@4#1 2 → AZ8.3 1 → AZ8.1 1 → cazador@4#4 0 | 4/8 | igual |
| 12 | AZ8.2 4 → AZ8.1 4 → AZ8.4 3 → cazador@4#1 2 → AZ8.3 2 → cazador@4#3 2 → cazador@4#4 1 → cazador@4#2 1 | 8/8 | cambió |
| 13 | AZ8.1 4 → AZ8.3 4 → cazador@4#3 3 → AZ8.2 2 → AZ8.4 2 → cazador@4#2 2 → cazador@4#4 1 → cazador@4#1 0 | 7/8 | cambió |
| 14 | AZ8.2 6 → AZ8.4 4 → AZ8.1 3 → cazador@4#1 1 → cazador@4#2 1 → cazador@4#4 1 → cazador@4#3 1 → AZ8.3 1 | 8/8 | cambió |
| 15 | AZ8.4 5 → AZ8.3 4 → cazador@4#2 3 → cazador@4#1 2 → cazador@4#4 1 → cazador@4#3 1 → AZ8.2 1 → AZ8.1 1 | 7/8 | cambió |
| 16 | AZ8.2 4 → AZ8.4 4 → AZ8.1 4 → cazador@4#4 2 → cazador@4#3 1 → cazador@4#2 1 → AZ8.3 1 → cazador@4#1 0 | 8/8 | cambió |
| 17 | AZ8.2 6 → AZ8.1 5 → cazador@4#3 3 → AZ8.4 3 → AZ8.3 3 → cazador@4#4 1 → cazador@4#2 1 → cazador@4#1 0 | 6/8 | igual |
| 18 | AZ8.3 2 → cazador@4#2 2 → cazador@4#1 2 → AZ8.4 2 → cazador@4#3 2 → AZ8.1 2 → cazador@4#4 1 → AZ8.2 1 | 7/8 | cambió |
| 19 | AZ8.1 4 → AZ8.3 3 → cazador@4#3 3 → cazador@4#4 3 → AZ8.4 3 → cazador@4#2 2 → AZ8.2 2 → cazador@4#1 1 | 8/8 | cambió |
| 20 | cazador@4#3 3 → AZ8.1 3 → AZ8.4 3 → cazador@4#2 3 → AZ8.3 2 → cazador@4#1 1 → AZ8.2 1 → cazador@4#4 0 | 7/8 | cambió |

_La sonda usa las mismas unidades y el mismo contrato que los combates, pero no aplica daño: aísla el comportamiento de la re-tirada._

Ejemplo de mayor reordenamiento: ciclo 2 con 8/8 posiciones cambiadas (AZ8.4 4 → AZ8.3 3 → destructor@4#4 3 → AZ8.1 3 → destructor@4#3 3 → destructor@4#1 2 → AZ8.2 2 → destructor@4#2 1).

### Resumen de los nueve transcripts

La muestra aleatoria cayó en **9 derrotas de las AZ8**. Con los winrates de referencia de `az_grupo.csv` para 4v4 Ánima 4, la probabilidad de encadenar nueve derrotas es aproximadamente **24.1%**: no es un resultado atípico, es el resultado esperado de un formato donde el bando PJ gana entre 0,5% y 24,5% según la clase. Los transcripts no se han seleccionado por resultado; las semillas son aleatorias y se declaran.


| # | Clase | Semilla | Ganador | Ciclos | Vivos PJ / AZ | PS PJ % | PS AZ % | Winrate ref. 4v4 á4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Cazador | 461258969 | AZ | 3 | 0/4 · 2/4 | 0.0% | 41.9% | 14.5% |
| 2 | Destructor | 461363698 | AZ | 3 | 0/4 · 3/4 | 0.0% | 55.7% | 24.5% |
| 3 | Guardián | 461468427 | AZ | 3 | 0/4 · 3/4 | 0.0% | 75.0% | 11.0% |
| 4 | Cronomante | 461573156 | AZ | 2 | 0/4 · 4/4 | 0.0% | 75.0% | 11.5% |
| 5 | Futurista | 461677885 | AZ | 3 | 0/4 · 4/4 | 0.0% | 98.5% | 0.5% |
| 6 | Chamán | 461782614 | AZ | 3 | 0/4 · 3/4 | 0.0% | 59.5% | 23.5% |
| 7 | Segador | 461887343 | AZ | 3 | 0/4 · 3/4 | 0.0% | 73.6% | 13.0% |
| 8 | Aberrante | 461992072 | AZ | 3 | 0/4 · 4/4 | 0.0% | 97.0% | 10.0% |
| 9 | Velocista | 462096801 | AZ | 3 | 0/4 · 2/4 | 0.0% | 50.0% | 20.5% |

_Fin de los nueve transcripts._
