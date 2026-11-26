# 01 — Propuesta y Estructura del Trabajo Fin de Grado

## Documento de Definición Académica, Estratégica y Metodológica

**Título del documento:** Propuesta de Trabajo Fin de Grado: Ingeniería Matemática del Equilibrio en Juegos de Rol de Mesa y Calibración del Sistema *Sons of the Sky* (SOTS v0.14)
**Autor:** TBD Autor <!-- TODO: sustituir por el nombre legal del estudiante -->
**Tutor académico:** TBD Tutor <!-- TODO: sustituir por el nombre del tutor asignado por la UEM -->
**Universidad:** Universidad Europea de Madrid — Escuela STEAM
**Titulación:** Grado en Ingeniería Matemática en Ciencia de Datos (240 ECTS)
**Curso académico:** 2026–2027
**Versión:** 1.0 — Documento de trabajo interno
**Fecha:** Noviembre de 2026

---

## Índice del Documento

1. Datos académicos del Grado y enfoque estratégico ante el Tribunal
2. Propuestas de título oficial (español e inglés)
3. Objetivos del TFG: objetivo general y objetivos específicos
4. Hipótesis falsables
5. Índice detallado de la memoria (capítulos 1 a 9 y anexos)
6. Matriz oficial de trazabilidad de competencias UEM
7. Planificación temporal (300 horas / 12 ECTS)

---

## 1. Datos Académicos del Grado y Enfoque Estratégico ante el Tribunal

### 1.1. Marco institucional y normativo

El presente Trabajo Fin de Grado (en adelante, TFG) se desarrolla en el marco del **Grado en Ingeniería Matemática en Ciencia de Datos** de la **Escuela STEAM** de la **Universidad Europea de Madrid (UEM)**. Se trata de una titulación de **240 ECTS** estructurada en cuatro cursos académicos, con un marcado carácter cuantitativo e interdisciplinar que integra formación matemática fundamental (álgebra lineal, cálculo diferencial e integral, matemática discreta, probabilidad y procesos estocásticos), formación estadística avanzada (inferencia, estadística computacional, regresión multivariable, aprendizaje automático, econometría) y formación en ingeniería de datos (bases de datos, proyectos de open data y big data, visualización de datos).

El TFG constituye la asignatura de síntesis del plan de estudios, con un cómputo de **12 ECTS**, equivalente a **300 horas** de dedicación efectiva del estudiante, y se identifica con el código **9840002407**. Su función curricular es la demostración integrada de las competencias adquiridas a lo largo del Grado mediante la resolución de un problema abierto, complejo y metodológicamente riguroso, que exige la aplicación conjunta de herramientas matemáticas, estadísticas y computacionales a un dominio de aplicación real y verificable empíricamente.

El TFG se rige por la normativa de la UEM en materia de trabajos fin de grado, que exige, entre otros requisitos: (i) la originalidad e inéditos del trabajo; (ii) la existencia de un tutor académico que supervise el desarrollo metodológico; (iii) la defensa pública ante un tribunal evaluador; (iv) la adecuación del trabajo a las competencias del título; y (v) la presentación de una memoria escrita con formato académico normalizado y un conjunto de anexos técnicos que permitan la reproducibilidad de los resultados.

### 1.2. Enfoque estratégico ante el Tribunal Evaluador (CP03)

La decisión estratégica más relevante de esta propuesta consiste en definir con precisión **qué tipo de trabajo es este TFG y qué tipo de trabajo no es**. Esta delimitación no es una cuestión meramente retórica: condiciona la composición del tribunal, los criterios de evaluación aplicables, la naturaleza de las preguntas que el estudiante recibirá en la defensa y, en última instancia, la calificación del trabajo.

**El TFG no se presenta como un ensayo de diseño de juegos ni como un tratado de narrativa o worldbuilding.** No se evalúa la originalidad creativa del sistema *Sons of the Sky*, ni la calidad literaria de su trasfondo, ni la elegancia estética de sus mecánicas. Un trabajo planteado en esos términos quedaría fuera del marco competencial de un Grado en Ingeniería Matemática en Ciencia de Datos y expondría al estudiante a preguntas para las que su formación no le habilita preferentemente.

**El TFG se presenta, por el contrario, como un proyecto de Ingeniería Matemática y Ciencia de Datos Aplicada.** El objeto formal del trabajo es la construcción de un marco cuantitativo para modelar, auditar, comparar y optimizar sistemas de equilibrio numérico. El dominio de aplicación —los sistemas de equilibrio basados en *Challenge Rating* (CR), puntos de experiencia (XP) y niveles de amenaza en juegos de rol de mesa (TTRPGs)— y el banco de pruebas empírico —el sistema propio *Sons of the Sky* en su versión 0.14 (SOTS v0.14)— son el *campo de aplicación* de dicho marco, no su finalidad última.

Esta distinción se materializa en el conjunto de herramientas matemáticas y computacionales que constituyen el núcleo metodológico del trabajo:

- **Probabilidad discreta:** derivación analítica exacta de distribuciones de variables aleatorias discretas asociadas a mecánicas de resolución (estadísticos de orden, sumas de dados, pools de éxito, diferencias de binomiales).
- **Procesos estocásticos:** modelado del combate por turnos como cadena de Markov absorbente finita, con cálculo de probabilidades de absorción, tiempos esperados de absorción y distribuciones de cuasi-estacionariedad.
- **Ecuaciones diferenciales y sistemas dinámicos:** aplicación de las leyes de Lanchester (lineal y cuadrática) como aproximación determinista de la dinámica de fuerzas, y análisis de la estabilidad de los equilibrios resultantes.
- **Inferencia estadística:** construcción de intervalos de confianza, contrastes de hipótesis y análisis de potencia sobre los resultados de simulaciones de Monte Carlo.
- **Regresión multivariable y aprendizaje automático:** modelos lineales generalizados (GLM), regresión logística, Random Forest, XGBoost, análisis de componentes principales (PCA) y clustering para auditar empíricamente la relación entre el nivel de desafío declarado y la letalidad efectiva.
- **Análisis de sensibilidad global:** descomposición de la varianza mediante índices de Sobol de primer orden y de orden total, para identificar qué parámetros del sistema explican la mayor parte de la incertidumbre en los resultados de combate.
- **Optimización con restricciones:** formulación y resolución de problemas de optimización (programación lineal, cuadrática y no lineal con restricciones) para derivar funciones de coste calibradas y leyes de escalado.

