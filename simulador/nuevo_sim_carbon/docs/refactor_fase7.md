# Refactor Carbono — Fase 7 (TTRPG + calibración AZ*)

Fecha: 2026-11-23 · Directorio: `simulador/nuevo_sim_carbon`

## Contexto y decisión

La Fase 7 abre dos capas nuevas sin tocar la física ni `systems/_interface.js`:

- **W7.0 · TTRPG**: una tupla universal de 9 campos, el contrato `ttrpg` y
  las métricas de calibración congeladas en `docs/05_AZstar_Spec_Freeze.md`.
- **W7.1 · generación AZ***: progresión z1-20 basada en
  `docs/08_Sistema_Puntos_Canonico.md`, estimador AZ* por bisección con
  números aleatorios comunes (CRN) y tabla isotónica PAVA.

Snapshot de rollback W0 (árbol completo, incluidos congelados y goldens):

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_fase7_carbon_w0.tar.gz
SHA-256 e82e0848ef6b600d6954509d3389d11e71085cbb7b9816b1f1aaebfcf2c86412
```

## W7.0 · Interfaz TTRPG y métricas

| Archivo | Contenido |
| --- | --- |
| `systems/_ttrpg_interface.js` | `TUPLA_UNIVERSAL`, `INDICE_TUPLA`, `crearTupla`, `validarTupla`, `tuplaAObjeto`/`objetoATupla`, contrato `ttrpg`, `validar`/`exigir`/`crearStub`/`crearInterface` |
| `systems/sots/ttrpg_adapter.js` | adaptador real: `progresion`, `crearPJNivel`, `crearAmenazaNativa`, `Parametrica`/`crearParametrica`, `simularDuelo`, `simularGrupo`, `factoresSobol`, `tuplaDeUnidad`, `resolverCombatiente` |
| `az/metricas_calibracion.js` | `brier`, `ece`, `eceDetalle`, `mae`, `banda` (Wilson 95%), `wilson`, `resumen`, `BANDA_ACEPTACION` |
| `test_ttrpg_metricas.js` | 40 comprobaciones nuevas |

### Tupla universal

```
[ nivel, ps, ag, rs, rc, ataque, defensa, dano, iniciativa ]
```

La tupla es un array congelado de 9 números; la forma nombrada acepta alias
(`hp`, `atk`, `def`, `dmg`, `ini`, `level`, `z`). El contrato `ttrpg` exige
exactamente las seis operaciones de la ola:

```
crearPJNivel · crearAmenazaNativa · Parametrica ·
simularDuelo · simularGrupo · factoresSobol
```

### Métricas

- **Brier** `mean((p − y)²)`, acepta pares, objetos y dos arrays.
- **ECE** con 10 bins de igual masa; los empates de `p` nunca se parten entre
  bins (un predictor constante perfectamente calibrado da ECE 0).
- **MAE** en niveles de Ánima/AZ, sin normalizar a `[0,1]`.
- **Banda** = bins con IC Wilson al 95%, `dentroTolerancia` y umbrales de
  freeze en `aceptacion` (`Brier ≤ 0.20`, `ECE ≤ 0.05`, `MAE ≤ 1.0`).

### Sobol

`factoresSobol` implementa el esquema Saltelli con marginales Halton y una
permutación independiente por dimensión para construir B (dos trozos de Halton
están anticorrelacionados). Devuelve índices de primer orden y totales, con
`n`, `media`, `varianza` y `muestra` determinista. Modelo de control
`2·x1 + 0.5·x3`: S1 ≈ 0.94, S2 ≈ 0, S3 ≈ 0.06.

## W7.1 · Progresión z1-20 y AZ*

### Progresión (`docs/08_progresion_z1_20.md`)

El nivel 1 usa el stat block canónico de puntos 0.14; los niveles 2-20 suman
`Extra-PS = 2·PS-pt + 2` y `Extra-AG = AG-pt + 2`. RS y RC no escalan por
nivel. Los overrides (`base`) prevalecen y pueden declarar `porNivel` propio
(Tormenta: 8 PS / 5 AG). `progresion(clase)` devuelve 20 filas puras.

### AZ* (`az/generador_az.js`)

- `estimarAZStar({ simular, pTarget, zMin, zMax, iteraciones, tolerancia })`:
  bisección de 30 iteraciones sobre `[1,20]`, parada anticipada `1e-4`,
  atajos `trivial` (g(1) ≥ 0) y `fuera_de_escala` (g(20) ≤ 0).
- **CRN**: todas las evaluaciones reciben la misma `semilla` base y la misma
  lista `semillas = [base, base+1, …]`; el ruido Monte Carlo no rompe la
  monotonía. El resultado registra `historial`, `evaluaciones`,
  `violacionesMonotonia` y `crn`.
- `generarTablaAZ({ estimaciones | estimar | simular }, { niveles, pesos,
  isotonica, redondear })`: aplica PAVA y devuelve `filas` con `zStar`,
  `zStarIsotonico` y `zStarFinal`, bloques y violaciones antes/después.
- `isotonica(valores, pesos)` expone PAVA puro.

## Invariantes respetados

1. `systems/_interface.js` **no se tocó**: `cmp` contra el snapshot W0 da 0
   bytes; `test_system_rules.js` sigue en 15/15.
2. Congelados intactos: `datos.js`, `habilidades_9.js`, `auditar_9.js`,
   `motor_carbon.js`, `core/motor_runtime.js`, `core/motor_util.js` y
   `systems/sots/index.js` comparados contra W0 con `cmp` → 0 diferencias.
3. El adaptador no muta `AZ20` ni `CLASES`; los catálogos se clonan al
   hidratar el contexto vm del motor.
4. Determinismo: mismas semillas ⇒ mismos `resultados` en duelo y grupo;
   `factoresSobol` y `generarTablaAZ` son repetibles.

## Validación ejecutada

```text
node test_sots_system.js      18 ok · 0 fallas
node test_rt_carbon.js         8 ok · 163/163 contratos · 0 fallas
node test_az.js               36 ok · 0 fallas
node test_system_rules.js     15 ok · 0 fallas
node test_transcripts.js      11 ok · 0 fallas
node test_spec_usuario.js     55 ok · 0 fallas
node test_nuevos_fixes.js    123 ok · 0 fallas
node test_carbon.js          175 aserciones · TODO OK
node test_ttrpg_metricas.js   40 ok · 0 fallas   (nueva)
```

## Cómo validar

```bash
node test_ttrpg_metricas.js
node test_system_rules.js
node test_az.js

# Snapshot e invariantes
tar -xOf /var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_fase7_carbon_w0.tar.gz \
  nuevo_sim_carbon/systems/_interface.js | cmp - systems/_interface.js
```
