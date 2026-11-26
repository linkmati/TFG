const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const clonar = o => JSON.parse(JSON.stringify(o));
const fmt = (n, d) => {
  if (n == null || isNaN(n)) return "—";
  return (Math.round(n * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toLocaleString("es-ES");
};

const LS_KEY = "sots-simulador-v1";

const PJ_DEF = {
  nombre: "Héroe",
  clase: "cazador",
  pts: null,
  atrs: { FUE: 3, TEC: 4, AGI: 4, CON: 4, VOL: 3, MEN: 3, CAR: 3, POD: 3 },
  poder: 5,
  nivel: 1,
  celestial: null,
  firma: null,
  armaId: "espada",
  escudoId: "esc_ligero",
  armaduraId: "traje_tactico",
  rsSplit: null,
  poderes: ["p_golpe", "p_imbuido"],
};

const EN_DEF = {
  nombre: "Amenaza AZ 5",
  az: 5,
  ps: null, ag: null, rs: null, dano: null, tec: null, rcTurno: null,
  blindaje: null, tipoDano: "contundente", aplicaEE: null,
};

function enemigoNormalizado(cfg) {
  const c = clonar(cfg);
  const row = AMENAZAS.find(a => a.az === c.az);
  if (row) {
    if (c.ps == null) c.ps = row.ps;
    if (c.ag == null) c.ag = row.ag;
    if (c.rs == null) c.rs = row.rs;
    if (c.dano == null) c.dano = row.dano;
    if (c.tec == null) c.tec = row.tec;
    if (c.rcTurno == null) c.rcTurno = row.rcTurno;
  }
  if (c.blindaje == null) c.blindaje = 0;
  return c;
}

function cargarLS() {
  try {
    const s = localStorage.getItem(LS_KEY);
    if (!s) return null;
    return JSON.parse(s);
  } catch (e) { return null; }
}

let ESTADO = {
  pj: clonar(PJ_DEF),
  enemigo: clonar(EN_DEF),
  reglas: clonar(REGLAS_DEF),
  semilla: 20260930,
  nSims: 500,
};

(function initEstado() {
  const g = cargarLS();
  if (!g) return;
  if (g.pj) ESTADO.pj = Object.assign(clonar(PJ_DEF), g.pj);
  if (g.enemigo) ESTADO.enemigo = Object.assign(clonar(EN_DEF), g.enemigo);
  if (g.reglas) ESTADO.reglas = Object.assign(clonar(REGLAS_DEF), g.reglas);
  if (g.semilla != null) ESTADO.semilla = g.semilla;
  if (g.nSims != null) ESTADO.nSims = g.nSims;
})();

let guardarTimer = null;
function guardar() {
  clearTimeout(guardarTimer);
  guardarTimer = setTimeout(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        pj: ESTADO.pj, enemigo: ESTADO.enemigo, reglas: ESTADO.reglas,
        semilla: ESTADO.semilla, nSims: ESTADO.nSims,
      }));
    } catch (e) {}
  }, 250);
}

function activarTab(id) {
  $$("#tabs button").forEach(b => b.classList.toggle("activo", b.dataset.tab === id));
  $$(".tab").forEach(t => t.classList.toggle("activo", t.id === "tab-" + id));
}

$$("#tabs button").forEach(b => b.onclick = () => activarTab(b.dataset.tab));

function opcionesSelect(lista, actual, valor, etiqueta) {
  return lista.map(x => {
    const v = valor(x), e = etiqueta(x);
    return `<option value="${v}" ${String(v) === String(actual) ? "selected" : ""}>${e}</option>`;
  }).join("");
}

function dato(k, v, acento) {
  return `<div class="dato"><span class="k">${k}</span><span class="v ${acento ? "acento" : ""}">${v}</span></div>`;
}

function capAtributo(nivel) {
  const porNivel = ESTADO.reglas.capAtributoPorNivel || 4;
  return Math.min(9, 5 + Math.floor((nivel - 1) / porNivel));
}

function cfgPj() { return ESTADO.pj; }

function pjActual() {
  const pj = crearPJ(ESTADO.pj);
  return pj;
}

function renderPersonaje() {
  const cfg = ESTADO.pj;
  const clase = CLASES.find(c => c.id === cfg.clase) || CLASES[0];
  if (!cfg.pts) cfg.pts = clonar(clase.pts);
  if (!cfg.firma) cfg.firma = clase.firma;
  if (!cfg.celestial) cfg.celestial = clase.celestial;
  const firmaBase = ["Aturdimiento", "Herida", "Cansancio", "Debilidad", "Fractura", "Terror", "Marca", "Parálisis", "Rabia"];
  const firmaOpciones = firmaBase.concat([clase.firma]).filter((v, i, a) => a.indexOf(v) === i);
  const form = $("#pj-form");
  form.innerHTML = `
    <div class="campo"><label>Nombre</label><input type="text" value="${cfg.nombre}" oninput="setPj('nombre', this.value, 'texto')"></div>
    <div class="campo"><label>Clase</label><select onchange="setClase(this.value)">${opcionesSelect(CLASES, cfg.clase, c => c.id, c => `${c.nombre} · ${c.arquetipo}`)}</select></div>
    <div class="campo"><label>Poder (Ánima)</label><input type="range" min="1" max="10" value="${cfg.poder}" oninput="setPj('poder', this.value, 'num')"><span class="valor" id="poder-valor">${cfg.poder}</span></div>
    <div class="campo"><label>Nivel</label><input type="number" min="1" max="40" value="${cfg.nivel}" oninput="setPj('nivel', this.value, 'num')"><span class="badge">cap atributo: ${capAtributo(cfg.nivel)}</span></div>
    <div class="campo"><label>Celestial</label><select onchange="setPj('celestial', this.value, 'texto')">${opcionesSelect(ATRS, cfg.celestial, a => a, a => a + " · " + ATRS_NOMBRE[a])}</select></div>
    <div class="campo"><label>Firma (EE)</label><select onchange="setPj('firma', this.value, 'texto')">${opcionesSelect(firmaOpciones, cfg.firma, v => v, v => v)}</select></div>
    <div class="campo"><label>Arma</label><select onchange="setPj('armaId', this.value, 'texto')">${opcionesSelect(ARMAS, cfg.armaId, a => a.id, a => `${a.nombre} · ${a.unidades[0]}/${a.unidades[1]}/${a.unidades[2]} u`)}</select></div>
    <div class="campo"><label>Escudo</label><select onchange="setPj('escudoId', this.value, 'texto')">${opcionesSelect(ESCUDOS, cfg.escudoId, e => e.id, e => e.nombre)}</select></div>
    <div class="campo"><label>Armadura</label><select onchange="setPj('armaduraId', this.value, 'texto')">${opcionesSelect(ARMADURAS, cfg.armaduraId, a => a.id, a => a.nombre)}</select></div>
    <h3>Atributos <span class="badge" id="pj-budget"></span></h3>
    <div class="grid8">
      ${ATRS.map(a => `<div class="campo"><label>${a}</label><input type="number" min="0" max="12" value="${cfg.atrs[a]}" oninput="setAtributo('${a}', this.value)"></div>`).join("")}
    </div>
  `;
  actualizarBudget();
  renderPuntos();
  renderPoderes();
  renderRS();
  renderDerivados();
}

