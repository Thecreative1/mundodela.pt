# Alterações

Só o que foi mesmo implementado, do mais recente para o mais antigo. O porquê de cada decisão está no [`DIARIO.md`](DIARIO.md); antes de 13/12/2026, ver o diário e o histórico do Git.

## 17/12/2026 · Guia da escova alisadora

- **Guia novo:** `revista/melhor-escova-alisadora/` (Sofia Almeida), com 5 escovas vendidas pela Amazon (Rowenta Power Straight CF5820, Cecotec InstantCare Lisse IonTech, Remington Keratin Protect CB7480, ghd Glide+ e Glide+ Max) e a categoria da loja `escovas-alisadoras`. Sem ano no título.
- O guia das escovas de cabelo passa a ligar a este guia quando fala de escovas alisadoras.
- Gerado com `MANTER_DATAS=1`: só mudaram as datas do guia novo, da homepage, de `revista/`, de `loja/` e das páginas de autoras.

## Por publicar · Direção B (ramo local `direcao-b`, para depois de 21/12)

- **Direção B:** a linguagem da revista em todo o site. Fundo liso, cantos retos, filetes em vez de caixas, uma ação cheia por bloco, sem etiquetas nas aberturas (exceto nos perfis).
- **Defeitos:** link da FAQ legível, título dos resultados, títulos dos artigos nas páginas de autora, seis produtos em 3 + 3, rodapé no fundo nas páginas curtas, espaços apertados.
- Sem mudança em títulos, endereços, descrições e dados estruturados (comparadas as 474 páginas).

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
