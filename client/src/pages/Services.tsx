import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PageSeo from "@/components/PageSeo";
import PageHero from "@/components/PageHero";
import FactRow, { type Fact } from "@/components/FactRow";
import Reveal from "@/components/Reveal";
import OverviewVideoBand from "@/components/OverviewVideoBand";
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
import { studioCard, tileBackground } from "@/lib/studio";
import { cn } from "@/lib/utils";
import {
  CONSULTING_FAQ_GROUPS,
  WORKING_TOGETHER,
  consultingFaqJsonLd,
  isConsultingFaqItem,
  sprintServiceJsonLd,
} from "@/lib/consulting-faq";

const formHref = contactHref({ intent: "consulting" });

type Situation = {
  title: string;
  body: string;
};

type Risk = {
  title: string;
  body: string;
  outcome: string;
};

type MethodStage = {
  name: string;
  offer: string;
  question: string;
  body: string;
  deliverable: string;
};

type Capability = {
  name: string;
  body: string;
};

type PathStage = {
  name: string;
  when: string;
  scope: string;
  duration: string;
};

type WorkSample = {
  name: string;
  meta: string;
  body: string;
  result: string;
  /** Case study route when one exists. Omit for named enterprise proof without a page. */
  href?: string;
};

type Industry = {
  title: string;
  body: string;
};

/**
 * Engagement shape, not outcome claims. Every value here restates something
 * already written on this page: the FAQ, the working-together list, or the
 * engagement durations. Pricing sits in the investment block further down
 * rather than in the hero, because the first question this buyer has is
 * whether the decision is the kind I handle, not what it costs.
 */
const HERO_FACTS: Fact[] = [
  { label: "First step", value: "30-minute call", note: "Book on Calendly" },
  {
    label: "You leave with",
    value: "A go, no-go, or pivot call",
    note: "A tested prototype in four weeks",
  },
  {
    label: "Fee",
    value: "Fixed, in writing",
    note: "Agreed before anything starts",
  },
  { label: "You work with", value: "Me, directly", note: "No account manager" },
];

type OfferPath = {
  label: string;
  name: string;
  question: string;
  body: string;
  includes: string;
  meta: string;
  anchor: string;
};

/**
 * Three public offers only. No fourth offer, no monthly $8K tier, no validation
 * tier comparisons. Pricing restates the Investment block.
 */
const OFFER_PATHS: OfferPath[] = [
  {
    label: "Validate",
    name: "AI Product Validation",
    question: "Should we fund this workflow?",
    body: "For the AI workflow or feature you are about to fund. I prototype one workflow, test it with users, and recommend what to build, change, or stop.",
    includes:
      "Tested prototype, decision brief, and first-release scope. Feasibility and production engineering stay with your engineers.",
    meta: "4 weeks · From $16,000 · Fixed fee",
    anchor: "ai-product-validation",
  },
  {
    label: "Decide",
    name: "Product Investment Review",
    question: "Which priority deserves investment?",
    body: "A one-time engagement to rank competing priorities and fold in AI opportunity identification where it belongs in the roadmap.",
    includes: "Ranked priorities and a 90-day plan you can defend.",
    meta: "$7,500 fixed · 5 business days",
    anchor: "product-investment-review",
  },
  {
    label: "Build and Scale",
    name: "Fractional Product Strategist",
    question: "Who can help us make ongoing roadmap decisions?",
    body: "Senior product strategy every week: roadmap calls, research planning, experience direction, and stakeholder alignment. Design systems sit under Scale when you need shared patterns.",
    includes:
      "Roadmap, decision log, and executive review. Billed monthly in advance with 30 days' notice. No three-month minimum.",
    meta: "From $13,000 per month",
    anchor: "fractional-product-strategist",
  },
];

