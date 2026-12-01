# PISTA SECRETA — VISUAL IDENTITY & UI AUDIT

**Auditoria de identidade visual e interface**

**Data:** 1 de dezembro de 2026 · **Escopo:** código em `artifacts/pista-secreta`, preview local e resposta HTTP do site publicado.
**Alterações no produto:** nenhuma. O único arquivo de projeto criado é este relatório; a apresentação também registrou o arquivo na biblioteca do workspace.

## Escopo, evidências e limites

O briefing pediu uma avaliação, não uma implementação. Os valores técnicos abaixo vêm do código; as observações visuais vêm de capturas do preview do workspace.

Capturas consultadas:

- Landing: 1440 × 1000 (página completa), 1024 × 768, 768 × 1024, 390 × 844 e 320 × 740.
- Investigação de Odete: 1440 × 900 e 390 × 844.
- Personalizados: 1440 × 1000 e 390 × 844.
- Entrar: 390 × 844.
- Upsell e upsell2: 1440 × 900 e 390 × 844.

O site publicado `https://pista-secreta.replit.app/` respondeu HTTP 200 em `/`, `/investigacao/caso-odete`, `/personalizados`, `/upsell` e `/upsell2`. A resposta HTML inicial da raiz tem `lang="pt-BR"`, título “Pista Secreta” e a descrição esperada. **Não foi feita captura visual do domínio publicado**; as imagens observadas são do preview local e podem divergir do deploy.

O primeiro carregamento das capturas mostra o painel de consentimento de analytics. Não foram executadas navegação completa por teclado, testes automatizados WCAG, teste de leitores de tela nem interações autenticadas. A avaliação de acessibilidade é preliminar. `typecheck` e `build` não foram executados: não houve alteração no código do app e eles não fazem parte do escopo visual solicitado.

## 1. Resumo da identidade visual atual

A identidade principal usa um repertório de investigação noir: fundos ameixa quase pretos, violeta, marfim/dourado, texturas de grão e fumaça, carimbos vermelhos, imagens de dossiês e rótulos monoespaçados. A linguagem transmite mistério, arquivo confidencial e suspense; a landing combina isso com uma apresentação editorial e comercial.

Há três superfícies visuais relacionadas, mas não idênticas:

1. **Landing e personalizados:** fundo ameixa, marfim, violeta, Playfair Display e rótulos de datilografia.
2. **Investigação digital:** moldura de celular, fundo quase preto, texturas discretas e cores de destaque específicas por aplicativo.
3. **Upsell:** direção de arte própria de arquivo impresso, fundo verde-preto, papel kraft, vermelho-selo, dourado, Fraunces e Work Sans.

A investigação preserva a marca, mas altera deliberadamente a escala e a paleta. A página de upsell é a ruptura visual mais evidente. Outras diferenças objetivas: favicon laranja que não acompanha a paleta, arquivo de imagem chamado `.jpg` cujo conteúdo é PNG, fontes carregadas mas aparentemente não usadas e estados de newsletter presentes no código sem formulário visível na landing.

## 2. Paleta de cores

Os HEX/RGB dos tokens principais foram convertidos dos HSL declarados em `src/index.css`. Os valores de contraste abaixo usam cores sólidas, sem opacidade; não representam todos os estados de hover ou composições com overlays.

