#!/usr/bin/env python3
"""
ml/train_pilotos.py — Entrena 1 micro-modelo PPO por clase (Ánima 0..9 × 1v1/2v2/4v4/4v2/4v8)
y exporta los pesos del Actor en Float32 Base64 a `ml/pesos/<clase>.json` (~45 KB/clase).

Uso:
  python3 ml/train_pilotos.py                  # entrena las 10 clases en paralelo
  python3 ml/train_pilotos.py --clases=guardian,futurista --iters=120
"""
import argparse
import base64
import concurrent.futures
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

ALL_CLASES = [
    "cazador", "destructor", "guardian", "cronomante", "futurista",
    "chaman", "segador", "aberrante", "velocista", "tormenta",
]

# Suite de validación multi-Ánima (1, 5, 9) × multi-formato bajo reglas canónicas:
#   - SUM(PJs) = SUM(Enemigos) exacto (incluyendo AZ fraccionales 0.25/0.5/0.75 en hordas)
#   - TEC = TEC_AZ correspondiente
#   - Bosses 4v1 con AnimaPJ = AZboss (PS mitad AZ, +100% stats/EE en pares, +1 turno en impares)
#   - Áreas con 5 geometrías canónicas (75/65/50/50/40%, mín 2)
VAL_BUCKETS = [
    # (tag, anima, nA, nB, az, modo, n_seeds, mixed, extra)
    # Presión +1/+2/+3 AZ en validación para que haya contraste real Heurística vs ML
    # Regla canónica (2026-11-26): TODO combate con >1 PJ (nA > 1) es EXCLUSIVAMENTE mixto salvo petición explícita.
    ("A1_1v1",      1, 1, 1,  2, "max",   14, False, {}),
    ("A1_4v4",      1, 4, 4,  2, "max",   14, True,  {}),
    ("A1_4v8",      1, 4, 8, 0.75, "medio", 14, True, {"sumBudget": 6}),
    ("A1_2v4",      1, 2, 4, 0.75, "medio", 12, True, {"sumBudget": 3}),
    ("A1_4v1_boss", 1, 4, 1,  3, "medio", 14, True,  {"boss": True}),
    ("A5_1v1",      5, 1, 1,  6, "max",   14, False, {}),
    ("A5_2v2",      5, 2, 2,  6, "max",   12, True,  {}),
    ("A5_4v4",      5, 4, 4,  7, "max",   32, True,  {}),
    ("A5_4v2",      5, 4, 2, 12, "medio", 14, True,  {"sumBudget": 24}),
    ("A5_4v6",      5, 4, 6,  4, "medio", 14, True,  {"sumBudget": 26}),
    ("A5_4v8",      5, 4, 8,  3, "medio", 16, True,  {"sumBudget": 28}),
    ("A5_2v4",      5, 2, 4,  3, "medio", 12, True,  {"sumBudget": 14}),
    ("A5_4v1_boss", 5, 4, 1,  8, "medio", 16, True,  {"boss": True}),
    ("A9_1v1",      9, 1, 1, 10, "max",   14, False, {}),
    ("A9_4v4",      9, 4, 4, 11, "max",   32, True,  {}),
    ("A9_4v2",      9, 4, 2, 19, "medio", 14, True,  {"sumBudget": 38}),
    ("A9_4v6",      9, 4, 6,  7, "medio", 14, True,  {"sumBudget": 44}),
    ("A9_4v8",      9, 4, 8,  6, "medio", 16, True,  {"sumBudget": 46}),
    ("A9_4v1_boss", 9, 4, 1, 13, "medio", 16, True,  {"boss": True}),
]


def _pick_allies(rng, clase, n_allies):
    pool = [c for c in ALL_CLASES if c != clase]
    return rng.sample(pool, min(n_allies, len(pool)))


