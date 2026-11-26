# SOTS — Sistema para memoria (Core v0.14 · BETA 0.14.0 «The Nostalgic Patch» · 2026-10)

> Nota de estudio derivada de `Core book SOTS (0.14).md` + `SOTS_Combat_Mechanics.md` + `SOTS_Corebook_Index_Summary.md` + `SOTS_Critique.md` + hoja `Tabla de Diseño SOTS - Amenaza 0.14.csv`.
> Fuente de verdad: Google Doc `Core book SOTS (0.14)` (solo lectura, docId `196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ`). Patch vigente: **BETA 0.14.0 (10/2026)**, corebook l.5254-5325.

## 1. Premisa y tono

- **Sons of the Sky** es un juego de rol de superhéroes ("**celestiales**") en **Trinité** (antes **Elsbourg**), metrópolis isleña franco-mediterránea (isla Mégalys).
- Línea temporal: **Época Dorada** (1960-80, héroes enmascarados, adorados como santos, "Phalanx" es el primero) → **Héroes de plástico** (1990-2000, corporativos, fama, Labyrinth) → **Gran Recesión** (2008-presente: crimen, mafias, adicción).
- El **Árbitro** es la figura estatal que vigila a los celestiales ("vigilar a los vigilantes"); Andrew Rose instaura las **tarjetas tricolor** (púrpura/azul/verde) que segregan la ciudad por riqueza.
- Los PJ son justicieros/arqueólogos de un mundo confuso y cruel. La **Orden Hermética del Crepúsculo Dorado**, la **Iglesia Teofanista**, corporaciones (Aumed Vitalics, Vortex) y mafias pueblan el poder.
- Drogas/sustancias: **Quima** (Aumed Vitalics) y **perlas escarlata** (generan aberraciones).
- **20 distritos**: Citadelle, Villeneuve, St. Jêrome, Artisans, Kunst, Trinité, Port des Arts, Étoile, Petite Espagne, Monteverde, Deux Rois, Gothique, Cité Bleue, Alcourt, Bellevue, La Rose, Arc-en-ciel, Lauriers, St. Clair, St. Éveil.
- Estructura del libro (11 capítulos): Intro, Creación, Arquetipos, Combate, Investigación, PNJ, Objetos, DJ, Gran Travesía, Escaramuzas, Apéndice.

## 2. Resolución (dados) — CANON OFICIAL 0.14

- **Pool de d6 por éxitos**: tiras tantos d6 como el atributo; **4-6 = 1 éxito** (no se suman). *Oficial desde BETA 0.14.0: ya no es borrador.*
- **Tiers de impacto por nº de éxitos**: **1 = Básico, 2 = Agravado, 4 = Crítico**. **3 éxitos = sigue Agravado** (no hay tier nuevo).
- **Empates** se rompen por nº de 6s. **STAT+**: los 3 cuentan como éxito (o los 6 doblan).
- **Ventaja / Desventaja** = **rerolls** de fallos / de éxitos (sustituyen al dado extra descartado).
- **Distancias**: cada 6 casillas = **−1 hito**.
- *Obsoleto:* el pool sumado y el margen 6/12 hitos del texto viejo.

## 3. Atributos (8)

- **CON** Constitución (también *sentidos* desde 0.13.3; **contrarresta Sigilo** desde 0.14), **FUE** Fuerza, **TEC** Técnica (ex-"DES", 0.13.3), **AGI** Agilidad (AGL), **VOL** Voluntad, **MEN** Mente, **CAR** Carisma/Presencia, **POD** Poder.
- **Cap de atributo (0.14 oficial)**: máximo **9**; en creación (nv1) el máximo por atributo es **5**; **+1 cap cada 4 niveles** (nv5→6, nv9→7, nv13→8, nv17→9).
- **Creación**: **27 puntos** en nv1; la progresión de atributos se extiende a lo largo de **20 niveles**. Mínimo **3** por atributo; se puede bajar de 3 ganando **medio punto de atributo por cada punto bajado**.
- **AGI**: determina el **movimiento** (ver §16) y es el atributo de **Sigilo** (0.14). **Agilidad Celestial**: movimiento secundario gratuito por turno; los éxitos adicionales en esquive permiten mover más casillas.
- *Obsoleto:* cap 3→6, los paquetes de 14/25 puntos y el movimiento fijo 6/3.

## 4. Creación de personaje

- Proceso interactivo (infancia → educación → edad adulta). El **Origen** fija equipamiento inicial y pasado reciente (puede tirarse al azar).
- Se elige **Arquetipo/Clase**, **Especialidades** y poderes. La **Obsesión** se sustituye por **Sombras del Yo** (§7).
- Stats de clase: **PS** (salud), **AG** (Aguante = recurso de acciones), **RS** (Resistencias), **RC** (Resonancia). Diseño por **12 puntos** (1-6 por eje) → ver §6, §25.
- Atributos: **27 puntos**, cap inicial **5** (máx. final 9), mínimo **3** (bajable con medio punto por punto), progresión hasta **20 niveles**.

## 5. Resonancia (RC) — REDISEÑO EN CURSO

- Alimenta las habilidades celestiales. **Coste de poderes: 1 / 3 / 6 RC** (Tier I/II/III; Tier 0 = 0).
- **La catalización (quemar máx→disponible) se ELIMINA.** La RC vieja (`2·RC-pt + Poder`, ganancia por arquetipo, empezar con RC = PODER) es vestigio.
- **Piso de Máx = 6** para que **todos accedan a todos los tiers** (un 6-cost exige Máx ≥ 6).
- Objetivos: invertir RC-pt debe dar valor inmediato; sin 6/turno; el que invierte poco no se queda sin actuar.
- Ejes de diseño (detalle en `SOTS_Critique.md` §4): **ganancia** (renta por Ánima / impulso de clase / por margen / conversión / fichas) · **uso del Máx** (acumular burst / **reservar efectos mantenidos** / pool de combos) · **qué compra invertir** (profundidad de Máx vs frecuencia de regen).
- Propuesta base: `Máx = 6 + RC-pt` · `RC/turno = 1 + escalón de Ánima` (1→5, techo AZ13) · impulsos por acto de clase (cap/turno) · los sostenidos **ocupan** Máx mientras duran.

## 6. Ánima, Poder, niveles y EXP (0.14: `## ÁNIMA` + `# CRECIMIENTO DEL PERSONAJE`)

- **Cambios de estructura 0.14**: el capítulo `## ÁNIMA` (l.479) sustituye al antiguo **PODER**; `# CRECIMIENTO DEL PERSONAJE` (l.2834) sustituye a **NIVELES Y ÁNIMA**.
- **20 niveles de Amenaza**: Ánima y nivel van **parejos** (0.14).
- **Ánima** sube el **Poder** (1→10); solo se gana derrotando enemigos celestiales o visitando lugares de aura celestial. *(El rango 1→10 es de 0.13; 0.14 solo afirma que Ánima y nivel van parejos con 20 niveles → reconciliar.)*
- Coste acumulado de Ánima por Poder: 2=1, 3=3, 4=5, 5=8, 6=11, 7=15, 8=19, 9=24, 10=30.
- **EXP/nivel**: base 50 EXP (+25% redondeado por nivel); en grupo se multiplica por nº de jugadores.
- **EXP de enemigos (0.14)**: se ajusta como **% del total necesario para subir de nivel** → **bosses 50 %**, **minibosses 25 %**, **enemigos 10 %**. Los **retos y eventos** también deben dar EXP para que no todo sea combate.
- Al subir nivel: eliges **+1 atributo** o **1 especialidad nueva** (máx 5 especialidades siempre).
- **ECs acumuladas** (= coste acumulado de Ánima): `P1=0, P2=1, P3=3, P4=5, P5=8, P6=11, P7=15, P8=19, P9=24, P10=30`, tope **33**.
- **Crecimiento de stats con el Ánima** (verificado contra la hoja de diseño):
  - `PS = (PS-pt + 1) × (50 + 2·ECs)`
  - `AG = (90 + 10·AG-pt) + (AG-pt + 2)·ECs`
  - `RS = 30·RS-pt` → **pool estático** de **30 RS por punto**, repartible entre tipos de daño. **Contabilidad: 1 punto de pool = 1 RS de daño físico = 2 RS de daño no físico** (el no-físico consume medio pool por punto de valor; mismo criterio que la armadura 20/40/70/100). El daño no escala con el Ánima; es anti-golpe-ligero (máx Básico = 6 hitos = 60).
  - *Ejemplo canónico (diseñador):* pool **120** → **90 a físico + 60 a no-físico** (valor) = **90 + 30 = 120** de pool. El tramo no físico vale el doble por punto gastado; no duplica el pool.
  - *Ejemplo:* Titán (RS-pt 4) = **120 RS** de pool → **120** a daño físico, **240** a no físico, o mezcla (p. ej. **60 físico + 120 arcano** = 60 + 60 = **120** de pool).
  - `RC-pt` → pendiente (ver §5).

