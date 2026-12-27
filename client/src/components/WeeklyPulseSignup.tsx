import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useId, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { trackNewsletterSignup } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { SignupHoneypot, TurnstileWidget } from "@/components/SignupBotFields";
import { useSignupGuard } from "@/lib/signupGuard";

type SubscribeStatus = "idle" | "loading" | "success" | "error";

type SubscribeResponse = {
  success?: boolean;
  error?: string;
};

function isSubscribeResponse(value: unknown): value is SubscribeResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as { success?: unknown; error?: unknown };
  const successOk = record.success === undefined || typeof record.success === "boolean";
  const errorOk = record.error === undefined || typeof record.error === "string";
  return successOk && errorOk;
}

/**
 * Same form and Netlify function as /subscribe.
 * Posts to /api/subscribe-weekly-scan, which adds the contact to the
 * Signal Over Noise Resend segment.
 */
export function WeeklyPulseSignupForm() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<SubscribeStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const firstNameId = useId();
  const emailId = useId();
  const errorId = useId();
  const { honeypotRef, guardFields, turnstileSiteKey, setTurnstileToken } =
    useSignupGuard("/api/subscribe-weekly-scan");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const guard = await guardFields();
      if (!guard) {
        throw new Error("Something went wrong. Please refresh the page and try again.");
      }

      const response = await fetch("/api/subscribe-weekly-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          ...(firstName.trim() ? { firstName: firstName.trim() } : {}),
          ...guard,
        }),
      });

      let data: unknown;
      try {
        data = await response.json();
      } catch {
        throw new Error("Something went wrong. Please try again.");
      }

      if (!isSubscribeResponse(data) || !response.ok || !data.success) {
        const message =
          isSubscribeResponse(data) && data.error
            ? data.error
            : "Something went wrong. Please try again.";
        throw new Error(message);
      }

      setStatus("success");
      trackNewsletterSignup();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <>
      <div aria-live="polite">
        {status === "success" ? (
          <div className="mt-6 border-l-2 border-clay p-6 text-foreground">
            <h3 className="text-lg font-medium text-foreground">You&apos;re on the list.</h3>
            <p className="mt-2 leading-relaxed text-foreground">
              The next pulse drops this week. Check your inbox, including spam, in case it
              lands there the first time.
            </p>
            <Link
              href="/articles"
              className="mt-5 inline-flex text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Read the articles archive
            </Link>
          </div>
        ) : null}
      </div>

      {status === "success" ? null : (
        <form onSubmit={handleSubmit} className="relative mt-6 space-y-4">
          <SignupHoneypot inputRef={honeypotRef} />
          <div>
            <Label
              htmlFor={firstNameId}
              className="mb-2 block"
            >
              First name <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id={firstNameId}
              name="firstName"
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder="Alex"
              autoComplete="given-name"
              disabled={status === "loading"}
            />
          </div>

          <div>
            <Label
              htmlFor={emailId}
              className="mb-2 block"
            >
              Email address
            </Label>
            <Input
              id={emailId}
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
              required
              autoComplete="email"
              disabled={status === "loading"}
              aria-invalid={status === "error" || undefined}
              aria-describedby={status === "error" ? errorId : undefined}
            />
          </div>

          {turnstileSiteKey ? (
            <TurnstileWidget siteKey={turnstileSiteKey} onToken={setTurnstileToken} />
          ) : null}

          <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
            {status === "loading" ? "Subscribing…" : "Subscribe"}
          </Button>

          {status === "error" ? (
            <p
              id={errorId}
              role="alert"
              className="border-l-2 border-clay px-4 py-3 text-sm text-foreground"
            >
              {errorMessage}
            </p>
          ) : null}

          <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
            Unsubscribe from any email, anytime. Resend handles it and there are no dark
            patterns. No sharing your address.
          </p>
        </form>
      )}
    </>
  );
}

export default function WeeklyPulseSignup() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="ds-card ds-card--default p-8 md:p-12"
    >
      <div className="mb-2 text-center">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-clay">
          Newsletter
        </p>
        <h2 id={headingId} className="mb-4 text-2xl font-medium text-foreground md:text-3xl">
          Signal Over Noise
        </h2>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
          The week in AI and product strategy, for leaders who want outcomes.
        </p>
      </div>
      <div className="mx-auto max-w-xl text-left">
        <WeeklyPulseSignupForm />
      </div>
    </section>
  );
}
