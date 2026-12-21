import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Client side of the signup bot protection.
 *
 * On mount the form asks the signup endpoint (GET) for a signed form-load
 * token, and sends it back with the honeypot value on submit. The server
 * checks the token's signature and age. Nothing here needs configuration;
 * the optional Turnstile site key only arrives when the server has
 * TURNSTILE_SECRET_KEY and TURNSTILE_SITE_KEY set.
 */

interface FormTokenResponse {
  formToken?: unknown;
  turnstileSiteKey?: unknown;
}

export function useSignupGuard(endpoint: string) {
  const tokenRef = useRef<string | null>(null);
  const pendingRef = useRef<Promise<string | null> | null>(null);
  const honeypotRef = useRef<HTMLInputElement | null>(null);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const loadToken = useCallback((): Promise<string | null> => {
    if (tokenRef.current) return Promise.resolve(tokenRef.current);
    if (pendingRef.current) return pendingRef.current;
    const pending = fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const data = (await response.json()) as FormTokenResponse;
        if (typeof data.turnstileSiteKey === "string" && data.turnstileSiteKey) {
          setTurnstileSiteKey(data.turnstileSiteKey);
        }
        if (typeof data.formToken === "string" && data.formToken) {
          tokenRef.current = data.formToken;
          return data.formToken;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        pendingRef.current = null;
      });
    pendingRef.current = pending;
    return pending;
  }, [endpoint]);

  useEffect(() => {
    void loadToken();
  }, [loadToken]);

  /**
   * Extra fields to merge into the signup POST body. Returns null when the
   * form token could not be loaded, so the caller can show a retry message
   * instead of a submission the server would quietly ignore.
   */
  const guardFields = useCallback(async (): Promise<Record<string, string> | null> => {
    const formToken = await loadToken();
    if (!formToken) return null;
    return {
      company_url: honeypotRef.current?.value ?? "",
      ...(formToken ? { formToken } : {}),
      ...(turnstileToken ? { turnstileToken } : {}),
    };
  }, [loadToken, turnstileToken]);

  return {
    honeypotRef,
    guardFields,
    turnstileSiteKey,
    setTurnstileToken,
  };
}
