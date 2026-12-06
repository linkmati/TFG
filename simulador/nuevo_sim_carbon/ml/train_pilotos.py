#!/usr/bin/env python3
"""
ml/train_pilotos.py — Entrena 1 micro-modelo PPO por clase (Ánima 0..9 × grupos mixtos 3/4/5 PJ)
y exporta los pesos del Actor en Float32 Base64 a `ml/pesos/<clase>.json` (~45 KB/clase).

Uso:
  python3 ml/train_pilotos.py                  # entrena las 10 clases en paralelo
  python3 ml/train_pilotos.py --clases=guardian,futurista --iters=120
"""
import argparse
import base64
import concurrent.futures
import copy
import itertools
import json
import math
import os
import random
import subprocess
import sys
import time
from datetime import datetime, timezone

import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F

SIM_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ML_DIR = os.path.dirname(os.path.abspath(__file__))
PESOS_DIR = os.path.join(ML_DIR, "pesos")
WORKER_JS = os.path.join(ML_DIR, "rl_worker.js")

# Wave 3: 15 clases jugables SOTS 0.14 (10 base + Fénix, Arquitecto, Tejedor,
# Múltiple y Psiónico). OBS_DIM se lee siempre del worker (`info["obs_dim"]`).
ALL_CLASES = [
    "cazador", "destructor", "guardian", "cronomante", "futurista",
    "chaman", "segador", "aberrante", "velocista", "tormenta",
    "fenix", "arquitecto", "tejedor", "multiple", "psionico",
]
OBS_DIM_FALLBACK = 72

# Suite de validación multi-Ánima (1, 5, 9) × multi-formato bajo reglas canónicas:
#   - SUM(PJs) = SUM(Enemigos) exacto (incluyendo AZ fraccionales 0.25/0.5/0.75 en hordas)
#   - TEC = TEC_AZ correspondiente
#   - Bosses 4v1 con AnimaPJ = AZboss (PS mitad AZ, +100% stats/EE en pares, +1 turno en impares)
#   - Áreas con 5 geometrías canónicas (75/65/50/50/40%, mín 2)
VAL_BUCKETS = [
    # (tag, anima, nA, nB, az, modo, n_seeds, mixed, extra)
    # Presión +1/+2/+3 AZ en validación para que haya contraste real Heurística vs ML
    # Regla canónica (2026-11-26): TODO combate con >1 PJ (nA > 1) es EXCLUSIVAMENTE mixto salvo petición explícita.
    # Suite de validación EXCLUSIVAMENTE en grupos mixtos de 3, 4 y 5 PJ (cero 1v1, cero 2vX).
    ("A1_3v3",       1, 3, 3,  1, "max",   18, True, {}),
    ("A1_4v4",       1, 4, 4,  2, "max",   18, True, {}),
    ("A1_5v5",       1, 5, 5,  1, "max",   18, True, {}),
    ("A1_4v6",       1, 4, 6,  0.75, "medio", 16, True, {"sumBudget": 6}),
    ("A5_3v3",       5, 3, 3,  5, "max",   16, True, {}),
    ("A5_3v6",       5, 3, 6,  2.5, "medio", 16, True, {"sumBudget": 15}),
    ("A5_3v2",       5, 3, 2,  8, "medio", 16, True, {"sumBudget": 16}),
    ("A5_4v4",       5, 4, 4,  7, "max",   24, True, {}),
    ("A5_4v4_mixta", 5, 4, 4,  5, "max",   12, True, {"mixta": True, "sumBudget": 20}),
    ("A5_4v4_3ol",   5, 4, 4,  5, "max",   12, True, {"oleadas3": True, "descansoCorto": True, "sumBudget": 20}),
    ("A5_4v6",       5, 4, 6,  4, "medio", 16, True, {"sumBudget": 26}),
    ("A5_4v8",       5, 4, 8,  3, "medio", 16, True, {"sumBudget": 28}),
    ("A5_4v2",       5, 4, 2, 12, "medio", 16, True, {"sumBudget": 24}),
    ("A5_5v5",       5, 5, 5,  5, "max",   16, True, {}),
    ("A5_5v8",       5, 5, 8,  3.5, "medio", 16, True, {"sumBudget": 30}),
    ("A5_5v3",       5, 5, 3,  9, "medio", 16, True, {"sumBudget": 27}),
    ("A5_4v1_boss",  5, 4, 1,  8, "medio", 16, True, {"boss": True}),
    ("A9_3v3",       9, 3, 3,  9, "max",   16, True, {}),
    ("A9_4v4",       9, 4, 4, 11, "max",   24, True, {}),
    ("A9_4v4_mixta", 9, 4, 4,  9, "max",   12, True, {"mixta": True, "sumBudget": 36}),
    ("A9_4v4_3ol",   9, 4, 4,  9, "max",   12, True, {"oleadas3": True, "descansoCorto": True, "sumBudget": 36}),
    ("A9_4v6",       9, 4, 6,  7, "medio", 16, True, {"sumBudget": 44}),
    ("A9_4v8",       9, 4, 8,  6, "medio", 16, True, {"sumBudget": 46}),
    ("A9_4v2",       9, 4, 2, 19, "medio", 16, True, {"sumBudget": 38}),
    ("A9_5v5",       9, 5, 5,  9, "max",   16, True, {}),
    ("A9_5v8",       9, 5, 8,  6, "medio", 16, True, {"sumBudget": 45}),
    ("A9_5v3",       9, 5, 3, 15, "medio", 16, True, {"sumBudget": 45}),
    ("A9_5v1_boss",  9, 5, 1, 12, "medio", 16, True, {"boss": True}),
]


ARQS = ["Vanguardia", "Duelista", "Estratega"]


def _pick_ally_arqs(rng, n_allies):
    return [rng.choice(ARQS) for _ in range(n_allies)]


def _pick_allies(rng, clase, n_allies):
    pool = [c for c in ALL_CLASES if c != clase]
    return rng.sample(pool, min(n_allies, len(pool)))


def build_val_episodes(clase, seed_base=700000):
    eps = []
    s = seed_base
    vrng = random.Random(seed_base + 1337)
    for tag, anima, nA, nB, az, modo, cnt, mixed, extra in VAL_BUCKETS:
        for k in range(cnt):
            ep = {
                "tag": tag, "anima": anima, "nA": nA, "nB": nB,
                "az": az, "modo": modo, "seed": s,
                "arq": ARQS[k % len(ARQS)],
            }
            ep.update(extra)
            if extra.get("boss"):
                ep["bossKit"] = True
            # Validación canónica 50/50: episodios no-jefe alternan Singular
            # (1 oleada) y 2-Oleadas sin descanso (k impar); jefes = 1 combate.
            # `oleadas3` corre las 3 oleadas completas: nunca encadena 2-wave.
            ep["chain"] = ((not bool(extra.get("boss")))
                           and (not bool(extra.get("oleadas3")))
                           and (k % 2 == 1))
            if mixed and nA > 1:
                ep["allies"] = _pick_allies(vrng, clase, nA - 1)
                ep["allyArqs"] = _pick_ally_arqs(vrng, len(ep["allies"]))
            eps.append(ep)
            s += 1
    return eps


