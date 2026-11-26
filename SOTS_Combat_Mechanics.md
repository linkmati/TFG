# Guía Integral de Combate y Mecánicas del Sistema — Sons of the Sky (SOTS v0.13 / v0.14)

Esta guía documenta exhaustivamente el sistema de resolución, la economía de acciones, el balance numérico oficial y las reglas de enfrentamiento de *Sons of the Sky* (SOTS). Incorpora los datos de la **Tabla de Diseño Oficial**, la **Calculadora de Amenaza (AZ 0.25 a 20)**, el **Sistema de Distribución de Arquetipos (12 Puntos)** y las últimas actualizaciones del Corebook (Parches 0.13.2 → 0.13.4 y el borrador 0.14.α).

---

## 1. Sistema de Resolución: Dados, Hitos y Pasivas

### 1.1 Reserva de Dados (d6 Pool)
El sistema utiliza exclusivamente dados de seis caras (**d6**). Cualquier prueba se fundamenta en uno de los Atributos principales (*Fuerza*, *Técnica* [antes *Destreza*], *Agilidad*, *Constitución*, *Mente*, *Percepción*, *Voluntad*, *Presencia*, *Poder*), cuyos valores típicos oscilan de 1 a 5 (con cap ampliado hasta 9 en rangos celestiales avanzados).
* **Tirada:** Se lanzan tantos d6 como el nivel del Atributo involucrado.
* **Suma Total:** El resultado final es la **suma de todos los dados** obtenidos (por ejemplo, con *Técnica 4*, se tiran 4d6 y se suman; el rango posible es de 4 a 24).
* **Evolución de Atributos:**
  * *Técnica (TEC):* Sustituye formalmente a *Destreza* para el manejo de armas finas, puntería, desvíos y precisión.
  * *Constitución (CON):* Además de la resistencia biológica y física, se escucha y utiliza para sentidos corporales y la maniobra de *Resistir*.

### 1.2 Ventaja y Desventaja
* **Ventaja:** Lanza un d6 adicional y descarta el dado con el valor más bajo.
* **Desventaja:** Lanza un d6 adicional y descarta el dado con el valor más alto.
* Múltiples ventajas o desventajas se cancelan entre sí 1 a 1.

### 1.3 Cálculo de Hitos (Margen de Éxito)
Un **Hito** representa una unidad neta de éxito o superioridad sobre la dificultad objetiva o la tirada enfrentada del adversario:
$$\text{Hitos} = \text{Tirada del Actuante} - \text{Tirada del Defensor (o Dificultad)}$$
* Si el resultado es $\le 0$, la acción fracasa.
* Si el resultado es $\ge 1$, la acción tiene éxito con esa cantidad de hitos, los cuales determinan el daño infligido, la distancia de empujón o la severidad del efecto.

### 1.4 Tiradas Pasivas
Cuando un personaje es tomado por sorpresa, se encuentra incapacitado o decide voluntariamente no gastar reacciones activas para reservar Aguante:
* **Pasiva Estándar:** $\text{Nivel de Atributo} \times 2$
* **Pasiva Celestial / Élite:** $\text{Nivel de Atributo} \times 3$

---

## 2. Economía de Acciones y Ciclo de Combate

### 2.1 Iniciativa
El orden del combate se determina al inicio del primer ciclo mediante una tirada de **Voluntad**:
* El valor obtenido se mantiene durante todo el combate.
* En caso de empate, actúa primero el personaje con mayor puntuación base de Voluntad (si persiste, tiradas repetidas).
* **Ventaja por Iniciativa Superior:** Todo personaje tiene **Ventaja** en sus reacciones defensivas frente a atacantes con una iniciativa inferior a la suya.
* **Retrasar Turno:** Durante su fase, un personaje puede reducir de forma voluntaria y permanente su iniciativa (hasta un mínimo de su Voluntad negativa, sin solapar con otro combatiente) para actuar más tarde en los siguientes ciclos.
* **Voluntad Celestial:** Otorga dos Acciones Principales naturales adicionales en el primer turno de combate.
* **Ventaja gratis por iniciativa (v0.13.4):** Toda criatura que ataca a otra con **menor iniciativa** obtiene una **ventaja gratis** en el ataque. Solo se aplica a ataques realizados durante el propio turno del atacante.

