#!/usr/bin/env node
// Relatório semanal (10/12): Search Console + GoatCounter pelas APIs, sem capturas de ecrã nem browser.
//
//   node scripts/relatorio-semanal.js                 semana completa mais recente com dados do Google
//   node scripts/relatorio-semanal.js --fim 2026-12-13 --dias 7
//   node scripts/relatorio-semanal.js --teste         dados inventados, só para ver o formato
//
// Corre LOCALMENTE, de propósito: o repositório é público, e um resumo do GitHub Actions também.
// Credenciais (nunca no repositório; /trabalho/ está no .gitignore):
//   trabalho/credenciais/search-console.json  chave JSON de uma conta de serviço da Google Cloud, com a API
//                                             "Google Search Console API" ativa e o email da conta de serviço
//                                             adicionado como utilizador (restrito) da propriedade mundodela.pt
//                                             (ou a variável GSC_KEY_FILE com o caminho)
//   trabalho/credenciais/goatcounter.txt      chave da API do GoatCounter com permissão de ler estatísticas
//                                             (ou a variável GOATCOUNTER_TOKEN)
// Saída: radar/relatorios/<fim>.md (também /radar/ está no .gitignore) e um resumo no terminal.
//
// Fontes da API: Search Console searchAnalytics.query (dimensões page, query, device; dados com 2 a 3 dias
// de atraso, por isso o fim por omissão é há 3 dias); GoatCounter v0 (/api/v0/stats/total e /stats/hits,
// paginação por exclude_paths, 4 pedidos por segundo; lido em goatcounter.com/help/api a 10/12).
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const RAIZ = path.join(__dirname, "..");
const SITE_URL = "https://mundodela.pt/";
const GSC_SITE = "sc-domain:mundodela.pt";
const GC_URL = "https://mundodela.goatcounter.com";

// Guias revistos a 09/12, com a base de 28 dias até 07–09/12 (CLAUDE.md, «Agenda de medição»).
const OBSERVACAO = [
  { path: "/revista/alternativas-dyson-airwrap/", nome: "Airwrap", ctr: 2.2, pos: 8.2 },
  { path: "/revista/melhor-secador-de-cabelo/", nome: "Secador", ctr: 1.0, pos: 18.3 },
  { path: "/revista/melhor-oleo-de-cabelo/", nome: "Óleo", ctr: 3.4, pos: 17.2 },
  { path: "/revista/melhor-creme-hidratante-rosto/", nome: "Creme hidratante", ctr: 1.0, pos: 26.9 },
];

// ── argumentos ──
const args = process.argv.slice(2);
const opt = (nome, def) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : def; };
const TESTE = args.includes("--teste");
const DIAS = Number(opt("--dias", 7));
const dia = (d) => d.toISOString().slice(0, 10);
const somaDias = (s, n) => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return dia(d); };
const FIM = opt("--fim", somaDias(dia(new Date()), -3));
if (!/^\d{4}-\d{2}-\d{2}$/.test(FIM) || !(DIAS > 0)) { console.error("Uso: --fim AAAA-MM-DD --dias N"); process.exit(1); }
const ATUAL = { ini: somaDias(FIM, -(DIAS - 1)), fim: FIM };
const ANTES = { ini: somaDias(ATUAL.ini, -DIAS), fim: somaDias(ATUAL.ini, -1) };

// ── utilitários ──
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const b64url = (b) => Buffer.from(b).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
const lerSe = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim() : "");
const caminho = (url) => url.replace(/^https?:\/\/(www\.)?mundodela\.pt/, "") || "/";
const ddmm = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
const n0 = (x) => Math.round(x).toLocaleString("pt-PT");
const pct = (x) => (x * 100).toFixed(1).replace(".", ",") + "%";
const p1 = (x) => (x ? x.toFixed(1).replace(".", ",") : "—");
const delta = (a, b) => { if (!b) return a ? "novo" : "—"; const d = (a - b) / b; return (d >= 0 ? "+" : "−") + Math.abs(Math.round(d * 100)) + "%"; };
const dPos = (a, b) => (!a || !b ? "—" : (b - a >= 0 ? "▲ " : "▼ ") + Math.abs(b - a).toFixed(1).replace(".", ","));
const tabela = (cab, linhas) => linhas.length
  ? [`| ${cab.join(" | ")} |`, `|${cab.map((c, i) => (i ? "---:" : "---")).join("|")}|`, ...linhas.map((l) => `| ${l.join(" | ")} |`)].join("\n")
  : "_(sem dados)_";

