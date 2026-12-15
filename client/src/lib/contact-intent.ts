export const CONTACT_INTENTS = ["role", "consulting"] as const;
export type ContactIntent = (typeof CONTACT_INTENTS)[number];

export const RATE_SHEETS = ["startup", "enterprise"] as const;
export type RateSheet = (typeof RATE_SHEETS)[number];

export function isContactIntent(value: unknown): value is ContactIntent {
  return value === "role" || value === "consulting";
}

export function isRateSheet(value: unknown): value is RateSheet {
  return value === "startup" || value === "enterprise";
}

export type ContactSearchState = {
  intent: ContactIntent | null;
  sheet: RateSheet | null;
  playbookId: string | null;
};

export function parseContactSearch(search: string): ContactSearchState {
  const params = new URLSearchParams(search);
  const intentRaw = params.get("intent");
  const sheetRaw = params.get("sheet");
  const playbookId = params.get("playbook");

  return {
    intent: isContactIntent(intentRaw) ? intentRaw : null,
    sheet: isRateSheet(sheetRaw) ? sheetRaw : null,
    playbookId: playbookId !== null && playbookId.length > 0 ? playbookId : null,
  };
}

export function contactHref(input: {
  intent?: ContactIntent | null;
  sheet?: RateSheet | null;
  playbook?: string | null;
}): string {
  const params = new URLSearchParams();
  if (input.intent) {
    params.set("intent", input.intent);
  }
  if (input.intent === "consulting" && input.sheet) {
    params.set("sheet", input.sheet);
  }
  if (input.playbook) {
    params.set("playbook", input.playbook);
  }
  const query = params.toString();
  return query.length > 0 ? `/contact?${query}` : "/contact";
}

export function consultingPrefill(sheet: RateSheet | null): string {
  if (sheet === "startup") {
    return "We're a growth-stage company (Series B through D). Here's what we're about to fund, and the part that's still a guess:\n\n";
  }
  if (sheet === "enterprise") {
    return "We're a larger org with procurement and multiple stakeholders. Here's what we're about to fund, and the part that's still a guess:\n\n";
  }
  return "Here's what we're about to fund, and the part that's still a guess:\n\n";
}

export type ContactPathCopy = {
  title: string;
  description: string;
  formHeading: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  expectItems: readonly string[];
};

export function contactPathCopy(intent: ContactIntent | null): ContactPathCopy {
  // Role-intent path retired: contact focuses on revenue or cost targets.
  void intent;
  return {
    title: "What revenue or cost target are you working toward?",
    description:
      "Write me the target and what is still unproven. I reply within a day. If there is a fit, you get a proposal within three business days. Fixed fees for projects, flat monthly for ongoing work.",
    formHeading: "About the target",
    messageLabel: "What revenue or cost target are you working toward?",
    messagePlaceholder:
      "The growth or savings target, the product direction you are about to fund, and the part that is still a guess.",
    submitLabel: "Send message",
    expectItems: [
      "I reply within a day",
      "A 30-minute call. No deck.",
      "If there is a fit, a proposal within three business days",
    ],
  };
}