| Token / cor | HSL declarado | HEX / RGB | Função e importância |
|---|---:|---|---|
| Fundo `background` | `263 55% 12%` | <span style="display:inline-block;width:1em;height:1em;background:#1b0e2f;border:1px solid #999"></span> `#1B0E2F` · `27, 14, 47` | Fundo principal da landing, formulários e caixas. Cor dominante. |
| Texto principal `foreground` | `54 100% 90%` | <span style="display:inline-block;width:1em;height:1em;background:#fffacc;border:1px solid #999"></span> `#FFFACC` · `255, 250, 204` | Marfim para títulos e texto de alto destaque; também token `primary`. |
| Cartões `card` | `265 60% 16%` | <span style="display:inline-block;width:1em;height:1em;background:#251041;border:1px solid #999"></span> `#251041` · `37, 16, 65` | Superfície de cards, popovers e diálogos. |
| Bordas `border` | `263 30% 25%` | <span style="display:inline-block;width:1em;height:1em;background:#3b2d53;border:1px solid #999"></span> `#3B2D53` · `59, 45, 83` | Contornos de baixo contraste e separadores. |
| Violeta `secondary` / `accent` | `271 62% 47%` | <span style="display:inline-block;width:1em;height:1em;background:#7a2ec2;border:1px solid #999"></span> `#7A2EC2` · `122, 46, 194` | Destaque, glow, progresso, links e foco. |
| Dourado dessaturado `muted` | `47 43% 63%` | <span style="display:inline-block;width:1em;height:1em;background:#c9b878;border:1px solid #999"></span> `#C9B878` · `201, 184, 120` | Texto secundário, descrições e legendas. |
| Erro `destructive` | `0 62.8% 30.6%` | <span style="display:inline-block;width:1em;height:1em;background:#7f1d1d;border:1px solid #999"></span> `#7F1D1D` · `127, 29, 29` | Erros e estados destrutivos da paleta semântica. |

### Cores específicas das superfícies

| Área | Cores confirmadas no código | Aplicação |
|---|---|---|
| Investigação (`investigacao.css`) | `#0A0711`, `#060409`, `#150E22`, `#1D1430`, `#F3ECDC`, `#9C8FB4`, `#8A7EA3`, `#FFFACD`, `#E06A6A` | Fundo profundo, superfícies, texto, texto secundário e erro. Linhas em marfim com `rgba(..., .09/.18)`. |
| Aplicativos internos | Mensagens `#7FD1A8`; PicLike `#E2A0FF`; Match `#FF8E9E`; Fotos `#FFE9A8`; Localização `#8FB8FF`; NOVA `#B7F0E2`; Notas `#FFFACD`; TabuLive `#A8E6A1`; Chamadas `#9BE7A6`; Meu caso `#C7A2FF` | Accent por app, também aplicado a ícones, cabeçalhos e estados. |
| Preços / atmosfera | `#F87171` (Tailwind `red-400`); `#DC2626` | Preços dos cards e fio/pino investigativo no fundo do hero; vermelho também aparece no selo de evidência. |
| Autenticação Clerk | `#211A2B`, `#D9C994`, `#FFF8E8`, `#D4C9B6`, `#F0D997`, `#FFF3C2`, `#A7E0B3`, `#FFE2DF`, `#17121D`, `#2A2234`, `#C97070`, `#6F2626` | Superfícies, textos, sucesso, alerta e botões dos componentes Clerk. |
| Upsell | `#12130F`, `#191B15`, `#C7B896`, `#E4D9B8`, `#EDE7D6`, `#B9B3A2`, `#7A1F1F`, `#9C3131`, `#39434A`, `#2A302B`, `#A88A4F` | Tokens `ink`, `paper`, `bone`, `blood`, `steel` e `gold` da folha própria. |

O hero também usa overlays com transparência, gradiente escuro, fumaça desfocada e uma linha vermelha de baixa opacidade. Os cards usam fundos brancos entre 2,5% e 7% de opacidade. O tema `:root` e `.dark` repete os mesmos valores principais: não há tema claro visualmente distinto. Os tokens de sombra globais têm alpha `0`; as sombras visíveis vêm de classes utilitárias específicas.

## 3. Tipografia

