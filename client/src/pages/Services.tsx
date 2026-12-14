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
  whoFor: string;
  whatYouGet: string;
  nextStep: string;
  meta: string;
  anchor: string;
  cta: string;
  service: string;
};

/**
 * Three public offers as one path. Order: Decide, Validate, Build and Scale.
 */
const OFFER_PATHS: OfferPath[] = [
  {
    label: "Decide",
    name: "Product Investment Review",
    whoFor:
      "Product leaders weighing competing priorities who need to know which one deserves the investment.",
    whatYouGet:
      "Ranked priorities and a 90-day plan you can defend, with AI opportunity identification folded in where it belongs in the roadmap.",
    nextStep:
      "Review your roadmap. If one priority is an AI workflow or feature, AI Product Validation tests it next.",
    meta: "$7,500 fixed. 5 business days.",
    anchor: "product-investment-review",
    cta: "Review your roadmap",
    service: "product-investment-review",
  },
  {
    label: "Validate",
    name: "AI Product Validation",
    whoFor:
      "Product leaders about to fund an AI workflow or feature who need to know if it holds up with real users.",
    whatYouGet:
      "A tested prototype, a decision brief, and a first-release scope, ending in a go, no-go, or pivot call. Feasibility and production engineering stay with your engineers.",
    nextStep:
      "Discuss your AI initiative. If you want senior product strategy to stay in the room while your engineers build, Fractional Product Strategist covers that.",
    meta: "From $16,000. 4 weeks. Fixed fee.",
    anchor: "ai-product-validation",
    cta: "Discuss your AI initiative",
    service: "ai-product-validation",
  },
  {
    label: "Build and Scale",
    name: "Fractional Product Strategist",
    whoFor:
      "Product leaders who need senior product strategy every week: roadmap calls, research planning, experience direction, and stakeholder alignment.",
    whatYouGet:
      "A roadmap, a decision log, and an executive review. You work with me directly, with no account manager and no junior bench.",
    nextStep: "Discuss fractional support.",
    meta: "From $13,000 per month. Billed monthly in advance, 30 days' notice to end. No three-month minimum.",
    anchor: "fractional-product-strategist",
    cta: "Discuss fractional support",
    service: "fractional-product-strategist",
  },
];

type FractionalScope = {
  id?: string;
  heading: string;
  body: string;
  whoFor: string;
  whatYouGet: string;
  proof?: string;
  nextStep: string;
  cta: string;
  service: string;
};

