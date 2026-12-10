import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC_DIR = path.join(ROOT, "public");
const SSR_BUNDLE = path.join(ROOT, ".prerender-ssr", "entry-server.js");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildHeadBlock(seo, authorLabel) {
  const lines = [
    `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
    `<meta name="keywords" content="${escapeHtml(seo.keywords.join(", "))}" />`,
    `<meta name="author" content="${escapeHtml(authorLabel)}" />`,
    `<meta property="og:site_name" content="Trucking Authority University" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
  ];
  if (seo.publishedTime) {
    lines.push(
      `<meta property="article:published_time" content="${escapeHtml(seo.publishedTime)}" />`
    );
  }
  if (seo.modifiedTime) {
    lines.push(
      `<meta property="article:modified_time" content="${escapeHtml(seo.modifiedTime)}" />`
    );
  }
  lines.push(
    `<script id="tau-jsonld" type="application/ld+json">${JSON.stringify(
      seo.jsonLd
    )}</script>`
  );
  return lines.join("\n    ");
}

const ssr = await import(pathToFileURL(SSR_BUNDLE).href);
const routes = ssr.getAllPrerenderRoutes();
const routeSet = new Set(routes);

// Validate every internal keyword link and service reference at build time.
const brokenLinks = [];
const checkTarget = (label, target) => {
  if (!target) {
    brokenLinks.push(`${label}: empty target`);
    return;
  }
  if (
    target.startsWith("http://") ||
    target.startsWith("https://") ||
    target.startsWith("mailto:") ||
    target.startsWith("tel:")
  ) {
    return;
  }
  const clean = target.split("#")[0].split("?")[0] || "/";
  if (!routeSet.has(clean)) {
    brokenLinks.push(`${label} -> ${target}`);
  }
};

for (const lesson of ssr.ALL_LESSONS) {
  for (const k of [...lesson.shortKeywords, ...lesson.longKeywords]) {
    checkTarget(`lesson:${lesson.slug}:${k.keyword}`, k.to);
  }
  for (const slug of lesson.relatedArticleSlugs) {
    checkTarget(`lesson:${lesson.slug}:relatedArticle`, `/articles/${slug}`);
  }
}
for (const article of ssr.ALL_ARTICLES) {
  for (const k of [...article.shortKeywords, ...article.longKeywords]) {
    checkTarget(`article:${article.slug}:${k.keyword}`, k.to);
  }
  for (const slug of article.relatedLessonSlugs) {
    checkTarget(`article:${article.slug}:relatedLesson`, `/university/${slug}`);
  }
  for (const slug of article.relatedArticleSlugs) {
    checkTarget(`article:${article.slug}:relatedArticle`, `/articles/${slug}`);
  }
}
for (const rule of ssr.INLINE_KEYWORD_LINKS) {
  checkTarget(`inline:${rule.phrase}`, rule.to);
}
for (const svc of ssr.SERVICES) {
  checkTarget(`service:${svc.id}:article`, `/articles/${svc.articleSlug}`);
  checkTarget(`service:${svc.id}:lesson`, `/university/${svc.lessonSlug}`);
}
for (const enrichment of [
  ssr.HOME_SEO_DATA,
  ssr.SETUP_SEO_DATA,
  ssr.AUTHORITY_AGING_SEO_DATA,
  ssr.CIRCLE_SEO_DATA,
  ssr.UNIVERSITY_SEO_DATA,
  ssr.ALREADY_APPLIED_SEO_DATA,
  ssr.CONTACT_SEO_DATA,
]) {
  for (const k of [...enrichment.shortKeywords, ...enrichment.longKeywords]) {
    checkTarget(`page:${k.keyword}`, k.to);
  }
}

if (brokenLinks.length > 0) {
  console.error("Broken internal links detected:\n" + brokenLinks.join("\n"));
  process.exit(1);
}

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf-8");
const authorLabel = `${ssr.BRAND.instructorName}, ${ssr.BRAND.name}`;
const NOINDEX_ROUTES = new Set(["/cart", "/checkout"]);
const sitemapEntries = [];
const seoIssues = [];
const canonicalUrls = new Set();