### 2.2 Fases del Turno
Cada turno individual sigue una secuencia estricta de 5 pasos:
1. **Recuperación:** Se regenera Aguante (AG), o Puntos de Salud (PS) si el personaje está estabilizado en el suelo.
2. **Mitigación de Estados:** Se reduce en 1 punto el contador de acumulación de todos los efectos de estado activos.
3. **Daño Ambiental y Continuo:** Se aplica el daño derivado de áreas de efecto persistentes, venenos, quemaduras o agarres.
4. **Fase de Acciones:** Ejecución de Acciones Principales, Secundarias y Adicionales.
5. **Ajuste de Iniciativa:** Declaración opcional de retraso de iniciativa para el siguiente ciclo.

### 2.3 Tipos de Acciones
En cada ciclo, un personaje dispone de base de:
* **Acción Principal (AP):** Emplea el **100% de los dados** del Atributo. Permite un movimiento de hasta **6 casillas**.
* **Acción Secundaria (AS):** Emplea **2 dados menos que la principal** (o el 50% de dados redondeado hacia arriba). Permite un movimiento de hasta **3 casillas**.

#### Acciones Adicionales (AA) vía Aguante (AG)
Es posible forzar el cuerpo para realizar acciones suplementarias consumiendo Aguante:
* **AP Extra:** Cuesta **60 AG**.
* **AS Extra:** Cuesta **20 AG**.
* **Sprint / Carrera:** Cuesta **40 AG** para duplicar desplazamiento.
* **Límite de AA por Capacidad de Carga:**
  * *Carga Ligera (0–1):* Máximo **3 AA** por turno.
  * *Carga Media (hasta 50% de capacidad):* Máximo **2 AA** por turno.
  * *Carga Pesada (> 50% de capacidad):* Máximo **1 AA** por turno.

### 2.4 Reacciones y Contraataques
Las reacciones se ejecutan fuera del turno propio en respuesta a una provocación o ataque:
* **Prioridad Obligatoria:** Si el personaje aún conserva su Acción Secundaria (AS) del turno sin usar, **debe consumirla** para reaccionar.
* **Gasto de Reacción:** Una vez gastada la AS, el personaje dispone de su cuota de reacción por ciclo.
* **Reacción de Contraataque:** Permite responder inmediatamente a un ataque cuerpo a cuerpo con un golpe propio, con un coste de **40 AG**.
* **Regla de No Redundancia:** Jamás se puede reaccionar más de una vez ante un mismo estímulo o ataque individual.

---

## 3. Maniobras de Ataque, Defensa y Posicionamiento

### 3.1 Resolución de Ataques
1. **Declaración:** El atacante designa objetivo y tipo de ataque.
2. **Opción Defensiva:** El defensor elige entre defensa activa (Esquivar, Bloquear, Desviar, Resistir) o defensa Pasiva.
3. **Tiradas:**
   * **Cuerpo a Cuerpo (CAC):** Tirada enfrentada de *Técnica* (atacante vs defensor). La diferencia positiva del atacante equivale a sus Hitos de impacto.
   * **Choque (Empate CAC):** Si ambos obtienen exactamente el mismo valor, se produce un Choque. Se resuelve mediante una tirada enfrentada inmediata de *Fuerza*. El perdedor sufre **Derribo (Prone)**.
   * **Ataque a Distancia:** El atacante tira *Técnica* contra una dificultad base dictada por el alcance del arma ($\text{Rango 1} = +1\text{ por casilla}$; $\text{Rango 2} = +1\text{ cada 2 casillas}$) más la Evasión del defensor. Los ataques a distancia no pueden ser bloqueados ni desviados salvo que se porte un escudo.

