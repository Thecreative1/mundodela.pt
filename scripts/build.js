#!/usr/bin/env node
// Build do site inteiro: homepage, revista (artigos de scripts/data/artigos/), loja (scripts/data/produtos.js),
// 404, robots.txt e sitemaps. Idempotente: `node scripts/build.js` (o `npm test` corre-o antes do check.js).
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { page, esc, cabeca, versao, CONFIG } = require("./lib/layout.js");
const PRODUTOS = require("./data/produtos.js");
const LOJA = require("./data/loja.js"); // página principal da loja: hero, mais comprados, prendas, coleções
const DIR = require("./lib/diretorio.js");
const CONTACTO = require("./lib/contacto.js");
// Fichas do diretório (hoje só cabeleireiros; o tipo de cada uma vem de `categorias`, ver data/categorias.js).
const FICHAS = require("./data/cabeleireiros.js").filter((c) => c.mostrar_no_mapa !== false && c.status === "confirmado");
const { TEMAS } = require("./data/categorias.js");
const EM_LEITURA = require("./data/em-leitura.js"); // guias que não mudam até à leitura de 21/12
const { validarImagemEditorial } = require("./lib/imagens-editoriais.js");
const RUBRICAS = {
  "estilo-das-estrelas": {
    nome: "Estilo das Estrelas",
    descricao: "Um corte de cabelo, a curva de um delineado, a forma de usar um lenço. Amália Belmonte olha de perto para o estilo das celebridades e mostra como o podes adaptar ao teu."
  }
};
// Tema de um artigo ou de uma categoria da loja (sem o campo, é cabelo). Um tema que não existe pára o build.
const temaDe = (x) => {
  const t = x.tema || "cabelo";
  if (!TEMAS[t]) throw new Error(`tema desconhecido "${t}" em ${x.slug || x.titulo} (temas em scripts/data/categorias.js)`);
  return t;
};
// [[tema, itens]] pela ordem de TEMAS, só os temas com itens.
const porTema = (itens) => Object.keys(TEMAS).map((t) => [t, itens.filter((x) => temaDe(x) === t)]).filter(([, xs]) => xs.length);

const SITE = path.join(__dirname, "..", "site");
// HOJE=AAAA-MM-DD simula outro dia (ex.: o build de 25/12, no workflow build-agendado.yml).
const TODAY = /^\d{4}-\d{2}-\d{2}$/.test(process.env.HOJE || "") ? process.env.HOJE : new Date().toISOString().slice(0, 10);
// Um índice (hub) só vai para o Google com pelo menos isto de itens; antes disso fica noindex,follow.
const MIN_ITENS_INDEX = 3;

const ARTIGOS = fs.readdirSync(path.join(__dirname, "data", "artigos"))
  .filter((f) => f.endsWith(".js"))
  .map((f) => require(path.join(__dirname, "data", "artigos", f)))
  .sort((a, b) => b.publicado.localeCompare(a.publicado));
// Categorias da loja. `tema` (data/categorias.js) agrupa a loja quando houver mais de um.
// `plural` é como o fim de cada guia fala da categoria ("Queres ver só os secadores, lado a lado?").
const CATEGORIAS = {
  "delineadores-de-olhos": {
    tema: "maquilhagem",
    titulo: "Delineadores de olhos",
    plural: "os delineadores",
    lead: "Compara duas canetas pretas para escolher a ponta e o acabamento que preferes.",
    guia: "delineado-adele"
  },
  "batons-e-lapis-de-labios": {
    tema: "maquilhagem",
    titulo: "Batons e lápis de lábios",
    plural: "os batons e lápis de lábios",
    lead: "Escolhe a cor do contorno e do batom para um nude que combine com o teu tom de lábios.",
    guia: "labios-nude-kim-kardashian"
  },
  "vernizes-classicos": {
    tema: "unhas",
    titulo: "Vernizes clássicos para unhas",
    plural: "os vernizes clássicos",
    lead: "Brancos leitosos e perolados para uma manicura que seca ao ar.",
    guia: "unhas-peroladas-hailey-bieber"
  },
  iluminadores: {
    tema: "maquilhagem",
    titulo: "Iluminadores de rosto",
    plural: "os iluminadores",
    lead: "Para dar um toque de luz ao alto da face. Vê o tom, a textura e onde aplicar o iluminador no nosso tutorial.",
    guia: "maquilhagem-jennifer-lopez"
  },
  "corretores-de-olheiras": {
    tema: "maquilhagem",
    titulo: "Corretores de olheiras",
    plural: "os corretores",
    lead: "Cinco corretores para olheiras e imperfeições. Aprende a escolher o tom, a dosear a cobertura e a perceber se te faz falta um corretor de cor.",
    guia: "corretor-de-olheiras"
  },
  "fixadores-de-maquilhagem": {
    tema: "maquilhagem",
    titulo: "Sprays fixadores de maquilhagem",
    plural: "os fixadores",
    lead: "Cinco fixadores comparados por acabamento, formato e ocasião. Vê quando um spray mate ou de acabamento natural faz sentido.",
    guia: "spray-fixador-de-maquilhagem"
  },
  "blushes": {
    tema: "maquilhagem",
    titulo: "Blushes",
    plural: "os blushes",
    lead: "Cinco blushes em pó, stick e líquido. Aprende a controlar a quantidade, a escolher a cor e a combinar o acabamento com a tua base.",
    guia: "blush"
  },
  "bases-de-maquilhagem": {
    tema: "maquilhagem",
    titulo: "Bases de maquilhagem",
    plural: "as bases",
    lead: "Compara cinco bases e séruns com cor por tom, subtom, acabamento e cobertura. Vê como testar junto ao maxilar antes de comprar.",
    guia: "base-de-maquilhagem"
  },
  "glosses-de-labios": {
    tema: "maquilhagem",
    titulo: "Glosses de lábios",
    plural: "os glosses",
    lead: "Cinco glosses, do transparente à cor e ao efeito de volume. Vê como escolher e reaplicar sem perder o contorno.",
    guia: "gloss-de-labios"
  },
  "cremes-de-corpo": {
    tema: "pele",
    titulo: "Cremes de corpo",
    plural: "os cremes de corpo",
    lead: "Cinco cuidados corporais escolhidos a dedo, da loção leve para depois do banho ao bálsamo para pele muito seca.",
    guia: "creme-de-corpo"
  },
  "agua-micelar": {
    tema: "pele",
    titulo: "Águas micelares",
    plural: "as águas micelares",
    lead: "Quatro águas micelares escolhidas a dedo, da fórmula clássica sem enxaguamento à bifásica para maquilhagem resistente à água.",
    guia: "agua-micelar"
  },
  "mascaras-de-pestanas": {
    tema: "maquilhagem",
    titulo: "Máscaras de pestanas",
    plural: "as máscaras de pestanas",
    lead: "Cinco máscaras pretas escolhidas a dedo para dar volume, definir as pontas ou tirar o rímel com água morna.",
    guia: "mascara-de-pestanas"
  },
  "champos-anticaspa": {
    tema: "cabelo",
    titulo: "Champôs anticaspa",
    plural: "os champôs anticaspa",
    lead: "Quatro champôs escolhidos a dedo para diferentes rotinas de lavagem, do frasco de uso diário à recarga para cabelo normal a oleoso.",
    guia: "champo-anticaspa"
  },
  secadores: {
    tema: "cabelo",
    titulo: "Secadores de cabelo",
    plural: "os secadores",
    lead: "Treze secadores escolhidos a dedo: para todos os dias, para caracóis, para a mala, de alta velocidade ao estilo Dyson e de gama alta.",
    guia: "melhor-secador-de-cabelo"
  },
  "protetores-termicos": {
    tema: "cabelo",
    titulo: "Protetores térmicos",
    plural: "os protetores térmicos",
    lead: "Três protetores térmicos escolhidos a dedo: um para tudo, um para frizz e um leve para cabelo fino.",
    guia: "melhor-protetor-termico"
  },
  pranchas: {
    tema: "cabelo",
    titulo: "Pranchas de cabelo",
    plural: "as pranchas",
    lead: "Cinco pranchas escolhidas a dedo: com ecrã e sensor, de gama alta, leve para viajar, para cabelo grosso e de placas largas.",
    guia: "melhor-prancha-de-cabelo"
  },
  "escovas-secadoras": {
    tema: "cabelo",
    titulo: "Escovas secadoras e modeladores de ar",
    plural: "as escovas secadoras",
    lead: "Escovas secadoras para o brushing em casa, ovais, rotativas ou para alisar, e modeladores de ar que fazem caracóis, ao estilo do Dyson Airwrap.",
    guia: "melhor-escova-secadora"
  },
  "escovas-alisadoras": {
    tema: "cabelo",
    titulo: "Escovas alisadoras",
    plural: "as escovas alisadoras",
    lead: "Cinco escovas alisadoras escolhidas a dedo: para cabelo encaracolado, com mais temperaturas, de cabeça larga para viajar e duas que trabalham sempre a 185 °C.",
    guia: "melhor-escova-alisadora"
  },
  "oleos-de-cabelo": {
    tema: "cabelo",
    titulo: "Óleos de cabelo",
    plural: "os óleos de cabelo",
    lead: "Sete óleos de cabelo escolhidos a dedo: para todos os dias, para cabelo pintado, fino, seco, com frizz ou para brilho.",
    guia: "melhor-oleo-de-cabelo"
  },
  "mascaras-de-cabelo": {
    tema: "cabelo",
    titulo: "Máscaras de cabelo",
    plural: "as máscaras de cabelo",
    lead: "Oito máscaras de cabelo escolhidas a dedo: para cabelo pintado, seco, que parte, muito danificado ou com caracóis.",
    guia: "melhor-mascara-de-cabelo"
  },
  "tratamentos-reparadores": {
    tema: "cabelo",
    titulo: "Tratamentos reparadores",
    plural: "os produtos Olaplex",
    lead: "A rotina Olaplex número a número: o tratamento antes do champô, o champô, o condicionador, o creme contra o frizz e o sérum. E um sérum de noite da Kérastase, para cabelo seco.",
    guia: "olaplex-como-usar"
  },
  modeladores: {
    tema: "cabelo",
    titulo: "Modeladores de caracóis e ondas",
    plural: "os modeladores",
    lead: "Seis modeladores de cabelo (o «babyliss»), um para cada tipo de caracol: de pinça, cónico, automático e de ondas.",
    guia: "melhor-modelador-de-cabelo"
  },
  escovas: {
    tema: "cabelo",
    titulo: "Escovas de cabelo",
    plural: "as escovas",
    lead: "Cinco escovas de cabelo vendidas pela Amazon.es, uma para cada uso: desembaraçar, caracóis, brilho, alisar com o secador e brushing.",
    guia: "melhor-escova-de-cabelo"
  },
  vernizes: {
    tema: "unhas",
    titulo: "Vernizes efeito gel",
    plural: "os vernizes efeito gel",
    lead: "Cinco vernizes efeito gel, sem lâmpada, escolhidos a dedo: de dois ou três passos, para todos os orçamentos.",
    guia: "verniz-gel-em-casa"
  },
  "protetores-solares": {
    tema: "pele",
    titulo: "Protetores solares de rosto",
    plural: "os protetores solares de rosto",
    lead: "Seis protetores solares de rosto vendidos pela Amazon.es, todos SPF 50: hidratantes, para pele oleosa, para a praia e com cor.",
    guia: "melhor-protetor-solar-rosto"
  },
  retinol: {
    tema: "pele",
    titulo: "Retinol",
    plural: "os séruns e cremes de retinol",
    lead: "Quatro séruns e cremes de retinol vendidos pela Amazon.es, do primeiro retinol (0,2%) ao de quem já tem prática (1%).",
    guia: "melhor-retinol"
  },
  "cosmetica-coreana": {
    tema: "pele",
    titulo: "Cosmética coreana",
    vitrine: "O Ritual de Beleza Coreano", // nome editorial na boutique (h1, mosaico, "Mais na boutique"); o <title> fica com o título
    plural: "os produtos de cosmética coreana",
    lead: "Sete produtos coreanos, das lojas oficiais das marcas ou da própria Amazon, para uma rotina simples: limpeza, hidratação, séruns e protetor solar.",
    guia: "cosmetica-coreana"
  },
  "cremes-hidratantes": {
    tema: "pele",
    titulo: "Cremes hidratantes de rosto",
    plural: "os cremes hidratantes de rosto",
    lead: "Cinco cremes hidratantes de rosto vendidos pela Amazon.es, um para cada pele: normal, mista, oleosa, seca e a partir dos 50.",
    guia: "melhor-creme-hidratante-rosto"
  },
  "contorno-de-olhos": {
    tema: "pele",
    titulo: "Contorno de olhos",
    plural: "os cremes de olhos",
    lead: "Seis cremes e séruns de olhos escolhidos a dedo: para os olhos inchados de manhã, papos, olheiras, pele sensível, primeiras rugas e firmeza.",
    guia: "melhor-creme-de-olhos"
  },
  "serum-vitamina-c": {
    tema: "pele",
    titulo: "Sérum de vitamina C",
    plural: "os séruns de vitamina C",
    lead: "Cinco séruns de vitamina C escolhidos a dedo: para manchas, para pele sensível, para mais luminosidade e para peles maduras.",
    guia: "melhor-serum-vitamina-c"
  },
  depiladoras: {
    tema: "pele",
    titulo: "Depiladoras",
    plural: "as depiladoras",
    lead: "Oito depiladoras escolhidas a dedo: três para arrancar, três de luz pulsada e duas pequenas, só para o rosto.",
    guia: "melhor-depiladora"
  }
};
const produto = (slug) => {
  const p = PRODUTOS.find((x) => x.slug === slug);
  if (!p) throw new Error("Produto não existe em produtos.js: " + slug);
  return p;
};

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dataPt = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; };
const listaPt = (xs) => (xs.length > 1 ? xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1] : xs[0] || "");
// Links Amazon e lugar das fotos dos produtos (as fotos só entram na publicação: scripts/fotos-amazon.js).
const { amazonUrl, AMAZON_REL, marcaFoto } = require("./lib/amazon.js");
// Redação (02/12): as três assinaturas da revista, ver data/autoras.js. Cada guia é assinado pela autora do seu tema
// (ou pela de `autora` no artigo). O build falha com uma autora que não existe ou um tema sem autora.
const AUTORAS = require("./data/autoras.js");
const autoraDe = (a) => {
  const x = a.autora ? AUTORAS.find((u) => u.slug === a.autora) : AUTORAS.find((u) => u.temas.includes(a.tema || "cabelo"));
  if (!x) throw new Error(`${a.slug}: sem autora (autora "${a.autora || ""}", tema "${a.tema || "cabelo"}") — ver data/autoras.js`);
  return x;
};
const monograma = (u, tam) => `<span class="m-mono m-mono--${tam}" style="--mono:${u.cor}" aria-hidden="true">${esc(u.iniciais)}</span>`;
const AVISO_AFILIADO = "Como Afiliado da Amazon, recebemos por compras qualificadas, sem custo extra para ti.";

const escritos = [];
function write(rel, content) {
  const file = path.join(SITE, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  const solta = /\[\[[a-z0-9-]+\|[^\]]*\]\]/.exec(content);
  if (solta) throw new Error(`${rel}: menção a produto por ligar (${solta[0]}): falta passar o texto por ligarProdutos`);
  escritos.push(rel);
  if (old === content) return console.log("igual   " + rel);
  fs.writeFileSync(file, content);
  console.log((old === null ? "novo    " : "mudou   ") + rel);
}