> **Prioridad de fuente**: la *Tabla de Diseño SOTS* (hoja «Puntos de Clase (0.14)») manda sobre el corebook en **PS/AG/RES**. Valores canónicos: `PS = 50 + 50·PS-pt`, `AG = 90 + 10·AG-pt` y **`RS = 30·RS-pt`**. El corebook usa `40·RS-pt`: es un **error** (33 % alto) y no se copia. El total de RS es un **pool** de 30 por punto: **1 de pool = 1 RS físico = 2 RS no físico**, así que el gasto se reparte, no se duplica (60 de valor no físico cuestan 30 de pool).
- Todas las clases crecen el **mismo %** (P6 = 138 %, tope = 232 % sobre P2) → conservan identidad relativa.

### Poderes por Ánima (0.14)

Cada punto de Ánima compra **un poder de la clase**; las categorías se desbloquean por hitos de Ánima y de poderes ya desarrollados (no por nivel). Citas: `## ÁNIMA`, l.481-497.

| Ánima | Desbloqueo | Cita |
|---|---|---|
| **0** | Set de habilidades **nativas** de la clase (con las que se empieza). | l.483 |
| **1+** | Cada punto de Ánima = **1 poder de categoría 1**. | l.485 |
| **4** | **Categoría 2**, tras haber desarrollado **3 poderes de categoría 1**. | l.487 |
| **9** | **Poder final de categoría 3**, tras **5 poderes adicionales** entre categorías 1 y 2. | l.489 |
| **10** | **Trascendencia**: segunda clase celestial (obtiene su atributo celestial y sus poderes nativos). Desde Ánima 11 puede desarrollar cats. 1-2 de la nueva clase y los comunes 1-2, sin perder los de la original. | l.491-493 |
| **16** | **Categoría 3** del conjunto **común y multiclase**. | l.495 |
| **20** | Poder de **Ascensión**. | l.497 |

- **No vigente (nota de diseño, l.8301)**: la propuesta de **10 poderes por clase** es para **0.15**; el corebook 0.14 sigue repartiendo por **categorías 1/2/3**.
- El Ánima también sube **PS/AG** (fórmulas de ECs, arriba) y va pareja al **nivel de Amenaza** (20 niveles).

### Habilidades ★

- **Definición escrita en el corebook**: **★ = especialidad avanzada**, aprendible a partir de **nv4** (`l.553`, §8). Es la *única* definición formal de ★ en 0.14.
- **Uso en poderes/rasgos de clase — regla cerrada**: ★ en un **poder** encarece su **desbloqueo** en **+1 Ánima extra** sobre el coste normal; **no** encarece la **activación**, cuyo coste sigue siendo solo **RC** (o ninguno, si es un rasgo pasivo).
- **Es el coste de desbloqueo, no de activación RC**: el **+1 Ánima** se paga **una vez, al aprender** el poder, y se suma a la inversión de Ánima que ya exige su categoría. Ejemplo: un poder de **cat.1** que se desbloquea con **1 Ánima** exige **1 Ánima adicional** en su versión ★ (**2 Ánima invertidas** en total); sus usos posteriores cuestan lo que marque el poder en RC.
  - **Ejemplo**: **HIPERCARGA ★** (Eléctrico, l.6910) = **desbloqueo con Ánima +1 extra**; activación **3 RC** (sin recargo).
- **Activación de los poderes ★ existentes** (sin recargo de RC por el ★):
  - **CANALIZACIÓN MAGNÉTICA ★** (Eléctrico, l.6877): supeditada a una acción, **1-3 RC**.
  - **PARARRAYOS ★** (Eléctrico, l.6923): en tu turno sin acción ni reacción, **3 RC**.
  - **Rasgos ★ del Titán**: **GRAN IMPACTO ★** (l.8222) y **POSTURA GLORIOSA ★** (l.8225) **no listan coste RC** (son pasivos); el **+1 Ánima** se paga igualmente al desbloquearlos.
- **Especialidades ★**: son **avanzadas** y requieren **nv4+** (`l.553`, §8). **No** llevan recargo de Ánima: ahí ★ es marca de nivel, no coste.
- **Estado**: regla de autor **confirmada por el diseñador (2026-11-04)**, pendiente de **redactado en el corebook**; el canon 0.14 solo lista RC en los poderes ★. Cita: *"La estrellita en poderes es +1 anima extra, en especialidades es nv4+"*.

## 7. Sombras del Yo (sustituye a Obsesión en 0.14)

- La **Obsesión** se reemplaza por **Las Sombras del Yo** (`# LAS SOMBRAS DEL YO`, corebook 0.14 l.1581). Cada atributo tiene un **aspecto interior** con voz propia, arquetipo y trastorno; potencia situaciones concretas **a cambio de un coste**.
- **Sombras por atributo**: CON → **Deseo** (el Hedonista) · FUE → **Ira** (el Autoritario) · TEC → **Obsesión** (el Maniático) · AGI → **Miedo** (el Aprensivo) · VOL → **Intolerancia** (el Intransigente; exige una ideología, ver `# IDEOLOGÍAS`) · MEN → **Paranoia** (el Calculador) · CAR → **Ego** (el Impostor).
- **6 puntos de uso por sombra**. Al completarlos se activa su **Trastorno** (rasgo psicológico permanente). Al caer por debajo del **umbral de vida** se reparten **6 puntos** entre una o más sombras.
- **Recuperar puntos**: actuar según un trastorno recupera **1 punto**; máximo **3 puntos por sesión** (los concede el DJ según la interpretación).
- **Gastar puntos de sombra**:
  - **Vehemencia** (1 pt): en la tirada del atributo en uso, los **6 cuentan como 2 éxitos**.
  - **Perseverancia** (1 pt): reintentar una tirada del atributo cuando sea posible y relevante para la sombra.
  - **Influencia** (2 pts): usar la sombra para potenciar una tirada **de otro atributo** si encaja; los 6 cuentan doble.
  - **Delirio** (2 pts): la tirada de atributo pasa a ser **máxima**.
- *City of Sunset only*: lecturas de **tarot** en Labyrinth para recuperar puntos (efecto según el palo; ver documento de tramas).
- **IDEOLOGÍAS** es sección nueva 0.14 (p. ej. EXISTENCIA: **Salvación / Propósito / Decadencia**); alimenta la sombra de **VOL (Intolerancia)**.
- *Obsoleto:* el sistema de Obsesión y sus habilidades (Resurgir, Megalomanía) quedan sustituidos por Sombras del Yo.

## 8. Especialidades (0.14)

- Se consiguen en los **niveles 1, 4, 8, 12 y 16** (5 en total).
- **Básicas**: las elegibles al **crear el personaje**. **Avanzadas**: se desbloquean a partir del nivel en que ya se puede coger la segunda (**nv4**). **★ = marca de especialidad avanzada** (`l.553`, sin recargo de Ánima); para el ★ en **poderes** de clase (desbloqueo **+1 Ánima**), ver **§6 «Habilidades ★»**.
- La regla 0.13 de "2 a nv1 + 1 en nv5/nv10" queda obsoleta por esta progresión. La excepción de **Mente celestial** (2 físicas + 2 mentales a nv1) se mantiene como rasgo de clase, pendiente de reconciliar con los hitos 0.14.
- Categorías físicas: **Movilidad** (Veloz, Escurridizo, Acróbata, Juego de pies), **Combate** (Ambidiestro, Maestría del desvío, Pirotécnico, …), **Fortalecedores**, **Apoyo**; más mentales.

## 9. Combate

- **Iniciativa** = tirada de **Voluntad** fija para todo el combate; mayor iniciativa da ventaja de reacción.
- Acciones **principales / secundarias / adicionales (AA)** y **reacciones** de defensa. **AG** es el recurso.
- **Daño por grados**: Básico 10 · Agravado 15 · Crítico 20.
- Efectos de estado, umbral de vida, medidor de **Justicia**.
- **0.13.4 (rework defensa)**: los **bloqueos** se hacen con **FUE**; nueva acción **Resistir** (desvío con **CON**). Atacar a criaturas con **menor iniciativa** da **ventaja gratis** (solo en el turno propio del atacante).
- **0.14 (BETA 0.14.0, 10/2026)**: el **sistema de éxitos es oficial** (ya no borrador); movimiento **AGI+3/AGI**; **AGI** para Sigilo; **CON** contrarresta Sigilo; **estados a 6 cargas** (sin resistencia ni decaimiento); **Sombras del Yo** sustituyen a Obsesión.
- **Pendiente / TBD (no tocado por el patch 0.14)**: agarres/colisiones, kits de creación, efectos de área por grados, monturas, combos, efectos de estado cooperativos (burst).

## 10. Arquetipos y Clases

