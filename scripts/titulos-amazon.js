#!/usr/bin/env node
/**
 * titulos-amazon.js — confirma os produtos do catálogo pela Creators API da Amazon, sem browser (08/12).
 *
 * Porquê: as ferramentas de browser do Claude deixaram de abrir a Amazon.es ("not allowed due to safety
 * restrictions"), e o nome de um produto só se confirma no título da página. A API devolve o título, a marca,
 * quem vende (a oferta em destaque) e a disponibilidade de cada ASIN, e as características da ficha.
 *
 * Só lê e escreve um relatório: não muda dados nem o site. Não pede preços (o site não os mostra) nem fotos.
 * O relatório vai para a consola e, no GitHub Actions, para o resumo do job (workflow "Títulos da Amazon").
 * O repositório é público, por isso o relatório também é: só tem títulos e vendedores, nada da conta.
 *
 * Credenciais: as mesmas do fotos-amazon.js (AMAZON_CREATORS_ID, AMAZON_CREATORS_SECRET; nunca em ficheiros).
 * Como só existem nos segredos do GitHub, corre-se pelo workflow:
 *   gh workflow run titulos-amazon.yml                                todos os produtos
 *   gh workflow run titulos-amazon.yml -f asins=B07PM79MSC            só estes (vírgula ou espaço)
 *   gh workflow run titulos-amazon.yml -f pesquisa="cosrx sun; anua"  procura candidatos
 *   … -f detalhes=true                                                junta as características da ficha
 *
 * Uso local (com as variáveis de ambiente):
 *   node scripts/titulos-amazon.js                    todos os produtos de scripts/data/produtos.js
 *   node scripts/titulos-amazon.js B07PM79MSC …       só estes ASINs (ou slugs do catálogo)
 *   node scripts/titulos-amazon.js --pesquisa "a; b"  procura na Amazon.es (Beleza), 10 resultados por pesquisa
 *   node scripts/titulos-amazon.js --detalhes …       junta as características da ficha (os pontos da página)
 *   node scripts/titulos-amazon.js --resposta <json>  não pede à API: lê uma resposta guardada (para testar)
 *   node scripts/titulos-amazon.js --guardar <json>   guarda também a resposta da API (fora do git)
 *   node scripts/titulos-amazon.js --alertas <md>     escreve no ficheiro só os produtos a rever (vazio = tudo bem):
 *                                                    fora da Amazon (ou da loja oficial, onde o guia o aceita),
 *                                                    sem stock, com 3 unidades ou menos, ou que a API não devolveu.
 *                                                    O workflow "Verificação semanal do catálogo" abre um aviso com ele.
 */
const fs = require("fs");
const CONFIG = require("../site.config.js");
const PRODUTOS = require("./data/produtos.js");

const args = process.argv.slice(2);
const opcao = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args.splice(i, 2)[1] || "" : ""; };
const bandeira = (nome) => { const i = args.indexOf(nome); return i >= 0 ? (args.splice(i, 1), true) : false; };
const RESPOSTA = opcao("--resposta");
const GUARDAR = opcao("--guardar");
const PESQUISA = opcao("--pesquisa");
const DETALHES = bandeira("--detalhes");
const ALERTAS = opcao("--alertas");
const pedidos = args.join(" ").split(/[\s,]+/).filter(Boolean);

const MARKETPLACE = "www.amazon.es";
const TOKEN_URLS = [...new Set([process.env.AMAZON_CREATORS_TOKEN_URL, "https://api.amazon.co.uk/auth/o2/token", "https://api.amazon.com/auth/o2/token", "https://api.amazon.co.jp/auth/o2/token"].filter(Boolean))];
const GET_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
const SEARCH_URL = "https://creatorsapi.amazon/catalog/v1/searchItems";
// Nomes como na Creators API (lowerCamelCase, como "images.primary.medium" no fotos-amazon.js).
const BASE = ["itemInfo.title", "itemInfo.byLineInfo"];
const OFERTAS = ["offersV2.listings.merchantInfo", "offersV2.listings.availability"];
const FEATURES = "itemInfo.features";
const BATCH = 10;
const DELAY_MS = 1200;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Aceita lowerCamelCase (documentado) e PascalCase (PA-API antiga), como o fotos-amazon.js.
const pick = (o, ...keys) => {
  if (!o) return undefined;
  for (const k of keys) if (o[k] !== undefined) return o[k];
  return undefined;
};
const texto = (o) => String(pick(o, "displayValue", "DisplayValue") ?? (typeof o === "string" ? o : "")).trim();
const resultado = (json) => pick(json, "itemsResult", "ItemsResult", "searchResult", "SearchResult");

