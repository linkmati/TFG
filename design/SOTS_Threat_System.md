# Sistema de Amenaza SOTS v0.14

> **Fuentes:** `Tabla de Diseño SOTS.xlsx` (hojas `Amenaza 0.14`, `Calculadora AZ`, `BossSheet`, `Puntos de Clase (0.14)`, `Puntos de Clase con RC`), `Core book SOTS (0.14).md`, `SOTS_Combat_Mechanics.md §8` y `SOTS_System_Memory.md §6`.
>
> **Regla de vigencia:** para PS/AG/RES manda la hoja de diseño 0.14 sobre el corebook y sobre las tablas heredadas de 0.13. Las cifras de `SOTS_Combat_Mechanics.md §8.2` son de 0.13 y quedan sustituidas por la hoja 0.14.

---

## 1. Principio base: Ánima = Amenaza vencible

- Existen **20 niveles de Amenaza (AZ 1–20)**. **Ánima y nivel van parejos** (corebook l.5284–5286; `SOTS_System_Memory.md` l.52).
- La lectura de diseño es: **un PJ con Ánima X debería poder vencer una amenaza de AZ X en un enfrentamiento individual**. La AZ es un **listón de calibración**, no una garantía: mide la línea de stats esperada, no el resultado táctico.
- La AZ de una criatura **no** se obtiene promediando sus stats crudos (PS, AG y daño no comparten unidades). Se obtiene promediando los **tiers de AZ** a los que se acerca cada stat (§2).
- El Ánima se gana derrotando enemigos con poderes celestiales o visitando lugares impregnados de aura celestial (corebook l.2836–2838).
- Categorías desbloqueadas por Ánima (corebook l.2840–2849):

| Ánima | Categoría máxima |
| :---: | :--- |
| Base | Poderes categoría 1 |
| 4 | + Poderes categoría 2 |
| 9 | Cat. 1, 2 y 3 |
| 10 | Poderes nativos + atributos celestiales de la multiclase; + Cat. 1 y 2 multiclase |
| 16 | + Cat. 3 multiclase |
| 20 | Poder de Ascensión |

- Al subir de nivel se elige **+1 atributo** o **1 especialidad nueva**; el máximo de especialidades es **5** para cualquier personaje (corebook l.2856–2858).

### 1.1 Individual, grupo y jefes

- **1 vs 1:** AZ X es el par de un PJ de Ánima X. Es el uso primario de la tabla.
- **Grupo:** la hoja no define un presupuesto formal de encuentro por grupo. Lo que sí está escrito es que la **EXP es colectiva** y que el umbral para subir de nivel se **multiplica por el número de jugadores** (corebook l.2860–2862). La lectura conservadora es emparejar **una amenaza de AZ X por PJ**; no está escrito que un grupo de N deba enfrentarse a una única criatura de AZ N.
- **Jefes:** un boss da **50%** de la EXP necesaria para subir un nivel, un miniboss **25%** y un enemigo normal **10%** (corebook l.5287; `Calculadora AZ` columnas I/J/K). Es decir, **2 bosses, 4 minibosses o 10 enemigos normales** equivalen a un nivel. Además, al calcular su amenaza la **columna de salud (PS) cuenta la mitad** —solo PS, no AG— (corebook l.2482; §2.2.1), de modo que un boss de AZ X exige más stats que un enemigo normal de AZ X.

### 1.2 Escalado de jefes por grupo

> **Regla vigente — confirmada por el diseñador el 2026-11-04.** Sustituye por completo la regla anterior de «+100% por jugador extra». Coincide con el escalado intercalado de `BossSheet` y es el canon de este documento; el corebook 0.14 todavía no la recoge con esta forma (ver §7.13).

Un jefe se calibra **1 vs 1** contra la línea de stats de su AZ. Al añadir jugadores, escala en PS, AG y turnos **por tramos de dos jugadores**:

- **PS (HP):** `PS(N) = PS_base × (1 + FLOOR(N/2))`.
- **AG:** `AG(N) = AG_base × (1 + FLOOR(N/2))` — misma regla que PS.
- **Turnos:** `Turnos(N) = CEILING(N/2)`.

El multiplicador de stats sube al llegar a un número **par** de jugadores (2.º, 4.º, 6.º…) y se mantiene durante el impar siguiente. Los turnos, en cambio, suben en el **impar siguiente** al par (3.º, 5.º…), de modo que el jefe golpea más veces antes que más fuerte: con 2 jugadores sigue teniendo 1 turno, y el 3.º jugador le da el 2.º turno.

| Jugadores | PS | AG | Turnos |
| :---: | :---: | :---: | :---: |
| 1 | 100% PS_base | 100% AG_base | 1 |
| 2 | 200% PS_base | 200% AG_base | 1 |
| 3 | 200% PS_base | 200% AG_base | 2 |
| 4 | 300% PS_base | 300% AG_base | 2 |
| 5 | 300% PS_base | 300% AG_base | 3 |
| 6 | 400% PS_base | 400% AG_base | 3 |

**Ejemplo numérico — jefe de AZ 10** con la línea base de §3 (PS 380, AG 197):

| Jugadores | Fórmula PS/AG | PS | AG | Turnos |
| :---: | :---: | ---: | ---: | :---: |
| 1 | ×(1+FLOOR(1/2)) = ×1 | 380 | 197 | CEILING(0.5) = 1 |
| 2 | ×(1+FLOOR(2/2)) = ×2 | 760 | 394 | CEILING(1) = 1 |
| 3 | ×(1+FLOOR(3/2)) = ×2 | 760 | 394 | CEILING(1.5) = 2 |
| 4 | ×(1+FLOOR(4/2)) = ×3 | 1.140 | 591 | CEILING(2) = 2 |
| 5 | ×(1+FLOOR(5/2)) = ×3 | 1.140 | 591 | CEILING(2.5) = 3 |
| 6 | ×(1+FLOOR(6/2)) = ×4 | 1.520 | 788 | CEILING(3) = 3 |

Los turnos extra se resuelven como turnos naturales (reducen cargas y ganan AG); la recuperación de AG del jefe es el **10% de su AG total ya escalada** (corebook l.2487). El escalado es de **encuentro**: la AZ de referencia se fija con la línea base; si se recalcula la amenaza efectiva con §2.2, el promedio de tiers de PS/AG subirá.

**Fuentes históricas (sustituidas)** — se conservan solo como trazabilidad:

- **Corebook 0.14, l.2484–2487 (“Antagonistas (jefes)”):** +25% PS y +25% AG por jugador extra; +1 turno por jugador además del primero.
- **Corebook 0.14, l.6060 (patch 0.9.1):** PS +25% / AG +10% por jugador en jefes y minijefes.
- **Corebook 0.14, l.6088 (patch 0.8.6):** salud por jugador de +100% a +50%.
- **Regla anterior de este documento:** PS/AG × N y turnos = 1 + FLOOR(N/2). Queda sustituida por la tabla de arriba.
- **`BossSheet` (A1:AH3):** con `AD3` = número de jugadores, `C1`/`C4` = **PS/AG × (1 + FLOOR(jugadores/2))** y `AH3` = **turnos = CEILING(jugadores/2)** (1 turno con 1–2 jugadores, 2 con 3–4, 3 con 5–6). **Esta es la implementación que adopta el canon vigente.**

---

## 2. Cómo se calcula la AZ

### 2.1 La tabla maestra

La tabla vive en `Amenaza 0.14` filas 58–81 (y se repite en `Calculadora AZ` filas 1–34, extendida hasta AZ 30 como herramienta de escalado). Columnas:

| PS | AG | RS | DES | DAÑO | RC / turno | Atributos |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Puntos de Salud | Agilidad | Resistencia | Destreza/Técnica | Daño base | Resonancia Celestial pasiva | Media de atributos |

La tabla es la **referencia de stats por AZ**. El cálculo de la AZ de una criatura concreta es el inverso: dado su bloque de stats, buscar a qué AZ se parece cada uno y promediar.

### 2.2 Stats → AZ: la media de los valores más cercanos

Este es el bloque **“Por Stat”** de `Calculadora AZ` (A44:M46). El procedimiento exacto de la hoja es:

1. Para cada stat de la criatura, recorrer la columna correspondiente de la tabla (PS, AG, RS, DES, DAÑO, AT, RC).
2. Buscar la fila cuyo valor tabulado esté **más cerca en valor absoluto**:
   `INDEX($A$2:$A$34; MATCH(MIN(ABS(B2:B34-B46)); ABS(B2:B34-B46); 0))`.
   Eso devuelve la **AZ del tier más cercano** para ese stat, no el stat.
3. Repetir para los siete stats.
4. Promediar las AZ resultantes:
   `I45 = SUM(B45:G45)/7`.
5. Variante boss (implementación de la hoja): se resta a la media una fracción de la AZ de tier de PS y AG:
   `J45 = AVERAGE(B45:H45) - B45/2/8 - C45/2/8`
   (equivale a `AZ_boss = AVERAGE(7 tiers) − PS_AZ/16 − AG_AZ/16`). **Ojo:** el canon es **solo PS** (§2.2.1); la hoja resta también AG y queda como discrepancia conocida.

**Ejemplo numérico real** — fila 46 de `Calculadora AZ` (PS 400, AG 250, RS 260, DES 7, DAÑO 190, AT 36, RC 0):

| Stat | Valor del enemigo | Valor más cercano en la tabla | AZ del tier |
| :--- | :---: | :---: | :---: |
| PS | 400 | 400 (AZ 11) | **11** |
| AG | 250 | 253 (AZ 17; 245 en AZ 16 queda a 5) | **17** |
| RS | 260 | 260 (AZ 11) | **11** |
| DES | 7 | 7 (AZ 10; también 7 en AZ 11–12, MATCH toma la primera) | **10** |
| DAÑO | 190 | 180 (AZ 5; empata a distancia 10 con 200 de AZ 6, MATCH toma la primera) | **5** |
| AT | 36 | 36 (AZ 10) | **10** |
| RC | 0 | 0 (AZ 0.25) | **0.25** |

- Suma de PS a AT (las seis celdas que usa `I45`): `11 + 17 + 11 + 10 + 5 + 10 = 64`.
- **AZ resultante: `64 / 7 = 9.14`** (la hoja divide entre 7 aunque la suma B:G tiene seis stats; ver §7.1).
- Si se incluyera RC en la media (`SUM(B45:H45)/7`): `64.25 / 7 = 9.18`.
- Variante boss del mismo ejemplo: `AVERAGE(11;17;11;10;5;10;0.25) - 11/16 - 17/16 = 9.18 - 1.75 = 7.43`.

La lectura es la buscada: la línea del enemigo “vale” **AZ ~9**, aunque su PS por separado parezca AZ 11 y su daño solo AZ 5. El promedio de tiers evita que un único stat alto infle la amenaza.

#### 2.2.1 Variante boss: la mitad de vida (solo PS)

> **Canon — decisión del diseñador 2026-11-04.** Al calcular la AZ de un jefe, **solo la columna PS cuenta la mitad**. La columna AG **no** recibe descuento. Esta es la regla vigente del documento.

El corebook fija la regla en **l.2482**: «Al calcular la amenaza de un adversario, se tendrán en cuenta la mitad de puntos para la columna de salud, igual que se hace con los jefes.» La misma frase se aplica a los enemigos espejo, que se calculan «igual que se hace con los jefes»: al obtener la AZ de un jefe, **la columna PS no entra a peso completo, sino a la mitad**.