- Cap. 3: **10 Arquetipos Heroicos** + contador de Poder.
- Arquetipos base: **Vanguardia**, **Duelista**, **Especialistas**.
- Clases celestiales: Titán (ejemplo completo), y por 0.13.4: **Arquitecto** (nueva, modifica terreno), **Segador** (nueva, premia movimiento), + cambios en **Chamán, Forja, Guardián, Lobo, Fénix**.
- 0.13.4 junta las clases **Core y EX**.
- **Ejemplo — Clase: TITÁN 6/6**: PS 250 (+10/Ánima), RS 120 (pool de RS-pt 4), AG 120 (+5), RC 2 (+POD). Atributo Celestial **FUE** (fuerza sobrehumana, proficiencia y daño desarmado). Nativo **Levitación** (vuelo + Momentum). Poderes: Golpes Devastadores (supersónico / gancho catapulta), Danza Devastadora, Cadena de Golpes, Postura Gloriosa, Gran Impacto, Fuerza Imparable. Jugabilidad: Accesible ⭐. Stats recomendadas (16): CON 2, FUE 3, TEC 3, AGI 2, VOL 2, MEN 1, CAR 1.

## 11. Kits de diseño (Apéndice)

- **Equipo (0.14)** — pesos cerrados **1 / 3 / 6 / 9** (ligero/medio/pesado/colosal), **sin intermedios**. El **tipo** (comportamiento) se separa del **peso**: el peso es peso, el tipo es comportamiento. Hay una base de daño sólida y las categorías ganan sobre todo **rasgos** (como los escudos).
- **Grados por peso (0.14)**: arma peso 1 → **6 grados**; peso 3 → **7**; peso 6 → **9**; peso 9 → **12**.
- **Armaduras (0.14)**: peso 1 → **20 RES**; 3 → **40**; 6 → **70**; 9 → **100**. Invertir en daño **no físico** otorga el **doble** (ej.: 20 RES = 20 a un físico, 40 a no físicos, o combinación 10 físico + 20 arcano).
- **Escudos (0.14)**: peso 1 = **proyectiles**; 3 = **áreas proyectadas + lo anterior**; 6 = **proteger aliado + lo anterior**; 9 = **30 RES al bloquear + lo anterior**.
- **Atributos auxiliares**: normales AGI, FUE, Sutileza, Instinto; como segundo auxiliar CON, VOL, CAR, MEN, POD.
- *Obsoleto:* daño 4+peso (común) / 5+peso (especial), armadura 20/30 por peso y escudos +2/+3.
- **Poderes**: coste AG (0/30/60/90) → niveles de daño (8/10/12/16); área lineal/circular/cono cambia niveles; áreas restan niveles.

## 12. Estado de versión

- El archivo se llama 0.14; internamente conserva cabeceras v0.12 / v0.13.2 / v0.13.4 y el patch 0.14.0.
- **BETA 0.14.0 (10/2026) — «The Nostalgic Patch»**: cap **9** / **27 pts** / mín **3** / **20 niveles**; AGI vuelve a dar movimiento **AGI+3/AGI** y es atributo de **Sigilo**; **CON** anti-Sigilo; **Agilidad Celestial** (movimiento secundario gratis + éxitos extra de esquive); especialidades **1/4/8/12/16** (básicas/avanzadas); **20 niveles de Amenaza** y EXP por **%**; equipo **1/3/6/9** con grados **6/7/9/12**, armadura **20/40/70/100** y escudos por peso; **Sombras del Yo** sustituyen **Obsesión**; **estados a 6 cargas** (sin resistencia, sin decaimiento, efecto **1 ciclo**); **sistema de éxitos oficial**; renombres `## ÁNIMA` (antes PODER), `# CRECIMIENTO DEL PERSONAJE` (antes NIVELES Y ÁNIMA), `### TIPOS DE ARMAS` (antes CATEGORÍAS); **Trinité** sustituye a **Elsbourg**; nueva sección `# IDEOLOGÍAS`. **META**: los patches empiezan en **X.X.0**; El Clásico pasa a **0 variantes**.
- **0.13.3 (07/2026)**: CON para sentidos, DES→TEC, Catalización de Resonancia universal, RC inicial = PODER. *(Catalización y RC inicial quedan ELIMINADAS en el canon 2026-09, ver §5.)*
- **0.13.4 (09/2026)**: rework de defensa (bloqueo FUE + Resistir CON), ventaja por iniciativa, clases Arquitecto/Segador, ajustes en Chamán/Forja/Guardián/Lobo/Fénix, Core+EX unificadas, descansos rework.
- **2026-09 → oficializado en 0.14.0**: sistema de éxitos, tiers 1/2/4, hitos de daño repartibles, cap 5 / 27 pts / +1 por 4 niveles, crecimiento por Ánima (ECs), RES y RC máx estáticos, catalización fuera. Consolidado en **§31**.

---

# PROFUNDIZACIÓN (análisis detallado del corebook)

## 13. Creación de personaje (método y tiradas)

- **Creación rápida**: partes de los **8 puntos de Atributo del Arquetipo** + **6 puntos adicionales** libres.
- **Creación completa**: se narran vivencias pasadas y cada decisión modifica atributos finales (arranque de 3 por atributo). **Canon 0.14:** **27 puntos**, cap **5** a nv1 (máx. final **9**), mínimo **3** (bajable: medio punto por punto).
- **Atributos finales**: **27 puntos**, cap **5**/atributo a nv1 (+1 cap cada 4 niveles, tope **9**); progresión hasta **20 niveles**. `Compras de atributo` por EXP después.
- **Elección**: arquetipo + clase (**no se cambian** durante la partida). "1ª edición: 4 arquetipos y 20 clases".
- **Dificultad de clase**: Accesible ⭐ (directa) / Táctico ⭐⭐ (condicional) / Maestro ⭐⭐⭐ (compleja, sinergias).
- **Familia (d20)**: cultura y lengua materna (20 opciones), modelo familiar (padres/orfanato), NPCs auxiliares (hermano, mentor, mascota…), barrio de nacimiento con modificador (Citadelle/St Jêrome/Lauriers +3/+4 … Arc-en-ciel −3).
- **Ocupación familiar (d20 + mod. barrio)**: de "Errante Maldito" (nada) a "Árbitro de Político Importante" (3 contactos de alta clase, casas grandes, chófer). Define **patrimonio**: casas (pequeña/mediana/grande → +10%/+20%/+30% curen en descanso), contactos, dinero (écus).
- **Contactos**: nivel de confianza (DF d20) de −10 (Odio) a +10 (Amor incondicional).
- **Orígenes (d20 + mod. barrio; se tiran 2 y se elige 1)**: 25 entradas, de **Adicto** (−2, marcas de perla, cambia tipo de daño) a **Patrono de la Sociedad del Amanecer** (23, 70.000 écus, preguntas privadas). Dan modificador + patrimonio (contactos, dinero, casas, vehículos, proficiencias). Nombres clave: Andrew Rose, Sylvie Hyde, Thadeus Lyndon, Malastair, Norah Rose, Saul Carrel, Renée Alison, Singularity, Thomas Chapelle, Astarté, Helios Santana.
- **Atributos finales**: **27 puntos**, cap **5**/atributo a nv1 (+1 cap cada 4 niveles, tope **9**); progresión hasta **20 niveles**. `Compras de atributo` por EXP después.
- **Idiomas**: puntos = CAR + MEN (+ mod. barrio); nativo (francés dominante; alemán en Kunst, español en Petite Espagne, árabe en Cité Bleue, inglés en Citadelle/St Jêrome). Lengua Avanzada = 4 pts (sin desventaja); Correcta = 2 pts (desventaja interpersonal).

## 14. Atributos (detalle funcional)

- **CON**: inmunidad/resistencia a cansancio, enfermedad, toxicidad, sangrado; resiste EE *corporales* (Herida, Parálisis, Cansancio, Marca, Fractura); **sentidos** (vista/oído/olfato/tacto) desde 0.13.3; **contrarresta Sigilo** además de Mente (0.14).
- **FUE**: capacidad muscular; daño auxiliar CAC; carga = FUE + 3.
- **TEC** (ex-DES): uso de armas y certeza de golpes; toda tirada de arma.
- **AGI** (AGL): movimiento **AGI+3 casillas (AP) / AGI (AS)** (AGI 3 → 6/3); **atributo de Sigilo** (0.14); esquive (defensa activa), parkour, acrobacias. **Agilidad Celestial**: movimiento secundario gratuito por turno; los éxitos extra de esquive mueven más casillas. *Evasión eliminada en el canon nuevo.*
- **VOL**: coraza emocional; **Iniciativa**; resiste EE *espirituales* (Terror, Debilidad); resitir manipulación/miedo.
- **MEN**: intelecto, memoria, deducción; resiste ataques psíquicos; resiste EE *neurológicos* (locura, sueño — aunque el cap. de combate lista Confusión y Aturdimiento → revisar).
- **CAR**: presencia social; persuadir/seducir/mentir/liderar; órdenes en combate (Intimidar/Provocar).
- **POD**: atributo celestial **especial, no sube con EXP**; requiere **Esencias de la Creación**; cada nivel da una habilidad activa o pasiva.