async function pedir(url, op = {}, tentativas = 3) {
  for (let t = 1; ; t++) {
    const r = await fetch(url, op);
    if (r.ok) return r.json();
    const corpo = await r.text();
    if ((r.status === 429 || r.status >= 500) && t < tentativas) { await pausa(1500 * t); continue; }
    throw new Error(`${r.status} em ${url.split("?")[0]}: ${corpo.slice(0, 300)}`);
  }
}

// ── Search Console ──
async function tokenGoogle() {
  const f = process.env.GSC_KEY_FILE || path.join(RAIZ, "trabalho", "credenciais", "search-console.json");
  if (!fs.existsSync(f)) throw new Error("falta a chave do Search Console (" + path.relative(RAIZ, f) + ")");
  const k = JSON.parse(fs.readFileSync(f, "utf8"));
  const agora = Math.floor(Date.now() / 1000);
  const corpo = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64url(JSON.stringify({
    iss: k.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token", iat: agora, exp: agora + 3600,
  }));
  const jwt = corpo + "." + b64url(crypto.createSign("RSA-SHA256").update(corpo).sign(k.private_key));
  const r = await pedir("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") + "&assertion=" + jwt,
  });
  return r.access_token;
}

async function gsc(token, periodo, dimensions, rowLimit = 1000) {
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/searchAnalytics/query`;
  const r = await pedir(url, {
    method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ startDate: periodo.ini, endDate: periodo.fim, dimensions, rowLimit, type: "web", dataState: "final" }),
  });
  return (r.rows || []).map((x) => ({ keys: x.keys || [], clicks: x.clicks, impressions: x.impressions, ctr: x.ctr, position: x.position }));
}

// ── GoatCounter ──
async function goatcounter(periodo) {
  const token = process.env.GOATCOUNTER_TOKEN || lerSe(path.join(RAIZ, "trabalho", "credenciais", "goatcounter.txt"));
  if (!token) throw new Error("falta a chave do GoatCounter (trabalho/credenciais/goatcounter.txt)");
  const h = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
  const q = `start=${periodo.ini}T00:00:00Z&end=${somaDias(periodo.fim, 1)}T00:00:00Z`;
  const total = await pedir(`${GC_URL}/api/v0/stats/total?${q}`, { headers: h });
  const hits = [];
  for (let pag = 0; pag < 30; pag++) {
    await pausa(300);
    const excl = hits.map((x) => "&exclude_paths=" + x.path_id).join("");
    const r = await pedir(`${GC_URL}/api/v0/stats/hits?${q}&limit=100${excl}`, { headers: h });
    hits.push(...(r.hits || []));
    if (!r.more || !(r.hits || []).length) break;
  }
  // O GoatCounter guarda os caminhos das páginas sem a barra final ("/revista/x"): junta-se, como no Search Console.
  return { visitantes: total.total, eventos: total.total_events, hits: hits.map((x) => ({ path: x.event || /\/$|\.[a-z0-9]+$/i.test(x.path) ? x.path : x.path + "/", event: !!x.event, count: x.count })) };
}

// ── dados inventados (--teste) ──
function dadosTeste() {
  const urls = [...fs.readFileSync(path.join(RAIZ, "site", "sitemap-pages.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  let s = 7; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const linha = (keys, f = 1) => { const impressions = Math.floor(rnd() * 300 * f) + 1, clicks = Math.floor(impressions * rnd() * 0.04);
    return { keys, clicks, impressions, ctr: clicks / impressions, position: 3 + rnd() * 40 }; };
  const paginas = () => urls.map((u) => linha([u], /revista/.test(u) ? 1 : 0.2));
  const somar = (rows) => { const c = rows.reduce((a, r) => a + r.clicks, 0), i = rows.reduce((a, r) => a + r.impressions, 0);
    return [{ keys: [], clicks: c, impressions: i, ctr: c / i, position: 16.4 }]; };
  const pa = paginas(), pb = paginas();
  const consultas = pa.filter((r) => /revista/.test(r.keys[0])).flatMap((r) => ["melhor", "barato", "qual o", "deco"].map((q) => linha([r.keys[0], q + " " + r.keys[0].split("/").slice(-2, -1)[0].replace(/-/g, " ")], 0.3)));
  const gcHits = () => [...urls.map((u) => ({ path: caminho(u), event: false, count: Math.floor(rnd() * 40) })),
    ...["amazon/article/alternativas-dyson-airwrap/B0C1", "amazon/article/melhor-secador-de-cabelo/teste/B07Z", "amazon/store/prendas/B0A9",
      "clique-phone/lucia-fagundes-studio-de-beleza-albufeira", "clique-booking/lucia-fagundes-studio-de-beleza-albufeira", "clique-mapa/lu-freitas-hairstylist-albufeira",
      "clique-guia-mascara-de-cabelo/kontraste-cabeleireiro-by-isabel-galvao-albufeira", "clique-instagram/salao-x"].map((p) => ({ path: p, event: true, count: Math.floor(rnd() * 6) + 1 }))];
  return {
    gsc: { totA: somar(pa), totB: somar(pb), devA: [linha(["MOBILE"]), linha(["DESKTOP"])], devB: [linha(["MOBILE"]), linha(["DESKTOP"])], pagA: pa, pagB: pb, cons: consultas },
    gcA: { visitantes: 210, eventos: 31, hits: gcHits() }, gcB: { visitantes: 180, eventos: 22, hits: gcHits() },
  };
}

// ── relatório ──
function relatorio(d, avisos) {
  const L = [];
  const per = (p) => `${ddmm(p.ini)} a ${ddmm(p.fim)}`;
  L.push(`# Relatório semanal · ${per(ATUAL)}`, "");
  L.push(`Comparado com ${per(ANTES)}. Gerado a ${dia(new Date())}${TESTE ? " · **DADOS INVENTADOS (--teste)**" : ""}.`, "");
  for (const a of avisos) L.push(`> ⚠️ ${a}`, "");

  const resumo = [];
  if (d.gsc) {
    const [a] = d.gsc.totA.length ? d.gsc.totA : [{ clicks: 0, impressions: 0, ctr: 0, position: 0 }];
    const [b] = d.gsc.totB.length ? d.gsc.totB : [{ clicks: 0, impressions: 0, ctr: 0, position: 0 }];
    resumo.push(["Google: cliques", n0(a.clicks), n0(b.clicks), delta(a.clicks, b.clicks)],
      ["Google: impressões", n0(a.impressions), n0(b.impressions), delta(a.impressions, b.impressions)],
      ["Google: CTR", pct(a.ctr), pct(b.ctr), ""],
      ["Google: posição média", p1(a.position), p1(b.position), dPos(a.position, b.position)]);
  }
  const ev = (gc, re) => (gc ? gc.hits.filter((h) => h.event && re.test(h.path)).reduce((s, h) => s + h.count, 0) : 0);
  if (d.gcA) {
    resumo.push(["GoatCounter: visitantes", n0(d.gcA.visitantes), n0(d.gcB.visitantes), delta(d.gcA.visitantes, d.gcB.visitantes)],
      ["Cliques para a Amazon", n0(ev(d.gcA, /^amazon\//)), n0(ev(d.gcB, /^amazon\//)), delta(ev(d.gcA, /^amazon\//), ev(d.gcB, /^amazon\//))],
      ["Contactos dos salões (telefone, WhatsApp, marcação)", n0(ev(d.gcA, /^clique-(phone|whatsapp|booking)/)), n0(ev(d.gcB, /^clique-(phone|whatsapp|booking)/)), ""]);
  }
  L.push("## Resumo", "", tabela(["", "Semana", "Anterior", "Variação"], resumo), "");

  if (d.gsc) {
    const g = d.gsc;
    L.push("## Google por dispositivo", "", tabela(["Dispositivo", "Cliques", "Impressões", "CTR", "Posição"],
      g.devA.map((r) => [{ MOBILE: "Telemóvel", DESKTOP: "Computador", TABLET: "Tablet" }[r.keys[0]] || r.keys[0], n0(r.clicks), n0(r.impressions), pct(r.ctr), p1(r.position)])), "");

    const antes = new Map(g.pagB.map((r) => [caminho(r.keys[0]), r]));
    const pags = g.pagA.map((r) => ({ ...r, p: caminho(r.keys[0]) })).sort((x, y) => y.impressions - x.impressions);
    L.push("## Páginas com mais impressões", "", tabela(["Página", "Cliques", "Impressões", "CTR", "Posição", "Impr. vs anterior", "Posição vs anterior"],
      pags.slice(0, 20).map((r) => { const b = antes.get(r.p) || {}; return ["`" + r.p + "`", n0(r.clicks), n0(r.impressions), pct(r.ctr), p1(r.position), delta(r.impressions, b.impressions), dPos(r.position, b.position)]; })), "");

    L.push("## Guias revistos a 09/12 (base de 28 dias até 07–09/12)", "",
      "A base é de 28 dias e esta janela é de " + DIAS + ": compara a CTR e a posição, não os totais.", "",
      tabela(["Guia", "Cliques", "Impressões", "CTR", "CTR base", "Posição", "Posição base"],
        OBSERVACAO.map((o) => { const r = pags.find((x) => x.p === o.path) || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
          return [o.nome, n0(r.clicks), n0(r.impressions), pct(r.ctr), p1(o.ctr) + "%", p1(r.position), p1(o.pos)]; })), "");

    const slugsCidade = new Set(Object.values(require("./lib/diretorio.js").CIDADES).map((c) => `/cabeleireiros/${c.slug}/`));
    const cidades = pags.filter((r) => slugsCidade.has(r.p));
    const perfis = pags.filter((r) => /^\/cabeleireiros\/[^/]+\/$/.test(r.p) && !cidades.includes(r));
    const soma = (rs, k) => rs.reduce((s, r) => s + r[k], 0);
    L.push("## Diretório", "", tabela(["Grupo", "Páginas com impressões", "Cliques", "Impressões"], [
      ["Páginas de cidade", String(cidades.length), n0(soma(cidades, "clicks")), n0(soma(cidades, "impressions"))],
      ["Perfis de salões", String(perfis.length), n0(soma(perfis, "clicks")), n0(soma(perfis, "impressions"))]]), "",
      "Cidades com mais impressões:", "", tabela(["Cidade", "Cliques", "Impressões", "CTR", "Posição"],
        cidades.slice(0, 8).map((r) => ["`" + r.p + "`", n0(r.clicks), n0(r.impressions), pct(r.ctr), p1(r.position)])), "");

    const cons = g.cons.map((r) => ({ p: caminho(r.keys[0]), q: r.keys[1], ...r }));
    L.push("## Consultas", "", "Com cliques:", "", tabela(["Consulta", "Página", "Cliques", "Impressões", "Posição"],
      cons.filter((r) => r.clicks > 0).sort((x, y) => y.clicks - x.clicks).slice(0, 20).map((r) => [r.q, "`" + r.p + "`", n0(r.clicks), n0(r.impressions), p1(r.position)])), "",
      "Oportunidades (posição 5 a 20, sem cliques, mais impressões):", "", tabela(["Consulta", "Página", "Impressões", "Posição"],
        cons.filter((r) => r.clicks === 0 && r.position >= 5 && r.position <= 20).sort((x, y) => y.impressions - x.impressions).slice(0, 15).map((r) => [r.q, "`" + r.p + "`", n0(r.impressions), p1(r.position)])), "");
  }

  if (d.gcA) {
    const antes = new Map(d.gcB.hits.map((h) => [h.path, h.count]));
    const paginas = d.gcA.hits.filter((h) => !h.event).sort((x, y) => y.count - x.count);
    L.push("## GoatCounter: páginas mais vistas", "", tabela(["Página", "Visitantes", "vs anterior"],
      paginas.slice(0, 15).map((h) => ["`" + h.path + "`", n0(h.count), delta(h.count, antes.get(h.path))])), "");

    const grupo = (h) => h.path.replace(/\/(foto\/)?[A-Z0-9]{10}$/, "").replace(/\/sem-asin$/, "");
    const amz = new Map();
    for (const h of d.gcA.hits.filter((x) => x.event && /^amazon\//.test(x.path))) amz.set(grupo(h), (amz.get(grupo(h)) || 0) + h.count);
    L.push("## Cliques para a Amazon por origem", "", tabela(["Origem", "Cliques"],
      [...amz].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([k, v]) => ["`" + k + "`", n0(v)])), "");

    const outros = new Map();
    for (const h of d.gcA.hits.filter((x) => x.event && !/^amazon\//.test(x.path))) { const k = h.path.split("/")[0]; outros.set(k, (outros.get(k) || 0) + h.count); }
    L.push("## Outros cliques medidos", "", tabela(["Evento", "Cliques"], [...outros].sort((a, b) => b[1] - a[1]).map(([k, v]) => ["`" + k + "`", n0(v)])), "");

    const alb = ["lucia-fagundes-studio-de-beleza-albufeira", "lu-freitas-hairstylist-albufeira", "beauty-center-by-elizabeth-souza-albufeira", "kontraste-cabeleireiro-by-isabel-galvao-albufeira"];
    const vis = (gc) => gc.hits.filter((h) => !h.event && alb.some((s) => h.path === `/cabeleireiros/${s}/`)).reduce((a, h) => a + h.count, 0);
    const cl = (gc, re) => gc.hits.filter((h) => h.event && re.test(h.path) && alb.some((s) => h.path.endsWith("/" + s))).reduce((a, h) => a + h.count, 0);
    const linhaAlb = (nome, re) => { const a = cl(d.gcA, re), b = cl(d.gcB, re), va = vis(d.gcA);
      return [nome, n0(a), va ? p1((a / va) * 100) : "—", n0(b)]; };
    L.push("## Piloto de Albufeira (4 perfis)", "", `Visitantes dos 4 perfis: ${n0(vis(d.gcA))} (anterior: ${n0(vis(d.gcB))}).`, "",
      tabela(["Ação", "Cliques", "Por 100 visitas", "Anterior"], [
        linhaAlb("Telefone, WhatsApp e marcação", /^clique-(phone|whatsapp|booking)/),
        linhaAlb("Como chegar", /^clique-mapa/),
        linhaAlb("Guia da máscara", /^clique-guia-/)]), "",
      "Amostra pequena: com menos de ~30 visitas, lê como indicação, não como resultado.", "");
  }

  L.push("## Notas", "",
    "- Google: dados finais do Search Console (2 a 3 dias de atraso). A soma por página não bate com o total da propriedade (o Google conta de forma diferente por página).",
    "- GoatCounter: visitantes únicos por página; cliques são eventos e podem repetir-se na mesma visita. As visitas nossas também contam.",
    "- Formulários enviados: eventos `formulario/…`, medidos desde a publicação da auditoria de 13/12 (o texto vê-se no Formspree; ver também o Spam).", "");
  return L.join("\n");
}

(async () => {
  const avisos = [];
  let d = {};
  if (TESTE) d = dadosTeste();
  else {
    try {
      const t = await tokenGoogle();
      const [totA, totB, devA, devB, pagA, pagB, cons] = await Promise.all([
        gsc(t, ATUAL, []), gsc(t, ANTES, []), gsc(t, ATUAL, ["device"]), gsc(t, ANTES, ["device"]),
        gsc(t, ATUAL, ["page"]), gsc(t, ANTES, ["page"]), gsc(t, ATUAL, ["page", "query"], 5000)]);
      d.gsc = { totA, totB, devA, devB, pagA, pagB, cons };
    } catch (e) { avisos.push("Search Console: " + e.message); }
    try { d.gcA = await goatcounter(ATUAL); d.gcB = await goatcounter(ANTES); }
    catch (e) { avisos.push("GoatCounter: " + e.message); delete d.gcA; delete d.gcB; }
  }
  const md = relatorio(d, avisos);
  const dir = path.join(RAIZ, "radar", "relatorios");
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, `${FIM}${TESTE ? "-teste" : ""}.md`);
  fs.writeFileSync(f, md);
  console.log(md.split("\n## Google por dispositivo")[0]);
  console.log("\nRelatório completo: " + path.relative(RAIZ, f));
  if (!d.gsc && !d.gcA) process.exit(1);
})();