function actualizarBudget() {
  const cap = capAtributo(ESTADO.pj.nivel);
  const suma = ATRS.reduce((t, a) => t + (ESTADO.pj.atrs[a] || 0), 0);
  const excede = ATRS.some(a => (ESTADO.pj.atrs[a] || 0) > cap);
  const el = $("#pj-budget");
  if (el) el.innerHTML = `suma ${suma} / ${ESTADO.reglas.puntosAtributo || 27} ${excede ? '· <span class="aviso">supera cap</span>' : ""}`;
}

function renderPuntos() {
  const cfg = ESTADO.pj;
  const total = ESTADO.reglas.puntosInmutables || 12;
  const suma = cfg.pts.ps + cfg.pts.rs + cfg.pts.ag + cfg.pts.rc;
  $("#pj-pts").innerHTML = `
    ${["ps", "rs", "ag", "rc"].map(k => `<div class="campo"><label>${k.toUpperCase()}</label><input type="number" min="0" max="6" value="${cfg.pts[k]}" oninput="setPt('${k}', this.value)"></div>`).join("")}
    <p class="nota ${suma !== total ? "aviso" : ""}">Total: ${suma} / ${total}${suma !== total ? " — las clases usan 12 exactos" : ""}</p>
  `;
}

function renderPoderes() {
  const cfg = ESTADO.pj;
  $("#pj-poderes").innerHTML = PODERES.map(p => `
    <div class="check">
      <input type="checkbox" id="poder_${p.id}" ${cfg.poderes.includes(p.id) ? "checked" : ""} onchange="togglePoder('${p.id}', this.checked)">
      <label for="poder_${p.id}">${p.nombre} <span class="badge">T${p.tier} · ${p.rc} RC</span> <span class="nota">${p.desc}</span></label>
    </div>
  `).join("");
}

function renderRS() {
  const pj = pjActual();
  const d = derivados(pj, ESTADO.reglas);
  const split = ESTADO.pj.rsSplit || d.rsSplit;
  ESTADO.pj.rsSplit = split;
  $("#pj-rs").innerHTML = `
    <div class="grid9">
      ${TIPOS_DANO_LISTA.map(t => `<div class="campo"><label>${TIPOS_DANO[t].nombre}</label><input type="number" min="0" step="5" value="${split[t] || 0}" oninput="setRS('${t}', this.value)"></div>`).join("")}
    </div>
    <p class="nota">RS total: ${fmt(d.rsTotal)}</p>
    <div class="controles">
      <button onclick="rsPreset('uniforme')">Uniforme</button>
      <button onclick="rsPreset('fisico')">Físico</button>
      <button onclick="rsPreset('elemental')">Elemental</button>
      <button onclick="rsPreset('especial')">Especial</button>
      <button onclick="rsAuto()">Auto uniforme</button>
    </div>
  `;
}

function rsPreset(tipo) {
  const d = derivados(pjActual(), ESTADO.reglas);
  const total = d.rsTotal;
  const grupos = {
    uniforme: TIPOS_DANO_LISTA,
    fisico: ["cortante", "perforante", "contundente"],
    elemental: ["fuego", "hielo", "electrico", "quimico"],
    especial: ["arcano", "psiquico"],
  };
  const g = grupos[tipo];
  const split = {};
  TIPOS_DANO_LISTA.forEach(t => split[t] = 0);
  const each = Math.floor(total / g.length / 5) * 5;
  g.forEach(t => split[t] = each);
  split[g[0]] += total - each * g.length;
  ESTADO.pj.rsSplit = split;
  renderRS();
  renderDerivados();
  guardar();
}

function renderDerivados() {
  const pj = pjActual();
  const d = derivados(pj, ESTADO.reglas);
  const va = valoresArma(pj, ESTADO.reglas);
  $("#pj-derivados").innerHTML = [
    dato("PS máx", fmt(d.psMax)),
    dato("AG máx", fmt(d.agMax)),
    dato("Umbral de vida", fmt(d.umbral)),
    dato("RS total", fmt(d.rsTotal)),
    dato("RC máx", fmt(d.rcMax)),
    dato("Recup. AG", fmt(d.recup)),
    dato("RC/turno", fmt(d.rcRenta)),
    dato("Escalón Ánima", escalon(pj.poder)),
    dato("ECs", ecsDe(pj.poder)),
    dato("Perfil arma", `${fmt(va.valores[0])}/${fmt(va.valores[1])}/${fmt(va.valores[2])}`),
    dato("Blindaje fís.", `${fmt(d.blindaje.cortante)}/${fmt(d.blindaje.perforante)}/${fmt(d.blindaje.contundente)}`),
    dato("VTOTAL arma", `${va.arma.unidades[0] + va.arma.unidades[1] + va.arma.unidades[2]} u`),
    dato("CE", pj.celestial),
  ].join("");
}