// ── Peças ───────────────────────────────────────────────────
// Link do produto para o seu lugar no guia (como na loja do OndeCortar): é nos guias que se vende.
const guiaDaCategoria = (cat) => ARTIGOS.find((a) => a.slug === (CATEGORIAS[cat] || {}).guia);
// Guia onde está o cartão principal do produto: o da categoria, ou o que o próprio produto indicar em `guia`
// (30/12: a categoria das escovas secadoras tem dois guias, o do brushing e o das alternativas ao Airwrap).
const guiaDoProduto = (p) => p.guia ? ARTIGOS.find((a) => a.slug === p.guia) || (() => { throw new Error(`${p.slug}: o guia "${p.guia}" não existe`); })() : guiaDaCategoria(p.categoria);
const linkGuiaProduto = (p, root) => {
  const g = guiaDoProduto(p);
  return g ? `<a class="m-shop-guide" href="${root}revista/${g.slug}/#${p.slug}">Guia: ${esc(CATEGORIAS[p.categoria].titulo.toLowerCase())} →</a>` : "";
};
// Menções a outros produtos (02/12, pedido do utilizador: "quando falamos de outros produtos temos que linkar
// para esse produto"). Nos dados escreve-se [[slug|texto]] (fichas do catálogo, secções, perguntas e teste dos
// guias) e o build liga ao cartão do produto: na mesma página (#slug) se o cartão lá estiver, senão no guia do
// produto. Liga-se a 1.ª menção de cada produto em cada bloco; marcas sozinhas ("segundo a Remington") não.
// ctx: { naPagina: slugs com cartão nesta página, root: caminho até à raiz do site }.
const MENCAO = /\[\[([a-z0-9-]+)\|([^\]|]+)\]\]/g;
function ligarProdutos(html, ctx) {
  return html.replace(MENCAO, (_, slug, txt) => {
    const p = PRODUTOS.find((x) => x.slug === slug);
    if (!p) throw new Error(`Menção a um produto que não existe: [[${slug}|${txt}]]`);
    if ((ctx.naPagina || []).includes(slug)) return `<a href="#${slug}">${txt}</a>`;
    const g = guiaDoProduto(p);
    if (!g || !(g.escolhas?.includes(slug) || (g.editorial && g.seccoes.some((s) => s.produto === slug)))) throw new Error(`Menção a "${slug}": o produto não está no guia dele`);
    return `<a href="${ctx.root}revista/${g.slug}/#${slug}">${txt}</a>`;
  });
}
const textoLigado = (s, ctx) => ligarProdutos(esc(s), ctx);
const semMencoes = (s) => String(s).replace(MENCAO, "$2");

// Botão de compra (cartões, teste e comparação): o mesmo texto em todo o lado, a seta é só decoração.
const botaoAmazon = (p, cls = "") => `<a class="btn btn-primary m-buy${cls ? " " + cls : ""}" href="${amazonUrl(p.asin)}" ${AMAZON_REL}>Ver preço na Amazon.es <span class="m-buy-arrow" aria-hidden="true">↗</span></a>`;
// opts.guiaRoot: na loja, junta "Guia: … →" no fim do cartão (nos guias não, o cartão já está no guia).
// opts.numero: posição no guia (01, 02…), como numa revista. Na loja não há número.
// 02/12 (template editorial): o "porquê" e o "Compra/Evita" à vista, o botão logo a seguir e a ficha técnica
// dobrada (no telemóvel o cartão ficava com ~930 px); a ficha continua no HTML, só fechada.
// A foto do produto (Creators API) fica ao lado do nome e do "porquê"; sem foto, o cartão fica como era.
// opts.ctx: para ligar as menções a outros produtos (ver ligarProdutos).
// 03/12 (redesign da revista): o cartão passa a módulo editorial, sem caixa. À esquerda, a foto num prato branco
// (sem foto, o prato mostra o número e a marca); à direita, número, papel, nome, porquê e o botão; por baixo,
// "Compra / Evita" em duas colunas com régua e a ficha técnica dobrada. Os textos e os links são os mesmos.
// Só os guias usam este cartão (a loja tem cartaoBoutique); o CSS está em site/revista.css.
function cartaoEscolha(p, nivelTitulo, opts = {}) {
  const h = nivelTitulo || "h3";
  const t = (s) => textoLigado(s, opts.ctx);
  const factos = p.factos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join("");
  const num = opts.numero ? String(opts.numero).padStart(2, "0") : "";
  const [marca] = marcaDe(p);
  return `<article class="m-pick rv-pick" id="${p.slug}">
  <div class="rv-pick-media">
    ${marcaFoto(p.asin, "escolha")}
    <span class="rv-pick-plate" aria-hidden="true">${num ? `<span class="rv-pick-plate-n">${num}</span>` : ""}<span class="rv-pick-plate-brand">${esc(marca)}</span></span>
  </div>
  <div class="rv-pick-body">
    <p class="rv-pick-kicker">${num ? `<span class="rv-pick-n" aria-hidden="true">${num}</span>` : ""}<span class="m-pick-role">${esc(p.papel)}</span></p>
    <${h} class="m-pick-name">${esc(p.nome)}</${h}>
    <p class="m-pick-why">${t(p.porque)}</p>
    ${botaoAmazon(p)}
    <div class="m-decide">
      <p class="m-yes"><strong>Compra este se</strong> ${t(p.compraSe)}</p>
      <p class="m-no"><strong>Evita este se</strong> ${t(p.evitaSe)}</p>
    </div>
    <details class="m-spec">
      <summary class="m-spec-sum">Ficha técnica <span>dados da marca</span></summary>
      <dl class="m-facts">${factos}</dl>
      <p class="m-checked">Dados publicados pela marca na Amazon.es, consultados a ${dataPt(p.fonte.data)}.</p>
    </details>${opts.guiaRoot ? `
    ${linkGuiaProduto(p, opts.guiaRoot)}` : ""}
  </div>
</article>`;
}

// ── Boutique (02/12, pedido do utilizador: "Luxury Editorial Beauty Boutique") ──
// Um só cartão para toda a loja (montra loja/ e as categorias loja/{cat}/); a revista continua com cartaoEscolha.
// A foto manda; depois a marca em pequeno, o nome, para quem é e porquê, a assinatura (de quem o escolheu, no guia),
// o botão da Amazon, discreto, e a análise (Ideal para ti se… / O que deves considerar) com a ficha técnica dobrada.
// A marca sai do início do nome (MARCAS: as compostas primeiro); um produto de uma marca nova faz falhar o build.
const MARCAS = ["L'Oréal Paris", "L'Oréal Professionnel", "Revlon Professional", "Wella Professionals", "La Roche-Posay", "The Ordinary",
  "Tangle Teezer", "Olivia Garden", "Sally Hansen", "Pantene", "d'Alba", "Remington", "Cecotec", "Taurus", "ghd", "Redken", "BaByliss", "Shark",
  "Revlon", "Olaplex", "Kérastase", "OGX", "Moroccanoil", "Ziaja", "Rowenta", "Bellissima", "Dyson", "Braun", "Philips", "Essie", "OPI", "Rimmel", "Olay", "CeraVe", "Beter",
  "Neutrogena", "ISDIN", "Eucerin", "Anua", "COSRX", "SKIN1004", "Garnier", "Babaria", "Maybelline", "H&S", "Vichy", "Sebamed", "Nivea", "Elizabeth Arden",
  "Catrice", "Essence", "NYX Professional Makeup", "Urban Decay", "Revolution Beauty", "KIKO Milano", "Wet n Wild", "e.l.f."].sort((a, b) => b.length - a.length);
function marcaDe(p) {
  const m = MARCAS.find((x) => p.nome.startsWith(x + " "));
  if (!m) throw new Error(`${p.slug}: marca desconhecida em "${p.nome}" (juntar a MARCAS no build)`);
  const resto = p.nome.slice(m.length + 1);
  return [m, resto.charAt(0).toUpperCase() + resto.slice(1)];
}
// O "Evita este se" dos dados é uma condição ("tens caracóis…"): na boutique lê-se "Se tens caracóis…".
const comSe = (s) => "Se " + s.charAt(0).toLowerCase() + s.slice(1);
// opts: root (caminho até à raiz), id (âncora: só nas categorias, na montra o mesmo produto pode repetir-se),
// assinatura (monograma e nome de quem o escolheu: na montra, onde as autoras se misturam), ctx (ligarProdutos).
function cartaoBoutique(p, h, opts = {}) {
  const root = opts.root;
  const ctx = opts.ctx || { root };
  const t = (s) => textoLigado(s, ctx);
  const [marca, nome] = marcaDe(p);
  const g = guiaDoProduto(p);
  const u = g ? autoraDe(g) : null;
  const factos = p.factos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join("");
  const assinatura = g ? `<a class="m-bq-sign" href="${root}revista/${g.slug}/#${p.slug}">${opts.assinatura && u ? `${monograma(u, "xs")}<span>Escolha da ${esc(u.nome.split(" ")[0])}<span class="m-bq-sign-sep" aria-hidden="true"> · </span><em>ler no guia</em></span>` : `<span><em>Ler a análise no guia</em></span>`}</a>` : "";
  return `<article class="m-bq"${opts.id ? ` id="${p.slug}"` : ""}>
      <div class="m-bq-media">${marcaFoto(p.asin, "loja")}<span class="m-bq-ph" aria-hidden="true">${esc(marca)}</span></div>
      <div class="m-bq-body">
        <${h} class="m-bq-title"><span class="m-bq-brand">${esc(marca)}</span> <span class="m-bq-name">${esc(nome)}</span></${h}>
        <p class="m-bq-role">${esc(p.papel)}</p>
        <p class="m-bq-why">${t(p.porque)}</p>
        <div class="m-bq-foot">
          ${assinatura}
          <a class="m-bq-buy" href="${amazonUrl(p.asin)}" ${AMAZON_REL}>Descobrir na Amazon.es <span class="m-bq-arrow" aria-hidden="true">↗</span></a>
          <details class="m-bq-more">
            <summary class="m-bq-sum">Análise e ficha técnica</summary>
            <dl class="m-bq-verdict">
              <div><dt>Ideal para ti se…</dt><dd>${t(p.compraSe)}</dd></div>
              <div><dt>O que deves considerar</dt><dd>${t(comSe(p.evitaSe))}</dd></div>
            </dl>
            <dl class="m-facts">${factos}</dl>
            <p class="m-checked">Dados publicados pela marca na Amazon.es, consultados a ${dataPt(p.fonte.data)}.</p>
          </details>
        </div>
      </div>
    </article>`;
}

// ── Peças editoriais dos guias (02/12), todas opcionais e ligadas pelos dados do artigo ──
// Teste de 2 perguntas (`quiz`): as respostas vêm do que já está no guia (Compra este se, Para cada tipo de
// cabelo, factos da marca). O HTML traz todos os resultados, escondidos; guia.js mostra o que bate.
// Sem JavaScript o teste não aparece e fica a "Resposta rápida".
function testeHtml(a) {
  const q = a.quiz;
  if (!q) return "";
  const ids = q.perguntas.map((p) => p.id);
  q.regras.forEach((r, i) => {
    if (!a.escolhas.includes(r.produto)) throw new Error(`${a.slug}: quiz, regra ${i + 1}: "${r.produto}" não está nas escolhas do guia`);
    for (const [k, v] of Object.entries(r.se)) {
      const pergunta = q.perguntas.find((p) => p.id === k);
      if (!pergunta || !pergunta.opcoes.some(([id]) => id === v)) throw new Error(`${a.slug}: quiz, regra ${i + 1}: "${k}: ${v}" não é uma resposta possível`);
    }
  });
  // Todas as combinações de respostas têm de dar um resultado.
  const combos = q.perguntas.reduce((acc, p) => acc.flatMap((c) => p.opcoes.map(([id]) => ({ ...c, [p.id]: id }))), [{}]);
  for (const c of combos) {
    if (!q.regras.some((r) => Object.entries(r.se).every(([k, v]) => c[k] === v))) throw new Error(`${a.slug}: quiz sem resultado para ${JSON.stringify(c)}`);
  }
  const perguntas = q.perguntas.map((p, i) => `      <fieldset class="m-quiz-q" data-q="${p.id}">
        <legend><span class="m-quiz-step" aria-hidden="true">${i + 1}</span>${esc(p.texto)}</legend>
        <div class="m-quiz-opts">${p.opcoes.map(([id, txt]) => `<label class="m-quiz-opt"><input type="radio" name="${p.id}" value="${id}" /><span>${esc(txt)}</span></label>`).join("")}</div>
      </fieldset>`).join("\n");
  const resultados = q.regras.map((r, i) => {
    const p = produto(r.produto);
    const n = a.escolhas.indexOf(p.slug) + 1;
    return `        <div class="m-quiz-result" data-r="${i}" data-produto="${p.slug}" hidden>
          <p class="m-quiz-result-kicker">${esc(q.resultado)} <span aria-hidden="true">· n.º ${n} do guia</span></p>
          <h3>${esc(p.nome)}</h3>
          <p class="m-quiz-result-why">${textoLigado(r.porque, { naPagina: a.escolhas, root: "../../" })}</p>
          ${marcaFoto(p.asin, "teste")}
          <div class="m-quiz-actions">${botaoAmazon(p)}<a class="m-quiz-more" href="#${p.slug}">Ler a ficha completa <span aria-hidden="true">↓</span></a></div>
        </div>`;
  }).join("\n");
  return `  <section class="m-quiz" id="teste" aria-labelledby="teste-titulo" data-oc-secao="teste" data-quiz="${esc(JSON.stringify(q.regras.map((r) => r.se)))}" hidden>
    <p class="m-quiz-kicker">${esc(q.kicker)}</p>
    <h2 id="teste-titulo">${esc(q.titulo)}</h2>
    <form class="m-quiz-form" action="#" novalidate>
${perguntas}
    </form>
    <div class="m-quiz-results" aria-live="polite">
${resultados}
    </div>
    <button class="m-quiz-reset" type="button" data-quiz-reset hidden>Recomeçar o teste</button>
  </section>`;
}

