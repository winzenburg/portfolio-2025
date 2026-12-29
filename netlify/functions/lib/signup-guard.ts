import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Shared bot protection for the newsletter signup Netlify functions
 * (subscribe-weekly-scan = Signal Over Noise, subscribe = Articles list).
 *
 * Layers, in order:
 *  1. Same-site Origin/Referer check
 *  2. Per-IP rate limit (best effort, in memory per function instance)
 *  3. Honeypot field (company_url) -> silent success
 *  4. Signed form-load token + minimum dwell time -> silent success
 *  5. Optional Cloudflare Turnstile (only when TURNSTILE_SECRET_KEY is set)
 *  6. Email/first-name spam heuristics -> 400
 */

export interface GuardEvent {
  httpMethod: string;
  body: string | null;
  headers?: Record<string, string | undefined>;
  isBase64Encoded?: boolean;
}

export interface GuardResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

export const HONEYPOT_FIELD = "company_url";
export const MIN_DWELL_MS = 2000;
export const MAX_TOKEN_AGE_MS = 24 * 60 * 60 * 1000;
export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const TOKEN_VERSION = "v1";

export function jsonResponse(
  statusCode: number,
  body: Record<string, unknown>,
  extraHeaders: Record<string, string> = {},
): GuardResponse {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", ...extraHeaders },
    body: JSON.stringify(body),
  };
}

/** Silent success: the bot sees the same response a real signup gets. */
export function silentSuccess(): GuardResponse {
  return jsonResponse(200, { success: true });
}

function getHeader(event: GuardEvent, name: string): string | undefined {
  const headers = event.headers ?? {};
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === lower && typeof value === "string") return value;
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Signing secret
// ---------------------------------------------------------------------------

let fallbackSecret: string | null = null;

/**
 * Uses SUBSCRIBE_FORM_SECRET when set, otherwise derives a key from
 * RESEND_API_KEY (always present in production), otherwise a per-instance
 * random key. No new env var is required for protection to work.
 */
export function getSigningSecret(): string {
  const explicit = process.env.SUBSCRIBE_FORM_SECRET;
  if (explicit) return explicit;
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    return createHmac("sha256", resendKey).update("winzenburg-subscribe-form-token").digest("hex");
  }
  if (!fallbackSecret) fallbackSecret = randomBytes(32).toString("hex");
  return fallbackSecret;
}

// ---------------------------------------------------------------------------
// Form-load token
// ---------------------------------------------------------------------------

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function issueFormToken(now: number = Date.now(), secret: string = getSigningSecret()): string {
  const payload = `${TOKEN_VERSION}.${now}.${randomBytes(8).toString("base64url")}`;
  return `${payload}.${sign(payload, secret)}`;
}

export type TokenCheck = "ok" | "missing" | "invalid" | "too_fast" | "expired";

export function verifyFormToken(
  token: unknown,
  now: number = Date.now(),
  secret: string = getSigningSecret(),
): TokenCheck {
  if (typeof token !== "string" || token.length === 0) return "missing";
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== TOKEN_VERSION) return "invalid";
  const [version, issuedRaw, nonce, signature] = parts;
  const issuedAt = Number(issuedRaw);
  if (!Number.isFinite(issuedAt)) return "invalid";
  const expected = sign(`${version}.${issuedRaw}.${nonce}`, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return "invalid";
  const age = now - issuedAt;
  // Allow small clock drift between instances issuing and verifying.
  if (age < MIN_DWELL_MS - 250) return "too_fast";
  if (age > MAX_TOKEN_AGE_MS) return "expired";
  return "ok";
}

// ---------------------------------------------------------------------------
// Origin / Referer
// ---------------------------------------------------------------------------

export function isAllowedHost(hostname: string, extraHosts: readonly string[] = []): boolean {
  const host = hostname.toLowerCase();
  if (extraHosts.includes(host)) return true;
  if (host === "winzenburg.com" || host.endsWith(".winzenburg.com")) return true;
  if (host.endsWith(".netlify.app")) return true;
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
  return false;
}

function hostOf(value: string | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).hostname;
  } catch {
    return null;
  }
}

/**
 * Browsers always send Origin on a same-origin POST fetch. Raw POST bots
 * usually send neither Origin nor Referer. If Origin is present it must be
 * allowed; otherwise fall back to Referer; if neither is present, block.
 */
export function isSameSiteRequest(event: GuardEvent, extraHosts: readonly string[] = []): boolean {
  const origin = getHeader(event, "origin");
  if (origin) {
    const host = hostOf(origin);
    return host !== null && isAllowedHost(host, extraHosts);
  }
  const referer = getHeader(event, "referer");
  if (referer) {
    const host = hostOf(referer);
    return host !== null && isAllowedHost(host, extraHosts);
  }
  return false;
}