| Uso | Família efetivamente configurada | Tamanho/ritmo confirmado em componentes | Pesos disponíveis/importados |
|---|---|---|---|
| Hero da landing | Playfair Display (`font-serif`) | 36 px no mobile (`text-4xl`), 48 px a partir de `md`; `leading-tight`, `tracking-tight` | 400, 700 e itálico 400 |
| Título de card | Playfair Display | 20 px (`text-xl`), bold; espaçamento inferior de 8 px | 400 e 700 |
| Botão principal do hero | Playfair Display | 18 px (`text-lg`), bold; padding vertical 16 px | 400 e 700 |
| Descrição do hero / corpo padrão | IM Fell English (`font-sans`, embora seja serifada) | Descrição: 18 px, bold, `line-height: 1.75` (31,5 px); corpo em geral 14–16 px | 400 e itálico 400 |
| Rótulos, metadados e status | Special Elite (`font-mono`) | Com frequência 9–12 px, uppercase, tracking de `0.18em` a `0.3em` | Família carregada no peso padrão 400 |
| Investigação | UI sans do sistema; Playfair Display para display; monospace do sistema para metadados | Display inclui 22 px na moldura desktop e 26 px em telas de erro; vários metadados em 10 px | Usa famílias de sistema; Playfair reaproveitada |
| Upsell | Fraunces para display, Work Sans para corpo, Special Elite para carimbos | Corpo `line-height: 1.6`; paddings de seção com `clamp()` | Fraunces 400/500/600/700; Work Sans 300/400/500/600; Special Elite 400 |

As fontes principais da landing são importadas do Google Fonts por `src/index.css`. `Inter` 400/500/600/700 também é baixada por `index.html`, mas não foi encontrada nas variáveis de fonte ou referências de família ativas do app; aparenta estar sem uso. Classes pedem `font-medium`/`font-semibold` em alguns elementos, embora as famílias principais não carreguem todos esses pesos; o navegador pode sintetizar o peso. O nome `font-sans` para IM Fell English é uma configuração semântica enganosa, pois a fonte renderizada é serifada.

## 4. Componentes e elementos de interface

| Componente | Implementação e aparência observada |
|---|---|
| Cabeçalho da landing | Texto de marca pequeno em Special Elite e seletor de idioma com bandeira. Não há barra de navegação tradicional nem logo gráfico no cabeçalho. |
| Hero | Fundo `hero-bg.png` escurecido e dessaturado, gradiente, ruído, fumaça animada e SVG de fio/pino. Título grande em Playfair, descrição em marfim e botão de alto contraste. |
| Carrossel de produto | 9 slides: 4 fotografias e 5 slides gráficos; quadro de 256 px no mobile e 320 px em `md`; setas de 48 px, legenda e indicadores. |
| Seleção de caso | Modal Radix/shadcn acionado pelo CTA do hero. Exibe cards de seleção. |
| Cards de casos | 6 cards em layout flexível, contorno violeta de baixa opacidade, dificuldade em pontos, estado, imagem, preço, público/tempo e CTA. Preços em vermelho são o destaque fora da paleta violeta/marfim. |
| Público, depoimentos, etapas e kit | Público em duas colunas em telas médias; depoimentos em carrossel; processo em três etapas; sete itens de kit com ícones Lucide. |
| CTA personalizado, Garantias e FAQ | CTA em painel translúcido; bloco de Garantia com selo circular e três benefícios; sete itens de FAQ em acordeão Radix. |
| Consentimento | Painel fixo com título, explicação e três escolhas principais. Nas capturas iniciais ocupa uma parte grande do rodapé da viewport e cobre conteúdo subjacente, especialmente em 320–390 px. Implementado em `components/AnalyticsManager.tsx`. |
| Personalizados | Cabeçalho com voltar e idioma; hero de duas colunas em telas grandes; etapas explicativas; comparação de formatos; formulário de sete etapas, uploads condicionados a login e telas de erro/sucesso. |
| Investigação | Moldura de aparelho, tela de bloqueio, teclado, home do telefone e apps com cores de acento individuais. Navegação interna empilha telas; controles de voltar e bloqueio. |
| Entrar / cadastrar | Componentes Clerk com marca, botão Google, campo de e-mail e tema próprio. |
| Upsell | Página estática longa com barra de caso, selo, linha de evidência lateral, progresso/scroll, oferta, garantia, FAQ e seletor de idioma. Usa uma linguagem gráfica diferente da landing. |

## 5. Layout e espaçamento

