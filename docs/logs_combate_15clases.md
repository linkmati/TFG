# Logs de combate — 15 clases (8 batallas)

> Documento generado automáticamente por `gen_logs_15clases.js` a partir del simulador SOTS Carbono 0.14. Cada batalla es un encuentro real resuelto por el motor, con **log íntegro turno a turno** (`truncarLog: 0`).

**Fecha de generación:** 2026-12-03  
**Semilla maestra del reparto:** 20261203  
**Formato de campaña:** 8 batallas · 30 slots de PJ · 15 clases × 2 apariciones exactas.

## Índice y matriz de apariciones

**Resumen:** 6 batallas de 4 PJ + 2 batallas de 3 PJ = **24 + 6 = 30 slots**. Las 15 clases se barajaron con RNG sembrado y ninguna fiesta repite clase; cada clase aparece **exactamente 2 veces**.

### Matriz de apariciones

| Clase | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 | Total | Batallas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador | — | ● | — | — | ● | — | — | — | 2 | 2, 5 |
| Destructor | — | ● | ● | — | — | — | — | — | 2 | 2, 3 |
| Guardián | ● | ● | — | — | — | — | — | — | 2 | 1, 2 |
| Cronomante | — | — | — | ● | — | — | — | ● | 2 | 4, 8 |
| Futurista | — | — | — | — | — | — | ● | ● | 2 | 7, 8 |
| Chamán | — | — | ● | — | — | — | ● | — | 2 | 3, 7 |
| Segador | — | — | ● | — | — | ● | — | — | 2 | 3, 6 |
| Aberrante | — | — | — | ● | ● | — | — | — | 2 | 4, 5 |
| Velocista | — | — | — | — | ● | — | ● | — | 2 | 5, 7 |
| Tormenta | — | — | — | — | ● | ● | — | — | 2 | 5, 6 |
| Fénix | ● | ● | — | — | — | — | — | — | 2 | 1, 2 |
| Arquitecto | — | — | — | ● | — | ● | — | — | 2 | 4, 6 |
| Tejedor | — | — | — | — | — | — | ● | ● | 2 | 7, 8 |
| Múltiple | — | — | ● | — | — | — | — | ● | 2 | 3, 8 |
| Psiónico | ● | — | — | ● | — | — | — | — | 2 | 1, 4 |

<!-- apariciones-clases: cazador=2; destructor=2; guardian=2; cronomante=2; futurista=2; chaman=2; segador=2; aberrante=2; velocista=2; tormenta=2; fenix=2; arquitecto=2; tejedor=2; multiple=2; psionico=2 -->

### Cobertura de variantes enemigas

| Variante | Batallas | Unidades |
| --- | --- | --- |
| basico | 1, 2, 5, 7, 8 | 7 |
| rango | 2, 4, 5, 7, 8 | 8 |
| light | 2, 4, 5, 7, 8 | 8 |
| heavy | 2, 4, 5, 7, 8 | 6 |
| area | 1, 2, 5, 8 | 8 |
| jefe (jefes) | 3, 6 | 4 |

<!-- variantes: basico,rango,light,heavy,area -->

### Calendario de batallas

| Batalla | Formato | Ánima | Estructura | Seed | Ganador | Ciclos | Variantes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 3v3 | 1 | Singular | 20261304 | PJ | 5 | basico, area |
| 2 | 4v4 | 1 | 2 Oleadas | 20261414 | PJ | 10 | area, rango, heavy, light, basico |
| 3 | 4v2 (Jefes) | 5 | Singular | 20261510 | PJ | 4 | jefe |
| 4 | 4v4 | 5 | Singular | 20261604 | PJ | 5 | heavy, rango, light |
| 5 | 4v6 (Horda) | 5 | Singular | 20261706 | Enemigo | 6 | area, basico, heavy, light, rango |
| 6 | 3v2 (Jefes) | 9 | 2 Oleadas | 20261810 | Enemigo | 9 | jefe |
| 7 | 4v4 | 9 | Singular | 20261904 | PJ | 5 | basico, light, rango, heavy |
| 8 | 4v6 (Horda) | 9 | 2 Oleadas | 20262012 | Enemigo | 5 | rango, basico, light, area, heavy |

### Configuración del motor

- **Builds/Pilotos:** v5 Free-Form ML (`ml/anima_builds.json`, `politicaIA = "ml"`).
- **Tabla de amenazas:** `FLAT_E` AZ20 (`AZ20`, daño usual máximo 270).
- **Variantes enemigas:** 5 equiprobables (`basico`, `rango`, `light`, `heavy`, `area`) + jefes canónicos.
- **Equipo libre:** Carga y 14 tipos de arma de `Armas.md`; armadura/escudo/arma con pesos y grados.
- **Proficiencia:** +1 éxito asegurado; **Penalización:** −1 éxito, sin modificar dados.
- **Acciones adicionales:** máximo por Carga (3 / 2 / 1 AA según peso equipado).
- **Habilidades:** desbloqueo progresivo `--habs=ml` (`habilidadesAnima = "ml"`).
- **Logs:** `batallaGrupo` con `truncarLog: 0`; no se recorta ninguna línea.

## Batallas

## Batalla 1 — 3v3 · Ánima 1 · Singular (1 oleada)

- **Formato:** 3 PJ vs 3 AZ
- **Ánima:** 1 · **AZ:** AZ1 · FLAT_E AZ20 (PS 185 / AG 110 / RS 200 / Daño 220)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261304
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** PJ
- **Ciclos:** 5 (O1 5)
- **Variantes enemigas:** basico, area

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Guardián | Vanguardia | FUE 5 / TEC 4 / AGI 4 / CON 4 / VOL 5 / MEN 3 / CAR 3 | PS 320 / AG 150 / RS 146 / RC 9 / Carga 8 | A3 · E3 · marcial W0 [—] (contundente) | Bendición<br>Alas Doradas<br>Esquirla Luminosa |
| Fénix | Duelista | FUE 5 / TEC 4 / AGI 4 / CON 5 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 120 / RS 146 / RC 10 / Carga 8 | A1 · E0 · doble W1 [1/3/2] (cortante) | Dominio Flamigero |
| Psiónico | Duelista | FUE 4 / TEC 4 / AGI 4 / CON 3 / VOL 5 / MEN 5 / CAR 3 | PS 200 / AG 180 / RS 26 / RC 12 / Carga 7 | A0 · E1 · guardia W6 [5/1/3] (cortante) | Potenciación Mental |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ1 · basico · O1 #1 | 1 | basico | 185 | 110 | 200 | 4 | 163 | 163 | 3 |
| AZ1 · area · O1 #2 | 1 | area | 185 | 110 | 200 | 4 | 163 | 163 | 3 |
| AZ1 · basico · O1 #3 | 1 | basico | 185 | 110 | 200 | 4 | 163 | 163 | 3 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ1 · basico · O1 #3 (PS 185/185) → Fénix (PS 350/350) → AZ1 · basico · O1 #1 (PS 185/185) → Guardián (PS 320/320) → Psiónico (PS 200/200) → AZ1 · area · O1 #2 (PS 185/185)

── Turno — AZ1 · basico · O1 #3 [AZ] · PS 185/185 · AG 30/110 · RC 1/3
   AZ1 · basico · O1 #3 recupera 11 AG
   AZ1 · basico · O1 #3 +1 RC (1/3)
   Psiónico gasta 1 RC en Interferencia Neural (queda 5/12 RC)
   AZ1 · basico · O1 #3 ataca a Psiónico (AP, quimico): 0 éxitos
   Defensa desviar de Psiónico (2 vs 0): ataque anulado
   Interferencia Neural: AZ1 · basico · O1 #3 recibe 20 psíquico y Rabia 2
   Desvío (+2 dif., 2 vs 0): AZ1 · basico · O1 #3 pierde 40 AG
   → Acción Secundaria (AS):
   Psiónico gasta 1 RC en Interferencia Neural (queda 4/12 RC)
   AZ1 · basico · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #3 ataca a Psiónico (AS, fuego): 0 éxitos
   Defensa desviar de Psiónico (2 vs 0): ataque anulado
   Interferencia Neural: AZ1 · basico · O1 #3 recibe 20 psíquico y Rabia 2
   Desvío (+2 dif., 2 vs 0): AZ1 · basico · O1 #3 pierde 40 AG

