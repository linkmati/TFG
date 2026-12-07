# Transcripts 2v2 — 9 clases Carbono a Ánima 4 vs AZ8

Generado: 2026-11-15T19:56:51.465Z

Escenario: **2 PJ de la misma clase (protagonista + aliado) vs 2 AZ8**, Ánima 4. Cada transcript tiene una clase distinta como protagonista; la semilla es aleatoria y queda registrada para reproducirlo.

Motor: `motor_carbon.js` (stack `datos.js` → `habilidades_9.js` → `habilidades_9_carbon.js` → `motor_carbon.js`). La instrumentación de `resolverAtaque` vive solo en el contexto `vm`; **ningún archivo original se modifica**.

## Configuración común

| Parámetro | Valor |
| --- | --- |
| Formato | 2v2: 2 PJ vs 2 AZ |
| Ánima PJ | 4 (gates T2 desbloqueados; T3 no) |
| AZ | 8 (tabla canónica 0.14: 340 PS · 181 AG · 230 RS · TEC 6 · DAÑO 240 · RC 3/turno) |
| Arma PJ | Canónica Carbono BAS 30 / AGR 45 / CRIT 60 (`arma_carbon_30_45_60`, cortante, CAC) |
| Armadura PJ | `blindaje_10` (por defecto de `crearPJCarbon`) |
| Economía | 1 AP + 1 AS libres; AP extra 60 AG, AS extra 20 AG; máx. 2 compradas/turno |
| Reacciones | Defensa −20 AG; contraataque −40 AG |
| EE | Umbral 6 contadores; sin resistencia por atributo |
| Límite | 40 ciclos; al límite decide la fracción de PS restante |
| Iniciativa | Re-tirada cada ciclo; bono suma éxitos; desempate por seises y moneda justa (Fix 15) |
| TEC | Única para todo el combate: el máximo del grupo (Fix 1). AZ8 fija TEC 6 |
| RS PJ | Uniforme = round(pool/9), sin +10 por tipo (Fix 13) |
| **Aliados** | **PJ: `est.aliados` = aliados vivos (1 al inicio, 0 si el compañero cae); AZ: `est.aliados = 0`** |
| **Fronteras del Edén** | **Solo se ofrece con aliados vivos > 0 (Fix 3a). En 2v2 el Guardián tiene 1 aliado; al caer, la puerta se cierra. Los AZ no tienen aliados** |

**Semillas:** extraídas de una secuencia aleatoria (`crypto.randomInt(1, 2^31−1)`). Para que el transcript muestre la clase y no solo la iniciativa del AZ8, se toma la primera semilla de esa secuencia en la que el protagonista llega a actuar al menos una vez; en el Guardián se exige además que Fronteras del Edén se active con un aliado vivo. Cada combate es reproducible con su semilla.

| # | Clase | Semilla |
| --- | --- | --- |
| 1 | Cazador | `1597537754` |
| 2 | Destructor | `544992587` |
| 3 | Guardián | `1641132268` |
| 4 | Cronomante | `142440114` |
| 5 | Futurista | `946277936` |
| 6 | Chamán | `1356806839` |
| 7 | Segador | `1362189450` |
| 8 | Aberrante | `1252554230` |
| 9 | Velocista | `852712951` |

### Lectura del transcript

