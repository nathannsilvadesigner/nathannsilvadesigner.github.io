# Índice de Cases do Portfólio (`docs/cases/`)

Esta pasta centraliza o roteiro estruturado de cada projeto do portfólio antes e depois de ser publicado em `src/data/portfolio.ts`.

## Como funciona o fluxo
1. **Entrevista e escrita (`case-study-architect`):** em uma conversa dedicada (usando um modelo leve, como **Hydrogen**), o agente entrevista você 1 projeto por vez seguindo as Etapas 1 a 5 e salva o resultado aprovado em `docs/cases/<slug>.md` (com versões **PT-BR** e **EN** + lista de imagens).
2. **Imagens:** salve os arquivos finais otimizados (`.webp`/`.png`) em `public/images/projects/<slug>/`.
3. **Publicação no código (`portfolio-builder`):** quando o `.md` estiver marcado como **`Pronto para publicar`**, peça ao agente `portfolio-builder` para acoplar o case em `src/data/portfolio.ts` e validar com `npm run lint` e `npm run build`.

---

## Mapa de Projetos

| # | Projeto | Slug | Categoria | Destaque na Home | Status | Arquivo |
| :- | :------ | :--- | :-------- | :--------------- | :----- | :------ |
| 1 | Brownie Conceito | `brownie-conceito` | Identidade visual | Sim (temporário) | Publicado | [brownie-conceito.md](./brownie-conceito.md) |
| 2 | Atlética Soberana | `atletica-soberana` | Identidade visual | Não | Publicado | [atletica-soberana.md](./atletica-soberana.md) |
| 3 | Ana Clara Psicóloga | `ana-clara-psicologa` | Identidade visual | Não | Publicado | [ana-clara-psicologa.md](./ana-clara-psicologa.md) |

> **Legenda de status:** `Pendente` · `Em entrevista` · `Rascunho` · `Pronto para publicar` · `Publicado`