const limpar = (v) => String(v || "").trim().replace(/^["']+|["']+$/g, "").trim();
async function getToken() {
  const id = limpar(process.env.AMAZON_CREATORS_ID);
  const secret = limpar(process.env.AMAZON_CREATORS_SECRET);
  if (!id || !secret) throw new Error("sem credenciais (AMAZON_CREATORS_ID e AMAZON_CREATORS_SECRET). Correr pelo workflow \"Títulos da Amazon\".");
  let ultimo = "";
  for (const url of TOKEN_URLS) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi::default" })
    });
    const t = await res.text();
    if (res.ok) { const token = (JSON.parse(t) || {}).access_token; if (token) return token; }
    ultimo = `${res.status}: ${t.slice(0, 200)}`; // a resposta de erro não tem credenciais
    if (res.status !== 400 && res.status !== 401) break;
  }
  throw new Error(`token recusado (${ultimo})`);
}

async function chamar(token, url, body) {
  for (let tentativa = 1; tentativa <= 4; tentativa++) {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "x-marketplace": MARKETPLACE },
      body: JSON.stringify(body)
    });
    const t = await res.text();
    if (res.status === 429 && tentativa < 4) { await sleep(DELAY_MS * tentativa * 3); continue; }
    let json = null;
    try { json = JSON.parse(t); } catch (e) { /* não é JSON */ }
    if (!res.ok && !(json && resultado(json))) throw new Error(`${url.split("/").pop()} ${res.status}: ${t.slice(0, 300)}`);
    return json || {};
  }
  throw new Error("Creators API: limite de pedidos (429) depois de 4 tentativas.");
}

// Pede um lote; se a API recusar os recursos das ofertas ou das características, segue sem eles.
const TECNICOS = ["itemInfo.productInfo", "itemInfo.technicalInfo", "browseNodeInfo.websiteSalesRank", "browseNodeInfo.browseNodes.salesRank"]; // com --detalhes: medidas, peso e dados técnicos
// Com --alertas pede só o ranking de vendas (sem as características, que enchiam o resumo).
const RANKING = DETALHES || Boolean(ALERTAS);
let recursos = [...BASE, ...OFERTAS, ...(DETALHES ? [FEATURES, ...TECNICOS] : RANKING ? TECNICOS.filter((r) => r.startsWith("browseNodeInfo")) : [])];
async function pedirLote(token, url, corpo) {
  for (;;) {
    try {
      return await chamar(token, url, { ...corpo, marketplace: MARKETPLACE, partnerTag: CONFIG.AMAZON_TAG, resources: recursos });
    } catch (e) {
      if (recursos.length === BASE.length || !/resource|offers|features|info/i.test(e.message)) throw e;
      const menos = recursos.some((r) => TECNICOS.includes(r)) ? recursos.filter((r) => !TECNICOS.includes(r)) : [...BASE];
      console.log(`Aviso: a API recusou recursos (${e.message.slice(0, 160)}); segue sem ${recursos.filter((r) => !menos.includes(r)).join(", ")}.`);
      recursos = menos;
    }
  }
}

async function pedir(asins) {
  const token = await getToken();
  const respostas = [];
  for (let i = 0; i < asins.length; i += BATCH) {
    if (i) await sleep(DELAY_MS);
    respostas.push(await pedirLote(token, GET_URL, { itemIds: asins.slice(i, i + BATCH), itemIdType: "ASIN" }));
  }
  return respostas;
}

async function procurar(termos) {
  const token = await getToken();
  const respostas = [];
  for (const [i, keywords] of termos.entries()) {
    if (i) await sleep(DELAY_MS);
    respostas.push(await pedirLote(token, SEARCH_URL, { keywords, searchIndex: "Beauty", itemCount: 10 }));
  }
  return respostas;
}

// Lugar no ranking de vendas: a categoria mais específica com lugar e o lugar geral na Amazon.es.
function ranking(info) {
  if (!info) return "";
  const lugar = (o) => pick(o, "salesRank", "SalesRank");
  const nos = (pick(info, "browseNodes", "BrowseNodes") || []).filter(lugar).sort((a, b) => lugar(a) - lugar(b));
  const geral = lugar(pick(info, "websiteSalesRank", "WebsiteSalesRank"));
  return [nos[0] && `${lugar(nos[0])}.º em ${pick(nos[0], "displayName", "DisplayName")}`, geral && `${geral}.º geral`].filter(Boolean).join("; ");
}

