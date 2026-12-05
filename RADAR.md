# O radar: como decidimos o que escrever

O "radar" é a pesquisa de procura que se faz **antes** de criar qualquer guia, produto ou categoria no Mundo Dela. A regra do projeto é simples: **primeiro a procura, depois a página.** Nada se escreve porque "parece boa ideia"; escreve-se porque há gente a procurar e a comprar.

Os relatórios ficam em `radar/`, um ficheiro por pesquisa, com a data no nome (ex.: `radar/2026-12-02-procura-produtos.md`). **Essa pasta não está no GitHub** (`.gitignore`): é trabalho interno. Quem precisar dela pede o zip ao dono do projeto.

---

## As três fontes

Cada candidato a guia é medido em três sítios, sempre para **Portugal** (ignoram-se os resultados do Brasil).

### 1. Sugestões do Google PT: *como* as pessoas procuram
O que o Google sugere enquanto se escreve mostra as palavras exatas e as dúvidas das pessoas. Isso dá o título, o h1 e as perguntas frequentes do guia.

```
https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-PT&gl=pt&q=<pesquisa>
```

Experimenta variações: `<pesquisa> para`, `<pesquisa> como`, `melhor <pesquisa>`, `<pesquisa> + marca`. Exemplo do sérum de vitamina C: "para que serve", "mercadona", "lidl", "la roche posay", "garnier". Daí saíram a secção "Para que serve" e as marcas escolhidas.

### 2. Google Trends PT: *quanto* se procura, comparado
O Trends dá números relativos (0–100). Por isso mede-se sempre **contra uma referência fixa** e escreve-se o valor dela no relatório. No nosso caso, "secador de cabelo" ficou à volta de 46, em 12 meses e em Portugal. Assim, "retinol 134" quer dizer cerca de 3 vezes a procura do secador.

- O período fica escrito (normalmente 12 meses; por dia, para temas sazonais como o Natal).
- Compara as variantes da mesma ideia para escolher a palavra do título. Por exemplo, "creme de olhos" 15 contra "contorno de olhos" 5, e "óleo de cabelo" 10 contra "óleo para cabelo" 4.
- O Trends às vezes recusa pedidos (erro 429). Espera-se e tenta-se outra vez.

### 3. Amazon.es: *quanto* se compra
Pesquisa-se o produto na Amazon.es (em espanhol, porque é assim que o catálogo está) e **somam-se as "compras no mês passado" dos 12 primeiros resultados não patrocinados**. É o melhor sinal de que um guia vai gerar vendas de afiliado.

Na mesma pesquisa anota-se:
- **os mais vendidos** (candidatos às escolhas do guia);
- **quem vende**: só entram produtos **vendidos e enviados pela Amazon**. Vendedores terceiros ficam de fora (risco de contrafação e de stock antigo). A única exceção aprovada é a cosmética coreana: a loja oficial da marca, enviada pela Amazon.

## Como se lê

| Sinal | O que quer dizer |
|---|---|
| Muita procura no Google e muitas compras na Amazon | Guia forte: avançar |
| Pouca procura no Google, muitas compras na Amazon | Guia para quem já está no site (ex.: máscara de cabelo); vale, mas não vai trazer muito tráfego do Google |
| Muita procura no Google, poucas compras ou só vendedores terceiros | Cuidado: pode não haver produtos que possamos recomendar (ex.: cosmética coreana, unhas de gel com lâmpada) |
| Os termos "em ascensão" são nomes de marcas ou de lojas | As pessoas procuram pela marca: o guia deve nomeá-las |
| A procura é de um serviço (ex.: "depilação laser", "unhas de gel") | Não é um guia de produto; fica para o diretório |

## Do radar ao guia

1. **Pesquisar** as três fontes e escrever o relatório em `radar/AAAA-MM-DD-<tema>.md` (tabela da Amazon, valores do Trends com a referência, sugestões do Google).
2. **Mostrar os números ao dono do projeto** e esperar pelo OK. Isto é obrigatório: nenhum guia novo sem esse passo.
3. **Escolher os produtos** entre os mais vendidos que cumprem as regras (Amazon a vender, em stock, factos claros da marca). Os que ficam de fora são anotados no topo do ficheiro do guia, com o motivo.
4. **Escrever o guia** (ver o `README.md` e o `EDITORIAL.md`). No topo de `scripts/data/artigos/<slug>.js` fica um comentário com os números do radar e a data. Assim, quem abrir o ficheiro sabe porque é que o guia existe.
5. **Depois de publicar, vigiar no Search Console:** impressões, posição e as consultas que trazem gente. Uma consulta que aparece muito entre as posições 15 e 25 pode merecer um guia próprio (ex.: "secador leve e potente").

## Regras

- Os números **mudam**: cada relatório leva a data e não se reaproveitam números com mais de alguns meses sem os voltar a ver.
- A procura vem **antes** da página, nunca o contrário.
- Temas de saúde (caspa, queda de cabelo, pele): a procura não chega; o guia tem de remeter para médico ou dermatologista quando é doença.
- O radar não decide sozinho: decide o dono do projeto, com os números à frente.
