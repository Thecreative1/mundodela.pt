# Como publicar o próximo artigo de Estilo das Estrelas

A rubrica pertence à Revista e é assinada por Amália Belmonte. Cada artigo ensina a reproduzir um detalhe observável e permite comprar os produtos escolhidos pela redação. A loja Mundo Dela reúne as fichas. A compra acontece na Amazon.es através de afiliação.

O exemplo completo é [o artigo de Jennifer Lopez](scripts/data/artigos/maquilhagem-jennifer-lopez.js). Abre-o ao lado deste guia. Trabalha na raiz do repositório, onde está o `package.json`.

## 1. Escolhe um visual que consigas documentar

1. Define a pessoa, a ocasião e o detalhe que uma leitora consegue reproduzir. «Unhas peroladas de Hailey Bieber» delimita melhor o trabalho do que «A beleza de Hailey Bieber».
2. Segue o [Radar](RADAR.md). Consulta sugestões Google em português de Portugal, Trends em Portugal com a referência «secador de cabelo» e, para os produtos, os 12 primeiros resultados orgânicos da pesquisa pertinente na Amazon.es. Regista datas, variantes e mínimos de compras em `radar/AAAA-MM-DD-tema.md`. A pasta é interna e está excluída do Git. Se o Trends limitar a consulta, escreve isso. Uma sugestão de pesquisa não é um volume mensal.
3. Mostra os números e a proposta ao dono antes de criares um novo guia, como prevê o Radar. Reutiliza a decisão se já tiver sido tomada para esse artigo.
4. Guarda uma fonte primária do visual. Pode ser a protagonista a demonstrar uma técnica ou o profissional responsável a identificar os produtos daquela ocasião. Atribui marcas concretas apenas quando a fonte as identificar. A legenda da fotografia indica a ocasião fotografada, que pode ser diferente da demonstração citada.

## 2. Começa pelo ficheiro certo

Copia o ficheiro do piloto para `scripts/data/artigos/<novo-slug>.js`. Usa um nome curto, em minúsculas, com hífen e sem acentos. O slug tem de ser único e coincidir com o nome do ficheiro. O build lê todos os ficheiros JavaScript dessa pasta.

| Mantém | Substitui |
|---|---|
| `editorial: true`, `rubrica: "estilo-das-estrelas"`, `autora: "amalia-belmonte"` | `slug`, `tema`, `titulo`, `h1`, `migalha`, `eyebrow`, `description`, `lead` |
| Estrutura de `capa`, `seccoes`, `relacionados` e `faq` | Imagens, créditos, texto, fontes, slugs de produtos, artigos relacionados e perguntas |
| Formato de data `AAAA-MM-DD` | Datas reais de publicação e revisão, duração de leitura e comentário inicial com os dados do Radar |

Escolhe um tema existente em [categorias.js](scripts/data/categorias.js). A rubrica atravessa temas. Um penteado continua a pertencer a «cabelo» e uma manicura a «unhas». Se precisares de um tema novo, confirma a pertinência editorial antes de alargar a taxonomia. A mesma assinatura é reutilizada em toda a rubrica. O aviso coletivo sobre pseudónimos já existe em «Sobre a redação».

Escreve o `titulo` para quem pesquisa a celebridade e o visual. O `h1` pode ter mais ritmo de revista. Abre com uma observação que a fotografia permita confirmar. Em cada passo, explica onde começar, quanto aplicar ou como ajustar e o que observar no espelho. Trata a leitora por «tu», em português de Portugal. Fecha com dúvidas específicas e artigos relacionados cujos slugs já existam. Revê o texto com a [constituição editorial](EDITORIAL.md).

## 3. Prepara as imagens e regista os direitos

Para a capa documental, abre **a ficha do ficheiro original** no Wikimedia Commons ou noutra fonte aberta. Confirma o autor, a licença daquela versão, a autorização de reutilização e as alterações permitidas. Confirma ainda que a utilização editorial prevista é adequada ao retrato. Uma licença do fotógrafo não equivale a uma recomendação da pessoa retratada.

Guarda a capa em `site/imagens/revista/<nome>.jpg` e a versão pequena em `<nome>-480.jpg`. Mantém um original de enquadramento vertical adequado à partilha. Escreve as dimensões reais, uma legenda com a ocasião e uma descrição visual em `alt`. O piloto usa 1000 × 1498 e 480 × 719. A página escolhe a versão adequada ao ecrã.

Preenche `direitos` em cada `capa` e em cada `seccoes[].foto`. Copia a **estrutura**, nunca o crédito da imagem anterior.

| Campo | Valor a recolher |
|---|---|
| `tipo`, `autor` | `fotografia` e nome do autor original |
| `fonte` | URL HTTPS da ficha que identifica o ficheiro e o autor |
| `licenca`, `urlLicenca` | Nome exato e endereço oficial da licença. O piloto usa `CC BY 2.0` e `https://creativecommons.org/licenses/by/2.0/` |
| `estado`, `verificadaEm` | `verificada` e data real da consulta depois de confirmadas as condições |
| `alteracoes` | O que fizeste ao original, por exemplo redimensionamento, recorte ou compressão |

O [validador de imagens](scripts/lib/imagens-editoriais.js) reconhece atualmente CC BY 2.0, 3.0 e 4.0 e CC0 1.0, com os URLs exatos indicados no código. Se faltar prova ou se a licença tiver outras condições, escolhe outra imagem ou resolve esses direitos antes de a integrar. O teste verifica a ficha técnica. A leitura da licença é trabalho editorial.