// Ahrefs flags titles over 60 characters, descriptions over 160, and thin
// descriptions. Validate the actual prerender payload on every build so these
// issues cannot silently return when a lesson or article is edited.
function validateStructuredData(node, routePath, schemaPath = "jsonLd") {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    node.forEach((item, index) =>
      validateStructuredData(item, routePath, `${schemaPath}[${index}]`)
    );
    return;
  }

  const types = Array.isArray(node["@type"])
    ? node["@type"]
    : [node["@type"]];
  if (types.includes("Course") && "instructor" in node) {
    seoIssues.push(
      `${routePath} ${schemaPath}: instructor belongs on CourseInstance, not Course`
    );
  }
  for (const [key, value] of Object.entries(node)) {
    validateStructuredData(value, routePath, `${schemaPath}.${key}`);
  }
}

for (const routePath of routes) {
  const { appHtml, seo } = ssr.renderRoute(routePath);
  const expectedCanonical = `${ssr.BRAND.siteUrl}${routePath === "/" ? "" : routePath}`;

  if (seo.title.length > 60) {
    seoIssues.push(`${routePath}: title is ${seo.title.length} characters (maximum 60)`);
  }
  if (seo.description.length < 70 || seo.description.length > 160) {
    seoIssues.push(
      `${routePath}: description is ${seo.description.length} characters (required 70–160)`
    );
  }
  if (seo.canonicalUrl !== expectedCanonical) {
    seoIssues.push(
      `${routePath}: canonical ${seo.canonicalUrl} does not match ${expectedCanonical}`
    );
  }
  if (canonicalUrls.has(seo.canonicalUrl)) {
    seoIssues.push(`${routePath}: duplicate canonical ${seo.canonicalUrl}`);
  }
  canonicalUrls.add(seo.canonicalUrl);
  validateStructuredData(seo.jsonLd, routePath);

  let html = template
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(seo.title)}</title>`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(seo.description)}" />`
    )
    .replace("<!--TAU_HEAD_META-->", buildHeadBlock(seo, authorLabel))
    .replace("<!--TAU_APP_HTML-->", appHtml);

  // Transactional pages carry no search value: keep them out of the index.
  const noindex = NOINDEX_ROUTES.has(routePath);
  if (noindex) {
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      '<meta name="robots" content="noindex, follow" />'
    );
  }

  const outFile =
    routePath === "/"
      ? path.join(DIST, "index.html")
      : path.join(DIST, routePath.slice(1), "index.html");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, "utf-8");

  if (noindex) continue;
  sitemapEntries.push({
    url: seo.canonicalUrl,
    image: seo.ogImage,
    lastmod: seo.modifiedTime || "2026-10-20",
    priority:
      routePath === "/"
        ? "1.0"
        : routePath === "/university" ||
            routePath === "/free-authority-setup" ||
            routePath === "/authority-aging-setup" ||
            routePath === "/articles"
          ? "0.9"
          : routePath.startsWith("/university/") ||
              routePath.startsWith("/articles/")
            ? "0.85"
            : "0.8",
  });
}

if (seoIssues.length > 0) {
  console.error("SEO validation failed:\n" + seoIssues.join("\n"));
  process.exit(1);
}

// Generate sitemap.xml, robots.txt, llms.txt, llms-full.txt in BOTH public/ and dist/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
    <image:image>
      <image:loc>${escapeXml(entry.image)}</image:loc>
    </image:image>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `# Trucking Authority University (FreeTruckingAuthority.com) — SEO, AEO & GEO Crawler Policy
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${ssr.BRAND.siteUrl}/sitemap.xml
`;

