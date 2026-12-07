# LOG DE CAMBIOS — FASE 7 (con contexto Fases 0-6)

**Proyecto:** SOTS — simulador `nuevo_sim_carbon` + documentación TFG
**Fecha del log:** 2026-11-23
**Ámbito:** solo documentación. Este archivo no modifica código, datos ni artefactos.
**Rutas espejo:**
- TFG: `/Users/matiasbay/Documents/ProyectosLearn/TFG/docs/LOG_CAMBIOS_FASE7.md`
- Simulador: `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon/docs/LOG_CAMBIOS_FASE7.md`

**Fuentes verificadas para este log**

| Fuente | Uso |
| --- | --- |
| `nuevo_sim_carbon/docs/refactor_fase0_1.md`, `fase2`, `fase4`, `fase5`, `fase6`, `fase7` | hitos, conteos, goldens y suites de cada ola |
| `nuevo_sim_carbon/docs/08_progresion_z1_20.md` | mapeo de la progresión z1-20 en el adaptador TTRPG |
| `nuevo_sim_carbon/optim/SPEC_W7.2.md` | spec congelada de las 12 variables BO-TPE |
| `nuevo_sim_carbon/optim/resultado_bo50.json` | `val_loss = 0.0901256333`, métricas y parámetros ganadores |
| `nuevo_sim_carbon/optim/resultado_multiclase_w73.json` | lectura multiclase posterior (7.3), usada solo como contraste |
| `nuevo_sim_carbon/ml/pesos/_resumen_entrenamiento.json` | winrate heurístico vs piloto ML (contraste adyacente) |
| TFG `docs/05_AZstar_Spec_Freeze.md`, `06_Decisiones_Estudio.md`, `07_Clases_0_14_10.md`, `08_Sistema_Puntos_Canonico.md` | decisiones canónicas, Tormenta, Eléctrico, POD/Ánima |
| `test_nuevos_fixes.js` (cabecera §1-§19) | inventario verificable de los fixes de motor |

> **Nota de honestidad documental.** `nuevo_sim_carbon/` no es un repositorio git
> propio (el repo del vault no rastrea `simulador/`). No existen commits ni tags
> por ola; el rollback son snapshots `.tar.gz` fechados. La Fase 3 no tiene
> documento propio: la Fase 4 la cita como completada. Se registra así, sin
> inventar contenido. Los números de winrate de la sección 7.3 se etiquetan como
> contraste posterior, no como parte del alcance 7.0-7.2.

---

## 1 · Resumen ejecutivo

| Hito | Resultado |
| --- | --- |
| Fase 0 — línea base | Auditoría Carbono **9.68/10**, fidelidad **472/472**, parches **248**, runtime **133/149** |
| Fase 1 — utilidades puras | `core/rng.js`, `core/dice.js`, `transcripts/sink.js`; consumidores deduplicados |
| Fase 2 — contratos | **163 contratos** (001-163) en 8 manifiestos; indirección sin mover cuerpos |
| Fase 3 — extracción | Sin doc propio; continuidad declarada por Fase 4 |
| Fase 4 — `systems/sots/` | 24 archivos UMD, **149 habilidades**, **196 OPS + 52 OPS_CAT_DOC**, **248 parches** |
| Fase 5 — `az/` | CLIs 517→**53 L** y 463→**60 L**; CSV **byte a byte** idénticos |
| Fase 6 — `core/` + contratos + transcripts | `motor_carbon.js` **64 L** (<100), runtime 5.067 L, `_interface` + 4 stubs, **441 comprobaciones** |
| Fase 7.0 — TTRPG | Tupla universal de 9 campos, contrato `ttrpg`, Brier/ECE/MAE/Wilson/Sobol; **+40 checks** |
| Fase 7.1 — AZ* | Progresión z1-20, bisección 30 iteraciones con CRN, PAVA isotónica |
| Fase 7.2 — BO-TPE | 15 Sobol + 35 TPE, `K=2000`, validación `K=10000` seeds 42-46, **val_loss 0.090126** |
| Estado global | 8 suites verdes + `test_ttrpg_metricas`; goldens de Fase 5/6 idénticos |

---

## 2 · Fase 0 · Línea base y snapshot

