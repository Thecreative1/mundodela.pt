# Mundo Dela (mundodela.pt) — Instruções para IA

Site **para mulheres** (nasceu a 27/11 como lado feminino do OndeCortar.pt; projeto e marca próprios desde 29/11): revista sobre cabelo, loja de produtos (afiliados Amazon.es) e, mais tarde, diretório de cabeleireiros. Site estático (HTML/CSS/JS puro), sem framework, sem servidor. Criado a 2026-11-27, ainda **não publicado**.

## 📁 Projeto próprio desde 2026-11-29

- O utilizador (29/11): o trabalho do lado feminino **é um projeto novo**, nesta pasta (`E:\Git Projects\GIT_HUB\mundodela.pt`). O OndeCortar dos homens **continua na pasta dele e não se toca** daqui.
- Tudo foi copiado de `E:\Git Projects\GIT_HUB\OndeCortar-Mulher` a 29/11 (139 ficheiros, iguais byte a byte; `npm test` com 0 erros e o build sem mudar nada). Essa pasta foi para a Reciclagem do Windows a 29/11, a pedido do utilizador (estava igual à cópia e o git dela não tinha commits). Git novo aqui. **Repositório no GitHub `Thecreative1/mundodela.pt`** (criado a 30/11; 1.º commit cfd4c2f), **público desde 01/12** por decisão do utilizador ("o github é só pôr público"): este ficheiro e os scripts ficam visíveis no GitHub; `radar/` e `trabalho/` estão no `.gitignore` e não sobem. Ver "01/12: site no ar".
- **Nome e domínio (decisão do utilizador, 29/11): Mundo Dela, `mundodela.pt`.** No texto e nos títulos escreve-se "Mundo Dela" (`SITE_NAME`); no logótipo de texto "MundoDela" + `<sup>.pt</sup>`; o `WebSite` tem `alternateName` "MundoDela.pt" e "mundodela.pt". Trocado a 29/11 em todo o site (scripts, páginas, Sobre, Privacidade, logótipo e favicon). O site **não menciona nem liga ao OndeCortar**: `check.js` falha se "ondecortar" aparecer num ficheiro publicado. Por confirmar: que o domínio `mundodela.pt` está registado em nome do utilizador (não verificado) e a caixa `contacto@mundodela.pt` (`EMAIL_ATIVO` em `site.config.js`; até lá, `npm run publicar` falha). Com domínio próprio, o DNS de `ondecortar.pt` **não leva nenhum toque**.

### 01/12: site no ar

