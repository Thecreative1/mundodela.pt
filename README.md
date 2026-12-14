# Mundo Dela (mundodela.pt)

Site para mulheres, em português europeu, com três partes:

- **Revista** (`revista/`): guias de compra e peças editoriais de cabelo, maquilhagem, unhas e pele, incluindo a rubrica Estilo das Estrelas.
- **Loja** (`loja/`): os produtos dos guias, com links de afiliado da Amazon.es.
- **Diretório** (`cabeleireiros/`): cabeleireiros confirmados um a um em 10 cidades, com mapa.

É um site **estático**: HTML, CSS e JavaScript puros, sem framework e sem servidor. Um script em Node gera o site a partir de ficheiros de dados. Está no ar desde 01/12/2026, servido pelo GitHub Pages.

> **Antes de mexer em qualquer coisa, lê três ficheiros:**
> 1. **este README**: como o projeto funciona e as tarefas do dia a dia;
> 2. **[`CLAUDE.md`](CLAUDE.md)**: as regras, as decisões em vigor do dono do projeto, o estado atual e a agenda (o histórico, com os números de cada decisão, está no [`DIARIO.md`](DIARIO.md));
> 3. **[`EDITORIAL.md`](EDITORIAL.md)**: como se escreve (tom, rigor, expressões proibidas e o controlo de qualidade antes de publicar).
>
> Para textos de interface (botões, formulários, mensagens, títulos, nomes de terras), segue o [`UX_WRITING_GUIDELINES.md`](UX_WRITING_GUIDELINES.md). O [`PRODUCT.md`](PRODUCT.md) descreve o público e a identidade visual. Para trabalho visual: [`ART_DIRECTION.md`](ART_DIRECTION.md), [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) e a skill `mundodela-design`; nada do que se vê muda sem aprovação do proprietário.

Para criar uma peça da rubrica de Amália Belmonte, segue [Como publicar o próximo artigo de Estilo das Estrelas](ESTILO-DAS-ESTRELAS.md). O guia inclui o piloto, o registo de direitos de imagem, a lista de compras e as verificações em produção.

---

## Começar em 5 minutos

Precisas de **Node.js** (22 ou mais recente) e de **Python** (só para o servidor local). Não há dependências para instalar.

```bash
npm test                  # valida os dados, gera o site e verifica tudo (tem de dar 0 erros)
python -m http.server 8130 --bind 127.0.0.1 --directory site   # abre http://localhost:8130
```

O `npm test` termina sempre com **2 avisos**, e estão certos: o email de contacto ainda não existe e há páginas `noindex` de propósito. Qualquer **erro** tem de ser corrigido.

## Como está feito

```
scripts/data/   →   node scripts/build.js   →   site/   →   GitHub Pages (https://mundodela.pt/)
 (os dados)            (gera as páginas)       (o que vai para o ar)
```

**Nunca edites o HTML de `site/` à mão.** O build volta a gerá-lo e apaga a tua mudança. Muda os dados ou o build e volta a gerar.

| Onde | O que é |
|---|---|
| `scripts/data/artigos/<slug>.js` | Um guia da revista por ficheiro: título, texto das secções, FAQ, produtos escolhidos e, opcionalmente, o teste e a tabela "lado a lado" |
| `scripts/data/produtos.js` | Catálogo: cada produto com ASIN, factos da marca, "Compra este se" e "Evita este se" |
| `scripts/data/cabeleireiros.js` | Fichas dos salões (morada, telefone, horário, coordenadas) |
| `scripts/data/categorias.js` | Tipos de espaço do diretório e temas da revista |
| `scripts/data/loja.js` | Montra da loja: campanhas, coleções, prendas |
| `scripts/data/autoras.js` | As autoras (pseudónimos editoriais; ver `CLAUDE.md`) |
| `scripts/data/lastmod.json` | Hash e data de cada página: o `lastmod` do sitemap só muda quando o conteúdo muda |
| `scripts/build.js` | Gera o site inteiro (revista, loja, homepage, sitemaps, `llms.txt`); as categorias da loja estão aqui, em `CATEGORIAS` |
| `scripts/lib/` | Peças do build: `layout.js` (cabeçalho, rodapé), `diretorio.js` (cidades, perfis), `amazon.js` |
| `scripts/validar-dados.js` | Valida as fichas dos salões (código postal, morada, horário, coordenadas) |
| `scripts/check.js` | Verifica o site gerado: links, afiliados, dados estruturados, palavras proibidas |
| `scripts/ver-teste.js` | `node scripts/ver-teste.js <slug>`: o que o teste de um guia responde a cada combinação |
| `scripts/ver-guia.js` | `node scripts/ver-guia.js <slug>`: o guia em texto simples, com os cartões e as fichas, para rever frase a frase |
| `scripts/fotos-amazon.js` | Põe as fotos dos produtos (Creators API da Amazon) **só no momento de publicar** |
| `site.config.js` | Domínio, nome, email, GoatCounter e tracking ID da Amazon: o único sítio onde estes valores estão |
| `site/mulher.css`, `site/revista.css`, `site/commerce.css` | Estilos (o `revista.css` só carrega na revista) |
| `radar/`, `trabalho/` | Notas de pesquisa e de trabalho: **não estão no Git** (`.gitignore`); o método do radar está em [`RADAR.md`](RADAR.md) |