── Turno — Fénix [PJ] · PS 350/350 · AG 120/120 · RC 5/10
   Fénix recupera 12 AG
   Fénix +1 RC (6/10)
   Fénix gasta 1 RC en Dominio Flamigero (queda 5/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   Fénix ataca a AZ1 · basico · O1 #1 (AP, cortante): 2 éxitos
   AZ1 · basico · O1 #1 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ1 · basico · O1 #1 (0 daño)
   Imbuido: +40 fuego al impactar

── Turno — AZ1 · basico · O1 #1 [AZ] · PS 167/185 · AG 81/110 · RC 1/3
   AZ1 · basico · O1 #1 recupera 11 AG
   AZ1 · basico · O1 #1 +1 RC (1/3)
   AZ1 · basico · O1 #1 ataca a Guardián (AP, contundente): 4 éxitos
   Guardián queda Expuesto
   → Impacto sobre Guardián: 138 neto (110 AG, 28 PS) [PS 292/320 · AG 0/150]
   Guardián recibe daño a PS estando expuesto: +15 AG
   → Acción Secundaria (AS):
   AZ1 · basico · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #1 ataca a Guardián (AS, contundente): 0 éxitos
   AZ1 · basico · O1 #1 no logra impactar (0 éxitos)

── Turno — Guardián [PJ] · PS 292/320 · AG 30/150 · RC 6/9
   Guardián +2 RC por ataques recibidos (Vanguardia) (7/9)
   Guardián recupera 15 AG
   Guardián +1 RC (8/9)
   Guardián gasta 1 RC en Bendición (queda 7/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 6/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · area · O1 #2 (AP, arcano, habilidad): 3 éxitos
   AZ1 · area · O1 #2 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ1 · area · O1 #2: 33 neto (0 AG, 33 PS) [PS 152/185 · AG 70/110]

── Turno — Psiónico [PJ] · PS 200/200 · AG 138/180 · RC 8/12
   Psiónico +2 RC por daño infligido (Duelista) (6/12)
   Psiónico recupera 18 AG
   Psiónico +2 RC (8/12)
   Psiónico flanquea a AZ1 · basico · O1 #3 (AS 33%): ¡retaguardia conseguida!
   Psiónico ataca a AZ1 · basico · O1 #3 (AP, cortante): 0 éxitos (por la espalda: crítico asegurado)
   Defensa esquivar de AZ1 · basico · O1 #3 (1 vs 0): ataque anulado
   Esquive táctico: AZ1 · basico · O1 #3 toma la retaguardia de Psiónico (40%, +1 dif.)
   Psiónico compra AA AS (−20 AG, 138 AG)
   AZ1 · basico · O1 #3 reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca con AS: −2 dados (4→2)
   Psiónico ataca a AZ1 · basico · O1 #3 (AS, cortante): 0 éxitos
   AZ1 · basico · O1 #3 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Defensa esquivar de AZ1 · basico · O1 #3 (0 vs 0): ataque anulado
   Esquive táctico: AZ1 · basico · O1 #3 toma la retaguardia de Psiónico (30%, +0 dif.)

── Turno — AZ1 · area · O1 #2 [AZ] · PS 152/185 · AG 81/110 · RC 1/3
   AZ1 · area · O1 #2 recupera 11 AG
   AZ1 · area · O1 #2 +1 RC (1/3)
   AZ1 · area · O1 #2 ataca a Fénix (AP, cortante): 2 éxitos
   → Impacto sobre Fénix: 45 neto (0 AG, 45 PS) [PS 305/350 · AG 100/120]
   → Acción Secundaria (AS):
   AZ1 · area · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #2 ataca a Fénix (AS, quimico): 0 éxitos
   AZ1 · area · O1 #2 no logra impactar (0 éxitos)

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ1 · basico · O1 #3 (PS 185/185) → Fénix (PS 305/350) → AZ1 · basico · O1 #1 (PS 167/185) → Guardián (PS 292/320) → Psiónico (PS 200/200) → AZ1 · area · O1 #2 (PS 152/185)

── Turno — AZ1 · basico · O1 #3 [AZ] · PS 185/185 · AG 11/110 · RC 2/3
   AZ1 · basico · O1 #3 recupera 11 AG
   AZ1 · basico · O1 #3 +1 RC (2/3)
   AZ1 · basico · O1 #3 ataca a Fénix (AP, contundente): 1 éxito
   Defensa bloquear de Fénix (2 vs 1): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · basico · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #3 ataca a Fénix (AS, hielo): 1 éxito
   → Impacto sobre Fénix: 23 neto (0 AG, 23 PS) [PS 282/350 · AG 80/120]

── Turno — Fénix [PJ] · PS 282/350 · AG 92/120 · RC 6/10
   Fénix +1 RC por daño infligido (Duelista) (6/10)
   Fénix recupera 12 AG
   Fénix +1 RC (7/10)
   Fénix gasta 1 RC en Dominio Flamigero (queda 6/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   AZ1 · basico · O1 #3 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca a AZ1 · basico · O1 #3 (AP, cortante): 1 éxito
   AZ1 · basico · O1 #3 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa esquivar de AZ1 · basico · O1 #3 (1 vs 1): ataque anulado

── Turno — AZ1 · basico · O1 #1 [AZ] · PS 167/185 · AG 92/110 · RC 3/3
   AZ1 · basico · O1 #1 +1 RC por daño a PS (2/3)
   AZ1 · basico · O1 #1 recupera 11 AG
   AZ1 · basico · O1 #1 +1 RC (3/3)
   AZ1 · basico · O1 #1 ataca a Fénix (AP, hielo): 1 éxito
   → Impacto sobre Fénix: 23 neto (0 AG, 23 PS) [PS 259/350 · AG 92/120]
   → Acción Secundaria (AS):
   AZ1 · basico · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #1 ataca a Fénix (AS, hielo): 1 éxito
   → Impacto sobre Fénix: 23 neto (0 AG, 23 PS) [PS 236/350 · AG 92/120]

── Turno — Guardián [PJ] · PS 292/320 · AG 45/150 · RC 6/9
   Guardián recupera 15 AG
   Guardián +1 RC (7/9)
   Guardián gasta 1 RC en Bendición (queda 6/9 RC)
   Bendición: Guardián +1 inmunidad(es) (2/3)
   Guardián ataca a AZ1 · basico · O1 #3 (AP, contundente): 2 éxitos
   → Impacto sobre AZ1 · basico · O1 #3: 33 neto (0 AG, 33 PS) [PS 152/185 · AG 0/110]
   AZ1 · basico · O1 #3 recibe daño a PS estando expuesto: +11 AG

── Turno — Psiónico [PJ] · PS 200/200 · AG 136/180 · RC 10/12
   Psiónico recupera 18 AG
   Psiónico +2 RC (10/12)
   Psiónico intenta flanquear a AZ1 · basico · O1 #1 (AS 33%): falla
   Psiónico ataca a AZ1 · basico · O1 #1 (AP, cortante): 2 éxitos
   AZ1 · basico · O1 #1 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ1 · basico · O1 #1: 27 neto (0 AG, 27 PS) [PS 140/185 · AG 52/110]
   Psiónico compra AA AS (−20 AG, 136 AG)
   Psiónico ataca con AS: −2 dados (4→2)
   Psiónico ataca a AZ1 · area · O1 #2 (AS, cortante): 1 éxito
   AZ1 · area · O1 #2 contraataca parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto sobre AZ1 · area · O1 #2: 27 neto (0 AG, 27 PS) [PS 125/185 · AG 41/110]

── Turno — AZ1 · area · O1 #2 [AZ] · PS 125/185 · AG 32/110 · RC 3/3
   AZ1 · area · O1 #2 +1 RC por daño a PS (2/3)
   AZ1 · area · O1 #2 recupera 11 AG
   AZ1 · area · O1 #2 +1 RC (3/3)
   AZ1 · area · O1 #2 ataca a Fénix (AP, cortante): 1 éxito
   Defensa rebatir de Fénix (2 vs 1): ataque anulado
   Rebate (+1 dif., 2 vs 1): AZ1 · area · O1 #2 pierde 20 AG
   → Acción Secundaria (AS):
   AZ1 · area · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #2 ataca a Fénix (AS, perforante): 2 éxitos
   → Impacto sobre Fénix: 45 neto (0 AG, 45 PS) [PS 191/350 · AG 72/120]

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: AZ1 · basico · O1 #3 (PS 152/185) → Fénix (PS 191/350) → AZ1 · basico · O1 #1 (PS 140/185) → Guardián (PS 292/320) → Psiónico (PS 200/200) → AZ1 · area · O1 #2 (PS 125/185)

── Turno — AZ1 · basico · O1 #3 [AZ] · PS 152/185 · AG 22/110 · RC 3/3
   AZ1 · basico · O1 #3 +1 RC por daño a PS (3/3)
   AZ1 · basico · O1 #3 recupera 11 AG
   Psiónico gasta 1 RC en Interferencia Neural (queda 9/12 RC)
   AZ1 · basico · O1 #3 ataca a Psiónico (AP, psiquico): 2 éxitos
   → Impacto sobre Psiónico: 88 neto (88 AG, 0 PS) [PS 200/200 · AG 28/180]
   → Acción Secundaria (AS):
   Psiónico gasta 1 RC en Interferencia Neural (queda 8/12 RC)
   AZ1 · basico · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #3 ataca a Psiónico (AS, contundente): 2 éxitos
   Defensa desviar de Psiónico (2 vs 2): ataque anulado
   Choque de FUE: AZ1 · basico · O1 #3 es derribado
   Interferencia Neural: AZ1 · basico · O1 #3 recibe 20 psíquico y Rabia 1

── Turno — Fénix [PJ] · PS 191/350 · AG 64/120 · RC 8/10
   Fénix +1 RC por daño infligido (Duelista) (7/10)
   Fénix recupera 12 AG
   Fénix +1 RC (8/10)
   Fénix flanquea a AZ1 · basico · O1 #3 (AS 33%): ¡retaguardia conseguida!
   Fénix ataca a AZ1 · basico · O1 #3 (AP, cortante): 2 éxitos (por la espalda: crítico asegurado)
   Fénix impacta por la espalda: crítico asegurado (2 éxitos)
   → Impacto sobre AZ1 · basico · O1 #3: 72 neto (0 AG, 72 PS) [PS 80/185 · AG 2/110]
   Imbuido: +40 fuego al impactar
   AZ1 · basico · O1 #3 sufre Rabia (1 ciclo)
   Fénix compra AA AS (−20 AG, 64 AG)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · basico · O1 #1 (AS, cortante): 1 éxito
   AZ1 · basico · O1 #1 esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto absorbido sobre AZ1 · basico · O1 #1 (0 daño)

── Turno — AZ1 · basico · O1 #1 [AZ] · PS 140/185 · AG 23/110 · RC 3/3
   AZ1 · basico · O1 #1 +2 RC por daño a PS (3/3)
   AZ1 · basico · O1 #1 recupera 11 AG
   Psiónico reacciona con AG insuficiente (8/20 AG → −1 éxito, queda Expuesto)
   Psiónico gasta 1 RC en Interferencia Neural (queda 7/12 RC)
   AZ1 · basico · O1 #1 ataca a Psiónico (AP, contundente): 0 éxitos
   Psiónico reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa desviar de Psiónico (1 vs 0): ataque anulado
   AZ1 · basico · O1 #1 sufre Rabia (1 ciclo)
   Interferencia Neural: AZ1 · basico · O1 #1 recibe 20 psíquico y Rabia 1
   Desvío (+1 dif., 1 vs 0): AZ1 · basico · O1 #1 pierde 20 AG
   → Acción Secundaria (AS):
   AZ1 · basico · O1 #3 reacciona con AG insuficiente (2/20 AG → −1 éxito, queda Expuesto)
   AZ1 · basico · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #1 ataca a AZ1 · basico · O1 #3 (AS, fuego): 1 éxito
   AZ1 · basico · O1 #3 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa esquivar de AZ1 · basico · O1 #3 (1 vs 1): ataque anulado

── Turno — Guardián [PJ] · PS 292/320 · AG 60/150 · RC 7/9
   Guardián recupera 15 AG
   Guardián +1 RC (7/9)
   Guardián flanquea a AZ1 · basico · O1 #1 (AS 33%): ¡retaguardia conseguida!
   Guardián ataca a AZ1 · basico · O1 #1 (AP, contundente): 3 éxitos (por la espalda: crítico asegurado)
   Guardián impacta por la espalda: crítico asegurado (3 éxitos)
   AZ1 · basico · O1 #1 queda Expuesto
   → Impacto sobre AZ1 · basico · O1 #1: 33 neto (3 AG, 30 PS) [PS 110/185 · AG 0/110]
   AZ1 · basico · O1 #1 recibe daño a PS estando expuesto: +11 AG

── Turno — Psiónico [PJ] · PS 200/200 · AG 18/180 · RC 12/12
   Psiónico +3 RC por daño infligido (Duelista) (10/12)
   Psiónico recupera 18 AG
   Psiónico +2 RC (12/12)
   Psiónico flanquea a AZ1 · area · O1 #2 (AS 33%): ¡retaguardia conseguida!
   Psiónico ataca a AZ1 · area · O1 #2 (AP, cortante): 1 éxito (por la espalda: crítico asegurado)
   Psiónico impacta por la espalda: crítico asegurado (1 éxito)
   → Impacto sobre AZ1 · area · O1 #2: 87 neto (0 AG, 87 PS) [PS 38/185 · AG 12/110]

── Turno — AZ1 · area · O1 #2 [AZ] · PS 38/185 · AG 23/110 · RC 3/3
   AZ1 · area · O1 #2 +1 RC por daño a PS (3/3)
   AZ1 · area · O1 #2 recupera 11 AG
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · area · O1 #2 ataca a Guardián (AP, perforante): 0 éxitos
   Defensa bloquear de Guardián (1 vs 0): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · area · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #2 ataca a Guardián (AS, contundente): 1 éxito
   Defensa contraataque de Guardián (2 vs 1): ataque anulado
   Contraataque exitoso de Guardián (2 vs 1): impacta a AZ1 · area · O1 #2 sin reacción
   Guardián ataca a AZ1 · area · O1 #2 (contraataque, contundente): 1 éxito
   → Impacto absorbido sobre AZ1 · area · O1 #2 (0 daño)

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: AZ1 · basico · O1 #3 (PS 62/185) → Fénix (PS 191/350) → AZ1 · basico · O1 #1 (PS 110/185) → Guardián (PS 292/320) → Psiónico (PS 200/200) → AZ1 · area · O1 #2 (PS 38/185)

── Turno — AZ1 · basico · O1 #3 [AZ] · PS 62/185 · AG 11/110 · RC 3/3
   AZ1 · basico · O1 #3 se levanta
   AZ1 · basico · O1 #3 recupera 11 AG
   AZ1 · basico · O1 #3 ataca a AZ1 · area · O1 #2 (AP, quimico): 2 éxitos
   Defensa esquivar de AZ1 · area · O1 #2 (2 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · area · O1 #2 reacciona con AG insuficiente (3/20 AG → −1 éxito, queda Expuesto)
   AZ1 · basico · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #3 ataca a AZ1 · area · O1 #2 (AS, contundente): 2 éxitos
   AZ1 · area · O1 #2 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   AZ1 · area · O1 #2 queda Moribundo
   AZ1 · area · O1 #2 cae (KO)
   → Impacto sobre AZ1 · area · O1 #2: 140 neto (0 AG, 140 PS) [PS -102/185 · AG 0/110]
   AZ1 · basico · O1 #3 se recupera de Rabia

── Turno — Fénix [PJ] · PS 191/350 · AG 76/120 · RC 9/10
   Fénix +2 RC por daño infligido (Duelista) (10/10)
   Fénix recupera 12 AG
   Fénix gasta 1 RC en Dominio Flamigero (queda 9/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   AZ1 · basico · O1 #3 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca a AZ1 · basico · O1 #3 (AP, cortante): 2 éxitos
   AZ1 · basico · O1 #3 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   AZ1 · basico · O1 #3 queda Moribundo
   → Impacto sobre AZ1 · basico · O1 #3: 72 neto (0 AG, 72 PS) [PS -10/185 · AG 0/110]
   Imbuido: +40 fuego al impactar

── Turno — AZ1 · basico · O1 #1 [AZ] · PS 110/185 · AG 22/110 · RC 3/3
   AZ1 · basico · O1 #1 recupera 11 AG
   Guardián sin AG para reaccionar
   AZ1 · basico · O1 #1 ataca a Guardián (AP, perforante): 1 éxito
   Guardián: una inmunidad consume el impacto (1 restantes)
   → Acción Secundaria (AS):
   Guardián sin AG para reaccionar
   AZ1 · basico · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O1 #1 ataca a Guardián (AS, fuego): 1 éxito
   Guardián: una inmunidad consume el impacto (0 restantes)
   AZ1 · basico · O1 #1 se recupera de Rabia

── Turno — Guardián [PJ] · PS 292/320 · AG 15/150 · RC 9/9
   Guardián +3 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián intenta flanquear a AZ1 · basico · O1 #1 (AS 33%): falla
   Guardián ataca a AZ1 · basico · O1 #1 (AP, contundente): 2 éxitos
   AZ1 · basico · O1 #1 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ1 · basico · O1 #1 (0 daño)

── Turno — Psiónico [PJ] · PS 200/200 · AG 36/180 · RC 12/12
   Psiónico +1 RC por daño infligido (Duelista) (12/12)
   Psiónico recupera 18 AG
   Psiónico flanquea a AZ1 · basico · O1 #1 (AS 33%): ¡retaguardia conseguida!
   AZ1 · basico · O1 #1 reacciona con AG insuficiente (2/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca a AZ1 · basico · O1 #1 (AP, cortante): 1 éxito (por la espalda: crítico asegurado)
   AZ1 · basico · O1 #1 reacción con AG insuficiente: 2 → 1 éxito (−1)
   AZ1 · basico · O1 #1 esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   Psiónico impacta por la espalda: crítico asegurado (1 éxito)
   → Impacto sobre AZ1 · basico · O1 #1: 87 neto (0 AG, 87 PS) [PS 23/185 · AG 0/110]
   AZ1 · basico · O1 #1 recibe daño a PS estando expuesto: +11 AG

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: Fénix (PS 191/350) → AZ1 · basico · O1 #1 (PS 23/185) → Guardián (PS 292/320) → Psiónico (PS 200/200)

── Turno — Fénix [PJ] · PS 191/350 · AG 88/120 · RC 10/10
   Fénix +2 RC por daño infligido (Duelista) (10/10)
   Fénix recupera 12 AG
   Fénix intenta flanquear a AZ1 · basico · O1 #1 (AS 33%): falla
   AZ1 · basico · O1 #1 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca a AZ1 · basico · O1 #1 (AP, cortante): 2 éxitos
   AZ1 · basico · O1 #1 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   AZ1 · basico · O1 #1 queda Moribundo
   → Impacto sobre AZ1 · basico · O1 #1: 72 neto (0 AG, 72 PS) [PS -49/185 · AG 0/110]
   AZ1 · basico · O1 #1 sufre Rabia (1 ciclo)

FIN CICLO 5
```

**Fin de la oleada 1:** ganador PJ · 5 ciclos · PJ vivos 3/3 · Enemigos vivos 0/3.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | En pie | 292 / 320 | 15 / 150 | 9 / 9 | 99 | 138 | Esquirla Luminosa<br>Alas Doradas<br>Bendición <br>(4 activaciones) | 4 |
| Fénix | En pie | 191 / 350 | 88 / 120 | 10 / 10 | 270 | 159 | Dominio Flamigero <br>(3 activaciones) | 3 |
| Psiónico | En pie | 200 / 200 | 36 / 180 | 12 / 12 | 228 | 88 | Interferencia Neural <br>(4 activaciones) | 5 |

**Bajas:** 0 PJ caído(s) de 3 · 3 enemigo(s) derrotado(s) de 3.

---

## Batalla 2 — 4v4 · Ánima 1 · 2 Oleadas sin descanso

- **Formato:** 4 PJ vs 4 AZ
- **Ánima:** 1 · **AZ:** AZ1 · FLAT_E AZ20 (PS 185 / AG 110 / RS 200 / Daño 220)
- **Estructura:** 2 Oleadas sin descanso
- **Oleadas disputadas:** 2 / 2
- **Seed:** 20261414 (oleada 1) · 20269191 (oleada 2)
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** PJ
- **Ciclos:** 10 (O1 5 + O2 5)
- **Variantes enemigas:** area, rango, heavy, light, basico

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Cazador | Estratega | FUE 5 / TEC 4 / AGI 5 / CON 4 / VOL 4 / MEN 3 / CAR 3 | PS 290 / AG 160 / RS 106 / RC 8 / Carga 8 | A0 · E0 · precisa_cac W6 [2/1/6] (perforante) | Fijar Objetivo |
| Fénix | Duelista | FUE 5 / TEC 4 / AGI 4 / CON 5 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 120 / RS 146 / RC 10 / Carga 8 | A1 · E0 · doble W1 [1/3/2] (cortante) | Dominio Flamigero |
| Guardián | Vanguardia | FUE 5 / TEC 4 / AGI 4 / CON 4 / VOL 5 / MEN 3 / CAR 3 | PS 320 / AG 150 / RS 146 / RC 9 / Carga 8 | A3 · E3 · marcial W0 [—] (contundente) | Bendición<br>Alas Doradas<br>Esquirla Luminosa |
| Destructor | Vanguardia | FUE 5 / TEC 4 / AGI 4 / CON 4 / VOL 5 / MEN 3 / CAR 3 | PS 410 / AG 120 / RS 160 / RC 6 / Carga 13 | A0 · E3 · guardia W9 [5/6/1] (cortante) | Fuerza Colosal<br>Arremetida Imparable |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ1 · area · O1 #1 | 1 | area | 185 | 110 | 200 | 4 | 130 | 220 | 3 |
| AZ1 · rango · O1 #2 | 1 | rango | 185 | 110 | 200 | 4 | 130 | 220 | 3 |
| AZ1 · heavy · O1 #3 | 1 | heavy | 241 | 88 | 200 | 4 | 130 | 220 | 3 |
| AZ1 · area · O1 #4 | 1 | area | 185 | 110 | 200 | 4 | 98 | 275 | 3 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Guardián (PS 320/320) → AZ1 · rango · O1 #2 (PS 185/185) → Destructor (PS 410/410) → AZ1 · area · O1 #4 (PS 185/185) → AZ1 · area · O1 #1 (PS 185/185) → Fénix (PS 350/350) → AZ1 · heavy · O1 #3 (PS 241/241) → Cazador (PS 290/290)

── Turno — Guardián [PJ] · PS 320/320 · AG 130/150 · RC 4/9
   Guardián recupera 15 AG
   Guardián +1 RC (6/9)
   Alas Doradas: Guardián gana 40 de escudo (40)
   Alas Doradas: Guardián entra en vuelo
   Alas Doradas: postura de Bloqueo Divino (+1 ventaja def)
   Guardián compra AA AS (−20 AG, 130 AG)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 5/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · heavy · O1 #3 (AP, arcano, habilidad): 2 éxitos
   AZ1 · heavy · O1 #3 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ1 · heavy · O1 #3: 18 neto (0 AG, 18 PS) [PS 223/241 · AG 48/88]
   Guardián gasta 1 RC en Bendición (queda 4/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)

── Turno — AZ1 · rango · O1 #2 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · rango · O1 #2 recupera 11 AG
   AZ1 · rango · O1 #2 +1 RC (1/3)
   AZ1 · rango · O1 #2 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Cazador (AP, perforante): 3 éxitos
   Cazador esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Cazador: 54 neto (0 AG, 54 PS) [PS 236/290 · AG 140/160]
   → Acción Secundaria (AS):
   AZ1 · rango · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O1 #2 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Cazador (AS, cortante): 1 éxito
   Defensa esquivar de Cazador (3 vs 1): ataque anulado
   Esquive táctico: Cazador toma la retaguardia de AZ1 · rango · O1 #2 (50%, +2 dif.)

── Turno — Destructor [PJ] · PS 410/410 · AG 120/120 · RC 2/6
   Destructor recupera 12 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 2/6 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   Destructor ataca a AZ1 · heavy · O1 #3 (AP, cortante, habilidad): 4 éxitos
   → Impacto sobre AZ1 · heavy · O1 #3: 112 neto (0 AG, 112 PS) [PS 111/241 · AG 28/88]
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · area · O1 #1 (AS, cortante): 1 éxito
   → Impacto sobre AZ1 · area · O1 #1: 27 neto (0 AG, 27 PS) [PS 158/185 · AG 70/110]

── Turno — AZ1 · area · O1 #4 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · area · O1 #4 recupera 11 AG
   AZ1 · area · O1 #4 +1 RC (1/3)
   AZ1 · area · O1 #4 ataca a Destructor (AP, contundente): 3 éxitos
   Destructor bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto absorbido sobre Destructor (0 daño)
   AZ1 · area · O1 #4 ataca a Fénix (AP, perforante): 3 éxitos
   Fénix esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Fénix: 10 neto (0 AG, 10 PS) [PS 340/350 · AG 100/120]
   → Acción Secundaria (AS):
   AZ1 · area · O1 #4 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #4 ataca a Destructor (AS, fuego): 2 éxitos
   Destructor bloquea parcialmente (1 vs 2 → resta 1, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto absorbido sobre Destructor (0 daño)

── Turno — AZ1 · area · O1 #1 [AZ] · PS 158/185 · AG 81/110 · RC 1/3
   AZ1 · area · O1 #1 recupera 11 AG
   AZ1 · area · O1 #1 +1 RC (1/3)
   AZ1 · area · O1 #1 ataca a Fénix (AP, arcano): 2 éxitos
   Defensa esquivar de Fénix (2 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · area · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #1 ataca a Fénix (AS, arcano): 0 éxitos
   AZ1 · area · O1 #1 no logra impactar (0 éxitos)

── Turno — Fénix [PJ] · PS 340/350 · AG 92/120 · RC 5/10
   Fénix recupera 12 AG
   Fénix +1 RC (6/10)
   Fénix gasta 1 RC en Dominio Flamigero (queda 5/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   Fénix ataca a AZ1 · rango · O1 #2 (AP, cortante): 2 éxitos
   AZ1 · rango · O1 #2 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ1 · rango · O1 #2 (0 daño)
   Imbuido: +40 fuego al impactar

── Turno — AZ1 · heavy · O1 #3 [AZ] · PS 111/241 · AG 37/88 · RC 1/3
   AZ1 · heavy · O1 #3 recupera 9 AG
   AZ1 · heavy · O1 #3 +1 RC (1/3)
   AZ1 · heavy · O1 #3 ataca a Destructor (AP, contundente): 2 éxitos
   Destructor bloquea parcialmente (1 vs 2 → resta 1, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto absorbido sobre Destructor (0 daño)
   → Acción Secundaria (AS):
   AZ1 · heavy · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · heavy · O1 #3 ataca a Destructor (AS, quimico): 1 éxito
   Defensa bloquear de Destructor (3 vs 1): ataque anulado

── Turno — Cazador [PJ] · PS 232/290 · AG 136/160 · RC 4/8
   Cazador recupera 16 AG
   Cazador intenta flanquear a AZ1 · area · O1 #4 (AP 67%): falla
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · area · O1 #4 (AS, perforante): 0 éxitos
   Defensa contraataque de AZ1 · area · O1 #4 (1 vs 0): ataque anulado
   Contraataque exitoso de AZ1 · area · O1 #4 (1 vs 0): impacta a Cazador sin reacción
   AZ1 · area · O1 #4 ataca a Cazador (contraataque, perforante): 1 éxito
   → Impacto sobre Cazador: 4 neto (0 AG, 4 PS) [PS 232/290 · AG 136/160]

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Guardián (PS 320/320) → AZ1 · rango · O1 #2 (PS 167/185) → Destructor (PS 410/410) → AZ1 · area · O1 #4 (PS 185/185) → AZ1 · area · O1 #1 (PS 158/185) → Fénix (PS 340/350) → AZ1 · heavy · O1 #3 (PS 111/241) → Cazador (PS 232/290)

── Turno — Guardián [PJ] · PS 320/320 · AG 85/150 · RC 5/9
   Guardián recupera 15 AG
   Guardián +1 RC (5/9)
   Alas Doradas: Guardián gana 40 de escudo (40)
   Alas Doradas: Guardián entra en vuelo
   Alas Doradas: postura de Bloqueo Divino (+1 ventaja def)
   Guardián ataca a AZ1 · area · O1 #4 (AP, contundente): 2 éxitos
   AZ1 · area · O1 #4 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ1 · area · O1 #4 (0 daño)
   Guardián compra AA AP (−60 AG, 85 AG)
   Guardián ataca a AZ1 · area · O1 #4 (AP, contundente): 1 éxito
   → Impacto absorbido sobre AZ1 · area · O1 #4 (0 daño)

── Turno — AZ1 · rango · O1 #2 [AZ] · PS 167/185 · AG 81/110 · RC 3/3
   AZ1 · rango · O1 #2 +1 RC por daño a PS (2/3)
   AZ1 · rango · O1 #2 recupera 11 AG
   AZ1 · rango · O1 #2 +1 RC (3/3)
   AZ1 · rango · O1 #2 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Cazador (AP, cortante): 0 éxitos
   Defensa esquivar de Cazador (4 vs 0): ataque anulado
   Esquive táctico: Cazador toma la retaguardia de AZ1 · rango · O1 #2 (70%, +4 dif.)
   → Acción Secundaria (AS):
   AZ1 · rango · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O1 #2 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Cazador (AS, perforante): 0 éxitos
   Defensa esquivar de Cazador (4 vs 0): ataque anulado
   Esquive táctico: Cazador toma la retaguardia de AZ1 · rango · O1 #2 (70%, +4 dif.)

── Turno — Destructor [PJ] · PS 410/410 · AG 32/120 · RC 0/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (4/6)
   Destructor recupera 12 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 3/6 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   AZ1 · area · O1 #4 reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   Destructor ataca a AZ1 · area · O1 #4 (AP, cortante, habilidad): 3 éxitos
   AZ1 · area · O1 #4 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   → Impacto sobre AZ1 · area · O1 #4: 112 neto (0 AG, 112 PS) [PS 73/185 · AG 0/110]
   AZ1 · area · O1 #4 recibe daño a PS estando expuesto: +11 AG
   Destructor gasta 3 RC en Fuerza Colosal (queda 0/6 RC)
   Fuerza Colosal: +3 éxitos garantizados al próximo ataque
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · rango · O1 #2 (AS, cortante): 0 éxitos
   Defensa contraataque de AZ1 · rango · O1 #2 (0 vs 0): ataque anulado
   Fuerza Colosal (Choque de FUE): +3 éxitos garantizados
   Choque de FUE: AZ1 · rango · O1 #2 es derribado
   Destructor compra AA AS (−20 AG, 32 AG)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · rango · O1 #2 (AS, cortante): 1 éxito
   → Impacto sobre AZ1 · rango · O1 #2: 27 neto (0 AG, 27 PS) [PS 140/185 · AG 21/110]

── Turno — AZ1 · area · O1 #4 [AZ] · PS 73/185 · AG 22/110 · RC 3/3
   AZ1 · area · O1 #4 +2 RC por daño a PS (3/3)
   AZ1 · area · O1 #4 recupera 11 AG
   AZ1 · area · O1 #4 ataca a Destructor (AP, hielo): 1 éxito
   Defensa bloquear de Destructor (1 vs 1): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · area · O1 #4 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #4 ataca a Destructor (AS, contundente): 2 éxitos
   Destructor queda Expuesto
   → Impacto sobre Destructor: 29 neto (12 AG, 17 PS) [PS 393/410 · AG 0/120]
   Destructor recibe daño a PS estando expuesto: +12 AG

── Turno — AZ1 · area · O1 #1 [AZ] · PS 158/185 · AG 92/110 · RC 2/3
   AZ1 · area · O1 #1 recupera 11 AG
   AZ1 · area · O1 #1 +1 RC (2/3)
   Destructor reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   AZ1 · area · O1 #1 ataca a Destructor (AP, psiquico): 2 éxitos
   Destructor reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Escudo en reacción: +15 blindaje
   → Impacto sobre Destructor: 102 neto (0 AG, 102 PS) [PS 291/410 · AG 0/120]
   Destructor recibe daño a PS estando expuesto: +12 AG
   → Acción Secundaria (AS):
   AZ1 · area · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #1 ataca a Destructor (AS, arcano): 1 éxito
   → Impacto sobre Destructor: 16 neto (0 AG, 16 PS) [PS 275/410 · AG 12/120]

── Turno — Fénix [PJ] · PS 340/350 · AG 44/120 · RC 6/10
   Fénix +1 RC por daño infligido (Duelista) (6/10)
   Fénix recupera 12 AG
   Fénix +1 RC (7/10)
   Fénix gasta 1 RC en Dominio Flamigero (queda 6/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   Fénix ataca a AZ1 · area · O1 #1 (AP, cortante): 3 éxitos
   AZ1 · area · O1 #1 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ1 · area · O1 #1: 32 neto (0 AG, 32 PS) [PS 126/185 · AG 52/110]
   Imbuido: +40 fuego al impactar
   Fénix compra AA AP (−60 AG, 44 AG)
   Fénix ataca a AZ1 · rango · O1 #2 (AP, cortante): 2 éxitos
   → Impacto sobre AZ1 · rango · O1 #2: 32 neto (0 AG, 32 PS) [PS 108/185 · AG 1/110]

── Turno — AZ1 · heavy · O1 #3 [AZ] · PS 111/241 · AG 46/88 · RC 2/3
   AZ1 · heavy · O1 #3 recupera 9 AG
   AZ1 · heavy · O1 #3 +1 RC (2/3)
   AZ1 · heavy · O1 #3 ataca a Fénix (AP, contundente): 1 éxito
   → Impacto absorbido sobre Fénix (0 daño)
   → Acción Secundaria (AS):
   AZ1 · heavy · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · heavy · O1 #3 ataca a Fénix (AS, perforante): 1 éxito
   → Impacto absorbido sobre Fénix (0 daño)

── Turno — Cazador [PJ] · PS 232/290 · AG 112/160 · RC 4/8
   Cazador recupera 16 AG
   Cazador intenta flanquear a AZ1 · heavy · O1 #3 (AP 67%): falla
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · heavy · O1 #3 (AS, perforante): 1 éxito
   Defensa esquivar de AZ1 · heavy · O1 #3 (2 vs 1): ataque anulado

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Guardián (PS 320/320) → AZ1 · rango · O1 #2 (PS 108/185) → Destructor (PS 275/410) → AZ1 · area · O1 #4 (PS 73/185) → AZ1 · area · O1 #1 (PS 108/185) → Fénix (PS 340/350) → AZ1 · heavy · O1 #3 (PS 111/241) → Cazador (PS 232/290)

── Turno — Guardián [PJ] · PS 320/320 · AG 40/150 · RC 5/9
   Guardián recupera 15 AG
   Guardián +1 RC (6/9)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 5/9 RC)
   Esquirla Luminosa de Guardián: perfil 60/15/20, debilidad 1
   Guardián ataca a AZ1 · heavy · O1 #3 (AP, arcano, habilidad): 3 éxitos
   AZ1 · heavy · O1 #3 esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ1 · heavy · O1 #3: 53 neto (0 AG, 53 PS) [PS 58/241 · AG 6/88]
   Guardián compra AA AP (−60 AG, 40 AG)
   Guardián intenta flanquear a AZ1 · area · O1 #1 (AS 33%): falla
   Guardián ataca a AZ1 · area · O1 #1 (AP, contundente): 2 éxitos
   AZ1 · area · O1 #1 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ1 · area · O1 #1 (0 daño)

── Turno — AZ1 · rango · O1 #2 [AZ] · PS 108/185 · AG 12/110 · RC 3/3
   AZ1 · rango · O1 #2 se levanta
   AZ1 · rango · O1 #2 recupera 11 AG
   AZ1 · rango · O1 #2 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Cazador (AP, cortante): 0 éxitos
   Defensa esquivar de Cazador (2 vs 0): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · rango · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O1 #2 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Cazador (AS, quimico): 0 éxitos
   Defensa esquivar de Cazador (4 vs 0): ataque anulado

── Turno — Destructor [PJ] · PS 275/410 · AG 4/120 · RC 2/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (2/6)
   Destructor recupera 12 AG
   Destructor ataca a AZ1 · area · O1 #1 (AP, cortante): 0 éxitos
   Defensa esquivar de AZ1 · area · O1 #1 (1 vs 0): ataque anulado
   Esquive táctico: AZ1 · area · O1 #1 toma la retaguardia de Destructor (40%, +1 dif.)
   AZ1 · area · O1 #1 reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · area · O1 #1 (AS, cortante): 0 éxitos
   AZ1 · area · O1 #1 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Defensa esquivar de AZ1 · area · O1 #1 (0 vs 0): ataque anulado
   Destructor compra AA AS (−20 AG, 4 AG)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · area · O1 #1 (AS, cortante): 0 éxitos
   Destructor no logra impactar (0 éxitos)

── Turno — AZ1 · area · O1 #4 [AZ] · PS 73/185 · AG 33/110 · RC 3/3
   AZ1 · area · O1 #4 +1 RC por daño a PS (3/3)
   AZ1 · area · O1 #4 recupera 11 AG
   AZ1 · area · O1 #4 ataca a Cazador (AP, contundente): 2 éxitos
   Defensa esquivar de Cazador (3 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · area · O1 #4 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #4 ataca a Cazador (AS, contundente): 0 éxitos
   Defensa esquivar de Cazador (2 vs 0): ataque anulado
   Esquive táctico: Cazador toma la retaguardia de AZ1 · area · O1 #4 (50%, +2 dif.)

── Turno — AZ1 · area · O1 #1 [AZ] · PS 108/185 · AG 11/110 · RC 3/3
   AZ1 · area · O1 #1 +2 RC por daño a PS (3/3)
   AZ1 · area · O1 #1 recupera 11 AG
   Destructor reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   AZ1 · area · O1 #1 ataca a Destructor (AP, arcano): 1 éxito
   Destructor reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa bloquear de Destructor (1 vs 1): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · area · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #1 ataca a Destructor (AS, perforante): 0 éxitos
   AZ1 · area · O1 #1 no logra impactar (0 éxitos)

── Turno — Fénix [PJ] · PS 340/350 · AG 56/120 · RC 9/10
   Fénix +3 RC por daño infligido (Duelista) (9/10)
   Fénix recupera 12 AG
   Fénix +1 RC (10/10)
   Fénix gasta 1 RC en Dominio Flamigero (queda 9/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   AZ1 · area · O1 #1 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca a AZ1 · area · O1 #1 (AP, cortante): 4 éxitos
   AZ1 · area · O1 #1 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   → Impacto sobre AZ1 · area · O1 #1: 72 neto (0 AG, 72 PS) [PS 36/185 · AG 0/110]
   Imbuido: +40 fuego al impactar
   AZ1 · area · O1 #1 recibe daño a PS estando expuesto: +11 AG
   AZ1 · area · O1 #1 sufre Rabia (1 ciclo)

── Turno — AZ1 · heavy · O1 #3 [AZ] · PS 58/241 · AG 15/88 · RC 3/3
   AZ1 · heavy · O1 #3 recupera 9 AG
   AZ1 · heavy · O1 #3 +1 RC (3/3)
   AZ1 · heavy · O1 #3 desata habilidad de daño máximo (turno 3, perfil 49/73/98)
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · heavy · O1 #3 ataca a Guardián (AP, psiquico, habilidad): 3 éxitos
   Guardián bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   Escudo en reacción: +15 blindaje
   Guardián: una inmunidad consume el impacto (0 restantes)
   AZ1 · heavy · O1 #3 ataca a Cazador (AP, perforante, habilidad): 3 éxitos
   Cazador esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Cazador: 31 neto (0 AG, 31 PS) [PS 201/290 · AG 12/160]
   AZ1 · heavy · O1 #3 ataca a Destructor (AP, arcano, habilidad): 3 éxitos
   → Impacto sobre Destructor: 207 neto (0 AG, 207 PS) [PS 68/410 · AG 0/120]
   Destructor recibe daño a PS estando expuesto: +12 AG
   → Acción Secundaria (AS):
   AZ1 · heavy · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · heavy · O1 #3 ataca a Guardián (AS, cortante): 0 éxitos
   Defensa esquivar de Guardián (0 vs 0): ataque anulado
   Esquive táctico: Guardián toma la retaguardia de AZ1 · heavy · O1 #3 (30%, +0 dif.)

── Turno — Cazador [PJ] · PS 201/290 · AG 28/160 · RC 4/8
   Cazador recupera 16 AG
   Cazador ataca a AZ1 · area · O1 #4 (AP, perforante): 2 éxitos (por la espalda: crítico asegurado)
   Cazador impacta por la espalda: crítico asegurado (2 éxitos)
   AZ1 · area · O1 #4 queda Moribundo
   → Impacto sobre AZ1 · area · O1 #4: 132 neto (0 AG, 132 PS) [PS -59/185 · AG 0/110]
   AZ1 · heavy · O1 #3 reacciona con AG insuficiente (15/20 AG → −1 éxito, queda Expuesto)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · heavy · O1 #3 (AS, perforante): 1 éxito
   AZ1 · heavy · O1 #3 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa esquivar de AZ1 · heavy · O1 #3 (1 vs 1): ataque anulado

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Guardián (PS 320/320) → AZ1 · rango · O1 #2 (PS 108/185) → Destructor (PS 68/410) → AZ1 · area · O1 #1 (PS 18/185) → Fénix (PS 340/350) → AZ1 · heavy · O1 #3 (PS 58/241) → Cazador (PS 201/290)

── Turno — Guardián [PJ] · PS 320/320 · AG 15/150 · RC 7/9
   Guardián +2 RC por ataques recibidos (Vanguardia) (7/9)
   Guardián recupera 15 AG
   Guardián +1 RC (8/9)
   Guardián ataca a AZ1 · heavy · O1 #3 (AP, contundente): 2 éxitos (por la espalda: crítico asegurado)
   Guardián impacta por la espalda: crítico asegurado (2 éxitos)
   → Impacto sobre AZ1 · heavy · O1 #3: 33 neto (0 AG, 33 PS) [PS 25/241 · AG 0/88]
   AZ1 · heavy · O1 #3 recibe daño a PS estando expuesto: +9 AG
   Guardián gasta 1 RC en Esquirla Luminosa (queda 7/9 RC)
   Esquirla Luminosa de Guardián: perfil 60/15/20, debilidad 1
   AZ1 · heavy · O1 #3 reacciona con AG insuficiente (9/20 AG → −1 éxito, queda Expuesto)
   Guardián ataca con AS: −2 dados (4→2)
   Guardián ataca a AZ1 · heavy · O1 #3 (AS, arcano, habilidad): 0 éxitos
   AZ1 · heavy · O1 #3 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   Defensa esquivar de AZ1 · heavy · O1 #3 (0 vs 0): ataque anulado

── Turno — AZ1 · rango · O1 #2 [AZ] · PS 108/185 · AG 23/110 · RC 3/3
   AZ1 · rango · O1 #2 recupera 11 AG
   AZ1 · rango · O1 #2 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Destructor (AP, cortante): 1 éxito
   → Impacto sobre Destructor: 2 neto (0 AG, 2 PS) [PS 66/410 · AG 12/120]
   → Acción Secundaria (AS):
   AZ1 · rango · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O1 #2 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ1 · rango · O1 #2 ataca a Destructor (AS, fuego): 0 éxitos
   AZ1 · rango · O1 #2 no logra impactar (0 éxitos)

── Turno — Destructor [PJ] · PS 66/410 · AG 4/120 · RC 3/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (4/6)
   Destructor recupera 12 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 3/6 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   Destructor ataca a AZ1 · heavy · O1 #3 (AP, cortante, habilidad): 1 éxito
   AZ1 · heavy · O1 #3 queda Moribundo
   → Impacto sobre AZ1 · heavy · O1 #3: 67 neto (0 AG, 67 PS) [PS -42/241 · AG 0/88]
   AZ1 · area · O1 #1 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · area · O1 #1 (AS, cortante): 1 éxito
   AZ1 · area · O1 #1 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   AZ1 · area · O1 #1 queda Moribundo
   → Impacto sobre AZ1 · area · O1 #1: 47 neto (0 AG, 47 PS) [PS -29/185 · AG 0/110]
   Destructor compra AA AS (−20 AG, 4 AG)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · rango · O1 #2 (AS, cortante): 1 éxito
   AZ1 · rango · O1 #2 esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto sobre AZ1 · rango · O1 #2: 27 neto (0 AG, 27 PS) [PS 81/185 · AG 3/110]

── Turno — Fénix [PJ] · PS 340/350 · AG 68/120 · RC 10/10
   Fénix +2 RC por daño infligido (Duelista) (10/10)
   Fénix recupera 12 AG
   Fénix intenta flanquear a AZ1 · rango · O1 #2 (AS 33%): falla
   AZ1 · rango · O1 #2 reacciona con AG insuficiente (3/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca a AZ1 · rango · O1 #2 (AP, cortante): 3 éxitos
   AZ1 · rango · O1 #2 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   → Impacto sobre AZ1 · rango · O1 #2: 72 neto (0 AG, 72 PS) [PS 9/185 · AG 0/110]
   AZ1 · rango · O1 #2 recibe daño a PS estando expuesto: +11 AG
   AZ1 · rango · O1 #2 sufre Rabia (1 ciclo)

── Turno — Cazador [PJ] · PS 201/290 · AG 44/160 · RC 4/8
   Cazador recupera 16 AG
   Cazador toma la retaguardia de AZ1 · rango · O1 #2 (AP 67%)
   AZ1 · rango · O1 #2 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · rango · O1 #2 (AS, perforante): 1 éxito (por la espalda: crítico asegurado)
   AZ1 · rango · O1 #2 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa esquivar de AZ1 · rango · O1 #2 (1 vs 1): ataque anulado

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: Guardián (PS 320/320) → AZ1 · rango · O1 #2 (PS 9/185) → Destructor (PS 66/410) → Fénix (PS 340/350) → Cazador (PS 201/290)

── Turno — Guardián [PJ] · PS 320/320 · AG 30/150 · RC 8/9
   Guardián recupera 15 AG
   Guardián +1 RC (8/9)
   Guardián ataca a AZ1 · rango · O1 #2 (AP, contundente): 1 éxito
   AZ1 · rango · O1 #2 queda Moribundo
   → Impacto sobre AZ1 · rango · O1 #2: 18 neto (0 AG, 18 PS) [PS -9/185 · AG 0/110]
   Guardián ataca con AS: −2 dados (4→2)
   Guardián ataca a AZ1 · rango · O1 #2 (AS, contundente): 1 éxito
   → Impacto sobre AZ1 · rango · O1 #2: 18 neto (0 AG, 18 PS) [PS -27/185 · AG 0/110]
   AZ1 · rango · O1 #2 sufre Debilidad (1 ciclo)

FIN CICLO 5
```

**Fin de la oleada 1:** ganador PJ · 5 ciclos · PJ vivos 4/4 · Enemigos vivos 0/4.

### Oleada 2 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ1 · light · O2 #1 | 1 | light | 148 | 121 | 200 | 4 | 163 | 163 | 3 |
| AZ1 · area · O2 #2 | 1 | area | 185 | 110 | 200 | 4 | 98 | 275 | 3 |
| AZ1 · basico · O2 #3 | 1 | basico | 185 | 110 | 200 | 4 | 98 | 275 | 3 |
| AZ1 · rango · O2 #4 | 1 | rango | 185 | 110 | 200 | 4 | 130 | 220 | 3 |

### Oleada 2 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ1 · area · O2 #2 (PS 185/185) → AZ1 · basico · O2 #3 (PS 185/185) → Guardián (PS 320/320) → Cazador (PS 201/290) → AZ1 · light · O2 #1 (PS 148/148) → AZ1 · rango · O2 #4 (PS 185/185) → Fénix (PS 340/350) → Destructor (PS 66/410)

── Turno — AZ1 · area · O2 #2 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · area · O2 #2 recupera 11 AG
   AZ1 · area · O2 #2 +1 RC (1/3)
   AZ1 · area · O2 #2 ataca a Guardián (AP, perforante): 1 éxito
   → Impacto absorbido sobre Guardián (0 daño)
   AZ1 · area · O2 #2 ataca a Destructor (AP, quimico): 1 éxito
   → Impacto sobre Destructor: 9 neto (0 AG, 9 PS) [PS 57/410 · AG 4/120]
   → Acción Secundaria (AS):
   AZ1 · area · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O2 #2 ataca a Guardián (AS, perforante): 2 éxitos
   → Impacto sobre Guardián: 31 neto (0 AG, 31 PS) [PS 289/320 · AG 30/150]

── Turno — AZ1 · basico · O2 #3 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · basico · O2 #3 recupera 11 AG
   AZ1 · basico · O2 #3 +1 RC (1/3)
   AZ1 · basico · O2 #3 ataca a Guardián (AP, cortante): 1 éxito
   → Impacto absorbido sobre Guardián (0 daño)
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #3 ataca a Guardián (AS, electrico): 2 éxitos
   Guardián queda Expuesto
   → Impacto sobre Guardián: 42 neto (30 AG, 12 PS) [PS 277/320 · AG 0/150]
   Guardián recibe daño a PS estando expuesto: +15 AG

── Turno — Guardián [PJ] · PS 277/320 · AG 10/150 · RC 7/9
   Guardián +3 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián gasta 1 RC en Bendición (queda 8/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 7/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · area · O2 #2 (AP, arcano, habilidad): 1 éxito
   Defensa contraataque de AZ1 · area · O2 #2 (2 vs 1): ataque anulado
   Contraataque exitoso de AZ1 · area · O2 #2 (2 vs 1): impacta a Guardián sin reacción
   AZ1 · area · O2 #2 ataca a Guardián (contraataque, psiquico): 1 éxito
   Guardián: una inmunidad consume el impacto (0 restantes)
   Guardián compra AA AS (−20 AG, 10 AG)
   Alas Doradas: Guardián gana 40 de escudo (40)
   Alas Doradas: Guardián entra en vuelo
   Alas Doradas: postura de Bloqueo Divino (+1 ventaja def)

── Turno — Cazador [PJ] · PS 201/290 · AG 60/160 · RC 3/8
   Cazador recupera 16 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 3/8 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador toma la retaguardia de AZ1 · area · O2 #2 (AP 67%)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · area · O2 #2 (AS, perforante): 2 éxitos (por la espalda: crítico asegurado)
   Cazador impacta por la espalda: crítico asegurado (2 éxitos)
   → Impacto sobre AZ1 · area · O2 #2: 132 neto (0 AG, 132 PS) [PS 53/185 · AG 30/110]

── Turno — AZ1 · light · O2 #1 [AZ] · PS 148/148 · AG 121/121 · RC 1/3
   AZ1 · light · O2 #1 recupera 12 AG
   AZ1 · light · O2 #1 +1 RC (1/3)
   AZ1 · light · O2 #1 ataca a Cazador (AP, electrico): 2 éxitos
   Cazador queda Expuesto
   → Impacto sobre Cazador: 81 neto (60 AG, 21 PS) [PS 180/290 · AG 0/160]
   Cazador recibe daño a PS estando expuesto: +16 AG
   → Acción Secundaria (AS):
   AZ1 · light · O2 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O2 #1 ataca a Cazador (AS, cortante): 0 éxitos
   AZ1 · light · O2 #1 no logra impactar (0 éxitos)

── Turno — AZ1 · rango · O2 #4 [AZ] · PS 185/185 · AG 90/110 · RC 1/3
   AZ1 · rango · O2 #4 recupera 11 AG
   AZ1 · rango · O2 #4 +1 RC (1/3)
   AZ1 · rango · O2 #4 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Destructor (AP, cortante): 1 éxito
   → Impacto sobre Destructor: 2 neto (0 AG, 2 PS) [PS 55/410 · AG 4/120]
   → Acción Secundaria (AS):
   AZ1 · rango · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O2 #4 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Destructor (AS, cortante): 1 éxito
   → Impacto sobre Destructor: 2 neto (0 AG, 2 PS) [PS 53/410 · AG 4/120]
   → Acción Adicional (−20 AG):
   AZ1 · rango · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O2 #4 dispara a distancia: 0 → 0 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Destructor (AS, contundente): 0 éxitos
   AZ1 · rango · O2 #4 no logra impactar (0 éxitos)

── Turno — Fénix [PJ] · PS 340/350 · AG 40/120 · RC 9/10
   Fénix +1 RC por daño infligido (Duelista) (10/10)
   Fénix recupera 12 AG
   Fénix gasta 1 RC en Dominio Flamigero (queda 9/10 RC)
   Dominio Flamigero (Rojo): +2 potencia de EE
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   Fénix ataca a AZ1 · basico · O2 #3 (AP, cortante): 1 éxito
   Defensa contraataque de AZ1 · basico · O2 #3 (1 vs 1): ataque anulado
   Choque de FUE: AZ1 · basico · O2 #3 es derribado
   Fénix compra AA AS (−20 AG, 60 AG)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · basico · O2 #3 (AS, cortante): 0 éxitos
   Defensa contraataque de AZ1 · basico · O2 #3 (1 vs 0): ataque anulado
   Contraataque exitoso de AZ1 · basico · O2 #3 (1 vs 0): impacta a Fénix sin reacción
   AZ1 · basico · O2 #3 ataca a Fénix (contraataque, cortante): 1 éxito
   → Impacto absorbido sobre Fénix (0 daño)
   Fénix compra AA AS (−20 AG, 40 AG)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · basico · O2 #3 (AS, cortante): 1 éxito
   → Impacto absorbido sobre AZ1 · basico · O2 #3 (0 daño)
   Imbuido: +40 fuego al impactar

── Turno — Destructor [PJ] · PS 53/410 · AG 16/120 · RC 4/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (5/6)
   Destructor recupera 12 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 4/6 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   Destructor ataca a AZ1 · rango · O2 #4 (AP, cortante, habilidad): 0 éxitos
   Defensa contraataque de AZ1 · rango · O2 #4 (0 vs 0): ataque anulado
   Choque de FUE: AZ1 · rango · O2 #4 es derribado
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · rango · O2 #4 (AS, cortante): 1 éxito
   AZ1 · rango · O2 #4 esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto sobre AZ1 · rango · O2 #4: 27 neto (0 AG, 27 PS) [PS 151/185 · AG 30/110]

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ1 · area · O2 #2 (PS 53/185) → AZ1 · basico · O2 #3 (PS 167/185) → Guardián (PS 277/320) → Cazador (PS 180/290) → AZ1 · light · O2 #1 (PS 148/148) → AZ1 · rango · O2 #4 (PS 151/185) → Fénix (PS 340/350) → Destructor (PS 53/410)

── Turno — AZ1 · area · O2 #2 [AZ] · PS 53/185 · AG 41/110 · RC 3/3
   AZ1 · area · O2 #2 +2 RC por daño a PS (3/3)
   AZ1 · area · O2 #2 recupera 11 AG
   AZ1 · area · O2 #2 ataca a Fénix (AP, perforante): 4 éxitos
   Fénix esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre Fénix: 10 neto (0 AG, 10 PS) [PS 330/350 · AG 20/120]
   AZ1 · area · O2 #2 ataca a Guardián (AP, electrico): 4 éxitos
   Guardián: escudo absorbe 40 (0 restante)
   Guardián queda Expuesto
   → Impacto sobre Guardián: 46 neto (10 AG, 36 PS) [PS 241/320 · AG 0/150]
   Guardián recibe daño a PS estando expuesto: +15 AG
   Destructor reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   AZ1 · area · O2 #2 ataca a Destructor (AP, cortante): 4 éxitos
   Destructor reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Escudo en reacción: +15 blindaje
   Destructor queda Moribundo
   → Impacto sobre Destructor: 57 neto (0 AG, 57 PS) [PS -4/410 · AG 0/120]
   → Acción Secundaria (AS):
   AZ1 · area · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O2 #2 ataca a Fénix (AS, perforante): 1 éxito
   → Impacto absorbido sobre Fénix (0 daño)

── Turno — AZ1 · basico · O2 #3 [AZ] · PS 167/185 · AG 21/110 · RC 3/3
   AZ1 · basico · O2 #3 +1 RC por daño a PS (2/3)
   AZ1 · basico · O2 #3 se levanta
   AZ1 · basico · O2 #3 recupera 11 AG
   AZ1 · basico · O2 #3 +1 RC (3/3)
   AZ1 · basico · O2 #3 ataca a Fénix (AP, hielo): 4 éxitos
   → Impacto sobre Fénix: 86 neto (0 AG, 86 PS) [PS 244/350 · AG 20/120]
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #3 ataca a Fénix (AS, cortante): 1 éxito
   → Impacto absorbido sobre Fénix (0 daño)

── Turno — Guardián [PJ] · PS 241/320 · AG 30/150 · RC 7/9
   Guardián +2 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián gasta 1 RC en Bendición (queda 8/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 7/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · basico · O2 #3 (AP, arcano, habilidad): 3 éxitos
   → Impacto sobre AZ1 · basico · O2 #3: 33 neto (0 AG, 33 PS) [PS 134/185 · AG 1/110]

── Turno — Cazador [PJ] · PS 180/290 · AG 32/160 · RC 2/8
   Cazador recupera 16 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 2/8 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador toma la retaguardia de AZ1 · rango · O2 #4 (AP 67%)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · rango · O2 #4 (AS, perforante): 2 éxitos (por la espalda: crítico asegurado)
   Cazador impacta por la espalda: crítico asegurado (2 éxitos)
   → Impacto sobre AZ1 · rango · O2 #4: 132 neto (0 AG, 132 PS) [PS 19/185 · AG 10/110]

── Turno — AZ1 · light · O2 #1 [AZ] · PS 148/148 · AG 121/121 · RC 3/3
   AZ1 · light · O2 #1 +1 RC por daño a PS (2/3)
   AZ1 · light · O2 #1 recupera 12 AG
   AZ1 · light · O2 #1 +1 RC (3/3)
   AZ1 · light · O2 #1 ataca a Fénix (AP, psiquico): 2 éxitos
   Fénix queda Expuesto
   → Impacto sobre Fénix: 79 neto (20 AG, 59 PS) [PS 185/350 · AG 0/120]
   Fénix recibe daño a PS estando expuesto: +12 AG
   → Acción Secundaria (AS):
   AZ1 · light · O2 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O2 #1 ataca a Fénix (AS, fuego): 2 éxitos
   → Impacto sobre Fénix: 77 neto (0 AG, 77 PS) [PS 108/350 · AG 12/120]

── Turno — AZ1 · rango · O2 #4 [AZ] · PS 19/185 · AG 21/110 · RC 3/3
   AZ1 · rango · O2 #4 +2 RC por daño a PS (3/3)
   AZ1 · rango · O2 #4 se levanta
   AZ1 · rango · O2 #4 recupera 11 AG
   AZ1 · rango · O2 #4 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Fénix (AP, contundente): 1 éxito
   → Impacto sobre Fénix: 6 neto (6 AG, 0 PS) [PS 108/350 · AG 6/120]
   → Acción Secundaria (AS):
   AZ1 · rango · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O2 #4 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Fénix (AS, cortante): 1 éxito
   → Impacto sobre Fénix: 4 neto (0 AG, 4 PS) [PS 104/350 · AG 6/120]

── Turno — Fénix [PJ] · PS 104/350 · AG 8/120 · RC 9/10
   Fénix +1 RC por daño infligido (Duelista) (10/10)
   Fénix recupera 12 AG
   Fénix gasta 1 RC en Dominio Flamigero (queda 9/10 RC)
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   Fénix ataca a AZ1 · light · O2 #1 (AP, cortante): 3 éxitos
   AZ1 · light · O2 #1 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ1 · light · O2 #1: 32 neto (0 AG, 32 PS) [PS 116/148 · AG 81/121]
   Imbuido: +40 fuego al impactar
   Fénix compra AA AS (−10 AG, 8 AG)
   AZ1 · basico · O2 #3 reacciona con AG insuficiente (1/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · basico · O2 #3 (AS, cortante): 1 éxito
   AZ1 · basico · O2 #3 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   → Impacto sobre AZ1 · basico · O2 #3: 27 neto (0 AG, 27 PS) [PS 107/185 · AG 0/110]
   AZ1 · basico · O2 #3 recibe daño a PS estando expuesto: +11 AG
   AZ1 · basico · O2 #3 sufre Rabia (1 ciclo)

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: AZ1 · area · O2 #2 (PS 53/185) → AZ1 · basico · O2 #3 (PS 107/185) → Guardián (PS 241/320) → Cazador (PS 180/290) → AZ1 · light · O2 #1 (PS 98/148) → AZ1 · rango · O2 #4 (PS 19/185) → Fénix (PS 104/350)

── Turno — AZ1 · area · O2 #2 [AZ] · PS 53/185 · AG 52/110 · RC 3/3
   AZ1 · area · O2 #2 +3 RC por daño a PS (3/3)
   AZ1 · area · O2 #2 recupera 11 AG
   AZ1 · area · O2 #2 ataca a Guardián (AP, cortante): 1 éxito
   → Impacto absorbido sobre Guardián (0 daño)
   Fénix reacciona con AG insuficiente (8/10 AG → −1 éxito, queda Expuesto)
   AZ1 · area · O2 #2 ataca a Fénix (AP, perforante): 1 éxito
   Fénix reacción con AG insuficiente: 1 → 0 éxitos (−1)
   → Impacto sobre Fénix: 41 neto (0 AG, 41 PS) [PS 63/350 · AG 0/120]
   Fénix recibe daño a PS estando expuesto: +12 AG
   → Acción Secundaria (AS):
   AZ1 · area · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O2 #2 ataca a Guardián (AS, cortante): 0 éxitos
   AZ1 · area · O2 #2 no logra impactar (0 éxitos)

── Turno — AZ1 · basico · O2 #3 [AZ] · PS 107/185 · AG 22/110 · RC 3/3
   AZ1 · basico · O2 #3 +1 RC por daño a PS (3/3)
   AZ1 · basico · O2 #3 recupera 11 AG
   AZ1 · basico · O2 #3 desata habilidad de daño máximo (turno 3, perfil 61/92/122)
   AZ1 · basico · O2 #3 ataca a Guardián (AP, cortante, habilidad): 2 éxitos
   Guardián: una inmunidad consume el impacto (0 restantes)
   AZ1 · basico · O2 #3 ataca a Fénix (AP, cortante, habilidad): 2 éxitos
   Defensa rebatir de Fénix (2 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #3 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #3 ataca a Guardián (AS, contundente): 2 éxitos
   Guardián queda Expuesto
   → Impacto sobre Guardián: 31 neto (30 AG, 1 PS) [PS 240/320 · AG 0/150]
   Guardián recibe daño a PS estando expuesto: +15 AG
   AZ1 · basico · O2 #3 se recupera de Rabia

── Turno — Guardián [PJ] · PS 240/320 · AG 30/150 · RC 7/9
   Guardián +3 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián gasta 1 RC en Esquirla Luminosa (queda 8/9 RC)
   Esquirla Luminosa de Guardián: perfil 60/15/20, debilidad 1
   Guardián ataca a AZ1 · basico · O2 #3 (AP, arcano, habilidad): 1 éxito
   Defensa esquivar de AZ1 · basico · O2 #3 (1 vs 1): ataque anulado
   Guardián gasta 1 RC en Bendición (queda 7/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)

── Turno — Cazador [PJ] · PS 180/290 · AG 48/160 · RC 1/8
   Cazador recupera 16 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 1/8 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador toma la retaguardia de AZ1 · basico · O2 #3 (AP 67%)
   AZ1 · basico · O2 #3 reacciona con AG insuficiente (2/20 AG → −1 éxito, queda Expuesto)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · basico · O2 #3 (AS, perforante): 2 éxitos (por la espalda: crítico asegurado)
   AZ1 · basico · O2 #3 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   Cazador impacta por la espalda: crítico asegurado (2 éxitos)
   AZ1 · basico · O2 #3 queda Moribundo
   → Impacto sobre AZ1 · basico · O2 #3: 132 neto (0 AG, 132 PS) [PS -25/185 · AG 0/110]

── Turno — AZ1 · light · O2 #1 [AZ] · PS 98/148 · AG 93/121 · RC 3/3
   AZ1 · light · O2 #1 +2 RC por daño a PS (3/3)
   AZ1 · light · O2 #1 recupera 12 AG
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · light · O2 #1 ataca a Guardián (AP, perforante): 1 éxito
   Escudo en reacción: +15 blindaje
   → Impacto absorbido sobre Guardián (0 daño)
   → Acción Secundaria (AS):
   AZ1 · light · O2 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O2 #1 ataca a Guardián (AS, quimico): 1 éxito
   Guardián: una inmunidad consume el impacto (0 restantes)

── Turno — AZ1 · rango · O2 #4 [AZ] · PS 19/185 · AG 32/110 · RC 3/3
   AZ1 · rango · O2 #4 +1 RC por daño a PS (3/3)
   AZ1 · rango · O2 #4 recupera 11 AG
   AZ1 · rango · O2 #4 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Fénix (AP, cortante): 0 éxitos
   AZ1 · rango · O2 #4 no logra impactar (0 éxitos)
   → Acción Secundaria (AS):
   AZ1 · rango · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O2 #4 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Fénix (AS, perforante): 1 éxito
   → Impacto sobre Fénix: 4 neto (0 AG, 4 PS) [PS 59/350 · AG 2/120]

── Turno — Fénix [PJ] · PS 59/350 · AG 4/120 · RC 9/10
   Fénix +3 RC por daño infligido (Duelista) (10/10)
   Fénix recupera 12 AG
   Fénix gasta 1 RC en Dominio Flamigero (queda 9/10 RC)
   Dominio Flamigero: imbuir activo (+40 al siguiente ataque)
   Fénix ataca a AZ1 · area · O2 #2 (AP, cortante): 1 éxito
   Defensa esquivar de AZ1 · area · O2 #2 (2 vs 1): ataque anulado
   Esquive táctico: AZ1 · area · O2 #2 toma la retaguardia de Fénix (40%, +1 dif.)
   Fénix compra AA AS (−10 AG, 4 AG)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · area · O2 #2 (AS, cortante): 1 éxito
   Defensa esquivar de AZ1 · area · O2 #2 (2 vs 1): ataque anulado

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: AZ1 · area · O2 #2 (PS 53/185) → Guardián (PS 240/320) → Cazador (PS 180/290) → AZ1 · light · O2 #1 (PS 98/148) → AZ1 · rango · O2 #4 (PS 19/185) → Fénix (PS 59/350)

── Turno — AZ1 · area · O2 #2 [AZ] · PS 53/185 · AG 23/110 · RC 3/3
   AZ1 · area · O2 #2 +1 RC por daño a PS (3/3)
   AZ1 · area · O2 #2 recupera 11 AG
   AZ1 · area · O2 #2 ataca a Guardián (AP, fuego): 1 éxito
   → Impacto sobre Guardián: 9 neto (0 AG, 9 PS) [PS 231/320 · AG 10/150]
   → Acción Secundaria (AS):
   AZ1 · area · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O2 #2 ataca a Guardián (AS, perforante): 1 éxito
   → Impacto absorbido sobre Guardián (0 daño)

── Turno — Guardián [PJ] · PS 231/320 · AG 25/150 · RC 7/9
   Guardián +3 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián gasta 1 RC en Esquirla Luminosa (queda 8/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · area · O2 #2 (AP, arcano, habilidad): 2 éxitos
   → Impacto sobre AZ1 · area · O2 #2: 33 neto (0 AG, 33 PS) [PS 20/185 · AG 3/110]
   Guardián gasta 1 RC en Bendición (queda 7/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)

── Turno — Cazador [PJ] · PS 180/290 · AG 64/160 · RC 1/8
   Cazador recupera 16 AG
   Cazador toma la retaguardia de AZ1 · area · O2 #2 (AP 67%)
   AZ1 · area · O2 #2 reacciona con AG insuficiente (3/20 AG → −1 éxito, queda Expuesto)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · area · O2 #2 (AS, perforante): 2 éxitos (por la espalda: crítico asegurado)
   AZ1 · area · O2 #2 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Cazador impacta por la espalda: crítico asegurado (2 éxitos)
   AZ1 · area · O2 #2 queda Moribundo
   AZ1 · area · O2 #2 cae (KO)
   → Impacto sobre AZ1 · area · O2 #2: 132 neto (0 AG, 132 PS) [PS -112/185 · AG 0/110]
   AZ1 · area · O2 #2 sufre Marca (1 ciclo)

── Turno — AZ1 · light · O2 #1 [AZ] · PS 98/148 · AG 105/121 · RC 3/3
   AZ1 · light · O2 #1 recupera 12 AG
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · light · O2 #1 ataca a Guardián (AP, perforante): 1 éxito
   Defensa bloquear de Guardián (1 vs 1): ataque anulado
   Choque de FUE: AZ1 · light · O2 #1 es derribado
   → Acción Secundaria (AS):
   Guardián reacciona con AG insuficiente (5/20 AG → −1 éxito, queda Expuesto)
   AZ1 · light · O2 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O2 #1 ataca a Guardián (AS, contundente): 0 éxitos
   Guardián reacción con AG insuficiente: 0 → 0 éxitos (−1)
   Defensa esquivar de Guardián (0 vs 0): ataque anulado

── Turno — AZ1 · rango · O2 #4 [AZ] · PS 19/185 · AG 43/110 · RC 3/3
   AZ1 · rango · O2 #4 +1 RC por daño a PS (3/3)
   AZ1 · rango · O2 #4 recupera 11 AG
   AZ1 · rango · O2 #4 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Fénix (AP, cortante): 1 éxito
   → Impacto sobre Fénix: 4 neto (0 AG, 4 PS) [PS 55/350 · AG 4/120]
   → Acción Secundaria (AS):
   AZ1 · rango · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O2 #4 dispara a distancia: 0 → 0 éxito(s) (−1)
   AZ1 · rango · O2 #4 ataca a Fénix (AS, perforante): 0 éxitos
   AZ1 · rango · O2 #4 no logra impactar (0 éxitos)

── Turno — Fénix [PJ] · PS 55/350 · AG 16/120 · RC 10/10
   Fénix recupera 12 AG
   Fénix +1 RC (10/10)
   Fénix intenta flanquear a AZ1 · rango · O2 #4 (AS 33%): falla
   Fénix ataca a AZ1 · rango · O2 #4 (AP, cortante): 1 éxito
   → Impacto absorbido sobre AZ1 · rango · O2 #4 (0 daño)
   Imbuido: +40 fuego al impactar

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: Guardián (PS 231/320) → Cazador (PS 180/290) → AZ1 · light · O2 #1 (PS 98/148) → AZ1 · rango · O2 #4 (PS 1/185) → Fénix (PS 55/350)

── Turno — Guardián [PJ] · PS 231/320 · AG 15/150 · RC 8/9
   Guardián +2 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián gasta 1 RC en Esquirla Luminosa (queda 8/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · rango · O2 #4 (AP, arcano, habilidad): 4 éxitos
   AZ1 · rango · O2 #4 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   AZ1 · rango · O2 #4 queda Moribundo
   → Impacto sobre AZ1 · rango · O2 #4: 33 neto (0 AG, 33 PS) [PS -32/185 · AG 0/110]
   Guardián ataca con AS: −2 dados (4→2)
   Guardián ataca a AZ1 · light · O2 #1 (AS, contundente): 1 éxito
   Defensa contraataque de AZ1 · light · O2 #1 (1 vs 1): ataque anulado
   Choque de FUE: AZ1 · light · O2 #1 es derribado

── Turno — Cazador [PJ] · PS 180/290 · AG 80/160 · RC 1/8
   Cazador recupera 16 AG
   Cazador toma la retaguardia de AZ1 · light · O2 #1 (AP 67%)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · light · O2 #1 (AS, perforante): 3 éxitos (por la espalda: crítico asegurado)
   Cazador impacta por la espalda: crítico asegurado (3 éxitos)
   AZ1 · light · O2 #1 queda Moribundo
   → Impacto sobre AZ1 · light · O2 #1: 132 neto (0 AG, 132 PS) [PS -34/148 · AG 0/121]

FIN CICLO 5
```

**Fin de la oleada 2:** ganador PJ · 5 ciclos · PJ vivos 3/4 · Enemigos vivos 0/4.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador | En pie | 180 / 290 | 80 / 160 | 1 / 8 | 792 | 170 | Fijar Objetivo <br>(3 activaciones) | 9 |
| Fénix | En pie | 55 / 350 | 16 / 120 | 10 / 10 | 375 | 321 | Dominio Flamigero <br>(6 activaciones) | 5 |
| Guardián | En pie | 231 / 320 | 15 / 150 | 8 / 9 | 239 | 159 | Esquirla Luminosa<br>Alas Doradas<br>Bendición <br>(19 activaciones) | 8 |
| Destructor | Caído | -4 / 410 | 0 / 120 | 4 / 6 | 453 | 426 | Arremetida Imparable<br>Fuerza Colosal <br>(5 activaciones) | 8 |

**Bajas:** 1 PJ caído(s) de 4 · 8 enemigo(s) derrotado(s) de 8.

---

## Batalla 3 — 4v2 (Jefes) · Ánima 5 · Singular (1 oleada)

- **Formato:** 4 PJ vs 2 Jefes
- **Ánima:** 5 · **AZ:** AZ5 · FLAT_E AZ20 (PS 320 / AG 180 / RS 255 / Daño 315)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261510
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** PJ
- **Ciclos:** 4 (O1 4)
- **Variantes enemigas:** jefe

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Múltiple | Vanguardia | FUE 6 / TEC 6 / AGI 4 / CON 4 / VOL 6 / MEN 3 / CAR 3 | PS 290 / AG 170 / RS 186 / RC 8 / Carga 9 | A0 · E0 · curva W6 [2/6/1] (perforante) | Multiplicación |
| Segador | Duelista | FUE 4 / TEC 6 / AGI 6 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 150 / RS 120 / RC 12 / Carga 7 | A1 · E0 · curva W6 [5/3/1] (perforante) | Sembrado<br>Aqueronte |
| Chamán | Duelista | FUE 5 / TEC 6 / AGI 3 / CON 3 / VOL 3 / MEN 6 / CAR 6 | PS 320 / AG 150 / RS 212 / RC 12 / Carga 8 | A6 · E1 · guardia W1 [1/2/3] (perforante) | Familiar Espiritual<br>Aullido Profano |
| Destructor | Vanguardia | FUE 6 / TEC 6 / AGI 4 / CON 4 / VOL 6 / MEN 3 / CAR 3 | PS 440 / AG 130 / RS 160 / RC 8 / Carga 15 | A0 · E3 · guardia W9 [5/6/1] (cortante) | Fuerza Colosal<br>Arremetida Imparable<br>Calcificación<br>Pisotón Sísmico |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| JEFE AZ5 · O1 #1 | 5 | jefe | 1410 | 540 | 255 | 6 | 206 | 206 | 18 |
| JEFE AZ5 · O1 #2 | 5 | jefe | 1410 | 540 | 255 | 6 | 165 | 315 | 18 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Múltiple (PS 290/290) → JEFE AZ5 · O1 #2 (PS 1410/1410) → JEFE AZ5 · O1 #1 (PS 1410/1410) → Segador (PS 350/350) → Destructor (PS 440/440) → JEFE AZ5 · O1 #1 (PS 1410/1410) → JEFE AZ5 · O1 #2 (PS 1410/1410) → Chamán (PS 320/320)

── Turno — Múltiple [PJ] · PS 260/290 · AG 110/170 · RC 3/8
   Múltiple recupera 17 AG
   Múltiple ataca a JEFE AZ5 · O1 #1 (AP, perforante): 3 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #1 (3 vs 3): ataque anulado
   Contraataque exitoso de JEFE AZ5 · O1 #1 (3 vs 3): impacta a Múltiple sin reacción
   JEFE AZ5 · O1 #1 ataca a Múltiple (contraataque, hielo): 1 éxito
   → Impacto sobre Múltiple: 30 neto (0 AG, 30 PS) [PS 260/290 · AG 170/170]
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 3 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #1: 81 neto (0 AG, 81 PS) [PS 1329/1410 · AG 460/540]
   Múltiple compra AA AP (−60 AG, 110 AG)
   Múltiple gasta 1 RC en Multiplicación (queda 3/8 RC)
   Multiplicación: Múltiple pasa a 5/5 presencias
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #2: 81 neto (0 AG, 81 PS) [PS 1329/1410 · AG 500/540]
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 2 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #1 (0 daño)
   Movimiento de Colmena: presencia 3/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #1 (0 daño)
   Movimiento de Colmena: presencia 4/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   Propagación de Arma libre curva (peso 6): JEFE AZ5 · O1 #2 recibe 52 de daño
   → Impacto sobre JEFE AZ5 · O1 #1: 81 neto (0 AG, 81 PS) [PS 1248/1410 · AG 340/540]
   Movimiento de Colmena: presencia 5/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 1277/1410 · AG 400/540 · RC 6/18
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 +6 RC (6/18)
   JEFE AZ5 · O1 #2 ataca a Múltiple (AP, cortante): 1 éxito
   Defensa desviar de Múltiple (4 vs 1): ataque anulado
   Desvío (+3 dif., 4 vs 1): JEFE AZ5 · O1 #2 pierde 60 AG
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Múltiple (AS, contundente): 0 éxitos
   Defensa desviar de Múltiple (4 vs 0): ataque anulado
   Desvío (+4 dif., 4 vs 0): JEFE AZ5 · O1 #2 pierde 80 AG

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 1248/1410 · AG 294/540 · RC 7/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (1/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 +6 RC (7/18)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AP, perforante): 0 éxitos
   Defensa desviar de Múltiple (4 vs 0): ataque anulado
   Desvío (+4 dif., 4 vs 0): JEFE AZ5 · O1 #1 pierde 80 AG
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AS, contundente): 1 éxito
   Defensa desviar de Múltiple (2 vs 1): ataque anulado
   Desvío (+1 dif., 2 vs 1): JEFE AZ5 · O1 #1 pierde 20 AG

── Turno — Segador [PJ] · PS 350/350 · AG 150/150 · RC 4/12
   Segador recupera 15 AG
   Segador +2 RC (8/12)
   Segador gasta 1 RC en Sembrado (queda 7/12 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/6)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 4/12 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ5 · O1 #1 (AP, quimico, habilidad): 4 éxitos
   JEFE AZ5 · O1 #1 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #1: 102 neto (0 AG, 102 PS) [PS 1146/1410 · AG 274/540]
   Segador ataca a JEFE AZ5 · O1 #2 (AP, quimico, habilidad): 4 éxitos
   JEFE AZ5 · O1 #2 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #2: 102 neto (0 AG, 102 PS) [PS 1175/1410 · AG 380/540]
   Imbuido: +40 quimico al impactar

── Turno — Destructor [PJ] · PS 430/440 · AG 130/130 · RC 0/8
   Destructor recupera 13 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 3/8 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   Destructor ataca a JEFE AZ5 · O1 #2 (AP, cortante, habilidad): 1 éxito
   Defensa contraataque de JEFE AZ5 · O1 #2 (2 vs 1): ataque anulado
   Contraataque exitoso de JEFE AZ5 · O1 #2 (2 vs 1): impacta a Destructor sin reacción
   JEFE AZ5 · O1 #2 ataca a Destructor (contraataque, cortante): 1 éxito
   → Impacto sobre Destructor: 10 neto (0 AG, 10 PS) [PS 430/440 · AG 130/130]
   Destructor gasta 3 RC en Fuerza Colosal (queda 0/8 RC)
   Fuerza Colosal: +3 éxitos garantizados al próximo ataque
   Destructor ataca con AS: −2 dados (6→4)
   Destructor ataca a JEFE AZ5 · O1 #2 (AS, cortante): 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #2: 111 neto (0 AG, 111 PS) [PS 1051/1410 · AG 300/540]

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 1146/1410 · AG 328/540 · RC 13/18
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 +6 RC (13/18)
   JEFE AZ5 · O1 #1 ataca a Chamán (AP, psiquico): 2 éxitos
   Defensa bloquear de Chamán (2 vs 2): ataque anulado
   Choque de FUE: Chamán es derribado
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Chamán (AS, perforante): 0 éxitos
   Defensa bloquear de Chamán (3 vs 0): ataque anulado

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 1051/1410 · AG 354/540 · RC 13/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (7/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 +6 RC (13/18)
   JEFE AZ5 · O1 #2 ataca a Destructor (AP, electrico): 1 éxito
   Fuerza Colosal (Bloqueo FUE): +3 éxitos garantizados
   Defensa bloquear de Destructor (5 vs 1): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Destructor (AS, contundente): 0 éxitos
   Defensa bloquear de Destructor (2 vs 0): ataque anulado

── Turno — Chamán [PJ] · PS 320/320 · AG 125/150 · RC 3/12
   Chamán se levanta
   Chamán recupera 15 AG
   Chamán +2 RC (8/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 7/12 RC)
   Familiar Espiritual: Chamán invoca su familiar (6 inmunidades, 320 PS)
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 6/12 RC)
   Tándem: el familiar golpea a JEFE AZ5 · O1 #1 (57 arcano)
   Chamán gasta 3 RC en Aullido Profano (queda 3/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #2 (AS, arcano, habilidad): 2 éxitos
   Defensa esquivar de JEFE AZ5 · O1 #2 (3 vs 2): ataque anulado
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #1 (AS, arcano, habilidad): 2 éxitos
   JEFE AZ5 · O1 #1 esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #1: 22 neto (0 AG, 22 PS) [PS 1067/1410 · AG 268/540]

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Múltiple (PS 260/290) → JEFE AZ5 · O1 #2 (PS 1051/1410) → JEFE AZ5 · O1 #1 (PS 1067/1410) → Segador (PS 350/350) → Destructor (PS 430/440) → JEFE AZ5 · O1 #1 (PS 1067/1410) → JEFE AZ5 · O1 #2 (PS 1051/1410) → Chamán (PS 320/320)

── Turno — Múltiple [PJ] · PS 260/290 · AG 27/170 · RC 5/8
   Múltiple +2 RC por ataques recibidos (Vanguardia) (5/8)
   Múltiple recupera 17 AG
   Múltiple ataca a JEFE AZ5 · O1 #1 (AP, perforante): 2 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #1 (2 vs 2): ataque anulado
   Choque de FUE: JEFE AZ5 · O1 #1 es derribado
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 101 neto (0 AG, 101 PS) [PS 966/1410 · AG 188/540]
   Múltiple compra AA AS (−20 AG, 27 AG)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 4 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #2 (4 vs 4): ataque anulado
   Choque de FUE: Múltiple es derribado
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 3 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #2: 81 neto (0 AG, 81 PS) [PS 970/1410 · AG 254/540]
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #2: 81 neto (0 AG, 81 PS) [PS 889/1410 · AG 214/540]
   Movimiento de Colmena: presencia 3/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 3 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #1 (0 daño)
   Movimiento de Colmena: presencia 4/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 81 neto (0 AG, 81 PS) [PS 885/1410 · AG 108/540]
   Movimiento de Colmena: presencia 5/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 889/1410 · AG 268/540 · RC 18/18
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 +5 RC (18/18)
   JEFE AZ5 · O1 #2 ataca a Chamán (AP, perforante): 2 éxitos
   Defensa contraataque de Chamán (2 vs 2): ataque anulado
   Choque de FUE: JEFE AZ5 · O1 #2 es derribado
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Chamán (AS, electrico): 2 éxitos
   Defensa contraataque de Chamán (2 vs 2): ataque anulado
   Choque de FUE: Chamán es derribado

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 885/1410 · AG 162/540 · RC 18/18
   JEFE AZ5 · O1 #1 se levanta
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 +5 RC (18/18)
   JEFE AZ5 · O1 #1 ataca a Segador (AP, cortante): 3 éxitos
   Segador esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre Segador: 25 neto (0 AG, 25 PS) [PS 325/350 · AG 130/150]
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Segador (AS, contundente): 2 éxitos
   Defensa esquivar de Segador (2 vs 2): ataque anulado

── Turno — Segador [PJ] · PS 350/350 · AG 125/150 · RC 5/12
   Segador +3 RC por daño infligido (Duelista) (7/12)
   Segador recupera 15 AG
   Segador +2 RC (9/12)
   Segador gasta 1 RC en Sembrado (queda 8/12 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/6)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 5/12 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ5 · O1 #2 (AP, quimico, habilidad): 3 éxitos
   JEFE AZ5 · O1 #2 esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #2: 42 neto (0 AG, 42 PS) [PS 847/1410 · AG 248/540]
   Imbuido: +40 quimico al impactar
   Segador cura 25 PS (Hambre Espectral) (350/350)

── Turno — Destructor [PJ] · PS 430/440 · AG 103/130 · RC 1/8
   Destructor +2 RC por ataques recibidos (Vanguardia) (2/8)
   Destructor recupera 13 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 1/8 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   Destructor ataca a JEFE AZ5 · O1 #1 (AP, cortante, habilidad): 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 46 neto (0 AG, 46 PS) [PS 839/1410 · AG 122/540]
   Destructor ataca con AS: −2 dados (6→4)
   Destructor ataca a JEFE AZ5 · O1 #1 (AS, cortante): 2 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #1: 21 neto (0 AG, 21 PS) [PS 818/1410 · AG 82/540]

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 818/1410 · AG 116/540 · RC 18/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Múltiple (AP, perforante): 3 éxitos
   Defensa desviar de Múltiple (4 vs 3): ataque anulado
   Desvío (+1 dif., 4 vs 3): JEFE AZ5 · O1 #1 pierde 20 AG
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AS, arcano): 0 éxitos
   JEFE AZ5 · O1 #1 no logra impactar (0 éxitos)

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 835/1410 · AG 302/540 · RC 18/18
   JEFE AZ5 · O1 #2 se levanta
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 ataca a Chamán (AP, cortante): 3 éxitos
   → Impacto sobre Chamán: 56 neto (0 AG, 56 PS) [PS 264/320 · AG 45/150]
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Chamán (AS, electrico): 3 éxitos
   Chamán queda Expuesto
   → Impacto sobre Chamán: 74 neto (45 AG, 29 PS) [PS 235/320 · AG 0/150]
   Chamán recibe daño a PS estando expuesto: +15 AG

── Turno — Chamán [PJ] · PS 275/320 · AG 30/150 · RC 2/12
   Chamán +2 RC por daño infligido (Duelista) (5/12)
   Chamán se levanta
   Chamán recupera 15 AG
   Chamán +2 RC (7/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 6/12 RC)
   Familiar Espiritual de Chamán: perfil 40/45/40
   Chamán ataca a JEFE AZ5 · O1 #2 (AP, arcano, habilidad): 3 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #2: 12 neto (0 AG, 12 PS) [PS 823/1410 · AG 262/540]
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 5/12 RC)
   Tándem: el familiar golpea a JEFE AZ5 · O1 #2 (57 arcano)
   Chamán cura 40 PS (Transfusión Anímica (aliado)) (275/320)
   Chamán gasta 3 RC en Aullido Profano (queda 2/12 RC)
   Aullido Profano de Chamán: perfil 90/15/20
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #2 (AS, arcano, habilidad): 3 éxitos
   JEFE AZ5 · O1 #2 esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #2: 77 neto (0 AG, 77 PS) [PS 689/1410 · AG 202/540]
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #1 (AS, arcano, habilidad): 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 77 neto (0 AG, 77 PS) [PS 741/1410 · AG 96/540]

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Múltiple (PS 260/290) → JEFE AZ5 · O1 #2 (PS 689/1410) → JEFE AZ5 · O1 #1 (PS 741/1410) → Segador (PS 350/350) → Destructor (PS 430/440) → JEFE AZ5 · O1 #1 (PS 741/1410) → JEFE AZ5 · O1 #2 (PS 689/1410) → Chamán (PS 275/320)

── Turno — Múltiple [PJ] · PS 245/290 · AG 4/170 · RC 7/8
   Múltiple +2 RC por ataques recibidos (Vanguardia) (7/8)
   Múltiple se levanta
   Múltiple recupera 17 AG
   Múltiple ataca a JEFE AZ5 · O1 #1 (AP, perforante): 3 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #1 (4 vs 3): ataque anulado
   Contraataque exitoso de JEFE AZ5 · O1 #1 (4 vs 3): impacta a Múltiple sin reacción
   JEFE AZ5 · O1 #1 ataca a Múltiple (contraataque, cortante): 1 éxito
   Forma Trinaria: el golpe alcanza una copia de Múltiple; dano limitado a 15
   → Impacto sobre Múltiple: 15 neto (0 AG, 15 PS) [PS 245/290 · AG 24/170]
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 81 neto (0 AG, 81 PS) [PS 660/1410 · AG 36/540]
   Múltiple compra AA AS (−20 AG, 4 AG)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #2: 81 neto (0 AG, 81 PS) [PS 608/1410 · AG 162/540]
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 101 neto (0 AG, 101 PS) [PS 559/1410 · AG 16/540]
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #2: 81 neto (0 AG, 81 PS) [PS 527/1410 · AG 122/540]
   Movimiento de Colmena: presencia 3/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   JEFE AZ5 · O1 #1 reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #1 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Propagación de Arma libre curva (peso 6): JEFE AZ5 · O1 #2 recibe 72 de daño
   → Impacto sobre JEFE AZ5 · O1 #1: 101 neto (0 AG, 101 PS) [PS 458/1410 · AG 0/540]
   JEFE AZ5 · O1 #1 recibe daño a PS estando expuesto: +54 AG
   Movimiento de Colmena: presencia 4/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 81 neto (0 AG, 81 PS) [PS 377/1410 · AG 34/540]
   Movimiento de Colmena: presencia 5/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 455/1410 · AG 176/540 · RC 18/18
   JEFE AZ5 · O1 #2 +2 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   JEFE AZ5 · O1 #2 ataca a Destructor (AP, cortante, habilidad): 2 éxitos
   Defensa bloquear de Destructor (4 vs 2): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Destructor (AS, perforante): 4 éxitos
   Destructor bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Escudo en reacción: +15 blindaje
   → Impacto sobre Destructor: 50 neto (0 AG, 50 PS) [PS 380/440 · AG 63/130]

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 377/1410 · AG 88/540 · RC 18/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Destructor (AP, quimico): 1 éxito
   Defensa bloquear de Destructor (4 vs 1): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Destructor (AS, fuego): 2 éxitos
   Defensa bloquear de Destructor (2 vs 2): ataque anulado

── Turno — Segador [PJ] · PS 350/350 · AG 140/150 · RC 5/12
   Segador +2 RC por daño infligido (Duelista) (7/12)
   Segador recupera 15 AG
   Segador +2 RC (9/12)
   Segador gasta 1 RC en Sembrado (queda 8/12 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/6)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 5/12 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ5 · O1 #2 (AP, quimico, habilidad): 4 éxitos
   JEFE AZ5 · O1 #2 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #2: 102 neto (0 AG, 102 PS) [PS 353/1410 · AG 156/540]
   Imbuido: +40 quimico al impactar

── Turno — Destructor [PJ] · PS 380/440 · AG 36/130 · RC 2/8
   Destructor +2 RC por ataques recibidos (Vanguardia) (3/8)
   Destructor recupera 13 AG
   Destructor gasta 1 RC en Arremetida Imparable (queda 2/8 RC)
   Arremetida Imparable de Destructor: perfil 30/45/60, herida 1
   Destructor ataca a JEFE AZ5 · O1 #1 (AP, cortante, habilidad): 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 46 neto (0 AG, 46 PS) [PS 331/1410 · AG 68/540]

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 331/1410 · AG 122/540 · RC 18/18
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Destructor (AP, contundente): 3 éxitos
   Destructor bloquea parcialmente (3 vs 3 → resta 3, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto sobre Destructor: 5 neto (5 AG, 0 PS) [PS 380/440 · AG 11/130]
   → Acción Secundaria (AS):
   Destructor reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Destructor (AS, contundente): 1 éxito
   Destructor reacción con AG insuficiente: 4 → 3 éxitos (−1)
   Defensa bloquear de Destructor (3 vs 1): ataque anulado

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 341/1410 · AG 190/540 · RC 18/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   JEFE AZ5 · O1 #2 ataca a Destructor (AP, electrico, habilidad): 6 éxitos
   → Impacto sobre Destructor: 302 neto (0 AG, 302 PS) [PS 78/440 · AG 0/130]
   Destructor recibe daño a PS estando expuesto: +13 AG
   → Acción Secundaria (AS):
   Destructor reacciona con AG insuficiente (13/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Destructor (AS, contundente): 0 éxitos
   Destructor reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa bloquear de Destructor (1 vs 0): ataque anulado
   → Acción Adicional (−20 AG):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Destructor (AS, contundente): 1 éxito
   Destructor queda Moribundo
   → Impacto sobre Destructor: 84 neto (0 AG, 84 PS) [PS -6/440 · AG 0/130]

── Turno — Chamán [PJ] · PS 315/320 · AG 45/150 · RC 3/12
   Chamán +4 RC por daño infligido (Duelista) (6/12)
   Chamán recupera 15 AG
   Chamán +2 RC (8/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 7/12 RC)
   Familiar Espiritual de Chamán: perfil 40/45/40
   Chamán ataca a JEFE AZ5 · O1 #2 (AP, arcano, habilidad): 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #2: 57 neto (0 AG, 57 PS) [PS 284/1410 · AG 170/540]
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 6/12 RC)
   Tándem: el familiar golpea a JEFE AZ5 · O1 #1 (97 arcano)
   Chamán cura 40 PS (Transfusión Anímica (aliado)) (315/320)
   Chamán gasta 3 RC en Aullido Profano (queda 3/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #2 (AS, arcano, habilidad): 2 éxitos
   JEFE AZ5 · O1 #2 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #2: 22 neto (0 AG, 22 PS) [PS 262/1410 · AG 150/540]

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Múltiple (PS 245/290) → JEFE AZ5 · O1 #2 (PS 262/1410) → JEFE AZ5 · O1 #1 (PS 234/1410) → Segador (PS 350/350) → JEFE AZ5 · O1 #1 (PS 234/1410) → JEFE AZ5 · O1 #2 (PS 262/1410) → Chamán (PS 315/320)

── Turno — Múltiple [PJ] · PS 245/290 · AG 1/170 · RC 8/8
   Múltiple +1 RC por ataques recibidos (Vanguardia) (8/8)
   Múltiple recupera 17 AG
   Múltiple ataca a JEFE AZ5 · O1 #2 (AP, perforante): 4 éxitos
   → Impacto sobre JEFE AZ5 · O1 #2: 101 neto (0 AG, 101 PS) [PS 161/1410 · AG 130/540]
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   Propagación de Arma libre curva (peso 6): JEFE AZ5 · O1 #2 recibe 72 de daño
   → Impacto sobre JEFE AZ5 · O1 #1: 101 neto (0 AG, 101 PS) [PS 133/1410 · AG 82/540]
   Múltiple compra AA AS (−20 AG, 1 AG)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #2 queda Moribundo
   Propagación de Arma libre curva (peso 6): JEFE AZ5 · O1 #1 recibe 72 de daño
   → Impacto sobre JEFE AZ5 · O1 #2: 101 neto (0 AG, 101 PS) [PS -12/1410 · AG 0/540]
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, perforante): 4 éxitos
   JEFE AZ5 · O1 #1 queda Moribundo
   → Impacto sobre JEFE AZ5 · O1 #1: 101 neto (0 AG, 101 PS) [PS -40/1410 · AG 0/540]
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)

FIN CICLO 4
```

**Fin de la oleada 1:** ganador PJ · 4 ciclos · PJ vivos 3/4 · Enemigos vivos 0/2.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Múltiple | En pie | 245 / 290 | 1 / 170 | 8 / 8 | 1517 | 45 | Multiplicación <br>(1 activaciones) | 5 |
| Segador | En pie | 350 / 350 | 140 / 150 | 5 / 12 | 384 | 25 | Aqueronte<br>Sembrado <br>(6 activaciones) | 2 |
| Chamán | En pie | 315 / 320 | 45 / 150 | 3 / 12 | 478 | 130 | Familiar Espiritual<br>Aullido Profano <br>(6 activaciones) | 4 |
| Destructor | Caído | -6 / 440 | 0 / 130 | 2 / 8 | 225 | 451 | Arremetida Imparable<br>Fuerza Colosal <br>(4 activaciones) | 9 |

**Bajas:** 1 PJ caído(s) de 4 · 2 enemigo(s) derrotado(s) de 2.

---

## Batalla 4 — 4v4 · Ánima 5 · Singular (1 oleada)

- **Formato:** 4 PJ vs 4 AZ
- **Ánima:** 5 · **AZ:** AZ5 · FLAT_E AZ20 (PS 320 / AG 180 / RS 255 / Daño 315)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261604
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** PJ
- **Ciclos:** 5 (O1 5)
- **Variantes enemigas:** heavy, rango, light

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Cronomante | Vanguardia | FUE 5 / TEC 6 / AGI 6 / CON 3 / VOL 6 / MEN 3 / CAR 3 | PS 290 / AG 150 / RS 186 / RC 14 / Carga 8 | A6 · E1 · dispersion W1 [3/1/2] (cortante) | Bucle de Época<br>Oxidación<br>En Punto<br>Crescendo |
| Psiónico | Duelista | FUE 4 / TEC 6 / AGI 4 / CON 3 / VOL 6 / MEN 6 / CAR 3 | PS 200 / AG 180 / RS 26 / RC 16 / Carga 7 | A0 · E1 · guardia W6 [5/1/3] (cortante) | Potenciación Mental<br>Control Mental<br>Posesión de Chill |
| Arquitecto | Vanguardia | FUE 6 / TEC 6 / AGI 4 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 150 / RS 174 / RC 10 / Carga 15 | A1 · E9 · precisa_cac W1 [2/2/2] (contundente) | Creacion de Terreno<br>Remodelacion<br>Placas Protectoras<br>Rotonda |
| Aberrante | Vanguardia | FUE 6 / TEC 6 / AGI 4 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 380 / AG 140 / RS 134 / RC 10 / Carga 9 | A0 · E0 · curva W6 [3/5/1] (perforante) | Pozo Aberrante<br>Pozo Protector<br>Pozo Afligidor<br>Cuerpo Fluido |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ5 · heavy · O1 #1 | 5 | heavy | 416 | 144 | 255 | 6 | 206 | 206 | 6 |
| AZ5 · heavy · O1 #2 | 5 | heavy | 416 | 144 | 255 | 6 | 165 | 315 | 6 |
| AZ5 · rango · O1 #3 | 5 | rango | 320 | 180 | 255 | 6 | 165 | 315 | 6 |
| AZ5 · light · O1 #4 | 5 | light | 256 | 198 | 255 | 6 | 206 | 206 | 6 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Cronomante (PS 290/290) → Aberrante (PS 380/380) → AZ5 · light · O1 #4 (PS 256/256) → Arquitecto (PS 350/350) → AZ5 · heavy · O1 #2 (PS 416/416) → Psiónico (PS 200/200) → AZ5 · rango · O1 #3 (PS 320/320) → AZ5 · heavy · O1 #1 (PS 416/416)

── Turno — Cronomante [PJ] · PS 290/290 · AG 150/150 · RC 9/14
   Cronomante recupera 15 AG
   Cronomante +2 RC (9/14)
   Cronomante flanquea a AZ5 · light · O1 #4 (AS 43%): ¡retaguardia conseguida!
   Cronomante dispara a distancia: 0 → 0 éxito(s) (−1)
   Cronomante ataca a AZ5 · light · O1 #4 (AP, cortante): 0 éxitos (por la espalda: crítico asegurado)
   Defensa esquivar de AZ5 · light · O1 #4 (3 vs 0): ataque anulado

── Turno — Aberrante [PJ] · PS 380/380 · AG 140/140 · RC 6/10
   Aberrante recupera 14 AG
   Aberrante +1 RC (6/10)
   Aberrante ataca a AZ5 · heavy · O1 #1 (AP, perforante): 1 éxito
   → Impacto sobre AZ5 · heavy · O1 #1: 1 neto (0 AG, 1 PS) [PS 415/416 · AG 104/144]

── Turno — AZ5 · light · O1 #4 [AZ] · PS 256/256 · AG 178/198 · RC 2/6
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 +2 RC (2/6)
   AZ5 · light · O1 #4 ataca a Aberrante (AP, quimico): 2 éxitos
   Defensa rebatir de Aberrante (3 vs 2): ataque anulado
   Rebate (+1 dif., 3 vs 2): AZ5 · light · O1 #4 pierde 20 AG
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Aberrante (AS, perforante): 2 éxitos
   Aberrante gasta 1 RC en Cuerpo Fluido (reacción) (queda 5/10 RC)
   Reacción Cuerpo Fluido (1 RC): nueva defensa 2 vs 2
   → Impacto sobre Aberrante: 93 neto (0 AG, 93 PS) [PS 287/380 · AG 100/140]

── Turno — Arquitecto [PJ] · PS 350/350 · AG 130/150 · RC 3/10
   Arquitecto recupera 15 AG
   Arquitecto +1 RC (6/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 3/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)
   Arquitecto ataca con AS: −2 dados (6→4)
   Arquitecto ataca a AZ5 · heavy · O1 #2 (AS, contundente): 1 éxito
   Defensa contraataque de AZ5 · heavy · O1 #2 (4 vs 1): ataque anulado
   Contraataque exitoso de AZ5 · heavy · O1 #2 (4 vs 1): impacta a Arquitecto sin reacción
   AZ5 · heavy · O1 #2 ataca a Arquitecto (contraataque, hielo): 3 éxitos
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a AZ5 · heavy · O1 #2
   Arquitecto compra AA AS (−20 AG, 130 AG)
   Arquitecto ataca con AS: −2 dados (6→4)
   Arquitecto ataca a AZ5 · heavy · O1 #1 (AS, contundente): 2 éxitos
   AZ5 · heavy · O1 #1 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ5 · heavy · O1 #1 (0 daño)

── Turno — AZ5 · heavy · O1 #2 [AZ] · PS 395/416 · AG 118/144 · RC 2/6
   AZ5 · heavy · O1 #2 recupera 14 AG
   AZ5 · heavy · O1 #2 +2 RC (2/6)
   AZ5 · heavy · O1 #2 ataca a Arquitecto (AP, cortante): 2 éxitos
   Defensa bloquear de Arquitecto (3 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #2 ataca a Arquitecto (AS, perforante): 2 éxitos
   Defensa bloquear de Arquitecto (3 vs 2): ataque anulado

── Turno — Psiónico [PJ] · PS 200/200 · AG 160/180 · RC 10/16
   Psiónico recupera 18 AG
   Psiónico +3 RC (11/16)
   Psiónico flanquea a AZ5 · heavy · O1 #1 (AS 33%): ¡retaguardia conseguida!
   Psiónico ataca a AZ5 · heavy · O1 #1 (AP, cortante): 3 éxitos (por la espalda: crítico asegurado)
   AZ5 · heavy · O1 #1 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   Psiónico impacta por la espalda: crítico asegurado (2 éxitos)
   → Impacto sobre AZ5 · heavy · O1 #1: 96 neto (0 AG, 96 PS) [PS 319/416 · AG 24/144]
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 8/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Psiónico conservando 3 éxitos
   Psiónico ataca a AZ5 · heavy · O1 #1 (AP, cortante): 3 éxitos
   Defensa bloquear de AZ5 · heavy · O1 #1 (3 vs 3): ataque anulado
   Choque de FUE: Psiónico es derribado
   Psiónico compra AA AS (−20 AG, 160 AG)
   Psiónico gasta 1 RC en Control Mental (queda 10/16 RC)
   Control Mental: AZ5 · light · O1 #4 resiste con VOL

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 +2 RC (2/6)
   Psiónico gasta 1 RC en Interferencia Neural (queda 9/16 RC)
   AZ5 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Psiónico (AP, contundente): 3 éxitos
   → Impacto sobre Psiónico: 88 neto (88 AG, 0 PS) [PS 200/200 · AG 52/180]
   → Acción Secundaria (AS):
   Psiónico gasta 1 RC en Interferencia Neural (queda 8/16 RC)
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Psiónico (AS, electrico): 1 éxito
   Defensa desviar de Psiónico (1 vs 1): ataque anulado
   Interferencia Neural: AZ5 · rango · O1 #3 recibe 20 psíquico y Rabia 1

── Turno — AZ5 · heavy · O1 #1 [AZ] · PS 319/416 · AG 18/144 · RC 2/6
   AZ5 · heavy · O1 #1 recupera 14 AG
   AZ5 · heavy · O1 #1 +2 RC (2/6)
   AZ5 · heavy · O1 #1 ataca a Arquitecto (AP, perforante): 3 éxitos
   Arquitecto bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto absorbido sobre Arquitecto (0 daño)
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #1 ataca a Arquitecto (AS, perforante): 1 éxito
   → Impacto sobre Arquitecto: 17 neto (0 AG, 17 PS) [PS 333/350 · AG 70/150]

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Cronomante (PS 290/290) → Aberrante (PS 287/380) → AZ5 · light · O1 #4 (PS 256/256) → Arquitecto (PS 333/350) → AZ5 · heavy · O1 #2 (PS 395/416) → Psiónico (PS 200/200) → AZ5 · rango · O1 #3 (PS 320/320) → AZ5 · heavy · O1 #1 (PS 319/416)

── Turno — Cronomante [PJ] · PS 290/290 · AG 150/150 · RC 9/14
   Cronomante recupera 15 AG
   Cronomante +2 RC (10/14)
   Cronomante gasta 1 RC en En Punto (queda 9/14 RC)
   En Punto: +2 contador de iniciativa a Aberrante (2)
   Aberrante cura 60 PS (En Punto (AP)) (347/380)
   Cronomante dispara a distancia: 3 → 2 éxito(s) (−1)
   Cronomante ataca a AZ5 · light · O1 #4 (AP, cortante): 2 éxitos
   Defensa esquivar de AZ5 · light · O1 #4 (2 vs 2): ataque anulado

── Turno — Aberrante [PJ] · PS 347/380 · AG 114/140 · RC 8/10
   Aberrante +2 RC por ataques recibidos (Vanguardia) (7/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (8/10)
   Aberrante ataca a AZ5 · heavy · O1 #2 (AP, perforante): 4 éxitos
   AZ5 · heavy · O1 #2 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   Propagación de Arma libre curva (peso 6): AZ5 · heavy · O1 #1 recibe 47 de daño
   → Impacto sobre AZ5 · heavy · O1 #2: 76 neto (0 AG, 76 PS) [PS 319/416 · AG 78/144]
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 8/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Aberrante conservando 4 éxitos
   Aberrante ataca a AZ5 · heavy · O1 #2 (AP, perforante): 4 éxitos
   AZ5 · heavy · O1 #2 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   Propagación de Arma libre curva (peso 6): AZ5 · heavy · O1 #1 recibe 0 de daño
   → Impacto sobre AZ5 · heavy · O1 #2: 1 neto (0 AG, 1 PS) [PS 318/416 · AG 38/144]
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · rango · O1 #3 (AS, perforante): 1 éxito
   Defensa contraataque de AZ5 · rango · O1 #3 (3 vs 1): ataque anulado
   Contraataque exitoso de AZ5 · rango · O1 #3 (3 vs 1): impacta a Aberrante sin reacción
   AZ5 · rango · O1 #3 ataca a Aberrante (contraataque, perforante): 2 éxitos
   Aberrante: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Aberrante: 50 perforante en Circular 1 a AZ5 · rango · O1 #3

── Turno — AZ5 · light · O1 #4 [AZ] · PS 256/256 · AG 178/198 · RC 5/6
   AZ5 · light · O1 #4 +1 RC por daño a PS (3/6)
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 +2 RC (5/6)
   AZ5 · light · O1 #4 ataca a Arquitecto (AP, perforante): 0 éxitos
   Defensa bloquear de Arquitecto (3 vs 0): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Arquitecto (AS, contundente): 2 éxitos
   Arquitecto queda Expuesto
   → Impacto sobre Arquitecto: 87 neto (50 AG, 37 PS) [PS 296/350 · AG 0/150]
   Arquitecto recibe daño a PS estando expuesto: +15 AG

── Turno — Arquitecto [PJ] · PS 296/350 · AG 30/150 · RC 4/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (6/10)
   Arquitecto recupera 15 AG
   Arquitecto +1 RC (7/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 4/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

── Turno — AZ5 · heavy · O1 #2 [AZ] · PS 318/416 · AG 12/144 · RC 4/6
   AZ5 · heavy · O1 #2 recupera 14 AG
   AZ5 · heavy · O1 #2 +2 RC (4/6)
   AZ5 · heavy · O1 #2 ataca a Aberrante (AP, cortante): 4 éxitos
   Aberrante gasta 2 RC en Cuerpo Fluido (reacción) (queda 6/10 RC)
   Aberrante cura 30 PS (Cuerpo Fluido) (377/380)
   Reacción Cuerpo Fluido (2 RC): nueva defensa 5 vs 4
   Defensa rebatir de Aberrante (5 vs 4): ataque anulado
   Rebate (+1 dif., 5 vs 4): AZ5 · heavy · O1 #2 pierde 20 AG
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #2 ataca a Aberrante (AS, arcano): 4 éxitos
   Aberrante gasta 2 RC en Cuerpo Fluido (reacción) (queda 4/10 RC)
   Aberrante cura 3 PS (Cuerpo Fluido) (380/380)
   Reacción Cuerpo Fluido (2 RC): nueva defensa 5 vs 4
   Defensa rebatir de Aberrante (5 vs 4): ataque anulado
   Rebate (+1 dif., 5 vs 4): AZ5 · heavy · O1 #2 pierde 20 AG

── Turno — Psiónico [PJ] · PS 195/200 · AG 18/180 · RC 11/16
   Psiónico +1 RC por daño infligido (Duelista) (9/16)
   Psiónico se levanta
   Psiónico recupera 18 AG
   Psiónico +3 RC (12/16)
   Psiónico gasta 1 RC en Posesión de Chill (queda 11/16 RC)
   AZ5 · heavy · O1 #1 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · heavy · O1 #1 (AS, perforante, habilidad): 1 éxito
   AZ5 · heavy · O1 #1 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Defensa bloquear de AZ5 · heavy · O1 #1 (1 vs 1): ataque anulado
   Posesión de Chill: Aberrante ataca gratis (AS) por Psiónico
   AZ5 · heavy · O1 #2 reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca a AZ5 · heavy · O1 #2 (AP, cortante): 3 éxitos
   AZ5 · heavy · O1 #2 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   → Impacto sobre AZ5 · heavy · O1 #2: 96 neto (0 AG, 96 PS) [PS 222/416 · AG 0/144]
   AZ5 · heavy · O1 #2 recibe daño a PS estando expuesto: +14 AG
   Psiónico compra AA AS (−20 AG, 30 AG)
   Psiónico ataca con AS: −2 dados (6→4)
   Psiónico ataca a AZ5 · rango · O1 #3 (AS, cortante): 1 éxito
   Defensa contraataque de AZ5 · rango · O1 #3 (2 vs 1): ataque anulado
   Contraataque exitoso de AZ5 · rango · O1 #3 (2 vs 1): impacta a Psiónico sin reacción
   AZ5 · rango · O1 #3 ataca a Psiónico (contraataque, psiquico): 1 éxito
   Psiónico queda Expuesto
   → Impacto sobre Psiónico: 35 neto (30 AG, 5 PS) [PS 195/200 · AG 0/180]
   Psiónico recibe daño a PS estando expuesto: +18 AG

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 299/320 · AG 38/180 · RC 5/6
   AZ5 · rango · O1 #3 +1 RC por daño a PS (3/6)
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 +2 RC (5/6)
   Psiónico reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Psiónico gasta 1 RC en Interferencia Neural (queda 10/16 RC)
   AZ5 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Psiónico (AP, perforante): 3 éxitos
   Psiónico reacción con AG insuficiente: 2 → 1 éxito (−1)
   → Impacto sobre Psiónico: 161 neto (0 AG, 161 PS) [PS 34/200 · AG 0/180]
   Psiónico recibe daño a PS estando expuesto: +18 AG
   → Acción Secundaria (AS):
   Arquitecto se interpone y protege a Psiónico (escudo 6+, 1/ciclo)
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Arquitecto (AS, cortante): 0 éxitos
   Defensa bloquear de Arquitecto (3 vs 0): ataque anulado
   → Acción Adicional (−20 AG):
   Psiónico reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Psiónico gasta 1 RC en Interferencia Neural (queda 9/16 RC)
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Psiónico (AS, contundente): 1 éxito
   Psiónico reacción con AG insuficiente: 5 → 4 éxitos (−1)
   Defensa desviar de Psiónico (4 vs 1): ataque anulado
   Interferencia Neural: AZ5 · rango · O1 #3 recibe 20 psíquico y Rabia 3
   Desvío (+3 dif., 4 vs 1): AZ5 · rango · O1 #3 pierde 60 AG

── Turno — AZ5 · heavy · O1 #1 [AZ] · PS 251/416 · AG 14/144 · RC 5/6
   AZ5 · heavy · O1 #1 +1 RC por daño a PS (3/6)
   AZ5 · heavy · O1 #1 recupera 14 AG
   AZ5 · heavy · O1 #1 +2 RC (5/6)
   AZ5 · heavy · O1 #1 ataca a Arquitecto (AP, contundente): 3 éxitos
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a AZ5 · heavy · O1 #1
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #1 ataca a Arquitecto (AS, electrico): 2 éxitos
   Arquitecto queda Expuesto
   → Impacto sobre Arquitecto: 101 neto (10 AG, 91 PS) [PS 205/350 · AG 0/150]
   Arquitecto recibe daño a PS estando expuesto: +15 AG

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Aberrante (PS 380/380) → Cronomante (PS 290/290) → AZ5 · light · O1 #4 (PS 256/256) → Arquitecto (PS 205/350) → AZ5 · heavy · O1 #2 (PS 222/416) → Psiónico (PS 34/200) → AZ5 · rango · O1 #3 (PS 299/320) → AZ5 · heavy · O1 #1 (PS 251/416)

── Turno — Aberrante [PJ] · PS 380/380 · AG 88/140 · RC 8/10
   Aberrante +3 RC por ataques recibidos (Vanguardia) (7/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (8/10)
   Aberrante ataca a AZ5 · rango · O1 #3 (AP, perforante): 4 éxitos
   Propagación de Arma libre curva (peso 6): AZ5 · heavy · O1 #1 recibe 67 de daño
   → Impacto sobre AZ5 · rango · O1 #3: 96 neto (0 AG, 96 PS) [PS 203/320 · AG 18/180]
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · light · O1 #4 (AS, perforante): 2 éxitos
   Propagación de Arma libre curva (peso 6): AZ5 · heavy · O1 #1 recibe 47 de daño
   → Impacto sobre AZ5 · light · O1 #4: 76 neto (0 AG, 76 PS) [PS 180/256 · AG 138/198]

── Turno — Cronomante [PJ] · PS 290/290 · AG 150/150 · RC 8/14
   Cronomante recupera 15 AG
   Cronomante +2 RC (10/14)
   Cronomante gasta 1 RC en En Punto (queda 9/14 RC)
   En Punto: +2 contador de iniciativa a Psiónico (2)
   Psiónico cura 40 PS (En Punto (AP)) (74/200)
   Cronomante gasta 1 RC en Crescendo (queda 8/14 RC)
   Crescendo de Cronomante: 60 arcano plano

── Turno — AZ5 · light · O1 #4 [AZ] · PS 180/256 · AG 78/198 · RC 6/6
   AZ5 · light · O1 #4 +1 RC por daño a PS (6/6)
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 ataca a Aberrante (AP, contundente): 4 éxitos
   Aberrante gasta 3 RC en Cuerpo Fluido (reacción) (queda 5/10 RC)
   Reacción Cuerpo Fluido (3 RC): nueva defensa 5 vs 4
   Defensa rebatir de Aberrante (5 vs 4): ataque anulado
   Rebate (+1 dif., 5 vs 4): AZ5 · light · O1 #4 pierde 20 AG
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Aberrante (AS, hielo): 1 éxito
   Defensa rebatir de Aberrante (4 vs 1): ataque anulado
   Rebate (+3 dif., 4 vs 1): AZ5 · light · O1 #4 pierde 60 AG

── Turno — Arquitecto [PJ] · PS 205/350 · AG 30/150 · RC 5/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (7/10)
   Arquitecto recupera 15 AG
   Arquitecto +1 RC (8/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 5/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

── Turno — AZ5 · heavy · O1 #2 [AZ] · PS 201/416 · AG 28/144 · RC 6/6
   AZ5 · heavy · O1 #2 recupera 14 AG
   AZ5 · heavy · O1 #2 +2 RC (6/6)
   AZ5 · heavy · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   AZ5 · heavy · O1 #2 ataca a Arquitecto (AP, contundente, habilidad): 3 éxitos
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a AZ5 · heavy · O1 #2
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #2 ataca a Arquitecto (AS, cortante): 0 éxitos
   AZ5 · heavy · O1 #2 no logra impactar (0 éxitos)

── Turno — Psiónico [PJ] · PS 74/200 · AG 0/180 · RC 13/16
   Psiónico +2 RC por daño infligido (Duelista) (11/16)
   Psiónico recupera 18 AG
   Psiónico +3 RC (14/16)
   Psiónico gasta 1 RC en Posesión de Chill (queda 13/16 RC)
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · light · O1 #4 (AS, perforante, habilidad): 2 éxitos
   Defensa contraataque de AZ5 · light · O1 #4 (2 vs 2): ataque anulado
   Contraataque exitoso de AZ5 · light · O1 #4 (2 vs 2): impacta a Aberrante sin reacción
   AZ5 · light · O1 #4 ataca a Aberrante (contraataque, cortante): 1 éxito
   Aberrante: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Aberrante: 50 perforante en Circular 1 a AZ5 · light · O1 #4
   Posesión de Chill: Aberrante ataca gratis (AS) por Psiónico
   AZ5 · rango · O1 #3 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca a AZ5 · rango · O1 #3 (AP, cortante): 1 éxito
   AZ5 · rango · O1 #3 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   → Impacto sobre AZ5 · rango · O1 #3: 81 neto (0 AG, 81 PS) [PS 122/320 · AG 0/180]
   AZ5 · rango · O1 #3 recibe daño a PS estando expuesto: +18 AG
   AZ5 · rango · O1 #3 sufre Rabia (1 ciclo)
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 7/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Psiónico conservando 1 éxitos
   AZ5 · rango · O1 #3 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca a AZ5 · rango · O1 #3 (AP, cortante): 1 éxito
   AZ5 · rango · O1 #3 reacción con AG insuficiente: 4 → 3 éxitos (−1)
   Defensa desviar de AZ5 · rango · O1 #3 (3 vs 1): ataque anulado
   Desvío (+2 dif., 3 vs 1): Psiónico pierde 40 AG

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 122/320 · AG 18/180 · RC 6/6
   AZ5 · rango · O1 #3 +1 RC por daño a PS (6/6)
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · heavy · O1 #1 reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   AZ5 · rango · O1 #3 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a AZ5 · heavy · O1 #1 (AP, cortante): 4 éxitos
   AZ5 · heavy · O1 #1 reacción con AG insuficiente: 4 → 3 éxitos (−1)
   AZ5 · heavy · O1 #1 queda Moribundo
   → Impacto sobre AZ5 · heavy · O1 #1: 136 neto (0 AG, 136 PS) [PS -31/416 · AG 0/144]
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a AZ5 · light · O1 #4 (AS, perforante): 0 éxitos
   Defensa esquivar de AZ5 · light · O1 #4 (2 vs 0): ataque anulado
   AZ5 · rango · O1 #3 se recupera de Rabia

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Aberrante (PS 380/380) → Cronomante (PS 290/290) → Psiónico (PS 74/200) → AZ5 · light · O1 #4 (PS 159/256) → Arquitecto (PS 205/350) → AZ5 · heavy · O1 #2 (PS 201/416) → AZ5 · rango · O1 #3 (PS 122/320)

── Turno — Aberrante [PJ] · PS 380/380 · AG 62/140 · RC 9/10
   Aberrante +3 RC por ataques recibidos (Vanguardia) (8/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (9/10)
   Aberrante ataca a AZ5 · heavy · O1 #2 (AP, perforante): 2 éxitos
   Defensa bloquear de AZ5 · heavy · O1 #2 (3 vs 2): ataque anulado
   AZ5 · heavy · O1 #2 reacciona con AG insuficiente (8/20 AG → −1 éxito, queda Expuesto)
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · heavy · O1 #2 (AS, perforante): 1 éxito
   AZ5 · heavy · O1 #2 reacción con AG insuficiente: 2 → 1 éxito (−1)
   AZ5 · heavy · O1 #2 bloquea parcialmente (1 vs 1 → resta 1, entran 1)
   Propagación de Arma libre curva (peso 6): AZ5 · rango · O1 #3 recibe 0 de daño
   → Impacto sobre AZ5 · heavy · O1 #2: 21 neto (0 AG, 21 PS) [PS 180/416 · AG 0/144]
   AZ5 · heavy · O1 #2 recibe daño a PS estando expuesto: +14 AG
   AZ5 · heavy · O1 #2 sufre Fractura (1 ciclo)

── Turno — Cronomante [PJ] · PS 290/290 · AG 150/150 · RC 7/14
   Cronomante recupera 15 AG
   Cronomante +2 RC (9/14)
   Cronomante gasta 1 RC en Crescendo (queda 8/14 RC)
   Tempo: +20 daño (Crescendo, ciclo par)
   AZ5 · rango · O1 #3 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Crescendo de Cronomante: 100 arcano plano
   Cronomante gasta 1 RC en En Punto (queda 7/14 RC)
   En Punto: +2 contador de iniciativa a Psiónico (4)
   Psiónico cura 60 PS (En Punto (AP)) (134/200)

── Turno — Psiónico [PJ] · PS 134/200 · AG 18/180 · RC 15/16
   Psiónico +1 RC por daño infligido (Duelista) (14/16)
   Psiónico recupera 18 AG
   Psiónico +2 RC (16/16)
   Exhalación Psíquica: 1 RC redirigido a Arquitecto
   Psiónico gasta 1 RC en Posesión de Chill (queda 15/16 RC)
   AZ5 · rango · O1 #3 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · rango · O1 #3 (AS, perforante, habilidad): 3 éxitos
   AZ5 · rango · O1 #3 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   AZ5 · rango · O1 #3 queda Moribundo
   → Impacto sobre AZ5 · rango · O1 #3: 96 neto (0 AG, 96 PS) [PS -46/320 · AG 0/180]
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 6/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Aberrante conservando 3 éxitos
   AZ5 · heavy · O1 #2 reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · heavy · O1 #2 (AS, perforante, habilidad): 3 éxitos
   AZ5 · heavy · O1 #2 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   AZ5 · heavy · O1 #2 bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre AZ5 · heavy · O1 #2: 50 neto (0 AG, 50 PS) [PS 130/416 · AG 0/144]
   AZ5 · heavy · O1 #2 recibe daño a PS estando expuesto: +14 AG
   Posesión de Chill: Aberrante ataca gratis (AS) por Psiónico
   AZ5 · light · O1 #4 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca a AZ5 · light · O1 #4 (AP, cortante): 4 éxitos
   AZ5 · light · O1 #4 reacción con AG insuficiente: 2 → 1 éxito (−1)
   AZ5 · light · O1 #4 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ5 · light · O1 #4: 96 neto (0 AG, 96 PS) [PS 63/256 · AG 0/198]
   AZ5 · light · O1 #4 recibe daño a PS estando expuesto: +20 AG

── Turno — AZ5 · light · O1 #4 [AZ] · PS 63/256 · AG 0/198 · RC 6/6
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 ataca a Aberrante (AP, perforante): 6 éxitos
   Aberrante contraataca parcialmente (1 vs 6 → resta 1, entran 5)
   → Impacto sobre Aberrante: 185 neto (0 AG, 185 PS) [PS 195/380 · AG 22/140]
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Aberrante (AS, contundente): 3 éxitos
   Aberrante gasta 1 RC en Cuerpo Fluido (reacción) (queda 8/10 RC)
   Aberrante cura 60 PS (Cuerpo Fluido) (255/380)
   Reacción Cuerpo Fluido (1 RC): nueva defensa 5 vs 3
   Defensa rebatir de Aberrante (5 vs 3): ataque anulado
   Rebate (+2 dif., 5 vs 3): AZ5 · light · O1 #4 pierde 40 AG

── Turno — Arquitecto [PJ] · PS 205/350 · AG 25/150 · RC 9/10
   Arquitecto +2 RC por ataques recibidos (Vanguardia) (8/10)
   Arquitecto recupera 15 AG
   Arquitecto +1 RC (9/10)
   Arquitecto flanquea a AZ5 · light · O1 #4 (AS 48%): ¡retaguardia conseguida!
   AZ5 · light · O1 #4 sin AG para reaccionar
   Arquitecto ataca a AZ5 · light · O1 #4 (AP, contundente): 6 éxitos (por la espalda: crítico asegurado)
   Arquitecto impacta por la espalda: crítico asegurado (6 éxitos)
   AZ5 · light · O1 #4 queda Expuesto
   → Impacto sobre AZ5 · light · O1 #4: 61 neto (0 AG, 61 PS) [PS 2/256 · AG 0/198]
   AZ5 · light · O1 #4 recibe daño a PS estando expuesto: +20 AG

── Turno — AZ5 · heavy · O1 #2 [AZ] · PS 50/416 · AG 28/144 · RC 6/6
   AZ5 · heavy · O1 #2 recupera 14 AG
   AZ5 · heavy · O1 #2 desata habilidad de daño máximo (al borde de caer, perfil 70/105/140)
   AZ5 · heavy · O1 #2 ataca a Cronomante (AP, contundente, habilidad): 4 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 5/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ5 · heavy · O1 #2: repite defensa (3 → 3 éxitos vs 4)
   Cronomante esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   Cronomante: una inmunidad consume el impacto (2 restantes)
   Placa Protectora de Cronomante: 50 perforante en Circular 1 a AZ5 · heavy · O1 #2
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #2 ataca a Cronomante (AS, cortante): 2 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 4/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ5 · heavy · O1 #2: repite defensa (2 → 3 éxitos vs 2)
   Defensa contraataque de Cronomante (3 vs 2): ataque anulado
   Contraataque exitoso de Cronomante (3 vs 2): impacta a AZ5 · heavy · O1 #2 sin reacción
   Cronomante ataca a AZ5 · heavy · O1 #2 (contraataque, cortante): 1 éxito
   → Impacto sobre AZ5 · heavy · O1 #2: 30 neto (0 AG, 30 PS) [PS 50/416 · AG 28/144]
   AZ5 · heavy · O1 #2 se recupera de Fractura

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: Aberrante (PS 255/380) → Psiónico (PS 134/200) → Cronomante (PS 290/290) → AZ5 · light · O1 #4 (PS 2/256) → Arquitecto (PS 205/350) → AZ5 · heavy · O1 #2 (PS 50/416)

── Turno — Aberrante [PJ] · PS 255/380 · AG 16/140 · RC 10/10
   Aberrante +2 RC por ataques recibidos (Vanguardia) (10/10)
   Aberrante recupera 14 AG
   Aberrante ataca a AZ5 · light · O1 #4 (AP, perforante): 3 éxitos
   AZ5 · light · O1 #4 esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   Propagación de Arma libre curva (peso 6): AZ5 · heavy · O1 #2 recibe 0 de daño
   → Impacto sobre AZ5 · light · O1 #4: 1 neto (0 AG, 1 PS) [PS 1/256 · AG 0/198]
   AZ5 · light · O1 #4 sin AG para reaccionar
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · light · O1 #4 (AS, perforante): 2 éxitos
   AZ5 · light · O1 #4 queda Moribundo
   Propagación de Arma libre curva (peso 6): AZ5 · heavy · O1 #2 recibe 47 de daño
   → Impacto sobre AZ5 · light · O1 #4: 76 neto (0 AG, 76 PS) [PS -75/256 · AG 0/198]

── Turno — Psiónico [PJ] · PS 134/200 · AG 36/180 · RC 16/16
   Psiónico +1 RC por daño infligido (Duelista) (16/16)
   Psiónico recupera 18 AG
   Exhalación Psíquica: 3 RC redirigido a Cronomante
   Psiónico intenta flanquear a AZ5 · heavy · O1 #2 (AS 33%): falla
   Psiónico ataca a AZ5 · heavy · O1 #2 (AP, cortante): 2 éxitos
   Defensa bloquear de AZ5 · heavy · O1 #2 (3 vs 2): ataque anulado

── Turno — Cronomante [PJ] · PS 290/290 · AG 105/150 · RC 9/14
   Cronomante +2 RC por ataques recibidos (Vanguardia) (9/14)
   Cronomante recupera 15 AG
   Cronomante +2 RC (11/14)
   Cronomante gasta 1 RC en Crescendo (queda 10/14 RC)
   AZ5 · heavy · O1 #2 queda Moribundo
   AZ5 · heavy · O1 #2 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Crescendo de Cronomante: 100 arcano plano
   Cronomante gasta 1 RC en En Punto (queda 9/14 RC)
   En Punto: +2 contador de iniciativa a Arquitecto (2)
   Arquitecto cura 50 PS (En Punto (AP)) (255/350)

FIN CICLO 5
```

**Fin de la oleada 1:** ganador PJ · 5 ciclos · PJ vivos 4/4 · Enemigos vivos 0/4.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cronomante | En pie | 290 / 290 | 105 / 150 | 9 / 14 | 256 | 0 | Bucle de Época<br>Crescendo<br>En Punto <br>(9 activaciones) | 8 |
| Psiónico | En pie | 134 / 200 | 36 / 180 | 16 / 16 | 369 | 284 | Interferencia Neural<br>Posesión de Chill<br>Control Mental <br>(6 activaciones) | 4 |
| Arquitecto | En pie | 255 / 350 | 25 / 150 | 9 / 10 | 124 | 205 | Placas Protectoras <br>(3 activaciones) | 6 |
| Aberrante | En pie | 255 / 380 | 16 / 140 | 10 / 10 | 536 | 278 | Cuerpo Fluido <br>(5 activaciones) | 13 |

**Bajas:** 0 PJ caído(s) de 4 · 4 enemigo(s) derrotado(s) de 4.

---

## Batalla 5 — 4v6 (Horda) · Ánima 5 · Singular (1 oleada)

- **Formato:** 4 PJ vs 6 Horda
- **Ánima:** 5 · **AZ:** AZ5 · FLAT_E AZ20 (PS 320 / AG 180 / RS 255 / Daño 315)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261706
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 6 (O1 6)
- **Variantes enemigas:** area, basico, heavy, light, rango

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Tormenta | Vanguardia | FUE 6 / TEC 6 / AGI 6 / CON 4 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 160 / RS 54 / RC 12 / Carga 9 | A0 · E0 · precisa_cac W6 [3/3/3] (cortante) | Sobrecarga<br>Chispa<br>Canalización Magnética<br>Fulguración<br>Electricidad Dirigida |
| Aberrante | Vanguardia | FUE 6 / TEC 6 / AGI 4 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 380 / AG 140 / RS 134 / RC 10 / Carga 9 | A0 · E0 · curva W6 [3/5/1] (perforante) | Pozo Aberrante<br>Pozo Protector<br>Pozo Afligidor<br>Cuerpo Fluido |
| Cazador | Estratega | FUE 6 / TEC 6 / AGI 6 / CON 4 / VOL 4 / MEN 3 / CAR 3 | PS 410 / AG 160 / RS 106 / RC 8 / Carga 9 | A0 · E0 · precisa_cac W6 [2/1/6] (perforante) | Fijar Objetivo |
| Velocista | Vanguardia | FUE 4 / TEC 6 / AGI 6 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 320 / AG 190 / RS 106 / RC 8 / Carga 7 | A0 · E0 · precisa_cac W6 [5/2/2] (contundente) | Combinación Lumínica<br>Flujo<br>Esquive Perfecto |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ5 · area · O1 #1 | 5 | area | 320 | 180 | 255 | 6 | 165 | 315 | 6 |
| AZ5 · basico · O1 #2 | 5 | basico | 320 | 180 | 255 | 6 | 165 | 315 | 6 |
| AZ5 · heavy · O1 #3 | 5 | heavy | 416 | 144 | 255 | 6 | 206 | 206 | 6 |
| AZ5 · light · O1 #4 | 5 | light | 256 | 198 | 255 | 6 | 165 | 315 | 6 |
| AZ5 · rango · O1 #5 | 5 | rango | 320 | 180 | 255 | 6 | 206 | 206 | 6 |
| AZ5 · light · O1 #6 | 5 | light | 256 | 198 | 255 | 6 | 206 | 206 | 6 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Velocista (PS 320/320) → AZ5 · basico · O1 #2 (PS 320/320) → Tormenta (PS 350/350) → AZ5 · rango · O1 #5 (PS 320/320) → AZ5 · heavy · O1 #3 (PS 416/416) → Cazador (PS 410/410) → AZ5 · area · O1 #1 (PS 320/320) → AZ5 · light · O1 #4 (PS 256/256) → Aberrante (PS 380/380) → AZ5 · light · O1 #6 (PS 256/256)

── Turno — Velocista [PJ] · PS 320/320 · AG 190/190 · RC 3/8
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Combinación Lumínica (queda 3/8 RC)
   Combinación Lumínica de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · heavy · O1 #3 (AP, contundente, habilidad): 2 éxitos
   Defensa contraataque de AZ5 · heavy · O1 #3 (2 vs 2): ataque anulado
   Choque de FUE: Velocista es derribado

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 +2 RC (2/6)
   AZ5 · basico · O1 #2 ataca a Cazador (AP, perforante): 4 éxitos
   Cazador esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto sobre Cazador: 19 neto (0 AG, 19 PS) [PS 391/410 · AG 140/160]
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Cazador (AS, contundente): 4 éxitos
   Cazador esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre Cazador: 75 neto (75 AG, 0 PS) [PS 391/410 · AG 45/160]

── Turno — Tormenta [PJ] · PS 350/350 · AG 160/160 · RC 6/12
   Tormenta recupera 16 AG
   Tormenta +2 RC (8/12)
   Tormenta gasta 1 RC en Canalización Magnética (queda 7/12 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta intenta flanquear a AZ5 · heavy · O1 #3 (AS 33%): falla
   Tormenta ataca a AZ5 · heavy · O1 #3 (AP, cortante): 5 éxitos
   AZ5 · heavy · O1 #3 contraataca parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre AZ5 · heavy · O1 #3: 106 neto (0 AG, 106 PS) [PS 310/416 · AG 64/144]
   Tormenta compra AA AS (−20 AG, 140 AG)
   Tormenta gasta 1 RC en Sobrecarga (queda 6/12 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +32 AG (−1 RC)

── Turno — AZ5 · rango · O1 #5 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · rango · O1 #5 recupera 18 AG
   AZ5 · rango · O1 #5 +2 RC (2/6)
   AZ5 · rango · O1 #5 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AP, cortante): 1 éxito
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 2/8 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #5 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AS, perforante): 0 éxitos
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Defensa esquivar de Velocista (3 vs 0): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 1/8 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar

── Turno — AZ5 · heavy · O1 #3 [AZ] · PS 310/416 · AG 0/144 · RC 2/6
   AZ5 · heavy · O1 #3 recupera 14 AG
   AZ5 · heavy · O1 #3 +2 RC (2/6)
   AZ5 · heavy · O1 #3 ataca a Aberrante (AP, arcano): 5 éxitos
   Aberrante gasta 2 RC en Cuerpo Fluido (reacción) (queda 3/10 RC)
   Reacción Cuerpo Fluido (2 RC): nueva defensa 4 vs 5
   → Impacto sobre Aberrante: 196 neto (0 AG, 196 PS) [PS 184/380 · AG 120/140]
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #3 ataca a Aberrante (AS, perforante): 0 éxitos
   Defensa rebatir de Aberrante (4 vs 0): ataque anulado
   Rebate (+4 dif., 4 vs 0): AZ5 · heavy · O1 #3 pierde 80 AG

── Turno — Cazador [PJ] · PS 391/410 · AG 61/160 · RC 3/8
   Cazador recupera 16 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 3/8 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador toma la retaguardia de AZ5 · area · O1 #1 (AP 67%)
   Cazador ataca con AS: −2 dados (6→4)
   Cazador ataca a AZ5 · area · O1 #1 (AS, perforante): 1 éxito (por la espalda: crítico asegurado)
   Cazador impacta por la espalda: crítico asegurado (1 éxito)
   → Impacto sobre AZ5 · area · O1 #1: 111 neto (0 AG, 111 PS) [PS 209/320 · AG 140/180]

── Turno — AZ5 · area · O1 #1 [AZ] · PS 209/320 · AG 158/180 · RC 2/6
   AZ5 · area · O1 #1 recupera 18 AG
   AZ5 · area · O1 #1 +2 RC (2/6)
   AZ5 · area · O1 #1 ataca a Cazador (AP, contundente): 4 éxitos
   Cazador esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Cazador queda Expuesto
   → Impacto sobre Cazador: 75 neto (41 AG, 34 PS) [PS 357/410 · AG 0/160]
   Cazador recibe daño a PS estando expuesto: +16 AG
   → Acción Secundaria (AS):
   AZ5 · area · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #1 ataca a Cazador (AS, cortante): 2 éxitos
   → Impacto sobre Cazador: 74 neto (0 AG, 74 PS) [PS 283/410 · AG 16/160]

── Turno — AZ5 · light · O1 #4 [AZ] · PS 256/256 · AG 186/198 · RC 2/6
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 +2 RC (2/6)
   AZ5 · light · O1 #4 ataca a Tormenta (AP, electrico): 1 éxito
   Defensa esquivar de Tormenta (2 vs 1): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 5/12 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   Esquive táctico: Tormenta toma la retaguardia de AZ5 · light · O1 #4 (40%, +1 dif.)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Tormenta (AS, arcano): 3 éxitos
   Tormenta esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Tormenta: 88 neto (0 AG, 88 PS) [PS 262/350 · AG 120/160]

── Turno — Aberrante [PJ] · PS 184/380 · AG 114/140 · RC 6/10
   Aberrante +2 RC por ataques recibidos (Vanguardia) (5/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (6/10)
   Aberrante ataca a AZ5 · basico · O1 #2 (AP, perforante): 2 éxitos
   Defensa contraataque de AZ5 · basico · O1 #2 (2 vs 2): ataque anulado
   Choque de FUE: AZ5 · basico · O1 #2 es derribado
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · basico · O1 #2 (AS, perforante): 3 éxitos
   AZ5 · basico · O1 #2 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre AZ5 · basico · O1 #2: 1 neto (0 AG, 1 PS) [PS 319/320 · AG 100/180]

── Turno — AZ5 · light · O1 #6 [AZ] · PS 256/256 · AG 198/198 · RC 2/6
   AZ5 · light · O1 #6 recupera 20 AG
   AZ5 · light · O1 #6 +2 RC (2/6)
   AZ5 · light · O1 #6 ataca a Cazador (AP, perforante): 1 éxito
   → Impacto sobre Cazador: 28 neto (0 AG, 28 PS) [PS 255/410 · AG 16/160]
   → Acción Secundaria (AS):
   AZ5 · light · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #6 ataca a Cazador (AS, cortante): 0 éxitos
   AZ5 · light · O1 #6 no logra impactar (0 éxitos)

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Velocista (PS 320/320) → AZ5 · basico · O1 #2 (PS 319/320) → Tormenta (PS 262/350) → AZ5 · rango · O1 #5 (PS 320/320) → AZ5 · heavy · O1 #3 (PS 310/416) → Cazador (PS 255/410) → AZ5 · area · O1 #1 (PS 209/320) → AZ5 · light · O1 #4 (PS 256/256) → Aberrante (PS 184/380) → AZ5 · light · O1 #6 (PS 256/256)

── Turno — Velocista [PJ] · PS 292/320 · AG 190/190 · RC 3/8
   Velocista +2 RC por ataques recibidos (Vanguardia) (3/8)
   Velocista se levanta
   Velocista recupera 19 AG
   Velocista ataca a AZ5 · rango · O1 #5 (AP, contundente): 0 éxitos
   Defensa contraataque de AZ5 · rango · O1 #5 (1 vs 0): ataque anulado
   Contraataque exitoso de AZ5 · rango · O1 #5 (1 vs 0): impacta a Velocista sin reacción
   AZ5 · rango · O1 #5 ataca a Velocista (contraataque, perforante): 1 éxito
   → Impacto sobre Velocista: 28 neto (0 AG, 28 PS) [PS 292/320 · AG 190/190]

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 319/320 · AG 118/180 · RC 5/6
   AZ5 · basico · O1 #2 +1 RC por daño a PS (3/6)
   AZ5 · basico · O1 #2 se levanta
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 +2 RC (5/6)
   AZ5 · basico · O1 #2 ataca a Velocista (AP, perforante): 3 éxitos
   Defensa esquivar de Velocista (5 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 2/8 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, contundente): 1 éxito
   Defensa esquivar de Velocista (4 vs 1): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 1/8 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar

── Turno — Tormenta [PJ] · PS 262/350 · AG 140/160 · RC 4/12
   Tormenta +2 RC por ataques recibidos (Vanguardia) (7/12)
   Tormenta recupera 16 AG
   Tormenta +2 RC (9/12)
   Tormenta gasta 1 RC en Sobrecarga (queda 8/12 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +32 AG (−1 RC)
   Tormenta compra AA AS (−20 AG, 140 AG)
   Tormenta gasta 1 RC en Canalización Magnética (queda 7/12 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta gasta 3 RC en Electricidad Dirigida (queda 4/12 RC)
   Electricidad Dirigida de Tormenta: perfil 50/15/20, Aturdimiento 2
   Tormenta ataca a AZ5 · area · O1 #1 (AP, electrico, habilidad): 3 éxitos
   AZ5 · area · O1 #1 esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ5 · area · O1 #1: 37 neto (37 AG, 0 PS) [PS 209/320 · AG 101/180]
   Tormenta ataca a AZ5 · basico · O1 #2 (AP, electrico, habilidad): 3 éxitos
   AZ5 · basico · O1 #2 esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ5 · basico · O1 #2: 37 neto (37 AG, 0 PS) [PS 319/320 · AG 61/180]
   Tormenta ataca a AZ5 · light · O1 #6 (AP, electrico, habilidad): 3 éxitos
   Defensa esquivar de AZ5 · light · O1 #6 (4 vs 3): ataque anulado
   Tormenta ataca a AZ5 · rango · O1 #5 (AP, electrico, habilidad): 3 éxitos
   → Impacto sobre AZ5 · rango · O1 #5: 37 neto (37 AG, 0 PS) [PS 320/320 · AG 83/180]

── Turno — AZ5 · rango · O1 #5 [AZ] · PS 320/320 · AG 81/180 · RC 5/6
   AZ5 · rango · O1 #5 +1 RC por daño a PS (3/6)
   AZ5 · rango · O1 #5 recupera 18 AG
   AZ5 · rango · O1 #5 +2 RC (5/6)
   AZ5 · rango · O1 #5 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Aberrante (AP, cortante): 1 éxito
   Defensa rebatir de Aberrante (1 vs 1): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #5 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Aberrante (AS, quimico): 2 éxitos
   Defensa rebatir de Aberrante (3 vs 2): ataque anulado
   Rebate (+1 dif., 3 vs 2): AZ5 · rango · O1 #5 pierde 20 AG

── Turno — AZ5 · heavy · O1 #3 [AZ] · PS 310/416 · AG 14/144 · RC 5/6
   AZ5 · heavy · O1 #3 +1 RC por daño a PS (3/6)
   AZ5 · heavy · O1 #3 recupera 14 AG
   AZ5 · heavy · O1 #3 +2 RC (5/6)
   AZ5 · heavy · O1 #3 ataca a Velocista (AP, quimico): 4 éxitos
   Velocista gasta 1 RC en Esquive Perfecto (reacción) (queda 0/8 RC)
   Reacción Esquive Perfecto (1 RC): nueva defensa 4 vs 4
   Velocista esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · heavy · O1 #3 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #3 ataca a Velocista (AS, electrico): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar

── Turno — Cazador [PJ] · PS 255/410 · AG 32/160 · RC 2/8
   Cazador recupera 16 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 2/8 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador intenta flanquear a AZ5 · rango · O1 #5 (AP 67%): falla
   Cazador ataca con AS: −2 dados (6→4)
   Cazador ataca a AZ5 · rango · O1 #5 (AS, perforante): 3 éxitos
   AZ5 · rango · O1 #5 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre AZ5 · rango · O1 #5 (0 daño)

── Turno — AZ5 · area · O1 #1 [AZ] · PS 209/320 · AG 119/180 · RC 6/6
   AZ5 · area · O1 #1 +2 RC por daño a PS (4/6)
   AZ5 · area · O1 #1 recupera 18 AG
   AZ5 · area · O1 #1 +2 RC (6/6)
   AZ5 · area · O1 #1 ataca a Velocista (AP, cortante): 4 éxitos
   Defensa esquivar de Velocista (4 vs 4): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · area · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #1 ataca a Velocista (AS, perforante): 3 éxitos
   Defensa esquivar de Velocista (5 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · area · O1 #1 (50%, +2 dif.)

── Turno — AZ5 · light · O1 #4 [AZ] · PS 256/256 · AG 198/198 · RC 5/6
   AZ5 · light · O1 #4 +1 RC por daño a PS (3/6)
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 +2 RC (5/6)
   AZ5 · light · O1 #4 ataca a Velocista (AP, perforante): 2 éxitos
   Defensa esquivar de Velocista (5 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #4 (60%, +3 dif.)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Velocista (AS, perforante): 1 éxito
   Defensa esquivar de Velocista (4 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar

── Turno — Aberrante [PJ] · PS 184/380 · AG 0/140 · RC 9/10
   Aberrante +2 RC por ataques recibidos (Vanguardia) (8/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (9/10)
   Aberrante ataca a AZ5 · rango · O1 #5 (AP, perforante): 0 éxitos
   Defensa desviar de AZ5 · rango · O1 #5 (3 vs 0): ataque anulado
   Desvío (+3 dif., 3 vs 0): Aberrante pierde 60 AG
   Aberrante ataca con AS: −2 dados (6→4)
   Aberrante ataca a AZ5 · rango · O1 #5 (AS, perforante): 0 éxitos
   Defensa desviar de AZ5 · rango · O1 #5 (2 vs 0): ataque anulado
   Desvío (+2 dif., 2 vs 0): Aberrante pierde 40 AG

── Turno — AZ5 · light · O1 #6 [AZ] · PS 256/256 · AG 174/198 · RC 5/6
   AZ5 · light · O1 #6 +1 RC por daño a PS (3/6)
   AZ5 · light · O1 #6 recupera 20 AG
   AZ5 · light · O1 #6 +2 RC (5/6)
   AZ5 · light · O1 #6 ataca a Tormenta (AP, perforante): 3 éxitos
   Defensa esquivar de Tormenta (4 vs 3): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 3/12 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   → Acción Secundaria (AS):
   AZ5 · light · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #6 ataca a Tormenta (AS, arcano): 2 éxitos
   Defensa esquivar de Tormenta (4 vs 2): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 2/12 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Velocista (PS 292/320) → AZ5 · basico · O1 #2 (PS 319/320) → Tormenta (PS 262/350) → AZ5 · rango · O1 #5 (PS 320/320) → AZ5 · heavy · O1 #3 (PS 310/416) → Cazador (PS 255/410) → AZ5 · area · O1 #1 (PS 209/320) → AZ5 · light · O1 #4 (PS 256/256) → Aberrante (PS 184/380) → AZ5 · light · O1 #6 (PS 256/256)

── Turno — Velocista [PJ] · PS 292/320 · AG 183/190 · RC 1/8
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/8)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/8 RC)
   Flujo de Velocista: perfil 30/45/60
   AZ5 · rango · O1 #5 reacciona con AG insuficiente (1/20 AG → −1 éxito, queda Expuesto)
   Velocista ataca a AZ5 · rango · O1 #5 (AP, contundente, habilidad): 4 éxitos
   AZ5 · rango · O1 #5 reacción con AG insuficiente: 2 → 1 éxito (−1)
   → Impacto sobre AZ5 · rango · O1 #5: 106 neto (0 AG, 106 PS) [PS 214/320 · AG 0/180]
   AZ5 · rango · O1 #5 recibe daño a PS estando expuesto: +18 AG
   Velocista recupera 20 AG (Flujo (0 AG)) (183/190)

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 319/320 · AG 79/180 · RC 6/6
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 +1 RC (6/6)
   AZ5 · basico · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   AZ5 · basico · O1 #2 ataca a Velocista (AP, perforante, habilidad): 5 éxitos
   Velocista gasta 1 RC en Esquive Perfecto (reacción) (queda 0/8 RC)
   Reacción Esquive Perfecto (1 RC): nueva defensa 3 vs 5
   Velocista esquiva parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre Velocista: 87 neto (0 AG, 87 PS) [PS 205/320 · AG 163/190]
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, psiquico): 1 éxito
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #2 (50%, +2 dif.)

── Turno — Tormenta [PJ] · PS 262/350 · AG 140/160 · RC 0/12
   Tormenta +2 RC por ataques recibidos (Vanguardia) (4/12)
   Tormenta recupera 16 AG
   Tormenta +2 RC (6/12)
   Tormenta gasta 2 RC en Sobrecarga (queda 4/12 RC)
   Sobrecarga de Tormenta: 3 recuperaciones = +48 AG (−2 RC)
   Tormenta gasta 1 RC en Canalización Magnética (queda 3/12 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta compra AA AS (−20 AG, 140 AG)
   Tormenta intenta flanquear a AZ5 · basico · O1 #2 (AS 33%): falla
   Tormenta ataca a AZ5 · basico · O1 #2 (AP, cortante): 5 éxitos
   AZ5 · basico · O1 #2 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ5 · basico · O1 #2: 46 neto (0 AG, 46 PS) [PS 273/320 · AG 39/180]
   AZ5 · basico · O1 #2 sufre Aturdimiento (1 ciclo)
   Tormenta gasta 3 RC en Fulguración (queda 0/12 RC)
   Fulguración de Tormenta: 4 Vulnerabilidad (Herida) + 60 verdadero

── Turno — AZ5 · rango · O1 #5 [AZ] · PS 214/320 · AG 36/180 · RC 6/6
   AZ5 · rango · O1 #5 recupera 18 AG
   AZ5 · rango · O1 #5 +1 RC (6/6)
   AZ5 · rango · O1 #5 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Aberrante (AP, electrico): 2 éxitos
   Aberrante queda Expuesto
   → Impacto sobre Aberrante: 104 neto (0 AG, 104 PS) [PS 80/380 · AG 0/140]
   Aberrante recibe daño a PS estando expuesto: +14 AG
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #5 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Aberrante (AS, cortante): 2 éxitos
   Aberrante queda Moribundo
   → Impacto sobre Aberrante: 92 neto (0 AG, 92 PS) [PS -12/380 · AG 0/140]

── Turno — AZ5 · heavy · O1 #3 [AZ] · PS 310/416 · AG 28/144 · RC 6/6
   AZ5 · heavy · O1 #3 recupera 14 AG
   AZ5 · heavy · O1 #3 +1 RC (6/6)
   AZ5 · heavy · O1 #3 ataca a Cazador (AP, electrico): 3 éxitos
   Defensa esquivar de Cazador (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #3 ataca a Cazador (AS, contundente): 1 éxito
   Cazador queda Expuesto
   → Impacto sobre Cazador: 29 neto (12 AG, 17 PS) [PS 238/410 · AG 0/160]
   Cazador recibe daño a PS estando expuesto: +16 AG

── Turno — Cazador [PJ] · PS 238/410 · AG 32/160 · RC 1/8
   Cazador recupera 16 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 1/8 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador intenta flanquear a AZ5 · heavy · O1 #3 (AP 67%): falla
   Cazador ataca con AS: −2 dados (6→4)
   Cazador ataca a AZ5 · heavy · O1 #3 (AS, perforante): 1 éxito
   Defensa bloquear de AZ5 · heavy · O1 #3 (2 vs 1): ataque anulado

── Turno — AZ5 · area · O1 #1 [AZ] · PS 209/320 · AG 137/180 · RC 6/6
   AZ5 · area · O1 #1 recupera 18 AG
   AZ5 · area · O1 #1 ataca a Tormenta (AP, contundente): 3 éxitos
   Tormenta esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Tormenta: 83 neto (83 AG, 0 PS) [PS 262/350 · AG 37/160]
   → Acción Secundaria (AS):
   AZ5 · area · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #1 ataca a Tormenta (AS, arcano): 2 éxitos
   Defensa esquivar de Tormenta (3 vs 2): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de AZ5 · area · O1 #1 (40%, +1 dif.)

── Turno — AZ5 · light · O1 #4 [AZ] · PS 256/256 · AG 198/198 · RC 6/6
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 +1 RC (6/6)
   AZ5 · light · O1 #4 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   Tormenta reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   AZ5 · light · O1 #4 ataca a Tormenta (AP, perforante, habilidad): 4 éxitos
   Tormenta reacción con AG insuficiente: 3 → 2 éxitos (−1)
   Tormenta esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Tormenta queda Moribundo
   → Impacto sobre Tormenta: 306 neto (0 AG, 306 PS) [PS -44/350 · AG 0/160]
   AZ5 · light · O1 #4 ataca a Cazador (AP, perforante, habilidad): 4 éxitos
   Cazador esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto sobre Cazador: 52 neto (0 AG, 52 PS) [PS 186/410 · AG 12/160]
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Cazador (AS, contundente): 2 éxitos
   Cazador queda Expuesto
   → Impacto sobre Cazador: 75 neto (12 AG, 63 PS) [PS 123/410 · AG 0/160]
   Cazador recibe daño a PS estando expuesto: +16 AG

── Turno — AZ5 · light · O1 #6 [AZ] · PS 256/256 · AG 194/198 · RC 6/6
   AZ5 · light · O1 #6 recupera 20 AG
   AZ5 · light · O1 #6 +1 RC (6/6)
   AZ5 · light · O1 #6 ataca a Cazador (AP, cortante): 4 éxitos
   Cazador queda Moribundo
   → Impacto sobre Cazador: 189 neto (0 AG, 189 PS) [PS -66/410 · AG 0/160]
   → Acción Secundaria (AS):
   AZ5 · light · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #6 ataca a Velocista (AS, contundente): 2 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #6 (40%, +1 dif.)

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Velocista (PS 205/320) → AZ5 · basico · O1 #2 (PS 213/320) → AZ5 · rango · O1 #5 (PS 214/320) → AZ5 · heavy · O1 #3 (PS 310/416) → AZ5 · area · O1 #1 (PS 209/320) → AZ5 · light · O1 #4 (PS 256/256) → AZ5 · light · O1 #6 (PS 256/256)

── Turno — Velocista [PJ] · PS 205/320 · AG 190/190 · RC 1/8
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/8)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/8 RC)
   Flujo de Velocista: perfil 30/45/60
   AZ5 · heavy · O1 #3 reacciona con AG insuficiente (8/20 AG → −1 éxito, queda Expuesto)
   Velocista ataca a AZ5 · heavy · O1 #3 (AP, contundente, habilidad): 3 éxitos
   AZ5 · heavy · O1 #3 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   AZ5 · heavy · O1 #3 bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre AZ5 · heavy · O1 #3: 61 neto (0 AG, 61 PS) [PS 249/416 · AG 0/144]
   AZ5 · heavy · O1 #3 recibe daño a PS estando expuesto: +14 AG
   Velocista recupera 10 AG (Flujo (0 AG)) (190/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · light · O1 #4 (AS, contundente): 2 éxitos
   → Impacto sobre AZ5 · light · O1 #4: 51 neto (51 AG, 0 PS) [PS 256/256 · AG 107/198]

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 213/320 · AG 57/180 · RC 6/6
   AZ5 · basico · O1 #2 +1 RC por daño a PS (6/6)
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 ataca a Velocista (AP, arcano): 4 éxitos
   Velocista gasta 1 RC en Esquive Perfecto (reacción) (queda 0/8 RC)
   Reacción Esquive Perfecto (1 RC): nueva defensa 4 vs 4
   Velocista esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · basico · O1 #2 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, perforante): 3 éxitos
   Velocista esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · basico · O1 #2 no logra impactar (1 éxito)
   AZ5 · basico · O1 #2 se recupera de Aturdimiento

── Turno — AZ5 · rango · O1 #5 [AZ] · PS 214/320 · AG 54/180 · RC 6/6
   AZ5 · rango · O1 #5 +2 RC por daño a PS (6/6)
   AZ5 · rango · O1 #5 recupera 18 AG
   AZ5 · rango · O1 #5 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AP, arcano): 2 éxitos
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Velocista esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · rango · O1 #5 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #5 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AS, psiquico): 1 éxito
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · rango · O1 #5 (50%, +2 dif.)

── Turno — AZ5 · heavy · O1 #3 [AZ] · PS 249/416 · AG 28/144 · RC 6/6
   AZ5 · heavy · O1 #3 +1 RC por daño a PS (6/6)
   AZ5 · heavy · O1 #3 recupera 14 AG
   AZ5 · heavy · O1 #3 ataca a Velocista (AP, fuego): 6 éxitos
   Velocista esquiva parcialmente (4 vs 6 → resta 4, entran 2)
   → Impacto sobre Velocista: 60 neto (0 AG, 60 PS) [PS 145/320 · AG 109/190]
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #3 ataca a Velocista (AS, contundente): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · heavy · O1 #3 (40%, +1 dif.)

── Turno — AZ5 · area · O1 #1 [AZ] · PS 209/320 · AG 155/180 · RC 6/6
   AZ5 · area · O1 #1 recupera 18 AG
   AZ5 · area · O1 #1 ataca a Velocista (AP, quimico): 3 éxitos
   Velocista esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Velocista: 46 neto (0 AG, 46 PS) [PS 99/320 · AG 88/190]
   → Acción Secundaria (AS):
   AZ5 · area · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #1 ataca a Velocista (AS, perforante): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · area · O1 #1 (40%, +1 dif.)

── Turno — AZ5 · light · O1 #4 [AZ] · PS 256/256 · AG 127/198 · RC 6/6
   AZ5 · light · O1 #4 +3 RC por daño a PS (6/6)
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 ataca a Velocista (AP, cortante): 1 éxito
   Defensa esquivar de Velocista (2 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Velocista (AS, contundente): 0 éxitos
   Defensa esquivar de Velocista (2 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #4 (50%, +2 dif.)

── Turno — AZ5 · light · O1 #6 [AZ] · PS 256/256 · AG 198/198 · RC 6/6
   AZ5 · light · O1 #6 +1 RC por daño a PS (6/6)
   AZ5 · light · O1 #6 recupera 20 AG
   AZ5 · light · O1 #6 ataca a Velocista (AP, perforante): 2 éxitos
   Velocista esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · light · O1 #6 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #6 ataca a Velocista (AS, quimico): 1 éxito
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: Velocista (PS 99/320) → AZ5 · basico · O1 #2 (PS 213/320) → AZ5 · rango · O1 #5 (PS 214/320) → AZ5 · heavy · O1 #3 (PS 249/416) → AZ5 · area · O1 #1 (PS 209/320) → AZ5 · light · O1 #4 (PS 256/256) → AZ5 · light · O1 #6 (PS 256/256)

── Turno — Velocista [PJ] · PS 71/320 · AG 103/190 · RC 1/8
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/8)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/8 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · light · O1 #4 (AP, contundente, habilidad): 5 éxitos
   AZ5 · light · O1 #4 contraataca parcialmente (1 vs 5 → resta 1, entran 4)
   AZ5 · light · O1 #4 queda Expuesto
   → Impacto sobre AZ5 · light · O1 #4: 106 neto (87 AG, 19 PS) [PS 237/256 · AG 0/198]
   AZ5 · light · O1 #4 recibe daño a PS estando expuesto: +20 AG
   Velocista recupera 20 AG (Flujo (0 AG)) (103/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · light · O1 #6 (AS, contundente): 2 éxitos
   Defensa contraataque de AZ5 · light · O1 #6 (3 vs 2): ataque anulado
   Contraataque exitoso de AZ5 · light · O1 #6 (3 vs 2): impacta a Velocista sin reacción
   AZ5 · light · O1 #6 ataca a Velocista (contraataque, cortante): 1 éxito
   → Impacto sobre Velocista: 28 neto (0 AG, 28 PS) [PS 71/320 · AG 103/190]

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 213/320 · AG 55/180 · RC 6/6
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 ataca a Velocista (AP, quimico): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/8 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #2 (40%, +1 dif.)
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, contundente): 2 éxitos
   Defensa esquivar de Velocista (5 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #2 (60%, +3 dif.)
   → Acción Adicional (−20 AG):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, contundente): 1 éxito
   Defensa esquivar de Velocista (4 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar

── Turno — AZ5 · rango · O1 #5 [AZ] · PS 214/320 · AG 52/180 · RC 6/6
   AZ5 · rango · O1 #5 recupera 18 AG
   AZ5 · rango · O1 #5 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AP, contundente): 1 éxito
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Defensa esquivar de Velocista (5 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · rango · O1 #5 (70%, +4 dif.)
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #5 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AS, quimico): 0 éxitos
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Defensa esquivar de Velocista (5 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · rango · O1 #5 (80%, +5 dif.)
   → Acción Adicional (−20 AG):
   AZ5 · rango · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #5 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #5 ataca a Velocista (AS, contundente): 2 éxitos
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · rango · O1 #5 (40%, +1 dif.)

── Turno — AZ5 · heavy · O1 #3 [AZ] · PS 249/416 · AG 42/144 · RC 6/6
   AZ5 · heavy · O1 #3 +1 RC por daño a PS (6/6)
   AZ5 · heavy · O1 #3 recupera 14 AG
   AZ5 · heavy · O1 #3 ataca a Velocista (AP, perforante): 4 éxitos
   Velocista esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · heavy · O1 #3 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · heavy · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · heavy · O1 #3 ataca a Velocista (AS, perforante): 2 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · heavy · O1 #3 (40%, +1 dif.)

── Turno — AZ5 · area · O1 #1 [AZ] · PS 209/320 · AG 153/180 · RC 6/6
   AZ5 · area · O1 #1 +1 RC por daño a PS (6/6)
   AZ5 · area · O1 #1 recupera 18 AG
   AZ5 · area · O1 #1 ataca a Velocista (AP, contundente): 1 éxito
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · area · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #1 ataca a Velocista (AS, contundente): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · area · O1 #1 (40%, +1 dif.)
   → Acción Adicional (−20 AG):
   AZ5 · area · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #1 ataca a Velocista (AS, perforante): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · area · O1 #1 (40%, +1 dif.)

── Turno — AZ5 · light · O1 #4 [AZ] · PS 237/256 · AG 40/198 · RC 6/6
   AZ5 · light · O1 #4 recupera 20 AG
   AZ5 · light · O1 #4 ataca a Velocista (AP, fuego): 2 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #4 (50%, +2 dif.)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #4 ataca a Velocista (AS, cortante): 2 éxitos
   Defensa esquivar de Velocista (5 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #4 (60%, +3 dif.)

── Turno — AZ5 · light · O1 #6 [AZ] · PS 256/256 · AG 158/198 · RC 6/6
   AZ5 · light · O1 #6 +1 RC por daño a PS (6/6)
   AZ5 · light · O1 #6 recupera 20 AG
   AZ5 · light · O1 #6 ataca a Velocista (AP, psiquico): 4 éxitos
   Defensa esquivar de Velocista (5 vs 4): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · light · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #6 ataca a Velocista (AS, contundente): 4 éxitos
   Velocista esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   Velocista queda Expuesto
   → Impacto sobre Velocista: 52 neto (50 AG, 2 PS) [PS 69/320 · AG 0/190]
   Velocista recibe daño a PS estando expuesto: +19 AG
   → Acción Adicional (−20 AG):
   Velocista reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ5 · light · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #6 ataca a Velocista (AS, cortante): 3 éxitos
   Velocista reacción con AG insuficiente: 4 → 3 éxitos (−1)
   Defensa esquivar de Velocista (3 vs 3): ataque anulado

FIN CICLO 5
```

##### Ciclo 6

```text
Orden: Velocista (PS 69/320) → AZ5 · basico · O1 #2 (PS 213/320) → AZ5 · rango · O1 #5 (PS 214/320) → AZ5 · heavy · O1 #3 (PS 249/416) → AZ5 · area · O1 #1 (PS 209/320) → AZ5 · light · O1 #4 (PS 237/256) → AZ5 · light · O1 #6 (PS 256/256)

── Turno — Velocista [PJ] · PS 69/320 · AG 39/190 · RC 1/8
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/8)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/8 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · light · O1 #6 (AP, contundente, habilidad): 2 éxitos
   AZ5 · light · O1 #6 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ5 · light · O1 #6: 1 neto (1 AG, 0 PS) [PS 256/256 · AG 117/198]
   Velocista recupera 20 AG (Flujo (0 AG)) (39/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · light · O1 #6 (AS, contundente): 2 éxitos
   AZ5 · light · O1 #6 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ5 · light · O1 #6: 21 neto (21 AG, 0 PS) [PS 256/256 · AG 56/198]

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 213/320 · AG 53/180 · RC 6/6
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 desata habilidad de daño máximo (turno 6, perfil 70/105/140)
   AZ5 · basico · O1 #2 ataca a Velocista (AP, contundente, habilidad): 3 éxitos
   Defensa esquivar de Velocista (3 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/8 RC)
   Esquive Perfecto: +1 ventaja defensiva
   → Acción Secundaria (AS):
   Velocista reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, cortante): 3 éxitos
   Velocista reacción con AG insuficiente: 5 → 4 éxitos (−1)
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #2 (40%, +1 dif.)
   → Acción Adicional (−20 AG):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Velocista (AS, contundente): 2 éxitos
   Velocista queda Moribundo
   → Impacto sobre Velocista: 148 neto (19 AG, 129 PS) [PS -60/320 · AG 0/190]

FIN CICLO 6
```

**Fin de la oleada 1:** ganador Enemigo · 6 ciclos · PJ vivos 0/4 · Enemigos vivos 6/6.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tormenta | Caído | -44 / 350 | 0 / 160 | 0 / 12 | 359 | 477 | Canalización Magnética<br>Electricidad Dirigida<br>Descarga Eléctrica<br>Fulguración<br>Sobrecarga <br>(5 activaciones) | 11 |
| Aberrante | Caído | -12 / 380 | 0 / 140 | 9 / 10 | 1 | 392 | Cuerpo Fluido <br>(1 activaciones) | 5 |
| Cazador | Caído | -66 / 410 | 0 / 160 | 1 / 8 | 111 | 616 | Fijar Objetivo <br>(3 activaciones) | 5 |
| Velocista | Caído | -60 / 320 | 0 / 190 | 0 / 8 | 346 | 449 | Combinación Lumínica<br>Esquive Perfecto<br>Flujo<br>Tag <br>(14 activaciones) | 52 |

**Bajas:** 4 PJ caído(s) de 4 · 0 enemigo(s) derrotado(s) de 6.

---

## Batalla 6 — 3v2 (Jefes) · Ánima 9 · 2 Oleadas sin descanso

- **Formato:** 3 PJ vs 2 Jefes
- **Ánima:** 9 · **AZ:** AZ9 · FLAT_E AZ20 (PS 440 / AG 240 / RS 305 / Daño 395)
- **Estructura:** 2 Oleadas sin descanso
- **Oleadas disputadas:** 1 / 2 (la oleada 1 terminó con derrota del bando PJ; no hubo oleada 2)
- **Seed:** 20261810 (oleada 1) · 20269587 (oleada 2)
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 9 (O1 9)
- **Variantes enemigas:** jefe

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Segador | Duelista | FUE 5 / TEC 7 / AGI 7 / CON 7 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 160 / RS 120 / RC 15 / Carga 8 | A1 · E0 · curva W6 [5/3/1] (perforante) | Sembrado<br>Renovación Anímica<br>Aqueronte<br>Día del Juicio |
| Tormenta | Vanguardia | FUE 7 / TEC 7 / AGI 7 / CON 4 / VOL 4 / MEN 4 / CAR 3 | PS 380 / AG 180 / RS 54 / RC 13 / Carga 10 | A0 · E0 · precisa_cac W6 [3/3/3] (cortante) | Sobrecarga<br>Imbuido Eléctrico<br>Chispa<br>Resistencia Eléctrica<br>Canalización Magnética<br>Fulguración<br>Electricidad Dirigida<br>Pararrayos |
| Arquitecto | Vanguardia | FUE 7 / TEC 7 / AGI 4 / CON 7 / VOL 4 / MEN 4 / CAR 3 | PS 380 / AG 170 / RS 200 / RC 10 / Carga 17 | A1 · E9 · precisa_cac W1 [2/2/2] (contundente) | Creacion de Terreno<br>Remodelacion<br>Placas Protectoras<br>Rotonda<br>Fuente |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| JEFE AZ9 · O1 #1 | 9 | jefe | 1370 | 480 | 305 | 7 | 195 | 395 | 24 |
| JEFE AZ9 · O1 #2 | 9 | jefe | 1370 | 480 | 305 | 7 | 146 | 494 | 24 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: JEFE AZ9 · O1 #2 (PS 1370/1370) → JEFE AZ9 · O1 #1 (PS 1370/1370) → Tormenta (PS 380/380) → Segador (PS 350/350) → JEFE AZ9 · O1 #2 (PS 1370/1370) → JEFE AZ9 · O1 #1 (PS 1370/1370) → Arquitecto (PS 380/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1370/1370 · AG 474/480 · RC 8/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 +8 RC (8/24)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, hielo): 4 éxitos
   Tormenta esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   → Impacto sobre Tormenta: 27 neto (0 AG, 27 PS) [PS 353/380 · AG 160/180]
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, contundente): 2 éxitos
   Defensa esquivar de Tormenta (4 vs 2): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 6/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (50%, +2 dif.)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1370/1370 · AG 480/480 · RC 8/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 +8 RC (8/24)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, contundente): 3 éxitos
   Defensa esquivar de Segador (4 vs 3): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, hielo): 2 éxitos
   Defensa esquivar de Segador (4 vs 2): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ9 · O1 #1 (50%, +2 dif.)

── Turno — Tormenta [PJ] · PS 353/380 · AG 160/180 · RC 7/13
   Tormenta +2 RC por ataques recibidos (Vanguardia) (8/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (10/13)
   Tormenta gasta 1 RC en Sobrecarga (queda 9/13 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +36 AG (−1 RC)
   Tormenta compra AA AS (−20 AG, 160 AG)
   Tormenta gasta 1 RC en Canalización Magnética (queda 8/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 7/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta flanquea a JEFE AZ9 · O1 #1 (AS 33%): ¡retaguardia conseguida!
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 7 éxitos (por la espalda: crítico asegurado)
   Tormenta impacta por la espalda: crítico asegurado (7 éxitos)
   → Impacto sobre JEFE AZ9 · O1 #1: 102 neto (0 AG, 102 PS) [PS 1268/1370 · AG 440/480]
   Imbuido: +40 electrico al impactar

── Turno — Segador [PJ] · PS 350/350 · AG 136/160 · RC 7/15
   Segador recupera 16 AG
   Segador +3 RC (11/15)
   Segador gasta 1 RC en Sembrado (queda 10/15 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/7)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 7/15 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 2 éxitos
   JEFE AZ9 · O1 #2 esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre JEFE AZ9 · O1 #2: 36 neto (0 AG, 36 PS) [PS 1334/1370 · AG 454/480]
   Imbuido: +40 quimico al impactar

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1328/1370 · AG 480/480 · RC 17/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (9/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 +8 RC (17/24)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, psiquico): 1 éxito
   Defensa bloquear de Arquitecto (3 vs 1): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, cortante): 1 éxito
   Defensa bloquear de Arquitecto (2 vs 1): ataque anulado

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1268/1370 · AG 480/480 · RC 16/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 +8 RC (16/24)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, electrico): 4 éxitos
   Segador esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre Segador: 98 neto (98 AG, 0 PS) [PS 350/350 · AG 18/160]
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, hielo): 2 éxitos
   → Impacto sobre Segador: 97 neto (0 AG, 97 PS) [PS 253/350 · AG 18/160]

── Turno — Arquitecto [PJ] · PS 380/380 · AG 147/170 · RC 5/10
   Arquitecto +2 RC por ataques recibidos (Vanguardia) (7/10)
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (8/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 5/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: JEFE AZ9 · O1 #2 (PS 1328/1370) → JEFE AZ9 · O1 #1 (PS 1268/1370) → Tormenta (PS 353/380) → Segador (PS 253/350) → JEFE AZ9 · O1 #2 (PS 1328/1370) → JEFE AZ9 · O1 #1 (PS 1268/1370) → Arquitecto (PS 380/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1312/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 +7 RC (24/24)
   Arquitecto se interpone y protege a Segador (escudo 6+, 1/ciclo)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, contundente): 3 éxitos
   Arquitecto bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto absorbido sobre Arquitecto (0 daño)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Segador (AS, perforante): 2 éxitos
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1252/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (17/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 +7 RC (24/24)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, psiquico): 5 éxitos
   Arquitecto bloquea parcialmente (2 vs 5 → resta 2, entran 3)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, fuego): 4 éxitos
   Arquitecto bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto sobre Arquitecto: 15 neto (0 AG, 15 PS) [PS 365/380 · AG 87/170]

── Turno — Tormenta [PJ] · PS 353/380 · AG 160/180 · RC 6/13
   Tormenta recupera 18 AG
   Tormenta +2 RC (9/13)
   Tormenta gasta 1 RC en Sobrecarga (queda 8/13 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +36 AG (−1 RC)
   Tormenta gasta 1 RC en Canalización Magnética (queda 7/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta compra AA AS (−20 AG, 160 AG)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 6/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta intenta flanquear a JEFE AZ9 · O1 #2 (AS 33%): falla
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, cortante): 3 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #2 (5 vs 3): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #2 (5 vs 3): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #2 ataca a Tormenta (contraataque, cortante): 2 éxitos
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2

── Turno — Segador [PJ] · PS 283/350 · AG 34/160 · RC 9/15
   Segador +3 RC por daño infligido (Duelista) (10/15)
   Segador recupera 16 AG
   Segador +3 RC (13/15)
   Segador gasta 1 RC en Sembrado (queda 12/15 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/7)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 9/15 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 3 éxitos
   JEFE AZ9 · O1 #2 esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre JEFE AZ9 · O1 #2: 36 neto (0 AG, 36 PS) [PS 1260/1370 · AG 420/480]
   Imbuido: +40 quimico al impactar
   Segador cura 30 PS (Hambre Espectral) (283/350)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1254/1370 · AG 462/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, cortante): 5 éxitos
   Tormenta esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre Tormenta: 72 neto (0 AG, 72 PS) [PS 281/380 · AG 140/180]
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, psiquico): 1 éxito
   Defensa esquivar de Tormenta (5 vs 1): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 5/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (70%, +4 dif.)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1252/1370 · AG 468/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente): 3 éxitos
   Defensa esquivar de Tormenta (4 vs 3): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 4/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #1 (40%, +1 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, cortante): 4 éxitos
   Defensa esquivar de Tormenta (4 vs 4): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 3/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1

── Turno — Arquitecto [PJ] · PS 365/380 · AG 104/170 · RC 6/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (8/10)
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (9/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 6/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: JEFE AZ9 · O1 #2 (PS 1254/1370) → JEFE AZ9 · O1 #1 (PS 1252/1370) → Tormenta (PS 281/380) → Segador (PS 283/350) → JEFE AZ9 · O1 #2 (PS 1254/1370) → JEFE AZ9 · O1 #1 (PS 1252/1370) → Arquitecto (PS 365/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1222/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 110/165/220)
   Arquitecto se interpone y protege a Tormenta (escudo 6+, 1/ciclo)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, cortante, habilidad): 4 éxitos
   Arquitecto bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, perforante): 2 éxitos
   Tormenta esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1252/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, perforante, habilidad): 4 éxitos
   Arquitecto bloquea parcialmente (3 vs 4 → resta 3, entran 1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto absorbido sobre Arquitecto (0 daño)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, perforante): 2 éxitos
   Defensa bloquear de Arquitecto (3 vs 2): ataque anulado

── Turno — Tormenta [PJ] · PS 281/380 · AG 130/180 · RC 0/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (7/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (9/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 6/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +72 AG (−3 RC)
   Tormenta compra AA AS (−20 AG, 130 AG)
   Tormenta intenta flanquear a JEFE AZ9 · O1 #1 (AS 33%): falla
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 2 éxitos
   → Impacto sobre JEFE AZ9 · O1 #1: 42 neto (0 AG, 42 PS) [PS 1210/1370 · AG 440/480]
   Imbuido: +40 electrico al impactar
   JEFE AZ9 · O1 #1 sufre Aturdimiento (1 ciclo)
   Tormenta gasta 3 RC en Fulguración (queda 3/13 RC)
   Fulguración de Tormenta: 4 Vulnerabilidad (Herida) + 60 verdadero
   Tormenta gasta 3 RC en Pararrayos (queda 0/13 RC)
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, electrico, habilidad): 4 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (4 vs 4 → resta 4, entran 1)
   → Impacto sobre JEFE AZ9 · O1 #1: 26 neto (26 AG, 0 PS) [PS 1150/1370 · AG 328/480]

── Turno — Segador [PJ] · PS 343/350 · AG 50/160 · RC 10/15
   Segador +2 RC por daño infligido (Duelista) (11/15)
   Segador recupera 16 AG
   Segador +3 RC (14/15)
   Segador gasta 1 RC en Sembrado (queda 13/15 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/7)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 10/15 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #1 (AP, quimico, habilidad): 1 éxito
   Defensa esquivar de JEFE AZ9 · O1 #1 (3 vs 1): ataque anulado
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 1 éxito
   JEFE AZ9 · O1 #2 esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto sobre JEFE AZ9 · O1 #2: 36 neto (0 AG, 36 PS) [PS 1186/1370 · AG 460/480]
   Imbuido: +40 quimico al impactar
   Segador cura 60 PS (Hambre Espectral) (343/350)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1180/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, perforante, habilidad): 4 éxitos
   Defensa esquivar de Tormenta (6 vs 4): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (50%, +2 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, cortante): 0 éxitos
   Defensa esquivar de Tormenta (4 vs 0): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (70%, +4 dif.)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1134/1370 · AG 336/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, perforante, habilidad): 4 éxitos
   Segador esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, cortante): 2 éxitos
   → Impacto sobre Segador: 87 neto (0 AG, 87 PS) [PS 256/350 · AG 30/160]
   JEFE AZ9 · O1 #1 se recupera de Aturdimiento

── Turno — Arquitecto [PJ] · PS 365/380 · AG 61/170 · RC 7/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (9/10)
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (10/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: JEFE AZ9 · O1 #2 (PS 1180/1370) → JEFE AZ9 · O1 #1 (PS 1134/1370) → Tormenta (PS 281/380) → Segador (PS 256/350) → JEFE AZ9 · O1 #2 (PS 1180/1370) → JEFE AZ9 · O1 #1 (PS 1134/1370) → Arquitecto (PS 365/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1180/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, perforante): 3 éxitos
   Arquitecto bloquea parcialmente (1 vs 3 → resta 1, entran 2)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto absorbido sobre Arquitecto (0 daño)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, perforante): 3 éxitos
   Arquitecto bloquea parcialmente (3 vs 3 → resta 3, entran 1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto absorbido sobre Arquitecto (0 daño)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1118/1370 · AG 384/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   Arquitecto se interpone y protege a Tormenta (escudo 6+, 1/ciclo)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, contundente): 3 éxitos
   Arquitecto bloquea parcialmente (1 vs 3 → resta 1, entran 2)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 3 éxitos
   Defensa esquivar de Tormenta (4 vs 3): ataque anulado

── Turno — Tormenta [PJ] · PS 281/380 · AG 160/180 · RC 0/13
   Tormenta +3 RC por ataques recibidos (Vanguardia) (3/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (5/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 2/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +72 AG (−3 RC)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 1/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta gasta 1 RC en Canalización Magnética (queda 0/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, cortante): 6 éxitos
   JEFE AZ9 · O1 #2 contraataca parcialmente (5 vs 6 → resta 5, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #2 (0 daño)
   Imbuido: +40 electrico al impactar

── Turno — Segador [PJ] · PS 256/350 · AG 46/160 · RC 11/15
   Segador +3 RC por daño infligido (Duelista) (13/15)
   Segador recupera 16 AG
   Segador +2 RC (15/15)
   Segador gasta 1 RC en Sembrado (queda 14/15 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/7)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 11/15 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #1 (AP, quimico, habilidad): 2 éxitos
   JEFE AZ9 · O1 #1 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre JEFE AZ9 · O1 #1: 36 neto (0 AG, 36 PS) [PS 1082/1370 · AG 364/480]
   Imbuido: +40 quimico al impactar
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 2 éxitos
   Defensa esquivar de JEFE AZ9 · O1 #2 (3 vs 2): ataque anulado

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1164/1370 · AG 462/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Segador (AP, psiquico): 4 éxitos
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Segador (AS, psiquico): 0 éxitos
   JEFE AZ9 · O1 #2 no logra impactar (0 éxitos)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1076/1370 · AG 412/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   Arquitecto reacciona con AG insuficiente (1/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, psiquico): 3 éxitos
   Arquitecto reacción con AG insuficiente: 3 → 2 éxitos (−1)
   Arquitecto bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto sobre Arquitecto: 39 neto (0 AG, 39 PS) [PS 326/380 · AG 0/170]
   Arquitecto recibe daño a PS estando expuesto: +17 AG
   → Acción Secundaria (AS):
   Arquitecto reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, contundente): 2 éxitos
   Arquitecto reacción con AG insuficiente: 3 → 2 éxitos (−1)
   Defensa bloquear de Arquitecto (2 vs 2): ataque anulado

── Turno — Arquitecto [PJ] · PS 326/380 · AG 17/170 · RC 7/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (10/10)
   Arquitecto recupera 17 AG
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: JEFE AZ9 · O1 #2 (PS 1164/1370) → JEFE AZ9 · O1 #1 (PS 1076/1370) → Tormenta (PS 281/380) → Segador (PS 256/350) → JEFE AZ9 · O1 #2 (PS 1164/1370) → JEFE AZ9 · O1 #1 (PS 1076/1370) → Arquitecto (PS 326/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1164/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, cortante): 4 éxitos
   Defensa esquivar de Tormenta (5 vs 4): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, cortante): 1 éxito
   Defensa esquivar de Tormenta (2 vs 1): ataque anulado

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1060/1370 · AG 460/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, hielo): 2 éxitos
   Tormenta esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   Tormenta: una inmunidad consume el impacto (1 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, arcano): 1 éxito
   Defensa esquivar de Tormenta (2 vs 1): ataque anulado

── Turno — Tormenta [PJ] · PS 281/380 · AG 170/180 · RC 1/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (4/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (6/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +72 AG (−3 RC)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 2/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, cortante): 5 éxitos
   JEFE AZ9 · O1 #2 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre JEFE AZ9 · O1 #2: 42 neto (0 AG, 42 PS) [PS 1122/1370 · AG 440/480]
   Imbuido: +40 electrico al impactar

── Turno — Segador [PJ] · PS 346/350 · AG 62/160 · RC 11/15
   Segador +3 RC por daño infligido (Duelista) (14/15)
   Segador recupera 16 AG
   Segador +1 RC (15/15)
   Segador gasta 1 RC en Sembrado (queda 14/15 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/7)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 11/15 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 4 éxitos
   → Impacto sobre JEFE AZ9 · O1 #2: 116 neto (0 AG, 116 PS) [PS 1006/1370 · AG 414/480]
   Imbuido: +40 quimico al impactar
   Segador cura 90 PS (Hambre Espectral) (346/350)
   JEFE AZ9 · O1 #2 sufre Terror (1 ciclo)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 984/1370 · AG 462/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Segador (AP, contundente): 4 éxitos
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Segador (AS, cortante): 1 éxito
   → Impacto sobre Segador: 11 neto (0 AG, 11 PS) [PS 335/350 · AG 62/160]
   JEFE AZ9 · O1 #2 se recupera de Terror

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1060/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Segador (AP, cortante): 4 éxitos
   → Impacto sobre Segador: 174 neto (0 AG, 174 PS) [PS 161/350 · AG 62/160]
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, cortante): 2 éxitos
   Defensa esquivar de Segador (4 vs 2): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ9 · O1 #1 (50%, +2 dif.)

── Turno — Arquitecto [PJ] · PS 326/380 · AG 34/170 · RC 5/10
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (8/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 5/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 5
```

##### Ciclo 6

```text
Orden: JEFE AZ9 · O1 #2 (PS 984/1370) → JEFE AZ9 · O1 #1 (PS 1060/1370) → Tormenta (PS 281/380) → Segador (PS 161/350) → JEFE AZ9 · O1 #2 (PS 984/1370) → JEFE AZ9 · O1 #1 (PS 1060/1370) → Arquitecto (PS 326/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 952/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 6, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, perforante, habilidad): 4 éxitos
   Arquitecto bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   Arquitecto: una inmunidad consume el impacto (1 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   JEFE AZ9 · O1 #2 ataca a Segador (AP, cortante, habilidad): 4 éxitos
   Defensa esquivar de Segador (5 vs 4): ataque anulado
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, perforante, habilidad): 4 éxitos
   Tormenta esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   Tormenta: una inmunidad consume el impacto (1 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   Arquitecto reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, electrico): 2 éxitos
   Arquitecto reacción con AG insuficiente: 3 → 2 éxitos (−1)
   Defensa bloquear de Arquitecto (2 vs 2): ataque anulado
   Choque de FUE: JEFE AZ9 · O1 #2 es derribado

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1044/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 6, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, quimico, habilidad): 4 éxitos
   Defensa esquivar de Segador (5 vs 4): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, psiquico): 2 éxitos
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1

── Turno — Tormenta [PJ] · PS 281/380 · AG 180/180 · RC 1/13
   Tormenta +1 RC por ataques recibidos (Vanguardia) (2/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (4/13)
   Tormenta gasta 1 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +36 AG (−1 RC)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 2/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 5 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre JEFE AZ9 · O1 #1: 42 neto (0 AG, 42 PS) [PS 1002/1370 · AG 440/480]
   Imbuido: +40 electrico al impactar
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2

── Turno — Segador [PJ] · PS 191/350 · AG 18/160 · RC 8/15
   Segador +4 RC por daño infligido (Duelista) (15/15)
   Segador recupera 16 AG
   Segador gasta 3 RC en Renovación Anímica (queda 12/15 RC)
   Segador gasta 1 RC en Sembrado (queda 11/15 RC)
   Sembrado: +3 Alma(s) Brotada(s) (3/7)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 8/15 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #1 (AP, quimico, habilidad): 2 éxitos
   JEFE AZ9 · O1 #1 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre JEFE AZ9 · O1 #1: 36 neto (0 AG, 36 PS) [PS 966/1370 · AG 414/480]
   Imbuido: +40 quimico al impactar
   Segador cura 30 PS (Hambre Espectral) (191/350)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 952/1370 · AG 460/480 · RC 24/24
   JEFE AZ9 · O1 #2 se levanta
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 6, perfil 110/165/220)
   Segador reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #2 ataca a Segador (AP, electrico, habilidad): 6 éxitos
   Segador reacción con AG insuficiente: 5 → 4 éxitos (−1)
   Segador esquiva parcialmente (4 vs 6 → resta 4, entran 2)
   Segador queda Moribundo
   Segador cae (KO)
   Segador recupera 16 AG (Almud) (16/160)
   Almud: Segador +1 Alma Brotada (1/7)
   Segador sobrevive por Necrópolis (1 PS)
   → Impacto sobre Segador: 485 neto (0 AG, 485 PS) [PS 1/350 · AG 16/160]
   Segador recibe daño a PS estando expuesto: +16 AG
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Segador (AS, perforante): 0 éxitos
   Defensa esquivar de Segador (4 vs 0): ataque anulado
   → Acción Adicional (−20 AG):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Segador (AS, cortante): 1 éxito
   Segador queda Moribundo
   → Impacto sobre Segador: 11 neto (0 AG, 11 PS) [PS -10/350 · AG 0/160]

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 944/1370 · AG 456/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 6, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, cortante, habilidad): 3 éxitos
   Defensa esquivar de Tormenta (3 vs 3): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 0/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, electrico): 3 éxitos
   Tormenta esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1

── Turno — Arquitecto [PJ] · PS 326/380 · AG 17/170 · RC 5/10
   Arquitecto +2 RC por ataques recibidos (Vanguardia) (7/10)
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (8/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 5/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 6
```

##### Ciclo 7

```text
Orden: JEFE AZ9 · O1 #2 (PS 952/1370) → JEFE AZ9 · O1 #1 (PS 944/1370) → Tormenta (PS 281/380) → JEFE AZ9 · O1 #2 (PS 952/1370) → JEFE AZ9 · O1 #1 (PS 944/1370) → Arquitecto (PS 326/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 920/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 +2 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, psiquico): 3 éxitos
   Arquitecto: una inmunidad consume el impacto (1 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, fuego): 5 éxitos
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 944/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   Arquitecto reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, contundente): 5 éxitos
   Arquitecto reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto sobre Arquitecto: 88 neto (0 AG, 88 PS) [PS 238/380 · AG 0/170]
   Arquitecto recibe daño a PS estando expuesto: +17 AG
   → Acción Secundaria (AS):
   Arquitecto reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, quimico): 2 éxitos
   Arquitecto reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto sobre Arquitecto: 104 neto (0 AG, 104 PS) [PS 134/380 · AG 0/170]
   Arquitecto recibe daño a PS estando expuesto: +17 AG

