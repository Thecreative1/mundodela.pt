#!/usr/bin/env node
/**
 * titulos-amazon.js — confirma os produtos do catálogo pela Creators API da Amazon, sem browser (08/12).
 *
 * Porquê: as ferramentas de browser do Claude deixaram de abrir a Amazon.es ("not allowed due to safety
 * restrictions"), e o nome de um produto só se confirma no título da página. A API devolve o título, a marca,
 * quem vende e a disponibilidade de cada ASIN.
 *
 * Só lê e escreve um relatório: não muda dados nem o site. Não pede preços (o site não os mostra) nem fotos.
 * O relatório vai para a consola e, no GitHub Actions, para o resumo do job (workflow "Títulos da Amazon").
 * O repositório é público, por isso o relatório também é: só tem títulos e vendedores, nada da conta.
 *
 * Credenciais: as mesmas do fotos-amazon.js (AMAZON_CREATORS_ID, AMAZON_CREATORS_SECRET; nunca em ficheiros).
 * Como só existem nos segredos do GitHub, corre-se pelo workflow:
 *   gh workflow run titulos-amazon.yml                      todos os produtos
 *   gh workflow run titulos-amazon.yml -f asins=B07PM79MSC  só estes (separados por vírgula ou espaço)
 *
 * Uso local (com as variáveis de ambiente):
 *   node scripts/titulos-amazon.js                    todos os produtos de scripts/data/produtos.js
 *   node scripts/titulos-amazon.js B07PM79MSC …       só estes ASINs (ou slugs do catálogo)
 *   node scripts/titulos-amazon.js --resposta <json>  não pede à API: lê uma resposta guardada (para testar)
 *   node scripts/titulos-amazon.js --guardar <json>   guarda também a resposta da API (fora do git)
 */
const fs = require("fs");
const CONFIG = require("../site.config.js");
const PRODUTOS = require("./data/produtos.js");

const args = process.argv.slice(2);
const opcao = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args.splice(i, 2)[1] || "" : ""; };
const RESPOSTA = opcao("--resposta");
const GUARDAR = opcao("--guardar");
const pedidos = args.join(" ").split(/[\s,]+/).filter(Boolean);

const MARKETPLACE = "www.amazon.es";
const TOKEN_URLS = [...new Set([process.env.AMAZON_CREATORS_TOKEN_URL, "https://api.amazon.co.uk/auth/o2/token", "https://api.amazon.com/auth/o2/token", "https://api.amazon.co.jp/auth/o2/token"].filter(Boolean))];
const API_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
// Nomes como na Creators API (lowerCamelCase, como "images.primary.medium" no fotos-amazon.js).
const RESOURCES = ["itemInfo.title", "itemInfo.byLineInfo", "offersV2.listings.merchantInfo", "offersV2.listings.availability"];
const SO_TITULO = ["itemInfo.title", "itemInfo.byLineInfo"];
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

async function getItems(token, asins, resources) {
  const body = { itemIds: asins, itemIdType: "ASIN", marketplace: MARKETPLACE, partnerTag: CONFIG.AMAZON_TAG, resources };
  for (let tentativa = 1; tentativa <= 4; tentativa++) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "x-marketplace": MARKETPLACE },
      body: JSON.stringify(body)
    });
    const t = await res.text();
    if (res.status === 429 && tentativa < 4) { await sleep(DELAY_MS * tentativa * 3); continue; }
    let json = null;
    try { json = JSON.parse(t); } catch (e) { /* não é JSON */ }
    if (!res.ok && !(json && pick(json, "itemsResult", "ItemsResult"))) throw new Error(`GetItems ${res.status}: ${t.slice(0, 300)}`);
    return json || {};
  }
  throw new Error("GetItems: limite de pedidos (429) depois de 4 tentativas.");
}

