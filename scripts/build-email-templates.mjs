#!/usr/bin/env node
/**
 * Writes the emails that are sent from outside this repo, so they carry the
 * site's look. Paste or upload the results where each email lives.
 *
 *   node scripts/build-email-templates.mjs            # emails/*.html templates
 *   node scripts/build-email-templates.mjs --samples <folder>
 *                                                     # filled in, to look at
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  button,
  card,
  eyebrow,
  heading,
  layout,
  link,
  panel,
  paragraph,
  rule,
  title,
} from "./lib/email-kit.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NAME = "Signal Over Noise";
const REASON =
  "You're getting this because you signed up for Signal Over Noise at winzenburg.com.";

function welcome({ unsubscribeUrl }) {
  return layout({
    subject: `Welcome to ${NAME}`,
    preheader: "One email a week, for leaders who want outcomes.",
    name: NAME,
    body: card(
      [
        eyebrow("Welcome"),
        title("You're on the list."),
        paragraph(
          "Signal Over Noise is one email a week on AI and product strategy, for leaders who want outcomes. Each issue picks the few things worth acting on from the week's articles and videos."
        ),
        paragraph(
          "The next issue arrives on Monday. Until then, the past issues are all on the site.",
          { gap: 28 }
        ),
        button(`${SITE_URL}/subscribe`, "Read past issues"),
        rule(),
        paragraph(
          "Have a question, or something I should cover? Reply to this email. It comes to me.",
          { gap: 16 }
        ),
        paragraph("Ryan", { muted: false, gap: 0 }),
      ].join("\n")
    ),
    reason: REASON,
    unsubscribeUrl,
  });
}

const signalCard = s =>
  card(
    [
      eyebrow(`${s.label}`),
      heading(s.title),
      paragraph(s.body),
      paragraph(
        `<strong style="font-weight:600;">Watch:</strong><br>${s.sources.map(x => link(x.url, x.title)).join("<br>")}`,
        { size: 15 }
      ),
      panel(
        paragraph(
          `<strong style="font-weight:600;">What it means:</strong> ${s.read}`,
          { muted: false, size: 16, gap: 0 }
        )
      ),
    ].join("\n")
  );

function weekly(d) {
  const list = items =>
    items.map((html, i) => (i ? rule() : "") + html).join("\n");
  return layout({
    subject: `${NAME}: Week of ${d.week}`,
    preheader: d.preheader,
    name: NAME,
    body: [
      card(
        [
          eyebrow(`Week of ${d.week}`),
          title(d.signal),
          paragraph(d.signalBody),
          paragraph(d.scanned, { size: 15, gap: 28 }),
          button(d.webUrl, "Read it on the site"),
        ].join("\n")
      ),
      d.beforeSignals ?? "",
      ...d.signals.map(signalCard),
      d.afterSignals ?? "",
      card(
        eyebrow("Worth your time") +
          list(
            d.watch.map(
              w =>
                heading(link(w.url, w.title)) +
                paragraph(w.by, { size: 15, gap: 8 }) +
                paragraph(w.why, { gap: 0 })
            )
          )
      ),
      card(
        eyebrow("Founder moves") +
          list(
            d.moves.map(
              m =>
                heading(m.name) +
                paragraph(m.body, { gap: 8 }) +
                paragraph(
                  `<strong style="font-weight:600;">Next:</strong> ${m.next}`,
                  { muted: false, gap: 0 }
                )
            )
          )
      ),
      paragraph(d.method, { size: 14, gap: 0 }),
    ]
      .filter(Boolean)
      .join("\n"),
    reason: REASON,
    unsubscribeUrl: d.unsubscribeUrl,
  });
}

/** {{NAMES}} are for the tool that writes the issue. Repeat a block per item. */
const WEEKLY_TEMPLATE = {
  week: "{{WEEK_OF}}",
  preheader: "{{PREHEADER}}",
  signal: "{{CENTRAL_SIGNAL}}",
  signalBody: "{{CENTRAL_SIGNAL_BODY}}",
  scanned: "{{CHANNELS}} channels read, {{UPLOADS}} new pieces this week",
  webUrl: "{{ISSUE_URL}}",
  beforeSignals: "<!-- SIGNAL: repeat this card for each signal -->",
  signals: [
    {
      label: "{{SIGNAL_LABEL}}",
      title: "{{SIGNAL_TITLE}}",
      body: "{{SIGNAL_BODY}}",
      sources: [{ url: "{{SOURCE_URL}}", title: "{{SOURCE_TITLE}}" }],
      read: "{{SIGNAL_MEANING}}",
    },
  ],
  afterSignals: "<!-- END SIGNAL -->",
  watch: [
    {
      url: "{{WATCH_URL}}",
      title: "{{WATCH_TITLE}}",
      by: "{{WATCH_BY}}",
      why: "{{WATCH_WHY}}",
    },
  ],
  moves: [
    { name: "{{MOVE_NAME}}", body: "{{MOVE_BODY}}", next: "{{MOVE_NEXT}}" },
  ],
  method: "{{METHOD_NOTE}}",
  unsubscribeUrl: "{{{RESEND_UNSUBSCRIBE_URL}}}",
};

