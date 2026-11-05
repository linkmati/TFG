# Capítulo 2 — Marco Comparativo de Sistemas TTRPG

> **Trabajo Fin de Grado — Ingeniería Matemática**
> Modelización estocástica, simulación Monte Carlo y análisis de sensibilidad de sistemas de combate en *tabletop role-playing games*.
> **Objeto del capítulo:** responder a la pregunta de investigación *«¿qué sistemas conviene estudiar y por qué?»* y fijar el marco comparativo sobre el que se construyen los capítulos 3–6.
> **Versión:** 1.0 — documento de referencia metodológica.

---

## 0. Resumen ejecutivo

La pregunta «¿qué sistemas estudiar?» admite dos respuestas erróneas y una correcta.

| Enfoque | Descripción | Veredicto |
|---|---|---|
| **Catálogo superficial** | Comparar 15–20 juegos con una ficha descriptiva cada uno | **Rechazado.** No produce teoremas, ni estimadores, ni conclusiones estadísticamente defendibles. |
| **Presentismo** | Comparar solo juegos modernos (5e, PF2e, PbtA) sin línea base histórica | **Rechazado.** Impide atribuir los efectos observados a decisiones de diseño concretas; confunde *modernidad* con *causalidad*. |
| **Taxonomía cerrada de 6 arquetipos** | 5 sistemas de referencia + SOTS como caso central, cada uno encarnando un **modelo probabilístico y dinámico distinto** | **Adoptado.** Maximiza la varianza explicativa por unidad de esfuerzo y permite aislar el efecto de cada decisión de diseño. |

**Decisión del capítulo.** Se estudian **seis arquetipos matemáticos**, no seis «juegos»: el objeto de análisis es la *estructura formal* (distribución de probabilidad + regla de transición de estado + economía de acciones + métrica de balance), y cada sistema se incluye porque es el representante canónico de una de esas estructuras. El sistema propio **Sons of the Sky (SOTS v0.14)** se sitúa como **arquetipo híbrido de estudio**, no como un caso más: es el único que combina diferencia de pools, daño determinista por escalones, reducción plana tipo ReLU y un espacio de estados bidimensional acoplado.

**Consecuencia operativa.** El capítulo 6 del TFG comparará los seis arquetipos con **cinco métricas universales** (§3): distribución del *Time-To-Kill*, probabilidad de turno nulo, índices de Sobol, elasticidad de Lanchester y error de calibración del sistema de amenaza. La comparación es posible porque las métricas son **agnósticas al dado**: se definen sobre la cadena de Markov del encuentro, no sobre la notación del manual.

---

## 1. Criterio de selección de sistemas: ¿qué estudiar y por qué?

### 1.1 Los dos errores que un TFG de Ingeniería Matemática no puede cometer

**Error A — el catálogo.** Un trabajo que describe quince juegos produce quince descripciones y cero resultados. La unidad de análisis de una ingeniería matemática no es el juego sino el **modelo**: una tupla