- Landing: `max-w-2xl` (42 rem / 672 px), centralizada, com padding horizontal de 24 px; padding vertical de 48 px no mobile e 96 px em `md`. Na captura desktop, o conteúdo principal continua editorial e relativamente estreito em vez de se expandir pela tela.
- Cards da landing: uma coluna até `md` e duas colunas a partir de 768 px; gaps usuais de 12–16 px. Carrossel com `h-64`/`md:h-80`.
- Padrão global Tailwind: unidade de espaçamento `0.25rem` (4 px). Seções principais costumam usar margem inferior de 48 px.
- `--radius: .5rem` (8 px), com escalas próximas para controles e cards. Há exceções: Clerk usa cartões com `rounded-2xl`; moldura do telefone usa raio de 46 px.
- Personalizados: container até `max-w-6xl` (72 rem / 1152 px), padding de 16–24 px; hero em proporção `1.1fr / 0.9fr` a partir de `lg` (1024 px). Cartões de processo/produtos mudam de uma coluna para três em `md`/`lg`.
- Investigação: tela usa a viewport inteira no mobile; a partir de 768 px vira um aparelho de 392 px, altura máxima de 860 px, mínimo de 520 px e raio de 46 px. No desktop, restante da tela fica como palco escuro com identificação da experiência.
- Upsell: `--max-w: 1180px`, paddings responsivos via `clamp()`, colunas viram uma coluna até 820 px; alguns detalhes mudam novamente até 480 px.
- Breakpoints vistos correspondem aos padrões Tailwind usados no código (`sm`, `md`, `lg`); a landing não declara escala customizada de breakpoints.

Existe uma base de espaçamento previsível, mas não um sistema de elevação uniforme: muitos componentes usam valores utilitários específicos, sombras customizadas e opacidades avulsas.

## 6. Responsividade

| Largura observada | Resultado visual |
|---|---|
| 1440 px | Landing completa centralizada, cards em duas colunas e conteúdo inferior legível; personalizados usa hero de duas colunas; aparelho de investigação permanece com largura de telefone. |
| 1024 px | Hero mantém o eixo estreito central; conteúdo não tenta preencher toda a largura. A captura foi apenas da primeira viewport, com o painel de consentimento sobre o carrossel. |
| 768 px | Captura do topo mostra título, descrição e carrossel sem overflow visível; é o breakpoint `md` nas regras Tailwind. O restante da página não foi capturado nesse tamanho. |
| 390 px | Landing e personalizados empilham conteúdo; botão do hero de personalizados vira largura total; investigação ocupa a viewport como aparelho. O painel de consentimento cobre parte da tela inicial. |
| 320 px | O título e controles do topo ainda cabem na captura; o consentimento passa a ocupar quase metade da altura visível. Não foi feita medição programática de `scrollWidth`. |

Não foi visto corte lateral evidente nas capturas. A cobertura do conteúdo pelo consentimento na primeira visita é o problema visual mais claro nas telas estreitas; não equivale a uma falha de layout depois que o painel é fechado. A auditoria não testou cada estado expandido de acordeões, modal, formulário e apps em todas as larguras.

## 7. Imagens e recursos gráficos

### Assets gerais

