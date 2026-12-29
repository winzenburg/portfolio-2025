import fs from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { weeklyIssue } from "../../../scripts/lib/newsletter-emails.mjs";
import { handler } from "../subscribe-weekly-scan";
import { resetRateLimits } from "../lib/signup-guard";

const HEADERS = { origin: "https://winzenburg.com", "x-nf-client-connection-ip": "203.0.113.30" };
const fetchMock = vi.fn();

async function signUp() {
  const form = await handler({ httpMethod: "GET", body: null, headers: HEADERS });
  const { formToken } = JSON.parse(form.body) as { formToken: string };
  vi.advanceTimersByTime(5000);
  return handler({
    httpMethod: "POST",
    body: JSON.stringify({ email: "reader@example.com", formToken }),
    headers: HEADERS,
  });
}

function sentEmails(): Record<string, unknown>[] {
  return fetchMock.mock.calls
    .filter(([url]) => String(url).endsWith("/emails"))
    .map(([, init]) => JSON.parse(String((init as RequestInit).body)) as Record<string, unknown>);
}

const ADDRESS = "123 Example St, Denver, CO 80202";

describe("welcome email", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-29T18:00:00Z"));
    vi.stubGlobal("fetch", fetchMock);
    process.env.RESEND_API_KEY = "test-key";
    process.env.NEWSLETTER_ADDRESS = ADDRESS;
    resetRateLimits();
    fetchMock.mockReset().mockImplementation(async () => new Response("{}", { status: 200 }));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    delete process.env.RESEND_API_KEY;
    delete process.env.NEWSLETTER_ADDRESS;
  });

  it("sends a new subscriber the site's own welcome email, once", async () => {
    expect((await signUp()).statusCode).toBe(200);
    const [email, ...rest] = sentEmails();
    expect(rest).toHaveLength(0);
    expect(email).toMatchObject({
      from: "Ryan Winzenburg | Signal Over Noise <newsletter@winzenburg.com>",
      to: ["reader@example.com"],
      reply_to: "ryan@winzenburg.com",
      headers: { "List-Unsubscribe": "<https://winzenburg.com/unsubscribe>" },
      subject: "Welcome to Signal Over Noise",
    });
    // Resend refuses a send that has both a template and html.
    expect(email).not.toHaveProperty("template");
    expect(email.html).toContain("You're on the");
    // Resend only fills its own unsubscribe tag in broadcasts.
    expect(`${email.html}${email.text}`).not.toContain("{{");
    expect(email.text).toContain("https://winzenburg.com/unsubscribe");
    expect(email.html).toContain(ADDRESS);
    expect(email.text).toContain(ADDRESS);
  });

  it("doesn't welcome someone who is already on the list", async () => {
    fetchMock.mockImplementation(async () => new Response("{}", { status: 409 }));
    expect((await signUp()).statusCode).toBe(200);
    expect(sentEmails()).toHaveLength(0);
  });

  it("still signs the reader up when the welcome email fails", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    fetchMock.mockImplementation(
      async (url: string) => new Response("{}", { status: url.endsWith("/emails") ? 422 : 200 }),
    );
    expect((await signUp()).statusCode).toBe(200);
  });
});

describe("weekly issue", () => {
  const issue = JSON.parse(fs.readFileSync("emails/issues/2026-12-28.json", "utf8"));

  it("fills in the subject, the site link and Resend's unsubscribe tag", () => {
    const { subject, html, text } = weeklyIssue(issue, { address: ADDRESS });
    expect(subject).toBe("Signal Over Noise: Week of December 28, 2026");
    for (const body of [html, text]) {
      expect(body).toContain("https://winzenburg.com/pulse/2026-12-28");
      expect(body).toContain("{{{RESEND_UNSUBSCRIBE_URL}}}");
      expect(body).toContain(ADDRESS);
      expect(body).not.toContain("undefined");
    }
  });

  it("escapes text and refuses an incomplete issue", () => {
    const { html } = weeklyIssue({ ...issue, signal: "Speed < proof" });
    expect(html).toContain("Speed &lt;");
    expect(() => weeklyIssue({ ...issue, watch: [] })).toThrow(/missing: watch/);
    expect(() => weeklyIssue({ ...issue, date: "Jan 4" })).toThrow(/date/);
  });
});
