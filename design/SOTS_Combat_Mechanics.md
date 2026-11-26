# Guía Integral de Combate y Mecánicas del Sistema — Sons of the Sky (SOTS v0.14 Beta)

Esta guía documenta el sistema de resolución, la economía de acciones, el equipo, los efectos de estado y las reglas de enfrentamiento de *Sons of the Sky* (SOTS) en su versión **Beta 0.14.0 (10/2026), "The Nostalgic Patch"**.

> **Base canónica:** *Core book SOTS (0.14)*, **PATCH: BETA 0.14.0 (10/2026)** (l.5254-5325) y capítulo de combate (l.750-886). El sistema de resolución por **éxitos** sustituye por completo a la suma de dados y a los hitos por margen de 0.13. Todo lo que el patch 0.14.0 no reescribe se conserva **marcado como 0.13 / no re-verificado** y se traslada a la sección **§10 Histórico 0.13**. No se añaden cifras que no estén en la fuente.

---

## 1. Sistema de Resolución por Éxitos (0.14)

### 1.1 Atributos (0.14)

El sistema usa exclusivamente **d6**. Cualquier prueba se fundamenta en uno de los Atributos principales: *Fuerza*, *Técnica* (antes *Destreza*), *Agilidad*, *Constitución*, *Mente*, *Percepción*, *Voluntad*, *Presencia* y *Poder*.

* **Cap de atributo: 9.**
* **Máximo inicial a nivel 1: 5.**
* **Mínimo: 3**, con la posibilidad de ganar **medio punto de atributo por cada punto que se baje de 3**.
* **Creación a nivel 1: 27 puntos de atributos**, repartidos entre los nueve atributos.
* **Progresión: 20 niveles.**
* **Técnica (TEC):** sustituye formalmente a *Destreza* para armas finas, puntería, desvíos y precisión.
* **Constitución (CON):** además de la resistencia biológica y física, se usa para sentidos corporales, la maniobra de *Resistir* y para **contrarrestar tiradas de Sigilo**, junto con Mente.
* **Agilidad (AGL):** determina el movimiento (§2.3) y es el atributo de las tiradas de **Sigilo**.

### 1.2 Tirada básica

* Se lanzan tantos **d6** como el nivel del Atributo involucrado.
* **Cada dado que muestre 4, 5 o 6 es 1 éxito.** El resto se descarta.
* En una **tirada de competición**, se comparan los éxitos del atacante y del defensor. La diferencia son los **hitos de impacto** (o de margen).
* **No se suman los dados.** La suma y los hitos por diferencia numérica quedan obsoletos (§10.1).

> **Fuente:** *Core book SOTS (0.14)*, l.764: «Para medir los hitos de una tirada, se cuentan los dados que hayan obtenido un 4 o más».

### 1.3 Tiers de daño por hitos de impacto (0.14)

| Hitos de impacto | Nivel de daño | Efecto |
| :---: | :--- | :--- |
| **≥ 1** | **Básico** | Se genera de forma fija al impactar. |
| **≥ 2** | **Agravado** | Se **suma** al daño Básico. |
| **≥ 4** | **Crítico** | Se **suma** al Básico y al Agravado. También se asegura atacando a un enemigo desprevenido, **Expuesto** o por la espalda. |

* **Ataque Cargado:** se gasta una **AS** o **20 AG** antes de tirar; si el ataque impacta, el umbral de Agravado se reduce a **1 hito**, por lo que siempre será **Básico + Agravado**.
* Los antiguos umbrales **1-5 / 6-11 / 12+** quedan obsoletos (§10.2).

### 1.4 Ventaja y Desventaja: rerolls (0.14)

* **Ventaja:** se **repite solo la tirada de los dados fallados** —los que quedan por debajo del umbral de éxito (**1-3** en el sistema de éxitos)—, no todos los dados ni un dado extra. Los éxitos ya obtenidos se conservan; los dados repetidos sustituyen a los fallados.
* **Desventaja:** se **repite la tirada** y se conserva el **peor** resultado.
* Esta regla **sustituye tanto al «dado extra» de 0.13** (lanzar un d6 adicional y descartar el peor) **como al «reroll genérico»** (repetir toda la tirada y conservar el mejor).
* **Ejemplo:** tiras **4 dados** y obtienes **2 fallos** (1-3) y **2 éxitos** (4-6); con ventaja repites **solo esos 2 dados fallados** y conservas los 2 éxitos.
* Varias ventajas o desventajas se cancelan entre sí **1 a 1**; las que sobren se aplican como rerolls acumulativos.

> **⚠ Nota de fuente (ventaja/desventaja).** La ficha de actualización 0.14 describe ventaja/desventaja como **rerolls**, no como dado extra. El texto de combate del corebook 0.14 (l.882) todavía conserva la redacción antigua («lanza un dado más y descarta el peor de tus dados / el mejor»). Se implementa aquí el criterio 0.14 (rerolls) y se deja constancia de la discrepancia para reconciliación editorial. La decisión de diseño (2026-11) precisa el criterio: en **ventaja** el reroll afecta **solo a los dados fallados**; la desventaja mantiene el espejo (reroll del peor resultado).

### 1.5 Proficiencia y penalización

* **Proficiencia:** suma **+1 éxito** al resultado final.
* **Penalización:** resta **1 éxito** al resultado final.
* Ambas se acumulan. (§ *Core book SOTS (0.14)*, l.886.)

### 1.6 Tiradas pasivas

La regla de pasivas de 0.13 (*Atributo × 2* estándar; *Atributo × 3* celestial/élite) no aparece recogida en el patch 0.14.0. Se conserva como referencia histórica en **§10.7** y **no se presenta como canon 0.14**.

---

## 2. Economía de Acciones y Ciclo de Combate

### 2.1 Iniciativa

El orden de combate se determina al inicio del primer ciclo mediante una tirada de **Voluntad**:

* El valor obtenido se mantiene durante todo el combate.
* En caso de empate, actúa primero quien tenga mayor puntuación base de Voluntad; si persiste, tiradas repetidas.
* **Ventaja por iniciativa superior:** todo personaje obtiene **ventaja (reroll)** en sus reacciones defensivas frente a atacantes con iniciativa inferior.
* **Ventaja gratis por iniciativa (0.13.4, vigente):** toda criatura que ataca a otra con **menor iniciativa** obtiene una **ventaja gratis** en el ataque. Solo se aplica a ataques realizados durante el propio turno del atacante.
* **Retrasar turno:** durante su fase, un personaje puede reducir de forma voluntaria y permanente su iniciativa (hasta un mínimo de su Voluntad negativa, sin solapar con otro combatiente) para actuar más tarde en los ciclos siguientes.
* **Voluntad Celestial:** otorga dos Acciones Principales naturales adicionales en el primer turno de combate.

