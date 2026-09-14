# Guía Integral de Combate y Mecánicas del Sistema — Sons of the Sky (SOTS v0.13)

Esta guía documenta exhaustivamente el sistema de resolución, la economía de acciones, el balance numérico oficial y las reglas de enfrentamiento de *Sons of the Sky* (SOTS), integrando los datos de la **Tabla de Diseño Oficial**, la **Calculadora de Amenaza (AZ 0.25 a 20)** y el **Sistema de Distribución de Arquetipos (12 Puntos)**.

---

## 1. Sistema de Resolución: Dados, Hitos y Pasivas

### 1.1 Reserva de Dados (d6 Pool)
El sistema utiliza exclusivamente dados de seis caras (**d6**). Cualquier prueba se fundamenta en uno de los 9 Atributos principales (*Fuerza*, *Destreza*, *Agilidad*, *Constitución*, *Mente*, *Percepción*, *Voluntad*, *Presencia*, *Vínculo*), cuyos valores típicos oscilan de 1 a 5 (alcanzando 6 en rangos extremos/celestiales).
* **Tirada:** Se lanzan tantos d6 como el nivel del Atributo involucrado.
* **Suma Total:** El resultado final es la **suma de todos los dados** obtenidos (por ejemplo, con *Destreza 4*, se tiran 4d6 y se suman; el rango posible es de 4 a 24).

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
* En caso de empate, actúa primero el personaje con mayor puntuación base de Voluntad.
* **Ventaja por Iniciativa Superior:** Todo personaje tiene **Ventaja** en sus reacciones defensivas frente a atacantes con una iniciativa inferior a la suya.
* **Retrasar Turno:** Durante su fase, un personaje puede reducir de forma voluntaria y permanente su iniciativa (hasta un mínimo de su Voluntad negativa) para actuar más tarde en los siguientes ciclos.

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
* **Acción Secundaria (AS):** Emplea el **50% de los dados** del Atributo (redondeado al alza). Permite un movimiento de hasta **3 casillas**.

#### Acciones Adicionales (AA) vía Aguante (AG)
Es posible forzar el cuerpo para realizar acciones suplementarias consumiendo Aguante:
* **AP Extra:** Cuesta **60 AG**.
* **AS Extra:** Cuesta **20 AG**.
* **Límite de AA por Capacidad de Carga:**
  * *Carga Ligera (0–1):* Máximo **3 AA** por turno.
  * *Carga Media (hasta 50% de capacidad):* Máximo **2 AA** por turno.
  * *Carga Pesada (> 50% de capacidad):* Máximo **1 AA** por turno.

### 2.4 Reacciones
Las reacciones se ejecutan fuera del turno propio en respuesta a una provocación o ataque:
* **Prioridad Obligatoria:** Si el personaje aún conserva su Acción Secundaria (AS) del turno sin usar, **debe consumirla** para reaccionar.
* **Gasto de Reacción:** Una vez gastada la AS, el personaje dispone de su cuota de reacción por ciclo.
* **Regla de No Redundancia:** Jamás se puede reaccionar más de una vez ante un mismo estímulo o ataque individual (por ejemplo, no se puede girar y esquivar al mismo tiempo ante un único golpe).

---

## 3. Maniobras de Ataque, Defensa y Posicionamiento

### 3.1 Resolución de Ataques
1. **Declaración:** El atacante designa objetivo y tipo de ataque.
2. **Opción Defensiva:** El defensor elige entre defensa activa (Esquivar, Bloquear, Desviar) o defensa Pasiva.
3. **Tiradas:**
   * **Cuerpo a Cuerpo (CAC):** Tirada enfrentada de *Destreza*. La diferencia positiva del atacante equivale a sus Hitos de impacto.
   * **Choque (Empate CAC):** Si ambos obtienen exactamente el mismo valor, se produce un Choque. Se resuelve mediante una tirada enfrentada inmediata de *Fuerza*. El perdedor sufre **Derribo (Prone)**.
   * **Ataque a Distancia:** El atacante tira *Destreza* contra una dificultad base dictada por el alcance del arma ($\text{Rango 1} = +1\text{ por casilla}$; $\text{Rango 2} = +1\text{ cada 2 casillas}$) más la Evasión del defensor. Los ataques a distancia no pueden ser bloqueados ni desviados salvo que se porte un escudo.