const SITUATIONS: Situation[] = [
  {
    title: "A funded bet nobody has validated",
    body: "The roadmap item is approved and the direction came from stakeholder requests, a competitor's screenshots, and three loud customer calls. Nobody has asked whether the thing you are about to build is the thing that gets bought.",
  },
  {
    title: "Two directions and no tiebreaker",
    body: "There is a real fork in the road, and the internal debate keeps resolving by seniority rather than evidence. Whichever way it goes, you will be defending it to a board a quarter from now.",
  },
  {
    title: "An AI feature with no decided job",
    body: "Leadership wants AI in the product this year. Nobody has named the decision it makes for the user, what happens when the model is wrong, or why a customer would trust it with work that matters.",
  },
  {
    title: "A product that demos well and stalls in the account",
    body: "Sales lands it and six weeks later the seats are quiet. Whatever is going wrong happens in the first two weeks of real use, and nobody owns finding it.",
  },
];

const RISKS: Risk[] = [
  {
    title: "Expensive uncertainty",
    body: "You are about to commit engineering quarters to a direction nobody has put in front of a real customer.",
    outcome:
      "A go, no-go, or pivot call backed by evidence rather than the most senior opinion in the room.",
  },
  {
    title: "A roadmap assembled from internal debate",
    body: "The feature list came from stakeholder requests and competitor screenshots, not from what a customer would change a contract over.",
    outcome:
      "A prioritized direction you can defend to your board and hand to engineering without re-litigating it.",
  },
  {
    title: "Scope that only grows",
    body: "Every review adds a requirement and nothing ever comes off, because no one agreed what this release was supposed to prove.",
    outcome:
      "A scope with a stated hypothesis, explicit cuts, and the metric that will tell you it worked.",
  },
  {
    title: "Adoption that stalls after the sale",
    body: "The contract is signed and the seats go quiet. The trail goes cold somewhere in the first weeks of real use.",
    outcome:
      "Named friction in the actual workflow, and specific changes tied to the number you are missing.",
  },
  {
    title: "Handoffs that turn into rework",
    body: "Design ships a file, engineering interprets it, and three sprints later what is in staging is not what was decided.",
    outcome:
      "States, edge cases, and system-level components specified, so the build is a build rather than a translation.",
  },
  {
    title: "The same decision, re-argued by every team",
    body: "Patterns fork, components duplicate, and each new surface reopens a question that was already settled once.",
    outcome:
      "Decisions made centrally and encoded, so teams inherit them instead of negotiating them.",
  },
];

const METHOD_STAGES: MethodStage[] = [
  {
    name: "Validate",
    offer: "AI Product Validation",
    question: "Does this AI workflow or feature hold up with real users?",
    body: "Research, synthesis, and a v1 hi-fi prototype sized to the decision. Feasibility and production engineering stay with your engineers.",
    deliverable:
      "A go / no-go / pivot call, a v1 hi-fi prototype, and a written scope with stated assumptions.",
  },
  {
    name: "Build",
    offer: "Fractional Product Strategist (optional)",
    question: "Can the validated direction survive contact with delivery?",
    body: "Your engineers own the production build. I stay available for product strategy, experience direction, and the mid-build calls that usually reopen the bet.",
    deliverable:
      "Ongoing product strategy through the release. Not production React or Angular from me.",
  },
  {
    name: "Scale",
    offer: "Fractional Product Strategist, plus a design system when you need one",
    question: "How do the next bets stay coherent as the org grows?",
    body: "After the first release, every new team starts rebuilding the same screens and re-arguing the same decisions. Scale is where that stops. I turn what you validated and built into a design system your teams share: the patterns, components and rules that let the next bet start from what already works. Your engineers own the code. I set the direction, decide what goes in first, and keep the system in service of the roadmap. Alongside it: roadmap input, operating-model clarity and research planning.",
    deliverable:
      "A design system roadmap tied to your product bets, the first shared patterns in use, and senior product strategy that holds after the first release.",
  },
];

/**
 * Concise Validate → Build → Scale path. Primary offers live in OFFER_PATHS.
 */