── Turno — Tormenta [PJ] · PS 281/380 · AG 180/180 · RC 1/13
   Tormenta +2 RC por ataques recibidos (Vanguardia) (2/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (4/13)
   Tormenta gasta 1 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +36 AG (−1 RC)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 2/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 4 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #1 (0 daño)
   Imbuido: +40 electrico al impactar
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 904/1370 · AG 474/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, cortante): 4 éxitos
   Tormenta esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, perforante): 2 éxitos
   Defensa esquivar de Tormenta (3 vs 2): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 0/13 RC)
   JEFE AZ9 · O1 #2 sufre Aturdimiento (1 ciclo)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 944/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 +2 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente): 2 éxitos
   Defensa esquivar de Tormenta (4 vs 2): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #1 (50%, +2 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 4 éxitos
   Defensa esquivar de Tormenta (5 vs 4): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #1 (40%, +1 dif.)

── Turno — Arquitecto [PJ] · PS 134/380 · AG 34/170 · RC 6/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (8/10)
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (9/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 6/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 7
```

##### Ciclo 8

```text
Orden: JEFE AZ9 · O1 #2 (PS 904/1370) → JEFE AZ9 · O1 #1 (PS 944/1370) → Tormenta (PS 281/380) → JEFE AZ9 · O1 #2 (PS 904/1370) → JEFE AZ9 · O1 #1 (PS 944/1370) → Arquitecto (PS 134/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 904/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   Arquitecto se interpone y protege a Tormenta (escudo 6+, 1/ciclo)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, arcano): 4 éxitos
   Arquitecto bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   → Impacto absorbido sobre Arquitecto (0 daño)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, contundente): 3 éxitos
   Defensa esquivar de Tormenta (4 vs 3): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (40%, +1 dif.)
   JEFE AZ9 · O1 #2 se recupera de Aturdimiento

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 944/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, cortante): 3 éxitos
   Defensa esquivar de Tormenta (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, cortante): 1 éxito
   Defensa esquivar de Tormenta (3 vs 1): ataque anulado

