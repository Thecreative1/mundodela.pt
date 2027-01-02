# Mundo Dela (mundodela.pt): instruções para IA

Site **para mulheres**: revista de beleza (cabelo, pele, unhas, maquilhagem), loja de produtos (afiliados Amazon.es) e diretório de cabeleireiros. Site estático (HTML/CSS/JS puro, build em Node), publicado no GitHub Pages. **No ar desde 01/12/2026.**

**Onde está o quê:**
- **Este ficheiro:** as regras, as decisões em vigor, o estado e a agenda. Lê-o inteiro.
- **[`DIARIO.md`](DIARIO.md):** o histórico (27/11 a 10/12), com os números e as palavras do utilizador em cada decisão e os procedimentos detalhados. Consulta-o quando precisares de saber *porquê* ou *como se fez*. Entradas novas vão para o fim dele («Registo desde 10/12»). Quando uma entrada cria uma regra ou muda o estado, atualiza também este ficheiro.
- **[`README.md`](README.md):** como o projeto funciona, comandos, tarefas comuns. **[`EDITORIAL.md`](EDITORIAL.md):** a constituição editorial (obrigatória antes de escrever). **[`UX_WRITING_GUIDELINES.md`](UX_WRITING_GUIDELINES.md):** linguagem de interface, formulários, mensagens e nomes de terras (obrigatório antes de escrever ou mudar qualquer texto do site). **[`PRODUCT.md`](PRODUCT.md):** público, tom, identidade e estratégia de crescimento. **[`DESIGN_INTELLIGENCE.md`](DESIGN_INTELLIGENCE.md):** regras de cor e design (obrigatório antes de qualquer mudança visual). **[`ART_DIRECTION.md`](ART_DIRECTION.md)** e **[`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md):** direção artística e sistema de design; usar a skill de projeto **`mundodela-design`** em qualquer trabalho visual.
- **[`QUALITY_STANDARDS.md`](QUALITY_STANDARDS.md):** o portão antes de dizer «feito». **[`LESSONS_LEARNED.md`](LESSONS_LEARNED.md):** erros anteriores e o que os evita. **[`CHANGELOG.md`](CHANGELOG.md):** o que foi implementado. **Só neste computador, em `radar/` (têm números do negócio):** `AUDIT.md` e `VISUAL_AUDIT.md` (problemas e evidências), `ROADMAP.md` (prioridades), `BUSINESS.md` e `STRATEGY.md` (estratégia comercial), `METRICS.md`, `EXPERIMENTS.md`.
- O que está **a negrito com data** é decisão do utilizador (o dono) e não se desfaz sem lhe perguntar.
- O repositório é **público** (`Thecreative1/mundodela.pt`): este ficheiro, o diário e os scripts veem-se no GitHub. `radar/` e `trabalho/` estão no `.gitignore`.

## Como trabalhar com o utilizador

- **Opinião franca em cada pedido (07/12).** Se uma proposta prejudicar a experiência, a marca ou o negócio, diz onde discordas, porquê e uma alternativa concreta, com números verificados quando os houver. Explica também porque concordas.
- **Postura de dono (13/12):** procurar por iniciativa própria problemas e oportunidades, questionar também as decisões anteriores, corrigir sozinho o que for comprovado e de baixo risco, e **propor** o que for estrutural, comercial ou arriscado. Nada de funcionalidades sem evidência; atividade não é progresso. Continua a valer: visual só depois de mostrar, publicar só com o "sim".
- **«Vamos expandir!» (30/12):** quando ele disser isto, repetir o método de 30/12, passo a passo: medir, procura com números, produtos em stock, salões com segunda fonte, testes no telemóvel, ligações entre artigos e, no fim, relatório e perguntas. Passos e ferramentas no `DIARIO.md`, «vamos expandir!». Não dispensa o «sim» para guias, categorias, visual e publicação.
- Responde sempre em **português europeu**. Ele decide depressa e responde com mensagens curtas ("Sim, faz", "Sim, publica"), às vezes só com capturas de ecrã ou abrindo a página certa no Chrome.
- **Nenhuma alteração visual sem aprovação explícita (14/12, obrigatório em todas as sessões).** Autonomia total para analisar, testar e propor; nenhuma para mudar cores, tipografia, posição, dimensões, espaçamentos, navegação ou composição, nem sequer correções pequenas. Antes de implementar, apresentar: problema com capturas, alteração, justificação técnica, estética e comercial, benefício, protótipo sempre que possível, páginas e componentes afetados, riscos. Depois, esperar. Podem questionar-se todas as decisões, incluindo as dele, com argumentos; a decisão final é dele. Prevalece sobre a «postura de dono».
- **Nada muda no visual sem o consultar (12/12).** Mostrar antes capturas das páginas reais; mudança com peso leva três alternativas ao lado da atual. As cores atuais ficam (decisão de 12/12).
- **Publicar só com o "sim" dele** (commit + push = publicar). Mudanças com impacto na indexação (URLs, `<title>`, canonical, schema, sitemaps, links internos) → explicar o risco antes.
- Contas no Chrome dele (Search Console, GoatCounter, Formspree, dominios.pt): usar com cuidado, sem mudar nada além do pedido. **A conta Formspree tem formulários de outros clientes** (AutoRetoma, Serifil, Registo Barbearia): o do Mundo Dela é o `meakeywl` "Mundo Dela · Contacto"; nunca usar outro ID.

## ⚠️ Regras que não se quebram

**Regra n.º 1: não afetar o OndeCortar dos homens** (27/11, em maiúsculas: "não pode afetar o que já temos").
- Nunca alterar `E:\Git Projects\GIT_HUB\OndeCortar` (o site `ondecortar.pt`) por causa deste site, nem o DNS de `ondecortar.pt`.
- Nunca copiar páginas dos homens para aqui (conteúdo duplicado). Daqui só se copiou a máquina (CSS, fontes).
- O site **não menciona nem liga ao OndeCortar**: `check.js` falha se "ondecortar" aparecer num ficheiro publicado. **Nunca um email em `ondecortar.pt`** (10/12). Pontes entre os sites só com pedido explícito e aviso de indexação.
- Contas separadas: GoatCounter `mundodela`, Search Console e Bing próprios, tracking ID `mundodela-21`, CI próprio.
- Controlo semanal e botão de desligar (alarmes nos cliques dos perfis + cidades dos homens, como desligar sem deixar o domínio exposto): ver o `DIARIO.md`, «Controlo semanal e botão de desligar».

**Regras editoriais e de afiliação** (herdadas do OndeCortar; o `EDITORIAL.md` detalha):
- **Português europeu, por tu.** Nunca «você», "perto de si", imperativos formais. Textos legais neutros.
- **Linguagem de publicação, não de programador (13/12):** nada de tecnologias, fornecedores ou mecanismos internos nos textos públicos (exceto onde a lei obriga), nenhuma confirmação antes de a operação terminar, erros que dizem o que fazer. **«No Porto», «na Guarda», nunca «em Porto»:** usar sempre o campo `em` da cidade. Regras, glossário e modelos no `UX_WRITING_GUIDELINES.md`; o `check.js` falha com termos técnicos, expressões a evitar e cidades sem artigo.
- **Procura primeiro, depois a página:** antes de qualquer artigo, produto ou categoria, ver as sugestões do Google PT (`suggestqueries.google.com/complete/search?client=firefox&hl=pt-PT&gl=pt&q=…`), o Google Trends PT e o volume na Amazon.es ("comprados el mes pasado"), e **mostrar os números ao utilizador antes de criar**. Ignorar o Brasil.
- **Sem preços** (só pela Creators API, e duram 1 hora), sem estrelas nem n.º de avaliações. **Nunca "testámos"**.
- **Sem frases negativas sobre o método** (27/11): nada de "não testamos" ou "não mostramos preços". Dizer o que fazemos ("nenhuma marca paga para aparecer aqui").
- **Nunca "a página (da Amazon.es) não indica…"** (02/12). Dado em falta: não se fala dele (na tabela, "—"). Produto que não serve: "não é indicado para isso".
- **Cartões escritos para a leitora** (02/12): o que o produto faz por ela e quando; números na ficha técnica dobrada; nada de "o mais comprado nas pesquisas da Amazon.es".
- **Textos de abertura chiques, que convidam (12/12):** nada de explicar o método no topo das páginas ("confirmados um a um", "nenhuma marca ou salão paga para aparecer aqui", "onde fica aquém"). Isso fica na Sobre, na FAQ, no "Como escolhemos" e na nota do fundo.
- **"Escolhidos a dedo"** nos textos de montra (01/12); a explicação do método fica no "Como escolhemos", na FAQ, no `llms.txt` e na Sobre.
- **Só factos publicados pela marca**, com "segundo a <marca>" quando é dito por ela. Nada de benefícios, comparações ou superlativos sem fonte ("todas as marcas…", "o original", "tornou conhecido"). Nunca copiar descrições da Amazon. Cada produto tem "Compra este se / Evita este se" próprios.
- **Saúde** (queda, caspa, couro cabeludo, coloração, alergias, gravidez, rosácea, acne, irritação forte): só factos do fabricante e remeter para médico ou dermatologista. **Retinol: nada acima de 0,3% (30/12)**, o limite da UE no rosto (Regulamento 2024/996; acima disso não se vende a partir de 01/05/2027). Gravidez e amamentação: «evita».
- **Quando se fala de outro produto, liga-se a ele** (02/12): `[[slug|texto]]` nos dados; o build liga (`ligarProdutos`) e falha com slug inexistente.
- Links Amazon com `rel="sponsored nofollow noopener noreferrer"` e `tag=mundodela-21`; em cada página com links `amazon.es/dp`, a frase **"Como Afiliado da Amazon, recebemos por compras qualificadas."**
- Loja ↔ revista nos dois sentidos: artigo que recomenda um tipo de produto tem esse produto na loja; produto novo liga a pelo menos um artigo.
- **Artigo que já traz cliques ou vendas não se mexe** (só gralhas, links partidos, esgotados e erros de facto). Procura nova → artigo novo. Exceções dadas pelo utilizador a 09/12: Airwrap, secador, óleo e creme hidratante (revistos a 09/12 e, só na linguagem e em três factos, a 01/01/2027).
- Sem `dateModified`/`lastmod` novos sem mudança real de conteúdo.
- **Pseudónimos** (02/12): Helena Valmont (pele, unhas), Sofia Almeida (cabelo, maquilhagem), Inês Laurent (bem-estar, prendas), Amália Belmonte (rubrica Estilo das Estrelas) e Duarte Vale (convidado). Que são pseudónimos diz-se **só** na frase do fim de `sobre/#redacao`. Proibido inventar-lhes cursos, carreiras, experiências ou testes; nada de retratos (monogramas). Assinaturas novas: autorização de 06/12 para a redação as criar quando houver função editorial (regras de transparência no `EDITORIAL.md`, secção 13).

**Fotos:**
- **Produtos só pela Creators API** (02/12): mostradas do endereço da Amazon, **nunca descarregar nem alojar**, endereço guardado até 24 h, cada foto leva ao produto, sem cortar (`object-fit: contain`). O build deixa `<!--foto-amazon:ASIN:tipo-->` e só o workflow de publicação as põe (renova quando passam 4 horas). O commit nunca leva endereços de fotos (`check.js` falha).
- **Revista:** licença clara (Unsplash, ou Commons só CC BY/CC0; CC BY-SA e domínio público só com decisão do utilizador), vista antes de usar, nunca repetida entre artigos, 1000 px de largura no original. Nada de fotos de pessoas geradas por IA. A foto do hero da homepage (ALMA) não se reutiliza.
- **Capas (08/12, obrigatório):** cada capa vive em 6 a 8 sítios com cortes diferentes (homepage, `revista/`, rubrica, o guia, página da autora, `loja/`, "Continua a ler"). Pôr o foco em `FOCO_CAPA` no build (o build falha sem ele numa capa vertical) e **ver cada página onde aparece**, a 375 e a 1440 px, com as imagens carregadas. Código da verificação: `DIARIO.md`, «Fotos cortadas».

**Dados do diretório:** só salões para mulheres ou unissexo (nada de barbearias). Código postal é a fonte de verdade; nada de fichas inventadas; página de cidade só com **≥ 3 fichas confirmadas**. Fichas sem Google Maps só com perfil ativo e morada com CP (`sem_maps`, `confirmada_em`). **"Cabeleireira" nas cidades do Norte** (27/11, `regiao: "Norte"`). **Salão novo: Google Maps e pelo menos uma segunda fonte que não seja rede social** (12/12: site do salão, marca, centro comercial, lista telefónica, OpenStreetMap). Ver no OpenStreetMap se é só para homens (`male=yes` sem `female`, `hairdresser=barber`) e, na dúvida, ler as críticas do Google Maps. **O código postal do Google Maps pode ser o da rua ao lado:** conferir pela rua (`trabalho/expansao-2/cps.js`). Método completo: `DIARIO.md`.

## Notas técnicas (armadilhas)

- **Fins de linha:** os ficheiros misturam CRLF e LF. **Não converter** ficheiros. Scripts de substituição com âncoras exatas e únicas; ver com `file <ficheiro>`. **Nunca escrever `\r\n` num texto dos dados** (no GitHub a página sai diferente; aconteceu na Privacidade a 10/12). O `?v=` de cada CSS/JS é o hash do conteúdo sem os fins de linha (`versao()` em `scripts/lib/layout.js`).
- **Build:** `node scripts/build.js` (às vezes falha com "UNKNOWN … lastmod.json": repetir, `for i in 1 2 3; do node scripts/build.js && break; sleep 2; done`). Mudança só de apresentação (CSS, marcação, links, rodapé): **`MANTER_DATAS=1`**, e pôr à mão em `lastmod.json` a data das páginas cujo texto mudou mesmo. Um build normal por engano recupera-se com `git checkout -- scripts/data/lastmod.json site/`. `HOJE=AAAA-MM-DD` simula outro dia.
- **Verificar:** `node scripts/validar-dados.js` e `npm test` (0 erros; o aviso de sempre é o das páginas noindex). `git status` às vezes mostra "M" em ficheiros iguais: `for x in $(git status --short | awk '{print $2}'); do git show "HEAD:$x" 2>/dev/null | cmp -s - "$x" || echo "difere: $x"; done`.
- **Ver no browser do Claude:** `.claude/launch.json`, "mundodela", porta 8130; o servidor guarda HTML em cache (`?r=N` e `location.reload()`). Medir várias larguras num `iframe` escondido (320 a 1440 px, não só 375 e 1440). `resize_window` volta a `desktop` no fim. A Amazon.es não abre em nenhum browser: para títulos, vendedor e stock usa `scripts/titulos-amazon.js` (workflow "Títulos da Amazon").
- **Publicar:** commit + push para `main` → workflow "Publicar no GitHub Pages" (valida, verifica, põe as fotos e publica só `site/`). Esperar pelo run do `headSha` e confirmar no ar com `curl -s "https://mundodela.pt/<página>?nc=$(date +%s)"`.
- **Relatórios externos** (smoke tests, crawlers): confirmar cada ponto no site publicado antes de mexer. De propósito: os resultados do teste vêm todos no HTML com `hidden`; as fotos de produto têm `alt=""` (link repetido do botão).
- **Search Console:** a quota de pedidos de indexação é baixa (em 24 h corridas, ~10 a 01/12 e menos a 09/12). Inspecionar pela caixa do topo; o link direto `inspect?…&id=` dá 404.
- **Workflows:** `publicar.yml` (push; e de hora a hora, se a última publicação tiver mais de 4 h), `indexnow.yml` (quando um sitemap muda), `verificacao-catalogo.yml` (segundas: produtos sem stock ou fora da Amazon → aviso no GitHub), `titulos-amazon.yml` (manual), `build-agendado.yml` (25 e 26/12: tira o Natal e publica; `-f simular=AAAA-MM-DD` mostra o que mudaria). O GitHub desliga os horários de um repositório público ao fim de 60 dias sem commits.

## Estado a 02/01/2027

- **Revista:** 39 artigos (cabelo 18, maquilhagem 10, pele 9, unhas 2), incluindo a rubrica Estilo das Estrelas e o guia de prendas de Natal. Todos revistos um a um (05–08/12; o Olaplex a 10/12). Teste e "lado a lado" em 9 guias (os de cabelo e o verniz gel).
- **Loja:** 166 produtos em 31 categorias. O campo opcional `guia` de um produto diz em que guia está o cartão dele quando não é o da categoria (escovas secadoras: o do brushing e o das alternativas ao Airwrap; secadores: o do secador, o das alternativas ao secador Dyson e o do secador leve e potente; óleos, máscaras e tratamentos: também o da Kérastase). `loja/` é indexável; as categorias são noindex. Cada produto aparece uma só vez na montra (o build falha se não).
- **Diretório:** 691 salões em 100 cidades, 552 com horário (31 cidades novas a 30/12 e 16 a 01/01, as da Grande Lisboa e do Grande Porto). Os 100 novos sem horário releem-se a partir de 04/01. Piloto de marcação nos 4 perfis de Albufeira (05/12).
- **Contas:** domínio `mundodela.pt` no dominios.pt (TXT da Search Console e CNAME do Bing: **não apagar**); Search Console (propriedade de domínio); Bing Webmaster; IndexNow (chave em `site/6b788ee2….txt`, não apagar); GoatCounter `mundodela`; Amazon `mundodela-21` e Creators API (segredos no repositório); **Formspree `meakeywl`** (contacto, 50 envios/mês no plano grátis).
- **Contacto:** **só o formulário `contacto/` (decisão do utilizador, 10/12)**, testado nesse dia. A caixa `contacto@mundodela.pt` fica para quando falarmos com salões ou marcas (MX + SMTP; `EMAIL_ATIVO: true`).
- **Natal:** saiu sozinho a 25/12 (`build-agendado.yml`). De 01 a 24/12 a homepage tem o "Guia de Natal" no destaque e uma fila de prendas, e a loja tem a campanha.
- **Números:** Search Console, 01 a 28/12: 183 cliques, 19,7 mil impressões, CTR 0,9%, posição 14; metade vem da revista (Airwrap 38, secador 15, óleo 8) e a outra metade do diretório, sobretudo de cidades pequenas. Indexação a 30/12: 436 indexadas (322 a 17/12), 0 rastreadas e não indexadas. **0 links de outros sites** (auditoria de 13/12: o que limita é a autoridade, não a falta de páginas). Ver «Agenda».

## Decisões em vigor (detalhe e números no `DIARIO.md`)

- **Nome e marca (29/11):** "Mundo Dela" no texto, "MundoDela" + `.pt` no logótipo (provisório). Cabeçalho e rodapé ameixa `#3A2227`. Sem marcações online, avaliações, favoritos nem contas.
- **URLs do diretório por tipo (29/11):** `cabeleireiros/`, `cabeleireiros/{cidade}/`, `cabeleireiros/{slug}/`; tipos e temas futuros em `scripts/data/categorias.js` (manicure, estética, spas, maquilhagem). Tipo ou tema novo só com pesquisa e números mostrados primeiro.
- **Direção B (14/12, escolhida entre três):** a linguagem da revista em todo o site (fundo liso, cantos retos, filetes em vez de caixas, uma ação cheia por bloco, sem etiquetas nas aberturas, exceto nos perfis). **Publicada a 30/12**, com o «Sim, publica tudo». O ramo `direcao-b` e o patch de 14/12 já não servem. Regras: `DESIGN_SYSTEM.md`.
- **Perfil do salão (12/12):** "deve funcionar como uma pequena página de apresentação do estabelecimento", mais do que uma ficha. À direita, o mapa fixo da rua (imagens, sem Leaflet: "pré-visualização leve") e o estado **dinâmico** de aberto ou fechado, que se mantém. Abertura e "Bom saber" só com factos da ficha. `apresentacao` (até 400 caracteres) e `servicos` (lista) são opcionais e **só com texto enviado pelo salão**.
- **Adicionar um salão (12/12):** página `adicionar-salao/` (noindex, mesmo Formspree `meakeywl`), com convites no diretório, nas cidades, na FAQ e no rodapé. Nada entra sozinho: confirmar sempre antes (regras dos dados do diretório).
- **Mapa do diretório (12/12):** um só código para o hub e as cidades (`site/mapa-diretorio.js` e `.css`, dados nos `data-*` dos cartões, `dadosMapa` em `diretorio.js`). Cartão ameixa e dourado com o horário do momento, "Ver salão", "Ligar", "Como chegar" e setas para o salão mais próximo; no telemóvel encaixa no fundo do mapa. Desenho próprio, não copiado do site dos homens. Mosaicos filtrados para o creme da marca: não usar só `sepia`, que puxa para verde-azeitona.
- **Guias no telemóvel primeiro (09/12):** no design, os guias vêm antes da homepage. "Resposta rápida" logo a seguir à foto.
- **Cidades no fim dos guias de cabelo (30/12):** só as 12 com mais salões e «Todas as N cidades» (`MAX_CIDADES_GUIA` no build). As outras têm ligação só em `cabeleireiros/` (não tirar de lá) e nos perfis dos seus salões; na homepage os nomes são só sugestões da pesquisa, não são links.
- **Título e descrição da homepage para o Google (30/12):** «Mundo Dela: cabeleireiros e guias de beleza em Portugal», que não muda a cada tema novo; descrição até 160 caracteres, sem enumerar cidades. A 20/01, comparar a posição da homepage e do guia do verniz gel, que mudaram de título a 30/12.
- **Homepage (09/12):** "Os guias mais lidos" logo a seguir ao topo (`MAIS_LIDOS` no build, pelas visitas do GoatCounter; revista a 30/12: Airwrap 52, secador 25, óleo 16, prancha 13). As frases curtas dos cartões da homepage vêm do campo `resumo` de cada artigo; Natal como acima.
- **Template editorial e redesign da revista (02–03/12):** aberturas em papel claro, índice "Neste guia", cartões com número, "Compra / Evita", "Ver preço na Amazon.es" e ficha dobrada. CSS e JS próprios (`revista.css`, `revista.js`, `rv-`).
- **Boutique na loja (02/12):** cartão `cartaoBoutique`, botão "Descobrir na Amazon.es", títulos "A Boutique Mundo Dela", "A Nossa Seleção", "Escolhas da Redação". `<title>`, menu e migalhas continuam "Loja".
- **Índices com menos de 3 itens ficam noindex** (`MIN_ITENS_INDEX`).
- **Verniz gel: só vernizes efeito gel** (30/11). **Cosmética coreana: aceita a loja oficial da marca enviada pela Amazon, nunca revendedores** (02/12, `lojasOficiais: true`).
- **Foto da Jennifer Aniston fica** com 680 px (08/12).
- **Testes nos guias:** os 9 feitos ficam; não investir em mais por agora (Airwrap: 13 resultados do teste e 0 cliques para a Amazon). Como se fazem: `DIARIO.md`, «🧪 Teste e "lado a lado"».

## Agenda de medição

- **Piloto de Albufeira:** a revisão de 12/12 ficou **sem amostra** (0 visitas aos 4 perfis de 01 a 10/12; `DIARIO.md`, «Registo desde 10/12»). Próxima leitura a **04/01/2027** (secção do relatório semanal; método no `DIARIO.md`, «Piloto de marcação»).
- **14/12 (feita a 17/12, `DIARIO.md`):** nada mudado. **Títulos das páginas de cidade: ficam como estão** (12/12: o utilizador preferiu juntar salões e horários). Viseu está na 1.ª página (posição 10,5) com 0 cliques em 230 impressões: rever a 21/12 se o utilizador quiser voltar aos títulos. Ficaram por ler as consultas do modelador.
- **Leitura de 21/12, feita a 30/12 (`DIARIO.md`):** Airwrap melhorou (CTR 2,8%, posição 7,3); secador e óleo mantêm a posição (18,5 e 17,2) com CTR mais baixo (0,8% e 1,6%); creme hidratante piorou (0,4%, 34,2). Revistos na linguagem a 01/01/2027, com a lista `scripts/data/em-leitura.js` vazia.
- **A partir de 31/12:** pedir a indexação de `revista/alternativas-secador-dyson/`, `revista/melhor-depiladora/` e `revista/kerastase-qual-escolher/` (a quota de 30/12 acabou antes) e, se sobrar, de Santa Maria da Feira.
- **A partir de 04/01:** reler os horários dos 100 salões novos que ficaram sem ele (64 de 30/12 e 36 de 01/01) e ver na Search Console se as 31 cidades de 30/12 e as 16 de 01/01 já foram descobertas (o mapa do site foi reenviado; os pedidos individuais acabaram na quota).
- **20/01:** guia da escova secadora (posição para «escova secadora») e guia do Airwrap contra a base de 01 a 28/12 (38 cliques, CTR 2,8%, posição 7,3): se este descer sem o novo subir, estão a competir. O mesmo para o guia das alternativas ao secador Dyson: «secador tipo dyson» estava entre as posições 9,5 e 11,4 com 0 cliques, através do guia do secador.
- **Secador leve e potente:** publicado a 02/01; ler a 30/01. Base de 03 a 30/12, só Portugal: 54 pesquisas com leve, potente, pequeno, compacto ou silencioso, 739 impressões, 0 cliques, posição à volta de 21, quase todas através do guia do secador. Se esse guia perder cliques sem o novo subir, estão a competir.
- **Kérastase:** ler o guia a 20/01 com os outros. Os champôs da marca são os mais procurados e ficaram só no texto: categoria de champôs apenas com pesquisa e o «sim» dele. O Genesis (antiqueda) não leva cartão de compra.
- **Depiladoras:** ler o guia em março de 2027, antes do pico da procura (junho a setembro), e confirmar então o stock das oito. A vigiar: Philips Lumea 9000, esgotada na loja da marca a 30/12.
- **Ano nos títulos (30/12):** «2027» só em oito guias com procura com o ano e todas as escolhas em stock (escova, escova secadora, máscara, óleo, prancha, protetor solar, retinol, secador); os outros não têm ano. Guia novo: sem ano, salvo com as duas condições. Rever em dezembro de 2027. Ao voltar a confirmar o stock das escolhas de um guia, atualizar `confirmado` (a data que a leitora vê), não `modificado`.

## Por fazer

- Sérum de vitamina C: teste e "lado a lado" (baixa prioridade; ver «Decisões em vigor»).
- **Stock a vigiar (30/12):** Rowenta Power Straight CF582L (a Amazon é o vendedor, mas a API não diz se há stock) e o top coat da Sally Hansen, que esgotou duas vezes em dezembro. O ISDIN K-Ox, vendido por um revendedor, fica: o utilizador não quis a troca.
- **Relatório semanal** (`scripts/relatorio-semanal.js`, feito a 10/12): falta o utilizador criar as duas chaves (conta de serviço da Google Cloud com a Search Console API, adicionada como utilizador restrito da propriedade; chave da API do GoatCounter) e pô-las em `trabalho/credenciais/`. Depois: primeiro relatório real e agendar para as segundas.
- Logótipo e identidade visual definitivos (os de 27–29/11 são provisórios).
- Revisão de design de 03/12, pontos em aberto: filtros nas páginas de cidade; limpeza do `commerce.css` (muda o `?v=` de todas as páginas).
- Diretório: 88 salões antigos com o código postal por conferir (`radar/2026-12-30-expansao-2.md`).
- Diretório: 111 candidatos de Ponta Delgada, Setúbal e Évora sem segunda fonte (`trabalho/cruzados2-1212.json`); outros por confirmar (Coimbra e Braga, Jean Louis David) e mais páginas de resultados do Instagram (`DIARIO.md`).
- **Da auditoria de 30/12, à espera de decisão dele** (`DIARIO.md`, «balanço do dia»): títulos das cidades com horários em falta (63 a 01/01), «Cidades perto», pseudónimos em `autoras/`. Dos 17 concelhos grandes sem página só falta o Seixal (dois salões com segunda fonte).
- Depois do Natal: rever o guia de prendas para o Natal seguinte (o título não tem ano).

## Estrutura

| Caminho | Papel |
|---|---|
| `site/` | **Raiz publicada** (só esta pasta vai para o GitHub Pages). Nada interno aqui dentro |
| `site/commerce.css`, `site/mulher.css` | CSS base (copiado dos homens a 27/11, não partilhado) e o tema deste site, carregado depois |
| `site/revista.css`, `site/revista.js`, `site/guia.js` | Só nas páginas da revista; `guia.js` só nos guias com teste |
| `site/horario-salao.js` | "Aberto até às…", "Fechado · abre…": um só cálculo para o perfil e o mapa, com feriados nacionais e a hora dos Açores |
| `site/pesquisa.js` | Pesquisa da homepage e «Perto de mim»; o topo (`window.Pesquisa`) serve também a pesquisa do diretório, que está em `mapa-diretorio.js`; palavras do dia a dia em `scripts/data/pesquisa.js`, concelhos sem página em `scripts/data/concelhos.js` |
| `site/formulario.js` | Validação, envio e mensagens dos dois formulários (`contacto/`, `adicionar-salao/`); os textos vêm dos `data-*` do HTML |
| `scripts/data/em-leitura.js` | Guias que não mudam enquanto se mede o resultado (vazia desde 01/01/2027) |
| `site.config.js` | URL, nome, email (`EMAIL_ATIVO`), `FORMSPREE_ID`, GoatCounter e tracking ID da Amazon |
| `scripts/build.js` | Build do site inteiro (idempotente). Dados em `scripts/data/` |
| `scripts/data/artigos/*.js` | Um ficheiro por artigo (texto, secções, FAQ, escolhas, `quiz`, `comparar`) |
| `scripts/data/produtos.js` | Catálogo: factos da marca, "Compra este se / Evita este se", data da consulta |
| `scripts/data/loja.js`, `categorias.js`, `autoras.js`, `faq.js`, `paginas.js`, `cabeleireiros.js` | Loja (janelas de data), tipos e temas, autoras, FAQ, Sobre e Privacidade, fichas do diretório |
| `scripts/data/lastmod.json` | Hash e data de cada página indexável |
| `scripts/lib/` | `layout.js` (cabeçalho, rodapé, `versao()`), `diretorio.js`, `contacto.js`, `amazon.js`, `imagens-editoriais.js` |
| `scripts/check.js`, `scripts/validar-dados.js` | `npm test`; `npm run publicar` = portão antes de publicar |
| `scripts/cor/` | Contraste WCAG AA da paleta e procura no dicionário de cores de Sanzo Wada (`contraste.js`; dados MIT) |
| `scripts/ver-guia.js`, `scripts/ver-teste.js` | Um guia em texto simples para rever frase a frase; o que o teste responde a cada combinação |
| `scripts/relatorio-semanal.js` | Relatório semanal (Search Console + GoatCounter pelas APIs): corre **só localmente** (repositório público), chaves em `trabalho/credenciais/`, saída em `radar/relatorios/<fim>.md`. `--fim AAAA-MM-DD`, `--dias N`, `--teste` (dados inventados) |
| `scripts/titulos-amazon.js`, `scripts/fotos-amazon.js`, `scripts/indexnow.js` | Creators API (títulos e stock; fotos na publicação) e IndexNow |

## Testar localmente

```bash
python -m http.server 8130 --bind 127.0.0.1 --directory site
npm test
```