### 2.2 Fases del Turno

Cada turno individual sigue una secuencia estricta de 5 pasos:

1. **Recuperación:** se regenera Aguante (AG), o Puntos de Salud (PS) si el personaje está estabilizado en el suelo.
2. **Estados:** se comprueba la expiración de los efectos activos. **Los contadores de carga no se reducen** (§6.1).
3. **Daño Ambiental y Continuo:** se aplica el daño derivado de áreas persistentes, venenos, quemaduras o agarres.
4. **Fase de Acciones:** ejecución de Acciones Principales, Secundarias y Adicionales.
5. **Ajuste de Iniciativa:** declaración opcional de retraso de iniciativa para el siguiente ciclo.

### 2.3 Movimiento y Tipos de Acciones (0.14)

La **Agilidad** determina el movimiento de un personaje:

* **Acción Principal (AP):** emplea el **100% de los dados** del Atributo. Movimiento de **AGL + 3 casillas**.
* **Acción Secundaria (AS):** emplea **2 dados menos que la principal** (o el 50% de dados redondeado hacia arriba). Movimiento de **AGL casillas**.
* **Ejemplo:** AGL 3 → movimiento **6/3**.
* **Sustituye** el movimiento fijo de 6/3 casillas de 0.13.
* **Agilidad Celestial:** otorga un **movimiento secundario gratuito por turno**. Además, los **éxitos adicionales en un esquive permiten mover más casillas**.
* **Sprint / Carrera:** cuesta **40 AG** y duplica el desplazamiento.

#### Acciones Adicionales (AA) vía Aguante (AG)

* **AP Extra:** **60 AG**.
* **AS Extra:** **20 AG**.
* **Sprint / Carrera:** **40 AG**.
* **Límite de AA por capacidad de carga:** el sistema de 0.13 (Carga Ligera 0–1 → 3 AA; Carga Media ≤ 50% → 2 AA; Carga Pesada > 50% → 1 AA) **no se ha re-verificado** contra los nuevos pesos de equipo 1/3/6/9 (§5). Se conserva como referencia en **§10.5**.

### 2.4 Reacciones y Contraataques

Las reacciones se ejecutan fuera del turno propio en respuesta a una provocación o ataque:

* **Prioridad obligatoria:** si el personaje aún conserva su Acción Secundaria (AS) del turno sin usar, **debe consumirla** para reaccionar.
* **Gasto de reacción:** una vez gastada la AS, el personaje dispone de su cuota de reacción por ciclo.
* **Reacción de Contraataque:** permite responder inmediatamente a un ataque cuerpo a cuerpo con un golpe propio, con un coste de **40 AG**.
* **Regla de no redundancia:** jamás se puede reaccionar más de una vez ante un mismo estímulo o ataque individual.

---

## 3. Maniobras de Ataque, Defensa y Posicionamiento

### 3.1 Resolución de Ataques

1. **Declaración:** el atacante designa objetivo y tipo de ataque.
2. **Opción defensiva:** el defensor elige entre defensa activa (Esquivar, Bloquear, Desviar, Resistir) o defensa Pasiva (si se conserva la regla de 0.13; ver §10.7).
3. **Tiradas:**
   * **Cuerpo a Cuerpo (CAC):** tirada enfrentada de **Técnica** (atacante vs. defensor). La diferencia positiva de éxitos del atacante equivale a sus **hitos de impacto**.
   * **Choque (empate CAC):** si ambos obtienen exactamente los mismos éxitos, se produce un Choque. Se resuelve con una tirada enfrentada inmediata de **Fuerza**. El perdedor sufre **Derribo**.
   * **Ataque a Distancia:** la dificultad depende del rango y de la distancia al objetivo. Un arma de **rango 6 pierde 1 éxito por cada casilla de distancia**; las de **rango 3 cuentan de 3 en 3** (§ *Core book SOTS (0.14)*, l.752). Los ataques a distancia solo pueden esquivarse, salvo que se tenga un escudo o una habilidad que permita bloquear/desviar.
   * **Ataques de Área:** los objetivos pueden esquivar si al hacerlo **salen de la zona de efecto**. En **áreas proyectadas**, el defensor puede bloquear si dispone de escudo. En **áreas invocadas**, una criatura voladora puede esquivar aunque no salga del área.

### 3.2 Maniobras Defensivas

> **Nota de canon:** bloqueos, esquives, desvíos y resistir pueden realizarse como **acción principal o secundaria**; la secundaria puede ser natural o costar **20 AG**.

* **Esquivar (Dodge):** tirada de **Agilidad (AGL)**. Variante del bloqueo; al tener éxito te desplazas **1 casilla** (imposible si no hay casilla libre). No requiere equipo y sirve contra ataques CAC y a distancia. Las áreas solo se esquivan si al hacerlo se abandona su zona de efecto. **Los éxitos adicionales permiten desplazarse más casillas** (0.14; el corebook no fija un ratio numérico en el patch). Sustituye la regla de 0.13 de «1 casilla adicional por cada 6 hitos».
* **Bloquear (Block):** tirada de **Fuerza (FUE)** (rework 0.13.4, vigente). Frena un ataque entrante. De base (arma o desarmado) solo bloquea ataques **CAC**; ciertos ataques no son bloqueables sin escudo (a distancia, de área). Al vencer, el defensor recibe el **daño de bloqueo** (el daño básico del ataque **convertido en contundente**); **bloquear con escudo ignora ese daño**.
* **Desviar / Parada (Parry):** tirada de **Técnica (TEC)**. Maniobra de precisión de alto riesgo:
  * *Si el defensor pierde la tirada:* la defensa se anula por completo y recibe el impacto pleno.
  * *Si el defensor gana la tirada:* el atacante ve repelido su golpe y pierde **5 AG por cada éxito de margen** que el defensor haya sacado por encima de su tirada. No sirve contra áreas y, sin escudo, tampoco contra ataques a distancia.
* **Resistir:** tirada de **Constitución (CON)**. Variante del desvío que anula el daño de un ataque entrante; se anula con un fallo y **al menos 1 éxito anula el daño**. Puede usarse contra **cualquier ataque que no sea un hechizo**, sin depender de armas.

### 3.3 Reglas de Escudos (0.14)

Los escudos se rigen por su **peso** y mantienen el principio de acumulación («todo lo anterior»):

