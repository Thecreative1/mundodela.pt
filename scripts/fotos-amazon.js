#!/usr/bin/env node
/**
 * fotos-amazon.js — fotos dos produtos pela Creators API da Amazon, só na publicação (02/12).
 *
 * Regras da Amazon (Associates Program IP License e páginas da Creators API, lidas a 02/12):
 *  - as fotos só podem vir da API e mostram-se a partir do endereço da Amazon (m.media-amazon.com):
 *    nunca descarregar nem guardar o ficheiro no site (o site dos homens fez isso e está marcado como risco);
 *  - o endereço só pode ser guardado até 24 horas: o workflow de publicação volta a correr quando passam 4 horas;
 *  - cada foto leva à página do produto na Amazon; pode mudar de tamanho, mas não de proporção (sem cortes).
 *
 * Como funciona: o build deixa no HTML um comentário <!--foto-amazon:ASIN:tipo--> no lugar de cada foto
 * (scripts/lib/amazon.js). Este script pede à API as fotos desses ASINs e troca os comentários pelas fotos
 * no site/ que vai ser publicado (no GitHub Actions). O commit nunca leva endereços de fotos: o check.js
 * falha se levar. Sem credenciais, sem acesso ou com a API em baixo: avisa, deixa os comentários e o site
 * sai só com texto, como antes. Nunca faz falhar a publicação.
 *
 * Credenciais (nunca em ficheiros, o repositório é público): variáveis de ambiente
 *   AMAZON_CREATORS_ID, AMAZON_CREATORS_SECRET   (segredos do GitHub com o mesmo nome)
 *   AMAZON_CREATORS_TOKEN_URL                    opcional; por omissão o europeu, depois os outros
 * O acesso à API é da conta de Afiliados (a do tracking ID mundodela-21, a mesma dos homens) e cai se a conta
 * descer de 10 vendas em 30 dias. Pedidos: 57 produtos = 6 pedidos por publicação.
 *
 * Uso:
 *   node scripts/fotos-amazon.js                      pede à API e põe as fotos em site/
 *   node scripts/fotos-amazon.js --site <pasta>       noutra pasta (ex.: uma cópia do site para testar)
 *   node scripts/fotos-amazon.js --mapa <ficheiro>    não pede à API: usa um mapa ASIN → foto já feito
 *   node scripts/fotos-amazon.js --teste              com --mapa: aceita fotos locais (/caminho), para testes
 *   node scripts/fotos-amazon.js --guardar <ficheiro> guarda também o mapa pedido (para depurar; fora do git)
 */
const fs = require("fs");
const path = require("path");
const CONFIG = require("../site.config.js");
const { amazonUrl, AMAZON_REL, marcaFotoRe } = require("./lib/amazon.js");

const args = process.argv.slice(2);
const arg = (nome) => (args.includes(nome) ? args[args.indexOf(nome) + 1] || "" : "");
const SITE = path.resolve(arg("--site") || path.join(__dirname, "..", "site"));
const MAPA = arg("--mapa");
const GUARDAR = arg("--guardar");
const TESTE = args.includes("--teste");

