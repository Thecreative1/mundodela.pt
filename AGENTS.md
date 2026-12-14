# Como trabalhar no Mundo Dela

Site estático (mundodela.pt) para mulheres: revista de beleza, loja com links de afiliado da Amazon.es e diretório de cabeleireiros. Este ficheiro é só o ponto de partida; as regras estão nos documentos abaixo.

## Ler antes de começar

- [README.md](README.md): como o projeto funciona, comandos, como publicar e armadilhas.
- [CLAUDE.md](CLAUDE.md): decisões do proprietário, regras e estado. O que está a negrito com data não se desfaz sem lhe perguntar.
- [EDITORIAL.md](EDITORIAL.md): obrigatório antes de escrever ou rever qualquer texto.
- [UX_WRITING_GUIDELINES.md](UX_WRITING_GUIDELINES.md): obrigatório antes de escrever ou mudar qualquer texto do site (botões, formulários, mensagens, títulos, nomes de terras).
- [QUALITY_STANDARDS.md](QUALITY_STANDARDS.md) e [LESSONS_LEARNED.md](LESSONS_LEARNED.md): o que tem de ser verdade antes de dizer «feito» e os erros a não repetir.
- [PRODUCT.md](PRODUCT.md): público, tom e identidade visual.
- [RADAR.md](RADAR.md): como se mede a procura antes de um guia novo.
- [ESTILO-DAS-ESTRELAS.md](ESTILO-DAS-ESTRELAS.md): regras da rubrica com o mesmo nome.

## Regras que não se dispensam

- **Nenhuma alteração de design, layout ou identidade visual sem aprovação explícita do proprietário (14/12/2026),** nem sequer pequena. Investigar e propor é livre: problema com capturas, alteração, justificação, benefício, protótipo, páginas afetadas e riscos; depois, esperar. Regras completas na skill `.claude/skills/mundodela-design/SKILL.md`, no [ART_DIRECTION.md](ART_DIRECTION.md) e no [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- Português europeu, por tu. Nada de tecnologias, fornecedores ou mecanismos internos nos textos públicos. «No Porto», «na Guarda», nunca «em Porto».
- Publicar é fazer push para `main` e só acontece com autorização explícita do proprietário. Até lá, as alterações ficam preparadas localmente.
- Os dados vivem em `scripts/data/`; muda-se a fonte e corre-se o build (`node scripts/build.js`), nunca o HTML em `site/` à mão. Antes de terminar: `node scripts/validar-dados.js` e `npm test` sem erros.
- Os ficheiros misturam CRLF e LF: não converter fins de linha (mudam o `?v=` de todas as páginas).
- Só factos publicados pelas marcas; nada de "testámos", preços, estrelas ou superlativos sem fonte.
- O repositório é público. Segredos, números de comissão, dados das contas e documentos de negócio não entram no Git: ficam em `radar/` e `trabalho/`, que o `.gitignore` deixa de fora.
- Nunca tocar no repositório do OndeCortar nem ligar os dois sites.