## 15. Ciclo y turno de combate

- **Ciclo** = todos los turnos; se renuevan acciones y contador al inicio de cada ciclo.
- **Turno**: 1) recuperar AG (o PS en el suelo) → 2) daños/efectos de situación (área permanente, agarrado, desterrado…); las **cargas de EE no decaen** por turno en 0.14 → 3) acciones → 4) reducir iniciativa (opcional).
- **Iniciativa** = tirada de **VOL** fija para todo el combate; empate → atributo más alto/relanzar. **Ventaja de reacción** sobre quien tenga iniciativa inferior. Se puede **bajar la iniciativa** hasta **−VOL** (irreversible, no puede coincidir con otro).
- **Preparación**: si no hay emboscada, empiezas con una habilidad de 1 acción activada (pagando coste) y armas desenvainadas; consumibles NO.
- **Emboscada**: atacar tras **sigilo** a desprevenido = acción sin reacción del objetivo.
- **Acciones**: mínimo 2 por turno = **1 principal** (todos los dados) + **1 secundaria** (mitad de dados, redondeo arriba). **AA (adicionales)**: secundaria = 20 AG, principal = 60 AG; nº de AA según carga (0-1 carga=3, ≤mitad=2, >mitad=1).
- **Reacciones**: solo cuando ya gastaste la secundaria (o te privaron de ella); **máx 1 reacción por estímulo**; como reacción cuestan 20 AG.

## 16. Acciones, movimientos y defensas (claves)

- **Movimiento (0.14)**: **AGI+3 casillas AP / AGI AS** (AGI 3 → 6/3). **Agilidad Celestial**: movimiento secundario gratuito por turno; los éxitos extra de esquive mueven más casillas. **Sprint** duplica movimiento (coste **40 AG** en L672, pero **30 AG** en la referencia rápida L909 → inconsistencia). Retirarse: 2 AP/1 AS sin provocar oportunidad. Movimiento complejo = AP + AS.
- **Flanqueo/espalda**: ataques por retaguardia son **críticos** e **ignoran evasión**; el defensor puede girarse (con desventaja) y al terminar la reacción puede darse la vuelta gratis.
- **Defensas (rework 0.13.4)**:
  - **Bloqueo** = tirada de **FUE**; da "daño de bloqueo" salvo con escudo; requiere escudo para distancia/área.
  - **Esquive** = **AGI**; éxito desplaza 1 casilla (debe haber casilla libre).
  - **Desvío** = **TEC**, arriesgado: si fallas se anula toda tu tirada; si aciertas, **−20 AG al enemigo por hito** (canon nuevo). No sirve contra áreas.
  - **Resistir** = **CON**, variante del desvío contra "cualquier ataque que no sea hechizo".
  - **Rechazar** hechizo/acción física = tirada de atributo (o pasiva).
- **Tiradas pasivas**: no expuesto → **doble del atributo**; celestiales → **triple**. Válidas para forcejeo, ocultarse, acción social, resistir hechizo. *(La **defensa pasiva solo existe contra hechizos**; no hay evasión.)* Personajes expuestos/desprevenidos SIEMPRE usan pasiva.
- **Ataque**: tirada de **TEC** (CAC = competición de TEC). Distancia: dificultad por rango (rango1 = +1/casilla; rango2 = +1/2 casillas; rango0.5 = +2/casilla).
- **Choque**: empate en TEC CAC → tirada de FUE, el perdedor cae (derribo).
- **Ataque cargado** (20 AG): reduce a 1 los hitos para agravado → impacto siempre básico+agravado.
- **Otras acciones**: ataque de oportunidad (al salir del CAC), rotar sin coste en tu turno, buscar oculto (MENTE), levantar/lanzar objeto (daño = peso×10), romper objeto/pared, estudiar enemigo (MENTE: cada 4 hitos sobre CAR pasiva revela 1 dato), desenfundar, socorrer aliado, consumible, **respiro** (turno completo: +5 recuperaciones de AG), acciones de CAR (Intimidar/Provocar vs VOL).

## 17. Daño, resistencias y efectos

- **Hitos de daño (canon nuevo)**: son un **presupuesto de unidades repartible** entre tiers; cada unidad vale **10 (Básico) / 15 (Agravado) / 20 (Crítico)**. El arma define su **perfil** = triple Básico/Agravado/Crítico.
  - Ejemplo con 5 hitos: **30/15/20** (reparto 3/1/1, consistente) vs **10/15/60** (reparto 1/1/3, apostador).
  - Los tiers de ataque son por **éxitos**: 1/2/4 (3 = Agravado).
  - *Obsoleto:* "≥6 / ≥12 hitos" por suma.
- **Formas de daño**: Físico, Balístico (desventaja al esquivar), Hechizo (tirada de atributo, ignora evasión y distancia), Área proyectada (esquiva saliendo / bloqueo con escudo), Área invocada (esquiva saliendo o volador; no bloqueo/desvío).
- **Tipos → recurso**: Cortante/Perforante/Fuego/Hielo/Químico/Arcano dañan **AG** y al agotarse → **1 PS**; Contundente/Eléctrico/Psíquico dañan **AG→1 / PS→2**.
- **Blindaje y resistencias**: se resta resistencia del objetivo; el **daño imbuido** solo aplica tras superar blindaje con daño nativo; daño doble/mitad se calcula sobre el daño entrante.
- **Efectos de estado (0.14)**: **contador de 6 cargas**; los ataques repetidos lo cargan; **ya no se resisten**; **no decaen por turno**; al llenarse (6), **se activa el efecto durante 1 ciclo** y el contador se vacía. *(Obsoleto: el "metro de 9" y la "resistencia 9" de 0.13.)*
  - **CON (corporales)**: Herida (mitad del AG perdido → PS), Parálisis, Cansancio (recuperación AG=1), Marca (agravado/crítico a −3 hitos), Fractura (anula resistencias).
  - **MEN (mentales)**: Confusión (mitad del daño a sí mismo), Aturdimiento (doble AG en reacciones/AA).
  - **VOL (espirituales)**: Terror (pierdes 1s, 2s y 3s en cualquier dado), Debilidad (mitad del daño neto de tus ataques).
- **Otros estados**: Derribo, Retroceso, Arrastre, Inmovilizar, Arrolla, Protegido, Cegado, Vuelo/levitación.
- **Tamaños**: Pequeño (no bloquea, siempre daño básico al esquivar), Mediano (estándar), Grande (2x2, +200 PS, colisión 20/nivel de FUE, CAC alcance +1), Gigante (3x3, +500 PS, colisión 30/nivel, CAC 2 casillas +1 alcance).
- **Exposición**: a 0 AG quedas **expuesto** (sin mover/atacar/reacciones/evasión; todo ataque = crítico). <20 AG → recuperación de AG tras recibir daño.
- **Por debajo de 0 PS**: **Umbral de vida = CON×30 + POD×10**. Si el negativo lo supera → estado crítico (ayuda médica o descanso ≥3 días). AG a 0, sin acciones, arrastrarse 2 casillas, +10% del umbral en PS/turno; al superar 0 PS quedas a 1 y ganas recuperación de AG.

## 18. Fuera de combate

- **Sigilo**: juego por turnos paralelo (iniciativa propia). Tirada de **AGI** (0.14; antes TEC) como AP/AS, requiere cobertura. **Zona de sensibilidad** del enemigo: frontal = **3×MENTE** casillas, trasera = **MENTE** casillas; se compara con la **MENTE pasiva** del objetivo, y **CON** también contrarresta Sigilo (además de Mente, 0.14). Opciones oculto: **Emboscada** (turno extra) o **Asesinato** (individual, no defendible, daño crítico; si sobrevive → combate sin emboscada).
- **Investigación**: turnos de intriga (1 turno = 30 s = 5 turnos de combate); iniciativa con VOL; **puntos de interés**. **Tareas** = acumulativas (sumas hasta superar cifra del DJ); **Retos** = tirada única. Dificultades: Fácil 3, Normal 6, Difícil 12 (+20 EXP), Muy Difícil 18 (+40), Heroica 24 (+60), Legendaria 30 (+80). Tabla dados: nv1=1d6 (máx 6) … nv6=6d6 (máx 36).
- **Descansos**: **Pausa** (tras combate: AG lleno, EE a 0, consumibles anulados) · **Descanso corto** (≥1 h; +AG, EE, cura = tirada CON × 5, reorganizar inventario; no acumulable) · **Descanso largo** (≥6 h en refugio: +AG, EE, **25% PS**, 1 actividad libre; avanza el tiempo).
- **Energía de antagonistas**: +1 por día de juego; la usan para fortalecerse o detonar eventos.
- **Actividades libres**: conseguir información, mejorar/equipar objetos (tareas encadenadas hasta fallar), relacionarse con PNJ, recuperación adicional (+25% PS), comprar materiales, profundizar pistas, usar contactos.
- **Ventaja especial — Inspiración**: cambia un dado por un 6; sin límite pero solo el mismo día; la concede el DJ por momentos catárticos.

