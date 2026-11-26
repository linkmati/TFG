<div style="font-family:'EB Garamond',Garamond,serif; text-align:center; line-height:1.15; margin:48pt 0 36pt 0;">
  <p style="font-size:48pt; font-weight:normal; margin:0 0 18pt 0; color:#1a1a1a;">Búsqueda de tema y hoja de ruta</p>
  <p style="font-size:24pt; font-style:italic; margin:0 0 22pt 0; color:#333333;">«Del corpus a la contribución: un vacío medido, no supuesto»</p>
  <p style="font-size:18pt; letter-spacing:0.08em; text-transform:uppercase; margin:0 0 10pt 0; color:#1a1a1a;">Universidad Europea de Madrid · UEM</p>
  <p style="font-size:13pt; margin:0; color:#555555;">Autoría: TBD · Tutoría: TBD · 10 de noviembre de 2026</p>
</div>

> **Documento de traspaso.** Este texto fija el tema, la evidencia que lo sostiene y el plan de ejecución. Está pensado para pegarse en Google Docs sin retoques de estructura: portada idéntica, encabezados nativos y tablas íntegramente en EB Garamond.

## Bloqueo de estilo

| Elemento | Especificación bloqueada |
| :--- | :--- |
| Portada | Título 48 pt EB Garamond · cita 24 pt · línea institucional 18 pt en versales · idéntica en todos los entregables |
| Encabezados | H1/H2 nativos de Google Docs (no negritas manuales) · H1 20 pt · H2 16 pt |
| Cuerpo | EB Garamond 13 pt · interlineado 1,15 · alineación izquierda · sin justificación forzada |
| Tablas | Todas en EB Garamond 11 pt · encabezado en negrita · una sola familia tipográfica |
| Figuras | 1.200 px de ancho · pie en EB Garamond 10 pt · sin capturas de pantalla |
| Paleta | Tinta `#1a1a1a` · rojo tesis `#a3122b` · gris de apoyo `#666666` |

---

# 1. Búsqueda de tema

La búsqueda de tema no es una revisión narrativa: es la construcción de un corpus reproducible que permita medir dónde está el vacío y justificar la contribución. El objetivo OE1 se resuelve con un corpus de **3.000 artículos** y un mapa topológico del campo; el resultado no es «hay poco escrito», sino «este hueco tiene coordenadas, ocupantes y una métrica de cobertura».

## 1.1 Corpus y recorte de relevancia

El corpus se cosechó con arXiv, OpenAlex y Crossref, con recuperación reanudable tras los límites de cuota. La mezcla final es **2.773 registros de Crossref y 227 de OpenAlex**. Tras aplicar el filtro estricto de vocabulario TTRPG/MATH/AI/BALANCE, el **87,7 %** del corpus queda dentro del objetivo (≈ 2.631 registros).

| Métrica | Valor |
| :--- | :--- |
| Artículos del corpus | 3.000 |
| Composición por fuente | 2.773 Crossref · 227 OpenAlex |
| Filtro estricto on-target | 87,7 % (≈ 2.631) |
| Rebanada top-500 | 500 de 3.000 por relevancia |
| Relevancia en el corte | rango 6–18 · media 7,39 · mediana 6 |
| Empate en el corte | 321 artículos con relevancia 6 (desempate: año descendente, título) |
| Ventana temporal | 2015–2026 · 82,8 % publicado en 2024–2026 |
| Clústeres representados | 25 de 50 |
| Ruido HDBSCAN en el top-500 | 166 (33,2 %) frente al 28,5 % del corpus |

La lectura correcta es doble. Primero, el corte top-500 **no es una rebanada semántica**: es una selección por términos que sobrerrepresenta humanidades y cultura D&D. Segundo, el ruido del 33,2 % **no es un artefacto léxico**: la rebanada semántica por centroide SPECTER2 obtiene un 35,8 % de ruido, por encima del 33,2 % y del 28,5 % del corpus. El ruido es estructural de la densidad del UMAP, no del ranking de relevancia.

## 1.2 Cobertura de huecos (GAP-1…6)

Los recuentos que se usan en la tesis son los **estrictos**: límites de palabra y espacios equivalentes a guiones. Los recuentos legacy por subcadena inflaban la cobertura —por ejemplo, `ece` dentro de «reception» o `shap` dentro de «shape»— y no deben citarse.

