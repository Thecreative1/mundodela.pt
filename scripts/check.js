#!/usr/bin/env node
// Verificações do site (corre no `npm test`). Falha (exit 1) com erros; avisos só informam.
//  - links e recursos internos existem;
//  - nenhum link/referência ao site dos homens (ondecortar.pt) nem ao tracking ID deles;
//  - GoatCounter igual ao site.config.js e nunca "ondecortar";
//  - páginas com links Amazon têm a frase de afiliado, rel sponsored e o tag próprio;
//  - sem Google Fonts; canonical no domínio deste site;
//  - nenhuma menção ao OndeCortar nos ficheiros publicados (marca antiga) e email de contacto ativo antes de publicar;
//  - fotos da Amazon (02/12): nunca no commit; na publicação, só pelo endereço da Amazon e dentro de um link para o produto;
//  - linguagem (13/12, UX_WRITING_GUIDELINES.md): sem termos técnicos nem expressões banidas, e «no Porto», «na Guarda».
const fs = require("fs");
const path = require("path");
const CONFIG = require("../site.config.js");
const EM_LEITURA = require("./data/em-leitura.js");
const { CIDADES } = require("./lib/diretorio.js");

// --site <pasta>: verificar outra pasta (ex.: uma cópia com fotos de teste).
const SITE = process.argv.includes("--site") ? path.resolve(process.argv[process.argv.indexOf("--site") + 1]) : path.join(__dirname, "..", "site");
// --publicar: o que só é aceitável antes do lançamento (GoatCounter, tracking ID) passa a erro.
const PUBLICAR = process.argv.includes("--publicar");
// --fotos-amazon: o site já com as fotos da Creators API (publicação, depois de scripts/fotos-amazon.js).
const COM_FOTOS = process.argv.includes("--fotos-amazon");
const AMAZON_IMG = /m\.media-amazon\.com|images-amazon\.com/;
const errors = [];
const warnings = [];
const blocking = (msg) => (PUBLICAR ? errors : warnings).push("BLOQUEIA PUBLICAÇÃO: " + msg);
const rel = (f) => path.relative(SITE, f).replace(/\\/g, "/");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
const files = walk(SITE);
const html = files.filter((f) => f.endsWith(".html"));

// ── GoatCounter ─────────────────────────────────────────────
const analytics = fs.readFileSync(path.join(SITE, "oc-analytics.js"), "utf8");
const gc = (analytics.match(/var GOATCOUNTER_CODE = "([^"]*)"/) || [])[1];
if (gc === undefined) errors.push("oc-analytics.js: GOATCOUNTER_CODE não encontrado");
else {
  if (gc !== CONFIG.GOATCOUNTER_CODE) errors.push(`oc-analytics.js: GOATCOUNTER_CODE "${gc}" ≠ site.config.js "${CONFIG.GOATCOUNTER_CODE}"`);
  if (gc === "ondecortar") errors.push('oc-analytics.js: GOATCOUNTER_CODE "ondecortar" é o site dos homens');
  if (!gc) blocking("GoatCounter desligado (GOATCOUNTER_CODE vazio) — criar site próprio no GoatCounter");
}
if (!CONFIG.AMAZON_TAG) blocking("AMAZON_TAG vazio em site.config.js — criar tracking ID próprio na Amazon (os links saem sem tag)");
if (CONFIG.AMAZON_TAG === "ondecortar27-21") errors.push("AMAZON_TAG é o tracking ID dos homens");
// Forma de contacto (10/12): basta o formulário do Formspree (FORMSPREE_ID) ou a caixa de email (EMAIL_ATIVO).
if (!CONFIG.EMAIL_ATIVO && !CONFIG.FORMSPREE_ID) blocking(`sem forma de contacto: nem formulário (FORMSPREE_ID) nem email ${CONFIG.EMAIL} (EMAIL_ATIVO) em site.config.js`);
if (CONFIG.FORMSPREE_ID && !/^[a-z0-9]{8}$/i.test(CONFIG.FORMSPREE_ID)) errors.push(`FORMSPREE_ID "${CONFIG.FORMSPREE_ID}" não parece um ID do Formspree (8 letras e números)`);
// Sem caixa, o endereço não pode aparecer no site (01/12: estava em 129 ficheiros e os emails voltavam para trás).
if (!CONFIG.EMAIL_ATIVO) {
  for (const f of files.filter((f) => /\.(html|txt|xml|json)$/.test(f))) {
    if (fs.readFileSync(f, "utf8").includes(CONFIG.EMAIL)) errors.push(`${rel(f)}: mostra ${CONFIG.EMAIL}, que ainda não existe (EMAIL_ATIVO false)`);
  }
}