## 19. Clases (lista del capítulo)

Clases 6/6 del capítulo CLASES (bloque duplicado en el doc, 2 veces):
**Titán, Destructor, Custodio, Guardián, Aberrante, Arquitecto, Fénix, Cazador, Nocturno, Velocista, Tejedor, Lobo, Eléctrico, Futurista, Múltiple, Segador, Psiónico, Chamán, Cronomante, Cósmico, Ilusionista, Forja.**
- **Mapa arquetipo → estilo (lista narrativa cap. Personajes, "estilo" en homenaje/héroe)**:
  - **Vanguardia** (6): Titán (Superman), Destructor (Hulk), Futurista (Iron Man), Guardián (Ángel), Simbionte (Venom), Criónico (Iceman).
  - **Duelista** (5): Lobo (Wolverine), Eléctrico (Storm), Cazador (Terminator), Custodio (Jedi), Fénix (Human Torch).
  - **Hostigador** (4): Nocturno (Moon Knight), Múltiple (Ultron), Velocista (Flash), Arácnido (Spiderman).
  - **Estratega** (5): Chamán (invocador), Ilusionista (Loki), Psiónico (Prof. X), Oniromante (Sandman), Cronomante (Dr. Strange).
- **Taller mecánico de clases** (sección final): Lobo, Fénix, Aberrante, Baile/Ritmo, Pirotécnico, Meca, Elementalista, Reflejo (4/6).
- **Atributos celestiales**: cada clase tiene uno (FUE/CON/AGI/…), con **pasiva triple** y proficiencia.

## 20. Inconsistencias / cosas a revisar (para el diseñador)

1. **Coste de Sprint**: 40 AG (L672) vs 30 AG (referencia rápida L909).
2. **Puntos de atributo en creación** (RESUELTO por 0.14.0): **27 puntos**, cap inicial **5** (máx. final **9**), mínimo **3** con medio punto por punto bajado. El "8 + 6 = 14" (L186) y "25 puntos" (L431) quedan obsoletos.
3. **Nº de arquetipos**: texto dice "4 arquetipos y 20 clases" (L194) pero el cap. ARQUETIPOS solo desarrolla 3 (Vanguardia, Duelista, **Especialistas**); la lista narrativa usa **Estratega** como cuarto, no "Especialistas".
4. **Nombres divergentes** entre lista narrativa y capítulo CLASES: Simbionte↔Aberrante, Criónico↔Cósmico, Arácnido↔Tejedor, Oniromante↔(¿Reflejo?), Pirotécnico/Baile solo en el Taller.
5. **EE mentales**: atributos (L475) dice "locura y sueño"; combate (L826-830) lista **Confusión** y **Aturdimiento**.
6. **Cap de atributo** (RESUELTO por 0.14.0): **máx. 9**, inicial **5** a nv1, **+1 cada 4 niveles**, progresión de **20 niveles**.
7. **Cabeceras de versión** internas (v0.12 / v0.13.2 / v0.13.4) vs nombre del archivo **0.14**: el patch 0.14.0 cierra la etapa 0.13.x; las cabeceras viejas se conservan como histórico.
8. **Bloque de clases duplicado** (L2825-4609 ≈ L4627-6400) y **Patch Notes** repiten bloques → probable copia-pega en el doc.
9. **Iniciativa vs Voluntad**: bajar iniciativa hasta −VOL; revisar interacción con "menor iniciativa = ventaja gratis".
10. **Daño**: "1 grado de daño = X puntos" con Básico 10/Agravado 15/Crítico 20 (columna "Normal" en kit).
11. **Estados** (RESUELTO por 0.14.0): el "metro de 9" pasa a **6 cargas**, sin tirada de resistencia y sin decaimiento por turno; el efecto dura **1 ciclo**.

## 21. Vocabulario/claves del mundo

- **écus** = moneda. **Celadores** = criaturas/aliados animales. **Aberraciones** = humanos corruptos por perlas. **CSPC** = Comisión de Seguridad Pan Ciudadana (acreditaciones C-2/C-3). **Eagle Armor Group** = seguridad privada. **Vortex Robotics**, **Aumed Vitalics** = corporaciones. **El Limbo** = submundo de peleas. **Los Zetas**, **Feux Bleus**, **Ángeles de Kunst**, **Los Herederos**, **Tríada**, **Bratva Volkovskaya**, **Fauvel**, **Hermandad del Pez Plateado**, **Saqueadores**, **Les jaunes** = facciones/bandas.

---

## 22. Carga, posturas y ataque desarmado

- **Carga de equipamiento** = base 3 + FUE (mín 4). **Espacio libre** da +1 recuperación de AG por punto. No se puede exceder la carga máxima.
- **Consumibles**: base 2; **cinturón** (peso 1) +3; **mochila** (peso 2) +6 (acumulables, no duplicables por tipo).
- **Posturas**: *a dos manos* (un arma de peso hasta 2×FUE); *doble empuñadura* (alternar sin cambiar); *sin armas* → daño **Básico 10+FUE×2**, **Agravado 15+FUE×5**, **Crítico 20+FUE×2**; si el poder celestial está implicado, **se duplica el multiplicador**.

## 23. Armas, escudos y armaduras (tipos de armas — 0.14)

- **Pesos cerrados 0.14**: **1 / 3 / 6 / 9** (ligero/medio/pesado/colosal), **sin intermedios**. El **tipo** es comportamiento y ya no va ligado al peso. **Grados**: 1→6, 3→7, 6→9, 9→12. Las bandas de peso de la lista siguiente (1-2, 2-4, 3-5, 5-6, 5+) son de 0.13 y deben reasignarse a 1/3/6/9.
- **Atributo de lanzamiento**: **TEC** (salvo poderes celestiales o especialidades).
- **Armas de alcance**: siempre ataque a distancia; desventaja en CAC salvo peso 1 o rango 0.5; **no imbuibles** salvo las manuales.
  - **Repetición**: 1 ataque secundario adicional gratis/turno.
  - **Precisión**: si el objetivo no resiste el tipo o es crítico, **daño completo**.
  - **Dispersión**: propaga daño a casillas izq/der (hasta 3 objetivos).
  - **Detonación**: área circular proyectada 1; recarga con AS.
  - **Alcance manual**: imbuibles de base; **ataques cargados = agravado + crítico garantizados**.
- **Arrojadizas** (peso 1-3): se lanzan desde inventario, no defienden ni sirven en CAC; duplican daño a expuestos/desprevenidos/espalda; se recogen con AS.
- **Explosivos**: peso 1, un solo uso, área.
- **Armas CAC**:
  - **Marciales** (1-2): potencian el ataque desarmado, cambian su tipo de daño, mantienen estado desarmado.
  - **Cortas** (1-2): crítico a **9 hitos** (12→9).
  - **De mano** (2-4): sola, a una mano por mitad de peso; **dual** toma el rasgo del arma de la otra mano.
  - **De duelo** (2-4): proficiencia en desvíos.
  - **Látigos** (2-4): CAC+1; no bloquean ni desvían.
  - **Largas** (2-5): +1 casilla tras ataque, +1 en retirada.
  - **Dobles** (3-5): proficiencia en contraataques.
  - **Colosales** (5+): al ser bloqueados drenan 5 AG por punto de peso.
- **Armaduras (0.14)**: peso 1→**20 RES**, 3→**40**, 6→**70**, 9→**100**; la inversión en daño **no físico** vale **doble** (20 RES = 20 físico o 40 no físico, o mezcla).
- **Escudos (0.14)** (cuentan como arma: carga + FUE en una mano; protegen solo el frente): peso 1 = **proyectiles**; 3 = **áreas proyectadas + lo anterior**; 6 = **proteger aliado + lo anterior**; 9 = **30 RES al bloquear + lo anterior**. *(Obsoleto: pequeños 1-2 / medios 3-4 / grandes 5-6.)*

## 24. Consumibles, materiales y mejoras

