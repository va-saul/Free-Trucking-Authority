import { useEffect, useState, useCallback } from "react";

/**
 * Tiny hash-based router.
 * Hash routing works on any static host (no rewrite rules needed) and keeps
 * the browser back button working – both were broken in the original build,
 * which kept the whole app in a single `view` state variable.
 *
 * Routes look like  #/ucr/apply  or  #/info/boc-3
 */
export interface Route {
  path: string;          // e.g. "/ucr/apply"
  segments: string[];    // ["ucr", "apply"]
  query: URLSearchParams;
}

function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart = ""] = raw.split("?");
  const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  const segments = path.split("/").filter(Boolean);
  return { path, segments, query: new URLSearchParams(queryPart) };
}

export function navigate(path: string, opts: { replace?: boolean; scroll?: boolean } = {}) {
  const target = `#${path.startsWith("/") ? path : `/${path}`}`;
  if (opts.replace) {
    window.history.replaceState(null, "", target);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else if (window.location.hash !== target) {
    window.location.hash = target;
  }
  if (opts.scroll !== false) {
    // Let the new view mount before scrolling.
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Scroll to a section on the home page; navigates home first if needed. */
export function useScrollToSection() {
  return useCallback((id: string) => {
    const doScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    };
    if (parseHash(window.location.hash).path !== "/") {
      navigate("/", { scroll: false });
      setTimeout(doScroll, 250);
    } else {
      doScroll();
    }
  }, []);
}
