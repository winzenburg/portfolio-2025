import { trackCTAClick, trackExternalLink } from "@/lib/analytics";

/** Primary booking URL for 30-minute product-bet calls. */
export const CALENDLY_URL = "https://calendly.com/winzenburg";

/**
 * Track a Calendly CTA the same way as other CTAs, plus as an external link.
 * Safe when PostHog is not initialized (posthog-js no-ops until init).
 */
export function trackCalendlyClick(ctaText: string): void {
  trackCTAClick(ctaText, CALENDLY_URL);
  trackExternalLink(CALENDLY_URL, "calendly");
}