**Implementación de la hoja (discrepancia conocida).** La `Calculadora AZ` aplica el ajuste en `J45` (idéntica en `J41`) restando a la media una fracción de la AZ de tier de **PS y también de AG**:

$$
AZ_{boss}^{hoja} = AVERAGE(PS, AG, RS, DES, DA\tilde{N}O, AT, RC) - \frac{PS_{AZ}}{16} - \frac{AG_{AZ}}{16}
$$

donde `PS_AZ` y `AG_AZ` son las AZ de tier que devuelve el `INDEX/MATCH` de cada columna, no los PS/AG crudos. La hoja lo escribe literalmente como `=AVERAGE(B45:H45)-B45/2/8-C45/2/8`; no reduce el stat antes de buscar el tier, sino que descuenta una fracción del tier ya calculado.

El término `-AG_AZ/16` **no tiene respaldo en el corebook**. Queda como **discrepancia conocida resuelta a favor del texto**: el canon es **solo PS** y la hoja resta también AG (decisión 2026-11-04; ver §7.14). Mientras la hoja no se corrija, sus valores de AZ boss son sistemáticamente más bajos que el canon.

**Ejemplo (el mismo de arriba):** PS_AZ 11, AG_AZ 17, resto 11/10/5/10/0.25.

- AZ normal: `64 / 7 = 9.14`.
- AZ boss con la fórmula de la hoja: `9.18 − 11/16 − 17/16 = 9.18 − 0.6875 − 1.0625 = 7.43`. La base 9.18 (no 9.14) es `AVERAGE(B:H)`, que incluye RC en la media de 7 (§7.1).
- **Con el canon PS-solo el valor sería distinto:** la hoja descuenta además `AG_AZ/16 = 17/16`, así que el resultado canónico sería más alto que 7.43. No se recalcula aquí; el `9.14 → 7.43` se conserva como ejemplo de la implementación de la hoja, no del canon.

> **No confundir con el escalado.** Las menciones de «mitad» de l.2487, l.6060 y l.6088 afectan a los PS/AG del jefe según el número de jugadores —escalado de encuentro (§1.2)—, no al coste de amenaza.

### 2.3 Inverso: AZ → stats (“Por Amenaza”)

El bloque **“Por Amenaza”** (`Calculadora AZ` A40:M42) hace lo contrario: se introducen valores de AZ por stat y `INDEX(... MATCH(...))` devuelve PS, AG, RS, DES, DAÑO, AT y RC de la tabla. Es una **consulta**, no un cálculo de amenaza. Sus columnas de EXP usan otra fórmula (ver §7.2).

---

## 3. Tabla de 20 niveles (0.14)

Valores de `Amenaza 0.14` filas 59–81. La EXP total por nivel es `AZ × 100` (`Calculadora AZ` columna M), **regla vigente** (decisión 2026-11-04, §4); los porcentajes de enemigo salen de `I/J/K`.

