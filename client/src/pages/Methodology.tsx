import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PageSeo from "@/components/PageSeo";
import PageHero from "@/components/PageHero";
import FactRow, { type Fact } from "@/components/FactRow";
import Reveal from "@/components/Reveal";
import SiteLayout from "@/components/SiteLayout";
import {
  Eyebrow,
  Section,
  SectionHeading,
  SectionTitle,
} from "@/components/Section";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";
import { contactHref } from "@/lib/contact-intent";

const formHref = contactHref({ intent: "consulting" });

type AudienceValue = {
  /** Who the benefit lands with. Rendered as the term in a definition list. */
  audience: string;
  benefit: string;
};

type MethodologyPhase = {
  /** Anchor id, also used by the phase jump nav. */
  slug: string;
  name: string;
  shortName: string;
  offer: string;
  timeline: string;
  summary: string;
  activities: string[];
  value: AudienceValue[];
  deliverable: string;
};

/**
 * Structural facts only. Outcome claims that could not be sourced stay off
 * this page. The hero restates scope, not results.
 */
const HERO_FACTS: Fact[] = [
  { label: "Method", value: "Validate, Build, Scale", note: "One path, two offers" },
  { label: "Experience", value: "25 years", note: "Fortune 50 product work" },
  {
    label: "Human decisions",
    value: "Strategy and quality",
    note: "What to build, and whether it's good enough",
  },
  {
    label: "Production code",
    value: "Your engineers",
    note: "Validation stops at a hi-fi prototype",
  },
];

const PHASES: MethodologyPhase[] = [
  {
    slug: "phase-validate",
    name: "Validate",
    shortName: "Validate",
    offer: "AI Validation",
    timeline: "3–4 weeks",
    summary:
      "Test whether an AI workflow or feature holds up with real users before engineering spends a quarter building it.",
    activities: [
      "Frame the bet, the decision-maker, and what would change the call",
      "Stakeholder and customer research as the decision needs",
      "AI-assisted synthesis with human review on every recommendation",
      "Prototype at the fidelity required to learn, ending in a v1 hi-fi",
    ],
    value: [
      { audience: "Product leaders", benefit: "Evidence before the budget is committed" },
      { audience: "PMs", benefit: "A go, no-go, or pivot with named assumptions" },
      { audience: "Engineering", benefit: "A scope they can start, not a vague deck" },
    ],
    deliverable:
      "Go / no-go / pivot call, v1 hi-fi prototype, and a written scope. Feasibility and production engineering stay with your engineers.",
  },
  {
    slug: "phase-build",
    name: "Build",
    shortName: "Build",
    offer: "Fractional Product Strategist (optional)",
    timeline: "Through the release",
    summary:
      "Your engineers own the production build. I stay in the room for product strategy, experience direction, and decision clarity when you want continuity after Validate.",
    activities: [
      "Keep the validated scope honest as constraints appear",
      "Clarify product and experience decisions as the build moves",
      "Review prototypes and flows against the original bet",
      "Protect the cuts: what we agreed not to build stays out",
    ],
    value: [
      { audience: "Product leaders", benefit: "Less drift between the decision and staging" },
      { audience: "PMs", benefit: "A senior partner for the hard mid-build calls" },
      { audience: "Engineering", benefit: "Faster answers when the prototype meets reality" },
    ],
    deliverable:
      "Ongoing product strategy and experience direction. Not production React or Angular from me. Your team ships the code.",
  },
  {
    slug: "phase-scale",
    name: "Scale",
    shortName: "Scale",
    offer: "Fractional Product Strategist",
    timeline: "Monthly",
    summary:
      "Senior product strategy after the first release, so the next bets do not restart from a blank page.",
    activities: [
      "Roadmap input grounded in what users actually did",
      "Operating-model clarity: who decides what, and when",
      "Research planning across the product org",
      "Shared foundations and governance when pattern drift shows up",
    ],
    value: [
      { audience: "Product leaders", benefit: "Continuity without a full-time hire yet" },
      { audience: "PMs", benefit: "A stable partner for the next bet" },
      { audience: "Design", benefit: "Direction that comes from strategy, not from screens first" },
    ],
    deliverable:
      "Named weekly cadence, decision rights clarity, and product strategy that holds as the org grows. From $13K/month, 30 days' notice, no three-month minimum.",
  },
];

