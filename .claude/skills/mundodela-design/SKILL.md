---
name: mundodela-design
description: Regras visuais, editoriais e de qualidade do Mundo Dela (mundodela.pt). Usar antes de analisar, propor, prototipar ou alterar qualquer coisa que se veja no site (CSS, marcação, cores, letra, espaços, fotografias, navegação, componentes, textos de interface) e ao rever uma alteração visual já aprovada.
---

# Design do Mundo Dela

## Regra que prevalece sobre todas

**Não há autorização para alterar o design, o layout ou a identidade visual sem aprovação explícita do proprietário** (14/12/2026). Inclui cores, tipografia, posição, dimensões, espaçamentos, navegação e composição, mesmo quando a correção parece pequena ou óbvia. Analisar, testar e propor é livre. A decisão final é dele.

Um pedido geral («melhora», «audita», «continua») não é uma aprovação. Aprovar uma proposta não aprova as seguintes nem o que se descobrir pelo caminho. Aprovar uma alteração não é autorizar a publicação, que precisa do seu próprio «sim».

## Antes de implementar: a proposta

1. **Problema**, com captura da página real.
2. **Alteração** pretendida.
3. **Justificação** técnica, estética e comercial.
4. **Benefício** esperado para quem usa o site, dito como hipótese se não houver números.
5. **Protótipo** ou imagem, sempre que possível. Mudança com peso: três alternativas ao lado da atual e uma recomendação franca.
6. **Páginas e componentes** afetados.
7. **Riscos**: guias em leitura, `?v=`, indexação, cliques de afiliado.

Depois, parar e esperar pela resposta. As decisões existentes podem ser questionadas, incluindo as dele, com argumentos.

## Ler conforme a tarefa

- `ART_DIRECTION.md`: direção e sinais de site feito por modelo.
- `DESIGN_SYSTEM.md`: o que está em vigor e o que é só proposta.
- `DESIGN_INTELLIGENCE.md`: cor e contraste.
- `UX_WRITING_GUIDELINES.md` e `EDITORIAL.md`: qualquer texto.
- `radar/VISUAL_AUDIT.md` (só neste computador): problemas conhecidos e estado.

## Protótipos

- Nunca em `site/`. CSS de experiência em `trabalho/visual/`, aplicado por cima da página só nas capturas (`prototipos.js`).
- `trabalho/visual/capturar.js <endereço> <pasta> [páginas]`: capturas, medidas e axe a 360, 390, 768, 1024, 1440 e 1920 px, com a contagem de visitas bloqueada.
- **Ver as imagens.** O axe não apanha texto da mesma cor do fundo, sobreposições nem mau gosto.
- Fotografias de produto só aparecem no site publicado. Nunca as guardar no Git.
- Antes de declarar um defeito, confirmar com deslocação real numa janela normal: capturas de página inteira mostram vazia a lista de salões.

## Depois de aprovado

1. Fazer só o que foi aprovado, na fonte (`scripts/`, CSS em `site/`), nunca no HTML gerado.
2. Usar variáveis existentes. Não criar tamanhos, cantos, sombras, cores ou pontos de quebra.
3. Respeitar `scripts/data/em-leitura.js`.
4. Capturas antes e depois nas 6 larguras; sem deslocamento lateral; axe sem falhas; teclado; estados de erro, vazio e aberto.
5. `npm test`, `CHANGELOG.md` e o portão do `QUALITY_STANDARDS.md`. Publicar só com «sim».