// Comparação lado a lado (`comparar`): para que cabelo é cada escolha (só o que a marca indica ou o nosso
// "Compra este se") e uma medida da ficha com barra: `volume: true` (ml, óleos) ou `medida: { chave, unidade,
// fonte }` (ex.: a potência dos secadores, 03/12). Opcional na medida: `chaves` (outros nomes do facto, ex.:
// "Peso e voltagem") e `curto: true` (mostra só o número e a unidade, "380 g", em vez da frase da ficha; usa o
// primeiro facto dessas chaves que tenha um número com a unidade; um intervalo "de 13 a 25 mm" fica "13–25 mm"
// e a barra vai até ao maior; sem número, "—"). No telemóvel, cada linha passa a um bloco.
function ladoALadoHtml(a, escolhas) {
  const c = a.comparar;
  if (!c) return "";
  const colunas = c.colunas.map(([id]) => id);
  for (const [slug, marcas] of Object.entries(c.marcas)) {
    if (!a.escolhas.includes(slug)) throw new Error(`${a.slug}: comparar: "${slug}" não está nas escolhas do guia`);
    for (const m of marcas) if (!colunas.includes(m)) throw new Error(`${a.slug}: comparar: coluna "${m}" não existe`);
  }
  const med = c.medida || (c.volume ? { chave: "Volume", unidade: "ml", fonte: "Volumes indicados na página de cada produto na Amazon.es" } : null);
  const numMed = (s) => new RegExp(`([\\d.,]+)\\s*${med.unidade}\\b`, "i").exec(s);
  const vol = (p) => {
    if (!med) return "";
    const valores = p.factos.filter(([k]) => (med.chaves || [med.chave]).includes(k)).map(([, v]) => v);
    if (!med.curto) return valores[0] || "";
    const intervalo = new RegExp(`(?:([\\d.,]+)(?:\\s+a\\s+|\\s*[–-]\\s*))?([\\d.,]+)\\s*${med.unidade}\\b`, "i");
    for (const v of valores) {
      const m = intervalo.exec(v);
      if (m) return `${m[1] ? `${m[1]}–` : ""}${m[2]} ${med.unidade}`;
    }
    return "";
  };
  const ml = (s) => { const m = numMed(s); return m ? parseFloat(m[1].replace(",", ".")) : 0; };
  const maxMl = med ? Math.max(...escolhas.map((p) => ml(vol(p)))) : 0;
  const datas = escolhas.map((p) => p.fonte.data).sort();
  const linhas = escolhas.map((p, i) => {
    const marcas = c.marcas[p.slug] || [];
    const celulas = c.colunas.map(([id, nome]) => marcas.includes(id)
      ? `<td class="is-yes" data-label="${esc(nome)}"><span class="m-dot" aria-hidden="true"></span><span class="sr-only">Sim</span></td>`
      : `<td class="is-no"><span aria-hidden="true">·</span><span class="sr-only">Não</span></td>`).join("");
    const v = vol(p);
    const volume = med ? (v
      ? `<td class="m-compare-vol" data-label="${esc(med.chave)}"><span>${esc(v)}</span><span class="m-vol-bar" style="--v:${(ml(v) / maxMl).toFixed(2)}" aria-hidden="true"></span></td>`
      : `<td class="m-compare-vol is-none" data-label="${esc(med.chave)}"><span aria-hidden="true">—</span></td>`) : "";
    return `        <tr>
          <th scope="row"><a href="#${p.slug}"><span class="m-compare-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>${esc(p.nome)}</a></th>${celulas}${volume}
          <td class="m-compare-buy"><a class="m-compare-link" href="${amazonUrl(p.asin)}" ${AMAZON_REL}>Ver preço <span aria-hidden="true">↗</span></a></td>
        </tr>`;
  }).join("\n");
  return `  <section id="lado-a-lado" class="m-section m-section--n m-compare" data-oc-secao="lado-a-lado">
    <h2>${esc(c.titulo)}</h2>
    <p>${esc(c.intro)}</p>
    <div class="m-compare-wrap">
      <table>
        <caption class="sr-only">${esc(c.titulo)}: ${esc(c.colunas.map(([, n]) => n).join(", "))}${med ? ` e ${esc(med.chave.toLowerCase())}` : ""}</caption>
        <thead><tr><th scope="col">${esc(c.cabecalho)}</th>${c.colunas.map(([, n]) => `<th scope="col">${esc(n)}</th>`).join("")}${med ? `<th scope="col">${esc(med.chave)}</th>` : ""}<th scope="col"><span class="sr-only">Amazon.es</span></th></tr></thead>
        <tbody>
${linhas}
        </tbody>
      </table>
    </div>
    <p class="m-compare-note">${esc(c.nota)} ${med ? `${esc(med.fonte)}, consultada a ${dataPt(datas[datas.length - 1])}.` : ""}</p>
  </section>`;
}

// Secções do guia: `foto` (fotografia editorial no topo), `destaque` (frase do próprio texto, em grande, a seguir)
// e `estilo: "nota"` (caixa, para saúde e avisos).
// `src600`: versão de 600 px para o telemóvel (srcset); o build recusa se o ficheiro não existir.
function creditoImagem(f) {
  if (!f.direitos) return esc(f.credito);
  const d = f.direitos;
  const origem = d.tipo === "fotografia"
    ? `<a href="${esc(d.fonte)}">${esc(d.autor)}</a> · <a rel="license" href="${esc(d.urlLicenca)}">${esc(d.licenca)}</a>. ${esc(d.alteracoes)}`
    : "Imagem ilustrativa criada com inteligência artificial.";
  return `${esc(f.legenda)} <span>${origem}</span>`;
}
const fotoSeccao = (f) => {
  const miniatura = f.src480 || f.src600;
  if (miniatura && !fs.existsSync(path.join(SITE, miniatura))) throw new Error("Foto em falta: site/" + miniatura);
  const srcset = miniatura ? ` srcset="../../${miniatura} ${f.src480 ? 480 : 600}w, ../../${f.src} ${f.largura}w" sizes="(max-width: 820px) calc(100vw - 32px), 780px"` : "";
  return `
    <figure class="m-figure">
      <img src="../../${f.src}"${srcset} width="${f.largura}" height="${f.altura}" alt="${esc(f.alt)}" loading="lazy" decoding="async" />
      <figcaption>${creditoImagem(f)}</figcaption>
    </figure>`;
};
const seccaoHtml = (s, ctx) => `  <section id="${s.id}" class="m-section m-section--n${s.estilo ? " m-section--" + s.estilo : ""}">
    <h2>${esc(s.titulo)}</h2>${s.foto ? fotoSeccao(s.foto) : ""}${ligarProdutos(s.html, ctx)}${s.produto ? `
    <p class="rv-editorial-buy"><a href="${amazonUrl(produto(s.produto).asin)}" ${AMAZON_REL} aria-label="${esc(produto(s.produto).nome)}: ver preço na Amazon.es">Ver preço na Amazon.es <span aria-hidden="true">↗</span></a></p>` : ""}
  </section>${s.destaque ? `
  <aside class="m-pull" aria-hidden="true"><p>${esc(s.destaque)}</p></aside>` : ""}`;

// ── Artigos ─────────────────────────────────────────────────
// Guias relacionados (fim de cada artigo): primeiro os de `relacionados` no artigo, depois os do mesmo tema
// (mais recentes primeiro) e por fim os outros, até 3. Liga a revista por dentro sem depender do índice.
const RELACIONADOS_MAX = 3;
function relacionados(a) {
  const outros = ARTIGOS.filter((x) => x.slug !== a.slug);
  const pedidos = (a.relacionados || []).map((slug) => {
    const r = outros.find((x) => x.slug === slug);
    if (!r) throw new Error(`${a.slug}: relacionado "${slug}" não existe em scripts/data/artigos/`);
    return r;
  });
  const mesmoTema = outros.filter((x) => temaDe(x) === temaDe(a));
  const resto = outros.filter((x) => temaDe(x) !== temaDe(a));
  return [...new Set([...pedidos, ...mesmoTema, ...resto])].slice(0, RELACIONADOS_MAX);
}
// 03/12 (redesign): "Continua a ler" é o fecho do guia, numa faixa ameixa a toda a largura (editorial primeiro:
// o fim do guia leva a outro guia). O título de cada guia é o link e cobre a fotografia (um só link por guia).
function relacionadosHtml(a) {
  const rs = relacionados(a);
  if (!rs.length) return "";
  return `<section class="rv-more" aria-labelledby="continua">
  <div class="container">
    <div class="rv-more-head">
      <h2 id="continua">Continua a ler</h2>
      <a class="rv-more-all" href="../">Ver todos os guias da revista →</a>
    </div>
    <div class="rv-more-list">
${rs.map((r) => `      <article class="rv-story rv-story--more">
        ${r.capa ? `<div class="rv-story-media">${fotoCapa(r, "../../", { sizes: "(max-width: 699px) 160px, (max-width: 1099px) 60vw, 560px" })}</div>` : ""}
        <div class="rv-story-body">
          <p class="rv-kicker">${esc(r.eyebrow)}</p>
          <h3 class="rv-story-title"><a href="../${r.slug}/">${esc(r.h1)}</a></h3>
          <p class="rv-by">Por ${esc(autoraDe(r).nome)}</p>
        </div>
      </article>`).join("\n")}
    </div>
  </div>
</section>`;
}

// ── Revista: peças comuns ao índice e aos guias (redesign de 03/12) ──
// Ponto de interesse das capas quando são cortadas (retrato no índice, 4:3 na abertura do guia). Por omissão,
// o centro; só as fotos com o assunto longe do centro precisam de entrada (vistas a 03/12).
const FOCO_CAPA = {
  "imagens/revista/sabrina-carpenter-londres-2025-microfone.jpg": "45% 28%",
  "imagens/revista/adele-glasgow-2016.jpg": "50% 12%",
  "imagens/revista/kim-kardashian-tribeca-2009.jpg": "50% 55%",
  "imagens/revista/jennifer-aniston-estreia-2009.jpg": "50% 24%",
  "imagens/revista/hailey-bieber-met-gala-2026.jpg": "38% 6%",
  "imagens/revista/jennifer-lopez-toronto.jpg": "43% 29%",
  "imagens/revista/mascara-tecido-rosto.jpg": "24% 50%",
  "imagens/revista/creme-rosto-fundo-claro.jpg": "42% 40%",
  "imagens/revista/olheira-luz-quente.jpg": "40% 50%",
  "imagens/revista/tratamento-lavatorio-salao.jpg": "42% 50%",
  "imagens/revista/secador-escova-redonda.jpg": "64% 50%",
  "imagens/revista/cabelo-ondulado-praia.jpg": "34% 50%",
  "imagens/revista/aplicar-gloss-labios.jpg": "30% 50%",
  "imagens/revista/aplicar-mascara-pestanas.jpg": "38% 50%",
  "imagens/revista/cabelo-molhado-olhos-fechados.jpg": "53% 38%",
  "imagens/revista/cabelo-liso-perfil.jpg": "78% 42%",
  "imagens/revista/cabelo-volume-sorriso.jpg": "58% 30%",
  "imagens/revista/cabelo-ao-vento.jpg": "50% 75%",
  "imagens/revista/banho-tranquilo.jpg": "92% 50%",
  "imagens/revista/caracois-tons-quentes.jpg": "56% 40%"
};
// Atributo style com o foco da capa: usar em TODAS as <img> de capas (guia, revista, homepage, loja). Sem ele, uma
// foto vertical cortada a 3:2 ou 16:9 perde a cabeça (homepage, 08/12: a capa da Hailey Bieber só mostrava o vestido).
const focoCapa = (src) => (FOCO_CAPA[src] ? ` style="object-position: ${FOCO_CAPA[src]}"` : "");
// Capa de um guia com a versão de 480 px (srcset). o: { sizes, alt (texto alternativo da capa), eager (acima da dobra) }.
const fotoCapa = (a, root, o = {}) => {
  const c = a.capa;
  const c480 = c.src.replace(/\.jpg$/, "-480.jpg");
  const srcset = fs.existsSync(path.join(SITE, c480)) ? ` srcset="${root}${c480} 480w, ${root}${c.src} ${c.largura}w" sizes="${o.sizes || "100vw"}"` : "";
  const foco = focoCapa(c.src);
  return `<img src="${root}${srcset ? c480 : c.src}"${srcset} width="${c.largura}" height="${c.altura}" alt="${o.alt ? esc(c.alt) : ""}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${foco} />`;
};
const migalhas = (crumbs) => `<nav class="m-crumbs" aria-label="Caminho">${crumbs.map(([l, h], i) => (i === crumbs.length - 1
  ? `<span aria-current="page">${esc(l)}</span>`
  : `<a href="${h}">${esc(l)}</a><span aria-hidden="true">›</span>`)).join("")}</nav>`;
const SEP = '<span class="rv-sep" aria-hidden="true"> · </span>';
const cssRevista = (root) => `  <link rel="stylesheet" href="${root}${versao("revista.css")}" />\n`;
// O fim do guia de prendas aponta para a secção sazonal da loja; fora das datas dela, para a loja (`depois`).
const fimLojaDe = (a) => (a.fimLoja && a.fimLoja.depois && !(TODAY >= LOJA.prendas.de && TODAY <= LOJA.prendas.ate) ? a.fimLoja.depois : a.fimLoja);