Uma imagem gerada por IA serve para mostrar a técnica numa modelo fictícia. No piloto, o exemplo está em `seccoes` no passo `blush`. Usa `tipo: "demonstracao-ia"`, autoria Mundo Dela, URL do recurso, `licenca: "Original gerado por IA"`, ligação às condições de utilização aplicáveis e os restantes campos de verificação. A legenda identifica automaticamente a demonstração. Reserva a fotografia da celebridade para contexto editorial. As fotos comerciais vêm da Creators API na publicação.

## 4. Transforma os passos numa lista de compras

Procura a referência, o tom e o formato em [produtos.js](scripts/data/produtos.js). Um produto já existente mantém o mesmo `slug` e ASIN. No passo relevante, usa o mesmo slug no texto e no campo `produto`. Este exemplo **funciona com o catálogo atual**.

```js
{
  id: "luz",
  titulo: "Onde pousar o iluminador",
  html: `<p>Para um toque no alto da face, a redação escolheu o [[loreal-lumi-glotion-medium|Lumi Glotion no tom Medium]]. Começa com uma pequena quantidade e esbate a borda.</p>`,
  produto: "loreal-lumi-glotion-medium"
}
```

O gerador cria o link de compra nesse passo e reúne os produtos em **Os produtos deste visual**, pela ordem da primeira menção em `seccoes[].produto`. Cada referência aparece uma vez na lista. O nome leva à ficha da loja e o botão abre o ASIN na Amazon.es. O índice do artigo e o aviso de afiliação têm um atalho para a lista. Um passo puramente técnico pode ficar sem `produto`.

**Se faltar um produto no catálogo**, confirma a variante na página da marca e a oferta comprável na Amazon.es. Confere quem vende e quem envia, segundo as regras do Radar. Adiciona a ficha a `produtos.js` com slug único, ASIN, nome, categoria, função, explicação, `compraSe`, `evitaSe`, factos, vendedor, URL da marca e data. O exemplo completo é `loreal-lumi-glotion-medium`. Se a verificação falhar, deixa o passo técnico ou escolhe uma alternativa verificável.

Se a categoria já existir, usa-a. Para uma categoria nova, consulta `iluminadores` em `CATEGORIAS` no [gerador](scripts/build.js). Define tema, título, plural, apresentação e slug do guia que mostra a seleção. Confirma que o produto tem âncora nesse guia. Uma marca nova também tem de entrar na lista `MARCAS`. O build cria a página de loja e a navegação. O preço fica no destino de compra enquanto não houver uma integração de preços autorizada e datada.

## 5. Gera e verifica a edição local

```powershell
npm test
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

O primeiro comando valida os dados, gera o HTML e verifica o site. O segundo serve a pasta publicada. Abre `http://127.0.0.1:8000/revista/<novo-slug>/`. Termina o servidor com Ctrl+C depois da revisão.

- A 375 px e a 1440 px, confirma título, assinatura, enquadramento da foto, leitura das legendas e ausência de deslocação horizontal.
- Segue o percurso Revista → Estilo das Estrelas → artigo → autora. Confirma que a imagem documental leva à fonte e à licença e que uma demonstração de IA está identificada.
- Usa o atalho **Ver os produtos deste visual**. Confirma nome, tom e função de cada produto. Abre o nome para testar a âncora da loja. Inspeciona o botão para conferir ASIN, `tag=mundodela-21` e `rel="sponsored nofollow noopener noreferrer"`. Confirma a divulgação de afiliação antes do primeiro link comercial. Uma foto de produto pode aparecer só depois da publicação.
- Confirma o canonical, a imagem Open Graph, os dados `BlogPosting` e `BreadcrumbList` e o URL do artigo em `site/sitemap-pages.xml`. O gerador gere a indexação das páginas agregadoras. Não alteres uma regra global para forçar a indexação de um piloto.
- Revê `git status --short` e `git diff --stat`. Inclui os dados, os recursos novos e o HTML gerado que mudou. Os relatórios em `radar/` e os ensaios em `trabalho/` ficam locais.

## 6. Publica e confirma o que a leitora recebe

Com publicação autorizada, segue o [fluxo do projeto](README.md#publicar). Faz commit dos ficheiros desta edição e push para `main`. O GitHub Pages publica o conteúdo de `site/` presente no commit. Editar apenas o JavaScript de dados deixaria o HTML antigo no ar.

```powershell
git rev-parse HEAD
gh run list --workflow publicar.yml --branch main --limit 5 --json databaseId,headSha,status,conclusion
```

Escolhe o run cujo `headSha` corresponde ao commit. Acompanha-o com `gh run watch ID --exit-status`, substituindo `ID` pelo `databaseId`. Se falhar, vê `gh run view ID --log-failed`. Após o sucesso, abre o URL público do artigo e o da loja. Confirma o conteúdo novo, o aviso de afiliação, cada destino de compra e as imagens realmente servidas. Se a API tiver disponibilizado fotografias dos produtos, confirma que cada uma abre a variante certa.

Após publicação, lê no Search Console as consultas e cliques **deste URL**. No GoatCounter, as saídas dos botões da lista surgem em `amazon/article/<slug>/lista-de-compras/<ASIN>`. As encomendas e as comissões aparecem no relatório de Afiliados Amazon. O identificador partilhado mede a conta e não isola as vendas de um único artigo.