| Arquivo | Dimensões/formato confirmado | Uso ou observação |
|---|---|---|
| `public/hero-bg.png` | PNG, 1408 × 768 | Fundo do hero, com baixa opacidade e dessaturação. |
| `public/product-1.jpg` | **Conteúdo PNG**, 1200 × 896 | Usado pelo carrossel, apesar da extensão `.jpg`. |
| `public/product-2.jpg` | JPEG, 1170 × 804 | Slide fotográfico. |
| `public/product-3.jpg` | JPEG, 1998 × 868 | Slide fotográfico panorâmico. |
| `public/product-4.jpg` | JPEG, 1024 × 1024 | Slide fotográfico quadrado. |
| `public/slide-*.png` (5 arquivos) | PNG, 2000 × 1414 cada | Planos gráficos para slides de conversas, suspeitos, confissão, investigação em qualquer lugar e teorias. |
| `public/opengraph.jpg` | JPEG, 1280 × 720 | Imagem de compartilhamento presente no projeto; `index.html` não declara `og:image`. |
| `public/logo.svg` | SVG, 360 × 72 | Lupa e lettering marfim/dourado; usado pela aparência do Clerk, não pelo cabeçalho da landing. |
| `public/favicon.svg` | SVG, 180 × 180 | Retângulo arredondado laranja `#FF3C00`; visualmente não acompanha a identidade roxa/marfim. |
| `public/case-1.png`, `case-2.png`, `evidence.png` | PNG, 1280 × 896 / 1408 × 768 | Estão na pasta pública, mas não foram encontrados como referências no código-fonte ativo. |
| `attached_assets/1.png`, `2.png` | PNG, 2000 × 2000 | Imagens dos dois primeiros cards, importadas por `App.tsx`. |
| `attached_assets/caso-dona-odete.jpg` | JPEG, 1344 × 1008 | Imagem do card da Odete, importada por `App.tsx`. |

### Investigação

Há **300 imagens WebP e um MP3** em `public/investigacao`, organizados em quatro diretórios de caso: Odete (81 WebP), Justin Nobaind (78), Peão Envenenado (62), Rasputin (79 WebP + 1 MP3). Isso abrange fotos, imagens de perfil, papéis de parede, cards, imagens do PicLike/Match e mídia de cada caso.

Dimensões representativas verificadas: `caso-odete/wallpaper-floral.webp` 1200 × 2133; `caso-rasputin/card.webp` 663 × 777; `caso-peao-envenenado/card.webp` 1100 × 825; `caso-justin-nobaind/card.webp` 1200 × 900. As telas ajustam enquadramento com `object-cover` e posições customizadas em alguns cards.

Há ainda favicon, logo, um MP3 de caso e mídia estática em `public/upsell`. Os assets são majoritariamente raster; não foi encontrado um sistema de ilustrações vetoriais recorrente além dos SVGs de logo/ícones e grafismos de interface.

## 8. Sistema de design e organização do código

- **Framework de estilo:** Tailwind CSS v4 via `@tailwindcss/vite`; não há `tailwind.config.*` no artefato. `src/index.css` registra tema `@theme inline`, tokens HSL, radius e famílias.
- **Componentes:** biblioteca local em `src/components/ui`, baseada em primitives Radix/shadcn; Lucide React para ícones; Wouter para rotas.
- **Estilos globais:** `src/index.css`; identidade da investigação em `src/investigacao/investigacao.css`, com classes prefixadas `inv-*` e lazy loading separado da landing; quiz em `src/quiz/quiz.css` e `quiz-polish.css`.
- **Superfícies:** landing em `src/App.tsx`; formulário personalizado em `src/pages/PersonalizedPage.tsx`; experiência de casos em `src/investigacao`; upsell estático em `public/upsell`, com geração das variantes no `vite.config.ts`.
- **Tokens formais:** há tokens úteis de cor e raio para a landing. Vários detalhes permanecem inline em classes utilitárias, estilos arbitrários e tokens privados do upsell; não foi localizado um catálogo de componentes ou documentação formal de design system.
- **Metadados:** `src/i18n/metadata.ts` altera `document.title`, descrição e campos Open Graph/Twitter durante a execução. `LanguageProvider` atualiza o atributo `lang` do HTML e guarda o idioma no `localStorage`. `index.html` fornece valores iniciais em pt-BR.
- **Casos:** `src/investigacao/cases/registry.ts` agrega casos; Odete, Rasputin, Peão e Justin têm dados divididos em módulos por tipo de conteúdo. Apps compartilhados ficam em `src/investigacao/apps`.
- **Newsletter:** `App.tsx` mantém estado e validação/eventos de inscrição, mas não foi encontrado formulário visível ligado a `handleSignup` nas capturas nem no JSX pesquisado; o trecho parece não estar conectado à interface atual.

## 9. Acessibilidade e consistência visual

### Pontos positivos observados

