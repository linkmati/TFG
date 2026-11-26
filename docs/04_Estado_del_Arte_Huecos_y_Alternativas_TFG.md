# Estado del Arte Reciente (2019–2026), Huecos en la Literatura (*Research Gaps*) y Propuestas Alternativas de TFG (*Math-Heavy* vs. *AI-Heavy*)

> **Propósito de este documento:** Responder a dos preguntas estratégicas fundamentales para un Trabajo de Fin de Grado en el **Grado en Ingeniería Matemática en Ciencia de Datos (UEM)**:
> 1. **¿Qué se está publicando actualmente en conferencias y revistas científicas (NeurIPS, AAAI AIIDE, IEEE CoG, ACM FDG, GECCO, JORS, arXiv 2024–2026) sobre equilibrio matemático e IA en juegos de rol de mesa (TTRPGs) y dónde están los huecos reales de investigación (*research gaps*)?**
> 2. **¿Qué otros enfoques de TFG (fuertemente *Math-Heavy*, fuertemente *AI/ML-Heavy*, o híbridos) se pueden plantear aprovechando este estado del arte y el ecosistema ya construido de *Sons of the Sky* (`sots-dev`)?**

---

## 1. Radiografía del Estado del Arte Científico (Papers Clave y qué hace cada uno)

Hasta hace pocos años, el análisis matemático de TTRPGs vivía disperso en blogs o repositorios informales (ej. *d20datascience* de Cyberscribe o calculadoras DPR en hojas de cálculo). Sin embargo, entre **2022 y 2026** ha surgido una línea académica formal en **Machine Learning para Diseño de Juegos, Procesos Estocásticos de Combate y Playtesting Automatizado**.

A continuación se sintetizan los **8 bloques de publicaciones científicas reales** que forman el marco bibliográfico directo de tu TFG:

### 1.1. Predicción de Nivel de Amenaza / CR mediante Aprendizaje Estadístico Tabular
- **Paper clave:** Śliwa, J., & Adamczyk, J. (2026). *"Application of machine learning to monster level prediction in tabletop RPG game design"*. AGH University of Krakow, `arXiv:2607.09196` (código público en `github.com/tunczyk101/Monster-level-prediction-in-TTRPG`).
- **Qué hacen:** Construyen el primer dataset formal para predicción de niveles de monstruos en TTRPGs a partir del bestiario público de **Pathfinder 2e** y formulan el problema como **regresión ordinal tabular** (*tabular ordinal regression*), comparando modelos lineales con umbrales ($\theta_k$), *ensembles* de árboles (XGBoost / LightGBM / Random Forest) y redes neuronales con funciones de pérdida ordinales, junto con técnicas de *Explainable AI* (SHAP / importancia de variables).
- **Limitación / Hueco:** Entrenan el modelo para **imitar la etiqueta asignada por el diseñador humano** ($y = \text{Nivel publicado}$) a partir del bloque de estadísticas estático, asumiendo implícitamente que el diseñador no se equivoca. **No simulan combates ni contrastan la etiqueta publicada contra la tasa de victoria estocástica real.**

### 1.2. Optimización Bayesiana y Ajuste Automático de Reglas (*Automated Game Balancing*)
- **Papers clave:**
  - Zeng, Z., Wang, H., Liu, C., et al. (2026). *"RuleSmith: Multi-Agent LLMs for Automated Game Balancing"*. **NeurIPS 2026** (Yale University, Texas A&M, Brown; `arXiv:2602.06232`).
  - Samothrakis, S., et al. (2025). *"The Tabletop Games Balancing Competition"*. **IEEE Conference on Games (CoG 2025)**, usando el framework *Tabletop Games (TAG)*.
