import type { View } from "./brand";

export type RouteMatch =
  | { kind: "checkout"; view: "checkout"; path: "/checkout" }
  | { kind: "box-authority"; view: "box-authority"; path: "/box-authority" }
  | { kind: "about"; view: "about"; path: "/about" }
  | { kind: "cart"; view: "cart"; path: "/cart" }
  | { kind: "home"; view: "home"; path: "/" }
  | { kind: "semi-authority"; view: "semi-authority"; path: "/semi-authority" }
  | { kind: "hot-shot-authority"; view: "hot-shot-authority"; path: "/hot-shot-authority" }
  | { kind: "setup"; view: "setup"; path: "/free-authority-setup" }
  | { kind: "authority-aging"; view: "authority-aging"; path: "/authority-aging-setup" }
  | { kind: "circle"; view: "circle"; path: "/circle-network" }
  | { kind: "university"; view: "university"; path: "/university" }
  | { kind: "lesson"; view: "university"; slug: string; path: string }
  | { kind: "articles"; view: "articles"; path: "/articles" }
  | { kind: "article"; view: "articles"; slug: string; path: string }
  | { kind: "already-applied"; view: "already-applied"; path: "/already-applied" }
  | { kind: "contact"; view: "contact"; path: "/contact" }
  | { kind: "privacy"; view: "privacy"; path: "/privacy-policy" }
  | { kind: "offer-terms"; view: "offer-terms"; path: "/offer-terms" };

export function viewToPath(view: View): string {
  switch (view) {
    case "checkout":
      return "/checkout";
    case "box-authority":
      return "/box-authority";
    case "about":
      return "/about";
    case "cart":
      return "/cart";
    case "home":
      return "/";
    case "semi-authority":
      return "/semi-authority";
    case "hot-shot-authority":
      return "/hot-shot-authority";
    case "setup":
      return "/free-authority-setup";
    case "authority-aging":
      return "/authority-aging-setup";
    case "circle":
      return "/circle-network";
    case "university":
      return "/university";
    case "articles":
      return "/articles";
    case "already-applied":
      return "/already-applied";
    case "contact":
      return "/contact";
    case "privacy":
      return "/privacy-policy";
    case "offer-terms":
      return "/offer-terms";
  }
}

export function normalizePathname(raw: string): string {
  const withoutOrigin = raw.replace(/^https?:\/\/[^/]+/i, "");
  const withoutQuery = withoutOrigin.split("?")[0].split("#")[0];
  if (!withoutQuery || withoutQuery === "/") return "/";
  return withoutQuery.endsWith("/") ? withoutQuery.slice(0, -1) : withoutQuery;
}

export function parseRoute(rawPath: string): RouteMatch {
  const path = normalizePathname(rawPath);

  if (path === "/" || path === "") {
    return { kind: "home", view: "home", path: "/" };
  }
  if (path === "/checkout") return { kind: "checkout", view: "checkout", path: "/checkout" };
  if (path === "/box-authority") return { kind: "box-authority", view: "box-authority", path: "/box-authority" };
  if (path === "/about") return { kind: "about", view: "about", path: "/about" };
  if (path === "/cart") {
    return { kind: "cart", view: "cart", path: "/cart" };
  }
  if (path === "/semi-authority") {
    return { kind: "semi-authority", view: "semi-authority", path: "/semi-authority" };
  }
  if (path === "/hot-shot-authority") {
    return { kind: "hot-shot-authority", view: "hot-shot-authority", path: "/hot-shot-authority" };
  }
  if (path === "/free-authority-setup" || path === "/setup") {
    return { kind: "setup", view: "setup", path: "/free-authority-setup" };
  }
  if (path === "/authority-aging-setup" || path === "/authority-aging") {
    return {
      kind: "authority-aging",
      view: "authority-aging",
      path: "/authority-aging-setup",
    };
  }
  if (path === "/circle-network" || path === "/circle") {
    return { kind: "circle", view: "circle", path: "/circle-network" };
  }
  if (path === "/university") {
    return { kind: "university", view: "university", path: "/university" };
  }
  if (path.startsWith("/university/")) {
    const slug = path.slice("/university/".length).trim();
    if (slug) {
      return {
        kind: "lesson",
        view: "university",
        slug,
        path: `/university/${slug}`,
      };
    }
    return { kind: "university", view: "university", path: "/university" };
  }
  if (path === "/articles") {
    return { kind: "articles", view: "articles", path: "/articles" };
  }
  if (path.startsWith("/articles/")) {
    const slug = path.slice("/articles/".length).trim();
    if (slug) {
      return {
        kind: "article",
        view: "articles",
        slug,
        path: `/articles/${slug}`,
      };
    }
    return { kind: "articles", view: "articles", path: "/articles" };
  }
  if (path === "/already-applied") {
    return {
      kind: "already-applied",
      view: "already-applied",
      path: "/already-applied",
    };
  }
  if (path === "/contact") {
    return { kind: "contact", view: "contact", path: "/contact" };
  }
  if (path === "/privacy-policy" || path === "/privacy") {
    return { kind: "privacy", view: "privacy", path: "/privacy-policy" };
  }
  if (path === "/offer-terms" || path === "/terms") {
    return { kind: "offer-terms", view: "offer-terms", path: "/offer-terms" };
  }

  return { kind: "home", view: "home", path: "/" };
}

type RouteListener = (nextPath: string) => void;
const listeners = new Set<RouteListener>();

export function subscribeToNavigation(listener: RouteListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function navigateTo(pathOrView: string): void {
  const targetPath = pathOrView.startsWith("/")
    ? normalizePathname(pathOrView)
    : viewToPath(pathOrView as View);

  if (typeof window !== "undefined") {
    const hashIndex = pathOrView.indexOf("#");
    const hash = hashIndex >= 0 ? pathOrView.slice(hashIndex) : "";
    const fullTarget = `${targetPath}${hash}`;
    if (window.location.pathname !== targetPath || window.location.hash !== hash) {
      window.history.pushState({}, "", fullTarget);
    }
    listeners.forEach((fn) => fn(targetPath));
    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return;
        }
        window.scrollTo(0, 0);
      });
    } else {
      window.scrollTo(0, 0);
    }
  }
}
