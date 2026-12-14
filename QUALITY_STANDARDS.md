# Normas de qualidade

O portão por onde passa qualquer alteração. As regras completas estão nos documentos indicados; aqui fica o que tem de ser verdade antes de dizer «feito».

| Área | Obrigatório | Onde está a regra | Quem verifica |
|---|---|---|---|
| Dados e links | Dados válidos, 0 links partidos, afiliados com `rel` e `tag` | `CLAUDE.md` | `npm test` |
| Linguagem | Sem termos técnicos, sem expressões a evitar, cidades com artigo | `UX_WRITING_GUIDELINES.md` | `npm test` + leitura |
| Artigos | Só factos publicados pela marca; saúde remete para médico | `EDITORIAL.md` | leitura frase a frase |
| Design | Nenhuma mudança visual sem proposta e aprovação explícita; contraste AA; capturas a 360, 390, 768, 1024, 1440 e 1920 px | skill `mundodela-design`, `DESIGN_SYSTEM.md`, `DESIGN_INTELLIGENCE.md` | proprietário, `scripts/cor/contraste.js` |
| Google | URLs, `<title>`, canonical e dados estruturados só mudam com o risco explicado | `CLAUDE.md` | comparação antes/depois |
| Guias em leitura | Iguais byte a byte até à data marcada | `scripts/data/em-leitura.js` | comparação antes/depois |
| Telemóvel | Visto a 375 px e em computador, sem deslocamento lateral | `CLAUDE.md` | browser |
| Formulários | Sucesso, campo em falta, email inválido, recusa e falha de rede, com envio simulado | `UX_WRITING_GUIDELINES.md` | browser |
| Acessibilidade | Lighthouse 100; nunca baixar de 95 | aqui | Lighthouse |
| Desempenho | CLS 0; comparar antes/depois com 3 medições alternadas | aqui | Lighthouse |
| Privacidade | Dado ou serviço novo: entra na página Privacidade na mesma alteração | aqui | leitura |

## Antes de propor trabalho novo

1. Que problema resolve, e qual é a evidência? Sem evidência, é uma hipótese e diz-se que o é.
2. O que muda em visitas, cliques, receita ou confiança, e como se mede?
3. Há uma forma mais simples, ou já existe no projeto?
4. Se tiver risco estrutural, comercial ou de indexação: proposta ao proprietário, não código.

## Antes de dizer «feito»

Correr `npm test`, ver no browser, comparar com a versão anterior, atualizar o `CHANGELOG.md` e dizer o que **não** foi testado. Publicar só com o «sim» do proprietário e confirmar depois no site.