/**
 * CORS headers for a signup form on a partner site (e.g. kinetic-ui.com).
 * Only an exact https origin on one of the listed hosts gets them, so other
 * sites still can't read the response or send the JSON body cross-site.
 */
export function partnerCorsHeaders(
  event: GuardEvent,
  partnerHosts: readonly string[],
): Record<string, string> {
  const origin = getHeader(event, "origin");
  if (!origin) return {};
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return {};
  }
  if (url.protocol !== "https:" || !partnerHosts.includes(url.hostname.toLowerCase())) return {};
  return {
    "Access-Control-Allow-Origin": url.origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

// ---------------------------------------------------------------------------
// Rate limiting
// ---------------------------------------------------------------------------

const hits = new Map<string, number[]>();

export function getClientIp(event: GuardEvent): string {
  const nf = getHeader(event, "x-nf-client-connection-ip");
  if (nf) return nf.trim();
  const fwd = getHeader(event, "x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "unknown";
}

export function isRateLimited(ip: string, now: number = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

export function resetRateLimits(): void {
  hits.clear();
}

// ---------------------------------------------------------------------------
// Email and name heuristics
// ---------------------------------------------------------------------------

const EMAIL_REGEX =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

const SMS_GATEWAY_DOMAINS = new Set([
  "vtext.com",
  "txt.att.net",
  "mms.att.net",
  "txt.att.com",
  "tmomail.net",
  "tmomail.com",
  "messaging.sprintpcs.com",
  "pm.sprint.com",
  "sms.sprintpcs.com",
  "vzwpix.com",
  "mymetropcs.com",
  "sms.mycricket.com",
  "mms.mycricket.com",
  "sms.cricketwireless.net",
  "msg.fi.google.com",
  "email.uscc.net",
  "vmobl.com",
  "sms.rogers.com",
  "pcs.rogers.com",
  "txt.bell.ca",
  "txt.bellmobility.ca",
  "msg.telus.com",
  "sms.telus.com",
  "text.republicwireless.com",
]);

export function isValidEmailFormat(email: string): boolean {
  if (email.length > 254) return false;
  if (email.includes("..")) return false;
  const local = email.split("@")[0] ?? "";
  if (local.startsWith(".") || local.endsWith(".")) return false;
  return EMAIL_REGEX.test(email);
}

export function isSmsGatewayEmail(email: string): boolean {
  const domain = (email.split("@")[1] ?? "").toLowerCase();
  return SMS_GATEWAY_DOMAINS.has(domain);
}

/**
 * Gmail ignores dots, so spammers stuff dots into one inbox to look unique.
 * Flags gmail/googlemail local parts with 4+ dots, or with 3+ single-character
 * dot-separated segments (a.b.c.d@gmail.com). Normal addresses such as
 * lys.maitland@ or first.middle.last@ pass.
 */
export function isDotStuffedGmail(email: string): boolean {
  const [rawLocal = "", rawDomain = ""] = email.toLowerCase().split("@");
  if (rawDomain !== "gmail.com" && rawDomain !== "googlemail.com") return false;
  const local = rawLocal.split("+")[0];
  const segments = local.split(".");
  const dotCount = segments.length - 1;
  if (dotCount >= 4) return true;
  const singleCharSegments = segments.filter((s) => s.length === 1).length;
  return singleCharSegments >= 3;
}

/** Two-letter consonant pairs that essentially never occur in real names. */
const IMPLAUSIBLE_PAIRS =
  /hl|lr|nr|gp|gk|kg|kp|pk|bk|bp|pb|fp|pf|vp|pv|bv|vb|tg|gd|dg|bd|db|dk|kd|td|tk|kt|tp|pt|szs|cv|vc|fv|vf|gv|vg|hv|vh|jv|vj|kv|vk|mv|vm|wv|zx|xz|qx|xq|jx|xj|kx|xk|vx|xv|wx|xw|fq|qf|vq|qv|zj|jz|gj|jg|kj|jk;/;

const VOWELS = /[aeiouyàáâãäåèéêëìíîïòóôõöùúûü]/i;

/**
 * Conservative gibberish check for the optional first name. Only flags clear
 * keyboard mash: digits/symbols, no vowels at all (Rigp, Hlnr, Chvwtthv),
 * 5+ consonants in a row, or doubled letters plus a 3+ consonant run
 * (Yiimkk), or a consonant pair that does not occur in names (Hlnr, Rigp,
 * Pvrbypoi, Ziytghih). Real names like Krzysztof, Lynn, Schmidt or Nguyen pass.
 */
export function isGibberishName(name: string): boolean {
  const trimmed = name.trim();
  if (!trimmed) return false;
  if (trimmed.length > 60) return true;
  if (/[0-9@#$%^&*_=+<>/\\{}[\]|]/.test(trimmed)) return true;
  if (/https?:|www\./i.test(trimmed)) return true;

  const words = trimmed.split(/[\s'-]+/).filter(Boolean);
  for (const word of words) {
    const letters = word.toLowerCase().replace(/[^\p{L}]/gu, "");
    if (letters.length < 3) continue;
    // Only apply Latin-script heuristics to Latin letters.
    if (!/^[a-zà-öø-ÿ]+$/i.test(letters)) continue;
    if (!VOWELS.test(letters)) return true;
    if (IMPLAUSIBLE_PAIRS.test(letters)) return true;
    const consonantRun = letters.match(/[bcdfghjklmnpqrstvwxz]+/g) ?? [];
    const longestRun = Math.max(0, ...consonantRun.map((r) => r.length));
    if (longestRun >= 5) return true;
    if (longestRun >= 3 && /(\p{L})\1/u.test(letters) && letters.length >= 5) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Turnstile (optional)
// ---------------------------------------------------------------------------

export function isTurnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export function getTurnstileSiteKey(): string | null {
  if (!isTurnstileEnabled()) return null;
  return process.env.TURNSTILE_SITE_KEY ?? null;
}

export async function verifyTurnstile(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") form.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.warn("Turnstile verification request failed:", err);
    return false;
  }
}

// ---------------------------------------------------------------------------
// GET: issue a form token (and Turnstile site key if configured)
// ---------------------------------------------------------------------------

export function handleFormTokenRequest(): GuardResponse {
  return jsonResponse(
    200,
    { formToken: issueFormToken(), turnstileSiteKey: getTurnstileSiteKey() },
    { "Cache-Control": "no-store" },
  );
}

// ---------------------------------------------------------------------------
// POST guard
// ---------------------------------------------------------------------------

export interface GuardedBody {
  email: string;
  firstName?: string;
  raw: Record<string, unknown>;
}

export type GuardResult =
  | { kind: "respond"; response: GuardResponse }
  | { kind: "ok"; body: GuardedBody };

function readBody(event: GuardEvent): Record<string, unknown> | null {
  if (!event.body) return null;
  try {
    const text = event.isBase64Encoded
      ? Buffer.from(event.body, "base64").toString("utf8")
      : event.body;
    const parsed = JSON.parse(text) as unknown;
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function guardSignupRequest(
  event: GuardEvent,
  options: { now?: number; extraHosts?: readonly string[] } = {},
): Promise<GuardResult> {
  const now = options.now ?? Date.now();
  const respond = (response: GuardResponse): GuardResult => ({ kind: "respond", response });

  if (!isSameSiteRequest(event, options.extraHosts ?? [])) {
    console.info("subscribe guard: blocked cross-site or header-less request");
    return respond(jsonResponse(403, { error: "Please sign up from winzenburg.com." }));
  }

  const ip = getClientIp(event);
  // Without a client IP, every visitor would share one bucket, so skip.
  if (ip !== "unknown" && isRateLimited(ip, now)) {
    console.info("subscribe guard: rate limited");
    return respond(
      jsonResponse(429, { error: "Too many attempts. Please wait a few minutes and try again." }),
    );
  }

  const raw = readBody(event);
  if (!raw || typeof raw.email !== "string") {
    return respond(jsonResponse(400, { error: "Please enter a valid email address." }));
  }

  const honeypot = raw[HONEYPOT_FIELD];
  if (typeof honeypot === "string" ? honeypot.trim() !== "" : honeypot != null && honeypot !== false) {
    console.info("subscribe guard: honeypot filled");
    return respond(silentSuccess());
  }

  const tokenCheck = verifyFormToken(raw.formToken, now);
  if (tokenCheck === "missing" || tokenCheck === "invalid" || tokenCheck === "too_fast") {
    console.info(`subscribe guard: form token ${tokenCheck}`);
    return respond(silentSuccess());
  }
  if (tokenCheck === "expired") {
    return respond(
      jsonResponse(400, { error: "This page has been open a while. Please refresh and try again." }),
    );
  }

  if (isTurnstileEnabled()) {
    const passed = await verifyTurnstile(raw.turnstileToken, ip);
    if (!passed) {
      return respond(
        jsonResponse(400, { error: "We could not verify this signup. Please refresh and try again." }),
      );
    }
  }

  const email = raw.email.trim();
  if (!isValidEmailFormat(email)) {
    return respond(jsonResponse(400, { error: "Please enter a valid email address." }));
  }
  if (isSmsGatewayEmail(email) || isDotStuffedGmail(email)) {
    console.info("subscribe guard: spam email pattern");
    return respond(jsonResponse(400, { error: "Please enter a valid email address." }));
  }

  const firstName =
    typeof raw.firstName === "string" && raw.firstName.trim() ? raw.firstName.trim() : undefined;
  if (firstName && isGibberishName(firstName)) {
    console.info("subscribe guard: gibberish first name");
    return respond(
      jsonResponse(400, { error: "Please check the first name field and try again." }),
    );
  }

  return { kind: "ok", body: { email, firstName, raw } };
}