def sample_train_episodes(rng, clase, batch_eps, seed_start, extra_az=0):
    """Curriculum multi-formato canónico: SOLO grupos mixtos de 3, 4 o 5 PJ (cero 1v1, cero 2vX).

    Mezcla proporcional ~35% std/horde, ~15% elite, ~18% jefe verdadero,
    ~16% escuadrón mixto y ~16% resistencia de 3 oleadas, con SUM=SUM y AZ
    fraccional en hordas. Arquetipos RC rotados por episodio (PJ y aliados).
    """
    animas_pool = [0, 1, 1, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9]
    # Regla canónica (2026-11-26): TODO combate con >1 PJ (nA > 1) exclusivamente mixto.
    fmts_std_horde = [
        (3, 3), (4, 4), (5, 5),
        (3, 6), (4, 6), (4, 8), (5, 8), (5, 10),
    ]
    fmts_elite = [(3, 2), (4, 2), (5, 3)]
    fmts_boss = [(3, 1), (4, 1), (5, 1)]
    fmts_mixta = [(4, 4), (5, 5)]
    fmts_oleadas3 = [(4, 4), (3, 3)]
    eps = []
    for i in range(batch_eps):
        anima = rng.choice(animas_pool)
        # Proporciones balanceadas: 35% std/horde, 15% elite, 18% jefe,
        # 16% escuadrón mixto, 16% resistencia de 3 oleadas.
        u = rng.random()
        if u < 0.35:
            kind = "std_horde"
            nA, nB = rng.choice(fmts_std_horde)
            kind = "horde" if nB > nA else "std"
        elif u < 0.50:
            kind = "elite"
            nA, nB = rng.choice(fmts_elite)
        elif u < 0.68:
            kind = "boss"
            nA, nB = rng.choice(fmts_boss)
        elif u < 0.84:
            kind = "mixta"
            nA, nB = rng.choice(fmts_mixta)
        else:
            kind = "oleadas3"
            nA, nB = rng.choice(fmts_oleadas3)
        base_a = max(1, anima)
        modo = "max" if rng.random() < 0.70 else "medio"
        ep = {
            "anima": anima, "nA": nA, "nB": nB,
            "az": base_a, "modo": modo, "seed": seed_start + i,
            "arq": rng.choice(ARQS),
            # Distribución canónica 50/50: no-jefes alternan Singular (i par) y
            # 2-Oleadas sin descanso (i impar, mitades de AZ); jefes = 1 combate.
            "chain": (kind not in ("boss", "oleadas3")) and (i % 2 == 1),
        }
        if kind == "boss":
            jitter = rng.choice([0, 1, 2, 3, 4])
            ep["az"] = max(1, min(20, base_a + extra_az + jitter))
            ep["boss"] = True
            ep["bossKit"] = True
        elif kind == "mixta":
            # Escuadrón mixto: 50% singular / 50% cadena de 2 oleadas.
            ep["mixta"] = True
            ep["sumBudget"] = max(1, anima) * nA
            ep["az"] = base_a
        elif kind == "oleadas3":
            # Resistencia de 3 oleadas: corre las 3 completas (sin chain 2-wave).
            ep["oleadas3"] = True
            ep["descansoCorto"] = True
            ep["sumBudget"] = max(1, anima) * nA
            ep["az"] = base_a
            ep["chain"] = False
        elif kind == "horde":
            eff_a = base_a + extra_az + rng.choice([0, 0.5, 1, 2])
            budget = max(nB * 0.25, eff_a * nA)
            ep["sumBudget"] = budget
            ep["az"] = max(0.25, budget / nB)
        elif kind == "elite":
            eff_a = base_a + extra_az + rng.choice([0, 1, 2])
            budget = min(20 * nB, eff_a * nA)
            ep["sumBudget"] = budget
            ep["az"] = max(1, min(20, round(budget / nB)))
        else:
            jitter = rng.choice([0, 1, 1, 2, 2])
            ep["az"] = max(1, min(20, base_a + extra_az + jitter))
        if nA > 1:
            ep["allies"] = _pick_allies(rng, clase, nA - 1)
            ep["allyArqs"] = _pick_ally_arqs(rng, len(ep["allies"]))
            ep["allyML"] = (rng.random() < 0.5)
        eps.append(ep)
    return eps


# ─────────────────────────────────────────────────────────────────────────────
# Wave 4 — Joint Co-Training (PPO 72-dim + 4 factorized Softmax Bandits)
# ─────────────────────────────────────────────────────────────────────────────

class SoftmaxBandit:
    """EMA Softmax Bandit ligero (tau=0.08, alpha=0.08) sobre un factor atómico.

    `mask` permite enmascarar brazos ilegales (p. ej. pesos que exceden la
    Carga disponible) sin cambiar el tamaño del vector EMA.
    """

    def __init__(self, n_arms, tau=0.08, alpha=0.08, init=0.5):
        self.ema = [float(init)] * max(1, int(n_arms))
        self.tau = float(tau)
        self.alpha = float(alpha)

    def probs(self, mask=None):
        idxs = [i for i in range(len(self.ema)) if mask is None or mask[i]]
        if not idxs:
            return [1.0 / len(self.ema)] * len(self.ema)
        m = max(self.ema[i] for i in idxs)
        probs = [0.0] * len(self.ema)
        s = 0.0
        for i in idxs:
            probs[i] = math.exp((self.ema[i] - m) / max(1e-6, self.tau))
            s += probs[i]
        if s <= 0:
            return [1.0 / len(self.ema)] * len(self.ema)
        return [p / s for p in probs]

    def sample(self, rng, mask=None):
        p = self.probs(mask)
        u = rng.random()
        acc = 0.0
        last = None
        for i, pi in enumerate(p):
            if pi <= 0:
                continue
            acc += pi
            last = i
            if u <= acc:
                return i
        return last if last is not None else 0

    def update(self, idx, score):
        if idx is None:
            return
        self.ema[idx] = (1.0 - self.alpha) * self.ema[idx] + self.alpha * float(score)

    def top(self, k=2, mask=None):
        idxs = [i for i in range(len(self.ema)) if mask is None or mask[i]]
        return sorted(idxs, key=lambda i: -self.ema[i])[:max(1, k)]

    def argmax(self, mask=None):
        idxs = [i for i in range(len(self.ema)) if mask is None or mask[i]]
        if not idxs:
            return 0
        return max(idxs, key=lambda i: (self.ema[i], -i))


def _spread_obj(stat_order, anima):
    """Convierte un orden de 9 picks a la inversión exacta de Ánima `anima`."""
    a = max(0, min(9, int(anima or 0)))
    out = {"ps": 0, "ag": 0, "rs": 0, "rc": 0}
    for k in (stat_order or [])[:a]:
        if k in out:
            out[k] += 1
    return out


# ─────────────────────────────────────────────────────────────────────────────
# Wave 5 — Espacio de diseño ATÓMICO + decodificadores 100% SOTS-legales
#   Sin presets: cualquier build se compone de arquetipo, atributo secundario,
#   pesos libres de Armadura/Escudo/Arma (Carga), 14 tipos de arma, grados
#   (gBas, gAgr, gCrit), tipo de daño, 9 puntos de Ánima y habilidades.
# ─────────────────────────────────────────────────────────────────────────────

FOCO_ARMS = ["bas", "agr", "crit", "bal", "bas_agr", "bas_crit", "agr_crit"]
PESOS_VALIDOS = [0, 1, 3, 6, 9]
ANIMA_STATS = ["ps", "ag", "rs", "rc"]
HABS_ALPHA = 0.08


def _grados_por_peso(design, peso):
    gp = design.get("gradosPorPeso") or {}
    v = gp.get(str(int(peso)), gp.get(int(peso)))
    if v is not None:
        return int(v)
    return {0: 0, 1: 6, 3: 7, 6: 9, 9: 12}.get(int(peso), 0)


def _grados_aleatorios(peso, design, rng):
    """Composición entera de (gBas, gAgr, gCrit) para un peso de arma."""
    peso = int(peso)
    if peso <= 0:
        return None
    total = _grados_por_peso(design, peso)
    g = [1, 1, 1]
    rem = max(0, total - 3)
    while rem > 0:
        cand = [i for i in range(3) if g[i] < 6]
        if not cand:
            break
        i = rng.choice(cand)
        g[i] += 1
        rem -= 1
    return g


def _decodificar_grados(foco, peso, design, rng=None, perturb=False, base=None):
    """Decodifica un foco simplex a un triple legal y, opcionalmente, perturba."""
    peso = int(peso)
    if peso <= 0:
        return None
    total = _grados_por_peso(design, peso)
    if (base is not None and len(base) == 3 and sum(int(x) for x in base) == total
            and all(1 <= int(x) <= 6 for x in base)):
        g = [int(x) for x in base]
    else:
        target = {
            "bas": (3, 0, 0), "agr": (0, 3, 0), "crit": (0, 0, 3),
            "bal": (1, 1, 1), "bas_agr": (2, 1, 0),
            "bas_crit": (2, 0, 1), "agr_crit": (0, 2, 1),
        }.get(foco, (1, 1, 1))
        g = [1, 1, 1]
        rem = max(0, total - 3)
        while rem > 0:
            cand = [i for i in range(3) if g[i] < 6]
            if not cand:
                break
            i = max(cand, key=lambda k: (target[k] / float(g[k]) if target[k] > 0 else 0.0, -k))
            g[i] += 1
            rem -= 1
    if perturb and rng is not None:
        for _ in range(1 + int(rng.random() * 3)):
            i, j = rng.randrange(3), rng.randrange(3)
            if i == j or g[i] >= 6 or g[j] <= 1:
                continue
            g[i] += 1
            g[j] -= 1
    return [int(x) for x in g]


def _validar_progresivo(order, habs_meta):
    """Espejo del resolver del motor: el orden debe ser legal en Ánima 1..9."""
    meta = {h["id"]: h for h in habs_meta}
    for a in range(1, 10):
        cuenta = {}
        coste = pts1 = pts2 = 0
        for hid in order:
            h = meta.get(hid)
            if not h:
                return False
            cat = int(h.get("cat", 1) or 1)
            prev = cuenta.get(hid, 0)
            if prev > 0 and not h.get("repetible"):
                return False
            c = 1 if prev > 0 else int(h.get("coste", 1) or 1)
            if coste + c > a:
                break
            if cat == 2 and (a < 4 or pts1 < 3):
                return False
            if cat == 3 and not (a >= 9 and (pts1 + pts2) >= 8):
                return False
            cuenta[hid] = prev + 1
            coste += c
            if cat == 1:
                pts1 += c
            elif cat == 2:
                pts2 += c
    return True


