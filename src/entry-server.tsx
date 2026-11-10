import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { BRAND, FAQS, PRICING_NOTES, SERVICES } from "./brand";
import { ALL_ARTICLES, INLINE_KEYWORD_LINKS } from "./data/articles";
import { ALL_LESSONS } from "./data/lessons";
import {
  ALREADY_APPLIED_SEO_DATA,
  AUTHORITY_AGING_SEO_DATA,
  CIRCLE_SEO_DATA,
  CONTACT_SEO_DATA,
  HOME_SEO_DATA,
  SETUP_SEO_DATA,
  UNIVERSITY_SEO_DATA,
} from "./data/pageSeo";
import { parseRoute } from "./router";
import { getRouteSeo } from "./seo";

export function getAllPrerenderRoutes(): string[] {
  return [
    "/",
    "/cart",
    "/checkout",
    "/box-authority",
    "/about",
    "/free-authority-setup",
    "/authority-aging-setup",
    "/semi-authority",
    "/hot-shot-authority",
    "/circle-network",
    "/university",
    ...ALL_LESSONS.map((l) => `/university/${l.slug}`),
    "/articles",
    ...ALL_ARTICLES.map((a) => `/articles/${a.slug}`),
    "/already-applied",
    "/contact",
    "/privacy-policy",
    "/offer-terms",
  ];
}

export function renderRoute(path: string) {
  const route = parseRoute(path);
  const seo = getRouteSeo(route);
  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>
  );
  return { appHtml, seo };
}

export {
  BRAND,
  SERVICES,
  PRICING_NOTES,
  FAQS,
  ALL_LESSONS,
  ALL_ARTICLES,
  INLINE_KEYWORD_LINKS,
  HOME_SEO_DATA,
  SETUP_SEO_DATA,
  AUTHORITY_AGING_SEO_DATA,
  CIRCLE_SEO_DATA,
  UNIVERSITY_SEO_DATA,
  ALREADY_APPLIED_SEO_DATA,
  CONTACT_SEO_DATA,
};
