// Diretório: configuração das cidades e páginas (fichas, cidades, hub com mapa) de cada tipo de espaço.
// URLs (decisão do utilizador a 29/11, "uma pasta por tipo"): {pasta}/ (hub), {pasta}/{cidade}/, {pasta}/{slug}/.
// Hoje só há cabeleireiros (cabeleireiros/…). Tipos em scripts/data/categorias.js; fichas em scripts/data/cabeleireiros.js.
// cidades/{cidade}/ fica livre para um dia juntar todos os tipos de uma cidade.
const H = require("./horario-utils.js");
const CONTACTO = require("./contacto.js");
const { DIRETORIO } = require("../data/categorias.js");

// cp = prefixos de código postal aceites; raioKm = distância máxima ao centro (validador);
// regiao = NUTS II (Norte = distritos de Viana, Braga, Porto, Vila Real e Bragança, como nos homens).
// A ordem aqui é a ordem das cidades no hub de cada tipo e na homepage.
const CIDADES = {
  Lisboa: { slug: "lisboa", centro: [38.7223, -9.1393], raioKm: 8, cp: ["1"], em: "em Lisboa", distrito: "Lisboa", regiao: "Lisboa" },
  Porto: { slug: "porto", centro: [41.1579, -8.6291], raioKm: 8, cp: ["40", "41", "42", "43"], em: "no Porto", distrito: "Porto", regiao: "Norte" },
  Braga: { slug: "braga", centro: [41.5503, -8.4201], raioKm: 12, cp: ["47"], em: "em Braga", distrito: "Braga", regiao: "Norte" },
  Coimbra: { slug: "coimbra", centro: [40.2056, -8.4195], raioKm: 12, cp: ["30"], em: "em Coimbra", distrito: "Coimbra", regiao: "Centro" },
  Aveiro: { slug: "aveiro", centro: [40.6405, -8.6538], raioKm: 10, cp: ["380", "381"], em: "em Aveiro", distrito: "Aveiro", regiao: "Centro" },
  "Setúbal": { slug: "setubal", centro: [38.5244, -8.8882], raioKm: 10, cp: ["290", "291"], em: "em Setúbal", distrito: "Setúbal", regiao: "Lisboa" },
  Viseu: { slug: "viseu", centro: [40.6566, -7.9125], raioKm: 10, cp: ["350", "351"], em: "em Viseu", distrito: "Viseu", regiao: "Centro" },
  Leiria: { slug: "leiria", centro: [39.7436, -8.8071], raioKm: 10, cp: ["240", "241"], em: "em Leiria", distrito: "Leiria", regiao: "Centro" },
  Faro: { slug: "faro", centro: [37.0194, -7.9304], raioKm: 10, cp: ["800"], em: "em Faro", distrito: "Faro", regiao: "Algarve" },
  "Évora": { slug: "evora", centro: [38.5714, -7.9135], raioKm: 10, cp: ["700"], em: "em Évora", distrito: "Évora", regiao: "Alentejo" },
  "Viana do Castelo": { slug: "viana-do-castelo", centro: [41.694, -8.833], raioKm: 10, cp: ["490"], em: "em Viana do Castelo", distrito: "Viana do Castelo", regiao: "Norte" },
  "Vila Real": { slug: "vila-real", centro: [41.301, -7.743], raioKm: 10, cp: ["500"], em: "em Vila Real", distrito: "Vila Real", regiao: "Norte" },
  "Bragança": { slug: "braganca", centro: [41.806, -6.757], raioKm: 10, cp: ["530"], em: "em Bragança", distrito: "Bragança", regiao: "Norte" },
  Guarda: { slug: "guarda", centro: [40.537, -7.267], raioKm: 10, cp: ["630"], em: "na Guarda", distrito: "Guarda", regiao: "Centro" },
  "Castelo Branco": { slug: "castelo-branco", centro: [39.824, -7.493], raioKm: 10, cp: ["600"], em: "em Castelo Branco", distrito: "Castelo Branco", regiao: "Centro" },
  "Santarém": { slug: "santarem", centro: [39.237, -8.686], raioKm: 10, cp: ["200"], em: "em Santarém", distrito: "Santarém", regiao: "Alentejo" },
  Portalegre: { slug: "portalegre", centro: [39.296, -7.429], raioKm: 10, cp: ["730"], em: "em Portalegre", distrito: "Portalegre", regiao: "Alentejo" },
  Beja: { slug: "beja", centro: [38.015, -7.864], raioKm: 10, cp: ["780"], em: "em Beja", distrito: "Beja", regiao: "Alentejo" },
  Funchal: { slug: "funchal", centro: [32.651, -16.91], raioKm: 10, cp: ["900", "905", "902", "906"], em: "no Funchal", distrito: "Madeira", regiao: "Ilhas" },
  "Ponta Delgada": { slug: "ponta-delgada", centro: [37.743, -25.669], raioKm: 10, cp: ["950"], em: "em Ponta Delgada", distrito: "Açores", regiao: "Ilhas" },
  "Angra do Heroísmo": { slug: "angra-do-heroismo", centro: [38.655, -27.218], raioKm: 10, cp: ["970"], em: "em Angra do Heroísmo", distrito: "Açores", regiao: "Ilhas" },
  Horta: { slug: "horta", centro: [38.534, -28.629], raioKm: 10, cp: ["990"], em: "na Horta", distrito: "Açores", regiao: "Ilhas" },
  "Guimarães": { slug: "guimaraes", centro: [41.442, -8.295], raioKm: 10, cp: ["480","481"], em: "em Guimarães", distrito: "Braga", regiao: "Norte" },
  "Vila Nova de Famalicão": { slug: "vila-nova-de-famalicao", centro: [41.408, -8.52], raioKm: 10, cp: ["476","477"], em: "em Vila Nova de Famalicão", distrito: "Braga", regiao: "Norte" },
  "Barcelos": { slug: "barcelos", centro: [41.532, -8.619], raioKm: 10, cp: ["475"], em: "em Barcelos", distrito: "Braga", regiao: "Norte" },
  "Caldas da Rainha": { slug: "caldas-da-rainha", centro: [39.403, -9.135], raioKm: 10, cp: ["250"], em: "nas Caldas da Rainha", distrito: "Leiria", regiao: "Centro" },
  "Figueira da Foz": { slug: "figueira-da-foz", centro: [40.15, -8.858], raioKm: 10, cp: ["308","309"], em: "na Figueira da Foz", distrito: "Coimbra", regiao: "Centro" },
  "Vila Nova de Gaia": { slug: "vila-nova-de-gaia", centro: [41.129, -8.613], raioKm: 10, cp: ["4400", "4405", "4410", "4415", "4430", "4434"], em: "em Vila Nova de Gaia", distrito: "Porto", regiao: "Norte" },
  "Sintra": { slug: "sintra", centro: [38.79, -9.35], raioKm: 10, cp: ["2705", "2710", "2714", "2725", "2635", "2735", "2745", "2605"], em: "em Sintra", distrito: "Lisboa", regiao: "Lisboa" },
  "Matosinhos": { slug: "matosinhos", centro: [41.182, -8.68], raioKm: 10, cp: ["445", "4460", "4465"], em: "em Matosinhos", distrito: "Porto", regiao: "Norte" },
  "Oliveira de Azeméis": { slug: "oliveira-de-azemeis", centro: [40.841, -8.476], raioKm: 10, cp: ["3720"], em: "em Oliveira de Azeméis", distrito: "Aveiro", regiao: "Norte" },
  "Gondomar": { slug: "gondomar", centro: [41.152, -8.545], raioKm: 10, cp: ["4420", "4435", "4510", "4515"], em: "em Gondomar", distrito: "Porto", regiao: "Norte" },
  "Loures": { slug: "loures", centro: [38.831, -9.168], raioKm: 10, cp: ["2670", "2660", "2680", "2685", "2690", "2695"], em: "em Loures", distrito: "Lisboa", regiao: "Lisboa" },
  "Oeiras": { slug: "oeiras", centro: [38.698, -9.3], raioKm: 10, cp: ["2780", "2770", "2740", "2730", "2790", "2794", "2795", "2799", "2760", "1495"], em: "em Oeiras", distrito: "Lisboa", regiao: "Lisboa" },
  "Cascais": { slug: "cascais", centro: [38.703, -9.415], raioKm: 10, cp: ["2750", "2755", "2645", "2765", "2775", "2785"], em: "em Cascais", distrito: "Lisboa", regiao: "Lisboa" },
  "Almada": { slug: "almada", centro: [38.67, -9.165], raioKm: 10, cp: ["280", "2810", "2815", "2819", "2820", "2825"], em: "em Almada", distrito: "Setúbal", regiao: "Lisboa" },
  "Amadora": { slug: "amadora", centro: [38.757, -9.23], raioKm: 10, cp: ["2700", "2610", "2650", "2720"], em: "na Amadora", distrito: "Lisboa", regiao: "Lisboa" },
  "Vila Franca de Xira": { slug: "vila-franca-de-xira", centro: [38.94, -9], raioKm: 10, cp: ["2600", "2615", "2625", "2626"], em: "em Vila Franca de Xira", distrito: "Lisboa", regiao: "Lisboa" },
  "Odivelas": { slug: "odivelas", centro: [38.793, -9.184], raioKm: 10, cp: ["2675", "2620", "1675", "1685"], em: "em Odivelas", distrito: "Lisboa", regiao: "Lisboa" },
  "Torres Vedras": { slug: "torres-vedras", centro: [39.091, -9.259], raioKm: 10, cp: ["256"], em: "em Torres Vedras", distrito: "Lisboa", regiao: "Lisboa" },
  "Barreiro": { slug: "barreiro", centro: [38.656, -9.065], raioKm: 10, cp: ["283"], em: "no Barreiro", distrito: "Setúbal", regiao: "Lisboa" },
  "Moita": { slug: "moita", centro: [38.651, -8.99], raioKm: 10, cp: ["286", "2835"], em: "na Moita", distrito: "Setúbal", regiao: "Lisboa" },
  "Palmela": { slug: "palmela", centro: [38.59, -8.9], raioKm: 10, cp: ["295", "2965"], em: "em Palmela", distrito: "Setúbal", regiao: "Lisboa" },
  "Lousada": { slug: "lousada", centro: [41.278, -8.284], raioKm: 10, cp: ["462"], em: "em Lousada", distrito: "Porto", regiao: "Norte" },
  "Vila Verde": { slug: "vila-verde", centro: [41.649, -8.436], raioKm: 10, cp: ["473"], em: "em Vila Verde", distrito: "Braga", regiao: "Norte" },
  "Marco de Canaveses": { slug: "marco-de-canaveses", centro: [41.184, -8.149], raioKm: 10, cp: ["463", "4625"], em: "no Marco de Canaveses", distrito: "Porto", regiao: "Norte" },
  "Paredes": { slug: "paredes", centro: [41.206, -8.331], raioKm: 10, cp: ["458"], em: "em Paredes", distrito: "Porto", regiao: "Norte" },
  "Póvoa de Lanhoso": { slug: "povoa-de-lanhoso", centro: [41.576, -8.27], raioKm: 10, cp: ["483"], em: "na Póvoa de Lanhoso", distrito: "Braga", regiao: "Norte" },
  "Trofa": { slug: "trofa", centro: [41.337, -8.56], raioKm: 10, cp: ["4785"], em: "na Trofa", distrito: "Porto", regiao: "Norte" },
  "Paços de Ferreira": { slug: "pacos-de-ferreira", centro: [41.277, -8.376], raioKm: 10, cp: ["459"], em: "em Paços de Ferreira", distrito: "Porto", regiao: "Norte" },
  "Fátima": { slug: "fatima", centro: [39.62, -8.653], raioKm: 10, cp: ["249"], em: "em Fátima", distrito: "Santarém", regiao: "Centro" },
  "Mafra": { slug: "mafra", centro: [38.938, -9.328], raioKm: 10, cp: ["264"], em: "em Mafra", distrito: "Lisboa", regiao: "Lisboa" },
  "Montijo": { slug: "montijo", centro: [38.707, -8.974], raioKm: 10, cp: ["287"], em: "no Montijo", distrito: "Setúbal", regiao: "Lisboa" },
  "Valongo": { slug: "valongo", centro: [41.189, -8.498], raioKm: 10, cp: ["444"], em: "em Valongo", distrito: "Porto", regiao: "Norte" },
  "Maia": { slug: "maia", centro: [41.236, -8.62], raioKm: 10, cp: ["447"], em: "na Maia", distrito: "Porto", regiao: "Norte" },
  "Penafiel": { slug: "penafiel", centro: [41.208, -8.284], raioKm: 10, cp: ["456"], em: "em Penafiel", distrito: "Porto", regiao: "Norte" },
  "Fafe": { slug: "fafe", centro: [41.451, -8.173], raioKm: 10, cp: ["482"], em: "em Fafe", distrito: "Braga", regiao: "Norte" },
  "Felgueiras": { slug: "felgueiras", centro: [41.364, -8.198], raioKm: 10, cp: ["461"], em: "em Felgueiras", distrito: "Porto", regiao: "Norte" },
  "Vila do Conde": { slug: "vila-do-conde", centro: [41.352, -8.748], raioKm: 10, cp: ["448"], em: "em Vila do Conde", distrito: "Porto", regiao: "Norte" },
  "Esposende": { slug: "esposende", centro: [41.536, -8.782], raioKm: 10, cp: ["474"], em: "em Esposende", distrito: "Braga", regiao: "Norte" },
  "Torres Novas": { slug: "torres-novas", centro: [39.481, -8.539], raioKm: 10, cp: ["235"], em: "em Torres Novas", distrito: "Santarém", regiao: "Centro" },
  "Pombal": { slug: "pombal", centro: [39.917, -8.629], raioKm: 10, cp: ["310"], em: "em Pombal", distrito: "Leiria", regiao: "Centro" },
  "Amarante": { slug: "amarante", centro: [41.272, -8.075], raioKm: 10, cp: ["460"], em: "em Amarante", distrito: "Porto", regiao: "Norte" },
  "Santo Tirso": { slug: "santo-tirso", centro: [41.343, -8.477], raioKm: 10, cp: ["4780"], em: "em Santo Tirso", distrito: "Porto", regiao: "Norte" },
  "Póvoa de Varzim": { slug: "povoa-de-varzim", centro: [41.383, -8.764], raioKm: 10, cp: ["449"], em: "na Póvoa de Varzim", distrito: "Porto", regiao: "Norte" },
  "Oliveira do Hospital": { slug: "oliveira-do-hospital", centro: [40.36, -7.862], raioKm: 10, cp: ["340"], em: "em Oliveira do Hospital", distrito: "Coimbra", regiao: "Centro" },
  "Ponte de Lima": { slug: "ponte-de-lima", centro: [41.767, -8.584], raioKm: 10, cp: ["499"], em: "em Ponte de Lima", distrito: "Viana do Castelo", regiao: "Norte" },
  "Entroncamento": { slug: "entroncamento", centro: [39.467, -8.467], raioKm: 10, cp: ["233"], em: "no Entroncamento", distrito: "Santarém", regiao: "Centro" },
  "Marinha Grande": { slug: "marinha-grande", centro: [39.748, -8.932], raioKm: 10, cp: ["243"], em: "na Marinha Grande", distrito: "Leiria", regiao: "Centro" },
  "Peniche": { slug: "peniche", centro: [39.356, -9.381], raioKm: 10, cp: ["252"], em: "em Peniche", distrito: "Leiria", regiao: "Centro" },
  "Ovar": { slug: "ovar", centro: [40.859, -8.625], raioKm: 10, cp: ["388"], em: "em Ovar", distrito: "Aveiro", regiao: "Centro" },
  "São João da Madeira": { slug: "sao-joao-da-madeira", centro: [40.895, -8.491], raioKm: 10, cp: ["370"], em: "em São João da Madeira", distrito: "Aveiro", regiao: "Norte" },
  "Lousã": { slug: "lousa", centro: [40.112, -8.247], raioKm: 10, cp: ["320"], em: "na Lousã", distrito: "Coimbra", regiao: "Centro" },
  "Santa Maria da Feira": { slug: "santa-maria-da-feira", centro: [40.925, -8.543], raioKm: 10, cp: ["452"], em: "em Santa Maria da Feira", distrito: "Aveiro", regiao: "Norte" },
  "Covilhã": { slug: "covilha", centro: [40.281, -7.505], raioKm: 10, cp: ["620"], em: "na Covilhã", distrito: "Castelo Branco", regiao: "Centro" },
  "Tomar": { slug: "tomar", centro: [39.604, -8.415], raioKm: 10, cp: ["230"], em: "em Tomar", distrito: "Santarém", regiao: "Centro" },
  "Chaves": { slug: "chaves", centro: [41.740, -7.471], raioKm: 10, cp: ["540"], em: "em Chaves", distrito: "Vila Real", regiao: "Norte" },
  "Portimão": { slug: "portimao", centro: [37.138, -8.537], raioKm: 10, cp: ["850"], em: "em Portimão", distrito: "Faro", regiao: "Algarve" },
  "Loulé": { slug: "loule", centro: [37.139, -8.023], raioKm: 10, cp: ["810"], em: "em Loulé", distrito: "Faro", regiao: "Algarve" },
  "Albufeira": { slug: "albufeira", centro: [37.089, -8.247], raioKm: 10, cp: ["820"], em: "em Albufeira", distrito: "Faro", regiao: "Algarve" },
  "Câmara de Lobos": { slug: "camara-de-lobos", centro: [32.648, -16.975], raioKm: 10, cp: ["930"], em: "em Câmara de Lobos", distrito: "Madeira", regiao: "Ilhas" },
  "Machico": { slug: "machico", centro: [32.716, -16.767], raioKm: 10, cp: ["920"], em: "em Machico", distrito: "Madeira", regiao: "Ilhas" },
  "Lagos": { slug: "lagos", centro: [37.102, -8.674], raioKm: 10, cp: ["860"], em: "em Lagos", distrito: "Faro", regiao: "Algarve" },
  "Tavira": { slug: "tavira", centro: [37.126, -7.649], raioKm: 10, cp: ["880"], em: "em Tavira", distrito: "Faro", regiao: "Algarve" },
  "Abrantes": { slug: "abrantes", centro: [39.463, -8.197], raioKm: 10, cp: ["220"], em: "em Abrantes", distrito: "Santarém", regiao: "Centro" },
  "Ponte de Sor": { slug: "ponte-de-sor", centro: [39.252, -8.012], raioKm: 10, cp: ["740"], em: "em Ponte de Sor", distrito: "Portalegre", regiao: "Alentejo" },
  "Elvas": { slug: "elvas", centro: [38.881, -7.162], raioKm: 10, cp: ["735"], em: "em Elvas", distrito: "Portalegre", regiao: "Alentejo" },
  "Estremoz": { slug: "estremoz", centro: [38.842, -7.586], raioKm: 10, cp: ["710"], em: "em Estremoz", distrito: "Évora", regiao: "Alentejo" },
  "Moura": { slug: "moura", centro: [38.142, -7.451], raioKm: 10, cp: ["786"], em: "em Moura", distrito: "Beja", regiao: "Alentejo" },
  "Serpa": { slug: "serpa", centro: [37.944, -7.598], raioKm: 10, cp: ["783"], em: "em Serpa", distrito: "Beja", regiao: "Alentejo" },
  "Macedo de Cavaleiros": { slug: "macedo-de-cavaleiros", centro: [41.538, -6.962], raioKm: 10, cp: ["534"], em: "em Macedo de Cavaleiros", distrito: "Bragança", regiao: "Norte" },
  "Mirandela": { slug: "mirandela", centro: [41.488, -7.185], raioKm: 10, cp: ["537"], em: "em Mirandela", distrito: "Bragança", regiao: "Norte" },
  "Valpaços": { slug: "valpacos", centro: [41.607, -7.31], raioKm: 10, cp: ["543"], em: "em Valpaços", distrito: "Vila Real", regiao: "Norte" },
  "Vila Pouca de Aguiar": { slug: "vila-pouca-de-aguiar", centro: [41.502, -7.643], raioKm: 10, cp: ["545"], em: "em Vila Pouca de Aguiar", distrito: "Vila Real", regiao: "Norte" },
  "Lamego": { slug: "lamego", centro: [41.097, -7.81], raioKm: 10, cp: ["510"], em: "em Lamego", distrito: "Viseu", regiao: "Norte" },
  "Seia": { slug: "seia", centro: [40.421, -7.704], raioKm: 10, cp: ["627"], em: "em Seia", distrito: "Guarda", regiao: "Centro" },
  "Gouveia": { slug: "gouveia", centro: [40.494, -7.592], raioKm: 10, cp: ["629"], em: "em Gouveia", distrito: "Guarda", regiao: "Centro" },
  "Fundão": { slug: "fundao", centro: [40.139, -7.501], raioKm: 10, cp: ["623"], em: "no Fundão", distrito: "Castelo Branco", regiao: "Centro" },
  "Ribeira Brava": { slug: "ribeira-brava", centro: [32.671, -17.065], raioKm: 10, cp: ["935"], em: "na Ribeira Brava", distrito: "Madeira", regiao: "Ilhas" },
  "Santa Cruz": { slug: "santa-cruz", centro: [32.688, -16.794], raioKm: 10, cp: ["910"], em: "em Santa Cruz", distrito: "Madeira", regiao: "Ilhas" }
};
// No Norte pesquisa-se bem mais "cabeleireira" (Trends 12 meses, 27/11/2026: Braga ~26 e Porto ~22 por cada 100
// "cabeleireiro", contra ~9 em Lisboa e ~2 em Coimbra). "Cabeleireiro" continua primeiro (4× mais) e o plural
// "cabeleireiras" quase não se pesquisa. Os perfis ficam neutros: "cabeleireira" num salão como
// "Cabeleireiro Pedro Ferreira" estaria errado.
const usaFeminino = (cid) => cid.regiao === "Norte";
// Só os tipos com `nomeNorte` (hoje, cabeleireiro) mudam no Norte.
const rotulo = (cat, cid) => (usaFeminino(cid) && cat.nomeNorte ? cat.nomeNorte : cat.nome);
const MIN_FICHAS_CIDADE = 3;
const REGIOES_MAPA = ["Norte", "Centro", "Lisboa", "Alentejo", "Algarve", "Madeira", "Açores"];
const regiaoMapa = (nome) => {
  const cidade = CIDADES[nome];
  return cidade.regiao === "Ilhas" ? cidade.distrito : cidade.regiao;
};

