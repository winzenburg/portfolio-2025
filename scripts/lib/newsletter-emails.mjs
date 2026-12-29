/**
 * The two Signal Over Noise emails: the welcome and the weekly issue.
 * Each returns a subject, the HTML, and a plain text version.
 */
import {
  SITE_URL,
  button,
  card,
  escapeHtml,
  eyebrow,
  heading,
  image,
  layout,
  link,
  panel,
  paragraph,
  rule,
  title,
} from "./email-kit.mjs";

const NAME = "Signal Over Noise";
const REASON =
  "You're getting this because you signed up for Signal Over Noise at winzenburg.com.";

/** Resend fills this in, but only for broadcasts. */
const BROADCAST_UNSUBSCRIBE = "{{{RESEND_UNSUBSCRIBE_URL}}}";

// The mailing address US rules ask for in commercial email. This repo is
// public, so callers pass it in from the NEWSLETTER_ADDRESS setting.
const footerText = (address, unsubscribeUrl) =>
  [REASON, address, `Unsubscribe: ${unsubscribeUrl}`]
    .filter(Boolean)
    .join("\n");

const strong = html => `<strong style="font-weight:600;">${html}</strong>`;

export function welcomeEmail({ address } = {}) {
  const subject = `Welcome to ${NAME}`;
  const about =
    "Signal Over Noise is one email a week on AI and product strategy, for leaders who want outcomes. Each issue picks the few things worth acting on from the week's articles and videos.";
  const next =
    "The next issue arrives on Monday. Until then, the past issues are all on the site.";
  const reply =
    "Have a question, or something I should cover? Reply to this email. It comes to me.";
  const archiveUrl = `${SITE_URL}/subscribe`;
  // Sent on its own, not as a broadcast, so it needs the site's own page.
  const unsubscribeUrl = `${SITE_URL}/unsubscribe`;

  const html = layout({
    subject,
    preheader: "One email a week, for leaders who want outcomes.",
    name: NAME,
    body: card(
      [
        eyebrow("Welcome"),
        title("You're on the list."),
        paragraph(about),
        paragraph(next, { gap: 28 }),
        button(archiveUrl, "Read past issues"),
        rule(),
        paragraph(reply, { gap: 16 }),
        paragraph("Ryan", { muted: false, gap: 0 }),
      ].join("\n")
    ),
    reason: REASON,
    address,
    unsubscribeUrl,
  });

  const text = [
    "You're on the list.",
    about,
    next,
    `Read past issues: ${archiveUrl}`,
    reply,
    "Ryan",
    footerText(address, unsubscribeUrl),
  ].join("\n\n");

  return { subject, html, text };
}

const REQUIRED = [
  "date",
  "signal",
  "signalBody",
  "scanned",
  "signals",
  "watch",
  "method",
];

/** "2026-12-28" becomes "December 28, 2026". */
function longDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`"date" must look like 2027-01-04, not "${date}"`);
  }
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function sourceUrl(url) {
  if (!/^https:\/\//.test(url ?? "")) {
    throw new Error(`Every link must start with https://, not "${url}"`);
  }
  return escapeHtml(url);
}

const sources = list =>
  paragraph(
    `${strong("Sources:")}<br>${list
      .map(s => link(sourceUrl(s.url), escapeHtml(s.title)))
      .join("<br>")}`,
    { size: 15 }
  );

const signalCard = (s, i) =>
  card(
    [
      eyebrow(
        `${i + 1} &middot; ${escapeHtml(s.topic)} &middot; ${escapeHtml(s.heat)} heat`
      ),
      heading(escapeHtml(s.title)),
      paragraph(escapeHtml(s.body)),
      sources(s.sources),
      panel(
        paragraph(`${strong("Strategic read:")} ${escapeHtml(s.read)}`, {
          muted: false,
          size: 16,
          gap: 0,
        })
      ),
    ].join("\n")
  );

/** `issue` is the JSON in emails/issues. `radar` and `hero` can be left out. */
export function weeklyIssue(issue, { address } = {}) {
  const missing = REQUIRED.filter(key => !issue[key]?.length);
  if (missing.length) {
    throw new Error(`The issue is missing: ${missing.join(", ")}`);
  }
  const week = longDate(issue.date);
  const subject = `${NAME}: Week of ${week}`;
  const webUrl = `${SITE_URL}/pulse/${issue.date}`;
  const { radar, hero } = issue;

  const html = layout({
    subject,
    preheader: escapeHtml(issue.preheader ?? issue.signal),
    name: NAME,
    body: [
      card(
        [
          eyebrow(`Week of ${week}`),
          title(escapeHtml(issue.signal)),
          paragraph(escapeHtml(issue.signalBody)),
          paragraph(escapeHtml(issue.scanned), { size: 15, gap: 28 }),
          button(webUrl, "Read it on the site"),
        ].join("\n"),
        { image: hero ? image(sourceUrl(hero.url), hero.alt) : "" }
      ),
      ...issue.signals.map(signalCard),
      radar &&
        card(
          [
            eyebrow("Also on the radar"),
            heading(escapeHtml(radar.title)),
            paragraph(escapeHtml(radar.body)),
            sources(radar.sources),
          ].join("\n")
        ),
      card(
        eyebrow("Worth your time") +
          issue.watch
            .map(
              (w, i) =>
                (i ? rule() : "") +
                heading(link(sourceUrl(w.url), escapeHtml(w.title))) +
                paragraph(escapeHtml(w.by), { size: 15, gap: 8 }) +
                paragraph(escapeHtml(w.why), { gap: 0 })
            )
            .join("\n")
      ),
      paragraph(escapeHtml(issue.method), { size: 14, gap: 0 }),
    ]
      .filter(Boolean)
      .join("\n"),
    reason: REASON,
    address,
    unsubscribeUrl: BROADCAST_UNSUBSCRIBE,
  });

  const sourceLines = list =>
    `Sources:\n${list.map(s => `- ${s.title}: ${s.url}`).join("\n")}`;
  const text = [
    `${NAME}\nWeek of ${week}`,
    issue.signal,
    issue.signalBody,
    issue.scanned,
    `Read it on the site: ${webUrl}`,
    ...issue.signals.flatMap((s, i) => [
      `${i + 1}. ${s.title} (${s.topic}, ${s.heat.toLowerCase()} heat)`,
      s.body,
      sourceLines(s.sources),
      `Strategic read: ${s.read}`,
    ]),
    ...(radar
      ? [
          `Also on the radar: ${radar.title}`,
          radar.body,
          sourceLines(radar.sources),
        ]
      : []),
    "Worth your time",
    ...issue.watch.map(w => `${w.title}\n${w.by}\n${w.why}\n${w.url}`),
    issue.method,
    footerText(address, BROADCAST_UNSUBSCRIBE),
  ].join("\n\n");

  return { subject, html, text };
}
