#!/usr/bin/env node
// Genera ranking_rotas.md a partir de balance_base_1_20_AP_AS.csv.
// - Ranking global por winrate medio en Ánima 1–20.
// - Rotas por arriba: media > 70 %. Rotas por abajo: media < 30 %.
// - Spread por ánima: max−min entre las 22 clases en cada nivel.
// - Top3 / bottom3 global.

const fs = require("fs");
const path = require("path");

const DIR = __dirname;
const CSV = path.join(DIR, "balance_base_1_20_AP_AS.csv");
const OUT = path.join(DIR, "ranking_rotas.md");

const UMBRAL_ALTO = 70;
const UMBRAL_BAJO = 30;

const lineas = fs.readFileSync(CSV, "utf8").trim().split(/\r?\n/);
const cab = lineas[0].split(",");
const idx = Object.fromEntries(cab.map((c, i) => [c, i]));
const filas = lineas.slice(1).map(l => {
  const c = l.split(",");
  return {
    anima: Number(c[idx.anima]),
    clase: c[idx.clase],
    arquetipo: c[idx.arquetipo],
    winrate: Number(c[idx.winrate_pct]),
    fights: Number(c[idx.fights]),
    wins: Number(c[idx.wins]),
    losses: Number(c[idx.losses]),
    draws: Number(c[idx.draws]),
    nsims: Number(c[idx.n_sims_por_par]),
  };
});

const animas = [...new Set(filas.map(f => f.anima))].sort((a, b) => a - b);
const porClase = new Map();
for (const f of filas) {
  if (!porClase.has(f.clase)) porClase.set(f.clase, []);
  porClase.get(f.clase).push(f);
}

const clases = [...porClase.entries()].map(([clase, rows]) => {
  rows.sort((a, b) => a.anima - b.anima);
  const wr = rows.map(r => r.winrate);
  const media = wr.reduce((s, v) => s + v, 0) / wr.length;
  return {
    clase,
    arquetipo: rows[0].arquetipo,
    media,
    min: Math.min(...wr),
    max: Math.max(...wr),
    spread: Math.max(...wr) - Math.min(...wr),
    nAlto: wr.filter(v => v > UMBRAL_ALTO).length,
    nBajo: wr.filter(v => v < UMBRAL_BAJO).length,
    rows,
  };
});
clases.sort((a, b) => b.media - a.media);

const fmt = v => v.toFixed(1);
const pct = v => `${fmt(v)}%`;

const top3 = clases.slice(0, 3);
const bottom3 = clases.slice(-3).reverse();
const rotasArriba = clases.filter(c => c.media > UMBRAL_ALTO);
const rotasAbajo = clases.filter(c => c.media < UMBRAL_BAJO).sort((a, b) => a.media - b.media);

// Spread por nivel de Ánima.
const spreadAnima = animas.map(a => {
  const rows = filas.filter(f => f.anima === a);
  const mejor = rows.reduce((m, r) => (r.winrate > m.winrate ? r : m));
  const peor = rows.reduce((m, r) => (r.winrate < m.winrate ? r : m));
  return {
    anima: a,
    mejor,
    peor,
    spread: mejor.winrate - peor.winrate,
    media: rows.reduce((s, r) => s + r.winrate, 0) / rows.length,
  };
});

// Detalle de niveles que cruzan cada umbral para una clase.
function nivelesQueCruzan(c, umbral, arriba) {
  const niveles = c.rows
    .filter(r => (arriba ? r.winrate > umbral : r.winrate < umbral))
    .map(r => `A${r.anima} ${fmt(r.winrate)}%`);
  return niveles.length ? niveles.join(", ") : "—";
}

function tablaRanking() {
  const lineas = [
    "| # | Clase | Arquetipo | WR medio | WR mín | WR máx | Spread | Niveles >70% | Niveles <30% |",
    "|---:|---|---|---:|---:|---:|---:|---:|---:|",
  ];
  clases.forEach((c, i) => {
    lineas.push(
      `| ${i + 1} | ${c.clase} | ${c.arquetipo} | ${pct(c.media)} | ${pct(c.min)} | ${pct(c.max)} | ${fmt(c.spread)} pp | ${c.nAlto}/${animas.length} | ${c.nBajo}/${animas.length} |`
    );
  });
  return lineas.join("\n");
}

const totalFights = filas.reduce((s, f) => s + f.fights, 0);
const resumen = [
  `- **CSV fuente:** \`balance_base_1_20_AP_AS.csv\` (${filas.length} filas = ${clases.length} clases × ${animas.length} ánimas).`,
  `- **Peleas por fila:** ${filas[0].fights.toLocaleString("es-ES")} (21 rivales × ${filas[0].nsims} sims/pareja). **Peleas totales:** ${totalFights.toLocaleString("es-ES")}.`,
  `- **Umbrales:** rota por arriba si winrate medio > ${UMBRAL_ALTO}%; rota por abajo si < ${UMBRAL_BAJO}%.`,
  `- **Spread por ánima:** máxima diferencia de winrate entre la mejor y la peor clase dentro del mismo nivel de Ánima.`,
].join("\n");

