import { trackCTAClick, trackExternalLink } from "@/lib/analytics";

/** Direct booking URL for strategy calls. No `?back=1`. */
export const CALENDLY_URL = "https://calendly.com/winzenburg/new-meeting-1";

export type CalendlyClickMeta = {
  /** Where the CTA sits on the page (hero, header, offer card, etc.). */
  placement?: string;
  /** Named offer when the click is tied to one engagement. */
  service?: string;
};

/**
 * Track a Calendly CTA the same way as other CTAs, plus as an external link.
 * Safe when PostHog is not initialized (posthog-js no-ops until init).
 */
export function trackCalendlyClick(
  ctaText: string,
  meta?: CalendlyClickMeta,
): void {
  trackCTAClick(ctaText, CALENDLY_URL, meta);
  trackExternalLink(CALENDLY_URL, "calendly");
}
