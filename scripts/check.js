#!/usr/bin/env node
// Verificações do site (corre no `npm test`). Falha (exit 1) com erros; avisos só informam.
//  - links e recursos internos existem;
//  - nenhum link/referência ao site dos homens (ondecortar.pt) nem ao tracking ID deles;
//  - GoatCounter igual ao site.config.js e nunca "ondecortar";
//  - páginas com links Amazon têm a frase de afiliado, rel sponsored e o tag próprio;
//  - sem Google Fonts; canonical no domínio deste site;
//  - nenhuma menção ao OndeCortar nos ficheiros publicados (marca antiga) e email de contacto ativo antes de publicar.
const fs = require("fs");
const path = require("path");
const CONFIG = require("../site.config.js");

const SITE = path.join(__dirname, "..", "site");
// --publicar: o que só é aceitável antes do lançamento (GoatCounter, tracking ID) passa a erro.
const PUBLICAR = process.argv.includes("--publicar");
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
if (!CONFIG.EMAIL_ATIVO) blocking(`email ${CONFIG.EMAIL} ainda não existe (EMAIL_ATIVO false em site.config.js) — criar a caixa e testar antes de publicar`);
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
  if (/ondecortar/i.test(fs.readFileSync(f, "utf8"))) errors.push(`${rel(f)}: menciona o OndeCortar (marca antiga ou site dos homens)`);
}

const MENS = /https?:\/\/(www\.)?ondecortar\.pt(\/|["'\s<])/i;
const noindex = [];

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