// ── Marca: o site é o Mundo Dela, nada do OndeCortar nos ficheiros publicados (texto, imagens, nomes) ──
for (const f of files) {
  if (/ondecortar/i.test(rel(f))) { errors.push(`${rel(f)}: ficheiro com o nome do OndeCortar`); continue; }
  if (!/.(html|css|js|xml|txt|json|webmanifest)$/.test(f)) continue;
  const texto = fs.readFileSync(f, "utf8");
  if (/ondecortar/i.test(texto)) errors.push(`${rel(f)}: menciona o OndeCortar (marca antiga ou site dos homens)`);
  // Endereços de fotos da Amazon só nas páginas, e só na publicação (o endereço vale 24 horas).
  if (!f.endsWith(".html") && AMAZON_IMG.test(texto)) errors.push(`${rel(f)}: endereço de foto da Amazon fora das páginas (só se mostra pela Creators API, até 24 horas)`);
}

const MENS = /https?:\/\/(www\.)?ondecortar\.pt(\/|["'\s<])/i;
const noindex = [];
const ids = {}; // página → ids que tem
const idsDe = (f) => ids[f] || (ids[f] = new Set([...fs.readFileSync(f, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

// ── Linguagem (UX_WRITING_GUIDELINES.md) ────────────────────
// Texto que a pessoa lê ou ouve: o da página, os atributos com texto e o que o Google mostra. A Privacidade nomeia
// fornecedores por obrigação legal; os guias em leitura não mudam até ao dia marcado em em-leitura.js.
const TECNICO = /(?<![\p{L}])(formspree|goatcounter|leaflet|cloudflare|cdnjs|github|google trends|openai|javascript|html|css|json|api|browser|servidor|framework|base de dados|compressão jpeg|mosaicos)(?![\p{L}])/iu;
const BANIDO = /(?<![\p{L}])(recebemos o salão|enviar o salão|não deu para|ocorreu um erro|algo correu mal|é grátis|sérums|revêem|(?:ver|vê a|esta|cada) ficha(?! técnica))(?![\p{L}])/iu;
// Fora da revista e da loja (onde há fichas técnicas de produtos), um salão tem uma página, não uma ficha.
const FICHA = /(?<![\p{L}])fichas?(?! técnicas?)(?![\p{L}])/iu;
// Cidades que levam artigo: «no Porto», «na Guarda», «nas Caldas da Rainha». A forma certa está em CIDADES (campo `em`).
const COM_ARTIGO = Object.keys(CIDADES).filter((n) => !CIDADES[n].em.startsWith("em "));
const SEM_ARTIGO = new RegExp(`(?<![\\p{L}])(?:em|de|por) (?:${COM_ARTIGO.join("|")})(?![\\p{L}])`, "u");
function textoPublico(h) {
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const semScripts = h.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g, " ");
  const atributos = [...semScripts.matchAll(/\s(?:aria-label|placeholder|title|alt|content|data-falta|data-invalido|data-enviada|data-falhou)="([^"]*)"/g)].map((m) => m[1]);
  return [semScripts.replace(/<[^>]+>/g, " "), ...atributos, ...ld].join(" | ").replace(/https?:\/\/[^\s"|]+/g, " ").replace(/\s+/g, " ");
}
for (const [cidade, d] of Object.entries(CIDADES)) {
  if (!/^(em|no|na|nos|nas) /.test(d.em || "")) errors.push(`diretorio.js: ${cidade} sem o campo "em" ("em Braga", "no Porto", "na Guarda")`);
}

for (const f of html) {
  const h = fs.readFileSync(f, "utf8");
  const name = rel(f);

  if (MENS.test(h)) errors.push(`${name}: referência ao site dos homens (ondecortar.pt) — só com autorização`);
  if (/ondecortar27-21/.test(h)) errors.push(`${name}: tracking ID dos homens`);
  if (/fonts\.(googleapis|gstatic)\.com/.test(h)) errors.push(`${name}: Google Fonts (usar fontes locais)`);

  const canonical = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canonical) errors.push(`${name}: sem canonical`);
  else if (!canonical.startsWith(CONFIG.SITE_URL)) errors.push(`${name}: canonical fora de ${CONFIG.SITE_URL}: ${canonical}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(h)) noindex.push(name);

  if (!EM_LEITURA.some((s) => name === `revista/${s}/index.html`)) {
    const texto = textoPublico(h);
    const regras = [[BANIDO, "expressão a evitar"], [SEM_ARTIGO, "cidade sem artigo"]];
    if (name !== "privacidade/index.html") regras.push([TECNICO, "termo técnico ou fornecedor"]);
    if (!/^(revista|loja|autoras)\//.test(name)) regras.push([FICHA, "«ficha» em vez de «página do salão»"]);
    for (const [regra, porque] of regras) {
      const m = texto.match(regra);
      if (m) errors.push(`${name}: ${porque} «${m[0]}» em «…${texto.slice(Math.max(0, m.index - 30), m.index + 50)}…» (UX_WRITING_GUIDELINES.md)`);
    }
  }

  // Amazon
  const amazonLinks = [...h.matchAll(/<a\b[^>]*href="(https?:\/\/(?:www\.)?amazon\.[a-z.]+\/[^"]*)"[^>]*>/gi)];
  if (amazonLinks.length) {
    if (!/Como Afiliad[ao] da Amazon/.test(h)) errors.push(`${name}: links Amazon sem a frase "Como Afiliado da Amazon…"`);
    for (const [tag, href] of amazonLinks) {
      if (!/rel="[^"]*sponsored/.test(tag)) errors.push(`${name}: link Amazon sem rel="sponsored": ${href.slice(0, 70)}`);
      const t = (href.match(/[?&]tag=([^&"]+)/) || [])[1];
      // Sem tag configurado, os links saem sem tag: já está no aviso "BLOQUEIA PUBLICAÇÃO".
      if (CONFIG.AMAZON_TAG ? t !== CONFIG.AMAZON_TAG : !!t) errors.push(`${name}: link Amazon com tag "${t || "nenhum"}" (esperado "${CONFIG.AMAZON_TAG || "nenhum até haver tracking ID"}")`);
    }
  }

  // Fotos da Amazon (02/12): o commit só tem o lugar delas (<!--foto-amazon:…-->); scripts/fotos-amazon.js põe-nas
  // na publicação. Cada uma tem de estar dentro de um link para o produto e vir do endereço da Amazon.
  if (AMAZON_IMG.test(h)) {
    if (!COM_FOTOS) errors.push(`${name}: endereço de foto da Amazon no HTML do commit (as fotos só entram na publicação, com scripts/fotos-amazon.js; correr npm run build)`);
    const fotos = [...h.matchAll(/<img\b[^>]*>/g)].filter(([img]) => AMAZON_IMG.test(img)).length;
    const ligadas = [...h.matchAll(/<a\b[^>]*href="https:\/\/www\.amazon\.es\/dp\/[A-Z0-9]{10}[^"]*"[^>]*><img\b[^>]*src="https:\/\/m\.media-amazon\.com\/images\/I\/[^"]+"[^>]*><\/a>/g)].length;
    const usos = (h.match(/m\.media-amazon\.com|images-amazon\.com/g) || []).length;
    const nosImg = [...h.matchAll(/<img\b[^>]*>/g)].map(([img]) => (img.match(/m\.media-amazon\.com|images-amazon\.com/g) || []).length).reduce((a, b) => a + b, 0);
    if (fotos !== ligadas) errors.push(`${name}: ${fotos - ligadas} foto(s) da Amazon sem link para o produto ou fora de m.media-amazon.com`);
    if (usos !== nosImg) errors.push(`${name}: endereço de foto da Amazon fora de uma <img> (og:image, CSS, JSON-LD…)`);
  }

  // FAQPage = as mesmas perguntas visíveis, pela mesma ordem. As perguntas são <summary> sem atributos; os outros
  // <details> (ex.: "Ficha técnica" dos cartões, 02/12) levam classe no <summary> e ficam fora da conta.
  const faqLd = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => { try { return JSON.parse(m[1]); } catch (e) { errors.push(`${name}: JSON-LD inválido`); return null; } })
    .find((o) => o && o["@type"] === "FAQPage");
  if (faqLd) {
    const visiveis = [...h.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((m) => m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim());
    const schema = faqLd.mainEntity.map((q) => q.name);
    if (JSON.stringify(visiveis) !== JSON.stringify(schema)) errors.push(`${name}: perguntas do FAQPage ≠ perguntas visíveis`);
  }

  // Links e recursos internos
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/.test(u)) continue;
    u = u.split("#")[0].split("?")[0];
    if (!u) continue;
    let target = u.startsWith("/") ? path.join(SITE, u) : path.join(path.dirname(f), u);
    if (u.endsWith("/")) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) errors.push(`${name}: link interno partido → ${m[1]}`);
  }

  // Âncoras (30/12): o botão do guia de prendas apontava para uma secção que saiu da loja a 25/12.
  for (const [, u] of h.matchAll(/<a\b[^>]*\shref="([^"]*#[^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    const [caminho, id] = u.split("#");
    const limpo = caminho.split("?")[0];
    let alvo = !limpo ? f : limpo.startsWith("/") ? path.join(SITE, limpo) : path.join(path.dirname(f), limpo);
    if (limpo.endsWith("/")) alvo = path.join(alvo, "index.html");
    if (fs.existsSync(alvo) && !idsDe(alvo).has(id)) errors.push(`${name}: âncora sem destino → ${u}`);
  }
}

// Sitemaps: só páginas indexáveis e no domínio certo
for (const sm of files.filter((f) => /sitemap.*\.xml$/.test(f))) {
  const x = fs.readFileSync(sm, "utf8");
  for (const [, loc] of x.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!loc.startsWith(CONFIG.SITE_URL)) errors.push(`${rel(sm)}: URL fora do domínio: ${loc}`);
    if (loc.endsWith(".xml")) continue;
    const p = loc.slice(CONFIG.SITE_URL.length);
    const file = p === "" || p.endsWith("/") ? p + "index.html" : p;
    if (!fs.existsSync(path.join(SITE, file))) errors.push(`${rel(sm)}: ${loc} não existe`);
    else if (noindex.includes(file)) errors.push(`${rel(sm)}: ${loc} tem noindex e está no sitemap`);
  }
}

if (noindex.length) warnings.push(`Páginas com noindex (em preparação): ${noindex.join(", ")}`);

for (const w of warnings) console.log("aviso  " + w);
for (const e of errors) console.log("ERRO   " + e);
console.log(`\n${html.length} páginas HTML verificadas · ${errors.length} erro(s) · ${warnings.length} aviso(s)`);
process.exit(errors.length ? 1 : 0);