| Peso | Capacidad |
| :---: | :--- |
| **1** | Bloqueo de **proyectiles**. |
| **3** | Bloqueo de **áreas proyectadas** + todo lo anterior. |
| **6** | **Proteger aliado** + todo lo anterior. |
| **9** | **30 RES al bloquear** + todo lo anterior. |

* Los escudos de 0.13 (pesos 1/3/5 y armadura pasiva +10 en pesos pares) quedan obsoletos (§10.5).

### 3.4 Flanqueo, Agarres y Colisiones

* **Ataque por la Espalda (Backstab):** atacar fuera de la zona de control frontal/lateral del objetivo convierte el ataque en **crítico**. El defensor puede usar una acción o reacción para defenderse (esquivar, bloquear, desviar o contraatacar), pero lo hace con **desventaja**; al finalizar la reacción puede girarse.
* **Retirada Táctica:** desengancharse del combate cuerpo a cuerpo exige consumir una acción (AP permite mover 2 casillas; AS permite mover 1 casilla) para evitar ataques de oportunidad.
* **Ataque de Oportunidad:** si una criatura abandona el rango cuerpo a cuerpo sin retirada táctica, el oponente puede gastar una reacción para golpearle. El personaje que huye debe superar una tirada de dificultad igual a **3 × su propia Agilidad**. Si sufre daño, su movimiento se interrumpe.
* **Agarres:** tirada de **Técnica** contra la reacción o tirada opuesta de Técnica/Agilidad del objetivo. Si se gana, se tira una **competición de Fuerza**; si se gana esta, el oponente queda agarrado con los **éxitos restantes**.
* **Lanzar a una criatura agarrada:** se usan los hitos restantes con **Retroceso X** (éxitos del agarre × 3). La criatura pierde el efecto Agarre.
* **Colisiones:** las maniobras de Fuerza/Constitución permiten inmovilizar, arrastrar o empujar oponentes contra elementos del escenario u otros enemigos, provocando daño contundente y derribos combinados.

---

## 4. Daño, Salud (PS), Aguante (AG) y Resonancia Celestial (RC)

### 4.1 Aplicación del daño

1. Se calculan los **hitos de impacto** por la diferencia de éxitos.
2. Se activan los tiers de daño de **§1.3** (Básico ≥ 1; Agravado ≥ 2; Crítico ≥ 4).
3. El daño se compara con el **blindaje y las resistencias** del objetivo (§9).
4. Si tras restar la resistencia el daño sigue siendo positivo, según su **tipo** dañará Aguante o Salud (§4.3).

* **Daño de bloqueo:** el daño básico del ataque convertido en **contundente**; se ignora si se bloquea con escudo.
* **Daño doble o mitad:** se calcula sobre el **daño entrante**, no sobre el daño bruto.
* **Daño imbuido:** primero debe superar blindaje/resistencias el daño nativo del arma; después se compara el daño imbuido con su resistencia respectiva, de forma separada.

### 4.2 Formas de Daño

Las **Formas de Daño** determinan las defensas posibles:

* **Físico:** la mayoría de ataques. Pueden esquivarse, bloquearse o desviarse.
* **Hechizo:** requiere una acción o reacción que implique una tirada de atributo para resistirse. Si el ataque supera la tirada defensiva, se aplican las resistencias pero no se contabiliza la distancia.
* **Área proyectada:** puede esquivarse saliendo de la zona o bloquearse con escudo; no puede desviarse.
* **Área invocada:** puede esquivarse saliendo del área o con un esquive especial si el personaje es volador; no puede bloquearse ni desviarse.
* **Imbuido:** acompaña a un ataque; para hacer efecto, primero debe realizarse daño del arma y después se compara el daño imbuido con su resistencia respectiva.

### 4.3 Tipos de Daño (tabla 0.14)

Según el tipo de daño, este hará su efecto sobre el **Aguante** o sobre la **Salud**. Los tipos que afectan al AG dañarán la salud una vez este se haya agotado.

| Tipo | AG | PS |
| :--- | :---: | :---: |
| Cortante | X | →1 |
| Perforante | X | →1 |
| Contundente | →1 | →2 |
| Fuego | X | →1 |
| Hielo | X | →1 |
| Eléctrico | →1 | →2 |
| Químico | X | →1 |
| Arcano | X | →1 |
| Psíquico | →1 | →2 |

> Tabla reproducida literalmente del *Core book SOTS (0.14)*, l.794-804. El corebook no desarrolla en el texto la conversión exacta de `→1`/`→2`; queda pendiente de aclaración editorial.

* La antigua tabla 0.13 (Cortante/Perforante/Fuego/Hielo/Químico/Arcano **directos a PS**; Contundente/Eléctrico/Psíquico **drenando AG primero**) queda obsoleta (§10.8).

### 4.4 PS y AG

El patch **0.14.0 no modifica** las fórmulas de Puntos de Salud ni de Aguante. Se conservan las fórmulas de creación de 0.13 recogidas en **§7** (modelo de 12 puntos), marcadas como **no re-verificadas** en 0.14.

* **PS:** Puntos de Salud.
* **AG:** Aguante; se regenera en la fase de Recuperación (§2.2), salvo efectos como *Cansancio* (§6.2).
* **Daño letal vs. no letal:** ver la tabla de tipos de daño (§4.3) y la aplicación tras resistencias (§4.1).

### 4.5 Resonancia Celestial (RC)

> **Catalización de Resonancia: ELIMINADA en 0.14.** La regla de 0.13.3 que permitía sacrificar 1 punto de RC Máximo para ganar 1 punto de RC disponible (conversión 1 a 1, sin coste de acción) **ya no es canon**. Se conserva documentada en **§10.3** solo como histórico.

* **Arranque de combate:** cada personaje inicia con una reserva activa de **RC = PODER** (base 0.13.3; el patch 0.14.0 no la contradice).
* **Regeneración de Especialista:** el arquetipo Especialista genera **1 RC pasivo por turno** al inicio de su fase (base 0.13.3; no re-verificado en 0.14).
* **Tabla de RC Máximo según Puntos y Poder (base 0.13.3):**

