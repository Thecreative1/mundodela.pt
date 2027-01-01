# Linguagem e UX Writing do Mundo Dela

Regras permanentes para **todo o texto que uma pessoa lê no site**: páginas, artigos, botões, formulários, mensagens, menus, rodapé, mapa, títulos e descrições para o Google, texto alternativo e etiquetas para leitores de ecrã. Definidas pelo proprietário a 13/12/2026. Leitura obrigatória antes de escrever ou mudar qualquer texto de interface. O tom dos artigos está no [`EDITORIAL.md`](EDITORIAL.md).

**O teste de cada frase:** parece escrita por uma publicação de beleza profissional, madura e elegante, ou por quem programou a página? Se for a segunda, reescreve.

## As regras

1. **Nada de bastidores.** Nunca mencionar tecnologias, fornecedores técnicos, APIs, formatos ou mecanismos internos. A pessoa quer saber o que acontece com o seu pedido, não por onde passa.
2. **Português europeu, natural e por tu.** Sem traduções literais, frases robóticas nem brasileirismos. Textos legais em registo neutro.
3. **Do ponto de vista de quem lê.** Dizer o que a pessoa ganha, o que tem de fazer ou o que vem a seguir; não como organizamos os dados.
4. **Só confirmar o que aconteceu.** A mensagem de sucesso aparece depois de o envio ser aceite, nunca antes. Receber um pedido não é publicar o salão.
5. **Frases completas e sem ambiguidade.** «Recebemos o salão» não quer dizer nada; «Recebemos o teu pedido de registo» quer.
6. **Uma só voz.** As mesmas palavras para as mesmas coisas em todo o site (ver o glossário).

## Antes e depois

| Não | Sim |
|---|---|
| O pedido é enviado pelo Formspree. | Usamos o teu email apenas para te responder: nunca é publicado. |
| Recebemos o salão. | Recebemos o teu pedido de registo. Vamos validar as informações e entraremos em contacto contigo por email. |
| Enviar o salão | Submeter pedido de registo |
| Não deu para enviar. | Não foi possível submeter o teu pedido. Verifica a tua ligação à Internet e tenta novamente. O que escreveste continua aqui. |
| Erro 404 · Esta página não existe | Página não encontrada · Não encontrámos esta página |
| Ver ficha | Ver salão |
| É grátis. | O registo é gratuito. |
| Um ponto quer dizer que a marca o indica na ficha | Assinalamos os usos indicados pela marca (no telemóvel, a tabela mostra etiquetas, sem pontos nem colunas) |
| Compressão JPEG e versão reduzida para telemóvel. | Fotografia redimensionada. |
| cabeleireiro em Porto | cabeleireiro no Porto |

## Nomes de terras: «no Porto», «na Guarda», «em Braga»

Pedido do proprietário a 13/12, depois de ver «cabeleireiro em Porto» no Google. O erro vinha de juntar «em» ao nome da cidade no código.

- **Nunca escrever «em», «de» ou «por» colado a um nome de cidade que vem dos dados.** A forma certa está no campo `em` de cada cidade (`CIDADES`, em `scripts/lib/diretorio.js`): usar `${cid.em}`.
- **Levam artigo:** no Porto, no Funchal, no Fundão, na Guarda, na Covilhã, na Horta, na Figueira da Foz, na Ribeira Brava, nas Caldas da Rainha, na Maia, na Trofa, no Montijo, no Marco de Canaveses, na Póvoa de Lanhoso. Também, se entrarem: na Amadora, no Barreiro, no Seixal, no Entroncamento, na Nazaré, na Marinha Grande, na Póvoa de Varzim.
- **Não levam:** em Lisboa, em Braga, em Coimbra, em Aveiro, em Faro, em Viseu e a maioria das outras.
- **Regiões:** no Norte, no Centro, no Algarve, no Alentejo, na Madeira, nos Açores.
- O artigo acompanha todas as preposições: do Porto, ao Porto, pelo Porto; da Guarda, à Guarda, pela Guarda.
- **Cidade nova:** preencher o campo `em` e confirmar o uso corrente na terra. O `npm test` falha se faltar.

