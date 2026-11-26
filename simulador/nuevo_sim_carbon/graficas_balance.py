#!/usr/bin/env python3
"""Gráficas de diagnóstico de balance a partir de az_vs_9.csv y az_grupo.csv.

Genera (en este directorio):
  g_balance_az.png  winrate vs AZ enemigo por clase (ánima 9, modo max)
  g_winrate_rs.png  winrate por escenario de grupo por clase (RS base: ánima 0)
  g_dano.png        daño infligido vs recibido por clase (AZ enemigo 10-20)
  g_grupo.png       winrate de grupo por escenario y clase (ánima 0/4/9)

Solo lectura de los CSV; no toca motor ni datos.
"""
import csv
import math
import os
import shutil

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D

HERE = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.join(HERE, "docs", "run_2026-11-12")

# ---------------------------------------------------------------- estilo
plt.rcParams.update({
    "figure.facecolor": "white",
    "axes.facecolor": "white",
    "axes.edgecolor": "#444444",
    "axes.labelcolor": "#222222",
    "text.color": "#222222",
    "xtick.color": "#333333",
    "ytick.color": "#333333",
    "axes.grid": True,
    "grid.color": "#dddddd",
    "grid.linewidth": 0.7,
    "axes.spines.top": False,
    "axes.spines.right": False,
    "font.size": 10.5,
})

PALETTE = [
    "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
    "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22",
]


def num(x, default=float("nan")):
    try:
        return float(x)
    except (TypeError, ValueError):
        return default


