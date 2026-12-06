# Logs de combate — 15 clases (8 batallas)

> Documento generado automáticamente por `gen_logs_15clases.js` a partir del simulador SOTS Carbono 0.14. Cada batalla es un encuentro real resuelto por el motor, con **log íntegro turno a turno** (`truncarLog: 0`).

**Fecha de generación:** 2026-12-06  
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
| basico | 2, 4, 5, 8 | 6 |
| rango | 2, 4, 5, 8 | 5 |
| light | 1, 2, 5, 7, 8 | 6 |
| heavy | 7, 8 | 4 |
| area | 2, 4, 7, 8 | 7 |
| elemental | 1, 4, 5, 8 | 4 |
| controlador | 2, 5, 7, 8 | 5 |
| jefe (jefes) | 3, 6 | 4 |

<!-- variantes: basico,rango,light,heavy,area,elemental,controlador -->

### Calendario de batallas

| Batalla | Formato | Ánima | Estructura | Seed | Ganador | Ciclos | Variantes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 3v3 | 1 | Singular | 20261304 | PJ | 3 | light, elemental |
| 2 | 4v4 | 1 | 2 Oleadas | 20261414 | PJ | 5 | rango, area, light, basico, controlador |
| 3 | 4v2 (Jefes) | 5 | Singular | 20261510 | Enemigo | 4 | jefe |
| 4 | 4v4 | 5 | Singular | 20261604 | Enemigo | 4 | rango, basico, area, elemental |
| 5 | 4v6 (Horda) | 5 | Singular | 20261706 | Enemigo | 10 | basico, controlador, rango, elemental, light |
| 6 | 3v2 (Jefes) | 9 | 2 Oleadas | 20261810 | Enemigo | 6 | jefe |
| 7 | 4v4 | 9 | Singular | 20261904 | PJ | 5 | controlador, area, heavy, light |
| 8 | 4v6 (Horda) | 9 | 2 Oleadas | 20262012 | Enemigo | 6 | elemental, controlador, area, light, heavy, basico, rango |

### Configuración del motor

- **Builds/Pilotos:** v5 Free-Form ML (`ml/anima_builds.json`, `politicaIA = "ml"`).
- **Tabla de amenazas:** `FLAT_E` AZ20 (`AZ20`, daño usual máximo 270).
- **Variantes enemigas:** 7 equiprobables (`basico`, `rango`, `light`, `heavy`, `area`, `elemental`, `controlador`) + jefes canónicos.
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
- **Ciclos:** 3 (O1 3)
- **Variantes enemigas:** light, elemental

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Guardián | Vanguardia | FUE 4 / TEC 4 / AGI 5 / CON 4 / VOL 5 / MEN 3 / CAR 3 | PS 290 / AG 150 / RS 110 / RC 9 / Carga 7 | A0 · E0 · precisa_cac W3 [2/2/3] (contundente) | Bendición<br>Alas Doradas<br>Golpe del Juicio<br>Esquirla Luminosa<br>Aleteo Majestuoso<br>Fronteras del Edén |
| Fénix | Duelista | FUE 5 / TEC 4 / AGI 3 / CON 5 / VOL 3 / MEN 5 / CAR 3 | PS 350 / AG 120 / RS 150 / RC 10 / Carga 8 | A1 · E1 · duelo W6 [2/6/1] (cortante) | Dominio Flamigero<br>Llamarada |
| Psiónico | Estratega | FUE 3 / TEC 4 / AGI 4 / CON 4 / VOL 5 / MEN 5 / CAR 3 | PS 230 / AG 170 / RS 30 / RC 12 / Carga 6 | A0 · E0 · guardia W6 [3/4/2] (cortante) | Potenciación Mental |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ1 · light · O1 #1 | 1 | light | 148 | 121 | 200 | 80 | 120 | 4 | 163 | 163 | 3 |
| AZ1 · light · O1 #2 | 1 | light | 148 | 121 | 200 | 80 | 120 | 4 | 163 | 163 | 3 |
| AZ1 · elemental · O1 #3 | 1 | elemental | 185 | 110 | 200 | 80 | 120 | 4 | 98 | 275 | 3 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ1 · elemental · O1 #3 (PS 185/185) → AZ1 · light · O1 #2 (PS 148/148) → Guardián (PS 290/290) → Fénix (PS 350/350) → AZ1 · light · O1 #1 (PS 148/148) → Psiónico (PS 230/230)

── Turno — AZ1 · elemental · O1 #3 [AZ] · PS 185/185 · AG 70/110 · RC 1/3
   AZ1 · elemental · O1 #3 recupera 11 AG
   AZ1 · elemental · O1 #3 +1 RC (1/3)
   AZ1 · elemental · O1 #3 ataca a Fénix (AP, arcano): 1 éxito [dados(4): [3,3,3,6]]
   [Defensa Fénix] resistir (pool 2 · prof +1 · penal -2): [5,1] → 2 éxitos
   Defensa resistir de Fénix (2 vs 1): ataque anulado
   Rebate (+1 dif., 2 vs 1): AZ1 · elemental · O1 #3 pierde 20 AG
   AZ1 · elemental · O1 #3 ataca a Guardián (AP, arcano): 1 éxito [dados(4): [3,3,3,6]]
   [Defensa Guardián] esquivar (pool 2 · penal -2): [2,4] → 1 éxito
   Guardián esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto sobre Guardián: 12 neto (0 AG, 12 PS) [PS 278/290 · AG 130/150] | desglose: basico bruto 22 [arcano] − RS(arcano) 10
   AZ1 · elemental · O1 #3 ataca a Psiónico (AP, arcano): 1 éxito [dados(4): [3,3,3,6]]
   [Defensa Psiónico] resistir (pool 2 · prof +1 · penal -2): [6,1] → 2 éxitos
   Defensa resistir de Psiónico (2 vs 1): ataque anulado
   Rebate (+1 dif., 2 vs 1): AZ1 · elemental · O1 #3 pierde 20 AG
   → Acción Secundaria (AS):
   AZ1 · elemental · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · elemental · O1 #3 ataca a Fénix (AS, hielo): 2 éxitos [dados(2): [4,6] · penal -2]
   [Defensa Fénix] contraataque (pool 2 · penal -2): [4,3] → 1 éxito
   Fénix contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Fénix: 2 neto (0 AG, 2 PS) [PS 348/350 · AG 60/120] | desglose: basico bruto 22 [hielo] − RS(hielo) 20
   [Fin turno AZ1 · elemental · O1 #3] PS 185/185 · AG 70/110 · RC 1/3

── Turno — AZ1 · light · O1 #2 [AZ] · PS 148/148 · AG 61/121 · RC 1/3
   AZ1 · light · O1 #2 recupera 12 AG
   AZ1 · light · O1 #2 +1 RC (1/3)
   Psiónico gasta 1 RC en Interferencia Neural (queda 5/12 RC)
   AZ1 · light · O1 #2 ataca a Psiónico (AP, contundente): 2 éxitos [dados(4): [2,4,2,5] · desv -2 (targetting)]
   [Defensa Psiónico] desviar (pool 2 · prof +1 · penal -2): [5,6] → 3 éxitos
   Defensa desviar de Psiónico (3 vs 2): ataque anulado
   [EE] AZ1 · light · O1 #2: +1 carga(s) de Rabia (1/6)
   Interferencia Neural: AZ1 · light · O1 #2 recibe 20 psíquico y Rabia 1
   Desvío (+1 dif., 3 vs 2): AZ1 · light · O1 #2 pierde 20 AG
   → Acción Secundaria (AS):
   Psiónico gasta 1 RC en Interferencia Neural (queda 4/12 RC)
   AZ1 · light · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #2 ataca a Psiónico (AS, fuego): 0 éxitos [dados(2): [2,3] · desv -2 (targetting) · penal -2]
   [Defensa Psiónico] desviar (pool 2 · prof +1 · penal -2): [4,3] → 2 éxitos
   Defensa desviar de Psiónico (2 vs 0): ataque anulado
   [EE] AZ1 · light · O1 #2: +2 carga(s) de Rabia (3/6)
   Interferencia Neural: AZ1 · light · O1 #2 recibe 20 psíquico y Rabia 2
   Desvío (+2 dif., 2 vs 0): AZ1 · light · O1 #2 pierde 40 AG
   [Fin turno AZ1 · light · O1 #2] PS 148/148 · AG 61/121 · RC 1/3 · Cargas: Rabia 3

── Turno — Guardián [PJ] · PS 278/290 · AG 145/150 · RC 5/9
   Guardián +1 RC por ataques recibidos (Vanguardia) (6/9)
   Guardián recupera 15 AG
   Guardián +1 RC (7/9)
   Guardián gasta 1 RC en Aleteo Majestuoso (queda 6/9 RC)
   Aleteo Majestuoso: Guardián entra en vuelo
   Aleteo Majestuoso: AZ1 · elemental · O1 #3 derribado y empujado
   Aleteo Majestuoso: AZ1 · light · O1 #1 derribado y empujado
   Guardián gasta 1 RC en Bendición (queda 5/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   [Fin turno Guardián] PS 278/290 · AG 145/150 · RC 5/9 · Vuelo

── Turno — Fénix [PJ] · PS 348/350 · AG 52/120 · RC 6/10
   Fénix +1 RC por daño infligido (Duelista) (6/10)
   Fénix recupera 12 AG
   Fénix +1 RC (7/10)
   Fénix gasta 1 RC en Llamarada (queda 6/10 RC)
   Llamarada de Fénix: perfil 30/15/20
   Llamarada (Rojo): area persistente de fuego 30 hasta el siguiente turno
   Fénix ataca a AZ1 · elemental · O1 #3 (AP, fuego, habilidad): 0 éxitos [dados(4): [2,1,3,1]]
   [Defensa AZ1 · elemental · O1 #3] esquivar (pool 2 · desv -1 · penal -2): [1,1] → 0 éxitos
   Defensa esquivar de AZ1 · elemental · O1 #3 (0 vs 0): ataque anulado
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · elemental · O1 #3 (AS, cortante): 1 éxito [dados(2): [2,4] · penal -2]
   [Defensa AZ1 · elemental · O1 #3] esquivar (pool 2 · desv -1 · penal -2): [1,1] → 0 éxitos
   → Impacto absorbido sobre AZ1 · elemental · O1 #3 (0 daño) | bruto 20 [cortante] − RS(cortante) 20
   [EE] AZ1 · elemental · O1 #3: +1 carga(s) de Rabia (1/6)
   Fénix compra AA AS (−20 AG, 52 AG)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · elemental · O1 #3 (AS, cortante): 0 éxitos [dados(2): [3,1] · penal -2]
   [Defensa AZ1 · elemental · O1 #3] esquivar (pool 2 · desv -1 · penal -2): [1,1] → 0 éxitos
   Defensa esquivar de AZ1 · elemental · O1 #3 (0 vs 0): ataque anulado
   [Fin turno Fénix] PS 348/350 · AG 52/120 · RC 6/10

── Turno — AZ1 · light · O1 #1 [AZ] · PS 148/148 · AG 121/121 · RC 1/3
   AZ1 · light · O1 #1 se levanta
   AZ1 · light · O1 #1 recupera 12 AG
   AZ1 · light · O1 #1 +1 RC (1/3)
   AZ1 · light · O1 #1 ataca a Fénix (AP, cortante): 2 éxitos [dados(4): [6,6,3,3]]
   [Defensa Fénix] contraataque (pool 2 · penal -2): [2,1] → 0 éxitos
   → Impacto sobre Fénix: 40 neto (0 AG, 40 PS) [PS 308/350 · AG 12/120] | desglose: agravado bruto 90 [cortante] − RS(cortante) 50
   → Acción Secundaria (AS):
   AZ1 · light · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #1 ataca a Fénix (AS, perforante): 2 éxitos [dados(2): [5,4] · penal -2]
   → Impacto sobre Fénix: 40 neto (0 AG, 40 PS) [PS 268/350 · AG 12/120] | desglose: agravado bruto 90 [perforante] − RS(perforante) 50
   [Fin turno AZ1 · light · O1 #1] PS 148/148 · AG 121/121 · RC 1/3

── Turno — Psiónico [PJ] · PS 230/230 · AG 127/170 · RC 6/12
   Psiónico recupera 17 AG
   Psiónico +2 RC (6/12)
   Psiónico ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · elemental · O1 #3: 50 daño (esquivar, restan 1)
     · Zonal → AZ1 · light · O1 #1: 0 daño (esquivar, restan 1)
   [Fin turno Psiónico] PS 230/230 · AG 127/170 · RC 6/12

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ1 · elemental · O1 #3 (PS 135/185) → AZ1 · light · O1 #2 (PS 148/148) → Guardián (PS 278/290) → Fénix (PS 268/350) → AZ1 · light · O1 #1 (PS 148/148) → Psiónico (PS 230/230)

── Turno — AZ1 · elemental · O1 #3 [AZ] · PS 135/185 · AG 22/110 · RC 3/3
   AZ1 · elemental · O1 #3 +2 RC por daño a PS (3/3)
   AZ1 · elemental · O1 #3 se levanta
   AZ1 · elemental · O1 #3 recupera 11 AG
   AZ1 · elemental · O1 #3 ataca a Guardián (AP, arcano): 3 éxitos [dados(4): [4,4,1,5]]
   [Defensa Guardián] esquivar (pool 2 · penal -2): [3,3] → 0 éxitos
   Guardián: una inmunidad consume el impacto (0 restantes)
   Fénix reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   AZ1 · elemental · O1 #3 ataca a Fénix (AP, arcano): 3 éxitos [dados(4): [4,4,1,5]]
   Fénix reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa Fénix] resistir (pool 2 · prof +1 · penal -2 · penal -1 éxito): [5,5] → 2 éxitos
   Psiónico gasta 1 RC en Gaslight Bueno (reacción) (queda 5/12 RC)
   Gaslight Bueno: 89 de dano sobre Fénix se retrasan al inicio de su proximo turno
   → Impacto absorbido sobre Fénix (0 daño) | bruto 99 [arcano] − RS(arcano) 10
   AZ1 · elemental · O1 #3 ataca a Psiónico (AP, arcano): 3 éxitos [dados(4): [4,4,1,5]]
   [Defensa Psiónico] resistir (pool 2 · prof +1 · penal -2): [6,4] → 3 éxitos
   Defensa resistir de Psiónico (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · elemental · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · elemental · O1 #3 ataca a Guardián (AS, quimico): 0 éxitos [dados(2): [3,2] · desv -1 (targetting) · penal -2]
   AZ1 · elemental · O1 #3 no logra impactar (0 éxitos)
   [Fin turno AZ1 · elemental · O1 #3] PS 135/185 · AG 22/110 · RC 3/3 · Cargas: Rabia 1

── Turno — AZ1 · light · O1 #2 [AZ] · PS 148/148 · AG 13/121 · RC 2/3
   AZ1 · light · O1 #2 recupera 12 AG
   AZ1 · light · O1 #2 +1 RC (2/3)
   AZ1 · light · O1 #2 ataca a Fénix (AP, contundente): 2 éxitos [dados(4): [2,5,6,1]]
   → Impacto sobre Fénix: 132 neto (0 AG, 132 PS) [PS 136/350 · AG 0/120] | desglose: critico bruto 162 [contundente] − RS(contundente) 30
   Fénix recibe daño a PS estando expuesto: +12 AG
   → Acción Secundaria (AS):
   AZ1 · light · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #2 ataca a Fénix (AS, electrico): 0 éxitos [dados(2): [1,3] · desv -2 (targetting) · penal -2]
   [Defensa Fénix] rebatir (pool 2 · prof +1 · penal -2): [4,4] → 3 éxitos
   Defensa rebatir de Fénix (3 vs 0): ataque anulado
   Rebate (+3 dif., 3 vs 0): AZ1 · light · O1 #2 pierde 60 AG
   [Fin turno AZ1 · light · O1 #2] PS 148/148 · AG 13/121 · RC 2/3 · Cargas: Rabia 3

── Turno — Guardián [PJ] · PS 278/290 · AG 140/150 · RC 6/9
   Guardián +2 RC por ataques recibidos (Vanguardia) (7/9)
   Guardián recupera 15 AG
   Guardián +1 RC (8/9)
   Guardián gasta 1 RC en Bendición (queda 7/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 6/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · light · O1 #1 (AP, arcano, habilidad): 1 éxito [dados(4): [5,3,2,1]]
   [Defensa AZ1 · light · O1 #1] esquivar (pool 2 · penal -2): [6,1] → 1 éxito
   Defensa esquivar de AZ1 · light · O1 #1 (1 vs 1): ataque anulado
   [Fin turno Guardián] PS 278/290 · AG 140/150 · RC 6/9 · Vuelo

── Turno — Fénix [PJ] · PS 72/350 · AG 4/120 · RC 7/10
   Fénix +1 RC por daño infligido (Duelista) (7/10)
   Gaslight Bueno: 89 de dano diferido impactan a Fénix
   Llamarada de Fénix: AZ1 · elemental · O1 #3 sigue ardiendo (30 fuego)
   Fénix recupera 12 AG
   Fénix +1 RC (8/10)
   Fénix gasta 1 RC en Llamarada (queda 7/10 RC)
   Llamarada de Fénix: perfil 30/15/20
   Fénix ataca a AZ1 · light · O1 #1 (AP, fuego, habilidad): 3 éxitos [dados(4): [6,5,6,2]]
   [Defensa AZ1 · light · O1 #1] esquivar (pool 2 · penal -2): [1,1] → 0 éxitos
   → Impacto sobre AZ1 · light · O1 #1: 25 neto (0 AG, 25 PS) [PS 123/148 · AG 61/121] | desglose: agravado bruto 45 [fuego] − RS(fuego) 20
   Fénix cura 25 PS (Llamarada (Azul)) (72/350)
   Fénix ejecuta Ataque Zonal (AS + 10 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #2: 10 daño (esquivar, restan 1)
     · Zonal → AZ1 · elemental · O1 #3: 0 daño (esquivar, restan 1)
   [Fin turno Fénix] PS 72/350 · AG 4/120 · RC 7/10

── Turno — AZ1 · light · O1 #1 [AZ] · PS 123/148 · AG 33/121 · RC 3/3
   AZ1 · light · O1 #1 +2 RC por daño a PS (3/3)
   AZ1 · light · O1 #1 recupera 12 AG
   Psiónico gasta 1 RC en Interferencia Neural (queda 4/12 RC)
   AZ1 · light · O1 #1 ataca a Psiónico (AP, cortante): 4 éxitos [dados(4): [5,6,5,6] · desv -1 (targetting)]
   [Defensa Psiónico] desviar (pool 2 · prof +1 · penal -2): [1,6] → 2 éxitos
   → Impacto sobre Psiónico: 152 neto (0 AG, 152 PS) [PS 78/230 · AG 87/170] | desglose: critico bruto 162 [cortante] − RS(cortante) 10
   → Acción Secundaria (AS):
   Psiónico gasta 1 RC en Interferencia Neural (queda 3/12 RC)
   AZ1 · light · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #1 ataca a Psiónico (AS, perforante): 0 éxitos [dados(2): [1,2] · desv -2 (targetting) · penal -2]
   [Defensa Psiónico] desviar (pool 2 · prof +1 · penal -2): [1,5] → 2 éxitos
   Defensa desviar de Psiónico (2 vs 0): ataque anulado
   [EE] AZ1 · light · O1 #1: +2 carga(s) de Rabia (2/6)
   Interferencia Neural: AZ1 · light · O1 #1 recibe 20 psíquico y Rabia 2
   Desvío (+2 dif., 2 vs 0): AZ1 · light · O1 #1 pierde 40 AG
   [Fin turno AZ1 · light · O1 #1] PS 123/148 · AG 33/121 · RC 3/3 · Cargas: Rabia 2

── Turno — Psiónico [PJ] · PS 78/230 · AG 4/170 · RC 5/12
   Psiónico recupera 17 AG
   Psiónico +2 RC (5/12)
   Psiónico ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #2: 100 daño (esquivar, restan 3)
     · Zonal → AZ1 · elemental · O1 #3: 110 daño (esquivar, restan 3)
   Psiónico compra AA AP (−60 AG, 24 AG)
   Psiónico ejecuta Ataque Zonal (AP + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #2: 100 daño (esquivar, restan 2)
     · Zonal → AZ1 · elemental · O1 #3: 110 daño (esquivar, restan 2)
   [Fin turno Psiónico] PS 78/230 · AG 4/170 · RC 5/12

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Guardián (PS 278/290) → Fénix (PS 72/350) → AZ1 · light · O1 #1 (PS 123/148) → Psiónico (PS 78/230)

── Turno — Guardián [PJ] · PS 278/290 · AG 150/150 · RC 5/9
   Guardián recupera 15 AG
   Guardián +1 RC (7/9)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 6/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · light · O1 #1 (AP, arcano, habilidad): 3 éxitos [dados(4): [6,4,6,2]]
   [Defensa AZ1 · light · O1 #1] esquivar (pool 2 · penal -2): [3,2] → 0 éxitos
   → Impacto sobre AZ1 · light · O1 #1: 35 neto (0 AG, 35 PS) [PS 88/148 · AG 13/121] | desglose: agravado bruto 55 [arcano] − RS(arcano) 20
   [EE] AZ1 · light · O1 #1: +1 carga(s) de Debilidad (1/6)
   Guardián gasta 1 RC en Bendición (queda 5/9 RC)
   Bendición: Guardián +1 inmunidad(es) (2/3)
   [Fin turno Guardián] PS 278/290 · AG 150/150 · RC 5/9 · Vuelo

── Turno — Fénix [PJ] · PS 102/350 · AG 16/120 · RC 9/10
   Fénix +2 RC por daño infligido (Duelista) (9/10)
   Fénix recupera 12 AG
   Fénix +1 RC (10/10)
   Fénix gasta 1 RC en Llamarada (queda 9/10 RC)
   Llamarada de Fénix: perfil 30/15/20
   AZ1 · light · O1 #1 reacciona con AG insuficiente (13/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca a AZ1 · light · O1 #1 (AP, fuego, habilidad): 2 éxitos [dados(4): [2,6,3,4]]
   AZ1 · light · O1 #1 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ1 · light · O1 #1] esquivar (pool 2 · penal -2 · penal -1 éxito): [6,6] → 1 éxito
   AZ1 · light · O1 #1 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ1 · light · O1 #1: 30 neto (0 AG, 30 PS) [PS 58/148 · AG 0/121] | desglose: critico bruto 50 [fuego] − RS(fuego) 20
   Fénix cura 30 PS (Llamarada (Azul)) (102/350)
   Guardián gasta 1 RC en Fronteras del Edén (reacción) (queda 4/9 RC)
   Psiónico cura 30 PS (Fronteras del Edén (réplica reactiva)) (108/230)
   AZ1 · light · O1 #1 recibe daño a PS estando expuesto: +12 AG
   AZ1 · light · O1 #1 reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · light · O1 #1 (AS, cortante): 1 éxito [dados(2): [6,2] · penal -2]
   AZ1 · light · O1 #1 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ1 · light · O1 #1] esquivar (pool 2 · penal -2 · penal -1 éxito): [6,1] → 0 éxitos
   → Impacto sobre AZ1 · light · O1 #1: 10 neto (0 AG, 10 PS) [PS 48/148 · AG 0/121] | desglose: critico bruto 40 [cortante] − RS(cortante) 30
   AZ1 · light · O1 #1 recibe daño a PS estando expuesto: +12 AG
   [EE] AZ1 · light · O1 #1: +3 carga(s) de Rabia (5/6)
   [Fin turno Fénix] PS 102/350 · AG 16/120 · RC 9/10

── Turno — AZ1 · light · O1 #1 [AZ] · PS 48/148 · AG 14/121 · RC 3/3
   AZ1 · light · O1 #1 +1 RC por daño a PS (3/3)
   AZ1 · light · O1 #1 recupera 12 AG
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · light · O1 #1 ataca a Guardián (AP, electrico): 2 éxitos [dados(4): [6,1,1,6]]
   [Defensa Guardián] bloquear (pool 2 · penal -2): [5,5] → 2 éxitos
   Guardián bloquea parcialmente (2 vs 2 → resta 2, entran 1)
   Guardián: una inmunidad consume el impacto (1 restantes)
   → Acción Secundaria (AS):
   AZ1 · light · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #1 ataca a Guardián (AS, arcano): 1 éxito [dados(2): [5,1] · penal -2]
   [Defensa Guardián] contraataque (pool 2 · penal -2): [2,6] → 1 éxito
   Defensa contraataque de Guardián (1 vs 1): ataque anulado
   Contraataque exitoso de Guardián (1 vs 1): impacta a AZ1 · light · O1 #1 sin reacción
   Guardián ataca a AZ1 · light · O1 #1 (contraataque, contundente): 1 éxito [dados(2): [2,6]]
   → Impacto sobre AZ1 · light · O1 #1: 10 neto (10 AG, 0 PS) [PS 48/148 · AG 14/121] | desglose: basico bruto 20 [contundente] − RS(contundente) 10
   [EE] AZ1 · light · O1 #1: +1 carga(s) de Debilidad (2/6)
   [Fin turno AZ1 · light · O1 #1] PS 48/148 · AG 14/121 · RC 3/3 · Cargas: Rabia 5, Debilidad 2

── Turno — Psiónico [PJ] · PS 108/230 · AG 21/170 · RC 7/12
   Psiónico recupera 17 AG
   Psiónico +2 RC (7/12)
   Psiónico intenta flanquear a AZ1 · light · O1 #1 (AS 33%): falla
   AZ1 · light · O1 #1 reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   Psiónico ataca a AZ1 · light · O1 #1 (AP, cortante): 2 éxitos [dados(4): [6,1,1,5]]
   AZ1 · light · O1 #1 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   [Defensa AZ1 · light · O1 #1] esquivar (pool 2 · penal -2 · penal -1 éxito): [3,2] → 0 éxitos
   AZ1 · light · O1 #1 queda Moribundo
   → Impacto sobre AZ1 · light · O1 #1: 100 neto (0 AG, 100 PS) [PS -52/148 · AG 0/121] | desglose: critico bruto 130 [cortante] − RS(cortante) 30
   [EE] AZ1 · light · O1 #1: +3 carga(s) de Rabia (8/6)
   AZ1 · light · O1 #1 sufre Rabia (1 ciclo)
   [Fin turno Psiónico] PS 108/230 · AG 21/170 · RC 7/12

FIN CICLO 3
```

**Fin de la oleada 1:** ganador PJ · 3 ciclos · PJ vivos 3/3 · Enemigos vivos 0/3.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián | En pie | 278 / 290 | 70 / 150 | 4 / 9 | 45 | 12 | Fronteras del Edén<br>Aleteo Majestuoso<br>Esquirla Luminosa<br>Alas Doradas<br>Bendición <br>(9 activaciones) | 7 |
| Fénix | En pie | 102 / 350 | 16 / 120 | 9 / 10 | 85 | 303 | Llamarada <br>(3 activaciones) | 5 |
| Psiónico | En pie | 108 / 230 | 21 / 170 | 7 / 12 | 570 | 152 | Interferencia Neural<br>Gaslight Bueno <br>(4 activaciones) | 7 |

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
- **Ciclos:** 5 (O1 2 + O2 3)
- **Variantes enemigas:** rango, area, light, basico, controlador

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Cazador | Estratega | FUE 4 / TEC 4 / AGI 5 / CON 4 / VOL 5 / MEN 3 / CAR 3 | PS 320 / AG 160 / RS 150 / RC 7 / Carga 7 | A1 · E0 · curva W6 [2/6/1] (perforante) | Fijar Objetivo |
| Fénix | Duelista | FUE 5 / TEC 4 / AGI 3 / CON 5 / VOL 3 / MEN 5 / CAR 3 | PS 350 / AG 120 / RS 150 / RC 10 / Carga 8 | A1 · E1 · duelo W6 [2/6/1] (cortante) | Dominio Flamigero<br>Llamarada |
| Guardián | Vanguardia | FUE 4 / TEC 4 / AGI 5 / CON 4 / VOL 5 / MEN 3 / CAR 3 | PS 290 / AG 150 / RS 110 / RC 9 / Carga 7 | A0 · E0 · precisa_cac W3 [2/2/3] (contundente) | Bendición<br>Alas Doradas<br>Golpe del Juicio<br>Esquirla Luminosa<br>Aleteo Majestuoso<br>Fronteras del Edén |
| Destructor | Vanguardia | FUE 5 / TEC 4 / AGI 3 / CON 4 / VOL 4 / MEN 3 / CAR 5 | PS 380 / AG 120 / RS 260 / RC 6 / Carga 13 | A3 · E0 · curva W9 [4/4/4] (perforante) | Fuerza Colosal<br>Arremetida Imparable |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ1 · rango · O1 #1 | 1 | rango | 185 | 110 | 200 | 80 | 120 | 4 | 130 | 220 | 3 |
| AZ1 · area · O1 #2 | 1 | area | 185 | 110 | 200 | 80 | 120 | 4 | 130 | 220 | 3 |
| AZ1 · light · O1 #3 | 1 | light | 148 | 121 | 200 | 80 | 120 | 4 | 163 | 163 | 3 |
| AZ1 · area · O1 #4 | 1 | area | 185 | 110 | 200 | 80 | 120 | 4 | 98 | 275 | 3 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Guardián (PS 290/290) → AZ1 · area · O1 #2 (PS 185/185) → AZ1 · light · O1 #3 (PS 148/148) → AZ1 · area · O1 #4 (PS 185/185) → AZ1 · rango · O1 #1 (PS 185/185) → Cazador (PS 320/320) → Destructor (PS 380/380) → Fénix (PS 350/350)

── Turno — Guardián [PJ] · PS 290/290 · AG 150/150 · RC 4/9
   Guardián recupera 15 AG
   Guardián +1 RC (6/9)
   Guardián gasta 1 RC en Aleteo Majestuoso (queda 5/9 RC)
   Aleteo Majestuoso: Guardián entra en vuelo
   Aleteo Majestuoso: AZ1 · light · O1 #3 derribado y empujado
   Aleteo Majestuoso: AZ1 · rango · O1 #1 derribado y empujado
   Guardián gasta 1 RC en Bendición (queda 4/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   [Fin turno Guardián] PS 290/290 · AG 150/150 · RC 4/9 · Vuelo

── Turno — AZ1 · area · O1 #2 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · area · O1 #2 recupera 11 AG
   AZ1 · area · O1 #2 +1 RC (1/3)
   AZ1 · area · O1 #2 ataca a Fénix (AP, cortante): 4 éxitos [dados(4): [4,6,5,4]]
   [Defensa Fénix] rebatir (pool 2 · prof +1 · penal -2): [1,2] → 1 éxito
   → Impacto sobre Fénix: 80 neto (0 AG, 80 PS) [PS 270/350 · AG 100/120] | desglose: critico bruto 130 [cortante] − RS(cortante) 50
   AZ1 · area · O1 #2 ataca a Guardián (AP, cortante): 4 éxitos [dados(4): [4,6,5,4]]
   [Defensa Guardián] esquivar (pool 2 · penal -2): [6,4] → 2 éxitos
   Guardián esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Guardián: una inmunidad consume el impacto (0 restantes)
   AZ1 · area · O1 #2 ataca a Destructor (AP, fuego): 4 éxitos [dados(4): [4,6,5,4]]
   [Defensa Destructor] esquivar (pool 1 · penal -2): [6] → 1 éxito
   Destructor esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre Destructor: 42 neto (0 AG, 42 PS) [PS 338/380 · AG 100/120] | desglose: agravado bruto 72 [fuego] − RS(fuego) 30
   → Acción Secundaria (AS):
   AZ1 · area · O1 #2 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #2 ataca a Fénix (AS, perforante): 2 éxitos [dados(2): [6,4] · desv -3 (targetting) · penal -2]
   [Defensa Fénix] contraataque (pool 2 · penal -2): [1,2] → 0 éxitos
   → Impacto sobre Fénix: 22 neto (0 AG, 22 PS) [PS 248/350 · AG 60/120] | desglose: agravado bruto 72 [perforante] − RS(perforante) 50
   [Fin turno AZ1 · area · O1 #2] PS 185/185 · AG 110/110 · RC 1/3

── Turno — AZ1 · light · O1 #3 [AZ] · PS 148/148 · AG 121/121 · RC 1/3
   AZ1 · light · O1 #3 se levanta
   AZ1 · light · O1 #3 recupera 12 AG
   AZ1 · light · O1 #3 +1 RC (1/3)
   AZ1 · light · O1 #3 ataca a Guardián (AP, cortante): 0 éxitos [dados(4): [2,1,3,1] · desv -2 (targetting)]
   AZ1 · light · O1 #3 no logra impactar (0 éxitos)
   → Acción Secundaria (AS):
   AZ1 · light · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #3 ataca a Guardián (AS, quimico): 0 éxitos [dados(2): [2,1] · desv -2 (targetting) · penal -2]
   AZ1 · light · O1 #3 no logra impactar (0 éxitos)
   [Fin turno AZ1 · light · O1 #3] PS 148/148 · AG 121/121 · RC 1/3

── Turno — AZ1 · area · O1 #4 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · area · O1 #4 recupera 11 AG
   AZ1 · area · O1 #4 +1 RC (1/3)
   AZ1 · area · O1 #4 ataca a Cazador (AP, electrico): 2 éxitos [dados(4): [1,6,1,4]]
   [Defensa Cazador] esquivar (pool 3 · prof +1 · penal -2): [1,2,3] → 1 éxito
   Cazador esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Cazador: 12 neto (12 AG, 0 PS) [PS 320/320 · AG 128/160] | desglose: basico bruto 22 [electrico] − RS(electrico) 10
   → Acción Secundaria (AS):
   AZ1 · area · O1 #4 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #4 ataca a Cazador (AS, perforante): 1 éxito [dados(2): [3,6] · desv -1 (targetting) · penal -2]
   [Defensa Cazador] esquivar (pool 3 · prof +1 · penal -2): [4,5,2] → 3 éxitos
   Defensa esquivar de Cazador (3 vs 1): ataque anulado
   [Fin turno AZ1 · area · O1 #4] PS 185/185 · AG 110/110 · RC 1/3

── Turno — AZ1 · rango · O1 #1 [AZ] · PS 185/185 · AG 50/110 · RC 1/3
   AZ1 · rango · O1 #1 se levanta
   AZ1 · rango · O1 #1 recupera 11 AG
   AZ1 · rango · O1 #1 +1 RC (1/3)
   AZ1 · rango · O1 #1 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ1 · rango · O1 #1 ataca a Fénix (AP, arcano): 1 éxito [dados(4): [1,5,1,5]]
   [Defensa Fénix] rebatir (pool 2 · prof +1 · penal -2): [3,4] → 2 éxitos
   Defensa rebatir de Fénix (2 vs 1): ataque anulado
   Rebate (+1 dif., 2 vs 1): AZ1 · rango · O1 #1 pierde 20 AG
   → Acción Secundaria (AS):
   AZ1 · rango · O1 #1 ataca con AS: −2 dados (4→2)
   AZ1 · rango · O1 #1 dispara a distancia: 0 → 0 éxito(s) (−1)
   AZ1 · rango · O1 #1 ataca a Fénix (AS, quimico): 0 éxitos [dados(2): [2,1] · penal -2]
   [Defensa Fénix] rebatir (pool 2 · prof +1 · penal -2): [3,5] → 2 éxitos
   Defensa rebatir de Fénix (2 vs 0): ataque anulado
   Rebate (+2 dif., 2 vs 0): AZ1 · rango · O1 #1 pierde 40 AG
   [Fin turno AZ1 · rango · O1 #1] PS 185/185 · AG 50/110 · RC 1/3

── Turno — Cazador [PJ] · PS 320/320 · AG 44/160 · RC 4/7
   Cazador recupera 16 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · rango · O1 #1: 80 daño (esquivar, restan 3)
     · Zonal → AZ1 · area · O1 #2: 110 daño (esquivar, restan 3)
     · Zonal → AZ1 · light · O1 #3: 70 daño (esquivar, restan 3)
   Cazador compra AA AP (−60 AG, 64 AG)
   Cazador ejecuta Ataque Zonal (AP + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · area · O1 #4: 70 daño (esquivar, restan 3)
     · Zonal → AZ1 · rango · O1 #1: 100 daño (esquivar, restan 3)
     · Zonal → AZ1 · area · O1 #2: 90 daño (esquivar, restan 3)
   [Fin turno Cazador] PS 320/320 · AG 44/160 · RC 4/7

── Turno — Destructor [PJ] · PS 338/380 · AG 32/120 · RC 1/6
   Destructor +1 RC por ataques recibidos (Vanguardia) (4/6)
   Destructor recupera 12 AG
   Destructor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #3: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · rango · O1 #1: 90 daño (esquivar, restan 1)
     · Zonal → AZ1 · area · O1 #4: 0 daño (esquivar, restan 1)
   Destructor compra AA AP (−60 AG, 52 AG)
   Destructor ejecuta Ataque Zonal (AP + 20 AG: primario + adyacente con éxitos restantes)
   Destructor gasta 3 RC en Fuerza Colosal (queda 1/6 RC)
   Fuerza Colosal: +3 éxitos garantizados al próximo ataque
   [Fin turno Destructor] PS 338/380 · AG 32/120 · RC 1/6

── Turno — Fénix [PJ] · PS 248/350 · AG 32/120 · RC 8/10
   Fénix +2 RC por daño infligido (Duelista) (7/10)
   Fénix recupera 12 AG
   Fénix +1 RC (8/10)
   Fénix ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #3: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · area · O1 #4: 0 daño (esquivar, restan 1)
   [Fin turno Fénix] PS 248/350 · AG 32/120 · RC 8/10

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Guardián (PS 290/290) → AZ1 · light · O1 #3 (PS 78/148) → AZ1 · area · O1 #4 (PS 115/185) → Cazador (PS 320/320) → Destructor (PS 338/380) → Fénix (PS 248/350)

── Turno — Guardián [PJ] · PS 290/290 · AG 65/150 · RC 8/9
   Guardián +3 RC por ataques recibidos (Vanguardia) (7/9)
   Guardián recupera 15 AG
   Guardián +1 RC (8/9)
   Guardián ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #3: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · area · O1 #4: 0 daño (esquivar, restan 1)
   Guardián compra AA AS (−20 AG, 125 AG)
   Guardián ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #3: 0 daño (esquivar, restan 2)
     · Zonal → AZ1 · area · O1 #4: 40 daño (esquivar, restan 2)
   Guardián compra AA AS (−20 AG, 85 AG)
   Guardián ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · light · O1 #3: 10 daño (esquivar, restan 1)
     · Zonal → AZ1 · area · O1 #4: 70 daño (esquivar, restan 1)
   [Fin turno Guardián] PS 290/290 · AG 65/150 · RC 8/9 · Vuelo

── Turno — AZ1 · light · O1 #3 [AZ] · PS 69/148 · AG 24/121 · RC 2/3
   AZ1 · light · O1 #3 recupera 12 AG
   AZ1 · light · O1 #3 +1 RC (2/3)
   AZ1 · light · O1 #3 ataca a Destructor (AP, cortante): 2 éxitos [dados(4): [2,3,4,4]]
   Fuerza Colosal (Bloqueo FUE): +3 éxitos garantizados
   [Defensa Destructor] bloquear (pool 2 · penal -2): [4,1] → 4 éxitos
   Defensa bloquear de Destructor (4 vs 2): ataque anulado
   → Acción Secundaria (AS):
   AZ1 · light · O1 #3 ataca con AS: −2 dados (4→2)
   AZ1 · light · O1 #3 ataca a Destructor (AS, hielo): 1 éxito [dados(2): [3,6] · penal -2]
   → Impacto sobre Destructor: 6 neto (0 AG, 6 PS) [PS 332/380 · AG 12/120] | desglose: basico bruto 36 [hielo] − RS(hielo) 30
   [Fin turno AZ1 · light · O1 #3] PS 69/148 · AG 24/121 · RC 2/3

── Turno — AZ1 · area · O1 #4 [AZ] · PS 15/185 · AG 22/110 · RC 2/3
   AZ1 · area · O1 #4 recupera 11 AG
   AZ1 · area · O1 #4 +1 RC (2/3)
   AZ1 · area · O1 #4 ataca a Cazador (AP, cortante): 2 éxitos [dados(4): [1,1,4,5]]
   [Defensa Cazador] esquivar (pool 3 · prof +1 · penal -2): [2,2,6] → 2 éxitos
   Defensa esquivar de Cazador (2 vs 2): ataque anulado
   AZ1 · area · O1 #4 ataca a Destructor (AP, arcano): 2 éxitos [dados(4): [1,1,4,5]]
   → Impacto sobre Destructor: 45 neto (0 AG, 45 PS) [PS 287/380 · AG 12/120] | desglose: agravado bruto 55 [arcano] − RS(arcano) 10
   → Acción Secundaria (AS):
   AZ1 · area · O1 #4 ataca con AS: −2 dados (4→2)
   AZ1 · area · O1 #4 ataca a Cazador (AS, contundente): 1 éxito [dados(2): [3,6] · desv -1 (targetting) · penal -2]
   [Defensa Cazador] esquivar (pool 3 · prof +1 · penal -2): [6,4,1] → 3 éxitos
   Defensa esquivar de Cazador (3 vs 1): ataque anulado
   [Fin turno AZ1 · area · O1 #4] PS 15/185 · AG 22/110 · RC 2/3

── Turno — Cazador [PJ] · PS 320/320 · AG 20/160 · RC 4/7
   Cazador recupera 16 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · area · O1 #4: 0 daño (esquivar, restan 2)
     · Zonal → AZ1 · light · O1 #3: 0 daño (esquivar, restan 2)
   [Fin turno Cazador] PS 320/320 · AG 20/160 · RC 4/7

── Turno — Destructor [PJ] · PS 287/380 · AG 24/120 · RC 3/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (3/6)
   Destructor recupera 12 AG
   Destructor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · area · O1 #4: 140 daño (esquivar, restan 4)
     · Zonal → AZ1 · light · O1 #3: 140 daño (esquivar, restan 4)
   [Fin turno Destructor] PS 287/380 · AG 24/120 · RC 3/6

FIN CICLO 2
```

**Fin de la oleada 1:** ganador PJ · 2 ciclos · PJ vivos 4/4 · Enemigos vivos 0/4.

### Oleada 2 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ1 · basico · O2 #1 | 1 | basico | 185 | 110 | 200 | 80 | 120 | 4 | 163 | 163 | 3 |
| AZ1 · basico · O2 #2 | 1 | basico | 185 | 110 | 200 | 80 | 120 | 4 | 98 | 275 | 3 |
| AZ1 · area · O2 #3 | 1 | area | 185 | 110 | 200 | 80 | 120 | 4 | 163 | 163 | 3 |
| AZ1 · controlador · O2 #4 | 1 | controlador | 167 | 110 | 200 | 80 | 120 | 4 | 163 | 163 | 3 |

### Oleada 2 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ1 · basico · O2 #1 (PS 185/185) → AZ1 · basico · O2 #2 (PS 185/185) → Guardián (PS 290/290) → Fénix (PS 248/350) → Cazador (PS 320/320) → Destructor (PS 287/380) → AZ1 · controlador · O2 #4 (PS 167/167) → AZ1 · area · O2 #3 (PS 185/185)

── Turno — AZ1 · basico · O2 #1 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · basico · O2 #1 recupera 11 AG
   AZ1 · basico · O2 #1 +1 RC (1/3)
   AZ1 · basico · O2 #1 ataca a Destructor (AP, perforante): 2 éxitos [dados(4): [2,4,2,4]]
   → Impacto sobre Destructor: 50 neto (0 AG, 50 PS) [PS 237/380 · AG 24/120] | desglose: agravado bruto 90 [perforante] − RS(perforante) 40
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #1 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #1 ataca a Destructor (AS, quimico): 2 éxitos [dados(2): [5,4] · desv -2 (targetting) · penal -2]
   → Impacto sobre Destructor: 60 neto (0 AG, 60 PS) [PS 177/380 · AG 24/120] | desglose: agravado bruto 90 [quimico] − RS(quimico) 30
   [Fin turno AZ1 · basico · O2 #1] PS 185/185 · AG 110/110 · RC 1/3

── Turno — AZ1 · basico · O2 #2 [AZ] · PS 185/185 · AG 110/110 · RC 1/3
   AZ1 · basico · O2 #2 recupera 11 AG
   AZ1 · basico · O2 #2 +1 RC (1/3)
   AZ1 · basico · O2 #2 ataca a Cazador (AP, perforante): 1 éxito [dados(4): [1,3,5,2]]
   → Impacto absorbido sobre Cazador (0 daño) | bruto 22 [perforante] − RS(perforante) 30
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #2 ataca a Cazador (AS, fuego): 1 éxito [dados(2): [6,3] · penal -2]
   → Impacto sobre Cazador: 2 neto (0 AG, 2 PS) [PS 318/320 · AG 20/160] | desglose: basico bruto 22 [fuego] − RS(fuego) 20
   [Fin turno AZ1 · basico · O2 #2] PS 185/185 · AG 110/110 · RC 1/3

── Turno — Guardián [PJ] · PS 290/290 · AG 80/150 · RC 7/9
   Guardián recupera 15 AG
   Guardián +1 RC (9/9)
   Guardián gasta 1 RC en Bendición (queda 8/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Aleteo Majestuoso (queda 7/9 RC)
   Aleteo Majestuoso: Guardián entra en vuelo
   Aleteo Majestuoso: AZ1 · basico · O2 #1 derribado y empujado
   Aleteo Majestuoso: AZ1 · basico · O2 #2 derribado y empujado
   [Fin turno Guardián] PS 290/290 · AG 80/150 · RC 7/9 · Vuelo

── Turno — Fénix [PJ] · PS 248/350 · AG 24/120 · RC 8/10
   Fénix recupera 12 AG
   Fénix +1 RC (9/10)
   Fénix gasta 1 RC en Llamarada (queda 8/10 RC)
   Llamarada de Fénix: perfil 30/15/20
   Llamarada (Rojo): area persistente de fuego 30 hasta el siguiente turno
   Fénix ataca a AZ1 · basico · O2 #2 (AP, fuego, habilidad): 3 éxitos [dados(4): [5,5,6,2]]
   [Defensa AZ1 · basico · O2 #2] esquivar (pool 2 · desv -1 · penal -2): [2,3] → 0 éxitos
   → Impacto sobre AZ1 · basico · O2 #2: 25 neto (0 AG, 25 PS) [PS 160/185 · AG 90/110] | desglose: agravado bruto 45 [fuego] − RS(fuego) 20
   Fénix ataca a AZ1 · area · O2 #3 (AP, fuego, habilidad): 3 éxitos [dados(4): [5,5,6,2]]
   [Defensa AZ1 · area · O2 #3] esquivar (pool 2 · penal -2): [5,3] → 1 éxito
   AZ1 · area · O2 #3 esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ1 · area · O2 #3: 25 neto (0 AG, 25 PS) [PS 160/185 · AG 90/110] | desglose: agravado bruto 45 [fuego] − RS(fuego) 20
   Fénix ataca a AZ1 · basico · O2 #1 (AP, fuego, habilidad): 3 éxitos [dados(4): [5,5,6,2]]
   [Defensa AZ1 · basico · O2 #1] esquivar (pool 2 · desv -1 · penal -2): [4,1] → 1 éxito
   AZ1 · basico · O2 #1 esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ1 · basico · O2 #1: 25 neto (0 AG, 25 PS) [PS 160/185 · AG 90/110] | desglose: agravado bruto 45 [fuego] − RS(fuego) 20
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · controlador · O2 #4 (AS, cortante): 1 éxito [dados(2): [1,6] · penal -2]
   [Defensa AZ1 · controlador · O2 #4] contraataque (pool 2 · penal -2): [6,3] → 1 éxito
   Defensa contraataque de AZ1 · controlador · O2 #4 (1 vs 1): ataque anulado
   Choque de FUE: AZ1 · controlador · O2 #4 es derribado
   Fénix compra AA AS (−20 AG, 24 AG)
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · controlador · O2 #4 (AS, cortante): 0 éxitos [dados(2): [2,2] · penal -2]
   [Defensa AZ1 · controlador · O2 #4] contraataque (pool 2 · desv -1 · penal -2): [2,3] → 0 éxitos
   Defensa contraataque de AZ1 · controlador · O2 #4 (0 vs 0): ataque anulado
   Choque de FUE: AZ1 · controlador · O2 #4 es derribado
   [Fin turno Fénix] PS 248/350 · AG 24/120 · RC 8/10

── Turno — Cazador [PJ] · PS 318/320 · AG 16/160 · RC 4/7
   Cazador recupera 16 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · controlador · O2 #4: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · basico · O2 #1: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · basico · O2 #2: 0 daño (esquivar, restan 1)
   Cazador compra AA AS (−20 AG, 16 AG)
   AZ1 · controlador · O2 #4 reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · controlador · O2 #4 (AS, perforante): 1 éxito [dados(2): [3,5] · penal -2]
   AZ1 · controlador · O2 #4 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   [Defensa AZ1 · controlador · O2 #4] esquivar (pool 2 · desv -1 · penal -2 · penal -1 éxito): [1,1] → 0 éxitos
   Propagación de Arma libre curva (peso 6): AZ1 · basico · O2 #1 recibe 0 de daño
   → Impacto sobre AZ1 · controlador · O2 #4: 20 neto (0 AG, 20 PS) [PS 147/167 · AG 0/110] | desglose: critico bruto 40 [perforante] − RS(perforante) 20
   AZ1 · controlador · O2 #4 recibe daño a PS estando expuesto: +11 AG
   [EE] AZ1 · controlador · O2 #4: +3 carga(s) de Marca (3/6)
   [EE] AZ1 · controlador · O2 #4: +1 carga(s) de Marca (4/6)
   [Fin turno Cazador] PS 318/320 · AG 16/160 · RC 4/7

── Turno — Destructor [PJ] · PS 177/380 · AG 16/120 · RC 5/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (5/6)
   Destructor recupera 12 AG
   Destructor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · basico · O2 #1: 80 daño (esquivar, restan 2)
     · Zonal → AZ1 · basico · O2 #2: 70 daño (esquivar, restan 2)
     · Zonal → AZ1 · area · O2 #3: 20 daño (esquivar, restan 2)
   Destructor compra AA AS (−20 AG, 16 AG)
   AZ1 · controlador · O2 #4 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · controlador · O2 #4 (AS, perforante): 1 éxito [dados(2): [5,1] · penal -2]
   AZ1 · controlador · O2 #4 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ1 · controlador · O2 #4] esquivar (pool 2 · desv -1 · penal -2 · penal -1 éxito): [6,5] → 1 éxito
   Defensa esquivar de AZ1 · controlador · O2 #4 (1 vs 1): ataque anulado
   [Fin turno Destructor] PS 177/380 · AG 16/120 · RC 5/6

── Turno — AZ1 · controlador · O2 #4 [AZ] · PS 147/167 · AG 11/110 · RC 1/3
   AZ1 · controlador · O2 #4 se levanta
   AZ1 · controlador · O2 #4 recupera 11 AG
   AZ1 · controlador · O2 #4 +1 RC (1/3)
   AZ1 · controlador · O2 #4 ataca a Cazador (AP, psiquico): 3 éxitos [dados(4): [4,1,5,6]]
   Cazador queda Expuesto
   → Impacto sobre Cazador: 80 neto (16 AG, 64 PS) [PS 254/320 · AG 0/160] | desglose: agravado bruto 90 [psiquico] − RS(psiquico) 10
   Cazador recibe daño a PS estando expuesto: +16 AG
   → Acción Secundaria (AS):
   AZ1 · controlador · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · controlador · O2 #4 ataca a Cazador (AS, quimico): 0 éxitos [dados(2): [2,2] · desv -1 (targetting) · penal -2]
   AZ1 · controlador · O2 #4 no logra impactar (0 éxitos)
   [Fin turno AZ1 · controlador · O2 #4] PS 147/167 · AG 11/110 · RC 1/3 · Cargas: Marca 4

── Turno — AZ1 · area · O2 #3 [AZ] · PS 140/185 · AG 81/110 · RC 1/3
   AZ1 · area · O2 #3 recupera 11 AG
   AZ1 · area · O2 #3 +1 RC (1/3)
   Reacción Alas Doradas: Bloqueo Divino con Técnica
   AZ1 · area · O2 #3 ataca a Guardián (AP, contundente): 3 éxitos [dados(4): [5,5,4,1]]
   [Defensa Guardián] bloquear (pool 2 · penal -2): [2,6] → 1 éxito
   Guardián bloquea parcialmente (1 vs 3 → resta 1, entran 2)
   Guardián: una inmunidad consume el impacto (0 restantes)
   Cazador reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   AZ1 · area · O2 #3 ataca a Cazador (AP, cortante): 3 éxitos [dados(4): [5,5,4,1]]
   Cazador reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Cazador] esquivar (pool 3 · prof +1 · penal -2 · penal -1 éxito): [2,3,3] → 0 éxitos
   → Impacto sobre Cazador: 132 neto (0 AG, 132 PS) [PS 122/320 · AG 0/160] | desglose: critico bruto 162 [cortante] − RS(cortante) 30
   Cazador recibe daño a PS estando expuesto: +16 AG
   AZ1 · area · O2 #3 ataca a Fénix (AP, perforante): 3 éxitos [dados(4): [5,5,4,1]]
   [Defensa Fénix] rebatir (pool 2 · prof +1 · penal -2): [4,2] → 2 éxitos
   → Impacto sobre Fénix: 40 neto (0 AG, 40 PS) [PS 208/350 · AG 4/120] | desglose: agravado bruto 90 [perforante] − RS(perforante) 50
   → Acción Secundaria (AS):
   AZ1 · area · O2 #3 ataca con AS: −2 dados (4→2)
   AZ1 · area · O2 #3 ataca a Guardián (AS, electrico): 1 éxito [dados(2): [2,6] · penal -2]
   → Impacto sobre Guardián: 26 neto (26 AG, 0 PS) [PS 290/290 · AG 34/150] | desglose: basico bruto 36 [electrico] − RS(electrico) 10
   [Fin turno AZ1 · area · O2 #3] PS 140/185 · AG 81/110 · RC 1/3

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ1 · basico · O2 #1 (PS 80/185) → AZ1 · basico · O2 #2 (PS 90/185) → Guardián (PS 290/290) → Fénix (PS 208/350) → Cazador (PS 122/320) → Destructor (PS 177/380) → AZ1 · controlador · O2 #4 (PS 147/167) → AZ1 · area · O2 #3 (PS 140/185)

── Turno — AZ1 · basico · O2 #1 [AZ] · PS 80/185 · AG 61/110 · RC 3/3
   AZ1 · basico · O2 #1 +2 RC por daño a PS (3/3)
   AZ1 · basico · O2 #1 se levanta
   AZ1 · basico · O2 #1 recupera 11 AG
   AZ1 · basico · O2 #1 ataca a Destructor (AP, contundente): 0 éxitos [dados(4): [1,1,3,2] · desv -1 (targetting)]
   AZ1 · basico · O2 #1 no logra impactar (0 éxitos)
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #1 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #1 ataca a Destructor (AS, electrico): 2 éxitos [dados(2): [6,5] · desv -1 (targetting) · penal -2]
   Destructor queda Expuesto
   → Impacto sobre Destructor: 60 neto (16 AG, 44 PS) [PS 133/380 · AG 0/120] | desglose: agravado bruto 90 [electrico] − RS(electrico) 30
   Destructor recibe daño a PS estando expuesto: +12 AG
   [Fin turno AZ1 · basico · O2 #1] PS 80/185 · AG 61/110 · RC 3/3

── Turno — AZ1 · basico · O2 #2 [AZ] · PS 90/185 · AG 61/110 · RC 3/3
   AZ1 · basico · O2 #2 +1 RC por daño a PS (2/3)
   AZ1 · basico · O2 #2 se levanta
   AZ1 · basico · O2 #2 recupera 11 AG
   AZ1 · basico · O2 #2 +1 RC (3/3)
   AZ1 · basico · O2 #2 ataca a Fénix (AP, cortante): 1 éxito [dados(4): [1,1,1,4] · desv -1 (targetting)]
   → Impacto absorbido sobre Fénix (0 daño) | bruto 22 [cortante] − RS(cortante) 50
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #2 ataca a Fénix (AS, contundente): 1 éxito [dados(2): [3,6] · desv -1 (targetting) · penal -2]
   → Impacto absorbido sobre Fénix (0 daño) | bruto 22 [contundente] − RS(contundente) 30
   [Fin turno AZ1 · basico · O2 #2] PS 90/185 · AG 61/110 · RC 3/3

── Turno — Guardián [PJ] · PS 290/290 · AG 9/150 · RC 5/9
   Guardián +2 RC por ataques recibidos (Vanguardia) (9/9)
   Guardián recupera 15 AG
   Guardián gasta 1 RC en Bendición (queda 8/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 7/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   AZ1 · controlador · O2 #4 reacciona con AG insuficiente (11/20 AG → −1 éxito, queda Expuesto)
   Guardián ataca a AZ1 · controlador · O2 #4 (AP, arcano, habilidad): 2 éxitos [dados(4): [5,1,6,1]]
   AZ1 · controlador · O2 #4 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ1 · controlador · O2 #4] esquivar (pool 2 · penal -2 · penal -1 éxito): [4,5] → 1 éxito
   AZ1 · controlador · O2 #4 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ1 · controlador · O2 #4: 40 neto (0 AG, 40 PS) [PS 107/167 · AG 0/110] | desglose: critico bruto 60 [arcano] − RS(arcano) 20
   AZ1 · controlador · O2 #4 recibe daño a PS estando expuesto: +11 AG
   [EE] AZ1 · controlador · O2 #4: +1 carga(s) de Debilidad (1/6)
   Guardián compra AA AS (−20 AG, 29 AG)
   Guardián gasta 1 RC en Aleteo Majestuoso (queda 6/9 RC)
   Aleteo Majestuoso: Guardián entra en vuelo
   Aleteo Majestuoso: AZ1 · basico · O2 #2 derribado y empujado
   Aleteo Majestuoso: AZ1 · basico · O2 #1 derribado y empujado
   Guardián compra AA AS (−20 AG, 9 AG)
   Guardián gasta 1 RC en Fronteras del Edén (queda 5/9 RC)
   Destructor recupera 15 AG (Fronteras del Edén (réplica)) (27/120)
   Fronteras del Edén: replica 15 AG recuperados por Destructor
   [Fin turno Guardián] PS 290/290 · AG 9/150 · RC 5/9 · Vuelo

── Turno — Fénix [PJ] · PS 182/350 · AG 16/120 · RC 9/10
   Fénix +3 RC por daño infligido (Duelista) (10/10)
   Llamarada de Fénix: AZ1 · basico · O2 #1 sigue ardiendo (30 fuego)
   Fénix recupera 12 AG
   Fénix gasta 1 RC en Llamarada (queda 9/10 RC)
   Llamarada de Fénix: perfil 30/15/20
   Llamarada (Rojo): area persistente de fuego 30 hasta el siguiente turno
   Fénix ataca a AZ1 · basico · O2 #1 (AP, fuego, habilidad): 1 éxito [dados(4): [2,4,1,1]]
   [Defensa AZ1 · basico · O2 #1] esquivar (pool 2 · desv -1 · penal -2): [1,1] → 0 éxitos
   → Impacto sobre AZ1 · basico · O2 #1: 10 neto (0 AG, 10 PS) [PS 60/185 · AG 41/110] | desglose: basico bruto 30 [fuego] − RS(fuego) 20
   Fénix ataca a AZ1 · area · O2 #3 (AP, fuego, habilidad): 1 éxito [dados(4): [2,4,1,1]]
   [Defensa AZ1 · area · O2 #3] esquivar (pool 2 · penal -2): [2,4] → 1 éxito
   Defensa esquivar de AZ1 · area · O2 #3 (1 vs 1): ataque anulado
   Fénix ataca con AS: −2 dados (4→2)
   Fénix ataca a AZ1 · area · O2 #3 (AS, cortante): 1 éxito [dados(2): [2,4] · penal -2]
   [Defensa AZ1 · area · O2 #3] contraataque (pool 2 · penal -2): [6,3] → 1 éxito
   Defensa contraataque de AZ1 · area · O2 #3 (1 vs 1): ataque anulado
   Contraataque exitoso de AZ1 · area · O2 #3 (1 vs 1): impacta a Fénix sin reacción
   AZ1 · area · O2 #3 ataca a Fénix (contraataque, quimico): 1 éxito [dados(2): [6,3]]
   → Impacto sobre Fénix: 26 neto (0 AG, 26 PS) [PS 182/350 · AG 16/120] | desglose: basico bruto 36 [quimico] − RS(quimico) 10
   [Fin turno Fénix] PS 182/350 · AG 16/120 · RC 9/10 · TerrenoDif

── Turno — Cazador [PJ] · PS 122/320 · AG 12/160 · RC 4/7
   Cazador recupera 16 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · area · O2 #3: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · basico · O2 #1: 0 daño (esquivar, restan 1)
     · Zonal → AZ1 · basico · O2 #2: 0 daño (esquivar, restan 1)
   Cazador compra AA AS (−20 AG, 12 AG)
   AZ1 · area · O2 #3 reacciona con AG insuficiente (1/20 AG → −1 éxito, queda Expuesto)
   Cazador ataca con AS: −2 dados (4→2)
   Cazador ataca a AZ1 · area · O2 #3 (AS, perforante): 0 éxitos [dados(2): [1,3] · penal -2]
   AZ1 · area · O2 #3 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ1 · area · O2 #3] esquivar (pool 2 · penal -2 · penal -1 éxito): [4,3] → 0 éxitos
   Defensa esquivar de AZ1 · area · O2 #3 (0 vs 0): ataque anulado
   [Fin turno Cazador] PS 122/320 · AG 12/160 · RC 4/7 · TerrenoDif

── Turno — Destructor [PJ] · PS 133/380 · AG 19/120 · RC 6/6
   Destructor +2 RC por ataques recibidos (Vanguardia) (6/6)
   Destructor recupera 12 AG
   Destructor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
   Destructor compra AA AS (−20 AG, 19 AG)
   Destructor ataca con AS: −2 dados (4→2)
   Destructor ataca a AZ1 · area · O2 #3 (AS, perforante): 1 éxito [dados(2): [5,2] · penal -2]
   AZ1 · basico · O2 #1 queda Moribundo
   Propagación de Arma libre curva (peso 9): AZ1 · basico · O2 #1 recibe 80 de daño
   → Impacto sobre AZ1 · area · O2 #3: 100 neto (0 AG, 100 PS) [PS 40/185 · AG 0/110] | desglose: critico bruto 120 [perforante] − RS(perforante) 20
   AZ1 · area · O2 #3 recibe daño a PS estando expuesto: +11 AG
   [EE] AZ1 · area · O2 #3: +3 carga(s) de Vulnerabilidad (Herida) (3/6)
   [Fin turno Destructor] PS 133/380 · AG 19/120 · RC 6/6 · TerrenoDif

── Turno — AZ1 · controlador · O2 #4 [AZ] · PS 107/167 · AG 22/110 · RC 3/3
   AZ1 · controlador · O2 #4 +1 RC por daño a PS (2/3)
   AZ1 · controlador · O2 #4 recupera 11 AG
   AZ1 · controlador · O2 #4 +1 RC (3/3)
   AZ1 · controlador · O2 #4 ataca a Guardián (AP, psiquico): 1 éxito [dados(4): [1,1,4,2]]
   Guardián: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ1 · controlador · O2 #4 ataca con AS: −2 dados (4→2)
   AZ1 · controlador · O2 #4 ataca a Guardián (AS, contundente): 1 éxito [dados(2): [2,6] · penal -2]
   Guardián queda Expuesto
   → Impacto sobre Guardián: 26 neto (9 AG, 17 PS) [PS 273/290 · AG 0/150] | desglose: basico bruto 36 [contundente] − RS(contundente) 10
   Guardián recibe daño a PS estando expuesto: +15 AG
   [Fin turno AZ1 · controlador · O2 #4] PS 107/167 · AG 22/110 · RC 3/3 · Cargas: Marca 4, Debilidad 1

── Turno — AZ1 · area · O2 #3 [AZ] · PS 40/185 · AG 22/110 · RC 3/3
   AZ1 · area · O2 #3 +3 RC por daño a PS (3/3)
   AZ1 · area · O2 #3 recupera 11 AG
   AZ1 · area · O2 #3 ataca a Guardián (AP, contundente): 2 éxitos [dados(4): [1,4,3,5]]
   Guardián queda Expuesto
   → Impacto sobre Guardián: 80 neto (15 AG, 65 PS) [PS 208/290 · AG 0/150] | desglose: agravado bruto 90 [contundente] − RS(contundente) 10
   Guardián recibe daño a PS estando expuesto: +15 AG
   → Acción Secundaria (AS):
   AZ1 · area · O2 #3 ataca con AS: −2 dados (4→2)
   AZ1 · area · O2 #3 ataca a Guardián (AS, electrico): 1 éxito [dados(2): [6,1] · penal -2]
   Guardián queda Expuesto
   → Impacto sobre Guardián: 26 neto (15 AG, 11 PS) [PS 197/290 · AG 0/150] | desglose: basico bruto 36 [electrico] − RS(electrico) 10
   Guardián recibe daño a PS estando expuesto: +15 AG
   [Fin turno AZ1 · area · O2 #3] PS 40/185 · AG 22/110 · RC 3/3 · Cargas: Vulnerabilidad (Herida) 3

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: AZ1 · basico · O2 #2 (PS 90/185) → Guardián (PS 197/290) → Fénix (PS 182/350) → Cazador (PS 122/320) → Destructor (PS 133/380) → AZ1 · controlador · O2 #4 (PS 107/167) → AZ1 · area · O2 #3 (PS 40/185)

── Turno — AZ1 · basico · O2 #2 [AZ] · PS 90/185 · AG 52/110 · RC 3/3
   AZ1 · basico · O2 #2 se levanta
   AZ1 · basico · O2 #2 recupera 11 AG
   AZ1 · basico · O2 #2 desata habilidad de daño máximo (turno 3, perfil 61/92/122)
   AZ1 · basico · O2 #2 ataca a Guardián (AP, cortante, habilidad): 1 éxito [dados(4): [4,1,2,1]]
   → Impacto sobre Guardián: 41 neto (0 AG, 41 PS) [PS 156/290 · AG 15/150] | desglose: basico bruto 61 [cortante] − RS(cortante) 20
   Cazador reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   AZ1 · basico · O2 #2 ataca a Cazador (AP, contundente, habilidad): 1 éxito [dados(4): [4,1,2,1]]
   Cazador reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa Cazador] esquivar (pool 3 · prof +1 · penal -2 · penal -1 éxito): [4,4,2] → 2 éxitos
   Defensa esquivar de Cazador (2 vs 1): ataque anulado
   Fénix reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   AZ1 · basico · O2 #2 ataca a Fénix (AP, contundente, habilidad): 1 éxito [dados(4): [4,1,2,1]]
   Fénix reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Fénix] rebatir (pool 2 · prof +1 · penal -2 · penal -1 éxito): [3,1] → 0 éxitos
   → Impacto sobre Fénix: 153 neto (0 AG, 153 PS) [PS 29/350 · AG 0/120] | desglose: critico bruto 183 [contundente] − RS(contundente) 30
   Fénix recibe daño a PS estando expuesto: +12 AG
   AZ1 · basico · O2 #2 ataca a Destructor (AP, perforante, habilidad): 1 éxito [dados(4): [4,1,2,1]]
   → Impacto sobre Destructor: 21 neto (0 AG, 21 PS) [PS 112/380 · AG 19/120] | desglose: basico bruto 61 [perforante] − RS(perforante) 40
   → Acción Secundaria (AS):
   AZ1 · basico · O2 #2 ataca con AS: −2 dados (4→2)
   AZ1 · basico · O2 #2 ataca a Guardián (AS, perforante): 1 éxito [dados(2): [3,4] · desv -1 (targetting) · penal -2]
   → Impacto sobre Guardián: 2 neto (0 AG, 2 PS) [PS 154/290 · AG 15/150] | desglose: basico bruto 22 [perforante] − RS(perforante) 20
   [Fin turno AZ1 · basico · O2 #2] PS 90/185 · AG 52/110 · RC 3/3

── Turno — Guardián [PJ] · PS 154/290 · AG 10/150 · RC 6/9
   Guardián +3 RC por ataques recibidos (Vanguardia) (8/9)
   Guardián recupera 15 AG
   Guardián +1 RC (9/9)
   Guardián gasta 1 RC en Bendición (queda 8/9 RC)
   Bendición: Guardián +1 inmunidad(es) (1/3)
   Guardián gasta 1 RC en Esquirla Luminosa (queda 7/9 RC)
   Esquirla Luminosa de Guardián: perfil 40/15/20, debilidad 1
   Guardián ataca a AZ1 · basico · O2 #2 (AP, arcano, habilidad): 2 éxitos [dados(4): [4,5,1,1]]
   [Defensa AZ1 · basico · O2 #2] esquivar (pool 2 · penal -2): [2,6] → 1 éxito
   AZ1 · basico · O2 #2 esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre AZ1 · basico · O2 #2: 20 neto (0 AG, 20 PS) [PS 70/185 · AG 32/110] | desglose: basico bruto 40 [arcano] − RS(arcano) 20
   [EE] AZ1 · basico · O2 #2: +1 carga(s) de Debilidad (1/6)
   Guardián compra AA AS (−20 AG, 10 AG)
   Guardián gasta 1 RC en Fronteras del Edén (queda 6/9 RC)
   Fénix recupera 15 AG (Fronteras del Edén (réplica)) (27/120)
   Fronteras del Edén: replica 15 AG recuperados por Fénix
   [Fin turno Guardián] PS 154/290 · AG 10/150 · RC 6/9 · Vuelo

── Turno — Fénix [PJ] · PS 29/350 · AG 19/120 · RC 10/10
   Fénix +1 RC por daño infligido (Duelista) (10/10)
   Llamarada de Fénix: AZ1 · area · O2 #3 sigue ardiendo (30 fuego)
   Fénix recupera 12 AG
   Fénix ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · basico · O2 #2: 90 daño (esquivar, restan 3)
     · Zonal → AZ1 · controlador · O2 #4: 0 daño (esquivar, restan 3)
   Fénix compra AA AS (−10 AG, 29 AG)
   Fénix ejecuta Ataque Zonal (AS + 10 AG: primario + adyacente con éxitos restantes)
   [Fin turno Fénix] PS 29/350 · AG 19/120 · RC 10/10 · TerrenoDif

── Turno — Cazador [PJ] · PS 122/320 · AG 16/160 · RC 4/7
   Cazador recupera 16 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ1 · area · O2 #3: 0 daño (esquivar, restan 2)
     · Zonal → AZ1 · controlador · O2 #4: 110 daño (esquivar, restan 2)
   [Fin turno Cazador] PS 122/320 · AG 16/160 · RC 4/7 · TerrenoDif

── Turno — Destructor [PJ] · PS 112/380 · AG 31/120 · RC 6/6
   Destructor +1 RC por ataques recibidos (Vanguardia) (6/6)
   Destructor recupera 12 AG
   AZ1 · area · O2 #3 reacciona con AG insuficiente (2/20 AG → −1 éxito, queda Expuesto)
   Destructor ataca a AZ1 · area · O2 #3 (AP, perforante): 2 éxitos [dados(4): [4,6,2,3]]
   AZ1 · area · O2 #3 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ1 · area · O2 #3] esquivar (pool 2 · penal -2 · penal -1 éxito): [1,4] → 0 éxitos
   AZ1 · area · O2 #3 queda Moribundo
   AZ1 · area · O2 #3 cae (KO)
   → Impacto sobre AZ1 · area · O2 #3: 160 neto (0 AG, 160 PS) [PS -130/185 · AG 0/110] | desglose: critico bruto 180 [perforante] − RS(perforante) 20
   [EE] AZ1 · area · O2 #3: +3 carga(s) de Vulnerabilidad (Herida) (6/6)
   AZ1 · area · O2 #3 sufre Vulnerabilidad (Herida) (1 ciclo)
   [Fin turno Destructor] PS 112/380 · AG 31/120 · RC 6/6 · TerrenoDif

FIN CICLO 3
```

**Fin de la oleada 2:** ganador PJ · 3 ciclos · PJ vivos 4/4 · Enemigos vivos 0/4.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador | En pie | 122 / 320 | 16 / 160 | 4 / 7 | 650 | 226 | — | 6 |
| Fénix | En pie | 29 / 350 | 19 / 120 | 10 / 10 | 195 | 321 | Llamarada <br>(2 activaciones) | 6 |
| Guardián | En pie | 154 / 290 | 10 / 150 | 6 / 9 | 180 | 201 | Fronteras del Edén<br>Aleteo Majestuoso<br>Esquirla Luminosa<br>Alas Doradas<br>Bendición <br>(12 activaciones) | 2 |
| Destructor | En pie | 112 / 380 | 31 / 120 | 6 / 6 | 800 | 284 | Fuerza Colosal <br>(1 activaciones) | 2 |

**Bajas:** 0 PJ caído(s) de 4 · 8 enemigo(s) derrotado(s) de 8.

---

## Batalla 3 — 4v2 (Jefes) · Ánima 5 · Singular (1 oleada)

- **Formato:** 4 PJ vs 2 Jefes
- **Ánima:** 5 · **AZ:** AZ5 · FLAT_E AZ20 (PS 320 / AG 180 / RS 255 / Daño 315)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261510
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 4 (O1 4)
- **Variantes enemigas:** jefe

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Múltiple | Duelista | FUE 4 / TEC 6 / AGI 6 / CON 4 / VOL 6 / MEN 3 / CAR 3 | PS 320 / AG 160 / RS 190 / RC 8 / Carga 7 | A0 · E1 · asta W6 [2/6/1] (cortante) | Multiplicación |
| Segador | Vanguardia | FUE 4 / TEC 6 / AGI 6 / CON 3 / VOL 4 / MEN 6 / CAR 3 | PS 320 / AG 150 / RS 170 / RC 11 / Carga 7 | A1 · E0 · curva W6 [2/1/6] (cortante) | Sembrado<br>Forma Etérea<br>Granjero de Aura |
| Chamán | Duelista | FUE 5 / TEC 6 / AGI 3 / CON 6 / VOL 3 / MEN 3 / CAR 6 | PS 320 / AG 150 / RS 220 / RC 12 / Carga 8 | A6 · E1 · guardia W1 [2/2/2] (cortante) | Familiar Espiritual<br>Apoptosis<br>Aullido Profano |
| Destructor | Vanguardia | FUE 6 / TEC 6 / AGI 3 / CON 4 / VOL 4 / MEN 3 / CAR 6 | PS 470 / AG 120 / RS 260 / RC 7 / Carga 15 | A3 · E0 · curva W9 [4/4/4] (perforante) | Fuerza Colosal<br>Arremetida Imparable<br>Pisotón Sísmico |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| JEFE AZ5 · O1 #1 | 5 | jefe | 1410 | 540 | 260 | 80 | 180 | 6 | 206 | 206 | 18 |
| JEFE AZ5 · O1 #2 | 5 | jefe | 1410 | 540 | 260 | 80 | 180 | 6 | 165 | 315 | 18 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Múltiple (PS 320/320) → JEFE AZ5 · O1 #1 (PS 1410/1410) → Segador (PS 320/320) → JEFE AZ5 · O1 #2 (PS 1410/1410) → JEFE AZ5 · O1 #1 (PS 1410/1410) → Chamán (PS 320/320) → Destructor (PS 470/470) → JEFE AZ5 · O1 #2 (PS 1410/1410)

── Turno — Múltiple [PJ] · PS 293/320 · AG 100/160 · RC 3/8
   Múltiple recupera 16 AG
   Múltiple ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #1: 90 daño (esquivar, restan 3)
     · Zonal → JEFE AZ5 · O1 #2: 0 daño (esquivar, restan 3)
   Múltiple compra AA AP (−60 AG, 100 AG)
   Múltiple gasta 1 RC en Multiplicación (queda 3/8 RC)
   Multiplicación: Múltiple pasa a 5/5 presencias
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 4 éxitos [dados(4): [4,5,6,6] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [1,6,3,1] → 1 éxito
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #2: 90 neto (0 AG, 90 PS) [PS 1320/1410 · AG 480/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, cortante): 4 éxitos [dados(4): [6,6,5,4] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #1] contraataque (pool 4 · penal -2): [2,4,5,1] → 2 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #1: 90 neto (0 AG, 90 PS) [PS 1230/1410 · AG 480/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 3/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 2 éxitos [dados(4): [5,2,5,3] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [4,2,6,2] → 2 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #2 (2 vs 2): ataque anulado
   Contraataque exitoso de JEFE AZ5 · O1 #2 (2 vs 2): impacta a Múltiple sin reacción
   JEFE AZ5 · O1 #2 ataca a Múltiple (contraataque, arcano): 1 éxito [dados(4): [4,2,6,2]]
   Forma Trinaria: el golpe alcanza una copia de Múltiple; dano limitado a 27
   → Impacto sobre Múltiple: 27 neto (0 AG, 27 PS) [PS 293/320 · AG 100/160] | desglose: basico bruto 37 [arcano] − RS(arcano) 10
   Movimiento de Colmena: presencia 4/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 4 éxitos [dados(4): [4,4,6,6] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [6,2,6,5] → 3 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #2 (0 daño) | bruto 20 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 5/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   [Fin turno Múltiple] PS 293/320 · AG 100/160 · RC 3/8 · Presencias 5/Retratos 0

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 1230/1410 · AG 534/540 · RC 6/18
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 +6 RC (6/18)
   JEFE AZ5 · O1 #1 ataca a Chamán (AP, contundente): 1 éxito [dados(6): [2,1,1,5,2,1] · desv -1 (targetting)]
   [Defensa Chamán] contraataque (pool 4 · penal -2): [5,1,3,1] → 1 éxito
   Defensa contraataque de Chamán (1 vs 1): ataque anulado
   Choque de FUE: Chamán es derribado
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Chamán (AS, contundente): 2 éxitos [dados(4): [2,5,2,6] · desv -1 (targetting) · penal -2]
   [Defensa Chamán] contraataque (pool 4 · desv -1 · penal -2): [2,5,3,6] → 2 éxitos
   Defensa contraataque de Chamán (2 vs 2): ataque anulado
   Choque de FUE: Chamán es derribado
   [Fin turno JEFE AZ5 · O1 #1] PS 1230/1410 · AG 534/540 · RC 6/18

── Turno — Segador [PJ] · PS 320/320 · AG 130/150 · RC 6/11
   Segador recupera 15 AG
   Segador +1 RC (7/11)
   Segador gasta 1 RC en Sembrado (queda 6/11 RC)
   Sembrado: +3 Semilla(s) de Alma (brotarán al inicio del próximo turno)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador ataca a JEFE AZ5 · O1 #2 (AP, cortante): 3 éxitos [dados(6): [4,1,6,1,6,2]]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [5,2,5,5] → 3 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #2 (0 daño) | bruto 20 [cortante] − RS(cortante) 20
   Imbuido omitido: el golpe base no hizo daño real (+40 quimico)
   [EE] JEFE AZ5 · O1 #2: +1 carga(s) de Terror (1/18)
   Imbuido terror: EE no aplicada (el daño del imbuido se absorbió a 0)
   Segador compra AA AS (−20 AG, 130 AG)
   Segador ejecuta Ataque Zonal (AS + corte del Segador (zonal gratis): primario + adyacente con éxitos restantes)
   [Fin turno Segador] PS 320/320 · AG 130/150 · RC 6/11 · Semillas 3/Almas 0

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 1320/1410 · AG 414/540 · RC 7/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (1/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 +6 RC (7/18)
   JEFE AZ5 · O1 #2 ataca a Destructor (AP, quimico): 4 éxitos [dados(6): [3,4,5,1,6,4]]
   [Defensa Destructor] contraataque (pool 4 · penal -2): [1,5,3,3] → 1 éxito
   Destructor contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre Destructor: 62 neto (0 AG, 62 PS) [PS 408/470 · AG 80/120] | desglose: agravado bruto 92 [quimico] − RS(quimico) 30
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Destructor (AS, fuego): 2 éxitos [dados(4): [2,6,5,1] · penal -2]
   [Defensa Destructor] bloquear (pool 4 · penal -2): [1,6,2,3] → 1 éxito
   Destructor bloquea parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Destructor: 7 neto (0 AG, 7 PS) [PS 401/470 · AG 60/120] | desglose: basico bruto 37 [fuego] − RS(fuego) 30
   [Fin turno JEFE AZ5 · O1 #2] PS 1320/1410 · AG 414/540 · RC 7/18 · Cargas: Terror 1

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 1230/1410 · AG 540/540 · RC 12/18
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 +6 RC (12/18)
   JEFE AZ5 · O1 #1 ataca a Destructor (AP, contundente): 2 éxitos [dados(6): [4,2,1,3,5,2]]
   [Defensa Destructor] bloquear (pool 4 · penal -2): [4,2,3,3] → 1 éxito
   Destructor bloquea parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Destructor: 6 neto (6 AG, 0 PS) [PS 401/470 · AG 34/120] | desglose: basico bruto 46 [contundente] − RS(contundente) 40
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Destructor (AS, perforante): 4 éxitos [dados(4): [6,5,5,6] · penal -2]
   → Impacto sobre Destructor: 167 neto (0 AG, 167 PS) [PS 234/470 · AG 34/120] | desglose: critico bruto 207 [perforante] − RS(perforante) 40
   [Fin turno JEFE AZ5 · O1 #1] PS 1230/1410 · AG 540/540 · RC 12/18

── Turno — Chamán [PJ] · PS 320/320 · AG 68/150 · RC 2/12
   Chamán se levanta
   Chamán recupera 15 AG
   Chamán +2 RC (8/12)
   Chamán gasta 1 RC en Familiar Espiritual (queda 7/12 RC)
   Familiar Espiritual: Chamán invoca su familiar (6 inmunidades, 320 PS)
   Chamán gasta 2 RC en Tándem familiar (queda 5/12 RC)
   Tándem: el familiar golpea a JEFE AZ5 · O1 #2 (0 arcano)
   Chamán gasta 3 RC en Aullido Profano (queda 2/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #2 (AS, arcano, habilidad): 1 éxito [dados(4): [2,3,6,3] · penal -2]
   [Defensa JEFE AZ5 · O1 #2] esquivar (pool 3 · penal -2): [3,5,1] → 1 éxito
   JEFE AZ5 · O1 #2 esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #2: 20 neto (0 AG, 20 PS) [PS 1300/1410 · AG 354/540] | desglose: basico bruto 50 [arcano] − RS(arcano) 30
   [EE] JEFE AZ5 · O1 #2: +4 carga(s) de Fractura (4/18)
   [Fin turno Chamán] PS 320/320 · AG 68/150 · RC 2/12

── Turno — Destructor [PJ] · PS 234/470 · AG 46/120 · RC 6/7
   Destructor +2 RC por ataques recibidos (Vanguardia) (6/7)
   Destructor recupera 12 AG
   Destructor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #2: 10 daño (esquivar, restan 4)
     · Zonal → JEFE AZ5 · O1 #1: 150 daño (esquivar, restan 4)
   [Fin turno Destructor] PS 234/470 · AG 46/120 · RC 6/7

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 1290/1410 · AG 268/540 · RC 15/18
   JEFE AZ5 · O1 #2 +2 RC por daño a PS (9/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 +6 RC (15/18)
   JEFE AZ5 · O1 #2 ataca a Múltiple (AP, cortante): 0 éxitos [dados(6): [2,1,3,2,1,3] · desv -3 (targetting)]
   [Defensa Múltiple] desviar (pool 4 · vent +4 · penal -2): [4,5,3,6] → 3 éxitos
   Defensa desviar de Múltiple (3 vs 0): ataque anulado
   Desvío (+3 dif., 3 vs 0): JEFE AZ5 · O1 #2 pierde 60 AG
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Múltiple (AS, perforante): 0 éxitos [dados(4): [3,2,1,2] · desv -3 (targetting) · penal -2]
   [Defensa Múltiple] desviar (pool 4 · vent +4 · penal -2): [6,6,5,3] → 3 éxitos
   Defensa desviar de Múltiple (3 vs 0): ataque anulado
   Desvío (+3 dif., 3 vs 0): JEFE AZ5 · O1 #2 pierde 60 AG
   [Fin turno JEFE AZ5 · O1 #2] PS 1290/1410 · AG 268/540 · RC 15/18 · Cargas: Terror 1, Fractura 4

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Múltiple (PS 293/320) → JEFE AZ5 · O1 #1 (PS 1080/1410) → Segador (PS 320/320) → JEFE AZ5 · O1 #2 (PS 1290/1410) → JEFE AZ5 · O1 #1 (PS 1080/1410) → Chamán (PS 320/320) → Destructor (PS 234/470) → JEFE AZ5 · O1 #2 (PS 1290/1410)

── Turno — Múltiple [PJ] · PS 282/320 · AG 16/160 · RC 5/8
   Múltiple +2 RC por daño infligido (Duelista) (5/8)
   Múltiple recupera 16 AG
   Múltiple ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #2: 110 daño (esquivar, restan 6)
     · Zonal → JEFE AZ5 · O1 #1: 110 daño (esquivar, restan 6)
   Múltiple compra AA AP (−60 AG, 16 AG)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AP, cortante): 6 éxitos [dados(6): [6,6,6,6,5,6] · vent +4]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [2,2,2,6] → 1 éxito
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 6 → resta 1, entran 5)
   → Impacto sobre JEFE AZ5 · O1 #2: 110 neto (0 AG, 110 PS) [PS 1070/1410 · AG 208/540] | desglose: critico bruto 130 [cortante] − RS(cortante) 20
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 4 éxitos [dados(4): [6,5,6,5] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [1,6,2,2] → 1 éxito
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #2: 90 neto (0 AG, 90 PS) [PS 980/1410 · AG 168/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 3 éxitos [dados(4): [6,6,6,1] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [4,5,6,5] → 4 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #2 (4 vs 3): ataque anulado
   Contraataque exitoso de JEFE AZ5 · O1 #2 (4 vs 3): impacta a Múltiple sin reacción
   JEFE AZ5 · O1 #2 ataca a Múltiple (contraataque, psiquico): 1 éxito [dados(4): [4,5,6,5]]
   Forma Trinaria: el golpe alcanza una copia de Múltiple; dano limitado a 27
   Múltiple queda Expuesto
   → Impacto sobre Múltiple: 27 neto (16 AG, 11 PS) [PS 282/320 · AG 0/160] | desglose: basico bruto 37 [psiquico] − RS(psiquico) 10
   Múltiple recibe daño a PS estando expuesto: +16 AG
   Movimiento de Colmena: presencia 3/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 4 éxitos [dados(4): [4,5,5,5] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [4,4,3,4] → 3 éxitos
   JEFE AZ5 · O1 #2 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #2 (0 daño) | bruto 20 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 4/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 2 éxitos [dados(4): [4,3,6,1] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [1,2,5,3] → 1 éxito
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre JEFE AZ5 · O1 #2 (0 daño) | bruto 20 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 5/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   [Fin turno Múltiple] PS 282/320 · AG 16/160 · RC 5/8 · Presencias 5/Retratos 0

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 970/1410 · AG 540/540 · RC 18/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (13/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 +5 RC (18/18)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AP, arcano): 0 éxitos [dados(6): [1,1,3,1,2,3] · desv -3 (targetting)]
   JEFE AZ5 · O1 #1 no logra impactar (0 éxitos)
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AS, quimico): 0 éxitos [dados(4): [3,3,2,2] · desv -3 (targetting) · penal -2]
   JEFE AZ5 · O1 #1 no logra impactar (0 éxitos)
   [Fin turno JEFE AZ5 · O1 #1] PS 970/1410 · AG 540/540 · RC 18/18

── Turno — Segador [PJ] · PS 320/320 · AG 125/150 · RC 6/11
   Semillas de Alma brotan: +3 Alma(s) Brotada(s) (3/6)
   Segador recupera 15 AG
   Segador +1 RC (7/11)
   Segador gasta 1 RC en Sembrado (queda 6/11 RC)
   Sembrado: +3 Semilla(s) de Alma (brotarán al inicio del próximo turno)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador ataca a JEFE AZ5 · O1 #2 (AP, cortante): 4 éxitos [dados(6): [3,5,5,2,4,6]]
   [Defensa JEFE AZ5 · O1 #2] desviar (pool 4 · penal -2): [2,2,4,3] → 1 éxito
   Propagación de Arma libre curva (peso 6): JEFE AZ5 · O1 #1 recibe 115 de daño
   → Impacto sobre JEFE AZ5 · O1 #2: 135 neto (0 AG, 135 PS) [PS 845/1410 · AG 28/540] | desglose: critico bruto 155 [cortante] − RS(cortante) 20
   Imbuido: +40 quimico → neto 10 (RS 30)
   [EE] JEFE AZ5 · O1 #2: +4 carga(s) de Terror (5/18)
   [EE] JEFE AZ5 · O1 #2: +1 carga(s) de Terror (6/18)
   Segador compra AA AS (−20 AG, 125 AG)
   Segador ejecuta Ataque Zonal (AS + corte del Segador (zonal gratis): primario + adyacente con éxitos restantes)
   [Fin turno Segador] PS 320/320 · AG 125/150 · RC 6/11 · Semillas 3/Almas 3

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 835/1410 · AG 82/540 · RC 18/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (16/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 +2 RC (18/18)
   JEFE AZ5 · O1 #2 ataca a Chamán (AP, arcano): 3 éxitos [dados(6): [4,3,5,3,1,6]]
   [Defensa Chamán] contraataque (pool 4 · penal -2): [3,4,1,6] → 2 éxitos
   Chamán contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Chamán: 17 neto (0 AG, 17 PS) [PS 303/320 · AG 28/150] | desglose: basico bruto 37 [arcano] − RS(arcano) 20
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Chamán (AS, contundente): 0 éxitos [dados(4): [1,2,2,1] · desv -1 (targetting) · penal -2]
   JEFE AZ5 · O1 #2 no logra impactar (0 éxitos)
   [Fin turno JEFE AZ5 · O1 #2] PS 835/1410 · AG 82/540 · RC 18/18 · Cargas: Terror 6, Fractura 4

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 855/1410 · AG 540/540 · RC 18/18
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Segador (AP, contundente): 3 éxitos [dados(6): [3,5,3,4,1,5]]
   [Defensa Segador] esquivar (pool 4 · prof +1 · penal -2): [1,5,4,5] → 4 éxitos
   Defensa esquivar de Segador (4 vs 3): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ5 · O1 #1 (40%, +1 dif.)
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Segador (AS, contundente): 2 éxitos [dados(4): [6,1,1,5] · penal -2]
   [Defensa Segador] esquivar (pool 4 · prof +1 · penal -2): [3,3,3,4] → 2 éxitos
   Segador esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre Segador: 26 neto (26 AG, 0 PS) [PS 320/320 · AG 59/150] | desglose: basico bruto 46 [contundente] − RS(contundente) 20
   [Fin turno JEFE AZ5 · O1 #1] PS 855/1410 · AG 540/540 · RC 18/18

── Turno — Chamán [PJ] · PS 268/320 · AG 15/150 · RC 0/12
   Chamán +1 RC por daño infligido (Duelista) (3/12)
   Chamán recupera 15 AG
   Chamán +2 RC (5/12)
   Chamán gasta 3 RC en Aullido Profano (queda 2/12 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca a JEFE AZ5 · O1 #2 (AP, arcano, habilidad): 3 éxitos [dados(6): [6,4,1,1,2,6]]
   [Defensa JEFE AZ5 · O1 #2] esquivar (pool 3 · penal -2): [6,3,4] → 2 éxitos
   JEFE AZ5 · O1 #2 esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre JEFE AZ5 · O1 #2: 20 neto (0 AG, 20 PS) [PS 815/1410 · AG 62/540] | desglose: basico bruto 50 [arcano] − RS(arcano) 30
   [EE] JEFE AZ5 · O1 #2: +4 carga(s) de Fractura (8/18)
   Chamán ataca a JEFE AZ5 · O1 #1 (AP, arcano, habilidad): 3 éxitos [dados(6): [6,4,1,1,2,6]]
   [Defensa JEFE AZ5 · O1 #1] esquivar (pool 3 · penal -2): [6,6,5] → 3 éxitos
   Defensa esquivar de JEFE AZ5 · O1 #1 (3 vs 3): ataque anulado
   Chamán gasta 2 RC en Tándem familiar (queda 0/12 RC)
   Tándem: el familiar golpea a JEFE AZ5 · O1 #1 (10 arcano)
   Chamán cura 17 PS (Transfusión Anímica (aliado)) (320/320)
   Chamán ataca con AS: −2 dados (6→4)
   Chamán ataca a JEFE AZ5 · O1 #1 (AS, cortante): 0 éxitos [dados(4): [2,2,1,2] · penal -2]
   [Defensa JEFE AZ5 · O1 #1] contraataque (pool 4 · penal -2): [3,3,6,6] → 2 éxitos
   Defensa contraataque de JEFE AZ5 · O1 #1 (2 vs 0): ataque anulado
   Contraataque exitoso de JEFE AZ5 · O1 #1 (2 vs 0): impacta a Chamán sin reacción
   JEFE AZ5 · O1 #1 ataca a Chamán (contraataque, contundente): 2 éxitos [dados(4): [3,3,6,6]]
   Chamán queda Expuesto
   → Impacto sobre Chamán: 95 neto (43 AG, 52 PS) [PS 268/320 · AG 0/150] | desglose: agravado bruto 115 [contundente] − RS(contundente) 20
   Chamán recibe daño a PS estando expuesto: +15 AG
   [Fin turno Chamán] PS 268/320 · AG 15/150 · RC 0/12

── Turno — Destructor [PJ] · PS 234/470 · AG 18/120 · RC 3/7
   Destructor recupera 12 AG
   Destructor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #1: 70 daño (esquivar, restan 3)
     · Zonal → JEFE AZ5 · O1 #2: 10 daño (esquivar, restan 3)
   Destructor gasta 3 RC en Fuerza Colosal (queda 3/7 RC)
   Fuerza Colosal: +3 éxitos garantizados al próximo ataque
   Destructor compra AA AS (−20 AG, 38 AG)
   Destructor ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
   [Fin turno Destructor] PS 234/470 · AG 18/120 · RC 3/7

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 805/1410 · AG 96/540 · RC 18/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 ataca a Segador (AP, electrico): 3 éxitos [dados(6): [1,5,3,5,2,6]]
   [Defensa Segador] esquivar (pool 4 · prof +1 · penal -2): [2,1,4,5] → 3 éxitos
   Segador esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre Segador: 27 neto (27 AG, 0 PS) [PS 320/320 · AG 12/150] | desglose: basico bruto 37 [electrico] − RS(electrico) 10
   → Acción Secundaria (AS):
   Segador reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Segador (AS, cortante): 4 éxitos [dados(4): [5,6,5,6] · penal -2]
   Segador reacción con AG insuficiente: 4 → 3 éxitos (−1)
   [Defensa Segador] esquivar (pool 4 · prof +1 · penal -2 · penal -1 éxito): [6,1,4,5] → 3 éxitos
   Segador esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto sobre Segador: 70 neto (0 AG, 70 PS) [PS 250/320 · AG 0/150] | desglose: critico bruto 110 [cortante] − RS(cortante) 40
   Segador recibe daño a PS estando expuesto: +15 AG
   [Fin turno JEFE AZ5 · O1 #2] PS 805/1410 · AG 96/540 · RC 18/18 · Cargas: Terror 6, Fractura 8

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Múltiple (PS 282/320) → JEFE AZ5 · O1 #1 (PS 775/1410) → Segador (PS 250/320) → JEFE AZ5 · O1 #2 (PS 805/1410) → JEFE AZ5 · O1 #1 (PS 775/1410) → Chamán (PS 268/320) → Destructor (PS 234/470) → JEFE AZ5 · O1 #2 (PS 805/1410)

── Turno — Múltiple [PJ] · PS 282/320 · AG 32/160 · RC 7/8
   Múltiple +2 RC por daño infligido (Duelista) (7/8)
   Múltiple recupera 16 AG
   Múltiple ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #2: 110 daño (esquivar, restan 6)
     · Zonal → JEFE AZ5 · O1 #1: 110 daño (esquivar, restan 6)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 4 éxitos [dados(4): [5,4,6,6] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] contraataque (pool 4 · penal -2): [2,1,2,5] → 1 éxito
   JEFE AZ5 · O1 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre JEFE AZ5 · O1 #2: 90 neto (0 AG, 90 PS) [PS 605/1410 · AG 36/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 2/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, cortante): 4 éxitos [dados(4): [5,4,4,5] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #1] contraataque (pool 4 · penal -2): [4,1,6,1] → 2 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #1: 90 neto (0 AG, 90 PS) [PS 575/1410 · AG 360/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 3/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 4 éxitos [dados(4): [5,5,6,6] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] desviar (pool 4 · penal -2): [5,6,1,3] → 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #2: 110 neto (0 AG, 110 PS) [PS 495/1410 · AG 16/540] | desglose: critico bruto 130 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 4/5 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, cortante): 4 éxitos [dados(4): [4,6,5,6] · vent +4 · penal -2]
   [Defensa JEFE AZ5 · O1 #1] contraataque (pool 4 · penal -2): [3,4,2,5] → 2 éxitos
   JEFE AZ5 · O1 #1 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre JEFE AZ5 · O1 #1: 90 neto (0 AG, 90 PS) [PS 485/1410 · AG 320/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 5/5 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   [Fin turno Múltiple] PS 282/320 · AG 32/160 · RC 7/8 · Presencias 5/Retratos 0

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 485/1410 · AG 374/540 · RC 18/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Chamán (AP, electrico): 2 éxitos [dados(6): [5,1,1,2,5,2]]
   Chamán queda Expuesto
   → Impacto sobre Chamán: 95 neto (15 AG, 80 PS) [PS 188/320 · AG 0/150] | desglose: agravado bruto 115 [electrico] − RS(electrico) 20
   Chamán recibe daño a PS estando expuesto: +15 AG
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Chamán (AS, cortante): 0 éxitos [dados(4): [2,1,3,2] · desv -3 (targetting) · penal -2]
   JEFE AZ5 · O1 #1 no logra impactar (0 éxitos)
   [Fin turno JEFE AZ5 · O1 #1] PS 485/1410 · AG 374/540 · RC 18/18

── Turno — Segador [PJ] · PS 310/320 · AG 30/150 · RC 10/11
   Segador +3 RC por ataques recibidos (Vanguardia) (9/11)
   Semillas de Alma brotan: +3 Alma(s) Brotada(s) (6/6)
   Segador recupera 15 AG
   Segador +1 RC (10/11)
   Segador ejecuta Ataque Zonal (AP + corte del Segador (zonal gratis): primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #2: 135 daño (esquivar, restan 4)
     · Zonal → JEFE AZ5 · O1 #1: 15 daño (esquivar, restan 4)
   Segador ejecuta Ataque Zonal (AS + corte del Segador (zonal gratis): primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #1: 0 daño (esquivar, restan 1)
     · Zonal → JEFE AZ5 · O1 #2: 0 daño (esquivar, restan 1)
   [Fin turno Segador] PS 310/320 · AG 30/150 · RC 10/11 · Semillas 0/Almas 6

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 360/1410 · AG 88/540 · RC 18/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   JEFE AZ5 · O1 #2 ataca a Segador (AP, perforante, habilidad): 4 éxitos [dados(6): [6,6,1,5,1,5]]
   [Defensa Segador] esquivar (pool 4 · prof +1 · penal -2): [1,5,2,5] → 3 éxitos
   Segador esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto sobre Segador: 40 neto (0 AG, 40 PS) [PS 270/320 · AG 10/150] | desglose: basico bruto 70 [perforante] − RS(perforante) 30
   JEFE AZ5 · O1 #2 ataca a Destructor (AP, fuego, habilidad): 4 éxitos [dados(6): [6,6,1,5,1,5]]
   Destructor queda Moribundo
   → Impacto sobre Destructor: 285 neto (0 AG, 285 PS) [PS -51/470 · AG 0/120] | desglose: critico bruto 315 [fuego] − RS(fuego) 30
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Segador (AS, cortante): 3 éxitos [dados(4): [2,6,5,5] · penal -2]
   → Impacto sobre Segador: 52 neto (0 AG, 52 PS) [PS 218/320 · AG 10/150] | desglose: agravado bruto 92 [cortante] − RS(cortante) 40
   [Fin turno JEFE AZ5 · O1 #2] PS 360/1410 · AG 88/540 · RC 18/18 · Cargas: Terror 6, Fractura 8

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 470/1410 · AG 388/540 · RC 18/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Múltiple (AP, contundente): 1 éxito [dados(6): [3,3,4,3,3,3] · desv -1 (targetting)]
   Forma Trinaria: el golpe alcanza una copia de Múltiple; dano limitado a 16
   → Impacto sobre Múltiple: 16 neto (16 AG, 0 PS) [PS 282/320 · AG 16/160] | desglose: basico bruto 46 [contundente] − RS(contundente) 30
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AS, cortante): 3 éxitos [dados(4): [6,4,6,2] · desv -1 (targetting) · penal -2]
   Forma Trinaria: una presencia de Múltiple cae (4 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 85 neto (0 AG, 60 PS) [PS 222/320 · AG 16/160] | desglose: agravado bruto 115 [cortante] − RS(cortante) 30
   [Fin turno JEFE AZ5 · O1 #1] PS 470/1410 · AG 388/540 · RC 18/18

── Turno — Chamán [PJ] · PS 228/320 · AG 30/150 · RC 0/12
   Chamán +2 RC por daño infligido (Duelista) (2/12)
   Chamán recupera 15 AG
   Chamán +2 RC (4/12)
   Chamán gasta 1 RC en Apoptosis (queda 3/12 RC)
   Apoptosis: 1 éxitos → JEFE AZ5 · O1 #2 -1 desv. def, +1 vent. próximo ataque
   Chamán gasta 1 RC en Familiar Espiritual (queda 2/12 RC)
   Familiar Espiritual de Chamán: perfil 40/45/40
   Chamán ataca a JEFE AZ5 · O1 #1 (AP, arcano, habilidad): 3 éxitos [dados(6): [2,2,4,3,5,6] · vent +1]
   [Defensa JEFE AZ5 · O1 #1] desviar (pool 4 · penal -2): [3,3,5,6] → 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 55 neto (0 AG, 55 PS) [PS 415/1410 · AG 368/540] | desglose: agravado bruto 85 [arcano] − RS(arcano) 30
   Chamán gasta 2 RC en Tándem familiar (queda 0/12 RC)
   Tándem: el familiar golpea a JEFE AZ5 · O1 #1 (55 arcano)
   Chamán cura 40 PS (Transfusión Anímica (aliado)) (228/320)
   [Fin turno Chamán] PS 228/320 · AG 30/150 · RC 0/12

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 360/1410 · AG 142/540 · RC 18/18
   JEFE AZ5 · O1 #2 +3 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   Segador reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ5 · O1 #2 ataca a Segador (AP, perforante, habilidad): 4 éxitos [dados(6): [3,4,4,4,2,6] · desv -1 (targetting)]
   Segador reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa Segador] esquivar (pool 4 · prof +1 · penal -2 · penal -1 éxito): [2,1,6,3] → 1 éxito
   Segador esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   Segador queda Moribundo
   → Impacto sobre Segador: 285 neto (0 AG, 285 PS) [PS -67/320 · AG 0/150] | desglose: critico bruto 315 [perforante] − RS(perforante) 30
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Múltiple (AS, cortante): 0 éxitos [dados(4): [2,3,3,2] · desv -1 (targetting) · penal -2]
   JEFE AZ5 · O1 #2 no logra impactar (0 éxitos)
   [Fin turno JEFE AZ5 · O1 #2] PS 360/1410 · AG 142/540 · RC 18/18 · Cargas: Terror 6, Fractura 8

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Múltiple (PS 222/320) → JEFE AZ5 · O1 #1 (PS 360/1410) → JEFE AZ5 · O1 #2 (PS 360/1410) → JEFE AZ5 · O1 #1 (PS 360/1410) → Chamán (PS 228/320) → JEFE AZ5 · O1 #2 (PS 360/1410)

── Turno — Múltiple [PJ] · PS 222/320 · AG 0/160 · RC 8/8
   Múltiple +2 RC por daño infligido (Duelista) (8/8)
   Múltiple recupera 16 AG
   Múltiple ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ5 · O1 #1: 0 daño (esquivar, restan 3)
     · Zonal → JEFE AZ5 · O1 #2: 90 daño (esquivar, restan 3)
   Múltiple compra AA AS (−20 AG, 12 AG)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, cortante): 4 éxitos [dados(4): [4,5,5,4] · vent +3 · penal -2]
   [Defensa JEFE AZ5 · O1 #1] desviar (pool 4 · penal -2): [6,1,6,6] → 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 110 neto (0 AG, 110 PS) [PS 250/1410 · AG 308/540] | desglose: critico bruto 130 [cortante] − RS(cortante) 20
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 3 éxitos [dados(4): [6,5,5,3] · vent +3 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] desviar (pool 4 · penal -2): [4,6,3,2] → 2 éxitos
   → Impacto sobre JEFE AZ5 · O1 #2: 90 neto (0 AG, 90 PS) [PS 180/1410 · AG 102/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 2/4 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #1 (AS, cortante): 3 éxitos [dados(4): [6,6,5,3] · vent +3 · penal -2]
   [Defensa JEFE AZ5 · O1 #1] desviar (pool 4 · penal -2): [6,1,4,5] → 3 éxitos
   → Impacto sobre JEFE AZ5 · O1 #1: 90 neto (0 AG, 90 PS) [PS 160/1410 · AG 288/540] | desglose: agravado bruto 110 [cortante] − RS(cortante) 20
   Movimiento de Colmena: presencia 3/4 de Múltiple ataca a JEFE AZ5 · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (6→4)
   Múltiple ataca a JEFE AZ5 · O1 #2 (AS, cortante): 2 éxitos [dados(4): [5,5,1,1] · vent +3 · penal -2]
   [Defensa JEFE AZ5 · O1 #2] desviar (pool 4 · penal -2): [1,5,6,6] → 3 éxitos
   Defensa desviar de JEFE AZ5 · O1 #2 (3 vs 2): ataque anulado
   Desvío (+1 dif., 3 vs 2): Múltiple pierde 20 AG
   Movimiento de Colmena: presencia 4/4 de Múltiple ataca a JEFE AZ5 · O1 #2 (AS)
   [Fin turno Múltiple] PS 222/320 · AG 0/160 · RC 8/8 · Presencias 4/Retratos 0

── Turno — JEFE AZ5 · O1 #1 [AZ] · PS 160/1410 · AG 342/540 · RC 18/18
   JEFE AZ5 · O1 #1 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #1 recupera 54 AG
   JEFE AZ5 · O1 #1 ataca a Múltiple (AP, quimico): 5 éxitos [dados(6): [2,4,4,6,4,4] · desv -1 (targetting)]
   Forma Trinaria: el golpe alcanza el cuerpo original de Múltiple (187 de dano)
   → Impacto sobre Múltiple: 187 neto (0 AG, 187 PS) [PS 35/320 · AG 0/160] | desglose: critico bruto 207 [quimico] − RS(quimico) 20
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #1 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #1 ataca a Múltiple (AS, perforante): 3 éxitos [dados(4): [6,3,4,6] · desv -1 (targetting) · penal -2]
   Forma Trinaria: una presencia de Múltiple cae (3 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   Múltiple queda Moribundo
   → Impacto sobre Múltiple: 85 neto (0 AG, 60 PS) [PS -25/320 · AG 0/160] | desglose: agravado bruto 115 [perforante] − RS(perforante) 30
   [Fin turno JEFE AZ5 · O1 #1] PS 160/1410 · AG 342/540 · RC 18/18

── Turno — JEFE AZ5 · O1 #2 [AZ] · PS 180/1410 · AG 116/540 · RC 18/18
   JEFE AZ5 · O1 #2 +1 RC por daño a PS (18/18)
   JEFE AZ5 · O1 #2 recupera 54 AG
   JEFE AZ5 · O1 #2 desata habilidad de daño máximo (al borde de caer, perfil 70/105/140)
   JEFE AZ5 · O1 #2 ataca a Chamán (AP, cortante, habilidad): 2 éxitos [dados(6): [6,1,1,2,5,1]]
   → Impacto sobre Chamán: 135 neto (0 AG, 135 PS) [PS 93/320 · AG 30/150] | desglose: agravado bruto 175 [cortante] − RS(cortante) 40
   → Acción Secundaria (AS):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Chamán (AS, contundente): 3 éxitos [dados(4): [4,3,6,4] · penal -2]
   Chamán queda Expuesto
   → Impacto sobre Chamán: 72 neto (30 AG, 42 PS) [PS 51/320 · AG 0/150] | desglose: agravado bruto 92 [contundente] − RS(contundente) 20
   Chamán recibe daño a PS estando expuesto: +15 AG
   → Acción Adicional (−20 AG):
   JEFE AZ5 · O1 #2 ataca con AS: −2 dados (6→4)
   JEFE AZ5 · O1 #2 ataca a Chamán (AS, contundente): 3 éxitos [dados(4): [1,6,5,5] · penal -2]
   Chamán queda Expuesto
   Chamán queda Moribundo
   → Impacto sobre Chamán: 72 neto (15 AG, 57 PS) [PS -6/320 · AG 0/150] | desglose: agravado bruto 92 [contundente] − RS(contundente) 20
   [Fin turno JEFE AZ5 · O1 #2] PS 180/1410 · AG 116/540 · RC 18/18 · Cargas: Terror 6, Fractura 8

FIN CICLO 4
```

**Fin de la oleada 1:** ganador Enemigo · 4 ciclos · PJ vivos 0/4 · Enemigos vivos 2/2.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Múltiple | Caído | -25 / 320 | 0 / 160 | 8 / 8 | 1670 | 377 | Multiplicación <br>(1 activaciones) | 2 |
| Segador | Caído | -67 / 320 | 0 / 150 | 10 / 11 | 295 | 500 | Sembrado <br>(2 activaciones) | 6 |
| Chamán | Caído | -6 / 320 | 0 / 150 | 0 / 12 | 160 | 503 | Familiar Espiritual<br>Aullido Profano<br>Apoptosis <br>(5 activaciones) | 3 |
| Destructor | Caído | -51 / 470 | 0 / 120 | 3 / 7 | 240 | 527 | Fuerza Colosal <br>(1 activaciones) | 3 |

**Bajas:** 4 PJ caído(s) de 4 · 0 enemigo(s) derrotado(s) de 2.

---

## Batalla 4 — 4v4 · Ánima 5 · Singular (1 oleada)

- **Formato:** 4 PJ vs 4 AZ
- **Ánima:** 5 · **AZ:** AZ5 · FLAT_E AZ20 (PS 320 / AG 180 / RS 255 / Daño 315)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261604
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 4 (O1 4)
- **Variantes enemigas:** rango, basico, area, elemental

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Cronomante | Estratega | FUE 3 / TEC 6 / AGI 4 / CON 4 / VOL 6 / MEN 6 / CAR 3 | PS 290 / AG 160 / RS 80 / RC 13 / Carga 6 | A0 · E0 · guardia W6 [3/4/2] (contundente) | Bucle de Época<br>Oxidación<br>Aceleración<br>En Punto<br>Reloj de Bolsillo |
| Psiónico | Estratega | FUE 3 / TEC 6 / AGI 4 / CON 4 / VOL 6 / MEN 6 / CAR 3 | PS 260 / AG 180 / RS 50 / RC 13 / Carga 6 | A0 · E0 · guardia W6 [3/4/2] (cortante) | Potenciación Mental<br>Posesión de Chill<br>Gaslight Malo |
| Arquitecto | Vanguardia | FUE 6 / TEC 6 / AGI 4 / CON 4 / VOL 6 / MEN 3 / CAR 3 | PS 350 / AG 150 / RS 200 / RC 10 / Carga 15 | A3 · E3 · doble W3 [2/3/2] (perforante) | Creacion de Terreno<br>Remodelacion<br>Control de Propiedad |
| Aberrante | Duelista | FUE 4 / TEC 6 / AGI 6 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 440 / AG 140 / RS 150 / RC 10 / Carga 7 | A3 · E3 · marcial W0 [—] (contundente) | Pozo Aberrante<br>Depredación |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ5 · rango · O1 #1 | 5 | rango | 320 | 180 | 260 | 80 | 180 | 6 | 206 | 206 | 6 |
| AZ5 · basico · O1 #2 | 5 | basico | 320 | 180 | 260 | 80 | 180 | 6 | 165 | 315 | 6 |
| AZ5 · area · O1 #3 | 5 | area | 320 | 180 | 260 | 80 | 180 | 6 | 206 | 206 | 6 |
| AZ5 · elemental · O1 #4 | 5 | elemental | 320 | 180 | 260 | 80 | 180 | 6 | 124 | 394 | 6 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Arquitecto (PS 350/350) → Cronomante (PS 290/290) → Psiónico (PS 260/260) → AZ5 · area · O1 #3 (PS 320/320) → AZ5 · basico · O1 #2 (PS 320/320) → AZ5 · rango · O1 #1 (PS 320/320) → Aberrante (PS 440/440) → AZ5 · elemental · O1 #4 (PS 320/320)

── Turno — Arquitecto [PJ] · PS 350/350 · AG 150/150 · RC 6/10
   Arquitecto recupera 15 AG
   Arquitecto +1 RC (6/10)
   Arquitecto intenta flanquear a AZ5 · rango · O1 #1 (AS 48%): falla
   Arquitecto ataca a AZ5 · rango · O1 #1 (AP, perforante): 2 éxitos [dados(6): [2,2,2,5,3,4] · desv -1 (targetting)]
   [Defensa AZ5 · rango · O1 #1] contraataque (pool 4 · desv -1 · penal -2): [2,3,2,2] → 0 éxitos
   → Impacto sobre AZ5 · rango · O1 #1: 35 neto (0 AG, 35 PS) [PS 285/320 · AG 140/180] | desglose: agravado bruto 65 [perforante] − RS(perforante) 30
   [EE] AZ5 · rango · O1 #1: +2 carga(s) de Cansancio (2/6)
   [Fin turno Arquitecto] PS 350/350 · AG 150/150 · RC 6/10

── Turno — Cronomante [PJ] · PS 290/290 · AG 160/160 · RC 8/13
   Cronomante recupera 16 AG
   Cronomante +2 RC (9/13)
   Cronomante ataca a AZ5 · basico · O1 #2 (AP, contundente): 3 éxitos [dados(6): [2,4,6,3,2,6]]
   [Defensa AZ5 · basico · O1 #2] contraataque (pool 4 · penal -2): [4,2,2,6] → 2 éxitos
   AZ5 · basico · O1 #2 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre AZ5 · basico · O1 #2: 10 neto (10 AG, 0 PS) [PS 320/320 · AG 130/180] | desglose: basico bruto 30 [contundente] − RS(contundente) 20
   [EE] AZ5 · basico · O1 #2: +1 carga(s) de Parálisis (1/6)
   Cronomante gasta 1 RC en Oxidación (queda 8/13 RC)
   Oxidación de Cronomante: perfil 40/15/20, paralisis 2
   Cronomante ataca con AS: −2 dados (6→4)
   Cronomante ataca a AZ5 · basico · O1 #2 (AS, arcano, habilidad): 2 éxitos [dados(4): [4,3,5,1] · penal -2]
   [Defensa AZ5 · basico · O1 #2] contraataque (pool 4 · penal -2): [2,5,1,4] → 2 éxitos
   Defensa contraataque de AZ5 · basico · O1 #2 (2 vs 2): ataque anulado
   Choque de FUE: AZ5 · basico · O1 #2 es derribado
   [Fin turno Cronomante] PS 290/290 · AG 160/160 · RC 8/13

── Turno — Psiónico [PJ] · PS 260/260 · AG 160/180 · RC 9/13
   Psiónico recupera 18 AG
   Psiónico +2 RC (9/13)
   Psiónico ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #2: 0 daño (bloquear, restan 0)
   Psiónico compra AA AS (−20 AG, 160 AG)
   Psiónico ataca con AS: −2 dados (6→4)
   Psiónico ataca a AZ5 · basico · O1 #2 (AS, cortante): 3 éxitos [dados(4): [6,6,6,2] · penal -2]
   [Defensa AZ5 · basico · O1 #2] contraataque (pool 4 · desv -1 · penal -2): [6,1,4,2] → 2 éxitos
   AZ5 · basico · O1 #2 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre AZ5 · basico · O1 #2: 10 neto (0 AG, 10 PS) [PS 310/320 · AG 30/180] | desglose: basico bruto 30 [cortante] − RS(cortante) 20
   [EE] AZ5 · basico · O1 #2: +1 carga(s) de Rabia (1/6)
   [Fin turno Psiónico] PS 260/260 · AG 160/180 · RC 9/13

── Turno — AZ5 · area · O1 #3 [AZ] · PS 320/320 · AG 100/180 · RC 2/6
   AZ5 · area · O1 #3 recupera 18 AG
   AZ5 · area · O1 #3 +2 RC (2/6)
   AZ5 · area · O1 #3 ataca a Aberrante (AP, quimico): 0 éxitos [dados(6): [2,2,2,2,2,1]]
   [Defensa Aberrante] rebatir (pool 4 · prof +1 · penal -2): [3,3,6,6] → 3 éxitos
   Defensa rebatir de Aberrante (3 vs 0): ataque anulado
   Rebate (+3 dif., 3 vs 0): AZ5 · area · O1 #3 pierde 60 AG
   AZ5 · area · O1 #3 ataca a Arquitecto (AP, electrico): 0 éxitos [dados(6): [2,2,2,2,2,1]]
   [Defensa Arquitecto] rebatir (pool 2 · penal -2): [4,2] → 1 éxito
   Defensa rebatir de Arquitecto (1 vs 0): ataque anulado
   Rebate (+1 dif., 1 vs 0): AZ5 · area · O1 #3 pierde 20 AG
   → Acción Secundaria (AS):
   AZ5 · area · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #3 ataca a Aberrante (AS, electrico): 3 éxitos [dados(4): [5,3,6,6] · penal -2]
   [Defensa Aberrante] contraataque (pool 4 · penal -2): [5,1,4,2] → 2 éxitos
   Aberrante contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Aberrante: 26 neto (26 AG, 0 PS) [PS 440/440 · AG 54/140] | desglose: basico bruto 46 [electrico] − RS(electrico) 20
   [Fin turno AZ5 · area · O1 #3] PS 320/320 · AG 100/180 · RC 2/6

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 285/320 · AG 48/180 · RC 2/6
   AZ5 · basico · O1 #2 se levanta
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 +2 RC (2/6)
   AZ5 · basico · O1 #2 ataca a Arquitecto (AP, arcano): 2 éxitos [dados(6): [1,4,4,2,1,3] · desv -1 (targetting)]
   [Defensa Arquitecto] contraataque (pool 4 · prof +1 · penal -2): [4,2,5,6] → 4 éxitos
   Defensa contraataque de Arquitecto (4 vs 2): ataque anulado
   Contraataque exitoso de Arquitecto (4 vs 2): impacta a AZ5 · basico · O1 #2 sin reacción
   Arquitecto ataca a AZ5 · basico · O1 #2 (contraataque, perforante): 2 éxitos [dados(4): [4,2,5,6]]
   → Impacto sobre AZ5 · basico · O1 #2: 25 neto (0 AG, 25 PS) [PS 285/320 · AG 48/180] | desglose: agravado bruto 65 [perforante] − RS(perforante) 40
   [EE] AZ5 · basico · O1 #2: +2 carga(s) de Cansancio (2/6)
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Arquitecto (AS, perforante): 1 éxito [dados(4): [2,1,6,3] · desv -1 (targetting) · penal -2]
   [Defensa Arquitecto] contraataque (pool 4 · prof +1 · penal -2): [1,6,1,3] → 2 éxitos
   Defensa contraataque de Arquitecto (2 vs 1): ataque anulado
   Contraataque exitoso de Arquitecto (2 vs 1): impacta a AZ5 · basico · O1 #2 sin reacción
   Arquitecto ataca a AZ5 · basico · O1 #2 (contraataque, perforante): 1 éxito [dados(4): [1,6,1,3]]
   → Impacto absorbido sobre AZ5 · basico · O1 #2 (0 daño) | bruto 20 [perforante] − RS(perforante) 40
   [EE] AZ5 · basico · O1 #2: +1 carga(s) de Cansancio (3/6)
   [Fin turno AZ5 · basico · O1 #2] PS 285/320 · AG 48/180 · RC 2/6 · Cargas: Parálisis 1, Rabia 1, Cansancio 3

── Turno — AZ5 · rango · O1 #1 [AZ] · PS 285/320 · AG 58/180 · RC 2/6
   AZ5 · rango · O1 #1 recupera 18 AG
   AZ5 · rango · O1 #1 +2 RC (2/6)
   Psiónico gasta 1 RC en Interferencia Neural (queda 8/13 RC)
   AZ5 · rango · O1 #1 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #1 ataca a Psiónico (AP, cortante): 3 éxitos [dados(6): [5,5,5,6,1,1]]
   [Defensa Psiónico] desviar (pool 4 · prof +1 · penal -2): [4,5,5,1] → 4 éxitos
   Defensa desviar de Psiónico (4 vs 3): ataque anulado
   [EE] AZ5 · rango · O1 #1: +1 carga(s) de Rabia (1/6)
   Interferencia Neural: AZ5 · rango · O1 #1 recibe 20 psíquico y Rabia 1
   Desvío (+1 dif., 4 vs 3): AZ5 · rango · O1 #1 pierde 20 AG
   → Acción Secundaria (AS):
   Psiónico gasta 1 RC en Interferencia Neural (queda 7/13 RC)
   AZ5 · rango · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #1 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #1 ataca a Psiónico (AS, quimico): 0 éxitos [dados(4): [3,6,3,3] · penal -2]
   [Defensa Psiónico] desviar (pool 4 · prof +1 · penal -2): [5,6,3,6] → 4 éxitos
   Defensa desviar de Psiónico (4 vs 0): ataque anulado
   [EE] AZ5 · rango · O1 #1: +4 carga(s) de Rabia (5/6)
   Interferencia Neural: AZ5 · rango · O1 #1 recibe 20 psíquico y Rabia 4
   Desvío (+4 dif., 4 vs 0): AZ5 · rango · O1 #1 pierde 80 AG
   [Fin turno AZ5 · rango · O1 #1] PS 285/320 · AG 58/180 · RC 2/6 · Cargas: Cansancio 2, Rabia 5

── Turno — Aberrante [PJ] · PS 440/440 · AG 68/140 · RC 7/10
   Aberrante +1 RC por daño infligido (Duelista) (6/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (7/10)
   Aberrante ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · area · O1 #3: 65 daño (bloquear, restan 2)
     · Zonal → AZ5 · rango · O1 #1: 0 daño (bloquear, restan 1)
   [Fin turno Aberrante] PS 440/440 · AG 68/140 · RC 7/10

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 +2 RC (2/6)
   AZ5 · elemental · O1 #4 ataca a Arquitecto (AP, fuego): 4 éxitos [dados(6): [4,2,6,4,4,2]]
   Psiónico gasta 1 RC en Gaslight Bueno (reacción) (queda 6/13 RC)
   Gaslight Bueno: 104 de dano sobre Arquitecto se retrasan al inicio de su proximo turno
   → Impacto absorbido sobre Arquitecto (0 daño) | bruto 124 [fuego] − RS(fuego) 20
   AZ5 · elemental · O1 #4 ataca a Cronomante (AP, fuego): 4 éxitos [dados(6): [4,2,6,4,4,2]]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 7/13 RC)
   Reacción Bucle de Época de Cronomante ante AZ5 · elemental · O1 #4: repite defensa (1 → 1 éxitos vs 4)
   [Defensa Cronomante] esquivar (pool 2 · penal -2): [5,2] → 1 éxito
   Cronomante esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre Cronomante: 59 neto (0 AG, 59 PS) [PS 231/290 · AG 140/160] | desglose: agravado bruto 69 [fuego] − RS(fuego) 10
   AZ5 · elemental · O1 #4 ataca a Psiónico (AP, fuego): 4 éxitos [dados(6): [4,2,6,4,4,2]]
   [Defensa Psiónico] resistir (pool 4 · prof +1 · penal -2): [5,5,4,2] → 4 éxitos
   → Impacto sobre Psiónico: 114 neto (0 AG, 114 PS) [PS 146/260 · AG 100/180] | desglose: critico bruto 124 [fuego] − RS(fuego) 10
   AZ5 · elemental · O1 #4 ataca a Aberrante (AP, fuego): 4 éxitos [dados(6): [4,2,6,4,4,2]]
   → Impacto sobre Aberrante: 104 neto (0 AG, 104 PS) [PS 336/440 · AG 68/140] | desglose: critico bruto 124 [fuego] − RS(fuego) 20
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Arquitecto (AS, cortante): 2 éxitos [dados(4): [6,6,1,3] · penal -2]
   [Defensa Arquitecto] bloquear (pool 4 · penal -2): [4,5,4,3] → 3 éxitos
   Defensa bloquear de Arquitecto (3 vs 2): ataque anulado
   [Fin turno AZ5 · elemental · O1 #4] PS 320/320 · AG 180/180 · RC 2/6

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Arquitecto (PS 350/350) → Cronomante (PS 231/290) → Psiónico (PS 146/260) → AZ5 · area · O1 #3 (PS 320/320) → AZ5 · basico · O1 #2 (PS 285/320) → AZ5 · rango · O1 #1 (PS 285/320) → Aberrante (PS 336/440) → AZ5 · elemental · O1 #4 (PS 320/320)

── Turno — Arquitecto [PJ] · PS 246/350 · AG 45/150 · RC 10/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (9/10)
   Gaslight Bueno: 104 de dano diferido impactan a Arquitecto
   Arquitecto recupera 15 AG
   Arquitecto +1 RC (10/10)
   Arquitecto flanquea a AZ5 · area · O1 #3 (AS 48%): ¡retaguardia conseguida!
   AZ5 · area · O1 #3 reacciona con AG insuficiente (15/20 AG → −1 éxito, queda Expuesto)
   Arquitecto ataca a AZ5 · area · O1 #3 (AP, perforante): 4 éxitos (por la espalda: crítico asegurado) [dados(6): [3,5,6,5,1,4]]
   AZ5 · area · O1 #3 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ5 · area · O1 #3] desviar (pool 4 · desv -1 · penal -2 · penal -1 éxito): [3,2,4,6] → 1 éxito
   Arquitecto impacta por la espalda: crítico asegurado (4 éxitos)
   → Impacto sobre AZ5 · area · O1 #3: 65 neto (0 AG, 65 PS) [PS 255/320 · AG 0/180] | desglose: critico bruto 105 [perforante] − RS(perforante) 40
   AZ5 · area · O1 #3 recibe daño a PS estando expuesto: +18 AG
   [EE] AZ5 · area · O1 #3: +3 carga(s) de Cansancio (3/6)
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 6/13 RC)
   Bucle de Época (Cronomante): repite el ataque de Arquitecto conservando 4 éxitos
   AZ5 · area · O1 #3 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Arquitecto ataca a AZ5 · area · O1 #3 (AP, perforante): 4 éxitos (por la espalda: crítico asegurado) [dados(6): [3,5,6,5,1,4] · desv -3 (targetting)]
   AZ5 · area · O1 #3 reacción con AG insuficiente: 0 → 0 éxitos (−1)
   [Defensa AZ5 · area · O1 #3] desviar (pool 4 · desv -1 · penal -2 · penal -1 éxito): [2,3,1,1] → 0 éxitos
   Arquitecto impacta por la espalda: crítico asegurado (4 éxitos)
   → Impacto sobre AZ5 · area · O1 #3: 65 neto (0 AG, 65 PS) [PS 190/320 · AG 0/180] | desglose: critico bruto 105 [perforante] − RS(perforante) 40
   AZ5 · area · O1 #3 recibe daño a PS estando expuesto: +18 AG
   [EE] AZ5 · area · O1 #3: +3 carga(s) de Cansancio (6/6)
   AZ5 · area · O1 #3 sufre Cansancio (1 ciclo)
   [Fin turno Arquitecto] PS 246/350 · AG 45/150 · RC 10/10 · Flanqueando: AZ5 · area · O1 #3

── Turno — Cronomante [PJ] · PS 231/290 · AG 156/160 · RC 7/13
   Cronomante recupera 16 AG
   Cronomante +2 RC (8/13)
   Cronomante ataca a AZ5 · elemental · O1 #4 (AP, contundente): 4 éxitos [dados(6): [3,6,5,1,4,5]]
   [Defensa AZ5 · elemental · O1 #4] contraataque (pool 4 · penal -2): [5,1,3,1] → 1 éxito
   AZ5 · elemental · O1 #4 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ5 · elemental · O1 #4: 70 neto (70 AG, 0 PS) [PS 320/320 · AG 70/180] | desglose: agravado bruto 90 [contundente] − RS(contundente) 20
   [EE] AZ5 · elemental · O1 #4: +4 carga(s) de Parálisis (4/6)
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 7/13 RC)
   Bucle de Época (Cronomante): repite el ataque de Cronomante conservando 4 éxitos
   Cronomante ataca a AZ5 · elemental · O1 #4 (AP, contundente): 4 éxitos [dados(6): [3,6,5,1,4,5]]
   [Defensa AZ5 · elemental · O1 #4] contraataque (pool 4 · penal -2): [4,4,4,4] → 4 éxitos
   Defensa contraataque de AZ5 · elemental · O1 #4 (4 vs 4): ataque anulado
   Choque de FUE: Cronomante es derribado
   Cronomante ataca con AS: −2 dados (6→4)
   Cronomante ataca a AZ5 · elemental · O1 #4 (AS, contundente): 3 éxitos [dados(4): [6,4,5,1] · penal -2]
   [Defensa AZ5 · elemental · O1 #4] desviar (pool 4 · penal -2): [5,4,2,4] → 3 éxitos
   AZ5 · elemental · O1 #4 queda Expuesto
   → Impacto sobre AZ5 · elemental · O1 #4: 70 neto (10 AG, 60 PS) [PS 260/320 · AG 0/180] | desglose: agravado bruto 90 [contundente] − RS(contundente) 20
   AZ5 · elemental · O1 #4 recibe daño a PS estando expuesto: +18 AG
   [EE] AZ5 · elemental · O1 #4: +4 carga(s) de Parálisis (8/6)
   AZ5 · elemental · O1 #4 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   [Fin turno Cronomante] PS 231/290 · AG 156/160 · RC 7/13

── Turno — Psiónico [PJ] · PS 146/260 · AG 78/180 · RC 7/13
   Psiónico recupera 18 AG
   Psiónico +2 RC (8/13)
   Psiónico gasta 1 RC en Posesión de Chill (queda 7/13 RC)
   AZ5 · area · O1 #3 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Cronomante ataca con AS: −2 dados (6→4)
   Cronomante ataca a AZ5 · area · O1 #3 (AS, contundente, habilidad): 0 éxitos [dados(4): [3,3,1,2] · desv -3 (targetting) · penal -2]
   AZ5 · area · O1 #3 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ5 · area · O1 #3] desviar (pool 4 · penal -2 · penal -1 éxito): [2,4,3,4] → 1 éxito
   Defensa desviar de AZ5 · area · O1 #3 (1 vs 0): ataque anulado
   Desvío (+1 dif., 1 vs 0): Cronomante pierde 20 AG
   Posesión de Chill: Cronomante ataca gratis (AS) por Psiónico
   Psiónico ataca a AZ5 · rango · O1 #1 (AP, cortante): 3 éxitos [dados(6): [2,4,4,4,1,1] · desv -1 (targetting)]
   [Defensa AZ5 · rango · O1 #1] desviar (pool 4 · desv -1 · penal -2): [1,1,2,5] → 1 éxito
   → Impacto sobre AZ5 · rango · O1 #1: 80 neto (0 AG, 80 PS) [PS 205/320 · AG 18/180] | desglose: agravado bruto 90 [cortante] − RS(cortante) 10
   [EE] AZ5 · rango · O1 #1: +2 carga(s) de Rabia (7/6)
   AZ5 · rango · O1 #1 sufre Rabia (1 ciclo)
   Psiónico compra AA AS (−20 AG, 98 AG)
   Psiónico ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #2: 70 daño (bloquear, restan 3)
     · Zonal → AZ5 · area · O1 #3: 110 daño (sin, restan 3)
   [Fin turno Psiónico] PS 146/260 · AG 78/180 · RC 7/13

── Turno — AZ5 · area · O1 #3 [AZ] · PS 80/320 · AG 18/180 · RC 4/6
   AZ5 · area · O1 #3 no recupera AG (Cansancio)
   AZ5 · area · O1 #3 +2 RC (4/6)
   AZ5 · area · O1 #3 ataca a Aberrante (AP, fuego): 3 éxitos [dados(6): [5,6,3,2,5,1]]
   [Defensa Aberrante] rebatir (pool 4 · prof +1 · penal -2): [6,3,3,5] → 3 éxitos
   Defensa rebatir de Aberrante (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · area · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · area · O1 #3 ataca a Aberrante (AS, perforante): 1 éxito [dados(4): [2,4,1,2] · penal -2]
   [Defensa Aberrante] rebatir (pool 4 · prof +1 · penal -2): [3,2,1,1] → 1 éxito
   Defensa rebatir de Aberrante (1 vs 1): ataque anulado
   Choque de FUE: Aberrante es derribado
   AZ5 · area · O1 #3 se recupera de Cansancio
   [Fin turno AZ5 · area · O1 #3] PS 80/320 · AG 18/180 · RC 4/6

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 215/320 · AG 36/180 · RC 4/6
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 +2 RC (4/6)
   AZ5 · basico · O1 #2 ataca a Cronomante (AP, quimico): 1 éxito [dados(6): [1,2,2,1,4,1] · desv -2 (targetting)]
   [Defensa Cronomante] contraataque (pool 4 · desv -1 · penal -2): [3,1,3,5] → 1 éxito
   Defensa contraataque de Cronomante (1 vs 1): ataque anulado
   Choque de FUE: Cronomante es derribado
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Cronomante (AS, contundente): 2 éxitos [dados(4): [5,1,3,5] · desv -2 (targetting) · penal -2]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 6/13 RC)
   Reacción Bucle de Época de Cronomante ante AZ5 · basico · O1 #2: repite defensa (1 → 2 éxitos vs 2)
   [Defensa Cronomante] contraataque (pool 4 · desv -1 · penal -2): [1,6,5,3] → 2 éxitos
   Defensa contraataque de Cronomante (2 vs 2): ataque anulado
   Contraataque exitoso de Cronomante (2 vs 2): impacta a AZ5 · basico · O1 #2 sin reacción
   Cronomante ataca a AZ5 · basico · O1 #2 (contraataque, contundente): 1 éxito [dados(4): [1,6,5,3]]
   → Impacto sobre AZ5 · basico · O1 #2: 10 neto (10 AG, 0 PS) [PS 215/320 · AG 36/180] | desglose: basico bruto 30 [contundente] − RS(contundente) 20
   [EE] AZ5 · basico · O1 #2: +3 carga(s) de Parálisis (4/6)
   [Fin turno AZ5 · basico · O1 #2] PS 215/320 · AG 36/180 · RC 4/6 · Cargas: Parálisis 4, Rabia 1, Cansancio 3

── Turno — AZ5 · rango · O1 #1 [AZ] · PS 205/320 · AG 36/180 · RC 4/6
   AZ5 · rango · O1 #1 recupera 18 AG
   AZ5 · rango · O1 #1 +2 RC (4/6)
   AZ5 · rango · O1 #1 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #1 ataca a Aberrante (AP, contundente): 2 éxitos [dados(6): [6,2,4,2,6,3]]
   Psiónico gasta 1 RC en Gaslight Bueno (reacción) (queda 6/13 RC)
   Gaslight Bueno: 95 de dano sobre Aberrante se retrasan al inicio de su proximo turno
   → Impacto absorbido sobre Aberrante (0 daño) | bruto 115 [contundente] − RS(contundente) 20
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #1 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #1 ataca a Aberrante (AS, contundente): 2 éxitos [dados(4): [5,5,4,2] · penal -2]
   Aberrante queda Expuesto
   → Impacto sobre Aberrante: 95 neto (28 AG, 67 PS) [PS 269/440 · AG 0/140] | desglose: agravado bruto 115 [contundente] − RS(contundente) 20
   Aberrante recibe daño a PS estando expuesto: +14 AG
   AZ5 · rango · O1 #1 se recupera de Rabia
   [Fin turno AZ5 · rango · O1 #1] PS 205/320 · AG 36/180 · RC 4/6 · Cargas: Cansancio 2

── Turno — Aberrante [PJ] · PS 174/440 · AG 28/140 · RC 9/10
   Aberrante +1 RC por daño infligido (Duelista) (8/10)
   Gaslight Bueno: 95 de dano diferido impactan a Aberrante
   Aberrante se levanta
   Aberrante recupera 14 AG
   Aberrante +1 RC (9/10)
   Aberrante ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · elemental · O1 #4: 105 daño (bloquear, restan 2)
     · Zonal → AZ5 · area · O1 #3: 105 daño (bloquear, restan 2)
   [Fin turno Aberrante] PS 174/440 · AG 28/140 · RC 9/10

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 155/320 · AG 36/180 · RC 6/6
   AZ5 · elemental · O1 #4 +3 RC por daño a PS (5/6)
   AZ5 · elemental · O1 #4 se levanta
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 +1 RC (6/6)
   AZ5 · elemental · O1 #4 ataca a Arquitecto (AP, fuego): 4 éxitos [dados(6): [4,1,6,3,4,6]]
   [Defensa Arquitecto] esquivar (pool 2 · penal -2): [1,3] → 0 éxitos
   → Impacto sobre Arquitecto: 104 neto (0 AG, 104 PS) [PS 142/350 · AG 25/150] | desglose: critico bruto 124 [fuego] − RS(fuego) 20
   AZ5 · elemental · O1 #4 ataca a Cronomante (AP, fuego): 4 éxitos [dados(6): [4,1,6,3,4,6]]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 5/13 RC)
   Reacción Bucle de Época de Cronomante ante AZ5 · elemental · O1 #4: repite defensa (0 → 0 éxitos vs 4)
   [Defensa Cronomante] esquivar (pool 2 · desv -1 · penal -2): [1,1] → 0 éxitos
   → Impacto sobre Cronomante: 114 neto (0 AG, 114 PS) [PS 117/290 · AG 36/160] | desglose: critico bruto 124 [fuego] − RS(fuego) 10
   AZ5 · elemental · O1 #4 ataca a Psiónico (AP, fuego): 4 éxitos [dados(6): [4,1,6,3,4,6]]
   [Defensa Psiónico] resistir (pool 4 · prof +1 · penal -2): [5,6,5,2] → 4 éxitos
   → Impacto sobre Psiónico: 114 neto (0 AG, 114 PS) [PS 32/260 · AG 58/180] | desglose: critico bruto 124 [fuego] − RS(fuego) 10
   AZ5 · elemental · O1 #4 ataca a Aberrante (AP, fuego): 4 éxitos [dados(6): [4,1,6,3,4,6]]
   → Impacto sobre Aberrante: 104 neto (0 AG, 104 PS) [PS 70/440 · AG 28/140] | desglose: critico bruto 124 [fuego] − RS(fuego) 20
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Arquitecto (AS, contundente): 2 éxitos [dados(4): [2,1,6,5] · penal -2]
   [Defensa Arquitecto] bloquear (pool 4 · penal -2): [3,4,1,1] → 1 éxito
   Arquitecto bloquea parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre Arquitecto (0 daño) | bruto 28 [contundente] − RS(contundente) 30
   AZ5 · elemental · O1 #4 se recupera de Parálisis
   [Fin turno AZ5 · elemental · O1 #4] PS 155/320 · AG 36/180 · RC 6/6

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Arquitecto (PS 142/350) → Cronomante (PS 117/290) → Psiónico (PS 32/260) → AZ5 · basico · O1 #2 (PS 215/320) → AZ5 · rango · O1 #1 (PS 205/320) → Aberrante (PS 70/440) → AZ5 · elemental · O1 #4 (PS 155/320)

── Turno — Arquitecto [PJ] · PS 142/350 · AG 20/150 · RC 10/10
   Arquitecto +2 RC por ataques recibidos (Vanguardia) (10/10)
   Arquitecto recupera 15 AG
   Arquitecto ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #2: 65 daño (bloquear, restan 4)
     · Zonal → AZ5 · elemental · O1 #4: 25 daño (bloquear, restan 3)
   [Fin turno Arquitecto] PS 142/350 · AG 20/150 · RC 10/10

── Turno — Cronomante [PJ] · PS 117/290 · AG 32/160 · RC 6/13
   Cronomante se levanta
   Cronomante recupera 16 AG
   Cronomante +2 RC (7/13)
   Cronomante gasta 1 RC en En Punto (queda 6/13 RC)
   En Punto: +2 contador de iniciativa a Psiónico (2)
   Psiónico cura 60 PS (En Punto (AP)) (92/260)
   Cronomante ataca a AZ5 · rango · O1 #1 (AP, contundente): 1 éxito [dados(6): [2,2,5,3,1,2] · desv -1 (targetting)]
   [Defensa AZ5 · rango · O1 #1] desviar (pool 4 · desv -1 · penal -2): [2,1,6,5] → 2 éxitos
   Defensa desviar de AZ5 · rango · O1 #1 (2 vs 1): ataque anulado
   Desvío (+1 dif., 2 vs 1): Cronomante pierde 20 AG
   [Fin turno Cronomante] PS 117/290 · AG 32/160 · RC 6/13

── Turno — Psiónico [PJ] · PS 92/260 · AG 16/180 · RC 4/13
   Psiónico recupera 18 AG
   Psiónico +2 RC (8/13)
   Psiónico ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · rango · O1 #1: 60 daño (bloquear, restan 1)
     · Zonal → AZ5 · elemental · O1 #4: 50 daño (bloquear, restan 1)
   Psiónico compra AA AP (−60 AG, 16 AG)
   Psiónico gasta 1 RC en Posesión de Chill (queda 7/13 RC)
   Psiónico gasta 3 RC en Posesión de Chill -> Reloj de Bolsillo (queda 4/13 RC)
   Cronomante gasta 3 RC en Reloj de Bolsillo (queda 3/13 RC)
   Reloj de Bolsillo: 1 reloj(es) programado(s) sobre AZ5 · elemental · O1 #4
   Posesión de Chill: Cronomante lanza Reloj de Bolsillo pagando 3 RC del Psionico
   [Fin turno Psiónico] PS 92/260 · AG 16/180 · RC 4/13

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 150/320 · AG 34/180 · RC 6/6
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 +2 RC (6/6)
   AZ5 · basico · O1 #2 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   AZ5 · basico · O1 #2 ataca a Arquitecto (AP, contundente, habilidad): 5 éxitos [dados(6): [4,6,5,4,5,3]]
   Psiónico gasta 1 RC en Gaslight Bueno (reacción) (queda 3/13 RC)
   Gaslight Bueno: 285 de dano sobre Arquitecto se retrasan al inicio de su proximo turno
   → Impacto absorbido sobre Arquitecto (0 daño) | bruto 315 [contundente] − RS(contundente) 30
   AZ5 · basico · O1 #2 ataca a Cronomante (AP, arcano, habilidad): 5 éxitos [dados(6): [4,6,5,4,5,3]]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 5/13 RC)
   Reacción Bucle de Época de Cronomante ante AZ5 · basico · O1 #2: repite defensa (1 → 2 éxitos vs 5)
   [Defensa Cronomante] esquivar (pool 2 · penal -2): [5,4] → 2 éxitos
   Cronomante esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   Cronomante queda Moribundo
   → Impacto sobre Cronomante: 175 neto (0 AG, 175 PS) [PS -58/290 · AG 0/160] | desglose: agravado bruto 175 [arcano] − RS(arcano) 0
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Arquitecto (AS, psiquico): 3 éxitos [dados(4): [5,4,3,6] · penal -2]
   Arquitecto queda Expuesto
   → Impacto sobre Arquitecto: 82 neto (20 AG, 62 PS) [PS 80/350 · AG 0/150] | desglose: agravado bruto 92 [psiquico] − RS(psiquico) 10
   Arquitecto recibe daño a PS estando expuesto: +15 AG
   [Fin turno AZ5 · basico · O1 #2] PS 150/320 · AG 34/180 · RC 6/6 · Cargas: Parálisis 4, Rabia 1, Cansancio 3

── Turno — AZ5 · rango · O1 #1 [AZ] · PS 145/320 · AG 36/180 · RC 6/6
   AZ5 · rango · O1 #1 +1 RC por daño a PS (5/6)
   AZ5 · rango · O1 #1 recupera 18 AG
   AZ5 · rango · O1 #1 +1 RC (6/6)
   AZ5 · rango · O1 #1 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #1 ataca a Aberrante (AP, cortante): 3 éxitos [dados(6): [4,5,6,2,4,1]]
   Aberrante queda Moribundo
   → Impacto sobre Aberrante: 85 neto (0 AG, 85 PS) [PS -15/440 · AG 0/140] | desglose: agravado bruto 115 [cortante] − RS(cortante) 30
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #1 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #1 ataca a Arquitecto (AS, hielo): 1 éxito [dados(4): [2,5,1,5] · penal -2]
   → Impacto sobre Arquitecto: 26 neto (0 AG, 26 PS) [PS 54/350 · AG 15/150] | desglose: basico bruto 46 [hielo] − RS(hielo) 20
   [Fin turno AZ5 · rango · O1 #1] PS 145/320 · AG 36/180 · RC 6/6 · Cargas: Cansancio 2

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 80/320 · AG 36/180 · RC 6/6
   AZ5 · elemental · O1 #4 +4 RC por daño a PS (6/6)
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Arquitecto (AP, fuego): 3 éxitos [dados(6): [3,3,6,3,5,5]]
   → Impacto sobre Arquitecto: 49 neto (0 AG, 49 PS) [PS 5/350 · AG 15/150] | desglose: agravado bruto 69 [fuego] − RS(fuego) 20
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Arquitecto (AS, cortante): 0 éxitos [dados(4): [2,3,3,2] · desv -1 (targetting) · penal -2]
   AZ5 · elemental · O1 #4 no logra impactar (0 éxitos)
   [Fin turno AZ5 · elemental · O1 #4] PS 80/320 · AG 36/180 · RC 6/6

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Arquitecto (PS 5/350) → Psiónico (PS 92/260) → AZ5 · basico · O1 #2 (PS 150/320) → AZ5 · rango · O1 #1 (PS 145/320) → AZ5 · elemental · O1 #4 (PS 80/320)

── Turno — Arquitecto [PJ] · PS -280/350 · AG 15/150 · RC 10/10
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (10/10)
   Arquitecto queda Moribundo
   Arquitecto muere
   Gaslight Bueno: 285 de dano diferido impactan a Arquitecto
   Arquitecto recupera 15 AG
   [Fin turno Arquitecto] PS -280/350 · AG 15/150 · RC 10/10

── Turno — Psiónico [PJ] · PS 92/260 · AG 14/180 · RC 4/13
   Psiónico recupera 18 AG
   Psiónico +2 RC (5/13)
   Psiónico ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #2: 70 daño (bloquear, restan 2)
     · Zonal → AZ5 · rango · O1 #1: 20 daño (bloquear, restan 0)
   Psiónico compra AA AS (−20 AG, 14 AG)
   Psiónico gasta 1 RC en Posesión de Chill (queda 4/13 RC)
   AZ5 · rango · O1 #1 reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   Cronomante ataca con AS: −2 dados (6→4)
   Cronomante ataca a AZ5 · rango · O1 #1 (AS, contundente, habilidad): 2 éxitos [dados(4): [6,3,5,1] · desv -1 (targetting) · penal -2]
   AZ5 · rango · O1 #1 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ5 · rango · O1 #1] desviar (pool 4 · desv -1 · penal -2 · penal -1 éxito): [2,4,2,5] → 1 éxito
   → Impacto sobre AZ5 · rango · O1 #1: 90 neto (0 AG, 90 PS) [PS 35/320 · AG 0/180] | desglose: critico bruto 130 [contundente] − RS(contundente) 40
   AZ5 · rango · O1 #1 recibe daño a PS estando expuesto: +18 AG
   Posesión de Chill: Cronomante ataca gratis (AS) por Psiónico
   [Fin turno Psiónico] PS 92/260 · AG 14/180 · RC 4/13

── Turno — AZ5 · basico · O1 #2 [AZ] · PS 80/320 · AG 32/180 · RC 6/6
   AZ5 · basico · O1 #2 +2 RC por daño a PS (6/6)
   AZ5 · basico · O1 #2 recupera 18 AG
   AZ5 · basico · O1 #2 desata habilidad de daño máximo (al borde de caer, perfil 70/105/140)
   Psiónico reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   Psiónico gasta 1 RC en Interferencia Neural (queda 3/13 RC)
   AZ5 · basico · O1 #2 ataca a Psiónico (AP, cortante, habilidad): 5 éxitos [dados(6): [4,3,4,5,6,6]]
   Psiónico reacción con AG insuficiente: 4 → 3 éxitos (−1)
   [Defensa Psiónico] desviar (pool 4 · prof +1 · penal -2 · penal -1 éxito): [4,4,2,4] → 3 éxitos
   Psiónico gasta 1 RC en Gaslight Bueno (reacción) (queda 2/13 RC)
   Gaslight Bueno: 305 de dano sobre Psiónico se retrasan al inicio de su proximo turno
   → Impacto absorbido sobre Psiónico (0 daño) | bruto 315 [cortante] − RS(cortante) 10
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #2 ataca a Psiónico (AS, cortante): 2 éxitos [dados(4): [3,5,6,1] · penal -2]
   Psiónico queda Moribundo
   → Impacto sobre Psiónico: 155 neto (0 AG, 155 PS) [PS -63/260 · AG 0/180] | desglose: critico bruto 165 [cortante] − RS(cortante) 10
   [Fin turno AZ5 · basico · O1 #2] PS 80/320 · AG 32/180 · RC 6/6 · Cargas: Parálisis 4, Rabia 1, Cansancio 3

FIN CICLO 4
```

**Fin de la oleada 1:** ganador Enemigo · 4 ciclos · PJ vivos 0/4 · Enemigos vivos 3/4.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cronomante | Caído | -58 / 290 | 0 / 160 | 5 / 13 | 250 | 348 | Reloj de Bolsillo<br>Bucle de Época<br>Oxidación<br>En Punto <br>(7 activaciones) | 11 |
| Psiónico | Caído | -63 / 260 | 0 / 180 | 2 / 13 | 470 | 383 | Interferencia Neural<br>Posesión de Chill<br>Gaslight Bueno <br>(9 activaciones) | 9 |
| Arquitecto | Caído | -280 / 350 | 15 / 150 | 10 / 10 | 280 | 650 | — | 6 |
| Aberrante | Caído | -15 / 440 | 0 / 140 | 9 / 10 | 275 | 509 | — | 4 |

**Bajas:** 4 PJ caído(s) de 4 · 1 enemigo(s) derrotado(s) de 4.

---

## Batalla 5 — 4v6 (Horda) · Ánima 5 · Singular (1 oleada)

- **Formato:** 4 PJ vs 6 Horda
- **Ánima:** 5 · **AZ:** AZ5 · FLAT_E AZ20 (PS 320 / AG 180 / RS 255 / Daño 315)
- **Estructura:** Singular (1 oleada)
- **Seed:** 20261706
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 10 (O1 10)
- **Variantes enemigas:** basico, controlador, rango, elemental, light

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Tormenta | Vanguardia | FUE 6 / TEC 6 / AGI 6 / CON 4 / VOL 4 / MEN 3 / CAR 3 | PS 350 / AG 150 / RS 120 / RC 12 / Carga 9 | A1 · E0 · precisa_cac W6 [1/5/3] (cortante) | Sobrecarga<br>Levitación<br>Canalización Magnética<br>Fulguración<br>Invocación Rayo |
| Aberrante | Duelista | FUE 4 / TEC 6 / AGI 6 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 440 / AG 140 / RS 150 / RC 10 / Carga 7 | A3 · E3 · marcial W0 [—] (contundente) | Pozo Aberrante<br>Depredación |
| Cazador | Estratega | FUE 4 / TEC 6 / AGI 6 / CON 4 / VOL 6 / MEN 3 / CAR 3 | PS 380 / AG 180 / RS 150 / RC 7 / Carga 7 | A1 · E0 · curva W6 [2/6/1] (perforante) | Fijar Objetivo<br>Visión Remota<br>Ataque Penetrante<br>Fuego de Apoyo |
| Velocista | Vanguardia | FUE 4 / TEC 6 / AGI 6 / CON 6 / VOL 4 / MEN 3 / CAR 3 | PS 380 / AG 190 / RS 120 / RC 7 / Carga 7 | A1 · E3 · curva W3 [1/2/4] (cortante) | Combinación Lumínica<br>Gancho<br>Flujo<br>Esquive Perfecto<br>Tag |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ5 · basico · O1 #1 | 5 | basico | 320 | 180 | 260 | 80 | 180 | 6 | 165 | 315 | 6 |
| AZ5 · controlador · O1 #2 | 5 | controlador | 288 | 180 | 260 | 80 | 180 | 6 | 206 | 206 | 6 |
| AZ5 · rango · O1 #3 | 5 | rango | 320 | 180 | 260 | 80 | 180 | 6 | 206 | 206 | 6 |
| AZ5 · elemental · O1 #4 | 5 | elemental | 320 | 180 | 260 | 80 | 180 | 6 | 124 | 394 | 6 |
| AZ5 · light · O1 #5 | 5 | light | 256 | 198 | 260 | 80 | 180 | 6 | 165 | 315 | 6 |
| AZ5 · basico · O1 #6 | 5 | basico | 320 | 180 | 260 | 80 | 180 | 6 | 206 | 206 | 6 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ5 · basico · O1 #1 (PS 320/320) → Cazador (PS 380/380) → AZ5 · elemental · O1 #4 (PS 320/320) → AZ5 · rango · O1 #3 (PS 320/320) → AZ5 · controlador · O1 #2 (PS 288/288) → AZ5 · basico · O1 #6 (PS 320/320) → Velocista (PS 380/380) → Aberrante (PS 440/440) → Tormenta (PS 350/350) → AZ5 · light · O1 #5 (PS 256/256)

── Turno — AZ5 · basico · O1 #1 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · basico · O1 #1 recupera 18 AG
   AZ5 · basico · O1 #1 +2 RC (2/6)
   AZ5 · basico · O1 #1 ataca a Cazador (AP, electrico): 3 éxitos [dados(6): [1,6,3,6,6,3] · desv -1 (targetting)]
   [Defensa Cazador] esquivar (pool 4 · prof +1 · penal -2): [4,3,2,4] → 3 éxitos
   Cazador esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre Cazador: 27 neto (27 AG, 0 PS) [PS 380/380 · AG 133/180] | desglose: basico bruto 37 [electrico] − RS(electrico) 10
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #1 ataca a Cazador (AS, electrico): 3 éxitos [dados(4): [4,5,3,6] · desv -1 (targetting) · penal -2]
   [Defensa Cazador] esquivar (pool 4 · prof +1 · penal -2): [1,3,6,6] → 3 éxitos
   Defensa esquivar de Cazador (3 vs 3): ataque anulado
   [Fin turno AZ5 · basico · O1 #1] PS 320/320 · AG 180/180 · RC 2/6

── Turno — Cazador [PJ] · PS 380/380 · AG 111/180 · RC 3/7
   Cazador recupera 18 AG
   Cazador gasta 1 RC en Fijar Objetivo (queda 3/7 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #1: 0 daño (bloquear, restan 0)
   Cazador compra AA AS (−20 AG, 111 AG)
   Cazador ataca con AS: −2 dados (6→4)
   Cazador ataca a AZ5 · basico · O1 #1 (AS, perforante): 4 éxitos [dados(4): [6,6,6,6] · penal -2]
   [Defensa AZ5 · basico · O1 #1] contraataque (pool 4 · penal -2): [2,2,3,4] → 1 éxito
   AZ5 · basico · O1 #1 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ5 · basico · O1 #1: 100 neto (0 AG, 100 PS) [PS 220/320 · AG 120/180] | desglose: critico bruto 130 [perforante] − RS(perforante) 30
   [EE] AZ5 · basico · O1 #1: +3 carga(s) de Marca (3/6)
   [EE] AZ5 · basico · O1 #1: +1 carga(s) de Marca (4/6)
   [Fin turno Cazador] PS 380/380 · AG 111/180 · RC 3/7

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 320/320 · AG 120/180 · RC 2/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 +2 RC (2/6)
   AZ5 · elemental · O1 #4 ataca a Aberrante (AP, fuego): 2 éxitos [dados(6): [1,4,1,2,1,5]]
   [Defensa Aberrante] resistir (pool 2 · prof +1 · penal -2): [3,4] → 2 éxitos
   Defensa resistir de Aberrante (2 vs 2): ataque anulado
   Choque de FUE: AZ5 · elemental · O1 #4 es derribado
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Aberrante (AS, hielo): 2 éxitos [dados(4): [2,5,5,1] · penal -2]
   [Defensa Aberrante] rebatir (pool 4 · prof +1 · penal -2): [5,6,5,4] → 5 éxitos
   Defensa rebatir de Aberrante (5 vs 2): ataque anulado
   Rebate (+3 dif., 5 vs 2): AZ5 · elemental · O1 #4 pierde 60 AG
   [Fin turno AZ5 · elemental · O1 #4] PS 320/320 · AG 120/180 · RC 2/6

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 +2 RC (2/6)
   AZ5 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Tormenta (AP, arcano): 3 éxitos [dados(6): [6,4,6,4,2,1]]
   [Defensa Tormenta] rebatir (pool 2 · penal -2): [1,2] → 0 éxitos
   → Impacto sobre Tormenta: 115 neto (0 AG, 115 PS) [PS 235/350 · AG 130/150] | desglose: agravado bruto 115 [arcano] − RS(arcano) 0
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Tormenta (AS, perforante): 0 éxitos [dados(4): [4,3,3,2] · penal -2]
   [Defensa Tormenta] rebatir (pool 2 · penal -2): [3,3] → 0 éxitos
   Defensa rebatir de Tormenta (0 vs 0): ataque anulado
   [Fin turno AZ5 · rango · O1 #3] PS 320/320 · AG 180/180 · RC 2/6

── Turno — AZ5 · controlador · O1 #2 [AZ] · PS 288/288 · AG 180/180 · RC 2/6
   AZ5 · controlador · O1 #2 recupera 18 AG
   AZ5 · controlador · O1 #2 +2 RC (2/6)
   AZ5 · controlador · O1 #2 ataca a Velocista (AP, psiquico): 2 éxitos [dados(6): [2,2,1,4,4,2] · desv -2 (targetting)]
   Velocista gasta 2 RC en Esquive Perfecto (reacción) (queda 2/7 RC)
   Reacción Esquive Perfecto (2 RC): nueva defensa 4 vs 2
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [3,6,2,1] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 1/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · controlador · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · controlador · O1 #2 ataca a Velocista (AS, contundente): 1 éxito [dados(4): [3,2,4,1] · desv -2 (targetting) · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,4,1,1] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · controlador · O1 #2] PS 288/288 · AG 180/180 · RC 2/6

── Turno — AZ5 · basico · O1 #6 [AZ] · PS 320/320 · AG 180/180 · RC 2/6
   AZ5 · basico · O1 #6 recupera 18 AG
   AZ5 · basico · O1 #6 +2 RC (2/6)
   AZ5 · basico · O1 #6 ataca a Cazador (AP, perforante): 1 éxito [dados(6): [1,2,2,4,3,1] · desv -1 (targetting)]
   → Impacto sobre Cazador: 16 neto (0 AG, 16 PS) [PS 364/380 · AG 111/180] | desglose: basico bruto 46 [perforante] − RS(perforante) 30
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #6 ataca a Cazador (AS, perforante): 0 éxitos [dados(4): [3,3,1,2] · desv -2 (targetting) · penal -2]
   AZ5 · basico · O1 #6 no logra impactar (0 éxitos)
   [Fin turno AZ5 · basico · O1 #6] PS 320/320 · AG 180/180 · RC 2/6

── Turno — Velocista [PJ] · PS 380/380 · AG 190/190 · RC 2/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista intenta flanquear a AZ5 · rango · O1 #3 (AP 42%): falla
   Velocista ataca con AS: −2 dados (6→4)
   Cazador gasta 1 RC en Fuego de Apoyo (reacción) (queda 2/7 RC)
   Fuego de Apoyo (Cazador): +1 desventaja(s) defensiva y +3 RdE al ataque de Velocista
   Velocista ataca a AZ5 · rango · O1 #3 (AS, cortante): 3 éxitos [dados(4): [6,6,4,3] · desv -1 (targetting) · penal -2]
   [Defensa AZ5 · rango · O1 #3] contraataque (pool 4 · desv -2 · penal -2): [3,3,2,6] → 1 éxito
   AZ5 · rango · O1 #3 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   Propagación de Arma libre curva (peso 3): AZ5 · basico · O1 #1 recibe 10 de daño
   → Impacto sobre AZ5 · rango · O1 #3: 20 neto (0 AG, 20 PS) [PS 300/320 · AG 140/180] | desglose: agravado bruto 40 [cortante] − RS(cortante) 20
   [EE] AZ5 · rango · O1 #3: +5 carga(s) de Marca (5/6)
   [Fin turno Velocista] PS 380/380 · AG 190/190 · RC 2/7 · TerrenoDif

── Turno — Aberrante [PJ] · PS 440/440 · AG 114/140 · RC 7/10
   Aberrante +1 RC por daño infligido (Duelista) (6/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (7/10)
   Aberrante ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · elemental · O1 #4: 10 daño (bloquear, restan 1)
     · Zonal → AZ5 · basico · O1 #1: 0 daño (bloquear, restan 1)
   [Fin turno Aberrante] PS 440/440 · AG 114/140 · RC 7/10 · TerrenoDif

── Turno — Tormenta [PJ] · PS 235/350 · AG 130/150 · RC 8/12
   Tormenta +2 RC por ataques recibidos (Vanguardia) (8/12)
   Tormenta recupera 15 AG
   Tormenta +2 RC (10/12)
   Tormenta gasta 1 RC en Canalización Magnética (queda 9/12 RC)
   Canalización Magnética: Refuerzo Estado +2
   Tormenta gasta 1 RC en Sobrecarga (queda 8/12 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +30 AG (−1 RC)
   Tormenta compra AA AS (−20 AG, 130 AG)
   Tormenta ataca a AZ5 · elemental · O1 #4 (AP, cortante): 5 éxitos [dados(6): [5,2,5,5,6,4]]
   [Defensa AZ5 · elemental · O1 #4] contraataque (pool 4 · desv -1 · penal -2): [4,4,3,3] → 2 éxitos
   AZ5 · elemental · O1 #4 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ5 · elemental · O1 #4: 55 neto (0 AG, 55 PS) [PS 265/320 · AG 50/180] | desglose: agravado bruto 85 [cortante] − RS(cortante) 30
   [EE] AZ5 · elemental · O1 #4: +4 carga(s) de Aturdimiento (4/6)
   Tormenta ataca con AS: −2 dados (6→4)
   Tormenta ataca a AZ5 · basico · O1 #6 (AS, cortante): 3 éxitos [dados(4): [4,4,4,3] · penal -2]
   [Defensa AZ5 · basico · O1 #6] contraataque (pool 4 · penal -2): [3,3,1,2] → 0 éxitos
   → Impacto sobre AZ5 · basico · O1 #6: 65 neto (0 AG, 65 PS) [PS 255/320 · AG 140/180] | desglose: agravado bruto 85 [cortante] − RS(cortante) 20
   [EE] AZ5 · basico · O1 #6: +2 carga(s) de Aturdimiento (2/6)
   [Fin turno Tormenta] PS 235/350 · AG 130/150 · RC 8/12 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 256/256 · AG 198/198 · RC 2/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 +2 RC (2/6)
   AZ5 · light · O1 #5 ataca a Velocista (AP, cortante): 2 éxitos [dados(6): [6,3,1,1,2,4] · desv -1 (targetting)]
   Velocista gasta 2 RC en Esquive Perfecto (reacción) (queda 0/7 RC)
   Reacción Esquive Perfecto (2 RC): nueva defensa 4 vs 2
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [4,5,2,1] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, cortante): 0 éxitos [dados(4): [3,1,3,2] · desv -1 (targetting) · penal -2]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [3,4,6,4] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (70%, +4 dif.)
   [Fin turno AZ5 · light · O1 #5] PS 256/256 · AG 198/198 · RC 2/6

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ5 · basico · O1 #1 (PS 210/320) → Cazador (PS 364/380) → AZ5 · elemental · O1 #4 (PS 265/320) → AZ5 · rango · O1 #3 (PS 300/320) → AZ5 · controlador · O1 #2 (PS 288/288) → AZ5 · basico · O1 #6 (PS 255/320) → Velocista (PS 380/380) → Aberrante (PS 440/440) → Tormenta (PS 235/350) → AZ5 · light · O1 #5 (PS 256/256)

── Turno — AZ5 · basico · O1 #1 [AZ] · PS 210/320 · AG 118/180 · RC 4/6
   AZ5 · basico · O1 #1 recupera 18 AG
   AZ5 · basico · O1 #1 +2 RC (4/6)
   AZ5 · basico · O1 #1 ataca a Aberrante (AP, psiquico): 4 éxitos [dados(6): [6,6,5,3,5,3]]
   [Defensa Aberrante] rebatir (pool 4 · prof +1 · penal -2): [3,6,3,1] → 2 éxitos
   Aberrante queda Expuesto
   → Impacto sobre Aberrante: 165 neto (94 AG, 71 PS) [PS 369/440 · AG 0/140] | desglose: critico bruto 165 [psiquico] − RS(psiquico) 0
   Aberrante recibe daño a PS estando expuesto: +14 AG
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #1 ataca a Aberrante (AS, contundente): 3 éxitos [dados(4): [6,6,6,3] · desv -1 (targetting) · penal -2]
   Aberrante queda Expuesto
   → Impacto sobre Aberrante: 72 neto (14 AG, 58 PS) [PS 311/440 · AG 0/140] | desglose: agravado bruto 92 [contundente] − RS(contundente) 20
   Aberrante recibe daño a PS estando expuesto: +14 AG
   [Fin turno AZ5 · basico · O1 #1] PS 210/320 · AG 118/180 · RC 4/6 · Cargas: Marca 4

── Turno — Cazador [PJ] · PS 364/380 · AG 89/180 · RC 2/7
   Cazador recupera 18 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · rango · O1 #3: 90 daño (bloquear, restan 5)
     · Zonal → AZ5 · basico · O1 #1: 100 daño (bloquear, restan 4)
     · Zonal → AZ5 · controlador · O1 #2: 100 daño (esquivar, restan 4)
   Cazador compra AA AS (−20 AG, 109 AG)
   Cazador ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · elemental · O1 #4: 110 daño (bloquear, restan 3)
     · Zonal → AZ5 · basico · O1 #1: 80 daño (bloquear, restan 2)
     · Zonal → AZ5 · controlador · O1 #2: 80 daño (esquivar, restan 2)
   [Fin turno Cazador] PS 364/380 · AG 89/180 · RC 2/7 · TerrenoDif

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 155/320 · AG 48/180 · RC 4/6
   AZ5 · elemental · O1 #4 se levanta
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 +2 RC (4/6)
   AZ5 · elemental · O1 #4 ataca a Cazador (AP, fuego): 5 éxitos [dados(6): [6,4,6,6,1,4]]
   [Defensa Cazador] esquivar (pool 4 · prof +1 · penal -2): [5,4,1,1] → 3 éxitos
   Cazador esquiva parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre Cazador: 49 neto (0 AG, 49 PS) [PS 315/380 · AG 69/180] | desglose: agravado bruto 69 [fuego] − RS(fuego) 20
   AZ5 · elemental · O1 #4 ataca a Tormenta (AP, fuego): 5 éxitos [dados(6): [6,4,6,6,1,4]]
   [Defensa Tormenta] esquivar (pool 4 · prof +1 · penal -2): [1,2,2,6] → 2 éxitos
   Tormenta esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre Tormenta: 49 neto (0 AG, 49 PS) [PS 186/350 · AG 110/150] | desglose: agravado bruto 69 [fuego] − RS(fuego) 20
   AZ5 · elemental · O1 #4 ataca a Aberrante (AP, fuego): 5 éxitos [dados(6): [6,4,6,6,1,4]]
   → Impacto sobre Aberrante: 104 neto (0 AG, 104 PS) [PS 207/440 · AG 14/140] | desglose: critico bruto 124 [fuego] − RS(fuego) 20
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 5 éxitos [dados(6): [6,4,6,6,1,4]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [4,4,6,5] → 5 éxitos
   Velocista esquiva parcialmente (5 vs 5 → resta 5, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · elemental · O1 #4 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Cazador (AS, contundente): 0 éxitos [dados(4): [2,1,3,2] · desv -1 (targetting) · penal -2]
   AZ5 · elemental · O1 #4 no logra impactar (0 éxitos)
   [Fin turno AZ5 · elemental · O1 #4] PS 155/320 · AG 48/180 · RC 4/6 · Cargas: Aturdimiento 4, Marca 1

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 210/320 · AG 118/180 · RC 5/6
   AZ5 · rango · O1 #3 +1 RC por daño a PS (3/6)
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 +2 RC (5/6)
   AZ5 · rango · O1 #3 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Tormenta (AP, cortante): 4 éxitos [dados(6): [5,4,6,3,4,6]]
   [Defensa Tormenta] rebatir (pool 2 · penal -2): [1,4] → 1 éxito
   → Impacto sobre Tormenta: 177 neto (0 AG, 177 PS) [PS 9/350 · AG 90/150] | desglose: critico bruto 207 [cortante] − RS(cortante) 30
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Tormenta (AS, contundente): 2 éxitos [dados(4): [4,1,4,5] · penal -2]
   [Defensa Tormenta] rebatir (pool 2 · penal -2): [4,5] → 2 éxitos
   Defensa rebatir de Tormenta (2 vs 2): ataque anulado
   → Acción Adicional (−20 AG):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Tormenta (AS, fuego): 3 éxitos [dados(4): [5,4,4,6] · penal -2]
   [Defensa Tormenta] rebatir (pool 2 · penal -2): [2,6] → 1 éxito
   Tormenta queda Moribundo
   → Impacto sobre Tormenta: 95 neto (0 AG, 95 PS) [PS -86/350 · AG 0/150] | desglose: agravado bruto 115 [fuego] − RS(fuego) 20
   AZ5 · rango · O1 #3 se recupera de Marca
   [Fin turno AZ5 · rango · O1 #3] PS 210/320 · AG 118/180 · RC 5/6

── Turno — AZ5 · controlador · O1 #2 [AZ] · PS 108/288 · AG 158/180 · RC 4/6
   AZ5 · controlador · O1 #2 recupera 18 AG
   AZ5 · controlador · O1 #2 +2 RC (4/6)
   AZ5 · controlador · O1 #2 ataca a Velocista (AP, psiquico): 5 éxitos [dados(6): [6,2,6,6,4,6]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [4,4,1,6] → 4 éxitos
   Velocista esquiva parcialmente (4 vs 5 → resta 4, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · controlador · O1 #2 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · controlador · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · controlador · O1 #2 ataca a Velocista (AS, perforante): 2 éxitos [dados(4): [1,3,4,6] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [2,6,4,4] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · controlador · O1 #2] PS 108/288 · AG 158/180 · RC 4/6 · Cargas: Marca 1

── Turno — AZ5 · basico · O1 #6 [AZ] · PS 255/320 · AG 158/180 · RC 5/6
   AZ5 · basico · O1 #6 +1 RC por daño a PS (3/6)
   AZ5 · basico · O1 #6 recupera 18 AG
   AZ5 · basico · O1 #6 +2 RC (5/6)
   AZ5 · basico · O1 #6 ataca a Aberrante (AP, quimico): 1 éxito [dados(6): [1,1,2,3,2,5] · desv -2 (targetting)]
   → Impacto sobre Aberrante: 26 neto (0 AG, 26 PS) [PS 181/440 · AG 14/140] | desglose: basico bruto 46 [quimico] − RS(quimico) 20
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #6 ataca a Aberrante (AS, cortante): 1 éxito [dados(4): [1,3,4,1] · desv -2 (targetting) · penal -2]
   → Impacto sobre Aberrante: 16 neto (0 AG, 16 PS) [PS 165/440 · AG 14/140] | desglose: basico bruto 46 [cortante] − RS(cortante) 30
   [Fin turno AZ5 · basico · O1 #6] PS 255/320 · AG 158/180 · RC 5/6 · Cargas: Aturdimiento 2

── Turno — Velocista [PJ] · PS 334/380 · AG 186/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Cazador gasta 1 RC en Fuego de Apoyo (reacción) (queda 1/7 RC)
   Fuego de Apoyo (Cazador): +2 desventaja(s) defensiva y +3 RdE al ataque de Velocista
   Velocista ataca a AZ5 · light · O1 #5 (AP, cortante, habilidad): 2 éxitos [dados(6): [4,3,1,4,1,3]]
   [Defensa AZ5 · light · O1 #5] contraataque (pool 4 · desv -2 · penal -2): [3,3,2,5] → 1 éxito
   AZ5 · light · O1 #5 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   Propagación de Arma libre curva (peso 3): AZ5 · basico · O1 #1 recibe 10 de daño
   → Impacto sobre AZ5 · light · O1 #5: 20 neto (0 AG, 20 PS) [PS 236/256 · AG 158/198] | desglose: basico bruto 30 [cortante] − RS(cortante) 10
   Velocista recupera 20 AG (Flujo (0 AG)) (186/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · basico · O1 #6 (AS, cortante): 1 éxito [dados(4): [1,4,3,2] · penal -2]
   [Defensa AZ5 · basico · O1 #6] contraataque (pool 4 · penal -2): [1,6,4,2] → 2 éxitos
   Defensa contraataque de AZ5 · basico · O1 #6 (2 vs 1): ataque anulado
   Contraataque exitoso de AZ5 · basico · O1 #6 (2 vs 1): impacta a Velocista sin reacción
   AZ5 · basico · O1 #6 ataca a Velocista (contraataque, arcano): 1 éxito [dados(4): [1,6,4,2]]
   → Impacto sobre Velocista: 46 neto (0 AG, 46 PS) [PS 334/380 · AG 186/190] | desglose: basico bruto 46 [arcano] − RS(arcano) 0
   [Fin turno Velocista] PS 334/380 · AG 186/190 · RC 1/7 · Flanqueando: AZ5 · light · O1 #5 · TerrenoDif

── Turno — Aberrante [PJ] · PS 205/440 · AG 8/140 · RC 8/10
   Aberrante +1 RC por daño infligido (Duelista) (8/10)
   Aberrante recupera 14 AG
   Aberrante +1 RC (9/10)
   Aberrante gasta 1 RC en Depredación (queda 8/10 RC)
   Aberrante cura 40 PS (Depredación) (205/440)
   Aberrante ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #6: 20 daño (bloquear, restan 1)
     · Zonal → AZ5 · basico · O1 #1: 0 daño (bloquear, restan 0)
   [Fin turno Aberrante] PS 205/440 · AG 8/140 · RC 8/10 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 236/256 · AG 178/198 · RC 4/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 +2 RC (4/6)
   AZ5 · light · O1 #5 ataca a Cazador (AP, quimico): 5 éxitos [dados(6): [6,4,2,4,4,6] · desv -1 (targetting)]
   → Impacto sobre Cazador: 155 neto (0 AG, 155 PS) [PS 160/380 · AG 69/180] | desglose: critico bruto 165 [quimico] − RS(quimico) 10
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Cazador (AS, arcano): 1 éxito [dados(4): [1,3,5,2] · desv -2 (targetting) · penal -2]
   → Impacto sobre Cazador: 27 neto (0 AG, 27 PS) [PS 133/380 · AG 69/180] | desglose: basico bruto 37 [arcano] − RS(arcano) 10
   [Fin turno AZ5 · light · O1 #5] PS 236/256 · AG 178/198 · RC 4/6

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: AZ5 · basico · O1 #1 (PS 20/320) → Cazador (PS 133/380) → AZ5 · elemental · O1 #4 (PS 155/320) → AZ5 · rango · O1 #3 (PS 210/320) → AZ5 · controlador · O1 #2 (PS 108/288) → AZ5 · basico · O1 #6 (PS 255/320) → Velocista (PS 334/380) → Aberrante (PS 205/440) → AZ5 · light · O1 #5 (PS 236/256)

── Turno — AZ5 · basico · O1 #1 [AZ] · PS 20/320 · AG 76/180 · RC 6/6
   AZ5 · basico · O1 #1 +2 RC por daño a PS (6/6)
   AZ5 · basico · O1 #1 recupera 18 AG
   AZ5 · basico · O1 #1 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   AZ5 · basico · O1 #1 ataca a Aberrante (AP, perforante, habilidad): 4 éxitos [dados(6): [6,4,2,5,2,4] · desv -1 (targetting)]
   Aberrante queda Moribundo
   → Impacto sobre Aberrante: 295 neto (0 AG, 295 PS) [PS -90/440 · AG 0/140] | desglose: critico bruto 315 [perforante] − RS(perforante) 20
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #1 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #1 ataca a Cazador (AS, perforante): 0 éxitos [dados(4): [2,1,2,1] · desv -1 (targetting) · penal -2]
   AZ5 · basico · O1 #1 no logra impactar (0 éxitos)
   [Fin turno AZ5 · basico · O1 #1] PS 20/320 · AG 76/180 · RC 6/6 · Cargas: Marca 5

── Turno — Cazador [PJ] · PS 133/380 · AG 47/180 · RC 0/7
   Cazador recupera 18 AG
   Cazador ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · basico · O1 #6: 90 daño (bloquear, restan 4)
     · Zonal → AZ5 · elemental · O1 #4: 90 daño (bloquear, restan 2)
     · Zonal → AZ5 · basico · O1 #1: 0 daño (bloquear, restan 1)
   Cazador compra AA AS (−20 AG, 67 AG)
   Cazador ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ5 · light · O1 #5: 80 daño (esquivar, restan 3)
     · Zonal → AZ5 · elemental · O1 #4: 0 daño (bloquear, restan 1)
     · Zonal → AZ5 · basico · O1 #1: 0 daño (bloquear, restan 0)
   Cazador gasta 1 RC en Fijar Objetivo (queda 0/7 RC)
   Fijar Objetivo: el siguiente ataque ignora escudos, distancia y desventajas
   [Fin turno Cazador] PS 133/380 · AG 47/180 · RC 0/7 · TerrenoDif

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 65/320 · AG 26/180 · RC 6/6
   AZ5 · elemental · O1 #4 +3 RC por daño a PS (6/6)
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Cazador (AP, fuego): 4 éxitos [dados(6): [3,2,4,5,6,5] · desv -1 (targetting)]
   → Impacto sobre Cazador: 104 neto (0 AG, 104 PS) [PS 29/380 · AG 47/180] | desglose: critico bruto 124 [fuego] − RS(fuego) 20
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Cazador (AS, psiquico): 2 éxitos [dados(4): [5,4,2,2] · desv -1 (targetting) · penal -2]
   Cazador queda Expuesto
   → Impacto sobre Cazador: 59 neto (47 AG, 12 PS) [PS 17/380 · AG 0/180] | desglose: agravado bruto 69 [psiquico] − RS(psiquico) 10
   Cazador recibe daño a PS estando expuesto: +18 AG
   [Fin turno AZ5 · elemental · O1 #4] PS 65/320 · AG 26/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 1

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 210/320 · AG 136/180 · RC 6/6
   AZ5 · rango · O1 #3 +2 RC por daño a PS (6/6)
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Cazador (AP, quimico): 1 éxito [dados(6): [3,4,1,1,3,5]]
   Cazador queda Moribundo
   → Impacto sobre Cazador: 36 neto (0 AG, 36 PS) [PS -19/380 · AG 0/180] | desglose: basico bruto 46 [quimico] − RS(quimico) 10
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, contundente): 2 éxitos [dados(4): [4,1,6,4] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [5,4,4,1] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · rango · O1 #3] PS 210/320 · AG 136/180 · RC 6/6

── Turno — AZ5 · controlador · O1 #2 [AZ] · PS 108/288 · AG 176/180 · RC 6/6
   AZ5 · controlador · O1 #2 recupera 18 AG
   AZ5 · controlador · O1 #2 +2 RC (6/6)
   AZ5 · controlador · O1 #2 ataca a Velocista (AP, psiquico): 3 éxitos [dados(6): [1,4,6,2,3,4]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [3,5,2,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 3): ataque anulado
   Esquive táctico: Velocista toma la retaguardia de AZ5 · controlador · O1 #2 (30%, +0 dif.)
   → Acción Secundaria (AS):
   AZ5 · controlador · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · controlador · O1 #2 ataca a Velocista (AS, perforante): 2 éxitos [dados(4): [5,6,3,3] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,6,1,3] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · controlador · O1 #2] PS 108/288 · AG 176/180 · RC 6/6 · Cargas: Marca 1

── Turno — AZ5 · basico · O1 #6 [AZ] · PS 165/320 · AG 76/180 · RC 6/6
   AZ5 · basico · O1 #6 +3 RC por daño a PS (6/6)
   AZ5 · basico · O1 #6 recupera 18 AG
   AZ5 · basico · O1 #6 ataca a Velocista (AP, perforante): 2 éxitos [dados(6): [3,1,3,3,6,6]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,4,5,2] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #6 (50%, +2 dif.)
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #6 ataca a Velocista (AS, contundente): 2 éxitos [dados(4): [5,3,4,3] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,5,1,4] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #6 (50%, +2 dif.)
   [Fin turno AZ5 · basico · O1 #6] PS 165/320 · AG 76/180 · RC 6/6 · Cargas: Aturdimiento 2, Marca 1

── Turno — Velocista [PJ] · PS 334/380 · AG 190/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · rango · O1 #3 (AP, cortante, habilidad): 3 éxitos [dados(6): [2,2,3,4,4,4] · desv -1 (targetting)]
   [Defensa AZ5 · rango · O1 #3] contraataque (pool 4 · desv -1 · penal -2): [2,3,4,2] → 1 éxito
   AZ5 · rango · O1 #3 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre AZ5 · rango · O1 #3: 55 neto (0 AG, 55 PS) [PS 155/320 · AG 96/180] | desglose: agravado bruto 75 [cortante] − RS(cortante) 20
   Velocista recupera 9 AG (Flujo (0 AG)) (190/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · basico · O1 #6 (AS, cortante): 3 éxitos (por la espalda: crítico asegurado) [dados(4): [6,1,4,4] · penal -2]
   [Defensa AZ5 · basico · O1 #6] contraataque (pool 4 · desv -1 · penal -2): [6,1,6,1] → 2 éxitos
   AZ5 · basico · O1 #6 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   Velocista impacta por la espalda: crítico asegurado (1 éxito)
   AZ5 · basico · O1 #1 queda Moribundo
   Propagación de Arma libre curva (peso 3): AZ5 · basico · O1 #1 recibe 60 de daño
   → Impacto sobre AZ5 · basico · O1 #6: 70 neto (0 AG, 70 PS) [PS 95/320 · AG 36/180] | desglose: critico bruto 90 [cortante] − RS(cortante) 20
   [EE] AZ5 · basico · O1 #6: +6 carga(s) de Marca (7/6)
   AZ5 · basico · O1 #6 sufre Marca (1 ciclo)
   [Fin turno Velocista] PS 334/380 · AG 190/190 · RC 1/7 · Flanqueando: AZ5 · basico · O1 #6 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 156/256 · AG 178/198 · RC 6/6
   AZ5 · light · O1 #5 +2 RC por daño a PS (6/6)
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 desata habilidad de daño máximo (turno 3, perfil 70/105/140)
   AZ5 · light · O1 #5 ataca a Velocista (AP, quimico, habilidad): 3 éxitos [dados(6): [2,3,4,6,3,5]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [4,2,2,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 3): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, contundente): 2 éxitos [dados(4): [2,6,3,6] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [5,5,2,5] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (50%, +2 dif.)
   [Fin turno AZ5 · light · O1 #5] PS 156/256 · AG 178/198 · RC 6/6

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: AZ5 · elemental · O1 #4 (PS 65/320) → AZ5 · rango · O1 #3 (PS 155/320) → AZ5 · controlador · O1 #2 (PS 108/288) → AZ5 · basico · O1 #6 (PS 95/320) → Velocista (PS 334/380) → AZ5 · light · O1 #5 (PS 156/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 65/320 · AG 44/180 · RC 6/6
   AZ5 · elemental · O1 #4 +2 RC por daño a PS (6/6)
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 4 éxitos [dados(6): [2,4,4,2,5,6]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,1,4,6] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 4): ataque anulado
   Esquive táctico: Velocista toma la retaguardia de AZ5 · elemental · O1 #4 (30%, +0 dif.)
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, electrico): 2 éxitos [dados(4): [3,3,4,5] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,2,2,3] → 2 éxitos
   Defensa esquivar de Velocista (2 vs 2): ataque anulado
   [Fin turno AZ5 · elemental · O1 #4] PS 65/320 · AG 44/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 1

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 155/320 · AG 114/180 · RC 6/6
   AZ5 · rango · O1 #3 +1 RC por daño a PS (6/6)
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, psiquico): 2 éxitos [dados(6): [6,3,1,5,5,3]]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [6,4,4,3] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · rango · O1 #3 (50%, +2 dif.)
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, perforante): 2 éxitos [dados(4): [4,6,4,3] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [5,1,1,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · rango · O1 #3] PS 155/320 · AG 114/180 · RC 6/6

── Turno — AZ5 · controlador · O1 #2 [AZ] · PS 108/288 · AG 180/180 · RC 6/6
   AZ5 · controlador · O1 #2 recupera 18 AG
   AZ5 · controlador · O1 #2 ataca a Velocista (AP, psiquico): 3 éxitos [dados(6): [4,5,6,2,3,1]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [5,2,5,1] → 3 éxitos
   Velocista esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · controlador · O1 #2 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · controlador · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · controlador · O1 #2 ataca a Velocista (AS, electrico): 2 éxitos [dados(4): [1,5,4,1] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,5,1,3] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · controlador · O1 #2] PS 108/288 · AG 180/180 · RC 6/6 · Cargas: Marca 1

── Turno — AZ5 · basico · O1 #6 [AZ] · PS 95/320 · AG 54/180 · RC 6/6
   AZ5 · basico · O1 #6 recupera 18 AG
   AZ5 · basico · O1 #6 ataca a Velocista (AP, perforante): 5 éxitos [dados(6): [4,6,4,5,4,2]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,4,4,5] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 5): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #6 ataca a Velocista (AS, contundente): 4 éxitos [dados(4): [6,6,5,6] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,2,6,6] → 4 éxitos
   Velocista esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · basico · O1 #6 no logra impactar (1 éxito)
   AZ5 · basico · O1 #6 se recupera de Marca
   [Fin turno AZ5 · basico · O1 #6] PS 95/320 · AG 54/180 · RC 6/6 · Cargas: Aturdimiento 2

── Turno — Velocista [PJ] · PS 334/380 · AG 105/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · light · O1 #5 (AP, cortante, habilidad): 2 éxitos [dados(6): [3,2,6,5,3,1]]
   [Defensa AZ5 · light · O1 #5] contraataque (pool 4 · penal -2): [1,1,1,3] → 0 éxitos
   → Impacto sobre AZ5 · light · O1 #5: 65 neto (0 AG, 65 PS) [PS 91/256 · AG 138/198] | desglose: agravado bruto 75 [cortante] − RS(cortante) 10
   Velocista recupera 20 AG (Flujo (0 AG)) (105/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · rango · O1 #3 (AS, cortante): 3 éxitos (por la espalda: crítico asegurado) [dados(4): [5,1,5,4] · desv -1 (targetting) · penal -2]
   [Defensa AZ5 · rango · O1 #3] contraataque (pool 4 · desv -2 · penal -2): [3,1,2,3] → 0 éxitos
   Velocista impacta por la espalda: crítico asegurado (3 éxitos)
   Propagación de Arma libre curva (peso 3): AZ5 · controlador · O1 #2 recibe 90 de daño
   → Impacto sobre AZ5 · rango · O1 #3: 100 neto (0 AG, 100 PS) [PS 55/320 · AG 74/180] | desglose: critico bruto 120 [cortante] − RS(cortante) 20
   [EE] AZ5 · rango · O1 #3: +3 carga(s) de Marca (3/6)
   [Fin turno Velocista] PS 334/380 · AG 105/190 · RC 1/7 · Flanqueando: AZ5 · rango · O1 #3 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 91/256 · AG 158/198 · RC 6/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 ataca a Velocista (AP, cortante): 2 éxitos [dados(6): [2,6,1,3,6,2]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [3,6,3,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (40%, +1 dif.)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, cortante): 1 éxito [dados(4): [2,2,4,1] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,3,4,1] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (50%, +2 dif.)
   [Fin turno AZ5 · light · O1 #5] PS 91/256 · AG 158/198 · RC 6/6

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: AZ5 · elemental · O1 #4 (PS 65/320) → AZ5 · rango · O1 #3 (PS 55/320) → AZ5 · controlador · O1 #2 (PS 18/288) → AZ5 · basico · O1 #6 (PS 95/320) → Velocista (PS 334/380) → AZ5 · light · O1 #5 (PS 91/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 65/320 · AG 62/180 · RC 6/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 3 éxitos [dados(6): [6,2,6,3,5,2]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [1,5,4,2] → 3 éxitos
   Velocista esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · elemental · O1 #4 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, electrico): 2 éxitos [dados(4): [1,6,4,2] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,6,2,4] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · elemental · O1 #4 (50%, +2 dif.)
   [Fin turno AZ5 · elemental · O1 #4] PS 65/320 · AG 62/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 1

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 55/320 · AG 92/180 · RC 6/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, perforante): 1 éxito [dados(6): [5,2,2,2,6,3]]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [6,6,6,6] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, cortante): 2 éxitos [dados(4): [5,5,4,2] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [6,5,5,6] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · rango · O1 #3] PS 55/320 · AG 92/180 · RC 6/6 · Cargas: Marca 3

── Turno — AZ5 · controlador · O1 #2 [AZ] · PS 18/288 · AG 180/180 · RC 6/6
   AZ5 · controlador · O1 #2 recupera 18 AG
   AZ5 · controlador · O1 #2 ataca a Velocista (AP, psiquico): 5 éxitos [dados(6): [6,1,4,6,5,4]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,1,6,5] → 4 éxitos
   Velocista esquiva parcialmente (4 vs 5 → resta 4, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · controlador · O1 #2 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · controlador · O1 #2 ataca con AS: −2 dados (6→4)
   AZ5 · controlador · O1 #2 ataca a Velocista (AS, cortante): 2 éxitos [dados(4): [4,6,3,3] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [5,4,3,3] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · controlador · O1 #2] PS 18/288 · AG 180/180 · RC 6/6 · Cargas: Marca 1

── Turno — AZ5 · basico · O1 #6 [AZ] · PS 95/320 · AG 72/180 · RC 6/6
   AZ5 · basico · O1 #6 recupera 18 AG
   AZ5 · basico · O1 #6 ataca a Velocista (AP, quimico): 3 éxitos [dados(6): [2,5,6,2,2,5]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [1,2,5,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · basico · O1 #6 ataca con AS: −2 dados (6→4)
   AZ5 · basico · O1 #6 ataca a Velocista (AS, contundente): 3 éxitos [dados(4): [4,5,4,2] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,5,1,1] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 3): ataque anulado
   Esquive táctico: Velocista toma la retaguardia de AZ5 · basico · O1 #6 (30%, +0 dif.)
   [Fin turno AZ5 · basico · O1 #6] PS 95/320 · AG 72/180 · RC 6/6 · Cargas: Aturdimiento 2

── Turno — Velocista [PJ] · PS 334/380 · AG 38/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · basico · O1 #6 (AP, cortante, habilidad): 4 éxitos [dados(6): [6,4,1,6,2,4]]
   [Defensa AZ5 · basico · O1 #6] desviar (pool 4 · penal -2): [5,6,4,3] → 3 éxitos
   AZ5 · basico · O1 #6 queda Moribundo
   AZ5 · controlador · O1 #2 queda Moribundo
   Propagación de Arma libre curva (peso 3): AZ5 · controlador · O1 #2 recibe 105 de daño
   → Impacto sobre AZ5 · basico · O1 #6: 115 neto (0 AG, 115 PS) [PS -20/320 · AG 0/180] | desglose: critico bruto 135 [cortante] − RS(cortante) 20
   Velocista recupera 20 AG (Flujo (0 AG)) (58/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · elemental · O1 #4 (AS, cortante): 1 éxito [dados(4): [2,2,1,4] · desv -1 (targetting) · penal -2]
   [Defensa AZ5 · elemental · O1 #4] desviar (pool 4 · penal -2): [3,6,4,1] → 2 éxitos
   Defensa desviar de AZ5 · elemental · O1 #4 (2 vs 1): ataque anulado
   Desvío (+1 dif., 2 vs 1): Velocista pierde 20 AG
   [Fin turno Velocista] PS 334/380 · AG 38/190 · RC 1/7 · Flanqueando: AZ5 · basico · O1 #6 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 91/256 · AG 178/198 · RC 6/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 ataca a Velocista (AP, cortante): 2 éxitos [dados(6): [2,3,3,6,5,3]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [3,3,5,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (40%, +1 dif.)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, cortante): 2 éxitos [dados(4): [5,5,2,3] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [2,1,6,2] → 2 éxitos
   Defensa esquivar de Velocista (2 vs 2): ataque anulado
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (30%, +0 dif.)
   [Fin turno AZ5 · light · O1 #5] PS 91/256 · AG 178/198 · RC 6/6

FIN CICLO 5
```

##### Ciclo 6

```text
Orden: AZ5 · elemental · O1 #4 (PS 65/320) → AZ5 · rango · O1 #3 (PS 55/320) → Velocista (PS 334/380) → AZ5 · light · O1 #5 (PS 91/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 65/320 · AG 60/180 · RC 6/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   Velocista reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 2 éxitos [dados(6): [1,6,3,4,1,3]]
   Velocista reacción con AG insuficiente: 5 → 4 éxitos (−1)
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2 · penal -1 éxito): [4,5,5,6] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, perforante): 2 éxitos [dados(4): [6,5,3,2] · penal -2]
   → Impacto sobre Velocista: 104 neto (0 AG, 104 PS) [PS 230/380 · AG 19/190] | desglose: critico bruto 124 [perforante] − RS(perforante) 20
   Velocista recibe daño a PS estando expuesto: +19 AG
   [Fin turno AZ5 · elemental · O1 #4] PS 65/320 · AG 60/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 1

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 55/320 · AG 110/180 · RC 6/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, cortante): 3 éxitos [dados(6): [4,1,4,4,6,2]]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [6,6,5,5] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, perforante): 0 éxitos [dados(4): [2,5,2,1] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [6,5,5,6] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · rango · O1 #3 (80%, +5 dif.)
   [Fin turno AZ5 · rango · O1 #3] PS 55/320 · AG 110/180 · RC 6/6 · Cargas: Marca 3

── Turno — Velocista [PJ] · PS 230/380 · AG 75/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · elemental · O1 #4 (AP, cortante, habilidad): 3 éxitos [dados(6): [1,6,2,3,4,5] · desv -1 (targetting)]
   [Defensa AZ5 · elemental · O1 #4] desviar (pool 4 · penal -2): [4,3,6,4] → 3 éxitos
   Defensa desviar de AZ5 · elemental · O1 #4 (3 vs 3): ataque anulado
   Choque de FUE: AZ5 · elemental · O1 #4 es derribado
   Velocista recupera 20 AG (Flujo (0 AG)) (75/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · elemental · O1 #4 (AS, cortante): 3 éxitos [dados(4): [6,1,4,5] · desv -1 (targetting) · penal -2]
   [Defensa AZ5 · elemental · O1 #4] desviar (pool 4 · desv -1 · penal -2): [3,4,2,1] → 1 éxito
   → Impacto sobre AZ5 · elemental · O1 #4: 10 neto (0 AG, 10 PS) [PS 55/320 · AG 20/180] | desglose: agravado bruto 40 [cortante] − RS(cortante) 30
   [EE] AZ5 · elemental · O1 #4: +2 carga(s) de Marca (3/6)
   [Fin turno Velocista] PS 230/380 · AG 75/190 · RC 1/7 · Flanqueando: AZ5 · rango · O1 #3 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 91/256 · AG 198/198 · RC 6/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 desata habilidad de daño máximo (turno 6, perfil 70/105/140)
   AZ5 · light · O1 #5 ataca a Velocista (AP, contundente, habilidad): 2 éxitos [dados(6): [5,2,2,6,1,3]]
   Velocista gasta 1 RC en Esquive Perfecto (reacción) (queda 0/7 RC)
   Reacción Esquive Perfecto (1 RC): nueva defensa 4 vs 2
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [3,6,2,6] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, cortante): 2 éxitos [dados(4): [2,4,3,6] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [2,4,5,2] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (40%, +1 dif.)
   [Fin turno AZ5 · light · O1 #5] PS 91/256 · AG 198/198 · RC 6/6

FIN CICLO 6
```

##### Ciclo 7

```text
Orden: AZ5 · elemental · O1 #4 (PS 55/320) → AZ5 · rango · O1 #3 (PS 55/320) → Velocista (PS 230/380) → AZ5 · light · O1 #5 (PS 91/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 55/320 · AG 38/180 · RC 6/6
   AZ5 · elemental · O1 #4 +1 RC por daño a PS (6/6)
   AZ5 · elemental · O1 #4 se levanta
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 3 éxitos [dados(6): [3,3,6,5,4,2]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [4,6,3,5] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, quimico): 1 éxito [dados(4): [1,5,2,2] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [5,6,3,5] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · elemental · O1 #4 (60%, +3 dif.)
   [Fin turno AZ5 · elemental · O1 #4] PS 55/320 · AG 38/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 3

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 55/320 · AG 128/180 · RC 6/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, perforante): 3 éxitos [dados(6): [6,3,4,5,5,3]]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [6,4,2,3] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 3): ataque anulado
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, perforante): 0 éxitos [dados(4): [4,1,1,3] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,3,2,5] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · rango · O1 #3] PS 55/320 · AG 128/180 · RC 6/6 · Cargas: Marca 3

── Turno — Velocista [PJ] · PS 230/380 · AG 89/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · rango · O1 #3 (AP, cortante, habilidad): 2 éxitos [dados(6): [1,3,6,2,4,1] · desv -2 (targetting)]
   [Defensa AZ5 · rango · O1 #3] desviar (pool 4 · desv -1 · penal -2): [5,6,3,3] → 2 éxitos
   Defensa desviar de AZ5 · rango · O1 #3 (2 vs 2): ataque anulado
   Choque de FUE: Velocista es derribado
   Velocista recupera 20 AG (Flujo (0 AG)) (89/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · rango · O1 #3 (AS, cortante): 2 éxitos [dados(4): [1,4,4,1] · desv -2 (targetting) · penal -2]
   [Defensa AZ5 · rango · O1 #3] desviar (pool 4 · desv -1 · penal -2): [2,4,4,1] → 2 éxitos
   Defensa desviar de AZ5 · rango · O1 #3 (2 vs 2): ataque anulado
   Choque de FUE: Velocista es derribado
   [Fin turno Velocista] PS 230/380 · AG 89/190 · RC 1/7 · Flanqueando: AZ5 · elemental · O1 #4 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 91/256 · AG 198/198 · RC 6/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 ataca a Velocista (AP, psiquico): 1 éxito [dados(6): [1,5,1,1,3,3]]
   [Defensa Velocista] esquivar (pool 4 · desv -1 · prof +1 · penal -2): [1,5,6,6] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 1): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, perforante): 2 éxitos [dados(4): [6,6,2,1] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · desv -1 · prof +1 · penal -2): [6,2,2,5] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · light · O1 #5] PS 91/256 · AG 198/198 · RC 6/6

FIN CICLO 7
```

##### Ciclo 8

```text
Orden: AZ5 · elemental · O1 #4 (PS 55/320) → AZ5 · rango · O1 #3 (PS 55/320) → Velocista (PS 230/380) → AZ5 · light · O1 #5 (PS 91/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 55/320 · AG 56/180 · RC 6/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 3 éxitos [dados(6): [4,2,1,1,4,6]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · desv -1 · prof +1 · penal -2): [4,4,3,2] → 3 éxitos
   Velocista esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · elemental · O1 #4 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, cortante): 0 éxitos [dados(4): [1,2,2,1] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · desv -1 · prof +1 · penal -2): [3,4,3,4] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · elemental · O1 #4] PS 55/320 · AG 56/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 3

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 55/320 · AG 106/180 · RC 6/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, contundente): 2 éxitos [dados(6): [6,5,3,1,2,4]]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · desv -1 · prof +1 · penal -2): [2,5,1,6] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, arcano): 1 éxito [dados(4): [3,5,4,3] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · desv -1 · prof +1 · penal -2): [1,4,5,3] → 3 éxitos
   Defensa esquivar de Velocista (3 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · rango · O1 #3] PS 55/320 · AG 106/180 · RC 6/6 · Cargas: Marca 3

── Turno — Velocista [PJ] · PS 230/380 · AG 63/190 · RC 1/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista se levanta
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · rango · O1 #3 (AP, cortante, habilidad): 1 éxito [dados(6): [3,3,1,2,2,6] · desv -2 (targetting)]
   [Defensa AZ5 · rango · O1 #3] desviar (pool 4 · desv -1 · penal -2): [6,6,3,2] → 2 éxitos
   Defensa desviar de AZ5 · rango · O1 #3 (2 vs 1): ataque anulado
   Desvío (+1 dif., 2 vs 1): Velocista pierde 20 AG
   Velocista recupera 20 AG (Flujo (0 AG)) (83/190)
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · rango · O1 #3 (AS, cortante): 3 éxitos [dados(4): [4,6,1,6] · desv -2 (targetting) · penal -2]
   [Defensa AZ5 · rango · O1 #3] desviar (pool 4 · desv -1 · penal -2): [5,4,5,4] → 4 éxitos
   Defensa desviar de AZ5 · rango · O1 #3 (4 vs 3): ataque anulado
   Desvío (+1 dif., 4 vs 3): Velocista pierde 20 AG
   [Fin turno Velocista] PS 230/380 · AG 63/190 · RC 1/7 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 91/256 · AG 198/198 · RC 6/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 ataca a Velocista (AP, quimico): 4 éxitos [dados(6): [3,1,6,4,6,4]]
   [Defensa Velocista] esquivar (pool 4 · prof +1 · penal -2): [5,4,5,6] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 4): ataque anulado
   Velocista gasta 1 RC en Esquive Perfecto (queda 0/7 RC)
   Esquive Perfecto: +1 ventaja defensiva
   Vibración: Velocista recupera 19 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ5 · light · O1 #5 (40%, +1 dif.)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, fuego): 0 éxitos [dados(4): [2,2,1,3] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [4,3,2,2] → 2 éxitos
   Defensa esquivar de Velocista (2 vs 0): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · light · O1 #5] PS 91/256 · AG 198/198 · RC 6/6

FIN CICLO 8
```

##### Ciclo 9

```text
Orden: AZ5 · elemental · O1 #4 (PS 55/320) → AZ5 · rango · O1 #3 (PS 55/320) → Velocista (PS 230/380) → AZ5 · light · O1 #5 (PS 91/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 55/320 · AG 74/180 · RC 6/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 4 éxitos [dados(6): [1,6,2,6,6,6]]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [5,4,1,3] → 3 éxitos
   Velocista esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · elemental · O1 #4 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, perforante): 1 éxito [dados(4): [2,2,3,4] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · vent +1 · prof +1 · penal -2): [5,5,2,6] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 1): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · elemental · O1 #4] PS 55/320 · AG 74/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 3

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 55/320 · AG 84/180 · RC 6/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, electrico): 2 éxitos [dados(6): [2,3,1,6,6,6]]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [4,1,4,4] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, contundente): 2 éxitos [dados(4): [4,5,5,2] · penal -2]
   Celeridad Imposible: Velocista anula la desventaja a distancia al esquivar
   [Defensa Velocista] esquivar (pool 4 · vent +2 · prof +1 · penal -2): [4,6,1,5] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 19 AG al esquivar
   [Fin turno AZ5 · rango · O1 #3] PS 55/320 · AG 84/180 · RC 6/6 · Cargas: Marca 3

── Turno — Velocista [PJ] · PS 230/380 · AG 57/190 · RC 0/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 19 AG
   Velocista gasta 1 RC en Flujo (queda 1/7 RC)
   Flujo de Velocista: perfil 30/45/60
   Velocista ataca a AZ5 · rango · O1 #3 (AP, cortante, habilidad): 0 éxitos [dados(6): [1,1,3,2,2,3] · desv -2 (targetting)]
   [Defensa AZ5 · rango · O1 #3] desviar (pool 4 · desv -1 · penal -2): [3,5,2,3] → 1 éxito
   Defensa desviar de AZ5 · rango · O1 #3 (1 vs 0): ataque anulado
   Desvío (+1 dif., 1 vs 0): Velocista pierde 20 AG
   Velocista recupera 20 AG (Flujo (0 AG)) (57/190)
   Velocista gasta 1 RC en Combinación Lumínica (queda 0/7 RC)
   Combinación Lumínica de Velocista: perfil 30/45/60
   Velocista ataca con AS: −2 dados (6→4)
   Velocista ataca a AZ5 · rango · O1 #3 (AS, cortante, habilidad): 2 éxitos [dados(4): [3,5,5,2] · desv -2 (targetting) · penal -2]
   [Defensa AZ5 · rango · O1 #3] desviar (pool 4 · desv -1 · penal -2): [2,1,5,5] → 2 éxitos
   Defensa desviar de AZ5 · rango · O1 #3 (2 vs 2): ataque anulado
   Choque de FUE: Velocista es derribado
   [Fin turno Velocista] PS 230/380 · AG 57/190 · RC 0/7 · Flanqueando: AZ5 · light · O1 #5 · TerrenoDif

── Turno — AZ5 · light · O1 #5 [AZ] · PS 91/256 · AG 198/198 · RC 6/6
   AZ5 · light · O1 #5 recupera 20 AG
   AZ5 · light · O1 #5 desata habilidad de daño máximo (turno 9, perfil 70/105/140)
   AZ5 · light · O1 #5 ataca a Velocista (AP, quimico, habilidad): 1 éxito [dados(6): [6,2,3,1,2,1]]
   [Defensa Velocista] esquivar (pool 4 · desv -1 · prof +1 · penal -2): [2,2,1,1] → 1 éxito
   Velocista esquiva parcialmente (1 vs 1 → resta 1, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · light · O1 #5 no logra impactar (1 éxito)
   → Acción Secundaria (AS):
   AZ5 · light · O1 #5 ataca con AS: −2 dados (6→4)
   AZ5 · light · O1 #5 ataca a Velocista (AS, contundente): 2 éxitos [dados(4): [4,1,4,2] · penal -2]
   [Defensa Velocista] esquivar (pool 4 · desv -1 · prof +1 · penal -2): [5,2,1,1] → 2 éxitos
   Defensa esquivar de Velocista (2 vs 2): ataque anulado
   [Fin turno AZ5 · light · O1 #5] PS 91/256 · AG 198/198 · RC 6/6

FIN CICLO 9
```

##### Ciclo 10

```text
Orden: AZ5 · elemental · O1 #4 (PS 55/320) → AZ5 · rango · O1 #3 (PS 55/320) → Velocista (PS 230/380) → AZ5 · light · O1 #5 (PS 91/256)

── Turno — AZ5 · elemental · O1 #4 [AZ] · PS 55/320 · AG 92/180 · RC 6/6
   AZ5 · elemental · O1 #4 recupera 18 AG
   Velocista reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   AZ5 · elemental · O1 #4 ataca a Velocista (AP, fuego): 5 éxitos [dados(6): [5,6,5,1,4,4]]
   Velocista reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Velocista] esquivar (pool 4 · desv -1 · prof +1 · penal -2 · penal -1 éxito): [2,3,2,2] → 0 éxitos
   → Impacto sobre Velocista: 104 neto (0 AG, 104 PS) [PS 126/380 · AG 0/190] | desglose: critico bruto 124 [fuego] − RS(fuego) 20
   Velocista recibe daño a PS estando expuesto: +19 AG
   → Acción Secundaria (AS):
   Velocista reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ5 · elemental · O1 #4 ataca con AS: −2 dados (6→4)
   AZ5 · elemental · O1 #4 ataca a Velocista (AS, cortante): 2 éxitos [dados(4): [4,4,2,1] · penal -2]
   Velocista reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa Velocista] esquivar (pool 4 · desv -1 · prof +1 · penal -2 · penal -1 éxito): [1,4,3,3] → 1 éxito
   Velocista esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   Bloqueo de Velocista: anula el daño básico
   AZ5 · elemental · O1 #4 no logra impactar (1 éxito)
   [Fin turno AZ5 · elemental · O1 #4] PS 55/320 · AG 92/180 · RC 6/6 · Cargas: Aturdimiento 4, Marca 3

── Turno — AZ5 · rango · O1 #3 [AZ] · PS 55/320 · AG 42/180 · RC 6/6
   AZ5 · rango · O1 #3 recupera 18 AG
   AZ5 · rango · O1 #3 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AP, fuego): 2 éxitos [dados(6): [5,5,3,3,3,4]]
   Velocista queda Moribundo
   → Impacto sobre Velocista: 187 neto (0 AG, 187 PS) [PS -61/380 · AG 0/190] | desglose: critico bruto 207 [fuego] − RS(fuego) 20
   → Acción Secundaria (AS):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 1 → 0 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, arcano): 0 éxitos [dados(4): [3,1,1,6] · penal -2]
   AZ5 · rango · O1 #3 no logra impactar (0 éxitos)
   → Acción Adicional (−20 AG):
   AZ5 · rango · O1 #3 ataca con AS: −2 dados (6→4)
   AZ5 · rango · O1 #3 dispara a distancia: 2 → 1 éxito(s) (−1)
   AZ5 · rango · O1 #3 ataca a Velocista (AS, fuego): 1 éxito [dados(4): [6,4,3,1] · penal -2]
   Velocista cae (KO)
   → Impacto sobre Velocista: 118 neto (0 AG, 118 PS) [PS -179/380 · AG 0/190] | desglose: critico bruto 138 [fuego] − RS(fuego) 20
   [Fin turno AZ5 · rango · O1 #3] PS 55/320 · AG 42/180 · RC 6/6 · Cargas: Marca 3

FIN CICLO 10
```

**Fin de la oleada 1:** ganador Enemigo · 10 ciclos · PJ vivos 0/4 · Enemigos vivos 3/6.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tormenta | Caído | -86 / 350 | 0 / 150 | 8 / 12 | 120 | 436 | Canalización Magnética<br>Sobrecarga | 6 |
| Aberrante | Caído | -90 / 440 | 0 / 140 | 8 / 10 | 30 | 678 | Depredación <br>(1 activaciones) | 3 |
| Cazador | Caído | -19 / 380 | 0 / 180 | 0 / 7 | 920 | 473 | Fijar Objetivo<br>Fuego de Apoyo <br>(2 activaciones) | 5 |
| Velocista | Caído | -179 / 380 | 0 / 190 | 0 / 7 | 455 | 559 | Combinación Lumínica<br>Esquive Perfecto<br>Flujo<br>Tag <br>(20 activaciones) | 70 |

**Bajas:** 4 PJ caído(s) de 4 · 3 enemigo(s) derrotado(s) de 6.

---

## Batalla 6 — 3v2 (Jefes) · Ánima 9 · 2 Oleadas sin descanso

- **Formato:** 3 PJ vs 2 Jefes
- **Ánima:** 9 · **AZ:** AZ9 · FLAT_E AZ20 (PS 440 / AG 240 / RS 305 / Daño 395)
- **Estructura:** 2 Oleadas sin descanso
- **Oleadas disputadas:** 1 / 2 (la oleada 1 terminó con derrota del bando PJ; no hubo oleada 2)
- **Seed:** 20261810 (oleada 1) · 20269587 (oleada 2)
- **Pilotos:** ML v5 Free-Form (`politicaIA = ml`, builds de `ml/anima_builds.json`, habilidades progresivas `--habs=ml`)
- **Ganador:** Enemigo
- **Ciclos:** 6 (O1 6)
- **Variantes enemigas:** jefe

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Segador | Vanguardia | FUE 4 / TEC 7 / AGI 7 / CON 4 / VOL 4 / MEN 7 / CAR 3 | PS 380 / AG 150 / RS 170 / RC 13 / Carga 7 | A1 · E0 · curva W6 [2/1/6] (cortante) | Sembrado<br>Forma Etérea<br>Filo Mortuorio<br>Granjero de Aura<br>Renovación Anímica<br>Aqueronte<br>Transmigración del Alma |
| Tormenta | Vanguardia | FUE 7 / TEC 7 / AGI 7 / CON 4 / VOL 4 / MEN 4 / CAR 3 | PS 350 / AG 170 / RS 150 / RC 13 / Carga 10 | A1 · E0 · precisa_cac W6 [1/5/3] (cortante) | Sobrecarga<br>Levitación<br>Canalización Magnética<br>Fulguración<br>Invocación Rayo<br>Electricidad Dirigida<br>Pararrayos<br>Forma Tormenta |
| Arquitecto | Vanguardia | FUE 7 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 4 / CAR 3 | PS 380 / AG 160 / RS 230 / RC 11 / Carga 17 | A3 · E3 · doble W3 [2/3/2] (perforante) | Creacion de Terreno<br>Remodelacion<br>Desplazamiento<br>Control de Propiedad<br>Placas Protectoras<br>Escultura |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| JEFE AZ9 · O1 #1 | 9 | jefe | 1370 | 480 | 310 | 120 | 190 | 7 | 195 | 395 | 24 |
| JEFE AZ9 · O1 #2 | 9 | jefe | 1370 | 480 | 310 | 120 | 190 | 7 | 146 | 494 | 24 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: JEFE AZ9 · O1 #1 (PS 1370/1370) → JEFE AZ9 · O1 #2 (PS 1370/1370) → Tormenta (PS 350/350) → Segador (PS 380/380) → JEFE AZ9 · O1 #1 (PS 1370/1370) → JEFE AZ9 · O1 #2 (PS 1370/1370) → Arquitecto (PS 380/380)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1370/1370 · AG 480/480 · RC 8/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 +8 RC (8/24)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, contundente): 4 éxitos [dados(7): [6,3,2,6,6,6,1] · desv -1 (targetting)]
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2): [4,3,4,6,2] → 4 éxitos
   Segador esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   → Impacto sobre Segador: 23 neto (23 AG, 0 PS) [PS 380/380 · AG 107/150] | desglose: basico bruto 43 [contundente] − RS(contundente) 20
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, perforante): 3 éxitos [dados(5): [4,3,6,4,2] · desv -1 (targetting) · penal -2]
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2): [3,5,4,2,2] → 3 éxitos
   Segador esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre Segador: 13 neto (0 AG, 13 PS) [PS 367/380 · AG 87/150] | desglose: basico bruto 43 [perforante] − RS(perforante) 30
   [Fin turno JEFE AZ9 · O1 #1] PS 1370/1370 · AG 480/480 · RC 8/24

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1370/1370 · AG 480/480 · RC 8/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 +8 RC (8/24)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, psiquico): 3 éxitos [dados(7): [1,3,1,6,3,6,5]]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [5,4,2,1,5] → 3 éxitos
   Arquitecto bloquea parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto sobre Arquitecto: 22 neto (22 AG, 0 PS) [PS 380/380 · AG 118/160] | desglose: basico bruto 32 [psiquico] − RS(psiquico) 10
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, arcano): 2 éxitos [dados(5): [2,6,3,6,2] · penal -2]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [5,3,2,6,3] → 2 éxitos
   Arquitecto bloquea parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre Arquitecto: 22 neto (0 AG, 22 PS) [PS 358/380 · AG 98/160] | desglose: basico bruto 32 [arcano] − RS(arcano) 10
   [Fin turno JEFE AZ9 · O1 #2] PS 1370/1370 · AG 480/480 · RC 8/24

── Turno — Tormenta [PJ] · PS 337/350 · AG 170/170 · RC 1/13
   Tormenta recupera 17 AG
   Tormenta +2 RC (9/13)
   Tormenta gasta 6 RC en Forma Tormenta (queda 3/13 RC)
   Forma Tormenta: +20 daño y +2 Aturdimiento hasta fin de turno
   Tormenta compra AA AS (−20 AG, 150 AG)
   Tormenta gasta 1 RC en Sobrecarga (queda 2/13 RC)
   Sobrecarga de Tormenta: 2 recuperaciones = +34 AG (−1 RC)
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, cortante): 4 éxitos [dados(7): [1,5,4,1,4,6,2]]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · penal -2): [6,6,6,5,3] → 4 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #1 (4 vs 4): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #1 (4 vs 4): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #1 ataca a Tormenta (contraataque, cortante): 1 éxito [dados(5): [6,6,6,5,3]]
   → Impacto sobre Tormenta: 13 neto (0 AG, 13 PS) [PS 337/350 · AG 170/170] | desglose: basico bruto 43 [cortante] − RS(cortante) 30
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   [Fin turno Tormenta] PS 337/350 · AG 170/170 · RC 1/13

── Turno — Segador [PJ] · PS 367/380 · AG 82/150 · RC 0/13
   Segador +2 RC por ataques recibidos (Vanguardia) (9/13)
   Segador recupera 15 AG
   Segador +2 RC (11/13)
   Segador gasta 3 RC en Renovación Anímica (queda 8/13 RC)
   Arquitecto recupera 48 AG (Renovación Anímica) (146/160)
   Segador gasta 1 RC en Sembrado (queda 7/13 RC)
   Sembrado: +3 Semilla(s) de Alma (brotarán al inicio del próximo turno)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador gasta 3 RC en Aqueronte (queda 4/13 RC)
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 2 éxitos [dados(7): [3,3,6,1,3,4,3]]
   [Defensa JEFE AZ9 · O1 #2] esquivar (pool 3 · penal -2): [4,4,2] → 2 éxitos
   JEFE AZ9 · O1 #2 esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #2 (0 daño) | bruto 10 [quimico] − RS(quimico) 30
   [EE] JEFE AZ9 · O1 #2: +2 carga(s) de Terror (2/12)
   Segador ataca a JEFE AZ9 · O1 #1 (AP, quimico, habilidad): 2 éxitos [dados(7): [3,3,6,1,3,4,3]]
   [Defensa JEFE AZ9 · O1 #1] esquivar (pool 3 · penal -2): [2,3,1] → 0 éxitos
   → Impacto sobre JEFE AZ9 · O1 #1: 40 neto (0 AG, 40 PS) [PS 1330/1370 · AG 420/480] | desglose: agravado bruto 70 [quimico] − RS(quimico) 30
   Imbuido: +40 quimico → neto 10 (RS 30)
   [EE] JEFE AZ9 · O1 #1: +2 carga(s) de Terror (2/12)
   [EE] JEFE AZ9 · O1 #1: +1 carga(s) de Terror (3/12)
   Segador compra AA AS (−20 AG, 82 AG)
   Segador gasta 3 RC en Granjero de Aura (queda 1/13 RC)
   [EE] JEFE AZ9 · O1 #1: +3 carga(s) de Terror (6/12)
   Granjero de Aura: aplica 3 Terror a JEFE AZ9 · O1 #1
   Segador gasta 1 RC en Filo Mortuorio (queda 0/13 RC)
   Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
   [Fin turno Segador] PS 367/380 · AG 82/150 · RC 0/13 · Semillas 3/Almas 0

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1320/1370 · AG 468/480 · RC 18/24
   JEFE AZ9 · O1 #1 +2 RC por daño a PS (10/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 +8 RC (18/24)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, fuego): 1 éxito [dados(7): [1,3,1,3,1,2,4] · desv -1 (targetting)]
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2): [5,3,5,3,1] → 3 éxitos
   Defensa esquivar de Segador (3 vs 1): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ9 · O1 #1 (50%, +2 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, hielo): 1 éxito [dados(5): [3,3,3,3,5] · desv -1 (targetting) · penal -2]
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2): [1,3,1,5,5] → 3 éxitos
   Defensa esquivar de Segador (3 vs 1): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ9 · O1 #1 (50%, +2 dif.)
   [Fin turno JEFE AZ9 · O1 #1] PS 1320/1370 · AG 468/480 · RC 18/24 · Cargas: Terror 6

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1370/1370 · AG 480/480 · RC 17/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (9/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 +8 RC (17/24)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, psiquico): 3 éxitos [dados(7): [4,2,5,6,3,2,1]]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [1,6,2,3,5] → 2 éxitos
   Arquitecto bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Arquitecto: 22 neto (22 AG, 0 PS) [PS 358/380 · AG 104/160] | desglose: basico bruto 32 [psiquico] − RS(psiquico) 10
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, contundente): 3 éxitos [dados(5): [5,2,6,4,1] · penal -2]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [6,1,6,3,2] → 2 éxitos
   Arquitecto bloquea parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Arquitecto: 2 neto (2 AG, 0 PS) [PS 358/380 · AG 82/160] | desglose: basico bruto 32 [contundente] − RS(contundente) 30
   [Fin turno JEFE AZ9 · O1 #2] PS 1370/1370 · AG 480/480 · RC 17/24 · Cargas: Terror 2

── Turno — Arquitecto [PJ] · PS 358/380 · AG 98/160 · RC 7/11
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (9/11)
   Arquitecto recupera 16 AG
   Arquitecto +1 RC (10/11)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/11 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)
   Arquitecto ataca con AS: −2 dados (7→5)
   Arquitecto ataca a JEFE AZ9 · O1 #2 (AS, perforante): 2 éxitos [dados(5): [5,6,3,2,1] · penal -2]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · penal -2): [4,3,5,1,3] → 2 éxitos
   JEFE AZ9 · O1 #2 contraataca parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #2 (0 daño) | bruto 20 [perforante] − RS(perforante) 40
   [EE] JEFE AZ9 · O1 #2: +1 carga(s) de Cansancio (1/12)
   [Fin turno Arquitecto] PS 358/380 · AG 98/160 · RC 7/11

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: JEFE AZ9 · O1 #1 (PS 1320/1370) → JEFE AZ9 · O1 #2 (PS 1370/1370) → Tormenta (PS 337/350) → Segador (PS 367/380) → JEFE AZ9 · O1 #1 (PS 1320/1370) → JEFE AZ9 · O1 #2 (PS 1370/1370) → Arquitecto (PS 358/380)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1320/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 +6 RC (24/24)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, perforante): 2 éxitos [dados(7): [2,1,1,1,3,5,6]]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [2,2,4,4,6] → 3 éxitos
   Defensa bloquear de Arquitecto (3 vs 2): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, contundente): 2 éxitos [dados(5): [6,2,2,6,1] · penal -2]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [6,1,6,3,5] → 3 éxitos
   Defensa bloquear de Arquitecto (3 vs 2): ataque anulado
   [Fin turno JEFE AZ9 · O1 #1] PS 1320/1370 · AG 480/480 · RC 24/24 · Cargas: Terror 6

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1370/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 +7 RC (24/24)
   JEFE AZ9 · O1 #2 ataca a Segador (AP, cortante): 2 éxitos [dados(7): [1,1,3,6,3,4,3] · desv -1 (targetting)]
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2): [4,4,3,2,6] → 4 éxitos
   Defensa esquivar de Segador (4 vs 2): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Segador (AS, quimico): 2 éxitos [dados(5): [6,1,2,6,2] · desv -1 (targetting) · penal -2]
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2): [3,6,2,5,2] → 3 éxitos
   Defensa esquivar de Segador (3 vs 2): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ9 · O1 #2 (40%, +1 dif.)
   [Fin turno JEFE AZ9 · O1 #2] PS 1370/1370 · AG 480/480 · RC 24/24 · Cargas: Terror 2, Cansancio 1

── Turno — Tormenta [PJ] · PS 325/350 · AG 150/170 · RC 4/13
   Tormenta +1 RC por ataques recibidos (Vanguardia) (2/13)
   Tormenta sale de Forma Tormenta
   Tormenta recupera 17 AG
   Tormenta +2 RC (4/13)
   Tormenta intenta flanquear a JEFE AZ9 · O1 #2 (AS 33%): falla
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, cortante): 2 éxitos [dados(7): [3,3,1,4,2,1,5]]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · penal -2): [6,2,6,6,1] → 3 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #2 (3 vs 2): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #2 (3 vs 2): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #2 ataca a Tormenta (contraataque, quimico): 1 éxito [dados(5): [6,2,6,6,1]]
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   Tormenta compra AA AS (−20 AG, 150 AG)
   Tormenta ataca con AS: −2 dados (7→5)
   Tormenta ataca a JEFE AZ9 · O1 #2 (AS, cortante): 2 éxitos [dados(5): [1,6,2,3,6] · penal -2]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · penal -2): [6,3,4,5,1] → 3 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #2 (3 vs 2): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #2 (3 vs 2): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #2 ataca a Tormenta (contraataque, fuego): 1 éxito [dados(5): [6,3,4,5,1]]
   → Impacto sobre Tormenta: 12 neto (0 AG, 12 PS) [PS 325/350 · AG 150/170] | desglose: basico bruto 32 [fuego] − RS(fuego) 20
   [Fin turno Tormenta] PS 325/350 · AG 150/170 · RC 4/13

── Turno — Segador [PJ] · PS 380/380 · AG 17/150 · RC 0/13
   Segador +4 RC por ataques recibidos (Vanguardia) (4/13)
   Semillas de Alma brotan: +3 Alma(s) Brotada(s) (3/7)
   Segador recupera 15 AG
   Segador +2 RC (6/13)
   Segador gasta 3 RC en Renovación Anímica (queda 3/13 RC)
   Tormenta recupera 20 AG (Renovación Anímica) (170/170)
   Segador gasta 3 RC en Aqueronte (queda 0/13 RC)
   Aqueronte: 3 alma(s) consumida(s) → +60 daño
   Aqueronte de Segador: perfil 10/60/20, terror 2
   Segador ataca a JEFE AZ9 · O1 #2 (AP, quimico, habilidad): 5 éxitos [dados(7): [1,4,5,3,4,6,6]]
   [Defensa JEFE AZ9 · O1 #2] esquivar (pool 3 · penal -2): [1,6,5] → 2 éxitos
   JEFE AZ9 · O1 #2 esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre JEFE AZ9 · O1 #2: 100 neto (0 AG, 100 PS) [PS 1260/1370 · AG 380/480] | desglose: agravado bruto 130 [quimico] − RS(quimico) 30
   Imbuido: +40 quimico → neto 10 (RS 30)
   Segador cura 13 PS (Hambre Espectral) (380/380)
   [EE] JEFE AZ9 · O1 #2: +2 carga(s) de Terror (4/12)
   Segador ejecuta Ataque Zonal (AS + corte del Segador (zonal gratis): primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ9 · O1 #1: 0 daño (esquivar, restan 2)
     · Zonal → JEFE AZ9 · O1 #2: 0 daño (esquivar, restan 2)
   [Fin turno Segador] PS 380/380 · AG 17/150 · RC 0/13 · Flanqueando: JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1310/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   Segador reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, contundente): 5 éxitos [dados(7): [5,6,3,5,5,4,3]]
   Segador reacción con AG insuficiente: 4 → 3 éxitos (−1)
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [4,2,6,6,3] → 3 éxitos
   Segador esquiva parcialmente (3 vs 5 → resta 3, entran 2)
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, electrico): 2 éxitos [dados(5): [2,6,5,1,1] · penal -2]
   → Impacto sobre Segador: 185 neto (0 AG, 185 PS) [PS 195/380 · AG 0/150] | desglose: critico bruto 195 [electrico] − RS(electrico) 10
   Segador recibe daño a PS estando expuesto: +15 AG
   [Fin turno JEFE AZ9 · O1 #1] PS 1310/1370 · AG 480/480 · RC 24/24 · Cargas: Terror 6

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1205/1370 · AG 398/480 · RC 24/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, perforante): 1 éxito [dados(7): [2,2,2,4,1,1,2] · desv -1 (targetting)]
   [Defensa Tormenta] contraataque (pool 5 · prof +1 · penal -2): [3,2,6,6,1] → 3 éxitos
   Defensa contraataque de Tormenta (3 vs 1): ataque anulado
   Contraataque exitoso de Tormenta (3 vs 1): impacta a JEFE AZ9 · O1 #2 sin reacción
   Tormenta ataca a JEFE AZ9 · O1 #2 (contraataque, cortante): 2 éxitos [dados(5): [3,2,6,6,1]]
   → Impacto sobre JEFE AZ9 · O1 #2: 45 neto (0 AG, 45 PS) [PS 1205/1370 · AG 408/480] | desglose: agravado bruto 85 [cortante] − RS(cortante) 40
   [EE] JEFE AZ9 · O1 #2: +4 carga(s) de Aturdimiento (4/12)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, contundente): 1 éxito [dados(5): [4,3,1,3,1] · desv -1 (targetting) · penal -2]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [1,4,3,3,3] → 2 éxitos
   Defensa esquivar de Tormenta (2 vs 1): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 3/13 RC)
   [EE] JEFE AZ9 · O1 #2: +1 carga(s) de Aturdimiento (5/12)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   [Fin turno JEFE AZ9 · O1 #2] PS 1205/1370 · AG 398/480 · RC 24/24 · Cargas: Terror 4, Cansancio 1, Aturdimiento 5

── Turno — Arquitecto [PJ] · PS 358/380 · AG 74/160 · RC 7/11
   Arquitecto +2 RC por ataques recibidos (Vanguardia) (9/11)
   Arquitecto recupera 16 AG
   Arquitecto +1 RC (10/11)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/11 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)
   Arquitecto ataca con AS: −2 dados (7→5)
   Arquitecto ataca a JEFE AZ9 · O1 #1 (AS, perforante): 4 éxitos [dados(5): [4,2,6,5,5] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · penal -2): [6,6,5,1,3] → 3 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #1 (0 daño) | bruto 20 [perforante] − RS(perforante) 40
   [EE] JEFE AZ9 · O1 #1: +1 carga(s) de Cansancio (1/12)
   [Fin turno Arquitecto] PS 358/380 · AG 74/160 · RC 7/11

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: JEFE AZ9 · O1 #1 (PS 1310/1370) → JEFE AZ9 · O1 #2 (PS 1205/1370) → Tormenta (PS 325/350) → Segador (PS 195/380) → JEFE AZ9 · O1 #1 (PS 1310/1370) → JEFE AZ9 · O1 #2 (PS 1205/1370) → Arquitecto (PS 358/380)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1290/1370 · AG 470/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente, habilidad): 5 éxitos [dados(7): [5,1,5,1,6,6,4]]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [3,2,1,2,2] → 1 éxito
   Tormenta esquiva parcialmente (1 vs 5 → resta 1, entran 4)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   Segador reacciona con AG insuficiente (15/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, arcano, habilidad): 5 éxitos [dados(7): [5,1,5,1,6,6,4]]
   Segador reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [3,2,2,3,2] → 0 éxitos
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 3 éxitos [dados(5): [3,5,6,3,4] · desv -1 (targetting) · penal -2]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [5,4,2,6,4] → 5 éxitos
   Defensa esquivar de Tormenta (5 vs 3): ataque anulado
   Tormenta gasta 1 RC en Descarga Eléctrica (queda 2/13 RC)
   [EE] JEFE AZ9 · O1 #1: +1 carga(s) de Aturdimiento (1/12)
   Descarga Eléctrica de Tormenta: 40 electrico + Aturdimiento 1
   [Fin turno JEFE AZ9 · O1 #1] PS 1290/1370 · AG 470/480 · RC 24/24 · Cargas: Terror 6, Cansancio 1, Aturdimiento 1

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1205/1370 · AG 446/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, perforante, habilidad): 2 éxitos [dados(7): [2,3,2,2,5,2,5]]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [5,4,6,4,6] → 5 éxitos
   Defensa bloquear de Arquitecto (5 vs 2): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, quimico): 3 éxitos [dados(5): [4,6,6,1,3] · penal -2]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [5,4,5,1,6] → 4 éxitos
   Defensa bloquear de Arquitecto (4 vs 3): ataque anulado
   [Fin turno JEFE AZ9 · O1 #2] PS 1205/1370 · AG 446/480 · RC 24/24 · Cargas: Terror 4, Cansancio 1, Aturdimiento 5

── Turno — Tormenta [PJ] · PS 325/350 · AG 37/170 · RC 1/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (6/13)
   Tormenta recupera 17 AG
   Tormenta +2 RC (8/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 5/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +68 AG (−3 RC)
   Tormenta gasta 3 RC en Electricidad Dirigida (queda 2/13 RC)
   Electricidad Dirigida de Tormenta: perfil 50/15/20, Aturdimiento 2
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, electrico, habilidad): 3 éxitos [dados(7): [6,4,1,3,1,1,6]]
   [Defensa JEFE AZ9 · O1 #1] esquivar (pool 3 · penal -2): [2,2,3] → 0 éxitos
   → Impacto sobre JEFE AZ9 · O1 #1: 35 neto (35 AG, 0 PS) [PS 1290/1370 · AG 415/480] | desglose: agravado bruto 65 [electrico] − RS(electrico) 30
   Electricidad Dirigida: +18 directo a PS contra objetivo vulnerable/aturdido
   [EE] JEFE AZ9 · O1 #1: +2 carga(s) de Aturdimiento (3/12)
   Tormenta compra AA AS (−20 AG, 135 AG)
   Tormenta ataca con AS: −2 dados (7→5)
   Tormenta ataca a JEFE AZ9 · O1 #1 (AS, cortante): 2 éxitos [dados(5): [3,6,5,3,2] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · penal -2): [6,4,2,4,4] → 4 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #1 (4 vs 2): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #1 (4 vs 2): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #1 ataca a Tormenta (contraataque, contundente): 2 éxitos [dados(5): [6,4,2,4,4]]
   → Impacto sobre Tormenta: 98 neto (98 AG, 0 PS) [PS 325/350 · AG 37/170] | desglose: agravado bruto 108 [contundente] − RS(contundente) 10
   Tormenta gasta 1 RC en Canalización Magnética (queda 1/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   [Fin turno Tormenta] PS 325/350 · AG 37/170 · RC 1/13

── Turno — Segador [PJ] · PS 255/380 · AG 15/150 · RC 1/13
   Segador +3 RC por ataques recibidos (Vanguardia) (3/13)
   Segador recupera 15 AG
   Segador +2 RC (5/13)
   Segador gasta 3 RC en Renovación Anímica (queda 2/13 RC)
   Tormenta recupera 51 AG (Renovación Anímica) (88/170)
   Segador gasta 1 RC en Filo Mortuorio (queda 1/13 RC)
   Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
   Segador toma la retaguardia de JEFE AZ9 · O1 #1 (AP 67%)
   Segador ataca con AS: −2 dados (7→5)
   Segador ataca a JEFE AZ9 · O1 #1 (AS, cortante): 3 éxitos (por la espalda: crítico asegurado) [dados(5): [3,1,5,4,6] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · desv -1 · penal -2): [1,3,2,2,4] → 1 éxito
   JEFE AZ9 · O1 #1 contraataca parcialmente (1 vs 3 → resta 1, entran 2)
   Segador impacta por la espalda: crítico asegurado (2 éxitos)
   Propagación de Arma libre curva (peso 6): JEFE AZ9 · O1 #2 recibe 75 de daño
   → Impacto sobre JEFE AZ9 · O1 #1: 115 neto (0 AG, 115 PS) [PS 1157/1370 · AG 335/480] | desglose: critico bruto 155 [cortante] − RS(cortante) 40
   Imbuido: +40 quimico → neto 10 (RS 30)
   Segador cura 60 PS (Hambre Espectral) (255/380)
   [EE] JEFE AZ9 · O1 #1: +3 carga(s) de Terror (9/12)
   [Fin turno Segador] PS 255/380 · AG 15/150 · RC 1/13 · Flanqueando: JEFE AZ9 · O1 #1

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1137/1370 · AG 383/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 3, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AP, contundente, habilidad): 1 éxito [dados(7): [1,2,3,5,3,3,1]]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [3,3,2,6,5] → 2 éxitos
   Defensa bloquear de Arquitecto (2 vs 1): ataque anulado
   → Acción Secundaria (AS):
   Arquitecto reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, cortante): 2 éxitos [dados(5): [4,1,2,2,6] · penal -2]
   Arquitecto reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa Arquitecto] bloquear (pool 5 · penal -2 · penal -1 éxito): [3,1,4,2,6] → 1 éxito
   Arquitecto bloquea parcialmente (1 vs 2 → resta 1, entran 1)
   Arquitecto: una inmunidad consume el impacto (1 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   [Fin turno JEFE AZ9 · O1 #1] PS 1137/1370 · AG 383/480 · RC 24/24 · Cargas: Terror 9, Cansancio 1, Aturdimiento 3

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1120/1370 · AG 480/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 3, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, perforante, habilidad): 2 éxitos [dados(7): [3,5,1,6,1,2,3]]
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, perforante): 4 éxitos [dados(5): [5,5,3,5,4] · penal -2]
   → Impacto sobre Arquitecto: 106 neto (0 AG, 106 PS) [PS 252/380 · AG 0/160] | desglose: critico bruto 146 [perforante] − RS(perforante) 40
   Arquitecto recibe daño a PS estando expuesto: +16 AG
   [Fin turno JEFE AZ9 · O1 #2] PS 1120/1370 · AG 480/480 · RC 24/24 · Cargas: Terror 4, Cansancio 1, Aturdimiento 5

── Turno — Arquitecto [PJ] · PS 252/380 · AG 12/160 · RC 8/11
   Arquitecto +3 RC por ataques recibidos (Vanguardia) (10/11)
   Arquitecto recupera 16 AG
   Arquitecto +1 RC (11/11)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 8/11 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)
   Arquitecto ataca con AS: −2 dados (7→5)
   Arquitecto ataca a JEFE AZ9 · O1 #1 (AS, perforante): 4 éxitos [dados(5): [1,4,4,4,5] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · desv -1 · penal -2): [5,6,6,5,6] → 5 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #1 (5 vs 4): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #1 (5 vs 4): impacta a Arquitecto sin reacción
   JEFE AZ9 · O1 #1 ataca a Arquitecto (contraataque, cortante): 1 éxito [dados(5): [5,6,6,5,6]]
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   Arquitecto compra AA AS (−20 AG, 12 AG)
   Arquitecto ataca con AS: −2 dados (7→5)
   Arquitecto ataca a JEFE AZ9 · O1 #1 (AS, perforante): 5 éxitos [dados(5): [4,5,5,5,4] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · desv -1 · penal -2): [3,6,3,6,2] → 2 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre JEFE AZ9 · O1 #1: 25 neto (0 AG, 25 PS) [PS 1102/1370 · AG 303/480] | desglose: agravado bruto 65 [perforante] − RS(perforante) 40
   [EE] JEFE AZ9 · O1 #1: +2 carga(s) de Cansancio (3/12)
   [Fin turno Arquitecto] PS 252/380 · AG 12/160 · RC 8/11

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: JEFE AZ9 · O1 #1 (PS 1102/1370) → JEFE AZ9 · O1 #2 (PS 1120/1370) → Tormenta (PS 325/350) → Segador (PS 255/380) → JEFE AZ9 · O1 #1 (PS 1102/1370) → JEFE AZ9 · O1 #2 (PS 1120/1370) → Arquitecto (PS 252/380)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1102/1370 · AG 291/480 · RC 24/24
   JEFE AZ9 · O1 #1 se levanta
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente): 3 éxitos [dados(7): [4,4,3,3,6,2,3]]
   [Defensa Tormenta] desviar (pool 5 · prof +1 · penal -2): [6,5,6,4,6] → 6 éxitos
   Defensa desviar de Tormenta (6 vs 3): ataque anulado
   Desvío (+3 dif., 6 vs 3): JEFE AZ9 · O1 #1 pierde 60 AG
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 3 éxitos [dados(5): [1,6,4,1,5] · penal -2]
   [Defensa Tormenta] desviar (pool 5 · prof +1 · penal -2): [6,6,1,3,2] → 3 éxitos
   Defensa desviar de Tormenta (3 vs 3): ataque anulado
   [Fin turno JEFE AZ9 · O1 #1] PS 1102/1370 · AG 291/480 · RC 24/24 · Cargas: Terror 9, Cansancio 3, Aturdimiento 3

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1110/1370 · AG 440/480 · RC 24/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, perforante): 4 éxitos [dados(7): [1,5,6,4,1,4,3]]
   [Defensa Tormenta] desviar (pool 5 · prof +1 · penal -2): [3,5,3,3,4] → 3 éxitos
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, contundente): 2 éxitos [dados(5): [4,1,6,1,2] · penal -2]
   [Defensa Tormenta] desviar (pool 5 · prof +1 · penal -2): [4,1,4,6,1] → 4 éxitos
   Defensa desviar de Tormenta (4 vs 2): ataque anulado
   Desvío (+2 dif., 4 vs 2): JEFE AZ9 · O1 #2 pierde 40 AG
   [Fin turno JEFE AZ9 · O1 #2] PS 1110/1370 · AG 440/480 · RC 24/24 · Cargas: Terror 4, Cansancio 1, Aturdimiento 5

── Turno — Tormenta [PJ] · PS 325/350 · AG 73/170 · RC 0/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (5/13)
   Tormenta recupera 17 AG
   Tormenta +2 RC (7/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 4/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +68 AG (−3 RC)
   Tormenta gasta 3 RC en Electricidad Dirigida (queda 1/13 RC)
   Electricidad Dirigida de Tormenta: perfil 50/15/20, Aturdimiento 2
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, electrico, habilidad): 5 éxitos [dados(7): [5,3,6,4,4,2,4]]
   [Defensa JEFE AZ9 · O1 #2] esquivar (pool 3 · penal -2): [2,1,1] → 0 éxitos
   → Impacto sobre JEFE AZ9 · O1 #2: 55 neto (55 AG, 0 PS) [PS 1110/1370 · AG 365/480] | desglose: critico bruto 85 [electrico] − RS(electrico) 30
   Electricidad Dirigida: +28 directo a PS contra objetivo vulnerable/aturdido
   [EE] JEFE AZ9 · O1 #2: +4 carga(s) de Aturdimiento (9/12)
   Tormenta compra AA AS (−20 AG, 73 AG)
   Tormenta ataca con AS: −2 dados (7→5)
   Tormenta ataca a JEFE AZ9 · O1 #1 (AS, cortante): 5 éxitos [dados(5): [5,5,5,4,5] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · penal -2): [6,6,2,5,4] → 4 éxitos
   JEFE AZ9 · O1 #1 contraataca parcialmente (4 vs 5 → resta 4, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #1 (0 daño) | bruto 10 [cortante] − RS(cortante) 40
   [EE] JEFE AZ9 · O1 #1: +1 carga(s) de Aturdimiento (4/12)
   Tormenta gasta 1 RC en Canalización Magnética (queda 0/13 RC)
   Canalización Magnética: Refuerzo Estado +2
   [Fin turno Tormenta] PS 325/350 · AG 73/170 · RC 0/13

── Turno — Segador [PJ] · PS 345/380 · AG 10/150 · RC 0/13
   Segador recupera 15 AG
   Segador +2 RC (3/13)
   Segador gasta 3 RC en Renovación Anímica (queda 0/13 RC)
   Arquitecto recupera 48 AG (Renovación Anímica) (60/160)
   Segador toma la retaguardia de JEFE AZ9 · O1 #1 (AP 67%)
   Segador ataca con AS: −2 dados (7→5)
   Segador ataca a JEFE AZ9 · O1 #1 (AS, cortante): 2 éxitos (por la espalda: crítico asegurado) [dados(5): [4,2,1,6,2] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · desv -1 · penal -2): [1,2,1,3,4] → 1 éxito
   JEFE AZ9 · O1 #1 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   Segador impacta por la espalda: crítico asegurado (1 éxito)
   → Impacto sobre JEFE AZ9 · O1 #1: 100 neto (0 AG, 100 PS) [PS 1002/1370 · AG 211/480] | desglose: critico bruto 140 [cortante] − RS(cortante) 40
   Segador cura 90 PS (Hambre Espectral) (345/380)
   [EE] JEFE AZ9 · O1 #1: +3 carga(s) de Terror (12/12)
   JEFE AZ9 · O1 #1 sufre Terror (1 ciclo)
   Segador compra AA AS (−20 AG, 10 AG)
   Segador ataca con AS: −2 dados (7→5)
   Segador ataca a JEFE AZ9 · O1 #2 (AS, cortante): 1 éxito [dados(5): [6,2,1,1,1] · penal -2]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · penal -2): [3,4,6,2,6] → 3 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #2 (3 vs 1): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #2 (3 vs 1): impacta a Segador sin reacción
   JEFE AZ9 · O1 #2 ataca a Segador (contraataque, perforante): 2 éxitos [dados(5): [3,4,6,2,6]]
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   [Fin turno Segador] PS 345/380 · AG 10/150 · RC 0/13 · Flanqueando: JEFE AZ9 · O1 #1

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 1002/1370 · AG 259/480 · RC 24/24
   JEFE AZ9 · O1 #1 recupera 48 AG
   Segador reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, arcano): 1 éxito [dados(7): [3,5,4,3,2,2,1]]
   Segador reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [1,1,5,1,3] → 1 éxito
   Defensa esquivar de Segador (1 vs 1): ataque anulado
   Esquive táctico: Segador toma la retaguardia de JEFE AZ9 · O1 #1 (30%, +0 dif.)
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, perforante): 2 éxitos [dados(5): [4,5,1,1,5] · penal -2]
   → Impacto sobre Segador: 165 neto (0 AG, 165 PS) [PS 180/380 · AG 0/150] | desglose: critico bruto 195 [perforante] − RS(perforante) 30
   Segador recibe daño a PS estando expuesto: +15 AG
   JEFE AZ9 · O1 #1 se recupera de Terror
   [Fin turno JEFE AZ9 · O1 #1] PS 1002/1370 · AG 259/480 · RC 24/24 · Cargas: Cansancio 3, Aturdimiento 4

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1072/1370 · AG 373/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, fuego): 4 éxitos [dados(7): [4,5,4,5,2,2,2]]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [4,6,6,4,3] → 5 éxitos
   Defensa esquivar de Tormenta (5 vs 4): ataque anulado
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, cortante): 4 éxitos [dados(5): [5,5,2,5,4] · penal -2]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [6,4,5,1,5] → 5 éxitos
   Defensa esquivar de Tormenta (5 vs 4): ataque anulado
   [Fin turno JEFE AZ9 · O1 #2] PS 1072/1370 · AG 373/480 · RC 24/24 · Cargas: Terror 4, Cansancio 1, Aturdimiento 9

── Turno — Arquitecto [PJ] · PS 252/380 · AG 36/160 · RC 7/11
   Arquitecto +1 RC por ataques recibidos (Vanguardia) (9/11)
   Arquitecto recupera 16 AG
   Arquitecto +1 RC (10/11)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/11 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)
   Arquitecto ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ9 · O1 #2: 0 daño (esquivar, restan 3)
     · Zonal → JEFE AZ9 · O1 #1: 0 daño (esquivar, restan 3)
   Arquitecto compra AA AS (−20 AG, 36 AG)
   Arquitecto ataca con AS: −2 dados (7→5)
   Arquitecto ataca a JEFE AZ9 · O1 #2 (AS, perforante): 3 éxitos [dados(5): [4,4,5,3,2] · penal -2]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · penal -2): [2,5,4,1,1] → 2 éxitos
   JEFE AZ9 · O1 #2 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre JEFE AZ9 · O1 #2 (0 daño) | bruto 20 [perforante] − RS(perforante) 40
   [EE] JEFE AZ9 · O1 #2: +1 carga(s) de Cansancio (2/12)
   [Fin turno Arquitecto] PS 252/380 · AG 36/160 · RC 7/11

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: JEFE AZ9 · O1 #1 (PS 1002/1370) → JEFE AZ9 · O1 #2 (PS 1072/1370) → Tormenta (PS 325/350) → Segador (PS 180/380) → JEFE AZ9 · O1 #1 (PS 1002/1370) → JEFE AZ9 · O1 #2 (PS 1072/1370) → Arquitecto (PS 252/380)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 992/1370 · AG 287/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente): 4 éxitos [dados(7): [4,1,6,3,4,1,5]]
   [Defensa Tormenta] desviar (pool 5 · prof +1 · penal -2): [1,5,4,3,1] → 3 éxitos
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   Tormenta reacciona con AG insuficiente (13/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, perforante): 3 éxitos [dados(5): [2,4,6,4,2] · penal -2]
   Tormenta reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [5,3,1,3,4] → 2 éxitos
   Tormenta esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Tormenta: 100 neto (0 AG, 100 PS) [PS 225/350 · AG 0/170] | desglose: critico bruto 130 [perforante] − RS(perforante) 30
   Tormenta recibe daño a PS estando expuesto: +17 AG
   [Fin turno JEFE AZ9 · O1 #1] PS 992/1370 · AG 287/480 · RC 24/24 · Cargas: Cansancio 3, Aturdimiento 4

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 1072/1370 · AG 361/480 · RC 24/24
   JEFE AZ9 · O1 #2 recupera 48 AG
   Tormenta reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AP, cortante): 4 éxitos [dados(7): [2,1,5,3,5,6,4] · desv -1 (targetting)]
   Tormenta reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [3,1,6,6,3] → 2 éxitos
   Tormenta esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre Tormenta: 116 neto (0 AG, 116 PS) [PS 109/350 · AG 0/170] | desglose: critico bruto 146 [cortante] − RS(cortante) 30
   Tormenta recibe daño a PS estando expuesto: +17 AG
   → Acción Secundaria (AS):
   Tormenta reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Tormenta (AS, contundente): 1 éxito [dados(5): [3,5,3,1,3] · desv -2 (targetting) · penal -2]
   Tormenta reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [1,5,6,3,1] → 2 éxitos
   Defensa esquivar de Tormenta (2 vs 1): ataque anulado
   Esquive táctico: Tormenta toma la retaguardia de JEFE AZ9 · O1 #2 (40%, +1 dif.)
   [Fin turno JEFE AZ9 · O1 #2] PS 1072/1370 · AG 361/480 · RC 24/24 · Cargas: Terror 4, Cansancio 2, Aturdimiento 9

── Turno — Tormenta [PJ] · PS 107/350 · AG 65/170 · RC 0/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (4/13)
   Tormenta recupera 17 AG
   Tormenta +2 RC (6/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +68 AG (−3 RC)
   Tormenta gasta 3 RC en Electricidad Dirigida (queda 0/13 RC)
   Electricidad Dirigida de Tormenta: perfil 50/15/20, Aturdimiento 2
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, electrico, habilidad): 6 éxitos [dados(7): [5,5,4,5,2,4,5]]
   [Defensa JEFE AZ9 · O1 #1] esquivar (pool 3 · penal -2): [1,4,6] → 2 éxitos
   JEFE AZ9 · O1 #1 esquiva parcialmente (2 vs 6 → resta 2, entran 4)
   → Impacto sobre JEFE AZ9 · O1 #1: 55 neto (55 AG, 0 PS) [PS 992/1370 · AG 212/480] | desglose: critico bruto 85 [electrico] − RS(electrico) 30
   Electricidad Dirigida: +28 directo a PS contra objetivo vulnerable/aturdido
   [EE] JEFE AZ9 · O1 #1: +2 carga(s) de Aturdimiento (6/12)
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, electrico, habilidad): 6 éxitos [dados(7): [5,5,4,5,2,4,5]]
   [Defensa JEFE AZ9 · O1 #2] esquivar (pool 3 · penal -2): [6,6,6] → 3 éxitos
   JEFE AZ9 · O1 #2 esquiva parcialmente (3 vs 6 → resta 3, entran 3)
   → Impacto sobre JEFE AZ9 · O1 #2: 35 neto (35 AG, 0 PS) [PS 1072/1370 · AG 306/480] | desglose: agravado bruto 65 [electrico] − RS(electrico) 30
   Electricidad Dirigida: +18 directo a PS contra objetivo vulnerable/aturdido
   [EE] JEFE AZ9 · O1 #2: +4 carga(s) de Aturdimiento (13/12)
   JEFE AZ9 · O1 #2 sufre Aturdimiento (1 ciclo)
   Tormenta compra AA AS (−20 AG, 65 AG)
   Tormenta ataca con AS: −2 dados (7→5)
   Tormenta ataca a JEFE AZ9 · O1 #2 (AS, cortante): 3 éxitos (por la espalda: crítico asegurado) [dados(5): [3,5,2,5,1] · prof +1 · penal -2]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · desv -1 · penal -2): [1,5,4,5,5] → 4 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #2 (4 vs 3): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #2 (4 vs 3): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #2 ataca a Tormenta (contraataque, perforante): 1 éxito [dados(5): [1,5,4,5,5]]
   → Impacto sobre Tormenta: 2 neto (0 AG, 2 PS) [PS 107/350 · AG 65/170] | desglose: basico bruto 32 [perforante] − RS(perforante) 30
   [Fin turno Tormenta] PS 107/350 · AG 65/170 · RC 0/13 · Flanqueando: JEFE AZ9 · O1 #2

── Turno — Segador [PJ] · PS 220/380 · AG 10/150 · RC 0/13
   Segador +3 RC por ataques recibidos (Vanguardia) (3/13)
   Segador recupera 15 AG
   Segador +2 RC (5/13)
   Segador gasta 3 RC en Renovación Anímica (queda 2/13 RC)
   Tormenta cura 85 PS (Renovación Anímica) (192/350)
   Segador gasta 1 RC en Sembrado (queda 1/13 RC)
   Sembrado: +3 Semilla(s) de Alma (brotarán al inicio del próximo turno)
   Sembrado: imbuir activo (+40 al siguiente ataque)
   Segador compra AA AS (−20 AG, 10 AG)
   Segador toma la retaguardia de JEFE AZ9 · O1 #2 (AP 67%)
   Segador ataca con AS: −2 dados (7→5)
   Segador ataca a JEFE AZ9 · O1 #2 (AS, cortante): 4 éxitos (por la espalda: crítico asegurado) [dados(5): [5,5,5,1,4] · penal -2]
   [Defensa JEFE AZ9 · O1 #2] contraataque (pool 5 · desv -1 · penal -2): [1,3,2,4,2] → 1 éxito
   JEFE AZ9 · O1 #2 contraataca parcialmente (1 vs 4 → resta 1, entran 3)
   Segador impacta por la espalda: crítico asegurado (3 éxitos)
   → Impacto sobre JEFE AZ9 · O1 #2: 115 neto (0 AG, 115 PS) [PS 939/1370 · AG 146/480] | desglose: critico bruto 155 [cortante] − RS(cortante) 40
   Imbuido: +40 quimico → neto 10 (RS 30)
   Segador cura 40 PS (Hambre Espectral) (220/380)
   [EE] JEFE AZ9 · O1 #2: +3 carga(s) de Terror (7/12)
   [EE] JEFE AZ9 · O1 #2: +1 carga(s) de Terror (8/12)
   Segador gasta 1 RC en Filo Mortuorio (queda 0/13 RC)
   Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
   [Fin turno Segador] PS 220/380 · AG 10/150 · RC 0/13 · Semillas 3/Almas 0 · Flanqueando: JEFE AZ9 · O1 #2

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 964/1370 · AG 260/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente): 3 éxitos [dados(7): [3,1,2,2,5,5,6] · desv -2 (targetting)]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [2,6,3,1,1] → 2 éxitos
   Tormenta esquiva parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Tormenta: 33 neto (33 AG, 0 PS) [PS 192/350 · AG 12/170] | desglose: basico bruto 43 [contundente] − RS(contundente) 10
   → Acción Secundaria (AS):
   Tormenta reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AS, cortante): 4 éxitos [dados(5): [4,4,6,2,6] · desv -2 (targetting) · penal -2]
   Tormenta reacción con AG insuficiente: 5 → 4 éxitos (−1)
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [4,4,6,1,5] → 4 éxitos
   Tormenta esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   → Impacto sobre Tormenta: 100 neto (0 AG, 100 PS) [PS 92/350 · AG 0/170] | desglose: critico bruto 130 [cortante] − RS(cortante) 30
   Tormenta recibe daño a PS estando expuesto: +17 AG
   [Fin turno JEFE AZ9 · O1 #1] PS 964/1370 · AG 260/480 · RC 24/24 · Cargas: Cansancio 3, Aturdimiento 6

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 919/1370 · AG 194/480 · RC 24/24
   JEFE AZ9 · O1 #2 +2 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, perforante): 4 éxitos [dados(7): [2,5,5,4,3,3,4]]
   [Defensa Arquitecto] bloquear (pool 5 · penal -2): [3,5,1,3,2] → 1 éxito
   Arquitecto bloquea parcialmente (1 vs 4 → resta 1, entran 3)
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   → Acción Secundaria (AS):
   Arquitecto reacciona con AG insuficiente (16/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, perforante): 4 éxitos [dados(5): [5,5,4,5,1] · penal -2]
   Arquitecto reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Arquitecto] bloquear (pool 5 · penal -2 · penal -1 éxito): [1,1,1,6,1] → 0 éxitos
   → Impacto sobre Arquitecto: 106 neto (0 AG, 106 PS) [PS 146/380 · AG 0/160] | desglose: critico bruto 146 [perforante] − RS(perforante) 40
   Arquitecto recibe daño a PS estando expuesto: +16 AG
   JEFE AZ9 · O1 #2 se recupera de Aturdimiento
   [Fin turno JEFE AZ9 · O1 #2] PS 919/1370 · AG 194/480 · RC 24/24 · Cargas: Terror 8, Cansancio 2

── Turno — Arquitecto [PJ] · PS 146/380 · AG 12/160 · RC 7/11
   Arquitecto +2 RC por ataques recibidos (Vanguardia) (9/11)
   Arquitecto recupera 16 AG
   Arquitecto +1 RC (10/11)
   Arquitecto gasta 3 RC en Placas Protectoras (queda 7/11 RC)
   Placas Protectoras: 3 inmunidades repartidas; placa explosiva activa (50 perforante al romperse)
   Arquitecto ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → JEFE AZ9 · O1 #1: 25 daño (esquivar, restan 4)
     · Zonal → JEFE AZ9 · O1 #2: 25 daño (esquivar, restan 4)
   [Fin turno Arquitecto] PS 146/380 · AG 12/160 · RC 7/11

FIN CICLO 5
```

##### Ciclo 6

```text
Orden: JEFE AZ9 · O1 #1 (PS 939/1370) → JEFE AZ9 · O1 #2 (PS 894/1370) → Tormenta (PS 92/350) → Segador (PS 220/380) → JEFE AZ9 · O1 #1 (PS 939/1370) → JEFE AZ9 · O1 #2 (PS 894/1370) → Arquitecto (PS 146/380)

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 909/1370 · AG 288/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 6, perfil 88/132/176)
   Segador reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Segador (AP, quimico, habilidad): 4 éxitos [dados(7): [4,3,3,5,3,4,4]]
   Segador reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Segador] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [3,3,3,2,3] → 0 éxitos
   Segador: una inmunidad consume el impacto (1 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   Tormenta reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, contundente, habilidad): 4 éxitos [dados(7): [4,3,3,5,3,4,4]]
   Tormenta reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2 · penal -1 éxito): [2,5,3,3,5] → 2 éxitos
   Tormenta esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Tormenta: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Tormenta: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Segador (AS, hielo): 2 éxitos [dados(5): [2,5,5,1,1] · penal -2]
   Segador: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Segador: 50 perforante en Circular 1 a JEFE AZ9 · O1 #1
   [Fin turno JEFE AZ9 · O1 #1] PS 909/1370 · AG 288/480 · RC 24/24 · Cargas: Cansancio 3, Aturdimiento 6

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 884/1370 · AG 222/480 · RC 24/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 6, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Segador (AP, quimico, habilidad): 3 éxitos [dados(7): [4,4,1,3,3,3,5]]
   Segador queda Moribundo
   Segador cae (KO)
   Segador recupera 15 AG (Almud) (15/150)
   Almud: Segador +1 Alma Brotada (1/7)
   → Impacto sobre Segador: 485 neto (0 AG, 485 PS) [PS -265/380 · AG 15/150] | desglose: critico bruto 495 [quimico] − RS(quimico) 10
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, psiquico): 2 éxitos [dados(5): [4,5,3,3,3] · penal -2]
   Arquitecto: una inmunidad consume el impacto (0 restantes)
   Placa Protectora de Arquitecto: 50 perforante en Circular 1 a JEFE AZ9 · O1 #2
   [Fin turno JEFE AZ9 · O1 #2] PS 884/1370 · AG 222/480 · RC 24/24 · Cargas: Terror 8, Cansancio 2

── Turno — Tormenta [PJ] · PS 79/350 · AG 65/170 · RC 0/13
   Tormenta +4 RC por ataques recibidos (Vanguardia) (4/13)
   Tormenta recupera 17 AG
   Tormenta +2 RC (6/13)
   Tormenta gasta 3 RC en Sobrecarga (queda 3/13 RC)
   Sobrecarga de Tormenta: 4 recuperaciones = +68 AG (−3 RC)
   Tormenta compra AA AS (−20 AG, 65 AG)
   Tormenta gasta 3 RC en Electricidad Dirigida (queda 0/13 RC)
   Electricidad Dirigida de Tormenta: perfil 50/15/20, Aturdimiento 2
   Tormenta ataca a JEFE AZ9 · O1 #2 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,6,4,6,2,1,3]]
   [Defensa JEFE AZ9 · O1 #2] esquivar (pool 3 · penal -2): [1,3,2] → 0 éxitos
   → Impacto sobre JEFE AZ9 · O1 #2: 55 neto (55 AG, 0 PS) [PS 884/1370 · AG 147/480] | desglose: critico bruto 85 [electrico] − RS(electrico) 30
   [EE] JEFE AZ9 · O1 #2: +2 carga(s) de Aturdimiento (2/12)
   Tormenta ataca a JEFE AZ9 · O1 #1 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,6,4,6,2,1,3]]
   [Defensa JEFE AZ9 · O1 #1] esquivar (pool 3 · penal -2): [4,2,6] → 2 éxitos
   JEFE AZ9 · O1 #1 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre JEFE AZ9 · O1 #1: 35 neto (35 AG, 0 PS) [PS 909/1370 · AG 233/480] | desglose: agravado bruto 65 [electrico] − RS(electrico) 30
   Electricidad Dirigida: +18 directo a PS contra objetivo vulnerable/aturdido
   [EE] JEFE AZ9 · O1 #1: +2 carga(s) de Aturdimiento (8/12)
   Tormenta ataca con AS: −2 dados (7→5)
   Tormenta ataca a JEFE AZ9 · O1 #1 (AS, cortante): 3 éxitos [dados(5): [5,5,5,2,1] · penal -2]
   [Defensa JEFE AZ9 · O1 #1] contraataque (pool 5 · penal -2): [4,5,2,4,6] → 4 éxitos
   Defensa contraataque de JEFE AZ9 · O1 #1 (4 vs 3): ataque anulado
   Contraataque exitoso de JEFE AZ9 · O1 #1 (4 vs 3): impacta a Tormenta sin reacción
   JEFE AZ9 · O1 #1 ataca a Tormenta (contraataque, perforante): 1 éxito [dados(5): [4,5,2,4,6]]
   → Impacto sobre Tormenta: 13 neto (0 AG, 13 PS) [PS 79/350 · AG 65/170] | desglose: basico bruto 43 [perforante] − RS(perforante) 30
   [Fin turno Tormenta] PS 79/350 · AG 65/170 · RC 0/13

── Turno — JEFE AZ9 · O1 #1 [AZ] · PS 891/1370 · AG 241/480 · RC 24/24
   JEFE AZ9 · O1 #1 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #1 recupera 48 AG
   JEFE AZ9 · O1 #1 desata habilidad de daño máximo (turno 6, perfil 88/132/176)
   JEFE AZ9 · O1 #1 ataca a Tormenta (AP, cortante, habilidad): 4 éxitos [dados(7): [1,5,5,4,3,1,6] · desv -1 (targetting)]
   [Defensa Tormenta] esquivar (pool 5 · prof +1 · penal -2): [3,3,1,1,4] → 2 éxitos
   Tormenta esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   Tormenta queda Moribundo
   → Impacto sobre Tormenta: 190 neto (0 AG, 190 PS) [PS -111/350 · AG 0/170] | desglose: agravado bruto 220 [cortante] − RS(cortante) 30
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #1 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #1 ataca a Arquitecto (AS, contundente): 1 éxito [dados(5): [1,5,1,1,3] · penal -2]
   Arquitecto queda Expuesto
   → Impacto sobre Arquitecto: 13 neto (12 AG, 1 PS) [PS 145/380 · AG 0/160] | desglose: basico bruto 43 [contundente] − RS(contundente) 30
   Arquitecto recibe daño a PS estando expuesto: +16 AG
   [Fin turno JEFE AZ9 · O1 #1] PS 891/1370 · AG 241/480 · RC 24/24 · Cargas: Cansancio 3, Aturdimiento 8

── Turno — JEFE AZ9 · O1 #2 [AZ] · PS 884/1370 · AG 175/480 · RC 24/24
   JEFE AZ9 · O1 #2 +1 RC por daño a PS (24/24)
   JEFE AZ9 · O1 #2 recupera 48 AG
   JEFE AZ9 · O1 #2 desata habilidad de daño máximo (turno 6, perfil 110/165/220)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AP, fuego, habilidad): 2 éxitos [dados(7): [2,6,1,2,2,1,6]]
   Arquitecto queda Moribundo
   → Impacto sobre Arquitecto: 245 neto (0 AG, 245 PS) [PS -100/380 · AG 0/160] | desglose: agravado bruto 275 [fuego] − RS(fuego) 30
   → Acción Secundaria (AS):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, cortante): 1 éxito [dados(5): [3,3,2,1,5] · penal -2]
   → Impacto sobre Arquitecto: 57 neto (0 AG, 57 PS) [PS -157/380 · AG 0/160] | desglose: critico bruto 97 [cortante] − RS(cortante) 40
   → Acción Adicional (−20 AG):
   JEFE AZ9 · O1 #2 ataca con AS: −2 dados (7→5)
   JEFE AZ9 · O1 #2 ataca a Arquitecto (AS, perforante): 2 éxitos [dados(5): [2,4,6,3,2] · penal -2]
   Arquitecto cae (KO)
   → Impacto sobre Arquitecto: 106 neto (0 AG, 106 PS) [PS -263/380 · AG 0/160] | desglose: critico bruto 146 [perforante] − RS(perforante) 40
   [Fin turno JEFE AZ9 · O1 #2] PS 884/1370 · AG 175/480 · RC 24/24 · Cargas: Terror 8, Cansancio 2, Aturdimiento 2

FIN CICLO 6
```

**Fin de la oleada 1:** ganador Enemigo · 6 ciclos · PJ vivos 0/3 · Enemigos vivos 2/2.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Segador | Caído | -265 / 380 | 15 / 150 | 0 / 13 | 560 | 871 | Renovación Anímica<br>Granjero de Aura<br>Filo Mortuorio<br>Aqueronte<br>Sembrado <br>(13 activaciones) | 10 |
| Tormenta | Caído | -111 / 350 | 0 / 170 | 0 / 13 | 605 | 677 | Canalización Magnética<br>Electricidad Dirigida<br>Descarga Eléctrica<br>Forma Tormenta<br>Sobrecarga <br>(7 activaciones) | 20 |
| Arquitecto | Caído | -263 / 380 | 0 / 160 | 7 / 11 | 125 | 701 | Placas Protectoras <br>(5 activaciones) | 12 |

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
- **Variantes enemigas:** controlador, area, heavy, light

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Chamán | Duelista | FUE 5 / TEC 7 / AGI 3 / CON 7 / VOL 4 / MEN 3 / CAR 7 | PS 350 / AG 160 / RS 240 / RC 13 / Carga 8 | A6 · E1 · guardia W1 [2/2/2] (cortante) | Familiar Espiritual<br>Apoptosis<br>Aullido Profano<br>Caverna<br>Camada |
| Futurista | Vanguardia | FUE 5 / TEC 7 / AGI 3 / CON 7 / VOL 4 / MEN 7 / CAR 3 | PS 320 / AG 150 / RS 490 / RC 10 / Carga 8 | A1 · E1 · curva W6 [6/2/1] (contundente) | Piezas de Armadura<br>Prototipos de Robótica<br>Termodinámica Aplicada<br>Infraestructura de Red<br>Defensas Adaptativas<br>Deus Ex Machina |
| Tejedor | Vanguardia | FUE 7 / TEC 7 / AGI 4 / CON 4 / VOL 4 / MEN 3 / CAR 7 | PS 380 / AG 170 / RS 190 / RC 9 / Carga 17 | A0 · E3 · guardia W9 [6/1/5] (contundente) | Hilos<br>Proyectil Bramante<br>Arma Viscosa<br>Retroceso de Seda<br>Jardín de Seda<br>Trampa de Tarántula |
| Velocista | Vanguardia | FUE 5 / TEC 7 / AGI 7 / CON 7 / VOL 4 / MEN 3 / CAR 3 | PS 440 / AG 210 / RS 120 / RC 7 / Carga 8 | A1 · E3 · curva W3 [1/2/4] (cortante) | Combinación Lumínica<br>Gancho<br>Flujo<br>Patada Quebradora<br>Esquive Perfecto<br>Tag |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ9 · controlador · O1 #1 | 9 | controlador | 396 | 240 | 310 | 120 | 190 | 7 | 195 | 395 | 12 |
| AZ9 · area · O1 #2 | 9 | area | 440 | 240 | 310 | 120 | 190 | 7 | 146 | 494 | 12 |
| AZ9 · heavy · O1 #3 | 9 | heavy | 572 | 192 | 310 | 120 | 190 | 7 | 146 | 494 | 12 |
| AZ9 · light · O1 #4 | 9 | light | 352 | 264 | 310 | 120 | 190 | 7 | 244 | 244 | 12 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: AZ9 · heavy · O1 #3 (PS 572/572) → AZ9 · controlador · O1 #1 (PS 396/396) → AZ9 · light · O1 #4 (PS 352/352) → Velocista (PS 440/440) → Tejedor (PS 380/380) → Chamán (PS 350/350) → AZ9 · area · O1 #2 (PS 440/440) → Futurista (PS 320/320)

── Turno — AZ9 · heavy · O1 #3 [AZ] · PS 572/572 · AG 192/192 · RC 4/12
   AZ9 · heavy · O1 #3 recupera 19 AG
   AZ9 · heavy · O1 #3 +4 RC (4/12)
   AZ9 · heavy · O1 #3 ataca a Futurista (AP, cortante): 4 éxitos [dados(7): [3,1,4,5,5,1,6]]
   [Defensa Futurista] contraataque (pool 5 · penal -2): [2,2,2,6,5] → 2 éxitos
   Futurista contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre Futurista: 1 neto (0 AG, 1 PS) [PS 319/320 · AG 110/150] | desglose: agravado bruto 81 [cortante] − RS(cortante) 80
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #3 ataca a Futurista (AS, perforante): 5 éxitos [dados(5): [4,5,4,6,6] · penal -2]
   [Defensa Futurista] bloquear (pool 3 · penal -2): [5,1,1] → 1 éxito
   Futurista bloquea parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre Futurista: 76 neto (0 AG, 76 PS) [PS 243/320 · AG 90/150] | desglose: critico bruto 146 [perforante] − RS(perforante) 70
   [Fin turno AZ9 · heavy · O1 #3] PS 572/572 · AG 192/192 · RC 4/12

── Turno — AZ9 · controlador · O1 #1 [AZ] · PS 396/396 · AG 220/240 · RC 4/12
   AZ9 · controlador · O1 #1 recupera 24 AG
   AZ9 · controlador · O1 #1 +4 RC (4/12)
   AZ9 · controlador · O1 #1 ataca a Tejedor (AP, psiquico): 1 éxito [dados(7): [1,2,1,2,1,3,5] · desv -1 (targetting)]
   [Defensa Tejedor] contraataque (pool 5 · penal -2): [2,5,2,6,3] → 2 éxitos
   Defensa contraataque de Tejedor (2 vs 1): ataque anulado
   Contraataque exitoso de Tejedor (2 vs 1): impacta a AZ9 · controlador · O1 #1 sin reacción
   Tejedor ataca a AZ9 · controlador · O1 #1 (contraataque, contundente): 1 éxito [dados(5): [2,5,2,6,3]]
   → Impacto sobre AZ9 · controlador · O1 #1: 20 neto (20 AG, 0 PS) [PS 396/396 · AG 220/240] | desglose: basico bruto 60 [contundente] − RS(contundente) 40
   [EE] AZ9 · controlador · O1 #1: +1 carga(s) de Parálisis (1/6)
   → Acción Secundaria (AS):
   AZ9 · controlador · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O1 #1 ataca a Tejedor (AS, perforante): 2 éxitos [dados(5): [5,1,1,5,2] · desv -1 (targetting) · penal -2]
   [Defensa Tejedor] bloquear (pool 5 · prof +1 · penal -2): [6,5,3,5,2] → 4 éxitos
   Defensa bloquear de Tejedor (4 vs 2): ataque anulado
   Tejedor gasta 1 RC en Rechazo Enredado (queda 4/9 RC)
   [EE] AZ9 · controlador · O1 #1: +2 carga(s) de Parálisis (3/6)
   Rechazo Enredado (Bloqueo): AZ9 · controlador · O1 #1 recibe Parálisis 2
   [Fin turno AZ9 · controlador · O1 #1] PS 396/396 · AG 220/240 · RC 4/12 · Cargas: Parálisis 3

── Turno — AZ9 · light · O1 #4 [AZ] · PS 352/352 · AG 264/264 · RC 4/12
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 +4 RC (4/12)
   AZ9 · light · O1 #4 ataca a Chamán (AP, cortante): 5 éxitos [dados(7): [6,1,5,1,6,5,4] · desv -2 (targetting)]
   [Defensa Chamán] contraataque (pool 5 · penal -2): [1,1,6,6,2] → 2 éxitos
   Chamán contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre Chamán: 85 neto (0 AG, 85 PS) [PS 265/350 · AG 120/160] | desglose: agravado bruto 135 [cortante] − RS(cortante) 50
   → Acción Secundaria (AS):
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Chamán (AS, perforante): 2 éxitos [dados(5): [2,3,6,1,6] · desv -3 (targetting) · penal -2]
   [Defensa Chamán] rebatir (pool 5 · penal -2): [3,5,2,1,3] → 1 éxito
   → Impacto sobre Chamán: 95 neto (0 AG, 95 PS) [PS 170/350 · AG 100/160] | desglose: agravado bruto 135 [perforante] − RS(perforante) 40
   [Fin turno AZ9 · light · O1 #4] PS 352/352 · AG 264/264 · RC 4/12

── Turno — Velocista [PJ] · PS 428/440 · AG 210/210 · RC 1/7
   Velocista recupera 21 AG
   Velocista gasta 3 RC en Tag (queda 1/7 RC)
   Tag de Velocista: perfil 30/45/60
   Velocista ataca a AZ9 · heavy · O1 #3 (AP, cortante, habilidad): 3 éxitos [dados(7): [1,6,4,3,2,5,2]]
   [Defensa AZ9 · heavy · O1 #3] contraataque (pool 5 · penal -2): [5,1,6,5,5] → 4 éxitos
   Defensa contraataque de AZ9 · heavy · O1 #3 (4 vs 3): ataque anulado
   Contraataque exitoso de AZ9 · heavy · O1 #3 (4 vs 3): impacta a Velocista sin reacción
   AZ9 · heavy · O1 #3 ataca a Velocista (contraataque, fuego): 1 éxito [dados(5): [5,1,6,5,5]]
   → Impacto sobre Velocista: 12 neto (0 AG, 12 PS) [PS 428/440 · AG 210/210] | desglose: basico bruto 32 [fuego] − RS(fuego) 20
   [Fin turno Velocista] PS 428/440 · AG 210/210 · RC 1/7 · TerrenoDif

── Turno — Tejedor [PJ] · PS 380/380 · AG 127/170 · RC 1/9
   Tejedor +2 RC por ataques recibidos (Vanguardia) (6/9)
   Tejedor recupera 17 AG
   Tejedor +1 RC (7/9)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 1/9 RC)
   [EE] AZ9 · light · O1 #4: +3 carga(s) de Parálisis (3/6)
   [EE] AZ9 · controlador · O1 #1: +3 carga(s) de Parálisis (6/6)
   AZ9 · controlador · O1 #1 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   [EE] AZ9 · area · O1 #2: +3 carga(s) de Parálisis (3/6)
   [EE] AZ9 · heavy · O1 #3: +3 carga(s) de Parálisis (3/6)
   Trampa de Tarántula: 4 afectado(s), 120 contundente y Parálisis 3 a cada uno
   [Fin turno Tejedor] PS 380/380 · AG 127/170 · RC 1/9 · TerrenoDif

── Turno — Chamán [PJ] · PS 210/350 · AG 116/160 · RC 3/13
   Chamán recupera 16 AG
   Chamán +2 RC (9/13)
   Chamán gasta 1 RC en Familiar Espiritual (queda 8/13 RC)
   Familiar Espiritual: Chamán invoca su familiar (7 inmunidades, 350 PS)
   Chamán gasta 2 RC en Tándem familiar (queda 6/13 RC)
   Tándem: el familiar golpea a AZ9 · heavy · O1 #3 (55 arcano)
   Chamán cura 40 PS (Transfusión Anímica (aliado)) (210/350)
   Chamán gasta 3 RC en Aullido Profano (queda 3/13 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · controlador · O1 #1 (AS, arcano, habilidad): 3 éxitos [dados(5): [3,4,6,6,1] · penal -2]
   [Defensa AZ9 · controlador · O1 #1] rebatir (pool 2 · desv -2 · penal -2): [1,2] → 0 éxitos
   → Impacto sobre AZ9 · controlador · O1 #1: 35 neto (0 AG, 35 PS) [PS 361/396 · AG 120/240] | desglose: agravado bruto 65 [arcano] − RS(arcano) 30
   [EE] AZ9 · controlador · O1 #1: +4 carga(s) de Fractura (4/6)
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · heavy · O1 #3 (AS, arcano, habilidad): 3 éxitos [dados(5): [3,4,6,6,1] · penal -2]
   [Defensa AZ9 · heavy · O1 #3] rebatir (pool 5 · penal -2): [5,1,1,1,2] → 1 éxito
   → Impacto sobre AZ9 · heavy · O1 #3: 35 neto (0 AG, 35 PS) [PS 482/572 · AG 2/192] | desglose: agravado bruto 65 [arcano] − RS(arcano) 30
   [EE] AZ9 · heavy · O1 #3: +4 carga(s) de Fractura (4/6)
   [Fin turno Chamán] PS 210/350 · AG 116/160 · RC 3/13 · TerrenoDif

── Turno — AZ9 · area · O1 #2 [AZ] · PS 440/440 · AG 194/240 · RC 4/12
   AZ9 · area · O1 #2 recupera 24 AG
   AZ9 · area · O1 #2 +4 RC (4/12)
   AZ9 · area · O1 #2 ataca a Velocista (AP, cortante): 2 éxitos [dados(7): [2,1,3,1,2,6,6]]
   Velocista gasta 1 RC en Esquive Perfecto (reacción) (queda 0/7 RC)
   Reacción Esquive Perfecto (1 RC): nueva defensa 4 vs 2
   [Defensa Velocista] esquivar (pool 5 · prof +1 · penal -2): [3,2,4,4,2] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 20 AG al esquivar
   AZ9 · area · O1 #2 ataca a Chamán (AP, perforante): 2 éxitos [dados(7): [2,1,3,1,2,6,6]]
   → Impacto sobre Chamán: 41 neto (0 AG, 41 PS) [PS 169/350 · AG 116/160] | desglose: agravado bruto 81 [perforante] − RS(perforante) 40
   → Acción Secundaria (AS):
   AZ9 · area · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · area · O1 #2 ataca a Velocista (AS, cortante): 4 éxitos [dados(5): [4,5,3,4,4] · penal -2]
   [Defensa Velocista] esquivar (pool 5 · prof +1 · penal -2): [5,5,1,4,4] → 5 éxitos
   Defensa esquivar de Velocista (5 vs 4): ataque anulado
   Vibración: Velocista recupera 20 AG al esquivar
   [Fin turno AZ9 · area · O1 #2] PS 440/440 · AG 194/240 · RC 4/12 · Cargas: Parálisis 3

── Turno — Futurista [PJ] · PS 243/320 · AG 85/150 · RC 4/10
   Futurista +2 RC por ataques recibidos (Vanguardia) (7/10)
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 1/3)
   Futurista recupera 15 AG
   Futurista +1 RC (8/10)
   Futurista gasta 3 RC en Infraestructura de Red (queda 5/10 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · heavy · O1 #3; detonará al inicio del siguiente turno
   Prototipos de Robótica de Futurista: perfil 20/45/20
   AZ9 · heavy · O1 #3 reacciona con AG insuficiente (2/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · heavy · O1 #3 (AS, electrico, habilidad): 4 éxitos [dados(5): [4,4,4,3,4] · penal -2]
   AZ9 · heavy · O1 #3 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa AZ9 · heavy · O1 #3] bloquear (pool 5 · penal -2 · penal -1 éxito): [4,2,3,5,4] → 2 éxitos
   AZ9 · heavy · O1 #3 bloquea parcialmente (2 vs 4 → resta 2, entran 2)
   Propagación de Arma libre curva (peso 6): AZ9 · controlador · O1 #1 recibe 25 de daño
   → Impacto sobre AZ9 · heavy · O1 #3: 55 neto (0 AG, 55 PS) [PS 427/572 · AG 0/192] | desglose: critico bruto 85 [electrico] − RS(electrico) 30
   AZ9 · heavy · O1 #3 recibe daño a PS estando expuesto: +19 AG
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 4/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   Futurista: cambio de pieza gratuito (Adaptación Refinada → Termodinámica Aplicada)
   Futurista compra AA AS (−20 AG, 85 AG)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · area · O1 #2 (AS, contundente): 2 éxitos [dados(5): [2,3,3,5,4] · penal -2]
   [Defensa AZ9 · area · O1 #2] contraataque (pool 5 · penal -2): [1,1,4,6,5] → 3 éxitos
   Defensa contraataque de AZ9 · area · O1 #2 (3 vs 2): ataque anulado
   Contraataque exitoso de AZ9 · area · O1 #2 (3 vs 2): impacta a Futurista sin reacción
   AZ9 · area · O1 #2 ataca a Futurista (contraataque, hielo): 1 éxito [dados(5): [1,1,4,6,5]]
   → Impacto absorbido sobre Futurista (0 daño) | bruto 32 [hielo] − RS(hielo) 60
   [Fin turno Futurista] PS 243/320 · AG 85/150 · RC 4/10 · TerrenoDif

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ9 · heavy · O1 #3 (PS 427/572) → AZ9 · controlador · O1 #1 (PS 361/396) → AZ9 · light · O1 #4 (PS 352/352) → Velocista (PS 428/440) → Tejedor (PS 380/380) → Chamán (PS 169/350) → AZ9 · area · O1 #2 (PS 440/440) → Futurista (PS 243/320)

── Turno — AZ9 · heavy · O1 #3 [AZ] · PS 427/572 · AG 38/192 · RC 11/12
   AZ9 · heavy · O1 #3 +3 RC por daño a PS (7/12)
   AZ9 · heavy · O1 #3 recupera 19 AG
   AZ9 · heavy · O1 #3 +4 RC (11/12)
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 0/9 RC)
   AZ9 · heavy · O1 #3 ataca a Tejedor (AP, cortante): 2 éxitos [dados(7): [3,3,2,4,4,2,2] · desv -1 (targetting)]
   [Defensa Tejedor] esquivar (pool 5 · prof +1 · penal -2): [4,5,1,6,5] → 5 éxitos
   Defensa esquivar de Tejedor (5 vs 2): ataque anulado
   Esquive táctico: Tejedor toma la retaguardia de AZ9 · heavy · O1 #3 (60%, +3 dif.)
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #3 ataca a Tejedor (AS, contundente): 3 éxitos [dados(5): [4,5,4,1,2] · desv -1 (targetting) · penal -2]
   [Defensa Tejedor] esquivar (pool 2 · penal -2): [6,1] → 1 éxito
   Tejedor esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   → Impacto sobre Tejedor: 51 neto (51 AG, 0 PS) [PS 380/380 · AG 36/170] | desglose: agravado bruto 81 [contundente] − RS(contundente) 30
   [Fin turno AZ9 · heavy · O1 #3] PS 427/572 · AG 38/192 · RC 11/12 · Cargas: Parálisis 3, Fractura 4

── Turno — AZ9 · controlador · O1 #1 [AZ] · PS 361/396 · AG 119/240 · RC 8/12
   AZ9 · controlador · O1 #1 se levanta
   AZ9 · controlador · O1 #1 recupera 24 AG
   AZ9 · controlador · O1 #1 +4 RC (8/12)
   AZ9 · controlador · O1 #1 ataca a Velocista (AP, psiquico): 3 éxitos [dados(7): [2,2,4,2,5,4,1]]
   [Defensa Velocista] esquivar (pool 5 · prof +1 · penal -2): [1,1,4,4,6] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 3): ataque anulado
   Vibración: Velocista recupera 20 AG al esquivar
   Esquive táctico: Velocista toma la retaguardia de AZ9 · controlador · O1 #1 (40%, +1 dif.)
   → Acción Secundaria (AS):
   AZ9 · controlador · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O1 #1 ataca a Velocista (AS, perforante): 2 éxitos [dados(5): [1,4,5,3,3] · penal -2]
   [Defensa Velocista] esquivar (pool 5 · prof +1 · penal -2): [5,2,6,2,5] → 4 éxitos
   Defensa esquivar de Velocista (4 vs 2): ataque anulado
   Vibración: Velocista recupera 20 AG al esquivar
   AZ9 · controlador · O1 #1 se recupera de Parálisis
   [Fin turno AZ9 · controlador · O1 #1] PS 361/396 · AG 119/240 · RC 8/12 · Cargas: Fractura 4

── Turno — AZ9 · light · O1 #4 [AZ] · PS 352/352 · AG 210/264 · RC 10/12
   AZ9 · light · O1 #4 +2 RC por daño a PS (6/12)
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 +4 RC (10/12)
   AZ9 · light · O1 #4 ataca a Tejedor (AP, perforante): 3 éxitos [dados(7): [2,5,4,4,3,3,1] · desv -1 (targetting)]
   [Defensa Tejedor] bloquear (pool 5 · prof +1 · penal -2): [6,3,6,1,6] → 4 éxitos
   Defensa bloquear de Tejedor (4 vs 3): ataque anulado
   → Acción Secundaria (AS):
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Tejedor (AS, perforante): 3 éxitos [dados(5): [6,4,6,1,1] · desv -1 (targetting) · penal -2]
   → Impacto sobre Tejedor: 105 neto (0 AG, 105 PS) [PS 275/380 · AG 16/170] | desglose: agravado bruto 135 [perforante] − RS(perforante) 30
   [Fin turno AZ9 · light · O1 #4] PS 352/352 · AG 210/264 · RC 10/12 · Cargas: Parálisis 3

── Turno — Velocista [PJ] · PS 357/440 · AG 210/210 · RC 2/7
   Velocista +2 RC por ataques recibidos (Vanguardia) (2/7)
   Velocista recupera 21 AG
   Velocista intenta flanquear a AZ9 · area · O1 #2 (AP 42%): falla
   Velocista ataca con AS: −2 dados (7→5)
   Velocista ataca a AZ9 · area · O1 #2 (AS, cortante): 2 éxitos [dados(5): [5,3,2,3,4] · penal -2]
   [Defensa AZ9 · area · O1 #2] contraataque (pool 5 · penal -2): [4,6,5,4,5] → 5 éxitos
   Defensa contraataque de AZ9 · area · O1 #2 (5 vs 2): ataque anulado
   Contraataque exitoso de AZ9 · area · O1 #2 (5 vs 2): impacta a Velocista sin reacción
   AZ9 · area · O1 #2 ataca a Velocista (contraataque, quimico): 3 éxitos [dados(5): [4,6,5,4,5]]
   → Impacto sobre Velocista: 71 neto (0 AG, 71 PS) [PS 357/440 · AG 210/210] | desglose: agravado bruto 81 [quimico] − RS(quimico) 10
   [Fin turno Velocista] PS 357/440 · AG 210/210 · RC 2/7 · Flanqueando: AZ9 · controlador · O1 #1 · TerrenoDif

── Turno — Tejedor [PJ] · PS 253/380 · AG 33/170 · RC 4/9
   Tejedor +3 RC por ataques recibidos (Vanguardia) (3/9)
   Tejedor recupera 17 AG
   Tejedor +1 RC (4/9)
   Tejedor intenta flanquear a AZ9 · area · O1 #2 (AP 42%): falla
   Tejedor ataca con AS: −2 dados (7→5)
   Tejedor ataca a AZ9 · area · O1 #2 (AS, contundente): 2 éxitos [dados(5): [4,2,6,3,1] · penal -2]
   [Defensa AZ9 · area · O1 #2] contraataque (pool 5 · penal -2): [4,3,4,1,5] → 3 éxitos
   Defensa contraataque de AZ9 · area · O1 #2 (3 vs 2): ataque anulado
   Contraataque exitoso de AZ9 · area · O1 #2 (3 vs 2): impacta a Tejedor sin reacción
   AZ9 · area · O1 #2 ataca a Tejedor (contraataque, arcano): 1 éxito [dados(5): [4,3,4,1,5]]
   → Impacto sobre Tejedor: 22 neto (0 AG, 22 PS) [PS 253/380 · AG 33/170] | desglose: basico bruto 32 [arcano] − RS(arcano) 10
   [Fin turno Tejedor] PS 253/380 · AG 33/170 · RC 4/9 · Flanqueando: AZ9 · heavy · O1 #3 · TerrenoDif

── Turno — Chamán [PJ] · PS 169/350 · AG 132/160 · RC 0/13
   Chamán +3 RC por daño infligido (Duelista) (6/13)
   Chamán recupera 16 AG
   Chamán +2 RC (8/13)
   Chamán gasta 3 RC en Caverna (queda 5/13 RC)
   Caverna: el Familiar cubre como cúpula protectora (6 inm.)
   Chamán gasta 3 RC en Aullido Profano (queda 2/13 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca con AS: −2 dados (7→5)
   Chamán ataca a AZ9 · area · O1 #2 (AS, arcano, habilidad): 4 éxitos [dados(5): [6,5,6,6,2] · penal -2]
   [Defensa AZ9 · area · O1 #2] esquivar (pool 3 · penal -2): [2,5,5] → 2 éxitos
   AZ9 · area · O1 #2 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre AZ9 · area · O1 #2: 35 neto (0 AG, 35 PS) [PS 405/440 · AG 54/240] | desglose: agravado bruto 65 [arcano] − RS(arcano) 30
   [EE] AZ9 · area · O1 #2: +4 carga(s) de Fractura (4/6)
   Chamán gasta 2 RC en Tándem familiar (queda 0/13 RC)
   Tándem: el familiar golpea a AZ9 · heavy · O1 #3 (0 arcano)
   [Fin turno Chamán] PS 169/350 · AG 132/160 · RC 0/13 · TerrenoDif

── Turno — AZ9 · area · O1 #2 [AZ] · PS 405/440 · AG 78/240 · RC 11/12
   AZ9 · area · O1 #2 +3 RC por daño a PS (7/12)
   AZ9 · area · O1 #2 recupera 24 AG
   AZ9 · area · O1 #2 +4 RC (11/12)
   AZ9 · area · O1 #2 ataca a Futurista (AP, perforante): 3 éxitos [dados(7): [4,1,1,3,5,2,6]]
   [Defensa Futurista] esquivar (pool 1 · penal -2): [3] → 0 éxitos
   Caverna de Chamán: el Familiar absorbe el golpe (5 inm. restantes)
   → Acción Secundaria (AS):
   AZ9 · area · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · area · O1 #2 ataca a Futurista (AS, electrico): 2 éxitos [dados(5): [3,4,2,6,2] · penal -2]
   Caverna de Chamán: el Familiar absorbe el golpe (4 inm. restantes)
   [Fin turno AZ9 · area · O1 #2] PS 405/440 · AG 78/240 · RC 11/12 · Cargas: Parálisis 3, Fractura 4

── Turno — Futurista [PJ] · PS 243/320 · AG 60/150 · RC 4/10
   Futurista +3 RC por ataques recibidos (Vanguardia) (7/10)
   Futurista ataca a AZ9 · controlador · O1 #1 (AP, electrico, habilidad): 4 éxitos [dados(7): [4,1,3,6,2,6,6]]
   [Defensa AZ9 · controlador · O1 #1] esquivar (pool 2 · penal -2): [4,1] → 1 éxito
   AZ9 · controlador · O1 #1 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   AZ9 · controlador · O1 #1 queda Expuesto
   → Impacto sobre AZ9 · controlador · O1 #1: 120 neto (99 AG, 21 PS) [PS 340/396 · AG 0/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   AZ9 · controlador · O1 #1 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · controlador · O1 #1: +7 carga(s) de Fractura (11/6)
   AZ9 · controlador · O1 #1 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · area · O1 #2 (AP, electrico, habilidad): 4 éxitos [dados(7): [4,1,3,6,2,6,6]]
   [Defensa AZ9 · area · O1 #2] esquivar (pool 3 · penal -2): [2,3,4] → 1 éxito
   AZ9 · area · O1 #2 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   AZ9 · area · O1 #2 queda Expuesto
   → Impacto sobre AZ9 · area · O1 #2: 120 neto (58 AG, 62 PS) [PS 343/440 · AG 0/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   AZ9 · area · O1 #2 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · area · O1 #2: +7 carga(s) de Fractura (11/6)
   AZ9 · area · O1 #2 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   AZ9 · heavy · O1 #3 reacciona con AG insuficiente (18/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca a AZ9 · heavy · O1 #3 (AP, electrico, habilidad): 4 éxitos [dados(7): [4,1,3,6,2,6,6]]
   AZ9 · heavy · O1 #3 reacción con AG insuficiente: 3 → 2 éxitos (−1)
   [Defensa AZ9 · heavy · O1 #3] rebatir (pool 5 · penal -2 · penal -1 éxito): [4,2,4,3,5] → 2 éxitos
   → Impacto sobre AZ9 · heavy · O1 #3: 140 neto (0 AG, 140 PS) [PS 287/572 · AG 0/192] | desglose: critico bruto 170 [electrico] − RS(electrico) 30
   AZ9 · heavy · O1 #3 recibe daño a PS estando expuesto: +19 AG
   [EE] AZ9 · heavy · O1 #3: +7 carga(s) de Fractura (11/6)
   AZ9 · heavy · O1 #3 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · light · O1 #4 (AP, electrico, habilidad): 4 éxitos [dados(7): [4,1,3,6,2,6,6]]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [5,2,1,1,6] → 2 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre AZ9 · light · O1 #4: 120 neto (120 AG, 0 PS) [PS 352/352 · AG 70/264] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   [EE] AZ9 · light · O1 #4: +7 carga(s) de Fractura (7/6)
   AZ9 · light · O1 #4 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · controlador · O1 #1, AZ9 · area · O1 #2, AZ9 · heavy · O1 #3, AZ9 · light · O1 #4
   Futurista recupera 15 AG
   Futurista +1 RC (8/10)
   Torreta de Hombro dispara a AZ9 · light · O1 #4: 20 eléctrico
   Futurista gasta 3 RC en Infraestructura de Red (queda 5/10 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Futurista: cambio de pieza gratuito (Adaptación Refinada → Infraestructura de Red)
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · area · O1 #2; detonará al inicio del siguiente turno
   Futurista ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · area · O1 #2: 140 daño (esquivar, restan 3)
     · Zonal → AZ9 · light · O1 #4: 60 daño (esquivar, restan 3)
     · Zonal → AZ9 · controlador · O1 #1: 0 daño (bloquear, restan 0)
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 4/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   [Fin turno Futurista] PS 243/320 · AG 60/150 · RC 4/10 · TerrenoDif

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: AZ9 · heavy · O1 #3 (PS 257/572) → AZ9 · controlador · O1 #1 (PS 310/396) → AZ9 · light · O1 #4 (PS 242/352) → Velocista (PS 357/440) → Tejedor (PS 253/380) → Chamán (PS 169/350) → AZ9 · area · O1 #2 (PS 173/440) → Futurista (PS 243/320)

── Turno — AZ9 · heavy · O1 #3 [AZ] · PS 257/572 · AG 38/192 · RC 12/12
   AZ9 · heavy · O1 #3 recupera 19 AG
   AZ9 · heavy · O1 #3 +1 RC (12/12)
   AZ9 · heavy · O1 #3 desata habilidad de daño máximo (turno 3, perfil 110/165/220)
   AZ9 · heavy · O1 #3 ataca a Futurista (AP, fuego, habilidad): 1 éxito [dados(7): [2,2,1,4,3,1,3]]
   Caverna de Chamán: el Familiar absorbe el golpe (3 inm. restantes)
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #3 ataca a Futurista (AS, contundente): 4 éxitos [dados(5): [4,6,6,6,2] · penal -2]
   Caverna de Chamán: el Familiar absorbe el golpe (2 inm. restantes)
   AZ9 · heavy · O1 #3 se recupera de Fractura
   [Fin turno AZ9 · heavy · O1 #3] PS 257/572 · AG 38/192 · RC 12/12 · Cargas: Parálisis 3

── Turno — AZ9 · controlador · O1 #1 [AZ] · PS 310/396 · AG 28/240 · RC 12/12
   AZ9 · controlador · O1 #1 recupera 24 AG
   AZ9 · controlador · O1 #1 +4 RC (12/12)
   AZ9 · controlador · O1 #1 ataca a Futurista (AP, psiquico): 4 éxitos [dados(7): [5,6,5,4,3,1,1]]
   Caverna de Chamán: el Familiar absorbe el golpe (1 inm. restantes)
   → Acción Secundaria (AS):
   AZ9 · controlador · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O1 #1 ataca a Futurista (AS, cortante): 1 éxito [dados(5): [2,1,1,3,6] · penal -2]
   Caverna de Chamán: el Familiar absorbe el golpe (0 inm. restantes)
   AZ9 · controlador · O1 #1 se recupera de Fractura
   [Fin turno AZ9 · controlador · O1 #1] PS 310/396 · AG 28/240 · RC 12/12

── Turno — AZ9 · light · O1 #4 [AZ] · PS 242/352 · AG 36/264 · RC 12/12
   AZ9 · light · O1 #4 +1 RC por daño a PS (11/12)
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 +1 RC (12/12)
   AZ9 · light · O1 #4 ataca a Futurista (AP, psiquico): 2 éxitos [dados(7): [2,1,1,3,6,4,2]]
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Futurista (AS, contundente): 1 éxito [dados(5): [1,2,5,2,1] · penal -2]
   → Impacto absorbido sobre Futurista (0 daño) | bruto 54 [contundente] − RS(contundente) 60
   AZ9 · light · O1 #4 se recupera de Fractura
   [Fin turno AZ9 · light · O1 #4] PS 242/352 · AG 36/264 · RC 12/12 · Cargas: Parálisis 3

── Turno — Velocista [PJ] · PS 357/440 · AG 210/210 · RC 0/7
   Velocista +1 RC por ataques recibidos (Vanguardia) (3/7)
   Velocista recupera 21 AG
   Velocista gasta 3 RC en Tag (queda 0/7 RC)
   Tag de Velocista: perfil 30/45/60
   Velocista ataca a AZ9 · controlador · O1 #1 (AP, cortante, habilidad): 4 éxitos [dados(7): [1,5,2,1,5,6,5]]
   [Defensa AZ9 · controlador · O1 #1] desviar (pool 5 · penal -2): [6,2,1,6,1] → 2 éxitos
   Propagación de Arma libre curva (peso 3): AZ9 · area · O1 #2 recibe 85 de daño
   → Impacto sobre AZ9 · controlador · O1 #1: 85 neto (0 AG, 85 PS) [PS 225/396 · AG 8/240] | desglose: critico bruto 135 [cortante] − RS(cortante) 50
   Tag: aliado Chamán ataca gratis (40 daño)
   [Fin turno Velocista] PS 357/440 · AG 210/210 · RC 0/7 · TerrenoDif

── Turno — Tejedor [PJ] · PS 253/380 · AG 50/170 · RC 0/9
   Tejedor +1 RC por ataques recibidos (Vanguardia) (5/9)
   Tejedor recupera 17 AG
   Tejedor +1 RC (6/9)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 0/9 RC)
   AZ9 · light · O1 #4 queda Expuesto
   [EE] AZ9 · light · O1 #4: +3 carga(s) de Parálisis (6/6)
   AZ9 · light · O1 #4 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · controlador · O1 #1 queda Expuesto
   [EE] AZ9 · controlador · O1 #1: +3 carga(s) de Parálisis (3/6)
   AZ9 · area · O1 #2 queda Moribundo
   [EE] AZ9 · area · O1 #2: +3 carga(s) de Parálisis (6/6)
   AZ9 · area · O1 #2 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   AZ9 · heavy · O1 #3 queda Expuesto
   [EE] AZ9 · heavy · O1 #3: +3 carga(s) de Parálisis (6/6)
   AZ9 · heavy · O1 #3 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Trampa de Tarántula: 4 afectado(s), 120 contundente y Parálisis 3 a cada uno
   [Fin turno Tejedor] PS 253/380 · AG 50/170 · RC 0/9 · TerrenoDif

── Turno — Chamán [PJ] · PS 169/350 · AG 148/160 · RC 1/13
   Chamán +2 RC por daño infligido (Duelista) (2/13)
   Chamán recupera 16 AG
   Chamán +2 RC (4/13)
   Chamán gasta 3 RC en Aullido Profano (queda 1/13 RC)
   Aullido Profano de Chamán: perfil 50/15/20, fractura 3
   Chamán ataca a AZ9 · heavy · O1 #3 (AP, arcano, habilidad): 3 éxitos [dados(7): [2,6,2,3,6,3,6]]
   → Impacto sobre AZ9 · heavy · O1 #3: 55 neto (0 AG, 55 PS) [PS 150/572 · AG 0/192] | desglose: critico bruto 85 [arcano] − RS(arcano) 30
   AZ9 · heavy · O1 #3 recibe daño a PS estando expuesto: +19 AG
   [EE] AZ9 · heavy · O1 #3: +3 carga(s) de Fractura (3/6)
   [Fin turno Chamán] PS 169/350 · AG 148/160 · RC 1/13 · TerrenoDif

── Turno — Futurista [PJ] · PS 243/320 · AG 55/150 · RC 4/10
   Futurista +3 RC por ataques recibidos (Vanguardia) (7/10)
   Futurista ataca a AZ9 · controlador · O1 #1 (AP, electrico, habilidad): 6 éxitos [dados(7): [6,1,4,6,4,5,6]]
   AZ9 · controlador · O1 #1 queda Moribundo
   → Impacto sobre AZ9 · controlador · O1 #1: 140 neto (0 AG, 140 PS) [PS -11/396 · AG 0/240] | desglose: critico bruto 170 [electrico] − RS(electrico) 30
   [EE] AZ9 · controlador · O1 #1: +6 carga(s) de Fractura (6/6)
   AZ9 · controlador · O1 #1 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · controlador · O1 #1, AZ9 · heavy · O1 #3, AZ9 · light · O1 #4
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 3/3)
   Futurista recupera 15 AG
   Futurista +1 RC (8/10)
   Torreta de Hombro dispara a AZ9 · light · O1 #4: 55 eléctrico
   Futurista gasta 3 RC en Infraestructura de Red (queda 5/10 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Futurista: cambio de pieza gratuito (Adaptación Refinada → Infraestructura de Red)
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · heavy · O1 #3; detonará al inicio del siguiente turno
   Futurista ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · heavy · O1 #3: 130 daño (bloquear, restan 5)
     · Zonal → AZ9 · light · O1 #4: 70 daño (bloquear, restan 4)
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 4/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   [Fin turno Futurista] PS 243/320 · AG 55/150 · RC 4/10 · TerrenoDif

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: AZ9 · heavy · O1 #3 (PS 20/572) → AZ9 · light · O1 #4 (PS 79/352) → Velocista (PS 357/440) → Tejedor (PS 253/380) → Chamán (PS 169/350) → Futurista (PS 243/320)

── Turno — AZ9 · heavy · O1 #3 [AZ] · PS 20/572 · AG 38/192 · RC 12/12
   AZ9 · heavy · O1 #3 se levanta
   AZ9 · heavy · O1 #3 recupera 19 AG
   AZ9 · heavy · O1 #3 desata habilidad de daño máximo (al borde de caer, perfil 110/165/220)
   AZ9 · heavy · O1 #3 ataca a Tejedor (AP, cortante, habilidad): 6 éxitos [dados(7): [5,6,6,4,2,4,4] · desv -2 (targetting)]
   [Defensa Tejedor] contraataque (pool 5 · penal -2): [3,4,5,3,6] → 3 éxitos
   Tejedor contraataca parcialmente (3 vs 6 → resta 3, entran 3)
   → Impacto sobre Tejedor: 245 neto (0 AG, 245 PS) [PS 8/380 · AG 10/170] | desglose: agravado bruto 275 [cortante] − RS(cortante) 30
   → Acción Secundaria (AS):
   Tejedor reacciona con AG insuficiente (10/20 AG → −1 éxito, queda Expuesto)
   AZ9 · heavy · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #3 ataca a Tejedor (AS, cortante): 2 éxitos [dados(5): [1,1,5,5,1] · desv -3 (targetting) · penal -2]
   Tejedor reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Tejedor] esquivar (pool 2 · penal -2 · penal -1 éxito): [4,1] → 0 éxitos
   Tejedor queda Moribundo
   → Impacto sobre Tejedor: 116 neto (0 AG, 116 PS) [PS -108/380 · AG 0/170] | desglose: critico bruto 146 [cortante] − RS(cortante) 30
   AZ9 · heavy · O1 #3 se recupera de Parálisis
   [Fin turno AZ9 · heavy · O1 #3] PS 20/572 · AG 38/192 · RC 12/12 · Cargas: Fractura 3

── Turno — AZ9 · light · O1 #4 [AZ] · PS 79/352 · AG 12/264 · RC 12/12
   AZ9 · light · O1 #4 se levanta
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 ataca a Futurista (AP, perforante): 3 éxitos [dados(7): [5,1,1,6,3,4,3]]
   [Defensa Futurista] contraataque (pool 5 · penal -2): [6,3,5,1,6] → 3 éxitos
   Defensa contraataque de Futurista (3 vs 3): ataque anulado
   Contraataque exitoso de Futurista (3 vs 3): impacta a AZ9 · light · O1 #4 sin reacción
   Futurista ataca a AZ9 · light · O1 #4 (contraataque, contundente): 1 éxito [dados(5): [6,3,5,1,6]]
   → Impacto sobre AZ9 · light · O1 #4: 40 neto (40 AG, 0 PS) [PS 79/352 · AG 12/264] | desglose: basico bruto 80 [contundente] − RS(contundente) 40
   [EE] AZ9 · light · O1 #4: +1 carga(s) de Fractura (1/6)
   → Acción Secundaria (AS):
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Futurista (AS, perforante): 1 éxito [dados(5): [3,1,3,1,4] · penal -2]
   → Impacto absorbido sobre Futurista (0 daño) | bruto 54 [perforante] − RS(perforante) 70
   AZ9 · light · O1 #4 se recupera de Parálisis
   [Fin turno AZ9 · light · O1 #4] PS 79/352 · AG 12/264 · RC 12/12 · Cargas: Fractura 1

── Turno — Velocista [PJ] · PS 357/440 · AG 210/210 · RC 0/7
   Velocista recupera 21 AG
   Velocista ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · heavy · O1 #3: 0 daño (bloquear, restan 1)
     · Zonal → AZ9 · light · O1 #4: 0 daño (esquivar, restan 1)
   [Fin turno Velocista] PS 357/440 · AG 210/210 · RC 0/7 · TerrenoDif

── Turno — Chamán [PJ] · PS 169/350 · AG 140/160 · RC 1/13
   Chamán +1 RC por daño infligido (Duelista) (2/13)
   Chamán recupera 16 AG
   Chamán +2 RC (4/13)
   Chamán gasta 1 RC en Familiar Espiritual (queda 3/13 RC)
   Familiar Espiritual: Chamán invoca su familiar (7 inmunidades, 350 PS)
   Chamán gasta 2 RC en Tándem familiar (queda 1/13 RC)
   Tándem: el familiar golpea a AZ9 · heavy · O1 #3 (0 arcano)
   Chamán ejecuta Ataque Zonal (AS + 20 AG: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · heavy · O1 #3: 50 daño (sin, restan 4)
     · Zonal → AZ9 · light · O1 #4: 40 daño (sin, restan 4)
   [Fin turno Chamán] PS 169/350 · AG 140/160 · RC 1/13 · TerrenoDif

── Turno — Futurista [PJ] · PS 243/320 · AG 30/150 · RC 3/10
   Futurista +2 RC por ataques recibidos (Vanguardia) (6/10)
   Futurista ataca a AZ9 · light · O1 #4 (AP, electrico, habilidad): 2 éxitos [dados(7): [2,5,1,5,3,3,1]]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [1,6,1,5,4] → 3 éxitos
   Defensa esquivar de AZ9 · light · O1 #4 (3 vs 2): ataque anulado
   Futurista: Marca Orbital detona sobre AZ9 · light · O1 #4
   Futurista recupera 15 AG
   Futurista +1 RC (7/10)
   Torreta de Hombro dispara a AZ9 · light · O1 #4: 10 eléctrico
   Futurista gasta 3 RC en Infraestructura de Red (queda 4/10 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Futurista: cambio de pieza gratuito (Adaptación Refinada → Infraestructura de Red)
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · light · O1 #4; detonará al inicio del siguiente turno
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 3/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · light · O1 #4 (AS, contundente): 3 éxitos [dados(5): [1,5,2,4,4] · penal -2]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [5,4,5,5,5] → 5 éxitos
   Defensa esquivar de AZ9 · light · O1 #4 (5 vs 3): ataque anulado
   [Fin turno Futurista] PS 243/320 · AG 30/150 · RC 3/10 · TerrenoDif

FIN CICLO 4
```

##### Ciclo 5

```text
Orden: AZ9 · light · O1 #4 (PS 29/352) → Velocista (PS 357/440) → Chamán (PS 169/350) → Futurista (PS 243/320)

── Turno — AZ9 · light · O1 #4 [AZ] · PS 29/352 · AG 32/264 · RC 12/12
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 ataca a Futurista (AP, perforante): 5 éxitos [dados(7): [4,4,2,6,6,4,3]]
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Futurista (AS, cortante): 3 éxitos [dados(5): [5,5,1,1,6] · penal -2]
   → Impacto sobre Futurista: 55 neto (0 AG, 55 PS) [PS 188/320 · AG 30/150] | desglose: agravado bruto 135 [cortante] − RS(cortante) 80
   [Fin turno AZ9 · light · O1 #4] PS 29/352 · AG 32/264 · RC 12/12 · Cargas: Fractura 1

── Turno — Velocista [PJ] · PS 357/440 · AG 210/210 · RC 0/7
   Velocista recupera 21 AG
   Velocista intenta flanquear a AZ9 · light · O1 #4 (AP 42%): falla
   Velocista ataca con AS: −2 dados (7→5)
   Velocista ataca a AZ9 · light · O1 #4 (AS, cortante): 2 éxitos [dados(5): [6,4,3,2,1] · penal -2]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [2,5,6,1,6] → 3 éxitos
   Defensa esquivar de AZ9 · light · O1 #4 (3 vs 2): ataque anulado
   [Fin turno Velocista] PS 357/440 · AG 210/210 · RC 0/7 · TerrenoDif

── Turno — Chamán [PJ] · PS 169/350 · AG 156/160 · RC 2/13
   Chamán +2 RC por daño infligido (Duelista) (3/13)
   Chamán se levanta
   Chamán recupera 16 AG
   Chamán +2 RC (5/13)
   Chamán gasta 3 RC en Caverna (queda 2/13 RC)
   Caverna: el Familiar cubre como cúpula protectora (7 inm.)
   [Fin turno Chamán] PS 169/350 · AG 156/160 · RC 2/13 · TerrenoDif

── Turno — Futurista [PJ] · PS 188/320 · AG 45/150 · RC 0/10
   Futurista +2 RC por ataques recibidos (Vanguardia) (5/10)
   AZ9 · light · O1 #4 reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   Futurista ataca a AZ9 · light · O1 #4 (AP, electrico, habilidad): 4 éxitos [dados(7): [5,1,6,6,3,4,1]]
   AZ9 · light · O1 #4 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2 · penal -1 éxito): [2,2,1,2,6] → 0 éxitos
   AZ9 · light · O1 #4 queda Moribundo
   AZ9 · light · O1 #4 cae (KO)
   → Impacto sobre AZ9 · light · O1 #4: 140 neto (0 AG, 140 PS) [PS -111/352 · AG 0/264] | desglose: critico bruto 170 [electrico] − RS(electrico) 30
   [EE] AZ9 · light · O1 #4: +7 carga(s) de Fractura (8/6)
   AZ9 · light · O1 #4 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · light · O1 #4
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 3/3)
   Futurista recupera 15 AG
   Futurista +1 RC (6/10)
   Futurista gasta 6 RC en Deus Ex Machina (queda 0/10 RC)
   Deus Ex Machina: +3 ranuras de pieza pero 2× daño recibido
   Futurista ataca a AZ9 · controlador · O1 #1 (AP, contundente): 3 éxitos [dados(7): [5,4,4,2,1,1,3]]
   AZ9 · controlador · O1 #1 muere
   → Impacto sobre AZ9 · controlador · O1 #1: 160 neto (0 AG, 160 PS) [PS -201/396 · AG 0/240] | desglose: critico bruto 160 [contundente] − RS(contundente) 0
   [EE] AZ9 · controlador · O1 #1: +4 carga(s) de Fractura (4/6)
   [Fin turno Futurista] PS 188/320 · AG 45/150 · RC 0/10 · TerrenoDif

FIN CICLO 5
```

**Fin de la oleada 1:** ganador PJ · 5 ciclos · PJ vivos 3/4 · Enemigos vivos 0/4.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chamán | En pie | 169 / 350 | 156 / 160 | 2 / 13 | 345 | 221 | Familiar Espiritual<br>Aullido Profano<br>Caverna <br>(7 activaciones) | 2 |
| Futurista | En pie | 188 / 320 | 45 / 150 | 0 / 10 | 1820 | 132 | Prototipos de Robótica<br>Termodinámica Aplicada<br>Infraestructura de Red<br>Defensas Adaptativas<br>Deus Ex Machina <br>(10 activaciones) | 4 |
| Tejedor | Caído | -108 / 380 | 0 / 170 | 0 / 9 | 710 | 539 | Trampa de Tarántula<br>Rechazo Enredado <br>(2 activaciones) | 7 |
| Velocista | En pie | 357 / 440 | 210 / 210 | 0 / 7 | 85 | 83 | Esquive Perfecto<br>Tag <br>(3 activaciones) | 5 |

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
- **Ciclos:** 6 (O1 4 + O2 2)
- **Variantes enemigas:** elemental, controlador, area, light, heavy, basico, rango

### Ficha del Equipo PJ

| Clase | Arquetipo RC | Atributos FUE/TEC/AGI/CON/VOL/MEN/CAR | PS / AG / RS / RC / Carga | Equipo Libre (Arm / Esc / Arma + Tipo + Grados) | Habilidades activas desbloqueadas al Ánima |
| --- | --- | --- | --- | --- | --- |
| Tejedor | Vanguardia | FUE 7 / TEC 7 / AGI 4 / CON 4 / VOL 4 / MEN 3 / CAR 7 | PS 380 / AG 170 / RS 190 / RC 9 / Carga 17 | A0 · E3 · guardia W9 [6/1/5] (contundente) | Hilos<br>Proyectil Bramante<br>Arma Viscosa<br>Retroceso de Seda<br>Jardín de Seda<br>Trampa de Tarántula |
| Múltiple | Duelista | FUE 5 / TEC 7 / AGI 7 / CON 4 / VOL 7 / MEN 3 / CAR 3 | PS 350 / AG 190 / RS 190 / RC 8 / Carga 8 | A0 · E1 · asta W6 [2/6/1] (cortante) | Multiplicación |
| Cronomante | Estratega | FUE 4 / TEC 7 / AGI 4 / CON 4 / VOL 7 / MEN 7 / CAR 3 | PS 320 / AG 170 / RS 110 / RC 14 / Carga 7 | A0 · E0 · guardia W6 [3/4/2] (contundente) | Bucle de Época<br>Oxidación<br>Aceleración<br>En Punto<br>Crescendo<br>Ajuste de Agujas<br>Reloj de Bolsillo |
| Futurista | Vanguardia | FUE 5 / TEC 7 / AGI 3 / CON 7 / VOL 4 / MEN 7 / CAR 3 | PS 320 / AG 150 / RS 490 / RC 10 / Carga 8 | A1 · E1 · curva W6 [6/2/1] (contundente) | Piezas de Armadura<br>Prototipos de Robótica<br>Termodinámica Aplicada<br>Infraestructura de Red<br>Defensas Adaptativas<br>Deus Ex Machina |

### Oleada 1 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ9 · elemental · O1 #1 | 9 | elemental | 440 | 240 | 310 | 120 | 190 | 7 | 195 | 395 | 12 |
| AZ9 · controlador · O1 #2 | 9 | controlador | 396 | 240 | 310 | 120 | 190 | 7 | 146 | 494 | 12 |
| AZ9 · area · O1 #3 | 9 | area | 440 | 240 | 310 | 120 | 190 | 7 | 146 | 494 | 12 |
| AZ9 · light · O1 #4 | 9 | light | 352 | 264 | 310 | 120 | 190 | 7 | 244 | 244 | 12 |
| AZ9 · heavy · O1 #5 | 9 | heavy | 572 | 192 | 310 | 120 | 190 | 7 | 244 | 244 | 12 |
| AZ9 · basico · O1 #6 | 9 | basico | 440 | 240 | 310 | 120 | 190 | 7 | 195 | 395 | 12 |

### Oleada 1 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Múltiple (PS 350/350) → Cronomante (PS 320/320) → AZ9 · elemental · O1 #1 (PS 440/440) → AZ9 · controlador · O1 #2 (PS 396/396) → AZ9 · area · O1 #3 (PS 440/440) → AZ9 · basico · O1 #6 (PS 440/440) → Futurista (PS 320/320) → Tejedor (PS 380/380) → AZ9 · light · O1 #4 (PS 352/352) → AZ9 · heavy · O1 #5 (PS 572/572)

── Turno — Múltiple [PJ] · PS 350/350 · AG 130/190 · RC 3/8
   Múltiple recupera 19 AG
   Múltiple gasta 1 RC en Multiplicación (queda 3/8 RC)
   Multiplicación: Múltiple pasa a 2/9 presencias
   Múltiple ataca a AZ9 · heavy · O1 #5 (AP, cortante): 4 éxitos [dados(7): [4,4,4,6,3,2,2] · vent +1]
   [Defensa AZ9 · heavy · O1 #5] contraataque (pool 5 · penal -2): [5,1,3,4,4] → 3 éxitos
   AZ9 · heavy · O1 #5 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre AZ9 · heavy · O1 #5 (0 daño) | bruto 20 [cortante] − RS(cortante) 50
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 6/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Múltiple conservando 4 éxitos
   Múltiple ataca a AZ9 · heavy · O1 #5 (AP, cortante): 4 éxitos [dados(7): [4,4,4,6,3,2,2] · vent +1]
   [Defensa AZ9 · heavy · O1 #5] contraataque (pool 5 · penal -2): [1,3,6,6,3] → 2 éxitos
   AZ9 · heavy · O1 #5 contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre AZ9 · heavy · O1 #5: 60 neto (0 AG, 60 PS) [PS 512/572 · AG 112/192] | desglose: agravado bruto 110 [cortante] − RS(cortante) 50
   Múltiple compra AA AP (−60 AG, 130 AG)
   Múltiple ataca a AZ9 · heavy · O1 #5 (AP, cortante): 3 éxitos [dados(7): [2,3,6,2,6,2,6] · vent +1]
   [Defensa AZ9 · heavy · O1 #5] contraataque (pool 5 · penal -2): [3,1,4,4,1] → 2 éxitos
   AZ9 · heavy · O1 #5 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre AZ9 · heavy · O1 #5 (0 daño) | bruto 20 [cortante] − RS(cortante) 50
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · heavy · O1 #5 (AS, cortante): 5 éxitos [dados(5): [4,5,6,5,5] · vent +1 · penal -2]
   [Defensa AZ9 · heavy · O1 #5] contraataque (pool 5 · penal -2): [3,1,6,1,1] → 1 éxito
   AZ9 · heavy · O1 #5 contraataca parcialmente (1 vs 5 → resta 1, entran 4)
   → Impacto sobre AZ9 · heavy · O1 #5: 80 neto (0 AG, 80 PS) [PS 432/572 · AG 32/192] | desglose: critico bruto 130 [cortante] − RS(cortante) 50
   Movimiento de Colmena: presencia 2/2 de Múltiple ataca a AZ9 · heavy · O1 #5 (AS)
   [Fin turno Múltiple] PS 350/350 · AG 130/190 · RC 3/8 · Presencias 2/Retratos 0

── Turno — Cronomante [PJ] · PS 320/320 · AG 137/170 · RC 8/14
   Cronomante recupera 17 AG
   Cronomante +2 RC (8/14)
   Cronomante ataca a AZ9 · elemental · O1 #1 (AP, contundente): 2 éxitos [dados(7): [1,1,4,3,1,1,6]]
   [Defensa AZ9 · elemental · O1 #1] contraataque (pool 5 · penal -2): [1,3,6,2,1] → 1 éxito
   AZ9 · elemental · O1 #1 contraataca parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto absorbido sobre AZ9 · elemental · O1 #1 (0 daño) | bruto 30 [contundente] − RS(contundente) 30
   [EE] AZ9 · elemental · O1 #1: +1 carga(s) de Parálisis (1/6)
   Cronomante ataca con AS: −2 dados (7→5)
   Cronomante ataca a AZ9 · elemental · O1 #1 (AS, contundente): 2 éxitos [dados(5): [1,2,5,1,5] · penal -2]
   [Defensa AZ9 · elemental · O1 #1] contraataque (pool 5 · penal -2): [2,5,1,6,2] → 2 éxitos
   Defensa contraataque de AZ9 · elemental · O1 #1 (2 vs 2): ataque anulado
   Contraataque exitoso de AZ9 · elemental · O1 #1 (2 vs 2): impacta a Cronomante sin reacción
   AZ9 · elemental · O1 #1 ataca a Cronomante (contraataque, contundente): 1 éxito [dados(5): [2,5,1,6,2]]
   → Impacto sobre Cronomante: 33 neto (33 AG, 0 PS) [PS 320/320 · AG 137/170] | desglose: basico bruto 43 [contundente] − RS(contundente) 10
   [Fin turno Cronomante] PS 320/320 · AG 137/170 · RC 8/14

── Turno — AZ9 · elemental · O1 #1 [AZ] · PS 440/440 · AG 184/240 · RC 4/12
   AZ9 · elemental · O1 #1 recupera 24 AG
   AZ9 · elemental · O1 #1 +4 RC (4/12)
   AZ9 · elemental · O1 #1 ataca a Futurista (AP, fuego): 2 éxitos [dados(7): [3,6,5,1,3,2,1]]
   [Defensa Futurista] esquivar (pool 1 · penal -2): [3] → 0 éxitos
   → Impacto sobre Futurista: 48 neto (0 AG, 48 PS) [PS 272/320 · AG 130/150] | desglose: agravado bruto 108 [fuego] − RS(fuego) 60
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 4/9 RC)
   AZ9 · elemental · O1 #1 ataca a Tejedor (AP, fuego): 2 éxitos [dados(7): [3,6,5,1,3,2,1]]
   [Defensa Tejedor] esquivar (pool 5 · prof +1 · penal -2): [3,3,2,3,3] → 1 éxito
   Tejedor esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Tejedor: 23 neto (0 AG, 23 PS) [PS 357/380 · AG 150/170] | desglose: basico bruto 43 [fuego] − RS(fuego) 20
   AZ9 · elemental · O1 #1 ataca a Múltiple (AP, fuego): 2 éxitos [dados(7): [3,6,5,1,3,2,1]]
   [Defensa Múltiple] resistir (pool 1 · vent +1 · prof +1 · penal -2): [4] → 2 éxitos
   Forma Trinaria: una presencia de Múltiple cae (1 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 88 neto (0 AG, 60 PS) [PS 290/350 · AG 110/190] | desglose: agravado bruto 108 [fuego] − RS(fuego) 20
   AZ9 · elemental · O1 #1 ataca a Cronomante (AP, fuego): 2 éxitos [dados(7): [3,6,5,1,3,2,1]]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 7/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · elemental · O1 #1: repite defensa (2 → 2 éxitos vs 2)
   [Defensa Cronomante] esquivar (pool 2 · penal -2): [4,4] → 2 éxitos
   Cronomante esquiva parcialmente (2 vs 2 → resta 2, entran 1)
   → Impacto sobre Cronomante: 33 neto (0 AG, 33 PS) [PS 287/320 · AG 117/170] | desglose: basico bruto 43 [fuego] − RS(fuego) 10
   → Acción Secundaria (AS):
   AZ9 · elemental · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · elemental · O1 #1 ataca a Futurista (AS, contundente): 4 éxitos [dados(5): [2,4,5,6,6] · penal -2]
   [Defensa Futurista] bloquear (pool 3 · penal -2): [1,4,3] → 1 éxito
   Futurista bloquea parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre Futurista: 48 neto (48 AG, 0 PS) [PS 272/320 · AG 62/150] | desglose: agravado bruto 108 [contundente] − RS(contundente) 60
   [Fin turno AZ9 · elemental · O1 #1] PS 440/440 · AG 184/240 · RC 4/12 · Cargas: Parálisis 1

── Turno — AZ9 · controlador · O1 #2 [AZ] · PS 396/396 · AG 240/240 · RC 4/12
   AZ9 · controlador · O1 #2 recupera 24 AG
   AZ9 · controlador · O1 #2 +4 RC (4/12)
   AZ9 · controlador · O1 #2 ataca a Futurista (AP, psiquico): 1 éxito [dados(7): [1,4,3,3,1,2,3]]
   → Impacto absorbido sobre Futurista (0 daño) | bruto 32 [psiquico] − RS(psiquico) 40
   Cronomante gasta 1 RC en Bucle de Época (reacción enemigo) (queda 6/14 RC)
   Bucle de Época (Cronomante): repite tirada pésima de AZ9 · controlador · O1 #2 (1 éxitos) contra Futurista
   AZ9 · controlador · O1 #2 ataca a Futurista (AP, psiquico): 1 éxito [dados(7): [1,4,3,3,1,2,3]]
   → Impacto absorbido sobre Futurista (0 daño) | bruto 32 [psiquico] − RS(psiquico) 40
   → Acción Secundaria (AS):
   AZ9 · controlador · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O1 #2 ataca a Futurista (AS, cortante): 3 éxitos [dados(5): [5,2,2,6,5] · penal -2]
   → Impacto sobre Futurista: 1 neto (0 AG, 1 PS) [PS 271/320 · AG 62/150] | desglose: agravado bruto 81 [cortante] − RS(cortante) 80
   [Fin turno AZ9 · controlador · O1 #2] PS 396/396 · AG 240/240 · RC 4/12

── Turno — AZ9 · area · O1 #3 [AZ] · PS 440/440 · AG 240/240 · RC 4/12
   AZ9 · area · O1 #3 recupera 24 AG
   AZ9 · area · O1 #3 +4 RC (4/12)
   AZ9 · area · O1 #3 ataca a Cronomante (AP, contundente): 2 éxitos [dados(7): [2,6,6,1,2,3,3]]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 5/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · area · O1 #3: repite defensa (1 → 1 éxitos vs 2)
   [Defensa Cronomante] esquivar (pool 2 · penal -2): [3,4] → 1 éxito
   Cronomante esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Cronomante: 22 neto (22 AG, 0 PS) [PS 287/320 · AG 75/170] | desglose: basico bruto 32 [contundente] − RS(contundente) 10
   → Acción Secundaria (AS):
   AZ9 · area · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · area · O1 #3 ataca a Cronomante (AS, quimico): 1 éxito [dados(5): [1,3,2,1,6] · desv -2 (targetting) · penal -2]
   [Defensa Cronomante] contraataque (pool 5 · penal -2): [5,3,2,6,1] → 2 éxitos
   Defensa contraataque de Cronomante (2 vs 1): ataque anulado
   Contraataque exitoso de Cronomante (2 vs 1): impacta a AZ9 · area · O1 #3 sin reacción
   Cronomante ataca a AZ9 · area · O1 #3 (contraataque, contundente): 1 éxito [dados(5): [5,3,2,6,1]]
   → Impacto absorbido sobre AZ9 · area · O1 #3 (0 daño) | bruto 30 [contundente] − RS(contundente) 30
   [EE] AZ9 · area · O1 #3: +1 carga(s) de Parálisis (1/6)
   [Fin turno AZ9 · area · O1 #3] PS 440/440 · AG 240/240 · RC 4/12 · Cargas: Parálisis 1

── Turno — AZ9 · basico · O1 #6 [AZ] · PS 440/440 · AG 240/240 · RC 4/12
   AZ9 · basico · O1 #6 recupera 24 AG
   AZ9 · basico · O1 #6 +4 RC (4/12)
   AZ9 · basico · O1 #6 ataca a Tejedor (AP, cortante): 3 éxitos [dados(7): [2,6,5,1,3,2,5] · desv -1 (targetting)]
   [Defensa Tejedor] bloquear (pool 5 · prof +1 · penal -2): [6,3,5,4,1] → 4 éxitos
   Defensa bloquear de Tejedor (4 vs 3): ataque anulado
   Tejedor gasta 1 RC en Rechazo Enredado (queda 3/9 RC)
   [EE] AZ9 · basico · O1 #6: +1 carga(s) de Parálisis (1/6)
   Rechazo Enredado (Bloqueo): AZ9 · basico · O1 #6 recibe Parálisis 1
   → Acción Secundaria (AS):
   AZ9 · basico · O1 #6 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #6 ataca a Tejedor (AS, arcano): 2 éxitos [dados(5): [4,6,3,1,1] · desv -1 (targetting) · penal -2]
   [Defensa Tejedor] bloquear (pool 5 · prof +1 · penal -2): [3,4,4,6,5] → 5 éxitos
   Defensa bloquear de Tejedor (5 vs 2): ataque anulado
   Tejedor gasta 1 RC en Rechazo Enredado (queda 2/9 RC)
   [EE] AZ9 · basico · O1 #6: +3 carga(s) de Parálisis (4/6)
   Rechazo Enredado (Bloqueo): AZ9 · basico · O1 #6 recibe Parálisis 3
   [Fin turno AZ9 · basico · O1 #6] PS 440/440 · AG 240/240 · RC 4/12 · Cargas: Parálisis 4

── Turno — Futurista [PJ] · PS 271/320 · AG 57/150 · RC 5/10
   Futurista +3 RC por ataques recibidos (Vanguardia) (8/10)
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 1/3)
   Futurista recupera 15 AG
   Futurista +1 RC (9/10)
   Futurista gasta 3 RC en Infraestructura de Red (queda 6/10 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · elemental · O1 #1; detonará al inicio del siguiente turno
   Prototipos de Robótica de Futurista: perfil 20/45/20
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · elemental · O1 #1 (AS, electrico, habilidad): 2 éxitos [dados(5): [2,1,3,5,5] · penal -2]
   [Defensa AZ9 · elemental · O1 #1] contraataque (pool 5 · penal -2): [4,1,2,6,4] → 3 éxitos
   Defensa contraataque de AZ9 · elemental · O1 #1 (3 vs 2): ataque anulado
   Contraataque exitoso de AZ9 · elemental · O1 #1 (3 vs 2): impacta a Futurista sin reacción
   AZ9 · elemental · O1 #1 ataca a Futurista (contraataque, perforante): 1 éxito [dados(5): [4,1,2,6,4]]
   → Impacto absorbido sobre Futurista (0 daño) | bruto 43 [perforante] − RS(perforante) 70
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 5/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   Futurista: cambio de pieza gratuito (Adaptación Refinada → Termodinámica Aplicada)
   Futurista compra AA AS (−20 AG, 57 AG)
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · elemental · O1 #1 (AS, contundente): 4 éxitos [dados(5): [5,5,6,2,6] · penal -2]
   [Defensa AZ9 · elemental · O1 #1] contraataque (pool 5 · penal -2): [2,5,1,4,6] → 3 éxitos
   AZ9 · elemental · O1 #1 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   Propagación de Arma libre curva (peso 6): AZ9 · controlador · O1 #2 recibe 0 de daño
   → Impacto sobre AZ9 · elemental · O1 #1: 50 neto (50 AG, 0 PS) [PS 440/440 · AG 54/240] | desglose: basico bruto 80 [contundente] − RS(contundente) 30
   [EE] AZ9 · elemental · O1 #1: +1 carga(s) de Fractura (1/6)
   [Fin turno Futurista] PS 271/320 · AG 57/150 · RC 5/10 · TerrenoDif

── Turno — Tejedor [PJ] · PS 357/380 · AG 127/170 · RC 0/9
   Tejedor +3 RC por ataques recibidos (Vanguardia) (5/9)
   Tejedor recupera 17 AG
   Tejedor +1 RC (6/9)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 0/9 RC)
   [EE] AZ9 · controlador · O1 #2: +3 carga(s) de Parálisis (3/6)
   AZ9 · elemental · O1 #1 queda Expuesto
   [EE] AZ9 · elemental · O1 #1: +3 carga(s) de Parálisis (4/6)
   [EE] AZ9 · area · O1 #3: +3 carga(s) de Parálisis (4/6)
   [EE] AZ9 · light · O1 #4: +3 carga(s) de Parálisis (3/6)
   AZ9 · heavy · O1 #5 queda Expuesto
   [EE] AZ9 · heavy · O1 #5: +3 carga(s) de Parálisis (3/6)
   [EE] AZ9 · basico · O1 #6: +3 carga(s) de Parálisis (7/6)
   AZ9 · basico · O1 #6 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   Trampa de Tarántula: 6 afectado(s), 180 contundente y Parálisis 3 a cada uno
   [Fin turno Tejedor] PS 357/380 · AG 127/170 · RC 0/9 · TerrenoDif

── Turno — AZ9 · light · O1 #4 [AZ] · PS 352/352 · AG 150/264 · RC 4/12
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 +4 RC (4/12)
   AZ9 · light · O1 #4 ataca a Futurista (AP, quimico): 4 éxitos [dados(7): [1,4,5,6,1,3,5]]
   [Defensa Futurista] contraataque (pool 5 · penal -2): [3,6,1,3,4] → 2 éxitos
   Futurista contraataca parcialmente (2 vs 4 → resta 2, entran 2)
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Futurista (AS, cortante): 2 éxitos [dados(5): [2,2,1,4,6] · penal -2]
   → Impacto sobre Futurista: 55 neto (0 AG, 55 PS) [PS 216/320 · AG 17/150] | desglose: agravado bruto 135 [cortante] − RS(cortante) 80
   [Fin turno AZ9 · light · O1 #4] PS 352/352 · AG 150/264 · RC 4/12 · Cargas: Parálisis 3

── Turno — AZ9 · heavy · O1 #5 [AZ] · PS 324/572 · AG 19/192 · RC 4/12
   AZ9 · heavy · O1 #5 recupera 19 AG
   AZ9 · heavy · O1 #5 +4 RC (4/12)
   AZ9 · heavy · O1 #5 ataca a Tejedor (AP, electrico): 3 éxitos [dados(7): [3,1,2,6,1,5,6]]
   [Defensa Tejedor] contraataque (pool 5 · penal -2): [6,6,2,3,1] → 2 éxitos
   Tejedor contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto sobre Tejedor: 34 neto (34 AG, 0 PS) [PS 357/380 · AG 53/170] | desglose: basico bruto 54 [electrico] − RS(electrico) 20
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #5 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #5 ataca a Tejedor (AS, psiquico): 4 éxitos [dados(5): [4,6,5,1,4] · penal -2]
   [Defensa Tejedor] bloquear (pool 5 · prof +1 · penal -2): [1,5,3,5,2] → 3 éxitos
   Tejedor bloquea parcialmente (3 vs 4 → resta 3, entran 1)
   Tejedor queda Expuesto
   → Impacto sobre Tejedor: 44 neto (33 AG, 11 PS) [PS 346/380 · AG 0/170] | desglose: basico bruto 54 [psiquico] − RS(psiquico) 10
   Tejedor recibe daño a PS estando expuesto: +17 AG
   [Fin turno AZ9 · heavy · O1 #5] PS 324/572 · AG 19/192 · RC 4/12 · Cargas: Parálisis 3

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: Múltiple (PS 290/350) → Cronomante (PS 287/320) → AZ9 · elemental · O1 #1 (PS 344/440) → AZ9 · controlador · O1 #2 (PS 396/396) → AZ9 · area · O1 #3 (PS 440/440) → AZ9 · basico · O1 #6 (PS 440/440) → Futurista (PS 216/320) → Tejedor (PS 346/380) → AZ9 · light · O1 #4 (PS 352/352) → AZ9 · heavy · O1 #5 (PS 324/572)

── Turno — Múltiple [PJ] · PS 290/350 · AG 69/190 · RC 4/8
   Múltiple +2 RC por daño infligido (Duelista) (5/8)
   Múltiple recupera 19 AG
   Múltiple ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · area · O1 #3: 70 daño (esquivar, restan 4)
     · Zonal → AZ9 · heavy · O1 #5: 80 daño (bloquear, restan 2)
   Múltiple compra AA AP (−60 AG, 69 AG)
   Múltiple gasta 1 RC en Multiplicación (queda 4/8 RC)
   Multiplicación: Múltiple pasa a 9/9 presencias
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #6 (AS, cortante): 5 éxitos [dados(5): [5,6,4,4,5] · vent +8 · penal -2]
   [Defensa AZ9 · basico · O1 #6] contraataque (pool 5 · desv -2 · penal -2): [5,5,2,3,1] → 2 éxitos
   AZ9 · basico · O1 #6 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · basico · O1 #6: 60 neto (0 AG, 60 PS) [PS 380/440 · AG 60/240] | desglose: agravado bruto 110 [cortante] − RS(cortante) 50
   Movimiento de Colmena: presencia 2/9 de Múltiple ataca a AZ9 · basico · O1 #6 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · controlador · O1 #2 (AS, cortante): 5 éxitos [dados(5): [4,4,4,4,4] · vent +8 · penal -2]
   [Defensa AZ9 · controlador · O1 #2] contraataque (pool 5 · penal -2): [4,3,5,5,6] → 4 éxitos
   AZ9 · controlador · O1 #2 contraataca parcialmente (4 vs 5 → resta 4, entran 1)
   → Impacto absorbido sobre AZ9 · controlador · O1 #2 (0 daño) | bruto 20 [cortante] − RS(cortante) 30
   Movimiento de Colmena: presencia 3/9 de Múltiple ataca a AZ9 · controlador · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · controlador · O1 #2 (AS, cortante): 5 éxitos [dados(5): [5,6,4,5,6] · vent +8 · penal -2]
   [Defensa AZ9 · controlador · O1 #2] contraataque (pool 5 · penal -2): [2,1,6,6,2] → 2 éxitos
   AZ9 · controlador · O1 #2 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · controlador · O1 #2: 80 neto (0 AG, 80 PS) [PS 316/396 · AG 30/240] | desglose: agravado bruto 110 [cortante] − RS(cortante) 30
   Movimiento de Colmena: presencia 4/9 de Múltiple ataca a AZ9 · controlador · O1 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #6 (AS, cortante): 5 éxitos [dados(5): [4,4,6,5,4] · vent +8 · penal -2]
   [Defensa AZ9 · basico · O1 #6] contraataque (pool 5 · desv -2 · penal -2): [2,2,1,3,3] → 0 éxitos
   → Impacto sobre AZ9 · basico · O1 #6: 80 neto (0 AG, 80 PS) [PS 300/440 · AG 20/240] | desglose: critico bruto 130 [cortante] − RS(cortante) 50
   Movimiento de Colmena: presencia 5/9 de Múltiple ataca a AZ9 · basico · O1 #6 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · area · O1 #3 (AS, cortante): 5 éxitos [dados(5): [6,5,6,6,5] · vent +8 · penal -2]
   [Defensa AZ9 · area · O1 #3] contraataque (pool 5 · penal -2): [6,3,4,1,4] → 3 éxitos
   AZ9 · area · O1 #3 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · area · O1 #3: 70 neto (0 AG, 70 PS) [PS 300/440 · AG 30/240] | desglose: agravado bruto 110 [cortante] − RS(cortante) 40
   Movimiento de Colmena: presencia 6/9 de Múltiple ataca a AZ9 · area · O1 #3 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, cortante): 5 éxitos [dados(5): [5,5,6,6,5] · vent +8 · penal -2]
   [Defensa AZ9 · light · O1 #4] contraataque (pool 5 · penal -2): [4,6,3,5,3] → 3 éxitos
   AZ9 · light · O1 #4 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · light · O1 #4: 60 neto (0 AG, 60 PS) [PS 292/352 · AG 110/264] | desglose: agravado bruto 110 [cortante] − RS(cortante) 50
   Movimiento de Colmena: presencia 7/9 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · elemental · O1 #1 (AS, cortante): 4 éxitos [dados(5): [6,4,6,6,1] · vent +8 · penal -2]
   → Impacto sobre AZ9 · elemental · O1 #1: 90 neto (0 AG, 90 PS) [PS 254/440 · AG 0/240] | desglose: critico bruto 130 [cortante] − RS(cortante) 40
   AZ9 · elemental · O1 #1 recibe daño a PS estando expuesto: +24 AG
   Movimiento de Colmena: presencia 8/9 de Múltiple ataca a AZ9 · elemental · O1 #1 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · controlador · O1 #2 (AS, cortante): 5 éxitos [dados(5): [4,5,6,4,6] · vent +8 · penal -2]
   [Defensa AZ9 · controlador · O1 #2] desviar (pool 5 · penal -2): [6,3,6,1,5] → 3 éxitos
   → Impacto sobre AZ9 · controlador · O1 #2: 100 neto (0 AG, 100 PS) [PS 216/396 · AG 10/240] | desglose: critico bruto 130 [cortante] − RS(cortante) 30
   Movimiento de Colmena: presencia 9/9 de Múltiple ataca a AZ9 · controlador · O1 #2 (AS)
   [Fin turno Múltiple] PS 290/350 · AG 69/190 · RC 4/8 · Presencias 9/Retratos 0 · TerrenoDif

── Turno — Cronomante [PJ] · PS 287/320 · AG 52/170 · RC 6/14
   Cronomante recupera 17 AG
   Cronomante +2 RC (7/14)
   Cronomante gasta 1 RC en En Punto (queda 6/14 RC)
   En Punto: +2 contador de iniciativa a Futurista (2)
   Futurista cura 50 PS (En Punto (AP)) (266/320)
   Cronomante ataca a AZ9 · area · O1 #3 (AP, contundente): 3 éxitos [dados(7): [3,5,3,3,6,5,3]]
   [Defensa AZ9 · area · O1 #3] desviar (pool 5 · penal -2): [1,1,5,2,1] → 1 éxito
   AZ9 · area · O1 #3 queda Expuesto
   → Impacto sobre AZ9 · area · O1 #3: 60 neto (10 AG, 50 PS) [PS 250/440 · AG 0/240] | desglose: agravado bruto 90 [contundente] − RS(contundente) 30
   AZ9 · area · O1 #3 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · area · O1 #3: +4 carga(s) de Parálisis (8/6)
   AZ9 · area · O1 #3 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   [Fin turno Cronomante] PS 287/320 · AG 52/170 · RC 6/14 · TerrenoDif

── Turno — AZ9 · elemental · O1 #1 [AZ] · PS 184/440 · AG 28/240 · RC 12/12
   AZ9 · elemental · O1 #1 +4 RC por daño a PS (8/12)
   AZ9 · elemental · O1 #1 recupera 24 AG
   AZ9 · elemental · O1 #1 +4 RC (12/12)
   AZ9 · elemental · O1 #1 ataca a Múltiple (AP, fuego): 1 éxito [dados(7): [2,3,3,3,2,6,3] · desv -3 (targetting)]
   [Defensa Múltiple] resistir (pool 1 · vent +8 · prof +1 · penal -2): [5] → 2 éxitos
   Defensa resistir de Múltiple (2 vs 1): ataque anulado
   Rebate (+1 dif., 2 vs 1): AZ9 · elemental · O1 #1 pierde 20 AG
   → Acción Secundaria (AS):
   AZ9 · elemental · O1 #1 ataca con AS: −2 dados (7→5)
   AZ9 · elemental · O1 #1 ataca a Múltiple (AS, contundente): 1 éxito [dados(5): [1,1,3,3,6] · desv -3 (targetting) · penal -2]
   [Defensa Múltiple] contraataque (pool 5 · vent +8 · penal -2): [6,5,4,3,3] → 3 éxitos
   Defensa contraataque de Múltiple (3 vs 1): ataque anulado
   Contraataque exitoso de Múltiple (3 vs 1): impacta a AZ9 · elemental · O1 #1 sin reacción
   Múltiple ataca a AZ9 · elemental · O1 #1 (contraataque, cortante): 2 éxitos [dados(5): [6,5,4,3,3] · vent +8]
   → Impacto sobre AZ9 · elemental · O1 #1: 70 neto (0 AG, 70 PS) [PS 184/440 · AG 28/240] | desglose: agravado bruto 110 [cortante] − RS(cortante) 40
   [Fin turno AZ9 · elemental · O1 #1] PS 184/440 · AG 28/240 · RC 12/12 · Cargas: Parálisis 4, Fractura 1

── Turno — AZ9 · controlador · O1 #2 [AZ] · PS 216/396 · AG 14/240 · RC 9/12
   AZ9 · controlador · O1 #2 +1 RC por daño a PS (5/12)
   AZ9 · controlador · O1 #2 recupera 24 AG
   AZ9 · controlador · O1 #2 +4 RC (9/12)
   Múltiple reacciona con AG insuficiente (9/20 AG → −1 éxito, queda Expuesto)
   AZ9 · controlador · O1 #2 ataca a Múltiple (AP, psiquico): 2 éxitos [dados(7): [1,3,2,6,3,3,4] · desv -3 (targetting)]
   Múltiple reacción con AG insuficiente: 4 → 3 éxitos (−1)
   [Defensa Múltiple] desviar (pool 5 · vent +8 · penal -2 · penal -1 éxito): [6,6,4,4,3] → 3 éxitos
   Defensa desviar de Múltiple (3 vs 2): ataque anulado
   Desvío (+1 dif., 3 vs 2): AZ9 · controlador · O1 #2 pierde 20 AG
   → Acción Secundaria (AS):
   AZ9 · controlador · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O1 #2 ataca a Múltiple (AS, psiquico): 1 éxito [dados(5): [3,1,3,3,4] · desv -3 (targetting) · penal -2]
   Forma Trinaria: el golpe alcanza el cuerpo original de Múltiple (87 de dano)
   → Impacto sobre Múltiple: 87 neto (0 AG, 87 PS) [PS 203/350 · AG 0/190] | desglose: critico bruto 97 [psiquico] − RS(psiquico) 10
   Múltiple recibe daño a PS estando expuesto: +19 AG
   [Fin turno AZ9 · controlador · O1 #2] PS 216/396 · AG 14/240 · RC 9/12 · Cargas: Parálisis 3

── Turno — AZ9 · area · O1 #3 [AZ] · PS 250/440 · AG 0/240 · RC 8/12
   AZ9 · area · O1 #3 se levanta
   AZ9 · area · O1 #3 recupera 24 AG
   AZ9 · area · O1 #3 +4 RC (8/12)
   Múltiple reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ9 · area · O1 #3 ataca a Múltiple (AP, perforante): 5 éxitos [dados(7): [4,2,5,6,6,1,6]]
   Múltiple reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa Múltiple] rebatir (pool 2 · vent +8 · penal -2 · penal -1 éxito): [6,2] → 0 éxitos
   Forma Trinaria: una presencia de Múltiple cae (8 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 116 neto (0 AG, 60 PS) [PS 143/350 · AG 0/190] | desglose: critico bruto 146 [perforante] − RS(perforante) 30
   Múltiple recibe daño a PS estando expuesto: +19 AG
   Tejedor reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   AZ9 · area · O1 #3 ataca a Tejedor (AP, perforante): 5 éxitos [dados(7): [4,2,5,6,6,1,6]]
   Tejedor reacción con AG insuficiente: 0 → 0 éxitos (−1)
   [Defensa Tejedor] esquivar (pool 2 · penal -2 · penal -1 éxito): [1,1] → 0 éxitos
   → Impacto sobre Tejedor: 116 neto (0 AG, 116 PS) [PS 230/380 · AG 0/170] | desglose: critico bruto 146 [perforante] − RS(perforante) 30
   Tejedor recibe daño a PS estando expuesto: +17 AG
   → Acción Secundaria (AS):
   Múltiple reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ9 · area · O1 #3 ataca con AS: −2 dados (7→5)
   AZ9 · area · O1 #3 ataca a Múltiple (AS, fuego): 1 éxito [dados(5): [1,5,3,1,1] · desv -3 (targetting) · penal -2]
   Múltiple reacción con AG insuficiente: 5 → 4 éxitos (−1)
   [Defensa Múltiple] desviar (pool 5 · vent +7 · penal -2 · penal -1 éxito): [4,6,5,4,4] → 4 éxitos
   Defensa desviar de Múltiple (4 vs 1): ataque anulado
   Desvío (+3 dif., 4 vs 1): AZ9 · area · O1 #3 pierde 60 AG
   AZ9 · area · O1 #3 se recupera de Parálisis
   [Fin turno AZ9 · area · O1 #3] PS 250/440 · AG 0/240 · RC 8/12

── Turno — AZ9 · basico · O1 #6 [AZ] · PS 300/440 · AG 44/240 · RC 8/12
   AZ9 · basico · O1 #6 se levanta
   AZ9 · basico · O1 #6 recupera 24 AG
   AZ9 · basico · O1 #6 +4 RC (8/12)
   AZ9 · basico · O1 #6 ataca a Futurista (AP, cortante): 3 éxitos [dados(7): [3,5,2,6,1,2,6]]
   → Impacto sobre Futurista: 28 neto (0 AG, 28 PS) [PS 238/320 · AG 17/150] | desglose: agravado bruto 108 [cortante] − RS(cortante) 80
   → Acción Secundaria (AS):
   AZ9 · basico · O1 #6 ataca con AS: −2 dados (7→5)
   AZ9 · basico · O1 #6 ataca a Futurista (AS, electrico): 4 éxitos [dados(5): [5,4,5,2,5] · penal -2]
   Futurista queda Expuesto
   → Impacto sobre Futurista: 155 neto (17 AG, 138 PS) [PS 100/320 · AG 0/150] | desglose: critico bruto 195 [electrico] − RS(electrico) 40
   Futurista recibe daño a PS estando expuesto: +15 AG
   AZ9 · basico · O1 #6 se recupera de Parálisis
   [Fin turno AZ9 · basico · O1 #6] PS 300/440 · AG 44/240 · RC 8/12

── Turno — Futurista [PJ] · PS 100/320 · AG 30/150 · RC 8/10
   Futurista +3 RC por ataques recibidos (Vanguardia) (8/10)
   Futurista ataca a AZ9 · elemental · O1 #1 (AP, electrico, habilidad): 5 éxitos [dados(7): [4,6,2,1,5,6,4]]
   [Defensa AZ9 · elemental · O1 #1] esquivar (pool 2 · penal -2): [4,6] → 2 éxitos
   AZ9 · elemental · O1 #1 esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   AZ9 · elemental · O1 #1 queda Expuesto
   → Impacto sobre AZ9 · elemental · O1 #1: 120 neto (8 AG, 112 PS) [PS 72/440 · AG 0/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   AZ9 · elemental · O1 #1 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · elemental · O1 #1: +6 carga(s) de Fractura (7/6)
   AZ9 · elemental · O1 #1 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   AZ9 · area · O1 #3 sin AG para reaccionar
   Futurista ataca a AZ9 · area · O1 #3 (AP, electrico, habilidad): 5 éxitos [dados(7): [4,6,2,1,5,6,4]]
   AZ9 · area · O1 #3 queda Expuesto
   → Impacto sobre AZ9 · area · O1 #3: 140 neto (0 AG, 140 PS) [PS 110/440 · AG 0/240] | desglose: critico bruto 170 [electrico] − RS(electrico) 30
   AZ9 · area · O1 #3 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · area · O1 #3: +6 carga(s) de Fractura (6/6)
   AZ9 · area · O1 #3 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · light · O1 #4 (AP, electrico, habilidad): 5 éxitos [dados(7): [4,6,2,1,5,6,4]]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [6,2,5,4,1] → 3 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (3 vs 5 → resta 3, entran 2)
   AZ9 · light · O1 #4 queda Expuesto
   → Impacto sobre AZ9 · light · O1 #4: 120 neto (90 AG, 30 PS) [PS 262/352 · AG 0/264] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   AZ9 · light · O1 #4 recibe daño a PS estando expuesto: +26 AG
   [EE] AZ9 · light · O1 #4: +6 carga(s) de Fractura (6/6)
   AZ9 · light · O1 #4 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · basico · O1 #6 (AP, electrico, habilidad): 5 éxitos [dados(7): [4,6,2,1,5,6,4]]
   [Defensa AZ9 · basico · O1 #6] esquivar (pool 3 · penal -2): [3,4,6] → 2 éxitos
   AZ9 · basico · O1 #6 esquiva parcialmente (2 vs 5 → resta 2, entran 3)
   AZ9 · basico · O1 #6 queda Expuesto
   → Impacto sobre AZ9 · basico · O1 #6: 120 neto (24 AG, 96 PS) [PS 204/440 · AG 0/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   AZ9 · basico · O1 #6 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · basico · O1 #6: +6 carga(s) de Fractura (6/6)
   AZ9 · basico · O1 #6 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · elemental · O1 #1, AZ9 · controlador · O1 #2, AZ9 · area · O1 #3, AZ9 · light · O1 #4, AZ9 · heavy · O1 #5, AZ9 · basico · O1 #6
   Futurista: Defensas Adaptativas +1 inmunidad (ranura 3/3)
   Futurista recupera 15 AG
   Futurista +1 RC (9/10)
   Torreta de Hombro dispara a AZ9 · heavy · O1 #5: 10 eléctrico
   Futurista ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · light · O1 #4: 60 daño (esquivar, restan 4)
     · Zonal → AZ9 · area · O1 #3: 60 daño (esquivar, restan 4)
     · Zonal → AZ9 · elemental · O1 #1: 110 daño (esquivar, restan 4)
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 8/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   [Fin turno Futurista] PS 100/320 · AG 30/150 · RC 8/10 · TerrenoDif

── Turno — Tejedor [PJ] · PS 230/380 · AG 14/170 · RC 4/9
   Tejedor +3 RC por ataques recibidos (Vanguardia) (3/9)
   Tejedor recupera 17 AG
   Tejedor +1 RC (4/9)
   Tejedor ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · heavy · O1 #5: 135 daño (bloquear, restan 4)
     · Zonal → AZ9 · area · O1 #3: 175 daño (esquivar, restan 4)
   Tejedor compra AA AS (−20 AG, 14 AG)
   AZ9 · controlador · O1 #2 reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   Tejedor ataca con AS: −2 dados (7→5)
   Tejedor ataca a AZ9 · controlador · O1 #2 (AS, contundente): 4 éxitos [dados(5): [5,5,4,3,4] · penal -2]
   AZ9 · controlador · O1 #2 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ9 · controlador · O1 #2] desviar (pool 5 · penal -2 · penal -1 éxito): [6,6,3,2,2] → 1 éxito
   → Impacto sobre AZ9 · controlador · O1 #2: 125 neto (0 AG, 125 PS) [PS 91/396 · AG 0/240] | desglose: critico bruto 175 [contundente] − RS(contundente) 50
   AZ9 · controlador · O1 #2 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · controlador · O1 #2: +3 carga(s) de Parálisis (6/6)
   AZ9 · controlador · O1 #2 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   [Fin turno Tejedor] PS 230/380 · AG 14/170 · RC 4/9 · TerrenoDif

── Turno — AZ9 · light · O1 #4 [AZ] · PS 172/352 · AG 32/264 · RC 9/12
   AZ9 · light · O1 #4 +1 RC por daño a PS (5/12)
   AZ9 · light · O1 #4 recupera 26 AG
   AZ9 · light · O1 #4 +4 RC (9/12)
   AZ9 · light · O1 #4 ataca a Múltiple (AP, cortante): 2 éxitos [dados(7): [2,1,2,1,1,4,6] · desv -3 (targetting)]
   Forma Trinaria: una presencia de Múltiple cae (7 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 213 neto (0 AG, 60 PS) [PS 83/350 · AG 0/190] | desglose: critico bruto 243 [cortante] − RS(cortante) 30
   Múltiple recibe daño a PS estando expuesto: +19 AG
   → Acción Secundaria (AS):
   Múltiple reacciona con AG insuficiente (19/20 AG → −1 éxito, queda Expuesto)
   AZ9 · light · O1 #4 ataca con AS: −2 dados (7→5)
   AZ9 · light · O1 #4 ataca a Múltiple (AS, cortante): 4 éxitos [dados(5): [1,5,4,5,4] · desv -3 (targetting) · penal -2]
   Múltiple reacción con AG insuficiente: 5 → 4 éxitos (−1)
   [Defensa Múltiple] desviar (pool 5 · vent +6 · penal -2 · penal -1 éxito): [5,5,6,6,6] → 4 éxitos
   Defensa desviar de Múltiple (4 vs 4): ataque anulado
   AZ9 · light · O1 #4 se recupera de Fractura
   [Fin turno AZ9 · light · O1 #4] PS 172/352 · AG 32/264 · RC 9/12 · Cargas: Parálisis 3

── Turno — AZ9 · heavy · O1 #5 [AZ] · PS 89/572 · AG 38/192 · RC 9/12
   AZ9 · heavy · O1 #5 +1 RC por daño a PS (5/12)
   AZ9 · heavy · O1 #5 recupera 19 AG
   AZ9 · heavy · O1 #5 +4 RC (9/12)
   AZ9 · heavy · O1 #5 ataca a Múltiple (AP, hielo): 0 éxitos [dados(7): [1,1,2,2,2,2,3] · desv -3 (targetting)]
   AZ9 · heavy · O1 #5 no logra impactar (0 éxitos)
   → Acción Secundaria (AS):
   AZ9 · heavy · O1 #5 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O1 #5 ataca a Múltiple (AS, cortante): 1 éxito [dados(5): [3,2,3,1,5] · desv -3 (targetting) · penal -2]
   Forma Trinaria: una presencia de Múltiple cae (6 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 132 neto (0 AG, 60 PS) [PS 23/350 · AG 0/190] | desglose: critico bruto 162 [cortante] − RS(cortante) 30
   Múltiple recibe daño a PS estando expuesto: +19 AG
   [Fin turno AZ9 · heavy · O1 #5] PS 89/572 · AG 38/192 · RC 9/12 · Cargas: Parálisis 3

FIN CICLO 2
```

##### Ciclo 3

```text
Orden: Múltiple (PS 23/350) → Cronomante (PS 287/320) → Futurista (PS 100/320) → AZ9 · controlador · O1 #2 (PS 91/396) → AZ9 · basico · O1 #6 (PS 174/440) → Tejedor (PS 230/380) → AZ9 · light · O1 #4 (PS 172/352) → AZ9 · heavy · O1 #5 (PS 89/572)

── Turno — Múltiple [PJ] · PS 23/350 · AG 38/190 · RC 6/8
   Múltiple +2 RC por daño infligido (Duelista) (6/8)
   Múltiple recupera 19 AG
   Múltiple ejecuta Ataque Zonal (AP + AS: primario + adyacente con éxitos restantes)
     · Zonal → AZ9 · basico · O1 #6: 130 daño (esquivar, restan 6)
     · Zonal → AZ9 · heavy · O1 #5: 80 daño (bloquear, restan 5)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, cortante): 4 éxitos [dados(5): [4,2,4,6,6] · vent +5 · penal -2]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [1,6,4,3,5] → 3 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre AZ9 · light · O1 #4 (0 daño) | bruto 20 [cortante] − RS(cortante) 50
   Movimiento de Colmena: presencia 2/6 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   AZ9 · light · O1 #4 reacciona con AG insuficiente (12/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, cortante): 4 éxitos [dados(5): [5,4,4,5,3] · vent +5 · penal -2]
   AZ9 · light · O1 #4 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2 · penal -1 éxito): [4,2,2,1,2] → 0 éxitos
   → Impacto sobre AZ9 · light · O1 #4: 80 neto (0 AG, 80 PS) [PS 92/352 · AG 0/264] | desglose: critico bruto 130 [cortante] − RS(cortante) 50
   AZ9 · light · O1 #4 recibe daño a PS estando expuesto: +26 AG
   Movimiento de Colmena: presencia 3/6 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, cortante): 3 éxitos [dados(5): [5,6,4,3,1] · vent +5 · penal -2]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [4,5,5,2,1] → 3 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (3 vs 3 → resta 3, entran 1)
   → Impacto absorbido sobre AZ9 · light · O1 #4 (0 daño) | bruto 20 [cortante] − RS(cortante) 50
   Movimiento de Colmena: presencia 4/6 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   AZ9 · light · O1 #4 reacciona con AG insuficiente (6/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · light · O1 #4 (AS, cortante): 5 éxitos [dados(5): [4,4,6,4,5] · vent +5 · penal -2]
   AZ9 · light · O1 #4 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2 · penal -1 éxito): [2,3,6,1,3] → 0 éxitos
   → Impacto sobre AZ9 · light · O1 #4: 80 neto (0 AG, 80 PS) [PS 12/352 · AG 0/264] | desglose: critico bruto 130 [cortante] − RS(cortante) 50
   AZ9 · light · O1 #4 recibe daño a PS estando expuesto: +26 AG
   Movimiento de Colmena: presencia 5/6 de Múltiple ataca a AZ9 · light · O1 #4 (AS)
   AZ9 · basico · O1 #6 reacciona con AG insuficiente (4/20 AG → −1 éxito, queda Expuesto)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · basico · O1 #6 (AS, cortante): 5 éxitos [dados(5): [4,6,6,5,6] · vent +5 · desv -1 (targetting) · penal -2]
   AZ9 · basico · O1 #6 reacción con AG insuficiente: 1 → 0 éxitos (−1)
   [Defensa AZ9 · basico · O1 #6] desviar (pool 5 · penal -2 · penal -1 éxito): [3,2,3,6,2] → 0 éxitos
   AZ9 · basico · O1 #6 queda Moribundo
   → Impacto sobre AZ9 · basico · O1 #6: 130 neto (0 AG, 130 PS) [PS -86/440 · AG 0/240] | desglose: critico bruto 130 [cortante] − RS(cortante) 0
   Movimiento de Colmena: presencia 6/6 de Múltiple ataca a AZ9 · basico · O1 #6 (AS)
   [Fin turno Múltiple] PS 23/350 · AG 38/190 · RC 6/8 · Presencias 6/Retratos 0 · TerrenoDif

── Turno — Cronomante [PJ] · PS 287/320 · AG 69/170 · RC 5/14
   Cronomante recupera 17 AG
   Cronomante +2 RC (7/14)
   Cronomante gasta 1 RC en En Punto (queda 6/14 RC)
   En Punto: +2 contador de iniciativa a Múltiple (2)
   Múltiple cura 80 PS (En Punto (AP)) (103/350)
   Cronomante ataca a AZ9 · light · O1 #4 (AP, contundente): 4 éxitos [dados(7): [4,6,3,1,6,2,5] · desv -1 (targetting)]
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2): [1,4,6,4,4] → 4 éxitos
   AZ9 · light · O1 #4 esquiva parcialmente (4 vs 4 → resta 4, entran 1)
   → Impacto absorbido sobre AZ9 · light · O1 #4 (0 daño) | bruto 30 [contundente] − RS(contundente) 40
   [EE] AZ9 · light · O1 #4: +1 carga(s) de Parálisis (4/6)
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 5/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Cronomante conservando 4 éxitos
   AZ9 · light · O1 #4 reacciona con AG insuficiente (6/20 AG → −1 éxito, queda Expuesto)
   Cronomante ataca a AZ9 · light · O1 #4 (AP, contundente): 4 éxitos [dados(7): [4,6,3,1,6,2,5] · desv -1 (targetting)]
   AZ9 · light · O1 #4 reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa AZ9 · light · O1 #4] esquivar (pool 5 · penal -2 · penal -1 éxito): [1,5,3,4,3] → 1 éxito
   AZ9 · light · O1 #4 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   AZ9 · light · O1 #4 queda Moribundo
   → Impacto sobre AZ9 · light · O1 #4: 90 neto (0 AG, 90 PS) [PS -78/352 · AG 0/264] | desglose: critico bruto 130 [contundente] − RS(contundente) 40
   [EE] AZ9 · light · O1 #4: +3 carga(s) de Parálisis (7/6)
   AZ9 · light · O1 #4 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   [Fin turno Cronomante] PS 287/320 · AG 69/170 · RC 5/14 · TerrenoDif

── Turno — Futurista [PJ] · PS 100/320 · AG 45/150 · RC 0/10
   Futurista recupera 15 AG
   Futurista +1 RC (9/10)
   Torreta de Hombro dispara a AZ9 · heavy · O1 #5: 55 eléctrico
   Futurista gasta 6 RC en Deus Ex Machina (queda 3/10 RC)
   Deus Ex Machina: +3 ranuras de pieza pero 2× daño recibido
   Futurista gasta 3 RC en Infraestructura de Red (queda 0/10 RC)
   Infraestructura de Red de Futurista: perfil 60/90/20, fractura 6
   Infraestructura de Red: Marca Orbital armada sobre AZ9 · controlador · O1 #2; detonará al inicio del siguiente turno
   [Fin turno Futurista] PS 100/320 · AG 45/150 · RC 0/10 · TerrenoDif

── Turno — AZ9 · controlador · O1 #2 [AZ] · PS 91/396 · AG 48/240 · RC 12/12
   AZ9 · controlador · O1 #2 +1 RC por daño a PS (10/12)
   AZ9 · controlador · O1 #2 se levanta
   AZ9 · controlador · O1 #2 recupera 24 AG
   AZ9 · controlador · O1 #2 +2 RC (12/12)
   AZ9 · controlador · O1 #2 ataca a Cronomante (AP, psiquico): 3 éxitos [dados(7): [1,4,3,5,3,1,6]]
   [Defensa Cronomante] contraataque (pool 5 · penal -2): [5,4,1,3,6] → 3 éxitos
   Defensa contraataque de Cronomante (3 vs 3): ataque anulado
   Choque de FUE: AZ9 · controlador · O1 #2 es derribado
   → Acción Secundaria (AS):
   AZ9 · controlador · O1 #2 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O1 #2 ataca a Cronomante (AS, cortante): 2 éxitos [dados(5): [4,3,2,1,5] · penal -2]
   [Defensa Cronomante] esquivar (pool 2 · penal -2): [5,3] → 1 éxito
   Cronomante esquiva parcialmente (1 vs 2 → resta 1, entran 1)
   → Impacto sobre Cronomante: 12 neto (0 AG, 12 PS) [PS 275/320 · AG 9/170] | desglose: basico bruto 32 [cortante] − RS(cortante) 20
   AZ9 · controlador · O1 #2 se recupera de Parálisis
   [Fin turno AZ9 · controlador · O1 #2] PS 91/396 · AG 48/240 · RC 12/12

── Turno — Tejedor [PJ] · PS 230/380 · AG 31/170 · RC 5/9
   Tejedor recupera 17 AG
   Tejedor +1 RC (5/9)
   Tejedor toma la retaguardia de AZ9 · controlador · O1 #2 (AP 42%)
   Tejedor ataca con AS: −2 dados (7→5)
   Tejedor ataca a AZ9 · controlador · O1 #2 (AS, contundente): 2 éxitos (por la espalda: crítico asegurado) [dados(5): [3,5,5,3,2] · penal -2]
   [Defensa AZ9 · controlador · O1 #2] desviar (pool 5 · desv -2 · penal -2): [3,3,1,5,6] → 2 éxitos
   Defensa desviar de AZ9 · controlador · O1 #2 (2 vs 2): ataque anulado
   [Fin turno Tejedor] PS 230/380 · AG 31/170 · RC 5/9 · Flanqueando: AZ9 · controlador · O1 #2 · TerrenoDif

FIN CICLO 3
```

##### Ciclo 4

```text
Orden: Múltiple (PS 103/350) → Cronomante (PS 275/320) → Futurista (PS 100/320) → AZ9 · controlador · O1 #2 (PS 91/396) → Tejedor (PS 230/380)

── Turno — Múltiple [PJ] · PS 103/350 · AG 57/190 · RC 8/8
   Múltiple +2 RC por daño infligido (Duelista) (8/8)
   Múltiple recupera 19 AG
   Múltiple ataca a AZ9 · controlador · O1 #2 (AP, cortante): 7 éxitos [dados(7): [5,6,5,4,6,5,5] · vent +5]
   [Defensa AZ9 · controlador · O1 #2] desviar (pool 5 · desv -1 · penal -2): [2,6,2,4,3] → 2 éxitos
   AZ9 · controlador · O1 #2 queda Moribundo
   → Impacto sobre AZ9 · controlador · O1 #2: 100 neto (0 AG, 100 PS) [PS -9/396 · AG 0/240] | desglose: critico bruto 130 [cortante] − RS(cortante) 30
   [Fin turno Múltiple] PS 103/350 · AG 57/190 · RC 8/8 · Presencias 6/Retratos 0 · TerrenoDif

FIN CICLO 4
```

**Fin de la oleada 1:** ganador PJ · 4 ciclos · PJ vivos 4/4 · Enemigos vivos 0/6.

### Oleada 2 — Ficha de Enemigos

| Nombre | AZ | Variante | PS | AG | RS | RS Fís. | RS No Fís. | TEC | Daño usual | Daño máx. | RC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AZ9 · heavy · O2 #1 | 9 | heavy | 572 | 192 | 310 | 120 | 190 | 7 | 244 | 244 | 12 |
| AZ9 · rango · O2 #2 | 9 | rango | 440 | 240 | 310 | 120 | 190 | 7 | 244 | 244 | 12 |
| AZ9 · heavy · O2 #3 | 9 | heavy | 572 | 192 | 310 | 120 | 190 | 7 | 195 | 395 | 12 |
| AZ9 · rango · O2 #4 | 9 | rango | 440 | 240 | 310 | 120 | 190 | 7 | 146 | 494 | 12 |
| AZ9 · area · O2 #5 | 9 | area | 440 | 240 | 310 | 120 | 190 | 7 | 195 | 395 | 12 |
| AZ9 · controlador · O2 #6 | 9 | controlador | 396 | 240 | 310 | 120 | 190 | 7 | 244 | 244 | 12 |

### Oleada 2 — Log completo turno a turno

##### Ciclo 1

```text
Orden: Múltiple (PS 103/350) → Futurista (PS 100/320) → AZ9 · area · O2 #5 (PS 440/440) → AZ9 · rango · O2 #2 (PS 440/440) → Cronomante (PS 275/320) → AZ9 · rango · O2 #4 (PS 440/440) → AZ9 · heavy · O2 #1 (PS 572/572) → AZ9 · heavy · O2 #3 (PS 572/572) → Tejedor (PS 230/380) → AZ9 · controlador · O2 #6 (PS 396/396)

── Turno — Múltiple [PJ] · PS 103/350 · AG 16/190 · RC 8/8
   Múltiple +1 RC por daño infligido (Duelista) (8/8)
   Múltiple recupera 19 AG
   Múltiple ataca a AZ9 · heavy · O2 #1 (AP, cortante): 4 éxitos [dados(7): [5,6,2,1,6,1,4] · vent +5]
   [Defensa AZ9 · heavy · O2 #1] contraataque (pool 5 · penal -2): [1,6,4,3,4] → 3 éxitos
   AZ9 · heavy · O2 #1 contraataca parcialmente (3 vs 4 → resta 3, entran 1)
   → Impacto absorbido sobre AZ9 · heavy · O2 #1 (0 daño) | bruto 20 [cortante] − RS(cortante) 30
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · heavy · O2 #1 (AS, cortante): 5 éxitos [dados(5): [6,4,5,5,4] · vent +5 · penal -2]
   [Defensa AZ9 · heavy · O2 #1] contraataque (pool 5 · penal -2): [3,4,2,6,2] → 2 éxitos
   AZ9 · heavy · O2 #1 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · heavy · O2 #1: 80 neto (0 AG, 80 PS) [PS 492/572 · AG 112/192] | desglose: agravado bruto 110 [cortante] − RS(cortante) 30
   Múltiple compra AA AP (−60 AG, 16 AG)
   Múltiple ataca a AZ9 · heavy · O2 #3 (AP, cortante): 7 éxitos [dados(7): [4,6,5,5,6,6,5] · vent +5]
   [Defensa AZ9 · heavy · O2 #3] contraataque (pool 5 · penal -2): [1,6,3,4,4] → 3 éxitos
   AZ9 · heavy · O2 #3 contraataca parcialmente (3 vs 7 → resta 3, entran 4)
   → Impacto sobre AZ9 · heavy · O2 #3: 100 neto (0 AG, 100 PS) [PS 472/572 · AG 152/192] | desglose: critico bruto 130 [cortante] − RS(cortante) 30
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · heavy · O2 #1 (AS, cortante): 5 éxitos [dados(5): [5,4,5,4,6] · vent +5 · penal -2]
   [Defensa AZ9 · heavy · O2 #1] contraataque (pool 5 · penal -2): [3,4,2,2,5] → 2 éxitos
   AZ9 · heavy · O2 #1 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · heavy · O2 #1: 80 neto (0 AG, 80 PS) [PS 412/572 · AG 72/192] | desglose: agravado bruto 110 [cortante] − RS(cortante) 30
   Movimiento de Colmena: presencia 2/6 de Múltiple ataca a AZ9 · heavy · O2 #1 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · heavy · O2 #3 (AS, cortante): 5 éxitos [dados(5): [4,5,4,6,5] · vent +5 · penal -2]
   [Defensa AZ9 · heavy · O2 #3] contraataque (pool 5 · penal -2): [1,5,5,5,3] → 3 éxitos
   AZ9 · heavy · O2 #3 contraataca parcialmente (3 vs 5 → resta 3, entran 2)
   → Impacto sobre AZ9 · heavy · O2 #3: 80 neto (0 AG, 80 PS) [PS 392/572 · AG 112/192] | desglose: agravado bruto 110 [cortante] − RS(cortante) 30
   Movimiento de Colmena: presencia 3/6 de Múltiple ataca a AZ9 · heavy · O2 #3 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O2 #2 (AS, cortante): 3 éxitos [dados(5): [4,6,1,3,5] · vent +5 · desv -1 (targetting) · penal -2]
   [Defensa AZ9 · rango · O2 #2] contraataque (pool 5 · desv -1 · penal -2): [1,3,5,6,1] → 2 éxitos
   AZ9 · rango · O2 #2 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   → Impacto absorbido sobre AZ9 · rango · O2 #2 (0 daño) | bruto 20 [cortante] − RS(cortante) 40
   Movimiento de Colmena: presencia 4/6 de Múltiple ataca a AZ9 · rango · O2 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O2 #2 (AS, cortante): 2 éxitos [dados(5): [4,6,1,1,3] · vent +5 · desv -1 (targetting) · penal -2]
   [Defensa AZ9 · rango · O2 #2] contraataque (pool 5 · desv -1 · penal -2): [3,3,6,3,4] → 2 éxitos
   Defensa contraataque de AZ9 · rango · O2 #2 (2 vs 2): ataque anulado
   Choque de FUE: AZ9 · rango · O2 #2 es derribado
   Movimiento de Colmena: presencia 5/6 de Múltiple ataca a AZ9 · rango · O2 #2 (AS)
   Múltiple ataca con AS: −2 dados (7→5)
   Múltiple ataca a AZ9 · rango · O2 #2 (AS, cortante): 5 éxitos [dados(5): [4,6,4,5,4] · vent +5 · desv -1 (targetting) · penal -2]
   [Defensa AZ9 · rango · O2 #2] contraataque (pool 5 · desv -2 · penal -2): [2,6,6,1,1] → 2 éxitos
   AZ9 · rango · O2 #2 contraataca parcialmente (2 vs 5 → resta 2, entran 3)
   → Impacto sobre AZ9 · rango · O2 #2: 70 neto (0 AG, 70 PS) [PS 370/440 · AG 120/240] | desglose: agravado bruto 110 [cortante] − RS(cortante) 40
   Movimiento de Colmena: presencia 6/6 de Múltiple ataca a AZ9 · rango · O2 #2 (AS)
   [Fin turno Múltiple] PS 103/350 · AG 16/190 · RC 8/8 · Presencias 6/Retratos 0 · TerrenoDif

── Turno — Futurista [PJ] · PS 100/320 · AG 60/150 · RC 0/10
   Futurista ataca a AZ9 · heavy · O2 #1 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,1,3,4,4,1,5]]
   [Defensa AZ9 · heavy · O2 #1] rebatir (pool 5 · penal -2): [4,4,2,4,3] → 3 éxitos
   AZ9 · heavy · O2 #1 queda Expuesto
   → Impacto sobre AZ9 · heavy · O2 #1: 140 neto (52 AG, 88 PS) [PS 324/572 · AG 0/192] | desglose: critico bruto 170 [electrico] − RS(electrico) 30
   AZ9 · heavy · O2 #1 recibe daño a PS estando expuesto: +19 AG
   [EE] AZ9 · heavy · O2 #1: +6 carga(s) de Fractura (6/6)
   AZ9 · heavy · O2 #1 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · rango · O2 #2 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,1,3,4,4,1,5]]
   [Defensa AZ9 · rango · O2 #2] esquivar (pool 3 · desv -2 · penal -2): [3,5,6] → 2 éxitos
   AZ9 · rango · O2 #2 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   AZ9 · rango · O2 #2 queda Expuesto
   → Impacto sobre AZ9 · rango · O2 #2: 120 neto (100 AG, 20 PS) [PS 350/440 · AG 0/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   AZ9 · rango · O2 #2 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · rango · O2 #2: +6 carga(s) de Fractura (6/6)
   AZ9 · rango · O2 #2 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · heavy · O2 #3 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,1,3,4,4,1,5]]
   [Defensa AZ9 · heavy · O2 #3] rebatir (pool 5 · penal -2): [3,6,6,4,4] → 4 éxitos
   Defensa rebatir de AZ9 · heavy · O2 #3 (4 vs 4): ataque anulado
   Futurista ataca a AZ9 · rango · O2 #4 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,1,3,4,4,1,5]]
   [Defensa AZ9 · rango · O2 #4] esquivar (pool 3 · desv -1 · penal -2): [4,3,3] → 1 éxito
   AZ9 · rango · O2 #4 esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre AZ9 · rango · O2 #4: 120 neto (120 AG, 0 PS) [PS 440/440 · AG 100/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   [EE] AZ9 · rango · O2 #4: +6 carga(s) de Fractura (6/6)
   AZ9 · rango · O2 #4 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista ataca a AZ9 · controlador · O2 #6 (AP, electrico, habilidad): 4 éxitos [dados(7): [6,1,3,4,4,1,5]]
   [Defensa AZ9 · controlador · O2 #6] esquivar (pool 2 · penal -2): [4,6] → 2 éxitos
   AZ9 · controlador · O2 #6 esquiva parcialmente (2 vs 4 → resta 2, entran 2)
   → Impacto sobre AZ9 · controlador · O2 #6: 120 neto (120 AG, 0 PS) [PS 396/396 · AG 100/240] | desglose: agravado bruto 150 [electrico] − RS(electrico) 30
   [EE] AZ9 · controlador · O2 #6: +6 carga(s) de Fractura (6/6)
   AZ9 · controlador · O2 #6 sufre Fractura (1 ciclo)
   Activación de EE: +30 electrico adicional
   Futurista: Marca Orbital detona sobre AZ9 · heavy · O2 #1, AZ9 · rango · O2 #2, AZ9 · heavy · O2 #3, AZ9 · rango · O2 #4, AZ9 · area · O2 #5, AZ9 · controlador · O2 #6
   Futurista recupera 15 AG
   Futurista +1 RC (1/10)
   Torreta de Hombro dispara a AZ9 · area · O2 #5: 35 eléctrico
   Prototipos de Robótica de Futurista: perfil 20/45/20
   Futurista ataca a AZ9 · area · O2 #5 (AP, electrico, habilidad): 4 éxitos [dados(7): [1,5,5,6,4,3,3]]
   [Defensa AZ9 · area · O2 #5] contraataque (pool 5 · penal -2): [3,1,3,3,1] → 0 éxitos
   → Impacto sobre AZ9 · area · O2 #5: 55 neto (55 AG, 0 PS) [PS 440/440 · AG 70/240] | desglose: critico bruto 85 [electrico] − RS(electrico) 30
   Futurista ataca con AS: −2 dados (7→5)
   Futurista ataca a AZ9 · area · O2 #5 (AS, contundente): 3 éxitos [dados(5): [1,6,6,2,6] · penal -2]
   [Defensa AZ9 · area · O2 #5] contraataque (pool 5 · penal -2): [3,1,1,6,4] → 2 éxitos
   AZ9 · area · O2 #5 contraataca parcialmente (2 vs 3 → resta 2, entran 1)
   AZ9 · area · O2 #5 queda Expuesto
   → Impacto sobre AZ9 · area · O2 #5: 50 neto (30 AG, 20 PS) [PS 420/440 · AG 0/240] | desglose: basico bruto 80 [contundente] − RS(contundente) 30
   AZ9 · area · O2 #5 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · area · O2 #5: +1 carga(s) de Fractura (1/6)
   Futurista gasta 1 RC en Termodinámica Aplicada (queda 0/10 RC)
   Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
   [Fin turno Futurista] PS 100/320 · AG 60/150 · RC 0/10 · TerrenoDif

── Turno — AZ9 · area · O2 #5 [AZ] · PS 420/440 · AG 48/240 · RC 4/12
   AZ9 · area · O2 #5 recupera 24 AG
   AZ9 · area · O2 #5 +4 RC (4/12)
   Tejedor gasta 1 RC en Movimiento Arácnido (queda 4/9 RC)
   AZ9 · area · O2 #5 ataca a Tejedor (AP, cortante): 4 éxitos [dados(7): [3,3,1,5,6,6,6]]
   [Defensa Tejedor] esquivar (pool 5 · prof +1 · penal -2): [3,1,2,3,1] → 1 éxito
   Tejedor esquiva parcialmente (1 vs 4 → resta 1, entran 3)
   → Impacto sobre Tejedor: 78 neto (0 AG, 78 PS) [PS 152/380 · AG 11/170] | desglose: agravado bruto 108 [cortante] − RS(cortante) 30
   → Acción Secundaria (AS):
   AZ9 · area · O2 #5 ataca con AS: −2 dados (7→5)
   AZ9 · area · O2 #5 ataca a Tejedor (AS, psiquico): 1 éxito [dados(5): [2,1,5,1,1] · desv -2 (targetting) · penal -2]
   Tejedor queda Expuesto
   → Impacto sobre Tejedor: 33 neto (11 AG, 22 PS) [PS 130/380 · AG 0/170] | desglose: basico bruto 43 [psiquico] − RS(psiquico) 10
   Tejedor recibe daño a PS estando expuesto: +17 AG
   [Fin turno AZ9 · area · O2 #5] PS 420/440 · AG 48/240 · RC 4/12 · Cargas: Fractura 1

── Turno — AZ9 · rango · O2 #2 [AZ] · PS 320/440 · AG 48/240 · RC 4/12
   AZ9 · rango · O2 #2 se levanta
   AZ9 · rango · O2 #2 recupera 24 AG
   AZ9 · rango · O2 #2 +4 RC (4/12)
   Reacción Deus Ex Machina: Futurista desactiva sobrecarga de armadura
   AZ9 · rango · O2 #2 dispara a distancia: 4 → 3 éxito(s) (−1)
   AZ9 · rango · O2 #2 ataca a Futurista (AP, perforante): 3 éxitos [dados(7): [5,2,2,5,6,1,4]]
   Futurista: una inmunidad consume el impacto (0 restantes)
   → Acción Secundaria (AS):
   AZ9 · rango · O2 #2 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O2 #2 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ9 · rango · O2 #2 ataca a Futurista (AS, cortante): 2 éxitos [dados(5): [2,5,3,6,6] · penal -2]
   → Impacto sobre Futurista: 55 neto (0 AG, 55 PS) [PS 45/320 · AG 60/150] | desglose: agravado bruto 135 [cortante] − RS(cortante) 80
   AZ9 · rango · O2 #2 se recupera de Fractura
   [Fin turno AZ9 · rango · O2 #2] PS 320/440 · AG 48/240 · RC 4/12

── Turno — Cronomante [PJ] · PS 275/320 · AG 26/170 · RC 5/14
   Cronomante recupera 17 AG
   Cronomante +2 RC (7/14)
   Cronomante gasta 1 RC en En Punto (queda 6/14 RC)
   En Punto: +2 contador de iniciativa a Futurista (4)
   Futurista cura 90 PS (En Punto (AP)) (135/320)
   Cronomante ataca a AZ9 · area · O2 #5 (AP, contundente): 4 éxitos [dados(7): [6,2,5,3,5,2,4]]
   [Defensa AZ9 · area · O2 #5] desviar (pool 5 · penal -2): [3,3,6,2,4] → 2 éxitos
   AZ9 · area · O2 #5 queda Expuesto
   → Impacto sobre AZ9 · area · O2 #5: 100 neto (28 AG, 72 PS) [PS 348/440 · AG 0/240] | desglose: critico bruto 130 [contundente] − RS(contundente) 30
   AZ9 · area · O2 #5 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · area · O2 #5: +3 carga(s) de Parálisis (3/6)
   Cronomante gasta 1 RC en Bucle de Época (reacción aliado) (queda 5/14 RC)
   Bucle de Época (Cronomante): repite el ataque de Cronomante conservando 4 éxitos
   Cronomante ataca a AZ9 · area · O2 #5 (AP, contundente): 4 éxitos [dados(7): [6,2,5,3,5,2,4] · desv -3 (targetting)]
   [Defensa AZ9 · area · O2 #5] desviar (pool 5 · penal -2): [1,4,3,3,6] → 2 éxitos
   AZ9 · area · O2 #5 queda Expuesto
   → Impacto sobre AZ9 · area · O2 #5: 100 neto (4 AG, 96 PS) [PS 252/440 · AG 0/240] | desglose: critico bruto 130 [contundente] − RS(contundente) 30
   AZ9 · area · O2 #5 recibe daño a PS estando expuesto: +24 AG
   [EE] AZ9 · area · O2 #5: +3 carga(s) de Parálisis (6/6)
   AZ9 · area · O2 #5 sufre Parálisis (1 ciclo) — inmovilizado y derribado
   [Fin turno Cronomante] PS 275/320 · AG 26/170 · RC 5/14 · TerrenoDif

── Turno — AZ9 · rango · O2 #4 [AZ] · PS 410/440 · AG 124/240 · RC 4/12
   AZ9 · rango · O2 #4 recupera 24 AG
   AZ9 · rango · O2 #4 +4 RC (4/12)
   AZ9 · rango · O2 #4 dispara a distancia: 3 → 2 éxito(s) (−1)
   AZ9 · rango · O2 #4 ataca a Múltiple (AP, fuego): 2 éxitos [dados(7): [3,5,1,4,1,2,4]]
   Forma Trinaria: una presencia de Múltiple cae (5 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   → Impacto sobre Múltiple: 61 neto (0 AG, 60 PS) [PS 43/350 · AG 16/190] | desglose: agravado bruto 81 [fuego] − RS(fuego) 20
   → Acción Secundaria (AS):
   AZ9 · rango · O2 #4 ataca con AS: −2 dados (7→5)
   AZ9 · rango · O2 #4 dispara a distancia: 5 → 4 éxito(s) (−1)
   AZ9 · rango · O2 #4 ataca a Múltiple (AS, quimico): 4 éxitos [dados(5): [4,6,5,5,4] · penal -2]
   Forma Trinaria: una presencia de Múltiple cae (4 restantes)
   Forma Trinaria: el golpe alcanza una copia de Múltiple y la destruye; dano limitado a 60
   Múltiple queda Moribundo
   → Impacto sobre Múltiple: 126 neto (0 AG, 60 PS) [PS -17/350 · AG 0/190] | desglose: critico bruto 146 [quimico] − RS(quimico) 20
   AZ9 · rango · O2 #4 se recupera de Fractura
   [Fin turno AZ9 · rango · O2 #4] PS 410/440 · AG 124/240 · RC 4/12

── Turno — AZ9 · heavy · O2 #1 [AZ] · PS 294/572 · AG 38/192 · RC 4/12
   AZ9 · heavy · O2 #1 recupera 19 AG
   AZ9 · heavy · O2 #1 +4 RC (4/12)
   AZ9 · heavy · O2 #1 ataca a Cronomante (AP, electrico): 6 éxitos [dados(7): [5,6,3,5,4,6,6]]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 4/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · heavy · O2 #1: repite defensa (2 → 2 éxitos vs 6)
   [Defensa Cronomante] bloquear (pool 2 · prof +1 · penal -2): [3,6] → 2 éxitos
   Cronomante bloquea parcialmente (2 vs 6 → resta 2, entran 4)
   Cronomante queda Expuesto
   → Impacto sobre Cronomante: 233 neto (6 AG, 227 PS) [PS 48/320 · AG 0/170] | desglose: critico bruto 243 [electrico] − RS(electrico) 10
   Cronomante recibe daño a PS estando expuesto: +17 AG
   → Acción Secundaria (AS):
   Cronomante gasta 1 RC en Fundición Temporal (reacción) (queda 3/14 RC)
   Cronomante paga 1 RC (Fundición Temporal): reacción sin AG
   AZ9 · heavy · O2 #1 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O2 #1 ataca a Cronomante (AS, psiquico): 3 éxitos [dados(5): [3,3,5,4,6] · desv -2 (targetting) · penal -2]
   [Defensa Cronomante] bloquear (pool 2 · prof +1 · penal -2): [4,6] → 3 éxitos
   Defensa bloquear de Cronomante (3 vs 3): ataque anulado
   Choque de FUE: Cronomante es derribado
   AZ9 · heavy · O2 #1 se recupera de Fractura
   [Fin turno AZ9 · heavy · O2 #1] PS 294/572 · AG 38/192 · RC 4/12

── Turno — AZ9 · heavy · O2 #3 [AZ] · PS 392/572 · AG 111/192 · RC 4/12
   AZ9 · heavy · O2 #3 recupera 19 AG
   AZ9 · heavy · O2 #3 +4 RC (4/12)
   AZ9 · heavy · O2 #3 ataca a Futurista (AP, quimico): 3 éxitos [dados(7): [5,2,1,4,2,1,4]]
   → Impacto sobre Futurista: 68 neto (0 AG, 68 PS) [PS 67/320 · AG 60/150] | desglose: agravado bruto 108 [quimico] − RS(quimico) 40
   → Acción Secundaria (AS):
   AZ9 · heavy · O2 #3 ataca con AS: −2 dados (7→5)
   AZ9 · heavy · O2 #3 ataca a Futurista (AS, psiquico): 4 éxitos [dados(5): [6,4,6,3,6] · penal -2]
   Futurista queda Expuesto
   Futurista queda Moribundo
   → Impacto sobre Futurista: 155 neto (60 AG, 95 PS) [PS -28/320 · AG 0/150] | desglose: critico bruto 195 [psiquico] − RS(psiquico) 40
   [Fin turno AZ9 · heavy · O2 #3] PS 392/572 · AG 111/192 · RC 4/12

── Turno — Tejedor [PJ] · PS 130/380 · AG 14/170 · RC 0/9
   Tejedor +2 RC por ataques recibidos (Vanguardia) (6/9)
   Tejedor recupera 17 AG
   Tejedor +1 RC (7/9)
   Tejedor gasta 6 RC en Trampa de Tarántula (queda 1/9 RC)
   [EE] AZ9 · controlador · O2 #6: +3 carga(s) de Parálisis (3/6)
   AZ9 · heavy · O2 #1 queda Expuesto
   [EE] AZ9 · heavy · O2 #1: +3 carga(s) de Parálisis (3/6)
   AZ9 · rango · O2 #2 queda Expuesto
   [EE] AZ9 · rango · O2 #2: +3 carga(s) de Parálisis (3/6)
   AZ9 · heavy · O2 #3 queda Expuesto
   [EE] AZ9 · heavy · O2 #3: +3 carga(s) de Parálisis (3/6)
   AZ9 · rango · O2 #4 queda Expuesto
   [EE] AZ9 · rango · O2 #4: +3 carga(s) de Parálisis (3/6)
   AZ9 · area · O2 #5 queda Expuesto
   [EE] AZ9 · area · O2 #5: +3 carga(s) de Parálisis (3/6)
   Trampa de Tarántula: 6 afectado(s), 180 contundente y Parálisis 3 a cada uno
   Tejedor compra AA AS (−20 AG, 14 AG)
   Tejedor gasta 1 RC en Arma Viscosa (queda 0/9 RC)
   Arma Viscosa: imbuir activo (+40 al siguiente ataque)
   [Fin turno Tejedor] PS 130/380 · AG 14/170 · RC 0/9 · TerrenoDif

── Turno — AZ9 · controlador · O2 #6 [AZ] · PS 186/396 · AG 104/240 · RC 4/12
   AZ9 · controlador · O2 #6 recupera 24 AG
   AZ9 · controlador · O2 #6 +4 RC (4/12)
   Cronomante gasta 1 RC en Fundición Temporal (reacción) (queda 2/14 RC)
   Cronomante paga 1 RC (Fundición Temporal): reacción sin AG
   AZ9 · controlador · O2 #6 ataca a Cronomante (AP, psiquico): 2 éxitos [dados(7): [2,3,3,6,3,4,2] · desv -1 (targetting)]
   Cronomante gasta 1 RC en Bucle de Época (reacción) (queda 1/14 RC)
   Reacción Bucle de Época de Cronomante ante AZ9 · controlador · O2 #6: repite defensa (1 → 2 éxitos vs 2)
   [Defensa Cronomante] bloquear (pool 2 · desv -1 · prof +1 · penal -2): [1,6] → 2 éxitos
   Defensa bloquear de Cronomante (2 vs 2): ataque anulado
   Choque de FUE: Cronomante es derribado
   → Acción Secundaria (AS):
   Cronomante gasta 1 RC en Fundición Temporal (reacción) (queda 0/14 RC)
   Cronomante paga 1 RC (Fundición Temporal): reacción sin AG
   AZ9 · controlador · O2 #6 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O2 #6 ataca a Cronomante (AS, contundente): 1 éxito [dados(5): [2,2,1,3,6] · desv -1 (targetting) · penal -2]
   [Defensa Cronomante] bloquear (pool 2 · desv -1 · prof +1 · penal -2): [5,5] → 3 éxitos
   Defensa bloquear de Cronomante (3 vs 1): ataque anulado
   → Acción Adicional (−20 AG):
   Cronomante reacciona con AG insuficiente (17/20 AG → −1 éxito, queda Expuesto)
   AZ9 · controlador · O2 #6 ataca con AS: −2 dados (7→5)
   AZ9 · controlador · O2 #6 ataca a Cronomante (AS, hielo): 1 éxito [dados(5): [3,3,3,4,2] · desv -1 (targetting) · penal -2]
   Cronomante reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa Cronomante] bloquear (pool 2 · desv -1 · prof +1 · penal -2 · penal -1 éxito): [5,2] → 1 éxito
   Defensa bloquear de Cronomante (1 vs 1): ataque anulado
   Choque de FUE: AZ9 · controlador · O2 #6 es derribado
   AZ9 · controlador · O2 #6 se recupera de Fractura
   [Fin turno AZ9 · controlador · O2 #6] PS 186/396 · AG 104/240 · RC 4/12 · Cargas: Parálisis 3

FIN CICLO 1
```

##### Ciclo 2

```text
Orden: AZ9 · area · O2 #5 (PS 126/440) → AZ9 · rango · O2 #2 (PS 218/440) → Cronomante (PS 48/320) → AZ9 · rango · O2 #4 (PS 404/440) → AZ9 · heavy · O2 #1 (PS 202/572) → AZ9 · heavy · O2 #3 (PS 373/572) → Tejedor (PS 130/380) → AZ9 · controlador · O2 #6 (PS 186/396)

── Turno — AZ9 · area · O2 #5 [AZ] · PS 126/440 · AG 24/240 · RC 10/12
   AZ9 · area · O2 #5 +2 RC por daño a PS (6/12)
   AZ9 · area · O2 #5 se levanta
   AZ9 · area · O2 #5 recupera 24 AG
   AZ9 · area · O2 #5 +4 RC (10/12)
   Tejedor reacciona con AG insuficiente (14/20 AG → −1 éxito, queda Expuesto)
   AZ9 · area · O2 #5 ataca a Tejedor (AP, cortante): 3 éxitos [dados(7): [5,2,3,2,4,1,4]]
   Tejedor reacción con AG insuficiente: 2 → 1 éxito (−1)
   [Defensa Tejedor] esquivar (pool 2 · penal -2 · penal -1 éxito): [5,4] → 1 éxito
   Tejedor esquiva parcialmente (1 vs 3 → resta 1, entran 2)
   Tejedor queda Moribundo
   → Impacto sobre Tejedor: 165 neto (0 AG, 165 PS) [PS -35/380 · AG 0/170] | desglose: critico bruto 195 [cortante] − RS(cortante) 30
   → Acción Secundaria (AS):
   AZ9 · area · O2 #5 ataca con AS: −2 dados (7→5)
   AZ9 · area · O2 #5 ataca a Cronomante (AS, contundente): 1 éxito [dados(5): [3,2,1,2,5] · penal -2]
   Cronomante queda Moribundo
   → Impacto sobre Cronomante: 120 neto (0 AG, 120 PS) [PS -72/320 · AG 0/170] | desglose: critico bruto 130 [contundente] − RS(contundente) 10
   AZ9 · area · O2 #5 se recupera de Parálisis
   [Fin turno AZ9 · area · O2 #5] PS 126/440 · AG 24/240 · RC 10/12 · Cargas: Fractura 1, Parálisis 3

FIN CICLO 2
```

**Fin de la oleada 2:** ganador Enemigo · 2 ciclos · PJ vivos 0/4 · Enemigos vivos 6/6.

### Resumen post-combate

| Clase | Estado | PS restante | AG restante | RC restante | Daño infligido | Daño recibido | Habilidades usadas | Reacciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tejedor | Caído | -35 / 380 | 0 / 170 | 0 / 9 | 2155 | 493 | Trampa de Tarántula<br>Rechazo Enredado<br>Arma Viscosa <br>(3 activaciones) | 8 |
| Múltiple | Caído | -17 / 350 | 0 / 190 | 8 / 8 | 1910 | 447 | Multiplicación <br>(2 activaciones) | 7 |
| Cronomante | Caído | -72 / 320 | 0 / 170 | 0 / 14 | 350 | 453 | Bucle de Época<br>En Punto <br>(7 activaciones) | 19 |
| Futurista | Caído | -28 / 320 | 0 / 150 | 0 / 10 | 1975 | 613 | Prototipos de Robótica<br>Termodinámica Aplicada<br>Infraestructura de Red<br>Defensas Adaptativas<br>Deus Ex Machina <br>(8 activaciones) | 4 |

**Bajas:** 4 PJ caído(s) de 4 · 6 enemigo(s) derrotado(s) de 12.

---

## Verificación automática

| Comprobación | Resultado |
| --- | --- |
| Batallas generadas | 8 / 8 |
| Slots de PJ | 30 / 30 |
| Clases con exactamente 2 apariciones | 15 / 15 |
| Variantes base cubiertas | 7 / 7 |
| AG llena al inicio (PJ y enemigos) | sí |
| RC = ceil(rcMax / 2) al inicio | sí |
| RS en múltiplos de 10 (perfil físico y no físico) | sí |
| Ciclos totales | 43 |
| Líneas de log completas | 4258 |
| Logs truncados | 0 |
| Tiradas de ataque con dados crudos | 535 |
| Desgloses de daño con − RS(tipo) | 307 |
| Incrementos [EE] registrados | 117 |
| Snapshots [Fin turno] | 267 |
| Cadenas obsoletas prohibidas | 4 / 4 |
| Valores no resueltos en el cuerpo | 0 |
| Tamaño del cuerpo (antes de esta tabla) | 371.7 KB |
| Fichero | `docs/logs_combate_15clases.md` |

**Estado:** VERIFICADO — todas las comprobaciones en verde.
<!-- verificacion: clases_ok=15; slots=30; variantes_ok=7; truncados=0; no_resueltos=0 -->