function renderArtigo(a) {
  const pathRel = `revista/${a.slug}/`;
  const url = CONFIG.SITE_URL + pathRel;
  // Sem capa (ainda sem foto aprovada): sem figura nem imagem no schema; o og:image fica o logótipo.
  const imgAbs = a.capa ? CONFIG.SITE_URL + a.capa.src : null;
  const editorial = a.editorial === true;
  const rubrica = RUBRICAS[a.rubrica];
  if (a.rubrica && !rubrica) throw new Error(a.slug + ": rubrica desconhecida");
  if (rubrica) {
    if (!a.capa) throw new Error(a.slug + ": falta a capa editorial");
    [a.capa, ...a.seccoes.map((s) => s.foto).filter(Boolean)].forEach(validarImagemEditorial);
  }
  const escolhas = editorial ? [] : a.escolhas.map(produto);
  const selecao = editorial ? [...new Set(a.seccoes.map((s) => s.produto).filter(Boolean))].map(produto) : [];
  const ctxGuia = { naPagina: editorial ? selecao.map((p) => p.slug) : a.escolhas, root: "../../" };
  const autora = autoraDe(a);
  if (!editorial && !CATEGORIAS[escolhas[0].categoria]) throw new Error(`${a.slug}: a categoria "${escolhas[0].categoria}" não existe em CATEGORIAS (build.js) — criar a categoria da loja antes do guia`);
  const toc = (editorial ? [] : [["escolhas", `As ${escolhas.length} escolhas`]]).concat(a.comparar ? [["lado-a-lado", a.comparar.titulo]] : [], a.seccoes.map((s) => [s.id, s.titulo]), selecao.length ? [["lista-de-compras", "Os produtos deste visual"]] : [], [["perguntas", "Perguntas frequentes"]]);

  // 03/12 (redesign da revista): abertura de revista em papel (kicker, título grande, entrada em itálico, assinatura
  // discreta) com a capa ao lado no computador; o corpo numa coluna de leitura com o índice fixo à esquerda
  // (no telemóvel, dobrado) e os elementos largos (cartões, tabela, fotos, destaques) a sair da coluna para a direita.
  // Texto, títulos, links e JSON-LD iguais aos de antes.
  const main = `<article class="rv-art">
<header class="rv-open${a.capa ? "" : " rv-open--text"}">
  <div class="container rv-open-grid">
    <div class="rv-open-text">
      ${migalhas([["Início", "../../"], ["Revista", "../"], ...(rubrica ? [[rubrica.nome, "../" + a.rubrica + "/"]] : []), [a.migalha || a.h1]])}
      <p class="rv-kicker">${esc(a.eyebrow)}</p>
      <h1 class="rv-open-title">${esc(a.h1)}</h1>
      <p class="rv-dek">${esc(a.lead)}</p>
      <p class="rv-byline">${monograma(autora, "xs")}<span>Por <a class="m-byline" href="../../autoras/${autora.slug}/">${esc(autora.nome)}</a></span>${SEP}<time datetime="${a.publicado}">${dataPt(a.publicado)}</time>${SEP}<span>${esc(a.leitura)} de leitura</span></p>
    </div>
    ${a.capa ? `<figure class="rv-open-media">
      ${fotoCapa(a, "../../", { sizes: "(max-width: 1099px) 100vw, 720px", alt: true, eager: true })}
      <figcaption>${creditoImagem(a.capa)}</figcaption>
    </figure>` : ""}
  </div>
</header>
<div class="container">
<div class="m-article rv-grid">${editorial ? "" : `
  <section class="m-quick" aria-labelledby="resposta-rapida">
    <h2 id="resposta-rapida">Resposta rápida</h2>
    <ul class="m-quick-list">${a.respostaRapida.map(([quando, slug]) => `<li><a href="#${slug}"><span class="m-quick-if">${esc(quando)}</span><span class="m-quick-pick">${esc(produto(slug).nome)}</span></a></li>`).join("")}</ul>
  </section>
`}${editorial ? (selecao.length ? `<p class="m-disclosure">${AVISO_AFILIADO} <a href="#lista-de-compras">Ver os produtos deste visual</a></p>` : "") : `
  <p class="m-disclosure">${AVISO_AFILIADO} Escolhidos a dedo entre os mais vendidos, com os dados de cada marca. <a href="#como-escolhemos">Como escolhemos</a></p>
`}
  <nav class="rv-toc" aria-label="Neste guia">
    <details class="rv-toc-box">
      <summary class="rv-toc-sum">Neste guia <span class="rv-toc-n">${toc.length} secções</span></summary>
      <ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join("")}</ol>
    </details>
  </nav>
  <script>(function (d) { if (d && window.matchMedia && matchMedia("(min-width: 1100px)").matches) d.open = true; })(document.querySelector(".rv-toc-box"));</script>${editorial ? "" : `

${testeHtml(a)}

  <section id="escolhas" class="m-section m-section--n">
    <h2>As ${escolhas.length} escolhas</h2>
    <p>${a.lojasOficiais ? `Todas estão à venda na Amazon.es, vendidas pela loja oficial de cada marca, com envio da Amazon, ou pela própria Amazon (confirmado a ${dataPt(a.confirmado || a.modificado)}).` : `Todas estão à venda e são enviadas pela própria Amazon.es (confirmado a ${dataPt(a.confirmado || a.modificado)}).`} Cada uma resolve uma situação diferente: lê o "Compra este se" e o "Evita este se" antes de escolher.</p>
    <div class="m-picks">${escolhas.map((p, i) => cartaoEscolha(p, "h3", { numero: i + 1, ctx: ctxGuia })).join("\n")}</div>
  </section>

${ladoALadoHtml(a, escolhas)}`}

${a.seccoes.map((s) => seccaoHtml(s, ctxGuia)).join("\n\n")}${selecao.length ? `
  <section id="lista-de-compras" class="m-section m-section--n" data-oc-secao="lista-de-compras">
    <h2>Os produtos deste visual</h2>
    <p>As escolhas de ${esc(autora.nome)} para acompanhares o tutorial. Na loja Mundo Dela encontras a ficha de cada produto. A compra é feita na Amazon.es.</p>
    <ul class="rv-shopping-list">${selecao.map((p) => `<li id="${p.slug}">
      ${marcaFoto(p.asin, "teste")}
      <div><h3><a href="../../loja/${p.categoria}/#${p.slug}">${esc(p.nome)}</a></h3>
        <p>${esc(p.papel)}</p>
        <a class="m-bq-buy" href="${amazonUrl(p.asin)}" ${AMAZON_REL} aria-label="${esc(p.nome)}: ver preço na Amazon.es">Ver preço na Amazon.es <span aria-hidden="true">↗</span></a>
      </div>
    </li>`).join("\n")}</ul>
  </section>` : ""}

  <section id="perguntas" class="m-section m-section--n m-faq">
    <h2>Perguntas frequentes</h2>
${a.faq.map(([q, r]) => `    <details><summary>${esc(q)}</summary><p>${textoLigado(r, ctxGuia)}</p></details>`).join("\n")}
  </section>${editorial ? "" : `

  <section id="como-escolhemos" class="m-section m-method">
    <h2>Como escolhemos</h2>
    <p>Começamos pelo que as pessoas procuram em Portugal${EM_LEITURA.includes(a.slug) ? " (sugestões do Google e Google Trends)" : ""} e pelo que mais se compra na Amazon.es. Depois lemos o que cada marca publica sobre os seus modelos, confirmamos que estão à venda e são enviados pela própria Amazon, e dizemos-te para quem serve cada um e onde fica aquém. Nenhuma marca paga para aparecer aqui. ${AVISO_AFILIADO}</p>
  </section>`}

  <aside class="m-signature" aria-label="${autora.masculino ? "Sobre o convidado" : "Sobre a autora"}">
    ${monograma(autora, "m")}
    <div>
      <p class="m-signature-name">Texto de <a href="../../autoras/${autora.slug}/">${esc(autora.nome)}</a></p>
      <p class="m-signature-role">${esc(autora.papel)} · <a href="../../autoras/">Redação ${esc(CONFIG.SITE_NAME)}</a></p>
    </div>
  </aside>

  ${editorial ? "" : `<aside class="m-next">
${a.fimLoja
    ? `    <p>${esc(fimLojaDe(a).texto)}</p>
    <a class="btn btn-secondary" href="../../${fimLojaDe(a).href}">${esc(fimLojaDe(a).botao)}</a>`
    : `    <p>Queres ver só ${esc(CATEGORIAS[escolhas[0].categoria].plural)}, lado a lado?</p>
    <a class="btn btn-secondary" href="../../loja/${escolhas[0].categoria}/">Ver ${esc(CATEGORIAS[escolhas[0].categoria].plural)} na loja</a>`}
  </aside>`}
${cabeleireirosHtml(a)}</div>
</div>
${relacionadosHtml(a)}
</article>`;

  return page({
    path: pathRel,
    page: "article",
    slug: a.slug,
    title: a.titulo + " | " + CONFIG.SITE_NAME,
    description: a.description,
    ogType: "article",
    ogImage: imgAbs || undefined,
    navCurrent: "revista/",
    // revista.css e revista.js só na revista (03/12); guia.js só nos guias com teste.
    extraHead: cssRevista("../../") + (selecao.length ? `  <link rel="stylesheet" href="../../${versao("lista-editorial.css")}" />\n` : "") + `  <script defer src="../../${versao("revista.js")}"></script>\n` + (a.quiz ? `  <script defer src="../../${versao("guia.js")}"></script>\n` : ""),
    main,
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "BlogPosting",
        headline: a.h1, description: a.description, ...(imgAbs ? { image: a.capa.direitos?.tipo === "fotografia" ? {
          "@type": "ImageObject", contentUrl: imgAbs, license: a.capa.direitos.urlLicenca, sameAs: a.capa.direitos.fonte,
          creator: { "@type": "Person", name: a.capa.direitos.autor }, creditText: a.capa.direitos.autor,
          caption: a.capa.legenda, width: a.capa.largura, height: a.capa.altura
        } : imgAbs } : {}), mainEntityOfPage: url,
        datePublished: a.publicado, dateModified: a.modificado, inLanguage: "pt-PT",
        author: { "@type": "Person", name: autora.nome, url: CONFIG.SITE_URL + "autoras/" + autora.slug + "/" },
        publisher: { "@type": "Organization", name: CONFIG.SITE_NAME, url: CONFIG.SITE_URL, logo: { "@type": "ImageObject", url: CONFIG.SITE_URL + "imagens/logo-mundodela-512.png" } }
      },
      {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: CONFIG.SITE_URL },
          { "@type": "ListItem", position: 2, name: "Revista", item: CONFIG.SITE_URL + "revista/" },
          ...(rubrica ? [{ "@type": "ListItem", position: 3, name: rubrica.nome, item: CONFIG.SITE_URL + "revista/" + a.rubrica + "/" }] : []),
          { "@type": "ListItem", position: rubrica ? 4 : 3, name: a.h1, item: url }
        ]
      },
      {
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: a.faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: semMencoes(r) } }))
      }
    ]
  });
}
// ── Diretório: um bloco por tipo de espaço (data/categorias.js) ──────────────
// Regras: a página de cidade de um tipo conta as fichas cujo tipo PRINCIPAL é esse (≥ MIN_FICHAS_CIDADE);
// uma ficha só tem página quando o seu tipo principal tem página na cidade dela; as fichas com esse tipo
// como secundário também aparecem na lista (ex.: cabeleireiro que também faz unhas). Sem fichas, nada.
const principalDe = (c) => DIR.categoriasDe(c)[0];
const cidadesComTipo = {}; // tipo → Set de cidades com página
for (const tipo of Object.keys(DIR.DIRETORIO)) {
  const conta = {};
  for (const c of FICHAS) if (principalDe(c) === tipo) conta[c.city] = (conta[c.city] || 0) + 1;
  cidadesComTipo[tipo] = new Set(Object.keys(conta).filter((n) => conta[n] >= DIR.MIN_FICHAS_CIDADE));
}
const comPerfil = FICHAS.filter((c) => cidadesComTipo[principalDe(c)].has(c.city));
const paginasDir = {}; // tipo → { cidade → fichas }, pela ordem de DIR.CIDADES (ordem do hub e da homepage)
for (const [tipo, cat] of Object.entries(DIR.DIRETORIO)) {
  paginasDir[tipo] = Object.fromEntries(Object.keys(DIR.CIDADES).filter((n) => cidadesComTipo[tipo].has(n))
    .map((n) => [n, comPerfil.filter((c) => c.city === n && DIR.categoriasDe(c).includes(tipo))]));
}

// 05/12 (revisão: a revista e o diretório não se ligavam): os guias de cabelo acabam com as cidades do diretório,
// e cada página de cidade lista os guias de cabelo. Só links; os guias de prendas (fimLoja) ficam de fora.
const GUIAS_CABELO = ARTIGOS.filter((a) => temaDe(a) === "cabelo" && !a.fimLoja && !a.editorial);
const CIDADES_CAB = paginasDir.cabeleireiro;
// 30/12 (aprovado pelo utilizador): com 84 cidades, a lista ocupava 1942 px no telemóvel. Ficam as 12 com mais salões,
// pela ordem do diretório, e a ligação para todas. As outras continuam ligadas na homepage e em `cabeleireiros/`.
const MAX_CIDADES_GUIA = 12;
const CIDADES_GUIA = Object.keys(CIDADES_CAB).map((n, i) => [n, CIDADES_CAB[n].length, i])
  .sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, MAX_CIDADES_GUIA).sort((a, b) => a[2] - b[2]).map((x) => x[0]);
function cabeleireirosHtml(a) {
  if (!GUIAS_CABELO.includes(a)) return "";
  const nomes = Object.keys(CIDADES_CAB);
  if (!nomes.length) return "";
  const total = new Set(Object.values(CIDADES_CAB).flat()).size;
  return `  <aside class="m-also m-also--dir" aria-labelledby="encontra-cabeleireiro">
    <h2 id="encontra-cabeleireiro">Encontra um cabeleireiro</h2>
    <p>Para o corte, a cor ou o que não se resolve em casa: ${total} salões em ${nomes.length} cidades, confirmados um a um, com morada e mapa.</p>
    <div class="m-also-links">${CIDADES_GUIA.map((n) => `<a href="../../${DIR.DIRETORIO.cabeleireiro.pasta}/${DIR.CIDADES[n].slug}/">${esc(n)} <span>${CIDADES_CAB[n].length}</span></a>`).join("")}${nomes.length > CIDADES_GUIA.length ? `<a href="../../${DIR.DIRETORIO.cabeleireiro.pasta}/">Todas as ${nomes.length} cidades</a>` : ""}</div>
  </aside>
`;
}
// Capas verticais ou quase quadradas são cortadas em todo o lado (3:2 na homepage, 16:9 na loja, 4:3 no guia):
// sem foco em FOCO_CAPA, o corte ao centro tira a cara. Ver as páginas depois de pôr o foco (README, «Fotos cortadas»).
for (const a of ARTIGOS) if (a.capa && a.capa.largura / a.capa.altura < 1.3 && !FOCO_CAPA[a.capa.src]) throw new Error(`${a.slug}: a capa ${a.capa.src} é vertical (${a.capa.largura}×${a.capa.altura}) e não tem foco em FOCO_CAPA (build.js)`);
for (const a of ARTIGOS) write(`revista/${a.slug}/index.html`, renderArtigo(a));

// ── Revista: índice ─────────────────────────────────────────
const revistaIndexavel = ARTIGOS.length >= MIN_ITENS_INDEX;
// Só com cabelo, a revista fala de cabelo; com mais temas (unhas, pele…), passa a secções por tema.
const temasRevista = porTema(ARTIGOS);
const revistaSoCabelo = temasRevista.length <= 1;
const cartaoArtigo = (a, h) => `    <article class="m-card m-card--article">
      ${a.capa ? `<img src="../${a.capa.src.replace(/.jpg$/, "-480.jpg")}" srcset="../${a.capa.src.replace(/.jpg$/, "-480.jpg")} 480w, ../${a.capa.src} ${a.capa.largura}w" sizes="(max-width: 640px) 110px, (max-width: 860px) 100vw, 380px" width="${a.capa.largura}" height="${a.capa.altura}" alt="" loading="lazy" decoding="async"${focoCapa(a.capa.src)} />` : ""}
      <span class="m-tag">${esc(a.eyebrow)}</span>
      <${h}><a href="${a.slug}/">${esc(a.h1)}</a></${h}>
      <p>${esc(a.description)}</p>
    </article>`;
