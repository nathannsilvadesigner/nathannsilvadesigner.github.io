import type { Language } from "@/context/LanguageContext"

export type ProjectCategory =
  | "UX/UI Design"
  | "Marketing"
  | "Identidade visual"

export interface LocalizedText {
  pt: string
  en: string
}

export interface CaseVisualItem {
  id: string
  src?: string
  staticSrc?: string
  plannedFile: string
  dimensions: string
  aspect: "16/10" | "16/9"
  caption: LocalizedText
  alt: LocalizedText
}

export interface CaseCarouselSlide {
  id: string
  src?: string
  staticSrc?: string
  plannedFile?: string
  dimensions?: string
  label: LocalizedText
  alt: LocalizedText
}

export interface CaseCarouselDeck {
  id: string
  title: LocalizedText
  subtitle: LocalizedText
  aspect: "4/5" | "1/1" | "4/3" | "16/10" | "16/9"
  fit?: "cover" | "contain"
  slides: CaseCarouselSlide[]
}

export interface CaseCarouselCollection {
  title: LocalizedText
  description: LocalizedText
  afterVisualId?: string
  decks: CaseCarouselDeck[]
}

export type CaseBrandColorToken =
  | "bc-cream"
  | "bc-blush"
  | "bc-burgundy"
  | "bc-orange"
  | "as-purple-light"
  | "as-purple-deep"
  | "as-purple-dark"
  | "as-black"
  | "as-ice"
  | "as-gold"
  | "ac-black"
  | "ac-white"
  | "ac-offwhite"
  | "ac-lavender-light"
  | "ac-lavender"
  | "ac-violet"
  | "ac-plum"
  | "ac-eggplant"
  | "ac-web-slate"
  | "ac-web-sage"
  | "ac-web-sand"
  | "ac-web-rose"

export type CaseBrandFontToken =
  | "evogria"
  | "frederick"
  | "madjoe"
  | "lexend"
  | "merriweather"
  | "mulish"

export interface CaseBrandIdentity {
  title: LocalizedText
  subtitle: LocalizedText
  enableLogoSurfaceToggle?: boolean
  logosLabel: LocalizedText
  paletteLabel: LocalizedText
  typographyLabel: LocalizedText
  logos: Array<{
    id: string
    src?: string
    darkSrc?: string
    plannedFile?: string
    title: LocalizedText
    caption: LocalizedText
    alt: LocalizedText
  }>
  palette: Array<{
    token: CaseBrandColorToken
    name: LocalizedText
    hex: string
    rgb: string
  }>
  secondaryPalette?: {
    label: LocalizedText
    swatches: Array<{
      token: CaseBrandColorToken
      name: LocalizedText
      hex: string
      rgb: string
    }>
  }
  mockups?: {
    label: LocalizedText
    src: string
    caption: LocalizedText
    alt: LocalizedText
  }
  typography: Array<{
    id: string
    name: string
    role: LocalizedText
    fontToken?: CaseBrandFontToken
    variant:
    | "serif"
    | "sans-regular"
    | "sans-bold"
    | "display-uppercase"
    | "display-bold"
    sampleText: string
    numerals?: string
  }>
}

export interface CaseEvolutionStudyItem {
  id: string
  src: string
  label: LocalizedText
  alt: LocalizedText
}

export interface CaseEvolutionStep {
  id: string
  step: string
  src?: string
  gallery?: CaseEvolutionStudyItem[]
  plannedFile: string
  title: LocalizedText
  caption: LocalizedText
  alt: LocalizedText
}

export interface CaseBeforeAfter {
  title: LocalizedText
  subtitle: LocalizedText
  beforeSrc: string
  afterSrc: string
  beforeLabel: LocalizedText
  afterLabel: LocalizedText
  beforeAlt: LocalizedText
  afterAlt: LocalizedText
  hint?: LocalizedText
}

export interface CaseSymbolEvolution {
  title: LocalizedText
  subtitle: LocalizedText
  accent?: "as-purple" | "ac-violet"
  steps: CaseEvolutionStep[]
}

export interface CaseBulletItem {
  label?: string
  text: string
}

export interface CaseProcessGroup {
  title: LocalizedText
  bullets: { pt: CaseBulletItem[]; en: CaseBulletItem[] }
}

export interface CaseTestimonial {
  quote: LocalizedText
  source: LocalizedText
}

export interface CaseLandingPageItem {
  id: string
  src: string
  title: LocalizedText
  subtitle: LocalizedText
  alt: LocalizedText
}

export interface CaseSocialCampaignGroup {
  id: string
  label: LocalizedText
  decks: CaseCarouselDeck[]
}

export interface ProjectItem {
  slug: string
  title: LocalizedText
  headline?: LocalizedText
  summary: LocalizedText
  category: ProjectCategory
  featured: boolean
  inProgress?: boolean
  year: string
  role: LocalizedText
  sector: LocalizedText
  tags: { pt: string[]; en: string[] }
  thumbnail?: string
  heroImage?: string
  heroAlt?: LocalizedText
  placeholderLabel: LocalizedText
  caseStudy: {
    isPublished?: boolean
    mode?: "case-study" | "showcase"
    processBeforeSolution?: boolean
    landingPages?: {
      title: LocalizedText
      description: LocalizedText
      items: CaseLandingPageItem[]
    }
    emails?: {
      title: LocalizedText
      description: LocalizedText
      items: CaseLandingPageItem[]
    }
    socialCampaigns?: {
      title: LocalizedText
      description: LocalizedText
      groups: CaseSocialCampaignGroup[]
    }
    sectionHeadlines?: {
      context?: LocalizedText
      solution?: LocalizedText
      process?: LocalizedText
      results?: LocalizedText
      reflection?: LocalizedText
    }
    context: LocalizedText
    contextParagraphs?: { pt: string[]; en: string[] }
    contextBullets?: { pt: CaseBulletItem[]; en: CaseBulletItem[] }
    solution?: {
      paragraphs: { pt: string[]; en: string[] }
      beforeAfter?: CaseBeforeAfter
      visuals?: CaseVisualItem[]
      carousels?: CaseCarouselCollection
      photoCarousel?: {
        title: LocalizedText
        description: LocalizedText
        displayMode?: "grid" | "slideshow"
        deck: CaseCarouselDeck
      }
    }
    process: LocalizedText
    processGroups?: CaseProcessGroup[]
    symbolEvolution?: CaseSymbolEvolution
    processVisuals?: CaseVisualItem[]
    brandIdentity?: CaseBrandIdentity
    results: LocalizedText
    resultsBullets?: { pt: CaseBulletItem[]; en: CaseBulletItem[] }
    testimonials?: {
      note?: LocalizedText
      quoteAccent?: "bc-orange"
      items: CaseTestimonial[]
    }
    reflection?: { pt: CaseBulletItem[]; en: CaseBulletItem[] }
    highlights: { pt: string[]; en: string[] }
  }
}

export interface ExperienceItem {
  id: string
  company: string
  role: LocalizedText
  period: LocalizedText
  summary: LocalizedText
}

export interface ValueItem {
  id: string
  icon: "ear" | "sparkle" | "users" | "compass"
  title: LocalizedText
  description: LocalizedText
}

export interface HobbyItem {
  id: string
  icon: "book" | "headphones" | "pingpong" | "beach"
  label: LocalizedText
}

export interface GalleryPhoto {
  id: string
  src: string
  alt: LocalizedText
  caption: LocalizedText
}

export const RESUME_PDF_PATH = "curriculo-nathannael-silva.pdf"
export const NAV_AVATAR_PATH = "images/avatar-nav.png"
export const ABOUT_AVATAR_PATH = "images/avatar-about.jpg"

export const CONTACT_LINKS = {
  linkedin: "https://www.linkedin.com/in/nathannaelsilvauxdesign/",
  whatsapp: "https://wa.me/5585999072500",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=nathann.sp9@gmail.com",
  emailDisplay: "nathann.sp9@gmail.com",
  location: {
    pt: "Fortaleza/CE — Brasil",
    en: "Fortaleza, CE — Brazil",
  },
}

export const UI_COPY: Record<
  Language,
  {
    a11y: {
      skipToContent: string
      opensInNewTab: string
      filterGroupLabel: string
      resultsCount: (count: number) => string
    }
    pageTitles: {
      home: string
      works: string
      about: string
      notFound: string
    }
    nav: {
      home: string
      works: string
      about: string
      resume: string
      contact: string
      theme: string
      themeDark: string
      themeLight: string
      switchToLight: string
      switchToDark: string
      language: string
      languageShort: string
      switchLanguage: string
      switchLanguageAria: string
      languageOptions: { pt: string; en: string }
      openMenu: string
      closeMenu: string
      menuTitle: string
      primaryNavLabel: string
      mobileNavLabel: string
    }
    cursor: {
      viewProject: string
      inProgress: string
    }
    hero: {
      greetingPrefix: string
      greetingName: string
      headline: string
      subtitle: string
      roles: string[]
      cta: string
      ctaRing: string
    }
    home: {
      projectsLabel: string
      viewAllProjects: string
      experiencesLabel: string
      fullResume: string
      skillsLabel: string
      skillsCategories: {
        design: string
        tools: string
        ai: string
        interpersonal: string
      }
    }
    works: {
      eyebrow: string
      title: string
      subtitle: string
      allCategories: string
      categoryLabels: Record<ProjectCategory, string>
      emptyState: string
    }
    caseStudy: {
      backToHome: string
      backToWorks: string
      roleLabel: string
      yearLabel: string
      sectorLabel: string
      categoryLabel: string
      sectionNavLabel: string
      contentsLabel: string
      contextTitle: string
      solutionTitle: string
      processTitle: string
      processDecisionsTitle: string
      resultsTitle: string
      testimonialsTitle: string
      reflectionTitle: string
      reflectionNavLabel: string
      highlightsTitle: string
      imagePendingBadge: string
      carouselPreviousSlide: string
      carouselNextSlide: string
      carouselGoToSlide: (index: number, total: number) => string
      photoZoomLabel: string
      photoCloseLightbox: string
      photoGalleryHint: string
      photoAllPhotos: string
      zoomIn: string
      zoomOut: string
      resetZoom: string
      lightSurface: string
      darkSurface: string
      compareDragHint: string
      inspectDetails: string
      showcaseContextTitle: string
      landingPagesNavLabel: string
      emailsNavLabel: string
      socialMediaNavLabel: string
      viewFullPage: string
      fullPageBadge: string
      allCampaigns: string
      scrollToExplorePage: string
      nextProject: string
      notFoundTitle: string
      notFoundDesc: string
      placeholderNotice: string
    }
    about: {
      eyebrow: string
      title: string
      paragraphs: string[]
      valuesLabel: string
      skillsLabel: string
      educationLabel: string
      certificationsLabel: string
      offWorkLabel: string
      offWorkPlaceholder: string
      carouselLabel: string
      previousPhoto: string
      nextPhoto: string
      goToPhoto: (index: number) => string
      fullResume: string
    }
    footer: {
      ctaTitle: string
      ctaDescription: string
      contactLabel: string
      navigationLabel: string
      footerNavLabel: string
      navWorks: string
      navAbout: string
      navResume: string
      copyright: string
    }
  }
