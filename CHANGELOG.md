# Alterações

Só o que foi mesmo implementado, do mais recente para o mais antigo. O porquê de cada decisão está no [`DIARIO.md`](DIARIO.md); antes de 13/12/2026, ver o diário e o histórico do Git.

## 02/01/2027 · Guia do secador leve e potente

- **Guia novo:** `revista/secador-leve-e-potente/`, com seis secadores abaixo dos 500 g, o peso com e sem cabo, o que dizem os watts e os decibéis, como secar sem cansar o braço e o que ver na segurança.
- **Loja:** três produtos novos em `loja/secadores/` (Taurus Alize 2200 Lite, Parlux Alyon e Valera Swiss Silent Jet 7500 Light).
- **Ligações:** uma frase no fim da parte dos leves, no guia do secador. Data desse guia igual.
- **Bellissima Ceramisonic:** a ficha diz agora que os 300 g são sem cabo nem acessórios, como explica a marca.

## 01/01/2027 · Dezasseis cidades novas e pesquisa das terras à volta

- **Diretório:** 135 salões em Vila Nova de Gaia, Matosinhos, Gondomar, Oliveira de Azeméis, Sintra, Cascais, Loures, Oeiras, Amadora, Odivelas, Vila Franca de Xira, Torres Vedras, Almada, Barreiro, Moita e Palmela. Ao todo, 691 salões em 100 cidades.
- **Pesquisa:** Rio Tinto, Queluz, Ermesinde, Algés e outras 32 terras que não são concelho encaminham para a cidade mais perto. «Cacém» deixa de levar a Santiago do Cacém.
- **Guias:** nove ligações novas entre oito guias, com as datas iguais.

## 01/01/2027 · Nota das tabelas em oito guias

- **Telemóvel:** a nota por baixo da tabela «lado a lado» falava de pontos e colunas, que só existem no computador. Diz agora «assinalamos os usos…» (no verniz gel, «as características seguem…»), certo nos dois ecrãs.

## 01/01/2027 · Os quatro guias que estavam em leitura

- **Linguagem:** Airwrap, secador, óleo e creme hidratante passam a cumprir as regras de 13/12 (aberturas, notas das tabelas, respostas dos testes, cartões). Títulos, endereços, produtos, ordem e datas iguais.
- **Factos corrigidos:** o Olaplex Nº 7 também protege do calor (até 232 °C), serve todos os tipos de cabelo e não tem aloé; o ghd Helios pesa 780 g, e não 750 g.
- **Verificação:** a lista `em-leitura.js` fica vazia e o `check.js` aplica as regras de linguagem a todos os guias.

## 01/01/2027 · Duas ligações

- **Guia do secador:** saiu a ligação ao comparador da DECO, que deixou de abrir.
- **Diretório:** saiu um endereço do Facebook que mostrava um email pessoal. O `validar-dados.js` passa a recusar emails nos endereços dos salões.

## 31/12/2026 · Pesquisa do diretório

- **Percebe a frase:** «cabeleireiros no porto», «salão lisboa» e «algarve» mostram os salões desse sítio, com ligação à página da cidade.
- **Terras sem página e códigos postais:** mostra os salões da cidade mais perto e diz a distância.
- **Cidade em primeiro lugar:** as ruas com o mesmo nome noutras terras deixam de aparecer.
- **Região e pesquisa:** quando não combinam, vale a última escolha, em vez de zero resultados.
- As regras das palavras são comuns às duas pesquisas (`site/pesquisa.js`).

## 30/12/2026 · Pesquisa da homepage

- **Encontra mais:** cidades com «cabeleireiro», «salão» ou código postal, regiões, palavras do dia a dia («shampoo», «rímel», «depilação»), singular e plural e uma letra trocada.
- **Terras sem página:** diz a cidade mais perto e a distância.
- **Vários resultados iguais:** o Enter mostra a lista em vez de abrir o primeiro. Sem resultados, aparece um aviso enquanto se escreve.
- O código passou da homepage para `site/pesquisa.js`.

## 30/12/2026 · Títulos da homepage e do verniz gel

- **Homepage:** o título passa a «Mundo Dela: cabeleireiros e guias de beleza em Portugal», que inclui a maquilhagem.
- **Verniz gel:** o título e a descrição dizem «os 5 melhores top coats», que é o que o guia recomenda.

## 30/12/2026 · Correções da auditoria (textos, segurança e dados)

- **Retinol:** sai o The Ordinary 1% e entra o de 0,3%, o máximo permitido no rosto na UE. Na gravidez e na amamentação, o guia diz «evita-o».
- **Verniz gel:** aviso sobre o TPO, proibido na UE, e texto claro sobre as escolhas, que são top coats.
- **Formulários:** no iPhone, o campo em falta deixa de ficar atrás do cabeçalho. Opção nova: «Sou responsável pelo salão».
- **Diretório:** a abertura já não promete horário e contacto em todos os salões. «Abre ao sábado à tarde» só a partir das 15h (367 salões, eram 376). Seis moradas e dois nomes corrigidos.
- **Homepage e loja:** textos mais curtos nos cartões, «Os guias mais lidos» com os números de dezembro e «Muito comprados na Amazon.es» em vez de «Os mais comprados de cada categoria».
- **Textos:** erros corrigidos em oito guias e fichas, na Sobre, na FAQ, na Privacidade e no Contacto.

