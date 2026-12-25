import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PageSeo from "@/components/PageSeo";
import {
  DESIGN_SYSTEM_SETUP_URL,
  DesignSystemSetupBand,
  WhichOneFits,
} from "@/components/DesignSystemSetup";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SampleDecisionBrief from "@/components/SampleDecisionBrief";
import SiteLayout from "@/components/SiteLayout";
import {
  Eyebrow,
  Section,
  SectionHeading,
  SectionTitle,
} from "@/components/Section";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";
import { contactHref } from "@/lib/contact-intent";
import {
  CONSULTING_FAQ_GROUPS,
  WORKING_TOGETHER,
  consultingFaqJsonLd,
  isConsultingFaqItem,
  sprintServiceJsonLd,
} from "@/lib/consulting-faq";

const formHref = contactHref({ intent: "consulting" });

type OfferPath = {
  label: string;
  name: string;
  outcome: string;
  whoFor: string;
  whatYouWalkAwayWith: string;
  nextStep?: string;
  notIncluded?: string;
  meta: string;
  anchor: string;
  /** Older anchors that should still land on this card. */
  legacyAnchors?: string[];
  cta: string;
  service: string;
};

/**
 * Three public offers as one path. Order: Start here (Review), Prove it (Validation), See it through (Embedded Product and AI Lead).
 */
const OFFER_PATHS: OfferPath[] = [
  {
    label: "Start here",
    name: "Product Investment Review",
    outcome:
      "Your next quarter of product money goes to the changes with the strongest case for growth or savings.",
    whoFor: "Product leaders, COOs and CFOs with more priorities than budget.",
    whatYouWalkAwayWith:
      "Up to five initiatives ranked by the revenue or savings each should deliver, with the evidence behind each call. What to stop or delay so the winners get the budget. A 90-day plan for the top three. AI opportunities flagged where they fit, with what each would cost to run at scale. A readout with your decision-maker.",
    nextStep:
      "If a top priority needs proof with real customers, Product Validation tests it next.",
    meta: "$7,500 fixed · 5 business days from kickoff · half at kickoff, half at the readout. Before kickoff, we book your stakeholder interviews and gather the docs I need.",
    anchor: "product-investment-review",
    cta: "Book a Review call",
    service: "product-investment-review",
  },
  {
    label: "Prove it",
    name: "Product Validation",
    outcome:
      "One product idea tested with your real customers and real cases, with a first release sized to what worked.",
    whoFor:
      "Product leaders about to put budget behind a new feature, workflow or AI capability.",
    whatYouWalkAwayWith:
      "A clickable prototype of one core flow, tested against real cases from your business and in five sessions with your customers or staff. Pass marks agreed up front, a final check on cases held back, and what the idea will cost to build and run. For an AI feature, your domain expert also judges the answers blind on 20 to 30 real cases. A first-release scope and a clear call: build it, change it, or stop.",
    notIncluded: "Production engineering stays with your engineers.",
    nextStep:
      "If you build it, the Embedded Product and AI Lead keeps it on target.",
    meta: "From $24,000 · 4 weeks · fixed fee set in your proposal · 50% on signature, 50% at the final readout, Net 15",
    anchor: "product-validation",
    legacyAnchors: ["ai-product-validation", "offer-ai-validation"],
    cta: "Talk through your product idea",
    service: "product-validation",
  },
  {
    label: "See it through",
    name: "Embedded Product and AI Lead",
    outcome:
      "Product and AI work stays pointed at your growth and cost targets every week, and the same work stops getting rebuilt.",
    whoFor:
      "Product leaders with a growth or cost target who need senior product and AI leadership every week, and companies with AI pilots running that nobody owns.",
    whatYouWalkAwayWith:
      "A 90-day plan with goals for day 30, 60 and 90. A weekly review of priorities, and of what the AI got wrong where AI is part of the work. A weekly working session with your team. A monthly business review against the targets. A decision log so the reasons survive turnover. You work with me directly, with no account manager and no junior bench.",
    meta: "Monthly fee set in your proposal · billed monthly in advance · 30 days' notice · no minimum term",
    anchor: "embedded-product-and-ai-lead",
    legacyAnchors: ["offer-fractional", "fractional-product-strategist"],
    cta: "Talk through monthly support",
    service: "embedded-product-and-ai-lead",
  },
];

