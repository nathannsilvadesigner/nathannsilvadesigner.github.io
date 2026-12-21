# DESIGN_SYSTEM.md — Identidade Visual e Tokens

> Fonte da verdade visual extraída diretamente dos frames do Figma via MCP e mapeada 1:1 para os tokens semânticos do `shadcn/ui` em `src/index.css`.

---

## 1. Direção Estética (Mood) [OBRIGATÓRIO]

- **Palavras-chave:** Minimalista, editorial, escuro sofisticado, tipográfico, limpo, direto ao ponto.
- **Resumo em 1 frase:** Interface dark-first de alto contraste com respiro generoso, tipografia geométrica amigável (**Onest**), bordas translúcidas sutis e foco total nos cases e na trajetória.

---

## 2. Tema Padrão [OBRIGATÓRIO]

- [ ] **Dark mode padrão** (tema único)
- [ ] **Light mode padrão** (tema único)
- [x] **Ambos (Light + Dark com botão de alternância)** — tema inicial: **Dark** (`#151414`)

---

## 3. Cores Semânticas (Figma ↔ `shadcn/ui`) [OBRIGATÓRIO]

| Token (`shadcn/ui`) | Função | Dark Mode (Padrão — Figma) | Light Mode (Harmonizado) |
| :--- | :--- | :--- | :--- |
| `background` | Fundo principal da página | `#151414` | `#fafaf9` |
| `foreground` | Texto principal | `#ffffff` | `#151414` |
| `card` | Fundo de cards e superfícies elevadas | `#1c1b1b` | `#ffffff` |
| `card-foreground` | Texto dentro de cards | `#ffffff` | `#151414` |
| `popover` | Dropdowns / menus flutuantes | `#1c1b1b` | `#ffffff` |
| `popover-foreground` | Texto de popovers | `#ffffff` | `#151414` |
| `primary` | Destaque principal / CTA | `#ffffff` | `#151414` |
| `primary-foreground` | Texto sobre `primary` | `#151414` | `#fafaf9` |
| `secondary` | Superfície secundária | `#242323` | `#f1f0ee` |
| `secondary-foreground` | Texto sobre `secondary` | `#e5e5e5` | `#151414` |
| `muted` | Fundos sutis / badges (`#8383831a` no Figma) | `rgba(131, 131, 131, 0.12)` | `#f1f0ee` |
| `muted-foreground` | Títulos de seção, datas e textos secundários (≥ 7:1 contraste AA/AAA) | `#b0b0b0` | `#525050` |
| `accent` | Estado hover / destaque suave | `#242323` | `#eae8e5` |
| `accent-foreground` | Texto sobre `accent` | `#ffffff` | `#151414` |
| `border` | Divisores estruturais sutis (`#d5d5d529` no Figma) | `rgba(213, 213, 213, 0.16)` | `rgba(21, 20, 20, 0.14)` |
| `border-strong` | Bordas de controles interativos (≥ 3.1:1 WCAG 1.4.11) | `rgba(213, 213, 213, 0.36)` | `rgba(21, 20, 20, 0.45)` |
| `ring` | Anel de foco acessível (`focus-visible`) | `#ffffff` | `#151414` |

---

## 4. Tipografia [OBRIGATÓRIO]

- **Fonte Principal (Display, Headings e Body):** **Onest** (Google Fonts — pesos `400`, `500`, `600`, `700`).

| Estilo (Figma) | Uso | Mobile (Figma) | Desktop | Peso |
| :--- | :--- | :--- | :--- | :--- |
| `Display / H1` | Headline da Hero | `32px` (`leading-[1.2]`) | `48px` (`leading-[1.12]`) | `600 SemiBold` |
| `Heading / H2` | Chamada do Footer / Título de página | `24px` | `32px` | `500–600` |
| `Heading / H3` | Título de card de projeto | `20px` | `22px` | `600 SemiBold` |
| `Heading / H4` | Título de cargo (Experiências) / Valores | `18px` | `18px` | `600 SemiBold` |
| `Section Label` | `PROJETOS`, `EXPERIÊNCIAS`, `CONTATO`, `NAVEGAÇÃO` | `16px` (`uppercase`) | `14px–16px` (`uppercase`) | `500 Medium` |
| `Body` | Saudação, subtítulos e parágrafos | `16px` | `16px` | `400 Regular` |
| `Body / Small` | Descrições de cards, datas, botões/links | `14px` | `14px` | `400 Regular` |
| `Label / Badge` | Cargos da Hero e badges dos cards | `12px` | `12px` | `400 Regular` |

---

## 5. Espaçamento, Grid, Raio e Ícones [OBRIGATÓRIO]

- **Unidade base:** múltiplos de `4px` / `8px` (`4, 8, 12, 16, 24, 32, 48, 56, 64`).
- **Grid e Padding Horizontal Adaptativo:**
  - **Mobile (`< 768px` — Figma):** 4 colunas (`Stretch`), margin lateral `16px` (`px-4`), gutter `8px` (`gap-2`).
  - **Tablet (`md: 768px–1023px`):** 8 colunas, padding lateral `24px` (`px-6`), gutter `16px` (`gap-4`).
  - **Desktop (`lg: ≥ 1024px` / Ref. `1440px`):** **12 colunas (`72px` cada)**, largura útil de **`1216px`** (`max-w-[1216px]` centralizado), margin lateral de **`112px`** em `1440px`, gutter **`32px`** (`gap-8`).
- **Espaçamento Vertical Adaptativo entre Seções:** `56px` (`gap-14`) no mobile → `80px` (`md:gap-20`) no tablet → `112px` (`lg:gap-28`) no desktop.
- **Raio de borda base (`--radius`):** `0.5rem` (`8px` — thumbnails, cards de valores); badges `4px` (`rounded-sm`); botão CTA pill `9999px` (`rounded-full`).
- **Biblioteca de ícones:** **Phosphor Icons** (`@phosphor-icons/react`) — peso padrão: `regular` (com ícones sociais coloridos oficiais no Footer em `public/icons/`).

---

## 6. Superfícies, Interações e Acessibilidade [OPCIONAL]

- **Navbar:** sticky no topo com `bg-background/85 backdrop-blur-md` e borda inferior `border-b border-border`.
- **Footer:** divisor horizontal superior, divisores internos curtos (`w-8`) entre blocos e brilho radial sutil na base (`effect-bg`).
- **Transições:** `200ms ease-out`; respeito a `prefers-reduced-motion: reduce`; contraste WCAG AA.