def _decodificar_habilidades(scores_by_id, habs_meta):
    """Compra determinista y 100% legal (gates T1/T2/T3, 9 pts, repetible).

    Construye una secuencia progresiva: cualquier prefijo comprado en Ánima
    `a` respeta los gates del manual y el presupuesto de esa Ánima.
    """
    meta = {h["id"]: h for h in habs_meta}
    ids = list(meta.keys())
    purchased, cuenta = [], {}
    coste_total = pts_t1 = pts_t2 = 0
    while coste_total < 9:
        cands = []
        for hid in ids:
            h = meta[hid]
            cat = int(h.get("cat", 1) or 1)
            prev = cuenta.get(hid, 0)
            if prev > 0 and not h.get("repetible"):
                continue
            if cat == 2 and pts_t1 < 3:
                continue
            if cat == 3 and (pts_t1 + pts_t2) < 8:
                continue
            c = 1 if prev > 0 else int(h.get("coste", 1) or 1)
            if coste_total + c > 9:
                continue
            cands.append((float(scores_by_id.get(hid, 0.0)), hid, c, cat))
        if not cands:
            break
        cands.sort(key=lambda x: (-x[0], x[1]))
        _, hid, c, cat = cands[0]
        cuenta[hid] = cuenta.get(hid, 0) + 1
        coste_total += c
        if cat == 1:
            pts_t1 += c
        elif cat == 2:
            pts_t2 += c
        purchased.append(hid)
    if _validar_progresivo(purchased, habs_meta):
        return purchased
    # Fallback determinista: T1 baratas primero; nunca debería ejecutarse.
    order = []
    for h in sorted(habs_meta, key=lambda x: (int(x.get("cat", 1) or 1), int(x.get("coste", 1) or 1), x["id"])):
        order.append(h["id"])
        if len(order) >= 9:
            break
    return order


def _actualizar_equipo_genoma(gen):
    """Recompone `equipoLibre`/`kitEquipo` desde las coordenadas atómicas."""
    w = int(gen.get("armaPeso") or 0)
    grados = gen.get("grados")
    if w <= 0:
        grados = None
        tipo_arma, tipo_dano = "marcial", "contundente"
    else:
        grados = [int(x) for x in (grados or [])]
        tipo_arma = gen.get("tipoArma") or "precisa_cac"
        tipo_dano = gen.get("tipoDano") or "contundente"
    gen["grados"] = grados
    gen["tipoArma"] = tipo_arma
    gen["tipoDano"] = tipo_dano
    gtxt = "".join(str(x) for x in (grados or [])) or "0"
    eq_id = "libre_ff_a%de%dw%d_%s_%s" % (
        int(gen.get("armaduraPeso") or 0), int(gen.get("escudoPeso") or 0),
        w, tipo_arma, gtxt,
    )
    gen["kitEquipo"] = eq_id
    gen["equipoLibre"] = {
        "id": eq_id,
        "armaduraPeso": int(gen.get("armaduraPeso") or 0),
        "escudoPeso": int(gen.get("escudoPeso") or 0),
        "arma": {
            "peso": w,
            "grados": grados,
            "tipoArma": tipo_arma,
            "tipoDano": tipo_dano,
        },
    }
    return gen


def _genoma_a_build(gen):
    inv = {"ps": 0, "ag": 0, "rs": 0, "rc": 0}
    for s in list(gen.get("statOrder") or [])[:9]:
        if s in inv:
            inv[s] += 1
    return {
        "score": 0.0,
        "kitEquipo": gen["kitEquipo"],
        "equipoLibre": copy.deepcopy(gen["equipoLibre"]),
        "arquetipo": gen["arquetipo"],
        "atrSecundario": gen["atrSecundario"],
        "animaInv": inv,
        "statOrder": list(gen["statOrder"])[:9],
        "abilityOrder": list(gen["abilityOrder"]),
        "freeform": True,
        "halving_s1_n": 16,
        "halving_s2_n": 6,
    }


def _aplicar_genoma(eps, gen):
    """Inyecta un genoma libre (CRN: sólo cambia el build, no las semillas)."""
    eq = gen["equipoLibre"]
    for ep in eps:
        ep["equipoLibre"] = eq
        ep["kitEquipo"] = gen["kitEquipo"]
        ep["arq"] = gen["arquetipo"]
        ep["atrSecundario"] = gen["atrSecundario"]
        ep["animaInv"] = _spread_obj(gen["statOrder"], ep.get("anima", 0))
        ep["habilidadesAnima"] = list(gen["abilityOrder"])


def _evaluar_genoma(worker, clase, weights, eps_base, gen):
    eps = [dict(ep) for ep in eps_base]
    _aplicar_genoma(eps, gen)
    ev = worker.call({
        "cmd": "rollout", "clase": clase, "weights": weights,
        "episodes": eps, "greedy": True, "collect": False,
    })
    return ev["wins"] / max(1, ev["n"])


def _evaluar_genoma_scores(worker, clase, weights, eps_base, gen):
    """Evalúa un genoma y devuelve `(mean_score, ep_scores)` con CRN exacto."""
    eps = [dict(ep) for ep in eps_base]
    _aplicar_genoma(eps, gen)
    ev = worker.call({
        "cmd": "rollout", "clase": clase, "weights": weights,
        "episodes": eps, "greedy": True, "collect": False,
    })
    mean_score = ev["wins"] / max(1, ev["n"])
    scores = list(ev.get("ep_scores") or [])
    return mean_score, scores


def _crear_bandits(design):
    return {
        "arq": SoftmaxBandit(3),
        "atr": SoftmaxBandit(6),
        "w_peso": SoftmaxBandit(5),
        "a_peso": SoftmaxBandit(5),
        "e_peso": SoftmaxBandit(5),
        "w_tipo": SoftmaxBandit(max(1, len(design.get("tiposArma") or []))),
        "w_foco": SoftmaxBandit(7),
        "w_dano": SoftmaxBandit(3),
        "anima": [SoftmaxBandit(4) for _ in range(9)],
        "habs_ema": {h["id"]: 0.5 for h in (design.get("habilidadesComprables") or [])},
    }


def _mask_pesos(design, usado=0):
    maxc = int(design.get("maxCargaA1") or 8)
    return [p + usado <= maxc for p in PESOS_VALIDOS]


def _muestrear_genoma(rng, design, bandits, modo="bandit", perturb=False):
    """Muestrea un genoma atómico (uniforme o Softmax) con máscaras de Carga."""
    pesos = [int(x) for x in (design.get("pesosValidos") or PESOS_VALIDOS)]
    arqs = list(design.get("arquetipos") or ARQS)
    atrs_all = list(design.get("atrsSecundarios") or ["FUE", "AGI", "CON", "VOL", "MEN", "CAR"])
    tipos = list(design.get("tiposArma") or [])
    danos = list(design.get("tiposDano") or ["cortante", "contundente", "perforante"])
    habs = list(design.get("habilidadesComprables") or [])
    cel = design.get("statCelestial")
    atr_mask = [a != cel for a in atrs_all]

    if modo == "bandit":
        arq_i = bandits["arq"].sample(rng)
        atr_i = bandits["atr"].sample(rng, atr_mask)
        w_i = bandits["w_peso"].sample(rng, _mask_pesos(design, 0))
        w = pesos[w_i]
        a_i = bandits["a_peso"].sample(rng, _mask_pesos(design, w))
        a = pesos[a_i]
        e_i = bandits["e_peso"].sample(rng, _mask_pesos(design, w + a))
        e = pesos[e_i]
        tipo_i = bandits["w_tipo"].sample(rng)
        foco_i = bandits["w_foco"].sample(rng)
        dano_i = bandits["w_dano"].sample(rng)
        anima_idx = [b.sample(rng) for b in bandits["anima"]]
        habs_scores = dict(bandits["habs_ema"])
        for hid in habs_scores:
            habs_scores[hid] += rng.random() * 1e-6
    else:
        arq_i = rng.randrange(len(arqs))
        valid_atr = [i for i, m in enumerate(atr_mask) if m] or list(range(len(atrs_all)))
        atr_i = rng.choice(valid_atr)
        valid_w = [i for i, m in enumerate(_mask_pesos(design, 0)) if m]
        w_i = rng.choice(valid_w)
        w = pesos[w_i]
        valid_a = [i for i, m in enumerate(_mask_pesos(design, w)) if m]
        a_i = rng.choice(valid_a)
        a = pesos[a_i]
        valid_e = [i for i, m in enumerate(_mask_pesos(design, w + a)) if m]
        e_i = rng.choice(valid_e)
        e = pesos[e_i]
        tipo_i = rng.randrange(max(1, len(tipos)))
        foco_i = rng.randrange(len(FOCO_ARMS))
        dano_i = rng.randrange(len(danos))
        anima_idx = [rng.randrange(4) for _ in range(9)]
        habs_scores = {h["id"]: rng.random() for h in habs}

    tipo = tipos[tipo_i] if tipos else "precisa_cac"
    foco = FOCO_ARMS[foco_i]
    if w <= 0:
        grados = None
        tipo = "marcial"
        dano = "contundente"
    else:
        grados = (_decodificar_grados(foco, w, design, rng=rng, perturb=perturb)
                  if modo == "bandit" else _grados_aleatorios(w, design, rng))
        dano = danos[dano_i] if danos else "contundente"
    gen = {
        "armaduraPeso": a,
        "escudoPeso": e,
        "armaPeso": w,
        "grados": grados,
        "tipoArma": tipo,
        "tipoDano": dano,
        "arquetipo": arqs[arq_i],
        "atrSecundario": atrs_all[atr_i],
        "statOrder": [ANIMA_STATS[i] for i in anima_idx],
        "abilityOrder": _decodificar_habilidades(habs_scores, habs),
        "foco": foco,
    }
    _actualizar_equipo_genoma(gen)
    sel = {
        "arq": arq_i, "atr": atr_i, "w_peso": w_i, "a_peso": a_i,
        "e_peso": e_i, "w_tipo": tipo_i, "w_foco": foco_i,
        "w_dano": dano_i, "anima": anima_idx,
    }
    return gen, sel