- O utilizador (01/12, à noite): "vamos pôr tudo online". **No ar em https://mundodela.pt/ desde 01/12/2026.**
- **Publicar = commit + push para `main`.** O workflow `.github/workflows/publicar.yml` (GitHub Actions) corre `validar-dados.js` e `check.js` sobre o `site/` do commit (sem voltar a gerar) e publica **só a pasta `site/`** no GitHub Pages; o resto do repositório não vai para o site. O domínio está nas definições do Pages (`cname` pela API), não num ficheiro CNAME.
- DNS no dominios.pt (painel SoluteDNS, mesma conta do ondecortar.pt; os NS `dns1–4.host-redirect.com` ficam como estão): `mundodela.pt` A `185.199.108.153`, `.109`, `.110`, `.111`; AAAA `2606:50c0:8000::153` a `8003::153`; `www` CNAME `thecreative1.github.io`; TXT `google-site-verification=xGW0clcTnQ9Mq0_I1YW_1ebSaNDbgxWQzQwnKj6gQKk` (Search Console: **não apagar**, senão a propriedade perde a verificação); TTL 1 hora. Sem MX. O painel só aceita TXT **entre aspas** ("This record must contain a quoted string").
- **Search Console (01/12):** propriedade de **domínio** `mundodela.pt` (cobre http/https/www), própria e separada da dos homens, na mesma conta Google; verificada pelo TXT acima. Sitemap `https://mundodela.pt/sitemap.xml` enviado (141 páginas em `sitemap-pages.xml`; logo a seguir dizia "Couldn't fetch", o normal numa propriedade nova antes de o Google lá ir) e indexação da homepage pedida na inspeção de URL.
- **Pedidos de indexação (01/12, à noite):** a quota é de ~10 por dia por propriedade (ao 12.º: "Quota Exceeded"). Pedidos a 01/12 (11): homepage, guias do secador, protetor térmico, pranchas, alternativas ao Airwrap, óleo, verniz gel, retinol, máscara, e cidades Lisboa e Porto. **Por pedir:** modelador (deu quota), escova, protetor solar de rosto, `revista/`, `cabeleireiros/` e as outras cidades. Várias já estavam "Discovered - currently not indexed" (o Google viu-as pelo sitemap).
- **Revisão de 01/12 (pedido: "revê tudo, texto, bugs, telemóvel"):** varrimento com o Playwright (o da pasta do OndeCortar, só lido) das 154 páginas a 375 px e das páginas-tipo a 320 px: sem scroll lateral, imagens partidas, erros de JS nem links Amazon sem `tag=mundodela-21`/`rel` certo. Corrigido: "o mais potente dos quatro" → "dos sete" (PROluxe); alvos de toque < 24 px (migalhas, rodapé, resposta rápida, "Ver todos", "Todas no mapa"); etiqueta "hoje" a 12 px. **Cartão de produto (build `cartaoEscolha`):** papel → nome → porque → Compra/Evita → botão "Ver preço na Amazon.es" → ficha técnica → data; o botão estava no fim, a ~930 px do topo do cartão no telemóvel.
- **Email inexistente escondido (01/12, "contacto@mundodela.pt ainda não existe!!"):** com `EMAIL_ATIVO: false` não aparecem os blocos "Trabalhas neste salão?", "Falta o teu salão?", "A tua cidade ainda não está?", as 3 perguntas da FAQ que mandam escrever, o "Contacto" do Sobre nem a linha do `llms.txt`; a Privacidade diz "junto do responsável indicado acima". `check.js` dá erro se o endereço aparecer num ficheiro publicado. Ao criar a caixa: `EMAIL_ATIVO: true` e tudo volta. **A Privacidade fica sem forma de contacto até lá** (o RGPD pede uma).
- **Bing Webmaster Tools (01/12):** site `https://mundodela.pt/` na conta do utilizador (login com a conta Google principal; é a mesma conta do `ondecortar.pt`), juntado à mão (sem "importar do GSC", para não dar ao Bing acesso ao Search Console). Verificado pelo CNAME `47ad3e8d82bb526066942a0c86671b38.mundodela.pt` → `verify.bing.com` no dominios.pt (**não apagar**). Sitemap enviado ("Processing").
- **IndexNow (01/12):** `scripts/indexnow.js` (simulação por omissão; `--send` envia, `--wait` espera que o Pages já sirva os sitemaps e a chave; `--days N`, `--url …`) e workflow `.github/workflows/indexnow.yml`, que corre sozinho quando `site/sitemap*.xml` muda. **Chave própria** `6b788ee2e744f8a6873655451cae95ba` em `site/6b788ee2e744f8a6873655451cae95ba.txt` (não apagar; nunca usar a dos homens). 1.º envio a 01/12: as 141 páginas, HTTP 202 (chave a validar). A Google não usa IndexNow.
- Foi para o ar sem as três contas; duas ficaram ligadas na mesma noite, no Chrome do utilizador e com o OK dele: **tracking ID `mundodela-21`** (conta de Afiliados dos homens, com `https://mundodela.pt` na lista de sites) e **GoatCounter `mundodela`** (https://mundodela.goatcounter.com, site novo na mesma conta do `ondecortar`, "Your site" = mundodela.pt). A troca da tag só mudou hashes em `lastmod.json`, sem datas novas.
- **Falta o email** `contacto@mundodela.pt` (o domínio não tem MX): `npm run publicar` só falha nisso.
- O controlo semanal do OndeCortar não teve a semana de base antes do lançamento: a base sai do histórico do Search Console dos homens (as 4 semanas antes de 01/12, perfis + cidades).

### 01/12: trabalho autónomo (o utilizador deixou o Claude a trabalhar sozinho; relatório em `radar/2026-12-01-relatorio.md`)

- Pedido do utilizador: "a por artigos, produtos, linkar tudo e procurar bugs", juntar **cabeleireiros/as sem site nem Google Maps, só com redes sociais**, e "quando voltar o projeto tem que ter qualidade suficiente para pôr online".
- **114 salões em 10 cidades** (eram 83 em 7): Coimbra 19, Lisboa 18, Viseu 17, Porto 15, Braga 12, Aveiro 10, Setúbal 10, Évora 5, Faro 4, Leiria 4 (Faro, Évora e Leiria ganharam página).
- **Fichas confirmadas sem o Google Maps** (novo a 01/12): `sem_maps: true` + `confirmada_em: "Instagram" | "Facebook" | "site"`; o validador exige essa página na ficha e em `fontes`; a ficha diz "Ficha confirmada … na página do salão no Instagram" e o "Abrir no Google Maps" procura só a morada. Regras usadas: perfil **ativo** (publicação nos últimos ~12 meses; a data sai do código do link `/p/<código>/`), morada com CP na bio ou no site, salão para mulheres ou unissexo. Coordenadas do OSM (ponto do salão, ou rua/CP no Nominatim ou no Photon). Fora: perfis parados (Salão Africano Maria Paquete, 2018; Helcorte, 2023), moradas que não batem (MJ Essência mudou de morada: vale a do Instagram).
- Método rápido que funcionou: Google `site:instagram.com cabeleireira <Cidade> "<prefixo do CP>"` → bio com morada → Maps para o horário.
- Novo no site: `perguntas-frequentes/` (dados em `scripts/data/faq.js`, FAQPage), `llms.txt`, "Continua a ler" no fim dos guias (`relacionados` em cada artigo), "Mais na loja" nas categorias, "Últimos guias da revista" na homepage (um por tema).
- **Guias novos, aprovados pelo utilizador a 01/12** (depois de ver o relatório): `melhor-escova-de-cabelo` (5 escovas, categoria `escovas`) e `melhor-protetor-solar-rosto` (6 protetores SPF 50, categoria `protetores-solares`, tema pele). Números da procura no topo de cada ficheiro e no relatório.
- **Falta:** Jean Louis David de Coimbra; mais páginas de resultados do Instagram (só se viu a 1.ª página por cidade; Aveiro e Setúbal por fazer); Luísa Atraca (Faro) fica de fora (Maps sem telefone nem horário).

### Onda 1 (27/11)

- A onda 1 (Lisboa, Porto, Aveiro, Setúbal, Viseu: 61 salões, cada um visto no Google Maps) entrou com `trabalho/gerar-onda1.js`; os motivos de exclusão estão por chave em `trabalho/onda1-confirmados.js`.
- Com o painel do browser escondido, o Google Maps não mostra as fichas: manter o painel visível durante a confirmação (a 01/12 usou-se o Chrome do utilizador, sem esse problema).
- Também na onda 1: hub e homepage listam as cidades pela ordem de `CIDADES`; a lista de cidades da homepage lê-se "A, B e C"; o hub diz "Já estamos em N cidades".

### Pesquisa de mercado já feita (27/11)

- **29/11: pesquisa de artigos "os melhores X"** (Trends, sugestões Google PT, Amazon.es) em `radar/2026-11-29-pesquisa-artigos.md`. Ordem proposta e feita: 7 secadores, protetor térmico, pranchas, alternativas ao Airwrap, óleo, máscara, modeladores (os sete no site a 30/11) ("babyliss" é nome comum em PT). Fora do cabelo: unhas de gel (Trends 105), retinol (134), protetor solar de rosto (13 / Amazon 24 000).

- **Serviços (Google Trends PT, 12 meses, escala comum):** cabeleireiro 77, barbearia 44, barbeiro 23, cabeleireira 17, salão de beleza 1 — cabeleireiro tem ~1,4× a procura de barbearia + barbeiro. Sugestões Google: "cabeleireiro + cidade", "perto de mim".
- **Cidades (Trends, Lisboa = 47):** Porto 38, Braga 7, Viseu ~3,5, Leiria ~1, Coimbra 1, Aveiro 1, Évora ~0,6. "Em ascensão" são nomes de salões (Jean Louis David, Filipe Delgado, Krespo's, Duarte Menezes): procura pelo nome, como nas barbearias.
- **Produtos (Trends, máquina de barbear = 10):** secador de cabelo 46 (pico 82 em julho, 65 em dezembro), olaplex 28, dyson airwrap 24 (85 na Black Friday de 2025), prancha 12, alisador 7, escova secadora 7.
- **Amazon.es (soma de "comprados el mes pasado" nos 12 primeiros):** protector térmico 15 750, mascarilla 15 250, aceite pelo 13 700, secador con difusor 12 150, olaplex 12 000, secador 11 550, plancha 10 500, moldeador 7 600, airwrap 6 150. Referência dos homens: recortadora barba 16 850, máquina de afeitar hombre 9 900. Mais vendidos no secador: Cecotec IoniCare 5200 (B07ZRR8LJF), Remington Ionic Dry 2200 (B08DJ18C85), Remington PROluxe (B01KLXFBVI).
- Sugestões do secador: "melhor secador … deco / qualidade preço / com difusor / para caracóis / iónico / tipo dyson / profissional / viagem". Muita Worten, Lidl, Aldi e Continente (concorrência das lojas físicas). "Deco" = as pessoas querem testes.
- **OSM `shop=hairdresser` (~5 km):** Coimbra 127 (dados ricos), Braga 94 (pobres), Aveiro 75, Viseu 55, Guimarães 49, Leiria 24, Évora 24. Lisboa e Porto têm Treatwell e Fresha como concorrência forte.

## ⚠️ Regra n.º 0 — não publicar antes de estar bem feito

O utilizador (27/11): **"não o vamos pôr online até termos algo bem construído e testado"**. Nada de repositório no GitHub, DNS ou GitHub Pages sem ordem explícita dele (ordem dada a 01/12: ver "01/12: site no ar"). E **sem perder o foco no diretório principal** (o OndeCortar dos homens): os pendentes de lá vêm primeiro.

## ⚠️ Regra n.º 1 — não pode afetar o OndeCortar dos homens

Regra do utilizador (27/11/2026, em maiúsculas): **"não pode afetar o que já temos"**.

- **Nunca** alterar o repositório `E:\Git Projects\GIT_HUB\OndeCortar` (o site dos homens, `ondecortar.pt`) por causa deste site: nem páginas, nem links, nem menu, nem sitemaps, nem `.claude/launch.json`. O trabalho daqui faz-se só nesta pasta.
- **Nunca copiar páginas dos homens para aqui** (artigos, perfis, produtos): noutro domínio continuavam a ser conteúdo duplicado e podiam competir com as páginas dos homens no Google. Daqui só se copiou a máquina (CSS, fontes, logótipo); as páginas de referência dos homens ficam fora do repositório.
- Com domínio próprio (`mundodela.pt`, 29/11), **nada** muda do lado dos homens — nem o DNS de `ondecortar.pt` (o CNAME `mulher` deixou de ser preciso).
- Pontes entre os dois sites (ex.: link no rodapé dos homens) só no fim, com pedido explícito do utilizador e aviso de indexação.
- Contas separadas: site próprio no GoatCounter, propriedade própria no Search Console e no Bing, **tracking ID próprio na Amazon** (para as vendas dos homens continuarem limpas), CI próprio.

### Controlo semanal e botão de desligar

Começa uma semana **antes** do lançamento (para ter a base) e corre todas as semanas depois.

- 🔴 **Desligar logo, investigar depois:** ação manual ou problema de segurança no Search Console dos homens; site ou email dos homens em baixo; registos DNS dos homens diferentes; páginas dos homens a sair do índice em bloco; páginas daqui a aparecer no lugar das dos homens.
- 🔴 **Por tendência:** cliques dos perfis + cidades dos homens (70% do tráfego, não sazonais) a descer > 20% contra a base, 2 semanas seguidas, sem core update anunciado no Search Status Dashboard. Os guias da loja/revista dos homens **não** servem de alarme em dezembro–janeiro (Natal).
- 🟡 **Investigar sem desligar:** descida de 10–20%, ou uma só semana má.
- **Desligar:** 1) tirar o site do ar (GitHub Pages) e apontar ou apagar os registos DNS de `mundodela.pt` (sem deixar o domínio a apontar para um Pages livre, contra takeover); 2) arquivar o repositório; 3) pedido de remoção na propriedade do Search Console deste site. Reverter = voltar a publicar.
- Search Console, GoatCounter e Amazon precisam de sessão no browser: sem sessão, o relatório diz "não consegui ver", nunca "está tudo bem".