### 3.2 Rework de Maniobras Defensivas (Actualización v0.13.4)
> **Nota de canon (L703-709 del corebook):** bloqueos, esquives, desvíos y resistir pueden realizarse como **acción principal o secundaria** (la secundaria puede ser natural o costar **20 AG**).
* **Esquivar (Dodge):** Tirada de *Agilidad (AGL)*. Es una variante del bloqueo; al tener éxito te desplazas 1 casilla (imposible si no hay casilla libre). No requiere equipo y sirve contra ataques CAC y a distancia. Las áreas solo se esquivan si al hacerlo se abandona su zona de efecto. Por cada 6 hitos de éxito sobre el ataque, el defensor puede desplazarse 1 casilla adicional libre.
* **Bloquear (Block):** Tirada de **Fuerza (FUE)** *(rework v0.13.4: antes se hacía con Técnica)*. Frena un ataque entrante. De base (arma o desarmado) solo bloquea ataques **CAC**; ciertos ataques no son bloqueables sin escudo (a distancia, de área). Al vencer, el defensor recibe el **"daño de bloqueo"** (el daño básico del ataque **convertido en contundente**); **bloquear con escudo ignora ese daño**.
* **Desviar / Parada (Parry):** Tirada de **Técnica (TEC)**. Maniobra de precisión de alto riesgo:
  * *Si el defensor pierde la tirada:* La defensa se anula por completo y recibe el impacto pleno.
  * *Si el defensor gana la tirada:* El atacante ve repelido su golpe y pierde **5 AG por cada hito** que el defensor haya sacado por encima de su tirada. No sirve contra áreas y, sin escudo, tampoco contra ataques a distancia.
* **Resistir (Nueva Acción v0.13.4):** Tirada de **Constitución (CON)**. Variante del desvío que anula el daño de un ataque entrante; se anula con un fallo y **al menos 1 hito anula el daño**. Su ventaja es que puede usarse contra **cualquier ataque que no sea un hechizo**, sin depender de armas.
* **Inconsistencia detectada:** la tabla resumen de acciones (L930-931) todavía describe *Bloqueo* como "competición de **Técnica**", sin recoger el rework a Fuerza de 0.13.4.

### 3.3 Reglas Avanzadas de Escudos
Los escudos aportan absorción táctica según su peso y diseño:
* **Escudo Ligero (Peso 1):** Permite el **Bloqueo de proyectiles** a distancia.
* **Escudo Mediano (Peso 3):** Permite el **Bloqueo de áreas proyectadas** y proyectiles.
* **Escudo Grande / Torre (Peso 5):** Permite el **Bloqueo de Aliados** (cubrir a una criatura contigua dentro de la misma reacción defensiva).
* **Armadura Pasiva de Escudo:** Otorga un bono de resistencia plana que escala de 10 en 10 en los pesos pares (2, 4 y 6).

### 3.4 Flanqueo, Agarres y Colisiones
* **Ataque por la Espalda (Backstab):** Atacar fuera de la zona de control frontal/lateral del objetivo garantiza un **Impacto Crítico automático** e ignora la Evasión del blanco. El defensor reacciona con **Desventaja**.
* **Retirada Táctica:** Desengancharse del combate cuerpo a cuerpo exige consumir una acción (AP permite mover 2 casillas; AS permite mover 1 casilla) para evitar ataques de oportunidad.
* **Ataque de Oportunidad:** Si una criatura abandona el rango cuerpo a cuerpo sin realizar una retirada táctica, el oponente puede gastar una reacción para golpearle. El personaje que huye debe superar una tirada de dificultad igual a $3 \times \text{su propia Agilidad}$. Si sufre daño, su movimiento se interrumpe.
* **Agarres y Colisiones:** Maniobras basadas en Fuerza/Constitución que permiten inmovilizar, arrastrar o empujar oponentes contra elementos del escenario u otros enemigos, provocando daño de impacto contundente y derribos combinados.