El tribunal evaluará, por tanto, la **solidez matemática de los modelos**, la **corrección estadística de las inferencias**, la **calidad ingenieril del pipeline de datos**, la **reproducibilidad computacional de los resultados** y la **capacidad de traducir conclusiones cuantitativas en recomendaciones de diseño verificables**. La narrativa del juego, en la medida en que aparezca, lo hará exclusivamente como variable de contexto o como restricción de modelado (por ejemplo, la noción de "ficción no-markoviana" en sistemas narrativos), nunca como objeto de análisis literario.

### 1.3. Justificación de la elección del dominio de aplicación

La elección de los TTRPGs como dominio de aplicación no es arbitraria ni caprichosa; responde a un conjunto de propiedades que lo convierten en un **laboratorio matemático excepcionalmente fértil**:

1. **Discreción y trazabilidad:** las mecánicas se expresan mediante dados, umbrales y recursos discretos, lo que permite derivaciones analíticas exactas y verificables, no aproximaciones.
2. **Disponibilidad de datos públicos:** existen bases de datos abiertas y masivas de bestiarios (D&D 5e SRD, Pathfinder 2e bajo licencia ORC) que permiten construir un corpus empírico sustancial sin problemas de licenciamiento.
3. **Diversidad de filosofías de diseño:** el ecosistema TTRPG contiene sistemas con enfoques radicalmente distintos (escalado vertical, precisión acotada, varianza controlada, impacto determinista, ficción no-markoviana), lo que permite un análisis comparativo con invariantes matemáticos bien definidos.
4. **Relevancia industrial:** la industria del juego (videojuegos, juegos de mesa, diseño de sistemas) emplea perfiles capaces de auditar numéricamente el equilibrio; el TFG demuestra competencias directamente transferibles.
5. **Existencia de un sistema propio:** SOTS v0.14 proporciona un banco de pruebas controlado, con anomalías documentadas y observables, que permite validar el marco propuesto en un caso de calibración real.

### 1.4. Posicionamiento del trabajo en el panorama académico

La literatura académica sobre TTRPGs se ha desarrollado históricamente en el ámbito de los *game studies*, con enfoques cualitativos, etnográficos y de diseño. La contribución de este TFG no compite con esa tradición, sino que la complementa desde una perspectiva ausente en ella: la **formalización matemática rigurosa y la auditoría estadística empírica**. El trabajo se inscribe, por tanto, en la intersección entre la investigación operativa, la estadística aplicada, la ciencia de datos y el diseño de sistemas, y aspira a producir artefactos metodológicos (modelos, métricas, pipelines, funciones de coste) reutilizables más allá del dominio concreto de los TTRPGs.

---

## 2. Propuestas de Título Oficial

Se presentan tres propuestas de título, ordenadas por recomendación estratégica. La propuesta A es la recomendada por su alineación explícita con el perfil competencial del Grado y con la estrategia ante el tribunal descrita en la sección 1.2.

### 2.1. Opción A (Recomendada — Énfasis en Ingeniería Matemática y Ciencia de Datos)

**Título en español:**

> *Ingeniería Matemática del Equilibrio en Juegos de Rol de Mesa: Modelado Probabilístico, Procesos Estocásticos y Aprendizaje Estadístico Aplicados al Análisis Comparativo de Sistemas y a la Calibración de Sons of the Sky (SOTS)*

**Título en inglés:**

> *Mathematical Engineering of Balance in Tabletop Role-Playing Games: Probabilistic Modelling, Stochastic Processes, and Statistical Learning Applied to Comparative System Analysis and the Calibration of Sons of the Sky (SOTS)*

**Justificación:** el título sitúa en primer lugar la disciplina ("Ingeniería Matemática"), explicita las tres familias metodológicas nucleares (modelado probabilístico, procesos estocásticos, aprendizaje estadístico) y presenta el dominio de aplicación y el caso de calibración como objetos secundarios. Es el título que mejor comunica al tribunal que el trabajo es de Ingeniería Matemática y Ciencia de Datos, no de diseño de juegos.

### 2.2. Opción B (Énfasis en Auditoría de CR y Optimización)

**Título en español:**

> *Modelos Matemáticos y Estadísticos para el Balance de Encuentros en TTRPGs: Auditoría Cuantitativa de Sistemas de Nivel de Desafío (CR) y Formalización de un Sistema Propio*

**Justificación:** el título enfatiza la auditoría cuantitativa del *Challenge Rating* y la formalización del sistema propio. Es una opción sólida, aunque ligeramente menos ambiciosa en la comunicación de la componente de aprendizaje estadístico y de la comparación multi-sistema.

### 2.3. Opción C (Énfasis en Dinámica de Combate y Simulación)

**Título en español:**

> *Del Dado a la Dinámica: Cadenas de Markov, Leyes de Lanchester y Simulación de Monte Carlo para el Análisis Comparativo y Optimización del Equilibrio en Juegos de Rol*

**Justificación:** el título destaca las herramientas de procesos estocásticos y simulación, con un tono más divulgativo ("Del Dado a la Dinámica"). Es atractivo, pero su carácter metafórico puede restar formalidad ante un tribunal de perfil matemático. Se recomienda únicamente si el tribunal valora explícitamente la comunicación científica de alto impacto.

### 2.4. Recomendación final