> = {
  pt: {
    a11y: {
      skipToContent: "Pular para o conteúdo principal",
      opensInNewTab: "abre em nova aba",
      filterGroupLabel: "Filtrar projetos por categoria",
      resultsCount: (count: number) =>
        count === 1
          ? "1 projeto exibido"
          : `${count} projetos exibidos`,
    },
    pageTitles: {
      home: "Nathannael Silva — UX/UI Designer",
      works: "Trabalhos — Nathannael Silva",
      about: "Sobre mim — Nathannael Silva",
      notFound: "Projeto não encontrado — Nathannael Silva",
    },
    nav: {
      home: "Início",
      works: "Trabalhos",
      about: "Sobre mim",
      resume: "Currículo",
      contact: "Contato",
      theme: "Tema",
      themeDark: "Escuro",
      themeLight: "Claro",
      switchToLight: "Tema escuro ativo — alternar para tema claro",
      switchToDark: "Tema claro ativo — alternar para tema escuro",
      language: "Idioma",
      languageShort: "PT-BR",
      switchLanguage: "Mudar idioma",
      switchLanguageAria: "Mudar idioma para inglês",
      languageOptions: {
        pt: "Português (PT-BR)",
        en: "English (EN)",
      },
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      menuTitle: "Navegação",
      primaryNavLabel: "Navegação principal",
      mobileNavLabel: "Navegação mobile",
    },
    cursor: {
      viewProject: "Visualizar projeto",
      inProgress: "Em construção",
    },
    hero: {
      greetingPrefix: "Olá, me chamo",
      greetingName: "Nathannael",
      headline: "Escuto quem usa para desenhar produtos mais simples.",
      subtitle:
        "Há 3 anos projeto plataformas B2B e B2C, SaaS e Design Systems. Uso pesquisa e desenho de fluxos para deixar cada produto mais claro e fácil de usar no dia a dia.",
      roles: ["UX/UI Designer", "Designer Gráfico"],
      cta: "Conheça meu trabalho",
      ctaRing: "CONHEÇA MEU TRABALHO • ",
    },
    home: {
      projectsLabel: "PROJETOS",
      viewAllProjects: "Ver todos os projetos",
      experiencesLabel: "EXPERIÊNCIAS",
      fullResume: "Currículo Completo",
      skillsLabel: "HABILIDADES E FERRAMENTAS",
      skillsCategories: {
        design: "DESIGN",
        tools: "FERRAMENTAS",
        ai: "IA",
        interpersonal: "INTERPESSOAIS",
      },
    },
    works: {
      eyebrow: "TRABALHOS",
      title: "Projetos selecionados",
      subtitle:
        "Cases de UX/UI Design, Marketing e Identidade Visual. Filtre por área abaixo.",
      allCategories: "Todos",
      categoryLabels: {
        "UX/UI Design": "UX/UI Design",
        Marketing: "Marketing",
        "Identidade visual": "Identidade visual",
      },
      emptyState: "Nenhum projeto encontrado nesta categoria.",
    },
    caseStudy: {
      backToHome: "Voltar para a página inicial",
      backToWorks: "Voltar para Trabalhos",
      roleLabel: "Papel",
      yearLabel: "Ano",
      sectorLabel: "Setor",
      categoryLabel: "Categoria",
      sectionNavLabel: "Seções do estudo de caso",
      contentsLabel: "Nesta página",
      contextTitle: "Contexto & Desafio",
      solutionTitle: "A Solução",
      processTitle: "Processo & Solução",
      processDecisionsTitle: "Processo & Decisões-Chave",
      resultsTitle: "Resultados & Impacto",
      testimonialsTitle: "Voz dos Clientes",
      reflectionTitle: "Reflexão (o que faria diferente hoje)",
      reflectionNavLabel: "Reflexão",
      highlightsTitle: "Principais entregas",
      imagePendingBadge: "Imagem pendente",
      carouselPreviousSlide: "Slide anterior",
      carouselNextSlide: "Próximo slide",
      carouselGoToSlide: (index: number, total: number) =>
        `Ir para o slide ${index} de ${total}`,
      photoZoomLabel: "Ampliar foto",
      photoCloseLightbox: "Fechar visualização ampliada",
      photoGalleryHint: "Clique em qualquer foto para ampliar",
      photoAllPhotos: "Todas as fotos",
      zoomIn: "Aumentar zoom",
      zoomOut: "Reduzir zoom",
      resetZoom: "Ajustar à tela",
      lightSurface: "Fundo claro",
      darkSurface: "Fundo escuro",
      compareDragHint: "Arraste a barra para comparar o antes e o depois",
      inspectDetails: "Ampliar detalhes",
      showcaseContextTitle: "Sobre o Trabalho",
      landingPagesNavLabel: "Landing Pages",
      emailsNavLabel: "E-mail Marketing",
      socialMediaNavLabel: "Social Media",
      viewFullPage: "Ver página inteira",
      fullPageBadge: "Página inteira",
      allCampaigns: "Todas",
      scrollToExplorePage: "Role para ver a página completa",
      nextProject: "Próximo projeto",
      notFoundTitle: "Projeto não encontrado",
      notFoundDesc: "O estudo de caso solicitado não existe ou foi movido.",
      placeholderNotice:
        "Estrutura de Case Study pronta. Assim que você selecionar as telas e métricas reais, atualizamos este conteúdo.",
    },
    about: {
      eyebrow: "SOBRE MIM",
      title: "Quem sou eu",
      paragraphs: [
        "Trabalho há 3 anos com produtos digitais B2B e B2C, incluindo plataformas SaaS e white-label. Com apoio de dados e IA, conduzo pesquisas exploratórias, mapeio jornadas e construo Design Systems, da auditoria de interfaces à documentação de componentes. No dia a dia, uso Figma, FigJam, Figma MCP, GitHub, Claude, Gemini e PostHog para conectar comportamento de uso, protótipo e código junto aos times de Produto e Engenharia.",
        "Acredito que pessoas são a chave para resolver problemas de produto. Mesmo quando falar com o usuário parece difícil, ouvir quem usa mostra o que realmente precisa melhorar. Meu papel é cavar fundo para achar essas respostas e traduzir isso em telas simples e diretas.",
      ],
      valuesLabel: "MEUS VALORES",
      skillsLabel: "COMPETÊNCIAS & FERRAMENTAS",
      educationLabel: "FORMAÇÃO ACADÊMICA",
      certificationsLabel: "CURSOS & CERTIFICAÇÕES",
      offWorkLabel: "FORA DO TRABALHO",
      offWorkPlaceholder: "Foto pessoal / evento (substituir)",
      carouselLabel: "Galeria de fotos fora do trabalho",
      previousPhoto: "Foto anterior",
      nextPhoto: "Próxima foto",
      goToPhoto: (index: number) => `Ir para a foto ${index}`,
      fullResume: "Currículo Completo",
    },
    footer: {
      ctaTitle: "Bora tirar um projeto do papel?",
      ctaDescription:
        "Disponível para oportunidades e projetos digitais. Fale comigo pelo WhatsApp, LinkedIn ou e-mail.",
      contactLabel: "CONTATO",
      navigationLabel: "NAVEGAÇÃO",
      footerNavLabel: "Navegação do rodapé",
      navWorks: "TRABALHOS",
      navAbout: "SOBRE MIM",
      navResume: "CURRÍCULO",
      copyright: "Nathannael Silva. Todos os direitos reservados.",
    },
  },
  en: {
    a11y: {
      skipToContent: "Skip to main content",
      opensInNewTab: "opens in a new tab",
      filterGroupLabel: "Filter projects by category",
      resultsCount: (count: number) =>
        count === 1
          ? "Showing 1 project"
          : `Showing ${count} projects`,
    },
    pageTitles: {
      home: "Nathannael Silva — UX/UI Designer",
      works: "Works — Nathannael Silva",
      about: "About me — Nathannael Silva",
      notFound: "Project not found — Nathannael Silva",
    },
    nav: {
      home: "Home",
      works: "Works",
      about: "About me",
      resume: "Resume",
      contact: "Contact",
      theme: "Theme",
      themeDark: "Dark",
      themeLight: "Light",
      switchToLight: "Dark theme active — switch to light theme",
      switchToDark: "Light theme active — switch to dark theme",
      language: "Language",
      languageShort: "EN",
      switchLanguage: "Switch language",
      switchLanguageAria: "Switch language to Portuguese",
      languageOptions: {
        pt: "Português (PT-BR)",
        en: "English (EN)",
      },
      openMenu: "Open menu",
      closeMenu: "Close menu",
      menuTitle: "Navigation",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Mobile navigation",
    },
    cursor: {
      viewProject: "View project",
      inProgress: "In progress",
    },
    hero: {
      greetingPrefix: "Hi, I'm",
      greetingName: "Nathannael",
      headline: "I listen to real users to design simpler products.",
      subtitle:
        "For 3 years I've been designing B2B and B2C platforms, SaaS products, and Design Systems. I use research and flow design to make products clearer and easier to use every day.",
      roles: ["UX/UI Designer", "Graphic Designer"],
      cta: "Explore my work",
      ctaRing: "EXPLORE MY WORK • ",
    },
    home: {
      projectsLabel: "PROJECTS",
      viewAllProjects: "View all projects",
      experiencesLabel: "EXPERIENCE",
      fullResume: "Full Resume",
      skillsLabel: "SKILLS AND TOOLS",
      skillsCategories: {
        design: "DESIGN",
        tools: "TOOLS",
        ai: "AI",
        interpersonal: "INTERPERSONAL",
      },
    },
    works: {
      eyebrow: "WORKS",
      title: "Selected projects",
      subtitle:
        "Case studies across UX/UI Design, Marketing, and Visual Identity. Filter by discipline below.",
      allCategories: "All",
      categoryLabels: {
        "UX/UI Design": "UX/UI Design",
        Marketing: "Marketing",
        "Identidade visual": "Visual Identity",
      },
      emptyState: "No projects found in this category.",
    },
    caseStudy: {
      backToHome: "Back to home",
      backToWorks: "Back to Works",
      roleLabel: "Role",
      yearLabel: "Year",
      sectorLabel: "Sector",
      categoryLabel: "Category",
      sectionNavLabel: "Case study sections",
      contentsLabel: "On this page",
      contextTitle: "Context & Challenge",
      solutionTitle: "The Solution",
      processTitle: "Process & Solution",
      processDecisionsTitle: "Process & Key Decisions",
      resultsTitle: "Results & Impact",
      testimonialsTitle: "Customer Voices",
      reflectionTitle: "Reflection (What I would do differently today)",
      reflectionNavLabel: "Reflection",
      highlightsTitle: "Key deliverables",
      imagePendingBadge: "Image pending",
      carouselPreviousSlide: "Previous slide",
      carouselNextSlide: "Next slide",
      carouselGoToSlide: (index: number, total: number) =>
        `Go to slide ${index} of ${total}`,
      photoZoomLabel: "View full size",
      photoCloseLightbox: "Close full-size view",
      photoGalleryHint: "Click any photo to expand",
      photoAllPhotos: "All photos",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom",
      lightSurface: "Light background",
      darkSurface: "Dark background",
      compareDragHint: "Drag the handle to compare before and after",
      inspectDetails: "Inspect details",
      showcaseContextTitle: "About This Work",
      landingPagesNavLabel: "Landing Pages",
      emailsNavLabel: "Email Marketing",
      socialMediaNavLabel: "Social Media",
      viewFullPage: "View full page",
      fullPageBadge: "Full page",
      allCampaigns: "All",
      scrollToExplorePage: "Scroll to explore the full page",
      nextProject: "Next project",
      notFoundTitle: "Project not found",
      notFoundDesc:
        "The requested case study does not exist or has been moved.",
      placeholderNotice:
        "Case Study layout ready. Replace with final screens, story, and metrics when ready.",
    },
    about: {
      eyebrow: "ABOUT ME",
      title: "Who is Nathannael Silva",
      paragraphs: [
        "I have 3 years of experience designing B2B and B2C digital products, including SaaS and white-label platforms. Using data and AI in my workflow, I run exploratory research, map user journeys, and build Design Systems from interface audits to component documentation. Day to day, I use Figma, FigJam, Figma MCP, GitHub, Claude, Gemini, and PostHog to connect user behavior, prototypes, and code alongside Product and Engineering.",
        "I believe people are the key to solving product problems. Even when reaching users is hard, listening closely shows what needs to improve. My job is to dig for those answers and turn them into simple, direct interfaces.",
      ],
      valuesLabel: "MY VALUES",
      skillsLabel: "SKILLS & TOOLS",
      educationLabel: "EDUCATION",
      certificationsLabel: "COURSES & CERTIFICATIONS",
      offWorkLabel: "OUTSIDE OF WORK",
      offWorkPlaceholder: "Personal / event photo (placeholder)",
      carouselLabel: "Outside of work photo gallery",
      previousPhoto: "Previous photo",
      nextPhoto: "Next photo",
      goToPhoto: (index: number) => `Go to photo ${index}`,
      fullResume: "Full Resume",
    },
    footer: {
      ctaTitle: "Ready to bring a project to life?",
      ctaDescription:
        "Available for new opportunities and digital projects. Reach out via WhatsApp, LinkedIn, or email.",
      contactLabel: "CONTACT",
      navigationLabel: "NAVIGATION",
      footerNavLabel: "Footer navigation",
      navWorks: "WORKS",
      navAbout: "ABOUT ME",
      navResume: "RESUME",
      copyright: "Nathannael Silva. All rights reserved.",
    },
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "onboarding-progressivo-fintech",
    title: {
      pt: "Onboarding Progressivo: Fintech e Web3",
      en: "Progressive Onboarding: Fintech and Web3",
    },
    summary: {
      pt: "Reestruturação do fluxo de cadastro PF e PJ, reduzindo de 7 para 5 etapas e antecipando o acesso ao produto.",
      en: "Redesigned individual and corporate account onboarding from 7 to 5 steps, reducing entry friction.",
    },
    category: "UX/UI Design",
    featured: true,
    inProgress: true,
    year: "2025",
    role: { pt: "UX/UI Designer", en: "UX/UI Designer" },
    sector: { pt: "Fintech / SaaS B2B", en: "Fintech / B2B SaaS" },
    tags: {
      pt: ["UX/UI Design", "Fintech", "Onboarding"],
      en: ["UX/UI Design", "Fintech", "Onboarding"],
    },
    thumbnail: "images/projects/ether/cover.webp",
    placeholderLabel: {
      pt: "Capa do projeto Ether (aguardando imagem)",
      en: "Ether project cover (image pending)",
    },
    caseStudy: {
      context: {
        pt: "O fluxo inicial de abertura de contas PF e PJ exigia 7 etapas extensas antes de o usuário conhecer o produto, gerando abandono ainda no cadastro.",
        en: "The initial onboarding flow required 7 lengthy steps before users could experience the platform, leading to early drop-off.",
      },
      process: {
        pt: "Conduzimos pesquisas exploratórias, benchmarking e entrevistas internas para reorganizar a arquitetura de informação em um cadastro progressivo de 5 etapas, priorizando apenas dados críticos na entrada.",
        en: "Through exploratory research, benchmarking, and internal interviews, we restructured information architecture into a 5-step progressive registration prioritizing essential inputs first.",
      },
      results: {
        pt: "Redução direta de 7 para 5 etapas na entrada, menor fricção no primeiro acesso e documentação completa no Figma Dev Mode para handoff com Engenharia.",
        en: "Cut initial signup from 7 to 5 steps, lowering entry friction and making Engineering handoff clearer in Figma Dev Mode.",
      },
      highlights: {
        pt: [
          "Pesquisa exploratória e benchmarking competitivo",
          "Fluxo progressivo PF e PJ em 5 etapas",
          "Handoff estruturado com estados e QA visual",
        ],
        en: [
          "Exploratory research and competitive benchmarking",
          "5-step progressive flow for personal and business accounts",
          "Structured Dev Mode handoff and visual QA",
        ],
      },
    },
  },
  {
    slug: "landing-pages-conversao-rd-station",
    title: {
      pt: "Decifra Comunicação: landing pages, e-mails e ads",
      en: "Decifra Comunicação: landing pages, emails, and ads",
    },
    headline: {
      pt: "Vitrine de landing pages, e-mail marketing e anúncios criados na Decifra",
      en: "Showcase of landing pages, email marketing, and paid ads created at Decifra",
    },
    summary: {
      pt: "Seleção visual de 6 landing pages, 6 e-mails marketing no RD Station e 30 peças de ads desenvolvidas para clientes da agência entre 2023 e 2024.",
      en: "Visual selection of 6 landing pages, 6 RD Station emails, and 30 paid ad creatives built for agency clients between 2023 and 2024.",
    },
    category: "Marketing",
    featured: true,
    year: "2023/2024",
    role: { pt: "UX/UI & Designer Gráfico", en: "UX/UI & Graphic Designer" },
    sector: { pt: "Inbound Marketing", en: "Inbound Marketing" },
    tags: {
      pt: ["Marketing", "Landing Pages", "E-mail", "Ads"],
      en: ["Marketing", "Landing Pages", "Email", "Ads"],
    },
    thumbnail: "images/projects/decifra/cover.webp",
    heroImage: "images/projects/decifra/hero-cover.webp",
    heroAlt: {
      pt: "Capa institucional minimalista com a logo da Decifra em branco sobre fundo azul escuro e subtítulo Landing Pages, E-mails e Ads.",
      en: "Minimalist institutional cover with the white Decifra logo on a deep navy background and subtitle Landing Pages, Emails, and Ads.",
    },
    placeholderLabel: {
      pt: "Capa da vitrine Decifra Comunicação",
      en: "Decifra Comunicação showcase cover",
    },
    caseStudy: {
      isPublished: true,
      mode: "showcase",
      sectionHeadlines: {
        context: {
          pt: "Seleção de entregas digitais feitas para clientes da agência",
          en: "Selected digital deliverables built for agency clients",
        },
      },
      context: {
        pt: "Entre fevereiro de 2023 e outubro de 2024, atuei na Decifra Comunicação criando landing pages responsivas, e-mails marketing no RD Station e anúncios de performance para clientes de diferentes setores. Como não tenho acesso aos números finais de cada campanha, organizei o material em formato vitrine.",
        en: "From February 2023 to October 2024, I worked at Decifra Comunicação creating responsive landing pages, RD Station emails, and paid ad creatives for clients across industries. Since I don't have access to final campaign metrics, I organized the work as a visual showcase.",
      },
      contextParagraphs: {
        pt: [
          "Entre fevereiro de 2023 e outubro de 2024, atuei na Decifra Comunicação criando landing pages responsivas, e-mails marketing no RD Station e anúncios de performance para clientes de diferentes setores. Como não tenho acesso aos números finais de cada campanha, organizei o material em formato vitrine.",
          "Abaixo estão 6 landing pages completas, 6 e-mails capturados do RD Station e 30 peças de ads (Feed e Stories) agrupadas por campanha.",
        ],
        en: [
          "From February 2023 to October 2024, I worked at Decifra Comunicação creating responsive landing pages, RD Station emails, and paid ad creatives for clients across industries. Since I don't have access to final campaign metrics, I organized the work as a visual showcase.",
          "Below are 6 full landing pages, 6 RD Station emails, and 30 paid ad creatives (Feed and Stories) grouped by campaign.",
        ],
      },
      landingPages: {
        title: {
          pt: "Landing Pages",
          en: "Landing Pages",
        },
        description: {
          pt: "6 páginas completas feitas para captura de leads em segmentos automotivo, seguros e crédito. Clique em qualquer card para rolar do topo ao rodapé.",
          en: "6 full lead-capture pages designed for automotive, insurance, and credit clients. Click any card to scroll from top to bottom.",
        },
        items: [
          {
            id: "dc-lp-augemotos-1",
            src: "images/projects/decifra/landing-pages/01-augemotos-calculo-combustivel.webp",
            title: {
              pt: "Auge Motos Honda · Consumo",
              en: "Auge Motos Honda · Fuel Calculator",
            },
            subtitle: {
              pt: "Página de captura para planilha de cálculo de combustível",
              en: "Lead-capture page for a fuel cost calculator spreadsheet",
            },
            alt: {
              pt: "Landing page da Auge Motos Honda divulgando planilha de cálculo de consumo de combustível.",
              en: "Auge Motos Honda landing page promoting a fuel consumption calculator spreadsheet.",
            },
          },
          {
            id: "dc-lp-augemotos-2",
            src: "images/projects/decifra/landing-pages/02-augemotos-primeira-moto.webp",
            title: {
              pt: "Auge Motos Honda · Primeira Moto",
              en: "Auge Motos Honda · First Motorcycle",
            },
            subtitle: {
              pt: "Material educativo para planejamento de compra",
              en: "Educational landing page for first-time buyer planning",
            },
            alt: {
              pt: "Landing page da Auge Motos Honda sobre planejamento do zero para comprar a primeira moto.",
              en: "Auge Motos Honda landing page on planning to buy a first motorcycle.",
            },
          },
          {
            id: "dc-lp-cafaz-1",
            src: "images/projects/decifra/landing-pages/03-cafaz-especialista-seguros.webp",
            title: {
              pt: "Cafaz Corretora · Especialista",
              en: "Cafaz Corretora · Insurance Advisor",
            },
            subtitle: {
              pt: "Página institucional de conversão para atendimento consultivo",
              en: "Conversion page for insurance advisory requests",
            },
            alt: {
              pt: "Landing page da Cafaz Corretora para contato com especialista em seguros.",
              en: "Cafaz Corretora landing page to connect with an insurance specialist.",
            },
          },
          {
            id: "dc-lp-cafaz-2",
            src: "images/projects/decifra/landing-pages/04-cafaz-responsabilidade-civil.webp",
            title: {
              pt: "Cafaz Corretora · Resp. Civil",
              en: "Cafaz Corretora · Liability Insurance",
            },
            subtitle: {
              pt: "Página de produto focada em seguro de responsabilidade civil",
              en: "Product page focused on civil liability coverage",
            },
            alt: {
              pt: "Landing page da Cafaz Corretora explicando coberturas do seguro de responsabilidade civil.",
              en: "Cafaz Corretora landing page explaining civil liability insurance coverage.",
            },
          },
          {
            id: "dc-lp-realpadrao-1",
            src: "images/projects/decifra/landing-pages/05-realpadrao-guia-emprestimo.webp",
            title: {
              pt: "Real Padrão · Guia do Empréstimo",
              en: "Real Padrão · Loan Guide",
            },
            subtitle: {
              pt: "Captura para download de guia educativo sobre crédito",
              en: "Lead-capture page for an educational credit guide",
            },
            alt: {
              pt: "Landing page do cliente Real Padrão divulgando o Guia do Empréstimo.",
              en: "Real Padrão landing page promoting the Loan Guide e-book.",
            },
          },
          {
            id: "dc-lp-realpadrao-2",
            src: "images/projects/decifra/landing-pages/06-realpadrao-golpes-financeiros.webp",
            title: {
              pt: "Real Padrão · Golpes Financeiros",
              en: "Real Padrão · Financial Scams",
            },
            subtitle: {
              pt: "Infográfico educativo para topo de funil e nutrição",
              en: "Educational infographic page for top-of-funnel leads",
            },
            alt: {
              pt: "Landing page do cliente Real Padrão sobre os golpes financeiros mais comuns.",
              en: "Real Padrão landing page presenting an infographic on common financial scams.",
            },
          },
        ],
      },
      emails: {
        title: {
          pt: "E-mail Marketing",
          en: "Email Marketing",
        },
        description: {
          pt: "6 peças criadas no RD Station para campanhas de nutrição e conversão. Clique em qualquer card para abrir o e-mail completo e rolar do início ao fim.",
          en: "6 RD Station emails built for lead nurturing and conversion campaigns. Click any card to inspect the full email from top to bottom.",
        },
        items: [
          {
            id: "dc-email-01",
            src: "images/projects/decifra/emails/01.webp",
            title: { pt: "E-mail Marketing · 01", en: "Email Marketing · 01" },
            subtitle: { pt: "Campanha RD Station · 600 px", en: "RD Station campaign · 600 px" },
            alt: { pt: "Captura completa do e-mail marketing 01 desenvolvido no RD Station.", en: "Full capture of RD Station email marketing design 01." },
          },
          {
            id: "dc-email-02",
            src: "images/projects/decifra/emails/02.webp",
            title: { pt: "E-mail Marketing · 02", en: "Email Marketing · 02" },
            subtitle: { pt: "Campanha RD Station · 600 px", en: "RD Station campaign · 600 px" },
            alt: { pt: "Captura completa do e-mail marketing 02 desenvolvido no RD Station.", en: "Full capture of RD Station email marketing design 02." },
          },
          {
            id: "dc-email-03",
            src: "images/projects/decifra/emails/03.webp",
            title: { pt: "E-mail Marketing · 03", en: "Email Marketing · 03" },
            subtitle: { pt: "Campanha RD Station · 600 px", en: "RD Station campaign · 600 px" },
            alt: { pt: "Captura completa do e-mail marketing 03 desenvolvido no RD Station.", en: "Full capture of RD Station email marketing design 03." },
          },
          {
            id: "dc-email-04",
            src: "images/projects/decifra/emails/04.webp",
            title: { pt: "E-mail Marketing · 04", en: "Email Marketing · 04" },
            subtitle: { pt: "Campanha RD Station · 600 px", en: "RD Station campaign · 600 px" },
            alt: { pt: "Captura completa do e-mail marketing 04 desenvolvido no RD Station.", en: "Full capture of RD Station email marketing design 04." },
          },
          {
            id: "dc-email-05",
            src: "images/projects/decifra/emails/05.webp",
            title: { pt: "E-mail Marketing · 05", en: "Email Marketing · 05" },
            subtitle: { pt: "Campanha RD Station · 600 px", en: "RD Station campaign · 600 px" },
            alt: { pt: "Captura completa do e-mail marketing 05 desenvolvido no RD Station.", en: "Full capture of RD Station email marketing design 05." },
          },
          {
            id: "dc-email-06",
            src: "images/projects/decifra/emails/06.webp",
            title: { pt: "E-mail Marketing · 06", en: "Email Marketing · 06" },
            subtitle: { pt: "Campanha RD Station · 600 px", en: "RD Station campaign · 600 px" },
            alt: { pt: "Captura completa do e-mail marketing 06 desenvolvido no RD Station.", en: "Full capture of RD Station email marketing design 06." },
          },
        ],
      },
      socialCampaigns: {
        title: {
          pt: "Anúncios & Ads",
          en: "Paid Ads",
        },
        description: {
          pt: "30 criativos para mídia paga (Feed 1:1 e Stories 9:16), incluindo variações de testes A/B para o cliente Real Padrão. Filtre por campanha abaixo e clique em ampliar para ver cada peça em tela cheia.",
          en: "30 paid social creatives (Feed 1:1 and Stories 9:16), including A/B test variations for Real Padrão. Filter by campaign below and click zoom to inspect each ad full screen.",
        },
        groups: [
          {
            id: "campanha-geral",
            label: { pt: "Campanha Geral", en: "General Campaign" },
            decks: [
              {
                id: "dc-cg-feed",
                title: { pt: "Campanha Geral · Feed", en: "General Campaign · Feed" },
                subtitle: { pt: "Feed · 3 peças · 1:1", en: "Feed · 3 pieces · 1:1" },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "cg-f1",
                    src: "images/projects/decifra/ads/campanha-geral/feed-01.webp",
                    label: { pt: "Consignado Geral · Feed", en: "General Payroll Loan · Feed" },
                    alt: { pt: "Criativo de anúncio Feed para Consignado Geral do cliente Real Padrão.", en: "Feed ad creative for Real Padrão general payroll loan." },
                  },
                  {
                    id: "cg-f2",
                    src: "images/projects/decifra/ads/campanha-geral/feed-02.webp",
                    label: { pt: "Militar · Feed", en: "Military · Feed" },
                    alt: { pt: "Criativo de anúncio Feed para público militar do cliente Real Padrão.", en: "Feed ad creative for Real Padrão military audience." },
                  },
                  {
                    id: "cg-f3",
                    src: "images/projects/decifra/ads/campanha-geral/feed-03.webp",
                    label: { pt: "Saque FGTS · Feed", en: "FGTS Advance · Feed" },
                    alt: { pt: "Criativo de anúncio Feed para Saque FGTS do cliente Real Padrão.", en: "Feed ad creative for Real Padrão FGTS advance." },
                  },
                ],
              },
              {
                id: "dc-cg-stories",
                title: { pt: "Campanha Geral · Stories", en: "General Campaign · Stories" },
                subtitle: { pt: "Stories · 3 peças · 9:16", en: "Stories · 3 pieces · 9:16" },
                aspect: "1/1",
                fit: "contain",
                slides: [
                  {
                    id: "cg-s1",
                    src: "images/projects/decifra/ads/campanha-geral/stories-01.webp",
                    label: { pt: "Consignado Geral · Stories", en: "General Payroll Loan · Stories" },
                    alt: { pt: "Criativo de anúncio Stories para Consignado Geral do cliente Real Padrão.", en: "Stories ad creative for Real Padrão general payroll loan." },
                  },
                  {
                    id: "cg-s2",
                    src: "images/projects/decifra/ads/campanha-geral/stories-02.webp",
                    label: { pt: "Militar · Stories", en: "Military · Stories" },
                    alt: { pt: "Criativo de anúncio Stories para público militar do cliente Real Padrão.", en: "Stories ad creative for Real Padrão military audience." },
                  },
                  {
                    id: "cg-s3",
                    src: "images/projects/decifra/ads/campanha-geral/stories-03.webp",
                    label: { pt: "Saque FGTS · Stories", en: "FGTS Advance · Stories" },
                    alt: { pt: "Criativo de anúncio Stories para Saque FGTS do cliente Real Padrão.", en: "Stories ad creative for Real Padrão FGTS advance." },
                  },
                ],
              },
            ],
          },
          {
            id: "genericos",
            label: { pt: "Genéricos", en: "Generic" },
            decks: [
              {
                id: "dc-ge-feed",
                title: { pt: "Ads Genéricos · Feed", en: "Generic Ads · Feed" },
                subtitle: { pt: "Feed · 3 peças · 1:1", en: "Feed · 3 pieces · 1:1" },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "ge-f1",
                    src: "images/projects/decifra/ads/genericos/feed-01.webp",
                    label: { pt: "Ad Genérico 01 · Feed", en: "Generic Ad 01 · Feed" },
                    alt: { pt: "Criativo genérico 01 em formato Feed para Real Padrão.", en: "Generic Feed ad creative 01 for Real Padrão." },
                  },
                  {
                    id: "ge-f2",
                    src: "images/projects/decifra/ads/genericos/feed-02.webp",
                    label: { pt: "Ad Genérico 02 · Feed", en: "Generic Ad 02 · Feed" },
                    alt: { pt: "Criativo genérico 02 em formato Feed para Real Padrão.", en: "Generic Feed ad creative 02 for Real Padrão." },
                  },
                  {
                    id: "ge-f3",
                    src: "images/projects/decifra/ads/genericos/feed-03.webp",
                    label: { pt: "Ad Genérico 03 · Feed", en: "Generic Ad 03 · Feed" },
                    alt: { pt: "Criativo genérico 03 em formato Feed para Real Padrão.", en: "Generic Feed ad creative 03 for Real Padrão." },
                  },
                ],
              },
              {
                id: "dc-ge-stories",
                title: { pt: "Ads Genéricos · Stories", en: "Generic Ads · Stories" },
                subtitle: { pt: "Stories · 3 peças · 9:16", en: "Stories · 3 pieces · 9:16" },
                aspect: "1/1",
                fit: "contain",
                slides: [
                  {
                    id: "ge-s1",
                    src: "images/projects/decifra/ads/genericos/stories-01.webp",
                    label: { pt: "Ad Genérico 01 · Stories", en: "Generic Ad 01 · Stories" },
                    alt: { pt: "Criativo genérico 01 em formato Stories para Real Padrão.", en: "Generic Stories ad creative 01 for Real Padrão." },
                  },
                  {
                    id: "ge-s2",
                    src: "images/projects/decifra/ads/genericos/stories-02.webp",
                    label: { pt: "Ad Genérico 02 · Stories", en: "Generic Ad 02 · Stories" },
                    alt: { pt: "Criativo genérico 02 em formato Stories para Real Padrão.", en: "Generic Stories ad creative 02 for Real Padrão." },
                  },
                  {
                    id: "ge-s3",
                    src: "images/projects/decifra/ads/genericos/stories-03.webp",
                    label: { pt: "Ad Genérico 03 · Stories", en: "Generic Ad 03 · Stories" },
                    alt: { pt: "Criativo genérico 03 em formato Stories para Real Padrão.", en: "Generic Stories ad creative 03 for Real Padrão." },
                  },
                ],
              },
            ],
          },
          {
            id: "simulador",
            label: { pt: "Simulador (A/B)", en: "Simulator (A/B)" },
            decks: [
              {
                id: "dc-sim-feed",
                title: { pt: "Simulador A/B · Feed", en: "Simulator A/B · Feed" },
                subtitle: { pt: "Feed · 6 peças · 1:1", en: "Feed · 6 pieces · 1:1" },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "sim-f1",
                    src: "images/projects/decifra/ads/simulador/feed-01.webp",
                    label: { pt: "Simulador 01 · Versão A", en: "Simulator 01 · Version A" },
                    alt: { pt: "Variação A do anúncio Feed 01 da campanha Simulador.", en: "Version A of Feed ad 01 for Simulator campaign." },
                  },
                  {
                    id: "sim-f2",
                    src: "images/projects/decifra/ads/simulador/feed-02.webp",
                    label: { pt: "Simulador 01 · Versão B", en: "Simulator 01 · Version B" },
                    alt: { pt: "Variação B do anúncio Feed 01 da campanha Simulador.", en: "Version B of Feed ad 01 for Simulator campaign." },
                  },
                  {
                    id: "sim-f3",
                    src: "images/projects/decifra/ads/simulador/feed-03.webp",
                    label: { pt: "Simulador 02 · Versão A", en: "Simulator 02 · Version A" },
                    alt: { pt: "Variação A do anúncio Feed 02 da campanha Simulador.", en: "Version A of Feed ad 02 for Simulator campaign." },
                  },
                  {
                    id: "sim-f4",
                    src: "images/projects/decifra/ads/simulador/feed-04.webp",
                    label: { pt: "Simulador 02 · Versão B", en: "Simulator 02 · Version B" },
                    alt: { pt: "Variação B do anúncio Feed 02 da campanha Simulador.", en: "Version B of Feed ad 02 for Simulator campaign." },
                  },
                  {
                    id: "sim-f5",
                    src: "images/projects/decifra/ads/simulador/feed-05.webp",
                    label: { pt: "Simulador 03 · Versão A", en: "Simulator 03 · Version A" },
                    alt: { pt: "Variação A do anúncio Feed 03 da campanha Simulador.", en: "Version A of Feed ad 03 for Simulator campaign." },
                  },
                  {
                    id: "sim-f6",
                    src: "images/projects/decifra/ads/simulador/feed-06.webp",
                    label: { pt: "Simulador 03 · Versão B", en: "Simulator 03 · Version B" },
                    alt: { pt: "Variação B do anúncio Feed 03 da campanha Simulador.", en: "Version B of Feed ad 03 for Simulator campaign." },
                  },
                ],
              },
              {
                id: "dc-sim-stories",
                title: { pt: "Simulador A/B · Stories", en: "Simulator A/B · Stories" },
                subtitle: { pt: "Stories · 5 peças · 9:16", en: "Stories · 5 pieces · 9:16" },
                aspect: "1/1",
                fit: "contain",
                slides: [
                  {
                    id: "sim-s1",
                    src: "images/projects/decifra/ads/simulador/stories-01.webp",
                    label: { pt: "Simulador 01 · Stories", en: "Simulator 01 · Stories" },
                    alt: { pt: "Anúncio Stories 01 da campanha Simulador.", en: "Stories ad 01 for Simulator campaign." },
                  },
                  {
                    id: "sim-s2",
                    src: "images/projects/decifra/ads/simulador/stories-02.webp",
                    label: { pt: "Simulador 02 · Versão A", en: "Simulator 02 · Version A" },
                    alt: { pt: "Variação A do anúncio Stories 02 da campanha Simulador.", en: "Version A of Stories ad 02 for Simulator campaign." },
                  },
                  {
                    id: "sim-s3",
                    src: "images/projects/decifra/ads/simulador/stories-03.webp",
                    label: { pt: "Simulador 02 · Versão B", en: "Simulator 02 · Version B" },
                    alt: { pt: "Variação B do anúncio Stories 02 da campanha Simulador.", en: "Version B of Stories ad 02 for Simulator campaign." },
                  },
                  {
                    id: "sim-s4",
                    src: "images/projects/decifra/ads/simulador/stories-04.webp",
                    label: { pt: "Simulador 03 · Versão A", en: "Simulator 03 · Version A" },
                    alt: { pt: "Variação A do anúncio Stories 03 da campanha Simulador.", en: "Version A of Stories ad 03 for Simulator campaign." },
                  },
                  {
                    id: "sim-s5",
                    src: "images/projects/decifra/ads/simulador/stories-05.webp",
                    label: { pt: "Simulador 03 · Versão B", en: "Simulator 03 · Version B" },
                    alt: { pt: "Variação B do anúncio Stories 03 da campanha Simulador.", en: "Version B of Stories ad 03 for Simulator campaign." },
                  },
                ],
              },
            ],
          },
          {
            id: "planilha",
            label: { pt: "Planilha Financeira", en: "Budget Spreadsheet" },
            decks: [
              {
                id: "dc-pl-feed",
                title: { pt: "Planilha Financeira · Feed", en: "Budget Spreadsheet · Feed" },
                subtitle: { pt: "Feed · 4 peças · 1:1", en: "Feed · 4 pieces · 1:1" },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "pl-f1",
                    src: "images/projects/decifra/ads/planilha-financeira/feed-01.webp",
                    label: { pt: "Planilha 01 · Feed", en: "Spreadsheet 01 · Feed" },
                    alt: { pt: "Criativo Feed 01 para campanha Planilha Financeira.", en: "Feed ad 01 for Budget Spreadsheet campaign." },
                  },
                  {
                    id: "pl-f2",
                    src: "images/projects/decifra/ads/planilha-financeira/feed-02.webp",
                    label: { pt: "Planilha 02 · Feed", en: "Spreadsheet 02 · Feed" },
                    alt: { pt: "Criativo Feed 02 para campanha Planilha Financeira.", en: "Feed ad 02 for Budget Spreadsheet campaign." },
                  },
                  {
                    id: "pl-f3",
                    src: "images/projects/decifra/ads/planilha-financeira/feed-03.webp",
                    label: { pt: "Planilha 03 · Feed", en: "Spreadsheet 03 · Feed" },
                    alt: { pt: "Criativo Feed 03 para campanha Planilha Financeira.", en: "Feed ad 03 for Budget Spreadsheet campaign." },
                  },
                  {
                    id: "pl-f4",
                    src: "images/projects/decifra/ads/planilha-financeira/feed-04.webp",
                    label: { pt: "Planilha 03 · Alternativa", en: "Spreadsheet 03 · Alternate" },
                    alt: { pt: "Variação alternativa do criativo Feed 03 para Planilha Financeira.", en: "Alternate Feed ad 03 for Budget Spreadsheet campaign." },
                  },
                ],
              },
              {
                id: "dc-pl-stories",
                title: { pt: "Planilha Financeira · Stories", en: "Budget Spreadsheet · Stories" },
                subtitle: { pt: "Stories · 3 peças · 9:16", en: "Stories · 3 pieces · 9:16" },
                aspect: "1/1",
                fit: "contain",
                slides: [
                  {
                    id: "pl-s1",
                    src: "images/projects/decifra/ads/planilha-financeira/stories-01.webp",
                    label: { pt: "Planilha 01 · Stories", en: "Spreadsheet 01 · Stories" },
                    alt: { pt: "Criativo Stories 01 para campanha Planilha Financeira.", en: "Stories ad 01 for Budget Spreadsheet campaign." },
                  },
                  {
                    id: "pl-s2",
                    src: "images/projects/decifra/ads/planilha-financeira/stories-02.webp",
                    label: { pt: "Planilha 02 · Stories", en: "Spreadsheet 02 · Stories" },
                    alt: { pt: "Criativo Stories 02 para campanha Planilha Financeira.", en: "Stories ad 02 for Budget Spreadsheet campaign." },
                  },
                  {
                    id: "pl-s3",
                    src: "images/projects/decifra/ads/planilha-financeira/stories-03.webp",
                    label: { pt: "Planilha 03 · Stories", en: "Spreadsheet 03 · Stories" },
                    alt: { pt: "Criativo Stories 03 para campanha Planilha Financeira.", en: "Stories ad 03 for Budget Spreadsheet campaign." },
                  },
                ],
              },
            ],
          },
        ],
      },
      process: {
        pt: "",
        en: "",
      },
      results: {
        pt: "",
        en: "",
      },
      highlights: {
        pt: [
          "6 landing pages completas para captura de leads",
          "6 peças de e-mail marketing no RD Station",
          "30 criativos de ads (Feed e Stories), incluindo testes A/B",
        ],
        en: [
          "6 full lead-capture landing pages",
          "6 RD Station email marketing designs",
          "30 paid ad creatives (Feed and Stories), including A/B tests",
        ],
      },
    },
  },
  {
    slug: "brownie-conceito",
    title: {
      pt: "Brownie Conceito: identidade, embalagens e recompra",
      en: "Brownie Conceito: brand identity, packaging, and repeat sales",
    },
    headline: {
      pt: "Marca artesanal de brownies feita para gerar proximidade e recompra",
      en: "Artisan brownie branding built for approachability and repeat purchases",
    },
    summary: {
      pt: "Criação de marca, embalagens e estratégia visual para transformar brownies artesanais em uma compra recorrente e acessível em Fortaleza.",
      en: "Brand identity, packaging, and visual strategy designed to turn artisan brownies into an accessible, repeat purchase in Fortaleza.",
    },
    category: "Identidade visual",
    // Temporarily featured to keep the Home 2x2 grid balanced until the 4th UX/UI case is ready
    featured: true,
    year: "2021/2022",
    role: {
      pt: "Cofundador & Designer",
      en: "Co-founder & Designer",
    },
    sector: { pt: "Alimentação / Varejo", en: "Food & Retail" },
    tags: {
      pt: ["Identidade Visual", "Branding", "Embalagens", "Direção de Arte"],
      en: ["Visual Identity", "Branding", "Packaging", "Art Direction"],
    },
    thumbnail: "images/projects/brownie-conceito/hero-cover.webp",
    heroImage: "images/projects/brownie-conceito/hero-cover.webp",
    heroAlt: {
      pt: "Brownie artesanal da Brownie Conceito servido com café em composição de capa do estudo de caso.",
      en: "Artisan brownie from Brownie Conceito served with coffee as the case study hero cover.",
    },
    placeholderLabel: {
      pt: "Capa do case Brownie Conceito",
      en: "Brownie Conceito case cover",
    },
    caseStudy: {
      isPublished: true,
      sectionHeadlines: {
        context: {
          pt: "Entre o improviso informal e o gourmet distante, faltava uma marca próxima e confiável",
          en: "Between informal sellers and distant luxury, the local market lacked an approachable, trustworthy brand",
        },
        solution: {
          pt: "Uma identidade acolhedora, embalagens próprias e comunicação leve focada no produto",
          en: "A warm visual identity, custom packaging, and product-first communication",
        },
        process: {
          pt: "Pesquisa local, escuta ativa no WhatsApp e quatro decisões que moldaram o sistema",
          en: "Local research, active listening on WhatsApp, and four decisions that shaped the system",
        },
        results: {
          pt: "15 meses de crescimento orgânico, recompra e validação direta da embalagem",
          en: "15 months of organic growth, repeat orders, and direct packaging validation",
        },
        reflection: {
          pt: "O que eu faria diferente hoje",
          en: "What I would change today",
        },
      },
      context: {
        pt: "Quando lançamos o negócio de brownies caseiros em Fortaleza, o mercado local se dividia em dois extremos: docerias com estética gourmet cara e distante, ou vendas informais sem identidade visual que passassem confiança.",
        en: "When we launched our homemade brownie business in Fortaleza, local competitors sat at two extremes: pricey, formal patisseries or informal sellers without a consistent visual identity to earn trust.",
      },
      contextParagraphs: {
        pt: [
          "Quando lançamos o negócio de brownies caseiros em Fortaleza, o mercado local se dividia em dois extremos: docerias com estética gourmet cara e distante, ou vendas informais sem identidade visual que passassem confiança.",
          "Queríamos ocupar o espaço no meio com uma marca próxima e marcante, para que quem comprasse por impulso voltasse a pedir e indicasse para outras pessoas.",
        ],
        en: [
          "When we launched our homemade brownie business in Fortaleza, local competitors sat at two extremes: pricey, formal patisseries or informal sellers without a consistent visual identity to earn trust.",
          "We wanted to sit in the middle with a friendly, memorable brand that turned impulse buyers into repeat customers who recommended us.",
        ],
      },
      contextBullets: {
        pt: [
          {
            label: "Dor do consumidor",
            text: "era difícil confiar na qualidade de doces caseiros sem recorrer a marcas que pareciam caras ou formais demais.",
          },
          {
            label: "Objetivo de negócio",
            text: "criar identidade própria, dar vontade de comprar pelo Instagram e WhatsApp e manter vendas recorrentes gastando pouco com divulgação.",
          },
        ],
        en: [
          {
            label: "Customer pain point",
            text: "hard to trust homemade sweets for quality or gifting without paying for brands that felt pricey or overly formal.",
          },
          {
            label: "Business goal",
            text: "build a recognizable identity, spark appetite on Instagram and WhatsApp, and sustain repeat sales on a lean marketing budget.",
          },
        ],
      },
      solution: {
        paragraphs: {
          pt: [
            "Criei o posicionamento Brownie Conceito juntando o nome do produto à ideia de \"nota máxima\" em qualidade. Levei essa proposta para uma identidade acolhedora, embalagens próprias e uma comunicação leve nas redes sociais.",
            "Baseei o visual em três escolhas práticas: um traço orgânico ligado ao fruto do cacau, fotos reais dos brownies e humor dosado para gerar conversa sem tirar o foco da venda. As peças abaixo são um recorte desse trabalho, que também incluiu diversos materiais sazonais, etiquetas e posts ao longo da operação.",
          ],
          en: [
            "I created the Brownie Conceito positioning by pairing the product name with the idea of a top grade (\"conceito máximo\") in quality. I carried that into a warm identity, custom packaging, and a relaxed voice on social media.",
            "The visual system rested on three practical choices: an organic line drawing tied to cacao, real product photos, and measured humor to spark conversation without losing sight of sales. The pieces below are a selection from this work, which also included seasonal menus, labels, and social posts throughout operations.",
          ],
        },
        visuals: [
          {
            id: "identidade-embalagens",
            src: "images/projects/brownie-conceito/01-identidade-e-embalagens.webp",
            plannedFile:
              "public/images/projects/brownie-conceito/01-identidade-e-embalagens.webp",
            dimensions: "1600 × 1000 px",
            aspect: "16/10",
            caption: {
              pt: "Sistema visual aplicado a embalagens e impressos de divulgação.",
              en: "Visual identity system applied across packaging and print collateral.",
            },
            alt: {
              pt: "Logotipo Brownie Conceito com ilustração de cacau acompanhado de fotos das embalagens e etiquetas impressas.",
              en: "Brownie Conceito logo with cacao illustration alongside photographs of branded packaging and printed labels.",
            },
          },
        ],
        carousels: {
          title: {
            pt: "Cardápios em Detalhe",
            en: "Menus in Detail",
          },
          description: {
            pt: "Folheie o cardápio tradicional e o cardápio de Natal publicados no Instagram e enviados no WhatsApp. Arraste para o lado, use as setas ou clique nos indicadores.",
            en: "Flip through the regular brownie menu and the seasonal Christmas menu published on Instagram and shared via WhatsApp. Swipe, use arrow keys, or click the slide controls.",
          },
          afterVisualId: "identidade-embalagens",
          decks: [
            {
              id: "cardapio-brownie",
              title: {
                pt: "Cardápio Brownie Conceito",
                en: "Brownie Conceito Menu",
              },
              subtitle: {
                pt: "Carrossel Instagram · 4:5",
                en: "Instagram Carousel · 4:5",
              },
              aspect: "4/5",
              fit: "cover",
              slides: [
                {
                  id: "brownie-01-capa",
                  src: "images/projects/brownie-conceito/cardapio-brownie/01-slide.webp",
                  label: {
                    pt: "Capa do Cardápio Brownie Conceito",
                    en: "Brownie Conceito Menu Cover",
                  },
                  alt: {
                    pt: "Capa do Cardápio Brownie Conceito com selo circular do cacau sobre fundo claro e formas orgânicas em marrom-bordô.",
                    en: "Brownie Conceito Menu cover featuring the circular cacao emblem on a light textured background with burgundy organic shapes.",
                  },
                },
                {
                  id: "brownie-02-pronta-entrega",
                  src: "images/projects/brownie-conceito/cardapio-brownie/02-slide.webp",
                  label: {
                    pt: "Pronta Entrega: Brownies, Potes & Barras",
                    en: "Ready to Deliver: Brownies, Jars & Bars",
                  },
                  alt: {
                    pt: "Lâmina Pronta Entrega listando brownie tradicional, brownie de pote, barra recheada, barra de amendoim, coração recheado e caixa de brigadeiro com foto da petisqueira.",
                    en: "Ready-to-deliver menu slide listing classic brownie, brownie jar, stuffed bar, peanut bar, stuffed heart, and brigadeiro box alongside platter photography.",
                  },
                },
                {
                  id: "brownie-03-encomenda",
                  src: "images/projects/brownie-conceito/cardapio-brownie/03-slide.webp",
                  label: {
                    pt: "Encomendas & Caixas Presenteáveis",
                    en: "Made to Order & Gift Boxes",
                  },
                  alt: {
                    pt: "Lâmina Encomenda apresentando Petisqueira, Caixa Com Amor, Caixa de Brigadeiros, Caixa Pra Sonhar e Caixa Pedido ao lado de foto de barra de chocolate e brigadeiro.",
                    en: "Made-to-order menu slide featuring Petisqueira platter and themed gift boxes next to photography of chocolate bark, strawberries, and brigadeiro.",
                  },
                },
                {
                  id: "brownie-04-informacoes",
                  src: "images/projects/brownie-conceito/cardapio-brownie/04-slide.webp",
                  label: {
                    pt: "Formas de Pagamento & Reservas",
                    en: "Payment Methods & Booking Rules",
                  },
                  alt: {
                    pt: "Lâmina de Informações Adicionais detalhando pagamento via Pix, cartão, transferência ou dinheiro e sinal mínimo de 50% para reservas e encomendas.",
                    en: "Additional information slide detailing Pix, card, bank transfer, and cash payment methods alongside the 50% deposit rule for orders.",
                  },
                },
              ],
            },
            {
              id: "cardapio-natal",
              title: {
                pt: "Cardápio de Natal",
                en: "Christmas Menu",
              },
              subtitle: {
                pt: "Carrossel Instagram · 4:5",
                en: "Instagram Carousel · 4:5",
              },
              aspect: "4/5",
              fit: "cover",
              slides: [
                {
                  id: "natal-01-capa",
                  src: "images/projects/brownie-conceito/cardapio-natal/01-capa.webp",
                  label: {
                    pt: "Capa do Cardápio de Natal",
                    en: "Christmas Menu Cover",
                  },
                  alt: {
                    pt: "Capa do Cardápio de Natal da Brownie Conceito com identidade visual festiva e logotipo da marca.",
                    en: "Brownie Conceito Christmas Menu cover featuring festive visual identity and brand logo.",
                  },
                },
                {
                  id: "natal-02-brigadeiros",
                  src: "images/projects/brownie-conceito/cardapio-natal/02-brigadeiros-natalinos.webp",
                  label: {
                    pt: "Brigadeiros Natalinos",
                    en: "Christmas Brigadeiros",
                  },
                  alt: {
                    pt: "Lâmina do Cardápio de Natal apresentando os kits de Brigadeiros Natalinos da Brownie Conceito.",
                    en: "Christmas Menu slide showing Brownie Conceito Christmas Brigadeiro gift options.",
                  },
                },
                {
                  id: "natal-03-caixa-feliz-natal",
                  src: "images/projects/brownie-conceito/cardapio-natal/03-caixa-feliz-natal.webp",
                  label: {
                    pt: "Caixa Feliz Natal",
                    en: "Merry Christmas Gift Box",
                  },
                  alt: {
                    pt: "Lâmina da Caixa Feliz Natal com opções de sabores, composição e preços da Brownie Conceito.",
                    en: "Merry Christmas Gift Box slide detailing Brownie Conceito flavors, items, and pricing.",
                  },
                },
                {
                  id: "natal-04-chocotone",
                  src: "images/projects/brownie-conceito/cardapio-natal/04-chocotone-dos-sonhos.webp",
                  label: {
                    pt: "Chocotone dos Sonhos",
                    en: "Dream Chocotone",
                  },
                  alt: {
                    pt: "Lâmina do Chocotone dos Sonhos no Cardápio de Natal da Brownie Conceito com detalhes de recheio e valor.",
                    en: "Dream Chocotone slide from Brownie Conceito Christmas Menu showing fillings and pricing.",
                  },
                },
                {
                  id: "natal-05-explosao-natalina",
                  src: "images/projects/brownie-conceito/cardapio-natal/05-explosao-natalina.webp",
                  label: {
                    pt: "Explosão Natalina",
                    en: "Holiday Explosion",
                  },
                  alt: {
                    pt: "Lâmina Explosão Natalina apresentando edição especial de brownie recheado para presente de fim de ano.",
                    en: "Holiday Explosion slide featuring a special-edition stuffed brownie gift option.",
                  },
                },
                {
                  id: "natal-06-caixa-boas-festas",
                  src: "images/projects/brownie-conceito/cardapio-natal/06-caixa-boas-festas.webp",
                  label: {
                    pt: "Caixa Boas Festas",
                    en: "Happy Holidays Gift Box",
                  },
                  alt: {
                    pt: "Lâmina da Caixa Boas Festas da Brownie Conceito com combinação de brownies artesanais para presentear.",
                    en: "Brownie Conceito Happy Holidays Gift Box slide displaying an assortment of artisan brownies for gifting.",
                  },
                },
                {
                  id: "natal-07-reservas-pagamento",
                  src: "images/projects/brownie-conceito/cardapio-natal/07-reservas-e-pagamento.webp",
                  label: {
                    pt: "Reservas e Pagamento",
                    en: "Pre-orders & Payment",
                  },
                  alt: {
                    pt: "Lâmina final do Cardápio de Natal da Brownie Conceito com prazos de encomenda, retirada e formas de pagamento.",
                    en: "Final slide of the Brownie Conceito Christmas Menu covering order deadlines, pickup, and payment methods.",
                  },
                },
              ],
            },
          ],
        },
        photoCarousel: {
          title: {
            pt: "Fotografia Autoral de Produtos",
            en: "Original Product Photography",
          },
          description: {
            pt: "Fotos feitas internamente para catálogos e redes sociais, destacando textura, brilho da cobertura e ambientação sazonal.",
            en: "In-house product photos produced for catalogs and social posts, focused on texture, glaze, and seasonal setups.",
          },
          deck: {
            id: "fotografia-produtos",
            title: {
              pt: "Galeria de Produtos — Brownie Conceito",
              en: "Product Gallery — Brownie Conceito",
            },
            subtitle: {
              pt: "Fotografia autoral · 12 registros",
              en: "In-house photography · 12 shots",
            },
            aspect: "4/5",
            fit: "cover",
            slides: [
              {
                id: "foto-01",
                src: "images/projects/brownie-conceito/fotografia-produtos/01.webp",
                label: {
                  pt: "Brownie recheado com brigadeiro rosa no prato",
                  en: "Brownie stuffed with pink strawberry brigadeiro",
                },
                alt: {
                  pt: "Brownie artesanal recheado com brigadeiro rosa servido em prato claro sobre guardanapo rosado.",
                  en: "Artisan brownie filled with pink brigadeiro plated over blush tissue paper.",
                },
              },
              {
                id: "foto-02",
                src: "images/projects/brownie-conceito/fotografia-produtos/02.webp",
                label: {
                  pt: "Brownie clássico empilhado com raspas de chocolate",
                  en: "Classic stacked brownie with chocolate shavings",
                },
                alt: {
                  pt: "Duas fatias de brownie clássico com casquinha craquelada e raspas de chocolate ao lado de xícara de café.",
                  en: "Two stacked classic brownies with crisp crackle top and chocolate shavings beside a coffee cup.",
                },
              },
              {
                id: "foto-03",
                src: "images/projects/brownie-conceito/fotografia-produtos/03.webp",
                label: {
                  pt: "Brownie com cobertura cremosa de chocolate",
                  en: "Brownie drizzled with rich chocolate ganache",
                },
                alt: {
                  pt: "Fatia generosa de brownie coberta com ganache brilhante e granulados de chocolate em prato claro.",
                  en: "Brownie slice topped with glossy chocolate ganache and chocolate flakes on a ceramic plate.",
                },
              },
              {
                id: "foto-04",
                src: "images/projects/brownie-conceito/fotografia-produtos/04.webp",
                label: {
                  pt: "Brigadeiros artesanais com chocolate em flocos",
                  en: "Artisan brigadeiros coated in chocolate flakes",
                },
                alt: {
                  pt: "Brigadeiros artesanais em forminhas claras dispostos sobre prato ondulado.",
                  en: "Handcrafted brigadeiros in paper liners arranged on a scalloped dessert plate.",
                },
              },
              {
                id: "foto-05",
                src: "images/projects/brownie-conceito/fotografia-produtos/05.webp",
                label: {
                  pt: "Petisqueira de brownies com ganache e brigadeiros",
                  en: "Brownie dipping platter close-up",
                },
                alt: {
                  pt: "Detalhe da petisqueira com cubos de brownie, caldas de chocolate ao leite e Ninho e brigadeiros.",
                  en: "Close-up of brownie platter featuring brownie bites, chocolate and milk dips, and brigadeiros.",
                },
              },
              {
                id: "foto-06",
                src: "images/projects/brownie-conceito/fotografia-produtos/06.webp",
                label: {
                  pt: "Petisqueira completa com morangos frescos",
                  en: "Complete brownie platter with fresh strawberries",
                },
                alt: {
                  pt: "Vista superior da petisqueira com brownies cortados, morangos frescos, caldas e brigadeiros sobre fundo claro.",
                  en: "Top-down view of the sharing platter with brownie bites, fresh strawberries, dips, and brigadeiros.",
                },
              },
              {
                id: "foto-07",
                src: "images/projects/brownie-conceito/fotografia-produtos/07.webp",
                label: {
                  pt: "Barra de brownie com castanhas e morangos",
                  en: "Nut-topped brownie bar with fresh strawberries",
                },
                alt: {
                  pt: "Barra artesanal de chocolate com castanhas trituradas servida sobre tábua rústica de madeira.",
                  en: "Artisan chocolate bar topped with crushed nuts served on a rustic wooden slice with strawberries.",
                },
              },
              {
                id: "foto-08",
                src: "images/projects/brownie-conceito/fotografia-produtos/08.webp",
                label: {
                  pt: "Kit de chocolates natalinos pintados à mão",
                  en: "Hand-painted Christmas chocolate gift box",
                },
                alt: {
                  pt: "Caixa branca com brownies moldados e pintados em dourado em formatos natalinos sobre cenário decorado.",
                  en: "Gift box with gold-brushed holiday-molded brownies styled against a festive Christmas backdrop.",
                },
              },
              {
                id: "foto-09",
                src: "images/projects/brownie-conceito/fotografia-produtos/09.webp",
                label: {
                  pt: "Caixa brigadeiros Feliz Natal com acabamento dourado",
                  en: "Feliz Natal custom brigadeiro gift box",
                },
                alt: {
                  pt: "Caixa presenteável formando as letras Feliz Natal em brigadeiros vermelhos e dourados com pinha e fita.",
                  en: "Gift box spelling Feliz Natal on red brigadeiros with gold lettering amid holiday decor.",
                },
              },
              {
                id: "foto-10",
                src: "images/projects/brownie-conceito/fotografia-produtos/10.webp",
                label: {
                  pt: "Chocotone dos Sonhos com cobertura trufada",
                  en: "Chocotone dos Sonhos with chocolate ganache",
                },
                alt: {
                  pt: "Chocotone artesanal coberto com ganache de chocolate e raspas servido sobre prato cerâmico com luzes natalinas.",
                  en: "Artisan chocotone topped with dripping chocolate ganache on ceramic plate with warm holiday lights.",
                },
              },
              {
                id: "foto-11",
                src: "images/projects/brownie-conceito/fotografia-produtos/11.webp",
                label: {
                  pt: "Dupla de chocotones artesanais em base rústica",
                  en: "Pair of artisan chocotones in festive setting",
                },
                alt: {
                  pt: "Dois chocotones artesanais apoiados sobre tábua de madeira cercados por luzes quentes e enfeites de Natal.",
                  en: "Two artisan chocotones presented on a wood slice surrounded by warm string lights and ornaments.",
                },
              },
              {
                id: "foto-12",
                src: "images/projects/brownie-conceito/fotografia-produtos/12.webp",
                label: {
                  pt: "Caixa Boas Festas com brownies cintados",
                  en: "Boas Festas gift box with branded wrappers",
                },
                alt: {
                  pt: "Caixa natalina reunindo chocotone, placa Feliz Natal dourada, doces moldados e brownies embalados com a cinta da marca.",
                  en: "Holiday gift box combining a mini chocotone, gold Feliz Natal plaque, chocolates, and branded brownie wraps.",
                },
              },
            ],
          },
        },
      },
      process: {
        pt: "A partir da análise de concorrentes locais e da escuta contínua no Instagram e WhatsApp, criei o símbolo do fruto do cacau, o contraste tipográfico entre serifa expressiva e sans-serif limpa e uma paleta inspirada no cacaueiro.",
        en: "Guided by local competitor analysis and ongoing feedback on Instagram and WhatsApp, I designed a cacao pod mark, paired an expressive serif with a clean sans-serif, and built a cacao-inspired palette.",
      },
      processGroups: [
        {
          title: { pt: "Investigação", en: "Research" },
          bullets: {
            pt: [
              {
                label: "Análise de mercado local",
                text: "mapeamos concorrentes em Fortaleza e vimos o mercado dividido entre o improviso amador e o gourmet inacessível. Havia espaço para uma marca próxima e bem acabada.",
              },
              {
                label: "Escuta contínua no Instagram e WhatsApp",
                text: "os comentários que os clientes mandavam depois da entrega guiaram ajustes nas fotos, na apresentação e nas combinações de sabores das campanhas seguintes.",
              },
            ],
            en: [
              {
                label: "Local competitive scan",
                text: "we mapped local Fortaleza sellers and saw visuals split between amateur improvisation and distant luxury. There was room for a friendly, well-finished brand.",
              },
              {
                label: "Continuous listening on Instagram and WhatsApp",
                text: "messages customers sent after delivery guided updates to photo angles, presentation, and flavor bundles in the following campaigns.",
              },
            ],
          },
        },
        {
          title: { pt: "Decisões de Design", en: "Design Decisions" },
          bullets: {
            pt: [
              {
                label: "Símbolo do cacau e contraste tipográfico",
                text: "desenhei a ilustração do fruto do cacau em traço simples e orgânico para remeter à matéria-prima, combinando BROWNIE em serifa expressiva e CONCEITO em sans-serif limpa e espaçada.",
              },
              {
                label: "Paleta extraída do cacaueiro",
                text: "substituí tons pastéis genéricos de confeitaria por creme suave, rosado terroso, marrom-bordô profundo e laranja quente inspirados no fruto e na árvore do cacau.",
              },
              {
                label: "Proporção 1:9 entre humor e venda",
                text: "para evitar que o perfil virasse uma página genérica de memes, defini a regra editorial de publicar 1 conteúdo bem-humorado a cada 9 posts informativos, de produto ou de oferta.",
              },
              {
                label: "Identidade modular por datas sazonais",
                text: "criei layouts dedicados para Dia das Mães, Namorados e Natal, mantendo paleta e tipografia da marca reconhecíveis mesmo em campanhas temáticas.",
              },
            ],
            en: [
              {
                label: "Cacao pod mark and typographic contrast",
                text: "I illustrated a clean, organic cacao pod to anchor the brand in its raw ingredient, pairing an expressive serif for BROWNIE with a tracked, geometric sans-serif for CONCEITO.",
              },
              {
                label: "Cacao-inspired color palette",
                text: "instead of generic pastel bakery tones, I drew soft cream, earthy blush, deep chocolate burgundy, and warm cacao orange directly from the fruit and tree.",
              },
              {
                label: "1:9 humor-to-product editorial ratio",
                text: "to prevent the feed from turning into a generic meme page, I set a strict cadence of 1 lighthearted humor post for every 9 product, informational, or sales posts.",
              },
              {
                label: "Modular seasonal templates",
                text: "I designed dedicated campaign themes for Mother's Day, Valentine's Day, and Christmas while keeping core brand colors and typography consistent.",
              },
            ],
          },
        },
        {
          title: { pt: "Validação e Ajustes", en: "Validation & Iteration" },
          bullets: {
            pt: [
              {
                text: "Fotos em close do brownie com legendas mais leves geraram mais respostas do que artes institucionais. Por isso, priorizamos fotos reais do produto nos catálogos.",
              },
            ],
            en: [
              {
                text: "Close-up product shots with casual captions got more replies than promotional graphics, so we put real photos first across our catalogs.",
              },
            ],
          },
        },
      ],
      brandIdentity: {
        title: {
          pt: "Construção da Marca, Paleta & Tipografia",
          en: "Brand Architecture, Palette & Typography",
        },
        subtitle: {
          pt: "Sistema visual estruturado com o símbolo do cacau, quatro cores extraídas da matéria-prima e pareamento tipográfico entre serifa expressiva e sans-serif geométrica.",
          en: "Visual system built around the cacao pod emblem, four ingredient-derived swatches, and a contrast pairing of expressive serif with geometric sans-serif.",
        },
        logosLabel: {
          pt: "Logotipo & Selo",
          en: "Primary Logo & Seal",
        },
        paletteLabel: {
          pt: "Paleta Oficial",
          en: "Official Color Palette",
        },
        typographyLabel: {
          pt: "Hierarquia Tipográfica",
          en: "Typography Hierarchy",
        },
        logos: [
          {
            id: "logo-principal",
            src: "images/projects/brownie-conceito/logos/logo-principal.png",
            title: {
              pt: "Logotipo Principal",
              en: "Primary Wordmark",
            },
            caption: {
              pt: "Aplicação vertical com o fruto do cacau sobre o contraste entre serifa e sans-serif.",
              en: "Stacked lockup pairing the cacao pod mark with contrasting serif and sans-serif lettering.",
            },
            alt: {
              pt: "Logotipo principal da Brownie Conceito em marrom-bordô sobre fundo claro.",
              en: "Primary Brownie Conceito wordmark in deep burgundy on a light surface.",
            },
          },
          {
            id: "selo-circular",
            src: "images/projects/brownie-conceito/logos/selo-circular.png",
            title: {
              pt: "Selo Circular",
              en: "Circular Seal",
            },
            caption: {
              pt: "Versão compacta desenhada para lacres de embalagem, adesivos e foto de perfil.",
              en: "Compact badge designed for packaging seals, stickers, and social avatars.",
            },
            alt: {
              pt: "Selo circular da Brownie Conceito com fruto do cacau centralizado dentro do anel tipográfico.",
              en: "Brownie Conceito circular seal featuring the cacao pod centered inside the curved wordmark.",
            },
          },
        ],
        palette: [
          {
            token: "bc-cream",
            name: { pt: "Creme Suave", en: "Soft Cream" },
            hex: "#F4DDDE",
            rgb: "R244 G221 B222",
          },
          {
            token: "bc-blush",
            name: { pt: "Rosado Terroso", en: "Earthy Blush" },
            hex: "#D6BAAE",
            rgb: "R214 G186 B174",
          },
          {
            token: "bc-burgundy",
            name: { pt: "Marrom-Bordô", en: "Deep Burgundy" },
            hex: "#511424",
            rgb: "R81 G20 B36",
          },
          {
            token: "bc-orange",
            name: { pt: "Laranja Quente", en: "Warm Cacao Orange" },
            hex: "#F4A260",
            rgb: "R244 G162 B96",
          },
        ],
        mockups: {
          label: {
            pt: "Aplicações & Mockups",
            en: "Applications & Mockups",
          },
          src: "images/projects/brownie-conceito/mockups-bento.webp",
          caption: {
            pt: "Desdobramento da identidade em materiais físicos e pontos de contato: avental bordô, placa circular de fachada, copos térmicos para viagem, bloco espiral e cartões impressos.",
            en: "Brand applications across physical touchpoints: burgundy apron, circular storefront sign, takeaway cups, spiral notebook, and printed cards.",
          },
          alt: {
            pt: "Bento grid com mockups da Brownie Conceito exibindo avental bordô, placa circular externa, dois copos térmicos, bloco espiral e cartões de contato.",
            en: "Bento grid showcase of Brownie Conceito mockups featuring a burgundy apron, circular facade sign, two takeaway cups, spiral notebook, and contact cards.",
          },
        },
        typography: [
          {
            id: "casual-regular",
            name: "Casual Regular",
            role: {
              pt: "Títulos & Display",
              en: "Titles & Display",
            },
            variant: "serif",
            sampleText: "The quick brown fox jumps over the lazy dog",
          },
          {
            id: "gilroy-regular",
            name: "Gilroy Regular",
            role: {
              pt: "Apoio & Leitura",
              en: "Body & Supporting",
            },
            variant: "sans-regular",
            sampleText: "The quick brown fox jumps over the lazy dog.",
            numerals: "12345678090",
          },
          {
            id: "gilroy-bold",
            name: "Gilroy Bold",
            role: {
              pt: "Ênfase & Números",
              en: "Emphasis & Pricing",
            },
            variant: "sans-bold",
            sampleText: "The quick brown fox jumps over the lazy dog.",
            numerals: "12345678090",
          },
        ],
      },
      results: {
        pt: "Entre fevereiro de 2021 e maio de 2022 (15 meses ativos no Instagram), a identidade e o conteúdo construíram a marca de forma orgânica em Fortaleza:",
        en: "Between February 2021 and May 2022 (15 active months on Instagram), the identity and content grew the brand organically in Fortaleza:",
      },
      resultsBullets: {
        pt: [
          {
            label: "Perfil organizado para tirar dúvidas",
            text: "221 posts publicados e 9 destaques fixos (horários, dúvidas frequentes, bastidores, produção e feedbacks) para responder o básico antes mesmo do cliente chamar no WhatsApp.",
          },
          {
            label: "Alcance e engajamento orgânicos",
            text: "448 seguidores orgânicos que permaneceram mesmo após pausar as postagens, com média de 85 a 190 curtidas no feed e Reels entre 2.900 e 3.900 visualizações (alguns chegando a 180–250 curtidas e 15–32 comentários).",
          },
          {
            label: "Embalagem validada e recompra",
            text: "mensagens espontâneas no WhatsApp e no Instagram citaram a embalagem como diferencial e trouxeram recompra e indicações nos Stories.",
          },
        ],
        en: [
          {
            label: "Self-service profile setup",
            text: "221 posts published and 9 pinned highlights (hours, FAQs, behind the scenes, baking, and reviews) so buyers found basic answers before messaging on WhatsApp.",
          },
          {
            label: "Organic reach and engagement",
            text: "448 organic followers who stayed even after posting paused, averaging 85 to 190 likes per feed post and 2,900 to 3,900 Reel views (standout videos hit 180 to 250 likes and 15 to 32 comments).",
          },
          {
            label: "Packaging validation and repeat orders",
            text: "unsolicited messages on WhatsApp and Instagram singled out the packaging as a differentiator and confirmed repeat purchases and Story mentions.",
          },
        ],
      },
      testimonials: {
        quoteAccent: "bc-orange",
        note: {
          pt: "Depoimentos reais recebidos durante a operação, atribuídos pelo canal de contato para preservar a privacidade dos compradores.",
          en: "Real feedback received during operations, attributed by channel to protect customer privacy.",
        },
        items: [
          {
            quote: {
              pt: "O cuidado de vocês com a embalagem faz toda diferença. O sabor é muito bom.",
              en: "Your care with the packaging makes all the difference. The flavor is so good.",
            },
            source: {
              pt: "Cliente em menção nos Stories do Instagram",
              en: "Customer mention on Instagram Stories",
            },
          },
          {
            quote: {
              pt: "A embalagem é linda e o brownie é maravilhoso. São perfeitos, já quero mais.",
              en: "The packaging is gorgeous and the brownie is amazing. They are perfect, I already want more.",
            },
            source: {
              pt: "Cliente via WhatsApp",
              en: "Customer via WhatsApp",
            },
          },
          {
            quote: {
              pt: "Esse foi o melhor brownie que já comi! Virei cliente, já quero mais.",
              en: "This was the best brownie I have ever had! I am a regular now, already want more.",
            },
            source: {
              pt: "Cliente via Direct do Instagram",
              en: "Customer via Instagram DM",
            },
          },
        ],
      },
      reflection: {
        pt: [
          {
            label: "Centralizar o fluxo de pedido em uma vitrine web própria",
            text: "na época, os catálogos ficavam divididos entre Instagram, WhatsApp e cardápios sazonais estáticos. Hoje eu projetaria uma página de vendas estilo delivery (mobile-first) com catálogo interativo para reduzir atrito na escolha e no fechamento do pedido.",
          },
          {
            label: "Estruturar o calendário editorial e aprofundar a estratégia de social media",
            text: "organizaria melhor a frequência das postagens e estudaria social media mais cedo para testar formatos, horários e o que realmente convertia em pedido.",
          },
          {
            label: "Simplificar o traço mantendo a escuta ativa",
            text: "hoje eu simplificaria o traço do cacau para funcionar melhor em etiquetas pequenas e melhoraria o contraste de cores e textos nos cardápios digitais. O principal aprendizado continua o mesmo: ouvir clientes reais para guiar oferta e design.",
          },
        ],
        en: [
          {
            label: "Centralize ordering in a dedicated web storefront",
            text: "at the time, menus were split across Instagram, WhatsApp, and static seasonal menus. Today, I would design a mobile-first delivery-style storefront with an interactive catalog to reduce ordering friction.",
          },
          {
            label: "Structure the content calendar and deepen social media strategy",
            text: "I would organize posting cadence more systematically and invest earlier in social media analytics to test formats, timing, and conversion drivers.",
          },
          {
            label: "Simplify the mark while keeping customer listening",
            text: "today I would simplify the cacao linework so it prints cleanly on small stickers and improve color and text contrast in the digital menus. The main lesson stays the same: listen to real customers to guide both the product and the design.",
          },
        ],
      },
      highlights: {
        pt: [
          "Identidade visual completa inspirada no cacau (símbolo, paleta e tipografia)",
          "Embalagens, etiquetas, impressos e cardápios sazonais (Dia das Mães, Namorados e Natal)",
          "221 posts orgânicos (regra editorial 1:9) com 2.900 a 3.900 visualizações médias em Reels",
          "Feedbacks reais destacando a embalagem como diferencial para fidelização e recompra",
        ],
        en: [
          "Full cacao-inspired visual identity (brand mark, color palette, and typography)",
          "Packaging, labels, print collateral, and seasonal menus (Mother's Day, Valentine's, Christmas)",
          "221 organic posts (1:9 editorial ratio) averaging 2,900 to 3,900 organic Reel views",
          "Real customer feedback praising the packaging and confirming repeat orders",
        ],
      },
    },
  },
  {
    slug: "atletica-soberana",
    title: {
      pt: "Atlética Soberana: redesign, mascote e manual",
      en: "Atlética Soberana: redesign, mascot, and brand guide",
    },
    headline: {
      pt: "Redesign de marca e sistema visual para profissionalizar a Atlética Soberana",
      en: "Brand redesign and visual system to modernize Atlética Soberana",
    },
    summary: {
      pt: "Redesign de marca, mascote e manual de identidade visual para unificar vestuário, eventos e redes sociais da atlética de Odontologia da Unichristus.",
      en: "Brand redesign, mascot illustration, and brand guidelines unifying apparel, events, and social media for Unichristus Dentistry's student athletic association.",
    },
    category: "Identidade visual",
    featured: false,
    year: "2021",
    role: {
      pt: "Designer Gráfico & Ilustrador",
      en: "Graphic Designer & Illustrator",
    },
    sector: {
      pt: "Educação / Esportes Universitários",
      en: "Education / University Sports",
    },
    tags: {
      pt: ["Identidade Visual", "Redesign", "Mascote", "Manual de Marca"],
      en: ["Visual Identity", "Redesign", "Mascot", "Brand Guidelines"],
    },
    thumbnail: "images/projects/atletica-soberana/cover.webp",
    heroImage: "images/projects/atletica-soberana/hero-cover.webp",
    heroAlt: {
      pt: "Emblema redesenhado da Atlética Soberana com cobra coroada em roxo, preto e amarelo sobre fundo escuro texturizado.",
      en: "Redesigned Atlética Soberana emblem featuring a crowned cobra in purple, black, and yellow on a dark textured background.",
    },
    placeholderLabel: {
      pt: "Capa Atlética Soberana — hero-cover.webp (1920 × 1080 px)",
      en: "Atlética Soberana cover — hero-cover.webp (1920 × 1080 px)",
    },
    caseStudy: {
      isPublished: true,
      processBeforeSolution: true,
      sectionHeadlines: {
        context: {
          pt: "Uma nova identidade para a gestão seguinte da atlética",
          en: "A new identity for the association's next term",
        },
        solution: {
          pt: "Uma nova identidade que representa uma atlética soberana",
          en: "A new identity that represents a sovereign athletic association",
        },
        process: {
          pt: "Do esboço manual à versão final da marca",
          en: "From freehand sketches to the final brand mark",
        },
        results: {
          pt: "Entrega completa em 4 semanas e materiais prontos para produção",
          en: "Full delivery in 4 weeks and production-ready materials",
        },
        reflection: {
          pt: "O que simplificaria hoje para estamparia e longevidade digital",
          en: "What I would simplify today for production and digital longevity",
        },
      },
      context: {
        pt: "Com dois anos de atuação no curso de Odontologia da Unichristus, a Atlética Soberana usava uma marca antiga em baixa resolução, com visual amador e sem variações para estamparia ou redes sociais.",
        en: "Two years into representing Dentistry students at Unichristus, Atlética Soberana was operating with a low-resolution, amateur legacy logo that lacked proper variations for apparel printing or social media.",
      },
      contextParagraphs: {
        pt: [
          "Com dois anos de atuação no curso de Odontologia da Unichristus, a Atlética Soberana usava uma marca antiga em baixa resolução, com visual amador e sem variações para estamparia ou redes sociais.",
          "Para a nova gestão do ano seguinte, a diretoria queria um redesign completo que passasse força, organização e presença, sem perder o clima divertido e próximo entre os estudantes.",
        ],
        en: [
          "Two years into representing Dentistry students at Unichristus, Atlética Soberana was operating with a low-resolution, amateur legacy logo that lacked proper variations for apparel printing or social media.",
          "Ahead of a new leadership term, the board needed a complete redesign that conveyed strength, organization, and sovereignty without losing the fun, welcoming spirit among students.",
        ],
      },
      contextBullets: {
        pt: [
          {
            label: "Dor do cliente",
            text: "logotipo original difícil de reproduzir em uniformes e brindes, além da falta de padronização visual entre peças físicas e digitais.",
          },
          {
            label: "Objetivo do projeto",
            text: "redesenhar o mascote e a assinatura da marca com acabamento profissional, criar um guia de uso claro e levar a identidade para todas as peças físicas e digitais da atlética.",
          },
        ],
        en: [
          {
            label: "Client pain point",
            text: "an original logo that was hard to reproduce cleanly across jerseys and merchandise, paired with no visual consistency across physical and digital touchpoints.",
          },
          {
            label: "Project goal",
            text: "redraw the mascot and wordmark with a polished finish, establish clear usage rules, and roll out the identity across all physical and digital pieces.",
          },
        ],
      },
      solution: {
        paragraphs: {
          pt: [
            "Estruturei um sistema visual completo em torno dos dois símbolos centrais da atlética: a cobra (elegância e força, ligada ao slogan “O bote é fatal”) e a coroa (soberania e liderança). A marca ganhou versões adaptáveis (Vertical 01, Vertical 02, Horizontal e Símbolo) e regras de positivo e negativo para funcionar do bordado em bonés aos templates do Instagram.",
            "As peças abaixo são um recorte desse sistema, que também incluiu uniformes de basquete e futebol, camisas de diretoria, bodies de natação feminina, jaqueta colegial, moletom com capuz, tirantes, canecas metálicas, bonés, bandeirões, bandanas, crachás e posts para redes sociais.",
          ],
          en: [
            "I built a complete visual system around the association's two core symbols: the cobra (elegance and strength, tied to the motto “O bote é fatal”) and the crown (sovereignty and leadership). The logo received four adaptable lockups (Vertical 01, Vertical 02, Horizontal, and Symbol) plus positive and negative rules so it holds up from cap embroidery to Instagram templates.",
            "The pieces below are a selection from this system, which also included basketball and soccer kits, board shirts, women's swimwear bodysuits, varsity jackets, hoodies, lanyards, metal mugs, caps, large flags, bandanas, ID badges, and social media posts.",
          ],
        },
        beforeAfter: {
          title: {
            pt: "Antes & Depois do Redesign",
            en: "Before & After the Redesign",
          },
          subtitle: {
            pt: "Compare a marca anterior (em baixa resolução) com o novo emblema oficial da Atlética Soberana.",
            en: "Compare the legacy low-resolution logo with the redesigned official Atlética Soberana emblem.",
          },
          beforeSrc: "images/projects/atletica-soberana/logos/comparacao-antes.png",
          afterSrc: "images/projects/atletica-soberana/logos/comparacao-depois.png",
          beforeLabel: {
            pt: "Antes · Marca anterior",
            en: "Before · Legacy logo",
          },
          afterLabel: {
            pt: "Depois · Nova marca",
            en: "After · Redesigned mark",
          },
          beforeAlt: {
            pt: "Logotipo antigo circular da Atlética Soberana em roxo e preto.",
            en: "Legacy circular Atlética Soberana logo in purple and black.",
          },
          afterAlt: {
            pt: "Novo emblema redesenhado da Atlética Soberana com cobra coroada em roxo, preto, gelo e amarelo.",
            en: "Redesigned Atlética Soberana emblem featuring a crowned cobra in purple, black, ice white, and yellow.",
          },
        },
        photoCarousel: {
          title: {
            pt: "Aplicações em Detalhe",
            en: "Applications in Detail",
          },
          description: {
            pt: "Veja os mockups físicos, peças digitais e a animação dos bonés no slideshow. Use as setas, deslize no mobile, clique nos indicadores ou amplie em tela cheia.",
            en: "Browse the physical mockups, digital posts, and animated cap variations in the slideshow. Use the arrows, swipe on mobile, click the indicators, or zoom full screen.",
          },
          displayMode: "slideshow",
          deck: {
            id: "aplicacoes-soberana",
            title: {
              pt: "Aplicações da Marca — Atlética Soberana",
              en: "Brand Applications — Atlética Soberana",
            },
            subtitle: {
              pt: "Slideshow de aplicações · 12 peças",
              en: "Applications slideshow · 12 pieces",
            },
            aspect: "16/10",
            fit: "contain",
            slides: [
              {
                id: "aplicacoes-00",
                src: "images/projects/atletica-soberana/aplicacoes/00-bandeirao.webp",
                label: {
                  pt: "01. Bandeirão Oficial",
                  en: "01. Official Stadium Flag",
                },
                alt: {
                  pt: "Bandeirão roxo da Atlética Soberana hasteado em ginásio com o emblema central da cobra coroada e textura pincelada.",
                  en: "Purple Atlética Soberana stadium flag waving inside an arena featuring the central crowned cobra emblem and brushstroke texture.",
                },
              },
              {
                id: "aplicacoes-01",
                src: "images/projects/atletica-soberana/aplicacoes/01-camiseta-e-bone.webp",
                label: {
                  pt: "02. Camiseta Casual & Boné Dad Hat",
                  en: "02. Casual T-Shirt & Dad Hat",
                },
                alt: {
                  pt: "Camiseta preta casual com o emblema da cobra e tipografia SOBERANA em contorno ao lado de boné escuro com bordado frontal sobre fundo roxo.",
                  en: "Black casual t-shirt featuring outlined SOBERANA lettering paired with the cobra crest next to an embroidered dark cap over a purple backdrop.",
                },
              },
              {
                id: "aplicacoes-02",
                src: "images/projects/atletica-soberana/aplicacoes/02-camisa-diretoria.webp",
                label: {
                  pt: "03. Camisa Oficial da Diretoria",
                  en: "03. Official Board Jersey",
                },
                alt: {
                  pt: "Frente e costas da camisa roxa da diretoria com escamas em degradê, ilustração da cobra, assinatura horizontal e frase O bote é fatal.",
                  en: "Front and back of the purple board jersey displaying gradient scales, cobra illustration, horizontal logo, and O bote é fatal motto.",
                },
              },
              {
                id: "aplicacoes-03",
                src: "images/projects/atletica-soberana/aplicacoes/03-uniforme-futebol.webp",
                label: {
                  pt: "04. Uniforme de Futebol",
                  en: "04. Soccer Kit",
                },
                alt: {
                  pt: "Conjunto de futebol roxo e preto com textura hexagonal nos ombros, escudo no peito e numeração nas costas.",
                  en: "Purple and black soccer jersey and shorts featuring a hexagonal shoulder fade, chest crest, and back number.",
                },
              },
              {
                id: "aplicacoes-04",
                src: "images/projects/atletica-soberana/aplicacoes/04-uniforme-basquete.webp",
                label: {
                  pt: "05. Uniforme de Basquete",
                  en: "05. Basketball Kit",
                },
                alt: {
                  pt: "Regata e bermuda de basquete roxas e pretas com detalhes laterais brancos, degradê hexagonal e assinatura Soberana.",
                  en: "Sleeveless purple and black basketball jersey and shorts with white side accents, hexagonal gradient, and Soberana mark.",
                },
              },
              {
                id: "aplicacoes-05",
                src: "images/projects/atletica-soberana/aplicacoes/05-jaqueta-e-moletom.webp",
                label: {
                  pt: "06. Jaqueta Colegial & Moletom com Capuz",
                  en: "06. Varsity Jacket & Hoodie",
                },
                alt: {
                  pt: "Jaqueta college preta com mangas roxas e punhos listrados ao lado de moletom preto canguru com a logo horizontal no peito.",
                  en: "Black varsity jacket with purple sleeves and striped trim beside a black pullover hoodie featuring the horizontal logo.",
                },
              },
              {
                id: "aplicacoes-06",
                src: "images/projects/atletica-soberana/aplicacoes/06-body-feminino.webp",
                label: {
                  pt: "07. Body Feminino",
                  en: "07. Women's Bodysuit",
                },
                alt: {
                  pt: "Body preto feminino com a assinatura horizontal da Atlética Soberana centralizada sobre fundo claro com pinceladas roxas.",
                  en: "Black women's bodysuit displaying the centered horizontal Atlética Soberana lockup against purple brushstroke accents.",
                },
              },
              {
                id: "aplicacoes-07",
                src: "images/projects/atletica-soberana/aplicacoes/07-canecas-e-tirantes.webp",
                label: {
                  pt: "08. Canecas Metálicas & Tirantes",
                  en: "08. Metal Mugs & Lanyards",
                },
                alt: {
                  pt: "Duas versões de canecas metálicas (roxa e preta) com a frase Veneno de cobra pra nós é drink e tirantes estampados com a textura da marca.",
                  en: "Two metal mug variants (purple and black) with the motto and emblem alongside custom-printed lanyards.",
                },
              },
              {
                id: "aplicacoes-08",
                src: "images/projects/atletica-soberana/aplicacoes/08-cracha-e-carteirinha.webp",
                label: {
                  pt: "09. Crachá & Carteirinha de Associado",
                  en: "09. ID Badge & Membership Card",
                },
                alt: {
                  pt: "Aplicação da identidade visual em crachá com tirante personalizado e carteirinha de associado frente e verso.",
                  en: "Visual identity applied to a lanyard event badge and front/back student association membership card.",
                },
              },
              {
                id: "aplicacoes-09",
                src: "images/projects/atletica-soberana/aplicacoes/09-social-boas-vindas.webp",
                label: {
                  pt: "10. Instagram — Boas-Vindas & Esportes",
                  en: "10. Instagram — Welcome & Sports Posts",
                },
                alt: {
                  pt: "Grade de templates para Instagram com posts de boas-vindas aos calouros, slogan O bote é fatal e divulgação de modalidades esportivas.",
                  en: "Grid of Instagram post templates covering freshman welcome announcements, the motto, and sports team rosters.",
                },
              },
              {
                id: "aplicacoes-10",
                src: "images/projects/atletica-soberana/aplicacoes/10-social-interatleticas.webp",
                label: {
                  pt: "11. Instagram — Interatléticas, Kit & Recrutamento",
                  en: "11. Instagram — Games, Kit & Recruitment",
                },
                alt: {
                  pt: "Grade de posts para redes sociais divulgando jogos interatléticas, venda do kit caneca com tirante e processo seletivo de novos membros.",
                  en: "Social media template grid featuring inter-association match cards, mug-and-lanyard kit promos, and open recruitment.",
                },
              },
              {
                id: "bone-animado",
                src: "images/projects/atletica-soberana/aplicacoes/bone-animado.webp",
                staticSrc:
                  "images/projects/atletica-soberana/aplicacoes/bone-static.webp",
                label: {
                  pt: "12. Bonés Snapback (3 Variações)",
                  en: "12. Snapback Caps (3 Colorways)",
                },
                alt: {
                  pt: "Animação em loop apresentando três variações de bonés snapback da Atlética Soberana (roxo com aba preta, branco com aba roxa e preto com detalhes roxos).",
                  en: "Looping animation showing three Atlética Soberana snapback cap colorways (purple with black brim, white with purple brim, and black with purple accents).",
                },
              },
            ],
          },
        },
      },
      process: {
        pt: "Redesenhei o mascote (cobra + coroa) em 4 etapas até chegar às assinaturas adaptáveis, adicionei o amarelo à paleta original para ganhar contraste e documentei regras de uso, texturas próprias e aplicações.",
        en: "I redrew the cobra-and-crown mascot across 4 stages into adaptable lockups, added yellow to the legacy palette for contrast, and documented usage rules, custom textures, and rollouts.",
      },
      processGroups: [
        {
          title: {
            pt: "Investigação",
            en: "Research",
          },
          bullets: {
            pt: [
              {
                label: "Briefing e referências de atléticas",
                text: "alinhei com a presidência os atributos centrais da gestão (líder, extrovertida, criativa e unida) e analisei outras atléticas universitárias para diferenciar o traço da Soberana no cenário local.",
              },
            ],
            en: [
              {
                label: "Board briefing and competitive scan",
                text: "aligned core personality traits with leadership (leader, extroverted, creative, united) and reviewed rival university athletic brands to ensure Soberana stood out visually.",
              },
            ],
          },
        },
        {
          title: {
            pt: "Decisões de Design",
            en: "Design Decisions",
          },
          bullets: {
            pt: [
              {
                label: "Construção em 4 estágios do mascote",
                text: "parti de esboços manuais livres para estruturar o arco de proteção, equilibrei a leitura do lettering SOBERANA sobre a cobra e finalizei o vetor em alto contraste com 3 assinaturas adaptáveis.",
              },
              {
                label: "Expansão da paleta",
                text: "mantive a base original em roxo, preto e branco/gelo e adicionei o amarelo para dar contraste em chamadas digitais e peças esportivas.",
              },
              {
                label: "Tipografia e texturas próprias",
                text: "combinei Evogria, Frederick Sans e Madjoe para títulos e frases de impacto com a fonte Lexend nos textos de apoio pela alta legibilidade, além de duas texturas exclusivas (escamas de cobra e traço brush em 120°).",
              },
              {
                label: "Regras de uso e produção",
                text: "documentei área de proteção, redução máxima (40 mm, 35 mm e 16 mm), usos incorretos e especificações CMYK, Pantone, RGB e Hexadecimal para garantir fidelidade com fornecedores.",
              },
            ],
            en: [
              {
                label: "4-stage mascot construction",
                text: "progressed from freehand pencil sketches to a structured circular arch, balanced SOBERANA lettering legibility over the cobra, and finalized high-contrast vectors across 3 adaptable lockups.",
              },
              {
                label: "Palette expansion",
                text: "kept the legacy purple, black, and white base while adding yellow for contrast on digital posts and sportswear.",
              },
              {
                label: "Typography and custom textures",
                text: "paired Evogria, Frederick Sans, and Madjoe for athletic headlines with Lexend for readable body copy, alongside two custom textures (gradient cobra scales and a 120-degree brush stroke).",
              },
              {
                label: "Usage and production rules",
                text: "documented clear space, minimum print sizes (40 mm, 35 mm, and 16 mm), misuse rules, and CMYK, Pantone, RGB, and Hex specs for reliable vendor production.",
              },
            ],
          },
        },
      ],
      symbolEvolution: {
        title: {
          pt: "Evolução do Símbolo em 4 Estágios",
          en: "Symbol Evolution in 4 Stages",
        },
        subtitle: {
          pt: "Do primeiro rascunho em grafite à construção geométrica do arco, vetorização em alto contraste e fechamento colorido do emblema.",
          en: "From initial pencil sketch to geometric arch structure, high-contrast vector linework, and final full-color emblem.",
        },
        steps: [
          {
            id: "evolucao-01",
            step: "01",
            src: "images/projects/atletica-soberana/evolucao/evolucao-01.webp",
            plannedFile: "evolucao/evolucao-01.webp",
            title: {
              pt: "Primeiro esboço manual",
              en: "Initial hand sketch",
            },
            caption: {
              pt: "Estudo livre em grafite para definir postura da cobra, coroa e energia do mascote.",
              en: "Freehand graphite exploration defining the cobra's stance, crown placement, and mascot energy.",
            },
            alt: {
              pt: "Primeiro esboço manual a lápis da cobra coroada da Atlética Soberana.",
              en: "Initial hand-drawn pencil sketch of the crowned cobra mascot for Atlética Soberana.",
            },
          },
          {
            id: "evolucao-02",
            step: "02",
            src: "images/projects/atletica-soberana/evolucao/evolucao-02.webp",
            plannedFile: "evolucao/evolucao-02.webp",
            title: {
              pt: "Estrutura com arco e formas",
              en: "Arch and form structure",
            },
            caption: {
              pt: "Traçado das formas de proteção, proporção do escudo circular e leitura do lettering.",
              en: "Geometric construction of the circular shield arch and proportional balance for the lettering.",
            },
            alt: {
              pt: "Construção estrutural com arco de proteção e linhas-guia geométricas do emblema.",
              en: "Structural wireframe drawing showing the circular arch and geometric guidelines of the emblem.",
            },
          },
          {
            id: "evolucao-03",
            step: "03",
            src: "images/projects/atletica-soberana/evolucao/evolucao-03.webp",
            plannedFile: "evolucao/evolucao-03.webp",
            title: {
              pt: "Vetor pré-finalizado em P&B",
              en: "Black-and-white pre-final vector",
            },
            caption: {
              pt: "Validação de contrastes, espessuras de contorno e leitura mínima em preto e branco.",
              en: "Validation of contrast, stroke weights, and legibility in monochrome before color application.",
            },
            alt: {
              pt: "Versão vetorial pré-finalizada em preto e branco do mascote e da tipografia Soberana.",
              en: "Pre-final black-and-white vector artwork of the mascot and Soberana lettering.",
            },
          },
          {
            id: "evolucao-04",
            step: "04",
            src: "images/projects/atletica-soberana/evolucao/evolucao-04.webp",
            plannedFile: "evolucao/evolucao-04.webp",
            title: {
              pt: "Emblema final colorido",
              en: "Final colored emblem",
            },
            caption: {
              pt: "Fechamento final com os 3 tons de roxo, contornos definidos e detalhes em amarelo para contraste.",
              en: "Final emblem with three purple shades, crisp outlines, and yellow accents for contrast.",
            },
            alt: {
              pt: "Emblema final colorido da Atlética Soberana em roxo, preto, gelo e amarelo.",
              en: "Final colored emblem of Atlética Soberana in purple, black, ice white, and yellow.",
            },
          },
        ],
      },
      brandIdentity: {
        title: {
          pt: "Construção da Marca, Paleta & Tipografia",
          en: "Brand Architecture, Palette & Typography",
        },
        subtitle: {
          pt: "Quatro assinaturas responsivas para diferentes superfícies de impressão, paleta oficial de 6 cores e sistema tipográfico para peças esportivas e digitais.",
          en: "Four responsive logo lockups for varied print surfaces, official 6-color palette, and typographic system built for sportswear and digital channels.",
        },
        enableLogoSurfaceToggle: true,
        logosLabel: {
          pt: "Variações do Logotipo (4 Assinaturas)",
          en: "Logo Variations (4 Lockups)",
        },
        paletteLabel: {
          pt: "Paleta Oficial (6 Cores)",
          en: "Official Palette (6 Colors)",
        },
        typographyLabel: {
          pt: "Hierarquia Tipográfica",
          en: "Typography Hierarchy",
        },
        logos: [
          {
            id: "vertical-01",
            src: "images/projects/atletica-soberana/logos/vertical-01.png",
            plannedFile: "logos/vertical-01.png",
            title: {
              pt: "Vertical 01 (Completa)",
              en: "Vertical 01 (Primary Full)",
            },
            caption: {
              pt: "Assinatura principal com emblema da cobra coroada e lettering completo; redução mínima recomendada de 40 mm.",
              en: "Primary lockup combining the crowned cobra emblem and full wordmark; 40 mm minimum width.",
            },
            alt: {
              pt: "Logotipo Vertical 01 completo da Atlética Soberana.",
              en: "Full Vertical 01 primary logo of Atlética Soberana.",
            },
          },
          {
            id: "vertical-02",
            src: "images/projects/atletica-soberana/logos/vertical-02.png",
            plannedFile: "logos/vertical-02.png",
            title: {
              pt: "Vertical 02 (Compacta)",
              en: "Vertical 02 (Compact)",
            },
            caption: {
              pt: "Variação enxuta para avatares, bordados em bonés e aplicações reduzidas até 35 mm.",
              en: "Compact lockup tailored for avatars, cap embroidery, and smaller placements down to 35 mm.",
            },
            alt: {
              pt: "Logotipo Vertical 02 compacto da Atlética Soberana.",
              en: "Compact Vertical 02 logo variation of Atlética Soberana.",
            },
          },
          {
            id: "horizontal",
            src: "images/projects/atletica-soberana/logos/horizontal.png",
            plannedFile: "logos/horizontal.png",
            title: {
              pt: "Horizontal",
              en: "Horizontal",
            },
            caption: {
              pt: "Assinatura estendida para cabeçalhos, faixas, jaquetas e tirantes; redução mínima de 16 mm.",
              en: "Extended horizontal lockup for headers, banners, varsity jackets, and lanyards; 16 mm minimum height.",
            },
            alt: {
              pt: "Logotipo Horizontal da Atlética Soberana com símbolo e nome lado a lado.",
              en: "Horizontal logo lockup of Atlética Soberana with symbol and wordmark side by side.",
            },
          },
          {
            id: "simbolo",
            src: "images/projects/atletica-soberana/logos/simbolo.png",
            plannedFile: "logos/simbolo.png",
            title: {
              pt: "Símbolo (Ícone)",
              en: "Brand Symbol",
            },
            caption: {
              pt: "Versão reduzida apenas com a cobra coroada para fotos de perfil, selos, bordados e pequenos brindes.",
              en: "Compact mark featuring only the crowned cobra for avatars, seals, embroidery, and small merchandise.",
            },
            alt: {
              pt: "Símbolo isolado da cobra coroada da Atlética Soberana em roxo, preto e amarelo.",
              en: "Standalone crowned cobra emblem of Atlética Soberana in purple, black, and yellow.",
            },
          },
        ],
        palette: [
          {
            token: "as-purple-light",
            name: { pt: "Roxo Vibrante", en: "Vibrant Purple" },
            hex: "#9B26B6",
            rgb: "R148 G19 B188",
          },
          {
            token: "as-purple-deep",
            name: { pt: "Roxo Real", en: "Royal Purple" },
            hex: "#470A68",
            rgb: "R60 G0 B97",
          },
          {
            token: "as-purple-dark",
            name: { pt: "Roxo Escuro", en: "Deep Purple" },
            hex: "#3C1053",
            rgb: "R35 G0 B56",
          },
          {
            token: "as-black",
            name: { pt: "Preto Absoluto", en: "Pure Black" },
            hex: "#000000",
            rgb: "R0 G0 B0",
          },
          {
            token: "as-ice",
            name: { pt: "Gelo / Branco Base", en: "Ice Tint" },
            hex: "#DDE5ED",
            rgb: "R221 G229 B237",
          },
          {
            token: "as-gold",
            name: { pt: "Amarelo Destaque", en: "Highlight Yellow" },
            hex: "#F5B012",
            rgb: "R245 G176 B18",
          },
        ],
        typography: [
          {
            id: "evogria",
            name: "Evogria",
            role: {
              pt: "Títulos",
              en: "Headlines",
            },
            fontToken: "evogria",
            variant: "display-uppercase",
            sampleText: "A.A.A. SOBERANA ODONTOLOGIA",
            numerals: "0123456789",
          },
          {
            id: "frederick-sans",
            name: "Frederick Sans",
            role: {
              pt: "Apoio · Campanhas",
              en: "Support · Campaigns",
            },
            fontToken: "frederick",
            variant: "display-uppercase",
            sampleText: "O bote é fatal · Unichristus",
            numerals: "2021 · FORTALEZA",
          },
          {
            id: "madjoe",
            name: "Madjoe",
            role: {
              pt: "Apoio · Campanhas",
              en: "Support · Campaigns",
            },
            fontToken: "madjoe",
            variant: "display-bold",
            sampleText: "Força, união e soberania em quadra.",
          },
          {
            id: "lexend",
            name: "Lexend Deca",
            role: {
              pt: "Textos & Leitura",
              en: "Body Copy & Reading",
            },
            fontToken: "lexend",
            variant: "sans-regular",
            sampleText:
              "Especificações claras de uso, redução mínima e aplicação para fornecedores e redes.",
            numerals: "0123456789",
          },
        ],
      },
      results: {
        pt: "Não coletamos métricas numéricas depois da entrega. O resultado aparece na aprovação da diretoria e no pacote completo de materiais entregue dentro das 4 semanas combinadas.",
        en: "We didn't track post-launch metrics. The outcome shows in the board's approval and the full set of production-ready materials shipped within the 4-week timeline.",
      },
      resultsBullets: {
        pt: [
          {
            label: "Entrega completa em 4 semanas",
            text: "projeto concluído no prazo combinado, do briefing aos arquivos finais e ao guia de uso para impressão e digital.",
          },
          {
            label: "Aprovação direta da diretoria",
            text: "na apresentação final, a presidência contou que o resultado superou o esperado para a nova fase da atlética.",
          },
          {
            label: "Mais de 10 formatos prontos para produção",
            text: "identidade aplicada em uniformes esportivos, bodies de natação, jaquetas, tirantes, canecas, bonés, bandeiras e templates de redes sociais.",
          },
        ],
        en: [
          {
            label: "Full delivery in 4 weeks",
            text: "completed on schedule from initial briefing to final print/digital production files and brand usage guide.",
          },
          {
            label: "Strong board approval",
            text: "during the final presentation, the board said the redesign beat their expectations for the new term.",
          },
          {
            label: "Production-ready across 10+ formats",
            text: "identity rolled out across sports kits, swimwear bodysuits, varsity jackets, hoodies, lanyards, mugs, caps, flags, and social media templates.",
          },
        ],
      },
      reflection: {
        pt: [
          {
            label: "Simplificar acabamentos para produção e escala",
            text: "hoje eu reduziria degradês e sombras nas texturas e no lettering. O sistema ficaria mais limpo e funcionaria melhor em bordados, estamparia e tamanhos pequenos, sem perder presença.",
          },
          {
            label: "Enxugar o sistema tipográfico para o digital",
            text: "em vez de 4 famílias tipográficas, escolheria uma combinação mais compacta e versátil pensando a médio e longo prazo em sites e publicações contínuas.",
          },
          {
            label: "Modernizar o social media",
            text: "adotaria templates de redes sociais mais limpos e diretos, com menos ruído visual e melhor hierarquia de leitura no feed.",
          },
        ],
        en: [
          {
            label: "Simplify finishes for production and scale",
            text: "today I would reduce gradients and drop shadows in textures and lettering, creating a cleaner finish that holds up even better in embroidery, screen printing, and small reductions.",
          },
          {
            label: "Use fewer fonts for digital longevity",
            text: "instead of 4 font families, I would select a tighter, more versatile pairing designed for long-term consistency across websites and ongoing social content.",
          },
          {
            label: "Modernize social media templates",
            text: "I would build cleaner, more direct social layouts with less visual noise and clearer reading order in the feed.",
          },
        ],
      },
      highlights: {
        pt: [
          "Redesign completo do mascote e assinaturas responsivas",
          "Guia de identidade visual com especificações técnicas para impressão e digital",
          "Desdobramento para mais de 10 aplicações físicas e digitais",
        ],
        en: [
          "Complete mascot redesign and responsive logo lockups",
          "Visual identity guide with full print and digital technical specs",
          "Rollouts across 10+ physical merchandise and social media formats",
        ],
      },
    },
  },
  {
    slug: "ana-clara-psicologa",
    title: {
      pt: "Ana Clara Psicóloga: marca, retrato e papelaria",
      en: "Ana Clara Psychologist: brand, portrait, and stationery",
    },
    headline: {
      pt: "Identidade visual e retrato autoral para posicionar uma psicóloga autônoma no mercado",
      en: "Visual identity and custom portrait to position an independent psychologist in the market",
    },
    summary: {
      pt: "Identidade visual, retrato ilustrado e papelaria clínica para posicionar a psicóloga Ana Clara Nogueira Sousa com acolhimento e rigor técnico.",
      en: "Visual identity, illustrated portrait, and clinical stationery positioning psychologist Ana Clara Nogueira Sousa with warmth and clinical rigor.",
    },
    category: "Identidade visual",
    featured: true,
    year: "2026",
    thumbnail: "images/projects/ana-clara-psicologa/cover.webp",
    heroImage: "images/projects/ana-clara-psicologa/hero-cover.webp",
    role: {
      pt: "Designer Gráfico & Ilustrador",
      en: "Graphic Designer & Illustrator",
    },
    sector: {
      pt: "Saúde / Psicologia Clínica",
      en: "Healthcare / Clinical Psychology",
    },
    tags: {
      pt: ["Identidade Visual", "Ilustração", "Branding", "Papelaria"],
      en: ["Visual Identity", "Illustration", "Branding", "Stationery"],
    },
    heroAlt: {
      pt: "Cartões de visita frente e verso da psicóloga Ana Clara Nogueira Sousa apoiados sobre braço de poltrona de madeira.",
      en: "Front and back business cards for psychologist Ana Clara Nogueira Sousa resting on a wooden armchair armrest.",
    },
    placeholderLabel: {
      pt: "Capa do case Ana Clara Psicóloga — hero-cover.webp (1920 × 1080 px)",
      en: "Ana Clara Psychologist cover — hero-cover.webp (1920 × 1080 px)",
    },
    caseStudy: {
      isPublished: true,
      processBeforeSolution: true,
      sectionHeadlines: {
        context: {
          pt: "Acolhimento e rigor técnico desde o primeiro contato",
          en: "Warmth and clinical rigor from the first touchpoint",
        },
        process: {
          pt: "Do rascunho à mão ao sistema de marca e paleta web",
          en: "From hand sketches to the brand system and web palette",
        },
        solution: {
          pt: "Uma marca acolhedora com rigor clínico",
          en: "An approachable brand with clinical rigor",
        },
        results: {
          pt: "Aprovação da cliente, entregas extras e base pronta para o digital",
          en: "Client approval, expanded deliverables, and a digital-ready base",
        },
        reflection: {
          pt: "O que eu somaria hoje para acelerar a captação",
          en: "What I would add today to speed up client acquisition",
        },
      },
      context: {
        pt: "Iniciando a atuação clínica de forma autônoma, sem uma base consolidada de indicações, a psicóloga Ana Clara precisava construir presença profissional no Instagram e nos primeiros atendimentos para atrair pacientes adultos (25+).",
        en: "Starting an independent clinical practice without an established referral network, psychologist Ana Clara needed a professional presence on Instagram and in her first sessions to attract adult clients (25+).",
      },
      contextParagraphs: {
        pt: [
          "Iniciando a atuação clínica de forma autônoma, sem uma base consolidada de indicações, a psicóloga Ana Clara precisava construir presença profissional no Instagram e nos primeiros atendimentos para atrair pacientes adultos (25+).",
          "O desafio era criar uma marca que equilibrasse dois lados difíceis de unir na psicologia: acolhimento próximo para quem busca terapia pela primeira vez e seriedade técnica para gerar confiança imediata.",
        ],
        en: [
          "Starting an independent clinical practice without an established referral network, psychologist Ana Clara needed a professional presence on Instagram and in her first sessions to attract adult clients (25+).",
          "The challenge was balancing two traits that rarely sit together in psychology branding: approachable warmth for first-time therapy seekers and technical credibility to build immediate trust.",
        ],
      },
      contextBullets: {
        pt: [
          {
            label: "Dor da cliente",
            text: "ausência de identidade própria para se diferenciar de perfis genéricos de psicologia e transmitir confiança logo no primeiro contato digital.",
          },
          {
            label: "Objetivo do projeto",
            text: "criar uma marca clara e fácil de aplicar em avatares, documentos clínicos e papelaria do dia a dia.",
          },
        ],
        en: [
          {
            label: "Client pain point",
            text: "lacking a distinct identity to stand out from generic psychology profiles and communicate trust from the first digital touchpoint.",
          },
          {
            label: "Project goal",
            text: "build a clear brand that works across social avatars, clinical documents, and everyday stationery.",
          },
        ],
      },
      solution: {
        paragraphs: {
          pt: [
            "Desenvolvi a marca em torno de um retrato ilustrado da própria psicóloga, desenhado à mão e finalizado em Krita e Illustrator para funcionar bem no avatar das redes sociais e nos documentos clínicos.",
            "Além do pedido inicial, entreguei peças que completaram o dia a dia do consultório: papelaria clínica, canetas, cartela de adesivos, ícones, ilustrações editáveis e um guia de uso da marca.",
          ],
          en: [
            "I built the brand around a custom illustrated portrait of the psychologist, sketched by hand and finished in Krita and Illustrator so it reads cleanly in social avatars and clinical documents.",
            "Beyond the initial brief, I delivered supporting pieces for her daily practice: clinical stationery, branded pens, sticker sheets, custom icons, editable illustrations, and brand usage guidelines.",
          ],
        },
        photoCarousel: {
          title: {
            pt: "Aplicações em Detalhe",
            en: "Applications in Detail",
          },
          description: {
            pt: "Papelaria clínica, brindes e materiais de consultório desenvolvidos para Ana Clara Nogueira Sousa. Use as setas ou os indicadores para navegar entre as peças.",
            en: "Clinical stationery, branded collateral, and office materials created for Ana Clara Nogueira Sousa. Use the arrows or indicators to browse each piece.",
          },
          displayMode: "slideshow",
          deck: {
            id: "aplicacoes-ana-clara",
            title: {
              pt: "Aplicações da Marca — Ana Clara Psicóloga",
              en: "Brand Applications — Ana Clara Psychologist",
            },
            subtitle: {
              pt: "Slideshow de aplicações · 9 peças",
              en: "Applications slideshow · 9 pieces",
            },
            aspect: "16/10",
            fit: "contain",
            slides: [
              {
                id: "ac-app-01",
                src: "images/projects/ana-clara-psicologa/aplicacoes/cartao-de-visita.webp",
                plannedFile: "aplicacoes/cartao-de-visita.webp",
                label: { pt: "01. Cartão de Visita", en: "01. Business Card" },
                alt: {
                  pt: "Cartão de visita da psicóloga Ana Clara Nogueira Sousa com retrato ilustrado e paleta lavanda.",
                  en: "Business card for psychologist Ana Clara Nogueira Sousa with illustrated portrait and lavender palette.",
                },
              },
              {
                id: "ac-app-02",
                src: "images/projects/ana-clara-psicologa/aplicacoes/caderno.webp",
                plannedFile: "aplicacoes/caderno.webp",
                label: { pt: "02. Caderno de Anotações", en: "02. Notebook" },
                alt: {
                  pt: "Caderno personalizado com a identidade visual da psicóloga Ana Clara Nogueira Sousa.",
                  en: "Branded notebook featuring Ana Clara Nogueira Sousa's visual identity.",
                },
              },
              {
                id: "ac-app-03",
                src: "images/projects/ana-clara-psicologa/aplicacoes/folder-clara-nogueira.webp",
                plannedFile: "aplicacoes/folder-clara-nogueira.webp",
                label: {
                  pt: "03. Folder Informativo (Externo)",
                  en: "03. Informational Folder (Outer)",
                },
                alt: {
                  pt: "Parte externa do folder informativo da psicóloga Ana Clara Nogueira Sousa.",
                  en: "Outer cover of the informational folder for psychologist Ana Clara Nogueira Sousa.",
                },
              },
              {
                id: "ac-app-04",
                src: "images/projects/ana-clara-psicologa/aplicacoes/folder-1.webp",
                plannedFile: "aplicacoes/folder-1.webp",
                label: {
                  pt: "04. Folder Informativo (Interno)",
                  en: "04. Informational Folder (Inside)",
                },
                alt: {
                  pt: "Parte interna do folder informativo com apresentação dos atendimentos clínicos.",
                  en: "Inner spread of the informational folder detailing clinical services.",
                },
              },
              {
                id: "ac-app-05",
                src: "images/projects/ana-clara-psicologa/aplicacoes/papel-timbrado-01.webp",
                plannedFile: "aplicacoes/papel-timbrado-01.webp",
                label: {
                  pt: "05. Papelaria Clínica A4 (Versão 01)",
                  en: "05. A4 Clinical Letterhead (Version 01)",
                },
                alt: {
                  pt: "Papel timbrado clínico A4 com cabeçalho e assinatura institucional de Ana Clara Nogueira Sousa.",
                  en: "A4 clinical letterhead with header and brand lockup for Ana Clara Nogueira Sousa.",
                },
              },
              {
                id: "ac-app-06",
                src: "images/projects/ana-clara-psicologa/aplicacoes/papel-timbrado-02.webp",
                plannedFile: "aplicacoes/papel-timbrado-02.webp",
                label: {
                  pt: "06. Papelaria Clínica A4 (Versão 02)",
                  en: "06. A4 Clinical Letterhead (Version 02)",
                },
                alt: {
                  pt: "Segunda variação de papel timbrado A4 para documentos e atestados clínicos.",
                  en: "Second A4 letterhead variation for clinical notes and official documents.",
                },
              },
              {
                id: "ac-app-07",
                src: "images/projects/ana-clara-psicologa/aplicacoes/aviso-de-porta.webp",
                plannedFile: "aplicacoes/aviso-de-porta.webp",
                label: {
                  pt: "07. Aviso de Porta para Consultório",
                  en: "07. Office Door Hanger",
                },
                alt: {
                  pt: "Aviso de porta personalizado para consultório de psicologia com a marca Ana Clara Nogueira Sousa.",
                  en: "Custom door hanger for the psychology office featuring the Ana Clara Nogueira Sousa brand.",
                },
              },
              {
                id: "ac-app-08",
                src: "images/projects/ana-clara-psicologa/aplicacoes/sacola.webp",
                plannedFile: "aplicacoes/sacola.webp",
                label: { pt: "08. Sacola Institucional", en: "08. Branded Tote Bag" },
                alt: {
                  pt: "Sacola institucional com a assinatura visual da psicóloga Ana Clara Nogueira Sousa.",
                  en: "Branded tote bag displaying Ana Clara Nogueira Sousa's visual signature.",
                },
              },
              {
                id: "ac-app-09",
                src: "images/projects/ana-clara-psicologa/aplicacoes/cartela-adesivos.webp",
                plannedFile: "aplicacoes/cartela-adesivos.webp",
                label: { pt: "09. Cartela de Adesivos", en: "09. Sticker Sheet" },
                alt: {
                  pt: "Cartela de adesivos com o retrato ilustrado, selos e elementos visuais da marca.",
                  en: "Sticker sheet featuring the illustrated portrait, seals, and supporting brand marks.",
                },
              },
            ],
          },
        },
      },
      process: {
        pt: "A partir de briefing, termômetro de atributos (Acessível, Técnica, Séria e Descontraída) e análise de perfis de psicologia, desenhei um retrato autoral à mão refinado em Krita e Illustrator. Estruturei 5 assinaturas responsivas, paleta em tons de lavanda e violeta mais paleta secundária para Web, tipografia Merriweather e Mulish, além de papelaria clínica e ilustrações de apoio.",
        en: "Guided by a briefing, attribute mapping (Accessible, Technical, Serious and Lighthearted), and competitive review, I hand-drew a custom portrait refined in Krita and Illustrator. I built 5 responsive lockups, a lavender and violet palette plus a secondary Web palette, Merriweather and Mulish typography, and clinical stationery.",
      },
      processGroups: [
        {
          title: { pt: "Investigação", en: "Research" },
          bullets: {
            pt: [
              {
                label: "Briefing, Termômetro de Atributos e Benchmark",
                text: "conduzi briefing estruturado e exercício de atributos, definindo três pilares para a marca (Acessível, Técnica, equilibrando Séria e Descontraída). Também analisei perfis consolidados de psicologia no Instagram e montei um moodboard para fugir de clichês visuais da área (como cérebros ou divãs genéricos).",
              },
            ],
            en: [
              {
                label: "Briefing, Attribute Spectrum, and Benchmark",
                text: "ran a structured briefing and attribute mapping exercise, anchoring the brand on three pillars (Accessible, Technical, balancing Serious and Lighthearted). Also reviewed established psychology profiles on Instagram and built a moodboard to avoid category clichés like generic brains or couches.",
              },
            ],
          },
        },
        {
          title: { pt: "Decisões de Design", en: "Design Decisions" },
          bullets: {
            pt: [
              {
                label: "Retrato ilustrado em vez de símbolo abstrato",
                text: "desenhei o rosto da psicóloga em traço limpo para gerar reconhecimento direto no avatar de redes sociais e nos selos circulares.",
              },
              {
                label: "5 variações de assinatura",
                text: "estruturei versões Horizontal (preferencial), Vertical, Circular (Submarca), Símbolo Isolado e Logotipo Isolado, com variações positiva e negativa para qualquer fundo.",
              },
              {
                label: "Paleta institucional e paleta para Web",
                text: "combinei tons de lavanda, violeta e off-white para equilibrar acolhimento e seriedade clínica, além de mapear cores secundárias de interface para um futuro site.",
              },
              {
                label: "Tipografia editorial e leitura leve",
                text: "uni Merriweather nos títulos com Mulish nos textos corridos para manter leitura confortável em telas e documentos.",
              },
            ],
            en: [
              {
                label: "Illustrated portrait over abstract symbols",
                text: "drew her likeness in clean line art so the brand feels personal in social avatars and circular stamps.",
              },
              {
                label: "5 logo lockup variations",
                text: "created Horizontal (primary), Vertical, Circular (Submark), Isolated Symbol, and Isolated Wordmark versions with positive and negative rules for any background.",
              },
              {
                label: "Institutional palette and Web palette",
                text: "combined lavender, violet, and off-white tones to balance warmth with clinical credibility, alongside a secondary UI palette mapped for a future website.",
              },
              {
                label: "Editorial headings with clean body copy",
                text: "paired Merriweather for headings with Mulish for body text to keep screens and clinical documents easy to read.",
              },
            ],
          },
        },
      ],
      symbolEvolution: {
        title: {
          pt: "Evolução do Símbolo em 4 Estágios",
          en: "Symbol Evolution in 4 Stages",
        },
        subtitle: {
          pt: "Dos estudos iniciais de retrato à mão até a proporção, expressão e vetorização final em traço limpo.",
          en: "From initial hand-drawn portrait studies through proportion, expression refinement, and final clean vector linework.",
        },
        accent: "ac-violet",
        steps: [
          {
            id: "ac-evo-01",
            step: "01",
            plannedFile: "evolucao/estudo-01.webp",
            gallery: [
              {
                id: "ac-study-01",
                src: "images/projects/ana-clara-psicologa/evolucao/estudo-01.webp",
                label: { pt: "Traço inicial", en: "Initial sketch" },
                alt: {
                  pt: "Estudo inicial em lápis azul e roxo com o cabelo solto e armação de óculos.",
                  en: "Initial blue and purple pencil study showing loose hair and glasses frame.",
                },
              },
              {
                id: "ac-study-02",
                src: "images/projects/ana-clara-psicologa/evolucao/estudo-02.webp",
                label: { pt: "Cabelo preso", en: "Ponytail study" },
                alt: {
                  pt: "Estudo em grafite e roxo testando o cabelo preso e eixos de proporção do rosto.",
                  en: "Graphite and purple sketch testing a ponytail and facial proportion guides.",
                },
              },
              {
                id: "ac-study-03",
                src: "images/projects/ana-clara-psicologa/evolucao/estudo-03.webp",
                label: { pt: "Linha limpa", en: "Clean linework" },
                alt: {
                  pt: "Versão em traço preto limpo com cabelo preso e lentes sombreadas.",
                  en: "Clean black line-art variation with tied-back hair and shaded lenses.",
                },
              },
              {
                id: "ac-study-04",
                src: "images/projects/ana-clara-psicologa/evolucao/estudo-04.webp",
                label: { pt: "Massa de cabelo", en: "Hair fill weight" },
                alt: {
                  pt: "Teste de preenchimento preto sólido no cabelo para avaliar contraste em redução.",
                  en: "Solid black hair fill test evaluating contrast at smaller sizes.",
                },
              },
              {
                id: "ac-study-05",
                src: "images/projects/ana-clara-psicologa/evolucao/estudo-05.webp",
                label: { pt: "Teste de óculos", en: "Eyewear test" },
                alt: {
                  pt: "Exploração de coque lateral e destaque colorido na armação dos óculos.",
                  en: "Exploration of a side bun with a colored highlight on the glasses frame.",
                },
              },
              {
                id: "ac-study-06",
                src: "images/projects/ana-clara-psicologa/evolucao/estudo-06.webp",
                label: { pt: "Contorno leve", en: "Light contour" },
                alt: {
                  pt: "Estudo de contorno leve e expressão suave com cores de rascunho.",
                  en: "Light contour study exploring a gentle expression with sketch colors.",
                },
              },
            ],
            title: {
              pt: "Estudos iniciais de rosto",
              en: "Initial portrait explorations",
            },
            caption: {
              pt: "Seis rascunhos separados testando ângulos, traço, peso do cabelo e postura acolhedora para o retrato.",
              en: "Six separated sketches testing angles, line weight, hair fill, and welcoming expression for the portrait.",
            },
            alt: {
              pt: "Estudos iniciais de rosto feitos à mão para a marca Ana Clara Psicóloga.",
              en: "Initial hand-drawn portrait explorations for Ana Clara Psychologist.",
            },
          },
          {
            id: "ac-evo-02",
            step: "02",
            src: "images/projects/ana-clara-psicologa/evolucao/rascunho-logo-1.webp",
            plannedFile: "evolucao/rascunho-logo-1.webp",
            title: {
              pt: "Rascunho de traço e proporção",
              en: "Line weight and proportion study",
            },
            caption: {
              pt: "Ajuste das proporções faciais e simplificação do traço pensando em reduções pequenas.",
              en: "Facial proportion adjustments and simplified strokes built to hold up at small sizes.",
            },
            alt: {
              pt: "Primeiro rascunho refinado de traço e proporção do retrato ilustrado.",
              en: "First refined sketch studying line weight and proportion of the illustrated portrait.",
            },
          },
          {
            id: "ac-evo-03",
            step: "03",
            src: "images/projects/ana-clara-psicologa/evolucao/rascunho-logo-2.webp",
            plannedFile: "evolucao/rascunho-logo-2.webp",
            title: {
              pt: "Refinamento de expressão e óculos",
              en: "Expression and eyewear refinement",
            },
            caption: {
              pt: "Calibragem final de expressão, cabelo e desenho dos óculos para reconhecimento imediato.",
              en: "Final calibration of expression, hair, and eyewear lines for immediate recognition.",
            },
            alt: {
              pt: "Segundo rascunho com refinamento da expressão e dos óculos da psicóloga.",
              en: "Second draft refining the expression and eyewear of the illustrated psychologist.",
            },
          },
          {
            id: "ac-evo-04",
            step: "04",
            src: "images/projects/ana-clara-psicologa/evolucao/simbolo-final.svg",
            plannedFile: "evolucao/simbolo-final.svg",
            title: {
              pt: "Símbolo final vetorizado",
              en: "Final vectorized symbol",
            },
            caption: {
              pt: "Versão final em vetor limpo pronta para avatares, selos circulares e impressos clínicos.",
              en: "Clean final vector mark ready for avatars, circular stamps, and clinical stationery.",
            },
            alt: {
              pt: "Símbolo final vetorizado com o retrato ilustrado de Ana Clara Nogueira Sousa.",
              en: "Final vectorized portrait symbol for Ana Clara Nogueira Sousa.",
            },
          },
        ],
      },
      brandIdentity: {
        title: {
          pt: "Construção da Marca, Paleta & Tipografia",
          en: "Brand Architecture, Palette & Typography",
        },
        subtitle: {
          pt: "Cinco variações de assinatura para uso físico e digital, paleta oficial de 8 cores, paleta web de 4 tons e tipografia editorial Google Fonts.",
          en: "Five logo lockups for physical and digital use, official 8-color palette, 4-color web palette, and Google Fonts editorial typography.",
        },
        enableLogoSurfaceToggle: true,
        logosLabel: {
          pt: "Variações do Logotipo (5 Assinaturas)",
          en: "Logo Variations (5 Lockups)",
        },
        paletteLabel: {
          pt: "Paleta Oficial (8 Cores)",
          en: "Official Palette (8 Colors)",
        },
        typographyLabel: {
          pt: "Hierarquia Tipográfica",
          en: "Typography Hierarchy",
        },
        logos: [
          {
            id: "ac-logo-principal",
            src: "images/projects/ana-clara-psicologa/logos/assinatura-principal-positivo.svg",
            darkSrc: "images/projects/ana-clara-psicologa/logos/assinatura-principal-negativo.svg",
            plannedFile: "logos/assinatura-principal-positivo.svg",
            title: {
              pt: "Horizontal (Principal)",
              en: "Horizontal (Primary)",
            },
            caption: {
              pt: "Assinatura preferencial para cabeçalhos, documentos clínicos, papel timbrado e site.",
              en: "Primary lockup for headers, clinical documents, letterheads, and website.",
            },
            alt: {
              pt: "Assinatura principal horizontal da psicóloga Ana Clara Nogueira Sousa.",
              en: "Primary horizontal logo lockup for psychologist Ana Clara Nogueira Sousa.",
            },
          },
          {
            id: "ac-logo-vertical",
            src: "images/projects/ana-clara-psicologa/logos/assinatura-vertical-positivo.svg",
            darkSrc: "images/projects/ana-clara-psicologa/logos/assinatura-vertical-negativo.svg",
            plannedFile: "logos/assinatura-vertical-positivo.svg",
            title: {
              pt: "Vertical",
              en: "Vertical",
            },
            caption: {
              pt: "Composição empilhada para capas, sacolas, avisos de porta e formatos quadrados.",
              en: "Stacked layout for covers, tote bags, door hangers, and square formats.",
            },
            alt: {
              pt: "Assinatura vertical da psicóloga Ana Clara Nogueira Sousa.",
              en: "Vertical logo lockup for psychologist Ana Clara Nogueira Sousa.",
            },
          },
          {
            id: "ac-logo-submarca",
            src: "images/projects/ana-clara-psicologa/logos/submarca-positivo.svg",
            darkSrc: "images/projects/ana-clara-psicologa/logos/submarca-negativo.svg",
            plannedFile: "logos/submarca-positivo.svg",
            title: {
              pt: "Submarca (Circular)",
              en: "Submark (Circular)",
            },
            caption: {
              pt: "Selo circular pensado para adesivos, carimbos, fechamentos de papelaria e avatares.",
              en: "Circular badge designed for stickers, stamps, stationery seals, and avatars.",
            },
            alt: {
              pt: "Submarca circular da psicóloga Ana Clara Nogueira Sousa.",
              en: "Circular submark for psychologist Ana Clara Nogueira Sousa.",
            },
          },
          {
            id: "ac-logo-simbolo",
            src: "images/projects/ana-clara-psicologa/logos/simbolo-positivo.svg",
            darkSrc: "images/projects/ana-clara-psicologa/logos/simbolo-negativo.svg",
            plannedFile: "logos/simbolo-positivo.svg",
            title: {
              pt: "Símbolo Isolado",
              en: "Isolated Symbol",
            },
            caption: {
              pt: "Retrato autoral isolado para foto de perfil (1000 × 1000 px), favicon e brindes.",
              en: "Standalone illustrated portrait for profile pictures (1000 × 1000 px), favicons, and merch.",
            },
            alt: {
              pt: "Símbolo isolado com o retrato ilustrado de Ana Clara Nogueira Sousa.",
              en: "Standalone illustrated portrait symbol of Ana Clara Nogueira Sousa.",
            },
          },
          {
            id: "ac-logo-tipo",
            src: "images/projects/ana-clara-psicologa/logos/logotipo-horizontal-positivo.svg",
            darkSrc: "images/projects/ana-clara-psicologa/logos/logotipo-horizontal-negativo.svg",
            plannedFile: "logos/logotipo-horizontal-positivo.svg",
            title: {
              pt: "Logotipo Isolado",
              en: "Isolated Wordmark",
            },
            caption: {
              pt: "Versão tipográfica horizontal para aplicações estreitas como canetas e rodapés.",
              en: "Horizontal wordmark-only version for narrow placements such as pens and footers.",
            },
            alt: {
              pt: "Logotipo tipográfico isolado de Ana Clara Nogueira Sousa.",
              en: "Isolated horizontal wordmark of Ana Clara Nogueira Sousa.",
            },
          },
        ],
        palette: [
          {
            token: "ac-black",
            name: { pt: "Preto", en: "Black" },
            hex: "#000000",
            rgb: "R0 G0 B0",
          },
          {
            token: "ac-white",
            name: { pt: "Branco", en: "White" },
            hex: "#FFFFFF",
            rgb: "R255 G255 B255",
          },
          {
            token: "ac-offwhite",
            name: { pt: "Off-White Suave", en: "Soft Off-White" },
            hex: "#ECE9E7",
            rgb: "R236 G233 B231",
          },
          {
            token: "ac-lavender-light",
            name: { pt: "Lavanda Claro", en: "Light Lavender" },
            hex: "#DEBFF2",
            rgb: "R222 G191 B242",
          },
          {
            token: "ac-lavender",
            name: { pt: "Lavanda", en: "Lavender" },
            hex: "#AF8BDD",
            rgb: "R175 G139 B221",
          },
          {
            token: "ac-violet",
            name: { pt: "Violeta", en: "Violet" },
            hex: "#7E57C2",
            rgb: "R126 G87 B194",
          },
          {
            token: "ac-plum",
            name: { pt: "Ameixa", en: "Plum" },
            hex: "#6B4587",
            rgb: "R107 G69 B135",
          },
          {
            token: "ac-eggplant",
            name: { pt: "Berinjela", en: "Deep Plum" },
            hex: "#32293D",
            rgb: "R50 G41 B61",
          },
        ],
        secondaryPalette: {
          label: {
            pt: "Paleta Web (4 Cores)",
            en: "Web Palette (4 Colors)",
          },
          swatches: [
            {
              token: "ac-web-slate",
              name: { pt: "Azul Sereno", en: "Serene Slate" },
              hex: "#8A9BC2",
              rgb: "R138 G155 B194",
            },
            {
              token: "ac-web-sage",
              name: { pt: "Verde Sálvia", en: "Sage Green" },
              hex: "#8FAF9C",
              rgb: "R143 G175 B156",
            },
            {
              token: "ac-web-sand",
              name: { pt: "Areia Quente", en: "Warm Sand" },
              hex: "#C4A77D",
              rgb: "R196 G167 B125",
            },
            {
              token: "ac-web-rose",
              name: { pt: "Rosa Queimado", en: "Muted Rose" },
              hex: "#B05D6E",
              rgb: "R176 G93 B110",
            },
          ],
        },
        typography: [
          {
            id: "ac-merriweather",
            name: "Merriweather",
            role: {
              pt: "Títulos & Editorial",
              en: "Headings & Editorial",
            },
            fontToken: "merriweather",
            variant: "serif",
            sampleText: "Acolhimento, escuta e rigor clínico em cada encontro.",
            numerals: "CRP 11/23573 · 0123456789",
          },
          {
            id: "ac-mulish",
            name: "Mulish",
            role: {
              pt: "Textos & Leitura",
              en: "Body Copy & Reading",
            },
            fontToken: "mulish",
            variant: "sans-regular",
            sampleText:
              "Tipografia leve para leitura confortável em telas, documentos clínicos e futuras páginas web.",
            numerals: "0123456789",
          },
        ],
      },
      results: {
        pt: "Sem métricas de captação pós-lançamento até o momento, o impacto é apoiado pela aprovação da cliente e pelo ganho prático das entregas complementares.",
        en: "Without post-launch acquisition metrics tracked yet, impact is evidenced by client approval and the practical value of the expanded deliverables.",
      },
      resultsBullets: {
        pt: [
          {
            label: "Além do pedido inicial",
            text: "papelaria, canetas, cartela de adesivos e biblioteca de ilustrações ajudaram a cliente nos primeiros atendimentos presenciais.",
          },
          {
            label: "Identificação imediata com o símbolo",
            text: "o retrato ilustrado foi o ponto mais elogiado pela cliente por representar sua personalidade sem parecer infantil ou distante.",
          },
          {
            label: "Base pronta para o digital",
            text: "paleta secundária para Web, fontes do Google e 14 ilustrações em SVG deixaram a marca pronta para um futuro site sem refazer o visual.",
          },
        ],
        en: [
          {
            label: "Beyond the initial brief",
            text: "stationery, pens, sticker sheets, and a custom illustration library supported her first in-person sessions.",
          },
          {
            label: "Instant connection with the portrait",
            text: "the illustrated likeness received the strongest praise for capturing her personality without feeling childish or distant.",
          },
          {
            label: "Ready for a future website",
            text: "the secondary Web palette, Google Fonts pairing, and 14 SVG illustrations allow the brand to expand digitally without redoing the visual foundation.",
          },
        ],
      },
      reflection: {
        pt: [
          {
            label: "Entregar uma Landing Page junto da marca",
            text: "como o foco principal da cliente era captar novos pacientes pelo Instagram e Google, hoje eu priorizaria lançar uma página de apresentação e agendamento direto junto com a identidade visual.",
          },
          {
            label: "Incluir um kit inicial de posts editáveis",
            text: "entregar 4 a 6 templates prontos para o feed e Reels no Figma aceleraria os primeiros meses de publicação autônoma dela no Instagram.",
          },
        ],
        en: [
          {
            label: "Pair the brand with a Landing Page",
            text: "since attracting clients via Instagram and Google was her top goal, today I would prioritize launching a focused presentation and booking page alongside the identity.",
          },
          {
            label: "Include a starter kit of editable social posts",
            text: "delivering 4 to 6 ready-to-edit feed and Reels templates in Figma would accelerate her first months of independent posting.",
          },
        ],
      },
      highlights: {
        pt: [
          "Retrato autoral ilustrado à mão e vetorizado em 5 assinaturas",
          "Paleta institucional + paleta secundária mapeada para Web",
          "Papelaria clínica, cartela de adesivos e 14 ilustrações em SVG",
        ],
        en: [
          "Hand-drawn custom portrait vectorized across 5 logo lockups",
          "Institutional color palette plus secondary Web UI palette",
          "Clinical stationery, sticker sheets, and 14 SVG illustrations",
        ],
      },
    },
  },
  {
    slug: "campanhas-institucionais-sebrae",
    title: {
      pt: "Sebrae Ceará: landing pages e social media",
      en: "Sebrae Ceará: landing pages and social media",
    },
    headline: {
      pt: "Vitrine de landing pages e peças de social media criadas no Sebrae Ceará",
      en: "Showcase of landing pages and social media created at Sebrae Ceará",
    },
    summary: {
      pt: "Seleção visual de 8 landing pages e 55 peças de social media desenvolvidas entre 2021 e 2022 em parceria com Marketing e Comunicação.",
      en: "Visual selection of 8 landing pages and 55 social media assets created between 2021 and 2022 alongside Marketing and Communications.",
    },
    category: "Marketing",
    featured: false,
    year: "2021/2022",
    role: { pt: "Designer Gráfico", en: "Graphic Designer" },
    sector: { pt: "Institucional / Educação", en: "Institutional / Education" },
    tags: {
      pt: ["Marketing", "Landing Pages", "Social Media", "Eventos"],
      en: ["Marketing", "Landing Pages", "Social Media", "Events"],
    },
    thumbnail: "images/projects/sebrae-ceara/cover.webp",
    heroImage: "images/projects/sebrae-ceara/hero-cover.webp",
    heroAlt: {
      pt: "Capa institucional minimalista com a logo do Sebrae em branco sobre fundo azul e subtítulo Landing Pages e Social Media.",
      en: "Minimalist institutional cover with the white Sebrae logo on a blue background and the subtitle Landing Pages and Social Media.",
    },
    placeholderLabel: {
      pt: "Capa da vitrine Sebrae Ceará",
      en: "Sebrae Ceará showcase cover",
    },
    caseStudy: {
      isPublished: true,
      mode: "showcase",
      sectionHeadlines: {
        context: {
          pt: "Seleção de entregas visuais durante minha passagem pelo Sebrae Ceará",
          en: "Selected visual deliverables from my time at Sebrae Ceará",
        },
      },
      context: {
        pt: "Entre julho de 2021 e setembro de 2022, trabalhei como Designer Gráfico no Sebrae Ceará junto às equipes de Marketing e Comunicação. Como não tive acesso a métricas pós-publicação, reuni estas peças no formato vitrine para mostrar a variedade de campanhas, cursos e eventos atendidos.",
        en: "From July 2021 to September 2022, I worked as a Graphic Designer at Sebrae Ceará alongside Marketing and Communications. Since I didn't have access to post-launch metrics, I organized these pieces as a visual showcase of the campaigns, courses, and events I supported.",
      },
      contextParagraphs: {
        pt: [
          "Entre julho de 2021 e setembro de 2022, trabalhei como Designer Gráfico no Sebrae Ceará junto às equipes de Marketing e Comunicação. Como não tive acesso a métricas pós-publicação, reuni estas peças no formato vitrine para mostrar a variedade de campanhas, cursos e eventos atendidos.",
          "Todas as artes abaixo respeitam as diretrizes da marca Sebrae Ceará. As landing pages podem ser abertas do topo ao rodapé e as campanhas de redes sociais estão agrupadas por frente de atuação.",
        ],
        en: [
          "From July 2021 to September 2022, I worked as a Graphic Designer at Sebrae Ceará alongside Marketing and Communications. Since I didn't have access to post-launch metrics, I organized these pieces as a visual showcase of the campaigns, courses, and events I supported.",
          "All artwork below follows Sebrae Ceará brand guidelines. The landing pages open for full top-to-bottom scrolling, and the social media campaigns are grouped by program.",
        ],
      },
      landingPages: {
        title: {
          pt: "Landing Pages",
          en: "Landing Pages",
        },
        description: {
          pt: "8 páginas completas de captura e divulgação criadas para programas, cursos e eventos. Clique em qualquer card para abrir a página inteira e rolar do topo ao rodapé.",
          en: "8 full capture and campaign pages designed for programs, courses, and events. Click any card to open the full page and scroll from top to bottom.",
        },
        items: [
          {
            id: "lp-hub-solucoes",
            src: "images/projects/sebrae-ceara/landing-pages/01-hub-de-solucoes.webp",
            title: {
              pt: "Hub de Soluções Sebrae",
              en: "Sebrae Solutions Hub",
            },
            subtitle: {
              pt: "Portal com vitrine de serviços para MEI e pequenas empresas",
              en: "Service directory page for micro and small businesses",
            },
            alt: {
              pt: "Landing page Hub de Soluções Sebrae com banner principal azul, catálogo de soluções e inscrições.",
              en: "Sebrae Solutions Hub landing page with blue hero banner, solutions catalog, and signup blocks.",
            },
          },
          {
            id: "lp-black-friday",
            src: "images/projects/sebrae-ceara/landing-pages/02-black-friday.webp",
            title: {
              pt: "Black Friday Sebrae",
              en: "Sebrae Black Friday",
            },
            subtitle: {
              pt: "Página de campanha com trilhas e conteúdos para vender mais",
              en: "Campaign page with sales tracks and preparation content",
            },
            alt: {
              pt: "Landing page Black Friday Sebrae em tons de azul e roxo com programação e materiais de apoio.",
              en: "Sebrae Black Friday landing page in blue and purple tones with program schedule and resources.",
            },
          },
          {
            id: "lp-mulheres",
            src: "images/projects/sebrae-ceara/landing-pages/03-mulheres-que-movimentam.webp",
            title: {
              pt: "Mulheres que Movimentam",
              en: "Women Who Move (Mulheres que Movimentam)",
            },
            subtitle: {
              pt: "Evento de empreendedorismo feminino no Centro de Eventos do Ceará",
              en: "Women entrepreneurship event at Centro de Eventos do Ceará",
            },
            alt: {
              pt: "Landing page do 1º Encontro Mulheres que Movimentam com programação, palestrantes e formulário de inscrição.",
              en: "Mulheres que Movimentam landing page with schedule, speakers, and registration form.",
            },
          },
          {
            id: "lp-startup-day",
            src: "images/projects/sebrae-ceara/landing-pages/04-startup-day.webp",
            title: {
              pt: "Startup Day",
              en: "Startup Day",
            },
            subtitle: {
              pt: "Página de inscrição para evento híbrido no SebraeLab",
              en: "Registration page for the hybrid SebraeLab event",
            },
            alt: {
              pt: "Landing page Startup Day em degradê laranja e roxo com formulário de inscrição na primeira dobra.",
              en: "Startup Day landing page with orange-to-purple gradient and above-the-fold registration form.",
            },
          },
          {
            id: "lp-escola-1",
            src: "images/projects/sebrae-ceara/landing-pages/05-escola-experience-1.webp",
            title: {
              pt: "Escola Experience · Curso 01",
              en: "Escola Experience · Course 01",
            },
            subtitle: {
              pt: "Página de pré-inscrição para turma presencial em Fortaleza",
              en: "Pre-registration page for an in-person course in Fortaleza",
            },
            alt: {
              pt: "Landing page do curso Jornada da Liderança e Disrupção da Escola Experience com formulário e detalhes do programa.",
              en: "Escola Experience leadership course landing page featuring enrollment form and course overview.",
            },
          },
          {
            id: "lp-escola-2",
            src: "images/projects/sebrae-ceara/landing-pages/06-escola-experience-2.webp",
            title: {
              pt: "Escola Experience · Curso 02",
              en: "Escola Experience · Course 02",
            },
            subtitle: {
              pt: "Variação modular para divulgação de cursos presenciais",
              en: "Modular layout variation for in-person training courses",
            },
            alt: {
              pt: "Segunda variação de landing page de curso da Escola Experience com ementa, mentores e inscrição.",
              en: "Second Escola Experience course landing page variation with syllabus, mentors, and registration.",
            },
          },
          {
            id: "lp-nota-fiscal",
            src: "images/projects/sebrae-ceara/landing-pages/07-nota-fiscal.webp",
            title: {
              pt: "Emissor de Nota Fiscal",
              en: "Invoice Tool (Nota Fiscal)",
            },
            subtitle: {
              pt: "Página explicativa e captura para emissão de notas",
              en: "Informational and signup page for invoice issuance",
            },
            alt: {
              pt: "Landing page sobre emissão de Nota Fiscal pelo Sebrae com benefícios e passo a passo.",
              en: "Sebrae invoice tool landing page explaining benefits and setup steps.",
            },
          },
          {
            id: "lp-exposicao-conecta",
            src: "images/projects/sebrae-ceara/landing-pages/08-exposicao-conecta.webp",
            title: {
              pt: "Exposição Conecta Sebrae",
              en: "Conecta Sebrae Exhibition",
            },
            subtitle: {
              pt: "Divulgação direta de evento e programação institucional",
              en: "Event promo and schedule overview page",
            },
            alt: {
              pt: "Landing page compacta da Exposição Conecta Sebrae com chamada principal e informações do evento.",
              en: "Compact Conecta Sebrae Exhibition landing page with main callout and event details.",
            },
          },
        ],
      },
      socialCampaigns: {
        title: {
          pt: "Social Media",
          en: "Social Media",
        },
        description: {
          pt: "55 peças publicadas em 12 frentes de campanha para Instagram (feed, carrosséis e stories). Filtre por frente abaixo e clique no botão de ampliar para ver cada arte em tela cheia.",
          en: "55 pieces across 12 Instagram campaigns (feed, carousels, and stories). Filter by group below and click the zoom button to inspect each graphic full screen.",
        },
        groups: [
          {
            id: "campanhas",
            label: {
              pt: "Campanhas & Datas",
              en: "Campaigns & Dates",
            },
            decks: [
              {
                id: "sm-dia-da-mulher",
                title: {
                  pt: "Dia Internacional da Mulher",
                  en: "International Women's Day",
                },
                subtitle: {
                  pt: "Feed · 6 peças · 1:1",
                  en: "Feed · 6 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "mulher-01",
                    src: "images/projects/sebrae-ceara/social/dia-da-mulher/01.webp",
                    label: { pt: "Peça 01 · Capa Mês das Mulheres", en: "Piece 01 · Women's Month cover" },
                    alt: { pt: "Post Mês das Mulheres com ilustrações de empreendedoras e logo Sebrae.", en: "Women's Month Instagram post illustrating women entrepreneurs with Sebrae logo." },
                  },
                  {
                    id: "mulher-02",
                    src: "images/projects/sebrae-ceara/social/dia-da-mulher/02.webp",
                    label: { pt: "Peça 02 · Campanha Dia da Mulher", en: "Piece 02 · Women's Day series" },
                    alt: { pt: "Segunda arte da série Dia Internacional da Mulher para o Sebrae Ceará.", en: "Second artwork from the International Women's Day series for Sebrae Ceará." },
                  },
                  {
                    id: "mulher-03",
                    src: "images/projects/sebrae-ceara/social/dia-da-mulher/03.webp",
                    label: { pt: "Peça 03 · Campanha Dia da Mulher", en: "Piece 03 · Women's Day series" },
                    alt: { pt: "Terceira arte da série Dia Internacional da Mulher para o Sebrae Ceará.", en: "Third artwork from the International Women's Day series for Sebrae Ceará." },
                  },
                  {
                    id: "mulher-04",
                    src: "images/projects/sebrae-ceara/social/dia-da-mulher/04.webp",
                    label: { pt: "Peça 04 · Campanha Dia da Mulher", en: "Piece 04 · Women's Day series" },
                    alt: { pt: "Quarta arte da série Dia Internacional da Mulher para o Sebrae Ceará.", en: "Fourth artwork from the International Women's Day series for Sebrae Ceará." },
                  },
                  {
                    id: "mulher-05",
                    src: "images/projects/sebrae-ceara/social/dia-da-mulher/05.webp",
                    label: { pt: "Peça 05 · Campanha Dia da Mulher", en: "Piece 05 · Women's Day series" },
                    alt: { pt: "Quinta arte da série Dia Internacional da Mulher para o Sebrae Ceará.", en: "Fifth artwork from the International Women's Day series for Sebrae Ceará." },
                  },
                  {
                    id: "mulher-06",
                    src: "images/projects/sebrae-ceara/social/dia-da-mulher/06.webp",
                    label: { pt: "Peça 06 · Fechamento da série", en: "Piece 06 · Series closing slide" },
                    alt: { pt: "Sexta arte de encerramento da campanha Dia Internacional da Mulher.", en: "Sixth closing artwork from the International Women's Day campaign." },
                  },
                ],
              },
              {
                id: "sm-black-friday",
                title: {
                  pt: "Black Friday Sebrae",
                  en: "Sebrae Black Friday",
                },
                subtitle: {
                  pt: "Feed & Carrossel · 6 peças · 1:1",
                  en: "Feed & Carousel · 6 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "bf-01",
                    src: "images/projects/sebrae-ceara/social/black-friday/01.webp",
                    label: { pt: "Peça central 01 · Plantão Black Friday", en: "Key visual 01 · Black Friday alert" },
                    alt: { pt: "Post principal Plantão Black Friday com chamada Corre que dá tempo.", en: "Black Friday key visual reading Plantão Black Friday." },
                  },
                  {
                    id: "bf-02",
                    src: "images/projects/sebrae-ceara/social/black-friday/02.webp",
                    label: { pt: "Peça central 02 · Black Friday", en: "Key visual 02 · Black Friday" },
                    alt: { pt: "Segunda peça central da campanha Black Friday do Sebrae Ceará.", en: "Second key visual from the Sebrae Ceará Black Friday campaign." },
                  },
                  {
                    id: "bf-03",
                    src: "images/projects/sebrae-ceara/social/black-friday/03.webp",
                    label: { pt: "Carrossel · Lâmina 01", en: "Carousel · Slide 01" },
                    alt: { pt: "Primeira lâmina do carrossel Black Friday Sebrae.", en: "First slide of the Sebrae Black Friday carousel." },
                  },
                  {
                    id: "bf-04",
                    src: "images/projects/sebrae-ceara/social/black-friday/04.webp",
                    label: { pt: "Carrossel · Lâmina 02", en: "Carousel · Slide 02" },
                    alt: { pt: "Segunda lâmina do carrossel Black Friday Sebrae.", en: "Second slide of the Sebrae Black Friday carousel." },
                  },
                  {
                    id: "bf-05",
                    src: "images/projects/sebrae-ceara/social/black-friday/05.webp",
                    label: { pt: "Carrossel · Lâmina 03", en: "Carousel · Slide 03" },
                    alt: { pt: "Terceira lâmina do carrossel Black Friday Sebrae.", en: "Third slide of the Sebrae Black Friday carousel." },
                  },
                  {
                    id: "bf-06",
                    src: "images/projects/sebrae-ceara/social/black-friday/06.webp",
                    label: { pt: "Carrossel · Lâmina 04", en: "Carousel · Slide 04" },
                    alt: { pt: "Quarta lâmina do carrossel Black Friday Sebrae.", en: "Fourth slide of the Sebrae Black Friday carousel." },
                  },
                ],
              },
              {
                id: "sm-jornada-superacao",
                title: {
                  pt: "Jornada da Superação",
                  en: "Jornada da Superação",
                },
                subtitle: {
                  pt: "Carrossel · 6 peças · 1:1",
                  en: "Carousel · 6 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "sup-01",
                    src: "images/projects/sebrae-ceara/social/jornada-superacao/01.webp",
                    label: { pt: "Peça 01 · Capa Jornada da Superação", en: "Piece 01 · Jornada da Superação cover" },
                    alt: { pt: "Post de capa da Jornada da Superação para evento online gratuito.", en: "Cover post for the free online Jornada da Superação event." },
                  },
                  {
                    id: "sup-02",
                    src: "images/projects/sebrae-ceara/social/jornada-superacao/02.webp",
                    label: { pt: "Peça 02 · Jornada da Superação", en: "Piece 02 · Jornada da Superação" },
                    alt: { pt: "Segunda arte da série Jornada da Superação.", en: "Second artwork from the Jornada da Superação series." },
                  },
                  {
                    id: "sup-03",
                    src: "images/projects/sebrae-ceara/social/jornada-superacao/03.webp",
                    label: { pt: "Peça 03 · Jornada da Superação", en: "Piece 03 · Jornada da Superação" },
                    alt: { pt: "Terceira arte da série Jornada da Superação.", en: "Third artwork from the Jornada da Superação series." },
                  },
                  {
                    id: "sup-04",
                    src: "images/projects/sebrae-ceara/social/jornada-superacao/04.webp",
                    label: { pt: "Peça 04 · Jornada da Superação", en: "Piece 04 · Jornada da Superação" },
                    alt: { pt: "Quarta arte da série Jornada da Superação.", en: "Fourth artwork from the Jornada da Superação series." },
                  },
                  {
                    id: "sup-05",
                    src: "images/projects/sebrae-ceara/social/jornada-superacao/05.webp",
                    label: { pt: "Peça 05 · Jornada da Superação", en: "Piece 05 · Jornada da Superação" },
                    alt: { pt: "Quinta arte da série Jornada da Superação.", en: "Fifth artwork from the Jornada da Superação series." },
                  },
                  {
                    id: "sup-06",
                    src: "images/projects/sebrae-ceara/social/jornada-superacao/06.webp",
                    label: { pt: "Peça 06 · Jornada da Superação", en: "Piece 06 · Jornada da Superação" },
                    alt: { pt: "Sexta arte da série Jornada da Superação.", en: "Sixth artwork from the Jornada da Superação series." },
                  },
                ],
              },
            ],
          },
          {
            id: "escola",
            label: {
              pt: "Escola Experience",
              en: "Escola Experience",
            },
            decks: [
              {
                id: "sm-competencias-gestao",
                title: {
                  pt: "Jornada Competências de Gestão",
                  en: "Management Skills Journey",
                },
                subtitle: {
                  pt: "Série · 8 peças · 1:1",
                  en: "Series · 8 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "cg-01",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/01.webp",
                    label: { pt: "Peça 01 · Capa Competências de Gestão", en: "Piece 01 · Cover" },
                    alt: { pt: "Post de capa da Jornada Competências de Gestão da Escola Experience.", en: "Cover post for the Escola Experience Management Skills Journey." },
                  },
                  {
                    id: "cg-02",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/02.webp",
                    label: { pt: "Peça 02 · Competências de Gestão", en: "Piece 02 · Management Skills" },
                    alt: { pt: "Segunda arte da Jornada Competências de Gestão.", en: "Second slide of Management Skills Journey." },
                  },
                  {
                    id: "cg-03",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/03.webp",
                    label: { pt: "Peça 03 · Competências de Gestão", en: "Piece 03 · Management Skills" },
                    alt: { pt: "Terceira arte da Jornada Competências de Gestão.", en: "Third slide of Management Skills Journey." },
                  },
                  {
                    id: "cg-04",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/04.webp",
                    label: { pt: "Peça 04 · Competências de Gestão", en: "Piece 04 · Management Skills" },
                    alt: { pt: "Quarta arte da Jornada Competências de Gestão.", en: "Fourth slide of Management Skills Journey." },
                  },
                  {
                    id: "cg-05",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/05.webp",
                    label: { pt: "Peça 05 · Competências de Gestão", en: "Piece 05 · Management Skills" },
                    alt: { pt: "Quinta arte da Jornada Competências de Gestão.", en: "Fifth slide of Management Skills Journey." },
                  },
                  {
                    id: "cg-06",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/06.webp",
                    label: { pt: "Peça 06 · Competências de Gestão", en: "Piece 06 · Management Skills" },
                    alt: { pt: "Sexta arte da Jornada Competências de Gestão.", en: "Sixth slide of Management Skills Journey." },
                  },
                  {
                    id: "cg-07",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/07.webp",
                    label: { pt: "Peça 07 · Competências de Gestão", en: "Piece 07 · Management Skills" },
                    alt: { pt: "Sétima arte da Jornada Competências de Gestão.", en: "Seventh slide of Management Skills Journey." },
                  },
                  {
                    id: "cg-08",
                    src: "images/projects/sebrae-ceara/social/competencias-gestao/08.webp",
                    label: { pt: "Peça 08 · Competências de Gestão", en: "Piece 08 · Management Skills" },
                    alt: { pt: "Oitava arte da Jornada Competências de Gestão.", en: "Eighth slide of Management Skills Journey." },
                  },
                ],
              },
              {
                id: "sm-cursos-experience",
                title: {
                  pt: "Cursos Experience",
                  en: "Experience Courses",
                },
                subtitle: {
                  pt: "Carrossel · 6 peças · 1:1",
                  en: "Carousel · 6 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "ce-01",
                    src: "images/projects/sebrae-ceara/social/cursos-experience/01.webp",
                    label: { pt: "Peça 01 · Agenda Cursos 2022", en: "Piece 01 · 2022 Course Schedule" },
                    alt: { pt: "Capa da agenda de cursos presenciais 2022 da Escola Experience.", en: "Cover slide of the 2022 Escola Experience in-person course schedule." },
                  },
                  {
                    id: "ce-02",
                    src: "images/projects/sebrae-ceara/social/cursos-experience/02.webp",
                    label: { pt: "Peça 02 · Cursos Experience", en: "Piece 02 · Experience Courses" },
                    alt: { pt: "Segunda arte da agenda Cursos Experience.", en: "Second slide of Experience Courses schedule." },
                  },
                  {
                    id: "ce-03",
                    src: "images/projects/sebrae-ceara/social/cursos-experience/03.webp",
                    label: { pt: "Peça 03 · Cursos Experience", en: "Piece 03 · Experience Courses" },
                    alt: { pt: "Terceira arte da agenda Cursos Experience.", en: "Third slide of Experience Courses schedule." },
                  },
                  {
                    id: "ce-04",
                    src: "images/projects/sebrae-ceara/social/cursos-experience/04.webp",
                    label: { pt: "Peça 04 · Cursos Experience", en: "Piece 04 · Experience Courses" },
                    alt: { pt: "Quarta arte da agenda Cursos Experience.", en: "Fourth slide of Experience Courses schedule." },
                  },
                  {
                    id: "ce-05",
                    src: "images/projects/sebrae-ceara/social/cursos-experience/05.webp",
                    label: { pt: "Peça 05 · Cursos Experience", en: "Piece 05 · Experience Courses" },
                    alt: { pt: "Quinta arte da agenda Cursos Experience.", en: "Fifth slide of Experience Courses schedule." },
                  },
                  {
                    id: "ce-06",
                    src: "images/projects/sebrae-ceara/social/cursos-experience/06.webp",
                    label: { pt: "Peça 06 · Cursos Experience", en: "Piece 06 · Experience Courses" },
                    alt: { pt: "Sexta arte da agenda Cursos Experience.", en: "Sixth slide of Experience Courses schedule." },
                  },
                ],
              },
              {
                id: "sm-conexao-experience",
                title: {
                  pt: "Conexão Experience",
                  en: "Conexão Experience",
                },
                subtitle: {
                  pt: "Feed · 4 peças · 1:1",
                  en: "Feed · 4 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "cx-01",
                    src: "images/projects/sebrae-ceara/social/conexao-experience/01.webp",
                    label: { pt: "Peça 01 · Conexão Experience", en: "Piece 01 · Conexão Experience" },
                    alt: { pt: "Primeira arte do evento Conexão Experience.", en: "First artwork for Conexão Experience event." },
                  },
                  {
                    id: "cx-02",
                    src: "images/projects/sebrae-ceara/social/conexao-experience/02.webp",
                    label: { pt: "Peça 02 · Conexão Experience", en: "Piece 02 · Conexão Experience" },
                    alt: { pt: "Segunda arte do evento Conexão Experience.", en: "Second artwork for Conexão Experience event." },
                  },
                  {
                    id: "cx-03",
                    src: "images/projects/sebrae-ceara/social/conexao-experience/03.webp",
                    label: { pt: "Peça 03 · Conexão Experience", en: "Piece 03 · Conexão Experience" },
                    alt: { pt: "Terceira arte do evento Conexão Experience.", en: "Third artwork for Conexão Experience event." },
                  },
                  {
                    id: "cx-04",
                    src: "images/projects/sebrae-ceara/social/conexao-experience/04.webp",
                    label: { pt: "Peça 04 · Conexão Experience", en: "Piece 04 · Conexão Experience" },
                    alt: { pt: "Quarta arte do evento Conexão Experience.", en: "Fourth artwork for Conexão Experience event." },
                  },
                ],
              },
              {
                id: "sm-oficina-ecommerce",
                title: {
                  pt: "Oficina de E-Commerce",
                  en: "E-Commerce Workshop",
                },
                subtitle: {
                  pt: "Feed · 3 peças · 1:1",
                  en: "Feed · 3 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "ec-01",
                    src: "images/projects/sebrae-ceara/social/oficina-ecommerce/01.webp",
                    label: { pt: "Peça 01 · Oficina de E-Commerce", en: "Piece 01 · E-Commerce Workshop" },
                    alt: { pt: "Primeira arte da Oficina de Gestão e Vendas de E-Commerce.", en: "First post for the E-Commerce Management and Sales Workshop." },
                  },
                  {
                    id: "ec-02",
                    src: "images/projects/sebrae-ceara/social/oficina-ecommerce/02.webp",
                    label: { pt: "Peça 02 · Oficina de E-Commerce", en: "Piece 02 · E-Commerce Workshop" },
                    alt: { pt: "Segunda arte da Oficina de Gestão e Vendas de E-Commerce.", en: "Second post for the E-Commerce Management and Sales Workshop." },
                  },
                  {
                    id: "ec-03",
                    src: "images/projects/sebrae-ceara/social/oficina-ecommerce/03.webp",
                    label: { pt: "Peça 03 · Oficina de E-Commerce", en: "Piece 03 · E-Commerce Workshop" },
                    alt: { pt: "Terceira arte da Oficina de Gestão e Vendas de E-Commerce.", en: "Third post for the E-Commerce Management and Sales Workshop." },
                  },
                ],
              },
              {
                id: "sm-cursos-livres",
                title: {
                  pt: "Cursos Livres",
                  en: "Open Courses",
                },
                subtitle: {
                  pt: "Feed · 4 peças · 1:1",
                  en: "Feed · 4 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "cl-01",
                    src: "images/projects/sebrae-ceara/social/cursos-livres/01.webp",
                    label: { pt: "Planejamento e Estratégia", en: "Planning & Strategy" },
                    alt: { pt: "Post de divulgação do curso Planejamento e Estratégia.", en: "Promotional post for the Planning & Strategy course." },
                  },
                  {
                    id: "cl-02",
                    src: "images/projects/sebrae-ceara/social/cursos-livres/02.webp",
                    label: { pt: "Jornada da Liderança e Disrupção", en: "Leadership & Disruption Journey" },
                    alt: { pt: "Post de divulgação do curso Jornada da Liderança e Disrupção.", en: "Promotional post for the Leadership & Disruption Journey course." },
                  },
                  {
                    id: "cl-03",
                    src: "images/projects/sebrae-ceara/social/cursos-livres/03.webp",
                    label: { pt: "Design Thinking", en: "Design Thinking" },
                    alt: { pt: "Post de divulgação do curso Design Thinking.", en: "Promotional post for the Design Thinking course." },
                  },
                  {
                    id: "cl-04",
                    src: "images/projects/sebrae-ceara/social/cursos-livres/04.webp",
                    label: { pt: "Conflitos e Conexões", en: "Conflicts & Connections" },
                    alt: { pt: "Post de divulgação do curso Conflitos e Conexões.", en: "Promotional post for the Conflicts & Connections course." },
                  },
                ],
              },
              {
                id: "sm-escola-avulsos",
                title: {
                  pt: "Escola Experience · Posts Avulsos",
                  en: "Escola Experience · Standalone Posts",
                },
                subtitle: {
                  pt: "Feed · 3 peças · 1:1",
                  en: "Feed · 3 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "ea-01",
                    src: "images/projects/sebrae-ceara/social/escola-avulsos/01.webp",
                    label: { pt: "Post avulso 01 · Escola Experience", en: "Standalone post 01 · Escola Experience" },
                    alt: { pt: "Post institucional avulso da Escola Experience.", en: "Standalone Escola Experience Instagram post." },
                  },
                  {
                    id: "ea-02",
                    src: "images/projects/sebrae-ceara/social/escola-avulsos/02.webp",
                    label: { pt: "Post avulso 02 · Escola Experience", en: "Standalone post 02 · Escola Experience" },
                    alt: { pt: "Segundo post institucional avulso da Escola Experience.", en: "Second standalone Escola Experience Instagram post." },
                  },
                  {
                    id: "ea-03",
                    src: "images/projects/sebrae-ceara/social/escola-avulsos/03.webp",
                    label: { pt: "Post avulso 03 · Escola Experience", en: "Standalone post 03 · Escola Experience" },
                    alt: { pt: "Terceiro post institucional avulso da Escola Experience.", en: "Third standalone Escola Experience Instagram post." },
                  },
                ],
              },
            ],
          },
          {
            id: "programas",
            label: {
              pt: "Programas & Eventos",
              en: "Programs & Events",
            },
            decks: [
              {
                id: "sm-startup-ce-feed",
                title: {
                  pt: "StartupCE · Feed",
                  en: "StartupCE · Feed",
                },
                subtitle: {
                  pt: "Feed · 3 peças · 1:1",
                  en: "Feed · 3 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "sc-01",
                    src: "images/projects/sebrae-ceara/social/startup-ce-feed/01.webp",
                    label: { pt: "Chamada · Lançamento StartupCE+", en: "Promo · StartupCE+ Launch" },
                    alt: { pt: "Post de chamada para o evento de lançamento do StartupCE+.", en: "Announcement post for the StartupCE+ launch event." },
                  },
                  {
                    id: "sc-02",
                    src: "images/projects/sebrae-ceara/social/startup-ce-feed/02.webp",
                    label: { pt: "Feed 01 · StartupCE", en: "Feed 01 · StartupCE" },
                    alt: { pt: "Primeira arte de feed do programa StartupCE.", en: "First feed post for the StartupCE program." },
                  },
                  {
                    id: "sc-03",
                    src: "images/projects/sebrae-ceara/social/startup-ce-feed/03.webp",
                    label: { pt: "Feed 02 · StartupCE", en: "Feed 02 · StartupCE" },
                    alt: { pt: "Segunda arte de feed do programa StartupCE.", en: "Second feed post for the StartupCE program." },
                  },
                ],
              },
              {
                id: "sm-startup-ce-stories",
                title: {
                  pt: "StartupCE · Stories",
                  en: "StartupCE · Stories",
                },
                subtitle: {
                  pt: "Stories · 2 peças · 9:16",
                  en: "Stories · 2 pieces · 9:16",
                },
                aspect: "1/1",
                fit: "contain",
                slides: [
                  {
                    id: "ss-01",
                    src: "images/projects/sebrae-ceara/social/startup-ce-stories/01.webp",
                    label: { pt: "Story 01 · StartupCE", en: "Story 01 · StartupCE" },
                    alt: { pt: "Primeira arte vertical em formato Stories para o StartupCE.", en: "First vertical Stories graphic for StartupCE." },
                  },
                  {
                    id: "ss-02",
                    src: "images/projects/sebrae-ceara/social/startup-ce-stories/02.webp",
                    label: { pt: "Story 02 · StartupCE", en: "Story 02 · StartupCE" },
                    alt: { pt: "Segunda arte vertical em formato Stories para o StartupCE.", en: "Second vertical Stories graphic for StartupCE." },
                  },
                ],
              },
              {
                id: "sm-programas-regionais",
                title: {
                  pt: "Habitats Digitais & Jornada do Crédito",
                  en: "Digital Habitats & Credit Journey",
                },
                subtitle: {
                  pt: "Feed · 4 peças · 1:1",
                  en: "Feed · 4 pieces · 1:1",
                },
                aspect: "1/1",
                fit: "cover",
                slides: [
                  {
                    id: "pr-01",
                    src: "images/projects/sebrae-ceara/social/programas-regionais/01.webp",
                    label: { pt: "Ceará Habitats Digitais · 01", en: "Ceará Digital Habitats · 01" },
                    alt: { pt: "Primeira arte de divulgação do programa Ceará Habitats Digitais.", en: "First promo post for the Ceará Digital Habitats program." },
                  },
                  {
                    id: "pr-02",
                    src: "images/projects/sebrae-ceara/social/programas-regionais/02.webp",
                    label: { pt: "Ceará Habitats Digitais · 02", en: "Ceará Digital Habitats · 02" },
                    alt: { pt: "Segunda arte de divulgação do programa Ceará Habitats Digitais.", en: "Second promo post for the Ceará Digital Habitats program." },
                  },
                  {
                    id: "pr-03",
                    src: "images/projects/sebrae-ceara/social/programas-regionais/03.webp",
                    label: { pt: "Jornada do Crédito · 01", en: "Credit Journey · 01" },
                    alt: { pt: "Primeira arte de divulgação da Jornada do Crédito Sebrae.", en: "First promo post for the Sebrae Credit Journey." },
                  },
                  {
                    id: "pr-04",
                    src: "images/projects/sebrae-ceara/social/programas-regionais/04.webp",
                    label: { pt: "Jornada do Crédito · 02", en: "Credit Journey · 02" },
                    alt: { pt: "Segunda arte de divulgação da Jornada do Crédito Sebrae.", en: "Second promo post for the Sebrae Credit Journey." },
                  },
                ],
              },
            ],
          },
        ],
      },
      process: {
        pt: "",
        en: "",
      },
      results: {
        pt: "",
        en: "",
      },
      highlights: {
        pt: [
          "8 landing pages completas para programas, eventos e cursos",
          "55 peças de social media em 12 frentes de campanha (feed, carrosséis e stories)",
          "Desdobramento visual seguindo a identidade do Sebrae Ceará",
        ],
        en: [
          "8 full landing pages for programs, events, and courses",
          "55 social media assets across 12 campaigns (feed, carousels, and stories)",
          "Visual rollouts following Sebrae Ceará brand guidelines",
        ],
      },
    },
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ether",
    company: "ETHER",
    role: { pt: "UX/UI Designer", en: "UX/UI Designer" },
    period: {
      pt: "Março de 2025 – Novembro de 2026",
      en: "March 2025 – November 2026",
    },
    summary: {
      pt: "Reestruturei o onboarding de contas PF e PJ de 7 para 5 etapas em produtos Fintech, Web3 e SaaS B2B, apoiado por pesquisas exploratórias, benchmarking e entrevistas internas. Criei a v1 do Design System white-label com tokens em 3 camadas (Light/Dark) e 26 componentes em produção, além de padronizar o handoff no Figma Dev Mode junto a Produto e Engenharia.",
      en: "Cut personal and business onboarding from 7 to 5 steps across Fintech, Web3, and B2B SaaS products, backed by exploratory research, benchmarking, and internal interviews. Built Design System v1 with a 3-tier Light/Dark token architecture and 26 production white-label components, and standardized Figma Dev Mode handoff with Product and Engineering.",
    },
  },
  {
    id: "decifra-uxui",
    company: "DECIFRA COMUNICAÇÃO",
    role: { pt: "UX/UI Designer", en: "UX/UI Designer" },
    period: {
      pt: "Agosto de 2023 – Outubro de 2024",
      en: "August 2023 – October 2024",
    },
    summary: {
      pt: "Projetei mais de 15 landing pages responsivas e mais de 20 peças de e-mail para conversão, rodando testes A/B e analisando métricas no RD Station (dobra inicial, CTAs e formulários) para reduzir atrito na captura. Estruturei também fluxos de automação e jornadas no RD Station CRM para clientes do setor educacional, conduzindo treinamentos para adoção das equipes.",
      en: "Designed 15+ responsive landing pages and 20+ conversion emails, running A/B tests and tracking RD Station metrics across hero folds, CTAs, and forms to lower capture friction. Also set up automation flows and service journeys in RD Station CRM for education clients and trained end users to adopt the platform.",
    },
  },
  {
    id: "decifra-grafico",
    company: "DECIFRA COMUNICAÇÃO",
    role: { pt: "Designer Gráfico", en: "Graphic Designer" },
    period: {
      pt: "Fevereiro de 2023 – Julho de 2023",
      en: "February 2023 – July 2023",
    },
    summary: {
      pt: "Produzi mais de 30 criativos de mídia paga (Feed e Stories, incluindo variações A/B), peças de Inbound Marketing e materiais gráficos no Photoshop, Illustrator e InDesign para clientes de diferentes setores. Acompanhei o desempenho das campanhas junto ao time de Marketing para ajustar layouts e melhorar a clareza das peças.",
      en: "Produced 30+ paid ad creatives (Feed and Stories, including A/B variations), Inbound Marketing visuals, and print collateral in Photoshop, Illustrator, and InDesign for clients across industries. Reviewed campaign performance with the Marketing team to refine layouts and messaging.",
    },
  },
  {
    id: "sebrae-ceara",
    company: "SEBRAE CEARÁ",
    role: { pt: "Designer Gráfico", en: "Graphic Designer" },
    period: {
      pt: "Julho de 2021 – Setembro de 2022",
      en: "July 2021 – September 2022",
    },
    summary: {
      pt: "Desdobrei a identidade visual do Sebrae Ceará em mais de 12 campanhas digitais (55+ peças para redes sociais) e 8+ landing pages no RD Station para eventos, cursos e programas institucionais. Também diagramei e-books, documentos e materiais impressos no pacote Adobe em parceria com Marketing e Comunicação.",
      en: "Rolled out Sebrae Ceará's visual identity across 12+ digital campaigns (55+ social media assets) and 8+ RD Station landing pages for events, courses, and institutional programs. Also laid out e-books, documents, and print collateral in Adobe Creative Suite alongside Marketing and Communications.",
    },
  },
  {
    id: "brownie-conceito",
    company: "BROWNIE CONCEITO",
    role: {
      pt: "Cofundador e Designer Gráfico",
      en: "Co-founder & Graphic Designer",
    },
    period: {
      pt: "Fevereiro de 2021 – Julho de 2022",
      en: "February 2021 – July 2022",
    },
    summary: {
      pt: "Como cofundador, criei a identidade visual completa da marca (logotipo, embalagens, etiquetas, cardápios e catálogos) e conduzi a comunicação orgânica por 15 meses, somando 221 posts, 448 seguidores orgânicos e Reels entre 2.900 e 3.900 visualizações. Usei pesquisa de concorrentes e feedback direto dos clientes no WhatsApp e Instagram para definir sabores, embalagens e preços.",
      en: "As co-founder, I designed the full brand identity (logo, packaging, labels, menus, and catalogs) and ran organic social channels for 15 months, reaching 221 posts, 448 organic followers, and 2,900 to 3,900 Reel views. I used competitor research and direct customer feedback on WhatsApp and Instagram to shape flavors, packaging, and pricing.",
    },
  },
]

