# ARCHITECTURE.md — Estrutura, Links do Figma e Responsividade

> Mapa estrutural do site. Links dos frames do Figma para consulta direta via MCP.
>
> - **Mapa estrutural (FigJam):** https://www.figma.com/board/q2zWPC5cjWxZAMYapnsA3m/References-Portfolio?node-id=21-204&t=YoRDtzjWXAJEguQe-4
> - **Portfolio — Home:** https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=1-2&t=aizoaJeBz3oaSznO-4
> - **Portfolio — Sobre mim:** https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=22-579&t=aizoaJeBz3oaSznO-4

---

## 1. Tipo de Navegação e Rotas [OBRIGATÓRIO]

- [ ] **Single-page com âncoras**
- [x] **Multi-page** (com fallback `404.html` no build para suporte completo no GitHub Pages)

### Mapa de Páginas / Rotas

| Rota | Página | Descrição |
| :--- | :--- | :--- |
| `/` | **Home** | Hero, 4 projetos em destaque (com botão *"Ver todos os projetos"*), Experiências (com botão *"Currículo Completo"*) e Footer/Contato. |
| `/trabalhos` | **Trabalhos** | Listagem completa dos projetos com filtro por categoria (`Todos`, `UX/UI Design`, `Marketing`, `Identidade visual`). |
| `/trabalhos/:slug` | **Página de Case** | Estudo de caso dedicado de cada projeto, estruturado a partir da identidade visual dos frames da Home/Sobre. |
| `/sobre` | **Sobre mim** | Página baseada no frame `Portfolio-Sobre-mim` do Figma. |
| `#contato` | **Contato (Footer global)** | Presente no rodapé de todas as páginas; o link **Contato** na Navbar rola suavemente até o Footer/Contato da página atual. |
| `/curriculo-nathannael-silva.pdf` | **Currículo (PDF)** | Abre o arquivo `public/curriculo-nathannael-silva.pdf` em nova aba ao clicar em **"Currículo"** (Navbar) ou **"Currículo Completo"** (seção Experiências). |

---

## 2. Ordem das Seções (Home) [OBRIGATÓRIO]

| # | Seção | Âncora / Rota | Objetivo em 1 linha |
| :-: | :--- | :--- | :--- |
| 1 | **Navbar** | Global | Foto circular (`public/images/avatar-nav.png`) + nome **Nathannael Silva**, links de navegação (incluindo **Currículo** abrindo PDF), seletor (`DropdownMenu`) de idioma (**PT-BR / EN**) e botão direto de tema (**Dark / Light**). |
| 2 | **Hero** | `#inicio` | Apresentação direta (headline, subtítulo, CTAs e visual de destaque). |
| 3 | **Projetos** | — | Vitrine dos 4 principais cases com thumbnail, título, resumo e tags + botão **"Ver todos os projetos"** redirecionando para `/trabalhos`. |
| 4 | **Experiência** | — | Acordeão recolhido por padrão com gancho resumido em 1 parágrafo das entregas/métricas de cada cargo + botão **"Currículo Completo"** abrindo o PDF completo em nova aba. |
| 5 | **Footer / Contato** | `#contato` | Presente em todas as páginas: título de chamada (CTA de projeto/contato), descrição curta, botões de **WhatsApp**, **LinkedIn** e **Gmail**, além de direitos autorais e links rápidos. |

---

## 3. Links do Figma (para consulta via MCP) [OBRIGATÓRIO]

- **Arquivo geral do Figma:** https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=0-1