function ler(respostas) {
  const itens = {};
  const erros = [];
  for (const json of respostas) {
    for (const item of pick(resultado(json), "items", "Items") || []) {
      const asin = String(pick(item, "asin", "ASIN") || "").toUpperCase();
      const info = pick(item, "itemInfo", "ItemInfo");
      const byLine = pick(info, "byLineInfo", "ByLineInfo");
      const listing = (pick(pick(item, "offersV2", "OffersV2"), "listings", "Listings") || [])[0];
      itens[asin] = {
        titulo: texto(pick(info, "title", "Title")),
        marca: texto(pick(byLine, "brand", "Brand")) || texto(pick(byLine, "manufacturer", "Manufacturer")),
        vendedor: String(pick(pick(listing, "merchantInfo", "MerchantInfo"), "name", "Name") || ""),
        disponibilidade: String(pick(pick(listing, "availability", "Availability"), "message", "Message", "type", "Type") || ""),
        caracteristicas: (pick(pick(info, "features", "Features"), "displayValues", "DisplayValues") || []).map(String),
        vendas: ranking(pick(item, "browseNodeInfo", "BrowseNodeInfo")),
        tecnicos: [pick(info, "productInfo", "ProductInfo"), pick(info, "technicalInfo", "TechnicalInfo"), pick(item, "browseNodeInfo", "BrowseNodeInfo")].filter(Boolean).map((o) => JSON.stringify(o))
      };
    }
    for (const e of pick(json, "errors", "Errors") || []) erros.push(`${pick(e, "code", "Code") || "?"}: ${pick(e, "message", "Message") || ""}`);
  }
  return { itens, erros };
}

const celula = (v) => String(v || "—").replace(/\|/g, "\\|").replace(/\s+/g, " ");

function publicar(linhas, itens) {
  if (DETALHES) {
    linhas.push("", "### Características da ficha");
    for (const [a, it] of Object.entries(itens)) {
      if (it.caracteristicas.length || it.tecnicos.length) linhas.push("", `**${a}**: ${it.titulo.slice(0, 90)}`, ...it.caracteristicas.map((c) => `- ${c.replace(/\s+/g, " ")}`), ...it.tecnicos.map((t) => `- Dados técnicos: ${t.slice(0, 800)}`));
    }
  }
  const out = linhas.join("\n") + "\n";
  console.log(out);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out);
}

const lerRespostas = () => [JSON.parse(fs.readFileSync(RESPOSTA, "utf8"))].flat();

async function mainPesquisa(termos) {
  const respostas = RESPOSTA ? lerRespostas() : await procurar(termos);
  if (GUARDAR) fs.writeFileSync(GUARDAR, JSON.stringify(respostas, null, 2) + "\n");
  const noCatalogo = new Set(PRODUTOS.map((p) => p.asin));
  const linhas = [`## Pesquisa na Amazon.es (Creators API), ${new Date().toISOString().slice(0, 10)}`];
  const todos = {};
  respostas.forEach((json, i) => {
    const { itens, erros } = ler([json]);
    linhas.push("", `### «${termos[i] || "?"}»`, "", `| ASIN | Título | Marca | Vendido por | Disponibilidade |${RANKING ? " Vendas (lugar) |" : ""}`, `|---|---|---|---|---|${RANKING ? "---|" : ""}`);
    for (const [a, it] of Object.entries(itens)) {
      todos[a] = it;
      linhas.push(`| ${a}${noCatalogo.has(a) ? " (no catálogo)" : ""} | ${celula(it.titulo)} | ${celula(it.marca)} | ${celula(it.vendedor)} | ${celula(it.disponibilidade)} |${RANKING ? ` ${celula(it.vendas)} |` : ""}`);
    }
    if (!Object.keys(itens).length) linhas.push("| — | sem resultados | | | |");
    if (erros.length) linhas.push("", ...erros.map((e) => `- ${e}`));
  });
  publicar(linhas, todos);
}

