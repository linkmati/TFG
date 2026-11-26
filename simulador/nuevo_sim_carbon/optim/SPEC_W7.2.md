# Wave 7.2 · BO-TPE acotado (Spec Freeze de las 12 variables)

Fecha: 2026-11-23 · Directorio: `simulador/nuevo_sim_carbon/optim`

La ola no toca archivos congelados. El único cambio fuera de `optim/` es el
segundo argumento opcional de `crearReglasCarbon(base, over)` en
`systems/sots/datos/reglas.js`, que conserva byte a byte el comportamiento por
defecto (`cmp`/tests de Fase 7 incluidos).

## 1 · Variables y cotas

| # | Variable | Tipo | Rango | Default | Puente al motor |
| ---: | --- | --- | ---: | ---: | --- |
| 1 | `rs_per_point` | float | 0.6 – 1.4 | 1.0 | ×RS de la amenaza AZ |
| 2 | `parry_drain` | float | 0 – 40 | 20 | `agPorDefensa` |
| 3 | `sprint_cost` | float | 10 – 70 | 40 | `costeSprint` |
| 4 | `ag_regen_frac` | float | 0.04 – 0.20 | 0.10 | `recuperacionPct = round(100·x)` |
| 5 | `tau_std` | float | 0.05 – 0.50 | 0.22 | temperatura del surrogate |
| 6 | `expuesto_recupera` | bool | 0 – 1 | 1 | `expuestoRecuperaAlGolpear` |
| 7 | `ag_first_share` | float | 0.4 – 1.0 | 1.0 | AG inicial = AG·x |
| 8 | `relu` | float | 0.2 – 2.0 | 1.0 | ganancia positiva del surrogate |
| 9 | `des_bonus` | int | −2 – 3 | 0 | TEC de defensa de la amenaza |
| 10 | `pen_t3` | float | 0 – 0.40 | 0 | daño AZ ×(1−x) |
| 11 | `rc_surv_weight` | float | 0.5 – 1.5 | 1.0 | ×RC de la amenaza |
| 12 | `boss_hp_mult` | float | 0.7 – 1.4 | 1.0 | ×PS de la amenaza |

Las 12 quedan además persistidas como campos de las reglas devueltas por
`crearReglasBO`, para que cada evaluación sea auditable.

## 2 · Evaluación

Para cada candidato se crea un PJ `cazador` nivel 20 y una amenaza nativa en
cada `z = 1..20`. `K` se reparte uniformemente entre los 20 niveles (y entre
las semillas, si hay varias). Cada duelo se ejecuta con `simularDuelo` del
adaptador TTRPG sobre unidades clonadas desde plantillas prístinas.

- **Brier** y **ECE**: `az/metricas_calibracion.js` sobre los pares
  `(p(z), y)` de todas las simulaciones. `p(z)` es el surrogate.
- **MAE**: `|z50_surrogate − z50_empírico|`, con `z50_empírico` interpolado
  del primer cruce de 0.5 en la curva de victorias; se normaliza `/19`.
- **Surrogate**: `p(z) = σ( relu·(z50−z) / (19·tau_std) )` para `z < z50` y
  `σ((z50−z)/(19·tau_std))` para `z ≥ z50`. `z50` depende linealmente de las
  otras 10 variables con los signos físicos (más PS/RS/RC/defensa AZ ⇒ z50
  baja; más AG/regeneración PJ ⇒ z50 sube).
- **Cotas**: `w_AZ1 > 0.75` y `w_AZ20 < 0.35`, con `λ = 1`.

```
loss = (Brier + ECE + MAE/19) / 3
     + 1.0 · ( max(0, 0.75 − w_AZ1) + max(0, w_AZ20 − 0.35) )
```

## 3 · BO

1. 15 puntos Sobol `scipy.stats.qmc.Sobol(d=12, scramble=False, seed=42)`.
2. 35 propuestas TPE: `optuna` si está instalado; en su defecto Parzen
   independiente por dimensión con `numpy`/`scipy` (γ = 0.25, 64 candidatos
   por iteración, 10% de exploración uniforme).
3. Búsqueda: `K = 2000`, seed 42.
4. Validación: top-3 por pérdida de búsqueda, `K = 10000` repartidas entre
   las seeds 42–46 (2000 por seed).

Caché append-only: `optim/cache_bo50.jsonl` (50 registros de búsqueda) y
`optim/cache_bo50_val.jsonl` (3 registros de validación). La clave es
`sha256(params + K + seeds)`, de modo que repetir el driver reutiliza
evaluaciones sin volver a simular.

## 4 · Reproducir

```bash
node optim/eval_worker.js   # protocolo JSONL por stdin/stdout
python3 optim/bo_tpe_50.py --fresh
node optim/test_bo50.js
```

Artefactos: `cache_bo50.jsonl`, `cache_bo50_val.jsonl`, `resultado_bo50.json`.