| GAP | Tema | Artículos estrictos | Lectura |
| :--- | :--- | ---: | :--- |
| GAP-4 | Diseño inverso bayesiano de motores de reglas | **0** | Cobertura nula; objetivo central de la tesis |
| GAP-5 | Detección automática de meta-breakers | **1** | Un documento, **0 reales** de MAP-Elites/QD |
| GAP-3 | Atrición acoplada y transiciones de fase Markov/Lanchester | **2** | Método adyacente, sin aplicación TTRPG |
| GAP-1 | Etiquetas de diseño vs. letalidad estocástica | **4** | La auditoría de CR sigue siendo manual |
| GAP-6 | Sensibilidad a la política táctica (π-dependencia) | **8** | RL/MCTS genérico, no balance de encuentros |
| GAP-2 | Taxonomía matemática multi-sistema | **25** | 25 con «pathfinder»; **20** al retirar colisiones léxicas |

Dos matices que el documento debe conservar. **GAP-5** tiene un único impacto léxico (`pareto` en un paper genérico de ML) y otro semántico (`metagame` en un paper narrativo); la cobertura real de MAP-Elites/quality-diversity es **0**. **GAP-2** está dominado por la colisión del término `pathfinder` (5 documentos keyword frente a 27 semánticos, en su mayoría listados de producto o programas administrativos); sin ese término cae a **20 keyword / 8 semánticos**. La ausencia de GAP-4 y GAP-5, en cambio, sobrevive a ambas rebanadas.

## 1.3 Topología: cinco vacíos y el ancla Void 3

El análisis de persistencia (ripser, `maxdim = 1`) detecta **11 bucles β1** con persistencia máxima **0,884** y **cinco vacíos** topológicos. El vacío que sostiene la contribución es **Void 3**, en coordenadas UMAP **(4,511; 7,177)**, con radio de núcleo **r = 1,100**.

| Void | Centro (x, y) | Radio | Papers del corpus en el núcleo | Papers top-500 keyword | Papers top-500 semánticos |
| :--- | :--- | ---: | ---: | ---: | ---: |
| V1 | (3,93; 5,48) | 0,75 | — | 0 | — |
| V2 | (7,67; 8,36) | 1,07 | — | 11 (3 ruido) | — |
| **V3** | **(4,511; 7,177)** | **1,100** | **50** | **1** | **6** |
| V4 | (6,38; 7,07) | 1,20 | — | 5 | — |
| V5 | (8,85; 9,54) | 1,17 | — | 61 (15 ruido) | — |

Dentro del núcleo de Void 3 hay **50 papers del corpus**, pero solo **1 de la rebanada keyword** y **6 de la semántica**. Los seis semánticos son ruido HDBSCAN o del clúster 19, y todos están fuera de dominio: evacuación de incendios, enfermería, programas de subvenciones, depósitos de biblioteca. El paper keyword más cercano está a **1,083** (un modelo Markov de ajuste epidémico); el semántico más cercano, a **0,389** (simulación Pathfinder de evacuación). No hay ocupantes on-target en ninguna de las dos rebanadas.

> **Veredicto de la búsqueda de tema.** El top-500 keyword es una rebanada aplicada seleccionada por términos, no el núcleo semántico del corpus; el ruido es estructural y la cobertura de GAP es en parte léxica. Aun así, **GAP-4 = 0 y GAP-5 = 0 real** se mantienen bajo ambos criterios, y **Void 3** permanece vacío de trabajo on-target. Ese es el ancla de H4 y la justificación del diseño inverso calibrado por simulación.

![UMAP voids](papers/umap.png)

*Figura 1. Proyección UMAP del corpus (3.000 × 2, `n_neighbors = 15`) coloreada por clúster HDBSCAN (`min_cluster_size = 15`). Se marcan los cinco vacíos topológicos; Void 3 se resalta con su radio de núcleo. β1 = 11 bucles, persistencia máxima 0,884.*

![GAP bars](papers/gaps_bar.png)

*Figura 2. Cobertura estricta de los seis huecos en el top-500 keyword. Cuanto menor la barra, mayor el vacío; GAP-4 y GAP-5 son los objetivos directos de la contribución.*

---

# 2. Cómo lo vamos a hacer

El plan convierte el vacío medido en un pipeline reproducible: formalizar el combate, simularlo, auditar la calibración, reparar los arquetipos que fallan y cartografiar la diversidad de builds. La unidad de trabajo no es un sistema concreto, sino un estado universal con adaptadores.

## 2.1 Estado universal y espacio de acciones

Cada combatiente se representa como una tupla **(HP, Guard, Actions)**. `Guard` es el umbral defensivo o la mitigación del sistema; `Actions` son movimientos tipados y acotados por recursos. Los adaptadores traducen stat blocks nativos de D&D, Pathfinder, Draw Steel, Nimble y PbtA a esa tupla, de modo que el mismo simulador pueda comparar sistemas sin reescribir el motor.