**Hallazgo:** al no haber repo git propio, un tag habría dado falsa sensación de
rollback. Se sustituye por snapshot inmutable.

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase0.tar.gz
```

SHA-256 de los archivos clave del snapshot:

| Archivo | SHA-256 |
| --- | --- |
| `motor_carbon.js` | `dac5df2c1c79ef2931373db5608e5bc4ff96d67dee053695b81329437e56a1a0` |
| `datos.js` | `c15a126d68530ac49da434a8e781ccf5e892e5da7bc28ce907ab46209133ba2f` |
| `habilidades_9.js` | `7dca6878c3000d6b68e53c95714c5316f5ebd2372fe3d4a79a46f5f9af8d4fc5` |
| `habilidades_9_carbon.js` | `2f509cde3df6366730b097ce86db4766d93c987021d219dd398803187337a768` |

Auditoría base y de referencia:

| Métrica | Baseline | Carbono | Delta |
| --- | ---: | ---: | ---: |
| Nota | 7.38/10 | **9.68/10** | +2.30 |
| Contrato | 9.99 | 10.00 | — |
| Fidelidad | 7.78 | **10.00 (472/472)** | — |
| Runtime | 4.23 | 8.93 (**133/149**) | — |

Suites antes de tocar nada: `test_carbon` **175 ok**, `test_nuevos_fixes`
**123 ok**, `test_spec_usuario` **55 ok**, 5 suites legacy **1.395 aserciones ok**.

---

## 3 · Fase 1 · Utilidades puras

| Archivo nuevo | API | Decisión |
| --- | --- | --- |
| `core/rng.js` | `mulberry32(a)`, `crearRng(semilla)` | PRNG sin estado; el motor conserva `let RNG = Math.random;` literal (contrato de `test_carbon`) |
| `core/dice.js` | `d6(rng)`, `dN(rng, caras)`, `tirarDados`, `sumaDados` | PRNG inyectado; no conoce reglas |
| `transcripts/sink.js` | `pct`, `media`, `clonar`, `firmaArchivo` | `fs`/`crypto` perezosos; formato `sha256[0..16] + "…"` intacto |

**Patrón de carga:** UMD triple — `require()` en Node, `globalThis.SOTS_*` en
contextos `vm`, y `vm.runInThisContext` en suites legacy (sin `require`, con
`process`). No se duplica código entre entornos.

**Consumidores deduplicados:** `auditar_9.js` (`clonar`) y los cinco generadores
de transcripts (`pct`/`media`/`firmaArchivo`).

**Verificación:** 175 + 123 + 55 verdes; auditoría 9.68 con JSON idéntico salvo
`meta.generado`; transcript Carbono idéntico salvo la fila de hash del propio
`motor_carbon.js` (modificado a propósito).

---

## 4 · Fase 2 · Contratos 001-163 (olas 1-7)

**Hallazgo:** no existía en disco un documento con los 163 contratos del plan
Carbon. Los nombres se derivaron del inventario real de **196 funciones** de
`motor_carbon.js`, agrupadas por dominio. Los manifiestos son la fuente de
verdad y `test_rt_carbon.js` comprueba que cada nombre resuelve a una función
existente.

**Decisión clave: indirección, no traslado de cuerpos.** Los cuerpos permanecen
en `motor_carbon.js` y se registran por referencia. Garantiza RNG, `this` y
orden de evaluación idénticos; las 472 comprobaciones de fidelidad no pueden
cambiar. La extracción física queda para fases posteriores con ids estables.

| Ola | Dominio | Rango | Contratos |
| ---: | --- | --- | ---: |
| 1 | contratos | 001-028 | 28 |
| 2 | unidad | 029-064 | 36 |
| 3 | iniciativa | 065-067 | 3 |
| 4 | targeting | 068-092 | 25 |
| 5 | efectos | 093-117 | 25 |
| 6 | daño | 118-137 | 20 |
| 7 | batalla | 138-163 | 26 |
| | **Total** | 001-163 | **163** |

**Infraestructura:** `core/rt_carbon.js` (registro, rangos, `col0(id, ...args)`,
`auditar()`, UMD `SOTS_RT_CARBON`), más 7 manifiestos (`contratos`, `unidad`,
`iniciativa`, `targeting`, `efectos`, `dano`, `batalla`). La carga de
`CORE_CARBON.rt` es **opcional**: sin ella el motor funciona igual.

**Checkpoints:** 64/64 → 92/92 → 137/137 → 163/163; suites 175/123/55 estables
en cada checkpoint; transcripts con seeds 1116/1951/812 idénticos.
`test_rt_carbon.js` añade **8 comprobaciones** de contrato.

---

## 5 · Fase 3 · Extracción física intermedia

**Estado documental:** no existe `refactor_fase3.md`. La Fase 4 abre con
«Las fases 0-3 dejaron `datos.js`, `habilidades_9.js`,
`habilidades_9_carbon.js` y `motor_carbon.js` como un stack monolítico», por lo
que se registra como fase ejecutada y sin nota propia. Lo verificable es su
resultado: los 163 ids de Fase 2 llegan estables a Fase 4 y la extracción física
por dominio se consolida en `systems/sots/` (Fase 4) y `core/` (Fase 6).

**No se reconstruyen aquí detalles no documentados.**

---

## 6 · Fase 4 · `systems/sots/`

**Objetivo:** fuente canónica standalone de SOTS sin tocar los originales
congelados. `systems/sots/` es autocontenido: no carga `datos.js` ni
`habilidades_9.js`, y al importarse solo publica `globalThis.SOTS_SYS_*` y
`module.exports` (cero efectos secundarios).

Snapshot de rollback de la ola 0:

```
/var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_refactor_carbon_fase4_w0.tar.gz
```

**24 archivos** en orden topológico (`SOTS_FILES` de `systems/sots/index.js`):

| Grupo | Archivos | Contenido |
| --- | --- | --- |
| `datos/` | 8 | `ATRS` (8), `ATRS_CARBON` (7), `TIPOS_DANO`, `ARMAS`/`ESCUDOS`/`ARMADURAS`, `EES` (11), `PODERES`, `AMENAZAS` + `AZ20`, `REGLAS_DEF`/`CONFIG_DEF`/`CONSTRAINTS_9` |
| `clases/` | 3 | `CLASES_BASE` (22), `CLASES_ORDEN` (9), `PTS_9`, costes de Ánima, tablas Tormenta; builders con gate T1=1, T2=4, T3=9 |
| `habilidades/` | 11 | `HABILIDADES_TORMENTA` (16) + pasivas congeladas, 9 kits base, `base_9` (**97 habilidades + 52 pasivas = 149**), `carbon_ops` (**196 OPS + 52 OPS_CAT_DOC**), `carbon_overlay` |
| raíz | 2 | agregadores `datos`/`clases`/`habilidades` + `index.js` con `crearContextoStandalone` |

**Fachadas editadas:** `habilidades_9_carbon.js` pasa de **1.067 L → 85 L** y
delega en `instalarOverlayCarbon`; `motor_carbon.js` registra `CORE_CARBON.sots`
y delega tablas canónicas; `grupo/equipo.js` y `generar_transcripts_1v1_9.js`
eliminan la tabla `AZ20` duplicada. Los 5 generadores precargan
`SOTS_CORE_FILES` **fuera** de `ARCHIVOS` para conservar exactamente las filas
de `firmaArchivo` de los `.md`.

**Invariantes:** originales con SHA-256 intacto; modo B (vm sin `require`),
modo B2 (`ctx3`, sin overlay ni gate T1) y modo A (`auditar_9.js` con `require`)
conservan comportamiento; determinismo por copia literal de `OPS` y clonado
profundo antes de parchear.

**Verificación:** `test_sots_system.js` **18 checks**; goldens
`metricas_1v1_9.json` diff **0 bytes** y `reporte_auditoria_9.json`
`deepStrictEqual` sin `meta.generado`; nota **9.68**, fidelidad **472/472**,
parches **248**.

---

## 7 · Fase 5 · `az/`

**Hallazgo:** `az_vs_9.js` (517 L) y `az_grupo.js` (463 L) repetían tabla AZ20,
calibración de daño enemigo, construcción de amenazas, contrato Carbono y CSV.

| Archivo | Líneas | Rol |
| --- | ---: | --- |
| `az/tablas.js` | 615 | `AZ20`, escenarios, parseo, `instalarTablaAmenazas`, `serializarCSV`, barridos y reportes |
| `az/amenaza.js` | 197 | `crearAmenazaAZ`, `crearAmenazas`, contratos 1v1 y grupo |
| `az/calibracion.js` | 130 | modo `medio` (bruto medio) y `max` (tirada completa BAS+AGR+CRIT) |
| `az_vs_9.js` | **53** | CLI fino (antes 517) |
| `az_grupo.js` | **60** | CLI fino (antes 463) |
| `test_az.js` | 187 | **36 aserciones** nuevas |

**Trampa encontrada (decisión):** `core/rng.js` no guarda estado; el motor
reasigna su `RNG` dentro de `semilla(s)`. La iniciativa de grupo debe recibir
`rng: () => RNG()` como acceso **dinámico**. Capturarla por valor congelaba el
flujo aleatorio y desviaba winrates. Es la única trampa de la extracción.

**Invariantes:** CSV byte a byte idéntico a la salida W0 (`cmp` 0 bytes) tanto
con `--n=2` como en barrido completo (108.000 duelos, 27 s; 21.600 combates,
13 s). Congelados con SHA-256 intactos. Sin dobles descuentos: `max` alimenta el
bruto y el duelo aplica RS, blindaje, EE, imbuidos, reacciones, AP/AS e
iniciativa una sola vez.

---

## 8 · Fase 6 · `core/`, contratos de sistema y transcripts

**Decisión:** separar físicamente el runtime del monolito de 5.094 líneas, sin
tocar física ni archivos congelados.

| Archivo | L | Rol |
| --- | ---: | --- |
| `core/motor_runtime.js` | 5.067 | física, IA, economía AP/AS, contratos RT |
| `core/motor_util.js` | 78 | `clamp`, `escalon`, `podDeAnima`, carga FUE+3, pools AS, alcance por tamaño |
| `motor_carbon.js` | **64** | fachada de carga y export (**<100 L**) |
| `systems/_interface.js` | 142 | contratos `motor`/`sots`/`transcripts`/`grupo` + `validar`/`exigir`/`crearStub` |
| `systems/sots/adapter.js` | 47 | adaptador real por referencia (identidad, congelado) |
| `systems/adapters/*.stub.js` | 4×16 | stubs que declaran `esStub: true` y fallan con el nombre del método |
| `transcripts/{instrumentacion,sondas,duelo1v1,grupo_reportes,stack}.js` | 82/104/86/92/74 | instrumentación sin tocar `this`, sondas, duelo 1v1, reportes de grupo, orden canónico de carga |

**Tres entornos de la fachada:** `require()` → runtime; `vm.runInThisContext`
(suites legacy, 4v4, az) → busca el runtime por `__dirname`, cwd y
`process.argv[1]`; contexto `vm` sin `require`/`process` → runtime precargado
por `stack.js` o `CORE_FILES`.

**Ajuste de suites no congeladas:** `test_carbon.js` evalúa runtime + fachada y
concatena fuentes para invariantes estáticas (`RNG` sin sembrar, cero ramas por
id, sin funciones duplicadas); `test_nuevos_fixes` y `test_spec_usuario`
precargan `core/motor_util.js` y expanden runtime → fachada.

**Verificación:** 8 suites verdes — 18 + 8/163 + 36 + 15 + 11 + 55 + 123 + 175
= **441 comprobaciones**. Goldens: `metricas_1v1_9.json` SHA idéntico a W0;
`reporte_auditoria_9.json` idéntico sin `meta.generado`; `az_*` `--n=2` **0
bytes**; transcripts idénticos en cuerpo de combate, solo cambian `Generado:` y
hashes de archivos modificados a propósito.

---

## 9 · Fase 7.0 · Interfaz TTRPG y métricas

**Alcance:** capa nueva sin tocar física ni `systems/_interface.js`.

| Archivo | Contenido |
| --- | --- |
| `systems/_ttrpg_interface.js` | `TUPLA_UNIVERSAL`, `INDICE_TUPLA`, `crearTupla`, `validarTupla`, conversores, contrato `ttrpg`, `validar`/`exigir`/`crearStub`/`crearInterface` |
| `systems/sots/ttrpg_adapter.js` | `progresion`, `crearPJNivel`, `crearAmenazaNativa`, `Parametrica`, `simularDuelo`, `simularGrupo`, `factoresSobol`, `tuplaDeUnidad`, `resolverCombatiente` |
| `az/metricas_calibracion.js` | `brier`, `ece`, `eceDetalle`, `mae`, `banda` (Wilson 95%), `wilson`, `resumen`, `BANDA_ACEPTACION` |
| `test_ttrpg_metricas.js` | **40 comprobaciones** nuevas |

**Tupla universal (orden congelado):**

```
[ nivel, ps, ag, rs, rc, ataque, defensa, dano, iniciativa ]
```

Alias aceptados: `hp`, `atk`, `def`, `dmg`, `ini`, `level`, `z`.
El contrato `ttrpg` exige exactamente seis operaciones:
`crearPJNivel · crearAmenazaNativa · Parametrica · simularDuelo · simularGrupo · factoresSobol`.

**Métricas y umbrales de freeze:**

| Métrica | Definición | Umbral |
| --- | --- | --- |
| Brier | `mean((p − y)²)`; acepta pares, objetos o dos arrays | ≤ 0.20 |
| ECE | 10 bins de igual masa; los empates de `p` no se parten | ≤ 0.05 |
| MAE | Niveles de Ánima/AZ, sin normalizar a `[0,1]` | ≤ 1.0 |
| Banda | Bins con IC Wilson 95% y `dentroTolerancia` | informativa |

**Sobol:** esquema Saltelli con marginales Halton y permutación independiente
por dimensión para construir B. Modelo de control `2·x1 + 0.5·x3`:
S1 ≈ 0.94, S2 ≈ 0, S3 ≈ 0.06.

---

## 10 · Fase 7.1 · Progresión z1-20 y generador AZ*

### 10.1 Progresión

Nivel 1 = stat block canónico de puntos 0.14; niveles 2-20 suman extras
canónicos. `RS` y `RC` **no escalan por nivel** (la ampliación de RC pertenece
a Ánima 10).

```
PS(1) = floor(50 + 50·PS-pt)        Extra-PS = 2·PS-pt + 2
RS(1) = floor(30·RS-pt)             Extra-AG = AG-pt + 2
AG(1) = floor(90 + 10·AG-pt)        PS(z) = PS(1) + Extra-PS·(z−1)
RC(1) = 6 / 9 / 12 según RC-pt      AG(z) = AG(1) + Extra-AG·(z−1)
```

Overrides (`base`) prevalecen y pueden declarar `porNivel` propio
(Tormenta: **8 PS / 5 AG**). Ejemplo `cazador` A0: z1 200/140/90/6 →
z20 352/273/90/6.

### 10.2 Generador AZ*

| Archivo | Contenido |
| --- | --- |
| `az/generador_az.js` | `estimarAZStar`, `generarTablaAZ`, `isotonica` (PAVA) |

- **Bisección:** 30 iteraciones sobre `[1,20]`, parada anticipada `1e-4`,
  atajos `trivial` (g(1) ≥ 0) y `fuera_de_escala` (g(20) ≤ 0).
- **CRN (decisión):** todas las evaluaciones comparten semilla base y lista
  `semillas = [base, base+1, …]`. El ruido Monte Carlo no rompe la monotonía.
  Se registran `historial`, `evaluaciones`, `violacionesMonotonia` y `crn`.
- **PAVA:** `generarTablaAZ` devuelve `zStar`, `zStarIsotonico` y `zStarFinal`,
  con bloques y violaciones antes/después.

**Invariante:** `systems/_interface.js` no se tocó (`cmp` 0 bytes); congelados
comparados contra W0 con `cmp` → 0 diferencias; el adaptador no muta `AZ20` ni
`CLASES`.

---

## 11 · Fase 7.2 · BO-TPE acotado (50 evaluaciones)

**Spec:** `optim/SPEC_W7.2.md` (12 variables congeladas).
**Único cambio fuera de `optim/`:** segundo argumento opcional
`crearReglasCarbon(base, over)` en `systems/sots/datos/reglas.js`, con
comportamiento por defecto byte a byte idéntico.

### 11.1 Espacio de búsqueda

| # | Variable | Rango | Default | Puente |
| ---: | --- | ---: | ---: | --- |
| 1 | `rs_per_point` | 0.6-1.4 | 1.0 | ×RS de la amenaza |
| 2 | `parry_drain` | 0-40 | 20 | `agPorDefensa` |
| 3 | `sprint_cost` | 10-70 | 40 | `costeSprint` |
| 4 | `ag_regen_frac` | 0.04-0.20 | 0.10 | `recuperacionPct` |
| 5 | `tau_std` | 0.05-0.50 | 0.22 | temperatura del surrogate |
| 6 | `expuesto_recupera` | 0/1 | 1 | `expuestoRecuperaAlGolpear` |
| 7 | `ag_first_share` | 0.4-1.0 | 1.0 | AG inicial |
| 8 | `relu` | 0.2-2.0 | 1.0 | ganancia positiva |
| 9 | `des_bonus` | −2-3 | 0 | TEC defensa AZ |
| 10 | `pen_t3` | 0-0.40 | 0 | daño AZ ×(1−x) |
| 11 | `rc_surv_weight` | 0.5-1.5 | 1.0 | ×RC de la amenaza |
| 12 | `boss_hp_mult` | 0.7-1.4 | 1.0 | ×PS de la amenaza |

### 11.2 Protocolo

1. **15** puntos Sobol (`scramble=False, seed=42`).
2. **35** propuestas TPE: Optuna si está instalado; si no, Parzen independiente
   por dimensión (`γ=0.25`, 64 candidatos/iteración, 10% exploración uniforme).
   **Hallazgo:** Optuna no estaba instalado ⇒ `sampler = "parzen"`.
3. Búsqueda `K=2000`, seed 42.
4. Validación: top-3 por pérdida, `K=10000` repartidas en seeds 42-46
   (2.000 por seed).
5. Caché append-only con clave `sha256(params + K + seeds)`.

```
loss = (Brier + ECE + MAE/19)/3
     + 1.0·( max(0, 0.75 − w_AZ1) + max(0, w_AZ20 − 0.35) )
```

### 11.3 Resultado ganador

| Campo | Valor |
| --- | --- |
| `search_i` | 18 |
| `search_loss` (K=2000) | 0.0916470865 |
| **`val_loss` (K=10000)** | **0.0901256333 → 0.090126** |
| Brier | 0.173853116 |
| ECE | 0.0757856184 |
| MAE | 0.3940251438 (norm. 0.0207381655) |
| `winrateZ1` | **1.000** (cota > 0.75) |
| `winrateZ10` | 0.214 |
| `winrateZ20` | **0.242** (cota < 0.35) |
| `z50` empírico / modelo | 8.267857 / 7.873832 |
| Penalización de cotas | 0 (`cumple: true`) |
| Caché | 53 hits, 0 nuevas; `elapsed_s` 0.165 |
| Versión / ola | `7.2.0` / `7.2` |

**Parámetros ganadores:**

```json
{
  "ag_first_share": 0.6443256606707173,
  "ag_regen_frac": 0.18223426003500073,
  "boss_hp_mult": 0.9044319131091001,
  "des_bonus": 1,
  "expuesto_recupera": 0,
  "parry_drain": 23.547660747531275,
  "pen_t3": 0.09748901357867767,
  "rc_surv_weight": 1.4940468370649118,
  "relu": 1.8680909886034776,
  "rs_per_point": 0.8449103050795266,
  "sprint_cost": 43.941352962337106,
  "tau_std": 0.33010140033854996
}
```

**Curva de winrate del óptimo (validación, n=500 por z):**

| z | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WR | 1.000 | 1.000 | 0.928 | 0.804 | 0.674 | 0.584 | 0.540 | 0.530 | 0.418 | 0.214 |

| z | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WR | 0.214 | 0.210 | 0.250 | 0.210 | 0.200 | 0.192 | 0.212 | 0.212 | 0.242 | 0.242 |

Lectura: el codo está entre z9 y z10 (0.418 → 0.214). La meseta z10-20 se
mantiene en 0.19-0.25, dentro de la cota superior 0.35.

**Artefactos:** `cache_bo50.jsonl` (50 registros), `cache_bo50_val.jsonl`
(3 registros), `resultado_bo50.json`. Reproducir:
`node optim/eval_worker.js` + `python3 optim/bo_tpe_50.py --fresh` +
`node optim/test_bo50.js`.

---

## 12 · Fixes de motor documentados (inventario verificable)

Fuente: cabecera y secciones de `test_nuevos_fixes.js` (§1-§19). Son parte del
estado que Fase 7.1/7.2 consumen; no se reabren aquí.

| # | Fix | Comportamiento fijado |
| ---: | --- | --- |
| 1 | **Guardián** | Regeneración de RC acotada a **1/turno** |
| 2 | **Guardián · Halo** | Cada **3 RC** gastados conceden **1 inmunidad** |
| 3 | Economía del rival | **AS gratis** + acciones compradas con AG |
| 4 | **Guardián · Justicia Desde el Cielo** | Exige **vuelo** y tirada real de **VOL** |
| 5 | Destructor | Gates de Ánima **1/4/9** |
| 6 | **Chamán · Familiar** | Criatura **pegable** con PS/AG propios y EV frente al arma |
| 7 | **Chamán · Transfusión Anímica** | Solo **al impactar**; **gratis** para el Chamán; **1 inmunidad** del Familiar si cura a un aliado |
| 8 | **Futurista** | **1 → 2 → 3** ranuras de pieza; **sin escudo gratis** |
| 9 | Cazador | Sin imbuido; Fijar Objetivo solo marca/ignora escudos |
| 10 | Segador | **0 Almas** iniciales; Sembrado concede **3 directas** |
| 11 | Cronomante | Hooks de iniciativa, acciones, prórroga y anulación ejecutables |
| 12 | Aberrante | **CON se usa como TEC** |
| 13 | **RS** | Reparto **exacto**, **sin +10 por tipo**, suma = pool; residuo round-robin (11/12) |
| 14 | RES | `RES efectiva = ceil(RS/9)`; resta del daño básico junto al blindaje |
| 15 | Iniciativa | Re-tirada por ciclo y moneda justa en empate |
| 16 | Área | Mitad/tercio de objetivos, tirada única, reacciones independientes |
| 17 | **Herida** | **+20 una sola vez por instancia** (arma + riders); el rider usa `sinHerida: true`; el daño verdadero no lleva Herida |
| 18 | TEC | **Igualada en duelo Carbono** |
| 19 | Fronteras del Edén | Solo con aliados y réplica al más herido |

---

## 13 · Decisiones canónicas (transversales)

| Decisión | Estado | Evidencia |
| --- | --- | --- |
| **Tormenta = 2/6/6/4** | `OVERRIDE_BALANCE` aceptado | Stat block explícito **200/60/120/12** prevalece sobre la derivación canónica (150/180/150/9). Progresión propia **+8 PS / +5 AG**. `docs/07` conserva el header literal 2/6/6/2 y marca la desviación; el canon fija RC-pt=4 |
| **Eléctrico eliminado del roster** | Cerrada | Era la versión antigua de Tormenta (mismo arquetipo Duelista, firma Aturdimiento, economía RC). Se borra de `CLASES`; su fila queda solo como caso de control de fórmulas. El run `docs/run_2026-11-12` pasa a **22 clases** (21 canónicas + Tormenta) |
| **POD = Ánima** | Cerrada | `POD` deja de ser atributo comprable; se deriva siempre del Ánima (`podDeAnima`). El modo Carbono elimina `atrs.POD` y usa `pj.poder = pj.anima`. En enemigos, el AZ es su Poder |
| **Carga = FUE + 3** | Cerrada | `cargaMaximaCarbon` |
| **AS = Atributo − 2 (global)** | Cerrada | `test_spec_usuario.js`: «AS = Atributo−2 global» |
| **RS: reparto exacto** | Cerrada | Sin +10 por tipo; suma exacta del pool; residuo round-robin 11/12 |
| **Herida +20 única** | Cerrada | No se repite en riders de la misma instancia |
| **Penetración T3 escasa** | Cerrada (2026-11-12, matizada) | `effRES = max(0, RES − pen)`, con pen baja/rara; T3 pen=3 solo excepcional |
| **RC mixto anti-kamikaze** | Confirmada (2026-11-12) | `0.5·daño_norm + 0.3·supervivencia + 0.2·win` |
| **BO-TPE acotado 50 evals** | Adoptada | Decisión de estudio 8=C |
| **Banda 50-70% informativa** | Adoptada | No bloquea durante recolección; el gate solo corta por crash/no reproducibilidad |
| **Objetivo de calibración** | Fijado | 60% ± 5% winrate, Brier < 0.20, ECE < 0.05, ninguna celda > 75% ni < 35%, n ≥ 1000 |

---

## 14 · Winrates antes / después

### 14.1 Refactor (Fases 0-6) — deriva cero

| Comparación | Antes | Después | Delta |
| --- | --- | --- | --- |
| `metricas_1v1_9.json` Fase 4/5/6 vs W0 | golden W0 | idéntico (diff 0 bytes / SHA igual) | **0.0 pp** |
| `az_vs_9.csv --n=2` Fase 5/6 | golden W0 | `cmp` 0 bytes | **0.0 pp** |
| `az_grupo.csv --n=2` Fase 5/6 | golden W0 | `cmp` 0 bytes | **0.0 pp** |
| Transcripts 4v2/4v4/4v8 | golden W0 | 0 líneas de diferencia fuera de timestamp/hashes | **0.0 pp** |
| Auditoría | 9.68 · 472/472 · 248 | 9.68 · 472/472 · 248 | 0 |

Conclusión: el refactor no movió ningún winrate. Los goldens son la prueba.

### 14.2 W7.2 — antes (cotas/default) vs después (óptimo BO)

| Métrica | Antes (default 1.0/0) | Después (óptimo) | Efecto |
| --- | ---: | ---: | --- |
| `w_AZ1` | sin cota garantizada | **1.000** | cumple > 0.75 |
| `w_AZ20` | sin cota garantizada | **0.242** | cumple < 0.35 |
| Brier | — | 0.1739 | ≤ 0.20 |
| ECE | — | 0.0758 | > 0.05 (no cumple freeze estricto) |
| MAE | — | 0.394 | ≤ 1.0 |
| `val_loss` | — | **0.090126** | mínimo de la ola |
| `z50` empírico | — | 8.27 | codo algo por encima del modelo (7.87) |

**Matiz registrado:** ECE 0.0758 supera el umbral de freeze 0.05 aunque la
pérdida agregada sea buena y las cotas se cumplan. Queda como deuda de
calibración, no como fallo silencioso.

### 14.3 Contraste posterior (W7.3, fuera del alcance 7.0-7.2)

Lectura multiclase `n=40` por z, seed 42, clases 9 vs 10, Ánima 0/4/10.

**Media A0 (Ánima 0), default vs `bo50_best`:**

| Conjunto | `meanZ50` | Brier | ECE | MAE | `meanLoss` | Cotas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 9 clases · default | 8.174 | 0.1374 | 0.1550 | 2.270 | 0.1373 | 9/9 |
| 10 clases · default | 8.268 | 0.1356 | 0.1507 | 2.132 | 0.1328 | 10/10 |
| 9 clases · `bo50_best` | 4.912 | 0.1624 | 0.1655 | 2.962 | 0.1613 | 9/9 |
| 10 clases · `bo50_best` | 4.971 | 0.1636 | 0.1559 | 2.903 | 0.1574 | 10/10 |

**Hallazgo:** el óptimo de W7.2 se ajustó con `cazador`; al aplicarlo a todo el
roster el `z50` medio cae de ~8.2 a ~4.9 y el loss medio de A0 empeora
(0.137→0.161) aunque las cotas siguen cumpliéndose. En Ánima 4/10 el ECE baja
(A4: 0.131 → 0.128; A10: 0.147 → 0.130) pero MAE sube. **No se adopta como
default**: es un óptimo de una clase, no del sistema. W7.2 se cierra como
calibración válida de `cazador` A0, no como rebalanceo global.

**A0 por clase, `z50` empírico default → `bo50_best`:**

| Clase | Default | BO50 | WR z10 (def → BO) | WR z20 (def → BO) |
| --- | ---: | ---: | ---: | ---: |
| cazador | 11.000 | 6.000 | 0.550 → 0.300 | 0.200 → 0.250 |
| destructor | 5.857 | 3.800 | 0.100 → 0.050 | 0.000 → 0.000 |
| guardián | 9.273 | 5.000 | 0.300 → 0.175 | 0.050 → 0.025 |
| cronomante | 5.889 | 4.600 | 0.150 → 0.150 | 0.025 → 0.025 |
| futurista | 8.111 | 3.444 | 0.175 → 0.150 | 0.025 → 0.025 |
| chamán | 9.583 | 5.750 | 0.375 → 0.200 | 0.000 → 0.100 |
| segador | 6.000 | 3.545 | 0.150 → 0.075 | 0.025 → 0.025 |
| aberrante | 6.857 | 4.400 | 0.175 → 0.100 | 0.000 → 0.000 |
| velocista | 11.000 | 7.667 | 0.600 → 0.375 | 0.225 → 0.175 |
| tormenta | 9.111 | 5.500 | 0.300 → 0.325 | 0.000 → 0.150 |

**Lectura:** con params BO el sistema es más duro en z medio-bajo. Solo
`velocista` mejora loss (0.1226 → 0.0817) y `tormenta` mejora z20
(0.000 → 0.150). El resto empeora. Refuerza la conclusión de no globalizar.

**Pilotos ML (contraste adyacente, no es winrate de sistema):**

| Clase | Heurístico | ML | Delta |
| --- | ---: | ---: | ---: |
| cazador | 69.7% | 72.7% | +3.0 pp |
| destructor | 71.8% | 83.6% | +11.8 pp |
| guardián | 50.6% | 72.4% | **+21.8 pp** |
| cronomante | 34.8% | 54.5% | +19.7 pp |
| futurista | 53.9% | 77.0% | **+23.0 pp** |
| chamán | 56.7% | 60.9% | +4.2 pp |
| segador | 52.4% | 65.2% | +12.7 pp |
| aberrante | 51.8% | 60.3% | +8.5 pp |
| velocista | 67.6% | 74.2% | +6.7 pp |
| tormenta | 56.7% | 70.9% | +14.2 pp |

Estos valores son del entrenamiento de pilotos (`ml/pesos`), no de la tabla AZ.
Se incluyen solo como contexto de magnitud; no sustituyen a W7.2.

---

## 15 · Tests verdes (estado consolidado)

| Suite | Comprobaciones | Estado |
| --- | ---: | --- |
| `test_sots_system.js` | 18 | verde |
| `test_rt_carbon.js` | 8 (163/163 contratos) | verde |
| `test_az.js` | 36 | verde |
| `test_system_rules.js` | 15 | verde |
| `test_transcripts.js` | 11 | verde |
| `test_spec_usuario.js` | 55 | verde |
| `test_nuevos_fixes.js` | 123 | verde |
| `test_carbon.js` | 175 (+1.395 legacy) | verde |
| `test_ttrpg_metricas.js` | 40 (nueva W7.0) | verde |
| **Total Fase 6** | **441** | — |
| **Total con W7.0** | **481** | — |

Goldens: `metricas_1v1_9.json` (SHA W0), `reporte_auditoria_9.json` (9.68,
472/472, 248 parches, 133/149), `az_*` CSV (0 bytes), transcripts (cuerpo
idéntico).

---

## 16 · Cómo validar (sin modificar nada)

```bash
cd /Users/matiasbay/Documents/Obsidian/sots-dev/simulador/nuevo_sim_carbon

# Suites
node test_sots_system.js
node test_rt_carbon.js
node test_az.js
node test_system_rules.js
node test_transcripts.js
node test_spec_usuario.js
node test_nuevos_fixes.js
node test_carbon.js
node test_ttrpg_metricas.js

# Auditoría
node auditar_9.js

# BO-TPE (usa caché; no re-simula si la clave coincide)
node optim/eval_worker.js   # servidor JSONL por stdin/stdout
python3 optim/bo_tpe_50.py --fresh
node optim/test_bo50.js

# Invariantes de Fase 7
tar -xOf /var/folders/dd/tfh4gv650tq6nqpmxxnstz_40000gn/T/opencode/pre_fase7_carbon_w0.tar.gz \
  nuevo_sim_carbon/systems/_interface.js | cmp - systems/_interface.js
```

Snapshots de rollback disponibles:

| Fase | Snapshot |
| --- | --- |
| 0 | `pre_refactor_carbon_fase0.tar.gz` |
| 4 | `pre_refactor_carbon_fase4_w0.tar.gz` |
| 5 | `pre_refactor_carbon_fase5_w0.tar.gz` |
| 6 | `pre_refactor_carbon_fase6_w0.tar.gz` |
| 7 | `pre_fase7_carbon_w0.tar.gz` (`e82e0848ef6b600d6954509d3389d11e71085cbb7b9816b1f1aaebfcf2c86412`) |

---

## 17 · Pendientes y deudas registradas

1. **Fase 3 sin documento propio.** Existe por referencia de Fase 4; conviene
   una nota retroactiva si se necesita trazabilidad completa.
2. **ECE de W7.2 = 0.0758 > 0.05.** La pérdida agregada es buena y las cotas se
   cumplen, pero el freeze estricto de ECE no. Deuda de calibración.
3. **`bo50_best` no generaliza.** Optimizado con `cazador`; al aplicarlo al
   roster el `z50` medio cae ~3.3 niveles. No promover a default sin reajuste
   multiclase.
4. **Drift previo en CSV versionados.** Los `az_*.csv` del 15-nov no reproducen
   el código del 19-nov; el golden válido es la salida W0. No se sobrescribieron.
5. **`docs/07` conserva el header Tormenta 2/6/6/2.** Es literal del documento
   de clase; el canon y la implementación usan 2/6/6/4. No “corregir” el literal
   sin decisión editorial.
6. **POD ya no es atributo.** Cualquier script externo que espere `atrs.POD`
   debe usar `pj.poder`/`podDeAnima`; el motor ignora y borra POD entrante.
7. **124º runtime:** 133/149 unidades con runtime vivo. Las 16 restantes siguen
   sin cobertura de ejecución (informativo, no bloqueante).

---

## 18 · Cronología del log

| Fecha | Ola | Hecho |
| --- | --- | --- |
| 2026-11-18 | Fase 0-1 | Snapshot, baseline 9.68, extracción `core/rng`, `core/dice`, `transcripts/sink` |
| 2026-11-18 | Fase 2 | 163 contratos en 8 manifiestos; checkpoints hasta 163/163 |
| 2026-11-19 | Fase 4 | `systems/sots/` (24 archivos), overlay 85 L, 18 checks |
| 2026-11-19 | Fase 5 | `az/` (3 módulos), CLIs 53/60 L, CSV byte a byte |
| 2026-11-22 | Fase 6 | `core/motor_runtime` 5.067 L, fachada 64 L, `_interface` + 4 stubs, 441 checks |
| 2026-11-23 | W7.0 | `_ttrpg_interface`, adaptador TTRPG, métricas, Sobol, 40 checks |
| 2026-11-23 | W7.1 | Progresión z1-20, `az/generador_az.js`, CRN + PAVA |
| 2026-11-23 | W7.2 | BO-TPE 50, `val_loss 0.090126`, cotas cumplidas |
| 2026-11-23 | W7.3 (contraste) | Lectura multiclase 9/10 clases × Ánima 0/4/10; no se adopta BO como default |

---

*Fin del log. Documento solo de registro: no modifica código, datos, goldens ni
artefactos de simulación.*