---

## 4. Daño, Salud (PS), Aguante (AG) y Resonancia Celestial (RC)

### 4.1 Niveles de Impacto por Hitos
* **Daño Básico:** Se activa con **1 a 5 hitos**. Daño fundamental del arma o técnica.
* **Daño Agravado:** Se activa con **6 a 11 hitos**. Se **suma** íntegramente al Daño Básico.
* **Daño Crítico:** Se activa con **12+ hitos**, atacando por la espalda o contra un objetivo en estado *Expuesto*. Se suma a los daños Básico y Agravado.
* **Ataque Cargado:** Se gastan **20 AG** antes de tirar. Si impacta con éxito, el umbral de Daño Agravado se reduce a tan solo **1 hito** (garantizando Básico + Agravado con cualquier impacto positivo).

### 4.2 Interacción con PS y AG: Daño Letal vs No Letal

| Comportamiento | Tipos de Daño | Mecánica de Daño |
| :--- | :--- | :--- |
| **Directo a Salud (PS)** | **Cortante (COR)**, **Perforante (PER/PUN)**, <br>**Fuego**, **Hielo**, **Químico/Atómico**, **Arcano/Espiritual** | Ignora el Aguante (AG). Penetra directamente en los Puntos de Salud tras descontar la Resistencia específica. |
| **Drena Aguante Primero (AG)** | **Contundente (CON)**, **Eléctrico**, **Psíquico** | Golpea primero la reserva de Aguante. Solo cuando el AG se agota por completo (llega a 0), el remanente de daño impacta en los PS. |

$$\text{Daño Aplicado} = \max(0, \text{Daño Bruto} - \text{Resistencia Específica})$$

### 4.3 La Condición "Expuesto" (AG = 0)
Si el Aguante de cualquier criatura cae a **0**:
* Entra inmediatamente en estado **Expuesto**.
* No puede desplazarse, atacar, realizar acciones adicionales, reaccionar ni beneficiarse de Evasión.
* **TODOS los ataques dirigidos contra una criatura Expuesta son Impactos Críticos automáticos.**
* Con menos de 20 AG, el personaje gana un pulso de recuperación tras recibir daño para evitar el bloqueo infinito.

### 4.4 Mecánica de Resonancia Celestial (RC) en Combate (Actualización v0.13.3)
* **Arranque de Combate:** Cada personaje inicia el combate con una reserva activa de **$\text{RC} = \text{PODER}$**.
* **Catalización de Resonancia (Universal):** Cualquier personaje puede sacrificar en su turno (sin coste de acción) 1 punto de su **RC Máximo** para ganar inmediatamente 1 punto de RC disponible (conversión 1 a 1). El RC Máximo queda disminuido hasta completar un descanso largo.
* **Regeneración de Especialista:** El arquetipo Especialista (antes Estratega) genera **1 RC pasivo por turno** al inicio de su fase, además de las opciones activas de generación.
* **Tabla de RC Máximo según Puntos y Poder:**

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

---

## 5. Efectos de Estado (Status Effects)

### 5.1 Reglas de Acumulación y Activación
1. **Acumulación:** Cada aplicación exitosa de un efecto añade 1 punto al contador de la víctima.
2. **Umbral de Detonación:** El efecto se activa plenamente cuando alcanza **3 puntos de acumulación**.
3. **Decaimiento:** Al inicio de cada turno, el contador de acumulación se reduce en **1 punto**. Mientras un efecto esté activo, no puede acumularse nuevamente hasta que expire.
4. **Inmunidad por Atributo:** Si el nivel de Atributo de resistencia de la víctima es estrictamente mayor que la potencia del efecto (por ejemplo, *Herida 3* frente a *Constitución 4*), la acumulación se ignora por completo.

### 5.2 Catálogo de Efectos de Estado