function setPj(campo, valor, tipo) {
  if (tipo === "num") valor = Number(valor);
  ESTADO.pj[campo] = valor;
  if (campo === "poder") {
    const el = $("#poder-valor");
    if (el) el.textContent = valor;
    renderDerivados();
  } else if (campo === "nivel") renderPersonaje();
  else renderDerivados();
  guardar();
}

function setClase(id) {
  const clase = CLASES.find(c => c.id === id);
  ESTADO.pj.clase = id;
  ESTADO.pj.pts = clonar(clase.pts);
  ESTADO.pj.firma = clase.firma;
  ESTADO.pj.celestial = clase.celestial;
  ESTADO.pj.rsSplit = null;
  renderPersonaje();
  guardar();
}

function setAtributo(a, v) {
  ESTADO.pj.atrs[a] = Number(v);
  actualizarBudget();
  renderDerivados();
  guardar();
}

function setPt(k, v) {
  ESTADO.pj.pts[k] = Number(v);
  ESTADO.pj.rsSplit = null;
  renderPuntos();
  renderRS();
  renderDerivados();
  guardar();
}

function togglePoder(id, on) {
  const lista = ESTADO.pj.poderes;
  const i = lista.indexOf(id);
  if (on && i < 0) lista.push(id);
  if (!on && i >= 0) lista.splice(i, 1);
  guardar();
}

function setRS(t, v) {
  ESTADO.pj.rsSplit[t] = Number(v);
  guardar();
}

function rsAuto() {
  ESTADO.pj.rsSplit = null;
  const pj = pjActual();
  const d = derivados(pj, ESTADO.reglas);
  ESTADO.pj.rsSplit = d.rsSplit;
  renderRS();
  renderDerivados();
  guardar();
}

function renderEnemigo() {
  const cfg = ESTADO.enemigo;
  const n = enemigoNormalizado(cfg);
  const seleccion = AMENAZAS.some(a => a.az === cfg.az) ? cfg.az : "custom";
  $("#en-form").innerHTML = `
    <div class="campo"><label>Preset AZ</label><select onchange="setAZ(this.value)">
      <option value="custom" ${seleccion === "custom" ? "selected" : ""}>— personalizado —</option>
      ${AMENAZAS.map(a => `<option value="${a.az}" ${String(a.az) === String(seleccion) ? "selected" : ""}>AZ ${a.az}</option>`).join("")}
    </select></div>
    <div class="campo"><label>Nombre</label><input type="text" value="${n.nombre}" oninput="setEn('nombre', this.value, 'texto')"></div>
    ${[["ps", "PS"], ["ag", "AG"], ["rs", "RS total"], ["tec", "Técnica (pools)"], ["dano", "DAÑO base"], ["rcTurno", "RC/turno"], ["blindaje", "Blindaje"]].map(([k, l]) =>
      `<div class="campo"><label>${l}</label><input type="number" value="${n[k]}" oninput="setEn('${k}', this.value, 'num')"></div>`).join("")}
    <div class="campo"><label>Tipo de daño</label><select onchange="setEn('tipoDano', this.value, 'texto')">${opcionesSelect(TIPOS_DANO_LISTA, n.tipoDano, t => t, t => TIPOS_DANO[t].nombre)}</select></div>
    <div class="campo"><label>EE aplica</label><select onchange="setEn('aplicaEE', this.value, 'texto')">
      <option value="">— ninguna —</option>
      ${EES.map(e => `<option value="${e.id}" ${n.aplicaEE === e.id ? "selected" : ""}>${e.nombre} (${e.attr})</option>`).join("")}
    </select></div>
    <p class="nota">Blindaje por defecto 0; si lo subes se reparte entre los 9 tipos (como RS). El CSV sugiere Prom. Armad. 40 (AZ1) → 85 (AZ20), máx 180. El tipo de daño decide canal (AG o PS).</p>
  `;
  const d = derivados(crearEnemigo(enemigoNormalizado(ESTADO.enemigo)), ESTADO.reglas);
  $("#en-derivados").innerHTML = datosEnemigo(n, d);
}

function datosEnemigo(n, d) {
  const perfil = valoresEnemigo({ dano: n.dano || 0 }, ESTADO.reglas);
  const blindTotal = TIPOS_DANO_LISTA.reduce((t, x) => t + (d.blindaje[x] || 0), 0);
  return [
    dato("PS", fmt(d.psMax)),
    dato("AG", fmt(d.agMax)),
    dato("Umbral de vida", fmt(d.umbral)),
    dato("RS total", fmt(d.rsTotal)),
    dato("Blindaje total", fmt(blindTotal)),
    dato("Recup. AG", fmt(d.recup)),
    dato("RC/turno", fmt(d.rcRenta)),
    dato("Daño Bas/Agr/Crit", `${fmt(perfil[0])}/${fmt(perfil[1])}/${fmt(perfil[2])} (suma ${fmt(perfil[0] + perfil[1] + perfil[2])})`),
    dato("Técnica", n.tec),
  ].join("");
}

function setAZ(v) {
  if (v === "custom") { ESTADO.enemigo.az = null; renderEnemigo(); guardar(); return; }
  const az = Number(v);
  const row = AMENAZAS.find(a => a.az === az);
  ESTADO.enemigo.az = az;
  ESTADO.enemigo.ps = row.ps;
  ESTADO.enemigo.ag = row.ag;
  ESTADO.enemigo.rs = row.rs;
  ESTADO.enemigo.dano = row.dano;
  ESTADO.enemigo.tec = row.tec;
  ESTADO.enemigo.rcTurno = row.rcTurno;
  ESTADO.enemigo.blindaje = 0;
  ESTADO.enemigo.nombre = "Amenaza AZ " + az;
  renderEnemigo();
  guardar();
}

function setEn(campo, valor, tipo) {
  if (tipo === "num") valor = Number(valor);
  ESTADO.enemigo[campo] = valor;
  if (campo === "nombre" || tipo === "num") renderEnemigoDerivados();
  guardar();
}

function renderEnemigoDerivados() {
  const n = enemigoNormalizado(ESTADO.enemigo);
  const d = derivados(crearEnemigo(n), ESTADO.reglas);
  $("#en-derivados").innerHTML = datosEnemigo(n, d);
}

let dueloEstado = null;
let ultimoResultado = null;