type RetainerScope = {
  id?: string;
  heading: string;
  body: string;
  outcome: string;
  whoFor: string;
  whatYouWalkAwayWith: string;
  proof?: string;
  proofHref?: string;
  nextStep: string;
  /** Opens in a new tab. */
  nextStepHref?: string;
  cta: string;
  service: string;
};

const RETAINER_SCOPES: RetainerScope[] = [
  {
    heading: "Take the cost out of an aging internal tool.",
    body: "Some companies, including private equity portfolio companies, pay a lot to keep old internal tools running and changing. Within Embedded Product and AI Lead, I work out what the replacement has to do, which users it serves, and what can be cut. I set the product direction and the scope. Your engineers own the production code.",
    outcome: "Efficiency, business value.",
    whoFor:
      "Product and operating leaders, including those at private equity portfolio companies, deciding whether an internal tool should be replaced, rebuilt, or retired.",
    whatYouWalkAwayWith:
      "A clear case for replace, rebuild, or retire, set against what the tool costs you to keep. A scoped first release and the priorities for the teams that build it.",
    nextStep: "Bring the tool and the target to a strategy call.",
    cta: "Book a strategy call",
    service: "legacy-internal-tool",
  },
  {
    id: "design-systems",
    heading: "A design system your team will use.",
    body: "Every new team starts rebuilding the same screens and re-arguing the same decisions. A shared design system stops that. I set it up in your brand and your code in four weeks, then stay on monthly if you want help getting more teams onto it. Your engineers own the code.",
    outcome: "Efficiency, business value. Each new initiative ships faster and stays consistent.",
    whoFor:
      "Engineering, product and design leaders whose teams keep rebuilding the same screens.",
    whatYouWalkAwayWith:
      "Up to 50 components in your code, a Storybook, a matching Figma library, and an AI setup that keeps your tools on brand.",
    proof:
      "At Pitney Bowes, a design system across 300+ products cut development time by about half.",
    proofHref: "/case-study/pitney-bowes",
    nextStep: "Read the full list at kinetic-ui.com, then bring me what you have today.",
    nextStepHref: DESIGN_SYSTEM_SETUP_URL,
    cta: "Talk through your design system",
    service: "design-systems",
  },
];

type WorkSample = {
  name: string;
  meta: string;
  body: string;
  result: string;
  href?: string;
};

/** Client work only, newest first. Same three cards as the home page. */
const SELECTED_OUTCOMES: WorkSample[] = [
  {
    name: "Comcast Business",
    meta: "Telecom · 2023 to 2024",
    body: "I designed the Voice components, reviewed the rest, and used AI tools to speed up the build.",
    result:
      "62 design system components in React and Storybook, and a prototype of the AI virtual assistant.",
    href: "/case-study/comcast-design-system",
  },
  {
    name: "CVS Health / Aetna",
    meta: "Healthcare · 2018 to 2020",
    body: "I led a team of 24 through the CVS Health and Aetna merger.",
    result:
      "Task completion rose from below 50% to over 90% in selected restructured workflows.",
    href: "/case-study/cvs-aetna",
  },
  {
    name: "Pitney Bowes",
    meta: "Design systems · 2012 to 2015",
    body: "Teams stopped rebuilding the same screens.",
    result:
      "A design system across 300+ products cut development time by about half.",
    href: "/case-study/pitney-bowes",
  },
];

const REVIEW_STEPS = [
  {
    name: "Prep",
    body: "I meet your sponsor, map who matters, book the stakeholder interviews and pull the documents together. It moves at your pace.",
  },
  {
    name: "Kickoff",
    body: "Your targets, the initiatives on the table and the one person who decides.",
  },
  {
    name: "Research",
    body: "I read the evidence you already have and talk with the people who own each initiative.",
  },
  {
    name: "Readout",
    body: "A fund, fix or stop call on each initiative, what to stop so the winners get the budget, and a 90-day plan for the top three.",
  },
] as const;

function faqGroupId(heading: string): string {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `faq-${slug}`;
}

