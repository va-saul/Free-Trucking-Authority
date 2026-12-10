import { BRAND, SERVICES } from "./brand";
import { ALL_ARTICLES, getArticleBySlug } from "./data/articles";
import { ALL_LESSONS, getLessonBySlug } from "./data/lessons";
import {
  ALREADY_APPLIED_SEO_DATA,
  AUTHORITY_AGING_SEO_DATA,
  CIRCLE_SEO_DATA,
  CONTACT_SEO_DATA,
  HOME_SEO_DATA,
  SETUP_SEO_DATA,
  UNIVERSITY_SEO_DATA,
} from "./data/pageSeo";
import type { FaqItem } from "./data/types";
import type { RouteMatch } from "./router";

export interface RouteSeoPayload {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  canonicalUrl: string;
  ogType: "website" | "article";
  ogImage: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd: Record<string, unknown>;
}

const SITE_URL = BRAND.siteUrl;

function buildBaseEntities() {
  return [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#parent-org`,
      name: BRAND.parent,
      url: "https://www.qptrucking.com",
      sameAs: ["https://www.qptrucking.com"],
      logo: `${SITE_URL}${BRAND.logoImage}`,
      telephone: BRAND.phoneTel,
      email: BRAND.email,
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BRAND.phoneTel,
        email: BRAND.email,
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: ["English"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
      },
    },
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
      url: SITE_URL,
      description:
        "Free educational program teaching prospective and active motor carrier owners how to start, activate, and maintain trucking authority, compliance filings, and cash flow.",
      logo: `${SITE_URL}${BRAND.logoImage}`,
      parentOrganization: { "@id": `${SITE_URL}/#parent-org` },
      telephone: BRAND.phoneTel,
      email: BRAND.email,
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#instructor`,
      name: BRAND.instructorName,
      jobTitle: "Lead Instructor",
      image: `${SITE_URL}${BRAND.instructorImage}`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND.name,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/university?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

function buildBreadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function getRouteSeo(route: RouteMatch): RouteSeoPayload {
  const baseEntities = buildBaseEntities();

  if (route.kind === "lesson") {
    const lesson = getLessonBySlug(route.slug) ?? ALL_LESSONS[0];
    const path = `/university/${lesson.slug}`;
    const canonicalUrl = `${SITE_URL}${path}`;
    const ogImage = `${SITE_URL}${lesson.heroImage}`;
    const keywords = [
      ...lesson.shortKeywords.map((k) => k.keyword),
      ...lesson.longKeywords.map((k) => k.keyword),
    ];

    return {
      title: lesson.metaTitle,
      description: lesson.metaDescription,
      keywords,
      canonicalPath: path,
      canonicalUrl,
      ogType: "article",
      ogImage,
      publishedTime: lesson.publishedDate,
      modifiedTime: lesson.updatedDate,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "University", path: "/university" },
            { name: lesson.title, path },
          ]),
          {
            "@type": ["LearningResource", "Article"],
            "@id": `${canonicalUrl}#lesson`,
            headline: lesson.title,
            name: `Lesson ${lesson.number}: ${lesson.title}`,
            description: lesson.metaDescription,
            abstract: lesson.quickAnswer,
            image: [ogImage, `${SITE_URL}${lesson.secondaryImage}`],
            datePublished: lesson.publishedDate,
            dateModified: lesson.updatedDate,
            inLanguage: "en-US",
            isAccessibleForFree: true,
            educationalLevel: "Beginner to Intermediate",
            learningResourceType: "Lesson Guide",
            author: { "@id": `${SITE_URL}/#instructor` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntityOfPage: canonicalUrl,
            keywords: keywords.join(", "),
            isPartOf: { "@id": `${SITE_URL}/university#course` },
          },
          {
            "@type": "HowTo",
            name: lesson.diagram.title,
            description: lesson.diagram.subtitle,
            step: lesson.diagram.steps.map((s, idx) => ({
              "@type": "HowToStep",
              position: idx + 1,
              name: s.heading,
              text: s.detail,
            })),
          },
          buildFaqSchema(lesson.faqs),
        ],
      },
    };
  }

  if (route.kind === "article") {
    const article = getArticleBySlug(route.slug) ?? ALL_ARTICLES[0];
    const path = `/articles/${article.slug}`;
    const canonicalUrl = `${SITE_URL}${path}`;
    const ogImage = `${SITE_URL}${article.heroImage}`;
    const keywords = [
      ...article.shortKeywords.map((k) => k.keyword),
      ...article.longKeywords.map((k) => k.keyword),
    ];

    return {
      title: article.metaTitle,
      description: article.metaDescription,
      keywords,
      canonicalPath: path,
      canonicalUrl,
      ogType: "article",
      ogImage,
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Web Articles", path: "/articles" },
            { name: article.title, path },
          ]),
          {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            articleSection: article.category,
            headline: article.title,
            description: article.metaDescription,
            abstract: article.quickAnswer,
            image: [ogImage],
            datePublished: article.publishedDate,
            dateModified: article.updatedDate,
            inLanguage: "en-US",
            isAccessibleForFree: true,
            author: { "@id": `${SITE_URL}/#instructor` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntityOfPage: canonicalUrl,
            keywords: keywords.join(", "),
          },
          {
            "@type": "HowTo",
            name: article.diagram.title,
            description: article.diagram.subtitle,
            step: article.diagram.steps.map((s, idx) => ({
              "@type": "HowToStep",
              position: idx + 1,
              name: s.heading,
              text: s.detail,
            })),
          },
          buildFaqSchema(article.faqs),
        ],
      },
    };
  }

  if (route.kind === "university") {
    const canonicalUrl = `${SITE_URL}/university`;
    const keywords = [
      ...UNIVERSITY_SEO_DATA.shortKeywords.map((k) => k.keyword),
      ...UNIVERSITY_SEO_DATA.longKeywords.map((k) => k.keyword),
    ];
    return {
      title: "Free Trucking Authority Course & Lesson Library",
      description:
        "Explore 10 free trucking lessons in 4 stages: Before Applying, Getting Ready, First Load, and Running Your Company, with illustrated guides and FAQs.",
      keywords,
      canonicalPath: "/university",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/authority-or-lease-on.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "University Lesson Library", path: "/university" },
          ]),
          {
            "@type": "Course",
            "@id": `${canonicalUrl}#course`,
            name: "Trucking Authority University — Complete Paperwork & Launch Curriculum",
            description:
              "Free 10-lesson practical curriculum covering authority vs. lease-on, startup budgeting, USDOT vs. MC, insurance readiness, BOC-3 filings, getting paid, broker vetting, and annual compliance.",
            provider: { "@id": `${SITE_URL}/#organization` },
            isAccessibleForFree: true,
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              inLanguage: "en-US",
              instructor: { "@id": `${SITE_URL}/#instructor` },
            },
            hasPart: ALL_LESSONS.map((l, idx) => ({
              "@type": "LearningResource",
              position: idx + 1,
              name: `Lesson ${l.number}: ${l.title}`,
              description: l.summary,
              url: `${SITE_URL}/university/${l.slug}`,
              image: `${SITE_URL}${l.heroImage}`,
            })),
          },
          buildFaqSchema(UNIVERSITY_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "articles") {
    const canonicalUrl = `${SITE_URL}/articles`;
    return {
      title: "Trucking Authority Articles & Compliance Guides",
      description:
        "Read 17 motor carrier guides on free trucking authority, USDOT/MC numbers, authority costs, insurance, IFTA/IRP, UCR, Form 2290, and safety audits.",
      keywords: ALL_ARTICLES.map((a) => a.title),
      canonicalPath: "/articles",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/usdot-vs-mc.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Web Articles & Guides", path: "/articles" },
          ]),
          {
            "@type": "CollectionPage",
            name: "Trucking Authority Knowledge Hub & Web Articles",
            url: canonicalUrl,
            isAccessibleForFree: true,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: ALL_ARTICLES.map((a, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: a.title,
                url: `${SITE_URL}/articles/${a.slug}`,
              })),
            },
          },
          buildFaqSchema(UNIVERSITY_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "about" || route.kind === "box-authority" || route.kind === "checkout") {
    const name = route.kind === "about" ? "About QP Trucking Solutions" : route.kind === "box-authority" ? "Box Truck Authority Setup" : "Review Your Order";
    const canonicalUrl = `${SITE_URL}${route.path}`;
    return {
      title: `${name} | ${BRAND.name}`,
      description: route.kind === "about" ? "Meet the QP team helping trucking companies navigate authority setup, compliance filings, factoring, insurance, and business services." : route.kind === "box-authority" ? "Explore authority setup for box trucks, sprinter vans, and miscellaneous equipment, including package contents, processing fees, and eligibility details." : "Review your selected trucking authority services, package details, processing fees, and acknowledgments before checkout is enabled.",
      keywords: [name, "trucking authority"], canonicalPath: route.path, canonicalUrl,
      ogType: "website", ogImage: `${SITE_URL}/images/${route.kind === "box-authority" ? "box-van-hero.jpg" : "home-blue-semi.jpg"}`,
      jsonLd: { "@context": "https://schema.org", "@graph": [...baseEntities, buildBreadcrumb([{ name: "Home", path: "/" }, { name, path: route.path }])] },
    };
  }

  if (route.kind === "cart") {
    const canonicalUrl = `${SITE_URL}/cart`;
    return { title: `Your Cart | ${BRAND.name}`, description: "Review selected trucking services and packages, compare processing fees, remove items, and continue to the order review page.", keywords: ["cart", "trucking services"], canonicalPath: "/cart", canonicalUrl, ogType: "website", ogImage: `${SITE_URL}${BRAND.logoImage}`, jsonLd: { "@context": "https://schema.org", "@graph": [...baseEntities, buildBreadcrumb([{ name: "Home", path: "/" }, { name: "Cart", path: "/cart" }])] } };
  }

  if (route.kind === "semi-authority" || route.kind === "hot-shot-authority") {
    const hotShot = route.kind === "hot-shot-authority";
    const name = hotShot ? "Hot Shot Authority" : "Semi Authority";
    const canonicalUrl = `${SITE_URL}${route.path}`;
    return {
      title: `${name} Setup | ${BRAND.name}`,
      description: `Explore ${name.toLowerCase()} setup packages and the Circle Network rebate for qualifying carriers. Government fees are separate.`,
      keywords: [name, "trucking authority setup", "Circle Network"],
      canonicalPath: route.path,
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/${hotShot ? "hotshot-hero.jpg" : "home-blue-semi.jpg"}`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([{ name: "Home", path: "/" }, { name, path: route.path }]),
          { "@type": "WebPage", name, url: canonicalUrl, description: `${name} setup packages and Circle Network rebate information.` },
        ],
      },
    };
  }

  if (route.kind === "setup") {
    const canonicalUrl = `${SITE_URL}/free-authority-setup`;
    return {
      title: "Trucking Authority Setup & Processing Fee Schedule",
      description:
        "Compare QP processing fees for LLC, EIN, USDOT/MC, BOC-3, IRP, IFTA, UCR, and Form 2290 across Standard, Factoring/Insurance, and Circle tiers.",
      keywords: [
        ...SETUP_SEO_DATA.shortKeywords.map((k) => k.keyword),
        ...SETUP_SEO_DATA.longKeywords.map((k) => k.keyword),
      ],
      canonicalPath: "/free-authority-setup",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/startup-costs.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Free Authority Setup", path: "/free-authority-setup" },
          ]),
          {
            "@type": "Service",
            name: "Motor Carrier Authority & Compliance Filing Assistance",
            provider: { "@id": `${SITE_URL}/#parent-org` },
            areaServed: "US",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "QP Published Processing Fee Schedule (Government Fees Separate)",
              itemListElement: SERVICES.map((s) => ({
                "@type": "Offer",
                name: s.name,
                description: s.blurb,
                price: String(s.standard),
                priceCurrency: "USD",
              })),
            },
          },
          buildFaqSchema(SETUP_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "authority-aging") {
    const canonicalUrl = `${SITE_URL}/authority-aging-setup`;
    return {
      title: "Authority Aging Setup — $500 FMCSA Filing & Quote",
      description:
        "Age a new MC authority past the 90-day broker blockade for a flat $500. Includes the FMCSA authority application and a commercial insurance quote.",
      keywords: [
        ...AUTHORITY_AGING_SEO_DATA.shortKeywords.map((k) => k.keyword),
        ...AUTHORITY_AGING_SEO_DATA.longKeywords.map((k) => k.keyword),
      ],
      canonicalPath: "/authority-aging-setup",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/authority-or-lease-on.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Authority Aging Setup", path: "/authority-aging-setup" },
          ]),
          {
            "@type": "Service",
            name: "Authority Aging Setup",
            serviceType: "FMCSA authority application and commercial insurance quote",
            description:
              "A flat-fee setup that files a motor carrier authority application and provides a commercial insurance quote so a new MC authority can age past the 90-day broker minimum.",
            provider: { "@id": `${SITE_URL}/#parent-org` },
            areaServed: "US",
            offers: {
              "@type": "Offer",
              price: "500",
              priceCurrency: "USD",
              description:
                "QP processing fee only. Government filing fees and insurance premiums are separate.",
            },
          },
          buildFaqSchema(AUTHORITY_AGING_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "circle") {
    const canonicalUrl = `${SITE_URL}/circle-network`;
    return {
      title: "Circle Network Fee Waivers & Fuel Discounts",
      description:
        "Learn how QP factoring and preferred insurance qualify carriers for Circle Network, with most compliance processing fees waived plus fuel discounts.",
      keywords: [
        ...CIRCLE_SEO_DATA.shortKeywords.map((k) => k.keyword),
        ...CIRCLE_SEO_DATA.longKeywords.map((k) => k.keyword),
      ],
      canonicalPath: "/circle-network",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/circle-network-offer.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Circle Network", path: "/circle-network" },
          ]),
          buildFaqSchema(CIRCLE_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "already-applied") {
    const canonicalUrl = `${SITE_URL}/already-applied`;
    return {
      title: "MC Number Lookup: Free USDOT & MC Status Check",
      description:
        "Free MC number lookup: check any USDOT or MC record, then review authority status, BOC-3, BMC-91 insurance, MCS-150, UCR, and audit readiness.",
      keywords: [
        ...ALREADY_APPLIED_SEO_DATA.shortKeywords.map((k) => k.keyword),
        ...ALREADY_APPLIED_SEO_DATA.longKeywords.map((k) => k.keyword),
      ],
      canonicalPath: "/already-applied",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/boc-3-explained.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Already Applied — Readiness Check", path: "/already-applied" },
          ]),
          {
            "@type": "WebApplication",
            name: "Free FMCSA USDOT & MC Carrier Readiness Check",
            url: canonicalUrl,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          },
          buildFaqSchema(ALREADY_APPLIED_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "contact") {
    const canonicalUrl = `${SITE_URL}/contact`;
    return {
      title: `Free Trucking Authority Consultation | ${BRAND.phoneDisplay}`,
      description:
        "Speak with a real QP Trucking Solutions specialist at 833-ROAD-HOG (833-762-3464) or request a free authority consultation across all 50 US states and DC.",
      keywords: [
        ...CONTACT_SEO_DATA.shortKeywords.map((k) => k.keyword),
        ...CONTACT_SEO_DATA.longKeywords.map((k) => k.keyword),
      ],
      canonicalPath: "/contact",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}/images/lessons/authority-or-lease-on.jpg`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          {
            "@type": "ContactPage",
            name: `Contact ${BRAND.name}`,
            url: canonicalUrl,
          },
          buildFaqSchema(CONTACT_SEO_DATA.faqs),
        ],
      },
    };
  }

  if (route.kind === "privacy") {
    const canonicalUrl = `${SITE_URL}/privacy-policy`;
    return {
      title: `Privacy Policy | ${BRAND.name}`,
      description: "Read our Privacy Policy to learn what inquiry details we collect, how contact consent and opt-out work, and how QP protects carrier information.",
      keywords: ["Privacy Policy", BRAND.name, BRAND.parent],
      canonicalPath: "/privacy-policy",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}${BRAND.logoImage}`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ],
      },
    };
  }

  if (route.kind === "offer-terms") {
    const canonicalUrl = `${SITE_URL}/offer-terms`;
    return {
      title: "Offer Terms & Fee Waiver Conditions",
      description: `Review published Offer Terms for ${BRAND.parent}: Standard, Factoring/Insurance, and Circle Network eligibility rules and separate government agency fees.`,
      keywords: ["Offer Terms", "Circle Network terms", BRAND.parent],
      canonicalPath: "/offer-terms",
      canonicalUrl,
      ogType: "website",
      ogImage: `${SITE_URL}${BRAND.logoImage}`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          ...baseEntities,
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Offer Terms", path: "/offer-terms" },
          ]),
        ],
      },
    };
  }

  // Home route "/"
  return {
    title: "Trucking Authority: Free Guides to Get Your MC & USDOT",
    description:
      "Free trucking authority lessons: how to get your MC and USDOT numbers, BOC-3, insurance, IFTA and costs. Free MC lookup tool. Gov't fees separate.",
    keywords: [
      ...HOME_SEO_DATA.shortKeywords.map((k) => k.keyword),
      ...HOME_SEO_DATA.longKeywords.map((k) => k.keyword),
    ],
    canonicalPath: "/",
    canonicalUrl: SITE_URL,
    ogType: "website",
    ogImage: `${SITE_URL}/images/lessons/authority-or-lease-on.jpg`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ...baseEntities,
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: SITE_URL,
          name: `${BRAND.name} — Free Education for the Paperwork Side of Trucking`,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-US",
        },
        buildFaqSchema(HOME_SEO_DATA.faqs),
      ],
    },
  };
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applySeoToDocument(seo: RouteSeoPayload) {
  if (typeof document === "undefined") return;

  document.title = seo.title;
  upsertMeta("name", "description", seo.description);
  upsertMeta("name", "keywords", seo.keywords.join(", "));
  upsertMeta(
    "name",
    "robots",
    seo.canonicalPath === "/cart" || seo.canonicalPath === "/checkout"
      ? "noindex, follow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  );
  upsertMeta("name", "author", `${BRAND.instructorName}, ${BRAND.name}`);
  upsertMeta("property", "og:site_name", BRAND.name);
  upsertMeta("property", "og:locale", "en_US");
  upsertMeta("property", "og:type", seo.ogType);
  upsertMeta("property", "og:title", seo.title);
  upsertMeta("property", "og:description", seo.description);
  upsertMeta("property", "og:url", seo.canonicalUrl);
  upsertMeta("property", "og:image", seo.ogImage);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", seo.title);
  upsertMeta("name", "twitter:description", seo.description);
  upsertMeta("name", "twitter:image", seo.ogImage);

  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  ) as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", seo.canonicalUrl);

  let ldScript = document.head.querySelector(
    'script#tau-jsonld[type="application/ld+json"]'
  ) as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement("script");
    ldScript.id = "tau-jsonld";
    ldScript.type = "application/ld+json";
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(seo.jsonLd);
}
