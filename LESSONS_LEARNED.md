# Lições aprendidas

Erros que já custaram tempo ou confiança, e o que os impede de voltar. Uma lição só entra com uma medida concreta.

| Erro | O que aconteceu | O que o evita |
|---|---|---|
| Compor frases com dados sem pensar na gramática | «cabeleireiro em Porto» em 54 títulos no Google, visto pelo proprietário (13/12) | Campo `em` de cada cidade; `check.js` |
| Escrever para quem programa | Formulários a falar do fornecedor e de «fichas» (13/12) | `UX_WRITING_GUIDELINES.md`; `check.js` |
| Abrir exceções largas demais numa verificação | A Privacidade ficou de fora da verificação de linguagem e continuou a dizer «ficha» (13/12) | Exceção por regra, nunca por página inteira |
| Confiar numa só medição | Um atraso de 2,4 s que, repetido, não existia (13/12) | 3 medições alternadas |
| Tomar «aceite» por «entregue» | O pedido de teste foi aceite e caiu no Spam (13/12) | Ver o Spam do formulário |
| Publicar um contacto que não existe | Email inexistente em 129 ficheiros (01/12) | `EMAIL_ATIVO`; `check.js` |
| Verificar uma capa numa só página | Capas cortadas noutros cortes (08/12) | `FOCO_CAPA`; ver as 6 a 8 páginas |
| Dar por certo o stock da Amazon | Produtos esgotados ou de revendedores nos guias (08/12) | Verificação do catálogo às segundas |
| Frases que soam bem | Superlativos e benefícios sem fonte (05 a 08/12) | Reler cada frase contra a ficha da marca |
| Corrigir pelo relatório de uma ferramenta | Alertas externos que eram de propósito | Confirmar no site publicado antes de mexer |
| Fins de linha trocados | Página diferente no GitHub e neste computador (10/12) | Nunca `\r\n` nos dados; não converter ficheiros |
| Horários do GitHub pouco fiáveis | 21 horas sem publicar (05/12) | Tentativa de hora a hora com decisão |
| Ler horários em semana de feriado | O Google Maps mostra a semana corrente, com a véspera e o feriado alterados (08/12 e 30/12) | Só aceitar se quinta e sexta forem iguais aos outros dias; o resto fica sem horário e relê-se depois |
| Tomar qualquer «cabeleireiro» por salão de mulheres | Uma barbearia integrada por ter a categoria certa no Maps (30/12, antes de publicar) | Ver `male`, `female` e `hairdresser` no OpenStreetMap (`trabalho/osm-antigos.js`) |
| Testar só a 375 e a 1440 px | Página de autora com 12 800 px nos tablets e âncoras tapadas pelo cabeçalho (30/12) | Testes de `trabalho/movel/`: 13 larguras, gestos e todas as âncoras |
| Listas que crescem com os dados | A lista de cidades no fim dos guias ganhou 500 px no telemóvel com o diretório maior (30/12) | Medir a altura dos blocos feitos de dados depois de cada alargamento |
| Confiar no código postal do Google Maps | 25 fichas publicadas com o código da rua ao lado (corrigidas a 30/12) | Conferir a rua numa lista de códigos postais e a distância no mapa |
| Aceitar um salão só pela categoria | Um «Salão de cabeleireiro» onde uma cliente escreve que não fazem cortes femininos (30/12, antes de publicar) | Ler as críticas quando o nome não esclarece |
| Mudar `modificado` num guia sem `confirmado` | O guia do verniz gel passou a dizer «confirmado a 30 de dezembro» sem ninguém ter visto o stock (30/12, apanhado antes de publicar) | Correr `titulos-amazon.yml` com as escolhas do guia antes de mudar a data |
| Recomendar cosméticos sem ver a lei | O guia do retinol aconselhava 1%, acima do limite da UE (corrigido a 30/12) | Ver o limite europeu do ingrediente antes de o recomendar |
| Confiar em `scroll-margin` nos formulários | No Safari, o campo em falta continuava debaixo do cabeçalho (30/12) | Testar o envio vazio no motor do Safari |
| Afirmar sem contar | Foi dito ao utilizador que a homepage ligava às 84 cidades, e os nomes eram só sugestões da pesquisa (30/12) | Contar as ligações no HTML gerado antes de o dizer |
| Propor uma correção técnica sem a testar | O relatório da auditoria dava como solução uma linha de CSS que não resolve no Safari (30/12) | Experimentar primeiro; no relatório, separar «testado» de «hipótese» |
