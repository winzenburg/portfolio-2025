import posthog from "./posthog";
import { getPageType, getArticleSlug, getCaseStudySlug } from "./posthog";
import type { ContactIntent, RateSheet } from "./contact-intent";

/**
 * A click can reach two trackers: a button's own onClick and the site-wide
 * listener in main.tsx. Both run for the same click within milliseconds, so
 * the second report of the same event and target is dropped.
 */
const DEDUPE_WINDOW_MS = 1000;
const lastSent = new Map<string, number>();

export function isDuplicateClick(event: string, target: string | undefined): boolean {
  const key = `${event}|${target ?? ""}`;
  const now = Date.now();
  const last = lastSent.get(key);
  lastSent.set(key, now);
  return last !== undefined && now - last < DEDUPE_WINDOW_MS;
}

function baseProperties() {
  const pathname = window.location.pathname;
  return {
    page_title: document.title,
    page_type: getPageType(pathname),
    $pathname: pathname,
    article_slug: getArticleSlug(pathname),
    case_study_slug: getCaseStudySlug(pathname),
  };
}

/** Track CTA button / link clicks */
export function trackCTAClick(
  ctaText: string,
  destination?: string,
  meta?: { placement?: string; service?: string },
) {
  if (isDuplicateClick("cta_click", destination)) return;
  posthog.capture("cta_click", {
    ...baseProperties(),
    cta_text: ctaText,
    destination,
    ...(meta?.placement ? { placement: meta.placement } : {}),
    ...(meta?.service ? { service: meta.service } : {}),
  });
}

/** Track article card clicks from the articles index */
export function trackArticleCardClick(slug: string, title: string, category: string) {
  posthog.capture("article_card_click", {
    ...baseProperties(),
    article_slug: slug,
    article_title: title,
    article_category: category,
  });
}

/** Track case study card clicks from the work page */
export function trackCaseStudyClick(slug: string, title: string) {
  posthog.capture("case_study_click", {
    ...baseProperties(),
    case_study_slug: slug,
    case_study_title: title,
  });
}

/** Track navigation link clicks */
export function trackNavClick(label: string, href: string) {
  if (isDuplicateClick("nav_click", href)) return;
  posthog.capture("nav_click", {
    ...baseProperties(),
    nav_label: label,
    nav_href: href,
  });
}

/** Track contact form submissions */
export function trackContactSubmit(options: {
  hasPlaybook: boolean;
  intent: ContactIntent | null;
  sheet: RateSheet | null;
}): void {
  posthog.capture("contact_form_submit", {
    ...baseProperties(),
    has_playbook_request: options.hasPlaybook,
    contact_intent: options.intent ?? "unspecified",
    rate_sheet: options.sheet,
  });
}

/** Track newsletter signups */
export function trackNewsletterSignup() {
  posthog.capture("newsletter_signup", {
    ...baseProperties(),
  });
}

/** Track external link clicks (LinkedIn, live project sites, GitHub) */
export function trackExternalLink(url: string, platform: string) {
  if (isDuplicateClick("external_link_click", url)) return;
  posthog.capture("external_link_click", {
    ...baseProperties(),
    destination_url: url,
    platform,
  });
}

/** Track article category filter changes on /articles */
export function trackCategoryFilter(category: string) {
  posthog.capture("articles_category_filter", {
    ...baseProperties(),
    selected_category: category,
  });
}

/** Track rate sheet PDF downloads on /services */
export function trackRateSheetDownload(sheetType: "startup" | "enterprise") {
  posthog.capture("rate_sheet_download", {
    ...baseProperties(),
    sheet_type: sheetType,
  });
}

/** Track playbook request clicks from articles to /contact?playbook= */
export function trackPlaybookRequest(playbookId: string, sourceArticleSlug: string) {
  posthog.capture("playbook_request_click", {
    ...baseProperties(),
    playbook_id: playbookId,
    source_article_slug: sourceArticleSlug,
  });
}

/**
 * A call actually booked in the Calendly pop-up. Sends where the click came
 * from, never the invitee's name, email or answers.
 */
export function trackCallBooked(meta: {
  ctaText?: string;
  placement?: string;
  service?: string;
}): void {
  posthog.capture("call_booked", {
    ...baseProperties(),
    ...(meta.ctaText ? { cta_text: meta.ctaText } : {}),
    ...(meta.placement ? { placement: meta.placement } : {}),
    ...(meta.service ? { service: meta.service } : {}),
  });
}

/** First answer on the UX maturity assessment. Does not include answers. */
export function trackAssessmentStart(): void {
  posthog.capture("assessment_started", {
    ...baseProperties(),
  });
}

/** Completed assessment. Scores only, never individual answers. */
export function trackAssessmentComplete(options: {
  total: number;
  level: string;
  weakestDimension: string;
}): void {
  posthog.capture("assessment_completed", {
    ...baseProperties(),
    assessment_total: options.total,
    assessment_level: options.level,
    weakest_dimension: options.weakestDimension,
  });
}
