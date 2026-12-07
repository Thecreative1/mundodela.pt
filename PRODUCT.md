# Mundo Dela (mundodela.pt)

register: brand

## Product Purpose

Site sobre cabelo dirigido a mulheres em Portugal (nasceu como lado feminino do OndeCortar.pt; projeto e marca próprios desde 29/11/2026). Três superfícies, por esta ordem de lançamento:

1. **Revista** — guias práticos sobre cabelo (escolher secador, prancha ou escova secadora, tratamentos, styling em casa, o que pedir no cabeleireiro). Capta pesquisa informacional e encaminha para a loja e, mais tarde, para o diretório.
2. **Loja** — produtos de cabelo escolhidos pela procura real (Google PT, Trends, Amazon.es), com afiliados da Amazon.es.
3. **Diretório de cabeleireiros** (fase 2) — mapa, perfis e páginas por cidade, com as mesmas regras de qualidade de dados do diretório de barbearias.

Depois (decisão do utilizador, 29/11, já preparado no código): o diretório alarga-se a manicure e pedicure, centros de estética, spas e maquilhagem, e a revista e a loja a unhas, pele, maquilhagem e bem-estar. Cada tipo e cada tema entra só com conteúdo real e depois de vista a procura. Visão do utilizador: "o universo feminino num só lugar", sem perder o tom prático.

## Users

- Mulheres em Portugal (20–55) a decidir que aparelho ou produto comprar para o cabelo, ou à procura de cabeleireiro perto delas.
- Leem em português europeu, tratadas por "tu". Querem respostas práticas e honestas: o que serve para o seu tipo de cabelo, o que não vale o dinheiro.
- Muitas pesquisam com "deco", "qualidade-preço" e "tipo Dyson": querem comparar e poupar, desconfiam de publicidade.

## Brand & Tone

- Voz: próxima, moderna, confiante, clara — como uma amiga que percebe de cabelo e não está a vender nada. Direta e prática, sem conversa de catálogo, sem promessas de "cabelo perfeito".
- Tratamento: **por tu**, português europeu. Nunca «você». Legais neutros.
- Identidade visual (**rascunho de 27/11/2026, por aprovar**): clara e quente, para se distinguir do tema escuro e masculino do diretório dos homens.
  - Fundo marfim rosado `#F6ECE6`, cartões `#FDF8F5`, texto café `#231815`, texto secundário `#5A4640`.
  - Acento pau-rosa `#8E3F43` (botões e links). Em fundo claro, usar o dourado escuro `#8A5A1F` nas etiquetas editoriais.
  - **Ameixa `#3A2227`** (29/11, direção aprovada pelo utilizador): cabeçalho, rodapé e hero da homepage, com texto creme `#FBF6F2` e destaques rosa-claro `#E3B9AE`. Dá o ar elegante sem cair no "tudo cor-de-rosa".
  - **Dourado champanhe `#D8B77E`** (07/12, aprovado): nas etiquetas curtas sobre ameixa, como «Pronta para marcar?», e no sufixo `.pt` da marca. Reservar o creme para os títulos principais e o rosa para os botões principais sobre ameixa. A cor deve ajudar a ler a hierarquia da página, sem acrescentar ornamentos.
  - Títulos Playfair Display, corpo Plus Jakarta Sans (fontes locais).
- Marca (29/11): **Mundo Dela**, marca própria, sem ligação visível ao OndeCortar. Texto: "Mundo Dela"; logótipo de texto "MundoDela.pt" com ".pt" em destaque; símbolo provisório "M" creme sobre pau-rosa.

- Voz editorial completa (02/12): ver `EDITORIAL.md`, a constituição editorial da revista.

## Anti-references

- Blog de beleza genérico com "top 10", badges de desconto e estrelas.
- Linguagem de influencer ("must-have", "obcecada", "cabelo de sonho").
- Prometer resultados (brilho, crescimento, "repara 100%") que só o fabricante afirma; preços que não podemos garantir.
- Qualquer coisa que pareça o site dos homens com outra cor: este site tem de parecer feito para mulheres.

## Strategic principles

- **Não afetar o OndeCortar dos homens** (ver CLAUDE.md, regra n.º 1).
- Procura primeiro, página depois.
- Páginas estáticas sem framework; HTML/CSS puro.
- Mobile importa tanto como desktop.

## Estratégia de crescimento

A prioridade é transformar pesquisa orgânica em ações úteis. Na revista, ajudar a escolher e medir se a leitora segue para o produto. No diretório, facilitar o contacto com o salão e medir se o perfil também desperta interesse por um guia. O [primeiro retrato e as decisões em curso](CLAUDE.md#crescimento-primeiro-retrato-de-dezembro) ficam no diário do projeto.

| Frente | Decisão de trabalho | Como avaliar |
|---|---|---|
| Revista e loja | Começar pelo guia de alternativas ao Airwrap. Rever no telemóvel a passagem da recomendação para o produto e confirmar se o link abre o modelo certo. | Search Console para a chegada do Google, GoatCounter para as saídas para a Amazon e Afiliados Amazon para encomendas e comissões do identificador `mundodela-21`. |
| Oportunidade de pesquisa | No secador, abrir as consultas da própria página e ver onde se concentram as impressões e quais as posições. Aplicar a mesma leitura a Viseu e Braga. | Comparar as mesmas pesquisas e páginas em períodos completos de sete dias. Usar as últimas 24 horas como sinal complementar. |
| Maquilhagem | Acompanhar os cinco guias recentes. Verificar indexação e eventos de saída antes de decidir o próximo lote. Usar sempre o Radar para novos produtos, com números de procura e vendas confirmados, e cumprir as regras editoriais. | Impressões, cliques do Google e saídas para a Amazon por guia. Comissões no relatório de afiliados, com a atribuição disponível. |
| Diretório | Acompanhar o piloto de quatro perfis em Albufeira. Em futuras rondas, combinar cidades turísticas fora de Lisboa e Porto com localidades menos cobertas no continente, na Madeira e nos Açores. | Visitas por perfil, ações de contacto e direções, e cliques para a revista por 100 visitas. Confirmar os dados de cada salão e manter a inclusão gratuita. |

Na revisão semanal, registar a janela de datas, as contagens e a decisão sobre cada frente. Distinguir cliques da pesquisa, saídas para a Amazon, encomendas e comissões. Com poucas visitas, registar a dimensão da amostra e continuar a medir. Tratar os resultados do piloto de Albufeira segundo as datas e métricas já definidas no diário.