export const VALUES: ValueItem[] = [
  {
    id: "escuta-ativa",
    icon: "ear",
    title: { pt: "Escuta ativa como ponto de partida", en: "Active listening first" },
    description: {
      pt: "O que quem usa o produto sente e relata já aponta boa parte da resposta. Investigar antes de desenhar evita soluções no escuro.",
      en: "What users feel and say already points to the answer. Researching before designing beats guessing in the dark.",
    },
  },
  {
    id: "sintese-objetiva",
    icon: "sparkle",
    title: { pt: "Síntese simples e objetiva", en: "Simple, objective synthesis" },
    description: {
      pt: "Transformar problemas complexos, requisitos densos e dados soltos em fluxos diretos e fáceis de usar.",
      en: "Turning complex problems, dense requirements, and scattered data into clear, straightforward flows.",
    },
  },
  {
    id: "colaboracao",
    icon: "users",
    title: {
      pt: "Parceria com Produto e Engenharia",
      en: "Product & Engineering partnership",
    },
    description: {
      pt: "Design não termina no Figma. Trabalho junto a devs em PRDs, Dev Mode, MCP e QA visual para manter a entrega fiel em produção.",
      en: "Design doesn't stop in Figma. I work with engineers on PRDs, Dev Mode, MCP, and visual QA so production matches the design.",
    },
  },
  {
    id: "olhar-sistemico",
    icon: "compass",
    title: {
      pt: "Consistência e pensamento sistêmico",
      en: "Consistency & systems thinking",
    },
    description: {
      pt: "Tokens, componentes reutilizáveis e atenção aos detalhes para o produto crescer sem perder padrão nem ritmo.",
      en: "Tokens, reusable components, and attention to detail so products grow without losing consistency or speed.",
    },
  },
]

