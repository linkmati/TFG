#!/usr/bin/env python3
"""Scatter RC Max vs winrate medio por clase (23 clases), coloreado por arquetipo."""
import csv
import statistics
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

BASE = Path(__file__).resolve().parent
CSV_PATH = BASE / "balance_base_1_20_AP_AS.csv"
OUT_PATH = BASE / "grafica_rc_winrate.png"

ETIQUETAR = {"Destructor", "Psiónico", "Tormenta", "Aberrante"}
OFFSETS = {
    "Destructor": (-58, 13),
    "Aberrante": (12, 7),
    "Psiónico": (10, -17),
    "Tormenta": (-18, -20),
}

with CSV_PATH.open(newline="", encoding="utf-8") as fh:
    rows = list(csv.DictReader(fh))

clases = {}
for row in rows:
    clases.setdefault(row["clase"], []).append(row)

# RC Max de clase: valor base (anima 1); winrate medio sobre los 20 niveles de anima.
data = []
for clase, rs in clases.items():
    base = min(rs, key=lambda r: int(r["anima"]))
    data.append(
        {
            "clase": clase,
            "arquetipo": base["arquetipo"],
            "rc_max": int(base["rc_max"]),
            "winrate": statistics.mean(float(r["winrate_pct"]) for r in rs),
        }
    )

assert len(data) == 23, f"se esperaban 23 clases, hay {len(data)}"

COLORES = {
    "Vanguardia": "#c0392b",
    "Duelista": "#2471a3",
    "Especialista": "#1e8449",
}

# Jitter horizontal determinista para separar clases con el mismo RC Max.
for rc in sorted({d["rc_max"] for d in data}):
    grupo = [d for d in data if d["rc_max"] == rc]
    n_grupo = len(grupo)
    ancho = 0.22
    for i, d in enumerate(grupo):
        offset = 0.0 if n_grupo == 1 else -ancho + 2 * ancho * i / (n_grupo - 1)
        d["x_plot"] = rc + offset

fig, ax = plt.subplots(figsize=(11.5, 6.8), dpi=160)

for arq, color in COLORES.items():
    pts = [d for d in data if d["arquetipo"] == arq]
    ax.scatter(
        [d["x_plot"] for d in pts],
        [d["winrate"] for d in pts],
        s=85,
        c=color,
        edgecolors="white",
        linewidths=0.9,
        alpha=0.9,
        label=f"{arq} (n={len(pts)})",
        zorder=3,
    )

# Tendencia lineal (mínimos cuadrados) sobre RC Max base.
xs = [d["rc_max"] for d in data]
ys = [d["winrate"] for d in data]
n = len(data)
mx, my = statistics.mean(xs), statistics.mean(ys)
pend = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
inter = my - pend * mx
x_line = [min(xs), max(xs)]
y_line = [pend * x + inter for x in x_line]
ax.plot(x_line, y_line, "--", color="#555555", linewidth=1.8, zorder=2,
        label=f"Tendencia: y = {pend:.2f}x + {inter:.1f}")

# Etiquetas de las clases pedidas.
for d in data:
    if d["clase"] in ETIQUETAR:
        dx, dy = OFFSETS.get(d["clase"], (8, 6))
        ax.annotate(
            d["clase"],
            (d["x_plot"], d["winrate"]),
            textcoords="offset points",
            xytext=(dx, dy),
            fontsize=9,
            fontweight="bold",
            color="#1b1b1b",
            arrowprops=dict(arrowstyle="-", color="#888888", lw=0.8),
            bbox=dict(boxstyle="round,pad=0.18", fc="white", ec="none", alpha=0.85),
            zorder=5,
        )

ax.set_title("RC Max vs Winrate medio por clase — 23 clases, 20 niveles de ánima", fontsize=13, pad=12)
ax.set_xlabel("RC Max (valor base de clase: 6 / 9 / 12 / 14)", fontsize=11)
ax.set_ylabel("Winrate medio (%)", fontsize=11)
ax.set_xticks(sorted(set(xs)))
ax.set_ylim(0, 88)
ax.grid(True, linestyle=":", alpha=0.6, zorder=0)
ax.legend(frameon=True, fontsize=9, loc="upper right")
ax.margins(x=0.12, y=0.10)
fig.tight_layout()
fig.savefig(OUT_PATH, bbox_inches="tight")
plt.close(fig)

print(f"PNG generado: {OUT_PATH}")
print(f"Puntos: {len(data)} clases | RC Max base: {sorted(set(xs))}")