## Forma do site

O utilizador (27/11): "este subdomínio vai ter a mesma forma do OndeCortar, mas virado para mulheres". Mesmas peças e regras do OndeCortar.pt — revista, loja, diretório (mapa, perfis, páginas de cidade), Sobre, Privacidade, FAQ, formulário de registo, `llms.txt` — com textos, identidade e temas para mulheres. Feito a 27/11: homepage, revista (1 guia), loja (secadores), Sobre, Privacidade e o **diretório piloto** (Coimbra 16 + Braga 6 = 22 salões; com a onda 1, 83 salões em 7 cidades; a 01/12, 114 em 10 — ver "01/12: trabalho autónomo"). FAQ (`perguntas-frequentes/`) e `llms.txt` feitos a 01/12. Falta: formulário de registo.

### Design aprovado a 29/11

- O utilizador trouxe um mockup (hero com foto, pesquisa, faixa de categorias, três cartões) e aprovou a direção proposta: **mesma fórmula do OndeCortar (revista, loja, diretório), visual adaptado a mulheres**.
- Feito: cabeçalho e rodapé ameixa `#3A2227` em todas as páginas; menu com Cabeleireiros primeiro; homepage com hero ameixa ("Descobre, inspira-te e cuida de ti"), pesquisa (cidades + salões, `datalist`, sem servidor), "Perto de mim" (geolocalização só no browser; Privacidade atualizada a 29/11), atalhos Lisboa/Porto/Braga/Coimbra, faixa de cidades com o n.º de salões, três pilares e o guia em destaque.
- Do mockup ficou **de fora** de propósito: "Marcação online" e "Mais bem avaliados" (não temos marcações nem avaliações), favoritos e conta (site estático), faixa de serviços (não sabemos os serviços de cada salão), foto de mulher gerada por IA, tratamento por você.
- Também a 29/11, o mesmo sistema nas páginas interiores: faixa ameixa de topo comum (`cabeca()` em `scripts/lib/layout.js`: migalhas, eyebrow, h1, lead, meta, ações) em cidade, hub, perfil, guia, revista, loja, Sobre, Privacidade e 404. Perfil com "Pronta para marcar?" na faixa (botão rosa-claro), contactos e horário lado a lado e o dia de hoje marcado no horário (no browser). Guia com a capa a subir para a faixa. Cartões de salão com ícones e a etiqueta "Abre ao sábado à tarde" (do horário confirmado).
- Foto do hero (29/11): o utilizador escolheu entre 3 do Unsplash a de ALMA (perfil com caracóis, fundo cor de areia), https://unsplash.com/photos/lxsduAdWXy4, licença Unsplash confirmada na página a 29/11. Ficheiros `site/imagens/home/hero-perfil-caracois.jpg` (1000 px, 115 KB) e `-600.jpg` (30 KB, reduzida aqui); crédito "Foto: ALMA / Unsplash" por baixo da foto. Não reutilizar esta foto em artigos.
- **Âmbito alargado (decisão do utilizador, 29/11): "prepara para incluir"** manicure, estética, spas e maquilhagem no diretório, e mais temas na revista e na loja ("a revista vai ter e vender produtos"). Preparado a 29/11, **sem nenhuma página nova**: cada tipo e cada tema só aparece quando houver conteúdo real. Ver "Vários tipos e temas" abaixo.