## 30/12/2026 · Descrição da homepage para o Google

- **Homepage:** a descrição passa de 1046 para 152 caracteres. Diz «84 cidades de Portugal» em vez de as enumerar.

## 30/12/2026 · Dois salões retirados e frase nova na homepage

- **Diretório:** saíram dois salões só para homens, um no Porto e outro em Setúbal. Ficam 556 em 84 cidades.
- **Homepage:** frase de abertura nova, «Encontra o teu cabeleireiro, descobre novas rotinas de beleza e escolhe os produtos certos para ti.»

## 30/12/2026 · Lista de cidades mais curta nos guias

- **Guias de cabelo (14):** «Encontra um cabeleireiro» mostra as 12 cidades com mais salões e uma ligação para todas, em vez das 84. No telemóvel, o bloco passa de 2104 para 454 px.

## 30/12/2026 · Guia da Kérastase

- **Revista:** guia novo, `revista/kerastase-qual-escolher/`: que linha serve a cada cabelo, qual é a máscara certa, óleo ou sérum, e quando a queda pede um médico.
- **Loja:** cinco produtos novos (três máscaras, um óleo e um sérum de noite), em categorias que já existiam.
- **Ligações:** os guias da máscara de cabelo, do Olaplex e do protetor térmico passam a ligar ao novo.

## 30/12/2026 · Doze cidades novas e códigos postais corrigidos

- **Diretório:** 90 salões e 12 cidades novas (558 salões em 84 cidades): Maia, Montijo, Mafra, Fátima, Trofa, Valongo, Lousada, Vila Verde, Paredes, Póvoa de Lanhoso, Paços de Ferreira e Marco de Canaveses.
- **Códigos postais:** 25 fichas antigas tinham o código da rua ao lado.
- **Ligações entre guias:** penteado de festa, corte Rachel, Jennifer Lopez e creme de olhos passam a ligar aos guias de que já falavam.

## 30/12/2026 · Sete produtos esgotados trocados

- **Modeladores:** Rowenta Precious Curls 25 mm e Cecotec MultiWaves 5in1 no lugar do Cecotec CurlClip e do Summer Waves. O teste deixa de sugerir o ondulador a quem tem cabelo fino ou pintado, porque o novo começa nos 180 °C.
- **Escovas alisadoras:** Rowenta Power Straight Karl Lagerfeld e Cecotec Lisse iSphere no lugar da Rowenta CF5820 e da Remington CB7480.
- **Bases:** Accord Parfait 3N no lugar do 2N, com a explicação dos números e das letras da gama.
- **Mesmo produto, outra edição:** BaByliss Air Wand (azul) e o top coat Miracle Gel da Sally Hansen. Corrigido: a Air Wand tem três acessórios, ao contrário do que se lia no guia das alternativas ao Airwrap.

## 30/12/2026 · Guia das depiladoras

- **Guia novo:** `revista/melhor-depiladora/`, com oito escolhas (três de arranque, três de luz pulsada e duas para o rosto), a diferença entre arrancar, cortar e usar luz, para quem a luz pulsada não serve, quantas sessões pede, como usar cada tipo e pelos encravados.
- **Loja:** categoria nova `loja/depiladoras/`, com as oito (Braun, Philips e Cecotec).
- **Ligações:** o guia dos cremes de corpo liga ao guia novo, no texto e no «Continua a ler».

## 30/12/2026 · Guia das alternativas ao secador Dyson

- **Guia novo:** `revista/alternativas-secador-dyson/`, com seis alternativas e o Supersonic, o que contam os números das caixas, secar com menos calor, a diferença para o Airwrap, quando vale a pena o original e como limpar o filtro.
- **Loja:** seis secadores novos em `loja/secadores/` (Rowenta Blumia, Bellissima Ceramisonic, Cecotec DryGlam Waves, BaByliss Air Power Pro, ghd Speed e Dyson Supersonic), ligados ao guia novo.
- **Ligações:** os guias do secador e da escova secadora ligam ao guia novo.

## 30/12/2026 · Guia da escova secadora

- **Guia novo:** `revista/melhor-escova-secadora/`, com seis escolhas (duas ovais, duas rotativas, uma para alisar e uma para cabelo curto), como usar, como limpar e o que o calor faz ao cabelo.
- **Loja:** quatro produtos novos em `loja/escovas-secadoras/` (Cecotec Unique, Cecotec Gyro, BaByliss Dry, Straighten & Style e Rowenta Powerstraight Air). O endereço da categoria mantém-se; passa a apontar para o guia novo.
- **Produtos com guia próprio:** campo opcional `guia` em `produtos.js`, para uma categoria poder ter mais do que um guia. Os modeladores tipo Airwrap continuam ligados ao guia deles.
- **Ligações:** escova alisadora, escova de cabelo e corte Rachel ligam ao guia novo.

