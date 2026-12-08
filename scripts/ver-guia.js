// node scripts/ver-guia.js <slug>
// Imprime um guia da revista em texto simples, para o rever frase a frase contra as fichas (05/12):
// entrada, secções, FAQ, os cartões de cada escolha (papel, porque, compra/evita, factos) e o teste.
// Só lê os dados; não muda nada e não vai para o site.
const slug = process.argv[2];
if (!slug) { console.error("Uso: node scripts/ver-guia.js <slug>  (ex.: melhor-secador-de-cabelo)"); process.exit(1); }
const a = require(`./data/artigos/${slug}.js`);
const P = require("./data/produtos.js");
const t = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1").replace(/\s+/g, " ").trim();

console.log(`# ${a.titulo}\n\nENTRADA: ${t(a.lead)}`);
for (const s of a.seccoes) console.log(`\n## ${s.titulo}\n${t(s.html)}`);
console.log("\n## Perguntas frequentes");
for (const [q, r] of a.faq) console.log(`- ${q} → ${t(r)}`);
console.log("\n## Escolhas (cartões e fichas)");
// Guias editoriais (Estilo das Estrelas) não têm escolhas: os produtos vêm das secções.
for (const s of a.escolhas || [...new Set(a.seccoes.map((x) => x.produto).filter(Boolean))]) {
  const p = P.find((x) => x.slug === s);
  console.log(`\n### ${p.nome} (${s}, ${p.asin})\nPAPEL: ${p.papel}\nPORQUE: ${t(p.porque)}\nCOMPRA SE: ${t(p.compraSe)}\nEVITA SE: ${t(p.evitaSe)}`);
  for (const [k, v] of p.factos) console.log(`  · ${k}: ${v}`);
}
if (a.quiz) {
  console.log("\n## Teste");
  for (const r of a.quiz.regras) console.log(`- ${JSON.stringify(r.se)} → ${r.produto}: ${t(r.porque)}`);
}