### 3.2 Maniobras Defensivas
* **Esquivar (Dodge):** Tirada de *Agilidad*. Permite desplazarse 1 casilla fuera de la línea de ataque. Por cada 6 hitos de éxito sobre el ataque, el defensor puede desplazarse 1 casilla adicional libre.
* **Bloquear (Block):** Tirada de *Destreza*. Detiene el impacto físico, pero drena Aguante: el defensor pierde una cantidad de AG igual a $10 \times \text{Peso del arma atacante}$ (mínimo 10 AG). Portar un **escudo** anula este drenaje de AG.
* **Desviar / Parada (Parry):** Tirada de *Destreza*. Maniobra de alto riesgo y alta recompensa:
  * *Si el defensor pierde la tirada:* La defensa se anula por completo y recibe el impacto con daño máximo.
  * *Si el defensor gana la tirada:* El atacante ve repelido su golpe y pierde **5 AG por cada hito** que el defensor haya sacado por encima de su tirada.

### 3.3 Flanqueo, Espaldas y Retirada
* **Ataque por la Espalda (Backstab):** Atacar fuera de la zona de control frontal/lateral del objetivo garantiza un **Impacto Crítico automático** e ignora la Evasión del blanco. El defensor reacciona con **Desventaja**.
* **Retirada Táctica:** Desengancharse del combate cuerpo a cuerpo exige consumir una acción (AP permite mover 2 casillas; AS permite mover 1 casilla) para evitar ataques de represalia.
* **Ataque de Oportunidad:** Si una criatura abandona el rango cuerpo a cuerpo sin realizar una retirada táctica, el oponente puede gastar una reacción para golpearle. El personaje que huye debe superar una tirada de dificultad igual a $3 \times \text{su propia Agilidad}$. Si sufre daño, su movimiento se interrumpe en seco.

---

## 4. Daño, Salud (PS), Aguante (AG) y Resistencias

### 4.1 Niveles de Impacto por Hitos
El daño de las armas y poderes se desglosa en tres niveles según los Hitos de impacto obtenidos:
* **Daño Básico:** Se activa con **1 a 5 hitos**. Es el daño fundamental del arma.
* **Daño Agravado:** Se activa con **6 a 11 hitos**. Este daño se **suma** íntegramente al Daño Básico.
* **Daño Crítico:** Se activa con **12+ hitos**, atacando por la espalda o contra un objetivo en estado *Expuesto*. Se suma a los daños Básico y Agravado, añadiendo efectos lesivos severos.
* **Ataque Cargado:** Al declarar un ataque, se pueden gastar **20 AG**. Si el ataque impacta con éxito, el umbral de Daño Agravado se reduce a tan solo **1 hito** (garantizando Básico + Agravado con cualquier impacto positivo).

### 4.2 Interacción con PS y AG: Daño Letal vs No Letal
El sistema diferencia entre dos reservas vitales:

| Comportamiento | Tipos de Daño | Mecánica de Daño |
| :--- | :--- | :--- |
| **Directo a Salud (PS)** | **Cortante (COR)**, **Perforante (PER/PUN)**, <br>**Fuego**, **Hielo**, **Químico/Atómico**, **Arcano/Espiritual** | Ignora el Aguante (AG). Penetra directamente en los Puntos de Salud tras descontar la Resistencia específica. |
| **Drena Aguante Primero (AG)** | **Contundente (CON)**, **Eléctrico**, **Psíquico** | Golpea primero la reserva de Aguante. Solo cuando el AG se agota por completo (llega a 0), el remanente de daño impacta en los PS. |

$$\text{Daño Aplicado} = \max(0, \text{Daño Bruto} - \text{Resistencia Específica})$$

### 4.3 La Condición "Expuesto" (AG = 0)
Si la reserva de Aguante de cualquier criatura se reduce a **0**:
* La criatura entra inmediatamente en estado **Expuesto**.
* No puede desplazarse, atacar, realizar acciones adicionales, reaccionar ni beneficiarse de Evasión.
* **TODOS los ataques dirigidos contra una criatura Expuesta son Impactos Críticos automáticos.**
* El estado dura hasta el inicio de su siguiente turno, cuando recupera su tasa base de AG.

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

---

## 6. Sistema de 12 Puntos de Arquetipo (Diseño Oficial de Clases)

