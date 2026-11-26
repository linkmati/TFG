# Formalización Matemática y Auditoría Cuantitativa de *Sons of the Sky* (SOTS v0.14)

> **Propósito dentro del TFG:** Este documento constituye la base analítica de los Capítulos 4, 7 y 8 de la Memoria del Trabajo de Fin de Grado (*Grado en Ingeniería Matemática en Ciencia de Datos*, Universidad Europea de Madrid). Formaliza axiomáticamente el motor probabilístico y dinámico de **Sons of the Sky (SOTS v0.14 — "The Nostalgic Patch")**, diagnostica matemáticamente las anomalías observadas en su calculadora de Amenaza (`Calculadora AZ`) y en su simulador (`simulador/motor.js`), y establece los modelos de optimización, regresión y procesos estocásticos que resolverán las 15 discrepancias abiertas del sistema.

> **Nota de alcance (kernel de referencia).** El simulador `simulador/motor.js` + `simulador/datos.js` es **externo a este repositorio** (vive en `sots-dev`) y no se versiona aquí. Para que la formalización sea reproducible, este TFG incluye un **kernel portátil de referencia** en [`scraper/sim_kernel.py`](../scraper/sim_kernel.py) (NumPy puro, determinista con semilla) que implementa el truncamiento ReLU de §2.3, la cadena acoplada $(\text{PS}_t,\text{AG}_t)$ de §4 y la transición de fase *Expuesto* de §4.3. La especificación congelada de $\text{AZ}^*$, BO-TPE y MAP-Elites está en [`docs/05_AZstar_Spec_Freeze.md`](05_AZstar_Spec_Freeze.md). Las cifras 0.14 no confirmadas se marcan con `TODO` y remiten a la matriz de §6.

---

## 1. Formalización Probabilística del Motor de Resolución (Canon 0.14)

### 1.1. Reserva de Dados Binomial ($\text{Bin}(X, p)$)

En el canon v0.14 de SOTS (a diferencia del legado v0.13 que sumaba caras de dados), toda tirada de atributo de nivel $X \in \{1, 2, \dots, 9\}$ consiste en lanzar $X$ dados de seis caras ($d6$) independientes e idénticamente distribuidos:
$$D_i \stackrel{\text{i.i.d.}}{\sim} \mathcal{U}\{1, 2, 3, 4, 5, 6\}, \quad i = 1, \dots, X$$

Cada dado se transforma en un ensayo de Bernoulli $B_i = \mathbb{I}(D_i \ge \theta)$, donde el umbral de éxito estándar es $\theta = 4$ (es decir, caras $\{4, 5, 6\}$). La probabilidad de éxito elemental por dado en condiciones estándar es:
$$p_0 = \mathbb{P}(D_i \ge 4) = \frac{6 - 4 + 1}{6} = \frac{3}{6} = \frac{1}{2}$$

El número de éxitos brutos obtenidos en la reserva, $S_0(X, p)$, sigue por tanto una **Distribución Binomial exacta**:
$$S_0(X, p) = \sum_{i=1}^{X} B_i \sim \text{Bin}(X, p)$$
cuya función de masa de probabilidad (PMF), esperanza y varianza vienen dadas por:
$$\mathbb{P}(S_0 = k) = \binom{X}{k} p^k (1 - p)^{X - k}, \quad k \in \{0, 1, \dots, X\}$$
$$\mathbb{E}[S_0] = X p, \qquad \text{Var}(S_0) = X p (1 - p)$$

Para el caso estándar ($p = p_0 = 0.5$):
$$\mathbb{E}[S_0] = 0.5 X, \qquad \text{Var}(S_0) = 0.25 X, \qquad \text{CV}(S_0) = \frac{\sqrt{0.25 X}}{0.5 X} = \frac{1}{\sqrt{X}}$$

---

### 1.2. Operadores de Modificación Probabilística: Ventaja, Desventaja, *Terror* y `STAT+`

El sistema SOTS modifica las tiradas mediante operadores que actúan bien sobre la probabilidad elemental $p$, bien sobre el desplazamiento aditivo de éxitos ($b \in \mathbb{Z}$, competencias/penalizadores).

#### A. Operador de Ventaja y Desventaja por Repetición (Canon 0.14)
En la especificación 0.14 (`SOTS_Combat_Mechanics.md`, `simulador/datos.js`), la **Ventaja** permite volver a tirar todos los dados fallidos ($D_i < \theta$) una vez, conservando el nuevo resultado. Como los dos lanzamientos de un mismo dado son independientes:
$$p_{\text{vent}} = \mathbb{P}(\text{éxito en 1.ª tirada}) + \mathbb{P}(\text{fallo en 1.ª}) \cdot \mathbb{P}(\text{éxito en 2.ª}) = p + (1 - p)p = 1 - (1 - p)^2$$
Para $p_0 = \frac{1}{2}$:
$$p_{\text{vent}} = 1 - \left(\frac{1}{2}\right)^2 = \frac{3}{4} = 0.75$$

Análogamente, la **Desventaja** obliga a repetir los dados exitosos ($D_i \ge \theta$), por lo que un dado solo resulta en éxito final si tiene éxito en ambas tiradas:
$$p_{\text{desv}} = p^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4} = 0.25$$