| Poder \ RC-pt | 1 pt | 2 pts | 3 pts | 4 pts | 5 pts | 6 pts |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Poder 1** | 2 | 3 | 4 | 5 | 7 | 9 |
| **Poder 2** | 3 | 4 | 5 | 7 | 9 | 11 |
| **Poder 3** | 4 | 5 | 7 | 9 | 11 | 13 |
| **Poder 4** | 5 | 7 | 9 | 11 | 13 | 15 |
| **Poder 5** | 7 | 9 | 11 | 13 | 15 | 18 |
| **Poder 6** | 9 | 11 | 13 | 15 | 18 | 21 |
| **Poder 7** | 11 | 13 | 15 | 18 | 21 | 24 |
| **Poder 8** | 13 | 15 | 18 | 21 | 24 | 27 |
| **Poder 9** | 15 | 18 | 21 | 24 | 27 | 30 |
| **Poder 10** | 18 | 21 | 24 | 27 | 30 | 33 |

### 4.6 Postura Expuesto

El corebook 0.14 dedica una sección propia a **POSTURA: EXPUESTO** (l.898). La descripción operativa de 0.13 (AG = 0 → sin movimiento, ataque, AA, reacción ni Evasión; todo ataque contra él es crítico automático) se conserva en **§10.9** a la espera de reconciliarse con el texto 0.14.

---

## 5. Equipamiento (0.14)

### 5.1 Pesos y tipos

* **Pesos cerrados:** **ligero (1)**, **medio (3)**, **pesado (6)**, **colosal (9)**.
* **No hay pesos intermedios** por motivos de balanceo.
* Para que las armas ligeras no queden por debajo, existe una **base de daño más sólida**; lo que ganan las categorías superiores son **rasgos** (como los escudos).
* **Los tipos de arma ya no van ligados al peso:** el **peso es el peso** y el **tipo es el comportamiento**.

### 5.2 Grados de arma (0.14)

| Peso del arma | Grados |
| :---: | :---: |
| **1** | **6 grados** |
| **3** | **7 grados** |
| **6** | **9 grados** |
| **9** | **12 grados** |

### 5.3 Armadura (0.14)

Para la armadura nativa y la armadura equipable se ha reducido en general cuánta RES se consigue, pero **invertir esos puntos en daño no físico otorga el doble**:

| Peso | RES |
| :---: | :---: |
| **1** | **20 RES** |
| **3** | **40 RES** |
| **6** | **70 RES** |
| **9** | **100 RES** |

* **Ejemplo:** una armadura Ligera que da 20 RES puede repartirse como:
  * 20 a un tipo físico, o
  * 40 a tipos no físicos, o
  * una combinación: 10 Perforante + 20 Arcano.

### 5.4 Escudos (0.14)

Ver **§3.3**. Los escudos mantienen un funcionamiento similar al de 0.13, pero con los pesos 1/3/6/9 y la nueva escala de protección.

### 5.5 Carga y límites de AA

Los límites de Acciones Adicionales por capacidad de carga de 0.13 (0–1 / ≤ 50% / > 50%) **no se han re-verificado** contra los pesos 1/3/6/9. Se conservan en **§10.5** como referencia, no como canon 0.14.

---

## 6. Efectos de Estado (0.14)

### 6.1 Reglas de acumulación y activación

1. **Contadores de carga: 6.** Cada aplicación exitosa de un efecto añade 1 punto al contador de la víctima.
2. **No se resisten.** Ya no existe la inmunidad por comparar el atributo de resistencia con la potencia del efecto.
3. **No decaen.** Los contadores **no se reducen cada turno**.
4. **Activación:** al llenarse los 6 contadores, el efecto se activa y **dura un ciclo** (hasta el final del primer turno del siguiente ciclo de la criatura afectada).
5. **No replicación:** los efectos **no pueden replicarse mientras están activos**; el contador debe vaciarse primero.
6. **Refuerzo de Efecto:** una habilidad con Refuerzo de Efecto solo se aplica si ya existía un efecto con **al menos una carga**. Si hay dos o más efectos presentes, se elige cuál reforzar.

> El sistema de 0.13 (3 cargas, detonación a 3, decaimiento de 1 por turno e inmunidad por atributo) queda **obsoleto** (§10.4).

### 6.2 Catálogo de Efectos de Estado (0.14)

* **Parálisis:** el objetivo queda inmovilizado y no puede realizar esquives.
* **Vulnerabilidad:** todas las instancias de daño que recibe la criatura afectada se incrementan en **20 puntos**.
* **Cansancio:** la criatura afectada **no tiene recuperación natural de AG** en su turno.
* **Marca:** reduce en **1** los hitos necesarios para efectuar **daño agravado y crítico** contra el objetivo mientras está marcado (Agravado a 1 hito; Crítico a 3 hitos).
* **Fractura:** nulifica **todas** las resistencias de la criatura afectada.
* **Rabia:** la criatura afectada debe usar sus acciones para atacar a la criatura más cercana o moverse en su dirección, consumiendo solo sus acciones naturales del turno, o una adicional secundaria si ya las hubiera gastado.
* **Aturdimiento:** el objetivo **no puede usar reacciones** de ningún tipo mientras esté afectado.
* **Terror:** el requisito para lograr éxitos con los dados se incrementa en **1** para la criatura afectada. Los éxitos solo se consiguen con **5 y 6**, o con **4, 5 y 6** en caso de ser un atributo celestial.
* **Debilidad:** el objetivo reduce **a la mitad** todo el daño neto de sus ataques.

> Catálogo y descripciones del *Core book SOTS (0.14)*, l.814-838. La agrupación por atributo de resistencia de 0.13 ya no aplica porque los efectos **no se resisten**.

### 6.3 Otros estados (no son «Efectos de Estado»)

Tienen particularidades propias y no necesariamente son negativos:

* **Derribo (en pie / en el suelo):** un personaje derribado tiene **desventaja en todas las tiradas de atributo** y los enemigos tienen **ventaja** contra él. En el suelo, el movimiento se reduce a **3 en AP y 1 en AS**. Ponerse en pie es una **acción secundaria**.
* **Inmovilizar:** reduce el movimiento a **0**.
* **Retroceso:** hace retroceder al objetivo tantas casillas como se especifique, en línea recta desde el punto de lanzamiento.
* **Arrastre:** atrae al objetivo hacia el atacante.
* **Deslizo:** mueve al objetivo hasta X casillas en cualquier dirección y trayectoria; es movimiento forzado.
* **Atrapar (Atrapado):** impide realizar ninguna acción salvo superar una tirada de dificultad acumulativa determinada. Se elimina al recibir daño.
* **Arrolla:** el ataque impacta a la siguiente criatura en línea recta tras el primer objetivo.
* **Protegido:** permite disparar desde cobertura sin coste de acción; los enemigos que ataquen desde esa dirección tienen **desventaja en Técnica**.
* **Intimidar:** causa *Retroceso 1* y aplica **desventaja** a la siguiente acción del objetivo.
* **Provocar:** el objetivo debe usar su siguiente turno para enfrentar al personaje que lo provocó.
* **Envenenar:** recibe X daño al principio del turno durante Y turnos.
* **Cegado:** penalización en todas las acciones que requieran componente visual.
* **Vuelo / Levitación:** evita terreno difícil y huecos/caídas; permite atacar y ser atacado por encima de personajes y objetos; no permite usar coberturas (estado Protegido); un personaje volador puede esquivar ataques de área invocada en cualquiera de las casillas afectadas.