function nuevoDuelo() {
  const pj = crearPJ(ESTADO.pj);
  const em = crearEnemigo(enemigoNormalizado(ESTADO.enemigo));
  const uA = crearUnidad(pj, ESTADO.reglas);
  const uB = crearUnidad(em, ESTADO.reglas);
  const orden = iniciativa(uA, uB, ESTADO.reglas);
  dueloEstado = { uA, uB, orden, ciclo: 0, log: [`Iniciativa: ${orden[0].pj.nombre} actúa primero.`], terminado: false };
  renderDuelo();
}

function pasoCiclo() {
  if (!dueloEstado || dueloEstado.terminado) return;
  const { uA, uB, orden } = dueloEstado;
  if (uA.est.caido || uB.est.caido) { cerrarDuelo(); return; }
  dueloEstado.ciclo++;
  const log = dueloEstado.log;
  log.push(`— Ciclo ${dueloEstado.ciclo} —`);
  for (let i = 0; i < orden.length; i++) {
    const u = orden[i], foe = orden[1 - i];
    if (u.est.caido || foe.est.caido) continue;
    turnoIA(u, foe, ESTADO.reglas, log, dueloEstado.ciclo, orden, i);
  }
  if (uA.est.caido || uB.est.caido || dueloEstado.ciclo >= ESTADO.reglas.maxCiclosAuto) cerrarDuelo();
  renderDuelo();
}

function cerrarDuelo() {
  const { uA, uB } = dueloEstado;
  dueloEstado.terminado = true;
  if (uA.est.caido && !uB.est.caido) dueloEstado.log.push(`RESULTADO: gana ${uB.pj.nombre}`);
  else if (uB.est.caido && !uA.est.caido) dueloEstado.log.push(`RESULTADO: gana ${uA.pj.nombre}`);
  else if (dueloEstado.ciclo >= ESTADO.reglas.maxCiclosAuto) dueloEstado.log.push(`RESULTADO: límite de ciclos — ${uA.est.ps > uB.est.ps ? uA.pj.nombre : uB.pj.nombre} con más PS`);
}

function dueloCompleto() {
  nuevoDuelo();
  let guard = 0;
  while (!dueloEstado.terminado && guard < ESTADO.reglas.maxCiclosAuto + 2) { pasoCiclo(); guard++; }
  renderDuelo();
}

function barra(nombre, valor, max, clase) {
  const pct = max > 0 ? Math.max(0, Math.min(100, valor / max * 100)) : 0;
  return `<div class="fila"><span>${nombre}</span><b>${fmt(valor)} / ${fmt(max)}</b></div><div class="barra"><div class="${clase}" style="width:${pct}%"></div></div>`;
}

function cartaUnidad(u, etiqueta) {
  const est = u.est;
  const ees = Object.entries(est.eeActivos).map(([id, c]) => `<span class="badge">${nombreEE(u, id)} (${c} ciclos)</span>`).join(" ");
  const cont = Object.entries(est.eeContadores).filter(([id, v]) => v > 0).map(([id, v]) => `<span class="badge">${nombreEE(u, id)} ${v}</span>`).join(" ");
  return `
    <div class="card">
      <h3>${etiqueta}: ${u.pj.nombre}</h3>
      <div class="fila"><span>PS</span><b>${fmt(est.ps)}</b></div>
      ${barra("PS", est.ps, u.d.psMax, "ps")}
      ${barra("AG", est.ag, u.d.agMax, "ag")}
      ${barra("RC", est.rc, u.d.rcMax, "rc")}
      <div class="fila"><span>Expuesto</span><b>${est.expuesto ? "SÍ" : "no"}</b></div>
      <div class="fila"><span>Estado</span><span>${[est.moribundo ? "Moribundo" : null, est.muerto ? "Muerto" : null, est.derribado ? "Derribado" : null].filter(Boolean).join(" · ") || "—"}</span></div>
      <div class="fila"><span>EE</span><span>${ees || cont || "—"}</span></div>
      <div class="fila"><span>Daño infligido</span><b>${fmt(est.stats.danoInfligido)}</b></div>
      <div class="fila"><span>Daño recibido</span><b>${fmt(est.stats.danoRecibido)}</b></div>
    </div>
  `;
}

function renderDuelo() {
  $("#duelo-controles").innerHTML = `
    <button class="principal" onclick="dueloCompleto()">Duelo completo</button>
    <button onclick="pasoCiclo()">Siguiente ciclo</button>
    <button onclick="nuevoDuelo()">Reiniciar</button>
    ${dueloEstado ? `<span class="badge">Ciclo ${dueloEstado.ciclo}${dueloEstado.terminado ? " · terminado" : ""}</span>` : ""}
  `;
  $("#duelo-cards").innerHTML = dueloEstado
    ? cartaUnidad(dueloEstado.uA, "Personaje") + cartaUnidad(dueloEstado.uB, "Enemigo")
    : "";
  $("#duelo-log").textContent = dueloEstado ? dueloEstado.log.join("\n") : "";
  const pre = $("#duelo-log");
  if (pre) pre.scrollTop = pre.scrollHeight;
}

function renderAutoControles() {
  $("#ab-controles").innerHTML = `
    <div class="campo"><label>Nº de duelos</label><input type="number" min="10" max="20000" value="${ESTADO.nSims}" oninput="ESTADO.nSims=Number(this.value); guardar()"></div>
    <div class="campo"><label>Semilla</label><input type="number" value="${ESTADO.semilla}" oninput="ESTADO.semilla=Number(this.value); guardar()"></div>
    <button class="principal" onclick="correrAuto()">Simular duelos</button>
    <button onclick="correrCurva()">Curva vs tabla AZ (16 filas × N/2)</button>
  `;
}

