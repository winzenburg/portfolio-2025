import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const resendCreate = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    contacts = { create: resendCreate };
  },
}));

import { handler as weeklyScanHandler } from "../subscribe-weekly-scan";
import { handler as subscribeHandler } from "../subscribe";
import {
  isDotStuffedGmail,
  isGibberishName,
  issueFormToken,
  resetRateLimits,
  verifyFormToken,
} from "../lib/signup-guard";

const SITE_HEADERS = { origin: "https://winzenburg.com", "x-nf-client-connection-ip": "203.0.113.10" };

type Handler = (event: {
  httpMethod: string;
  body: string | null;
  headers?: Record<string, string>;
}) => Promise<{ statusCode: number; body: string }>;

const fetchMock = vi.fn();

function resendCalls(): number {
  const weekly = fetchMock.mock.calls.filter(([url]) => String(url).includes("api.resend.com")).length;
  return weekly + resendCreate.mock.calls.length;
}

async function getToken(handler: Handler): Promise<string> {
  const res = await handler({ httpMethod: "GET", body: null, headers: SITE_HEADERS });
  expect(res.statusCode).toBe(200);
  return (JSON.parse(res.body) as { formToken: string }).formToken;
}

async function post(
  handler: Handler,
  body: Record<string, unknown>,
  headers: Record<string, string> = SITE_HEADERS,
) {
  const res = await handler({ httpMethod: "POST", body: JSON.stringify(body), headers });
  return { status: res.statusCode, json: JSON.parse(res.body) as Record<string, unknown> };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-21T20:00:00Z"));
  process.env.RESEND_API_KEY = "test-key";
  process.env.RESEND_AUDIENCE_ID = "aud";
  delete process.env.TURNSTILE_SECRET_KEY;
  delete process.env.TURNSTILE_SITE_KEY;
  resetRateLimits();
  resendCreate.mockReset().mockResolvedValue({ data: { id: "c" }, error: null });
  fetchMock.mockReset().mockImplementation(async (url: string) => {
    if (String(url).includes("siteverify")) {
      return new Response(JSON.stringify({ success: false }), { status: 200 });
    }
    return new Response(JSON.stringify({ id: "ok" }), { status: 200 });
  });
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const handlers: Array<[string, Handler]> = [
  ["subscribe-weekly-scan (Signal Over Noise)", weeklyScanHandler as Handler],
  ["subscribe (Articles)", subscribeHandler as Handler],
];

for (const [name, handler] of handlers) {
  describe(name, () => {
    it.each(["lys.maitland@gmail.com", "melisa@workingharder.com", "ryanwinzenburg@gmail.com"])(
      "accepts legitimate signup %s",
      async (email) => {
        const formToken = await getToken(handler);
        vi.advanceTimersByTime(8000);
        const res = await post(handler, { email, firstName: "Lys", company_url: "", formToken });
        expect(res.status).toBe(200);
        expect(res.json.success).toBe(true);
        expect(resendCalls()).toBeGreaterThan(0);
      },
    );

    it("silently drops honeypot hits without calling Resend", async () => {
      const formToken = await getToken(handler);
      vi.advanceTimersByTime(8000);
      const res = await post(handler, {
        email: "bot@example.com",
        company_url: "https://spam.example",
        formToken,
      });
      expect(res.status).toBe(200);
      expect(res.json.success).toBe(true);
      expect(resendCalls()).toBe(0);
    });

    it("silently drops submissions faster than 2 seconds", async () => {
      const formToken = await getToken(handler);
      vi.advanceTimersByTime(500);
      const res = await post(handler, { email: "fast@example.com", formToken });
      expect(res.status).toBe(200);
      expect(resendCalls()).toBe(0);
    });

    it("silently drops raw POST bots with no form token", async () => {
      const res = await post(handler, { email: "rawbot@example.com" });
      expect(res.status).toBe(200);
      expect(resendCalls()).toBe(0);
    });

    it("silently drops forged form tokens", async () => {
      const forged = `v1.${Date.now() - 10000}.abc.notasignature`;
      const res = await post(handler, { email: "forged@example.com", formToken: forged });
      expect(res.status).toBe(200);
      expect(resendCalls()).toBe(0);
    });

    it("rejects dotted Gmail spam without calling Resend", async () => {
      const formToken = await getToken(handler);
      vi.advanceTimersByTime(8000);
      const res = await post(handler, {
        email: "wi.lso.nn.ancyh.f.z.mon7.m@gmail.com",
        firstName: "Rigp",
        formToken,
      });
      expect(res.status).toBe(400);
      expect(resendCalls()).toBe(0);
    });

    it("rejects SMS gateway addresses", async () => {
      const formToken = await getToken(handler);
      vi.advanceTimersByTime(8000);
      const res = await post(handler, { email: "9177155263@vtext.com", formToken });
      expect(res.status).toBe(400);
      expect(resendCalls()).toBe(0);
    });

    it.each(["Rigp", "Hlnr", "Chvwtthv", "Yiimkk"])(
      "rejects gibberish first name %s",
      async (firstName) => {
        const formToken = await getToken(handler);
        vi.advanceTimersByTime(8000);
        const res = await post(handler, { email: "someone@example.com", firstName, formToken });
        expect(res.status).toBe(400);
        expect(resendCalls()).toBe(0);
      },
    );

    it("blocks requests with no Origin or Referer", async () => {
      const formToken = await getToken(handler);
      vi.advanceTimersByTime(8000);
      const res = await post(handler, { email: "x@example.com", formToken }, {});
      expect(res.status).toBe(403);
      expect(resendCalls()).toBe(0);
    });

    it("blocks cross-site origins", async () => {
      const formToken = await getToken(handler);
      vi.advanceTimersByTime(8000);
      const res = await post(
        handler,
        { email: "x@example.com", formToken },
        { origin: "https://evil.example" },
      );
      expect(res.status).toBe(403);
      expect(resendCalls()).toBe(0);
    });

    it("allows Netlify deploy previews and localhost", async () => {
      for (const origin of ["https://deploy-preview-84--winzenburg.netlify.app", "http://localhost:8888"]) {
        resetRateLimits();
        const formToken = await getToken(handler);
        vi.advanceTimersByTime(8000);
        const res = await post(handler, { email: "preview@example.com", formToken }, { origin });
        expect(res.status).toBe(200);
      }
    });

    it("rate limits a flood from one IP", async () => {
      const statuses: number[] = [];
      for (let i = 0; i < 7; i++) {
        const formToken = await getToken(handler);
        vi.advanceTimersByTime(3000);
        const res = await post(handler, { email: `flood${i}@example.com`, formToken });
        statuses.push(res.status);
      }
      expect(statuses.slice(0, 5)).toEqual([200, 200, 200, 200, 200]);
      expect(statuses.slice(5)).toEqual([429, 429]);
    });

    it("does not require Turnstile when it is not configured", async () => {
      const tokenRes = await handler({ httpMethod: "GET", body: null, headers: SITE_HEADERS });
      expect((JSON.parse(tokenRes.body) as { turnstileSiteKey: unknown }).turnstileSiteKey).toBeNull();
    });

    it("enforces Turnstile only when TURNSTILE_SECRET_KEY is set", async () => {
      process.env.TURNSTILE_SECRET_KEY = "ts-secret";
      process.env.TURNSTILE_SITE_KEY = "ts-site";
      const tokenRes = await handler({ httpMethod: "GET", body: null, headers: SITE_HEADERS });
      const parsed = JSON.parse(tokenRes.body) as { formToken: string; turnstileSiteKey: unknown };
      expect(parsed.turnstileSiteKey).toBe("ts-site");
      vi.advanceTimersByTime(8000);
      const res = await post(handler, { email: "person@example.com", formToken: parsed.formToken });
      expect(res.status).toBe(400);
      expect(resendCalls()).toBe(0);
    });
  });
}

describe("heuristics", () => {
  it("flags dotted Gmail spam but not normal addresses", () => {
    for (const spam of [
      "wi.lso.nn.ancyh.f.z.mon7.m@gmail.com",
      "t.alk.t.o.t.o.ny.a@gmail.com",
      "ta.lkto.t.o.n.ya@gmail.com",
      "a.b.c.d@gmail.com",
    ]) {
      expect(isDotStuffedGmail(spam), spam).toBe(true);
    }
    for (const ok of [
      "lys.maitland@gmail.com",
      "melisa@workingharder.com",
      "ryanwinzenburg@gmail.com",
      "mcaskey@gmail.com",
      "kkpdenver@gmail.com",
      "tstiles@gmail.com",
      "first.middle.last@gmail.com",
      "john.q.public.jr@gmail.com",
      "a.b.c.d.e@company.com",
    ]) {
      expect(isDotStuffedGmail(ok), ok).toBe(false);
    }
  });

  it("flags gibberish names but not real names", () => {
    for (const spam of ["Rigp", "Hlnr", "Pvrbypoi", "Ziytghih", "Chvwtthv", "Yiimkk"]) {
      expect(isGibberishName(spam), spam).toBe(true);
    }
    for (const ok of [
      "Lys",
      "Melisa",
      "Ryan",
      "Lynn",
      "Krzysztof",
      "Schmidt",
      "Nguyen",
      "Mary-Jane",
      "Jo",
      "Bjorn",
      "Thyra",
      "Gwyneth",
    ]) {
      expect(isGibberishName(ok), ok).toBe(false);
    }
  });

  it("verifies token age", () => {
    const t0 = Date.now();
    const token = issueFormToken(t0, "s");
    expect(verifyFormToken(token, t0 + 1000, "s")).toBe("too_fast");
    expect(verifyFormToken(token, t0 + 5000, "s")).toBe("ok");
    expect(verifyFormToken(token, t0 + 25 * 60 * 60 * 1000, "s")).toBe("expired");
    expect(verifyFormToken(token, t0 + 5000, "other")).toBe("invalid");
  });
});

describe("subscribe-weekly-scan from kinetic-ui.com", () => {
  const KINETIC = { origin: "https://www.kinetic-ui.com", "x-nf-client-connection-ip": "203.0.113.20" };

  function resendContactBodies(): Record<string, unknown>[] {
    return fetchMock.mock.calls
      .filter(([url]) => String(url).endsWith("/contacts"))
      .map(([, init]) => JSON.parse(String((init as RequestInit).body)) as Record<string, unknown>);
  }

  afterEach(() => {
    delete process.env.RESEND_KINETIC_MCP_SEGMENT_ID;
  });

  it("answers the preflight with CORS headers for kinetic-ui.com only", async () => {
    const ok = await weeklyScanHandler({ httpMethod: "OPTIONS", body: null, headers: KINETIC });
    expect(ok.statusCode).toBe(204);
    expect(ok.headers["Access-Control-Allow-Origin"]).toBe("https://www.kinetic-ui.com");

    const other = await weeklyScanHandler({
      httpMethod: "OPTIONS",
      body: null,
      headers: { origin: "https://evil.example" },
    });
    expect(other.headers["Access-Control-Allow-Origin"]).toBeUndefined();

    const plainHttp = await weeklyScanHandler({
      httpMethod: "OPTIONS",
      body: null,
      headers: { origin: "http://kinetic-ui.com" },
    });
    expect(plainHttp.headers["Access-Control-Allow-Origin"]).toBeUndefined();
  });

  it("adds a kinetic-ui.com signup to the Signal Over Noise segment", async () => {
    const tokenRes = await weeklyScanHandler({ httpMethod: "GET", body: null, headers: KINETIC });
    expect(tokenRes.headers["Access-Control-Allow-Origin"]).toBe("https://www.kinetic-ui.com");
    const { formToken } = JSON.parse(tokenRes.body) as { formToken: string };
    vi.advanceTimersByTime(8000);
    const res = await post(weeklyScanHandler as Handler, { email: "dev@example.com", formToken, source: "kinetic-ui-mcp" }, KINETIC);
    expect(res.status).toBe(200);
    const [body] = resendContactBodies();
    expect(body.segments).toEqual([{ id: "1c45d141-2cfa-40bc-b78d-e3c838ef5164" }]);
  });

  it("also adds the Kinetic UI MCP segment when it is configured", async () => {
    process.env.RESEND_KINETIC_MCP_SEGMENT_ID = "seg-mcp";
    const formToken = await getToken(weeklyScanHandler as Handler);
    vi.advanceTimersByTime(8000);
    await post(weeklyScanHandler as Handler, { email: "dev@example.com", formToken, source: "kinetic-ui-mcp" }, KINETIC);
    const [body] = resendContactBodies();
    expect(body.segments).toEqual([{ id: "1c45d141-2cfa-40bc-b78d-e3c838ef5164" }, { id: "seg-mcp" }]);
  });

  it("ignores an unknown source", async () => {
    process.env.RESEND_KINETIC_MCP_SEGMENT_ID = "seg-mcp";
    const formToken = await getToken(weeklyScanHandler as Handler);
    vi.advanceTimersByTime(8000);
    await post(weeklyScanHandler as Handler, { email: "dev@example.com", formToken, source: "__proto__" }, KINETIC);
    const [body] = resendContactBodies();
    expect(body.segments).toEqual([{ id: "1c45d141-2cfa-40bc-b78d-e3c838ef5164" }]);
  });

  it("still blocks other sites, and kinetic-ui.com on the Articles list", async () => {
    const formToken = await getToken(weeklyScanHandler as Handler);
    vi.advanceTimersByTime(8000);
    const evil = await post(weeklyScanHandler as Handler, { email: "dev@example.com", formToken }, { origin: "https://evil.example" });
    expect(evil.status).toBe(403);
    const articles = await post(subscribeHandler as Handler, { email: "dev@example.com", formToken }, KINETIC);
    expect(articles.status).toBe(403);
    expect(resendCalls()).toBe(0);
  });
});