// Índice da revista (redesign de 03/12): em vez de uma grelha de cartões iguais, uma página com ritmo de revista.
// Cabeçalho em papel com os temas; a capa (fotografia grande) e os acabados de publicar; uma secção por tema, cada
// uma com a sua composição (mosaico, faixa ameixa, postal), escolhida pelo número de guias; e a redação no fim.
// Capa: o guia de prendas enquanto a loja está na janela das prendas (LOJA.prendas); fora dela, o mais recente.
// Como na loja, o site é estático: a capa só muda num build depois da data.
const naJanelaPrendas = !!LOJA.prendas && TODAY >= LOJA.prendas.de && TODAY <= LOJA.prendas.ate;
const capaRevista = (naJanelaPrendas && ARTIGOS.find((a) => a.slug === LOJA.prendas.guia && a.capa)) || ARTIGOS.find((a) => a.capa) || ARTIGOS[0];
const acabados = ARTIGOS.filter((a) => a !== capaRevista).slice(0, 4);
const revistaAtualizada = ARTIGOS.map((a) => a.modificado || a.publicado).sort().pop();
const pad2 = (n) => String(n).padStart(2, "0");
const nGuias = (n) => `${n} ${n === 1 ? "guia" : "guias"}`;
// "Guia de compra · Aparelhos" → "Aparelhos" (dentro de uma secção, o tema já está no título da secção).
const subKicker = (a) => a.eyebrow.split(" · ").pop();
// Uma história do índice. tipo: lead, feature, medium, compact, band, solo, row, latest.
// o: { h (nível do título), sizes (com foto), eager, kicker (texto; false = sem), n (número), dek, leitura, meta (HTML) }.
function historia(a, tipo, o = {}) {
  const h = o.h || "h3";
  const media = a.capa && o.sizes ? `\n    <div class="rv-story-media">${fotoCapa(a, "../", { sizes: o.sizes, eager: o.eager })}</div>` : "";
  const kicker = o.kicker === false ? "" : `<p class="rv-kicker">${esc(o.kicker || a.eyebrow)}</p>`;
  const meta = o.meta != null ? o.meta : `Por ${esc(autoraDe(a).nome)}${o.leitura ? SEP + esc(a.leitura) + " de leitura" : ""}`;
  return `<article class="rv-story rv-story--${tipo}${a.capa && o.sizes ? "" : " rv-story--sem-foto"}">${media}
    <div class="rv-story-body">
      ${o.n ? `<span class="rv-story-n" aria-hidden="true">${o.n}</span>` : ""}${kicker}
      <${h} class="rv-story-title"><a href="${a.slug}/">${esc(a.h1)}</a></${h}>${o.dek ? `
      <p class="rv-story-dek">${esc(a.description)}</p>` : ""}${meta ? `
      <p class="rv-by">${meta}</p>` : ""}
    </div>
  </article>`;
}
// Secções por tema. Composição pelo número de guias: 1 = postal (texto e foto lado a lado), 2–3 = linhas,
// 4 ou mais = mosaico e faixa ameixa alternados, para a página não repetir a mesma peça.
const temasGrandes = temasRevista.filter(([, xs]) => xs.length >= 4).map(([t]) => t);
function seccaoTema([t, xs]) {
  // A capa da revista já está no topo: dentro do tema vai para o fim (sem perder o lugar no índice do tema).
  const itens = [...xs.filter((a) => a !== capaRevista), ...xs.filter((a) => a === capaRevista)];
  const n = itens.length;
  const variante = n === 1 ? "solo" : n <= 3 ? "duo" : (temasGrandes.indexOf(t) % 2 ? "band" : "mosaic");
  const autoras = [...new Set(itens.map(autoraDe))];
  let corpo;
  if (variante === "mosaic") {
    const [f, ...resto] = itens;
    const medios = resto.slice(0, 2);
    const compactos = resto.slice(2);
    corpo = `<div class="rv-mosaic">
  ${historia(f, "feature", { sizes: "(max-width: 899px) 100vw, 720px", kicker: subKicker(f), dek: true, leitura: true })}
  <div class="rv-mosaic-side">
  ${medios.map((a) => historia(a, "medium", { sizes: "(max-width: 699px) 100vw, (max-width: 899px) 50vw, 440px", kicker: subKicker(a) })).join("\n  ")}
  </div>${compactos.length ? `
  <ul class="rv-compact">
${compactos.map((a) => `  <li>${historia(a, "compact", { sizes: "200px", kicker: subKicker(a), meta: "" })}</li>`).join("\n")}
  </ul>` : ""}
</div>`;
  } else if (variante === "band") {
    corpo = `<ol class="rv-band-list">
${itens.map((a, k) => `  <li>${historia(a, "band", { sizes: "(max-width: 699px) 130vw, 500px", kicker: false, n: pad2(k + 1), meta: `${esc(a.leitura)} de leitura` })}</li>`).join("\n")}
</ol>`;
  } else if (variante === "solo") {
    corpo = historia(itens[0], "solo", { sizes: "(max-width: 899px) 100vw, 680px", dek: true, leitura: true });
  } else {
    corpo = `<div class="rv-duo">
${itens.map((a) => historia(a, "row", { sizes: "(max-width: 699px) 100vw, 440px", dek: true, leitura: true })).join("\n")}
</div>`;
  }
  return `<section class="rv-sec rv-sec--${variante}" id="tema-${t}" aria-labelledby="tema-${t}-titulo">
<div class="container">
  <header class="rv-sec-head">
    <h2 id="tema-${t}-titulo">${esc(TEMAS[t].nome)}</h2>
    <p class="rv-sec-meta"><span class="rv-sec-n">${nGuias(n)}</span><span class="rv-sec-by"><span class="rv-sec-monos">${autoras.map((u) => monograma(u, "xs")).join("")}</span><span>Por ${listaPt(autoras.map((u) => esc(u.nome)))}</span></span></p>
  </header>
  ${corpo}
</div>
</section>`;
}
const tituloRevista = revistaSoCabelo ? ["Guias para ", "o teu cabelo"] : ["Guias para ", "cuidares de ti"];
const rubricasAtivas = Object.entries(RUBRICAS).filter(([slug]) => ARTIGOS.some((a) => a.rubrica === slug));
for (const [slug, rubrica] of rubricasAtivas) {
  const artigos = ARTIGOS.filter((a) => a.rubrica === slug);
  const rel = "revista/" + slug + "/";
  const url = CONFIG.SITE_URL + rel;
  const caminho = [["Início", CONFIG.SITE_URL], ["Revista", CONFIG.SITE_URL + "revista/"], [rubrica.nome, url]];
  write(rel + "index.html", page({
    path: rel, page: "hub", navCurrent: "revista/", noindex: artigos.length < MIN_ITENS_INDEX,
    title: rubrica.nome + " | " + CONFIG.SITE_NAME, description: rubrica.descricao,
    extraHead: cssRevista("../../") + `  <link rel="stylesheet" href="../../${versao("rubricas.css")}" />\n`,
    ogImage: CONFIG.SITE_URL + artigos[0].capa.src,
    main: `<div class="rv-index">
<header class="rv-mast"><div class="container">
  ${migalhas([["Início", "../../"], ["Revista", "../"], [rubrica.nome]])}
  <div class="rv-mast-grid"><h1 class="rv-mast-title">${esc(rubrica.nome)}</h1>
    <p class="rv-mast-lead">${esc(rubrica.descricao)}</p></div>
</div></header>
<div class="container rv-rubrica-lista">
${artigos.map((a) => `<article class="rv-story">
  <div class="rv-story-media">${fotoCapa(a, "../../", { sizes: "(min-width: 1200px) 420px, (min-width: 800px) 48vw, calc(100vw - 32px)", eager: a === artigos[0] })}</div>
  <div class="rv-story-body"><p class="rv-kicker">${esc(TEMAS[temaDe(a)].nome)}</p>
    <h2 class="rv-story-title"><a href="../${a.slug}/">${esc(a.h1)}</a></h2>
    <p class="rv-dek">${esc(a.lead)}</p><p class="rv-by">Por ${esc(autoraDe(a).nome)}${SEP}${esc(a.leitura)} de leitura</p>
  </div></article>`).join("\n")}
</div></div>`,
    jsonLd: [
      { "@context": "https://schema.org", "@type": "CollectionPage", name: rubrica.nome, url, description: rubrica.descricao,
        inLanguage: "pt-PT", hasPart: artigos.map((a) => ({ "@type": "BlogPosting", headline: a.h1, url: CONFIG.SITE_URL + "revista/" + a.slug + "/" })) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: caminho.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }
    ]
  }));
}
write("revista/index.html", page({
  path: "revista/",
  page: "hub",
  noindex: !revistaIndexavel,
  title: (revistaSoCabelo ? "Revista: guias para o teu cabelo" : "Revista: guias de beleza e cuidados") + " | " + CONFIG.SITE_NAME,
  description: revistaSoCabelo
    ? "Guias práticos para escolher aparelhos e cuidados para o teu cabelo, sem conversa de catálogo."
    : `Guias práticos de ${listaPt(temasRevista.map(([t]) => TEMAS[t].nome.toLowerCase()))}: o que comprar, como usar e o que cada opção faz bem e onde fica aquém.`,
  extraHead: cssRevista("../"),
  main: `<div class="rv-index">
<header class="rv-mast">
<div class="container">
  ${migalhas([["Início", "../"], ["Revista"]])}
  <div class="rv-mast-grid">
    <div class="rv-mast-main">
      <p class="rv-mast-kicker">Revista ${esc(CONFIG.SITE_NAME)}</p>
      <h1 class="rv-mast-title">${esc(tituloRevista[0])}<em>${esc(tituloRevista[1])}</em></h1>
    </div>
    <div class="rv-mast-aside">
      <p class="rv-mast-lead">Cabelo, pele, unhas e maquilhagem, explicados com calma, para escolheres bem e usares melhor.</p>
      <p class="rv-mast-meta">${nGuias(ARTIGOS.length)}${SEP}atualizada a ${dataPt(revistaAtualizada)}</p>
    </div>
  </div>${temasRevista.length > 1 ? `
  <nav class="rv-themes" aria-label="Temas da revista">${temasRevista.map(([t, xs]) => `<a href="#tema-${t}">${esc(TEMAS[t].nome)}<span class="rv-themes-n">${xs.length}<span class="sr-only"> ${xs.length === 1 ? "guia" : "guias"}</span></span></a>`).join("")}${rubricasAtivas.map(([slug, r]) => `<a class="rv-themes-rubrica" href="${slug}/">${esc(r.nome)}<span aria-hidden="true"> →</span></a>`).join("")}</nav>` : ""}
</div>
</header>

<section class="rv-cover" aria-label="Capa da revista">
<div class="container">
  ${historia(capaRevista, "lead", { h: "h2", sizes: "(max-width: 899px) 100vw, 760px", eager: true, dek: true, leitura: true })}
  <div class="rv-latest">
    <h2 class="rv-latest-t">Acabados de publicar</h2>
    <ol class="rv-latest-list">
${acabados.map((a, k) => `      <li>${historia(a, "latest", { kicker: TEMAS[temaDe(a)].nome, n: pad2(k + 1), meta: `<time datetime="${a.publicado}">${dataPt(a.publicado)}</time>` })}</li>`).join("\n")}
    </ol>
  </div>
</div>
</section>

${temasRevista.map(seccaoTema).join("\n\n")}

<section class="rv-team" aria-labelledby="rv-team-t">
<div class="container">
  <div class="rv-team-head">
    <h2 id="rv-team-t">A redação</h2>
    <a class="rv-team-all" href="../autoras/">Conhecer a redação →</a>
  </div>
  <ul class="rv-team-list">
${AUTORAS.map((u) => `    <li>${monograma(u, "m")}<div><a class="rv-team-name" href="../autoras/${u.slug}/">${esc(u.nome)}</a><p class="rv-team-role">${esc(u.papel)}</p><p class="rv-team-n">${nGuias(ARTIGOS.filter((a) => autoraDe(a) === u).length)}</p></div></li>`).join("\n")}
  </ul>
</div>
</section>
</div>`
}));

// ── Loja: categorias e índice ───────────────────────────────
// "Mais na loja": as outras categorias, primeiro as do mesmo tema. Liga a loja por dentro.
function maisNaLoja(cat, info) {
  const outras = Object.entries(CATEGORIAS).filter(([c]) => c !== cat);
  const ordem = [...outras.filter(([, i]) => temaDe(i) === temaDe(info)), ...outras.filter(([, i]) => temaDe(i) !== temaDe(info))];
  if (!ordem.length) return "";
  return `  <section class="m-section m-rel" aria-labelledby="mais-loja">
    <h2 id="mais-loja">Mais na boutique</h2>
    <ul class="m-rel-cats">${ordem.map(([c, i]) => `<li><a href="../${c}/">${esc(i.vitrine || i.titulo)}</a></li>`).join("")}</ul>
  </section>`;
}
for (const [cat, info] of Object.entries(CATEGORIAS)) {
  const itens = PRODUTOS.filter((p) => p.categoria === cat);
  const guia = ARTIGOS.find((a) => a.slug === info.guia);
  // Outros guias com produtos desta categoria (campo `guia` do produto).
  const outrosGuias = [...new Set(itens.map((p) => p.guia).filter(Boolean))].map((s) => ARTIGOS.find((a) => a.slug === s));
  write(`loja/${cat}/index.html`, page({
    path: `loja/${cat}/`,
    page: "category",
    slug: cat,
    // As escolhas repetem as do guia: a página fica fora do Google até a loja ter conteúdo próprio.
    noindex: true,
    title: info.titulo + " | Loja " + CONFIG.SITE_NAME,
    description: info.lead,
    navCurrent: "loja/",
    main: `${cabeca({
    crumbs: [["Início", "../../"], ["Loja", "../"], [info.vitrine || info.titulo]],
    h1: info.vitrine || info.titulo,
    lead: esc(info.lead),
    meta: guia ? `<a href="../../revista/${guia.slug}/">Não sabes qual escolher? Lê o guia →</a>` : ""
  })}
<div class="container m-hub">
  <section class="m-bq-section" aria-labelledby="escolhas-titulo">
    <div class="m-bq-intro">
      <p class="m-shop-eyebrow">${itens.length} ${itens.length === 1 ? "produto" : "produtos"}</p>
      <h2 id="escolhas-titulo">Escolhas da Redação</h2>
      ${guia ? `<p class="m-bq-by">${monograma(autoraDe(guia), "s")}<span>Selecionados por <a href="../../autoras/${autoraDe(guia).slug}/">${esc(autoraDe(guia).nome)}</a> para o <a href="../../revista/${guia.slug}/">guia ${esc(info.plural.replace(/^(os|as) /, "d$1 "))}</a>${outrosGuias.map((g) => ` e para o guia <a href="../../revista/${g.slug}/">${esc(g.migalha || g.h1)}</a>`).join("")}.</span></p>` : ""}
    </div>
    <div class="m-bq-grid">
    ${itens.map((p) => cartaoBoutique(p, "h3", { root: "../../", id: true, ctx: { naPagina: itens.map((x) => x.slug), root: "../../" } })).join("\n    ")}
    </div>
  </section>
${maisNaLoja(cat, info)}
  <p class="m-disclosure m-disclosure--fim">${AVISO_AFILIADO} Nenhuma marca paga para aparecer aqui.</p>
</div>`
  }));
}
const temasLoja = porTema(Object.entries(CATEGORIAS).map(([cat, info]) => ({ ...info, cat })));
const lojaSoCabelo = temasLoja.length <= 1;
// ── Loja: página principal (dados e razões em data/loja.js) ──
// Montra que encaminha: cada cartão leva à Amazon e ao produto dentro do guia, onde se vende (OndeCortar,
// nov. 2026: 78% dos cliques Amazon nos guias). Coleções e prendas são secções desta página, sem URL próprio.
const naJanela = (x) => !!x && TODAY >= x.de && TODAY <= x.ate;
const heroLoja = LOJA.hero.campanhas.find(naJanela) || LOJA.hero.padrao;
const prendasAtivas = naJanela(LOJA.prendas);
const miniatura = (src) => src.replace(/\.jpg$/, "-480.jpg");
const produtosDe = (slugs) => slugs.map(produto);
// Cada produto aparece uma só vez na montra (03/12: as coleções repetiam 7 dos "mais comprados").
{
  const vistos = new Map();
  const blocos = [["mais comprados", LOJA.maisComprados], ["prendas", LOJA.prendas ? LOJA.prendas.produtos : []],
    ...LOJA.colecoes.map((c) => [`coleção ${c.id}`, c.produtos])];
  for (const [bloco, slugs] of blocos) for (const slug of slugs) {
    if (vistos.has(slug)) throw new Error(`loja.js: "${slug}" aparece em "${vistos.get(slug)}" e em "${bloco}": cada produto só uma vez na montra`);
    vistos.set(slug, bloco);
  }
}
const fotoCategoria = (cat) => { const g = guiaDaCategoria(cat); return g && !g.rubrica ? g.capa : null; };
const tileCategoria = (cat, info) => {
  const capa = fotoCategoria(cat);
  const n = PRODUTOS.filter((p) => p.categoria === cat).length;
  return `<a class="m-tile" href="${cat}/">${capa ? `<img src="../${miniatura(capa.src)}" width="480" height="270" alt="" loading="lazy" decoding="async"${focoCapa(capa.src)} />` : ""}<span class="m-tile-name">${esc(info.vitrine || info.titulo)}</span><span class="m-tile-n">${n} ${n === 1 ? "produto" : "produtos"}</span></a>`;
};
const datasMaisComprados = produtosDe(LOJA.maisComprados).map((p) => p.fonte.data).sort();
const periodoPt = (a, b) => {
  const [, ma, da] = a.split("-").map(Number); const [yb, mb, db] = b.split("-").map(Number);
  return ma === mb ? `${da} a ${db} de ${MESES[mb - 1]} de ${yb}` : `${da} de ${MESES[ma - 1]} a ${db} de ${MESES[mb - 1]} de ${yb}`;
};
const secaoLoja = (id, eyebrow, titulo, texto, corpo, extra) => `  <section class="m-shop-section" id="${id}" data-oc-secao="${id}" aria-labelledby="${id}-titulo">
    <div class="m-shop-head">
      ${eyebrow ? `<p class="m-shop-eyebrow">${esc(eyebrow)}</p>` : ""}
      <h2 id="${id}-titulo">${esc(titulo)}</h2>
      ${texto ? `<p class="m-shop-lead">${texto}</p>` : ""}
    </div>
${corpo}
${extra || ""}
  </section>`;
const filaProdutos = (ps) => `    <div class="m-shop-row m-bq-row">
    ${ps.map((p) => cartaoBoutique(p, "h3", { root: "../", assinatura: true })).join("\n    ")}
    </div>`;