function correrAuto() {
  $("#ab-resultados").innerHTML = `<p class="nota">Corriendo ${ESTADO.nSims} duelos…</p>`;
  setTimeout(() => {
    const cfgE = enemigoNormalizado(ESTADO.enemigo);
    const r = autoBatalla(ESTADO.pj, cfgE, ESTADO.reglas, ESTADO.nSims, ESTADO.semilla);
    $("#ab-resultados").innerHTML = `
      ${dato("Victorias", fmt(r.victorias / r.n * 100, 1) + "%", true)}
      ${dato("Derrotas", fmt(r.derrotas / r.n * 100, 1) + "%")}
      ${dato("Límite", fmt(r.limite / r.n * 100, 1) + "%")}
      ${dato("Ciclos medios", fmt(r.ciclos, 1))}
      ${dato("PS restante", fmt(r.psRestantePct, 1) + "%")}
      ${dato("Daño infligido", fmt(r.danoInfligido))}
      ${dato("Daño recibido", fmt(r.danoRecibido))}
      ${dato("RC gastado", fmt(r.rcGastado, 1))}
      ${dato("AG gastado", fmt(r.agGastado))}
      ${dato("Exposiciones", fmt(r.exposiciones, 2))}
      ${dato("EE aplicados", fmt(r.eeAplicados, 2))}
      ${dato("Críticos", fmt(r.criticos, 2))}
    `;
  }, 30);
}

function correrCurva() {
  const n = Math.max(100, Math.round(ESTADO.nSims / 2));
  const poderPj = ESTADO.pj.poder;
  const objetivo = ESTADO.reglas.benchmarkVictoria || 65;
  $("#ab-curva").innerHTML = `<p class="nota">Corriendo ${AMENAZAS.length} × ${n} duelos…</p>`;
  setTimeout(() => {
    const filas = AMENAZAS.map(row => {
      const cfgE = { az: row.az, ps: row.ps, ag: row.ag, rs: row.rs, dano: row.dano, tec: row.tec, rcTurno: row.rcTurno, blindaje: 0, tipoDano: "contundente" };
      const r = autoBatalla(ESTADO.pj, cfgE, ESTADO.reglas, n, ESTADO.semilla + Math.round(row.az * 1000));
      return { az: row.az, r };
    });
    $("#ab-curva").innerHTML = `
      <p class="nota">Benchmark: con AZ = Poder del PJ (${poderPj}) la victoria debería rondar el ${fmt(objetivo, 0)}% (fila marcada).</p>
      <table>
        <tr><th>AZ</th><th>Victoria</th><th>Ciclos</th><th>PS rest.</th><th>Daño hecho</th><th>Daño recibido</th></tr>
        ${filas.map(f => `<tr class="${f.az === poderPj ? "destaca" : ""}">
          <td>${f.az}</td>
          <td>${fmt(f.r.victorias / f.r.n * 100, 1)}%</td>
          <td>${fmt(f.r.ciclos, 1)}</td>
          <td>${fmt(f.r.psRestantePct, 0)}%</td>
          <td>${fmt(f.r.danoInfligido)}</td>
          <td>${fmt(f.r.danoRecibido)}</td>
        </tr>`).join("")}
      </table>
    `;
  }, 30);
}

function renderProbControles() {
  const n = ESTADO.nSims;
  $("#mc-controles").innerHTML = `
    <div class="campo"><label>Atacante</label><select id="mc-atk"><option value="pj">Personaje</option><option value="en">Enemigo</option></select></div>
    <div class="campo"><label>Defensor</label><select id="mc-def"><option value="en" selected>Enemigo</option><option value="pj">Personaje</option></select></div>
    <div class="campo"><label>Distancia (casillas)</label><input id="mc-dist" type="number" min="0" value="0"></div>
    <div class="campo"><label>Defensa</label><select id="mc-defensa">
      <option value="auto">automática (mejor)</option>
      <option value="esquivar">esquivar</option>
      <option value="bloquear">bloquear</option>
      <option value="desviar">desviar</option>
      <option value="resistir">resistir</option>
      <option value="sin">sin defensa</option>
    </select></div>
    <div class="check"><input id="mc-cargado" type="checkbox"><label for="mc-cargado">Cargado</label></div>
    <div class="check"><input id="mc-atras" type="checkbox"><label for="mc-atras">Por la espalda</label></div>
    <div class="check"><input id="mc-hechizo" type="checkbox"><label for="mc-hechizo">Es hechizo</label></div>
    <div class="check"><input id="mc-area" type="checkbox"><label for="mc-area">Área</label></div>
    <div class="check"><input id="mc-ee" type="checkbox" checked><label for="mc-ee">Aplica EE (firma/poder)</label></div>
    <div class="campo"><label>Simulaciones</label><input id="mc-n" type="number" min="100" max="200000" value="${Math.max(n, 5000)}"></div>
    <button class="principal" onclick="correrProb()">Simular ataque</button>
  `;
}