- `>` líneas del log nativo del motor; `[RESULTADO]` es la línea añadida por instrumentación (tier, bruto, daño tras defensas, reparto AG/PS y coste de reacción).
- `Antes` / `Después`: PS, AG, RC, AP/AS, acciones compradas, **aliados**, compañero y EE. La economía aparece como «se reinicia al inicio» en `Antes` porque `inicioTurno` la restablece antes de actuar.
- `Balance del turno`: daño causado, AG/RC gastados, variación de PS/AG/RC del rival y del compañero, y EE del rival.
- Las habilidades de daño plano no pasan por la tirada: su daño aparece en el log nativo y en el balance, no en `[RESULTADO]`.
- `[FRONTERAS]` marca cada línea de Fronteras del Edén. La regla Fix 3a exige aliados vivos > 0; en 2v2 hay exactamente 1 mientras ambos PJ sigan en pie.
- Unidad **moribunda** (PS ≤ 0 sin haber cruzado el umbral de KO, `umbralKOMult = 1`) sigue actuando; el estado la marca `MORIBUNDO` y puede mostrar PS negativos. Solo `CAÍDO` deja de actuar.
- Objetivos 2v2: emparejamiento por carriles (PJ#1↔AZ8.1, PJ#2↔AZ8.2); si el par cae, se ataca al que queda. Evita que el foco determinista elimine siempre al PJ#1 antes de actuar.

### Hashes de los originales cargados

| Archivo | SHA-256 (16 primeros) |
| --- | --- |
| datos.js | `c15a126d68530ac4…` |
| habilidades_9.js | `7dca6878c3000d6b…` |
| habilidades_9_carbon.js | `34e0ca6ade7e2496…` |
| motor_carbon.js | `8b35301405746c1d…` |

## Resumen de los 9 transcripts

| # | Clase | Semilla | Resultado | Ciclos | Daño PJ / AZ | PS PJ final | Fronteras (réplicas/activ.) | Aliado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Cazador | `1597537754` | Derrota PJ | 2 | 335 / 1032 | 0.0% | 0/0 | cae |
| 2 | Destructor | `544992587` | Derrota PJ | 2 | 120 / 1256 | 0.0% | 0/0 | cae |
| 3 | Guardián | `1641132268` | Derrota PJ | 2 | 15 / 886 | 0.0% | 1/1 | cae |
| 4 | Cronomante | `142440114` | Derrota PJ | 3 | 771 / 741 | 0.0% | 0/0 | cae |
| 5 | Futurista | `946277936` | Derrota PJ | 3 | 0 / 850 | 0.0% | 0/0 | cae |
| 6 | Chamán | `1356806839` | Derrota PJ | 3 | 238 / 1013 | 0.0% | 0/0 | cae |
| 7 | Segador | `1362189450` | Derrota PJ | 2 | 193 / 1047 | 0.0% | 0/0 | cae |
| 8 | Aberrante | `1252554230` | Derrota PJ | 2 | 0 / 1264 | 0.0% | 0/0 | cae |
| 9 | Velocista | `852712951` | Victoria PJ | 3 | 1135 / 873 | 9.7% | 0/0 | vive (45/232) |

_PS PJ final = suma de PS actual del bando PJ / suma de PS máximo inicial. Fronteras = réplicas efectivas / activaciones._

## Lectura global

- **Resultado:** 1/9 victorias PJ. AZ8 tiene 340 PS y 230 RS por unidad; el arma canónica 30/45/60 apenas penetra esa RS (impactos básicos de ~5 tras defensas), mientras el AZ8 devuelve ~220 netos por impacto. El set muestra el mecanismo de cada clase y el coste de la diferencia de escala, no un winrate equilibrado.
- **Turnos:** todos los ciclos tienen orden de iniciativa re-tirado, estado antes/después, log nativo, `[RESULTADO]` por ataque y balance de daño/AG/RC/EE por turno.
- **Aliados:** cada PJ declara `est.aliados` = aliados vivos (1 al inicio; 0 si el compañero cae). Cada AZ declara 0.
- **Fronteras del Edén (solo aliados):** 1 activación y 1 réplica en los 9 combates. Solo el Guardián la conoce; se ofrece únicamente con `aliados > 0` (Fix 3a dinámico) y replica una recuperación AG/PS del mismo ciclo. Los AZ, con 0 aliados, nunca pueden habilitarla.

---

## 1. Cazador — 2v2 vs AZ8

**Semilla:** `1597537754` · **Duración:** 2 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 220 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 2 ciclos: el bando PJ infligió 335 y recibió 1032; supervivientes PJ: sin supervivientes.
- Primera baja: Cazador#2 (PJ) en 1.4 · mayor impacto por tirada: AZ8.1 → Cazador#1 (220, critico). Kit observado: Fijar Objetivo ×2, Visión Remota ×2. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador#1 | PJ | protagonista | 232 | 160 | 9 | 90 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Cazador#2 | PJ | aliado | 232 | 160 | 9 | 90 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.1 (4 éxitos, 2 seises) → Cazador#1 (2 éxitos, 1 seises) → Cazador#2 (1 éxitos, 1 seises) → AZ8.2 (1 éxitos).

##### Turno 1.1 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Cazador#1 queda Expuesto
> Cazador#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cazador#1: impacto critico · bruto 240 → tras defensas 220 · AG −140 · PS −80 · total 220 · reacción −20 AG
> → Acción Secundaria (AS):
> Cazador#1 sin AG para reaccionar
> Cazador#1 queda Expuesto
> Cazador#1 queda Moribundo
> Cazador#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cazador#1: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
> → Acción Adicional (−20 AG):
> Cazador#1 sin AG para reaccionar
> Cazador#1 queda Expuesto
> Cazador#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cazador#1: impacto basico · bruto 53 → tras defensas 33 · AG −16 · PS −17 · total 33 · sin reacción
**Balance del turno:** daño causado 473 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Cazador#1: ΔPS −301 · ΔAG −144 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

> ⚠ **Cazador#1 queda moribundo** (ciclo 1, turno 1.1).

##### Turno 1.2 — Cazador#1 (protagonista)
`Antes · PS -69/232 (MORIBUNDO) · AG 16/160 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Cazador#2 PS 232/232 · EE: — · buffs: —`
> Cazador#1 recupera 16 AG
> Cazador#1 estabiliza 7 PS (moribundo: -62)
> Cazador#1 +2 RC (5/9)
> Cazador#1 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.1
> Utilidad Carbono: Fijar Objetivo
> Cazador#1 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#1 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#1: perfil 30/45/60, Aturdimiento 0, marca 1
> AZ8.1 resta 2 éxitos (3 restantes)
> [RESULTADO] Cazador#1 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#1:
> Defensa esquivar de AZ8.1 (3 vs 3): ataque anulado
> [RESULTADO] Cazador#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 110 · AG gastado 20 · RC gastado 5 (RC 3→0) · rival AZ8.1: ΔPS −110 · ΔAG −40 · ΔRC 0 · compañero Cazador#2: ΔPS 0 · EE rival: Marca 3/6 (sin activar)
`Después · PS -62/232 (MORIBUNDO) · AG 12/160 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Cazador#2 PS 232/232 · EE: — · buffs: —`

##### Turno 1.3 — Cazador#2 (aliado)
`Antes · PS 232/232 · AG 160/160 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Cazador#1 PS -62/232 · EE: — · buffs: —`
> Cazador#2 recupera 16 AG
> Cazador#2 +2 RC (5/9)
> Cazador#2 gasta 1 RC en Fijar Objetivo (4 RC)
> Fijar Objetivo: el siguiente ataque ignora escudos
> Fijar Objetivo: aplica 1 Marca a AZ8.2
> Utilidad Carbono: Fijar Objetivo
> Cazador#2 gasta 1 RC en Visión Remota (3 RC)
> Utilidad Carbono: Visión Remota
> Cazador#2 gasta 3 RC en Ataque Penetrante (0 RC)
> Ataque Penetrante de Cazador#2: perfil 30/45/60, Aturdimiento 0, marca 1
> [RESULTADO] Cazador#2 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Cazador#2:
> AZ8.2 resta 3 éxitos (1 restantes)
> [RESULTADO] Cazador#2 → AZ8.2: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cazador#2:
> AZ8.2 sufre Marca (1 ciclo)
> [RESULTADO] Cazador#2 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
**Balance del turno:** daño causado 225 · AG gastado 80 · RC gastado 5 (RC 3→0) · rival AZ8.2: ΔPS −225 · ΔAG −60 · ΔRC 0 · compañero Cazador#1: ΔPS 0 · EE rival: Marca [1 ciclo] · Marca 1/6 contadores
`Después · PS 232/232 · AG 80/160 · RC 0/9 · AP gastada · AS gastada · compradas 2/2 · Aliados 1 · compañero: Cazador#1 PS -62/232 · EE: — · buffs: —`

##### Turno 1.4 — AZ8.2
`Antes · PS 115/340 · AG 121/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 230/340 · EE: Marca [1 ciclo] · Marca 1/6 contadores · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> AZ8.2 se recupera de Marca
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Cazador#2: impacto agravado · bruto 133 → tras defensas 113 · AG −60 · PS −53 · total 113 · reacción −20 AG
> → Acción Secundaria (AS):
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Cazador#2: impacto agravado · bruto 133 → tras defensas 113 · AG −16 · PS −97 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> Cazador#2 sin AG para reaccionar
> Cazador#2 queda Expuesto
> Cazador#2 queda Moribundo
> Cazador#2 cae (KO)
> [RESULTADO] AZ8.2 → Cazador#2: impacto critico · bruto 240 → tras defensas 220 · AG −16 · PS −204 · total 220 · sin reacción
**Balance del turno:** daño causado 446 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Cazador#2: ΔPS −354 · ΔAG −80 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 115/340 · AG 119/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 230/340 · EE: Marca 1/6 (sin activar) · buffs: —`

> ☠ **Cazador#2 cae** (ciclo 1, turno 1.4).

#### Ciclo 2
**Orden de iniciativa:** AZ8.1 (5 éxitos, 2 seises) → AZ8.2 (3 éxitos, 1 seises) → Cazador#1 (2 éxitos) → Cazador#2 (2 éxitos).

##### Turno 2.1 — AZ8.1
`Antes · PS 230/340 · AG 121/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 115/340 · EE: Marca 3/6 (sin activar) · buffs: —`
> AZ8.1 +3 RC por daño a PS (6/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> Cazador#1 sin AG para reaccionar
> Cazador#1 queda Expuesto
> Cazador#1 muere
> [RESULTADO] AZ8.1 → Cazador#1: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**Balance del turno:** daño causado 113 · AG gastado 0 · RC gastado 0 (RC 3→9) · rival Cazador#1: ΔPS −101 · ΔAG −12 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 230/340 · AG 139/181 · RC 9/9 · AP gastada · AS libre · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 115/340 · EE: Marca 3/6 (sin activar) · buffs: —`

> ☠ **Cazador#1 cae** (ciclo 2, turno 2.1).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Cazador no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cazador#1 | PJ | 0/232 (caído) | 0/160 | 0/9 | 110 | 586 | 1 | 1 | 0 | — |
| Cazador#2 | PJ | 0/232 (caído) | 0/160 | 0/9 | 225 | 446 | 3 | 2 | 0 | — |
| AZ8.1 | AZ | 230/340 | 139/181 | 9/9 | 586 | 110 | 4 | 2 | 0 | Marca 3/6 (sin activar) |
| AZ8.2 | AZ | 115/340 | 119/181 | 3/9 | 446 | 225 | 3 | 1 | 0 | Marca 1/6 (sin activar) |

**Balance del bando PJ:** daño infligido 335 · daño recibido 1032 · impactos 4 · críticos 3 · curado 0 · habilidades 6.

**Balance del bando AZ:** daño infligido 1032 · daño recibido 335 · impactos 7 · críticos 3.

**Bajas:** Cazador#2 (PJ) en 1.4 · Cazador#1 (PJ) en 2.1.

---

## 2. Destructor — 2v2 vs AZ8

**Semilla:** `544992587` · **Duración:** 2 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 210 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 2 ciclos: el bando PJ infligió 120 y recibió 1256; supervivientes PJ: sin supervivientes.
- Primera baja: Destructor#2 (PJ) en 1.2 · mayor impacto por tirada: AZ8.1 → Destructor#1 (210, critico). Kit observado: Golpe Devastador ×1. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Destructor#1 | PJ | protagonista | 282 | 120 | 9 | 180 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Destructor#2 | PJ | aliado | 282 | 120 | 9 | 180 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.1 (3 éxitos, 1 seises) → AZ8.2 (2 éxitos, 2 seises) → Destructor#1 (0 éxitos) → Destructor#2 (0 éxitos).

##### Turno 1.1 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (2 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (212/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Destructor#1: impacto critico · bruto 240 → tras defensas 210 · AG −100 · PS −110 · total 210 · reacción −20 AG
> → Acción Secundaria (AS):
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 gasta 1 RC en Rabia Descontrolada (1 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (54/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Destructor#1: impacto critico · bruto 240 → tras defensas 210 · AG −12 · PS −198 · total 210 · sin reacción
> → Acción Adicional (−20 AG):
> Destructor#1 sin AG para reaccionar
> Destructor#1 queda Expuesto
> Destructor#1 queda Moribundo
> Destructor#1 gasta 1 RC en Rabia Descontrolada (0 RC)
> Destructor#1 cura 40 PS (Rabia Descontrolada) (3/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Destructor#1: impacto agravado · bruto 133 → tras defensas 103 · AG −12 · PS −91 · total 103 · sin reacción
**Balance del turno:** daño causado 523 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Destructor#1: ΔPS −279 · ΔAG −108 · ΔRC −3 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

> ⚠ **Destructor#1 queda moribundo** (ciclo 1, turno 1.1).

##### Turno 1.2 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Destructor#2 queda Expuesto
> Destructor#2 gasta 1 RC en Rabia Descontrolada (2 RC)
> Destructor#2 cura 3 PS (Rabia Descontrolada) (282/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Destructor#2: impacto agravado · bruto 133 → tras defensas 103 · AG −100 · PS −3 · total 103 · reacción −20 AG
> → Acción Secundaria (AS):
> Destructor#2 sin AG para reaccionar
> Destructor#2 queda Expuesto
> Destructor#2 gasta 1 RC en Rabia Descontrolada (1 RC)
> Destructor#2 cura 40 PS (Rabia Descontrolada) (124/282)
> Rabia Descontrolada: imbuir activo (+30 al siguiente ataque)
> Destructor#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Destructor#2: impacto critico · bruto 240 → tras defensas 210 · AG −12 · PS −198 · total 210 · sin reacción
> → Acción Adicional (−20 AG):
> Destructor#2 sin AG para reaccionar
> Destructor#2 queda Expuesto
> Destructor#2 queda Moribundo
> Destructor#2 cae (KO)
> [RESULTADO] AZ8.2 → Destructor#2: impacto critico · bruto 240 → tras defensas 210 · AG −12 · PS −198 · total 210 · sin reacción
**Balance del turno:** daño causado 523 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Destructor#2: ΔPS −356 · ΔAG −120 · ΔRC −2 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`

> ☠ **Destructor#2 cae** (ciclo 1, turno 1.2).

##### Turno 1.3 — Destructor#1 (protagonista)
`Antes · PS 3/282 · AG 12/120 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: Destructor#2 CAÍDO · EE: — · buffs: imbuir`
> Destructor#1 recupera 12 AG
> Destructor#1 +2 RC (2/9)
> Destructor#1 gasta 1 RC en Golpe Devastador (1 RC)
> Golpe Devastador: imbuir activo (+50 al siguiente ataque)
> Golpe Devastador: aplica 1 Vulnerabilidad (Herida) a AZ8.1
> Utilidad Carbono: Golpe Devastador
> Ataque AP de Destructor#1:
> Defensa esquivar de AZ8.1 (3 vs 3): ataque anulado
> [RESULTADO] Destructor#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Destructor#1:
> AZ8.1 resta 2 éxitos (2 restantes)
> Ira acumulada: 3 cargas → +45 daño
> Imbuido: +50 perforante al impactar
> [RESULTADO] Destructor#1 → AZ8.1: impacto agravado · bruto 120 → tras defensas 120 · AG −0 · PS −120 · total 120 · reacción −20 AG
**Balance del turno:** daño causado 120 · AG gastado 0 · RC gastado 1 (RC 0→1) · rival AZ8.1: ΔPS −120 · ΔAG −40 · ΔRC 0 · compañero Destructor#2: ΔPS 0 · EE rival: Vulnerabilidad (Herida) 4/6 (sin activar)
`Después · PS 3/282 · AG 24/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: Destructor#2 CAÍDO · EE: — · buffs: —`

#### Ciclo 2
**Orden de iniciativa:** AZ8.2 (3 éxitos, 2 seises) → AZ8.1 (3 éxitos) → Destructor#1 (1 éxitos) → Destructor#2 (0 éxitos).

##### Turno 2.1 — AZ8.2
`Antes · PS 340/340 · AG 161/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 220/340 · EE: — · buffs: —`
> AZ8.2 +3 RC por daño a PS (6/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> Destructor#1 queda Expuesto
> Destructor#1 muere
> [RESULTADO] AZ8.2 → Destructor#1: impacto critico · bruto 240 → tras defensas 210 · AG −4 · PS −206 · total 210 · reacción −20 AG
**Balance del turno:** daño causado 210 · AG gastado 0 · RC gastado 0 (RC 3→9) · rival Destructor#1: ΔPS −206 · ΔAG −24 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 179/181 · RC 9/9 · AP gastada · AS libre · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 220/340 · EE: — · buffs: —`

> ☠ **Destructor#1 cae** (ciclo 2, turno 2.1).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Destructor no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Destructor#1 | PJ | 0/282 (caído) | 0/120 | 1/9 | 120 | 733 | 1 | 0 | 120 | — |
| Destructor#2 | PJ | 0/282 (caído) | 0/120 | 1/9 | 0 | 523 | 0 | 0 | 43 | — |
| AZ8.1 | AZ | 220/340 | 121/181 | 3/9 | 523 | 120 | 3 | 2 | 0 | Vulnerabilidad (Herida) 4/6 (sin activar) |
| AZ8.2 | AZ | 340/340 | 179/181 | 9/9 | 733 | 0 | 4 | 3 | 0 | — |

**Balance del bando PJ:** daño infligido 120 · daño recibido 1256 · impactos 1 · críticos 0 · curado 163 · habilidades 6.

**Balance del bando AZ:** daño infligido 1256 · daño recibido 120 · impactos 7 · críticos 5.

**Bajas:** Destructor#2 (PJ) en 1.2 · Destructor#1 (PJ) en 2.1.

---

## 3. Guardián — 2v2 vs AZ8

**Semilla:** `1641132268` · **Duración:** 2 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 220 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 2 ciclos: el bando PJ infligió 15 y recibió 886; supervivientes PJ: sin supervivientes.
- Primera baja: Guardián#1 (PJ) en 2.1 · mayor impacto por tirada: AZ8.2 → Guardián#2 (220, critico). Kit observado: Bendición ×1, Fronteras del Edén ×1. Fronteras: 1 activación (primera en 1.4, con aliado vivo), 1 réplica, aliado caído al final (Fix 3a dinámico).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián#1 | PJ | protagonista | 232 | 140 | 9 | 90 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Guardián#2 | PJ | aliado | 232 | 140 | 9 | 90 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.2 (4 éxitos, 1 seises) → Guardián#1 (3 éxitos, 1 seises) → AZ8.1 (3 éxitos) → Guardián#2 (2 éxitos).

##### Turno 1.1 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Defensa desviar de Guardián#2 (4 vs 4): ataque anulado
> Guardián#2 contraataca (−40 AG)
> Choque de FUE: Guardián#2 es derribado
> Defensa esquivar de AZ8.2 (4 vs 4): ataque anulado
> [RESULTADO] CONTRATAQUE Guardián#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → Guardián#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Guardián#2 queda Expuesto
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Guardián#2: impacto agravado · bruto 133 → tras defensas 113 · AG −60 · PS −53 · total 113 · reacción −20 AG
> → Acción Adicional (−20 AG):
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 queda Moribundo
> Guardián#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Guardián#2: impacto critico · bruto 240 → tras defensas 220 · AG −14 · PS −206 · total 220 · sin reacción
**Balance del turno:** daño causado 333 · AG gastado 40 · RC gastado 0 (RC 0→3) · rival Guardián#2: ΔPS −259 · ΔAG −126 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 141/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`

> ⚠ **Guardián#2 queda moribundo** (ciclo 1, turno 1.1).

##### Turno 1.2 — Guardián#1 (protagonista)
`Antes · PS 232/232 · AG 140/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Guardián#2 PS -27/232 · EE: — · buffs: —`
> Guardián#1 recupera 14 AG
> Guardián#1 +1 RC (4/9)
> Guardián#1 gasta 1 RC en Bendición (3 RC)
> Bendición: Guardián#1 +1 inmunidad(es) (1/3)
> Utilidad Carbono: Bendición
> Ataque AP de Guardián#1:
> Defensa esquivar de AZ8.1 (4 vs 2): ataque anulado
> [RESULTADO] Guardián#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Guardián#1:
> Defensa esquivar de AZ8.1 (3 vs 3): ataque anulado
> [RESULTADO] Guardián#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#1:
> AZ8.1 resta 5 éxitos (1 restantes)
> [RESULTADO] Guardián#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
**Balance del turno:** daño causado 5 · AG gastado 80 · RC gastado 1 (RC 3→3) · rival AZ8.1: ΔPS −5 · ΔAG −60 · ΔRC 0 · compañero Guardián#2: ΔPS 0 · EE rival: Debilidad 1/6 (sin activar)
`Después · PS 232/232 · AG 60/140 · RC 3/9 · AP gastada · AS gastada · compradas 2/2 · Aliados 1 · compañero: Guardián#2 PS -27/232 · EE: — · buffs: inmunidades 1`

##### Turno 1.3 — AZ8.1
`Antes · PS 335/340 · AG 121/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: Debilidad 1/6 (sin activar) · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de Guardián#1 (2 vs 0): ataque anulado
> Desvío: AZ8.1 pierde 40 AG
> Guardián#1 contraataca (−40 AG)
> AZ8.1 resta 3 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Guardián#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.1 → Guardián#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Guardián#1 sin AG para reaccionar
> Guardián#1: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.1 → Guardián#1: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (220 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Guardián#1: impacto critico · bruto 240 → tras defensas 220 · AG −0 · PS −220 · total 220 · sin reacción
**Balance del turno:** daño causado 220 · AG gastado 80 · RC gastado 0 (RC 0→3) · rival Guardián#1: ΔPS −220 · ΔAG −46 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 330/340 · AG 59/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: Debilidad 2/6 (sin activar) · buffs: —`

##### Turno 1.4 — Guardián#2 (aliado)
`Antes · PS -27/232 (MORIBUNDO) · AG 14/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Guardián#1 PS 12/232 · EE: — · buffs: —`
> Guardián#2 se levanta
> Guardián#2 recupera 14 AG
> Guardián#2 estabiliza 7 PS (moribundo: -20)
> Guardián#2 +1 RC (4/9)
> **[FRONTERAS]** Guardián#2 gasta 1 RC en Fronteras del Edén (3 RC)
> **[FRONTERAS]** Guardián#2 recupera 14 AG (Fronteras del Edén (réplica)) (42/140)
> **[FRONTERAS]** Fronteras del Edén: replica 14 AG recuperados por Guardián#2
> **[FRONTERAS]** Utilidad Carbono: Fronteras del Edén
> Ataque AP de Guardián#2:
> AZ8.2 resta 3 éxitos (1 restantes)
> [RESULTADO] Guardián#2 → AZ8.2: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Guardián#2:
> Defensa esquivar de AZ8.2 (4 vs 3): ataque anulado
> [RESULTADO] Guardián#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 5 · AG gastado 20 · RC gastado 1 (RC 3→3) · rival AZ8.2: ΔPS −5 · ΔAG −40 · ΔRC 0 · compañero Guardián#1: ΔPS 0 · EE rival: Debilidad 1/6 (sin activar) · **Fronteras 4**
`Después · PS -20/232 (MORIBUNDO) · AG 22/140 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Guardián#1 PS 12/232 · EE: — · buffs: —`

#### Ciclo 2
**Orden de iniciativa:** AZ8.1 (3 éxitos, 1 seises) → AZ8.2 (3 éxitos, 1 seises) → Guardián#2 (2 éxitos, 1 seises) → Guardián#1 (2 éxitos, 1 seises).

##### Turno 2.1 — AZ8.1
`Antes · PS 330/340 · AG 59/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 335/340 · EE: Debilidad 2/6 (sin activar) · buffs: —`
> AZ8.1 +1 RC por daño a PS (4/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (7/9)
> Guardián#1 sin AG para reaccionar
> Guardián#1 queda Expuesto
> Guardián#1 queda Moribundo
> Guardián#1 cae (KO)
> [RESULTADO] AZ8.1 → Guardián#1: impacto agravado · bruto 133 → tras defensas 113 · AG −14 · PS −99 · total 113 · sin reacción
**Balance del turno:** daño causado 113 · AG gastado 0 · RC gastado 0 (RC 3→7) · rival Guardián#1: ΔPS −99 · ΔAG −14 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 330/340 · AG 77/181 · RC 7/9 · AP gastada · AS libre · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 335/340 · EE: Debilidad 2/6 (sin activar) · buffs: —`

> ☠ **Guardián#1 cae** (ciclo 2, turno 2.1).

##### Turno 2.2 — AZ8.2
`Antes · PS 335/340 · AG 101/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 330/340 · EE: Debilidad 1/6 (sin activar) · buffs: —`
> AZ8.2 +2 RC por daño a PS (5/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (8/9)
> Defensa desviar de Guardián#2 (4 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 20 AG
> [RESULTADO] AZ8.2 → Guardián#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Secundaria (AS):
> Guardián#2 sin AG para reaccionar
> Guardián#2 queda Expuesto
> Guardián#2 muere
> [RESULTADO] AZ8.2 → Guardián#2: impacto critico · bruto 240 → tras defensas 220 · AG −2 · PS −218 · total 220 · sin reacción
**Balance del turno:** daño causado 220 · AG gastado 20 · RC gastado 0 (RC 3→8) · rival Guardián#2: ΔPS −218 · ΔAG −22 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 335/340 · AG 99/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 330/340 · EE: Debilidad 1/6 (sin activar) · buffs: —`

> ☠ **Guardián#2 cae** (ciclo 2, turno 2.2).


### Fronteras del Edén (solo aliados)

- Disponibilidad: **habilitada mientras hubo 1 aliado vivo** (`est.aliados = 1`, Fix 3a); sin aliados la IA no la ofrece ni la paga.
- Activaciones: **1** · réplicas efectivas: **1** · activaciones sin recuperación reciente: **0** · intentos sin aliados: **0**.
- Aliado al final: **caído**. Si cae, `est.aliados` pasa a 0 y Fronteras deja de ofrecerse (Fix 3a dinámico).
- Alcance observado: el motor aplica la réplica al propio Guardián que paga la habilidad; no transfiere la curación al compañero. La puerta `aliados > 0` es la condición Fix 3a; se registra el efecto tal como lo resuelve el motor.

| Ciclo.Turno | Unidad | Activación (pago de RC) | Réplica efectiva |
| --- | --- | --- | --- |
| 1.4 | Guardián#2 | Guardián#2 gasta 1 RC en Fronteras del Edén (3 RC) | Fronteras del Edén: replica 14 AG recuperados por Guardián#2 |

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guardián#1 | PJ | 0/232 (caído) | 0/140 | 3/9 | 10 | 333 | 2 | 0 | 0 | — |
| Guardián#2 | PJ | 0/232 (caído) | 0/140 | 3/9 | 5 | 553 | 1 | 0 | 0 | — |
| AZ8.1 | AZ | 330/340 | 77/181 | 7/9 | 333 | 10 | 3 | 2 | 0 | Debilidad 2/6 (sin activar) |
| AZ8.2 | AZ | 335/340 | 99/181 | 8/9 | 553 | 5 | 3 | 2 | 0 | Debilidad 1/6 (sin activar) |

**Balance del bando PJ:** daño infligido 15 · daño recibido 886 · impactos 3 · críticos 0 · curado 0 · habilidades 2.

**Balance del bando AZ:** daño infligido 886 · daño recibido 15 · impactos 6 · críticos 4.

**Bajas:** Guardián#1 (PJ) en 2.1 · Guardián#2 (PJ) en 2.2.

---

## 4. Cronomante — 2v2 vs AZ8

**Semilla:** `142440114` · **Duración:** 3 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 226 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 3 ciclos: el bando PJ infligió 771 y recibió 741; supervivientes PJ: sin supervivientes.
- Primera baja: AZ8.2 (AZ) en 2.1 · mayor impacto por tirada: AZ8.1 → Cronomante#2 (226, critico). Kit observado: Bucle de Época ×2, En Punto ×2, Anacronismo ×1. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cronomante#1 | PJ | protagonista | 132 | 160 | 12 | 30 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Cronomante#2 | PJ | aliado | 132 | 160 | 12 | 30 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.2 (3 éxitos, 2 seises) → AZ8.1 (2 éxitos) → Cronomante#2 (1 éxitos) → Cronomante#1 (1 éxitos).

##### Turno 1.1 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Choque de FUE: Cronomante#2 es derribado
> Defensa desviar de Cronomante#2 (1 vs 1): ataque anulado
> Cronomante#2 contraataca (−40 AG)
> [RESULTADO] CONTRATAQUE Cronomante#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.2 → Cronomante#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Defensa desviar de Cronomante#2 (1 vs 0): ataque anulado
> Desvío: AZ8.2 pierde 20 AG
> Cronomante#2 contraataca (−40 AG)
> AZ8.2 resta 4 éxitos (2 restantes)
> [RESULTADO] CONTRATAQUE Cronomante#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.2 → Cronomante#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> Defensa desviar de Cronomante#2 (4 vs 2): ataque anulado
> Desvío: AZ8.2 pierde 40 AG
> [RESULTADO] AZ8.2 → Cronomante#2: ataque anulado (defensa desviar) · reacción −20 AG
**Balance del turno:** daño causado 0 · AG gastado 120 · RC gastado 0 (RC 0→3) · rival Cronomante#2: ΔPS 0 · ΔAG −140 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 240/340 · AG 61/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Parálisis 4/6 (sin activar) · buffs: —`

##### Turno 1.2 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 240/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de Cronomante#1 (3 vs 1): ataque anulado
> Desvío: AZ8.1 pierde 40 AG
> Cronomante#1 contraataca (−40 AG)
> AZ8.1 resta 4 éxitos (1 restantes)
> [RESULTADO] CONTRATAQUE Cronomante#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.1 → Cronomante#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Cronomante#1 queda Expuesto
> Cronomante#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cronomante#1: impacto agravado · bruto 133 → tras defensas 119 · AG −80 · PS −39 · total 119 · reacción −20 AG
> → Acción Adicional (−20 AG):
> Cronomante#1 sin AG para reaccionar
> Cronomante#1 queda Expuesto
> Cronomante#1 queda Moribundo
> Cronomante#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cronomante#1: impacto agravado · bruto 133 → tras defensas 119 · AG −16 · PS −103 · total 119 · sin reacción
**Balance del turno:** daño causado 238 · AG gastado 80 · RC gastado 0 (RC 0→3) · rival Cronomante#1: ΔPS −142 · ΔAG −144 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 335/340 · AG 101/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 240/340 · EE: Parálisis 1/6 (sin activar) · buffs: —`

> ⚠ **Cronomante#1 queda moribundo** (ciclo 1, turno 1.2).

##### Turno 1.3 — Cronomante#2 (aliado)
`Antes · PS 132/132 · AG 20/160 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Cronomante#1 PS -10/132 · EE: — · buffs: —`
> Cronomante#2 +2 RC por daño a PS (6/12)
> Cronomante#2 se levanta
> Cronomante#2 recupera 16 AG
> Cronomante#2 +4 RC (10/12)
> Cronomante#2 gasta 1 RC en Bucle de Época (9 RC)
> Bucle de Época: acción guardada; la próxima tirada se repite y conserva la mejor
> Utilidad Carbono: Bucle de Época
> Ataque AP de Cronomante#2:
> Bucle de Época: repite la tirada (4 éxitos)
> Choque de FUE: Cronomante#2 es derribado
> Defensa esquivar de AZ8.2 (4 vs 4): ataque anulado
> [RESULTADO] Cronomante#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> Cronomante#2 gasta 1 RC en Fundición Temporal (AS) (8 RC)
> Fundición Temporal: acción AS adicional
> Ataque AS de Cronomante#2:
> AZ8.2 sufre Parálisis (1 ciclo)
> Cronomante#2 gasta 3 RC en Pausa (5 RC)
> Pausa de Cronomante#2: aplica 2 Parálisis
> [RESULTADO] Cronomante#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cronomante#2:
> Fisura: +4 arcano contra objetivo paralizado
> [RESULTADO] Cronomante#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
**Balance del turno:** daño causado 104 · AG gastado 20 · RC gastado 5 (RC 4→5) · rival AZ8.2: ΔPS −104 · ΔAG −60 · ΔRC 0 · compañero Cronomante#1: ΔPS 0 · EE rival: Parálisis [1 ciclo] · Parálisis 4/6 contadores
`Después · PS 132/132 · AG 16/160 · RC 5/12 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Cronomante#1 PS -10/132 · EE: — · buffs: —`

##### Turno 1.4 — Cronomante#1 (protagonista)
`Antes · PS -10/132 (MORIBUNDO) · AG 16/160 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Cronomante#2 PS 132/132 · EE: — · buffs: —`
> Cronomante#1 +1 RC por daño a PS (5/12)
> Cronomante#1 recupera 16 AG
> Cronomante#1 estabiliza 7 PS (moribundo: -3)
> Cronomante#1 +4 RC (9/12)
> Cronomante#1 gasta 1 RC en En Punto (8 RC)
> En Punto: +2 contador de iniciativa (2)
> Utilidad Carbono: En Punto
> Ataque AP de Cronomante#1:
> AZ8.1 resta 3 éxitos (1 restantes)
> [RESULTADO] Cronomante#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> Cronomante#1 gasta 1 RC en Fundición Temporal (AS) (7 RC)
> Fundición Temporal: acción AS adicional
> Ataque AS de Cronomante#1:
> Defensa esquivar de AZ8.1 (3 vs 2): ataque anulado
> [RESULTADO] Cronomante#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cronomante#1:
> Defensa esquivar de AZ8.1 (5 vs 1): ataque anulado
> [RESULTADO] Cronomante#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 5 · AG gastado 20 · RC gastado 2 (RC 4→7) · rival AZ8.1: ΔPS −5 · ΔAG −60 · ΔRC 0 · compañero Cronomante#2: ΔPS 0 · EE rival: Parálisis 2/6 (sin activar)
`Después · PS -3/132 (MORIBUNDO) · AG 12/160 · RC 7/12 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Cronomante#2 PS 132/132 · EE: — · buffs: —`

#### Ciclo 2
**Orden de iniciativa:** Cronomante#2 (3 éxitos, 1 seises) → Cronomante#1 (3 éxitos, 1 seises) → AZ8.2 (2 éxitos, 1 seises) → AZ8.1 (2 éxitos).

##### Turno 2.1 — Cronomante#2 (aliado)
`Antes · PS 132/132 · AG 16/160 · RC 5/12 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Cronomante#1 PS -3/132 · EE: — · buffs: —`
> Cronomante#2 +3 RC por daño a PS (8/12)
> Cronomante#2 se levanta
> Cronomante#2 recupera 16 AG
> Cronomante#2 +4 RC (12/12)
> Cronomante#2 gasta 1 RC en Bucle de Época (11 RC)
> Bucle de Época: acción guardada; la próxima tirada se repite y conserva la mejor
> Utilidad Carbono: Bucle de Época
> Ataque AP de Cronomante#2:
> Bucle de Época: repite la tirada (4 éxitos)
> AZ8.2 sin AG para reaccionar
> Tempo: +20 daño (ciclo par)
> Fisura: +4 arcano contra objetivo paralizado
> AZ8.2 ve extendido Parálisis
> [RESULTADO] Cronomante#2 → AZ8.2: impacto critico · bruto 155 → tras defensas 130 · AG −0 · PS −130 · total 130 · sin reacción
> Cronomante#2 gasta 1 RC en Fundición Temporal (AS) (10 RC)
> Fundición Temporal: acción AS adicional
> Ataque AS de Cronomante#2:
> AZ8.2 sin AG para reaccionar
> Tempo: +20 daño (ciclo par)
> AZ8.2 queda Moribundo
> Fisura: +4 arcano contra objetivo paralizado
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] Cronomante#2 → AZ8.2: impacto agravado · bruto 95 → tras defensas 70 · AG −0 · PS −70 · total 70 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cronomante#2:
> AZ8.2 sin AG para reaccionar
> Tempo: +20 daño (ciclo par)
> AZ8.2 cae (KO)
> Fisura: +0 arcano contra objetivo paralizado
> AZ8.2 ve extendido Parálisis
> [RESULTADO] Cronomante#2 → AZ8.2: impacto agravado · bruto 95 → tras defensas 70 · AG −0 · PS −70 · total 70 · sin reacción
**Balance del turno:** daño causado 278 · AG gastado 20 · RC gastado 2 (RC 5→10) · rival AZ8.2: ΔPS −278 · ΔAG −1 · ΔRC 0 · compañero Cronomante#1: ΔPS 0 · EE rival: Parálisis [3 ciclos]
`Después · PS 132/132 · AG 12/160 · RC 10/12 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Cronomante#1 PS -3/132 · EE: — · buffs: —`

> ☠ **AZ8.2 cae** (ciclo 2, turno 2.1).

##### Turno 2.2 — Cronomante#1 (protagonista)
`Antes · PS -3/132 (MORIBUNDO) · AG 12/160 · RC 7/12 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Cronomante#2 PS 132/132 · EE: — · buffs: —`
> Cronomante#1 +1 RC por daño a PS (8/12)
> Cronomante#1 recupera 16 AG
> Cronomante#1 estabiliza 7 PS (moribundo: 0)
> Cronomante#1 +4 RC (12/12)
> Cronomante#1 gasta 3 RC en Anacronismo (9 RC)
> Anacronismo: el siguiente ataque consume hasta 3 puntos de iniciativa
> Utilidad Carbono: Anacronismo
> Cronomante#1 gasta 1 RC en En Punto (8 RC)
> En Punto: +2 contador de iniciativa (4)
> Utilidad Carbono: En Punto
> Ataque AP de Cronomante#1:
> Choque de FUE: Cronomante#1 es derribado
> Defensa esquivar de AZ8.1 (3 vs 3): ataque anulado
> [RESULTADO] Cronomante#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Cronomante#1 gasta 1 RC en Fundición Temporal (AS) (7 RC)
> Fundición Temporal: acción AS adicional
> Ataque AS de Cronomante#1:
> AZ8.1 resta 3 éxitos (2 restantes)
> Anacronismo: 3 iniciativa → +30 Bas / +45 Agr
> Tempo: +20 daño (ciclo par)
> AZ8.1 sufre Parálisis (1 ciclo)
> Cronomante#1 gasta 3 RC en Pausa (4 RC)
> Pausa de Cronomante#1: aplica 2 Parálisis
> [RESULTADO] Cronomante#1 → AZ8.1: impacto agravado · bruto 170 → tras defensas 145 · AG −0 · PS −145 · total 145 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Cronomante#1:
> AZ8.1 sin AG para reaccionar
> Tempo: +20 daño (ciclo par)
> Fisura: +4 arcano contra objetivo paralizado
> AZ8.1 ve extendido Parálisis
> [RESULTADO] Cronomante#1 → AZ8.1: impacto critico · bruto 155 → tras defensas 130 · AG −0 · PS −130 · total 130 · sin reacción
**Balance del turno:** daño causado 279 · AG gastado 20 · RC gastado 8 (RC 7→4) · rival AZ8.1: ΔPS −279 · ΔAG −40 · ΔRC 0 · compañero Cronomante#2: ΔPS 0 · EE rival: Parálisis [2 ciclos]
`Después · PS 0/132 (MORIBUNDO) · AG 8/160 · RC 4/12 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Cronomante#2 PS 132/132 · EE: — · buffs: —`

##### Turno 2.4 — AZ8.1
`Antes · PS 51/340 · AG 1/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 CAÍDO · EE: Parálisis [2 ciclos] · buffs: —`
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> Cronomante#1 sin AG para reaccionar
> Cronomante#1 queda Expuesto
> Cronomante#1 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cronomante#1: impacto basico · bruto 53 → tras defensas 39 · AG −8 · PS −31 · total 39 · sin reacción
> → Acción Secundaria (AS):
> Cronomante#1 sin AG para reaccionar
> Cronomante#1 queda Expuesto
> Cronomante#1 cae (KO)
> [RESULTADO] AZ8.1 → Cronomante#1: impacto agravado · bruto 133 → tras defensas 119 · AG −16 · PS −103 · total 119 · sin reacción
**Balance del turno:** daño causado 158 · AG gastado 0 · RC gastado 0 (RC 3→8) · rival Cronomante#1: ΔPS −134 · ΔAG −8 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 51/340 · AG 19/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.2 CAÍDO · EE: Parálisis [1 ciclo] · buffs: —`

> ☠ **Cronomante#1 cae** (ciclo 2, turno 2.4).

#### Ciclo 3
**Orden de iniciativa:** AZ8.1 (4 éxitos, 2 seises) → AZ8.2 (3 éxitos) → Cronomante#2 (2 éxitos, 1 seises) → Cronomante#1 (2 éxitos).

##### Turno 3.1 — AZ8.1
`Antes · PS 51/340 · AG 19/181 · RC 8/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 CAÍDO · EE: Parálisis [1 ciclo] · buffs: —`
> AZ8.1 +2 RC por daño a PS (9/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> AZ8.1 se recupera de Parálisis
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 recibe golpe estando expuesto: +16 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Cronomante#2: impacto agravado · bruto 133 → tras defensas 119 · AG −12 · PS −107 · total 119 · sin reacción
> → Acción Secundaria (AS):
> Cronomante#2 sin AG para reaccionar
> Cronomante#2 queda Expuesto
> Cronomante#2 queda Moribundo
> Cronomante#2 muere
> [RESULTADO] AZ8.1 → Cronomante#2: impacto critico · bruto 240 → tras defensas 226 · AG −16 · PS −210 · total 226 · sin reacción
**Balance del turno:** daño causado 345 · AG gastado 0 · RC gastado 0 (RC 8→9) · rival Cronomante#2: ΔPS −317 · ΔAG −12 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 51/340 · AG 37/181 · RC 9/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.2 CAÍDO · EE: — · buffs: —`

> ☠ **Cronomante#2 cae** (ciclo 3, turno 3.1).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Cronomante no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cronomante#1 | PJ | 0/132 (caído) | 0/160 | 4/12 | 289 | 396 | 4 | 1 | 0 | — |
| Cronomante#2 | PJ | 0/132 (caído) | 0/160 | 10/12 | 482 | 345 | 7 | 1 | 0 | — |
| AZ8.1 | AZ | 51/340 | 37/181 | 9/9 | 741 | 289 | 6 | 1 | 0 | — |
| AZ8.2 | AZ | 0/340 (caído) | 0/181 | 3/9 | 0 | 482 | 0 | 0 | 0 | Parálisis [3 ciclos] |

**Balance del bando PJ:** daño infligido 771 · daño recibido 741 · impactos 11 · críticos 2 · curado 0 · habilidades 7.

**Balance del bando AZ:** daño infligido 741 · daño recibido 771 · impactos 6 · críticos 1.

**Bajas:** AZ8.2 (AZ) en 2.1 · Cronomante#1 (PJ) en 2.4 · Cronomante#2 (PJ) en 3.1.

---

## 5. Futurista — 2v2 vs AZ8

**Semilla:** `946277936` · **Duración:** 3 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 211 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 3 ciclos: el bando PJ infligió 0 y recibió 850; supervivientes PJ: sin supervivientes.
- Primera baja: Futurista#2 (PJ) en 3.1 · mayor impacto por tirada: AZ8.1 → Futurista#1 (230, critico). Kit observado: Defensas Adaptativas ×3, Armadura Técnica ×3, Termodinámica Aplicada ×2. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Futurista#1 | PJ | protagonista | 182 | 140 | 9 | 170 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Futurista#2 | PJ | aliado | 182 | 140 | 9 | 170 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.1 (4 éxitos, 2 seises) → AZ8.2 (1 éxitos) → Futurista#2 (1 éxitos) → Futurista#1 (0 éxitos).

##### Turno 1.1 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Futurista#1 resta 3 éxitos (1 restantes)
> [RESULTADO] AZ8.1 → Futurista#1: impacto basico · bruto 53 → tras defensas 24 · AG −24 · PS −0 · total 24 · reacción −20 AG
> → Acción Secundaria (AS):
> Futurista#1 resta 2 éxitos (1 restantes)
> [RESULTADO] AZ8.1 → Futurista#1: impacto basico · bruto 53 → tras defensas 24 · AG −24 · PS −0 · total 24 · reacción −20 AG
> → Acción Adicional (−20 AG):
> Futurista#1 resta 2 éxitos (1 restantes)
> [RESULTADO] AZ8.1 → Futurista#1: impacto basico · bruto 53 → tras defensas 24 · AG −24 · PS −0 · total 24 · reacción −20 AG
**Balance del turno:** daño causado 72 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Futurista#1: ΔPS 0 · ΔAG −132 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

##### Turno 1.2 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Futurista#2 resta 2 éxitos (1 restantes)
> [RESULTADO] AZ8.2 → Futurista#2: impacto basico · bruto 53 → tras defensas 24 · AG −24 · PS −0 · total 24 · reacción −20 AG
> → Acción Secundaria (AS):
> Defensa esquivar de Futurista#2 (3 vs 2): ataque anulado
> [RESULTADO] AZ8.2 → Futurista#2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> Futurista#2 resta 1 éxito (1 restantes)
> [RESULTADO] AZ8.2 → Futurista#2: impacto basico · bruto 53 → tras defensas 24 · AG −24 · PS −0 · total 24 · reacción −20 AG
**Balance del turno:** daño causado 48 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Futurista#2: ΔPS 0 · ΔAG −108 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`

##### Turno 1.3 — Futurista#2 (aliado)
`Antes · PS 182/182 · AG 32/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Futurista#1 PS 182/182 · EE: — · buffs: —`
> Futurista#2: Defensas Adaptativas +1 inmunidad
> Futurista#2 recupera 14 AG
> Futurista#2 +3 RC (6/9)
> Futurista#2 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: Futurista#2 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> Futurista#2 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> Futurista#2 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: Futurista#2 elimina todos sus EE salvo Fractura
> Futurista#2 sufre Fractura (1 ciclo)
> Armadura Técnica: Futurista#2 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Futurista#2:
> Defensa esquivar de AZ8.2 (4 vs 1): ataque anulado
> [RESULTADO] Futurista#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 · AG gastado 20 · RC gastado 5 (RC 3→1) · rival AZ8.2: ΔPS 0 · ΔAG −20 · ΔRC 0 · compañero Futurista#1: ΔPS 0 · EE rival: —
`Después · PS 182/182 · AG 26/140 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Futurista#1 PS 182/182 · EE: Fractura [1 ciclo] · buffs: imbuir, escudo 60, inmunidades 2`

##### Turno 1.4 — Futurista#1 (protagonista)
`Antes · PS 182/182 · AG 8/140 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Futurista#2 PS 182/182 · EE: — · buffs: —`
> Futurista#1: Defensas Adaptativas +1 inmunidad
> Futurista#1 recupera 14 AG
> Futurista#1 +3 RC (6/9)
> Futurista#1 gasta 1 RC en Defensas Adaptativas (5 RC)
> Defensas Adaptativas: Futurista#1 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> Futurista#1 gasta 1 RC en Termodinámica Aplicada (4 RC)
> Termodinámica Aplicada: imbuir activo (+30 al siguiente ataque)
> Utilidad Carbono: Termodinámica Aplicada
> Futurista#1 gasta 3 RC en Armadura Técnica (1 RC)
> Armadura Técnica: Futurista#1 elimina todos sus EE salvo Fractura
> Futurista#1 sufre Fractura (1 ciclo)
> Armadura Técnica: Futurista#1 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
**Balance del turno:** daño causado 0 · AG gastado 0 · RC gastado 5 (RC 3→1) · rival AZ8.1: ΔPS 0 · ΔAG 0 · ΔRC 0 · compañero Futurista#2: ΔPS 0 · EE rival: —
`Después · PS 182/182 · AG 22/140 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 1 · compañero: Futurista#2 PS 182/182 · EE: Fractura [1 ciclo] · buffs: imbuir, escudo 60, inmunidades 2`

#### Ciclo 2
**Orden de iniciativa:** AZ8.1 (3 éxitos, 2 seises) → Futurista#1 (2 éxitos, 1 seises) → Futurista#2 (2 éxitos, 1 seises) → AZ8.2 (2 éxitos, 1 seises).

##### Turno 2.1 — AZ8.1
`Antes · PS 340/340 · AG 161/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (6/9)
> Futurista#1 resta 1 éxito (3 restantes)
> Futurista#1: escudo absorbe 60 (0 restante)
> Futurista#1: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.1 → Futurista#1: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (63 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> Futurista#1 sin AG para reaccionar
> Futurista#1: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.1 → Futurista#1: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (230 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> Futurista#1 sin AG para reaccionar
> Futurista#1 queda Moribundo
> Futurista#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Futurista#1: impacto critico · bruto 240 → tras defensas 230 · AG −0 · PS −230 · total 230 · sin reacción
**Balance del turno:** daño causado 230 · AG gastado 20 · RC gastado 0 (RC 3→6) · rival Futurista#1: ΔPS −230 · ΔAG −8 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: Fractura [1 ciclo]
`Después · PS 340/340 · AG 159/181 · RC 6/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

> ⚠ **Futurista#1 queda moribundo** (ciclo 2, turno 2.1).

##### Turno 2.2 — Futurista#1 (protagonista)
`Antes · PS -48/182 (MORIBUNDO) · AG 14/140 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Futurista#2 PS 182/182 · EE: Fractura [1 ciclo] · buffs: imbuir`
> Futurista#1: Defensas Adaptativas +1 inmunidad
> Futurista#1 recupera 14 AG
> Futurista#1 estabiliza 7 PS (moribundo: -41)
> Futurista#1 +3 RC (4/9)
> Futurista#1 se recupera de Fractura
> Futurista#1 gasta 1 RC en Defensas Adaptativas (3 RC)
> Defensas Adaptativas: Futurista#1 +1 inmunidad(es) (2/3)
> Utilidad Carbono: Defensas Adaptativas
> Futurista#1 gasta 1 RC en Telemetría Avanzada (2 RC)
> Telemetría Avanzada: +2 potencia de EE para el siguiente ataque
> Telemetría Avanzada: aplica 1 Fractura a AZ8.1
> Utilidad Carbono: Telemetría Avanzada
> → Acción secundaria comprada (−20 AG):
> Futurista#1 gasta 1 RC en Ingeniería Improvisada (1 RC)
> Ingeniería Improvisada de Futurista#1: perfil 50/15/20, Aturdimiento 0, marca 2
> Defensa desviar de AZ8.1 (2 vs 1): ataque anulado
> Desvío: Futurista#1 pierde 20 AG
> AZ8.1 contraataca (−40 AG)
> Futurista#1 sin AG para reaccionar
> Futurista#1: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] CONTRATAQUE AZ8.1 → Futurista#1: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (104 anulado) · sin reacción
> [RESULTADO] Futurista#1 → AZ8.1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 · AG gastado 40 · RC gastado 3 (RC 1→1) · rival AZ8.1: ΔPS 0 · ΔAG −60 · ΔRC 0 · compañero Futurista#2: ΔPS 0 · EE rival: Fractura 1/6 (sin activar)
`Después · PS -41/182 (MORIBUNDO) · AG 0/140 · RC 1/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Futurista#2 PS 182/182 · EE: — · buffs: imbuir, bonoEEPot, inmunidades 1`

##### Turno 2.3 — Futurista#2 (aliado)
`Antes · PS 182/182 · AG 26/140 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Futurista#1 PS -41/182 · EE: Fractura [1 ciclo] · buffs: imbuir, escudo 60, inmunidades 2`
> Futurista#2 recupera 14 AG
> Futurista#2 +3 RC (4/9)
> Futurista#2 se recupera de Fractura
> Futurista#2 gasta 1 RC en Telemetría Avanzada (3 RC)
> Telemetría Avanzada: +2 potencia de EE para el siguiente ataque
> Telemetría Avanzada: aplica 1 Fractura a AZ8.2
> Utilidad Carbono: Telemetría Avanzada
> Futurista#2 gasta 3 RC en Armadura Técnica (0 RC)
> Armadura Técnica: Futurista#2 elimina todos sus EE salvo Fractura
> Futurista#2 sufre Fractura (1 ciclo)
> Armadura Técnica: Futurista#2 gana 60 de escudo (60)
> Utilidad Carbono: Armadura Técnica
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Futurista#2:
> Defensa esquivar de AZ8.2 (2 vs 1): ataque anulado
> [RESULTADO] Futurista#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 0 · AG gastado 20 · RC gastado 4 (RC 1→0) · rival AZ8.2: ΔPS 0 · ΔAG −20 · ΔRC 0 · compañero Futurista#1: ΔPS 0 · EE rival: Fractura 1/6 (sin activar)
`Después · PS 182/182 · AG 20/140 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Futurista#1 PS -41/182 · EE: Fractura [1 ciclo] · buffs: imbuir, bonoEEPot, escudo 60, inmunidades 2`

##### Turno 2.4 — AZ8.2
`Antes · PS 340/340 · AG 121/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Fractura 1/6 (sin activar) · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (6/9)
> Futurista#2 resta 1 éxito (3 restantes)
> Futurista#2: escudo absorbe 60 (0 restante)
> Futurista#2: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.2 → Futurista#2: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · escudo absorbe 60 · INMUNIZADO (63 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> Futurista#2 sin AG para reaccionar
> Futurista#2: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.2 → Futurista#2: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (123 anulado) · sin reacción
> → Acción Adicional (−20 AG):
> Futurista#2 sin AG para reaccionar
> [RESULTADO] AZ8.2 → Futurista#2: impacto basico · bruto 53 → tras defensas 43 · AG −0 · PS −43 · total 43 · sin reacción
**Balance del turno:** daño causado 43 · AG gastado 20 · RC gastado 0 (RC 3→6) · rival Futurista#2: ΔPS −43 · ΔAG −20 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: Fractura [1 ciclo]
`Después · PS 340/340 · AG 119/181 · RC 6/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Fractura 1/6 (sin activar) · buffs: —`

#### Ciclo 3
**Orden de iniciativa:** AZ8.2 (5 éxitos, 3 seises) → AZ8.1 (3 éxitos, 3 seises) → Futurista#1 (2 éxitos) → Futurista#2 (1 éxitos, 1 seises).

##### Turno 3.1 — AZ8.2
`Antes · PS 340/340 · AG 119/181 · RC 6/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Fractura 1/6 (sin activar) · buffs: —`
> AZ8.2 +1 RC por daño a PS (7/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> Futurista#2 sin AG para reaccionar
> [RESULTADO] AZ8.2 → Futurista#2: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
> → Acción Secundaria (AS):
> Futurista#2 sin AG para reaccionar
> Futurista#2 queda Moribundo
> Futurista#2 cae (KO)
> [RESULTADO] AZ8.2 → Futurista#2: impacto agravado · bruto 133 → tras defensas 123 · AG −0 · PS −123 · total 123 · sin reacción
**Balance del turno:** daño causado 246 · AG gastado 0 · RC gastado 0 (RC 6→9) · rival Futurista#2: ΔPS −246 · ΔAG 0 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: Fractura [1 ciclo]
`Después · PS 340/340 · AG 137/181 · RC 9/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Fractura 1/6 (sin activar) · buffs: —`

> ☠ **Futurista#2 cae** (ciclo 3, turno 3.1).

##### Turno 3.2 — AZ8.1
`Antes · PS 340/340 · AG 99/181 · RC 6/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: Fractura 1/6 (sin activar) · buffs: —`
> AZ8.1 +1 RC por daño a PS (7/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> Futurista#1 sin AG para reaccionar
> Futurista#1: una inmunidad consume el impacto (0 restantes)
> [RESULTADO] AZ8.1 → Futurista#1: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (104 anulado) · sin reacción
> → Acción Secundaria (AS):
> Futurista#1 sin AG para reaccionar
> Futurista#1 queda Expuesto
> Futurista#1 muere
> [RESULTADO] AZ8.1 → Futurista#1: impacto critico · bruto 240 → tras defensas 211 · AG −0 · PS −211 · total 211 · sin reacción
**Balance del turno:** daño causado 211 · AG gastado 0 · RC gastado 0 (RC 6→9) · rival Futurista#1: ΔPS −211 · ΔAG 0 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 117/181 · RC 9/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: Fractura 1/6 (sin activar) · buffs: —`

> ☠ **Futurista#1 cae** (ciclo 3, turno 3.2).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Futurista no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Futurista#1 | PJ | 0/182 (caído) | 0/140 | 1/9 | 0 | 513 | 0 | 0 | 0 | — |
| Futurista#2 | PJ | 0/182 (caído) | 0/140 | 0/9 | 0 | 337 | 0 | 0 | 0 | Fractura [1 ciclo] |
| AZ8.1 | AZ | 340/340 | 117/181 | 9/9 | 513 | 0 | 9 | 3 | 0 | Fractura 1/6 (sin activar) |
| AZ8.2 | AZ | 340/340 | 137/181 | 9/9 | 337 | 0 | 7 | 0 | 0 | Fractura 1/6 (sin activar) |

**Balance del bando PJ:** daño infligido 0 · daño recibido 850 · impactos 0 · críticos 0 · curado 0 · habilidades 11.

**Balance del bando AZ:** daño infligido 850 · daño recibido 0 · impactos 16 · críticos 3.

**Bajas:** Futurista#2 (PJ) en 3.1 · Futurista#1 (PJ) en 3.2.

---

## 6. Chamán — 2v2 vs AZ8

**Semilla:** `1356806839` · **Duración:** 3 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 223 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 3 ciclos: el bando PJ infligió 238 y recibió 1013; supervivientes PJ: sin supervivientes.
- Primera baja: Chamán#1 (PJ) en 1.3 · mayor impacto por tirada: AZ8.2 → Chamán#2 (224, critico). Kit observado: Familiar Espiritual ×2. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chamán#1 | PJ | protagonista | 232 | 150 | 9 | 60 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Chamán#2 | PJ | aliado | 232 | 150 | 9 | 60 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.2 (4 éxitos, 1 seises) → AZ8.1 (3 éxitos, 1 seises) → Chamán#1 (3 éxitos) → Chamán#2 (1 éxitos, 1 seises).

##### Turno 1.1 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Defensa desviar de Chamán#2 (3 vs 2): ataque anulado
> Desvío: AZ8.2 pierde 20 AG
> Chamán#2 contraataca (−40 AG)
> Defensa esquivar de AZ8.2 (2 vs 1): ataque anulado
> [RESULTADO] CONTRATAQUE Chamán#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → Chamán#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Chamán#2 queda Expuesto
> Chamán#2 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Chamán#2: impacto agravado · bruto 133 → tras defensas 117 · AG −70 · PS −47 · total 117 · reacción −20 AG
> → Acción Adicional (−20 AG):
> Chamán#2 sin AG para reaccionar
> Chamán#2 queda Expuesto
> Chamán#2 queda Moribundo
> Chamán#2 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Chamán#2: impacto critico · bruto 240 → tras defensas 224 · AG −15 · PS −209 · total 224 · sin reacción
**Balance del turno:** daño causado 341 · AG gastado 60 · RC gastado 0 (RC 0→3) · rival Chamán#2: ΔPS −256 · ΔAG −135 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 121/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`

> ⚠ **Chamán#2 queda moribundo** (ciclo 1, turno 1.1).

##### Turno 1.2 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de Chamán#1 (4 vs 3): ataque anulado
> Desvío: AZ8.1 pierde 20 AG
> Chamán#1 contraataca (−40 AG)
> AZ8.1 resta 1 éxito (2 restantes)
> [RESULTADO] CONTRATAQUE Chamán#1 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.1 → Chamán#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Defensa desviar de Chamán#1 (4 vs 2): ataque anulado
> Desvío: AZ8.1 pierde 40 AG
> Chamán#1 contraataca (−40 AG)
> AZ8.1 resta 1 éxito (1 restantes)
> [RESULTADO] CONTRATAQUE Chamán#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> [RESULTADO] AZ8.1 → Chamán#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Adicional (−20 AG):
> Chamán#1 queda Expuesto
> Chamán#1 recibe golpe estando expuesto: +15 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Chamán#1: impacto critico · bruto 240 → tras defensas 224 · AG −10 · PS −214 · total 224 · reacción −20 AG
**Balance del turno:** daño causado 224 · AG gastado 120 · RC gastado 0 (RC 0→3) · rival Chamán#1: ΔPS −214 · ΔAG −135 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 285/340 · AG 61/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

##### Turno 1.3 — Chamán#1 (protagonista)
`Antes · PS 18/232 · AG 15/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Chamán#2 PS -24/232 · EE: — · buffs: —`
> Chamán#1 +2 RC por daño a PS (5/9)
> Chamán#1 recupera 15 AG
> Chamán#1 +3 RC (8/9)
> Chamán#1 gasta 1 RC en Familiar Espiritual (7 RC)
> Familiar Espiritual: Chamán#1 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán#1 gasta 3 RC en Aullido Profano (4 RC)
> Aullido Profano de Chamán#1: perfil 50/15/20, Aturdimiento 0, fractura 3
> Defensa desviar de AZ8.1 (4 vs 2): ataque anulado
> Desvío: Chamán#1 pierde 40 AG
> AZ8.1 contraataca (−40 AG)
> Chamán#1 sin AG para reaccionar
> Chamán#1 queda Expuesto
> Chamán#1 queda Moribundo
> Chamán#1 muere
> [RESULTADO] CONTRATAQUE AZ8.1 → Chamán#1: impacto critico · bruto 240 → tras defensas 224 · AG −0 · PS −224 · total 224 · sin reacción
> [RESULTADO] Chamán#1 → AZ8.1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 · AG gastado 40 · RC gastado 4 (RC 3→4) · rival AZ8.1: ΔPS 0 · ΔAG −60 · ΔRC 0 · compañero Chamán#2: ΔPS 0 · EE rival: —
`Después · PS -206/232 (CAÍDO) · AG 0/150 · RC 4/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 1 · compañero: Chamán#2 PS -24/232 · EE: — · buffs: EXPUESTO`

> ☠ **Chamán#1 cae** (ciclo 1, turno 1.3).

##### Turno 1.4 — Chamán#2 (aliado)
`Antes · PS -24/232 (MORIBUNDO) · AG 15/150 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: Chamán#1 CAÍDO · EE: — · buffs: —`
> Chamán#2 recupera 15 AG
> Chamán#2 estabiliza 7 PS (moribundo: -17)
> Chamán#2 +3 RC (6/9)
> Chamán#2 gasta 1 RC en Familiar Espiritual (5 RC)
> Familiar Espiritual: Chamán#2 invoca su familiar (3 inmunidades, 232 PS)
> Utilidad Carbono: Familiar Espiritual
> Chamán#2 gasta 3 RC en Aullido Profano (2 RC)
> Aullido Profano de Chamán#2: perfil 50/15/20, Aturdimiento 0, fractura 3
> [RESULTADO] Chamán#2 → AZ8.2: impacto critico · bruto 85 → tras defensas 59 · AG −0 · PS −59 · total 59 · reacción −20 AG
> Chamán#2 gasta 1 RC en Tándem familiar (1 RC)
> Tándem: el familiar golpea a AZ8.2 (daño arcano; campo no expuesto por el motor) · EV 20.0 vs arma 16.6 (familiar)
> → Acción secundaria comprada (−20 AG):
> Chamán#2 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#2: perfil 40/45/40, Aturdimiento 0
> Defensa esquivar de AZ8.2 (3 vs 2): ataque anulado
> [RESULTADO] Chamán#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 59 · AG gastado 20 · RC gastado 6 (RC 3→0) · rival AZ8.2: ΔPS −59 · ΔAG −60 · ΔRC 0 · compañero Chamán#1: ΔPS 0 · EE rival: Fractura 3/6 (sin activar)
`Después · PS -17/232 (MORIBUNDO) · AG 10/150 · RC 0/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: Chamán#1 CAÍDO · EE: — · buffs: —`

#### Ciclo 2
**Orden de iniciativa:** AZ8.2 (3 éxitos, 2 seises) → Chamán#2 (2 éxitos) → Chamán#1 (1 éxitos) → AZ8.1 (1 éxitos).

##### Turno 2.1 — AZ8.2
`Antes · PS 281/340 · AG 61/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 285/340 · EE: Fractura 3/6 (sin activar) · buffs: —`
> AZ8.2 +2 RC por daño a PS (5/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (8/9)
> Defensa desviar de Familiar de Chamán#2 (3 vs 1): ataque anulado
> Desvío: AZ8.2 pierde 40 AG
> Familiar de Chamán#2 contraataca (−40 AG)
> AZ8.2 resta 2 éxitos (3 restantes)
> [RESULTADO] CONTRATAQUE Familiar de Chamán#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> [RESULTADO] AZ8.2 → Familiar de Chamán#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Defensa desviar de Familiar de Chamán#2 (3 vs 2): ataque anulado
> Desvío: AZ8.2 pierde 20 AG
> Familiar de Chamán#2 contraataca (−40 AG)
> AZ8.2 sin AG para reaccionar
> [RESULTADO] CONTRATAQUE Familiar de Chamán#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> [RESULTADO] AZ8.2 → Familiar de Chamán#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 · AG gastado 80 · RC gastado 0 (RC 3→8) · rival Chamán#2: ΔPS 0 · ΔAG 0 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 181/340 · AG 0/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 285/340 · EE: Fractura 3/6 (sin activar) · buffs: —`

##### Turno 2.2 — Chamán#2 (aliado)
`Antes · PS -17/232 (MORIBUNDO) · AG 10/150 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: Chamán#1 CAÍDO · EE: — · buffs: —`
> Chamán#2 +1 RC por daño a PS (1/9)
> Chamán#2 recupera 15 AG
> Chamán#2 estabiliza 7 PS (moribundo: -10)
> Chamán#2 +3 RC (4/9)
> Chamán#2 gasta 3 RC en Aullido Profano (1 RC)
> Aullido Profano de Chamán#2: perfil 50/15/20, Aturdimiento 0, fractura 3
> AZ8.2 sin AG para reaccionar
> AZ8.2 sufre Fractura (1 ciclo)
> [RESULTADO] Chamán#2 → AZ8.2: impacto agravado · bruto 65 → tras defensas 39 · AG −0 · PS −39 · total 39 · sin reacción
> Chamán#2 gasta 1 RC en Familiar Espiritual (0 RC)
> Familiar Espiritual de Chamán#2: perfil 40/45/40, Aturdimiento 0
> AZ8.2 sin AG para reaccionar
> [RESULTADO] Chamán#2 → AZ8.2: impacto agravado · bruto 85 → tras defensas 85 · AG −0 · PS −85 · total 85 · sin reacción
**Balance del turno:** daño causado 124 · AG gastado 0 · RC gastado 4 (RC 0→0) · rival AZ8.2: ΔPS −124 · ΔAG 0 · ΔRC 0 · compañero Chamán#1: ΔPS 0 · EE rival: Fractura [1 ciclo]
`Después · PS -10/232 (MORIBUNDO) · AG 25/150 · RC 0/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: Chamán#1 CAÍDO · EE: — · buffs: —`

##### Turno 2.4 — AZ8.1
`Antes · PS 285/340 · AG 1/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 57/340 · EE: — · buffs: —`
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> Familiar de Chamán#2: una inmunidad consume el impacto (2 restantes)
> [RESULTADO] AZ8.1 → Familiar de Chamán#2: impacto critico · bruto 240 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (224 anulado) · reacción −20 AG
> → Acción Secundaria (AS):
> Familiar de Chamán#2 sin AG para reaccionar
> Familiar de Chamán#2: una inmunidad consume el impacto (1 restantes)
> [RESULTADO] AZ8.1 → Familiar de Chamán#2: impacto agravado · bruto 133 → tras defensas 0 · AG −0 · PS −0 · total 0 · INMUNIZADO (117 anulado) · sin reacción
**Balance del turno:** daño causado 0 · AG gastado 0 · RC gastado 0 (RC 3→8) · rival Chamán#2: ΔPS 0 · ΔAG 0 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 285/340 · AG 19/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 57/340 · EE: — · buffs: —`

#### Ciclo 3
**Orden de iniciativa:** AZ8.1 (3 éxitos, 1 seises) → Chamán#1 (3 éxitos, 1 seises) → AZ8.2 (3 éxitos) → Chamán#2 (2 éxitos, 2 seises).

##### Turno 3.1 — AZ8.1
`Antes · PS 285/340 · AG 19/181 · RC 8/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 57/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> Chamán#2 queda Expuesto
> Chamán#2 muere
> [RESULTADO] AZ8.1 → Chamán#2: impacto critico · bruto 240 → tras defensas 224 · AG −5 · PS −219 · total 224 · reacción −20 AG
**Balance del turno:** daño causado 224 · AG gastado 0 · RC gastado 0 (RC 8→9) · rival Chamán#2: ΔPS −219 · ΔAG −25 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 285/340 · AG 37/181 · RC 9/9 · AP gastada · AS libre · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 57/340 · EE: — · buffs: —`

> ☠ **Chamán#2 cae** (ciclo 3, turno 3.1).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Chamán no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chamán#1 | PJ | 0/232 (caído) | 0/150 | 4/9 | 55 | 448 | 2 | 0 | 0 | — |
| Chamán#2 | PJ | 0/232 (caído) | 0/150 | 0/9 | 183 | 565 | 3 | 1 | 0 | — |
| AZ8.1 | AZ | 285/340 | 37/181 | 9/9 | 672 | 55 | 5 | 4 | 0 | — |
| AZ8.2 | AZ | 57/340 | 0/181 | 8/9 | 341 | 283 | 2 | 1 | 0 | Fractura [1 ciclo] |

**Balance del bando PJ:** daño infligido 238 · daño recibido 1013 · impactos 5 · críticos 1 · curado 0 · habilidades 7.

**Balance del bando AZ:** daño infligido 1013 · daño recibido 338 · impactos 7 · críticos 5.

**Bajas:** Chamán#1 (PJ) en 1.3 · Chamán#2 (PJ) en 3.1.

---

## 7. Segador — 2v2 vs AZ8

**Semilla:** `1362189450` · **Duración:** 2 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 226 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 2 ciclos: el bando PJ infligió 193 y recibió 1047; supervivientes PJ: sin supervivientes.
- Primera baja: Segador#1 (PJ) en 2.1 · mayor impacto por tirada: AZ8.2 → Segador#2 (226, critico). Kit observado: Filo Mortuorio ×2, Sembrado ×2. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Segador#1 | PJ | protagonista | 182 | 140 | 12 | 30 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Segador#2 | PJ | aliado | 182 | 140 | 12 | 30 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.2 (4 éxitos) → Segador#1 (2 éxitos, 1 seises) → Segador#2 (2 éxitos, 1 seises) → AZ8.1 (1 éxitos, 1 seises).

##### Turno 1.1 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Defensa desviar de Segador#2 (4 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 20 AG
> Segador#2 contraataca (−40 AG)
> Defensa esquivar de AZ8.2 (5 vs 4): ataque anulado
> [RESULTADO] CONTRATAQUE Segador#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.2 → Segador#2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Segador#2: impacto agravado · bruto 133 → tras defensas 119 · AG −60 · PS −59 · total 119 · reacción −20 AG
> → Acción Adicional (−20 AG):
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Segador#2: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
**Balance del turno:** daño causado 238 · AG gastado 60 · RC gastado 0 (RC 0→3) · rival Segador#2: ΔPS −164 · ΔAG −126 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 121/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`

##### Turno 1.2 — Segador#1 (protagonista)
`Antes · PS 182/182 · AG 140/140 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Segador#2 PS 18/182 · EE: — · buffs: —`
> Segador#1 recupera 14 AG
> Segador#1 +5 RC (9/12)
> Segador#1 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador#1 gasta 1 RC en Sembrado (7 RC)
> Sembrado: +3 Semilla(s) de Alma (3/3)
> Sembrado: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Sembrado
> Ataque AP de Segador#1:
> Defensa esquivar de AZ8.1 (3 vs 1): ataque anulado
> [RESULTADO] Segador#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Ataque AP de Segador#1:
> AZ8.1 resta 3 éxitos (1 restantes)
> Imbuido: +40 quimico al impactar
> [RESULTADO] Segador#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 19 · AG −0 · PS −19 · total 19 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador#1:
> Defensa esquivar de AZ8.1 (4 vs 4): ataque anulado
> [RESULTADO] Segador#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
**Balance del turno:** daño causado 19 · AG gastado 80 · RC gastado 2 (RC 4→7) · rival AZ8.1: ΔPS −19 · ΔAG −60 · ΔRC 0 · compañero Segador#2: ΔPS 0 · EE rival: Terror 2/6 (sin activar)
`Después · PS 182/182 · AG 60/140 · RC 7/12 · AP gastada · AS gastada · compradas 2/2 · Aliados 1 · compañero: Segador#2 PS 18/182 · EE: — · buffs: —`

##### Turno 1.3 — Segador#2 (aliado)
`Antes · PS 18/182 · AG 14/140 · RC 4/12 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Segador#1 PS 182/182 · EE: — · buffs: —`
> Segador#2 recupera 14 AG
> Segador#2 +5 RC (9/12)
> Segador#2 gasta 1 RC en Filo Mortuorio (8 RC)
> Filo Mortuorio: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Filo Mortuorio
> Segador#2 gasta 1 RC en Sembrado (7 RC)
> Sembrado: +3 Semilla(s) de Alma (3/3)
> Sembrado: imbuir activo (+40 al siguiente ataque)
> Utilidad Carbono: Sembrado
> Ataque AP de Segador#2:
> Defensa esquivar de AZ8.2 (2 vs 1): ataque anulado
> [RESULTADO] Segador#2 → AZ8.2: ataque anulado (defensa esquivar) · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Segador#2:
> AZ8.2 resta 1 éxito (2 restantes)
> Imbuido: +40 quimico al impactar
> [RESULTADO] Segador#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 64 · AG −0 · PS −64 · total 64 · reacción −20 AG
**Balance del turno:** daño causado 64 · AG gastado 20 · RC gastado 2 (RC 4→7) · rival AZ8.2: ΔPS −64 · ΔAG −40 · ΔRC 0 · compañero Segador#1: ΔPS 0 · EE rival: Terror 3/6 (sin activar)
`Después · PS 18/182 · AG 8/140 · RC 7/12 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Segador#1 PS 182/182 · EE: — · buffs: —`

##### Turno 1.4 — AZ8.1
`Antes · PS 321/340 · AG 121/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 276/340 · EE: Terror 2/6 (sin activar) · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de Segador#1 (5 vs 1): ataque anulado
> Desvío: AZ8.1 pierde 80 AG
> Segador#1 contraataca (−40 AG)
> AZ8.1 resta 1 éxito (5 restantes)
> [RESULTADO] CONTRATAQUE Segador#1 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> [RESULTADO] AZ8.1 → Segador#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Segador#1: impacto agravado · bruto 133 → tras defensas 119 · AG −0 · PS −119 · total 119 · sin reacción
> → Acción Adicional (−20 AG):
> Segador#1 sin AG para reaccionar
> Segador#1 queda Expuesto
> Segador#1 queda Moribundo
> Segador#1 recupera 14 AG (Almud) (14/140)
> Almud: Segador#1 +1 Alma Brotada (1/3)
> Segador#1 sobrevive por Necrópolis (1 PS)
> Segador#1 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Segador#1: impacto agravado · bruto 133 → tras defensas 119 · AG −14 · PS −105 · total 119 · sin reacción
**Balance del turno:** daño causado 238 · AG gastado 120 · RC gastado 0 (RC 0→3) · rival Segador#1: ΔPS −181 · ΔAG −32 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 211/340 · AG 19/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 276/340 · EE: Terror 5/6 (sin activar) · buffs: —`

#### Ciclo 2
**Orden de iniciativa:** AZ8.1 (4 éxitos, 2 seises) → AZ8.2 (2 éxitos) → Segador#1 (1 éxitos) → Segador#2 (1 éxitos).

##### Turno 2.1 — AZ8.1
`Antes · PS 211/340 · AG 19/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 276/340 · EE: Terror 5/6 (sin activar) · buffs: —`
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> Segador#1 queda Expuesto
> Segador#1 queda Moribundo
> Segador#1 cae (KO)
> [RESULTADO] AZ8.1 → Segador#1: impacto agravado · bruto 133 → tras defensas 119 · AG −8 · PS −111 · total 119 · reacción −20 AG
**Balance del turno:** daño causado 119 · AG gastado 0 · RC gastado 0 (RC 3→8) · rival Segador#1: ΔPS −111 · ΔAG −28 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 211/340 · AG 37/181 · RC 8/9 · AP gastada · AS libre · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 276/340 · EE: Terror 5/6 (sin activar) · buffs: —`

> ☠ **Segador#1 cae** (ciclo 2, turno 2.1).

##### Turno 2.2 — AZ8.2
`Antes · PS 276/340 · AG 81/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 211/340 · EE: Terror 3/6 (sin activar) · buffs: —`
> AZ8.2 +2 RC por daño a PS (5/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (8/9)
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 queda Moribundo
> Segador#2 muere
> Segador#2 recupera 14 AG (Almud) (14/140)
> Almud: Segador#2 +1 Alma Brotada (1/3)
> Segador#2 sobrevive por Necrópolis (1 PS)
> Segador#2 recibe golpe estando expuesto: +14 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Segador#2: impacto critico · bruto 240 → tras defensas 226 · AG −8 · PS −218 · total 226 · sin reacción
> → Acción Secundaria (AS):
> Defensa desviar de Segador#2 (4 vs 3): ataque anulado
> Desvío: AZ8.2 pierde 20 AG
> [RESULTADO] AZ8.2 → Segador#2: ataque anulado (defensa desviar) · reacción −20 AG
> → Acción Adicional (−20 AG):
> Segador#2 sin AG para reaccionar
> Segador#2 queda Expuesto
> Segador#2 queda Moribundo
> Segador#2 muere
> [RESULTADO] AZ8.2 → Segador#2: impacto critico · bruto 240 → tras defensas 226 · AG −8 · PS −218 · total 226 · sin reacción
**Balance del turno:** daño causado 452 · AG gastado 40 · RC gastado 0 (RC 3→8) · rival Segador#2: ΔPS −235 · ΔAG −8 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 276/340 · AG 59/181 · RC 8/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 211/340 · EE: Terror 3/6 (sin activar) · buffs: —`

> ☠ **Segador#2 cae** (ciclo 2, turno 2.2).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Segador no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Segador#1 | PJ | 0/182 (caído) | 0/140 | 7/12 | 129 | 357 | 2 | 1 | 0 | — |
| Segador#2 | PJ | 0/182 (caído) | 0/140 | 7/12 | 64 | 690 | 1 | 0 | 0 | — |
| AZ8.1 | AZ | 211/340 | 37/181 | 8/9 | 357 | 129 | 3 | 0 | 0 | Terror 5/6 (sin activar) |
| AZ8.2 | AZ | 276/340 | 59/181 | 8/9 | 690 | 64 | 4 | 2 | 0 | Terror 3/6 (sin activar) |

**Balance del bando PJ:** daño infligido 193 · daño recibido 1047 · impactos 3 · críticos 1 · curado 0 · habilidades 4.

**Balance del bando AZ:** daño infligido 1047 · daño recibido 193 · impactos 7 · críticos 2.

**Bajas:** Segador#1 (PJ) en 2.1 · Segador#2 (PJ) en 2.2.

---

## 8. Aberrante — 2v2 vs AZ8

**Semilla:** `1252554230` · **Duración:** 2 ciclos · **Resultado:** **victoria del bando AZ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 220 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Derrota PJ en 2 ciclos: el bando PJ infligió 0 y recibió 1264; supervivientes PJ: sin supervivientes.
- Primera baja: Aberrante#1 (PJ) en 2.1 · mayor impacto por tirada: AZ8.1 → Aberrante#1 (220, critico). Kit observado: Garras Terribles ×2, Depredación ×2. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aberrante#1 | PJ | protagonista | 382 | 120 | 9 | 90 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Aberrante#2 | PJ | aliado | 382 | 120 | 9 | 90 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.1 (4 éxitos, 2 seises) → AZ8.2 (4 éxitos, 1 seises) → Aberrante#2 (2 éxitos, 1 seises) → Aberrante#1 (1 éxitos).

##### Turno 1.1 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Aberrante#1 queda Expuesto
> Aberrante#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Aberrante#1: impacto agravado · bruto 133 → tras defensas 113 · AG −100 · PS −13 · total 113 · reacción −20 AG
> → Acción Secundaria (AS):
> Aberrante#1 sin AG para reaccionar
> Aberrante#1 queda Expuesto
> Aberrante#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Aberrante#1: impacto critico · bruto 240 → tras defensas 220 · AG −12 · PS −208 · total 220 · sin reacción
> → Acción Adicional (−20 AG):
> Aberrante#1 sin AG para reaccionar
> AZ8.1 no logra impactar (0 éxitos)
> [RESULTADO] AZ8.1 → Aberrante#1: fallo (0 éxitos) · sin reacción
**Balance del turno:** daño causado 333 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Aberrante#1: ΔPS −221 · ΔAG −108 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

##### Turno 1.2 — AZ8.2
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> Aberrante#2 resta 2 éxitos (2 restantes)
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Aberrante#2: impacto agravado · bruto 133 → tras defensas 113 · AG −100 · PS −13 · total 113 · reacción −20 AG
> → Acción Secundaria (AS):
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Aberrante#2: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Adicional (−20 AG):
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Aberrante#2: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**Balance del turno:** daño causado 339 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Aberrante#2: ΔPS −215 · ΔAG −108 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 161/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: — · buffs: —`

##### Turno 1.3 — Aberrante#2 (aliado)
`Antes · PS 167/382 · AG 12/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Aberrante#1 PS 161/382 · EE: — · buffs: —`
> Aberrante#2 recupera 12 AG
> Aberrante#2 +3 RC (6/9)
> Aberrante#2 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ8.2
> Utilidad Carbono: Garras Terribles
> Aberrante#2 gasta 1 RC en Depredación (4 RC)
> Utilidad Carbono: Depredación
> Aberrante#2 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#2: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Defensa desviar de AZ8.2 (4 vs 2): ataque anulado
> Desvío: Aberrante#2 pierde 40 AG
> AZ8.2 contraataca (−40 AG)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 queda Moribundo
> Aberrante#2 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] CONTRATAQUE AZ8.2 → Aberrante#2: impacto critico · bruto 240 → tras defensas 220 · AG −0 · PS −220 · total 220 · sin reacción
> [RESULTADO] Aberrante#2 → AZ8.2: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 · AG gastado 40 · RC gastado 5 (RC 3→1) · rival AZ8.2: ΔPS 0 · ΔAG −60 · ΔRC 0 · compañero Aberrante#1: ΔPS 0 · EE rival: Terror 3/6 (sin activar)
`Después · PS -53/382 (MORIBUNDO) · AG 12/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 1 · compañero: Aberrante#1 PS 161/382 · EE: — · buffs: imbuir`

> ⚠ **Aberrante#2 queda moribundo** (ciclo 1, turno 1.3).

##### Turno 1.4 — Aberrante#1 (protagonista)
`Antes · PS 161/382 · AG 12/120 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Aberrante#2 PS -53/382 · EE: — · buffs: —`
> Aberrante#1 recupera 12 AG
> Aberrante#1 +3 RC (6/9)
> Aberrante#1 gasta 1 RC en Garras Terribles (5 RC)
> Garras Terribles: imbuir activo (+30 al siguiente ataque)
> Garras Terribles: aplica 3 Terror a AZ8.1
> Utilidad Carbono: Garras Terribles
> Aberrante#1 gasta 1 RC en Depredación (4 RC)
> Utilidad Carbono: Depredación
> Aberrante#1 gasta 3 RC en Erupción Aberrante (II-7 s/nombre en doc) (1 RC)
> Erupción Aberrante (II-7 s/nombre en doc) de Aberrante#1: perfil 40/30/20, Aturdimiento 0, paralisis 1
> Defensa desviar de AZ8.1 (3 vs 1): ataque anulado
> Desvío: Aberrante#1 pierde 40 AG
> AZ8.1 contraataca (−40 AG)
> Aberrante#1 sin AG para reaccionar
> Aberrante#1 queda Expuesto
> Aberrante#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] CONTRATAQUE AZ8.1 → Aberrante#1: impacto basico · bruto 53 → tras defensas 33 · AG −0 · PS −33 · total 33 · sin reacción
> [RESULTADO] Aberrante#1 → AZ8.1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
**Balance del turno:** daño causado 0 · AG gastado 40 · RC gastado 5 (RC 3→1) · rival AZ8.1: ΔPS 0 · ΔAG −60 · ΔRC 0 · compañero Aberrante#2: ΔPS 0 · EE rival: Terror 3/6 (sin activar)
`Después · PS 128/382 · AG 12/120 · RC 1/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 1 · compañero: Aberrante#2 PS -53/382 · EE: — · buffs: imbuir`

#### Ciclo 2
**Orden de iniciativa:** AZ8.1 (4 éxitos, 1 seises) → AZ8.2 (2 éxitos) → Aberrante#2 (1 éxitos, 1 seises) → Aberrante#1 (0 éxitos).

##### Turno 2.1 — AZ8.1
`Antes · PS 340/340 · AG 101/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: Terror 3/6 (sin activar) · buffs: —`
> AZ8.1 +3 RC por daño a PS (6/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (9/9)
> Aberrante#1 sin AG para reaccionar
> Aberrante#1 queda Expuesto
> Aberrante#1 recibe golpe estando expuesto: +12 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Aberrante#1: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
> → Acción Secundaria (AS):
> Aberrante#1 sin AG para reaccionar
> Aberrante#1 queda Expuesto
> Aberrante#1 queda Moribundo
> Aberrante#1 cae (KO)
> [RESULTADO] AZ8.1 → Aberrante#1: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**Balance del turno:** daño causado 226 · AG gastado 0 · RC gastado 0 (RC 3→9) · rival Aberrante#1: ΔPS −202 · ΔAG −12 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 119/181 · RC 9/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: Terror 3/6 (sin activar) · buffs: —`

> ☠ **Aberrante#1 cae** (ciclo 2, turno 2.1).

##### Turno 2.2 — AZ8.2
`Antes · PS 340/340 · AG 101/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Terror 3/6 (sin activar) · buffs: —`
> AZ8.2 +4 RC por daño a PS (7/9)
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (9/9)
> Aberrante#2 sin AG para reaccionar
> Aberrante#2 queda Expuesto
> Aberrante#2 muere
> [RESULTADO] AZ8.2 → Aberrante#2: impacto agravado · bruto 133 → tras defensas 113 · AG −12 · PS −101 · total 113 · sin reacción
**Balance del turno:** daño causado 113 · AG gastado 0 · RC gastado 0 (RC 3→9) · rival Aberrante#2: ΔPS −101 · ΔAG −12 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 119/181 · RC 9/9 · AP gastada · AS libre · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Terror 3/6 (sin activar) · buffs: —`

> ☠ **Aberrante#2 cae** (ciclo 2, turno 2.2).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Aberrante no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aberrante#1 | PJ | 0/382 (caído) | 0/120 | 1/9 | 0 | 592 | 0 | 0 | 0 | — |
| Aberrante#2 | PJ | 0/382 (caído) | 0/120 | 1/9 | 0 | 672 | 0 | 0 | 0 | — |
| AZ8.1 | AZ | 340/340 | 119/181 | 9/9 | 592 | 0 | 5 | 1 | 0 | Terror 3/6 (sin activar) |
| AZ8.2 | AZ | 340/340 | 119/181 | 9/9 | 672 | 0 | 5 | 1 | 0 | Terror 3/6 (sin activar) |

**Balance del bando PJ:** daño infligido 0 · daño recibido 1264 · impactos 0 · críticos 0 · curado 0 · habilidades 6.

**Balance del bando AZ:** daño infligido 1264 · daño recibido 0 · impactos 10 · críticos 2.

**Bajas:** Aberrante#1 (PJ) en 2.1 · Aberrante#2 (PJ) en 2.2.

---

## 9. Velocista — 2v2 vs AZ8

**Semilla:** `852712951` · **Duración:** 3 ciclos · **Resultado:** **victoria del bando PJ**

**TEC del combate:** 6 · **AZ8 calibrado:** DAÑO 240 (neto esperado 223 por impacto contra la RS/blindaje del protagonista).

**Análisis (2 líneas):**

- Victoria PJ en 3 ciclos: el bando PJ infligió 1135 y recibió 873; supervivientes PJ: Velocista#2 45/232 PS.
- Primera baja: AZ8.2 (AZ) en 2.1 · mayor impacto por tirada: AZ8.1 → Velocista#1 (224, critico). Kit observado: sin utilidades registradas. Fronteras: no aplica (solo Guardián; AZ con 0 aliados).

### Fichas

| Unidad | Bando | Rol | PS | AG | RC | RS | TEC | Aliados (inicial) | Arma / perfil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Velocista#1 | PJ | protagonista | 232 | 170 | 9 | 60 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| Velocista#2 | PJ | aliado | 232 | 170 | 9 | 60 | 6 | 1 | BAS 30 / AGR 45 / CRIT 60 → 30 / 45 / 60 |
| AZ8.1 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |
| AZ8.2 | AZ | enemigo | 340 | 181 | 9 | 230 | 6 | 0 | AZ8 · DAÑO 240 (tabla 240) · contundente |

### Transcript turno por turno

**Iniciativa inicial (ciclo 1, se re-tira cada ciclo):** TEC igualada a 6; se ordena por éxitos, seises y moneda justa.
#### Ciclo 1
**Orden de iniciativa:** AZ8.1 (5 éxitos, 1 seises) → Velocista#2 (2 éxitos, 1 seises) → AZ8.2 (2 éxitos) → Velocista#1 (1 éxitos).

##### Turno 1.1 — AZ8.1
`Antes · PS 340/340 · AG 181/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (3/9)
> Defensa desviar de Velocista#1 (4 vs 3): ataque anulado
> Desvío: AZ8.1 pierde 20 AG
> Velocista#1 contraataca (−40 AG)
> Defensa esquivar de AZ8.1 (2 vs 2): ataque anulado
> [RESULTADO] CONTRATAQUE Velocista#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> [RESULTADO] AZ8.1 → Velocista#1: ataque anulado (defensa desviar) · reacción −20 AG · contraataque −40 AG
> → Acción Secundaria (AS):
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Velocista#1: impacto agravado · bruto 133 → tras defensas 117 · AG −90 · PS −27 · total 117 · reacción −20 AG
> → Acción Adicional (−20 AG):
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 queda Moribundo
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Velocista#1: impacto critico · bruto 240 → tras defensas 224 · AG −17 · PS −207 · total 224 · sin reacción
**Balance del turno:** daño causado 341 · AG gastado 60 · RC gastado 0 (RC 0→3) · rival Velocista#1: ΔPS −234 · ΔAG −153 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 340/340 · AG 121/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.2 PS 340/340 · EE: — · buffs: —`

> ⚠ **Velocista#1 queda moribundo** (ciclo 1, turno 1.1).

##### Turno 1.2 — Velocista#2 (aliado)
`Antes · PS 232/232 · AG 170/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Velocista#1 PS -2/232 · EE: — · buffs: —`
> Velocista#2 recupera 17 AG
> Velocista#2 +2 RC (5/9)
> Velocista#2 gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> [RESULTADO] Velocista#2 → AZ8.2: impacto critico · bruto 155 → tras defensas 130 · AG −130 · PS −0 · total 130 · reacción −20 AG
> Ataque AS de Velocista#2:
> [RESULTADO] Velocista#2 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · reacción −20 AG
> → Acción principal comprada (−60 AG):
> Velocista#2 gasta 1 RC en Patada Quebradora (1 RC)
> Patada Quebradora de Velocista#2: perfil 30/45/60, Aturdimiento 0, herida 1
> AZ8.2 sin AG para reaccionar
> [RESULTADO] Velocista#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> AZ8.2 sin AG para reaccionar
> [RESULTADO] Velocista#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> AZ8.2 sin AG para reaccionar
> AZ8.2 sufre Marca (1 ciclo)
> [RESULTADO] Velocista#2 → AZ8.2: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**Balance del turno:** daño causado 450 · AG gastado 100 · RC gastado 4 (RC 3→1) · rival AZ8.2: ΔPS −320 · ΔAG −170 · ΔRC 0 · compañero Velocista#1: ΔPS 0 · EE rival: Marca [1 ciclo] · Vulnerabilidad (Herida) 3/6 (sin activar)
`Después · PS 232/232 · AG 70/170 · RC 1/9 · AP gastada · AS gastada · compradas 3/2 · Aliados 1 · compañero: Velocista#1 PS -2/232 · EE: — · buffs: —`

##### Turno 1.3 — AZ8.2
`Antes · PS 20/340 · AG 11/181 · RC 0/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Marca [1 ciclo] · Vulnerabilidad (Herida) 3/6 (sin activar) · buffs: —`
> AZ8.2 recupera 18 AG
> AZ8.2 +3 RC (3/9)
> AZ8.2 se recupera de Marca
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Velocista#2: impacto agravado · bruto 133 → tras defensas 117 · AG −50 · PS −67 · total 117 · reacción −20 AG
> → Acción Secundaria (AS):
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Velocista#2: impacto agravado · bruto 133 → tras defensas 117 · AG −17 · PS −100 · total 117 · sin reacción
> → Acción Adicional (−20 AG):
> Velocista#2 sin AG para reaccionar
> Velocista#2 queda Expuesto
> Velocista#2 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.2 → Velocista#2: impacto basico · bruto 53 → tras defensas 37 · AG −17 · PS −20 · total 37 · sin reacción
**Balance del turno:** daño causado 271 · AG gastado 20 · RC gastado 0 (RC 0→3) · rival Velocista#2: ΔPS −187 · ΔAG −53 · ΔRC 0 · compañero AZ8.1: ΔPS 0 · EE rival: —
`Después · PS 20/340 · AG 9/181 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: AZ8.1 PS 340/340 · EE: Vulnerabilidad (Herida) 3/6 (sin activar) · buffs: —`

##### Turno 1.4 — Velocista#1 (protagonista)
`Antes · PS -2/232 (MORIBUNDO) · AG 17/170 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Velocista#2 PS 45/232 · EE: — · buffs: —`
> Velocista#1 recupera 17 AG
> Velocista#1 estabiliza 7 PS (moribundo: 0)
> Velocista#1 +2 RC (5/9)
> Velocista#1 gasta 3 RC en Cierre (2 RC)
> Cierre de Velocista#1: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ8.1 (3 vs 2): ataque anulado
> [RESULTADO] Velocista#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista#1:
> [RESULTADO] Velocista#1 → AZ8.1: impacto basico · bruto 30 → tras defensas 5 · AG −0 · PS −5 · total 5 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#1:
> AZ8.1 resta 2 éxitos (3 restantes)
> [RESULTADO] Velocista#1 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
**Balance del turno:** daño causado 55 · AG gastado 20 · RC gastado 3 (RC 3→2) · rival AZ8.1: ΔPS −55 · ΔAG −60 · ΔRC 0 · compañero Velocista#2: ΔPS 0 · EE rival: Marca 3/6 (sin activar)
`Después · PS 0/232 (MORIBUNDO) · AG 14/170 · RC 2/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Velocista#2 PS 45/232 · EE: — · buffs: —`

#### Ciclo 2
**Orden de iniciativa:** Velocista#2 (4 éxitos, 1 seises) → Velocista#1 (3 éxitos, 2 seises) → AZ8.1 (3 éxitos, 1 seises) → AZ8.2 (3 éxitos).

##### Turno 2.1 — Velocista#2 (aliado)
`Antes · PS 45/232 · AG 17/170 · RC 1/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Velocista#1 PS 0/232 · EE: — · buffs: —`
> Velocista#2 +4 RC por daño a PS (5/9)
> Velocista#2 recupera 17 AG
> Velocista#2 +2 RC (7/9)
> Velocista#2 gasta 3 RC en Cierre (4 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.2 sin AG para reaccionar
> AZ8.2 queda Expuesto
> AZ8.2 queda Moribundo
> AZ8.2 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] Velocista#2 → AZ8.2: impacto critico · bruto 155 → tras defensas 130 · AG −9 · PS −121 · total 130 · sin reacción
> Ataque AS de Velocista#2:
> AZ8.2 sin AG para reaccionar
> AZ8.2 cae (KO)
> [RESULTADO] Velocista#2 → AZ8.2: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · sin reacción
**Balance del turno:** daño causado 180 · AG gastado 0 · RC gastado 3 (RC 1→4) · rival AZ8.2: ΔPS −171 · ΔAG −9 · ΔRC 0 · compañero Velocista#1: ΔPS 0 · EE rival: Vulnerabilidad (Herida) 5/6 (sin activar) · Marca 2/6 (sin activar)
`Después · PS 45/232 · AG 34/170 · RC 4/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 1 · compañero: Velocista#1 PS 0/232 · EE: — · buffs: —`

> ☠ **AZ8.2 cae** (ciclo 2, turno 2.1).

##### Turno 2.2 — Velocista#1 (protagonista)
`Antes · PS 0/232 (MORIBUNDO) · AG 14/170 · RC 2/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 1 · compañero: Velocista#2 PS 45/232 · EE: — · buffs: —`
> Velocista#1 +2 RC por daño a PS (4/9)
> Velocista#1 recupera 17 AG
> Velocista#1 +2 RC (6/9)
> Velocista#1 gasta 3 RC en Cierre (3 RC)
> Cierre de Velocista#1: perfil 30/45/80, Aturdimiento 0, herida 2
> Defensa esquivar de AZ8.1 (2 vs 2): ataque anulado
> [RESULTADO] Velocista#1 → AZ8.1: ataque anulado (defensa esquivar) · reacción −20 AG
> Ataque AS de Velocista#1:
> AZ8.1 resta 1 éxito (2 restantes)
> [RESULTADO] Velocista#1 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#1:
> AZ8.1 sufre Marca (1 ciclo)
> [RESULTADO] Velocista#1 → AZ8.1: impacto agravado · bruto 75 → tras defensas 50 · AG −0 · PS −50 · total 50 · reacción −20 AG
**Balance del turno:** daño causado 100 · AG gastado 20 · RC gastado 3 (RC 2→3) · rival AZ8.1: ΔPS −100 · ΔAG −60 · ΔRC 0 · compañero Velocista#2: ΔPS 0 · EE rival: Marca [1 ciclo]
`Después · PS 0/232 (MORIBUNDO) · AG 11/170 · RC 3/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 1 · compañero: Velocista#2 PS 45/232 · EE: — · buffs: —`

##### Turno 2.3 — AZ8.1
`Antes · PS 185/340 · AG 1/181 · RC 3/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: AZ8.2 CAÍDO · EE: Marca [1 ciclo] · buffs: —`
> AZ8.1 +2 RC por daño a PS (5/9)
> AZ8.1 recupera 18 AG
> AZ8.1 +3 RC (8/9)
> AZ8.1 se recupera de Marca
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 recibe golpe estando expuesto: +17 AG y deja de estar expuesto
> [RESULTADO] AZ8.1 → Velocista#1: impacto basico · bruto 53 → tras defensas 37 · AG −11 · PS −26 · total 37 · sin reacción
> → Acción Secundaria (AS):
> Velocista#1 sin AG para reaccionar
> Velocista#1 queda Expuesto
> Velocista#1 muere
> [RESULTADO] AZ8.1 → Velocista#1: impacto critico · bruto 240 → tras defensas 224 · AG −17 · PS −207 · total 224 · sin reacción
**Balance del turno:** daño causado 261 · AG gastado 0 · RC gastado 0 (RC 3→8) · rival Velocista#1: ΔPS −233 · ΔAG −11 · ΔRC 0 · compañero AZ8.2: ΔPS 0 · EE rival: —
`Después · PS 185/340 · AG 19/181 · RC 8/9 · AP gastada · AS gastada · compradas 0/2 · Aliados 0 · compañero: AZ8.2 CAÍDO · EE: — · buffs: —`

> ☠ **Velocista#1 cae** (ciclo 2, turno 2.3).

#### Ciclo 3
**Orden de iniciativa:** AZ8.2 (4 éxitos, 3 seises) → Velocista#2 (2 éxitos) → Velocista#1 (2 éxitos) → AZ8.1 (1 éxitos).

##### Turno 3.2 — Velocista#2 (aliado)
`Antes · PS 45/232 · AG 34/170 · RC 4/9 · AP/AS se reinician al inicio · compradas 0/2 · Aliados 0 · compañero: Velocista#1 CAÍDO · EE: — · buffs: —`
> Velocista#2 +2 RC por daño a PS (6/9)
> Velocista#2 recupera 17 AG
> Velocista#2 +2 RC (8/9)
> Velocista#2 gasta 3 RC en Cierre (5 RC)
> Cierre de Velocista#2: perfil 30/45/80, Aturdimiento 0, herida 2
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Expuesto
> AZ8.1 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] Velocista#2 → AZ8.1: impacto critico · bruto 155 → tras defensas 130 · AG −19 · PS −111 · total 130 · sin reacción
> Ataque AS de Velocista#2:
> AZ8.1 sin AG para reaccionar
> AZ8.1 queda Moribundo
> AZ8.1 recibe golpe estando expuesto: +18 AG y deja de estar expuesto
> [RESULTADO] Velocista#2 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
> → Acción secundaria comprada (−20 AG):
> Ataque AS de Velocista#2:
> AZ8.1 sin AG para reaccionar
> AZ8.1 cae (KO)
> AZ8.1 sufre Marca (1 ciclo)
> [RESULTADO] Velocista#2 → AZ8.1: impacto critico · bruto 135 → tras defensas 110 · AG −0 · PS −110 · total 110 · sin reacción
**Balance del turno:** daño causado 350 · AG gastado 20 · RC gastado 3 (RC 4→5) · rival AZ8.1: ΔPS −331 · ΔAG −19 · ΔRC 0 · compañero Velocista#1: ΔPS 0 · EE rival: Marca [1 ciclo] · Vulnerabilidad (Herida) 2/6 (sin activar)
`Después · PS 45/232 · AG 31/170 · RC 5/9 · AP gastada · AS gastada · compradas 1/2 · Aliados 0 · compañero: Velocista#1 CAÍDO · EE: — · buffs: —`

> ☠ **AZ8.1 cae** (ciclo 3, turno 3.2).


### Fronteras del Edén (solo aliados)

- No aplica: la clase Velocista no conoce Fronteras del Edén. Los AZ tienen `est.aliados = 0`, así que la regla Fix 3a nunca la habilitaría en este bando.
- Comprobación del escenario: cada PJ **empieza** con `est.aliados = 1` (baja a 0 si el compañero cae); cada AZ, `est.aliados = 0`.

### Resultado final

| Unidad | Bando | PS | AG | RC | Daño infligido | Daño recibido | Impactos | Críticos | Curado | EE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Velocista#1 | PJ | 0/232 (caído) | 0/170 | 3/9 | 155 | 602 | 4 | 0 | 0 | — |
| Velocista#2 | PJ | 45/232 | 31/170 | 5/9 | 980 | 271 | 10 | 7 | 0 | — |
| AZ8.1 | AZ | 0/340 (caído) | 0/181 | 8/9 | 602 | 505 | 4 | 2 | 0 | Marca [1 ciclo] · Vulnerabilidad (Herida) 2/6 (sin activar) |
| AZ8.2 | AZ | 0/340 (caído) | 0/181 | 3/9 | 271 | 630 | 3 | 0 | 0 | Vulnerabilidad (Herida) 5/6 (sin activar) · Marca 2/6 (sin activar) |

**Balance del bando PJ:** daño infligido 1135 · daño recibido 873 · impactos 14 · críticos 7 · curado 0 · habilidades 6.

**Balance del bando AZ:** daño infligido 873 · daño recibido 1135 · impactos 7 · críticos 2.

**Bajas:** AZ8.2 (AZ) en 2.1 · Velocista#1 (PJ) en 2.3 · AZ8.1 (AZ) en 3.2.

---

## Nota metodológica

- Los 9 combates son 2v2 puros: dos PJ de la misma clase contra dos AZ8. El «protagonista» es el PJ #1; el #2 es su aliado y comparte clase, arma y Ánima, de modo que la clase es la única variable de bando.
- `est.aliados` = aliados vivos en cada PJ (1 al inicio; 0 si el compañero cae) es lo que habilita Fronteras del Edén (Fix 3a dinámico). Los AZ llevan `est.aliados = 0` y no pueden activarla. Esta es la única vía por la que Fronteras aparece en los transcripts.
- La IA de grupo usa emparejamiento por carriles (PJ#1↔AZ8.1, PJ#2↔AZ8.2); si el par cae, se ataca al superviviente. Si el objetivo muere a mitad de turno, las acciones restantes de ese turno no se redirigen (limitación del orquestador, no del motor 1v1).
- El motor resuelve las habilidades de área contra el objetivo elegido, no contra todos los enemigos (limitación conocida de `az_grupo.js`).
- No se modificó ningún archivo original: la carga es en un contexto `vm` aislado, la tabla AZ y la instrumentación de `resolverAtaque` se sustituyen solo en memoria.

_Fin de los 9 transcripts 2v2._