| AZ | PS | AG | RS | DES | DAÑO | AT | RC/turno | EXP nivel | Enemigo 10% | Miniboss 25% | Boss 50% |
| :---: | ---: | ---: | ---: | :---: | ---: | :---: | :---: | ---: | ---: | ---: | ---: |
| **1** | 200 | 125 | 160 | 4 | 100 | 27 | 1 | 100 | 10 | 25 | 50 |
| **2** | 220 | 133 | 170 | 4 | 120 | 28 | 1 | 200 | 20 | 50 | 100 |
| **3** | 240 | 141 | 180 | 4 | 140 | 29 | 1 | 300 | 30 | 75 | 150 |
| **4** | 260 | 149 | 190 | 5 | 160 | 30 | 2 | 400 | 40 | 100 | 200 |
| **5** | 280 | 157 | 200 | 5 | 180 | 31 | 2 | 500 | 50 | 125 | 250 |
| **6** | 300 | 165 | 210 | 5 | 200 | 32 | 2 | 600 | 60 | 150 | 300 |
| **7** | 320 | 173 | 220 | 6 | 220 | 33 | 3 | 700 | 70 | 175 | 350 |
| **8** | 340 | 181 | 230 | 6 | 240 | 34 | 3 | 800 | 80 | 200 | 400 |
| **9** | 360 | 189 | 240 | 6 | 260 | 35 | 3 | 900 | 90 | 225 | 450 |
| **10** | 380 | 197 | 250 | 7 | 280 | 36 | 4 | 1000 | 100 | 250 | 500 |
| **11** | 400 | 205 | 260 | 7 | 300 | 37 | 4 | 1100 | 110 | 275 | 550 |
| **12** | 420 | 213 | 270 | 7 | 320 | 38 | 4 | 1200 | 120 | 300 | 600 |
| **13** | 440 | 221 | 280 | 8 | 340 | 39 | 5 | 1300 | 130 | 325 | 650 |
| **14** | 460 | 229 | 290 | 8 | 360 | 40 | 5 | 1400 | 140 | 350 | 700 |
| **15** | 480 | 237 | 300 | 8 | 380 | 41 | 5 | 1500 | 150 | 375 | 750 |
| **16** | 500 | 245 | 310 | 9 | 400 | 42 | 6 | 1600 | 160 | 400 | 800 |
| **17** | 520 | 253 | 320 | 9† | 420 | 43 | 6 | 1700 | 170 | 425 | 850 |
| **18** | 540 | 261 | 330 | 9† | 440 | 44 | 6 | 1800 | 180 | 450 | 900 |
| **19** | 560 | 269 | 340 | 9† | 460 | 45 | 6 | 1900 | 190 | 475 | 950 |
| **20** | 580 | 277 | 350 | 9† | 480 | 46 | 6 | 2000 | 200 | 500 | 1000 |

**Notas de la tabla**

- † `Amenaza 0.14` deja **DES vacío en AZ 17–20** (`E78:E81`). El último valor definido es **9** en AZ 16; no se rellena el hueco.
- Las AZ fraccionales **0.25 / 0.50 / 0.75** siguen en la hoja, pero están fuera del canon 0.14 (`SOTS_Combat_Mechanics.md §8.1`).
- `Calculadora AZ` extiende la tabla hasta **AZ 30**; el canon de juego son **20 niveles**.
- Nota de la hoja en `J74:J75`: el **techo de stats de jugador** se marca en **AZ 13** (“MAX jugador, salvo EVA y daño”) y “no hay más de 13 AZ, pero los enemigos de ese nivel pueden tener stats superiores”. No está integrado con los 20 niveles de Ánima; ver §7.9.

---

## 4. EXP

> **Canon vigente — decisión del diseñador 2026-11-04:** la EXP para subir de nivel es **AZ del nivel siguiente × 100** (ej.: para subir a AZ 5 se necesitan **500 EXP**). Cualquier otra cifra es histórica.

- **Coste total por nivel:** `AZ × 100` (`Calculadora AZ` columna M: 100, 200, …, 2000). **Vigente.** Ejemplos: AZ 1 → 100, AZ 5 → 500, AZ 20 → 2.000.
- **Reparto por enemigo:** bosses **50%**, minibosses **25%**, enemigos **10%** del total necesario para subir de nivel (corebook l.5287). En la hoja: `EXP Normie = M/10`, `EXP Elite = M/4`, `EXP Boss = M/2` (`Calculadora AZ` I/J/K).
- **Equivalencias:** 10 enemigos normales, 4 minibosses o 2 bosses por nivel.
- **Grupo:** la EXP es colectiva y las cifras requeridas se multiplican por el número de jugadores (corebook l.2860–2862).
- **Otras fuentes:** misiones, pistas de investigación y derrotar enemigos (corebook l.2864); el patch 0.14 refuerza **retos y eventos** para que la EXP no dependa solo del combate (corebook l.5288).
- **Histórico (no canon):** el texto del corebook dice “subir de nivel cuesta 50 EXP, +25% redondeado cada nivel” (l.2856) y su tabla lista la horquilla 200–2000 (l.2866–2888). Ambas se conservan solo como trazabilidad; la horquilla 200–2000 coincide numéricamente con `AZ × 100` para AZ 2–20, pero no se cita como canon. Ver §7.7.

