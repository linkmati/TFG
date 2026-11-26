# 📖 SONS OF THE SKY (SOTS) - INDEX & CORE BOOK SUMMARY

Este documento sirve como referencia rápida y completa del sistema *Sons of the Sky (v0.13.4, borrador 0.14.α)*. Utiliza este índice para localizar reglas en el libro principal ([Core book SOTS (0.13).md](Core%20book%20SOTS%20%280.13%29.md)), consultar la [Guía Integral de Combate](SOTS_Combat_Mechanics.md) y el [SOTS_System_Memory.md](SOTS_System_Memory.md). Los enlaces de línea apuntan al estado actual del corebook.

---

## 🗂️ ÍNDICE GENERAL DEL LIBRO PRINCIPAL

| Sección / Capítulo | Enlace en el Core Book | Descripción Clave |
| :--- | :--- | :--- |
| **1. INTRODUCCIÓN** | [L152] | Definiciones básicas de rol, uso de dados (d6, d4, etc.), y componentes de mesa. |
| **2. PERSONAJES (Creación)** | [L182] | Creación Rápida y Completa (Origen, Familia, Atributos). |
| └── *Orígenes* | [L393] | Opciones de historia previa que alteran estadísticas iniciales. |
| └── *Los Atributos* | [L429] | Constitución, Fuerza, Técnica (antes Destreza), Agilidad, Voluntad, Mente, Carisma, Poder. |
| └── *Las Especialidades* | [L557] | Talentos de Movilidad, Combate, Fortalecedores y de Apoyo. |
| **3. EL COMBATE** | [L623] | Iniciativa, Turno, Acciones (AP, AS, AA, Reacciones), Esquivar, Bloquear (FUE), Desviar, Resistir (CON). |
| └── *Efectos de Estado* | [L805] | Acumulación (3 cargas), Corporales, Mentales y Espirituales. |
| **4. FUERA DE COMBATE / INVESTIGACIÓN** | [L939] | Sigilo, investigación por pistas e intriga, y sistemas de descanso (Corto/Largo). |
| **5. OBJETOS Y HERRAMIENTAS** | [L1056] | Carga, Posturas, Armas (Martiales, Cortas, etc.), Armaduras, Escudos y Consumibles. |
| └── *Mejorar Equipamiento* | [L1357] | Reglas de forja, materiales y rasgos de mejora para armas, escudos y armaduras. |
| **6. OBSESIÓN** | [L1555] | Puntos de obsesión, mecánicas narrativas y uso de cartas de Tarot. |
| **7. ARCHETYPES BOOK (Clases)** | [L2593] | Niveles, Ánima, Experiencia y las 22 clases celestiales. |
| **8. SETTING BOOK (Elsbourg)** | [L1613] | Lore de la ciudad (L1720), los 20 distritos (L1747), viaje y eventos urbanos. |
| **9. MASTER BOOK (Dirección de Juego)** | [L1964] | Rol del DJ, escena, Puntos de Antagonismo y cálculo de nivel de Amenaza (AZ). |
| └── *Diseño de Contenido Custom* | [L9121] | Kits para diseñar estadísticas, armas, escudos, armaduras y poderes celestiales. |
| **10. DLC: FAMA Y FACCIONES** | [L6403] | Organizaciones jugables y NPC, recursos (Tecnología, Fondos), Fama. |
| **11. DLC: VEHÍCULOS** | [L6892] | Uso, tipos (turismo, quad, helicóptero, etc.), mejoras y reparaciones de vehículos. |
| **12. PATCH NOTES** | [L6944] | Historial de versiones y cambios de balance (v0.8.1 → v0.13.4 + borrador 0.14.α). |
| **13. TALLER MECÁNICO** | [L8608] | Taller de clases prototipo, kit de creación de poderes y actitudes enemigas. |

---

## 🛠️ RESUMEN DE REGLAS Y MECÁNICAS CORE

*(Para la versión extendida con tablas de diseño y fórmulas completas, ver [SOTS_Combat_Mechanics.md](SOTS_Combat_Mechanics.md))*