- Cores sólidas principais têm alto contraste calculado a partir dos tokens: `#FFFACC` sobre `#1B0E2F` ≈ **17,2:1**; `#C9B878` sobre o fundo ≈ **9,2:1**; `#F87171` sobre o fundo ≈ **6,6:1**. O texto marfim sobre card `#251041` ≈ **16,1:1**.
- Botões e campos importantes têm estados `focus-visible`; diversas setas, controles de foto e seletor de idioma têm rótulos ARIA.
- Imagens de cards usam texto alternativo localizado; imagens decorativas dos slides são marcadas como decorativas.
- Há regras de movimento reduzido para fumaça, barra de depoimento, quiz, animações do dispositivo e upsell.

### Problemas e inconsistências confirmados

| Tipo | Achado |
|---|---|
| Técnico / acessibilidade | `index.html` define `maximum-scale=1`, impedindo zoom manual por pinça em navegadores móveis. |
| Legibilidade | Rótulos de 9–10 px, especialmente em Special Elite e com opacidade reduzida, são difíceis de ler para alguns usuários. |
| Inicial / interação | O painel fixo de consentimento cobre conteúdo da landing e do formulário em 320–390 px durante a primeira visita. |
| Formulário | A captura de `/sign-in` gerou aviso do navegador de que um campo de entrada não tem atributo `autocomplete` apropriado para senha. O controle vem do Clerk. |
| Identidade | Favicon laranja `#FF3C00` contrasta com o violeta/marfim da marca; o logo SVG usa outra paleta mais alinhada, mas não aparece na landing. |
| Identidade | Upsell troca violeta/marfim por verde-preto, kraft, vermelho-selo e fontes diferentes; é uma art direction separada. |
| Tipografia | `font-sans` aponta para IM Fell English, que é serifada; Inter está importada no HTML, mas não foi encontrada em uso ativo. |
| Arquivos | `product-1.jpg` tem conteúdo PNG; `case-1.png`, `case-2.png` e `evidence.png` não têm referência ativa localizada no source. |
| Navegação comercial | Os CTAs dos cards usam o texto “Começar Investigação”, mas o destino no código é o checkout externo da Kiwify; o preço aparece no card imediatamente antes. A navegação de compra não foi completada nesta auditoria. |

Esses cálculos avaliam cores opacas e não incluem combinações com `/opacity`, fotos, overlays ou texto sobre imagens. Não foi emitida certificação WCAG nem executada análise automática.

## 10. Estrutura das páginas e rotas

| Rota | Página / conteúdo | Evidência e particularidade |
|---|---|---|
| `/` | Landing de vendas | 6 cards comerciais; carrossel, seletor de caso, público, depoimentos, processo, kit, personalizados, Garantia/FAQ e rodapé. Capturada em cinco larguras. |
| `/?stats=1` | Landing com estatística opcional | Código habilita um total de cliques de compra quando o parâmetro está presente. |
| `/personalizados` | Página de experiências sob medida | Hero, formatos, processo e briefing de 7 etapas. Uploads de referência exigem login. |
| `/sign-in` | Entrar pelo Clerk | Capturada sem autenticação; Google e e-mail visíveis. |
| `/sign-up` | Cadastro pelo Clerk | Mesma moldura e personalização do Clerk; estado de cadastro não testado. |
| `/investigacao` | Investigação sem slug | O registry usa o caso padrão `demo`. |
| `/investigacao/:slug` | Dispositivo e apps do caso | Rota dinâmica registrada para os seguintes slugs. |
| `/caso-rasputin` | Alias | Redireciona para `/investigacao/caso-rasputin`. |
| `/upsell` | Upsell do Kit Investigador Premium | Página estática em `public/upsell`; captura visual desktop/mobile. |
| `/upsell2` | Variante do upsell | Gerada a partir do mesmo template por `vite.config.ts`, com base path e variante de checkout próprios; rota responde HTTP 200. |
| Demais rotas | Página não encontrada | Fallback `NotFound` da aplicação. |

Slugs registrados no código:

| Slug | Título/localização apresentados no aparelho |
|---|---|
| `demo` | Dispositivo recuperado — amostra técnica; caso padrão |
| `caso-02` | Registro do turno da noite — teste de arquitetura |
| `caso-odete` | Dispositivo de Odete de Jesus — desaparecimento em Varginha, MG |
| `caso-rasputin` | Dispositivo de Grigori Rasputin — Petrogrado, dezembro de 1916 |
| `caso-peao-envenenado` | Dispositivo do Rei Preto — Peão Envenenado, casa e8 |
| `caso-justin-nobaind` | Dispositivo de Justin Nobaind — Los Angeles, maio de 1994 |

O primeiro carregamento direto de caso entra na tela de bloqueio; os estados internos dos dez apps do dispositivo não foram percorridos um a um. Os dois primeiros casos registrados são identificados no próprio conteúdo como amostra/teste, enquanto a landing exibe seis cards comerciais.

## 11. Arquivos importantes para a designer

| Arquivo / diretório | Conteúdo relevante |
|---|---|
| `artifacts/pista-secreta/src/App.tsx` | Landing, cards, modais, rotas, aparência Clerk e CTA. |
| `artifacts/pista-secreta/src/index.css` | Tokens globais, fontes, gradientes, textura, fumaça e movimento. |
| `artifacts/pista-secreta/index.html` | Idioma inicial, viewport, metadados, fontes Inter e favicon. |
| `artifacts/pista-secreta/src/i18n/metadata.ts` | Atualização dinâmica de título e descrição. |
| `artifacts/pista-secreta/src/i18n/LanguageProvider.tsx` / `LanguageSwitcher.tsx` | Persistência do idioma e seletor com bandeiras. |
| `artifacts/pista-secreta/src/components/ProductSlider.tsx` | Carrossel da landing e slides gráficos. |
| `artifacts/pista-secreta/src/components/TestimonialsSlider.tsx` | Depoimentos e indicador de progresso. |
| `artifacts/pista-secreta/src/components/GuaranteeFaq.tsx` | Blocos Garantia e FAQ. |
| `artifacts/pista-secreta/src/components/AnalyticsManager.tsx` | Painel de consentimento que aparece nas capturas iniciais. |
| `artifacts/pista-secreta/src/pages/PersonalizedPage.tsx` | Página, comparação de formatos e formulário sob medida. |
| `artifacts/pista-secreta/src/investigacao/InvestigacaoPage.tsx` | Entrada da experiência do aparelho. |
| `artifacts/pista-secreta/src/investigacao/components/DeviceFrame.tsx` | Moldura do telefone e comportamento responsivo desktop/mobile. |
| `artifacts/pista-secreta/src/investigacao/investigacao.css` | Tokens e estilos isolados `inv-*` da investigação. |
| `artifacts/pista-secreta/src/investigacao/apps/registry.ts` | Apps, ícones e cores de acento. |
| `artifacts/pista-secreta/src/investigacao/cases/registry.ts` e `cases/*` | Registro e conteúdo por caso. |
| `artifacts/pista-secreta/src/quiz/quiz.css`, `quiz-polish.css` | Superfícies do quiz e tratamento visual do modal. |
| `artifacts/pista-secreta/public/` | Fotografias, slides, logo, favicon e mídia compartilhada. |
| `artifacts/pista-secreta/public/investigacao/` | Papéis de parede, fotos e mídia WebP/MP3 por caso. |
| `artifacts/pista-secreta/public/upsell/index.html`, `styles.css`, `script.js`, `i18n.js` | Página de upsell, estilos e tradução. |
| `artifacts/pista-secreta/vite.config.ts` | Alias `@assets`, rotas estáticas e geração das variantes de upsell. |
| `artifacts/pista-secreta/.replit-artifact/artifact.toml` | Rotas de preview e rewrites de produção. |

---

**Limite da conclusão:** este documento descreve a implementação e as capturas disponíveis; não prescreve uma identidade nova nem comprova que o deploy publicado corresponde exatamente ao código local.