def load(name):
    with open(os.path.join(HERE, name), newline="", encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def weighted(rows, key, wkey="partidas"):
    wsum = sum(num(r[wkey], 0) for r in rows)
    if wsum <= 0:
        vals = [num(r[key]) for r in rows if not math.isnan(num(r[key]))]
        return sum(vals) / len(vals) if vals else float("nan")
    return sum(num(r[key], 0) * num(r[wkey], 0) for r in rows) / wsum


vs = load("az_vs_9.csv")
gr = load("az_grupo.csv")

clases = sorted({r["clase"] for r in vs})
color = {c: PALETTE[i % len(PALETTE)] for i, c in enumerate(clases)}
escenarios = ["2v2", "4v2", "4v4", "4v8"]

# ================================================== 1) winrate vs AZ (A9 max)
fig, ax = plt.subplots(figsize=(11, 6.5))
rows1 = [r for r in vs if r["anima"] == "9" and r["modo"] == "max"]
for c in clases:
    sub = sorted((r for r in rows1 if r["clase"] == c), key=lambda r: num(r["az"]))
    if not sub:
        continue
    ax.plot([num(r["az"]) for r in sub],
            [num(r["winrate_pct"]) for r in sub],
            marker="o", ms=4, lw=2, color=color[c], label=c)

ax.axhline(50, color="#999999", ls="--", lw=1.1, zorder=0)
ax.text(20.1, 51.5, "50 %", color="#777777", fontsize=9, ha="right")
ax.set_xlabel("AZ del enemigo")
ax.set_ylabel("Winrate (%)")
ax.set_xlim(0.5, 20.5)
ax.set_ylim(-3, 105)
ax.set_xticks(range(1, 21))
ax.set_title("Winrate por clase vs AZ del enemigo — ánima 9, modo max (1v1)",
             fontsize=14, pad=12)
ax.legend(ncol=5, fontsize=9, frameon=False, loc="upper center",
          bbox_to_anchor=(0.5, -0.10), columnspacing=1.4, handlelength=1.6)
fig.savefig(os.path.join(HERE, "g_balance_az.png"), dpi=150, bbox_inches="tight")
plt.close(fig)

# ============================================ 2) winrate por escenario (RS base)
fig, ax = plt.subplots(figsize=(10, 6.2))
rows2 = [r for r in gr if r["anima"] == "0"]
for c in clases:
    sub = {r["escenario"]: r for r in rows2 if r["clase"] == c}
    xs, ys = [], []
    for i, e in enumerate(escenarios):
        if e in sub:
            xs.append(i)
            ys.append(num(sub[e]["winrate_pct"]))
    if xs:
        ax.plot(xs, ys, marker="o", ms=7, lw=2, color=color[c], label=c)

ax.set_xticks(range(len(escenarios)))
ax.set_xticklabels(escenarios)
ax.set_xlabel("Escenario de grupo")
ax.set_ylabel("Winrate (%)")
top = max(num(r["winrate_pct"], 0) for r in rows2)
ax.set_ylim(0, math.ceil(top * 1.22 / 5) * 5)
ax.set_title("Winrate por escenario de grupo y clase — RS base\n"
             "(ánima 0, barrido AZ 1–20, sin límite)", fontsize=14, pad=12)
ax.legend(ncol=3, fontsize=9, frameon=False, loc="upper right")
fig.tight_layout()
fig.savefig(os.path.join(HERE, "g_winrate_rs.png"), dpi=150)
plt.close(fig)

# ============================================ 3) daño infligido vs recibido
fig, ax = plt.subplots(figsize=(10.5, 6.6))
rows3 = [r for r in vs if r["modo"] == "max" and num(r["az"]) >= 10]
pts = []
for c in clases:
    por_anima = {}
    for anima, filled in (("0", False), ("9", True)):
        sub = [r for r in rows3 if r["clase"] == c and r["anima"] == anima]
        if not sub:
            continue
        dealt = weighted(sub, "dano_infligido_medio")
        taken = weighted(sub, "dano_recibido_medio")
        por_anima[anima] = (dealt, taken)
        pts.append((dealt, taken, c, anima))
        ax.scatter(dealt, taken, s=120, color=color[c], edgecolor=color[c],
                   linewidths=1.6, zorder=3,
                   facecolor=color[c] if filled else "white")
    if "0" in por_anima and "9" in por_anima:
        ax.annotate("", xy=por_anima["9"], xytext=por_anima["0"],
                    arrowprops=dict(arrowstyle="-|>", color=color[c], alpha=0.5,
                                    lw=1.6, shrinkA=4, shrinkB=4))

dxs = [p[0] for p in pts]
dys = [p[1] for p in pts]
sx, sy = max(dxs) - min(dxs), max(dys) - min(dys)
ax.set_xlim(max(0, min(dxs) - 0.12 * sx), max(dxs) + 0.18 * sx)
ax.set_ylim(min(dys) - 0.15 * sy, max(dys) + 0.15 * sy)

ax.set_xlabel("Daño infligido medio por partida  (↑ mejor)")
ax.set_ylabel("Daño recibido medio por partida  (↓ mejor)")
ax.set_title("Daño infligido vs recibido por clase — modo max, AZ enemigo 10–20\n"
             "(hueco = ánima 0, relleno = ánima 9; flecha = efecto del ánima)",
             fontsize=13.5, pad=12)

ax.legend(handles=[
    Line2D([], [], marker="o", ls="", mfc="white", mec="#555555", ms=8,
           label="ánima 0 (base)"),
    Line2D([], [], marker="o", ls="", color="#555555", ms=8, label="ánima 9"),
], fontsize=9, frameon=False, loc="upper left")
fig.legend(handles=[Line2D([], [], marker="o", ls="-", lw=1.8, ms=5,
                           color=color[c], label=c) for c in clases],
           ncol=5, fontsize=9, frameon=False, loc="lower center",
           bbox_to_anchor=(0.5, -0.02))
fig.savefig(os.path.join(HERE, "g_dano.png"), dpi=150, bbox_inches="tight")
plt.close(fig)

# ==================================== 4) winrate de grupo por escenario/clase
fig, axes = plt.subplots(1, 3, figsize=(16, 7.4), sharey=True)
vmax = max(50, math.ceil(max(num(r["winrate_pct"], 0) for r in gr) / 10) * 10)
for ax, anima, titulo in zip(axes, ("0", "4", "9"),
                             ("Ánima 0 (base)", "Ánima 4", "Ánima 9")):
    sub = [r for r in gr if r["anima"] == anima]
    grid = [[math.nan] * len(escenarios) for _ in clases]
    for r in sub:
        if r["escenario"] in escenarios and r["clase"] in clases:
            grid[clases.index(r["clase"])][escenarios.index(r["escenario"])] = num(r["winrate_pct"])
    im = ax.imshow(grid, cmap="RdYlGn", vmin=0, vmax=vmax, aspect="auto")
    ax.set_xticks(range(len(escenarios)))
    ax.set_xticklabels(escenarios)
    ax.set_yticks(range(len(clases)))
    ax.set_yticklabels(clases, fontsize=9.5)
    ax.set_title(titulo, fontsize=12)
    ax.grid(False)
    for i in range(len(clases)):
        for j in range(len(escenarios)):
            v = grid[i][j]
            if not math.isnan(v):
                ax.text(j, i, f"{v:.0f}", ha="center", va="center",
                        fontsize=9, fontweight="bold",
                        color="black" if 25 <= v <= vmax * 0.8 else "white")

axes[0].set_ylabel("Clase")
fig.colorbar(im, ax=axes, shrink=0.72, pad=0.02, label="Winrate (%)")
fig.suptitle("Winrate de grupo por escenario y clase (barrido AZ 1–20)",
             fontsize=14.5, y=0.99)
fig.savefig(os.path.join(HERE, "g_grupo.png"), dpi=150, bbox_inches="tight")
plt.close(fig)

# ---------------------------------------------------------------- copia docs
os.makedirs(DOCS, exist_ok=True)
names = ["g_balance_az.png", "g_winrate_rs.png", "g_dano.png", "g_grupo.png"]
for n in names:
    shutil.copy2(os.path.join(HERE, n), os.path.join(DOCS, n))

# ---------------------------------------------------------------- resumen
print(f"clases: {len(clases)} | filas vs={len(vs)} grupo={len(gr)}")
print("PNGs:", ", ".join(names), f"-> {HERE} (y copia en {DOCS})")
for n in names:
    p = os.path.join(HERE, n)
    print(f"  {n}: {os.path.getsize(p) / 1024:.0f} KB")

print("\nA9 max, winrate medio por clase (AZ 1-20):")
for c in clases:
    sub = [r for r in rows1 if r["clase"] == c]
    print(f"  {c:11s} {weighted(sub, 'winrate_pct'):5.1f} %")

print("\nGrupo base (ánima 0), winrate por escenario:")
for e in escenarios:
    sub = [r for r in gr if r["anima"] == "0" and r["escenario"] == e]
    print(f"  {e}: {weighted(sub, 'winrate_pct'):5.1f} %")
