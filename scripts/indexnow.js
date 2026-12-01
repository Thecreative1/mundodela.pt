#!/usr/bin/env node
/**
 * Avisa o Bing (e os outros motores IndexNow: Yandex, Seznam, Naver…) de páginas novas ou alteradas.
 * O ChatGPT e o Copilot usam o índice do Bing. A Google NÃO usa IndexNow (para a Google: Search Console).
 *
 * Uso:
 *   node scripts/indexnow.js                 # simulação: URLs dos sitemaps com <lastmod> nos últimos 2 dias
 *   node scripts/indexnow.js --days 30       # janela maior
 *   node scripts/indexnow.js --url https://mundodela.pt/revista/x/ --url …   # URLs concretos
 *   node scripts/indexnow.js --send          # envia de verdade (até 10 000 URLs por pedido)
 *   node scripts/indexnow.js --send --wait   # antes de enviar, espera que o site publicado já tenha
 *                                            # os sitemaps iguais aos locais (deploy do GitHub Pages)
 *
 * Chave própria do Mundo Dela (nunca a dos homens): ficheiro site/{KEY}.txt, publicado na raiz do site.
 * Os sitemaps saem do índice site/sitemap.xml, por isso um sitemap novo entra sozinho.
 * Os <lastmod> só mudam quando o conteúdo muda (scripts/data/lastmod.json), por isso a janela de dias
 * apanha só o que mudou de facto. Não reenviar a mesma lista várias vezes: 429 = demasiados pedidos.
 */
const fs = require("fs");
const path = require("path");
const CONFIG = require("../site.config.js");

const SITE_DIR = path.resolve(__dirname, "..", "site");
const SITE = CONFIG.SITE_URL;
const HOST = new URL(SITE).host;
const KEY = "6b788ee2e744f8a6873655451cae95ba";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const explicit = args.flatMap((a, i) => (a === "--url" && args[i + 1] ? [args[i + 1]] : []));
const days = Number(val("--days", "2"));

const ler = (f) => fs.readFileSync(path.join(SITE_DIR, f), "utf8");
// Sitemaps filhos listados no índice (só os deste site).
const SITEMAPS = [...ler("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.startsWith(SITE))
  .map((u) => u.slice(SITE.length));

function recentUrls() {
  const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
  const out = new Set();
  for (const file of SITEMAPS) {
    for (const m of ler(file).matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)) {
      if (m[2] >= since) out.add(m[1]);
    }
  }
  return [...out];
}

async function waitForDeploy() {
  // Compara o índice E os sitemaps filhos: uma mudança só num filho (ex.: um artigo) não mexe no índice.
  const norm = (s) => s.replace(/\r\n/g, "\n").trim();
  const files = ["sitemap.xml", ...SITEMAPS];
  const local = files.map((f) => norm(ler(f)));
  for (let i = 0; i < 40; i++) {
    try {
      const live = await Promise.all(files.map((f) => fetch(SITE + f + "?ts=" + Date.now(), { cache: "no-store" }).then((r) => r.text()).then(norm)));
      const key = await fetch(SITE + KEY + ".txt?ts=" + Date.now()).then((r) => (r.ok ? r.text() : ""));
      if (live.every((x, j) => x === local[j]) && key.trim() === KEY) { console.log("Site publicado já tem os sitemaps atuais e a chave."); return true; }
    } catch (e) { /* tenta outra vez */ }
    await new Promise((r) => setTimeout(r, 15000));
  }
  console.log("O site publicado ainda não tem os sitemaps atuais ou a chave (10 min). Não envio.");
  return false;
}

(async () => {
  if (ler(KEY + ".txt").trim() !== KEY) { console.error(`site/${KEY}.txt não tem a chave.`); process.exit(1); }
  const urls = (explicit.length ? explicit : recentUrls()).filter((u) => u.startsWith(SITE)).slice(0, 10000);
  console.log(urls.length + " URL(s)" + (explicit.length ? "" : " com lastmod nos últimos " + days + " dia(s)") + ` (sitemaps: ${SITEMAPS.join(", ")}):`);
  urls.slice(0, 15).forEach((u) => console.log("  " + u));
  if (urls.length > 15) console.log("  …");
  if (!urls.length) return;
  if (!has("--send")) { console.log("\nSimulação. Para enviar: --send"); return; }
  if (has("--wait") && !(await waitForDeploy())) process.exit(0);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: SITE + KEY + ".txt", urlList: urls })
  });
  const meaning = { 200: "recebido", 202: "recebido, chave a validar", 400: "formato inválido", 403: "chave inválida ou ficheiro da chave em falta", 422: "URLs não pertencem ao host", 429: "demasiados pedidos" };
  console.log("IndexNow: HTTP " + res.status + " — " + (meaning[res.status] || (await res.text()).slice(0, 200)));
  if (res.status >= 400) process.exitCode = 1;
})();