#### Corporales (Resistidos por Constitución)
* **Herida:** Cada vez que el objetivo gasta o pierde Aguante (AG), sufre un daño directo en PS igual a la mitad de esa cantidad.
* **Parálisis:** La Evasión cae a 0; el movimiento se reduce a la mitad y es imposible ejecutar la maniobra de Esquivar.
* **Cansancio:** La regeneración de Aguante (AG) por turno queda topada en un máximo de 1 punto.
* **Marca:** Los umbrales para infligir Daño Agravado y Crítico contra este objetivo se reducen en 3 hitos (Agravado a 3 hitos; Crítico a 9 hitos).
* **Fractura:** Todas las resistencias de daño físico y elemental del objetivo quedan anuladas ($\text{RS} = 0$).

#### Mentales (Resistidos por Mente)
* **Confusión:** Cada vez que el objetivo inflige daño a otra entidad, sufre automáticamente un rebote de daño a sí mismo equivalente al 50% del total causado.
* **Aturdimiento:** Todas las Reacciones y Acciones Adicionales (AA) consumen el **DOBLE** de Aguante (AG).

#### Espirituales (Resistidos por Voluntad)
* **Terror:** En todas las tiradas de dados realizadas por el afectado, cualquier dado individual que marque un 1, 2 o 3 es descartado inmediatamente de la suma total.
* **Debilidad:** El daño neto final saliente que inflige el objetivo se reduce a la mitad (50%).

#### Estados Situacionales e Instantáneos
* **Derribo (Prone):** Criatura en el suelo; levantarse cuesta movimiento/acción. Ataques CAC cuerpo a cuerpo contra ella ganan Ventaja.
* **Retroceso / Arrastre:** Desplazamiento forzado sin coste de acción del defensor; provoca colisiones si impacta con obstáculos.
* **Inmovilizar / Protegido / Cegador / Vuelo y Levitación:** Modificadores espaciales de combate y rango.

---

## 6. Sistema de 12 Puntos de Arquetipo (Diseño Oficial de Clases)

Todas las clases del sistema se construyen a partir de un presupuesto estricto de **12 puntos** repartidos entre cuatro ejes fundamentales (con valores de 1 a 6 por estadística):
* **PS-pt:** Puntos de Salud. Fórmula Base (Poder 1): $\text{PS} = 50 + (50 \times \text{PS-pt})$
* **RS-pt:** Puntos de Resistencia. Fórmula Base (Poder 1): $\text{RS} = 40 \times \text{RS-pt}$
* **AG-pt:** Puntos de Aguante. Fórmula Base (Poder 1): $\text{AG} = 90 + (10 \times \text{AG-pt})$
* **RC-pt:** Recarga Celestial / Ánima. Fórmula Base: $\text{RC} = (\text{RC-pt} \times 2) + \text{Poder}$

### 6.1 Tabla Oficial de Clases (Distribución de 12 Puntos a Poder 1)

