import { useEffect } from "react";
import { Redirect } from "wouter";

/**
 * Legacy Undercurrent case study URL. Canonical page is /case-study/foundpath.
 * Netlify also 301s /case-study/undercurrent → /case-study/foundpath for crawlers.
 */
export default function CaseStudyUndercurrent() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.location.replace("/case-study/foundpath");
    }
  }, []);

  return <Redirect to="/case-study/foundpath" />;
}