## Publicar

**Publicar = commit + push para `main`.** O workflow `.github/workflows/publicar.yml` volta a correr as verificações, junta as fotos da Amazon e publica **só a pasta `site/`**. O workflow não volta a gerar o site: publica o que está no commit, por isso corre o build e faz commit do `site/` antes do push.

- O mesmo workflow tenta **de hora a hora** e volta a publicar quando a última publicação tem mais de 4 horas, para renovar as fotos da Amazon, porque as regras da Amazon só deixam guardar o endereço de uma foto durante 24 horas.
- Quando o sitemap muda, o workflow `indexnow.yml` avisa o Bing.
- Para ver se a publicação correu: `gh run list --workflow publicar.yml`.
- Para confirmar no ar sem a cache: `curl -s "https://mundodela.pt/<página>?nc=$(date +%s)"`.

**Nada vai para o ar sem o OK do dono do projeto.**

## Tarefas comuns

### Mudar só a apresentação (CSS, marcação, links)
```bash
MANTER_DATAS=1 node scripts/build.js
```
Com `MANTER_DATAS=1`, as datas do sitemap não mudam (o Google não deve ver "atualizado" sem mudança de conteúdo). Usa o build normal (`node scripts/build.js`) só quando o texto ou os produtos mudam de facto.

### Acrescentar um guia novo
1. **Primeiro, a procura.** Mostra os números ao dono do projeto (sugestões do Google PT, Google Trends PT, compras por mês na Amazon.es) e espera pelo OK.
2. Escolhe 4 a 7 produtos **em stock e vendidos e enviados pela Amazon** (não por vendedores terceiros). Acrescenta-os a `produtos.js`, só com factos da marca.
3. Cria a categoria da loja em `CATEGORIAS` (`scripts/build.js`). Se a marca for nova, acrescenta-a a `MARCAS`.
4. Cria `scripts/data/artigos/<slug>.js`. Usa como modelo um guia do mesmo tema (`melhor-serum-vitamina-c.js` é o mais recente). A autora sai do tema.
5. Capa: uma foto do Unsplash com licença gratuita, nunca repetida noutro guia, cortada a 16:9 (1200 px e uma versão de `-480.jpg`), com o crédito. Se a foto for vertical ou tiver a cara longe do centro, acrescenta o foco em `FOCO_CAPA` (ver «Fotos cortadas» nas armadilhas).
6. Corre `npm test` e vê a página a 375 px e a 1440 px. Vê também **todos os sítios onde a capa aparece**, não só o guia: homepage ("Últimos guias da revista"), `revista/`, a rubrica, a página da autora, a `loja/` e o "Continua a ler" de outros guias.

### Acrescentar o teste e a tabela "lado a lado" a um guia
Está passo a passo no `DIARIO.md`, na secção «🧪 Teste e "lado a lado" nos guias». Começa por correr `node scripts/ver-teste.js <slug>`.