const EM_REGIAO = { Norte: "no Norte", Centro: "no Centro", Lisboa: "em Lisboa", Alentejo: "no Alentejo", Algarve: "no Algarve", Madeira: "na Madeira", "Açores": "nos Açores" };

// Tipos de cada ficha: `categorias` (o 1.º é o principal e decide a pasta da ficha). Sem o campo, é cabeleireiro.
const categoriasDe = (c) => (Array.isArray(c.categorias) && c.categorias.length ? c.categorias : ["cabeleireiro"]);
const principal = (c) => DIRETORIO[categoriasDe(c)[0]];
const urlPerfil = (c) => `${principal(c).pasta}/${c.slug}/`;
const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// "a", "a e b", "a, b e c"
const listaE = (xs) => (xs.length > 1 ? xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1] : xs[0] || "");

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dataPt = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; };
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const SCHEMA_DIAS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hh = (t) => { const [h, m] = t.split(":"); return Number(h) + "h" + (m === "00" ? "" : m); };

const { cabeca, versao } = require("./layout.js");
const ICO_PIN = '<svg class="m-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const ICO_RELOGIO = '<svg class="m-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 7.5V12l3 2"/></svg>';

const km = (a, b) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};

// ── Mapa (Leaflet + mosaicos Esri) ───────────────────────────────────
const MAPA_HEAD = `  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" integrity="sha512-h9FcoyWjHcOcmEVkxOfTLnmZFWIH0iZhZT1H2TbOq55xssQGEJHEaIm+PgoUaZbRvQTNTluNOEfb1ZRy6D3BOw==" crossorigin="anonymous" />
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js" integrity="sha512-puJW3E/qXDqYp9IfhAI54BJEaWIfloJ7JWs7OeD5i6ruC9JZL1gERT1wjtwXFlh7CjE7ZJ+/vcRZRkIYIb6p4g==" crossorigin="anonymous"></script>
`;
// Cabeçalho das páginas com mapa: Leaflet, agrupamento de pontos e o nosso mapa (mapa-diretorio.*).
const mapaHead = (root) => `${MAPA_HEAD}  <link rel="stylesheet" href="${root}${versao("mapa-diretorio.css")}" />
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.min.js" integrity="sha512-TiMWaqipFi2Vqt4ugRzsF8oRoGFlFFuqIi30FFxEPNw58Ov9mOy6LgC05ysfkxwLE0xVeZtmr92wVg9siAFRWA==" crossorigin="anonymous"></script>
  <script defer src="${root}${versao("horario-salao.js")}"></script>
  <script defer src="${root}${versao("mapa-diretorio.js")}"></script>
`;
const mapa = (rotuloMapa) => `<div id="mapa" class="m-map" role="region" aria-label="${esc(rotuloMapa)}"><p class="m-map-fallback">Consulta a lista para encontrar um salão.</p></div>
    <p class="m-map-note">Mapa © Esri. Dados © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a>.</p>`;