Cada habilidad se etiqueta en cuatro cubos: **`[dmg, heal, control, buff]`**. Los totales y las tasas por cubo forman el vector de características que alimenta la predicción, el análisis de sensibilidad y la optimización. Esta bucketing es la interfaz entre el diseño del juego y el modelo estadístico.

La tabla **A1–A6** fija seis arquetipos de referencia que cubren el espacio de diseño. Cada fila determina la mezcla de HP, Guard y acciones; es la unidad atómica de simulación y búsqueda, y el baseline canónico para comparar sistemas (filas exactas en `docs/03_Formalizacion_Matematica_SOTS.md`).

## 2.2 Simulación y auditoría

El pipeline es secuencial y trazable:

| Fase | Entrada | Instrumento | Salida | Criterio |
| :--- | :--- | :--- | :--- | :--- |
| Codificación | Stat block nativo | Adaptador SOTS | `(HP, Guard, Actions)` + cubos | Cobertura completa del stat block |
| Simulación | Encuentro SOTS | **10.000 combates Monte Carlo** por candidato | P(victoria), atrición esperada | Intervalos al 95 % |
| Auditoría | Simulación vs. etiqueta de diseño | **Brier**, **ECE**, **MAE** + Sobol | Calibración probabilística y de dificultad | Reporte conjunto de las tres métricas |
| Reparación | Arquetipo que falla | **AZ\*** vía **BO-TPE** | Stat block corregido | Mejora de Brier/ECE/MAE |
| Diversidad | Espacio de builds | **MAP-Elites 10×10** | Archivo de élites | Hipervolumen y flags por presupuesto |
| Validación | A1–A6 × sistemas | Comparación cruzada | Tabla por sistema y pooled | Residuales por sistema |

La regla de interpretación es estricta: **Brier y ECE** juzgan las afirmaciones probabilísticas; **MAE** juzga la predicción puntual de dificultad; **Sobol** explica por qué una estadística mueve el resultado. No se declara mejora de balance sin las tres lecturas.

## 2.3 Reparación y búsqueda

**AZ\*** es el estimador de dificultad objetivo. Para un vector de estadísticas `x`, devuelve el único `z*` continuo tal que

> P(victoria del PJ | x, z\*) = p<sub>target</sub>, con p<sub>target</sub> = 0,50 por defecto y `z* ∈ [1, 20]`.

El solver usa bisección a 30 iteraciones, con saturaciones en 1 y 20. La especificación está congelada en `docs/05_AZstar_Spec_Freeze.md` (Freeze v1.0); los coeficientes libres κ<sub>AG</sub>, μ<sub>mit</sub> y γ<sub>RC</sub> se calibran en el capítulo de resultados y no se congelan aquí.

**BO-TPE** explora el espacio mixto y condicional de reglas con **200 trials y semilla 42**. TPE es adecuado porque es sample-efficient y tolera variables condicionales; cada trial se evalúa con el simulador y se puntúa con la métrica de calibración correspondiente.

**MAP-Elites** mantiene un archivo **10×10** sobre características interpretables del build. No busca un único óptimo: preserva un conjunto diverso de builds viables. La cobertura del frente —hipervolumen y flags por unidad de presupuesto— es la métrica que convierte GAP-5 en una medida, no en una impresión.

## 2.4 Comparación cruzada A1–A6

Los seis arquetipos se instancian en cada sistema mediante el adaptador. El reporte es siempre doble: **por sistema** y **pooled**. Los residuales por sistema prueban GAP-2 (taxonomía matemática multi-sistema); las repeticiones condicionadas por política prueban GAP-6 (π-dependencia); la cobertura del frente de builds prueba GAP-5. El diseño inverso calibrado —GAP-4, con 0 papers— es el producto final: dado un objetivo de dificultad, devolver el stat block que lo cumple y demostrar que lo cumple con Brier/ECE/MAE.

---

# 3. Primeros pasos

El arranque debe producir un resultado pequeño pero completo: un arquetipo, un sistema, 10.000 combates y una tabla de calibración. Después se escala a A1–A6 y a la comparación cruzada.

| # | Acción | Artefacto o criterio de cierre | Estado |
| ---: | :--- | :--- | :--- |
| 1 | Congelar el corpus y su trazabilidad | `papers/meta.json` con 3.000 registros, timestamp y hash; join 500/500 verificado | Pendiente |
| 2 | Re-ejecutar la cadena en orden | SPECTER2 → UMAP → HDBSCAN → TDA → gaps; reconciliar legacy vs. estricto en `docs/04` | Pendiente |
| 3 | Cargar stat blocks reales | open5e SRD (5e) y PF2e normalizados a `(HP, Guard, Actions)`; 2.000–4.000 encuentros etiquetados por sistema | Pendiente |
| 4 | Fijar A1–A6 y adaptadores | Tabla canónica implementada; primer par de sistemas conectado | Pendiente |
| 5 | Piloto de simulación y auditoría | 10.000 combates por candidato; primera tabla Brier/ECE/MAE con Sobol | Pendiente |
| 6 | Reparación y diversidad | BO-TPE 200 trials / semilla 42; archivo MAP-Elites 10×10; hiperparámetros persistidos | Pendiente |
| 7 | Cerrar el primer ciclo de escritura | Tabla de resultados y cita de `papers/semantic_top500.md` como robustez de OE1; Void 3 anclado en `docs/04` | Pendiente |

