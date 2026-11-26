# Sistema de Puntos Canónico (0.14)

**Fuente:** cuarteto de puntos de clase (`PS-pt`, `RS-pt`, `AG-pt`, `RC-pt`) usado en el diseño 0.14.
**Alcance:** fórmulas canónicas de PS, RS, AG, RC-Máx, RC-Ánima10, RC-Pasivo y extras por nivel.
**Regla de precedencia:** el sistema canónico es el valor por defecto de toda clase. Un stat block explícito que lo contradiga solo prevalece si está marcado como `OVERRIDE_BALANCE`.
**Implementación de referencia:** `statsFromPts(psPt, rsPt, agPt, rcPt)` en `simulador/motor.js`.

---

## 0. Convenciones

| Símbolo | Significado | Rango observado |
|---|---|---:|
| `PS-pt` | Puntos de clase asignados a Salud | 1–6 |
| `RS-pt` | Puntos de clase asignados a Resistencias | 1–6 |
| `AG-pt` | Puntos de clase asignados a Aguante | 1–6 |
| `RC-pt` | Puntos de clase asignados a Resonancia | 1–6 |
| `PS` | Salud máxima canónica | — |
| `RS` | Resistencias totales canónicas | — |
| `AG` | Aguante máximo canónico | — |
| `RC-Máx` | Resonancia máxima según `RC-pt` | 6 / 9 / 12 |
| `RC-Ánima10` | `RC-Máx` al alcanzar Ánima 10 | 9 / 15 / 21 |
| `RC-Pasivo` | Renta pasiva de RC por turno | 0–3 |

Los puntos son enteros en las fichas de clase. En agregados (medias) se admiten decimales; para presentación numérica se trunca hacia abajo la parte fraccionaria de `PS`, `RS` y `AG`, y las identidades de §3 se evalúan sobre el valor exacto antes de truncar.

---

## 1. Fórmulas base

| Estadística | Fórmula canónica | Ejemplo (`PS-pt` = 4) |
|---|---|---|
| Salud | `PS = 50 + 50 × PS-pt` | `50 + 50 × 4 = 250` |
| Resistencias | `RS = 30 × RS-pt` | `30 × 4 = 120` |
| Aguante | `AG = 90 + 10 × AG-pt` | `90 + 10 × 4 = 130` |

Las tres fórmulas son lineales y no dependen del nivel ni de otros atributos. El nivel solo aporta los extras de §3.

---

## 2. Resonancia

### 2.1 RC-Máx por puntos

| `RC-pt` | `RC-Máx` |
|---:|---:|
| 1–2 | 6 |
| 3–4 | 9 |
| 5–6 | 12 |

### 2.2 RC-Ánima10

Al llegar a Ánima 10, el máximo de RC se amplía según la banda ya alcanzada:

| `RC-Máx` | `RC-Ánima10` |
|---:|---:|
| 6 | 9 |
| 9 | 15 |
| 12 | 21 |

La ampliación no cambia la banda de `RC-pt`: un personaje con `RC-Máx` 6 conserva la identidad de banda 1–2 y pasa a 9 en Ánima 10.

### 2.3 RC-Pasivo

```
RC-Pasivo = floor(RC-pt / 2)
```

| `RC-pt` | `RC-Pasivo` |
|---:|---:|
| 1 | 0 |
| 2 | 1 |
| 3 | 1 |
| 4 | 2 |
| 5 | 2 |
| 6 | 3 |

---

## 3. Extras por nivel

| Extra | Fórmula | Identidad derivada |
|---|---|---|
| Extra-PS | `Extra-PS = PS-pt × 2 + 2` | `Extra-PS = PS / 25` |
| Extra-AG | `Extra-AG = AG-pt + 2` | `Extra-AG = (AG − 70) / 10` |

Ambas identidades se cumplen exactamente con las fórmulas de §1:

- **Extra-PS:** `PS/25 = (50 + 50·PS-pt)/25 = 2 + 2·PS-pt`.
- **Extra-AG:** `(AG − 70)/10 = (90 + 10·AG-pt − 70)/10 = AG-pt + 2`.

Son incrementos **por nivel** y solo aplican a clases que usan el sistema canónico sin override. Un `OVERRIDE_BALANCE` con stat block propio debe declarar su propia progresión por nivel (ver §5).

---

## 4. Validación canónica

Cada fila se obtiene aplicando §1 y §2 a los puntos indicados. La columna `RC-Ánima10` aplica §2.2 y `RC-Pasivo` aplica §2.3.

