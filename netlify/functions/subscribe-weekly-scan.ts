import {
  guardSignupRequest,
  handleFormTokenRequest,
  jsonResponse,
  partnerCorsHeaders,
  type GuardEvent,
  type GuardResponse,
} from "./lib/signup-guard";
import { welcomeEmail } from "../../scripts/lib/newsletter-emails.mjs";

const RESEND_API_BASE = "https://api.resend.com";

/** The weekly issue's own sender. A test welcome from ryan@ landed in Gmail's spam. */
const FROM = "Ryan Winzenburg | Signal Over Noise <newsletter@winzenburg.com>";

/** The welcome email says a reply comes to Ryan. */
const REPLY_TO = "ryan@winzenburg.com";

const UNSUBSCRIBE_URL = "https://winzenburg.com/unsubscribe";

type NetlifyFunctionHandler = (event: GuardEvent) => Promise<GuardResponse>;

/**
 * Other sites of Ryan's that may show this signup form inline. Their signups
 * join the same Signal Over Noise list, marked with a source.
 */
const PARTNER_HOSTS = ["kinetic-ui.com", "www.kinetic-ui.com"] as const;

/** Allowed values for the optional `source` field, and the env var that holds each one's Resend segment. */
const SOURCE_SEGMENT_ENV: Record<string, string> = {
  "kinetic-ui-mcp": "RESEND_KINETIC_MCP_SEGMENT_ID",
};

function isAlreadyExistsError(status: number, body: unknown): boolean {
  if (status === 409) return true;
  if (
    status === 422 &&
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof (body as { message: unknown }).message === "string"
  ) {
    const msg = (body as { message: string }).message.toLowerCase();
    return msg.includes("already exists") || msg.includes("duplicate");
  }
  return false;
}

export const handler: NetlifyFunctionHandler = async (event) => {
  const cors = partnerCorsHeaders(event, PARTNER_HOSTS);
  const response = await handle(event);
  return { ...response, headers: { ...response.headers, ...cors } };
};

async function handle(event: GuardEvent): Promise<GuardResponse> {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: {}, body: "" };
  }

  if (event.httpMethod === "GET") {
    return handleFormTokenRequest();
  }

  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId =
    process.env.RESEND_WEEKLY_SCAN_SEGMENT_ID ??
    "1c45d141-2cfa-40bc-b78d-e3c838ef5164";
  const topicId =
    process.env.RESEND_WEEKLY_SCAN_TOPIC_ID ??
    "5228eb84-30e6-4af9-a6f1-808387c8e58c";

  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable");
    return jsonResponse(500, { error: "Subscription is not configured." });
  }

  const guard = await guardSignupRequest(event, { extraHosts: PARTNER_HOSTS });
  if (guard.kind === "respond") {
    return guard.response;
  }
  const parsed = guard.body;

  const { email, firstName } = parsed;

  // Create (or update) the contact, assigning the segment and topic.
  // An optional source (e.g. the Kinetic UI MCP page) adds a second segment
  // when its segment id is configured, so those readers can get their own notes.
  const source = typeof parsed.raw.source === "string" ? parsed.raw.source : "";
  const sourceSegmentEnv = Object.hasOwn(SOURCE_SEGMENT_ENV, source) ? SOURCE_SEGMENT_ENV[source] : null;
  const sourceSegmentId = sourceSegmentEnv ? process.env[sourceSegmentEnv] : undefined;
  const segments = [{ id: segmentId }];
  if (sourceSegmentId) segments.push({ id: sourceSegmentId });

  const contactPayload: Record<string, unknown> = {
    email,
    unsubscribed: false,
    segments,
    topics: [{ id: topicId, subscription: "opt_in" }],
  };
  if (firstName) {
    contactPayload.first_name = firstName;
  }

  const contactRes = await fetch(`${RESEND_API_BASE}/contacts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contactPayload),
  });

  const isNewContact = contactRes.ok;
  if (!contactRes.ok) {
    const errBody: unknown = await contactRes.json().catch(() => ({}));

    if (isAlreadyExistsError(contactRes.status, errBody)) {
      // Contact already exists — treat as success (idempotent).
    } else {
      console.error(
        "Resend contact create error:",
        contactRes.status,
        errBody,
      );
      return jsonResponse(502, {
        error: "Something went wrong. Please try again.",
      });
    }
  }

  // Someone already on the list has had their welcome. If the send fails, log it
  // and still return success, because the contact is subscribed.
  if (isNewContact) {
    const address = process.env.NEWSLETTER_ADDRESS?.trim();
    if (!address) {
      console.warn("NEWSLETTER_ADDRESS is not set, so the welcome has no mailing address");
    }
    const { subject, html, text } = welcomeEmail({ address });
    try {
      const welcomeRes = await fetch(`${RESEND_API_BASE}/emails`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FROM,
          to: [email],
          reply_to: REPLY_TO,
          headers: { "List-Unsubscribe": `<${UNSUBSCRIBE_URL}>` },
          subject,
          html,
          text,
        }),
      });
      if (!welcomeRes.ok) {
        const welcomeErr: unknown = await welcomeRes.json().catch(() => ({}));
        console.warn("Welcome email not sent:", welcomeRes.status, welcomeErr);
      }
    } catch (err) {
      console.warn("Welcome email request failed:", err);
    }
  }

  return jsonResponse(200, { success: true });
}