const MARKETPLACE = "www.amazon.es";
const TOKEN_URLS = [...new Set([process.env.AMAZON_CREATORS_TOKEN_URL, "https://api.amazon.co.uk/auth/o2/token", "https://api.amazon.com/auth/o2/token", "https://api.amazon.co.jp/auth/o2/token"].filter(Boolean))];
const API_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
const RESOURCES = ["images.primary.medium", "images.primary.large"];
const BATCH = 10;
const DELAY_MS = 1200;
// Só endereços de fotos da Amazon entram no HTML (e nunca com aspas ou espaços).
const URL_FOTO = /^https:\/\/m\.media-amazon\.com\/images\/I\/[A-Za-z0-9._%+,-]+\.(?:jpg|jpeg|png|webp)$/i;
const URL_TESTE = /^\/[A-Za-z0-9._\/-]+$/;
// Largura da foto no ecrã, por tipo de cartão (CSS: "escolha" em revista.css, desde 03/12; os outros em mulher.css).
const TAMANHOS = { escolha: "(max-width: 699px) 70vw, 300px", teste: "(max-width: 560px) 88px, 160px", loja: "(max-width: 560px) 80vw, (max-width: 900px) 45vw, 300px" };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const resumo = [];
function fim(linhas) {
  resumo.push(...linhas);
  const texto = ["## Fotos dos produtos (Creators API)", "", ...resumo, ""].join("\n");
  console.log("\n" + resumo.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto + "\n");
  process.exit(0);
}
// Qualquer problema com a API: o site sai sem fotos (os comentários ficam e não se veem).
const semFotos = (motivo) => fim([`⚠ ${motivo}`, "", "O site foi publicado sem fotos (cartões só com texto, como antes)."]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

// Aceita lowerCamelCase (documentado) e PascalCase (PA-API antiga), por precaução.
const pick = (o, ...keys) => {
  if (!o) return undefined;
  for (const k of keys) if (o[k] !== undefined) return o[k];
  return undefined;
};
const inteiro = (v) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : 0);
function imagem(o) {
  const url = String(pick(o, "url", "URL") || "");
  const width = inteiro(pick(o, "width", "Width"));
  const height = inteiro(pick(o, "height", "Height"));
  return url && width && height ? { url, width, height } : null;
}

// Para perceber um "invalid_client" sem nunca escrever o segredo: fim do ID (o ID não é secreto, aparece na
// página da Creators API), tamanhos e se o formato é o esperado (como no script dos homens).
function descreverCredencial(id, secret) {
  console.log(`ID: termina em …${id.slice(-6)}, ${id.length} caracteres, começa por "amzn1.application-oa2-client.": ${id.startsWith("amzn1.application-oa2-client.") ? "sim" : "não"}`);
  console.log(`Segredo: ${secret.length} caracteres, começa por "amzn1.oa2-cs.v1.": ${secret.startsWith("amzn1.oa2-cs.v1.") ? "sim" : "não"}, espaços no meio: ${/\s/.test(secret) ? "sim" : "não"}`);
}

async function getToken() {
  const id = String(process.env.AMAZON_CREATORS_ID || "").trim().replace(/^["']+|["']+$/g, "").trim();
  const secret = String(process.env.AMAZON_CREATORS_SECRET || "").trim().replace(/^["']+|["']+$/g, "").trim();
  if (!id || !secret) return null;
  descreverCredencial(id, secret);
  let ultimo = "";
  for (const url of TOKEN_URLS) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi::default" })
    });
    const text = await res.text();
    if (res.ok) {
      const token = (JSON.parse(text) || {}).access_token;
      if (token) return token;
    }
    // Nunca escrever o pedido (tem o segredo); a resposta de erro do LwA não tem credenciais.
    ultimo = `${res.status}: ${text.slice(0, 200)}`;
    if (res.status !== 400 && res.status !== 401) break;
  }
  throw new Error(`token recusado (${ultimo}). Normal nas primeiras ~48 horas de uma credencial nova; se continuar, ver se a conta ainda tem 10 vendas nos últimos 30 dias.`);
}

async function getItems(token, asins) {
  const body = { itemIds: asins, itemIdType: "ASIN", marketplace: MARKETPLACE, partnerTag: CONFIG.AMAZON_TAG, resources: RESOURCES };
  for (let tentativa = 1; tentativa <= 4; tentativa++) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "x-marketplace": MARKETPLACE },
      body: JSON.stringify(body)
    });
    const text = await res.text();
    if (res.status === 429 && tentativa < 4) { await sleep(DELAY_MS * tentativa * 3); continue; }
    let json = null;
    try { json = JSON.parse(text); } catch (e) { /* não é JSON */ }
    if (!res.ok && !(json && pick(json, "itemsResult", "ItemsResult"))) throw new Error(`GetItems ${res.status}: ${text.slice(0, 300)}`);
    return json || {};
  }
  throw new Error("GetItems: limite de pedidos (429) depois de 4 tentativas.");
}

