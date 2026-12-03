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
    ("A5_4v6",       5, 4, 6,  4, "medio", 16, True, {"sumBudget": 26}),
    ("A5_4v8",       5, 4, 8,  3, "medio", 16, True, {"sumBudget": 28}),
    ("A5_4v2",       5, 4, 2, 12, "medio", 16, True, {"sumBudget": 24}),
    ("A5_5v5",       5, 5, 5,  5, "max",   16, True, {}),
    ("A5_5v8",       5, 5, 8,  3.5, "medio", 16, True, {"sumBudget": 30}),
    ("A5_5v3",       5, 5, 3,  9, "medio", 16, True, {"sumBudget": 27}),
    ("A5_4v1_boss",  5, 4, 1,  8, "medio", 16, True, {"boss": True}),
    ("A9_3v3",       9, 3, 3,  9, "max",   16, True, {}),
    ("A9_4v4",       9, 4, 4, 11, "max",   24, True, {}),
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
            # Validación canónica 50/50: episodios no-jefe alternan Singular
            # (1 oleada) y 2-Oleadas sin descanso (k impar); jefes = 1 combate.
            ep["chain"] = (not bool(extra.get("boss"))) and (k % 2 == 1)
            if mixed and nA > 1:
                ep["allies"] = _pick_allies(vrng, clase, nA - 1)
                ep["allyArqs"] = _pick_ally_arqs(vrng, len(ep["allies"]))
            eps.append(ep)
            s += 1
    return eps


def sample_train_episodes(rng, clase, batch_eps, seed_start, extra_az=0):
    """Curriculum multi-formato canónico: SOLO grupos mixtos de 3, 4 o 5 PJ (cero 1v1, cero 2vX).

    Mezcla 3v3/3v6/3v2, 4v4/4v6/4v8/4v2, 5v5/5v8/5v10/5v3 y jefes 3v1/4v1/5v1 con SUM=SUM
    y AZ fraccional en hordas. Arquetipos RC rotados por episodio (PJ y aliados).
    """
    animas_pool = [0, 1, 1, 3, 5, 5, 5, 6, 7, 9, 9, 9]
    # Regla canónica (2026-11-26): TODO combate con >1 PJ (nA > 1) exclusivamente mixto.
    fmts_pool = [
        (3, 3, True, "std"), (3, 6, True, "horde"), (3, 2, True, "elite"), (3, 1, True, "boss"),
        (4, 4, True, "std"), (4, 4, True, "std"), (4, 6, True, "horde"), (4, 8, True, "horde"),
        (4, 2, True, "elite"), (4, 1, True, "boss"),
        (5, 5, True, "std"), (5, 5, True, "std"), (5, 8, True, "horde"), (5, 10, True, "horde"),
        (5, 3, True, "elite"), (5, 1, True, "boss"),
    ]
    eps = []
    for i in range(batch_eps):
        anima = rng.choice(animas_pool)
        nA, nB, mixed, kind = rng.choice(fmts_pool)
        base_a = max(1, anima)
        modo = "max" if rng.random() < 0.70 else "medio"
        ep = {
            "anima": anima, "nA": nA, "nB": nB,
            "az": base_a, "modo": modo, "seed": seed_start + i,
            "arq": rng.choice(ARQS),
            # Distribución canónica 50/50: no-jefes alternan Singular (i par) y
            # 2-Oleadas sin descanso (i impar, mitades de AZ); jefes = 1 combate.
            "chain": (kind != "boss") and (i % 2 == 1),
        }
        if kind == "boss":
            jitter = rng.choice([0, 1, 2, 3, 4])
            ep["az"] = max(1, min(20, base_a + extra_az + jitter))
            ep["boss"] = True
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
        if mixed and nA > 1:
            ep["allies"] = _pick_allies(rng, clase, nA - 1)
            ep["allyArqs"] = _pick_ally_arqs(rng, len(ep["allies"]))
            ep["allyML"] = (rng.random() < 0.5)
        eps.append(ep)
    return eps