Se recomienda la **Opción A** por tres razones: (i) alinea el título con la estrategia CP03 de presentación como proyecto de Ingeniería Matemática y Ciencia de Datos; (ii) cubre las tres familias metodológicas que estructuran los objetivos específicos; y (iii) menciona explícitamente el caso de calibración (SOTS), lo que facilita la justificación de la componente aplicada ante el tribunal.

---

## 3. Objetivos del TFG

### 3.1. Objetivo General (OG)

> **OG:** Desarrollar un marco matemático, estadístico y computacional riguroso para modelar, auditar y comparar el equilibrio mecánico en sistemas TTRPG (clásicos, modernos tácticos y narrativos) y aplicarlo a la formalización axiomática y calibración empírica del sistema propio *Sons of the Sky (SOTS v0.14)*.

El OG integra tres dimensiones inseparables: una dimensión **teórica** (construcción de modelos matemáticos del equilibrio), una dimensión **empírica** (auditoría estadística de sistemas existentes mediante datos públicos) y una dimensión **aplicada** (formalización y calibración de SOTS). El cumplimiento del OG exige, por tanto, que las tres dimensiones se materialicen en artefactos verificables: modelos analíticos, pipelines de datos, resultados de simulación, funciones de coste calibradas y documentación reproducible.

### 3.2. Objetivos Específicos (OE1–OE6)

#### OE1 — Probabilidad Discreta: formalización analítica de las mecánicas de resolución

Formalizar analíticamente las distribuciones de probabilidad exacta de las mecánicas de resolución empleadas por los sistemas objeto de estudio, incluyendo:

- **Estadísticos de orden en $d20$:** distribución del máximo, mínimo y $k$-ésimo orden de $n$ tiradas de un dado de veinte caras, con y sin ventaja/desventaja, y su relación con la probabilidad de éxito frente a umbrales de clase de armadura (CA) o dificultad (CD).
- **Desplazamiento lineal $\pm 10$:** caracterización de la modificación del espacio muestral y de la función de masa de probabilidad cuando se aplica un modificador aditivo constante, con análisis de la pérdida de información en los extremos de la distribución (efecto de truncamiento en $[1,20]$).
- **Suma de $2\text{d}6$ y $2\text{d}10$:** derivación de la distribución de convolución, cálculo de momentos (media, varianza, asimetría, curtosis) y comparación con aproximaciones normales, con análisis del error de aproximación en las colas.
- **Pools de éxito máximo:** modelado de mecánicas de dado único con éxitos múltiples, incluyendo la distribución del número de éxitos, la probabilidad de al menos un éxito y la distribución del éxito máximo.
- **Diferencia de distribuciones binomiales opuestas $X\text{d}6$ en SOTS:** derivación de la distribución de la diferencia entre dos pools de dados de seis caras, cálculo de la función de masa conjunta, análisis de la simetría y de la probabilidad de empate, y comparación con la aproximación normal para $X$ grande.

**Entregable:** capítulo de fundamentos probabilísticos con demostraciones formales, tablas de distribuciones exactas y código reproducible de verificación numérica.

#### OE2 — Procesos Estocásticos y Dinámica: modelado del combate por turnos

Modelar el combate por turnos como una **cadena de Markov absorbente finita** y como un **sistema dinámico discreto** sujeto a las Leyes de Lanchester, cuantificando el impacto de la economía de acciones. En concreto:

- Definición del espacio de estados $\mathcal{S}$ (combinaciones de puntos de salud, estados de condición y recursos de acción de los combatientes).
- Construcción de la matriz de transición $\mathbf{P}$ y de la submatriz fundamental $\mathbf{N} = (\mathbf{I} - \mathbf{Q})^{-1}$, con cálculo de las probabilidades de absorción y de los tiempos esperados de absorción.
- Análisis de la **Ley Lineal de Lanchester** (combate por objetivos individuales) y de la **Ley Cuadrática de Lanchester** (fuego concentrado), con derivación de las condiciones de superioridad y de las trayectorias de las fuerzas.
- Cuantificación del **impacto de la economía de acciones**: número de acciones, reacciones y acciones bonus por ronda, y su efecto sobre la tasa de reducción de fuerzas.

**Entregable:** capítulo de procesos estocásticos y dinámica con el modelo markoviano formalizado, el análisis de Lanchester y los resultados de simulación de validación.

#### OE3 — Ciencia de Datos y Auditoría Empírica: pipeline ETL y análisis de discrepancia

Construir un **pipeline ETL** sobre bases de datos públicas de bestiarios (D&D 5e SRD, Pathfinder 2e ORC, SOTS) y auditar mediante técnicas estadísticas y de aprendizaje automático la discrepancia entre el nivel de desafío publicado (CR / Nivel / AZ) y la letalidad matemática simulada. El pipeline comprenderá:

- **Extracción:** ingestión de datos desde fuentes públicas (SRD 5.1, ORC de Pathfinder 2e, documentación de SOTS), con normalización de esquemas y control de versiones.
- **Transformación:** limpieza, imputación controlada, ingeniería de características (EHP, DPR, EDPR, TTK, CV, entropía) y construcción del conjunto de datos analítico.
- **Carga y análisis:** almacenamiento en formato reproducible (Parquet/SQLite) y análisis mediante regresión multivariable, modelos lineales generalizados (GLM), Random Forest, XGBoost, PCA y clustering.

**Entregable:** repositorio de código del pipeline, conjunto de datos documentado, informe de auditoría con métricas de discrepancia (MAE, RMSE, $R^2$, AUC) y visualizaciones.

#### OE4 — Taxonomía Comparativa: invariantes matemáticos de las filosofías de diseño

Comparar cuantitativamente las filosofías de diseño de los sistemas TTRPG según sus **invariantes matemáticos**:

- **Escalado vertical:** crecimiento monotónico de las magnitudes (HP, daño, bonificadores) con el nivel; invariante: pendiente media del escalado y ratio de crecimiento exponencial.
- **Precisión acotada:** bonificadores acotados y dependencia de la tirada; invariante: entropía de la distribución de resultados y varianza del margen de éxito.
- **Varianza controlada:** mecanismos que reducen la dispersión (ventaja, pools, grados de éxito); invariante: coeficiente de variación $\text{CV}$ y curtosis.
- **Impacto determinista:** mecánicas con resultados fijos o cuasi-fijos; invariante: entropía de Shannon baja y $\text{CV}$ próximo a cero.
- **Ficción no-markoviana:** sistemas en los que el estado futuro depende de la narración y no solo del estado mecánico; invariante: ruptura de la propiedad de Markov y necesidad de variables de estado narrativas.

Las métricas transversales de comparación serán: el tiempo esperado hasta la muerte del oponente ($\mathbb{E}[\text{TTK}]$), el coeficiente de variación ($\text{CV}$), la entropía de Shannon de la distribución de resultados y los índices de sensibilidad de Sobol.

**Entregable:** capítulo de taxonomía comparativa con la matriz de invariantes por sistema y el análisis cruzado.

#### OE5 — Formalización y Diagnóstico de SOTS v0.14

Formalizar el espacio de estados acoplado $(\text{PS}, \text{AG}, \text{RC})$ del sistema SOTS, el simplex de clases de 12 puntos, y diagnosticar matemáticamente las anomalías de la actual `Calculadora AZ`. Los diagnósticos específicos son:

1. **Media no ponderada de vecinos más cercanos:** la calculadora promedia aritméticamente las 7 columnas de la tabla sin ponderar por relevancia mecánica, lo que introduce sesgo e ignora la estructura de covarianza entre variables.
2. **No-linealidad ReLU del blindaje/RS:** el truncamiento $\max(0, D - \text{RS})$ introduce una no-linealidad convexa que el promedio lineal no captura, generando una sobreestimación sistemática de la eficacia de las armas de presupuesto fijo.
3. **Transición de fase en $\text{AG} = 0$ (*Expuesto*):** el estado *Expuesto* actúa como estado absorbente de facto, produciendo una discontinuidad en la tasa de victoria que el modelo lineal no reproduce.
4. **Discrepancias en el escalado de jefes por grupo $N$:** el escalado actual no sigue una ley consistente con las leyes de Lanchester, lo que produce desviaciones sistemáticas en escenarios con $N \in \{1..5\}$ personajes.

**Entregable:** capítulo de formalización de SOTS con la definición axiomática del espacio de estados, el diagnóstico matemático de cada anomalía y la evidencia empírica de su impacto.

#### OE6 — Optimización y Validación Monte Carlo

Derivar, mediante **optimización restringida** y **regresión sobre simulaciones de Monte Carlo**, una nueva función de coste de Amenaza ($\text{AZ}^*$) y una ley de escalado de jefes para SOTS que estabilicen la probabilidad de victoria y el tiempo de combate ($\text{TTK}$). El procedimiento comprenderá:

- Diseño del experimento factorial y del banco de pruebas de escenarios multipersonaje ($N \in \{1..5\}$).
- Ejecución de simulaciones de Monte Carlo con tamaño muestral justificado por análisis de potencia.
- Ajuste de un modelo de regresión (logística para probabilidad de victoria, lineal/GAM para TTK) sobre los resultados simulados.
- Formulación del problema de optimización restringida: minimizar la discrepancia entre la Amenaza declarada y la Amenaza efectiva, sujeto a restricciones de monotonía, continuidad y cotas.
- Validación cruzada y comparación del error de calibración frente a la tabla 0.14 actual.

**Entregable:** capítulo de optimización y validación con la función $\text{AZ}^*$, la ley de escalado de jefes, los resultados de validación y la comparación cuantitativa de error.

### 3.3. Relación entre objetivos, hipótesis y capítulos

| Objetivo | Hipótesis asociada | Capítulo principal | Artefacto verificable |
|---|---|---|---|
| OE1 | H1, H2 | Cap. 3 | Distribuciones exactas y código de verificación |
| OE2 | H1, H2 | Cap. 4 | Modelo markoviano y análisis de Lanchester |
| OE3 | H1 | Cap. 5 | Pipeline ETL y auditoría estadística |
| OE4 | H2 | Cap. 6 | Matriz de invariantes comparativos |
| OE5 | H3 | Cap. 7 | Diagnóstico matemático de SOTS |
| OE6 | H4 | Cap. 8 | Función $\text{AZ}^*$ y ley de escalado |

---

## 4. Hipótesis Falsables

Las hipótesis se formulan de manera **falsable**, esto es, con un criterio explícito de refutación empírica y con la especificación del contraste estadístico que se empleará para evaluarlas. Todas ellas se evaluarán sobre el banco de pruebas descrito en el capítulo 8 de la memoria.

### 4.1. H1 — Inconsistencia del CR en sistemas de precisión acotada frente a escalado relativo

> **H1:** El CR publicado en D&D 5e presenta un error absoluto medio (MAE) significativamente superior al sistema de niveles de Pathfinder 2e al predecir la probabilidad de victoria simulada, debido al peso subestimado de la economía de acciones (Ley Cuadrática de Lanchester).

**Criterio de falsación:** si el MAE del CR de D&D 5e no es significativamente superior al de Pathfinder 2e (contraste de Wilcoxon para muestras pareadas, $\alpha = 0.05$, corrección de Holm-Bonferroni para comparaciones múltiples), la hipótesis queda refutada. El análisis se controlará por nivel de encuentro y composición del grupo para evitar confusión.

### 4.2. H2 — Dominancia de la economía de acciones

> **H2:** El análisis de sensibilidad global (índices de Sobol) demostrará que el número de acciones/reacciones por ronda explica mayor varianza en la probabilidad de victoria que incrementos marginales equivalentes en salud (HP/PS) o defensa pasiva.

**Criterio de falsación:** si el índice de Sobol de orden total ($S_{T_i}$) del parámetro "acciones por ronda" no es el mayor de todos los parámetros evaluados, o si su diferencia respecto al segundo no es estadísticamente significativa (intervalos de confianza bootstrap al 95%), la hipótesis queda refutada.