── Turno — Tormenta [PJ] · PS 281/380 · AG 130/180 · RC 1/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (4/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (6/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +72 AG (−3 RC)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 2/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 4 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ9 · O1 #1: 42 neto (0 AG, 42 PS) [PS 902/1370 · AG 440/480]
   Imbuido: +40 electrico al impactar
   JEFE AZ9 · O1 #1 sufre Aturdimiento (1 ciclo)
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 888/1370 · AG 474/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, perforante): 1 éxito
   Defensa esquivar de Tormenta (6 vs 1): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 0/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (80%, +5 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, quimico): 4 éxitos
   Tormenta esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 886/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   Arquitecto reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, contundente): 0 éxitos
   Arquitecto reacción con AG insuficiente: 3 → 2 éxitos (−1)
   Defensa bloquear de Arquitecto (2 vs 0): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, cortante): 2 éxitos
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   JEFE AZ9 · O1 #1 se recupera de Aturdimiento

── Turno — Arquitecto [PJ] · PS 134/380 · AG 17/170 · RC 7/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (9/10)
   Arquitecto recupera 17 AG
   Arquitecto +1 RC (10/10)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/10 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)

FIN CICLO 8
```

##### Ciclo 9

```text
Orden: JEFE AZ9 · O1 #2 (PS 888/1370) → JEFE AZ9 · O1 #1 (PS 886/1370) → Tormenta (PS 281/380) → JEFE AZ9 · O1 #2 (PS 888/1370) → JEFE AZ9 · O1 #1 (PS 886/1370) → Arquitecto (PS 134/380)

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 856/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 9, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, contundente, habilidad): 3 éxitos
   Defensa esquivar de Tormenta (3 vs 3): ataque anulado
   Arquitecto reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, quimico, habilidad): 3 éxitos
   Arquitecto reacción con AG insuficiente: 0 → 0 éxitos (−1)
   Escudo en reacción: +45 blindaje
   Escudo torre: +30 RS al bloquear
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, arcano): 5 éxitos
   Tormenta esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 886/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 9, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, psiquico, habilidad): 5 éxitos
   Arquitecto queda Moribundo
   Arquitecto cae (KO)
   → Impacto sobre Arquitecto: 380 neto (0 AG, 380 PS) [PS -246/380 · AG 0/170]
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 5 éxitos
   Tormenta esquiva parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre Tormenta: 99 neto (0 AG, 99 PS) [PS 182/380 · AG 30/180]

