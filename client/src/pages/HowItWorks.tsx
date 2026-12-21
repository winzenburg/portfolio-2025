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
  { label: "Stages", value: "Three", note: "Decide, Prove, Run" },
  { label: "Experience", value: "25 years", note: "Fortune 50 product work" },
  {
    label: "Prove",
    value: "4 weeks",
    note: "From $24,000",
  },
  {
    label: "Run",
    value: "Monthly",
    note: "From $13K · 30 days' notice",
  },
];

const STAGES: Stage[] = [
  {
    slug: "decide",
    name: "Decide",
    offer: "Product Investment Review",
    offerHref: "/consulting#product-investment-review",
    offerCta: "See Product Investment Review on consulting",
    question: "Which changes are most likely to pay back next quarter?",
    body: "I rank your competing priorities by the growth or savings each is meant to deliver, fold in AI opportunity identification, and leave you with a 90-day plan. Includes a run-cost check for what an AI feature would cost per user or per task at scale.",
    meta: "5 business days · $7,500 fixed",
    deliverable:
      "Ranked priorities, a 90-day plan, and a run-cost check where AI is in play.",
  },
  {
    slug: "prove",
    name: "Prove",
    offer: "AI Product Validation",
    offerHref: "/consulting#ai-product-validation",
    offerCta: "See AI Product Validation on consulting",
    question: "Does this AI workflow or feature hold up with real users?",
    body: "I test the bet with research and synthesis, then leave you with a go, no-go, or pivot call and a v1 hi-fi prototype. A clickable version of one core flow, tested with your customers or staff and filled with real AI answers from your cases. The AI is tested separately against your scorecard. It is not production software. A version running on live AI is available as added scope. Next to the prototype, I build a definition of good scorecard. I collect 20 to 30 real cases from your history, and your domain expert compares two answers, A and B, for each case and explains why one is better. Those reasons become the criteria the prototype is judged against. Includes a run-cost check for what the AI feature will cost per user or per task at scale. Feasibility and production engineering stay with your team.",
    meta: "4 weeks · From $24,000, fixed fee set in your proposal",
    deliverable:
      "A go / no-go / pivot call, a v1 hi-fi prototype (A clickable version of one core flow, tested with your customers or staff and filled with real AI answers from your cases. The AI is tested separately against your scorecard. It is not production software. A version running on live AI is available as added scope.), a definition of good scorecard you keep, a written scope with stated assumptions, and a run-cost check.",
  },
  {
    slug: "run",
    name: "Run",
    offer: "Embedded Product and AI Lead",
    offerHref: "/consulting#embedded-product-and-ai-lead",
    offerCta: "See Embedded Product and AI Lead on consulting",
    question: "Who owns whether the AI workflows and product bets pay back?",
    body: "I own the AI workflows and product bets, the targets they tie to, a weekly review of what the agents got wrong and what changed, and a monthly business review. If you came through AI Product Validation, that weekly review checks the agents against the definition of good scorecard you kept. Design systems sit here when you need the next initiative to ship faster and stay consistent. Your engineers own production code.",
    meta: "From $13K/month · billed monthly in advance · 30 days' notice",
    deliverable:
      "Ongoing ownership of the workflows and bets, weekly agent review, monthly business review, and design system direction when scoped.",
  },
];

const GOVERNANCE = [
  {
    question: "What do you access?",
    answer:
      "Only what the engagement needs: product access, research participants you approve, and the tools your team already uses. Access ends when the engagement ends.",
  },
  {
    question: "Who approves agent actions?",
    answer:
      "A person approves before anything ships or sends. Agents draft and prepare. People decide what goes out.",
  },
  {
    question: "What do you hand back when the engagement ends?",
    answer:
      "You keep the deliverables, decision log, prototypes, the definition of good scorecard, and working files. Access credentials are revoked. Methods and templates I walked in with stay mine, with a perpetual license for anything embedded in your deliverables.",
  },
] as const;

export default function HowItWorks() {
  return (
    <SiteLayout currentPage="how-it-works">
      <PageSeo
        title="How it works | Decide, Prove, Run | Ryan Winzenburg"
        description="How Product Investment Review, AI Product Validation, and Embedded Product and AI Lead run as one method: Decide, Prove, Run. People make the strategic calls. A person approves before anything ships or sends."
        path="/how-it-works"
        ogImage="/images/methodology-hero.webp"
      />

      <PageHero
        titleId="how-it-works-hero-title"
        eyebrow="How it works"
        eyebrowNote="Decide · Prove · Run"
        media={{ src: "/images/methodology-hero.webp", position: "object-center" }}
        title={<>One method. Three offers. Three stages.</>}
        lede={
          <>
            Decide ranks what to fund. Prove tests the bet with real users. Run
            keeps the AI workflows and product bets pointed at your targets every
            week. Every stage ends in a decision, and the documents follow from
            it.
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
              Decide, Prove, Run
            </SectionTitle>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Start with the smallest engagement that answers the decision in
              front of you. Each stage links to the matching offer on consulting.
            </p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-5 lg:text-right">
            Product Investment Review is Decide. AI Product Validation is Prove.
            Staying through Run is Embedded Product and AI Lead work, not part
            of the Review or Validation fee.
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

      <Section labelledBy="governance-heading" compact>
        <div className="mb-10 max-w-2xl">
          <Eyebrow className="mb-4">Governance and security</Eyebrow>
          <SectionTitle id="governance-heading">
            Access, approval, and handback
          </SectionTitle>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            People make the strategic calls. A person approves before anything
            ships or sends. Production engineering stays with your team.
          </p>
        </div>
        <dl className="divide-y divide-border/60 border-y border-border/60">
          {GOVERNANCE.map((item) => (
            <div key={item.question} className="grid gap-2 py-6 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10">
              <dt className="font-semibold text-foreground">{item.question}</dt>
              <dd className="leading-relaxed text-muted-foreground">{item.answer}</dd>
            </div>
          ))}
        </dl>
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