### 4.3. H3 — Anomalía ReLU y colapso en la `Calculadora AZ` de SOTS v0.14

> **H3:** La caída abrupta de la tasa de victoria observada en el simulador de SOTS entre $\text{AZ } 1$ y $\text{AZ } 3$ (de ~90% a ~0%) es consecuencia matemática directa de dos factores no lineales ignorados por el promedio aritmético de 7 columnas: (a) el truncamiento $\max(0, D - \text{RS})$ frente a armas de presupuesto fijo, y (b) la transición de fase absorbente del estado *Expuesto* ($\text{AG} = 0$).

**Criterio de falsación:** si un modelo que incorpora explícitamente ambos factores no reproduce la caída observada (error de reconstrucción superior al 10% en la tasa de victoria simulada), o si la desactivación de cualquiera de los dos factores no elimina la discontinuidad, la hipótesis queda refutada.

### 4.4. H4 — Calibración mediante optimización

> **H4:** Una métrica de Amenaza $\text{AZ}^*$ ponderada por regresión logística/EHP-EDPR y un escalado de jefes derivado de las leyes de Lanchester reducen el error de calibración de SOTS en más de un 50% respecto a la tabla 0.14 actual en un banco de pruebas de escenarios multipersonaje ($N \in \{1..5\}$).

**Criterio de falsación:** si la reducción del error de calibración (medido como MAE entre la Amenaza declarada y la Amenaza efectiva simulada) es inferior al 50% en el conjunto de validación, o si la mejora no se mantiene en al menos cuatro de los cinco tamaños de grupo evaluados, la hipótesis queda refutada.

### 4.5. Matriz de hipótesis, variables y técnicas

| Hipótesis | Variable independiente | Variable dependiente | Técnica principal | Capítulo |
|---|---|---|---|---|
| H1 | Sistema (D&D 5e / PF2e) | MAE de probabilidad de victoria | Wilcoxon pareado + regresión | 5 |
| H2 | Acciones, HP, defensa | Varianza de probabilidad de victoria | Índices de Sobol | 4, 6 |
| H3 | $\text{AZ}$, RS, AG | Tasa de victoria simulada | Modelo no lineal + ablación | 7 |
| H4 | $\text{AZ}^*$, escalado de jefes | Error de calibración (MAE) | Optimización + validación cruzada | 8 |

---

## 5. Índice Detallado de la Memoria

La memoria se estructura en nueve capítulos y un conjunto de anexos técnicos, conforme al formato académico normalizado de la UEM. Se indica para cada capítulo su extensión orientativa y su función en el conjunto del trabajo.

### Capítulo 1 — Introducción y Planteamiento del Problema

1.1. Contexto y motivación: el equilibrio como problema matemático en los TTRPGs
1.2. Justificación de la relevancia académica e industrial
1.3. Planteamiento del problema y preguntas de investigación
1.4. Objetivos general y específicos
1.5. Hipótesis falsables y criterios de refutación
1.6. Metodología general y estructura de la memoria
1.7. Contribuciones originales del trabajo

*Extensión orientativa: 12–15 páginas.*

### Capítulo 2 — Estado del Arte y Marco Teórico

2.1. Historia y tipología de los sistemas TTRPG
2.2. Sistemas de equilibrio numérico: CR, XP, niveles y amenaza
2.3. Literatura académica sobre *game balance* y *game studies*
2.4. Fundamentos matemáticos: probabilidad discreta, procesos estocásticos, dinámica de sistemas
2.5. Fundamentos estadísticos: inferencia, regresión, aprendizaje automático
2.6. Análisis de sensibilidad global: métodos de Sobol
2.7. Optimización con restricciones: formulación y algoritmos
2.8. Lagunas en la literatura y posicionamiento del TFG

*Extensión orientativa: 20–25 páginas.*

### Capítulo 3 — Fundamentos Probabilísticos de las Mecánicas de Resolución (OE1)

3.1. Formalización del espacio muestral y de las variables aleatorias discretas
3.2. Estadísticos de orden en $d20$: distribuciones exactas de máximo, mínimo y $k$-ésimo orden
3.3. Ventaja y desventaja: análisis de la modificación de la distribución
3.4. Desplazamiento lineal $\pm 10$: truncamiento y pérdida de información en los extremos
3.5. Sumas de $2\text{d}6$ y $2\text{d}10$: convolución, momentos y aproximación normal
3.6. Pools de éxito máximo: distribución del número de éxitos y del éxito máximo
3.7. Diferencia de binomiales opuestas $X\text{d}6$: distribución exacta y aproximación
3.8. Verificación numérica y tablas de referencia

*Extensión orientativa: 25–30 páginas.*

### Capítulo 4 — Modelado Estocástico y Dinámico del Combate (OE2)

4.1. El combate por turnos como cadena de Markov absorbente
4.2. Definición del espacio de estados $\mathcal{S}$ y de la matriz de transición $\mathbf{P}$
4.3. Submatriz fundamental $\mathbf{N} = (\mathbf{I} - \mathbf{Q})^{-1}$ y tiempos esperados de absorción
4.4. Probabilidades de absorción y análisis de cuasi-estacionariedad
4.5. Ley Lineal de Lanchester: derivación y condiciones de superioridad
4.6. Ley Cuadrática de Lanchester: derivación y trayectorias de fuerzas
4.7. Economía de acciones: formalización y cuantificación del impacto
4.8. Validación cruzada entre el modelo markoviano y la simulación de Monte Carlo

*Extensión orientativa: 25–30 páginas.*

### Capítulo 5 — Pipeline de Datos y Auditoría Empírica de Sistemas (OE3)