async function main() {
  if (!CONFIG.AMAZON_TAG) throw new Error("AMAZON_TAG vazio em site.config.js.");
  if (PESQUISA) return mainPesquisa(PESQUISA.split(";").map((t) => t.trim()).filter(Boolean));
  const porAsin = new Map(PRODUTOS.map((p) => [p.asin, p]));
  const porSlug = new Map(PRODUTOS.map((p) => [p.slug, p]));
  const asins = pedidos.length
    ? pedidos.map((x) => (porSlug.get(x) ? porSlug.get(x).asin : x.toUpperCase()))
    : [...new Set(PRODUTOS.map((p) => p.asin))];
  const invalidos = asins.filter((a) => !/^[A-Z0-9]{10}$/.test(a));
  if (invalidos.length) throw new Error(`não são ASINs nem slugs do catálogo: ${invalidos.join(", ")}`);

  const respostas = RESPOSTA ? lerRespostas() : await pedir(asins);
  if (GUARDAR) fs.writeFileSync(GUARDAR, JSON.stringify(respostas, null, 2) + "\n");
  const { itens, erros } = ler(respostas);

  const linhas = [
    `## Títulos da Amazon.es (Creators API), ${new Date().toISOString().slice(0, 10)}`, "",
    `${Object.keys(itens).length} de ${asins.length} produtos devolvidos pela API.`, "",
    `| Produto (catálogo) | ASIN | Título na Amazon.es | Marca | Vendido por | Disponibilidade |${RANKING ? " Vendas (lugar) |" : ""}`,
    `|---|---|---|---|---|---|${RANKING ? "---|" : ""}`
  ];
  for (const asin of asins) {
    const p = porAsin.get(asin);
    const i = itens[asin] || {};
    linhas.push(`| ${celula(p ? `${p.nome} (${p.slug})` : "fora do catálogo")} | ${asin} | ${celula(i.titulo || (itens[asin] ? "" : "não devolvido"))} | ${celula(i.marca)} | ${celula(i.vendedor)} | ${celula(i.disponibilidade)} |${RANKING ? ` ${celula(i.vendas)} |` : ""}`);
  }
  const semResposta = asins.filter((a) => !itens[a]);
  if (semResposta.length) linhas.push("", `Sem resposta (ASIN inválido, sem stock ou fora do marketplace): ${semResposta.join(", ")}`);
  if (erros.length) linhas.push("", "Erros da API:", ...erros.map((e) => `- ${e}`));
  publicar(linhas, Object.fromEntries(asins.filter((a) => itens[a]).map((a) => [a, itens[a]])));
  if (ALERTAS) alertar(asins, itens, porAsin);
}

// Guias que aceitam a loja oficial da marca (lojasOficiais: true no artigo), além da própria Amazon.
function slugsLojaOficial() {
  const dir = __dirname + "/data/artigos";
  const slugs = new Set();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".js"))) {
    const a = require(`${dir}/${f}`);
    if (a.lojasOficiais) for (const s of a.escolhas || []) slugs.add(s);
  }
  return slugs;
}

// Escreve em ALERTAS os produtos a rever, um por linha (ficheiro vazio quando está tudo bem).
// Os que vendem pouco (mais de 100.º na categoria) vão para o resumo do job, sem abrir aviso.
function alertar(asins, itens, porAsin) {
  const oficiais = slugsLojaOficial();
  const so = (v) => String(v || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
  const problemas = [];
  const fracos = [];
  for (const asin of asins) {
    const p = porAsin.get(asin);
    const nome = p ? `${p.nome} (\`${p.slug}\`, ${asin})` : asin;
    const i = itens[asin];
    if (!i) { problemas.push(`- **${nome}**: a API não devolveu o produto (o ASIN pode ter mudado ou saído da Amazon.es).`); continue; }
    const motivos = [];
    const daAmazon = /^amazon$/i.test(i.vendedor.trim());
    const daMarca = p && oficiais.has(p.slug) && i.marca && so(i.vendedor).includes(so(i.marca));
    if (!i.vendedor) motivos.push("sem vendedor na oferta em destaque");
    else if (!daAmazon && !daMarca) motivos.push(`vendido por ${i.vendedor}`);
    const unidades = /s[óo]lo queda\(n\) (\d+)/i.exec(i.disponibilidade);
    if (!i.disponibilidade) motivos.push("a API não indica o stock");
    else if (unidades && +unidades[1] <= 3) motivos.push(`só ${unidades[1]} em stock`);
    else if (!/stock/i.test(i.disponibilidade) || /agotado|no disponible/i.test(i.disponibilidade)) motivos.push(`disponibilidade: ${i.disponibilidade.replace(/\.+$/, "")}`);
    if (motivos.length) problemas.push(`- **${nome}**: ${motivos.join("; ")}.`);
    const lugar = /^(\d+)\.º em/.exec(i.vendas || "");
    if (lugar && +lugar[1] > 100) fracos.push(`- ${nome}: ${i.vendas}`);
  }
  const data = new Date().toISOString().slice(0, 10);
  const corpo = problemas.length
    ? [`Verificação de ${data} pela Creators API: ${problemas.length} produto(s) a rever.`, "", ...problemas, "",
       "Para cada um: procurar uma ficha do mesmo produto vendida pela Amazon (`gh workflow run titulos-amazon.yml -f pesquisa=\"…\" -f detalhes=true`) e trocar o ASIN, ou escolher outro produto para o mesmo papel no guia."].join("\n") + "\n"
    : "";
  fs.writeFileSync(ALERTAS, corpo);
  const resumo = ["", "## Verificação", "", problemas.length ? `${problemas.length} produto(s) a rever:` : "Nenhum produto a rever.", ...problemas,
    ...(fracos.length ? ["", "Vendem pouco (mais de 100.º na categoria; não abre aviso):", ...fracos] : [])].join("\n") + "\n";
  console.log(resumo);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, resumo);
}

main().catch((e) => {
  console.error(`Erro: ${e.message}`);
  process.exit(1);
});