def build_val_episodes(clase, seed_base=700000):
    eps = []
    s = seed_base
    vrng = random.Random(seed_base + 1337)
    for tag, anima, nA, nB, az, modo, cnt, mixed, extra in VAL_BUCKETS:
        for _ in range(cnt):
            ep = {
                "tag": tag, "anima": anima, "nA": nA, "nB": nB,
                "az": az, "modo": modo, "seed": s,
            }
            ep.update(extra)
            if mixed and nA > 1:
                ep["allies"] = _pick_allies(vrng, clase, nA - 1)
            eps.append(ep)
            s += 1
    return eps


def sample_train_episodes(rng, clase, batch_eps, seed_start, extra_az=0):
    """Curriculum multi-formato canónico: 4v4 (35%), hordas 4v8/4v6/2v4 con SUM=SUM y AZ fraccional (25%), 4v1 Boss (15%), 4v2 (10%), 2v2/1v1 (15%)."""
    animas_pool = [0, 1, 1, 3, 5, 5, 5, 6, 7, 9, 9, 9]
    # Regla canónica (2026-11-26): TODO combate con >1 PJ (nA > 1) exclusivamente mixto.
    fmts_pool = [
        (4, 4, True,  "std"), (4, 4, True,  "std"), (4, 4, True,  "std"),
        (4, 4, True,  "std"), (4, 4, True,  "std"), (4, 4, True,  "std"), (4, 4, True,  "std"),
        (4, 8, True,  "horde"), (4, 8, True, "horde"),
        (4, 6, True,  "horde"), (2, 4, True, "horde"), (2, 4, True, "horde"),
        (4, 1, True,  "boss"),  (4, 1, True, "boss"),  (4, 1, True, "boss"),
        (4, 2, True,  "elite"), (4, 2, True, "elite"),
        (2, 2, True,  "std"),   (1, 1, False, "std"),  (1, 1, False, "std"),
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
            ep["allyML"] = (rng.random() < 0.5)
        eps.append(ep)
    return eps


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
    clase, iters, batch_eps, seed, h1, h2 = args_tuple
    torch.set_num_threads(1)
    torch.manual_seed(seed)
    np.random.seed(seed)
    py_rng = random.Random(seed)
    t0 = time.time()

    worker = NodeWorker()
    try:
        info = worker.call({"cmd": "info", "clase": clase})
        obs_dim = info["obs_dim"]
        n_act = info["n_act"]
        actions = info["actions"]

        val_eps = build_val_episodes(clase, 700000)
        base_res = worker.call({"cmd": "eval_baseline", "clase": clase, "episodes": val_eps})
        base_wr = base_res["wins"] / max(1, base_res["n"])

        extra_az = 1 if base_wr >= 0.78 else 0
        net = ActorCritic(obs_dim, n_act, h1=h1, h2=h2)
        opt = torch.optim.Adam(net.parameters(), lr=2.5e-3, eps=1e-5)

        best_wr = -1.0
        best_weights = net.export_actor_b64()
        best_per_tag = {}
        best_top_acts = []
        best_iter = 0
        best_reac = (0, 0)

        # Fase 0: Behavior Cloning (BC) + Critic warm-start desde demostraciones heurísticas
        bc_eps = sample_train_episodes(py_rng, clase, 180, seed * 77777, extra_az=extra_az)
        bc_data = worker.call({
            "cmd": "collect_heur",
            "clase": clase,
            "episodes": bc_eps,
            "gamma": 0.97,
        })
        if len(bc_data.get("acts", [])) >= 64:
            bc_obs = torch.tensor(bc_data["obs"], dtype=torch.float32)
            bc_mask = torch.tensor(bc_data["masks"], dtype=torch.bool)
            bc_act = torch.tensor(bc_data["acts"], dtype=torch.long)
            bc_ret = torch.tensor(bc_data["rets"], dtype=torch.float32)
            n_bc = len(bc_act)
            mb_bc = min(512, n_bc)
            for _ in range(20):
                perm = torch.randperm(n_bc)
                for start in range(0, n_bc, mb_bc):
                    idx = perm[start:start + mb_bc]
                    logits = net.actor_logits(bc_obs[idx]).masked_fill(~bc_mask[idx], -1e9)
                    bc_loss = F.cross_entropy(logits, bc_act[idx])
                    v_loss = F.mse_loss(net.value(bc_obs[idx]), bc_ret[idx])
                    loss = bc_loss + 0.5 * v_loss
                    opt.zero_grad()
                    loss.backward()
                    nn.utils.clip_grad_norm_(net.parameters(), 0.5)
                    opt.step()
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
        for it in range(1, iters + 1):
            frac = 1.0 - (it - 1) / max(1, iters)
            lr = 1.0e-4 + (9.0e-4 - 1.0e-4) * (0.5 * (1 + math.cos(math.pi * (1 - frac))))
            ent_coef = 0.002 + (0.020 - 0.002) * frac
            for pg in opt.param_groups:
                pg["lr"] = lr

            train_eps = sample_train_episodes(py_rng, clase, batch_eps, seed * 100000 + it * 1000, extra_az=extra_az)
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

        # Guardar pesos compactos en ml/pesos/<clase>.json
        os.makedirs(PESOS_DIR, exist_ok=True)
        out_path = os.path.join(PESOS_DIR, f"{clase}.json")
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
                "curriculum": "4v4_group_mixed_v3_bc_gae",
                "reac_used": best_reac[0],
                "reac_total": best_reac[1],
                "top_actions": best_top_acts,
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
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(artifact, f, separators=(",", ":"))
        kb = os.path.getsize(out_path) / 1024.0
        elapsed = time.time() - t0
        return {
            "clase": clase, "heur_wr": base_wr, "ml_wr": best_wr,
            "delta_pp": (best_wr - base_wr) * 100, "best_iter": best_iter,
            "kb": kb, "sec": elapsed, "top_actions": best_top_acts,
            "per_bucket": artifact["metrics"]["per_bucket"],
        }
    finally:
        worker.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--clases", default=",".join(ALL_CLASES))
    ap.add_argument("--iters", type=int, default=140)
    ap.add_argument("--batch", type=int, default=128)
    ap.add_argument("--workers", type=int, default=5)
    ap.add_argument("--h1", type=int, default=96)
    ap.add_argument("--h2", type=int, default=96)
    args = ap.parse_args()

    clases = [c.strip() for c in args.clases.split(",") if c.strip()]
    tasks = [(cl, args.iters, args.batch, 4200 + i * 131, args.h1, args.h2)
             for i, cl in enumerate(clases)]

    t_all = time.time()
    print(f"Entrenando {len(clases)} pilotos ML (Á0..Á9 × 1v1/2v2/4v4/4v2/4v8) | iters={args.iters}, batch={args.batch}, workers={args.workers}", flush=True)
    results = []
    with concurrent.futures.ProcessPoolExecutor(max_workers=min(args.workers, len(clases))) as ex:
        futs = [ex.submit(train_class, t) for t in tasks]
        for fut in concurrent.futures.as_completed(futs):
            res = fut.result()
            results.append(res)
            print(
                f"  {res['clase']:11s} | Val(300): Heur {res['heur_wr']*100:5.1f}% -> ML {res['ml_wr']*100:5.1f}% "
                f"({res['delta_pp']:+5.1f} pp) | iter={res['best_iter']:3d} | {res['kb']:4.1f} KB | {res['sec']:4.1f}s | top={res['top_actions'][:4]}",
                flush=True,
            )

    summary_path = os.path.join(PESOS_DIR, "_resumen_entrenamiento.json")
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
    avg_h = sum(r["heur_wr"] for r in results) / len(results) * 100
    avg_m = sum(r["ml_wr"] for r in results) / len(results) * 100
    tot_kb = sum(r["kb"] for r in results)
    print(f"\nCOMPLETADO en {time.time()-t_all:.1f}s | Media global Val(300): Heur {avg_h:.1f}% -> ML {avg_m:.1f}% ({avg_m-avg_h:+.1f} pp) | Peso total: {tot_kb:.1f} KB", flush=True)


if __name__ == "__main__":
    main()