// A semana para horario-salao.js: 7 dias separados por "|" (segunda primeiro), intervalos por vírgula.
const semanaTexto = (sem) => sem.map((d) => d.map((i) => i.join("-")).join(",")).join("|");
const aproximado = (c) => !!c.fontes?.some((f) => f.startsWith("OpenStreetMap: localização aproximada"));

// Cartão à direita no topo do perfil (12/12): mapa fixo da rua e o estado do momento. Só os mosaicos que cabem
// na caixa (480 × 230 px), em <img>, sem carregar a Leaflet. O texto do estado é escrito por horario-salao.js.
const MAPA_FIXO = { z: 16, meiaLargura: 240, acima: 130, abaixo: 100 };
function cartaoLocal(c) {
  const { z, meiaLargura, acima, abaixo } = MAPA_FIXO;
  const n = 2 ** z, rad = c.coords[0] * Math.PI / 180;
  const x = (c.coords[1] + 180) / 360 * n, y = (1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2 * n;
  const mosaicos = [];
  for (let ty = Math.floor(y - acima / 256); ty <= Math.floor(y + abaixo / 256); ty++) {
    for (let tx = Math.floor(x - meiaLargura / 256); tx <= Math.floor(x + meiaLargura / 256); tx++) {
      mosaicos.push(`<img src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${ty}/${tx}" alt="" width="256" height="256" loading="lazy" decoding="async" style="left:${Math.round((tx - x) * 256)}px;top:${Math.round((ty - y) * 256)}px" />`);
    }
  }
  const sem = semana(c);
  return `<section class="m-local" aria-label="Onde fica e horário de hoje">
      <div class="m-local-map">
        <a href="${mapsUrl(c)}" rel="noopener" target="_blank" data-oc-click="mapa-topo" tabindex="-1" aria-hidden="true"><span class="m-local-tiles">${mosaicos.join("")}</span><svg class="m-local-pin" viewBox="0 0 36 46" width="36" height="46"><path d="M18 44S3 29 3 17a15 15 0 0 1 30 0c0 12-15 27-15 27z"/><circle cx="18" cy="17" r="5.5"/></svg></a>
        ${aproximado(c) ? '<p class="m-local-aprox">Localização aproximada na rua</p>' : ""}
        <p class="m-local-attr">© Esri · © <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a></p>
      </div>
      <div class="m-local-info">
        <p class="m-local-state is-unknown"${sem ? ` data-horario-salao="${semanaTexto(sem)}"${regiaoMapa(c.city) === "Açores" ? " data-acores" : ""}${c.telefone ? " data-telefone" : ""}${semContacto(c) ? " data-sem-contacto" : ""}` : ""}><strong>${sem ? "Horário habitual" : "Horário por confirmar"}</strong><span>${sem ? "Vê os dias mais abaixo." : c.telefone ? "Liga antes de ir." : semContacto(c) ? "" : "Confirma antes de ir."}</span></p>
        <a class="m-local-link" href="${mapsUrl(c)}" rel="noopener" target="_blank" data-oc-click="mapa-topo">Ver no mapa ↗</a>
      </div>
    </section>`;
}

// O que o mapa precisa de saber de cada salão.
function dadosMapa(c) {
  const sem = semana(c);
  return `data-salao="${esc(c.nome)}" data-city="${esc(c.city)}" data-em="${esc(CIDADES[c.city].em)}" data-zone="${esc(c.zone || "")}" data-salon-region="${esc(regiaoMapa(c.city))}" data-coords="${c.coords.join(",")}" data-approximate="${aproximado(c)}"${c.sem_maps ? ' data-morada="true"' : ""}${semContacto(c) ? " data-sem-contacto" : ""}${sem ? ` data-semana="${semanaTexto(sem)}"` : ""}`;
}

// ── Peças ───────────────────────────────────────────────────────────
function semana(c) {
  return c.horario ? H.parsePt(c.horario) : null;
}
function resumoHorario(c) {
  return c.horario ? c.horario : "Horário ainda por confirmar";
}
function linksDoSalao(c) {
  const out = [];
  if (c.booking) out.push({ tipo: "booking", label: "Marcar online", href: c.booking });
  if (c.whatsapp) out.push({ tipo: "whatsapp", label: "WhatsApp", href: c.whatsapp });
  if (c.instagram) out.push({ tipo: "instagram", label: "Instagram", href: c.instagram });
  if (c.facebook) out.push({ tipo: "facebook", label: "Facebook", href: c.facebook });
  if (c.website) out.push({ tipo: "website", label: "Site", href: c.website });
  return out;
}
// Sem telefone nem ligações: não se manda confirmar com um salão que não dá como o contactar (30/12).
const semContacto = (c) => !c.telefone && !linksDoSalao(c).length;
// Salões sem ficha no Google Maps (confirmados pelas redes sociais, `sem_maps: true`): procurar só a morada,
// senão o Maps mostrava outro sítio com nome parecido.
const mapsUrl = (c) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.sem_maps ? c.morada : `${c.nome}, ${c.morada}`);
// De onde vêm os dados da ficha, dito na página, quando não vêm do Google Maps (`confirmada_em`: a página do
// próprio salão no Instagram, no Facebook ou no site dele).
const confirmadaEm = (c) => {
  if (!c.sem_maps) return "";
  const casa = DIRETORIO[categoriasDe(c)[0]].casa;
  return c.confirmada_em === "site" ? ` no site do ${casa}` : ` na página do ${casa} no ${c.confirmada_em}`;
};
const telHref = (t) => "tel:" + t.replace(/\s+/g, "");