| Clase | Arquetipo | PS-pt | RS-pt | AG-pt | RC-pt | Total | PS Base | RS Base | AG Base | RC Inicial | RC Máx | Efecto Firma |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Titán** | Vanguardia | 4 | 4 | 3 | 1 | **12** | 250 | 160 | 120 | 3 | 12 | Aturdimiento |
| **Destructor** | Vanguardia | 4 | 6 | 1 | 1 | **12** | 250 | 240 | 100 | 3 | 12 | Herida |
| **Custodio** | Vanguardia | 2 | 2 | 6 | 2 | **12** | 150 | 80 | 150 | 5 | 14 | Cansancio |
| **Guardián** | Vanguardia | 3 | 3 | 3 | 3 | **12** | 200 | 120 | 120 | 7 | 16 | Debilidad |
| **Aberrante** | Vanguardia | 6 | 3 | 1 | 2 | **12** | 350 | 120 | 100 | 5 | 14 | Fractura |
| **Fénix** | Vanguardia | 4 | 3 | 1 | 4 | **12** | 250 | 120 | 100 | 9 | 18 | Confusión |
| **Arquitecto** *(Nuevo)* | Especialista | 3 | 4 | 2 | 3 | **12** | 200 | 160 | 110 | 7 | 16 | Terreno / Cansancio |
| **Segador** *(Nuevo)* | Especialista | 2 | 1 | 3 | 6 | **12** | 150 | 40 | 120 | 13 | 22 | Almas / Terror |
| **Cazador** | Duelista | 3 | 3 | 5 | 1 | **12** | 200 | 120 | 140 | 3 | 12 | Marca |
| **Nocturno** | Duelista | 3 | 3 | 2 | 4 | **12** | 200 | 120 | 110 | 9 | 18 | Terror |
| **Velocista** | Duelista | 3 | 2 | 6 | 1 | **12** | 200 | 80 | 150 | 3 | 12 | Evasión / Combos |
| **Tejedor / Arácnido** | Duelista | 2 | 3 | 5 | 2 | **12** | 150 | 120 | 140 | 5 | 14 | Parálisis |
| **Lobo** | Duelista | 5 | 1 | 3 | 3 | **12** | 300 | 40 | 120 | 7 | 16 | Herida |
| **Eléctrico** | Duelista | 3 | 2 | 3 | 4 | **12** | 200 | 80 | 120 | 9 | 18 | Aturdimiento |
| **Futurista** | Duelista | 2 | 5 | 3 | 2 | **12** | 150 | 200 | 120 | 5 | 14 | Fractura |
| **Múltiple** | Duelista | 3 | 4 | 4 | 1 | **12** | 200 | 160 | 130 | 3 | 12 | Clones |
| **Forja** *(Nuevo)* | Vanguardia | 3 | 1 | 3 | 5 | **12** | 200 | 40 | 120 | 11 | 20 | Armas Modulares |
| **Psiónico** | Especialista | 1 | 2 | 3 | 6 | **12** | 100 | 80 | 120 | 13 | 22 | Confusión |
| **Chamán** | Especialista | 3 | 2 | 4 | 3 | **12** | 200 | 80 | 130 | 7 | 16 | Invocación Aliada |
| **Cronomante** | Especialista | 1 | 1 | 5 | 5 | **12** | 100 | 40 | 140 | 11 | 20 | Parálisis |
| **Cósmico** | Especialista | 2 | 3 | 2 | 5 | **12** | 150 | 120 | 110 | 11 | 20 | Debilidad |
| **Ilusionista** | Especialista | 2 | 3 | 4 | 3 | **12** | 150 | 120 | 130 | 7 | 16 | Marca |

---

### 6.2 Modelo de Creación por Compra de Puntos (Point Buy a Poder 6)

Para la creación o personalización de personajes a **Poder 6** sin utilizar clases predeterminadas:
* **Puntos iniciales de base gratuitos:** 2 puntos en HP, 2 puntos en AG y 2 puntos en RS (6 puntos invertidos de partida).
* **Puntos adicionales libres:** **6 puntos** para repartir libremente entre las estadísticas.
* **Tope máximo por estadística:** **6 puntos** en cualquier estadística.

| Nivel de Inversión | HP (Puntos de Salud) <br>`(+75/punto)` | AG (Aguante) <br>`(+25/punto)` | RS (Resistencia Total) <br>`(+40/punto)` | Perfil Arquetípico |
| :---: | :---: | :---: | :---: | :--- |
| **2 Puntos (Base)** | **150** | **120** | **80** | Nivel mínimo / Vulnerable |
| **3 Puntos** | **225** | **145** | **120** | Perfil ligero |
| **4 Puntos** | **300** | **170** | **160** | **Estándar equilibrado a Poder 6** |
| **5 Puntos** | **375** | **195** | **200** | Perfil tanque / robusto |
| **6 Puntos (Tope)** | **450** | **220** | **240** | Especialista máximo |

---

## 7. Sistema de Amenaza (AZ) y Escala de Encuentros

El valor de **Amenaza (AZ)** mide la potencia relativa de PNJs, monstruos y jefes, escalando desde esbirros menores (**AZ 0.25**) hasta entidades cósmicas y dioses caídos (**AZ 20**).