## 30/12/2026 · Três produtos trocados

- **Secador de viagem:** Taurus Studio Glow 1500 no lugar do Remington D1500, esgotado, em todo o guia (escolhas, resposta rápida, teste, «lado a lado», secções e FAQ) e na loja. O guia passa a «de 2027» e a descrição a «leves a partir de 320 g».
- **Sérum de vitamina C da La Roche-Posay e creme de olhos da Eucerin:** fichas vendidas pela Amazon, com os factos que as marcas publicam hoje.

## 30/12/2026 · Ano nos títulos dos guias

- «de 2027» em seis guias (escova, máscara, óleo, prancha, protetor solar, retinol), com as escolhas confirmadas a 30/12; sem ano nos outros sete. Só muda o `<title>`: endereços, títulos das páginas e datas ficam iguais.
- Campo `confirmado` nos guias, para a data em que se voltou a ver o stock.

## 30/12/2026 · Expansão

- **Telemóvel:** um dedo desliza a página por cima do mapa e dois movem o mapa; lista de salões na própria página, 10 de cada vez; âncoras abaixo do cabeçalho; a pesquisa de salões mantém-se ao voltar atrás; o filtro de região escolhido fica à vista; botão do guia de prendas com destino depois do Natal.
- **Tablet:** guias em duas colunas entre 641 e 860 px nas páginas de autora e na loja.
- **Direção B:** a linguagem da revista em todo o site, refeita sobre o código atual. Fundo liso, cantos retos, filetes em vez de caixas, uma ação cheia por bloco, sem etiquetas nas aberturas (exceto nos perfis). Link da FAQ legível, título dos resultados, seis produtos em 3 + 3, rodapé no fundo nas páginas curtas.
- **Diretório:** 126 salões e 19 cidades novas (468 salões em 72 cidades).
- **Catálogo:** ghd Helios, ghd Bodyguard e Sally Hansen Miracle Gel Top Coat com fichas em stock vendidas pela Amazon.
- **Revista:** cinco guias que nenhum outro recomendava passam a aparecer no «Continua a ler».
- **Verificação:** o `check.js` recusa links para âncoras que não existem.

## 17/12/2026 · Guia da escova alisadora

- **Guia novo:** `revista/melhor-escova-alisadora/` (Sofia Almeida), com 5 escovas vendidas pela Amazon (Rowenta Power Straight CF5820, Cecotec InstantCare Lisse IonTech, Remington Keratin Protect CB7480, ghd Glide+ e Glide+ Max) e a categoria da loja `escovas-alisadoras`. Sem ano no título.
- O guia das escovas de cabelo passa a ligar a este guia quando fala de escovas alisadoras.
- Gerado com `MANTER_DATAS=1`: só mudaram as datas do guia novo, da homepage, de `revista/`, de `loja/` e das páginas de autoras.

## 14/12/2026 · Pesquisa de salões e regras de design

- **Pesquisa de salões:** no telemóvel, «Procurar» desce até aos resultados ou à mensagem de que não há nenhum. O mesmo quando a localização é recusada.

- `ART_DIRECTION.md` e `DESIGN_SYSTEM.md`: direção artística e sistema de design, com o que está em vigor separado do que é proposta.
- Skill de projeto `mundodela-design`, com a regra do proprietário: nenhuma alteração visual sem aprovação explícita. Integrada no `CLAUDE.md`, no `AGENTS.md` e no `QUALITY_STANDARDS.md`.

## 13/12/2026 · Auditoria geral

- **Medição:** cada formulário enviado com sucesso conta um evento `formulario/contacto` ou `formulario/adicionar-salao`, sem dados da pessoa. Dito na Privacidade.
- **Desempenho:** no mapa geral, o browser só desenha os salões à vista (`content-visibility`). Tempo de disposição de cerca de 1060 para 345 ms (3 medições alternadas), sem mudança visual.
- **Textos:** a Privacidade diz «página do salão» em vez de «ficha».
- **Verificação:** o `check.js` passa a ver a linguagem da Privacidade (exceto os nomes de fornecedores) e a recusar «ficha» fora da revista, da loja e das autoras.
- **Documentação:** `CHANGELOG.md`, `QUALITY_STANDARDS.md` e `LESSONS_LEARNED.md`.

## 13/12/2026 · Linguagem (`ba17680`)

- Textos de interface revistos em todo o site, `UX_WRITING_GUIDELINES.md` e verificação automática da linguagem.
- «no Porto», «na Guarda» nos títulos de 54 salões.
- Formulários com mensagens próprias: a pessoa nunca sai do site (`site/formulario.js`).