function cartaoSalao(c, root, { attrs = "", noMapa = false } = {}) {
  return `<article class="m-salon"${attrs ? " " + attrs : ""}>
  <h3><a href="${root}${urlPerfil(c)}">${esc(c.nome)}</a></h3>
  ${c.zone ? `<p class="m-salon-zone">${esc(c.zone)}</p>` : ""}
  <p class="m-salon-line m-salon-where">${ICO_PIN}<span>${esc(c.morada)}</span></p>
  <p class="m-salon-line m-salon-hours">${ICO_RELOGIO}<span>${esc(resumoHorario(c))}</span></p>
  ${abreSabadoTarde(c) ? `<p class="m-salon-badges"><span class="m-badge">Abre ao sábado à tarde</span></p>` : ""}
  <div class="m-salon-actions">${c.telefone ? `<a class="m-chip" href="${telHref(c.telefone)}" data-oc-click="phone" data-oc-slug="${c.slug}">Ligar</a>` : ""}<a class="m-chip m-chip--ghost" href="${root}${urlPerfil(c)}">Ver salão</a>${noMapa ? `<button class="m-chip m-chip--ghost" type="button" data-show-marker aria-controls="mapa" aria-label="Ver ${esc(c.nome)} no mapa" hidden>No mapa</button>` : ""}</div>
</article>`;
}