── Turno — Tormenta [PJ] · PS 182/380 · AG 120/180 · RC 1/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (4/13)
   Tormenta recupera 18 AG
   Tormenta +2 RC (6/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +72 AG (−3 RC)
   Tormenta gasta 1 RC en Imbuido Eléctrico (queda 2/13 RC)
   Imbuido Eléctrico activo: próximo ataque +40 y +Aturdimiento 1
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 3 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #1 (0 daño)
   Imbuido: +40 electrico al impactar
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 856/1370 · AG 454/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 9, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, perforante, habilidad): 5 éxitos
   Tormenta esquiva parcialmente (4 vs 5 → resta 4, entran 1)
   → Impacto sobre Tormenta: 101 neto (0 AG, 101 PS) [PS 81/380 · AG 100/180]
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, electrico): 1 éxito
   Defensa esquivar de Tormenta (1 vs 1): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 0/13 RC)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (30%, +0 dif.)
   → Acción Adicional (−20 AG):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, cortante): 2 éxitos
   Tormenta esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre Tormenta: 23 neto (0 AG, 23 PS) [PS 58/380 · AG 60/180]

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 886/1370 · AG 460/480 · RC 24/24
   JEFE AZ9 · O1 #1 +2 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 9, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, cortante, habilidad): 2 éxitos
   Defensa esquivar de Tormenta (3 vs 2): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #1 (40%, +1 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 3 éxitos
   Tormenta esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre Tormenta: 34 neto (0 AG, 34 PS) [PS 24/380 · AG 20/180]
   → Acción Adicional (−20 AG):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, fuego): 4 éxitos
   Tormenta esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   Tormenta queda Moribundo
   → Impacto sobre Tormenta: 103 neto (0 AG, 103 PS) [PS -79/380 · AG 0/180]