function correrProb() {
  const atkEsPj = $("#mc-atk").value === "pj";
  const defEsPj = $("#mc-def").value === "pj";
  if (atkEsPj === defEsPj && atkEsPj) { /* pj vs pj: permitido */ }
  const cfgA = atkEsPj ? clonar(ESTADO.pj) : enemigoNormalizado(ESTADO.enemigo);
  const cfgD = defEsPj ? clonar(ESTADO.pj) : enemigoNormalizado(ESTADO.enemigo);
  const n = Math.min(200000, Math.max(100, Number($("#mc-n").value) || 5000));
  $("#mc-resultados").innerHTML = `<p class="nota">Corriendo ${n} ataques…</p>`;
  setTimeout(() => {
    const opts = {
      distancia: Number($("#mc-dist").value) || 0,
      defensa: $("#mc-defensa").value,
      cargado: $("#mc-cargado").checked,
      atras: $("#mc-atras").checked,
      esHechizo: $("#mc-hechizo").checked,
      area: $("#mc-area").checked,
    };
    if ($("#mc-ee").checked) {
      if (atkEsPj) {
        const uTmp = crearUnidad(crearPJ(cfgA), ESTADO.reglas);
        opts.aplicaEE = firmaAplicable(uTmp);
      } else {
        opts.aplicaEE = enemigoNormalizado(ESTADO.enemigo).aplicaEE;
      }
    }
    const r = monteCarlo(cfgA, cfgD, opts, ESTADO.reglas, n, ESTADO.semilla);
    const maxV = Math.max(1, ...r.hist);
    let maxIdx = 0;
    r.hist.forEach((v, i) => { if (v > 0) maxIdx = i; });
    const bins = [];
    for (let i = 0; i <= maxIdx && i <= 25; i++) bins.push({ etq: `${i * 20}–${i * 20 + 19}`, v: r.hist[i] || 0 });
    $("#mc-resultados").innerHTML = `
      ${dato("Defendido", fmt(r.pctDefendido, 1) + "%")}
      ${dato("Fallos (0 éxitos)", fmt(r.pctFallos, 1) + "%")}
      ${dato("Básico", fmt(r.pctBasico, 1) + "%")}
      ${dato("Agravado", fmt(r.pctAgravado, 1) + "%")}
      ${dato("Crítico", fmt(r.pctCritico, 1) + "%")}
      ${dato("Daño medio", fmt(r.danoMedio, 1), true)}
      ${dato("Daño medio por impacto", fmt(r.danoMedioImpacto, 1))}
      ${dato("Daño a AG", fmt(r.danoAG / r.n, 1))}
      ${dato("Daño a PS", fmt(r.danoPS / r.n, 1))}
      ${dato("Muertes", fmt(r.muertes / r.n * 100, 1) + "%")}
      ${dato("Exposiciones", fmt(r.exposiciones / r.n * 100, 1) + "%")}
      <div class="ancho hist">
        <h3>Histograma de daño tras defensas (por impacto)</h3>
        ${bins.length ? bins.map(b => `
          <div class="fila-h">
            <span class="etq">${b.etq}</span>
            <div class="barra-h" style="width:${b.v / maxV * 60}%"></div>
            <span class="num">${fmt(b.v / Math.max(1, r.impactos) * 100, 1)}%</span>
          </div>`).join("") : `<p class="nota">Sin impactos en la muestra.</p>`}
      </div>
    `;
  }, 30);
}

const GRUPOS_REGLAS = [
  ["Núcleo de resolución", ["umbralExito", "exitosBasico", "exitosAgravado", "exitosCritico", "exitosAgravadoEspalda", "exitosCriticoEspalda", "permiteStatPlus", "ventajaRerolls", "desventajaRerolls"]],
  ["Daño", ["valBasico", "valAgravado", "valCritico", "distanciaTilesPorExito", "cargadoCosteAG", "cargadoAseguraAgravado", "atrasAutoCritico", "expuestoAutoCritico", "expuestoRecuperaAlGolpear", "celestialDesarmado"]],
  ["Defensa y aguante", ["recuperacionPct", "recuperacionPisoAG", "recuperacionPisoUnidades", "agPorDefensa", "defensaGratisEnTurnoPropio", "defensaParcialResta", "desvioAGPorHito", "resistirAnulaTodo", "empatePorSeises", "empateChoqueFUE", "expuestoNoDefiende", "escudoBloqueaProyectilesPeso", "escudoBloqueaAreasPeso", "permitirContraataque", "costeContraataque"]],
  ["Economía de acciones", ["apPorTurno", "asPorTurno", "costeAPextra", "costeASextra", "costeSprint"]],
  ["Creación", ["puntosInmutables", "puntosAtributo", "atributoMin", "capAtributoPorNivel"]],
  ["Poderes (RC)", ["rcModo", "rcMaxBase", "rcMaxPorPt", "rcRentaBase", "rcRentaPorEscalon", "catalizacion", "catalizacionPorTurno", "catalizacionTope", "rcInicialPoder", "esMaxFijo6", "racimoArquetipo", "vanguardiaRCAlSerGolpeado", "duelistaRCAlGolpear", "especialistaRCPasivo", "sostenidosReservanMax"]],
  ["Efectos de estado (EE)", ["eeUmbral", "eePorGolpe", "eeInmunidadPorAtributo", "eePotenciaDefecto", "eeDuracionCiclos", "eeDecaePorTurno", "eeRearplicaExtiende", "marcaExtraExitos", "terrorUmbralMas"]],
  ["Moribundo", ["umbralVidaPorCON", "umbralVidaPorPoder", "moribundoRecupPct", "umbralKOMult", "umbralMuerteMult"]],
  ["Amenazas", ["danoSplitBas", "danoSplitAgr", "danoSplitCrit", "blindajeAZBase", "blindajeAZMax", "blindajeAZTope", "benchmarkVictoria"]],
  ["Ciclo", ["ventajaIniciativa", "maxCiclosAuto"]],
];