### 7.1 Tabla Maestra de Estadísticas por Nivel de Amenaza (AZ)

| AZ | PS (Salud) | AG (Aguante) | RS (Resist.) | DES / TEC | Daño Base | Atributos Media | RC / turno (Celestiales) | EXP Estándar | EXP Élite | EXP Boss |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0.25** | 20 | 20 | 40 | 1 | 50 | 8 | 0 | 5 | 10 | 15 |
| **0.50** | 60 | 40 | 83 | 2 | 70 | 10 | 0 | 10 | 20 | 30 |
| **0.75** | 165 | 95 | 124 | 2 | 90 | 12 | 0 | 15 | 30 | 50 |
| **1.0** | 220 | 127 | 165 | 3 | 100 | 14 | 1 | 25 | 50 | 100 |
| **2.0** | 252 | 138 | 180 | 3 | 120 | 16 | 1 | 50 | 100 | 200 |
| **3.0** | 291 | 148 | 195 | 4 | 140 | 18 | 1 | 75 | 150 | 300 |
| **4.0** | 330 | 164 | 210 | 4 | 160 | 20 | 2 | 100 | 200 | 400 |
| **5.0** | 375 | 179 | 225 | 5 | 180 | 23 | 2 | 125 | 250 | 500 |
| **6.0** | 421 | 200 | 240 | 5 | 200 | 25 | 2 | 150 | 300 | 600 |
| **7.0** | 474 | 221 | 255 | 6 | 220 | 27 | 3 | 175 | 350 | 700 |
| **8.0** | 526 | 247 | 270 | 6 | 240 | 29 | 3 | 200 | 400 | 800 |
| **9.0** | 586 | 278 | 285 | 6 | 260 | 31 | 3 | 225 | 450 | 900 |
| **10.0** | 652 | 294 | 300 | 6 | 280 | 33 | 4 | 250 | 500 | 1000 |
| **11.0** | 702 | 307 | 325 | 7 | 300 | 36 | 4 | 275 | 550 | 1100 |
| **12.0** | 752 | 321 | 350 | 7 | 320 | 38 | 4 | 300 | 600 | 1200 |
| **13.0** | 802 | 334 | 375 | 7 | 340 | 40 | 5 | 325 | 650 | 1300 |
| **14.0** | 852 | 348 | 400 | 8 | 360 | 42 | 5 | 350 | 700 | 1400 |
| **15.0** | 902 | 361 | 425 | 8 | 380 | 44 | 5 | 375 | 750 | 1500 |
| **16.0** | 952 | 375 | 450 | 8 | 400 | 46 | 6 | 400 | 800 | 1600 |
| **17.0** | 1002 | 388 | 475 | 9 | 420 | 48 | 6 | 425 | 850 | 1700 |
| **18.0** | 1052 | 402 | 500 | 9 | 440 | 50 | 6 | 450 | 900 | 1800 |
| **19.0** | 1102 | 415 | 525 | 9 | 460 | 52 | 6 | 475 | 950 | 1900 |
| **20.0** | 1100 | 429 | 550 | 10 | 480 | 55 | 6 | 500 | 1000 | 2000 |

### 7.2 Cálculo de la Amenaza Real de una Criatura
Cuando un enemigo no utiliza valores pregenerados, su nivel de Amenaza se calcula a partir del promedio de sus componentes:
$$\text{Amenaza Final} = \frac{\text{Tier(PS)} + \text{Tier(AG)} + \text{Tier(RS)} + \text{Tier(TEC)} + \text{Tier(DAÑO)} + \text{Tier(AT)} + \text{Tier(RC)}}{7}$$
* **Multiplicadores de Recompensa de Experiencia (EXP):**
  * $\text{EXP Estándar} = \text{AZ} \times 25$
  * $\text{EXP Élite} = \text{AZ} \times 50$
  * $\text{EXP Boss / Jefe} = \text{AZ} \times 100$