---

## 5. Progresión por Ánima (PS/AG)

La hoja `Amenaza 0.14` construye las columnas de clase así:

- **PS base:** `50 + 50 · PS-pt` (`Puntos de Clase (0.14)` columna F).
- **PS extra por Ánima:** `2 · PS-pt + 2` (`Amenaza 0.14` C3, tomado de `Puntos de Clase con RC` columna B).
- **AG base:** `90 + 10 · AG-pt` (`Puntos de Clase (0.14)` columna H).
- **AG extra por Ánima:** `AG-pt + 2` (`Amenaza 0.14` C30, tomado de `Puntos de Clase con RC` columna D).
- **RS:** `30 · RS-pt` (`Puntos de Clase (0.14)` columna G).

Por tanto, con `n = Ánima`:

$$
PS(n) = PS_{base} + (2 \cdot PS\text{-}pt + 2)\cdot n
$$

$$
AG(n) = AG_{base} + (AG\text{-}pt + 2)\cdot n
$$

Y algebraicamente:

$$
PS(n) = (PS\text{-}pt + 1)(50 + 2n)
$$

La hoja usa las columnas de Ánima **1, 3, 5, 7, 9, 11, 13, 15, 17, 19 y 20**; la fórmula es lineal y permite cualquier `n`.

**Ejemplo real — Titán** (PS-pt 4, AG-pt 3, RS-pt 4):

- PS base `50 + 50·4 = 250`; extra `2·4 + 2 = 10` → `PS(n) = 250 + 10n`.
- AG base `90 + 10·3 = 120`; extra `3 + 2 = 5` → `AG(n) = 120 + 5n`.
- RS `30·4 = 120`.

**Ejemplo real — Lobo** (PS-pt 5, AG-pt 3, RS-pt 1):

- PS base `50 + 50·5 = 300`; extra `2·5 + 2 = 12` → `PS(n) = 300 + 12n`.
- AG base `90 + 10·3 = 120`; extra `3 + 2 = 5` → `AG(n) = 120 + 5n`.
- RS `30·1 = 30`.

| Ánima | Titán PS | Titán AG | Titán RS | Lobo PS | Lobo AG | Lobo RS |
| :---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 260 | 125 | 120 | 312 | 125 | 30 |
| 5 | 300 | 145 | 120 | 360 | 145 | 30 |
| 10 | 350 | 170 | 120 | 420 | 170 | 30 |
| 13 | 380 | 185 | 120 | 456 | 185 | 30 |
| 20 | 450 | 220 | 120 | 540 | 220 | 30 |

> Los valores de la tabla son aritmética directa de las fórmulas y constantes de la hoja; no se han inventado stats nuevos.

---

## 6. Regla de prioridad: tabla > corebook

Cuando el corebook y la hoja de diseño discrepen en **PS, AG o RES**, se usa la **hoja 0.14**:

1. `Puntos de Clase (0.14)` calcula **RS = 30 · RS-pt**.
2. El corebook (p. ej., Titán: “Resistencias: 160”, l.2922) y la pestaña `Puntos de Clase con RC` usan **40 · RS-pt**.
3. Por la regla de prioridad, este documento usa **30 · RS-pt** (Titán = 120, Lobo = 30) y marca la discrepancia en §7.5. No se mezclan ambos valores en una misma ficha.