# ─────────────────────────────────────────────────────────────────────────────
# Wave 4 — Joint Co-Training (PPO 72-dim + 4 factorized Softmax Bandits)
# ─────────────────────────────────────────────────────────────────────────────

class SoftmaxBandit:
    """EMA Softmax Bandit ligero (tau=0.08, alpha=0.08) sobre un factor de build."""

    def __init__(self, n_arms, tau=0.08, alpha=0.08, init=0.5):
        self.ema = [float(init)] * max(1, int(n_arms))
        self.tau = float(tau)
        self.alpha = float(alpha)

    def probs(self):
        m = max(self.ema)
        ex = [math.exp((v - m) / max(1e-6, self.tau)) for v in self.ema]
        s = sum(ex)
        return [e / s for e in ex]

    def sample(self, rng):
        p = self.probs()
        u = rng.random()
        acc = 0.0
        for i, pi in enumerate(p):
            acc += pi
            if u <= acc:
                return i
        return len(p) - 1

    def update(self, idx, score):
        self.ema[idx] = (1.0 - self.alpha) * self.ema[idx] + self.alpha * float(score)

    def top(self, k=2):
        return sorted(range(len(self.ema)), key=lambda i: -self.ema[i])[:max(1, k)]


def _spread_obj(stat_order, anima):
    """Convierte un orden de 9 picks a la inversión exacta de Ánima `anima`."""
    a = max(0, min(9, int(anima or 0)))
    out = {"ps": 0, "ag": 0, "rs": 0, "rc": 0}
    for k in (stat_order or [])[:a]:
        if k in out:
            out[k] += 1
    return out


def _aplicar_build(eps, kit, arq, stat_order, ability_order, habs_mode):
    """Inyecta el build factorizado en todos los episodios del lote.

    Wave 4: `kit` puede ser (a) el id de un kit clásico o (b) un objeto
    `equipoLibre` Carga-legal de `class_candidates["equipos"]`. En (b) se
    envía el objeto completo y se fija `kitEquipo = equipo["id"]`.
    """
    es_equipo = isinstance(kit, dict)
    kit_id = kit.get("id") if es_equipo else kit
    for ep in eps:
        if es_equipo:
            ep["equipoLibre"] = kit
        else:
            ep.pop("equipoLibre", None)
        ep["kitEquipo"] = kit_id
        ep["arq"] = arq
        ep["animaInv"] = _spread_obj(stat_order, ep.get("anima", 0))
        # "progressive": array explícito de ids ⇒ gates 1 pt/Ánima, ★=2 por nivel.
        # "all": null ⇒ todas las habilidades que pasen el gate de tier.
        ep["habilidadesAnima"] = list(ability_order) if habs_mode == "progressive" else None


def _evaluar_build(worker, clase, weights, eps_base, kit, arq, stat_order, ability_order, habs_mode):
    # CRN: copia profunda del mismo lote de episodios (semillas idénticas).
    eps = [dict(ep) for ep in eps_base]
    _aplicar_build(eps, kit, arq, stat_order, ability_order, habs_mode)
    ev = worker.call({
        "cmd": "rollout", "clase": clase, "weights": weights,
        "episodes": eps, "greedy": True, "collect": False,
    })
    return ev["wins"] / max(1, ev["n"])