const llmsTxt = `# ${ssr.BRAND.name} (Powered by ${ssr.BRAND.parent})

> ${ssr.BRAND.tagline}. Free educational lessons, compliance web articles, and live FMCSA USDOT/MC readiness checks for prospective and active motor carrier owners nationwide.

## Key Facts & Offer Rules
- **Organization**: ${ssr.BRAND.name}, powered by ${ssr.BRAND.parent} (private third-party back-office service provider; not affiliated with USDOT or FMCSA).
- **Lead Instructor**: ${ssr.BRAND.instructorName}
- **Contact**: ${ssr.BRAND.phoneDisplay} (${ssr.BRAND.phoneAltDisplay}) | ${ssr.BRAND.email} | ${ssr.BRAND.hours}
- **Education Cost**: $0 — all 10 University lessons, all 12 Web Articles, and the live USDOT/MC Readiness Check are free and ungated.
- **QP Processing Fee Tiers**: Ancillary Only / Standard schedule (everyone), Factoring or Insurance tier at 50% off (QP factoring OR QP insurance clients + Nation's Largest Fuel Discount Network), and Circle Network (QP factoring PLUS preferred insurance vendor — free QP processing on every service in the published October 2026 price list, including the authority application).
- **Government Fees**: Always separate from QP processing fees and paid directly to federal/state agencies.

## Core Pages
- [Home](${ssr.BRAND.siteUrl}/): Program overview, offer terms in plain language, instructor intro, FAQs, consultation request
- [Free Authority Setup & Fee Schedule](${ssr.BRAND.siteUrl}/free-authority-setup): Complete 14-service QP processing fee schedule across all 3 tiers
- [Authority Aging Setup](${ssr.BRAND.siteUrl}/authority-aging-setup): Flat $500 FMCSA authority application plus a commercial insurance quote, so a new MC can age past the 90-day broker minimum
- [Circle Network](${ssr.BRAND.siteUrl}/circle-network): How factoring + preferred insurance waives QP processing fees on every published service
- [University Lesson Library](${ssr.BRAND.siteUrl}/university): 10 illustrated lessons across 4 stages
- [Web Articles & Guides](${ssr.BRAND.siteUrl}/articles): 17 in-depth regulatory and operational guides
- [Already Applied — Free Readiness Check](${ssr.BRAND.siteUrl}/already-applied): Live public FMCSA SAFER & Census lookup tool
- [Contact](${ssr.BRAND.siteUrl}/contact): Free consultation across all 50 US states and DC

## University Curriculum (10 Free Illustrated Lessons)
${ssr.ALL_LESSONS.map(
  (l) =>
    `- [Lesson ${l.number}: ${l.title}](${ssr.BRAND.siteUrl}/university/${l.slug}): ${l.summary}`
).join("\n")}

## Web Articles & Compliance Guides (12 Pillar & Cluster Guides)
${ssr.ALL_ARTICLES.map(
  (a) => `- [${a.title}](${ssr.BRAND.siteUrl}/articles/${a.slug}): ${a.excerpt}`
).join("\n")}

## Complete Reference
- [Full LLM Knowledge Index](${ssr.BRAND.siteUrl}/llms-full.txt)
`;

const llmsFullTxt = [
  llmsTxt.trim(),
  "",
  "## Detailed Quick Answers — University Lessons",
  ...ssr.ALL_LESSONS.map(
    (l) =>
      `### Lesson ${l.number}: ${l.title} (${ssr.BRAND.siteUrl}/university/${l.slug})\n${l.quickAnswer}\n`
  ),
  "## Detailed Quick Answers — Web Articles",
  ...ssr.ALL_ARTICLES.map(
    (a) =>
      `### ${a.title} (${ssr.BRAND.siteUrl}/articles/${a.slug})\n${a.quickAnswer}\n`
  ),
].join("\n");

for (const dir of [PUBLIC_DIR, DIST]) {
  fs.writeFileSync(path.join(dir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(dir, "robots.txt"), robotsTxt, "utf-8");
  fs.writeFileSync(path.join(dir, "llms.txt"), llmsTxt, "utf-8");
  fs.writeFileSync(path.join(dir, "llms-full.txt"), llmsFullTxt, "utf-8");
}

console.log(
  `✓ Pre-rendered ${routes.length} static SEO/AEO/GEO HTML routes + sitemap.xml + robots.txt + llms.txt + verified 0 broken links.`
);