### Vários tipos e temas (preparado a 29/11)

- **Fonte única: `scripts/data/categorias.js`.** `DIRETORIO` = tipos de espaço (cabeleireiro, manicure, estetica, spa, maquilhagem: pasta, nomes, plurais, tipo schema.org, `regra` de entrada). `TEMAS` = temas da revista e da loja (cabelo, unhas, pele, maquilhagem, bem-estar).
- **URLs, uma pasta por tipo (escolha do utilizador a 29/11):** `{pasta}/` (todas as cidades, mapa), `{pasta}/{cidade}/`, `{pasta}/{slug}/`. Hoje: `cabeleireiros/`, `cabeleireiros/lisboa/`, `cabeleireiros/{slug}/`. Futuro: `manicure/lisboa/`, `estetica/…`, `spas/…`, `maquilhagem/…`. `cidades/{cidade}/` ficou **livre** para um dia juntar todos os tipos de uma cidade. (Até 29/11 as cidades estavam em `cidades/`; mudou antes de publicar, sem custo no Google.)
- **Ficha:** campo opcional `categorias` (sem ele = `["cabeleireiro"]`); o 1.º tipo é o principal e decide a pasta e o tipo schema.org (com vários, `@type` leva todos: ex. `["HairSalon","NailSalon"]`). O validador recusa tipos que não existem e slugs iguais aos de uma cidade (chocavam na mesma pasta).
- **Quando há páginas:** a página de cidade de um tipo conta as fichas cujo tipo **principal** é esse (≥3); a ficha só tem página se o tipo principal dela tem página na cidade; as fichas com esse tipo como secundário também entram na lista. A página de cidade mostra "Também em X" com os outros tipos que têm página na mesma cidade.
- **Revista e loja:** cada artigo tem `tema` (sem ele = cabelo) e cada categoria da loja (`CATEGORIAS` no build) também. Com mais de um tema com conteúdo, os índices passam a ter secções por tema e títulos gerais ("Guias para cuidares de ti"); só com cabelo ficam como estão.
- **Antes da primeira ficha ou do primeiro artigo de um tipo ou tema novo:** procura primeiro (Trends PT, sugestões do Google, Amazon.es), mostrar os números ao utilizador e acertar com ele a `regra` de entrada em `categorias.js`. Saúde e estética: só factos, nada de tratamentos médicos nem promessas.
- Testado a 29/11 numa cópia à parte, com 3 espaços de manicure falsos em Lisboa, um cabeleireiro que também faz unhas, um artigo e uma categoria da loja de "unhas": páginas certas, "Também em Lisboa", revista e loja por tema, `npm test` sem erros. A cópia foi apagada; os dados reais não têm nada disto.