---

## 7. Arquetipos, Puntos y Especialidades

### 7.1 Sistema de 12 Puntos de Arquetipo (modelo 0.13 — no re-verificado en 0.14)

> **⚠ Estado:** el patch 0.14.0 **no reescribe** el modelo de creación por 12 puntos ni la tabla de clases. Se conserva como referencia operativa de 0.13, pero los **efectos firma** de la tabla (*Herida*, *Confusión*, etc.) no coinciden con el catálogo de estados 0.14 (§6.2). Revisar antes de usar como canon 0.14.

Todas las clases se construyen con un presupuesto estricto de **12 puntos** repartidos entre cuatro ejes (valores de 1 a 6 por estadística):

* **PS-pt:** $\text{PS} = 50 + (50 \times \text{PS-pt})$ a Poder 1.
* **RS-pt:** $\text{RS} = 30 \times \text{RS-pt}$ a Poder 1. El total es un **pool** que se reparte entre tipos de daño: **1 punto de pool = 1 RS a daño físico = 2 RS a daño no físico** (el no-físico consume medio pool por punto de valor). Ejemplo canónico: pool **120** → **90 físico + 60 no-físico** (valor) = **90 + 30 = 120** de pool. *(Tabla de Diseño 0.14 manda sobre el corebook: el ×40 es un error, 33 % alto.)*
* **AG-pt:** $\text{AG} = 90 + (10 \times \text{AG-pt})$ a Poder 1.
* **RC-pt:** $\text{RC} = (\text{RC-pt} \times 2) + \text{Poder}$.

#### Tabla de clases (0.13)

| Clase | Arquetipo | PS-pt | RS-pt | AG-pt | RC-pt | Total | PS Base | RS Base | AG Base | RC Inicial | RC Máx | Efecto Firma |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Titán** | Vanguardia | 4 | 4 | 3 | 1 | **12** | 250 | 120 | 120 | 3 | 12 | Aturdimiento |
| **Destructor** | Vanguardia | 4 | 6 | 1 | 1 | **12** | 250 | 180 | 100 | 3 | 12 | Herida |
| **Custodio** | Vanguardia | 2 | 2 | 6 | 2 | **12** | 150 | 60 | 150 | 5 | 14 | Cansancio |
| **Guardián** | Vanguardia | 3 | 3 | 3 | 3 | **12** | 200 | 90 | 120 | 7 | 16 | Debilidad |
| **Aberrante** | Vanguardia | 6 | 3 | 1 | 2 | **12** | 350 | 90 | 100 | 5 | 14 | Fractura |
| **Fénix** | Vanguardia | 4 | 3 | 1 | 4 | **12** | 250 | 90 | 100 | 9 | 18 | Confusión |
| **Arquitecto** | Especialista | 3 | 4 | 2 | 3 | **12** | 200 | 120 | 110 | 7 | 16 | Terreno / Cansancio |
| **Segador** | Especialista | 2 | 1 | 3 | 6 | **12** | 150 | 30 | 120 | 13 | 22 | Almas / Terror |
| **Cazador** | Duelista | 3 | 3 | 5 | 1 | **12** | 200 | 90 | 140 | 3 | 12 | Marca |
| **Nocturno** | Duelista | 3 | 3 | 2 | 4 | **12** | 200 | 90 | 110 | 9 | 18 | Terror |
| **Velocista** | Duelista | 3 | 2 | 6 | 1 | **12** | 200 | 60 | 150 | 3 | 12 | Evasión / Combos |
| **Tejedor / Arácnido** | Duelista | 2 | 3 | 5 | 2 | **12** | 150 | 90 | 140 | 5 | 14 | Parálisis |
| **Lobo** | Duelista | 5 | 1 | 3 | 3 | **12** | 300 | 30 | 120 | 7 | 16 | Herida |
| **Eléctrico** | Duelista | 3 | 2 | 3 | 4 | **12** | 200 | 60 | 120 | 9 | 18 | Aturdimiento |
| **Futurista** | Duelista | 2 | 5 | 3 | 2 | **12** | 150 | 150 | 120 | 5 | 14 | Fractura |
| **Múltiple** | Duelista | 3 | 4 | 4 | 1 | **12** | 200 | 120 | 130 | 3 | 12 | Clones |
| **Forja** | Vanguardia | 3 | 1 | 3 | 5 | **12** | 200 | 30 | 120 | 11 | 20 | Armas Modulares |
| **Psiónico** | Especialista | 1 | 2 | 3 | 6 | **12** | 100 | 60 | 120 | 13 | 22 | Confusión |
| **Chamán** | Especialista | 2 | 2 | 4 | 4 | **12** | 150 | 60 | 130 | 7 | 16 | Invocación Aliada |
| **Cronomante** | Especialista | 1 | 1 | 5 | 5 | **12** | 100 | 30 | 140 | 11 | 20 | Parálisis |
| **Cósmico** | Especialista | 2 | 3 | 2 | 5 | **12** | 150 | 90 | 110 | 11 | 20 | Debilidad |
| **Ilusionista** | Especialista | 2 | 3 | 4 | 3 | **12** | 150 | 90 | 130 | 7 | 16 | Marca |

### 7.2 Modelo de creación por compra de puntos (0.13 — no re-verificado)

Para crear o personalizar personajes a **Poder 6** sin clases predeterminadas:

* **Puntos iniciales gratuitos:** 2 en PS, 2 en AG y 2 en RS (6 puntos de partida).
* **Puntos adicionales libres:** **6 puntos**.
* **Tope máximo por estadística:** **6 puntos**.

| Nivel de inversión | PS <br>`(+75/punto)` | AG <br>`(+25/punto)` | RS <br>`(+30/punto)` | Perfil |
| :---: | :---: | :---: | :---: | :--- |
| **2 Puntos (Base)** | **150** | **120** | **60** | Mínimo / vulnerable |
| **3 Puntos** | **225** | **145** | **90** | Ligero |
| **4 Puntos** | **300** | **170** | **120** | Estándar equilibrado a Poder 6 |
| **6 Puntos (Tope)** | **450** | **220** | **180** | Especialista máximo |

