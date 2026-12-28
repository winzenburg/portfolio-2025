import { trackCTAClick, trackExternalLink, trackCallBooked } from "@/lib/analytics";

/** Direct booking URL for strategy calls. No `?back=1`. */
export const CALENDLY_URL = "https://calendly.com/winzenburg/new-meeting-1";

const WIDGET_JS = "https://assets.calendly.com/assets/external/widget.js";
const WIDGET_CSS = "https://assets.calendly.com/assets/external/widget.css";

export type CalendlyClickMeta = {
  /** Where the CTA sits on the page (hero, header, offer card, etc.). */
  placement?: string;
  /** Named offer when the click is tied to one engagement. */
  service?: string;
};

/** The last Book a call click, so a booking can be tied back to its button. */
let lastClick: (CalendlyClickMeta & { ctaText?: string }) | null = null;

/**
 * Track a Calendly CTA the same way as other CTAs, plus as an external link.
 * Safe when PostHog is not initialized (posthog-js no-ops until init).
 */
export function trackCalendlyClick(
  ctaText: string,
  meta?: CalendlyClickMeta,
): void {
  lastClick = { ctaText, ...meta };
  trackCTAClick(ctaText, CALENDLY_URL, meta);
  trackExternalLink(CALENDLY_URL, "calendly");
}

type CalendlyGlobal = {
  initPopupWidget: (options: { url: string }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyGlobal;
  }
}

let widgetLoad: Promise<CalendlyGlobal> | null = null;

function loadWidget(): Promise<CalendlyGlobal> {
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (widgetLoad) return widgetLoad;

  widgetLoad = new Promise<CalendlyGlobal>((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = WIDGET_CSS;
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = WIDGET_JS;
    script.async = true;
    script.onload = () =>
      window.Calendly ? resolve(window.Calendly) : reject(new Error("Calendly missing"));
    script.onerror = () => reject(new Error("Calendly widget failed to load"));
    document.head.appendChild(script);
  }).catch((error) => {
    widgetLoad = null;
    throw error;
  });

  return widgetLoad;
}

function isCalendlyLink(anchor: HTMLAnchorElement): boolean {
  return anchor.href.startsWith(CALENDLY_URL);
}

/**
 * Opens Book a call links in Calendly's pop-up on the page instead of a new
 * tab, so the site hears when a call is actually booked (`call_booked`).
 * Cmd/Ctrl/Shift/middle clicks still open a new tab, and if Calendly's
 * script can't load, the visitor goes to the Calendly page in the same tab.
 */
export function installCalendlyPopup(): void {
  if (typeof window === "undefined") return;

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const anchor = (event.target as Element | null)?.closest?.("a[href]") as
      | HTMLAnchorElement
      | null;
    if (!anchor || !isCalendlyLink(anchor)) return;

    event.preventDefault();
    const url = anchor.href;
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url });
      return;
    }
    loadWidget()
      .then((calendly) => calendly.initPopupWidget({ url }))
      .catch(() => {
        window.location.assign(url);
      });
  });

  // Warm the widget when someone moves toward a Book a call link.
  const warm = (event: Event) => {
    const anchor = (event.target as Element | null)?.closest?.("a[href]") as
      | HTMLAnchorElement
      | null;
    if (anchor && isCalendlyLink(anchor)) void loadWidget().catch(() => {});
  };
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("focusin", warm);

  window.addEventListener("message", (event) => {
    if (event.origin !== "https://calendly.com") return;
    const data = event.data as { event?: unknown } | null;
    if (!data || data.event !== "calendly.event_scheduled") return;
    // The payload holds links to the booking; none of it is sent on.
    trackCallBooked(lastClick ?? {});
    lastClick = null;
  });
}
