"""Kernel de referencia SOTS v0.14 (NumPy puro, determinista con semilla).

Portátil de `sots-dev/simulador/motor.js`: cadena acoplada (PS, AG), truncamiento
ReLU max(0, D - RS) y transición de fase *Expuesto* (AG = 0).
Referencias: docs/03_Formalizacion_Matematica_SOTS.md §2.3, §4.2 y §4.3.
Los valores marcados TODO no están confirmados en 0.14 y no deben inventarse.
"""

from __future__ import annotations

from math import comb

import numpy as np

P_HIT = 0.5          # d6 >= 4, docs/03:16-24
TAU_STD = (1, 2, 4)  # docs/03:103
TAU_EXP = (1, 1, 1)  # docs/03:106
DEF_COST = 20        # coste de defensa activa, docs/03:207
AG_REGEN_FRAC = 0.10  # docs/03:205
MAX_ROUNDS = 40
KAPPA_AG = 1.0       # TODO(#10): peso de AG en EHP, docs/03:263-268


def _strike(ps_s, ps_t, ag_t, rs_t, des_s, des_t, damage_s,
            ag_first_t, ag_max_t, exp_rec, rng, n):
    """Un ataque de ``s`` contra ``t``; devuelve (PS, AG) del objetivo."""
    s_a = rng.binomial(des_s, P_HIT, n)
    can_def = (ag_t >= DEF_COST) & (ps_t > 0) & (ps_s > 0)
    s_d = np.where(can_def, rng.binomial(des_t, P_HIT, n), 0)
    margin = np.maximum(s_a - s_d, 0)
    exposed = (ag_t <= 0) & (ps_t > 0)
    t2 = np.where(exposed, TAU_EXP[1], TAU_STD[1])
    t3 = np.where(exposed, TAU_EXP[2], TAU_STD[2])
    gross = (damage_s[0] * (margin >= TAU_EXP[0])
             + damage_s[1] * (margin >= t2)
             + damage_s[2] * (margin >= t3))
    net = np.maximum(gross - rs_t, 0.0)
    net = np.where((ps_t > 0) & (ps_s > 0), net, 0.0)

    if ag_first_t:  # daño que descuenta AG primero (contundente/eléctrico/psíquico)
        from_ag = np.minimum(np.maximum(ag_t, 0.0), net)
        ag_t = ag_t - from_ag
        ps_t = ps_t - (net - from_ag)
    else:
        ps_t = ps_t - net

    ag_t = ag_t - DEF_COST * can_def
    ag_t = np.clip(ag_t + np.floor(AG_REGEN_FRAC * ag_max_t), 0, ag_max_t)
    if exp_rec:  # 0.14: recuperar AG al ser golpeado estando Expuesto (TODO valor)
        hit = (net > 0) & (ag_t <= 0) & (ps_t > 0)
        ag_t = np.where(hit, np.minimum(ag_max_t, DEF_COST), ag_t)
    return ps_t, ag_t


def _load(profile):
    ag_max = float(profile.get("ag_max", profile["ag"]))
    return (float(profile["ps"]), float(profile["ag"]), ag_max,
            float(profile.get("rs", 0)), int(profile.get("des", 1)),
            tuple(profile.get("damage", (10, 15, 20))),
            int(profile.get("actions", 1)),
            bool(profile.get("ag_first", False)),
            bool(profile.get("expuesto_recupera", True)))


def simulate_win_prob(atk, def_, n_sim=10000, seed=42):
    """Probabilidad de que ``atk`` derrote a ``def_``.

    ``atk`` y ``def_`` son dicts con claves: ps, ag, rs, des, damage=(D1,D2,D3),
    actions (ataques/turno), ag_first, ag_max, expuesto_recupera.
    Determinista para un ``seed`` fijo. Para AZ*, mide la victoria del PJ pasando
    el PJ como ``atk``. Un combate que supera ``MAX_ROUNDS`` cuenta como 0.5
    (empate técnico por truncamiento).
    """
    rng = np.random.default_rng(seed)
    n = int(n_sim)
    ps_a, ag_a, agm_a, rs_a, des_a, dmg_a, act_a, first_a, rec_a = _load(atk)
    ps_d, ag_d, agm_d, rs_d, des_d, dmg_d, act_d, first_d, rec_d = _load(def_)
    ps_a = np.full(n, ps_a)
    ag_a = np.full(n, ag_a)
    ps_d = np.full(n, ps_d)
    ag_d = np.full(n, ag_d)

    for _ in range(MAX_ROUNDS):
        for _ in range(act_a):
            ps_d, ag_d = _strike(ps_a, ps_d, ag_d, rs_d, des_a, des_d, dmg_a,
                                 first_d, agm_d, rec_d, rng, n)
        for _ in range(act_d):
            ps_a, ag_a = _strike(ps_d, ps_a, ag_a, rs_a, des_d, des_a, dmg_d,
                                 first_a, agm_a, rec_a, rng, n)
        if np.all((ps_a <= 0) | (ps_d <= 0)):
            break

    a_win, d_win = ps_d <= 0, ps_a <= 0
    score = np.where(a_win & ~d_win, 1.0, np.where(d_win & ~a_win, 0.0, 0.5))
    return float(score.mean())


def expected_damage(des_a, des_d, damage, rs, exposed=False, p=P_HIT):
    """E[max(0, D_bruto(M) - RS)] con M = S_A - S_D ~ Bin(des_a,p) - Bin(des_d,p)."""
    pa = np.array([comb(des_a, k) * p**k * (1 - p)**(des_a - k)
                   for k in range(des_a + 1)])
    pd = np.array([comb(des_d, k) * p**k * (1 - p)**(des_d - k)
                   for k in range(des_d + 1)])
    margin = np.arange(-des_d, des_a + 1)
    pm = np.convolve(pa, pd[::-1])
    t = TAU_EXP if exposed else TAU_STD
    gross = (damage[0] * (margin >= t[0]) + damage[1] * (margin >= t[1])
             + damage[2] * (margin >= t[2]))
    return float(np.sum(pm * np.maximum(gross - rs, 0.0)))


def lanchester_power(profile, target_rs, target_des=5):
    """Proxy de deriva de Lanchester: EHP * EDPR (docs/03:241-245, 263-268)."""
    ehp = float(profile["ps"]) + KAPPA_AG * float(profile["ag"])
    edpr = int(profile.get("actions", 1)) * expected_damage(
        int(profile.get("des", 1)), int(target_des),
        tuple(profile.get("damage", (10, 15, 20))), float(target_rs))
    return ehp * edpr


if __name__ == "__main__":
    hero = dict(ps=200, ag=120, ag_max=120, rs=30, des=5,
                damage=(30, 15, 20), actions=1)
    enemy = dict(ps=200, ag=120, ag_max=120, rs=30, des=4,
                 damage=(30, 30, 20), actions=1)
    print("P(hero gana) =", simulate_win_prob(hero, enemy, seed=42))
    print("P(hero gana, rep) =", simulate_win_prob(hero, enemy, seed=42))
    print("Lanchester enemigo =", round(lanchester_power(enemy, target_rs=60), 2))
