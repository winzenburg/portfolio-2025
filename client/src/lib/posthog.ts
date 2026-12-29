import posthog from "posthog-js";

const POSTHOG_KEY = "phc_xOzbNL7vMBFgbZshZEcs3LIvAwBjNvQLVo0bERsv53k";
const POSTHOG_HOST = "https://us.posthog.com";

/**
 * Only the live site counts. Local dev, Netlify deploy previews and the
 * build's own prerender pass (headless Chrome on 127.0.0.1) send nothing.
 */
const PRODUCTION_HOSTS = new Set(["winzenburg.com", "www.winzenburg.com"]);

export function isProductionHost(hostname: string): boolean {
  return PRODUCTION_HOSTS.has(hostname);
}

export function initPostHog() {
  if (typeof window === "undefined") return;
  if (!isProductionHost(window.location.hostname)) return;
  if (navigator.webdriver) return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: "identified_only",
    // Disable automatic pageview, we fire it manually per route change
    // so it includes the correct page title and metadata
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: false,
  });
}

/** Derive a page type from the current pathname for richer event properties */
export function getPageType(pathname: string): string {
  if (pathname === "/" || pathname === "") return "home";
  if (pathname.startsWith("/articles/")) return "article";
  if (pathname.startsWith("/case-study/")) return "case_study";
  if (pathname === "/articles") return "articles_index";
  if (pathname === "/work") return "work";
  if (pathname === "/about") return "about";
  if (pathname === "/services" || pathname === "/consulting") return "consulting";
  if (pathname === "/assessment") return "assessment";
  if (pathname === "/how-it-works" || pathname === "/methodology") {
    return "how_it_works";
  }
  if (pathname === "/contact") return "contact";
  if (pathname === "/privacy") return "privacy";
  if (pathname === "/gallery") return "gallery";
  return "other";
}

/** Extract the article slug from /articles/:slug */
export function getArticleSlug(pathname: string): string | null {
  const match = pathname.match(/^\/articles\/(.+)$/);
  return match ? match[1] : null;
}

/** Extract the case study slug from /case-study/:slug */
export function getCaseStudySlug(pathname: string): string | null {
  const match = pathname.match(/^\/case-study\/(.+)$/);
  return match ? match[1] : null;
}

export default posthog;