const seccionAlto = rotasArriba.length
  ? [
      "| # | Clase | WR medio | Rango (mín–máx) | Niveles >70% | Detalle por nivel |",
      "|---:|---|---:|---|---:|---|",
      ...rotasArriba.map((c, i) =>
        `| ${i + 1} | ${c.clase} | ${pct(c.media)} | ${pct(c.min)}–${pct(c.max)} | ${c.nAlto}/${animas.length} | ${nivelesQueCruzan(c, UMBRAL_ALTO, true)} |`
      ),
    ].join("\n")
  : `Ninguna clase supera el ${UMBRAL_ALTO}% de winrate medio.`;

const seccionBajo = rotasAbajo.length
  ? [
      "| # | Clase | WR medio | Rango (mín–máx) | Niveles <30% | Detalle por nivel |",
      "|---:|---|---:|---|---:|---|",
      ...rotasAbajo.map((c, i) =>
        `| ${i + 1} | ${c.clase} | ${pct(c.media)} | ${pct(c.min)}–${pct(c.max)} | ${c.nBajo}/${animas.length} | ${nivelesQueCruzan(c, UMBRAL_BAJO, false)} |`
      ),
    ].join("\n")
  : `Ninguna clase baja del ${UMBRAL_BAJO}% de winrate medio. La más débil es **${clases[clases.length - 1].clase}** con ${pct(clases[clases.length - 1].media)}.`;

const tablaSpread = [
  "| Ánima | Mejor clase | WR | Peor clase | WR | Spread | WR medio del nivel |",
  "|---:|---|---:|---|---:|---:|---:|",
  ...spreadAnima.map(s =>
    `| ${s.anima} | ${s.mejor.clase} | ${pct(s.mejor.winrate)} | ${s.peor.clase} | ${pct(s.peor.winrate)} | ${fmt(s.spread)} pp | ${pct(s.media)} |`
  ),
].join("\n");

const spreadMedio = spreadAnima.reduce((s, v) => s + v.spread, 0) / spreadAnima.length;
const spreadMin = spreadAnima.reduce((m, v) => (v.spread < m.spread ? v : m));
const spreadMax = spreadAnima.reduce((m, v) => (v.spread > m.spread ? v : m));

const md = `# Ranking de clases rotas · Arma 30/45/60 · AP/AS

**Run:** ${new Date().toISOString().slice(0, 10)} · 22 clases (21 canónicas + Tormenta) · Ánima 1–20 · 100 sims/pareja · sin habilidades.

${resumen}

## Top 3 global

| # | Clase | WR medio | Mejor nivel | Peor nivel |
|---:|---|---:|---|---|
${top3.map((c, i) => `| ${i + 1} | ${c.clase} | ${pct(c.media)} | ${pct(c.max)} (A${c.rows.find(r => r.winrate === c.max).anima}) | ${pct(c.min)} (A${c.rows.find(r => r.winrate === c.min).anima}) |`).join("\n")}

## Bottom 3 global

| # | Clase | WR medio | Mejor nivel | Peor nivel |
|---:|---|---:|---|---|
${bottom3.map((c, i) => `| ${i + 1} | ${c.clase} | ${pct(c.media)} | ${pct(c.max)} (A${c.rows.find(r => r.winrate === c.max).anima}) | ${pct(c.min)} (A${c.rows.find(r => r.winrate === c.min).anima}) |`).join("\n")}

## Rotas por arriba (WR medio > ${UMBRAL_ALTO}%)

${seccionAlto}

## Rotas por abajo (WR medio < ${UMBRAL_BAJO}%)

${seccionBajo}

## Spread por ánima

Spread medio: **${fmt(spreadMedio)} pp**. Mínimo: **${fmt(spreadMin.spread)} pp** en Ánima ${spreadMin.anima}. Máximo: **${fmt(spreadMax.spread)} pp** en Ánima ${spreadMax.anima}.

${tablaSpread}

## Ranking global completo

${tablaRanking()}

## Notas

- Winrate = victorias / peleas (incluye victorias por PS al alcanzar el límite de 40 ciclos); media global ponderada por igual entre los 20 niveles de Ánima.
- "Niveles >70%" y "Niveles <30%" cuentan filas clase-Ánima que cruzan el umbral, no clases distintas.
- El arma única suma componentes: básico 30, agravado 30+45=75, crítico 30+45+60=135 bruto antes de armadura; no son tres tiers separados.
- No se han modificado \`datos.js\` ni \`motor.js\`; el runner inyecta arma, armadura y stats en memoria.
`;

fs.writeFileSync(OUT, md, "utf8");
console.log(`OK ${OUT}`);
console.log(`Rotas arriba: ${rotasArriba.length} (${rotasArriba.map(c => c.clase).join(", ") || "ninguna"})`);
console.log(`Rotas abajo: ${rotasAbajo.length} (${rotasAbajo.map(c => c.clase).join(", ") || "ninguna"})`);
console.log(`Spread medio por ánima: ${fmt(spreadMedio)} pp`);