### 1. Resolución de Acciones (Tiradas e Hitos)
* **Tirada Básica:** Se tiran tantos **d6** como el nivel del atributo (1 a 5+) y se suma el resultado.
* **Ventaja / Desventaja:** Se añade un d6 adicional a la tirada. En ventaja se descarta el dado más bajo; en desventaja, el más alto.
* **Hitos (Margen de Éxito):** `Hitos = Resultado de la Tirada - Dificultad (o Tirada del Defensor)`. Definen el daño infligido y la efectividad de las acciones.
* **Tiradas Pasivas:** Cuando el defensor no usa reacciones, su defensa es `Nivel de Atributo x 2` (o `x 3` si es Atributo Celestial).
* **Defensas (v0.13.4):** *Esquivar* = Agilidad · *Bloquear* = **Fuerza** (antes Técnica) · *Desviar* = Técnica · *Resistir* = **Constitución** (acción nueva).
* **Borrador 0.14.α (TBD, aún no canon):** se propone un **sistema de éxitos** (cada d6 de 4-6 = 1 éxito) en lugar de la suma de dados.

### 2. Economía de Acciones en Combate
* **Iniciativa:** Se tira *Voluntad* al inicio del combate. Quien tiene mayor iniciativa obtiene ventaja en sus reacciones defensivas contra objetivos con menor iniciativa.
* **Acciones Básicas:** Cada personaje tiene 1 Acción Principal (AP - usa 100% de dados, 6 casillas) y 1 Acción Secundaria (AS - usa el 50% de dados redondeado hacia arriba, 3 casillas) por turno.
* **Acciones Adicionales (AA):** Se pueden comprar gastando *Aguante (AG)*. Una AP adicional cuesta **60 AG** y una AS cuesta **20 AG**. El límite de AA por turno depende de la carga (0–1 carga: 3 AA; media capacidad: 2 AA; más de media: 1 AA).
* **Reacciones:** Respuestas fuera de turno. Consumen obligatoriamente la AS si no ha sido gastada; si ya se usó, se gasta la reacción propiamente dicha. Existe una **reacción de contraataque por 40 AG** (v0.13.3).
* **Ventaja por iniciativa (v0.13.4):** quien ataca a un objetivo con **menor iniciativa** recibe una **ventaja gratis**, solo durante su propio turno.

### 3. Salud (PS) vs. Aguante (AG) y Estado Expuesto
* **Puntos de Salud (PS):** Reserva vital biológica. Daños *Cortante, Perforante, Fuego, Hielo, Químico/Atómico y Arcano* van **directo a los PS** tras aplicar Resistencias.
* **Aguante (AG):** Energía y estamina activa. Daños *Contundente, Eléctrico y Psíquico* consumen **primero el AG**. Si el AG llega a 0, el remanente penetra a los PS.
* **Expuesto:** Ocurre al llegar a **0 AG**. El personaje no puede moverse, atacar o reaccionar. **Todos los ataques recibidos son automáticamente impactos Críticos**.

### 4. Niveles de Daño
* **Básico:** Se inflige con 1+ hitos.
* **Agravado:** Se activa con 6+ hitos. Se suma al daño básico.
* **Crítico:** Se activa con 12+ hitos (o ataques por la espalda / contra personajes expuestos).
* **Ataque Cargado:** Cuesta 20 AG adicionales antes de tirar. Reduce el umbral de daño agravado a 1 hito.

### 5. Efectos de Estado (Acumulación y Resistencia)
* **Activación:** Se acumulan puntos de efecto con los ataques. Se activa el efecto de estado al alcanzar **3 puntos**. Se reduce 1 punto de acumulación al inicio de cada turno.
* **Resistencia Nativa:** Si el atributo de defensa del objetivo es estrictamente mayor que la potencia del efecto, el efecto se ignora.
* **Tipos de Efecto:**
  * *Corporales (CON):* Herida (gastar AG inflige daño a PS), Parálisis (evasión 0 y no permite esquivar), Cansancio (recuperación de AG limitada a 1), Marca (umbrales de daño reducido en 3 hitos), Fractura (ignora todas las resistencias).
  * *Mentales (MEN):* Confusión (infligir daño devuelve la mitad al atacante), Aturdimiento (reacciones y AA cuestan el doble de AG).
  * *Espirituales (VOL):* Terror (se descartan dados que saquen 1, 2 o 3), Debilidad (daño saliente se reduce al 50%).