- **Imbuidos** (solo uno por arma a la vez): aceites/esencias **+50 daño** elemental (5 golpes; dif 15), **Piedra de Afilar +20** / **Gran Piedra +40** básico, **Plata Alquímica** = daño verdadero vs celestiales.
- **Purificadores**: Solución Metabólica (cuerpo), Solución Alquímica (mente/espíritu).
- **Fortalecedores**: Adrenalina (+3 recuperaciones AG), Inyección Energizante (50 AG o MENTE×10), Medicina (50 PS o CON×20), Mercurio Alquímico (PS a 1 una vez), Hierro Alquímico (+30 físicos), Plomo (×3 AG), Estaño (AG→PS), Cobre (resistencia celestial), Oro Alquímico (anula coste celestial del ciclo).
- **Especiales**: **Panacea** (anula todos los EE + cura CON×40), **Perla Escarlata** (moneda + permite usar una habilidad superior de hasta +3 niveles).
- **Materiales**: Plasma, Metalarvas, Químicos, Componentes Electrónicos, Aleaciones **Alpha/Sigma/Omega**. **Equivalencia: 25 g oro = 1 perla escarlata = 25 EXP**. Fallar la fabricación gasta materiales; superar dif por +10 = 2 copias.
- **Rareza**: **común** (mejorable), **especial** (trae una mejora irrepetible, transferible → el objeto vuelve a común), **única** (stats mejores + rasgo exclusivo; **no mejorable**).
- **Mejoras** (Ingeniería/Alquimia; cada arma lleva **1 solo rasgo**): **Calidad I** (dif 20, Aleación Alpha) y **II** (dif 25, Alpha+Sigma); **Calidad III** (dif 30, Aleación Omega) = extraer el rasgo único de un objeto especial. Destacan: *Cañón Cónico*, *Munición Penetrante* (ignora mitad de resistencia), *Sobrecalentar / Golpes Salvajes* (ataque con doble de dados repartible, sin crítico), *Mecanismos Imbuidos* (imbuido permanente 30), *Transmutación Permanente*; escudos: *Caparazón* (bloqueo pasivo por espalda, ataques por espalda nunca críticos), *Bloqueo y contraataque*, *Gran Desvío*; armaduras: *Blindaje* (+10 físicos), *Durabilidad* (+10 elementales), *Adaptabilidad* (+10 especiales), *Escudo Perenne* (ignora 1 golpe), *Soporte Vital* (consumibles sin acción), *Propulsor* (vuelo, +4 movimiento).
- **Saqueo**: tablas de cofres — Tesoro (100-3000 écus; 20 = perla + reroll), Tecnológico, Biológico, Armería, Alquímico, Botiquín.

### Inconsistencias (objetos)
- **Reverberación** (II): texto "perforante o perforante" (debería ser contundente/perforante).
- Posturas: "arma a dos manos = peso ≤ 2×FUE" vs carga = FUE+3.

---

## 25. Tabla completa de clases (capítulo CLASES 6/6)

Formato: **SAL** base (+/nivel) · **RES** · **AGU** base (+/nivel) · **RC** base (+POD) · **Atributo Celestial** · **Dificultad**. El doc repite el bloque entero dos veces (L2825-4609 ≈ L4627-6400), con los mismos valores.

| Clase | SAL | RES | AGU | RC | At. Celestial | Dificultad | Nativo |
|---|---|---|---|---|---|---|---|
| Titán | 250 (+10) | 160 | 120 (+5) | 2 | Fuerza | Accesible ⭐ | Levitación |
| Destructor | 250 (+10) | 240 | 100 (+3) | 2 | Fuerza | Accesible ⭐ | Armas Improvisadas |
| Custodio | 150 (+6) | 80 | 150 (+8) | 4 | Mente | Avanzado ⭐⭐ | Posturas de Combate |
| Guardián | 200 (+8) | 120 | 120 (+5) | 6 | Voluntad | Avanzado ⭐⭐ | Alas Doradas |
| Aberrante | 350 (+14) | 120 | 100 (+3) | 4 | Constitución | Avanzado ⭐⭐ | Forma Escurridiza |
| Arquitecto | *(sin stats)* | — | — | — | — | Táctico | Terreno Favorable |
| Fénix | 250 (+10) | 120 | 100 (+3) | 8 | Constitución | Táctico ⭐⭐ | Resurgir del Fénix |
| Cazador | 200 (+8) | 120 | 140 (+7) | 2 | Mente | Accesible ⭐ | Reflejos de Cazador |
| Nocturno | 200 (+8) | 120 | 110 (+4) | 8 | Agilidad | Accesible ⭐ | Manto Cristalino |
| Velocista | 200 (+8) | 80 | 150 (+8) | 2 | Agilidad | Táctico ⭐⭐ | Hiperactividad |
| Tejedor | 150 (+6) | 120 | 140 (+7) | 4 | Fuerza | Accesible ⭐ | Movimiento Arácnido |
| Lobo | 300 (+12) | 40 | 120 (+5) | 6 | Constitución | Avanzado ⭐⭐ | Cuerpo al Límite |
| Eléctrico | 200 (+8) | 80 | 120 (+5) | 8 | Agilidad | Avanzado ⭐⭐ | Levitación |
| Futurista | 150 (+6) | 200 | 120 (+5) | 4 | Mente | Maestro ⭐⭐⭐ | Armadura Nativa |
| Múltiple | 200 (+8) | 160 | 130 (+6) | 2 | Voluntad | Maestro ⭐⭐⭐ | Recuperación Grupal |
| Segador | 150 (+6) | 40 | 120 (+5) | 6 | Agilidad | Táctico ⭐⭐ | Guadaña |
| Psiónico | 100 (+4) | 80 | 120 (+5) | 12 | Mente | Avanzado ⭐⭐ | Proyecciones Mentales |
| Chamán | 200 (+8) | 80 | 130 (+) | 3 | Carisma | Avanzado ⭐⭐ | Tándem |
| Cronomante | 100 (+6) | 40 | 140 (+7) | 10 | Voluntad | Avanzado ⭐⭐ | Forja Temporal |
| Cósmico | 150 (+6) | 120 | 110 (+4) | 10 | Voluntad | Táctico ⭐⭐ | Constelación |
| Ilusionista | 150 (+6) | 120 | 130 (+6) | 6 | Carisma | Táctico ⭐⭐ | Planteamiento |
| Forja | 200 (+8) | 40 | 120 (+5) | 3 | Mente | Maestro ⭐⭐⭐ | Creador Nato |

- **Observaciones del bloque de clases**: Guardián (L3072) aparece **sin cabecera `## CLASE:`** (probable línea perdida); **Arquitecto (L3236)** no tiene bullets de Salud/Resistencias/Aguante/Resonancia (hueco). El **Lobo del capítulo (300 PS)** es distinto del **Lobo del Taller (300→150 con Regeneración)**.
- **Nativos por tipo**: RASGO (pasiva), HABILIDAD (activa), TRANSFORMACIÓN (cambio de forma, impide el resto salvo el atributo celestial).

## 26. Atributos celestiales (6 tipos)

Pasiva triple + proficiencia en su tirada:
- **Fuerza** (Titán, Destructor, Tejedor): duplica el impacto de FUE en daño desarmado y en capacidad de carga.
- **Constitución** (Aberrante, Fénix, Lobo): duplica CON para medicinas/consumibles y su impacto en el umbral de vida.
- **Mente** (Custodio, Cazador, Futurista, Psiónico, Forja): (texto repetido por copia-pega; definir pasiva propia).
- **Voluntad** (Guardián, Múltiple, Cronomante, Cósmico): idem.
- **Agilidad** (Nocturno, Velocista, Eléctrico, Segador): idem.
- **Carisma** (Chamán, Ilusionista, Reflejo): presencia sobrehumana; reduce a la mitad las dificultades añadidas con NPCs negativos y duplica bonificadores con NPCs de confianza positiva.

## 27. Efectos de estado (EE) y aflicciones — canon 0.14

- **Contador de carga 0.14**: **6 cargas**; los ataques repetidos lo cargan. **Los EE ya no se resisten** (no hay tirada de resistencia) y **no se reducen cada turno**. Al llenarse (6) se activa el efecto, que dura **1 ciclo**, y el contador se vacía. *(Obsoleto: "resistencia base 9", coste fijo ~2-3 hitos y duración hasta fin de turno.)*
- **EE**: *Parálisis* (inmoviliza, no AGL) · *Marca* (−1 éxito AGR, −1 CRIT) · *Cansancio* (no recuperas AG en tu turno) · *Vulnerabilidad/Herida* (+20 daño recibido) · *Aturdimiento* (sin reacciones) · *Terror* (+1 éxito requerido) · *Debilidad* (no haces daño) · *Fractura* (RES 0) · *Rabia* (solo atacar/moverte para atacar).
- **Aflicciones**: *Atrapado[x]* (requisito antes de actuar) · *Cegado* (penalización con vista) · *Intimidado* (empuje 1 + desventaja siguiente acción) · *Provocado* (debe enfrentar al provocador) · *Envenenado[x,y]* (x daño durante y turnos) · **Movimiento forzado**: *Retroceso X* (aleja), *Arrastre X* (acerca), *Deslizo X* (libre).

## 28. Roadmap / diseño futuro (estado tras BETA 0.14.0)