En PS y AG no hay conflicto con los ejemplos del corebook: Titán “Salud: 250 de base” (l.2922) coincide con `50 + 50·4 = 250`, y las fórmulas de AG de la hoja son las que se documentan en §5.

---

## 7. Pendientes / WIP

1. **Divisor del promedio (`Calculadora AZ!I41` e `I45`):** suman `B:G` (seis stats: PS, AG, RS, DES, DAÑO, AT) pero dividen entre **7**. O se incluye RC (`SUM(B:H)/7`) o se divide entre 6. En el ejemplo real: 9.14 con la fórmula actual, 9.18 incluyendo RC.
2. **EXP duplicada en “Por Amenaza” (`Calculadora AZ!K41:M41`):** usa `J41*1200` y multiplicadores **1x/3x/6x**, incompatibles con la tabla principal (`AZ×100`) y con el canon 50/25/10 del corebook. Se ignora en este documento; prevalece la tabla principal.
3. **DES vacío en AZ 17–20 (`Amenaza 0.14!E78:E81`):** el último valor definido es 9 en AZ 16. Falta decidir si se mantiene 9 o se amplía la escala.
4. **Chamán inconsistente:** `Puntos de Clase (0.14)!B20 = 2` (PS-pt) frente a `Puntos de Clase con RC!B20 = 3`; `Amenaza 0.14` mezcla base de la primera pestaña y extra de la segunda, así que su fila de PS no cuadra.
5. **RS 30 vs 40:** `Puntos de Clase (0.14)` usa 30·pt; `Puntos de Clase con RC`, el corebook (Titán 160) y `SOTS_System_Memory.md §6` usan 40·pt. La regla de prioridad fija 30·pt, pero falta errata oficial.
6. **Notas de escalado `Amenaza 0.14!B83:F83`:** “+30 PS por AZ”, “+10 AG por AZ” y “+30 Daño por AZ” contradicen la tabla (+20 PS, +8 AG, +20 Daño por AZ). Aclarar si son para AZ 21+ o una nota antigua.
7. **Coste de nivel — cerrado (2026-11-04):** canon = `AZ × 100` (EXP para subir = AZ del nivel siguiente × 100; p. ej., AZ 5 → 500). El texto de 50 EXP +25% (l.2856) y la horquilla 200–2000 (l.2866–2888) quedan como histórico. Pendiente solo redactarlo así en el corebook.
8. **Tabla 0.13 en `SOTS_Combat_Mechanics.md §8.2`:** usa valores de 0.13 (AZ 1 = 220/127/165) que no coinciden con la hoja 0.14 (AZ 1 = 200/125/160). La hoja 0.14 la sustituye.
9. **Techo de jugador en AZ 13 (`Amenaza 0.14!J74:J75`):** “MAX jugador (salvo EVA y daño)” y “no hay más de 13 AZ, pero los enemigos de ese nivel pueden tener stats superiores”. No está reconciliado con los 20 niveles de Ánima; aclarar si el techo es de stats o de nivel.
10. **Escalado hasta AZ 30:** `Calculadora AZ` tiene filas hasta 30, pero el canon son 20 niveles. Decidir si 21–30 son solo herramienta para enemigos/PNJ.
11. **Modelo de crecimiento en `SOTS_System_Memory.md §6`:** expresa PS/AG con **ECs** (0, 1, 3, 5, 8, 11, 15, 19, 24, 30), mientras la hoja 0.14 usa **Ánima n** directa. La álgebra solo coincide si `n = ECs`, cosa que las columnas 1, 3, 5, 7… de la hoja no cumplen. Reconciliar.
12. **`BossSheet`:** es una calculadora de barras de AG/PS y RC por turno; no define EXP ni una AZ propia. Se usa solo como referencia de estructura de jefe.
13. **Escalado de jefes por grupo — cerrado (2026-11-04):** canon = `BossSheet` intercalado: `PS/AG × (1 + FLOOR(N/2))`, `Turnos = CEILING(N/2)` (§1.2). Sustituye la regla anterior de +100% por jugador extra y deja como histórico el +25%/+10% de l.2487 y l.6060 y el +100% → +50% de l.6088. Pendiente: redactarlo en el corebook.
14. **Mitad de vida en bosses — cerrado (2026-11-04):** canon = solo **PS** cuenta la mitad al calcular la AZ de un jefe (corebook l.2482). La `Calculadora AZ!J45`/`J41` resta además **AG** (`-B45/2/8-C45/2/8`); queda como **discrepancia conocida a favor del texto** (la hoja está pendiente de corregir). Las menciones de «mitad» de l.2487, l.6060 y l.6088 son de escalado por jugadores, no de coste de amenaza.