- **Qué hacen:** Formulan el balanceo de un juego de reglas parametrizado ($\boldsymbol{\theta} \in \Theta$, ej. 12 parámetros numéricos en `CivMini`) como un problema de **optimización de caja negra con evaluaciones ruidosas (*noisy black-box optimization*)**. Utilizan **Optimización Bayesiana con Procesos Gaussianos (GP-EI)**, **TPE** (*Tree-structured Parzen Estimator*, Optuna) y **NTBEA** (*N-Tuple Bandit Evolutionary Algorithm*) con asignación adaptativa de presupuesto de simulación (*adaptive sampling*): las configuraciones de reglas prometedoras reciben más partidas de evaluación.
- **Limitación / Hueco:** *RuleSmith* evalúa cada configuración con agentes LLM en un minijuego de estrategia (`CivMini`, 12 parámetros), lo cual es computacionalmente carísimo ($200\text{–}300$ partidas por evaluación). En cambio, tu simulador `sots-dev/simulador/motor.js` ya tiene **64 hiperparámetros explícitos de reglas (`REGLAS_DEF`)** y puede ejecutar **miles de combates por segundo**, permitiendo aplicar Optimización Bayesiana / NTBEA a escala masiva y compararla con cotas analíticas cerradas.

### 1.3. Algoritmos de Calidad-Diversidad (*Quality-Diversity* / MAP-Elites) Asistidos por Modelos Subrogados
- **Papers clave:**
  - Zhang, Y., Fontaine, M. C., Hoover, A. K., & Nikolaidis, S. (2022). *"Deep Surrogate Assisted MAP-Elites for Automated Hearthstone Deckbuilding (DSA-ME)"*. **GECCO 2022 / ICLR 2022** (`doi:10.1145/3512290.3528718`).
  - Fontaine, M. C., Togelius, J., et al. (2019). *"Mapping Hearthstone Deck Spaces through MAP-Elites with Sliding Boundaries"*. **GECCO 2019**.
  - Alvarez, A., Font, J., Dahlskog, S., & Togelius, J. (2019–2021). *"Interactive Constrained MAP-Elites"*. **IEEE CoG / AAAI AIIDE**.
- **Qué hacen:** En lugar de buscar un único óptimo, utilizan **MAP-Elites** (*Multi-dimensional Archive of Phenotypic Elites*) acoplado a una red neuronal subrogada (*Deep Surrogate Model*) para **iluminar todo el espacio de diseño** (ej. mazos o *builds* de personajes) a lo largo de ejes de comportamiento (ej. duración del combate vs. consumo de recursos), descubriendo automáticamente *builds* rotas (*meta-breakers*) y nichos vacíos.
- **Limitación / Hueco:** Se ha aplicado a juegos de cartas (*Hearthstone*) y generación de mapas, pero **nunca se ha aplicado a la taxonomía combinatoria de clases/armas/poderes de un TTRPG** (como el simplex de 12 puntos $\Delta_{12}^{(4)} \times 22\text{ clases} \times 12\text{ armas}$ de SOTS o las combinaciones de dotes en 5e/PF2e).

### 1.4. Benchmarks de Razonamiento Táctico y Aprendizaje por Refuerzo (RL / MCTS) en Combate TTRPG
- **Papers clave:**
  - Ismayilov, I., Kara, A., & Oktay, K. (2026). *"DungeonBench: A Benchmark for Rules-Rich Tactical Reasoning in Dungeons & Dragons Combat"*. `arXiv:2607.29577`.
  - Dayo, J. E., Ogbinar, M. O., & Naval, P. C. (2025). *"Reinforcement Learning Environment with LLM-Controlled Adversary in D&D 5th Edition Combat"*. `arXiv:2503.15726`.
  - *"NTRL: Encounter Generation via Reinforcement Learning for Dynamic Difficulty Adjustment in Dungeons and Dragons"* (2025). `arXiv:2506.19530`.
  - *"FighterDDA: A Simulation Testbed for Evaluating Director-Based Dynamic Balancing"* (2025). **AAAI AIIDE 2025**.
  - Saadat, K., & Zhao, R. (2023). *"Exploring Adaptive MCTS with TD Learning in miniXCOM"*. **AIIDE Workshop (`arXiv:2210.05014`)**.
