# Decisiones de Estudio SOTS — TFG
Fecha: 2026-11-12 / Rama: main

Regla: si no respondo elijo tu recomendación.

1. Contribución: sistema que feedeas habilidades+stats (SOTS u otros) y devuelve tabla tipo AZ.
2. Comparativa cuantitativa D&D5e, PF2e, Draw Steel, Nimble vs final nuestra.
3. Umbral vacío: pendiente definir, mientras tanto usar banda 50-70% como proxy operativo (decisión cerrada como proxy, no pendiente).
4. Objetivo: 60% winrate vs AZ/nivel equivalente.
5. Banda: AZ1-20 entre 50-70% winrate.
6. Propósito: tabla similar AZ para cada sistema y verificar balanceada.
7=B: winrate+Brier diario, 3 métricas solo final.
8=C: BO-TPE acotado 50 evals.
9=B: MAP-Elites solo SOTS con ejes generalizables.
10=C: media 60% + ninguna celda >75%.
11 APLICADO 2026-11-12 (matizado): penetración T3 = pen plana capada effRES=max(0,RES-pen), pero con pen baja/rara: por defecto pen 0-1; T3 pen=3 solo en casos excepcionales, no como fijo de test. Nota: pen escasa por diseño SOTS ("no hay mucha pen de armadura en el juego"). Ejemplo caso excepcional: 12 daño pen3 vs RES2 -> effRES 0 -> entran 12; con pen1 -> effRES 1 -> entran 11.
12 CONFIRMADO 2026-11-12 (OK usuario): RC mixto anti-kamikaze 0.5*daño_norm+0.3*supervivencia+0.2*win. Ejemplo: pegar 10 y morir da menos que pegar 6 y vivir.
13=C: entrena script, examina max-EV profundidad 2.
14=C: freeze v3 + tag git + dump.
15 main. 16 sí se puede reescribir motor. 17 edit directo Doc §2.2. 18 full kit 18pts en scope.
19 CONFIRMADO 2026-11-12 (OK usuario, "como digas"): orden 4→1→3→2→5 adaptado AZ1-20 (lunes 4 define 60%, martes 1 tabla, miércoles 3 umbral proxy, jueves 2 comparativa, viernes 5 banda).
20 CAMBIO 2026-11-12 ("avanza sin banda para tener full set"): gates NO bloquean por banda 50-70%. La banda se registra como métrica informativa, pero se avanza igual para completar la tabla 6x20 full set. El gate solo bloquea por crash/no-reproducibilidad, no por winrate (ej. AZ3 82% se registra, no bloquea).
21 CONFIRMADO 2026-11-12 (OK usuario): espejo 5 líneas por hito en MEMORY.md. Ej: Hito AZ3: 62% win/Brier.18/ECE.04/banda OK informativa/freeze v3.
22 Done: 60%±5% Brier<0.20 ECE<0.05, ninguna >75% ni <35%, n>=1000, tabla end-to-end sin ajuste manual, mismo pipeline para 5 sistemas. Banda 50-70% es métrica informativa, no bloqueante durante la fase de recolección (ver 20).

Implicaciones: A1-A6 debe cubrir AZ1-20 (tabla 6x20 full set; banda 50-70% solo informativa, no bloqueante), Sobol genérico para 5 sistemas, freeze v3 con tag antes comparativa.