const ETQ_REGLAS = {
  umbralExito: "Éxito: d6 ≥", exitosBasico: "Éxitos para Básico ≥", exitosAgravado: "Éxitos para Agravado ≥", exitosCritico: "Éxitos para Crítico ≥",
  exitosAgravadoEspalda: "Agravado por la espalda ≥", exitosCriticoEspalda: "Crítico por la espalda ≥",
  permiteStatPlus: "STAT+ (3 = éxito)", ventajaRerolls: "Ventaja: nº rerolls", desventajaRerolls: "Desventaja: nº rerolls",
  valBasico: "Valor Básico (u)", valAgravado: "Valor Agravado (u)", valCritico: "Valor Crítico (u)",
  distanciaTilesPorExito: "Casillas por −1 éxito",
  cargadoCosteAG: "Cargado: coste AG", cargadoAseguraAgravado: "Cargado asegura Agravado",
  atrasAutoCritico: "Por la espalda usa umbrales de espalda", expuestoAutoCritico: "Expuesto: crítico garantizado",
  expuestoRecuperaAlGolpear: "Expuesto: +recuperación al ser golpeado", celestialDesarmado: "Celestial duplica desarmado",
  recuperacionPct: "Recuperación AG (% máx)", recuperacionPisoAG: "Umbral AG bajo (0 = off)", recuperacionPisoUnidades: "Recuperaciones al estar bajo",
  agPorDefensa: "Coste reacción defensiva (AG)", defensaGratisEnTurnoPropio: "Defensa gratis en turno propio",
  defensaParcialResta: "Esquivar/Bloquear restan éxitos al perder", desvioAGPorHito: "Desviar: AG drenados por exceso",
  resistirAnulaTodo: "Resistir anula todo", empatePorSeises: "Empates: deciden los 6s",
  empateChoqueFUE: "Empate total: choque de FUE (derriba)", expuestoNoDefiende: "Expuesto no puede defenderse",
  escudoBloqueaProyectilesPeso: "Escudo: peso mín. proyectiles", escudoBloqueaAreasPeso: "Escudo: peso mín. áreas",
  permitirContraataque: "Permitir contraataques", costeContraataque: "Coste contraataque (AG)",
  apPorTurno: "Acciones principales", asPorTurno: "Acciones supeditadas", costeAPextra: "AP extra (AG)", costeASextra: "AS extra (AG)",
  costeSprint: "Sprint (AG)",
  puntosInmutables: "Puntos inmutables de clase", puntosAtributo: "Puntos de atributo", atributoMin: "Atributo mínimo", capAtributoPorNivel: "Niveles por +1 cap",
  rcModo: "Modo RC", rcMaxBase: "RC máx base", rcMaxPorPt: "RC máx por RC-pt", rcRentaBase: "Renta RC base", rcRentaPorEscalon: "Renta por escalón Ánima",
  catalizacion: "Catalización activa", catalizacionPorTurno: "Catalización por turno", catalizacionTope: "Tope catalización",
  rcInicialPoder: "RC inicial = Poder", esMaxFijo6: "Máx fijo 6 (legacy)", racimoArquetipo: "Pasivas de arquetipo", vanguardiaRCAlSerGolpeado: "Vanguardia: RC al ser golpeado",
  duelistaRCAlGolpear: "Duelista: RC al golpear", especialistaRCPasivo: "Especialista: RC pasivo", sostenidosReservanMax: "Sostenidos reservan máx",
  eeUmbral: "Umbral EE", eePorGolpe: "Multiplicador EE por golpe", eeInmunidadPorAtributo: "Inmunidad por atributo", eePotenciaDefecto: "Potencia EE por defecto",
  eeDuracionCiclos: "Duración efecto (ciclos)", eeDecaePorTurno: "EE decae por turno", eeRearplicaExtiende: "Rearplicar EE extiende (turnos)",
  marcaExtraExitos: "Marca: éxitos extra exigidos", terrorUmbralMas: "Terror: umbral +",
  umbralVidaPorCON: "Umbral vida: ×CON", umbralVidaPorPoder: "Umbral vida: ×Poder", moribundoRecupPct: "Moribundo: % Umbral/turno",
  umbralKOMult: "KO a −Umbral ×", umbralMuerteMult: "Muerte a −Umbral ×",
  danoSplitBas: "Amenaza: reparto DAÑO Básico", danoSplitAgr: "Amenaza: reparto DAÑO Agravado", danoSplitCrit: "Amenaza: reparto DAÑO Crítico",
  blindajeAZBase: "Blindaje AZ: base", blindajeAZMax: "Blindaje AZ: máx", blindajeAZTope: "Blindaje AZ: tope", benchmarkVictoria: "Benchmark victoria (%)",
  ventajaIniciativa: "Ventaja por iniciativa", maxCiclosAuto: "Máx ciclos simulación",
};

const SELECCIONES_REGLAS = {
  rcModo: ["propuesta", "legacy"],
};

function renderReglas() {
  $("#reglas-form").innerHTML = GRUPOS_REGLAS.map(([titulo, claves]) => `
    <div class="grupo-reglas">
      <h3>${titulo}</h3>
      <div class="grid-reglas">
        ${claves.map(k => {
          const v = ESTADO.reglas[k];
          if (SELECCIONES_REGLAS[k]) {
            return `<div class="campo"><label>${ETQ_REGLAS[k] || k}</label><select onchange="setRegla('${k}', this.value, 'texto')">
              ${SELECCIONES_REGLAS[k].map(o => `<option ${o === v ? "selected" : ""}>${o}</option>`).join("")}
            </select></div>`;
          }
          if (typeof REGLAS_DEF[k] === "boolean") {
            return `<div class="check"><input type="checkbox" id="reg_${k}" ${v ? "checked" : ""} onchange="setRegla('${k}', this.checked, 'bool')"><label for="reg_${k}">${ETQ_REGLAS[k] || k}</label></div>`;
          }
          return `<div class="campo"><label>${ETQ_REGLAS[k] || k}</label><input type="number" step="any" value="${v}" oninput="setRegla('${k}', this.value, 'num')"></div>`;
        }).join("")}
      </div>
    </div>
  `).join("") + `
    <div class="grupo-reglas">
      <h3>Costes de poder por tier (RC)</h3>
      <div class="grid-reglas">
        ${[0, 1, 2, 3].map(t => `<div class="campo"><label>Tier ${t}</label><input type="number" min="0" value="${ESTADO.reglas.rcCostes[String(t)]}" oninput="setReglaRC(${t}, this.value)"></div>`).join("")}
      </div>
    </div>
  `;
}

function setRegla(k, v, tipo) {
  if (tipo === "num") v = Number(v);
  ESTADO.reglas[k] = v;
  guardar();
}

function setReglaRC(t, v) {
  ESTADO.reglas.rcCostes[String(t)] = Number(v);
  guardar();
}

