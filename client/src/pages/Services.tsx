import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PageSeo from "@/components/PageSeo";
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
  nextStep: string;
  meta: string;
  anchor: string;
  cta: string;
  service: string;
};

/**
 * Three public offers as one path. Order: Decide (Review), Prove (Validation), Run (Embedded Product and AI Lead).
 */
const OFFER_PATHS: OfferPath[] = [
  {
    label: "Decide (Review)",
    name: "Product Investment Review",
    outcome:
      "Growth and efficiency, business value. Your next quarter of product money goes to the changes with the strongest case for growth or savings.",
    whoFor:
      "Product leaders with more priorities than budget who need to know which ones are most likely to pay back.",
    whatYouWalkAwayWith:
      "Your competing priorities ranked by the growth or cost saving each one is meant to deliver, with the evidence behind each ranking and what each would take to pursue. A 90-day plan for the top ones. AI opportunities identified where they belong. A run-cost check: what an AI feature would cost per user or per task at scale.",
    nextStep:
      "Review your roadmap. If a top priority is a new feature, workflow or AI capability that needs proof, Product Validation tests it next.",
    meta: "$7,500 fixed. 5 business days. Half at kickoff, half at the readout.",
    anchor: "product-investment-review",
    cta: "Review your roadmap",
    service: "product-investment-review",
  },
  {
    label: "Prove (Validation)",
    name: "Product Validation",
    outcome:
      "Growth, customer value, or efficiency, business value, depending on the idea. You find out whether the feature, workflow or AI capability helps your customers finish the job or saves your staff time, and you keep the build budget if it does not.",
    whoFor:
      "Product leaders about to fund a new feature, workflow or AI capability who need proof it helps real users.",
    whatYouWalkAwayWith:
      "A clickable prototype of one core flow, tested against real cases from your business and with your customers or staff. Evidence on whether it improves the job they are trying to do. A definition of good scorecard: pass marks agreed up front and locked before anyone sees results, plus a final check on cases held back from the start. You keep the scorecard. A first-release scope sized to that evidence. A build, change, or stop call. A cost check: what the idea will cost to build and run. When the idea is an AI feature, your domain expert also compares two answers to each of 20 to 30 real cases without knowing which approach wrote which, and the cost check covers cost per user or per task at scale. Feasibility and production engineering stay with your engineers.",
    nextStep:
      "Talk through your product idea. If you want senior product strategy to stay in the room while your engineers build, Embedded Product and AI Lead covers that. The weekly review there checks what the agents got wrong and what changed against the scorecard you keep from Validation.",
    meta: "From $24,000, fixed fee set in your proposal. 4 weeks.",
    anchor: "product-validation",
    cta: "Talk through your product idea",
    service: "product-validation",
  },
  {
    label: "Run (Embedded Product and AI Lead)",
    name: "Embedded Product and AI Lead",
    outcome:
      "Growth and efficiency, business and customer value, kept in view every week. Product work stays pointed at the targets you set, and the same work stops being rebuilt.",
    whoFor:
      "Product leaders with a growth or cost target who need senior product strategy every week, not once.",
    whatYouWalkAwayWith:
      "The AI workflows and product bets I own, the targets they tie to, a weekly review of what the agents got wrong and what changed, and a monthly business review. A decision log so the reasons survive turnover. You work with me directly, with no account manager and no junior bench.",
    nextStep: "Discuss monthly support.",
    meta: "Monthly fee set in your proposal. Billed monthly in advance, 30 days' notice to end. No three-month minimum.",
    anchor: "embedded-product-and-ai-lead",
    cta: "Discuss monthly support",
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
  cta: string;
  service: string;
};

const RETAINER_SCOPES: RetainerScope[] = [
  {
    heading: "Take the cost out of an aging internal tool.",
    body: "Some companies, including portfolio companies owned by private equity firms, pay a lot to keep old internal tools running and changing. Within Embedded Product and AI Lead, I work out what the replacement has to do, which users it serves, and what can be cut. I set the product direction and the scope. Your engineers own the production code.",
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
    heading: "Each new initiative ships faster and stays consistent.",
    body: "After the first release, every new team starts rebuilding the same screens and re-arguing the same decisions. Inside the Run stage, a shared design system stops that. I turn what you proved and shipped into the patterns, components, and rules your teams share, so the next initiative starts from what already works. Your engineers own the code. I set the direction, decide what goes in first, and keep the system in use. Design systems are scoped per engagement, inside Embedded Product and AI Lead.",
    outcome: "Efficiency, business value. Each new initiative ships faster and stays consistent.",
    whoFor:
      "Product and design leaders whose teams keep rebuilding the same screens across products.",
    whatYouWalkAwayWith:
      "A shared set of patterns, components, and rules in use by your teams, and a plan for which go in first.",
    proof:
      "At Pitney Bowes, I led the design system rollout across 300+ products, cutting development time by roughly 50%.",
    proofHref: "/case-study/pitney-bowes",
    nextStep: "Talk through your design system.",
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

const SELECTED_OUTCOMES: WorkSample[] = [
  {
    name: "CVS / Aetna",
    meta: "Healthcare · Enterprise",
    body: "Enterprise UX across CVS and Aetna digital domains during the merger.",
    result:
      "Task completion rose from below 50% to over 90% in selected restructured workflows.",
    href: "/case-study/cvs-aetna",
  },
  {
    name: "Pitney Bowes",
    meta: "Enterprise · Design systems",
    body: "Design system work across product teams.",
    result:
      "A design system rolled out across 300+ products cut development time by roughly 50%.",
    href: "/case-study/pitney-bowes",
  },
  {
    name: "Foundpath",
    meta: "Founder Work · Coaching tech",
    body: "Guided interview product ending in an AI-written report.",
    result:
      "A free beta picked the first buyer: coaches. Founder work.",
    href: "/case-study/foundpath",
  },
];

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
        description="Three engagements for enterprise B2B product leaders: Product Investment Review, Product Validation, and Embedded Product and AI Lead, a monthly engagement, like a fractional role."
        path="/consulting"
        ogImage="/images/services-hero.webp"
        jsonLd={[consultingFaqJsonLd(), sprintServiceJsonLd()]}
      />

      {/* 1. Hero */}
      <PageHero
        variant="bleed"
        titleId="services-hero-title"
        eyebrow="Consulting"
        eyebrowNote="Enterprise B2B product leaders"
        media={{
          src: "/images/services-hero.webp",
          focus: "40% 48%",
          alt: "A figure in a dark coat stands before a tower with an eye-shaped dish and a field of tall patterned plants.",
        }}
        title={<>Fewer features. More revenue and lower costs.</>}
        lede={
          <>
            I work with enterprise B2B product leaders on the changes that win
            and keep customers or take waste out of how the business runs. One
            senior person. Fixed fees for projects, flat monthly for ongoing
            work. Winzenburg runs your product and AI roadmap on a monthly
            retainer, like a fractional role. Three engagements, each aimed at
            one outcome. Start with a short call, or compare them below.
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
              <a href="#offer">Compare engagements</a>
            </Button>
          </>
        }
        footnote={
          <span className="block">
            Book 30 minutes on Calendly. Prefer writing first? The contact form
            works too.
          </span>
        }
      />

      {/* 2. Product Validation + Sample Brief */}
      <Section
        id="product-validation"
        tone="muted"
        labelledBy="featured-validation-heading"
        className="scroll-mt-24"
      >
        <div id="ai-product-validation" className="sr-only" aria-hidden="true" />
        <div id="offer-ai-validation" className="sr-only" aria-hidden="true" />
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-8 overflow-hidden rounded-sm border border-ink/15">
              <img
                src="/images/home-hero-climb.webp"
                alt="Illustration of a roped climber testing the first section of a tall wall while the team holds the rope below."
                className="aspect-[16/9] w-full object-cover object-[45%_50%]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <Eyebrow className="mb-4">Product Validation</Eyebrow>
            <SectionTitle id="featured-validation-heading">
              Find out whether a product idea helps your customers or cuts your
              costs.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              In four weeks I prototype one feature, workflow or AI capability
              and test it with your customers or your staff against pass marks we
              agree up front. You get the evidence, a first-release
              scope sized to it, a definition of good scorecard, and a clear
              call: build it, change it, or stop.
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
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
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-ink-muted">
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

      {/* 3. Three engagements, each aimed at an outcome */}
      <Section id="offer" labelledBy="offer-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionTitle id="offer-heading">
              Three engagements, each aimed at an outcome.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Most teams come in chasing one thing, either growth or efficiency.
              Some keep going from there. You can start at any step and stop
              after any step.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Start with the smallest engagement that shows you where to aim.
              Adding scope later is easy.
            </p>
          </div>
          <div className="grid gap-6 lg:col-span-7">
            {OFFER_PATHS.map((offer, index) => (
              <div
                key={offer.name}
                id={
                  offer.anchor === "product-validation"
                    ? undefined
                    : offer.anchor
                }
                className="relative scroll-mt-24 rounded-sm border border-ink/15 bg-studio-card p-8 text-ink md:p-10"
              >
                {offer.anchor === "embedded-product-and-ai-lead" ? (
                  <>
                    <div
                      id="offer-fractional"
                      className="pointer-events-none absolute left-0 top-0 h-0 w-full scroll-mt-24"
                      aria-hidden="true"
                    />
                    <div
                      id="fractional-product-strategist"
                      className="pointer-events-none absolute left-0 top-0 h-0 w-full scroll-mt-24"
                      aria-hidden="true"
                    />
                  </>
                ) : null}
                <p className="font-display text-sm tracking-[0.18em] text-verm-text">
                  0{index + 1}
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  {offer.label}
                </p>
                <h3 className="mt-2 text-3xl font-medium leading-snug text-ink">
                  {offer.name}
                </h3>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                  {offer.meta}
                </p>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-sm font-semibold text-ink">Outcome</dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {offer.outcome}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      Who it is for
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {offer.whoFor}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      What you walk away with
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {offer.whatYouWalkAwayWith}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink">Next step</dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {offer.nextStep}
                    </dd>
                  </div>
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
                    className="text-sm text-ink-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/50"
                  >
                    Or send a note
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Inside the monthly retainer: two scopes */}
      <Section tone="muted" labelledBy="retainer-scopes-heading">
        <SectionTitle id="retainer-scopes-heading" className="mb-12 md:mb-16">
          Inside the monthly retainer: two scopes
        </SectionTitle>
        <div className="grid gap-6 lg:grid-cols-2">
          {RETAINER_SCOPES.map((scope) => (
            <article
              key={scope.heading}
              id={scope.id}
              className={
                scope.id
                  ? "scroll-mt-24 rounded-sm border border-ink/15 bg-studio-card p-8 text-ink md:p-10"
                  : "rounded-sm border border-ink/15 bg-studio-card p-8 text-ink md:p-10"
              }
            >
              <h3 className="text-2xl font-medium leading-snug text-ink">
                {scope.heading}
              </h3>
              <p className="mt-4 leading-relaxed text-ink-muted">{scope.body}</p>
              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="text-sm font-semibold text-ink">Outcome</dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {scope.outcome}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">
                    Who it is for
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {scope.whoFor}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">
                    What you walk away with
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {scope.whatYouWalkAwayWith}
                  </dd>
                </div>
                {scope.proof ? (
                  <div>
                    <dt className="text-sm font-semibold text-ink">Proof</dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {scope.proofHref ? (
                        <Link
                          href={scope.proofHref}
                          className="text-cobalt underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/50"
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
                  <dt className="text-sm font-semibold text-ink">Next step</dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {scope.nextStep}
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

      {/* 5. Outcomes from past work */}
      <Section tone="navy" labelledBy="work-heading">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected outcomes"
          title="Outcomes from past work"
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
                <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-verm-text">
                  {item.meta}
                </p>
                <h3 className="mt-3 text-xl font-bold text-ink">{item.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{item.body}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                  {item.result}
                </p>
                {item.href ? (
                  <span className="mt-6 inline-flex items-center gap-2 border-t-2 border-ink/15 pt-5 text-sm font-bold text-cobalt">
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
                    className="group flex h-full flex-col rounded-sm border border-ink/10 bg-studio-card p-7 text-ink md:p-8"
                  >
                    {cardBody}
                  </Link>
                ) : (
                  <article className="flex h-full flex-col rounded-sm border border-ink/10 bg-studio-card p-7 text-ink md:p-8">
                    {cardBody}
                  </article>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 6. For small business owners */}
      <Section labelledBy="small-business-heading">
        <div className="max-w-3xl">
          <SectionTitle id="small-business-heading">
            For small business owners
          </SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            I help owner-led small businesses get hours back and stop losing
            jobs to one broken workflow. The Workflow Fix starts with a
            diagnosis week, then I build the fix. If you want it kept running,
            Monthly Ops is optional.
          </p>
          {/* Switch to /small-business when that page launches; link text becomes "See the small business page". */}
          <p className="mt-8">
            <a
              href="mailto:ryan@winzenburg.com?subject=Small%20business%20inquiry"
              className="inline-flex items-center gap-2 text-base font-medium text-cobalt underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/50"
            >
              Email me about your business
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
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
      <Section tone="navy" compact labelledBy="consulting-cta-heading">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle id="consulting-cta-heading">
              Bring me the outcome you need from your product this year.
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-band-muted">
              Thirty minutes, no deck. Tell me whether the target is growth or
              savings and what is in the way. I will tell you where I would look
              first and which engagement fits, if any. If there is a fit, you
              get a proposal within three business days. Fixed fees for
              projects, flat monthly for ongoing work.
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
                <Link href={formHref}>Or use the form</Link>
              </Button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-band-muted lg:text-right">
              Calendly is the fastest path. The form comes straight to me if you
              prefer writing first.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-band-muted lg:text-right">
              Prefer email?{" "}
              <a
                href="mailto:ryan@winzenburg.com"
                className="text-band underline decoration-band/40 underline-offset-4 hover:text-white"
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