const YT = "https://www.youtube.com/watch?v=";
/** Shortened from the issue already published for the week of December 21, 2026. */
const WEEKLY_SAMPLE = {
  week: "December 21, 2026",
  preheader:
    "Agent funnels with real numbers, agents that drive a computer, and the controls around both.",
  signal:
    "The agent is becoming an employee, so the business being built is the governance harness.",
  signalBody:
    "Agents now act. They drive a computer, screen leads, edit video and hold budgets. The value is moving to what surrounds them: spending limits, permissions, checks, and a person who approves the step that counts.",
  scanned: "17 channels read, 32 new pieces this week",
  webUrl: `${SITE_URL}/pulse/2026-12-21`,
  signals: [
    {
      label: "Signal 1 &middot; High confidence",
      title: "The agent funnel got real numbers",
      body: "Eric Siu published the full results of an AI sales agent built with $84.07 in tokens: 442 LinkedIn messages screened, 41 good fits, 34 replies and 8 responses. The controls around it make it credible, with a confidence floor, daily limits and a person approving every send.",
      sources: [
        {
          url: `${YT}41ZM9AXdaP0`,
          title: "How We Built an AI SDR With $84 in Tokens (Eric Siu)",
        },
      ],
      read: "The way to sell AI is no longer that the model is smart. It's the funnel, the guardrail and the number.",
    },
    {
      label: "Signal 2 &middot; High confidence",
      title: "Agents that drive the desktop became usable",
      body: "Three independent creators reached the same view this week. Riley Brown expects agents with their own budgets and payment cards within 2027.",
      sources: [
        {
          url: `${YT}7H-_TUMqiQA`,
          title: "ChatGPT Skydive is Crazy (Greg Isenberg)",
        },
        {
          url: `${YT}Uw8L2R6Mrbo`,
          title: "AI Is About to Go Insane (Riley Brown)",
        },
      ],
      read: "The limit has moved from what an agent can do to what it's allowed to do. The timelines are one creator's guess.",
    },
  ],
  watch: [
    {
      url: `${YT}SX1e13JPYvA`,
      title: "The State of Agent Engineering",
      by: "Latent Space &middot; 80 min",
      why: "What enterprises ask for before production: budgets, identity, authorization, and a person who approves.",
    },
  ],
  moves: [
    {
      name: "Foundpath",
      body: "Every assessment should end with the next easiest step, and the system should remember why.",
      next: "define what a next step holds: the action, the reason, the effort and the confidence.",
    },
  ],
  method:
    "View counts and earnings are what creators report, and I haven't verified them. This is commentary, not investment, legal or tax advice.",
  unsubscribeUrl: `${SITE_URL}/unsubscribe`,
};

const samplesAt = process.argv.indexOf("--samples");
if (samplesAt !== -1) {
  const dir = process.argv[samplesAt + 1];
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "weekly-issue.html"), weekly(WEEKLY_SAMPLE));
  fs.writeFileSync(
    path.join(dir, "welcome.html"),
    welcome({ unsubscribeUrl: `${SITE_URL}/unsubscribe` })
  );
  console.log(`Samples written to ${dir}`);
} else {
  const dir = path.join(root, "emails");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "weekly-issue.html"),
    weekly(WEEKLY_TEMPLATE)
  );
  fs.writeFileSync(
    path.join(dir, "welcome.html"),
    welcome({ unsubscribeUrl: "{{{RESEND_UNSUBSCRIBE_URL}}}" })
  );
  console.log("Templates written to emails/");
}