const FRACTIONAL_SCOPES: FractionalScope[] = [
  {
    heading: "Replacing an expensive legacy internal tool",
    body: "Some companies, including portfolio companies owned by private equity firms, rely on internal tools that are old, expensive to maintain, or hard to change. Within Fractional Product Strategist, I work out what the replacement has to do, which users it serves, and what can be cut. I set the product direction and the scope, and your engineers own the production code.",
    whoFor:
      "Product and operating leaders, including those at private equity portfolio companies, who are deciding if an internal tool should be replaced, rebuilt, or retired.",
    whatYouGet:
      "A clear case for replace, rebuild, or retire, a scoped first release, and the priorities for the teams that build it.",
    nextStep: "Bring the tool and the decision to a strategy call.",
    cta: "Book a strategy call",
    service: "legacy-internal-tool",
  },
  {
    id: "design-systems",
    heading: "Design systems, when the next initiatives need shared patterns",
    body: "After the first release, every new team starts rebuilding the same screens and re-arguing the same decisions. Scale is where that stops. I turn what you validated and built into a design system your teams share: the patterns, components, and rules that let the next initiative start from what already works. Your engineers own the code. I set the direction, decide what goes in first, and keep the system in use. Design systems are scoped per engagement, inside Fractional Product Strategist.",
    whoFor:
      "Product and design leaders whose teams keep rebuilding the same screens across products.",
    whatYouGet:
      "A shared set of patterns, components, and rules, with a plan for which go in first and how teams adopt them.",
    proof:
      "At Pitney Bowes, I led the design system rollout across 300+ products, cutting development time by roughly 50%.",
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
      "Task completion moved from below 50% to over 90% in selected restructured workflows.",
    href: "/case-study/cvs-aetna",
  },
  {
    name: "Comcast",
    meta: "Telecom · Design system contribution",
    body: "Designed Voice components, reviewed patterns, and rapidly prototyped an AI virtual assistant for Comcast Business.",
    result:
      "Contributed inside the existing organization. Did not own the design system. Kinetic UI is separate Scale work.",
    href: "/case-study/comcast-design-system",
  },
  {
    name: "Foundpath",
    meta: "Founder Work · Coaching tech",
    body: "Guided interview product ending in an AI-written report.",
    result:
      "Free beta evidence chose coaches as the lead buyer instead of individuals.",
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
        description="Three engagements that form one path: a Product Investment Review, AI Product Validation, and Fractional Product Strategist. Start with the decision in front of you."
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
        title={<>Make your next product investment with confidence.</>}
        lede={
          <>
            I help product leaders decide where to invest, test ideas with
            customers, and choose what to cut. Three engagements, one path.
            Start with a short call, or compare them below.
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

      {/* 2. AI Validation + Sample Brief */}
      <Section
        id="ai-product-validation"
        tone="muted"
        labelledBy="featured-validation-heading"
        className="scroll-mt-24"
      >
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
            <Eyebrow className="mb-4">AI Product Validation</Eyebrow>
            <SectionTitle id="featured-validation-heading">
              Test the workflow before you fund it.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              In four weeks, I&apos;ll prototype one AI workflow, test it with
              users, and recommend what to build, change, or stop.
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              4 weeks · From $16,000 · Fixed fee
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCalendlyClick("Discuss your AI initiative", {
                      placement: "consulting-validation-band",
                      service: "ai-product-validation",
                    })
                  }
                >
                  Discuss your AI initiative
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

      {/* 3. Three engagements, one path */}
      <Section id="offer" labelledBy="offer-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionTitle id="offer-heading">
              Three engagements, one path
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Most teams come in with one decision to make. Some keep going from
              there. You can start at any step and stop after any step.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Start with the smallest engagement that answers the question you
              have now. Adding scope later is easy.
            </p>
          </div>
          <div className="grid gap-6 lg:col-span-7">
            {OFFER_PATHS.map((offer, index) => (
              <div
                key={offer.name}
                id={
                  offer.anchor === "ai-product-validation"
                    ? undefined
                    : offer.anchor
                }
                className="relative scroll-mt-24 rounded-sm border border-ink/15 bg-studio-card p-8 text-ink md:p-10"
              >
                {offer.anchor === "fractional-product-strategist" ? (
                  <div
                    id="offer-fractional"
                    className="pointer-events-none absolute left-0 top-0 h-0 w-full scroll-mt-24"
                    aria-hidden="true"
                  />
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
                    <dt className="text-sm font-semibold text-ink">
                      Who it is for
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {offer.whoFor}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink">
                      What you get
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {offer.whatYouGet}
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

      {/* 4. Inside Fractional: two scopes */}
      <Section tone="muted" labelledBy="fractional-scopes-heading">
        <SectionTitle id="fractional-scopes-heading" className="mb-12 md:mb-16">
          Inside Fractional: two scopes
        </SectionTitle>
        <div className="grid gap-6 lg:grid-cols-2">
          {FRACTIONAL_SCOPES.map((scope) => (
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
                  <dt className="text-sm font-semibold text-ink">
                    Who it is for
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {scope.whoFor}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">
                    What you get
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {scope.whatYouGet}
                  </dd>
                </div>
                {scope.proof ? (
                  <div>
                    <dt className="text-sm font-semibold text-ink">Proof</dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {scope.proof}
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
                        placement: "consulting-fractional-scope",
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

      {/* 5. Selected outcomes */}
      <Section tone="navy" labelledBy="work-heading">
        <SectionHeading
          id="work-heading"
          eyebrow="Selected outcomes"
          title="Product decisions and their results"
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
            I also help owner-led small businesses find the one workflow that is
            costing them jobs and hours, and fix it. The Workflow Fix starts
            with a diagnosis week, then I build the fix. If you want it kept
            running, Monthly Ops is optional.
          </p>
          {/* Switch to /small-business when that page launches; link text becomes "See the small business page". */}
          <p className="mt-8">
            <a
              href="mailto:hello@winzenburg.com?subject=Small%20business%20inquiry"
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
              Bring me the product decision you are about to fund
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-band-muted">
              Thirty minutes, no deck. Tell me what you are about to commit to
              and which part is still unproven. I will tell you what I would
              test first and what shape of work fits, if any. If there is a fit,
              you get a fixed-fee proposal within three business days.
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
                AI Product Validation can usually begin within two weeks.
              </span>
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
