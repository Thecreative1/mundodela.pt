// Mostra o que o teste de um guia responde a cada combinação, sem abrir o browser (03/12).
// Uso: node scripts/ver-teste.js melhor-prancha-de-cabelo
// Serve para rever as regras antes do build: a primeira regra que bate ganha (como em site/guia.js), e no fim
// diz que escolhas do guia nunca saem no teste. O build já falha se uma combinação ficar sem resposta.
const slug = process.argv[2];
if (!slug) { console.error("Uso: node scripts/ver-teste.js <slug do guia>"); process.exit(1); }
const a = require(`./data/artigos/${slug}.js`);
if (!a.quiz) { console.error(`${slug}: este guia não tem teste (quiz).`); process.exit(1); }
const [p, q] = a.quiz.perguntas;
const usados = new Set();
let falhas = 0;
for (const [x] of p.opcoes) {
  for (const [y] of q.opcoes) {
    const respostas = { [p.id]: x, [q.id]: y };
    const r = a.quiz.regras.find((r) => Object.entries(r.se).every(([k, v]) => respostas[k] === v));
    if (r) usados.add(r.produto); else falhas++;
    console.log(`${x} + ${y} → ${r ? r.produto : "SEM RESPOSTA"}`);
  }
}
const fora = a.escolhas.filter((s) => !usados.has(s));
console.log(`\n${p.opcoes.length * q.opcoes.length} combinações, ${a.quiz.regras.length} regras` +
  `; escolhas que nunca saem: ${fora.length ? fora.join(", ") : "nenhuma"}`);
if (falhas) process.exit(1);
