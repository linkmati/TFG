#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Genera las 7 figuras del run 2026-11-27 (builds de Anima + RC/TEC_AZ + piloto ML).

Uso:
    D:\\TFG\\.venv\\Scripts\\python.exe generar_graficas.py

Si los JSON crudos del estudio siguen en la carpeta temporal de opencode, el
script los agrega y reescribe ``datos_resumen.json`` (sin las 4.320 triples).
Si la carpeta temporal ya fue limpiada, regenera las 7 figuras directamente
desde ``datos_resumen.json``.
"""

import json
import os
from datetime import datetime

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
import numpy as np
from matplotlib import colormaps
from matplotlib.colors import Normalize, TwoSlopeNorm, to_rgba
from matplotlib.lines import Line2D
from matplotlib.patches import Patch

# ---------------------------------------------------------------------------
# Rutas y constantes
# ---------------------------------------------------------------------------

DIR_SALIDA = os.path.dirname(os.path.abspath(__file__))
DIR_TEMP = r"C:\Users\Matias\AppData\Local\Temp\opencode"
RUTA_RESUMEN = os.path.join(DIR_SALIDA, "datos_resumen.json")
# Snapshot congelado de las builds usadas por los estudios del 2026-11-27.
# (El anima_builds.json del simulador se re-optimizó después del run; usar el
# fichero vivo cambiaría las builds y rompería la trazabilidad del informe.)
RUTA_BUILDS_NUEVAS = os.path.join(DIR_SALIDA, "anima_builds_run.json")
RUTA_BUILDS_ANT = os.path.join(DIR_TEMP, "anima_builds_prev.json")

ARCHIVOS_ESTUDIO = {
    "preopt": "estudio_pareado_rc_tec_preopt.json",
    "postopt": "estudio_pareado_rc_tec_postopt.json",
    "retrained": "estudio_pareado_rc_tec_retrained.json",
}

NOMBRES = {
    "futurista": "Futurista",
    "guardian": "Guardián",
    "aberrante": "Aberrante",
    "chaman": "Chamán",
    "destructor": "Destructor",
    "segador": "Segador",
    "velocista": "Velocista",
    "cazador": "Cazador",
    "tormenta": "Tormenta",
    "cronomante": "Cronomante",
}

CLASES_DEFECTO = [
    "futurista", "guardian", "aberrante", "chaman", "destructor",
    "segador", "velocista", "cazador", "tormenta", "cronomante",
]

FORMATOS_ID = ["2v2", "4v4", "4v6", "4v8", "2v4", "4v2"]
FORMATOS_ETIQ = {
    "2v2": "2v2",
    "4v4": "4v4",
    "4v6": "4v6\n(mini-horda)",
    "4v8": "4v8\n(horda)",
    "2v4": "2v4\n(horda peq.)",
    "4v2": "4v2\n(jefes)",
}
FORMATOS_ORDEN_FIG = ["4v4", "2v2", "4v6", "4v2", "4v8", "2v4"]

ARQUETIPOS = ["Vanguardia", "Duelista", "Estratega"]
ARQ_CLAVE = {"Vanguardia": "V", "Duelista": "D", "Estratega": "E"}

# Escenarios criticos del panel B de la figura 5
CRITICOS = [
    ("jefes_4v2_a9", "Jefes\n4v2 · Á9", 5, 2),
    ("horda_4v8_a1", "Horda\n4v8 · Á1", 3, 0),
    ("horda_4v8_a5", "Horda\n4v8 · Á5", 3, 1),
    ("horda_4v8_a9", "Horda\n4v8 · Á9", 3, 2),
    ("horda_2v4_a1", "Horda\n2v4 · Á1", 4, 0),
    ("horda_2v4_a5", "Horda\n2v4 · Á5", 4, 1),
    ("horda_2v4_a9", "Horda\n2v4 · Á9", 4, 2),
]

# Benchmark independiente del piloto ML (ml/test_pilotos_ml.js, 9.600 batallas)
ML_ESCENARIOS = [
    "Á0 1v1", "Á4 1v1", "Á6 1v1", "Á6 2v2",
    "Á6 4v4", "Á6 4v2", "Á9 1v1", "Á9 4v4",
]
# Medias globales por clase reportadas por el benchmark (ponderadas por batallas)
ML_MEDIAS = {
    "cazador": (90.6, 96.2),
    "destructor": (93.1, 98.8),
    "guardian": (95.0, 99.2),
    "cronomante": (73.3, 90.8),
    "futurista": (94.6, 99.4),
    "chaman": (62.7, 97.9),
    "segador": (88.8, 95.8),
    "aberrante": (88.8, 96.7),
    "velocista": (87.5, 96.9),
    "tormenta": (83.5, 90.6),
}
ML_PARES = {
    "cazador": [(97, 100), (90, 95), (88, 97), (93, 100), (97, 98), (90, 97), (80, 87), (90, 97)],
    "destructor": [(100, 100), (97, 100), (97, 100), (95, 100), (97, 100), (82, 100), (85, 92), (93, 98)],
    "guardian": [(100, 97), (100, 100), (100, 100), (95, 100), (98, 100), (78, 97), (98, 100), (90, 100)],
    "cronomante": [(67, 97), (65, 87), (50, 90), (85, 100), (98, 98), (88, 97), (53, 63), (80, 95)],
    "futurista": [(97, 100), (100, 100), (98, 100), (98, 100), (100, 100), (85, 100), (90, 98), (88, 97)],
    "chaman": [(92, 100), (38, 100), (28, 100), (75, 100), (98, 100), (72, 92), (15, 95), (83, 97)],
    "segador": [(97, 98), (92, 98), (90, 98), (95, 100), (100, 100), (78, 98), (70, 77), (88, 97)],
    "aberrante": [(87, 93), (93, 95), (90, 98), (87, 98), (97, 100), (68, 97), (95, 97), (93, 95)],
    "velocista": [(97, 97), (85, 97), (92, 100), (93, 97), (98, 100), (72, 92), (78, 93), (85, 100)],
    "tormenta": [(90, 87), (93, 93), (70, 90), (92, 97), (95, 100), (78, 92), (68, 68), (82, 98)],
}

# Paleta
TEXTO = "#243447"
GRIS = "#7F8C8D"
GRID = "#D9DEE3"
PS_COLOR = "#2E86AB"
RS_COLOR = "#3A5A98"
AG_COLOR = "#F39C12"
RC_COLOR = "#8E44AD"
AZUL = "#2E86AB"
TEAL = "#2A9D8F"
CORAL = "#E76F51"
VERDE = "#1E8449"
ROJO = "#C0392B"
AMARILLO = "#F1C40F"
ARQ_COLOR = {"Vanguardia": "#2E86AB", "Duelista": "#E67E22", "Estratega": "#27AE60"}

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 9,
    "axes.titlesize": 11.5,
    "axes.titleweight": "bold",
    "axes.titlecolor": TEXTO,
    "axes.labelsize": 9,
    "axes.labelcolor": TEXTO,
    "axes.edgecolor": "#B7C1C9",
    "axes.linewidth": 0.8,
    "xtick.labelsize": 8.5,
    "ytick.labelsize": 8.5,
    "xtick.color": TEXTO,
    "ytick.color": TEXTO,
    "legend.fontsize": 8,
    "legend.frameon": False,
    "figure.facecolor": "white",
    "savefig.facecolor": "white",
})


# ---------------------------------------------------------------------------
# Agregacion de datos
# ---------------------------------------------------------------------------

def calc(triples, keys=("V", "D", "E")):
    """Agrega triples y devuelve porcentajes/medias con la formula del estudio."""
    n = w1 = w2 = s = v = cic = ra = rg = hu = tt = tm = ts = 0
    for t in triples:
        for k in keys:
            r = t[k]
            n += 1
            w1 += r["w1"]
            w2 += r["w2"]
            s += r["s"]
            v += r["v"]
            cic += r["n"]
            ra += r["ra"]
            rg += r["rg"]
            hu += r["hu"]
            tt += r["tt"]
            tm += r["tm"]
            ts += r["ts"]
    if n == 0:
        return {"n": 0, "sc": 0.0, "c1": 0.0, "c12": 0.0, "v1": 0.0,
                "ra": 0.0, "rg": 0.0, "hu": 0.0, "pctMax": 0.0, "pctLo": 0.0}
    return {
        "n": n,
        "sc": 100.0 * s / n,
        "c1": 100.0 * w1 / n,
        "c12": 100.0 * w2 / n,
        "v1": 100.0 * v / n,
        "ra": ra / cic,
        "rg": rg / cic,
        "hu": hu / cic,
        "pctMax": 100.0 * tm / tt,
        "pctLo": 100.0 * ts / tt,
    }


def _pct_resumen(item):
    return {
        "n": item["n"],
        "sc": item["sc"] * 100.0,
        "scCI": item["scCI"] * 100.0,
        "c1": item["c1"] * 100.0,
        "c12": item["c12"] * 100.0,
        "ra": item["ra"],
        "rg": item["rg"],
        "hu": item["habs"],
        "pctLo": item["rcSeco"] * 100.0,
        "vivo": item["vivo"] * 100.0,
        "dano": item["dano"],
    }


def resumir_estudio(data):
    """Resume un estudio completo sin conservar las triples crudas."""
    meta = data["meta"]
    res = data["resumen"]
    trips = data["triples"]
    clases = list(meta["clases"])

    arquetipos = {}
    for item in res["arquetipos"]:
        arquetipos[item["arquetipo"]] = _pct_resumen(item)

    clases_res = {}
    for item in res["clases"]:
        clases_res[item["clase"]] = _pct_resumen(item)

    formatos = {}
    for f in res["formatos"]:
        formatos[f["id"]] = {
            "global": _pct_resumen(f["global"]),
            "porAnima": {str(pa["anima"]): _pct_resumen(pa) for pa in f["porAnima"]},
        }

    clase_formato = {}
    for c in clases:
        clase_formato[c] = {}
        for fi, fid in enumerate(FORMATOS_ID):
            x = calc([t for t in trips if t["clase"] == c and t["f"] == fi])
            clase_formato[c][fid] = {"sc": x["sc"], "c1": x["c1"], "c12": x["c12"]}

    criticos = {}
    for c in clases:
        criticos[c] = {}
        for clave, _etq, fi, ai in CRITICOS:
            x = calc([t for t in trips if t["clase"] == c and t["f"] == fi and t["a"] == ai])
            criticos[c][clave] = {"sc": x["sc"], "c1": x["c1"], "c12": x["c12"], "n": x["n"]}

    arq_anima = {}
    for aname in ARQUETIPOS:
        k = ARQ_CLAVE[aname]
        arq_anima[aname] = {}
        for ai, an in enumerate([1, 5, 9]):
            x = calc([t for t in trips if t["a"] == ai], keys=(k,))
            arq_anima[aname][str(an)] = {
                "ra": x["ra"], "rcSeco": x["pctLo"], "sc": x["sc"],
                "c1": x["c1"], "c12": x["c12"],
            }

    global_res = calc(trips)
    metricas = {
        "global": global_res["sc"],
        "vanguardia": arquetipos["Vanguardia"]["sc"],
        "duelista": arquetipos["Duelista"]["sc"],
        "estratega": arquetipos["Estratega"]["sc"],
        "jefes_4v2_a9": calc([t for t in trips if t["f"] == 5 and t["a"] == 2])["sc"],
        "horda_4v8_a5": calc([t for t in trips if t["f"] == 3 and t["a"] == 1])["sc"],
        "horda_4v8_a9": calc([t for t in trips if t["f"] == 3 and t["a"] == 2])["sc"],
    }

    return {
        "meta": {
            "titulo": meta.get("titulo", ""),
            "fecha_estudio": meta.get("fecha", ""),
            "triples": meta.get("triples", len(trips)),
            "cadenas": meta.get("cadenas", 0),
            "seed": meta.get("seedBaseFormula", ""),
        },
        "arquetipos": arquetipos,
        "clases": clases_res,
        "formatos": formatos,
        "clase_formato": clase_formato,
        "criticos": criticos,
        "arq_anima": arq_anima,
        "pareado": res["pareado"],
        "metricas7": metricas,
    }


def resumir_builds(nuevas, anteriores):
    def _build(b):
        nivel_rc = [i + 1 for i, stat in enumerate(b["orden"]) if stat == "rc"]
        return {
            "pesos": {k: int(v) for k, v in b["pesos"].items()},
            "orden": list(b["orden"]),
            "ptsIniciales": {k: int(v) for k, v in b["ptsIniciales"].items()},
            "rc_total": int(b["ptsIniciales"]["rc"] + b["orden"].count("rc")),
            "rc_ultimo_nivel": max(nivel_rc) if nivel_rc else 0,
        }

    out = {"nuevas": {}, "anteriores": {}, "reparto_global": {}}
    for c in nuevas:
        out["nuevas"][c] = _build(nuevas[c])
    for c in anteriores:
        out["anteriores"][c] = _build(anteriores[c])
    total = 90.0
    for stat, nombre in [("ps", "ps"), ("rs", "rs"), ("ag", "ag"), ("rc", "rc")]:
        out["reparto_global"][stat] = round(
            100.0 * sum(b["pesos"][stat] for b in out["nuevas"].values()) / total, 1
        )
    return out


def resumen_ml():
    """Benchmark ML embebido (datos verificados de ml/test_pilotos_ml.js)."""
    clases = {}
    for c, pares in ML_PARES.items():
        h_media, m_media = ML_MEDIAS[c]
        clases[c] = {
            "pares": [[int(a), int(b)] for a, b in pares],
            "media_heur": float(h_media),
            "media_ml": float(m_media),
            "ventaja": round(float(m_media - h_media), 1),
        }
    return {
        "escenarios": ML_ESCENARIOS,
        "clases": clases,
        "batallas": 9600,
        "global_heur": round(float(np.mean([v["media_heur"] for v in clases.values()])), 1),
        "global_ml": round(float(np.mean([v["media_ml"] for v in clases.values()])), 1),
    }


def cargar_builds():
    if os.path.exists(RUTA_BUILDS_NUEVAS) and os.path.exists(RUTA_BUILDS_ANT):
        with open(RUTA_BUILDS_NUEVAS, encoding="utf-8") as fh:
            nuevas = json.load(fh)
        with open(RUTA_BUILDS_ANT, encoding="utf-8") as fh:
            anteriores = json.load(fh)
        return resumir_builds(nuevas, anteriores)
    if os.path.exists(RUTA_RESUMEN):
        with open(RUTA_RESUMEN, encoding="utf-8") as fh:
            previo = json.load(fh)
        if "builds" in previo:
            return previo["builds"]
    raise FileNotFoundError(
        "No se encontraron anima_builds.json ni datos_resumen.json con builds."
    )


def construir_datos():
    faltan = [f for f in ARCHIVOS_ESTUDIO.values()
              if not os.path.exists(os.path.join(DIR_TEMP, f))]
    if faltan:
        if not os.path.exists(RUTA_RESUMEN):
            raise FileNotFoundError(
                "Faltan los JSON crudos del estudio y no existe datos_resumen.json: "
                + ", ".join(faltan)
            )
        print("[info] JSON crudos no disponibles; se usa datos_resumen.json.")
        with open(RUTA_RESUMEN, encoding="utf-8") as fh:
            return json.load(fh), False

    print("[info] Agregando los 3 estudios pareados y las builds...")
    configs = {}
    for nombre, archivo in ARCHIVOS_ESTUDIO.items():
        with open(os.path.join(DIR_TEMP, archivo), encoding="utf-8") as fh:
            configs[nombre] = resumir_estudio(json.load(fh))

    datos = {
        "meta": {
            "titulo": "Resultados del run 2026-11-27",
            "generado": datetime.now().isoformat(timespec="seconds"),
            "fuentes": list(ARCHIVOS_ESTUDIO.values()),
            "triples_por_config": 4320,
            "cadenas_por_config": 12960,
            "configuraciones": {
                "preopt": "Builds antiguas + piloto ML actual",
                "postopt": "Builds nuevas + piloto ML actual (ACTIVA)",
                "retrained": "Builds nuevas + reentreno v3 (descartada)",
            },
        },
        "builds": cargar_builds(),
        "configs": configs,
        "ml_benchmark": resumen_ml(),
    }
    with open(RUTA_RESUMEN, "w", encoding="utf-8") as fh:
        json.dump(datos, fh, ensure_ascii=False, indent=1)
    print("[ok] datos_resumen.json (%d KB)" % (os.path.getsize(RUTA_RESUMEN) // 1024))
    return datos, True


# ---------------------------------------------------------------------------
# Utilidades de estilo
# ---------------------------------------------------------------------------

def encabezado(fig, titulo, subtitulo):
    h = fig.get_figheight()
    fig.text(0.5, 1.0 - 0.28 / h, titulo, ha="center", va="top",
             fontsize=17, fontweight="bold", color=TEXTO)
    if subtitulo:
        fig.text(0.5, 1.0 - 0.64 / h, subtitulo, ha="center", va="top",
                 fontsize=9.5, color="#566573")


def limpiar_ejes(ax, grid_axis="y"):
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.grid(axis=grid_axis, color=GRID, linewidth=0.6, alpha=0.75)
    ax.set_axisbelow(True)


def color_texto_heatmap(im, valor):
    r, g, b, _ = im.cmap(im.norm(valor))
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    return "#FFFFFF" if lum < 0.46 else "#1B2631"


def fmt_p(p):
    if p is None:
        return "s/d"
    if p < 0.001:
        return "p < 0.001"
    return "p = %.3f" % p


def fmt_delta(v, decimales=1):
    if abs(v) < 0.05:
        return "0.0 pp"
    return ("%+.*f pp") % (decimales, v)


def guardar(fig, nombre):
    ruta = os.path.join(DIR_SALIDA, nombre)
    fig.savefig(ruta, dpi=180, bbox_inches="tight", facecolor="white")
    plt.close(fig)
    print("[ok] %s (%d KB)" % (nombre, os.path.getsize(ruta) // 1024))


# ---------------------------------------------------------------------------
# Figura 1 - Builds optimas de Anima
# ---------------------------------------------------------------------------

def figura_01(datos):
    post = datos["configs"]["postopt"]["clases"]
    nuevas = datos["builds"]["nuevas"]
    orden = sorted(NOMBRES, key=lambda c: post[c]["sc"], reverse=True)

    fig = plt.figure(figsize=(15, 6.5))
    gs = fig.add_gridspec(1, 2, width_ratios=[1.32, 1.0], wspace=0.14)
    ax1 = fig.add_subplot(gs[0, 0])
    ax2 = fig.add_subplot(gs[0, 1])
    fig.subplots_adjust(top=0.815, bottom=0.145, left=0.085, right=0.985)

    encabezado(
        fig,
        "Nuevas Builds Óptimas de Ánima (Ánima 1 → Ánima 9)",
        "Reparto global (90 pts): Vida (PS) 41.1% · Resistencia (RS) 41.1% · "
        "Aguante (AG) 10.0% · Resonancia (RC) 7.8%",
    )

    # Panel A: barras apiladas
    y = np.arange(len(orden))
    componentes = [
        ("ps", "Vida (PS)", PS_COLOR),
        ("rs", "Resistencia (RS)", RS_COLOR),
        ("ag", "Aguante (AG)", AG_COLOR),
        ("rc", "Resonancia (RC)", RC_COLOR),
    ]
    left = np.zeros(len(orden))
    for stat, etiqueta, color in componentes:
        vals = np.array([nuevas[c]["pesos"][stat] for c in orden], dtype=float)
        ax1.barh(y, vals, left=left, height=0.66, color=color,
                 edgecolor="white", linewidth=0.9, label=etiqueta, zorder=3)
        for yi, v, l0 in zip(y, vals, left):
            if v >= 1:
                ax1.text(l0 + v / 2.0, yi, "%d" % int(v), ha="center", va="center",
                         color="white", fontsize=8.2, fontweight="bold", zorder=4)
        left += vals

    ax1.set_yticks(y)
    ax1.set_yticklabels([NOMBRES[c] for c in orden], fontsize=9.2)
    ax1.set_ylim(len(orden) - 0.45, -0.95)
    ax1.set_xlim(0, 14.7)
    ax1.set_xticks(range(0, 10))
    ax1.set_xlabel("Puntos de Ánima asignados (9 por clase)")
    limpiar_ejes(ax1, grid_axis="x")
    ax1.set_title("A · Composición de las builds nuevas", loc="left", pad=10)

    ax1.text(9.55, -0.78, "Efecto del rediseño de RC", fontsize=7.8,
             fontweight="bold", color="#566573", ha="left", va="center")

    def _pasivo(rc_max):
        return max(0, min(5, (rc_max - 6) // 3))

    for yi, c in zip(y, orden):
        b = nuevas[c]
        rc_ini = int(b["ptsIniciales"]["rc"])
        rc_a9 = int(b["orden"].count("rc"))
        rc0 = 6 + rc_ini
        rc9 = 6 + rc_ini + rc_a9
        p0 = _pasivo(rc0)
        p9 = _pasivo(rc9)
        if c == "guardian":
            p0 = min(p0, 1)
            p9 = min(p9, 1)
        nota = "RC máx %d→%d | Pasivo %d→%d/t" % (rc0, rc9, p0, p9)
        if c == "guardian":
            nota += " (tope)"
        sube = p9 > p0
        ax1.text(
            9.55, yi, nota, fontsize=6.9, ha="left", va="center", zorder=5,
            fontweight="bold" if sube else "normal",
            color=RC_COLOR if sube else "#4D5656",
            bbox=(dict(boxstyle="round,pad=0.18", fc="#F4ECF7", ec="none")
                  if sube else None),
        )
    ax1.axvline(9.35, color="#BDC3C7", lw=0.7, ls=":", zorder=1)

    ax1.legend(loc="upper center", bbox_to_anchor=(0.45, -0.105), ncol=4,
               fontsize=8, handlelength=1.4, columnspacing=1.3,
               handletextpad=0.5)

    # Panel B: rejilla de progresion
    colores = {"ps": PS_COLOR, "rs": RS_COLOR, "ag": AG_COLOR, "rc": RC_COLOR}
    etiquetas = {"ps": "PS", "rs": "RS", "ag": "AG", "rc": "RC"}
    matriz = [nuevas[c]["orden"] for c in orden]
    rgb = np.array([[to_rgba(colores[s])[:3] for s in fila] for fila in matriz])
    ax2.imshow(rgb, aspect="auto", interpolation="nearest")

    for i, fila in enumerate(matriz):
        for j, stat in enumerate(fila):
            ax2.text(j, i, etiquetas[stat], ha="center", va="center",
                     color="white", fontsize=7.6, fontweight="bold")
    ax2.set_xticks(range(9))
    ax2.set_xticklabels(["Á%d" % i for i in range(1, 10)], fontsize=8.2)
    ax2.set_yticks(range(len(orden)))
    ax2.set_yticklabels([NOMBRES[c] for c in orden], fontsize=8.6)
    ax2.set_xticks(np.arange(-0.5, 9, 1), minor=True)
    ax2.set_yticks(np.arange(-0.5, len(orden), 1), minor=True)
    ax2.grid(which="minor", color="white", linewidth=1.6)
    ax2.tick_params(which="minor", length=0)
    ax2.tick_params(which="major", length=0)
    for spine in ax2.spines.values():
        spine.set_visible(False)
    ax2.set_xlabel("Nivel de Ánima alcanzado")
    ax2.set_title("B · Estadística elegida nivel a nivel", loc="left", pad=10)

    guardar(fig, "01_builds_anima_optimas.png")


# ---------------------------------------------------------------------------
# Figura 2 - Arquetipos de RC y economia
# ---------------------------------------------------------------------------

def figura_02(datos):
    pre = datos["configs"]["preopt"]
    post = datos["configs"]["postopt"]

    fig = plt.figure(figsize=(16, 9.5))
    gs = fig.add_gridspec(2, 2, hspace=0.34, wspace=0.22)
    axA = fig.add_subplot(gs[0, 0])
    axB = fig.add_subplot(gs[0, 1])
    axC = fig.add_subplot(gs[1, 0])
    axD = fig.add_subplot(gs[1, 1])
    fig.subplots_adjust(top=0.855, bottom=0.07, left=0.10, right=0.985)

    encabezado(
        fig,
        "Balance de los 3 Arquetipos de RC y Economía por Nivel de Ánima",
        "12.960 cadenas pareadas (4.320 triples CRN) · Regla RC pasivo universal "
        "(6→0..21→5) + Estratega AS +2 / AP +5",
    )

    # Panel A: metricas por arquetipo
    x = np.arange(len(ARQUETIPOS))
    ancho = 0.24
    series = [
        ("sc", "Puntuación media", AZUL),
        ("c1", "Victoria 1.er combate", "#48C9B0"),
        ("c12", "Victoria 2 combates seguidos", "#F5B041"),
    ]
    for i, (clave, etiqueta, color) in enumerate(series):
        vals = [post["arquetipos"][a][clave] for a in ARQUETIPOS]
        pos = x + (i - 1) * ancho
        axA.bar(pos, vals, width=ancho, color=color, label=etiqueta,
                edgecolor="white", linewidth=0.7, zorder=3)
        if clave == "sc":
            cis = [post["arquetipos"][a]["scCI"] for a in ARQUETIPOS]
            axA.errorbar(pos, vals, yerr=cis, fmt="none", ecolor="#566573",
                         elinewidth=1.0, capsize=3.5, zorder=5)
        for p, valor in zip(pos, vals):
            axA.text(p, valor / 2.0, "%.1f" % valor, ha="center", va="center",
                     color="white", fontsize=7.4, fontweight="bold", zorder=6)

    previos = [pre["arquetipos"][a]["sc"] for a in ARQUETIPOS]
    axA.scatter(x - ancho, previos, s=36, marker="o", facecolors="none",
                edgecolors="#34495E", linewidths=1.2, zorder=7,
                label="Builds anteriores (puntuación)")
    for i, a in enumerate(ARQUETIPOS):
        delta = post["arquetipos"][a]["sc"] - pre["arquetipos"][a]["sc"]
        axA.text(x[i] - ancho, post["arquetipos"][a]["sc"] + 4.6,
                 "%+.1f pp" % delta, ha="center", va="bottom",
                 color=VERDE, fontsize=7.6, fontweight="bold", zorder=7)

    axA.set_xticks(x)
    axA.set_xticklabels(ARQUETIPOS, fontsize=9.2)
    axA.set_ylim(0, 130)
    axA.set_yticks(range(0, 101, 20))
    axA.set_ylabel("Porcentaje (%)")
    limpiar_ejes(axA)
    axA.legend(loc="upper center", bbox_to_anchor=(0.5, 1.005), ncol=2,
               fontsize=7.3, columnspacing=1.0, handlelength=1.4)
    axA.set_title("A · Rendimiento de los arquetipos (nuevas vs. anteriores)",
                  loc="left", pad=10)

    # Panel B: forest plot pareado
    pares_pre = pre["pareado"]["pares"]
    pares_post = post["pareado"]["pares"]
    etiquetas = ["Vanguardia − Duelista", "Vanguardia − Estratega", "Duelista − Estratega"]
    color_post = "#1d6f9a"

    for i, (pp, pq) in enumerate(zip(pares_pre, pares_post)):
        yv = 2 - i
        axB.plot([pp["deltaPP"], pq["deltaPP"]], [yv + 0.13, yv - 0.13],
                 color="#D5D8DC", lw=1.1, zorder=1)
        axB.errorbar(pp["deltaPP"], yv + 0.13, xerr=pp["ciPP"], fmt="o",
                     mfc="white", mec="#7F8C8D", ms=7, ecolor="#BDC3C7",
                     elinewidth=1.1, capsize=3, zorder=3,
                     label="Antes (pre-optimización)" if i == 0 else None)
        axB.errorbar(pq["deltaPP"], yv - 0.13, xerr=pq["ciPP"], fmt="o",
                     color=color_post, ms=8.2, ecolor=color_post,
                     elinewidth=1.4, capsize=3.5, zorder=4,
                     label="Ahora (post-optimización)" if i == 0 else None)
        axB.text(4.05, yv, "%s  →  %s" % (fmt_p(pp["p"]), fmt_p(pq["p"])),
                 ha="left", va="center", fontsize=7.4, color="#4D5656")

    axB.axvline(0, color="#566573", lw=1.1, ls="--", zorder=2)
    axB.set_yticks([2, 1, 0])
    axB.set_yticklabels(etiquetas, fontsize=9.0)
    axB.set_ylim(-0.7, 2.75)
    axB.set_xlim(-0.7, 6.0)
    axB.set_xlabel("Diferencia de puntuación media (pp) con IC95")
    limpiar_ejes(axB, grid_axis="x")
    axB.legend(loc="lower right", fontsize=7.5, framealpha=0.95,
               facecolor="white", edgecolor="none")
    axB.set_title("B · Brecha entre arquetipos: antes vs. ahora", loc="left", pad=10)
    axB.annotate(
        "Empate técnico\n(p = 0.114)",
        xy=(pares_post[0]["deltaPP"], 2 - 0.13), xytext=(1.35, 2.42),
        fontsize=7.6, ha="left", va="center", color="#7D6608",
        bbox=dict(boxstyle="round,pad=0.38", fc="#FCF3CF", ec="#D4AC0D", lw=0.8),
        arrowprops=dict(arrowstyle="->", color="#B7950B", lw=0.8),
        zorder=8,
    )

    # Panel C: RC generado por arquetipo/ciclo
    animas = [1, 5, 9]
    xs = np.array(animas, dtype=float)
    for a in ARQUETIPOS:
        vals = [post["arq_anima"][a][str(an)]["ra"] for an in animas]
        axC.plot(xs, vals, marker="o", markersize=7, linewidth=2.0,
                 color=ARQ_COLOR[a], label=a, zorder=4)
        if a == "Estratega":
            for xv, v in zip(xs, vals):
                axC.annotate("%.2f" % v, (xv, v), textcoords="offset points",
                             xytext=(0, 10), ha="center", fontsize=8.1,
                             color=ARQ_COLOR[a], fontweight="bold")
        else:
            axC.annotate("%.2f" % vals[-1], (xs[-1], vals[-1]),
                         textcoords="offset points", xytext=(11, 0),
                         ha="left", va="center", fontsize=8.1, color=ARQ_COLOR[a])

    axC.set_xticks(animas)
    axC.set_xticklabels(["Ánima 1", "Ánima 5", "Ánima 9"], fontsize=9.0)
    axC.set_xlim(0.4, 10.4)
    axC.set_xlabel("Nivel de Ánima")
    axC.set_ylabel("RC generado por arquetipo y ciclo")
    limpiar_ejes(axC)
    axC.legend(loc="upper left", fontsize=7.9, ncol=3, columnspacing=1.0)
    axC.set_title("C · Economía de RC: generación por ciclo", loc="left", pad=10)

    # Panel D: turnos secos por arquetipo y anima
    ancho_d = 0.24
    for i, a in enumerate(ARQUETIPOS):
        vals = [post["arq_anima"][a][str(an)]["rcSeco"] for an in animas]
        # Offsets amplios: las etiquetas de una barra no deben invadir la
        # barra vecina (que puede ser más alta y taparlas).
        pos = xs + (i - 1) * 0.34
        axD.bar(pos, vals, width=ancho_d, color=ARQ_COLOR[a], label=a,
                edgecolor="white", linewidth=0.7, zorder=3)
        for p, v in zip(pos, vals):
            axD.text(p, v + 1.5, "%.1f" % v, ha="center", va="bottom",
                     fontsize=8.5, color="#34495E")
    axD.set_xticks(animas)
    axD.set_xticklabels(["Ánima 1", "Ánima 5", "Ánima 9"], fontsize=9.0)
    axD.set_ylim(0, 75)
    axD.set_xlim(0.45, 9.55)
    axD.set_ylabel("% de turnos secos (≤ 1 RC)")
    axD.set_xlabel("Nivel de Ánima")
    limpiar_ejes(axD)
    axD.legend(loc="upper right", fontsize=7.9, ncol=3, columnspacing=1.0)
    axD.set_title("D · Sequía de RC: % de turnos con ≤ 1 RC", loc="left", pad=10)

    guardar(fig, "02_arquetipos_rc_y_economia.png")


# ---------------------------------------------------------------------------
# Figura 3 - Ranking de clases y supervivencia
# ---------------------------------------------------------------------------

def figura_03(datos):
    clases = datos["configs"]["postopt"]["clases"]
    orden = sorted(clases, key=lambda c: clases[c]["sc"], reverse=True)
    vals = np.array([clases[c]["sc"] for c in orden])
    cis = np.array([clases[c]["scCI"] for c in orden])

    fig, (axA, axB) = plt.subplots(1, 2, figsize=(16, 7))
    fig.subplots_adjust(top=0.83, bottom=0.195, left=0.095, right=0.985, wspace=0.20)
    encabezado(
        fig,
        "Ranking de las 10 Clases y Relación Daño vs Supervivencia",
        "1.296 cadenas por clase · Post-optimización de builds de Ánima · "
        "Etiquetas: puntuación y Δ pp vs builds anteriores (post-opt − pre-opt)",
    )

    # Panel A: ranking
    y = np.arange(len(orden))
    colores = [CORAL if c == "futurista" else AZUL for c in orden]
    axA.barh(y, vals, height=0.68, color=colores, xerr=cis, capsize=3.5,
             error_kw=dict(elinewidth=1.0, ecolor="#566573"), zorder=3)
    minimo_grupo = float(np.min(vals[1:]))
    maximo_grupo = float(np.max(vals[1:]))
    axA.axvspan(minimo_grupo, maximo_grupo, color="#95A5A6", alpha=0.16, zorder=0)

    pre_clases = datos["configs"]["preopt"]["clases"]
    for i, (c, v) in enumerate(zip(orden, vals)):
        delta = v - pre_clases[c]["sc"]
        signo = "+" if delta >= 0 else "−"
        axA.text(v + cis[i] + 1.0, i,
                 "%.1f%%  (%s%.1f pp)" % (v, signo, abs(delta)),
                 ha="left", va="center", fontsize=8.1,
                 color=(VERDE if delta >= 0 else ROJO),
                 fontweight="bold", zorder=5)
    axA.annotate(
        "Futurista: +11.1 pp sobre el 2.º",
        xy=(vals[0], 0), xytext=(50, -0.82),
        fontsize=8.2, color=CORAL, fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=0.9),
        zorder=6,
    )

    axA.set_yticks(y)
    axA.set_yticklabels([NOMBRES[c] for c in orden], fontsize=9.2)
    axA.set_ylim(len(orden) - 0.4, -1.15)
    axA.set_xlim(0, 108)
    axA.set_xlabel("Puntuación media (%) ± IC95")
    limpiar_ejes(axA, grid_axis="x")
    handles = [
        Patch(facecolor=AZUL, label="Puntuación media ± IC95"),
        Patch(facecolor=CORAL, label="Futurista (outlier)"),
        Patch(facecolor="#95A5A6", alpha=0.25,
              label="Grupo: %.1f%%–%.1f%% (%.1f pp)"
                    % (minimo_grupo, maximo_grupo, maximo_grupo - minimo_grupo)),
    ]
    axA.legend(handles=handles, loc="upper center", bbox_to_anchor=(0.5, -0.115),
               ncol=3, fontsize=7.3, framealpha=0.95, facecolor="white",
               edgecolor="none", columnspacing=1.4, handlelength=1.3)
    axA.set_title("A · Ranking global de las 10 clases", loc="left", pad=10)

    # Panel B: dano vs supervivencia
    dano = np.array([clases[c]["dano"] for c in orden])
    vivo = np.array([clases[c]["vivo"] for c in orden])
    score = np.array([clases[c]["sc"] for c in orden])
    tam = 120 + (score - score.min()) * 11

    sc = axB.scatter(dano, vivo, s=tam, c=score, cmap="viridis",
                     edgecolor="white", linewidth=1.2, zorder=4,
                     vmin=62, vmax=88)

    desplazamientos = {
        "futurista": (12, 6),
        "guardian": (-12, -12),
        "aberrante": (-3, 13),
        "chaman": (2, -16),
        "destructor": (10, 5),
        "segador": (-10, -16),
        "velocista": (11, 3),
        "cazador": (9, -13),
        "tormenta": (-11, -13),
        "cronomante": (10, -10),
    }
    for c, xv, yv in zip(orden, dano, vivo):
        dx, dy = desplazamientos[c]
        axB.annotate(
            NOMBRES[c], (xv, yv), textcoords="offset points", xytext=(dx, dy),
            fontsize=8.2, color="#2C3E50", fontweight="bold",
            arrowprops=dict(arrowstyle="-", color="#AAB7B8", lw=0.6,
                            shrinkA=3, shrinkB=3),
            zorder=6,
        )

    med_dano = float(np.median(dano))
    med_vivo = float(np.median(vivo))
    axB.axvline(med_dano, color="#7F8C8D", lw=1.0, ls="--", zorder=1)
    axB.axhline(med_vivo, color="#7F8C8D", lw=1.0, ls="--", zorder=1)
    axB.plot([], [], color="#7F8C8D", lw=1.0, ls="--",
             label="Medianas de referencia (daño y supervivencia)")

    axB.set_xlim(50, 215)
    axB.set_ylim(60, 92)
    axB.set_xlabel("Daño medio por ciclo")
    axB.set_ylabel("% sigue vivo al acabar el 1.er combate")
    limpiar_ejes(axB, grid_axis="both")
    axB.legend(loc="lower left", fontsize=7.6, framealpha=0.95,
               facecolor="white", edgecolor="none")
    axB.set_title("B · Daño vs. supervivencia (color y tamaño = puntuación)",
                  loc="left", pad=10)
    cbar = fig.colorbar(sc, ax=axB, fraction=0.046, pad=0.02)
    cbar.set_label("Puntuación media (%)", fontsize=8.5)
    cbar.ax.tick_params(labelsize=7.6)

    guardar(fig, "03_ranking_clases_y_supervivencia.png")


# ---------------------------------------------------------------------------
# Figura 4 - Formatos por Anima
# ---------------------------------------------------------------------------

def figura_04(datos):
    pre = datos["configs"]["preopt"]["formatos"]
    post = datos["configs"]["postopt"]["formatos"]
    animas = [1, 5, 9]

    fig, axes = plt.subplots(1, 3, figsize=(16.5, 6), sharey=True)
    fig.subplots_adjust(top=0.80, bottom=0.20, left=0.055, right=0.99, wspace=0.09)
    encabezado(
        fig,
        "Rendimiento por Formato de Combate y Nivel de Ánima",
        "Victoria en 1.er combate vs 2 combates seguidos (conservando PS) · "
        "Triángulos: puntuación media con builds anteriores",
    )

    x = np.arange(len(FORMATOS_ORDEN_FIG))
    ancho = 0.36

    for idx, an in enumerate(animas):
        ax = axes[idx]
        c1 = [post[f]["porAnima"][str(an)]["c1"] for f in FORMATOS_ORDEN_FIG]
        c12 = [post[f]["porAnima"][str(an)]["c12"] for f in FORMATOS_ORDEN_FIG]
        prev = [pre[f]["porAnima"][str(an)]["sc"] for f in FORMATOS_ORDEN_FIG]

        ax.bar(x - ancho / 2, c1, width=ancho, color="#5DADE2",
               edgecolor="white", linewidth=0.6, label="Victoria 1.er combate", zorder=3)
        ax.bar(x + ancho / 2, c12, width=ancho, color="#F5B041",
               edgecolor="white", linewidth=0.6, label="Victoria 2 combates seguidos",
               zorder=3)
        ax.scatter(x, prev, s=52, marker="^", color=CORAL, edgecolor="white",
                   linewidth=0.9, zorder=5,
                   label="Puntuación media (builds anteriores)")

        for i, v in enumerate(c1):
            dy = 3.8 if (v >= 99.5 and c12[i] >= 99.5) else (1.8 if v >= 98 else 1.6)
            ax.text(x[i] - ancho / 2, v + dy, "%.1f" % v, ha="center",
                    va="bottom", fontsize=7.8, color="#21618C")
        for i, v in enumerate(c12):
            dy = 1.8 if v >= 98 else 1.6
            dx = ancho / 2
            if abs((v + dy) - prev[i]) < 3.2:
                dx += 0.10
            ax.text(x[i] + dx, v + dy, "%.1f" % v, ha="center",
                    va="bottom", fontsize=7.8, color="#9C640C")

        ax.axhline(50, color="#7F8C8D", lw=1.0, ls="--", zorder=1)
        ax.set_xticks(x)
        ax.set_xticklabels([FORMATOS_ETIQ[f] for f in FORMATOS_ORDEN_FIG], fontsize=7.6)
        ax.set_ylim(0, 114)
        ax.set_yticks(range(0, 101, 20))
        ax.set_xlim(-0.6, 5.6)
        ax.set_title("Ánima %d" % an, fontsize=12.5, pad=10)
        limpiar_ejes(ax)
        if idx == 0:
            ax.set_ylabel("Porcentaje (%)")

        if an == 1:
            ax.annotate(
                "Muro Hordas Á1",
                xy=(4.0, 30), xytext=(4.5, 58),
                fontsize=8.1, fontweight="bold", color="#7B241C",
                ha="center",
                bbox=dict(boxstyle="round,pad=0.3", fc="#FDEDEC",
                          ec="#E6B0AA", lw=0.8),
                arrowprops=dict(arrowstyle="->", color="#C0392B", lw=0.9),
                zorder=7,
            )
        if an == 9:
            ax.annotate(
                "Reto Jefes AZ18\n(+5.6 pp)",
                xy=(2.95, 66), xytext=(3.0, 105.5),
                fontsize=7.9, fontweight="bold", color="#7B241C",
                ha="center",
                bbox=dict(boxstyle="round,pad=0.3", fc="#FDEDEC",
                          ec="#E6B0AA", lw=0.8),
                arrowprops=dict(arrowstyle="->", color="#C0392B", lw=0.9),
                zorder=7,
            )

    handles = [
        Patch(facecolor="#5DADE2", label="Victoria 1.er combate"),
        Patch(facecolor="#F5B041", label="Victoria 2 combates seguidos"),
        Line2D([], [], marker="^", linestyle="none", markersize=7,
               markerfacecolor=CORAL, markeredgecolor="white",
               label="Puntuación media con builds anteriores"),
        Line2D([], [], color="#7F8C8D", lw=1.0, ls="--", label="Umbral 50%"),
    ]
    fig.legend(handles=handles, loc="lower center", ncol=4,
               bbox_to_anchor=(0.5, 0.012), fontsize=8.2,
               handlelength=1.6, columnspacing=1.6)

    guardar(fig, "04_formatos_por_anima.png")


# ---------------------------------------------------------------------------
# Figura 5 - Heatmaps clase x formato y escenarios criticos
# ---------------------------------------------------------------------------

def figura_05(datos):
    post = datos["configs"]["postopt"]
    clases = post["clases"]
    orden = sorted(clases, key=lambda c: clases[c]["sc"], reverse=True)

    fig = plt.figure(figsize=(17, 7.2))
    gs = fig.add_gridspec(1, 2, width_ratios=[1.0, 1.18], wspace=0.16)
    axA = fig.add_subplot(gs[0, 0])
    axB = fig.add_subplot(gs[0, 1])
    fig.subplots_adjust(top=0.825, bottom=0.145, left=0.095, right=0.985)

    encabezado(
        fig,
        "Mapa de Calor: Rendimiento por Clase × Formato y Escenarios Críticos",
        "Post-optimización de builds · Panel A: puntuación media por clase y formato · "
        "Panel B: % victoria en 1.er combate / 2 seguidos",
    )

    cols_a = FORMATOS_ORDEN_FIG
    mat_a = np.array([[post["clase_formato"][c][f]["sc"] for f in cols_a]
                      for c in orden])
    imA = axA.imshow(mat_a, aspect="auto", cmap="RdYlGn", vmin=25, vmax=100)
    for i in range(mat_a.shape[0]):
        for j in range(mat_a.shape[1]):
            valor = mat_a[i, j]
            axA.text(j, i, "%.1f" % valor, ha="center", va="center",
                     fontsize=8.3, color=color_texto_heatmap(imA, valor),
                     fontweight="bold")
    axA.set_xticks(range(len(cols_a)))
    axA.set_xticklabels([FORMATOS_ETIQ[f].replace("\n", " ") for f in cols_a],
                        fontsize=7.7)
    axA.set_yticks(range(len(orden)))
    axA.set_yticklabels([NOMBRES[c] for c in orden], fontsize=8.7)
    axA.tick_params(length=0)
    for spine in axA.spines.values():
        spine.set_visible(False)
    axA.set_title("A · Clase × formato (puntuación media, %)", loc="left", pad=10)
    cbA = fig.colorbar(imA, ax=axA, fraction=0.038, pad=0.018)
    cbA.set_label("Puntuación media (%)", fontsize=8.2)
    cbA.ax.tick_params(labelsize=7.4)

    cols_b = [etq for _clave, etq, _fi, _ai in CRITICOS]
    mat_b = np.zeros((len(orden), len(CRITICOS)))
    for i, c in enumerate(orden):
        for j, (clave, _etq, _fi, _ai) in enumerate(CRITICOS):
            cel = post["criticos"][c][clave]
            mat_b[i, j] = (cel["c1"] + cel["c12"]) / 2.0
    imB = axB.imshow(mat_b, aspect="auto", cmap="RdYlGn", vmin=0, vmax=100)
    for i in range(mat_b.shape[0]):
        for j in range(mat_b.shape[1]):
            c = orden[i]
            clave = CRITICOS[j][0]
            cel = post["criticos"][c][clave]
            axB.text(j, i, "%.0f / %.0f" % (cel["c1"], cel["c12"]),
                     ha="center", va="center", fontsize=7.7,
                     color=color_texto_heatmap(imB, mat_b[i, j]),
                     fontweight="bold")
    axB.set_xticks(range(len(CRITICOS)))
    axB.set_xticklabels(cols_b, fontsize=7.4)
    axB.set_yticks(range(len(orden)))
    axB.set_yticklabels([NOMBRES[c] for c in orden], fontsize=8.3)
    axB.tick_params(length=0)
    for spine in axB.spines.values():
        spine.set_visible(False)
    axB.set_title("B · Escenarios críticos: % 1.er combate / % 2 seguidos",
                  loc="left", pad=10)
    cbB = fig.colorbar(imB, ax=axB, fraction=0.036, pad=0.016)
    cbB.set_label("Puntuación media (C1 + C2) / 2 (%)", fontsize=8.0)
    cbB.ax.tick_params(labelsize=7.4)

    guardar(fig, "05_heatmap_clase_formato_y_duros.png")


# ---------------------------------------------------------------------------
# Figura 6 - ML vs heuristica
# ---------------------------------------------------------------------------

def figura_06(datos):
    ml = datos["ml_benchmark"]
    clases = ml["clases"]
    orden = sorted(ml["clases"], key=lambda c: clases[c]["ventaja"], reverse=True)

    fig = plt.figure(figsize=(16.5, 6.8))
    gs = fig.add_gridspec(1, 2, width_ratios=[1.0, 1.15], wspace=0.17)
    axA = fig.add_subplot(gs[0, 0])
    axB = fig.add_subplot(gs[0, 1])
    fig.subplots_adjust(top=0.815, bottom=0.10, left=0.095, right=0.985)

    encabezado(
        fig,
        "Piloto ML (PPO) vs IA Heurística — Benchmark Independiente",
        "9.600 batallas en grupos mixtos (ml/test_pilotos_ml.js) · "
        "Media global: 85.8% → 96.2% (+10.4 pp)",
    )

    # Panel A: dumbbell
    y = np.arange(len(orden))
    for i, c in enumerate(orden):
        h = clases[c]["media_heur"]
        m = clases[c]["media_ml"]
        axA.hlines(i, h, m, color="#B7DFD8", lw=6.0, zorder=1)
        axA.scatter(h, i, s=52, color="#95A5A6", edgecolor="white",
                    linewidth=0.9, zorder=3)
        axA.scatter(m, i, s=60, color="#1F618D", edgecolor="white",
                    linewidth=0.9, zorder=4)
        axA.text(112, i, "+%.1f pp" % clases[c]["ventaja"], ha="right",
                 va="center", fontsize=8.1, fontweight="bold", color=VERDE)
        axA.text(h - 2.0, i, "%.1f" % h, ha="right", va="center",
                 fontsize=7.3, color="#566573")

    axA.axvline(ml["global_heur"], color="#7F8C8D", lw=1.0, ls="--", zorder=0)
    axA.axvline(ml["global_ml"], color="#1F618D", lw=1.0, ls="--", zorder=0)
    axA.text(ml["global_heur"], -1.05, "Media heurística\n85.8%",
             ha="center", va="center", fontsize=7.3, color="#566573",
             bbox=dict(boxstyle="round,pad=0.25", fc="white", ec="none", alpha=0.9))
    axA.text(ml["global_ml"], -1.05, "Media ML\n96.2%",
             ha="center", va="center", fontsize=7.3, color="#1F618D",
             bbox=dict(boxstyle="round,pad=0.25", fc="white", ec="none", alpha=0.9))
    axA.text(112, -1.05, "Ventaja ML", ha="right", va="center",
             fontsize=7.4, color="#566573", fontweight="bold")

    axA.set_yticks(y)
    axA.set_yticklabels([NOMBRES[c] for c in orden], fontsize=9.0)
    axA.set_ylim(len(orden) - 0.4, -1.45)
    axA.set_xlim(55, 117)
    axA.set_xticks(range(60, 101, 10))
    axA.set_xlabel("Porcentaje de victoria (%)")
    limpiar_ejes(axA, grid_axis="x")
    axA.legend(
        handles=[
            Line2D([], [], marker="o", linestyle="none", markersize=7,
                   markerfacecolor="#95A5A6", markeredgecolor="white",
                   label="IA heurística"),
            Line2D([], [], marker="o", linestyle="none", markersize=7,
                   markerfacecolor="#1F618D", markeredgecolor="white",
                   label="Piloto ML (PPO)"),
            Line2D([], [], color="#B7DFD8", lw=5, label="Ventaja ML"),
        ],
        loc="lower left", fontsize=7.6, framealpha=0.95,
        facecolor="white", edgecolor="none",
    )
    axA.set_title("A · Clases ordenadas por ventaja del piloto ML", loc="left", pad=10)

    # Panel B: heatmap de delta por escenario
    escenarios = ml["escenarios"]
    mat_delta = np.zeros((len(orden), len(escenarios)))
    mat_ml = np.zeros((len(orden), len(escenarios)))
    for i, c in enumerate(orden):
        for j, (h, m) in enumerate(clases[c]["pares"]):
            mat_ml[i, j] = m
            mat_delta[i, j] = m - h

    norm = TwoSlopeNorm(vmin=-10, vcenter=0, vmax=80)
    im = axB.imshow(mat_delta, aspect="auto", cmap="RdYlGn", norm=norm)
    for i in range(mat_delta.shape[0]):
        for j in range(mat_delta.shape[1]):
            d = mat_delta[i, j]
            signo = "(0)" if abs(d) < 0.5 else "(%+.0f)" % d
            axB.text(j, i, "%.0f%%\n%s" % (mat_ml[i, j], signo),
                     ha="center", va="center", fontsize=7.0,
                     color=color_texto_heatmap(im, d), fontweight="bold")
    axB.set_xticks(range(len(escenarios)))
    axB.set_xticklabels(escenarios, fontsize=7.4)
    axB.set_yticks(range(len(orden)))
    axB.set_yticklabels([NOMBRES[c] for c in orden], fontsize=8.3)
    axB.tick_params(length=0)
    for spine in axB.spines.values():
        spine.set_visible(False)
    axB.set_title("B · Ventaja ML por clase y escenario (ML% y Δpp)", loc="left", pad=10)
    cb = fig.colorbar(im, ax=axB, fraction=0.036, pad=0.016)
    cb.set_label("Δ ventaja ML (pp)", fontsize=8.2)
    cb.ax.tick_params(labelsize=7.4)

    guardar(fig, "06_ml_vs_heuristica.png")


# ---------------------------------------------------------------------------
# Figura 7 - Comparativa de 3 configuraciones
# ---------------------------------------------------------------------------

def figura_07(datos):
    configs = datos["configs"]
    nombres_cfg = ["preopt", "postopt", "retrained"]
    etiquetas_cfg = [
        "1 · Antiguas + ML actual",
        "2 · Nuevas + ML actual (ACTIVA)",
        "3 · Nuevas + reentreno v3",
    ]
    colores_cfg = ["#AEB6BF", AZUL, CORAL]

    metricas = [
        ("global", "Global"),
        ("vanguardia", "Vanguardia"),
        ("duelista", "Duelista"),
        ("estratega", "Estratega"),
        ("jefes_4v2_a9", "Jefes 4v2\nÁ9"),
        ("horda_4v8_a5", "Horda 4v8\nÁ5"),
        ("horda_4v8_a9", "Horda 4v8\nÁ9"),
    ]

    fig = plt.figure(figsize=(16, 6.8))
    gs = fig.add_gridspec(1, 2, width_ratios=[1.12, 1.0], wspace=0.24)
    axA = fig.add_subplot(gs[0, 0])
    axB = fig.add_subplot(gs[0, 1])
    fig.subplots_adjust(top=0.815, bottom=0.205, left=0.105, right=0.985)

    encabezado(
        fig,
        "Comparativa de las 3 Configuraciones Evaluadas (Selección de Modelo Activo)",
        "12.960 cadenas pareadas CRN · Decisión: se conserva Config 2 "
        "(Builds nuevas + Pilotos ML actuales)",
    )

    # Panel A: barras agrupadas por metrica
    x = np.arange(len(metricas))
    ancho = 0.25
    for i, cfg in enumerate(nombres_cfg):
        vals = [configs[cfg]["metricas7"][clave] for clave, _etq in metricas]
        pos = x + (i - 1) * ancho
        alpha = 1.0 if cfg == "postopt" else 0.55
        borde = "#1B4F72" if cfg == "postopt" else "white"
        grosor = 1.3 if cfg == "postopt" else 0.7
        axA.bar(pos, vals, width=ancho, color=colores_cfg[i], alpha=alpha,
                edgecolor=borde, linewidth=grosor, label=etiquetas_cfg[i],
                zorder=3)
        if cfg == "postopt":
            for p, v in zip(pos, vals):
                axA.text(p, v + 1.1, "%.1f" % v, ha="center", va="bottom",
                         fontsize=7.2, color="#1B4F72", fontweight="bold")

    axA.set_xticks(x)
    axA.set_xticklabels([etq for _clave, etq in metricas], fontsize=8.0)
    axA.set_ylim(0, 94)
    axA.set_yticks(range(0, 81, 20))
    axA.set_ylabel("Puntuación media (%)")
    limpiar_ejes(axA)
    axA.legend(loc="upper center", bbox_to_anchor=(0.5, 1.005), ncol=3,
               fontsize=7.2, columnspacing=1.1, handlelength=1.3)
    axA.set_title("A · Métricas clave de las 3 configuraciones", loc="left", pad=10)

    # Panel B: impacto por clase
    clases = configs["postopt"]["clases"]
    orden = sorted(clases, key=lambda c: (
        configs["postopt"]["clases"][c]["sc"] - configs["preopt"]["clases"][c]["sc"]
    ), reverse=True)
    delta_builds = [configs["postopt"]["clases"][c]["sc"] - configs["preopt"]["clases"][c]["sc"]
                    for c in orden]
    delta_retrain = [configs["retrained"]["clases"][c]["sc"] - configs["postopt"]["clases"][c]["sc"]
                     for c in orden]

    y = np.arange(len(orden))
    alto = 0.38
    axB.barh(y - alto / 2, delta_builds, height=alto, color=TEAL,
             edgecolor="white", linewidth=0.6,
             label="Impacto builds nuevas (Config 2 − Config 1)", zorder=3)
    axB.barh(y + alto / 2, delta_retrain, height=alto, color=CORAL,
             edgecolor="white", linewidth=0.6,
             label="Impacto reentreno v3 (Config 3 − Config 2)", zorder=3)
    axB.axvline(0, color="#566573", lw=1.1, zorder=2)

    for yi, v in zip(y - alto / 2, delta_builds):
        axB.text(v + (0.13 if v >= 0 else -0.13), yi, "%+.1f" % v,
                 ha=("left" if v >= 0 else "right"), va="center",
                 fontsize=7.4, color="#145A4E", fontweight="bold")
    for yi, v in zip(y + alto / 2, delta_retrain):
        axB.text(v + (0.13 if v >= 0 else -0.13), yi, "%+.1f" % v,
                 ha=("left" if v >= 0 else "right"), va="center",
                 fontsize=7.4, color="#922B21", fontweight="bold")

    lim_izq = min(delta_retrain + delta_builds + [-1.0]) - 0.9
    lim_der = max(delta_retrain + delta_builds + [1.0]) + 0.9
    axB.set_xlim(lim_izq, lim_der)
    axB.set_yticks(y)
    axB.set_yticklabels([NOMBRES[c] for c in orden], fontsize=8.8)
    axB.set_ylim(len(orden) - 0.4, -0.6)
    axB.set_xlabel("Diferencia de puntuación media (pp)")
    limpiar_ejes(axB, grid_axis="x")
    axB.legend(loc="upper center", bbox_to_anchor=(0.5, -0.155), ncol=2,
               fontsize=7.2, columnspacing=2.0, handlelength=1.4)
    axB.set_title("B · Impacto por clase: builds vs. reentreno", loc="left", pad=10)

    guardar(fig, "07_comparativa_3_configuraciones.png")


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    os.makedirs(DIR_SALIDA, exist_ok=True)
    datos, recien_agregado = construir_datos()

    print("[info] Generando figuras...")
    figura_01(datos)
    figura_02(datos)
    figura_03(datos)
    figura_04(datos)
    figura_05(datos)
    figura_06(datos)
    figura_07(datos)

    print("[info] Comprobación de salidas:")
    esperados = [
        "datos_resumen.json",
        "01_builds_anima_optimas.png",
        "02_arquetipos_rc_y_economia.png",
        "03_ranking_clases_y_supervivencia.png",
        "04_formatos_por_anima.png",
        "05_heatmap_clase_formato_y_duros.png",
        "06_ml_vs_heuristica.png",
        "07_comparativa_3_configuraciones.png",
    ]
    for nombre in esperados:
        ruta = os.path.join(DIR_SALIDA, nombre)
        estado = "OK" if os.path.exists(ruta) and os.path.getsize(ruta) > 0 else "FALTA"
        print("  %-42s %s (%d KB)" % (nombre, estado, os.path.getsize(ruta) // 1024
                                      if os.path.exists(ruta) else 0))

    # Resumen de control (util para verificar las cifras contra el informe)
    post = datos["configs"]["postopt"]
    print("\n[control] Global post-opt: %.2f%% | Pre-opt: %.2f%% | Retrained: %.2f%%" % (
        post["metricas7"]["global"],
        datos["configs"]["preopt"]["metricas7"]["global"],
        datos["configs"]["retrained"]["metricas7"]["global"],
    ))
    print("[control] Arquetipos post-opt: " + " | ".join(
        "%s %.2f%%" % (a, post["arquetipos"][a]["sc"]) for a in ARQUETIPOS))
    print("[control] Estratega RC/ciclo Á1->Á9: %.2f -> %.2f -> %.2f" % tuple(
        post["arq_anima"]["Estratega"][str(a)]["ra"] for a in (1, 5, 9)))
    print("[control] Estratega turnos secos Á9: %.1f%% | Vang: %.1f%% | Duel: %.1f%%" % (
        post["arq_anima"]["Estratega"]["9"]["rcSeco"],
        post["arq_anima"]["Vanguardia"]["9"]["rcSeco"],
        post["arq_anima"]["Duelista"]["9"]["rcSeco"],
    ))
    print("[control] ML global: %.1f%% vs %.1f%% (+%.1f pp)" % (
        datos["ml_benchmark"]["global_heur"],
        datos["ml_benchmark"]["global_ml"],
        datos["ml_benchmark"]["global_ml"] - datos["ml_benchmark"]["global_heur"],
    ))


if __name__ == "__main__":
    main()