---

## 👥 SISTEMA DE ARQUETIPOS Y LAS 22 CLASES (12 PUNTOS)

Todas las clases se construyen mediante un reparto matemático exacto de **12 puntos** entre cuatro pilares:
$$\text{PS-pt} + \text{RS-pt} + \text{AG-pt} + \text{RC-pt} = 12$$

* **PS (Poder 1):** $50 + (50 \times \text{PS-pt})$
* **RS (Poder 1):** $40 \times \text{RS-pt}$
* **AG (Poder 1):** $90 + (10 \times \text{AG-pt})$
* **RC (Recarga):** $(\text{RC-pt} \times 2) + \text{Poder}$

> **Renombres y clases nuevas (0.13.2 → 0.13.4):** **Arácnido → Tejedor**, **Estratega → Especialista**; se añaden **Arquitecto**, **Segador** y **Forja**; **Oniromante eliminado**; los **arquetipos son de libre elección** (ya no atados a clases).

### 🛡️ 1. VANGUARDIA (Combate cercano y absorción)
* **Titán:** PS-pt 4, RS-pt 4, AG-pt 3, RC-pt 1 (PS: 250, RS: 160, AG: 120, RC: 3). Aturdimiento.
* **Destructor:** PS-pt 4, RS-pt 6, AG-pt 1, RC-pt 1 (PS: 250, RS: 240, AG: 100, RC: 3). Herida.
* **Custodio:** PS-pt 2, RS-pt 2, AG-pt 6, RC-pt 2 (PS: 150, RS: 80, AG: 150, RC: 5). Cansancio.
* **Guardián:** PS-pt 3, RS-pt 3, AG-pt 3, RC-pt 3 (PS: 200, RS: 120, AG: 120, RC: 7). Debilidad.
* **Aberrante:** PS-pt 6, RS-pt 3, AG-pt 1, RC-pt 2 (PS: 350, RS: 120, AG: 100, RC: 5). Fractura.
* **Fénix:** PS-pt 4, RS-pt 3, AG-pt 1, RC-pt 4 (PS: 250, RS: 120, AG: 100, RC: 9). Confusión.

### ⚔️ 2. DUELISTA (Precisión, velocidad y daño focalizado)
*(Incluye aquí Arquitecto según el diseño; el corebook lo etiqueta "Táctico".)*
* **Cazador:** PS-pt 3, RS-pt 3, AG-pt 5, RC-pt 1 (PS: 200, RS: 120, AG: 140, RC: 3). Marca.
* **Nocturno:** PS-pt 3, RS-pt 3, AG-pt 2, RC-pt 4 (PS: 200, RS: 120, AG: 110, RC: 9). Terror.
* **Velocista:** PS-pt 3, RS-pt 2, AG-pt 6, RC-pt 1 (PS: 200, RS: 80, AG: 150, RC: 3). Alta Evasión.
* **Arácnido / Tejedor:** PS-pt 2, RS-pt 3, AG-pt 5, RC-pt 2 (PS: 150, RS: 120, AG: 140, RC: 5). Parálisis.
* **Lobo:** PS-pt 5, RS-pt 1, AG-pt 3, RC-pt 3 (PS: 300, RS: 40, AG: 120, RC: 7). Herida.
* **Eléctrico:** PS-pt 3, RS-pt 2, AG-pt 3, RC-pt 4 (PS: 200, RS: 80, AG: 120, RC: 9). Aturdimiento.
* **Futurista:** PS-pt 2, RS-pt 5, AG-pt 3, RC-pt 2 (PS: 150, RS: 200, AG: 120, RC: 5). Fractura.
* **Múltiple:** PS-pt 3, RS-pt 4, AG-pt 4, RC-pt 1 (PS: 200, RS: 160, AG: 130, RC: 3). Clones.
* **Arquitecto:** PS-pt 3, RS-pt 4, AG-pt 2, RC-pt 3 (PS: 200, RS: 160, AG: 110, RC: 7). Cansancio.

