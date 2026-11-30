// Categorias do Mundo Dela (preparado a 2026-11-29, pedido do utilizador: "prepara para incluir").
// Uma só fonte para os tipos de espaço do diretório e para os temas da revista e da loja.
//
// Diretório: cada tipo tem a sua pasta, com o mesmo desenho dos cabeleireiros:
//   {pasta}/             todas as cidades desse tipo, com mapa
//   {pasta}/{cidade}/    página da cidade (só com ≥ MIN_FICHAS_CIDADE fichas confirmadas desse tipo)
//   {pasta}/{slug}/      ficha (a pasta é a do 1.º tipo em `categorias` da ficha)
// Um tipo sem fichas não gera nenhuma página. Antes da primeira ficha de um tipo novo:
//   1) procura primeiro (Trends PT, sugestões do Google) e mostrar os números ao utilizador;
//   2) acertar a `regra` de entrada com o utilizador e pô-la aqui;
//   3) confirmar cada ficha como os cabeleireiros (existe, categoria, morada com CP, horário com fonte).
// Os plurais estão no masculino de propósito ("confirmados um a um").

const DIRETORIO = {
  cabeleireiro: {
    pasta: "cabeleireiros",
    nome: "Cabeleireiros",                       // menu, h1 da cidade ("Cabeleireiros em Lisboa"), hub
    nomeNorte: "Cabeleireiros e cabeleireiras",  // h1 nas cidades do Norte (decisão de 27/11, ver diretorio.js)
    procuraNorte: "cabeleireira",                // "Procuras cabeleireira em Braga?"
    plural: "salões de cabeleireiro",            // texto corrido
    procuraPlural: "cabeleireiros",              // descrição: "16 cabeleireiros em Coimbra"
    curto: "salões",                             // "Os 15 salões", "15 salões com morada e horário"
    singular: "cabeleireiro",                    // "Iva Cabeleireira, cabeleireiro em Coimbra"
    casa: "salão",                               // "Falta o teu salão?"
    hubH1: "Encontra cabeleireiro ou cabeleireira na tua cidade",
    schema: "HairSalon",
    regra: "Salões para mulheres ou unissexo. Fora: barbearias, cabeleireiros só de homem e institutos de beleza sem cabelo (esses vão para estetica)."
  },
  manicure: {
    pasta: "manicure",
    nome: "Manicure e pedicure",
    plural: "espaços de manicure e pedicure",
    procuraPlural: "espaços de manicure e pedicure",
    curto: "espaços",
    singular: "espaço de manicure",
    casa: "espaço",
    hubH1: "Encontra manicure e pedicure na tua cidade",
    schema: "NailSalon",
    regra: "Por acertar com o utilizador antes da primeira ficha."
  },
  estetica: {
    pasta: "estetica",
    nome: "Centros de estética",
    plural: "centros de estética",
    procuraPlural: "centros de estética",
    curto: "centros",
    singular: "centro de estética",
    casa: "centro",
    hubH1: "Encontra um centro de estética na tua cidade",
    schema: "BeautySalon",
    regra: "Por acertar com o utilizador antes da primeira ficha (saúde: nada de tratamentos médicos nem promessas)."
  },
  spa: {
    pasta: "spas",
    nome: "Spas e bem-estar",
    plural: "spas e espaços de bem-estar",
    procuraPlural: "spas",
    curto: "espaços",
    singular: "spa",
    casa: "espaço",
    hubH1: "Encontra um spa na tua cidade",
    schema: "DaySpa",
    regra: "Por acertar com o utilizador antes da primeira ficha."
  },
  maquilhagem: {
    pasta: "maquilhagem",
    nome: "Maquilhagem",
    plural: "estúdios de maquilhagem",
    procuraPlural: "estúdios de maquilhagem",
    curto: "estúdios",
    singular: "estúdio de maquilhagem",
    casa: "estúdio",
    hubH1: "Encontra maquilhagem profissional na tua cidade",
    schema: "BeautySalon",
    regra: "Por acertar com o utilizador antes da primeira ficha (só com espaço físico e morada; serviços ao domicílio não têm página de cidade)."
  }
};

// Revista e loja: cada artigo e cada categoria da loja têm um tema. Com mais de um tema com conteúdo,
// os índices da revista e da loja passam a mostrar secções por tema (sem páginas próprias por tema até
// haver pelo menos MIN_ITENS_INDEX artigos nesse tema).
const TEMAS = {
  cabelo: { nome: "Cabelo" },
  unhas: { nome: "Unhas" },
  pele: { nome: "Pele" },
  maquilhagem: { nome: "Maquilhagem" },
  "bem-estar": { nome: "Bem-estar" }
};

module.exports = { DIRETORIO, TEMAS };
