import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PageSeo from "@/components/PageSeo";
import PageHero from "@/components/PageHero";
import FactRow, { type Fact } from "@/components/FactRow";
import SiteLayout from "@/components/SiteLayout";
import {
  Eyebrow,
  Section,
  SectionTitle,
} from "@/components/Section";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";
import { contactHref } from "@/lib/contact-intent";

const formHref = contactHref({ intent: "consulting" });

type Stage = {
  slug: string;
  name: string;
  offer: string;
  offerHref: string;
  offerCta: string;
  question: string;
  body: string;
  meta: string;
  deliverable: string;
};

/**
 * Structural facts only. Outcome claims that could not be sourced stay off
 * this page. The hero restates scope, not results.
 */
const HERO_FACTS: Fact[] = [
  { label: "Stages", value: "Three", note: "Validate, Build, Scale" },
  { label: "Experience", value: "25 years", note: "Fortune 50 product work" },
  {
    label: "Validate",
    value: "4 weeks",
    note: "From $16,000",
  },
  {
    label: "Build & Scale",
    value: "Monthly",
    note: "From $13K · 30 days' notice",
  },
];

const STAGES: Stage[] = [
  {
    slug: "validate",
    name: "Validate",
    offer: "AI Product Validation",
    offerHref: "/consulting#ai-product-validation",
    offerCta: "See AI Product Validation on consulting",
    question: "Does this AI workflow or feature hold up with real users?",
    body: "I test the bet with research and synthesis, then leave you with a go, no-go, or pivot call and a v1 hi-fi prototype. Feasibility and production engineering stay with your team.",
    meta: "4 weeks · From $16,000 · Fixed fee",
    deliverable:
      "A go / no-go / pivot call, a v1 hi-fi prototype, and a written scope with stated assumptions.",
  },
  {
    slug: "build",
    name: "Build",
    offer: "Fractional Product Strategist",
    offerHref: "/consulting#offer-fractional",
    offerCta: "See Fractional Product Strategist on consulting",
    question: "Can the validated direction survive contact with delivery?",
    body: "Your engineers own the production build. I stay for product strategy, experience direction, and the mid-build calls that usually reopen the bet.",
    meta: "From $13K/month · billed monthly in advance · 30 days' notice",
    deliverable:
      "Ongoing product strategy through the release. Not production React or Angular from me.",
  },
  {
    slug: "scale",
    name: "Scale",
    offer: "Fractional Product Strategist, plus a design system when you need one",
    offerHref: "/consulting#fractional-product-strategist",
    offerCta: "See Fractional Product Strategist",
    question: "How do the next initiatives stay coherent as the org grows?",
    body: "After the first release, every new team starts rebuilding the same screens and re-arguing the same decisions. Scale is where that stops. I turn what you validated and built into a design system your teams share: the patterns, components and rules that let the next initiative start from what already works. Your engineers own the code. I set the direction, decide what goes in first, and keep the system in service of the roadmap. Alongside it: roadmap input, operating-model clarity and research planning.",
    meta: "Monthly, from $13K · design system work scoped per engagement",
    deliverable:
      "A design system roadmap tied to your product initiatives, the first shared patterns in use, and senior product strategy that holds after the first release.",
  },
];

export default function HowItWorks() {
  return (
    <SiteLayout currentPage="how-it-works">
      <PageSeo
        title="How it works | Validate, Build, Scale | Ryan Winzenburg"
        description="How AI Product Validation and Fractional Product Strategy run as one method: Validate, Build, Scale. People make the strategic calls. Production engineering stays with your team."
        path="/how-it-works"
        ogImage="/images/methodology-hero.webp"
      />

      <PageHero
        titleId="how-it-works-hero-title"
        eyebrow="How it works"
        eyebrowNote="Validate · Build · Scale"
        media={{ src: "/images/methodology-hero.webp", position: "object-center" }}
        title={<>One method. Two offers. Three stages.</>}
        lede={
          <>
            Validate tests the bet. Build keeps strategy in the room while your
            engineers ship. Scale keeps the next bets coherent with a shared
            design system. Every stage ends in a decision, and the documents
            follow from it.
          </>
        }
        actions={
          <>
            <Button size="lg" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCalendlyClick("Book a strategy call", { placement: "how-it-works-hero" })}
              >
                Book a strategy call
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={formHref}>Prefer the contact form</Link>
            </Button>
          </>
        }
        footnote={
          <>
            Book 30 minutes on Calendly. Prefer writing first? The contact form
            works too.
          </>
        }
        meta={<FactRow facts={HERO_FACTS} />}
      />

      <Section id="stages" tone="muted" labelledBy="stages-heading" compact>
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-4">The path</Eyebrow>
            <SectionTitle id="stages-heading">
              Validate, Build, Scale
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Start with the smallest engagement that answers the decision in
              front of you. Each stage links to the matching offer on consulting.
            </p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-5 lg:text-right">
            AI Product Validation ends with a v1 hi-fi prototype. Staying through Build
            and Scale is Fractional Product Strategist work, not part of the
            Validate fee.
          </p>
        </div>

        <ol className="grid gap-4 lg:grid-cols-3">
          {STAGES.map((stage, index) => (
            <li
              key={stage.slug}
              id={stage.slug}
              className="flex flex-col rounded-xl border border-border/60 bg-background/40 p-6 scroll-mt-24 md:p-7"
            >
              <p className="font-display text-sm tracking-[0.18em] text-muted-foreground">
                {String(index + 1).padStart(2, "0")} · {stage.name}
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
                {stage.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-primary">{stage.offer}</p>
              <p className="mt-4 text-foreground">{stage.question}</p>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                {stage.body}
              </p>
              <p className="mt-5 border-t border-border/60 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {stage.meta}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mr-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  You get
                </span>
                {stage.deliverable}
              </p>
              <Link
                href={stage.offerHref}
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                {stage.offerCta}
                <ArrowRight
                  className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="slate" compact labelledBy="how-it-works-cta-heading">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle id="how-it-works-cta-heading">
              Want to see how this runs on your product?
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Tell me what you are shipping and where it is stuck. I will walk
              you through which stage fits first, including the parts I would
              not use.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button size="lg" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCalendlyClick("Book a strategy call", { placement: "how-it-works-final-cta" })}
              >
                Book a strategy call
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/work">View case studies</Link>
            </Button>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