FIN CICLO 9
```

**Fin de la oleada 1:** ganador Enemigo · 9 ciclos · PJ vivos 0/3 · Enemigos vivos 2/2.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Segador | Caído | -10 / 350 | 0 / 160 | 8 / 15 | 412 | 963 | Renovación Anímica<br>Aqueronte<br>Sembrado <br>(13 activaciones) | 9 |
| Tormenta | Caído | -79 / 380 | 0 / 180 | 0 / 13 | 580 | 459 | Canalización Magnética<br>Descarga Eléctrica<br>Imbuido Eléctrico<br>Fulguración<br>Sobrecarga<br>Pararrayos <br>(18 activaciones) | 45 |
| Arquitecto | Caído | -246 / 380 | 0 / 170 | 7 / 10 | 128 | 626 | Placas Protectoras <br>(8 activaciones) | 20 |

**Bajas:** 3 PJ caído(s) de 3 · 0 enemigo(s) derrotado(s) de 2.

---

## Batalla 7 — 4v4 · Ánima 9 · Singular (1 oleada)

- **Formato:** 4 PJ vs 4 AZ
- **Ánima:** 9 · **AZ:** AZ9 · FLAT_E AZ20 (PS 440 / AG 240 / RS 305 / Daño 395)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261904
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** PJ
- **Ciclos:** 5 (O1 5)
- **Variantes enemigas:** basico, light, rango, heavy

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Chamán | Duelista | FUE 5 / TEC 7 / AGI 3 / CON 3 / VOL 4 / MEN 7 / CAR 7 | PS 410 / AG 160 / RS 212 / RC 12 / Carga 8 | A6 · E1 · guardia W1 [1/2/3] (perforante) | Familiar Espiritual<br>Aullido Profano<br>Caverna<br>Gran Espíritu |
| Futurista | Duelista | FUE 4 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 7 / CAR 3 | PS 440 / AG 140 / RS 394 / RC 9 / Carga 7 | A0 · E0 · doble W6 [3/3/3] (cortante) | Piezas de Armadura<br>Telemetría Avanzada<br>Infraestructura de Red<br>Armadura Técnica<br>Defensas Adaptativas<br>Matriz de Ejecución |
| Tejedor | Duelista | FUE 7 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 4 / CAR 3 | PS 320 / AG 180 / RS 146 / RC 13 / Carga 17 | A1 · E3 · curva W9 [5/1/6] (cortante) | Hilos<br>Proyectil Bramante<br>Arma Viscosa<br>Patada con Impulso<br>Retroceso de Seda<br>Jardín de Seda<br>Trampa de Tarántula |
| Velocista | Vanguardia | FUE 4 / TEC 7 / AGI 7 / CON 7 / VOL 4 / MEN 4 / CAR 3 | PS 350 / AG 200 / RS 134 / RC 9 / Carga 7 | A0 · E0 · precisa_cac W6 [5/2/2] (contundente) | Combinación Lumínica<br>Gancho<br>Flujo<br>Patada Quebradora<br>Esquive Perfecto<br>Finisher |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ9 · basico · O1 #1 | 9 | basico | 440 | 240 | 305 | 7 | 195 | 395 | 12 |
| AZ9 · light · O1 #2 | 9 | light | 352 | 264 | 305 | 7 | 146 | 494 | 12 |
| AZ9 · rango · O1 #3 | 9 | rango | 440 | 240 | 305 | 7 | 146 | 494 | 12 |
| AZ9 · heavy · O1 #4 | 9 | heavy | 572 | 192 | 305 | 7 | 195 | 395 | 12 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ9 · rango · O1 #3 (PS 440/440) → Velocista (PS 350/350) → AZ9 · basico · O1 #1 (PS 440/440) → AZ9 · heavy · O1 #4 (PS 572/572) → Tejedor (PS 320/320) → Chamán (PS 410/410) → AZ9 · light · O1 #2 (PS 352/352) → Futurista (PS 440/440)

── Turno — AZ9 · rango · O1 #3 [AZ] · PS 440/440 · AG 240/240 · RC 4/12
   AZ9 · rango · O1 #3 recupera 24 AG
   AZ9 · rango · O1 #3 +4 RC (4/12)
   AZ9 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ9 · rango · O1 #3 ataca a Tejedor (AP, cortante): 3 éxitos
   Tejedor bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto absorbido sobre Tejedor (0 daño)
   → Acción Secundaria (AS):
   AZ9 · rango · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O1 #3 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ9 · rango · O1 #3 ataca a Tejedor (AS, perforante): 4 éxitos
   Tejedor bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Escudo en reacción: +15 blindaje
   → Impacto sobre Tejedor: 41 neto (0 AG, 41 PS) [PS 279/320 · AG 140/180]

── Turno — Velocista [PJ] · PS 350/350 · AG 200/200 · RC 0/9
   Velocista recupera 20 AG
   Velocista +1 RC (6/9)
   Velocista gasta 6 RC en Finisher (queda 0/9 RC)
   Finisher de Velocista: perfil 30/45/60
   Velocista ataca a AZ9 · heavy · O1 #4 (AP, contundente, habilidad): 2 éxitos
   Defensa contraataque de AZ9 · heavy · O1 #4 (2 vs 2): ataque anulado
   Choque de FUE: Velocista es derribado
   Finisher fallado/defendido

── Turno — AZ9 · basico · O1 #1 [AZ] · PS 440/440 · AG 240/240 · RC 4/12
   AZ9 · basico · O1 #1 recupera 24 AG
   AZ9 · basico · O1 #1 +4 RC (4/12)
   AZ9 · basico · O1 #1 ataca a Futurista (AP, contundente): 3 éxitos
   Futurista bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre Futurista (0 daño)
   → Acción Secundaria (AS):
   AZ9 · basico · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #1 ataca a Futurista (AS, psiquico): 2 éxitos
   → Impacto sobre Futurista: 71 neto (71 AG, 0 PS) [PS 440/440 · AG 29/140]

── Turno — AZ9 · heavy · O1 #4 [AZ] · PS 572/572 · AG 171/192 · RC 4/12
   AZ9 · heavy · O1 #4 recupera 19 AG
   AZ9 · heavy · O1 #4 +4 RC (4/12)
   AZ9 · heavy · O1 #4 ataca a Velocista (AP, contundente): 1 éxito
   Defensa esquivar de Velocista (2 vs 1): ataque anulado
   Vibración: Velocista recupera 20 AG al esquivar
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #4 ataca a Velocista (AS, hielo): 3 éxitos
   Velocista esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Velocista: 54 neto (0 AG, 54 PS) [PS 296/350 · AG 180/200]

── Turno — Tejedor [PJ] · PS 279/320 · AG 158/180 · RC 3/13
   Tejedor recupera 18 AG
   Tejedor +2 RC (9/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 3/13 RC)
   Trampa de Tarántula: 4 afectado(s), 120 contundente y Parálisis 3 a cada uno

── Turno — Chamán [PJ] · PS 410/410 · AG 160/160 · RC 3/12
   Chamán recupera 16 AG
   Chamán +2 RC (8/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 7/12 RC)
   Familiar Espiritual: Chamán invoca su familiar (7 inmunidades, 410 PS)
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 6/12 RC)
   Tándem: el familiar golpea a AZ9 · heavy · O1 #4 (51 arcano)
   Chamán gasta 3 RC en Aullido Profano (queda 3/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · rango · O1 #3 (AS, arcano, habilidad): 1 éxito
   → Impacto sobre AZ9 · rango · O1 #3: 16 neto (0 AG, 16 PS) [PS 424/440 · AG 134/240]
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · heavy · O1 #4 (AS, arcano, habilidad): 1 éxito
   Defensa rebatir de AZ9 · heavy · O1 #4 (1 vs 1): ataque anulado

── Turno — AZ9 · light · O1 #2 [AZ] · PS 352/352 · AG 204/264 · RC 4/12
   AZ9 · light · O1 #2 recupera 26 AG
   AZ9 · light · O1 #2 +4 RC (4/12)
   AZ9 · light · O1 #2 ataca a Futurista (AP, cortante): 3 éxitos
   → Impacto sobre Futurista: 25 neto (0 AG, 25 PS) [PS 415/440 · AG 29/140]
   → Acción Secundaria (AS):
   AZ9 · light · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #2 ataca a Futurista (AS, cortante): 2 éxitos
   → Impacto sobre Futurista: 25 neto (0 AG, 25 PS) [PS 390/440 · AG 29/140]

── Turno — Futurista [PJ] · PS 390/440 · AG 23/140 · RC 2/9
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 1/3)
   Futurista recupera 14 AG
   Futurista +1 RC (6/9)
   Futurista gasta 3 RC en Infraestructura de Red (queda 3/9 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · heavy · O1 #4; detonará al inicio del siguiente turno
   Futurista gasta 1 RC en Telemetría Avanzada (queda 2/9 RC)
   Telemetría Avanzada: +2 potencia de EE para el siguiente ataque
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · heavy · O1 #4 (AS, cortante): 3 éxitos
   Defensa bloquear de AZ9 · heavy · O1 #4 (4 vs 3): ataque anulado
   Futurista compra AA AS (−20 AG, 23 AG)
   AZ9 · heavy · O1 #4 reacciona con AG insuficiente (5/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · heavy · O1 #4 (AS, cortante): 3 éxitos
   AZ9 · heavy · O1 #4 reacción con AG insuficiente: 4 → 3 éxitos (−1)
   Defensa bloquear de AZ9 · heavy · O1 #4 (3 vs 3): ataque anulado
   Choque de FUE: Futurista es derribado

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ9 · rango · O1 #3 (PS 424/440) → Velocista (PS 296/350) → AZ9 · basico · O1 #1 (PS 440/440) → AZ9 · heavy · O1 #4 (PS 521/572) → Tejedor (PS 279/320) → Chamán (PS 410/410) → AZ9 · light · O1 #2 (PS 352/352) → Futurista (PS 390/440)

── Turno — AZ9 · rango · O1 #3 [AZ] · PS 424/440 · AG 158/240 · RC 9/12
   AZ9 · rango · O1 #3 +1 RC por daño a PS (5/12)
   AZ9 · rango · O1 #3 recupera 24 AG
   AZ9 · rango · O1 #3 +4 RC (9/12)
   AZ9 · rango · O1 #3 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ9 · rango · O1 #3 ataca a Tejedor (AP, cortante): 4 éxitos
   Tejedor bloquea parcialmente (3 vs 4 → resta 3, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto absorbido sobre Tejedor (0 daño)
   → Acción Secundaria (AS):
   AZ9 · rango · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ9 · rango · O1 #3 ataca a Tejedor (AS, psiquico): 2 éxitos
   Defensa bloquear de Tejedor (3 vs 2): ataque anulado

── Turno — Velocista [PJ] · PS 296/350 · AG 200/200 · RC 3/9
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/9)
   Velocista se levanta
   Velocista recupera 20 AG
   Velocista +1 RC (3/9)
   Velocista ataca a AZ9 · heavy · O1 #4 (AP, contundente): 3 éxitos
   → Impacto sobre AZ9 · heavy · O1 #4: 86 neto (0 AG, 86 PS) [PS 435/572 · AG 0/192]
   AZ9 · heavy · O1 #4 recibe daño a PS estando expuesto: +19 AG

── Turno — AZ9 · basico · O1 #1 [AZ] · PS 440/440 · AG 178/240 · RC 8/12
   AZ9 · basico · O1 #1 recupera 24 AG
   AZ9 · basico · O1 #1 +4 RC (8/12)
   AZ9 · basico · O1 #1 ataca a Tejedor (AP, perforante): 1 éxito
   Defensa bloquear de Tejedor (3 vs 1): ataque anulado
   → Acción Secundaria (AS):
   AZ9 · basico · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #1 ataca a Tejedor (AS, perforante): 1 éxito
   Defensa bloquear de Tejedor (3 vs 1): ataque anulado

── Turno — AZ9 · heavy · O1 #4 [AZ] · PS 435/572 · AG 38/192 · RC 9/12
   AZ9 · heavy · O1 #4 +1 RC por daño a PS (5/12)
   AZ9 · heavy · O1 #4 recupera 19 AG
   AZ9 · heavy · O1 #4 +4 RC (9/12)
   AZ9 · heavy · O1 #4 ataca a Futurista (AP, contundente): 4 éxitos
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #4 ataca a Futurista (AS, cortante): 4 éxitos
   → Impacto sobre Futurista: 139 neto (0 AG, 139 PS) [PS 251/440 · AG 23/140]

── Turno — Tejedor [PJ] · PS 279/320 · AG 96/180 · RC 3/13
   Tejedor +4 RC por daño infligido (Duelista) (7/13)
   Tejedor recupera 18 AG
   Tejedor +2 RC (9/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 3/13 RC)
   AZ9 · rango · O1 #3 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · basico · O1 #1 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · light · O1 #2 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · heavy · O1 #4 queda Expuesto
   AZ9 · heavy · O1 #4 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Trampa de Tarántula: 4 afectado(s), 120 contundente y Parálisis 3 a cada uno

── Turno — Chamán [PJ] · PS 410/410 · AG 160/160 · RC 0/12
   Chamán +2 RC por daño infligido (Duelista) (5/12)
   Chamán recupera 16 AG
   Chamán +2 RC (7/12)
   Chamán gasta 3 RC en Caverna (queda 4/12 RC)
   Caverna: el Familiar cubre como cúpula protectora (6 inm.)
   Chamán gasta 3 RC en Aullido Profano (queda 1/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · basico · O1 #1 (AS, arcano, habilidad): 3 éxitos
   → Impacto sobre AZ9 · basico · O1 #1: 31 neto (0 AG, 31 PS) [PS 409/440 · AG 72/240]
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 0/12 RC)
   Tándem: el familiar golpea a AZ9 · rango · O1 #3 (91 arcano)

── Turno — AZ9 · light · O1 #2 [AZ] · PS 346/352 · AG 144/264 · RC 10/12
   AZ9 · light · O1 #2 +2 RC por daño a PS (6/12)
   AZ9 · light · O1 #2 se levanta
   AZ9 · light · O1 #2 recupera 26 AG
   AZ9 · light · O1 #2 +4 RC (10/12)
   AZ9 · light · O1 #2 ataca a Chamán (AP, contundente): 3 éxitos
   Chamán contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   Caverna de Chamán: el Familiar absorbe el golpe (4 inm. restantes)
   → Acción Secundaria (AS):
   AZ9 · light · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #2 ataca a Chamán (AS, perforante): 1 éxito
   Defensa contraataque de Chamán (3 vs 1): ataque anulado
   Contraataque exitoso de Chamán (3 vs 1): impacta a AZ9 · light · O1 #2 sin reacción
   Chamán ataca a AZ9 · light · O1 #2 (contraataque, perforante): 2 éxitos
   → Impacto sobre AZ9 · light · O1 #2: 6 neto (0 AG, 6 PS) [PS 346/352 · AG 144/264]
   AZ9 · light · O1 #2 se recupera de Parálisis

── Turno — Futurista [PJ] · PS 251/440 · AG 37/140 · RC 0/9
   Futurista ataca a AZ9 · basico · O1 #1 (AP, electrico, habilidad): 2 éxitos
   AZ9 · basico · O1 #1 queda Expuesto
   → Impacto sobre AZ9 · basico · O1 #1: 116 neto (52 AG, 64 PS) [PS 345/440 · AG 0/240]
   AZ9 · basico · O1 #1 recibe daño a PS estando expuesto: +24 AG
   AZ9 · basico · O1 #1 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · light · O1 #2 (AP, electrico, habilidad): 2 éxitos
   Defensa esquivar de AZ9 · light · O1 #2 (3 vs 2): ataque anulado
   Futurista ataca a AZ9 · rango · O1 #3 (AP, electrico, habilidad): 2 éxitos
   AZ9 · rango · O1 #3 queda Expuesto
   → Impacto sobre AZ9 · rango · O1 #3: 116 neto (12 AG, 104 PS) [PS 229/440 · AG 0/240]
   AZ9 · rango · O1 #3 recibe daño a PS estando expuesto: +24 AG
   AZ9 · rango · O1 #3 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · heavy · O1 #4 (AP, electrico, habilidad): 2 éxitos
   → Impacto sobre AZ9 · heavy · O1 #4: 136 neto (0 AG, 136 PS) [PS 251/572 · AG 0/192]
   AZ9 · heavy · O1 #4 recibe daño a PS estando expuesto: +19 AG
   AZ9 · heavy · O1 #4 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · basico · O1 #1, AZ9 · light · O1 #2, AZ9 · rango · O1 #3, AZ9 · heavy · O1 #4
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 3/3)
   Futurista se levanta
   Futurista recupera 14 AG
   Futurista +1 RC (3/9)
   Futurista gasta 3 RC en Armadura Técnica (queda 0/9 RC)
   Armadura Técnica: Futurista elimina todos sus EE salvo Fractura
   Futurista sufre Fractura (1 ciclo)
   Armadura Técnica de Futurista: perfil 60/90/20
   Futurista ataca a AZ9 · rango · O1 #3 (AP, perforante, habilidad): 2 éxitos
   → Impacto sobre AZ9 · rango · O1 #3: 150 neto (0 AG, 150 PS) [PS 49/440 · AG 4/240]
   AZ9 · heavy · O1 #4 reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca a AZ9 · heavy · O1 #4 (AP, perforante, habilidad): 2 éxitos
   AZ9 · heavy · O1 #4 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   Defensa rebatir de AZ9 · heavy · O1 #4 (2 vs 2): ataque anulado
   Futurista ataca a AZ9 · light · O1 #2 (AP, perforante, habilidad): 2 éxitos
   Defensa esquivar de AZ9 · light · O1 #2 (4 vs 2): ataque anulado
   Futurista: cambio de pieza gratuito (Adaptación Refinada → Armadura Técnica)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · light · O1 #2 (AS, cortante): 3 éxitos
   Defensa contraataque de AZ9 · light · O1 #2 (3 vs 3): ataque anulado
   Choque de FUE: AZ9 · light · O1 #2 es derribado

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: AZ9 · rango · O1 #3 (PS 49/440) → Velocista (PS 296/350) → AZ9 · basico · O1 #1 (PS 315/440) → AZ9 · heavy · O1 #4 (PS 221/572) → Tejedor (PS 279/320) → Chamán (PS 410/410) → AZ9 · light · O1 #2 (PS 346/352) → Futurista (PS 251/440)

── Turno — AZ9 · rango · O1 #3 [AZ] · PS 49/440 · AG 28/240 · RC 12/12
   AZ9 · rango · O1 #3 se levanta
   AZ9 · rango · O1 #3 recupera 24 AG
   AZ9 · rango · O1 #3 +3 RC (12/12)
   AZ9 · rango · O1 #3 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ9 · rango · O1 #3 ataca a Futurista (AP, perforante): 4 éxitos
   Caverna de Chamán: el Familiar absorbe el golpe (3 inm. restantes)
   → Acción Secundaria (AS):
   AZ9 · rango · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ9 · rango · O1 #3 ataca a Futurista (AS, perforante): 3 éxitos
   Caverna de Chamán: el Familiar absorbe el golpe (2 inm. restantes)
   AZ9 · rango · O1 #3 se recupera de Parálisis
   AZ9 · rango · O1 #3 se recupera de Fractura

── Turno — Velocista [PJ] · PS 296/350 · AG 200/200 · RC 3/9
   Velocista recupera 20 AG
   Velocista +1 RC (4/9)
   Velocista gasta 1 RC en Patada Quebradora (queda 3/9 RC)
   Patada Quebradora de Velocista: perfil 30/45/60, herida 1
   Velocista ataca a AZ9 · light · O1 #2 (AP, contundente, habilidad): 1 éxito
   Defensa contraataque de AZ9 · light · O1 #2 (1 vs 1): ataque anulado
   Choque de FUE: Velocista es derribado

── Turno — AZ9 · basico · O1 #1 [AZ] · PS 315/440 · AG 48/240 · RC 12/12
   AZ9 · basico · O1 #1 se levanta
   AZ9 · basico · O1 #1 recupera 24 AG
   AZ9 · basico · O1 #1 +4 RC (12/12)
   AZ9 · basico · O1 #1 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   AZ9 · basico · O1 #1 ataca a Chamán (AP, cortante, habilidad): 5 éxitos
   Chamán esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   Caverna de Chamán: el Familiar absorbe el golpe (1 inm. restantes)
   AZ9 · basico · O1 #1 ataca a Velocista (AP, cortante, habilidad): 5 éxitos
   Velocista gasta 2 RC en Esquive Perfecto (reacción) (queda 1/9 RC)
   Reacción Esquive Perfecto (2 RC): nueva defensa 6 vs 5
   Defensa esquivar de Velocista (6 vs 5): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/9 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 20 AG al esquivar
   → Acción Secundaria (AS):
   AZ9 · basico · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #1 ataca a Chamán (AS, psiquico): 4 éxitos
   Chamán contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   Caverna de Chamán: el Familiar absorbe el golpe (0 inm. restantes)
   AZ9 · basico · O1 #1 se recupera de Parálisis
   AZ9 · basico · O1 #1 se recupera de Fractura

── Turno — AZ9 · heavy · O1 #4 [AZ] · PS 221/572 · AG 19/192 · RC 12/12
   AZ9 · heavy · O1 #4 +1 RC por daño a PS (10/12)
   AZ9 · heavy · O1 #4 se levanta
   AZ9 · heavy · O1 #4 recupera 19 AG
   AZ9 · heavy · O1 #4 +2 RC (12/12)
   AZ9 · heavy · O1 #4 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   AZ9 · heavy · O1 #4 ataca a Velocista (AP, psiquico, habilidad): 4 éxitos
   Defensa esquivar de Velocista (5 vs 4): ataque anulado
   Vibración: Velocista recupera 20 AG al esquivar
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #4 ataca a Velocista (AS, electrico): 4 éxitos
   Defensa esquivar de Velocista (4 vs 4): ataque anulado
   AZ9 · heavy · O1 #4 se recupera de Parálisis
   AZ9 · heavy · O1 #4 se recupera de Fractura

── Turno — Tejedor [PJ] · PS 279/320 · AG 114/180 · RC 3/13
   Tejedor +4 RC por daño infligido (Duelista) (7/13)
   Tejedor recupera 18 AG
   Tejedor +2 RC (9/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 3/13 RC)
   AZ9 · rango · O1 #3 queda Expuesto
   AZ9 · rango · O1 #3 queda Moribundo
   AZ9 · basico · O1 #1 queda Expuesto
   AZ9 · light · O1 #2 queda Expuesto
   AZ9 · heavy · O1 #4 queda Expuesto
   Trampa de Tarántula: 4 afectado(s), 120 contundente y Parálisis 3 a cada uno

── Turno — Chamán [PJ] · PS 410/410 · AG 36/160 · RC 3/12
   Chamán +3 RC por daño infligido (Duelista) (3/12)
   Chamán recupera 16 AG
   Chamán +2 RC (5/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 4/12 RC)
   Familiar Espiritual: Chamán invoca su familiar (7 inmunidades, 410 PS)
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 3/12 RC)
   Tándem: el familiar golpea a AZ9 · light · O1 #2 (91 arcano)

── Turno — AZ9 · light · O1 #2 [AZ] · PS 193/352 · AG 52/264 · RC 12/12
   AZ9 · light · O1 #2 se levanta
   AZ9 · light · O1 #2 recupera 26 AG
   AZ9 · light · O1 #2 +2 RC (12/12)
   AZ9 · light · O1 #2 desata habilidad de daño máximo (turno 3, perfil 110/165/220)
   AZ9 · light · O1 #2 ataca a Tejedor (AP, cortante, habilidad): 4 éxitos
   Tejedor bloquea parcialmente (3 vs 4 → resta 3, entran 1)
   Escudo en reacción: +15 blindaje
   → Impacto sobre Tejedor: 70 neto (0 AG, 70 PS) [PS 209/320 · AG 94/180]
   → Acción Secundaria (AS):
   AZ9 · light · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #2 ataca a Tejedor (AS, cortante): 1 éxito
   Defensa bloquear de Tejedor (2 vs 1): ataque anulado

── Turno — Futurista [PJ] · PS 251/440 · AG 51/140 · RC 2/9
   Futurista +1 RC por daño infligido (Duelista) (1/9)
   Futurista recupera 14 AG
   Futurista +1 RC (2/9)
   Futurista ataca a AZ9 · basico · O1 #1 (AP, cortante): 5 éxitos
   → Impacto sobre AZ9 · basico · O1 #1: 102 neto (0 AG, 102 PS) [PS 175/440 · AG 0/240]
   AZ9 · basico · O1 #1 recibe daño a PS estando expuesto: +24 AG
   Futurista se recupera de Fractura

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Velocista (PS 296/350) → AZ9 · basico · O1 #1 (PS 175/440) → AZ9 · heavy · O1 #4 (PS 154/572) → Tejedor (PS 209/320) → Chamán (PS 410/410) → AZ9 · light · O1 #2 (PS 193/352) → Futurista (PS 251/440)

── Turno — Velocista [PJ] · PS 296/350 · AG 200/200 · RC 3/9
   Velocista +3 RC por ataques recibidos (Vanguardia) (3/9)
   Velocista se levanta
   Velocista recupera 20 AG
   Velocista +1 RC (4/9)
   Velocista gasta 1 RC en Patada Quebradora (queda 3/9 RC)
   Patada Quebradora de Velocista: perfil 30/45/60, herida 1
   Velocista ataca a AZ9 · light · O1 #2 (AP, contundente, habilidad): 3 éxitos
   Defensa esquivar de AZ9 · light · O1 #2 (3 vs 3): ataque anulado

── Turno — AZ9 · basico · O1 #1 [AZ] · PS 175/440 · AG 48/240 · RC 12/12
   AZ9 · basico · O1 #1 recupera 24 AG
   AZ9 · basico · O1 #1 ataca a Futurista (AP, perforante): 4 éxitos
   Futurista contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   Futurista reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   AZ9 · basico · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #1 ataca a Futurista (AS, perforante): 0 éxitos
   Futurista reacción con AG insuficiente: 0 → 0 éxitos (−1)
   Defensa esquivar de Futurista (0 vs 0): ataque anulado

── Turno — AZ9 · heavy · O1 #4 [AZ] · PS 154/572 · AG 19/192 · RC 12/12
   AZ9 · heavy · O1 #4 recupera 19 AG
   AZ9 · heavy · O1 #4 desata habilidad de daño máximo (al borde de caer, perfil 88/132/176)
   AZ9 · heavy · O1 #4 ataca a Futurista (AP, perforante, habilidad): 5 éxitos
   Futurista queda Moribundo
   → Impacto sobre Futurista: 340 neto (0 AG, 340 PS) [PS -89/440 · AG 0/140]
   AZ9 · heavy · O1 #4 ataca a Chamán (AP, hielo, habilidad): 5 éxitos
   Chamán esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre Chamán: 378 neto (0 AG, 378 PS) [PS 32/410 · AG 16/160]
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 2/13 RC)
   AZ9 · heavy · O1 #4 ataca a Tejedor (AP, contundente, habilidad): 5 éxitos
   Tejedor esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   Tejedor queda Expuesto
   → Impacto sobre Tejedor: 197 neto (54 AG, 143 PS) [PS 66/320 · AG 0/180]
   Tejedor recibe daño a PS estando expuesto: +18 AG
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #4 ataca a Velocista (AS, quimico): 3 éxitos
   Velocista gasta 1 RC en Esquive Perfecto (reacción) (queda 2/9 RC)
   Reacción Esquive Perfecto (1 RC): nueva defensa 5 vs 3
   Defensa esquivar de Velocista (5 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 1/9 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 20 AG al esquivar

── Turno — Tejedor [PJ] · PS 66/320 · AG 36/180 · RC 2/13
   Tejedor +4 RC por daño infligido (Duelista) (6/13)
   Tejedor recupera 18 AG
   Tejedor +2 RC (8/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 2/13 RC)
   AZ9 · basico · O1 #1 queda Expuesto
   AZ9 · basico · O1 #1 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · light · O1 #2 queda Expuesto
   AZ9 · light · O1 #2 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · heavy · O1 #4 queda Expuesto
   AZ9 · heavy · O1 #4 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Trampa de Tarántula: 3 afectado(s), 90 contundente y Parálisis 3 a cada uno

── Turno — Chamán [PJ] · PS 72/410 · AG 12/160 · RC 1/12
   Chamán +1 RC por daño infligido (Duelista) (4/12)
   Chamán recupera 16 AG
   Chamán +2 RC (6/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 5/12 RC)
   Familiar Espiritual de Chamán: perfil 40/45/40
   Chamán ataca a AZ9 · light · O1 #2 (AP, arcano, habilidad): 4 éxitos
   → Impacto sobre AZ9 · light · O1 #2: 91 neto (0 AG, 91 PS) [PS 78/352 · AG 0/264]
   AZ9 · light · O1 #2 recibe daño a PS estando expuesto: +26 AG
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 4/12 RC)
   Tándem: el familiar golpea a AZ9 · basico · O1 #1 (91 arcano)
   Chamán cura 40 PS (Transfusión Anímica (aliado)) (72/410)
   Chamán gasta 3 RC en Aullido Profano (queda 1/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · basico · O1 #1 (AS, arcano, habilidad): 3 éxitos
   → Impacto sobre AZ9 · basico · O1 #1: 31 neto (0 AG, 31 PS) [PS 45/440 · AG 4/240]
   AZ9 · basico · O1 #1 sufre Fractura (1 ciclo)
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · heavy · O1 #4 (AS, arcano, habilidad): 3 éxitos
   → Impacto sobre AZ9 · heavy · O1 #4: 51 neto (0 AG, 51 PS) [PS 66/572 · AG 0/192]
   AZ9 · heavy · O1 #4 recibe daño a PS estando expuesto: +19 AG
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · light · O1 #2 (AS, arcano, habilidad): 3 éxitos
   → Impacto sobre AZ9 · light · O1 #2: 31 neto (0 AG, 31 PS) [PS 47/352 · AG 6/264]
   Chamán compra AA AS (−20 AG, 12 AG)
   AZ9 · light · O1 #2 reacciona con AG insuficiente (6/20 AG → −1 éxito, queda Expuesto)
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · light · O1 #2 (AS, perforante): 3 éxitos
   AZ9 · light · O1 #2 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   AZ9 · light · O1 #2 queda Moribundo
   → Impacto sobre AZ9 · light · O1 #2: 66 neto (0 AG, 66 PS) [PS -19/352 · AG 0/264]

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: Velocista (PS 296/350) → AZ9 · basico · O1 #1 (PS 45/440) → AZ9 · heavy · O1 #4 (PS 66/572) → Tejedor (PS 66/320) → Chamán (PS 72/410)

── Turno — Velocista [PJ] · PS 296/350 · AG 200/200 · RC 3/9
   Velocista +1 RC por ataques recibidos (Vanguardia) (2/9)
   Velocista recupera 20 AG
   Velocista +1 RC (3/9)
   AZ9 · basico · O1 #1 reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   Velocista ataca a AZ9 · basico · O1 #1 (AP, contundente): 3 éxitos
   AZ9 · basico · O1 #1 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   AZ9 · basico · O1 #1 queda Moribundo
   → Impacto sobre AZ9 · basico · O1 #1: 120 neto (0 AG, 120 PS) [PS -75/440 · AG 0/240]

── Turno — AZ9 · heavy · O1 #4 [AZ] · PS 66/572 · AG 38/192 · RC 12/12
   AZ9 · heavy · O1 #4 +3 RC por daño a PS (12/12)
   AZ9 · heavy · O1 #4 se levanta
   AZ9 · heavy · O1 #4 recupera 19 AG
   AZ9 · heavy · O1 #4 ataca a Velocista (AP, cortante): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 2/9 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 20 AG al esquivar
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #4 ataca a Velocista (AS, cortante): 3 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 1/9 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 20 AG al esquivar
   AZ9 · heavy · O1 #4 se recupera de Parálisis

── Turno — Tejedor [PJ] · PS 66/320 · AG 54/180 · RC 1/13
   Tejedor +3 RC por daño infligido (Duelista) (5/13)
   Tejedor recupera 18 AG
   Tejedor +2 RC (7/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 1/13 RC)
   Trampa de Tarántula: 1 afectado(s), 30 contundente y Parálisis 3 a cada uno

── Turno — Chamán [PJ] · PS 112/410 · AG 28/160 · RC 5/12
   Chamán +4 RC por daño infligido (Duelista) (5/12)
   Chamán recupera 16 AG
   Chamán +2 RC (7/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 6/12 RC)
   Familiar Espiritual de Chamán: perfil 40/45/40
   Chamán ataca a AZ9 · heavy · O1 #4 (AP, arcano, habilidad): 4 éxitos
   AZ9 · heavy · O1 #4 bloquea parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto sobre AZ9 · heavy · O1 #4: 6 neto (0 AG, 6 PS) [PS 60/572 · AG 18/192]
   Chamán gasta 1 RC en Tándem familiar (Sinergia) (queda 5/12 RC)
   Tándem: el familiar golpea a AZ9 · heavy · O1 #4 (91 arcano)
   Chamán cura 40 PS (Transfusión Anímica (aliado)) (112/410)
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · heavy · O1 #4 (AS, perforante): 5 éxitos
   → Impacto sobre AZ9 · heavy · O1 #4: 66 neto (0 AG, 66 PS) [PS -97/572 · AG 0/192]

FIN CICLO 5
```

