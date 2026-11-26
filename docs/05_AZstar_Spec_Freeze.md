# 05 — Congelación de Especificaciones: $\text{AZ}^*$, BO-TPE y MAP-Elites (Freeze v1.0)

> **Estado:** CONGELADO (v1.0). Cualquier cambio requiere un ADR y un incremento de versión.
> **Alcance:** estimador $\text{AZ}^*$, espacio de búsqueda de reglas, presupuesto, rejilla MAP-Elites, métricas y semillas.
> **Base matemática:** `docs/03_Formalizacion_Matematica_SOTS.md` §5.2 (líneas 261–274), §5.3 (278–306) y §6 (310–330).
> **Kernel de referencia:** `scraper/sim_kernel.py` (NumPy puro, determinista con semilla). El simulador `simulador/motor.js` + `datos.js` es **externo** (`sots-dev`) y no se versiona aquí.
>
> **Regla de oro:** ningún valor de SOTS 0.14 se rellena de memoria. Donde la fuente no está confirmada se escribe `TODO` y se cita la línea/discrepancia que lo bloquea.

---

## 1. Definición implícita de $\text{AZ}^*$

Sea $\mathbf{x}=(\text{PS},\text{AG},\text{RS},\text{DES},\text{DAÑO},\text{AT},\text{RC})$ el vector de estadísticas del enemigo. $\text{AZ}^*(\mathbf{x})$ es el único $z^*$ continuo tal que (docs/03:273-274):

$$\mathbb{P}\big(\text{Victoria}_{\text{PJ}} \mid \mathbf{x},\, z^*\big) = p_{\text{target}}$$

con $z^* \in [1, 20]$ y $p_{\text{target}} = 0.50$ por defecto (variante documentada: $0.65$, docs/03:273).

### 1.1 Entradas del estimador

| Entrada | Definición | Fuente |
| :--- | :--- | :--- |
| $\text{EHP}_{\text{enem}}$ | $\dfrac{\text{PS}+\kappa_{\text{AG}}\text{AG}}{1-\mu_{\text{mit}}(\text{RS},\text{DES}\mid z)}$ | docs/03:265-267 |
| $\text{EDPR}_{\text{enem}}$ | $N_{\text{turnos}}\,\mathbb{E}[(D_{\text{bruto}}(M)-\text{RS}_{\text{PJ}}(z))_+]+\gamma_{\text{RC}}\text{RC}_{\text{turno}}$ | docs/03:265-266 |
| `actions` | Ataques/acciones ofensivas por turno ($N_{\text{turnos}}$) | docs/03:203-207 |
| $\mathbf{x}$ | Vector de 7 estadísticas del enemigo | docs/03:233 |
| $z$ | Nivel de Ánima del PJ de referencia | docs/03:255-256 |

Coeficientes libres: $\kappa_{\text{AG}}$ (peso de AG en EHP), $\mu_{\text{mit}}$ (mitigación), $\gamma_{\text{RC}}$ (valor de RC). **TODO:** sus valores 0.14 no están fijados en docs/03; se calibran en el Capítulo 7 y no se congelan aquí.

### 1.2 Solver (bisección, 30 iteraciones)

Se asume $g(z)=\mathbb{P}(\text{Victoria}_{\text{PJ}}\mid\mathbf{x},z)-p_{\text{target}}$ monótona creciente en $z$ (a mayor nivel del PJ, mayor probabilidad de victoria).

```
si g(1)  >= 0: z* = 1      # enemigo trivial
si g(20) <= 0: z* = 20     # enemigo fuera de escala
si no:
    a, b = 1.0, 20.0
    repetir 30 veces:
        m = (a + b) / 2
        si g(m) < 0: a = m
        si no:       b = m
    z* = (a + b) / 2
```

- Iteraciones: **30** (resolución $19/2^{30}\approx1.8\times10^{-8}$); parada anticipada si $b-a<10^{-4}$.
- Cada evaluación de $g$ usa $K=10\,000$ combates (docs/03:271) y **números aleatorios comunes** (misma semilla para todo $z$), de modo que el ruido Monte Carlo no rompa la monotonía.
- Validación: se rechaza el ajuste si la tasa de violaciones de monotonía supera el 1 %.

