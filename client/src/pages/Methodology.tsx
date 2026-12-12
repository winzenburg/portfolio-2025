import { useEffect } from "react";
import { Redirect } from "wouter";

/**
 * Legacy Methodology URL. Canonical page is /how-it-works.
 * Netlify also 301s /methodology → /how-it-works for crawlers.
 */
export default function Methodology() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.location.replace("/how-it-works");
    }
  }, []);

  return <Redirect to="/how-it-works" />;
}