### Diretório de cabeleireiros (desde 27/11)

- **Só salões para mulheres** (pedido do utilizador: "só para cabeleireiras"): fora barbearias e "cabeleireiro de homem". Unissexo entra. O validador recusa nomes com "barbe". Esteticistas e institutos de beleza sem cabelo não são cabeleireiros: ficam para o tipo `estetica`, quando houver (ver acima).
- Dados em `scripts/data/cabeleireiros.js` (fonte única; edita-se à mão). Validador `scripts/validar-dados.js` (CP da cidade, morada acaba em "CP Cidade", coords a ≤12 km do centro, horário que o build percebe, telefone, links). Cidades em `CIDADES` de `scripts/lib/diretorio.js` (slug, centro, prefixos de CP, "em X").
- URLs: perfis `cabeleireiros/{slug}/`, cidades `cabeleireiros/{cidade}/`, hub `cabeleireiros/` (mapa + cidades). Página de cidade só com ≥3 fichas confirmadas (`MIN_FICHAS_CIDADE`); sem página de cidade, os perfis dessa cidade não são gerados.
- Método (27/11): candidatos do OpenStreetMap (`shop=hairdresser`, raio ~7 km) → cada um confirmado no Google Maps (existe, categoria, morada com CP; fechados, barbearias e moradas que não batem com o OSM ficam fora). Rendeu ~60% em Coimbra (OSM rico) e ~35% em Braga (OSM fraco). Coords do OSM; morada, telefone e horário confirmados na ficha pública; horário com crédito "Segundo o Google Maps, consultado a…" (como nos homens). OSM é ODbL: crédito nas páginas e a base pública fica ODbL.
- **"Cabeleireira" no Norte** (decisão do utilizador, 27/11): cidades da região Norte (`regiao` em `CIDADES`) usam as duas palavras — h1/título "Cabeleireiros e cabeleireiras em X" e a descrição/lead abrem com "Procuras cabeleireira em X?". Resto do país só "cabeleireiros". Dados (Trends 12 meses, cabeleireira por 100 cabeleireiro): Braga 26, Porto 22, Viana 10, Lisboa 9, Aveiro 8, Setúbal 6, Coimbra 2, Faro 2; o plural "cabeleireiras" ≈ 0. Os perfis ficam neutros ("cabeleireira" num salão de um homem estaria errado). Cidade nova no Norte herda isto ao pôr `regiao: "Norte"`.
- Por confirmar: Jean Louis David (Coimbra Shopping e Fórum Coimbra — marca em subida no Trends), Helena Selgas e Claudia Vaz (morada OSM ≠ Maps), Teresa Cabeleireiros (Braga, sem morada no OSM), BelaEssência (instituto de beleza). ~50 candidatos de Coimbra e ~75 de Braga ainda por ver.
- Sem formulário ainda: "Trabalhas neste salão?" e "Falta o teu salão?" vão para `mailto:` com o `EMAIL` de `site.config.js` (`contacto@mundodela.pt`). GoatCounter: `clique-phone/<slug>`, `clique-instagram/<slug>`, `clique-mapa/<slug>`, `…-resumo` no cartão do topo.

## Estrutura

