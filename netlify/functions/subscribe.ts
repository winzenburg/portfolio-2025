import { Resend } from "resend";
import {
  guardSignupRequest,
  handleFormTokenRequest,
  jsonResponse,
  type GuardEvent,
  type GuardResponse,
} from "./lib/signup-guard";

type NetlifyFunctionHandler = (event: GuardEvent) => Promise<GuardResponse>;

export const handler: NetlifyFunctionHandler = async (event) => {
  if (event.httpMethod === "GET") {
    return handleFormTokenRequest();
  }

  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    console.error("Missing RESEND_API_KEY or RESEND_AUDIENCE_ID environment variable");
    return jsonResponse(500, { error: "Newsletter signup is not configured." });
  }

  const guard = await guardSignupRequest(event);
  if (guard.kind === "respond") {
    return guard.response;
  }
  const { email } = guard.body;

  const resend = new Resend(apiKey);

  const { error } = await resend.contacts.create({
    email,
    audienceId,
    unsubscribed: false,
  });

  if (error) {
    console.error("Resend contact create error:", error);
    return jsonResponse(502, { error: "Something went wrong. Please try again." });
  }

  return jsonResponse(200, { success: true });
};