---

## 8. Fuentes y citas

- **Excel `Tabla de Diseño SOTS.xlsx`**
  - `Amenaza 0.14` A1:N52: progresión de PS/AG por clase y Ánima; A58:H81: tabla de AZ 0.25–20; J74:J75: notas de techo de jugador.
  - `Calculadora AZ` A1:M34: tabla maestra + EXP (`M = AZ×100`, canon vigente; `I/J/K` = 10/25/50%); A40:M42: “Por Amenaza”; A44:M46: “Por Stat” (media de tiers más cercanos; `I45` = AZ normal, `J45` = variante boss con `−PS_AZ/16 −AG_AZ/16`; la hoja resta AG de más —el canon es solo PS, §2.2.1).
  - `Puntos de Clase (0.14)` A1:K24: PS/AG/RS base y por punto.
  - `Puntos de Clase con RC` A1:K24: variante con RS 40·pt y PS-pt de Chamán distinto.
  - `BossSheet` A1:AH3: parámetros PLAY/AG/PS/RC y fórmulas de escalado (`C1`/`C4` = PS/AG × (1+FLOOR(jugadores/2)); `AH3` = turnos). **Es la regla de escalado vigente, §1.2.** A1:O25: barras de AG/PS y RC.
- **`Core book SOTS (0.14).md`**
  - l.2834: `# CRECIMIENTO DEL PERSONAJE`; l.2836–2838: fuente del Ánima; l.2840–2849: categorías por Ánima; l.2854: `### NIVELES Y EXPERIENCIA`; l.2856–2858: coste de nivel (histórico: el canon es `AZ × 100`, §4) y elección atributo/especialidad; l.2860–2862: EXP colectiva y umbral × jugadores; l.2864: fuentes de EXP; l.2866–2888: tabla de niveles.
  - l.2482: `#### Enemigos espejo` / cálculo de amenaza con **la mitad de puntos en la columna de salud (solo PS)**, «igual que se hace con los jefes». Canon vigente, §2.2.1.
  - l.2484–2487: `### Antagonistas (jefes)`; escalado de jefes por número de jugadores (+25% PS/AG, +1 turno por jugador extra). **Histórico: sustituido por §1.2.**
  - l.5282: `## EXPERIENCIA Y AMENAZA`; l.5284–5286: 20 niveles y Ánima/nivel parejos; l.5287: 50/25/10%; l.5288: retos y eventos.
  - l.6060: patch 0.9.1, PS +25%/AG +10% por jugador en jefes y minijefes (**histórico**); l.6088: patch 0.8.6, modificador de salud por jugador +100% → +50% (**histórico**).
  - l.6170–6172: `## AMENAZA`, cálculo modificado con nuevos PS promedio.
- **`SOTS_Combat_Mechanics.md`** §8.1–8.4: 20 niveles, tabla 0.13 no re-verificada, EXP porcentual y fórmula de promedio de tiers.
- **`SOTS_System_Memory.md`** §6 (l.49–64): Ánima/nivel, EXP 50/25/10 y crecimiento PS/AG por ECs.

Ver también: [[SOTS_Combat_Mechanics]] · [[SOTS_System_Memory]]
