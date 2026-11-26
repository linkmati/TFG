#!/usr/bin/env node
/* optim/eval_worker.js — worker Node de Wave 7.2.
 *
 * Protocolo JSONL por stdio (una petición/respuesta por línea):
 *   → {"id":1,"params":{...12...},"K":2000,"seeds":[42]}
 *   ← {"id":1,"ok":true,"loss":0.12,"metrics":{...}}
 *
 * Nunca escribe logs en stdout (rompería el protocolo); los diagnósticos van
 * a stderr sólo con BO_DEBUG=1.
 */
"use strict";

const readline = require("readline");
const path = require("path");

const MODELO = require(path.join(__dirname, "bo_model.js"));
const DEBUG = process.env.BO_DEBUG === "1";

function log() {
  if (!DEBUG) return;
  const args = Array.prototype.slice.call(arguments);
  console.error.apply(console, args);
}

function responder(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function manejar(peticion) {
  const id = peticion && peticion.id != null ? peticion.id : null;
  try {
    if (!peticion || typeof peticion !== "object") {
      throw new Error("petición vacía");
    }
    if (peticion.cmd === "spec") {
      return {
        id: id,
        ok: true,
        version: MODELO.VERSION,
        nombres: MODELO.NOMBRES,
        spec: MODELO.SPEC,
        cotas: {
          baja: MODELO.COTA_BAJA,
          alta: MODELO.COTA_ALTA,
          lambda: MODELO.LAMBDA_COTAS,
        },
      };
    }
    if (peticion.cmd === "ping") return { id: id, ok: true, pong: true };
    if (peticion.cmd && peticion.cmd !== "eval") {
      throw new Error("comando desconocido: " + peticion.cmd);
    }

    const t0 = Date.now();
    const metrics = MODELO.evaluar(peticion.params, {
      K: peticion.K,
      seeds: peticion.seeds,
    });
    log("[worker] id=" + id + " loss=" + metrics.loss + " ms=" + (Date.now() - t0));
    return {
      id: id,
      ok: true,
      loss: metrics.loss,
      metrics: metrics,
      ms: Date.now() - t0,
    };
  } catch (e) {
    return {
      id: id,
      ok: false,
      error: String(e && e.message ? e.message : e),
      stack: DEBUG && e && e.stack ? String(e.stack) : undefined,
    };
  }
}

function main() {
  // Un pipe cerrado por el driver no debe tumbar el worker con EPIPE.
  process.stdout.on("error", function (e) {
    if (e && e.code === "EPIPE") process.exit(0);
    throw e;
  });
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", function (linea) {
    const limpia = linea.trim();
    if (!limpia) return;
    let peticion;
    try {
      peticion = JSON.parse(limpia);
    } catch (e) {
      responder({ id: null, ok: false, error: "JSON inválido: " + e.message });
      return;
    }
    responder(manejar(peticion));
  });
  rl.on("close", function () { process.exit(0); });
}

main();