| Peça / Seção | Fidelidade no Figma | Link do Frame / Componente no Figma |
| :--- | :--- | :--- |
| **Foundations / Tokens** | Extrair via MCP | Extrair cores, tipografia, espaçamentos e bordas diretamente dos frames em alta fidelidade abaixo e gerar os tokens semânticos do `shadcn/ui` (Dark padrão + Light). |
| **Navbar** | Alta fidelidade | [Link do figma](https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=15-443&t=aizoaJeBz3oaSznO-4) |
| **Hero** | Alta fidelidade | [Link do figma](https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=15-453&t=aizoaJeBz3oaSznO-4) |
| **Card de Projeto** | Alta fidelidade | [Link do figma](https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=15-468&t=aizoaJeBz3oaSznO-4) |
| **Seção Projetos (Grid)** | Alta fidelidade | [Link do figma](https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=15-466&t=aizoaJeBz3oaSznO-4) |
| **Footer** | Alta fidelidade | [Link do figma](https://www.figma.com/design/aERkRicOvkqAq1t9j5w0CF/Portf%C3%B3lio?node-id=15-503&t=aizoaJeBz3oaSznO-4) |

---

## 4. Mapa de Componentes `shadcn/ui` [OBRIGATÓRIO]

| Componente `shadcn/ui` | Onde usar no portfólio |
| :--- | :--- |
| `Button` | CTAs da Hero, Navbar, botões dos cards, "Ver todos os projetos", "Currículo Completo" e contato |
| `Card` | Cards de projetos e blocos de destaque |
| `DropdownMenu` | Seletores na Navbar para tema (**Dark / Light**) e idioma (**PT-BR / EN**) |
| `Badge` | Tags de ferramentas, disciplinas ou tecnologias |
| `Sheet` | Menu lateral de navegação no Mobile |
| `Separator` | Divisores sutis entre seções ou no Footer |
| `Tooltip` *(opcional)* | Dicas visuais nos ícones sociais ou ações |
| **Análise via MCP** | Avaliar os frames do Figma ao implementar e incluir componentes complementares quando fizer sentido (ex.: `Tabs` para filtros em `/trabalhos`). |

---

## 5. Regras de Responsividade (Mobile-First) [OBRIGATÓRIO]

- **Referência Mobile (Figma):** projetado em **Mobile-First** com grid de **4 colunas (`Stretch`)**, **Margin `16px`** e **Gutter `8px`**.
- **Referência Desktop (`1440px`):** grid de **12 colunas (`72px` cada)**, **Gutter `32px`** e **Margin `112px`** nas laterais — resultando em uma largura útil de conteúdo de **`1216px`** (`12 × 72px + 11 × 32px = 1216px`; `1216px + 2 × 112px = 1440px`).
- **Adaptação Tablet:** intermediária entre o Mobile (`4 cols`) e o Desktop (`12 cols`), refinada iterativamente em conjunto.

| Bloco / Grid | Mobile (`base` < 768px — Figma) | Tablet (`md` ≥ 768px) | Desktop (`lg` ≥ 1024px / Ref. `1440px`) |
| :--- | :--- | :--- | :--- |
| **Container / Grid** | 4 cols (`Stretch`), margin `16px` (`px-4`), gutter `8px` (`gap-2`) | 8 cols, padding `24px` (`px-6`), gutter `16px` (`gap-4`) | **12 cols (`72px`)**, largura útil **`1216px`** (`max-w-[1216px]` centralizado), margin **`112px`** em `1440px`, gutter **`32px`** (`gap-8`) |
| **Navbar** | Logo + avatar + menu abrindo `Sheet` | Links inline + seletores (idioma/tema) + CTA | Container `1216px`, links inline + seletores (idioma/tema) + CTA |
| **Hero** | 1 coluna conforme Figma Mobile | 1 coluna com tipografia ampliada | Alinhada às 12 colunas (`1216px`), com hierarquia tipográfica expandida |
| **Grid de Projetos** | 1 coluna (conforme Figma Mobile) | 2 colunas (`gap-6`) | 2 colunas com gutter **`32px`** (`gap-8`) (4 destaques na Home em 2×2; 2 ou 3 colunas em `/trabalhos`) |
| **Experiências / Sobre** | 1 coluna | 1 ou 2 colunas | Grade de 12 colunas com gutter **`32px`** (`gap-8`) e leitura confortável |
| **Footer / Contato** | Empilhado verticalmente (conforme Figma Mobile) | Organizado em bloco compacto | Grade de 12 colunas (`1216px`) com gutter **`32px`** (`gap-8`) |

---

## 6. SEO, Metadados e Assets Acoplados [OPCIONAL]

- **Título da aba (`<title>`):** `Nathannael Silva — UX/UI Designer`
- **Meta Description:** Portfólio de Nathannael Silva, UX/UI Designer focado em produtos digitais B2B/B2C, SaaS, white-label e Design Systems.
- **Favicons (acoplados em `public/` e `index.html`):**
  - `public/favicon.ico`
  - `public/favicon-16x16.png` e `public/favicon-32x32.png`
  - `public/apple-touch-icon.png` (180×180)
  - `public/android-chrome-192x192.png` e `public/android-chrome-512x512.png`
  - `public/site.webmanifest`
- **Fotos de perfil:** `public/images/avatar-nav.png` (Navbar circular) e `public/images/avatar-about.jpg` (página Sobre mim, proporção `3:4`)
- **Currículo (PDF):** `public/curriculo-nathannael-silva.pdf`

---

## 7. Estrutura de Pastas em `src/` [OPCIONAL]

```text
src/
├── components/
│   ├── ui/         # Componentes instalados do shadcn/ui (ícones via @phosphor-icons/react)
│   └── sections/   # Seções reutilizáveis (Navbar, Hero, Projects, Experience, Footer)
├── pages/          # Páginas (Home, Works, CaseStudy, About)
├── i18n/           # Traduções PT-BR e EN + contexto de idioma
├── data/           # Dados estruturados extraídos de docs/CONTENT.md
├── lib/            # Utilitários (ex.: utils.ts)
├── App.tsx
└── index.css       # Tokens semânticos (Figma ↔ shadcn/ui, Dark padrão + Light)
```

---

## 8. Escopo Confirmado para esta Versão (V1)

- **Página "Trabalhos" (`/trabalhos`):** filtro funcional por categoria (`Todos`, `UX/UI Design`, `Marketing`, `Identidade visual`).
- **Bilíngue (PT-BR / EN):** conteúdo redigido em português no `docs/CONTENT.md` e traduzido/adaptado para inglês pelo agente na implementação.
- **Dark e Light mode:** alternância por botão direto na Navbar (com View Transition de baixo para cima) e opções no menu mobile (`Sheet`), iniciando em **Dark mode** por padrão.
- **Páginas de Case (`/trabalhos/:slug`):** estruturadas diretamente a partir da linguagem visual dos frames fornecidos no Figma.