### Acrescentar um cabeleireiro
Edita `scripts/data/cabeleireiros.js` e corre `node scripts/validar-dados.js`. Cada ficha tem de ser confirmada numa fonte pública (Google Maps, Instagram ou o site do salão). Uma cidade só tem página com 3 ou mais fichas.

## Regras que não se quebram

Estão todas no `CLAUDE.md` e no `EDITORIAL.md`; estas são as que mais custam quando se esquecem:

- **Português europeu, por tu.** Nunca «você» nem «perto de si».
- **Só factos publicados pela marca.** O que é dito pela marca leva "segundo a <marca>". Nunca "testámos" (não testamos produtos), nunca inventar benefícios, nada de superlativos sem prova. Antes de publicar, relê cada frase contra a ficha.
- **Saúde:** gravidez, irritação forte, rosácea, acne, queda de cabelo → remeter para médico ou dermatologista.
- **Nada de preços, estrelas nem número de avaliações da Amazon.** Os links da Amazon levam `tag=mundodela-21`, `rel="sponsored nofollow noopener noreferrer"` e a frase "Como Afiliado da Amazon, recebemos por compras qualificadas." (o `check.js` confirma tudo isto).
- **Fotos da Amazon só pela API, no momento de publicar.** Nunca se descarregam nem se guardam no repositório (o `check.js` falha).
- **Não mexer em títulos, URLs, canonical nem dados estruturados** de páginas que já estão no Google sem explicar o risco ao dono do projeto.
- **Fontes locais** (`site/fonts/`), nunca o Google Fonts.
- **O site não menciona nem liga ao OndeCortar.pt** (o site irmão, para homens). O `check.js` falha se aparecer.

## Armadilhas conhecidas

- **Fins de linha:** os ficheiros misturam CRLF e LF. **Não os convertas.** O `?v=` de cada CSS e JS é o hash dos bytes do ficheiro, por isso mudar os fins de linha muda centenas de páginas. Ao editar com scripts, mantém o fim de linha que o ficheiro já tem (`file <ficheiro>` diz qual é). O `sed -i` no Git Bash converte CRLF em LF.
- **O build às vezes falha** com "UNKNOWN: unknown error, open lastmod.json". É um bloqueio do Windows; repete o build.
- **O servidor local guarda o HTML em cache:** acrescenta `?r=1`, `?r=2`… ao endereço.
- **Para ver o que mudou de facto:** `git status` às vezes marca como mudados ficheiros iguais ao commit. Compara com `git show HEAD:<ficheiro> | cmp - <ficheiro>`.
- **Fotos cortadas (08/12: a capa da Hailey Bieber na homepage só mostrava o vestido, sem cabeça).** A mesma capa é cortada com proporções diferentes em cada sítio (3:2 na homepage, quadrada no telemóvel, 16:9 na abertura do guia e na página da autora, 4:3 noutros), sempre com `object-fit: cover`. Sem indicação, o corte é ao centro, e numa foto vertical de uma pessoa o centro é a cintura. Regras:
  - O ponto de interesse de cada capa está em `FOCO_CAPA` (`scripts/build.js`), em `"x% y%"` (`object-position`). Toda a `<img>` de uma capa leva `focoCapa(src)`; quem acrescentar um sítio novo com capas tem de o usar.
  - O build **falha** se uma capa vertical ou quase quadrada (largura/altura < 1,3) não tiver foco. Fotos de paisagem com o assunto longe do centro também precisam de foco, mas o build não as apanha: vê-as.
  - Escolhe o `y` a pensar no corte mais apertado (16:9): o cimo da cabeça e o penteado têm de caber (na Hailey, `12%` cortava o carrapito; ficou `6%`).
  - Confirma no browser, com as fotos carregadas (as imagens são `loading="lazy"`: espera ou faz scroll até elas), a 375 px e a 1440 px, em cada página onde a capa aparece. O código desta verificação está no `DIARIO.md`, em «Fotos cortadas».
- **A campanha de Natal da loja** só sai no build seguinte ao dia 24/12, porque o site é estático: o workflow `build-agendado.yml` faz esse build sozinho a 25/12.

## Estado atual

Os números (guias, produtos, cidades), o que está a meio e o que falta estão no `CLAUDE.md`, nas secções «Estado», «Agenda de medição» e «Por fazer».