5.1. Diseño del pipeline ETL: fuentes, esquemas y control de versiones
5.2. Extracción: SRD 5.1, ORC de Pathfinder 2e y documentación de SOTS
5.3. Transformación: limpieza, imputación e ingeniería de características
5.4. Métricas derivadas: EHP, DPR, EDPR, TTK, CV y entropía
5.5. Análisis de discrepancia: regresión multivariable y GLM
5.6. Modelos de aprendizaje automático: Random Forest, XGBoost, PCA y clustering
5.7. Resultados de la auditoría: MAE, RMSE, $R^2$ y AUC por sistema
5.8. Discusión e interpretación de las discrepancias

*Extensión orientativa: 25–30 páginas.*

### Capítulo 6 — Taxonomía Comparativa de Filosofías de Diseño (OE4)

6.1. Definición de las cinco filosofías de diseño
6.2. Invariantes matemáticos por filosofía: $\mathbb{E}[\text{TTK}]$, $\text{CV}$, entropía de Shannon
6.3. Índices de sensibilidad de Sobol como métrica transversal
6.4. Matriz comparativa y análisis cruzado
6.5. Implicaciones para el diseño de sistemas

*Extensión orientativa: 20–25 páginas.*

### Capítulo 7 — Formalización y Diagnóstico de SOTS v0.14 (OE5)

7.1. Axiomática del sistema: espacio de estados $(\text{PS}, \text{AG}, \text{RC})$
7.2. El simplex de clases de 12 puntos: definición y propiedades
7.3. Diagnóstico de la media no ponderada de vecinos más cercanos
7.4. Diagnóstico de la no-linealidad ReLU del blindaje/RS
7.5. Diagnóstico de la transición de fase en $\text{AG} = 0$ (*Expuesto*)
7.6. Diagnóstico de las discrepancias en el escalado de jefes por grupo $N$
7.7. Evidencia empírica del impacto de cada anomalía
7.8. Conclusiones del diagnóstico

*Extensión orientativa: 25–30 páginas.*

### Capítulo 8 — Optimización, Calibración y Validación Monte Carlo (OE6)

8.1. Diseño del experimento factorial y del banco de pruebas ($N \in \{1..5\}$)
8.2. Simulación de Monte Carlo: tamaño muestral y análisis de potencia
8.3. Ajuste del modelo de regresión logística para probabilidad de victoria
8.4. Ajuste del modelo lineal/GAM para TTK
8.5. Formulación del problema de optimización restringida
8.6. Derivación de la función de coste $\text{AZ}^*$
8.7. Derivación de la ley de escalado de jefes
8.8. Validación cruzada y comparación con la tabla 0.14
8.9. Análisis de robustez y de sensibilidad de la solución

*Extensión orientativa: 30–35 páginas.*

### Capítulo 9 — Conclusiones, Limitaciones y Trabajo Futuro

9.1. Recapitulación de objetivos y grado de cumplimiento
9.2. Contraste de hipótesis y conclusiones principales
9.3. Contribuciones metodológicas y artefactos producidos
9.4. Limitaciones del estudio
9.5. Líneas de trabajo futuro
9.6. Reflexión sobre las competencias adquiridas

*Extensión orientativa: 10–12 páginas.*

### Anexos

- **Anexo A —** Demostraciones matemáticas completas (distribuciones, cadenas de Markov, Lanchester)
- **Anexo B —** Repositorio de código y manual de reproducibilidad
- **Anexo C —** Diccionario de datos del pipeline ETL
- **Anexo D —** Tablas de resultados de simulación y de auditoría
- **Anexo E —** Documentación axiomática de SOTS v0.14
- **Anexo F —** Glosario de términos matemáticos y de dominio
- **Anexo G —** Bibliografía y referencias normativas

*Extensión orientativa de anexos: 30–40 páginas.*

### Resumen de extensión

| Componente | Páginas orientativas |
|---|---|
| Capítulos 1–2 | 32–40 |
| Capítulos 3–4 | 50–60 |
| Capítulos 5–6 | 45–55 |
| Capítulos 7–8 | 55–65 |
| Capítulo 9 | 10–12 |
| Anexos | 30–40 |
| **Total** | **222–272** |

---

## 6. Matriz Oficial de Trazabilidad de Competencias UEM

La siguiente matriz cruza las competencias del Grado en Ingeniería Matemática en Ciencia de Datos (CON01–CON11, CP01–CP14, HAB01–HAB13) con las asignaturas del plan de estudios y con el capítulo o entregable exacto del TFG en el que se demuestra su adquisición.

### 6.1. Competencias de conocimiento (CON)

| Código | Competencia | Asignatura(s) del Grado | Demostración en el TFG | Capítulo / Entregable |
|---|---|---|---|---|
| CON01 | Álgebra lineal y geometría | Álgebra | Matriz de transición $\mathbf{P}$, submatriz fundamental $\mathbf{N}$, PCA y clustering | Cap. 4, Cap. 5 |
| CON02 | Cálculo diferencial e integral | Cálculo I, Cálculo II | Derivación de las leyes de Lanchester, optimización con restricciones | Cap. 4, Cap. 8 |
| CON03 | Matemática discreta y combinatoria | Matemática Discreta | Espacios muestrales, convoluciones, pools de éxito, binomiales | Cap. 3 |
| CON04 | Probabilidad y variables aleatorias | Probabilidad y Estadística | Distribuciones exactas, estadísticos de orden, momentos | Cap. 3 |
| CON05 | Procesos estocásticos | Procesos Estocásticos | Cadenas de Markov absorbentes, tiempos de absorción | Cap. 4 |
| CON06 | Inferencia estadística | Inferencia Estadística | Intervalos de confianza, contrastes, análisis de potencia | Cap. 5, Cap. 8 |
| CON07 | Estadística computacional y simulación | Estadística Computacional | Monte Carlo, bootstrap, validación cruzada | Cap. 4, Cap. 8 |
| CON08 | Modelos de regresión | Regresión Multivariable | GLM, regresión logística, modelos lineales/GAM | Cap. 5, Cap. 8 |
| CON09 | Aprendizaje automático | Aprendizaje Automático | Random Forest, XGBoost, PCA, clustering | Cap. 5 |
| CON10 | Visualización y comunicación de datos | Visualización de Datos | Visualizaciones de auditoría y de resultados | Cap. 5, Cap. 6 |
| CON11 | Econometría y datos empíricos | Econometría | Análisis de discrepancia y de sensibilidad | Cap. 5, Cap. 6 |

