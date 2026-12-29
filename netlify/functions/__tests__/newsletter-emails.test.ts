import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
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
    expect(email.html).toContain(
      "<br>Ryan Winzenburg<br>" + ADDRESS + '<br><a class="e-link" href="https://winzenburg.com/unsubscribe"',
    );
    expect(email.text).toContain(
      "\nRyan Winzenburg\n" + ADDRESS + "\nUnsubscribe: https://winzenburg.com/unsubscribe",
    );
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

describe("mailing address", () => {
  const issue = JSON.parse(
    fs.readFileSync("emails/issues/2026-12-28.json", "utf8")
  );
  let dir: string;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "newsletter-"));
  });
  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  function articleDryRun(address: string) {
    const htmlPath = path.join(dir, "article.html");
    const result = spawnSync(
      process.execPath,
      ["scripts/notify-subscribers.js", "--dry-run", "--html", htmlPath],
      {
        encoding: "utf8",
        env: { PATH: process.env.PATH ?? "", NEWSLETTER_ADDRESS: address },
      }
    );
    return {
      result,
      html: fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, "utf8") : "",
    };
  }

  it("puts the sender and address directly above the unsubscribe link in every broadcast", () => {
    const weekly = weeklyIssue(issue, { address: ADDRESS });
    const article = articleDryRun(ADDRESS);
    expect(article.result.status).toBe(0);
    for (const email of [
      weekly,
      { html: article.html, text: article.result.stdout },
    ]) {
      expect(email.html).toContain(
        "<br>Ryan Winzenburg<br>" +
          ADDRESS +
          '<br><a class="e-link" href="{{{RESEND_UNSUBSCRIBE_URL}}}"'
      );
      expect(email.text).toContain(
        "\nRyan Winzenburg\n" +
          ADDRESS +
          "\nUnsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}"
      );
    }
  });

  it("escapes the address in HTML", () => {
    const { html } = weeklyIssue(issue, { address: "1 <Main> & Co" });
    expect(html).toContain("1 &lt;Main&gt; &amp; Co");
  });

  it("leaves the sender block out when there is no address", () => {
    const { html, text } = weeklyIssue(issue);
    expect(html).not.toContain("<br>Ryan Winzenburg<br>");
    expect(text).not.toContain("\nRyan Winzenburg\n");
    expect(html).not.toContain("undefined");
    expect(text).not.toContain("undefined");
  });

  it("stops the article notification when the address is missing", () => {
    const { result, html } = articleDryRun("");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Set NEWSLETTER_ADDRESS first");
    expect(html).toBe("");
  });
});
