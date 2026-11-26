#!/usr/bin/env python3
"""Scatter RC-pt (tabla de usuario, 1-6) vs winrate medio por clase (22 clases)."""
import csv
import statistics
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

BASE = Path(__file__).resolve().parent
CSV_PATH = BASE / "balance_base_1_20_AP_AS.csv"
OUT_PATH = BASE / "grafica_rc_pts_winrate.png"

# RC-pt por clase según tabla del usuario.
RC_PTS = {
    "Titán": 1,
    "Destructor": 1,
    "Custodio": 2,
    "Guardián": 3,
    "Aberrante": 3,
    "Fénix": 4,
    "Arquitecto": 3,
    "Cazador": 1,
    "Nocturno": 4,
    "Velocista": 1,
    "Arácnido": 2,
    "Lobo": 3,
    "Futurista": 2,
    "Múltiple": 1,
    "Segador": 6,
    "Forja": 5,
    "Psiónico": 6,
    "Chamán": 4,
    "Cronomante": 5,
    "Cósmico": 5,
    "Ilusionista": 3,
    "Tormenta": 4,  # RC-pt 4 real (ficha 2/6/6/4); RC inicial observado = floor(12/3) = 4
}

# El CSV nombra a la clase "Tejedor"; la tabla del usuario la llama "Arácnido".
ALIAS_CSV = {"Arácnido": "Tejedor"}

ETIQUETAR = {"Destructor", "Psiónico", "Tormenta"}
OFFSETS = {
    "Destructor": (-58, 13),
    "Psiónico": (10, -18),
    "Tormenta": (-18, -20),
}

COLORES = {
    "Vanguardia": "#c0392b",
    "Duelista": "#2471a3",
    "Especialista": "#1e8449",
}

with CSV_PATH.open(newline="", encoding="utf-8") as fh:
    rows = list(csv.DictReader(fh))

clases = {}
for row in rows:
    clases.setdefault(row["clase"], []).append(row)

data = []
for clase, rc_pt in RC_PTS.items():
    csv_clase = ALIAS_CSV.get(clase, clase)
    rs = clases.get(csv_clase)
    if not rs:
        raise SystemExit(f"Clase no encontrada en el CSV: {clase} (buscada como {csv_clase})")
    base = min(rs, key=lambda r: int(r["anima"]))
    data.append(
        {
            "clase": clase,
            "arquetipo": base["arquetipo"],
            "rc_pt": rc_pt,
            "winrate": statistics.mean(float(r["winrate_pct"]) for r in rs),
            "niveles": len({r["anima"] for r in rs}),
        }
    )

assert len(data) == 22, f"se esperaban 22 clases, hay {len(data)}"
assert all(d["niveles"] == 20 for d in data), "cada clase debe tener 20 niveles de ánima"

# X exacto (1-6) sin jitter horizontal. Solo se apilan en vertical los puntos
# de una misma columna que quedarían solapados, con desplazamiento mínimo.
MIN_GAP_PP = 1.6  # separación vertical mínima, en puntos porcentuales de winrate

for rc in sorted({d["rc_pt"] for d in data}):
    grupo = sorted((d for d in data if d["rc_pt"] == rc), key=lambda d: d["winrate"])
    for i, d in enumerate(grupo):
        d["x_plot"] = rc
        d["y_plot"] = d["winrate"] if i == 0 else max(d["winrate"], grupo[i - 1]["y_plot"] + MIN_GAP_PP)
    # Recentra la columna para que el desplazamiento vertical no sesgue el winrate.
    desvio = statistics.mean(d["winrate"] - d["y_plot"] for d in grupo)
    for d in grupo:
        d["y_plot"] += desvio

fig, ax = plt.subplots(figsize=(11.5, 6.8), dpi=160)

for arq, color in COLORES.items():
    pts = [d for d in data if d["arquetipo"] == arq]
    ax.scatter(
        [d["x_plot"] for d in pts],
        [d["y_plot"] for d in pts],
        s=95,
        c=color,
        edgecolors="white",
        linewidths=0.9,
        alpha=0.9,
        label=f"{arq} (n={len(pts)})",
        zorder=3,
    )

# Tendencia lineal (mínimos cuadrados) sobre RC-pt.
xs = [d["rc_pt"] for d in data]
ys = [d["winrate"] for d in data]
n = len(data)
mx, my = statistics.mean(xs), statistics.mean(ys)
pend = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
inter = my - pend * mx
x_line = [min(xs) - 0.2, max(xs) + 0.2]
y_line = [pend * x + inter for x in x_line]
ax.plot(
    x_line,
    y_line,
    "--",
    color="#555555",
    linewidth=1.8,
    zorder=2,
    label=f"Tendencia: y = {pend:.2f}x + {inter:.1f}",
)

for d in data:
    if d["clase"] in ETIQUETAR:
        dx, dy = OFFSETS.get(d["clase"], (8, 6))
        ax.annotate(
            d["clase"],
            (d["x_plot"], d["y_plot"]),
            textcoords="offset points",
            xytext=(dx, dy),
            fontsize=9,
            fontweight="bold",
            color="#1b1b1b",
            arrowprops=dict(arrowstyle="-", color="#888888", lw=0.8),
            bbox=dict(boxstyle="round,pad=0.18", fc="white", ec="none", alpha=0.85),
            zorder=5,
        )

ax.set_title("RC-pt vs Winrate medio por clase — 22 clases, 20 niveles de ánima", fontsize=13, pad=12)
ax.set_xlabel("RC-pt (tabla de usuario: 1-6)", fontsize=11)
ax.set_ylabel("Winrate medio (%)", fontsize=11)
ax.set_xticks(sorted(set(xs)))
ax.set_ylim(0, min(100, max(ys) + 8))
ax.grid(True, linestyle=":", alpha=0.6, zorder=0)
ax.legend(frameon=True, fontsize=9, loc="upper right")
ax.margins(x=0.08, y=0.10)
fig.tight_layout()
fig.savefig(OUT_PATH, bbox_inches="tight")
plt.close(fig)

print(f"PNG generado: {OUT_PATH}")
print(f"Puntos: {len(data)} clases | RC-pt: {sorted(set(xs))}")
print(f"Winrate medio global: {statistics.mean(ys):.2f}% | pendiente: {pend:.2f}")
for d in sorted(data, key=lambda d: d["winrate"], reverse=True):
    print(f"  {d['clase']:<12} RC-pt={d['rc_pt']}  wr={d['winrate']:6.2f}%  ({d['arquetipo']})")
