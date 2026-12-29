/**
 * The look of every winzenburg.com email, in one place.
 *
 * Mail apps can't read the site's stylesheet, so the colors are written out
 * here. They are the light values from client/src/kinetic/brand-winzenburg.css:
 * change both together. Dark values only reach apps that support them (Apple
 * Mail, some others). Gmail and Outlook may invert colors by themselves, so
 * nothing depends on a pale color on a dark fill except the button, which
 * stays readable either way.
 */
export const SITE_URL = "https://winzenburg.com";

// The mailing address US rules ask for in commercial email. This repo is
// public, so callers pass it in from the NEWSLETTER_ADDRESS setting.
const SENDER_NAME = "Ryan Winzenburg";
export const footerAddressText = address =>
  address ? SENDER_NAME + "\n" + address : "";

export const COLORS = {
  page: "#fbf8f2",
  card: "#fefdfa",
  sunken: "#f3f0e7",
  text: "#1d2b3b",
  muted: "#475463",
  line: "#dedad1",
  cobalt: "#255088",
  onCobalt: "#fefdfa",
  clay: "#944c30",
};

const DARK = {
  page: "#1d2833",
  card: "#283440",
  sunken: "#242f3b",
  text: "#dcd9d2",
  muted: "#bdb8af",
  line: "#3f4c59",
  cobalt: "#91bff0",
  onCobalt: "#14202d",
  clay: "#e6ac86",
};

const SERIF = "Fraunces, Georgia, 'Times New Roman', serif";
const SANS =
  "'Source Sans 3', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Holds the last two words together, so no line ends on a single word. */
export function noWidow(html) {
  return html.replace(/ ([^\s<>]{1,14})$/, "&nbsp;$1");
}

export const eyebrow = html =>
  `<p class="e-clay" style="margin:0 0 12px; font-family:${SANS}; font-size:12px; line-height:1.4; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:${COLORS.clay};">${html}</p>`;

export const title = html =>
  `<h1 class="e-text" style="margin:0 0 16px; font-family:${SERIF}; font-size:30px; line-height:1.2; font-weight:600; letter-spacing:-0.02em; color:${COLORS.text};">${noWidow(html)}</h1>`;

export const heading = html =>
  `<h2 class="e-text" style="margin:0 0 12px; font-family:${SERIF}; font-size:21px; line-height:1.3; font-weight:600; letter-spacing:-0.01em; color:${COLORS.text};">${noWidow(html)}</h2>`;

export const paragraph = (html, { muted = true, size = 17, gap = 20 } = {}) =>
  `<p class="${muted ? "e-muted" : "e-text"}" style="margin:0 0 ${gap}px; font-family:${SANS}; font-size:${size}px; line-height:1.55; color:${muted ? COLORS.muted : COLORS.text};">${noWidow(html)}</p>`;

export const link = (href, html) =>
  `<a class="e-link" href="${href}" style="color:${COLORS.cobalt}; text-decoration:underline; text-underline-offset:3px;">${html}</a>`;

export const button = (href, html) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td class="e-button" bgcolor="${COLORS.cobalt}" style="border-radius:6px; background-color:${COLORS.cobalt};"><a class="e-button-text" href="${href}" style="display:inline-block; padding:14px 24px; font-family:${SANS}; font-size:16px; line-height:20px; font-weight:600; color:${COLORS.onCobalt}; text-decoration:none;">${html}</a></td></tr></table>`;

export const rule = () =>
  `<div class="e-line" style="height:1px; margin:28px 0; background-color:${COLORS.line}; font-size:0; line-height:0;">&nbsp;</div>`;

/** A quiet panel inside a card, for the one line worth stopping on. */
export const panel = html =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="e-sunken" bgcolor="${COLORS.sunken}" style="padding:20px 22px; border-radius:8px; background-color:${COLORS.sunken};">${html}</td></tr></table>`;

/** One white card. `image` runs edge to edge across its top. */
export const card = (html, { image = "" } = {}) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;"><tr><td class="e-card" bgcolor="${COLORS.card}" style="border:1px solid ${COLORS.line}; border-radius:8px; background-color:${COLORS.card}; overflow:hidden;">${image}<div class="e-pad" style="padding:32px;">${html}</div></td></tr></table>`;

export const image = (src, alt) =>
  `<img src="${src}" alt="${escapeHtml(alt)}" width="598" style="display:block; width:100%; height:auto; border:0; border-radius:7px 7px 0 0;">`;

/**
 * The page around the cards: name at the top, reason and unsubscribe below.
 * `preheader` is the line a mailbox shows after the subject.
 */
export function layout({
  subject,
  preheader,
  name = "Ryan Winzenburg",
  body,
  reason,
  address,
  unsubscribeUrl,
}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${subject}</title>
<style>
@media (max-width: 480px) {
  .e-pad { padding: 24px 20px !important; }
  h1 { font-size: 26px !important; }
}
@media (prefers-color-scheme: dark) {
  .e-page { background-color: ${DARK.page} !important; }
  .e-card { background-color: ${DARK.card} !important; border-color: ${DARK.line} !important; }
  .e-sunken { background-color: ${DARK.sunken} !important; }
  .e-line { background-color: ${DARK.line} !important; }
  .e-text { color: ${DARK.text} !important; }
  .e-muted { color: ${DARK.muted} !important; }
  .e-clay { color: ${DARK.clay} !important; }
  .e-link { color: ${DARK.cobalt} !important; }
  .e-button { background-color: ${DARK.cobalt} !important; }
  .e-button-text { color: ${DARK.onCobalt} !important; }
}
</style>
</head>
<body class="e-page" style="margin:0; padding:0; background-color:${COLORS.page};">
<div style="display:none; max-height:0; overflow:hidden; opacity:0;">${preheader}</div>
<table role="presentation" class="e-page" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.page}" style="background-color:${COLORS.page};"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;"><tr><td align="left">
<p style="margin:0 0 20px; font-family:${SERIF}; font-size:18px; line-height:1.3; font-weight:600;"><a class="e-text" href="${SITE_URL}" style="color:${COLORS.text}; text-decoration:none;">${name}</a></p>
${body}
<p class="e-muted" style="margin:24px 0 0; font-family:${SANS}; font-size:14px; line-height:1.55; color:${COLORS.muted};">${reason}<br>${address ? `${SENDER_NAME}<br>${escapeHtml(address)}<br>` : ""}${link(unsubscribeUrl, "Unsubscribe")}</p>
</td></tr></table>
</td></tr></table>
</body>
</html>`;
}