// ── Perfil ──────────────────────────────────────────────────────────
// comPerfil: só as fichas que têm página (os vizinhos têm de ter ficha para onde ligar).
// ── Apresentação do perfil (12/12): só com factos da ficha ──
// "de segunda a sábado", "de segunda a sábado, exceto à quarta", "à quinta e à sexta"
function diasAbertos(sem) {
  const ds = sem.map((d, i) => (d.length ? i : -1)).filter((i) => i >= 0), nomes = DIAS.map((d) => d.toLowerCase());
  if (ds.length === 7) return "todos os dias";
  const [primeiro, ultimo] = [ds[0], ds[ds.length - 1]], falta = sem.findIndex((d, i) => i > primeiro && i < ultimo && !d.length);
  if (ds.length > 2 && ultimo - primeiro === ds.length - 1) return `de ${nomes[primeiro]} a ${nomes[ultimo]}`;
  if (ds.length > 3 && ultimo - primeiro === ds.length) return `de ${nomes[primeiro]} a ${nomes[ultimo]}, exceto ${falta > 4 ? "ao" : "à"} ${nomes[falta]}`;
  return listaE(ds.map((i) => `${i > 4 ? "ao" : "à"} ${nomes[i]}`));
}
function abertura(c, links) {
  const sem = semana(c), tem = (t) => links.find((l) => l.tipo === t);
  const rede = tem("instagram") ? "o Instagram" : tem("facebook") ? "o Facebook" : tem("website") ? "o site" : "";
  const marcar = tem("booking") ? "Marca online a tua próxima visita."
    : c.telefone && rede ? `Espreita ${rede} e liga para marcares a tua visita.`
      : c.telefone ? "Liga e marca a tua próxima visita."
        : rede ? `Espreita ${rede} e marca por lá a tua visita.` : "Passa por lá para marcares a tua visita.";
  const onde = maiuscula(CIDADES[c.city].em);
  return sem && sem.some((d) => d.length) ? `${onde}, de portas abertas ${diasAbertos(sem)}. ${marcar}` : `${onde}, à tua espera. ${marcar}`;
}
// "Bom saber": o que o horário e a ficha dizem e interessa a quem vai marcar.
function bomSaber(c, links) {
  const sem = semana(c), out = [];
  if (links.some((l) => l.tipo === "booking")) out.push("Marcação online");
  if (sem) {
    const uteis = sem.slice(0, 5).filter((d) => d.length);
    if (abreSabadoTarde(c)) out.push("Abre ao sábado à tarde");
    if (sem[6].length) out.push("Abre ao domingo");
    if (uteis.length && uteis.every((d) => d.some(([a, f]) => a <= "12:30" && f >= "14:30"))) out.push("Aberto à hora de almoço");
    if (uteis.some((d) => d[d.length - 1][1] >= "20:00")) out.push("Aberto até às 20h ou mais tarde");
    if (fechaSegunda(c)) out.push("Fecha à segunda-feira");
  }
  return out;
}

// Endereço como se lê: sem protocolo, sem «index.html» e, nas páginas do Facebook só com número, sem o endereço.
function textoLink(href) {
  if (/facebook\.com\/profile\.php/.test(href)) return "Página no Facebook";
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/(\/index\.html)?\/?$/, "");
}

