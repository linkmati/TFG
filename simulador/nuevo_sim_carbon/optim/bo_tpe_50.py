#!/usr/bin/env python3
"""optim/bo_tpe_50.py — Wave 7.2 · BO-TPE acotado, 50 evaluaciones.

Diseño congelado de la ola:

  · 15 arranques Sobol (scipy.stats.qmc, sin scramble, seed 42).
  · 35 propuestas TPE (optuna si está instalado; si no, Parzen numpy/scipy).
  · Búsqueda: K=2000 simulaciones por candidato con seed 42.
  · Validación: top-3 por pérdida de búsqueda, K=10000 repartidas entre las
    seeds 42-46 (2000 por seed).
  · Pérdida: (Brier + ECE + MAE/19)/3 + λ·(max(0, 0.75−w_AZ1) +
    max(0, w_AZ20−0.35)), λ=1.
  · Caché JSONL append-only en optim/cache_bo50.jsonl (búsqueda) y
    optim/cache_bo50_val.jsonl (validación). Una clave = params + K + seeds.

El motor real vive en Node (`eval_worker.js`), que se mantiene vivo y atiende
peticiones JSONL por stdin/stdout. Este driver nunca simula por su cuenta.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import random
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import numpy as np

DIR = Path(__file__).resolve().parent
WORKER = DIR / "eval_worker.js"
CACHE_BO = DIR / "cache_bo50.jsonl"
CACHE_VAL = DIR / "cache_bo50_val.jsonl"
RESULTADO = DIR / "resultado_bo50.json"

WAVE = "7.2"
VERSION = "7.2.0"
LAMBDA = 1.0
COTA_BAJA = 0.75
COTA_ALTA = 0.35


# ──────────────────────────────────────────────────────────────────────────
# Utilidades numéricas
# ──────────────────────────────────────────────────────────────────────────

def ahora() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def r12(v: float) -> float:
    return round(float(v), 12)


def cargar_jsonl(path: Path) -> list[dict]:
    if not path.exists():
        return []
    out: list[dict] = []
    with path.open("r", encoding="utf-8") as fh:
        for lineno, linea in enumerate(fh, 1):
            limpia = linea.strip()
            if not limpia:
                continue
            try:
                out.append(json.loads(limpia))
            except json.JSONDecodeError as exc:
                raise SystemExit(f"{path}:{lineno}: JSON inválido: {exc}") from exc
    return out


def anexar_jsonl(path: Path, registro: dict) -> None:
    with path.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(registro, sort_keys=True, ensure_ascii=False) + "\n")
        fh.flush()


def clave_eval(params: dict, k: int, seeds: list[int]) -> str:
    canon = {
        "wave": WAVE,
        "version": VERSION,
        "params": {n: r12(v) for n, v in sorted(params.items())},
        "K": int(k),
        "seeds": [int(s) for s in seeds],
    }
    bruto = json.dumps(canon, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(bruto.encode("utf-8")).hexdigest()[:24]


# ──────────────────────────────────────────────────────────────────────────
# Espacio de búsqueda (la spec la publica el worker Node, fuente única)
# ──────────────────────────────────────────────────────────────────────────

class Espacio:
    def __init__(self, spec: dict, nombres: list[str]):
        self.spec = spec
        self.nombres = list(nombres)
        self.d = len(self.nombres)

    def normalizar(self, params: dict | None) -> dict:
        src = params or {}
        out = {}
        for n in self.nombres:
            s = self.spec[n]
            v = src.get(n, s["def"])
            try:
                v = float(v)
            except (TypeError, ValueError):
                v = float(s["def"])
            if not math.isfinite(v):
                v = float(s["def"])
            v = min(float(s["max"]), max(float(s["min"]), v))
            if s["tipo"] == "int":
                v = int(round(v))
            elif s["tipo"] == "bool":
                v = 1 if v >= 0.5 else 0
            out[n] = v
        return out

    def desde_unit(self, u: np.ndarray) -> dict:
        out = {}
        for i, n in enumerate(self.nombres):
            s = self.spec[n]
            x = min(1.0, max(0.0, float(u[i])))
            v = float(s["min"]) + x * (float(s["max"]) - float(s["min"]))
            if s["tipo"] == "int":
                v = int(round(v))
            elif s["tipo"] == "bool":
                v = 1 if x >= 0.5 else 0
            out[n] = v
        return self.normalizar(out)

    def a_unit(self, params: dict) -> np.ndarray:
        p = self.normalizar(params)
        out = []
        for n in self.nombres:
            s = self.spec[n]
            lo, hi = float(s["min"]), float(s["max"])
            out.append(0.0 if hi == lo else min(1.0, max(0.0, (p[n] - lo) / (hi - lo))))
        return np.asarray(out, dtype=float)


# ──────────────────────────────────────────────────────────────────────────
# Worker Node persistente
# ──────────────────────────────────────────────────────────────────────────

class Worker:
    def __init__(self, debug: bool = False):
        if not WORKER.exists():
            raise SystemExit(f"falta el worker: {WORKER}")
        env = dict(os.environ)
        if debug:
            env["BO_DEBUG"] = "1"
        self.proc = subprocess.Popen(
            ["node", str(WORKER)],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=None if debug else subprocess.DEVNULL,
            text=True,
            bufsize=1,
            cwd=str(DIR),
            env=env,
        )
        self.next_id = 1

    def pedir(self, payload: dict) -> dict:
        if self.proc.poll() is not None:
            raise RuntimeError(f"eval_worker terminó con código {self.proc.returncode}")
        assert self.proc.stdin is not None and self.proc.stdout is not None
        payload = dict(payload)
        payload["id"] = self.next_id
        self.next_id += 1
        self.proc.stdin.write(json.dumps(payload, separators=(",", ":")) + "\n")
        self.proc.stdin.flush()
        linea = self.proc.stdout.readline()
        if not linea:
            raise RuntimeError("eval_worker cerró stdout sin responder")
        resp = json.loads(linea)
        if resp.get("id") != payload["id"]:
            raise RuntimeError(f"respuesta fuera de orden: {resp.get('id')} != {payload['id']}")
        if not resp.get("ok"):
            raise RuntimeError("eval_worker: " + str(resp.get("error")))
        return resp

    def spec(self) -> dict:
        return self.pedir({"cmd": "spec"})

    def cerrar(self) -> None:
        try:
            if self.proc.stdin:
                self.proc.stdin.close()
            self.proc.wait(timeout=5)
        except Exception:
            self.proc.kill()


# ──────────────────────────────────────────────────────────────────────────
# Evaluación con caché
# ──────────────────────────────────────────────────────────────────────────

class Evaluador:
    def __init__(self, worker: Worker, espacio: Espacio):
        self.worker = worker
        self.esp = espacio
        self.memo: dict[str, dict] = {}
        for ruta in (CACHE_BO, CACHE_VAL):
            for rec in cargar_jsonl(ruta):
                if rec.get("key"):
                    self.memo[rec["key"]] = rec
        self.nuevas = 0
        self.reusadas = 0

    def evaluar(self, params: dict, k: int, seeds: list[int], tipo: str,
                indice: int, source: str) -> tuple[dict, bool]:
        p = self.esp.normalizar(params)
        seeds = [int(s) for s in seeds]
        key = clave_eval(p, k, seeds)
        if key in self.memo:
            self.reusadas += 1
            rec = self.memo[key]
            if rec.get("loss") is None:
                rec = dict(rec, loss=rec.get("metrics", {}).get("loss"))
            if rec.get("loss") is None:
                raise RuntimeError(f"caché sin pérdida para {key}")
            return rec, True

        t0 = time.time()
        resp = self.worker.pedir({"cmd": "eval", "params": p, "K": int(k), "seeds": seeds})
        metrics = resp["metrics"]
        rec = {
            "wave": WAVE,
            "version": VERSION,
            "type": tipo,
            "i": indice,
            "source": source,
            "key": key,
            "params": p,
            "K": int(k),
            "seeds": seeds,
            "loss": metrics["loss"],
            "metrics": metrics,
            "ts": ahora(),
        }
        ruta = CACHE_BO if tipo == "search" else CACHE_VAL
        anexar_jsonl(ruta, rec)
        self.memo[key] = rec
        self.nuevas += 1
        rec = dict(rec)
        rec["_ms"] = (time.time() - t0) * 1000.0
        return rec, False


# ──────────────────────────────────────────────────────────────────────────
# Muestreadores
# ──────────────────────────────────────────────────────────────────────────

def sobol_uniforme(n: int, d: int, seed: int) -> np.ndarray:
    try:
        from scipy.stats.qmc import Sobol
        sampler = Sobol(d=d, scramble=False, seed=seed)
        puntos = sampler.random(n)
        return np.clip(np.asarray(puntos, dtype=float), 0.0, 1.0)
    except Exception:
        # Fallback Halton determinista (base 2,3,5,7,...).
        primos = []
        cand = 2
        while len(primos) < d:
            if all(cand % q for q in range(2, int(cand ** 0.5) + 1)):
                primos.append(cand)
            cand += 1

        def radical(i: int, base: int) -> float:
            f, r = 1.0 / base, 0.0
            while i > 0:
                r += f * (i % base)
                i //= base
                f /= base
            return r

        return np.asarray(
            [[radical(i, b) for b in primos] for i in range(1, n + 1)], dtype=float
        )


def kde_logpdf(valores: np.ndarray, x: float, bw: float) -> float:
    z = (x - valores) / bw
    dens = np.exp(-0.5 * z * z).sum() / (len(valores) * bw * math.sqrt(2.0 * math.pi))
    return math.log(max(dens, 1e-300))


def parzen_tpe_unit(hist: list[tuple[np.ndarray, float]], rng: random.Random,
                    n_cand: int = 64) -> np.ndarray:
    """TPE Parzen con núcleos gaussianos independientes por dimensión."""
    orden = sorted(hist, key=lambda t: t[1])
    n = len(orden)
    n_good = max(1, int(math.ceil(0.25 * n)))
    good = orden[:n_good]
    bad = orden[n_good:]
    d = len(good[0][0])
    before = np.asarray([g[0] for g in good], dtype=float)
    after = np.asarray([b[0] for b in bad], dtype=float) if bad else np.empty((0, d))

    def bw_de(col: np.ndarray) -> float:
        sd = float(np.std(col))
        if not math.isfinite(sd) or sd < 1e-9:
            sd = 1.0 / max(2.0, n)
        return max(0.015, 1.06 * sd * (len(col) ** -0.2))

    bws_good = [bw_de(before[:, j]) for j in range(d)]
    bws_bad = [bw_de(after[:, j]) for j in range(d)] if len(after) else []

    mejor: np.ndarray | None = None
    mejor_score = -math.inf
    for _ in range(n_cand):
        if rng.random() < 0.10:
            x = np.asarray([rng.random() for _ in range(d)], dtype=float)
        else:
            base = before[rng.randrange(len(before))]
            x = np.asarray(
                [min(1.0, max(0.0, base[j] + rng.gauss(0.0, bws_good[j]))) for j in range(d)],
                dtype=float,
            )
        lg = sum(kde_logpdf(before[:, j], x[j], bws_good[j]) for j in range(d))
        lb = (
            sum(kde_logpdf(after[:, j], x[j], bws_bad[j]) for j in range(d))
            if len(after)
            else 0.0
        )
        score = lg - lb
        if score > mejor_score:
            mejor_score, mejor = score, x
    assert mejor is not None
    return mejor


class ParzenTPE:
    def __init__(self, espacio: Espacio, seed: int = 42):
        self.esp = espacio
        self.rng = random.Random(seed)
        self.hist: list[tuple[np.ndarray, float]] = []
        self.vistos: set[str] = set()

    def observar(self, params: dict, loss: float) -> None:
        self.hist.append((self.esp.a_unit(params), float(loss)))

    def proponer(self) -> dict:
        for _ in range(300):
            u = parzen_tpe_unit(self.hist, self.rng)
            p = self.esp.desde_unit(u)
            k = json.dumps(p, sort_keys=True)
            if k not in self.vistos:
                self.vistos.add(k)
                return p
        raise RuntimeError("ParzenTPE: no encontró un punto nuevo")


class OptunaTPE:
    def __init__(self, espacio: Espacio, seed: int = 42):
        import optuna

        optuna.logging.set_verbosity(optuna.logging.WARNING)
        self.optuna = optuna
        self.esp = espacio
        self.hist: list[tuple[np.ndarray, float]] = []
        self.vistos: set[str] = set()
        self.study = optuna.create_study(
            direction="minimize",
            sampler=optuna.samplers.TPESampler(seed=seed, n_startup_trials=15),
        )
        self.dists = {}
        for n in espacio.nombres:
            s = espacio.spec[n]
            if s["tipo"] == "bool":
                self.dists[n] = optuna.distributions.CategoricalDistribution([0, 1])
            elif s["tipo"] == "int":
                self.dists[n] = optuna.distributions.IntDistribution(int(s["min"]), int(s["max"]))
            else:
                self.dists[n] = optuna.distributions.FloatDistribution(
                    float(s["min"]), float(s["max"])
                )

    def observar_manual(self, params: dict, loss: float) -> None:
        self.observar(params, loss)
        trial = self.optuna.trial.create_trial(
            params=params, distributions=self.dists, value=float(loss)
        )
        self.study.add_trial(trial)

    def observar(self, params: dict, loss: float) -> None:
        self.hist.append((self.esp.a_unit(params), float(loss)))
        self.vistos.add(json.dumps(params, sort_keys=True))

    def proponer(self) -> dict:
        for _ in range(300):
            trial = self.study.ask()
            params = {}
            for n in self.esp.nombres:
                s = self.esp.spec[n]
                if s["tipo"] == "bool":
                    params[n] = trial.suggest_categorical(n, [0, 1])
                elif s["tipo"] == "int":
                    params[n] = trial.suggest_int(n, int(s["min"]), int(s["max"]))
                else:
                    params[n] = trial.suggest_float(
                        n, float(s["min"]), float(s["max"])
                    )
            params = self.esp.normalizar(params)
            self._TRIAL = trial
            key = json.dumps(params, sort_keys=True)
            if key not in self.vistos:
                self.vistos.add(key)
                return params
            # Duplicado: se cierra el trial con una pérdida enorme para no
            # contaminar el modelo y se propone otro.
            self.study.tell(trial, 1e6)
        raise RuntimeError("OptunaTPE: no encontró un punto nuevo")

    def cerrar(self, loss: float) -> None:
        trial = getattr(self, "_TRIAL", None)
        if trial is not None:
            self.study.tell(trial, float(loss))
            self._TRIAL = None


# ──────────────────────────────────────────────────────────────────────────
# Driver
# ──────────────────────────────────────────────────────────────────────────

def seleccionar_sampler(nombre: str) -> str:
    if nombre in ("parzen", "optuna"):
        return nombre
    try:
        import optuna  # noqa: F401
        return "optuna"
    except Exception:
        return "parzen"


def main() -> int:
    ap = argparse.ArgumentParser(description="Wave 7.2 BO-TPE acotado (50 evals)")
    ap.add_argument("--evals", type=int, default=50)
    ap.add_argument("--startup", type=int, default=15)
    ap.add_argument("--k", type=int, default=2000, help="simulaciones de búsqueda")
    ap.add_argument("--val-k", type=int, default=10000, help="simulaciones de validación")
    ap.add_argument("--search-seed", type=int, default=42)
    ap.add_argument("--val-seeds", default="42,43,44,45,46")
    ap.add_argument("--top", type=int, default=3)
    ap.add_argument("--sampler", choices=["auto", "parzen", "optuna"], default="auto")
    ap.add_argument("--fresh", action="store_true", help="ignora y borra cachés")
    ap.add_argument("--debug", action="store_true")
    args = ap.parse_args()

    if args.evals != 50 or args.startup != 15:
        print("AVISO: la ola fija 50 evals y 15 arranques Sobol; se respeta lo pedido.",
              file=sys.stderr)

    if args.fresh:
        for ruta in (CACHE_BO, CACHE_VAL, RESULTADO):
            if ruta.exists():
                ruta.unlink()

    val_seeds = [int(s) for s in args.val_seeds.split(",") if s.strip()]

    worker = Worker(debug=args.debug)
    try:
        spec_resp = worker.spec()
    except Exception:
        worker.cerrar()
        raise
    espacio = Espacio(spec_resp["spec"], spec_resp["nombres"])
    samplers_disponibles = seleccionar_sampler(args.sampler)
    print(
        f"W7.2 · d={espacio.d} · {args.evals} evals "
        f"({args.startup} Sobol + {args.evals - args.startup} TPE) · "
        f"K={args.k} · seed={args.search_seed} · sampler={samplers_disponibles}",
        flush=True,
    )

    evaluador = Evaluador(worker, espacio)
    records: list[dict] = []

    # Arranques Sobol deterministas.
    U = sobol_uniforme(args.startup, espacio.d, args.search_seed)
    t_start = time.time()
    for i in range(args.startup):
        params = espacio.desde_unit(U[i])
        rec, hit = evaluador.evaluar(
            params, args.k, [args.search_seed], "search", i, "sobol"
        )
        records.append(rec)
        print(
            f"[{i + 1:02d}/{args.evals}] sobol loss={rec['loss']:.6f} "
            f"brier={rec['metrics']['brier']:.4f} ece={rec['metrics']['ece']:.4f} "
            f"mae={rec['metrics']['mae']:.3f} "
            f"w1={rec['metrics']['winrateZ1']:.3f} w20={rec['metrics']['winrateZ20']:.3f}"
            f"{' (cache)' if hit else ''}",
            flush=True,
        )

    # TPE.
    sampler_obj = None
    if samplers_disponibles == "optuna":
        try:
            sampler_obj = OptunaTPE(espacio, seed=args.search_seed)
            for rec in records:
                sampler_obj.observar_manual(rec["params"], rec["loss"])
        except Exception as exc:  # optuna roto → Parzen, sin perder la caché
            print(f"optuna no disponible en la práctica ({exc}); uso Parzen.", flush=True)
            sampler_obj = None
    if sampler_obj is None:
        samplers_disponibles = "parzen"
        sampler_obj = ParzenTPE(espacio, seed=args.search_seed)
        for rec in records:
            sampler_obj.observar(rec["params"], rec["loss"])

    i = len(records)
    while i < args.evals:
        params = sampler_obj.proponer()
        rec, hit = evaluador.evaluar(
            params, args.k, [args.search_seed], "search", i, "tpe"
        )
        if sampler_obj.__class__.__name__ == "OptunaTPE":
            sampler_obj.cerrar(rec["loss"])
        else:
            sampler_obj.observar(rec["params"], rec["loss"])
        records.append(rec)
        print(
            f"[{i + 1:02d}/{args.evals}] tpe   loss={rec['loss']:.6f} "
            f"brier={rec['metrics']['brier']:.4f} ece={rec['metrics']['ece']:.4f} "
            f"mae={rec['metrics']['mae']:.3f} "
            f"w1={rec['metrics']['winrateZ1']:.3f} w20={rec['metrics']['winrateZ20']:.3f}"
            f"{' (cache)' if hit else ''}",
            flush=True,
        )
        i += 1

    if len(records) != args.evals:
        raise SystemExit(f"se esperaban {args.evals} registros, hay {len(records)}")

    # Validación top-N.
    ordenados = sorted(records, key=lambda r: (r["loss"], r["i"]))
    top = ordenados[: args.top]
    validacion = []
    for rank, rec in enumerate(top, 1):
        vrec, hit = evaluador.evaluar(
            rec["params"], args.val_k, val_seeds, "validation", rank,
            f"top{rank}",
        )
        validacion.append(
            {
                "rank": rank,
                "search_loss": rec["loss"],
                "search_i": rec["i"],
                "val_loss": vrec["loss"],
                "val_metrics": vrec["metrics"],
                "params": vrec["params"],
                "key": vrec["key"],
                "cache": hit,
            }
        )
        print(
            f"[val {rank}/{len(top)}] K={args.val_k} seeds={val_seeds} "
            f"search={rec['loss']:.6f} val={vrec['loss']:.6f} "
            f"w1={vrec['metrics']['winrateZ1']:.3f} "
            f"w20={vrec['metrics']['winrateZ20']:.3f}"
            f"{' (cache)' if hit else ''}",
            flush=True,
        )

    if not validacion:
        raise SystemExit("sin candidatos para validar")

    # Ganador: menor pérdida de validación; desempata la de búsqueda.
    eventos = sorted(validacion, key=lambda v: (v["val_loss"], v["search_loss"], v["rank"]))
    best = eventos[0]

    resumen = {
        "wave": WAVE,
        "version": VERSION,
        "generated_at": ahora(),
        "elapsed_s": round(time.time() - t_start, 3),
        "evals": len(records),
        "startup_sobol": args.startup,
        "tpe_evals": len(records) - args.startup,
        "sampler": samplers_disponibles,
        "optuna": samplers_disponibles == "optuna",
        "search": {"K": args.k, "seeds": [args.search_seed]},
        "validation": {"K": args.val_k, "seeds": val_seeds, "top": args.top},
        "loss": {
            "formula": "(brier + ece + mae/19)/3 + lambda*(max(0,cota_baja-w1)+max(0,w20-cota_alta))",
            "lambda": LAMBDA,
            "cota_baja": COTA_BAJA,
            "cota_alta": COTA_ALTA,
        },
        "cache": {
            "search": str(CACHE_BO.relative_to(DIR)),
            "validation": str(CACHE_VAL.relative_to(DIR)),
            "hits": evaluador.reusadas,
            "nuevas": evaluador.nuevas,
        },
        "best": {
            "params": best["params"],
            "val_loss": best["val_loss"],
            "val_metrics": best["val_metrics"],
            "search_loss": best["search_loss"],
            "search_i": best["search_i"],
        },
        "top": validacion,
        "search_best": {
            "i": top[0]["i"],
            "loss": top[0]["loss"],
            "source": top[0].get("source"),
            "params": top[0]["params"],
            "metrics": top[0]["metrics"],
        },
        "spec": espacio.spec,
        "nombres": espacio.nombres,
        "series_best": best["val_metrics"].get("series", []),
    }
    RESULTADO.write_text(
        json.dumps(resumen, indent=2, sort_keys=True, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    print(
        f"\nMEJOR val_loss={best['val_loss']:.6f} search_loss={best['search_loss']:.6f} "
        f"params={json.dumps(best['params'], sort_keys=True)}",
        flush=True,
    )
    print(f"Cache: {CACHE_BO} ({len(records)} evals) · validación {CACHE_VAL}", flush=True)
    print(f"Resultado: {RESULTADO}", flush=True)
    worker.cerrar()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