### 7.3 Especialidades (0.14)

* Se consiguen al llegar a los niveles **1, 4, 8, 12 y 16**.
* Se dividen en **Básicas** y **Avanzadas**:
  * **Básicas:** las que puedes elegir al crear el personaje.
  * **Avanzadas:** se desbloquean a partir del nivel en que ya puedes coger la segunda.

---

## 8. Amenaza (AZ) y Experiencia (0.14)

### 8.1 Niveles de Amenaza

* Existen **20 niveles de Amenaza** (AZ **1 a 20**), como originalmente.
* **Ánima y nivel van parejos.**
* Los antiguos niveles fraccionales **0.25 / 0.50 / 0.75** quedan fuera del canon 0.14 y se conservan en **§10.6**.

### 8.2 Tabla maestra por nivel de Amenaza

> **Nota:** la estructura de **20 niveles** es canon 0.14. Las columnas numéricas de PS/AG/RS/Atributos proceden de la tabla de 0.13 y **no se han re-verificado** contra la *Tabla de Diseño SOTS* enlazada por el patch. Las columnas **EXP** son del modelo absoluto de 0.13 y quedan **obsoletas** por el nuevo cálculo porcentual (§8.3).

| AZ | PS | AG | RS | DES / TEC | Daño Base | Atributos Media | RC / turno | EXP 0.13 (obsoleta) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **1** | 220 | 127 | 165 | 3 | 100 | 14 | 1 | 25 / 50 / 100 |
| **2** | 252 | 138 | 180 | 3 | 120 | 16 | 1 | 50 / 100 / 200 |
| **3** | 291 | 148 | 195 | 4 | 140 | 18 | 1 | 75 / 150 / 300 |
| **4** | 330 | 164 | 210 | 4 | 160 | 20 | 2 | 100 / 200 / 400 |
| **5** | 375 | 179 | 225 | 5 | 180 | 23 | 2 | 125 / 250 / 500 |
| **6** | 421 | 200 | 240 | 5 | 200 | 25 | 2 | 150 / 300 / 600 |
| **7** | 474 | 221 | 255 | 6 | 220 | 27 | 3 | 175 / 350 / 700 |
| **8** | 526 | 247 | 270 | 6 | 240 | 29 | 3 | 200 / 400 / 800 |
| **9** | 586 | 278 | 285 | 6 | 260 | 31 | 3 | 225 / 450 / 900 |
| **10** | 652 | 294 | 300 | 6 | 280 | 33 | 4 | 250 / 500 / 1000 |
| **11** | 702 | 307 | 325 | 7 | 300 | 36 | 4 | 275 / 550 / 1100 |
| **12** | 752 | 321 | 350 | 7 | 320 | 38 | 4 | 300 / 600 / 1200 |
| **13** | 802 | 334 | 375 | 7 | 340 | 40 | 5 | 325 / 650 / 1300 |
| **14** | 852 | 348 | 400 | 8 | 360 | 42 | 5 | 350 / 700 / 1400 |
| **15** | 902 | 361 | 425 | 8 | 380 | 44 | 5 | 375 / 750 / 1500 |
| **16** | 952 | 375 | 450 | 8 | 400 | 46 | 6 | 400 / 800 / 1600 |
| **17** | 1002 | 388 | 475 | 9 | 420 | 48 | 6 | 425 / 850 / 1700 |
| **18** | 1052 | 402 | 500 | 9 | 440 | 50 | 6 | 450 / 900 / 1800 |
| **19** | 1102 | 415 | 525 | 9 | 460 | 52 | 6 | 475 / 950 / 1900 |
| **20** | 1100 | 429 | 550 | 10 | 480 | 55 | 6 | 500 / 1000 / 2000 |

* La columna **EXP 0.13 (obsoleta)** muestra *Estándar / Élite / Boss* del modelo antiguo ($\text{AZ} \times 25$, $\times 50$, $\times 100$).
* **Daño Base** se conserva como referencia numérica de 0.13; en 0.14 el daño se expresa en los tiers Básico/Agravado/Crítico de **§1.3**.

### 8.3 Experiencia (0.14)

La EXP que otorgan los enemigos se calcula como **porcentaje del total necesario para subir de nivel**:

| Tipo de enemigo | % del total para subir de nivel |
| :--- | :---: |
| **Boss** | **50%** |
| **Miniboss** | **25%** |
| **Enemigo** | **10%** |

* El diseño busca **reforzar los retos y eventos** que también dan EXP, para que la progresión no dependa solo del combate.
* Los antiguos multiplicadores absolutos (**AZ × 25 / × 50 / × 100**) quedan **obsoletos** (§10.6).

### 8.4 Cálculo de la Amenaza real de una criatura (fórmula 0.13)

Cuando un enemigo no usa valores pregenerados, su Amenaza se calcula como el promedio de sus componentes:

$$\text{Amenaza Final} = \frac{\text{Tier(PS)} + \text{Tier(AG)} + \text{Tier(RS)} + \text{Tier(TEC)} + \text{Tier(DAÑO)} + \text{Tier(AT)} + \text{Tier(RC)}}{7}$$

> Fórmula de 0.13, **no re-verificada** en 0.14. Se conserva como referencia.

---

## 9. Jefes, Resistencias y Blindaje

### 9.1 Blindaje y resistencias (0.14)

* La **armadura nativa y equipable** otorga **20 / 40 / 70 / 100 RES** según peso **1 / 3 / 6 / 9** (§5.3).
* **Invertir en daño no físico otorga el doble**: 20 RES de armadura ligera pueden ser 20 a un físico, 40 a no físicos, o una combinación (p. ej., 10 Perforante + 20 Arcano).
* **RS de clase (pool de 30/pt):** la RS de clase se reparte con la misma regla: **30 RS por RS-pt** de pool y **1 de pool = 1 RS físico = 2 RS no físico** (el no-físico consume medio pool por punto de valor).
  * *Ejemplo canónico (diseñador):* pool **120** → **90 físico + 60 no-físico** (valor) = **90 + 30 = 120** de pool.
  * *Ejemplo Destructor (RS-pt 6 = 180 RS de pool):* 180 a físico, 360 a no físico, o mezcla (p. ej. 90 físico + 180 arcano = 90 + 90 = 180 de pool).
  * *Ejemplo Guardián (RS-pt 3 = 90 RS de pool):* 90 a físico, 180 a no físico, o mezcla (p. ej. 30 físico + 120 arcano = 30 + 60 = 90 de pool).