const PATH_STAGES: PathStage[] = [
  {
    name: "Validate",
    when: "You are about to fund an AI workflow or feature and need evidence first.",
    scope:
      "AI Product Validation: research, synthesis, go / no-go / pivot, v1 hi-fi prototype, written scope.",
    duration: "4 weeks · From $16,000",
  },
  {
    name: "Build",
    when: "The direction held, and you want senior product strategy while your engineers ship.",
    scope:
      "Fractional Product Strategist through the release. Production code stays with your team.",
    duration: "Monthly · From $13,000",
  },
  {
    name: "Scale",
    when: "The product is live and the next bets need a shared foundation so teams stop rebuilding the same screens.",
    scope:
      "Fractional Product Strategist, plus a design system when you need one: roadmap input, operating-model clarity, research planning, and shared patterns your engineers own.",
    duration: "Monthly, From $13,000 · design system work scoped per engagement",
  },
];

/**
 * Same three capabilities named on Home and About, written for the buying
 * decision rather than the identity statement.
 */
const CAPABILITIES: Capability[] = [
  {
    name: "Product strategy",
    body: "Twenty-five years deciding what to build when the system is complicated and the stakeholders disagree. Most of it inside Fortune 50 product organizations, where being wrong is expensive and slow to undo.",
  },
  {
    name: "AI Product Validation",
    body: "Testing whether an AI workflow or feature holds up with real users before engineering spends a quarter building it. The engagement ends in a v1 hi-fi prototype; feasibility and production stay with your engineers.",
  },
  {
    name: "AI-enabled execution",
    body: "AI compresses the mechanical parts of synthesis, prototyping, and specification, which is why a small engagement can cover more ground than it used to. The judgment stays mine and the delivery does not get fragile.",
  },
];

const SELECTED_WORK: WorkSample[] = [
  {
    name: "CVS / Aetna",
    meta: "Healthcare · Enterprise product experience",
    body: "Enterprise UX and design system work across CVS and Aetna digital product domains during the Aetna merger, spanning multiple product teams and regulated healthcare workflows.",
    result:
      "Task completion moved from below 50% to over 90% in selected restructured workflows. Pattern decisions were made once, centrally, instead of being re-argued by every team.",
    href: "/case-study/cvs-aetna",
  },
  {
    name: "Comcast",
    meta: "Telecom · Design system and AI prototyping",
    body: "Used AI tools to help build out the design system, designed Voice components, and was part of the review team for other products. Also rapidly prototyped the AI virtual assistant for Comcast Business.",
    result:
      "Shared foundations teams could adopt, plus a fast prototype path for the AI assistant. Never owned the design system; contributed and reviewed inside the existing organization.",
    href: "/case-study/comcast-design-system",
  },
  {
    name: "Pitney Bowes",
    meta: "Enterprise software · 300+ products",
    body: "Design systems across more than 300 products, in a portfolio where one decision had to hold across every product line. Replacing each team's local reinvention with shared foundations cut development time by 50%.",
    result: "300+ products · 50% less development time",
  },
  {
    name: "Kinlet",
    meta: "Recent engagement · AI matching platform",
    body: "Product strategy, UX, and full-stack MVP spanning onboarding, matching, and analytics.",
    result:
      "A coherent product surface across the matching workflow, instead of a pile of screens that each solved a local problem.",
    href: "/case-study/kinlet",
  },
  {
    name: "Winzinvest",
    meta: "Recent engagement · Fintech / RIAs",
    body: "AI-assisted product development and GTM for a rules-based trade execution platform for RIAs and family offices. Trading and investment decisions stay rules-based; there is no AI in that path.",
    result:
      "Rules execute identically across accounts, independent of advisor attention. Shipped as a live commercial product. I include it because I live with my own product decisions.",
    href: "/case-study/winzinvest",
  },
  {
    name: "Foundpath",
    meta: "Recent engagement · Career discovery",
    body: "AI-powered discovery that turns unstructured conversation into a usable written synthesis for coaches and clients.",
    result:
      "Hands-on work with AI-native product patterns. Coaches start from a written brief instead of a blank intake.",
    href: "/case-study/foundpath",
  },
];