| Caminho | Papel |
|---|---|
| `site/` | **Raiz publicada** (o que vai para o GitHub Pages). Nada interno aqui dentro |
| `site/mulher.css` | Tema deste site — carregado **depois** de `commerce.css` e redefine as variáveis |
| `site/commerce.css` | CSS da revista/loja copiado dos homens a 27/11 (classes e estrutura). Não é partilhado: alterações aqui não chegam aos homens nem vice-versa |
| `site/oc-analytics.js` | GoatCounter sem cookies (sem GA4). `GOATCOUNTER_CODE` vazio = desligado até haver site próprio no GoatCounter |
| `site.config.js` | URL, nome, email de contacto, código GoatCounter e tracking ID da Amazon — **um só sítio** para mudar o domínio |
| `site/imagens/logo-mundodela-*.png`, `site/favicon.ico`, `site/apple-touch-icon.png` | Logótipo **provisório** (29/11): "M" em Playfair Display, creme sobre pau-rosa `#8E3F43` com filete dourado. Gerado com o Chromium do Playwright; por aprovar com a identidade |
| `scripts/build.js` | **Build do site inteiro** (homepage, revista, loja, 404, robots, sitemaps). Idempotente. Os dados vêm de `scripts/data/` |
| `scripts/data/artigos/*.js` | Um ficheiro por artigo (texto, secções, FAQ, escolhas) |
| `scripts/data/produtos.js` | Catálogo: factos da marca na Amazon.es, "Compra este se / Evita este se", data da consulta |
| `scripts/check.js` | Verificações (`npm test`); `npm run publicar` = portão antes de publicar (falha sem GoatCounter e sem tracking ID) |
| `scripts/data/lastmod.json` | Hash e data de cada página indexável: o `lastmod` do sitemap só muda quando o conteúdo muda |
| `PRODUCT.md` | Público, tom e identidade visual |

## Por fazer (o site está no ar desde 01/12)

- ~~Tracking ID próprio na Amazon~~ (`mundodela-21`, 01/12). ~~Site próprio no GoatCounter~~ (`mundodela`, 01/12).
- Domínio `mundodela.pt`: está na conta do utilizador no dominios.pt (o painel DNS abre com a sessão dele). Falta a caixa `contacto@mundodela.pt` criada e testada → `EMAIL_ATIVO: true`.
- Logótipo próprio (o de 29/11 é provisório).
- Identidade visual (`mulher.css` é um rascunho de 27/11).
- `scripts/check.js` tem de passar (links internos, frase de afiliado da Amazon, nenhuma menção ao OndeCortar nos ficheiros publicados).

## Decisões deste site