* El daño se compara con el blindaje y las resistencias **después** de calcular los tiers; si queda daño positivo, se aplica a AG o PS según el tipo (§4.3).
* El reparto de RS por puntos de arquetipo de 0.13 (30 RS por punto) se **reinstaura** como **pool de 30/pt con doble a no físico**; la lista fija de 9 categorías y sus ejemplos quedan como referencia histórica en **§10.5**.

### 9.2 Estructura de Jefes (0.13, no contradicha por 0.14)

1. **Barras múltiples de AG y PS:** un Boss posee barras de AG segmentadas (habitualmente **40% a 60%** de su capacidad total por fase) y regenera AG al inicio de cada ciclo.
2. **Reserva Celestial por turno:** a partir de AZ 1, los Bosses generan entre **1 y 6 puntos de RC por turno** de forma pasiva para alimentar sus técnicas de fase.
3. **Múltiples formas de daño:** cobertura combinada de tipos (físico + elemental + psíquico/arcano) para castigar tanto el Aguante como la Salud directa.

---

## 10. Histórico 0.13 (obsoleto)

> Esta sección conserva las reglas sustituidas por 0.14 para trazabilidad. **No usar como canon actual.**

### 10.1 Resolución por suma de dados (0.13)

* Se lanzaban tantos **d6** como el nivel del Atributo y se **sumaban todos** los dados. Ejemplo: *Técnica 4* → 4d6, rango posible 4-24.
* **Hitos** = Tirada del atacante − Tirada del defensor (o Dificultad).
* Si el resultado era **≤ 0**, la acción fracasaba. Si era **≥ 1**, tenía éxito con esa cantidad de hitos, que determinaban daño, empuje o severidad.
* **Ventaja:** lanzar un d6 adicional y descartar el valor más bajo.
* **Desventaja:** lanzar un d6 adicional y descartar el valor más alto.
* Varias ventajas/desventajas se cancelaban 1 a 1.
* **Sustituido por:** éxito con 4+ y comparación de éxitos (§1.2).

### 10.2 Umbrales de daño (0.13)

* **Básico:** **1 a 5 hitos**.
* **Agravado:** **6 a 11 hitos**; se sumaba al Básico.
* **Crítico:** **12+ hitos**, ataque por la espalda o contra objetivo *Expuesto*; se sumaba a Básico y Agravado.
* **Ataque Cargado:** 20 AG; si impactaba, el Agravado se reducía a **1 hito**.
* **Marca (0.13):** reducía los umbrales en **3 hitos** (Agravado a **3**; Crítico a **9**).
* **Sustituido por:** tiers **1 / 2 / 4** (§1.3).

### 10.3 Catalización de Resonancia (0.13.3) — ELIMINADA en 0.14

* Cualquier personaje podía sacrificar en su turno (**sin coste de acción**) **1 punto de su RC Máximo** para ganar inmediatamente **1 punto de RC disponible** (conversión **1 a 1**).
* El RC Máximo quedaba disminuido hasta completar un **descanso largo**.
* Era una habilidad **universal** de todos los arquetipos.
* **Estado en 0.14: ELIMINADA.** No se usa.

### 10.4 Efectos de Estado (0.13)

* **Acumulación:** cada aplicación añadía **1 punto** al contador.
* **Detonación:** el efecto se activaba al alcanzar **3 puntos**.
* **Decaimiento:** al inicio de cada turno el contador se reducía en **1**.
* Mientras un efecto estaba activo, **no podía acumularse de nuevo** hasta que expirara.
* **Inmunidad por atributo:** si el atributo de resistencia de la víctima era estrictamente mayor que la potencia del efecto (p. ej., *Herida 3* vs. *Constitución 4*), la acumulación se ignoraba.
* **Catálogo 0.13:**
  * **Herida:** cada vez que el objetivo gastaba o perdía AG, sufría daño directo a PS igual a la mitad de esa cantidad.
  * **Parálisis:** Evasión a 0; movimiento a la mitad; imposible esquivar.
  * **Cansancio:** regeneración de AG topada en **1** por turno.
  * **Marca:** umbrales de Agravado/Crítico reducidos en 3 hitos.
  * **Fractura:** todas las resistencias físicas y elementales a **0**.
  * **Confusión:** al infligir daño, rebote a sí mismo del **50%** del total causado.
  * **Aturdimiento:** Reacciones y AA costaban el **doble** de AG.
  * **Terror:** en todas las tiradas, los dados **1, 2 y 3** se descartaban de la suma.
  * **Debilidad:** daño neto saliente reducido a la mitad.
* **Sustituido por:** 6 cargas, sin resistencia, sin decaimiento, efecto de 1 ciclo (§6).

### 10.5 Equipo y resistencias (0.13)

* **Escudos:** Ligero (Peso 1) → bloqueo de proyectiles; Mediano (Peso 3) → áreas proyectadas + proyectiles; Grande/Torre (Peso 5) → proteger aliados.
* **Armadura pasiva de escudo:** +10 de resistencia plana en los pesos pares (2, 4 y 6).
* **Resistencias por arquetipo:** 30 RS por punto, repartidas entre 9 categorías (Contundente, Perforante, Cortante, Fuego, Hielo, Eléctrico, Químico/Atómico, Arcano/Espiritual, Psíquico).
  * *Ejemplo Destructor (6 puntos = 180 RS):* 30 Contundente, 30 Perforante, 30 Cortante, 25 Fuego, 25 Hielo, 20 Eléctrico, 10 Químico, 5 Arcano, 5 Psíquico.
  * *Ejemplo Guardián (3 puntos = 90 RS):* 10 Contundente, 10 Perforante, 10 Cortante, 15 Fuego, 15 Hielo, 15 Eléctrico, 15 Arcano.
  * *Aviso de contabilidad:* estas listas son **anteriores** al pool con doble a no físico; sus valores faciales no cuadran con el coste actual (Destructor: 90 físico + 90 no-físico = 90 + 45 = **135** de pool, no 180; Guardián: 30 físico + 60 no-físico = 30 + 30 = **60** de pool, no 90). Se conservan solo como referencia histórica.
* **Límite de AA por carga:** Carga Ligera (0–1) → máx. **3 AA**; Carga Media (hasta 50% de capacidad) → máx. **2 AA**; Carga Pesada (> 50%) → máx. **1 AA**.
* **Estado:** el **pool de 30 RS/pt** se reinstaura con **doble a no físico** (ver §5.3 y la fórmula de RS-pt); lo obsoleto es la **lista fija de 9 categorías**. Pesos 1/3/6/9, armadura 20/40/70/100 y escudos por peso siguen vigentes (§5, §3.3, §9.1).

