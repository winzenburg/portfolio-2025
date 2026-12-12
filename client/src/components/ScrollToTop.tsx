import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Restore scroll on in-app navigation. When the URL has a hash, scroll to that
 * target after paint (with sticky-header offset via scroll-mt utilities).
 * Covers direct load, refresh, and client-side route changes.
 */
export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    const hash =
      typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";

    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const scrollToHash = () => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        return true;
      }
      return false;
    };

    if (scrollToHash()) return;

    // Route content may mount a tick later (lazy pages / layout).
    const frame = window.requestAnimationFrame(() => {
      if (scrollToHash()) return;
      window.setTimeout(() => {
        if (!scrollToHash()) {
          window.scrollTo(0, 0);
        }
      }, 50);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  // Direct load / refresh with a hash: same behavior once the document is ready.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;

    const onLoad = () => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    };

    if (document.readyState === "complete") {
      onLoad();
      return;
    }

    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return null;
}