function perfil(c, comPerfil, CONFIG) {
  const cid = CIDADES[c.city];
  const catKey = categoriasDe(c)[0];
  const cat = DIRETORIO[catKey];
  const root = "../../";
  const url = CONFIG.SITE_URL + urlPerfil(c);
  const urlCidade = `${cat.pasta}/${cid.slug}/`;
  const sem = semana(c);
  const links = linksDoSalao(c);
  const piloto = c.city === "Albufeira" && catKey === "cabeleireiro";
  const marcacao = links.find((l) => l.tipo === "booking" || l.tipo === "whatsapp");
  const linkContacto = (l, classe) => `<a class="btn ${classe}" href="${esc(l.href)}" rel="nofollow noopener" target="_blank" data-oc-click="${l.tipo}-resumo">${esc(l.label)} ↗</a>`;
  const ligar = (classe) => c.telefone ? `<a class="btn ${classe}" href="${telHref(c.telefone)}" data-oc-click="phone-resumo">Ligar ${esc(c.telefone)}</a>` : "";
  const vizinhos = comPerfil.filter((o) => o.city === c.city && o.slug !== c.slug && categoriasDe(o).includes(catKey))
    .sort((a, b) => km(a.coords, c.coords) - km(b.coords, c.coords)).slice(0, 6);
  const tipos = [...new Set(categoriasDe(c).map((k) => DIRETORIO[k].schema))];

  const partes = ["morada"];
  if (c.telefone) partes.push("telefone");
  if (c.horario) partes.push("horário");
  if (links.length) partes.push("redes sociais");
  const lista = partes.length > 1 ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1] : partes[0];
  const description = `${c.nome}, ${cat.singular} ${cid.em}${c.zone ? ` (${c.zone})` : ""}: ${lista}. Informação confirmada a ${dataPt(c.ultima_validacao)}.`;

  const horarioHtml = sem
    ? `<table class="m-hours"><tbody>${sem.map((ivs, d) => `<tr data-d="${d}"><th scope="row">${DIAS[d]}</th><td>${ivs.length ? ivs.map((i) => `${hh(i[0])}–${hh(i[1])}`).join(" e ") : "Fechado"}</td></tr>`).join("")}</tbody></table>
<p class="m-source">${c.horario_fonte.url ? `Fonte do horário: <a href="${esc(c.horario_fonte.url)}" rel="noopener">${esc(c.horario_fonte.nome)}</a>` : `Fonte do horário: ${esc(c.horario_fonte.nome)}`}, consultada a ${dataPt(c.horario_fonte.data)}. Confirma com o salão antes de ir.</p>
<script>(function () { var d = (new Date().getDay() + 6) % 7, r = document.querySelector('.m-hours tr[data-d="' + d + '"]'); if (!r) return; r.classList.add("is-today"); var th = r.querySelector("th"), s = document.createElement("span"); s.className = "m-today"; s.textContent = "hoje"; th.appendChild(s); })();</script>`
    : `<p>O horário ainda não está confirmado.${c.telefone ? " Liga antes de ir." : links.length ? ` Confirma na página do ${cat.casa} antes de ir.` : ""}</p>`;

  const contactos = [
    `<div><dt>Morada</dt><dd>${esc(c.morada)}<br /><a href="${mapsUrl(c)}" rel="noopener" target="_blank" data-oc-click="mapa">Abrir no Google Maps ↗</a></dd></div>`,
    c.telefone ? `<div><dt>Telefone</dt><dd><a href="${telHref(c.telefone)}" data-oc-click="phone">${esc(c.telefone)}</a></dd></div>` : "",
    ...links.map((l) => `<div><dt>${esc(l.label)}</dt><dd><a href="${esc(l.href)}" rel="nofollow noopener" target="_blank" data-oc-click="${l.tipo}">${esc(textoLink(l.href))} ↗</a></dd></div>`)
  ].join("");

  const acoes = `<section class="m-pagehead-actions" aria-labelledby="pronto">
      <h2 id="pronto">Pronta para marcar?</h2>
      <div class="m-ready-actions">
        ${piloto && marcacao ? linkContacto(marcacao, "btn-primary") + ligar("btn-secondary") : ligar("btn-primary")}
        ${!piloto && links[0] ? linkContacto(links[0], "btn-secondary") : ""}
        <a class="btn btn-secondary" href="${mapsUrl(c)}" rel="noopener" target="_blank" data-oc-click="mapa-resumo">Como chegar ↗</a>
      </div>
    </section>`;
  // `apresentacao` e `servicos`: opcionais, só com texto enviado pelo salão (formulário adicionar-salao/ ou contacto/).
  const saber = bomSaber(c, links);
  const apresenta = `${c.apresentacao || c.servicos?.length ? `  <section class="m-section m-sobre-salao" aria-labelledby="sobre-salao">
    <h2 id="sobre-salao">O salão</h2>
    ${c.apresentacao ? `<p>${esc(c.apresentacao)}</p>` : ""}${c.servicos?.length ? `
    <ul class="m-servicos" aria-label="Serviços">${c.servicos.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
    <p class="m-source">Apresentação enviada pelo salão.</p>
  </section>
` : ""}${saber.length ? `  <section class="m-saber" aria-labelledby="bom-saber">
    <h2 id="bom-saber">Bom saber</h2>
    <ul>${saber.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </section>
` : ""}`;
  const main = `${cabeca({
    largura: "ficha",
    crumbs: [["Início", root], [cat.nome, `${root}${cat.pasta}/`], [c.city, root + urlCidade], [c.nome]],
    eyebrow: `${maiuscula(cat.singular)} ${c.zone ? `· ${c.zone}, ${c.city}` : cid.em}`,
    h1: c.nome,
    lead: esc(abertura(c, links)),
    extra: acoes,
    lado: cartaoLocal(c)
  })}
<div class="container m-article-wrap">
<article class="m-article m-profile">
${apresenta}  <div class="m-profile-grid">
    <section class="m-section" aria-labelledby="contactos">
      <h2 id="contactos">Contactos</h2>
      <dl class="m-contacts">${contactos}</dl>
    </section>

    <section class="m-section" aria-labelledby="horario">
      <h2 id="horario">Horário</h2>
      ${horarioHtml}
    </section>
  </div>${piloto ? `

  <aside class="m-section" aria-labelledby="cuidados-guia">
    <h2 id="cuidados-guia">Cuida do cabelo entre visitas</h2>
    <p>Se as pontas ficam secas entre lavagens, vê <a class="m-card-link" href="${root}revista/melhor-mascara-de-cabelo/" data-oc-click="guia-mascara-de-cabelo">como escolher uma máscara para o teu cabelo</a>.</p>
  </aside>` : ""}

  ${CONTACTO.ATIVO ? `<aside class="m-owner">
    <h2>Trabalhas neste ${esc(cat.casa)}?</h2>
    <p>Esta página pode contar mais sobre a casa. Para acrescentares uma apresentação e os serviços, ou corrigires alguma informação, ${CONTACTO.escreveNos(root, "ficha", `${maiuscula(cat.casa)}: ${c.nome} (${c.city})`)}. É gratuito.</p>
  </aside>` : ""}

  ${vizinhos.length ? `<section class="m-section" aria-labelledby="perto">
    <h2 id="perto">Mais ${esc(rotulo(cat, cid).toLowerCase())} ${esc(cid.em)}</h2>
    <div class="m-salons">${vizinhos.map((v) => cartaoSalao(v, root)).join("\n")}</div>
    <p><a class="m-card-link" href="${root}${urlCidade}">Ver todos os ${esc(cat.curto)} ${esc(cid.em)} →</a></p>
  </section>` : ""}

  <p class="m-source">Informação confirmada a ${dataPt(c.ultima_validacao)}${esc(confirmadaEm(c))}. Inclui dados © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a> (ODbL).</p>