const capaHero = ["secadores", "vernizes", "retinol"].map(fotoCategoria).filter(Boolean);
const guiasLoja = ARTIGOS.filter((a) => !a.rubrica).slice(0, 4);
const LOJA_DESC = "Secadores, pranchas, óleos, máscaras, protetores solares, cremes hidratantes, contorno de olhos, retinol, séruns de vitamina C, cosmética coreana e vernizes efeito gel escolhidos a dedo, com o que cada um faz bem e onde fica aquém.";
write("loja/index.html", page({
  path: "loja/",
  page: "store",
  noindex: Object.keys(CATEGORIAS).length < MIN_ITENS_INDEX,
  title: "Loja: cabelo, pele e unhas, escolhidos a dedo | " + CONFIG.SITE_NAME,
  description: LOJA_DESC,
  jsonLd: [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: "Loja " + CONFIG.SITE_NAME, description: LOJA_DESC, url: CONFIG.SITE_URL + "loja/", inLanguage: "pt-PT" },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: CONFIG.SITE_URL },
        { "@type": "ListItem", position: 2, name: "Loja", item: CONFIG.SITE_URL + "loja/" }
      ]
    }
  ],
  main: `<header class="m-shop-hero" data-oc-secao="hero">
  <div class="container m-shop-hero-grid">
    <div>
      <nav class="m-crumbs" aria-label="Caminho"><a href="../">Início</a><span aria-hidden="true">›</span><span aria-current="page">Loja</span></nav>
      <h1>${esc(heroLoja.titulo)}</h1>
      <p class="m-shop-hero-lead">${esc(heroLoja.texto)}</p>
      <div class="m-shop-hero-cta">
        <a class="btn btn-primary" href="${heroLoja.botao[1]}">${esc(heroLoja.botao[0])}</a>
        ${heroLoja.botao2 ? `<a class="btn btn-secondary" href="${heroLoja.botao2[1]}">${esc(heroLoja.botao2[0])}</a>` : ""}
      </div>
      <nav class="m-shop-chips" aria-label="Atalhos da loja">
        ${prendasAtivas ? `<a class="m-home-chip" href="#prendas">Prendas de Natal</a>` : ""}
        <a class="m-home-chip" href="#mais-comprados">Os mais comprados</a>
        ${temasLoja.map(([t]) => `<a class="m-home-chip" href="#tema-${t}">${esc(TEMAS[t].nome)}</a>`).join("\n        ")}
        <a class="m-home-chip" href="#colecoes">Coleções</a>
      </nav>
    </div>
    ${capaHero.length ? `<div class="m-shop-mosaic" aria-hidden="true">${capaHero.map((c) => `<img src="../${miniatura(c.src)}" width="480" height="270" alt="" decoding="async"${focoCapa(c.src)} />`).join("")}</div>` : ""}
  </div>
</header>
<div class="container m-shop">
${prendasAtivas ? secaoLoja("prendas", "Natal", LOJA.prendas.titulo, esc(LOJA.prendas.texto), filaProdutos(produtosDe(LOJA.prendas.produtos)),
    LOJA.prendas.guia && ARTIGOS.some((a) => a.slug === LOJA.prendas.guia) ? `    <p class="m-shop-more"><a class="m-card-link" href="../revista/${LOJA.prendas.guia}/">Lê o guia das prendas de Natal →</a></p>` : "") : ""}
${secaoLoja("mais-comprados", `Na Amazon.es, de ${periodoPt(datasMaisComprados[0], datasMaisComprados[datasMaisComprados.length - 1])}`, "Os mais comprados de cada categoria",
    "O produto mais comprado em cada categoria, entre os vendidos e enviados pela própria Amazon.", filaProdutos(produtosDe(LOJA.maisComprados)))}
${secaoLoja("categorias", "Por categoria", "A Nossa Seleção", "Cada categoria reúne as escolhas de um guia da revista.", temasLoja.map(([t, xs]) => `    <div class="m-tiles-group" id="tema-${t}">
      <h3>${esc(TEMAS[t].nome)}</h3>
      <div class="m-tiles">${xs.map((i) => tileCategoria(i.cat, i)).join("")}</div>
    </div>`).join("\n"))}
  <div id="colecoes" class="m-shop-anchor"></div>
${LOJA.colecoes.map((c) => secaoLoja(c.id, "Coleção", c.titulo, esc(c.texto), filaProdutos(produtosDe(c.produtos)))).join("\n")}
${secaoLoja("guias", "Revista", "Antes de escolher, lê o guia", "Cada guia explica o que muda entre os produtos e qual serve para ti.", `    <div class="m-cards">
${guiasLoja.map((a) => `      <article class="m-card m-card--article">
        ${a.capa ? `<img src="../${miniatura(a.capa.src)}" width="480" height="270" alt="" loading="lazy" decoding="async"${focoCapa(a.capa.src)} />` : ""}
        <span class="m-tag">${esc(a.eyebrow)}</span>
        <h3><a href="../revista/${a.slug}/">${esc(a.h1)}</a></h3>
      </article>`).join("\n")}
    </div>`, `    <p class="m-shop-more"><a class="m-card-link" href="../revista/">Ver todos os guias →</a></p>`)}
  <p class="m-disclosure m-disclosure--fim">${AVISO_AFILIADO} Escolhidos a dedo entre os mais vendidos, com os dados de cada marca. Nenhuma marca paga para aparecer aqui.</p>
</div>`
}));

// ── Diretório: os perfis (as contas por cidade estão antes dos guias, que as usam) ──
for (const c of comPerfil) write(`${DIR.urlPerfil(c)}index.html`, page(DIR.perfil(c, comPerfil, CONFIG)));
for (const [tipo, cat] of Object.entries(DIR.DIRETORIO)) {
  const cidades = paginasDir[tipo];
  if (!Object.keys(cidades).length) continue;
  for (const [nome, lista] of Object.entries(cidades)) {
    const outros = Object.entries(DIR.DIRETORIO).filter(([t]) => t !== tipo && paginasDir[t][nome])
      .map(([t, o]) => ({ nome: o.nome, url: `${o.pasta}/${DIR.CIDADES[nome].slug}/`, n: paginasDir[t][nome].length }));
    const guias = tipo === "cabeleireiro" ? GUIAS_CABELO.map((a) => ({ nome: a.migalha || a.h1, url: `revista/${a.slug}/` })) : [];
    write(`${cat.pasta}/${DIR.CIDADES[nome].slug}/index.html`, page(DIR.paginaCidade(nome, lista, tipo, CONFIG, outros, guias)));
  }
  write(`${cat.pasta}/index.html`, page(DIR.hub(cidades, [...new Set(Object.values(cidades).flat())], tipo, CONFIG)));
}
// A homepage e a pesquisa mostram, por agora, os cabeleireiros.
const PASTA_CAB = DIR.DIRETORIO.cabeleireiro.pasta;
const cidadesComPagina = paginasDir.cabeleireiro;
const noDiretorio = Object.values(cidadesComPagina).flat();

// ── Homepage (direção aprovada a 29/11: hero ameixa com pesquisa, cidades, três pilares) ──
// 09/12 (pedido do utilizador: "faz a homepage para o Natal"): na janela das prendas (LOJA.prendas, 1 a 24/12), o
// destaque do hero é o guia das prendas e entra uma fila de prendas com foto; fora dela, volta tudo ao que era.
// O site é estático: a fila só sai com um build depois de 24/12.
const guiaNatal = prendasAtivas ? ARTIGOS.find((a) => a.slug === LOJA.prendas.guia) : null;
const guiaDestaque = guiaNatal || ARTIGOS.find((a) => a.destaque) || ARTIGOS[0];
const prendasHome = prendasAtivas ? produtosDe(LOJA.prendas.produtos).slice(0, 4) : [];
const nomesCidades = Object.keys(cidadesComPagina);
const REGIOES_ATALHO = DIR.REGIOES_MAPA.filter((r) => nomesCidades.some((n) => DIR.regiaoMapa(n) === r));
const urlCidade = (n) => `${PASTA_CAB}/${DIR.CIDADES[n].slug}/`;
// Pesquisa (08/12, pedido do utilizador: "faz a pesquisa de produtos na homepage"): cidades, salões, guias da
// revista, categorias da loja e produtos. Cada opção é [tipo, nome, linha de baixo, url, palavras extra]; o produto
// leva ao cartão dele no guia (o link da Amazon, o "Compra / Evita" e a frase de afiliado estão lá).
const opcoesPesquisa = [
  ...nomesCidades.map((n) => ["cidade", n, "Cidade", urlCidade(n), ""]),
  ...ARTIGOS.map((a) => ["guia", a.migalha || a.h1, `Guia · ${TEMAS[a.tema || "cabelo"].nome}`, `revista/${a.slug}/`, `${a.h1} ${a.eyebrow || ""} ${a.description || ""}`]),
  ...Object.entries(CATEGORIAS).filter(([c]) => PRODUTOS.some((p) => p.categoria === c))
    .map(([c, cat]) => ["categoria", cat.titulo, "Loja", `loja/${c}/`, cat.vitrine || ""]),
  ...PRODUTOS.map((p) => [p, guiaDoProduto(p)]).filter(([, g]) => g)
    .map(([p, g]) => ["produto", p.nome, `Produto · ${CATEGORIAS[p.categoria].titulo}`, `revista/${g.slug}/#${p.slug}`, p.papel || ""]),
  ...noDiretorio.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt")).map((c) => ["salao", c.nome, `Salão · ${c.city}`, DIR.urlPerfil(c), c.city])
];
const ICONE_LUPA = '<svg class="m-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M16 16l4.5 4.5"/></svg>';
// "Perto de mim": a localização fica no browser; só se compara com o centro de cada cidade.
const centrosCidades = nomesCidades.map((n) => ({ nome: n, url: urlCidade(n), c: DIR.CIDADES[n].centro }));
// Foto do hero: opção B escolhida pelo utilizador a 29/11 entre 3 do Unsplash. Licença confirmada na página da
// foto ("Free to use under the Unsplash License") a 29/11; https://unsplash.com/photos/lxsduAdWXy4 (ALMA).
// Decorativa (alt vazio): o texto do hero já diz tudo. A de 600 px é a mesma foto reduzida, para telemóveis.
const HERO_FOTO = { src: "imagens/home/hero-perfil-caracois.jpg", src600: "imagens/home/hero-perfil-caracois-600.jpg", largura: 1000, altura: 1327, credito: "Foto: ALMA / Unsplash" };
// Pilar "Revista": diz os temas que já têm guias (só cabelo → aparelhos; com unhas e pele, junta-os).
// Textos dos três pilares (02/12, pedido do utilizador: "tornar estes textos mais ricos"): números reais, o que cada
// secção dá a quem lê e, na loja, as prendas enquanto a campanha de Natal está na janela.
const temasHome = porTema(ARTIGOS).map(([t]) => TEMAS[t].nome.toLowerCase());
const sabTardeHome = noDiretorio.filter(DIR.abreSabadoTarde).length;
const textoPilarRevista = porTema(ARTIGOS).length > 1
  ? `${ARTIGOS.length} guias de ${listaPt(temasHome)}, do secador ao protetor solar: o que muda entre os produtos, qual serve para ti e como tirar partido dele, com as dúvidas mais comuns respondidas.`
  : "Secadores, pranchas, escovas secadoras e tratamentos: o que muda entre eles e qual serve para o teu cabelo.";
// "Os guias mais lidos" (09/12, pedido do utilizador; antes "Últimos guias"): 3, sem repetir o guia em destaque do
// hero, logo a seguir ao hero. Ordem pelas visitas no GoatCounter de 30/11 a 09/12 (Airwrap 11, secador 9, óleo 4,
// escova 2): os guias trazem todos os cliques para a Amazon, e quem passa pela homepage vai para os que já vendem.
// Rever com os números (ex.: na leitura de 21/12).
const MAIS_LIDOS = ["alternativas-dyson-airwrap", "melhor-secador-de-cabelo", "melhor-oleo-de-cabelo", "melhor-escova-de-cabelo"];
const maisLidos = MAIS_LIDOS.map((slug) => ARTIGOS.find((a) => a.slug === slug) || (() => { throw new Error(`MAIS_LIDOS: guia "${slug}" não existe`); })())
  .filter((a) => a !== guiaDestaque).slice(0, 3);
const ICONE_ALVO = '<svg class="m-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';