- **Sem fotos da Amazon** (decisão de 27/11): as regras da Amazon Associates só deixam usar as imagens dos produtos pelas ferramentas da Amazon (SiteStripe, Creators API). Os cartões de produto são só texto até haver uma dessas vias. O site dos homens guardou fotos da Amazon e isso está marcado como risco.
- **Loja, Fase 1 (01/12, brief "Evolução estratégica da loja"):** `loja/` passou a montra editorial e **indexável** (decisão do utilizador; as 11 categorias continuam noindex). Dados em `scripts/data/loja.js`: hero por campanha (Natal 1–24/12; o site é estático, a campanha só muda num build depois da data), "Os mais comprados de cada categoria" (com o período dos dados), prendas de Natal (bloco sazonal), 5 coleções **como secções da página, sem URL próprio**, categorias com fotografia (capas dos guias em `-480.jpg`) e os 4 guias mais recentes. Cada cartão da loja (e das categorias) leva "Guia: … →" para o produto dentro do guia. Porquê: no OndeCortar, em novembro de 2026, 78% dos cliques Amazon vieram dos guias, 15% das páginas de produto, ~2% de categorias/coleções e 0 da página da loja ("vê o que funciona melhor", pedido do utilizador; inspiração visual: `ondecortar.pt/loja/`, sem copiar texto nem produtos). GoatCounter: `amazon/store/<secção>/<ASIN>`, `loja-para-revista/…`, `loja-categoria/…`.
- **Fora da Fase 1 e porquê:** preços e "por orçamento", fotos de produto e estrelas (só pela Creators API, que só abre com vendas; o widget de imagens do SiteStripe, `ws-eu.amazon-adsystem.com`, já não resolve — testado a 01/12); temas sem produtos (maquilhagem, perfumes, corpo, acessórios, autocuidado) só com pesquisa e números mostrados primeiro; "viral" sem dados. Favoritos e assistente de rotina = Fases 2–3.
- **Índices com poucos itens ficam noindex,follow** (`MIN_ITENS_INDEX = 3` no build): a revista e a loja só entram no Google com 3 ou mais itens. `loja/secadores/` fica noindex porque repete as escolhas do guia.
- **1.º guia: `revista/melhor-secador-de-cabelo/`** (27/11) com 4 secadores (Cecotec IoniCare 5200, Remington PROluxe, Cecotec DryNova 3in1, Remington D1500), todos vendidos e enviados pela Amazon a 27/11. Piloto: medir até meados de janeiro (impressões e posição no Search Console, cliques Amazon por 100 visitas no GoatCounter, pedidos no tracking ID próprio).
- **Revista com 3 guias desde 30/11** (aprovados pelo utilizador): `melhor-secador-de-cabelo` passou a **7 secadores** (+ Remington Ionic Dry 2200, Remington Professional ONE, ghd Helios; marcado `destaque: true` = guia em destaque na homepage), `melhor-protetor-termico` (Revlon UniqOne, Redken One United, ghd Bodyguard) e `melhor-prancha-de-cabelo` (5 pranchas). Loja com 3 categorias (`secadores`, `protetores-termicos`, `pranchas`; cada uma com `plural` para o fim do guia). Com 3 artigos, `revista/` deixou de ser noindex. Produtos verificados a 29/11 (em stock, vendidos e enviados pela Amazon).
- Capa do protetor térmico: Caspar Camille Rubin (Unsplash, gjgPq0CNu0M), `site/imagens/revista/cabelo-ondulado-praia.jpg`, escolhida pelo utilizador a 30/11 (a 1.ª proposta mostrava laca). O build aceita `capa: null` (sem figura, sem `image` no BlogPosting, og:image = logótipo) para um artigo que ainda não tenha foto.
- Capa das pranchas: Amari Shutters (Unsplash, pP-PLW7x2mA), `site/imagens/revista/prancha-alisar-salao.jpg`.
- **4.º guia, 30/11: `revista/alternativas-dyson-airwrap/`** (aprovado pelo utilizador): Cecotec CeramicCare 14 in1, Shark FlexStyle, BaByliss Air Wand, BaByliss Smooth Finish 1200, Revlon Salon One-Step; categoria da loja `escovas-secadoras`. Em PT pesquisa-se "airwrap" (26,5) e "dyson airwrap" (23); "escova secadora" 8,5; "escova de ar"/"modelador de ar"/"dupe" ~0. Capa: averie woodard (Unsplash, 4nulm-JUYFo), `site/imagens/revista/ondas-parede-rosa.jpg` (foto muito usada na web: não é exclusiva).
- **5.º guia, 30/11: `revista/melhor-oleo-de-cabelo/`** (aprovado pelo utilizador): Elvive Óleo Extraordinário, Olaplex Nº 7, Kérastase Elixir Ultime, OGX Argan, Moroccanoil Light, Wella Oil Reflections; categoria `oleos-de-cabelo`. Em PT escreve-se "óleo de cabelo" (10,4) mais do que "óleo para cabelo" (4,3). Secção de saúde "crescer/alecrim" responde só com o que se sabe e remete para dermatologista. Capa: Mariia Horobets (Unsplash, RWd48SbHYLk), `site/imagens/revista/pente-cabelo-castanho.jpg`.
- **6.º guia, 30/11: `revista/melhor-mascara-de-cabelo/`** (aprovado pelo utilizador): L'Oréal Professionnel Metal Detox, Pantene Repara e Protege, Ziaja (proteínas de leite), Wella Fusion, Kérastase Nutritive Masquintense; categoria `mascaras-de-cabelo`. Pouca procura no Google ("máscara de cabelo" 2,3) mas muita na Amazon.es (23 200/mês): guia sobretudo para quem já está no site. Karseell ficou de fora (não é vendida pela Amazon). Capa: Quentin Mahe (Unsplash, JZxYImAay2Y), `site/imagens/revista/tratamento-lavatorio-salao.jpg`.
- **7.º guia, 30/11: `revista/melhor-modelador-de-cabelo/`** (aprovado pelo utilizador): Cecotec SurfCare CurlClip 25 mm, BaByliss C332E 32 mm, Remington Pearl cónico 13–25 mm, BaByliss Curl Secret Lite, Cecotec RitualCare Summer Waves, Rowenta CF2133 16 mm; categoria `modeladores`. Trends: "babyliss" 49,4 (marca + nome comum em PT), "modelador de cabelo" 15,5; o texto explica que BaByliss é marca. Fora: TYMO Curlpro (não vendido pela Amazon), BaByliss Style Secret Air (3 em stock). Capa: Giorgio Trovato (Unsplash, wSpkThmoZQc), `site/imagens/revista/caracois-modelador-salao.jpg`.
- **A lista de cabelo da pesquisa de 29/11 está feita** (7 guias, 37 produtos, 7 categorias da loja).
- **1.º guia de unhas, 30/11: `revista/verniz-gel-em-casa/`** (tema `unhas`; aprovado pelo utilizador). Trends: verniz gel 63,7, gelinho 31,7, unhas de gel 108 (serviço). **Decisão do utilizador:** só vernizes **efeito gel** (Essie Gel Couture Top Coat, Sally Hansen Miracle Gel Top Coat, OPI Infinite Shine, Rimmel Super Gel Top Coat, Revlon Gel Envy Top Coat), porque os vernizes gel com lâmpada, kits e lâmpadas mais comprados na Amazon.es são de vendedores terceiros (SUNUV, Vishine, Peacecolor, Aimeili; a Andreia é vendida por "A Cosmética"). O guia explica o gel com lâmpada, como tirar em casa e alergias (→ dermatologista). Categoria da loja `vernizes` (tema unhas). Capa: Element5 Digital (Unsplash, Xf7o2W7qgP0), `site/imagens/revista/pintar-unhas-casa.jpg`.
- Com 2 temas, a revista e a loja passaram a secções "Cabelo" / "Unhas" e títulos gerais ("Guias para cuidares de ti", "Produtos para cuidares de ti"). Subtítulo do cabeçalho mudado a 30/11 para "Cabelo, unhas · cabeleireiros" (pedido do utilizador; `scripts/lib/layout.js`). Também a 30/11 (pedido do utilizador): título da homepage "Mundo Dela: cabeleireiros e guias para o teu cabelo e as tuas unhas" e rodapé "…produtos para o teu cabelo e as tuas unhas…". A descrição da homepage continua a falar de secador e prancha (exemplos, não exclusivo).
- **1.º guia de pele, 30/11: `revista/melhor-retinol/`** (tema `pele`; aprovado pelo utilizador): L'Oréal Revitalift Laser Retinol Puro 0,2%, The Ordinary Retinol 1% em Esqualano, Olay Retinol 24, CeraVe Sérum de Retinol; categoria `retinol`. Fora: celimax (o mais comprado, 10 mil+, vendido pela marca), La Roche-Posay B3 (Bigfarma), Endocare (PharmaJAC), The Ordinary Granactive 2% (página fala em "ácido retinoico", medicamento de receita na UE), Neutrogena (sem stock). Saúde no guia: começar devagar, protetor solar, gravidez → médico, irritação forte/acne/rosácea → dermatologista, tretinoína = medicamento. Capa: Maria Lupan (Unsplash, BlcA2-o-7IM), `site/imagens/revista/serum-conta-gotas-rosa.jpg`.
- Revista e loja com 3 temas (Cabelo, Unhas, Pele): 9 guias, 46 produtos, 9 categorias. A 30/11 (pedido do utilizador): subtítulo do cabeçalho "Beleza · cabeleireiros" (geral, para não mudar a cada tema), título da homepage "Mundo Dela: cabeleireiros e guias de cabelo, unhas e pele" e rodapé "…para o teu cabelo, as tuas unhas e a tua pele…". Com um tema novo, rever o título da homepage e o rodapé.
- A 01/12: 11 guias, 57 produtos, 11 categorias (+ escovas e protetor solar de rosto, aprovados a 01/12).
- Próximos temas, com decisão do utilizador: depilação (luz pulsada). O protetor solar de rosto já está feito (01/12).
- **Para publicar (resposta ao utilizador, 30/11):** o site passa no `npm test`; o `npm run publicar` só falha em GoatCounter, tracking ID da Amazon e email ativo (contas do utilizador). Depois, com ordem dele: commit, GitHub, Pages, DNS; controlo semanal do OndeCortar uma semana antes; Search Console e Bing depois.