async function pedir(asins) {
  const token = await getToken();
  const respostas = [];
  let resources = RESOURCES;
  for (let i = 0; i < asins.length; i += BATCH) {
    if (i) await sleep(DELAY_MS);
    const lote = asins.slice(i, i + BATCH);
    try {
      respostas.push(await getItems(token, lote, resources));
    } catch (e) {
      // Se a API recusar os recursos das ofertas, segue só com o título e a marca.
      if (resources === SO_TITULO || !/resource|offers/i.test(e.message)) throw e;
      console.log(`Aviso: a API recusou os recursos das ofertas (${e.message.slice(0, 120)}); segue só com título e marca.`);
      resources = SO_TITULO;
      respostas.push(await getItems(token, lote, resources));
    }
  }
  return respostas;
}

function ler(respostas) {
  const itens = {};
  const erros = [];
  for (const json of respostas) {
    for (const item of pick(pick(json, "itemsResult", "ItemsResult"), "items", "Items") || []) {
      const asin = String(pick(item, "asin", "ASIN") || "").toUpperCase();
      const info = pick(item, "itemInfo", "ItemInfo");
      const byLine = pick(info, "byLineInfo", "ByLineInfo");
      const listing = (pick(pick(item, "offersV2", "OffersV2"), "listings", "Listings") || [])[0];
      itens[asin] = {
        titulo: texto(pick(info, "title", "Title")),
        marca: texto(pick(byLine, "brand", "Brand")) || texto(pick(byLine, "manufacturer", "Manufacturer")),
        vendedor: String(pick(pick(listing, "merchantInfo", "MerchantInfo"), "name", "Name") || ""),
        disponibilidade: String(pick(pick(listing, "availability", "Availability"), "message", "Message", "type", "Type") || "")
      };
    }
    for (const e of pick(json, "errors", "Errors") || []) erros.push(`${pick(e, "code", "Code") || "?"}: ${pick(e, "message", "Message") || ""}`);
  }
  return { itens, erros };
}

const celula = (v) => String(v || "—").replace(/\|/g, "\\|").replace(/\s+/g, " ");

async function main() {
  if (!CONFIG.AMAZON_TAG) throw new Error("AMAZON_TAG vazio em site.config.js.");
  const porAsin = new Map(PRODUTOS.map((p) => [p.asin, p]));
  const porSlug = new Map(PRODUTOS.map((p) => [p.slug, p]));
  const asins = pedidos.length
    ? pedidos.map((x) => (porSlug.get(x) ? porSlug.get(x).asin : x.toUpperCase()))
    : [...new Set(PRODUTOS.map((p) => p.asin))];
  const invalidos = asins.filter((a) => !/^[A-Z0-9]{10}$/.test(a));
  if (invalidos.length) throw new Error(`não são ASINs nem slugs do catálogo: ${invalidos.join(", ")}`);

  const respostas = RESPOSTA ? [JSON.parse(fs.readFileSync(RESPOSTA, "utf8"))].flat() : await pedir(asins);
  if (GUARDAR) fs.writeFileSync(GUARDAR, JSON.stringify(respostas, null, 2) + "\n");
  const { itens, erros } = ler(respostas);

  const linhas = [
    `## Títulos da Amazon.es (Creators API), ${new Date().toISOString().slice(0, 10)}`, "",
    `${Object.keys(itens).length} de ${asins.length} produtos devolvidos pela API.`, "",
    "| Produto (catálogo) | ASIN | Título na Amazon.es | Marca | Vendido por | Disponibilidade |",
    "|---|---|---|---|---|---|"
  ];
  for (const asin of asins) {
    const p = porAsin.get(asin);
    const i = itens[asin] || {};
    linhas.push(`| ${celula(p ? `${p.nome} (${p.slug})` : "fora do catálogo")} | ${asin} | ${celula(i.titulo || (itens[asin] ? "" : "não devolvido"))} | ${celula(i.marca)} | ${celula(i.vendedor)} | ${celula(i.disponibilidade)} |`);
  }
  const semResposta = asins.filter((a) => !itens[a]);
  if (semResposta.length) linhas.push("", `Sem resposta (ASIN inválido, sem stock ou fora do marketplace): ${semResposta.join(", ")}`);
  if (erros.length) linhas.push("", "Erros da API:", ...erros.map((e) => `- ${e}`));

  const out = linhas.join("\n") + "\n";
  console.log(out);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out);
}

main().catch((e) => {
  console.error(`Erro: ${e.message}`);
  process.exit(1);
});