**Fin de la oleada 1:** ganador PJ · 5 ciclos · PJ vivos 3/4 · Enemigos vivos 0/4.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chamán | En pie | 112 / 410 | 28 / 160 | 5 / 12 | 810 | 378 | Familiar Espiritual<br>Aullido Profano<br>Caverna <br>(8 activaciones) | 5 |
| Futurista | Caído | -89 / 440 | 0 / 140 | 2 / 9 | 800 | 600 | Infraestructura de Red<br>Defensas Adaptativas<br>Telemetría Avanzada<br>Armadura Técnica <br>(3 activaciones) | 4 |
| Tejedor | En pie | 66 / 320 | 54 / 180 | 1 / 13 | 1200 | 308 | Trampa de Tarántula <br>(5 activaciones) | 9 |
| Velocista | En pie | 296 / 350 | 200 / 200 | 1 / 9 | 206 | 54 | Patada Quebradora<br>Esquive Perfecto<br>Finisher <br>(9 activaciones) | 14 |

**Bajas:** 1 PJ caído(s) de 4 · 4 enemigo(s) derrotado(s) de 4.

---

## Batalla 8 — 4v6 (Horda) · Ánima 9 · 2 Oleadas sin descanso

- **Formato:** 4 PJ vs 6 Horda
- **Ánima:** 9 · **AZ:** AZ9 · FLAT_E AZ20 (PS 440 / AG 240 / RS 305 / Daño 395)
- **Estructura:** 2 Oleadas sin descanso
- **Oleadas disputadas:** 2 / 2
- **Seed:** 20262012 (oleada 1) · 20269789 (oleada 2)
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 5 (O1 2 + O2 3)
- **Variantes enemigas:** rango, basico, light, area, heavy

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Tejedor | Duelista | FUE 7 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 4 / CAR 3 | PS 320 / AG 180 / RS 146 / RC 13 / Carga 17 | A1 · E3 · curva W9 [5/1/6] (cortante) | Hilos<br>Proyectil Bramante<br>Arma Viscosa<br>Patada con Impulso<br>Retroceso de Seda<br>Jardín de Seda<br>Trampa de Tarántula |
| Múltiple | Vanguardia | FUE 7 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 4 / CAR 3 | PS 290 / AG 190 / RS 186 / RC 10 / Carga 10 | A0 · E0 · curva W6 [2/6/1] (perforante) | Multiplicación |
| Cronomante | Vanguardia | FUE 5 / TEC 7 / AGI 7 / CON 4 / VOL 7 / MEN 3 / CAR 3 | PS 320 / AG 160 / RS 240 / RC 14 / Carga 8 | A6 · E1 · dispersion W1 [3/1/2] (cortante) | Bucle de Época<br>Oxidación<br>En Punto<br>Crescendo<br>Prórroga<br>Reverberación<br>Anacronismo<br>Solsticio |
| Futurista | Duelista | FUE 4 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 7 / CAR 3 | PS 440 / AG 140 / RS 394 / RC 9 / Carga 7 | A0 · E0 · doble W6 [3/3/3] (cortante) | Piezas de Armadura<br>Telemetría Avanzada<br>Infraestructura de Red<br>Armadura Técnica<br>Defensas Adaptativas<br>Matriz de Ejecución |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ9 · rango · O1 #1 | 9 | rango | 440 | 240 | 305 | 7 | 195 | 395 | 12 |
| AZ9 · rango · O1 #2 | 9 | rango | 440 | 240 | 305 | 7 | 244 | 244 | 12 |
| AZ9 · basico · O1 #3 | 9 | basico | 440 | 240 | 305 | 7 | 146 | 494 | 12 |
| AZ9 · light · O1 #4 | 9 | light | 352 | 264 | 305 | 7 | 195 | 395 | 12 |
| AZ9 · area · O1 #5 | 9 | area | 440 | 240 | 305 | 7 | 146 | 494 | 12 |
| AZ9 · area · O1 #6 | 9 | area | 440 | 240 | 305 | 7 | 244 | 244 | 12 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Cronomante (PS 320/320) → Múltiple (PS 290/290) → Futurista (PS 440/440) → Tejedor (PS 320/320) → AZ9 · rango · O1 #1 (PS 440/440) → AZ9 · rango · O1 #2 (PS 440/440) → AZ9 · basico · O1 #3 (PS 440/440) → AZ9 · area · O1 #6 (PS 440/440) → AZ9 · light · O1 #4 (PS 352/352) → AZ9 · area · O1 #5 (PS 440/440)

── Turno — Cronomante [PJ] · PS 320/320 · AG 160/160 · RC 9/14
   Cronomante recupera 16 AG
   Cronomante +2 RC (9/14)
   Cronomante intenta flanquear a AZ9 · light · O1 #4 (AP 77%): falla
   Cronomante ataca con AS: −2 dados (7→5)
   Cronomante dispara a distancia: 3 → 2 éxito(s) (−1)
   Cronomante ataca a AZ9 · light · O1 #4 (AS, cortante): 2 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ9 · light · O1 #4 (0 daño)