Todas las clases del sistema se construyen a partir de un presupuesto estricto de **12 puntos** repartidos entre cuatro ejes fundamentales (con valores de 1 a 6 por estadística):
* **PS-pt:** Puntos de Salud. Fórmula Base (Poder 1): $\text{PS} = 50 + (50 \times \text{PS-pt})$
* **RS-pt:** Puntos de Resistencia. Fórmula Base (Poder 1): $\text{RS} = 40 \times \text{RS-pt}$
* **AG-pt:** Puntos de Aguante. Fórmula Base (Poder 1): $\text{AG} = 90 + (10 \times \text{AG-pt})$
* **RC-pt:** Recarga Celestial / Ánima. Fórmula Base: $\text{RC} = (\text{RC-pt} \times 2) + \text{Poder}$

### 6.1 Tabla Oficial de Clases (Distribución de 12 Puntos a Poder 1)

| Clase | PS-pt | RS-pt | AG-pt | RC-pt | Total | PS Base | RS Base | AG Base | RC Inicial | RC Máx | Efecto de Estado Firma |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Titán** | 4 | 4 | 3 | 1 | **12** | 250 | 160 | 120 | 3 | 12 | Aturdimiento |
| **Destructor** | 4 | 6 | 1 | 1 | **12** | 250 | 240 | 100 | 3 | 12 | Herida |
| **Custodio** | 2 | 2 | 6 | 2 | **12** | 150 | 80 | 150 | 5 | 14 | Cansancio |
| **Guardián** | 3 | 3 | 3 | 3 | **12** | 200 | 120 | 120 | 7 | 16 | Debilidad |
| **Aberrante** | 6 | 3 | 1 | 2 | **12** | 350 | 120 | 100 | 5 | 14 | Fractura |
| **Fénix** | 4 | 3 | 1 | 4 | **12** | 250 | 120 | 100 | 9 | 18 | Confusión |
| **Arquitecto** | 3 | 4 | 2 | 3 | **12** | 200 | 160 | 110 | 7 | 16 | Cansancio |
| **Cazador** | 3 | 3 | 5 | 1 | **12** | 200 | 120 | 140 | 3 | 12 | Marca |
| **Nocturno** | 3 | 3 | 2 | 4 | **12** | 200 | 120 | 110 | 9 | 18 | Terror |
| **Velocista** | 3 | 2 | 6 | 1 | **12** | 200 | 80 | 150 | 3 | 12 | Velocidad / Evasión |
| **Arácnido** | 2 | 3 | 5 | 2 | **12** | 150 | 120 | 140 | 5 | 14 | Parálisis |
| **Lobo** | 5 | 1 | 3 | 3 | **12** | 300 | 40 | 120 | 7 | 16 | Herida |
| **Eléctrico** | 3 | 2 | 3 | 4 | **12** | 200 | 80 | 120 | 9 | 18 | Aturdimiento |
| **Futurista** | 2 | 5 | 3 | 2 | **12** | 150 | 200 | 120 | 5 | 14 | Fractura |
| **Múltiple** | 3 | 4 | 4 | 1 | **12** | 200 | 160 | 130 | 3 | 12 | Acción / Clones |
| **Segador** | 2 | 1 | 3 | 6 | **12** | 150 | 40 | 120 | 13 | 22 | Terror |
| **Forja** | 3 | 1 | 3 | 5 | **12** | 200 | 40 | 120 | 11 | 20 | Fractura |
| **Psiónico** | 1 | 2 | 3 | 6 | **12** | 100 | 80 | 120 | 13 | 22 | Confusión |
| **Chamán** | 3 | 2 | 4 | 3 | **12** | 200 | 80 | 130 | 7 | 16 | Fractura |
| **Cronomante** | 1 | 1 | 5 | 5 | **12** | 100 | 40 | 140 | 11 | 20 | Parálisis |
| **Cósmico** | 2 | 3 | 2 | 5 | **12** | 150 | 120 | 110 | 11 | 20 | Debilidad |
| **Ilusionista** | 2 | 3 | 4 | 3 | **12** | 150 | 120 | 130 | 7 | 16 | Marca |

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

| AZ | PS (Salud) | AG (Aguante) | RS (Resist.) | DES | Daño Base | Atributos Media | RC / turno (Celestiales) | EXP Estándar | EXP Élite | EXP Boss |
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
Cuando un enemigo no utiliza valores pregenerados, su nivel de Amenaza se calcula a partir del promedio ponderado de sus 7 componentes clave:
$$\text{Amenaza Final} = \frac{\text{Tier(PS)} + \text{Tier(AG)} + \text{Tier(RS)} + \text{Tier(DES)} + \text{Tier(DAÑO)} + \text{Tier(AT)} + \text{Tier(RC)}}{7}$$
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
