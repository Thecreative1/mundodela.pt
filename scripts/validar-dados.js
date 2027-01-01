#!/usr/bin/env node
// Valida scripts/data/cabeleireiros.js (corre no `npm test` antes do build). Falha com erros.
const H = require("./lib/horario-utils.js");
const DADOS = require("./data/cabeleireiros.js");
const { CIDADES, DIRETORIO } = require("./lib/diretorio.js");
// Slugs das cidades: a ficha e a página da cidade partilham a pasta do tipo ({pasta}/{slug}/ e {pasta}/{cidade}/).
const SLUGS_CIDADES = new Set(Object.values(CIDADES).map((c) => c.slug));

const erros = [];
const avisos = [];
const slugs = new Set();
const porCidade = {};
const km = (a, b) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

for (const c of DADOS) {
  const id = c.slug || c.nome || "(sem nome)";
  const e = (m) => erros.push(`${id}: ${m}`);
  if (!c.nome) e("sem nome");
  if (/barbe/i.test(c.nome || "")) e("parece barbearia — o diretório é só para mulheres (barbearias ficam fora)");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug || "")) e("slug inválido");
  if (slugs.has(c.slug)) e("slug repetido");
  if (SLUGS_CIDADES.has(c.slug)) e("slug igual ao de uma cidade — chocava com a página da cidade na mesma pasta");
  if (c.categorias !== undefined) {
    if (!Array.isArray(c.categorias) || !c.categorias.length) e("categorias tem de ser uma lista com pelo menos um tipo");
    else for (const k of c.categorias) if (!DIRETORIO[k]) e(`tipo "${k}" não existe em scripts/data/categorias.js`);
    if (Array.isArray(c.categorias) && new Set(c.categorias).size !== c.categorias.length) e("categorias com tipos repetidos");
  }
  slugs.add(c.slug);
  if (c.mostrar_no_mapa === false) continue;
  if (c.status !== "confirmado") e(`status "${c.status}" — só fichas confirmadas vão para o site`);
  const cidade = CIDADES[c.city];
  if (!cidade) e(`cidade "${c.city}" sem configuração em CIDADES (lib/diretorio.js)`);
  else if (!["Norte", "Centro", "Lisboa", "Alentejo", "Algarve", "Ilhas"].includes(cidade.regiao)) e(`cidade "${c.city}" sem região válida em CIDADES`);
  if (!/^\d{4}-\d{3}$/.test(c.codigo_postal || "")) e("código postal em falta ou inválido");
  else if (cidade && !cidade.cp.some((p) => c.codigo_postal.startsWith(p))) e(`CP ${c.codigo_postal} não é de ${c.city}`);
  if (!c.morada || !c.morada.endsWith(`${c.codigo_postal} ${c.city}`)) e(`a morada tem de acabar em "${c.codigo_postal} ${c.city}"`);
  if (!Array.isArray(c.coords) || c.coords.length !== 2) e("sem coords");
  else {
    const [la, lo] = c.coords;
    if (!Number.isFinite(la) || !Number.isFinite(lo)) e("coords inválidas");
    else if (cidade && km(c.coords, cidade.centro) > cidade.raioKm) e(`coords a ${km(c.coords, cidade.centro).toFixed(1)} km do centro de ${c.city}`);
  }
  if (c.telefone && !/^\+351 [29]\d{2} \d{3} \d{3}$/.test(c.telefone)) e(`telefone com formato inesperado: ${c.telefone}`);
  for (const k of ["website", "instagram", "facebook", "booking"]) if (c[k] && !/^https?:\/\//.test(c[k])) e(`${k} não é um link`);
  for (const k of ["website", "instagram", "facebook", "booking"]) if (/[^\/\s]@[^\/\s]+\.[a-z]/i.test(c[k] || "")) e(`${k} tem um email no endereço, que ficaria à vista na página: ${c[k]}`);
  if (c.whatsapp && !/^https:\/\/wa\.me\/351[29]\d{8}$/.test(c.whatsapp)) e("WhatsApp sem ligação direta para um número português");
  if (c.instagram && !/instagram\.com\//.test(c.instagram)) e("instagram não aponta para instagram.com");
  // Apresentação enviada pelo salão (12/12), opcional.
  if (c.apresentacao != null && (typeof c.apresentacao !== "string" || !c.apresentacao.trim() || c.apresentacao.length > 400)) e("apresentacao tem de ser um texto até 400 caracteres");
  if (c.servicos != null && (!Array.isArray(c.servicos) || !c.servicos.length || c.servicos.some((s) => typeof s !== "string" || !s.trim()))) e("servicos tem de ser uma lista de textos");
  if (c.facebook && !/facebook\.com\//.test(c.facebook)) e("facebook não aponta para facebook.com");
  // Salões confirmados sem o Google Maps (pedido do utilizador a 01/12: salões só com redes sociais):
  // `confirmada_em` diz onde ("Instagram", "Facebook" ou "site"); essa página tem de estar na ficha e em `fontes`.
  if (c.sem_maps) {
    const onde = { Instagram: "instagram", Facebook: "facebook", site: "website" }[c.confirmada_em];
    if (!onde) e('sem_maps: confirmada_em tem de ser "Instagram", "Facebook" ou "site"');
    else {
      if (!c[onde]) e(`sem_maps: confirmada em ${c.confirmada_em}, mas a ficha não tem o link (${onde})`);
      if (!(c.fontes || []).some((f) => f.toLowerCase().includes(c.confirmada_em.toLowerCase()))) e(`sem_maps: falta "${c.confirmada_em}" (com a data) em fontes`);
    }
  }
  if (c.horario && !H.parsePt(c.horario)) e(`horário que o build não percebe: "${c.horario}"`);
  if (c.horario && !(c.horario_fonte && c.horario_fonte.nome && c.horario_fonte.data)) e("horário sem horario_fonte (nome e data)");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.ultima_validacao || "")) e("ultima_validacao em falta");
  porCidade[c.city] = (porCidade[c.city] || 0) + 1;
}
for (const [cidade, n] of Object.entries(porCidade)) {
  if (n < 3) avisos.push(`${cidade}: só ${n} ficha(s) — a página da cidade não é criada (mínimo 3)`);
}
for (const a of avisos) console.log("aviso  " + a);
for (const x of erros) console.log("ERRO   " + x);
console.log(`${DADOS.length} fichas · ${Object.entries(porCidade).map(([c, n]) => `${c} ${n}`).join(" · ")} · ${erros.length} erro(s)`);
process.exit(erros.length ? 1 : 0);