</article>
</div>`;

  const ld = {
    "@context": "https://schema.org", "@type": tipos.length > 1 ? tipos : tipos[0], name: c.nome, url,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.morada.replace(new RegExp(`,?\\s*${c.codigo_postal} ${c.city}$`), ""),
      postalCode: c.codigo_postal, addressLocality: c.city, addressRegion: cid.distrito, addressCountry: "PT"
    },
    geo: { "@type": "GeoCoordinates", latitude: c.coords[0], longitude: c.coords[1] }
  };
  if (c.telefone) ld.telephone = c.telefone.replace(/\s+/g, "");
  const specs = sem ? H.toSchemaSpecs(sem) : null;
  if (specs) ld.openingHoursSpecification = specs;
  const same = [c.instagram, c.facebook, c.website].filter(Boolean);
  if (same.length) ld.sameAs = same;

  return {
    path: urlPerfil(c),
    page: "profile",
    extraHead: sem ? `  <script defer src="${root}${versao("horario-salao.js")}"></script>\n` : "",
    slug: c.slug,
    title: `${c.nome} – ${cat.singular} ${cid.em} | ${CONFIG.SITE_NAME}`,
    description,
    navCurrent: `${cat.pasta}/`,
    main,
    jsonLd: [ld, {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: CONFIG.SITE_URL },
        { "@type": "ListItem", position: 2, name: cat.nome, item: `${CONFIG.SITE_URL}${cat.pasta}/` },
        { "@type": "ListItem", position: 3, name: c.city, item: CONFIG.SITE_URL + urlCidade },
        { "@type": "ListItem", position: 4, name: c.nome, item: url }
      ]
    }]
  };
}

// ── Página de cidade ────────────────────────────────────────────────
function abreSabadoTarde(c) { const s = semana(c); return !!(s && s[5].some(([, fecha]) => fecha >= "15:00")); } // 30/12: 13:30 contava salões que fecham às 14h
// "Destes, 5 abrem ao sábado à tarde e 2 fecham à segunda-feira"; quando são todos, "Os três salões abrem…" (30/12).
const POR_EXTENSO = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
function factosCidade(n, sabTarde, segunda, curto) {
  const sab = (x) => `${x === 1 ? "abre" : "abrem"} ao sábado à tarde`;
  const seg = (x) => `${x === 1 ? "fecha" : "fecham"} à segunda-feira`;
  const ext = (x) => POR_EXTENSO[x] || x;
  if (sabTarde === n && segunda === n) return `Os ${ext(n)} ${curto} ${sab(n)} e ${seg(n)}`;
  if (sabTarde === n) return `Os ${ext(n)} ${curto} ${sab(n)}${segunda ? ` e ${ext(segunda)} ${seg(segunda)}` : ""}`;
  if (segunda === n) return `Os ${ext(n)} ${curto} ${seg(n)}${sabTarde ? ` e ${ext(sabTarde)} ${sab(sabTarde)}` : ""}`;
  const factos = [sabTarde ? `${sabTarde} ${sab(sabTarde)}` : "", segunda ? `${segunda} ${seg(segunda)}` : ""].filter(Boolean);
  return factos.length ? `Destes, ${factos.join(" e ")}` : "";
}
function fechaSegunda(c) { const s = semana(c); return !!(s && !s[0].length); }

// outros: [{ nome, url, n }] dos outros tipos com página nesta cidade (url relativa à raiz do site).
// guias: [{ nome, url }] dos guias da revista ligados a este tipo (05/12: só os de cabelo, nos cabeleireiros).
function paginaCidade(nome, lista, catKey, CONFIG, outros = [], guias = []) {
  const cid = CIDADES[nome];
  const cat = DIRETORIO[catKey];
  const root = "../../";
  const path = `${cat.pasta}/${cid.slug}/`;
  const url = CONFIG.SITE_URL + path;
  const fem = usaFeminino(cid) && cat.procuraNorte;
  const rot = rotulo(cat, cid);
  const n = lista.length;
  const sabTarde = lista.filter(abreSabadoTarde).length;
  const segunda = lista.filter(fechaSegunda).length;
  const ultima = lista.map((c) => c.ultima_validacao).sort().pop();
  const factos = factosCidade(n, sabTarde, segunda, esc(cat.curto));
  const ordenada = lista.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  // Nem todas as páginas têm telefone ou horário confirmado: prometer só o que existe em todas (01/12; texto de 13/12).
  const comQue = lista.every((c) => c.telefone && c.horario)
    ? "com morada, telefone e horário"
    : "com morada e mapa e, sempre que possível, telefone e horário";

  const main = `${cabeca({
    crumbs: [["Início", root], [cat.nome, `${root}${cat.pasta}/`], [nome]],
    h1: `${rot} ${cid.em}`,
    lead: `${fem ? `Procuras ${cat.procuraNorte} ${esc(cid.em)}? ` : ""}Descobre ${n} ${esc(cat.plural)} ${esc(cid.em)}, ${comQue}${factos ? `. ${factos}` : ""}.`
  })}
<div class="container m-hub" data-mapa-saloes>
  <div class="m-map-shell">${mapa(`Mapa: ${rot} ${cid.em}`)}</div>
  <section class="m-section" aria-labelledby="lista">
    <h2 id="lista">Os ${n} ${esc(cat.curto)}</h2>
    <div class="m-salons m-salons--grid" data-lista-saloes>${ordenada.map((c) => cartaoSalao(c, root, { attrs: dadosMapa(c), noMapa: true })).join("\n")}</div>
  </section>
  ${outros.length ? `<nav class="m-also" aria-label="Também ${esc(cid.em)}">
    <h2>Também ${esc(cid.em)}</h2>
    <div class="m-also-links">${outros.map((o) => `<a href="${root}${o.url}">${esc(o.nome)} <span>${o.n}</span></a>`).join("")}</div>
  </nav>` : ""}
  ${guias.length ? `<nav class="m-also m-also--guias" aria-labelledby="guias-revista">
    <h2 id="guias-revista">Para cuidares do cabelo entre visitas</h2>
    <p>Os guias da revista ajudam-te a escolher o que usar em casa, do secador ao óleo.</p>
    <div class="m-also-links">${guias.map((g) => `<a href="${root}${g.url}">${esc(g.nome)}</a>`).join("")}</div>
  </nav>` : ""}
  ${CONTACTO.ATIVO ? `<aside class="m-owner">
    <h2>Falta o teu ${esc(cat.casa)}?</h2>
    <p>Queremos que te encontrem ${esc(cid.em)}. Se ainda não fazes parte do diretório, ${CONTACTO.juntarSalao(root, `adiciona o teu ${cat.casa}`, nome)}. O registo é gratuito.</p>
  </aside>` : ""}
  <p class="m-source">Informação confirmada até ${dataPt(ultima)}. Inclui dados © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a> (ODbL).</p>