function renderAyuda() {
  $("#ayuda").innerHTML = `
    <h2>Qué hace este simulador</h2>
    <p>Implementa el canon nuevo (motor v2): tiradas de <b>4-6 = 1 éxito</b>, daño por <b>componentes</b>, defensas enfrentadas, economía de AG (AP/AS/cargado/reacciones), EE de 9 puntos, moribundo y benchmark de victoria.</p>
    <h3>Modelo de daño (v2)</h3>
    <ul>
      <li>El ataque reúne éxitos y estos se reparten en tres componentes: <b>Básico ≥1</b>, <b>Agravado ≥2</b>, <b>Crítico ≥4</b>. El daño es la suma de componentes superados × su valor de arma (10/15/20).</li>
      <li>Por la espalda: Agravado ≥2 y <b>Crítico ≥1</b> (los umbrales bajan, no hay automáticos).</li>
      <li><b>Cargado</b> asegura el Agravado; <b>expuesto</b> hace pasar todos los componentes con ≥1 éxito; <b>marca</b> exige +1 éxito para Agravado/Crítico; <b>terror</b> sube el éxito a 5-6.</li>
      <li><b>Distancia</b>: −1 éxito por cada 6 casillas, antes de comparar con la defensa.</li>
      <li>Amenazas: reparto interno de DAÑO en 2:3:4 (Bás/Agr/Crit).</li>
    </ul>
    <h3>Defensa (v2)</h3>
    <ul>
      <li>Tiradas enfrentadas: gana quien tenga más éxitos. Empate → más seises; iguales → choque de FUE (el perdedor queda derribado, sin daño).</li>
      <li>Cuesta <b>20 AG</b> y se paga siempre. Si <b>esquivar/bloquear falla</b>, sus éxitos se restan a los del atacante; <b>desviar</b> además drena al atacante 20 AG por exceso de éxito.</li>
      <li>No hay defensa pasiva. El <b>bloqueo con escudo</b> añade su blindaje (5×peso); proyectiles exigen peso ≥1, áreas peso ≥3. Contraataque a 40 AG.</li>
    </ul>
    <h3>Efectos de estado (9)</h3>
    <ul>
      <li>Aturdimiento (sin reacciones), Vulnerabilidad/Herida (+20 daño recibido), Cansancio (sin recuperar AG), Debilidad (daño a la mitad), Fractura (RS a 0), Terror (éxito 5-6), Marca (+1 éxito), Parálisis (sin AGI: no esquiva), Rabia (solo atacar/moverse).</li>
      <li>Umbral 9 con potencia por tier (1/2/3); la EE decae 1 por turno y reaplicarla extiende (reglas editables).</li>
    </ul>
    <h3>Moribundo</h3>
    <ul>
      <li>PS puede bajar de 0: <b>Umbral de vida = 20×CON + 10×Poder</b>. KO al llegar a −Umbral; muerte a −2×Umbral. Estando moribundo recupera 10% del Umbral en PS por turno.</li>
    </ul>
    <h3>Pestañas</h3>
    <ul>
      <li><b>Personaje</b>: clase (12 pts inmutables), atributos (27, mín 1, cap +1 por 4 niveles), Ánima, armas, armadura, poderes y reparto de RS.</li>
      <li><b>Enemigo</b>: presets de la tabla de Amenaza (AZ 0.25–13) con blindaje sugerido 40→85, repartido entre tipos.</li>
      <li><b>Duelo</b>: combate 1v1 completo o ciclo a ciclo, con registro detallado.</li>
      <li><b>Auto-batalla</b>: N duelos con semilla fija; curva de victoria contra toda la tabla AZ (fila AZ = Poder, objetivo ${fmt(ESTADO.reglas.benchmarkVictoria || 65, 0)}%).</li>
      <li><b>Probabilidades</b>: Monte Carlo de un ataque (histograma de daño tras defensas).</li>
      <li><b>Reglas</b>: todas las variables del motor, editables y persistentes; export/import JSON.</li>
    </ul>
    <h3>Supuestos declarados (edítalos en Reglas)</h3>
    <ul>
      <li><b>Recuperación de AG = 10% del AG máx</b> (no hay valor numérico explícito en 0.13; el jefe usa 10% y “recuperación” se usa como unidad).</li>
      <li>Blindaje de amenazas interpolado 40 (AZ≤1) → 85 (AZ≥10).</li>
      <li>Amenaza: reparto 2:3:4 configurable (danoSplitBas/Agr/Crit).</li>
      <li><b>Escala de amenazas</b>: el CSV trae DAÑO 50–340; calibra con blindaje y presets de RS.</li>
      <li>Umbral/duración/potencia de EE y decaimiento son editables.</li>
      <li>La IA usa la mejor defensa disponible pagando AG; no usa sprint/posicionamiento.</li>
      <li>La firma de clase auto-aplica su EE cuando está en la lista de 9 (Confusión se retiró: Fénix y Psiónico ahora firman Rabia).</li>
    </ul>
    <h3>Pendientes de diseño que puedes testear aquí</h3>
    <ul>
      <li><b>RC-pt</b>: cambia <i>Modo RC</i> entre propuesta (Máx = 6 + RC-pt, renta 1→5 por Ánima) y legacy (Máx = 2·RC-pt + Poder−1, con catalización).</li>
      <li><b>Umbral EE</b>: prueba 9 vs otros valores; efecto por 1 ciclo.</li>
      <li><b>Recuperación AG</b>, <b>umbral de vida</b> y <b>benchmark</b>: ajusta y mira la curva de victoria.</li>
    </ul>
    <p class="nota">Datos: kits de armas (corebook L8455-8490), tabla de tipos de daño (L787-797), tabla de Amenaza (CSV 0.14), clases y ECs (doc de memoria verificado). Los textos entre <i>corebook</i> y el canon nuevo se resuelven a favor del canon.</p>
  `;
}

$("#reglas-reset").onclick = () => {
  ESTADO.reglas = clonar(REGLAS_DEF);
  renderReglas();
  guardar();
};

$("#reglas-export").onclick = () => {
  const data = JSON.stringify({ pj: ESTADO.pj, enemigo: ESTADO.enemigo, reglas: ESTADO.reglas, semilla: ESTADO.semilla, nSims: ESTADO.nSims }, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "sots-simulador.json";
  a.click();
};

$("#reglas-import").onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const d = JSON.parse(fr.result);
      if (d.pj) ESTADO.pj = Object.assign(clonar(PJ_DEF), d.pj);
      if (d.enemigo) ESTADO.enemigo = Object.assign(clonar(EN_DEF), d.enemigo);
      if (d.reglas) ESTADO.reglas = Object.assign(clonar(REGLAS_DEF), d.reglas);
      if (d.semilla != null) ESTADO.semilla = d.semilla;
      if (d.nSims != null) ESTADO.nSims = d.nSims;
      guardar();
      renderTodo();
    } catch (err) { alert("JSON inválido: " + err.message); }
  };
  fr.readAsText(f);
};

function renderTodo() {
  renderPersonaje();
  renderEnemigo();
  renderDuelo();
  renderAutoControles();
  renderProbControles();
  renderReglas();
  renderAyuda();
}

renderTodo();
nuevoDuelo();