def _actualizar_bandits(bandits, sel, score, ability_order):
    for k in ("arq", "atr", "w_peso", "a_peso", "e_peso", "w_tipo", "w_foco", "w_dano"):
        bandits[k].update(sel.get(k), score)
    for i, idx in enumerate(sel.get("anima") or []):
        bandits["anima"][i].update(idx, score)
    ema = bandits["habs_ema"]
    for hid in dict.fromkeys(ability_order or []):
        if hid in ema:
            ema[hid] = (1.0 - HABS_ALPHA) * ema[hid] + HABS_ALPHA * float(score)


def _genoma_greedy(design, bandits):
    pesos = [int(x) for x in (design.get("pesosValidos") or PESOS_VALIDOS)]
    arqs = list(design.get("arquetipos") or ARQS)
    atrs_all = list(design.get("atrsSecundarios") or ["FUE", "AGI", "CON", "VOL", "MEN", "CAR"])
    tipos = list(design.get("tiposArma") or [])
    danos = list(design.get("tiposDano") or ["cortante", "contundente", "perforante"])
    habs = list(design.get("habilidadesComprables") or [])
    cel = design.get("statCelestial")
    atr_mask = [a != cel for a in atrs_all]
    arq_i = bandits["arq"].argmax()
    atr_i = bandits["atr"].argmax(atr_mask)
    w_i = bandits["w_peso"].argmax(_mask_pesos(design, 0))
    w = pesos[w_i]
    a_i = bandits["a_peso"].argmax(_mask_pesos(design, w))
    a = pesos[a_i]
    e_i = bandits["e_peso"].argmax(_mask_pesos(design, w + a))
    e = pesos[e_i]
    tipo_i = bandits["w_tipo"].argmax()
    foco_i = bandits["w_foco"].argmax()
    dano_i = bandits["w_dano"].argmax()
    anima_idx = [b.argmax() for b in bandits["anima"]]
    scores = dict(bandits["habs_ema"])
    gen = {
        "armaduraPeso": a, "escudoPeso": e, "armaPeso": w,
        "grados": _decodificar_grados(FOCO_ARMS[foco_i], w, design) if w > 0 else None,
        "tipoArma": (tipos[tipo_i] if tipos else "precisa_cac") if w > 0 else "marcial",
        "tipoDano": (danos[dano_i] if danos else "contundente") if w > 0 else "contundente",
        "arquetipo": arqs[arq_i],
        "atrSecundario": atrs_all[atr_i],
        "statOrder": [ANIMA_STATS[i] for i in anima_idx],
        "abilityOrder": _decodificar_habilidades(scores, habs),
        "foco": FOCO_ARMS[foco_i],
    }
    return _actualizar_equipo_genoma(gen)


def _genoma_clave(gen):
    return (
        int(gen["armaduraPeso"]), int(gen["escudoPeso"]), int(gen["armaPeso"]),
        tuple(gen.get("grados") or []), gen["tipoArma"], gen["tipoDano"],
        gen["arquetipo"], gen["atrSecundario"],
        tuple(gen["statOrder"]), tuple(gen["abilityOrder"]),
    )