── Turno — Múltiple [PJ] · PS 252/290 · AG 130/190 · RC 5/10
   Múltiple recupera 19 AG
   Múltiple +1 RC (6/10)
   Múltiple ataca a AZ9 · rango · O1 #1 (AP, perforante): 3 éxitos
   AZ9 · rango · O1 #1 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #2 recibe 42 de daño
   → Impacto sobre AZ9 · rango · O1 #1: 76 neto (0 AG, 76 PS) [PS 364/440 · AG 200/240]
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 8/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Múltiple conservando 3 éxitos
   Múltiple ataca a AZ9 · rango · O1 #1 (AP, perforante): 3 éxitos
   AZ9 · rango · O1 #1 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre AZ9 · rango · O1 #1 (0 daño)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #3 (AS, perforante): 4 éxitos
   AZ9 · basico · O1 #3 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #1 recibe 42 de daño
   → Impacto sobre AZ9 · basico · O1 #3: 76 neto (0 AG, 76 PS) [PS 364/440 · AG 200/240]
   Múltiple compra AA AP (−60 AG, 130 AG)
   Múltiple gasta 1 RC en Multiplicación (queda 5/10 RC)
   Multiplicación: Múltiple pasa a 9/9 presencias
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #5 (AS, perforante): 4 éxitos
   AZ9 · area · O1 #5 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #1 recibe 42 de daño
   → Impacto sobre AZ9 · area · O1 #5: 76 neto (0 AG, 76 PS) [PS 364/440 · AG 200/240]
   Movimiento de Colmena: presencia 2/9 de Múltiple ataca a AZ9 · area · O1 #5 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #6 (AS, perforante): 5 éxitos
   AZ9 · area · O1 #6 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #1 recibe 42 de daño
   → Impacto sobre AZ9 · area · O1 #6: 76 neto (0 AG, 76 PS) [PS 364/440 · AG 200/240]
   Movimiento de Colmena: presencia 3/9 de Múltiple ataca a AZ9 · area · O1 #6 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O1 #2 (AS, perforante): 2 éxitos
   Defensa contraataque de AZ9 · rango · O1 #2 (3 vs 2): ataque anulado
   Contraataque exitoso de AZ9 · rango · O1 #2 (3 vs 2): impacta a Múltiple sin reacción
   AZ9 · rango · O1 #2 ataca a Múltiple (contraataque, hielo): 1 éxito
   Forma Trinaria: una presencia de Múltiple cae (8 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 38
   → Impacto sobre Múltiple: 38 neto (0 AG, 38 PS) [PS 252/290 · AG 130/190]
   Movimiento de Colmena: presencia 4/9 de Múltiple ataca a AZ9 · rango · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O1 #2 (AS, perforante): 5 éxitos
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #1 recibe 62 de daño
   → Impacto sobre AZ9 · rango · O1 #2: 96 neto (0 AG, 96 PS) [PS 302/440 · AG 160/240]
   Movimiento de Colmena: presencia 5/9 de Múltiple ataca a AZ9 · rango · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #3 (AS, perforante): 5 éxitos
   AZ9 · basico · O1 #3 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · basico · O1 #3: 76 neto (0 AG, 76 PS) [PS 288/440 · AG 160/240]
   Movimiento de Colmena: presencia 6/9 de Múltiple ataca a AZ9 · basico · O1 #3 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #5 (AS, perforante): 5 éxitos
   AZ9 · area · O1 #5 contraataca parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre AZ9 · area · O1 #5: 96 neto (0 AG, 96 PS) [PS 268/440 · AG 160/240]
   Movimiento de Colmena: presencia 7/9 de Múltiple ataca a AZ9 · area · O1 #5 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #6 (AS, perforante): 5 éxitos
   AZ9 · area · O1 #6 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · area · O1 #6: 76 neto (0 AG, 76 PS) [PS 288/440 · AG 160/240]
   Movimiento de Colmena: presencia 8/9 de Múltiple ataca a AZ9 · area · O1 #6 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, perforante): 5 éxitos
   AZ9 · light · O1 #4 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · light · O1 #4: 76 neto (0 AG, 76 PS) [PS 276/352 · AG 204/264]
   Movimiento de Colmena: presencia 9/9 de Múltiple ataca a AZ9 · light · O1 #4 (AS)

── Turno — Futurista [PJ] · PS 440/440 · AG 80/140 · RC 0/9
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 1/3)
   Futurista recupera 14 AG
   Futurista +1 RC (6/9)
   Futurista gasta 3 RC en Armadura Técnica (queda 3/9 RC)
   Armadura Técnica: Futurista elimina todos sus EE salvo Fractura
   Futurista sufre Fractura (1 ciclo)
   Armadura Técnica de Futurista: perfil 60/90/20
   Futurista ataca a AZ9 · rango · O1 #1 (AP, perforante, habilidad): 4 éxitos
   → Impacto sobre AZ9 · rango · O1 #1: 136 neto (0 AG, 136 PS) [PS 40/440 · AG 140/240]
   Futurista ataca a AZ9 · area · O1 #5 (AP, perforante, habilidad): 4 éxitos
   AZ9 · area · O1 #5 esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto sobre AZ9 · area · O1 #5: 26 neto (0 AG, 26 PS) [PS 242/440 · AG 140/240]
   Futurista ataca a AZ9 · area · O1 #6 (AP, perforante, habilidad): 4 éxitos
   AZ9 · area · O1 #6 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ9 · area · O1 #6: 116 neto (0 AG, 116 PS) [PS 172/440 · AG 140/240]
   Futurista ataca a AZ9 · rango · O1 #2 (AP, perforante, habilidad): 4 éxitos
   AZ9 · rango · O1 #2 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ9 · rango · O1 #2: 116 neto (0 AG, 116 PS) [PS 186/440 · AG 140/240]
   Futurista compra AA AP (−60 AG, 80 AG)
   Futurista gasta 3 RC en Infraestructura de Red (queda 0/9 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · basico · O1 #3; detonará al inicio del siguiente turno
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · basico · O1 #3 (AS, cortante): 4 éxitos
   AZ9 · basico · O1 #3 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre AZ9 · basico · O1 #3 (0 daño)

── Turno — Tejedor [PJ] · PS 320/320 · AG 180/180 · RC 3/13
   Tejedor recupera 18 AG
   Tejedor +2 RC (9/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 3/13 RC)
   AZ9 · rango · O1 #1 queda Expuesto
   AZ9 · rango · O1 #2 queda Expuesto
   AZ9 · basico · O1 #3 queda Expuesto
   AZ9 · area · O1 #5 queda Expuesto
   AZ9 · area · O1 #6 queda Expuesto
   Trampa de Tarántula: 6 afectado(s), 180 contundente y Parálisis 3 a cada uno

── Turno — AZ9 · rango · O1 #1 [AZ] · PS 34/440 · AG 0/240 · RC 4/12
   AZ9 · rango · O1 #1 recupera 24 AG
   AZ9 · rango · O1 #1 +4 RC (4/12)
   AZ9 · rango · O1 #1 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ9 · rango · O1 #1 ataca a Múltiple (AP, contundente): 1 éxito
   Forma Trinaria: el golpe alcanza el cuerpo original de Múltiple (12 de dano)
   → Impacto sobre Múltiple: 12 neto (12 AG, 0 PS) [PS 252/290 · AG 98/190]
   → Acción Secundaria (AS):
   AZ9 · rango · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O1 #1 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ9 · rango · O1 #1 ataca a Múltiple (AS, cortante): 0 éxitos
   Defensa rebatir de Múltiple (2 vs 0): ataque anulado
   Rebate (+2 dif., 2 vs 0): AZ9 · rango · O1 #1 pierde 40 AG

── Turno — AZ9 · rango · O1 #2 [AZ] · PS 180/440 · AG 4/240 · RC 5/12
   AZ9 · rango · O1 #2 +1 RC por daño a PS (1/12)
   AZ9 · rango · O1 #2 recupera 24 AG
   AZ9 · rango · O1 #2 +4 RC (5/12)
   AZ9 · rango · O1 #2 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ9 · rango · O1 #2 ataca a Múltiple (AP, perforante): 4 éxitos
   Forma Trinaria: una presencia de Múltiple cae (7 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 212 neto (0 AG, 60 PS) [PS 192/290 · AG 58/190]
   → Acción Secundaria (AS):
   AZ9 · rango · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O1 #2 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ9 · rango · O1 #2 ataca a Múltiple (AS, hielo): 1 éxito
   Defensa rebatir de Múltiple (2 vs 1): ataque anulado
   Rebate (+1 dif., 2 vs 1): AZ9 · rango · O1 #2 pierde 20 AG

── Turno — AZ9 · basico · O1 #3 [AZ] · PS 262/440 · AG 24/240 · RC 4/12
   AZ9 · basico · O1 #3 recupera 24 AG
   AZ9 · basico · O1 #3 +4 RC (4/12)
   AZ9 · basico · O1 #3 ataca a Tejedor (AP, contundente): 4 éxitos
   Defensa bloquear de Tejedor (4 vs 4): ataque anulado
   → Acción Secundaria (AS):
   AZ9 · basico · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #3 ataca a Tejedor (AS, perforante): 3 éxitos
   Defensa bloquear de Tejedor (3 vs 3): ataque anulado
   Choque de FUE: AZ9 · basico · O1 #3 es derribado

── Turno — AZ9 · area · O1 #6 [AZ] · PS 166/440 · AG 24/240 · RC 4/12
   AZ9 · area · O1 #6 recupera 24 AG
   AZ9 · area · O1 #6 +4 RC (4/12)
   AZ9 · area · O1 #6 ataca a Futurista (AP, quimico): 2 éxitos
   Futurista esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   Futurista: una inmunidad consume el impacto (0 restantes)
   AZ9 · area · O1 #6 ataca a Cronomante (AP, contundente): 2 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 7/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · area · O1 #6: repite defensa (2 → 2 éxitos vs 2)
   Cronomante esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre Cronomante: 15 neto (15 AG, 0 PS) [PS 320/320 · AG 125/160]
   → Acción Secundaria (AS):
   AZ9 · area · O1 #6 ataca con AS: −2 dados (7→5)
   AZ9 · area · O1 #6 ataca a Futurista (AS, cortante): 3 éxitos
   Defensa contraataque de Futurista (4 vs 3): ataque anulado
   Contraataque exitoso de Futurista (4 vs 3): impacta a AZ9 · area · O1 #6 sin reacción
   Futurista ataca a AZ9 · area · O1 #6 (contraataque, cortante): 1 éxito
   → Impacto absorbido sobre AZ9 · area · O1 #6 (0 daño)

── Turno — AZ9 · light · O1 #4 [AZ] · PS 276/352 · AG 4/264 · RC 4/12
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 +4 RC (4/12)
   AZ9 · light · O1 #4 ataca a Múltiple (AP, electrico): 3 éxitos
   Defensa desviar de Múltiple (4 vs 3): ataque anulado
   Desvío (+1 dif., 4 vs 3): AZ9 · light · O1 #4 pierde 20 AG
   → Acción Secundaria (AS):
   Múltiple reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Múltiple (AS, cortante): 1 éxito
   Múltiple reacción con AG insuficiente: 5 → 4 éxitos (−1)
   Defensa desviar de Múltiple (4 vs 1): ataque anulado
   Desvío (+3 dif., 4 vs 1): AZ9 · light · O1 #4 pierde 60 AG

── Turno — AZ9 · area · O1 #5 [AZ] · PS 236/440 · AG 24/240 · RC 4/12
   AZ9 · area · O1 #5 recupera 24 AG
   AZ9 · area · O1 #5 +4 RC (4/12)
   AZ9 · area · O1 #5 ataca a Futurista (AP, hielo): 2 éxitos
   → Impacto sobre Futurista: 81 neto (0 AG, 81 PS) [PS 359/440 · AG 20/140]
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 2/13 RC)
   AZ9 · area · O1 #5 ataca a Tejedor (AP, contundente): 2 éxitos
   Defensa esquivar de Tejedor (5 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ9 · area · O1 #5 ataca con AS: −2 dados (7→5)
   AZ9 · area · O1 #5 ataca a Futurista (AS, contundente): 1 éxito
   → Impacto sobre Futurista: 32 neto (0 AG, 32 PS) [PS 327/440 · AG 20/140]

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Cronomante (PS 320/320) → Múltiple (PS 192/290) → Futurista (PS 327/440) → Tejedor (PS 320/320) → AZ9 · rango · O1 #1 (PS 34/440) → AZ9 · rango · O1 #2 (PS 180/440) → AZ9 · basico · O1 #3 (PS 262/440) → AZ9 · area · O1 #6 (PS 166/440) → AZ9 · light · O1 #4 (PS 276/352) → AZ9 · area · O1 #5 (PS 236/440)

── Turno — Cronomante [PJ] · PS 320/320 · AG 141/160 · RC 8/14
   Cronomante +1 RC por ataques recibidos (Vanguardia) (8/14)
   Cronomante recupera 16 AG
   Cronomante +2 RC (10/14)
   Cronomante gasta 1 RC en En Punto (queda 9/14 RC)
   En Punto: +2 contador de iniciativa a Múltiple (2)
   Múltiple cura 70 PS (En Punto (AP)) (262/290)
   AZ9 · rango · O1 #1 sin AG para reaccionar
   Cronomante dispara a distancia: 4 → 3 éxito(s) (−1)
   Cronomante ataca a AZ9 · rango · O1 #1 (AP, cortante): 3 éxitos
   Propagación de Arma libre dispersion (peso 1): AZ9 · basico · O1 #3 recibe 0 de daño
   → Impacto sobre AZ9 · rango · O1 #1: 12 neto (0 AG, 12 PS) [PS 22/440 · AG 0/240]
   AZ9 · rango · O1 #1 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 8/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Cronomante conservando 4 éxitos
   AZ9 · rango · O1 #1 sin AG para reaccionar
   Cronomante dispara a distancia: 4 → 3 éxito(s) (−1)
   Cronomante ataca a AZ9 · rango · O1 #1 (AP, cortante): 3 éxitos
   → Impacto sobre AZ9 · rango · O1 #1: 12 neto (0 AG, 12 PS) [PS 10/440 · AG 0/240]

── Turno — Múltiple [PJ] · PS 262/290 · AG 19/190 · RC 9/10
   Múltiple +3 RC por ataques recibidos (Vanguardia) (8/10)
   Múltiple recupera 19 AG
   Múltiple +1 RC (9/10)
   AZ9 · light · O1 #4 reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca a AZ9 · light · O1 #4 (AP, perforante): 5 éxitos
   AZ9 · light · O1 #4 reacción con AG insuficiente: 2 → 1 éxito (−1)
   AZ9 · light · O1 #4 esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre AZ9 · light · O1 #4: 96 neto (0 AG, 96 PS) [PS 180/352 · AG 0/264]
   AZ9 · light · O1 #4 recibe daño a PS estando expuesto: +26 AG
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #3 (AS, perforante): 5 éxitos
   AZ9 · rango · O1 #1 queda Moribundo
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #1 recibe 62 de daño
   → Impacto sobre AZ9 · basico · O1 #3: 96 neto (0 AG, 96 PS) [PS 166/440 · AG 4/240]
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #5 (AS, perforante): 5 éxitos
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #2 recibe 62 de daño
   → Impacto sobre AZ9 · area · O1 #5: 96 neto (0 AG, 96 PS) [PS 140/440 · AG 4/240]
   Movimiento de Colmena: presencia 2/7 de Múltiple ataca a AZ9 · area · O1 #5 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, perforante): 5 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre AZ9 · light · O1 #4: 96 neto (0 AG, 96 PS) [PS 84/352 · AG 6/264]
   Movimiento de Colmena: presencia 3/7 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   AZ9 · basico · O1 #3 reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #3 (AS, perforante): 5 éxitos
   AZ9 · basico · O1 #3 reacción con AG insuficiente: 2 → 1 éxito (−1)
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #2 recibe 62 de daño
   → Impacto sobre AZ9 · basico · O1 #3: 96 neto (0 AG, 96 PS) [PS 70/440 · AG 0/240]
   AZ9 · basico · O1 #3 recibe daño a PS estando expuesto: +24 AG
   Movimiento de Colmena: presencia 4/7 de Múltiple ataca a AZ9 · basico · O1 #3 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #6 (AS, perforante): 4 éxitos
   AZ9 · rango · O1 #2 queda Moribundo
   Propagación de Arma libre curva (peso 6): AZ9 · rango · O1 #2 recibe 62 de daño
   → Impacto sobre AZ9 · area · O1 #6: 96 neto (0 AG, 96 PS) [PS 70/440 · AG 4/240]
   Movimiento de Colmena: presencia 5/7 de Múltiple ataca a AZ9 · area · O1 #6 (AS)
   AZ9 · light · O1 #4 reacciona con AG insuficiente (6/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, perforante): 5 éxitos
   AZ9 · light · O1 #4 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   AZ9 · light · O1 #4 esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   AZ9 · light · O1 #4 queda Moribundo
   → Impacto sobre AZ9 · light · O1 #4: 96 neto (0 AG, 96 PS) [PS -12/352 · AG 0/264]
   Movimiento de Colmena: presencia 6/7 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #3 (AS, perforante): 5 éxitos
   AZ9 · basico · O1 #3 queda Moribundo
   → Impacto sobre AZ9 · basico · O1 #3: 96 neto (0 AG, 96 PS) [PS -26/440 · AG 0/240]
   Movimiento de Colmena: presencia 7/7 de Múltiple ataca a AZ9 · basico · O1 #3 (AS)

── Turno — Futurista [PJ] · PS 327/440 · AG 34/140 · RC 1/9
   Futurista +3 RC por daño infligido (Duelista) (3/9)
   AZ9 · area · O1 #5 reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca a AZ9 · area · O1 #5 (AP, electrico, habilidad): 4 éxitos
   AZ9 · area · O1 #5 reacción con AG insuficiente: 2 → 1 éxito (−1)
   AZ9 · area · O1 #5 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ9 · area · O1 #5: 136 neto (0 AG, 136 PS) [PS 4/440 · AG 0/240]
   AZ9 · area · O1 #5 recibe daño a PS estando expuesto: +24 AG
   AZ9 · area · O1 #5 sufre Fractura (1 ciclo)
   AZ9 · area · O1 #5 queda Moribundo
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · area · O1 #5, AZ9 · area · O1 #6
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 3/3)
   Futurista recupera 14 AG
   Futurista +1 RC (4/9)
   Futurista gasta 3 RC en Armadura Técnica (queda 1/9 RC)
   Armadura Técnica: Futurista elimina todos sus EE salvo Fractura
   Futurista ve extendido Fractura
   Armadura Técnica de Futurista: perfil 60/90/20
   AZ9 · area · O1 #6 reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca a AZ9 · area · O1 #6 (AP, perforante, habilidad): 6 éxitos
   AZ9 · area · O1 #6 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   AZ9 · area · O1 #6 esquiva parcialmente (2 vs 6 → resta 2, entran 4)
   AZ9 · area · O1 #6 queda Moribundo
   → Impacto sobre AZ9 · area · O1 #6: 136 neto (0 AG, 136 PS) [PS -66/440 · AG 0/240]

FIN CICLO 2
```

**Fin de la oleada 1:** ganador PJ · 2 ciclos · PJ vivos 4/4 · Enemigos vivos 0/6.

### Oleada 2 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ9 · area · O2 #1 | 9 | area | 440 | 240 | 305 | 7 | 244 | 244 | 12 |
| AZ9 · rango · O2 #2 | 9 | rango | 440 | 240 | 305 | 7 | 195 | 395 | 12 |
| AZ9 · light · O2 #3 | 9 | light | 352 | 264 | 305 | 7 | 244 | 244 | 12 |
| AZ9 · basico · O2 #4 | 9 | basico | 440 | 240 | 305 | 7 | 244 | 244 | 12 |
| AZ9 · light · O2 #5 | 9 | light | 352 | 264 | 305 | 7 | 195 | 395 | 12 |
| AZ9 · heavy · O2 #6 | 9 | heavy | 572 | 192 | 305 | 7 | 195 | 395 | 12 |

### Oleada 2 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Múltiple (PS 262/290) → Cronomante (PS 320/320) → Futurista (PS 327/440) → AZ9 · basico · O2 #4 (PS 440/440) → AZ9 · area · O2 #1 (PS 440/440) → AZ9 · light · O2 #5 (PS 352/352) → AZ9 · light · O2 #3 (PS 352/352) → AZ9 · rango · O2 #2 (PS 440/440) → Tejedor (PS 320/320) → AZ9 · heavy · O2 #6 (PS 572/572)

── Turno — Múltiple [PJ] · PS 239/290 · AG 18/190 · RC 10/10
   Múltiple recupera 19 AG
   Múltiple +1 RC (10/10)
   Múltiple ataca a AZ9 · heavy · O2 #6 (AP, perforante): 5 éxitos
   AZ9 · heavy · O2 #6 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   Propagación de Arma libre curva (peso 6): AZ9 · area · O2 #1 recibe 42 de daño
   → Impacto sobre AZ9 · heavy · O2 #6: 76 neto (0 AG, 76 PS) [PS 496/572 · AG 152/192]
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · heavy · O2 #6 (AS, perforante): 5 éxitos
   AZ9 · heavy · O2 #6 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   Propagación de Arma libre curva (peso 6): AZ9 · area · O2 #1 recibe 42 de daño
   → Impacto sobre AZ9 · heavy · O2 #6: 76 neto (0 AG, 76 PS) [PS 420/572 · AG 112/192]
   Múltiple compra AA AS (−20 AG, 18 AG)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O2 #2 (AS, perforante): 5 éxitos
   AZ9 · rango · O2 #2 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · rango · O2 #2: 76 neto (0 AG, 76 PS) [PS 364/440 · AG 200/240]
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O2 #4 (AS, perforante): 5 éxitos
   AZ9 · basico · O2 #4 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   Propagación de Arma libre curva (peso 6): AZ9 · area · O2 #1 recibe 42 de daño
   → Impacto sobre AZ9 · basico · O2 #4: 76 neto (0 AG, 76 PS) [PS 364/440 · AG 200/240]
   Movimiento de Colmena: presencia 2/7 de Múltiple ataca a AZ9 · basico · O2 #4 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · heavy · O2 #6 (AS, perforante): 5 éxitos
   AZ9 · heavy · O2 #6 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · heavy · O2 #6: 76 neto (0 AG, 76 PS) [PS 344/572 · AG 72/192]
   Movimiento de Colmena: presencia 3/7 de Múltiple ataca a AZ9 · heavy · O2 #6 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O2 #2 (AS, perforante): 4 éxitos
   AZ9 · rango · O2 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ9 · rango · O2 #2: 76 neto (0 AG, 76 PS) [PS 288/440 · AG 160/240]
   Movimiento de Colmena: presencia 4/7 de Múltiple ataca a AZ9 · rango · O2 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O2 #4 (AS, perforante): 3 éxitos
   Defensa contraataque de AZ9 · basico · O2 #4 (3 vs 3): ataque anulado
   Contraataque exitoso de AZ9 · basico · O2 #4 (3 vs 3): impacta a Múltiple sin reacción
   AZ9 · basico · O2 #4 ataca a Múltiple (contraataque, cortante): 1 éxito
   Forma Trinaria: el golpe alcanza una copia de Múltiple; dano limitado a 23
   → Impacto sobre Múltiple: 23 neto (0 AG, 23 PS) [PS 239/290 · AG 18/190]
   Movimiento de Colmena: presencia 5/7 de Múltiple ataca a AZ9 · basico · O2 #4 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O2 #4 (AS, perforante): 5 éxitos
   AZ9 · basico · O2 #4 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · basico · O2 #4: 76 neto (0 AG, 76 PS) [PS 288/440 · AG 120/240]
   Movimiento de Colmena: presencia 6/7 de Múltiple ataca a AZ9 · basico · O2 #4 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O2 #3 (AS, perforante): 5 éxitos
   AZ9 · light · O2 #3 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · light · O2 #3: 76 neto (0 AG, 76 PS) [PS 276/352 · AG 224/264]
   Movimiento de Colmena: presencia 7/7 de Múltiple ataca a AZ9 · light · O2 #3 (AS)

── Turno — Cronomante [PJ] · PS 320/320 · AG 157/160 · RC 10/14
   Cronomante recupera 16 AG
   Cronomante +2 RC (10/14)
   Cronomante toma la retaguardia de AZ9 · light · O2 #3 (AP 77%)
   Cronomante ataca con AS: −2 dados (7→5)
   Cronomante dispara a distancia: 3 → 2 éxito(s) (−1)
   Cronomante ataca a AZ9 · light · O2 #3 (AS, cortante): 2 éxitos (por la espalda: crítico asegurado)
   Defensa esquivar de AZ9 · light · O2 #3 (3 vs 2): ataque anulado

── Turno — Futurista [PJ] · PS 284/440 · AG 28/140 · RC 0/9
   Futurista +1 RC por daño infligido (Duelista) (2/9)
   Futurista recupera 14 AG
   Futurista +1 RC (3/9)
   Futurista gasta 3 RC en Infraestructura de Red (queda 0/9 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · light · O2 #5; detonará al inicio del siguiente turno
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · light · O2 #5 (AS, cortante): 3 éxitos
   Defensa contraataque de AZ9 · light · O2 #5 (4 vs 3): ataque anulado
   Contraataque exitoso de AZ9 · light · O2 #5 (4 vs 3): impacta a Futurista sin reacción
   AZ9 · light · O2 #5 ataca a Futurista (contraataque, fuego): 1 éxito
   Futurista: una inmunidad consume el impacto (0 restantes)
   Futurista compra AA AS (−20 AG, 28 AG)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · light · O2 #5 (AS, cortante): 3 éxitos
   Defensa contraataque de AZ9 · light · O2 #5 (3 vs 3): ataque anulado
   Contraataque exitoso de AZ9 · light · O2 #5 (3 vs 3): impacta a Futurista sin reacción
   AZ9 · light · O2 #5 ataca a Futurista (contraataque, perforante): 1 éxito
   → Impacto sobre Futurista: 43 neto (0 AG, 43 PS) [PS 284/440 · AG 28/140]
   Futurista se recupera de Fractura

── Turno — AZ9 · basico · O2 #4 [AZ] · PS 288/440 · AG 84/240 · RC 5/12
   AZ9 · basico · O2 #4 +1 RC por daño a PS (1/12)
   AZ9 · basico · O2 #4 recupera 24 AG
   AZ9 · basico · O2 #4 +4 RC (5/12)
   Múltiple reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   AZ9 · basico · O2 #4 ataca a Múltiple (AP, perforante): 1 éxito
   Múltiple reacción con AG insuficiente: 5 → 4 éxitos (−1)
   Defensa desviar de Múltiple (4 vs 1): ataque anulado
   Desvío (+3 dif., 4 vs 1): AZ9 · basico · O2 #4 pierde 60 AG
   → Acción Secundaria (AS):
   AZ9 · basico · O2 #4 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O2 #4 ataca a Múltiple (AS, electrico): 1 éxito
   Forma Trinaria: una presencia de Múltiple cae (6 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 146 neto (0 AG, 60 PS) [PS 179/290 · AG 0/190]
   Múltiple recibe daño a PS estando expuesto: +19 AG

── Turno — AZ9 · area · O2 #1 [AZ] · PS 314/440 · AG 180/240 · RC 4/12
   AZ9 · area · O2 #1 recupera 24 AG
   AZ9 · area · O2 #1 +4 RC (4/12)
   AZ9 · area · O2 #1 ataca a Múltiple (AP, hielo): 3 éxitos
   Forma Trinaria: una presencia de Múltiple cae (5 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 119 neto (0 AG, 60 PS) [PS 119/290 · AG 19/190]
   AZ9 · area · O2 #1 ataca a Tejedor (AP, perforante): 3 éxitos
   Defensa bloquear de Tejedor (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   Múltiple reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ9 · area · O2 #1 ataca con AS: −2 dados (7→5)
   AZ9 · area · O2 #1 ataca a Múltiple (AS, perforante): 1 éxito
   Múltiple reacción con AG insuficiente: 5 → 4 éxitos (−1)
   Defensa desviar de Múltiple (4 vs 1): ataque anulado
   Desvío (+3 dif., 4 vs 1): AZ9 · area · O2 #1 pierde 60 AG

── Turno — AZ9 · light · O2 #5 [AZ] · PS 352/352 · AG 210/264 · RC 5/12
   AZ9 · light · O2 #5 +1 RC por daño a PS (1/12)
   AZ9 · light · O2 #5 recupera 26 AG
   AZ9 · light · O2 #5 +4 RC (5/12)
   AZ9 · light · O2 #5 ataca a Cronomante (AP, perforante): 3 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 9/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · light · O2 #5: repite defensa (1 → 1 éxitos vs 3)
   Cronomante bloquea parcialmente (1 vs 3 → resta 1, entran 2)
   Escudo en reacción: +5 blindaje
   → Impacto sobre Cronomante: 63 neto (0 AG, 63 PS) [PS 257/320 · AG 137/160]
   → Acción Secundaria (AS):
   AZ9 · light · O2 #5 ataca con AS: −2 dados (7→5)
   AZ9 · light · O2 #5 ataca a Cronomante (AS, perforante): 4 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 8/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · light · O2 #5: repite defensa (0 → 1 éxitos vs 4)
   Cronomante bloquea parcialmente (1 vs 4 → resta 1, entran 3)
   Escudo en reacción: +5 blindaje
   → Impacto sobre Cronomante: 63 neto (0 AG, 63 PS) [PS 194/320 · AG 117/160]

── Turno — AZ9 · light · O2 #3 [AZ] · PS 276/352 · AG 230/264 · RC 4/12
   AZ9 · light · O2 #3 recupera 26 AG
   AZ9 · light · O2 #3 +4 RC (4/12)
   AZ9 · light · O2 #3 ataca a Múltiple (AP, contundente): 5 éxitos
   Forma Trinaria: una presencia de Múltiple cae (4 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 212 neto (0 AG, 60 PS) [PS 59/290 · AG 0/190]
   Múltiple recibe daño a PS estando expuesto: +19 AG
   → Acción Secundaria (AS):
   Múltiple reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ9 · light · O2 #3 ataca con AS: −2 dados (7→5)
   AZ9 · light · O2 #3 ataca a Múltiple (AS, psiquico): 3 éxitos
   Múltiple reacción con AG insuficiente: 2 → 1 éxito (−1)
   Forma Trinaria: una presencia de Múltiple cae (3 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   Múltiple queda Moribundo
   → Impacto sobre Múltiple: 228 neto (0 AG, 60 PS) [PS -1/290 · AG 0/190]

── Turno — AZ9 · rango · O2 #2 [AZ] · PS 288/440 · AG 184/240 · RC 4/12
   AZ9 · rango · O2 #2 recupera 24 AG
   AZ9 · rango · O2 #2 +4 RC (4/12)
   AZ9 · rango · O2 #2 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ9 · rango · O2 #2 ataca a Cronomante (AP, quimico): 2 éxitos
   Defensa bloquear de Cronomante (3 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ9 · rango · O2 #2 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O2 #2 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ9 · rango · O2 #2 ataca a Cronomante (AS, contundente): 1 éxito
   Defensa bloquear de Cronomante (3 vs 1): ataque anulado

── Turno — Tejedor [PJ] · PS 320/320 · AG 118/180 · RC 2/13
   Tejedor +4 RC por daño infligido (Duelista) (6/13)
   Tejedor recupera 18 AG
   Tejedor +2 RC (8/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 2/13 RC)
   AZ9 · basico · O2 #4 queda Expuesto
   AZ9 · heavy · O2 #6 queda Expuesto
   Trampa de Tarántula: 6 afectado(s), 180 contundente y Parálisis 3 a cada uno

── Turno — AZ9 · heavy · O2 #6 [AZ] · PS 270/572 · AG 19/192 · RC 4/12
   AZ9 · heavy · O2 #6 recupera 19 AG
   AZ9 · heavy · O2 #6 +4 RC (4/12)
   AZ9 · heavy · O2 #6 ataca a Futurista (AP, cortante): 3 éxitos
   → Impacto sobre Futurista: 52 neto (0 AG, 52 PS) [PS 232/440 · AG 28/140]
   → Acción Secundaria (AS):
   AZ9 · heavy · O2 #6 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O2 #6 ataca a Futurista (AS, contundente): 2 éxitos
   Futurista queda Expuesto
   → Impacto sobre Futurista: 53 neto (28 AG, 25 PS) [PS 207/440 · AG 0/140]
   Futurista recibe daño a PS estando expuesto: +14 AG

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Cronomante (PS 194/320) → Futurista (PS 207/440) → AZ9 · basico · O2 #4 (PS 226/440) → AZ9 · area · O2 #1 (PS 314/440) → AZ9 · light · O2 #5 (PS 352/352) → AZ9 · light · O2 #3 (PS 276/352) → AZ9 · rango · O2 #2 (PS 288/440) → Tejedor (PS 320/320) → AZ9 · heavy · O2 #6 (PS 270/572)

── Turno — Cronomante [PJ] · PS 194/320 · AG 93/160 · RC 9/14
   Cronomante +4 RC por ataques recibidos (Vanguardia) (12/14)
   Cronomante recupera 16 AG
   Cronomante +2 RC (14/14)
   Cronomante gasta 1 RC en En Punto (queda 13/14 RC)
   En Punto: +2 contador de iniciativa a Múltiple (4)
   Múltiple cura 110 PS (En Punto (AP)) (109/290)
   Múltiple se levanta de Moribundo (109 PS, 19 AG)
   Cronomante gasta 1 RC en Crescendo (queda 12/14 RC)
   Tempo: +20 daño (Crescendo, ciclo par)
   AZ9 · basico · O2 #4 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Crescendo de Cronomante: 60 arcano plano
   Cronomante gasta 3 RC en Fundición Temporal (AP) (queda 9/14 RC)
   Cronomante compra AA AP con Fundición Temporal (3 RC)
   Cronomante dispara a distancia: 3 → 2 éxito(s) (−1)
   Cronomante ataca a AZ9 · basico · O2 #4 (AP, cortante): 2 éxitos
   → Impacto sobre AZ9 · basico · O2 #4: 52 neto (0 AG, 52 PS) [PS 148/440 · AG 0/240]
   AZ9 · basico · O2 #4 recibe daño a PS estando expuesto: +24 AG

── Turno — Futurista [PJ] · PS 207/440 · AG 14/140 · RC 1/9
   Futurista ataca a AZ9 · area · O2 #1 (AP, electrico, habilidad): 2 éxitos
   AZ9 · area · O2 #1 queda Expuesto
   → Impacto sobre AZ9 · area · O2 #1: 116 neto (14 AG, 102 PS) [PS 212/440 · AG 0/240]
   AZ9 · area · O2 #1 recibe daño a PS estando expuesto: +24 AG
   AZ9 · area · O2 #1 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · rango · O2 #2 (AP, electrico, habilidad): 2 éxitos
   AZ9 · rango · O2 #2 queda Expuesto
   → Impacto sobre AZ9 · rango · O2 #2: 116 neto (18 AG, 98 PS) [PS 190/440 · AG 0/240]
   AZ9 · rango · O2 #2 recibe daño a PS estando expuesto: +24 AG
   AZ9 · rango · O2 #2 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · light · O2 #3 (AP, electrico, habilidad): 2 éxitos
   Defensa esquivar de AZ9 · light · O2 #3 (3 vs 2): ataque anulado
   Futurista ataca a AZ9 · basico · O2 #4 (AP, electrico, habilidad): 2 éxitos
   AZ9 · basico · O2 #4 queda Expuesto
   → Impacto sobre AZ9 · basico · O2 #4: 116 neto (4 AG, 112 PS) [PS 36/440 · AG 0/240]
   AZ9 · basico · O2 #4 recibe daño a PS estando expuesto: +24 AG
   AZ9 · basico · O2 #4 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · light · O2 #5 (AP, electrico, habilidad): 2 éxitos
   Defensa esquivar de AZ9 · light · O2 #5 (3 vs 2): ataque anulado
   AZ9 · heavy · O2 #6 reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca a AZ9 · heavy · O2 #6 (AP, electrico, habilidad): 2 éxitos
   AZ9 · heavy · O2 #6 reacción con AG insuficiente: 4 → 3 éxitos (−1)
   Defensa rebatir de AZ9 · heavy · O2 #6 (3 vs 2): ataque anulado
   Rebate (+1 dif., 3 vs 2): Futurista pierde 20 AG
   Futurista: Marca Orbital detona sobre AZ9 · area · O2 #1, AZ9 · rango · O2 #2, AZ9 · light · O2 #3, AZ9 · basico · O2 #4, AZ9 · light · O2 #5, AZ9 · heavy · O2 #6
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 3/3)
   Futurista recupera 14 AG
   Futurista +1 RC (1/9)
   Futurista flanquea a AZ9 · light · O2 #5 (AS 33%): ¡retaguardia conseguida!
   Futurista ataca a AZ9 · light · O2 #5 (AP, cortante): 4 éxitos (por la espalda: crítico asegurado)
   AZ9 · light · O2 #5 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Futurista impacta por la espalda: crítico asegurado (2 éxitos)
   → Impacto sobre AZ9 · light · O2 #5: 102 neto (0 AG, 102 PS) [PS 250/352 · AG 24/264]
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 8/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Futurista conservando 4 éxitos
   Futurista ataca a AZ9 · light · O2 #5 (AP, cortante): 4 éxitos
   AZ9 · light · O2 #5 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ9 · light · O2 #5: 42 neto (0 AG, 42 PS) [PS 208/352 · AG 4/264]

── Turno — AZ9 · basico · O2 #4 [AZ] · PS 6/440 · AG 48/240 · RC 10/12
   AZ9 · basico · O2 #4 +1 RC por daño a PS (6/12)
   AZ9 · basico · O2 #4 se levanta
   AZ9 · basico · O2 #4 recupera 24 AG
   AZ9 · basico · O2 #4 +4 RC (10/12)
   Múltiple reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ9 · basico · O2 #4 ataca a Múltiple (AP, cortante): 3 éxitos
   Múltiple reacción con AG insuficiente: 2 → 1 éxito (−1)
   Forma Trinaria: el golpe alcanza el cuerpo original de Múltiple (212 de dano)
   Múltiple queda Moribundo
   → Impacto sobre Múltiple: 212 neto (0 AG, 212 PS) [PS -103/290 · AG 0/190]
   → Acción Secundaria (AS):
   AZ9 · basico · O2 #4 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O2 #4 ataca a Tejedor (AS, contundente): 1 éxito
   Defensa bloquear de Tejedor (2 vs 1): ataque anulado
   Cronomante gasta 3 RC en Prórroga (reacción) (queda 5/14 RC)
   Reacción Prórroga de Cronomante: extiende Parálisis en AZ9 · basico · O2 #4 1 turno
   Cronomante gasta 3 RC en Prórroga (reacción) (queda 2/14 RC)
   Reacción Prórroga de Cronomante: extiende Fractura en AZ9 · basico · O2 #4 1 turno

── Turno — AZ9 · area · O2 #1 [AZ] · PS 182/440 · AG 48/240 · RC 9/12
   AZ9 · area · O2 #1 +1 RC por daño a PS (5/12)
   AZ9 · area · O2 #1 recupera 24 AG
   AZ9 · area · O2 #1 +4 RC (9/12)
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 1/13 RC)
   AZ9 · area · O2 #1 ataca a Tejedor (AP, quimico): 5 éxitos
   Tejedor esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre Tejedor: 231 neto (0 AG, 231 PS) [PS 89/320 · AG 78/180]
   AZ9 · area · O2 #1 ataca a Cronomante (AP, contundente): 5 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 1/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · area · O2 #1: repite defensa (3 → 3 éxitos vs 5)
   Cronomante esquiva parcialmente (3 vs 5 → resta 3, entran 2)
   Cronomante queda Expuesto
   → Impacto sobre Cronomante: 96 neto (73 AG, 23 PS) [PS 171/320 · AG 0/160]
   Cronomante recibe daño a PS estando expuesto: +16 AG
   → Acción Secundaria (AS):
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 0/13 RC)
   AZ9 · area · O2 #1 ataca con AS: −2 dados (7→5)
   AZ9 · area · O2 #1 ataca a Tejedor (AS, psiquico): 1 éxito
   Defensa esquivar de Tejedor (4 vs 1): ataque anulado
   Esquive táctico: Tejedor toma la retaguardia de AZ9 · area · O2 #1 (60%, +3 dif.)
   AZ9 · area · O2 #1 se recupera de Fractura

── Turno — AZ9 · light · O2 #5 [AZ] · PS 208/352 · AG 30/264 · RC 11/12
   AZ9 · light · O2 #5 +2 RC por daño a PS (7/12)
   AZ9 · light · O2 #5 recupera 26 AG
   AZ9 · light · O2 #5 +4 RC (11/12)
   AZ9 · light · O2 #5 ataca a Futurista (AP, cortante): 5 éxitos
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ9 · light · O2 #5 ataca con AS: −2 dados (7→5)
   AZ9 · light · O2 #5 ataca a Futurista (AS, perforante): 1 éxito
   → Impacto absorbido sobre Futurista (0 daño)

── Turno — AZ9 · light · O2 #3 [AZ] · PS 276/352 · AG 90/264 · RC 10/12
   AZ9 · light · O2 #3 +2 RC por daño a PS (6/12)
   AZ9 · light · O2 #3 recupera 26 AG
   AZ9 · light · O2 #3 +4 RC (10/12)
   AZ9 · light · O2 #3 ataca a Futurista (AP, perforante): 5 éxitos
   → Impacto sobre Futurista: 187 neto (0 AG, 187 PS) [PS 20/440 · AG 14/140]
   → Acción Secundaria (AS):
   AZ9 · light · O2 #3 ataca con AS: −2 dados (7→5)
   AZ9 · light · O2 #3 ataca a Futurista (AS, hielo): 2 éxitos
   Futurista queda Moribundo
   → Impacto sobre Futurista: 97 neto (0 AG, 97 PS) [PS -77/440 · AG 0/140]

── Turno — AZ9 · rango · O2 #2 [AZ] · PS 160/440 · AG 48/240 · RC 8/12
   AZ9 · rango · O2 #2 recupera 24 AG
   AZ9 · rango · O2 #2 +4 RC (8/12)
   AZ9 · rango · O2 #2 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ9 · rango · O2 #2 ataca a Tejedor (AP, contundente): 2 éxitos
   Tejedor esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Tejedor: 20 neto (20 AG, 0 PS) [PS 89/320 · AG 18/180]
   → Acción Secundaria (AS):
   AZ9 · rango · O2 #2 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O2 #2 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ9 · rango · O2 #2 ataca a Tejedor (AS, cortante): 3 éxitos
   → Impacto sobre Tejedor: 83 neto (0 AG, 83 PS) [PS 6/320 · AG 18/180]
   AZ9 · rango · O2 #2 se recupera de Fractura

── Turno — Tejedor [PJ] · PS 6/320 · AG 36/180 · RC 0/13
   Tejedor +4 RC por daño infligido (Duelista) (4/13)
   Tejedor recupera 18 AG
   Tejedor +2 RC (6/13)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 0/13 RC)
   AZ9 · basico · O2 #4 queda Moribundo
   AZ9 · basico · O2 #4 cae (KO)
   AZ9 · basico · O2 #4 ve extendido Parálisis
   AZ9 · area · O2 #1 queda Expuesto
   AZ9 · area · O2 #1 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · rango · O2 #2 queda Expuesto
   AZ9 · rango · O2 #2 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · light · O2 #3 queda Expuesto
   AZ9 · light · O2 #3 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · light · O2 #5 queda Expuesto
   AZ9 · light · O2 #5 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · heavy · O2 #6 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Trampa de Tarántula: 6 afectado(s), 180 contundente y Parálisis 3 a cada uno

── Turno — AZ9 · heavy · O2 #6 [AZ] · PS 124/572 · AG 19/192 · RC 10/12
   AZ9 · heavy · O2 #6 +2 RC por daño a PS (6/12)
   AZ9 · heavy · O2 #6 se levanta
   AZ9 · heavy · O2 #6 recupera 19 AG
   AZ9 · heavy · O2 #6 +4 RC (10/12)
   AZ9 · heavy · O2 #6 desata habilidad de daño máximo (al borde de caer, perfil 88/132/176)
   AZ9 · heavy · O2 #6 ataca a Tejedor (AP, hielo, habilidad): 3 éxitos
   Defensa bloquear de Tejedor (3 vs 3): ataque anulado
   Choque de FUE: AZ9 · heavy · O2 #6 es derribado
   → Acción Secundaria (AS):
   AZ9 · heavy · O2 #6 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O2 #6 ataca a Tejedor (AS, hielo): 0 éxitos
   AZ9 · heavy · O2 #6 no logra impactar (0 éxitos)
   AZ9 · heavy · O2 #6 se recupera de Parálisis

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Cronomante (PS 171/320) → AZ9 · area · O2 #1 (PS 84/440) → AZ9 · light · O2 #5 (PS 92/352) → AZ9 · light · O2 #3 (PS 220/352) → AZ9 · rango · O2 #2 (PS 62/440) → Tejedor (PS 6/320) → AZ9 · heavy · O2 #6 (PS 124/572)

── Turno — Cronomante [PJ] · PS 171/320 · AG 32/160 · RC 2/14
   Cronomante +1 RC por ataques recibidos (Vanguardia) (2/14)
   Cronomante recupera 16 AG
   Cronomante +2 RC (4/14)
   Cronomante gasta 1 RC en Crescendo (queda 3/14 RC)
   Crescendo de Cronomante: 60 arcano plano
   Cronomante gasta 1 RC en En Punto (queda 2/14 RC)
   En Punto: +2 contador de iniciativa a Múltiple (6)
   Múltiple cura 130 PS (En Punto (AP)) (27/290)
   Múltiple se levanta de Moribundo (27 PS, 19 AG)

── Turno — AZ9 · area · O2 #1 [AZ] · PS 84/440 · AG 24/240 · RC 12/12
   AZ9 · area · O2 #1 +2 RC por daño a PS (11/12)
   AZ9 · area · O2 #1 se levanta
   AZ9 · area · O2 #1 recupera 24 AG
   AZ9 · area · O2 #1 +1 RC (12/12)
   AZ9 · area · O2 #1 ataca a Múltiple (AP, electrico): 4 éxitos
   Forma Trinaria: una presencia de Múltiple cae (2 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   Múltiple queda Expuesto
   Múltiple queda Moribundo
   → Impacto sobre Múltiple: 227 neto (19 AG, 41 PS) [PS -14/290 · AG 0/190]
   AZ9 · area · O2 #1 ataca a Cronomante (AP, cortante): 4 éxitos
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 1/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · area · O2 #1: repite defensa (4 → 4 éxitos vs 4)
   Cronomante esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   → Impacto sobre Cronomante: 13 neto (0 AG, 13 PS) [PS 158/320 · AG 12/160]
   → Acción Secundaria (AS):
   Tejedor reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   AZ9 · area · O2 #1 ataca con AS: −2 dados (7→5)
   AZ9 · area · O2 #1 ataca a Tejedor (AS, contundente): 2 éxitos
   Tejedor reacción con AG insuficiente: 1 → 0 éxitos (−1)
   Escudo en reacción: +15 blindaje
   Tejedor queda Moribundo
   Tejedor cae (KO)
   → Impacto sobre Tejedor: 205 neto (0 AG, 205 PS) [PS -199/320 · AG 0/180]
   AZ9 · area · O2 #1 se recupera de Parálisis

── Turno — AZ9 · light · O2 #5 [AZ] · PS 92/352 · AG 26/264 · RC 12/12
   AZ9 · light · O2 #5 se levanta
   AZ9 · light · O2 #5 recupera 26 AG
   AZ9 · light · O2 #5 +1 RC (12/12)
   AZ9 · light · O2 #5 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   Cronomante gasta 1 RC en Fundición Temporal (reacción) (queda 0/14 RC)
   Cronomante paga 1 RC (Fundición Temporal): reacción sin AG
   AZ9 · light · O2 #5 ataca a Cronomante (AP, perforante, habilidad): 4 éxitos
   Cronomante queda Moribundo
   Cronomante cae (KO)
   → Impacto sobre Cronomante: 356 neto (0 AG, 356 PS) [PS -198/320 · AG 0/160]
   AZ9 · light · O2 #5 se recupera de Parálisis

FIN CICLO 3
```

**Fin de la oleada 2:** ganador Enemigo · 3 ciclos · PJ vivos 0/4 · Enemigos vivos 5/6.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tejedor | Caído | -199 / 320 | 0 / 180 | 0 / 13 | 2662 | 539 | Trampa de Tarántula <br>(3 activaciones) | 10 |
| Múltiple | Caído | -14 / 290 | 0 / 190 | 10 / 10 | 2100 | 645 | Multiplicación <br>(1 activaciones) | 10 |
| Cronomante | Caído | -198 / 320 | 0 / 160 | 0 / 14 | 128 | 606 | Bucle de Época<br>Crescendo<br>En Punto<br>Prórroga <br>(12 activaciones) | 18 |
| Futurista | Caído | -77 / 440 | 0 / 140 | 1 / 9 | 1398 | 545 | Infraestructura de Red<br>Defensas Adaptativas<br>Armadura Técnica <br>(4 activaciones) | 2 |

**Bajas:** 4 PJ caído(s) de 4 · 7 enemigo(s) derrotado(s) de 12.

---

## Verificación automática

| Comprobación | Resultado |
| --- | --- |
| Batallas generadas | 8 / 8 |
| Slots de PJ | 30 / 30 |
| Clases con exactamente 2 apariciones | 15 / 15 |
| Variantes base cubiertas | 5 / 5 |
| Ciclos totales | 49 |
| Líneas de log completas | 4026 |
| Logs truncados | 0 |
| Valores no resueltos en el cuerpo | 0 |
| Tamaño del cuerpo (antes de esta tabla) | 301.7 KB |
| Fichero | `docs/logs_combate_15clases.md` |

**Estado:** VERIFICADO — todas las comprobaciones en verde.
<!-- verificacion: clases_ok=15; slots=30; variantes_ok=5; truncados=0; no_resueltos=0 -->