### 10.6 Experiencia y AZ fraccional (0.13)

* **EXP Estándar** = AZ × 25.
* **EXP Élite** = AZ × 50.
* **EXP Boss / Jefe** = AZ × 100.

| AZ | PS | AG | RS | DES / TEC | Daño Base | Atributos Media | RC / turno | EXP Est. | EXP Élite | EXP Boss |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0.25** | 20 | 20 | 40 | 1 | 50 | 8 | 0 | 5 | 10 | 15 |
| **0.50** | 60 | 40 | 83 | 2 | 70 | 10 | 0 | 10 | 20 | 30 |
| **0.75** | 165 | 95 | 124 | 2 | 90 | 12 | 0 | 15 | 30 | 50 |

* **Sustituido por:** 20 niveles de Amenaza (1-20) y EXP como porcentaje del total para subir de nivel (§8).

### 10.7 Tiradas pasivas (0.13)

* **Pasiva estándar:** $\text{Nivel de Atributo} \times 2$.
* **Pasiva celestial / élite:** $\text{Nivel de Atributo} \times 3$.
* Se usaban cuando el personaje era sorprendido, estaba incapacitado o decidía no gastar reacciones activas para reservar Aguante.
* **Estado en 0.14:** no recogidas en el patch; **no se presentan como canon**.

### 10.8 Tipos de daño directos a PS (0.13)

* **Directo a PS (ignoraba AG):** Cortante, Perforante, Fuego, Hielo, Químico/Atómico, Arcano/Espiritual.
* **Drenaba AG primero:** Contundente, Eléctrico, Psíquico. Solo al agotarse el AG el remanente impactaba en PS.
* **Sustituido por:** la tabla de tipos de daño 0.14 (§4.3).

### 10.9 La condición «Expuesto» (0.13)

* Al caer el AG a **0**, la criatura entraba en estado **Expuesto**.
* No podía desplazarse, atacar, realizar AA, reaccionar ni beneficiarse de Evasión.
* **Todos los ataques contra una criatura Expuesta eran Impactos Críticos automáticos.**
* Con menos de **20 AG**, el personaje ganaba un pulso de recuperación tras recibir daño para evitar el bloqueo infinito.
* **Estado en 0.14:** existe una sección **POSTURA: EXPUESTO** (corebook l.898) pendiente de reconciliar con esta descripción.

---

## 11. Registro de Cambios del Corebook

### 11.1 Parche 0.13.3 (07/2026)

* **CON** pasa a usarse para **sentidos** (compensar con **MEN**).
* **DES se renombra a TEC (Técnica)**.
* **Catalización de Resonancia** pasa a ser habilidad de **todos** los arquetipos (sacrificar RC Máximo por RC disponible 1-1, sin acción, en tu turno; el máximo baja hasta un descanso largo). **Eliminada en 0.14 (§10.3).**
* Los **arquetipos son de libre elección** (ya no atados a clases).
* Cambios de clase: Titán (habilidades 1-3), Destructor (reemplazo de la habilidad de agarre), Velocista (rework de combos + combo breaker), **Forja** (nueva, armas modulares); **Oniromante ELIMINADO**.
* **Nueva acción de combate:** reacciones de **contraataque por 40 AG**.

### 11.2 Parche 0.13.4 (09/2026)

* **Core y EX se fusionan** (se verá cuáles son EX más adelante).
* **Descansos:** se diferencian *pausa* (tras combate) y *descanso corto* (1 hora); se aumenta la curación del descanso corto.
* **Clases nuevas:** **Arquitecto** (modificación de terreno) y **Segador** (premia el movimiento amplio). Cambios en **Chamán, Forja, Guardián, Lobo y Fénix**.
* **Rework de defensas:** **Bloquear = Fuerza** y nueva acción **Resistir = Constitución** (ver §3.2).
* **Iniciativa:** quien ataca a un objetivo con **menor iniciativa** recibe **ventaja gratis** (solo en su turno).

### 11.3 Parche Beta 0.14.0 (10/2026) — «The Nostalgic Patch» — IMPLEMENTADO

> El antiguo apartado «Borrador 0.14.α (TBD) — aún sin cerrar» queda **cerrado e implementado** como **0.14.0**. Ya no hay TBD en las materias cubiertas por este parche.

* **Atributos:** cap **9**; máximo inicial a nivel 1 **5**; mínimo **3** con medio punto por cada punto por debajo de 3; **27 puntos** a nivel 1; progresión de **20 niveles**.
* **Agilidad:** el movimiento pasa a **AGL + 3 / AGL** (AGL 3 → 6/3); AGL se usa para **Sigilo**.
* **Agilidad Celestial:** **movimiento secundario gratuito** por turno; los éxitos adicionales de esquive permiten mover más casillas.
* **Constitución:** contrarresta **Sigilo**, además de Mente.
* **Especialidades:** se obtienen en los niveles **1, 4, 8, 12 y 16**; Básicas y Avanzadas.
* **Sistema de tiradas:** **éxitos** (4+ en d6); se elimina la suma de dados.
* **Tiers de daño:** **1 = Básico, 2 = Agravado, 4 = Crítico**; se eliminan los umbrales 1-5 / 6-11 / 12+.
* **Ventaja/desventaja:** **rerolls**, no dado extra (ver nota de fuente en §1.4).
* **Equipamiento:** pesos **1 / 3 / 6 / 9**; tipos separados del peso; grados **6 / 7 / 9 / 12**; armadura **20 / 40 / 70 / 100 RES** con **doble a no físico**; escudos por peso (1 proyectiles, 3 áreas proyectadas, 6 proteger aliado, 9 → 30 RES al bloquear).
* **Efectos de Estado:** **6 cargas**, **no se resisten**, **no decaen** y activan un efecto de **1 ciclo**; sustituyen las 3 cargas con decaimiento.
* **Obsesión:** reemplazada por **Sombras del Yo**.
* **Amenaza y EXP:** **20 niveles** de Amenaza; EXP como **% del total para subir de nivel** (boss **50%**, miniboss **25%**, enemigo **10%**); se refuerzan retos y eventos como fuente de EXP.
* **Resonancia Celestial:** **catalización eliminada** (§4.5, §10.3).

---

*Documento actualizado a v0.14 Beta (patch 0.14.0, 10/2026). Las cifras no re-verificadas se marcan expresamente; no se han inventado valores nuevos.*