$$
\mathcal{M} = \bigl(\mathcal{S},\ \mathcal{A},\ P(s'\mid s,a),\ R,\ \mathcal{T}\bigr)
$$

donde $\mathcal{S}$ es el espacio de estados del encuentro, $\mathcal{A}$ el espacio de acciones legales, $P$ el kernel de transición inducido por las tiradas, $R$ la recompensa/progreso y $\mathcal{T}$ la condición de terminación (absorción). Dos juegos distintos que inducen el mismo $\mathcal{M}$ son, a efectos del TFG, **el mismo sistema**. Dos juegos del mismo género que inducen $\mathcal{M}$ distintos son **dos datos experimentales**.

**Error B — el presentismo.** Comparar únicamente juegos posteriores a 2014 impide separar el efecto de una decisión de diseño del efecto de la época. La línea base histórica no es arqueología: es el **grupo de control**. Sin D&D clásico y sin 3.5e/PF1e no se puede afirmar que *Bounded Accuracy* «comprime» la probabilidad de impacto, porque no habría término de comparación; solo se podría decir que 5e «tiene números pequeños», que es una observación tipográfica, no matemática.

De aquí se derivan los cinco criterios formales de inclusión.

### 1.2 Criterios formales de inclusión (C1–C5)

Un sistema entra en la taxonomía si y solo si satisface **al menos cuatro** de los cinco criterios, y **necesariamente C1 y C5**:

| Código | Criterio | Justificación metodológica |
|---|---|---|
| **C1** | **Distinción estructural.** Induce un kernel $P(s'\mid s,a)$ no isomorfo al de los demás arquetipos. | Evita redundancia: el capítulo mide *diferencias*, no *repeticiones*. |
| **C2** | **Contraste histórico.** Ocupa una posición identificable en la evolución del diseño (clásico → d20 moderno → acotado → táctico → narrativo). | Permite atribución causal en el eje temporal. |
| **C3** | **Tratabilidad analítica.** Alguna de sus cantidades (distribución de daño, TTK, probabilidad de éxito) admite forma cerrada o aproximación asintótica. | Un TFG de matemáticas debe poder *demostrar*, no solo simular. |
| **C4** | **Disponibilidad de datos.** Existe corpus suficiente (statblocks, tablas de CR/XP, SRD abierto) para calibrar el modelo. | Sin datos no hay validación empírica; con datos escasos, el coste de *scraping* domina el presupuesto. |
| **C5** | **Relevancia para SOTS.** El arquetipo ilumina alguna decisión de diseño del sistema propio (o su alternativa). | El TFG no es una encuesta: tiene un caso de estudio central. |

> **Nota de honestidad metodológica.** C4 es el criterio que más sistemas excluye, y es deliberado. Un sistema sin *statblocks* numéricos (p. ej. PbtA) no se descarta por «peor», sino que se analiza **en el nivel analítico** (§4.2), porque su espacio de parámetros es lo bastante pequeño para agotarlo a mano.

### 1.3 Taxonomía cerrada de seis arquetipos matemáticos

La taxonomía es **cerrada**: no se amplía durante el desarrollo del TFG. Se compone de cinco sistemas de referencia y un caso de estudio central.

$$
\boxed{\;\text{6 arquetipos} \;=\; \underbrace{\text{5 referencias}}_{\text{contraste}} \;+\; \underbrace{\text{SOTS}}_{\text{caso central}}\;}
$$

Cada arquetipo se define por **qué modelo probabilístico encarna**, no por su ambientación.

---

#### 1.3.1 Arquetipo 1 — Escalado vertical divergente y tablas clásicas
**Representantes:** *Dungeons & Dragons* B/X–AD&D (1974–1985) → D&D 3.5e (2003) / Pathfinder 1e (2009).

**Por qué se incluye (breve pero formal).** Es el **grupo de control histórico** (C2) y el ejemplo canónico de **escalado divergente** (C1): la diferencia entre ataque y defensa no está acotada por diseño, de modo que la probabilidad de impacto se satura en los extremos.

**Formalización.** En la resolución d20 clásica, con $\delta = \mathrm{AC} - \mathrm{ATK}$ (superávit defensivo) y la regla de que 1 natural siempre falla y 20 natural siempre acierta:

$$
P_{\text{hit}}(\delta) \;=\; \operatorname{clip}\!\left(\frac{21-\delta}{20},\ \frac{1}{20},\ \frac{19}{20}\right).
$$

En **AD&D** con THAC0, la tirada necesaria es $t = \mathrm{THAC0} - \mathrm{AC}$, y por tanto

$$
P_{\text{hit}} \;=\; \operatorname{clip}\!\left(\frac{21 - \mathrm{THAC0} + \mathrm{AC}}{20},\ \frac{1}{20},\ \frac{19}{20}\right),
$$

es decir, la misma estructura afín con $\delta = \mathrm{THAC0} - \mathrm{AC}$. Las **tiradas de salvación fijas por clase y nivel** son una tabla de consulta discreta: no hay escalado del modificador del atacante contra la dificultad, lo que produce curvas de supervivencia **escalonadas** (piecewise constant) en lugar de suaves.

En **3.5e/PF1e**, con BAB $=L$ para clases marciales, $\mathrm{ATK}(L) = L + m_{\text{stat}} + m_{\text{gear}} + m_{\text{feat}}$ y $\mathrm{AC}(L) = 10 + \lfloor L/2 \rfloor + m'_{\text{gear}}$, el superávit defensivo decrece aproximadamente como

$$
\delta(L) \;\approx\; \delta_0 - \frac{L}{2} - \Delta m_{\text{opt}},
$$

de manera que $\delta(L) \to -\infty$ y por tanto $P_{\text{hit}} \to 0.95$ (techo por la regla del 20 natural). Este es el **treadmill numérico**: el sistema *parece* escalar (todos los números crecen) pero la probabilidad subyacente se degenera, y el combate de nivel alto migra a un régimen de **rocket tag** — quien actúa primero gana — porque el *time-to-kill* colapsa mientras la letalidad por asalto diverge.

**Qué se estudia y qué se demuestra.**
1. Que $\lim_{L\to\infty} P_{\text{hit}}(L) \in \{0.05, 0.95\}$ con convergencia monótona, y estimación de la tasa de convergencia.
2. Que la **varianza del resultado del encuentro** es una función en U del nivel: baja en niveles bajos (todo el mundo falla) y en niveles altos (todo el mundo acierta), máxima en la banda intermedia. Esta es la primera hipótesis cuantitativa contrastable del TFG.
3. Que el *rocket tag* se formaliza como $\mathbb{E}[T] \downarrow 1$ con $T$ = rondas hasta absorción, y $\mathrm{Var}(T)\to 0$: un combate **determinista en el límite**, aunque cada tirada sea aleatoria. La aleatoriedad no desaparece: se vuelve irrelevante.

---

#### 1.3.2 Arquetipo 2 — Precisión acotada y presupuesto exponencial con multiplicador *ad hoc*
**Representante:** *D&D 5e* (2014; revisión 2024).

**Por qué se incluye.** Es el sistema de referencia industrial (C4: SRD abierto, miles de statblocks) y el ejemplo canónico de **compresión afín** del espacio de modificadores (C1), con un sistema de amenaza (CR) que es a la vez su mayor éxito comercial y su mayor patología matemática.

**Formalización 2.1 — la tirada y la ventaja.** La resolución base es $X \sim U\{1,\dots,20\}$ y

$$
P_{\text{hit}} = \operatorname{clip}\!\left(\frac{21-\delta}{20},\ 0.05,\ 0.95\right).
$$

Con **ventaja** se tiran dos d20 y se toma el máximo. Para un umbral $k$:

$$
P(\max(X_1,X_2) \ge k) \;=\; 1 - \left(\frac{k-1}{20}\right)^{2}.
$$

De aquí se obtienen tres consecuencias exactas:

$$
\mathbb{E}[\max] = 13{,}825 \quad(\text{vs. } 10{,}5 \Rightarrow +3{,}325),
$$
$$
\operatorname{Var}(\max) = 22{,}194 \quad(\text{vs. } 33{,}25 \Rightarrow -33{,}3\,\%),
$$
$$
\text{modificador equivalente} \;=\; \Delta(k) = 20\left[1-\left(\tfrac{k-1}{20}\right)^2\right] - (21-k),
$$

que es **máximo ($\approx +5$) en torno a $k = 10\text{–}11$ y decrece hacia los extremos**. Es decir: la ventaja no es un «+3,325 fijo», sino un **desplazamiento no lineal con compresión de varianza**; su valor en puntos de d20 depende del número objetivo. La **desventaja** es simétrica por la transformación $X \mapsto 21-X$: media $8{,}175$.

**Formalización 2.2 — compresión afín.** El diseño de *Bounded Accuracy* impone que, para todo el rango de niveles $L \in [1,20]$ y para el benchmark de AC por CR, se verifique

$$
P_{\text{hit}} \in [0{,}55,\ 0{,}65] \quad\Longleftrightarrow\quad \delta \in [8,\ 10],
$$

esto es, el superávit defensivo permanece en una banda de anchura 2 durante veinte niveles. Formalmente, el escalado total de ataque y defensa crece como $O(\log L)$ o $O(1)$, no como $O(L)$: la competencia crece $+2$ a $+6$ y la AC media de monstruo crece de forma sublineal. La consecuencia matemática es que **el término de nivel no domina la probabilidad**, y el sistema evita la degeneración del Arquetipo 1 a costa de **sacrificar la sensación de progresión mecánica**.

**Formalización 2.3 — el cálculo de CR y su fallo.** El *Dungeon Master's Guide* define

$$
\mathrm{CR} \;=\; \frac{\mathrm{CR}_{\text{def}} + \mathrm{CR}_{\text{of}}}{2},
$$

con $\mathrm{CR}_{\text{def}}$ leído de la tabla (HP, AC) y $\mathrm{CR}_{\text{of}}$ leído de (DPR, bono de ataque), más correcciones discretas (+1 si la AC excede en $\ge 2$ la esperada, etc.). El cálculo presupone un **combate de referencia de tres rondas** con daño medio; es, por tanto, una **media aritmética de dos medias**, y su fallo es estructural, no de implementación:

1. **Multiplicadores de encuentro discontinuos.** El presupuesto de XP se multiplica por $1{,}5$ (2 monstruos), $2$ (3–6), $2{,}5$ (7–10), $3$ (11–14), $4$ (15+). La función es **escalonada**, con saltos en $N=2,3,6,7,10,11,14,15$, mientras que la ley de Lanchester predice un crecimiento **cuadrático continuo** $F(N) \propto N^{2}$ para fuerzas que concentran fuego. El multiplicador es, en consecuencia, **subcuadrático** para $N \ge 6$ y **sobrelineal pero insuficiente** en $N=2\text{–}3$: el sistema **subestima** sistemáticamente las hordas grandes y **sobreestima** los pares.
2. **Monstruos *glass cannon*.** Un monstruo con DPR muy alto y HP muy bajos promedia un CR moderado, pero su distribución de daño tiene cola pesada: la media del CR **no controla la varianza** del encuentro. Dos monstruos con el mismo CR pueden tener $\mathrm{Var}(\text{DPR})$ que difiere en un orden de magnitud.
3. **Efectos *save-or-suck*.** Un efecto binario de salvación (p. ej. *hold person*) introduce un Bernoulli de alto apalancamiento: el resultado del encuentro pasa a depender de **una sola tirada**, lo que rompe la estructura de suma de daño sobre la que se construye el CR y produce una distribución del resultado **bimodal** (no la unimodal implícita en la media).

**Hipótesis contrastable (H2).** El error de calibración del CR, medido como $\mathrm{MAE}_{\mathrm{CR}}$ (§3.5), es **creciente con $N$** (tamaño del grupo de monstruos) y **creciente con la presencia de efectos de control**. Se contrasta por Monte Carlo en el capítulo 5.

---

#### 1.3.3 Arquetipo 3 — Invarianza por diferencia de nivel y varianza controlada en cuatro grados
**Representante:** *Pathfinder 2e* (2019; revisión *Player Core* 2023).

**Por qué se incluye.** Es el único sistema mayoritario que resuelve **analíticamente** el problema del Arquetipo 1: acopla el escalado de todas las estadísticas a $+1/\text{nivel}$, de modo que el término de nivel **se cancela exactamente** en la comparación. Es, en términos de ingeniería, la solución de libro de texto al *treadmill*.

**Formalización 3.1 — cancelación del término de nivel.** Sea $L_A$ el nivel del atacante y $L_D$ el del defensor. Con escalado lineal acoplado,

$$
\mathrm{ATK}(L_A) = L_A + a_0, \qquad \mathrm{AC}(L_D) = 10 + L_D + c_0,
$$

de donde

$$
\delta = \mathrm{AC} - \mathrm{ATK} = 10 + (L_D - L_A) + (c_0 - a_0) = 10 - \Delta L + \kappa,
\qquad \Delta L := L_A - L_D.
$$

Por tanto

$$
P(\text{éxito}) = \operatorname{clip}\!\left(\frac{21-\delta}{20}, \cdot\right) = f(\Delta L,\ \text{rango de competencia}),
$$

**independiente de $L_A$ y $L_D$ por separado**. Este es el invariante central del sistema: dos personajes de nivel 3 y dos de nivel 13 con la misma diferencia relativa tienen **la misma distribución de resultados**. La consecuencia de diseño es que el nivel relativo $\Delta L$ es la *única* variable de dificultad, lo que convierte la tabla de encuentros en una función de una sola variable (y hace el sistema **analíticamente tratable**, criterio C3).

**Formalización 3.2 — los cuatro grados.** El resultado de una tirada se compara con la DC en cuatro umbrales:

| Resultado | Condición | Efecto |
|---|---|---|
| **Éxito crítico** | $r \ge \mathrm{DC}+10$ | doble daño / efecto potenciado |
| **Éxito** | $\mathrm{DC} \le r < \mathrm{DC}+10$ | efecto normal |
| **Fallo** | $\mathrm{DC}-10 \le r < \mathrm{DC}$ | sin efecto |
| **Fallo crítico** | $r < \mathrm{DC}-10$ | efecto agravado contra el actor |

Con $p_s = P(r \ge \mathrm{DC})$ y $p_c = P(r \ge \mathrm{DC}+10)$, y asumiendo que el crítico duplica el daño $D$:

$$
\mathbb{E}[\text{daño}] = D\,(p_s + p_c),
\qquad
\frac{\partial\,\mathbb{E}[\text{daño}]}{\partial m} = 0{,}05\,D + 0{,}05\,D = 0{,}10\,D,
$$

frente a $0{,}05\,D$ en un sistema lineal. **Cada punto de modificador vale el doble en la parte alta de la curva**: el sistema convierte el modificador en un multiplicador de *dos* canales (impacto y crítico) y restaura el valor marginal del +1 sin recurrir a la divergencia del Arquetipo 1.

**Formalización 3.3 — economía de tres acciones y MAP.** Cada turno dispone de tres acciones; los ataques múltiples sufren penalización $\mathrm{MAP} \in \{0,-5,-10\}$. Con $p$ = probabilidad de impacto del primer ataque, el daño esperado de atacar tres veces es

$$
\mathbb{E}[D_3] = D\bigl[p + (p-0{,}25)^{+} + (p-0{,}50)^{+}\bigr],
$$

función **cóncava y con rendimientos marginales decrecientes** (la tercera acción vale típicamente la mitad o menos que la primera, y a menudo cero). La consecuencia es que el óptimo deja de ser «atacar tres veces» y pasa a ser **interior**: moverse, desmoralizar, flanquear o usar una acción de habilidad compiten con el ataque. Matemáticamente, la concavidad de la función de valor de acción **elimina la degeneración estacionaria** de los sistemas en los que la acción dominante es siempre atacar.

**Formalización 3.4 — presupuesto de XP exponencial en base 2.** La tabla de encuentros satisface, con excelente aproximación,

$$
\mathrm{XP}(\Delta L) \;=\; 40\cdot 2^{\Delta L/2},
$$

que reproduce los valores canónicos: $\Delta L=0 \to 40$; $+1 \to 60$ (frente a $40\sqrt2 \approx 56{,}6$); $+2 \to 80$; $+3 \to 120$ (frente a $113{,}1$); $+4 \to 160$. La lectura matemática es que **cada $+2$ niveles duplica el poder de combate**. Bajo la ley cuadrática de Lanchester, el poder de una fuerza es proporcional al producto de su **EHP** (effective hit points) por su **EDPR** (effective damage per round):

$$
\text{Power} \;\propto\; \mathrm{EHP}\times \mathrm{EDPR},
$$

de modo que duplicar el poder exige multiplicar ambos factores por $\sqrt2$, es decir, un factor $2^{1/2}$ **por nivel**. La tabla de XP es, por tanto, la **inversa discreta** de una ley de Lanchester con $\gamma = 2$ y escalado multiplicativo por nivel. Es el único de los seis arquetipos cuyo sistema de amenaza es **consistente con una ley de potencia** en lugar de con una tabla de multiplicadores *ad hoc*.

**Hipótesis contrastable (H3).** El exponente empírico $\hat\gamma$ estimado por simulación para PF2e es $\approx 2$ y **estable** en todo el rango de niveles, mientras que para 5e es inestable y **decreciente con $N$**. Se contrasta con la métrica M4 (§3.4).

---

#### 1.3.4 Arquetipo 4 — Táctico moderno sin tirada de impacto / resolución directa por *tiers*
**Representantes:** *Draw Steel* (MCDM), *Nimble 5e*, *Lancer*.

**Por qué es clave para el TFG (y para SOTS).** El repositorio `sots-dev` toma explícitamente *Draw Steel* como referencia de diseño. La razón matemática es precisa: los Arquetipos 1–3 construyen el daño como **producto de una Bernoulli por una variable de daño**,

$$
D_{\text{turno}} = B \cdot Y, \qquad B \sim \mathrm{Bernoulli}(p_{\text{hit}}),\ Y \sim F_{\text{daño}},
$$

lo que genera una **masa de probabilidad en cero** de tamaño $1-p_{\text{hit}}$: el «turno nulo». En un sistema con $p_{\text{hit}}\approx 0{,}6$, cuatro de cada diez turnos no producen progreso alguno, y la varianza del *time-to-kill* se dispara porque el proceso es una **suma de Bernoulli con huecos**.

**Nimble** elimina la tirada de impacto: se tira **directamente el dado de daño**, con $1 = $ fallo y el **valor máximo = crítico explosivo** (se vuelve a tirar y se suma). La masa en cero se reduce de $1-p_{\text{hit}}$ a $1/|S|$ (típicamente $1/6$ o $1/8$), y la cola derecha se **engrosa** por la explosión.

**Draw Steel** elimina el fallo nulo por completo mediante el **Power Roll**:

$$
R = 2\mathrm{d}10 + m, \qquad
\text{Tier 1}: R \le 11, \quad
\text{Tier 2}: 12 \le R \le 16, \quad
\text{Tier 3}: R \ge 17.
$$

Los tres tiers producen **siempre** un efecto (de magnitud creciente), de modo que $P(\text{turno sin progreso}) = 0$. Con $m=0$:

$$
P(\text{T1}) = \frac{55}{100} = 0{,}55, \qquad
P(\text{T2}) = \frac{35}{100} = 0{,}35, \qquad
P(\text{T3}) = \frac{10}{100} = 0{,}10,
$$

y cada $+2$ de modificador **aproxima una duplicación** de la probabilidad de Tier 3 en la zona baja de la curva: $0{,}10 \to 0{,}21 \to 0{,}36$. La sensibilidad al modificador es, por tanto, **fuerte pero no degenerada**: no existe umbral en el que el sistema colapse a «siempre» o «nunca», porque los tiers son **partición del soporte**, no umbrales de éxito/fracaso.

**Otros dos mecanismos con estructura matemática propia.**
- **Malice (Director).** Recurso que se acumula por ronda y se gasta en habilidades especiales: es un **presupuesto de acciones adversarial con acumulación**, formalizable como un proceso de llegada con coste discreto. Introduce **planificación** en el lado del Director (el «oponente» del modelo), lo que rompe el supuesto de política estacionaria.
- **Minions con HP compartido.** Un grupo de $k$ esbirros comparte una reserva de HP; cada $h$ de daño elimina una unidad. El número de unidades vivas es entonces

$$
k(t) = k_0 - \left\lfloor \frac{\text{daño acumulado}}{h} \right\rfloor,
$$

y su DPR agregado es **lineal** en $k(t)$, no en $k_0$: el grupo se **degrada** de forma continua, en lugar de mantener potencia completa hasta la muerte de cada unidad. Esto convierte la dinámica de grupo en un sistema de **retroalimentación negativa** (a diferencia de la Lanchester pura, donde las bajas reducen el fuego enemigo pero la potencia propia no decae por daño parcial).

**Qué se estudia y qué se demuestra.**
1. Comparación del **coeficiente de variación** $\mathrm{CV} = \sigma_{\mathrm{DPR}}/\mu_{\mathrm{DPR}}$ entre sistemas con Bernoulli y sistemas con tier.
2. Distribución del **TTK** y, en particular, **reducción de la probabilidad de turnos sin progreso** en la cadena de Markov.
3. Que la eliminación de la Bernoulli **no elimina la varianza**: la desplaza de la *ocurrencia* (¿hay daño?) a la *magnitud* (¿cuánto daño?). Se demuestra que $\mathrm{CV}$ total puede incluso aumentar si la cola de magnitud es suficientemente pesada — resultado contraintuitivo y, por ello, valioso.

**Hipótesis contrastable (H4).** $\mathbb{E}[T]$ es **menor y menos variable** en Draw Steel/Nimble que en 5e para el mismo DPR medio, y $P(\Delta S_t = 0) \approx 0$ es la causa dominante (no la magnitud media). Se contrasta con M2 y M1 (§3).

---

#### 1.3.5 Arquetipo 5 — Sistemas narrativos / ficción-primero y pools de éxito máximo
**Representantes:** *Powered by the Apocalypse* ($2\mathrm{d}6$, *Apocalypse World*, 2010) y *Blades in the Dark* (*Forged in the Dark*, $X\mathrm{d}6$, 2017).

**Por qué se incluye.** Es la objeción teórica más frecuente a un TFG cuantitativo: «los juegos narrativos no tienen matemáticas». **La objeción es falsa**, y demostrarlo es uno de los aportes del capítulo: los sistemas *rules-light* tienen una estructura matemática **distinta**, no ausente. Su dado es simple; su **espacio de estados** es el que carga la complejidad.

**Formalización 5.1 — PbtA y la partición fija.** Con $2\mathrm{d}6 + m$:

$$
P(\text{fallo}) = P(R \le 6), \qquad
P(\text{éxito parcial}) = P(7 \le R \le 9), \qquad
P(\text{éxito completo}) = P(R \ge 10).
$$

La distribución es la convolución triangular de dos uniformes discretas (36 resultados equiprobables), y la **partición es fija**: no depende del enemigo ni de la dificultad, solo de $m$. Tabla exacta:

| $m$ | $P(\le 6)$ | $P(7\text{–}9)$ | $P(\ge 10)$ |
|---|---|---|---|
| $-1$ | $21/36 = 58{,}3\,\%$ | $12/36 = 33{,}3\,\%$ | $3/36 = 8{,}3\,\%$ |
| $0$ | $15/36 = 41{,}7\,\%$ | $15/36 = 41{,}7\,\%$ | $6/36 = 16{,}7\,\%$ |
| $+1$ | $10/36 = 27{,}8\,\%$ | $16/36 = 44{,}4\,\%$ | $10/36 = 27{,}8\,\%$ |
| $+2$ | $6/36 = 16{,}7\,\%$ | $15/36 = 41{,}7\,\%$ | $15/36 = 41{,}7\,\%$ |
| $+3$ | $3/36 = 8{,}3\,\%$ | $12/36 = 33{,}3\,\%$ | $21/36 = 58{,}3\,\%$ |

Obsérvese que el rango útil de $m$ es $\{-1,\dots,+3\}$: **cinco valores** cubren toda la escala de competencia del juego. El sistema no modela dificultad con el dado; la modela con la **ficción**.

**Formalización 5.2 — Blades in the Dark y el máximo de un pool.** Con $X$ dados de seis caras y éxito si el máximo es $\ge 4$:

$$
P(\text{crítico}) = P\!\left(\max_{1\le i\le X} D_i = 6\right) = 1 - \left(\frac{5}{6}\right)^{X},
$$
$$
P(\text{éxito parcial}) = P\!\left(\max_{1\le i\le X} D_i \in \{4,5\}\right) = \left(\frac{5}{6}\right)^{X} - \left(\frac{3}{6}\right)^{X},
$$
$$
P(\text{fallo}) = \left(\frac{3}{6}\right)^{X} = 2^{-X}.
$$

| $X$ | $P(\text{fallo})$ | $P(\text{parcial})$ | $P(\text{crítico})$ |
|---|---|---|---|
| $1$ | $50{,}0\,\%$ | $33{,}3\,\%$ | $16{,}7\,\%$ |
| $2$ | $25{,}0\,\%$ | $44{,}4\,\%$ | $30{,}6\,\%$ |
| $3$ | $12{,}5\,\%$ | $45{,}4\,\%$ | $42{,}1\,\%$ |
| $4$ | $6{,}25\,\%$ | $42{,}0\,\%$ | $51{,}8\,\%$ |

El **fallo decae geométricamente** ($2^{-X}$) y el crítico **satura exponencialmente** ($1-(5/6)^X$): el sistema tiene **rendimientos decrecientes del pool** con asíntota en el crítico, lo que es una elección de diseño deliberada (más dados nunca eliminan el riesgo, pero lo hacen cada vez menos costoso). La *pool* es un **presupuesto de varianza**, no de potencia.

**Formalización 5.3 — Posición y Efecto como matriz de transición.** El núcleo matemático de *Forged in the Dark* no es el dado: es la tupla $(\text{Posición}, \text{Efecto})$.

- **Posición** $\in \{\text{controlada}, \text{arriesgada}, \text{desesperada}\}$: fija la **magnitud de la consecuencia** en caso de fallo (daño, estrés, complicación), es decir, el **coste** de la transición.
- **Efecto** $\in \{\text{limitado}, \text{estándar}, \text{grande}\}$: fija el **número de *ticks*** que se avanzan en el **Reloj de Progreso** (típicamente 4, 6 u 8 segmentos).

Formalmente, sea $\Phi_t \in \{0,\dots,C\}$ el reloj de progreso del objetivo y $H_t$ el estrés/daño acumulado. La transición es

$$
\Phi_{t+1} = \Phi_t + \underbrace{\eta(\text{efecto},\,r_t)}_{\text{ticks}},\qquad
H_{t+1} = H_t + \underbrace{\chi(\text{posición},\,r_t)}_{\text{consecuencia}},
$$

con $r_t$ el resultado del pool (fallo / parcial / crítico). **La probabilidad del dado es invariante respecto al enemigo**: lo que cambia con la dificultad es la **magnitud de la transición**, no $p$. Este es el punto matemático central del arquetipo y la razón por la que el sistema es comparable con los demás: la dificultad ha migrado del **espacio de probabilidad** al **espacio de estados**.

**Formalización 5.4 — el reloj como cadena de Markov absorbente.** Con $C$ segmentos y ticks $\eta \in \{0,1,2,3\}$ según resultado, la matriz de transición sobre $\{0,\dots,C\}$ es una **cadena absorbente** con estado final $C$ (objetivo cumplido) y, en paralelo, un estado de **fallo por estrés** $H \ge H_{\max}$. El sistema es, por tanto, un **proceso bidimensional** $(\Phi_t, H_t)$ exactamente análogo —en estructura, no en notación— al espacio $(\mathrm{PS},\mathrm{AG})$ de SOTS (§1.3.6). Esto justifica plenamente su inclusión: **es el mismo objeto matemático con otra piel**.

**Hipótesis contrastable (H5).** La distribución del número de «rondas» hasta completar un reloj de $C=8$ con posición arriesgada y efecto estándar tiene menor varianza relativa que el TTK de un combate de 5e con la misma probabilidad media de éxito. Se contrasta con M1.

---

#### 1.3.6 Arquetipo 6 — Sistema híbrido de estudio: *Sons of the Sky* (SOTS v0.14)

**Por qué es el caso central y no un caso más.** SOTS no pertenece a ninguno de los cinco arquetipos: **combina** cuatro mecanismos que en la literatura aparecen por separado. Ese es exactamente el interés de un TFG de ingeniería: analizar un sistema nuevo cuya estructura no está caracterizada.

**Formalización 6.1 — resolución por diferencia de distribuciones binomiales opuestas (Canon 0.14 vs. Legado 0.13).** En el canon v0.14 de SOTS, el atacante tira $A$ dados d6 y el defensor $D$ dados d6, contando éxitos en $\{4,5,6\}$ ($p_0 = 0{,}5$ por dado; $p_{\text{vent}} = 0{,}75$ al repetir fallos; $p_{\text{desv}} = 0{,}25$ al repetir éxitos). El margen neto de éxitos («hitos de impacto») es la diferencia de dos variables binomiales independientes:

$$
M \;=\; S_A - S_D,
\qquad S_A \sim \operatorname{Bin}(A, p_A),\quad S_D \sim \operatorname{Bin}(D, p_D).
$$

> **Nota de evolución histórica (0.13 $\to$ 0.14).** En la versión heredada 0.13 se sumaban las caras de los dados ($\sum U_i - \sum V_j$, convolución de Irwin–Hall discretizada con $\mathbb{E}=3{,}5(A-D)$ y $\operatorname{Var}=\frac{35}{12}(A+D)$). El parche 0.14 sustituyó la suma por conteo binomial de éxitos con $p=0{,}5$, comprimiendo la escala de márgenes a $\{0, 1, 2, 4+\}$ y reduciendo la varianza por dado en un factor $35/3 \approx 11{,}67\times$ ($\operatorname{Var}(B_i)=0{,}25$ frente a $35/12\approx 2{,}917$). Comparar analíticamente el paso 0.13 $\to$ 0.14 dentro del TFG demuestra por qué el conteo binomial estabiliza los umbrales de daño escalonado.

De la independencia y la linealidad en el modelo 0.14 ($p_A = p_D = 1/2$) se obtiene de forma exacta:

$$
\mathbb{E}[M] = \tfrac{1}{2}(A-D), \qquad
\operatorname{Var}(M) = \tfrac{1}{4}(A+D) = 0{,}25\,(A+D).
$$

Cuando $A=D=n$, la distribución de $M = S_A - S_D$ es equivalente a $\operatorname{Bin}(2n, 1/2) - n$, **simétrica alrededor de 0**, de modo que

$$
P(M > 0) = P(M < 0) = \frac{1 - P(M = 0)}{2}, \qquad P(M = 0) = \binom{2n}{n} 2^{-2n}.
$$

Por la fórmula de Stirling, la probabilidad de **empate en éxitos** decae asintóticamente como

$$
P(M = 0) = \binom{2n}{n} 2^{-2n} \;\sim\; \frac{1}{\sqrt{\pi n}} \;\propto\; n^{-1/2},
$$

y en caso de empate ($M=0$), el desempate por número de seises compara dos binomiales condicionadas $\operatorname{Bin}(s, 1/3)$ antes de activar el *Choque* de Fuerza.

**Formalización 6.2 — daño determinista por escalones.** Los éxitos netos se traducen en daño mediante una **función escalonada**:

$$
\text{daño}(D_{\text{net}}) =
\begin{cases}
0, & D_{\text{net}} \le 0,\\
\text{Básico}, & D_{\text{net}} = 1,\\
\text{Básico} + \text{Agravado}, & D_{\text{net}} = 2,\\
\text{Básico} + \text{Agravado} + \text{Crítico}, & D_{\text{net}} \ge 4.
\end{cases}
$$

Nótese el **hueco en $D_{\text{net}} = 3$** y el salto en $4$: la función no es lineal ni cóncava, es **escalonada con una discontinuidad de salto**. Esto crea una zona de «meseta» ($D_{\text{net}}=3$) que desincentiva la inversión marginal en el pool justo antes del umbral, y un **acantilado** en el 4 que la incentiva justo después. Matemáticamente, la función de daño esperado es **no cóncava**, lo que puede producir **óptimos en los extremos** (todo o nada) en la política de construcción de personaje. Es una patología detectada *ex ante* y, por tanto, un candidato natural a recomendación de diseño.

**Formalización 6.3 — reducción de daño plana tipo ReLU.** La defensa resta un valor fijo $\mathrm{RS}$:

$$
D_{\text{eff}} = \max(0,\ D - \mathrm{RS}) = (D-\mathrm{RS})^{+}.
$$

Esta es una **ReLU** aplicada al daño, y su esperanza admite la identidad de supervivencia

$$
\mathbb{E}\bigl[(D-\mathrm{RS})^{+}\bigr] = \sum_{k=\mathrm{RS}+1}^{\infty} P(D \ge k),
$$

válida para $D$ entera no negativa. La consecuencia es que la DR plana **no reduce la varianza**: la trunca. Aumenta la masa en cero (más «turnos nulos» por absorción) y deja intacta la cola derecha. Dicho de otro modo, la ReLU **desplaza la distribución a la izquierda y la censura por abajo**, pero no la comprime. Esto la distingue radicalmente de la AC (que reduce $p$ uniformemente) y de la resistencia porcentual (que escala $\mu$ y $\sigma$ proporcionalmente).

**Formalización 6.4 — espacio de estados bidimensional $(\mathrm{PS}, \mathrm{AG})$ con transición de fase.** El estado del combatiente es un par ordenado: $\mathrm{PS}$ (puntos de salud) y $\mathrm{AG}$ (aguante, reserva defensiva). El modelo interpretativo que se contrastará con la implementación del repositorio es

$$
\frac{d\,\mathrm{PS}}{dt} = -\kappa \cdot D_{\text{eff}} \cdot \mathbb{1}\{\mathrm{AG} = 0\},
\qquad
\frac{d\,\mathrm{AG}}{dt} = -D_{\text{eff}} \cdot \mathbb{1}\{\mathrm{AG} > 0\},
$$

de modo que mientras $\mathrm{AG} > 0$ el daño se descarga sobre el aguante, y al alcanzar $\mathrm{AG}=0$ el combatiente queda **Expuesto** y el daño pasa a $\mathrm{PS}$ con un factor de amplificación $\kappa \ge 1$. La anulación de $\mathrm{AG}$ es un **punto de no diferenciabilidad** de la función de supervivencia: la derivada del daño esperado respecto al tiempo cambia de régimen. Es una **transición de fase** en el sentido dinámico (cambio de exponente efectivo), no en el sentido termodinámico.

**Consecuencia analítica.** El TTK se descompone como

$$
T = T_{\mathrm{AG}} + T_{\mathrm{PS}},
$$

suma de dos tiempos **independientes en estructura pero acoplados en parámetros**. Si $\mathrm{CV}(T_{\mathrm{AG}})$ y $\mathrm{CV}(T_{\mathrm{PS}})$ son ambos $< 1$, entonces $\mathrm{CV}(T) < \max\{\mathrm{CV}(T_{\mathrm{AG}}), \mathrm{CV}(T_{\mathrm{PS}})\}$: **la descomposición en fases reduce la varianza relativa del TTK**. Este es el argumento matemático que justifica el doble recurso como mecanismo de *pacing*: no hace el combate más largo, lo hace **más predecible**. Es una de las hipótesis centrales que el TFG debe verificar por simulación.

**Qué se estudia y qué se demuestra en SOTS.**
1. Distribución exacta y asintótica de $D_{\text{net}}$ (convolución y aproximación normal con corrección de continuidad).
2. Efecto de la ReLU sobre $P(\Delta S_t = 0)$ y sobre la cola del TTK.
3. No convexidad de la función de daño esperado por el escalón en $D_{\text{net}}=4$ y su efecto sobre políticas óptimas.
4. Reducción de $\mathrm{CV}(T)$ inducida por la fase $\mathrm{AG}$.
5. Comparación de su calibración interna (si existe una métrica de amenaza tipo «AZ») frente a CR y XP.

---

### 1.4 Exclusión explícita: qué **no** se estudia y por qué

La taxonomía es cerrada, y por tanto la exclusión debe ser **argumentada**, no silenciosa.

| Sistema excluido | Motivo de exclusión |
|---|---|
| *GURPS*, *Savage Worlds*, *BRP* | Redundantes con el Arquetipo 2 (tirada d20/d100 con modificadores acotados); no aportan un kernel nuevo (falla C1). |
| *Shadowrun*, *World of Darkness* (pools de d10 con éxitos) | Estructuralmente cercanos al Arquetipo 5 ($X$d6 con umbral); la diferencia es de parámetro, no de modelo (falla C1). Se citan como validación externa del modelo de pool, no como arquetipo. |
| *Call of Cthulhu* (d100 por porcentaje) | La resolución percentile es una transformación monótona trivial de la d20 con $p$ continuo; no aporta dinámica nueva y su combate no es el objeto del TFG (falla C1, C5). |
| *Lancer* (como arquetipo independiente) | Se integra **dentro** del Arquetipo 4 como variante de resolución por tiers; no se separa para evitar duplicar la celda. |
| *D&D 4e* | Interesante (poderes por rol, economía de acciones muy reglada) pero su corpus estadístico es menos accesible que 3.5e/5e y su posición histórica ya está cubierta por los Arquetipos 1 y 2 (falla C2, C4). Se menciona como trabajo futuro. |
| Videojuegos, *roguelikes*, *auto-battlers* | Fuera del alcance declarado: el TFG estudia TTRPG (resolución mediada por reglas explícitas y árbitro humano). Se citan como literatura adyacente. |

> **Regla de cierre.** Cualquier sistema añadido después de la aprobación de este capítulo requiere demostrar que **no es isomorfo** a ninguno de los seis (test de C1) y que aporta una métrica o un régimen dinámico nuevo. La carga de la prueba recae sobre la ampliación, no sobre la exclusión.

---

## 2. Matriz comparativa multidimensional de los seis arquetipos

### 2.1 Tabla A — Arquetipos 1 a 3 (tradición d20)

| Dimensión | **A1. Clásico / 3.5e** | **A2. D&D 5e** | **A3. Pathfinder 2e** |
|---|---|---|---|
| **Mecánica base** | d20 + modificadores vs. AC o THAC0; salvaciones tabuladas | d20 + mod vs. AC; ventaja/desventaja (2d20 keep max/min) | d20 + mod vs. DC con **4 grados**; 3 acciones + reacción |
| **Distribución subyacente** | $U\{1..20\}$ truncada en $\{0{,}05,0{,}95\}$ | $U\{1..20\}$; $\max$/$\min$ de 2 uniformes | $U\{1..20\}$ con **partición en 4 regiones** |
| **Modelo de defensa** | AC umbral (fija) + salvaciones por categoría | AC umbral (fija) + salvaciones con competencia | AC umbral **escalada con el nivel** + salvaciones con 4 grados |
| **Escalado con el nivel** | **Divergente**: $\delta(L) \sim -L/2$ → saturación | **Acotado**: $\delta \in [8,10]$ constante | **Acoplado**: $+1$/nivel en todo → $\delta$ depende solo de $\Delta L$ |
| **Economía de acciones** | 1 acción + movimiento + acción gratuita; ataque completo inmóvil | acción + acción adicional + reacción + movimiento | **3 acciones** + 1 reacción; MAP $0/-5/-10$ |
| **Métrica de balance** | Nivel de encuentro / XP por tabla (Gygax) | **CR** = media(CR def, CR of) + multiplicadores de encuentro | **Presupuesto de XP**: $40\cdot 2^{\Delta L/2}$ |
| **Invariante optimizado** | *Ninguno explícito* (el «equilibrio» es empírico y por tabla) | **Probabilidad de impacto** en banda $[0{,}55,0{,}65]$ | **Diferencia de nivel** $\Delta L$ como única variable |
| **Patología principal** | *Treadmill* numérico y **rocket tag**: $\mathbb{E}[T]\to 1$, $\mathrm{Var}(T)\to 0$ | **Error de calibración del CR**: multiplicadores escalonados, *glass cannons*, *save-or-suck* | **Dependencia total del invariante**: si el DJ rompe el acoplamiento $+1$/nivel, el sistema colapsa |

### 2.2 Tabla B — Arquetipos 4 a 6 (táctico moderno, narrativo e híbrido)

| Dimensión | **A4. Draw Steel / Nimble** | **A5. PbtA / Blades** | **A6. SOTS v0.14** |
|---|---|---|---|
| **Mecánica base** | *Power Roll* $2\mathrm{d}10+m$ en 3 tiers (sin fallo nulo); Nimble: dado de daño directo, 1 = fallo, máx = crítico explosivo | $2\mathrm{d}6+m$ (PbtA) o $X\mathrm{d}6$ keep-highest (BitD) + Posición/Efecto | $A\mathrm{d}6 - D\mathrm{d}6$ (diferencia de pools) + escalones de daño + ReLU |
| **Distribución subyacente** | $2\mathrm{d}10$ (triangular, soporte 2–20) o dado de daño con cola explosiva | $2\mathrm{d}6$ triangular (36 casos) / $\max$ de $X$ uniformes | **Convolución de diferencias**; $\mathbb{E}=3{,}5(A-D)$, $\operatorname{Var}=\frac{35}{12}(A+D)$ |
| **Modelo de defensa** | Defensa estática + *Malice* del Director; **Minions** con HP compartido | **Posición** (controlada/arriesgada/desesperada): magnitud del coste, no $p$ | **ReLU**: $D_{\text{eff}}=\max(0,D-\mathrm{RS})$ + **AG** como reserva |
| **Escalado con el nivel** | Por **tiers de poder** (no por bonos acumulativos); el modificador se mantiene en rango corto | **Casi nulo**: el rango de $m$ es $\{-1,\dots,+3\}$; escala la *ficha*, no el dado | Por **tamaño de pool** ($A$, $D$) y por escalón de daño; crecimiento sublineal en el dado |
| **Economía de acciones** | Acción principal + maniobra + movimiento; recursos por encuentro | **Sin economía de acciones formal**: el «turno» es una escena o un *score* | Acción + reacción; el recurso escaso es el **pool** y el **AG** |
| **Métrica de balance** | **Tiers** de amenaza + presupuesto de encuentro del Director | **Relojes de progreso** ($C$ segmentos) y **estrés** máximo | Métrica propia de amenaza («AZ»), a formalizar en el cap. 4 |
| **Invariante optimizado** | **Cero turnos nulos**: todo resultado produce efecto | **Invarianza de $p$** respecto al enemigo; la dificultad vive en el **estado** | **Simetría del pool** $A=D \Rightarrow \mathbb{E}[D_{\text{net}}]=0$; descomposición en fases $\mathrm{AG}\to\mathrm{PS}$ |
| **Patología principal** | **Varianza de magnitud**: la cola del crítico explosivo puede dominar el TTK; *Malice* introduce política adversarial no estacionaria | **Opacidad de la dificultad**: al no haber $p$ de referencia, la calibración es **cualitativa**; el reloj puede volverse trivial o imposible | **No convexidad** por el hueco en $D_{\text{net}}=3$ y el salto en 4; ReLU que **censura** en lugar de comprimir |

### 2.3 Lectura transversal: los tres ejes que realmente separan a los seis arquetipos

Las dos tablas anteriores contienen ocho dimensiones, pero el análisis factorial revela que **la variación entre arquetipos se concentra en tres ejes**:

**Eje I — ¿Dónde vive la dificultad?**
$$
\text{dado }(p) \;\longleftrightarrow\; \text{estado }(\Phi, H) \;\longleftrightarrow\; \text{tabla }(\mathrm{CR}, \mathrm{XP}).
$$
Los Arquetipos 1–2 y 4 ponen la dificultad en el dado o en la tabla; el 3 la pone en $\Delta L$; el 5 la pone **enteramente** en el estado; el 6 la reparte entre el pool (dado) y el AG (estado).

**Eje II — ¿Se conserva la varianza, se comprime o se desplaza?**
- **A1:** la varianza *se degenera* (se va a los extremos con el nivel).
- **A2:** la varianza *se comprime* (ventaja reduce $\sigma$ un $33{,}3\,\%$; *bounded accuracy* fija la banda).
- **A3:** la varianza *se redistribuye* (el crítico concentra la cola; el MAP la recorta por abajo).
- **A4:** la varianza *se desplaza* de la ocurrencia a la magnitud.
- **A5:** la varianza *se externaliza* (el estado la absorbe; $p$ es constante).
- **A6:** la varianza *se descompone* en fases ($T = T_{\mathrm{AG}} + T_{\mathrm{PS}}$), con reducción del CV relativo.

**Eje III — ¿Qué se optimiza?**
- A1: nada explícito. A2: $P_{\text{hit}} \in [0{,}55,0{,}65]$. A3: $\Delta L$ como invariante. A4: $P(\text{turno nulo}) = 0$. A5: invarianza de $p$. A6: simetría del pool y descomposición en fases.

> **Tesis del capítulo.** Un sistema de combate es, matemáticamente, una **decisión sobre dónde colocar la varianza**. Los seis arquetipos son seis respuestas distintas a esa misma pregunta, y las cinco métricas de §3 son las que permiten medir la respuesta sin depender de la notación del manual.

---

## 3. Métricas universales de comparación

El problema central del capítulo 6 es que los seis sistemas **no comparten unidades**: unos hablan de CR, otros de XP, otros de relojes, otros de AZ. La solución no es normalizar los números (imposible y engañoso), sino definir métricas **sobre la cadena de Markov del encuentro**, que es común a todos por construcción.

**Definición previa (proceso de encuentro).** Para cada sistema $k$ se define la cadena

$$
S_t = \bigl(\mathbf{H}_t,\ \mathbf{C}_t,\ \mathbf{A}_t,\ \Phi_t\bigr),
$$

donde $\mathbf{H}_t$ son los puntos de vida de todos los combatientes, $\mathbf{C}_t$ las condiciones activas, $\mathbf{A}_t$ los recursos (acciones, *Malice*, estrés, AG) y $\Phi_t$ el potencial de progreso (reloj o equivalente). La cadena es **absorbente**: existe $T < \infty$ c.s. con $S_T \in \mathcal{S}_{\text{abs}}$ (victoria, derrota o retirada).

---

### 3.1 M1 — Distribución del *Time-To-Kill* ($\mathrm{TTK}$)

**Definición.**
$$
T \;=\; \min\{\,t \ge 0 : S_t \in \mathcal{S}_{\text{abs}}\,\},
$$
y se caracteriza por la terna
$$
\bigl(\ \mathbb{E}[T],\ \operatorname{Var}(T),\ \text{Asimetría}(T) = \frac{\mathbb{E}[(T-\mathbb{E}T)^3]}{\operatorname{Var}(T)^{3/2}}\ \bigr).
$$

**Cálculo analítico (cadena absorbente).** Sea $Q$ la submatriz de transición entre estados **transitorios**. La matriz fundamental es
$$
N = (I-Q)^{-1},
$$
y, escribiendo $\boldsymbol{\tau} = N\mathbf{1}$ y $N_{\mathrm{dg}} = \operatorname{diag}(N)$,
$$
\mathbb{E}[T] = \boldsymbol{\tau}, \qquad
\operatorname{Var}(T) = (2N - I)\boldsymbol{\tau} - \boldsymbol{\tau}\circ\boldsymbol{\tau},
$$
donde $\circ$ es el producto de Hadamard. Estas fórmulas son **exactas** y se usarán siempre que el espacio de estados sea tratable (A3 y A6 con parámetros pequeños); en caso contrario, se estiman por Monte Carlo con intervalos de confianza *bootstrap*.

**Interpretación.** Un $\mathbb{E}[T]$ bajo con $\operatorname{Var}(T)$ baja indica un combate **corto y determinista** (A1 en niveles altos, *rocket tag*). Un $\mathbb{E}[T]$ alto con asimetría positiva fuerte indica **colas de estancamiento** (A2 frente a monstruos con mucha HP y poco daño, o A5 con relojes largos).

---

### 3.2 M2 — Probabilidad de turno nulo, $P(\Delta S_t = 0)$

**Definición fuerte.**
$$
p_0 \;=\; \Pr\bigl(S_{t+1} = S_t \mid S_t \notin \mathcal{S}_{\text{abs}}\bigr).
$$

**Definición débil (operativa).** En la práctica, un turno puede cambiar el estado sin cambiar el *progreso*. Se define un **potencial de progreso** monótono $\Phi: \mathcal{S}\to\mathbb{R}_{\ge 0}$ (daño acumulado sobre el bando contrario, ticks de reloj, recursos gastados) y
$$
p_0^{\varepsilon} \;=\; \Pr\bigl(\Phi(S_{t+1}) - \Phi(S_t) \le \varepsilon\bigr).
$$
Se reportan ambas: $p_0$ exacta y $p_0^{\varepsilon}$ con $\varepsilon$ fijado por el protocolo (§3.6).

**Predicciones por arquetipo (contrastables).**

| Arquetipo | $p_0$ esperado | Causa dominante |
|---|---|---|
| A1 (niveles altos) | $\to 0$ | todo impacta; el «turno nulo» desaparece por saturación, no por diseño |
| A2 | $\approx 0{,}35\text{–}0{,}45$ | fallo de impacto ($1-p_{\text{hit}}$) + absorción |
| A3 | $\approx 0{,}10\text{–}0{,}20$ | el fallo existe pero el crítico y los 4 grados garantizan progreso parcial |
| A4 | $\approx 0$ | **por construcción**: los tiers son una partición del soporte |
| A5 | $0$ (PbtA) / $2^{-X}$ (BitD) | en PbtA todo resultado produce *ficción*; en BitD el fallo es un estado, no un no-op |
| A6 | $\approx 0{,}11\text{–}0{,}17$ (empate) $+$ absorción por RS | $P(D_{\text{net}}=0)$ y la ReLU |

**Comentario.** Esta métrica es la que mejor captura la **diferencia fenomenológica** entre sistemas: dos juegos con el mismo DPR medio pueden diferir en un factor 4 en $p_0$, y esa diferencia domina la percepción de «fluidez» del combate. Es, además, la única métrica que se puede estimar **sin conocer el sistema de amenaza**, lo que la hace robusta a la crítica de circularidad.

---

### 3.3 M3 — Sensibilidad global de Sobol ($S_i$, $S_{T_i}$)

**Motivación.** No basta con saber cuánta varianza hay: hay que saber **de dónde viene**. La descomposición de Sobol (ANOVA funcional) permite atribuir la varianza del resultado a cada factor de entrada, incluidas las **interacciones**.

**Definición.** Sea $Y = f(X_1,\dots,X_d)$ el resultado del encuentro (p. ej. indicador de victoria, o $T$), con $X_i \sim U[0,1]$ independientes y $V = \operatorname{Var}(Y)$. Entonces
$$
V = \sum_i V_i + \sum_{i<j} V_{ij} + \cdots + V_{1\dots d},
\qquad
S_i = \frac{V_i}{V},
\qquad
S_{T_i} = 1 - \frac{V_{\sim i}}{V},
$$
donde $V_{\sim i}$ es la varianza condicional a **todos** los factores excepto $X_i$. Se verifica
$$
\sum_i S_i \le 1 \le \sum_i S_{T_i},
\qquad
S_{T_i} - S_i = \text{«interacción con el resto»}.
$$

**Elección de factores (los cinco del TFG).**

| Factor | Interpretación | Rango de normalización |
|---|---|---|
| $X_1$ | **Ofensiva** | bono de ataque / DPR en percentil del sistema |
| $X_2$ | **Defensa** | AC / RS / posición defensiva |
| $X_3$ | **Salud** | HP / PS+AG en percentil |
| $X_4$ | **Economía de acciones** | acciones por turno, MAP, recursos |
| $X_5$ | **Suerte del dado** | semilla / ruido de resolución |

**Estimación.** Se usa el estimador de Saltelli con $N(d+2)$ evaluaciones (o $N(2d+2)$ para $S_{T_i}$), con $N = 2^{12}$–$2^{14}$ y verificación de convergencia por submuestreo. Para sistemas con espacio de estados pequeño (A3, A6) los índices se calculan **exactamente** por enumeración, lo que proporciona un **control de validación** del estimador Monte Carlo: es un test de coherencia interno del TFG.

**Interpretación esperada.** Se conjetura que:
- En **A2** domina $X_5$ (la suerte) en el rango medio de CR, lo que explica la percepción de «encuentros impredecibles».
- En **A3** domina $X_4$ (economía de acciones), porque el MAP hace que la *secuencia* importe más que el bono.
- En **A6** domina $X_3$ (PS+AG) por la descomposición en fases, con interacción significativa $S_{35}$ (salud × acciones) por la ReLU.

---

### 3.4 M4 — Elasticidad de Lanchester ($\gamma$)

**Motivación.** Todos los sistemas de amenaza intentan responder a la pregunta: *«¿cuánto más fuerte es un grupo de $N$ que un individuo?»*. La respuesta correcta tiene un exponente, y ese exponente es medible.

**Ley de Lanchester (forma cuadrática).** Con dos fuerzas $A(t)$, $B(t)$ que se concentran mutuamente:
$$
\frac{dA}{dt} = -\beta B, \qquad \frac{dB}{dt} = -\alpha A
\;\Longrightarrow\;
\alpha\bigl(A_0^2 - A^2\bigr) = \beta\bigl(B_0^2 - B^2\bigr),
$$
de donde el **poder de combate** escala como
$$
F(N) \;\propto\; N^{2} \quad(\gamma = 2).
$$
La **ley lineal** (combate no concentrado, cuerpo a cuerpo antiguo) da $\gamma = 1$. Los sistemas reales ocupan un continuo $\gamma \in [1,2]$.

**Definición operativa para el TFG.** Se define el poder efectivo de una fuerza de $N$ unidades idénticas como
$$
F(N) \;=\; \Pr(\text{victoria} \mid N \text{ vs. } N_0 \text{ de referencia}),
$$
o, alternativamente, como la **tasa de daño agregada sostenida** (EDPR total × fracción de tiempo activa). Se estima $\gamma$ por regresión log-log:
$$
\log F(N) = \gamma \log N + c + \varepsilon,
\qquad
\hat\gamma = \frac{\operatorname{Cov}(\log N, \log F)}{\operatorname{Var}(\log N)}.
$$
Se reporta $\hat\gamma$ con su intervalo de confianza al $95\,\%$ y el $R^2$ del ajuste (un $R^2$ bajo indica que **no hay ley de potencia**, lo que es en sí mismo un resultado).

**Predicciones por sistema.**

| Sistema | $\hat\gamma$ esperado | Razón |
|---|---|---|
| A1 | $\approx 1$ (o inestable) | el *treadmill* satura el daño; el número importa poco |
| A2 | $1{,}2\text{–}1{,}6$ | el multiplicador escalonado de XP es subcuadrático |
| A3 | $\approx 2$ | la tabla de XP es la inversa discreta de una ley cuadrática |
| A4 | $1{,}5\text{–}1{,}8$ | los *minions* con HP compartido degradan el grupo de forma continua |
| A5 | $\approx 1$ | no hay agregación de fuerzas; el reloj es un proceso único |
| A6 | $1\text{–}2$ según $A$ vs. $D$ | la diferencia de pools no es linealmente aditiva |

---

### 3.5 M5 — Error de calibración del sistema de amenaza ($\mathrm{MAE}_{\mathrm{CR}}$ y *Brier score*)

**Motivación.** Todo sistema de amenaza promete una dificultad. La pregunta empírica es: **¿acierta?** Esta métrica es la que cierra el bucle entre teoría y práctica de diseño.

**Definición 1 — error de calibración en unidades del sistema.**
Para $M$ encuentros indexados por $j$, sea $\widehat{\mathrm{CR}}_j$ la dificultad **predicha** por las reglas (CR, presupuesto de XP, AZ, tier) y $\widetilde{\mathrm{CR}}_j$ la dificultad **empírica**, obtenida invirtiendo la curva de victoria estimada por Monte Carlo hasta el punto donde $\Pr(\text{victoria}) = 0{,}5$ (o el umbral declarado por el sistema):
$$
\mathrm{MAE}_{\mathrm{CR}} = \frac{1}{M}\sum_{j=1}^{M} \bigl|\widehat{\mathrm{CR}}_j - \widetilde{\mathrm{CR}}_j\bigr|.
$$
El uso de la media del error absoluto (y no del error cuadrático) es deliberado: es **robusto a los encuentros atípicos** (*glass cannons*), que de otro modo dominarían la métrica.

**Definición 2 — *Brier score* (calibración probabilística).** Para cada encuentro $j$ con probabilidad predicha $\hat{p}_j$ y resultado observado $o_j \in \{0,1\}$ (victoria del grupo de referencia):
$$
\mathrm{BS} = \frac{1}{M}\sum_{j=1}^{M} (\hat{p}_j - o_j)^2 \in [0,1],
\qquad
\mathrm{BS}_{\text{ref}} = \frac{1}{M}\sum_j \bar{o}(1-\bar{o}),
$$
donde $\mathrm{BS}_{\text{ref}}$ es la referencia trivial (predecir siempre la frecuencia base). La **habilidad** del sistema de amenaza se mide con el *Brier Skill Score*:
$$
\mathrm{BSS} = 1 - \frac{\mathrm{BS}}{\mathrm{BS}_{\text{ref}}}.
$$
Un $\mathrm{BSS} \le 0$ significa que el sistema de amenaza **no supera a una constante**: es el resultado más duro posible y, si se obtiene para algún arquetipo, constituye un hallazgo publicable.

**Definición 3 — curva de fiabilidad y ECE.** Se agrupan los encuentros en $K=10$ *bins* por $\hat{p}$, se calcula la frecuencia observada por bin y se reporta
$$
\mathrm{ECE} = \sum_{k=1}^{K} \frac{n_k}{M}\,\bigl|\bar{o}_k - \bar{p}_k\bigr|,
$$
que mide la **desviación media entre probabilidad declarada y frecuencia observada**. Es la métrica que mejor traduce «el CR miente» a un número.

**Predicciones.**

| Sistema | $\mathrm{MAE}_{\mathrm{CR}}$ | $\mathrm{BSS}$ | Diagnóstico esperado |
|---|---|---|---|
| A1 | alto y creciente con el nivel | $\approx 0$ o negativo en niveles altos | el sistema de amenaza deja de tener sentido con el *treadmill* |
| A2 | moderado, **creciente con $N$** | $0{,}1\text{–}0{,}3$ | falla en hordas y en *save-or-suck* |
| A3 | bajo y **estable** en $\Delta L$ | $> 0{,}4$ | el mejor calibrado de los seis |
| A4 | no aplicable directamente (usa tiers) | — | se recalibra a una escala común (§3.6) |
| A5 | no aplicable (sin statblocks) | — | análisis analítico de relojes |
| A6 | a determinar (métrica AZ) | — | aporte original del TFG |

---

### 3.6 Protocolo experimental común

Para que las cinco métricas sean comparables, deben calcularse bajo un protocolo **idéntico**. Sin él, la comparación es retórica.

| Parámetro | Valor | Justificación |
|---|---|---|
| Réplicas Monte Carlo | $R = 10^{4}$ (exploración), $10^{5}$ (resultados finales) | IC al $95\,\%$ para $p=0{,}5$: $\pm 0{,}0031$ con $10^{5}$ |
| Semilla | PRNG con semilla fija por celda experimental y *stream* independiente | reproducibilidad y ausencia de correlación entre celdas |
| Tamaño de grupo | $n = 4$ (referencia) y barrido $n \in \{1,2,3,4,6,8\}$ | captura la no linealidad de M4 |
| Nivel / CR | barrido completo del rango del sistema, normalizado a percentiles | evita comparar niveles que no existen en todos los sistemas |
| Condición de parada | absorción o $t_{\max} = 50$ rondas | evita cadenas no absorbentes por diseño |
| Métrica de progreso $\Phi$ | daño acumulado normalizado por HP total inicial | común a los seis arquetipos |
| $\varepsilon$ (turno nulo débil) | $0{,}5\,\%$ del HP total inicial | umbral declarado *a priori*, no ajustado *post hoc* |
| IC | *bootstrap* percentil con $B = 10^{3}$ remuestras | no requiere normalidad |
| Corrección de comparaciones múltiples | Holm–Bonferroni sobre el conjunto de contrastes | control del error tipo I familiar |

> **Regla de oro.** Ningún parámetro del protocolo se modifica después de observar resultados. Cualquier cambio se documenta como **análisis exploratorio** y se replica con semilla nueva.

---

### 3.7 Tabla resumen de las métricas

| Métrica | Símbolo | Qué mide | Unidad | Coste computacional | Arquetipos donde se aplica |
|---|---|---|---|---|---|
| **M1** | $\mathbb{E}[T], \operatorname{Var}(T), \text{skew}(T)$ | duración y dispersión del encuentro | rondas | bajo (MC) / exacto (cadena) | todos |
| **M2** | $p_0,\ p_0^{\varepsilon}$ | fracción de turnos sin progreso | probabilidad | bajo | todos |
| **M3** | $S_i,\ S_{T_i}$ | atribución de la varianza a 5 factores | adimensional | alto ($N(d+2)$ evaluaciones) | A2, A3, A6 (exacto en A3/A6 pequeños) |
| **M4** | $\hat\gamma$ | rendimiento de escala de la fuerza | exponente | medio (barrido de $n$) | A1–A4, A6 |
| **M5** | $\mathrm{MAE}_{\mathrm{CR}},\ \mathrm{BS},\ \mathrm{ECE}$ | acierto del sistema de amenaza | unidades del sistema / adimensional | bajo | A2, A3, A6 (A1 y A5 cualitativamente) |

---

## 4. Recomendación final sobre el alcance empírico

La pregunta «¿qué estudiar?» tiene una segunda mitad: **¿hasta dónde llevarlo?** El error simétrico al catálogo es la ambición desmedida: intentar simular los seis sistemas con el mismo nivel de detalle garantiza que ninguno esté bien hecho.

### 4.1 Tres niveles de análisis

| Nivel | Nombre | Qué incluye | Entregable |
|---|---|---|---|
| **A** | **Analítico** | Forma cerrada o asintótica de la distribución de resolución; cadena de Markov de estados reducidos; demostraciones | teoremas, proposiciones, tablas exactas |
| **S** | **Simulación Monte Carlo** | Modelo computacional del encuentro con statblocks reales; $R = 10^{4}$–$10^{5}$; estimación de M1, M2, M4, M5 | distribuciones empíricas, IC, contrastes |
| **M** | **Aprendizaje automático** | Sustituto (*surrogate*) entrenado sobre la simulación para estimar M3 (Sobol) y explorar el espacio de parámetros; *feature importance* como validación cruzada de la atribución de varianza | modelo sustituto, índices de sensibilidad, mapas de calor |

Los tres niveles son **acumulativos**: M se apoya en S, y S se valida contra A. Ningún arquetipo se lleva a M sin haber pasado por A y S.

### 4.2 Asignación recomendada

| Arquetipo | Nivel A (analítico) | Nivel S (Monte Carlo) | Nivel M (ML) | Justificación |
|---|---|---|---|---|
| **A1. Clásico / 3.5e** | **Sí** (forma cerrada de $P_{\text{hit}}$, saturación, TTK en el límite) | **Limitado**: solo el barrido de niveles clave ($L \in \{1,5,10,15,20\}$) | No | El corpus es enorme pero el modelo es simple; simular 20 niveles completos no añade información más allá de confirmar la monotonía ya demostrada. |
| **A2. D&D 5e** | **Sí** ($\max$ de 2d20, banda de *bounded accuracy*, álgebra del CR) | **Sí, completo** | **Sí** | Es el sistema con más datos (C4). El ML es aquí donde más rinde: el espacio de statblocks es de miles de puntos. |
| **A3. Pathfinder 2e** | **Sí** (invarianza $\Delta L$, 4 grados, MAP, XP exponencial) | **Sí, completo** | **Sí** | El más tratable analíticamente **y** con corpus completo: el mejor banco de pruebas para validar el pipeline. |
| **A4. Draw Steel / Nimble** | **Sí** ($2\mathrm{d}10$ y tiers; dado explosivo) | **Sí, modelo simplificado** | **Sí** (sobre el modelo simplificado) | No hay SRD con statblocks masivos; se modela el *kernel* de resolución, no el catálogo de monstruos. Es suficiente para M1, M2 y M4. |
| **A5. PbtA / Blades** | **Sí** ($2\mathrm{d}6$ exacto; $\max$ de $X$d6 exacto; cadena de relojes) | **No** | **No** | No usan statblocks numéricos: no hay nada que *scrapear*. La cadena de relojes es pequeña y se resuelve **exactamente** por enumeración. Simular sería ruido añadido. |
| **A6. SOTS v0.14** | **Sí** (convolución de pools, asintótica, ReLU, descomposición en fases) | **Sí, completo** | **Sí** | Es el caso de estudio central: máxima prioridad. El espacio de parámetros ($A$, $D$, RS, PS, AG) es de dimensión baja, lo que permite barridos densos y validación exacta de M3. |

### 4.3 Justificación de coste

El presupuesto de un TFG es finito, y el coste dominante **no es el cómputo**: es la **ingeniería de datos**. Cada sistema que se simula con statblocks reales exige un *pipeline* de extracción, normalización y validación de datos que consume tiempo de desarrollo y genera riesgo de error silencioso. La asignación de §4.2 concentra ese coste en **tres sistemas** (A2, A3, A6) más un **modelo simplificado** (A4), y libera a A1 y A5 del *pipeline* porque su análisis es **puramente analítico**.

En términos de retorno:
- **A2 + A3** dan el contraste empírico de mayor valor: son los dos sistemas mejor documentados y representan las dos filosofías opuestas de escalado (acotado vs. acoplado).
- **A6** da el aporte original: el sistema propio no ha sido analizado nunca con este instrumental.
- **A4** da la conexión con la vanguardia del diseño (y con la referencia declarada de `sots-dev`).
- **A1 + A5** dan el **marco**: sin ellos, el contraste de A2/A3 no tendría eje temporal ni eje paradigmático.

### 4.4 Plan de implementación por fases

| Fase | Contenido | Dependencias | Entregable |
|---|---|---|---|
| **F1** | Motor de resolución genérico: `Dice`, `Pool`, `Tier`, `ReLU`, `Clock` como objetos matemáticos | — | librería con tests unitarios de distribución (contraste $\chi^2$ contra la forma cerrada) |
| **F2** | Modelo analítico de A3 y A6 (enumeración exacta) | F1 | tablas exactas de TTK, $p_0$, M3 |
| **F3** | Simulador de encuentro con statblocks (A2, A3) | F1, *pipeline* de datos | resultados M1, M2, M4, M5 |
| **F4** | Modelo simplificado de A4 | F1 | resultados M1, M2, M4 |
| **F5** | Cadena de relojes de A5 | F1 (solo `Pool` y `Clock`) | resultados exactos M1, M2 |
| **F6** | Sustituto ML + Sobol (A2, A3, A6) | F3 | índices M3, mapas de sensibilidad |
| **F7** | Análisis comparativo integrado (cap. 6) | F2–F6 | tablas y figuras finales |

**Hito de validación.** Antes de F3, el motor de F1 debe reproducir **exactamente** las formas cerradas de §1.3 (ventaja de 5e, tiers de Draw Steel, pool de BitD, empate de SOTS). Si alguna distribución simulada se desvía de la analítica más allá del error de Monte Carlo, el motor está mal y **no se avanza**. Este es el control de calidad que separa un TFG de un *script*.

---

## 5. Riesgos metodológicos y mitigaciones

| Riesgo | Descripción | Mitigación |
|---|---|---|
| **R1. Sobreajuste del motor al sistema** | El simulador reproduce las reglas *como se recuerdan*, no como están escritas | Tests de distribución contra forma cerrada (F1) + revisión cruzada con el SRD |
| **R2. Sesgo de selección de statblocks** | Elegir monstruos «representativos» que no lo son | Muestreo estratificado por CR y por rol (bruto, artillero, controlador), con cuotas declaradas *a priori* |
| **R3. Falsa precisión** | Reportar $\mathbb{E}[T]$ con cuatro decimales a partir de $10^{3}$ réplicas | IC *bootstrap* obligatorios; cifras significativas limitadas por el IC |
| **R4. Circularidad de la métrica de amenaza** | Usar el CR para definir el encuentro y luego medir el error del CR | Los encuentros se definen por **composición** (nº y tipo), no por CR; el CR se usa solo como *predicción a evaluar* |
| **R5. Comparación de inconmensurables** | «5e es más letal que BitD» sin unidad común | Solo se comparan las cinco métricas de §3, nunca magnitudes crudas |
| **R6. Deriva de alcance** | Añadir sistemas o métricas a mitad del desarrollo | Taxonomía cerrada (§1.4) + protocolo congelado (§3.6) |
| **R7. Dependencia de la política** | Los resultados dependen de cómo juegue el «jugador simulado» | Se reportan cotas: política óptima (max daño), política ingenua (atacar siempre) y política aleatoria uniforme; la comparación se hace **dentro** de cada política |

> **R7 es el riesgo más subestimado.** Un sistema puede parecer equilibrado con una política y roto con otra. Reportar las tres políticas convierte una debilidad en un resultado: la **sensibilidad a la política** es, en sí misma, una dimensión de diseño.

---

## 6. Conclusiones del capítulo

1. **Qué estudiar.** Se estudian **seis arquetipos matemáticos** —no seis juegos—: (A1) escalado divergente clásico, (A2) precisión acotada con CR, (A3) invarianza por diferencia de nivel, (A4) resolución por tiers sin tirada de impacto, (A5) narrativo con relojes, (A6) híbrido SOTS. La selección está justificada por cinco criterios formales (C1–C5), con C1 y C5 obligatorios.

2. **Por qué esos y no otros.** Porque cada uno encarna un **modelo probabilístico y dinámico distinto**, y porque juntos cubren los tres ejes que estructuran el espacio de diseño: dónde vive la dificultad, qué se hace con la varianza y qué se optimiza. Los sistemas excluidos lo están por **redundancia estructural**, no por juicio de valor.

3. **Cómo compararlos.** Con cinco métricas agnósticas —TTK, turno nulo, Sobol, elasticidad de Lanchester y error de calibración— definidas sobre la cadena de Markov del encuentro y calculadas bajo un protocolo común congelado antes de observar resultados.

4. **Hasta dónde llevarlo.** Análisis completo (A+S+M) sobre **D&D 5e, Pathfinder 2e, Draw Steel/Nimble (simplificado) y SOTS**; análisis analítico y de cadena de relojes sobre **PbtA/Blades** y **D&D clásico/3.5e**. El coste se concentra donde hay datos y donde hay aporte original; el resto se resuelve con matemáticas, que es exactamente lo que un TFG de Ingeniería Matemática debe hacer.

5. **Tesis.** Un sistema de combate es una **decisión sobre dónde colocar la varianza**. Los seis arquetipos son seis respuestas, y las cinco métricas son la regla con la que se miden. El capítulo 6 no compara juegos: compara **decisiones de diseño**.

---

## Referencias

**Sistemas citados (manuales y SRD).**
- Moldvay, T. (1981). *Dungeons & Dragons Basic/Expert Set*. TSR.
- Gygax, G. (1979). *Advanced Dungeons & Dragons, Dungeon Masters Guide*. TSR.
- Tweet, J., Cook, M., Williams, S. (2003). *Dungeons & Dragons 3.5 Edition Player's Handbook*. Wizards of the Coast.
- Bulmahn, J. et al. (2009). *Pathfinder Roleplaying Game Core Rulebook*. Paizo.
- Mearls, M., Crawford, J. (2014). *Dungeons & Dragons 5th Edition Player's Handbook*; *Dungeon Master's Guide* (2014); revisión 2024.
- Bonner, L., Bulmahn, J. et al. (2019). *Pathfinder Second Edition Core Rulebook*; *Player Core* (2023). Paizo.
- Colville, M., MCDM (2023–2025). *Draw Steel* (playtests y versión publicada). MCDM Productions.
- *Nimble 5e* (2023–2025). Sistema de resolución directa por dado de daño.
- Koebel, B. et al. (2019). *Lancer*. Massif Press.
- Baker, D. V., Baker, M. (2010). *Apocalypse World*. Lumpley Games.
- Harper, J. (2017). *Blades in the Dark*. One Seven Design.
- *Sons of the Sky* (SOTS) v0.14 — documentación interna del repositorio `sots-dev` (documento de diseño y reglas).

**Metodología y matemática aplicada.**
- Lanchester, F. W. (1916). *Aircraft in Warfare: The Dawn of the Fourth Arm*. Constable.
- Sobol', I. M. (2001). Global sensitivity indices for nonlinear mathematical models and their Monte Carlo estimates. *Mathematics and Computers in Simulation*, 55(1–3), 271–280.
- Saltelli, A., Ratto, M., Andres, T., Campolongo, F., Cariboni, J., Gatelli, D., Saisana, M., Tarantola, S. (2008). *Global Sensitivity Analysis: The Primer*. Wiley.
- Brier, G. W. (1950). Verification of forecasts expressed in terms of probability. *Monthly Weather Review*, 78(1), 1–3.
- Kemeny, J. G., Snell, J. L. (1960). *Finite Markov Chains*. Van Nostrand.
- Epstein, J. M. (1985). *The Calculus of Conventional War: Dynamic Analysis without Lanchester Theory*. Brookings.
- Murphy, A. H. (1973). A new vector partition of the probability score. *Journal of Applied Meteorology*, 12(4), 595–600.