export default function Services() {
  return (
    <SiteLayout currentPage="consulting">
      <PageSeo
        title="Consulting and Services for Enterprise B2B Product Leaders | Ryan Winzenburg"
        description="Three engagements for enterprise B2B product leaders: Product Investment Review ($7,500, five business days), Product Validation (from $24,000, four weeks) and Embedded Product and AI Lead (monthly)."
        path="/consulting"
        ogImage="/images/services-hero.webp"
        jsonLd={[consultingFaqJsonLd(), sprintServiceJsonLd()]}
      />

      {/* 1. Hero */}
      <PageHero
        variant="bleed"
        titleId="services-hero-title"
        eyebrow="Consulting"
        eyebrowNote="For enterprise B2B product leaders"
        media={{
          src: "/images/services-hero.webp",
          focus: "40% 48%",
          alt: "A figure in a dark coat stands before a tower with an eye-shaped dish and a field of tall patterned plants.",
        }}
        titleClassName="text-balance"
        title={
          <>
            Three engagements, each aimed at a number you{"\u00a0"}report.
          </>
        }
        lede={
          <>
            I work with enterprise B2B product leaders on the changes that win
            and keep customers or take cost out of how the business runs. One
            senior person, with 25 years in product and UX. Fixed fees for
            projects, flat monthly for ongoing{"\u00a0"}work.
          </>
        }
        actions={
          <>
            <Button size="lg" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCalendlyClick("Book a strategy call", {
                    placement: "consulting-hero",
                  })
                }
              >
                Book a strategy call
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#offer">Compare the three</a>
            </Button>
          </>
        }
        footnote={
          <span className="block">
            Thirty minutes on Calendly. Prefer to write first?{" "}
            <Link
              href={formHref}
              className="underline underline-offset-4"
            >
              Send a note
            </Link>
            .
          </span>
        }
      />

      {/* 2. Start here: the Review */}
      <Section tone="muted" labelledBy="review-heading">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow className="mb-4">Start here</Eyebrow>
            <SectionTitle id="review-heading" className="text-balance">
              Know which three changes will pay back next{"\u00a0"}quarter.
            </SectionTitle>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              In five business days I rank your competing priorities by the
              growth or savings each one should deliver. You get the evidence
              behind each ranking, what to stop so the winners get the budget,
              and a 90-day plan for the top{"\u00a0"}three.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
              $7,500 fixed · 5 business days · half at kickoff, half at the
              readout
            </p>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Five business days from kickoff. Before that, we book your
              stakeholder interviews and gather the docs I{"\u00a0"}need.
            </p>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              One fixed fee for the decision and the plan, not for the hours it
              takes to get{"\u00a0"}there.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCalendlyClick("Book a Review call", {
                      placement: "consulting-review-band",
                      service: "product-investment-review",
                    })
                  }
                >
                  Book a Review call
                </a>
              </Button>
            </div>
          </div>
          <div className="ds-card ds-card--default p-8 md:p-10">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
              How a Review runs
            </h3>
            <ol className="mt-6 space-y-6">
              {REVIEW_STEPS.map((step, index) => (
                <li key={step.name} className="grid grid-cols-[2.5rem_1fr] gap-x-2">
                  <span
                    className="font-display text-sm tracking-[0.18em] text-clay"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{step.name}</p>
                    <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* 3. Three ways to work together */}
      <Section id="offer" labelledBy="offer-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionTitle id="offer-heading">
              Three ways to work together
            </SectionTitle>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Most teams come in for one outcome, growth or savings. You can
              start at any step and stop after any{"\u00a0"}step.
            </p>
          </div>
          <div className="grid gap-6 lg:col-span-7">
            {OFFER_PATHS.map((offer, index) => (
              <div
                key={offer.name}
                id={offer.anchor}
                className="ds-card ds-card--default relative scroll-mt-24 p-8 md:p-10"
              >
                {offer.legacyAnchors?.map((legacyId) => (
                  <div
                    key={legacyId}
                    id={legacyId}
                    className="pointer-events-none absolute left-0 top-0 h-0 w-full scroll-mt-24"
                    aria-hidden="true"
                  />
                ))}
                <p className="font-display text-sm tracking-[0.18em] text-clay">
                  0{index + 1}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {offer.label}
                </p>
                <h3 className="mt-2 text-3xl font-medium leading-snug text-foreground">
                  {offer.name}
                </h3>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                  {offer.meta}
                </p>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-sm font-semibold text-foreground">Outcome</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {offer.outcome}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-foreground">
                      Who it is for
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {offer.whoFor}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-foreground">
                      What you walk away with
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {offer.whatYouWalkAwayWith}
                    </dd>
                  </div>
                  {offer.notIncluded ? (
                    <div>
                      <dt className="text-sm font-semibold text-foreground">
                        Not included
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        {offer.notIncluded}
                      </dd>
                    </div>
                  ) : null}
                  {offer.nextStep ? (
                    <div>
                      <dt className="text-sm font-semibold text-foreground">Next step</dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        {offer.nextStep}
                      </dd>
                    </div>
                  ) : null}
                </dl>
                <div className="mt-6 flex flex-col items-start gap-3">
                  <Button size="lg" asChild>
                    <a
                      href={CALENDLY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackCalendlyClick(offer.cta, {
                          placement: "consulting-offer-card",
                          service: offer.service,
                        })
                      }
                    >
                      {offer.cta}
                    </a>
                  </Button>
                  <Link
                    href={formHref}
                    className="text-sm text-muted-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground hover:decoration-border-strong"
                  >
                    Or send a note
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* The design system setup sits beside the main path, then the fixed offers side by side */}
      <DesignSystemSetupBand placement="consulting" />
      <WhichOneFits />

      {/* 4. Two jobs with their own scope: an aging tool (monthly) and a design system (its own setup) */}
      <Section tone="muted" labelledBy="retainer-scopes-heading">
        <SectionTitle id="retainer-scopes-heading" className="mb-12 md:mb-16">
          Two specific jobs I take on
        </SectionTitle>
        <div className="grid gap-6 lg:grid-cols-2">
          {RETAINER_SCOPES.map((scope) => (
            <article
              key={scope.heading}
              id={scope.id}
              className={
                scope.id
                  ? "ds-card ds-card--default scroll-mt-24 p-8 md:p-10"
                  : "ds-card ds-card--default p-8 md:p-10"
              }
            >
              <h3 className="text-2xl font-medium leading-snug text-foreground">
                {scope.heading}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{scope.body}</p>
              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="text-sm font-semibold text-foreground">Outcome</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">
                    {scope.outcome}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-foreground">
                    Who it is for
                  </dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">
                    {scope.whoFor}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-foreground">
                    What you walk away with
                  </dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">
                    {scope.whatYouWalkAwayWith}
                  </dd>
                </div>
                {scope.proof ? (
                  <div>
                    <dt className="text-sm font-semibold text-foreground">Proof</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {scope.proofHref ? (
                        <Link
                          href={scope.proofHref}
                          className="text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground hover:decoration-border-strong"
                        >
                          {scope.proof}
                        </Link>
                      ) : (
                        scope.proof
                      )}
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-sm font-semibold text-foreground">Next step</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">
                    {scope.nextStepHref ? (
                      <a
                        href={scope.nextStepHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground hover:decoration-border-strong"
                      >
                        {scope.nextStep}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      scope.nextStep
                    )}
                  </dd>
                </div>
              </dl>
              <div className="mt-6">
                <Button size="lg" asChild>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCalendlyClick(scope.cta, {
                        placement: "consulting-retainer-scope",
                        service: scope.service,
                      })
                    }
                  >
                    {scope.cta}
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 5. Validation spotlight + Sample Brief */}
      <Section
        id="validation-brief"
        tone="plain"
        labelledBy="featured-validation-heading"
        className="scroll-mt-24"
      >
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-8 overflow-hidden rounded-sm border border-border">
              <img
                src="/images/home-hero-climb.webp"
                alt="Illustration of a roped climber testing the first section of a tall wall while the team holds the rope below."
                className="aspect-[16/9] w-full object-cover object-[45%_50%]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <Eyebrow className="mb-4">Product Validation</Eyebrow>
            <SectionTitle id="featured-validation-heading" className="text-balance">
              See what a Validation brief looks{"\u00a0"}like.
            </SectionTitle>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              In four weeks I prototype one product idea and test it with your
              customers or your staff. You get the evidence, a first-release
              scope sized to it, a scorecard you keep, and a clear call: build
              it, change it, or{"\u00a0"}stop.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
              4 weeks · From $24,000, fixed fee set in your proposal
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCalendlyClick("Talk through your product idea", {
                      placement: "consulting-validation-band",
                      service: "product-validation",
                    })
                  }
                >
                  Talk through your product idea
                </a>
              </Button>
            </div>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li>
                We&apos;ll confirm access to customers together before kickoff.
              </li>
              <li>
                Your engineering team owns production feasibility and
                implementation.
              </li>
            </ul>
          </div>
          <SampleDecisionBrief variant="full" className="lg:sticky lg:top-28" />
        </div>
      </Section>

      {/* 6. Outcomes from client work */}
      <Section labelledBy="work-heading">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected outcomes"
          title="Outcomes from client work"
          trailing={
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              All case studies
              <ArrowRight
                className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {SELECTED_OUTCOMES.map((item, index) => {
            const cardBody = (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-clay">
                  {item.meta}
                </p>
                <h3 className="mt-3 text-xl font-medium text-foreground">{item.name}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.result}
                </p>
                {item.href ? (
                  <span className="mt-6 inline-flex items-center gap-2 border-t-2 border-border pt-5 text-sm font-bold text-primary">
                    Read the case study
                    <ArrowRight
                      className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                ) : null}
              </>
            );

            return (
              <Reveal key={item.name} delay={index * 60} className="h-full">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="ds-card ds-card--default group flex h-full flex-col p-7 md:p-8"
                  >
                    {cardBody}
                  </Link>
                ) : (
                  <article className="ds-card ds-card--default flex h-full flex-col p-7 md:p-8">
                    {cardBody}
                  </article>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 7. What happens after the call */}
      <Section compact labelledBy="working-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-4">After the call</Eyebrow>
            <SectionTitle id="working-heading">
              What happens after the call
            </SectionTitle>
          </div>
          <dl className="divide-y divide-border/60 border-y border-border/60 lg:col-span-7 lg:col-start-6">
            {WORKING_TOGETHER.map((item) => (
              <div
                key={item.title}
                className="grid gap-x-8 gap-y-1.5 py-5 md:grid-cols-[minmax(0,13rem)_1fr]"
              >
                <dt className="font-semibold text-foreground">{item.title}</dt>
                <dd className="leading-relaxed text-muted-foreground">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 8. FAQ */}
      <Section id="faq" tone="muted" labelledBy="faq-heading">
        <SectionHeading
          id="faq-heading"
          eyebrow="Before a call"
          title="Questions that come up before a call"
          lede="Process, timing, research, ownership, and payment."
        />
        <div className="space-y-16 md:space-y-20">
          {CONSULTING_FAQ_GROUPS.map((group) => {
            const groupId = faqGroupId(group.heading);
            return (
              <section
                key={group.heading}
                aria-labelledby={groupId}
                className="grid gap-6 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-3">
                  <h3
                    id={groupId}
                    className="text-xs font-medium uppercase tracking-[0.2em] text-primary lg:sticky lg:top-24"
                  >
                    {group.heading}
                  </h3>
                </div>
                <div className="divide-y divide-border/60 border-y border-border/60 lg:col-span-8 lg:col-start-5">
                  {group.items.filter(isConsultingFaqItem).map((item) => (
                    <div key={item.question} className="py-7">
                      <h4 className="text-lg font-semibold leading-snug text-foreground">
                        {item.question}
                      </h4>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                      {item.relatedHref && item.relatedLabel ? (
                        <Link
                          href={item.relatedHref}
                          className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                        >
                          {item.relatedLabel}
                          <ArrowRight
                            className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </Section>

      {/* 9. Final invitation */}
      <Section tone="band" compact labelledBy="consulting-cta-heading">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle id="consulting-cta-heading">
              Bring me the outcome you need from your product this{"\u00a0"}year.
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Thirty minutes, no deck. Tell me whether the target is growth or
              savings and what&apos;s in the way. I&apos;ll tell you where
              I&apos;d look first and which engagement fits, if any. If
              there&apos;s a fit, you&apos;ll have a proposal within three
              business{"\u00a0"}days.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button size="lg" asChild>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCalendlyClick("Book a strategy call", {
                      placement: "consulting-final-cta",
                    })
                  }
                >
                  Book a strategy call
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href={formHref}>Or send a note</Link>
              </Button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-right">
              Calendly is the fastest path. The form comes straight to me if you
              prefer writing first.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground lg:text-right">
              Prefer email?{" "}
              <a
                href="mailto:ryan@winzenburg.com"
                className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
              >
                ryan@winzenburg.com
              </a>
              <span className="mt-1 block">
                Product Validation can usually begin within two weeks.
              </span>
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