write("index.html", page({
  path: "",
  page: "home",
  title: "Mundo Dela: cabeleireiros e guias de cabelo, unhas e pele",
  description: `Encontra o teu cabeleireiro em ${nomesCidades.length} cidades de Portugal, com morada e mapa. Guias de ${listaPt(temasHome)} para escolheres os produtos certos.`, // 30/12: enumerava as cidades (1046 caracteres)
  jsonLd: [{ "@context": "https://schema.org", "@type": "WebSite", name: CONFIG.SITE_NAME, alternateName: ["MundoDela.pt", "mundodela.pt"], url: CONFIG.SITE_URL, inLanguage: "pt-PT" }],
  main: `<section class="m-home-hero" aria-labelledby="m-hero-title">
  <div class="container m-home-hero-grid">
    <div class="m-home-hero-copy">
      <h1 id="m-hero-title">Descobre, inspira-te e <em>cuida de ti</em></h1>
      <p class="m-home-lead">Encontra o teu cabeleireiro, descobre novas rotinas de beleza e escolhe os produtos certos para ti.</p>
      <form class="m-search" action="${PASTA_CAB}/" method="get" role="search" data-m-search>
        <label class="sr-only" for="m-q">Procura uma cidade, um salão, um produto ou um guia</label>
        <span class="m-search-icon">${ICONE_LUPA}</span>
        <input id="m-q" name="q" type="search" placeholder="Cidade, salão, produto ou guia" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="m-q-sug" />
        <button class="m-search-btn" type="submit">Procurar</button>
        <ul class="m-suggest" id="m-q-sug" role="listbox" aria-label="Sugestões" hidden></ul>
      </form>
      <p class="m-search-msg" role="status" aria-live="polite" data-m-search-msg></p>
      <div class="m-home-chips">
        <button class="m-home-chip" type="button" data-m-perto hidden>${ICONE_ALVO}Perto de mim</button>
        ${REGIOES_ATALHO.map((r) => `<a class="m-home-chip" href="${PASTA_CAB}/?zona=${encodeURIComponent(r)}#explorar">${esc(r)}</a>`).join("\n        ")}
      </div>
    </div>
    <div class="m-home-visual">
      <figure class="m-home-photo">
        <img src="${HERO_FOTO.src}" srcset="${HERO_FOTO.src600} 600w, ${HERO_FOTO.src} ${HERO_FOTO.largura}w" sizes="(max-width: 900px) 100vw, 540px" width="${HERO_FOTO.largura}" height="${HERO_FOTO.altura}" alt="" fetchpriority="high" decoding="async" />
        <figcaption>${esc(HERO_FOTO.credito)}</figcaption>
      </figure>
      ${guiaDestaque ? `<a class="m-home-feature" href="revista/${guiaDestaque.slug}/">
        <span class="m-home-feature-body">
          <span class="m-home-feature-tag">${guiaNatal ? "Guia de Natal" : "Guia em destaque"}</span>
          <strong>${esc(guiaDestaque.h1)}</strong>
          <span>${guiaNatal ? `${guiaDestaque.escolhas.length} presentes de beleza para surpreender quem gosta de se cuidar.` : `${guiaDestaque.escolhas.length} escolhas para encontrares a tua.`}</span>
        </span>
      </a>` : ""}
    </div>
  </div>
</section>
<div class="container m-home-body">
${maisLidos.length ? `  <section class="m-home-latest" aria-labelledby="m-latest-title" style="margin: 0 0 clamp(48px, 6vw, 80px)">
    <div class="m-home-latest-head">
      <h2 id="m-latest-title">Os guias mais lidos</h2>
      <a class="m-card-link" href="revista/">Ver todos →</a>
    </div>
    <div class="m-stories">
${maisLidos.map((a) => `    <article class="m-story">
      ${a.capa ? `<img src="${a.capa.src.replace(/.jpg$/, "-480.jpg")}" srcset="${a.capa.src.replace(/.jpg$/, "-480.jpg")} 480w, ${a.capa.src} ${a.capa.largura}w" sizes="(max-width: 640px) 104px, 400px" width="${a.capa.largura}" height="${a.capa.altura}" alt="" loading="lazy" decoding="async"${focoCapa(a.capa.src)} />` : ""}
      <span class="m-tag">${esc(a.eyebrow)}</span>
      <h3><a href="revista/${a.slug}/">${esc(a.h1)}</a></h3>
      <p>${esc(a.description)}</p>
    </article>`).join("\n")}
    </div>
  </section>
` : ""}  <div class="m-pillars">
    <article class="m-pillar">
      <p class="m-pillar-head"><span class="m-pillar-n" aria-hidden="true">01</span><span class="m-tag">Diretório</span></p>
      <h2>Cabeleireiros perto de ti</h2>
      <p>${noDiretorio.length} salões em ${nomesCidades.length} cidades, do corte à cor. Espreita o mapa e escolhe o que fica mais perto de ti.${sabTardeHome ? ` ${sabTardeHome} abrem ao sábado à tarde.` : ""}</p>
      <a class="btn btn-primary" href="${PASTA_CAB}/">Ver no mapa</a>
    </article>
    <article class="m-pillar">
      <p class="m-pillar-head"><span class="m-pillar-n" aria-hidden="true">02</span><span class="m-tag">Revista</span></p>
      <h2>Guias para decidir</h2>
      <p>${esc(textoPilarRevista)}</p>
      <a class="btn btn-secondary" href="revista/">Ler a revista</a>
    </article>
    <article class="m-pillar">
      <p class="m-pillar-head"><span class="m-pillar-n" aria-hidden="true">03</span><span class="m-tag">Loja</span></p>
      <h2>Escolhidos a dedo</h2>
      <p>${PRODUTOS.length} produtos de ${listaPt(temasHome)}, cada um com um papel claro: para quem é, quando o evitar e o guia que o explica.${prendasAtivas ? " E, até ao Natal, ideias de prendas para quem gosta de cuidar de si." : ""}</p>
      <a class="btn btn-secondary" href="loja/">${prendasAtivas ? "Ver a loja e as prendas" : "Ver a loja"}</a>
    </article>
  </div>
${prendasHome.length ? `  <section class="m-home-latest m-home-gifts" id="prendas" data-oc-secao="prendas" aria-labelledby="m-gifts-title">
    <div class="m-home-latest-head">
      <div>
        <p class="m-shop-eyebrow">Natal</p>
        <h2 id="m-gifts-title">${esc(LOJA.prendas.titulo)}</h2>
      </div>
      <a class="m-card-link" href="loja/#prendas">Ver todas na loja →</a>
    </div>
    <p class="m-shop-lead">${esc(LOJA.prendas.texto)}</p>
    <div class="m-shop-row m-bq-row">
    ${prendasHome.map((p) => cartaoBoutique(p, "h3", { root: "", assinatura: true })).join("\n    ")}
    </div>
    <p class="m-disclosure">${AVISO_AFILIADO} <a href="revista/${LOJA.prendas.guia}/">Lê o guia das prendas de Natal</a></p>
  </section>
` : ""}
</div>
<script>
(function () {
  var form = document.querySelector("[data-m-search]");
  var msg = document.querySelector("[data-m-search-msg]");
  if (!form || !msg) return;
  var input = form.querySelector("input");
  function norm(s) { return String(s || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/\\s+/g, " ").trim(); }
  var opcoes = ${JSON.stringify(opcoesPesquisa).replace(/</g, "\\u003c")}.map(function (o) {
    return { tipo: o[0], nome: o[1], sub: o[2], url: o[3], n: norm(o[1]), v: norm(o[1] + " " + o[2] + " " + o[4]) };
  });
  // Sugestões próprias (02/12; com guias, loja e produtos desde 08/12): só depois de escrever, no máximo 8.
  // Primeiro o que começa pelo que se escreveu, depois o que tem todas as palavras no nome, depois no resto
  // (tema, categoria, cidade); em cada nível, cidades, guias, categorias da loja, produtos e salões, por esta ordem.
  var ORDEM = { cidade: 0, guia: 1, categoria: 2, produto: 3, salao: 4 };
  var lista = document.getElementById("m-q-sug"), vistas = [], ativa = -1;
  function sugestoes(q) {
    if (!q) return [];
    var palavras = q.split(" "), achados = [];
    opcoes.forEach(function (o) {
      var nivel = o.n.indexOf(q) === 0 ? 0
        : palavras.every(function (p) { return o.n.indexOf(p) !== -1; }) ? 1
        : palavras.every(function (p) { return o.v.indexOf(p) !== -1; }) ? 2 : -1;
      if (nivel >= 0) achados.push([nivel, ORDEM[o.tipo], o]);
    });
    achados.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    return achados.slice(0, 8).map(function (x) { return x[2]; });
  }
  function fecha() { lista.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); ativa = -1; }
  function marca(i) {
    ativa = i;
    Array.prototype.forEach.call(lista.children, function (li, j) { li.setAttribute("aria-selected", j === i ? "true" : "false"); });
    if (i >= 0) input.setAttribute("aria-activedescendant", "m-sug-" + i); else input.removeAttribute("aria-activedescendant");
  }
  function mostra() {
    vistas = sugestoes(norm(input.value));
    lista.textContent = "";
    if (!vistas.length) { fecha(); return; }
    vistas.forEach(function (o, i) {
      var li = document.createElement("li");
      li.id = "m-sug-" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", "false");
      var nome = document.createElement("span"); nome.className = "m-suggest-nome"; nome.textContent = o.nome; li.appendChild(nome);
      var tipo = document.createElement("span"); tipo.className = "m-suggest-tipo"; tipo.textContent = o.sub; li.appendChild(tipo);
      li.addEventListener("mousedown", function (e) { e.preventDefault(); location.href = o.url; });
      lista.appendChild(li);
    });
    lista.hidden = false; input.setAttribute("aria-expanded", "true"); marca(-1);
  }
  input.addEventListener("input", function () { msg.textContent = ""; mostra(); });
  input.addEventListener("focus", function () { if (input.value) mostra(); });
  input.addEventListener("blur", function () { setTimeout(fecha, 150); });
  input.addEventListener("keydown", function (e) {
    if (lista.hidden) return;
    if (e.key === "ArrowDown") { e.preventDefault(); marca(ativa < vistas.length - 1 ? ativa + 1 : 0); }
    else if (e.key === "ArrowUp") { e.preventDefault(); marca(ativa > 0 ? ativa - 1 : vistas.length - 1); }
    else if (e.key === "Escape") { e.preventDefault(); fecha(); }
    else if (e.key === "Enter" && ativa >= 0) { e.preventDefault(); location.href = vistas[ativa].url; }
  });
  function procura(q) {
    for (var i = 0; i < opcoes.length; i++) if (opcoes[i].n === q) return opcoes[i];
    return sugestoes(q)[0] || null;
  }
  function aviso(texto, nome, url) {
    msg.textContent = texto;
    if (url) { var a = document.createElement("a"); a.href = url; a.textContent = nome; msg.appendChild(a); msg.appendChild(document.createTextNode(".")); }
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = norm(input.value);
    if (!q) { msg.textContent = "Escreve uma cidade, um salão, um produto ou um guia."; input.focus(); return; }
    var hit = procura(q);
    if (hit) { location.href = hit.url; return; }
    aviso("Não encontrámos resultados para \\u201c" + input.value.trim() + "\\u201d. Experimenta outra palavra ou vê ", "todos os guias da revista", "revista/");
  });

  var perto = document.querySelector("[data-m-perto]");
  var CIDADES = ${JSON.stringify(centrosCidades)};
  if (!perto || !("geolocation" in navigator)) return;
  perto.hidden = false;
  function km(a, b) {
    var r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 12742 * Math.asin(Math.sqrt(h));
  }
  perto.addEventListener("click", function () {
    msg.textContent = "A procurar a cidade mais perto de ti\\u2026";
    navigator.geolocation.getCurrentPosition(function (pos) {
      var aqui = [pos.coords.latitude, pos.coords.longitude], melhor = null;
      CIDADES.forEach(function (c) { var d = km(aqui, c.c); if (!melhor || d < melhor.d) melhor = { d: d, nome: c.nome, url: c.url }; });
      if (melhor && melhor.d <= 25) { location.href = melhor.url; return; }
      if (melhor) aviso("Ainda não temos salões perto de ti. A cidade mais perto onde já estamos é ", melhor.nome + " (a " + Math.round(melhor.d) + " km)", melhor.url);
    }, function () {
      msg.textContent = "Não conseguimos saber onde estás. Escreve o nome da tua cidade ou escolhe a tua região.";
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  });
})();
</script>`
}));

// ── Páginas institucionais (Sobre, Privacidade) ─────────────
for (const p of require("./data/paginas.js")) {
  write(p.path + "index.html", page({
    path: p.path,
    page: p.page,
    title: p.titulo + " | " + CONFIG.SITE_NAME,
    description: p.description,
    main: `${cabeca({
    largura: "texto",
    crumbs: [["Início", "../"], [p.titulo]],
    h1: p.h1,
    lead: esc(p.lead),
    meta: p.atualizado ? `Última atualização: <time datetime="${p.atualizado}">${dataPt(p.atualizado)}</time>` : ""
  })}
<div class="container m-article-wrap">
<article class="m-article m-prose">
${p.seccoes.map(([t, html, id]) => `  <section class="m-section"${id ? ` id="${id}"` : ""}>
    <h2>${esc(t)}</h2>
    ${html}
  </section>`).join("\n")}
</article>
</div>`
  }));
}

// ── Contacto (10/12): formulário enviado pelo Formspree (FORMSPREE_ID em site.config.js) ──
// Os links do site trazem ?tema= (escolhe o assunto) e ?sobre= (referência, ex.: o salão). A validação, o envio e as
// mensagens dos dois formulários estão em site/formulario.js (13/12): com JS, a pessoa nunca sai do site, nem quando falha.
// O captcha do Formspree tem de ficar desligado: com ele, o envio é recusado e aparece a mensagem de erro.
if (CONTACTO.FORM) {
  write("contacto/index.html", page({
    path: "contacto/",
    page: "page",
    extraHead: `  <script defer src="../${versao("formulario.js")}"></script>\n`,
    title: "Contacto | " + CONFIG.SITE_NAME,
    description: "Escreve ao Mundo Dela: correções e registos de salões no diretório, sugestões para a revista e a loja e assuntos de privacidade.",
    main: `${cabeca({
    largura: "texto",
    crumbs: [["Início", "../"], ["Contacto"]],
    h1: "Escreve-nos",
    lead: "Para corrigir a informação de um salão, sugerir uma cidade, fazer uma pergunta sobre a revista ou a loja, ou tratar de um assunto de privacidade. Respondemos para o email que indicares."
  })}
<div class="container m-article-wrap">
<article class="m-article m-prose">
<form class="m-form" action="${CONTACTO.ENDPOINT}" method="POST" data-formulario data-contacto data-enviada="Recebemos a tua mensagem. Vamos responder para o email que indicaste." data-falhou="Não foi possível enviar a tua mensagem.">
  <p class="m-form-field"><label for="c-email">O teu email <span>(obrigatório)</span></label>
    <input id="c-email" name="email" type="email" required autocomplete="email" maxlength="200" data-falta="Indica o teu email para te podermos responder." data-invalido="Confirma o teu email: deve ter o formato nome@exemplo.pt." /></p>
  <p class="m-form-field"><label for="c-nome">O teu nome <span>(opcional)</span></label>
    <input id="c-nome" name="nome" type="text" autocomplete="name" maxlength="120" /></p>
  <p class="m-form-field"><label for="c-tema">Assunto</label>
    <select id="c-tema" name="assunto">${CONTACTO.TEMAS.map(([v, t]) => `<option value="${esc(t)}" data-tema="${v}">${esc(t)}</option>`).join("")}</select></p>
  <p class="m-form-field" data-sobre-campo hidden><label for="c-sobre">Referente a</label>
    <input id="c-sobre" name="sobre" type="text" maxlength="200" readonly /></p>
  <p class="m-form-field"><label for="c-msg">Mensagem</label>
    <textarea id="c-msg" name="mensagem" rows="7" required maxlength="5000" data-falta="Escreve a tua mensagem antes de a enviares."></textarea></p>
  <p class="m-form-hp" aria-hidden="true"><label for="c-gotcha">Não preenchas este campo</label><input id="c-gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off" /></p>
  <input type="hidden" name="_subject" value="Mundo Dela: mensagem do site" data-subject />
  <p class="m-form-note">Usamos os teus dados apenas para responder à tua mensagem. Consulta a <a href="../privacidade/">política de privacidade</a>.</p>
  <p><button class="btn btn-primary" type="submit" data-oc-click="contacto-enviar">Enviar mensagem</button></p>
  <p class="m-form-status" role="status" aria-live="polite" data-estado hidden></p>
</form>
</article>
</div>
<script>
(function () {
  var f = document.querySelector("[data-contacto]"); if (!f) return;
  var q = new URLSearchParams(location.search), tema = q.get("tema"), sobre = q.get("sobre");
  var sel = f.querySelector("#c-tema"), assunto = f.querySelector("[data-subject]");
  function atualizar() { assunto.value = "Mundo Dela: " + sel.value + (sobre ? " (" + sobre.slice(0, 120) + ")" : ""); }
  function preencher() {
    if (tema) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].getAttribute("data-tema") === tema) sel.selectedIndex = i;
    if (sobre) { f.querySelector("[data-sobre-campo]").hidden = false; f.querySelector("#c-sobre").value = sobre.slice(0, 200); }
    atualizar();
  }
  sel.addEventListener("change", atualizar); preencher();
  f.addEventListener("reset", function () { setTimeout(preencher); });
})();
</script>`
  }));
}

