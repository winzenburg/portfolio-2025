import {
  guardSignupRequest,
  handleFormTokenRequest,
  jsonResponse,
  partnerCorsHeaders,
  type GuardEvent,
  type GuardResponse,
} from "./lib/signup-guard";

const RESEND_API_BASE = "https://api.resend.com";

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
  const fromAddress =
    process.env.RESEND_FROM ?? "Ryan Winzenburg | Signal Over Noise <ryan@winzenburg.com>";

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

  // Attempt to send the welcome email via the published template.
  // Tries the renamed alias first; falls back to the legacy alias in case
  // the Resend template rename hasn't fully propagated yet.
  // If the send fails for any reason, we log and return success — the contact
  // is already subscribed.
  const welcomeTemplates = [
    "weekly-ai-founder-pulse-welcome",
    "weekly-ai-native-scan-welcome",
  ];
  for (const template of welcomeTemplates) {
    try {
      const welcomeRes = await fetch(`${RESEND_API_BASE}/emails`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [email],
          template,
        }),
      });

      if (welcomeRes.ok) {
        break;
      }

      const welcomeErr: unknown = await welcomeRes.json().catch(() => ({}));
      if (template === welcomeTemplates[welcomeTemplates.length - 1]) {
        console.warn(
          "Welcome email not sent (template may still be draft):",
          welcomeRes.status,
          welcomeErr,
        );
      } else {
        console.warn(
          `Welcome template "${template}" failed (${welcomeRes.status}), trying fallback.`,
        );
      }
    } catch (err) {
      console.warn(`Welcome email request failed for template "${template}":`, err);
    }
  }

  return jsonResponse(200, { success: true });
}