| Clase | PS-pt | RS-pt | AG-pt | RC-pt | PS | RS | AG | RC-Máx | RC-Ánima10 | RC-Pasivo |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Titán | 4 | 4 | 3 | 1 | 250 | 120 | 120 | 6 | 9 | 0 |
| Aberrante | 6 | 1 | 2 | 3 | 350 | 30 | 110 | 9 | 15 | 1 |
| Cronomante | 1 | 1 | 5 | 5 | 100 | 30 | 140 | 12 | 21 | 2 |
| Eléctrico | 3 | 2 | 3 | 4 | 200 | 60 | 120 | 9 | 15 | 2 |
| Medias | 2.86 | 2.68 | 3.31 | 3.13 | 193 | 80 | 123 | 9 | 14 | 1 |

Las filas nominales (Titán, Aberrante, Cronomante, Eléctrico) son casos de control canónicos. La fila `Medias` es el agregado por clase descrito en §4.2, no la media de las filas mostradas.

> **Nota de roster (2026-11-13):** la clase **Eléctrico** se eliminó del array `CLASES` de `datos.js` por ser la versión antigua de **Tormenta** (mismo arquetipo Duelista, firma Aturdimiento y economía de RC). Su fila y su desarrollo aritmético en §4 se conservan como caso de control de las fórmulas canónicas, pero ya no forma parte del roster jugable ni de las simulaciones de balance: el run `docs/run_2026-11-12` pasa a 22 clases (21 canónicas + Tormenta). Tormenta conserva `RC-pt = 4`.

### 4.1 Desarrollo aritmético

- **Titán (4/4/3/1):** `50 + 50·4 = 250`; `30·4 = 120`; `90 + 10·3 = 120`; `RC-pt 1 → RC-Máx 6 → RC-Ánima10 9`; `floor(1/2) = 0`.
- **Aberrante (6/1/2/3):** `50 + 50·6 = 350`; `30·1 = 30`; `90 + 10·2 = 110`; `RC-pt 3 → RC-Máx 9 → RC-Ánima10 15`; `floor(3/2) = 1`.
- **Cronomante (1/1/5/5):** `50 + 50·1 = 100`; `30·1 = 30`; `90 + 10·5 = 140`; `RC-pt 5 → RC-Máx 12 → RC-Ánima10 21`; `floor(5/2) = 2`.
- **Eléctrico (3/2/3/4):** `50 + 50·3 = 200`; `30·2 = 60`; `90 + 10·3 = 120`; `RC-pt 4 → RC-Máx 9 → RC-Ánima10 15`; `floor(4/2) = 2`.
- **Medias (2.86/2.68/3.31/3.13):** `50 + 50·2.86 = 193`; `30·2.68 = 80.4 → 80`; `90 + 10·3.31 = 123.1 → 123`; `RC-pt 3.13 → RC-Máx 9`; `RC-Pasivo = floor(3.13/2) = 1`.

### 4.2 Nota sobre la media de RC-Ánima10

La fila de medias muestra `RC-Ánima10 = 14`, que es la **media aritmética de la columna por clase**, no la evaluación de §2.2 sobre la media de `RC-pt`. Evaluar la fórmula sobre `RC-pt = 3.13` daría `RC-Máx 9 → RC-Ánima10 15`. El valor 14 se conserva como control de agregados y no redefine §2.2.

### 4.3 Identidades de extras en la validación

| Clase | Extra-PS (`2·PS-pt+2`) | `PS/25` | Extra-AG (`AG-pt+2`) | `(AG−70)/10` |
|---|---:|---:|---:|---:|
| Titán | 10 | 10 | 5 | 5 |
| Aberrante | 14 | 14 | 4 | 4 |
| Cronomante | 4 | 4 | 7 | 7 |
| Eléctrico | 8 | 8 | 5 | 5 |
| Medias | 7.72 | 7.72 | 5.31 | 5.31 |

---

## 5. OVERRIDE_BALANCE: Tormenta

Tormenta es la excepción declarada al sistema canónico. Su kit fija un stat block explícito que **prevalece** sobre la derivación por puntos. La etiqueta `OVERRIDE_BALANCE` indica que la discrepancia es intencional y está aceptada para balance/playtest; no es un error de cálculo ni debe "corregirse" aplicando §1.

### 5.1 Puntos y resultados

| Fuente | PS-pt | RS-pt | AG-pt | RC-pt | PS | RS | AG | RC-Máx |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Canónico (§1–§2) | 2 | 6 | 6 | 4 | 150 | 180 | 150 | 9 |
| Observado (kit Tormenta) | 2 | 6 | 6 | 4 | 200 | 60 | 120 | 12 |