**HECHO en 0.14.0 (10/2026):**
- **Sistema de éxitos oficial** (ya no borrador): **Xd6 = atributo**, **4-6 = éxito**; empates por nº de 6s; tiers **1 = Básico, 2 = Agravado, 4 = Crítico** (3 = Agravado); distancias cada **6 casillas = −1 hito**; *parries* = **20 AG/hito**; **STAT+** (3 cuenta como éxito o 6 dobla); ventaja/desventaja = **rerolls**.
- **Hitos de daño**: presupuesto repartible **10/15/20** por unidad; perfil por arma (30/15/20 vs 10/15/60).
- **AGL+ / movimiento**: **AGI** determina **AGI+3 / AGI**; **AGI** = Sigilo; **CON** anti-Sigilo; **Agilidad Celestial** da movimiento secundario gratuito y éxitos extra de esquive mueven más.
- **Cap de stats**: **9 máximo**, inicial **5** a nv1, mínimo **3** (medio punto por punto bajado), **27 puntos**, **20 niveles**, +1 cap cada 4 niveles.
- **Especialidades**: hitos **1/4/8/12/16**; **Básicas** (creación) / **Avanzadas** (desde la segunda).
- **Ánima/niveles**: **20 niveles de Amenaza**, Ánima y nivel parejos; `## ÁNIMA` sustituye a PODER; `# CRECIMIENTO DEL PERSONAJE` sustituye a NIVELES Y ÁNIMA.
- **EXP**: bosses **50 %**, minibosses **25 %**, enemigos **10 %** del total; retos y eventos como fuente de EXP.
- **Equipo**: pesos **1/3/6/9**; grados **6/7/9/12**; armadura **20/40/70/100** (no físico ×2); escudos 1 proyectiles / 3 áreas / 6 aliado / 9 +30 RES; `### TIPOS DE ARMAS` sustituye a CATEGORÍAS.
- **Obsesión → Sombras del Yo**: una sombra por atributo, 6 puntos, trastornos, Vehemencia/Perseverancia/Influencia/Delirio.
- **EE**: **6 cargas**, sin resistencia, sin decaimiento, efecto **1 ciclo**.
- **Mundo/estructura**: **Trinité** sustituye a **Elsbourg**; `## ÉXITOS Y FALLOS` (l.762), `# IDEOLOGÍAS` (nueva).

**PENDIENTE (no tocado por el patch 0.14):**
- **RC — "fichas de RC"** (físicas): recuperas 1 en respiro, mitad en descanso corto, todas en largo; se canjean por 3 RC. Alternativa: "igualdad de RC" (invertir en RC da ganancia pasiva) + subir costes.
- **Ánima — 10 poderes por clase**: "no hay poder, solo Ánima"; el Ánima sube stats y da **10 poderes por clase** (se deshacen variantes y se separan). El renombre de sección está hecho, pero el reparto de 10 poderes sigue pendiente.
- **Combos** (genérico, DM decide): **1 habilidad principal + inversión de RC de todos + habilidades secundarias**; participantes usan **reacción de 40 AG**; por participante 1 modificador: **daño** (+20 básico por RC), **área** (1 RC +1 criatura / 2 RC → área mínima; en área +1 por RC), **efecto** (1 EE por 2 RC del tipo de la clase que ayuda), **ayuda** (ventaja por RC / desventaja a la reacción enemiga), **otros** (no afectar a aliados en área, prolongar bufo 1 ronda).
- **Paredes** (por material): frágiles / normales (25-100 HP) / pesadas (150+ HP con RES) / inamovibles; atravesarlas como terreno difícil sin daño con **FUE 3+/6+/9+**.
- **Agarres y lanzamiento**: el estado AGARRADO depende de los hitos del ataque (se reduce con tiradas de FUE/AGL); AGARRE (AP/AS) = tirada de TEC vs reacción/FUE, proficiencia por extremidad libre (piernas = derribado, MOV 0); lanzar = **Retroceso X (hitos restantes / 2)**; **recibos** (bloquear/esquivar/contraatacar como proyectil), **choques** (daño contundente = casillas restantes ×10; objeto lanzado = peso ×4).
- **Monturas**: criaturas mayores no montan a menores; el jinete no puede hacer acciones con movimiento, recibe *Protegido* (half-cover) de todas direcciones, no puede usar piernas para agarres.
- **Actitudes enemigas** (IA): Manada, Protector, Ambicioso, Táctico, Estratega, Fanático, Muro, Carnicero, Honorable, Médico.
- **Stats de bichos "pochos"/DM**: 3 stats simplificados (Técnica / Físicos CON-FUE-AGL / Mentales VOL-MEN-CAR); minions: 2 AP, sin reacciones, "AG" = mitad de vida (solo para exponerlos), resistencias por categoría.
- **Feats celestiales** (20+): Oniromancia, Cambiaformas, Lengua Universal, Espiritismo, Mente Digital, Telepatía, Transhumano, Cuerpo Inorgánico, Visión Verdadera, Percepción Extrasensorial, Sexto Sentido, Hiperlaxitud, Wikipedia, Clarividencia, Dimensión de Bolsillo, Acausalidad, McGuiver, Gaslight, Inconspicuo, Memoria Fotocinética, Intangibilidad Parcial, Suerte Inusual, Zoom, Modulación Emocional, Sello, Crecimiento Vegetal.
- **Kits por peso**: la base 1/3/6/9 y los grados ya están; falta reasignar las tablas de kit (L8455-8497) a los pesos cerrados.
- **To-do restante**: min AG para AAP = **30 AG**; arquetipos extra; arquetipo recomendado por clase; nomenclatura del Tejedor; atributos celestiales en la hoja "Tabla de Diseño SOTS".
- **Referencias de diseño**: *Draw Steel* (combate numérico: niveles de poder p.23, kits p.242, perks p.242, complicaciones p.249, combate p.280, negociaciones p.298, proyectos p.308; monstruos: malicia p.13, minions p.14, encounters p.20).

## 29. Taller mecánico de clases (prototipos finales del doc)

Borradores con ideas/nombres en conflicto; más avanzados que el capítulo CLASES:
- **Lobo 6/6** (300→150 PS con *Regeneración Corporal*): nativo *Regeneración* (150 + 6/Ánima, o curarse CON×10 en vez de recarga de AG); Poderes: *Garras Sangrientas* (imbuido Herida + químico), *Cuerpo al Límite* (pagar AG con PS), *Robustez Inhumana* (reduce EE, +30 PS por punto), *Mutilación* (anula golpe a cambio de lesión 1d4 en extremidad), *Sed de Sangre* (cura el daño Herida/químico que hace), *Aura Sangrienta* (*Estaca Sacrificial* / *Transfusión Vital*); *Inquebrantable* en umbral (×3 regeneración, +1 RC/turno, se levanta gratis).
- **Fénix 6/6**: nativo *Resurgir del Fénix* (en umbral recupera PS y AG = umbral, coste sube +3 RC por uso). *Piromancia* (*Imbuido Flamígero* / *Orbe de llamas*), *Combustión* (resetea EE y +10 daño fuego por punto), *Dominio de la Llama* (*Golpe del Fénix* / *Catapulta* / *Erupción*), *Llamas Hambrientas* (daño por Confusión), *Aura de Llamas* (roja >50% = +10% PS/turno; azul <50% = +20 daño fuego), *Ascensión* (*Carga Meteórica* / *Incendio* / *Combustión Pura*).
- **Aberrante 6/6**: nativo *Forma Escurridiza* (transformación; otorga rasgo pero bloquea el resto salvo atributo celestial), *Cuerpo Fluido* (evasión +CON), *Depredación* (devora caídos, CON×10 PS); Poderes: *Tentáculos* (desarmado químico, FUE→CON, +2 alcance con zigzag), *Garras Terribles*, *Pozo Aberrante* (área permanente que redirige EE), *Inmersión*, *Azote de los Apresados* (*Trampa Vórtice* / *Gran Vórtice*), *Calamidad* (forma 2×2, mecánica de enemigos grandes).
- **Baile/Ritmo 6/6** (concepto): habilidades *turn-sensitive* (Double Time, escalado por turnos transcurridos, sweetspot par/impar, picos en turnos concretos).
- **Pirotécnico 6/6** (concepto): rocket-jump, bombas con temporizador, gastar vida para amplificar explosiones/barreras, pinchos (pegar bombas al golpear), explosiones diferidas al siguiente turno/ciclo.
- **Meca n/6** (borrador incompleto): 2 armas de fuego/fusilaje; vida = la del meca (a 1 PS el meca se destruye); nativo *Máquina de Guerra* (4 piezas sin contar carga, cambian en descanso corto) y *Modificación de Fuselaje* (armaduras → SAL/AGU: +2 PS o +1 AG por punto); *Arranque* (pilotar; conductor indefenso tiene 2 de carga); resto de poderes copiados del Fénix (placeholder).
- **Elementalista 6/6** (concepto): 3 modos (uno por elemento), cambia al usar un elemento; habilidades con 2 grados extra si vienes de un elemento concreto. Poderes placeholder copiados del Fénix.
- **Reflejo 4/6** (el más desarrollado; dificultad Maestro ⭐⭐⭐, atributo Carisma): nativo *Golpes Cromáticos* (el daño cambia al de otra habilidad; +10 por cada tipo de daño distinto conocido); *Lienzo en Blanco* (imita una habilidad celestial vista, coste RC ≤ Carisma, espacio de imitación), *Retrato* (copia rasgos + 2º espacio), *Expresión del Artista* (cambia daño/EE de lo copiado + 3er espacio), *Reinvención* (copia atributos celestiales + 4º espacio), *Deconstrucción* (absorbe y anula habilidad/rasgo enemigo).