async function pedirFotos(asins) {
  const token = await getToken();
  if (!token) return null;
  const mapa = {};
  for (let i = 0; i < asins.length; i += BATCH) {
    if (i) await sleep(DELAY_MS);
    const json = await getItems(token, asins.slice(i, i + BATCH));
    const itens = pick(pick(json, "itemsResult", "ItemsResult"), "items", "Items") || [];
    for (const item of itens) {
      const asin = String(pick(item, "asin", "ASIN") || "").toUpperCase();
      const primary = pick(pick(item, "images", "Images"), "primary", "Primary");
      const medium = imagem(pick(primary, "medium", "Medium"));
      const large = imagem(pick(primary, "large", "Large"));
      if (asin && (medium || large)) mapa[asin] = { medium, large };
    }
  }
  return mapa;
}

function fotoHtml(asin, tipo, f) {
  const grande = f.large || f.medium;
  const srcset = f.medium && f.large && f.medium.width < f.large.width
    ? ` srcset="${f.medium.url} ${f.medium.width}w, ${f.large.url} ${f.large.width}w" sizes="${TAMANHOS[tipo] || "200px"}"`
    : "";
  // A foto repete o botão "Ver preço na Amazon.es" do mesmo cartão: fora da ordem do teclado e dos leitores de ecrã.
  return `<a class="m-foto m-foto--${tipo}" href="${amazonUrl(asin)}" ${AMAZON_REL} data-oc-click="foto" tabindex="-1" aria-hidden="true">`
    + `<img src="${grande.url}"${srcset} width="${grande.width}" height="${grande.height}" alt="" loading="lazy" decoding="async" /></a>`;
}

async function main() {
  const paginas = walk(SITE).filter((f) => f.endsWith(".html"));
  const html = new Map(paginas.map((f) => [f, fs.readFileSync(f, "utf8")]));
  const asins = new Set();
  for (const h of html.values()) for (const m of h.matchAll(marcaFotoRe())) asins.add(m[1]);
  if (!asins.size) fim(["Nenhum lugar de foto no site (o build não deixou comentários foto-amazon)."]);
  console.log(`${asins.size} produtos com lugar de foto em ${SITE}`);

  let mapa;
  if (MAPA) {
    mapa = JSON.parse(fs.readFileSync(MAPA, "utf8"));
  } else {
    if (!CONFIG.AMAZON_TAG) semFotos("AMAZON_TAG vazio em site.config.js.");
    try {
      mapa = await pedirFotos([...asins]);
    } catch (e) {
      semFotos(`Creators API: ${e.message}`);
    }
    if (!mapa) semFotos("Sem credenciais da Creators API (segredos AMAZON_CREATORS_ID e AMAZON_CREATORS_SECRET).");
    if (GUARDAR) fs.writeFileSync(GUARDAR, JSON.stringify(mapa, null, 2) + "\n");
  }

  // Só fotos com endereço da Amazon (ou locais, em teste) e medidas certas.
  const valida = (img) => !!img && (URL_FOTO.test(img.url) || (TESTE && MAPA && URL_TESTE.test(img.url))) && inteiro(img.width) && inteiro(img.height);
  const fotos = {};
  for (const [asin, f] of Object.entries(mapa || {})) {
    const medium = valida(f.medium) ? f.medium : null;
    const large = valida(f.large) ? f.large : null;
    if (medium || large) fotos[asin] = { medium, large };
  }

  let postas = 0;
  let mudadas = 0;
  for (const [f, h] of html) {
    const novo = h.replace(marcaFotoRe(), (m, asin, tipo) => (fotos[asin] ? (postas++, fotoHtml(asin, tipo, fotos[asin])) : m));
    if (novo !== h) { fs.writeFileSync(f, novo); mudadas++; }
  }
  const semFoto = [...asins].filter((a) => !fotos[a]);
  if (!Object.keys(fotos).length) semFotos("a API não devolveu nenhuma foto válida.");
  fim([
    `${postas} fotos em ${mudadas} páginas (${asins.size - semFoto.length} de ${asins.size} produtos)${MAPA ? `, a partir de ${path.basename(MAPA)}` : ", pedidas agora à Creators API"}.`,
    ...(semFoto.length ? ["", `Sem foto (o cartão fica só com texto): ${semFoto.join(", ")}`] : [])
  ]);
}

main().catch((e) => {
  // Erro de programação: mostra-o, mas não impede a publicação do site sem fotos.
  console.error(e);
  semFotos(`erro no script: ${e.message}`);
});