- **Qué hacen:** Demuestran que el combate táctico por turnos con recursos acoplados es un **Proceso de Decisión de Markov Parcialmente Observable / Juego Estocástico ($\text{POSG}$)** donde las políticas miopes ganan encuentros aislados pero fracasan al gestionar **recursos acoplados o de desgaste multi-encuentro**. Además, introducen el concepto de **AI Director / Dynamic Difficulty Adjustment (DDA)** para generar o escalar encuentros en tiempo real.
- **Limitación / Hueco:** Todos estos trabajos operan exclusivamente sobre **D&D 5e** (o clones simplificados tipo XCOM) y tratan el equilibrio desde el punto de vista del *jugador/director online*, sin estudiar cómo el **cambio de la ley matemática del sistema** (ej. $d20$ uniforme vs. $\pm 10$ de PF2e vs. $2\text{d}10$ sin fallo de *Draw Steel* vs. diferencia de Binomiales con ReLU y doble barra $\text{PS}/\text{AG}$ en SOTS) altera la geometría del juego estocástico.

### 1.5. Procesos de Atrición de Lanchester–Markov y Estimación Estadística desde Simulación
- **Papers clave:**
  - Kress, M., & Talmor, I. (1999). *"A New Look at the 3:1 Rule of Combat through Markov Stochastic Lanchester Models"*. **Journal of the Operational Research Society (JORS)**, 50(7), 733–744.
  - Das, Sati, & Gupta (2026). *"Aggregate Combat Modeling Using High-Resolution Simulation and the Markovian Lanchester Process"*. `arXiv:2607.15312`.
  - Karr, A. F. (1981). *"Lanchester Attrition Processes and Theater-Level Combat Models"*. IDA Technical Report.
- **Qué hacen:** Conectan la simulación de Monte Carlo de alta resolución (micro-nivel: tiradas, cobertura, acciones) con **Cadenas de Markov de Lanchester y Ecuaciones Diferenciales Estocásticas agregadas (macro-nivel)** mediante estimación por Máxima Verosimilitud (MLE) de las tasas de atrición.
- **Limitación / Hueco:** En Investigación Operativa militar, el estado de cada unidad es binario (vivo/muerto). En los TTRPGs modernos (y especialmente en SOTS v0.14), cada agente tiene **estado interno continuo/discreto multidimensional $(\text{PS}, \text{AG}, \text{RC}, \text{Estados})$** con transiciones de fase no lineales (el estado *Expuesto* en $\text{AG}=0$). Extender el puente *Micro-Simulación $\leftrightarrow$ Macro-Lanchester/Markov* a sistemas con doble recurso acoplado y reducción de daño ReLU es una contribución matemática pura de primer nivel.

### 1.6. Revisiones Sistemáticas sobre Herramientas Computacionales en TTRPGs
- **Paper clave:** *"Computational Tools for Table-Top Role-Playing Games: A Scoping Review"* (2025). **Proceedings of the 20th International Conference on the Foundations of Digital Games (ACM FDG 2025)**, `doi:10.1145/3723498.3723816`.
- **Qué concluye:** Tras revisar toda la literatura siguiendo el protocolo PRISMA-ScR, los autores concluyen que existe una **escasez crítica de herramientas matemáticas y de aprendizaje automático para la verificación formal de reglas y el balance cuantitativo de encuentros**, ya que la mayoría de los artículos se han centrado en generación de texto narrativo y diálogos.

---

## 2. Mapa de los 6 Huecos de Investigación (*Research Gaps*) que Tu TFG Puede Cubrir

Si presentas esta tabla en el **Capítulo 3 (Estado del Arte)** de tu TFG, el tribunal de la Universidad Europea verá inmediatamente por qué tu trabajo tiene **nivel de publicación científica**:

| Código | Hueco en la Literatura Actual (*Research Gap*) | Papers top-500 (recuento estricto) | Papers que se quedan a las puertas | Cómo lo resuelve nuestro ecosistema (TTRPGs + SOTS) |
| :-: | :--- | :---: | :--- | :--- |
| **GAP-1** | **Imitación del diseñador vs. Auditoría de Letalidad Estocástica Real** | 4 | Śliwa & Adamczyk (2026, `arXiv:2607.09196`) predicen con ML el nivel asignado por el diseñador, sin comprobar si dicho nivel refleja la probabilidad real de victoria. | Cruzar la **predicción supervisada sobre statblocks** con la **probabilidad de absorción en Cadena de Markov / Monte Carlo**, midiendo el residuo $\varepsilon = \text{CR}_{\text{publicado}} - \text{CR}_{\text{estocástico}}$ en 5e, PF2e y SOTS (`Calculadora AZ`). |
| **GAP-2** | **Ausencia de taxonomías matemáticas multi-sistema (Monopolio de D&D 5e)** | 25 | *DungeonBench* (2026), *NTRL* (2025) y *Dayo et al.* (2025) estudian únicamente D&D 5e (uniforme $d20$ con AC binaria). | Comparar analítica y empíricamente **6 kernels probabilísticos distintos** ($d20$ divergente, $d20$ acotado, $d20 \pm 10$ de 4 grados, $2\text{d}10$ sin fallo nulo, relojes $2\text{d}6$/pools y diferencia de Binomiales $X\text{d}6$ con ReLU en SOTS) bajo las mismas 5 métricas universales. |
| **GAP-3** | **Atrición de Recursos Acoplados y Transiciones de Fase en Cadenas de Markov** | 2 | Los modelos de Lanchester–Markov (Kress & Talmor 1999; Das et al. 2026) asumen salud unidimensional sin estados de colapso defensivo. | Formalizar el proceso estocástico bidimensional $(\text{PS}_t, \text{AG}_t)$ de SOTS y su **bifurcación/transición de fase en $\tau_{\text{Exp}} = \inf\{t: \text{AG}_t = 0\}$**, junto con el truncamiento no lineal ReLU $\max(0, D - \text{RS})$. |
| **GAP-4** | **Optimización Bayesiana de Motores de Reglas Completos (Diseño Inverso)** | 0 | *RuleSmith* (NeurIPS 2026) optimiza 12 parámetros en un minijuego con rollouts lentos de LLMs. | Aprovechar que el motor de SOTS (`REGLAS_DEF`) parametriza **64 variables de reglas** y ejecutar **Optimización Bayesiana / TPE / Sensibilidad de Sobol** sobre millones de simulaciones rápidas para hallar el vector de reglas $\boldsymbol{\theta}^*$ que estabiliza el equilibrio. |
| **GAP-5** | **Detección Automatizada de *Meta-Breakers* en Espacios Combinatorios de Personajes** | 1 (colisión de metadatos) | *DSA-ME* (Zhang et al., GECCO 2022) ilumina mazos de *Hearthstone* con MAP-Elites + redes subrogadas, pero no se ha llevado a TTRPGs. | Aplicar **MAP-Elites / Optimización Multiobjetivo (NSGA-II)** sobre el simplex de 12 puntos $\Delta_{12}^{(4)}$ y combinaciones de armas/poderes de SOTS para cartografiar la frontera de Pareto y detectar *builds* degeneradas. |
| **GAP-6** | **Sensibilidad del Balance a la Política Táctica ($\pi$-Dependence)** | 8 | Las tablas CR/XP/AZ asumen un comportamiento estático medio, ignorando cómo cambia la letalidad cuando los agentes optimizan su política (ej. gestión de AG o foco de fuego). | Medir la divergencia entre el balance bajo **política heurística** vs. **política aprendida (RL / MCTS)** (ej. aprender cuándo gastar $\text{AG}$ en ataque extra vs. reservarlo para no quedar *Expuesto*). |