## Glossário

| Usar | Em vez de |
|---|---|
| página do salão | ficha, registo, entrada |
| pedido de registo, registar um salão | enviar, juntar ou adicionar ao formulário. «Adiciona o teu salão» mantém-se como convite e nome da página |
| validamos as informações | processamos os dados |
| informação confirmada a 5 de dezembro | ficha validada |
| o teu dispositivo | browser, navegador |
| gratuito | grátis (nos convites e formulários) |
| características, ficha técnica (de um produto) | dados, campos |
| séruns, reveem | sérums, revêem |

## Formulários

- **Etiqueta** de cada campo em palavras simples; os opcionais dizem «(opcional)».
- **Botão:** verbo e o que acontece («Submeter pedido de registo», «Enviar mensagem»). Nunca «OK» nem «Submeter» sozinho.
- **Campo em falta ou errado:** dizer qual e como corrigir, com o formato esperado («Confirma o código postal: deve ter o formato 0000-000.»). Nunca a mensagem automática do sistema.
- **A enviar:** «A enviar…», com o botão desligado para não haver envios repetidos.
- **Sucesso:** o que recebemos, o que fazemos a seguir e por onde respondemos.
- **Falha:** o que não aconteceu, o que fazer e que o texto escrito continua lá. Sem códigos, sem culpar a pessoa, sem «ocorreu um erro».
- **Privacidade, junto ao botão:** para que servem os dados e o link para a página Privacidade.

Os dois formulários usam o mesmo script, `site/formulario.js`; os textos estão no HTML (`data-falta`, `data-invalido`, `data-enviada`, `data-falhou`), que o `scripts/build.js` gera. A pessoa nunca sai do site. O captcha do serviço de envio tem de ficar desligado, porque com ele o envio é recusado. Um envio aceite pode ainda cair no separador Spam do serviço: convém vê-lo quando se leem os pedidos.

## Estados vazios e localização

Dizer o que não encontrámos e dar um próximo passo: «Não encontrámos salões com essa pesquisa. Experimenta outra cidade, zona ou nome.» Se a localização for recusada, oferecer logo a pesquisa por cidade, sem insistir.

## Exceções

- **Privacidade:** a lei obriga a dizer quem trata os dados, por isso nomeia os fornecedores, sempre com a finalidade em palavras simples.
- **Atribuições obrigatórias:** «contribuidores do OpenStreetMap (ODbL)» e Esri nos mapas, créditos das fotografias, e a frase «Como Afiliado da Amazon, recebemos por compras qualificadas.»
- **Termos que a leitora conhece e usa:** Instagram, Facebook, Google Maps, Amazon.es, email, cookies.
- **Guias em leitura** (`scripts/data/em-leitura.js`): não mudam enquanto se mede o resultado e cumprem estas regras assim que saem da lista. Vazia desde 01/01/2027.

## Antes de publicar

1. Ler em voz alta. Alguém diria isto?
2. A frase fala da pessoa ou do nosso sistema?
3. A confirmação só diz o que já aconteceu?
4. Os nomes de terras têm o artigo certo?
5. Se é um formulário: testar sucesso, campo em falta, email inválido e falha de rede, em telemóvel e em computador, **com o envio intercetado** (um envio real só com o OK do proprietário).
6. Título, descrição ou endereço de uma página já no Google: explicar o risco ao proprietário antes.
7. `npm test` sem erros. O `scripts/check.js` procura termos técnicos, expressões a evitar e cidades sem artigo em todas as páginas; um termo novo que apareça entra nas listas `TECNICO` ou `BANIDO`. Não apanha tudo: a leitura continua a ser precisa.
