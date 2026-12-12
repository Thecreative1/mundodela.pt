# Inteligência de cor: princípios e regras

Aprovado pelo utilizador a 12/12/2026. Ler antes de qualquer mudança visual. A identidade está no `PRODUCT.md`; as variáveis de cor em uso, no `:root` de `site/mulher.css`.

## 1. O que vem primeiro

1. **A marca existente fica.** Só se muda a identidade com pedido explícito do dono.
2. **Nada muda sem consulta.** Qualquer alteração de cor visível é mostrada antes, em capturas das páginas reais.
3. **Mudança com peso = três alternativas** ao lado da versão atual, com uma recomendação franca. «Ficar como está» é sempre uma resposta possível.
4. A cor serve para ler, confiar e agir. Se não ajuda numa destas três coisas, não entra.

## 2. Como se escolhe uma paleta

1. Escrever numa frase a marca, o público e o que a página tem de conseguir.
2. Procurar no dicionário de Sanzo Wada (`scripts/cor/wada-colors.json`: 159 cores, 348 combinações; `node scripts/cor/contraste.js --perto "#8e3f43"`) as combinações mais próximas da marca. Não inventar paletas de raiz.
3. Dar um papel a cada cor, uma só função por cor:
   - **fundo** e **superfície**: os tons mais claros e calmos;
   - **texto**: quase preto, no tom da marca, nunca preto puro;
   - **ação** (botões e links): uma única cor, reservada ao que se pode clicar;
   - **destaque**: etiquetas curtas e linhas;
   - **estado** (aberto, certo): um verde só.
4. As cores do livro foram feitas para impressão. Podem ser escurecidas ou suavizadas para ecrã, mantendo o tom, e diz-se sempre quais são exatas e quais são derivadas.
5. Escrever a proposta num JSON com as variáveis a trocar (fundos, texto, ação, destaque, linhas), correr `node scripts/cor/contraste.js proposta.json` e ver a paleta nas páginas reais, no computador e no telemóvel.

## 3. Contraste (WCAG AA)

- Texto normal: 4,5:1 ou mais. Texto grande (24 px, ou 18,66 px a negrito): 3:1.
- Limites de campos e botões, ícones com significado e anel de foco: 3:1.
- A cor nunca é o único sinal: um estado tem sempre texto ou ícone.
- Os pares obrigatórios estão em `scripts/cor/contraste.js`; a validação falha abaixo de 4,5:1.

## 4. O que não se faz

- Degradês roxos ou azuis, brilhos, vidro fosco e sombras coloridas para enfeitar.
- Mais do que uma cor de ação na mesma página.
- Cor nova escrita à mão no CSS quando já existe uma variável para esse papel.
- Branco puro ou cinza frio ao lado do creme da marca.
- Grelhas de cartões iguais com ícones só para encher.

## 5. Aplicação ao Mundo Dela

Marca: revista de beleza, loja e diretório para mulheres; elegante, quente, de confiança.

| Papel | Cor | Wada mais próximo |
|---|---|---|
| Ação | pau-rosa `#8E3F43` | Pale Burnt Lake `#802626` (comb. 217) |
| Destaque | champanhe `#D8B77E` | Ochraceous Salmon `#D8A37B` (comb. 217) |
| Estado | salva `#3F6A4B` | Diamine Green `#1A7444` (comb. 217) |
| Cabeçalho e rodapé | ameixa `#3A2227` | sem equivalente próximo no livro |
| Fundo | creme `#F6ECE6` | sem equivalente próximo no livro |

**Decisão de 12/12/2026: ficam as cores atuais.** O utilizador viu-as ao lado de três alternativas (Verniz, comb. 217; Camafeu, comb. 165; Amor-perfeito, comb. 273). Não propor outra paleta sem pedido dele.

A paleta atual foi escolhida em novembro, antes deste estudo. A combinação 217 é uma semelhança encontrada depois, não a origem dela.

## 6. Fontes e licenças (vistas a 12/12/2026)

| Fonte | Licença | Uso |
|---|---|---|
| `mattdesl/dictionary-of-colour-combinations` (commit `c142bd0`) | MIT, © 2020 Matt DesLauriers | **Guardada** em `scripts/cor/`: `wada-colors.json`, com `wada-LICENSE.md` ao lado (obrigatório) |
| `vtmade/dictionary-of-colour` | MIT, cópia da anterior | Ficheiro de cores igual byte a byte; não se guarda duas vezes |
| `colorcombinations.org` | CC BY 4.0 nos conteúdos próprios | Só consulta; citar se alguma vez se usar |
| `senriquez151/wada-sanzo-palettes` | **Sem licença** | Não se importa nada (nem dados, nem a skill) |
| `wada.ink` | Sem licença aberta encontrada; o `robots.txt` só aceita uso como referência e bloqueia robôs de IA | Não se recolhe nada; só para ver à mão |