## Regras herdadas do OndeCortar (valem aqui)

- **Português europeu, por tu** (decisão de marca de 2026-10-24). Nunca «você», "perto de si", imperativos formais. Legais neutros.
- **Procura primeiro, depois a página:** antes de qualquer artigo, produto ou categoria, ver as sugestões do Google PT (`suggestqueries.google.com/complete/search?client=firefox&hl=pt-PT&gl=pt&q=…`), o Google Trends PT e o volume na Amazon.es ("comprados el mes pasado"), e **mostrar os números ao utilizador antes de criar**. Ignorar resultados do Brasil.
- **Não mostrar preços** da Amazon (só pela Creators API com timestamp). Não mostrar estrelas nem número de avaliações. Nunca "testámos": não testamos produtos.
- **Sem frases negativas sobre o método** (decisão do utilizador, 27/11: "tira-nos todo o valor"): não escrever "não testamos" nem "não mostramos preços". Dizer o que fazemos ("nenhuma marca paga para aparecer aqui") e usar o botão "Ver preço na Amazon.es". Continua proibido dar a entender que testámos.
- **"Escolhidos a dedo"** (decisão do utilizador, 01/12): "o que mais se procura e compra em Portugal" é relativo e pouco apelativo (e as compras são da Amazon.es, não só de Portugal). Nos textos de montra (rodapé, homepage, Sobre, loja, leads dos guias e das categorias) diz-se "escolhidos a dedo" ("Escolhemos a dedo sete secadores, um para cada situação…"). A explicação factual do método (Google PT, Trends, Amazon.es) fica só na caixa "Como escolhemos", na FAQ, no `llms.txt` e no "02 · Como escolhemos os produtos" do Sobre; os dados de cada produto ("o mais comprado na Amazon.es a 29/11") ficam como estão.
- Links Amazon com `rel="sponsored nofollow noopener noreferrer"` e, em cada página com links `amazon.es/dp`, a frase **"Como Afiliado da Amazon, recebemos por compras qualificadas."**
- Nunca copiar descrições da Amazon; cada produto tem decisão ("Compra este se… / Evita este se…") e limitação próprias. Só factos publicados pelo fabricante.
- Saúde (queda, caspa, couro cabeludo, coloração e alergias): só factos do fabricante e remeter para médico/dermatologista quando é doença.
- Loja ↔ revista nos dois sentidos: artigo que recomenda um tipo de produto tem de ter esse produto na loja; produto novo liga a pelo menos um artigo.
- **Artigo que já traz cliques ou vendas não se mexe** (só gralhas, links partidos, esgotados). Procura nova → artigo novo.
- Mudanças com impacto na indexação (URLs, títulos, canonical, schema, sitemaps, links internos) → explicar o risco ao utilizador antes.
- Fontes locais (`site/fonts/`), **nunca** Google Fonts.
- Fotos da revista com licença clara (Unsplash `?license=free`), vistas antes de usar, nunca repetidas entre artigos. Não usar fotos geradas por IA de pessoas como se fossem reais.
- Sem `dateModified`/`lastmod` novos sem mudança real de conteúdo.
- Diretório de cabeleireiros (fase 2): mesmas regras de dados dos homens — código postal é a fonte de verdade, nada de fichas inventadas, página de cidade só com **≥ 3 cabeleireiros reais**.

## Testar localmente

```bash
python -m http.server 8130 --bind 127.0.0.1 --directory site
npm test
```