export const HOBBIES: HobbyItem[] = [
  {
    id: "filosofia",
    icon: "book",
    label: {
      pt: "Tentando ler um pouco de filosofia",
      en: "Trying to read a bit of philosophy",
    },
  },
  {
    id: "musica",
    icon: "headphones",
    label: {
      pt: "Ouço muitos estilos musicais, mas prefiro eletrônica",
      en: "I listen to many music styles, especially electronic",
    },
  },
  {
    id: "pingpong",
    icon: "pingpong",
    label: {
      pt: "De vez em quando jogo tênis de mesa (o famoso ping pong)",
      en: "Every now and then I play table tennis (good old ping pong)",
    },
  },
  {
    id: "praia",
    icon: "beach",
    label: {
      pt: "Gosto muito de ir à praia",
      en: "I love going to the beach",
    },
  },
]

export const OFF_WORK_GALLERY: GalleryPhoto[] = [
  {
    id: "photo-1",
    src: "images/off-work/foto-1.webp",
    alt: {
      pt: "Nathannael mergulhando com equipamento de cilindro próximo a um cardume de peixes em mar claro.",
      en: "Nathannael scuba diving near a school of fish in clear ocean water.",
    },
    caption: {
      pt: "Uma das melhores experiências que tive",
      en: "One of the best experiences I've ever had",
    },
  },
  {
    id: "photo-3",
    src: "images/off-work/foto-3.webp",
    alt: {
      pt: "Gato siamês deitado de barriga para cima no sofá claro olhando para a câmera.",
      en: "Siamese cat lying playfully upside down on a light-colored couch looking at the camera.",
    },
    caption: {
      pt: "A gata mais linda e engraçada do mundo",
      en: "The prettiest and craziest cat in the world",
    },
  },
  {
    id: "photo-2",
    src: "images/off-work/foto-2.webp",
    alt: {
      pt: "Selfie de Nathannael sorrindo ao lado de sua esposa em um restaurante decorado com bandeirinhas.",
      en: "Selfie of Nathannael smiling next to his wife at a restaurant decorated with festive flags.",
    },
    caption: {
      pt: "Eu e minha esposa <3",
      en: "Me and my wife",
    },
  },
  {
    id: "photo-4",
    src: "images/off-work/foto-4.webp",
    alt: {
      pt: "Nathannael segurando a raquete durante uma partida de tênis de mesa em quadra coberta.",
      en: "Nathannael holding a paddle during an indoor table tennis match.",
    },
    caption: {
      pt: "Aqui sou eu tentando aprender um novo esporte",
      en: "Here I am trying to learn a new sport",
    },
  },
  {
    id: "photo-5",
    src: "images/off-work/foto-5.webp",
    alt: {
      pt: "Faixa de areia na praia ao entardecer com céu em tons alaranjados e azuis.",
      en: "Sandy beach at sunset under warm orange and soft blue skies.",
    },
    caption: {
      pt: "A vista de uma das melhores praias de Fortaleza!",
      en: "The view from one of Fortaleza's best beaches!",
    },
  },
]

