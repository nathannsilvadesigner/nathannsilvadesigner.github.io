import fs from "node:fs";
import path from "node:path";

const SITE_ORIGIN = "https://nathannsilvadesigner.github.io";
const DIST_DIR = path.resolve("dist");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

const rawBasePath = process.env.VITE_BASE_PATH || "/";
const normalizedBase = rawBasePath.startsWith("/") ? rawBasePath : `/${rawBasePath}`;
const basePath = normalizedBase.endsWith("/") ? normalizedBase : `${normalizedBase}/`;

const ROUTES = [
  {
    route: "trabalhos/",
    outputFile: "trabalhos/index.html",
    title: "Trabalhos | Nathannael Silva",
    description:
      "Cases de UX/UI Design, Landing Pages, Identidade Visual e Design Systems desenvolvidos por Nathannael Silva.",
    image: "images/og/home.jpg",
    imageAlt: "Portfólio de trabalhos de Nathannael Silva, UX/UI Designer",
    type: "website",
  },
  {
    route: "sobre",
    outputFile: "sobre.html",
    title: "Sobre | Nathannael Silva",
    description:
      "Conheça a trajetória de Nathannael Silva: 3 anos projetando produtos digitais B2B/B2C, SaaS e Design Systems.",
    image: "images/og/home.jpg",
    imageAlt: "Sobre Nathannael Silva, UX/UI Designer",
    type: "website",
  },
  {
    route: "trabalhos/landing-pages-conversao-rd-station",
    outputFile: "trabalhos/landing-pages-conversao-rd-station.html",
    title: "Decifra Comunicação: landing pages, e-mails e ads | Nathannael Silva",
    description:
      "Seleção visual de 6 landing pages, 6 e-mails marketing no RD Station e 30 peças de ads desenvolvidas para clientes da agência entre 2023 e 2024.",
    image: "images/og/decifra.jpg",
    imageAlt: "Capa do projeto Decifra Comunicação: landing pages, e-mails e ads",
    type: "website",
  },
  {
    route: "trabalhos/brownie-conceito",
    outputFile: "trabalhos/brownie-conceito.html",
    title: "Brownie Conceito: identidade, embalagens e recompra | Nathannael Silva",
    description:
      "Criação de marca, embalagens e estratégia visual para transformar brownies artesanais em uma compra recorrente e acessível em Fortaleza.",
    image: "images/og/brownie-conceito.jpg",
    imageAlt: "Capa do projeto Brownie Conceito: identidade, embalagens e recompra",
    type: "website",
  },
  {
    route: "trabalhos/atletica-soberana",
    outputFile: "trabalhos/atletica-soberana.html",
    title: "Atlética Soberana: redesign, mascote e manual | Nathannael Silva",
    description:
      "Redesign de marca, mascote e manual de identidade visual para unificar vestuário, eventos e redes sociais da atlética de Odontologia da Unichristus.",
    image: "images/og/atletica-soberana.jpg",
    imageAlt: "Capa do projeto Atlética Soberana: redesign, mascote e manual",
    type: "website",
  },
  {
    route: "trabalhos/ana-clara-psicologa",
    outputFile: "trabalhos/ana-clara-psicologa.html",
    title: "Ana Clara Psicóloga: marca, retrato e papelaria | Nathannael Silva",
    description:
      "Identidade visual, retrato ilustrado e papelaria clínica para posicionar a psicóloga Ana Clara Nogueira Sousa com acolhimento e rigor técnico.",
    image: "images/og/ana-clara-psicologa.jpg",
    imageAlt: "Capa do projeto Ana Clara Psicóloga: marca, retrato e papelaria",
    type: "website",
  },
  {
    route: "trabalhos/campanhas-institucionais-sebrae",
    outputFile: "trabalhos/campanhas-institucionais-sebrae.html",
    title: "Sebrae Ceará: landing pages e social media | Nathannael Silva",
    description:
      "Seleção visual de 8 landing pages e 55 peças de social media desenvolvidas entre 2021 e 2022 em parceria com Marketing e Comunicação.",
    image: "images/og/sebrae-ceara.jpg",
    imageAlt: "Capa do projeto Sebrae Ceará: landing pages e social media",
    type: "website",
  },
];

function escapeHtmlAttr(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceOrThrow(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Expected HTML tag not found for replacement: ${label}`);
  }
  return html.replace(pattern, replacement);
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Build template not found: ${TEMPLATE_PATH}`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");

  for (const item of ROUTES) {
    const imageDiskPath = path.join(DIST_DIR, item.image);
    if (!fs.existsSync(imageDiskPath)) {
      throw new Error(`Missing OG image in dist: ${imageDiskPath}`);
    }

    const pageUrl = `${SITE_ORIGIN}${basePath}${item.route}`;
    const imageUrl = `${SITE_ORIGIN}${basePath}${item.image}`;

    const escapedTitle = escapeHtmlAttr(item.title);
    const escapedDesc = escapeHtmlAttr(item.description);
    const escapedUrl = escapeHtmlAttr(pageUrl);
    const escapedImageUrl = escapeHtmlAttr(imageUrl);
    const escapedImageAlt = escapeHtmlAttr(item.imageAlt);
    const escapedType = escapeHtmlAttr(item.type);

    const noscriptBlock = `<noscript>
      <main>
        <h1>${escapedTitle}</h1>
        <p>${escapedDesc}</p>
        <img src="${escapedImageUrl}" alt="${escapedImageAlt}" width="1200" height="630" />
      </main>
    </noscript>`;

    let html = template;
    html = replaceOrThrow(
      html,
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapedTitle}</title>`,
      "<title>",
    );
    html = replaceOrThrow(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapedDesc}" />`,
      'meta[name="description"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+name="image"\s+content="[^"]*"\s*\/>/,
      `<meta name="image" content="${escapedImageUrl}" />`,
      'meta[name="image"]',
    );
    html = replaceOrThrow(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapedUrl}" />`,
      'link[rel="canonical"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${escapedType}" />`,
      'meta[property="og:type"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapedTitle}" />`,
      'meta[property="og:title"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapedDesc}" />`,
      'meta[property="og:description"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapedUrl}" />`,
      'meta[property="og:url"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapedImageUrl}" />`,
      'meta[property="og:image"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:secure_url" content="${escapedImageUrl}" />`,
      'meta[property="og:image:secure_url"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:alt" content="${escapedImageAlt}" />`,
      'meta[property="og:image:alt"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapedTitle}" />`,
      'meta[name="twitter:title"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapedDesc}" />`,
      'meta[name="twitter:description"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${escapedImageUrl}" />`,
      'meta[name="twitter:image"]',
    );
    html = replaceOrThrow(
      html,
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image:alt" content="${escapedImageAlt}" />`,
      'meta[name="twitter:image:alt"]',
    );
    html = replaceOrThrow(
      html,
      /<noscript>[\s\S]*?<\/noscript>/,
      noscriptBlock,
      "<noscript>",
    );

    const outPath = path.join(DIST_DIR, item.outputFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf8");
    console.log(`Generated ${path.relative(process.cwd(), outPath)}`);
  }

  console.log(`Done: generated ${ROUTES.length} static Open Graph route pages.`);
}

main();
