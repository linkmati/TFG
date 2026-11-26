# HANDOFF — SOTS Simulador (TFG)

**Fecha:** 2026-11-11
**Destinatario:** orquestador
**Repo SOTS:** `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/`
**Doc TFG:** https://docs.google.com/document/d/1kTHUYb_cJ_wfYfHwHBkDvqQiKXJi8d2tN7BwojphtXs/edit?tab=t.0

---

## 1. Objetivo TFG

**Del corpus a la contribución.** El vacío ya está medido: GAP-4 = 0, GAP-5 = 0 (real), Void3 = 4.511; 7.177 (r = 1.100), β1 = 11 (max 0.884). Sobre ese vacío se construye el pipeline:

1. Representación (HP, Guard, Actions).
2. Métricas: Brier, ECE, MAE + Sobol.
3. AZ* (enemigo compuesto).
4. BO-TPE (200 iteraciones, seed 42).
5. MAP-Elites (grid 10x10).

Documento vivo: [Google Doc TFG](https://docs.google.com/document/d/1kTHUYb_cJ_wfYfHwHBkDvqQiKXJi8d2tN7BwojphtXs/edit?tab=t.0).

---

## 2. Scope de sistemas

| Sistema | Rol |
|---|---|
| D&D 5e | Corpus comparativo |
| PF2e | Corpus comparativo |
| Draw Steel | Corpus comparativo |
| Nimble | Corpus comparativo |
| **SOTS (propio)** | Sistema cuantitativo del TFG |

PbtA queda **fuera** del cuantitativo (no entra en el pipeline ni en las métricas).

---

## 3. Repo SOTS

Ruta: `/Users/matiasbay/Documents/Obsidian/sots-dev/simulador/`

| Fichero | Función |
|---|---|
| `datos.js` | Datos del sistema (Tormenta, kits, resistencias, enemigos) |
| `motor.js` | Motor genérico de simulación |
| `test-sim.js` | Tests base del motor |
| `test-anima.js` | Tests de Ánima (progresión 0–9) |
| `test-tormenta.js` | Tests de Tormenta |
| `test-generico.js` | Tests del motor genérico / dispatch |
| `scriptVarAZ.js` | Variación de AZ (ranking) |
| `calibracion-dano.js` | Calibración de daño v3 |
| `calibracion-diagonal.js` | Calibración de la diagonal X1–X9 |

### Reglas núcleo

- Pool de d6, éxito 4–6 (defensa de Tormenta: AGL 3+).
- Economía: AP + AS + reacción ≈ 3 AP.
- AG con defensa 20.
- Recursos: PS / AG / RC.
- Estados a 6 (umbral 9); **Expuesto** como estado clave de la espiral.
- Tiers de RC: 1 / 3 / 6.

---

## 4. Subsistemas

### 4.1 Tormenta

- Statline `2/6/6/2`; `ps 200+8`, `ag 120+5`, `rc 12+2`.
- 9 tipos de resistencia.
- Kit de 16 ítems, de Nativa a T3, **listo en `datos.js`**.

### 4.2 Ánima (single-class, 0–9)

- 1 punto por habilidad; ★ = 2 puntos.
- T2 a nivel 4; T3 a nivel 9.
- Stats: +8 PS / +5 AG.
- RC máximo 6/9/12 con regen +1/+2/+3; RC inicial 1/3 del máximo.
- Kit completo = 18 pts (cierra en 18; **fuera de scope**).
- Builds 0–9 definidas: `anima0`, `anima4`, `anima9` + intermedios.

### 4.3 Calibración de daño v3

- TEC por AZ.
- P(BAS/AGR/CRIT) frontal + espalda = 0.15.
- RES = `ceil(RS/9)`.
- Routing: PS 2/3, AG 1/3.
- Flag `danoMedio-v3`.
- Miss explícito.
- Reacciones con EV.

### 4.4 Diagonal (calibración)

Resultados actuales:

| Rango | Éxito |
|---|---|
| X1–X4 | 100% |
| X5 | 4.3% |
| X6 | 2% |
| X7–X9 | 0% |

Causa: espiral de Expuesto + muro PS/RS. **X7–X9 sin cerrar.**

### 4.5 Motor genérico

- Dispatch **por trigger**, sin `if` por clase.
- IA max-EV con reserva de RC 3/6.
  - Fulg: 1.29 / duelo.
  - Pararrayos: 0.22.
- AZ compuesto: `crearEnemigoMixto` + `azEfectivo` (media). Ranking base AZ3: Daño ≈ TEC > AG > PS.
- RC por daño: 1 RC por instancia con PS > 0, tope regen+2 (directoPS excluido).

Tests actuales: **sim 52 ok · anima 48 ok · tormenta 20 ok · generico 34 ok**.

---

## 5. Comandos

```bash
cd /Users/matiasbay/Documents/Obsidian/sots-dev/simulador && \
node test-sim.js && node test-anima.js && node test-tormenta.js && \
node test-generico.js && node calibracion-diagonal.js && node scriptVarAZ.js
```

---

## 6. Estado

| Área | Estado | Evidencia |
|---|---|---|
| Motor genérico | Estable | 154 tests verdes (52+48+20+34) |
| IA max-EV | Implementada | Fulg 1.29, Pararrayos 0.22 |
| Tormenta + kit | Listo en `datos.js` | Kit 16 ítems Nativa→T3 |
| Ánima 0–9 | Builds definidos | anima0/4/9 + intermedios |
| Calibración daño v3 | Aplicada | flag `danoMedio-v3` |
| RC por instancia | **Recién aplicado** | Ánima9 vs AZ3: 90% (n=200) / 92.5% (n=1000) |
| Diagonal X1–X4 | Cerrada | 100% |
| Diagonal X5–X6 | Parcial | 4.3% / 2% |
| Diagonal X7–X9 | **Abierta** | 0% |
| Doc TFG §2.2 | **Desactualizado** | Falta motor genérico + IA utilidad |

---

## 7. Pendiente

1. **A1–A6 como filas** (estructura de resultados).
2. **Sobol real** (sustituir aproximación).
3. **Brier / ECE / MAE piloto**.
4. **Cerrar X7–X9**: penetración T3 o recorte PS/RS en AZ7–9.
5. **Actualizar Doc §2.2** con motor genérico + IA de utilidad.

---

## 8. Reglas para el orquestador

- **No reescribir el motor.** Solo cambios mínimos vía trigger o datos.
- **Tests siempre verdes** antes de dar algo por terminado.
- **No tocar** `HANDOFF_TOPIC_SEARCH.md` ni `MEMORY_TOPIC_SEARCH.md`.
- El espejo TFG vive en `memory.md`.
- Cambios de balance se validan con `calibracion-dano.js` + `calibracion-diagonal.js`, no a ojo.
