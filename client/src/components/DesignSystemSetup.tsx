import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow, Section, SectionHeading, SectionTitle } from "@/components/Section";
import { Button } from "@/components/ui/button";

/** Where the full deliverables list lives. This site keeps only the short version. */
export const DESIGN_SYSTEM_SETUP_URL =
  "https://www.kinetic-ui.com/work-with-ryan?utm_source=winzenburg&utm_medium=referral";

/** The design system setup as its own band, so the main path stays at three offers. */
export function DesignSystemSetupBand({ id, placement }: { id?: string; placement: string }) {
  const headingId = `${placement}-design-system-heading`;

  return (
    <Section tone="navy" compact id={id} labelledBy={headingId}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-4">Design system setup</Eyebrow>
          <SectionTitle id={headingId} className="text-balance">
            Your team builds with AI. It should all look like your{"\u00a0"}product.
          </SectionTitle>
        </div>
        <div className="lg:col-span-7">
          <p className="text-pretty text-lg leading-relaxed text-band-muted">
            I fit my design system, Kinetic UI, to the one you already have,
            your brand guidelines or the product you&apos;ve shipped. It lives
            in your code, so your engineers, designers and AI tools build from
            the same{"\u00a0"}parts.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-band-muted">
            It starts with one week and a working proof. The setup takes four
            weeks. It&apos;s ready in React today, and can be built in Angular,
            Vue or web components for your{"\u00a0"}stack.
          </p>
          <p className="mt-6 text-pretty font-medium leading-relaxed text-band">
            Week one is $7,500. The full setup starts at $28,000, confirmed
            after week{"\u00a0"}one.
          </p>
          <Button size="lg" variant="outline" className="mt-6" asChild>
            <a
              href={DESIGN_SYSTEM_SETUP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              See everything that&apos;s included
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> at kinetic-ui.com (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}

const WHICH_ONE_FITS = [
  {
    question: "Which product bets should we fund next quarter?",
    offer: "Product Investment Review",
    meta: "$7,500, 5 business days",
    result: "Up to five initiatives ranked, and a 90-day plan for the top three.",
    href: "#product-investment-review",
  },
  {
    question: "Will customers use this one idea?",
    offer: "Product Validation",
    meta: "From $24,000, 4 weeks",
    result: "A prototype tested with your customers, and a first-release scope.",
    href: "#product-validation",
  },
  {
    question: "Why does everything we build look different?",
    offer: "Design system setup",
    meta: "Starting at $28,000, 4 weeks, first week $7,500",
    result: "Working components in your code, in your brand.",
    href: "#design-systems",
  },
] as const;

/** Tells the fixed offers apart by the question each one answers, since two of them share a price. */
export function WhichOneFits() {
  return (
    <Section labelledBy="which-fits-heading">
      <SectionHeading id="which-fits-heading" eyebrow="Fixed offers" title="Which one fits?" />
      <ul className="grid gap-4 md:grid-cols-3">
        {WHICH_ONE_FITS.map((item) => (
          <li key={item.offer}>
            <a
              href={item.href}
              className="studio-lift flex h-full flex-col rounded-sm border border-ink/15 bg-studio-card p-7 text-ink transition-colors hover:border-ink/30 md:p-8"
            >
              <h3 className="text-pretty text-xl font-medium leading-snug">{item.question}</h3>
              <p className="mt-4 text-base font-medium text-ink">Start with: {item.offer}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                {item.meta}
              </p>
              <p className="mt-4 flex-1 text-pretty leading-relaxed text-ink-muted">
                <span className="font-medium text-ink">At the end you have:</span>{" "}
                {item.result}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                See the offer
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-ink-muted">
        The Review and Validation help you decide what to build. The setup
        changes how your team builds{"\u00a0"}it.
      </p>
    </Section>
  );
}