def _extraer_build_conjunto(worker, clase, weights, eps_base_s1, eps_base_s2, equipos,
                            arqs, spreads, ability_orders, bandits, habs_mode):
    """2-stage CRN Successive Halving + 1-round Coordinate-Descent Polish.

    Stage 1: top-16 tuples (top-3 por factor) sobre `eps_base_s1` (CRN compartido).
    Stage 2: top-6 tuples sobre `eps_base_s2` (CRN fresco compartido).
    Stage 3: pulido por coordenadas (equipo → arquetipo → statSpread → abilityOrder)
             sobre `eps_base_s2`; sólo se acepta una mejora estricta.
    """
    def eval_combo(eps_base, coords):
        return _evaluar_build(
            worker, clase, weights, eps_base,
            equipos[coords[0]], arqs[coords[1]], spreads[coords[2]],
            ability_orders[coords[3]], habs_mode,
        )

    # ── Stage 1: Successive Halving (top-3 por factor → 16 tuples) ────────
    topk = [b.top(3) for b in bandits]
    combos = list(itertools.product(*topk))
    combos.sort(key=lambda c: -sum(bandits[d].ema[c[d]] for d in range(4)))
    combos = combos[:16]
    if not combos:
        combos = [(0, 0, 0, 0)]
    stage1 = []
    for c in combos:
        stage1.append((eval_combo(eps_base_s1, c), list(c)))
    stage1.sort(key=lambda x: -x[0])
    finalistas = stage1[:6]

    # ── Stage 2: top-6 sobre episodios CRN frescos ─────────────────────────
    stage2 = []
    for _, c in finalistas:
        stage2.append((eval_combo(eps_base_s2, c), list(c)))
    stage2.sort(key=lambda x: -x[0])
    best_sc, best_c = stage2[0]
    best = list(best_c)

    # ── Stage 3: 1 ronda de Coordinate-Descent Polish sobre eps_base_s2 ────
    def probar(coords):
        nonlocal best_sc, best
        coords = list(coords)
        if coords == best:
            return
        sc = eval_combo(eps_base_s2, coords)
        if sc > best_sc:
            best_sc = sc
            best = coords

    # Factor 0 — equipo Carga-legal (top-6 bandit arms, sin repetir el actual).
    for i in bandits[0].top(6):
        probar([i, best[1], best[2], best[3]])
    # Factor 1 — TODOS los arquetipos restantes.
    for i in range(len(arqs)):
        if i != best[1]:
            probar([best[0], i, best[2], best[3]])
    # Factor 2 — top-6 statSpreads.
    for i in bandits[2].top(6):
        probar([best[0], best[1], i, best[3]])
    # Factor 3 — top-5 abilityOrders.
    for i in bandits[3].top(5):
        probar([best[0], best[1], best[2], i])

    eq = equipos[best[0]]
    eq_id = eq.get("id") if isinstance(eq, dict) else eq
    return {
        "score": round(best_sc, 4),
        "kitEquipo": eq_id,
        "equipoLibre": eq if isinstance(eq, dict) else None,
        "arquetipo": arqs[best[1]],
        "animaInv": _spread_obj(spreads[best[2]], 9),
        "statOrder": list(spreads[best[2]]),
        "abilityOrder": list(ability_orders[best[3]]),
        "halving_s1_n": len(combos),
        "halving_s2_n": len(finalistas),
    }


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
     cotrain, habs_mode, pesos_dir) = args_tuple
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

        # ── Joint Co-Training: candidatos + 4 bandits factorizados ──────────
        cotrain_arms = None
        bandits = None
        if cotrain:
            cand = worker.call({"cmd": "class_candidates", "clase": clase})
            # Wave 4: dimensión 0 = equipos libres Carga-legales (fallback a kits).
            equipos = cand.get("equipos") or cand.get("kits") or ["ml"]
            cotrain_arms = {
                "equipos": equipos,
                "arquetipos": cand["arquetipos"],
                "statSpreads": cand["statSpreads"],
                "abilityOrders": cand["abilityOrders"],
            }
            bandits = [
                SoftmaxBandit(len(cotrain_arms["equipos"])),
                SoftmaxBandit(len(cotrain_arms["arquetipos"])),
                SoftmaxBandit(len(cotrain_arms["statSpreads"])),
                SoftmaxBandit(len(cotrain_arms["abilityOrders"])),
            ]

        val_eps = build_val_episodes(clase, 700000)
        # En --cotrain, val_eps se decora de forma determinista con builds del
        # espacio de candidatos (progressive unlock + diversidad). Así base_wr,
        # prev_wr y best_wr miden sobre la MISMA distribución que el training.
        # Sin --cotrain, val_eps queda 100% intacto.
        if cotrain and cotrain_arms:
            equipos = cotrain_arms["equipos"]
            arqs = cotrain_arms["arquetipos"]
            spreads = cotrain_arms["statSpreads"]
            abilityOrders = cotrain_arms["abilityOrders"]
            for i, ep in enumerate(val_eps):
                kit = equipos[i % len(equipos)]
                arq = arqs[(i // len(equipos)) % len(arqs)]
                spread = spreads[(i // 3) % len(spreads)]
                order = abilityOrders[i % len(abilityOrders)]
                _aplicar_build([ep], kit, arq, spread, order, habs_mode)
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
        lr_hi = 9.0e-4 if bc_epochs > 0 else 1.5e-3
        for it in range(1, iters + 1):
            frac = 1.0 - (it - 1) / max(1, iters)
            lr = 1.5e-4 + (lr_hi - 1.5e-4) * (0.5 * (1 + math.cos(math.pi * (1 - frac))))
            ent_coef = 0.002 + (0.020 - 0.002) * frac
            for pg in opt.param_groups:
                pg["lr"] = lr

            train_eps = sample_train_episodes(py_rng, clase, batch_eps, seed * 100000 + it * 1000, extra_az=extra_az)

            # ── Joint Co-Training: fase 1 = Domain Randomization (40%),
            #    fase 2 = 70% Softmax Bandit + 30% exploración uniforme (60%).
            bandit_idxs = None
            if cotrain and cotrain_arms:
                fase1_end = max(1, int(math.ceil(0.40 * iters)))
                dimensiones = [
                    cotrain_arms["equipos"], cotrain_arms["arquetipos"],
                    cotrain_arms["statSpreads"], cotrain_arms["abilityOrders"],
                ]
                bandit_idxs = []
                for b, arms in zip(bandits, dimensiones):
                    if it <= fase1_end or py_rng.random() >= 0.70:
                        bandit_idxs.append(py_rng.randrange(len(arms)))
                    else:
                        bandit_idxs.append(b.sample(py_rng))
                _aplicar_build(
                    train_eps,
                    cotrain_arms["equipos"][bandit_idxs[0]],
                    cotrain_arms["arquetipos"][bandit_idxs[1]],
                    cotrain_arms["statSpreads"][bandit_idxs[2]],
                    cotrain_arms["abilityOrders"][bandit_idxs[3]],
                    habs_mode,
                )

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

            # EMA update con el score del episodio (0 / 0.5 / 1.0 en cadenas).
            if cotrain and bandit_idxs is not None:
                ep_score = roll["wins"] / max(1, roll["n"])
                for b, idx in zip(bandits, bandit_idxs):
                    b.update(idx, ep_score)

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

            if it % 10 == 0 or it == iters:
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

        # ── Final Joint Build Extraction (solo --cotrain): evalúa con CRN los
        # top-8 tuples bajo la política final 66-dim y guarda el ganador.
        joint_build = None
        if cotrain and cotrain_arms and bandits is not None:
            # Wave 4: 2-stage CRN Successive Halving + Coordinate-Descent Polish.
            # batch pequeño (p.ej. 16) → 16/16; batch >= 128 → 40/120.
            eval_eps_s1 = sample_train_episodes(
                random.Random(seed * 31337 + 7), clase,
                max(12, min(40, batch_eps)), seed * 100000 + 999999, extra_az=extra_az,
            )
            eval_eps_s2 = sample_train_episodes(
                random.Random(seed * 31337 + 11), clase,
                max(16, min(120, batch_eps)), seed * 100000 + 1500000, extra_az=extra_az,
            )
            joint_build = _extraer_build_conjunto(
                worker, clase, best_weights, eval_eps_s1, eval_eps_s2,
                cotrain_arms["equipos"], cotrain_arms["arquetipos"],
                cotrain_arms["statSpreads"], cotrain_arms["abilityOrders"],
                bandits, habs_mode,
            )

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
              args.bc_epochs, args.force_overwrite, args.cotrain, habs_mode, pesos_dir)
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
