# Sistema de design

Como o site é construído visualmente. Medido a 14/12/2026 em 16 tipos de página e 6 larguras. As regras de cor estão no [`DESIGN_INTELLIGENCE.md`](DESIGN_INTELLIGENCE.md), a direção artística no [`ART_DIRECTION.md`](ART_DIRECTION.md).

**Regra do proprietário (14/12/2026):** nada do que é visual muda sem a aprovação explícita dele. O que está marcado «proposto» **não está em vigor** e não se aplica por iniciativa própria.

## 1. Em vigor

### Cores (variáveis no `:root` de `site/mulher.css`)

| Papel | Variável | Valor |
|---|---|---|
| Fundo | `--bg-main` | `#f6ece6` |
| Superfície | `--bg-surface` | `#fdf8f5` |
| Fundo suave | `--bg-soft` | `#efdfd6` |
| Texto | `--text-main`, `--ink-strong` | `#231815`, `#2a1c18` |
| Texto secundário | `--text-secondary`, `--muted-soft` | `#5a4640`, `#776059` |
| Ação | `--green-primary` (nome herdado: é o pau-rosa), `--green-hover` | `#8e3f43`, `#74303a` |
| Destaque | `--gold-main`, `--gold-soft`, `--gold-border` | `#8a5a1f`, `#c79853`, `#dcbf94` |
| Linhas | `--border-soft`, `--border-strong` | `#dcc5bb`, `#b98a74` |
| Cabeçalho, rodapé, aberturas | `--plum` | `#3a2227` |
| Estado aberto ou certo | `--sage` | `#3f6a4b` |

### Letra

- **Playfair Display:** títulos, entradas de artigo, nomes de salões e produtos.
- **Plus Jakarta Sans:** corpo, botões, campos, dados.
- Alojadas no site. Não se acrescenta uma terceira família.

### Grelha e larguras

- Largura máxima: `--container`, `min(1220px, 100% - 32px)`. Margens de 16 px no telemóvel.
- Texto corrido: 780 px (páginas de texto) ou a coluna da revista. O alvo são 60 a 75 caracteres por linha.
- Pontos de quebra mais usados: 560, 760, 860 e 1100 px. Não criar novos.

### Componentes

| Componente | Classe | Estilos em |
|---|---|---|
| Botões | `.btn`, `.btn-primary`, `.btn-secondary` | `commerce.css`, `mulher.css` |
| Filtros e atalhos | `.m-chip`, `.m-home-chip` | `mulher.css` |
| Abertura de página | `.m-pagehead`, `.m-home-hero`, `.m-shop-hero` | `mulher.css` |
| Produto | `.m-bq` | `mulher.css` |
| Artigo em lista | `.m-story`, `.m-card--article` | `mulher.css` |
| Salão | `.m-salon` | `mulher.css` |
| Mapa | `.m-mapcard`, `.m-mappin` | `mapa-diretorio.css` |
| Formulário | `.m-form` | `mulher.css` |
| Revista | prefixo `rv-` | `revista.css` |

### Forma (direção B, aprovada a 14/12/2026; entra no site depois da leitura de 21/12)

| | Regra |
|---|---|
| Cantos | 0 em fotografias, mapas e blocos (`--radius-lg`, `--radius-md`); 2 px em botões, campos e filtros (`--radius-ui`); círculo só em monogramas e marcadores |
| Sombra | Nenhuma na página; só no que flutua (menu, sugestões, cartão e controlos do mapa) |
| Fundo | Liso, `--bg-surface`. Sem degradês; a exceção é o escurecido por trás dos nomes nas fotografias de categoria |
| Separação | Filete de 1 px (`--border-soft`); filete escuro (`--rule`) no início de um bloco |
| Ação | Uma cheia por bloco; as outras são links sublinhados (`.m-chip--ghost`) |
| Etiquetas | Nas aberturas, só no perfil do salão, onde diz a cidade. Nas secções, em minúsculas |

### Estados

- Foco: anel visível de 2 ou 3 px em todos os elementos (confirmado com o teclado em 6 páginas).
- Ao passar o rato: cor ou sublinhado. Movimento só curto, e nenhum com `prefers-reduced-motion`.
- Erro, vazio e sucesso: texto junto ao sítio da ação (`UX_WRITING_GUIDELINES.md`).
- Alvos de toque: 24 px no mínimo (WCAG 2.2); 44 px nas ações principais.

## 2. O que se mediu antes da direção B

| | Valores diferentes no CSS |
|---|---|
| Tamanhos de letra | 141 (muitos a 0,01 rem uns dos outros) |
| Cantos arredondados | 26 |
| Sombras | 98 |
| Degradês | 115 |
| Cores escritas à mão | 110 |

Grande parte vem do `commerce.css`, herdado a 27/11, com componentes que este site já não usa. Uma página mostra 7 a 42 tamanhos de letra. **Não acrescentar valores a estas listas:** usar uma variável ou um valor já existente no mesmo componente.

## 3. Proposto (por aprovar)

Escalas para onde convergir em trabalhos futuros:

| | Escala |
|---|---|
| Letra (rem) | 0,8 · 0,88 · 0,95 · 1,06 · 1,22 · 1,6 · 2,1 · 2,8 · 3,6 |
| Espaço (px) | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 |

A migração faz-se componente a componente, nunca com uma substituição geral, e o CSS herdado só se apaga depois de confirmar página a página que não é usado.