---

## 2. Espacio de búsqueda BO-TPE

`REGLAS_DEF` tiene **64 hiperparámetros** (docs/04, líneas 25 y 72), pero su lista de claves no se versiona en este repositorio. Se congelan **12 variables clave**; los nombres son etiquetas del TFG y el mapeo a las claves reales queda como `TODO` al importar `sots-dev`.

| # | Clave (etiqueta TFG) | Descripción | Rango / valores | Tipo | Evidencia |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `rs_per_point` | Pendiente $\alpha_R$ de RS por punto | $\{30, 40\}$ | discreta | docs/03:171 (#2) |
| 2 | `parry_drain` | $\delta_{\text{parry}}$: AG perdidos por éxito al desviar | $5$–$20$, paso $5$ | entera | docs/03:210 (#4) |
| 3 | `sprint_cost` | Coste de Sprint en AG | $\{30, 40\}$ | discreta | docs/03:206 (#3) |
| 4 | `ag_regen_frac` | $R_{\text{AG}}$ como fracción de $\text{AG}_{\max}$ | $[0.05, 0.20]$ (canon $0.10$) | continua | docs/03:205 |
| 5 | `tau_std_2` | Umbral Agravado $\tau_2$ (ataque estándar) | $\{2, 3\}$ | discreta | docs/03:102-103 |
| 6 | `tau_std_3` | Umbral Crítico $\tau_3$ (ataque estándar) | $\{3, 4, 5\}$ | discreta | docs/03:103 |
| 7 | `expuesto_recupera` | Recuperar AG al ser golpeado estando *Expuesto* | $\{\text{true}, \text{false}\}$ | booleana | docs/03:225 |
| 8 | `ag_first_share` | Fracción de tipos de daño con `agPrimero` (AG antes que PS) | $[0, 1]$ | continua | docs/03:209 |
| 9 | `relu_concentration` | Reparto del presupuesto RS: $0$ uniforme (9 tipos) $\to$ $1$ concentrado (3 físicos) | $[0, 1]$ | continua | docs/03:147-151 |
| 10 | `des_bonus_az17_20` | Bonus plano de éxitos para DES en AZ 17–20 | $\{0, 1, 2\}$ | discreta | docs/03:322 (#9) |
| 11 | `adv_semantics` | Ventaja: repetir fallos vs. dado extra | $\{\text{reroll}, \text{add\_die}\}$ | categórica | docs/03:315 (#5) |
| 12 | `boss_hp_mult` | Multiplicador corrector sobre $M_{\text{HP}}(N)=1+\lfloor N/2\rfloor$ | $[0.75, 1.50]$ | continua | docs/03:290-306 (#11) |

**Fijado (no se busca):** el escalado intercalado de jefes $M_{\text{HP}}(N)=1+\lfloor N/2\rfloor$, $T(N)=\lceil N/2\rceil$, con $\Phi_{\text{Boss}}(N)\approx\frac14(N+1)^2$ (docs/03:290-306). El descuento de AZ de jefe (`PS_AZ/16`, `AG_AZ/16`, docs/03:323, #10) se modela como cota $[0,\,1/16]$ y queda `TODO` hasta validarlo contra `BossSheet`.

---

## 3. Presupuesto y semillas

| Parámetro | Valor congelado |
| :--- | :--- |
| Optimizador | Optuna TPE (`n_startup_trials=25`, `multivariate=True`) |
| Trials por estudio | **200** |
| Semilla maestra | **42** |
| Semillas de repetibilidad del optimizador | $\{42, 43, 44\}$ |
| Semillas de evaluación final | $\{42, 43, 44, 45, 46\}$ |
| Combates por evaluación (búsqueda) | $2\,000$ |
| Combates por evaluación (validación) | $10\,000$ (docs/03:271) |
| Niveles $z$ evaluados | $\{1, 5, 10, 15, 20\}$ |
| Tamaños de grupo $N$ (jefes) | $\{1,\dots,6\}$ (docs/03:306) |

El mismo par (semilla, $z$) produce siempre el mismo resultado: el kernel `scraper/sim_kernel.py` deriva todos los flujos de `numpy.random.default_rng(seed)`.

---

## 4. MAP-Elites

| Elemento | Especificación |
| :--- | :--- |
| Dimensiones de comportamiento | $b_1=\log_2(\text{EDPR}_{\text{enem}}/\text{EDPR}_{\text{PJ}}(z))$; $b_2=\log_2(\text{EHP}_{\text{enem}}/\text{EHP}_{\text{PJ}}(z))$ |
| Rejilla | $10\times10$ (100 celdas), cotas $[-2,2]$ por dimensión, bins equiprobables |
| Elites por celda | **5** (archivo máximo $100\times5=500$) |
| Fitness | $-\mathcal{L}$, con $\mathcal{L}=\tfrac13\,\text{Brier}+\tfrac13\,\text{ECE}+\tfrac13\,\text{MAE}/19$ |
| Evaluaciones (freeze v1) | 200 (una por trial BO-TPE, reutilizando caché) |
| Evaluaciones (Capítulo 7) | 2 000 (`TODO`: ampliar solo con presupuesto aprobado) |
| Inicialización | 25 soluciones aleatorias con semilla 42 + resto TPE |

Las dimensiones de comportamiento son exactamente las dos coordenadas del GLM de docs/03:272 (letalidad y supervivencia relativas), de modo que la rejilla cubre el espacio del estimador y no solo el de las reglas.

---

## 5. Métricas y criterios de aceptación

| Métrica | Definición | Umbral provisional (freeze v1) |
| :--- | :--- | :--- |
| Brier | $\frac1n\sum(\hat p_i-y_i)^2$ sobre los pares evaluados | $\le 0.20$ |
| ECE | Error de calibración esperado, 10 bins de igual masa | $\le 0.05$ |
| MAE | $\frac1n\sum\lvert \widehat{\text{AZ}}^*_i-\text{AZ}_i\rvert$ en niveles de Ánima | $\le 1.0$ |
| Violaciones de monotonía | $g(z)$ no creciente en la rejilla de $z$ | $\le 1\%$ |
| TPK (secundaria) | Fracción de combates con todo el grupo derrotado, $N\in\{1,\dots,6\}$ | `TODO` (banda objetivo del Cap. 7) |
| TTK (secundaria) | Media y $CV$ del tiempo hasta muerte | `TODO` |

Los umbrales marcados `TODO` no se inventan aquí: se fijan con la primera campaña completa y se congelan en la v1.1.

---

## 6. Reglas de congelación

1. $\text{AZ}^*$ se define **solo** por la ecuación implícita de §1; la media de 7 niveles (docs/03:235-240) queda prohibida como estimador.
2. Semilla 42, 200 trials, 30 iteraciones de bisección y rejilla $10\times10$ con 5 elites/celda son valores congelados.
3. Ningún `TODO` se sustituye por un valor plausible: debe citar `sots-dev`, la hoja 0.14 o un experimento reproducible.
4. El kernel de referencia es `scraper/sim_kernel.py`. Cualquier divergencia con `motor.js` se resuelve con un test diferencial (`TODO`: importar `sots-dev` como submódulo).
5. Cambios de esta spec: ADR + bump de versión + re-ejecución de las semillas de §3.

---

## 7. Anclas de referencia en docs/03

| Tema | Líneas |
| :--- | :--- |
| Fórmula antigua de AZ (media de 7) | 233–240 |
| Definición implícita de $\text{AZ}^*$ y $p_{\text{target}}$ | 261–274 |
| $K=10\,000$ combates por par | 271 |
| Escalado de jefes $M_{\text{HP}}$, $T(N)$, $\frac14(N+1)^2$ | 278–306 |
| Matriz de las 15 discrepancias | 310–330 |
| Umbrales $\boldsymbol\tau$, ReLU, PS/AG, *Expuesto* | 102–106, 136–139, 169–170, 187–225 |