---

## 8. Distribución de Resistencias y Daño de Bosses

### 8.1 Reparto de Resistencias Elementales por Arquetipo
Los puntos de resistencia ($\text{RS-pt} \times 40$) se distribuyen entre las 9 categorías:
* **Físicas:** Contundente, Perforante, Cortante.
* **Elementales:** Fuego, Hielo, Eléctrico.
* **Especiales:** Químico/Atómico, Arcano/Espiritual, Psíquico.

*Ejemplo Destructor (6 Puntos = 240 RS):* 40 Contundente, 40 Perforante, 40 Cortante, 30 Fuego, 30 Hielo, 30 Eléctrico, 10 Químico, 10 Arcano, 10 Psíquico.
*Ejemplo Guardián (3 Puntos = 120 RS):* 10 Contundente, 10 Perforante, 10 Cortante, 20 Fuego, 20 Hielo, 20 Eléctrico, 30 Arcano.

### 8.2 Estructura de Jefes (Bosses)
Los encuentros contra Jefes utilizan:
1. **Barras Múltiples de AG y PS:** Un Boss posee barras de AG segmentadas (habitualmente 40% a 60% de su capacidad total por fase) y regenera AG al inicio de cada ciclo.
2. **Reserva Celestial por Turno:** A partir de AZ 1, los Bosses generan entre 1 y 6 puntos de RC por turno de forma pasiva para alimentar sus técnicas de fase.
3. **Múltiples Formas de Daño:** Los Bosses disponen de una cobertura combinada de tipos de daño (físico + elemental + psíquico/arcano) para castigar tanto el Aguante como la Salud directa de los personajes.

---

## 9. Cambios recientes del Corebook (0.13.3 → 0.14.α)

### 9.1 Parche 0.13.3 (07/2026)
- **CON** ahora se usa para **sentidos** (compensar con **MEN**).
- **DES se renombra a TEC (Técnica)**.
- **Catalización de Resonancia** pasa a ser habilidad de **todos** los arquetipos (sacrificar RC Máximo por RC disponible 1-1, sin acción, en tu turno; el máximo baja hasta un descanso largo). Se empieza el combate con **RC = PODER**.
- Los **arquetipos son de libre elección** (ya no atados a clases).
- Cambios de clase: Titán (habilidades 1-3), Destructor (reemplazo de la habilidad de agarre), Velocista (rework de combos + combo breaker), **Forja** (nueva, armas modulares); **Oniromante ELIMINADO**.
- **Nueva acción de combate:** reacciones de **contraataque por 40 AG**.

### 9.2 Parche 0.13.4 (09/2026)
- **Core y EX se fusionan** (se verá cuáles son EX más adelante).
- **Descansos:** se diferencian *pausa* (tras combate) y *descanso corto* (1 hora); se aumenta la curación del descanso corto.
- **Clases nuevas:** **Arquitecto** (modificación de terreno) y **Segador** (premia el movimiento amplio). Cambios en **Chamán, Forja, Guardián, Lobo y Fénix**.
- **Rework de defensas:** **Bloquear = Fuerza** y nueva acción **Resistir = Constitución** (ver §3.2).
- **Iniciativa:** quien ataca a un objetivo con **menor iniciativa** recibe **ventaja gratis** (solo en su turno).

### 9.3 Borrador 0.14.α (TBD) — aún sin cerrar
- **Cap de atributo sube a 9** (se empieza al 4 o 5; en creación se parte de 3 `[TBD]`).
- **Cambio al sistema de dados**: propuesta de **sistema de éxitos** (4-6 = éxito, ver §28 del *SOTS_System_Memory.md*).
- **Sistema de agarres y colisiones**, **kits de creación** (WIP), **monturas** (WIP), **combos** (TBD), **efectos de área a grados** (básico/agravado/crítico).
- **Nueva Obsesión** por stats individuales (WIP).
- **Nuevo sistema de EE por cooperación / burst** (WIP).
