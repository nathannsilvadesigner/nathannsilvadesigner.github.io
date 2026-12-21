# AGENTS.md — Diretrizes do Portfólio

> Este arquivo é carregado automaticamente pelo Antigravity em toda conversa dentro deste workspace.
> Preencha os campos marcados como **[OBRIGATÓRIO]** e ajuste os **[OPCIONAL]** conforme sua preferência.

---

## 1. Objetivo do Projeto [OBRIGATÓRIO]

Portfólio pessoal estático desenvolvido com foco em fidelidade visual ao Figma, código limpo, responsividade e alta performance, hospedado via **GitHub Pages** (repositório inicialmente privado durante o desenvolvimento e público na publicação).

<!-- [OBRIGATÓRIO] Opcionalmente, refine em 1 frase o foco principal do seu portfólio (ex.: UI/UX Design, Product Design, Front-end, Design Systems). -->
- **Autor / Marca:** Nathannael Silva
- **Foco do portfólio:** UX/UI Designer — Produtos Digitais B2B/B2C, SaaS, White-label & Design Systems

---

## 2. Stack Oficial [OBRIGATÓRIO]

- **Build & Framework:** Vite + React + TypeScript
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Componentes de UI:** `shadcn/ui` (componentes em `src/components/ui/`)
- **Ícones:** Phosphor Icons (`@phosphor-icons/react`) — uso exclusivo em todo o sistema (única exceção: os 3 logotipos oficiais coloridos em `public/icons/linkedin.svg`, `whatsapp.svg` e `gmail.svg`).
- **Design Source:** Figma conectado via MCP (tokens mapeados para CSS variables do `shadcn/ui`)
- **Deploy:** GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

---

## 3. Regras de Estilo e Código [OBRIGATÓRIO]

1. **Tokens semânticos primeiro:** use sempre os tokens do `shadcn/ui` (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `bg-primary`, `border-border`, etc.). **Não use códigos hex soltos** dentro de componentes React — centralize qualquer cor nova em `src/index.css` alinhada às Figma Variables.
2. **Priorize `shadcn/ui` e Phosphor Icons:** antes de criar um botão, card, badge, modal (`Dialog`), menu mobile (`Sheet`), separador ou tooltip do zero, verifique e instale o componente correspondente via CLI (`npx shadcn@latest add <componente>`). **Todos os ícones do sistema — exceto os 3 logotipos de contato (LinkedIn, WhatsApp e Gmail em `public/icons/`) — devem vir obrigatoriamente de `@phosphor-icons/react`** (nunca use `lucide-react` ou SVGs manuais).
3. **Mobile-first e responsivo:** implemente seguindo os breakpoints e colunas definidos em `docs/ARCHITECTURE.md`.
4. **Acessibilidade WCAG 2.2 Nível AA (obrigatório em toda entrega):**
   - **1.1.1 Alternativas em texto:** `alt` descritivos em imagens informativas e `aria-hidden="true"` (ou `alt=""`) em ícones decorativos.
   - **1.3.1 & 2.4.6 Semântica e cabeçalhos:** landmarks HTML (`header`, `nav`, `main`, `section`, `article`, `footer`), `h1` único por página e hierarquia sem saltos (`h1` → `h2` → `h3`).
   - **1.4.3 & 1.4.11 Contraste mínimo (Dark e Light):** mínimo `4.5:1` para texto normal, `3:1` para texto grande e `3:1` para bordas de controles interativos (`border-border-strong`). Evite reduzir opacidade em textos pequenos.
   - **2.1.1 & 2.4.7 Teclado e foco visível:** todos os controles operáveis via teclado, sem armadilhas, com anel `focus-visible` nítido (`--ring`).
   - **2.4.1, 2.4.2 & 2.4.11 Navegação e foco não obscurecido:** manter o *Skip Link* (`#main-content`), atualizar `document.title` por rota/idioma e usar `scroll-mt-24` / `scroll-pt-24` para que a Navbar `sticky` nunca cubra elementos focados.
   - **2.4.4 Links em nova aba:** incluir aviso acessível `<span className="sr-only">(abre em nova aba)</span>` (ou equivalente em inglês) em links com `target="_blank"`.
   - **2.5.8 Tamanho mínimo do alvo (WCAG 2.2):** garantir área clicável mínima de `24×24px` (preferencialmente `36px–44px`) em botões, filtros, links e ícones interativos.
   - **3.1.1 & 4.1.3 Idioma e status:** sincronizar `document.documentElement.lang` (`pt-BR` / `en`), anunciar mudanças dinâmicas com `aria-live="polite"` e respeitar `prefers-reduced-motion`.
5. **Sem conteúdo inventado na versão final:** use os textos e projetos reais de `docs/CONTENT.md`. Caso um item ainda não tenha sido preenchido, deixe um placeholder claramente sinalizado.
6. **Fidelidade ao Figma via MCP:** ao implementar telas/seções a partir de links do Figma, leia as variáveis, estilos de texto e Auto Layout do Figma e traduza-os para classes Tailwind + tokens do `shadcn/ui` (evite posicionamento absoluto rígido).

---

## 4. Mapa de Contexto (Quando ler cada arquivo) [OBRIGATÓRIO]

- **Sempre que alterar cores, tipografia, espaçamento, tema ou animações:** leia `docs/DESIGN_SYSTEM.md`.
- **Sempre que criar/alterar seções, navegação, responsividade, componentes `shadcn/ui` ou puxar frames do Figma:** leia `docs/ARCHITECTURE.md`.
- **Sempre que escrever textos da interface, cards de projeto, bio, experiências ou links de contato:** leia `docs/CONTENT.md`.

---

## 5. Comandos e Deploy [OBRIGATÓRIO]

```bash
npm run dev                  # Servidor local de desenvolvimento
npm run build                # Type-check (tsc -b) + build estático em ./dist
npm run preview              # Pré-visualização local do build de produção
npm run lint                 # Lint com oxlint
npx shadcn@latest add button # Instalar componentes do shadcn/ui sob demanda
```

- **GitHub Pages (`base`):** o `vite.config.ts` lê `VITE_BASE_PATH` (padrão `/`). No workflow `.github/workflows/deploy.yml`, essa variável é ajustada automaticamente para `/` (se o repo for `<usuario>.github.io`) ou `/<nome-do-repo>/` (se for um repositório de projeto).
- **Assets públicos:** imagens otimizadas (`.webp`/`.png`/`.svg`) devem ficar em `public/images/` e referenciadas respeitando `import.meta.env.BASE_URL` quando necessário.

---

## 6. Preferências Adicionais [OPCIONAL]

<!-- Apague ou ajuste os itens abaixo conforme desejar -->
- **Idioma do código:** variáveis, arquivos e componentes em **inglês**; textos visíveis ao usuário conforme definido em `docs/CONTENT.md`.
- **Padrão de commits:** Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `chore:`).
- **Animações / Bibliotecas extras:** `<!-- Ex.: "Apenas transições nativas do Tailwind" ou "Permitido usar motion/framer-motion para animações sutis" -->`