## 30. Kit de creación de poderes (0.12) — escalado por grados

- **Tiers**: Tier 0 = 0 RC → **6 grados** · Tier I = 1 RC → **9** · Tier II = 3 RC → **14** · Tier III = 6 RC → **21**.
- **Ganan grados**: extra secundaria +1, extra principal +2, final de turno +2, +1 RC +2, daño físico +1, −1 alcance/CAC +1, ataque diferido 1 turno y *no avisado* +4 (avisado +8).
- **Cuestan grados**: EE nuevo o +1 a EE existente = 1 grado; +1 alcance de rango/CAC = 1 grado.
- **Matriz de área/niveles de daño** (Tier 0/I/II/III): Lineal 3/5/7/9 · Circular 1/2/3/4 · Semicirc 1/2/3/4 · Cono 2/3/4/5 · Libre 6/8/10/12. Penalizaciones: lineal 3 casillas −3, 5 casillas −4, área libre −3, cono −3, circular −4, semicircular −3, varios proyectiles −2/proyectil, imbuidos −3, golpe múltiple (básico) −4 y −2 por golpe extra.
- **Tabla p/rc** (nivel de daño según Poder RC `p` × RC gastado `rc`): 1→2, 2→4, 3→7, 4→11, 5→15, 6→21, 7→27, 8→33, 9→39 (aprox., ver imagen L9169).

### Inconsistencias (cierre)
- **Clases duplicadas** y **Guardián sin cabecera / Arquitecto sin stats**.
- Nombres de arquetipo divinamente inconsistentes: se dice "4 arquetipos" pero el cap. desarrolla 3; y la lista usa *Estratega* mientras el capítulo usa *Especialistas*.
- Nomenclatura clase↔estilo héroe divergente: Simbionte↔Aberrante, Arácnido↔Tejedor, Criónico↔Cósmico, Oniromante↔Reflejo(?), Pirotécnico/Baile sin clase en el capítulo.
- El **Lobo** tiene stats distintos entre capítulo (300 PS) y Taller (300→150 con Regeneración).

---

## 31. Canon de diseño confirmado (BETA 0.14.0, 10/2026)

**Oficializado en 0.14.0 («The Nostalgic Patch»):**
- **Resolución**: sistema de éxitos **oficial** — Xd6 = atributo, **4-6 = 1 éxito**; empates por nº de 6s; tiers **1 = Básico, 2 = Agravado, 4 = Crítico** (3 = Agravado); distancias cada **6 casillas = −1 hito**; ventaja/desventaja = **rerolls**; STAT+ (3 cuenta como éxito o 6 dobla).
- **Atributos**: cap **9**; inicial máx **5** a nv1; mínimo **3** (medio punto por punto bajado); **27 puntos**; **20 niveles**; **+1 cap cada 4 niveles**.
- **AGI/AGL**: movimiento **AGI+3 / AGI**; **atributo de Sigilo**; **CON** contrarresta Sigilo además de Mente. **Agilidad Celestial**: movimiento secundario gratuito por turno + éxitos extra de esquive mueven más.
- **Especialidades**: hitos **1/4/8/12/16**; **Básicas** (creación) / **Avanzadas** (desde la segunda).
- **Amenaza/EXP**: **20 niveles**; Ánima y nivel parejos; bosses **50 %**, minibosses **25 %**, enemigos **10 %**; retos/eventos como fuente de EXP.
- **Equipo**: pesos **1/3/6/9**; grados **6/7/9/12**; armadura **20/40/70/100** (no físico ×2); escudos 1 proyectiles / 3 áreas / 6 aliado / 9 +30 RES al bloquear.
- **Sombras del Yo** sustituyen a **Obsesión**.
- **EE**: **6 cargas**, sin resistencia, sin decaimiento por turno, efecto **1 ciclo**.
- **Estructura**: `## ÉXITOS Y FALLOS` (l.762), `## ÁNIMA` (antes PODER), `# CRECIMIENTO DEL PERSONAJE` (antes NIVELES Y ÁNIMA), `### TIPOS DE ARMAS` (antes CATEGORÍAS), `# IDEOLOGÍAS` (nueva), **Trinité** (antes Elsbourg). **META**: patches en **X.X.0**; El Clásico **0 variantes**.

**Base 2026-09 vigente (no contradicha por 0.14):**
- **Hitos de daño** = presupuesto repartible, **10/15/20** por unidad; perfil por arma (30/15/20 vs 10/15/60).
- **El daño NO escala con el Poder**: solo suben los hitos por peso de arma y el % de Agr/Crit por varianza.
- Ventaja por iniciativa **solo ofensiva**; expuesto (AG 0): al ser golpeado **recuperas AG**; defensa pasiva **solo vs hechizos**; **evasión eliminada**; parry drena **20 AG/hito**.
- **Crecimiento**: stats con el **Ánima** (ECs); **RES estática**; **RC máx estático** (build). `PS=(pt+1)(50+2·ECs)` · `AG=(90+10pt)+(pt+2)ECs` · `RS=30·pt` (**tabla de diseño; el corebook dice 40**); ECs `0,1,3,5,8,11,15,19,24,30,33`. Crecimiento uniforme en % → identidad relativa conservada.

**RC (en diseño)**
- Costes **1/3/6**; catalización **fuera**; **piso de Máx 6** → acceso universal a tiers.
- Ejes: ganancia (Ánima / impulso / margen / conversión / fichas) · uso del Máx (burst / reserva mantenimientos / combos) · compra de invertir (profundidad vs frecuencia).
- Base propuesta: `Máx = 6 + RC-pt` · renta `1 + escalón Ánima` (≤5) · sostenidos **reservan** Máx.

**Abierto**
- Eje de RC-pt: ¿profundidad de Máx, frecuencia de renta o mixto?
- Creación plana: 27 pts con cap 5 → poca identidad de build a nivel 1; el cap sube a 9 en 20 niveles.

---

## 32. Simulador de interacciones (prototipo, `simulador/`)

- App web sin dependencias ni build: `simulador/index.html` (+ `datos.js`, `motor.js`, `ui.js`, `estilo.css`). Abre con doble clic (`file://`) o sirviendo con `python3 -m http.server`.
- Pestañas: **Personaje** (clase, 27 pts, Ánima, arma/escudo/armadura, RS con presets), **Enemigo** (tabla AZ + custom), **Duelo** (paso a paso con log), **Auto-batalla** (N duelos + curva vs 16 filas AZ), **Probabilidades** (Monte Carlo por ataque con histograma), **Reglas** (64+ variables editables, import/export JSON), **Ayuda**.
- Persistencia: `localStorage["sots-simulador-v1"]`; export/import JSON.
- Implementa canon §31 (base 2026-09): 4-6=éxito, ventaja=rerolls, tiers por éxitos (1/2/4), hitos 10/15/20, AG primero para contundente/eléctrico/psíquico (con desborde a PS), desvío 20 AG/hito, **EE de 9 puntos (0.14 usa 6 cargas)**, Expuesto (transición + recuperación al golpe), economía AP/AS/cargado, RC modo **propuesta** y **legacy** (catalización toggle).
- Datos: 22 clases con firma celestial, armas con `unidades` (10/15/20), escudos (blindaje asumido 0/10/20/30), armaduras, 12 poderes de muestra, 10 EE, tabla AZ 0.25–13 completa del CSV.
- Supuestos ajustables en Reglas: recuperación AG 10% (config), **blindaje enemigo por defecto 0** (el CSV sugiere Prom. Armad. 40→85, máx 180), empate en defensa = defiende, ataque enemigo Bas=DAÑO / Agr=1.5× / Crit=2×, distancia manual (sin posicionamiento).
- Test de regresión sin dependencias: `node simulador/test-sim.js`.
- Curva observada (Cazador P5, espada, RS físico 40/40/40, blindaje enemigo 0): ~100% AZ0.25, ~90% AZ0.75, 25–40% AZ1–2 (n=100), ~0% desde AZ3 → **la rodilla para ese build está en AZ1–2**. Subir blindaje enemigo endurece toda la curva.
- Abierto de calibración: escalas relativas (DAÑO enemigo 50–340 vs daño de kit ~80–145; RS total vs reparto por tipo) y la pregunta de RC-pt (profundidad vs frecuencia).
- **Pendiente de actualizar a 0.14**: el simulador sigue en canon 2026-09 (EE 9, cap 5, sin Sombras del Yo, movimiento fijo 6/3, equipo por bandas). Alinearlo: **EE 6 cargas**, **cap 9**, movimiento **AGI+3/AGI**, equipo **1/3/6/9**, especialidades **1/4/8/12/16**.