**Definición de hecho de esta fase:** dado un stat block, el pipeline devuelve `z*`, la probabilidad de victoria simulada, las tres métricas de calibración y una posición en el archivo de diversidad, todo reproducible con la semilla 42 y los artefactos versionados. Si falta cualquiera de esas piezas, la fase no está cerrada.

> **Nota de trazabilidad.** Las cifras de este documento provienen de `papers/tda_report.md` (2026-11-06), `papers/top500_gap.md` (2026-11-07) y `papers/semantic_top500.md` (2026-11-10). Cualquier recálculo debe regenerar la cadena completa y actualizar los timestamps; no se editan los reportes a mano.

---

# Anexo. Artefactos y comandos

## A.1 Rutas de artefactos

| Artefacto | Ruta | Contenido |
| :--- | :--- | :--- |
| Metadatos del corpus | `papers/meta.json` | 3.000 registros: id, título, resumen, año, fuente, DOI, relevancia, rutas locales |
| PDFs y texto | `papers/pdfs/`, `papers/txt/` | PDFs abiertos y texto extraído (cobertura variable) |
| Embeddings MiniLM | `papers/embeddings.npy`, `papers/chunks.jsonl`, `papers/index.json`, `papers/embedder.pkl` | Índice de recuperación por fragmentos (fallback TF-IDF si falta MiniLM) |
| Embeddings SPECTER2 | `papers/specter.npy`, `papers/paper_ids.json` | Matriz 3.000 × 768 alineada con los IDs |
| Reducción UMAP | `papers/umap.npy`, `papers/umap.csv` | Coordenadas 2-D; el CSV añade IDs para joins |
| Clústeres | `papers/clusters.jsonl` | Etiqueta HDBSCAN (`-1` = ruido), tamaño y probabilidad |
| Reporte TDA | `papers/tda_report.md` | Clústeres, ruido, β1 y cinco vacíos |
| Reporte de gaps | `papers/gaps_report.md`, `papers/top500_gap.md` | Taxonomía estricta y join con el top-500 |
| Robustez semántica | `papers/semantic_top500.md` | Rebanada por centroide SPECTER2 y comparación con la keyword |
| Auditoría QD | `papers/qd_check.md` | Verificación de cobertura MAP-Elites/QD |
| Figura UMAP | `papers/umap.png` | 1.200 × 750 px; 3.000 puntos, 50 clústeres, ruido, Void 3 y nota β1 |
| Figura GAP | `papers/gaps_bar.png` | 1.200 × 700 px; recuentos estrictos 0, 1, 2, 4, 8 y 25 |

## A.2 Comandos

```bash
# Pipeline completo solicitado (confirmar flags con --help antes de ejecutar)
python3 -m scraper.pipeline --bulk --target 3000 --use-specter

# Ejecución por etapas: es el idioma real del repo y el orden obligatorio
python3 -m scraper.bulk --target 3000
python3 -m scraper.embed --specter
python3 -m scraper.reduce
python3 -m scraper.cluster
python3 -m scraper.tda
python3 -m scraper.gaps --top 500
```

> **Nota de ejecución.** `scraper.pipeline` es la forma solicitada; si el runner no expone esas flags, ejecutar las etapas en el orden anterior. El orden es estricto: `meta` → `pdfs/txt` → `embeddings`/`specter` → `umap` → `clusters` → `tda` → `gaps`/`top500`. No mezclar vectores MiniLM o TF-IDF con SPECTER2 en una misma reducción o clúster. Tras cualquier cambio de corpus, regenerar la cadena completa y actualizar timestamps.

## A.3 Reproducibilidad de las figuras

`papers/umap.png` se genera desde `papers/umap.npy` (3.000 × 2) y `papers/clusters.jsonl`, con matplotlib y sin torch; colorea por etiqueta HDBSCAN, marca los cinco vacíos y resalta Void 3 con `r = 1,100`. `papers/gaps_bar.png` se genera desde los recuentos estrictos de `papers/top500_gap.md` (§3). Ambas se guardan a 1.200 px de ancho; los títulos usan EB Garamond si la fuente está disponible y, en su defecto, una serif del sistema.