</div>`;

  return {
    path,
    page: "city",
    slug: cid.slug,
    title: `${rot} ${cid.em}: ${n} ${cat.curto} com morada e horário | ${CONFIG.SITE_NAME}`,
    description: `${fem ? `Procuras ${cat.procuraNorte} ${cid.em}? ` : ""}${n} ${fem ? cat.curto : `${cat.procuraPlural} ${cid.em}`} confirmados um a um, com morada e mapa. Consulta também os contactos e horários disponíveis.`,
    navCurrent: `${cat.pasta}/`,
    extraHead: mapaHead(root),
    main,
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "CollectionPage", name: `${rot} ${cid.em}`, url,
        mainEntity: { "@type": "ItemList", numberOfItems: n, itemListElement: ordenada.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: CONFIG.SITE_URL + urlPerfil(c), name: c.nome })) }
      },
      {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: CONFIG.SITE_URL },
          { "@type": "ListItem", position: 2, name: cat.nome, item: `${CONFIG.SITE_URL}${cat.pasta}/` },
          { "@type": "ListItem", position: 3, name: nome, item: url }
        ]
      }
    ]
  };
}

// ── Hub de um tipo ({pasta}/): todas as cidades com página, com mapa ──────────────
function explorador(todos, cat, pesquisa) {
  const regiao = (c) => regiaoMapa(c.city);
  const saloes = todos.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  return `<section id="explorar" class="m-explore" data-mapa-saloes data-lista-rola aria-label="Pesquisa e mapa de ${esc(cat.plural)}">
  <div class="m-explore-panel">
    <div data-explore-controls hidden>
      <form class="m-explore-search">
        <label for="pesquisa-saloes">Procura por cidade, zona ou nome</label>
        <input id="pesquisa-saloes" type="search" placeholder="Cidade ou salão" />
        <button class="btn btn-primary" type="submit">Procurar</button>
        <button class="m-chip m-chip--ghost" type="button" data-nearby hidden>Perto de mim</button>
      </form>
      <div class="m-explore-regions" role="group" aria-label="Filtrar por região">
        <button class="m-chip" type="button" data-region="" aria-pressed="true">Portugal</button>
        ${REGIOES_MAPA.filter((r) => todos.some((c) => regiao(c) === r)).map((r) => `<button class="m-chip" type="button" data-region="${esc(r)}" aria-pressed="false">${esc(r)} (${todos.filter((c) => regiao(c) === r).length})</button>`).join("")}
      </div>
    </div>
    <h2>Resultados <span data-result-count></span></h2>
    <p data-result-message role="status"></p>
    <ul class="m-explore-list" data-lista-saloes>
      ${saloes.map((c) => `<li ${dadosMapa(c)}>${cartaoSalao(c, "../", { noMapa: true })}</li>`).join("")}
    </ul>
    <button class="btn btn-secondary m-explore-more" type="button" data-more hidden>Mostrar mais salões</button>
  </div>
  <div class="m-explore-map">
    ${mapa(`Mapa de ${cat.plural}`)}
  </div>
  <script type="application/json" data-saloes-dados>${JSON.stringify({ ...pesquisa, regioes: REGIOES_MAPA.filter((r) => todos.some((c) => regiao(c) === r)).map((r) => [r, EM_REGIAO[r]]) }).replace(/</g, "\\u003c")}</script>
</section>`;
}

// `pesquisa`: cidades [nome, pasta], terras sem página [nome, cidade mais perto, km] e códigos postais [início, cidade].
function hub(porCidade, todos, catKey, CONFIG, pesquisa) {
  const cat = DIRETORIO[catKey];
  const root = "../";
  const nomes = Object.keys(porCidade);
  const listaCidades = nomes.length > 1 ? nomes.slice(0, -1).join(", ") + " e " + nomes[nomes.length - 1] : nomes[0];
  const cartaoCidade = (nome) => `<article class="m-card">
      <span class="m-tag">${porCidade[nome].length} ${esc(cat.curto)}</span>
      <h3><a href="${CIDADES[nome].slug}/">${esc(rotulo(cat, CIDADES[nome]))} ${esc(CIDADES[nome].em)}</a></h3>
    </article>`;
  const cidadesPorRegiao = REGIOES_MAPA.map((regiao) => {
    const cidades = nomes.filter((nome) => regiaoMapa(nome) === regiao).sort((a, b) => a.localeCompare(b, "pt"));
    if (!cidades.length) return "";
    return `<details class="m-explore-city-group"><summary>${esc(regiao)} <span>${cidades.length} ${cidades.length === 1 ? "cidade" : "cidades"}</span></summary>
    <div class="m-cards">${cidades.map(cartaoCidade).join("")}</div></details>`;
  }).join("");
  const main = `${cabeca({
    crumbs: [["Início", root], [cat.nome]],
    h1: cat.hubH1,
    lead: `${nomes.length > 3 ? `Encontra um ${esc(cat.casa)} perto de ti. Consulta a morada no mapa e, quando disponíveis, o horário e os contactos.` : `Estamos a começar por ${esc(listaCidades)}: ${todos.length} ${esc(cat.curto)} até agora.`}`,
    lado: CONTACTO.FORM ? `<aside class="m-pagehead-convite">
      <h2>Tens um salão?</h2>
      <p>Apresenta-o no Mundo Dela a quem procura cabeleireiro na tua cidade. O registo é gratuito.</p>
      <a class="btn btn-secondary" href="${root}adicionar-salao/" data-oc-click="adicionar-salao">Adicionar o meu salão</a>
    </aside>` : ""
  })}
<div class="container m-hub">
  ${explorador(todos, cat, pesquisa)}
  ${CONTACTO.FORM ? `<aside class="m-owner m-owner--movel">
    <h2>Tens um salão?</h2>
    <p>${CONTACTO.juntarSalao(root, "Adiciona o teu salão")} e apresenta-o a quem procura cabeleireiro na tua cidade. O registo é gratuito.</p>
  </aside>` : ""}
  <h2 class="m-explore-cities">Cidades por região</h2>
  ${catKey === "cabeleireiro" ? cidadesPorRegiao : `<div class="m-cards">${nomes.map(cartaoCidade).join("")}</div>`}
  ${CONTACTO.ATIVO ? `<aside class="m-owner">
    <h2>Não encontras a tua cidade?</h2>
    <p>Continuamos a chegar a novas cidades, sempre com ${esc(cat.curto)} confirmados um a um. Diz-nos qual gostavas de ver a seguir: ${CONTACTO.escreveNos(root, "cidade", `${cat.nome} na minha cidade`)}.</p>
  </aside>` : ""}
</div>`;
  return {
    path: `${cat.pasta}/`,
    page: "hub",
    title: `${cat.nome} por cidade | ${CONFIG.SITE_NAME}`,
    description: `${maiuscula(cat.plural)} confirmados um a um em ${nomes.length > 4 ? `${nomes.length} cidades, entre elas ${nomes.slice(0, 3).join(", ")} e ${nomes[3]}` : listaCidades}, com morada, telefone e horário. Vê no mapa e encontra o teu.`,
    navCurrent: `${cat.pasta}/`,
    extraHead: mapaHead(root).replace(/( *<script defer src="[^"]*mapa-diretorio\.js)/, `  <script defer src="${root}${versao("pesquisa.js")}"></script>\n$1`),
    main
  };
}

module.exports = { CIDADES, MIN_FICHAS_CIDADE, DIRETORIO, REGIOES_MAPA, regiaoMapa, categoriasDe, principal, urlPerfil, perfil, paginaCidade, hub, abreSabadoTarde };