// ── Adicionar um salão (12/12): mesmo formulário do Formspree. noindex: é para os salões, não para quem pesquisa ──
// ?cidade= (páginas de cidade) escreve a cidade. Nada entra sozinho no site: cada pedido é confirmado antes.
if (CONTACTO.FORM) {
  const campo = (id, rotulo, nota, attrs) => `<p class="m-form-field"><label for="s-${id}">${rotulo}${nota ? ` <span>(${nota})</span>` : ""}</label>
      <input id="s-${id}" name="${id}" ${attrs} /></p>`;
  write("adicionar-salao/index.html", page({
    path: "adicionar-salao/",
    page: "page",
    extraHead: `  <script defer src="../${versao("formulario.js")}"></script>\n`,
    noindex: true,
    title: "Adiciona o teu salão | " + CONFIG.SITE_NAME,
    description: "Pede o registo do teu salão no diretório do Mundo Dela, com morada, contactos, horário e serviços. O registo é gratuito.",
    main: `${cabeca({
    largura: "ficha",
    crumbs: [["Início", "../"], ["Cabeleireiros", "../cabeleireiros/"], ["Adicionar salão"]],
    h1: "Adiciona o teu salão",
    lead: "Apresenta o teu salão a quem procura cabeleireiro na tua cidade, com uma página própria no Mundo Dela. O diretório reúne salões de mulher e unissexo, e o registo é gratuito."
  })}
<div class="container m-article-wrap">
<div class="m-juntar">
<form class="m-form" action="${CONTACTO.ENDPOINT}" method="POST" data-formulario data-juntar data-enviada="Recebemos o teu pedido de registo. Vamos validar as informações e entraremos em contacto contigo por email." data-falhou="Não foi possível submeter o teu pedido.">
  <fieldset>
    <legend>O salão</legend>
    ${campo("salao", "Nome do salão", "", 'type="text" required maxlength="120" autocomplete="organization" data-falta="Indica o nome do salão."')}
    ${campo("morada", "Morada", "", 'type="text" required maxlength="200" placeholder="Rua e número" autocomplete="street-address" data-falta="Indica a morada do salão, com rua e número."')}
    <div class="m-form-par">
    ${campo("codigo_postal", "Código postal", "", 'type="text" required inputmode="numeric" pattern="[0-9]{4}-[0-9]{3}" maxlength="8" placeholder="0000-000" title="Quatro números, hífen e três números" autocomplete="postal-code" data-falta="Indica o código postal do salão." data-invalido="Confirma o código postal: deve ter o formato 0000-000."')}
    ${campo("cidade", "Cidade", "", 'type="text" required maxlength="80" autocomplete="address-level2" data-falta="Indica a cidade do salão."')}
    ${campo("telefone", "Telefone do salão", "", 'type="tel" required maxlength="30" autocomplete="tel" data-falta="Indica o telefone do salão."')}
    ${campo("link", "Instagram ou site", "opcional", 'type="text" maxlength="200" autocomplete="url"')}
    </div>
    ${campo("horario", "Horário", "opcional", 'type="text" maxlength="200" placeholder="Ex.: terça a sábado, das 9h às 19h"')}
  </fieldset>
  <fieldset>
    <legend>Apresentação do salão</legend>
    <p class="m-form-field"><label for="s-apresentacao">Como apresentarias o salão a quem ainda não o conhece? <span>(opcional)</span></label>
      <textarea id="s-apresentacao" name="apresentacao" rows="4" maxlength="400"></textarea></p>
    ${campo("servicos", "Serviços", "opcional", 'type="text" maxlength="300" placeholder="Ex.: corte, coloração, madeixas, penteados de noiva"')}
  </fieldset>
  <fieldset>
    <legend>Os teus dados</legend>
    <div class="m-form-par">
    ${campo("email", "O teu email", "", 'type="email" required maxlength="200" autocomplete="email" data-falta="Indica o teu email para te podermos responder." data-invalido="Confirma o teu email: deve ter o formato nome@exemplo.pt."')}
    <p class="m-form-field"><label for="s-ligacao">A tua relação com o salão</label>
      <select id="s-ligacao" name="ligacao"><option>Trabalho no salão</option><option>Sou cliente</option></select></p>
    </div>
  </fieldset>
  <p class="m-form-hp" aria-hidden="true"><label for="s-gotcha">Não preenchas este campo</label><input id="s-gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off" /></p>
  <input type="hidden" name="_subject" value="Mundo Dela: pedido de registo" data-subject />
  <p class="m-form-note">Usamos o teu email apenas para te responder: nunca é publicado. As informações do salão destinam-se à página pública no diretório. Consulta a <a href="../privacidade/">política de privacidade</a>.</p>
  <p><button class="btn btn-primary" type="submit" data-oc-click="salao-enviar">Submeter pedido de registo</button></p>
  <p class="m-form-status" role="status" aria-live="polite" data-estado hidden></p>
</form>
<aside class="m-passos" aria-labelledby="passos">
  <h2 id="passos">O que acontece a seguir</h2>
  <ol>
    <li><strong>Validamos as informações</strong>A morada, os contactos e o horário.</li>
    <li><strong>Preparamos a página do salão</strong>Com mapa, contactos e a tua apresentação.</li>
    <li><strong>Avisamos-te por email</strong>Assim que a página for publicada.</li>
  </ol>
</aside>
</div>
</div>
<script>
(function () {
  var f = document.querySelector("[data-juntar]"); if (!f) return;
  var cp = f.elements.codigo_postal;
  f.elements.cidade.value = (new URLSearchParams(location.search).get("cidade") || "").slice(0, 80);
  cp.addEventListener("input", function (e) {
    if (e.inputType && e.inputType.indexOf("delete") === 0) return;
    var n = cp.value.replace(/[^0-9]/g, "").slice(0, 7);
    cp.value = n.length > 4 ? n.slice(0, 4) + "-" + n.slice(4) : n;
  });
  f.addEventListener("submit", function () {
    f.querySelector("[data-subject]").value = "Mundo Dela: pedido de registo, " + f.elements.salao.value + " (" + f.elements.cidade.value + ")";
  });
})();
</script>`
  }));
}

// ── Perguntas frequentes (01/12; dados em data/faq.js) ──────
const FAQ = require("./data/faq.js");
const faqTodas = FAQ.grupos.flatMap((g) => g.perguntas);
write("perguntas-frequentes/index.html", page({
  path: "perguntas-frequentes/",
  page: "page",
  title: "Perguntas frequentes | " + CONFIG.SITE_NAME,
  description: CONTACTO.ATIVO
    ? "Como confirmamos os salões, como registas ou corriges o teu, como escolhemos os produtos e como o site se financia: as respostas às perguntas mais comuns."
    : "Como confirmamos os salões, como escolhemos os produtos e como o site se financia: as respostas às perguntas mais comuns.",
  main: `${cabeca({
    largura: "texto",
    crumbs: [["Início", "../"], ["Perguntas frequentes"]],
    h1: "Perguntas frequentes",
    lead: "O que mais nos perguntam sobre os cabeleireiros, os guias e a loja." + (CONTACTO.ATIVO ? (CONTACTO.FORM ? " Não encontras a tua? <a href=\"../contacto/\">Escreve-nos</a>." : " Não encontras a tua? Escreve-nos.") : ""),
    meta: `Última atualização: <time datetime="${FAQ.atualizado}">${dataPt(FAQ.atualizado)}</time>`
  })}
<div class="container m-article-wrap">
<article class="m-article m-prose">
${FAQ.grupos.map((g, i) => `  <section class="m-section m-faq" aria-labelledby="faq-${i}">
    <h2 id="faq-${i}">${esc(g.titulo)}</h2>
${g.perguntas.map(([q, r, html]) => `    <details><summary>${esc(q)}</summary><p>${html || esc(r)}</p></details>`).join("\n")}
  </section>`).join("\n")}
</article>
</div>`,
  jsonLd: [{
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqTodas.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } }))
  }]
}));

// ── 404 (links absolutos: é servida em qualquer caminho) ────
write("404.html", page({
  path: "404.html",
  root: "/",
  page: "page",
  noindex: true,
  title: "Página não encontrada | " + CONFIG.SITE_NAME,
  description: "Não encontrámos a página que procuras.",
  main: cabeca({
    h1: "Não encontrámos esta página",
    lead: "O endereço pode ter mudado ou a página já não estar disponível. Volta ao início ou procura um cabeleireiro na tua cidade.",
    extra: `<div class="m-ready-actions m-pagehead-cta"><a class="btn btn-primary" href="/">Ir para o início</a><a class="btn btn-secondary" href="/${PASTA_CAB}/">Ver cabeleireiros</a></div>`
  })
}));

// ── Redação: índice e uma página por autora (02/12) ─────────
// Página de autora com menos de MIN_ITENS_INDEX guias fica noindex,follow (como os índices da revista e da loja).
const guiasDe = (u) => ARTIGOS.filter((a) => autoraDe(a) === u);
const cartaoAutora = (u, root) => `    <article class="m-card m-author-card">
      ${monograma(u, "l")}
      <h2><a href="${root}autoras/${u.slug}/">${esc(u.nome)}</a></h2>
      <p class="m-author-role">${esc(u.papel)}</p>
      <p>${guiasDe(u).length} ${guiasDe(u).length === 1 ? "guia" : "guias"} na revista</p>
    </article>`;
write("autoras/index.html", page({
  path: "autoras/",
  page: "hub",
  title: "A redação do " + CONFIG.SITE_NAME + ": quem assina a revista",
  description: `Quem assina os guias do ${CONFIG.SITE_NAME}: ${listaPt(AUTORAS.map((u) => u.nome + " (" + u.papel.toLowerCase() + ")"))}.`,
  main: `${cabeca({
    crumbs: [["Início", "../"], ["A redação"]],
    h1: "A redação",
    lead: esc("Cada área da revista tem a sua assinatura, com uma voz própria. De um guia para o outro, sabes quem te está a falar.")
  })}
<div class="container m-hub">
  <div class="m-cards m-author-cards">
${AUTORAS.map((u) => cartaoAutora(u, "../")).join("\n")}
  </div>
</div>`
}));
for (const u of AUTORAS) {
  const gs = guiasDe(u);
  write(`autoras/${u.slug}/index.html`, page({
    path: `autoras/${u.slug}/`,
    page: "author",
    noindex: gs.length < MIN_ITENS_INDEX,
    title: `${u.nome}: ${u.papel.toLowerCase()} | ${CONFIG.SITE_NAME}`,
    description: `Os guias de ${u.papel.toLowerCase()} assinados por ${u.nome} no ${CONFIG.SITE_NAME}.`,
    navCurrent: "revista/",
    main: `${cabeca({
    crumbs: [["Início", "../../"], ["A redação", "../"], [u.nome]],
    h1: u.nome,
    lead: esc(u.papel),
    extra: monograma(u, "xl")
  })}
<div class="container m-hub">
  <div class="m-author-bio m-prose">
${u.apresentacao}
    <div class="m-author-topics"><p>Escreve sobre</p><ul>${u.especialidades.map((e) => `<li>${esc(e)}</li>`).join("")}</ul></div>
  </div>
${gs.length ? `  <h2 class="m-author-h2">Guias ${u.masculino ? "do" : "da"} ${esc(u.nome.split(" ")[0])}</h2>
  <div class="m-cards">\n${gs.map((a) => cartaoArtigo(a, "h3").replace(/(src|srcset)="\.\.\//g, '$1="../../').replace(/, \.\.\/imagens/g, ", ../../imagens").replace(/href="([a-z0-9-]+\/)"/, 'href="../../revista/$1"')).join("\n")}\n  </div>` : `  <p class="m-author-empty">Os primeiros textos ${u.masculino ? "do" : "da"} ${esc(u.nome.split(" ")[0])} chegam em breve.</p>`}
</div>`,
    jsonLd: [{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: u.nome, description: u.papel + " no " + CONFIG.SITE_NAME + ".", url: CONFIG.SITE_URL + "autoras/" + u.slug + "/", worksFor: { "@type": "Organization", name: CONFIG.SITE_NAME, url: CONFIG.SITE_URL } } }]
  }));
}

// ── Páginas que o build já não gera: avisar (nunca apagar sozinho) ──
const geradas = new Set(escritos);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(SITE).filter((f) => f.endsWith("index.html") || f.endsWith("404.html"))) {
  const rel = path.relative(SITE, f).replace(/\\/g, "/");
  if (!geradas.has(rel)) console.log("ÓRFÃ   " + rel + " (não vem dos dados — apagar à mão se for para sair)");
}

// ── robots.txt e sitemaps (só páginas indexáveis; lastmod muda só com o conteúdo) ──
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${CONFIG.SITE_URL}sitemap.xml\n`);
// llms.txt (llmstxt.org): resumo do site para assistentes de IA, gerado dos mesmos dados das páginas.
write("llms.txt", `# ${CONFIG.SITE_NAME}

> Site de beleza para mulheres em Portugal, em português europeu: diretório de cabeleireiros confirmados um a um, revista de guias práticos de ${listaPt(porTema(ARTIGOS).map(([t]) => TEMAS[t].nome.toLowerCase()))} e loja com links de afiliado da Amazon.es.

- Os salões são confirmados um a um (existência, morada com código postal, horário com fonte e data). Nenhum salão paga para aparecer.
- Os produtos são escolhidos a partir do que se procura em Portugal e do que mais se compra na Amazon.es, com os factos publicados por cada marca. Cada produto tem "Compra este se" e "Evita este se".
- Como Afiliado da Amazon, o site recebe por compras qualificadas.

## Revista
${ARTIGOS.map((a) => `- [${a.h1}](${CONFIG.SITE_URL}revista/${a.slug}/): ${a.description}`).join("\n")}

## Cabeleireiros por cidade
- [Todas as cidades, com mapa](${CONFIG.SITE_URL}${PASTA_CAB}/): ${noDiretorio.length} salões em ${nomesCidades.length} cidades
${nomesCidades.map((n) => `- [Cabeleireiros ${DIR.CIDADES[n].em}](${CONFIG.SITE_URL}${urlCidade(n)}): ${cidadesComPagina[n].length} salões`).join("\n")}

## Loja
${Object.entries(CATEGORIAS).map(([cat, info]) => `- [${info.titulo}](${CONFIG.SITE_URL}loja/${cat}/): ${info.lead}`).join("\n")}

## Sobre o site
- [Sobre](${CONFIG.SITE_URL}sobre/): quem faz o site e como escolhe os temas e os produtos
- [A redação](${CONFIG.SITE_URL}autoras/): ${listaPt(AUTORAS.map((u) => u.nome + ", " + u.papel.toLowerCase()))}
- [Perguntas frequentes](${CONFIG.SITE_URL}perguntas-frequentes/)
- [Privacidade](${CONFIG.SITE_URL}privacidade/)
${CONTACTO.FORM ? `- [Contacto](${CONFIG.SITE_URL}contacto/): correções, pedidos de remoção e sugestões\n- [Adicionar um salão](${CONFIG.SITE_URL}adicionar-salao/): pedido de registo de um salão no diretório\n` : CONFIG.EMAIL_ATIVO ? `- Contacto: ${CONFIG.EMAIL}\n` : ""}`);
const LASTMOD_FILE = path.join(__dirname, "data", "lastmod.json");
const lastmods = fs.existsSync(LASTMOD_FILE) ? JSON.parse(fs.readFileSync(LASTMOD_FILE, "utf8")) : {};
// MANTER_DATAS=1 (02/12): para mudanças só de apresentação (CSS, template, marcação) que mudam o HTML de muitas
// páginas sem mudar o conteúdo. Guarda os hashes novos e deixa as datas como estavam; páginas novas levam a de hoje.
const MANTER_DATAS = process.env.MANTER_DATAS === "1";
if (MANTER_DATAS) console.log("MANTER_DATAS=1: hashes atualizados, lastmod das páginas existentes sem mudar");
const lastmodOf = (file) => {
  // Sem as versões dos CSS/JS (`?v=…`, layout.js): mudar o CSS não é mudar o conteúdo da página.
  const html = fs.readFileSync(path.join(SITE, file), "utf8").replace(/\?v=[0-9a-f]{8}"/g, '"');
  const hash = crypto.createHash("sha1").update(html).digest("hex");
  if (!lastmods[file]) lastmods[file] = { hash, date: TODAY };
  else if (lastmods[file].hash !== hash) lastmods[file] = { hash, date: MANTER_DATAS ? lastmods[file].date : TODAY };
  return lastmods[file].date;
};
const indexaveis = escritos
  .filter((rel) => rel.endsWith(".html") && rel !== "404.html")
  .filter((rel) => !/<meta name="robots" content="[^"]*noindex/.test(fs.readFileSync(path.join(SITE, rel), "utf8")))
  .map((rel) => ({ file: rel, loc: CONFIG.SITE_URL + rel.replace(/index\.html$/, "") }));
write("sitemap-pages.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexaveis.map((p) => `  <url><loc>${p.loc}</loc><lastmod>${lastmodOf(p.file)}</lastmod></url>`).join("\n")}
</urlset>
`);
fs.mkdirSync(path.dirname(LASTMOD_FILE), { recursive: true });
fs.writeFileSync(LASTMOD_FILE, JSON.stringify(lastmods, null, 2) + "\n");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${CONFIG.SITE_URL}sitemap-pages.xml</loc></sitemap>
</sitemapindex>
`);