def _mutar_genoma(rng, gen, design, k):
    """Muta coordenadas atómicas para cubrir TODO el espacio (Stage 1)."""
    pesos = [int(x) for x in (design.get("pesosValidos") or PESOS_VALIDOS)]
    maxc = int(design.get("maxCargaA1") or 8)
    arqs = list(design.get("arquetipos") or ARQS)
    atrs_all = list(design.get("atrsSecundarios") or ["FUE", "AGI", "CON", "VOL", "MEN", "CAR"])
    tipos = list(design.get("tiposArma") or [])
    habs = list(design.get("habilidadesComprables") or [])
    cel = design.get("statCelestial")
    valid_atrs = [a for a in atrs_all if a != cel] or atrs_all

    if k % 3 == 0:
        valid_w = [p for p in pesos if p <= maxc]
        gen["armaPeso"] = valid_w[k % len(valid_w)]
        rest = maxc - gen["armaPeso"]
        valid_a = [p for p in pesos if p <= rest]
        gen["armaduraPeso"] = valid_a[k % len(valid_a)]
        rest2 = rest - gen["armaduraPeso"]
        valid_e = [p for p in pesos if p <= rest2]
        gen["escudoPeso"] = valid_e[(k // 2) % len(valid_e)]
        gen["grados"] = _grados_aleatorios(gen["armaPeso"], design, rng)
    elif k % 3 == 1:
        for dim in ("armaduraPeso", "escudoPeso"):
            for p in reversed(pesos):
                cand = int(gen["armaduraPeso"]) + int(gen["escudoPeso"]) + int(gen["armaPeso"]) \
                    - int(gen[dim]) + p
                if p != int(gen[dim]) and cand <= maxc:
                    gen[dim] = p
                    break
    else:
        gen["armaPeso"] = rng.choice([p for p in pesos if p <= maxc])
        if int(gen["armaduraPeso"]) + int(gen["escudoPeso"]) + int(gen["armaPeso"]) > maxc:
            gen["armaduraPeso"] = 0
            gen["escudoPeso"] = 0
        gen["grados"] = _grados_aleatorios(gen["armaPeso"], design, rng)

    if int(gen["armaPeso"]) <= 0:
        gen["grados"] = None
        gen["tipoArma"] = "marcial"
        gen["tipoDano"] = "contundente"
    else:
        if k % 2 == 0 and tipos:
            gen["tipoArma"] = tipos[k % len(tipos)]
        if k % 4 == 3:
            gen["tipoDano"] = rng.choice(["cortante", "contundente", "perforante"])
    gen["arquetipo"] = arqs[k % len(arqs)]
    gen["atrSecundario"] = valid_atrs[k % len(valid_atrs)]
    if k % 2 == 0:
        gen["statOrder"] = [ANIMA_STATS[(k + i) % 4] for i in range(9)]
    else:
        gen["statOrder"] = [rng.choice(ANIMA_STATS) for _ in range(9)]
    if k % 2 == 1:
        gen["abilityOrder"] = _decodificar_habilidades(
            {h["id"]: rng.random() for h in habs}, habs)
    return _actualizar_equipo_genoma(gen)


def _genomas_diversos(design, bandits, n, seed):
    rng = random.Random(seed)
    out = [_genoma_greedy(design, bandits)]
    vistos = {_genoma_clave(out[0])}
    intentos = 0
    while len(out) < n and intentos < 400:
        k = len(out)
        intentos += 1
        if k <= 1 or rng.random() < 0.5:
            gen = copy.deepcopy(out[0])
        else:
            gen = copy.deepcopy(rng.choice(out))
        gen = _mutar_genoma(rng, gen, design, k + intentos)
        key = _genoma_clave(gen)
        if key in vistos:
            continue
        if (int(gen["armaduraPeso"]) + int(gen["escudoPeso"]) + int(gen["armaPeso"])
                > int(design.get("maxCargaA1") or 8)):
            continue
        vistos.add(key)
        out.append(gen)
    return out


def _genomas_validacion(design, bandits, n, seed=0xBEEF):
    return _genomas_diversos(design, bandits, n, seed)


def _vecinos_pesos(gen, design):
    pesos = [int(x) for x in (design.get("pesosValidos") or PESOS_VALIDOS)]
    maxc = int(design.get("maxCargaA1") or 8)
    base = (int(gen["armaduraPeso"]), int(gen["escudoPeso"]), int(gen["armaPeso"]))
    out, seen = [], set()
    for dim in range(3):
        for p in pesos:
            t = list(base)
            if p == t[dim]:
                continue
            t[dim] = p
            key = tuple(t)
            if key in seen or sum(t) > maxc:
                continue
            seen.add(key)
            out.append(key)
    return out


def _extraer_build_conjunto_freeform(worker, clase, weights, eps_base_s1, eps_base_s2,
                                     design, bandits, batch_eps=256, seed=0, extra_az=0,
                                     heldout_req=240):
    """2-Stage CRN Successive Halving + Full Atomic Coordinate-Descent Polish
    + Block-Move Polish + Held-Out CRN Confirmation Gate."""
    cands = _genomas_diversos(design, bandits, 16, seed=0x5EED)
    stage1 = []
    for idx, gen in enumerate(cands):
        sc = _evaluar_genoma(worker, clase, weights, eps_base_s1, gen)
        stage1.append((sc, idx, gen))
    stage1.sort(key=lambda x: (-x[0], x[1]))
    finalistas = stage1[:6]
    stage2 = []
    for _, idx, gen in finalistas:
        sc = _evaluar_genoma(worker, clase, weights, eps_base_s2, gen)
        stage2.append((sc, idx, gen))
    stage2.sort(key=lambda x: (-x[0], x[1]))
    best_sc, _, best = stage2[0]
    best = copy.deepcopy(best)
    pre_polish_top3 = [stage2[i][2] for i in range(min(3, len(stage2)))]

    def probar(gen):
        nonlocal best_sc, best
        sc = _evaluar_genoma(worker, clase, weights, eps_base_s2, gen)
        if sc > best_sc:
            best_sc, best = sc, copy.deepcopy(gen)
        return sc

    # 1) Arquetipo (3).
    for arq in design.get("arquetipos") or ARQS:
        if arq == best["arquetipo"]:
            continue
        cand = copy.deepcopy(best)
        cand["arquetipo"] = arq
        probar(cand)
    # 2) Pesos de equipo (Armadura/Escudo/Arma) dentro de maxCargaA1.
    for a, e, w in _vecinos_pesos(best, design):
        cand = copy.deepcopy(best)
        cand["armaduraPeso"], cand["escudoPeso"], cand["armaPeso"] = a, e, w
        if w != best["armaPeso"]:
            cand["grados"] = _decodificar_grados(cand["foco"], w, design)
        _actualizar_equipo_genoma(cand)
        probar(cand)
    # 3) Tipo de arma (14 de Armas.md) si el arma pesa > 0.
    if best["armaPeso"] > 0:
        for tipo in design.get("tiposArma") or []:
            if tipo == best["tipoArma"]:
                continue
            cand = copy.deepcopy(best)
            cand["tipoArma"] = tipo
            _actualizar_equipo_genoma(cand)
            probar(cand)
    # 4) Grados: hill-climb de transferencias (+1, -1) en los 6 pares ordenados.
    if best["armaPeso"] > 0:
        for _pasada in range(3):
            mejorado = False
            for i in range(3):
                for j in range(3):
                    if i == j:
                        continue
                    g = [int(x) for x in best["grados"]]
                    if g[i] >= 6 or g[j] <= 1:
                        continue
                    g[i] += 1
                    g[j] -= 1
                    cand = copy.deepcopy(best)
                    cand["grados"] = g
                    _actualizar_equipo_genoma(cand)
                    antes = best_sc
                    if probar(cand) > antes:
                        mejorado = True
            if not mejorado:
                break
    # 5) Tipo de daño (3).
    for dano in design.get("tiposDano") or ["cortante", "contundente", "perforante"]:
        if dano == best["tipoDano"]:
            continue
        cand = copy.deepcopy(best)
        cand["tipoDano"] = dano
        _actualizar_equipo_genoma(cand)
        probar(cand)
    # 6) Puntos de Ánima individuales: 9 slots × 4 stats.
    for i in range(9):
        for st in ANIMA_STATS:
            if st == best["statOrder"][i]:
                continue
            cand = copy.deepcopy(best)
            cand["statOrder"][i] = st
            probar(cand)
    # 7) Atributo secundario (6) con ligero desempate (-0.002) sobre MEN/CAR
    #    no celestiales para evitar empates de ruido sin prohibirlos si ganan.
    cel_atr = design.get("statCelestial")
    def _penal_atr(a):
        if a == "CAR" and cel_atr != "CAR":
            return 0.002
        if a == "MEN" and cel_atr != "MEN":
            return 0.002
        return 0.0
    best_eff = best_sc - _penal_atr(best["atrSecundario"])
    for atr in design.get("atrsSecundarios") or []:
        if atr == best["atrSecundario"]:
            continue
        cand = copy.deepcopy(best)
        cand["atrSecundario"] = atr
        sc = _evaluar_genoma(worker, clase, weights, eps_base_s2, cand)
        eff = sc - _penal_atr(atr)
        if eff > best_eff:
            best, best_sc, best_eff = cand, sc, eff
    # 8) Habilidades: promueve los top-5 runner-up y re-decodifica legalmente.
    habs = list(design.get("habilidadesComprables") or [])
    ema = bandits["habs_ema"]
    actuales = set(best["abilityOrder"])
    runner = sorted([h["id"] for h in habs if h["id"] not in actuales],
                    key=lambda hid: -float(ema.get(hid, 0.0)))[:5]
    for hid in runner:
        scores = dict(ema)
        mx = max(scores.values()) if scores else 0.0
        scores[hid] = mx + 1.0
        cand = copy.deepcopy(best)
        cand["abilityOrder"] = _decodificar_habilidades(scores, habs)
        probar(cand)

    # ── Stage 3b: Block-Move Polish sobre el MISMO CRN de `eps_base_s2` ──
    # 9) ±3 RC en un solo salto: cruza el breakpoint universal de regeneración
    #    de RC (%3) sin quedar atrapado en los mínimos locales intermedios.
    rc_slots = [i for i, st in enumerate(best["statOrder"]) if st == "rc"]
    if len(rc_slots) <= 6:
        cand = copy.deepcopy(best)
        n_conv = 0
        for i in range(9):
            if cand["statOrder"][i] != "rc" and n_conv < 3:
                cand["statOrder"][i] = "rc"
                n_conv += 1
        if n_conv == 3:
            probar(cand)
    if len(rc_slots) >= 3:
        for st in ("ps", "ag", "rs"):
            cand = copy.deepcopy(best)
            for i in rc_slots[:3]:
                cand["statOrder"][i] = st
            probar(cand)

    maxc = int(design.get("maxCargaA1") or 8)
    pesos_validos = set(int(p) for p in (design.get("pesosValidos") or PESOS_VALIDOS))

    def _aplicar_pesos_block(cand, a, e, w, ref):
        cand["armaduraPeso"], cand["escudoPeso"], cand["armaPeso"] = int(a), int(e), int(w)
        if int(w) <= 0:
            cand["grados"] = None
        elif int(w) != int(ref["armaPeso"]) or not cand.get("grados"):
            foco = cand.get("foco") or FOCO_ARMS[bandits["w_foco"].argmax()]
            cand["grados"] = _decodificar_grados(foco, int(w), design)
        _actualizar_equipo_genoma(cand)

    # 10) Saltos de Carga que aterrizan en cada régimen 3/2/1 AA.
    triples_aa = [
        (0, 0, 1), (1, 0, 0), (0, 1, 0), (0, 0, 0),                       # 3 AA (<=1)
        (1, 0, 3), (3, 0, 1), (0, 1, 3), (1, 3, 0),                       # 2 AA (<= maxc//2)
        (6, 1, 1), (1, 1, 6), (0, 3, 6), (1, 3, 9), (3, 0, 9), (1, 9, 1),  # 1 AA (heavy)
    ]
    vistos_aa = set()
    for a, e, w in triples_aa:
        if (a + e + w) > maxc:
            continue
        if a not in pesos_validos or e not in pesos_validos or w not in pesos_validos:
            continue
        if (a, e, w) in vistos_aa:
            continue
        vistos_aa.add((a, e, w))
        cand = copy.deepcopy(best)
        _aplicar_pesos_block(cand, a, e, w, best)
        probar(cand)

    # 11) Resamples pareados (w_peso × grados_foco): ajusta Armadura/Escudo
    #     mínimamente para permanecer <= maxCargaA1.
    pares_wf = [(1, "bas"), (3, "agr"), (6, "crit"), (9, "bal"),
                (3, "bas"), (6, "agr")]
    vistos_wf = set()
    def _snap_peso(val, lim):
        cands = [p for p in pesos_validos if p <= min(val, lim)]
        return max(cands) if cands else 0
    for w, foco in pares_wf:
        if w > maxc or w not in pesos_validos:
            continue
        a = _snap_peso(int(best["armaduraPeso"]), maxc - w)
        e = _snap_peso(int(best["escudoPeso"]), maxc - w - a)
        key = (a, e, w, foco)
        if key in vistos_wf:
            continue
        vistos_wf.add(key)
        cand = copy.deepcopy(best)
        cand["armaduraPeso"], cand["escudoPeso"], cand["armaPeso"] = a, e, w
        cand["grados"] = _decodificar_grados(foco, w, design)
        _actualizar_equipo_genoma(cand)
        probar(cand)

    # ── Held-Out CRN Confirmation Gate: elimina el winner's curse del polish ──
    # Set nuevo jamás visto (offset de semilla disjunto de val_eps, s1 y s2).
    pol_s2_sc = best_sc
    # `--heldout` manda en runs largos (batch >= 64); en smokes pequeños
    # (batch 16/32) se acota al tamaño del batch para no frenar.
    if int(batch_eps) >= 64:
        heldout_n = max(24, int(heldout_req))
    else:
        heldout_n = max(24, min(int(heldout_req), int(batch_eps)))
    heldout_seed = int(seed) * 100000 + 777777
    eval_eps_heldout = sample_train_episodes(
        random.Random(heldout_seed), clase, heldout_n, heldout_seed,
        extra_az=extra_az,
    )
    ref_gen, ref_mean, ref_scores = None, -1.0, []
    for gen in pre_polish_top3:
        m, scores = _evaluar_genoma_scores(worker, clase, weights, eval_eps_heldout, gen)
        if ref_gen is None or m > ref_mean:
            ref_gen, ref_mean, ref_scores = gen, m, scores
    pol_mean, pol_scores = _evaluar_genoma_scores(
        worker, clase, weights, eval_eps_heldout, best)
    mean_diff = 0.0
    se_diff = 0.0
    if ref_scores and pol_scores and len(pol_scores) == len(ref_scores):
        diffs = [float(p) - float(r) for p, r in zip(pol_scores, ref_scores)]
        mean_diff = sum(diffs) / len(diffs)
        var_diff = (sum((d - mean_diff) ** 2 for d in diffs)
                    / max(1, len(diffs) * (len(diffs) - 1)))
        se_diff = math.sqrt(max(0.0, var_diff))
    accepted = bool(mean_diff > 0 and (se_diff == 0 or (mean_diff - 1.0 * se_diff) > 0))
    if accepted:
        final_heldout_mean = pol_mean
    else:
        best = copy.deepcopy(ref_gen)
        final_heldout_mean = ref_mean

    out = _genoma_a_build(best)
    out["score"] = round(final_heldout_mean, 4)
    out["polish_s2_score"] = round(pol_s2_sc, 4)
    out["heldout_n"] = len(eval_eps_heldout)
    out["heldout_accepted_polish"] = bool(accepted)
    out["heldout_delta"] = round(mean_diff, 4)
    out["heldout_se"] = round(se_diff, 4)
    out["halving_s1_n"] = 16
    out["halving_s2_n"] = 6
    return out


class ActorCritic(nn.Module):
    def __init__(self, obs_dim, n_act, h1=64, h2=64):
        super().__init__()
        self.obs_dim = obs_dim
        self.h1 = h1
        self.h2 = h2
        self.n_act = n_act
        self.a1 = nn.Linear(obs_dim, h1)
        self.a2 = nn.Linear(h1, h2)
        self.a3 = nn.Linear(h2, n_act)
        self.c1 = nn.Linear(obs_dim, h1)
        self.c2 = nn.Linear(h1, h2)
        self.c3 = nn.Linear(h2, 1)
        for layer, gain in [
            (self.a1, math.sqrt(2)), (self.a2, math.sqrt(2)), (self.a3, 0.05),
            (self.c1, math.sqrt(2)), (self.c2, math.sqrt(2)), (self.c3, 1.0),
        ]:
            nn.init.orthogonal_(layer.weight, gain=gain)
            nn.init.zeros_(layer.bias)

    def actor_logits(self, x):
        z = torch.tanh(self.a1(x))
        z = torch.tanh(self.a2(z))
        return self.a3(z)

    def value(self, x):
        z = torch.tanh(self.c1(x))
        z = torch.tanh(self.c2(z))
        return self.c3(z).squeeze(-1)

    def export_actor_b64(self):
        def enc(t):
            arr = np.ascontiguousarray(t.detach().cpu().numpy().astype(np.float32))
            return base64.b64encode(arr.tobytes()).decode("ascii")
        return {
            "obs_dim": self.obs_dim, "h1": self.h1, "h2": self.h2, "n_act": self.n_act,
            "w1": enc(self.a1.weight), "b1": enc(self.a1.bias),
            "w2": enc(self.a2.weight), "b2": enc(self.a2.bias),
            "w3": enc(self.a3.weight), "b3": enc(self.a3.bias),
        }


class NodeWorker:
    def __init__(self):
        self.proc = subprocess.Popen(
            ["node", WORKER_JS],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            text=True, bufsize=1, cwd=SIM_DIR,
        )

    def call(self, payload):
        self.proc.stdin.write(json.dumps(payload) + "\n")
        self.proc.stdin.flush()
        line = self.proc.stdout.readline()
        if not line:
            err = self.proc.stderr.read()
            raise RuntimeError(f"Worker died: {err}")
        res = json.loads(line)
        if not res.get("ok"):
            raise RuntimeError(f"Worker error: {res.get('error')}")
        return res

    def close(self):
        try:
            self.proc.stdin.close()
            self.proc.wait(timeout=3)
        except Exception:
            self.proc.kill()


def train_class(args_tuple):
    (clase, iters, batch_eps, seed, h1, h2, bc_epochs, force_overwrite,
     cotrain, habs_mode, pesos_dir, g_req, heldout_req, s1_eps, s2_eps, val_every) = args_tuple
    val_every = max(1, int(val_every or 10))
    torch.set_num_threads(1)
    torch.manual_seed(seed)
    np.random.seed(seed)
    py_rng = random.Random(seed)
    pesos_dir = pesos_dir or PESOS_DIR
    t0 = time.time()

    worker = NodeWorker()
    try:
        info = worker.call({"cmd": "info", "clase": clase})
        # OBS_DIM dinámico desde el worker (72 con equipo libre/Carga de Wave 4;
        # soporta artefactos antiguos de 66/56/48 dims sin romper).
        obs_dim = int(info.get("obs_dim") or OBS_DIM_FALLBACK)
        n_act = info["n_act"]
        actions = info["actions"]

        # ── Joint Co-Training: espacio atómico + bandits libres ─────────────
        design = None
        bandits = None
        if cotrain:
            design = worker.call({"cmd": "design_space", "clase": clase})
            if not design.get("habilidadesComprables"):
                raise RuntimeError(f"{clase}: design_space sin habilidadesComprables")
            bandits = _crear_bandits(design)

        val_eps = build_val_episodes(clase, 700000)
        # En --cotrain, val_eps se decora de forma determinista con builds
        # libres del espacio atómico (progressive unlock + diversidad). Así
        # base_wr, prev_wr y best_wr miden sobre la MISMA distribución free-form.
        # Sin --cotrain, val_eps queda 100% intacto.
        if cotrain and design:
            gens_val = _genomas_validacion(design, bandits, 24)
            for i, ep in enumerate(val_eps):
                _aplicar_genoma([ep], gens_val[i % len(gens_val)])
        base_res = worker.call({"cmd": "eval_baseline", "clase": clase, "episodes": val_eps})
        base_wr = base_res["wins"] / max(1, base_res["n"])

        # Benchmark del modelo anterior: mismo `val_eps`, misma política greedy.
        # `wins` ya acumula Chain Score exacto en el worker.
        prev_wr = None
        prev_path = os.path.join(pesos_dir, f"{clase}.json")
        if os.path.exists(prev_path):
            try:
                with open(prev_path, "r", encoding="utf-8") as f:
                    prev_art = json.load(f)
                prev_weights = dict(prev_art.get("weights") or {})
                prev_weights.update({
                    "obs_dim": prev_art["obs_dim"],
                    "h1": prev_art["h1"],
                    "h2": prev_art["h2"],
                    "n_act": prev_art["n_act"],
                })
                ev_prev = worker.call({
                    "cmd": "rollout", "clase": clase, "weights": prev_weights,
                    "episodes": val_eps, "greedy": True, "collect": False,
                })
                prev_wr = ev_prev["wins"] / max(1, ev_prev["n"])
            except Exception as e:
                print(f"  {clase:11s} | [PREV SKIP] {e}", flush=True)
                prev_wr = None

        # En cadenas el `extra_az` solo se sube si la heurística ya domina
        # (>=85%), para entrenar en la dificultad canónica real.
        extra_az = 1 if base_wr >= 0.85 else 0
        net = ActorCritic(obs_dim, n_act, h1=h1, h2=h2)
        opt = torch.optim.Adam(net.parameters(), lr=2.5e-3, eps=1e-5)

        best_wr = -1.0
        hist_wr = []
        best_weights = net.export_actor_b64()
        best_per_tag = {}
        best_top_acts = []
        best_iter = 0
        best_reac = (0, 0)

        # Fase 0: BC warm-start desactivado por defecto en grupos mixtos 3/4/5 PJ
        # (en grupos mixtos base_wr > 0.64 en todas las clases por aporte de aliados,
        # anclando el PPO a decisiones heurísticas subóptimas; usar --bc-epochs > 0 si se desea).
        bc_epochs = int(bc_epochs)
        bc_data = {"acts": []}
        if bc_epochs > 0:
            bc_eps = sample_train_episodes(py_rng, clase, 180, seed * 77777, extra_az=extra_az)
            bc_data = worker.call({
                "cmd": "collect_heur",
                "clase": clase,
                "episodes": bc_eps,
                "gamma": 0.97,
            })
        if bc_epochs > 0 and len(bc_data.get("acts", [])) >= 64:
            bc_obs = torch.tensor(bc_data["obs"], dtype=torch.float32)
            bc_mask = torch.tensor(bc_data["masks"], dtype=torch.bool)
            bc_act = torch.tensor(bc_data["acts"], dtype=torch.long)
            bc_ret = torch.tensor(bc_data["rets"], dtype=torch.float32)
            n_bc = len(bc_act)
            mb_bc = min(512, n_bc)
            opt_bc = torch.optim.Adam(net.parameters(), lr=5e-4, eps=1e-5)
            for _ in range(bc_epochs):
                perm = torch.randperm(n_bc)
                for start in range(0, n_bc, mb_bc):
                    idx = perm[start:start + mb_bc]
                    logits = net.actor_logits(bc_obs[idx]).masked_fill(~bc_mask[idx], -1e9)
                    bc_loss = F.cross_entropy(logits, bc_act[idx])
                    v_loss = F.mse_loss(net.value(bc_obs[idx]), bc_ret[idx])
                    loss = bc_loss + 0.5 * v_loss
                    opt_bc.zero_grad()
                    loss.backward()
                    nn.utils.clip_grad_norm_(net.parameters(), 0.5)
                    opt_bc.step()
            w0 = net.export_actor_b64()
            ev0 = worker.call({
                "cmd": "rollout", "clase": clase, "weights": w0,
                "episodes": val_eps, "greedy": True, "collect": False,
            })
            wr0 = ev0["wins"] / max(1, ev0["n"])
            best_wr = wr0
            best_weights = w0
            best_per_tag = ev0["per_tag"]
            best_iter = 0
            best_reac = (ev0.get("reac_used", 0), ev0.get("reac_total", 0))
            tot_a0 = max(1, sum(ev0["act_counts"]))
            best_top_acts = sorted(
                [(actions[i], round(ev0["act_counts"][i] / tot_a0, 4))
                 for i in range(n_act) if ev0["act_counts"][i] > 0],
                key=lambda x: -x[1],
            )[:6]

        gamma = 0.97
        gae_lambda = 0.95
        genomes_per_iter = 0
        lr_hi = 9.0e-4 if bc_epochs > 0 else 1.5e-3
        for it in range(1, iters + 1):
            frac = 1.0 - (it - 1) / max(1, iters)
            lr = 1.5e-4 + (lr_hi - 1.5e-4) * (0.5 * (1 + math.cos(math.pi * (1 - frac))))
            ent_coef = 0.002 + (0.020 - 0.002) * frac
            for pg in opt.param_groups:
                pg["lr"] = lr

            train_eps = sample_train_episodes(py_rng, clase, batch_eps, seed * 100000 + it * 1000, extra_az=extra_az)

            # ── Joint Co-Training: fase 1 = Domain Randomization uniforme
            #    (35% de las iters); fase 2 = 70% Softmax Bandit atómico +
            #    30% exploración uniforme (65% restante).
            # Mini-batch de genomas: G genomas distintos × chunk de episodios
            # dentro de la MISMA rollout (batch=256, --genomas 16 → 16×16;
            # --genomas 64 → 64×4). G se limita para dejar >=4 eps por genoma.
            chunk_gens = []
            if cotrain and design:
                n_train = len(train_eps)
                # `--g` genomas distintos por iter, con >=8 eps por genoma:
                # batch 512 + g 32 → 32×16; g 64 → 64×8.
                G = min(g_req, max(1, n_train // 8))
                genomes_per_iter = G
                fase1_end = max(1, int(math.ceil(0.35 * iters)))
                for g in range(G):
                    start = (n_train * g) // G
                    end = (n_train * (g + 1)) // G
                    if start >= end:
                        continue
                    if it <= fase1_end:
                        gen_g, sel_g = _muestrear_genoma(py_rng, design, bandits, "uniform")
                    elif py_rng.random() < 0.70:
                        gen_g, sel_g = _muestrear_genoma(py_rng, design, bandits, "bandit",
                                                         perturb=True)
                    else:
                        gen_g, sel_g = _muestrear_genoma(py_rng, design, bandits, "uniform")
                    _aplicar_genoma(train_eps[start:end], gen_g)
                    chunk_gens.append((start, end, gen_g, sel_g))

            w_payload = net.export_actor_b64()
            roll = worker.call({
                "cmd": "rollout",
                "clase": clase,
                "weights": w_payload,
                "episodes": train_eps,
                "greedy": False,
                "collect": True,
                "gamma": gamma,
                "rng_seed": seed * 997 + it * 31,
            })

            # EMA update de TODOS los bandits atómicos + habilidades presentes
            # en el abilityOrder decodificado (0 / 0.5 / 1.0 en cadenas).
            # Cada genoma del mini-batch se actualiza con el score medio de SU
            # chunk de episodios (ep_scores alineado 1:1 con train_eps).
            if cotrain and chunk_gens:
                ep_scores = roll.get("ep_scores")
                if isinstance(ep_scores, list) and len(ep_scores) == len(train_eps):
                    for start, end, gen_g, sel_g in chunk_gens:
                        seg = ep_scores[start:end]
                        chunk_score = sum(seg) / max(1, len(seg))
                        _actualizar_bandits(bandits, sel_g, chunk_score, gen_g["abilityOrder"])
                else:
                    ep_score = roll["wins"] / max(1, roll["n"])
                    for _, _, gen_g, sel_g in chunk_gens:
                        _actualizar_bandits(bandits, sel_g, ep_score, gen_g["abilityOrder"])

            n_steps = len(roll["acts"])
            if n_steps < 16:
                continue

            obs_t = torch.tensor(roll["obs"], dtype=torch.float32)
            mask_t = torch.tensor(roll["masks"], dtype=torch.bool)
            act_t = torch.tensor(roll["acts"], dtype=torch.long)
            old_logp_t = torch.tensor(roll["logps"], dtype=torch.float32)
            rews = roll["rews"]
            dones = roll["dones"]

            with torch.no_grad():
                vals_np = net.value(obs_t).cpu().numpy()
                adv_np = np.zeros(n_steps, dtype=np.float32)
                gae = 0.0
                for t in range(n_steps - 1, -1, -1):
                    non_term = 0.0 if dones[t] else 1.0
                    next_v = vals_np[t + 1] if (t + 1 < n_steps and non_term > 0.0) else 0.0
                    delta = rews[t] + gamma * next_v - vals_np[t]
                    gae = delta + gamma * gae_lambda * non_term * gae
                    adv_np[t] = gae
                ret_t = torch.tensor(adv_np + vals_np, dtype=torch.float32)
                adv = torch.tensor(adv_np, dtype=torch.float32)
                adv = (adv - adv.mean()) / (adv.std() + 1e-8)

            mb_size = min(512, n_steps)
            for _ in range(4):
                perm = torch.randperm(n_steps)
                for start in range(0, n_steps, mb_size):
                    idx = perm[start:start + mb_size]
                    logits = net.actor_logits(obs_t[idx])
                    logits = logits.masked_fill(~mask_t[idx], -1e9)
                    log_probs = F.log_softmax(logits, dim=-1)
                    probs = log_probs.exp()
                    new_logp = log_probs.gather(1, act_t[idx].unsqueeze(1)).squeeze(1)
                    entropy = -(probs * log_probs.clamp(min=-30)).sum(dim=-1).mean()

                    ratio = (new_logp - old_logp_t[idx]).exp()
                    a_mb = adv[idx]
                    surr1 = ratio * a_mb
                    surr2 = torch.clamp(ratio, 0.8, 1.2) * a_mb
                    actor_loss = -torch.min(surr1, surr2).mean()

                    v_pred = net.value(obs_t[idx])
                    critic_loss = F.mse_loss(v_pred, ret_t[idx])

                    loss = actor_loss + 0.5 * critic_loss - ent_coef * entropy
                    opt.zero_grad()
                    loss.backward()
                    nn.utils.clip_grad_norm_(net.parameters(), 0.5)
                    opt.step()

            if it % val_every == 0 or it == iters:
                w_cur = net.export_actor_b64()
                ev = worker.call({
                    "cmd": "rollout",
                    "clase": clase,
                    "weights": w_cur,
                    "episodes": val_eps,
                    "greedy": True,
                    "collect": False,
                })
                wr = ev["wins"] / max(1, ev["n"])
                if wr > best_wr:
                    best_wr = wr
                    best_weights = w_cur
                    best_per_tag = ev["per_tag"]
                    best_iter = it
                    best_reac = (ev.get("reac_used", 0), ev.get("reac_total", 0))
                    tot_a = max(1, sum(ev["act_counts"]))
                    best_top_acts = sorted(
                        [(actions[i], round(ev["act_counts"][i] / tot_a, 4))
                         for i in range(n_act) if ev["act_counts"][i] > 0],
                        key=lambda x: -x[1],
                    )[:6]
                hist_wr.append({
                    "it": it,
                    "wr": round(wr, 4),
                    "n": ev["n"],
                    "best_wr_so_far": round(best_wr, 4),
                })
                print(
                    f"[{clase}] it {it}/{iters} val_wr={wr:.4f} "
                    f"best={best_wr:.4f}@{best_iter} n={ev['n']}",
                    flush=True,
                )

        # ── Final Joint Build Extraction (solo --cotrain): evalúa con CRN los
        # top-8 tuples bajo la política final 66-dim y guarda el ganador.
        joint_build = None
        if cotrain and design and bandits is not None:
            # Wave 5: 2-stage CRN Successive Halving + Full Atomic Polish.
            # batch pequeño (p.ej. 16) → 16/16; batch >= 128 → 40/120.
            eval_eps_s1 = sample_train_episodes(
                random.Random(seed * 31337 + 7), clase,
                max(12, min(s1_eps, batch_eps)), seed * 100000 + 999999, extra_az=extra_az,
            )
            eval_eps_s2 = sample_train_episodes(
                random.Random(seed * 31337 + 11), clase,
                max(16, min(s2_eps, batch_eps)), seed * 100000 + 1500000, extra_az=extra_az,
            )
            joint_build = _extraer_build_conjunto_freeform(
                worker, clase, best_weights, eval_eps_s1, eval_eps_s2,
                design, bandits, batch_eps=batch_eps, seed=seed, extra_az=extra_az,
                heldout_req=heldout_req,
            )
            joint_build["genomes_per_iter"] = genomes_per_iter

        # Guardar pesos compactos en ml/pesos/<clase>.json
        # Guard de no-regresión: sin --force-overwrite solo se sobrescribe si
        # el modelo nuevo supera al que ya está en disco (mismo val_eps).
        os.makedirs(pesos_dir, exist_ok=True)
        out_path = os.path.join(pesos_dir, f"{clase}.json")
        write_ok = bool(force_overwrite or prev_wr is None or best_wr > prev_wr)
        artifact = {
            "version": 1,
            "clase": clase,
            "format": "f32_b64",
            "obs_dim": obs_dim,
            "h1": h1,
            "h2": h2,
            "n_act": n_act,
            "actions": actions,
            "trained_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "metrics": {
                "val_episodes": len(val_eps),
                "heuristica_wr": round(base_wr, 4),
                "ml_wr": round(best_wr, 4),
                "delta_pp": round((best_wr - base_wr) * 100, 2),
                "best_iter": best_iter,
                "iters": iters,
                "prev_ml_wr": round(prev_wr, 4) if prev_wr is not None else None,
                "kept_prev": not write_ok,
                "curriculum": "group_345_mixed_sing_oleada_50_50_v5",
                "reac_used": best_reac[0],
                "reac_total": best_reac[1],
                "top_actions": best_top_acts,
                "cotrain": joint_build,
                "per_bucket": {
                    k: {
                        "heur": round(base_res["per_tag"][k]["w"] / max(1, base_res["per_tag"][k]["n"]), 4),
                        "ml": round(best_per_tag[k]["w"] / max(1, best_per_tag[k]["n"]), 4),
                    }
                    for k in base_res["per_tag"]
                },
            },
            "weights": {
                "w1": best_weights["w1"], "b1": best_weights["b1"],
                "w2": best_weights["w2"], "b2": best_weights["b2"],
                "w3": best_weights["w3"], "b3": best_weights["b3"],
            },
        }
        if write_ok:
            with open(out_path, "w", encoding="utf-8") as f:
                json.dump(artifact, f, separators=(",", ":"))
        hist_path = os.path.join(pesos_dir, f"{clase}_hist.json")
        with open(hist_path, "w", encoding="utf-8") as f:
            json.dump(hist_wr, f, separators=(",", ":"))
        kb = os.path.getsize(out_path) / 1024.0 if os.path.exists(out_path) else 0.0
        elapsed = time.time() - t0
        return {
            "clase": clase, "heur_wr": base_wr, "ml_wr": best_wr,
            "prev_wr": prev_wr, "kept_prev": not write_ok,
            "delta_pp": (best_wr - base_wr) * 100, "best_iter": best_iter,
            "kb": kb, "sec": elapsed, "top_actions": best_top_acts,
            "per_bucket": artifact["metrics"]["per_bucket"],
            "cotrain": joint_build,
        }
    finally:
        worker.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--clases", default=",".join(ALL_CLASES))
    ap.add_argument("--iters", type=int, default=320)
    ap.add_argument("--batch", type=int, default=256)
    ap.add_argument("--g", "--genomas", dest="g", type=int, default=16,
                    help="Número de genomas distintos por iteración en --cotrain "
                         "(default: 16; ej. 32 o 64 con batch >= 512).")
    ap.add_argument("--heldout", type=int, default=240,
                    help="Número de episodios CRN held-out para confirmar el polish "
                         "(default: 240).")
    ap.add_argument("--s1-eps", type=int, default=40,
                    help="Episodios CRN base del Stage 1 del halving (default: 40).")
    ap.add_argument("--s2-eps", type=int, default=120,
                    help="Episodios CRN base del Stage 2 del halving (default: 120).")
    ap.add_argument("--val-every", type=int, default=10,
                    help="Frecuencia de validación en iteraciones (default: 10; ej. 25 en Colab).")
    ap.add_argument("--workers", type=int, default=5)
    ap.add_argument("--h1", type=int, default=96)
    ap.add_argument("--h2", type=int, default=96)
    ap.add_argument("--bc-epochs", type=int, default=0)
    ap.add_argument("--force-overwrite", action="store_true", default=False,
                    help="Sobrescribe ml/pesos/<clase>.json aunque el modelo previo sea mejor.")
    ap.add_argument("--cotrain", action="store_true", default=False,
                    help="Joint Co-Training: PPO 72-dim + 4 Softmax Bandits "
                         "(Equipo libre Carga-legal / Arquetipo / StatSpread / "
                         "AbilityOrder progresivo).")
    ap.add_argument("--save-builds", default=None,
                    help="Ruta JSON donde guardar los builds conjuntos ganadores (solo --cotrain).")
    ap.add_argument("--habs-mode", choices=["all", "progressive"], default=None,
                    help="Modo de desbloqueo de habilidades en --cotrain (default: progressive).")
    ap.add_argument("--pesos-dir", default=None,
                    help="Directorio de pesos/summary alternativo (default: ml/pesos).")
    args = ap.parse_args()

    classes_mode = "progressive" if args.cotrain else "all"
    habs_mode = args.habs_mode or classes_mode
    pesos_dir = os.path.abspath(args.pesos_dir) if args.pesos_dir else PESOS_DIR

    clases = [c.strip() for c in args.clases.split(",") if c.strip()]
    tasks = [(cl, args.iters, args.batch, 4200 + i * 131, args.h1, args.h2,
              args.bc_epochs, args.force_overwrite, args.cotrain, habs_mode, pesos_dir,
              max(1, args.g), max(24, args.heldout),
              max(1, args.s1_eps), max(1, args.s2_eps), max(1, args.val_every))
             for i, cl in enumerate(clases)]

    t_all = time.time()
    print(f"Entrenando {len(clases)} pilotos ML (grupos mixtos 3/4/5 PJ) | iters={args.iters}, batch={args.batch}, workers={args.workers}", flush=True)
    results = []
    with concurrent.futures.ProcessPoolExecutor(max_workers=min(args.workers, len(clases))) as ex:
        futs = [ex.submit(train_class, t) for t in tasks]
        for fut in concurrent.futures.as_completed(futs):
            res = fut.result()
            results.append(res)
            prev = res.get("prev_wr")
            prev_txt = f"{prev*100:5.1f}%" if prev is not None else "  n/a"
            kept_txt = " [KEPT PREV]" if res.get("kept_prev") else ""
            print(
                f"  {res['clase']:11s} | Val(300): Heur {res['heur_wr']*100:5.1f}% | "
                f"Prev {prev_txt} -> New {res['ml_wr']*100:5.1f}%{kept_txt} "
                f"({res['delta_pp']:+5.1f} pp) | iter={res['best_iter']:3d} | {res['kb']:4.1f} KB | {res['sec']:4.1f}s | top={res['top_actions'][:4]}",
                flush=True,
            )

    summary_path = os.path.join(pesos_dir, "_resumen_entrenamiento.json")
    merged = {}
    if os.path.exists(summary_path) and len(clases) < len(ALL_CLASES):
        try:
            for item in json.load(open(summary_path, "r", encoding="utf-8")):
                if isinstance(item, dict) and item.get("clase"):
                    merged[item["clase"]] = item
        except Exception:
            pass
    for item in results:
        merged[item["clase"]] = item
    ordered = [merged[c] for c in ALL_CLASES if c in merged]
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(ordered, f, indent=2)

    if args.cotrain and args.save_builds:
        sb_path = os.path.abspath(args.save_builds)
        os.makedirs(os.path.dirname(sb_path) or ".", exist_ok=True)
        builds = {}
        if os.path.exists(sb_path):
            try:
                prev = json.load(open(sb_path, "r", encoding="utf-8"))
                if isinstance(prev, dict):
                    builds.update(prev.get("clases", prev) or {})
            except Exception:
                pass
        for item in results:
            if item.get("cotrain"):
                builds[item["clase"]] = item["cotrain"]
        with open(sb_path, "w", encoding="utf-8") as f:
            json.dump({
                "version": 1,
                "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                "habs_mode": habs_mode,
                "clases": builds,
            }, f, indent=2)
        print(f"Builds conjuntos guardados en {sb_path}", flush=True)

    avg_h = sum(r["heur_wr"] for r in results) / len(results) * 100
    avg_m = sum(r["ml_wr"] for r in results) / len(results) * 100
    tot_kb = sum(r["kb"] for r in results)
    print(f"\nCOMPLETADO en {time.time()-t_all:.1f}s | Media global Val(300): Heur {avg_h:.1f}% -> ML {avg_m:.1f}% ({avg_m-avg_h:+.1f} pp) | Peso total: {tot_kb:.1f} KB", flush=True)


if __name__ == "__main__":
    main()