function PhaseBlock({
  phase,
  index,
}: {
  phase: MethodologyPhase;
  index: number;
}) {
  const headingId = `${phase.slug}-heading`;

  return (
    <article
      id={phase.slug}
      aria-labelledby={headingId}
      className="scroll-mt-24 py-14 first:pt-0 last:pb-0"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="mb-5 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="font-display text-2xl text-muted-foreground"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-primary" />
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-primary">
                {phase.timeline}
              </span>
            </div>
            <h3
              id={headingId}
              className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl"
            >
              {phase.name}
            </h3>
            <p className="mb-4 text-sm font-medium text-primary">{phase.offer}</p>
            <p className="leading-relaxed text-muted-foreground">{phase.summary}</p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <h4 className="mb-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                What I do
              </h4>
              <ul className="space-y-2.5 border-t border-border/60 pt-4">
                {phase.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-primary"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                What it is worth
              </h4>
              <dl className="divide-y divide-border/60 border-t border-border/60">
                {phase.value.map((item) => (
                  <div
                    key={item.audience}
                    className="grid grid-cols-[minmax(0,6rem)_1fr] gap-x-4 py-3"
                  >
                    <dt className="text-sm font-medium text-foreground">
                      {item.audience}
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">
                      {item.benefit}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-border/60 bg-background/40 p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Deliverable
            </p>
            <p className="mt-2 leading-relaxed text-foreground">
              {phase.deliverable}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Methodology() {
  return (
    <SiteLayout currentPage="methodology">
      <PageSeo
        title="Methodology | Validate, Build, Scale | Ryan Winzenburg"
        description="How AI Validation and Fractional Product Strategy run as one method: Validate, Build, Scale. People make the strategic calls. Production engineering stays with your team."
        path="/methodology"
        ogImage="/images/methodology-hero.webp"
      />

      <PageHero
        titleId="methodology-hero-title"
        eyebrow="Methodology"
        eyebrowNote="Validate, Build, Scale"
        media={{ src: "/images/methodology-hero.webp", position: "object-center" }}
        title={<>How a product bet becomes a scope your team can build</>}
        lede={
          <>
            One method, two offers. Validate tests the bet and ends in a v1 hi-fi prototype. Build and Scale keep senior product strategy in the room while your engineers own production. I do not write production React or Angular in a validation engagement.
          </>
        }
        actions={
          <>
            <Button size="lg" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCalendlyClick("Talk through your product bet")}
              >
                Talk through your product bet
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#workflow">See Validate, Build, Scale</a>
            </Button>
          </>
        }
        meta={<FactRow facts={HERO_FACTS} />}
      />

      {/* Philosophy */}
      <Section labelledBy="philosophy-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-4">The philosophy</Eyebrow>
            <SectionTitle id="philosophy-heading">
              How the work is split
            </SectionTitle>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
            <p className="text-xl text-foreground md:text-2xl md:leading-snug">
              I decide what gets validated and why, with your team in the room.
            </p>
            <p>
              AI speeds synthesis and prototyping where the work is already well
              defined. I review every piece that reaches you.
            </p>
            <p>
              Validate stops at a written scope and a v1 hi-fi prototype.
              Production code is your engineers&apos; job. Fractional Product
              Strategist covers Build and Scale when you want continuity after that.
            </p>
          </div>
        </div>
      </Section>

      {/* Three stages */}
      <Section id="workflow" tone="muted" labelledBy="workflow-heading">
        <SectionHeading
          id="workflow-heading"
          eyebrow="The workflow"
          title="Validate, Build, Scale"
          lede="Each stage maps to an offer. Start with the smallest one that answers the decision in front of you."
        />

        <nav
          aria-label="Jump to a stage"
          className="-mt-6 mb-14 flex flex-wrap gap-2"
        >
          {PHASES.map((phase, index) => (
            <a
              key={phase.slug}
              href={`#${phase.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <span aria-hidden="true" className="text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              {phase.shortName}
            </a>
          ))}
        </nav>

        <div className="divide-y divide-border/60">
          {PHASES.map((phase, index) => (
            <PhaseBlock key={phase.slug} phase={phase} index={index} />
          ))}
        </div>
      </Section>

      {/* Offer link */}
      <Section tone="slate" labelledBy="why-heading">
        <SectionHeading
          id="why-heading"
          eyebrow="How it maps to offers"
          title="Two commercial shapes, one method"
        />
        <Reveal>
          <ol className="max-w-3xl divide-y divide-border/60 border-y border-border/60">
            <li className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-8">
              <div className="sm:col-span-4">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  01
                </p>
                <h3 className="mt-1 text-xl font-semibold text-foreground">
                  AI Validation
                </h3>
              </div>
              <p className="leading-relaxed text-muted-foreground sm:col-span-8">
                The Validate stage. Three to four weeks, starting at $16K, fixed fee.
                Ends in a v1 hi-fi prototype and a go, no-go, or pivot call.
              </p>
            </li>
            <li className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-8">
              <div className="sm:col-span-4">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  02
                </p>
                <h3 className="mt-1 text-xl font-semibold text-foreground">
                  Fractional Product Strategist
                </h3>
              </div>
              <p className="leading-relaxed text-muted-foreground sm:col-span-8">
                Build and Scale. From $13K/month, billed monthly in advance, 30 days&apos;
                notice. No three-month minimum.
              </p>
            </li>
          </ol>
        </Reveal>

        <p className="mt-10 max-w-2xl leading-relaxed text-muted-foreground">
          Engagement scopes, timelines, and pricing live on the consulting
          page.{" "}
          <Link
            href="/consulting"
            className="group inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary/80"
          >
            See how engagements are scoped
            <ArrowRight
              className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </p>
      </Section>

      {/* Closing */}
      <Section tone="muted" compact labelledBy="methodology-cta-heading">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle id="methodology-cta-heading">
              Want to see how this runs on your product?
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Tell me what you are shipping and where it is stuck. I will walk
              you through what Validate, Build, and Scale would look like against it,
              including the parts I would not use.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button size="lg" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCalendlyClick("Talk through your product bet")}
              >
                Talk through your product bet
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={formHref}>Or use the contact form</Link>
            </Button>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