export interface ToolSkillItem {
  name: string
  icon:
  | "figma"
  | "figjam"
  | "analytics"
  | "github"
  | "marketing"
  | "illustrator"
  | "photoshop"
  | "indesign"
  | "claude"
  | "chatgpt"
  | "gemini"
  | "figma-make"
  | "lovable"
}

export const SKILLS = {
  design: {
    pt: [
      "UX Research",
      "Benchmarking",
      "Desk Research",
      "Arquitetura da Informação",
      "Jornada do Usuário",
      "User Flows",
      "Wireframing",
      "Design de Interfaces",
      "Prototipagem Interativa",
      "Design Responsivo (Mobile-first)",
      "Design System",
      "Design Tokens",
      "Análise de Requisitos",
      "Testes A/B",
      "Análise de Métricas",
      "Design Handoff",
      "Documentação de Design",
      "QA Visual",
    ],
    en: [
      "UX Research",
      "Benchmarking",
      "Desk Research",
      "Information Architecture",
      "User Journeys",
      "User Flows",
      "Wireframing",
      "Interface Design",
      "Interactive Prototyping",
      "Responsive Design (Mobile-first)",
      "Design Systems",
      "Design Tokens",
      "Requirements Analysis",
      "A/B Testing",
      "Metrics Analysis",
      "Design Handoff",
      "Design Documentation",
      "Visual QA",
    ],
  },
  tools: [
    { name: "Figma (Dev Mode & MCP)", icon: "figma" },
    { name: "FigJam", icon: "figjam" },
    { name: "PostHog", icon: "analytics" },
    { name: "GitHub", icon: "github" },
    { name: "RD Station", icon: "marketing" },
    { name: "Adobe Illustrator", icon: "illustrator" },
    { name: "Adobe Photoshop", icon: "photoshop" },
    { name: "Adobe InDesign", icon: "indesign" },
  ] satisfies ToolSkillItem[],
  ai: [
    { name: "Claude", icon: "claude" },
    { name: "ChatGPT", icon: "chatgpt" },
    { name: "Gemini", icon: "gemini" },
    { name: "Figma Make", icon: "figma-make" },
    { name: "Lovable", icon: "lovable" },
  ] satisfies ToolSkillItem[],
  interpersonal: {
    pt: [
      "Escuta ativa",
      "Colaboração multidisciplinar",
      "Pensamento crítico",
      "Resolução de problemas",
      "Adaptabilidade",
      "Atenção aos detalhes",
    ],
    en: [
      "Active listening",
      "Cross-functional collaboration",
      "Critical thinking",
      "Problem solving",
      "Adaptability",
      "Attention to detail",
    ],
  },
}

export const EDUCATION = {
  degree: {
    pt: "Bacharelado em Design Digital",
    en: "B.Sc. in Digital Design",
  },
  institution: {
    pt: "Universidade Federal do Ceará (UFC) — Quixadá, CE",
    en: "Federal University of Ceará (UFC) — Quixadá, CE",
  },
  period: {
    pt: "Março de 2018 – Em andamento (Previsão: 1º sem. 2027)",
    en: "March 2018 – Present (Expected: H1 2027)",
  },
}

export const CERTIFICATIONS = [
  { name: "UI Design para Iniciantes — Origamid", year: "2026" },
  { name: "Básico em Experiência do Usuário — Atlântico Avanti", year: "2024" },
  { name: "Figma Expert — Éricles Batista", year: "2023" },
  { name: "User Experience — Juventude Digital", year: "2022" },
]
