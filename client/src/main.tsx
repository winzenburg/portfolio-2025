import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initPostHog } from "./lib/posthog";
import { trackCTAClick, trackNavClick, trackExternalLink } from "./lib/analytics";
import { installCalendlyPopup } from "./lib/calendly";
import {
  clearChunkReloadGuard,
  tryReloadOnceForChunkError,
} from "./lib/chunkLoadRecovery";

initPostHog();

// Stale tabs after a deploy: Vite fires this when a preloaded chunk 404s.
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  tryReloadOnceForChunkError();
});

// After a healthy boot, allow a future deploy to recover again.
window.setTimeout(() => {
  clearChunkReloadGuard();
}, 10_000);

const CTA_PHRASES = [
  "Schedule a Call",
  "Schedule Call",
  "Get the Playbook",
  "Download",
  "Let's Talk",
  "Get in Touch",
  "View Case Studies",
  "Read My Thinking",
  "Send Message",
];

installCalendlyPopup();

document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  const anchor = target.closest("a") as HTMLAnchorElement | null;
  const button = target.closest("button") as HTMLButtonElement | null;
  // Read the whole link or button, not the icon or span that was hit.
  const text = (
    anchor?.textContent ??
    button?.textContent ??
    target.textContent ??
    ""
  ).trim();

  const navAnchor = target.closest("nav a, header a") as HTMLAnchorElement | null;

  // CTA tracking: known CTA wording anywhere, or a contact/schedule link outside
  // the nav (nav links are counted as nav_click below, not twice).
  const isCtaText =
    CTA_PHRASES.some((phrase) => text.includes(phrase)) ||
    (!navAnchor &&
      (anchor?.href?.includes("/contact") || anchor?.href?.includes("schedule")));

  if (isCtaText) {
    trackCTAClick(text, anchor?.href);
  }

  // Nav link tracking
  if (navAnchor) {
    trackNavClick(navAnchor.textContent?.trim() ?? "", navAnchor.href);
  }

  // External link tracking, catch any link opening in a new tab. Links that
  // already report themselves (Calendly, LinkedIn, live sites) are dropped by
  // the dedupe in analytics.ts.
  if (anchor?.target === "_blank" && anchor.href) {
    const url = anchor.href;
    let platform = "unknown";
    if (url.includes("calendly.com")) platform = "calendly";
    else if (url.includes("linkedin.com")) platform = "linkedin";
    else if (url.includes("github.com")) platform = "github";
    else if (url.includes("cultivate")) platform = "cultivate";
    else if (url.includes("kinlet")) platform = "kinlet";
    else if (url.includes("kinetic-ui.com")) platform = "kinetic-ui";
    else {
      try {
        platform = new URL(url).hostname;
      } catch {
        platform = "unknown";
      }
    }

    trackExternalLink(url, platform);
  }
});

createRoot(document.getElementById("root")!).render(<App />);