### 🧠 3. ESTRATEGA / ESPECIALISTA (Control del entorno, energía y ánima)
* **Psiónico:** PS-pt 1, RS-pt 2, AG-pt 3, RC-pt 6 (PS: 100, RS: 80, AG: 120, RC: 13). Confusión.
* **Chamán:** PS-pt 3, RS-pt 2, AG-pt 4, RC-pt 3 (PS: 200, RS: 80, AG: 130, RC: 7). Fractura.
* **Cronomante:** PS-pt 1, RS-pt 1, AG-pt 5, RC-pt 5 (PS: 100, RS: 40, AG: 140, RC: 11). Parálisis.
* **Cósmico:** PS-pt 2, RS-pt 3, AG-pt 2, RC-pt 5 (PS: 150, RS: 120, AG: 110, RC: 11). Debilidad.
* **Ilusionista:** PS-pt 2, RS-pt 3, AG-pt 4, RC-pt 3 (PS: 150, RS: 120, AG: 130, RC: 7). Marca.
* **Segador:** PS-pt 2, RS-pt 1, AG-pt 3, RC-pt 6 (PS: 150, RS: 40, AG: 120, RC: 13). Terror.
* **Forja:** PS-pt 3, RS-pt 1, AG-pt 3, RC-pt 5 (PS: 200, RS: 40, AG: 120, RC: 11). Fractura.

---

## 🗺️ ELSBOURG (DISTRITOS Y VIAJE)

Elsbourg está dividida en 20 distritos principales:
1. **Citadelle:** Centro de poder y fortificaciones.
2. **Villeneuve:** Zona residencial de clase media-alta.
3. **St. Jérôme:** Calles antiguas y monumentos religiosos.
4. **Artisans:** Distrito industrial y talleres de forja.
5. **Kunst:** Área bohemia, galerías de arte y teatros.
6. **Trinité:** Edificios financieros y corporativos.
7. **Port des Arts:** Muelles, almacenes y comercio marítimo.
8. **Étoile:** Mansiones de la élite de Elsbourg.
9. **Petite Espagne:** Barrio multicultural con tabernas y mercados activos.
10. **Monteverde:** Parques urbanos y zonas verdes controladas.
11. **Deux Rois:** Zonas divididas por pandillas rivales.
12. **Gothique:** Arquitectura oscura y cementerios.
13. **Cité Bleue:** Viviendas sociales y alta tasa de delincuencia.
14. **Alcourt:** Mercado central de suministros.
15. **Bellevue:** Colinas residenciales.
16. **La Rose:** Distrito rojo, clubes nocturnos y ocio.
17. **Arc-en-Ciel:** Laboratorios científicos y de tecnología experimental.
18. **Lauriers:** Oficinas gubernamentales y administración.
19. **St. Clair:** Zona obrera y puertos industriales.
20. **St. Éveil:** Periferia misteriosa en ruinas.

---

## 👑 DIRECCIÓN DE JUEGO Y SISTEMA DE AMENAZA (AZ)

* **Calculadora de Amenaza:** Escala de AZ 0.25 a AZ 20 (detallada en [SOTS_Combat_Mechanics.md](SOTS_Combat_Mechanics.md#7-sistema-de-amenaza-az-y-escala-de-encuentros)).
* **Recompensas:**
  * $\text{EXP Estándar} = \text{AZ} \times 25$
  * $\text{EXP Élite} = \text{AZ} \times 50$
  * $\text{EXP Boss} = \text{AZ} \times 100$
* **Puntos de Antagonismo:** El DJ acumula puntos con pifias de los PJ para invocar refuerzos o detonar eventos de fase en Jefes.