### 6.2. Competencias profesionales (CP)

| Código | Competencia | Asignatura(s) del Grado | Demostración en el TFG | Capítulo / Entregable |
|---|---|---|---|---|
| CP01 | Diseño y gestión de proyectos de datos | Proyectos de Open/Big Data | Planificación del TFG en 5 fases y 300 horas | Planificación (Sec. 7) |
| CP02 | Ingeniería de datos y ETL | Proyectos de Open/Big Data | Pipeline ETL sobre SRD, ORC y SOTS | Cap. 5, Anexo C |
| CP03 | Rigor metodológico y comunicación académica | Todas | Enfoque como Ingeniería Matemática y Ciencia de Datos | Todo el documento, Sec. 1.2 |
| CP04 | Modelado matemático de sistemas | Cálculo, Álgebra, Procesos Estocásticos | Modelo markoviano y de Lanchester | Cap. 4 |
| CP05 | Análisis estadístico aplicado | Inferencia, Regresión | Auditoría empírica y contrastes de hipótesis | Cap. 5, Cap. 8 |
| CP06 | Programación científica | Estadística Computacional | Código reproducible de simulación y análisis | Anexo B |
| CP07 | Análisis de sensibilidad y robustez | Estadística Computacional | Índices de Sobol y análisis de robustez | Cap. 6, Cap. 8 |
| CP08 | Optimización y toma de decisiones | Cálculo II, Investigación Operativa | Optimización restringida de $\text{AZ}^*$ | Cap. 8 |
| CP09 | Validación y verificación de modelos | Inferencia, Aprendizaje Automático | Validación cruzada y comparación con tabla 0.14 | Cap. 8 |
| CP10 | Reproducibilidad y buenas prácticas | Proyectos de Open/Big Data | Repositorio, control de versiones, diccionario de datos | Anexo B, Anexo C |
| CP11 | Trabajo con datos públicos y licencias | Proyectos de Open/Big Data | Uso de SRD 5.1 y ORC de Pathfinder 2e | Cap. 5 |
| CP12 | Comunicación de resultados a públicos diversos | Visualización de Datos | Memoria, defensa y visualizaciones | Cap. 9, Anexo D |
| CP13 | Ética y responsabilidad profesional | Todas | Uso responsable de datos y de licencias abiertas | Cap. 5, Anexo G |
| CP14 | Aprendizaje autónomo y actualización | Todas | Revisión de literatura y adaptación metodológica | Cap. 2 |

### 6.3. Competencias habilidades (HAB)

| Código | Competencia | Asignatura(s) del Grado | Demostración en el TFG | Capítulo / Entregable |
|---|---|---|---|---|
| HAB01 | Resolución de problemas complejos | Cálculo, Álgebra | Formalización del equilibrio como problema matemático | Cap. 1, Cap. 3 |
| HAB02 | Pensamiento abstracto y formalización | Matemática Discreta | Definición axiomática de SOTS y del espacio de estados | Cap. 7 |
| HAB03 | Razonamiento cuantitativo | Probabilidad, Estadística | Derivaciones analíticas y cálculos de momentos | Cap. 3 |
| HAB04 | Modelado y simulación | Procesos Estocásticos | Simulación de Monte Carlo y cadenas de Markov | Cap. 4, Cap. 8 |
| HAB05 | Análisis crítico de resultados | Inferencia Estadística | Contraste de hipótesis y discusión de limitaciones | Cap. 9 |
| HAB06 | Manejo de herramientas computacionales | Estadística Computacional | Python/R, librerías de simulación y ML | Anexo B |
| HAB07 | Gestión de la información y documentación | Proyectos de Open/Big Data | Diccionario de datos y documentación técnica | Anexo C |
| HAB08 | Comunicación escrita académica | Todas | Memoria en formato UEM | Todo el documento |
| HAB09 | Comunicación oral y defensa | Todas | Defensa pública ante el tribunal | Cap. 9 |
| HAB10 | Trabajo en equipo y colaboración | Proyectos de Open/Big Data | Coordinación con tutor y revisión por pares | Planificación (Sec. 7) |
| HAB11 | Gestión del tiempo y planificación | Todas | Planificación en 5 fases y 300 horas | Planificación (Sec. 7) |
| HAB12 | Creatividad e innovación metodológica | Todas | Marco original de auditoría y calibración | Cap. 6, Cap. 8 |
| HAB13 | Compromiso ético y de calidad | Todas | Buenas prácticas, reproducibilidad y citación | Anexo B, Anexo G |

### 6.4. Matriz resumen de cobertura

| Bloque de competencias | N.º total | Cubiertas en el TFG | Cobertura |
|---|---|---|---|
| Conocimiento (CON) | 11 | 11 | 100% |
| Profesionales (CP) | 14 | 14 | 100% |
| Habilidades (HAB) | 13 | 13 | 100% |
| **Total** | **38** | **38** | **100%** |

---

## 7. Planificación Temporal (300 Horas / 12 ECTS)

La planificación se estructura en **cinco fases** con entregables verificables, hitos de revisión con el tutor y una distribución horaria que respeta la dedicación de 300 horas (12 ECTS) a lo largo del curso académico.

### 7.1. Visión general de las fases