> **Proposición 1.1 (Resolución analítica de la Discrepancia #5: Repetición vs. Dado Extra).**  
> *El texto heredado del Corebook (l. 882) describe la ventaja como «lanzar un dado adicional y descartar el más bajo» (es decir, $\max$/estadísticos de orden sobre $X+1$ dados quedándose con $X$), mientras que la regla 0.14 repite todos los fallos.*  
> **Demostración de divergencia de escala:**
> - Bajo **Repetición de fallos (0.14)**, el incremento esperado de éxitos crece **linealmente** con el atributo $X$:
>   $$\Delta \mathbb{E}[S]_{\text{reroll}} = X(p_{\text{vent}} - p_0) = 0.25 X$$
>   Para $X = 8$, la ventaja aporta $+2.0$ éxitos esperados (equivalente a dos competencias gratuitas).
> - Bajo **Dado Extra y descartar 1 fallo**, solo se reemplaza como máximo **un** dado fallido si existe al menos un fallo en los $X$ dados iniciales. La ganancia esperada es:
>   $$\Delta \mathbb{E}[S]_{\text{extra}} = p_0 \cdot \mathbb{P}(\text{al menos un fallo en } X \text{ dados}) = \frac{1}{2}\left(1 - p_0^X\right) < 0.5$$
>   cuyo límite asintótico cuando $X \to \infty$ está acotado superiormente por $+0.5$ éxitos.  
> **Conclusión de Ingeniería:** Ambos modelos pertenecen a clases asintóticas distintas ($\mathcal{O}(X)$ vs. $\mathcal{O}(1)$). En el TFG se demostrará mediante sensibilidad de Sobol cómo la regla $\mathcal{O}(X)$ hace que la ventaja por Iniciativa domine excesivamente los duelos de alto nivel ($X \ge 7$).

#### B. Estado Alterado *Terror* y Regla Opcional `STAT+`
- **Terror:** Eleva el umbral de éxito a $\theta_{\text{terror}} = 5$ (solo $\{5, 6\}$ son éxito, salvo atributo celestial):
  $$p_{\text{terror}} = \frac{2}{6} = \frac{1}{3} \approx 0.333$$
- **Variante `STAT+`:**
  - Si el $3$ cuenta como éxito ($\theta = 3$): $p_{\text{stat+}}^{(a)} = \frac{4}{6} = \frac{2}{3}$.
  - Si el $6$ cuenta como éxito doble: cada dado toma valores en $\{0, 1, 2\}$ con probabilidades $\{3/6, 2/6, 1/6\}$, esperanza por dado $\mu = \frac{2 + 2(1)}{6} = \frac{2}{3}$ y varianza $\sigma^2 = \frac{5}{9}$.

---

### 1.3. Tirada Opuesta y Distribución de Hitos de Impacto ($M$)

En un enfrentamiento activo (ataque cuerpo a cuerpo $\text{TEC}$ vs. defensa $\text{AGI}/\text{FUE}/\text{TEC}/\text{CON}$), el atacante obtiene $S_A = S_{0,A} + b_A$ éxitos (donde $S_{0,A} \sim \text{Bin}(X_A, p_A)$ y $b_A \in \mathbb{Z}$ es la suma de competencias/penalizadores de distancia) y el defensor obtiene $S_D = S_{0,D} + b_D$ éxitos ($S_{0,D} \sim \text{Bin}(X_D, p_D)$).

Definimos el **margen neto de impacto (hitos de impacto)** como la diferencia de variables aleatorias:
$$M = S_A - S_D = (S_{0,A} - S_{0,D}) + \Delta b, \qquad \Delta b = b_A - b_D$$

La distribución exacta de $M$ es la **convolución discreta de una Binomial con una Binomial invertida** (análogo discreto finito de la distribución de Skellam):
$$\mathbb{P}(M = m) = \sum_{k = \max(0, \, m - \Delta b)}^{\min(X_A, \, X_D + m - \Delta b)} \binom{X_A}{k} p_A^k (1-p_A)^{X_A - k} \binom{X_D}{k - m + \Delta b} p_D^{k - m + \Delta b} (1-p_D)^{X_D - k + m - \Delta b}$$

Sus dos primeros momentos son exactos y cerrados:
$$\mathbb{E}[M] = X_A p_A - X_D p_D + \Delta b$$
$$\text{Var}(M) = X_A p_A (1 - p_A) + X_D p_D (1 - p_D)$$

---

### 1.4. Resolución Exacta de Empates ($M = 0$) por Conteo de Seises y *Choque*

Cuando $M = 0$ (empate en éxitos totales), el reglamento 0.14 desempata comparando el número de caras $6$ obtenidas, $C_{6,A}$ frente a $C_{6,D}$.

Dado que un dado individual que ha resultado en éxito ($\{4, 5, 6\}$) tiene probabilidad condicional $\mathbb{P}(D_i = 6 \mid D_i \ge 4) = \frac{1/6}{3/6} = \frac{1}{3}$, la distribución condicional de seises dado $S_{0} = s$ es:
$$C_6 \mid (S_0 = s) \sim \text{Bin}\left(s, \frac{1}{3}\right)$$

Por tanto, en un empate con $S_{0,A} = s_A$ y $S_{0,D} = s_D$:
- **Gana el atacante en el desempate:** $\mathbb{P}(C_{6,A} > C_{6,D} \mid s_A, s_D)$
- **Persiste el empate (se activa *Choque* en CAC):**
  $$\mathbb{P}(\text{Choque} \mid s_A, s_D) = \sum_{j=0}^{\min(s_A, s_D)} \binom{s_A}{j} \binom{s_D}{j} \left(\frac{1}{3}\right)^{2j} \left(\frac{2}{3}\right)^{s_A + s_D - 2j}$$
  En caso de *Choque*, se ejecuta una sub-cadena opuesta de $\text{FUE}_A$ vs. $\text{FUE}_D$ cuyo perdedor recibe el estado **Derribo**.

---

## 2. Modelo de Daño Escalonado Aditivo y el «Acantilado ReLU» de la Resistencia ($\text{RS}$)

### 2.1. Presupuesto de Unidades de Arma y Función Escalonada de Daño Bruto

Cada arma de peso $w \in \{1, 3, 6, 9\}$ dispone de un presupuesto cerrado de unidades $U_w \in \{6, 7, 9, 12\}$ repartido en tres escalones $\mathbf{u} = (u_1, u_2, u_3) \in \mathbb{N}_0^3$ tales que $u_1 + u_2 + u_3 = U_w$. Los pesos monetarios de daño por unidad en cada escalón son constantes del sistema:
$$\mathbf{v} = (v_1, v_2, v_3) = (10, 15, 20)$$

Definimos los componentes de daño por escalón del arma como:
$$D_1 = 10 u_1 \quad (\text{Básico}), \qquad D_2 = 15 u_2 \quad (\text{Agravado}), \qquad D_3 = 20 u_3 \quad (\text{Crítico})$$

Los tres escalones son **acumulativos y aditivos** según los umbrales de éxitos netos $\boldsymbol{\tau} = (\tau_1, \tau_2, \tau_3)$:
- **Ataque estándar:** $\boldsymbol{\tau}_{\text{std}} = (1, 2, 4)$ (nota: $M = 3$ no desbloquea un nuevo escalón, mantiene Básico + Agravado).
- **Ataque cargado** (coste $1\text{ AS}$ o $20\text{ AG}$): $\boldsymbol{\tau}_{\text{carg}} = (1, 1, 4)$ (todo impacto $M \ge 1$ suma Básico + Agravado).
- **Objetivo con *Marca*:** $\boldsymbol{\tau}_{\text{marca}} = (1, 1, 3)$.
- **Ataque por la espalda / Desprevenido / Objetivo *Expuesto* ($\text{AG}=0$):** $\boldsymbol{\tau}_{\text{exp}} = (1, 1, 1)$ (todo impacto $M \ge 1$ garantiza Básico + Agravado + Crítico).

La función de **Daño Bruto** $D_{\text{bruto}}(M)$ se escribe formalmente mediante funciones indicadoras:
$$D_{\text{bruto}}(M) = D_1 \cdot \mathbb{I}(M \ge \tau_1) + D_2 \cdot \mathbb{I}(M \ge \tau_2) + D_3 \cdot \mathbb{I}(M \ge \tau_3)$$

Tomando esperanzas sobre la distribución de $M$:
$$\mathbb{E}[D_{\text{bruto}}] = 10 u_1 \, \mathbb{P}(M \ge \tau_1) + 15 u_2 \, \mathbb{P}(M \ge \tau_2) + 20 u_3 \, \mathbb{P}(M \ge \tau_3)$$

---

### 2.2. Teorema de Dominancia entre Perfiles de Arma («Consistente» vs. «Gambler»)

Sea un presupuesto fijo $U = u_1 + u_2 + u_3$. Como el rendimiento por unidad crece con el escalón ($10 < 15 < 20$), pero la probabilidad de cola decrece ($\mathbb{P}(M \ge 1) \ge \mathbb{P}(M \ge 2) \ge \mathbb{P}(M \ge 4)$), una unidad invertida en Crítico ($u_3$) supera en valor esperado bruto a una unidad invertida en Básico ($u_1$) si y solo si:
$$20 \, \mathbb{P}(M \ge \tau_3) > 10 \, \mathbb{P}(M \ge \tau_1) \iff \mathbb{P}(M \ge \tau_3 \mid M \ge \tau_1) > \frac{1}{2}$$

- En tiradas estándar equilibradas ($X_A = X_D = 5$, $\tau_3 = 4$), $\mathbb{P}(M \ge 4 \mid M \ge 1) \approx 0.08 \ll 0.5$, por lo que el perfil **Consistente** (ej. $3/1/1 \to 30/15/20$) domina en daño esperado sin armadura.
- Sin embargo, frente a un enemigo **Expuesto** ($\tau_3 = 1 \implies \mathbb{P}(M \ge \tau_3 \mid M \ge 1) = 1$) o frente a un enemigo con alta Resistencia plana $R$ (ver §2.3), el perfil **Gambler** (ej. $1/1/3 \to 10/15/60$) pasa a ser estrictamente dominante.

---

### 2.3. El Presupuesto Vectorial de Resistencia ($\mathbf{r} \in \mathbb{R}_{\ge 0}^9$) y el Operador ReLU por Tipo de Daño

En SOTS, la Resistencia total de un personaje o criatura ($\text{RS} = 30 \cdot \text{RS-pt}$ más el blindaje de armadura) **no** es un escalar que se reste por igual a todos los ataques, sino un **presupuesto que se reparte entre los 9 tipos de daño** del sistema:
- **3 tipos Físicos ($\mathcal{F}$):** Cortante, Perforante, Contundente (coste $1:1$).
- **6 tipos No Físicos ($\mathcal{E}$, Elementales y Especiales):** Fuego, Hielo, Eléctrico, Químico, Arcano, Psíquico (los puntos invertidos en armadura/resistencia no física rinden el doble, coste $1:2$).

Por tanto, el perfil defensivo de un combatiente queda definido por un vector de resistencias en el octante no negativo $\mathbf{r} = (r_1, \dots, r_9) \in \mathbb{R}_{\ge 0}^9$ sujeto a la restricción presupuestaria ponderada:
$$\sum_{k \in \mathcal{F}} r_k + \frac{1}{2} \sum_{j \in \mathcal{E}} r_j = \text{RS}_{\text{total}}$$

Cuando un ataque del tipo $k \in \{1,\dots,9\}$ impacta con margen $M$, el daño neto que atraviesa la defensa viene dado por el operador rectificador lineal (**ReLU**) evaluado sobre la coordenada $r_k$:
$$D_{\text{neto}}(M, r_k) = \max\big(0, \; D_{\text{bruto}}(M) - r_k\big) = \big(D_{\text{bruto}}(M) - r_k\big)_+$$

Aplicando la descomposición en los tres regímenes posibles de impacto ($M \in \{1\}, M \in \{2,3\}, M \ge 4$ para tirada estándar):
$$\mathbb{E}[D_{\text{neto}}(M, r_k)] = (D_1 - r_k)_+ \, \mathbb{P}(M = 1) + (D_1 + D_2 - r_k)_+ \, \mathbb{P}(M \in \{2,3\}) + (D_1 + D_2 + D_3 - r_k)_+ \, \mathbb{P}(M \ge 4)$$

> **Teorema 2.1 (Truncamiento ReLU por Coordenada, Desigualdad de Jensen y Juego Matricial de Tipos).**  
> 1. *Por ser $f(x) = \max(0, x - r_k)$ una función convexa no lineal, la aproximación de hoja de cálculo $\widehat{D}_{\text{neto}} = \max(0, \mathbb{E}[D_{\text{bruto}}] - r_k)$ es sistemáticamente sesgada por la Desigualdad de Jensen: $\mathbb{E}[(D - r_k)_+] \ge (\mathbb{E}[D] - r_k)_+$.*
> 2. *Para cada tipo de daño $k$, existen **tres umbrales críticos de anulación (puntos de no diferenciabilidad)**:*
>    - *Si $r_k \ge D_1$, todos los impactos Básicos ($M=1$) de tipo $k$ producen **daño cero**.*
>    - *Si $r_k \ge D_1 + D_2$, todos los impactos Básicos y Agravados ($1 \le M \le 3$) de tipo $k$ producen **daño cero**; el atacante solo daña en la cola de Crítico $\mathbb{P}(M \ge 4)$.*
>    - *Si $r_k \ge D_1 + D_2 + D_3$, el defensor es **inmune** al arma de tipo $k$ salvo estados alterados (*Fractura* $\implies \mathbf{r} = \mathbf{0}$, o *Herida* $\implies +20$ daño).*
> 3. *Como $\text{RS}_{\text{total}}$ debe repartirse entre 9 coordenadas, ningún defensor puede superar el umbral crítico $D_1 + D_2$ en los 9 tipos simultáneamente a niveles bajos/medios: si concentra su presupuesto en $\mathcal{F}$ (ej. $r_{\text{cort}} = r_{\text{perf}} = r_{\text{cont}} = \text{RS}/3$), abre vulnerabilidades ($r_j = 0$) en tipos elementales/especiales, induciendo un **juego suma cero de asignación en el simplex defensivo**.*

#### Explicación Matemática de la «Rodilla de AZ 1–2» en el Simulador
En `simulador/datos.js`, una *Espada Corta* tiene unidades $[3, 2, 1] \implies D_1 = 30, D_2 = 30, D_3 = 20$ (daño máximo en Crítico $= 80$). Si un enemigo en AZ 1–3 concentra su $\text{RS}$ ($160\text{–}180$) en los 3 tipos físicos ($r_{\text{cort}} \approx 53\text{–}60$), entonces frente a un atacante puramente físico se cumple $r_{\text{cort}} \ge D_1$ (e incluso $r_{\text{cort}} \approx D_1 + D_2 = 60$), anulando los golpes Básicos y casi todos los Agravados, mientras que si el enemigo reparte su $\text{RS}$ uniformemente entre los 9 tipos ($r_k \approx 20\text{–}30$), la curva de daño neto se suaviza. Formalizar en el TFG la diferencia entre **reparto concentrado vs. reparto uniforme del vector $\mathbf{r}$** explica exactamente cuándo aparece y cuándo desaparece el acantilado ReLU.

---

## 3. El Simplex de Clases de 12 Puntos y la Asimetría del Escalado por Ánima ($n$)

### 3.1. El Simplex Discreto $\Delta_{12}^{(4)}$

Las 22 clases de SOTS se parametrizan mediante una cuádrupla entera $\mathbf{c} = (p, r, a, c)$ perteneciente al simplex discreto acotado:
$$\Delta_{12}^{(4)} = \left\{ (p, r, a, c) \in \{1, 2, 3, 4, 5, 6\}^4 \;\middle|\; p + r + a + c = 12 \right\}$$
donde:
- $p = \text{PS-pt}$ (puntos de Salud),
- $r = \text{RS-pt}$ (puntos de Resistencia),
- $a = \text{AG-pt}$ (puntos de Aguante),
- $c = \text{RC-pt}$ (puntos de Resonancia Celestial).

### 3.2. Ecuaciones de Estado en Función del Ánima $n \in \{0, 1, \dots, 20\}$

De acuerdo con la hoja maestra `Amenaza 0.14` y `Puntos de Clase (0.14)`:
$$\text{PS}(p, n) = \underbrace{50 + 50p}_{\text{PS}_{\text{base}}} + (2p + 2)n = (p + 1)(50 + 2n)$$
$$\text{AG}(a, n) = \underbrace{90 + 10a}_{\text{AG}_{\text{base}}} + (a + 2)n$$
$$\text{RS}(r, n) = \alpha_R \cdot r, \qquad \text{donde } \alpha_R = \begin{cases} 30 & \text{(Hoja 0.14 — canon vigente)} \\ 40 & \text{(Corebook 0.14 — discrepancia \#2)} \end{cases}$$

### 3.3. Teorema de Invarianza Relativa de Salud vs. Depreciación Hiperbólica de Resistencia

> **Proposición 3.1 (Invarianza de Razón en PS y Depreciación de RS).**
> 1. *Para cualesquiera dos clases $A$ y $B$ con puntos $p_A, p_B$, el cociente de Puntos de Salud es **estrictamente independiente del nivel de Ánima $n$**:*
>    $$\frac{\text{PS}(p_A, n)}{\text{PS}(p_B, n)} = \frac{(p_A + 1)(50 + 2n)}{(p_B + 1)(50 + 2n)} = \frac{p_A + 1}{p_B + 1} = \text{cte.}$$
>    *Todas las clases incrementan sus PS exactamente un $+80\%$ entre $n = 0$ ($50 + 2(0) = 50$) y $n = 20$ ($50 + 2(20) = 90$).*
> 2. *En cambio, dado que $\text{RS}(r, n) = 30r$ es constante respecto a $n$ mientras que el daño de referencia enemigo en `Amenaza 0.14` escala linealmente como $\text{DAÑO}(n) = 80 + 20n$ (de $100$ en AZ 1 a $480$ en AZ 20), la fracción de daño mitigada por cada punto de $\text{RS-pt}$ decae hiperbólicamente:*
>    $$\eta_{\text{mit}}(r, n) = \frac{\text{RS}(r)}{\text{DAÑO}(n)} = \frac{30r}{80 + 20n} \underset{n \to 20}{\longrightarrow} \frac{30r}{480} = 0.0625 r$$
>    *Un punto de $\text{RS-pt}$ mitiga el $30\%$ del daño base de un enemigo de AZ 1 ($30/100$), pero solo el $6.25\%$ del daño de un enemigo de AZ 20 ($30/480$).*

**Implicación para el diseño de SOTS:** En niveles bajos ($n \le 3$), $\text{RS-pt}$ es el atributo más poderoso del simplex $\Delta_{12}^{(4)}$ debido al acantilado ReLU (§2.3); en niveles altos ($n \ge 12$), $\text{RS-pt}$ se vuelve marginal frente a $\text{PS-pt}$ a menos que se vincule al equipamiento escalado o se introduzca un factor de crecimiento con $n$.

---

## 4. Cadena de Markov Acoplada $(\text{PS}_t, \text{AG}_t, \text{RC}_t)$ y la Transición de Fase *Expuesto*

### 4.1. Espacio de Estados del Combate

El estado de cada combatiente $i \in \{A, B\}$ al inicio del paso discreto $t \in \mathbb{N}_0$ se representa mediante el vector finito:
$$\mathbf{Z}_{i,t} = \big(\text{PS}_{i,t}, \; \text{AG}_{i,t}, \; \text{RC}_{i,t}, \; \mathbf{q}_{i,t}, \; \text{Exp}_{i,t}\big)$$
donde:
- $\text{PS}_{i,t} \in [-\text{UmbralVida}_i, \, \text{PS}_{\max, i}] \cap \mathbb{Z}$ es la salud vital (absorción por derrota cuando $\text{PS}_{i,t} \le 0$ o $-\text{UmbralVida}_i$).
- $\text{AG}_{i,t} \in \{0, 1, \dots, \text{AG}_{\max, i}\}$ es el Aguante disponible.
- $\text{RC}_{i,t} \in \{0, 1, \dots, \text{RC}_{\max, i}\}$ es la Resonancia Celestial.
- $\mathbf{q}_{i,t} \in \{0, 1, \dots, Q_{\text{umbral}}\}^9$ es el vector de cargas de los 9 Efectos de Estado ($Q_{\text{umbral}} = 6$ en canon 0.14; $9$ en el simulador heredado).
- $\text{Exp}_{i,t} = \mathbb{I}(\text{AG}_{i,t} = 0) \in \{0, 1\}$ es el indicador de estado **Expuesto**.

### 4.2. Dinámica de Flujo del Aguante ($\text{AG}_t$) y Acoplamiento Ofensivo-Defensivo

A diferencia de sistemas con barras de salud unidimensionales (D&D 5e, PF2e), en SOTS el Aguante ($\text{AG}$) acopla tres subsistemas en una única ecuación de balance por ciclo:
$$\text{AG}_{t+1} = \text{clip}\Big(\text{AG}_t + R_{\text{AG}, t} - C_{\text{of}, t} - C_{\text{def}, t} - D_{\text{AG}, t}, \; 0, \; \text{AG}_{\max}\Big)$$
donde:
1. **Recuperación por turno ($R_{\text{AG}, t}$):** $\lfloor 0.10 \cdot \text{AG}_{\max} \rfloor$ (anulada si el estado *Cansancio* está activo).
2. **Gasto ofensivo voluntario ($C_{\text{of}, t}$):** Ataque cargado ($20\text{ AG}$), Acción Secundaria extra ($20\text{ AG}$), Sprint ($40\text{ AG}$ vs. $30\text{ AG}$ en referencia rápida — Discrepancia #3), Acción Principal extra ($60\text{ AG}$).
3. **Gasto defensivo por reacción ($C_{\text{def}, t}$):** Cada defensa activa (Esquivar, Bloquear, Desviar, Resistir) cuesta $20\text{ AG}$; un Contraataque cuesta $40\text{ AG}$.
4. **Drenaje directo por daño o desvío enemigo ($D_{\text{AG}, t}$):**
   - Si el ataque recibido es de tipo **Contundente, Eléctrico o Psíquico** (`agPrimero: true`), el daño neto se descuenta primero de $\text{AG}_t$ y solo el excedente pasa a $\text{PS}_t$.
   - Si el rival ejecuta un **Desviar (Parry)** exitoso con margen $M_{\text{def}} > 0$, el atacante pierde $\delta_{\text{parry}} \cdot M_{\text{def}}$ puntos de $\text{AG}$ ($\delta_{\text{parry}} = 20$ en `SOTS_System_Memory.md` y simulador vs. $\delta_{\text{parry}} = 5$ en `SOTS_Combat_Mechanics.md` — Discrepancia #4).

### 4.3. La Transición de Fase en $\text{AG}_t = 0$ (*Expuesto*)

Definimos el **Tiempo de Primer Paso (First Passage Time)** al estado *Expuesto* como la variable aleatoria de parada:
$$\tau_{\text{Exp}} = \inf \{ t \ge 0 : \text{AG}_t = 0 \}$$

- **Régimen Normal ($\text{AG}_t \ge 20$):** El defensor puede pagar $20\text{ AG}$ para oponer $S_D \sim \text{Bin}(X_D, p_D)$ y los umbrales de impacto del atacante son $\boldsymbol{\tau} = (1, 2, 4)$.
- **Régimen *Expuesto* ($\text{AG}_t = 0$):**
  1. El defensor no puede declarar reacciones defensivas ($S_D \equiv 0 \implies M = S_A$).
  2. Todo impacto ($M \ge 1$) recibe **Crítico automático** ($\boldsymbol{\tau}_{\text{exp}} = (1, 1, 1)$), por lo que el daño bruto salta de inmediato al máximo del arma ($D_1 + D_2 + D_3$).

Por consiguiente, la deriva esperada de pérdida de salud ($\text{drift}$ en $\text{PS}$) sufre una **discontinuidad de salto** en la frontera $\text{AG}_t = 0$:
$$\frac{\mathbb{E}[\Delta \text{PS}_t \mid \text{AG}_t = 0]}{\mathbb{E}[\Delta \text{PS}_t \mid \text{AG}_t \ge 20]} = \frac{\big(D_1 + D_2 + D_3 - R\big)_+ \, \mathbb{P}(S_A \ge 1)}{\mathbb{E}_{M = S_A - S_D}\big[(D_{\text{bruto}}(M) - R)_+\big]} \in [2.5, \, 6.0]$$

Esta bifurcación explica por qué la regla 0.14 de **recuperación al ser golpeado estando Expuesto** (`expuestoRecuperaAlGolpear: true`) es matemáticamente indispensable para evitar que $\tau_{\text{Exp}}$ sea un estado absorbente de muerte instantánea.

---

## 5. Auditoría Matemática de la `Calculadora AZ` y del Escalado de Jefes

### 5.1. Crítica Formal de la Fórmula Actual de `Calculadora AZ`

Sea $\mathbf{x} = (x_1, \dots, x_7) = (\text{PS}, \text{AG}, \text{RS}, \text{DES}, \text{DAÑO}, \text{AT}, \text{RC})$ el vector de estadísticas de una criatura y sea $\mathbf{T} \in \mathbb{R}^{20 \times 7}$ la matriz de la tabla maestra `Amenaza 0.14`.

Actualmente, la hoja `Calculadora AZ` proyecta cada estadística $k$ sobre su fila más cercana en norma $L_1$:
$$z_k(x_k) = \arg\min_{z \in \{1,\dots,20\}} \big| x_k - T_{z, k} \big|$$
y calcula la Amenaza estimada como:
$$\widehat{\text{AZ}}_{\text{hoja}}(\mathbf{x}) = \frac{1}{7} \sum_{k=1}^{6} z_k(x_k) \qquad (\text{Discrepancia \#13: suma } 6 \text{ columnas y divide por } 7)$$
o, corregido el rango a las 7 columnas:
$$\widehat{\text{AZ}}_{\text{media}}(\mathbf{x}) = \frac{1}{7} \sum_{k=1}^{7} z_k(x_k)$$

#### Tres Teoremas de Inconsistencia de $\widehat{\text{AZ}}_{\text{media}}$

1. **Violación de la Multiplicatividad de Lanchester (Sesgo AM–GM):**  
   En cualquier proceso de atrición entre dos agentes, la condición de paridad ($\mathbb{P}(\text{Victoria}_A) \approx 0.5$) exige igualdad en el **Poder de Combate de Lanchester**:
   $$\Phi_i = \text{EHP}_i \times \text{EDPR}_i \propto \text{Supervivencia} \times \text{Letalidad por ronda}$$
   Al promediar aritméticamente los niveles de salud ($z_{\text{PS}}$) y daño ($z_{\text{DAÑO}}$), la calculadora asume curvas de indiferencia lineales ($z_{\text{PS}} + z_{\text{DAÑO}} = 2z$) en lugar de hiperbólicas ($z_{\text{PS}} \cdot z_{\text{DAÑO}} \approx z^2$). Por la desigualdad entre las medias aritmética y geométrica ($\sqrt{a b} \le \frac{a+b}{2}$), un enemigo desbalanceado (ej. $z_{\text{PS}} = 18, z_{\text{DAÑO}} = 2 \implies \text{media } 10$) tiene un poder de combate real mucho menor que un enemigo equilibrado ($z_{\text{PS}} = 10, z_{\text{DAÑO}} = 10$).

2. **Incompatibilidad de Sensibilidades (Pesos Uniformes $w_k = 1/7$):**  
   La fórmula asigna el mismo peso ($1/7 \approx 14.3\%$) a $\text{AT}$ (media de atributos generales, muchos no combativos), a $\text{RC}$ y a $\text{DES}$ (dados de $\text{TEC}$). Sin embargo, $\text{DES}$ interviene simultáneamente en la probabilidad de impactar, en la probabilidad de alcanzar escalones Agravado/Crítico y en la defensa de desvío, presentando un índice de sensibilidad total de Sobol $S_{T,\text{DES}} \gg S_{T,\text{AT}}$.

3. **Desacople Estructural Jugador–Enemigo en la Tabla 0.14:**  
   En la tabla `Amenaza 0.14`:
   $$T_{z, \text{PS}} = 180 + 20z, \qquad T_{z, \text{AG}} = 117 + 8z, \qquad T_{z, \text{RS}} = 150 + 10z, \qquad T_{z, \text{DAÑO}} = 80 + 20z$$
   Comparando contra las fórmulas de un PJ de nivel de Ánima $n = z$ (por ejemplo, clase equilibrada con $p=3, a=3, r=3$):
   $$\text{PS}_{\text{PJ}}(z) = 4(50 + 2z) = 200 + 8z \quad \text{vs.} \quad T_{z, \text{PS}} = 180 + 20z$$
   ¡La pendiente de crecimiento de salud del enemigo ($+20/\text{nivel}$) es **$2.5$ veces mayor** que la pendiente de crecimiento de salud de un jugador con $p=3$ ($+8/\text{nivel}$), y la resistencia enemiga crece $+10/\text{nivel}$ mientras la del jugador permanece fija en $30r$!

---

### 5.2. Formulación del Nuevo Estimador Calibrado $\text{AZ}^*$ para el TFG

En el Capítulo 7 del TFG sustituiremos la media no ponderada por un **Modelo Estructural de Iso-Letalidad ($\text{AZ}^*$)** en dos etapas:

1. **Cálculo analítico de Supervivencia Efectiva ($\text{EHP}$) y Daño Efectivo por Ronda ($\text{EDPR}$):**  
   Frente a un jugador arquetípico de referencia de nivel $z$, definimos:
   $$\text{EDPR}_{\text{enem}}(\mathbf{x} \mid z) = N_{\text{turnos}} \cdot \mathbb{E}\Big[\big(D_{\text{bruto, enem}}(M_{\text{enem}\to\text{PJ}}) - \text{RS}_{\text{PJ}}(z)\big)_+\Big] + \gamma_{\text{RC}} \cdot \text{RC}_{\text{turno}}$$
   $$\text{EHP}_{\text{enem}}(\mathbf{x} \mid z) = \frac{\text{PS}_{\text{enem}} + \kappa_{\text{AG}} \text{AG}_{\text{enem}}}{1 - \mu_{\text{mit}}(\text{RS}_{\text{enem}}, \text{DES}_{\text{enem}} \mid z)}$$

2. **Calibración Estadística por Regresión Logística / GLM sobre Monte Carlo:**  
   Simulando $K = 10\,000$ combates por par $(\text{PJ}_z, \mathbf{x})$, ajustamos la probabilidad de victoria del jugador:
   $$\text{logit}\,\mathbb{P}(\text{Victoria}_{\text{PJ}} \mid \mathbf{x}, z) = \beta_0 + \beta_1 \ln\left(\frac{\text{EHP}_{\text{enem}}}{\text{EHP}_{\text{PJ}}(z)}\right) + \beta_2 \ln\left(\frac{\text{EDPR}_{\text{enem}}}{\text{EDPR}_{\text{PJ}}(z)}\right) + \beta_3 (\text{DES}_{\text{enem}} - \text{TEC}_{\text{PJ}}(z))$$
   El nivel de Amenaza real $\text{AZ}^*(\mathbf{x})$ se define implícitamente como el único valor continuo $z^* \in [1, 20]$ para el cual la probabilidad de victoria del PJ de nivel $z^*$ iguala el listón de calibración objetivo $p_{\text{target}}$ (ej. $p_{\text{target}} = 0.50$ o $0.65$):
   $$\mathbb{P}(\text{Victoria}_{\text{PJ}} \mid \mathbf{x}, z^*) = p_{\text{target}}$$

---

### 5.3. Análisis de Lanchester del Escalado Intercalado de Jefes ($N$ Jugadores)

El canon elegido por el autor para escalar un jefe (calibrado en $1\text{ vs }1$ con estadísticas base $\text{PS}_1, \text{AG}_1, T_1 = 1$) frente a un grupo de $N$ jugadores consiste en **intercalar aumentos de $+100\%$ en Salud/Aguante (en jugadores pares) con $+1$ Turno extra (en jugadores impares)**, lo cual coincide exactamente con la implementación de la hoja `BossSheet` del Excel (`C1/C4` y `AH3`):

$$\boxed{M_{\text{HP}}(N) = 1 + \left\lfloor \frac{N}{2} \right\rfloor, \qquad T(N) = \left\lceil \frac{N}{2} \right\rceil}$$

| Jugadores ($N$) | Multiplicador $\text{PS}/\text{AG}$: $M_{\text{HP}}(N) = 1 + \lfloor N/2 \rfloor$ | Turnos del Jefe: $T(N) = \lceil N/2 \rceil$ | Suma de Escalones $M_{\text{HP}}(N) + T(N)$ | Producto de Lanchester del Jefe $\Phi_{\text{Boss}}(N) = M_{\text{HP}}(N)\cdot T(N)$ |
| :---: | :---: | :---: | :---: | :---: |
| **1** | $1\times$ ($100\%$) | $1$ | $2$ | $1 \times 1 = \mathbf{1}$ |
| **2** | $2\times$ ($200\%$) | $1$ | $3$ | $2 \times 1 = \mathbf{2}$ |
| **3** | $2\times$ ($200\%$) | $2$ | $4$ | $2 \times 2 = \mathbf{4}$ |
| **4** | $3\times$ ($300\%$) | $2$ | $5$ | $3 \times 2 = \mathbf{6}$ |
| **5** | $3\times$ ($300\%$) | $3$ | $6$ | $3 \times 3 = \mathbf{9}$ |
| **6** | $4\times$ ($400\%$) | $3$ | $7$ | $4 \times 3 = \mathbf{12}$ |

#### Tres Propiedades Matemáticas Notables del Escalado Intercalado

1. **Identidad de Presupuesto Lineal Exacto ($M_{\text{HP}}(N) + T(N) = N + 1$):**  
   Dado que para todo entero $N \ge 1$ se verifica la identidad fundamental de parte entera $\lfloor N/2 \rfloor + \lceil N/2 \rceil = N$, la suma de los dos multiplicadores del jefe cumple exactamente:
   $$M_{\text{HP}}(N) + T(N) = \left(1 + \left\lfloor \frac{N}{2} \right\rfloor\right) + \left\lceil \frac{N}{2} \right\rceil = N + 1$$
   Es decir, cada jugador adicional añade **exactamente $+1$ unidad de presupuesto entero** al jefe, alternando entre el eje de supervivencia ($M_{\text{HP}}$) y el eje de economía de acciones ($T$).

2. **Optimalidad Discreta AM–GM (Caminata Diagonal deBresenham en $\mathbb{Z}_+^2$):**  
   Entre todas las particiones enteras $(A, B) \in \mathbb{Z}_+^2$ con presupuesto fijo $A + B = N + 1$, el par $A = 1 + \lfloor N/2 \rfloor, \, B = \lceil N/2 \rceil$ es el **único que minimiza la asimetría $|A - B| \in \{0, 1\}$ y maximiza el Producto de Lanchester $\Phi_{\text{Boss}} = A \cdot B$** sin recurrir a turnos fraccionarios:
   $$\Phi_{\text{Boss}}(N) = \left(1 + \left\lfloor \frac{N}{2} \right\rfloor\right)\left\lceil \frac{N}{2} \right\rceil = \begin{cases} \frac{N(N+2)}{4}, & \text{si } N \text{ es par} \\[4pt] \left(\frac{N+1}{2}\right)^2, & \text{si } N \text{ es impar} \end{cases}$$

3. **Comparación con el Poder de Combate del Grupo de $N$ Jugadores (Ley de Lanchester):**  
   - Si el jefe utilizara ataques puramente de un solo objetivo con el mismo daño base que un jugador, el grupo de $N$ jugadores tendría un poder agregado de Lanchester $\Phi_{\text{Party}}(N) = N_{\text{HP}} \times N_{\text{Turnos}} = N^2$ ($1, 4, 9, 16, 25, 36$).
   - Sin embargo, como un jefe tiene estadísticas base superiores (columna de salud a mitad de coste en AZ y ataques de área/barrido que golpean a $k_{\text{targets}} \approx 1.5\text{–}2$ jugadores o mayor daño base por turno), escalar como $N^2$ provocaría un TPK seguro. El escalado intercalado $\Phi_{\text{Boss}}(N) \approx \frac{1}{4}(N+1)^2$ mantiene una **ley cuadrática amortiguada por un factor $1/4$**, evitando la explosión cuadrática bruta y ofreciendo una curva suave que el TFG validará mediante simulación de Monte Carlo para $N \in \{1,\dots,6\}$.

---

## 6. Matriz de Resolución de las 15 Discrepancias Abiertas en `sots-dev`

El TFG utilizará el marco matemático y el simulador de Monte Carlo para cerrar formalmente las 15 discrepancias documentadas actualmente en el repositorio de diseño:

| # | Discrepancia en `sots-dev` | Fuentes en conflicto | Método de Resolución en el TFG |
| :-: | :--- | :--- | :--- |
| **1** | **Número de atributos (8 vs. 9)** | `SOTS_System_Memory` (8: CON, FUE, TEC, AGI, VOL, MEN, CAR, POD) vs. `SOTS_Combat_Mechanics` (9: añade Percepción/Presencia) | Fijar el modelo axiomático en **8 atributos** (espacio $\mathbb{R}^8$ con presupuesto de 27 puntos) y verificar cobertura de tiradas defensivas. |
| **2** | **Fórmula de Resistencia ($\text{RS} = 30r$ vs. $40r$)** | Hoja `Puntos de Clase (0.14)` ($30r$) vs. Corebook / pestaña RC ($40r$) | Análisis de sensibilidad ReLU (§2.3): comparar las curvas de anulación de daño para $30r$ vs. $40r$ frente a las 12 armas del juego. |
| **3** | **Coste de Sprint ($40\text{ AG}$ vs. $30\text{ AG}$)** | Corebook l. 672 ($40\text{ AG}$) vs. Referencia rápida l. 909 ($30\text{ AG}$) | Evaluar el coste de oportunidad en la cadena de Markov de $\text{AG}$ frente a 2 Acciones Secundarias ($2 \times 20\text{ AG} = 40\text{ AG}$). |
| **4** | **Drenaje de $\text{AG}$ al Desviar ($20$ vs. $5\text{ AG}$/éxito)** | `SOTS_System_Memory` y simulador ($20\text{ AG}$) vs. `SOTS_Combat_Mechanics §3.2` ($5\text{ AG}$) | Calcular la distribución de $\tau_{\text{Exp}}$ (tiempo hasta *Expuesto*): demostrar si $20\text{ AG/éxito}$ provoca *Expuesto* en 1–2 desvíos y hallar el punto óptimo $\delta_{\text{parry}}^* \in [5, 20]$. |
| **5** | **Semántica de Ventaja (Repetir fallos vs. Dado extra)** | Intención 0.14 (`ventajaRerolls: 1`) vs. Corebook l. 882 (añadir 1d6 y descartar) | Demostración analítica (Proposición 1.1: $\Delta\mathbb{E}[S] = 0.25X$ vs. $<0.5$) y simulación del impacto de la ventaja por Iniciativa. |
| **6** | **Umbrales de dificultad fuera de combate** | Corebook l. 1023 ($1/2/3/4/6/8$ éxitos) vs. `System_Memory §18` ($3/6/12/18/24/30$ suma 0.13) | Calcular las probabilidades exactas $\mathbb{P}(\text{Bin}(X, 0.5) \ge k)$ para $X \in \{3..9\}$ y demostrar que $k=8$ es imposible para $X < 8$ sin ventaja/competencia. |
| **7** | **Curva de coste de EXP por nivel** | Corebook l. 2856 ($50\text{ EXP} + 25\%/\text{nivel}$, exponencial) vs. Tabla y Hoja ($100 \times \text{AZ}$, lineal) | Comparar el número de encuentros por nivel bajo ambas curvas sabiendo que las recompensas escalan linealmente ($10\%/25\%/50\%$ del nivel). |
| **8** | **Tabla de Amenaza 0.13 vs. 0.14 en el simulador** | `simulador/datos.js` usa valores 0.13 ($\text{PS } 223 \to 830$) vs. `Amenaza 0.14` ($\text{PS } 200 \to 580$) | Actualizar `datos.js` a la tabla 0.14 y ejecutar estudio comparativo de tasas de victoria antes/después. |
| **9** | **Hueco de $\text{DES}$ en AZ 17–20 (`E78:E81`)** | Celdas vacías tras $\text{DES}=9$ en AZ 16 | Modelar el impacto de fijar el techo binomial en $X=9$ vs. introducir bonificadores planos $+1/+2$ éxitos en AZ 17–20. |
| **10** | **Descuento de salud en cálculo de AZ de Jefes** | Corebook l. 2482 (solo columna $\text{PS}$ a la mitad) vs. `Calculadora AZ!J45` (resta $\text{PS}_{\text{AZ}}/16$ y $\text{AG}_{\text{AZ}}/16$) | Derivar el peso exacto de $\text{PS}$ y $\text{AG}$ en el estimador $\text{AZ}^*$ (§5.2) según el flujo de daño $\text{AG} \to \text{PS}$. |
| **11** | **Escalado de Jefes por tamaño de grupo $N$** | 4 fórmulas en conflicto (Autor $\times N$, Corebook $+25\%$, Patch $+50\%$, `BossSheet`) | Teorema de Lanchester (§5.3) + simulación Monte Carlo para $N \in \{1..6\}$ midiendo $\mathbb{E}[\text{TTK}]$ y tasa de TPK. |
| **12** | **Fórmula de Umbral de Vida ($\text{CON}\times 30$ vs. $\times 20$)** | `SOTS_System_Memory` ($\text{CON}\times 30 + \text{POD}\times 10$) vs. `simulador/datos.js` ($\text{CON}\times 20$) | Analizar la probabilidad de muerte instantánea por *overkill* frente a golpes Críticos en AZ 1–20. |
| **13** | **Bug del divisor en `Calculadora AZ!I45`** | Suma 6 columnas (`B45:G45`, excluyendo $\text{RC}$) pero divide entre $7$ | Corregir la expresión base y reemplazarla por la combinación convexa ponderada por sensibilidad de Sobol / GLM. |
| **14** | **Modelo de crecimiento por $\text{ECs}$ vs. Ánima directa $n$** | `System_Memory §6` ($\text{ECs} = 0,1,3,5,8\dots$) vs. Hoja 0.14 (lineal en $n$) | Demostrar que el modelo cuadrático por $\text{ECs}$ corrige el desacople de pendiente frente a `Amenaza 0.14` (§5.1.3) mejor que el lineal. |
| **15** | **Techo de estadísticas de jugador en AZ 13 vs. 20 niveles** | Nota `Amenaza 0.14!J74` ("MAX jugador en AZ 13") vs. progresión de 20 niveles de Ánima | Formalizar si los niveles 14–20 escalan horizontalmente (multiclase/poderes de Ascensión) o verticalmente en estadísticas base. |