const INDUSTRIES: Industry[] = [
  {
    title: "Healthcare and health insurance",
    body: "Regulated workflows, member and provider experiences, claims and benefits, accessibility as a requirement. CVS / Aetna, 39M+ users.",
  },
  {
    title: "Financial services and fintech",
    body: "Advisor and investor tools, compliance-constrained interfaces, rules-based execution, data-dense screens where a misread costs money. Winzinvest.",
  },
  {
    title: "Telecom",
    body: "Multi-product portfolios, design-system contribution, AI prototyping at scale. Comcast.",
  },
  {
    title: "B2B SaaS and enterprise software",
    body: "Onboarding, activation, admin and permissions, analytics, and workflow tools built for people who use them eight hours a day. Pitney Bowes, 300+ products.",
  },
  {
    title: "AI-native products",
    body: "Matching, synthesis, agent-assisted workflows, and the interface problems that come with probabilistic systems. Kinlet, Foundpath.",
  },
];

const PRACTICALITIES: Industry[] = [
  {
    title: "Platforms",
    body: "Responsive web, native iOS and Android, design systems across product lines, admin tooling, data-heavy dashboards, and AI-assisted interfaces.",
  },
  {
    title: "Tools",
    body: "Figma and Figma variables, prototyping at the fidelity the decision needs, accessibility to WCAG 2.2 AA, and AI-augmented workflows including Claude Code and MCP integrations.",
  },
  {
    title: "Working style",
    body: "Colorado-based, working remotely with distributed teams across US time zones. On site when a workshop or research round genuinely needs it.",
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
        title="AI Product Validation and Fractional Product Strategy | Consulting | Ryan Winzenburg"
        description="For enterprise B2B product leaders about to fund an AI product bet. Validate it with real users first, then leave with a go, no-go, or pivot call and a v1 hi-fi prototype."
        path="/consulting"
        ogImage="/images/services-hero.webp"
        jsonLd={[consultingFaqJsonLd(), sprintServiceJsonLd()]}
      />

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
        title={
          <>
            Prove the direction before you spend the build budget on it.
          </>
        }
        lede={
          <>
            The expensive product mistakes I get called into usually start before anyone funds the build. Someone commits engineering quarters to a direction nobody tested, and the bill arrives at launch. I help you test that direction first, in four weeks, so the build starts from evidence.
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
              <a href="#offer">See AI Product Validation and Fractional</a>
            </Button>
          </>
        }
        footnote={
          <>
            <span className="block">
              Book 30 minutes on Calendly. Prefer writing first? The contact form works too.
            </span>
            <span className="mt-2 block">
              Twenty-five years of enterprise product strategy across
              healthcare, financial services, telecom, and technology.
              Previously at CVS/Aetna, Comcast, and Pitney Bowes.
            </span>
          </>
        }
        meta={<FactRow facts={HERO_FACTS} />}
      />

      {/* Who this is for */}
      <Section id="situations" tone="muted" labelledBy="situations-heading">
        <SectionHeading
          id="situations-heading"
          eyebrow="Where I come in"
          title="Four situations I get called into" lede="Each one is a decision someone is about to fund. That is when changing direction still costs the least."
        />
        {/*
          Subgrid keeps the index rule, title, and body on shared baselines, so
          the row gap has to be zero or it would draw a line through each card.
          That leaves the second row of cards with no rule above it at md, hence
          the explicit border on everything past the first row.
        */}
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {SITUATIONS.map((situation, index) => (
              <div
                key={situation.title}
                className={cn(
                  "rounded-sm border border-ink/15 p-8 text-ink md:p-10",
                  tileBackground(index),
                )}
              >
                <p className="mb-4 font-display text-sm tracking-[0.18em] text-verm-text">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-3 text-xl font-medium leading-snug">
                  {situation.title}
                </h3>
                <p className="leading-relaxed text-ink-muted">{situation.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Featured AI Product Validation */}
      <Section
        id="ai-product-validation"
        tone="muted"
        labelledBy="featured-validation-heading"
        className="scroll-mt-24"
      >
        {/* Alias for existing #offer-ai-validation links */}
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
                  onClick={() => trackCalendlyClick("Discuss your project")}
                >
                  Discuss your project
                </a>
              </Button>
            </div>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>
                Confirm access to representative users before committing to
                timing.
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

      <OverviewVideoBand labelledBy="consulting-overview-heading" />

      {/* Three offers */}
      <Section id="offer" labelledBy="offer-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-4">How engagements usually start</Eyebrow>
            <SectionTitle id="offer-heading">
              Three offers. One decision at a time.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Start with the smallest engagement that answers the decision in
              front of you. Adding scope later is easy. Unwinding a large
              engagement that began before the question was clear is expensive.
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
                className="scroll-mt-24 rounded-sm border border-ink/15 bg-studio-card p-8 text-ink md:p-10"
              >
                {offer.anchor === "fractional-product-strategist" ? (
                  <div
                    id="offer-fractional"
                    className="sr-only"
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
                <p className="mt-3 text-base font-medium text-ink">
                  {offer.question}
                </p>
                <p className="mt-4 leading-relaxed text-ink-muted">{offer.body}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {offer.includes}
                </p>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                  {offer.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Risks */}
      <Section tone="navy" labelledBy="risks-heading">
        <SectionHeading
          id="risks-heading"
          eyebrow="Six recurring risks"
          title="The risk you are carrying, and what replaces it"
          lede="People bring me in when a specific risk is sitting on a budget they have to defend. These are the six that come up most."
        />
        <ol className="grid gap-4">
          {RISKS.map((risk, index) => (
            <li
              key={risk.title}
              className={cn(studioCard, "grid gap-x-6 gap-y-3 p-6 md:grid-cols-[3.5rem_minmax(0,18rem)_1fr] md:p-7")}
            >
              <span aria-hidden="true" className="font-display text-2xl font-bold text-verm-text">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold leading-snug text-ink md:text-xl">
                {risk.title}
              </h3>
              <div>
                <p className="leading-relaxed text-ink-muted">{risk.body}</p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-relaxed text-ink-muted">
                  <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-verm-text">
                    Outcome
                  </span>
                  <span className="flex-1 basis-64">{risk.outcome}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Process */}
      <Section id="how-i-work" tone="slate" labelledBy="process-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-4">How I work</Eyebrow>
            <SectionTitle id="process-heading">
              Validate, Build, Scale
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              One method, two offers. Validate tests the bet. Build keeps strategy in the room while your engineers ship. Scale keeps the next bets coherent with a shared design system. Every stage ends in a decision, and the documents follow from it.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="divide-y divide-border/60 border-y border-border/60">
              {METHOD_STAGES.map((stage, index) => (
                <li key={stage.name} className="py-6">
                  <p className="font-display text-sm tracking-[0.18em] text-verm-text">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                    {stage.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">{stage.offer}</p>
                  <p className="mt-3 text-foreground">{stage.question}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{stage.body}</p>
                  <p className="mt-4 border-t border-border/60 pt-4 text-sm leading-relaxed text-muted-foreground">
                    <span className="mr-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      You get
                    </span>
                    {stage.deliverable}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-primary/30 bg-primary/10 p-7 md:p-8">
          <p className="max-w-3xl leading-relaxed text-foreground">
            AI Product Validation ends with a v1 hi-fi prototype and a scope your engineers can start. Staying through Build and Scale is Fractional Product Strategist work, not part of the Validate fee. A validated direction nobody can build is still a failure mode, which is why the written scope names assumptions and cuts explicitly. I do not write production React or Angular in a validation engagement.
          </p>
          <Link
            href="/how-it-works"
            className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            How it works
            <ArrowRight
              className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Section>

      {/* Scale · design systems */}
      <Section id="design-systems" tone="navy" labelledBy="design-systems-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-4">Scale · design systems</Eyebrow>
            <SectionTitle id="design-systems-heading">
              Decide it once, so the next bet ships faster.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-band-muted">
              When every team rebuilds the same screens, each new feature costs
              more than the last. A design system fixes that by making the
              decision once and letting every team build on it.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCalendlyClick("Talk through your design system")
                  }
                >
                  Talk through your design system
                </a>
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:col-span-7">
            <div className={cn(studioCard, "p-8 md:p-10")}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-verm-text">
                What it covers
              </p>
              <ul className="mt-5 space-y-4 text-ink">
                {[
                  "Where your teams diverge today, and what that costs in rework",
                  "A roadmap tied to the bets on your plan, so the first components are the ones the next release needs",
                  "Shared patterns, components and rules, built with your engineers, who own the code",
                  "Who decides what goes in, and how teams contribute without waiting on one group",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-verm-text" />
                    <span className="text-ink-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className={cn(studioCard, "divide-y divide-ink/15")}>
              <div className="grid gap-x-8 gap-y-2 p-7 md:grid-cols-[minmax(0,11rem)_1fr] md:p-8">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-verm-text">
                  Who it&apos;s for
                </dt>
                <dd className="leading-relaxed text-ink-muted">
                  Product organizations with several teams or product lines on
                  one platform, and teams coming out of Build that plan to ship
                  more bets on the same foundation.
                </dd>
              </div>
              <div className="grid gap-x-8 gap-y-2 p-7 md:grid-cols-[minmax(0,11rem)_1fr] md:p-8">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-verm-text">
                  Outcome
                </dt>
                <dd className="leading-relaxed text-ink-muted">
                  Teams start from what already works, the same decision stops
                  getting re-argued, and development time drops.
                </dd>
              </div>
              <div className="grid gap-x-8 gap-y-2 p-7 md:grid-cols-[minmax(0,11rem)_1fr] md:p-8">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-verm-text">
                  Proof
                </dt>
                <dd className="leading-relaxed text-ink-muted">
                  At Pitney Bowes, design systems across more than 300 products
                  cut development time by 50%.
                </dd>
              </div>
              <div className="grid gap-x-8 gap-y-2 p-7 md:grid-cols-[minmax(0,11rem)_1fr] md:p-8">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-verm-text">
                  Price
                </dt>
                <dd className="leading-relaxed text-ink-muted">
                  Scoped per engagement, as part of Scale.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* Why me */}
      <Section compact labelledBy="capabilities-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-4">Why me</Eyebrow>
            <SectionTitle id="capabilities-heading">
              What I bring to the decision
            </SectionTitle>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Most of the problems I see need all three at once.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="divide-y divide-border/60 border-y border-border/60">
              {CAPABILITIES.map((capability) => (
                <div key={capability.name} className="py-6">
                  <dt className="font-semibold text-foreground">{capability.name}</dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">
                    {capability.body}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Recent engagements include Winzinvest, Kinlet, and Foundpath.
              Founding those products keeps me honest about what shipping
              actually costs, which is different knowledge from reviewing
              somebody else&apos;s roadmap. Consulting buyers get my attention;
              these are previous and recent product efforts, not a claim that I
              am unavailable.
            </p>
          </div>
        </div>
      </Section>

      {/* Selected work */}
      <Section tone="navy" labelledBy="work-heading">
        <SectionHeading
          id="work-heading"
          eyebrow="Proof"
          title="Enterprise proof and recent engagements"
          lede="Scope and decisions rather than headline numbers. Enterprise work first, then recent product engagements I founded."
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SELECTED_WORK.map((item, index) => {
            const cardBody = (
              <>
                <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-verm-text">
                  {item.meta}
                </p>
                <h3 className="mt-3 text-xl font-bold text-ink">
                  {item.name}
                </h3>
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
                ) : (
                  <span className="mt-6 border-t-2 border-ink/15 pt-5 text-sm text-ink-muted">
                    Enterprise proof · no separate case study page
                  </span>
                )}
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

      {/* Working together */}
      <Section compact labelledBy="working-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-4">Before anything starts</Eyebrow>
            <SectionTitle id="working-heading">
              What working together looks like
            </SectionTitle>
          </div>
          <dl className="divide-y divide-border/60 border-y border-border/60 lg:col-span-7 lg:col-start-6">
            {WORKING_TOGETHER.map((item) => (
              <div
                key={item.title}
                className="grid gap-x-8 gap-y-1.5 py-5 md:grid-cols-[minmax(0,13rem)_1fr]"
              >
                <dt className="font-semibold text-foreground">{item.title}</dt>
                <dd className="leading-relaxed text-muted-foreground">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Validate, Build, Scale path */}
      <Section tone="slate" labelledBy="engagements-heading">
        <SectionHeading
          id="engagements-heading"
          eyebrow="Validate, Build, Scale"
          title="The path after the first call"
          lede="The two offers above cover most buyers. This is how they sequence when the question moves from evidence to shipping to the next bet."
        />
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {PATH_STAGES.map((stage, index) => (
              <div
                key={stage.name}
                className={cn(studioCard, "flex flex-col p-7", tileBackground(index))}
              >
                <h3 className="text-xl font-bold leading-snug text-ink">
                  {stage.name}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  {stage.when}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {stage.scope}
                </p>
                <p className="mt-6 border-t-2 border-ink/20 pt-4 text-sm font-bold text-ink">
                  {stage.duration}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="text-xl font-semibold text-foreground">Investment</h3>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                AI Product Validation · From $16,000 · 4 weeks · Fixed fee.
                Product Investment Review · $7,500 fixed · 5 business days.
                Fractional Product Strategist starts at $13,000 per month,
                billed monthly in advance, with 30 days&apos; notice. No
                three-month minimum.
              </p>
              <p>
                Workshops, standalone usability studies, and audits are
                available when you have one specific question.
              </p>
            </div>
            <p className="mt-5 border-t border-border/60 pt-4 text-sm leading-relaxed text-muted-foreground">
              Every engagement gets a fixed, scoped proposal with explicit
              assumptions before anything begins.
            </p>
          </div>

          <Link
            href="/assessment"
            className="group flex flex-col rounded-xl border border-border/60 bg-background/40 p-7 transition-colors hover:border-primary/50 hover:bg-background/70 lg:col-span-5"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Not sure where to start
            </p>
            <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground">
              Product risk and UX maturity assessment
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
              Twenty questions. About six minutes. A maturity score, your three
              largest product risks, and a recommended starting engagement. No
              email. Answers stay in this browser.
            </p>
            <span className="mt-7 inline-flex items-center gap-2 border-t border-border/60 pt-5 text-sm font-semibold text-primary">
              Take the assessment
              <ArrowRight
                className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </Section>

      {/* Industries */}
      <Section labelledBy="industries-heading">
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries"
          title="Where I already know the terrain"
          lede="Domain familiarity means less of your budget spent explaining your business to me."
        />
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, index) => (
              <div
                key={industry.title}
                className={cn(
                  "rounded-sm border border-ink/15 p-8 text-ink",
                  tileBackground(index),
                )}
              >
                <h3 className="text-lg font-medium leading-snug">{industry.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{industry.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {PRACTICALITIES.map((item) => (
            <div key={item.title}>
              <h3 className="mb-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {item.title}
              </h3>
              <p className="border-t border-border/60 pt-4 leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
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

      {/* Closing */}
      <Section tone="navy" compact labelledBy="consulting-cta-heading">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle id="consulting-cta-heading">
              Bring me the bet you are about to fund
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-band-muted">
              Thirty minutes, no deck. Tell me what you are about to commit to and which part is still unproven. I will tell you what I would test first and what shape of work fits, if any. If there is a fit, you get a fixed-fee proposal within three business days.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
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
                <Link href={formHref}>Or use the form</Link>
              </Button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-band-muted lg:text-right">
              Calendly is the fastest path. The form comes straight to me if you prefer writing first.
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