Solo cambia `RC-pt` (2 → 4); `PS-pt`, `RS-pt` y `AG-pt` se mantienen en 2/6/6. La suma de puntos no es una restricción de 12: la ficha anterior ya sumaba 16 (`2+6+6+2`) y la actual suma 18 (`2+6+6+4`). El sistema canónico valida cada estadística por su banda, no por el total.

### 5.2 Delta y lectura

| Estadística | Canónico | Observado | Delta | Lectura |
|---|---:|---:|---:|---|
| PS | 150 | 200 | +50 | +33.3 %; más aguanta el rol de duelista |
| RS | 180 | 60 | −120 | −66.7 %; resistencias mucho más frágiles |
| AG | 150 | 120 | −30 | −20 %; menos reserva de aguante |
| RC-Máx | 9 | 12 | +3 | +50 %; el kit opera en la banda 5–6, no en la 3–4 |
| RC-Ánima10 | 15 | 21 | +6 | +40 %; la ampliación de Ánima 10 sigue la banda observada |
| RC-Pasivo | 2 | — | — | `floor(4/2) = 2`; la renta propia del kit se declara en sus rasgos (§5.3) |
| RC-inicial | 3 | 4 | +1 | canónico `floor(9/3) = 3`; observado `floor(12/3) = 4` |

Con `RC-pt = 4`, §2 daría `RC-Máx 9` y `RC-Ánima10 15`; el stat block observado fija `RC = 12`, es decir, la banda canónica de `RC-pt` 5–6. Por eso el override no se puede expresar como un simple ajuste de puntos: es un stat block independiente. El RC inicial del motor se calcula sobre el máximo efectivo: `floor(12/3) = 4` en el kit, frente a `floor(9/3) = 3` con el máximo canónico.

### 5.3 Consecuencias en los extras

El override **no** conserva las identidades de §3:

| Extra | Canónico con 2/6/6/4 | Observado en Tormenta |
|---|---:|---:|
| Extra-PS (`2·PS-pt+2` vs `PS/25`) | 6 vs 6 | `200/25 = 8` (la fórmula daría 6) |
| Extra-AG (`AG-pt+2` vs `(AG−70)/10`) | 8 vs 5 | `(120−70)/10 = 5` (la fórmula daría 8) |

Por tanto, Tormenta debe declarar su progresión por nivel en sus propios rasgos y no derivarla de §3.

### 5.4 Regla de implementación

1. `statsFromPts()` implementa siempre §1–§2 y no consulta overrides.
2. La creación de unidades usa `clase.base` cuando existe; si existe, ese stat block prevalece sobre `statsFromPts()`.
3. Toda entrada con `base` explícita debe llevar un comentario `OVERRIDE_BALANCE` que documente el canónico esperado y el observado.
4. Las clases sin `base` explícita se derivan del sistema canónico.

---

## 6. Implementación

```js
statsFromPts(psPt, rsPt, agPt, rcPt)
// → { ps, rs, ag, rcMax, rcAnima10, rcPasivo, extraPs, extraAg }
```

| Campo | Fórmula | Nota |
|---|---|---|
| `ps` | `floor(50 + 50·psPt)` | truncado para presentación |
| `rs` | `floor(30·rsPt)` | truncado para presentación |
| `ag` | `floor(90 + 10·agPt)` | truncado para presentación |
| `rcMax` | `6 / 9 / 12` según `rcPt` | §2.1 |
| `rcAnima10` | `9 / 15 / 21` según `rcMax` | §2.2 |
| `rcPasivo` | `floor(rcPt/2)` | §2.3 |
| `extraPs` | `2·psPt + 2` | por nivel; identidad `PS/25` |
| `extraAg` | `agPt + 2` | por nivel; identidad `(AG−70)/10` |

La función es pura y no modifica el estado del motor. Las rutas legacy (`derivados`, `derivadosPorAnima`, `crearUnidad`) no se alteran: `statsFromPts()` queda disponible como referencia canónica y para validación.

---

## 7. Resumen de discrepancias conocidas

| Caso | Estado | Tratamiento |
|---|---|---|
| Tormenta 2/6/6/4 → 150/180/150/9 vs 200/60/120/12 | `OVERRIDE_BALANCE` | stat block explícito prevalece; documentado en §5 |
| Media de `RC-Ánima10` = 14 vs 15 calculado sobre la media | Agregado, no fórmula | se conserva la media por clase; §4.2 |
| Extras de Tormenta no cumplen §3 | Consecuencia del override | progresión propia declarada en rasgos; §5.3 |
