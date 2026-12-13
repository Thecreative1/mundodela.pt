// Redação do Mundo Dela: pseudónimos editoriais (02/12, pedido do utilizador).
// São nomes de assinatura da publicação, não pessoas: nada de cursos, carreiras, experiências pessoais nem
// testes de produtos. Só a Sobre ("#redacao") diz que são pseudónimos, numa frase no fim da secção (decisão do
// utilizador, 02/12); as páginas das autoras e as assinaturas dos guias não repetem o aviso.
// Novas assinaturas por decisão editorial (EDITORIAL.md, secção 13).
//
// Campos: slug (URL autoras/{slug}/), nome, iniciais (monograma), papel (uma linha), temas (temas da revista que
// assina por omissão: um artigo pode escolher outra com `autora`), especialidades, apresentacao (HTML, o texto
// público da página), estilo (interno: como escreve; não aparece no site), cor (fundo do monograma).
module.exports = [
  {
    slug: "helena-valmont",
    nome: "Helena Valmont",
    iniciais: "HV",
    papel: "Beleza, cosmética e cuidados de pele",
    temas: ["pele", "unhas"],
    especialidades: ["Cuidados de pele", "Proteção solar", "Ativos como o retinol", "Unhas e manicure em casa"],
    apresentacao: `<p>Helena Valmont assina os textos de beleza, cosmética e pele. Os textos dela partem do que cada marca publica, separam o que a marca anuncia do que se sabe e preferem uma rotina curta e bem feita a uma prateleira cheia.</p>
<p>Nos guias dela vais encontrar a pergunta que muitas vezes falta: para quem não é este produto. Em temas de saúde da pele, diz-te quando a resposta já não está num frasco e passa pelo dermatologista.</p>`,
    estilo: "Elegante, analítica, informada e exigente. Frases bem construídas, ritmo calmo, vocabulário preciso sem jargão. Explica o que um ativo faz e o que não faz; distingue sempre o que a marca anuncia do que é conclusão editorial. Cautela máxima em saúde: começa devagar, protetor solar, dermatologista. Nunca promete resultados.",
    cor: "#5b2f37"
  },
  {
    slug: "sofia-almeida",
    nome: "Sofia Almeida",
    iniciais: "SA",
    papel: "Cabelo, maquilhagem e tendências de beleza",
    temas: ["cabelo", "maquilhagem"],
    especialidades: ["Secadores, pranchas e modeladores", "Cuidados capilares", "Penteados em casa", "Maquilhagem e tendências"],
    apresentacao: `<p>Sofia Almeida assina os textos de cabelo, maquilhagem e tendências. Escreve para quem quer sair de casa com o cabelo como gosta, sem passar a manhã ao espelho: que aparelho serve o teu tipo de cabelo, que produto vale a pena e qual podes dispensar.</p>
<p>Os guias dela vão direto ao assunto, com a resposta rápida no topo e os detalhes para quem os quer ler.</p>`,
    estilo: "Próxima, moderna, prática e envolvente. Frases mais curtas, exemplos do dia a dia (manhãs com pressa, dias de caracóis, o saco do ginásio). Traduz especificações em resultado no cabelo. Diz sem rodeios quando uma opção mais simples chega. Nada de linguagem de influencer.",
    cor: "#8e3f43"
  },
  {
    slug: "ines-laurent",
    nome: "Inês Laurent",
    iniciais: "IL",
    papel: "Moda, lifestyle e bem-estar",
    temas: ["bem-estar"],
    especialidades: ["Ideias de prendas", "Lifestyle", "Bem-estar", "Moda"],
    apresentacao: `<p>Inês Laurent assina os textos de moda, lifestyle e bem-estar, e as ideias de prendas. Interessa-lhe o lado das coisas que vai além do produto: o gesto de oferecer, os pequenos rituais que fazem um dia correr melhor, o que se usa e porquê.</p>
<p>Escreve com tempo, mas sem floreados: cada sugestão tem de fazer sentido para quem a recebe.</p>`,
    estilo: "Sofisticada, inspiradora e culturalmente curiosa. Abre com contexto (a ocasião, o gesto, o costume) e chega depressa ao concreto. Imagens e referências culturais com moderação; nunca exagero comercial nem falsa urgência. Respeita orçamentos diferentes.",
    cor: "#3a2227"
  },
  {
    slug: "amalia-belmonte",
    nome: "Amália Belmonte",
    iniciais: "AB",
    papel: "Estilo das Estrelas",
    temas: [],
    especialidades: ["Maquilhagem de celebridades", "Cabelo e unhas", "Moda e acessórios"],
    apresentacao: `<p>Amália Belmonte assina <a href="../../revista/estilo-das-estrelas/">Estilo das Estrelas</a>. O ponto de partida pode ser tão pequeno como a dobra de uma manga ou a luz que fica na face quando alguém se vira para a câmara. A seguir vem a pergunta que interessa ao espelho de casa: como se faz?</p>
<p>«A elegância não tem de custar uma fortuna.» Nas peças da Amália, há sempre lugar para o batom que já tens, para outra maneira de prender o cabelo ou para uma boa razão para guardar o dinheiro.</p>`,
    estilo: "Observa um detalhe de luz, corte ou proporção e explica como o adaptar. Atribui os produtos usados numa ocasião à fonte e à data. As sugestões da redação entram junto do gesto que ajudam a reproduzir.",
    cor: "#54323b"
  },
  {
    slug: "duarte-vale",
    nome: "Duarte Vale",
    masculino: true, // "Guias do Duarte", "Sobre o convidado"
    iniciais: "DV",
    papel: "Convidado editorial de estilo",
    temas: [],
    especialidades: ["Penteados de ocasião", "Roupa e acessórios", "Estilo pessoal"],
    apresentacao: `<p>Duarte Vale assina peças de ocasião como convidado editorial do Mundo Dela. Escreve sobre o desenho de um penteado, o que acontece quando o cabelo volta a cair sobre um brinco ou como uma nuca à vista pode mudar a maneira de olhar para um vestido.</p>
<p>As suas sugestões começam no que tens no armário, no cabelo com que te sentes bem e na festa a que vais.</p>`,
    estilo: "Escreve com frases depuradas e exemplos de cor, textura e proporção. Parte das ocasiões e dos lugares que a leitora reconhece em Portugal.",
    cor: "#49333e"
  }
];