> **Nota sobre los recuentos y las cifras de parámetros.** La columna «Papers top-500 (recuento estricto)» procede de `papers/top500_gap.md` y cuenta coincidencias estrictas de palabras clave sobre los 500 papers mejor puntuados del corpus: GAP-4 = 0, GAP-5 = 1, GAP-3 = 2, GAP-1 = 4, GAP-6 = 8 y GAP-2 = 25. Los recuentos heredados (*legacy*), basados en subcadenas y sobre los 3.000 papers, son mucho mayores y no deben compararse directamente con estos. Por otra parte, las **64 variables de reglas** de `REGLAS_DEF` son el total de hiperparámetros del motor, mientras que las **15** discrepancias citadas en las Secciones 3 y 4 son el subconjunto de parámetros abiertos de SOTS v0.14 pendientes de calibrar; son cifras de distinta naturaleza (total de parámetros vs. discrepancias abiertas). El único paper contado en GAP-5 es una **colisión de metadatos** (términos *pareto*/*metagame* fuera de título y resumen): `papers/qd_check.md` confirma **0 papers reales de MAP-Elites/QD aplicados a TTRPG**. Por otra parte, `papers/semantic_top500.md` muestra que la porción semántica (centroide SPECTER2) solapa con la de palabras clave solo **164/500 = 32.8%** y tiene **35.8% de ruido HDBSCAN**; el hueco más vacío sigue siendo el **Vacío 3** (4.511, 7.177), $r = 1.100$, con **1 paper de la porción keyword y 6 de la semántica** en su núcleo sobre el corpus de 50 clústeres, ambos fuera de dominio.

---

## 3. Catálogo de 6 TFGs Posibles (3 *Math-Heavy* y 3 *AI / Data-Science Heavy*)

Todos estos enfoques son 100% defendibles en el **Grado en Ingeniería Matemática en Ciencia de Datos** de la UEM y todos utilizan TTRPGs + **Sons of the Sky (SOTS)**, pero cambian el **"centro de gravedad"** según prefieras lucirte más en **Matemática Aplicada/Estocástica** o en **Inteligencia Artificial/Machine Learning**.

---

### BLOQUE A — Enfoques *MATH-HEAVY* (Probabilidad, Procesos Estocásticos, Sistemas Dinámicos y Optimización)

#### TFG-M1 (El Enfoque Comparativo + Formalización — *Nuestra base actual potenciada*)
- **Título orientativo:** *Ingeniería Matemática del Equilibrio en Juegos de Rol de Mesa: Procesos Estocásticos, Leyes de Lanchester y Auditoría Estadística Aplicados al Análisis Comparativo de Sistemas y a la Calibración de Sons of the Sky (SOTS)*.
- **Núcleo Matemático (75% Math / 25% Data Science & ML):**
  1. Teoría exacta de distribuciones discretas de resolución (orden, convolución binomial opuesta, funciones generatrices de probabilidad y entropía de Shannon).
  2. Cadenas de Markov absorbentes finitas ($N = (I - Q)^{-1}$, tiempos de absorción $\mathbb{E}[\text{TTK}]$, varianza y tiempos de primer paso $\tau_{\text{Exp}}$ en SOTS).
  3. Demostración analítica de la **no-linealidad ReLU ($\max(0, D-\text{RS})$)** y de las **Leyes de Lanchester Estocásticas** para resolver el escalado de jefes por tamaño de grupo $N$.
  4. Auditoría econométrica/GLM de los sistemas de amenaza (CR de D&D 5e, XP de PF2e y `Calculadora AZ` de SOTS) y derivación del nuevo estimador $\text{AZ}^*$.
- **Por qué elegirlo:** Es el que responde más directamente a tu idea original (comparar sistemas antiguos/modernos, complejos/simples y formalizar SOTS con rigor matemático total).

#### TFG-M2 (Física Estadística, Cadenas de Markov Bidimensionales y Transiciones de Fase en Combate)
- **Título orientativo:** *Dinámica Estocástica y Transiciones de Fase en Sistemas de Combate con Recursos Acoplados: De las Ecuaciones de Lanchester al Modelo Bidimensional $(\text{PS}, \text{AG})$ de Sons of the Sky*.
- **Núcleo Matemático (90% Math / 10% Computación):**
  1. Formulación del combate como una **caminata aleatoria bidimensional con frontera reflectante/absorbente** en el octante positivo $(\text{PS}_t, \text{AG}_t) \in \mathbb{Z}_{\ge 0}^2$.
  2. Estudio riguroso de la **bifurcación/transición de fase** inducida por mecánicas de agotamiento (el estado *Expuesto* en $\text{AG}=0$ en SOTS, *Stagger/Posture* en juegos tácticos, *Stress/Trauma* en *Blades in the Dark*).
  3. Aproximación continua mediante **Ecuaciones Diferenciales Estocásticas (SDEs / Ecuación de Fokker–Planck)** y puente Micro-Simulación $\leftrightarrow$ Macro-Lanchester (siguiendo a Kress & Talmor 1999 y Das et al. 2026).
  4. Análisis de sensibilidad global mediante **Descomposición de Varianza de Sobol (ANOVA funcional)** sobre el espacio de parámetros.
- **Por qué elegirlo:** Si tu tutor del TFG es del departamento de **Matemática Aplicada, Estadística o Física Matemática**, este enfoque parece un artículo de *Operations Research* o *SIAM*.

#### TFG-M3 (Teoría de Juegos, Diseño Inverso de Mecanismos y Optimización Multiobjetivo en el Simplex)
- **Título orientativo:** *Diseño Inverso de Mecanismos y Optimización Multiobjetivo en Juegos Estocásticos por Turnos: Geometría del Simplex de Clases y Equilibrio de Nash en TTRPGs*.
- **Núcleo Matemático (85% Math / 15% Algoritmia):**
  1. Modelar la creación de personajes y elección de armas en SOTS (simplex $\Delta_{12}^{(4)}$ y perfiles de arma $u_1 + u_2 + u_3 = U_w$) como un **juego bipersonal de suma cero simétrico**.
  2. Construir la matriz de pagos empírica $A_{ij} = \mathbb{P}(\text{Clase } i \text{ vence a Clase } j)$ y calcular el **Equilibrio de Nash en estrategias mixtas** mediante Programación Lineal / Algoritmo de Lemke–Howson para detectar si alguna clase o arma está estrictamente dominada (*intransitividad tipo Piedra-Papel-Tijera vs. dominancia degenerada*).
  3. Formular el **Problema Inverso de Balanceo** como optimización convexa/no-convexa con restricciones: hallar los coeficientes de escalado $(\alpha_{\text{PS}}, \alpha_{\text{RS}}, \alpha_{\text{AG}}, \alpha_{\text{RC}})$ y los valores de escalón $(v_1, v_2, v_3)$ que maximizan la **entropía del soporte del Equilibrio de Nash** (es decir, que el máximo número de clases y armas sean viables en el metajuego).
- **Por qué elegirlo:** Conecta directamente con **Álgebra Lineal, Optimización y Teoría de Juegos**; demuestra matemáticamente si las 22 clases y 12 armas de SOTS están equilibradas entre sí.

---

### BLOQUE B — Enfoques *AI / DATA-SCIENCE HEAVY* (Machine Learning, Bayesian Optimization, RL y Quality-Diversity)

#### TFG-AI1 (Inspirado en *RuleSmith* NeurIPS 2026 + *DSA-ME* GECCO 2022: Auto-Balanceo con Optimización Bayesiana y Modelos Subrogados)
- **Título orientativo:** *Ajuste Automatizado de Reglas y Detección de Configuraciones Degeneradas en TTRPGs mediante Optimización Bayesiana y Algoritmos de Calidad-Diversidad (MAP-Elites) Asistidos por Modelos Subrogados*.
- **Núcleo de IA y Ciencia de Datos (65% AI-ML / 35% Math):**
  1. Tomar el espacio de **64 hiperparámetros de reglas (`REGLAS_DEF`)** del motor de SOTS (umbrales de éxito, costes de AG, drenaje de desvío, fórmula de RS, escalado de AZ) y definir una función objetivo multi-criterio de calidad de diseño $\mathcal{L}(\boldsymbol{\theta})$ (error de calibración de AZ + varianza de TTK + diversidad de clases).
  2. Entrenar un **Modelo Subrogado Profundo (Deep Surrogate / XGBoost / Proceso Gaussiano)** que prediga el resultado de enfrentar cualquier par $(\text{Personaje}, \text{Enemigo}, \boldsymbol{\theta})$ en microsegundos sin ejecutar las $10\,000$ simulaciones de Monte Carlo.
  3. Ejecutar **Optimización Bayesiana (GP-EI / Optuna TPE / NTBEA)** e iluminación **MAP-Elites** para: (a) encontrar automáticamente la configuración óptima de las 15 reglas en disputa de SOTS v0.14, y (b) descubrir automáticamente los *meta-breakers* (combinaciones de clase + arma + poder con $>85\%$ de win-rate).
- **Por qué elegirlo:** Es **puro Estado del Arte 2026 (NeurIPS / GECCO)** y resuelve de forma automática el problema de ingeniería real que tienes en `sots-dev/simulador`.

#### TFG-AI2 (Inspirado en *DungeonBench* 2026 + *NTRL* 2025: Aprendizaje por Refuerzo Profundo y MCTS para Auditoría de Balance Dependiente de Política)
- **Título orientativo:** *Más Allá del Daño Esperado Estático: Evaluación y Balanceo de Encuentros en TTRPGs mediante Aprendizaje por Refuerzo (Masked-PPO) y Búsqueda en Árboles de Monte Carlo (MCTS)*.
- **Núcleo de IA y Ciencia de Datos (75% AI-RL / 25% Math):**
  1. Convertir el motor de combate de SOTS (y un entorno equivalente de D&D 5e / PF2e) en un entorno compatible con **Gymnasium / PettingZoo** con máscara de acciones legales (*Action-Masked MDP*).
  2. Entrenar agentes mediante **Masked-PPO (Proximal Policy Optimization)** y **MCTS adaptativo** para controlar tanto a los jugadores como a los jefes (aprendiendo políticas no triviales: cuándo gastar $\text{AG}$ en acciones extra, cuándo usar *Ataque Cargado*, cuándo reservar $\text{AG}$ para esquivar/desviar y no caer en *Expuesto*).
  3. **Tesis central:** Demostrar que el nivel de amenaza de una criatura cambia drásticamente cuando se mide contra un agente RL óptimo ($\text{AZ}_{\pi^*}$) frente a un bot heurístico ($\text{AZ}_{\text{heur}}$), y diseñar un **Generador de Encuentros Adaptativo (AI Director)** que ajuste encuentros para un grupo concreto de jugadores.
- **Por qué elegirlo:** Si quieres orientar tu perfil profesional hacia **Reinforcement Learning, IA en Toma de Decisiones Secuenciales y Agentes Autónomos**, este TFG es espectacular.

#### TFG-AI3 (Inspirado en *Śliwa & Adamczyk* 2026: Ciencia de Datos Masiva sobre Bestiarios, Regresión Ordinal Explicable y Descubrimiento de Leyes de Escalado)
- **Título orientativo:** *Auditoría Masiva de Sistemas de Nivel de Desafío en Juegos de Rol mediante Aprendizaje Estadístico, Regresión Ordinal Explicable (SHAP) y Regresión Simbólica*.
- **Núcleo de IA y Ciencia de Datos (70% Data Science & ML / 30% Math):**
  1. Construir un *data warehouse* unificado con $>2\,500$ criaturas reales extraídas de APIs abiertas: **D&D 5e** (`open5e` / 5eTools), **Pathfinder 2e** (Archives of Nethys / dataset de Śliwa & Adamczyk 2026), **OSR / 3.5e** y **SOTS**.
  2. Entrenar modelos de **Regresión Ordinal, Gradient Boosting (XGBoost/CatBoost) y Redes Neuronales** para predecir simultáneamente: (a) el nivel asignado por los diseñadores ($CR_{\text{diseñador}}$) y (b) el nivel estocástico simulado ($CR_{\text{MonteCarlo}}$).
  3. Utilizar **SHAP Values (Teoría de Valores de Shapley)**, **PCA/UMAP** y **Regresión Simbólica (PySR)** para descubrir automáticamente las ecuaciones matemáticas implícitas que gobiernan cada sistema y detectar todas las criaturas mal etiquetadas (*outliers* de diseño), aplicando el mismo pipeline para auditar y reconstruir la `Calculadora AZ` de SOTS.
- **Por qué elegirlo:** Cubre el **100% de las competencias de Ciencia de Datos del grado UEM** (ETL, Bases de Datos, Regresión Multivariable, ML, Visualización, Explicabilidad SHAP) con un flujo de trabajo impecable y muy visual para el tribunal.

---

## 4. Matriz de Decisión y Recomendación de «Fusión Ganadora»

Para comparar de un vistazo las 6 opciones frente a los criterios del tribunal de la Universidad Europea:

| Opción de TFG | Peso Matemático | Peso IA / ML / Datos | Novedad Científica (Papers 2025–2026) | Aprovechamiento de `sots-dev` | Riesgo Técnico / Tiempo |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **TFG-M1** *(Comparativo + Markov/Lanchester + Calibración SOTS)* | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Alta (Cubre GAP-1, GAP-2, GAP-3) | **100%** (usa corebook, Excel AZ y simulador) | **Bajo–Medio** (muy controlado) |
| **TFG-M2** *(Cadenas de Markov 2D + Transiciones de Fase + Sobol)* | ⭐⭐⭐⭐⭐ | ⭐⭐ | Muy Alta en Investigación Operativa (GAP-3) | **90%** (centrado en $\text{PS}/\text{AG}$ y ReLU) | Medio (exige demostraciones densas) |
| **TFG-M3** *(Teoría de Juegos + Equilibrio de Nash + Diseño Inverso)* | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Alta en Teoría de Juegos (GAP-5) | **95%** (centrado en las 22 clases y 12 armas) | Medio |
| **TFG-AI1** *(Optimización Bayesiana de Reglas + MAP-Elites Subrogado)* | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | **Máxima** (extiende *RuleSmith* NeurIPS 2026 y *DSA-ME*) | **100%** (optimiza las 64 variables de `REGLAS_DEF`) | Medio |
| **TFG-AI2** *(Deep RL Masked-PPO + MCTS + AI Director)* | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Muy Alta (*DungeonBench* 2026 / *NTRL* 2025) | **80%** (requiere portar o envolver `motor.js` en Gym) | Medio–Alto (entrenar RL lleva tiempo) |
| **TFG-AI3** *(Auditoría ML Masiva + Regresión Ordinal + SHAP + PySR)* | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Muy Alta (extiende *Śliwa & Adamczyk* Aug 2026) | **85%** (compara 5e/PF2e contra la tabla AZ de SOTS) | **Bajo** (pipeline clásico de Data Science) |

---

### 💡 Nuestra Recomendación Estratégica: La «Tríada Híbrida» (Math + ML + Optimización Bayesiana)

No tienes por qué renunciar a la parte matemática por la de IA ni viceversa. Dado que tu grado se llama literalmente **Grado en Ingeniería Matemática en Ciencia de Datos**, la combinación que garantiza **Matrícula de Honor** ante un tribunal mixto (matemáticos + informáticos/científicos de datos) consiste en estructurar el TFG en **tres capas encadenadas** (fusionando el núcleo de **TFG-M1** con lo mejor de **TFG-AI3** y **TFG-AI1**):

1. **Capa 1 — Matemática Pura (Capítulos 4 y 7.1):**  
   Formalización analítica cerrada de las distribuciones de dados (convolución binomial opuesta $X\text{d}6$, estadísticos de orden en $d20$, partición $\pm 10$ en PF2e, $2\text{d}10$ en *Draw Steel*), Cadenas de Markov absorbentes con transición de fase en $\text{AG}=0$ (*Expuesto*), truncamiento ReLU ($\max(0, D-\text{RS})$) y Leyes de Lanchester para el escalado de jefes.
2. **Capa 2 — Ciencia de Datos y Machine Learning Explicable ( Capítulo 6 — estilo *Śliwa & Adamczyk 2026*):**  
   Auditoría empírica comparativa sobre los bestiarios de **D&D 5e, Pathfinder 2e y SOTS**, entrenando modelos de **Regresión Logística/Ordinal y Gradient Boosting (XGBoost + SHAP + Sensibilidad de Sobol)** para medir el error entre el nivel de desafío publicado ($\text{CR} / \text{Nivel} / \text{AZ}$) y la probabilidad de victoria simulada por Monte Carlo.
3. **Capa 3 — IA para Diseño Inverso y Auto-Balanceo de SOTS (Capítulos 7.2 y 8 — estilo *RuleSmith NeurIPS 2026*):**  
   Utilizar **Optimización Bayesiana (Procesos Gaussianos / Optuna TPE)** sobre el simulador de SOTS para calibrar automáticamente los pesos del nuevo estimador $\text{AZ}^*$ y resolver las 15 discrepancias de parámetros de `REGLAS_DEF`, verificando que ninguna de las 22 clases ni de las 12 armas rompa el equilibrio de Nash del sistema.