| Fase | Denominación | Duración | Horas | Entregable principal | Hito |
|---|---|---|---|---|---|
| F1 | Fundamentación y estado del arte | Semanas 1–6 | 50 h | Capítulos 1–2 y bibliografía | Revisión de tutor |
| F2 | Modelado probabilístico y estocástico | Semanas 7–14 | 80 h | Capítulos 3–4 y código de verificación | Revisión técnica |
| F3 | Pipeline de datos y auditoría empírica | Semanas 15–22 | 75 h | Capítulo 5 y repositorio ETL | Revisión de datos |
| F4 | Taxonomía, diagnóstico y optimización | Semanas 23–30 | 65 h | Capítulos 6–8 y función $\text{AZ}^*$ | Revisión de resultados |
| F5 | Redacción, revisión y defensa | Semanas 31–36 | 30 h | Memoria completa y defensa | Depósito y defensa |
| **Total** | | **36 semanas** | **300 h** | | |

### 7.2. Fase 1 — Fundamentación y estado del arte (50 h)

**Objetivo:** establecer el marco teórico, la revisión de literatura y la delimitación del problema.

**Actividades:**
- Revisión sistemática de la literatura sobre *game balance*, TTRPGs y modelado matemático de sistemas de juego (20 h).
- Estudio de los fundamentos matemáticos y estadísticos requeridos (15 h).
- Redacción de los capítulos 1 y 2 (10 h).
- Definición formal de objetivos, hipótesis y criterios de refutación (5 h).

**Entregable:** capítulos 1–2 en versión borrador y bibliografía consolidada.

### 7.3. Fase 2 — Modelado probabilístico y estocástico (80 h)

**Objetivo:** desarrollar los modelos analíticos de probabilidad discreta y de procesos estocásticos.

**Actividades:**
- Derivación de las distribuciones exactas de las mecánicas de resolución (OE1) (30 h).
- Construcción del modelo markoviano y del análisis de Lanchester (OE2) (30 h).
- Implementación del código de verificación numérica y de simulación de validación (15 h).
- Redacción de los capítulos 3 y 4 (5 h).

**Entregable:** capítulos 3–4 y repositorio de código de verificación con tests.

### 7.4. Fase 3 — Pipeline de datos y auditoría empírica (75 h)

**Objetivo:** construir el pipeline ETL y ejecutar la auditoría estadística de los sistemas.

**Actividades:**
- Diseño e implementación del pipeline ETL (OE3) (30 h).
- Ingeniería de características y construcción del conjunto de datos analítico (15 h).
- Ejecución de los análisis de regresión, ML y clustering (20 h).
- Redacción del capítulo 5 y del diccionario de datos (10 h).

**Entregable:** capítulo 5, repositorio ETL y conjunto de datos documentado.

### 7.5. Fase 4 — Taxonomía, diagnóstico y optimización (65 h)

**Objetivo:** completar el análisis comparativo, el diagnóstico de SOTS y la calibración.

**Actividades:**
- Construcción de la taxonomía comparativa y de los invariantes (OE4) (15 h).
- Formalización y diagnóstico de SOTS v0.14 (OE5) (25 h).
- Optimización restringida y derivación de $\text{AZ}^*$ y de la ley de escalado (OE6) (20 h).
- Redacción de los capítulos 6–8 (5 h).

**Entregable:** capítulos 6–8 y función $\text{AZ}^*$ validada.

### 7.6. Fase 5 — Redacción, revisión y defensa (30 h)

**Objetivo:** consolidar la memoria, revisar la coherencia global y preparar la defensa.

**Actividades:**
- Redacción del capítulo 9 y de los anexos (15 h).
- Revisión de coherencia, formato UEM y bibliografía (8 h).
- Preparación de la presentación y ensayo de la defensa (7 h).

**Entregable:** memoria completa depositada y presentación de defensa.

### 7.7. Diagrama de hitos

```
Semana  1 ────────────────────────────────────────────── 36
F1 [██████]                                                  Fundamentación (50 h)
F2        [████████████████]                                 Modelado (80 h)
F3                        [███████████████]                  Pipeline (75 h)
F4                                       [████████████]      Optimización (65 h)
F5                                                   [██████] Redacción (30 h)
Hitos:   H1      H2              H3            H4        H5
```

### 7.8. Riesgos y plan de contingencia

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Retraso en la obtención de datos públicos | Baja | Medio | Uso de SRD 5.1 y ORC como fuentes prioritarias y verificadas |
| Complejidad excesiva del modelo markoviano | Media | Alto | Reducción del espacio de estados a las variables críticas |
| Coste computacional de Monte Carlo | Media | Medio | Paralelización y ajuste del tamaño muestral por análisis de potencia |
| Desviación del alcance hacia el diseño de juegos | Media | Alto | Revisión periódica con el tutor según la estrategia CP03 |
| Dificultades de calibración de SOTS | Media | Alto | Documentación de la solución parcial y análisis de sensibilidad |

---

## 8. Síntesis y Declaración de Intenciones

Este documento define la propuesta y la estructura del TFG con un doble propósito: **académico** (garantizar la coherencia metodológica y la trazabilidad competencial exigidas por la UEM) y **estratégico** (posicionar el trabajo ante el tribunal como un proyecto de Ingeniería Matemática y Ciencia de Datos Aplicada, no como un ensayo de diseño de juegos).

La propuesta se sostiene sobre cuatro pilares: (i) un **objeto formal** claro —el modelado, auditoría y optimización de sistemas de equilibrio numérico—; (ii) un **dominio de aplicación** fértil y empíricamente accesible —los TTRPGs y, en particular, SOTS v0.14—; (iii) un **arsenal metodológico** riguroso —probabilidad discreta, procesos estocásticos, inferencia, aprendizaje automático, sensibilidad de Sobol y optimización—; y (iv) un **sistema de verificación** falsable —cuatro hipótesis con criterios explícitos de refutación—.

El cumplimiento de los seis objetivos específicos, la cobertura del 100% de las competencias del Grado y la planificación de 300 horas en cinco fases proporcionan un marco de trabajo realista, verificable y alineado con los estándares académicos de la Universidad Europea de Madrid.

---

*Documento generado como parte de la fase de definición del TFG. Versión 1.0.*
